# Sway

A Next.js site: Home, Catalogue, Look book, Contact and policy pages.

    npm install
    npm run dev      # http://localhost:3000

Needs Node 20.9 or newer.

## Where to change things

- `lib/site.ts`: brand name, email, phone, WhatsApp number, social links and every photo
- `components/Logo.tsx` and `./app/favicon.ico`: logo mark and favicon
- `lib/policies.ts`: draft policy text with [brackets] to fill in
- `lib/products.ts`: jackets, prices and sizes (all placeholders)
- `app/globals.css`: colours and fonts are at the top
- `components/Motion.tsx`: smooth scroll, reveals and parallax

Photos live in `public/assets` or `public/images`. `lib/site.ts` refers to them by name without the
extension, and shows a stock photo when a file is missing. Restart `npm run dev` after adding files.

## Before going live

- `app/api/enquiry/route.ts` accepts the contact and newsletter forms but does not store or email them yet.
- The bag works, but there is no checkout. Its button goes to the contact page.
