import type { ElementType } from 'react';

/** Heading whose lines rise out of a mask, one after another. */
export default function Lines({ as: Tag = 'h2', lines, className }: { as?: ElementType; lines: string[]; className?: string }) {
  return (
    <Tag className={className} data-reveal="lines">
      {lines.map((line, i) => (
        <span className="line" key={line}><span style={{ transitionDelay: `${i * 110}ms` }}>{line}{i < lines.length - 1 ? ' ' : ''}</span></span>
      ))}
    </Tag>
  );
}
