import React from "react";

function Footer({ design }) {
  return (
    <footer
      className={
        design === "light"
          ? "py-6 text-center bg-gray-200"
          : "py-6 text-center bg-gray-800"
      }
    >
      <p>© 2025 Chef Privada - Todos los derechos reservados</p>
    </footer>
  );
}

export default Footer;