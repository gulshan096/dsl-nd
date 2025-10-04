import React, { useEffect, useRef, useState } from "react";
import Isotope from "isotope-layout";
import "bootstrap/dist/css/bootstrap.min.css";
import "glightbox/dist/css/glightbox.min.css";
import { useNavigate } from "react-router-dom";

const OurProjectSection = () => {
  const isotope = useRef(null);
  const [filterKey] = useState("*");
  const nav = useNavigate();

  const ourProjects = [
    {
      id: 1,
      category: "remodeling",
      title: "Completed",
      img: "assets/img/projects/remodeling-1.jpg",
    },
    {
      id: 2,
      category: "construction",
      title: "Ongoing",
      img: "assets/img/projects/construction-1.jpg",
    },
    {
      id: 3,
      category: "repairs",
      title: "Upcomming",
      img: "assets/img/projects/repairs-1.jpg",
    },
  ];

  useEffect(() => {
    // Initialize Isotope
    isotope.current = new Isotope(".portfolio-container", {
      itemSelector: ".portfolio-item",
      layoutMode: "masonry",
    });

    // Cleanup Isotope on unmount
    return () => isotope.current.destroy();
  }, []);

  useEffect(() => {
    // Apply filter when filterKey changes
    if (isotope.current) {
      isotope.current.arrange({ filter: filterKey });
    }
  }, [filterKey]);

  return (
    <section id="projects" className="projects gradient-1">
      <div className="" data-aos="fade-up">
        <div className="container">
          <div className="section-header">
            <h2 className="text-white">Our Projects</h2>
            <p className="text-white">
              Consequatur libero assumenda est voluptatem est quidem illum et
              officia similique qui vel architecto accusamus fugit aut qui
              distinctio.
            </p>
          </div>

          <div className="portfolio-isotope">
            <div
              className="row gy-4 portfolio-container"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              {ourProjects.map((project) => (
                <div
                  key={project.id}
                  className={`col-lg-4 col-md-6 portfolio-item filter-${project.category}`}
                >
                  <div className="portfolio-content h-100">
                    <img
                      sty
                      src={project.img}
                      className="img-fluid"
                      alt={project.title}
                    />
                    <div
                      className="portfolio-info"
                      onClick={() => nav("/projects_details")}
                    >
                      <h4>{project.title}</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* End Projects Container */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProjectSection;
