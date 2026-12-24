'use client';
import { useEffect, useRef } from 'react';
import { photo, site } from '@/lib/site';
import Photo from './Photo';

const shots: [string, string][] = [
  [photo.gallery1, 'Man in a pink patterned jacket'], [photo.gallery2, 'Pink and white tie-dyed jacket'], [photo.gallery3, 'Dark stitched jacket'],
  [photo.gallery4, 'Woman under a tree in a patterned jacket'], [photo.gallery5, 'Green dotted jacket'], [photo.gallery6, 'Woman in a pale printed jacket'],
  [photo.gallery7, 'Red printed jacket'], [photo.gallery8, 'Dark patterned jacket up close'],
];

/** Endless strip. Cards grow as they pass the centre. Drag to move, hover to pause. */
export default function Carousel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const cards = [...root.children] as HTMLElement[];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, vel = 0, hover = false, drag = false, px = 0, id = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50); last = now;
      const step = innerWidth < 760 ? 190 : Math.max(210, innerWidth * 0.17), n = cards.length, span = step * n;
      if (!drag) { x += vel; vel *= 0.94; if (!hover && !still) x -= dt * 0.04; }
      cards.forEach((c, i) => {
        const p = ((((i * step + x + span / 2) % span) + span) % span) - span / 2;
        const near = Math.max(0, 1 - Math.abs(p) / (step * 1.7));
        const push = Math.sign(p) * Math.min(1, Math.abs(p) / step) * step * 0.3;
        c.style.transform = `translate(-50%,-50%) translateX(${p + push}px) scale(${0.51 + near * 0.49})`;
        c.style.zIndex = String(Math.round(near * 10));
      });
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    const down = (e: PointerEvent) => { drag = true; px = e.clientX; root.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; vel = e.clientX - px; x += vel; px = e.clientX; };
    const up = () => { drag = false; };
    const enter = (e: PointerEvent) => { hover = e.pointerType === 'mouse'; };
    const leave = () => { hover = false; };
    root.addEventListener('pointerdown', down); root.addEventListener('pointermove', move);
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    root.addEventListener('pointerenter', enter); root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(id);
      root.removeEventListener('pointerdown', down); root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', up); root.removeEventListener('pointercancel', up);
      root.removeEventListener('pointerenter', enter); root.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <section className="social">
      <h2 data-reveal="up">Spotted outdoors</h2>
      <p data-reveal="up">More on {site.name}’s Instagram</p>
      <div className="strip" ref={ref}>{shots.map(([src, alt]) => <div className="shot" key={src}><Photo src={src} alt={alt} sizes="320px" /></div>)}</div>
      <a className="pill" href={site.instagram}>Open Instagram</a>
    </section>
  );
}
