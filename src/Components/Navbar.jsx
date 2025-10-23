import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link as ScrollLink } from "react-scroll"; // 👈 important change
import Logo from "../assets/Images/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Home", "About", "Services", "Gallery", "Contact"];

  return (
    <nav className="sticky font-[poppins] top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-xl font-bold text-pink-600"
          
        >
          <img src={Logo} className="w-50" alt="Logo" />
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 text-md">
         {navLinks.map((link, index) => (
  <motion.li key={index} className="relative group cursor-pointer">
    <ScrollLink
      to={link.toLowerCase()}
      smooth={true}
      duration={500}
      spy={true}
      offset={-80}
      activeClass="text-pink-600 font-semibold" // 👈 this adds class when section is active
      className="text-gray-700 transition-colors duration-300 "
    >
      {link}
      <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-pink-600 transition-all duration-300 group-hover:w-full"></span>
    </ScrollLink>
  </motion.li>
))}

        </ul>

        {/* Hamburger Icon */}
        <div className="md:hidden z-50" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`space-y-1 cursor-pointer`}>
            <span className="block h-1 w-6 bg-pink-600"></span>
            <span className="block h-1 w-6 bg-pink-600"></span>
            <span className="block h-1 w-6 bg-pink-600"></span>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="md:hidden fixed top-0 right-0 w-3/4 h-full bg-white shadow-lg px-6 pt-20 flex flex-col gap-6 text-lg font-medium"
          >
            {navLinks.map((link, index) => (
              <motion.li
                key={index}
                onClick={() => setMenuOpen(false)}
                whileTap={{ scale: 0.95 }}
                className="text-pink-600 border-b border-gray-200 pb-2"
              >
                <ScrollLink
                  to={link.toLowerCase()}
                  smooth={true}
                  duration={500}
                  offset={-80}
                >
                  {link}
                </ScrollLink>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
