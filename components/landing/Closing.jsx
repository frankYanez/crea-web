import React from 'react';
import { Button } from '../core/Button';
import { Icon } from '../brand/Icon';
import { Reveal } from '../motion/Reveal';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';

const IMG = n => '/assets/img/' + n + '.png';

export function ClosingCTA() {
  return <section style={{ background: 'var(--bg-page)', paddingBlock: 'clamp(28px,3vw,48px)' }}>
    <div className="crea-container">
      <Reveal>
        <div className="crea-closing-grid" style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(104deg,var(--blue-900) 0%,var(--blue-700) 38%,var(--blue-500) 100%)',
          padding: 'clamp(26px,3vw,40px) clamp(24px,3vw,44px)' }}>
          <img src={IMG('shape-loop')} alt="" aria-hidden="true"
            style={{ position: 'absolute', right: '26%', top: '-40%', width: 420, opacity: .5, pointerEvents: 'none' }} />
          <div style={{ position: 'relative', display: 'grid', gap: 12 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: 'var(--type-label)',
              fontFamily: 'var(--font-display)',
              letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--blue-100)' }}>
              <span style={{ width: 18, height: 2, borderRadius: 2, background: 'var(--white)' }} />Tu próximo gran proyecto
            </span>
            <AnimatedHeadline as="h2" text="Tu próxima gran idea empieza acá."
              style={{ font: 'var(--weight-bold) var(--text-display-2)/var(--leading-snug) var(--font-display)', color: 'var(--white)' }} />
          </div>
          <p style={{ position: 'relative', font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--blue-100)', margin: 0, maxWidth: '34ch' }}>
            Conversemos sobre cómo podemos llevar tu marca al siguiente nivel.
          </p>
          <div style={{ position: 'relative' }}>
            <Button variant="inverse" size="lg" iconRight={<Icon name="arrow-right" size={17} />}>Hablemos ahora</Button>
          </div>
        </div>
      </Reveal>
    </div>
  </section>;
}
