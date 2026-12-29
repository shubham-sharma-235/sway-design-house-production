'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import unsplash from '@/lib/image-loader';

/**
 * Fills its frame. `src` comes from lib/site.ts: your file if it exists, otherwise a stock photo. `parallax` drifts the photo inside the frame while scrolling.
 */
export default function Photo({ src, alt, sizes = '100vw', className = '', parallax, reveal, eager }: {
  src: string; alt: string; sizes?: string; className?: string; parallax?: boolean; reveal?: boolean; eager?: boolean;
}) {
  const [file, fallback] = src.split('#');
  const [failed, setFailed] = useState(false);
  const shown = failed && fallback ? fallback : file;
  const img = useRef<HTMLImageElement>(null);
  const [fit, setFit] = useState<string>();
  const [ready, setReady] = useState(false);
  /** Asks for the width the photo is really drawn at. A wide photo cropped into a tall frame is drawn wider than the frame. */
  const measure = () => {
    const i = img.current;
    if (!i?.naturalWidth) return;
    setReady(true);
    if (!i.clientWidth) return;
    const need = Math.max(i.clientWidth, i.clientHeight * (i.naturalWidth / i.naturalHeight));
    // Asks for a larger copy only when the first one is too small, so photos are not downloaded twice.
    if (need > i.naturalWidth * 1.08) setFit(`${Math.ceil(need)}px`);
  };
  // Catches files that failed before React was ready to hear about it.
  useEffect(() => { const i = img.current; if (i?.complete && i.currentSrc && !i.naturalWidth) setFailed(true); measure(); }, []);
  if (!file) return <div className={`photo no-photo ${className}`}><span>Photo coming soon</span></div>;
  return (
    <div className={`photo ${className}`} data-reveal={reveal ? 'image' : undefined}>
      <div className="photo-in" data-parallax={parallax ? '' : undefined}>
        <Image ref={img} src={shown} loader={shown.startsWith('/') ? undefined : unsplash} alt={alt} fill quality={80} data-ready={ready || eager || undefined} sizes={fit ?? sizes} onLoad={measure} loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)} />
      </div>
    </div>
  );
}
