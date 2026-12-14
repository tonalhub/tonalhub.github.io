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
    pad: 'Nutze deine Computertastatur als MIDI-Instrument. Spiele Tonstufen und Funktionsakkorde (T, S, D, Tp, SP) mit römischen Stufenbezeichnungen in Echtzeit, zeichne die Eingabe auf und exportiere sie als MIDI-Datei.',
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
    tonalLibraryBody: 'Jedes TonalScript-Stück als Karte: Lieder und Choräle, Bach und Beethoven, Kadenzen, Akkordfolgen, Begleitmuster und Grooves. Ordne die Regale nach Tonart, Titel, Komponist, Jahr, Form oder Instrument; hör jedes Stück, lies die Partitur und öffne es in TonalScript.',
    sourceFiles: 'Quelldateien',
    free: 'Kostenlos',
    lessonsBody: 'Üben mit Partituren: Lies eine Partitur und schreibe sie selbst, hör dir an, was du geschrieben hast, arrangiere es und bewahre es auf. Karten für Notenlesen, Schreiben, Harmonik, Komposition, Improvisation und Gehörbildung.',
    lessonOne: 'Lektion 1 starten',
    library: 'Die Partiturbibliothek als Karte der Tonarten. Jedes Stück ist ein Stern in seiner Tonart: Öffne eines, hör es dir an, verfolge die Harmonie und spiele beim Abspielen auf TonalPad mit. Probiere My Atlas aus: Speichere die Lieder aus der TonalAcademy auf diesem Gerät, spiele sie wieder ab oder übe sie in TonalCrystal zwei Takte nach dem anderen.',
    lab: 'Drei kostenlose Werkzeuge, um Musik im Raum zu sehen und zu spielen. Während ein Stück läuft, spielst du auf TonalPad mit. Die Apps stehen nicht unter einer offenen Lizenz.',
    spatial: 'Ein Musikstück als Bewegung im tonalen Raum. Stimmen bewegen sich über einer Karte der Töne, Farben zeigen die Harmonie innerhalb der Tonart, und das Skript läuft beim Abspielen mit. Schreibe ein Skript oder öffne eine Partitur- oder MIDI-Datei, öffne dann TonalPad und spiele mit.',
    crystal: 'Erkunde den Tonnetz-Raum in 3D mit TonalPad. Spiele Akkorde auf der Tastatur oder auf den Pads am Bildschirm. Die Ansicht folgt ihnen durch einen endlosen Kristall, in dem jeder Akkord eine Lichtspur hinterlässt. Gemeinsame Töne sind umringt, und Pfeile zeigen die Bewegung jeder Stimme. Die Oktavlage bestimmt die Höhe. In Chrome oder Edge kannst du auch ein MIDI-Keyboard anschließen. Arpeggiator, Oktavwechsel, Tonleitern und Akkordfarben stehen dabei zur Verfügung.',
    footerBefore: 'TonalAcademy, TonalLibrary, TonalAtlas, TonalLab und der TonalScript-Editor stehen nicht unter einer offenen Lizenz. „TonalScript“ und „TonalPad“ sind Namen des TonalScript-Projekts. Die Lizenzen gelten nicht für diese Namen oder Logos. Musik schreiben und spielen kannst du im ',
    footerLink: 'TonalScript-Editor',
    footerAfter: '.',
    english: 'Auf Englisch',
    academyNotice: 'Die Inhalte der Academy sind teilweise auf Englisch verfügbar.',
    labNotice: 'Die Sprache der Experimente kann von der Hub-Sprache abweichen.',
    crystalTheme: 'Kristall-Design',
    browse: 'Durchsuchen',
    startLink: 'Spiele deinen ersten Akkord mit TonalPad ›',
    startNote: 'Öffnet sich im Browser. Ohne Anmeldung, ohne Installation.',
  },
  ko: {
    title: '토널허브 — 음악, 언어, 사람',
    hubName: '토널허브',
    slogan: '음악, 언어, 사람',
    description: '토널스크립트로 음악을 쓰고, 토널아카데미에서 배우고, 토널랩에서 소리를 새로운 방식으로 만나 보세요.',
    language: '언어',
    leadBefore: '음악을 글로 쓰는 ',
    leadAfter: '의 도구와 문서를 모았습니다. 자료마다 붙은 이용 조건을 확인하고, 배우거나 새 작업에 활용해 보세요.',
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
    prompt: '인공지능 프롬프트',
    promptBody: '인공지능 도우미가 토널스크립트 문법에 맞춰 악보를 쓰도록 돕는 안내문입니다.',
    academy: '실제 악보를 읽고 바꾸며 토널스크립트와 화성을 배우고, 배운 것은 복사하고 연주할 수 있는 스크립트로 남겨 두세요.',
    editorBody: '음악을 텍스트로 쓰면 쓰는 대로 악보가 됩니다. 연주해 보고 MusicXML, MIDI, PDF로 내보내세요.',
    tonalLibraryBody: '토널스크립트로 쓴 모든 곡을 카드로 모았습니다. 노래와 찬송가, 바흐와 베토벤, 종지, 코드 진행, 반주 패턴과 그루브. 조성, 이름, 작곡가, 연도, 형식, 악기별로 서가를 정리하고, 어느 곡이든 들어 보고 악보를 읽고 토널스크립트에서 열어 보세요.',
    sourceFiles: '원본 파일',
    free: '무료',
    lessonsBody: '악보로 연습합니다. 악보를 읽고 직접 써 본 뒤, 쓴 것을 듣고 편곡해 간직하세요. 악보 읽기, 쓰기, 화성, 작곡, 즉흥 연주, 청음 카드가 있습니다.',
    lessonOne: '첫 레슨 시작하기',
    library: '악보 자료실을 조성의 지도로 펼쳤습니다. 곡마다 제 조성 자리에 별로 모여 있습니다. 곡을 열어 듣고 화성의 흐름을 따라가며, 재생 중에 토널패드로 함께 연주해 보세요. My Atlas를 체험해 보세요. 토널아카데미에서 배운 곡을 이 기기에 저장해 두고, 다시 재생하거나 토널크리스털에서 두 마디씩 연습할 수 있습니다.',
    lab: '음악을 공간에서 보고 연주하는 무료 도구 세 가지입니다. 곡이 재생되는 동안 토널패드로 함께 연주할 수 있습니다. 공개 라이선스 대상은 아닙니다.',
    spatial: '성부가 음의 지도 위를 움직이고, 색은 화음이 조성 안에서 어디쯤 있는지 보여 줍니다. 재생하면 스크립트도 함께 따라갑니다. 스크립트를 쓰거나 악보·미디 파일을 연 뒤, 토널패드를 열어 함께 연주해 보세요.',
    crystal: '토널패드로 입체 음 관계 지도를 탐색해 보세요. 건반이나 화면 패드로 화음을 연주하면 화음 모양이 빛으로 남습니다. 그대로 울리는 음에는 원이 생기고, 움직이는 성부는 화살표로 이어집니다. 크롬이나 엣지에서 미디 키보드를 연결할 수 있습니다.',
    footerBefore: '토널아카데미, 토널라이브러리, 토널아틀라스, 토널랩과 편집기는 공개 라이선스 대상에 포함되지 않습니다. 토널스크립트와 토널패드의 이름 및 로고에도 도구·문서의 라이선스가 적용되지 않습니다. 음악을 쓰고 연주하려면 ',
    footerLink: '토널스크립트 편집기',
    footerAfter: '를 열어 보세요.',
    english: '전문은 영어로 제공',
    academyNotice: '일부 학습 자료에는 영어 원문이 함께 나옵니다.',
    labNotice: '실험에 따라 일부 분석 결과는 영어로 표시됩니다.',
    crystalTheme: '크리스털 테마',
    browse: '둘러보기',
    startLink: '토널패드로 첫 화음 연주하기 ›',
    startNote: '브라우저에서 바로 열립니다. 로그인도 설치도 필요 없습니다.',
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
