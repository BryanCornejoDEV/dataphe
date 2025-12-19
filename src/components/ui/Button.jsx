import React from 'react';
import './Button.css'; // Importamos el archivo CSS creado arriba

const Button = ({ 
  children, 
  variant = 'primary', // 'primary' | 'outline'
  onClick, 
  type = 'button',
  className = '',
  href,
  target,
  rel
}) => {
  
  // Determinamos la clase basada en la variante
  const variantClass = variant === 'outline' ? 'btn-outline' : 'btn-primary';

  const classes = `btn ${variantClass} ${className}`;

  if (href) {
    const safeRel = target === '_blank' ? (rel ?? 'noreferrer') : rel;
    return (
      <a className={classes} href={href} target={target} rel={safeRel}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;