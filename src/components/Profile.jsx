import React, { useState,useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { useraccount, userDetails } from "../constants";
import { Link, useNavigate } from "react-router-dom"; // Add useNavigate
import { API } from "../Hooks/config";
const Profile = () => {
  const [dropdownState, setDropdownState] = useState({});
  const [username, setUsername] = useState(""); // Default to "Guest"
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    const fetchUserDetails = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const response = await fetch(`${API.GAMRNAPI}users/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const userData = await response.json();
          setUsername(userData.username);
        } else {
          // show nothing icon
          setUsername();
          
        }
      } catch (error) {
        // show nothing icon
        setUsername();
        
      }
    };

    fetchUserDetails();
  }, []);
         // Add logout function
    const handleLogout = () => {
      localStorage.removeItem("token");
      navigate("/"); // Redirect to home page
      window.location.reload(); // Refresh to clear state
  };

  const toggleDropdown = (index) => {
      setDropdownState((prevState) => ({
          [index]: !prevState[index],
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
         
            <div
              className="lg:flex items-center justify-between hidden"
            >
              <span className="text-white group-hover:text-[#32e30e] font-medium  text-[16px]">
                {username}
              </span>
            </div>
       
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
                                onClick={() => setDropdownState({})}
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
                    {/* Add Logout button */}
                    <li>
                        <button
                            onClick={handleLogout}
                            className="text-white hover:text-[#32e30e] block px-4 py-2 text-sm w-full text-left"
                        >
                            Logout
                        </button>
                    </li>
                </ul>
      </div>
    </>
  );
};

export default Profile;
