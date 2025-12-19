import React, { useCallback, useEffect, useMemo, useState } from 'react';

export default function Reveal({
  children,
  className = '',
  as = 'div',
  delayMs = 0,
  once = true,
  rootMargin = '0px 0px -10% 0px',
}) {
  const [element, setElement] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const setRef = useCallback((node) => {
    setElement(node);
  }, []);

  const style = useMemo(
    () => ({ '--reveal-delay': `${Math.max(0, delayMs)}ms` }),
    [delayMs]
  );

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { root: null, rootMargin, threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, once, rootMargin]);

  return React.createElement(
    as,
    {
      ref: setRef,
      style,
      className: `reveal${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`,
    },
    children
  );
}
