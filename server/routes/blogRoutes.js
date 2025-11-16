const express = require('express');
const blogController = require('../controllers/blogController');

const router = express.Router();

router.post('/', blogController.createPost);
router.get('/', blogController.getAllPosts);

module.exports = router;