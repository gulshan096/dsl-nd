import React from "react";
import { Link, useLocation } from "react-router-dom";

const FooterNew = () => {
  const location = useLocation();
  return (
    <footer className="mil-dark-bg " style={{backgroundColor : "#000"}}>
      <div className="mi-invert-fix">
        <div className="container mil-p-120-60">
          <div className="row justify-content-between">
            <div className="col-md-4 col-lg-4 mil-mb-60">
              <div className="footer-info">
                <Link to="/" className="logo d-flex align-items-center">
                  <img
                    src="/assets/img/divine/logo.png"
                    alt=""
                    srcset=""
                    className="w-75 mx-auto"
                  />
                </Link>
              </div>
              {/* <form className="mil-subscribe-form mil-up">
                                <input type="text" placeholder="Enter our email" />
                                <button type="submit" className="mil-button mil-icon-button-sm mil-arrow-place" />
                            </form> */}
            </div>
            <div className="col-md-7 col-lg-6">
              <div className="row justify-content-end">
                <div className="col-md-6 col-lg-7">
                  <nav className="mil-footer-menu mil-mb-60">
                    <ul className="">
                      <li
                        className={`${
                          location.pathname === "/" && "mil-active"
                        }`}
                      >
                        <Link to="/">Home</Link>
                      </li>
                      <li
                        className={`${
                          location.pathname.includes("/about") && "mil-active"
                        }`}
                      >
                        <Link to="/about">About us</Link>
                      </li>
                      <li
                        className={`${
                          location.pathname.includes("/services") &&
                          "mil-active"
                        }`}
                      >
                        <Link to="/services">Services</Link>
                      </li>
                      <li
                        className={`${
                          location.pathname.includes("/projects") &&
                          "mil-active"
                        }`}
                      >
                        <Link to="/projects">Projects</Link>
                      </li>

                      <li
                        className={`${
                          location.pathname.includes("/contact") && "mil-active"
                        }`}
                      >
                        <Link to="/contact">Contact</Link>
                      </li>
                    </ul>
                  </nav>
                </div>
                <div className="col-md-6 col-lg-5">
                  <ul className="mil-menu-list mil-up mil-mb-60">
                    <li>
                      <Link to="/terms_service" className="mil-light-soft">
                        Terms and conditions
                      </Link>
                    </li>
                    <li>
                      <Link to="/privacy_policy" className="mil-light-soft">
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link to="/career" className="mil-light-soft">
                        Careers
                      </Link>
                    </li>
                    <li>
                      <h6 className="mil-muted mil-up mil-mb-30">
                        Contact Number
                      </h6>
                      <p className="mil-light-soft mil-up">
                        <strong>Phone:</strong> (437) 238-9117
                        <br /> <br />
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-between flex-sm-row-reverse">
            <div className="col-md-7 col-lg-6">
              <div className="row justify-content-between">
                <div className="col-md-6 col-lg-5 ">
                  <h6 className="mil-muted mil-up mil-mb-30">Canada</h6>
                  <p className="text-white"></p>
                  <p className="mil-light-soft mil-up">
                    17 Worthington Ave Suite 155 8, Brampton, ON L7A 2Y7{" "}
                  </p>
                </div>
                <div className="col-md-6 col-lg-5 ">
                  <h6 className="mil-muted mil-up mil-mb-30">Email</h6>
                  <p className="mil-light-soft mil-up">
                    <span>info@jjrenovations.ca</span> <br />
                    <span> Contact@jjrenovations.ca</span>
                    <br />
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 col-lg-6 ">
              <div className="mil-vert-between">
                <div className="mil-mb-30">
                  <ul className="mil-social-icons mil-up">
                    <li>
                      <Link
                        to="#"
                        className="d-flex align-items-center justify-content-center"
                      >
                        <i className="bi bi-twitter"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="d-flex align-items-center justify-content-center" target="_blank"
                      >
                        <i className="bi bi-facebook"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="d-flex align-items-center justify-content-center" target="_blank"
                      >
                        <i className="bi bi-instagram"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="d-flex align-items-center justify-content-center" target="_blank"
                      >
                        <i className="bi bi-linkedin"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="https://wa.me/918770353366?text=Hi JJ Renovation,%0A%0AI am interested in your projects and would love to know more details. Please share more information about your services, pricing, and availability. Looking forward to your response!%0A%0AThank you."
                        className="d-flex align-items-center justify-content-center" target="_blank"
                      >
                        <i className="bi bi-whatsapp"></i>
                      </Link>
                    </li>
                  </ul>
                </div>

                <p className="mil-light-soft mil-up">
                  © Copyright 2025 - Divine Steels Limited All Rights Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;
