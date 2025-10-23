import React from "react";
import logo from "../assets/Images/logo.png"
const Footer = () => {
  return (
    <footer className="bg-[#f8f6f1] text-black px-6 py-12 text-base font-[poppins]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        {/* Logo & tagline */}
        <div>
          <img
            src={logo} // Replace with your actual logo path
            alt="Mayukh Facility Logo"
            className="w-123 mb-4"
          />
        </div>

        {/* Services list */}
        <div className="space-y-2 text-lg">
          {[
            "Housekeeping Services",
            "Home Cleaning Services",
            "Commercial Cleaning Services",
            "Hospital Facility Services",
            "Building Maintenance",
            "Pantry Boy Services",
            "Support Services",
            "Pest Control Services",
            "Horticulture Services",
            "Security Services",
          ].map((item, i) => (
            <p key={i} className="hover:underline cursor-pointer">
              {item}
            </p>
          ))}
        </div>

        {/* Contact info */}
        <div className="text-lg">
          <p><span className="font-bold">Address : </span>No 7/85 Anugraha Vruksha villa, Ambedkar street,
Malayambakkam, Near outer ring road Poonamallee
CHENNAI, TAMIL NADU 600123
India</p>
             <p><span className="font-bold">Phone Number : </span> 6369541691 , 80151 26273</p>
          <a href="mailto:info@mayukh.com" className="text-blue-600 underline">
            <span className="font-bold">Email : </span> mayukhfacility@gmail.com
          </a>
        </div>

        {/* Subscription + Links */}
        <div className="text-lg">
          <p className="mb-4">
            We are in the business of yielding successful spaces, satisfied clients,
            and inspired guests. Want to know how we do it? <br />
            <strong>Subscribe below.</strong>
          </p>
          <div className="flex mb-4">
            <input
              type="email"
              placeholder="Email Address"
              className="p-2 border border-black w-full text-base"
            />
            <button className="bg-black text-white px-4 text-base">Subscribe</button>
          </div>
          <div className="space-y-2">
            <a href="#" className="underline text-blue-600 block">Apply Jobs</a>
            <a href="#" className="underline text-blue-600 block">Sitemap</a>
            <a href="#" className="underline text-blue-600 block">Privacy Policy</a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-12 border-t border-gray-300 pt-4 text-center text-sm flex justify-between flex-wrap">
        <span>Copyrights © 2024. All rights reserved by Mayukh Facility Services Pvt. Ltd</span>
        <span>Designed by Disha Medias</span>
      </div>
    </footer>
  );
};

export default Footer;
