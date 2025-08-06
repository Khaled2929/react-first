import React from 'react'
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import port1 from '/src/assets/images/port1.png';
import port2 from '/src/assets/images/port2.png';
import port3 from '/src/assets/images/port3.png';

const Portfolio = () => {
  return (
    <>
    
      <div className='pt-5 mt-5 text-center'>
        <h1 className=' pt-3 mt-3 fw-bolder b'>PORTFOLIO COMPONENT</h1>
      </div>
      <div className=' d-flex align-items-center justify-content-center mt-4'>
        <div className="line bggg"></div>
        <h1 className='mx-5 b'> * * *</h1>
        <div className="line bggg"></div>
      </div>

     <div className="container mt-3 mb-5 ">
      <div className="row g-5">
        <div className="col-md-4">
          <div className="inner position-relative ">
        <img className=' w-100 rounded-3' src={port1} alt="pic" />
        <div className=' layer position-absolute  rounded-3'></div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="inner position-relative ">
        <img className=' w-100 rounded-3' src={port2} alt="pic" />
        <div className=' layer position-absolute  rounded-3'></div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="inner position-relative ">
        <img className=' w-100 rounded-3' src={port3} alt="pic" />
        <div className=' layer position-absolute  rounded-3'></div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="inner position-relative ">
        <img className=' w-100 rounded-3' src={port1} alt="pic" />
        <div className=' layer position-absolute  rounded-3'></div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="inner position-relative ">
        <img className=' w-100 rounded-3' src={port2} alt="pic" />
        <div className=' layer position-absolute  rounded-3'></div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="inner position-relative ">
        <img className=' w-100 rounded-3' src={port3} alt="pic" />
        <div className=' layer position-absolute  rounded-3'></div>
          </div>
        </div>
      </div>
     </div>


      

    </>
  )
}

export default Portfolio
