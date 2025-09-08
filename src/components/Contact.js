import React from "react";

function Contact({ design }) {
  return (
    <section
      id="contact"
      className={
        design === "light"
          ? "py-16 px-6 bg-white"
          : "py-16 px-6 bg-gray-900"
      }
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contacto</h2>
        <p className="mb-6">¿Querés reservar una experiencia privada? Escribime:</p>
        <form className="grid gap-4">
          <input
            type="text"
            placeholder="Nombre"
            className="p-3 rounded-lg border focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-lg border focus:outline-none"
          />
          <textarea
            placeholder="Mensaje"
            className="p-3 rounded-lg border focus:outline-none"
            rows="4"
          ></textarea>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800">
            Enviar
          </button>
        </form>
        <div className="mt-6 space-x-4">
          <a href="https://instagram.com" className="text-blue-500">Instagram</a>
          <a href="https://facebook.com" className="text-blue-500">Facebook</a>
          <a href="tel:+541112345678" className="text-blue-500">Teléfono</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;