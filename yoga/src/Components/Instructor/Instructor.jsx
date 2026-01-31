import React from 'react'
import './Instructor.css'
import img1 from '../../assets/yoga_pose3.jpg'
import img2 from '../../assets/yoga_pose4.jpg'
import img3 from '../../assets/yoga_pose5.jpg'

function Instructor() {
    const instructorsData = [
        {
          name: "Sophia Carter",
          image: "https://images.unsplash.com/photo-1599447292180-45fd84092ef0?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eW9nYSUyMHBvc2V8ZW58MHx8MHx8fDA%3D",
        },
        {
          name: "Emma Johnson",
          image: "https://media.istockphoto.com/id/667293728/photo/young-yogi-attractive-woman-in-vrksasana-pose-white-loft-background.jpg?s=612x612&w=0&k=20&c=4gRlwc21131Q_SKrj3evMNERTL_kiLWgcEA_Z6Eucco=",
        },
        {
          name: "Ava Brown",
          image: 'https://www.health.com/thmb/11msnJqAW9XOyDhcvZ8nze9Ff0U=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1395504255-33d159af773f45039286966a35dfd76d.jpg',
        },
      ];
  return (
    <section className="instructors">
      <h3 className="subtitle">Learn From Experience</h3>
      <h2 className="title">Our Diverse Team of Instructors</h2>
      <p className="description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
      </p>

      <div className="instructor-grid">
        {instructorsData.map((instructor, index) => (
          <div key={index} className="instructor-card">
            <img src={instructor.image} alt={instructor.name} height={400}/>
            <h4 className="instructor-name">{instructor.name}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Instructor