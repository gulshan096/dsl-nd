import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import { useLocation } from "react-router-dom";

const TestimonialSection = () => {
  // Testimonial data array
  const testimonials = [
    {
      name: "Sarah Newman",
      company: "Envato market",
      review: "This creative agency stands out with their exceptional talent and expertise. Their ability to think outside the box and bring unique ideas to life is truly impressive. With meticulous attention to detail, they consistently deliver visually stunning and impactful work."
    },
    {
      name: "Emma Trueman",
      company: "Envato market",
      review: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."
    },
    {
      name: "Sarah Newman",
      company: "Envato market",
      review: "This creative agency stands out with their exceptional talent and expertise. Their ability to think outside the box and bring unique ideas to life is truly impressive. With meticulous attention to detail, they consistently deliver visually stunning and impactful work."
    },
    {
      name: "Emma Trueman",
      company: "Envato market",
      review: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."
    }
    // You can add more testimonials as needed
  ];

  const location = useLocation()
  // Create a reference for the Swiper instance
  const swiperRef = useRef(null);

  // Functions for manual navigation
  const handlePrevClick = () => {
    swiperRef.current.swiper.slidePrev(); // Navigate to the previous slide
  };

  const handleNextClick = () => {
    swiperRef.current.swiper.slideNext(); // Navigate to the next slide
  };

  return (
    <section  data-aos="zoom-in" data-aos-delay="100" className={`mil-soft-bg  gradient-1`}>
      <div className="container my-4">
        <h2 className="mil-center mil-up text-orange">
          Customer <span className="mil-thin">Voices:</span> <br />Hear What <span className="mil-thin">They Say!</span>
        </h2>
        <div className="mil-revi-pagination mil-up mil-mb-60" />
        <div className="row mil-relative justify-content-center">
          <div className="col-lg-8">
            <div className="mil-slider-nav mil-soft mil-reviews-nav mil-up">
              {/* Custom navigation buttons */}
              <div
                className="mil-slider-arrow mil-prev mil-revi-prev mil-arrow-place "
                onClick={handlePrevClick} // Trigger prev slide on click
              ><i className={`bi bi-arrow-right-circle  position-relative arrow text-black `} ></i></div>
              <div
                className="mil-slider-arrow mil-revi-next mil-arrow-place "
                onClick={handleNextClick} // Trigger next slide on click
              ><i className={`bi bi-arrow-right-circle  position-relative arrow text-black`}></i></div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="mil-quote-icon mil-up">
              <path d="M 13.5 10 A 8.5 8.5 0 0 0 13.5 27 A 8.5 8.5 0 0 0 18.291016 25.519531 C 17.422273 29.222843 15.877848 31.803343 14.357422 33.589844 C 12.068414 36.279429 9.9433594 37.107422 9.9433594 37.107422 A 1.50015 1.50015 0 1 0 11.056641 39.892578 C 11.056641 39.892578 13.931586 38.720571 16.642578 35.535156 C 19.35357 32.349741 22 27.072581 22 19 A 1.50015 1.50015 0 0 0 21.984375 18.78125 A 8.5 8.5 0 0 0 13.5 10 z M 34.5 10 A 8.5 8.5 0 0 0 34.5 27 A 8.5 8.5 0 0 0 39.291016 25.519531 C 38.422273 29.222843 36.877848 31.803343 35.357422 33.589844 C 33.068414 36.279429 30.943359 37.107422 30.943359 37.107422 A 1.50015 1.50015 0 1 0 32.056641 39.892578 C 32.056641 39.892578 34.931586 38.720571 37.642578 35.535156 C 40.35357 32.349741 43 27.072581 43 19 A 1.50015 1.50015 0 0 0 42.984375 18.78125 A 8.5 8.5 0 0 0 34.5 10 z" fill="#000000" />
            </svg>
            <div className="swiper-container mil-reviews-slider">
              <Swiper
                ref={swiperRef} // Assign Swiper instance to the ref
                spaceBetween={50}
                slidesPerView={1}
                cssMode={true}
                loop={true}
              >
                {testimonials.map((testimonial, index) => (
                  <SwiperSlide key={index}>
                    <div className="mil-review-frame mil-center" data-swiper-parallax={-200} data-swiper-parallax-opacity={0}>
                      <h5 className="mil-up mil-mb-10 text-white">{testimonial.name}</h5>
                      <p className="mil-mb-5 mil-upper mil-up mil-mb-30 text-white">{testimonial.company}</p>
                      <p className="mil-text-xl mil-up text-white">{testimonial.review}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
