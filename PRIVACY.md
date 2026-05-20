# Privacy Policy — Crunchyroll Auto Skip

**Last updated:** 2026-05-17

## Summary

This Chrome extension does **not collect**, **store**, or **transmit** any personal data.

## What we store

The only thing the extension persists is your three on/off toggle preferences (intro, credits, recap). These are stored locally in your browser via the standard `chrome.storage.sync` API. If you are signed into Chrome with sync enabled, the toggle state syncs across your own devices via Google's sync — we (the developer) never see or receive that data.

## What we do NOT do

- We do not run analytics or telemetry.
- We do not contact any external server.
- We do not read, modify, or transmit the video content you watch.
- We do not read cookies, login tokens, or any personally identifiable information.
- We do not show ads.

## Permissions

- `storage`: Only used to remember your three toggle preferences.
- Host permission for `*.crunchyroll.com`: Required so the content script can detect and click Crunchyroll's official skip buttons.

## Open Source

The full source code is publicly viewable. You can audit exactly what runs on your browser.

## Contact

For privacy questions: open a GitHub issue on the repository.
