# Maintenance notes

## Architecture

- Plain HTML, CSS and browser JavaScript. No framework, package manager, build output generation, server functions or database.
- `index.html` sets `data-platform="mac"`; `windows.html` sets `data-platform="windows"`.
- Both pages load `./styles.css` and `./app.js`.
- `app.js` renders `macGroups` or `windowsGroups` into `#cards`. There are 33 Mac shortcuts and 28 Windows shortcuts, with six sections on each page.
- App images are bundled under `assets/icons/`. The page does not request third-party scripts, fonts or images. Apple and Microsoft support links open external websites when clicked.
- Relative paths support both a project URL such as `/useful-shortcuts/` and a domain root.

## Language behaviour

1. A valid saved manual choice (`en`, `pl` or `sv`) wins.
2. Otherwise, use the first supported language in `navigator.languages`, falling back to `navigator.language` if the list is unavailable.
3. Match regional locales to their base language, for example `sv-SE` to `sv`.
4. Default to English if no supported browser language is found.

The manual choice uses the browser's `localStorage` key `mac-shortcuts-language`. Both pages share it on the same origin. If storage is blocked, the site still renders and the language buttons work for the current page.

Language selection also updates the page title, document language, accessible labels and key names. The Swedish version shows the Swedish keyboard variant for switching windows within an app.

## Maintenance

- Add or edit shortcuts in `macGroups` and `windowsGroups`; supply `pl`, `en` and `sv` text together.
- Add optional supporting text with `note`; use `keysByLanguage` for genuine keyboard-layout differences.
- Keep `Command`, `Shift`, `Control`, `Ctrl`, `Option`, `Fn`, `Win`, `SPACE` and arrow keys consistent with `keyFamilies`.
- `THEN`, `OR` and `HOLD` are renderer tokens, not literal keyboard keys.
- Map a new section's icon in `sectionIcons`. Keep its readable text label: icons are decorative and intentionally hidden from screen readers.
- For a new release, update the version in `README.md` and add an entry to `CHANGELOG.md`.
- `ASSET-SOURCES.md` records the icon origins. App names and logos belong to their respective owners and are not covered by the MIT License.

## Printing

The Print button calls `window.print()`. The `@media print` rules in `styles.css` hide the top menu, external source links and decorative icons, and format the selected page as a compact black-and-white shortcut sheet. Browser-added headers and footers can be disabled in the print dialog. Paper size, margins, scale and browser font rendering can affect pagination.

## Checks after publishing

- Open the main URL, switch to Windows, then return to Mac. Check both pages load their icons.
- Switch PL → EN → SV, refresh and navigate to the other page to check the saved choice.
- In a new browser profile with no saved choice, check browser-language selection and the English fallback.
- Check the page on a narrow screen for horizontal scrolling.
- Open Print preview on both pages and confirm the menu and decorative icons are hidden.

