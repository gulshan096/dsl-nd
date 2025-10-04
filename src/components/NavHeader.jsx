import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const NavHeader = () => {
  const location = useLocation();
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    // Update body class based on nav state
    if (isNavOpen) {
      document.body.classList.add("mobile-nav-active");
    } else {
      document.body.classList.remove("mobile-nav-active");
    }
  }, [isNavOpen]);

  // Function to check if a link is active
  const isActive = (path) => location.hash === path;

  // Function to close navigation menu
  const closeNav = () => setIsNavOpen(false);

  // Function to toggle navigation menu
  const toggleNav = () => setIsNavOpen((prev) => !prev);

  return (
    <header
      id="header"
      className="header d-flex align-items-center fixed-top bg-header "
      data-aos="fade-down"
      data-aos-delay={200}
    >
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        {/* <a href="/#home" className="logo d-flex align-items-center" onClick={closeNav}> */}
        <img src="/assets/img/divine/logo.png" alt="Logo" width={100} />
        {/* </a> */}

        <nav id="navmenu" className={`navmenu ${isNavOpen ? "open" : ""}`}>
          <ul>
            <li>
              <a
                href="/#home"
                className={isActive("#home") ? "active" : ""}
                onClick={closeNav}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/#about"
                className={isActive("#about") ? "active" : ""}
                onClick={closeNav}
              >
                About
              </a>
            </li>
            {/* <li>
              <a href="/services" className={isActive("/services") ? "active" : ""} onClick={closeNav}>
                Services
              </a>
            </li> */}
            <li>
              <a
                href="/#projects"
                className={isActive("#projects") ? "active" : ""}
                onClick={closeNav}
              >
                Projects
              </a>
            </li>
            {/* <li>
              <a href="/career" className={isActive("/career") ? "active" : ""} onClick={closeNav}>
                Career
              </a>
            </li> */}
            <li>
              <a
                href="/#contact"
                className={isActive("#contact") ? "active" : ""}
                onClick={closeNav}
              >
                Contact
              </a>
            </li>

            {/* <li>
              <a href="/#gallery" className={isActive("#gallery") ? "active" : ""} onClick={closeNav}>
                Gallery
              </a>
            </li> */}
          </ul>
          {/* Mobile Nav Toggle Button */}
          <i
            onClick={toggleNav}
            className="mobile-nav-toggle d-xl-none bi bi-list text-dark"
          ></i>
        </nav>

        <div className=" d-flex gap-4 d-none d-xl-flex align-items-end">
          <a
            href="/#contact"
            style={{ padding: "2px" }}
            className=" d-flex align-items-center justify-content-center rounded-2"
          >
            <button type="submit" className="mil-button  mx-aut">
              Inquire now
            </button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default NavHeader;
