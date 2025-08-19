import React from 'react';
import Navbar from '../components/Navbar';
import Carousel from '../Components/Carousel';
import Cards from '../Components/Cards';
import { assets } from '../assets/assests';
import OurServices from '../Components/OurServices';
import JoiningSection from '../Components/JoiningSection';
import Footer from '../Components/Footer';


const CardDetails = [
  {
    idx: 1,
    title: "Get Quick Rides, Low Fares",
    details: "In CabRush we ensure our customers get rides quickly at the most affordable prices.",
    buttonText: "Book Now",
    link: "#",
    img: assets.BookNow
  },
  {
    idx: 2,
    title: "Flexible Hours & High Earnings",
    details: "Join as a CabRush captain and earn on your own terms. Drive whenever you want.",
    buttonText: "Join Now",
    link: "#",
    img: assets.Earning
  },
  {
    idx: 3,
    title: "Safety for all",
    details: "At CabRush, your safety is our priority. We’re dedicated to making every ride safe and comfortable.",
    buttonText: "Learn More",
    link: "#",
    img: assets.Saftey
  },
];

const Home = () => {
  return (
    <div className="bg-black">
      {/* Navbar */}
      <Navbar />

      {/* Carousel */}
      <Carousel/>

      {/* Services */}
      <OurServices/>

      {/* Cards */}
      <div className="space-y-8">
        {CardDetails.map((card) => (
          <Cards
            key={card.idx}
            idx={card.idx}
            title={card.title}
            details={card.details}
            buttonText={card.buttonText}
            link={card.link}
            img={card.img}
          />
        ))}
      </div>

            <JoiningSection/>
            <Footer/>
    </div>
  );
};

export default Home;
