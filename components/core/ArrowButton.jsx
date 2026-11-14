'use client';
import React from 'react';
import { Icon } from '../brand/Icon';

export function ArrowButton({ direction = 'right', variant = 'accent', size = 42, label, disabled = false, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const skins = { accent: { background: disabled ? 'var(--surface-raised)' : hover ? 'var(--accent-hover)' : 'var(--accent)', color: disabled ? 'var(--text-muted)' : 'var(--accent-contrast)', border: '1px solid transparent' },
    outline: { background: hover ? 'var(--accent-soft)' : 'transparent', color: 'var(--text-strong)', border: '1px solid var(--border-strong)' },
    surface: { background: hover ? 'var(--surface-raised)' : 'var(--surface-card)', color: 'var(--text-strong)', border: '1px solid var(--border-subtle)' },
    glass: { background: hover ? 'var(--surface-glass-strong)' : 'var(--surface-glass)', color: 'var(--text-strong)', border: '1px solid var(--glass-border)', backdropFilter: 'blur(var(--glass-blur))', WebkitBackdropFilter: 'blur(var(--glass-blur))' } };
  const glyph = React.createElement(Icon, { name: 'arrow-' + (['left', 'up', 'down'].includes(direction) ? direction : 'right'), size: Math.round(size * .42), stroke: 2 });
  return React.createElement('button', { 'aria-label': label || ('Ir ' + direction), disabled, onClick,
    onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { width: size, height: size, borderRadius: '50%', display: 'inline-grid', placeItems: 'center', flexShrink: 0,
      fontSize: size * .4, fontFamily: 'var(--font-sans)', lineHeight: 1, cursor: disabled ? 'not-allowed' : 'pointer',
      transform: hover && !disabled ? 'translateX(2px)' : 'none',
      transition: 'all var(--duration-fast) var(--ease-out)', ...skins[variant], ...style }, ...rest }, glyph);
}
