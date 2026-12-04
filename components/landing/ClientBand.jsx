import React from 'react';
import { LogoBand } from '../surfaces/LogoBand';
import { Reveal } from '../motion/Reveal';

const DIR = '/assets/img/clients/';
const CREA_CLIENTS = [
  { name: 'Universidad Militar Nueva Granada', src: DIR + 'umng.png' },
  { name: 'Distribuidora Tributo', src: DIR + 'tributo.png' },
  { name: 'Alcaldía de Florián', src: DIR + 'alcaldia-florian.png' },
  { name: 'Centro Democrático', src: DIR + 'centro-democratico.png' },
  { name: 'Neomundo Bucaramanga', src: DIR + 'neomundo.png' },
  { name: 'Salata', src: DIR + 'salata.png' },
  { name: 'Martín Gutiérrez', src: DIR + 'martin-gutierrez.png' },
  { name: 'Febor', src: DIR + 'febor.png' },
  { name: 'Axpin', src: DIR + 'axpin.png' },
  { name: 'Santamaria Publicity', src: DIR + 'santamaria-publicity.png' },
  { name: 'Sanatorio de Contratación', src: DIR + 'sanatorio-contratacion.png' },
  { name: 'Maison Kathe', src: DIR + 'maison-kathe.png' },
  { name: 'Con Henry se puede', src: DIR + 'con-henry.png' },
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
