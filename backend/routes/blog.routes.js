const express = require("express");
const {
  CreateBlog,
  GetBlogs,
  GetBlog,
  UpdateBlog,
  DeleteBlog,
} = require("../controller/blog.controller");
const router = express.Router();

// POST: create blog
router.post("/", CreateBlog);

// read blogs
router.get("/", GetBlogs);

// read blog
router.get("/:id", GetBlog);

// update
router.put("/:id", UpdateBlog);

// delete blog
router.delete("/:id", DeleteBlog);

//
module.exports = router;
