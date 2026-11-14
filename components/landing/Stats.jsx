import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';
import { StatBlock } from '../surfaces/StatBlock';
import { Reveal } from '../motion/Reveal';

const CREA_STATS = [
  { value: '+200', label: 'Marcas que confían en nosotros' },
  { value: '+95', suffix: '%', label: 'Crecimiento promedio en resultados' },
  { value: '245K', label: 'Alcance generado por campaña' },
  { value: '1.230', label: 'Proyectos entregados' },
];

export function Stats() {
  return <section style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(44px,4.5vw,72px)' }}>
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div style={{ display: 'grid', gap: 16 }}>
        <Reveal><Eyebrow>Resultados en números</Eyebrow></Reveal>
        <AnimatedHeadline as="h2" text="Resultados que hablan por sí solos." accentFrom={3}
          style={{ font: 'var(--type-display)', maxWidth: '18ch' }} />
      </div>
      <div className="crea-grid-4">
        {CREA_STATS.map((s, i) => <Reveal key={s.label} delay={i * 70}><StatBlock {...s} /></Reveal>)}
      </div>
    </div>
  </section>;
}
