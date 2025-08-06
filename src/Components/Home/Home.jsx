
import Footer from '../Footer/Footer';
import Navbar from '../Navbar/Navbar';
import avatar from '/src/assets/images/avatar.svg'; 




const Home = () => {
  return (
    <>
      
      <div className=" vh-100 bgg d-flex align-items-center justify-content-center text-white text-center mt-5 pt-5">
        <div>
          <img src={avatar} alt="avatar pic" className=' w-75 h-75 ' />
          <h1 className=' fw-bolder mt-5'>START FRAMEWORK</h1>
          <div className=' d-flex align-items-center justify-content-center'>
            <div className='line bgggg'></div>
            <h1 className=' mx-3'>* * *</h1>
            <div className='line bgggg'></div>
          </div>
          <div>
            <h5>Graphic Artist - Web Designer - Illustrator</h5>
          </div>
        </div>
      </div>

      

    </>
  );
};

export default Home;
