import React from 'react';
import { SiClaude } from 'react-icons/si';
import { TbBrandOpenai, TbBrandFigma, TbBrandNotion, TbBrandSlack, TbBrandGithub, TbBrandVercel, TbBrandFramer } from 'react-icons/tb';
import { Marquee } from '../motion/Marquee';

const DEFAULT_TOOLS = [
  { name: 'Claude', icon: SiClaude },
  { name: 'ChatGPT', icon: TbBrandOpenai },
  { name: 'Figma', icon: TbBrandFigma },
  { name: 'Higgsfield', icon: null },
  { name: 'Notion', icon: TbBrandNotion },
  { name: 'Vercel', icon: TbBrandVercel },
  { name: 'Framer', icon: TbBrandFramer },
  { name: 'GitHub', icon: TbBrandGithub },
  { name: 'Slack', icon: TbBrandSlack },
];

function ToolMark({ name, icon: Icon, src }) {
  if (src) {
    // Brand logos are transparent PNGs, so they sit directly on the page background.
    return React.createElement('span', {
      style: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: 68, flexShrink: 0,
        padding: '4px 10px' },
    },React.createElement('img', { src, alt: name, loading: 'lazy', decoding: 'async', draggable: false,
      style: { display: 'block', height: '100%', width: 'auto', maxWidth: 220, objectFit: 'contain' } }));
  }
  return React.createElement('span', {
    style: { display: 'flex', alignItems: 'center', gap: 9, color: 'var(--text-muted)', opacity: .55 },
  },
    Icon ? React.createElement(Icon, { size: 21, 'aria-hidden': 'true' }) : null,
    React.createElement('span', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-sm)',
      letterSpacing: 'var(--tracking-tight)', whiteSpace: 'nowrap' } }, name));
}

export function LogoBand({ label = 'Herramientas que usamos', tools = DEFAULT_TOOLS, style, ...rest }) {
  return React.createElement('div', { style: { display: 'grid', gap: 16, ...style }, ...rest },
    React.createElement('span', { style: { font: 'var(--type-label)', fontFamily: 'var(--font-display)', letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase', color: 'var(--text-muted)' } }, label),
    React.createElement(Marquee, { speed: 34, gap: 46 },
      tools.map(t => React.createElement(ToolMark, { key: t.name, ...t }))));
}
