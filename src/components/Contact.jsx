import React, { useMemo, useState } from 'react';
import Button from './ui/Button';
import Reveal from './ui/Reveal';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const isEmailValid = useMemo(() => {
    const trimmed = email.trim();
    return trimmed.length > 3 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  }, [email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isEmailValid) {
      setStatus('error');
      return;
    }

    setStatus('ok');
    const to = 'contacto@dataphe.com';
    const subject = encodeURIComponent('Solicitud de demo / consulta técnica');
    const body = encodeURIComponent(`Hola Data Phe,\n\nMe interesa agendar una demo. Mi correo es: ${email.trim()}\n\nGracias.`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-container">
      <Reveal as="div" delayMs={0}>
        <div
          className="feature-card"
          style={{
            background: 'linear-gradient(135deg, var(--card-bg) 0%, var(--bg-2) 100%)',
            textAlign: 'center',
            padding: '5rem 2rem',
            border: '1px solid var(--glass-border)',
          }}
        >
          {/* Glow effect detrás */}
          <div
            className="orange-glow"
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.2 }}
          ></div>

          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>¿Listo para escalar?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.2rem' }}>
            Agenda una consulta técnica gratuita de 30 minutos con nuestros arquitectos de software.
          </p>

          <form
            onSubmit={handleSubmit}
            style={{ maxWidth: '400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="tu@empresa.com"
              className="input-field"
              aria-invalid={status === 'error'}
              required
            />
            <Button type="submit">Agendar Demo</Button>
            {status === 'error' && (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Escribe un correo válido para continuar.
              </p>
            )}
            {status === 'ok' && (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Abriendo tu cliente de correo…
              </p>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;