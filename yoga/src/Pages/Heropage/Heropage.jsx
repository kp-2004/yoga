import React from 'react'
import Hero from '../../Components/Hero/Hero'
import About from '../../Components/About/About'
import Benefit from '../../Components/Benefit/Benefit'
import Instructor from '../../Components/Instructor/Instructor'
import Class from '../../Components/Class/Class'
import Pricing from '../../Components/Pricing/Pricing'
import Plan from '../../Components/Plan/Plan'
import Testimonial from '../../Components/Testimonial/Testimonial'
import Contact from '../../Components/Contact/Contact'
import ContactUs from '../../Components/ContactUs/ContactUs'
import Banner from '../../Components/Banner/Banner'

function Heropage() {
  return (
    <>
    <Hero/>
     <About/>
    <Benefit/>
    <Instructor/>
    <Class/>
    <Pricing/>
    <Plan/>
    <Testimonial/>
    <Contact/>
    <ContactUs/>
    <Banner/>
    </>
  )
}

export default Heropage