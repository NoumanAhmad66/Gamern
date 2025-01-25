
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


const App = () => {

  const DefaultLayout = ({ children }) => (
    <>
    <Header />
      {children}
      <Footer/>
    </>
  );
  
  const OtherLayout = ({ children }) => <>{children}</>;

  return (
    <Router>
       <ScrollTop/>
      <Routes>
        <Route path="/" element={<DefaultLayout><LandingPage /></DefaultLayout>} />
        <Route path="/home" element={  <OtherLayout><Home/></OtherLayout>}/>
        <Route path="/blog" element={<DefaultLayout><Blog/></DefaultLayout>} />
        <Route path="article/:slug" element={<DefaultLayout><Detail/></DefaultLayout>} />
        <Route path="/contact" element={<DefaultLayout><Contact/></DefaultLayout>} />
        <Route path="/:page" element={<DefaultLayout><Baselayout/></DefaultLayout>} />
      </Routes>
    </Router>
  );
};

export default App;
