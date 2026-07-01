import nodemailer from 'nodemailer'

// SMTP transporter, configured entirely via environment variables.
// Works with any SMTP provider (Gmail SMTP, SendGrid, Mailgun, Amazon SES, etc.)
let transporter = null

function getTransporter() {
  if (transporter) return transporter

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn(
      '[emailService] SMTP credentials are not fully configured. ' +
      'Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in your environment. Emails will not be sent.'
    )
    return null
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465, // true for port 465, false for 587/25
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  })

  return transporter
}

function formatDate(dateStr) {
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  } catch {
    return dateStr
  }
}

// Payment is due no later than 24 hours before the check-in date.
function getPaymentDeadline(checkInDate) {
  try {
    const checkIn = new Date(checkInDate)
    const deadline = new Date(checkIn.getTime() - 24 * 60 * 60 * 1000)
    return formatDate(deadline.toISOString())
  } catch {
    return '24 hours before your arrival date'
  }
}

function buildConfirmationEmail(booking) {
  const {
    id, roomName, roomPrice, guestName, guestEmail, checkIn, checkOut, guests
  } = booking

  const paymentDeadline = getPaymentDeadline(checkIn)
  const hotelName = process.env.HOTEL_NAME || 'Nile Grand Hotel'
  const hotelEmail = process.env.HOTEL_CONTACT_EMAIL || 'reservations@nilegrandhotel.com'
  const hotelPhone = process.env.HOTEL_CONTACT_PHONE || '+251 11 000 0000'

  const subject = `Booking Confirmed — Payment Due by ${paymentDeadline} | ${hotelName}`

  const text = `
Dear ${guestName},

We are delighted to confirm your reservation at ${hotelName}.

BOOKING DETAILS
Reference Number: ${id}
Suite: ${roomName}
Check-In: ${formatDate(checkIn)}
Check-Out: ${formatDate(checkOut)}
Guests: ${guests}
Rate: $${roomPrice} / night

PAYMENT INSTRUCTIONS
To secure your reservation, full payment must be received no later than 24 hours before your
scheduled check-in date — that is, by ${paymentDeadline}.

Accepted payment methods:
  - Bank Transfer (Commercial Bank of Ethiopia)
  - Telebirr Mobile Money
  - In-person payment at Reception (prior to arrival by appointment)

Please reference your booking number (${id}) with any payment so our finance team can match it
to your reservation promptly. If payment is not received by the deadline above, we regret that
we may be unable to guarantee your suite and the reservation may be released.

Should you have any questions, or wish to arrange your payment, please contact our reservations
team at ${hotelEmail} or ${hotelPhone}.

We look forward to welcoming you.

Warm regards,
Reservations Team
${hotelName}
`.trim()

  const html = `
  <div style="font-family: Georgia, 'Times New Roman', serif; background-color:#080B11; padding:32px; color:#e2e8f0;">
    <div style="max-width:560px; margin:0 auto; background-color:#0F1219; border:1px solid rgba(200,162,74,0.2); border-radius:6px; overflow:hidden;">
      <div style="background:linear-gradient(90deg,#99732B,#C8A24A,#F3E5AB); padding:20px 32px;">
        <span style="font-size:11px; letter-spacing:3px; color:#080B11; font-weight:700; text-transform:uppercase;">${hotelName}</span>
      </div>
      <div style="padding:32px;">
        <p style="font-size:11px; letter-spacing:2px; color:#C8A24A; text-transform:uppercase; font-weight:700; margin:0 0 12px;">Reservation Confirmed</p>
        <h1 style="font-size:24px; color:#ffffff; margin:0 0 20px; font-weight:600;">Dear ${guestName},</h1>
        <p style="font-size:14px; line-height:1.7; color:#cbd5e1; margin:0 0 24px;">
          We are delighted to confirm your reservation at <strong style="color:#ffffff;">${hotelName}</strong>.
          Please review the details and payment instructions below.
        </p>

        <table style="width:100%; border-collapse:collapse; font-size:13px; margin-bottom:24px;">
          <tr><td style="padding:8px 0; color:#94a3b8; border-bottom:1px solid rgba(200,162,74,0.1);">Reference Number</td>
              <td style="padding:8px 0; color:#C8A24A; font-weight:700; text-align:right; border-bottom:1px solid rgba(200,162,74,0.1);">${id}</td></tr>
          <tr><td style="padding:8px 0; color:#94a3b8; border-bottom:1px solid rgba(200,162,74,0.1);">Suite</td>
              <td style="padding:8px 0; color:#ffffff; text-align:right; border-bottom:1px solid rgba(200,162,74,0.1);">${roomName}</td></tr>
          <tr><td style="padding:8px 0; color:#94a3b8; border-bottom:1px solid rgba(200,162,74,0.1);">Check-In</td>
              <td style="padding:8px 0; color:#ffffff; text-align:right; border-bottom:1px solid rgba(200,162,74,0.1);">${formatDate(checkIn)}</td></tr>
          <tr><td style="padding:8px 0; color:#94a3b8; border-bottom:1px solid rgba(200,162,74,0.1);">Check-Out</td>
              <td style="padding:8px 0; color:#ffffff; text-align:right; border-bottom:1px solid rgba(200,162,74,0.1);">${formatDate(checkOut)}</td></tr>
          <tr><td style="padding:8px 0; color:#94a3b8; border-bottom:1px solid rgba(200,162,74,0.1);">Guests</td>
              <td style="padding:8px 0; color:#ffffff; text-align:right; border-bottom:1px solid rgba(200,162,74,0.1);">${guests}</td></tr>
          <tr><td style="padding:8px 0; color:#94a3b8;">Rate</td>
              <td style="padding:8px 0; color:#ffffff; text-align:right;">$${roomPrice} / night</td></tr>
        </table>

        <div style="background-color:rgba(200,162,74,0.08); border:1px solid rgba(200,162,74,0.25); border-radius:4px; padding:20px; margin-bottom:24px;">
          <p style="font-size:11px; letter-spacing:2px; color:#C8A24A; text-transform:uppercase; font-weight:700; margin:0 0 10px;">Payment Instructions</p>
          <p style="font-size:13px; line-height:1.7; color:#e2e8f0; margin:0 0 12px;">
            To secure your reservation, full payment must be received no later than
            <strong style="color:#F3E5AB;">24 hours before check-in</strong> &mdash; by
            <strong style="color:#F3E5AB;"> ${paymentDeadline}</strong>.
          </p>
          <p style="font-size:13px; line-height:1.7; color:#cbd5e1; margin:0 0 12px;">
            Accepted payment methods: Bank Transfer (Commercial Bank of Ethiopia), Telebirr Mobile Money,
            or in-person at Reception by prior appointment. Please reference booking number
            <strong style="color:#ffffff;">${id}</strong> with your payment.
          </p>
          <p style="font-size:12px; line-height:1.6; color:#94a3b8; margin:0;">
            If payment is not received by the deadline above, we regret that we may be unable to
            guarantee your suite and the reservation may be released.
          </p>
        </div>

        <p style="font-size:13px; line-height:1.7; color:#cbd5e1; margin:0 0 4px;">
          Should you have any questions or wish to arrange payment, please contact our reservations team:
        </p>
        <p style="font-size:13px; color:#C8A24A; margin:0 0 24px;">${hotelEmail} &nbsp;|&nbsp; ${hotelPhone}</p>

        <p style="font-size:13px; color:#cbd5e1; margin:0;">We look forward to welcoming you.</p>
        <p style="font-size:13px; color:#ffffff; margin:16px 0 0; font-weight:600;">Reservations Team<br/>${hotelName}</p>
      </div>
    </div>
    <p style="text-align:center; font-size:10px; color:#475569; margin-top:20px; letter-spacing:1px;">
      This email was sent to ${guestEmail} regarding booking ${id}.
    </p>
  </div>
  `.trim()

  return { subject, text, html }
}

export async function sendBookingConfirmationEmail(booking) {
  const t = getTransporter()
  if (!t) return { sent: false, reason: 'SMTP not configured' }

  const { subject, text, html } = buildConfirmationEmail(booking)
  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER

  try {
    await t.sendMail({
      from: `"${process.env.HOTEL_NAME || 'Nile Grand Hotel'}" <${fromAddress}>`,
      to: booking.guestEmail,
      subject,
      text,
      html
    })
    return { sent: true }
  } catch (err) {
    console.error('[emailService] Failed to send confirmation email:', err.message)
    return { sent: false, reason: err.message }
  }
}
