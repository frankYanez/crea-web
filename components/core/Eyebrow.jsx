import React from 'react';

export function Eyebrow({ children, items, separator = '×', tone = 'accent', style, ...rest }) {
  const color = tone === 'accent' ? 'var(--accent)' : tone === 'muted' ? 'var(--slate-400)' : 'var(--white)';
  const parts = items && items.length ? items.reduce((acc, it, i) => {
    if (i) acc.push(React.createElement('span', { key: 's' + i, style: { opacity: .55 } }, separator));
    acc.push(React.createElement('span', { key: it }, it)); return acc;
  }, []) : children;
  return React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 10,
    font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color, ...style }, ...rest },
    React.createElement('span', { style: { width: 18, height: 2, borderRadius: 2, background: 'var(--accent)', flexShrink: 0 } }),
    parts);
}
