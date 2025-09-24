const deepfakeService = require('../services/deepfakeService');

exports.detectImage = async (req, res) => {
  try {
    const result = await deepfakeService.analyzeImage(req.file.path);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.detectVideo = async (req, res) => {
  try {
    const result = await deepfakeService.analyzeVideo(req.file.path);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
