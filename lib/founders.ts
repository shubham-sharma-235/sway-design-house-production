const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
/** Add the photos to /public/assets as founder-swati.jpg and founder-vijay.jpg (png, webp and avif work too). */
const pick = (name: string) => encodeURI(files.find((f) => f.toLowerCase().includes(`/${name}.`)) ?? '');

/** Text from the look book. */
export const founders = [
  {
    name: 'Dr Swati Malik', role: 'Co-founder and Creative Director', initials: 'SM', photo: pick('founder-swati'),
    text: [
      'A designer and educator with a PhD in Fashion Design. Swati has spent more than three decades working where Indian textile tradition meets contemporary design, across academia and industry alike.',
      'Since 2020 she has devoted herself to researching the revival and redesign of Rajasthan’s lesser-known crafts for a global audience. She leads SWAY’s design, craft development and artisan partnerships.',
    ],
  },
  {
    name: 'Vijay Solomon', role: 'Co-founder and Head of Strategy and Business Development', initials: 'VS', photo: pick('founder-vijay'),
    text: [
      'Vijay brings more than 28 years of experience in business administration, entrepreneurship and institutional development. He has mentored start-ups, built industry partnerships and advised cultural and institutional organisations at national and international level.',
      'At SWAY, he leads strategy, partnerships and business growth, building the structure that lets the craft reach the world.',
    ], 
  },
];
