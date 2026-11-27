# Useful Shortcuts

A small guide to useful Mac and Windows 11 keyboard shortcuts, in English, Polish and Swedish.

**Live site:** https://heliakon.github.io/useful-shortcuts/

Version 1.1. See [CHANGELOG.md](CHANGELOG.md).

## Features

- A Mac page with 33 shortcuts and a Windows 11 page with 28 shortcuts, six sections each.
- English, Polish and Swedish. The site follows your browser's language and remembers a manual choice.
- Color-coded keys, app icons and a compact print layout.
- Plain HTML, CSS and JavaScript: no build step, dependencies, tracking or third-party requests.

## Run it locally

Start a local server in the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Editing

- Shortcuts and translations live in `app.js` (`macGroups`, `windowsGroups` and `words`). Give every text a `pl`, `en` and `sv` version.
- An optional `note` adds a second line under a shortcut. Use `keysByLanguage` where a keyboard layout differs.
- In `keys`, `THEN`, `OR` and `HOLD` are display words, not keys. Key names listed in `keyFamilies` (`Command`, `Shift`, `Win`, `SPACE` and others) get their own color.
- A new section needs an icon in `sectionIcons`.
- The layout, key colors and print styles live in `styles.css`.
- Keep all paths relative (`./`), so the site works under any repository name.
- For a new release, update the version line above and add an entry to `CHANGELOG.md`.

## Host your own copy

Fork the repository. Open **Settings → Pages** and set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.

## License

The code and text are released under the [MIT License](LICENSE).

The app logos in `assets/icons/` (`chrome.svg`, `finder.png`, `siri.png` and `slack.svg`) belong to their owners and are not covered by the MIT License. [ASSET-SOURCES.md](ASSET-SOURCES.md) lists where each one comes from.

This project is not affiliated with or endorsed by Apple, Microsoft, Google or Slack. Mac, macOS, Finder, Siri, Windows, Chrome and Slack are trademarks of their respective owners.
