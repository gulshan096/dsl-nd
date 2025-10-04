import React, { useEffect } from "react";
import FounderSection from "./FounderSection";
import FeaturesSection from "./FeaturesSection";
import Hero from "../Hero";
import About from "../About";
import ProjectMileStone from "./ProjectMileStone";
import Table from "./Table";
import ContactUsPage from "./ContactUsPage";

const Main = () => {

  return (
    <div>
      <Hero />
      <FounderSection />
      <About />
      <FeaturesSection />
      <ProjectMileStone />
      <Table />
      <ContactUsPage />
    </div>
  );
};

export default Main;
