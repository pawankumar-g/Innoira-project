import React, { useState } from "react";
import { FaGoogle, FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { BsSun, BsMoon } from "react-icons/bs";
import Navbar from "./Navbar";
import Footer from "../../Footer";
import "./SigninSignup.css";

export default function SigninSignup({ onNavigateHome, onNavigateToSection }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // State for form inputs
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signUpUsername, setSignUpUsername] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");

  return (
    <div className="signin-signup-page-wrapper">
      <Navbar
        onHomeClick={onNavigateHome}
        onNavigateToSection={onNavigateToSection}
      />
      <main className="signin-signup-main">
        <div
          id="signin"
          className={`page ${darkMode ? "dark" : "light"}`}
        >
          {/* Dark Mode Toggle */}
          <button className="toggle-theme" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <BsSun /> : <BsMoon />}
          </button>

          <div className={`container ${isSignUp ? "sign-up-mode" : ""}`}>
            {/* Left Sign In Form */}
            <div className="form-box sign-in">
            <h2>Sign In</h2>
            <div className="social-login">
              <button className="social-btn google"><FaGoogle /></button>
              <button className="social-btn facebook"><FaFacebookF /></button>
              <button className="social-btn linkedin"><FaLinkedinIn /></button>
              <button className="social-btn github"><FaGithub /></button>
            </div>
            <p className="small-text">or use your email password</p>

            <div className="input-box">
              <input
                type="email"
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
                required
              />
              <label>Email</label>
            </div>
            <div className="input-box">
              <input
                type="password"
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
                required
              />
              <label>Password</label>
            </div>
            <p className="forgot">Forgot your password?</p>
            <button className="btn">Sign In</button>

            <p>
              Don’t have an account?{" "}
              <span onClick={() => setIsSignUp(true)}>Sign Up</span>
            </p>
          </div>

          {/* Right Sign Up Form */}
          <div className="form-box sign-up">
            <h2>Sign Up</h2>
            <div className="input-box">
              <input
                type="text"
                value={signUpUsername}
                onChange={(e) => setSignUpUsername(e.target.value)}
                required
              />
              <label>Username</label>
            </div>
            <div className="input-box">
              <input
                type="email"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                required
              />
              <label>Email</label>
            </div>
            <div className="input-box">
              <input
                type="password"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                required
              />
              <label>Password</label>
            </div>
            <button className="btn">Sign Up</button>

            <p>
              Already have an account?{" "}
              <span onClick={() => setIsSignUp(false)}>Sign In</span>
            </p>
          </div>

          {/* Animated Blue Panel */}
          <div className="color-panel">
            <div className="panel-content">
              {isSignUp ? (
                <>
                  <h3>Welcome Back!</h3>
                  <p>To keep connected, please sign in</p>
                  <button className="btn white" onClick={() => setIsSignUp(false)}>
                    Sign In
                  </button>
                </>
              ) : (
                <>
                  <h3>Hello, Friend!</h3>
                  <p>Register to explore all features</p>
                  <button className="btn white" onClick={() => setIsSignUp(true)}>
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      </main>
      <Footer />
    </div>
  );
}
