const mongoose = require('mongoose');

const tweetSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        maxlength: 140
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Tweet', tweetSchema);
