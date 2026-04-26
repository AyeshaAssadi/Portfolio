import { motion } from "framer-motion";
import reesImg from "../assets/REES background image (1).png";
import portfolio from "../assets/Portfolio cover page(1).png";

const projects = [
  {
    title: "Weather Info App",
    image:
      "https://plus.unsplash.com/premium_photo-1670598342794-249547599860?auto=format&fit=crop&w=800&q=60",
    description:
      "A responsive weather application that fetches real-time data using API and displays temperature, location, and conditions.",
    tech: ["React.js", "JavaScript", "API"],
    github: "https://github.com/AyeshaAssadi/Weather-info-app",
  },
  {
    title: "REES Advertising Page",
    image: reesImg,
    description:
      "A responsive advertising webpage showcasing eco-friendly packaging solutions with structured layout and clean UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/AyeshaAssadi/REES",
  },
  {
    title: "Personal Portfolio Website",
    image: portfolio,
    description:
      "A modern portfolio built with React, Tailwind CSS, and Framer Motion to showcase projects and skills with smooth animations.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    github: "YOUR_PORTFOLIO_GITHUB_LINK",
  },
  {
    title: "Wanderlust",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    description:
      "A full-featured web application with authentication, CRUD operations, and map integration for location-based listings.",
    tech: ["JavaScript", "Node.js", "Express", "MongoDB"],
    github: null,
  },
];

export default function Projects() {
  return (
    <section
      id="Projects"
      className="py-24 px-6 bg-gradient-to-br from-yellow-100 via-orange-200 to-red-100"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 text-center mb-16"
        >
          My Projects
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border border-orange-200"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x250?text=Project+Image";
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-700 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm border border-orange-400 text-orange-600 rounded-lg hover:bg-orange-200 transition"
                    >
                      GitHub
                    </a>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}