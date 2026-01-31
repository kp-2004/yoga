import React from 'react'
import './Benefit.css'
import yoga_pose from '../../assets/yoga_pose.png'

function Benefit() {
  
      const benefits = [
    { title: "Ease & Reduce Pain", icon: "🧘", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { title: "Improve Flexibility", icon: "🤸", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { title: "Reduce Stress & Anxiety", icon: "🧠", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { title: "Increase Muscle Strength", icon: "💪", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { title: "Sleep Better", icon: "😴", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { title: "And So Much More", icon: "✨", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }
  ];


  return (
    <div className="yoga-benefits">
    <h2>Yoga Can Help You</h2>
    <p className="description">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>

    <div className="benefits-container">
      <div className="benefits-list">
        {benefits.slice(0, 3).map((benefit, index) => (
          <div key={index} className="benefit">
            <span className="icon">{benefit.icon}</span>
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="image-container">
        <img src={yoga_pose} className="yoga-image" />
      </div>

      <div className="benefits-list">
        {benefits.slice(3, 6).map((benefit, index) => (
          <div key={index} className="benefit">
            <span className="icon">{benefit.icon}</span>
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

export default Benefit