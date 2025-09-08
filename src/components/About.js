import React from "react";
import sobreMiImg from "../assets/sobremi.webp";



function About() {
  return (
    <section id="about" className="max-w-4xl mx-auto py-12 px-4 flex flex-col md:flex-row items-center gap-8">
      <img
        src={sobreMiImg}
        alt="Sobre mí"
        className="w-full md:w-1/2 rounded-xl shadow-lg object-cover"
      />
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl font-bold mb-4">Sobre mí</h2>
        <p className="text-lg mb-4">
          Soy chef privada con pasión por la gastronomía y la experiencia única de cada plato.
        </p>
        <p className="text-lg">
          Mi objetivo es llevar un viaje culinario personalizado para cada cliente, combinando sabores y presentación de forma impecable.
        </p>
      </div>
    </section>
  );
}

export default About;