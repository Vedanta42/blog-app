const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const BlogPost = require('./BlogPost');

const Comment = sequelize.define('Comment', {
    content: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});

Comment.belongsTo(BlogPost, { foreignKey: 'postId' });
BlogPost.hasMany(Comment, { foreignKey: 'postId' });

module.exports = Comment;