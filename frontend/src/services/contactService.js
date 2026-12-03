import { AGENCY_INFO } from '../data/agencyData';

const REQUEST_TIMEOUT_MS = 8500;

/**
 * Builds pre-filled Email (mailto + Gmail Web), WhatsApp, and Plain-Text brief links
 * containing every field the visitor entered in the contact form.
 */
export function buildContactLinks(formData = {}) {
  const service = (formData.service || 'AI & Automation Inquiry').trim();
  const fullName = (formData.fullName || '').trim();
  const email = (formData.email || '').trim();
  const details = (formData.details || '').trim();

  const subject = `Project Brief: ${service}${fullName ? ` — ${fullName}` : ''}`;

  const bodyLines = [
    `Hello ${AGENCY_INFO.shortName} Team,`,
    '',
    'I would like to discuss a new project. Here are my details:',
    '',
    `Focus Area: ${service}`,
    `Full Name: ${fullName || 'N/A'}`,
    `Work Email: ${email || 'N/A'}`,
    '',
    'Project Scope & Goals:',
    details || 'N/A',
    '',
    'Best regards,',
    fullName || 'Client',
  ];

  const plainTextBrief = bodyLines.join('\n');

  const mailtoUrl = `mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\r\n'))}`;

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    AGENCY_INFO.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    plainTextBrief
  )}`;

  const whatsappText = [
    `Hello ${AGENCY_INFO.shortName}! I submitted a project brief on your website:`,
    `• Focus Area: ${service}`,
    fullName ? `• Name: ${fullName}` : null,
    email ? `• Email: ${email}` : null,
    details ? `• Project Details: ${details}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappBriefUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return {
    subject,
    plainTextBrief,
    mailtoUrl,
    gmailComposeUrl,
    whatsappBriefUrl,
  };
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Attempts real server/service submission (zero hardcoded local dev endpoints,
 * zero silent error swallowing).
 *
 * Supported zero-code / serverless channels via Vite env vars:
 *  - VITE_WEB3FORMS_KEY         -> https://api.web3forms.com/submit
 *  - VITE_FORMSPREE_ENDPOINT    -> https://formspree.io/f/xxxxxxxx
 *  - VITE_CONTACT_WEBHOOK_URL   -> n8n / Make / Google Sheet / GoHighLevel webhook
 *  - VITE_CONTACT_API_URL       -> custom Express/API endpoint
 *  - Same-origin /api/contact   -> Vercel Serverless Function (frontend/api/contact.js)
 */
export async function submitContactLead(formData) {
  const payload = {
    fullName: (formData.fullName || '').trim(),
    email: (formData.email || '').trim(),
    service: (formData.service || 'AI Agents & Workflow Automation').trim(),
    details: (formData.details || '').trim(),
    source: typeof window !== 'undefined' ? window.location.href : 'website',
    submittedAt: new Date().toISOString(),
    botcheck: '',
  };

  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();
  const formspreeEndpoint = (
    import.meta.env.VITE_FORMSPREE_ENDPOINT || ''
  ).trim();
  const webhookUrl = (import.meta.env.VITE_CONTACT_WEBHOOK_URL || '').trim();
  const customApiUrl = (import.meta.env.VITE_CONTACT_API_URL || '').trim();

  const deliveredChannels = [];
  const errors = [];

  // 1. Direct client-configured channels (Web3Forms / Formspree / CRM Webhook)
  const directTasks = [];

  if (web3FormsKey) {
    directTasks.push(
      fetchWithTimeout('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Project Brief: ${payload.service} — ${payload.fullName}`,
          from_name: 'Grit Digital Website',
          replyto: payload.email,
          name: payload.fullName,
          email: payload.email,
          service: payload.service,
          message: payload.details,
          botcheck: '',
        }),
      })
        .then(async (res) => {
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.success) {
            throw new Error(data.message || `Web3Forms HTTP ${res.status}`);
          }
          deliveredChannels.push('web3forms');
        })
        .catch((err) => {
          errors.push(`Web3Forms: ${err.message}`);
        })
    );
  }

  if (formspreeEndpoint) {
    directTasks.push(
      fetchWithTimeout(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Project Brief: ${payload.service} — ${payload.fullName}`,
          name: payload.fullName,
          email: payload.email,
          service: payload.service,
          details: payload.details,
          submittedAt: payload.submittedAt,
        }),
      })
        .then((res) => {
          if (!res.ok) throw new Error(`Formspree HTTP ${res.status}`);
          deliveredChannels.push('formspree');
        })
        .catch((err) => {
          errors.push(`Formspree: ${err.message}`);
        })
    );
  }

  if (webhookUrl) {
    directTasks.push(
      fetchWithTimeout(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((res) => {
          if (!res.ok) throw new Error(`Webhook HTTP ${res.status}`);
          deliveredChannels.push('webhook');
        })
        .catch((err) => {
          errors.push(`Webhook: ${err.message}`);
        })
    );
  }

  if (directTasks.length > 0) {
    await Promise.all(directTasks);
    if (deliveredChannels.length > 0) {
      return {
        status: 'delivered',
        channels: deliveredChannels,
        message: 'Your project brief has been received by Grit Digital.',
      };
    }
    return {
      status: 'email_handoff',
      reason: 'delivery_failed',
      errorMessage: errors.join(' | '),
    };
  }

  // 2. Custom API URL or Same-Origin Vercel Serverless Function (/api/contact)
  const apiEndpoint = customApiUrl || (import.meta.env.PROD ? '/api/contact' : '');

  if (apiEndpoint) {
    try {
      const res = await fetchWithTimeout(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await res.json().catch(() => ({}))
        : {};

      if (res.ok && (data.ok === true || data.success === true)) {
        return {
          status: 'delivered',
          channels: data.delivered || ['api'],
          message:
            data.message || 'Your project brief has been received by Grit Digital.',
        };
      }

      if (res.status === 503 && data.code === 'NO_BACKEND_CONFIGURED') {
        return {
          status: 'email_handoff',
          reason: 'not_configured',
        };
      }

      return {
        status: 'email_handoff',
        reason: res.status === 404 ? 'not_configured' : 'delivery_failed',
        errorMessage:
          data.message || `Server responded with HTTP ${res.status}`,
      };
    } catch (err) {
      return {
        status: 'email_handoff',
        reason: 'network_error',
        errorMessage: err?.message || 'Unable to reach contact API',
      };
    }
  }

  // 3. No live backend configured yet -> honest email handoff (never silently dropped)
  return {
    status: 'email_handoff',
    reason: 'not_configured',
  };
}
