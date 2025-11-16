const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const blogRoutes = require('./routes/blogRoutes');
const commentRoutes = require('./routes/commentRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/blogs', blogRoutes);
app.use('/api/comments', commentRoutes);

// Sync database and start server
sequelize.sync({ force: false }).then(() => {
    console.log('Database synced');
    app.listen(5000, () => {
        console.log('Server running on port 5000');
    });
}).catch(err => console.error('Database sync error:', err));