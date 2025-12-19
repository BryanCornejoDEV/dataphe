import React from 'react';
import Button from './ui/Button';
import ThemeToggle from './ui/ThemeToggle';
import logoBlanco from '../assets/LogoCompletoBlanco.png';
import logoNegro from '../assets/LogoCompletoNegro.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <a href="#home">
          <div style={{ width: 275, height: 75 }}>
            <div className="brand-logo" style={{ width: '100%', height: '100%' }}>
              <img className="brand-logo__img brand-logo__img--dark" src={logoBlanco} alt="Logo" />
              <img className="brand-logo__img brand-logo__img--light" src={logoNegro} alt="" aria-hidden="true" />
            </div>
          </div>
        </a>
      </div>
      <div className="navbar__links">
        <a href="#services" className="navbar__link">Servicios</a>
        <a href="#products" className="navbar__link">Productos</a>
        <a href="#partners" className="navbar__link">Partners</a>
        <ThemeToggle />
        <Button variant="outline" href="#contact">Contactar</Button>
      </div>
    </nav>
  );
};

export default Navbar;