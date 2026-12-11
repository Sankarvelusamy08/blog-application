const mongoose = require("mongoose");
const Blog = require("../models/Blog");

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildIdentifierQuery(idOrSlug) {
  const conditions = [{ slug: idOrSlug.toLowerCase() }, { legacyId: idOrSlug }];
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    conditions.unshift({ _id: idOrSlug });
  }
  return { $or: conditions };
}

async function generateUniqueSlug(title) {
  const baseSlug =
    (title || "untitled-post")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "untitled-post";

  const existing = await Blog.exists({ slug: baseSlug });
  if (!existing) return baseSlug;

  return `${baseSlug}-${Date.now().toString(36)}`;
}

function parseTags(tags, category) {
  if (Array.isArray(tags)) {
    const cleaned = tags.map((t) => String(t).trim().replace(/^#/, "")).filter(Boolean);
    return cleaned.length > 0 ? cleaned : [category || "Technology"];
  }
  if (typeof tags === "string" && tags.trim()) {
    const cleaned = tags
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);
    return cleaned.length > 0 ? cleaned : [category || "Technology"];
  }
  return [category || "Technology"];
}

/**
 * @route   GET /api/blogs
 * @desc    Retrieve all blog posts from MongoDB with optional filters
 * @access  Public (Optional JWT for ?mine=true draft access)
 */
exports.getAllBlogs = async (req, res, next) => {
  try {
    const { category, search, author, featured, status, mine } = req.query;
    const filter = {};

    if (mine === "true") {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Authentication required to access your personal blogs."
        });
      }
      filter["author.userId"] = req.user.id;
      if (status && ["Published", "Draft"].includes(status)) {
        filter.status = status;
      }
    } else if (status && ["Published", "Draft"].includes(status)) {
      if (status === "Draft") {
        if (!req.user) {
          return res.status(401).json({
            success: false,
            message: "Authentication required to view drafts."
          });
        }
        filter["author.userId"] = req.user.id;
      }
      filter.status = status;
    } else {
      filter.status = "Published";
    }

    if (category && category.toLowerCase() !== "all") {
      filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, "i");
    }

    if (author && author.trim()) {
      filter["author.name"] = new RegExp(escapeRegex(author.trim()), "i");
    }

    if (featured === "true") {
      filter.featured = true;
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), "i");
      filter.$and = filter.$and || [];
      filter.$and.push({
        $or: [
          { title: regex },
          { excerpt: regex },
          { category: regex },
          { tags: regex },
          { "author.name": regex }
        ]
      });
    }

    const posts = await Blog.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: posts.length,
      data: posts.map((post) => post.toJSON())
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/blogs/my
 * @route   GET /api/dashboard
 * @desc    Retrieve only the authenticated user's blogs & dashboard metrics
 * @access  Private (JWT Required)
 */
