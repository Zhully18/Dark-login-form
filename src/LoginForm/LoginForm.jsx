import React from "react";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { SiHasura } from "react-icons/si";
import { TfiMicrosoftAlt } from "react-icons/tfi";
import "./LoginForm.css";

const LoginForm = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Log in to your account</h2>
        <p className="subtitle">Connect to Neon with:</p>

        <div className="social-login">
          <button className="social-btn google">
            <FaGoogle /> Google
            <span className="last-badge">FAST</span>
          </button>
          <button className="social-btn github">
            <FaGithub /> GitHub
          </button>
          <button className="social-btn microsoft">
            <TfiMicrosoftAlt /> Microsoft
          </button>
          <button className="social-btn hasura">
            <SiHasura /> Hasura
          </button>
        </div>

        <div className="divider">OR LOG IN WITH YOUR EMAIL</div>

        <form>
          <label htmlFor="#">Email</label>
          <input type="email" placeholder="Email" />
          <div className="password-field">
            <label htmlFor="#">Password</label>
            <a href="/" className="forgot-password">
              Forgot Password?
            </a>
          </div>
            <input type="password" placeholder="Password" />
          <button type="submit" className="login-btn" >
            Log in
          </button>
        </form>

        <p className="signup">
          New to Neon? <a href="/">Sign up for an account</a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
