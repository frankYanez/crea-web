import React from 'react';
import { LogoBand } from '../surfaces/LogoBand';
import { Reveal } from '../motion/Reveal';

const CREA_CLIENTS = [
  { name: 'Nativo' }, { name: 'Rápido' }, { name: 'Conexión Más' },
  { name: 'Local' }, { name: 'Vera' }, { name: 'Pampa' }, { name: 'Fresco' },
];

export function ClientBand() {
  return <section style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-page)', paddingBlock: 'clamp(28px,3vw,44px)' }}>
    <div className="crea-container">
      <Reveal>
        <LogoBand label="Marcas que confían en Crea" tools={CREA_CLIENTS} />
      </Reveal>
    </div>
  </section>;
}
