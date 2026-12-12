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
    description: 'Offene Werkzeuge und Dokumente rund um TonalScript sowie Links zu TonalAcademy, TonalLibrary und TonalLab.',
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
    inEditor: 'Im Editor',
    library: 'Öffne, spiele und bearbeite Vorlagen, Eingabebeispiele und fertige Partituren. Im TonalScript-Editor findest du sie unter Menü › Bibliothek.',
    editor: 'Editor öffnen',
    lab: 'Experimente, die Musik räumlich sichtbar machen. Kostenlos zugänglich, in Entwicklung und bisher ohne offene Lizenz.',
    spatial: 'Ein Musikstück als Bewegung im tonalen Raum. Stimmen bewegen sich über einer Karte der Töne, Farben zeigen die Harmonie innerhalb der Tonart, und das Skript läuft beim Abspielen mit. Gib TonalScript ein oder ziehe eine Partitur- oder MIDI-Datei ins Fenster.',
    atlas: 'Musik als Universum. Jedes Stück ist ein Stern in seiner Tonart. Beim Hineinzoomen wird es zum Sonnensystem um den Grundton. Die Tonstufen sind Planeten, deren Umlaufbahnen sich nach dem Halbtonabstand zum Grundton richten. Der Leitton erscheint als Halleyscher Komet ☄. Beim Dominantklang leuchtet Saturns Ring. In der 3D-Ansicht zeigt die Höhe die Oktavlage. Eine kleine leuchtende Partitur zeigt das Stück und markiert die aktuelle Spielposition.',
    crystal: 'Erkunde den Tonnetz-Raum in 3D mit TonalPad. Spiele Akkorde auf der Tastatur oder auf den Pads am Bildschirm. Die Ansicht folgt ihnen durch einen endlosen Kristall, in dem jeder Akkord eine Lichtspur hinterlässt. Gemeinsame Töne sind umringt, und Pfeile zeigen die Bewegung jeder Stimme. Die Oktavlage bestimmt die Höhe. In Chrome oder Edge kannst du auch ein MIDI-Keyboard anschließen. Arpeggiator, Oktavwechsel, Tonleitern und Akkordfarben stehen dabei zur Verfügung.',
    footerBefore: 'TonalAcademy, TonalLibrary, TonalLab und der TonalScript-Editor stehen nicht unter einer offenen Lizenz. „TonalScript“ und „TonalPad“ sind Namen des TonalScript-Projekts. Die Lizenzen gelten nicht für diese Namen oder Logos. Musik schreiben und spielen kannst du im ',
    footerLink: 'TonalScript-Editor',
    footerAfter: '.',
    english: 'Auf Englisch',
    academyNotice: 'Die Inhalte der Academy sind teilweise auf Englisch verfügbar.',
    labNotice: 'Die Sprache der Experimente kann von der Hub-Sprache abweichen.',
  },
  ko: {
    description: 'TonalScript의 공개 도구와 문서, TonalAcademy, TonalLibrary, TonalLab을 한곳에서 만나보세요.',
    language: '언어',
    leadBefore: '음악을 글로 쓰는 언어 ',
    leadAfter: '의 공개 도구와 문서입니다. 각 항목의 라이선스에 따라 사용하고 살펴보거나 새로운 작업에 활용할 수 있습니다.',
    script: '음악을 글로 쓰는 언어와 함께 쓰는 공개 도구입니다.',
    pad: '컴퓨터 키보드를 MIDI 악기처럼 사용합니다. 음계의 음과 화성 기능(T, S, D, Tp, DD)을 연주하며 로마 숫자 표기를 확인하고, 입력을 기록해 MIDI로 저장할 수 있습니다.',
    open: '열기',
    source: '소스 코드',
    grammar: '문법',
    grammarBody: '음표와 리듬, 화음과 화성 기능, 보표, 가사, 곡의 구조, 드럼, 기타 TAB의 전체 문법입니다.',
    read: '읽기',
    repository: '저장소',
    prompt: 'AI 프롬포트',
    promptBody: 'ChatGPT, Claude, Gemini 등 AI가 TonalScript로 악보를 작성할 수 있도록 안내하는 프롬포트입니다.',
    academy: '레슨과 악보 자료실에서 TonalScript를 배웁니다.',
    free: '무료',
    lessons: '레슨',
    lessonsBody: '실제 악보를 바꿔 보며 TonalScript와 화성을 배웁니다. 레슨, 코드 읽기, 악보 퍼즐은 같은 엔진으로 입력을 확인하고 재생합니다.',
    lessonOne: '첫 레슨 시작',
    inEditor: '편집기에서 사용',
    library: '템플릿, 입력 예제, 완성 악보를 열어 재생하고 편집할 수 있습니다. TonalScript 편집기의 메뉴 → 악보 자료실에서 열 수 있습니다.',
    editor: '편집기 열기',
    lab: '음악을 공간으로 표현하는 실험입니다. 무료로 열 수 있으며 개발 중입니다. 현재 공개 라이선스는 없습니다.',
    spatial: '곡이 조성 공간에서 움직이는 모습을 보여줍니다. 성부는 음의 지도 위에서 움직이고, 색은 조성 안에서 화음의 위치를 나타내며, 스크립트는 재생 위치를 따라갑니다. TonalScript를 입력하거나 악보·MIDI 파일을 끌어다 놓아 내 음악을 볼 수 있습니다.',
    atlas: '음악을 우주처럼 탐색합니다. 각 곡은 조성별로 모인 별이며, 가까이 다가가면 으뜸음 주위를 도는 행성계가 됩니다. 각 음계 차수를 행성으로 표현하고 으뜸음과의 반음 거리에 따라 궤도를 정합니다. 이끎음은 핼리 혜성 ☄으로 나타나고 딸림화음에서는 토성의 고리가 밝아집니다. 3D에서는 옥타브에 따라 행성의 높이가 달라집니다. 작은 발광 악보가 곡 전체와 현재 재생 위치를 보여줍니다.',
    crystal: 'TonalPad로 3차원 Tonnetz를 탐색합니다. 키보드나 화면 패드로 화음을 연주하면 화면이 끝없이 이어진 결정 속을 이동하고, 화음은 빛의 형태로 남습니다. 유지되는 음은 원으로, 움직이는 성부는 화살표로 표시하며, 옥타브에 따라 화음의 높이가 달라집니다. Chrome 또는 Edge에서는 MIDI 키보드를 연결할 수 있습니다. 아르페지에이터, 옥타브, 음계, 화음 색상도 사용할 수 있습니다.',
    footerBefore: 'TonalAcademy, TonalLibrary, TonalLab과 TonalScript 편집기에는 공개 라이선스가 적용되지 않습니다. TonalScript와 TonalPad는 프로젝트 이름이며 라이선스는 이 이름과 로고에 적용되지 않습니다. 음악을 쓰고 연주하려면 ',
    footerLink: 'TonalScript 편집기',
    footerAfter: '를 여십시오.',
    english: '영어 문서',
    academyNotice: 'Academy의 일부 콘텐츠는 영어로 표시됩니다.',
    labNotice: '실험별로 제공되는 화면 언어가 다를 수 있습니다.',
  },
};
document.documentElement.lang = language;
document.querySelector('[data-language][aria-current]')?.removeAttribute('aria-current');
const current = document.querySelector('[data-language="' + language + '"]');
current.setAttribute('aria-current', 'page');
const localized = copy[language];
if (localized) {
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
