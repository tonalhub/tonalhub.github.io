import romance from './locales/es-fr-pt-it.js';
import eastAsian from './locales/ja-zh.js';
import other from './locales/pl-tr-ru.js';

// Published homepage paths. Other services receive the requested language even
// while they still fall back to another one.
const homepagePaths = new Set(['ko', 'de', 'es', 'ja', 'fr', 'pt', 'it', 'zh', 'pl', 'tr', 'ru']);
const preferenceKey = 'tonalhub-language';
// Languages with a published translation of the grammar and the AI prompt.
const documentLanguages = new Set(['ko', 'de', 'es', 'ja', 'fr', 'pt', 'it', 'zh', 'pl', 'tr', 'ru']);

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
    description: '토널스크립트 편집기와 도구, 토널아카데미 레슨, 악보 자료실과 토널랩 실험을 한곳에서 만나 보세요.',
    language: '언어',
    leadBefore: '음악을 글로 쓰는 ',
    leadAfter: '의 공개 도구와 문서를 모았습니다. 자료마다 표시된 라이선스에 따라 활용할 수 있습니다.',
    scriptName: '토널스크립트',
    padName: '토널패드',
    academyName: '토널아카데미',
    atlasName: '토널아틀라스',
    tonalLibraryName: '토널라이브러리',
    editorName: '토널스크립트 편집기',
    labName: '토널랩',
    spatialName: '공간 악보',
    crystalName: '토널크리스털',
    scriptLink: '홈페이지 ›',
    academyLink: '아카데미 홈 ›',
    labLink: '실험실 홈 ›',
    labTag: '실험',
    script: '음악을 글로 쓰는 토널스크립트의 편집기, 공개 도구와 문서입니다.',
    pad: '컴퓨터 키보드로 음계의 각 음과 기능별 화음(T, S, D, Tp, SP)을 연주해 보세요. 화음을 로마 숫자로 바로 확인하고, 연주를 녹음해 MIDI 파일로 저장할 수 있습니다.',
    open: '열기',
    source: '소스 코드',
    grammar: '문법',
    grammarBody: '음표와 리듬, 화음과 화성 기능부터 보표, 가사, 곡의 짜임, 드럼과 기타 TAB까지 토널스크립트 문법을 설명합니다.',
    read: '읽기',
    repository: '저장소',
    prompt: 'AI 프롬포트',
    promptBody: 'ChatGPT, Claude, Gemini 등에 이 프롬포트를 붙여 넣고 토널스크립트로 악보를 써 달라고 요청하세요.',
    academy: '토널스크립트로 악보를 읽고 쓰는 법을 익히고, 배운 내용을 스크립트로 저장해 다시 열거나 연주할 수 있습니다.',
    editorBody: '숫자나 C, D, E 같은 음이름을 입력하면 악보가 바로 표시됩니다. 악보를 재생하고 MusicXML, MIDI, PDF로 내보낼 수 있습니다.',
    tonalLibraryBody: '민요와 찬송가부터 바흐와 베토벤, 종지와 반주 예제까지 모았습니다. 조성, 제목, 작곡가, 연도, 형식, 악기별로 정리해 볼 수 있습니다. 곡을 듣고 악보를 확인하거나 편집기에서 열 수 있습니다.',
    sourceFiles: '원본 파일',
    free: '무료',
    lessonsBody: '악보를 읽고 직접 써 보세요. 작성한 악보를 듣고 편곡한 뒤 저장할 수 있습니다. 독보, 기보, 화성, 작곡, 즉흥 연주, 청음 실습을 제공합니다.',
    lessonOne: '첫 레슨 시작',
    library: '악보를 조성별로 찾아보세요. 지도에서 별을 누르면 곡을 듣고 화성의 흐름을 살펴볼 수 있습니다. 토널패드로 함께 연주하거나, 아카데미에서 배운 곡을 내 아틀라스에 저장해 토널크리스털에서 두 마디씩 연습할 수 있습니다.',
    lab: '악보와 화음을 공간에 펼쳐 보고 노래를 악보로 적는 무료 실험 네 가지입니다. 곡에 맞춰 토널패드로 연주할 수 있습니다. 실험 도구에는 공개 라이선스가 적용되지 않습니다.',
    spatial: '곡을 재생하면 성부가 음의 지도 위를 움직입니다. 화음의 역할은 색으로, 재생 위치는 스크립트 위에 표시됩니다. 스크립트를 직접 쓰거나 악보·MIDI 파일을 연 뒤 토널패드로 함께 연주해 보세요.',
    crystal: '건반이나 화면의 토널패드로 화음을 연주하면 입체 음 관계 지도(Tonnetz)에 화음 모양이 빛으로 남습니다. 이어지는 음은 원으로, 성부가 움직인 방향은 화살표로 표시됩니다. 옥타브는 높이로 구분합니다. Chrome이나 Edge에서는 MIDI 키보드를 연결할 수 있으며, 아르페지에이터와 음계·화음 설정도 쓸 수 있습니다.',
    pitchName: '토널피치',
    pitch: '노래하면 부르는 동안 선율이 TonalScript로 적힙니다. 음높이, 리듬, 조성, 마디까지 적습니다. 먼저 도레미로 부르고, 같은 곡에 가사를 붙여 부를 수 있습니다. 화면과 가사는 12개 언어를 지원합니다.',
    footerBefore: '토널아카데미, 토널라이브러리, 토널아틀라스, 토널랩과 편집기는 공개 라이선스로 제공되지 않습니다. 공개 도구와 문서의 라이선스는 토널스크립트와 토널패드의 이름 및 로고에 적용되지 않습니다. 악보를 쓰거나 연주하려면 ',
    footerLink: '토널스크립트 편집기',
    footerAfter: '를 열어 보세요.',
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
      link.hreflang = language === 'pt' ? 'pt-BR' : language === 'zh' ? 'zh-CN' : language;
      const note = link.parentElement.querySelector('[data-copy="english"]');
      if (note) note.hidden = true;
    }
  }
}
