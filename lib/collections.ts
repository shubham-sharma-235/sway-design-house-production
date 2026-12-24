import { products } from './products';

const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
/** Your file from /public/assets (name without extension), or a stock photo until you add it. */
const pick = (name: string, stock: string) => {
  const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();
  const file = files.find((f) => base(f) === name);
  return file ? `${encodeURI(file)}#${stock}` : stock;
};

export type Piece = { name: string; note: string; image: string; alt: string; href?: string };
export type Collection = {
  slug: string; name: string; line: string; tone: 'plum' | 'brick'; cover: string; coverAlt: string;
  heading: string; intro: string; pieces: Piece[];
  steps: [string, string][]; ask: string; askText: string; cta: string; topic: string;
};

export const collections: Collection[] = [
  {
    slug: 'sway-atelier', name: 'Sway Atelier', tone: 'plum',
    line: 'Jackets made your way, down to the last pocket.',
    cover: pick('sway-atelier-cover', '/assets/collection-cover-one.png'), coverAlt: 'Woman in a line-patterned coat beside billowing red cloth',
    heading: 'Pick one, then change your mind',
    intro: 'Every jacket here is a starting point. Swap the lining, move a pocket or ask for it two shades darker.',
    // The first three jackets from lib/products.ts. Change the numbers to show others.
    pieces: products.slice(0, 3).map((p) => ({ name: p.name, note: p.technique, image: p.image, alt: p.alt, href: `/catalogue/${p.id}` })),
    steps: [['Choose', 'Start from any jacket you like.'], ['Tweak', 'Tell us the fit, colour and details.'], ['Agree', 'We send a quote before any cutting starts.']],
    ask: 'Got a version in your head?', askText: 'Describe it, however roughly. We’ll tell you what’s possible.',
    cta: 'Design yours', topic: 'Sway Atelier: custom jacket',
  },
  {
    slug: 'sway-classics', name: 'Sway Classics', tone: 'brick',
    line: 'Old saris, remade into pieces you’ll wear again.',
    cover: pick('sway-classics-cover', '/assets/IMG_3469.JPEG'), coverAlt: 'Woman holding up a printed cloth in red and cream',
    heading: 'Out of the trunk, back on the floor',
    intro: 'Some saris are too good to stay folded. We cut around the worn parts and give the best parts the best seats.',
    pieces: [
      { name: 'The border', note: 'Moves to cuffs, hems and collars', image: pick('sway-classics-1', 'photo-1773846012458-e6a66c26e49f'), alt: 'Patterned cloths hanging side by side' },
      { name: 'The body', note: 'Becomes a dress, a coat or a shirt', image: pick('sway-classics-2', 'photo-1771051027552-c3ea0547ca44'), alt: 'Woman in a loose pale layer over a patterned top' },
    ],
    steps: [['Show us', 'Send photos of the sari, front and back.'], ['Plan', 'We suggest what it could turn into.'], ['Agree', 'You approve the design and the quote first.']],
    ask: 'Is there one in your cupboard?', askText: 'Tell us its colour, its age and who wore it last.',
    cta: 'Tell us about it', topic: 'Sway Classics: sari remake',
  },
];
