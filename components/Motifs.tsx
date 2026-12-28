'use client';

import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';

const I = 'var(--plum)', M = 'var(--saffron)', T = 'var(--brick)', L = 'var(--blush)', P = 'var(--paper)';
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Original pattern tiles, drawn like printing blocks. Pieces move on hover. */
const Leaves = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true"><rect width="240" height="240" fill={T} />
    {seq(9).map((i) => <g key={i} transform={`translate(${40 + (i % 3) * 80} ${40 + Math.floor(i / 3) * 80})`}>
      <path className="m-turn" d="M-30 30C-30-8-8-30 30-30 30 8 8 30-30 30Z" fill={i % 2 ? M : P} /></g>)}</svg>
);
const Dots = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true"><rect width="240" height="240" fill={I} />
    {seq(90).map((i) => { const a = i * 2.39996, r = 11.4 * Math.sqrt(i + 0.4);
      return <circle key={i} className="m-pop" style={{ transitionDelay: `${i * 5}ms` }} cx={(120 + r * Math.cos(a)).toFixed(1)} cy={(120 + r * Math.sin(a)).toFixed(1)} r={(2.4 + i / 28).toFixed(1)} fill={i % 5 ? L : M} />; })}</svg>
);
const Weave = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true"><rect width="240" height="240" fill={M} />
    {seq(6).map((i) => <rect key={i} className="m-slide" x="-20" y={8 + i * 40} width="280" height="24" fill={P} />)}
    {seq(36).map((i) => { const c = i % 6, r = Math.floor(i / 6); return (c + r) % 2 ? null : <rect key={i} x={8 + c * 40} y={r * 40} width="24" height="40" fill={I} />; })}</svg>
);
const Ripples = () => (
  <svg viewBox="0 0 240 240" aria-hidden="true"><rect width="240" height="240" fill={L} />
    {seq(8).map((i) => <path key={i} className="m-wave" style={{ transitionDelay: `${i * 35}ms` }} d={`M-60 ${22 + i * 30}${' q15-24 30 0t30 0'.repeat(6)}`} fill="none" stroke={i % 3 === 1 ? T : I} strokeWidth="9" />)}</svg>
);

const values = [
  {
    image: '/assets/values-1.avif',
    name: 'Curiosity',
    text: 'We keep exploring materials, techniques and new ways of making.'
  },
  {
    image: '/assets/values-2.avif',
    name: 'Respect',
    text: 'For the people, the materials and the time good work takes.'
  },
  {
    image: '/assets/values-3.avif',
    name: 'Intentionality',
    text: 'Every choice is considered, from material to collaboration.'
  },
  {
    image: '/assets/values-4.avif',
    name: 'Integrity',
    text: 'We stay honest to the craft, the product and our promise.'
  }
];

/** Phone slider styles. Wider screens keep the existing .values layout. */
const css = `
.values-timeline { display: none; }

/* Laptops: images shrink to fit their column, so the last one isn't cut off. */
@media (min-width: 768px) {
  .values-slider .values > li { min-width: 0; }
  .values-slider .values > li > img { max-width: 100%; height: auto; }
}

@media (max-width: 767px) {
  .values-slider { --p: 0; }

  .values-slider .values {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    /* run to the screen edge, so the next card peeks in */
    margin-right: calc(var(--gutter) * -1);
    padding-right: var(--gutter);
  }
  .values-slider .values::-webkit-scrollbar { display: none; }

  /* Small square cards that scale with the phone. The scroll reveal is switched off here,
     otherwise cards 2-4 would still be fading in as they are swiped to. */
  .values-slider .values > li {
    box-sizing: border-box;
    --card: min(68vw, 300px, 58vh);
    flex: 0 0 var(--card);
    width: var(--card);
    min-width: 0;
    max-width: none;
    margin: 0;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .values-slider .values > li > img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    -webkit-user-select: none;
    user-select: none;
    margin-bottom: 18px;
  }

  /* Timeline */
  .values-timeline {
    display: block;
    margin-top: 4px;
    padding: 20px 6px; /* invisible touch area around the thin line */
    cursor: grab;
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
  }
  .values-line {
    position: relative;
    height: 1px;
    background: var(--blush);
  }
  .values-fill {
    position: absolute;
    inset: 0;
    background: var(--plum);
    transform: scaleX(var(--p));
    transform-origin: left;
  }
  .values-handle {
    position: absolute;
    top: 50%;
    left: calc(var(--p) * 100%);
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border-radius: 50%;
    background: var(--plum);
  }

  /* Hint: card and handle move together, 4 times, until the first touch. */
  .is-hinting .values > li { animation: values-nudge 2.6s ease-in-out 0.6s 4; }
  .is-hinting .values-handle { animation: values-drag 2.6s ease-in-out 0.6s 4; }
}

@keyframes values-nudge {
  0%, 55%, 100% { translate: 0; }
  25%, 32% { translate: -32px; }
}
@keyframes values-drag {
  0%, 55%, 100% { translate: 0; }
  25%, 32% { translate: 32px; }
}

@media (prefers-reduced-motion: reduce) {
  .is-hinting .values > li,
  .is-hinting .values-handle { animation: none; }
}
`;

export default function Values() {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [inView, setInView] = useState(false);
  const [touched, setTouched] = useState(false);

  // Play the drag hint only while the slider is on screen.
  useEffect(() => {
    if (!list.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(list.current);
    return () => io.disconnect();
  }, []);

  const maxScroll = () => (list.current ? list.current.scrollWidth - list.current.clientWidth : 0);

  // Keep the timeline in step with the cards (no re-render per frame).
  const onScroll = () => {
    const max = maxScroll();
    if (!list.current || max <= 0) return;
    const p = Math.min(1, Math.max(0, list.current.scrollLeft / max));
    root.current?.style.setProperty('--p', p.toFixed(4));
    if (p > 0.02) setTouched(true);
  };

  // The timeline can be dragged or tapped too.
  const seek = (clientX: number) => {
    if (!line.current || !list.current) return 0;
    const box = line.current.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    list.current.scrollLeft = p * maxScroll();
    return p;
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    setTouched(true);
    if (list.current) list.current.style.scrollSnapType = 'none';
    seek(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) seek(e.clientX);
  };
  const onUp = () => {
    const el = list.current;
    if (!dragging.current || !el) return;
    dragging.current = false;
    const max = maxScroll();
    // Settle on the nearest card.
    const first = el.children[0] as HTMLElement;
    const stops = Array.from(el.children, (c) => Math.min(max, (c as HTMLElement).offsetLeft - first.offsetLeft));
    const target = stops.reduce((a, b) => (Math.abs(b - el.scrollLeft) < Math.abs(a - el.scrollLeft) ? b : a));
    el.scrollTo({ left: target, behavior: 'smooth' });
    // Turn snapping back on once the card has settled.
    window.setTimeout(() => { if (!dragging.current) el.style.scrollSnapType = ''; }, 500);
  };

  return (
    <div ref={root} className={`values-slider${inView && !touched ? ' is-hinting' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <ul ref={list} className="values" onScroll={onScroll} onPointerDown={() => setTouched(true)}>
        {values.map((v, i) => (
          <li
            key={v.name}
            data-reveal="up"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <img
              src={v.image}
              alt={v.name}
              loading="lazy"
              draggable={false}
            />
            <h3>{v.name}</h3>
            <p>{v.text}</p>
          </li>
        ))}
      </ul>

      <div
        className="values-timeline"
        aria-hidden="true"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div ref={line} className="values-line">
          <span className="values-fill" />
          <span className="values-handle" />
        </div>
      </div>
    </div>
  );
}