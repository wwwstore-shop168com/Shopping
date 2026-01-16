import React, { useContext, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Mydata } from '../data'
import { CardContext } from './CardContext'
import AOS from "aos";
import "aos/dist/aos.css";
const Detail = () => {
  useEffect(() => {
        AOS.init({
          duration: 2000, // animation 1 second
          once: true,     // run one time only
        });
      }, []);
  const { id } = useParams()
  const result = Mydata.find((p) => p.id === parseInt(id))
  const { Addtocard, toast } = useContext(CardContext)

  if (!result) {
    return (
      <div className="container text-center mt-5">
        <h3>Item not found</h3>
      </div>
    )
  }

  return (
    <div className='container-fluid' style={{backgroundColor:"yellowgreen"}}>
      <div className="container py-5 position-relative" style={{backgroundColor:"gray"}}>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg position-relative" data-aos="zoom-in-up">
                {/* message */}
              {toast && (
                <div className="position-absolute top-50 top-lg-none  p-2 bg-success text-white rounded"> 
                  Add to Cart Successful!
                </div>
              )}
              <img
                src={result.img}
                alt={result.name}
                className="card-img-top img-fluid p-2"
                style={{ height: "300px"}}
              />
              <div className="card-body">
                <h3 className="card-title">{result.name}</h3>
                <p className="card-text fs-5">{result.description}</p>
                <h5 className="text-danger">{result.price}</h5>
                <button className="btn btn-danger mt-3 w-100" onClick={()=>Addtocard(result)}>
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
   <button className='btn btn-dark  position-absolute top-0'><Link className="nav-link fw-bold text-light fs-5" to="/food">Back_Products</Link></button> 
      </div>
    </div>
  )
}

export default Detail
