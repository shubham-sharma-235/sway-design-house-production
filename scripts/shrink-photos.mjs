/**
 * Makes the photos in /public lighter. Run: npm run photos
 * Names stay the same, so no code changes. Each original is copied to /photo-originals first (not uploaded to GitHub).
 * Safe to run again after adding photos: ones already done are skipped.
 */
import { constants } from 'node:fs';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const LONGEST = 2400; // pixels
const QUALITY = 82;
const root = fileURLToPath(new URL('..', import.meta.url));
const mb = (n) => `${(n / 1048576).toFixed(1)} MB`;

let before = 0, after = 0, done = 0, failed = 0;
for (const file of await readdir(join(root, 'public'), { recursive: true })) {
  if (!/\.jpe?g$/i.test(file)) continue;
  const path = join(root, 'public', file), backup = join(root, 'photo-originals', file);
  try {
    const old = await readFile(path);
    if (!old.length) continue; // empty leftover file
    const { width = 0, height = 0 } = await sharp(old).metadata();
    if (Math.max(width, height) <= LONGEST) continue;
    const small = await sharp(old).rotate().resize(LONGEST, LONGEST, { fit: 'inside' }).jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();
    if (small.length >= old.length) continue;
    await mkdir(dirname(backup), { recursive: true });
    // Never replaces an earlier original. A new photo with an old name gets its own copy.
    await copyFile(path, backup, constants.COPYFILE_EXCL).catch((e) => { if (e.code !== 'EEXIST') throw e; return copyFile(path, `${backup}.${Date.now()}.jpg`); });
    await writeFile(path, small);
    before += old.length; after += small.length; done++;
    console.log(`${file}  ${mb(old.length)} to ${mb(small.length)}`);
  } catch (e) { failed++; console.warn(`Left as it was: ${file} (${e.message})`); }
}
console.log(done ? `\n${done} photos: ${mb(before)} to ${mb(after)}. Originals are in photo-originals.` : '\nNothing to shrink.');
if (failed) console.log(`${failed} could not be changed. Stop "npm run dev" and try again.`);
