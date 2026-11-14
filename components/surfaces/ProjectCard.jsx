'use client';
import React from 'react';
import { ArrowButton } from '../core/ArrowButton';

export function ProjectCard({ image, name, type, onOpen, height = 190, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return React.createElement('article', { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--surface-raised)',
      border: '1px solid ' + (hover ? 'var(--accent-soft-border)' : 'var(--border-subtle)'),
      transform: hover ? 'translateY(-3px)' : 'none', boxShadow: hover ? 'var(--shadow-md)' : 'none',
      transition: 'all var(--duration-base) var(--ease-out)', ...style }, ...rest },
    React.createElement('div', { style: { height, background: 'var(--ink-900)', display: 'grid', placeItems: 'center', overflow: 'hidden' } },
      image ? React.createElement('img', { src: image, alt: name, style: { width: '100%', height: '100%', objectFit: 'cover',
        transform: hover ? 'scale(1.04)' : 'none', transition: 'transform var(--duration-slow) var(--ease-out)' } }) : null),
    React.createElement('div', { style: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: '34px 18px 16px',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12,
      background: 'linear-gradient(180deg,transparent,rgba(7,10,17,.88) 55%)' } },
      React.createElement('span', { style: { display: 'grid', gap: 2 } },
        React.createElement('span', { style: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-subtitle)', letterSpacing: 'var(--tracking-tight)', color: 'var(--white)' } }, name),
        React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--slate-400)' } }, type)),
      React.createElement(ArrowButton, { variant: hover ? 'accent' : 'glass', size: 36, onClick: onOpen, label: 'Ver ' + name })));
}
