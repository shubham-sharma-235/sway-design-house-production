import Link from 'next/link';
import { collections } from '@/lib/collections';
import Lines from './Lines';
import Photo from './Photo';
import './collections.css';

/** Home page section: two equal photos, edge to edge, each leading to its own collection page. */
export default function Collections() {
  return (
    <section className="duo">
      <Lines className="duo-title" lines={['Our Collections']} />
      <div className="duo-panels">
        {collections.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className="duo-panel">
            <Photo src={c.cover} alt={c.coverAlt} sizes="(max-width: 760px) 100vw, 50vw" />
            <span className="duo-text"><b>{c.name}</b><span>{c.line}</span><em>Explore</em></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
