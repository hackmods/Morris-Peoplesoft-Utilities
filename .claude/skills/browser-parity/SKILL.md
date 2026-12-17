---
name: browser-parity
description: Verify a change in both the Chrome and Firefox builds of this extension. Use before calling any browser-facing change finished.
---

# Chrome and Firefox parity check

Run these from the repository root and stop at the first failure. Do not lower a coverage threshold or skip a test to
get past one.

1. `npm run lint`
2. `npm run test:coverage`
3. `npm run build`. This builds both browsers and checks that shared assets match. Building Chrome alone deletes the
   Firefox output.
4. `npm run audit`
5. `npm run test:e2e`, when the change affects anything the browser renders or runs. `release:check` does not include
   it.

Then check by reading the diff:

- Extension API calls go through `src/platform/browser.ts`.
- Manifest differences are only in `scripts/extension-manifest.ts`.
- An unavoidable behavior difference is written in `docs/browser-support.md`, with a test on each side.
- New or changed dialogs and menus follow the focus and keyboard rules in `AGENTS.md`.

Report each command with its real result. List anything you did not run and why. Do not describe passing fixtures as
verification on a real PeopleSoft system.
