'use client';
import React from 'react';

export function Textarea({ label, hint, rows = 4, style, id, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || 'ta-' + (label || '').replace(/\s+/g, '-').toLowerCase();
  return React.createElement('label', { htmlFor: fid, style: { display: 'grid', gap: 8, ...style } },
    label ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-body)' } }, label) : null,
    React.createElement('textarea', { id: fid, rows, onFocus: () => setFocus(true), onBlur: () => setFocus(false),
      style: { all: 'unset', display: 'block', padding: '14px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)',
        border: '1px solid ' + (focus ? 'var(--accent)' : 'var(--border-subtle)'), boxShadow: focus ? '0 0 0 4px var(--focus-ring)' : 'var(--shadow-xs)',
        font: 'var(--type-body)', color: 'var(--text-strong)', resize: 'vertical', transition: 'all var(--duration-fast) var(--ease-out)' }, ...rest }),
    hint ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' } }, hint) : null);
}
