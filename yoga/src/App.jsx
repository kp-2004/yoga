
import './App.css'
import About from './Components/About/About'
import Banner from './Components/Banner/Banner'
import Benefit from './Components/Benefit/Benefit'
import Class from './Components/Class/Class'
import Contact from './Components/Contact/Contact'
import ContactUs from './Components/ContactUs/ContactUs'
import Footer from './Components/Footer/Footer'
import Hero from './Components/Hero/Hero'
import Instructor from './Components/Instructor/Instructor'
import Navbar from './Components/Navbar/Navbar'
import Plan from './Components/Plan/Plan'
import Pricing from './Components/Pricing/Pricing'
import Testimonial from './Components/Testimonial/Testimonial'
import {BrowserRouter, Router, Routes, Route} from "react-router-dom";
import Aboutpage from './Pages/Aboutpage/Aboutpage'
import Contactpage from './Pages/Contactpage/Contactpage'
import PricingPage from './Pages/Pricingpage/PricingPage'
import Login from './Pages/Login/Login'
import Signup from './Pages/Signup/Signup'
import Heropage from './Pages/Heropage/Heropage'

function App() {

  return (
    <>
   

    <Navbar/>
    <Routes>
      <Route path='/' element={<Heropage/>}/>
      <Route path='/about' element={<Aboutpage/>}/>
      <Route path='/pricing' element={<PricingPage/>}/>
      <Route path='/contact' element={<Contactpage/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>

   
     <Footer/>

    </>
  )
}

export default App
