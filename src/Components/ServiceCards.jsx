import React from "react";
import {
  Briefcase,
  Users,
  Calculator,
  FileCheck,
  Settings,
  Handshake,
} from "lucide-react";

const processes = [
  {
    title: "Sales, Marketing & Contracting",
    icon: <Handshake className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Recruitment (Demand, Sourcing, Offer, Onboarding)",
    icon: <Users className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Operations / Resource Management",
    icon: <Settings className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Payroll & Billing",
    icon: <Calculator className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Compliance",
    icon: <FileCheck className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Employee Self-Service (Internal)",
    icon: <Briefcase className="w-10 h-10 text-blue-600" />,
  },
];

const BusinessProcess = () => {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[new] text-blue-700 text-center mb-5">
          BUSINESS <span className="text-blue-500">PROCESS</span><br />
        <span className=" text-gray-600 text-lg max-w-3xl mx-auto font-[poppins]">We ensure quality service through planning, execution, and improvement.</span>
        </h2>


        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {processes.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-blue-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              {/* Icon */}
              <div className="bg-white p-4 rounded-full shadow-md mb-4">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-gray-800 font-semibold text-lg text-center">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessProcess;
