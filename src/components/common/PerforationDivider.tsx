import React from 'react';

export default function PerforationDivider({ theme = 'light' }) {
  const color = theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(6,44,34,0.12)';
  return (
    <div
      className="w-full my-0"
      style={{
        borderTop: `2px dashed ${color}`,
      }}
      role="separator"
      aria-hidden="true"
    />
  );
}