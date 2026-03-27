const express = require('express');
const router = express.Router();
const { getAllVideos, addVideo } = require('../controllers/videoController'); // Import controllers

// Route to GET all videos
router.get('/', getAllVideos);

// Route to POST (add) a new video
router.post('/', addVideo);

module.exports = router;