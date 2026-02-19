const express = require('express');
const router = express.Router();
const Tweet = require('../models/Tweet');

// POST /api/tweets
router.post('/', async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || text.trim().length === 0) {
            return res.status(400).json({ message: 'Tweet cannot be empty' });
        }

        const tweet = new Tweet({ text });
        await tweet.save();

        res.status(201).json(tweet);

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /api/tweets
router.get('/', async (req, res) => {
    try {
        const tweets = await Tweet.find().sort({ createdAt: -1 });
        res.json(tweets);

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
