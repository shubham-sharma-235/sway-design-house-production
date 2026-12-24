import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuoteButton } from '@/components/Cart';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import StickyCta from '@/components/StickyCta';
import { collections } from '@/lib/collections';
import '@/components/collections.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => collections.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return { title: c?.name, description: c?.line };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  const other = collections.find((x) => x.slug !== slug);

  return (
    <div className="coll" data-tone={c.tone}>
      <header className="coll-top">
        <Photo src={c.cover} alt={c.coverAlt} sizes="(max-width: 760px) 100vw, 60vw" eager parallax />
        <div>
          <Lines as="h1" lines={[c.name]} /><p>{c.line}</p><QuoteButton piece={c.topic} label={c.cta} />
        </div>
      </header>

      <section className="coll-body">
        {/* <div className="coll-intro" data-reveal="up"><h2>{c.heading}</h2><p>{c.intro}</p></div> */}
        <ul className="coll-pieces" data-count={c.pieces.length}>
          {c.pieces.map((p) => {
            const card = <><Photo src={p.image} alt={p.alt} sizes="(max-width: 760px) 100vw, 40vw" reveal /><h3>{p.name}</h3><p>{p.note}</p></>;
            return <li key={p.name}>{p.href ? <Link href={p.href}>{card}</Link> : card}</li>;
          })}
        </ul>
      </section>

      <section className="coll-ask">
        <div data-reveal="up"><h2>{c.ask}</h2><p>{c.askText}</p><QuoteButton piece={c.topic} label={c.cta} /></div>
        <ol data-reveal="up">{c.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      {other && <Link className="coll-next" href={`/collections/${other.slug}`}><span>Next collection</span><b>{other.name} <i aria-hidden="true">→</i></b></Link>}
      <StickyCta name={c.name} label={c.cta} topic={c.topic} />
    </div>
  );
}
