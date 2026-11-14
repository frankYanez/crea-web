import React from 'react';
import { Icon } from '../brand/Icon';

export function PlanCard({ name, price, period = '/mes', description, features = [], cta = 'Empezar', featured = false, onCta, style, ...rest }) {
  return React.createElement('article', { style: { position: 'relative', display: 'grid', gap: 20, padding: '32px 28px', borderRadius: 'var(--radius-xl)',
    background: featured ? 'var(--gradient-ink)' : 'var(--surface-card)', color: featured ? 'var(--white)' : 'var(--text-body)',
    border: '1px solid ' + (featured ? 'transparent' : 'var(--border-subtle)'),
    boxShadow: featured ? 'var(--shadow-lg),0 40px 90px -40px var(--glow-a)' : 'var(--shadow-sm)', ...style }, ...rest },
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } },
      React.createElement('span', { style: { font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: featured ? 'var(--cyan-300)' : 'var(--text-accent)' } }, name),
      featured ? React.createElement('span', { style: { padding: '5px 10px', borderRadius: 'var(--radius-pill)', background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.18)', font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: '#fff' } }, 'más elegido') : null),
    React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: 6 } },
      React.createElement('span', { style: { fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-display-2)', letterSpacing: 'var(--tracking-tight)', color: featured ? '#fff' : 'var(--text-strong)' } }, price),
      React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: featured ? 'var(--slate-400)' : 'var(--text-muted)' } }, period)),
    description ? React.createElement('p', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: featured ? 'var(--slate-300)' : 'var(--text-muted)', margin: 0 } }, description) : null,
    React.createElement('ul', { style: { display: 'grid', gap: 11, listStyle: 'none', margin: 0, padding: 0 } },
      features.map((ft, i) => React.createElement('li', { key: i, style: { display: 'flex', gap: 10, alignItems: 'flex-start', font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: featured ? 'var(--slate-200)' : 'var(--text-body)' } },
        React.createElement('span', { style: { color: featured ? 'var(--cyan-400)' : 'var(--accent)', display: 'inline-flex', marginTop: 3 } }, React.createElement(Icon, { name: 'arrow-right', size: 16, stroke: 2.2 })), ft))),
    React.createElement('button', { onClick: onCta, style: { marginTop: 4, minHeight: 46, borderRadius: 'var(--radius-md)', cursor: 'pointer',
      background: featured ? 'var(--white)' : 'var(--accent)', color: featured ? 'var(--ink-950)' : 'var(--accent-contrast)', border: 'none',
      font: 'var(--type-body)', fontWeight: 'var(--weight-semibold)', boxShadow: featured ? 'none' : '0 8px 22px -10px rgba(31,99,245,.6)' } }, cta));
}
