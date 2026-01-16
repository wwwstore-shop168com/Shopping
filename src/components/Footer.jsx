import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
const Footer = () => {
   useEffect(() => {
        AOS.init({
          duration: 2000, // animation 1 second
          once: true,     // run one time only
        });
      }, []);
  return (
    <footer className="container-fluid bg-dark text-light py-5 "  data-aos="fade-down">
      <div className="container">
        <div className="row">

          {/* LOGO / ABOUT */}
          <div className="col-lg-4 col-sm-6 col-12 mb-4">
            <h2 className="fw-light mb-3  fw-bold">Description</h2>
            <p className="text-light fs-4 fw-bold">
              We are a young company always looking for new and creative ideas
              to help you with our products in your everyday work.
            </p>
            <a href="#" className="text-decoration-underline fs-4">
              Our Team
            </a>
          </div>

          {/* CONTACT */}
          <div className="col-lg-4 col-sm-6 col-12 mb-4">
            <h5 className="mb-4 fw-bold">Contact</h5>
 
            <p className="mb-3">
              <i className="bi bi-geo-alt me-2"></i>
               Russian Federation Blvd (110), Phnom Penh 120404
            </p>

            <p className="mb-3">
              <i className="bi bi-telephone me-2"></i>
              Phone: (+855) 71 61 49 617
            </p>

            <p className="mb-3">
              <i className="bi bi-envelope me-2"></i>
               <a href="https://t.me/PENHHORT">
                horthornit.rupp.edu.kh@gmail.com
               </a>
            </p>

            <p className="bg-dark">
              <i className="bi bi-skype me-2"></i>
              Skype: HortHornskype
            </p>
          </div>

          {/* SOCIAL */}
          <div className="col-lg-4 col-sm-12 col-12">
            <h5 className="mb-4 fw-bold">Follow us</h5>

            <div className="d-flex gap-3 fs-5 text-light">
              <i className=" fs-4 bi bi-facebook" style={{color:" #1877F2"}}></i>
              <i className=" fs-4 bi bi-twitter" style={{color:"#1DA1F2"}}></i>
              <i className=" fs-4 bi bi-google" style={{color:"red"}}></i>
              <i className=" fs-4 bi bi-instagram" style={{background:"radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}></i>
              <i className=" fs-4 bi bi-pinterest" style={{color:"red"}}></i>
            </div>
            <h5 className="mt-5">Create BY HORT_HORN</h5>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
