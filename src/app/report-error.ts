import { ErrorHandler, Injectable } from '@angular/core';

const ALERT_HOSTS = new Set(['aptadaksha.com', 'www.aptadaksha.com']);

export function reportError(kind: 'startup' | 'runtime', error: unknown): void {
  if (!ALERT_HOSTS.has(location.hostname)) {
    return;
  }

  const raw = error instanceof Error ? error.message : '';
  const message = (raw || 'The page failed to open.').slice(0, 500);
  const path = `${location.pathname}${location.search}`.slice(0, 200);
  const storageKey = `aptadaksha-alert:${kind}:${path}:${message}`;

  try {
    if (sessionStorage.getItem(storageKey)) {
      return;
    }
    sessionStorage.setItem(storageKey, '1');
  } catch {
    // The server still collapses the same report for an hour.
  }

  const body = JSON.stringify({ kind, message, path });
  const sent = navigator.sendBeacon('/api/report', new Blob([body], { type: 'application/json' }));
  if (!sent) {
    void fetch('/api/report', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => undefined);
  }
}

@Injectable()
export class AlertErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    console.error(error);
    reportError('runtime', error);
  }
}
