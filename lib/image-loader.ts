/** Stock photos are resized by Unsplash. Your own files are resized by Next.js. */
export default function unsplash({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return `https://images.unsplash.com/${src}?w=${width}&q=${quality ?? 75}&auto=format&fit=max`;
}
