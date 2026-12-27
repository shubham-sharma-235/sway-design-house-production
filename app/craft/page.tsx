import type { Metadata } from 'next';
import Photo from '@/components/Photo';
import { crafts, workshop } from '@/lib/crafts';
import CraftTabs from './CraftTabs';
import './craft.css';

export const metadata: Metadata = { title: 'Craft', description: crafts.map((c) => c.name).join(', ') };

export default function CraftPage() {
  return (<>
    <CraftTabs crafts={crafts} />
    <section className="cr-end" aria-label="From the workshop">
      {workshop.map(([src, alt], i) => <Photo key={src} src={src} alt={alt} sizes={i ? '(max-width: 760px) 100vw, 34vw' : '100vw'} reveal />)}
    </section>
  </>);
}
