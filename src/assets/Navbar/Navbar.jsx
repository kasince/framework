import React from 'react'
import Portfolio from './../Portfolio/Portfolio';
import Contact from './../Contact/Contact';
import { Link } from 'react-router-dom';
import About from './../About/About';
import Style from '../Navbar/Navbar.module.css'

export default function Navbar() {
  return (
      
     <nav className={ `${Style.nav} navbar fixed-top pb-2 navbar-expand-lg  text-uppercase fw-bolder`  }>
  <div className="  container my-1 ">  
    <a className="navbar-brand text-white" href="#">Start Framework

   </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto  mb-lg-0">
        {/* <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'/Home'}>Home</Link>
        </li> */}
        <li className="nav-item ">
          <Link className="nav-link text-white" to={'/About'}>About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to={'/Portfolio'}>Portfolio</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to={'/Contact'}>Contact</Link>
        </li>
   
        
      </ul>
    </div>
  </div>
</nav>
   
  )
}
