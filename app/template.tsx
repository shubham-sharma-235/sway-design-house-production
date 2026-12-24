import type { ReactNode } from 'react';

/** Remounts on every navigation, which replays the page fade. */
export default function Template({ children }: { children: ReactNode }) {
  return <main id="main" className="page">{children}</main>;
}
