import React from "react";
import { Link } from "react-router-dom";
import ServicesSection from "./main/ServicesSection";

const Services = () => {
  return (
    <>
      {/* Breadcrumbs */}
      <div
        className="breadcrumbs d-flex align-items-center"
        style={{ backgroundImage: 'url("assets/img/breadcrumbs-bg.jpg")' }}
      >
        <div
          className="container position-relative d-flex flex-column align-items-center"
          data-aos="fade"
        >
          <h2>Services</h2>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>Services</li>
          </ol>
        </div>
      </div>

      {/* Services Section */}
      <ServicesSection />

      {/* Services Cards Section */}
      {/* <section id="services-cards" className="services-cards">
        <div className="container" data-aos="fade-up">
          <div className="row gy-4">
            {[
              {
                title: "Quasi eaque omnis",
                description:
                  "Eius non minus autem soluta ut ui labore omnis quisquam corrupti autem odit voluptas quos commodi magnam occaecati.",
                points: [
                  "Ullamco laboris nisi ut aliquip",
                  "Duis aute irure dolor in reprehenderit",
                  "Ullamco laboris nisi ut aliquip ex ea",
                ],
              },
              {
                title: "Et nemo dolores consectetur",
                description:
                  "Ducimus ea quam et occaecati est. Temporibus in soluta labore voluptates aut. Et sit soluta non repellat sed quia dire plovers tradoria",
                points: [
                  "Enim temporibus maiores eligendi",
                  "Ut maxime ut quibusdam quam qui",
                  "Officiis aspernatur in officiis",
                ],
              },
              {
                title: "Staque laboriosam modi",
                description:
                  "Velit eos error et dolor omnis voluptates nobis tenetur sed enim nihil vero qui suscipit ipsum at magni. Ipsa architecto consequatur aliquam",
                points: [
                  "Quis voluptates laboriosam numquam",
                  "Treva libero sunt quis veniam ut",
                  "Debitis eos est est corrupti",
                ],
              },
              {
                title: "Dignissimos suscipit iste",
                description:
                  "Molestiae occaecati assumenda quia saepe nobis recusandae at dicta ducimus sequi numquam commodi est in consequatur ea magnam quia itaque",
                points: [
                  "Veritatis qui reprehenderit quis",
                  "Accusantium vel numquam sunt minus",
                  "Voluptatem pariatur est sationem",
                ],
              },
            ].map((card, index) => (
              <div
                key={index}
                className="col-lg-3 col-md-6"
                data-aos="zoom-in"
                data-aos-delay={`${(index + 1) * 100}`}
              >
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul className="list-unstyled">
                  {card.points.map((point, i) => (
                    <li key={i}>
                      <i className="bi bi-check2"></i> <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </>
  );
};

export default Services;
