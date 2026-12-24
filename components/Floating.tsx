'use client';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

export default function Floating() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(scrollY > innerHeight);
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  return (<>
    <a className="float chat" href={site.whatsapp ? `https://wa.me/${site.whatsapp}` : '/contact'} aria-label="Chat with us">
      <svg viewBox="0 0 24 24"><path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5" /></svg>
    </a>
    <button className="float up" data-show={show || undefined} tabIndex={show ? 0 : -1} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg viewBox="0 0 24 24"><path d="M12 20V5M6 11l6-6 6 6" /></svg>
    </button>
  </>);
}
