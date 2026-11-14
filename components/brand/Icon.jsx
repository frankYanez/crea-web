'use client';
import React from 'react';
import * as Lucide from 'lucide-react';

function toPascalCase(name) {
  return String(name)
    .split('-')
    .map((part) => (part.length ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : part))
    .join('');
}

export function Icon({ name, size = 20, stroke = 1.75, color = 'currentColor', style, ...rest }) {
  const key = toPascalCase(name);
  const LucideIcon = Lucide[key];
  return React.createElement('span', {
    'aria-hidden': 'true',
    style: { display: 'inline-flex', width: size, height: size, color, flexShrink: 0, ...style },
    ...rest,
  }, LucideIcon ? React.createElement(LucideIcon, { size, strokeWidth: stroke }) : null);
}
