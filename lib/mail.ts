const GMAIL_API =
  'https://gmail.googleapis.com/gmail/v1/users/me/messages/send';

const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const RESEND_API_URL = 'https://api.resend.com/emails';
const REQUEST_TIMEOUT_MS = 10_000;

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function adminInbox(): string {
  return (
    process.env.ADMIN_NOTIFICATION_EMAIL ||
    process.env.ADMIN_NOTIFY_EMAIL ||
    process.env.GMAIL_USER ||
    ''
  );
}

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function base64UrlEncode(value: string): string {
  return Buffer.from(value, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function createRawEmail(
  from: string,
  to: string,
  subject: string,
  html: string,
): string {
  const encodedSubject =
    `=?UTF-8?B?${Buffer.from(subject, 'utf8').toString('base64')}?=`;

  const message = [
    `From: NEXORA 3D <${from}>`,
    `To: ${to}`,
    `Subject: ${encodedSubject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    html,
  ].join('\r\n');

  return base64UrlEncode(message);
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
): Promise<Response> {
  return fetch(url, {
    ...init,
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

async function getAccessToken(): Promise<string> {
  const response = await fetchWithTimeout(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: requiredEnv('GMAIL_CLIENT_ID'),
      client_secret: requiredEnv('GMAIL_CLIENT_SECRET'),
      refresh_token: requiredEnv('GMAIL_REFRESH_TOKEN'),
      grant_type: 'refresh_token',
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (
    !response.ok ||
    typeof data.access_token !== 'string'
  ) {
    console.error('GMAIL_AUTH_FAILED', {
      statusCode: response.status,
    });

    throw new Error('Gmail authentication failed');
  }

  return data.access_token;
}

async function sendWithResend(
  to: string,
  subject: string,
  html: string,
): Promise<boolean> {
  const response = await fetchWithTimeout(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requiredEnv('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: requiredEnv('EMAIL_FROM'),
      to: [to],
      subject,
      html,
    }),
  });

  if (!response.ok) {
    console.error('EMAIL_PROVIDER_REJECTED', {
      provider: 'resend',
      statusCode: response.status,
    });

    return false;
  }

  console.info('EMAIL_PROVIDER_ACCEPTED', {
    provider: 'resend',
  });

  return true;
}

async function sendWithGmail(
  to: string,
  subject: string,
  html: string,
): Promise<boolean> {
  const from = requiredEnv('GMAIL_USER');
  const accessToken = await getAccessToken();

  const response = await fetchWithTimeout(GMAIL_API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      raw: createRawEmail(from, to, subject, html),
    }),
  });

  if (!response.ok) {
    console.error('EMAIL_PROVIDER_REJECTED', {
      provider: 'gmail',
      statusCode: response.status,
    });

    return false;
  }

  console.info('EMAIL_PROVIDER_ACCEPTED', {
    provider: 'gmail',
  });

  return true;
}

export async function sendMail(
  to: string,
  subject: string,
  html: string,
): Promise<boolean> {
  if (!to?.trim()) {
    console.warn('EMAIL_NOT_SENT', {
      reason: 'missing_recipient',
    });

    return false;
  }

  if (process.env.RESEND_API_KEY?.trim()) {
    try {
      return await sendWithResend(to, subject, html);
    } catch {
      console.error('EMAIL_SEND_FAILED', {
        provider: 'resend',
        reason: 'request_failed',
      });

      return false;
    }
  }

  const gmailConfigured = Boolean(
    process.env.GMAIL_USER &&
      process.env.GMAIL_CLIENT_ID &&
      process.env.GMAIL_CLIENT_SECRET &&
      process.env.GMAIL_REFRESH_TOKEN,
  );

  if (gmailConfigured) {
    try {
      return await sendWithGmail(to, subject, html);
    } catch {
      console.error('EMAIL_SEND_FAILED', {
        provider: 'gmail',
        reason: 'request_failed',
      });

      return false;
    }
  }

  console.warn('EMAIL_NOT_SENT', {
    reason: 'provider_not_configured',
  });

  return false;
}
