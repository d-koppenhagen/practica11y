import {
  EnvironmentProviders,
  Provider,
  makeEnvironmentProviders,
} from '@angular/core';
import { ANALYTICS_OPTIONS, AnalyticsOptions } from './analytics';
import { AnalyticsProvider } from './analytics-provider';
import {
  GOATCOUNTER_OPTIONS,
  GoatCounterOptions,
  GoatCounterProvider,
} from './goatcounter-provider';

/**
 * Registers analytics with a single vendor backend.
 *
 * @example
 * provideAnalytics(
 *   { trackedHostname: 'practica11y.dev' },
 *   withGoatCounter({ endpoint: 'https://example.goatcounter.com/count' }),
 * )
 */
export function provideAnalytics(
  options: AnalyticsOptions,
  backend: Provider[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ANALYTICS_OPTIONS, useValue: options },
    ...backend,
  ]);
}

/** Backend feature: GoatCounter. Replace with another `with*` to switch. */
export function withGoatCounter(options: GoatCounterOptions): Provider[] {
  return [
    { provide: GOATCOUNTER_OPTIONS, useValue: options },
    { provide: AnalyticsProvider, useClass: GoatCounterProvider },
  ];
}
