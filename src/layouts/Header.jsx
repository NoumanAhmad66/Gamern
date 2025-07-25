import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { navlinks } from "../constants";
import { TbMenuDeep } from "react-icons/tb";
import { IoClose } from "react-icons/io5";
import Login from "../components/Login";
import Frombutton from "../components/Frombutton";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  

  const toggleLogin = (state) => setShowLogin(state);
  const toggleMenu = (state) => setIsMenuOpen(state);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isMenuOpen || showLogin);
  }, [isMenuOpen, showLogin]);

  // Close side menu on screen resize (lg breakpoint)
  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  

  const location = useLocation();

  return (
    <>
      <Login
        showLogin={showLogin}
        hideloginform={() => {
          toggleLogin(false);
          
        }}
        
      />
      <div
        className="black-overlay w-full h-full fixed duration-500 flex items-center justify-center lg:hidden"
        style={{
          opacity: isMenuOpen ? 1 : 0,
          visibility: isMenuOpen ? "visible" : "hidden",
        }}
        onClick={() => toggleMenu(false)}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="w-64 sm:w-64  md:w-80  bg-[#1E1E1E] overflow-y-auto h-full duration-700 absolute"
          style={{
            right: isMenuOpen ? "0%" : "-100%",
          }}
        >
          <div className=" border-b-2 border-green-600 p-4 flex items-center justify-between">
            <Link
              to="/"
              onClick={() => toggleMenu(false)}
              className="text-xl font-extrabold  whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%"
            >
              Gamern
            </Link>
            <IoClose
              className=" text-xl cursor-pointer text-white  hover:text-red-600 hover:border hover:rounded hover:border-red-600 "
              onClick={() => toggleMenu(false)}
            />
          </div>
          <nav className="list-none flex flex-col gap-y-5 p-4 mt-2">
            {navlinks.map((nav, index) => (
              <li key={index}>
                <Link
                  to={nav.path}
                  className={
                    location.pathname === nav.path
                      ? "text-[#32e30e]"
                      : "text-white hover:text-[#32e30e]"
                  }
                  onClick={() => toggleMenu(false)}
                >
                  {nav.label}
                </Link>
              </li>
            ))}
          </nav>
          <div className="flex gap-x-4 px-3 py-2">
            <button
              className="btn-2"
              onClick={() => {
                toggleLogin(true);
                toggleMenu(false);
              }}
            >
              Start earning now
            </button>
          </div>
        </div>
      </div>
      {/* header for larger screen */}
      <header className="p-4 md:drop-shadow-lg bg-[#1E1E1E]">
        {/* Main Container */}
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <div>
            <Link
              to="/"
              className="flex items-center sm:mb-0 space-x-3 rtl:space-x-reverse "
            >
              <span className="text-2xl font-extrabold  whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%">
                Gamern
              </span>
            </Link>
          </div>
          {/* Navlinks */}
          <nav className="list-none hidden lg:flex lg:gap-x-12">
            {navlinks.map((nav, index) => (
              <li key={index}>
                <Link
                  to={nav.path}
                  className={
                    location.pathname === nav.path
                      ? "text-[#32e30e]"
                      : "text-white hover:text-[#32e30e]"
                  }
                >
                  {nav.label}
                </Link>
              </li>
            ))}
          </nav>

          {/* Login/Signup buttons */}
          <Frombutton onClick={() => toggleLogin(true)} className="hidden" />
          {/* Menu for small screen */}
          <div className="lg:hidden">
            <TbMenuDeep
              size={24}
              className="text-white cursor-pointer"
              onClick={() => toggleMenu(true)}
            />
          </div>
        </div>
      </header>
      {/* Login Modal */}
    </>
  );
};

export default Header;
