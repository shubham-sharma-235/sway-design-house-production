'use client';
import { useEffect, useRef, useState } from 'react';
import Photo from '@/components/Photo';

/** Photo wall. Click any photo to see it full screen; arrow keys move between them. */
export default function Views({ photos, name, alt }: { photos: string[]; name: string; alt: string }) {
  const [at, setAt] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = at !== null;
  const step = (by: number) => setAt((n) => (n === null ? n : (n + by + photos.length) % photos.length));

  useEffect(() => {
    const d = dialog.current!;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
    dispatchEvent(new CustomEvent('scroll-lock', { detail: isOpen }));
  }, [isOpen]);

  return (<>
    <div className="views">
      {photos.map((src, i) => (
        <button key={src} onClick={() => setAt(i)} aria-label={`Enlarge photo ${i + 1} of ${photos.length}`}>
          <Photo src={src} alt={i === 0 ? alt : `${name}, photo ${i + 1}`} sizes={i ? '(max-width: 900px) 70vw, 30vw' : '(max-width: 900px) 100vw, 60vw'} eager={i === 0} reveal={i > 0} />
        </button>
      ))}
    </div>
    <dialog ref={dialog} className="viewer" aria-label={`${name} photos`} onClose={() => setAt(null)} data-lenis-prevent
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
      {at !== null && <Photo key={at} src={photos[at]} alt={`${name}, photo ${at + 1}`} />}
      <div className="viewer-bar"><button onClick={() => step(-1)}>Previous</button><span>{(at ?? 0) + 1} of {photos.length}</span><button onClick={() => step(1)}>Next</button><button onClick={() => setAt(null)}>Close</button></div>
    </dialog>
  </>);
}
