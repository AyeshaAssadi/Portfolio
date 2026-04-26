import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="Contact" className="py-24 px-6 bg-gradient-to-br from-yellow-100 via-orange-200 to-red-100">
      
      <div className="max-w-3xl mx-auto text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 mb-6"
        >
          Contact Me
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gray-700 mb-10"
        >
          I’m open to opportunities and collaborations. Feel free to reach out!
        </motion.p>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-orange-200 space-y-6 
                    flex flex-col items-center break-words"
>
          
          {/* Email */}
          <div className="flex items-center justify-center gap-3 text-gray-800">
            <FaEnvelope className="text-orange-500 text-xl" />
            <a
              href="mailto:ayeshaassadi27@gmail.com"
              className="text-orange-600 hover:underline"
            >
              ayeshaassadi27@gmail.com
            </a>
          </div>

          {/* GitHub */}
          <div className="flex items-center justify-center gap-3 text-gray-800">
            <FaGithub className="text-orange-500 text-xl" />
            <a
              href="https://github.com/AyeshaAssadi"
              target="_blank"
              className="text-orange-600 hover:underline"
            >
              github.com/AyeshaAssadi
            </a>
          </div>
          {/* LinkedIn */}
          <div className="flex items-center justify-center gap-3 text-gray-800">
            <FaLinkedin className="text-orange-500 text-xl" />
            <a
              href="https://www.linkedin.com/in/ayesha-assadi-18a748266/"
              target="_blank"
              className="text-orange-600 hover:underline"
            >
              linkedin.com/in/ayesha-assadi
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
}