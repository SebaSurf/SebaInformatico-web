// src/components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        {/* Aquí luego puedes poner tu logo real */}
        <div className="logo-circle">S</div>
        <div className="logo-text">
          <span className="logo-title">Seba Informático</span>
          <span className="logo-subtitle">Servicio Técnico & Soluciones Digitales</span>
        </div>
      </div>

      <nav className="navbar-links">
        <NavLink to="/" className="nav-link">
          Inicio
        </NavLink>
        <NavLink to="/servicios" className="nav-link">
          Servicios
        </NavLink>
        <NavLink to="/contacto" className="nav-link">
          Contacto
        </NavLink>
      </nav>
    </header>
  );
}
