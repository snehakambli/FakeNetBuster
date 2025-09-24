const fs = require('fs');
exports.removeFile = (filePath) => {
  fs.unlink(filePath, (err) => {
    if (err) console.error('File removal error:', err);
  });
};
