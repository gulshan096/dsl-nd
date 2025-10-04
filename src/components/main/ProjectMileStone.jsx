import React from "react";
import Counter from "./Counter";

const ProjectMileStone = () => {
  return (
    <div
      id="projects"
      className="team py-5 mt-5 mil-dark-bg gradient-1 "
      data-aos="fade-down"
      data-aos-delay={800}
    >
      <div id="team" className="container">
        <div className="mil-mb-30">
          <div className="mil-complex-text justify-content-center mil-up">
            <h2 className={`mil-h2 mil-muted mil-center text-orange `}>
              Project <span className="mil-thin">Milestone</span>
            </h2>
          </div>
        </div>
        <br />
        <p className="text-white mb-5" style={{ textAlign: "center" }}>
          Land acquisition for the plant has been completed, and construction is
          set to commence shortly. We anticipate the completion of the plant and
          the commencement of production within the next 18 months. This
          timeline reflects our dedication to efficient project execution and
          our commitment to bringing high quality steel products to the
          Tanzanian market promptly.
        </p>
      </div>

      <Counter />
    </div>
  );
};

export default ProjectMileStone;
