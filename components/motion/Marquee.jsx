'use client';
import React from 'react';

export function Marquee({ children, speed = 38, reverse = false, gap = 20, fade = true, pauseOnHover = true, style, ...rest }) {
  const [paused, setPaused] = React.useState(false);
  const items = React.Children.toArray(children);
  const track = n => React.createElement('div', { key: n, 'aria-hidden': n > 0 ? 'true' : undefined,
    style: { display: 'flex', gap, flexShrink: 0, paddingRight: gap } }, items);
  return React.createElement('div', { onMouseEnter: () => pauseOnHover && setPaused(true), onMouseLeave: () => setPaused(false),
    style: { position: 'relative', overflow: 'hidden',
      maskImage: fade ? 'linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)' : undefined,
      WebkitMaskImage: fade ? 'linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)' : undefined, ...style }, ...rest },
    React.createElement('style', null, '@keyframes crea-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}'),
    React.createElement('div', { style: { display: 'flex', width: 'max-content',
      animation: 'crea-marquee ' + speed + 's linear infinite' + (reverse ? ' reverse' : ''),
      animationPlayState: paused ? 'paused' : 'running' } }, track(0), track(1)));
}
