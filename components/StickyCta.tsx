'use client';
import { useEffect, useState } from 'react';
import { QuoteButton, WhatsAppButton } from './Cart';

/**
 * The capsule at the bottom: WhatsApp on the left, quote on the right.
 * It appears after scrolling 15% of the screen height (or at once with `now`), and steps aside when the footer arrives.
 */
export default function StickyCta({ about, now }: { about: string; now?: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      const footer = document.querySelector('.footer')?.getBoundingClientRect().top ?? Infinity;
      setShow((now || scrollY > innerHeight * 0.15) && footer > innerHeight - 40);
    };
    check();
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    return () => { removeEventListener('scroll', check); removeEventListener('resize', check); };
  }, [now]);
  return <div className="stick" data-show={show || undefined} inert={!show}><WhatsAppButton about={about} /><QuoteButton /></div>;
}
