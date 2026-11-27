(() => {
  'use strict';

  const words = {
    pl: { title:'Skróty na Maca — Mac Shortcuts', titleWindows:'Skróty Windows 11 — Windows Shortcuts', skip:'Przejdź do skrótów', print:'Drukuj', printLabel:'Drukuj skróty', platformNav:'Skróty na komputer', macLabel:'Skróty na Maca', windowsLabel:'Skróty Windows 11', space:'Spacja', then:'potem', hold:'przytrzymaj', or:'lub', source:'Wsparcie Apple', microsoftSource:'Wsparcie Microsoft' },
    en: { title:'Mac Shortcuts', titleWindows:'Windows 11 Shortcuts', skip:'Skip to shortcuts', print:'Print', printLabel:'Print shortcuts', platformNav:'Computer shortcuts', macLabel:'Mac shortcuts', windowsLabel:'Windows 11 shortcuts', space:'Space', then:'then', hold:'hold', or:'or', source:'Apple Support', microsoftSource:'Microsoft Support' },
    sv: { title:'Kortkommandon för Mac', titleWindows:'Kortkommandon för Windows 11', skip:'Gå till kortkommandon', print:'Skriv ut', printLabel:'Skriv ut kortkommandon', platformNav:'Kortkommandon för datorer', macLabel:'Kortkommandon för Mac', windowsLabel:'Kortkommandon för Windows 11', space:'Mellanslag', then:'sedan', hold:'håll ned', or:'eller', source:'Apple Support', microsoftSource:'Microsoft Support' }
  };

  const macGroups = [
    { id:'siri', names:{pl:'Siri i Spotlight',en:'Siri & Spotlight',sv:'Siri och Spotlight'}, items:[
      {keys:['Shift','Command','6'],text:{pl:'Zapytaj Siri o fragment.',en:'Ask Siri about a selection.',sv:'Fråga Siri om en markering.'},note:{pl:'macOS 27 lub nowszy z Siri AI (beta).',en:'macOS 27 or later with Siri AI (beta).',sv:'macOS 27 eller senare med Siri AI (beta).'}},
      {keys:['Shift','Command','SPACE'],text:{pl:'Zapytaj Siri o okno.',en:'Ask Siri about a window.',sv:'Fråga Siri om ett fönster.'}},
      {keys:['HOLD','F5'],text:{pl:'Rozmawiaj głosowo z Siri.',en:'Speak to Siri.',sv:'Prata med Siri.'}},
      {keys:['Command','SPACE','THEN','Command','4'],text:{pl:'Otwórz historię schowka.',en:'Open clipboard history.',sv:'Öppna urklippshistoriken.'}}
    ]},
    { id:'screen', names:{pl:'Zrzuty i nagrywanie',en:'Screenshots & recording',sv:'Skärmbilder och inspelning'}, items:[
      {keys:['Shift','Command','3'],text:{pl:'Zrzut całego ekranu.',en:'Capture the entire screen.',sv:'Ta en bild av hela skärmen.'}},
      {keys:['Shift','Command','4'],text:{pl:'Zrzut wybranego fragmentu.',en:'Capture a selected area.',sv:'Ta en bild av ett område.'}},
      {keys:['Control','Shift','Command','4'],text:{pl:'Zrzut fragmentu do schowka.',en:'Copy a screenshot to clipboard.',sv:'Kopiera en skärmbild till urklipp.'}},
      {keys:['Shift','Command','5'],text:{pl:'Zrzuty i nagrywanie ekranu.',en:'Screenshots and screen recording.',sv:'Skärmbilder och skärminspelning.'}}
    ]},
    { id:'windows', names:{pl:'Okna i aplikacje',en:'Windows & apps',sv:'Fönster och appar'}, source:'https://support.apple.com/guide/mac-help/mchl9674d0b0/mac', items:[
      {keys:['Command','`'],keysByLanguage:{sv:['Command','<']},text:{pl:'Przełącz okna jednej aplikacji.',en:'Switch same-app windows.',sv:'Växla fönster inom appen.'},note:{pl:'Układ US; szwedzki: Command + <.',en:'US keyboard; Swedish: Command + <.',sv:'Svenskt tangentbord; US: Command + `.'}},
      {keys:['Fn','Control','←'],text:{pl:'Przenieś okno na lewo.',en:'Move window to the left.',sv:'Flytta fönstret åt vänster.'}},
      {keys:['Fn','Control','→'],text:{pl:'Przenieś okno na prawo.',en:'Move window to the right.',sv:'Flytta fönstret åt höger.'}},
      {keys:['Fn','Control','Shift','←'],text:{pl:'Ułóż dwa okna obok siebie.',en:'Arrange two windows side by side.',sv:'Ordna två fönster sida vid sida.'},note:{pl:'Aktywne na lewej połowie, drugie na prawej.',en:'Active window on the left half, second on the right.',sv:'Aktivt fönster på vänster halva, det andra på höger.'}},
      {keys:['Fn','Control','C'],text:{pl:'Przenieś okno na środek.',en:'Move window to the center.',sv:'Flytta fönstret till mitten.'}},
      {keys:['Fn','Control','F'],text:{pl:'Wypełnij ekran oknem.',en:'Fill the screen with the window.',sv:'Låt fönstret fylla skärmen.'}}
    ]},
    { id:'finder', names:{pl:'Finder',en:'Finder',sv:'Finder'}, items:[
      {keys:['SPACE'],text:{pl:'Podejrzyj zaznaczony plik.',en:'Preview the selected file.',sv:'Förhandsvisa den markerade filen.'},note:{pl:'Naciśnięcie i przytrzymanie działają inaczej.',en:'A quick press and holding behave differently.',sv:'Ett kort tryck och att hålla ned ger olika resultat.'}},
      {keys:['Shift','Command','N'],text:{pl:'Utwórz nowy folder.',en:'Create a new folder.',sv:'Skapa en ny mapp.'}},
      {keys:['Return'],text:{pl:'Zmień nazwę zaznaczonego pliku.',en:'Rename the selected file.',sv:'Byt namn på markerad fil.'}},
      {keys:['Shift','Command','G'],text:{pl:'Przejdź do folderu.',en:'Go to a folder.',sv:'Gå till en mapp.'}},
      {keys:['Shift','Command','H'],text:{pl:'Otwórz folder domowy.',en:'Open your home folder.',sv:'Öppna hemmappen.'}},
      {keys:['Shift','Command','.'],text:{pl:'Pokaż/ukryj ukryte pliki.',en:'Show/hide hidden files.',sv:'Visa/dölj dolda filer.'}},
      {keys:['Option','Command','V'],text:{pl:'Przenieś skopiowany plik.',en:'Move the copied file.',sv:'Flytta den kopierade filen.'}}
    ]},
    { id:'writing', names:{pl:'Pisanie',en:'Writing',sv:'Skriva'}, items:[
      {keys:['Option','Shift','Command','V'],text:{pl:'Wklej z dopasowaniem stylu.',en:'Paste and match style.',sv:'Klistra in med anpassad stil.'},note:{pl:'Np. Pages, TextEdit.',en:'e.g. Pages, TextEdit.',sv:'T.ex. Pages, Textredigerare.'}},
      {keys:['Shift','Command','V'],text:{pl:'Wklej bez formatowania.',en:'Paste without formatting.',sv:'Klistra in utan formatering.'},note:{pl:'Chrome, Slack, Dokumenty Google.',en:'Chrome, Slack, Google Docs.',sv:'Chrome, Slack, Google Dokument.'}},
      {keys:['Command','Z'],text:{pl:'Cofnij ostatnią czynność.',en:'Undo the last action.',sv:'Ångra senaste åtgärden.'}},
      {keys:['Shift','Command','Z'],text:{pl:'Przywróć cofniętą czynność.',en:'Redo the last action.',sv:'Gör om senaste åtgärden.'}},
      {keys:['Fn','Q'],icon:'notes',text:{pl:'Otwórz szybką notatkę.',en:'Open a Quick Note.',sv:'Öppna en snabbanteckning.'}},
      {keys:['Shift','Command','F'],text:{pl:'Formatuj Markdown w Slacku.',en:'Apply Slack Markdown formatting.',sv:'Formatera Markdown i Slack.'},note:{pl:'Po wklejeniu tekstu.',en:'After pasting text.',sv:'Efter att texten klistrats in.'}}
    ]},
    { id:'chrome', names:{pl:'Chrome',en:'Chrome',sv:'Chrome'}, items:[
      {keys:['Option','Command','←','OR','→'],text:{pl:'Przełącz karty.',en:'Switch tabs.',sv:'Växla flikar.'}},
      {keys:['Command','T'],text:{pl:'Otwórz nową kartę.',en:'Open a new tab.',sv:'Öppna en ny flik.'}},
      {keys:['Command','W'],text:{pl:'Zamknij bieżącą kartę.',en:'Close the current tab.',sv:'Stäng aktuell flik.'}},
      {keys:['Shift','Command','T'],text:{pl:'Przywróć zamkniętą kartę.',en:'Reopen a closed tab.',sv:'Öppna en stängd flik igen.'}},
      {keys:['Command','L'],text:{pl:'Przejdź do paska adresu.',en:'Go to the address bar.',sv:'Gå till adressfältet.'}},
      {keys:['Shift','Command','R'],text:{pl:'Odśwież bez pamięci podręcznej.',en:'Reload without cached content.',sv:'Läs in utan cachelagrat innehåll.'}}
    ]}
  ];

  const windowsGroups = [
    { id:'capture', names:{pl:'Zrzuty i schowek',en:'Screenshots & clipboard',sv:'Skärmbilder och urklipp'}, items:[
      {keys:['Win','Shift','S'],text:{pl:'Zrzut wybranego fragmentu.',en:'Capture a selected area.',sv:'Ta en bild av ett område.'}},
      {keys:['Win','Shift','R'],text:{pl:'Otwórz nagrywanie ekranu.',en:'Open screen recording.',sv:'Öppna skärminspelning.'}},
      {keys:['Win','V'],text:{pl:'Otwórz historię schowka.',en:'Open clipboard history.',sv:'Öppna urklippshistoriken.'},note:{pl:'Włącz przy pierwszym użyciu.',en:'Turn on at first use.',sv:'Aktivera vid första användningen.'}}
    ]},
    { id:'windows-layouts', names:{pl:'Okna i pulpity',en:'Windows & desktops',sv:'Fönster och skrivbord'}, items:[
      {keys:['Win','Z'],text:{pl:'Pokaż układy okien.',en:'Show window layouts.',sv:'Visa fönsterlayouter.'}},
      {keys:['Win','←'],text:{pl:'Przenieś okno na lewo.',en:'Move window to the left.',sv:'Flytta fönstret åt vänster.'}},
      {keys:['Win','→'],text:{pl:'Przenieś okno na prawo.',en:'Move window to the right.',sv:'Flytta fönstret åt höger.'}},
      {keys:['Win','↑'],text:{pl:'Maksymalizuj okno.',en:'Maximize the window.',sv:'Maximera fönstret.'}},
      {keys:['Win','↓'],text:{pl:'Przywróć lub zminimalizuj okno.',en:'Restore or minimize window.',sv:'Återställ eller minimera fönstret.'}},
      {keys:['Win','Shift','←','OR','→'],text:{pl:'Przenieś okno między monitorami.',en:'Move a window between monitors.',sv:'Flytta fönstret mellan skärmar.'}},
      {keys:['Win','Ctrl','D'],text:{pl:'Utwórz nowy pulpit.',en:'Create a virtual desktop.',sv:'Skapa ett virtuellt skrivbord.'}},
      {keys:['Win','Ctrl','←','OR','→'],text:{pl:'Przełącz między pulpitami.',en:'Switch between desktops.',sv:'Växla mellan skrivbord.'}}
    ]},
    { id:'writing', names:{pl:'Pisanie',en:'Writing',sv:'Skriva'}, items:[
      {keys:['Ctrl','Shift','V'],text:{pl:'Wklej bez formatowania.',en:'Paste without formatting.',sv:'Klistra in utan formatering.'},note:{pl:'Chrome, Slack, Dokumenty Google.',en:'Chrome, Slack, Google Docs.',sv:'Chrome, Slack, Google Dokument.'}},
      {keys:['Ctrl','Shift','F'],text:{pl:'Formatuj Markdown w Slacku.',en:'Apply Slack Markdown formatting.',sv:'Formatera Markdown i Slack.'},note:{pl:'Po wklejeniu tekstu.',en:'After pasting text.',sv:'Efter att texten klistrats in.'}}
    ]},
    { id:'explorer', names:{pl:'Eksplorator plików',en:'File Explorer',sv:'Utforskaren'}, items:[
      {keys:['Win','E'],text:{pl:'Otwórz Eksplorator plików.',en:'Open File Explorer.',sv:'Öppna Utforskaren.'}},
      {keys:['Ctrl','Shift','N'],text:{pl:'Utwórz nowy folder.',en:'Create a new folder.',sv:'Skapa en ny mapp.'}},
      {keys:['F2'],text:{pl:'Zmień nazwę zaznaczonego pliku.',en:'Rename the selected file.',sv:'Byt namn på markerad fil.'}}
    ]},
    { id:'system', names:{pl:'System',en:'System',sv:'System'}, source:'https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows', sourceKind:'microsoft', items:[
      {keys:['Win','L'],text:{pl:'Zablokuj komputer.',en:'Lock your computer.',sv:'Lås datorn.'}},
      {keys:['Win','I'],text:{pl:'Otwórz ustawienia.',en:'Open Settings.',sv:'Öppna Inställningar.'}},
      {keys:['Win','D'],text:{pl:'Pokaż lub ukryj pulpit.',en:'Show or hide the desktop.',sv:'Visa eller dölj skrivbordet.'}},
      {keys:['Ctrl','Shift','Esc'],text:{pl:'Otwórz Menedżer zadań.',en:'Open Task Manager.',sv:'Öppna Aktivitetshanteraren.'}},
      {keys:['Win','X'],text:{pl:'Otwórz menu narzędzi systemowych.',en:'Open the Quick Link menu.',sv:'Öppna snabbmenyn för Start.'}},
      {keys:['Win','Ctrl','Shift','B'],text:{pl:'Zresetuj sterownik grafiki.',en:'Reset the graphics driver.',sv:'Starta om grafikdrivrutinen.'},note:{pl:'Przy problemach z obrazem.',en:'For display problems.',sv:'Vid problem med skärmen.'}}
    ]},
    { id:'chrome', names:{pl:'Chrome',en:'Chrome',sv:'Chrome'}, items:[
      {keys:['Ctrl','Tab','OR','Ctrl','Shift','Tab'],text:{pl:'Przełącz karty.',en:'Switch tabs.',sv:'Växla flikar.'}},
      {keys:['Ctrl','T'],text:{pl:'Otwórz nową kartę.',en:'Open a new tab.',sv:'Öppna en ny flik.'}},
      {keys:['Ctrl','W'],text:{pl:'Zamknij bieżącą kartę.',en:'Close the current tab.',sv:'Stäng aktuell flik.'}},
      {keys:['Ctrl','Shift','T'],text:{pl:'Przywróć zamkniętą kartę.',en:'Reopen a closed tab.',sv:'Öppna en stängd flik igen.'}},
      {keys:['Ctrl','L'],text:{pl:'Przejdź do paska adresu.',en:'Go to the address bar.',sv:'Gå till adressfältet.'}},
      {keys:['Ctrl','Shift','R'],text:{pl:'Odśwież bez pamięci podręcznej.',en:'Reload without cached content.',sv:'Läs in utan cachelagrat innehåll.'}}
    ]}
  ];
  const isWindows = document.body.dataset.platform === 'windows';
  const groups = isWindows ? windowsGroups : macGroups;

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

  function render(){
    const t=words[language];
    document.documentElement.lang=language;
    document.title=isWindows ? t.titleWindows : t.title;
    document.querySelectorAll('[data-i18n]').forEach(node=>{const value=t[node.dataset.i18n];if(value!==undefined) node.textContent=value;});
    document.querySelectorAll('[data-aria]').forEach(node=>node.setAttribute('aria-label',t[node.dataset.aria]));
    document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
    document.querySelector('#cards').innerHTML=groups.map(group=>{
      const items=group.items.map(item=>{const note=item.note?`<small class="action-note">${renderText(item.note[language])}</small>`:'';const icon=item.icon?renderIcon(item.icon,'inline-icon'):'';return `<li class="shortcut"><span class="action">${icon}${renderText(item.text[language])}${note}</span>${renderKeys(item.keysByLanguage?.[language] ?? item.keys,language)}</li>`;}).join('');
      const source=group.source?`<a class="external" href="${group.source}" target="_blank" rel="noopener noreferrer">${escapeHTML(group.sourceKind==='microsoft'?t.microsoftSource:t.source)} <span aria-hidden="true">↗</span></a>`:'';
      return `<article class="card" id="${group.id}" aria-labelledby="${group.id}-heading"><h2 id="${group.id}-heading">${renderIcon(sectionIcons[group.id])}<span>${escapeHTML(group.names[language])}</span></h2><ul class="shortcut-list">${items}</ul>${source}</article>`;
    }).join('');
  }
  document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{
    language=button.dataset.language;
    try {localStorage.setItem('mac-shortcuts-language',language);}catch(_){/* local storage is optional */}
    render();
  }));
  document.querySelector('#print-shortcuts').addEventListener('click', () => window.print());
  render();

})();
