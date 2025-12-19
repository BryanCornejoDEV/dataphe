import React from 'react';
import Reveal from './ui/Reveal';

const ProjectCard = ({ title, category, imgPlaceholder }) => (
  <div style={{
    background: 'var(--card-bg)',
    borderRadius: '24px',
    padding: '2rem',
    border: '1px solid var(--glass-border)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer'
  }} className="card-hover">
    <div style={{ 
      height: '200px', 
      background: 'var(--bg-2)', 
      borderRadius: '16px', 
      marginBottom: '1.5rem',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      color: 'var(--text-muted)'
    }}>
      {/* Placeholder para imagen del producto */}
      {imgPlaceholder}
    </div>
    <span style={{ color: 'var(--primary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>{category}</span>
    <h3 style={{ marginTop: '0.5rem', fontSize: '1.5rem' }}>{title}</h3>
  </div>
);

const Products = () => {
  return (
    <section id="products" className="section-container">
      <Reveal as="div" delayMs={0}>
        <div style={{ marginBottom: '4rem' }}>
          <h2>Productos Desarrollados</h2>
          <p>Soluciones propias que están cambiando el mercado.</p>
        </div>
      </Reveal>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <Reveal as="div" delayMs={120}>
          <ProjectCard title="FinTech Core" category="SaaS Bancario" imgPlaceholder="Dashboard UI" />
        </Reveal>
        <Reveal as="div" delayMs={210}>
          <ProjectCard title="HealthTrack AI" category="Medicina" imgPlaceholder="App Mobile" />
        </Reveal>
        <Reveal as="div" delayMs={300}>
          <ProjectCard title="LogiChain" category="Logística" imgPlaceholder="Map View" />
        </Reveal>
      </div>
    </section>
  );
};

export default Products;