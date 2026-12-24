import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuoteButton } from '@/components/Cart';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import { details, gallery } from '@/lib/details';
import { products } from '@/lib/products';
import '../catalogue.css';
import Views from './Views';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: products.find((p) => p.id === id)?.name, description: details[id]?.intro };
}

export default async function JacketPage({ params }: Props) {
  const { id } = await params;
  const at = products.findIndex((p) => p.id === id);
  if (at < 0) notFound();
  const jacket = products[at], d = details[id] ?? {}, tbc = 'To be confirmed';
  const specs = [['Technique', jacket.technique], ['Fabric', d.fabric], ['Lining', d.lining], ['Closure', d.closure], ['Fit', d.fit], ['Made in', d.madeIn], ['Ready in', d.leadTime]];
  const next = [1, 2, 3].map((n) => products[(at + n) % products.length]).filter((p, i, all) => p.id !== id && all.indexOf(p) === i);

  return (<>
    <section className="jacket">
      <header className="jacket-top">
        <Link href="/catalogue">← All jackets</Link>
        <Lines as="h1" lines={[jacket.name]} />
      </header>
      <div className="jacket-body">
        <aside className="jacket-info">
          {d.intro && <p className="jacket-intro">{d.intro}</p>}
          {!!d.highlights?.length && <ul className="jacket-points">{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
          <QuoteButton piece={jacket.name} />
          <details open><summary>The details</summary><dl>{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v ?? tbc}</dd></div>)}</dl></details>
          <details><summary>Looking after it</summary><p>{d.care ?? tbc}</p></details>
          <details><summary>Delivery</summary><p>{d.delivery ?? tbc}</p></details>
        </aside>
        <Views photos={gallery(jacket)} name={jacket.name} alt={jacket.alt} />
      </div>
    </section>
    {next.length > 0 && (
      <section className="section next-up">
        <Lines className="title" lines={['Next on the rail']} />
        <ul>{next.map((p) => (
          <li key={p.id} data-reveal="up"><Link href={`/catalogue/${p.id}`}><Photo src={p.image} alt={p.alt} sizes="(max-width: 900px) 60vw, 30vw" /><h3>{p.name}</h3></Link></li>
        ))}</ul>
      </section>
    )}
  </>);
}
