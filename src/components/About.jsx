import React from "react";

const About = () => {
  return (
    <>
      <div id="about" className="team py-3 mil-dark-bg gradient-1 ">
        <div className="py-5" data-aos="fade-up">
          <div className="container">
            <h2 className="mil-h mil-up mil-mb-60 text-orange">
              <span className="mil-bold fs-1"> About us </span> <br />
            </h2>
            <div className="row align-items-start">
              <div className="col-12 col-lg-6 order-1 order-lg-0 text-white">
                <p className="text-justify" style={{ textAlign: "justify" }}>
                  Welcome to Divine Steels Limited, the inaugural global venture
                  of Navdurga Group, a prominent name in India's steel
                  manufacturing industry. We are proud to establish our first
                  international footprint in Tanzania, with an upcoming{" "}
                  <span className="text-orange">
                    Fully Integrated Steel Plant (ISP){" "}
                  </span>{" "}
                  designed to produce steel via the sponge iron route with an
                  annual production capacity of 360,000 metric tons, this
                  facility underscores our commitment to excellence and
                  innovation in steel manufacturing. We are driven by a strong
                  focus on customer satisfaction and community development. We
                  are passionate about empowering local communities, especially
                  through training programs that enhance skills and create new
                  opportunities for women. At Divine Steels, we are not just
                  manufacturing steel, we are building a stronger future for
                  Tanzania by contributing to its industrial growth, fostering
                  economic development, and creating jobs.
                </p>
              </div>
              <div
                className="col-lg-5 col-12 img-bg shadow mx-auto order-0 order-lg-0"
                data-aos="zoom-in"
                data-aos-delay="100"
              >
                <img
                  className="rounded w-100"
                  src="assets/img/divine/about.jpg"
                  alt=""
                />
              </div>

              <div className="col-lg-12 mt-5 pt-5" data-aos="fade-up">
                <h3 class="text-orange text-center font-weight-bold  animate__animated animate__zoomIn animate__delay-1s">
                  Commitment To Tanzania
                </h3>

                <p class="lead py-3 text-white text-center">
                  Divine Steels Limited is poised to make a significant
                  contribution to Tanzania's industrial and infrastructural
                  development. Our mission is to support the nation’s growth by
                  providing high-quality steel products for critical
                  infrastructure projects, thereby fostering economic
                  development and creating job opportunities. The commissioning
                  of our plant is expected within 18 months, marking the
                  beginning of a new era in Tanzania’s steel industry.
                </p>

                <div
                  class="text-center text-white mt-5"
                  data-aos="fade-up"
                  data-aos-delay={300}
                >
                  <h4 class="font-weight-bold text-orange">
                    Philanthropy And Social Responsibility
                  </h4>
                  <p class="lead text-white">
                    Our dedication extends beyond the steel industry. As a
                    passionate philanthropist, our Chairman is committed to
                    social work and community development, focusing on:
                  </p>
                </div>

                <br class="d-none d-md-block" />

                <div class="d-flex flex-column flex-md-row mt-5 text-center">
                  <div
                    class="d-flex flex-column align-items-center  gap-2"
                    data-aos="fade-in"
                    data-aos-delay={300}
                  >
                    <img
                      src="https://navdurgagroup.in/images/product/womens.svg"
                      alt=""
                    />
                    <h6 class="font-weight-bold text-orange">
                      {" "}
                      Women Empowerment{" "}
                    </h6>
                    <p class="col-12  text-light p-3">
                      Promoting gender equality and providing women with
                      opportunities to succeed in various fields.
                    </p>
                  </div>
                  <div
                    class="d-flex flex-column align-items-center  gap-2"
                    data-aos="fade-in"
                    data-aos-delay={600}
                  >
                    <img
                      src="https://navdurgagroup.in/images/product/skills.svg"
                      alt=""
                    />
                    <h6 class="font-weight-bold text-orange">
                      Skill Development
                    </h6>
                    <p class="col-12  text-light p-3">
                      Offering training programs to enhance the skills of
                      Tanzanians, preparing them for employment in the steel
                      industry and other sectors.
                    </p>
                  </div>
                  <div
                    class="d-flex flex-column align-items-center  gap-2"
                    data-aos="fade-in"
                    data-aos-delay={800}
                  >
                    <img
                      src="https://navdurgagroup.in/images/product/community.svg"
                      alt=""
                    />
                    <h6 class="font-weight-bold text-orange">
                      {" "}
                      Community Support
                    </h6>
                    <p class="col-12  text-light p-3">
                      Engaging in initiatives that uplift local communities,
                      improve living standards, and create a positive social
                      impact.
                    </p>
                  </div>
                </div>

                <br class="d-none d-md-block" />

                <div className="my-2" data-aos="fade-down" data-aos-delay={500}>
                  <p className="container text-orange fs-3 w-100 d-flex justify-content-center align-items-center gap-2">
                    <p
                      className="w-100"
                      style={{ height: "1px", backgroundColor: "orange" }}
                    ></p>
                    <p>★★★★★</p>
                    <p
                      className="w-100"
                      style={{ height: "1px", backgroundColor: "orange" }}
                    ></p>
                  </p>
                  <p class="text-white  longlasting">
                    Divine Steels Limited is committed to building long-lasting
                    relationships based on trust, integrity, and mutual success.
                    As we embark on this exciting journey, we remain steadfast
                    in our commitment to excellence, sustainability, and social
                    responsibility. Join us as we redefine the future of steel
                    manufacturing in Tanzania and contribute to the nation’s
                    progress and prosperity
                  </p>

                  <p className=" pt-5 container text-orange fs-3 w-100 d-flex justify-content-center align-items-center gap-2">
                    <p
                      className="w-100"
                      style={{ height: "1px", backgroundColor: "orange" }}
                    ></p>
                    <p>★★★★★</p>
                    <p
                      className="w-100"
                      style={{ height: "1px", backgroundColor: "orange" }}
                    ></p>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
