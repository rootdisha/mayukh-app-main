import React from "react";
import { motion } from "framer-motion";
import cleanerImage from "../assets/Images/people-taking-care-office-cleaning.jpg"; // Replace with your image
import bgImage from "../assets/Images/2203_w039_n003_167b_p1_167.jpg"; // Replace with your image
import { GiVacuumCleaner } from "react-icons/gi";
import Element from "../assets/Images/graph.png"
import model from "../assets/Images/young-woman-with-sponge-spray-house-cleaning-service-concept.png"

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden rounded-[20px] font-[poppins]">

      {/* Background Image with Opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Left Curved Overlay */}
      <div className="absolute top-0 left-0 w-[65%] h-full bg-[#e8f1f9]/90 rounded-r-[200px] z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col md:flex-row items-center justify-between mx-auto px-6 md:px-10 py-20">
        
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 text-left"
        >
          {/* Icon and tagline */}
          <div className="mb-4 flex items-center space-x-2">
            <GiVacuumCleaner  className="text-6xl"/>
            <span className="text-sm text-gray-700 ">
              Because Clean Feels Better
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-[new] text-gray-900 leading-tight mb-6">
            Glowing Residential <br /> Commercial Cleaning
          </h1>

          {/* Description */}
          <p className="text-gray-700 text-base md:text-lg mb-8">
            Expert cleaning for homes and offices. We deliver reliable,
            spotless, and glowing results making every space fresh, clean, and
            welcoming.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full">
              Book Now
            </button>
            <button className="text-gray-800 font-semibold flex items-center hover:underline">
              About Us <span className="ml-2">→</span>
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className=" relative w-full md:w-1/2 mt-10 md:mt-0"
        >
        <div className="relative rounded-xl overflow-hidden">
  {/* Element on top */}
  <img src={Element} alt="" className="absolute -top-23 -z-10 w-500" />

  {/* Model behind */}
  <img src={model} alt="" className="z-50 w-500 rounded-b-full
" />
</div>

        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
