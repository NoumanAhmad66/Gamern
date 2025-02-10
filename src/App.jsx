

import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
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





const App = () => {
 
  const DefaultLayout = ({ children }) => (
    <>
    <Header />
      {children}
      <Footer/>
    </>
  );
  
  const OtherLayout = ({ children }) => <>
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
        
        <Route path="/user/:section" element={  <Home/>}/>
        <Route path="/user/deposit" element={<OtherLayout><Deposite/></OtherLayout>} />
        <Route path="/user/ptc-ads" element={<OtherLayout><PTC/></OtherLayout>}/>
        <Route path="/user/create-task" element={<OtherLayout><CreateTask/></OtherLayout>}/>
        <Route path="/user/referral" element={<OtherLayout><Referral/></OtherLayout>}/>
        <Route path="/user/ptc" element={<OtherLayout><PTCADS/></OtherLayout>}/>

      </Routes>
    </Router>
  );
};

export default App;
