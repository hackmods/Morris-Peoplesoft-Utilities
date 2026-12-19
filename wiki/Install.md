# Install Morris PeopleSoft Utilities

| Browser | Official listing |
|---|---|
| Chrome 116+ | [Chrome Web Store](https://chromewebstore.google.com/detail/icgaljglcaoikfgjhjbbccmdiekhnphe) |
| Firefox desktop 140+ | [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/morris-peoplesoft-utilities/) |

Choose **Add to Chrome** or **Add to Firefox** in the corresponding browser. Open the extension icon to review settings, then visit your organization's PeopleSoft site. Updates come through each store. Settings and favorites stay in that browser profile.

## Development builds

Run `npm ci` and `npm run build`. In Chrome, enable Developer mode at `chrome://extensions` and load `dist/` unpacked. In Firefox, open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and select `dist/firefox/manifest.json`.

[GitHub Releases](https://github.com/hackmods/Morris-Peoplesoft-Utilities/releases/latest) provides developer ZIPs. The Firefox ZIP is unsigned. Use Firefox Add-ons for a permanent installation. The [AI agent prompt pack](AI-Agent-Prompts) is an optional separate download.

## Enterprise deployments

Follow your organization's browser policy. You can limit activation to approved hosts in Options.
