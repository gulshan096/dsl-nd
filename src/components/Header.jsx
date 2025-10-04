import React, {  useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  // const toggleNav = () => setIsNavOpen((prev) => !prev);

  return (
    <header id="header" className="header d-flex align-items-center fixed-top bg-header">
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        
        <Link to="/" className="logo d-flex align-items-center">
          <img src="/assets/img/divine/log.png" alt="" srcset="" />
        </Link>

        {/* Navigation */}
        <nav id="navmenu" className={`navmenu  ${isNavOpen ? "open" : ""}`}>
          <ul>
            <li>
              <Link to="/" className={isActive("/") ? "active" : ""} onClick={() => setIsNavOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={isActive("/about") ? "active" : ""} onClick={() => setIsNavOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className={isActive("/services") ? "active" : ""} onClick={() => setIsNavOpen(false)}>
                Services
              </Link>
            </li>
            <li>
              <Link to="/projects" className={isActive("/projects") ? "active" : ""} onClick={() => setIsNavOpen(false)}>
                Projects
              </Link>
            </li>
             <li>
              <Link to="/career" className={isActive("/career") ? "active" : ""} onClick={() => setIsNavOpen(false)}>
                Career
              </Link>
            </li>
            <li>
              <Link to="/contact" className={isActive("/contact") ? "active" : ""} onClick={() => setIsNavOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
