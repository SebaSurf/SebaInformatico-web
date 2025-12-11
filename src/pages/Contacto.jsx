// src/pages/Contacto.jsx
import React from "react";

export default function Contacto() {
  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Contacta con Nosotros</h1>

        <p className="contact-subtitle">
          Asistencia presencial en <strong>Santiago - Pudahuel</strong>.<br />
          Solo textos por <strong>WhatsApp</strong>.
        </p>

        <div className="contact-grid">
          {/* WhatsApp */}
          <a
            href="https://wa.me/56955348010"
            target="_blank"
            rel="noreferrer"
            className="contact-card contact-whatsapp"
          >
            <h2>📲 WhatsApp</h2>
            <p className="contact-main">+56 9 5534 8010</p>
            <p>Escríbeme y coordinamos tu soporte o cotización.</p>
          </a>

          {/* Email */}
          <a
            href="mailto:sebastian.valenzuela.fsurf@gmail.com"
            className="contact-card contact-email"
          >
            <h2>✉️ Correo electrónico</h2>
            <p className="contact-main">
              sebastian.valenzuela.fsurf@gmail.com
            </p>
            <p>
              Ideal para enviar detalles de tu equipo, empresa o requerimiento
              técnico.
            </p>
          </a>
        </div>

        <p className="section-note">
          También puedes solicitar orientación sobre páginas web, aplicaciones o
          diseños para tu emprendimiento.
        </p>
      </section>
    </div>
  );
}
