import React from 'react'
import './ContactUs.css'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function ContactUs() {
  return (
    <div className="contact">
    {/* Left Section - Contact Info */}
    <div className="contact-left">
      <h2>Contact Us</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec malesuada
        lorem maximus mauris scelerisque, at rutrum nulla dictum.
      </p>

      <div className="contact-info">
        <div className="info-item">
          <FaMapMarkerAlt className="icon" />
          <div>
            <h4>Studio Address</h4>
            <p>99th, Around St. Pku City, 20232, Riau Indonesia</p>
          </div>
        </div>

        <div className="info-item">
          <FaPhoneAlt className="icon" />
          <div>
            <h4>Call Us</h4>
            <p>+621 123 456 7891</p>
          </div>
        </div>

        <div className="info-item">
          <FaEnvelope className="icon" />
          <div>
            <h4>Mail Us</h4>
            <p>info@yogastudio.com</p>
          </div>
        </div>
      </div>
    </div>

    {/* Right Section - Contact Form */}
    <div className="contact-right">
      <form className="contact-form">
        <div className="form-group">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
        </div>
        <input type="text" placeholder="Subject" required />
        <textarea placeholder="Message" rows="4" required></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  </div>
  )
}

export default ContactUs