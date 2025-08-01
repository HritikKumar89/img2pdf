const express = require('express');
const router = express.Router();
const uploadImage = require('../middleware/uploadImage');
const { convertImagesToPDF } = require('../controllers/imageToPdfController');

// POST /convert-images
router.post('/', uploadImage.array('images', 10), convertImagesToPDF);

module.exports = router;
