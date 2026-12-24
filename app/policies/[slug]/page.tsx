import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import Lines from '@/components/Lines';
import { policies } from '@/lib/policies';
import { site } from '@/lib/site';
import './policy.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => policies.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: policies.find((p) => p.slug === slug)?.title };
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const withEmail = (text: string) => text.split(site.email).map((t, i) => <Fragment key={i}>{i > 0 && <a href={`mailto:${site.email}`}>{site.email}</a>}{t}</Fragment>);

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = policies.find((p) => p.slug === slug);
  if (!policy) notFound();
  return (
    <section className="section legal">
      <header>
        <Lines as="h1" className="title" lines={[policy.title]} />
        <p>Effective {policy.updated}</p>
      </header>
      <nav aria-label="On this page">
        <ol>{policy.parts.map(([h]) => <li key={h}><a href={`#${anchor(h)}`}>{h}</a></li>)}</ol>
      </nav>
      <article>
        <p className="legal-intro">{policy.intro}</p>
        {policy.parts.map(([h, blocks]) => (
          <section key={h} id={anchor(h)}><h2>{h}</h2>
            {blocks.map((b, i) => Array.isArray(b) ? <ul key={i}>{b.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{withEmail(b)}</p>)}
          </section>
        ))}
        {policies.filter((p) => p.slug !== slug).map((p) => <p key={p.slug}>See also: <Link href={`/policies/${p.slug}`}>{p.title}</Link></p>)}
      </article>
    </section>
  );
}
