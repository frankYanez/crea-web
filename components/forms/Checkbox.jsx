'use client';
import React from 'react';

export function Checkbox({ checked = false, onChange, label, style, ...rest }) {
  return React.createElement('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer', ...style } },
    React.createElement('span', { role: 'checkbox', 'aria-checked': checked, tabIndex: 0, onClick: () => onChange && onChange(!checked),
      onKeyDown: e => { if (e.key === ' ') { e.preventDefault(); onChange && onChange(!checked) } },
      style: { width: 20, height: 20, borderRadius: 'var(--radius-xs)', display: 'grid', placeItems: 'center',
        background: checked ? 'var(--accent)' : 'var(--surface-card)', border: '1px solid ' + (checked ? 'transparent' : 'var(--border-strong)'),
        color: 'var(--accent-contrast)', fontSize: 12, fontWeight: 700, transition: 'all var(--duration-fast) var(--ease-out)' }, ...rest }, checked ? '✓' : ''),
    label ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-body)' } }, label) : null);
}
