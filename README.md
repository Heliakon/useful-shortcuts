# Useful Shortcuts

A small guide to useful Mac and Windows 11 keyboard shortcuts, in English, Polish and Swedish.

**Live site:** https://heliakon.github.io/useful-shortcuts/

Version 1.2. See [CHANGELOG.md](CHANGELOG.md).

## Features

- A Mac page with 33 shortcuts and a Windows 11 page with 28 shortcuts, six sections each.
- English, Polish and Swedish. The site follows your browser's language and remembers a manual choice.
- Search by action, app, section, note or key, in any order: `screenshot`, `Ctrl Shift T`, `⌘⇧T`.
- Favorites: select the star next to a shortcut, then use **Favorites only**. Works together with search.
- Color-coded keys, app icons and a compact print layout.
- Plain HTML, CSS and JavaScript: no build step, dependencies, tracking or third-party requests.

## Run it locally

Start a local server in the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Printing

**Print** always gives the full sheet for the current page in the chosen language, even while a search or **Favorites only** is active. The screen view stays as it was. Each sheet fits one A4 page at 100% scale with the browser's headers and footers turned off.

## Local storage

The site has no account and sends nothing. It keeps two values in your browser's `localStorage`:

- `mac-shortcuts-language`: the language you chose.
- `useful-shortcuts-favorites`: the IDs of your favorite shortcuts, for both pages.

Search text is never stored. If the browser blocks storage, favorites work until you leave or reload the page, and the site says so. Clearing the site's data in the browser removes both values.

## Editing

- Shortcuts and translations live in `app.js` (`macGroups`, `windowsGroups` and `words`). Give every text a `pl`, `en` and `sv` version.
- Give every new shortcut a unique `id` that starts with `mac-` or `windows-`. Never change or reuse a published `id`, because saved favorites refer to it.
- An optional `keywords` string adds search words that are not in the visible text. New key names can get search aliases in `keyAliases`.
- An optional `note` adds a second line under a shortcut. Use `keysByLanguage` where a keyboard layout differs.
- In `keys`, `THEN`, `OR` and `HOLD` are display words, not keys. Key names listed in `keyFamilies` (`Command`, `Shift`, `Win`, `SPACE` and others) get their own color.
- A new section needs an icon in `sectionIcons`.
- The layout, key colors and print styles live in `styles.css`.
- Keep all paths relative (`./`), so the site works under any repository name.
- Run `node tools/check.mjs` after every change. It needs only Node and checks IDs, translations, search, favorites and the print rules.
- After adding a shortcut or note, check that the print preview still fits one A4 page. Check the Mac sheet in Safari too: it is almost full there, with no room for another shortcut.
- For a new release, update the version line above, the `?v=` numbers in `index.html` and `windows.html`, and add an entry to `CHANGELOG.md`. The `?v=` number makes browsers load the new script and styles together with the new page.

## Host your own copy

Fork the repository. Open **Settings → Pages** and set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.

## License

The code and text are released under the [MIT License](LICENSE).

The app logos in `assets/icons/` (`chrome.svg`, `finder.png`, `siri.png` and `slack.svg`) belong to their owners and are not covered by the MIT License. [ASSET-SOURCES.md](ASSET-SOURCES.md) lists where each one comes from.

This project is not affiliated with or endorsed by Apple, Microsoft, Google or Slack. Mac, macOS, Finder, Siri, Windows, Chrome and Slack are trademarks of their respective owners.
