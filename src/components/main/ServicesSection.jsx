import React from "react";
import { Link, useLocation } from "react-router-dom";

const ServicesSection = () => {
  const location = useLocation();

  // Services data array
  const services = [
    {
      icon: "assets/img/icon/icon1.png",
      title: "Washroom Remodel",
      description:
        "Upgrade your bathroom with modern fixtures, stylish tiles, and efficient layouts for a fresh and luxurious space.",
      delay: "100",
    },
    {
      icon: "assets/img/icon/icon3.png",
      title: "Kitchen Renovation",
      description:
        "Transform your kitchen with high-end finishes, custom cabinetry, and state-of-the-art appliances for functionality and style.",
      delay: "200",
    },
    {
      icon: "assets/img/icon/icon2.png",
      title: "Basements & Legal Basements",
      description:
        "Convert your basement into a livable space or legal rental unit, maximizing your home’s value and functionality.",
      delay: "400",
    },
    {
      icon: "assets/img/icon/icon4.png",
      title: "Home Renovation",
      description:
        "From small upgrades to full-home transformations, we handle all aspects of interior and exterior remodeling",
      delay: "300",
    },
    {
      icon: "assets/img/icon/icon5.png",
      title: "Window Installation & Side Entrance ",
      description:
        "Enhance accessibility, natural light, and ventilation with expert window and side entrance installations.",
      delay: "500",
    },
    {
      icon: "assets/img/icon/icon6.png",
      title: "General Contracting",
      description:
        "We manage all aspects of your construction project, ensuring high-quality execution from start to finish.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon7.png",
      title: "Custom Homes",
      description:
        "Bring your dream home to life with personalized designs and superior craftsmanship tailored to your needs.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon8.png",
      title: "Pot Lights Installation",
      description:
        "Upgrade your lighting with sleek, energy-efficient pot lights for a modern and well-lit ambiance.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon9.png",
      title: "Commercial Renovations",
      description:
        "Enhance business spaces with high-quality renovations, ensuring functionality, aesthetics, and efficiency.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon5.png",
      title: "3D Wainscoting",
      description:
        "Add depth and elegance to your walls with custom 3D wainscoting for a luxurious interior finish.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon11.png",
      title: "Flooring & Tiles",
      description:
        "Expert installation of hardwood, vinyl, laminate, and tile flooring to enhance durability and aesthetics.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon10.png",
      title: "Painting Services",
      description:
        "Professional interior and exterior painting for a fresh, vibrant, and long-lasting finish.",
      delay: "600",
    },
    {
      icon: "assets/img/icon/icon5.png",
      title: "Millwork & Custom Woodwork",
      description:
        "High-quality millwork, including custom cabinetry, trim, and wood finishes for a sophisticated touch.",
      delay: "600",
    },
  ];

  // Check if the current location is '/services'
  const isServicesPage = location.pathname === "/services";

  return (
    <section className={`mil-dark-bg gradient-1 text-white`}>
      <div className="mi-invert-fix">
        <div className="mil-animation-frame">
          <div
            className="mil-animation mil-position-1 mil-scale"
            data-value-1="2.4"
            data-value-2="1.4"
            style={{ top: 300, right: "-100px" }}
          />
          <div
            className="mil-animation mil-position-2 mil-scale"
            data-value-1={2}
            data-value-2={1}
            style={{ left: 150 }}
          />
        </div>
        <div className="container my-2 my-lg-4"  data-aos="zoom-in" data-aos-delay="100">
          <div className="mil-mb-60">
            <div className="mil-complex-text justify-content-center mil-up">
              <h2 className={`mil-h2 mil-muted mil-center `}>
                Our <span className="mil-thin">Services.</span>
              </h2>
             {location.pathname !== "/services" && <Link to="/services" className="mil-services-button mil-button mil-arrow-place">
                <span>see more</span>
              </Link>}
            </div>
          </div>
          <div className="row mil-services-grid m-0">
            {services
              .slice(0, isServicesPage ? services.length : 4) // Show all services if on '/services' page, otherwise show only 4
              .map((service, index) => (
                <div key={index} className={`col-md-6 col-lg-3 mil-services-grid-item cp mb-2 p-0`}>
                  <a href={service.link} className="mil-service-card-sm mil-up">
                    <h5 className={`mil-muted mil-mb-30`}>{service.title}</h5>
                    <p className={`mil-light-soft mil-mb-30 `}>{service.description}</p>
                    <div className="mil-button mil-icon-button-sm mil-arrow-place" />
                  </a>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
