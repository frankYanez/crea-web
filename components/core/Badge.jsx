import React from 'react';

const BADGE_TONES = { accent: { bg: 'var(--accent-soft)', fg: 'var(--text-accent)', bd: 'var(--accent-soft-border)' },
  neutral: { bg: 'var(--surface-raised)', fg: 'var(--text-body)', bd: 'var(--border-subtle)' },
  success: { bg: 'rgba(23,184,122,.12)', fg: 'var(--success)', bd: 'rgba(23,184,122,.28)' },
  glass: { bg: 'var(--surface-glass)', fg: 'var(--text-strong)', bd: 'var(--glass-border)' } };
export function Badge({ children, tone = 'accent', dot = false, style, ...rest }) {
  const t = BADGE_TONES[tone] || BADGE_TONES.accent;
  return React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 12px', borderRadius: 'var(--radius-pill)',
    background: t.bg, color: t.fg, border: '1px solid ' + t.bd, font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase',
    backdropFilter: tone === 'glass' ? 'blur(var(--glass-blur))' : undefined, ...style }, ...rest },
    dot ? React.createElement('span', { style: { width: 6, height: 6, borderRadius: '50%', background: 'currentColor', boxShadow: '0 0 0 3px color-mix(in oklab,currentColor 22%,transparent)' } }) : null,
    children);
}
