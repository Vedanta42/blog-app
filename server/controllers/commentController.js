const Comment = require('../models/Comment');

exports.createComment = async (req, res) => {
    try {
        const { postId, content } = req.body;
        const comment = await Comment.create({ postId, content });
        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({ error: 'Error creating comment' });
    }
};

exports.getCommentsByPost = async (req, res) => {
    try {
        const comments = await Comment.findAll({ where: { postId: req.params.postId } });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching comments' });
    }
};

exports.deleteComment = async (req, res) => {
    try {
        await Comment.destroy({ where: { id: req.params.id } });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Error deleting comment' });
    }
};