// Every released version of every ouo11y package, in one place. The announcements landing
// (current versions, release timeline) and the version tables inside announcements read this
// file. AUTHORING.md, "Announcements", says how to add a release.
//
// Sources: `gh release view <tag> -R ouo11y/ouo11y` (time, digest, notes), `npm view
// @ouo11y/<pkg> time --json` (npm publish time), docs/compatibility.md (`needs`).
// Times are UTC, from the GitHub release or the npm publish, whichever is later.

export type PackageId = 'collector' | 'rum-api' | 'grafana' | 'plugin' | 'chart' | 'muninn' | 'browser' | 'react-native' | 'kit';
export type Channel = 'npm' | 'ghcr' | 'inside-grafana' | 'on-request';

export interface Package {
  id: PackageId;
  name: string;          // as written in prose
  short: string;         // lane label in the timeline
  what: string;
  channel: Channel;
  docs: string;          // a page on this site
  removed?: string;      // the day it was withdrawn: kept in the timeline, left out of the current versions
  get: (version: string) => string;   // the copy-paste command or the place it ships
}

export const packages: Package[] = [
  {
    id: 'collector', name: 'collector', short: 'collector',
    what: 'The OpenTelemetry Collector distribution at the edge: OTLP, replay and Sentry receivers.',
    channel: 'ghcr', docs: '/docs/operate/collector/',
    get: (v) => `docker pull ghcr.io/ouo11y/collector:${v}`,
  },
  {
    id: 'rum-api', name: 'rum-api', short: 'rum-api',
    what: 'Stores replays, serves sessions, funnels and stacks to Grafana.',
    channel: 'ghcr', docs: '/docs/operate/rum-api/',
    get: (v) => `docker pull ghcr.io/ouo11y/rum-api:${v}`,
    removed: '2026-12-04',
  },
  {
    id: 'grafana', name: 'grafana image', short: 'grafana',
    what: 'Grafana with the ouo11y RUM app inside.',
    channel: 'ghcr', docs: '/docs/operate/compose/',
    get: (v) => `docker pull ghcr.io/ouo11y/grafana:${v}`,
    removed: '2026-12-04',
  },
  {
    id: 'plugin', name: 'ouo11y RUM app', short: 'Grafana app',
    what: 'The Grafana app plugin `ouo11y-rum-app`: sessions, replay, funnels.',
    channel: 'inside-grafana', docs: '/docs/concepts/sessions/',
    get: (v) => `inside ghcr.io/ouo11y/grafana:${grafanaWithPlugin(v) ?? '…'}`,
    removed: '2026-12-04',
  },
  {
    id: 'chart', name: 'Helm chart ouo', short: 'Helm chart',
    what: 'Installs the collector, rum-api and Grafana on Kubernetes, with bundled or your own Loki, Tempo and Mimir.',
    channel: 'on-request', docs: '/docs/operate/helm/',
    get: () => 'no longer available',
    removed: '2026-12-04',
  },
  {
    id: 'muninn', name: 'muninn', short: 'muninn',
    what: 'The replay store: takes replay chunks as OTLP log records from a Collector and keeps them on S3-compatible storage or a directory.',
    channel: 'ghcr', docs: '/announcements/2026-11-15-spec-sdks-muninn-kit/',
    get: (v) => `docker pull ghcr.io/ouo11y/muninn:${v}`,
  },
  {
    id: 'browser', name: '@ouo11y/browser', short: 'browser',
    what: 'The web SDK: sessions, errors, traces, Web Vitals, rrweb replay.',
    channel: 'npm', docs: '/docs/instrument/ouo-sdk/',
    get: (v) => `npm install @ouo11y/browser@${v}`,
  },
  {
    id: 'react-native', name: '@ouo11y/react-native', short: 'react-native',
    what: 'The React Native and Expo SDK, with native replay on iOS.',
    channel: 'npm', docs: '/docs/instrument/react-native/',
    get: (v) => `npm install @ouo11y/react-native@${v}`,
  },
  {
    id: 'kit', name: '@ouo11y/kit', short: 'kit',
    what: 'A React replay player for your own frontend: plays a Muninn manifest with chunks you fetch, and seeks from your own page.',
    channel: 'npm', docs: '/announcements/2026-12-04-kit-0-3-replay-player/',
    get: (v) => `npm install @ouo11y/kit@${v}`,
  },
];

