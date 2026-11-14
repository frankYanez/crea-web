'use client';
import React from 'react';
import { ArrowButton } from './ArrowButton';

export function CarouselNav({ onPrev, onNext, canPrev = true, canNext = true, size = 42, style, ...rest }) {
  return React.createElement('div', { style: { display: 'flex', gap: 10, ...style }, ...rest },
    React.createElement(ArrowButton, { key: 'left', direction: 'left', size, variant: 'surface', disabled: !canPrev, onClick: onPrev, label: 'Anterior' }),
    React.createElement(ArrowButton, { key: 'right', direction: 'right', size, variant: 'accent', disabled: !canNext, onClick: onNext, label: 'Siguiente' }));
}
