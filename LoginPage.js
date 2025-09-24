import React, { useState } from "react";
import "../App.css";
import { FakeNetBusterLogo } from "../FakeNetBusterLogo";

const LoginPage = (props) => {
  const [isLogin, setIsLogin] = useState(true);
  const [inputs, setInputs] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  // Switch between login and signup screens
  function handleToggle() {
    setIsLogin(!isLogin);
    setError("");
    setInputs({ username: "", password: "" });
  }

  return (
    <div className="main-bg">
      <div className="center-content">
        <FakeNetBusterLogo className="login-logo" />
        <h1 className="title">FAKE NET BUSTER</h1>
        <p className="subtitle">
          Advanced AI detection for deepfakes,<br />
          manipulated media, fake documents, and misinformation.<br />
          Protect yourself from digital deception.
        </p>
        <div className="btn-group">
          <button
            className={isLogin ? "selected-btn" : "default-btn"}
            onClick={() => setIsLogin(true)}
          >
            LOG IN
          </button>
          <button
            className={!isLogin ? "selected-btn" : "default-btn"}
            onClick={() => setIsLogin(false)}
          >
            SIGN UP
          </button>
        </div>
        <div className="login-box">
          <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <div className="desc">
            {isLogin
              ? "Access your fake detection dashboard"
              : "Join the fight against digital deception"}
          </div>
          <form>
            <div className="input-label">Username</div>
            <input className="input" name="username" type="text" value={inputs.username} placeholder="Enter your username" disabled />
            <div className="input-label">Password</div>
            <input className="input" name="password" type="password" value={inputs.password} placeholder="Enter your password" disabled />

            {error && <div style={{ color: "#b32d2d", marginTop: 10 }}>{error}</div>}
            <button
              className="start-btn"
              type="button"
              onClick={props.onGetStarted}
            >
              GET STARTED
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
