import React, { useState,useEffect } from "react";
import { TbMenuDeep } from "react-icons/tb";
import Sidebar from "../layouts/Siderbar";
import Profile from "../components/Profile";
import MobileDrawer from "../components/MobileDrawer";


const Dashboardheader = ({activeSection, children}) => {
 
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      
      if (window.innerWidth < 1024) { // صرف lg سے نیچے overflow-hidden اپلائی ہوگا
        document.body.classList.toggle("overflow-hidden", newState);
      }
      
      return newState;
    });
  };
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        document.body.classList.remove("overflow-hidden");
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="md:flex h-screen">
      {/* Sidebar (for large screens) */}
      <div className="hidden lg:block fixed h-full">
      
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          activeSection={activeSection}
        />
     
      </div>

      {/* DashboardHeader (for smaller screens) */}
      
          <MobileDrawer  toggleMenu={toggleSidebar} activeSection={activeSection} isOpen={isSidebarOpen}/>
        
      

      {/* Main Content */}
      <div
        className={`flex-1 lg:h-full transition-all duration-300 ${
          isSidebarOpen ? "lg:ml-[250px]" : "ml-0"
        }`}
      >
        <nav className="p-4 bg-[#1E1E1E] text-white flex justify-between items-center shadow-md md:drop-shadow-lg">
          <TbMenuDeep size={24} className="cursor-pointer" onClick={toggleSidebar} />
          <Profile />
        </nav>

        <main className="flex-1 lg:overflow-auto ">
        {children}
        </main>
      </div>
    </div>
  );
};

export default Dashboardheader;
