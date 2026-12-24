import type { Metadata } from 'next';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import { photo } from '@/lib/site';
import Grid from './Grid';

export const metadata: Metadata = { title: 'Catalogue' };

export default function Catalogue() {
  return (<>
    <section className="page-hero">
      <Photo src={photo.catalogueHero} alt="Printer pressing a wooden block onto cloth" eager parallax />
      <Lines as="h1" lines={['Pick a pattern']} />
    </section>
    <Grid />
  </>);
}
