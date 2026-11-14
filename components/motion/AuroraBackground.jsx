import React from 'react';

export function AuroraBackground({ children, grid = true, intensity = 1, style, ...rest }) {
  return React.createElement('div', { style: { position: 'relative', isolation: 'isolate', overflow: 'hidden', background: 'var(--bg-page)', ...style }, ...rest },
    React.createElement('style', null,
      '@keyframes crea-aurora-a{0%{transform:translate3d(-8%,-6%,0) scale(1)}50%{transform:translate3d(10%,6%,0) scale(1.18)}100%{transform:translate3d(-8%,-6%,0) scale(1)}}' +
      '@keyframes crea-aurora-b{0%{transform:translate3d(6%,8%,0) scale(1.1)}50%{transform:translate3d(-10%,-6%,0) scale(.95)}100%{transform:translate3d(6%,8%,0) scale(1.1)}}' +
      '@keyframes crea-aurora-c{0%{transform:translate3d(0,4%,0) scale(1)}50%{transform:translate3d(-6%,-8%,0) scale(1.22)}100%{transform:translate3d(0,4%,0) scale(1)}}'),
    React.createElement('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: '-20%', zIndex: -2, opacity: intensity, filter: 'blur(70px)' } },
      React.createElement('div', { style: { position: 'absolute', left: '2%', top: '-6%', width: '58%', height: '70%', borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%,var(--glow-a),transparent 68%)', animation: 'crea-aurora-a var(--duration-ambient) var(--ease-linear) infinite' } }),
      React.createElement('div', { style: { position: 'absolute', right: '-4%', top: '4%', width: '52%', height: '64%', borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%,var(--glow-b),transparent 70%)', animation: 'crea-aurora-b calc(var(--duration-ambient) * 1.35) var(--ease-linear) infinite' } }),
      React.createElement('div', { style: { position: 'absolute', left: '22%', bottom: '-18%', width: '62%', height: '62%', borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%,var(--glow-c),transparent 72%)', animation: 'crea-aurora-c calc(var(--duration-ambient) * 1.7) var(--ease-linear) infinite' } })),
    grid ? React.createElement('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: 0, zIndex: -1,
      backgroundImage: 'linear-gradient(to right,var(--grid-line) 1px,transparent 1px),linear-gradient(to bottom,var(--grid-line) 1px,transparent 1px)',
      backgroundSize: '64px 64px',
      maskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%,#000 40%,transparent 100%)',
      WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%,#000 40%,transparent 100%)' } }) : null,
    children);
}
