import React from 'react'
import './About.css'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import pose1 from '../../assets/yoga_pose1.jpg'
import pose2 from '../../assets/yoga_pose2.jpg'
import pose3 from '../../assets/yoga_pose3.jpg'
import pose4 from '../../assets/yoga_pose4.jpg'

function About() {
  return (
    <section className="about">
      <div className="about-content">
        <h4>About Us</h4>
        <h2>Why HarmonyBreath Yoga ?</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Ut enim ad minim veniam, quis nostrud.
        </p>
        <div className="social-icons">
        <FaFacebook />
      <FaInstagram />
      <FaTwitter />
      <FaYoutube />
        </div>
        <button className="cta-button">Book Class</button>
      </div>
      <div className="about-images">
        <div className="main-image">
          <img src={pose2} alt="Yoga Pose" />
        </div>
        <div className="image-gallery">
          <img src={pose1} alt="Yoga Pose 1" />
          <img src={pose4} alt="Yoga Pose 2" />
          <img src={pose3} alt="Yoga Pose 3" />
        </div>
      </div>
    </section>
  )
}

export default About