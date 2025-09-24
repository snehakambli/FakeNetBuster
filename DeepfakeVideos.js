import React, { useRef } from "react";
import "./DeepfakeVideos.css";

export default function DeepfakeVideos({ onBack }) {
  const fileInput = useRef();

  return (
    <>
      <div className="det-purple-bg">
        <div className="det-fancy-card">
          <div className="det-icon-circle">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 6V11C20 16.22 16.53 20.277 12 22C7.47 20.282 4 16.225 4 11V6L12 2Z"
                stroke="#7d3cff"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h1 className="det-bold-title">Deepfake Videos Detection</h1>
          <p className="det-subtext">Upload video to verify authenticity</p>
          <label
            className="det-dropzone"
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
                <span className="det-drop-choose">Choose file</span> or drag and drop
              </span>
              <div className="det-file-note">
                MP4, AVI, MOV up to 50MB
              </div>
            </div>
            <input
              type="file"
              ref={fileInput}
              style={{ display: "none" }}
              accept=".mp4,.avi,.mov"
              aria-label="Upload video file"
            />
          </label>
          <button className="pretty-scan-btn">
            <span className="scan-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13 3L4 14H13V21L20 10H13V3Z" fill="#fff" />
              </svg>
            </span>
            <span>SCAN</span>
          </button>
          <div className="det-policy">
            <svg
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 3L4 7v4c0 5 4 9 8 9s8-4 8-9V7l-8-4zm0 0v7m-6 7l2.5-2m5-2l2.5 2"
                stroke="#a259ff"
                strokeWidth="2"
              />
            </svg>
            <span>
              Your videos are processed securely and deleted after verification.
            </span>
          </div>
        </div>
      </div>
      {/* Back button right below container */}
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
            transition: "background 0.2s ease",
          }}
        >
          &larr; Back to Deepfake
        </button>
      </div>
    </>
  );
}
