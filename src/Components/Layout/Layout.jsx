import React from 'react'
import Navbar from './../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { Outlet, useLocation } from 'react-router-dom';

const Layout = () => {

  
  return (
    <>
      <Navbar />
      

    
       <Outlet />
     


      <Footer />
    </>
  )
}

export default Layout
