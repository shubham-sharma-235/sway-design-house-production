'use client';
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { QuoteButton } from '@/components/Cart';
import './lookbook.css';

/** One PDF page. It is drawn shortly before it scrolls into view, and again if its width changes. */
function Sheet({ doc, n, ratio, onSeen }: { doc: PDFDocumentProxy; n: number; ratio: number; onSeen: (n: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [shape, setShape] = useState(ratio);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current!, target = canvas.current!;
    const root = el.closest('.book'); // the viewer scrolls by itself, not the page
    let near = false, drawn = 0, gone = false, queue = Promise.resolve();
    const draw = async () => {
      const width = Math.round(el.clientWidth * Math.min(devicePixelRatio, 2));
      if (gone || !near || !width || width === drawn) return;
      const page = await doc.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: width / base.width });
      // Drawn off screen first, so a resize never flashes an empty page.
      const sheet = document.createElement('canvas');
      sheet.width = width; sheet.height = Math.round(viewport.height);
      await page.render({ canvas: sheet, viewport }).promise;
      if (gone) return;
      target.width = sheet.width; target.height = sheet.height;
      target.getContext('2d')!.drawImage(sheet, 0, 0);
      drawn = width; setShape(base.width / base.height); setReady(true);
    };
    const request = () => { queue = queue.then(draw).catch(() => {}); };
    const nearby = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) request(); }, { root, rootMargin: '900px 0px' });
    const centre = new IntersectionObserver(([e]) => { if (e.isIntersecting) onSeen(n); }, { root, rootMargin: '-50% 0px -50% 0px' });
    let timer: ReturnType<typeof setTimeout>;
    const resize = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(request, 200); });
    nearby.observe(el); centre.observe(el); resize.observe(el);
    return () => { gone = true; clearTimeout(timer); nearby.disconnect(); centre.disconnect(); resize.disconnect(); };
  }, [doc, n, onSeen]);

  return <div className="sheet" ref={box} style={{ aspectRatio: shape, '--shape': shape } as CSSProperties} data-ready={ready || undefined}><canvas ref={canvas} role="img" aria-label={`Look book, page ${n}`} /></div>;
}

export default function PdfBook({ file }: { file: string }) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [ratio, setRatio] = useState(0.75);
  const [failed, setFailed] = useState('');
  const [page, setPage] = useState(1);
  const [canFill, setCanFill] = useState(false);
  const [filled, setFilled] = useState(false);
  const frame = useRef<HTMLElement>(null);

  // iPhones don't allow web pages to go full screen, so the button is left out there.
  useEffect(() => {
    setCanFill(document.fullscreenEnabled ?? false);
    const change = () => setFilled(document.fullscreenElement === frame.current);
    document.addEventListener('fullscreenchange', change);
    return () => document.removeEventListener('fullscreenchange', change);
  }, []);
  const toggle = () => (filled ? document.exitFullscreen() : frame.current!.requestFullscreen()).catch(() => {});

  useEffect(() => {
    let task: PDFDocumentLoadingTask | undefined, gone = false;
    const open = async (backup: boolean) => {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      let source: { url: string } | { data: Uint8Array } = { url: file };
      if (backup) {
        // Second way in: read the file as text, and run the PDF engine in the page instead of a worker.
        const reply = await fetch('/look-book/data');
        if (!reply.ok) throw new Error(`The PDF could not be read (${reply.status})`);
        source = { data: Uint8Array.from(atob(await reply.text()), (c) => c.charCodeAt(0)) };
        // @ts-ignore This file ships without types.
        (globalThis as Record<string, unknown>).pdfjsWorker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs');
      } else {
        pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.min.mjs', import.meta.url).toString();
      }
      if (gone) return;
      task = pdfjs.getDocument(source);
      const pdf = await task.promise;
      const { width, height } = (await pdf.getPage(1)).getViewport({ scale: 1 });
      if (!gone) { setRatio(width / height); setDoc(pdf); }
    };
    open(false)
      .catch((first) => { if (gone) return; console.warn('Look book, first try:', first); return open(true); })
      .catch((error) => { if (!gone) { console.warn('Look book, second try:', error); setFailed(String(error?.message ?? error)); } });
    return () => { gone = true; task?.destroy(); };
  }, [file]);

  return (
    <section className="book-frame" ref={frame}>
      <h1 className="book-title">Look book</h1>
      <div className="book" data-lenis-prevent tabIndex={0} role="region" aria-label="Look book pages">
        {doc && Array.from({ length: doc.numPages }, (_, i) => <Sheet key={i} doc={doc} n={i + 1} ratio={ratio} onSeen={setPage} />)}
        {!doc && !failed && <p className="book-note" role="status">Opening the look book…</p>}
        {/* Last resort: the browser's own PDF viewer, still inside the page. */}
        {!doc && failed && <iframe className="book-native" src={file} title="Look book" data-reason={failed} />}
      </div>
      <div className="book-bar">
        {doc && <span>{page} / {doc.numPages}</span>}
        {canFill && <button className="book-fill" onClick={toggle}>{filled ? 'Exit full screen' : 'Full screen'}</button>}
        <QuoteButton piece="" label="Get a quote" />
      </div>
    </section>
  );
}
