import React, { useEffect, useMemo, useState } from 'react';
import logoBlanco from '../assets/LogoBlanco.png';
import logoNegro from '../assets/LogoNegro.png';

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener?.('change', handleChange);

    return () => {
      mediaQuery.removeEventListener?.('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

export default function IntroLoader({ onFinish }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isLeaving, setIsLeaving] = useState(false);

  const timings = useMemo(() => {
    const visibleMs = prefersReducedMotion ? 300 : 1300;
    const exitMs = prefersReducedMotion ? 200 : 550;
    return { visibleMs, exitMs };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const t1 = window.setTimeout(() => setIsLeaving(true), timings.visibleMs);
    const t2 = window.setTimeout(() => onFinish?.(), timings.visibleMs + timings.exitMs);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onFinish, timings.exitMs, timings.visibleMs]);

  return (
    <div
      className={`intro-loader${isLeaving ? ' intro-loader--leave' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Cargando"
    >
      <div className="intro-loader__backdrop" />

      <div className="intro-loader__content">
        <div className="intro-loader__logoWrap" aria-hidden="true">
          <div className="intro-loader__ring" />
          <div className="brand-logo" style={{ width: 54, height: 54 }}>
            <img className="brand-logo__img brand-logo__img--dark intro-loader__logo" src={logoBlanco} alt="" />
            <img className="brand-logo__img brand-logo__img--light intro-loader__logo" src={logoNegro} alt="" />
          </div>
        </div>

        <div className="intro-loader__text">
          <div className="intro-loader__brand">DATA PHE</div>
          <div className="intro-loader__tag">Inicializando experiencia</div>
        </div>

        <div className="intro-loader__bar" aria-hidden="true">
          <div className="intro-loader__barFill" />
        </div>
      </div>
    </div>
  );
}
