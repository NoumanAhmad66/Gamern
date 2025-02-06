import React from "react";
import { menuitem} from "../constants";
import { FaAngleDown } from "react-icons/fa";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Sidebar = ({ isSidebarOpen,activeSection }) => {
   const [dropdownState, setDropdownState] = useState({});

   const location = useLocation();
   const navigate = useNavigate(); 
   
     // Toggle dropdown menu visibility
     const toggleDropdown = (index) => {
       setDropdownState((prevState) => ({
         [index]: !prevState[index], // Toggle the specific dropdown
       }));
     };
    
  return (
    <div
      className={`bg-[#1E1E1E] h-screen transition-all duration-300 ${
        isSidebarOpen ? "w-[250px]" : "w-0"
      } overflow-auto scrollbar-hidden`}
    >
     
      <Link to="/" className="p-4 flex justify-between items-center ">
              <span className="text-2xl font-extrabold  whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%">
              Gamern
              </span>
         </Link>
      
      <nav className="list-none flex flex-col gap-y-4 pb-4 pt-2 divide-y-2  divide-slate-500">
            {menuitem.map((item, index) => (
              <li key={index} className="group px-4">
                {item.subItems ? (
                  <>
                    <div
                      className="flex items-center cursor-pointer group mt-4"
                      onClick={() => toggleDropdown(index)}
                    >
                      <item.icon className="mr-2 transition-transform duration-300 text-white group-hover:text-[#32e30e]" />
                      <Link className="text-white group-hover:text-[#32e30e] flex items-center justify-between w-full">
                        {item.title}
                        <FaAngleDown
                          className={`text-white ${
                            dropdownState[index]
                              ? "rotate-180  transition-transform duration-700 group-hover:text-[#32e30e]"
                              : " transition-transform duration-700 "
                          }`}
                        />
                      </Link>
                    </div>
                    {/* Dropdown Menu */}
                    <ul
                      className={`overflow-hidden transition-all duration-500 ease-in-out  ${
                        dropdownState[index]
                          ? "max-h-[500px] opacity-100"
                          : "max-h-0 opacity-0"
                      } text-white w-full  mt-[8px!important]`}
                    >
                      {item.subItems.map((subItem, subIndex) => (
                        <li key={subIndex}>
                          <Link
                            to={subItem.link}
                            onClick={() => toggleMenu(false)}
                            className={
                              location.pathname === subItem.link
                                ? "text-[#32e30e] block px-4 py-2 text-sm"
                                : "text-white hover:text-[#32e30e] block px-4 py-2 text-sm"
                            }
                          >
                            {subItem.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <div className="flex items-center mt-3">
                      <item.icon className={`mr-2 transition-transform duration-300 ${
                          activeSection === item.title.toLowerCase()
                           ?"text-[#32e30e]"
                           :"text-white group-hover:text-[#32e30e]"}`} />
                      <Link
                       to={item.link || "#"}
                        className={`cursor-pointer ${
                          activeSection === item.title.toLowerCase()
                            ? "text-[#32e30e]"
                            : "text-white hover:text-[#32e30e]"
                        }`}
                        onClick={(e) => {
                          e.preventDefault();  // ✅ Prevent default navigation
                          if (item.link) {
                            navigate(item.link);  // ✅ Navigate properly
                              
                          }
                         
                        }}
                      >
                        {item.title}
                      </Link>
                    </div>
                  </>
                )}
              </li>
            ))}
            {/* User Account */}
          </nav>
    </div>
  );
};

export default Sidebar;
