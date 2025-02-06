import Frombutton from "../components/Frombutton"
import heroimg from "../assets/Images/heroimg/hero1.png?format=webp"
import { useEffect } from "react";

const HeroSection = ({ toggleLogin ,title,discription,showLogin }) => {

  useEffect(() => {
    // Add or remove the `overflow-hidden` class on the body tag
    document.body.classList.toggle("overflow-hidden", showLogin);

    // Clean up the effect when the component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showLogin]);
  return (
    <>
    <div className="flex flex-col justify-center items-center bg-[#222629] md:pt-0 pt-5 md:rounded-none rounded-b-lg">
    <div className="container mx-auto px-4">
    <div className="flex flex-wrap items-center">
    
      <div className="w-full md:w-1/2 text-center items-center md:text-left">
        <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] to-[#0e23e3] pb-2">
          {title?title:"Effortlessly unlock exciting rewards!"}
        </h1>
        <p className="text-2xl lg:mt-0 mt-3 md:text-start">
          {discription?discription:"Your rewards are our priority."}
        </p>
        <Frombutton onClick={() => toggleLogin(true)} label="Start earning now" className="flex md:justify-start justify-center" />
      </div>
     
      <div className="w-full md:w-1/2 flex justify-center mt-5 md:mt-0">
      
        <img
          src={heroimg}
          alt="Hero Illustration"
          className="max-w-full lg:h-[30rem] h-full transition-all duration-500 ease-in-out"
          loading="lazy"
        />
        
      </div>
    </div>
  </div>
    </div>
    </>
  )
}

export default HeroSection