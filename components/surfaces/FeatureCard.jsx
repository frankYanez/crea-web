'use client';
import React from 'react';

export function FeatureCard({ icon, kicker, title, children, tone = 'surface', style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const glass = tone === 'glass';
  return React.createElement('article', { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { display: 'grid', gap: 14, padding: '28px', borderRadius: 'var(--radius-xl)',
      background: glass ? 'var(--surface-glass)' : 'var(--surface-card)',
      backdropFilter: glass ? 'blur(var(--glass-blur)) saturate(160%)' : undefined, WebkitBackdropFilter: glass ? 'blur(var(--glass-blur))' : undefined,
      border: '1px solid ' + (glass ? 'var(--glass-border)' : 'var(--border-subtle)'),
      boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)', transform: hover ? 'translateY(-3px)' : 'none',
      transition: 'transform var(--duration-base) var(--ease-out),box-shadow var(--duration-base) var(--ease-out)', ...style }, ...rest },
    icon ? React.createElement('span', { style: { width: 46, height: 46, borderRadius: 'var(--radius-md)', display: 'grid', placeItems: 'center',
      background: 'var(--accent-soft)', color: 'var(--text-accent)', border: '1px solid var(--accent-soft-border)' } }, icon) : null,
    kicker ? React.createElement('span', { style: { font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--text-muted)' } }, kicker) : null,
    React.createElement('h3', { style: { font: 'var(--type-title)', color: 'var(--text-strong)', letterSpacing: 'var(--tracking-tight)', margin: 0 } }, title),
    React.createElement('div', { style: { font: 'var(--type-body)', color: 'var(--text-muted)' } }, children));
}
