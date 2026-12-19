# Update Morris PeopleSoft Utilities in both stores

The [Chrome Web Store](https://chromewebstore.google.com/detail/icgaljglcaoikfgjhjbbccmdiekhnphe) and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/morris-peoplesoft-utilities/) have existing public listings. Update those items so installed copies receive the new version.

## Prepare a shared version

1. Bump `package.json` and the root entries of `package-lock.json` together. Update [CHANGELOG.md](../CHANGELOG.md).
2. From the merged release commit, run `npm ci`, `npm run release:check` and `npm run test:e2e`. Check [browser parity](../docs/browser-support.md) and the [submission checklist](SUBMISSION_CHECKLIST.md).
3. Archive the matching tracked build inputs for Mozilla. Retain the commit, filenames, sizes and SHA-256 hashes of the actual uploads. Keep existing submissions intact.
4. Check the [privacy policy](../docs/privacy.md) and [reviewed artwork](assets/README.md). Preserve approved assets when no listing changes are needed.

## Chrome

Open the [developer dashboard](https://chrome.google.com/webstore/devconsole) and select item `icgaljglcaoikfgjhjbbccmdiekhnphe`. Upload the Chrome ZIP under Package. Verify the version and disclosures, then submit for review. See the [dashboard guide](DEVELOPER_DASHBOARD.md).

## Firefox

Open [Manage versions](https://addons.mozilla.org/en-US/developers/addon/morris-peoplesoft-utilities/versions) and upload the Firefox ZIP as a new listed desktop version. Supply the matching source archive, build instructions and version-specific reviewer notes. Review validation findings and verify the source attachment after submission. The separate agent toolkit ZIP is a different product.

## Record outcomes

Update [release status](../docs/release-readiness.md) with each dashboard result. Check the public listings before recording a version as published. A [GitHub release](https://github.com/hackmods/Morris-Peoplesoft-Utilities/releases/latest) can precede either store approval.
