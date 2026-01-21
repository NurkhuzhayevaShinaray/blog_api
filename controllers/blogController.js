import Blog from '../models/blog.js';


export const create = async (req, res) => {
    try {
        const blogData = new Blog(req.body);
        const savedBlog = await blogData.save();
        res.status(201).json(savedBlog); 
    } catch (error) {
        res.status(400).json({ error: "Invalid request: Title and Body are required" });
    }
};

export const getAll = async (req, res) => {
    try {
        const blogs = await Blog.find();
        if (blogs.length === 0) return res.status(404).json({ message: "No blogs found" });
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({ error: "Database issue" });
    }
};

export const getOne = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });
        res.status(200).json(blog);
    } catch (error) {
        res.status(400).json({ error: "Invalid ID format" });
    }
};

export const update = async (req, res) => {
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedBlog);
    } catch (error) {
        res.status(500).json({ error: "Update failed" });
    }
};

export const deleteBlog = async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Delete failed" });
    }
};