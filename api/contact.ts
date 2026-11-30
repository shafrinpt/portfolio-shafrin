import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';

const contactRequestSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Please provide a valid email address').max(180),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(160),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
  website: z.string().optional(), // Honeypot spam trap
});

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : (forwarded?.split(',')[0]?.trim() ?? 'unknown');

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute before sending another message.',
    });
  }

  const parsed = contactRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message ?? 'Invalid contact form submission.',
    });
  }

  const { name, email, subject, message, website } = parsed.data;

  // Silently accept honeypot triggers without forwarding spam
  if (website && website.trim().length > 0) {
    return res.status(200).json({ message: 'Thank you! Your message has been received.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'fathimaptsh@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  try {
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text();
        console.error('Resend API error:', resendRes.status, errBody);
        return res.status(502).json({
          error:
            'Email delivery service is temporarily unavailable. Please reach out via fathimaptsh@gmail.com.',
        });
      }

      return res.status(200).json({
        message: 'Thank you! Your message has been delivered successfully.',
      });
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!hookRes.ok) {
        return res.status(502).json({
          error:
            'Contact relay service returned an error. Please email fathimaptsh@gmail.com directly.',
        });
      }

      return res.status(200).json({
        message: 'Thank you! Your message has been sent successfully.',
      });
    }

    return res.status(503).json({
      error:
        'Contact form delivery is not configured yet in this environment. Please email fathimaptsh@gmail.com directly.',
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    return res.status(500).json({
      error: 'Unexpected server error while sending message. Please email fathimaptsh@gmail.com.',
    });
  }
}
