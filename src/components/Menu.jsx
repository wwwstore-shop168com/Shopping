import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import logo from  "../assets/e621ac5a462f9823ce9f9e7b178074cf.jpg"
import "../Style/Navar.css"
import Card from '../Addtocard/Card'
import { CardContext } from '../Addtocard/CardContext'
const Menu = () => {
  const {card,setSearch} = useContext(CardContext)
   
  return (
     <div className='position-sticky top-0 ' style={{zIndex:999}}>
 <nav className="navbar navbar-expand-lg shadow-lg" style={{ backgroundColor: "white"}} >
        <div className="container">
          {/* Logo */}
          <Link to="/" className="navbar-brand text-light fs-1 fw-bold">
            <img src={logo} alt="aa" style={{ width: "130px", height: "90px", borderRadius: "5px" }} />
          </Link>

          {/* Mobile button */}
          <button
            type="button"
            className="btn text-light fs-1 d-lg-none "
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasScrolling"
            >
            <i className="bi bi-list text-dark"></i>
          </button>

          {/* Menu items */}
  <div className="collapse navbar-collapse justify-content-end">
    
       <input type="text" name="" id="" placeholder='Search of Product...............' className='rounded-2 w-50 border-4' style={{outline:"none"}}   onChange={(e) => setSearch(e.target.value)}/>
            <ul className="navbar-nav gap-3 align-items-center">
              <li><Link className="nav-link fw-bold text-dark fs-3 " to="/home">Home</Link></li>
              <li><Link className="nav-link fw-bold text-dark fs-3 " to="/about">AboutUs</Link></li>
              <li><Link className="nav-link fw-bold text-dark fs-3 " to="/food">Products</Link></li>
              <li><Link className="nav-link fw-bold text-dark fs-3 " to="/contact">Contact</Link></li>
            </ul>
          {/* <i className="bi bi-cart-check-fill fs-4 ms-3" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample" style={{color:"white"}}></i>  */}
      <i
      className="bi bi-cart-check-fill fs-3 ms-3 position-relative"
      data-bs-toggle="offcanvas"
      data-bs-target="#offcanvasExample"
      aria-controls="offcanvasExample"
      style={{color:"black"}}>

        {/* លេខលេី​ icon Cart */}
            {card.length > 0 && (
         <span
          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {card.length}
        </span>
      )}

      </i>
   </div>
        </div>
</nav>
     {/* offcavase of cart */}
<div className="offcanvas offcanvas-end" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
  <div className="offcanvas-header">
    <h5 className="offcanvas-title text-danger" id="offcanvasExampleLabel"><i className="bi bi-cart-check-fill"></i>Cart</h5>
    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div className="offcanvas-body">
    <div className='bg-light p-2 rounded'>
         <Card/>
     </div>    
  </div>
</div>
    {/* offcanvas of Menu */}
    <div className="offcanvas offcanvas-start w-75 bg-primary" data-bs-scroll="true" id="offcanvasScrolling">
     <div className="offcanvas-header border-bottom">
    <h1 className="offcanvas-title fw-bold">Menu</h1>
    <button type="button" className="btn-close bg-light" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
   <div className="offcanvas-body">
    <ul className="navbar-nav gap-4">
              <li><Link className="nav-link fw-bold text-light fs-3" to="/home">Home</Link></li>
              <li><Link className="nav-link fw-bold text-light fs-3" to="/about">About</Link></li>
              <li><Link className="nav-link fw-bold text-light fs-3" to="/food">Products</Link></li>
              <li><Link className="nav-link fw-bold text-light fs-3" to="/contact">Contact</Link></li>
              <input type="text" name="" id="" placeholder='Search of Product...............'  onChange={(e) => setSearch(e.target.value)} className='rounded-2 w-75 border-4' style={{outline:"none"}}/>
              <i className="bi bi-cart-check-fill fs-3 ms-3 position-relative" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample" style={{color:"white"}}>
                      {/* លេខលេី​ icon Cart */}
              {card.length > 0 && (
                <span
                 className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                 {card.length}
                </span>
                )}
                 
              </i> 
    </ul>
  </div>
</div>
     </div>
  )
}
export default Menu