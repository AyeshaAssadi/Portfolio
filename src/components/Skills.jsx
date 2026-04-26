import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub"],
  },
  {
    title: "Backend",
    skills: ["MERN Stack"],
  },
];

export default function Skills() {
  return (
    <section id="Skills" className="py-24 px-6 bg-gradient-to-br from-yellow-100 via-orange-200 to-red-100">
      
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 mb-12"
        >
          Skills
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-200 hover:scale-105 transition"
            >
              
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm hover:bg-orange-200 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}