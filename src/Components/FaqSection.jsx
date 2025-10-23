import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import faqImg from "../assets/Images/young-woman-with-sponge-spray-house-cleaning-service-concept.png"; // Update path

const faqs = [
  {
    question: "What do you mean by Facility Management?",
    answer:
      "Facilities management can be defined as the tools and services that support the functionality, safety, and sustainability of buildings, grounds, infrastructure, and real estate.",
  },
  {
    question: "How does facility management work?",
    answer:
      "In general, facilities managers are responsible for the maintenance and upkeep of an organization’s buildings, ensuring that they meet legal requirements and health and safety standards.",
  },
  {
    question: "What is the role of facility management?",
    answer:
      "Facility managers are responsible for ensuring that the buildings as well as services within those buildings meet each and every need of every individual who works there.",
  },
  {
    question: "Can I save money after hiring Facility Management Company services?",
    answer:
      "Depending on the processes used, there will be some cost reductions in management.",
  },
];

const FaqSection = () => {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="w-full py-16 px-4 md:px-12 font-[poppins] bg-gradient-to-t from-[#f3f8ff] via-[#deecff] to-[#c6cfff]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Column */}
        <div>
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6">
            Frequently Asked <br /> Questions
          </h2>

          {/* Search bar */}
          <div className="relative w-full mb-8">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search question here"
              className="w-full px-12 py-3 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <FaSearch className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => (
              <div key={idx} className="border-b pb-4">
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="text-left w-full"
                >
                  <h3 className="text-base font-semibold text-gray-800 flex justify-between items-center">
                    {faq.question}
                    <span className="text-xl font-bold text-gray-400">
                      {openIndex === idx ? "−" : "+"}
                    </span>
                  </h3>
                </button>
                {openIndex === idx && (
                  <p className="mt-2 text-sm text-gray-600">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="hidden md:block">
          <img src={faqImg} alt="FAQ Illustration" className="w-full  mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
