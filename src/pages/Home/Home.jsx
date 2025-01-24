import { useState } from 'react';
import Sidebar from '../../layouts/Siderbar'; // Sidebar with menu links
import Dashboard from './Menu/Dashboard'; // Dashboard content
import Analytics from './Menu/Analytics'; // Analytics content
import Offers from './Menu/Offers'; 

const Home= () => {
  const [activeSection, setActiveSection] = useState('dashboard'); // Default to Dashboard
  
  // Handle section change on menu click
  const handleSectionChange = (section) => {
    setActiveSection(section);
  };

  return (
    <div className="home-page">
      <div className="main-content">
        <Sidebar onSectionChange={handleSectionChange} />
        
        <div className="content">
          {activeSection === 'dashboard' && <Dashboard />}
          {activeSection === 'analytics' && <Analytics />}
          {activeSection === 'offers' && <Offers />}
        </div>
      </div>
    </div>
  );
};

export default Home;
