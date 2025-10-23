import { motion } from "framer-motion";
import bg1 from "../assets/Images/man-cleaning-window.jpg";
import bg2 from "../assets/Images/person-taking-care-office-cleaning.jpg";
import bg3 from "../assets/Images/medium-shot-woman-cleaning-home.jpg";
import bg4 from "../assets/Images/attractive-young-woman-washes-windows.jpg";

const Services = () => {
  return (
    <section className="relative w-full py-16 px-4 md:px-8 font-[poppins] overflow-hidden" id="services">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-[conic-gradient(at_bottom_right,_var(--tw-gradient-stops))] from-[#f3f8ff] via-[#deecff] to-[#c6cfff] z-0" />

      {/* Main Content */}
      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="text-4xl md:text-5xl font-[new] text-blue-700 text-center mb-16"
        >
          Our <span className="text-blue-500">Services</span> <br />
          <span className=" text-gray-600 text-lg max-w-3xl mx-auto font-[poppins]">From Homes to Offices, We Keep It Spotless</span>

        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Block */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 1.2 }}
            className="group relative overflow-hidden rounded-xl min-h-[600px] bg-cover bg-center text-white"
            style={{ backgroundImage: `url(${bg1})` }}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-500" />
            <div className="relative z-10 p-8 flex flex-col justify-end h-full">
              <p className="text-sm text-yellow-300 font-bold uppercase">
                Need professional cleaning?
              </p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="text-3xl font-bold leading-tight"
              >
                Cleaning comedians <br /> making your home smile
              </motion.h2>
              <p className="mt-4 text-sm text-white/90">
                Hire us! We are a professional cleaning company offering
                services.
              </p>
              <button className="mt-6 w-max px-5 py-2 bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-300 transition">
                Our Services →
              </button>
            </div>
          </motion.div>

          {/* Middle Column */}
          <div className="flex flex-col gap-6">
            {/* Top Box */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 1.2 }}
              className="group relative overflow-hidden rounded-xl min-h-[310px] bg-cover bg-center text-white"
              style={{ backgroundImage: `url(${bg2})` }}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-500" />
              <div className="relative z-10 p-6 flex items-center justify-center text-center">
                <motion.h2
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2 }}
                  className="text-xl md:text-2xl font-bold"
                >
                  Welcome to Mayukh Facility Services, <br />
                  Chennai's Best Facility Management Services
                </motion.h2>
              </div>
            </motion.div>

            {/* Bottom Box */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 1.2 }}
              className="group relative overflow-hidden rounded-xl min-h-[270px] bg-cover bg-center text-white"
              style={{ backgroundImage: `url(${bg3})` }}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-500" />
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="relative z-10 p-6 text-center"
              >
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Welcome to Mayukh Facility Services
                </h2>
                <p className="text-sm">
                  We are happy to serve all of your facility management needs.
                </p>
                <button className="mt-4 px-4 py-2 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition">
                  Read More
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Block */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 1.2 }}
            className="group relative overflow-hidden rounded-xl min-h-[400px] bg-cover bg-center text-white"
            style={{ backgroundImage: `url(${bg4})` }}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-500" />
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              className="relative z-10 p-8"
            >
              <h2 className="text-2xl md:text-3xl font-extrabold mb-6 text-center">
                Our Premium <br /> Services
              </h2>
              <ul className="space-y-2 text-base font-medium text-white">
                <li>Housekeeping Services</li>
                <li>Home Cleaning Services</li>
                <li>Commercial Cleaning Services</li>
                <li>Hospital Facility Services</li>
                <li>Building Maintenance</li>
                <li>Pantry Boy Services</li>
                <li>Support Services</li>
                <li>Pest Control Services</li>
                <li>Engineering Services</li>
                <li>Horticulture Services</li>
                <li>Security Services</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
