import { existsSync, readdirSync } from 'node:fs';

/** Files in a folder inside /public, subfolders included. Restart `npm run dev` after adding or renaming any. */
const list = (dir, type) => {
  const path = new URL(`./public/${dir}/`, import.meta.url);
  return existsSync(path) ? readdirSync(path, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => type.test(f)).map((f) => `/${dir}/${f}`) : [];
};
const image = /\.(jpe?g|png|webp|avif)$/i;

const photos = [...list('assets', image), ...list('images', image)]; // used by lib/site.ts
const logo = list('brand', /^logo\.(svg|png|webp)$/i)[0]; // used by components/Logo.tsx
const lookbook = list('lookbook', /\.pdf$/i)[0]; // the first PDF in /public/lookbook, shown at /look-book

/** @type {import('next').NextConfig} */
export default {
  // Resized photos are kept for 31 days. If you replace a photo, give the new file a new name.
  images: { qualities: [75, 80, 90], minimumCacheTTL: 2678400 },
  // The catalogue now lives on the Atelier page. Jacket pages (/catalogue/...) are unchanged.
  async redirects() {
    return [{ source: '/catalogue', destination: '/collections/sway-atelier', permanent: false }];
  },
  env: { PHOTO_FILES: JSON.stringify(photos), LOGO_FILE: logo ? encodeURI(logo) : '', LOOKBOOK_FILE: lookbook ? encodeURI(lookbook) : '' },
};
