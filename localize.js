import romance from './locales/es-fr-pt-it.js';
import eastAsian from './locales/ja-zh.js';
import other from './locales/pl-tr-ru.js';

// Published homepage paths. Other services receive the requested language even
// while they still fall back to another one.
const homepagePaths = new Set(['ko', 'de', 'es', 'ja', 'fr', 'pt', 'it', 'zh', 'pl', 'tr', 'ru']);
const preferenceKey = 'tonalhub-language';
// Languages with a published translation of the grammar and the AI prompt.
const documentLanguages = new Set(['ko', 'de']);

export function normalizeLanguage(tag) {
  const language = tag?.toLowerCase().split('-')[0];
  return language === 'en' || Object.hasOwn(copy, language) ? language : undefined;
}

export function destinationUrl(href, destination, language) {
  const url = new URL(href);
  if (destination === 'homepage') {
    url.pathname = homepagePaths.has(language) ? '/' + language + '/' : '/';
  }
  url.searchParams.set('lang', language);
  return url.href;
}

export const copy = {
  ...romance,
  ...eastAsian,
  ...other,
  de: {
    description: 'Offene Werkzeuge und Dokumente des TonalScript-Projekts: der Editor, TonalPad, ein KI-Prompt, die Grammatik, TonalAcademy mit TonalLibrary sowie TonalLab mit TonalAtlas, Räumlicher Partitur, TonalCrystal und TonalPitch.',
    language: 'Sprache',
    leadBefore: 'Offene Werkzeuge und Dokumente rund um ',
    leadAfter: ', die Textsprache für Musik. Nutze, studiere und erweitere sie unter der Lizenz, die jeweils angegeben ist.',
    script: 'Die Textsprache für Musik und ihre offenen Werkzeuge.',
    scriptLink: 'TonalScript-Website ›',
    academyLink: 'TonalAcademy-Startseite ›',
    labLink: 'TonalLab-Startseite ›',
    labTag: 'Labor',
    spatialName: 'Räumliche Partitur',
    pad: 'Nutze deine Computertastatur als MIDI-Instrument. Spiele Tonstufen und Akkorde nach Funktion (T, S, D, Tp, SP) mit Live-Anzeige der römischen Stufen, nimm die Schritte auf und speichere sie als MIDI-Datei.',
    open: 'Öffnen',
    source: 'Quellcode',
    grammar: 'Grammatik',
    grammarBody: 'Die vollständige Sprache mit Noten, Rhythmus, Akkorden und Funktionen, Notensystemen, Liedtext, Form, Schlagzeug und Gitarren-TAB.',
    read: 'Lesen',
    repository: 'Repository',
    prompt: 'KI-Prompt',
    promptBody: 'Ein Prompt, mit dem ChatGPT, Claude, Gemini und andere Assistenten TonalScript schreiben können.',
    academy: 'Lerne mit TonalScript und bewahre das Gelernte als Skripte auf, die du kopieren und spielen kannst.',
    editorName: 'TonalScript-Editor',
    editorBody: 'Schreibe Musik als Text und sieh sie beim Tippen als Partitur. Spiele sie ab und exportiere sie als MusicXML, MIDI oder PDF.',
    tonalLibraryBody: 'Jedes TonalScript-Stück als Karte: Lieder und Choräle, Bach und Beethoven, Kadenzen, Akkordfolgen, Begleitmuster und Grooves. Durchsuche die Sammlung nach Titel, Komponist, Tonart, Jahr, Form oder Instrument. Hör dir jedes Stück an, lies seine Partitur und öffne es in TonalScript.',
    sourceFiles: 'Quelldateien',
    free: 'Kostenlos',
    lessonsBody: 'Üben mit Partituren: Lies eine Partitur und schreibe sie selbst, hör dir an, was du geschrieben hast, arrangiere es und bewahre es auf. Karten für Notenlesen, Schreiben, Harmonik, Komposition, Improvisation und Gehörbildung.',
    lessonOne: 'Lektion 1 starten',
    library: 'Die Partiturbibliothek als Karte der Tonarten. Jedes Stück ist ein Stern in seiner Tonart: Öffne eines, hör es dir an, verfolge die Harmonie und spiele beim Abspielen auf TonalPad mit. Probiere My Atlas aus: Speichere die Lieder aus der TonalAcademy auf diesem Gerät, spiele sie wieder ab oder übe sie in TonalCrystal in Abschnitten von je zwei Takten.',
    lab: 'Vier kostenlose Werkzeuge, um Musik zu sehen, zu spielen und zu singen. Während ein Stück läuft, spielst du auf TonalPad mit. Die Apps stehen nicht unter einer offenen Lizenz.',
    spatial: 'Ein Musikstück als Bewegung im tonalen Raum. Stimmen bewegen sich über einer Karte der Töne, Farben zeigen die Harmonie innerhalb der Tonart, und das Skript läuft beim Abspielen mit. Schreibe ein Skript oder öffne eine Partitur- oder MIDI-Datei, öffne dann TonalPad und spiele mit.',
    crystal: 'Erkunde den Tonnetz-Raum in 3D mit TonalPad. Spiele Akkorde auf der Tastatur oder auf den Pads am Bildschirm. Die Ansicht folgt ihnen durch einen endlosen Kristall, in dem jeder Akkord eine Lichtspur hinterlässt. Von Akkord zu Akkord werden liegen bleibende Töne eingekreist, und jede Stimme, die sich bewegt, hinterlässt einen beschrifteten Pfeil. Die Oktavlage bestimmt die Höhe. In Chrome oder Edge kannst du auch ein MIDI-Keyboard anschließen. Arpeggiator, Oktavwechsel, Tonleitern und Akkordfarben stehen dabei zur Verfügung.',
    pitch: 'Sing, und deine Melodie wird beim Singen als TonalScript notiert: Tonhöhe, Rhythmus, Tonart und Takte. Sing sie zuerst auf Do-Re-Mi, dann den Text zur selben Melodie. Seite und Liedtexte gibt es in zwölf Sprachen.',
    footerBefore: 'TonalAcademy, TonalLibrary, TonalAtlas, TonalLab und der TonalScript-Editor stehen nicht unter einer offenen Lizenz. „TonalScript“ und „TonalPad“ sind Namen des TonalScript-Projekts. Die Lizenzen gelten nicht für diese Namen oder Logos. Musik schreiben und spielen kannst du im ',
    footerLink: 'TonalScript-Editor',
    footerAfter: '.',
    english: 'Auf Englisch',
    academyNotice: 'Manche Inhalte der Academy werden auf Englisch angezeigt.',
    labNotice: 'Die verfügbaren Sprachen unterscheiden sich je nach Experiment.',
    destinationNotice: 'Die verfügbaren Sprachen unterscheiden sich je nach Dienst. Manche Seiten öffnen sich auf Englisch.',
    crystalTheme: 'Kristall-Design',
    browse: 'Durchsuchen',
  },
  ko: {
    title: '토널허브 — 음악, 언어, 사람',
    hubName: '토널허브',
    sloganMark: '음악 </> 사람',
    slogan: '음악, 언어, 사람',
    description: 'TonalScript 프로젝트의 공개 도구와 문서입니다. 편집기, 토널패드, AI 프롬프트, 문법, 토널라이브러리가 있는 토널아카데미, 토널아틀라스·공간 악보·토널크리스털·토널피치가 있는 토널랩을 소개합니다.',
    language: '언어',
    leadBefore: '음악을 위한 텍스트 언어 ',
    leadAfter: '의 공개 도구와 문서를 모았습니다. 각 자료에 표시된 라이선스에 따라 사용하고 연구하고 발전시킬 수 있습니다.',
    scriptName: 'TonalScript',
    padName: '토널패드',
    academyName: '토널아카데미',
    atlasName: '토널아틀라스',
    tonalLibraryName: '토널라이브러리',
    editorName: 'TonalScript 편집기',
    labName: '토널랩',
    spatialName: '공간 악보',
    crystalName: '토널크리스털',
    scriptLink: 'TonalScript 홈페이지 ›',
    academyLink: '토널아카데미 홈페이지 ›',
    labLink: '토널랩 홈페이지 ›',
    labTag: '실험',
    script: '음악을 위한 텍스트 언어와 그 공개 도구입니다.',
    pad: '컴퓨터 키보드를 MIDI 악기로 사용합니다. 음도와 기능별 화음(T, S, D, Tp, SP)을 연주하면 로마 숫자가 실시간으로 표시됩니다. 연주를 스텝으로 녹음해 MIDI 파일로 저장할 수 있습니다.',
    open: '열기',
    source: '소스 코드',
    grammar: '문법',
    grammarBody: '음표, 리듬, 화음과 화성 기능, 보표, 가사, 형식, 드럼과 기타 TAB까지 언어 전체를 설명합니다.',
    read: '읽기',
    repository: '저장소',
    prompt: 'AI 프롬프트',
    promptBody: 'ChatGPT, Claude, Gemini 등 AI 도우미가 TonalScript를 쓰도록 안내하는 프롬프트입니다.',
    academy: 'TonalScript로 학습하고, 배운 내용을 복사하고 연주할 수 있는 스크립트로 보관합니다.',
    editorBody: '숫자나 C, D, E 같은 음이름으로 음악을 입력하면 입력하는 동안 악보로 표시됩니다. 악보를 재생하고 MusicXML, MIDI, PDF로 내보낼 수 있습니다.',
    tonalLibraryBody: '모든 TonalScript 곡을 카드로 제공합니다. 노래와 찬송가, 바흐와 베토벤, 종지, 화음 진행, 반주 패턴과 그루브를 담았습니다. 조성, 제목, 작곡가, 연도, 형식, 악기별로 찾아볼 수 있으며, 곡을 듣고 악보를 보고 TonalScript에서 열 수 있습니다.',
    sourceFiles: '원본 파일',
    free: '무료',
    lessonsBody: '악보로 연습합니다. 악보를 읽고 직접 쓴 뒤, 쓴 악보를 듣고 편곡해 보관합니다. 독보, 기보, 화성, 작곡, 즉흥 연주, 청음 카드를 제공합니다.',
    lessonOne: '첫 레슨 시작',
    library: '악보 라이브러리를 조성 지도로 보여 줍니다. 모든 곡은 해당 조성에 모인 별입니다. 곡을 열어 듣고, 화성의 흐름을 따라가고, 재생 중에 토널패드로 함께 연주할 수 있습니다. My Atlas에서는 토널아카데미에서 배운 곡을 이 기기에 저장해 다시 재생하거나 토널크리스털에서 두 마디씩 연습할 수 있습니다.',
    lab: '음악을 보고 연주하고 노래하는 무료 도구 네 가지입니다. 곡이 재생되는 동안 토널패드로 함께 연주할 수 있습니다. 이 앱에는 공개 라이선스가 적용되지 않습니다.',
    spatial: '곡 하나를 조성 공간 속의 움직임으로 보여 줍니다. 성부가 음의 지도 위를 움직이고, 조성 안에서 화성의 위치는 색으로, 재생 위치는 스크립트 위에 표시됩니다. 스크립트를 입력하거나 악보·MIDI 파일을 연 뒤 토널패드를 열어 함께 연주합니다.',
    crystal: '토널패드로 톤네츠를 3차원으로 탐색합니다. 토널패드의 키나 화면의 패드로 화음을 연주하면 화면이 끝없는 결정 구조 속을 따라 이동하고, 화음마다 모양이 빛으로 남습니다. 화음이 바뀔 때 공통음은 원으로, 움직이는 성부는 이름이 붙은 화살표로 표시되며, 옥타브가 높으면 화음이 위로 올라갑니다. Chrome이나 Edge에서는 MIDI 키보드를 연결해 연주할 수도 있습니다. 아르페지에이터, 옥타브, 음계, 화음 컬러를 모두 사용할 수 있습니다.',
    pitchName: '토널피치',
    pitch: '노래하면 부르는 동안 선율이 TonalScript로 적힙니다. 음높이, 리듬, 조성, 마디까지 적습니다. 먼저 도레미로 부르고, 같은 곡에 가사를 붙여 부를 수 있습니다. 화면과 가사는 12개 언어를 지원합니다.',
    footerBefore: '토널아카데미, 토널라이브러리, 토널아틀라스, 토널랩과 TonalScript 편집기에는 공개 라이선스가 적용되지 않습니다. "TonalScript"와 "TonalPad"(토널패드)는 TonalScript 프로젝트의 이름이며, 라이선스는 이 이름과 로고에 적용되지 않습니다. 음악을 쓰고 연주하려면 ',
    footerLink: 'TonalScript 편집기',
    footerAfter: '를 사용하십시오.',
    english: '영어 원문',
    academyNotice: '일부 학습 자료는 영어로 제공됩니다.',
    labNotice: '실험에 따라 지원하는 언어가 다릅니다.',
    destinationNotice: '서비스마다 지원 언어가 다릅니다. 일부 페이지는 영어로 열립니다.',
    crystalTheme: '크리스털 테마',
    browse: '악보 찾아보기',
  },
};

