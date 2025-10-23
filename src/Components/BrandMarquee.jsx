import { motion } from "framer-motion";
import img from "../assets/Images/Picture1.png";
import imga from "../assets/Images/Picture2.png";
import imgb from "../assets/Images/Picture3.png";

const brands = [
  { type: "img", src: img },
  { type: "text", label: "Amara Ananta" },
  { type: "img", src: imga },
  { type: "text", label: "High Prosperity" },
  { type: "img", src: imgb },
  // { type: "text", label: "Care" },
];

const BrandMarquee = () => {
  return (
    <div className="overflow-hidden py-6 bg-white">
      <motion.div
        className="flex gap-12 w-max items-center"
        animate={{ x: ["0%", "-50%"] }} // only half since we duplicate
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
      >
        {/* duplicate list for seamless infinite scroll */}
        {[...brands, ...brands].map((item, index) =>
          item.type === "img" ? (
            <img
              key={index}
              src={item.src}
              alt={`brand-${index}`}
              className="h-12 object-contain opacity-70 hover:opacity-100 transition duration-300"
            />
          ) : (
            <span
              key={index}
              className="text-xl font-semibold text-gray-700 whitespace-nowrap"
            >
              {item.label}
            </span>
          )
        )}
      </motion.div>
    </div>
  );
};

export default BrandMarquee;
