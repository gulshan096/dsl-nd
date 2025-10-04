import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "glightbox/dist/css/glightbox.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "jquery/dist/jquery.js";
import "bootstrap/dist/js/bootstrap.min.js";
import "glightbox/dist/js/glightbox.min.js";
import GLightbox from "glightbox";
import Isotope from 'isotope-layout';
import Swiper from "swiper";
import "swiper/css";

import AOS from "aos";
import "aos/dist/aos.css";

function aos_init() {
  AOS.init({
    duration: 800,
    easing: 'slide',
    once: true,
    mirror: false
  });
}

const RootComponent = () => {
  useEffect(() => {
    // lightbox
    const lightbox = GLightbox({
      selector: ".glightbox",
    });

    // swiper 1

    const swiper = new Swiper(".slides-1", {
      speed: 600,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      slidesPerView: "auto",
      pagination: {
        el: ".swiper-pagination",
        type: "bullets",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    // swiper 2

    const swiper2 = new Swiper(".slides-2", {
      speed: 600,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      slidesPerView: "auto",
      pagination: {
        el: ".swiper-pagination",
        type: "bullets",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    // pureCounter

    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/npm/purecounterjs@1.0.0/dist/purecounter_vanilla.js";
    script.async = true;
    script.onload = () => {
      new window.PureCounter();
    };
    document.body.appendChild(script);

    // AOS

    const aosScript = document.createElement("script");
    aosScript.src = "https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js";
    aosScript.async = true;
    aosScript.onload = () => {
      const aos_init = () => {
        AOS.init({
          duration: 800,
          easing: "slide",
          once: true,
          mirror: false,
        });
      };

      window.addEventListener("load", () => {
        aos_init();
      });
    };
    document.body.appendChild(aosScript);

    
  /**
   * Mobile nav toggle
   */

  const mobileNavShow = document.querySelector(".mobile-nav-show");
  const mobileNavHide = document.querySelector(".mobile-nav-hide");

  document.querySelectorAll(".mobile-nav-toggle").forEach((el) => {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      mobileNavToogle();
    });
  });

  function mobileNavToogle() {
    document.querySelector("body").classList.toggle("mobile-nav-active");
    mobileNavShow?.classList.toggle("d-none");
    mobileNavHide?.classList.toggle("d-none");
  }

    
    // toggle portfolio

    let portfolionIsotope = document.querySelector('.portfolio-isotope');

    if (portfolionIsotope) {
  
      let portfolioFilter = portfolionIsotope.getAttribute('data-portfolio-filter') ? portfolionIsotope.getAttribute('data-portfolio-filter') : '*';
      let portfolioLayout = portfolionIsotope.getAttribute('data-portfolio-layout') ? portfolionIsotope.getAttribute('data-portfolio-layout') : 'masonry';
      let portfolioSort = portfolionIsotope.getAttribute('data-portfolio-sort') ? portfolionIsotope.getAttribute('data-portfolio-sort') : 'original-order';
  
      window.addEventListener('load', () => {
        let portfolioIsotope = new Isotope(document.querySelector('.portfolio-container'), {
          itemSelector: '.portfolio-item',
          layoutMode: portfolioLayout,
          filter: portfolioFilter,
          sortBy: portfolioSort
        });
  
        let menuFilters = document.querySelectorAll('.portfolio-isotope .portfolio-flters li');
        menuFilters.forEach(function(el) {
          el.addEventListener('click', function() {
            document.querySelector('.portfolio-isotope .portfolio-flters .filter-active').classList.remove('filter-active');
            this.classList.add('filter-active');
            portfolioIsotope.arrange({
              filter: this.getAttribute('data-filter')
            });
            if (typeof aos_init === 'function') {
              aos_init();
            }
          }, false);
        });
  
      });
  
    }

    return () => {
      document.body.removeChild(script);
      document.body.removeChild(aosScript);

      lightbox.destroy();
      swiper.destroy();
      swiper2.destroy();
    };


    
 
  }, []);

  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RootComponent />);
