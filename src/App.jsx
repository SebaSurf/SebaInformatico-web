// src/App.js
import React, { useState } from "react";
import "./App.css";
import bannerImg from "./assets/banner-sebainformatico.jpg"; // 👈 tu tarjeta

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false); // 👈 estado modal

  const whatsappLink =
    "https://wa.me/56955348010?text=Hola%20Sebasti%C3%A1n,%20necesito%20soporte%20t%C3%A9cnico%20o%20dise%C3%B1o%20gr%C3%A1fico.";
  const emailLink =
    "mailto:sebastian.valenzuela.fsurf@gmail.com?subject=Consulta%20soporte%20Sebainformatico&body=Hola%20Sebasti%C3%A1n,";

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="nav">
        <div className="nav-logo">🧑‍💻 SebaInformático</div>
        <div className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#diseno">Diseño Gráfico</a>
          <a href="#camaras">Cámaras 360°</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

      {/* HERO / BANNER */}
      <header id="inicio" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Servicio Técnico Informático 💻⚡</h1>
            <p>
              Formateo, instalación, diagnósticos, diseño gráfico y cámaras 360°. 
              Atención cercana, explicación clara y soporte confiable para ti o tu empresa.
            </p>
            <div className="hero-buttons">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                💬 Escríbeme por WhatsApp
              </a>
              <a href="#servicios" className="btn btn-secondary">
                🔧 Ver servicios
              </a>
            </div>
            <p className="hero-location">
              📍 Asistencia presencial en Santiago – Pudahuel  
              🌐 soporte online a todo Chile
            </p>
          </div>

          {/* IMAGEN CON CLICK PARA ABRIR MODAL */}
          <div className="hero-image-wrapper">
            <img
              src={bannerImg}
              alt="Tarjeta de presentación Sebainformatico"
              className="hero-image"
              onClick={openModal}
            />
            <p className="hero-image-hint">🖱️ Haz clic para ver en grande</p>
          </div>
        </div>
      </header>

      {/* SECCIÓN SERVICIOS TÉCNICOS */}
      <section id="servicios" className="section">
        <h2 className="section-title">Servicios Técnicos 🛠️</h2>
        <p className="section-subtitle">
          Todo lo esencial para que tu computador quede rápido, limpio y listo para trabajar.
        </p>
        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Formateo de Computadores y Laptops 💾</h3>
            <p>
              Instalación limpia del sistema operativo, respaldo básico (si es posible) y equipo optimizado
              para un mejor rendimiento.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Cambio de Discos (SSD / HDD) ⚙️</h3>
            <p>
              Migración desde disco duro lento a SSD para que el equipo encienda mucho más rápido y se
              sienta como nuevo.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Instalación de Programas 🧩</h3>
            <p>
              Office, navegadores, herramientas de trabajo, aplicaciones de estudio y programas esenciales
              para tu día a día.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Ampliación de Memoria RAM 🧠</h3>
            <p>
              Análisis de compatibilidad y ampliación de RAM para mejorar rendimiento en multitarea y juegos
              ligeros.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Limpieza de Virus y Optimización 🦠</h3>
            <p>
              Eliminación de malware, ventanas molestas y programas innecesarios. Equipo más seguro y fluido.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN DISEÑO GRÁFICO */}
      <section id="diseno" className="section section-alt">
        <h2 className="section-title">Diseño Gráfico 🎨</h2>
        <p className="section-subtitle">
          Imagen profesional para tu emprendimiento, con estilo moderno y claro.
        </p>
        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Tarjetas de Presentación 💼</h3>
            <p>
              Diseño de tarjetas personalizadas (como la tuya) listas para imprimir o compartir en formato
              digital.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Logos y Marca 🧩</h3>
            <p>
              Creación o adaptación de logotipos, colores y estilo visual para que tu marca se vea profesional
              y consistente.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Banners y Gráficas para Web / RRSS 📱</h3>
            <p>
              Banners como el de SebaInformático, portadas para Facebook, Instagram, flyers digitales y más.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN CÁMARAS 360° */}
      <section id="camaras" className="section">
        <h2 className="section-title">Cámaras de Seguridad 360° 📷🛡️</h2>
        <p className="section-subtitle">
          Ideal para casas, departamentos pequeños u oficinas que necesitan vigilancia sencilla.
        </p>
        <div className="cards-grid">
          <div className="card neon-card">
            <h3>Instalación de Cámaras 360°</h3>
            <p>
              Configuración de cámaras tipo 360° con visión amplia, conexión a Wi-Fi y acceso desde tu celular.
            </p>
          </div>
          <div className="card neon-card">
            <h3>Configuración en Celular 📲</h3>
            <p>
              Te dejo la app instalada y configurada, con usuario y contraseña, lista para monitorear en vivo.
            </p>
          </div>
        </div>
      </section>

      {/* CTA: ¿NECESITAS WEB / APP / DISEÑO? */}
      <section className="section section-cta">
        <h2 className="section-title">¿Necesitas Web, Aplicación o Diseño? 🌐📱</h2>
        <p className="section-subtitle">
          También realizo desarrollo de páginas web básicas, landing para servicios y asesorías para tus ideas
          digitales.
        </p>
        <p className="section-subtitle">
          Cuéntame tu idea y vemos juntos la mejor solución: web, app sencilla o diseño gráfico.
        </p>
        <div className="hero-buttons">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
          >
            🚀 Cuéntame tu proyecto
          </a>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="section section-contact">
        <h2 className="section-title">Contacta con Nosotros 🤝</h2>
        <p className="section-subtitle">
          Asistencia presencial en <strong>Santiago – Pudahuel</strong>
          <br />
          Solo textos por WhatsApp, también respondo por correo electrónico.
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

          <a href={emailLink} className="contact-card contact-email">
            <span className="contact-icon">📧</span>
            <div>
              <h3>Correo electrónico</h3>
              <p className="contact-main">sebastian.valenzuela.fsurf@gmail.com</p>
              <p>Envíame los detalles de tu problema o proyecto.</p>
            </div>
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} SebaInformático — www.sebainformatico.cl
        </p>
      </footer>

      {/* MODAL DE IMAGEN EN PANTALLA COMPLETA */}
      {isModalOpen && (
        <div className="image-modal-overlay" onClick={closeModal}>
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()} // evita que se cierre al hacer clic en la imagen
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
