'use client';
import React from 'react';

export function GlassCard({ children, padding = 28, glow = false, hoverable = false, radius = 'var(--radius-xl)', style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return React.createElement('div', { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { position: 'relative', padding, borderRadius: radius, background: hover && hoverable ? 'var(--surface-glass-strong)' : 'var(--surface-glass)',
      border: '1px solid var(--glass-border)', backdropFilter: 'blur(var(--glass-blur)) saturate(160%)', WebkitBackdropFilter: 'blur(var(--glass-blur)) saturate(160%)',
      boxShadow: (glow ? '0 30px 80px -30px var(--glow-a),' : '') + 'var(--shadow-md),var(--shadow-inset-top)',
      transform: hover && hoverable ? 'translateY(-3px)' : 'none',
      transition: 'transform var(--duration-base) var(--ease-out),background var(--duration-base) var(--ease-out),box-shadow var(--duration-base) var(--ease-out)',
      ...style }, ...rest }, children);
}
