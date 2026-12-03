'use client';
import React from 'react';
import { Logo } from '../brand/Logo';
import { Icon } from '../brand/Icon';
import { Button } from '../core/Button';
import { ThemeToggle } from '../navigation/ThemeToggle';
import { IconButton } from '../core/IconButton';
import { useTheme } from '../ThemeProvider';
import { Reveal, EASE_PREMIUM } from '../motion/Reveal';
import { motion, AnimatePresence } from 'motion/react';

const enter = (delay = 0, y = -12) => ({ initial: { opacity: 0, y, filter: 'blur(6px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, ease: EASE_PREMIUM, delay } });

export const CREA_NAV = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Contacto', href: '#contacto' },
];

export function SiteHeader() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  React.useEffect(() => {
    const s = () => setScrolled(window.scrollY > 10);
    s(); window.addEventListener('scroll', s, { passive: true }); return () => window.removeEventListener('scroll', s);
  }, []);
  const go = href => { setMobileOpen(false); const el = document.querySelector(href); if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' }) };
  return <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: EASE_PREMIUM }}
    style={{ position: 'sticky', top: 0, zIndex: 50,
    background: (scrolled || mobileOpen) ? 'var(--surface-glass)' : 'transparent',
    backdropFilter: (scrolled || mobileOpen) ? 'blur(var(--glass-blur)) saturate(170%)' : 'none', WebkitBackdropFilter: (scrolled || mobileOpen) ? 'blur(var(--glass-blur)) saturate(170%)' : 'none',
    borderBottom: '1px solid ' + ((scrolled || mobileOpen) ? 'var(--glass-border)' : 'transparent'), transition: 'all var(--duration-base) var(--ease-out)' }}>
    <nav className="crea-container crea-nav" style={{ display: 'flex', alignItems: 'center', paddingBlock: 16 }}>
      <motion.a {...enter(0.15)} href="#top" onClick={e => { e.preventDefault(); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }} style={{ display: 'flex' }}><Logo variant="wordmark" size={24} tone={theme === 'dark' ? 'light' : 'dark'} /></motion.a>
      <div className="crea-nav-links">
        {CREA_NAV.map((l, i) => <motion.a key={l.href} {...enter(0.3 + i * 0.08)} href={l.href} className="crea-nav-link"
          onClick={e => { e.preventDefault(); go(l.href) }}>{l.label}</motion.a>)}
      </div>
      <motion.div {...enter(0.75)} style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
        <ThemeToggle theme={theme} onChange={setTheme} />
        <Button className="crea-nav-cta" size="sm" iconRight={<Icon name="arrow-right" size={17} />}>Hablemos</Button>
        <IconButton className="crea-nav-toggle" label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} variant="ghost" size={38}
          onClick={() => setMobileOpen(o => !o)}><Icon name={mobileOpen ? 'x' : 'menu'} size={20} /></IconButton>
      </motion.div>
    </nav>
    <AnimatePresence initial={false}>
      {mobileOpen && <motion.div key="panel" className="crea-nav-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE_PREMIUM }}
        style={{ overflow: 'hidden', borderTop: '1px solid var(--glass-border)' }}>
        <div className="crea-container" style={{ display: 'grid', gap: 2, paddingBlock: 18 }}>
          {CREA_NAV.map((l, i) => <motion.a key={l.href} href={l.href} className="crea-nav-mlink" onClick={e => { e.preventDefault(); go(l.href) }}
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.08 + i * 0.05 }}>{l.label}</motion.a>)}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.36 }} style={{ marginTop: 16 }}>
            <Button full iconRight={<Icon name="arrow-right" size={17} />}>Hablemos</Button>
          </motion.div>
        </div>
      </motion.div>}
    </AnimatePresence>
  </motion.header>;
}

export function SiteFooter() {
  const { theme } = useTheme();
  const cols = [['Servicios', ['Publicidad', 'Páginas web', 'Apps mobile', 'Sistemas a medida']],
    ['Agencia', ['Nosotros', 'Proyectos', 'Proceso', 'Recursos']],
    ['Contacto', [
      ['crealideresenestrategia@gmail.com', 'mailto:crealideresenestrategia@gmail.com'],
      ['+57 317 327 8930', 'tel:+573173278930'],
      ['Calle 11 #28-62, Local 101, C.C. Van Ghot, Bogotá', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Centro Comercial Van Ghot, Calle 11 #28-62, Bogotá')],
    ]]];
  return <footer id="contacto" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)' }}>
    <div className="crea-container crea-footer-grid" style={{ paddingBlock: '56px 32px' }}>
      <Reveal style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
        <Logo size={26} tone={theme === 'dark' ? 'light' : 'dark'} tagline="Marcas que dejan huella" />
        <p style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: 270, margin: 0 }}>
          Publicidad, tecnología y contenido para marcas que piensan en grande.
        </p>
      </Reveal>
      {cols.map(([t, items], c) => (
        <Reveal key={t} delay={120 * (c + 1)} style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
          <span className="crea-footer-title">{t}</span>
          {items.map(i => {
            const [label, href] = Array.isArray(i) ? i : [i, '#top'];
            const ext = href.startsWith('http');
            return <a key={label} href={href} className={"crea-footer-link" + (Array.isArray(i) ? " crea-footer-link--raw" : "")} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : null)}>{label}</a>;
          })}
        </Reveal>))}
      <Reveal delay={520} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        {['linkedin', 'instagram', 'youtube'].map(n =>
          <IconButton key={n} label={n} variant="secondary" size={38}><Icon name={n} size={18} /></IconButton>)}
      </Reveal>
    </div>
    <Reveal delay={200} className="crea-container crea-footer-bottom" style={{ paddingBottom: 30, display: 'flex', justifyContent: 'space-between', gap: 16,
      font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', letterSpacing: '.06em', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: 18 }}>
      <span>© 2026 Crea. Todos los derechos reservados.</span>
      <span>Diseño, tecnología y negocio para un mundo más grande.</span>
    </Reveal>
  </footer>;
}
