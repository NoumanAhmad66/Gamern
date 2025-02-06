import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollTop = () => {
  const { pathname, hash } = useLocation(); // Get URL path and hash

  useEffect(() => {
    if (hash) {
      // Wait for the element to be available before scrolling
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // Small delay for smoother experience
    } else {
      window.scrollTo(0, 0); // Default: Scroll to top if no hash
    }
  }, [pathname, hash]); // Run when path or hash changes

  return null;
};

export default ScrollTop;
