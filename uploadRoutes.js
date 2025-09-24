const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

router.post('/verify-document', upload.single('document'), (req, res) => {
  console.log('Received file:', req.file);

  if (!req.file) {
    return res.status(400).json({ error: 'No file received' });
  }

  // Here you would add your real verification logic
  // For demo, returning a dummy response:
  res.json({
    isAuthentic: true,
    details: "Dummy verification result: Document successfully received and processed.",
  });
});

module.exports = router;
