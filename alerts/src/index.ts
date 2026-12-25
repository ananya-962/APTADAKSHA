interface Env {
  EMAIL: {
    send(message: {
      to: string;
      from: { email: string; name: string };
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
}

const RECIPIENTS = ['aptadaksha@gmail.com', 'ananya9peruru@gmail.com'];
const SENDER = { email: 'alerts@aptadaksha.com', name: 'APTADAKSHA' };
const REPLY_TO = 'aptadaksha@gmail.com';
const ALLOWED_ORIGINS = new Set(['https://aptadaksha.com', 'https://www.aptadaksha.com']);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') {
      return new Response(null, { status: 405 });
    }

    const origin = request.headers.get('Origin');
    if (!origin || !ALLOWED_ORIGINS.has(origin)) {
      return new Response(null, { status: 403 });
    }

    const text = await request.text();
    if (text.length > 2000) {
      return new Response(null, { status: 413 });
    }

    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return new Response(null, { status: 400 });
    }

    const report = readReport(body);
    if (!report) {
      return new Response(null, { status: 400 });
    }

    if (await alreadySent(report)) {
      return new Response(null, { status: 204 });
    }

    const message = {
      from: SENDER,
      replyTo: REPLY_TO,
      subject: `APTADAKSHA site error — ${report.kind}`,
      text: [
        `Kind: ${report.kind}`,
        `Page: ${report.path}`,
        `When: ${new Date().toISOString()}`,
        '',
        report.message,
      ].join('\n'),
    };
    const results = await Promise.all(
      RECIPIENTS.map(async (to) => {
        try {
          await env.EMAIL.send({ ...message, to });
          return true;
        } catch (error) {
          console.error(to, error);
          return false;
        }
      }),
    );
    if (results.every((sent) => !sent)) {
      return new Response(null, { status: 204 });
    }

    await remember(report);
    return new Response(null, { status: 204 });
  },
};

function readReport(body: unknown): { kind: string; path: string; message: string } | null {
  if (!body || typeof body !== 'object') {
    return null;
  }
  const record = body as Record<string, unknown>;
  const kind = record['kind'];
  const path = record['path'];
  const message = record['message'];
  if (kind !== 'startup' && kind !== 'runtime') {
    return null;
  }
  if (typeof path !== 'string' || !path.startsWith('/') || path.length > 200) {
    return null;
  }
  if (typeof message !== 'string' || message.trim() === '' || message.length > 500) {
    return null;
  }
  return { kind, path, message };
}

async function alreadySent(report: { kind: string; path: string; message: string }): Promise<boolean> {
  return (await caches.default.match(await dedupeKey(report))) !== undefined;
}

async function remember(report: { kind: string; path: string; message: string }): Promise<void> {
  await caches.default.put(
    await dedupeKey(report),
    new Response(null, { headers: { 'Cache-Control': 'max-age=3600' } }),
  );
}

async function dedupeKey(report: { kind: string; path: string; message: string }): Promise<Request> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${report.kind}|${report.path}|${report.message}`),
  );
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  return new Request(`https://aptadaksha.com/api/report-dedupe/${hex}`);
}
