import React from 'react';
import Button from './ui/Button';
import Reveal from './ui/Reveal';

const Hero = () => {
  return (
    <section id="home" className="section-container hero">
      <Reveal as="p" delayMs={0} className="hero__kicker">
        INNOVACIÓN DIGITAL
      </Reveal>
      <Reveal as="h1" delayMs={90} className="hero__title">
        Tu Visión, <br />
        <span style={{ color: 'var(--text-muted)' }}>Nuestro Código.</span>
      </Reveal>
      <Reveal as="p" delayMs={180} className="hero__subtitle">
        Diseñamos y desarrollamos software escalable con la misma precisión estética y funcional
        que define el futuro de la tecnología.
      </Reveal>
      
      <Reveal as="div" delayMs={260}>
        <div className="hero__cta">
          <Button href="#contact">Iniciar Proyecto</Button>
          <Button variant="outline" href="#products">Ver Portafolio</Button>
        </div>
      </Reveal>

      {/* Elemento decorativo visual inspirado en el círculo de la imagen 1 */}
      <Reveal as="div" delayMs={340}>
        <div className="hero__preview">
          <span style={{ color: 'var(--text-muted)' }}>Interactive Dashboard Preview</span>
        </div>
      </Reveal>
    </section>
  );
};

export default Hero;