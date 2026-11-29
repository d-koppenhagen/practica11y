import { Injectable } from '@angular/core';

/**
 * Contract every analytics backend must implement.
 *
 * To switch the analytics vendor, implement this class and swap the
 * provider feature passed to `provideAnalytics()` in the app config.
 * Implementations must be cookieless and must not send personal data.
 */
@Injectable({
  providedIn: 'root',
  useFactory: () => new NoopAnalyticsProvider(),
})
export abstract class AnalyticsProvider {
  /** Records a page view for a route path (no query string or fragment). */
  abstract trackPageView(path: string): void;

  /** Records a named event, e.g. `challenge-completed/color-contrast`. */
  abstract trackEvent(name: string): void;
}

/** Default backend used when none is configured (and in unit tests). */
export class NoopAnalyticsProvider extends AnalyticsProvider {
  trackPageView(): void {
    // intentionally empty
  }

  trackEvent(): void {
    // intentionally empty
  }
}
