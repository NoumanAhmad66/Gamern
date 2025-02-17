

import { BrowserRouter as Router, Routes, Route,Navigate} from "react-router-dom";
import LandingPage from "./pages/Landing/Landingpage";
import Header from "./layouts/Header";
import Home from "./pages/Home/Home.jsx";
import Detail from "./pages/Blogs/blogsArchive/Detail.jsx";
import Blog from "./pages/Blogs/Blog.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Footer from "./layouts/Footer.jsx";
import Baselayout from "./layouts/Template/Baselayout.jsx";
import ScrollTop from "./components/ScrollTop.jsx";
import Deposite from "./pages/Home/Menu/Advertise/Deposite.jsx";
import Dashboardheader from "./layouts/Dahboardheader.jsx";
import PTC from "./pages/Home/Menu/Advertise/PTC.jsx";
import CreateTask from "./pages/Home/Menu/Advertise/CreateTask.jsx";
import Referral from "./pages/Home/Menu/Earn/Referral";
import PTCADS from "./pages/Home/Menu/Earn/PTCADS";
import { useContext } from "react";
import {AuthContext} from "./components/AuthContext.jsx"





const App = () => {
  const { isAuthenticated } = useContext(AuthContext);

if (isAuthenticated === null) {
  return null; // Prevent rendering until auth state is determined
}


 
  const DefaultLayout = ({ children }) => (
    <>
    <Header />
      {children}
      <Footer/>
    </>
  );
  
  const DashboardLayout = ({ children }) => <>
  <Dashboardheader>
  {children}
  </Dashboardheader>
  </>

  return (
    <Router>
       <ScrollTop/>
       
      <Routes>
        
        <Route path="/" element={<DefaultLayout><LandingPage /></DefaultLayout>} />
        <Route path="/blog" element={<DefaultLayout><Blog/></DefaultLayout>} />
        <Route path="article/:slug" element={<DefaultLayout><Detail/></DefaultLayout>} />
        <Route path="/contact" element={<DefaultLayout><Contact/></DefaultLayout>} />
        <Route path="/:page" element={<DefaultLayout><Baselayout/></DefaultLayout>} />
        {/* if usesr login then route to this */}
        {isAuthenticated ? (
          <>
          <Route path="/user/deposit" element={<DashboardLayout><Deposite/></DashboardLayout>} />
          <Route path="/user/ptc-ads" element={<DashboardLayout><PTC/></DashboardLayout>} />
          <Route path="/user/create-task" element={<DashboardLayout><CreateTask/></DashboardLayout>} />
          <Route path="/user/referral" element={<DashboardLayout><Referral/></DashboardLayout>} />
          <Route path="/user/ptc" element={<DashboardLayout><PTCADS/></DashboardLayout>} />
          <Route path="/user/:section" element={<Home />} />
          </>
         ) : (
          // 🔹 If user is not logged in, redirect to homepage
          <>
            <Route path="/user/*" element={<Navigate to="/" />} />
          </>
        )}

      </Routes>
    </Router>
  );
};

export default App;
