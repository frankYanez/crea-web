import React from 'react';

export function HandNote({ children, rotate = 8, align = 'left', style, ...rest }) {
  return React.createElement('span', { className: 'crea-handnote', style: { display: 'block', font: 'var(--type-hand)', color: 'var(--slate-400)',
    textTransform: 'uppercase', letterSpacing: '.04em', textAlign: align, transform: 'rotate(' + rotate + 'deg)',
    whiteSpace: 'pre-line', pointerEvents: 'none', ...style }, ...rest }, children);
}
