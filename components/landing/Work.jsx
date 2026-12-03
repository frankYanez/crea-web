'use client';
import React from 'react';
import { Eyebrow } from '../core/Eyebrow';
import { Icon } from '../brand/Icon';
import { BrowserMockup } from '../mockups/BrowserMockup';
import { TestimonialCard } from '../surfaces/TestimonialCard';
import { CarouselNav } from '../core/CarouselNav';
import { Reveal } from '../motion/Reveal';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';

const VIDEO = n => '/assets/video/' + n;

// `desktop` / `mobile` are file names under public/assets/video (without extension).
// `mobile` is optional: small screens fall back to the desktop clip until it exists.
const CREA_PROJECTS = [
  { name: 'ComparApp', type: 'App web · Comparador de precios', url: 'comparapp-xi.vercel.app', href: 'https://comparapp-xi.vercel.app', mobile: 'comparapp-mobile' },
  { name: 'BRAVA', type: 'Sitio web · Agencia de contenido', url: 'brava-theta.vercel.app', href: 'https://brava-theta.vercel.app', desktop: 'brava-desktop', mobile: 'brava-mobile' },
  { name: 'Luxe Essence', type: 'E-commerce · Perfumería árabe', url: 'luxefragancias.com', href: 'https://luxefragancias.com', desktop: 'luxe-desktop', mobile: 'luxe-mobile' },
  { name: 'Las Letras de MaJu', type: 'Blog literario', url: 'las-letras-8cpf.vercel.app', href: 'https://las-letras-8cpf.vercel.app', desktop: 'lasletras-desktop', mobile: 'lasletras-mobile' },
  { name: 'Zenix Coffee · Comandas', type: 'Sistema a medida · Cafetería', url: 'comandas-self.vercel.app', href: 'https://comandas-self.vercel.app', desktop: 'comandas-desktop', mobile: 'comandas-mobile' },
  { name: 'Cuenta del cumple', type: 'App web · Gastos compartidos', url: 'cumple-32-cuenta.vercel.app', href: 'https://cumple-32-cuenta.vercel.app', desktop: 'cumple-desktop', mobile: 'cumple-mobile' },
  { name: 'Cuerpos Perfectos · CRM', type: 'Software de gestión · Gimnasio', url: 'cuerpos-perfectos-crm.vercel.app', href: 'https://cuerpos-perfectos-crm.vercel.app', desktop: 'cuerpos-desktop', mobile: 'cuerpos-mobile' },
  { name: 'Manglar', type: 'Landing · App para conjuntos', url: 'manglar-landing.vercel.app', href: 'https://manglar-landing.vercel.app', desktop: 'manglar-desktop', mobile: 'manglar-mobile' },
];

const CREA_TESTIMONIALS = [
  { quote: 'Crea transformó nuestra idea en una plataforma que hoy usan miles de personas.', name: 'Martín López', role: 'Co-founder, Rápido', initials: 'M' },
  { quote: 'Un equipo comprometido, creativo y siempre un paso adelante. Resultados que se notan.', name: 'Camila Torres', role: 'Marketing Lead, Nativo', initials: 'C' },
  { quote: 'Pasamos de planillas sueltas a un sistema que todo el equipo usa todos los días.', name: 'Lucía Vera', role: 'Gerenta, Estudio Vera', initials: 'L' },
  { quote: 'En dos semanas teníamos algo funcionando. En tres meses, el doble de consultas.', name: 'Sofía Ruiz', role: 'Dueña, Fresco Market', initials: 'S' },
];

function useIsMobile(query = '(max-width: 560px)') {
  const [m, setM] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return m;
}

