const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
/** Your file from /public/assets (name without extension), or a stock photo until you add it. */
const pick = (name: string, stock: string) => {
  const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();
  const file = files.find((f) => base(f) === name);
  return file ? `${encodeURI(file)}#${stock}` : stock;
};

/** Every file in /public/assets whose name starts with `prefix` and a number, in order: sway-classics-1, sway-classics-2 ... */
const numbered = (prefix: string, until: string[]) => {
  const number = (f: string) => Number(f.toLowerCase().match(new RegExp(`/${prefix}-(\\d+)\\.`))?.[1] ?? 0);
  const found = files.filter(number).sort((a, b) => number(a) - number(b)).map((f) => encodeURI(f));
  return found.length ? found : until;
};

export type Collection = {
  slug: string; name: string; line: string; tone: 'plum' | 'brick'; cover: string; coverAlt: string;
  heading: string; intro: string;
  photos?: string[]; // left out: the page shows the full jacket catalogue instead
  steps: [string, string][]; ask: string; askText: string; cta: string; topic: string;
};

export const collections: Collection[] = [
  {
    slug: 'sway-atelier', name: 'Sway Atelier', tone: 'plum',
    line: 'Jackets made your way, down to the last pocket.',
    cover: pick('sway-atelier-cover', '/assets/collection-cover-one.jpg'), coverAlt: 'Woman in a line-patterned coat beside billowing red cloth',
    heading: 'Pick one, then change your mind',
    intro: 'Every jacket here is a starting point. Swap the lining, move a pocket or ask for it two shades darker.',
    steps: [['Choose', 'Start from any jacket you like.'], ['Tweak', 'Tell us the fit, colour and details.'], ['Agree', 'We send a quote before any cutting starts.']],
    ask: 'Got a version in your head?', askText: 'Describe it, however roughly. We’ll tell you what’s possible.',
    cta: 'Design yours', topic: 'Sway Atelier: custom jacket',
  },
  {
    slug: 'sway-classics', name: 'Sway Classics', tone: 'brick',
    line: 'Old saris, remade into pieces you’ll wear again.',
    cover: pick('sway-classics-cover', '/assets/IMG_3469.JPEG'), coverAlt: 'Woman seen from behind with her arms out, in a cream and gold outfit made from sari cloth',
    heading: 'Out of the trunk, back on the floor',
    intro: 'Some saris are too good to stay folded. We cut around the worn parts and give the best parts the best seats.',
    // Shows sway-classics-1, sway-classics-2 and so on. Until you add those, these two of your photos stand in.
    photos: numbered('sway-classics', ['/assets/DSC07378.jpg', '/assets/DSC06247.jpg']),
    steps: [['Show us', 'Send photos of the sari, front and back.'], ['Plan', 'We suggest what it could turn into.'], ['Agree', 'You approve the design and the quote first.']],
    ask: 'Is there one in your cupboard?', askText: 'Tell us its colour, its age and who wore it last.',
    cta: 'Tell us about it', topic: 'Sway Classics: sari remake',
  },
];
