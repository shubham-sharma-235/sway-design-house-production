import type { ReactNode } from 'react';
import { whatsappLink } from '@/lib/contact';
import { site } from '@/lib/site';

/** Every "Request a quote" on the site. It opens the Calendly page set in lib/site.ts. */
export function QuoteButton({ className = 'pill', label = 'Request a quote' }: { className?: string; label?: string }) {
  return <a className={className} href={site.calendly} target="_blank" rel="noopener noreferrer">{label}</a>;
}

/** `about` is added to the ready-made message, for example the jacket's name. */
export function WhatsAppButton({ about, className = 'wa' }: { about?: string; className?: string }) {
  const href = whatsappLink(about);
  return (
    <a className={className} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5" /></svg>WhatsApp
    </a>
  );
}

/** The old quote form used to live here. Kept so app/layout.tsx needs no change. */
export default function CartProvider({ children }: { children: ReactNode }) { return <>{children}</>; }
