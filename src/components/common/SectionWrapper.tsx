import React from 'react';

const themeClasses = {
  obsidian: 'section-obsidian',
  forest: 'section-forest',
  mint: 'section-mint',
  paper: 'section-paper',
};

export default function SectionWrapper({ theme = 'paper', children, className = '', id }) {
  return (
    <section
      id={id}
      className={`${themeClasses[theme]} transition-colors duration-700 ease-in-out ${className}`}
    >
      {children}
    </section>
  );
}