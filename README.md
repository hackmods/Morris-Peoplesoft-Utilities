# Morris PeopleSoft Utilities

[![CI](https://github.com/hackmods/Morris-Peoplesoft-Utilities/actions/workflows/ci.yml/badge.svg)](https://github.com/hackmods/Morris-Peoplesoft-Utilities/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Install from the Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-1967D2)](https://chromewebstore.google.com/detail/icgaljglcaoikfgjhjbbccmdiekhnphe)
[![Install from Firefox Add-ons](https://img.shields.io/badge/Firefox%20Add--ons-Install-6B36B7)](https://addons.mozilla.org/en-US/firefox/addon/morris-peoplesoft-utilities/)

**Morris PeopleSoft Utilities (MPU)** is a Manifest V3 extension for Chrome and Firefox that helps college business analysts and technical staff work faster in PeopleSoft **Classic** and **Fluid**—with privacy-first defaults and AODA-oriented accessibility.

Maintained by **[hackmods](https://github.com/hackmods)** (Ryan Morris).

## Why MPU?

MPU brings the everyday tools of PS Utilities to Classic and Fluid in both browsers. Find a saved page, identify a field, compare environments or review a trace without leaving your workflow. You can limit activation to specific hosts. MPU stores no credentials and sends no telemetry.

## Features

| Business analysts | Technical staff |
|---|---|
| Environment labels | PeopleCode / SQL trace toggle |
| Favorites with CSV import/export | Field Inspector (Classic, Fluid, Classic-in-Fluid) |
| Page information + upgrade watch | New window / deep links / Admin jumps |
| Field Entry (bulk paste / multi-row grids) | Trace profiles + PCode stubs |
| Advanced Search & Correct History helpers | Settings JSON backup |
| Quiet mode for env prompts | |

**Compatibility target:** PeopleTools **8.62**, including Classic/Classic Plus, Fluid, and Classic components hosted inside Fluid. Chrome 116+ and Firefox desktop 140+ share one source and version; all future changes must maintain both builds in parity. See [browser support, builds, and Firefox installation](docs/browser-support.md). Real-environment sign-off remains required separately for each browser; see [the 8.62 validation checklist](docs/testing/peopletools-8.62.md).

For the customization upgrade watch workflow, see the [Upgrade watch walkthrough](docs/user-guide/upgrade-watch.md). It compares captured UI fingerprints and does not compare SQL or PeopleCode.

## Install

| Browser | Install Morris PeopleSoft Utilities |
|---|---|
| Chrome 116+ | [Add to Chrome](https://chromewebstore.google.com/detail/icgaljglcaoikfgjhjbbccmdiekhnphe) |
| Firefox desktop 140+ | [Add to Firefox](https://addons.mozilla.org/en-US/firefox/addon/morris-peoplesoft-utilities/) |

Open your organization's PeopleSoft site, then use the extension icon to choose features. Each browser manages updates independently and keeps its own settings.

**In 1.0.39** you can open common tools directly from the bar. Use **Find page** to expand shortcut groups by click or keyboard, and **Find field** to search the current page. Lock a field in Inspector to choose its copy format. See [changes by version](CHANGELOG.md) and [store release status](docs/release-readiness.md).

### Load unpacked (developers)

```bash
npm ci
npm run build
```

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. **Load unpacked** → select the `dist/` folder

Or download and extract the Chrome ZIP from [GitHub Releases](https://github.com/hackmods/Morris-Peoplesoft-Utilities/releases).

### Firefox (development / review)

Run `npm run build`, open `about:debugging#/runtime/this-firefox`, select **Load Temporary Add-on**, and choose `dist/firefox/manifest.json`. Firefox desktop 140+ is supported. The Firefox release ZIP is unsigned; normal installation requires Mozilla signing. See [Firefox packaging, tests, and distribution](docs/browser-support.md).

## Privacy

- Settings stay in extension-local storage on your device, separately in each browser profile
- **No passwords**, **no analytics**, **no developer phone-home**
- Full policy: [`docs/privacy.md`](docs/privacy.md)

## Accessibility (AODA)

MPU targets **WCAG 2.1 Level AA** for extension UI and the injected utilities bar. Details: [`docs/aoda.md`](docs/aoda.md).

## Screenshots

These [reviewed captures](store/assets/README.md) show extension Options in Chromium.

| Features | Agents | Host allowlist |
|:---:|:---:|:---:|
| ![Feature settings](store/assets/screenshots/01-utilities-bar.png) | ![Agent library](store/assets/screenshots/04-field-inspector.png) | ![Host allowlist](store/assets/screenshots/05-options.png) |

## Testing

Automated gates run locally and in CI:

| Command | What it covers |
|---|---|
| `npm test` | Unit, integration, smoke, and a11y Vitest suites |
| `npm run test:coverage` | Same + V8 coverage (thresholds enforced) |
| `npm run build` | Chrome + Firefox builds and runtime/manifest parity audit |
| `npm run audit:firefox` | Mozilla validation of the built Firefox extension |
| `npm run test:e2e` | Actual Chromium and Firefox extension browser suites |
| `npm run test:a11y` | axe WCAG 2A/2AA on popup/options markup |
| `npm run audit` | a11y + Store lint + compliance scan |
| `npm run test:all` | lint + coverage + audits + production build |
| `npm run release:check` | Full release gate (lint, coverage, audits, zip) |

Suites:

- `tests/unit` — URL/adapters, storage, bar, field inspector, trace, search, injects
- `tests/integration` — BA session bootstrap + audit script execution
- `tests/a11y` — axe accessibility
- `tests/smoke` — repo/Store prerequisites and built `dist/` checks

Details: [`docs/testing/automated.md`](docs/testing/automated.md)  
Manual PeopleSoft parity: [`docs/testing/manual-parity-checklist.md`](docs/testing/manual-parity-checklist.md)

## Development

```bash
npm ci
npm run release:check
npm run test:e2e
```

See the [wiki sources](wiki/Home.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md).

## PeopleSoft agent prompt pack

Full prompts, skills and templates are distributed separately from the extension. The toolbar's **More → Agents** action and popup open a searchable side-panel library, also available under Options → Agents. Audience filters and task shortcuts help find a specialist; favorites, six recent references and the welcome dismissal stay on this device. MPU does not run agents or send page data to AI services.

- **Browse:** [`agents/`](https://github.com/hackmods/Morris-Peoplesoft-Utilities/tree/main/agents) · guide [`agents/README.md`](agents/README.md) · wiki [AI agent prompts](wiki/AI-Agent-Prompts.md)
- **Download:** each GitHub Release attaches `morris-peoplesoft-agents-v*.zip` (or run `npm run package:agents`)

Content v4.3.0 targets PeopleTools 8.62 (confirm application release and PUM image separately): 30 prompts for BA requirements, PeopleCode/SQL, IB/CI, AE/Scheduler, reporting, testing, upgrades, approvals, performance/trace, Fluid/accessibility, Search Framework, portal/branding, conversion, onboarding and specialist training. Complete Copilot, Claude/Codex skill and Cursor exports, three private pillar templates and a private host-evaluation worksheet are included. The library prepares an editable blank task brief with explicit copy; it reads no page context and saves neither searches nor brief text. The displayed catalog version describes bundled metadata; release downloads are opened only when requested.

## Releases

Tagged versions (`v*`) attach separate Chrome and Firefox ZIPs **and** the agents prompt ZIP via GitHub Actions after both browser suites pass. The Firefox ZIP is unsigned; Mozilla signing is required for normal installation. See [browser distribution and parity policy](docs/browser-support.md).

[Latest GitHub release](https://github.com/hackmods/Morris-Peoplesoft-Utilities/releases/latest) · [Store update guide](store/PUBLISH.md) · [Submission checklist](store/SUBMISSION_CHECKLIST.md)

## Credits

- **Maintainer / publisher:** [hackmods](https://github.com/hackmods) (Ryan Morris)
- **Inspired by:** PS Utilities — original work by **Uffe Graakjaer**, **Neil Yetman**, and contributors. MPU is a separate greenfield project; legacy sources under `.reference/` are a local behavior oracle and are not shipped in the extension package.

## License

[MIT](LICENSE)
