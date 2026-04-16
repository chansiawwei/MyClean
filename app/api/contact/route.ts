import { Resend } from 'resend'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { name, phone, service } = await request.json()

    if (!name || !phone || !service) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const serviceLabels: Record<string, string> = {
      nightly:   'Nightly Standard Sweep & Sanitize',
      deep:      'Audit-Ready Deep Clean',
      emergency: 'Emergency Post-Incident',
      trial:     'First Night Free Trial',
    }

    await resend.emails.send({
      from:    'Midnight Audit <noreply@midnightaudit.my>',
      to:      [process.env.CONTACT_EMAIL!],
      subject: `New Inquiry — ${name}`,
      html: `
        <h2 style="font-family:sans-serif">New contact form submission</h2>
        <table style="font-family:sans-serif;border-collapse:collapse">
          <tr><td style="padding:8px 16px 8px 0;color:#64748b">Business</td><td><strong>${name}</strong></td></tr>
          <tr><td style="padding:8px 16px 8px 0;color:#64748b">WhatsApp</td><td><strong>${phone}</strong></td></tr>
          <tr><td style="padding:8px 16px 8px 0;color:#64748b">Service</td><td><strong>${serviceLabels[service] ?? service}</strong></td></tr>
        </table>
        <p style="font-family:sans-serif;color:#64748b;margin-top:24px">
          Reply directly to this email or WhatsApp the client at ${phone}.
        </p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[/api/contact]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
