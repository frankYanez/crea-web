'use client';
import React from 'react';
import { ArrowButton } from '../core/ArrowButton';

// The artwork is the hero of the card: big, anchored to the bottom and allowed to bleed past the edges.
// imageScale tunes each mockup (the cropped PNGs have different aspect ratios).
export function ServiceShowcaseCard({ index, icon, title, description, image, imageAlt, imageScale = 1, imageHeight = '64%', active = false, onOpen, height = 400, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const on = active || hover;
  return React.createElement('article', { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { position: 'relative', overflow: 'hidden', height, borderRadius: 'var(--radius-lg)',
      background: on ? 'linear-gradient(180deg,rgba(22,104,255,.14),rgba(7,10,17,.30))' : 'var(--surface-card)',
      border: '1px solid ' + (on ? 'var(--accent)' : 'var(--border-subtle)'),
      boxShadow: on ? '0 0 0 1px rgba(22,104,255,.35),0 34px 80px -30px rgba(22,104,255,.65)' : 'none',
      transform: on ? 'translateY(-8px)' : 'none',
      transition: 'transform var(--duration-slow) var(--ease-premium),border-color var(--duration-base) var(--ease-out),box-shadow var(--duration-slow) var(--ease-out),background var(--duration-base) var(--ease-out)',
      ...style }, ...rest },
    // glow behind the artwork
    React.createElement('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'radial-gradient(70% 48% at 50% 88%,rgba(22,104,255,' + (on ? '.42' : '.2') + '),transparent 72%)',
      transition: 'background var(--duration-slow) var(--ease-out)' } }),
    image ? React.createElement('img', { src: image, alt: imageAlt || title,
      style: { position: 'absolute', left: '-4%', right: '-4%', bottom: '-2%', width: '108%', height: imageHeight, maxWidth: 'none', zIndex: 1,
        objectFit: 'contain', objectPosition: 'center bottom',
        transform: (on ? 'translateY(-6px) scale(' + imageScale * 1.06 + ')' : 'translateY(0) scale(' + imageScale + ')'), transformOrigin: 'center bottom',
        filter: 'drop-shadow(0 24px 40px rgba(0,0,0,.45))',
        transition: 'transform var(--duration-slow) var(--ease-premium)', pointerEvents: 'none' } }) : null,
    React.createElement('div', { style: { position: 'relative', zIndex: 2, padding: '22px 22px 0', display: 'grid', gap: 10, pointerEvents: 'none' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 } },
        React.createElement('span', { style: { fontFamily: 'var(--font-display)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: 'var(--tracking-label)', color: on ? 'var(--accent)' : 'var(--text-muted)', transition: 'color var(--duration-base) var(--ease-out)' } }, index),
        icon ? React.createElement('span', { style: { color: 'var(--accent)', display: 'flex' } }, icon) : null),
      React.createElement('h3', { style: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.4rem,1.95vw,1.95rem)', lineHeight: 1.04, letterSpacing: '-.03em',
        color: 'var(--text-strong)', margin: 0, maxWidth: '11ch' } }, title),
      description ? React.createElement('p', { style: { fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', lineHeight: 1.4, color: 'var(--text-muted)', margin: 0, maxWidth: '17ch' } }, description) : null),
    React.createElement(ArrowButton, { variant: on ? 'accent' : 'glass', size: 40, onClick: onOpen, label: 'Ver ' + title,
      style: { position: 'absolute', right: 18, bottom: 18, zIndex: 3 } }));
}
