'use client';
import React from 'react';
import { Icon } from '../brand/Icon';

export function ThemeToggle({ theme = 'light', onChange, style, ...rest }) {
  const dark = theme === 'dark';
  return React.createElement('button', { 'aria-label': dark ? 'Activar modo claro' : 'Activar modo oscuro', 'aria-pressed': dark,
    onClick: () => onChange && onChange(dark ? 'light' : 'dark'),
    style: { width: 64, height: 34, padding: 3, borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', cursor: 'pointer',
      background: 'var(--surface-glass)', border: '1px solid var(--glass-border)',
      backdropFilter: 'blur(var(--glass-blur))', WebkitBackdropFilter: 'blur(var(--glass-blur))', ...style }, ...rest },
    React.createElement('span', { style: { width: 28, height: 28, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 13,
      background: dark ? 'var(--accent)' : 'var(--white)', color: dark ? 'var(--accent-contrast)' : 'var(--ink-950)',
      boxShadow: 'var(--shadow-sm)', transform: 'translateX(' + (dark ? 30 : 0) + 'px)',
      transition: 'transform var(--duration-base) var(--ease-spring),background var(--duration-base) var(--ease-out)' } }, React.createElement(Icon, { name: dark ? 'moon' : 'sun', size: 15, stroke: 2 })));
}
