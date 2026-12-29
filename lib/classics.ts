const files: string[] = JSON.parse(process.env.PHOTO_FILES ?? '[]');
const name = (f: string) => f.slice(f.lastIndexOf('/') + 1, f.lastIndexOf('.'));

/** What each photo shows, for screen readers and search. A new photo without a line here still appears in the gallery. */
const about: Record<string, string> = {
  IMG_3161: 'Close view of a woven green, pink and gold drape over a black coat',
  IMG_3166: 'Man in a violet and blue striped brocade jacket', IMG_3178: 'Back of a violet and blue striped brocade jacket',
  IMG_3210: 'Man in a striped brocade jacket playing a guitar',
  IMG_3246: 'Woman in black with a patterned drape held out to one side', IMG_3264: 'Close view of a patterned drape worn over black',
  IMG_3272: 'Woman in a long black outfit with a patterned drape', IMG_3293: 'Back of a long black outfit with a patterned drape',
  IMG_3314: 'Woman in a yellow jacket over a red outfit', IMG_3323: 'Side view of a yellow jacket worn with red', IMG_3333: 'Close view of a yellow jacket with red woven bands',
  IMG_3342: 'Smiling woman in a violet and blue striped brocade jacket', IMG_3357: 'Back of a striped brocade jacket worn by a woman',
  IMG_3364: 'Woman in a red dress with a fringed, bordered collar', IMG_3365: 'Woman leaning to one side in a fringed collar', IMG_3380: 'Back of a red dress with a fringed, bordered collar',
  IMG_3396: 'Woman in a long bronze coat', IMG_3405: 'Back of a long bronze coat', IMG_3416: 'Woman walking in a rust sleeveless top and black trousers',
  IMG_3419: 'Woman in a long blue dress', IMG_3435: 'Woman holding out the skirt of a blue dress', IMG_3442: 'Side view of a blue dress tied at the waist',
  IMG_3457: 'Woman in a cream and gold outfit with wide sleeves', IMG_3469: 'Back of a cream and gold outfit, arms held out',
  IMG_3490: 'Woman in a pink patterned sleeveless jacket', IMG_3492: 'Back of a pink patterned sleeveless jacket', IMG_3496: 'Close view of pink patterned cloth',
  IMG_3507: 'Close view of a red and gold woven piece',
};

export type Shot = { src: string; alt: string };
/** Every photo in /public/assets/classic, in name order. Add or remove files there, then restart the site. */
export const classics: Shot[] = files.filter((f) => f.startsWith('/assets/classic/'))
  .sort((a, b) => name(a).localeCompare(name(b), 'en', { numeric: true }))
  .map((f, i) => ({ src: encodeURI(f), alt: about[name(f)] ?? `Sway Classics, photo ${i + 1}` }));
