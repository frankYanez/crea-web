'use client';
import React from 'react';

const BTN_SIZES = { sm: { padding: '9px 18px', fontSize: 'var(--text-sm)', height: 38 }, md: { padding: '12px 24px', fontSize: 'var(--text-sm)', height: 46 }, lg: { padding: '15px 30px', fontSize: 'var(--text-body)', height: 54 } };

function btnVariantStyle(variant, hover) {
  if (variant === 'primary') return { background: hover ? 'var(--accent-hover)' : 'var(--accent)', color: 'var(--accent-contrast)', border: '1px solid transparent', boxShadow: hover ? 'var(--shadow-accent)' : '0 6px 20px -10px rgba(22,104,255,.65)' };
  if (variant === 'secondary') return { background: hover ? 'var(--surface-raised)' : 'var(--surface-card)', color: 'var(--text-strong)', border: '1px solid var(--border-strong)', boxShadow: 'none' };
  if (variant === 'inverse') return { background: hover ? 'var(--slate-100)' : 'var(--white)', color: 'var(--ink-950)', border: '1px solid transparent', boxShadow: 'var(--shadow-sm)' };
  if (variant === 'glass') return { background: hover ? 'var(--surface-glass-strong)' : 'var(--surface-glass)', color: 'var(--text-strong)', border: '1px solid var(--glass-border)', backdropFilter: 'blur(var(--glass-blur)) saturate(160%)', WebkitBackdropFilter: 'blur(var(--glass-blur)) saturate(160%)', boxShadow: 'var(--shadow-inset-top)' };
  return { background: 'transparent', color: hover ? 'var(--accent-hover)' : 'var(--text-accent)', border: '1px solid transparent', boxShadow: 'none' };
}

export function Button({ variant = 'primary', size = 'md', children, iconLeft, iconRight, full = false, disabled = false, href, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = BTN_SIZES[size] || BTN_SIZES.md;
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, {
    href, onClick, disabled: href ? undefined : disabled,
    onMouseEnter: () => setHover(true), onMouseLeave: () => { setHover(false); setPress(false) },
    onMouseDown: () => setPress(true), onMouseUp: () => setPress(false),
    style: { display: full ? 'flex' : 'inline-flex', width: full ? '100%' : undefined, alignItems: 'center', justifyContent: 'center', gap: 10, whiteSpace: 'nowrap',
      minHeight: s.height, padding: s.padding, borderRadius: 'var(--radius-pill)', fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-semibold)',
      fontSize: s.fontSize, letterSpacing: 'var(--tracking-normal)', lineHeight: 1, textDecoration: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1, transform: press ? 'scale(var(--press-scale))' : hover ? 'translateY(var(--hover-lift))' : 'none',
      transition: 'transform var(--duration-fast) var(--ease-spring),background var(--duration-fast) var(--ease-out),box-shadow var(--duration-base) var(--ease-out),color var(--duration-fast) var(--ease-out)',
      ...btnVariantStyle(variant, hover && !disabled), ...style }, ...rest },
    iconLeft, children, iconRight);
}
