'use client';
import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { products } from '@/lib/products';
import { send } from '@/lib/send';
import '@/app/catalogue/catalogue.css';

/** The quote request panel. It replaced the old shopping bag, so app/layout.tsx needs no change. */
const QuoteContext = createContext<(piece: string) => void>(() => {});
export const useQuote = () => useContext(QuoteContext);

export function QuoteButton({ piece, className = 'pill', label = 'Request a quote' }: { piece: string; className?: string; label?: string }) {
  const ask = useQuote();
  return <button className={className} aria-haspopup="dialog" onClick={() => ask(piece)}>{label}</button>;
}

export default function QuoteProvider({ children }: { children: ReactNode }) {
  const [piece, setPiece] = useState<string | null>(null);
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = piece !== null;
  const close = () => setPiece(null);

  useEffect(() => {
    const d = dialog.current!;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
    dispatchEvent(new CustomEvent('scroll-lock', { detail: isOpen }));
  }, [isOpen]);

  return (
    <QuoteContext.Provider value={(p) => { setState('idle'); setPiece(p); }}>
      {children}
      <dialog ref={dialog} className="drawer" aria-label="Request a quote" data-lenis-prevent onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-in">
          <div className="drawer-top"><h2>Request a quote</h2><button className="text-btn" onClick={close}>Close</button></div>
          {state === 'done' ? (
            <div role="status"><p className="quote-note">Thank you. We’ll reply by email.</p><button className="pill" onClick={close}>Close this panel</button></div>
          ) : isOpen && (
            <form className="form quote" onSubmit={async (e) => {
              e.preventDefault();
              const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
              setState('busy');
              setState((await send({ kind: 'enquiry', topic: 'Quote request', ...data })) ? 'done' : 'error');
            }}>
              <label>Jacket<select name="piece" defaultValue={piece}><option value="">Several, or not sure yet</option>{piece && !products.some((p) => p.name === piece) && <option>{piece}</option>}{products.map((p) => <option key={p.id}>{p.name}</option>)}</select></label>
              <label>How many?<input name="quantity" type="number" min={1} defaultValue={1} required /></label>
              <label>Name<input name="name" required autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
              <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
              <label>What do you need?<textarea name="message" rows={3} required placeholder="Sizes, colours, date, delivery city" /></label>
              <p className="quote-privacy">We use these details only to answer your request. See our <Link href="/policies/privacy" onClick={close}>Privacy Policy</Link>.</p>
              {state === 'error' && <p role="alert">That didn’t send. Please try again.</p>}
              <button className="pill" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Send request'}</button>
            </form>
          )}
        </div>
      </dialog>
    </QuoteContext.Provider>
  );
}
