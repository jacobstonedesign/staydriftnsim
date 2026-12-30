import { Resend } from 'resend'

const MAX_LENGTH = { firstName: 100, email: 200, phone: 50, message: 5000 }

// Visitor input goes into an HTML email, so it must be escaped first
function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function field(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }

  const firstName = field(body.firstName, MAX_LENGTH.firstName)
  const email = field(body.email, MAX_LENGTH.email)
  const phone = field(body.phone, MAX_LENGTH.phone)
  const message = field(body.message, MAX_LENGTH.message)

  if (!firstName || !email || !message) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email address' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL
  if (!apiKey || !to) {
    console.error('Contact form is missing RESEND_API_KEY or CONTACT_EMAIL')
    return Response.json({ error: 'Server not configured' }, { status: 500 })
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: 'StayDriftn Sim <contact@staydriftnsim.com>',
    to: [to],
    replyTo: email,
    subject: `New contact from ${firstName.replace(/[\r\n]+/g, ' ')}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(firstName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${phone ? escapeHtml(phone) : 'Not provided'}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
    `,
  })

  if (error) {
    console.error(error)
    return Response.json({ error: 'Failed to send' }, { status: 502 })
  }

  return Response.json({ success: true })
}
