# Development

```bash
npm ci
npm run release:check
npm run test:e2e
```

CI runs on pull requests and `main`. Version tags publish Chrome, unsigned Firefox and agent toolkit ZIPs to GitHub after testing. See [store updates](Chrome-Web-Store) for the separate submission steps.

## Roadmap / agent knowledge

- Backlog: [`docs/findings/future-enhancements.md`](https://github.com/hackmods/Morris-Peoplesoft-Utilities/blob/main/docs/findings/future-enhancements.md)
- Cursor plan: `.cursor/plans/future-enhancements.md`
- Agent guide: `AGENTS.md`
- Cursor rules: `.cursor/rules/` (including `product-roadmap.mdc`)
