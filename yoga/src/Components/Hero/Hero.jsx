import React from 'react'
import './Hero.css'
import image5 from '../../assets/image5.png'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h4>Yoga From The Heart</h4>
        <h1>WELCOME TO OUR <span>HarmonyBreath</span></h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
          ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <button className="cta-button">Join the Classes</button>
      </div>
      <div className="hero-image">
        <img src={image5} alt="Yoga Pose" />
      </div>
    </section>
  )
}

export default Hero