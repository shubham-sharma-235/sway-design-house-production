'use client';
import { useState } from 'react';
import { photo } from '@/lib/site';
import Photo from './Photo';

const crafts = [
  {
    name: 'Bandhani',
    src: photo.craft4,
    alt: 'Bandhani textile craft',
    text: 'In Jodhpur, cloth is bound point by point, the knot before the colour.'
  },
  {
    name: 'Tie and Dye',
    src: photo.craft2,
    alt: 'Tie and dye textile craft',
    text: "In Amer and Jodhpur, a women's self-help group folds and binds each length."
  },
  {
    name: 'Dabu',
    src: photo.craft3,
    alt: 'Dabu printing craft',
    text: 'In Bagru, the pattern is printed in mud to hold back the indigo.'
  },
  {
    name: 'Block Printing',
    src: photo.craft1,
    alt: 'Hand block printing craft',
    text: 'In Sanganer and Bagru, carved blocks are struck by hand, one by one.'
  }
];

/** Four panels; the active one widens and shows its note. */
export default function Crafts() {
  const [active, setActive] = useState(2);
  return (
    <div className="crafts" data-reveal="up">
      {crafts.map((c, i) => (
        <button key={c.name} className="craft" data-active={i === active || undefined} aria-pressed={i === active}
          onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
          <Photo src={c.src} alt={c.alt} sizes="(max-width: 760px) 100vw, 45vw" />
          <span className="craft-text"><small>{i + 1}</small><b>{c.name}</b><span><em>{c.text}</em></span></span>
        </button>
      ))}
    </div>
  );
}
