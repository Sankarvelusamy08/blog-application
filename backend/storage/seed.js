/**
 * Database Seeder for MongoDB
 * Populates initial verified author account and curated technical blog posts
 * when the collections are empty.
 */

const User = require("../models/User");
const Blog = require("../models/Blog");
const { SEED_USERS, SEED_POSTS } = require("./initialSeed");

async function seedDatabase() {
  const existingUsersCount = await User.countDocuments();
  let primaryUser = null;

  if (existingUsersCount === 0) {
    for (const seedUser of SEED_USERS) {
      const created = await User.create({
        name: seedUser.name,
        email: seedUser.email,
        password: seedUser.password,
        avatar: seedUser.avatar,
        role: seedUser.role,
        bio: seedUser.bio
      });
      if (!primaryUser) {
        primaryUser = created;
      }
    }
    console.log(`🌱 Seeded ${SEED_USERS.length} initial user(s) into MongoDB`);
  } else {
    primaryUser = await User.findOne({ email: SEED_USERS[0].email });
  }

  const existingPostsCount = await Blog.countDocuments();
  if (existingPostsCount === 0) {
    const postsToInsert = SEED_POSTS.map((post) => {
      const isPrimaryAuthor =
        post.author?.id === "user-1" || post.author?.name === SEED_USERS[0].name;

      return {
        legacyId: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: post.tags,
        coverImage: post.coverImage,
        author: {
          userId: isPrimaryAuthor && primaryUser ? primaryUser._id : undefined,
          name: post.author?.name || "BlogSpace Writer",
          avatar: post.author?.avatar,
          role: post.author?.role || "Author"
        },
        publishedAt: post.publishedAt,
        readTime: post.readTime,
        views: post.views,
        likes: post.likes,
        status: post.status || "Published",
        comments: (post.comments || []).map((c) => ({
          name: c.name,
          text: c.text,
          date: c.date
        })),
        featured: Boolean(post.featured),
        createdAt: post.createdAt ? new Date(post.createdAt) : new Date()
      };
    });

    await Blog.insertMany(postsToInsert);
    console.log(`🌱 Seeded ${postsToInsert.length} initial blog post(s) into MongoDB`);
  }
}

module.exports = {
  seedDatabase
};