exports.getMyBlogs = async (req, res, next) => {
  try {
    const { category, search, status } = req.query;
    const filter = { "author.userId": req.user.id };

    if (status && ["Published", "Draft"].includes(status)) {
      filter.status = status;
    }

    if (category && category.toLowerCase() !== "all") {
      filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, "i");
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), "i");
      filter.$or = [
        { title: regex },
        { excerpt: regex },
        { category: regex },
        { tags: regex }
      ];
    }

    const posts = await Blog.find(filter).sort({ createdAt: -1 });
    const serialized = posts.map((post) => post.toJSON());

    const stats = serialized.reduce(
      (acc, post) => {
        acc.totalPosts += 1;
        if (post.status === "Draft") acc.draftCount += 1;
        else acc.publishedCount += 1;
        acc.totalViews += post.views || 0;
        acc.totalLikes += post.likes || 0;
        acc.totalComments += Array.isArray(post.comments) ? post.comments.length : 0;
        return acc;
      },
      {
        totalPosts: 0,
        publishedCount: 0,
        draftCount: 0,
        totalViews: 0,
        totalLikes: 0,
        totalComments: 0
      }
    );

    return res.status(200).json({
      success: true,
      user: req.user,
      stats,
      count: serialized.length,
      data: serialized
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/blogs/:id
 * @desc    Retrieve a single blog post by ID, legacyId, or slug & increment views
 * @access  Public (Drafts restricted to owner)
 */
exports.getBlogById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { noView } = req.query;
    const query = buildIdentifierQuery(id);

    const existing = await Blog.findOne(query);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Blog story not found with identifier '${id}'.`
      });
    }

    if (existing.status === "Draft") {
      const isOwner =
        req.user &&
        existing.author?.userId &&
        existing.author.userId.toString() === req.user.id;
      if (!isOwner) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to view this draft."
        });
      }
    }

    const post =
      noView === "true"
        ? existing
        : await Blog.findByIdAndUpdate(
            existing._id,
            { $inc: { views: 1 } },
            { returnDocument: "after" }
          );

    return res.status(200).json({
      success: true,
      data: post.toJSON()
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/blogs
 * @desc    Create and publish a new blog post in MongoDB
 * @access  Private (JWT Required)
 */
exports.createBlog = async (req, res, next) => {
  try {
    const { title, content, category, tags, coverImage, excerpt, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Article headline/title is required."
      });
    }

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Article body content is required."
      });
    }

    if (title.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Title must be at least 3 characters long."
      });
    }

    const trimmedCategory = category?.trim() || "Web Dev";
    const slug = await generateUniqueSlug(title.trim());

    const newPost = await Blog.create({
      title: title.trim(),
      slug,
      content: content.trim(),
      category: trimmedCategory,
      tags: parseTags(tags, trimmedCategory),
      coverImage:
        coverImage?.trim() ||
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      excerpt: excerpt?.trim(),
      status: status === "Draft" ? "Draft" : "Published",
      author: {
        userId: req.user.id,
        name: req.user.name,
        avatar:
          req.user.avatar ||
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        role: req.user.role || "Author"
      }
    });

    return res.status(201).json({
      success: true,
      message: "🎉 Story successfully published to BlogSpace!",
      data: newPost.toJSON()
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   PUT /api/blogs/:id
 * @desc    Update a blog post in MongoDB (author only)
 * @access  Private (JWT Required)
 */
exports.updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await Blog.findOne(buildIdentifierQuery(id));

    if (!post) {
      return res.status(404).json({
        success: false,
        message: `Blog story not found with identifier '${id}'.`
      });
    }

    const isOwner =
      post.author?.userId && post.author.userId.toString() === req.user.id;
    if (!isOwner) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this blog post."
      });
    }

    const { title, content, category, tags, coverImage, excerpt, status } = req.body;
    if (title !== undefined) {
      if (!title.trim() || title.trim().length < 3) {
        return res.status(400).json({
          success: false,
          message: "Title must be at least 3 characters long."
        });
      }
      post.title = title.trim();
    }
    if (content !== undefined) {
      if (!content.trim()) {
        return res.status(400).json({
          success: false,
          message: "Article body content is required."
        });
      }
      post.content = content.trim();
      const words = post.content.split(/\s+/).filter(Boolean).length;
      post.readTime = `${Math.max(1, Math.ceil(words / 200))} min read`;
      if (excerpt === undefined) {
        const plain = post.content.replace(/[#*`>]/g, "").replace(/\s+/g, " ").trim();
        post.excerpt = plain.length > 160 ? `${plain.substring(0, 157)}...` : plain;
      }
    }
    if (category !== undefined) post.category = category.trim() || post.category;
    if (tags !== undefined) post.tags = parseTags(tags, post.category);
    if (coverImage !== undefined && coverImage.trim()) post.coverImage = coverImage.trim();
    if (excerpt !== undefined) post.excerpt = excerpt.trim();
    if (status === "Published" || status === "Draft") post.status = status;

    await post.save();

    return res.status(200).json({
      success: true,
      message: "Story updated successfully.",
      data: post.toJSON()
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/blogs/:id/like
 * @desc    Increment likes for a blog post in MongoDB
 * @access  Public
 */
exports.likeBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await Blog.findOneAndUpdate(
      buildIdentifierQuery(id),
      { $inc: { likes: 1 } },
      { returnDocument: "after" }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Story endorsed!",
      likes: post.likes
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/blogs/:id/comments
 * @desc    Add a reader comment to a blog post in MongoDB
 * @access  Public (Optional JWT for author attribution)
 */
exports.addComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text, name } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment text cannot be empty."
      });
    }

    const commenterName =
      (req.user && req.user.name) ||
      (name && name.trim()) ||
      "Guest Engineer";

    const newComment = {
      userId: req.user?.id || undefined,
      name: commenterName,
      text: text.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    };

    const post = await Blog.findOneAndUpdate(
      buildIdentifierQuery(id),
      { $push: { comments: newComment } },
      { returnDocument: "after", runValidators: true }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found."
      });
    }

    const savedComment = post.comments[post.comments.length - 1];

    return res.status(201).json({
      success: true,
      message: "Comment added to discussion!",
      data: savedComment.toJSON()
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   DELETE /api/blogs/:id
 * @desc    Delete a blog post from MongoDB (author only)
 * @access  Private (JWT Required)
 */
exports.deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await Blog.findOne(buildIdentifierQuery(id));

    if (!post) {
      return res.status(404).json({
        success: false,
        message: `Blog post with ID '${id}' not found.`
      });
    }

    const isOwner =
      post.author?.userId && post.author.userId.toString() === req.user.id;
    if (!isOwner) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this blog post."
      });
    }

    await post.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Blog post deleted successfully."
    });
  } catch (err) {
    next(err);
  }
};
