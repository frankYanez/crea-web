'use client';
import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { Icon } from '../brand/Icon';
import { Button } from '../core/Button';
import { ProjectCard } from '../surfaces/ProjectCard';
import { TestimonialCard } from '../surfaces/TestimonialCard';
import { CarouselNav } from '../core/CarouselNav';
import { Reveal } from '../motion/Reveal';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';

const IMG = n => '/assets/img/' + n + '.png';

const CREA_PROJECTS = [
  { name: 'LOCAL', type: 'Identidad de marca', image: IMG('brand-stationery') },
  { name: 'Nativo', type: 'Sitio web', image: IMG('mockup-laptop-hero') },
  { name: 'Rápido', type: 'App mobile', image: IMG('service-apps') },
  { name: 'Conexión Más', type: 'Sistema a medida', image: IMG('mockup-dashboard-cards') },
  { name: 'Crea Store', type: 'E-commerce', image: IMG('mockup-ecommerce-duo') },
  { name: 'Crea.com', type: 'Sitio institucional', image: IMG('mockup-browser-hero') },
];

const CREA_TESTIMONIALS = [
  { quote: 'Crea transformó nuestra idea en una plataforma que hoy usan miles de personas.', name: 'Martín López', role: 'Co-founder, Rápido', initials: 'M' },
  { quote: 'Un equipo comprometido, creativo y siempre un paso adelante. Resultados que se notan.', name: 'Camila Torres', role: 'Marketing Lead, Nativo', initials: 'C' },
  { quote: 'Pasamos de planillas sueltas a un sistema que todo el equipo usa todos los días.', name: 'Lucía Vera', role: 'Gerenta, Estudio Vera', initials: 'L' },
  { quote: 'En dos semanas teníamos algo funcionando. En tres meses, el doble de consultas.', name: 'Sofía Ruiz', role: 'Dueña, Fresco Market', initials: 'S' },
];

export function Projects() {
  const [page, setPage] = React.useState(0);
  const perPage = 4;
  const pages = Math.ceil(CREA_PROJECTS.length / perPage);
  const shown = CREA_PROJECTS.slice(page * perPage, page * perPage + perPage);
  return <section id="proyectos" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(48px,5vw,80px)' }}>
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
        <div style={{ display: 'grid', gap: 14 }}>
          <Reveal><Eyebrow>Proyectos destacados</Eyebrow></Reveal>
          <AnimatedHeadline as="h2" text="Ideas que se convierten en resultados." accentFrom={5}
            style={{ font: 'var(--type-display)' }} />
        </div>
        <Reveal delay={100} style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-5)' }}>
          <Button variant="ghost" iconRight={<Icon name="arrow-right" size={17} />}>Ver todos los proyectos</Button>
          <CarouselNav onPrev={() => setPage(p => Math.max(0, p - 1))} onNext={() => setPage(p => Math.min(pages - 1, p + 1))}
            canPrev={page > 0} canNext={page < pages - 1} />
        </Reveal>
      </div>
      <div className="crea-grid-4">
        {shown.map((p, i) => <Reveal key={p.name} delay={i * 70}><ProjectCard {...p} style={{ height: '100%' }} /></Reveal>)}
      </div>
    </div>
  </section>;
}

export function Testimonials() {
  const [page, setPage] = React.useState(0);
  const perPage = 2;
  const pages = Math.ceil(CREA_TESTIMONIALS.length / perPage);
  const shown = CREA_TESTIMONIALS.slice(page * perPage, page * perPage + perPage);
  return <section style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(44px,4.5vw,72px)' }}>
    <div className="crea-container crea-row-testimonials">
      <div style={{ display: 'grid', gap: 14 }}>
        <Reveal><Eyebrow>Marcas que crecen</Eyebrow></Reveal>
        <AnimatedHeadline as="h2" text="Lo dicen quienes ya lo vivieron." accentFrom={5}
          style={{ font: 'var(--weight-bold) var(--text-display-2)/var(--leading-snug) var(--font-display)' }} />
      </div>
      <div className="crea-grid-2">
        {shown.map((t, i) => <Reveal key={t.name} delay={i * 80}><TestimonialCard {...t} style={{ height: '100%' }} /></Reveal>)}
      </div>
      <CarouselNav onPrev={() => setPage(p => Math.max(0, p - 1))} onNext={() => setPage(p => Math.min(pages - 1, p + 1))}
        canPrev={page > 0} canNext={page < pages - 1} />
    </div>
  </section>;
}
