import React from 'react';

export function PhoneMockup({ children, width = 280, tone = 'dark', statusBar = true, time = '9:41', style, ...rest }) {
  const dark = tone === 'dark';
  const h = Math.round(width * 2.03);
  return React.createElement('div', { style: { width, height: h, borderRadius: width * .14, padding: 10, flexShrink: 0,
    background: dark ? 'linear-gradient(160deg,#20293D,#0A1120)' : 'linear-gradient(160deg,#F4F7FB,#D2DAE8)',
    boxShadow: 'var(--shadow-lg),inset 0 1px 0 rgba(255,255,255,.22)',
    border: '1px solid ' + (dark ? 'rgba(255,255,255,.12)' : 'var(--border-strong)'), ...style }, ...rest },
    React.createElement('div', { style: { position: 'relative', width: '100%', height: '100%', borderRadius: width * .11, overflow: 'hidden',
      background: dark ? 'var(--ink-950)' : 'var(--white)' } },
      statusBar ? React.createElement('div', { style: { position: 'absolute', top: 0, left: 0, right: 0, height: 38, zIndex: 3, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 18px', font: 'var(--type-label)', color: dark ? '#fff' : 'var(--ink-950)', pointerEvents: 'none' } },
        React.createElement('span', null, time),
        React.createElement('span', { style: { width: width * .3, height: 20, borderRadius: 'var(--radius-pill)', background: dark ? '#000' : 'var(--ink-950)', position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 6 } }),
        React.createElement('span', { style: { letterSpacing: '.06em' } }, '▮▮▮')) : null,
      React.createElement('div', { style: { position: 'absolute', inset: 0, paddingTop: statusBar ? 38 : 0, overflow: 'hidden' } }, children)));
}
