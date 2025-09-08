import React, { useState } from "react";

function Header({ design }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 ${
        design === "light" ? "bg-white text-gray-900 shadow-md" : "bg-gray-900 text-white shadow-md"
      }`}
    >
      <div className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Chef Privada</h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          <a href="#about" className="hover:underline">Sobre mí</a>
          <a href="#gallery" className="hover:underline">Galería</a>
          <a href="#blog" className="hover:underline">Blog</a>
          <a href="#contact" className="hover:underline">Contacto</a>
        </nav>

        {/* Hamburger Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-0.5 mb-1 ${design === "light" ? "bg-gray-900" : "bg-white"}`}></span>
          <span className={`block w-6 h-0.5 mb-1 ${design === "light" ? "bg-gray-900" : "bg-white"}`}></span>
          <span className={`block w-6 h-0.5 ${design === "light" ? "bg-gray-900" : "bg-white"}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          className={`absolute top-16 left-0 w-full ${
            design === "light" ? "bg-white text-gray-900" : "bg-gray-800 text-white"
          } md:hidden`}
        >
          <ul className="flex flex-col items-center space-y-4 py-6">
            <li><a href="#about" onClick={() => setMenuOpen(false)}>Sobre mí</a></li>
            <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Galería</a></li>
            <li><a href="#blog" onClick={() => setMenuOpen(false)}>Blog</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contacto</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;