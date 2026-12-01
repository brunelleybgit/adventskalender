const TESTMODUS=false;
const inhalte = [
  'Schön, dass es dich gibt. Mach den Dezember zu deinem Fest!',
  'Mut heißt: Es tun, auch wenn die Knie weich sind. Du schaffst das!',
  'Atme tief durch. Heute darfst du einfach mal gut zu dir sein.',
  'Schau, was du schon alles gemeistert hast. Sei stolz auf dich!',
  'Perfekt ist langweilig. Deine Ecken und Kanten machen dich besonders.',
  'Das schönste Geschenk heute? Ein echtes Lächeln und Zeit für dich.',
  'Geht eine Tür zu, öffnet sich irgendwo ein Fenster. Bleib neugierig!',
  'Finde heute drei kleine Dinge, für die du dankbar bist.',
  'Du bist die Hauptrolle in deinem Leben, nicht der Statist.',
  'Kein großer Plan nötig. Ein kleiner mutiger Schritt reicht heute.',
  'Vergleiche dich nicht. Dein Tempo ist genau richtig.',
  'Lachen ist Kurzurlaub für die Seele. Gönn dir heute eine Portion!',
  'Ein „Nein“ zu anderen ist oft ein wichtiges „Ja“ zu dir selbst.',
  'Das Leben ist kein Problem, sondern ein Abenteuer. Genieß es!',
  'Du trägst so viel Licht in dir, knips es heute wieder an.',
  'Fehler sind keine Sackgassen, sondern wertvolle Wegweiser.',
  'Du musst dich für niemanden verbiegen. Du bist genau richtig so.',
  'Fang heute mit dem kleinsten Schritt für deinen größten Traum an.',
  'Auch hinter grauen Wolken scheint die Sonne. Deine Zuversicht kehrt zurück!',
  'Du hast bisher 100 % deiner schweren Tage überlebt. Du bist stark!',
  'Ab heute wird es wieder heller. Das Licht kommt immer zurück.',
  'Nimm heute das Tempo raus. Das Glück wartet nicht im Sprint.',
  'Für jemanden da draußen bist du heute ein echter Lichtblick.',
  'Frohe Weihnachten! Wärme, Liebe und Frieden für dich, du hast es verdient.'
];
const kalender = document.getElementById('kalender');
const meldung = document.getElementById('meldung');
const SCHLUESSEL = 'adventskalender.geoeffnet';
let geoeffnet = JSON.parse(localStorage.getItem(SCHLUESSEL) || '[]');
function istFrei(tag) {
  if (TESTMODUS) return true;
  const heute = new Date();
  return heute.getMonth() === 11 && tag <= heute.getDate();
}
function zeigeInhalt(tag, knopf) {
  knopf.textContent = inhalte[tag - 1];
  knopf.classList.add('offen');
}

function oeffne(tag, knopf) {
  if (!istFrei(tag)) {
    meldung.textContent = 'Türchen ' + tag + ' kann erst am ' + tag + '. Dezember geöffnet werden.';
    return;
  }
  if (knopf.classList.contains('offen')) {
    knopf.textContent = tag;
    knopf.classList.remove('offen');
    geoeffnet = geoeffnet.filter(t => t !== tag);
    localStorage.setItem(SCHLUESSEL, JSON.stringify(geoeffnet));
    return;
  }
zeigeInhalt(tag, knopf);
  meldung.textContent = '';
  if (!geoeffnet.includes(tag)) {
    geoeffnet.push(tag);
    localStorage.setItem(SCHLUESSEL, JSON.stringify(geoeffnet));
  }
} 

for(let tag=1;tag<=24;tag++){
  const knopf = document.createElement('button');
  knopf.textContent=tag;
  if (!istFrei(tag)) {
    knopf.classList.add('gesperrt');
  }
  if (geoeffnet.includes(tag) && istFrei(tag)) {
    zeigeInhalt(tag, knopf);
  }
  knopf.addEventListener('click', () => oeffne(tag, knopf));
  const eintrag = document.createElement('li');
  eintrag.appendChild(knopf);
  kalender.appendChild(eintrag);
}
