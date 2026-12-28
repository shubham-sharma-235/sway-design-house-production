import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import { collections } from '@/lib/collections';
import { crafts } from '@/lib/crafts';
import CraftTabs from '../CraftTabs';
import '../craft.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => crafts.map(({ id }) => ({ slug: id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = crafts.find((x) => x.id === slug);
  return { title: c?.title, description: c?.line };
}

export default async function CraftPage({ params }: Props) {
  const { slug } = await params;
  const craft = crafts.find((c) => c.id === slug);
  if (!craft) notFound();
  const atelier = collections.find((c) => c.slug === 'sway-atelier');

  return (
    <div className="cr-page">
      <section className="cr">
        <div className="cr-photos">
          {craft.photos.map((p, i) => <Photo key={p.src} src={p.src} alt={p.alt} sizes="(max-width: 860px) 100vw, 50vw" eager={i === 0} />)}
        </div>
        <div className="cr-side">
          <h1>{craft.title} <span lang="hi">/ {craft.hindi}</span></h1>
          <p className="cr-line">{craft.line}</p>
          <CraftTabs tabs={craft.tabs} label={craft.title} />
        </div>
      </section>

      <section className="cr-steps">
        <h2>{craft.stepsTitle}</h2>
        <ol>{craft.steps.map(([name, text], i) => (
          <li key={name} data-reveal="up" style={{ transitionDelay: `${i * 90}ms` }}><small>0{i + 1}</small><h3>{name}</h3><p>{text}</p></li>
        ))}</ol>
      </section>

      <section className="cr-pieces">
        <h2>Pieces in this craft</h2>
        <ul>
          {craft.piece && <li><Link href={`/catalogue/${craft.piece.id}`}><Photo src={craft.piece.image} alt={craft.piece.alt} sizes="(max-width: 860px) 50vw, 48vw" reveal /><h3>{craft.piece.name}</h3><p>Explore</p></Link></li>}
          {atelier && <li><Link href={`/collections/${atelier.slug}`}><Photo src={atelier.cover} alt="Two models in Sway jackets in a field" sizes="(max-width: 860px) 50vw, 48vw" reveal /><h3>Atelier jackets</h3><p>See all</p></Link></li>}
        </ul>
      </section>

      <section className="cr-others">
        <h2>Other crafts</h2>
        <ul>{crafts.filter((c) => c.id !== slug).map((c) => (
          <li key={c.id}><Link href={`/craft/${c.id}`}><Photo src={c.cover} alt="" sizes="(max-width: 860px) 50vw, 25vw" /><span>{c.title}</span></Link></li>
        ))}</ul>
      </section>
    </div>
  );
}
