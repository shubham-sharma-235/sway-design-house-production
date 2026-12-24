import type { Metadata } from 'next';
import Lines from '@/components/Lines';
import Photo from '@/components/Photo';
import { photo, site } from '@/lib/site';
import Form from './Form';

export const metadata: Metadata = { title: 'Contact' };

export default function Contact() {
  return (<>
    <section className="page-hero">
      <Photo src={photo.contactHero} alt="Printers gathered around a long table in the workshop" eager parallax />
      <Lines as="h1" lines={['Ask away,', 'we’re listening']} />
    </section>
    <section className="section contact">
      <div className="contact-side" data-reveal="up">
        <h2>Write or call</h2>
        <p>Between sizes? Planning a big order? Have an idea for a print? Send it over.</p>
        <dl><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd><dt>Phone</dt><dd>{site.phone}</dd></dl>
        <Photo src={photo.contactSide} alt="Older printer in a cap stamping cloth by hand" sizes="(max-width: 760px) 100vw, 35vw" reveal parallax />
      </div>
      <Form />
    </section>
  </>);
}
