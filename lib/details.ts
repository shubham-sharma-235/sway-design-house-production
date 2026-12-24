import type { Product } from './products';

/**
 * Text and extra photos for each jacket page, keyed by the `id` in lib/products.ts.
 * Rows left empty show "To be confirmed". `photos` takes file names from /public/assets
 * without the extension; the two catalogue photos are always shown first.
 */
export type Details = {
  intro?: string;
  highlights?: string[];
  fabric?: string; lining?: string; closure?: string; fit?: string; madeIn?: string; leadTime?: string;
  care?: string; delivery?: string;
  photos?: string[];
};

export const details: Record<string, Details> = {
  'kite-jacket': { intro: 'A busy print with a calm cut. Wear it over plain things and let it do the talking.', photos: ['DSC07122', 'A7C08022'] },
  'sherbet-shirt-jacket': { intro: 'Somewhere between a shirt and a jacket, in a pink that turns up early to everything.', photos: ['DSC06554', 'A7C08022'] },
  'monsoon-shacket': { intro: 'Pale, boxy and easy to throw on when the sky can’t decide.', photos: ['A7C08123', 'DSC07122'] },
  'ember-trucker': { intro: 'A classic trucker shape, with stitching you’ll keep finding new bits of.', photos: ['DSC06554', 'DSC07122'] },
  'constellation-coat': { intro: 'Dark from across the room. Up close, it’s covered in tiny marks.', photos: ['A7C08022', 'IMG_3500'] },
  'ripple-jacket': { intro: 'Folded, tied and dyed, so the pattern lands where it likes.', photos: ['IMG_4032', 'IMG_3500'] },
  'raindrop-jacket': { intro: 'Rows of small dots on green, like a window after rain.', photos: ['DSC07825', 'IMG_4032'] },
  'orchard-bomber': { intro: 'Made for shade, long lunches and the walk home afterwards.', photos: ['A7C08123', 'DSC06554'] },
};

const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();

/** Every photo for one jacket. Extra photos that aren't in the folder are skipped. */
export function gallery(p: Product) {
  const extra = (details[p.id]?.photos ?? []).flatMap((name) => {
    const want = name.toLowerCase();
    const file = files.find((f) => base(f) === want) ?? files.find((f) => base(f).startsWith(`${want}_`) || base(f).startsWith(`${want}.`));
    return file ? [encodeURI(file)] : [];
  });
  return [...new Set([p.image, p.hover, ...extra])];
}
