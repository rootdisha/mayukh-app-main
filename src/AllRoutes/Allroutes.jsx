import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "../Pages/Home"
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer"
import AboutUs from '../Components/AboutHighlight'
const Allroutes = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/AboutUs' element={<AboutUs />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default Allroutes