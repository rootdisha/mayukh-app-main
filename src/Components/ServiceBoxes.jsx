import { motion } from "framer-motion";
import { FaBroom, FaHome, FaBuilding, FaHospital } from "react-icons/fa";

const services = [
  {
    title: "Housekeeping Services",
    icon: <FaBroom className="text-4xl text-blue-600" />,
  },
  {
    title: "Home Cleaning Services",
    icon: <FaHome className="text-4xl text-blue-600" />,
  },
  {
    title: "Commercial Cleaning Services",
    icon: <FaBuilding className="text-4xl text-blue-600" />,
  },
  {
    title: "Hospital Facility Services",
    icon: <FaHospital className="text-4xl text-blue-600" />,
  },
];

export default function ServiceBoxes() {
  return (
    <div className="max-w-7xl mx-auto p-6 font-[poppins]">
      {/* Service Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-blue-50 border border-blue-200 text-blue-900 p-6 rounded-xl shadow-lg text-center cursor-pointer hover:shadow-xl hover:bg-blue-100 transition"
          >
            <div className="flex flex-col items-center gap-4">
              {service.icon}
              <h3 className="text-lg ">{service.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Single Know More Button */}
      {/* <div className="text-center mt-8">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg font-medium transition">
          Know More →
        </button>
      </div> */}
    </div>
  );
}
