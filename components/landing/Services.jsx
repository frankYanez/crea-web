'use client';
import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { Icon } from '../brand/Icon';
import { Button } from '../core/Button';
import { ServiceShowcaseCard } from '../surfaces/ServiceShowcaseCard';
import { ProcessTrack } from '../surfaces/ProcessTrack';
import { CarouselNav } from '../core/CarouselNav';
import { Dots } from '../core/Dots';
import { Reveal } from '../motion/Reveal';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';
import { HandNote } from '../brand/HandNote';

const IMG = n => '/assets/img/' + n + '.png';

const CREA_SERVICES = [
  { i: '01', icon: 'megaphone', title: 'Publicidad impresa y digital', desc: 'Ideas que llegan más lejos.', image: IMG('service-print-card'), scale: 1, h: '55%' },
  { i: '02', icon: 'monitor', title: 'Páginas web', desc: 'Sitios que convierten.', image: IMG('service-web-card'), scale: 1, h: '62%' },
  { i: '03', icon: 'smartphone', title: 'Apps mobile', desc: 'Experiencias en movimiento.', image: IMG('service-apps-card'), scale: 1.1, h: '66%' },
  { i: '04', icon: 'code-xml', title: 'Sistemas a medida', desc: 'Soluciones para un mayor crecimiento.', image: IMG('service-systems-card'), scale: 1, h: '60%' },
];

const CREA_PROCESS = [
  { title: 'Estrategia', description: 'Descubrimos oportunidades.' },
  { title: 'Diseño', description: 'Convertimos ideas en experiencias.' },
  { title: 'Desarrollo', description: 'Hacemos que suceda.' },
  { title: 'Escalado', description: 'Crecemos juntos.' },
];

export function Services() {
  const [active, setActive] = React.useState(1);
  return <section id="servicios" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(48px,5vw,84px)' }}>
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div className="crea-row-3">
        <div style={{ display: 'grid', gap: 16 }}>
          <Reveal><Eyebrow>Nuestros servicios</Eyebrow></Reveal>
          <AnimatedHeadline as="h2" text="Todo lo que tu marca necesita." accentFrom={5}
            style={{ font: 'var(--type-display)', maxWidth: '13ch' }} />
        </div>
        <Reveal delay={100}>
          <p style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', margin: 0, maxWidth: '40ch' }}>
            Soluciones creativas y tecnológicas en un solo lugar, para que tu marca conecte, crezca y deje huella.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <CarouselNav onPrev={() => setActive(a => (a + CREA_SERVICES.length - 1) % CREA_SERVICES.length)}
            onNext={() => setActive(a => (a + 1) % CREA_SERVICES.length)} />
        </Reveal>
      </div>
      <div className="crea-grid-4" style={{ alignItems: 'center' }}>
        {CREA_SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 70}>
            <ServiceShowcaseCard index={s.i} icon={<Icon name={s.icon} size={24} />} title={s.title} description={s.desc}
              image={s.image} imageScale={s.scale} imageHeight={s.h} active={i === active} height="clamp(480px,34vw,500px)" onOpen={() => setActive(i)} />
          </Reveal>))}
      </div>
      <Dots count={CREA_SERVICES.length} active={active} onSelect={setActive} />
    </div>
  </section>;
}

export function Process() {
  return <section style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border-subtle)',
    background: 'var(--bg-page)', paddingTop: 'clamp(48px,5vw,84px)' }}>
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'radial-gradient(70% 60% at 50% 100%,var(--glow-a),transparent 72%)' }} />
    <div className="crea-container" style={{ position: 'relative', display: 'grid', gap: 'var(--space-8)' }}>
      <div className="crea-row-3">
        <div style={{ display: 'grid', gap: 16 }}>
          <Reveal><Eyebrow>Nuestro proceso</Eyebrow></Reveal>
          <AnimatedHeadline as="h2" text="Así transformamos ideas en resultados." accentFrom={4}
            style={{ font: 'var(--type-display)', maxWidth: '15ch' }} />
        </div>
        <Reveal delay={100}>
          <p style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', margin: 0, maxWidth: '38ch' }}>
            Un proceso claro, ágil y colaborativo para llevar tu marca al siguiente nivel.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <Button variant="secondary" iconRight={<Icon name="arrow-right" size={17} />}>Conoce el proceso</Button>
        </Reveal>
      </div>
      <Reveal delay={80}><ProcessTrack steps={CREA_PROCESS} /></Reveal>
      <Reveal delay={120} className="crea-process-images">
        <HandNote rotate={-6} style={{ position: 'absolute', left: 0, top: '6%', textTransform: 'none', maxWidth: 180 }}>{"De una idea\na un impacto real."}</HandNote>
        <img src={IMG('dashboard-tablet-angled')} alt="Panel de cliente de Crea en tablet"
          style={{ width: '62%', maxWidth: 760, display: 'block', marginBottom: '-4%', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,.55))' }} />
        <img src={IMG('phone-apps-large')} alt="App de Crea en teléfono"
          style={{ width: '22%', maxWidth: 270, display: 'block', marginBottom: '-6%', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,.55))' }} />
      </Reveal>
    </div>
  </section>;
}
