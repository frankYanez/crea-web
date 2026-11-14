'use client';
import React from 'react';

export function Dots({ count = 4, active = 0, onSelect, style, ...rest }) {
  return React.createElement('div', { style: { display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', ...style }, ...rest },
    Array.from({ length: count }, (_, i) => React.createElement('button', { key: i, 'aria-label': 'Ir a ' + (i + 1), 'aria-current': i === active,
      onClick: onSelect ? () => onSelect(i) : undefined,
      style: { width: i === active ? 22 : 8, height: 8, borderRadius: 'var(--radius-pill)', border: 'none', padding: 0,
        cursor: onSelect ? 'pointer' : 'default', background: i === active ? 'var(--accent)' : 'var(--border-strong)',
        transition: 'all var(--duration-base) var(--ease-out)' } })));
}
