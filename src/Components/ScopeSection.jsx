import React from "react";

const ScopeSection = () => {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-[new] text-blue-700 text-center mb-16">
          Scope of Mayukh <span className="text-blue-600"></span> Facility Services
        </h2>

        {/* Divider Line */}
        <div className="w-24 h-1 bg-blue-500 mx-auto mb-10 rounded-full"></div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {[
            "Collection of Attendance inputs and Leave details",
            "Fixation of CTC as per the laws and company policy",
            "Preparation of Appointment/Joining letter",
            "Computation and Processing of Salary and Wages",
            "Generate Salary Slip",
            "Sending Salary Sheet, Slip, and all Challans/Reports",
            "Computation of Leave, Bonus and Gratuity etc.",
            "Exit formalities and preparation of Service Certificate",
            "Security, Reactivity",
            "Salary released on time without delay (Emergency time IMPS mode)",
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start bg-white shadow-md rounded-xl p-4 border border-blue-100 hover:shadow-lg transition"
            >
              <span className="w-3 h-3 bg-blue-500 rounded-full mt-2 mr-3"></span>
              <p className="text-gray-700 font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScopeSection;
