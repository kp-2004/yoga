import React from 'react'
import './Banner.css'
import img2 from '../../assets/img2.png'

function Banner() {
  return (
    <div className="yoga-banner">
    <div className="content">
      <h1>Practice Yoga. <br /> Anytime. Anywhere.</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
      </p>
      <button className="cta-button">GET 14 DAYS OF FREE YOGA</button>
    </div>
    <div className="image-container">
      <img src={img2} alt="Yoga Pose" className="yoga-image" />
    </div>
  </div>
  )
}

export default Banner