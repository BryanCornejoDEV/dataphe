import React from 'react';

export default function Card({
  children,
  className = '',
  as = 'div',
  interactive = false,
  style,
  ...props
}) {
  const classes = `feature-card${interactive ? ' card-hover' : ''}${className ? ` ${className}` : ''}`;

  return React.createElement(
    as,
    {
      className: classes,
      style,
      ...props,
    },
    children
  );
}
