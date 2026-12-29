'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Shot } from '@/lib/classics';
import Photo from './Photo';
import './gallery.css';

const glide = 'cubic-bezier(.16, 1, .3, 1)';

/** Photo grid. A photo opens full screen: arrows, arrow keys or a swipe move on, a click zooms, Escape closes. */
export default function Gallery({ shots, name }: { shots: Shot[]; name: string }) {
  const [at, setAt] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [small, setSmall] = useState(''); // the grid's copy, shown at once while the large one loads
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const press = useRef<{ x: number; y: number } | null>(null);
  const isOpen = at !== null;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const copy = (i: number) => tiles.current[i]?.querySelector('img')?.currentSrc ?? '';

  const go = useCallback((by: number) => {
    if (at === null) return;
    const next = (at + by + shots.length) % shots.length;
    setZoom(false); setSmall(copy(next)); setAt(next);
    if (!calm()) stage.current?.animate([{ opacity: 0, transform: `translateX(${by * 36}px)` }, { opacity: 1, transform: 'none' }], { duration: 550, easing: glide });
  }, [at, shots.length]);

  /** The move between a photo's place in the grid and the full screen. */
  const fromTile = (i: number) => {
    const t = tiles.current[i]?.getBoundingClientRect(), s = stage.current?.getBoundingClientRect();
    if (!t || !s || t.bottom < 0 || t.top > innerHeight) return { opacity: 0, transform: 'scale(.94)' };
    return { opacity: 0.2, transform: `translate(${t.x + t.width / 2 - s.x - s.width / 2}px, ${t.y + t.height / 2 - s.y - s.height / 2}px) scale(${t.height / s.height})` };
  };
  const open = (i: number) => { setSmall(copy(i)); setAt(i); };
  const close = async () => {
    if (at === null) return;
    setZoom(false);
    if (!calm()) {
      dialog.current?.setAttribute('data-closing', '');
      await stage.current?.animate([{ opacity: 1, transform: 'none' }, fromTile(at)], { duration: 380, easing: 'cubic-bezier(.5, 0, .2, 1)', fill: 'forwards' }).finished.catch(() => {});
    }
    setAt(null);
  };

  useEffect(() => {
    const d = dialog.current!;
    if (isOpen && !d.open) {
      d.removeAttribute('data-closing');
      d.showModal();
      stage.current?.getAnimations().forEach((a) => a.cancel());
      if (!calm()) stage.current?.animate([fromTile(at), { opacity: 1, transform: 'none' }], { duration: 700, easing: glide });
    }
    if (!isOpen && d.open) d.close();
    dispatchEvent(new CustomEvent('scroll-lock', { detail: isOpen }));
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps
  // Lets the page scroll again if the visitor leaves with a photo open.
  useEffect(() => () => { dispatchEvent(new CustomEvent('scroll-lock', { detail: false })); }, []);

  const aim = (e: PointerEvent<HTMLElement>) => {
    const r = stage.current!.getBoundingClientRect();
    stage.current!.style.setProperty('--at', `${((e.clientX - r.x) / r.width) * 100}% ${((e.clientY - r.y) / r.height) * 100}%`);
  };
  const up = (e: PointerEvent<HTMLElement>) => {
    const from = press.current;
    press.current = null;
    if (!from) return;
    const x = e.clientX - from.x, y = e.clientY - from.y;
    if (!zoom && Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) return go(x < 0 ? 1 : -1);
    if (Math.hypot(x, y) < 8) { aim(e); setZoom((z) => !z); }
  };
  const near = isOpen ? [...new Set([(at + 1) % shots.length, (at - 1 + shots.length) % shots.length])].filter((i) => i !== at) : [];
  const big = '(max-width: 760px) 100vw, 75vw';

  return (<>
    <ul className="gallery">
      {shots.map((s, i) => (
        <li key={s.src}>
          <button ref={(el) => { tiles.current[i] = el; }} onClick={() => open(i)} aria-label={`Open photo ${i + 1} of ${shots.length}: ${s.alt}`} aria-haspopup="dialog">
            <Photo src={s.src} alt="" sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw" reveal />
          </button>
        </li>
      ))}
    </ul>

    <dialog ref={dialog} className="lightbox" aria-label={`${name} photos`} data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); close(); }} onClose={() => setAt(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
      {isOpen && (<>
        <div className="lightbox-top"><span role="status">{at + 1} / {shots.length}</span><button onClick={close} autoFocus aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg></button></div>
        <div className="lightbox-view" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="lightbox-stage" ref={stage} data-zoom={zoom || undefined}
            onPointerDown={(e) => { press.current = e.isPrimary && !e.button ? { x: e.clientX, y: e.clientY } : null; }} onPointerUp={up}
            onPointerCancel={() => { press.current = null; }} onPointerMove={(e) => { if (zoom) aim(e); }}>
            <div className="lightbox-photo" key={at} style={small ? { backgroundImage: `url("${small}")` } : undefined}>
              <Image src={shots[at].src} alt={shots[at].alt} fill sizes={zoom ? '150vw' : big} quality={80} loading="eager" draggable={false} />
            </div>
          </div>
        </div>
        {shots.length > 1 && (<>
          <button className="lightbox-step" data-to="prev" onClick={() => go(-1)} aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8" /></svg></button>
          <button className="lightbox-step" data-to="next" onClick={() => go(1)} aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg></button>
        </>)}
        {/* The photos on either side load ahead, so moving on feels instant. */}
        <div className="lightbox-ahead" aria-hidden="true">{near.map((i) => <Image key={shots[i].src} src={shots[i].src} alt="" fill sizes={big} quality={80} loading="eager" fetchPriority="low" />)}</div>
      </>)}
    </dialog>
  </>);
}
