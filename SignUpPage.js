import React, { useState } from "react";
import "../App.css";
import { FakeNetBusterLogo } from "../FakeNetBusterLogo";

const SignUpPage = (props) => {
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
          <button className="default-btn" onClick={props.onToggle}>
            LOG IN
          </button>
          <button className="selected-btn" disabled>
            SIGN UP
          </button>
        </div>
        <div className="login-box">
          <h2>Create Account</h2>
          <div className="desc">Join the fight against digital deception</div>
          <form>
            <div className="input-label">Username</div>
            <input className="input" name="username" type="text" placeholder="Choose a username" disabled />
            <div className="input-label">Email</div>
            <input className="input" name="email" type="email" placeholder="Enter your email" disabled />
            <div className="input-label">Password</div>
            <input className="input" name="password" type="password" placeholder="Create a password" disabled />
            <div className="input-label">Confirm Password</div>
            <input className="input" name="confirmPassword" type="password" placeholder="Confirm your password" disabled />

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

export default SignUpPage;
