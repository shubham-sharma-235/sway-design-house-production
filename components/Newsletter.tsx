'use client';
import { useState } from 'react';
import { send } from '@/lib/send';

export default function Newsletter() {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  return (
    <form className="newsletter" onSubmit={async (e) => {
      e.preventDefault();
      const email = String(new FormData(e.currentTarget).get('email'));
      setState('busy');
      setState((await send({ kind: 'newsletter', email })) ? 'done' : 'error');
    }}>
      <label htmlFor="nl">Letters from the cutting table</label>
      <p className="newsletter-note">First look at new jackets, plus the odd story. No daily emails.</p>
      {state === 'done' ? <p role="status">Thanks, you’re on the list.</p> : (
        <div><input id="nl" name="email" type="email" required placeholder="you@email.com" autoComplete="email" /><button disabled={state === 'busy'}>Subscribe</button></div>
      )}
      {state === 'error' && <p role="alert">That didn’t go through. Please try again.</p>}
    </form>
  );
}
