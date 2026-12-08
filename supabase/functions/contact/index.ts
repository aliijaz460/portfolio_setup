// Supabase Edge Function: receives the portfolio contact form,
// saves it to public.contact_messages and emails it via Resend.
//
// Secrets (Edge Functions -> Secrets):
//   RESEND_API_KEY      your Resend API key
//   CONTACT_TO_EMAIL    where messages are delivered (your inbox)
//   CONTACT_FROM_EMAIL  optional, default "Portfolio <onboarding@resend.dev>"
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.

import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT = 3;
const RATE_WINDOW_MIN = 15;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }

  // Bots fill the hidden "website" field; pretend success and drop it
  if (typeof body.website === 'string' && body.website.trim() !== '') return json({ ok: true });

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const subject = String(body.subject ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (!name || name.length > 100) return json({ error: 'Please enter your name (max 100 characters).' }, 400);
  if (!EMAIL_RE.test(email) || email.length > 200) return json({ error: 'Please enter a valid email address.' }, 400);
  if (subject.length > 150) return json({ error: 'Subject is too long (max 150 characters).' }, 400);
  if (message.length < 10 || message.length > 5000) return json({ error: 'Message must be between 10 and 5000 characters.' }, 400);

  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  const TO = Deno.env.get('CONTACT_TO_EMAIL');
  const FROM = Deno.env.get('CONTACT_FROM_EMAIL') || 'Portfolio <onboarding@resend.dev>';
  if (!RESEND_API_KEY || !TO) {
    console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL secret');
    return json({ error: 'The contact form is not set up yet. Please try again later.' }, 500);
  }

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false },
  });

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  const ipHash = await sha256(ip + (Deno.env.get('SUPABASE_URL') ?? ''));

  const since = new Date(Date.now() - RATE_WINDOW_MIN * 60_000).toISOString();
  const { count, error: countError } = await supabase
    .from('contact_messages')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', since);
  if (countError) {
    console.error(countError);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
  if ((count ?? 0) >= RATE_LIMIT) {
    return json({ error: 'You have sent several messages already. Please wait a few minutes and try again.' }, 429);
  }

  const { error: insertError } = await supabase
    .from('contact_messages')
    .insert({ name, email, subject: subject || null, message, ip_hash: ipHash });
  if (insertError) {
    console.error(insertError);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }

  const title = subject || 'New message from your portfolio';
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#0f172a">
      <h2 style="margin:0 0 16px">New portfolio message</h2>
      <p style="margin:4px 0"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:4px 0"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      ${subject ? `<p style="margin:4px 0"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ''}
      <div style="margin-top:16px;padding:16px;border-radius:8px;background:#f1f5f9;white-space:pre-wrap">${escapeHtml(message)}</div>
      <p style="margin-top:16px;font-size:12px;color:#64748b">Press Reply to answer ${escapeHtml(name)} directly.</p>
    </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `Portfolio: ${title}`.slice(0, 200),
      html,
      text: `Name: ${name}\nEmail: ${email}\n${subject ? `Subject: ${subject}\n` : ''}\n${message}`,
    }),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json({ error: 'Your message was saved, but the email could not be sent. I will still see it.' }, 502);
  }

  return json({ ok: true });
});