if (typeof document !== 'undefined') {
  const requested = normalizeLanguage(new URLSearchParams(location.search).get('lang'));
  let saved;
  try {
    saved = normalizeLanguage(localStorage.getItem(preferenceKey));
    if (requested) localStorage.setItem(preferenceKey, requested);
  } catch {}
  const language = requested ?? saved ?? navigator.languages?.map(normalizeLanguage).find(Boolean) ?? 'en';

  document.documentElement.lang = language;
  document.querySelector('[data-language][aria-current]')?.removeAttribute('aria-current');
  const currentLink = document.querySelector('[data-language="' + language + '"]');
  currentLink.setAttribute('aria-current', 'page');
  document.querySelector('[data-current-language]').textContent = currentLink.textContent;

  const menu = document.querySelector('.lang-menu');
  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  const localized = copy[language];
  if (localized) {
    // Only Korean translates the slogan and the page title; every other language
    // keeps the English "Music </> Human" (owner's decision).
    if (localized.title) document.title = localized.title;
    document.querySelector('meta[name="description"]').content = localized.description;
    document.querySelector('.languages').setAttribute('aria-label', localized.language);
    document.querySelector('.lang-menu summary').title = localized.language;
    for (const element of document.querySelectorAll('[data-copy]')) {
      const value = localized[element.dataset.copy];
      if (value !== undefined) element.textContent = value;
    }
  }

  for (const link of document.querySelectorAll('[data-destination]')) {
    link.href = destinationUrl(link.href, link.dataset.destination, language);
  }

  if (documentLanguages.has(language)) {
    for (const link of document.querySelectorAll('a[href$="/grammar/GRAMMAR.md"], a[href$="/ai/AI_PROMPT.md"]')) {
      link.href = link.href.replace(/\.md$/, '.' + language + '.md');
      const note = link.parentElement.querySelector('[data-copy="english"]');
      if (note) note.hidden = true;
    }
  }
}
