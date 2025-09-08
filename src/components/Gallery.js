import React from "react";
import Slider from "react-slick"; // carrusel
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import plato1 from "../assets/plato1.jpg";
import plato2 from "../assets/plato2.jpg";
import plato3 from "../assets/plato3.jpg";
import plato4 from "../assets/plato4.jpg";
import plato5 from "../assets/plato5.jpg";
import plato6 from "../assets/plato6.jpg";

function Gallery({ design }) { // <-- recibimos design desde App.js
  const images = [plato1, plato2, plato3, plato4, plato5, plato6];

  // Configuración del carrusel
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <section id="gallery" className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Galería de Platos</h2>

      {design === "light" ? (
        // Grilla apilada
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md">
              <img
                src={img}
                alt={`Plato ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      ) : (
        // Carrusel
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md">
              <img
                src={img}
                alt={`Plato ${index + 1}`}
                className="w-full h-96 object-cover mx-auto"
              />
            </div>
          ))}
        </Slider>
      )}
    </section>
  );
}

export default Gallery;