function WorkVideo({ file, name, phone }) {
  const ref = React.useRef(null);
  // Only play while visible: 7 looping videos at once is wasteful.
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [file]);
  const poster = VIDEO(file + (phone ? '.webp' : '.jpg'));
  // The phone clips are opaque on black (Safari ignores WebM alpha), so the poster's alpha
  // channel is used as a CSS mask to cut out the phone silhouette on any page background.
  const maskUrl = 'url(' + poster + ')';
  const mask = { WebkitMaskImage: maskUrl, maskImage: maskUrl, WebkitMaskSize: '100% 100%', maskSize: '100% 100%', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat' };
  return <video ref={ref} key={file} poster={poster} aria-label={'Vista previa de ' + name}
    muted loop playsInline preload="metadata" style={{ display: 'block', width: '100%', aspectRatio: phone ? '1000 / 2040' : '16 / 9', objectFit: 'cover', background: phone ? 'transparent' : 'var(--ink-900)', ...(phone ? mask : null) }}>
    <source src={VIDEO(file + '.mp4')} type="video/mp4" />
  </video>;
}

function WorkCard({ project }) {
  const isMobile = useIsMobile();
  const file = (isMobile && project.mobile) || project.desktop || project.mobile;
  const phone = file === project.mobile;
  return <article style={{ display: 'grid', gap: 14 }}>
    <div className="crea-work-media">
    {phone
      ? <div style={{ width: '100%', maxWidth: 260, margin: '0 auto' }}>
          <WorkVideo file={file} name={project.name} phone />
        </div>
      : <BrowserMockup url={project.url} tone="dark">
          <WorkVideo file={file} name={project.name} />
        </BrowserMockup>}
    </div>
    <a className="crea-work-cap" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'Ver ' + project.name}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, color: 'inherit', textDecoration: 'none', ...(phone ? { width: '100%', maxWidth: 260, margin: '0 auto' } : null) }}>
      <span style={{ display: 'grid', gap: 2 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-subtitle)', letterSpacing: 'var(--tracking-tight)', color: 'var(--text-strong)' }}>{project.name}</span>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{project.type}</span>
      </span>
      <span aria-hidden="true" style={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0,
        background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-strong)' }}>
        <Icon name="arrow-right" size={15} stroke={2} />
      </span>
    </a>
  </article>;
}

export function Projects() {
  const trackRef = React.useRef(null);
  const [edge, setEdge] = React.useState({ start: true, end: false });
  const sync = React.useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);
  const parallax = React.useCallback(() => {
    const t = trackRef.current;
    if (!t || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = t.getBoundingClientRect();
    const mid = box.left + box.width / 2;
    for (const el of t.children) {
      const r = el.getBoundingClientRect();
      // p: -1 = one slide to the left of center, 0 = centered, 1 = one slide to the right
      const p = Math.max(-1.5, Math.min(1.5, (r.left + r.width / 2 - mid) / (r.width + 24)));
      const a = Math.min(Math.abs(p), 1);
      el.style.setProperty('--s', (1 - 0.1 * a).toFixed(3));
      el.style.setProperty('--o', (1 - 0.45 * a).toFixed(3));
      el.style.setProperty('--mx', (-p * 28).toFixed(1) + 'px');
      el.style.setProperty('--tx', (p * 44).toFixed(1) + 'px');
    }
  }, []);
  React.useEffect(() => {
    const onResize = () => { sync(); parallax(); };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [sync, parallax]);
  const raf = React.useRef(0);
  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => { sync(); parallax(); });
  };
  const scrollByCard = dir => {
    const t = trackRef.current;
    const slide = t && t.firstElementChild;
    if (!slide) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.scrollBy({ left: dir * (slide.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };
  return <section id="proyectos" className="crea-work" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(48px,5vw,80px)' }}>
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
        <div style={{ display: 'grid', gap: 14 }}>
          <Reveal><Eyebrow>Proyectos destacados</Eyebrow></Reveal>
          <AnimatedHeadline as="h2" text="Ideas que se convierten en resultados." accentFrom={5}
            style={{ font: 'var(--type-display)' }} />
        </div>
        <Reveal delay={100}>
          <CarouselNav onPrev={() => scrollByCard(-1)} onNext={() => scrollByCard(1)} canPrev={!edge.start} canNext={!edge.end} />
        </Reveal>
      </div>
      <div ref={trackRef} className="crea-work-track" onScroll={onScroll} tabIndex={0} aria-label="Proyectos realizados">
        {CREA_PROJECTS.map(p => <div key={p.name} className="crea-work-slide"><WorkCard project={p} /></div>)}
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
