import React, { useRef, useState } from "react";
import Sentiment from "sentiment";
import "./NewsPage.css";

const HF_API_TOKEN = "hf_your_huggingface_api_key_here";
const GOOGLE_API_KEY = "AIzaSyC18NPC9qN81FSK1ltet5mex4zz77Z1PPw";

const sentiment = new Sentiment();

const fakeNewsKeywords = [
  "won rupees",
  "congratulations",
  "click here",
  "claim your reward",
  "prize",
  "free",
  "alert",
  "winner",
  "urgent",
  "act now",
  "limited time",
  "exclusive deal",
  "no cost",
  "cash bonus",
  "guaranteed",
  "verify your account",
  "don't miss",
  "risk free",
  "bitcoin",
  "investment opportunity",
  "loan approved",
  "100% free",
  "instant",
  "double your income",
  "work from home",
  "cheap",
  "discount",
];

const credibleSources = [
  "cnn",
  "bbc",
  "reuters",
  "ap news",
  "the guardian",
  "al jazeera",
  "fox news",
  "npr",
  "bbc news",
];

// Helper: Regex whole word check for keywords
const containsKeyword = (text, keywords) => {
  for (const keyword of keywords) {
    const pattern = new RegExp(`\\b${keyword.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, "i");
    if (pattern.test(text)) return true;
  }
  return false;
};

// Loading Spinner Component
const Spinner = () => (
  <div className="spinner" aria-label="Loading">
    <style>{`
      .spinner {
        border: 4px solid rgba(0,0,0,.1);
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border-left-color: #7d3cff;
        animation: spin 1s linear infinite;
        margin: 1rem auto;
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export default function NewsPage({ onBack }) {
  const fileInput = useRef();
  const [newsText, setNewsText] = useState("");
  const [newsURL, setNewsURL] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [factCheckResults, setFactCheckResults] = useState(null);
  const [sentimentScore, setSentimentScore] = useState(null);
  const [sentimentCategory, setSentimentCategory] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const getSentimentCategory = (score) => {
    if (score <= -3) return "Very Negative";
    if (score < 0) return "Negative";
    if (score === 0) return "Neutral";
    if (score <= 3) return "Positive";
    return "Very Positive";
  };

  async function callHuggingFace(text) {
    try {
      const res = await fetch(
        "https://api-inference.huggingface.co/models/mrm8488/bert-tiny-fake-news",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${HF_API_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ inputs: text }),
        }
      );
      if (!res.ok) throw new Error(`Hugging Face API error ${res.status}`);
      const data = await res.json();
      return data;
    } catch (e) {
      console.error("Hugging Face API Error:", e);
      return null;
    }
  }

  async function callGoogleFactCheck(query) {
    try {
      const url = `https://factchecktools.googleapis.com/v1alpha1/claims:search?query=${encodeURIComponent(
        query
      )}&key=${GOOGLE_API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Google Fact Check API error ${res.status}`);
      const data = await res.json();
      return data.claims || [];
    } catch (e) {
      console.error("Google Fact Check API Error:", e);
      return [];
    }
  }

  // Extract text content from URL using CORS proxy and HTML parser
  const fetchTextFromURL = async (url) => {
    try {
      const response = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`);
      if (!response.ok) throw new Error("Failed to fetch URL content");
      const html = await response.text();
      // Basic HTML parse to extract paragraphs
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = html;
      const paragraphs = Array.from(tempDiv.querySelectorAll("p"));
      return paragraphs.map(p => p.innerText).join("\n\n");
    } catch (e) {
      setError("Could not fetch or parse text from the URL.");
      return "";
    }
  };

  const combineSignals = (modelResult, factClaims, foundCredibleSource, textSentimentScore) => {
    const disproved = factClaims.some(
      (claim) =>
        claim.textualRating?.text.toLowerCase().includes("false") ||
        claim.textualRating?.text.toLowerCase().includes("pants on fire")
    );

    if (disproved) return { pred: "Disproved Fake News", conf: 1 };
    if (foundCredibleSource) return { pred: "Likely Real News (Credible Source)", conf: 0.95 };
    if (modelResult) {
      let label = modelResult[0].label;
      let score = modelResult[0].score;
      if (label === "FAKE" && score > 0.7) return { pred: "Potentially Fake News (Model)", conf: score };
      else return { pred: "Likely Real News (Model)", conf: score };
    }
    if (textSentimentScore < -3) return { pred: "Potentially Fake News (Sentiment)", conf: 0.6 };
    else return { pred: "Likely Real News (Sentiment)", conf: 0.6 };
  };

  const analyzeText = async (text) => {
    setError(null);
    setProcessing(true);
    setPrediction(null);
    setConfidence(null);
    setFactCheckResults(null);
    setSentimentScore(null);
    setSentimentCategory(null);

    const lowerText = text.toLowerCase();

    if (containsKeyword(lowerText, fakeNewsKeywords)) {
      setPrediction("Potentially Fake News (Keyword Match)");
      setConfidence(1);
      setProcessing(false);
      return;
    }

    const foundCredibleSource = containsKeyword(lowerText, credibleSources);

    const modelResult = await callHuggingFace(text);

    const factClaims = await callGoogleFactCheck(text.slice(0, 100));

    const sentResult = sentiment.analyze(text);
    setSentimentScore(sentResult.score);
    setSentimentCategory(getSentimentCategory(sentResult.score));

    const combined = combineSignals(modelResult, factClaims, foundCredibleSource, sentResult.score);

    setPrediction(combined.pred);
    setConfidence(combined.conf.toFixed(2));
    setFactCheckResults(factClaims);

    setProcessing(false);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type === "text/plain") {
      const text = await file.text();
      setNewsText(text);
      await analyzeText(text);
    } else {
      setError("Only plain text (.txt) files allowed");
    }
  };

  const handleTextChange = (e) => {
    setNewsText(e.target.value);
  };

  const handleURLChange = (e) => {
    setNewsURL(e.target.value);
  };

  const handleScan = async () => {
    setError(null);
    if (newsURL.trim()) {
      setProcessing(true);
      const urlText = await fetchTextFromURL(newsURL.trim());
      if (!urlText) {
        setError("Failed to extract text from URL.");
        setProcessing(false);
        return;
      }
      setNewsText(urlText);
      await analyzeText(urlText);
      setProcessing(false);
    } else if (newsText.trim()) {
      await analyzeText(newsText);
    } else {
      setError("Please enter news text or URL.");
    }
  };

  return (
    <>
      <div className="det-purple-bg">
        <div className="det-fancy-card">
          <div className="det-icon-circle" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 6V11C20 16.22 16.53 20.277 12 22C7.47 20.282 4 16.225 4 11V6L12 2Z"
                stroke="#7d3cff"
                strokeWidth="2"
              />
            </svg>
          </div>

          <h1 className="det-bold-title">Fake News Detection</h1>
          <p className="det-subtext">Upload news articles, paste text or provide news URL to verify authenticity</p>

          <input
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
            aria-label="News article URL input"
            type="url"
            placeholder="Paste news article URL here"
            value={newsURL}
            onChange={handleURLChange}
          />

          <textarea
            placeholder="Paste news text here..."
            value={newsText}
            onChange={handleTextChange}
            rows={5} // smaller textarea
            aria-label="News text input"
            style={{ width: "100%", padding: "1rem", marginBottom: "1rem" }}
          />

          <label
            className="det-dropzone"
            onClick={() => fileInput.current.click()}
            tabIndex={0}
            aria-label="Upload news file"
          >
            <div className="det-drop-content">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 15V8M12 8L9 11M12 8L15 11M20 18V19A2 2 0 0 1 18 21H6A2 2 0 0 1 4 19V18"
                  stroke="#a259ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span><span className="det-drop-choose">Choose file</span> or drag and drop</span>
              <div className="det-file-note">TXT files up to 10MB</div>
            </div>
            <input
              type="file"
              ref={fileInput}
              style={{ display: "none" }}
              accept=".txt"
              aria-label="Upload news file"
              onChange={handleFileChange}
            />
          </label>

          <button className="pretty-scan-btn" onClick={handleScan} disabled={processing} aria-busy={processing}>
            <span className="scan-icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13 3L4 14H13V21L20 10H13V3Z" fill="#fff" />
              </svg>
            </span>
            <span>{processing ? "Processing..." : "SCAN"}</span>
          </button>

          {error && <div role="alert" style={{ color: "red", marginTop: "1rem" }}>{error}</div>}

          {processing && <Spinner />}

          {prediction && !processing && (
            <div style={{ marginTop: "1rem" }}>
              {confidence && <>
                <strong>Confidence Score: </strong>{confidence}
                <br />
              </>}
              {sentimentScore !== null && <>
                <strong>Sentiment Score: </strong>{sentimentScore} ({sentimentCategory})
                <br />
              </>}
              <strong>Prediction: </strong>
              <span style={{ color: prediction.includes("Fake") ? "red" : "green" }}>{prediction}</span>
            </div>
          )}

          {factCheckResults && factCheckResults.length > 0 && (
            <section aria-label="Fact check results" style={{ marginTop: "1rem" }}>
              <h4>Fact Check Results:</h4>
              <ul style={{ maxHeight: "200px", overflowY: "auto", paddingLeft: "1.2rem" }}>
                {factCheckResults.map((claim, i) => (
                  <li key={i} style={{ marginBottom: "1rem" }}>
                    <p><b>{claim.text}</b></p>
                    <p>
                      Rating: <strong>{claim.textualRating?.text || "N/A"}</strong><br />
                      Source: {claim.claimReview?.[0]?.publisher?.name || "Unknown"}<br />
                      Date: {claim.claimReview?.[0]?.publicationDate || "Unknown"}
                    </p>
                    <a href={claim.claimReview?.[0]?.url} target="_blank" rel="noreferrer" style={{ color: "#7d3cff" }}>
                      More info
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="det-policy" aria-hidden="true">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M12 3L4 7v4c0 5 4 9 8 9s8-4 8-9V7l-8-4z" stroke="#a259ff" strokeWidth="2" />
            </svg>
            <span>Your news articles are processed securely and deleted after verification.</span>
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
          aria-label="Back to home"
        >
          ← Back to Home
        </button>
      </div>
    </>
  );
}
