import React from 'react';
import Reveal from './ui/Reveal';

const Services = () => {
  const services = [
    {
      title: "Desarrollo a Medida",
      desc: "Arquitectura de software escalable diseñada específicamente para tus procesos de negocio.",
      icon: "⚡"
    },
    {
      title: "Diseño UI/UX",
      desc: "Interfaces intuitivas y minimalistas que priorizan la experiencia del usuario final.",
      icon: "🎨"
    },
    {
      title: "Cloud Solutions",
      desc: "Implementación de infraestructura en AWS y Google Cloud con máxima seguridad.",
      icon: "☁️"
    },
    {
      title: "Consultoría AI",
      desc: "Integración de modelos de inteligencia artificial para automatización de datos.",
      icon: "🧠"
    }
  ];

  return (
    <section id="services" className="section-container">
      <Reveal as="div" delayMs={0}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.85rem' }}>
            Nuestra Expertise
          </span>
          <h2>Servicios de Ingeniería</h2>
        </div>
      </Reveal>

      <div className="grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={index} as="div" delayMs={80 + index * 90}>
            <div className="feature-card">
              <div className="feature-icon">{service.icon}</div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Services;