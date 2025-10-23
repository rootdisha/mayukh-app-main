import React from "react";
import { Link } from "react-router-dom"; // ✅ FIXED import
import { motion } from "framer-motion";
import aboutImg from "../assets/Images/professional-cleaning-service-people-working-together-office.jpg";

const AboutUs = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-blue-50 to-white font-[poppins]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            src={aboutImg}
            alt="About Cleaning Service"
            className="w-full rounded-3xl shadow-xl"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* Right - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          {/* Heading with underline animation */}
          <motion.h2
            className="text-4xl font-bold text-gray-900 relative inline-block"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About <span className="text-blue-600">Us</span>
            <motion.span
              className="absolute -bottom-2 left-0 w-0 h-[3px] bg-blue-500"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.h2>

          <motion.p
            className="text-gray-600 leading-relaxed mt-6 mb-8 text-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We provide professional cleaning services designed to create
            spotless, fresh, and hygienic spaces for homes and businesses.
            With trained staff and eco-friendly products, we deliver reliable
            service you can trust.
          </motion.p>

          {/* Animated Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/AboutUs"
              className="px-8 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 hover:shadow-xl transition font-semibold inline-block"
            >
              Know More
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
