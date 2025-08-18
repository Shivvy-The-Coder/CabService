import React from 'react'
import Navbar from '../components/Navbar';
import Carousel from '../components/Carousel';
import OurServices from '../components/ourservices';

const Home = () => {
  return (
    <div className='bg-gray-900'>
            <Navbar/>
            <Carousel/>
            <OurServices/>
    </div>
  )
}

export default Home;
