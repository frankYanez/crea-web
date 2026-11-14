'use client';
import React from 'react';

export function IconButton({ children, label, variant = 'secondary', size = 40, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const skins = { secondary: { background: hover ? 'var(--surface-raised)' : 'var(--surface-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-strong)' },
    glass: { background: hover ? 'var(--surface-glass-strong)' : 'var(--surface-glass)', border: '1px solid var(--glass-border)', color: 'var(--text-strong)', backdropFilter: 'blur(var(--glass-blur))', WebkitBackdropFilter: 'blur(var(--glass-blur))' },
    ghost: { background: hover ? 'var(--accent-soft)' : 'transparent', border: '1px solid transparent', color: 'var(--text-body)' },
    accent: { background: hover ? 'var(--accent-hover)' : 'var(--accent)', border: '1px solid transparent', color: 'var(--accent-contrast)' } };
  return React.createElement('button', { 'aria-label': label, onClick, onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-sm)',
      cursor: 'pointer', transition: 'all var(--duration-fast) var(--ease-out)', ...skins[variant], ...style }, ...rest }, children);
}
