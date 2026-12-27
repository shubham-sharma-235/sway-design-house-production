import { products, type Technique } from './products';

const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();
/** Finds photos by name (no extension), preferring /public/assets/product-photos. Missing ones are skipped. */
const pick = (...names: string[]) => names.flatMap((n) => {
  const hits = files.filter((f) => base(f) === n.toLowerCase());
  const file = hits.find((f) => f.includes('/product-photos/')) ?? hits[0];
  return file ? [encodeURI(file)] : [];
});

/** Text comes from the Craft Library tab of SWAY_Website_Master. */
const rows: { name: Technique; story: string; process: string; region: string; slides: string[]; more: string[] }[] = [
  {
    name: 'Bandhani', region: 'Jodhpur and Kutch',
    story: 'A traditional resist-dye textile distinguished by small, individually tied points that reveal patterns when opened.',
    process: 'Sections of cloth are tied before dyeing to resist colour and form the pattern.',
    slides: pick('DSC09499', 'DSC09469', 'DSC09714', 'DSC09823', 'DSC09545'), more: pick('DSC09472', 'DSC09494'),
  },
  {
    name: 'Dabu print', region: 'Bagru, Rajasthan',
    story: 'Mud-resist printing creates distinctive patterns through the interaction of printed resist and dyed cloth.',
    process: 'A resist paste is applied to cloth before dyeing, then removed to reveal the pattern.',
    slides: pick('DSC09396', 'DSC09514', 'DSC09353', 'DSC09457', 'DSC09604'), more: pick('DSC09401', 'DSC09605'),
  },
  {
    name: 'Block print', region: 'Sanganer and Bagru, Rajasthan',
    story: 'Repeated motifs reflect the rhythm of hand-placed printing blocks.',
    process: 'Designs are transferred onto fabric using carved blocks.',
    slides: pick('DSC09669', 'DSC09437', 'DSC09737', 'DSC09772', 'DSC09840'), more: pick('DSC09665', 'DSC09838'),
  },
  {
    name: 'Tie-dye', region: 'Jodhpur, Rajasthan',
    story: 'The gathering, folding or tying of cloth creates organic patterns and tonal variation.',
    process: 'Selected areas of a textile resist dye through binding or folding.',
    slides: pick('DSC09814', 'DSC09636', 'DSC09327', 'DSC09812', 'DSC09634'), more: pick('DSC09329', 'DSC09806'),
  },
  {
    name: 'Appliqué', region: 'Barmer, Rajasthan',
    story: 'Layered textile shapes create motifs, contrast and surface texture.',
    process: 'Fabric pieces are placed onto a base textile and secured with stitches.',
    slides: pick('DSC09307', 'DSC09288', 'DSC09297'), more: pick('DSC09294', 'DSC09313'),
  },
];

export const crafts = rows.map((r) => ({
  ...r,
  id: r.name.normalize('NFKD').replace(/[^a-zA-Z0-9 -]/g, '').toLowerCase().replaceAll(' ', '-'),
  jackets: products.filter((p) => p.technique === r.name).map(({ id, name, image }) => ({ id, name, image })),
}));
export type Craft = (typeof crafts)[number];

/** Shown after the crafts, at the end of the page. The first one is the wide photo. */
export const workshop: [string, string][] = ([
  ['A7C08123', 'Printer leaning across a long table of cloth'],
  ['A7C08022', 'Older printer in a cap stamping cloth by hand'],
  ['DSC07825', 'Man rinsing dyed cloth in a pool of water'],
  ['DSC06554', 'Printer pressing a wooden block onto cloth'],
] as const).flatMap(([n, alt]) => pick(n).map((src): [string, string] => [src, alt]));
