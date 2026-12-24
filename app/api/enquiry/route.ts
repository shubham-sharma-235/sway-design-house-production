import { NextResponse } from 'next/server';

/**
 * Receives the contact form and the newsletter form.
 * TODO: nothing is stored or emailed yet. Forward `data` to your email service or CRM here.
 */
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data || !/^\S+@\S+\.\S+$/.test(data.email ?? '')) return NextResponse.json({ error: 'A valid email is required' }, { status: 400 });
  if (data.kind === 'enquiry' && (!data.name?.trim() || !data.message?.trim())) return NextResponse.json({ error: 'Name and message are required' }, { status: 400 });
  console.log('[enquiry]', data.kind);
  return NextResponse.json({ ok: true });
}
