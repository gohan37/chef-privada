import React from "react";

function Blog({ design }) {
  const posts = [
    { title: "Receta Secreta de Pasta", text: "Un clásico italiano reinventado." },
    { title: "Tips para Cocinar con Vino", text: "Descubrí cómo potenciar sabores." },
    { title: "Platos Saludables y Gourmet", text: "Delicioso y equilibrado." },
  ];

  return (
    <section
      id="blog"
      className={
        design === "light"
          ? "py-16 px-6 bg-gray-50"
          : "py-16 px-6 bg-gray-800"
      }
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Blog & Recetas</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <div
              key={i}
              className={
                design === "light"
                  ? "p-6 rounded-xl shadow-lg bg-white"
                  : "p-6 rounded-xl shadow-lg bg-gray-700"
              }
            >
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p>{post.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;