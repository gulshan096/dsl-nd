import React, { useEffect, useRef, useState } from "react";
import Isotope from "isotope-layout";
import "bootstrap/dist/css/bootstrap.min.css";
import "glightbox/dist/css/glightbox.min.css";
import { useNavigate } from "react-router-dom";

const ProjectsSection = () => {
  const isotope = useRef(null);
  const [filterKey] = useState("*");
  const nav = useNavigate();

  const completedProjects = [
    {
      id: 1,
      category: "repairs",
      title: "Project name",
      img: "assets/img/hero-carousel/hero-carousel-1.jpg",
    },
  ];

  const ongoingProjects = [
    {
      id: 1,
      category: "remodeling",
      title: "Project name",
      img: "assets/img/hero-carousel/hero-carousel-2.jpg",
    },
  ];

  const upcomingProjects = [
    {
      id: 1,
      category: "remodeling",
      title: "Project name",
      img: "assets/img/hero-carousel/hero-carousel-3.jpg",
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
    <>
      <section id="completedProjects" className="projects bg-light">
        <div className="" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2 className="text-dark">Completed Projects</h2>
              <p className="text-muted">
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
                {completedProjects.map((project) => (
                  <div
                    key={project.id}
                    className={`col-lg-12 col-md-12 portfolio-item filter-${project.category}`}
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
                        // onClick={() => nav("/projects_details")}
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
      <section id="ongoingProjects" className="projects gradient-1">
        <div className="" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2 className="text-white">Ongoing Projects</h2>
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
                {ongoingProjects.map((project) => (
                  <div
                    key={project.id}
                    className={`col-lg-12 col-md-12 portfolio-item filter-${project.category}`}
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
                        // onClick={() => nav("/projects_details")}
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
      <section id="upcomingProjects" className="projects bg-light">
        <div className="" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2 className="text-dark">Upcoming Projects</h2>
              <p className="text-muted">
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
                {upcomingProjects.map((project) => (
                  <div
                    key={project.id}
                    className={`col-lg-12 col-md-12 portfolio-item filter-${project.category}`}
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
                        // onClick={() => nav("/projects_details")}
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
    </>
  );
};

export default ProjectsSection;
