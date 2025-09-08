import React, { useState, lazy, Suspense } from "react";
import Section from "./components/Section";

// Lazy load de las secciones
const Header = lazy(() => import("./components/Header"));
const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Gallery = lazy(() => import("./components/Gallery"));
const Blog = lazy(() => import("./components/Blog"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  const [design, setDesign] = useState("light"); // light | dark

  const toggleDesign = () => {
    setDesign(design === "light" ? "dark" : "light");
  };

  return (
    <div className={design === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-white"}>
      {/* Botón cambiar diseño al final */}
      <div className="fixed bottom-24 right-4 z-50">
        <button
          onClick={toggleDesign}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-800 shadow-md"
        >
          Cambiar Diseño
        </button>
      </div>

      <Suspense fallback={<div className="text-center py-20">Cargando Header...</div>}>
        <Header design={design} />
      </Suspense>

      <Suspense fallback={<div className="text-center py-40">Cargando Hero...</div>}>
        <Section>
          <Hero design={design} />
        </Section>
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Cargando Sobre mí...</div>}>
        <Section>
          <About design={design} />
        </Section>
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Cargando Galería...</div>}>
        <Section>
          <Gallery design={design} />
        </Section>
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Cargando Blog...</div>}>
        <Section>
          <Blog design={design} />
        </Section>
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Cargando Contacto...</div>}>
        <Section>
          <Contact design={design} />
        </Section>
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Cargando Footer...</div>}>
        <Footer design={design} />
      </Suspense>
    </div>
  );
}

export default App;