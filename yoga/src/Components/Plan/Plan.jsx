import React from 'react'
import './Plan.css'
import { FaHandHoldingHeart, FaSpa, FaLeaf } from "react-icons/fa";

function Plan() {
    const plans = [
        {
          title: "Basic",
          price: "$30",
          icon: <FaLeaf />,
          benefits: ["Vestibulum in odio eget lorem.", "Pharetra aliquet lectus lacus.", "Suspendisse efficitur nunc nec."],
        },
        {
          title: "Premium",
          price: "$70",
          icon: <FaSpa />,
          benefits: ["Vestibulum in odio eget lorem.", "Pharetra aliquet lectus lacus.", "Suspendisse efficitur nunc nec."],
        },
        {
          title: "Standard",
          price: "$50",
          icon: <FaHandHoldingHeart />,
          benefits: ["Vestibulum in odio eget lorem.", "Pharetra aliquet lectus lacus.", "Suspendisse efficitur nunc nec."],
        },
      ];
  return (
    <div className="pricing-section">
      <h2>Our Pricing Plan</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="pricing-container">
        {plans.map((plan, index) => (
          <div key={index} className="pricing-card">
            <div className="icon">{plan.icon}</div>
            <h3>{plan.title}</h3>
            <h2>{plan.price} <span>/ Month</span></h2>
            <ul>
              {plan.benefits.map((benefit, i) => (
                <li key={i}>✔ {benefit}</li>
              ))}
            </ul>
            <button className="purchase-btn">Purchase</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Plan