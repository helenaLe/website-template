/// <reference types="@cloudflare/workers-types" />

interface Env {
  RESEND_API_KEY?: string
  CONTACT_TO_EMAIL?: string
  CONTACT_FROM_EMAIL?: string
}

interface ContactPayload {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  honeypot?: unknown
  locale?: unknown
}

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  const { name, email, subject, message, honeypot, locale } = body

  if (typeof honeypot === 'string' && honeypot.length > 0) {
    return Response.json({ ok: true })
  }

  if (
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    typeof email !== 'string' ||
    !isEmail(email) ||
    typeof subject !== 'string' ||
    subject.trim().length < 2 ||
    typeof message !== 'string' ||
    message.trim().length < 10
  ) {
    return Response.json({ ok: false, error: 'invalid_fields' }, { status: 400 })
  }

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    const from = env.CONTACT_FROM_EMAIL || 'noreply@example.com'
    const subjectPrefix = locale === 'de' ? 'Kontakt' : 'Contact'
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: env.CONTACT_TO_EMAIL,
        reply_to: email,
        subject: `[${subjectPrefix}] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    })
    if (!res.ok) {
      return Response.json({ ok: false, error: 'send_failed' }, { status: 502 })
    }
  }

  return Response.json({ ok: true })
}
