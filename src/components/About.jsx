import {motion} from "framer-motion";

export default function About() {
    return (
      <section id="About" className="py-24 px-6 bg-gradient-to-br from-yellow-100 via-orange-200 to-red-100 text-black">
        
        <div className="max-w-5xl mx-auto">
        
        <div className="bg-white/70 backdrop-blur-md p-10 rounded-2xl shadow-xl border border-orange-200">
          
          <motion.div
            initial = {{opacity:0, x:-60}}
            whileInView={{opacity:1, x:0}}
            transition={{duration: 0.8}}
            viewport={{once: false}}
            className=" mb-4"
          >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            About Me
          </h2>
  
        <p className="text-gray-700 mb-4 leading-relaxed">
          I am a dedicated Frontend Developer with a strong passion for designing and building interactive web interfaces. My interest lies in creating clean, modern, and user-friendly designs that enhance user experience.
          With hands-on experience in JavaScript and React.js, I focus on writing efficient code while also paying close attention to design aesthetics using CSS frameworks like Tailwind CSS and Bootstrap.
        </p>
        <p className="text-gray-700">
          I continuously explore new tools and technologies to improve my skills and stay updated with industry trends.
        </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="grid gap-6"
        >

          {/* Card 1 */}
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-200 hover:scale-105 transition">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Frontend Focus
            </h3>
            <p className="text-gray-600 text-sm">
              Specialized in building responsive and dynamic user interfaces using modern frameworks.
            </p>
          </div>

        {/* Card 2 */}
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-200 hover:scale-105 transition">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Creative Design
            </h3>
            <p className="text-gray-600 text-sm">
              Strong eye for colors, layouts, and creating visually appealing web experiences.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-200 hover:scale-105 transition">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Continuous Learning
            </h3>
            <p className="text-gray-600 text-sm">
              Currently exploring React Native and keeping up with modern web technologies.
            </p>
          </div>

        

        </motion.div>
        </div>
        </div>

      </section>
    );
  }