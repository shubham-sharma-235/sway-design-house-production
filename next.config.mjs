import { existsSync, readdirSync } from 'node:fs';

/** Files in a folder inside /public. Restart `npm run dev` after adding or renaming any. */
const list = (dir, type) => {
  const path = new URL(`./public/${dir}/`, import.meta.url);
  return existsSync(path) ? readdirSync(path).filter((f) => type.test(f)).map((f) => `/${dir}/${f}`) : [];
};
const image = /\.(jpe?g|png|webp|avif)$/i;

const photos = [...list('assets', image), ...list('images', image)]; // used by lib/site.ts
const logo = list('brand', /^logo\.(svg|png|webp)$/i)[0]; // used by components/Logo.tsx
const lookbook = list('lookbook', /\.pdf$/i)[0]; // the first PDF in /public/lookbook, shown at /look-book

/** @type {import('next').NextConfig} */
export default {
  images: { qualities: [75, 90] },
  env: { PHOTO_FILES: JSON.stringify(photos), LOGO_FILE: logo ? encodeURI(logo) : '', LOOKBOOK_FILE: lookbook ? encodeURI(lookbook) : '' },
};
