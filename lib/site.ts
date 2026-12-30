/** Everything you are likely to edit first: brand, contact details, photos, copy. */
export const site = {
  name: 'Sway',
  email: 'hello@swayatelier.com', // main email, also used in the policies
  emailPr: 'pr@swayatelier.com', // second email, shown on the Contact page and in the footer
  phone: '+91 9413345657',
  whatsapp: '919413345657', // with country code, digits only
  calendly: 'https://calendly.com/pr-swayatelier/30min', // every "Request a quote" button
  instagram: 'https://www.instagram.com/sway.atlr/',
  facebook: 'https://www.facebook.com/',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/collections/sway-atelier', label: 'Atelier' },
  { href: '/collections/sway-classics', label: 'Classics' },
  { href: '/craft', label: 'Craft' },
  // { href: '/look-book', label: 'Look book' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');

/**
 * Finds your file in /public/assets or /public/images by name, without the extension.
 * If it isn't there, the Unsplash photo is shown instead.
 */
const slot = (name: string, fallback: string) => {
  const base = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.')).toLowerCase();
  const want = name.toLowerCase();
  const file = files.find((f) => base(f) === want) ?? files.find((f) => base(f).startsWith(`${want}_`) || base(f).startsWith(`${want}.`));
  return file ? `${encodeURI(file)}#${fallback}` : fallback;
};

export const photo = {
  // Home, top to bottom
  hero: slot('DSC07122', 'DSC07122'),
  introLarge: slot('Screenshot_2025-07-10_132500', 'photo-1762764214015-d5c22646465b'),
  introSmall: slot('/assets/DSC08364.jpg', '/assets/DSC08364.jpg'),
  trio1: slot('DSC09646', 'DSC09646'),
  trio2: slot('DSC09253', 'photo-1630797160982-553facf1c3cc'),
  trio3: slot('DSC09736', 'photo-1776430843264-2984035877ba'),
  story1: slot('/assets/DSC06247.jpg', '/assets/DSC06247.jpg'),
  story2: slot('/assets/DSC00262.jpg', '/assets/DSC00262.jpg'),
  story3: slot('DSC07825', 'photo-1770572274716-1bae682c48f7'),
  banner: slot('A7C08123', 'A7C08123'),

  // Craft panels
  craft1: slot('DSC09577', 'photo-1543874911-320748e4c335'),
  craft2: slot('DSC09814', 'photo-1640292343595-889db1c8262e'),
  craft3: slot('DSC09396', 'photo-1558703374-f9a51255e1cc'),
  craft4: slot('DSC09823', 'photo-1544031089-3ebe8bf549b0'),
  craft5: slot('DSC09307', '/assets/product-photos/DSC09307.jpg'),

  // Workshop row
  stage1: slot('/assets/DSC07129.jpg', '/assets/DSC07129.jpg'),
  stage2: slot('/assets/DSC07820.jpg', '/assets/DSC07820.jpg'),
  stage3: slot('IMG_4032', 'photo-1506034844286-f98ed954e516'),
  stage4: slot('IMG_3500', 'photo-1748327219221-8c56726d6f75'),
  stage5: slot('/assets/DSC06532.jpg', '/assets/DSC06532.jpg'),

  // Moving gallery
  gallery1: slot('DSC09253', 'photo-1776430843330-9070a8edae29'),
  gallery2: slot('DSC09814', 'photo-1770572274716-1bae682c48f7'),
  gallery3: slot('DSC09577', 'photo-1630797160982-553facf1c3cc'),
  gallery4: slot('DSC09646', 'photo-1762764214015-d5c22646465b'),
  gallery5: slot('DSC09823', 'photo-1791238317003-fe1f87ba1442'),
  gallery6: slot('DSC09736', 'photo-1755408007655-9ac329cfa145'),
  gallery7: slot('DSC09396', 'photo-1771051027552-c3ea0547ca44'),
  gallery8: slot('DSC09636', 'photo-1578314874366-1975eac6e32a'),

  // Catalogue and Contact
  catalogueHero: slot('DSC06554', 'photo-1773846012458-e6a66c26e49f'),
  contactHero: slot('DSC07122', 'photo-1569909115134-a0426936c879'),
  contactSide: slot('A7C08022', 'photo-1578314874366-1975eac6e32a'),

  // Jackets: main photo, then the one shown on hover
  jacket1: slot('DSC09636', 'photo-1791238317003-fe1f87ba1442'),
  jacket1Hover: slot('DSC09646', 'photo-1544031089-f80cc9c18eef'),
  jacket2: slot('DSC09253', 'photo-1770386717454-31f3d5283502'),
  jacket2Hover: slot('A7C08123', 'photo-1578314874366-1975eac6e32a'),
  jacket3: slot('DSC09736', 'photo-1776430843264-2984035877ba'),
  jacket3Hover: slot('DSC06554', 'photo-1599303000936-1cf21eac4456'),
  jacket4: slot('DSC09396', 'photo-1630797160982-553facf1c3cc'),
  jacket4Hover: slot('A7C08022', 'photo-1569909115134-a0426936c879'),
  jacket5: slot('DSC09577', 'photo-1758888680996-d466e92db8d7'),
  jacket5Hover: slot('DSC07122', 'photo-1640292343595-889db1c8262e'),
  jacket6: slot('DSC09814', 'photo-1765830626598-bfa997485f34'),
  jacket6Hover: slot('DSC07825', 'photo-1569909115134-a0426936c879'),
  jacket7: slot('DSC09823', 'photo-1585156364701-738c17113221'),
  jacket7Hover: slot('IMG_3500', 'photo-1578314874366-1975eac6e32a'),
  jacket8: slot('DSC09646', 'photo-1771051027552-c3ea0547ca44'),
  jacket8Hover: slot('DSC09636', 'photo-1599303000936-1cf21eac4456'),
};
