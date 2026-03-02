// src/App.js
import React, { useState } from "react";
import "./App.css";
import bannerImg from "./assets/banner-sebainformatico.jpeg"; // tu tarjeta

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // ✅ menú móvil

  const whatsappLink =
    "https://wa.me/56955348010?text=Hola%20Sebasti%C3%A1n,%20me%20gustar%C3%ADa%20cotizar%20un%20servicio%20(Soporte%20T%C3%A9cnico%2FImpresi%C3%B3n%203D%2FDise%C3%B1o%2FC%C3%A1maras%20360%C2%B0).";

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="nav">
        <div className="nav-logo">🧑‍💻 SebaInformático</div>

        {/* ✅ BOTÓN MENÚ MÓVIL */}
        <button
          className="nav-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#inicio" onClick={closeMenu}>Inicio</a>
          <a href="#servicios" onClick={closeMenu}>Servicios</a>
          <a href="#diseno" onClick={closeMenu}>Diseño</a>
          <a href="#camaras" onClick={closeMenu}>Cámaras 360°</a>
          <a href="#impresion3d" onClick={closeMenu}>Impresión 3D</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
        </div>
      </nav>

      {/* HERO / BANNER */}
      <header id="inicio" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Servicio Técnico Informático 💻⚡</h1>
            <p>
              Soporte técnico profesional con enfoque en seguridad, rendimiento y
              buenas prácticas. Diagnóstico claro, solución eficiente y atención
              cercana para hogar o emprendimientos.
            </p>

            <div className="hero-buttons">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                💬 WhatsApp (solo texto)
              </a>
              <a href="#servicios" className="btn btn-secondary">
                🔧 Ver servicios
              </a>
            </div>

            <p className="hero-location">
              📍 Asistencia presencial en Santiago – Pudahuel <br />
              🌐 Soporte online a todo Chile
            </p>

            <p className="hero-location" style={{ marginTop: 10 }}>
              🛡️ Estilo de trabajo: orden, respaldo, privacidad y seguridad digital.
            </p>
          </div>

          {/* IMAGEN CON CLICK PARA ABRIR MODAL */}
          <div className="hero-image-wrapper">
            <img
              src={bannerImg}
              alt="Tarjeta de presentación SebaInformatico"
              className="hero-image"
              onClick={openModal}
            />
            <p className="hero-image-hint">🖱️ Haz clic para ver en grande</p>
          </div>
        </div>
      </header>

      {/* SERVICIOS TÉCNICOS */}
      <section id="servicios" className="section">
        <h2 className="section-title">Servicios Técnicos 🛠️</h2>
        <p className="section-subtitle">
          Servicios esenciales para que tu computador quede rápido, estable y seguro.
        </p>

        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Formateo y Reinstalación (Windows / Mac) 💾</h3>
            <p>
              Instalación limpia del sistema, configuración inicial, drivers y
              optimización. Siempre priorizando respaldo y orden.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Cambio de Disco (SSD / HDD) ⚙️</h3>
            <p>
              Migración a SSD para mejorar velocidad de arranque y rendimiento.
              Ideal para “revivir” notebooks lentos.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Ampliación de Memoria RAM 🧠</h3>
            <p>
              Revisión de compatibilidad + instalación. Mejora multitarea, estudio
              y trabajo diario.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Instalación de Programas 🧩</h3>
            <p>
              Office, navegador, herramientas de estudio, apps laborales y software
              necesario para tu día a día.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Limpieza de Virus + Optimización 🦠</h3>
            <p>
              Eliminación de malware, adware y basura. Ajustes para mejorar seguridad
              y estabilidad del sistema.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Recuperación de Archivos 📂</h3>
            <p>
              Análisis de HDD/SSD para recuperar documentos y fotos cuando el equipo
              falla o no inicia (según estado del disco).
            </p>
          </div>

          <div className="card neon-card">
            <h3>Armado de Equipos a Medida 🧱</h3>
            <p>
              Selección de componentes según tu presupuesto y necesidades (hogar,
              estudio, trabajo o juegos ligeros).
            </p>
          </div>

          <div className="card neon-card">
            <h3>Soporte Presencial y Online 🧑‍💻</h3>
            <p>
              Asesorías, instalaciones, configuración y soporte IT. Explicación clara
              y guía paso a paso.
            </p>
          </div>
        </div>
      </section>

      {/* DISEÑO GRÁFICO */}
      <section id="diseno" className="section section-alt">
        <h2 className="section-title">Diseño Gráfico 🎨</h2>
        <p className="section-subtitle">
          Identidad visual moderna para tu emprendimiento: limpio, elegante y profesional.
        </p>

        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Tarjetas de Presentación 💼</h3>
            <p>
              Diseños listos para imprimir o compartir digitalmente. Estilo profesional
              y coherente con tu marca.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Logos y Marca 🧩</h3>
            <p>
              Creación / mejora de logo, paleta de colores y estética visual para
              que tu marca se vea sólida y confiable.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Banners y Contenido para RRSS 📱</h3>
            <p>
              Portadas, flyers, publicaciones e imágenes promocionales con estilo
              moderno (neon/cyber si quieres).
            </p>
          </div>
        </div>
      </section>

      {/* CÁMARAS 360° */}
      <section id="camaras" className="section">
        <h2 className="section-title">Cámaras de Seguridad 360° 📷🛡️</h2>
        <p className="section-subtitle">
          Instalación simple y eficiente para hogar u oficina. Configuración completa en tu celular.
        </p>

        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Instalación de Cámaras 360°</h3>
            <p>
              Montaje + configuración Wi-Fi + pruebas en vivo. Te enseño a usar la app.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Configuración en Celular 📲</h3>
            <p>
              App instalada, usuario configurado, notificaciones y acceso remoto listo.
            </p>
          </div>
        </div>
      </section>

      {/* IMPRESIÓN 3D */}
      <section id="impresion3d" className="section section-alt">
        <h2 className="section-title">Impresión 3D Personalizada 🖨️✨</h2>
        <p className="section-subtitle">
          Diseño e impresión 3D a pedido: piezas útiles, decoración, llaveros y proyectos personalizados.
        </p>

        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Llaveros, Regalos y Personalizados 🎁</h3>
            <p>
              Nombres, logos, figuras pequeñas, accesorios y detalles para regalos o emprendimientos.
            </p>
          </div>

          <div className="card neon-card">
            <h3>Piezas Útiles / Repuestos 🧰</h3>
            <p>
              Soportes, adaptadores, repuestos simples y piezas para el hogar (según medida y material).
            </p>
          </div>

          <div className="card neon-card">
            <h3>Proyectos a Medida 🧠</h3>
            <p>
              Si tienes una idea, la conversamos y la llevamos a impresión. Trabajo con precisión y buena terminación.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta">
        <h2 className="section-title">¿Necesitas Web, App o Diseño? 🌐📱</h2>
        <p className="section-subtitle">
          También realizo páginas web tipo “landing” para servicios, asesorías y mejoras de presencia digital.
        </p>
        <div className="hero-buttons">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
          >
            🚀 Cuéntame tu idea por WhatsApp
          </a>
        </div>
      </section>

      {/* CONTACTO (SOLO WHATSAPP) */}
      <section id="contacto" className="section section-contact">
        <h2 className="section-title">Contacto 🤝</h2>
        <p className="section-subtitle">
          📍 Santiago – Pudahuel (presencial) <br />
          🌐 Online a todo Chile <br />
          💬 <strong>Solo textos por WhatsApp</strong>
        </p>

        <div className="contact-grid">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="contact-card contact-whatsapp"
          >
            <span className="contact-icon">📲</span>
            <div>
              <h3>WhatsApp</h3>
              <p className="contact-main">+56 9 5534 8010</p>
              <p>Haz clic para abrir chat (solo texto).</p>
            </div>
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} SebaInformático — www.sebainformatico.cl</p>
      </footer>

      {/* MODAL IMAGEN */}
      {isModalOpen && (
        <div className="image-modal-overlay" onClick={closeModal}>
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="image-modal-close" onClick={closeModal}>
              ✖
            </button>
            <img
              src={bannerImg}
              alt="Tarjeta de presentación Sebainformatico tamaño completo"
              className="image-modal-img"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;