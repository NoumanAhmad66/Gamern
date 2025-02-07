
import Dashboard from "./Menu/Dashboard";
import Leaderboard from "./Menu/Leaderboard";
import Withdraw from "./Menu/Withdraw";
import Dashboardheader from "../../layouts/Dahboardheader";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Setting from "./Menu/Setting";



const Home = () => {
  const { section } = useParams();
  const [activeSection, setActiveSection] = useState(section || "dashboard");
  const navigate = useNavigate(); // Navigate function to control redirection

  // Update activeSection whenever the route changes
  useEffect(() => {
    if (section) {
      setActiveSection(section);
    }
  }, [section]);
  const handleSectionChange = (section) => {
    setActiveSection(section);
    navigate(`/user/${section}`);  // Change URL dynamically
  };
 
  return (
    <Dashboardheader  activeSection={activeSection} // Pass state
    handleSectionChange={handleSectionChange} >
    {/* Main Content for dynamic sections */}
    
        {activeSection === "dashboard" && <Dashboard />}
          {activeSection === "leaderboard" && <Leaderboard />}
          {activeSection === "withdraw" && <Withdraw />}
          {activeSection === "settings" && <Setting/>}
  </Dashboardheader>
  );
};

export default Home;
