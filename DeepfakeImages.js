import React, { useRef, useState } from "react";
import "./DeepfakeImages.css";

export default function DeepfakeImages({ onBack }) {
  const fileInput = useRef();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);

  function handleFileChange(e) {
    setSelectedFile(e.target.files[0]);
  }

  async function handleUpload() {
    if (!selectedFile) {
      alert("Please select a file first");
      return;
    }
    setUploading(true);
    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const response = await fetch("/api/deepfake/image", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Upload failed");
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Upload error: " + error.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <div className="det-purple-bg">
        <div className="det-fancy-card">
          <div className="det-icon-circle">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 6V11C20 16.22 16.53 20.277 12 22C7.47 20.282 4 16.225 4 11V6L12 2Z"
                stroke="#7dcff"
                strokeWidth="2"
              />
            </svg>
          </div>

          <h1 className="det-bold-title">Deepfake Images Detection</h1>
          <p className="det-subtext">Upload images to analyze for deepfake indicators</p>

          <label
            className="det-dropzone"
            htmlFor="image-upload"
            onClick={() => fileInput.current.click()}
            tabIndex={0}
          >
            <div className="det-drop-content">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 15V8M12 8L9 11M12 8L15 11M20 18V19A2 2 0 0 1 18 21H6A2 2 0 0 1 4 19V18"
                  stroke="#a259ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                <span className="det-choose-file">Choose file</span> or drag and drop
              </span>
              <div className="det-file-note">JPEG, PNG, BMP, GIF up to 20MB</div>
            </div>
            <input
              id="image-upload"
              type="file"
              ref={fileInput}
              style={{ display: "none" }}
              accept="image/*"
              aria-label="Upload image files"
              onChange={handleFileChange}
            />
          </label>

          <button
            className="pretty-scan-btn"
            onClick={handleUpload}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "SCAN"}
          </button>

          {result && (
            <div style={{ marginTop: 20 }}>
              <p>Fake Confidence: {(result.fake_confidence * 100).toFixed(2)}%</p>
              <p>Real Confidence: {(result.real_confidence * 100).toFixed(2)}%</p>
            </div>
          )}

          <div className="det-policy">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path
                d="M12 3L4 7v4c0 5 4 9 8 9s8-4 8-9V7l-8-4z"
                stroke="#a259ff"
                strokeWidth="2"
              />
            </svg>
            <span>Your uploaded images are processed securely and removed after verification.</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
        <button
          className="det-back-btn"
          onClick={onBack}
          style={{
            backgroundColor: "#f5f4fd",
            color: "#4e2e79",
            border: "none",
            borderRadius: "10px",
            padding: "0.7rem 2.5rem",
            fontSize: "1rem",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 5px 20px rgba(140, 91, 255, 0.2)",
          }}
        >
          ← Back to Deepfake
        </button>
      </div>
    </>
  );
}
