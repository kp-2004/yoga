import React from 'react'
import './Signup.css'

function Signup() {
  return (
    <div className="signup-container">
    <div className="signup-box">
      <div className="signup-left">
        <h2>Let's Get Started!</h2>
      </div>
      <div className="signup-right">
        <h2>Create Account</h2>
        <form>
          <div className="input-group">
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
          </div>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <div className="terms">
            <input type="checkbox" required /> I agree with <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
          </div>
          <button className="signup-btn">Create Account</button>
          <p>OR</p>
          <button className="google-btn">Sign up with Google</button>
          <p>Already have an account? <a href="#">Log in</a></p>
        </form>
      </div>
    </div>
  </div>
  )
}

export default Signup