export const channels: Record<Channel, { label: string; note: string }> = {
  npm: { label: 'npm, public', note: 'Apache-2.0 on npmjs.org.' },
  ghcr: { label: 'GHCR, public', note: 'Public on ghcr.io since 31 October 2026: no account, no login.' },
  'inside-grafana': { label: 'inside the grafana image', note: 'Ships baked into the grafana image; not published on its own.' },
  'on-request': { label: 'on request', note: 'Its registry package needs a login, so it is not public: email hello@ouo11y.com and we send it.' },
};

export interface Release {
  pkg: PackageId;
  version: string;
  at: string;            // ISO time, UTC
  train: TrainId;
  tagged: boolean;       // false: a version that shipped only inside another package
  image?: string;        // full image reference, for container images
  digest?: string;
  plugin?: string;       // grafana image: the app version inside
  needs?: string;        // from docs/compatibility.md, for this release line
  note: string;          // one line, what a user gets
}

export type TrainId = 'first-tags' | 'ouo11y-images' | 'sdks-npm' | 'data-lifecycle' | 'funnels' | 'replay-tiles' | 'spec-sdks' | 'sentry-mirrors' | 'sentry-replays-muninn' | 'kit-player';

export interface Train { id: TrainId; title: string; announcement: string; }

// `announcement` is the id (file name) of the post in src/content/announcements/.
export const trains: Train[] = [
  { id: 'first-tags', title: 'First tagged images', announcement: '2026-10-16-first-tagged-releases' },
  { id: 'ouo11y-images', title: 'Images under ghcr.io/ouo11y', announcement: '2026-10-22-images-under-ouo11y' },
  { id: 'sdks-npm', title: 'SDKs on npm', announcement: '2026-10-23-sdks-on-npm' },
  { id: 'data-lifecycle', title: 'Data lifecycle, session page, Sentry parity', announcement: '2026-10-24-data-lifecycle-and-session-page' },
  { id: 'funnels', title: 'Funnels, readable stacks, browser 0.3', announcement: '2026-10-26-funnels-stacks-browser-0-3' },
  { id: 'replay-tiles', title: 'Replay tiles, native crash symbols, React Native 0.3', announcement: '2026-11-01-replay-tiles-react-native-0-3' },
  { id: 'spec-sdks', title: 'SDKs on the client spec, Muninn, the replay kit', announcement: '2026-11-15-spec-sdks-muninn-kit' },
  { id: 'sentry-mirrors', title: 'Collector 0.6: Sentry mirrors and passthrough', announcement: '2026-11-20-collector-0-6-sentry-mirrors' },
  { id: 'sentry-replays-muninn', title: 'Sentry replays into Muninn, video in the kit', announcement: '2026-11-25-sentry-replays-muninn-kit-video' },
  { id: 'kit-player', title: 'Replay kit 0.3: a seekable player', announcement: '2026-12-04-kit-0-3-replay-player' },
];

