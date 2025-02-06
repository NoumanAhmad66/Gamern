import React, { useState } from "react";
import HeroSection from "../../layouts/HeroSection.jsx";
import Login from "../../components/Login.jsx";
import { cardDataPayoff, howworkCardData } from "../../constants/index.js";
import work from "../../assets/Images/workcard/work.png?formate=webp";
import Accordion from "../../components/Accordion.jsx";
import { faqs } from "../../constants/index.js";
import BlogCard from "../../components/BlogCard.jsx";
import faq from "../../assets/Images/faqs/faq1.png?formate=webp";

const LandingPage = () => {
  const [showLogin, setShowLogin] = useState(false);

  const toggleLogin = (state) => setShowLogin(state);
  return (
    <>
      <section className="bg-[#F5F7FB]">
        <Login showLogin={showLogin} hideloginform={() => toggleLogin(false)} />
        <HeroSection toggleLogin={toggleLogin} showLogin={showLogin} />
        {/* how Make money payoff  */}
        <div className="flex flex-col justify-center items-center bg-[#F5F7FB] p-5 ">
          <div className="container mx-auto md:px-4 text-center">
            <h1 className="text-black md:mt-12 text-2xl">
              Make Your Online Time Pay Off
            </h1>
            <p className="text-black md:px-20 md:mx-16 mt-3">
              Are you spending hours online? Turn your online activities into
              earnings! Earn Bitcoin, DOGE, LTC, or DASH by doing what you love.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-6 gap-12 md:p-11 md:mt-10 mt-11">
              {cardDataPayoff.map((data, index) => (
                <div
                  key={index}
                  className="relative bg-[#222629] pt-11 pb-5 px-4 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0"
                >
                  <div>
                    <div className="flex items-center justify-center shrink-0 mb-3">
                      
                      <img loading="lazy"
                        className="h-16 w-16 object-covers contrast-125 rounded transition-all duration-500 ease-in-out"
                        src={data.image}
                        
                        
                      />
                      
                    </div>
                    <h2 className="text-white w-[16rem] p-2 rounded absolute top-[-32px] left-[15px] bg-gradient-to-r from-[#2f8f02] via-[#32e30e] to-[#028f09]">
                      {data.title}
                    </h2>
                    <p>{data.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* How its work */}
        <section className="py-8 bg-[#F5F7FB]">
          <div className="container mx-auto md:px-4 text-center">
            <h1 className="text-black md:mt-12 text-2xl">HOW DOES IT WORK?</h1>
            <div className="flex items-center justify-center gap-1 mt-3">
              <div className="bg-gradient-to-r from-[#2f8f02] via-green-400 to-[#0e23e3] h-[9px] w-[9px]  rounded-full"></div>
              <div className="bg-gradient-to-r from-[#2f8f02] to-[#0e23e3] h-[3px] w-[8rem] "></div>
              <div className="bg-gradient-to-r from-[#2f8f02] via-green-400 to-[#0e23e3] h-[10px] w-[10px]  rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center px-5 pt-12">
              {/* Left Cards */}
              <div className="flex flex-col space-y-6">
                {howworkCardData.slice(0, 3).map((data, index) => (
                  <div
                    key={index}
                    className="group hover:custom-hover pl-4 h-40 cursor-pointer text-start flex"
                  >
                    <div className="flex items-center">
                     
                      <img loading="lazy"
                        src={data.image}
                        className="h-24 w-28 object-contain contrast-125 group-hover:hidden"
                        width="112"
                        height="96"
                      />
                      
                    </div>
                    <div className="flex flex-col justify-center pl-5 lg:w-72">
                      <h3 className="text-black group-hover:text-white  group-hover:p-2 rounded group-hover:absolute top-[-32px] left-[15px] group-hover:bg-gradient-to-r from-[#2f8f02] via-[#32e30e] to-[#028f09]">
                        {data.title}
                      </h3>
                      <p className="text-slate-500 group-hover:text-white text-start">
                        {data.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Center Image */}
              <div className="flex justify-center">
                <img loading="lazy"
                  src={work}
                  alt="Center Image"
                  className="lg:h-80 lg:w-80 object-fill w-64 h-64 "
                />
              </div>

              {/* Right Cards */}
              <div className="flex flex-col space-y-6">
                {howworkCardData.slice(3, 6).map((data, index) => (
                  <div
                    key={index}
                    className="group hover:custom-hover pl-4 h-40 cursor-pointer text-start flex"
                  >
                    <div className="flex items-center">
                     
                      <img loading="lazy"
                        src={data.image}
                        className="h-24 w-28 object-contain contrast-125 group-hover:hidden"
                         width="112"
                        height="96"
                       
                      />
                     
                    </div>
                    <div className="flex flex-col justify-center pl-5 lg:w-72">
                      <h3 className="text-black group-hover:text-white  group-hover:p-2 rounded group-hover:absolute top-[-32px] left-[15px] group-hover:bg-gradient-to-r from-[#2f8f02] via-[#32e30e] to-[#028f09]">
                        {data.title}
                      </h3>
                      <p className="text-slate-500 group-hover:text-white text-start">
                        {data.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* blog setion */}
        <section className="py-8 bg-[#F5F7FB] ">
          <div className="text-center bg-[#222629] flex flex-col py-8 shadow-md shadow-slate-600">
            <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-2xl">
              Learn, Earn and Stay Ahead in Crypto
            </h1>
            <p className="lg:w-3/5 mt-3 lg:mt-0 mx-auto">
              Discover expert tips, earning strategies, and the latest crypto
              insights. Stay informed and maximize your rewards as you explore
              the ever-evolving world of cryptocurrency with us!
            </p>
          </div>
          <div className="flex justify-center items-center">
            <div className="container mx-auto md:px-4 text-center px-2">
              <BlogCard />
            </div>
          </div>
        </section>

        {/* Faqs */}
        <div id="faqs" className="text-center bg-[#F5F7FB] flex flex-col pt-8 drop-shadow-2xl">
          <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-2xl">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="w-3/5 mt-3 lg:mt-0 mx-auto text-slate-700">
            Learn more about how Cointiply can help you earn free Bitcoin.
          </p>
        </div>

        <section className="flex justify-center items-center py-8  bg-[#222629]">
          <div className="container mx-auto md:px-4 py-4 px-2">
            <div className="flex flex-wrap items-center justify-between">
              <div className="w-full md:w-3/5 flex flex-col gap-4 divide-y">
                {faqs.map((d, i) => (
                  <Accordion
                    answer={d.answer}
                    question={d.question}
                    isAccordionOpen={d.isAccordionOpen}
                    key={i}
                  />
                ))}
              </div>
              <div className="w-full md:w-1/3 md:pt-0 pt-4">
             
                <img loading="lazy" src={faq} className="object-contain h-[21rem]"/>
               
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  );
};

export default LandingPage;
