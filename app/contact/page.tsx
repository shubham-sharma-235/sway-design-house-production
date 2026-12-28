import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import { phoneLink, whatsappLink } from '@/lib/contact';
import { photo, site } from '@/lib/site';
import './contact.css';

export const metadata: Metadata = { title: 'Contact' };

const soon = 'Number coming soon';
/** Phone and WhatsApp become links once their numbers are added in lib/site.ts. */
const cards: { name: string; text: string; href?: string; icon: ReactNode; main?: boolean }[] = [
  { name: 'Book a call', text: 'Pick a 30 minute slot', href: site.calendly, main: true, icon: <path d="M4 6h16v14H4zM4 10.5h16M8.5 3.5V8M15.5 3.5V8" /> },
  { name: 'Email', text: site.email, href: `mailto:${site.email}`, icon: <path d="M3.5 6h17v12.5h-17zM3.5 7l8.5 6.5L20.5 7" /> },
  { name: 'Phone', text: site.phone || soon, href: site.phone ? phoneLink() : undefined, icon: <path d="M5 4h4l1.6 4.4-2.2 1.7a12 12 0 0 0 5.5 5.5l1.7-2.2L20 15v4a1.5 1.5 0 0 1-1.6 1.5C10.800 20 4 13.200 3.500 5.600A1.500 1.500 0 0 1 5 4z" /> },
  { name: 'WhatsApp', text: site.whatsapp ? 'Send us a message' : soon, href: site.whatsapp ? whatsappLink() : undefined, icon: <path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5" /> },
];

export default function Contact() {
  return (<>
    <section className="page-hero">
      <Photo src={photo.contactHero} alt="Printers gathered around a long table in the workshop" eager parallax />
      <Lines as="h1" lines={['Ask away,', 'we’re listening']} />
    </section>
    <section className="reach">
      <p className="reach-lead" data-reveal="up">Planning an order, or have an idea for a piece? Choose whichever way suits you.</p>
      <ul>
        {cards.map(({ name, text, href, icon, main }, i) => {
          const inside = <><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg><h2>{name}</h2><p>{text}</p></>;
          const look = `reach-card${main ? ' reach-main' : ''}`;
          return (
            <li key={name} data-reveal="up" style={{ transitionDelay: `${i * 80}ms` }}>
              {href ? <a className={look} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{inside}</a> : <div className={look}>{inside}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  </>);
}
