import { motion } from "framer-motion";

export default function AboutStaffing() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20 px-6 font-[poppins]">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-[new] text-blue-700">
          About <span className="text-blue-500">Us</span>
        </h2>
        <p className="mt-4 text-gray-600 text-lg max-w-3xl mx-auto">
          Empowering companies with agile, job-ready, and cost-effective
          workforce solutions while you focus on growth.
        </p>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Text Block */}
        <motion.div
          className="space-y-6 text-gray-700 bg-white shadow-lg rounded-2xl p-8 border border-blue-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-lg leading-relaxed">
            As recruiting and staffing industry experts, we're passionate about
            our mission to fill the greatest tech jobs with the most talented
            people. We also support the leading-edge technology that helps
            companies succeed while moving our world forward.
          </p>

          <p className="text-lg leading-relaxed">
            The modern business landscape — with stringent legislation,
            fluctuating demand, and scarce employable talent — makes a strong
            case for a contract workforce. With our{" "}
            <span className="text-blue-600 font-semibold">
              contract staffing services
            </span>
            , you gain access to an agile, specialized, and cost-effective group
            of associates.
          </p>

          <div className="bg-blue-50 p-5 rounded-xl border-l-4 border-blue-500 shadow-sm">
            <p className="text-blue-900 font-semibold">
              Mayukh Facility Services Pvt. Ltd.
            </p>
            <p className="text-gray-700">
              One of India’s fastest-growing staffing agencies — providing
              flexibility, compliance, payroll management, and complete HR
              support.
            </p>
          </div>

          {/* Know More Button */}
          <motion.a
            href="AboutUs"
            className="inline-block mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:from-blue-700 hover:to-blue-500 transition duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Know More
          </motion.a>
        </motion.div>

        {/* Right Side - Info Cards */}
        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Card 1 */}
          <div className="bg-white shadow-md rounded-2xl p-6 border border-blue-100 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              Agility & Flexibility
            </h3>
            <p className="text-gray-600 text-sm">
              Scale your workforce instantly with just-in-time hiring models.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md rounded-2xl p-6 border border-blue-100 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              Payroll & Compliance
            </h3>
            <p className="text-gray-600 text-sm">
              We handle HRIS, compliance, and payroll while you focus on growth.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md rounded-2xl p-6 border border-blue-100 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              Specialized Talent
            </h3>
            <p className="text-gray-600 text-sm">
              Access top professionals across industries, job-ready from day one.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white shadow-md rounded-2xl p-6 border border-blue-100 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              End-to-End Support
            </h3>
            <p className="text-gray-600 text-sm">
              From recruitment to compliance — we act as your extended HR team.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
