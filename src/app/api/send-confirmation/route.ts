import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, service, date, time, notes } = body;

    if (!email) {
      return NextResponse.json({ success: true, skipped: 'no email provided' });
    }

    await transporter.sendMail({
      from: `"Vithara Care Clinic" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'Your Appointment is Confirmed – Vithara Care Clinic',
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px;background:#FAF8F3;border-radius:16px;">
          <h2 style="color:#4A7A62;font-size:22px;margin-bottom:8px;">Appointment Confirmed ✓</h2>
          <p style="color:#6B6B65;margin-bottom:24px;">
            Hi <strong>${name}</strong>, your appointment has been successfully booked at Vithara Care Clinic.
          </p>
          <div style="background:#fff;border:1px solid #E0D8CE;border-radius:12px;padding:20px;margin-bottom:24px;">
            <table style="width:100%;font-size:14px;border-collapse:collapse;">
              <tr>
                <td style="color:#6B6B65;padding:7px 0;width:40%">Service</td>
                <td style="font-weight:600;color:#2C3030">${service}</td>
              </tr>
              <tr>
                <td style="color:#6B6B65;padding:7px 0">Date</td>
                <td style="font-weight:600;color:#2C3030">${date}</td>
              </tr>
              <tr>
                <td style="color:#6B6B65;padding:7px 0">Time</td>
                <td style="font-weight:600;color:#2C3030">${time}</td>
              </tr>
              <tr>
                <td style="color:#6B6B65;padding:7px 0">Phone</td>
                <td style="font-weight:600;color:#2C3030">${phone}</td>
              </tr>
              ${notes ? `
              <tr>
                <td style="color:#6B6B65;padding:7px 0;vertical-align:top">Notes</td>
                <td style="color:#2C3030">${notes}</td>
              </tr>` : ''}
            </table>
          </div>
          <p style="font-size:13px;color:#6B6B65;line-height:1.6;">
            Please arrive <strong>10 minutes before</strong> your scheduled slot.
            To reschedule or cancel, call us at <strong>+91 98849 35516</strong>.
          </p>
          <p style="font-size:13px;color:#6B6B65;margin-top:16px;">
            Warm regards,<br/>
            <strong style="color:#4A7A62">Vithara Care Clinic</strong><br/>
            <span style="color:#9CA3AF;font-size:12px;">Compassionate Care for Every Generation</span>
          </p>
        </div>
      `,
    });

    console.log('Email sent successfully to:', email);
    return NextResponse.json({ success: true });

  } catch (err: unknown) {
    console.error('Email error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to send email' },
      { status: 500 }
    );
  }
}