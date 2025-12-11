// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import banner from "../assets/banner.jpg"; // tu foto/banner

export default function Home() {
  return (
    <div className="page">
      {/* HERO / BANNER */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Servicio Técnico Informático</h1>
          <p>
            Formateo de computadores y laptops, instalación de programas,
            sistemas operativos, seguridad y mucho más, con atención cercana y
            confiable.
          </p>
          <div className="hero-buttons">
            <Link to="/servicios" className="btn btn-primary">
              Ver Servicios
            </Link>
            <Link to="/contacto" className="btn btn-outline">
              Contáctame
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICIOS PRINCIPALES (del afiche) */}
      <section className="section">
        <h2 className="section-title">¿Qué puedo hacer por tu equipo?</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Formateo de computadores y laptops</h3>
            <p>
              Deja tu equipo como nuevo, con sistema limpio, optimizado y listo
              para trabajar o estudiar.
            </p>
          </div>
          <div className="service-card">
            <h3>Instalación de programas</h3>
            <p>
              Office, navegadores, utilidades y software profesional instalado
              y configurado correctamente.
            </p>
          </div>
          <div className="service-card">
            <h3>Instalación de sistemas operativos</h3>
            <p>
              Windows 10 / 11 u otros sistemas según tus necesidades, con
              drivers y actualizaciones.
            </p>
          </div>
          <div className="service-card">
            <h3>Cambio de discos duros</h3>
            <p>
              Reemplazo de HDD por SSD para mejorar la velocidad de tu
              computador de forma increíble.
            </p>
          </div>
          <div className="service-card">
            <h3>Ampliación de memoria RAM</h3>
            <p>
              Análisis y ampliación de RAM para que tu equipo responda más
              rápido y con más programas abiertos.
            </p>
          </div>
          <div className="service-card">
            <h3>Limpieza de virus</h3>
            <p>
              Eliminación de virus, malware y programas molestos, con medidas
              básicas de seguridad.
            </p>
          </div>
          <div className="service-card">
            <h3>Diseño gráfico</h3>
            <p>
              Banners, tarjetas de presentación, material digital y visual para
              tu emprendimiento.
            </p>
          </div>
          <div className="service-card">
            <h3>Cámaras de seguridad</h3>
            <p>
              Asesoría básica e instalación de sistemas de cámaras según el
              espacio y necesidad.
            </p>
          </div>
        </div>
      </section>

      {/* CTA ¿NECESITA WEB / APP / DISEÑO? */}
      <section className="section cta-section">
        <h2>¿Necesitas web, aplicación o diseño?</h2>
        <p>
          Si buscas una página web para tu negocio, una aplicación sencilla o
          un diseño moderno para redes sociales, también te puedo ayudar.
        </p>
        <Link to="/contacto" className="btn btn-primary">
          ¡Contáctame y conversemos!
        </Link>
      </section>
    </div>
  );
}
