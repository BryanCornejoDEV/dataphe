import React from 'react';
import Reveal from './ui/Reveal';

const Partners = () => {
  const partners = ['Google Cloud', 'AWS', 'Stripe', 'Vercel', 'Auth0'];

  return (
    <section id="partners" style={{ borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="section-container">
        <Reveal as="p" delayMs={0}>
          <span style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '0.9rem', opacity: 0.6, display: 'block' }}>
            CONFIAN EN NOSOTROS
          </span>
        </Reveal>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-around', 
          flexWrap: 'wrap', 
          gap: '2rem',
          opacity: 0.5 
        }}>
          {partners.map((partner, index) => (
            <Reveal key={index} as="div" delayMs={80 + index * 90}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>{partner}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;