import React from 'react'
import './Class.css'
import img1 from '../../assets/yoga_pose1.jpg'
import img2 from '../../assets/yoga_pose2.jpg'
import img3 from '../../assets/yoga_pose3.jpg'
import img4 from '../../assets/yoga_pose4.jpg'

function Class() {
  return (
    <div className="yoga-class-container">
      <div className="heading">
        <h3>Our Classes</h3>
        <h1>Explore Our Yoga Class</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt<br>
        </br> ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis no.</p>
        </div>
        <div className="yoga-container">
        <div className="yoga-card">
        <img src={img1} alt="Aerial Yoga" height={300} width={300} />
        <button className="read-more red">Read More</button>
      </div>
      <div className="yoga-card">
        <img src={img2} alt="Indoor Yoga" height={300} width={300} />
        <button className="read-more red">Read More</button>
      </div>
      <div className="yoga-card">
        <img src={img3} alt="Outdoor Yoga" height={300} width={300} />
        <button className="read-more navy">Read More</button>
      </div>
      <div className="yoga-card">
        <img src={img4} alt="Stretch Yoga" height={300} width={300} />
        <button className="read-more navy">Read More</button>
      </div>
    </div>
    </div>
  )
}

export default Class