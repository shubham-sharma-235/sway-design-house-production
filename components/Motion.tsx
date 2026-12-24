'use client';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** Areas that show a round label next to the pointer. */
const labels: [string, string][] = [['.trio', 'Browse'], ['.strip', 'Drag']];

/** Smooth scroll, scroll reveals, photo parallax, pointer drift and the cursor label. */
export default function Motion() {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.1, anchors: true });
    lenis.current = l;
    let id = 0;
    const tick = (t: number) => {
      l.raf(t);
      const vh = innerHeight;
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 to 1
        el.style.transform = `translate3d(0,${(p * -6.5).toFixed(2)}%,0)`;
      });
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? l.stop() : l.start());
    addEventListener('scroll-lock', lock);
    return () => { cancelAnimationFrame(id); removeEventListener('scroll-lock', lock); l.destroy(); };
  }, []);

  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.in = '';
      io.unobserve(e.target);
    }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const el = cursor.current!, text = el.firstElementChild as HTMLElement;
    let tx = 0, ty = 0, x = 0, y = 0, id = 0, on = false, last = performance.now();
    // Every photo still in motion, with its current lean (x, y) and hover amount (h).
    type Glide = { img: HTMLElement; x: number; y: number; h: number };
    const moving = new Map<HTMLElement, Glide>();
    let active: HTMLElement | null = null;

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50); last = now;
      const ease = (ms: number) => 1 - Math.exp(-dt / ms); // same speed on 60 Hz and 144 Hz screens
      x += (tx - x) * ease(110); y += (ty - y) * ease(110);
      el.style.transform = `translate3d(${x}px,${y}px,0)`;

      moving.forEach((g, photo) => {
        const hovered = photo === active;
        let gx = 0, gy = 0;
        if (hovered) {
          const r = photo.getBoundingClientRect();
          gx = Math.max(-0.5, Math.min(0.5, (tx - r.left) / r.width - 0.5)) * -3;
          gy = Math.max(-0.5, Math.min(0.5, (ty - r.top) / r.height - 0.5)) * -3;
        }
        g.x += (gx - g.x) * ease(320); g.y += (gy - g.y) * ease(320);
        g.h += ((hovered ? 1 : 0) - g.h) * ease(380);
        if (!hovered && g.h < 0.002) { g.img.style.transform = ''; g.img.style.willChange = ''; moving.delete(photo); return; }
        // The lean is scaled by h, so it never shows an edge while zooming in or out.
        g.img.style.transform = `translate3d(${(g.x * g.h).toFixed(3)}%,${(g.y * g.h).toFixed(3)}%,0) scale(${(1 + g.h * 0.07).toFixed(4)})`;
      });
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX; ty = e.clientY;
      const target = e.target as Element;
      const label = labels.find(([s]) => target.closest?.(s))?.[1];
      if (label) { if (!on) { x = tx; y = ty; } text.textContent = label; }
      on = !!label;
      el.toggleAttribute('data-on', on);

      const photo = target.closest?.<HTMLElement>('.photo') ?? target.closest?.('.craft')?.querySelector<HTMLElement>('.photo') ?? null;
      active = photo && !photo.closest('.hero, .banner, .page-hero') ? photo : null;
      const img = active?.querySelector('img');
      if (active && img && !moving.has(active)) { img.style.willChange = 'transform'; moving.set(active, { img, x: 0, y: 0, h: 0 }); }
    };
    const leave = () => { on = false; active = null; el.removeAttribute('data-on'); };
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(id); removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, []);

  return <div className="cursor" ref={cursor} aria-hidden="true"><span /></div>;
}
