'use client';
import React from 'react';
import { LOGO_VIEWBOX, LOGO_WORD_VIEWBOX, LOGO_SYMBOL, LOGO_WORD, LOGO_DOT } from './logoPaths';

const NAVY = '#001c57', CYAN = '#35d6e0';

// tone: 'light' = all white (dark backgrounds) · 'dark' = full-color brand logo (light backgrounds)
// variant: 'full' = symbol + wordmark (stacked) · 'wordmark' = CREA lettering only
export function Logo({ tone = 'light', size = 34, variant = 'full', tagline, style, ...rest }) {
  const mono = tone === 'light';
  const full = variant === 'full';
  const h = full ? size * 2.6 : size;
  const e = React.createElement;
  const uid = React.useId().replace(/:/g, '');
  const paint = (i, color) => (mono ? '#fff' : color ?? `url(#${uid}-${i})`);
  return e('span', { style: { display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10, lineHeight: 1, ...style }, ...rest },
    e('svg', { viewBox: full ? LOGO_VIEWBOX : LOGO_WORD_VIEWBOX, height: h, role: 'img', 'aria-label': 'CREA', style: { display: 'block', width: 'auto' } },
      !mono && e('defs', null, LOGO_SYMBOL.map((g, i) => e('linearGradient', { key: i, id: `${uid}-${i}`, gradientUnits: 'userSpaceOnUse', x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2 },
        e('stop', { offset: 0, stopColor: '#0063d4' }), e('stop', { offset: 1, stopColor: CYAN })))),
      full && LOGO_SYMBOL.map((g, i) => e('path', { key: 's' + i, d: g.d, fill: paint(i) })),
      LOGO_WORD.map((d, i) => e('path', { key: 'w' + i, d, fill: paint(0, NAVY) })),
      LOGO_DOT.map((d, i) => e('path', { key: 'd' + i, d, fill: paint(0, CYAN) }))),
    tagline ? e('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--type-label)',
      fontFamily: 'var(--font-display)',
      letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--slate-400)' } },
      e('span', { style: { width: 16, height: 2, background: 'var(--accent)', borderRadius: 2 } }), tagline) : null);
}
