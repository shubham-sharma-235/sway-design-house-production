'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { QuoteButton } from '@/components/Cart';
import Photo from '@/components/Photo';
import { products, techniques } from '@/lib/products';
import './catalogue.css';

export default function Grid() {
  const [tech, setTech] = useState('All');
  const list = useMemo(() => products.filter((p) => tech === 'All' || p.technique === tech), [tech]);

  return (
    <section className="section catalogue">
      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by technique">
          {['All', ...techniques].map((t) => <button key={t} aria-pressed={t === tech} onClick={() => setTech(t)}>{t}</button>)}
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
            <h2>{p.name}</h2><p>{[p.technique, p.colour].filter(Boolean).join(' · ')}</p>
            <div className="card-actions">
              <Link className="pill" href={`/catalogue/${p.id}`} aria-label={`Explore ${p.name}`}>Explore</Link>
              <QuoteButton piece={p.name} className="quote-link" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
