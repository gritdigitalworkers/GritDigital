/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Delivers contact leads reliably to all configured channels in parallel:
 *  - Email via Resend (RESEND_API_KEY + CONTACT_TO_EMAIL)
 *  - Email via Web3Forms (WEB3FORMS_ACCESS_KEY)
 *  - Email via Formspree (FORMSPREE_ENDPOINT)
 *  - Google Sheets / CRM / n8n / Make / GoHighLevel (CRM_WEBHOOK_URL)
 *  - WhatsApp / Slack Lead Alert Webhook (WHATSAPP_WEBHOOK_URL / SLACK_WEBHOOK_URL)
 *
 * Never fails silently: returns HTTP 503 with configured:false if no channel
 * env vars are set yet, or HTTP 502 if all configured channels fail.
 */

const DEFAULT_TO_EMAIL = 'hello@gritdigitalagancy.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendViaResend(lead) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;

  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Grit Digital Leads <onboarding@resend.dev>';

  const subject = `New Project Brief: ${lead.service} — ${lead.fullName}`;
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;color:#0B1F33;">
      <div style="background:#0B1F33;color:#FFFFFF;padding:20px 24px;border-radius:12px 12px 0 0;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F97316;font-weight:700;">
          GRIT DIGITAL · NEW WEBSITE LEAD
        </p>
        <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(lead.service)}</h2>
      </div>
      <div style="border:1px solid #E2E8F0;border-top:none;padding:24px;border-radius:0 0 12px 12px;background:#FFFFFF;">
        <p style="margin:0 0 10px;"><strong>Full Name:</strong> ${escapeHtml(lead.fullName)}</p>
        <p style="margin:0 0 10px;"><strong>Work Email:</strong> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></p>
        <p style="margin:0 0 10px;"><strong>Focus Area:</strong> ${escapeHtml(lead.service)}</p>
        <p style="margin:0 0 10px;"><strong>Submitted At:</strong> ${escapeHtml(lead.submittedAt)}</p>
        <hr style="border:none;border-top:1px solid #E2E8F0;margin:16px 0;" />
        <p style="margin:0 0 6px;"><strong>Project Scope &amp; Goals:</strong></p>
        <p style="margin:0;white-space:pre-line;line-height:1.6;color:#173B57;">${escapeHtml(lead.details)}</p>
      </div>
    </div>
  `;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: lead.email,
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => response.statusText);
    throw new Error(`Resend HTTP ${response.status}: ${errText}`);
  }
  return 'resend_email';
}

async function sendViaWeb3Forms(lead) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return null;

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Project Brief: ${lead.service} — ${lead.fullName}`,
      from_name: 'Grit Digital Website',
      replyto: lead.email,
      name: lead.fullName,
      email: lead.email,
      service: lead.service,
      message: lead.details,
      source: lead.source,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    throw new Error(data.message || `Web3Forms HTTP ${response.status}`);
  }
  return 'web3forms_email';
}

async function sendViaFormspree(lead) {
  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) return null;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: `Project Brief: ${lead.service} — ${lead.fullName}`,
      name: lead.fullName,
      email: lead.email,
      service: lead.service,
      details: lead.details,
      submittedAt: lead.submittedAt,
    }),
  });

  if (!response.ok) {
    throw new Error(`Formspree HTTP ${response.status}`);
  }
  return 'formspree_email';
}

async function sendViaWebhook(envVar, channelName, payload) {
  const url = process.env[envVar];
  if (!url) return null;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`${channelName} HTTP ${response.status}`);
  }
  return channelName;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      ok: false,
      message: 'Method not allowed. Use POST.',
    });
  }

  const body =
    typeof req.body === 'string'
      ? JSON.parse(req.body || '{}')
      : req.body || {};

  // Silent honeypot drop for automated spam bots
  if (body.botcheck) {
    return res.status(200).json({ ok: true, id: `lead_${Date.now()}` });
  }

  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim();
  const service = String(body.service || 'AI Solutions Inquiry').trim();
  const details = String(body.details || '').trim();
  const source = String(body.source || 'gritdigital-website').trim();

  if (fullName.length < 2 || !EMAIL_REGEX.test(email) || details.length < 5) {
    return res.status(400).json({
      ok: false,
      message: 'Please provide a valid full name, work email, and project brief.',
    });
  }

  const lead = {
    id: `lead_${Date.now()}`,
    fullName,
    email,
    service,
    details,
    source,
    submittedAt: new Date().toISOString(),
  };

  const hasAnyChannel = Boolean(
    process.env.RESEND_API_KEY ||
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.FORMSPREE_ENDPOINT ||
      process.env.CRM_WEBHOOK_URL ||
      process.env.WHATSAPP_WEBHOOK_URL ||
      process.env.SLACK_WEBHOOK_URL
  );

  if (!hasAnyChannel) {
    return res.status(503).json({
      ok: false,
      configured: false,
      code: 'NO_BACKEND_CONFIGURED',
      message:
        'Contact API is deployed, but no delivery channel env var is configured yet.',
    });
  }

  const tasks = [
    sendViaResend(lead),
    sendViaWeb3Forms(lead),
    sendViaFormspree(lead),
    sendViaWebhook('CRM_WEBHOOK_URL', 'crm_webhook', lead),
    sendViaWebhook('WHATSAPP_WEBHOOK_URL', 'whatsapp_webhook', {
      ...lead,
      text: `New Grit Digital Lead\nService: ${lead.service}\nName: ${lead.fullName}\nEmail: ${lead.email}\nDetails: ${lead.details}`,
    }),
    sendViaWebhook('SLACK_WEBHOOK_URL', 'slack_webhook', {
      text: `*New Grit Digital Lead*\n• *Service:* ${lead.service}\n• *Name:* ${lead.fullName}\n• *Email:* ${lead.email}\n• *Details:* ${lead.details}`,
    }),
  ];

  const results = await Promise.allSettled(tasks);
  const delivered = [];
  const errors = [];

  for (const result of results) {
    if (result.status === 'fulfilled' && result.value) {
      delivered.push(result.value);
    } else if (result.status === 'rejected') {
      errors.push(result.reason?.message || 'Unknown channel error');
    }
  }

  if (delivered.length === 0) {
    console.error('[api/contact] All configured delivery channels failed:', errors);
    return res.status(502).json({
      ok: false,
      configured: true,
      code: 'DELIVERY_FAILED',
      message: 'We could not deliver your inquiry to our server right now.',
      errors,
    });
  }

  return res.status(200).json({
    ok: true,
    id: lead.id,
    delivered,
    message: 'Your project brief has been received by the Grit Digital team.',
  });
}
