// src/pages/Servicios.jsx
import React from "react";

export default function Servicios() {
  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Servicios</h1>

        <div className="services-grid">
          <div className="service-card service-highlight">
            <h2>Recuperación de Archivos</h2>
            <p>
              Análisis de discos HDD y SSD para recuperación de archivos y
              acceso a documentos en caso de fallas de encendido.
            </p>
          </div>

          <div className="service-card service-highlight">
            <h2>Armado de equipos a medida</h2>
            <p>
              Seleccionamos componentes según tus requerimientos específicos:
              trabajo, estudio, gaming o uso profesional.
            </p>
          </div>

          <div className="service-card service-highlight">
            <h2>Soporte presencial y online</h2>
            <p>
              Servicios IT, asesorías e instalaciones. Podemos coordinar
              visitas en terreno o soporte remoto según el caso.
            </p>
          </div>
        </div>

        <p className="section-note">
          Si necesitas algo más específico (servidores, redes, upgrades
          especiales, etc.), puedes escribirme para una evaluación sin
          compromiso.
        </p>
      </section>
    </div>
  );
}
