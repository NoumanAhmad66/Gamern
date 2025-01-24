import React from "react";
import { footerlinks } from "../constants";
import { Link } from "react-router-dom";
import logo from "../assets/Images/footer/logo.png";
const Footer = () => {
  return (
    <>
      <footer className="bg-[#1E1E1E]">
        <div className="w-full  py-6 px-5 md:py-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <a
              href="#"
              className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
            >
              <img
                src={logo}
                className="h-[3rem]"
                alt="gamearn"
              />
              <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                Gamearn
              </span>
            </a>
            <ul className="flex lg:flex-wrap md:flex-row flex-col md:items-center mb-6 text-sm font-medium  sm:mb-0 lg:gap-x-12 gap-2 ">
              {footerlinks.map((item, index) => (
                <li
                  key={index}
                >
                  <Link
                    to={item.path}
                    className="text-white hover:text-blue-500 transition duration-700 ease-in-out cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
          <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2025{" "}
            <a href="#" className="hover:underline">
              gamearn
            </a>
            . All Rights Reserved.
          </span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
