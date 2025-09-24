import React, { useRef, useState } from "react";
import "./DocumentsPage.css";

export default function DocumentsPage({ onBack }) {
  const fileInput = useRef();
  const [file, setFile] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setError(null);
    setVerdict(null);
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
    }
  };

  const handleScan = async () => {
    if (!file) {
      setError("Please upload a document file first.");
      return;
    }
    setProcessing(true);
    setError(null);
    setVerdict(null);

    try {
      const formData = new FormData();
      formData.append("document", file);

      // Make sure this URL matches backend server location & port
      const response = await fetch("http://localhost:4000/api/verify-document", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Verification failed with status code ${response.status}`);
      }

      const result = await response.json();

      setVerdict(result);
    } catch (err) {
      setError(err.message || "An unknown error occurred during verification.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <div className="det-purple-bg">
        <div className="det-fancy-card">
          <div className="det-icon-circle" aria-hidden="true">
            {/* (SVG icon as before) */}
          </div>
          <h1 className="det-bold-title">Fake Documents Detection</h1>
          <p className="det-subtext">Upload document to verify authenticity</p>

          <label className="det-dropzone" onClick={() => fileInput.current.click()} tabIndex={0} aria-label="Upload document file">
            <div className="det-drop-content">
              {/* (Upload Icon as before) */}
              <span><span className="det-drop-choose">Choose file</span> or drag and drop</span>
              <div className="det-file-note">PDF, JPG, PNG, DOC up to 10MB</div>
            </div>
            <input
              type="file"
              ref={fileInput}
              style={{ display: "none" }}
              accept=".pdf,.jpg,.png,.doc,.docx"
              aria-label="Upload document file"
              onChange={handleFileChange}
              disabled={processing}
            />
          </label>

          <button
            className="pretty-scan-btn"
            onClick={handleScan}
            disabled={processing}
            aria-busy={processing}
            aria-label="Scan document button"
          >
            {/* Scan Icon */}
            <span>{processing ? "Processing..." : "SCAN"}</span>
          </button>

          {error && <div role="alert" style={{ color: "red", marginTop: "1rem" }}>{error}</div>}

          {verdict && (
            <div style={{ marginTop: "1rem" }}>
              {verdict.isAuthentic ? (
                <p style={{ color: "green", fontWeight: "bold" }}>Document is Authentic</p>
              ) : (
                <p style={{ color: "red", fontWeight: "bold" }}>Document is Forged</p>
              )}
              {verdict.details && (
                <pre style={{ whiteSpace: "pre-wrap", backgroundColor: "#f3f3f3", padding: "1rem", borderRadius: "5px" }}>
                  {JSON.stringify(verdict.details, null, 2)}
                </pre>
              )}
            </div>
          )}
          {/* Policy message */}
          <div className="det-policy" aria-hidden="true" style={{ marginTop: "1rem", display: "flex", alignItems: "center" }}>
            {/* Your icon here */}
            <span>Your documents are processed securely and deleted after verification.</span>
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
            transition: "background 0.2s ease",
          }}
        >
          &larr; Back to Home
        </button>
      </div>
    </>
  );
}
