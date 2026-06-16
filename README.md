# UniFi OS App Switcher

Adds cross-console app-switch tabs to the local UniFi OS header. On each console it injects a tab for your *other* consoles, cloned from the native `applink-site-*` link so the logo, sizing and hover match exactly.

## Setup
1. Set `host` param in `CONSOLES` const inside `content.js`
2. `chrome://extensions` -> enable **Developer mode** -> **Load unpacked** -> pick this folder.
3. Reload both console tabs.

## How it works
- Clones an existing `a[data-testid^="applink-site-"]` so it inherits the build-hashed classes (`unifi-portal-...`) automatically — survives firmware updates that rehash class names.
- Swaps the `<svg>` for the target app's flat-motif logo (`logos.js`), rewrites href/title/aria-label/data-testid, and updates the `.title` text.
- A `MutationObserver` re-injects after the SPA re-renders; a testid guard keeps it idempotent.

## Customize
- **More consoles/apps**: add rows to the `CONSOLES` array in `content.js` (and a matching logo in `logos.js`), then add the host to `host_permissions` + `matches` in `manifest.json`.
- **New tab vs navigate**: clicking a tab navigates this tab to the other console. Uncomment `target: "_blank"` in `content.js` to pop a new tab instead.
- **Ordering**: switch `appendChild` to `insertBefore(link, sample)` to place injected tabs before the native one.

## Note
Cross-console links point at separate consoles, so the first time you click through you'll hit that console's own login (and self-signed cert prompt) if you're not already authenticated there.