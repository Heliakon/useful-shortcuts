// Run with: node tools/check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import '../app.js';

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const { words, macGroups, windowsGroups, findShortcuts, createFavorites, favoritesKey } = globalThis.usefulShortcuts;
const languages = ['pl', 'en', 'sv'];
const platforms = { mac: macGroups, windows: windowsGroups };

// IDs: unique across both pages and tied to one platform.
const ids = [];
for (const [platform, groups] of Object.entries(platforms)) {
  for (const { id } of groups.flatMap(group => group.items)) {
    assert.match(id ?? '', new RegExp(`^${platform}-[a-z-]+$`));
    ids.push(id);
  }
}
assert.equal(new Set(ids).size, ids.length, 'duplicate shortcut ID');

// Translations: every text exists in all three languages.
const complete = (texts, where) => {
  assert.deepEqual(Object.keys(texts).sort(), [...languages].sort(), where);
  for (const language of languages) assert.ok(texts[language].trim(), `${where}: empty ${language}`);
};
const placeholders = text => (text.match(/\{\w+\}/g) ?? []).sort().join();
for (const language of languages) {
  assert.deepEqual(Object.keys(words[language]).sort(), Object.keys(words.en).sort(), `words.${language}`);
  for (const [key, text] of Object.entries(words[language])) {
    assert.ok(text.trim(), `words.${language}.${key} is empty`);
    assert.equal(placeholders(text), placeholders(words.en[key]), `words.${language}.${key} placeholders`);
  }
}
for (const group of [...macGroups, ...windowsGroups]) {
  complete(group.names, group.id);
  for (const item of group.items) {
    complete(item.text, item.id);
    if (item.note) complete(item.note, `${item.id} note`);
  }
}

// Pages: every text hook has a translation, and names start with the visible label.
for (const page of ['index.html', 'windows.html']) {
  const html = read(page);
  for (const [, key] of html.matchAll(/data-(?:i18n|aria)="(\w+)"/g)) assert.ok(words.en[key], `${page}: ${key}`);
  for (const label of ['PL — Polski', 'EN — English', 'SV — Svenska']) assert.ok(html.includes(`aria-label="${label}"`), `${page}: ${label}`);
}
for (const language of languages) {
  assert.ok(words[language].macLink.startsWith('Mac shortcuts'));
  assert.ok(words[language].windowsLink.startsWith('Windows shortcuts'));
}

