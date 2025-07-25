

import { BrowserRouter as Router, Routes, Route,Navigate} from "react-router-dom";
import { useContext,lazy,Suspense } from "react";
import {AuthContext} from "./components/AuthContext.jsx"
import ScrollTop from "./components/ScrollTop.jsx";

// Layouts
import Header from "./layouts/Header";
import Footer from "./layouts/Footer.jsx";
import Dashboardheader from "./layouts/Dahboardheader.jsx";
import InitialLoader from "./components/initialLoader/InitialLoader.jsx";



// Lazy Loaded landing Pages
const LandingPage = lazy(() => import("./pages/Landing/Landingpage.jsx"));
const Blog = lazy(() => import("./pages/Blogs/Blog.jsx"));
const Detail = lazy(() => import("./pages/Blogs/blogsArchive/Detail.jsx"));
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"));
const Baselayout = lazy(() => import("./layouts/Template/Baselayout.jsx"));

// Lazy Loaded Dashboard Pages
const Home = lazy(() => import("./pages/Home/Home.jsx"));
const Deposite = lazy(() => import("./pages/Home/Menu/Advertise/Deposite.jsx"));
const PTC = lazy(() => import("./pages/Home/Menu/Advertise/PTC.jsx"));
const PTCADS = lazy(() => import("./pages/Home/Menu/Earn/PTCADS.jsx"));
const CreateTask = lazy(() => import("./pages/Home/Menu/Advertise/CreateTask.jsx"));
const Referral = lazy(() => import("./pages/Home/Menu/Earn/Referral"));
const Faucet = lazy(() => import("./pages/Home/Menu/Earn/Faucetpages/Faucet.jsx"));
const FaucetConfirmation = lazy(() => import("./pages/Home/Menu/Earn/Faucetpages/FaucetConfirmation.jsx"));
const Dailybonus = lazy(() => import("./pages/Home/Menu/Earn/Dailybonuspage/Dailybonus.jsx"));
const DailyBonusConfirmation = lazy(() => import("./pages/Home/Menu/Earn/Dailybonuspage/DailyBonusConfirmation.jsx"));
const Tasks = lazy(() => import("./pages/Home/Menu/Earn/Task/Tasks.jsx"));
const TaskDetail = lazy(() => import("./pages/Home/Menu/Earn/Task/TaskDetail.jsx"));
const ConfirmPasswordForm = lazy(() => import("./components/ConfirmPasswordForm.jsx"));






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
       <Suspense fallback={<InitialLoader/>}>
      <Routes>
        
        <Route path="/" element={<DefaultLayout><LandingPage /></DefaultLayout>} />
        <Route path="/blog" element={<DefaultLayout><Blog/></DefaultLayout>} />
        <Route path="article/:slug" element={<DefaultLayout><Detail/></DefaultLayout>} />
        <Route path="/contact" element={<DefaultLayout><Contact/></DefaultLayout>} />
        <Route path="/:page" element={<DefaultLayout><Baselayout/></DefaultLayout>} />
        <Route path="/reset-password/:token" element={<ConfirmPasswordForm/>} />

        {/* if usesr login then route to this */}

        
        {isAuthenticated ? (
          <>
          <Route path="/user/deposit" element={<DashboardLayout><Deposite/></DashboardLayout>} />
          <Route path="/user/ptc-ads" element={<DashboardLayout><PTC/></DashboardLayout>} />
          <Route path="/user/create-task" element={<DashboardLayout><CreateTask/></DashboardLayout>} />
          <Route path="/user/referral" element={<DashboardLayout><Referral/></DashboardLayout>} />
          <Route path="/user/ptc" element={<DashboardLayout><PTCADS/></DashboardLayout>} />
          <Route path="/user/faucet" element={<DashboardLayout><Faucet/></DashboardLayout>} />
          <Route path="/faucet-confirmation" element={<FaucetConfirmation/>} />
          <Route path="/user/daily-bonus" element={<DashboardLayout><Dailybonus/></DashboardLayout>} />
          <Route path="/daily-bonus-confirmation" element={<DailyBonusConfirmation/>} />
          <Route path="/user/tasks" element={<DashboardLayout><Tasks/></DashboardLayout>} />
          <Route path="/task-detail/:id" element={<DashboardLayout><TaskDetail/></DashboardLayout>} />
          <Route path="/user/:section" element={<Home />} />
          
          </>
         ) : (
          // 🔹 If user is not logged in, redirect to homepage
          <>
            <Route path="/user/*" element={<Navigate to="/" />} />
          </>
        )}

      </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
