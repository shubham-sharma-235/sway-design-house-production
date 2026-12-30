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
 * Text comes from the look book. Appliqué is not in the look book, so its text is still a draft to review.
 * The four steps for Bandhani, Dabu and Block printing are from the approved page design.
 */
const rows: {
  id: string; technique: Technique; title: string; hindi: string; line: string;
  tabs: [string, string[]][]; stepsTitle: string; steps: [string, string][];
  photos: [string, string][]; piece: string; cover: string;
}[] = [
  {
    id: 'bandhani', technique: 'Bandhani', title: 'Bandhani', hindi: 'बांधनी',
    line: 'The knot before the colour.',
    tabs: [
      ['Origin', [
        'Before any dye touches the cloth, an artisan outside Jodhpur lifts a single point of fabric on her fingernail and binds it with thread. Then the next, and thousands more.',
        'This is bandhej, from the Sanskrit bandh, “to bind”. It has been practised across Rajasthan for centuries, and was awarded Geographical Indication status in 2023.',
      ]],
      ['Technique', [
        'We work at zero grade, the finest the craft allows: around seven knots to the inch, so dense the eye reads them as lines rather than dots.',
        'The cloth is a fine weave, chosen to hold a pinpoint knot without slipping.',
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
      ['DSC09494', 'Close view of a blue bandhani jacket'],
      ['DSC09545', 'Hand in the pocket of a black bandhani jacket'],
      ['DSC09475', 'Sleeve of a black and sage bandhani jacket'],
    ],
    piece: 'coral-bandhani-jacket', cover: 'DSC09823',
  },
  {
    id: 'tie-dye', technique: 'Tie-dye', title: 'Tie and dye', hindi: 'टाई एंड डाई',
    line: 'The thread that lets colour in.',
    tabs: [
      ['Origin', [
        'Our cloth is tied by a women’s self-help group in villages outside Amer and Jodhpur.',
        'They work in household batches, at a pace set by hands, not machines.',
      ]],
      ['Technique', [
        'Tie and dye is made by resistance, not print. The binding thread is uneven, so dye seeps along its thinner passages and leaves soft gradients.',
        'Every technique has a name, such as Shibori, Ladora, Jalebi or Mothada Jaal. Each name is an instruction: how to gather, how tightly to bind, how many times to dip.',
      ]],
      ['At Sway', [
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
    photos: [
      ['DSC09636', 'Close view of an ochre and charcoal tie-dye jacket'],
      ['DSC09335', 'Close view of a rose and ivory tie-dye jacket'],
      ['DSC09812', 'Sleeves of a fuchsia and ivory tie-dye jacket'],
    ],
    piece: 'fuchsia-tie-dye-jacket', cover: 'DSC09814',
  },
  {
    id: 'dabu-print', technique: 'Dabu print', title: 'Dabu', hindi: 'दाबू',
    line: 'The mud before the indigo.',
    tabs: [
      ['Origin', [
        'Dabu, from dabana, “to press”, is Rajasthan’s mud-resist block print. Ours is made in Bagru.',
        'The pattern is printed not in colour but in earth, to keep colour out.',
      ]],
      ['Technique', [
        'The cloth is first treated with harad (myrobalan) to prepare it for dye. The mud is then printed length by length, with no guide but the printer’s eye.',
        'Sawdust is scattered over the wet paste to set it. The cloth dries in the sun until the mud cracks into fine veins.',
      ]],
      ['At Sway', [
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
    photos: [
      ['DSC09514', 'Close view of an indigo dabu jacket'],
      ['DSC09798', 'Close view of an earth brown dabu jacket'],
      ['DSC09457', 'Collar of a charcoal dabu jacket with a leaf pattern'],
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
        'Appliqué builds a pattern by stitching one cloth onto another. In Rajasthan, the Barmer region is known for this kind of handwork.',
        'Ours is made in Barmer.',
      ]],
      ['Technique', [
        'Fabric pieces are placed onto a base textile and secured with stitches.',
        'Edges are turned under so each shape sits neatly. Extra thread work can then be added on top.',
      ]],
      ['At Sway', [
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
      ['DSC09307', 'Man in a rust red appliqué jacket'],
      ['DSC09297', 'Back of a rust red appliqué jacket'],
      ['DSC09299', 'Rust red appliqué jacket from behind, arms held out'],
    ],
    piece: 'rust-applique-jacket', cover: 'DSC09307',
  },
];

/** All photos on a craft page belong to that craft. Change them in `photos` and `cover` above. */
export const crafts = rows.map(({ photos, piece, cover, ...r }) => ({
  ...r,
  photos: photos.flatMap(([n, alt]) => pick(n).map((src) => ({ src, alt }))),
  cover: pick(cover)[0] ?? '',
  /** Every jacket in this craft, for "Pieces in this craft". The one named in `piece` comes first. */
  pieces: products.filter((p) => p.technique === r.technique && p.image).sort((a, b) => Number(b.id === piece) - Number(a.id === piece)),
}));
export type Craft = (typeof crafts)[number];
