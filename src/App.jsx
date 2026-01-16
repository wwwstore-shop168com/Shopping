import React from 'react'
import Menu from './components/Menu'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import Food from './components/Food'
import Contact from './components/Contact'
import Detail from './Addtocard/Detail'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
        <Menu/>       
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<AboutUs/>} />
        <Route path="/food" element={<Food/>} />
        <Route path="/contact" element={<Contact/>} />  
        <Route path="/view/:id" element={<Detail/>} />  
      </Routes>
      <Footer/>
    </div>
  )
}

export default App