'use client';
import React from 'react';
import { motion, useInView } from 'motion/react';
import { EASE_PREMIUM } from '../motion/Reveal';

// Node centers in a 1000×110 viewBox: the wave of the track. Up to 4 steps are supported.
const POINTS = [[88, 30], [377, 63], [640, 16], [912, 75]];
const VB_W = 1000, VB_H = 110, DRAW = 2.4;
const ROW = 150, ZIG_X = [20, 80]; // mobile zig-zag: row height (px) and the two node columns (%)

const curve = pts => pts.reduce((d, [x, y], i) => {
  if (!i) return 'M' + x + ' ' + y;
  const [px, py] = pts[i - 1], mx = (x - px) / 2;
  return d + ' C' + (px + mx) + ' ' + py + ' ' + (x - mx) + ' ' + y + ' ' + x + ' ' + y;
}, '');

// share of the path already drawn when it reaches each node (chord length approximation)
const reach = pts => { const seg = pts.map((p, i) => i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0);
  const total = seg.reduce((a, b) => a + b, 0); let acc = 0; return seg.map(s => (acc += s) / total); };

const nodeStyle = { position: 'relative', display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'var(--ink-950)',
  color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '.04em',
  border: '1.5px solid rgba(143,214,255,.9)', boxShadow: '0 0 0 6px rgba(22,104,255,.18),0 0 34px 6px var(--glow-a)' };

function Node({ n, size, inView, delay }) {
  return <motion.span initial={{ scale: 0, opacity: 0 }} animate={inView ? { scale: 1, opacity: 1 } : undefined}
    transition={{ type: 'spring', stiffness: 220, damping: 16, delay }} whileHover={{ scale: 1.12 }}
    style={{ ...nodeStyle, width: size, height: size, fontSize: 'calc(' + size + ' * .3)' }}>
    <motion.span aria-hidden="true" className="crea-pt-pulse" initial={{ scale: 1, opacity: 0 }}
      animate={inView ? { scale: [1, 1.7], opacity: [0.55, 0] } : undefined}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: delay + 0.6 }}
      style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1.5px solid var(--accent)' }} />
    {String(n).padStart(2, '0')}
  </motion.span>;
}

function Label({ step, inView, delay, align = 'center', dx = 0 }) {
  return <motion.span initial={{ opacity: 0, x: dx, y: dx ? 0 : 14, filter: 'blur(6px)' }}
    animate={inView ? { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' } : undefined}
    transition={{ duration: 0.9, ease: EASE_PREMIUM, delay: delay + 0.15 }}
    style={{ display: 'grid', gap: 5, textAlign: align }}>
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-subtitle)', letterSpacing: 'var(--tracking-tight)', color: 'var(--text-strong)' }}>{step.title}</span>
    <span style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: '22ch', marginInline: align === 'center' ? 'auto' : 0, marginLeft: align === 'right' ? 'auto' : undefined }}>{step.description}</span>
  </motion.span>;
}

