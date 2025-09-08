import React from "react";
import heroLight from "../assets/heroliht.webp";
import heroDark from "../assets/herodark.webp";

function Hero({ design }) {
  // Seleccionamos la imagen según el diseño
  const backgroundImage = design === "light" ? heroLight : heroDark;

  return (
    <section
      className="h-[80vh] flex flex-col justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="bg-black/40 p-6 rounded-xl text-center">
        <h2 className="text-gray-200 text-4xl md:text-6xl font-bold mb-4">
          Experiencia Gastronómica Privada
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-9">
          Un viaje culinario único, diseñado para vos.
        </p>
        <a
          href="#contact"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
        >
          Reservar ahora
        </a>
      </div>
    </section>
  );
}

export default Hero;