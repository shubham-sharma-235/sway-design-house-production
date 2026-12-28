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
 * Block printing: text from the approved page design. For the other crafts, the first line of
 * `technique` comes from the Craft Library sheet and the rest is draft text to review.
 */
const rows: {
  id: string; technique: Technique; title: string; hindi: string; line: string;
  tabs: [string, string[]][]; stepsTitle: string; steps: [string, string][];
  photos: [string, string][]; piece: string; cover: string;
}[] = [
  {
    id: 'bandhani', technique: 'Bandhani', title: 'Bandhani', hindi: 'बांधनी',
    line: 'One knot, one dot, tied by hand.',
    tabs: [
      ['Origin', [
        'Bandhani takes its name from a word for tying. It has been practised in Rajasthan and Gujarat for generations.',
        'Ours is made in Jodhpur and Kutch.',
      ]],
      ['Technique', [
        'Sections of cloth are tied before dyeing to resist colour and form the pattern.',
        'Dyeing usually moves from light shades to dark, with fresh knots added between baths to protect each colour.',
      ]],
      ['At Sway', [
        'Look for diagonal lines, rings and small crosses. Some pieces add rows of white kantha stitch, and one joins black and sage cloth as patchwork.',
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
      ['DSC09499', 'Close view of a blue bandhani jacket'],
      ['DSC09475', 'Sleeve of a black and sage bandhani jacket'],
      ['DSC09823', 'Hand in the pocket of a sage green bandhani jacket'],
    ],
    piece: 'coral-bandhani-jacket', cover: 'DSC09823',
  },
  {
    id: 'tie-dye', technique: 'Tie-dye', title: 'Tie and dye', hindi: 'टाई एंड डाई',
    line: 'Fold, bind, and let the dye decide.',
    tabs: [
      ['Origin', [
        'Cloth is folded and bound in many parts of the world. In Rajasthan, it has long been used to make bright, flowing patterns.',
        'Ours is made in Jodhpur.',
      ]],
      ['Technique', [
        'Selected areas of a textile resist dye through binding or folding.',
        'Colour runs into the open areas and fades where the binding holds. Some pieces keep the crinkle left by the ties.',
      ]],
      ['At Sway', [
        'You will see marbled surfaces, broad flowing lines and layered colour. Two of the jackets are finished with kantha stitch by hand.',
      ]],
    ],
    stepsTitle: 'From fold to cloth',
    steps: [
      ['Gather', 'The cloth is folded, rolled or crumpled.'],
      ['Bind', 'Ties hold it firmly in place.'],
      ['Dye', 'Colour runs in and fades at the binding.'],
      ['Open', 'The cloth is untied, opened and dried.'],
    ],
    photos: [
      ['DSC09814', 'Close view of a fuchsia and ivory tie-dye jacket'],
      ['IMG_4032.JPG_1', 'A large dye vat heating over a wood fire'],
      ['DSC09812', 'Sleeves of a fuchsia and ivory tie-dye jacket'],
    ],
    piece: 'fuchsia-tie-dye-jacket', cover: 'DSC09814',
  },
  {
    id: 'dabu-print', technique: 'Dabu print', title: 'Dabu', hindi: 'दाबू',
    line: 'Printed in mud, revealed in dye.',
    tabs: [
      ['Origin', [
        'Dabu is a mud-resist print from Rajasthan. The pattern is stamped in paste rather than colour, and shows only after dyeing.',
        'Ours is made in Bagru, near Jaipur, one of the places best known for it.',
      ]],
      ['Technique', [
        'A resist paste is applied to cloth before dyeing, then removed to reveal the pattern.',
        'The paste is mixed from ingredients such as clay, lime and gum. Sawdust is often scattered over the wet print to help it dry.',
      ]],
      ['At Sway', [
        'Here it becomes brushstrokes, zigzags, leaves and small flowers. Several jackets are finished with a contrasting running stitch.',
      ]],
    ],
    stepsTitle: 'From mud to cloth',
    steps: [
      ['Mix', 'Clay, lime and gum are worked into a paste.'],
      ['Print', 'The paste is stamped on with carved blocks.'],
      ['Dye', 'The cloth takes colour around the mud.'],
      ['Wash', 'The mud lifts off and the pattern stays.'],
    ],
    photos: [
      ['DSC07129', 'Hand pressing a carved block onto striped cloth'],
      ['DSC07820', 'Man washing a length of cloth in water'],
      ['DSC09514', 'Close view of an indigo dabu jacket'],
    ],
    piece: 'burgundy-dabu-jacket', cover: 'DSC09396',
  },
  {
    id: 'block-print', technique: 'Block print', title: 'Block printing', hindi: 'ब्लॉक प्रिंटिंग',
    line: 'One block, one impression, repeated by hand.',
    tabs: [
      ['Origin', [
        'Hand block printing has deep roots in western India. In Rajasthan, the towns of Sanganer and Bagru are well known for it.',
        'Gujarat has its own printing traditions, among them Ajrakh from Kutch. Each region is known for its motifs and colours.',
      ]],
      ['Technique', [
        'Designs are transferred onto fabric using carved blocks.',
        'There is usually one block for each colour. The printer uses the edge of the last impression to place the next.',
      ]],
      ['At Sway', [
        'Expect small flowering buti, paisley and all-over geometrics. On some jackets, loops of coloured thread are worked across the pockets.',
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
      ['DSC06570', 'Hand pressing a wooden block into a tray of blue colour'],
      ['DSC09838', 'Close view of an ivory block-printed jacket'],
    ],
    piece: 'ivory-patchwork-jacket', cover: 'DSC09669',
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
      ['DSC06247', 'Hands cutting patterned cloth on a table'],
      ['DSC09307', 'Man in a rust red appliqué jacket'],
      ['DSC09297', 'Back of a rust red appliqué jacket'],
    ],
    piece: 'rust-applique-jacket', cover: 'DSC09307',
  },
];

export const crafts = rows.map(({ photos, piece, cover, ...r }) => ({
  ...r,
  photos: photos.flatMap(([n, alt]) => pick(n).map((src) => ({ src, alt }))),
  cover: pick(cover)[0] ?? '',
  /** The jacket shown under "Pieces in this craft". Falls back to the first one in this craft. */
  piece: products.find((p) => p.id === piece) ?? products.find((p) => p.technique === r.technique),
}));
export type Craft = (typeof crafts)[number];
