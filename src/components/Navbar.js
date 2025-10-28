import React from 'react';
import CustomButton from './CustomButton';

function Navbar({ onLogout, onNavigate, paginaActual }) {
  const menuItems = [
    { key: 'inicio', label: 'Inicio' },
    { key: 'servicios', label: 'Servicios' },
    { key: 'galeria', label: 'Galería' },
    { key: 'reservas', label: 'Reservas' },
    { key: 'contacto', label: 'Contacto' }
  ];

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>BARBERÍA LA 34</h2>
      </div>
      <div className="nav-links">
        {menuItems.map(item => (
          <button
            key={item.key}
            className={`nav-link ${paginaActual === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
        <CustomButton variant="secondary" onClick={onLogout}>
          Cerrar Sesión
        </CustomButton>
      </div>
    </nav>
  );
}

export default Navbar;