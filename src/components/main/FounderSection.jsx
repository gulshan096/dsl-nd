import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const FounderSection = () => {
  const location = useLocation();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const toggleVideoModal = () => {
    setIsVideoOpen(!isVideoOpen);
  };

  return (
    <>
      <section
        id="alt-services"
        className={`alt-services pb-0 text-white ${
          location.pathname === "/about" ? "gradient-1" : "bg-white"
        }`}
      >
        <div className="container">
          <div className="row justify-content-around gy-4 gap-2">
            <section className="py-0">
              <div className="container mil- pt-3">
                <div className="row align-items-end justify-content-between">
                  <div className="col-lg-7" data-aos="fade-up">
                    <h2
                      className={`mil-h mil-up mil-mb-30 ${
                        location.pathname === "/about"
                          ? "text-white"
                          : "text-orange"
                      }`}
                    >
                      <span className="mil-thin">
                        Group Mentor <br />
                      </span>
                      Shri Nimish Gadodia
                    </h2>
                    {/* Mobile Image Below Title */}
                    <div className="d-lg-none mb-4">
                      <img
                        src="/assets/img/divine/nimish-02.png"
                        alt="img"
                        className="mil-scale object-fit-contain w-100"
                        data-value-1={1}
                        data-value-2="1.2"
                      />
                    </div>
                    <p
                      style={{ fontSize: "16px", textAlign: "justify" }}
                      className={`mil-up mil-mb-30 ${
                        location.pathname === "/about"
                          ? "text-white"
                          : "text-dark"
                      }`}
                    >
                      Nimish Gadodia, the dynamic leader of the Navdurga Group,
                      has steadily transformed the conglomerate from its humble
                      steel industry origins into a diversified powerhouse. With
                      a presence across industries such as steel, ethanol, real
                      estate, aviation, mining, logistics, resorts, and
                      education, the group reflects visionary leadership and
                      commitment to innovation. His philosophy of{" "}
                      <span className="fst-italic">
                        "building sustainable businesses while benefiting
                        communities"
                      </span>{" "}
                      has been the driving force behind the group's evolution.
                      He comes from an outstanding lineage of home-grown
                      Industrialists and a hugely respected business house from
                      the state of Odisha. An MBA Graduate from the prestigious
                      Symbiosis Institute of Business Management Pune. He has
                      spent the formative years of his life developing deep
                      analytical policies and frameworks which led to creating a
                      benchmark on which the Nav Durga Group operates. Under his
                      outstanding leadership and business acumen, Navdurga Group
                      has grown into a strong and profitable enterprise.This
                      ethos is evident in the group's growth trajectory, where
                      diversification has been undertaken with a focus on
                      sustainability, community engagement, and cutting-edge
                      technology.
                    </p>
                    <p
                      className={`${
                        location.pathname === "/about"
                          ? "text-light"
                          : "text-primary"
                      }`}
                    >
                      <em>
                        <b>
                          "I have always believed that business is not just
                          about Profits, it's about creating lasting value for
                          society, the environment, and future generations."
                        </b>
                      </em>
                    </p>

                    {/* Video Teaser Below Quote */}
                    <div className="text-center mt-4 pt-3 border-top border-light-subtle mb-5">
                      <p
                        className={`mb-3 ${
                          location.pathname === "/about"
                            ? "text-white-50"
                            : "text-muted"
                        }`}
                        style={{ fontSize: "16px" }}
                      >
                        Inspired by this vision?{" "}
                        <strong>Watch the Navdurga Group story unfold!</strong>
                      </p>
                      <div className="position-relative d-inline-block">
                        <button
                          onClick={toggleVideoModal}
                          className="video-play-btn position-absolute top-50 start-50 translate-middle"
                          style={{
                            width: "60px",
                            height: "60px",
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, #ff6b35, #f7931e)",
                            border: "none",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 8px 25px rgba(255, 107, 53, 0.4)",
                            transition: "all 0.3s ease",
                            zIndex: 2,
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform =
                              "scale(1.1) translate(-50%, -50%)";
                            e.target.style.boxShadow =
                              "0 12px 35px rgba(255, 107, 53, 0.5)";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform =
                              "scale(1) translate(-50%, -50%)";
                            e.target.style.boxShadow =
                              "0 8px 25px rgba(255, 107, 53, 0.4)";
                          }}
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{
                              transition: "all 0.3s ease",
                            }}
                          >
                            <path
                              d="M8 5V19L19 12L8 5Z"
                              fill="white"
                              stroke="white"
                              strokeWidth="1"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* Desktop Image */}
                  <div className="col-lg-5 d-none d-lg-block">
                    <img
                      src="/assets/img/divine/nimish-02.png"
                      alt="img"
                      className="mil-scale object-fit-contain w-100"
                      data-value-1={1}
                      data-value-2="1.2"
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {isVideoOpen && (
        <div
          className="video-modal-overlay position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            zIndex: 9999,
          }}
          onClick={toggleVideoModal}
        >
          <div
            className="video-modal position-relative"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              width: "auto",
              height: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={toggleVideoModal}
              className="position-absolute top-0 end-0 m-3 btn-close btn-close-white"
              style={{
                background: "none",
                border: "none",
                fontSize: "40px",
                color: "white",
                zIndex: 1,
                opacity: 0.8,
              }}
            >
              ×
            </button>
            <video
              controls
              autoPlay
              className="w-100 h-auto rounded shadow-lg"
              style={{
                maxWidth: "100%",
                maxHeight: "90vh",
                borderRadius: "15px",
              }}
            >
              <source
                src="https://res.cloudinary.com/dknrenrn0/video/upload/v1759290702/navdurga-brand-video-web_ebtfn5.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
};

export default FounderSection;
