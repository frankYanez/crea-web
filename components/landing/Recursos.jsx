import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';
import { Reveal } from '../motion/Reveal';
import { ArrowButton } from '../core/ArrowButton';
import { Tag } from '../core/Tag';

const CREA_RESOURCES = [
  { tag: 'Guía', title: 'Cómo elegir agencia digital.' },
  { tag: 'Tendencias', title: 'Lo que viene en apps mobile.' },
  { tag: 'Checklist', title: 'Antes de lanzar tu próxima web.' },
];

function ResourceCard({ tag, title, delay }) {
  return <Reveal delay={delay}>
    <article style={{ display: 'grid', gap: 16, padding: 26, borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)', height: '100%' }}>
      <Tag>{tag}</Tag>
      <h3 style={{ font: 'var(--type-title)', color: 'var(--text-strong)', letterSpacing: 'var(--tracking-tight)', margin: 0 }}>{title}</h3>
      <ArrowButton size={38} style={{ marginTop: 'auto' }} label={'Leer ' + title} />
    </article>
  </Reveal>;
}

export function Recursos() {
  return <section id="recursos" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(48px,5vw,84px)' }}>
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div style={{ display: 'grid', gap: 16 }}>
        <Reveal><Eyebrow>Recursos</Eyebrow></Reveal>
        <AnimatedHeadline as="h2" text="Ideas para seguir creciendo." accentFrom={2}
          style={{ font: 'var(--type-display)', maxWidth: '14ch' }} />
      </div>
      <div className="crea-grid-3">
        {CREA_RESOURCES.map((r, i) => <ResourceCard key={r.title} {...r} delay={i * 90} />)}
      </div>
    </div>
  </section>;
}
