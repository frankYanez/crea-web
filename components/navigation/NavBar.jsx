'use client';
import React from 'react';

export function NavBar({ logo, links = [], activeHref, cta, right, onNavigate, style, ...rest }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return React.createElement('header', { style: { position: 'sticky', top: 0, zIndex: 40,
    background: scrolled ? 'var(--surface-glass)' : 'transparent',
    backdropFilter: scrolled ? 'blur(var(--glass-blur)) saturate(170%)' : 'none', WebkitBackdropFilter: scrolled ? 'blur(var(--glass-blur)) saturate(170%)' : 'none',
    borderBottom: '1px solid ' + (scrolled ? 'var(--glass-border)' : 'transparent'),
    transition: 'all var(--duration-base) var(--ease-out)', ...style }, ...rest },
    React.createElement('nav', { style: { maxWidth: 'var(--container)', margin: '0 auto', padding: '14px var(--gutter)', display: 'flex', alignItems: 'center', gap: 'var(--space-8)' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', flexShrink: 0 } }, logo),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 4, marginRight: 'auto' } },
        links.map(l => React.createElement('a', { key: l.href, href: l.href,
          onClick: onNavigate ? e => { e.preventDefault(); onNavigate(l.href) } : undefined,
          style: { padding: '8px 14px', borderRadius: 'var(--radius-sm)', font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)',
            color: activeHref === l.href ? 'var(--text-strong)' : 'var(--text-muted)', textDecoration: 'none',
            background: activeHref === l.href ? 'var(--surface-raised)' : 'transparent',
            transition: 'all var(--duration-fast) var(--ease-out)' } }, l.label))),
      right, cta));
}
