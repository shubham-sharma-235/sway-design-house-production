'use client';
import { useEffect, useState } from 'react';
import { QuoteButton } from './Cart';

/** Appears after scrolling 15% of the screen height, and steps aside when the footer arrives. */
export default function StickyCta({ name, label, topic }: { name: string; label: string; topic: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      const footer = document.querySelector('.footer')?.getBoundingClientRect().top ?? Infinity;
      setShow(scrollY > innerHeight * 0.15 && footer > innerHeight - 40);
    };
    check();
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    return () => { removeEventListener('scroll', check); removeEventListener('resize', check); };
  }, []);
  return <div className="stick" data-show={show || undefined} inert={!show}><span>{name}</span><QuoteButton piece={topic} label={label} /></div>;
}
