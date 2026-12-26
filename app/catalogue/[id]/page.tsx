import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuoteButton } from '@/components/Cart';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import { care, craftStories, handmade, products } from '@/lib/products';
import '../catalogue.css';
import Views from './Views';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = products.find((x) => x.id === id);
  return { title: p?.name, description: p?.description };
}

export default async function JacketPage({ params }: Props) {
  const { id } = await params;
  const at = products.findIndex((p) => p.id === id);
  if (at < 0) notFound();
  const p = products[at];
  const story = p.technique && craftStories[p.technique];
  // Rows without a value in the sheet are left out.
  const facts = [['Craft', p.technique], ['Colour', p.colour], ['Made in', p.origin]].filter(([, v]) => v);
  const make = [['Fabric', [p.fabric, p.composition].filter(Boolean).join(' · ')], ['Pattern', p.pattern], ['Lining', p.lining], ['Closure', p.closure]].filter(([, v]) => v);
  const next = [1, 2, 3].map((n) => products[(at + n) % products.length]);

  return (<>
    <section className="jacket">
      <Link className="jacket-back" href="/collections/sway-atelier">← All jackets</Link>
      <div className="jacket-body">
        {p.photos.length ? <Views photos={p.photos} name={p.name} alt={p.alt} /> : <div className="views-empty"><Photo src="" alt="" /></div>}
        <div className="jacket-info">
          <Lines as="h1" lines={[p.name]} />
          <p className="jacket-intro">{p.description}</p>
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <QuoteButton piece={p.name} />
          <div className="colour-note"><p><strong>Want it in another colour?</strong> This piece can be made in different colours on request.</p><QuoteButton piece={p.name} className="quote-link" label="Ask about colours" /></div>
          {make.length > 0 && <details open><summary>Fabric and make</summary><dl>{make.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></details>}
          {p.fit && <details><summary>Fit</summary><p>{p.fit}</p></details>}
          {story && <details><summary>The craft</summary><p>{story}</p></details>}
          <details><summary>Care</summary><p>{care} {handmade(p.technique)}</p></details>
        </div>
      </div>
    </section>
    <section className="section next-up">
      <Lines className="title" lines={['Next on the rail']} />
      <ul>{next.map((n) => (
        <li key={n.id} data-reveal="up"><Link href={`/catalogue/${n.id}`}><Photo src={n.image} alt={n.alt} sizes="(max-width: 900px) 60vw, 30vw" /><h3>{n.name}</h3></Link></li>
      ))}</ul>
    </section>
  </>);
}
