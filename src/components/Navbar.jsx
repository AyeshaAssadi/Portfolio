import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-200">
        
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
          
          <h1 className="text-xl font-bold text-orange-600">
            Ayesha
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-gray-800 font-medium">
            {navItems.map((item) => (
              <li key={item}>
                <a href={`#${item}`} className="hover:text-orange-500">
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden text-3xl text-gray-900"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>

        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-[999] flex flex-col items-center justify-center gap-8 text-xl">
          
          {/* Close Button */}
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-3xl"
          >
            ✕
          </button>

          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-800 hover:text-orange-500"
            >
              {item}
            </a>
          ))}

        </div>
      )}
    </>
  );
}