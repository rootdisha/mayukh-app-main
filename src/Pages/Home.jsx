import React from 'react'
import Header from '../HomeComponents/Header'
import Services from '../Components/Service'
import AboutHighlight from '../Components/AboutHighlight'
import ServiceCards from '../Components/ServiceCards'
import FaqSection from '../Components/FaqSection'
import BrandMarquee from '../Components/BrandMarquee'
import CallButton from '../Components/CallButton'
import About from '../Components/About'
import ServiceBoxes from '../Components/ServiceBoxes'
import ScopeSection from '../Components/ScopeSection'

const Home = () => {
  return (
    <div className='text-[poppins]'>

      <Header />
      <ServiceBoxes />
      {/* <AboutSection />   */}
      <About/>
      <Services />
      <ServiceCards />
      <ScopeSection />
      <BrandMarquee />
      <FaqSection />
      <CallButton />
    </div>
  )
}

export default Home