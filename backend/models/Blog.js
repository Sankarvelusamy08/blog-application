const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false
    },
    name: {
      type: String,
      required: true,
      trim: true,
      default: "Anonymous Reader",
      maxlength: [100, "Commenter name cannot exceed 100 characters."]
    },
    text: {
      type: String,
      required: [true, "Comment text cannot be empty."],
      trim: true,
      maxlength: [2000, "Comment cannot exceed 2000 characters."]
    },
    date: {
      type: String,
      default: () =>
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    },
    toObject: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

const blogSchema = new mongoose.Schema(
  {
    legacyId: {
      type: String,
      index: true,
      sparse: true
    },
    title: {
      type: String,
      required: [true, "Article headline/title is required."],
      trim: true,
      minlength: [3, "Title must be at least 3 characters long."],
      maxlength: [200, "Title cannot exceed 200 characters."]
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: [500, "Excerpt cannot exceed 500 characters."]
    },
    content: {
      type: String,
      required: [true, "Article body content is required."],
      trim: true
    },
    category: {
      type: String,
      default: "Web Dev",
      trim: true
    },
    tags: {
      type: [String],
      default: []
    },
    coverImage: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      trim: true
    },
    author: {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false
      },
      name: {
        type: String,
        required: true,
        trim: true,
        default: "BlogSpace Writer"
      },
      avatar: {
        type: String,
        default:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
      },
      role: {
        type: String,
        default: "Author",
        trim: true
      }
    },
    publishedAt: {
      type: String,
      default: () =>
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
    },
    readTime: {
      type: String
    },
    views: {
      type: Number,
      default: 1,
      min: 0
    },
    likes: {
      type: Number,
      default: 0,
      min: 0
    },
    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Published"
    },
    comments: {
      type: [commentSchema],
      default: []
    },
    featured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    },
    toObject: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

blogSchema.index({ createdAt: -1 });
blogSchema.index({ category: 1 });
blogSchema.index({ "author.userId": 1 });
blogSchema.index({ title: "text", excerpt: "text", tags: "text", category: "text" });

function toSlug(title) {
  return (title || "untitled-post")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "untitled-post";
}

blogSchema.pre("validate", function () {
  if (!this.slug && this.title) {
    this.slug = toSlug(this.title);
  }

  if (!this.excerpt && this.content) {
    const plain = this.content.replace(/[#*`>]/g, "").replace(/\s+/g, " ").trim();
    this.excerpt = plain.length > 160 ? `${plain.substring(0, 157)}...` : plain;
  }

  if (!this.readTime && this.content) {
    const words = this.content.trim().split(/\s+/).filter(Boolean).length;
    this.readTime = `${Math.max(1, Math.ceil(words / 200))} min read`;
  }

  if (!this.tags || this.tags.length === 0) {
    this.tags = [this.category || "Technology"];
  }
});

module.exports = mongoose.model("Blog", blogSchema);
