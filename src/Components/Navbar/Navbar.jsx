import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';


const Navbar = () => {

  function handleScroll(){
    if(window.scrollY > 20) {
      setScroll(true)
    }else
      setScroll(false)
  }

  const [scroll, setScroll] = useState(false)
  window.addEventListener("scroll" , handleScroll)

  return (
    <>
     <nav className={` ${scroll == false ? "py-4" : "py-2"} navbar navbar-expand-lg bg fixed-top`}> 
  <div className="container">
    <Link className="navbar-brand text-white fs-2" to={"/home"}>START FRAME WORK</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0 me-4 fs-5">
        <li className="nav-item">
          <NavLink className="nav-link  text-white" aria-current="page" to={"/about"}>ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link mx-5 text-white" to={"/portfolio"}>PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to={"/contact"}>CONTACT</NavLink>
        </li>
       
       
      </ul>
      
    </div>
  </div>
</nav>




    </>
  )
}

export default Navbar
