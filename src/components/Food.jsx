import React, { useContext, useEffect } from 'react'
import { Mydata } from '../data'
import { Link } from 'react-router-dom'
import "../Style/Subpage.css"
import AOS from "aos";
import "aos/dist/aos.css";
import { CardContext } from '../Addtocard/CardContext';
const Food = () => {
    useEffect(() => {
         AOS.init({
           duration: 2000, // animation 1 second
           once: true,     // run one time only
         });
       }, []);
 const { search } = useContext(CardContext);
    // for Search Algorithms 
  const filteredData = Mydata.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  
  return (
    <div className="container-fluid py-4" style={{backgroundColor:"navajowhite"}}>
      <div className="container">
        <div className="row g-3">
          {
          filteredData.length > 0 ?(
          filteredData.map((item) => (
            <div 
              className="col-12 col-sm-6 col-md-6 col-lg-3" 
              key={item.id}
              >
              <div className="card h-100 " data-aos="zoom-in-up">
                <img
                  src={item.img}
                  alt={item.name}
                  className="card-img-top img-fluid p-3"
                  style={{ height: "180px", objectFit: "cover",borderRadius:"100%"}}
                />
                <div className="card-body text-center">
                  <h6 className="card-title fw-bolder">{item.name}</h6>
                  <p className="card-text text-success"><del className='text-danger me-2'>Discount:20%</del>{item.price}</p>
                  <li style={{listStyleType:"none"}}>
                    <Link className="btn btn-success py-2" to = {`/view/${item.id}`}>{item.buttonDetail}</Link>
                   </li>
                </div>
              </div>
            </div>
          ))
        ):(
         <h4 className="text-center text-danger">
              No products found
            </h4>
        )
          }
        </div>
      </div>
    </div>
  )
}
export default Food
