import React from "react";
import { Link } from "react-router-dom"; // Ensure you are using React Router for Link

const Footer = () => {
  return (
    <footer
      id="footer"
      className="footer pt-5 "
      style={{ backgroundColor: "#FCEDF0 !important" }}
    >
      <div className="footer-content position-relative">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-12 col-md-2 col-lg-2">
              <div className="footer-info">
                <Link to="/" className="logo d-flex align-items-center">
                  <img
                    src="assets/img/divine/logo.png"
                    alt=""
                    srcset=""
                    className="w-75"
                  />
                </Link>
              </div>
            </div>

            <div className="col-12  col-md-2 col-lg-2 footer-links mt-5 mt-lg-0">
              <h4 className="text-dark">Useful Links</h4>
              <ul className="d-fle flex-wrap justify-content-between col-12">
                <li style={{ padding: "8px 0px" }}>
                  <a className="text-dark" href="/#home">
                    Home
                  </a>
                </li>
                <li>
                  <a className="text-dark" href="/#about">
                    About us
                  </a>
                </li>
                <li>
                  <a className="text-dark" href="/#projects">
                    Projects
                  </a>
                </li>
                <li>
                  <a className="text-dark" href="/#contact">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-12  col-md-3 col-lg-4 footer-links mt-5 mt-lg-0">
              <h4 className="text-dark">Registered Office Address</h4>
              <p>
                Region Dar Es Salaam, District Ilala, Ward Ilala, Postal code
                12101, Street Ohio, Road Garden Avenue, Plot number 20 & 21,
                Block number D-Wing, House number 10th Floor, Garden Avenue
                Tower.
              </p>
              <span>
                <i className="bi bi-envelope text-orange "></i> :
                info@divinegrouptz.com
              </span>
              <br />
              <span>
                <i className="bi bi-telephone text-orange"></i> : 9752411077
              </span>
            </div>

            <div className="col-12 col-md-3 col-lg-2 footer-links">
            

              {/* <i className="bi bi-telephone text-orange"></i> */}
              {/* <h3 className="text-orange">Call Us</h3> */}
              <small className="d-block fw-bold mt-2">
                <img
                  style={{ width: "25px" }}
                  className="mx-2"
                  src="https://navdurgagroup.in/images/Indian.png"
                  alt=""
                />{" "}
                +(91) 9752411077
              </small>
              <small className="d-block fw-bold mt-3">
                <img
                  style={{ width: "25px" }}
                  className="mx-2"
                  src="https://navdurgagroup.in/images/tanzania.png"
                  alt=""
                />{" "}
                +(255) 748445766
              </small>
            </div>
            <div className="col-12  col-md-2 col-lg-2 footer-links mt-5 mt-lg-0">
              <h4 className="text-dark">Website links </h4>
              <div className="d-flex gap-2">
                <Link
                  to="https://navdurgagroup.in"
                  target="_blank"
                  className="bg-primary-subtle rounded-2"
                >
                  <img
                    src="/assets/img/divine/nd-logo.png"
                    width={100}
                    alt=""
                    srcset=""
                  />
                </Link>
                <Link 
                  to="https://shrishtiitmt.com"
                  target="_blank"
                  className="bg-secondary rounded-2"
                >
                  <img
                    src="https://shrishtiitmt.com/img/footer-logo.png"
                    width={80}
                    alt=""
                    srcset=""
                  />
                </Link>
              </div>
            </div>

            {/* <div className="col-lg-2 col-md-3 col-lg-2 footer-links">
              <h4 className="text-orange">Social links </h4>
              <div className="social-links d-flex mt-3">
                <Link
                  to="#"
                  className="d-flex align-items-center justify-content-center"
                >
                  <i className="bi bi-twitter"></i>
                </Link>
                <Link
                  to="#"
                  className="d-flex align-items-center justify-content-center"
                >
                  <i className="bi bi-facebook"></i>
                </Link>
                <Link
                  to="#"
                  className="d-flex align-items-center justify-content-center"
                >
                  <i className="bi bi-instagram"></i>
                </Link>
                <Link
                  to="#"
                  className="d-flex align-items-center justify-content-center"
                >
                  <i className="bi bi-linkedin"></i>
                </Link>
              </div>
            </div> */}

            {/* <div className='d-flex flex-column col-12 col-md-6 col-lg-2'>
                            <p className='fw-bold text-orange'>Address</p>
                            <p className='text-white'>
                                17 Worthington Ave Suite 155 8, Brampton, ON L7A 2Y7,<br className='d-none d-lg-block' /> Canada
                            </p>
                        </div> */}

            {/* <div className="col-12  col-md-6 col-lg-2 footer-links text-white">
                            <h4 className='text-orange'>Contact Us</h4>

                            <strong>Phone:</strong> (437) 238-9117<br /> <br />
                            <strong>Email:</strong> <br />
                            <span>info@jjrenovations.ca</span>  <br />
                            <span> Contact@jjrenovations.ca</span><br />
                        </div> */}
          </div>
        </div>
      </div>

      <div className="footer-legal text-center position-relative">
        <div className="container">
          <div className="copyright text-dark">
            &copy; Copyright{" "}
            <strong>
              <span>Divine Steels Limited</span>
            </strong>
            . All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
