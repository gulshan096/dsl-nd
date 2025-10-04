import React, { useState } from "react";

const featuresData = [
  {
    id: "tab-1",
    title: "Vision",
    heading: "Voluptatem dignissimos provident",
    description:
      "Divine Steels Limited is driven by a vision to transform Tanzania's steel industry and contribute significantly to the nation’s infrastructural and economic development. Our mission is to deliver high-quality steel products that meet international standards, supporting industrial growth and development across the region.",
    image: "/assets/img/divine/vision.png",
    items: [
      "Ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit.",
      "Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.",
    ],
  },
  {
    id: "tab-2",
    title: "Mission",
    heading: "Neque exercitationem debitis",
    description:
      "Divine Steels Limited is committed to building long-lasting relationships based on trust, integrity, and mutual success. As we embark on this exciting journey we remain steadfast in our commitment to excellence, sustainability, and social responsibility. Join us as we redefine the future of steel manufacturing in Tanzania and contribute to the nation’s progress and prosperity.",
    image: "assets/img/divine/mission.png",
    items: [
      "Ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit.",
      "Provident mollitia neque rerum asperiores dolores quos qui a. Ipsum neque dolor voluptate nisi sed.",
      "Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.",
    ],
  },
];

const FeaturesSection = () => {
  const [featuredId, setFeaturedId] = useState("tab-1");

  return (
    <section id="features" className="features section-b pb-5">
      <div className="container" data-aos="fade-up">
        {/* Tabs Navigation */}
        <ul className="nav nav-tabs row g-2 d-flex">
          {featuresData.map((feature) => (
            <li className="nav-item col-6" key={feature.id}>
              <div
                className={`nav-link ${
                  featuredId === feature.id ? "active show" : ""
                }`}
                onClick={() => setFeaturedId(feature.id)}
                role="tab"
                aria-controls={feature.id}
                aria-selected={featuredId === feature.id ? "true" : "false"}
              >
                <h4>{feature.title}</h4>
              </div>
            </li>
          ))}
        </ul>

        {/* Tabs Content */}
        <div className="tab-content">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              id={feature.id}
              className={`tab-pane ${
                featuredId === feature.id ? "active show" : ""
              }`}
              role="tabpanel"
              aria-labelledby={feature.id}
            >
              <div className="row">
                <div
                  className="col-lg-7 order-2 order-lg-1 mt-3 mt-lg-0 d-flex flex-column justify-content-center"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  {/* <h3>{feature.heading}</h3>/ */}
                  <p className="fst-italic" style={{ textAlign: "center" }}>
                    {feature.description}
                  </p>
                  {/* <ul>
                    {feature.items.map((item, idx) => (
                      <li key={idx}>
                        <i className="bi bi-check2-all"></i> {item}
                      </li>
                    ))}
                  </ul> */}
                </div>
                <div
                  className="col-lg-5 order-1 order-lg-2 text-center"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <img src={feature.image} alt="" className="img-fluid" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
