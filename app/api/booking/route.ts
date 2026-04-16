/**
 * POST /api/booking
 *
 * Creates a Google Calendar event for a site-visit consultation.
 *
 * Required env vars (add to .env.local):
 *   GOOGLE_CLIENT_ID
 *   GOOGLE_CLIENT_SECRET
 *   GOOGLE_REFRESH_TOKEN   ← obtain via OAuth2 consent flow
 *   GOOGLE_CALENDAR_ID     ← "primary" or a specific calendar ID
 *
 * Body: { name, phone, date, time, notes? }
 */

import { google }      from 'googleapis'
import { NextResponse } from 'next/server'

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET
)

oauth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN })

const calendar = google.calendar({ version: 'v3', auth: oauth2Client })

export async function POST(request: Request) {
  try {
    const { name, phone, date, time, notes } = await request.json()

    if (!name || !phone || !date || !time) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Build start/end DateTimes (1-hour slot)
    const startDateTime = new Date(`${date}T${time}:00+08:00`)   // MYT = UTC+8
    const endDateTime   = new Date(startDateTime.getTime() + 60 * 60 * 1000)

    const event = await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID ?? 'primary',
      requestBody: {
        summary:     `Site Visit — ${name}`,
        description: `WhatsApp: ${phone}\n${notes ?? ''}`.trim(),
        start: { dateTime: startDateTime.toISOString(), timeZone: 'Asia/Kuala_Lumpur' },
        end:   { dateTime: endDateTime.toISOString(),   timeZone: 'Asia/Kuala_Lumpur' },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'email',  minutes: 24 * 60 },
            { method: 'popup',  minutes: 60 },
          ],
        },
      },
    })

    return NextResponse.json({ success: true, eventId: event.data.id })
  } catch (err) {
    console.error('[/api/booking]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
