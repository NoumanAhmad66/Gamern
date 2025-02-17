import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";

const Frombutton = ({ onClick, label = "Start Earning", className = ""  }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleClick = () => {
    if (isAuthenticated) {
      navigate("/user/dashboard");
    } else {
      onClick(); // Open login form
    }
  };
   
  return (
    <div className={`lg:flex lg:gap-x-4 ${className}`}>
    <button  className="btn-2" onClick={handleClick}>{label}</button>
</div>
  )
}

export default Frombutton