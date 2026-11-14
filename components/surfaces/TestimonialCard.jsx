import React from 'react';

export function TestimonialCard({ quote, name, role, avatar, initials, style, ...rest }) {
  return React.createElement('article', { style: { display: 'flex', gap: 18, padding: 20, borderRadius: 'var(--radius-lg)',
    background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', ...style }, ...rest },
    React.createElement('span', { style: { width: 96, minWidth: 96, alignSelf: 'stretch', borderRadius: 'var(--radius-md)', overflow: 'hidden',
      background: 'var(--ink-700)', display: 'grid', placeItems: 'center', color: 'var(--white)',
      fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26 } },
      avatar ? React.createElement('img', { src: avatar, alt: name || '', style: { width: '100%', height: '100%', objectFit: 'cover' } })
        : (initials || (name || '?').slice(0, 1).toUpperCase())),
    React.createElement('div', { style: { display: 'grid', gap: 14, alignContent: 'space-between' } },
      React.createElement('p', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-body)', margin: 0 } }, '“' + quote + '”'),
      React.createElement('span', { style: { display: 'grid', gap: 2 } },
        React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-strong)' } }, name),
        React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' } }, role))));
}
