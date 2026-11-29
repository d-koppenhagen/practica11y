# Shared Analytics

## Purpose

Vendor-neutral, cookieless analytics. The app only talks to the `Analytics` facade. The vendor is chosen in one place (`app.config.ts`).

## Public API

| Export              | Description                                                     |
| ------------------- | --------------------------------------------------------------- |
| `Analytics`         | Facade: `trackPageView(url)`, `trackEvent(name)`, `isEnabled()` |
| `AnalyticsProvider` | Abstract contract a vendor backend implements                   |
| `provideAnalytics`  | Registers options and a backend                                 |
| `withGoatCounter`   | Backend feature for GoatCounter                                 |

## Switching vendor

1. Implement `AnalyticsProvider` (e.g. `PlausibleProvider`).
2. Add a `withPlausible()` feature returning `[{ provide: AnalyticsProvider, useClass: PlausibleProvider }]`.
3. Replace `withGoatCounter(...)` in `app.config.ts`.
4. Update `docs/` and the privacy page.

## Events

| Event                       | Trigger                             |
| --------------------------- | ----------------------------------- |
| `challenge-completed/<id>`  | Challenge solved for the first time |
| `solution-checked/<id>`     | "Check solution" pressed            |
| `solution-revealed/<id>`    | Solution revealed                   |
| `reset-to-starter/<id>`     | Editor reset to starter code        |
| `level-up/<level>`          | Level reached                       |
| `achievement-unlocked/<id>` | Achievement unlocked                |
| `theme-toggled/<theme>`     | Theme switched                      |
| `github-sign-in-started`    | GitHub sign-in started              |
| `github-sign-out`           | GitHub sign-out                     |

Events never carry personal data, only the name and a challenge, level or theme identifier.

## Privacy

Tracking runs only on the production hostname and is skipped when the browser sends Do Not Track or Global Privacy Control. No cookies, no user IDs, no progress data.
