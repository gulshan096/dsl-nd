import React, { useState, useEffect } from "react";
const images = [
  "assets/img/hero-carousel/bg-4.png",
  "assets/img/hero-carousel/bg-2.png",
  "assets/img/hero-carousel/bg-5.jpeg",
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = images.length;

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  };

  return (
    <section id="home" className="hero">
      <div className="info d-flex align-items-center">
        <div className="container">
          <div
            className="row justify-content-center"
            data-aos="fade-down"
            data-aos-delay={200}
          >
            <div className="col-lg-12 text-center">
              <h2 className="mil-thin fw-light">
                Welcome To{" "}
                <span className="mil-h2 fw-bold d-block">
                  Divine Steels Limited
                </span>
              </h2>
              <p data-aos="fade-up">
                <div style={{ textAlign: "center" }}>
                  Divine Steels Limited, the first global venture of Navdurga
                  Group, is set to revolutionize Tanzania’s steel industry with
                  a 360,000 MT annual capacity. Led by our Group Mentor, Shri
                  Nimish Gadodia, we prioritize quality, innovation,
                  sustainability, and customer focus. Committed to economic
                  growth and social responsibility, we strive to build a
                  stronger, more prosperous future.
                </div>
              </p>

              {/* <p data-aos="fade-up">
                Divine Steels Limited, the first global venture of Navdurga
                Group, is set to revolutionize Tanzania’s steel industry with a
                360,000 MT annual capacity. Led by our group mentor Shri Nimish
                Gadodia, we prioritize quality, innovation, sustainability, and
                customer focus. Committed to economic growth and social
                responsibility, we strive to build a stronger, more prosperous
                future.
              </p> */}
            </div>
          </div>
        </div>
      </div>

      {/* Custom React-Based Carousel */}
      <div id="hero-carousel" className="carousel slide">
        <div>
          {images.map((image, index) => (
            <div
              key={index}
              className={`carousel-item ${
                index === currentIndex ? "active" : ""
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                transition: "opacity 1s ease-in-out",
              }}
            ></div>
          ))}
        </div>

        {/* Manual Controls */}
        <button className="carousel-control-prev" onClick={prevSlide}>
          <span
            className="carousel-control-prev-icon bi bi-chevron-left"
            aria-hidden="true"
          ></span>
          {/* <span className="carousel-control-prev-icon" aria-hidden="true"></span> */}
        </button>
        <button className="carousel-control-next" onClick={nextSlide}>
          <span
            className="carousel-control-next-icon bi bi-chevron-right"
            aria-hidden="true"
          ></span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
