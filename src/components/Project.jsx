import React, { useEffect } from "react";
import "glightbox/dist/css/glightbox.min.css";
import "glightbox/dist/js/glightbox.min.js";
import GLightbox from "glightbox";
import ProjectsSection from "./main/ProjectsSection";
import { Link } from "react-router-dom";

// ProjectItem Component

// Project Component
const Projects = () => {
  useEffect(() => {
    // lightbox
    const lightbox = GLightbox({
      selector: ".glightbox",
    });

    return () => {
      lightbox.destroy();
    };
  }, []);

  return (
    <div>
      {/* Breadcrumbs Section */}
      <div
        className="breadcrumbs d-flex align-items-center"
        style={{ backgroundImage: "url('assets/img/breadcrumbs-bg.jpg')" }}
      >
        <div
          className="container position-relative d-flex flex-column align-items-center"
          data-aos="fade"
        >
          <h2>Projects</h2>
          <ol>
            <li>
              <Link to='/'>Home</Link>
            </li>
            <li>Projects</li>
          </ol>
        </div>
      </div>

      {/* Projects Section */}
      <ProjectsSection />
    </div>
  );
};

export default Projects;
