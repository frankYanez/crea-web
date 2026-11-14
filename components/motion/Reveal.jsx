'use client';
import React from 'react';
import { motion } from 'motion/react';

export const EASE_PREMIUM = [0.16, 1, 0.3, 1];

// shift: px (number) or any CSS length ('64px'); CSS-variable strings fall back to the default
const toShift = s => (typeof s === 'number' ? s : typeof s === 'string' && !s.startsWith('var(') ? s : 28);

export function Reveal({ children, delay = 0, shift, as = 'div', once = true, style, ...rest }) {
  const Tag = motion[as] || motion.div;
  const y = toShift(shift);
  return React.createElement(Tag, {
    initial: { opacity: 0, y, scale: 0.97, filter: 'blur(10px)' },
    whileInView: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
    viewport: { once, margin: '0px 0px -6% 0px' },
    transition: { duration: 1, ease: EASE_PREMIUM, delay: delay / 1000 },
    style, ...rest }, children);
}
