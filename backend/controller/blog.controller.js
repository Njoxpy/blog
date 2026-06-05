const Blog = require("../models/blog");

// create blog
const CreateBlog = async (req, res) => {
  try {
    // title, content
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // logic
    const newBlog = await Blog.create({ title, content });

    res.status(201).json({ message: "Blog added", newBlog });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// read blogs
const GetBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();
    if (blogs.length === 0) {
      return res.status(404).json({ message: "No blogs" });
    }
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// read blog
// findone
const GetBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Enter valid id" });
    }

    const blog = await Blog.findById({ _id: id });

    if (!blog) {
      return res.status(400).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: blog });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// update
const UpdateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    if (!id) {
      return res.status(400).json({ message: "Enter valid id" });
    }

    const updatedBlog = await Blog.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!updatedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: "Updated sucessfully", updatedBlog });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete
const DeleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Enter valid id" });
    }

    const deletedBlog = await Blog.findByIdAndDelete(id);

    if (!deletedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: "Blog deleted sucessfuly", deletedBlog });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// exports

module.exports = {
  CreateBlog,
  GetBlogs,
  GetBlog,
  UpdateBlog,
  DeleteBlog,
};