export const releases: Release[] = [
  // 16 October: the first tagged versions, under the pre-rename image path.
  { pkg: 'collector', version: '0.2.0', at: '2026-10-16T22:54:59Z', train: 'first-tags', tagged: true,
    image: 'ghcr.io/ziadmansourm/ouo/collector:0.2.0', digest: 'sha256:3a3dae7f8bf03b325fcdab5badaec9e0ab43ca1f0cdbba869114b480fc1f962e',
    needs: 'rum-api ≥ 0.2.0', note: 'First image: replay and Sentry receivers, rate limiting, Collector components 0.160.0.' },
  { pkg: 'rum-api', version: '0.2.0', at: '2026-10-16T22:55:02Z', train: 'first-tags', tagged: true,
    image: 'ghcr.io/ziadmansourm/ouo/rum-api:0.2.0', digest: 'sha256:d60c9d22dda180b82598aa4a19be75a497e7e38b757ae5ad844d487501ed2025',
    note: 'First image.' },
  { pkg: 'plugin', version: '0.6.0', at: '2026-10-16T22:59:35Z', train: 'first-tags', tagged: false,
    note: 'Taps in Sentry video replays, an activity list beside the players. Shipped inside grafana 0.2.0 as ouo-rum-app.' },
  { pkg: 'grafana', version: '0.2.0', at: '2026-10-16T22:59:35Z', train: 'first-tags', tagged: true, plugin: '0.6.0',
    image: 'ghcr.io/ziadmansourm/ouo/grafana:0.2.0', digest: 'sha256:f9677d360cf82e6ed81d1aec453d0d9d1277dd0cf143c18804c9f51e1ed8b86e',
    needs: 'rum-api ≥ 0.2.0', note: 'First image: Grafana 13.2.1 with the app inside.' },

  // 22 October: the same three images, first time under ghcr.io/ouo11y.
  { pkg: 'rum-api', version: '0.3.0', at: '2026-10-22T21:05:45Z', train: 'ouo11y-images', tagged: true,
    image: 'ghcr.io/ouo11y/rum-api:0.3.0', digest: 'sha256:96761dd7bc83322de1f8c4993e152be071de4c522b33976259c63898eabfc941',
    note: 'New name and image path. No API, storage or configuration change.' },
  { pkg: 'plugin', version: '0.7.0', at: '2026-10-22T21:08:02Z', train: 'ouo11y-images', tagged: false,
    note: 'Plugin ID ouo11y-rum-app (was ouo-rum-app). Shipped inside grafana 0.3.0.' },
  { pkg: 'grafana', version: '0.3.0', at: '2026-10-22T21:08:02Z', train: 'ouo11y-images', tagged: true, plugin: '0.7.0',
    image: 'ghcr.io/ouo11y/grafana:0.3.0', digest: 'sha256:fa0e8d43fc09bd2fd3f18886701b43c8b11d9aa4083b43cb38c7325be3a74c2d',
    needs: 'rum-api ≥ 0.2.0', note: 'New image path; the app inside is ouo11y-rum-app 0.7.0.' },
  { pkg: 'collector', version: '0.3.0', at: '2026-10-22T21:10:11Z', train: 'ouo11y-images', tagged: true,
    image: 'ghcr.io/ouo11y/collector:0.3.0', digest: 'sha256:89abb58aa365b6aa1d4b9ffb13099dec634ef130611c84d94ad108bb147c244e',
    needs: 'rum-api ≥ 0.2.0', note: 'New image path; configs keep working. Sentry data carries ouo.rum.mode = sentry.' },

  // 23 October: both SDKs public on npmjs.org (npm publish times).
  { pkg: 'browser', version: '0.2.0', at: '2026-10-23T22:15:06Z', train: 'sdks-npm', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0', note: 'Talks only to the collector, with HTTP Basic project credentials.' },
  { pkg: 'react-native', version: '0.2.0', at: '2026-10-23T22:15:28Z', train: 'sdks-npm', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0', note: 'Talks only to the collector, with HTTP Basic project credentials; XHR tracing.' },
  { pkg: 'react-native', version: '0.2.1', at: '2026-10-23T22:50:49Z', train: 'sdks-npm', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0', note: 'Released from CI with npm trusted publishing. No code change.' },
  { pkg: 'browser', version: '0.2.1', at: '2026-10-23T22:50:57Z', train: 'sdks-npm', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0', note: 'Released from CI with npm trusted publishing. No code change.' },

  // 24 October.
  { pkg: 'plugin', version: '0.8.0', at: '2026-10-24T22:15:12Z', train: 'data-lifecycle', tagged: true,
    needs: 'rum-api ≥ 0.4.0, Grafana ≥ 13.0.0', note: 'Session page: activity list beside the player, stack traces, device and OS in the header.' },
  { pkg: 'rum-api', version: '0.4.0', at: '2026-10-24T22:16:43Z', train: 'data-lifecycle', tagged: true,
    image: 'ghcr.io/ouo11y/rum-api:0.4.0', digest: 'sha256:b7371a45df7cabac132168ead80b1ff0c73c9bec6964d2c22da557987062dc80',
    note: 'Replay retention, delete by user or project with an audit log, server-side sampling, schema guard.' },
  { pkg: 'grafana', version: '0.4.0', at: '2026-10-24T22:20:41Z', train: 'data-lifecycle', tagged: true, plugin: '0.8.0',
    image: 'ghcr.io/ouo11y/grafana:0.4.0', digest: 'sha256:b5635e2bd55fdcb00f6eece9e8525b8ea294fafa3fdfc920b8085f60158a07ff',
    needs: 'rum-api ≥ 0.4.0', note: 'Grafana 13.2.1 with the app 0.8.0.' },
  { pkg: 'collector', version: '0.4.0', at: '2026-10-24T22:26:08Z', train: 'data-lifecycle', tagged: true,
    image: 'ghcr.io/ouo11y/collector:0.4.0', digest: 'sha256:ca0d001dc58153671fc501cbe280a69f86dc3e681a1b4621e827dedadb7727f2',
    needs: 'rum-api ≥ 0.2.0', note: 'Sentry bridge parity, mobile vitals from Sentry, counted auth failures.' },

  // 25 and 26 October.
  { pkg: 'rum-api', version: '0.5.0', at: '2026-10-25T20:22:42Z', train: 'funnels', tagged: true,
    image: 'ghcr.io/ouo11y/rum-api:0.5.0', digest: 'sha256:1ee9e606220df2c42f4ade4131fdd3f82085d6e814676a771754a85a6ae78336',
    note: 'Funnel API, source map upload and symbolication, device_id on sessions.' },
  { pkg: 'plugin', version: '0.9.0', at: '2026-10-25T20:45:25Z', train: 'funnels', tagged: true,
    needs: 'rum-api ≥ 0.4.0 (funnels and mapped stacks: ≥ 0.5.0), Grafana ≥ 13.0.0', note: 'Funnels page; source-mapped stack traces with an Original / Raw toggle.' },
  { pkg: 'browser', version: '0.3.0', at: '2026-10-26T10:15:56Z', train: 'funnels', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0 (mapped stacks, device_id: ≥ 0.5.0)', note: 'Delivery with retry, gzip and an offline store; session rotation on user change; device.id.' },
  { pkg: 'grafana', version: '0.5.0', at: '2026-10-26T10:31:28Z', train: 'funnels', tagged: true, plugin: '0.9.0',
    image: 'ghcr.io/ouo11y/grafana:0.5.0', digest: 'sha256:57607a3616c88867644be1f69abb4681ca73df05d6bf2682543418f0dfeb622f',
    needs: 'rum-api ≥ 0.4.0 (funnels and mapped stacks: ≥ 0.5.0)', note: 'Grafana 13.2.1 with the app 0.9.0.' },

  // 31 October and 1 November (npm publish times for the SDKs).
  { pkg: 'rum-api', version: '0.6.0', at: '2026-10-31T10:43:20Z', train: 'replay-tiles', tagged: true,
    image: 'ghcr.io/ouo11y/rum-api:0.6.0', digest: 'sha256:43adbb2eb96f2b53efa95c7f7f38b2116d635ba492238ea5206c0b624749fcde',
    note: 'Reads replay schema 2 (tiles), symbolicates native crashes from dSYMs. One-way: no rollback once it has run.' },
  { pkg: 'collector', version: '0.5.0', at: '2026-10-31T10:57:35Z', train: 'replay-tiles', tagged: true,
    image: 'ghcr.io/ouo11y/collector:0.5.0', digest: 'sha256:64f2be4da3ee8f19633c8aa078f21a9ee192af48ae0d1ecb4659318e3bbddda5',
    needs: 'rum-api ≥ 0.2.0 (schema 2 replays: ≥ 0.6.0)', note: 'Accepts and checks replay schema 2; Sentry user feedback becomes a feedback record.' },
  { pkg: 'plugin', version: '0.10.0', at: '2026-10-31T11:01:19Z', train: 'replay-tiles', tagged: true,
    needs: 'rum-api ≥ 0.4.0 (native symbolicated frames: ≥ 0.6.0), Grafana ≥ 13.0.0', note: 'Plays tiled replays, readable native crash frames and mobile steps, a feedback list.' },
  { pkg: 'grafana', version: '0.6.0', at: '2026-10-31T11:22:28Z', train: 'replay-tiles', tagged: true, plugin: '0.10.0',
    image: 'ghcr.io/ouo11y/grafana:0.6.0', digest: 'sha256:479980fe7dba0969cabd6352de33a44a327b153599ed2cb5adfe718e2ac91eb2',
    needs: 'rum-api ≥ 0.4.0 (schema 2 replays, native symbolicated frames: ≥ 0.6.0)', note: 'Grafana 13.2.5 with the app 0.10.0; the new base fixes a critical CVE in brotli-libs.' },
  { pkg: 'chart', version: '0.2.0', at: '2026-10-31T21:17:31Z', train: 'replay-tiles', tagged: true,
    digest: 'sha256:71e2e37a7b397abf61d04418138e1d01ffa3bb160288df7f44d1322f905041d3',
    needs: 'collector ≥ 0.5.0, rum-api ≥ 0.6.0, Kubernetes ≥ 1.25', note: 'Defaults to rum-api 0.6.0, collector 0.5.0, grafana 0.6.0; one retention setting for logs, traces, metrics and replays.' },
  { pkg: 'react-native', version: '0.3.0', at: '2026-11-01T12:33:38Z', train: 'replay-tiles', tagged: true,
    needs: 'collector ≥ 0.5.0, rum-api ≥ 0.6.0, Grafana app ≥ 0.10.0', note: 'iOS replay tiles, an offline outbox, user feedback, hangs and terminations, readable steps.' },
  { pkg: 'browser', version: '0.3.1', at: '2026-11-01T12:43:29Z', train: 'replay-tiles', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0 (mapped stacks, device_id: ≥ 0.5.0)', note: 'ouo.sdk.version now reports the real package version. No other change.' },

  // 12 to 15 November (npm publish times for the npm packages).
  { pkg: 'browser', version: '0.4.0', at: '2026-11-12T22:11:08Z', train: 'spec-sdks', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0 (replay not playable yet)', note: 'Rebuilt on the client SDK spec: new API (init, recordEvent, …), consent, beforeSend, replay text masked by default. Breaking.' },
  { pkg: 'muninn', version: '0.1.0', at: '2026-11-13T01:30:11Z', train: 'spec-sdks', tagged: true,
    image: 'ghcr.io/ouo11y/muninn:0.1.0', digest: 'sha256:9a05bbc26b91f7d801a61f93504d96d79ee981cb57355a04f76552e0260cc4a8',
    note: 'First release of the replay store: OTLP ingest of replay chunks, one object per chunk, read API, delete, retention.' },
  { pkg: 'browser', version: '0.4.1', at: '2026-11-13T11:43:19Z', train: 'spec-sdks', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.2.0 (replay not playable yet)', note: 'The first chunk of a replay stream is always a keyframe.' },
  { pkg: 'react-native', version: '0.4.0', at: '2026-11-13T13:47:09Z', train: 'spec-sdks', tagged: true,
    needs: 'collector ≥ 0.2.0, rum-api ≥ 0.6.0 (replay stored in Muninn, not playable yet)', note: 'Replay over OTLP on iOS and Android, Android crashes and hangs, consent, beforeSend, the spec API. Breaking.' },
  { pkg: 'kit', version: '0.1.0', at: '2026-11-14T14:46:30Z', train: 'spec-sdks', tagged: true,
    needs: 'Muninn ≥ 0.1.0, React ≥ 18', note: 'First release: a replay player for a Muninn manifest; plays rrweb/2.' },
  { pkg: 'muninn', version: '0.2.0', at: '2026-11-15T02:16:58Z', train: 'spec-sdks', tagged: true,
    image: 'ghcr.io/ouo11y/muninn:0.2.0', digest: 'sha256:b4a1e95d346572372712aa8f6cd901146b96b9386d403126fe9b39da95fc3172',
    note: 'Source map and dSYM uploads with a per-project upload token, project delete and an audit log behind an admin token. Breaking.' },

  // 20 November.
  { pkg: 'collector', version: '0.6.0', at: '2026-11-20T13:16:21Z', train: 'sentry-mirrors', tagged: true,
    image: 'ghcr.io/ouo11y/collector:0.6.0', digest: 'sha256:24c72d71cbf6e38e6221ae8c7c1e60b560eedeb535fd9d078959b26cab314127',
    needs: 'rum-api ≥ 0.2.0',
    note: 'Sentry bridge mirrors and passthrough to production Sentry, user reports held until their error, the file_storage extension Muninn needs.' },

  // 25 November (npm publish time for the kit).
  { pkg: 'collector', version: '0.6.1', at: '2026-11-25T10:54:35Z', train: 'sentry-replays-muninn', tagged: true,
    image: 'ghcr.io/ouo11y/collector:0.6.1', digest: 'sha256:0fb6572381d4898d46b5736828d6a15e2f5e9159d4894a4e682edb285086ed41',
    needs: 'rum-api ≥ 0.2.0', note: 'Fix: a Sentry event whose user.id is a number is no longer dropped by the bridge.' },
  { pkg: 'collector', version: '0.7.0', at: '2026-11-25T15:35:53Z', train: 'sentry-replays-muninn', tagged: true,
    image: 'ghcr.io/ouo11y/collector:0.7.0', digest: 'sha256:5351f3a72f4e0c20e23baa3736c216d3969a39abc46a1c9546d08981147f903d',
    needs: 'rum-api ≥ 0.2.0 (replay_wire: muninn: Muninn ≥ 0.1.0)', note: 'The Sentry bridge can send Sentry replays as Muninn chunks: rrweb/2 for browsers, ouo-video/1 for mobile.' },
  { pkg: 'kit', version: '0.2.0', at: '2026-11-25T15:35:47Z', train: 'sentry-replays-muninn', tagged: true,
    needs: 'Muninn ≥ 0.1.0, React ≥ 18', note: 'Plays ouo-video/1, the mobile video format, as well as rrweb/2.' },

  // 4 December (npm publish time).
  { pkg: 'kit', version: '0.3.0', at: '2026-12-04T15:14:09Z', train: 'kit-player', tagged: true,
    needs: 'Muninn ≥ 0.1.0, React ≥ 18', note: 'One control bar, seeking and marks for both players; rrweb starts while it loads; activity from Sentry recordings; a chunk cache. Breaking.' },
];

// Announcements that are not releases, shown as flags on the timeline.
export const milestones: { at: string; label: string; announcement: string }[] = [
  { at: '2026-10-18T12:00:00Z', label: 'Renamed to ouo11y', announcement: '2026-10-18-renamed-to-ouo11y' },
  { at: '2026-10-28T12:00:00Z', label: 'ouo11y.com and the docs', announcement: '2026-10-28-ouo11y-com' },
  { at: '2026-10-29T12:00:00Z', label: 'The blog', announcement: '2026-10-29-the-blog' },
  { at: '2026-10-31T12:00:00Z', label: 'Images public', announcement: '2026-10-31-images-public' },
];

export function grafanaWithPlugin(pluginVersion: string) {
  return releases.find((r) => r.pkg === 'grafana' && r.plugin === pluginVersion)?.version;
}

export const releasesOf = (pkg: PackageId) =>
  releases.filter((r) => r.pkg === pkg).sort((a, b) => a.at.localeCompare(b.at));

export const latest = (pkg: PackageId) => releasesOf(pkg).at(-1)!;

export const inTrain = (id: TrainId) => releases.filter((r) => r.train === id).sort((a, b) => a.at.localeCompare(b.at));

export const pkg = (id: PackageId) => packages.find((p) => p.id === id)!;

export const train = (id: TrainId) => trains.find((t) => t.id === id)!;

// The version before `r` of the same package, for "from → to" in upgrade tables.
export function previous(r: Release) {
  const list = releasesOf(r.pkg);
  return list[list.indexOf(r) - 1];
}

export const day = (iso: string) => iso.slice(0, 10);
