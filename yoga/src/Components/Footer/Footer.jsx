import React from 'react'
import './Footer.css'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-container">
    <div className="footer-content">
      {/* Left Section - Logo & Description */}
      <div className="footer-left">
        <h2 className="logo">HarmonyBreath</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="social-icons">
          <FaFacebookF className="icon" />
          <FaTwitter className="icon" />
          <FaInstagram className="icon" />
          <FaYoutube className="icon" />
        </div>
      </div>

      {/* Middle Section - Quick Links */}
      <div className="footer-links">
        <h3>Quick Links</h3>
        <ul>
          <li>About Us</li>
          <li>Service</li>
          <li>Classes</li>
          <li>Newest Trendy</li>
          <li>Our Instructor</li>
          <li>Testimonials</li>
          <li>Gallery</li>
          <li>Pricing Plan</li>
        </ul>
      </div>

      {/* Right Section - Contact Details */}
      <div className="footer-contact">
        <h3>Contact Us</h3>
        <p>99th, Arround St. Pku City, 28292, Riau Indonesia</p>
        <p><FaPhoneAlt className="icon" /> Call Us: +827 123 - 456 - 7891</p>
        <p><FaEnvelope className="icon" /> Mail Us: info@evaniayogastudio.com</p>
      </div>
    </div>
  </footer>
  )
}

export default Footer