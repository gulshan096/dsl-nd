import React from "react";
import { Link } from "react-router-dom";

const ProjectDetails = () => {

  return (
    <>
      {/* Breadcrumbs */}
      <div
        className="breadcrumbs d-flex align-items-center"
        style={{ backgroundImage: "url('assets/img/breadcrumbs-bg.jpg')" }}
      >
        <div
          className="container position-relative d-flex flex-column align-items-center"
          data-aos="fade"
        >
          <h2>Project Details</h2>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>Project Details</li>
          </ol>
        </div>
      </div>

      {/* Project Details Section */}
      <section id="project-details" className="project-details bg-light">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-12 col-lg-6 position-relative h-100">
              <div className="slides-1 portfolio-details-slider swiper" >
                <div className="swiper-wrapper align-items-center">
                  <div className="swiper-slide">
                    <img
                      src="assets/img/projects/remodeling-1.jpg"
                      alt="Remodeling"
                    />
                  </div>
                  <div className="swiper-slide">
                    <img
                      src="assets/img/projects/construction-1.jpg"
                      alt="Construction"
                    />
                  </div>
                  <div className="swiper-slide">
                    <img src="assets/img/projects/design-1.jpg" alt="Design" />
                  </div>
                  <div className="swiper-slide">
                    <img
                      src="assets/img/projects/repairs-1.jpg"
                      alt="Repairs"
                    />
                  </div>
                </div>
                <div className="swiper-pagination"></div>
              </div>
              <div className="swiper-button-prev"></div>
              <div className="swiper-button-next"></div>

              <div className="col-lg-12 mt-3 mt-lg-0">
                <div className="portfolio-info">
                  <h3>Project information</h3>
                  <ul className="d-flex flex-wrap gap-3 gap-lg-5 ">
                    <li>
                      <strong>Category</strong> <span>Web design</span>
                    </li>
                    <li>
                      <strong>Client</strong> <span>ASU Company</span>
                    </li>
                    <li>
                      <strong>Project date</strong> <span>01 March, 2020</span>
                    </li>
                    <li>
                      <strong>Project URL</strong>{" "}
                      <Link to="#">www.example.com</Link>
                    </li>
                    <li>
                      <Link to="#" className="btn-visit align-self-start">
                        Visit Website
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6 row justify-content-between">
              <div className="col-lg-12">
                <div className="portfolio-description">
                  <h2>This is an example of portfolio detail</h2>
                  <p>
                    Autem ipsum nam porro corporis rerum. Quis eos dolorem eos
                    itaque inventore commodi labore quia quia. Exercitationem
                    repudiandae officiis neque suscipit non officia eaque itaque
                    enim. Voluptatem officia accusantium nesciunt est omnis
                    tempora consectetur dignissimos. Sequi nulla at esse enim
                    cum deserunt eius.
                  </p>
                  <p>
                    Amet consequatur qui dolore veniam voluptatem voluptatem
                    sit. Non aspernatur atque natus ut cum nam et. Praesentium
                    error dolores rerum minus sequi quia veritatis eum. Eos et
                    doloribus doloremque nesciunt molestiae laboriosam.
                  </p>

                  <p>
                    Impedit ipsum quae et aliquid doloribus et voluptatem quasi.
                    Perspiciatis occaecati earum et magnam animi. Quibusdam non
                    qui ea vitae suscipit vitae sunt. Repudiandae incidunt
                    cumque minus deserunt assumenda tempore. Delectus voluptas
                    necessitatibus est.
                  </p>

                  <p>
                    Sunt voluptatum sapiente facilis quo odio aut ipsum repellat
                    debitis. Molestiae et autem libero. Explicabo et quod
                    necessitatibus similique quis dolor eum. Numquam eaque
                    praesentium rem et qui nesciunt.
                  </p>
                  <p>
                    Autem ipsum nam porro corporis rerum. Quis eos dolorem eos
                    itaque inventore commodi labore quia quia. Exercitationem
                    repudiandae officiis neque suscipit non officia eaque itaque
                    enim. Voluptatem officia accusantium nesciunt est omnis
                    tempora consectetur dignissimos. Sequi nulla at esse enim
                    cum deserunt eius.
                  </p>
                  <p>
                    Amet consequatur qui dolore veniam voluptatem voluptatem
                    sit. Non aspernatur atque natus ut cum nam et. Praesentium
                    error dolores rerum minus sequi quia veritatis eum. Eos et
                    doloribus doloremque nesciunt molestiae laboriosam.
                  </p>

                  <p>
                    Impedit ipsum quae et aliquid doloribus et voluptatem quasi.
                    Perspiciatis occaecati earum et magnam animi. Quibusdam non
                    qui ea vitae suscipit vitae sunt. Repudiandae incidunt
                    cumque minus deserunt assumenda tempore. Delectus voluptas
                    necessitatibus est.
                  </p>

                </div>
              </div>


            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetails;
