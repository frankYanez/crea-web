'use client';
import React from 'react';

export function Input({ label, hint, error, iconLeft, style, id, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || ('in-' + (label || '').replace(/\s+/g, '-').toLowerCase());
  return React.createElement('label', { htmlFor: fid, style: { display: 'grid', gap: 8, ...style } },
    label ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-body)' } }, label) : null,
    React.createElement('span', { style: { display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', minHeight: 48, borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)', border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'var(--accent)' : 'var(--border-subtle)'),
      boxShadow: focus ? '0 0 0 4px var(--focus-ring)' : 'var(--shadow-xs)', transition: 'all var(--duration-fast) var(--ease-out)' } },
      iconLeft ? React.createElement('span', { style: { color: 'var(--text-muted)', display: 'flex' } }, iconLeft) : null,
      React.createElement('input', { id: fid, onFocus: () => setFocus(true), onBlur: () => setFocus(false),
        style: { all: 'unset', flex: 1, minWidth: 0, font: 'var(--type-body)', color: 'var(--text-strong)' }, ...rest })),
    error ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--danger)' } }, error)
      : hint ? React.createElement('span', { style: { font: 'var(--type-body)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' } }, hint) : null);
}
