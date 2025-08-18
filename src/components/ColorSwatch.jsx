import React from 'react';

export default function ColorSwatch({ color, name, onClick }) {
  return (
    <div 
      className="color-swatch" 
      onClick={onClick}
      style={{ 
        backgroundColor: `rgb(${color.value})`,
        background: `${color.value}`,
        '--swatch-glow': `rgba(${color.value}, 0.5)`
      }}
      title={name}
    >
      <div className="color-name">{color.name}</div>
    </div>
  );
}