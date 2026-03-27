const Video = require('../models/Video'); // Import the Video Model

// Get All Videos
const getAllVideos = async (req, res) => {
    try {
        const videos = await Video.find(); // Fetch all videos from DB
        res.status(200).json(videos);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch videos', error });
    }
};

// Add a New Video
const addVideo = async (req, res) => {
    const { title, description, url } = req.body;

    if (!title || !description || !url) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const newVideo = new Video({
            title,
            description,
            url,
        });
        const savedVideo = await newVideo.save(); // Save video to DB
        res.status(201).json(savedVideo);
    } catch (error) {
        res.status(500).json({ message: 'Failed to add video', error });
    }
};

module.exports = {
    getAllVideos,
    addVideo,
};