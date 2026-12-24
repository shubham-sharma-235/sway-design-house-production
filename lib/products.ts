import { photo } from './site';

export const techniques = ['Block print', 'Tie-dye', 'Hand stitch'] as const;
export type Technique = (typeof techniques)[number];
export const sizes = ['S', 'M', 'L'] as const;

export type Product = {
  id: string; name: string; technique: Technique; price: number; image: string; alt: string; hover: string; soldOut?: string[];
};

/** Placeholder range, techniques and prices. Replace with your own. */
export const products: Product[] = [
  { id: 'kite-jacket', name: 'Kite Jacket', technique: 'Block print', price: 12400, image: photo.jacket1, hover: photo.jacket1Hover, alt: 'Dark patterned jacket up close' },
  { id: 'sherbet-shirt-jacket', name: 'Sherbet Shirt-Jacket', technique: 'Block print', price: 9800, image: photo.jacket2, hover: photo.jacket2Hover, alt: 'Man in a pink patterned jacket' },
  { id: 'monsoon-shacket', name: 'Monsoon Shacket', technique: 'Block print', price: 8900, image: photo.jacket3, hover: photo.jacket3Hover, alt: 'Woman in a pale printed jacket', soldOut: ['S'] },
  { id: 'ember-trucker', name: 'Ember Trucker', technique: 'Hand stitch', price: 11200, image: photo.jacket4, hover: photo.jacket4Hover, alt: 'Red jacket with stitched seams' },
  { id: 'constellation-coat', name: 'Constellation Coat', technique: 'Hand stitch', price: 13600, image: photo.jacket5, hover: photo.jacket5Hover, alt: 'Dark jacket covered in small stitches', soldOut: ['L'] },
  { id: 'ripple-jacket', name: 'Ripple Jacket', technique: 'Tie-dye', price: 9400, image: photo.jacket6, hover: photo.jacket6Hover, alt: 'Pink and white tie-dyed jacket' },
  { id: 'raindrop-jacket', name: 'Raindrop Jacket', technique: 'Tie-dye', price: 10600, image: photo.jacket7, hover: photo.jacket7Hover, alt: 'Green jacket with rows of fine dots' },
  { id: 'orchard-bomber', name: 'Orchard Bomber', technique: 'Block print', price: 12900, image: photo.jacket8, hover: photo.jacket8Hover, alt: 'Woman under a tree in a patterned jacket', soldOut: ['S', 'M', 'L'] },
];

export const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
