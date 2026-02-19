const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // serves index.html

// Routes
const tweetRoutes = require('./routes/tweetRoutes');
app.use('/api/tweets', tweetRoutes);

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/tweetdb')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
