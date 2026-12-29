(() => {
  'use strict';

  // macLink and windowsLink start with the visible link text, which stays English in every language.
  const words = {
    pl: { title:'Skróty na Maca — Mac Shortcuts', titleWindows:'Skróty Windows 11 — Windows Shortcuts', skip:'Przejdź do skrótów', print:'Drukuj', printLabel:'Drukuj skróty', platformNav:'Skróty na komputer', macLabel:'Skróty na Maca', windowsLabel:'Skróty Windows 11', macLink:'Mac shortcuts — Skróty na Maca', windowsLink:'Windows shortcuts — Skróty Windows 11', space:'Spacja', then:'potem', hold:'przytrzymaj', or:'lub', source:'Wsparcie Apple', microsoftSource:'Wsparcie Microsoft',
      searchLabel:'Szukaj skrótów', favoritesOnly:'Tylko ulubione', showAll:'Pokaż wszystkie skróty', results:'Widoczne: {shown} z {total}', favorite:'Ulubione: {action}',
      noMatches:'Brak pasujących skrótów. Wpisz inną czynność, aplikację lub klawisz.', noFavorites:'Nie masz jeszcze ulubionych na tej stronie. Wybierz gwiazdkę obok skrótu, aby go dodać.', noFavoriteMatches:'Żaden ulubiony skrót nie pasuje do wyszukiwania.',
      sessionOnly:'Ta przeglądarka nie może zapisać ulubionych. Znikną po opuszczeniu lub odświeżeniu strony.' },
    en: { title:'Mac Shortcuts', titleWindows:'Windows 11 Shortcuts', skip:'Skip to shortcuts', print:'Print', printLabel:'Print shortcuts', platformNav:'Computer shortcuts', macLabel:'Mac shortcuts', windowsLabel:'Windows 11 shortcuts', macLink:'Mac shortcuts', windowsLink:'Windows shortcuts', space:'Space', then:'then', hold:'hold', or:'or', source:'Apple Support', microsoftSource:'Microsoft Support',
      searchLabel:'Search shortcuts', favoritesOnly:'Favorites only', showAll:'Show all shortcuts', results:'Showing {shown} of {total}', favorite:'Favorite: {action}',
      noMatches:'No matching shortcuts. Try another action, app or key.', noFavorites:'No favorites on this page yet. Select the star next to a shortcut to add it.', noFavoriteMatches:'No favorites match your search.',
      sessionOnly:'This browser can’t save favorites. They will be lost when you leave or reload this page.' },
    sv: { title:'Kortkommandon för Mac', titleWindows:'Kortkommandon för Windows 11', skip:'Gå till kortkommandon', print:'Skriv ut', printLabel:'Skriv ut kortkommandon', platformNav:'Kortkommandon för datorer', macLabel:'Kortkommandon för Mac', windowsLabel:'Kortkommandon för Windows 11', macLink:'Mac shortcuts — Kortkommandon för Mac', windowsLink:'Windows shortcuts — Kortkommandon för Windows 11', space:'Mellanslag', then:'sedan', hold:'håll ned', or:'eller', source:'Apple Support', microsoftSource:'Microsoft Support',
      searchLabel:'Sök kortkommandon', favoritesOnly:'Endast favoriter', showAll:'Visa alla kortkommandon', results:'Visar {shown} av {total}', favorite:'Favorit: {action}',
      noMatches:'Inga kortkommandon matchar. Prova en annan åtgärd, app eller tangent.', noFavorites:'Inga favoriter på den här sidan ännu. Välj stjärnan bredvid ett kortkommando för att lägga till det.', noFavoriteMatches:'Inga favoriter matchar sökningen.',
      sessionOnly:'Webbläsaren kan inte spara favoriter. De försvinner när du lämnar eller laddar om sidan.' }
  };

  const macGroups = [
    { id:'siri', names:{pl:'Siri i Spotlight',en:'Siri & Spotlight',sv:'Siri och Spotlight'}, items:[
      {id:'mac-siri-selection',keys:['Shift','Command','6'],text:{pl:'Zapytaj Siri o fragment.',en:'Ask Siri about a selection.',sv:'Fråga Siri om en markering.'},note:{pl:'macOS 27+, włączona Siri AI (beta) i obsługiwany język.',en:'macOS 27+ with Siri AI (beta) enabled and a supported language.',sv:'macOS 27+ med Siri AI (beta) aktiverat och ett språk som stöds.'}},
      {id:'mac-siri-window',keys:['Shift','Command','SPACE'],text:{pl:'Zapytaj Siri o okno.',en:'Ask Siri about a window.',sv:'Fråga Siri om ett fönster.'},note:{pl:'macOS 27+, włączona Siri AI (beta) i obsługiwany język.',en:'macOS 27+ with Siri AI (beta) enabled and a supported language.',sv:'macOS 27+ med Siri AI (beta) aktiverat och ett språk som stöds.'}},
      {id:'mac-siri-voice',keys:['HOLD','F5'],text:{pl:'Rozmawiaj głosowo z Siri.',en:'Speak to Siri.',sv:'Prata med Siri.'}},
      {id:'mac-clipboard-history',keywords:'schowek',keys:['Command','SPACE','THEN','Command','4'],text:{pl:'Otwórz historię schowka.',en:'Open clipboard history.',sv:'Öppna urklippshistoriken.'},note:{pl:'macOS 26+. W razie pytania włącz historię schowka.',en:'macOS 26+. Enable clipboard history if prompted.',sv:'macOS 26+. Aktivera urklippshistoriken om du tillfrågas.'}}
    ]},
    { id:'screen', keywords:'screenshot skärmdump', names:{pl:'Zrzuty i nagrywanie',en:'Screenshots & recording',sv:'Skärmbilder och inspelning'}, items:[
      {id:'mac-screenshot-full',keys:['Shift','Command','3'],text:{pl:'Zrzut całego ekranu.',en:'Capture the entire screen.',sv:'Ta en bild av hela skärmen.'}},
      {id:'mac-screenshot-area',keys:['Shift','Command','4'],text:{pl:'Zrzut wybranego fragmentu.',en:'Capture a selected area.',sv:'Ta en bild av ett område.'}},
      {id:'mac-screenshot-area-clipboard',keywords:'schowek',keys:['Control','Shift','Command','4'],text:{pl:'Zrzut fragmentu do schowka.',en:'Copy a screenshot to clipboard.',sv:'Kopiera en skärmbild till urklipp.'}},
      {id:'mac-screenshot-tools',keys:['Shift','Command','5'],text:{pl:'Zrzuty i nagrywanie ekranu.',en:'Screenshots and screen recording.',sv:'Skärmbilder och skärminspelning.'}}
    ]},
    { id:'windows', names:{pl:'Okna i aplikacje',en:'Windows & apps',sv:'Fönster och appar'}, source:'https://support.apple.com/guide/mac-help/mchl9674d0b0/mac', items:[
      {id:'mac-switch-app-windows',keywords:'okno',keys:['Command','`'],keysByLanguage:{sv:['Command','<']},text:{pl:'Przełącz okna jednej aplikacji.',en:'Switch same-app windows.',sv:'Växla fönster inom appen.'},note:{pl:'Układ US; szwedzki: Command + <.',en:'US keyboard; Swedish: Command + <.',sv:'Svenskt tangentbord; US: Command + `.'}},
      {id:'mac-window-left',keys:['Fn','Control','←'],text:{pl:'Przenieś okno na lewo.',en:'Move window to the left.',sv:'Flytta fönstret åt vänster.'}},
      {id:'mac-window-right',keys:['Fn','Control','→'],text:{pl:'Przenieś okno na prawo.',en:'Move window to the right.',sv:'Flytta fönstret åt höger.'}},
      {id:'mac-windows-side-by-side',keywords:'okno',keys:['Fn','Control','Shift','←'],text:{pl:'Ułóż dwa okna obok siebie.',en:'Arrange two windows side by side.',sv:'Ordna två fönster sida vid sida.'},note:{pl:'Aktywne na lewej połowie, drugie na prawej.',en:'Active window on the left half, second on the right.',sv:'Aktivt fönster på vänster halva, det andra på höger.'}},
      {id:'mac-window-center',keys:['Fn','Control','C'],text:{pl:'Przenieś okno na środek.',en:'Move window to the center.',sv:'Flytta fönstret till mitten.'}},
      {id:'mac-window-fill',keys:['Fn','Control','F'],text:{pl:'Wypełnij ekran oknem.',en:'Fill the screen with the window.',sv:'Låt fönstret fylla skärmen.'}}
    ]},
    { id:'finder', names:{pl:'Finder',en:'Finder',sv:'Finder'}, items:[
      {id:'mac-finder-preview',keys:['SPACE'],text:{pl:'Podejrzyj zaznaczony plik.',en:'Preview the selected file.',sv:'Förhandsvisa den markerade filen.'},note:{pl:'Naciśnięcie i przytrzymanie działają inaczej.',en:'A quick press and holding behave differently.',sv:'Ett kort tryck och att hålla ned ger olika resultat.'}},
      {id:'mac-finder-new-folder',keys:['Shift','Command','N'],text:{pl:'Utwórz nowy folder.',en:'Create a new folder.',sv:'Skapa en ny mapp.'}},
      {id:'mac-finder-rename',keys:['Return'],text:{pl:'Zmień nazwę zaznaczonego pliku.',en:'Rename the selected file.',sv:'Byt namn på markerad fil.'}},
      {id:'mac-finder-go-to-folder',keys:['Shift','Command','G'],text:{pl:'Przejdź do folderu.',en:'Go to a folder.',sv:'Gå till en mapp.'}},
      {id:'mac-finder-home',keys:['Shift','Command','H'],text:{pl:'Otwórz folder domowy.',en:'Open your home folder.',sv:'Öppna hemmappen.'}},
      {id:'mac-finder-hidden-files',keys:['Shift','Command','.'],text:{pl:'Pokaż/ukryj ukryte pliki.',en:'Show/hide hidden files.',sv:'Visa/dölj dolda filer.'}},
      {id:'mac-finder-move-file',keys:['Option','Command','V'],text:{pl:'Przenieś skopiowany plik.',en:'Move the copied file.',sv:'Flytta den kopierade filen.'}}
    ]},
    { id:'writing', names:{pl:'Pisanie',en:'Writing',sv:'Skriva'}, items:[
      {id:'mac-paste-match-style',keys:['Option','Shift','Command','V'],text:{pl:'Wklej z dopasowaniem stylu.',en:'Paste and match style.',sv:'Klistra in med anpassad stil.'},note:{pl:'Np. Pages, TextEdit.',en:'e.g. Pages, TextEdit.',sv:'T.ex. Pages, Textredigerare.'}},
      {id:'mac-paste-plain',keys:['Shift','Command','V'],text:{pl:'Wklej bez formatowania.',en:'Paste without formatting.',sv:'Klistra in utan formatering.'},note:{pl:'Chrome, Slack, Dokumenty Google.',en:'Chrome, Slack, Google Docs.',sv:'Chrome, Slack, Google Dokument.'}},
      {id:'mac-undo',keys:['Command','Z'],text:{pl:'Cofnij ostatnią czynność.',en:'Undo the last action.',sv:'Ångra senaste åtgärden.'}},
      {id:'mac-redo',keys:['Shift','Command','Z'],text:{pl:'Przywróć cofniętą czynność.',en:'Redo the last action.',sv:'Gör om senaste åtgärden.'}},
      {id:'mac-quick-note',keywords:'notatka',keys:['Fn','Q'],icon:'notes',text:{pl:'Otwórz szybką notatkę.',en:'Open a Quick Note.',sv:'Öppna en snabbanteckning.'}},
      {id:'mac-slack-markdown',keys:['Shift','Command','F'],text:{pl:'Formatuj Markdown w Slacku.',en:'Apply Slack Markdown formatting.',sv:'Formatera Markdown i Slack.'},note:{pl:'Po wklejeniu tekstu.',en:'After pasting text.',sv:'Efter att texten klistrats in.'}}
    ]},
    { id:'chrome', names:{pl:'Chrome',en:'Chrome',sv:'Chrome'}, items:[
      {id:'mac-chrome-switch-tabs',keywords:'karta',keys:['Option','Command','←','OR','→'],text:{pl:'Przełącz karty.',en:'Switch tabs.',sv:'Växla flikar.'}},
      {id:'mac-chrome-new-tab',keywords:'karta',keys:['Command','T'],text:{pl:'Otwórz nową kartę.',en:'Open a new tab.',sv:'Öppna en ny flik.'}},
      {id:'mac-chrome-close-tab',keywords:'karta',keys:['Command','W'],text:{pl:'Zamknij bieżącą kartę.',en:'Close the current tab.',sv:'Stäng aktuell flik.'}},
      {id:'mac-chrome-reopen-tab',keywords:'karta',keys:['Shift','Command','T'],text:{pl:'Przywróć zamkniętą kartę.',en:'Reopen a closed tab.',sv:'Öppna en stängd flik igen.'}},
      {id:'mac-chrome-address-bar',keys:['Command','L'],text:{pl:'Przejdź do paska adresu.',en:'Go to the address bar.',sv:'Gå till adressfältet.'}},
      {id:'mac-chrome-hard-reload',keys:['Shift','Command','R'],text:{pl:'Odśwież bez pamięci podręcznej.',en:'Reload without cached content.',sv:'Läs in utan cachelagrat innehåll.'}}
    ]}
  ];

  const windowsGroups = [
    { id:'capture', names:{pl:'Zrzuty i schowek',en:'Screenshots & clipboard',sv:'Skärmbilder och urklipp'}, items:[
      {id:'windows-screenshot-area',keywords:'screenshot skärmdump',keys:['Win','Shift','S'],text:{pl:'Zrzut wybranego fragmentu.',en:'Capture a selected area.',sv:'Ta en bild av ett område.'}},
      {id:'windows-screen-recording',keys:['Win','Shift','R'],text:{pl:'Otwórz nagrywanie ekranu.',en:'Open screen recording.',sv:'Öppna skärminspelning.'}},
      {id:'windows-clipboard-history',keywords:'schowek',keys:['Win','V'],text:{pl:'Otwórz historię schowka.',en:'Open clipboard history.',sv:'Öppna urklippshistoriken.'},note:{pl:'Włącz przy pierwszym użyciu.',en:'Turn on at first use.',sv:'Aktivera vid första användningen.'}}
    ]},
    { id:'windows-layouts', names:{pl:'Okna i pulpity',en:'Windows & desktops',sv:'Fönster och skrivbord'}, items:[
      {id:'windows-snap-layouts',keywords:'okno',keys:['Win','Z'],text:{pl:'Pokaż układy okien.',en:'Show window layouts.',sv:'Visa fönsterlayouter.'}},
      {id:'windows-window-left',keys:['Win','←'],text:{pl:'Przenieś okno na lewo.',en:'Move window to the left.',sv:'Flytta fönstret åt vänster.'}},
      {id:'windows-window-right',keys:['Win','→'],text:{pl:'Przenieś okno na prawo.',en:'Move window to the right.',sv:'Flytta fönstret åt höger.'}},
      {id:'windows-window-maximize',keys:['Win','↑'],text:{pl:'Maksymalizuj okno.',en:'Maximize the window.',sv:'Maximera fönstret.'}},
      {id:'windows-window-restore-minimize',keys:['Win','↓'],text:{pl:'Przywróć lub zminimalizuj okno.',en:'Restore or minimize window.',sv:'Återställ eller minimera fönstret.'}},
      {id:'windows-window-other-monitor',keys:['Win','Shift','←','OR','→'],text:{pl:'Przenieś okno między monitorami.',en:'Move a window between monitors.',sv:'Flytta fönstret mellan skärmar.'}},
      {id:'windows-desktop-new',keys:['Win','Ctrl','D'],text:{pl:'Utwórz nowy pulpit.',en:'Create a virtual desktop.',sv:'Skapa ett virtuellt skrivbord.'}},
      {id:'windows-desktop-switch',keys:['Win','Ctrl','←','OR','→'],text:{pl:'Przełącz między pulpitami.',en:'Switch between desktops.',sv:'Växla mellan skrivbord.'}}
    ]},
    { id:'writing', names:{pl:'Pisanie',en:'Writing',sv:'Skriva'}, items:[
      {id:'windows-paste-plain',keys:['Ctrl','Shift','V'],text:{pl:'Wklej bez formatowania.',en:'Paste without formatting.',sv:'Klistra in utan formatering.'},note:{pl:'Chrome, Slack, Dokumenty Google.',en:'Chrome, Slack, Google Docs.',sv:'Chrome, Slack, Google Dokument.'}},
      {id:'windows-slack-markdown',keys:['Ctrl','Shift','F'],text:{pl:'Formatuj Markdown w Slacku.',en:'Apply Slack Markdown formatting.',sv:'Formatera Markdown i Slack.'},note:{pl:'Po wklejeniu tekstu.',en:'After pasting text.',sv:'Efter att texten klistrats in.'}}
    ]},
    { id:'explorer', names:{pl:'Eksplorator plików',en:'File Explorer',sv:'Utforskaren'}, items:[
      {id:'windows-explorer-open',keys:['Win','E'],text:{pl:'Otwórz Eksplorator plików.',en:'Open File Explorer.',sv:'Öppna Utforskaren.'}},
      {id:'windows-explorer-new-folder',keys:['Ctrl','Shift','N'],text:{pl:'Utwórz nowy folder.',en:'Create a new folder.',sv:'Skapa en ny mapp.'}},
      {id:'windows-explorer-rename',keys:['F2'],text:{pl:'Zmień nazwę zaznaczonego pliku.',en:'Rename the selected file.',sv:'Byt namn på markerad fil.'}}
    ]},
    { id:'system', names:{pl:'System',en:'System',sv:'System'}, source:'https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows', sourceKind:'microsoft', items:[
      {id:'windows-lock',keys:['Win','L'],text:{pl:'Zablokuj komputer.',en:'Lock your computer.',sv:'Lås datorn.'}},
      {id:'windows-settings',keys:['Win','I'],text:{pl:'Otwórz ustawienia.',en:'Open Settings.',sv:'Öppna Inställningar.'}},
      {id:'windows-show-desktop',keys:['Win','D'],text:{pl:'Pokaż lub ukryj pulpit.',en:'Show or hide the desktop.',sv:'Visa eller dölj skrivbordet.'}},
      {id:'windows-task-manager',keys:['Ctrl','Shift','Esc'],text:{pl:'Otwórz Menedżer zadań.',en:'Open Task Manager.',sv:'Öppna Aktivitetshanteraren.'}},
      {id:'windows-quick-link-menu',keys:['Win','X'],text:{pl:'Otwórz menu narzędzi systemowych.',en:'Open the Quick Link menu.',sv:'Öppna snabbmenyn för Start.'}},
      {id:'windows-graphics-reset',keys:['Win','Ctrl','Shift','B'],text:{pl:'Zresetuj sterownik grafiki.',en:'Reset the graphics driver.',sv:'Starta om grafikdrivrutinen.'},note:{pl:'Przy problemach z obrazem.',en:'For display problems.',sv:'Vid problem med skärmen.'}}
    ]},
    { id:'chrome', names:{pl:'Chrome',en:'Chrome',sv:'Chrome'}, items:[
      {id:'windows-chrome-switch-tabs',keywords:'karta',keys:['Ctrl','Tab','OR','Ctrl','Shift','Tab'],text:{pl:'Przełącz karty.',en:'Switch tabs.',sv:'Växla flikar.'}},
      {id:'windows-chrome-new-tab',keywords:'karta',keys:['Ctrl','T'],text:{pl:'Otwórz nową kartę.',en:'Open a new tab.',sv:'Öppna en ny flik.'}},
      {id:'windows-chrome-close-tab',keywords:'karta',keys:['Ctrl','W'],text:{pl:'Zamknij bieżącą kartę.',en:'Close the current tab.',sv:'Stäng aktuell flik.'}},
      {id:'windows-chrome-reopen-tab',keywords:'karta',keys:['Ctrl','Shift','T'],text:{pl:'Przywróć zamkniętą kartę.',en:'Reopen a closed tab.',sv:'Öppna en stängd flik igen.'}},
      {id:'windows-chrome-address-bar',keys:['Ctrl','L'],text:{pl:'Przejdź do paska adresu.',en:'Go to the address bar.',sv:'Gå till adressfältet.'}},
      {id:'windows-chrome-hard-reload',keys:['Ctrl','Shift','R'],text:{pl:'Odśwież bez pamięci podręcznej.',en:'Reload without cached content.',sv:'Läs in utan cachelagrat innehåll.'}}
    ]}
  ];

  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sectionIcons = {
    siri:'siri', screen:'screenshots', windows:'window-layout', finder:'finder',
    writing:'writing', chrome:'chrome', capture:'clipboard',
    'windows-layouts':'windows', explorer:'folder', system:'settings'
  };
  // Decorative images accompany the existing labels in every language.
  const renderIcon = (name, className='section-icon') => {
    const extension = name==='siri'||name==='finder' ? 'png' : 'svg';
    return `<img class="${className} icon-${name}" src="./assets/icons/${name}.${extension}" width="28" height="28" alt="" aria-hidden="true" decoding="async">`;
  };
  const inlineApps = {Chrome:'chrome',Slack:'slack',Slacku:'slack','Google Docs':'docs','Dokumenty Google':'docs','Google Dokument':'docs'};
  const renderText = value => escapeHTML(value).replace(/\b(Chrome|Slacku?|Google Docs|Dokumenty Google|Google Dokument)\b/g,
    name => `<span class="app-name">${renderIcon(inlineApps[name],'inline-icon')}${name}</span>`);
  // Stable identities keep the same key colour across platforms and translations.
  const keyFamilies = {
    Command:'command', Shift:'shift', Control:'control', Ctrl:'control',
    Option:'option', Alt:'option', Fn:'fn', SPACE:'space', Win:'system',
    '←':'arrow', '→':'arrow', '↑':'arrow', '↓':'arrow'
  };
  const arrowNames = {
    en:{'←':'Left arrow','→':'Right arrow','↑':'Up arrow','↓':'Down arrow'},
    pl:{'←':'Strzałka w lewo','→':'Strzałka w prawo','↑':'Strzałka w górę','↓':'Strzałka w dół'},
    sv:{'←':'Vänsterpil','→':'Högerpil','↑':'Uppåtpil','↓':'Nedåtpil'}
  };
  const renderKeys = (keys, language) => {
    const t=words[language];
    const steps=[{connector:'',held:false,keys:[]}];
    for(let i=0;i<keys.length;i++){
      const key=keys[i], step=steps[steps.length-1];
      if(key==='HOLD'){step.held=true;continue;}
      if(key==='THEN'||key==='OR'){
        steps.push({connector:key==='THEN'?t.then:t.or,held:false,keys:[]});
        continue;
      }
      // Shared modifiers stay with both arrows, rather than leaving a lone arrow.
      if(keyFamilies[key]==='arrow'&&keys[i+1]==='OR'&&keyFamilies[keys[i+2]]==='arrow'){
        step.keys.push([key,keys[i+2]]);i+=2;
      }else step.keys.push(key);
    }
    const keyName=key=>key==='SPACE'?t.space:key;
    const spokenName=key=>arrowNames[language][key]||keyName(key);
    const keycap=key=>`<kbd data-key-family="${keyFamilies[key]||'plain'}">${escapeHTML(keyName(key))}</kbd>`;
    const labels=[];
    const html=steps.map(step=>{
      const variants=step.keys.reduce((items,key)=>items.flatMap(item=>(Array.isArray(key)?key:[key]).map(choice=>[...item,choice])),[[]]);
      const label=variants.map(variant=>variant.map(spokenName).join(' + ')).join(` ${t.or} `);
      labels.push([step.connector,step.held?t.hold:'',label].filter(Boolean).join(' '));
      const chord=step.keys.map(key=>Array.isArray(key)
        ?`<span class="key-choice">${key.map(keycap).join('<span class="key-divider">/</span>')}</span>`
        :keycap(key)).join('<span class="plus">+</span>');
      const connector=step.connector?`<span class="sequence-label">${escapeHTML(step.connector)}</span>`:'';
      const held=step.held?`<span class="sequence-label">${escapeHTML(t.hold)}</span>`:'';
      return `<span class="key-step">${connector}<span class="key-chord">${held}${chord}</span></span>`;
    }).join('');
    return `<span class="keyseq" role="group" aria-label="${escapeHTML(labels.join(', '))}"><span class="keyseq-visual" aria-hidden="true">${html}</span></span>`;
  };

  // Alternative names and symbols people type for the displayed keys.
  const keyAliases = {
    Command:'cmd ⌘', Shift:'⇧', Control:'ctrl ⌃ ^', Ctrl:'control ⌃ ^', Option:'opt alt ⌥', Alt:'option ⌥',
    Win:'windows ⊞', SPACE:'space ␣', Return:'enter ↵ ⏎', Esc:'escape ⎋', Tab:'⇥', Fn:'globe 🌐'
  };
  const keysFor = (item, language) => item.keysByLanguage?.[language] ?? item.keys;
  const toWords = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ł/g,'l')
    .replace(/[“”„"()]/g,' ').replace(/[⌘⇧⌃⌥⊞␣↵⏎⎋⇥🌐←→↑↓]/gu,' $& ').split(/[\s+/–—-]+/)
    .map(word=>word.length>1?word.replace(/[.,;:!?…]+$/,''):word).filter(Boolean);
  const searchWords = (group, item, language) => {
    const t=words[language], connectors={THEN:t.then,OR:t.or,HOLD:t.hold}, keys=[], text=[];
    for(const key of keysFor(item,language)){
      if(connectors[key]) text.push(connectors[key]);
      else keys.push(key==='SPACE'?t.space:key,keyAliases[key]??'',arrowNames[language][key]??'');
    }
    text.push(item.text[language],item.note?.[language]??'',group.names[language],group.keywords??'',item.keywords??'');
    const keyWords=toWords(keys.join(' '));
    return {keyWords,all:[...keyWords,...toWords(text.join(' '))]};
  };
  // Returns the IDs that match every search term, in any order.
  const findShortcuts = (groups, language, query) => {
    const terms=toWords(query);
    const entries=groups.flatMap(group=>group.items.map(item=>({id:item.id,...searchWords(group,item,language)})));
    // A single character means that exact key: the T in "Ctrl Shift T" must not match every word with a t.
    const matches=(entry,term)=>[...term].length===1?entry.keyWords.includes(term)
      :entry.all.some(word=>term.length===2?word.startsWith(term):word.includes(term));
    let found=entries.filter(entry=>terms.every(term=>matches(entry,term)));
    // The first letter of a word should not flash an empty page while typing.
    if(!found.length&&terms.length===1&&[...terms[0]].length===1) found=entries.filter(entry=>entry.all.some(word=>word.startsWith(terms[0])));
    return new Set(found.map(entry=>entry.id));
  };

  const favoritesKey = 'useful-shortcuts-favorites';
  const knownIds = new Set([...macGroups,...windowsGroups].flatMap(group=>group.items.map(item=>item.id)));
  // Both pages share one list of IDs. If a write fails, the list lives in memory until the page closes.
  const createFavorites = getStorage => {
    const read=()=>{
      try{
        const stored=JSON.parse(getStorage().getItem(favoritesKey));
        return new Set(Array.isArray(stored)?stored.filter(id=>knownIds.has(id)):[]);
      }catch(_){return new Set();}
    };
    let ids=read(), sessionOnly=false;
    const reload=()=>{if(!sessionOnly) ids=read();};
    return {
      has:id=>ids.has(id),
      isSessionOnly:()=>sessionOnly,
      reload,
      set(id,favorite){
        reload(); // Another tab may have changed the list.
        if(favorite) ids.add(id); else ids.delete(id);
        try{getStorage().setItem(favoritesKey,JSON.stringify([...ids]));sessionOnly=false;}catch(_){sessionOnly=true;}
      }
    };
  };

  // tools/check.mjs runs this file in Node, where there is no page to render.
  if(typeof document==='undefined'){
    globalThis.usefulShortcuts={words,macGroups,windowsGroups,findShortcuts,createFavorites,favoritesKey};
    return;
  }

  const isWindows = document.body.dataset.platform === 'windows';
  const groups = isWindows ? windowsGroups : macGroups;
  const renderStar = (item, t) => `<button class="favorite" type="button" data-favorite="${item.id}" aria-pressed="false" aria-label="${escapeHTML(fill(t.favorite,{action:item.text[language].replace(/\.$/,'')}))}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.600l6.200-.9z"/></svg></button>`;
  function detectLanguage() {
    const preferred = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    for (const locale of preferred) {
      if (typeof locale !== 'string') continue;
      const base = locale.toLowerCase().split(/[-_]/)[0];
      if (Object.hasOwn(words, base)) return base;
    }
    return 'en';
  }
  let language=detectLanguage();
  try {const stored=localStorage.getItem('mac-shortcuts-language');if(Object.hasOwn(words,stored)) language=stored;}catch(_){/* local storage is optional */}

  const favorites=createFavorites(()=>localStorage);
  let favoritesOnly=false;
  const cards=document.querySelector('#cards');
  const searchInput=document.querySelector('#search');
  const favoritesToggle=document.querySelector('#favorites-only');
  const showAll=document.querySelector('#show-all');
  const fill=(text,values)=>text.replace(/\{(\w+)\}/g,(_,name)=>values[name]);

  // Rows are only marked here. The class works in screen styles alone, so print always has every row.
  function updateView(){
    const t=words[language], searching=searchInput.value.trim()!=='';
    const found=findShortcuts(groups,language,searchInput.value);
    const rows=[...cards.querySelectorAll('.shortcut')];
    let shown=0, favoriteCount=0;
    rows.forEach(row=>{
      const star=row.querySelector('.favorite'), favorite=favorites.has(star.dataset.favorite);
      const visible=found.has(star.dataset.favorite)&&(!favoritesOnly||favorite);
      star.setAttribute('aria-pressed',String(favorite));
      row.classList.toggle('filtered-out',!visible);
      shown+=visible; favoriteCount+=favorite;
    });
    cards.querySelectorAll('.card').forEach(card=>card.classList.toggle('filtered-out',!card.querySelector('.shortcut:not(.filtered-out)')));
    favoritesToggle.setAttribute('aria-pressed',String(favoritesOnly));
    showAll.hidden=!searching&&!favoritesOnly;
    document.querySelector('#result-count').textContent=showAll.hidden?'':fill(t.results,{shown,total:rows.length});
    document.querySelector('#empty-message').textContent=shown?'':favoritesOnly?(favoriteCount?t.noFavoriteMatches:t.noFavorites):t.noMatches;
    document.querySelector('#storage-message').textContent=favorites.isSessionOnly()?t.sessionOnly:'';
  }

  function render(){
    const t=words[language];
    document.documentElement.lang=language;
    document.title=isWindows ? t.titleWindows : t.title;
    document.querySelectorAll('[data-i18n]').forEach(node=>{const value=t[node.dataset.i18n];if(value!==undefined) node.textContent=value;});
    document.querySelectorAll('[data-aria]').forEach(node=>node.setAttribute('aria-label',t[node.dataset.aria]));
    document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
    cards.innerHTML=groups.map(group=>{
      const items=group.items.map(item=>{const note=item.note?`<small class="action-note">${renderText(item.note[language])}</small>`:'';const icon=item.icon?renderIcon(item.icon,'inline-icon'):'';return `<li class="shortcut"><span class="action">${icon}${renderText(item.text[language])}${note}</span>${renderKeys(keysFor(item,language),language)}${renderStar(item,t)}</li>`;}).join('');
      const source=group.source?`<a class="external" href="${group.source}" target="_blank" rel="noopener noreferrer">${escapeHTML(group.sourceKind==='microsoft'?t.microsoftSource:t.source)} <span aria-hidden="true">↗</span></a>`:'';
      return `<article class="card" id="${group.id}" aria-labelledby="${group.id}-heading"><h2 id="${group.id}-heading">${renderIcon(sectionIcons[group.id])}<span>${escapeHTML(group.names[language])}</span></h2><ul class="shortcut-list">${items}</ul>${source}</article>`;
    }).join('');
    updateView();
  }
  document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{
    language=button.dataset.language;
    try {localStorage.setItem('mac-shortcuts-language',language);}catch(_){/* local storage is optional */}
    render();
  }));
  document.querySelector('#print-shortcuts').addEventListener('click', () => window.print());
  searchInput.addEventListener('input',updateView);
  searchInput.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||event.isComposing||!searchInput.value) return;
    event.preventDefault();
    searchInput.value='';
    updateView();
  });
  favoritesToggle.addEventListener('click',()=>{favoritesOnly=!favoritesOnly;updateView();});
  showAll.addEventListener('click',()=>{
    searchInput.value='';
    favoritesOnly=false;
    updateView();
    searchInput.focus(); // This button is now hidden, so focus needs a new place.
  });
  cards.addEventListener('click',event=>{
    const star=event.target.closest('.favorite');
    if(!star) return;
    const visibleStars=()=>[...cards.querySelectorAll('.shortcut:not(.filtered-out) .favorite')];
    const position=visibleStars().indexOf(star);
    favorites.set(star.dataset.favorite,star.getAttribute('aria-pressed')!=='true');
    updateView();
    if(star.closest('.filtered-out')){
      const left=visibleStars();
      (left[position]??left.at(-1)??favoritesToggle).focus();
    }
  });
  // Fires when another tab changes the stored list.
  window.addEventListener('storage',event=>{
    if(event.key!==null&&event.key!==favoritesKey) return;
    favorites.reload();
    updateView();
  });
  render();

})();
