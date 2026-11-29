import { DOCUMENT, Injectable, InjectionToken, inject } from '@angular/core';
import { AnalyticsProvider } from './analytics-provider';

export interface AnalyticsOptions {
  /** Only this hostname is tracked, never localhost or preview hosts. */
  trackedHostname: string;
}

/** Defaults to a hostname that never matches, i.e. tracking disabled. */
export const ANALYTICS_OPTIONS = new InjectionToken<AnalyticsOptions>(
  'ANALYTICS_OPTIONS',
  { providedIn: 'root', factory: () => ({ trackedHostname: '' }) },
);

type PrivacyAwareNavigator = Navigator & { globalPrivacyControl?: boolean };

/**
 * Vendor-neutral analytics facade used by the application.
 *
 * It decides whether tracking is allowed (production host only, and not
 * when the browser sends Do Not Track or Global Privacy Control) and then
 * delegates to the configured {@link AnalyticsProvider}.
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly document = inject(DOCUMENT);
  private readonly options = inject(ANALYTICS_OPTIONS);
  private readonly provider = inject(AnalyticsProvider);

  /** Whether tracking is allowed in the current environment. */
  isEnabled(): boolean {
    const win = this.document.defaultView;
    if (!win) return false;
    if (win.location.hostname !== this.options.trackedHostname) return false;
    const nav = win.navigator as PrivacyAwareNavigator;
    return nav.doNotTrack !== '1' && nav.globalPrivacyControl !== true;
  }

  trackPageView(url: string): void {
    if (!this.isEnabled()) return;
    const path = url.split(/[?#]/)[0];
    this.provider.trackPageView(path === '' ? '/' : path);
  }

  trackEvent(name: string): void {
    if (!this.isEnabled()) return;
    this.provider.trackEvent(name);
  }
}
