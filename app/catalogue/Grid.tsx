'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Photo from '@/components/Photo';
import { craftSlug } from '@/lib/craft-links';
import { products, techniques } from '@/lib/products';
import './catalogue.css';

/** Reads ?craft=bandhani from the address, so a craft page can link to its own jackets. */
function FromAddress({ onCraft }: { onCraft: (technique: string, linked: boolean) => void }) {
  const craft = useSearchParams().get('craft');
  useEffect(() => {
    const found = techniques.find((t) => craftSlug(t) === craft);
    onCraft(found ?? 'All', !!found);
  }, [craft, onCraft]);
  return null;
}

export default function Grid() {
  const top = useRef<HTMLElement>(null);
  const picked = useRef(false);
  const [tech, setTech] = useState('All');
  const list = useMemo(() => products.filter((p) => tech === 'All' || p.technique === tech), [tech]);

  const fromAddress = useCallback((t: string, linked: boolean) => {
    setTech(t);
    // Arriving from a craft page: go straight to the jackets. Choosing a filter here keeps the page still.
    if (linked && !picked.current) setTimeout(() => top.current?.scrollIntoView({ behavior: 'instant' }), 80);
    picked.current = false;
  }, []);
  const choose = (t: string) => {
    if (t === tech) return;
    picked.current = true;
    setTech(t);
    history.replaceState(null, '', t === 'All' ? location.pathname : `?craft=${craftSlug(t)}`);
  };

  return (
    <section className="section catalogue" ref={top}>
      <Suspense><FromAddress onCraft={fromAddress} /></Suspense>
      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by technique">
          {['All', ...techniques].map((t) => <button key={t} aria-pressed={t === tech} onClick={() => choose(t)}>{t}</button>)}
        </div>
        <p role="status">{list.length} {list.length === 1 ? 'jacket' : 'jackets'}</p>
      </div>
      <p className="colour-line">Every jacket can be made in other colours on request.</p>
      <ul className="grid rack" key={tech}>
        {list.map((p, i) => (
          <li key={p.id} id={p.id} className="card" style={{ animationDelay: `${Math.min(i, 8) * 55}ms` }}>
            <Link href={`/catalogue/${p.id}`} className="card-img" tabIndex={-1} aria-hidden="true">
              <Photo src={p.image} alt="" sizes="(max-width: 760px) 50vw, 25vw" />
              {p.hover && <Photo className="card-hover" src={p.hover} alt="" sizes="(max-width: 760px) 50vw, 25vw" />}
            </Link>
            <h2><Link href={`/catalogue/${p.id}`}>{p.name}</Link></h2>
          </li>
        ))}
      </ul>
    </section>
  );
}
