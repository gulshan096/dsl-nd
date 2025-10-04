import React from "react";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const nav = useNavigate();
  return (
    <section id="services" className="services section-bg bg-black">
      <div className="container" data-aos="fade-up">
        <div className="error_page">
          <div className="col-6 d-flex flex-column align-items-center">
            <h2 className="col-8 text-center">Oops! no page found</h2>
            <br />
            <button className="col-12 col-lg-4 button-28" onClick={() => nav("/")}>
              Back to home
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
