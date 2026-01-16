import React, { useEffect } from 'react'
import "../Style/AboutUs.css"
import AOS from "aos";
import "aos/dist/aos.css";

const AboutUs = () => {
   useEffect(() => {
  AOS.init({
    duration: 2000, // animation 1 second
    once: true,     // run one time only
  });
}, []);

  return (
    <div className="container-fluid p-3 shadow-lg" style={{ backgroundColor: "yellowgreen" }}>
      <div className="container">
        <div className="row align-items-center">

          {/* Text Section */}
          <div className="col-12 col-md-6 py-4 py-md-5" data-aos="fade-up-right">
            <h3 className="text-center text-danger mb-4">ABOUT US</h3>

            <p className="fs-5 fs-md-5 text-center text-md-start" id='Moul' style={{color:"rebeccapurple"}}>
              <span className="text-white fw-bold">រសជាតិស្រទន់៖ </span>
              នៅពេលផ្សំជាមួយទឹកដោះគោ ឬក្រែម វាបង្កើតបានជារសជាតិឈ្ងុយឆ្ងាញ់ និងរលោងក្នុងមាត់។
              <br /><br />
              នៅពេលគ្រាប់កាហ្វេត្រូវបានលីង និងកិនថ្មីៗ វាភាយក្លិនក្រអូបប្រហើរ
              ដែលអាចមានក្លិនដូចជាសូកូឡា គ្រាប់ធញ្ញជាតិ ឬក្លិនផ្កាស្មៅ។
              <br /><br />
              Espresso មានស្រទាប់ពពុះពណ៌មាស (Crema) ខណៈ Latte ឬ Cappuccino
              ត្រូវបានតុបតែងដោយ Latte Art យ៉ាងស្រស់ស្អាត។
            </p>

            <div className="text-center text-md-start">
              <a
                href="https://en.wikipedia.org/wiki/Caff%C3%A8_americano"
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark mt-3"
              >
                Read More
              </a>
            </div>
          </div>

          <div className="col-12 col-md-6 mb-3 mb-md-0" data-aos="fade-down-right">
            <img
              src="https://i.pinimg.com/736x/0d/d2/a0/0dd2a0c189de8f4b654e02451813bb41.jpg"
              className="img-fluid rounded-5"
              alt="Coffee"
              style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
            />
          </div>

        </div>
      </div>
    </div>
  )
}
export default AboutUs
