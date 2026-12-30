
import Link from 'next/link';
import { policies } from '@/lib/policies';
import { instagramName, phoneLink } from '@/lib/contact';
import { site } from '@/lib/site';
import { QuoteButton } from './Cart';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="foot">
        <section className="foot-quote">
          <h2>Get in Touch</h2>
          <p>For enquiries, orders, or any questions, <br />
            feel free to get in touch.</p>
          <QuoteButton className="pill" label="Get a quote" />
        </section>

        <nav aria-label="Quick links">
          <h3>Quick links</h3>
          <Link href="/">Home</Link>
          <Link href="/collections/sway-atelier">Atelier</Link>
          <Link href="/collections/sway-classics">Classics</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/look-book">Look book</Link>
        </nav>

        <section>
          <h3>Get in touch</h3>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`mailto:${site.emailPr}`}>{site.emailPr}</a>
          {site.phone && <a href={phoneLink()}>{site.phone}</a>}
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${instagramName}`}>{instagramName}</a>
        </section>
      </div>

      <p
        className="giant"
        data-reveal="letters"
        aria-hidden="true"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '40px 0 25px',
        }}
      >
        <img
          src="/assets/nav-logo-white-footer.png"
          alt=""
          style={{
            width: '1580px',
            maxWidth: '85%',
            height: 'auto',
            objectFit: 'contain',
            opacity: 0.1,
            display: 'block',
            transition: 'opacity 0.5s ease',
            paddingTop: '3.4rem'
          }}
        />
      </p>

      <div className="foot-base">
        <span>© {new Date().getFullYear()} {site.name}</span>

        <nav aria-label="Legal">
          {policies.map((p) => (
            <Link key={p.slug} href={`/policies/${p.slug}`}>
              {p.title}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
