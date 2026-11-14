import React from 'react';

export function StatBlock({ value, label, suffix, align = 'left', style, ...rest }) {
  return React.createElement('div', { style: { display: 'grid', gap: 6, textAlign: align, ...style }, ...rest },
    React.createElement('span', { style: { fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-display-2)',
      lineHeight: 'var(--leading-snug)', letterSpacing: 'var(--tracking-tighter)', color: 'var(--text-strong)' } }, value,
      suffix ? React.createElement('span', { style: { color: 'var(--text-accent)' } }, suffix) : null),
    React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' } }, label));
}
