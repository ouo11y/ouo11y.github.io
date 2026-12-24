// What works today, shown on the homepage. Change a row in the same week the product changes,
// and move `checked`. Sources: docs/compatibility.md, the SDK READMEs and the releases of
// ouo11y/ouo11y. "works" means released and usable from public packages or images.
export type State = 'works' | 'partly' | 'building';

export const checked = '24 December 2026';

export const states: Record<State, string> = {
  works: 'Works today',
  partly: 'Partly there',
  building: 'Being built',
};

export const status: { name: string; state: State; note: string }[] = [
  { name: 'Browser SDK', state: 'works', note: 'Sessions, errors, Web Vitals, clicks, traced requests and masked replay.' },
  { name: 'React Native SDK', state: 'works', note: 'iOS and Android: sessions, errors, crashes, traced requests and masked replay.' },
  { name: 'Collector and replay store', state: 'works', note: 'Public images. One Compose file starts them with Grafana, Loki, Tempo and Mimir.' },
  { name: 'Sentry bridge', state: 'partly', note: 'Tested with Sentry’s React Native SDK 8.30 to 8.32 on iOS. Not yet with Android or browser SDKs.' },
  { name: 'Native iOS SDK', state: 'partly', note: 'The code is public. The Swift package is not, and its replays do not reach the current store.' },
  { name: 'Screens', state: 'partly', note: 'Grafana Explore reads everything except replay. For replay and session pages, you build on our libraries.' },
  { name: 'Kubernetes chart', state: 'partly', note: 'Written and in the repository. The new version is not released yet.' },
  { name: 'PostHog bridge', state: 'building', note: 'The code is written and in review.' },
  { name: 'Datadog bridge', state: 'building', note: 'In progress, not released.' },
  { name: 'Kotlin and Flutter SDKs', state: 'building', note: 'In progress, not released.' },
  { name: 'ouo11y Cloud', state: 'building', note: 'Not open yet. You can ask for preview access.' },
];
