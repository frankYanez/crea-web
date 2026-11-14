'use client';
import React from 'react';
import { ArrowButton } from '../core/ArrowButton';

export function ServiceCard({ icon, title, description, onOpen, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return React.createElement('article', { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { position: 'relative', display: 'grid', gridTemplateRows: 'auto 1fr auto', gap: 18, padding: 24, minHeight: 200,
      borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)',
      border: '1px solid ' + (hover ? 'var(--accent-soft-border)' : 'var(--border-subtle)'),
      boxShadow: hover ? 'var(--shadow-md)' : 'none', transform: hover ? 'translateY(-3px)' : 'none',
      transition: 'transform var(--duration-base) var(--ease-out),border-color var(--duration-base) var(--ease-out),box-shadow var(--duration-base) var(--ease-out)', ...style }, ...rest },
    React.createElement('span', { style: { color: 'var(--accent)', display: 'flex' } }, icon),
    React.createElement('h3', { style: { font: 'var(--type-title)', color: 'var(--text-strong)', letterSpacing: 'var(--tracking-tight)', margin: 0, alignSelf: 'end' } }, title),
    React.createElement('div', { style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 } },
      React.createElement('p', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', margin: 0, maxWidth: '22ch' } }, description),
      React.createElement(ArrowButton, { variant: hover ? 'accent' : 'surface', size: 38, onClick: onOpen, label: 'Ver ' + title })));
}
