const BlogPost = require('../models/BlogPost');

exports.createPost = async (req, res) => {
    try {
        const { title, author, content } = req.body;
        const post = await BlogPost.create({ title, author, content });
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ error: 'Error creating post' });
    }
};

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await BlogPost.findAll({ order: [['createdAt', 'DESC']] });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching posts' });
    }
};