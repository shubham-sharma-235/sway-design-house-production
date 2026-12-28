import type { Metadata } from 'next';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import { founders } from '@/lib/founders';
import { photo } from '@/lib/site';
import './about.css';

export const metadata: Metadata = { title: 'About', description: 'The story of Sway and the two people who started it.' };

export default function About() {
  return (<>
    <section className="page-hero">
      <Photo src={photo.banner} alt="Two printers leaning across a long table of striped cloth" eager parallax />
      <Lines as="h1" lines={['About Sway']} />
    </section>

    <section className="about-story">
      <h2 data-reveal="up">Sway began with a simple conviction: India’s centuries-old craft traditions belong in contemporary life, not only in memory.</h2>
      <div data-reveal="up">
        <p>Across India, artisans carry skills passed from hand to hand over generations: weaving, block printing, resist dyeing, hand-finishing. These techniques are too intricate to automate and too beautiful to lose.</p>
        <p>We work directly with these makers, honouring their process while shaping it for how people live today.</p>
      </div>
    </section>

    <section className="founders">
      <Lines className="title" lines={['Our founders']} />
      <ul>
        {founders.map((f, i) => (
          <li key={f.name} data-reveal="up" style={{ transitionDelay: `${i * 120}ms` }}>
            {f.photo ? <Photo src={f.photo} alt={f.name} sizes="(max-width: 760px) 100vw, 420px" /> : <div className="founder-blank" aria-hidden="true">{f.initials}</div>}
            <h3>{f.name}</h3>
            <p className="founder-role">{f.role}</p>
            {f.text.map((t) => <p key={t}>{t}</p>)}
          </li>
        ))}
      </ul>
    </section>
  </>);
}
