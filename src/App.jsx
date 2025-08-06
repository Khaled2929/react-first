import React from 'react'

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import Portfolio from './Components/Portfilio/Portfolio';
import '../node_modules/@fortawesome/fontawesome-free/css/all.min.css'

const App = () => {

  const r = createBrowserRouter([
    {path : "" , element : <Layout /> , children : [
      {path : ""  , element : <Home />} ,
      {path : "home"  , element : <Home />} ,
      {path : "about"  , element : <About />} ,
      {path : "portfolio"  , element : <Portfolio />} ,
      {path : "contact"  , element : <Contact />} ,
    ]}
  ])

  
  return (
    <>
      
     
    <RouterProvider router={r} />
    </>
  )
}

export default App
