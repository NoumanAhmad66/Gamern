import React, {useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa";
import { menuitem } from "../constants";
import { useNavigate } from "react-router-dom";

const MobileDrawer = ({ toggleMenu ,activeSection , isOpen}) => {
  const [dropdownState, setDropdownState] = useState({});
  const location = useLocation();
  const navigate = useNavigate(); 

  // Toggle dropdown visibility
  const toggleDropdown = (index) => {
    setDropdownState((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  return (
    <div
      className={`black-overlay w-full h-full fixed inset-0 z-50 transition-opacity duration-300 lg:hidden  ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      onClick={toggleMenu} // Close when clicking outside
    > 
      <div
        className={`w-64 sm:w-72  bg-[#1E1E1E] text-white
        transform transition-transform duration-500 ease-in-out overflow-y-auto h-full ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
      <div className="border-b-2 border-green-600 p-4 flex items-center justify-between">
        <Link to="/" onClick={toggleMenu} className="text-xl font-extrabold  whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%">
        Gamern
        </Link>
        <IoClose className="text-xl cursor-pointer hover:text-red-600" onClick={toggleMenu} />
      </div>

      {/* Navigation Links */}
      <nav className="list-none flex flex-col gap-y-2 pb-4 pt-2 divide-y-2 divide-slate-500">
        {menuitem.map((item, index) => (
          <li key={index} className="group px-4">
            {item.subItems ? (
              <>
                <div
                  className="flex items-center cursor-pointer group mt-2"
                  onClick={() => toggleDropdown(index)}
                >
                  <item.icon className="mr-2 transition-transform duration-300 text-white group-hover:text-[#32e30e]" />
                  <span className="flex justify-between w-full">
                    {item.title}
                    <FaAngleDown
                      className={`text-white transition-transform duration-700 ${
                        dropdownState[index] ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </div>
                <ul
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    dropdownState[index] ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  } text-white w-full mt-2`}
                >
                  {item.subItems.map((subItem, subIndex) => (
                    <li key={subIndex}>
                      <Link
                        to={subItem.link}
                        onClick={toggleMenu}
                        className={`block px-4 py-2 text-sm ${
                          location.pathname === subItem.path ? "text-[#32e30e]" : "hover:text-[#32e30e]"
                        }`}
                      >
                        {subItem.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="flex items-center mt-3 group">
                <item.icon className={`mr-2 transition-transform duration-300 ${
                          activeSection === item.title.toLowerCase()
                           ?"text-[#32e30e]"
                           :"text-white group-hover:text-[#32e30e]"}`}/>
                <Link
                to={item.link || "#"}
                   onClick={(e) => {
                    e.preventDefault();  // ✅ Prevent default navigation
                    if (item.link) {
                      navigate(item.link);  // ✅ Navigate properly
                      toggleMenu();  
                    }
                   
                  }}
                  className={`cursor-pointer ${
                          activeSection === item.title.toLowerCase()
                            ? "text-[#32e30e]"
                            : "text-white group-hover:text-[#32e30e]"
                        }`}
                >
                  {item.title}
                </Link>
              </div>
            )}
          </li>
        ))}
      </nav>
      </div>
    </div>
  );
};

export default MobileDrawer;
