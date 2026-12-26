'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { products } from '@/lib/products';
import { nav, site } from '@/lib/site';
import Logo from './Logo';
import Photo from './Photo';
import './header.css';

export default function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [panel, setPanel] = useState<'search' | 'menu' | null>(null);
  const [q, setQ] = useState('');

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 6) return;
      setHidden(scrollY > last && scrollY > 140);
      last = scrollY;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setPanel(null), [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);

  const term = q.trim().toLowerCase();
  const found = products.filter((p) => !term || `${p.name} ${p.technique}`.toLowerCase().includes(term)).slice(0, 4);
  const link = (href: string) => {
    const label = nav.find((n) => n.href === href)?.label ?? 'Look book';
    // Jacket pages belong to Atelier, so it stays underlined there too.
    const here = pathname === href || (href === '/collections/sway-atelier' && pathname.startsWith('/catalogue'));
    return <Link key={href} href={href} aria-current={here ? 'page' : undefined}>{label}</Link>;
  };
  const left = ['/', '/collections/sway-atelier', '/collections/sway-classics'].map(link), right = ['/contact', '/look-book'].map(link);

  return (
    <header className="header" data-hidden={(hidden && !panel) || undefined}>
      <div className="bar">
        <nav className="nav" aria-label="Main">{left}</nav>
        <button className="icon burger" aria-expanded={panel === 'menu'} aria-label="Menu" onClick={() => setPanel(panel === 'menu' ? null : 'menu')}><i /><i /></button>
        <Link href="/" className="wordmark" aria-label={`${site.name}, home`}><Logo /></Link>
        <div className="tools">
          <nav className="nav" aria-label="More">{right}</nav>
          {/* <button className="icon" aria-label="Search" aria-expanded={panel === 'search'} onClick={() => setPanel(panel === 'search' ? null : 'search')}>
            <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          </button> */}
        </div>
      </div>
      {panel === 'menu' && <nav className="panel menu" aria-label="Mobile">{left}{right}</nav>}
      {panel === 'search' && (
        <div className="panel">
          <input type="search" autoFocus placeholder="Search jackets" aria-label="Search jackets" value={q} onChange={(e) => setQ(e.target.value)} />
          {found.length ? <ul className="found">{found.map((p) => (
            <li key={p.id}><Link href={`/catalogue/${p.id}`} onClick={() => setPanel(null)}><Photo src={p.image} alt="" sizes="120px" /><span>{p.name}<small>{p.technique}</small></span></Link></li>
          ))}</ul> : <p>No jackets match “{q}”. Try “print” or “stitch”.</p>}
        </div>
      )}
    </header>
  );
}
