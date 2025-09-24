import React, { useState } from "react";
import "./DeepfakePage.css";

export default function DeepfakePage({ onNavigate }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", padding: 16 }}>
      <div
        style={{
          display: "flex",
          gap: "2rem",
          marginBottom: 16,
        }}
      >
        {/* Deepfake Images Container */}
        <div
          className={`deepfake-card ${hovered === "images" ? "hover" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => onNavigate("deepfake-images")}
          onKeyPress={e => {
            if (e.key === "Enter") onNavigate("deepfake-images");
          }}
          onMouseEnter={() => setHovered("images")}
          onMouseLeave={() => setHovered(null)}
          style={{
            flex: 1,
            background: "white",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            cursor: "pointer",
            transition: "transform 0.2s",
          }}
        >
          <h2 style={{ color: "#6b21a8", fontWeight: "bold", marginBottom: 16 }}>
            Deepfake Images
          </h2>
          <p style={{ color: "#4b5563" }}>
            Upload images to analyze for potential deepfake indicators using advanced AI algorithms.
          </p>
        </div>

        {/* Deepfake Videos Container */}
        <div
          className={`deepfake-card ${hovered === "videos" ? "hover" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => onNavigate("deepfake-videos")}
          onKeyPress={e => {
            if (e.key === "Enter") onNavigate("deepfake-videos");
          }}
          onMouseEnter={() => setHovered("videos")}
          onMouseLeave={() => setHovered(null)}
          style={{
            flex: 1,
            background: "white",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            cursor: "pointer",
            transition: "transform 0.2s",
          }}
        >
          <h2 style={{ color: "#6b21a8", fontWeight: "bold", marginBottom: 16 }}>
            Deepfake Videos
          </h2>
          <p style={{ color: "#4b5563" }}>
            Upload videos or provide video links to scan for deepfake content with high accuracy and speed.
          </p>
        </div>
      </div>
      <button
        onClick={() => onNavigate("home")}
        style={{
          cursor: "pointer",
          background: "transparent",
          border: "none",
          color: "#f8f3fbff",
          fontWeight: "bold",
          fontSize: 16,
          display: "block",
          margin: "0 auto",
          paddingTop: 12,
          textDecoration: "underline",
        }}
        aria-label="Back to Home"
      >
        ← Back to Home
      </button>
    </div>
  );
}
