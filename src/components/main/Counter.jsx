import React, { useEffect } from "react";
import purecounter from "@srexi/purecounterjs";

const Counter = () => {
  useEffect(() => {
    new purecounter();
  }, []);

  return (
    <section
      id="stats-counter"
      className="stats-counter radient-1 py-2 py-lg-2 "
    >
      <div className="container">
        <div className="row gy-4">
          <div
            className="col-lg-4 col-md-12"
            data-aos="fade-up"
            data-aos-delay={200}
          >
            <div className="stats-item bg-dark border border-2 rounded-1 text-white d-flex justify-content-between align-items-center w-100 h-100">
              <div>
                <img
                  src="assets/img/divine/experience.svg"
                  alt=""
                  className=""
                  width={70}
                />
              </div>

              <div>
                <span
                  data-purecounter-start="0"
                  data-purecounter-end="29"
                  data-purecounter-duration="1"
                  className="purecounter text-center"
                ></span>
                <p className="">Years Experience</p>
              </div>
            </div>
          </div>

          <div
            className="col-lg-4 col-md-12"
            data-aos="fade-up"
            data-aos-delay={500}
          >
            <div className="stats-item bg-dark border border-2 rounded-1 text-white d-flex justify-content-between align-items-center w-100 h-100">
              <div>
                <img src="assets/img/divine/industrie.svg" alt="" width={70} />
              </div>
              <div>
                <span
                  data-purecounter-start="0"
                  data-purecounter-end="10"
                  data-purecounter-duration="1"
                  className="purecounter"
                ></span>
                <p>Industries Served</p>
              </div>
            </div>
          </div>

          <div
            className="col-lg-4 col-md-12"
            data-aos="fade-up"
            data-aos-delay={800}
          >
            <div className="stats-item bg-dark border border-2 rounded-1 text-white d-flex justify-content-between align-items-center w-100 h-100">
              <div>
                <img src="assets/img/divine/factory.svg" alt="" width={70} />
              </div>
              <div>
                <span
                  data-purecounter-start="0"
                  data-purecounter-end="13"
                  data-purecounter-duration="1"
                  className="purecounter"
                ></span>
                <p>Factories Built</p>
              </div>
            </div>
          </div>

          {/* <div className="col-lg-3 col-md-6">
            <div className="stats-item bg-dark border border-2 rounded-1 text-white d-flex align-items-center justify-content-between w-100 h-100">
              <div>
                <img src="assets/img/divine/work.svg" alt="" />
              </div>
              <div>
                <span
                  data-purecounter-start="0"
                  data-purecounter-end="100"
                  data-purecounter-duration="1"
                  className="purecounter"
                ></span>
                <p>Hard Workers</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Counter;
