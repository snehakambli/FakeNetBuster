const express = require('express');
const router = express.Router();
const multer = require('multer');
const deepfakeController = require('../controllers/deepfakeController');

const upload = multer({ dest: 'uploads/' });

router.post('/image', upload.single('image'), deepfakeController.detectImage);
router.post('/video', upload.single('video'), deepfakeController.detectVideo);

module.exports = router;
