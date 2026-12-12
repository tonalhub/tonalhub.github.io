const languages = new Set(['en', 'de', 'ko']);
const choice = new URLSearchParams(location.search).get('lang');
let saved;
try { saved = localStorage.getItem('tonalhub-language'); } catch {}
const browser = navigator.languages?.map(tag => tag.split('-')[0]).find(tag => languages.has(tag));
const language = languages.has(choice) ? choice : languages.has(saved) ? saved : browser ?? 'en';
if (languages.has(choice)) {
  try { localStorage.setItem('tonalhub-language', choice); } catch {}
}

const copy = {
  de: {
    description: 'Offene Werkzeuge und Dokumente rund um TonalScript sowie Links zu TonalAcademy, TonalAtlas und TonalLab.',
    language: 'Sprache',
    leadBefore: 'Offene Werkzeuge und Dokumente rund um ',
    leadAfter: ', die Textsprache für Musik. Die jeweilige Lizenz regelt die Nutzung und Weiterentwicklung.',
    script: 'Die Textsprache für Musik und ihre offenen Werkzeuge.',
    pad: 'Nutze deine Computertastatur als MIDI-Instrument. Spiele Tonstufen und Funktionsakkorde (T, S, D, Tp, DD) mit römischen Stufenbezeichnungen in Echtzeit, zeichne die Eingabe auf und exportiere sie als MIDI-Datei.',
    open: 'Öffnen',
    source: 'Quellcode',
    grammar: 'Grammatik',
    grammarBody: 'Die vollständige Sprache mit Noten, Rhythmus, Akkorden und Funktionen, Notensystemen, Liedtext, Form, Schlagzeug und Gitarren-TAB.',
    read: 'Lesen',
    repository: 'Repository',
    prompt: 'KI-Prompt',
    promptBody: 'Ein Prompt, mit dem ChatGPT, Claude, Gemini und andere Assistenten TonalScript schreiben können.',
    academy: 'Lerne mit TonalScript in Lektionen und mit Partituren aus der Bibliothek.',
    free: 'Kostenlos',
    lessons: 'Lektionen',
    lessonsBody: 'Lerne TonalScript und Harmonielehre, indem du echte Partituren veränderst. Dieselbe Engine prüft und spielt deine Eingaben in Lektionen, beim Akkordlesen und in Notenrätseln.',
    lessonOne: 'Lektion 1 starten',
    libraryTag: 'Bibliothek',
    library: 'Entdecke Partituren, Lektionen und Übungsmaterial in der Academy-Bibliothek. Lade eine Datei herunter oder öffne eine Partitur in TonalScript.',
    openLibrary: 'Bibliothek öffnen',
    atlasName: 'Experiment zur Tonartenkarte',
    lab: 'Experimente, die Musik räumlich sichtbar machen. Kostenlos zugänglich, in Entwicklung und bisher ohne offene Lizenz.',
    spatial: 'Ein Musikstück als Bewegung im tonalen Raum. Stimmen bewegen sich über einer Karte der Töne, Farben zeigen die Harmonie innerhalb der Tonart, und das Skript läuft beim Abspielen mit. Gib TonalScript ein oder ziehe eine Partitur- oder MIDI-Datei ins Fenster.',
    atlas: 'Musik als Universum. Jedes Stück ist ein Stern in seiner Tonart. Beim Hineinzoomen wird es zum Sonnensystem um den Grundton. Die Tonstufen sind Planeten, deren Umlaufbahnen sich nach dem Halbtonabstand zum Grundton richten. Der Leitton erscheint als Halleyscher Komet ☄. Beim Dominantklang leuchtet Saturns Ring. In der 3D-Ansicht zeigt die Höhe die Oktavlage. Eine kleine leuchtende Partitur zeigt das Stück und markiert die aktuelle Spielposition.',
    crystal: 'Erkunde den Tonnetz-Raum in 3D mit TonalPad. Spiele Akkorde auf der Tastatur oder auf den Pads am Bildschirm. Die Ansicht folgt ihnen durch einen endlosen Kristall, in dem jeder Akkord eine Lichtspur hinterlässt. Gemeinsame Töne sind umringt, und Pfeile zeigen die Bewegung jeder Stimme. Die Oktavlage bestimmt die Höhe. In Chrome oder Edge kannst du auch ein MIDI-Keyboard anschließen. Arpeggiator, Oktavwechsel, Tonleitern und Akkordfarben stehen dabei zur Verfügung.',
    footerBefore: 'TonalAcademy, TonalAtlas, TonalLab und der TonalScript-Editor stehen nicht unter einer offenen Lizenz. „TonalScript“ und „TonalPad“ sind Namen des TonalScript-Projekts. Die Lizenzen gelten nicht für diese Namen oder Logos. Musik schreiben und spielen kannst du im ',
    footerLink: 'TonalScript-Editor',
    footerAfter: '.',
    english: 'Auf Englisch',
    academyNotice: 'Die Inhalte der Academy sind teilweise auf Englisch verfügbar.',
    labNotice: 'Die Sprache der Experimente kann von der Hub-Sprache abweichen.',
  },
  ko: {
    title: '토날 허브 — 음악, 언어, 사람',
    hubName: '토날 허브',
    slogan: '음악, 언어, 사람',
    description: '토날스크립트로 음악을 쓰고, 토날 아카데미에서 배우고, 토날 랩에서 소리를 새로운 방식으로 만나 보세요.',
    language: '언어',
    leadBefore: '음악을 글로 쓰는 ',
    leadAfter: '의 도구와 문서를 모았습니다. 자료마다 붙은 이용 조건을 확인하고, 배우거나 새 작업에 활용해 보세요.',
    scriptName: '토날스크립트',
    padName: '토날패드',
    academyName: '토날 아카데미',
    libraryName: '토날 아틀라스',
    labName: '토날 랩',
    spatialName: '공간 악보',
    atlasName: '조성 지도 실험',
    crystalName: '토날 크리스털',
    scriptLink: '홈페이지 ›',
    academyLink: '아카데미로 이동 ›',
    labLink: '실험실로 이동 ›',
    labTag: '실험',
    mit: '엠아이티 라이선스',
    cc: '저작자 표시 4.0',
    script: '음악을 글로 쓰는 언어와 함께 쓰는 공개 도구입니다.',
    pad: '컴퓨터 키보드를 미디 악기처럼 써 보세요. 음과 화음을 연주하면 화성 기능을 로마 숫자로 보여 줍니다. 연주를 기록해 미디 파일로 저장할 수도 있습니다.',
    open: '열기',
    source: '소스 코드',
    grammar: '문법',
    grammarBody: '음표와 리듬부터 화음과 화성 기능, 보표, 가사, 곡의 짜임, 드럼, 기타 타브 악보까지 살펴보세요.',
    read: '읽기',
    repository: '문서 저장소',
    prompt: '인공지능 프롬포트',
    promptBody: '인공지능 도우미가 토날스크립트 문법에 맞춰 악보를 쓰도록 돕는 안내문입니다.',
    academy: '실제 악보를 읽고 바꾸며 토날스크립트와 화성을 배워 보세요.',
    free: '무료',
    lessons: '레슨',
    lessonsBody: '악보를 직접 고치며 음표와 화음을 익힙니다. 코드 읽기와 악보 퍼즐에도 같은 연주 엔진을 써서 입력한 대로 들을 수 있습니다.',
    lessonOne: '첫 레슨 시작하기',
    libraryTag: '악보 자료실',
    library: '아카데미 악보 자료실에서 악보, 레슨, 연습 자료를 찾아보세요. 파일을 내려받거나 토날스크립트에서 악보를 열 수 있습니다.',
    openLibrary: '악보 자료실 열기',
    lab: '음악을 공간으로 옮겨 보는 실험입니다. 누구나 무료로 열어 볼 수 있으며, 아직 개발 중입니다.',
    spatial: '성부가 음의 지도 위를 움직이고, 색은 화음이 조성 안에서 어디쯤 있는지 보여 줍니다. 재생하면 스크립트도 함께 따라갑니다. 스크립트를 직접 쓰거나 악보·미디 파일을 끌어다 놓아 내 곡을 공간에서 살펴보세요.',
    atlas: '곡마다 조성별로 모인 별이 하나씩 있습니다. 별에 다가가면 으뜸음이 태양이 되고, 음계의 음들이 그 주위를 돕니다. 이끎음은 핼리 혜성, 딸림음은 고리가 빛나는 토성으로 나타납니다. 입체 보기에서는 옥타브에 따라 행성의 높이가 달라지고, 작은 빛 악보가 재생 위치를 보여 줍니다.',
    crystal: '토날패드로 입체 음 관계 지도를 탐색해 보세요. 건반이나 화면 패드로 화음을 연주하면 화음 모양이 빛으로 남습니다. 그대로 울리는 음에는 원이 생기고, 움직이는 성부는 화살표로 이어집니다. 크롬이나 엣지에서 미디 키보드를 연결할 수 있습니다.',
    footerBefore: '토날 아카데미, 토날 아틀라스, 토날 랩과 편집기는 공개 라이선스 대상에 포함되지 않습니다. 토날스크립트와 토날패드의 이름 및 로고에도 도구·문서의 라이선스가 적용되지 않습니다. 음악을 쓰고 연주하려면 ',
    footerLink: '토날스크립트 편집기',
    footerAfter: '를 열어 보세요.',
    english: '전문은 영어로 제공',
    academyNotice: '일부 학습 자료에는 영어 원문이 함께 나옵니다.',
    labNotice: '실험에 따라 일부 분석 결과는 영어로 표시됩니다.',
  },
};
document.documentElement.lang = language;
document.querySelector('[data-language][aria-current]')?.removeAttribute('aria-current');
const current = document.querySelector('[data-language="' + language + '"]');
current.setAttribute('aria-current', 'page');
const localized = copy[language];
if (localized) {
  if (localized.title) document.title = localized.title;
  if (language === 'ko') {
    for (const [code, label] of [['en', '영어'], ['de', '독일어']]) {
      const link = document.querySelector('[data-language="' + code + '"]');
      link.textContent = label;
      link.lang = 'ko';
    }
  }
  document.querySelector('meta[name="description"]').content = localized.description;
  document.querySelector('.languages').setAttribute('aria-label', localized.language);
  for (const element of document.querySelectorAll('[data-copy]')) {
    if (localized[element.dataset.copy]) element.textContent = localized[element.dataset.copy];
  }
}

for (const link of document.querySelectorAll('[data-destination]')) {
  const url = new URL(link.href);
  if (link.dataset.destination === 'homepage') {
    url.pathname = language === 'en' ? '/' : '/' + language + '/';
  } else {
    url.searchParams.set('lang', language);
  }
  link.href = url.href;
}
