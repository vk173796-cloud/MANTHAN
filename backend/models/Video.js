const mongoose = require('mongoose');

// Define the schema for a video
const videoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true, // Title is required
        },
        description: {
            type: String,
            required: true, // Description is required
        },
        url: {
            type: String,
            required: true, // URL is required
        },
        uploadDate: {
            type: Date,
            default: Date.now, // Default to the current date/time
        },
    },
    { timestamps: true } // Automatically add createdAt and updatedAt
);

// Create a model from the schema
const Video = mongoose.model('Video', videoSchema);

module.exports = Video;