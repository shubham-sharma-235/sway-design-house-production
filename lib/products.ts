/**
 * The Atelier jackets. Names, colours and descriptions come from "SWAY_Website_Master".
 * Fabric, pattern and fit come from "SWAY Ecom Product Listing Sheet"; the row used is noted above each jacket.
 */
export const techniques = ['Bandhani', 'Dabu print', 'Block print', 'Tie-dye', 'Appliqué', 'Kantha'] as const;
export type Technique = (typeof techniques)[number];

type Row = {
  id: string; sku: string; name: string; colour: string; technique?: Technique; description: string; origin: string;
  photos: string[]; // file names from /public/assets, without the extension. The first is the main photo.
  fabric?: string; composition?: string; lining?: string; closure?: string; pattern?: string; fit?: string;
};
export type Product = Omit<Row, 'photos'> & { photos: string[]; image: string; hover: string; alt: string };

const rows: Row[] = [
  // Ecom sheet: SW-JK-BDH-003
  {
    id: 'coral-bandhani-jacket', sku: 'SWAY-JKT-001', name: 'Coral Bandhani Jacket', colour: 'Coral pink', technique: 'Bandhani',
    photos: ['DSC09253', 'DSC09255', 'DSC09257', 'DSC09258', 'DSC09260', 'DSC09264', 'DSC09266'],
    description: 'Fine diagonal lines of Bandhani run across coral-pink cloth, giving this lapel jacket the appearance of a woven rhythm. Each tiny mark begins with a knot tied before dyeing. The gently tailored shape makes it equally at home over a dress or a simple shirt.',
    origin: 'Jodhpur and Kutch (Rajasthan and Gujarat)', fabric: 'Georgette silk and cotton', composition: '80% silk, 20% cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Diagonal striped tie-dye with yellow and ivory accents; horizontal back yoke with overlay pattern',
    fit: 'Regular, tailored fit. Notched lapel collar, full-length sleeves with defined cuffs and two welt-style pockets.',
  },
  // Ecom sheet: SW-JK-BDH-006
  {
    id: 'black-sage-bandhani-jacket', sku: 'SWAY-JKT-002', name: 'Black & Sage Bandhani Jacket', colour: 'Black, sage', technique: 'Bandhani',
    photos: ['DSC09465', 'DSC09468', 'DSC09481', 'DSC09473', 'DSC09469', 'DSC09472', 'DSC09475'],
    description: 'Black Bandhani is interrupted by carefully placed panels of sage green. The contrast is playful, with diagonal patterns shifting across the different sections of cloth. Cut with a round neckline, the jacket makes an interesting layer over a single-colour ensemble.',
    origin: 'Jodhpur and Kutch (Rajasthan and Gujarat)', fabric: 'Georgette silk and cotton', composition: '80% silk, 20% cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Two-tone patchwork with diagonal stripes, cross motifs and linear kantha detailing',
    fit: 'Regular fit. Rounded neckline and full-length sleeves with defined cuffs.',
  },
  // Ecom sheet: SW-JK-BDH-002
  {
    id: 'ocean-blue-bandhani-jacket', sku: 'SWAY-JKT-003', name: 'Ocean Blue Bandhani Jacket', colour: 'Blue', technique: 'Bandhani',
    photos: ['DSC09484', 'DSC09499', 'DSC09485', 'DSC09490', 'DSC09492', 'DSC09493', 'DSC09494', 'DSC09497'],
    description: 'Look closely at the blue cloth and rings of tiny Bandhani marks begin to emerge. The circular composition brings movement to an otherwise simple collared jacket. Wear it open over a neutral base or buttoned as a shirt.',
    origin: 'Jodhpur and Kutch (Rajasthan and Gujarat)', fabric: 'Georgette silk and cotton', composition: '80% silk, 20% cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Circular tie-dye with red and pale peach accents',
    fit: 'Relaxed, shirt-style fit. Classic shirt collar and three-quarter sleeves with buttoned cuffs.',
  },
  // Ecom sheet: SW-JK-BDH-001
  {
    id: 'crimson-bandhani-jacket', sku: 'SWAY-JKT-004', name: 'Crimson Bandhani Jacket', colour: 'Crimson', technique: 'Bandhani',
    photos: ['DSC09680', 'DSC09714', 'DSC09684', 'DSC09701', 'DSC09702', 'DSC09716', 'DSC09682', 'DSC09683'],
    description: 'Crimson red brings energy to the fine, slanting lines of Bandhani that travel across this jacket. A pronounced V-neck and buttoned front leave the textile uninterrupted. A vivid piece to balance with uncomplicated separates.',
    origin: 'Jodhpur and Kutch (Rajasthan and Gujarat)', fabric: 'Georgette silk and cotton', composition: '80% silk, 20% cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Diagonal pattern with white dotted motifs',
    fit: 'Regular, tailored fit. Lapel collar, full-length sleeves with patterned cuffs and a back slit.',
  },
  // Ecom sheet: SW-JK-BDH-005
  {
    id: 'sage-bandhani-jacket', sku: 'SWAY-JKT-005', name: 'Sage Bandhani Jacket', colour: 'Sage green', technique: 'Bandhani',
    photos: ['DSC09816', 'DSC09823', 'DSC09817', 'DSC09826', 'DSC09827'],
    description: 'Soft sage green tempers the dense rhythm of the diagonal Bandhani pattern. A tailored lapel gives this jacket a familiar shape, letting the small variations in the tied cloth reveal themselves on closer inspection.',
    origin: 'Jodhpur and Kutch (Rajasthan and Gujarat)', fabric: 'Georgette silk and cotton', composition: '80% silk, 20% cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Geometric diagonal lines in white tie-dye, with circular motifs and white kantha stitch',
    fit: 'Regular, tailored fit. Notched lapel collar, full-length sleeves with defined cuffs and two welt-style pockets.',
  },
  // Ecom sheet: SW-JK-APLQ-001
  {
    id: 'rust-applique-jacket', sku: 'SWAY-JKT-006', name: 'Rust Appliqué Jacket', colour: 'Rust red', technique: 'Appliqué',
    photos: ['DSC09288', 'DSC09307', 'DSC09294', 'DSC09297', 'DSC09299', 'DSC09313'],
    description: 'Rust-red layers of cloth come together through appliqué, building a surface defined by the meeting of different textiles. Tonal contrasts and irregular pattern placements add depth to the open-front jacket, which can be worn with equally earthy colours or a crisp white layer.',
    origin: 'Barmer, Rajasthan', fabric: 'Cotton', lining: 'Contrasting floral print', closure: 'Metal zip',
    pattern: 'All-over small leaf appliqué with contrasting orange thread work in curved vertical panels',
    fit: 'Regular fit. Deep V-neck, full-length sleeves and a straight hem with side slits.',
  },
  // Ecom sheet: SW-JK-TND-003
  {
    id: 'rose-tie-dye-jacket', sku: 'SWAY-JKT-007', name: 'Rose Tie-Dye Jacket', colour: 'Rose, ivory', technique: 'Tie-dye',
    photos: ['DSC09327', 'DSC09335', 'DSC09328', 'DSC09329', 'DSC09338', 'DSC09339', 'DSC09344', 'DSC09345'],
    description: 'Rose and burgundy spread across an ivory ground in forms created by tying and dyeing the cloth. The edges of each pattern are softened by the movement of colour through the fabric. A clean, collarless cut keeps the focus on this organic composition.',
    origin: 'Jodhpur, Rajasthan', fabric: 'Cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Marbled tie-dye with vertical crimson panels, crinkled surface and kantha hand stitch',
    fit: 'Regular fit. Rounded neckline and full-length sleeves.',
  },
  // Ecom sheet: SW-JK-DAB-007
  {
    id: 'sand-dabu-jacket', sku: 'SWAY-JKT-008', name: 'Sand Dabu Jacket', colour: 'Sand', technique: 'Dabu print',
    photos: ['DSC09348', 'DSC09353', 'DSC09349', 'DSC09351', 'DSC09352', 'DSC09354', 'DSC09357', 'DSC09358', 'DSC09359', 'DSC09361', 'DSC09362', 'DSC09364', 'DSC09366', 'DSC09367'],
    description: 'In this sand-coloured Dabu jacket, the print is intentionally subtle. The tonal pattern rewards a closer look, revealing the marks of the mud-resist process. A V-neck and shaped hem give this subdued piece a gently considered form.',
    fabric: 'Cotton', lining: 'Cotton', closure: 'Frog-style loops with buttons', origin: 'Bagru, Rajasthan',
    pattern: 'Alternating geometric print with an abstract fine-line layout',
    fit: 'Regular, casual shape. Open V-neck, full-length sleeves, two front pockets and a waistcoat-style angled hem.',
  },
  // Ecom sheet: SW-JK-DAB-005
  {
    id: 'burgundy-dabu-jacket', sku: 'SWAY-JKT-009', name: 'Burgundy Dabu Jacket', colour: 'Burgundy', technique: 'Dabu print',
    photos: ['DSC09379', 'DSC09396', 'DSC09381', 'DSC09389', 'DSC09392', 'DSC09393', 'DSC09398', 'DSC09399', 'DSC09400', 'DSC09401'],
    description: 'Two front flap pockets and a structured collar lend this burgundy jacket a practical, everyday character. Its densely repeated Dabu motifs offer an unexpected contrast to the utility-inspired cut, bringing the irregularities of mud-resist printing into a familiar wardrobe staple.',
    origin: 'Bagru, Rajasthan', fabric: 'Cotton slub', lining: 'Cotton', closure: 'Antique-look buttons',
    pattern: 'Abstract motifs in a repeating pattern, with contrasting white kantha-style running stitch',
    fit: 'Regular, structured shape. Shirt collar, full-length sleeves and utility pockets with flaps.',
  },
  // Ecom sheet: SW-JK-DAB-006
  {
    id: 'ochre-dabu-jacket', sku: 'SWAY-JKT-010', name: 'Ochre Dabu Jacket', colour: 'Ochre, ivory', technique: 'Dabu print',
    photos: ['DSC09404', 'DSC09420', 'DSC09418', 'DSC09412', 'DSC09414', 'DSC09415', 'DSC09417'],
    description: 'Alternating ochre and ivory motifs form vertical arrangements across this Dabu jacket. The open neckline follows the direction of the pattern, allowing the uninterrupted lines of print to guide the eye. Pair with solid-coloured separates to give the textile room to stand on its own.',
    fabric: 'Cotton slub', lining: 'Cotton', closure: 'Front zip', origin: 'Bagru, Rajasthan',
    pattern: 'Alternating geometric print bands and fine lines, with loose strands of ivory yarn between them',
    fit: 'Regular, casual shape. Open V-neck and full-length sleeves.',
  },
  // Ecom sheet: SW-JK-BLK-003
  {
    id: 'olive-block-printed-jacket', sku: 'SWAY-JKT-011', name: 'Olive Block-Printed Jacket', colour: 'Olive', technique: 'Block print',
    photos: ['DSC09424', 'DSC09437', 'DSC09431', 'DSC09432', 'DSC09438', 'DSC09442', 'DSC09425', 'DSC09426'],
    description: 'Olive tones meet a series of distinct block-printed panels, separated by contrasting linear details. Rather than repeating one motif across the entire garment, the design uses their placement to define its shape. The result is a jacket with a graphic, almost architectural quality.',
    origin: 'Sanganer and Bagru, Rajasthan', fabric: 'Georgette and cotton', lining: 'Cotton', closure: 'Front zip',
    pattern: 'All-over floral block print with white lace trim and criss-cross detailing',
    fit: 'Relaxed fit. Deep V-neck, full-length sleeves and soft gathers.',
  },
  // Ecom sheet: SW-JK-DAB-009
  {
    id: 'charcoal-botanical-dabu-jacket', sku: 'SWAY-JKT-012', name: 'Charcoal Botanical Dabu Jacket', colour: 'Charcoal', technique: 'Dabu print',
    photos: ['DSC09451', 'DSC09457', 'DSC09458', 'DSC09459', 'DSC09455', 'DSC09453', 'DSC09454'],
    description: 'Pale leaves and winding vines wander across a charcoal ground, emerging from the Dabu resist print. Fine stitch lines trace the neckline, edges and cuffs, drawing attention to the boundaries of the garment while echoing the rhythm of the botanical motifs.',
    fabric: 'Cotton', lining: 'Cotton', origin: 'Bagru, Rajasthan',
    pattern: 'Botanical leaf and zigzag prints in contrasting cream motifs',
    fit: 'Regular fit. Open front, full-length sleeves and a curved hem.',
  },
  // Ecom sheet: SW-JK-DAB-004
  {
    id: 'indigo-dabu-jacket', sku: 'SWAY-JKT-013', name: 'Indigo Dabu Jacket', colour: 'Indigo', technique: 'Dabu print',
    photos: ['DSC09505', 'DSC09514', 'DSC09512', 'DSC09513', 'DSC09520', 'DSC09508'],
    description: 'Small pale motifs gather across a deep indigo ground, giving this Dabu print the character of a finely textured surface. The collared shape and flap pockets keep the jacket practical. An easy piece to wear with denim, linen or monochrome separates.',
    origin: 'Bagru, Rajasthan', fabric: 'Cotton slub', lining: 'Cotton', closure: 'Antique-look buttons',
    pattern: 'White floral motifs in a repeating pattern, with contrasting white kantha-style running stitch',
    fit: 'Regular, structured shape. Shirt collar, full-length sleeves and utility pockets with flaps.',
  },
  // Ecom sheet: SW-JK-BDH-004
  {
    id: 'black-bandhani-jacket', sku: 'SWAY-JKT-014', name: 'Black Bandhani Jacket', colour: 'Black', technique: 'Bandhani',
    photos: ['DSC09527', 'DSC09545', 'DSC09528', 'DSC09537', 'DSC09540', 'DSC09544', 'DSC09548', 'DSC09553', 'DSC09535'],
    description: 'Working in black allows the tiny diagonal marks of Bandhani to become the most expressive detail in this jacket. Contrasting front detailing breaks the rhythm of the pattern, while the rounded neckline keeps its overall form simple.',
    origin: 'Jodhpur and Kutch (Rajasthan and Gujarat)', fabric: 'Georgette silk and cotton', composition: '80% silk, 20% cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Geometric diagonal lines in white tie-dye, with circular motifs and white kantha stitch',
    fit: 'Regular, relaxed fit. Open front with a rounded neckline and full-length sleeves.',
  },
  // Ecom sheet: SW-JK-ACHD-001
  {
    id: 'midnight-jacket', sku: 'SWAY-JKT-015', name: 'Midnight Jacket', colour: 'Midnight', technique: 'Kantha',
    photos: ['DSC09558', 'DSC09577', 'DSC09559', 'DSC09574', 'DSC09570', 'DSC09575', 'DSC09576', 'DSC09569'],
    description: 'A study in dark tones, this jacket brings together midnight blue, subtle patterns and contrasting textile panels along the front. Look closer and the different surfaces begin to distinguish themselves. A collared, relaxed shape makes it a versatile everyday layer.',
    origin: 'Sanganer and Bagru, Rajasthan', fabric: 'Cotton', lining: 'Cotton', closure: 'Front buttons',
    pattern: 'Scattered cross-stitch, dots, parallel lines and concentric circles in off-white and muted yellow',
    fit: 'Regular fit. Classic shirt collar and full-length sleeves.',
  },
  // Ecom sheet: SW-JK-DAB-008
  {
    id: 'cocoa-dabu-jacket', sku: 'SWAY-JKT-016', name: 'Cocoa Dabu Jacket', colour: 'Cocoa brown', technique: 'Dabu print',
    photos: ['DSC09582', 'DSC09604', 'DSC09587', 'DSC09600', 'DSC09601', 'DSC09605', 'DSC09607', 'DSC09611', 'DSC09593', 'DSC09595'],
    description: 'Fine repeated Dabu motifs emerge from a deep cocoa-brown ground. The slight differences between the printed impressions lend a softness to the geometry of the cloth. A classic collar keeps the form understated, making this jacket a natural companion to earthy neutrals.',
    fabric: 'Cotton', lining: 'Cotton', closure: 'Wooden buttons', origin: 'Bagru, Rajasthan',
    pattern: 'Vertical zigzag lines with fine yellow kantha stitching between the rows',
    fit: 'Regular, casual shape. Shirt collar, full-length sleeves, two utility pockets and an angled hem.',
  },
  // Ecom sheet: SW-JK-TND-001
  {
    id: 'earth-tie-dye-jacket', sku: 'SWAY-JKT-017', name: 'Earth Tie-Dye Jacket', colour: 'Ochre, blue, charcoal', technique: 'Tie-dye',
    photos: ['DSC09621', 'DSC09636', 'DSC09620', 'DSC09623', 'DSC09634', 'DSC09639', 'DSC09646', 'DSC09628'],
    description: 'Ochre, blue and charcoal meet in unexpected ways across this tie-dyed textile. The patterns are shaped by how the cloth is folded and bound before colour is introduced. With its open front and structured shape, the jacket brings an expressive layer to a simple outfit.',
    origin: 'Jodhpur, Rajasthan', fabric: 'Cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Abstract multicolour motifs',
    fit: 'Regular fit. Structured notched lapel collar and full-length sleeves with defined cuffs.',
  },
  // Ecom sheet: SW-JK-DAB-002
  {
    id: 'vermilion-block-printed-jacket', sku: 'SWAY-JKT-018', name: 'Vermilion Block-Printed Jacket', colour: 'Vermilion', technique: 'Block print',
    photos: ['DSC09651', 'DSC09669', 'DSC09673', 'DSC09675', 'DSC09665', 'DSC09671', 'DSC09661'],
    description: 'Repeating ochre motifs punctuate the bright vermilion ground of this block-printed jacket. Each impression carries subtle variations that become part of the textile’s rhythm. The round neckline leaves the bold arrangement of colour and pattern to speak for itself.',
    origin: 'Bagru, Rajasthan', fabric: 'Cotton slub', lining: 'Cotton', closure: 'Antique-look buttons',
    pattern: 'All-over paisley, with looped thread embellishment on the pockets',
    fit: 'Regular, relaxed fit. Rounded neckline, full-length sleeves and lower front pockets.',
  },
  // Ecom sheet: SW-JK-BLK-002
  {
    id: 'ivory-patchwork-jacket', sku: 'SWAY-JKT-019', name: 'Ivory Patchwork Jacket', colour: 'Ivory, olive', technique: 'Block print',
    photos: ['DSC09736', 'DSC09737', 'DSC09733', 'DSC09743', 'DSC09738'],
    description: 'Fine patterns on ivory cloth are broken by thoughtfully positioned olive-green panels. Different textile sections meet in a composition that feels both playful and precise. Its clean shape makes the contrast of surface and colour the defining detail.',
    origin: 'Sanganer and Bagru, Rajasthan', fabric: 'Cotton', lining: 'Cotton', closure: 'Antique buttons',
    pattern: 'All-over floral buti in red and green on a white base, with green thread loops',
    fit: 'Tailored fit. Structured shirt collar, full-length sleeves and two lower patch pockets.',
  },
  // Ecom sheet: SW-JK-DAB-001
  {
    id: 'teal-block-printed-jacket', sku: 'SWAY-JKT-020', name: 'Teal Block-Printed Jacket', colour: 'Teal', technique: 'Block print',
    photos: ['DSC09756', 'DSC09772', 'DSC09767', 'DSC09768', 'DSC09770', 'DSC09782', 'DSC09774', 'DSC09777', 'DSC09778', 'DSC09780'],
    description: 'Olive-green pocket details sit against the deep teal ground of this block-printed jacket. The close tonal relationship between the print and its base colour allows the pattern to reveal itself gradually. Wear open over a light layer to highlight the contrasting placements.',
    origin: 'Bagru, Rajasthan', fabric: 'Cotton slub', lining: 'Cotton', closure: 'Antique-look buttons',
    pattern: 'All-over geometric print, with looped thread embellishment on the pockets',
    fit: 'Relaxed fit. Round neckline, straight full-length sleeves and lower front pockets.',
  },
  // Ecom sheet: SW-JK-DAB-003
  {
    id: 'earth-brown-dabu-jacket', sku: 'SWAY-JKT-021', name: 'Earth Brown Dabu Jacket', colour: 'Earth brown', technique: 'Dabu print',
    photos: ['DSC09784', 'DSC09798', 'DSC09785', 'DSC09786', 'DSC09796', 'DSC09791', 'DSC09792', 'DSC09793'],
    description: 'Repeating geometric motifs in earthy brown and pale tones give this Dabu jacket a distinct rhythm. The traditional mud-resist technique brings small irregularities to the pattern, while the structured collar and front flap pockets lend the garment an easy, functional character.',
    fabric: 'Cotton slub', closure: 'Mother-of-pearl buttons', origin: 'Bagru, Rajasthan',
    pattern: 'Reversible. One side has beige elongated brushstroke motifs, the other a geometric floral print, with contrasting stitch detail',
    fit: 'Regular, structured shape. Shirt collar, full-length sleeves and utility pockets with flaps.',
  },
  // Ecom sheet: SW-JK-TND-002
  {
    id: 'fuchsia-tie-dye-jacket', sku: 'SWAY-JKT-022', name: 'Fuchsia Tie-Dye Jacket', colour: 'Fuchsia, ivory', technique: 'Tie-dye',
    photos: ['DSC09802', 'DSC09814', 'DSC09805', 'DSC09809', 'DSC09810', 'DSC09812', 'DSC09806'],
    description: 'Fuchsia and ivory sweep diagonally across cloth shaped by the tie-dye process. Colour moves between the bound and exposed areas to create fluid, expressive marks. The collarless cut works as a simple frame for the vivid textile.',
    origin: 'Jodhpur, Rajasthan', fabric: 'Cotton', lining: 'Pure cotton', closure: 'Mother-of-pearl buttons',
    pattern: 'Marbled tie-dye in broad flowing lines, with a crinkled surface and kantha hand stitch',
    fit: 'Regular fit. Rounded neckline and full-length sleeves.',
  },
  // Ecom sheet: SW-JK-BLK-001
  {
    id: 'ivory-block-printed-jacket', sku: 'SWAY-JKT-023', name: 'Ivory Block-Printed Jacket', colour: 'Ivory', technique: 'Block print',
    photos: ['DSC09829', 'DSC09838', 'DSC09831', 'DSC09833', 'DSC09839', 'DSC09840', 'DSC09835'],
    description: 'A field of small, dark block-printed motifs gives the ivory cloth a subtle graphic character. The repeated marks bring visual interest to an otherwise understated jacket; a rounded neckline keeps it easy to layer with both patterned and plain garments.',
    origin: 'Sanganer and Bagru, Rajasthan', fabric: 'Cotton', lining: 'Cotton', closure: 'Antique buttons',
    pattern: 'All-over floral buti in navy and green on a white base',
    fit: 'Relaxed fit. Round neckline, full-length sleeves and two lower patch pockets.',
  },
  // Ecom sheet: SW-SH-BLK-005
  {
    id: 'ash-taupe-jacket', sku: 'SWAY-JKT-024', name: 'Ash & Taupe Jacket', colour: 'Ash, taupe',
    photos: ['DSC09847', 'DSC09867', 'DSC09851', 'DSC09853', 'DSC09854', 'DSC09870', 'DSC09863', 'DSC09864', 'DSC09866'],
    technique: 'Block print', description: 'Muted taupe and ash-grey tones meet across a collared jacket, with slight shifts in surface pattern giving the cloth its character. Its understated palette works with a variety of colours, making it a considered layer for everyday dressing.',
    fabric: 'Chanderi', closure: 'Metal zip', origin: 'Sanganer and Bagru, Rajasthan',
    pattern: 'Abstract motifs on a blue and beige base, with white kantha stitch detail',
    fit: 'Regular, casual shape. Pointed shirt collar, full-length sleeves and a horizontal back yoke.',
  },
];

