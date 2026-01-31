import React, { useState } from 'react'
import './Navbar.css'
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
    <div className="logo"><span>H</span>armony<span>Breath</span></div>
    <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
      {menuOpen ? <FaTimes /> : <FaBars />}
    </div>
    <ul className={menuOpen ? "nav-links open" : "nav-links"}>
 <li><Link to="/">Home</Link></li>
        {/* <li><Link to="/about">About</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/contact">Contact</Link></li> */}
        <li className="form"><Link to="/login">Login</Link></li>
        <li className="form"><Link to="/signup">SignUp</Link></li>
    </ul>
  </nav>
  )
}

export default Navbar