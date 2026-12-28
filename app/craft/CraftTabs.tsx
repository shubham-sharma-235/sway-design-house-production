'use client';
import { useRef, useState, type KeyboardEvent } from 'react';

export default function CraftTabs({ tabs, label }: { tabs: [string, string[]][]; label: string }) {
  const [at, setAt] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + tabs.length) % tabs.length;
    setAt(next); refs.current[next]?.focus();
  };
  return (<>
    <div className="cr-tabs" role="tablist" aria-label={`About ${label}`} onKeyDown={keys}>
      {tabs.map(([name], i) => (
        <button key={name} ref={(el) => { refs.current[i] = el; }} role="tab" id={`tab-${i}`} aria-selected={i === at} aria-controls="craft-text" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{name}</button>
      ))}
    </div>
    <div className="cr-text" role="tabpanel" id="craft-text" aria-labelledby={`tab-${at}`} key={at}>
      {tabs[at][1].map((t) => <p key={t}>{t}</p>)}
    </div>
  </>);
}