/** From the Craft Library tab. */
export const craftStories: Partial<Record<Technique, string>> = {
  'Bandhani': 'A traditional resist-dye textile distinguished by small, individually tied points that reveal patterns when opened. Sections of cloth are tied before dyeing to resist colour and form the pattern.',
  'Appliqué': 'Layered textile shapes create motifs, contrast and surface texture. Fabric pieces are placed onto a base textile and secured with stitches.',
  'Tie-dye': 'The gathering, folding or tying of cloth creates organic patterns and tonal variation. Selected areas of a textile resist dye through binding or folding.',
  'Dabu print': 'Mud-resist printing creates distinctive patterns through the interaction of printed resist and dyed cloth. A resist paste is applied to cloth before dyeing, then removed to reveal the pattern.',
  'Block print': 'Repeated motifs reflect the rhythm of hand-placed printing blocks. Designs are transferred onto fabric using carved blocks.',
};

export const care = 'Dry clean only.';
export const handmade = (t?: Technique) => t === 'Bandhani' || t === 'Tie-dye' || t === 'Dabu print'
  ? 'Each piece is hand-tied or printed and dyed individually, so slight variations in pattern, motif and colour are natural. No two pieces are identical.'
  : 'Each piece is made by hand, so slight variations in motif placement, alignment and colour are natural. No two pieces are identical.';

/** Photos in /public/assets/product-photos are used before others with the same name. */
const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]')
  .sort((a: string, b: string) => Number(b.includes('/product-photos/')) - Number(a.includes('/product-photos/')));
const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();

/** Photos named or foldered by SKU (sway-jkt-001-1.jpg) are added by themselves, after the ones listed above. */
const find = (r: Row) => {
  const listed = r.photos.flatMap((name) => {
    const want = name.toLowerCase();
    return files.find((f) => base(f) === want) ?? files.find((f) => base(f).startsWith(`${want}_`) || base(f).startsWith(`${want}.`)) ?? [];
  });
  const bySku = files.filter((f) => f.toLowerCase().includes(r.sku.toLowerCase())).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  return [...new Set([...listed, ...bySku])].map(encodeURI);
};

/** Jackets with photos come first. */
export const products: Product[] = rows
  .map((r) => { const photos = find(r); return { ...r, photos, image: photos[0] ?? '', hover: photos[1] ?? '', alt: `${r.name} in ${r.colour.toLowerCase()}` }; })
  .sort((a, b) => Number(!a.image) - Number(!b.image));
