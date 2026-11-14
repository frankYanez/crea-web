'use client';
import React from 'react';

export function Switch({ checked = false, onChange, label, style, ...rest }) {
  return React.createElement('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 12, cursor: 'pointer', ...style } },
    React.createElement('span', { role: 'switch', 'aria-checked': checked, tabIndex: 0,
      onClick: () => onChange && onChange(!checked),
      onKeyDown: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onChange && onChange(!checked) } },
      style: { width: 46, height: 26, borderRadius: 'var(--radius-pill)', padding: 3, display: 'flex', alignItems: 'center',
        background: checked ? 'var(--accent)' : 'var(--border-strong)', transition: 'background var(--duration-base) var(--ease-out)' }, ...rest },
      React.createElement('span', { style: { width: 20, height: 20, borderRadius: '50%', background: 'var(--white)', boxShadow: 'var(--shadow-sm)',
        transform: 'translateX(' + (checked ? 20 : 0) + 'px)', transition: 'transform var(--duration-base) var(--ease-spring)' } })),
    label ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-body)' } }, label) : null);
}
