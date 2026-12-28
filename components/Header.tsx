'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { craftLinks } from '@/lib/craft-links';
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
  const [drop, setDrop] = useState('');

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
  useEffect(() => { setPanel(null); setDrop(''); }, [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPanel(null); setDrop(''); } };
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
  const collections = ['/collections/sway-atelier', '/collections/sway-classics'].map(link);
  const inCollections = pathname.startsWith('/collections') || pathname.startsWith('/catalogue');
  const crafts = craftLinks.map((c) => <Link key={c.href} href={c.href} aria-current={pathname === c.href ? 'page' : undefined}>{c.label}</Link>);
  const right = ['/about', '/contact', '/look-book'].map(link);

  /** Opens on hover with a mouse, and on click, tap or Enter. */
  const dropdown = (id: string, label: string, here: boolean, items: ReactNode) => (
    <div className="drop" data-open={drop === id || undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setDrop(id)} onPointerLeave={(e) => e.pointerType === 'mouse' && setDrop('')}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop('')}>
      <button aria-expanded={drop === id} aria-controls={`${id}-menu`} data-here={here || undefined}
        onClick={(e) => setDrop(e.detail && matchMedia('(hover: hover)').matches ? id : drop === id ? '' : id)}>{label} <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1.5 5 5 5-5" /></svg></button>
      <div className="drop-menu" id={`${id}-menu`} inert={drop !== id}><div>{items}</div></div>
    </div>
  );

  return (
    <header className="header" data-hidden={(hidden && !panel && !drop) || undefined}>
      <div className="bar">
        <nav className="nav" aria-label="Main">
          {link('/')}
          {dropdown('collections', 'Collections', inCollections, collections)}
          {dropdown('craft', 'Craft', pathname.startsWith('/craft'), crafts)}
        </nav>
        <button className="icon burger" aria-expanded={panel === 'menu'} aria-label="Menu" onClick={() => setPanel(panel === 'menu' ? null : 'menu')}><i /><i /></button>
        <Link href="/" className="wordmark" aria-label={`${site.name}, home`}><Logo /></Link>
        <div className="tools">
          <nav className="nav" aria-label="More">{right}</nav>
          {/* <button className="icon" aria-label="Search" aria-expanded={panel === 'search'} onClick={() => setPanel(panel === 'search' ? null : 'search')}>
            <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          </button> */}
        </div>
      </div>
      {panel === 'menu' && <nav className="panel menu" aria-label="Mobile">{link('/')}<div className="menu-group"><span>Collections</span>{collections}</div><div className="menu-group"><span>Craft</span>{crafts}</div>{right}</nav>}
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
