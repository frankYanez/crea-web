'use client';
import React from 'react';

export function Tag({ children, active = false, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const interactive = !!onClick;
  return React.createElement(interactive ? 'button' : 'span', { onClick, onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap', padding: '8px 14px', borderRadius: 'var(--radius-pill)', cursor: interactive ? 'pointer' : 'default',
      font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)',
      background: active ? 'var(--text-strong)' : hover ? 'var(--surface-raised)' : 'transparent',
      color: active ? 'var(--bg-page)' : 'var(--text-body)',
      border: '1px solid ' + (active ? 'transparent' : 'var(--border-subtle)'),
      transition: 'all var(--duration-fast) var(--ease-out)', ...style }, ...rest }, children);
}
