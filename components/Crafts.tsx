'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { photo } from '@/lib/site';
import Photo from './Photo';

const crafts = [
  {
    name: 'Bandhani',
    href: '/craft/bandhani',
    src: photo.craft4,
    alt: 'Bandhani textile craft',
    text: 'In Jodhpur, cloth is bound point by point, the knot before the colour.'
  },
  {
    name: 'Tie and Dye',
    href: '/craft/tie-dye',
    src: photo.craft2,
    alt: 'Tie and dye textile craft',
    text: "In Amer and Jodhpur, a women's self-help group folds and binds each length."
  },
  {
    name: 'Dabu',
    href: '/craft/dabu-print',
    src: photo.craft3,
    alt: 'Dabu printing craft',
    text: 'In Bagru, the pattern is printed in mud to hold back the indigo.'
  },
  {
    name: 'Block Printing',
    href: '/craft/block-print',
    src: photo.craft1,
    alt: 'Hand block printing craft',
    text: 'In Sanganer and Bagru, carved blocks are struck by hand, one by one.'
  },
  {
    name: 'Appliqué',
    href: '/craft/applique',
    src: photo.craft5,
    alt: 'Man in a rust red appliqué jacket',
    text: 'In Barmer, small pieces of cloth are cut, placed and stitched by hand.'
  }
];

/** Five panels, each linked to its craft page. The active one widens and shows its note. */
export default function Crafts() {
  const [active, setActive] = useState(2);
  const touch = useRef(false);
  return (
    <div className="crafts" data-reveal="up">
      {crafts.map((c, i) => (
        <Link key={c.name} href={c.href} className="craft" data-active={i === active || undefined}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}
          onPointerDown={(e) => { touch.current = e.pointerType !== 'mouse'; }}
          onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setActive(i); }}
          onClick={(e) => {
            // On touch screens the first tap opens the panel, the next one opens the page.
            if (touch.current && i !== active) { e.preventDefault(); setActive(i); }
            touch.current = false;
          }}>
          <Photo src={c.src} alt={c.alt} sizes="(max-width: 760px) 100vw, 45vw" />
          <span className="craft-text"><small>{i + 1}</small><b>{c.name}</b><span><em>{c.text}<i>Explore</i></em></span></span>
        </Link>
      ))}
    </div>
  );
}
