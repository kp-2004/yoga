import React from 'react'
import './Login.css'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <h2>Welcome back!</h2>
        </div>
        <div className="login-right">
          <h2>Login</h2>
          <p>Please enter your login details to log in.</p>
          <form>
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />
            <div className="options">
              <label>
                <input type="checkbox" /> Keep me logged in
              </label>
              <a href="#">Forgot password?</a>
            </div>
            <button className="login-btn">Log in</button>
            <p>Don't have an account? <a href="#">Create account</a></p>
            <p>or continue with</p>
            <div className="social-icons">
             <FaFacebookF className="icon" />
                       <FaTwitter className="icon" />
                       <FaInstagram className="icon" />
                       <FaYoutube className="icon" />
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login