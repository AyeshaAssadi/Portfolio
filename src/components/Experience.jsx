import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="Experience" className="scroll-mt-24 py-24 px-6 bg-gradient-to-br from-yellow-100 via-orange-200 to-red-100">
      
      <div className="max-w-5xl mx-auto text-center">
        
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 mb-12"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          
          {/* Internship */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-200 text-left"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              Frontend Developer Intern – Corizo
            </h3>
            <p className="text-gray-700 mt-2">
              Built the Wanderlust (Airbnb clone) project with features like authentication, CRUD operations, and map integration.
            </p>
          </motion.div>

          {/* Freelance */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-200 text-left"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              Frontend Developer - Freelance 
            </h3>
            <p className="text-gray-700 mt-2">
              Designed and developed an advertising webpage for REES to showcase eco-friendly products with a clean and structured UI.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}