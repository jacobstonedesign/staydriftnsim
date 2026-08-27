import { Resend } from 'resend'

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const { firstName, email, phone, message } = await req.json()

  if (!firstName || !email || !message) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const { error } = await resend.emails.send({
    from: 'StayDriftn Sim <contact@sim.staydriftn.com>',
    to: [process.env.CONTACT_EMAIL!],
    replyTo: email,
    subject: `New contact from ${firstName}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${firstName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `,
  })

  if (error) {
    return Response.json({ error }, { status: 500 })
  }

  return Response.json({ success: true })
}
