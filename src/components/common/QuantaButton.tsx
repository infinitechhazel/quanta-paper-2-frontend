import React from 'react';
import Link from 'next/link';

export default function QuantaButton({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  className = '',
  ariaLabel,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-heading font-semibold text-base px-7 py-3.5 rounded transition-all duration-300 focus-visible:outline-2 focus-visible:outline-chlorophyll focus-visible:outline-offset-4';

  const variants = {
    primary:
      'bg-chlorophyll text-white hover:bg-[#15803D] hover:shadow-lg hover:shadow-chlorophyll/20 active:scale-[0.98]',
    secondary:
      'border-2 border-current bg-transparent hover:bg-white/10 active:scale-[0.98]',
    ghost:
      'bg-transparent hover:bg-white/5 active:scale-[0.98]',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link href={to} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}