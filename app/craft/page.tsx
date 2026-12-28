import { redirect } from 'next/navigation';
import { craftLinks } from '@/lib/craft-links';

/** /craft opens the first craft. */
export default function Craft() { redirect(craftLinks[0].href); }
