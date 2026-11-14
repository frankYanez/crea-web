import React from 'react';

export function StepItem({ index, icon, title, description, style, ...rest }) {
  return React.createElement('div', { style: { display: 'flex', gap: 14, alignItems: 'flex-start', ...style }, ...rest },
    React.createElement('span', { style: { width: 46, height: 46, minWidth: 46, borderRadius: 'var(--radius-md)', display: 'grid', placeItems: 'center',
      background: 'var(--accent)', color: 'var(--accent-contrast)', boxShadow: '0 8px 24px -12px rgba(22,104,255,.8)' } }, icon),
    React.createElement('span', { style: { display: 'grid', gap: 3 } },
      React.createElement('span', { style: { font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', color: 'var(--text-muted)' } }, index),
      React.createElement('span', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-subtitle)', letterSpacing: 'var(--tracking-tight)', color: 'var(--text-strong)' } }, title),
      React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', maxWidth: '20ch' } }, description)));
}
