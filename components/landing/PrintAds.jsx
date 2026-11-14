import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';
import { Reveal } from '../motion/Reveal';

const IMG = n => '/assets/img/' + n + '.png';

// Both blocks share the same source photo (billboard + brochure + business cards),
// cropped to a different focal area per block via objectPosition.
const BLOCKS = [
  { eyebrow: 'Material impreso', title: 'Folletos que se sostienen en la mano.',
    desc: 'Diseño gráfico y material impreso que refuerza cada punto de contacto de tu marca.',
    image: IMG('service-print'), position: '80% 85%' },
  { eyebrow: 'Publicidad', title: 'Campañas que ocupan el espacio real.',
    desc: 'Vía pública, pantallas y pauta que llevan tu marca fuera de la pantalla.',
    image: IMG('brand-stationery'), position: '20% 15%' },
];

function ShowcaseBlock({ eyebrow, title, desc, image, position, delay }) {
  return <Reveal delay={delay} style={{ display: 'grid', gap: 18 }}>
    <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden',
      border: '1px solid var(--border-subtle)', aspectRatio: '4/3', background: 'var(--ink-900)' }}>
      <img src={image} alt="" aria-hidden="true"
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, display: 'block' }} />
    </div>
    <div style={{ display: 'grid', gap: 10 }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h3 style={{ font: 'var(--type-title)', color: 'var(--text-strong)', letterSpacing: 'var(--tracking-tight)', margin: 0 }}>{title}</h3>
      <p style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', margin: 0 }}>{desc}</p>
    </div>
  </Reveal>;
}

export function PrintAdsShowcase() {
  return <section style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(48px,5vw,84px)' }}>
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div style={{ display: 'grid', gap: 16 }}>
        <Reveal><Eyebrow>Del papel a la calle</Eyebrow></Reveal>
        <AnimatedHeadline as="h2" text="Ideas que también viven fuera de la pantalla." accentFrom={4}
          style={{ font: 'var(--type-display)', maxWidth: '20ch' }} />
      </div>
      <div className="crea-grid-2-even">
        {BLOCKS.map((b, i) => <ShowcaseBlock key={b.eyebrow} {...b} delay={i * 90} />)}
      </div>
    </div>
  </section>;
}
