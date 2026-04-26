// export default function App() {
//   return (
//     <h1 className="text-4xl text-blue-500 text-center mt-10">
//       Tailwind is Working 🚀
//     </h1>
//   );
// }

import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App(){
  return(
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />   
    </div>
  );
}