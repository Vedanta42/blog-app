const express = require('express');
const commentController = require('../controllers/commentController');

const router = express.Router();

router.post('/', commentController.createComment);
router.get('/:postId', commentController.getCommentsByPost);
router.delete('/:id', commentController.deleteComment);

module.exports = router;