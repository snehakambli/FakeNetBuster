import React, { useState, useEffect } from "react";
import "./HomePage.css";

function HackingTypewriter({ texts, className }) {
  const [displayedText, setDisplayedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex % texts.length];
    let timeout;

    if (!isDeleting && displayedText.length < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentText.substring(0, displayedText.length + 1));
      }, 150);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentText.substring(0, displayedText.length - 1));
      }, 100);
    } else if (!isDeleting) {
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      }, 500);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, textIndex, texts]);

  return (
    <span className={className}>
      {displayedText}
      <span className="cursor">|</span>
    </span>
  );
}

export default function HomePage(props) {
  const detectionTypes = [
    "DEEPFAKE VIDEOS",
    "FAKE DOCUMENTS",
    "FAKE CERTIFICATES",
    "FAKE NEWS",
  ];

  return (
    <div className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-title-row">
            <h2 className="hero-title-detect">DETECT</h2>
            <HackingTypewriter 
              texts={detectionTypes} 
              className="hero-title-typewriter" 
            />
          </div>
          <p className="hero-description">
            <span className="system-tag">[SYSTEM]</span> Advanced AI detection platform to identify manipulated media, documents, and misinformation.
          </p>
        </div>

        <div className="vertical-detections">
          <section 
            className="detection-box" 
            role="button" 
            tabIndex={0} 
            onClick={() => props.onNavigate('deepfake')}
            onKeyPress={e => { if (e.key === "Enter") props.onNavigate('deepfake'); }}
          >
            <h3 className="detection-title">Deepfake Detection</h3>
            <p className="detection-desc">Upload and analyze videos or images for deepfake content.</p>
          </section>

          <section 
            className="detection-box" 
            role="button" 
            tabIndex={0} 
            onClick={() => props.onNavigate('documents')}
            onKeyPress={e => { if (e.key === "Enter") props.onNavigate('documents'); }}
          >
            <h3 className="detection-title">Fake Documents</h3>
            <p className="detection-desc">Verify authenticity of certificates and official documents.</p>
          </section>

          <section 
            className="detection-box" 
            role="button" 
            tabIndex={0} 
            onClick={() => props.onNavigate('certificates')}
            onKeyPress={e => { if (e.key === "Enter") props.onNavigate('certificates'); }}
          >
            <h3 className="detection-title">Fake Certificates</h3>
            <p className="detection-desc">Check validity of academic and professional certificates.</p>
          </section>

          <section 
            className="detection-box" 
            role="button" 
            tabIndex={0} 
            onClick={() => props.onNavigate('news')}
            onKeyPress={e => { if (e.key === "Enter") props.onNavigate('news'); }}
          >
            <h3 className="detection-title">Fake News</h3>
            <p className="detection-desc">Analyze news articles and sources for misinformation.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
