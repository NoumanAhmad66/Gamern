import { useEffect } from "react";
import { footerlinks } from "../constants";
import { Link ,useLocation} from "react-router-dom";
import { API } from "../Hooks/config";

const Footer = () => {
  const location = useLocation();
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = API.TAWK_TO_URL; // Use import.meta.env in Vite
    script.setAttribute("crossorigin", "*"); // Optional
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return (
    <>
      <footer className="bg-[#1E1E1E]">
        <div className="w-full  py-6 px-5 md:py-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <a
              href="#"
              className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
            >
              <span className="text-2xl font-extrabold  whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%">
              Gamern
              </span>
            </a>
            <ul className="flex lg:flex-wrap md:flex-row flex-col md:items-center mb-6 text-sm font-medium  sm:mb-0 lg:gap-x-12 gap-2 ">
              {footerlinks.map((item, index) => (
                <li
                  key={index}
                >
                  <Link
                    to={item.path}
                    className={
                      location.pathname === item.path
                        ? "text-[#32e30e] block"
                        : "text-white hover:text-[#32e30e] block  transition duration-700 ease-in-out cursor-pointer"
                    }
                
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
            Gamern
            </a>
            . All Rights Reserved.
          </span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
