import React from 'react';
import logoBlanco from '../assets/LogoBlanco.png';
import logoNegro from '../assets/LogoNegro.png';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid var(--glass-border)', backgroundColor: 'var(--bg)', padding: '5rem 0 2rem' }}>
      <div className="section-container grid-cols-2" style={{ alignItems: 'start', gap: '4rem' }}>
        
        {/* Columna Marca */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
            <a href="#home" style={{ textDecoration: 'none' }}>
              <div style={{ width: 40, height: 40 }}>
                <div className="brand-logo" style={{ width: '100%', height: '100%' }}>
                  <img className="brand-logo__img brand-logo__img--dark" src={logoBlanco} alt="Logo" />
                  <img className="brand-logo__img brand-logo__img--light" src={logoNegro} alt="" aria-hidden="true" />
                </div>
              </div>
            </a>
            <span style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--text-main)' }}>DATA PHE</span>
          </div>
          <p style={{ maxWidth: '300px', marginBottom: '2rem' }}>
            © 2024 DATA PHE, S.A DE C.V. Todos los derechos reservados.
            DATA PHE, AKRISOFT, son marcas comerciales registradas de DATA PHE. 
            Los términos y condiciones, las funciones, el soporte, los precios y las 
            opciones de servicio pueden cambiar sin previo aviso. Al acceder a esta 
            página y usarla, aceptas los Términos y condiciones.
            <br></br>
            <br></br>
            Email: contacto@data-phe.com
            <br></br>
            Teléfono: (+503) 2273-0706
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {/* Social Placeholders */}
            {['Twitter', 'LinkedIn', 'GitHub'].map(social => (
              <span key={social} style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {social}
              </span>
            ))}
          </div>
        </div>

        {/* Columna Links */}
        <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '1.5rem' }}>Empresa</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Sobre Nosotros</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Carreras</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '1.5rem' }}>Legal</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacidad</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Términos</a></li>
            </ul>
          </div>
        </div>

      </div>
      
      <div style={{ textAlign: 'center', marginTop: '5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        © {year} Data Phe Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;