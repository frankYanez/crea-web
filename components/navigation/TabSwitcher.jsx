'use client';
import React from 'react';

export function TabSwitcher({ tabs = [], value, onChange, style, ...rest }) {
  const active = value != null ? value : (tabs[0] && tabs[0].id);
  return React.createElement('div', { role: 'tablist', style: { display: 'inline-flex', gap: 4, padding: 5, borderRadius: 'var(--radius-pill)',
    background: 'var(--surface-glass)', border: '1px solid var(--glass-border)',
    backdropFilter: 'blur(var(--glass-blur))', WebkitBackdropFilter: 'blur(var(--glass-blur))', ...style }, ...rest },
    tabs.map(t => {
      const on = t.id === active;
      return React.createElement('button', { key: t.id, role: 'tab', 'aria-selected': on, onClick: () => onChange && onChange(t.id),
        style: { padding: '9px 18px', borderRadius: 'var(--radius-pill)', border: 'none', cursor: 'pointer',
          font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)',
          background: on ? 'var(--text-strong)' : 'transparent', color: on ? 'var(--bg-page)' : 'var(--text-muted)',
          transition: 'all var(--duration-base) var(--ease-out)' } }, t.label);
    }));
}
