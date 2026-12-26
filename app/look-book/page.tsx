import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PdfBook from './PdfBook';

export const metadata: Metadata = { title: 'Look book' };

/** Shows the PDF in /public/lookbook. */
export default function LookBook() {
  const file = process.env.LOOKBOOK_FILE;
  if (!file) notFound();
  return <PdfBook file={file} />;
}
