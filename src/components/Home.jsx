import React from 'react'
import Caresal from './Caresal'
import AboutUs from './AboutUs'
import Subpage from './Subpage'
import Food from './Food'
import Contact from './Contact'

const Home = () => {
  return (
    <div>
        <Caresal/>
        <AboutUs/>  
        <Subpage/> 
        <Food/>
        <Contact/>
    </div>
  )
}

export default Home