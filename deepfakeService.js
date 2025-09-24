const { spawn } = require('child_process');

exports.analyzeImage = (imagePath) => {
  return new Promise((resolve, reject) => {
    const python = spawn('python3', ['backend/services/deepfake_inference.py', '--image', imagePath]);
    let result = '';
    python.stdout.on('data', data => {
      result += data.toString();
    });
    python.stderr.on('data', err => {
      reject(err.toString());
    });
    python.on('close', () => {
      try {
        resolve(JSON.parse(result));
      } catch (err) {
        reject('Python script error: ' + result);
      }
    });
  });
};

exports.analyzeVideo = (videoPath) => {
  return new Promise((resolve, reject) => {
    const python = spawn('python3', ['backend/services/deepfake_inference.py', '--video', videoPath]);
    let result = '';
    python.stdout.on('data', data => {
      result += data.toString();
    });
    python.stderr.on('data', err => {
      reject(err.toString());
    });
    python.on('close', () => {
      try {
        resolve(JSON.parse(result));
      } catch (err) {
        reject('Python script error: ' + result);
      }
    });
  });
};