export function ProcessTrack({ steps = [], style, ...rest }) {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const pts = POINTS.slice(0, steps.length || POINTS.length);
  const d = curve(pts), shares = reach(pts);
  const at = i => shares[i] * DRAW;
  // the mobile figure is drawn in real px (uniform scale), otherwise pathLength dashes drift on a stretched viewBox
  const mref = React.useRef(null);
  const [mw, setMw] = React.useState(340);
  React.useEffect(() => {
    const el = mref.current; if (!el || typeof ResizeObserver !== 'function') return;
    const ro = new ResizeObserver(([e]) => setMw(Math.round(e.contentRect.width) || 340)); ro.observe(el); return () => ro.disconnect();
  }, []);
  const zig = Array.from({ length: steps.length }, (_, i) => [ZIG_X[i % 2] / 100 * mw, (i + 0.5) * ROW]).reduce((d, [x, y], i, all) => {
    if (!i) return 'M' + x + ' ' + y;
    const [px, py] = all[i - 1], m = ROW * 0.55;
    return d + ' C' + px + ' ' + (py + m) + ' ' + x + ' ' + (y - m) + ' ' + x + ' ' + y;
  }, '');
  const vAt = i => (i / Math.max(steps.length - 1, 1)) * DRAW;
  const draw = { initial: { pathLength: 0 }, animate: inView ? { pathLength: 1 } : undefined,
    transition: { duration: DRAW, ease: 'linear' } };

  return <div ref={ref} style={style} {...rest}>
    {/* desktop: wavy glowing track with the steps hanging from their nodes */}
    <div className="crea-pt-desktop" style={{ position: 'relative', aspectRatio: VB_W + ' / ' + VB_H, marginBottom: 'clamp(84px,9vw,120px)' }}>
      <svg viewBox={'0 0 ' + VB_W + ' ' + VB_H} preserveAspectRatio="none" aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <filter id="crea-pt-glow" x="-10%" y="-80%" width="120%" height="260%"><feGaussianBlur stdDeviation="7" /></filter>
          <linearGradient id="crea-pt-line" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#1668FF" /><stop offset="1" stopColor="#35d6e0" /></linearGradient>
        </defs>
        <motion.path d={d} {...draw} fill="none" stroke="#1668FF" strokeOpacity=".55" strokeWidth="9" strokeLinecap="round" filter="url(#crea-pt-glow)" vectorEffect="non-scaling-stroke" />
        <motion.path id="crea-pt-core" d={d} {...draw} fill="none" stroke="url(#crea-pt-line)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {inView && <circle className="crea-pt-dot" r="3.2" fill="#fff" style={{ filter: 'drop-shadow(0 0 6px #35d6e0)' }}>
          <animateMotion dur="5s" begin={DRAW + 0.2 + 's'} repeatCount="indefinite" keyTimes="0;1" keySplines=".45 0 .55 1" calcMode="spline">
            <mpath href="#crea-pt-core" />
          </animateMotion>
        </circle>}
      </svg>
      {pts.map(([x, y], i) => <div key={steps[i]?.title || i} style={{ position: 'absolute', left: (x / VB_W * 100) + '%', top: (y / VB_H * 100) + '%',
        transform: 'translate(-50%,-50%)', display: 'grid', justifyItems: 'center' }}>
        <Node n={i + 1} size="clamp(40px,4.6vw,64px)" inView={inView} delay={at(i)} />
        {steps[i] && <div style={{ position: 'absolute', top: 'calc(100% + 18px)', width: 'max-content', maxWidth: 220 }}>
          <Label step={steps[i]} inView={inView} delay={at(i)} />
        </div>}
      </div>)}
    </div>

    {/* mobile: zig-zag figure — a vertical S-curve through the nodes, text on the opposite side of each node */}
    <div ref={mref} className="crea-pt-mobile" style={{ position: 'relative', height: steps.length * ROW }}>
      <svg viewBox={'0 0 ' + mw + ' ' + steps.length * ROW} aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <defs><linearGradient id="crea-pt-vline" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={steps.length * ROW}><stop offset="0" stopColor="#1668FF" /><stop offset="1" stopColor="#35d6e0" /></linearGradient></defs>
        <motion.path d={zig} {...draw} fill="none" stroke="#1668FF" strokeOpacity=".28" strokeWidth="14" strokeLinecap="round" />
        <motion.path d={zig} {...draw} fill="none" stroke="url(#crea-pt-vline)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {steps.map((s, i) => { const left = i % 2 === 0, x = ZIG_X[i % 2], y = (i + 0.5) * ROW, dl = vAt(i);
        return <React.Fragment key={s.title}>
          <div style={{ position: 'absolute', left: x + '%', top: y, transform: 'translate(-50%,-50%)' }}>
            <Node n={i + 1} size="52px" inView={inView} delay={dl} />
          </div>
          <div style={{ position: 'absolute', top: y, transform: 'translateY(-50%)', ...(left ? { left: 'calc(' + x + '% + 42px)', right: 0 } : { right: 'calc(' + (100 - x) + '% + 42px)', left: 0 }) }}>
            <Label step={s} inView={inView} delay={dl} align={left ? 'left' : 'right'} dx={left ? -16 : 16} />
          </div>
        </React.Fragment> })}
    </div>
  </div>;
}
