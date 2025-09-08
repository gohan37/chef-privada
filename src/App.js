import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Section from "./components/Section";

function App() {
  const [design, setDesign] = useState("light"); // light | dark

  const toggleDesign = () => {
    setDesign(design === "light" ? "dark" : "light");
  };

  return (
    <div className={design === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-white"}>
      {/* Botón cambiar diseño al final */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={toggleDesign}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-800 shadow-md"
        >
          Cambiar Diseño
        </button>
      </div>

      <Header design={design} />

      {/* Secciones envueltas en Section para efecto scroll */}
      <Section>
        <Hero design={design} />
      </Section>

      <Section>
        <About design={design} />
      </Section>

      <Section>
        <Gallery design={design} />
      </Section>

      <Section>
        <Blog design={design} />
      </Section>

      <Section>
        <Contact design={design} />
      </Section>

      <Footer design={design} />
    </div>
  );
}

export default App;