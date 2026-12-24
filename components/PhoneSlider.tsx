'use client';

import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';

/** Phone slider styles. Wider screens keep the list's own layout. */
const css = `
.phone-slider-timeline { display: none; }

@media (max-width: 760px) {
  .phone-slider { --p: 0; }

  .phone-slider > ul {
    display: flex;
    gap: 16px;
    margin-inline: 0;
    padding-inline: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
  }
  .phone-slider > ul::-webkit-scrollbar { display: none; }

  /* One full card, with the next one peeking in. The scroll reveal is switched off here,
     otherwise later cards would still be fading in as they are swiped to. */
  .phone-slider > ul > li {
    box-sizing: border-box;
    flex: 0 0 74%; /* card size on phones */
    width: 74%;
    min-width: 0;
    max-width: none;
    margin: 0;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  /* First item in each card is the picture: a plain <img> or a wrapper. */
  .phone-slider > ul > li > :first-child {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    max-height: 58vh; /* keeps image, title and text on one screen */
    object-fit: cover;
    overflow: hidden;
  }
  .phone-slider > ul > li > :first-child img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .phone-slider > ul img {
    -webkit-user-drag: none;
    -webkit-user-select: none;
    user-select: none;
  }

  /* Timeline */
  .phone-slider-timeline {
    display: block;
    margin-top: 4px;
    padding: 20px 6px; /* invisible touch area around the thin line */
    cursor: grab;
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
  }
  .phone-slider-line {
    position: relative;
    height: 2px;
    border-radius: 2px;
    background: var(--blush); /* fallback for older browsers */
    background: color-mix(in srgb, var(--plum) 28%, transparent);
  }
  .phone-slider-fill {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--plum);
    transform: scaleX(var(--p));
    transform-origin: left;
  }
  .phone-slider-handle {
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
  .is-hinting > ul > li { animation: phone-slider-nudge 2.6s ease-in-out 0.6s 4; }
  .is-hinting .phone-slider-handle { animation: phone-slider-drag 2.6s ease-in-out 0.6s 4; }
}

@keyframes phone-slider-nudge {
  0%, 55%, 100% { translate: 0; }
  25%, 32% { translate: -32px; }
}
@keyframes phone-slider-drag {
  0%, 55%, 100% { translate: 0; }
  25%, 32% { translate: 32px; }
}

@media (prefers-reduced-motion: reduce) {
  .is-hinting > ul > li,
  .is-hinting .phone-slider-handle { animation: none; }
}
`;

type Props = {
  /** Class of the list, e.g. "values" or "stages". */
  className: string;
  /** The <li> cards. */
  children: ReactNode;
};

/** On phones: a swipeable row of cards with a draggable timeline. */
export default function PhoneSlider({ className, children }: Props) {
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
    // Settle on the nearest card (the last one stops at the right edge).
    const cards = Array.from(el.children) as HTMLElement[];
    const stops = cards.map((c) => Math.min(c.offsetLeft - cards[0].offsetLeft, max));
    const target = stops.reduce((a, b) => (Math.abs(b - el.scrollLeft) < Math.abs(a - el.scrollLeft) ? b : a));
    el.scrollTo({ left: target, behavior: 'smooth' });
    // Turn snapping back on once the card has settled.
    window.setTimeout(() => { if (!dragging.current) el.style.scrollSnapType = ''; }, 500);
  };

  return (
    <div ref={root} className={`phone-slider${inView && !touched ? ' is-hinting' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <ul ref={list} className={className} onScroll={onScroll} onPointerDown={() => setTouched(true)}>
        {children}
      </ul>

      <div
        className="phone-slider-timeline"
        aria-hidden="true"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div ref={line} className="phone-slider-line">
          <span className="phone-slider-fill" />
          <span className="phone-slider-handle" />
        </div>
      </div>
    </div>
  );
}