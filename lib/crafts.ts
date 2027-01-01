import { products, type Technique } from './products';

const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();
/** Finds photos by name (no extension), preferring /public/assets/product-photos. Missing ones are skipped. */
const pick = (...names: string[]) => names.flatMap((n) => {
  const hits = files.filter((f) => base(f) === n.toLowerCase());
  const file = hits.find((f) => f.includes('/product-photos/')) ?? hits[0];
  return file ? [encodeURI(file)] : [];
});

/**
 * Process photos are in /public/assets/craft, for example bandhani-1.jpg. To use a better copy, save it under the same name.
 * `photos` is in order of preference: missing files are skipped and the first three found are shown (`show` changes the number).
 */
const rows: {
  id: string; technique: Technique; title: string; hindi: string; line: string;
  tabs: [string, string[]][]; stepsTitle: string; steps: [string, string][];
  photos: [string, string][]; show?: number; piece: string; cover: string;
}[] = [
  {
    id: 'bandhani', technique: 'Bandhani', title: 'Bandhani', hindi: 'बांधनी',
    line: 'The knot before the colour.',
    tabs: [
      ['Origin', [
        'Bandhani, also known as Bandhej, derives its name from the Sanskrit word bandh, meaning to bind. Early visual references to this textile tradition can be found in the paintings of the Ajanta caves.',
        'Deeply rooted in the cultural heritage of Gujarat and Rajasthan, Bandhani is traditionally associated with weddings, festivals and auspicious occasions. Craft centres such as Kutch, Jamnagar and Jaipur have developed their own distinctive patterns, colours and degrees of intricacy.',
      ]],
      ['Technique', [
        'A predetermined design is marked onto the fabric, following which tiny portions of the textile are individually pinched and tightly bound with thread. The fabric is then immersed in a dye bath, allowing the tied areas to resist the colour.',
        'For multicoloured compositions, the process of tying and dyeing is repeated in successive stages. Once the threads are released, thousands of delicate dots emerge, forming intricate geometric, floral and figurative patterns.',
      ]],
      ['At Sway', [
        'After dyeing, the knots are released by hand and anchored with running stitch, a cousin of Japanese sashiko and Bengal’s kantha.',
        'Motifs are then placed deliberately across shoulder, sleeve and hem.',
      ]],
    ],
    stepsTitle: 'From knot to cloth',
    steps: [
      ['Mark', 'The pattern is drawn lightly on the cloth.'],
      ['Tie', 'Each point is pinched and wrapped with thread.'],
      ['Dye', 'Colour reaches everything except the knots.'],
      ['Open', 'The threads come away and the dots appear.'],
    ],
    photos: [
      ['bandhani-1', 'Hands binding small points of white cloth with thread'],
      ['bandhani-2', 'Hands tying tiny knots in black cloth'],
      ['bandhani-3', 'Blue cloth covered in rows of tied knots'],
    ],
    piece: 'coral-bandhani-jacket', cover: 'DSC09823',
  },
  {
    id: 'tie-dye', technique: 'Tie-dye', title: 'Tie and dye', hindi: 'टाई एंड डाई',
    line: 'The thread that lets colour in.',
    tabs: [
      ['Origin', [
        'Tie & Dye is a centuries-old textile practice found across several cultures, including India and Japan. In India, resist-dyeing traditions have flourished particularly in Rajasthan and Gujarat, forming an integral part of the region’s textile heritage.',
        'Different methods of manipulating fabric before dyeing have given rise to distinctive patterns and regional expressions, ranging from rhythmic lines to fluid, organic compositions.',
      ]],
      ['Technique', [
        'The fabric is folded, twisted, gathered, stitched or tightly bound before being immersed in a dye bath. These manipulations restrict the penetration of colour into selected areas of the textile.',
        'Once the bindings are removed, the resisted areas reveal patterns in their original colour. Variations in folding, pressure and dye absorption create distinctive tonal transitions, making each handcrafted textile unique.',
      ]],
      ['At Sway', [
        'Our cloth is tied by a women’s self-help group in villages outside Amer and Jodhpur.',
        'Where most workshops press tie marks flat, we keep them. The ridges and puckers are proof the pattern was made by binding, and we trace them with running stitch by hand.',
        'Two lengths tied to the same name never quite match. That is the point.',
      ]],
    ],
    stepsTitle: 'From fold to cloth',
    steps: [
      ['Gather', 'The cloth is gathered, folded, coiled or knotted.'],
      ['Bind', 'It is bound with unbleached cotton slub thread.'],
      ['Dye', 'Colour seeps in along the thinner parts of the thread.'],
      ['Open', 'The ties come off, and the ridges they leave are kept.'],
    ],
    // tie-dye-2 and tie-dye-3 appear once those files are in /public/assets/craft. Until then your workshop photos fill in.
    photos: [
      ['tie-dye-1', 'Hands lifting a twisted length of blue cloth out of a dye vat'],
      ['tie-dye-2', 'Blue tie-dye cloth with a round pattern'],
      ['tie-dye-3', 'Cloth bound with thread, ready to open'],
      ['IMG_4032.JPG_1', 'A large dye vat heating over a wood fire'],
      ['DSC07825', 'Man rinsing a length of dyed cloth'],
      ['DSC09636', 'Close view of an ochre and charcoal tie-dye jacket'],
      ['DSC09335', 'Close view of a rose and ivory tie-dye jacket'],
    ],
    piece: 'fuchsia-tie-dye-jacket', cover: 'DSC09814',
  },
  {
    id: 'dabu-print', technique: 'Dabu print', title: 'Dabu', hindi: 'दाबू',
    line: 'The mud before the indigo.',
    tabs: [
      ['Origin', [
        'Dabu is a traditional mud-resist printing technique from Rajasthan, with Akola, Bagru and Balotra among its prominent craft centres. Practised across generations by artisan communities, the craft draws upon locally available materials and traditional dyeing practices.',
        'Historically used to create everyday garments and regional textiles, Dabu is recognised for its earthy palette, intricate motifs and association with indigo dyeing.',
      ]],
      ['Technique', [
        'A resist paste is prepared using clay, lime, natural gum and wheat residue. Hand-carved wooden blocks are used to transfer this paste onto the fabric, followed by a sprinkling of sawdust to absorb excess moisture.',
        'Once dried, the fabric is immersed in a dye bath. The mud-covered areas resist the dye, preserving the colour underneath. Washing away the dried paste reveals the printed motifs. The process may be repeated to achieve multiple layers of colour and pattern.',
      ]],
      ['At Sway', [
        'Ours is made in Bagru.',
        'Cloth printed in earth, coloured by plants.',
        'Every length differs: in shade, in how the resist breaks, in the hand of the block.',
      ]],
    ],
    stepsTitle: 'From block to cloth',
    steps: [
      ['Carve', 'The motif is cut into a wooden block.'],
      ['Mix', 'Dye or paste is spread evenly in a tray.'],
      ['Print', 'The block is pressed onto cloth by hand, again and again.'],
      ['Finish', 'The cloth is dried, and washed where the dye needs it.'],
    ],
    show: 4,
    photos: [
      ['dabu-1', 'Hands pressing a carved block of mud paste onto cloth beside sawdust'],
      ['dabu-2', 'Hand printing rows of triangles in mud, with a bowl of sawdust'],
      ['dabu-3', 'Sawdust falling from a sieve onto blue printed cloth'],
      ['dabu-4', 'Flowers printed in mud, half covered in sawdust'],
    ],
    piece: 'burgundy-dabu-jacket', cover: 'DSC09396',
  },
  {
    id: 'block-print', technique: 'Block print', title: 'Block printing', hindi: 'ब्लॉक प्रिंटिंग',
    line: 'The cloth beneath the cloth.',
    tabs: [
      ['Origin', [
        'Block printing is among the oldest printing crafts, and the least forgiving: no registration pins, no second attempt.',
        'For four centuries, Rajasthan’s Chhipa printers have kept it alive, from Sanganer’s fine florals to Bagru’s earthy natural dyes.',
      ]],
      ['Technique', [
        'Each design is carved into seasoned teak or sheesham wood, one block per colour.',
        'The block is struck by hand down the length of the table.',
      ]],
      ['At Sway', [
        'Beneath every printed cloth lies the achada, a padded base cloth that absorbs stray colour from every print. None of it is planned, and none of it is repeatable.',
        'Most workshops discard it. We cut ours into jackets and shirts.',
      ]],
    ],
    stepsTitle: 'From block to cloth',
    steps: [
      ['Carve', 'The motif is cut into a wooden block.'],
      ['Mix', 'Dye or paste is spread evenly in a tray.'],
      ['Print', 'The block is pressed onto cloth by hand, again and again.'],
      ['Finish', 'The cloth is dried, and washed where the dye needs it.'],
    ],
    photos: [
      ['A7C08022', 'Older printer in a cap stamping cloth by hand'],
      ['DSC07122', 'Printers gathered around a long table in the workshop'],
      ['DSC06570', 'Hand pressing a wooden block into a tray of blue colour'],
    ],
    piece: 'ivory-patchwork-jacket', cover: 'DSC09737',
  },
  {
    id: 'applique', technique: 'Appliqué', title: 'Appliqué', hindi: 'एप्लीक',
    line: 'Small pieces, stitched into a whole.',
    tabs: [
      ['Origin', [
        'Appliqué is a textile tradition practised across cultures, with distinct regional expressions in Rajasthan, Gujarat, Odisha and Bihar. In western India, communities have historically used this technique to repurpose fabric remnants into decorative and functional textiles. In Odisha, the craft of Pipili is closely associated with the ceremonial textiles of the Jagannath Temple.',
        'Rooted in both resourcefulness and artistic expression, appliqué transforms fragments of fabric into intricate visual compositions.',
      ]],
      ['Technique', [
        'Motifs are cut from pieces of fabric and carefully arranged over a base textile to form a composition. Each piece is secured using fine hand stitches, often with its edges turned inward for a clean finish.',
        'The interplay of layered fabrics, contrasting colours and visible stitches creates depth and texture. Variations such as reverse appliqué involve cutting through the upper layer to reveal the fabric beneath.',
      ]],
      ['At Sway', [
        'Ours is made in Barmer.',
        'Our rust jacket is covered in small leaves, with orange thread work running in curved vertical panels.',
      ]],
    ],
    stepsTitle: 'From piece to panel',
    steps: [
      ['Cut', 'Shapes are cut from spare lengths of cloth.'],
      ['Place', 'They are laid out on the base fabric.'],
      ['Stitch', 'Each edge is turned and sewn by hand.'],
      ['Finish', 'Thread work outlines and joins the shapes.'],
    ],
    photos: [
      ['applique-1', 'Hands stitching grey leaf shapes onto dark cloth'],
      ['DSC09307', 'Man in a rust red appliqué jacket'],
      ['DSC09297', 'Back of a rust red appliqué jacket'],
    ],
    piece: 'rust-applique-jacket', cover: 'DSC09307',
  },
];

/** All photos on a craft page belong to that craft. Change them in `photos` and `cover` above. */
export const crafts = rows.map(({ photos, show = 3, piece, cover, ...r }) => ({
  ...r,
  photos: photos.flatMap(([n, alt]) => pick(n).map((src) => ({ src, alt }))).slice(0, show),
  cover: pick(cover)[0] ?? '',
  /** Every jacket in this craft, for "Pieces in this craft". The one named in `piece` comes first. */
  pieces: products.filter((p) => p.technique === r.technique && p.image).sort((a, b) => Number(b.id === piece) - Number(a.id === piece)),
}));
export type Craft = (typeof crafts)[number];
