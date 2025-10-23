// CallButton.jsx
import React, { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const CallButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-all duration-300"
        title="Call Now"
      >
        {open ? <IoClose size={20} /> : <FaPhoneAlt size={20} />}
      </button>

      {/* Phone Options */}
      {open && (
        <div className="mt-2 bg-white rounded-lg shadow-xl text-sm text-gray-800 p-4 w-52">
          <p className="mb-2 font-semibold text-gray-700">Call Us:</p>
          <a
            href="tel:+919876543210"
            className="block py-1 hover:text-green-600"
          >
            📞 +91 6369541691
          </a>
          <a
            href="tel:+911234567890"
            className="block py-1 hover:text-green-600"
          >
            📞 +91 9042387256
          </a>
        </div>
      )}
    </div>
  );
};

export default CallButton;