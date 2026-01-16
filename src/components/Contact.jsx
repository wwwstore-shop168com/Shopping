import React, { useEffect, useState } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
const Contact = () => {
  useEffect(() => {
        AOS.init({
          duration: 2000, // animation 1 second
          once: true,     // run one time only
        });
      }, []);
   const data = {
    name: '',
    gender: '',
    email: '',
    address: '',
    phone: ''
   }
  const [formData, setFormData] = useState(data)

const handleChange = (e) => {
  const { name, value } = e.target
  setFormData({
    ...formData,
    [name]: value,

  })
  
}

 const handleSubmit = (e) => {
  e.preventDefault()
  console.log(formData)
  alert("save to data")
  setFormData(data)  // reset()
}

   
  return (
    <div className='container-fluid py-5' style={{backgroundColor:"grey"}}>
      <div className='container '>
        <div className='row g-4'>
          
          {/* Form Section */}
          <div className='col-md-6 bg-dark text-white p-4 rounded' data-aos="zoom-in-down">
            <h3 className='mb-4'>ទំនាក់ទំនង</h3>
    <form onSubmit={handleSubmit}>
  {/* Name */}
  <input
    type="text"
    name="name"
    value={formData.name}
    onChange={handleChange}
    placeholder="ឈ្មោះ"
    className="form-control mb-3"
  />

  {/* Gender */}
  <select
    name="gender"
    value={formData.gender}
    onChange={handleChange}
    className="form-select mb-3"
  >
    <option value="">ជ្រើសរើសភេទ</option>
    <option value="ប្រុស">ប្រុស</option>
    <option value="ស្រី">ស្រី</option>
  </select>

  {/* Email */}
  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleChange}
    placeholder="Email"
    className="form-control mb-3"
  />

  {/* Address */}
  <textarea
    name="address"
    value={formData.address}
    onChange={handleChange}
    placeholder="អាសយដ្ឋាន"
    className="form-control mb-3"
  />

  {/* Phone */}
  <input
    type="tel"
    name="phone"
    value={formData.phone}
    onChange={handleChange}
    placeholder="លេខទូរស័ព្ទ"
    className="form-control mb-3"
  />

  <button type="submit" className="btn btn-primary w-100">
    Submit
  </button>
</form>
  </div>

{/* Google Map Section */}
          <div className='col-md-6' data-aos="fade-down">
             <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.765296562772!2d104.88816677481726!3d11.568675988632382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109519fe4077d69%3A0x20138e822e434660!2sRoyal%20University%20of%20Phnom%20Penh!5e0!3m2!1sen!2skh!4v1768003643225!5m2!1sen!2skh"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '450px' }}
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
              className='rounded'
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Contact
