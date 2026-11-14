import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';
import { Reveal } from '../motion/Reveal';

const IMG = n => '/assets/img/' + n + '.png';

export function PhoneBleed() {
  return <section style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border-subtle)',
    background: 'var(--ink-950)', paddingTop: 'clamp(56px,6vw,96px)' }}>
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'radial-gradient(60% 60% at 50% 20%,var(--glow-a),transparent 70%)' }} />
    <div className="crea-container" style={{ position: 'relative', display: 'grid', gap: 'var(--space-6)', textAlign: 'center', justifyItems: 'center' }}>
      <Reveal><Eyebrow>Apps mobile</Eyebrow></Reveal>
      <AnimatedHeadline as="h2" text="Experiencias que caben en un bolsillo." accentFrom={3}
        style={{ font: 'var(--type-display)', color: 'var(--white)', maxWidth: '18ch' }} />
    </div>
    {/* flex-start keeps the image at its natural aspect ratio (the default `stretch` squashed its height); the bottom crop is the bleed */}
    <Reveal delay={100} shift="64px" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      marginTop: 'clamp(28px,4vw,48px)', height: 'clamp(300px,46vw,640px)', overflow: 'hidden' }}>
      {/* placeholder asset — swap src for the real full-bleed phone mockup once provided */}
      <img src={IMG('phone-apps-large')} alt="App de Crea en teléfono"
        style={{ width: 'min(560px,72%)', height: 'auto', flexShrink: 0, display: 'block', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,.55))' }} />
    </Reveal>
  </section>;
}
