const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const { optionalAuth, protect } = require("../middleware/authMiddleware");

// Blog API Routes
router.get("/", blogController.getAllBlogs);
router.get("/:id", blogController.getBlogById);
router.post("/", protect, blogController.createBlog);
router.put("/:id", protect, blogController.updateBlog);
router.post("/:id/like", blogController.likeBlog);
router.post("/:id/comments", optionalAuth, blogController.addComment);
router.delete("/:id", protect, blogController.deleteBlog);

module.exports = router;
