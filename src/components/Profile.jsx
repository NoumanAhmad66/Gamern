import React from "react";
import { FaUser } from "react-icons/fa";
import {useraccount, userDetails } from "../constants";
import { useState } from "react";
import { Link } from "react-router-dom";
const Profile = () => {
    const [dropdownState, setDropdownState] = useState({});
       
         // Toggle dropdown menu visibility
         const toggleDropdown = (index) => {
           setDropdownState((prevState) => ({
             [index]: !prevState[index], // Toggle the specific dropdown
           }));
         };
  return (
    <>
      <div className="relative cursor-pointer">
        <div
          className="flex items-center group "
          onClick={() => toggleDropdown("user")}
        >
          {/* Profile Icon */}
          <FaUser className="mr-2 transition-transform duration-300 text-white group-hover:text-[#32e30e]" />
          {/* Username */}
          {userDetails.map((item, index) => (
            <div
              key={index}
              className="lg:flex items-center justify-between hidden"
            >
              <span className="text-white group-hover:text-[#32e30e] font-medium  text-[16px]">
                {item.name || "Guest"}
              </span>
            </div>
          ))}
        </div>
        <ul
          className={`overflow-hidden transition-all duration-500 ease-in-out absolute block text-white mt-2 p-2  bg-[#222629] shadow-md shadow-slate-600 w-36 divide-y-[1px]  ${
            dropdownState["user"]
              ? "max-h-[500px] opacity-100 right-0 top-7"
              : "max-h-0 opacity-0 right-0 top-7"
          }`}
        >
          {useraccount.map((item, i) => (
            <li key={i}>
              <Link
                to={item.link}
                onClick={() => toggleMenu(false)}
                className={
                  location.pathname === item.path
                    ? "text-[#32e30e] block px-4 py-2 text-sm"
                    : "text-white hover:text-[#32e30e] block px-4 py-2 text-sm"
                }
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Profile;
