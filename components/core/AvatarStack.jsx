import React from 'react';
import { Icon } from '../brand/Icon';

export function AvatarStack({ people = [], size = 38, title, subtitle, showArrow = true, style, ...rest }) {
  return React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, ...style }, ...rest },
    React.createElement('div', { style: { display: 'flex' } },
      people.map((p, i) => React.createElement('span', { key: i, title: p.name,
        style: { width: size, height: size, borderRadius: '50%', marginLeft: i ? -size * 0.32 : 0, zIndex: people.length - i,
          display: 'grid', placeItems: 'center', overflow: 'hidden',
          border: '2px solid var(--bg-page)', background: p.src ? 'var(--surface-raised)' : 'var(--ink-700)',
          color: 'var(--white)', font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: size * .36, fontWeight: 700 } },
        p.src ? React.createElement('img', { src: p.src, alt: p.name || '', style: { width: '100%', height: '100%', objectFit: 'cover' } })
          : (p.initials || (p.name || '?').slice(0, 1).toUpperCase()))),
      showArrow ? React.createElement('span', { style: { width: size, height: size, borderRadius: '50%', marginLeft: -size * 0.32,
        display: 'grid', placeItems: 'center', background: 'var(--accent)', color: 'var(--accent-contrast)',
        border: '2px solid var(--bg-page)', fontSize: size * .38, zIndex: 0 } }, React.createElement(Icon, { name: 'arrow-right', size: Math.round(size * .45), stroke: 2 })) : null),
    (title || subtitle) ? React.createElement('span', { style: { display: 'grid', gap: 2 } },
      title ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-strong)' } }, title) : null,
      subtitle ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' } }, subtitle) : null) : null);
}
