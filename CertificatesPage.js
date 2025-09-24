import React, { useRef } from "react";
import "./CertificatesPage.css";

export default function CertificatesPage({ onBack }) {
  const fileInput = useRef();

  return (
    <>
      <div className="certificates-bg">
        <div className="certificates-card">
          <div className="certificates-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M6 2h12v20H6z" stroke="#7c44de" strokeWidth="2"/>
              <path d="M10 7h4M10 11h4M10 15h4" stroke="#7c44de" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="certificates-title">Fake Certificate Verification</h1>
          <p className="certificates-subtitle">Upload certificate files for authenticity check.</p>

          <label
            className="certificates-dropzone"
            onClick={() => fileInput.current.click()}
            tabIndex={0}
          >
            <div className="certificates-drop-content">
              <span>Choose file or drag and drop</span>
              <small>PDF, JPG, PNG, DOC up to 10MB</small>
            </div>
            <input
              type="file"
              ref={fileInput}
              style={{ display: "none" }}
              accept=".pdf,.jpg,.png,.doc,.docx"
              aria-label="Upload certificate file"
            />
          </label>

          <button className="certificates-scan-btn">SCAN</button>

          <div className="certificates-policy">
            Processing is secure and files are deleted after verification.
          </div>
        </div>
      </div>

      <div className="certificates-back-btn-wrapper">
        <button className="certificates-back-btn" onClick={onBack}>
          ← Back to Home
        </button>
      </div>
    </>
  );
}
