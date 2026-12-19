# Chrome and Firefox update checklist

[Publishing guide](PUBLISH.md) · [Chrome dashboard](DEVELOPER_DASHBOARD.md) · [Browser support](../docs/browser-support.md)

- [ ] Verify the shared version is newer than both store versions and is present in both root manifests.
- [ ] Run `npm run release:check` and `npm run test:e2e` from the locked dependencies. Review Firefox warnings.
- [ ] Check [manual parity status](../docs/testing/peopletools-8.62.md), [listing copy](listing.md), [Firefox listing](firefox/listing.md), [screenshot provenance](assets/README.md) and [privacy practices](privacy-practices.md).
- [ ] Upload the Chrome ZIP to the existing item. Verify version, permissions, publication settings and review status.
- [ ] Upload the Firefox ZIP to the listed desktop add-on with matching source, build instructions and release notes. Verify the source attachment and review status.
- [ ] Record exact upload hashes, source commit and separate dashboard outcomes. Recheck each public version before updating [release status](../docs/release-readiness.md).
- [ ] Verify [GitHub downloads](https://github.com/hackmods/Morris-Peoplesoft-Utilities/releases/latest) and sync [wiki sources](../wiki/README.md).
