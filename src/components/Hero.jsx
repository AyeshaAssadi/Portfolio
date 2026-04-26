import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="Home" className="relative overflow-hidden min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-orange-100 to-red-200 text-gray-900 px-6">
      {/* Background glow */}
      <div className="absolute w-[300px] h-[300px] bg-yellow-300 opacity-30 blur-[100px] rounded-full top-[-50px] left-[-50px]"></div>
<div className="absolute w-[300px] h-[300px] bg-red-300 opacity-30 blur-[100px] rounded-full bottom-[-50px] right-[-50px]"></div>
      
      <div className="text-center z-10 max-w-3xl">

      <motion.p 
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{once: false}}
        transition={{ duration: 0.8 }}
        className="text-sm text-gray-500 mb-4 tracking-widest"
        >
           FRONTEND DEVELOPER
      </motion.p>

        {/* Heading Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{once: false}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-yellow-800 via-red-500 to-pink-700 text-transparent bg-clip-text">
            Ayesha
          </span>
        </motion.h1>

        {/* Subtitle Animation */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{once: false}}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-gray-600 text-lg mb-8"
        >
          Frontend Developer crafting modern, responsive, and visually engaging web experiences.
        </motion.p>

        {/* Buttons Animation */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{once: false}}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex justify-center gap-4 flex-wrap"
        >
          <a
            href="#Projects"
            className="border border-gray-600 text-gray-900 px-5 py-2.5 rounded-xl hover:bg-gray-600 hover:text-white transition hover:scale-105 inline-block"
          >
            View Projects
          </a>

          <a
            href="/public/ATS friendly Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 text-gray-900 px-5 py-2.5 rounded-xl hover:bg-gray-800 hover:text-white transition hover:scale-105 inline-block"
          >
            View Resume
          </a>

          <a
            href="#Contact"
            className="border border-gray-400 px-5 py-2.5 rounded-xl hover:bg-gray-600 hover:text-white transition hover:scale-105 inline-block"
          >
            Contact Me
          </a>
        </motion.div>

      </div>
    </section>
  );
}