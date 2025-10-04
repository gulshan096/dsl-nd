import React, { useEffect } from "react";
import "./App.css";
import "./main.css";
// import Footer from "./components/Footer";
import Main from "./components/main/Main";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Services from "./components/Services";
import Projects from "./components/Project";
import ErrorPage from "./components/ErrorPage";
import TermsandConditions from "./components/TermsandConditions";
import ProjectDetails from "./components/ProjectDetails";
import Career from "./components/Career";
import NavHeader from "./components/NavHeader";
import FooterNew from "./components/FooterNew";
import Footer from "./components/Footer";
import PrivacyPolicy from "./components/PrivacyPolicy";
import Aos from "aos";
import "aos/dist/aos.css";

const App = () => {

  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);

  return (
    <div>
      <BrowserRouter>
        <NavHeader />
        <Routes>
          <Route path="*" element={<ErrorPage />} />
          <Route path="/" element={<Main />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects_details" element={<ProjectDetails />} />
          <Route path="/terms_service" element={<TermsandConditions />} />
          <Route path="/privacy_policy" element={<PrivacyPolicy />} />
          <Route path="/career" element={<Career />} />
        </Routes>
        <Footer />
        {/* <FooterNew /> */}
      </BrowserRouter>
    </div>
  );
};

export default App;
