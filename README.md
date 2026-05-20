# Crunchyroll Auto Skip

A small Chrome extension that auto-clicks the "Skip Intro", "Skip Credits" and "Skip Recap" buttons on Crunchyroll.

Built because I got tired of reaching for the skip button every single episode. Now it does it for me. Always free, no ads, no tracking, no premium tier.

![Crunchyroll Auto Skip](./docs/screenshot-hero.png)

## Features

- Auto-skip **Intro** (Opening / OP)
- Auto-skip **Credits** (Ending / Outro / ED)
- Auto-skip **Recap** ("Previously on...")
- Each type has its own toggle in the popup
- All-on / All-off shortcut
- Verified working in all 16 of Crunchyroll's player UI languages

## Install

[Get it on the Chrome Web Store](https://chromewebstore.google.com/detail/ihkjmclgmogcjfiepfaemhpmbkgicfga)

Or load unpacked for development:

1. Clone the repo
2. Open `chrome://extensions`
3. Enable Developer mode (top right)
4. "Load unpacked" → select this folder

## Features in detail

![Features](./docs/screenshot-features.png)

## How it works

The content script watches the Crunchyroll player for the official skip button via `MutationObserver`. When a skip button appears, it classifies the type (intro/credits/recap) by matching against Crunchyroll's actual localized strings (mined from their player i18n bundle) and clicks it if the corresponding toggle is enabled.

No video manipulation. No API calls. No tracking. Just a click.

## Privacy

This extension does not collect, store, or transmit any user data. The only thing saved is your three toggle preferences, stored locally via `chrome.storage.sync`.

See [PRIVACY.md](./PRIVACY.md) for details.

## Reporting a broken show

Crunchyroll's UI changes once in a while and edge cases happen. If you find an episode where skip doesn't trigger:

1. Open an [issue](https://github.com/InsurancyXX/crunchyroll-auto-skip/issues/new)
2. Include the episode URL
3. Mention your browser language / Crunchyroll UI language
4. Selector gets added in the next release

## Support development

If this saved you some clicks and you want to throw a coffee my way: [ko-fi.com/bastelcode](https://ko-fi.com/bastelcode)

Completely optional. The extension stays free forever.

## License

MIT — see [LICENSE](./LICENSE)

---

Not affiliated with Sony Pictures or Crunchyroll, LLC. Crunchyroll is a trademark of Sony Pictures Entertainment Inc.
