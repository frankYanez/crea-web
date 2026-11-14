import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { Button } from '../core/Button';
import { AvatarStack } from '../core/AvatarStack';
import { LogoBand } from '../surfaces/LogoBand';
import { HandNote } from '../brand/HandNote';
import { Reveal } from '../motion/Reveal';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';

const IMG = n => '/assets/img/' + n + '.png';

export function Hero() {
  return <section id="top" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-page)' }}>
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'radial-gradient(60% 70% at 78% 30%,var(--glow-a),transparent 68%),radial-gradient(40% 50% at 95% 75%,var(--glow-b),transparent 70%)' }} />
    <div className="crea-container" style={{ position: 'relative', paddingTop: 'clamp(32px,4vw,64px)', paddingBottom: 'clamp(28px,3vw,48px)' }}>
      <div className="crea-hero-grid">
        <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
          <Reveal><Eyebrow items={['Ideas', 'Tecnología', 'Resultados']} /></Reveal>
          <AnimatedHeadline text="Impulsamos marcas que dejan huella." accentFrom={4} style={{ maxWidth: '14ch' }} />
          <Reveal delay={140}>
            <p style={{ font: 'var(--type-lead)', color: 'var(--text-body)', maxWidth: '46ch', margin: 0 }}>
              Publicidad, tecnología y contenido para que tu marca conecte, crezca y venda en un mundo digital.
            </p>
          </Reveal>
          <Reveal delay={200} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Button size="lg">Agenda una llamada</Button>
            <Button size="lg" variant="secondary">Ver nuestros trabajos</Button>
          </Reveal>
          <Reveal delay={260}>
            <AvatarStack people={[{ initials: 'M' }, { initials: 'S' }, { initials: 'L' }, { initials: 'C' }]}
              title="Más de 200 marcas" subtitle="ya confían en nosotros" />
          </Reveal>
        </div>
        <Reveal delay={100} shift="18px" style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <img src={IMG('mockup-hero-duo')} alt="Sitio de Crea en notebook y teléfono"
            style={{ width: '100%', maxWidth: 660, display: 'block', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,.5))' }} />
          <HandNote rotate={8} style={{ position: 'absolute', top: '4%', right: 0 }}>{"marcas\nideas\nresultados\nreales"}</HandNote>
        </Reveal>
      </div>
      <Reveal delay={120} style={{ marginTop: 'var(--space-8)', display: 'block' }}>
        <LogoBand />
      </Reveal>
    </div>
  </section>;
}
