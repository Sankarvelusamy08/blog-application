const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const { optionalAuth, protect } = require("../middleware/authMiddleware");

// Protected Dashboard Blog Route (must come before /:id)
router.get("/my", protect, blogController.getMyBlogs);

// Blog API Routes
router.get("/", optionalAuth, blogController.getAllBlogs);
router.get("/:id", optionalAuth, blogController.getBlogById);
router.post("/", protect, blogController.createBlog);
router.put("/:id", protect, blogController.updateBlog);
router.patch("/:id", protect, blogController.updateBlog);
router.post("/:id/like", blogController.likeBlog);
router.post("/:id/comments", optionalAuth, blogController.addComment);
router.delete("/:id", protect, blogController.deleteBlog);

module.exports = router;
