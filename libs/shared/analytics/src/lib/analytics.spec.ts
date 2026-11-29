import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Analytics } from './analytics';
import { AnalyticsProvider } from './analytics-provider';
import { provideAnalytics } from './provide-analytics';

function setup(options: {
  hostname: string;
  doNotTrack?: string | null;
  globalPrivacyControl?: boolean;
}) {
  const provider = { trackPageView: vi.fn(), trackEvent: vi.fn() };
  const fakeDocument = {
    defaultView: {
      location: { hostname: options.hostname },
      navigator: {
        doNotTrack: options.doNotTrack ?? null,
        globalPrivacyControl: options.globalPrivacyControl,
      },
    },
  };

  TestBed.configureTestingModule({
    providers: [
      { provide: DOCUMENT, useValue: fakeDocument },
      provideAnalytics({ trackedHostname: 'practica11y.dev' }, [
        { provide: AnalyticsProvider, useValue: provider },
      ]),
    ],
  });

  return { analytics: TestBed.inject(Analytics), provider };
}

describe('Analytics', () => {
  it('forwards page views on the tracked hostname without query or fragment', () => {
    const { analytics, provider } = setup({ hostname: 'practica11y.dev' });

    analytics.trackPageView('/challenges/foo?x=1#top');

    expect(provider.trackPageView).toHaveBeenCalledWith('/challenges/foo');
  });

  it('forwards events on the tracked hostname', () => {
    const { analytics, provider } = setup({ hostname: 'practica11y.dev' });

    analytics.trackEvent('challenge-completed/foo');

    expect(provider.trackEvent).toHaveBeenCalledWith('challenge-completed/foo');
  });

  it('does not track on other hostnames', () => {
    const { analytics, provider } = setup({ hostname: 'localhost' });

    analytics.trackPageView('/');
    analytics.trackEvent('x');

    expect(provider.trackPageView).not.toHaveBeenCalled();
    expect(provider.trackEvent).not.toHaveBeenCalled();
  });

  it('does not track when Do Not Track is set', () => {
    const { analytics, provider } = setup({
      hostname: 'practica11y.dev',
      doNotTrack: '1',
    });

    analytics.trackPageView('/');

    expect(provider.trackPageView).not.toHaveBeenCalled();
  });

  it('does not track when Global Privacy Control is set', () => {
    const { analytics, provider } = setup({
      hostname: 'practica11y.dev',
      globalPrivacyControl: true,
    });

    analytics.trackEvent('x');

    expect(provider.trackEvent).not.toHaveBeenCalled();
  });
});
