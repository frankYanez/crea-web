'use client';
import React from 'react';
import { motion, useInView } from 'motion/react';
import { EASE_PREMIUM } from './Reveal';

export function AnimatedHeadline({ text, rotating, as = 'h1', accentFrom, style, ...rest }) {
  const words = String(text || '').split(' ');
  const [i, setI] = React.useState(0);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -6% 0px' });
  const Tag = motion[as] || motion.h1;

  React.useEffect(() => {
    if (!rotating || rotating.length < 2) return;
    const t = setInterval(() => setI(p => (p + 1) % rotating.length), 2600); return () => clearInterval(t);
  }, [rotating]);

  return React.createElement(Tag, { ref, style: { font: 'var(--type-hero)', letterSpacing: 'var(--tracking-tighter)', color: 'var(--text-strong)', margin: 0, ...style }, ...rest },
    React.createElement('style', null, '@keyframes crea-word-swap{0%{opacity:0;transform:translateY(.5em)}12%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-.4em)}}'),
    // each word rises out of its own mask (overflow clip) — the padding keeps descenders from being cut
    words.map((w, k) => React.createElement(React.Fragment, { key: k },
      React.createElement('span', { style: { display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '.14em', marginBottom: '-.14em' } },
        React.createElement(motion.span, {
          initial: { y: '115%', rotate: 3, opacity: 0 },
          animate: inView ? { y: '0%', rotate: 0, opacity: 1 } : undefined,
          transition: { duration: 1, ease: EASE_PREMIUM, delay: k * 0.07 },
          style: { display: 'inline-block', transformOrigin: 'left bottom', whiteSpace: 'pre',
            color: accentFrom != null && k >= accentFrom ? 'var(--accent)' : undefined } }, w)),
      k < words.length - 1 ? ' ' : null)),
    rotating && rotating.length ? React.createElement('span', { style: { display: 'block', position: 'relative', minHeight: '1.05em' } },
      React.createElement('span', { key: i, style: { display: 'inline-block', color: 'var(--accent)',
        animation: 'crea-word-swap 2.6s var(--ease-out) both' } }, rotating[i])) : null);
}
