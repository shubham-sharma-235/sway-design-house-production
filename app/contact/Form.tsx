'use client';
import { useState } from 'react';
import { send } from '@/lib/send';

const topics = ['A jacket or sizing', 'An order or repair', 'Wholesale', 'Working together', 'Something else'];

export default function Form() {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  if (state === 'done') return (
    <div className="form form-done" role="status"><h2>Got it, thank you.</h2><p>We’ll reply to the email address you gave.</p>
      <button className="pill" onClick={() => setState('idle')}>Send another</button></div>
  );
  return (
    <form className="form" onSubmit={async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
      setState('busy');
      setState((await send({ kind: 'enquiry', ...data })) ? 'done' : 'error');
    }}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>What’s it about?<select name="topic">{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label className="wide">Message<textarea name="message" rows={6} required /></label>
      {state === 'error' && <p className="wide" role="alert">Your message didn’t send. Please try again, or email us instead.</p>}
      <button className="pill" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
