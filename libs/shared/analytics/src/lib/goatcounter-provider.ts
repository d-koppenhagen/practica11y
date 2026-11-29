import { DOCUMENT, Injectable, InjectionToken, inject } from '@angular/core';
import { AnalyticsProvider } from './analytics-provider';

export interface GoatCounterOptions {
  /** Counting endpoint, e.g. `https://<code>.goatcounter.com/count`. */
  endpoint: string;
  /** URL of GoatCounter's `count.js`. Defaults to the official CDN. */
  scriptUrl?: string;
}

export const GOATCOUNTER_OPTIONS = new InjectionToken<GoatCounterOptions>(
  'GOATCOUNTER_OPTIONS',
);

const DEFAULT_SCRIPT_URL = 'https://gc.zgo.at/count.js';
const POLL_INTERVAL_MS = 250;
const MAX_POLLS = 20;

interface CountVars {
  path: string;
  event?: boolean;
}

type GoatCounterWindow = Window & {
  goatcounter?: Record<string, unknown> & {
    count?: (vars: CountVars) => void;
  };
};

/** {@link AnalyticsProvider} backed by GoatCounter (cookieless, open source). */
@Injectable()
export class GoatCounterProvider extends AnalyticsProvider {
  private readonly document = inject(DOCUMENT);
  private readonly options = inject(GOATCOUNTER_OPTIONS);
  private scriptRequested = false;

  trackPageView(path: string): void {
    this.send({ path });
  }

  trackEvent(name: string): void {
    this.send({ path: name, event: true });
  }

  private send(vars: CountVars): void {
    const win = this.document.defaultView as GoatCounterWindow | null;
    if (!win) return;
    this.ensureScript(win);

    const attempt = (remaining: number): void => {
      if (typeof win.goatcounter?.count === 'function') {
        win.goatcounter.count(vars);
      } else if (remaining > 0) {
        setTimeout(() => attempt(remaining - 1), POLL_INTERVAL_MS);
      }
    };
    attempt(MAX_POLLS);
  }

  private ensureScript(win: GoatCounterWindow): void {
    if (this.scriptRequested) return;
    this.scriptRequested = true;

    // Must exist before count.js loads. `no_onload` because the SPA reports
    // page views itself on every route change.
    win.goatcounter = {
      ...win.goatcounter,
      no_onload: true,
      endpoint: this.options.endpoint,
    };

    const script = this.document.createElement('script');
    script.async = true;
    script.src = this.options.scriptUrl ?? DEFAULT_SCRIPT_URL;
    this.document.head.appendChild(script);
  }
}
