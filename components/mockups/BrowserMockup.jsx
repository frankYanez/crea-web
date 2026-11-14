import React from 'react';

export function BrowserMockup({ url = 'crea.software', children, tone = 'light', shadow = true, style, ...rest }) {
  const dark = tone === 'dark';
  return React.createElement('div', { style: { borderRadius: 'var(--radius-lg)', overflow: 'hidden',
    border: '1px solid ' + (dark ? 'rgba(255,255,255,.12)' : 'var(--border-subtle)'),
    background: dark ? 'var(--ink-900)' : 'var(--white)',
    boxShadow: shadow ? 'var(--shadow-lg)' : 'none', ...style }, ...rest },
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
      background: dark ? 'var(--ink-800)' : 'var(--slate-50)', borderBottom: '1px solid ' + (dark ? 'rgba(255,255,255,.08)' : 'var(--border-subtle)') } },
      React.createElement('span', { style: { display: 'flex', gap: 6 } },
        ['#E5484D', '#E8A33D', '#17B87A'].map(c => React.createElement('span', { key: c, style: { width: 10, height: 10, borderRadius: '50%', background: c, opacity: .85 } }))),
      React.createElement('span', { style: { flex: 1, textAlign: 'center', font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-wide)',
        color: dark ? 'var(--slate-400)' : 'var(--text-muted)', background: dark ? 'rgba(255,255,255,.05)' : 'var(--white)',
        border: '1px solid ' + (dark ? 'rgba(255,255,255,.07)' : 'var(--border-subtle)'), borderRadius: 'var(--radius-pill)', padding: '5px 12px', maxWidth: 280, margin: '0 auto' } }, url)),
    React.createElement('div', { style: { position: 'relative' } }, children));
}
