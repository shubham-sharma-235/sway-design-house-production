/** 'Dabu print' becomes 'dabu-print', the name used in craft page addresses and in ?craft= links. */
export const craftSlug = (technique: string) => technique.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');

/** The Craft menu in the navbar. Kept apart from lib/crafts.ts so the menu stays light. */
export const craftLinks = [
  { href: '/craft/bandhani', label: 'Bandhani' },
  { href: '/craft/tie-dye', label: 'Tie and dye' },
  { href: '/craft/dabu-print', label: 'Dabu' },
  { href: '/craft/block-print', label: 'Block printing' },
  { href: '/craft/applique', label: 'Appliqué' },
];
