import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * The look book as plain text (base64). Download managers and some browser extensions
 * grab every .pdf request, which stops the viewer. They leave this one alone.
 */
export const dynamic = 'force-static';

export async function GET() {
  const file = process.env.LOOKBOOK_FILE;
  if (!file) return new Response('No look book', { status: 404 });
  const bytes = await readFile(join(process.cwd(), 'public', ...decodeURI(file).split('/')));
  return new Response(bytes.toString('base64'), { headers: { 'Content-Type': 'text/plain' } });
}
