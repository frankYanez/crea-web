import React from 'react';

export function SectionHeading({ eyebrow, title, lead, align = 'left', accent, action, style, ...rest }) {
  const center = align === 'center';
  return React.createElement('div', { style: { display: 'grid', gap: 16, maxWidth: center ? 760 : 680,
    margin: center ? '0 auto' : undefined, textAlign: center ? 'center' : 'left', justifyItems: center ? 'center' : 'start', ...style }, ...rest },
    eyebrow ? React.createElement('span', { style: { font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--text-accent)' } }, eyebrow) : null,
    React.createElement('h2', { style: { font: 'var(--type-display)', letterSpacing: 'var(--tracking-tight)', color: 'var(--text-strong)', margin: 0 } },
      title, accent ? React.createElement('span', { style: { background: 'var(--gradient-text)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } }, ' ' + accent) : null),
    lead ? React.createElement('p', { style: { font: 'var(--type-lead)', color: 'var(--text-muted)', margin: 0 } }, lead) : null,
    action);
}
