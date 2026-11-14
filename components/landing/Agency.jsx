import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { Button } from '../core/Button';
import { Icon } from '../brand/Icon';
import { HandNote } from '../brand/HandNote';
import { Reveal } from '../motion/Reveal';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';

const IMG = n => '/assets/img/' + n + '.png';

export function AgencyStatement() {
  return <section id="nosotros" style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border-subtle)',
    background: 'var(--ink-950)', paddingBlock: 'clamp(56px,6vw,104px)' }}>
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'radial-gradient(62% 72% at 70% 48%,rgba(22,104,255,.34),transparent 70%)' }} />
    <img src={IMG('wave-neon')} alt="" aria-hidden="true"
      style={{ position: 'absolute', left: '-6%', right: '-6%', bottom: '6%', width: '112%', maxWidth: 'none', opacity: .55, pointerEvents: 'none' }} />
    <div className="crea-container crea-grid-2-even" style={{ position: 'relative' }}>
      <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
        <Reveal><Eyebrow tone="muted">Más que una agencia</Eyebrow></Reveal>
        <AnimatedHeadline as="span" text="crea"
          style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 'clamp(4.5rem,11vw,10.5rem)', lineHeight: .86, letterSpacing: '-.05em', color: 'var(--white)' }} />
        <AnimatedHeadline as="h2" text="Diseño, tecnología y publicidad en una sola visión." accentFrom={5}
          style={{ font: 'var(--weight-bold) var(--text-display-2)/var(--leading-snug) var(--font-display)',
            color: 'var(--white)', maxWidth: '20ch' }} />
        <Reveal delay={180}>
          <p style={{ font: 'var(--type-lead)', color: 'var(--slate-300)', margin: 0, maxWidth: '44ch' }}>
            Transformamos ideas en marcas que inspiran, conectan y generan resultados reales.
          </p>
        </Reveal>
        <Reveal delay={240} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
          <Button variant="secondary" size="lg" iconRight={<Icon name="arrow-right" size={17} />}>Conoce nuestra historia</Button>
          <HandNote rotate={-4} align="left">{"El futuro\ntambién se crea."}</HandNote>
        </Reveal>
      </div>
      <Reveal delay={100} shift="14px" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <img src={IMG('shape-petals-glow')} alt="" aria-hidden="true"
          style={{ width: '100%', maxWidth: 620, display: 'block' }} />
        <HandNote rotate={0} align="right" style={{ position: 'absolute', top: 0, right: '-4%', color: 'var(--slate-400)' }}>{"ideas\nque hacen\nmarcas\nreales"}</HandNote>
        <HandNote rotate={0} align="right" style={{ position: 'absolute', bottom: '2%', right: '-4%', color: 'var(--slate-400)' }}>{"estrategia\ncreatividad\ntecnología\nresultados"}</HandNote>
      </Reveal>
    </div>
  </section>;
}