// Version: README, changelog and the cache-busting numbers on both pages agree.
const version = read('README.md').match(/^Version (\d+\.\d+)\./m)[1];
assert.equal(read('CHANGELOG.md').match(/^## (\S+)/m)[1], version, 'CHANGELOG.md version');
for (const page of ['index.html', 'windows.html']) {
  for (const file of ['app.js', 'styles.css']) assert.ok(read(page).includes(`"./${file}?v=${version}"`), `${page}: ${file} version`);
}

// Matching.
const find = (platform, language, query) => [...findShortcuts(platforms[platform], language, query)];
const all = platform => platforms[platform].flatMap(group => group.items.map(item => item.id));
for (const platform of ['mac', 'windows']) {
  for (const language of languages) {
    assert.deepEqual(find(platform, language, ''), all(platform));
    assert.deepEqual(find(platform, language, '  \t '), all(platform));
    assert.deepEqual(find(platform, language, 'zzzz'), []);
    assert.deepEqual(find(platform, language, '<img src=x>'), []);
    assert.ok(find(platform, language, 'screenshot').includes(`${platform}-screenshot-area`));
  }
  assert.ok(find(platform, 'pl', 'schowek').includes(`${platform}-clipboard-history`));
}
assert.deepEqual(find('windows', 'en', 'Ctrl Shift T'), ['windows-chrome-reopen-tab']);
for (const query of ['cmd shift t', '⌘⇧T', '  COMMAND +  Shift + t ', 'Cmd-Shift-T', 'T ⌘ ⇧']) {
  assert.deepEqual(find('mac', 'en', query), ['mac-chrome-reopen-tab'], query);
}
assert.deepEqual(find('mac', 'en', '⌥ ⌘ v'), ['mac-finder-move-file', 'mac-paste-match-style']);
assert.deepEqual(find('mac', 'en', 'option cmd v'), find('mac', 'en', 'alt ⌘ v'));
assert.deepEqual(find('mac', 'en', 'Command + Space then Command + 4'), ['mac-clipboard-history']);
assert.deepEqual(find('mac', 'en', 'cmd shift .'), ['mac-finder-hidden-files']);
assert.deepEqual(find('windows', 'en', 'Win E'), ['windows-explorer-open']);
assert.deepEqual(find('windows', 'pl', 'win strzalka gore'), ['windows-window-maximize']);
assert.deepEqual(find('mac', 'pl', 'cofnieta'), find('mac', 'pl', 'cofnięta'));
assert.ok(find('mac', 'pl', 'wypelnij').includes('mac-window-fill'));
assert.ok(find('mac', 'sv', 'fonster angra').length === 0 && find('mac', 'sv', 'angra').includes('mac-undo'));
assert.ok(find('mac', 'en', 'chrome').length > 5, 'section and note text');
assert.ok(find('mac', 'en', 'k').length > 0, 'the first letter of a word finds something');
// Displayed keys follow the layout of the language.
assert.deepEqual(find('mac', 'en', 'cmd `'), ['mac-switch-app-windows']);
assert.deepEqual(find('mac', 'sv', 'cmd <'), ['mac-switch-app-windows']);
assert.deepEqual(find('mac', 'sv', 'cmd `'), []);

// Favorites: storage, invalid data and failures.
const memoryStorage = initial => {
  const data = new Map(initial === undefined ? [] : [[favoritesKey, initial]]);
  return { data, getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
};
const saved = storage => JSON.parse(storage.data.get(favoritesKey));
{
  const storage = memoryStorage();
  const mac = createFavorites(() => storage);
  const windows = createFavorites(() => storage);
  mac.set('mac-chrome-new-tab', true);
  windows.set('windows-chrome-new-tab', true);
  mac.set('mac-undo', true);
  assert.deepEqual(saved(storage), ['mac-chrome-new-tab', 'windows-chrome-new-tab', 'mac-undo'], 'open tabs keep each other’s items');
  mac.set('mac-chrome-new-tab', false);
  assert.ok(createFavorites(() => storage).has('windows-chrome-new-tab'));
  assert.ok(!createFavorites(() => storage).has('mac-chrome-new-tab'));
  assert.equal(mac.isSessionOnly(), false);
}
for (const bad of ['', '{', 'null', '7', '"mac-undo"', '{"mac-undo":true}', '[null,3,"gone",["mac-undo"]]']) {
  const storage = memoryStorage(bad);
  const favorites = createFavorites(() => storage);
  assert.ok(ids.every(id => !favorites.has(id)), bad);
  favorites.set('mac-undo', true);
  assert.deepEqual(saved(storage), ['mac-undo'], bad);
}
const blocked = () => { throw new Error('SecurityError'); };
const full = memoryStorage('["mac-redo"]');
full.setItem = () => { throw new Error('QuotaExceededError'); };
for (const getStorage of [blocked, () => null, () => full]) {
  const favorites = createFavorites(getStorage);
  favorites.set('mac-undo', true);
  favorites.set('mac-redo', false);
  favorites.reload();
  assert.ok(favorites.has('mac-undo') && !favorites.has('mac-redo'));
  assert.equal(favorites.isSessionOnly(), true);
}

// Print: filtering is limited to screen styles, and the controls are left out.
const css = read('styles.css');
assert.equal(css.match(/\.filtered-out/g).length, 1);
assert.match(css, /@media screen \{\s*\.filtered-out \{/);
assert.match(css.slice(css.indexOf('@media print')), /\.filters, \.filter-message, \.favorite,[^{]*\{ display: none !important; \}/);

console.log(`OK: ${ids.length} shortcuts, ${languages.length} languages`);
