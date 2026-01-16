import React, { useEffect } from 'react';
import "../Style/Subpage.css"
import AOS from "aos";
import "aos/dist/aos.css";
const Subpage = () => {
 useEffect(() => {
      AOS.init({
        duration: 2000, // animation 1 second
        once: true,     // run one time only
      });
    }, []);
  return (
 <div className="container-fluid py-5 mt-1">
      <div className="container text-center">
        <h3 className="mb-5 fw-bold">Why Choose Us?</h3>  
 <div className="row gx-4 gy-4">
  {/* Card 1 */}
  <div className="col-md-4" data-aos="flip-left">
    <div className="shadow-lg scal bg-white p-4 h-100 rounded-4">
      <i className="bi bi-cup-hot-fill mb-3"
        style={{ fontSize: "40px", color: "#8b6b3d" }}
      ></i>
      <h5 className="fw-semibold">High-quality ingredients</h5>
      <p className="text-muted mt-2">
        Coffee beans is more than coffee, it's a space where coffee
        gather to enjoy delicious coffee and a warm welcoming atmosphere.
      </p>
    </div>
  </div>

  {/* Card 2 */}
  <div className="col-md-4" data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500">
    <div className="shadow-lg scal bg-white p-4 h-100 rounded-4">
      <i className="bi bi-people-fill mb-3"
        style={{ fontSize: "40px", color: "#8b6b3d" }}
      ></i>
      <h5 className="fw-semibold">Professional baristas</h5>
      <p className="text-muted mt-2">
        Creating memorable coffee experience, that leave a mark on visitors hearts.
      </p>
    </div>
  </div>

  {/* Card 3 */}
  <div className="col-md-4" data-aos="flip-right">
    <div className="shadow-lg scal bg-white p-4 h-100 rounded-4">
      <i className="bi bi-heart-fill mb-3"
        style={{ fontSize: "40px", color: "#8b6b3d" }}
      ></i>
      <h5 className="fw-semibold">Friendly atmosphere</h5>
      <p className="text-muted mt-2">
        Creating memorable coffee experiences that leave our visitors' hearts warm.
      </p>
    </div>
  </div>
</div>
      </div>
    </div>
  );
};

export default Subpage;
