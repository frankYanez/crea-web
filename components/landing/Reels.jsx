'use client';
import React from 'react';
import Script from 'next/script';
import { Eyebrow } from '../core/Eyebrow';
import { AnimatedHeadline } from '../motion/AnimatedHeadline';
import { Reveal } from '../motion/Reveal';
import { CarouselNav } from '../core/CarouselNav';

// Real Instagram permalinks go here, e.g. 'https://www.instagram.com/reel/XXXXXXXXXXX/'.
// Instagram's oEmbed does not support simultaneous silent autoplay across multiple posts —
// each embed renders as its own card with a play button; only one plays at a time on click.
const REEL_PERMALINKS = [];

export function Reels() {
  const [page, setPage] = React.useState(0);
  const perPage = 3;
  const pages = Math.max(1, Math.ceil(REEL_PERMALINKS.length / perPage));
  const shown = REEL_PERMALINKS.slice(page * perPage, page * perPage + perPage);

  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.instgrm?.Embeds) window.instgrm.Embeds.process();
  }, [page]);

  return <section id="reels" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(48px,5vw,84px)' }}>
    {REEL_PERMALINKS.length ? <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload"
      onLoad={() => { if (window.instgrm?.Embeds) window.instgrm.Embeds.process(); }} /> : null}
    <div className="crea-container" style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <div className="crea-row-3">
        <div style={{ display: 'grid', gap: 16 }}>
          <Reveal><Eyebrow>En acción</Eyebrow></Reveal>
          <AnimatedHeadline as="h2" text="Así se ve el trabajo en acción." accentFrom={5}
            style={{ font: 'var(--type-display)', maxWidth: '16ch' }} />
        </div>
        <Reveal delay={100}>
          <p style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', margin: 0, maxWidth: '38ch' }}>
            Contenido real de campañas, directo desde Instagram.
          </p>
        </Reveal>
        {REEL_PERMALINKS.length > perPage
          ? <Reveal delay={140}>
              <CarouselNav onPrev={() => setPage(p => Math.max(0, p - 1))} onNext={() => setPage(p => Math.min(pages - 1, p + 1))}
                canPrev={page > 0} canNext={page < pages - 1} />
            </Reveal>
          : null}
      </div>
      {shown.length ? (
        <div className="crea-grid-3">
          {shown.map((url, i) => (
            <Reveal key={url} delay={i * 90}>
              <blockquote className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14"
                style={{ margin: 0, borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)',
                  background: 'var(--surface-card)', minWidth: 0, width: '100%' }} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)',
            padding: 'clamp(40px,6vw,64px)', display: 'grid', placeItems: 'center', gap: 10, textAlign: 'center' }}>
            <span style={{ font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Conectando con Instagram
            </span>
            <p style={{ font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', margin: 0, maxWidth: '40ch' }}>
              Muy pronto vas a ver acá nuestros últimos reels, directo desde Instagram.
            </p>
          </div>
        </Reveal>
      )}
    </div>
  </section>;
}
