'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Photo from '@/components/Photo';
import type { Craft } from '@/lib/crafts';

/** Swipe, scroll sideways or use the buttons. */
function Slider({ photos, name }: { photos: string[]; name: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (n: number) => {
    const t = track.current!;
    t.scrollTo({ left: ((n + photos.length) % photos.length) * t.clientWidth, behavior: 'smooth' });
  };
  return (
    <div className="cr-slider" role="group" aria-roledescription="carousel" aria-label={`${name} photos`}>
      <div className="cr-track" ref={track} tabIndex={0} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {photos.map((src, i) => <Photo key={src} src={src} alt={`${name}, photo ${i + 1}`} sizes="(max-width: 900px) 100vw, 58vw" eager={i === 0} />)}
      </div>
      <div className="cr-controls">
        <button onClick={() => go(at - 1)} aria-label="Previous photo">←</button>
        <div className="cr-bars">{photos.map((src, i) => <button key={src} aria-label={`Photo ${i + 1}`} aria-current={i === at || undefined} onClick={() => go(i)} />)}</div>
        <button onClick={() => go(at + 1)} aria-label="Next photo">→</button>
      </div>
    </div>
  );
}

export default function CraftTabs({ crafts }: { crafts: Craft[] }) {
  const [at, setAt] = useState(0);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const craft = crafts[at];

  // /craft#dabu-print opens that craft directly.
  useEffect(() => {
    const read = () => { const i = crafts.findIndex((c) => `#${c.id}` === location.hash); if (i >= 0) setAt(i); };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, [crafts]);

  const choose = (i: number) => {
    setAt(i);
    history.replaceState(history.state, '', `#${crafts[i].id}`);
    // Chosen from further down: go back to the first photo of the new craft.
    const top = root.current!.getBoundingClientRect().top;
    if (top < -80) scrollTo({ top: scrollY + top, behavior: 'smooth' });
  };
  const keys = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + crafts.length) % crafts.length;
    choose(next); tabs.current[next]?.focus();
  };

  return (
    <section className="cr" ref={root}>
      <div className="cr-photos" key={craft.id}>
        <Slider photos={craft.slides} name={craft.name} />
        <div className="cr-more">{craft.more.map((src, i) => <Photo key={src} src={src} alt={`${craft.name}, detail ${i + 1}`} sizes="(max-width: 900px) 50vw, 29vw" />)}</div>
      </div>
      <div className="cr-side">
        <h1>Craft</h1>
        <div className="cr-tabs" role="tablist" aria-label="Crafts" onKeyDown={keys}>
          {crafts.map((c, i) => (
            <button key={c.id} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`tab-${c.id}`} aria-selected={i === at} aria-controls="craft-text" tabIndex={i === at ? 0 : -1} onClick={() => choose(i)}>{c.name}</button>
          ))}
        </div>
        <div className="cr-text" role="tabpanel" id="craft-text" aria-labelledby={`tab-${craft.id}`} key={craft.id}>
          <p className="cr-story">{craft.story}</p>
          <dl><div><dt>How it’s done</dt><dd>{craft.process}</dd></div><div><dt>Where</dt><dd>{craft.region}</dd></div></dl>
          {craft.jackets.length > 0 && <>
            <h2>Jackets in this craft</h2>
            <ul>{craft.jackets.slice(0, 3).map((j) => <li key={j.id}><Link href={`/catalogue/${j.id}`}><Photo src={j.image} alt="" sizes="160px" /><span>{j.name}</span></Link></li>)}</ul>
          </>}
          <Link className="cr-all" href="/collections/sway-atelier">See all jackets <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
