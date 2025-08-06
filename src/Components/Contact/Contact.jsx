import React from 'react'
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const Contact = () => {
  return (
    <>

      

      <div className=' vh-100 pt-5'>

      <div className="text-center mt-5 pt-5">
        <h1 className="fw-bolder b ">CONTACT SECTION</h1>
      </div>
      <div className=' d-flex align-items-center justify-content-center'>
            <div className='line bg'></div>
            <h1 className=' mx-5 b'>* * *</h1>
            <div className='line bg'></div>
          </div>
        
        <div className=" d-flex justify-content-center mt-2">
          <form className=' w-50'>
  <div className="mb-5">
    <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="userName" />
  </div>
  <div className="mb-5">
    <input type="number" className="form-control" id="exampleInputPassword1" placeholder="userAge"/>
  </div>
  <div className="mb-5">
    <input type="email" className="form-control" id="exampleInputPassword1" placeholder="userEmail"/>
  </div>
  <div className="mb-4">
    <input type="password" className="form-control" id="exampleInputPassword1" placeholder="userPassword"/>
  </div>
  <button type="submit" className="btn btn-primary">Send Message</button>
</form>
</div>





          </div> 

      

      

    </>
  )
}

export default Contact
