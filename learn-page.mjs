/**
 * 「배우기」: 개념 목록 `/learn/`과 개념 페이지 `/learn/<개념>/`. 내용은 `learn/<slug>.mjs`.
 * 틀(SITE-UX-PLAN 5절, OPTICS-SITE 3절): 브레드크럼 → 사이드바(순서와 현재 위치) → H1·부제 →
 * 한 줄 정의(답변 엔진 인용용) → 대상·시간·준비물·교육과정 → 본문(실험·설명·게임 속 장면) →
 * 확인 문제(정답은 접기) → 게임과 다른 점 → 관련 학습지·해 보기 → 이전·다음.
 * 학습 페이지에는 스토어 버튼을 직접 두지 않고 「해 보기」(체험판)로 보낸다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 대상 학년은 각 나라 학제로 옮겼다
 * (인도네시아 SD 5~6학년·SMP, 독일 Sekundarstufe I, 브라질 Ensino Fundamental 5~9학년).
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 대상 학년 문구는 베트남 초등 5학년·THCS, 이탈리아 primaria 고학년·secondaria di primo grado, 터키 ilkokul 상급·ortaokul로 옮겼다.
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 대상 학년 문구는 대만 國小高年級·國中, 태국 초등 고학년·มัธยมศึกษาตอนต้น, 러시아 초등 고학년·중학교로 옮겼다.
 */

import { ORIGIN, ORG, updatedLine, APP_ID, UI, CONCEPTS, CONCEPT_LANGS, esc, homeOf, learnPath, prefix } from './site.mjs';
import { page } from './ui/page.mjs';
import { blocks, disclosure } from './ui/content.mjs';
import { sideNav, pager } from './ui/nav.mjs';
import { wsPathOf, worksheetOf } from './worksheet-page.mjs';
import reflection from './learn/reflection.mjs';
import beamSplitter from './learn/beam-splitter.mjs';
import dispersion from './learn/dispersion.mjs';
import lightMixing from './learn/light-mixing.mjs';
import colorFilters from './learn/color-filters.mjs';
import spectroscopy from './learn/spectroscopy.mjs';
import polarization from './learn/polarization.mjs';
import straightLight from './learn/straight-light.mjs';
import refraction from './learn/refraction.mjs';
import lenses from './learn/lenses.mjs';
import planeMirror from './learn/plane-mirror.mjs';
import objectColor from './learn/object-color.mjs';
import rainbow from './learn/rainbow.mjs';
import totalInternalReflection from './learn/total-internal-reflection.mjs';
import colorVision from './learn/color-vision.mjs';
import scattering from './learn/scattering.mjs';
import curvedMirrors from './learn/curved-mirrors.mjs';
import eclipses from './learn/eclipses.mjs';
import speedOfLight from './learn/speed-of-light.mjs';
import interference from './learn/interference.mjs';

/** 개념 페이지. 하나 더할 때 여기에 import 한 줄과 항목 하나. 순서는 site.mjs의 CONCEPTS가 정한다. */
export const LEARN = [reflection, beamSplitter, dispersion, lightMixing, colorFilters, spectroscopy, polarization, straightLight, refraction, lenses, planeMirror, objectColor, rainbow, totalInternalReflection, colorVision, scattering, curvedMirrors, eclipses, speedOfLight, interference];
/** 그 언어로 쓴 개념만. 일본어·중국어는 개념마다 따로 연다(site.mjs CONCEPT_LANGS). */
const learnIn = (lang) => LEARN.filter((c) => c.langs.includes(lang));
const availableIn = (lang) => learnIn(lang).map((c) => c.slug);
/** 개념 페이지가 하나라도 있는 언어. 목록 페이지도 이 언어들에만 만든다. */
export const LEARN_PAGE_LANGS = CONCEPT_LANGS.filter((l) => learnIn(l).length);

const T = {
  ko: {
    indexTitle: '빛을 배우는 곳',
    indexDesc: '빛의 반사부터 편광까지, 빛의 성질을 실험과 빛 퍼즐 게임 PRISM으로 배웁니다. 초등 5~6학년과 중학생, 교사를 위한 광학 개념 페이지입니다.',
    indexLead: '빛의 성질을 하나씩, 집이나 교실에서 해 볼 수 있는 작은 실험과 함께 설명합니다. 앞의 일곱 개는 게임 PRISM의 일곱 챕터 순서이고, 그 뒤는 게임에 챕터가 없는 교과 개념입니다.',
    soon: '준비 중',
    guide: '일곱 개념을 한 번에 훑어보려면: 교사용 안내 글',
    level: '대상',
    minutes: '시간',
    materials: '준비물',
    curriculum: '교육과정',
    checkH: '확인 문제',
    differsH: '게임과 실제는 여기가 다릅니다',
    nextH: '이어서 해 보기',
    worksheet: '인쇄용 학습지',
    play: '브라우저에서 PRISM 1챕터 해 보기',
  },
  en: {
    indexTitle: 'Learn about light',
    indexDesc: 'Learn how light behaves, from reflection to polarization, with small experiments and the light puzzle game PRISM. For ages 10 to 14 and their teachers.',
    indexLead: 'One property of light at a time, each with a small experiment you can try at home or in class. The first seven follow the seven chapters of the game PRISM, and the ones after them are school science concepts with no game chapter.',
    soon: 'Coming soon',
    guide: 'All seven concepts at a glance: the teacher\'s guide',
    level: 'For',
    minutes: 'Time',
    materials: 'You need',
    curriculum: 'Curriculum',
    checkH: 'Check your understanding',
    differsH: 'Where the game differs from real light',
    nextH: 'Keep going',
    worksheet: 'Printable worksheet',
    play: 'Play chapter 1 of PRISM in your browser',
  },
  ja: {
    indexTitle: '光を学ぶ',
    indexDesc: '光の反射から偏光まで、光の性質を小さな実験と光のパズルゲームPRISMで学びます。小学校高学年から中学生と先生のための光学のページです。',
    indexLead: '光の性質をひとつずつ、家や教室でできる小さな実験とあわせて説明します。順番はゲームPRISMの7つの章と同じです。日本語のページは順に増やしていきます。',
    soon: '準備中',
    guide: '7つの項目をまとめて見るなら：先生向けの案内',
    level: '対象',
    minutes: '時間',
    materials: '用意するもの',
    curriculum: '学習指導要領',
    checkH: '確認問題',
    differsH: 'ゲームと実際の光はここが違います',
    nextH: '続けてやってみる',
    worksheet: '印刷用ワークシート',
    play: 'ブラウザでPRISMの第1章を遊ぶ',
  },
  'zh-Hans': {
    indexTitle: '学习光',
    indexDesc: '从光的反射到偏振，用小实验和光线解谜游戏 PRISM 学习光的性质。面向小学高年级、初中生和教师的光学页面。',
    indexLead: '一次讲一种光的性质，每页配一个在家或教室就能做的小实验。顺序与游戏 PRISM 的七个章节相同。中文页面会陆续增加。',
    soon: '准备中',
    guide: '一次浏览全部七个概念：教师指南',
    level: '适合',
    minutes: '时间',
    materials: '准备',
    curriculum: '课程标准',
    checkH: '检查一下',
    differsH: '游戏和真实的光在这些地方不同',
    nextH: '接着试试',
    worksheet: '打印版学习单',
    play: '在浏览器里玩 PRISM 第 1 章',
  },
  es: {
    indexTitle: 'Aprende sobre la luz',
    indexDesc: 'Aprende las propiedades de la luz, de la reflexión a la polarización, con pequeños experimentos y el juego de puzles de luz PRISM. Páginas de óptica para 5.º y 6.º de primaria, ESO y docentes.',
    indexLead: 'Explicamos las propiedades de la luz una a una, cada una con un pequeño experimento que puedes hacer en casa o en clase. El orden es el mismo que el de los siete capítulos del juego PRISM.',
    soon: 'Próximamente',
    guide: 'Para ver los siete conceptos de un vistazo: la guía para docentes',
    level: 'Para',
    minutes: 'Tiempo',
    materials: 'Materiales',
    curriculum: 'Currículo',
    checkH: 'Comprueba lo que has aprendido',
    differsH: 'En esto se diferencian el juego y la luz real',
    nextH: 'Sigue practicando',
    worksheet: 'Ficha imprimible',
    play: 'Juega al capítulo 1 de PRISM en el navegador',
  },
  fr: {
    indexTitle: 'Découvrir la lumière',
    indexDesc: 'Découvrez les propriétés de la lumière, de la réflexion à la polarisation, avec de petites expériences et le jeu de puzzles de lumière PRISM. Des pages d’optique pour le CM2, la 6e, le collège et les enseignants.',
    indexLead: 'Les propriétés de la lumière, une par une, chacune avec une petite expérience à faire à la maison ou en classe. L’ordre suit les sept chapitres du jeu PRISM.',
    soon: 'Bientôt disponible',
    guide: 'Les sept notions en un coup d’œil : le guide pour les enseignants',
    level: 'Public',
    minutes: 'Durée',
    materials: 'Matériel',
    curriculum: 'Programmes',
    checkH: 'Vérifiez vos connaissances',
    differsH: 'Ce qui diffère entre le jeu et la vraie lumière',
    nextH: 'Pour aller plus loin',
    worksheet: 'Fiche à imprimer',
    play: 'Jouer au chapitre 1 de PRISM dans le navigateur',
  },
  id: {
    indexTitle: 'Belajar tentang cahaya',
    indexDesc: 'Pelajari sifat-sifat cahaya, dari pemantulan sampai polarisasi, dengan percobaan kecil dan gim teka-teki cahaya PRISM. Halaman optika untuk siswa kelas 5–6 SD, siswa SMP, dan guru.',
    indexLead: 'Sifat cahaya kami jelaskan satu per satu, masing-masing dengan percobaan kecil yang bisa kamu coba di rumah atau di kelas. Tujuh yang pertama mengikuti urutan tujuh bab gim PRISM, dan sesudahnya adalah konsep pelajaran IPA yang tidak punya bab di gim.',
    soon: 'Segera hadir',
    guide: 'Melihat ketujuh konsep sekaligus: panduan untuk guru',
    level: 'Untuk',
    minutes: 'Waktu',
    materials: 'Bahan',
    curriculum: 'Kurikulum',
    checkH: 'Cek pemahamanmu',
    differsH: 'Di sini gim berbeda dari cahaya sebenarnya',
    nextH: 'Lanjutkan',
    worksheet: 'Lembar kerja untuk dicetak',
    play: 'Mainkan bab 1 PRISM di peramban',
  },
  de: {
    indexTitle: 'Licht verstehen',
    indexDesc: 'Lerne die Eigenschaften des Lichts kennen, von der Reflexion bis zur Polarisation, mit kleinen Experimenten und dem Licht-Puzzlespiel PRISM. Optik-Seiten für Kinder ab etwa 10 Jahren, die Sekundarstufe I und Lehrkräfte.',
    indexLead: 'Eine Eigenschaft des Lichts nach der anderen, jede mit einem kleinen Experiment, das du zu Hause oder im Unterricht ausprobieren kannst. Die ersten sieben folgen den sieben Kapiteln des Spiels PRISM, danach kommen Themen aus dem Schulunterricht, für die es im Spiel kein Kapitel gibt.',
    soon: 'Demnächst',
    guide: 'Alle sieben Themen auf einen Blick: der Leitfaden für Lehrkräfte',
    level: 'Für',
    minutes: 'Dauer',
    materials: 'Material',
    curriculum: 'Lehrplan',
    checkH: 'Teste dein Wissen',
    differsH: 'Hier unterscheidet sich das Spiel vom echten Licht',
    nextH: 'Weitermachen',
    worksheet: 'Arbeitsblatt zum Ausdrucken',
    play: 'Kapitel 1 von PRISM im Browser spielen',
  },
  'pt-BR': {
    indexTitle: 'Aprenda sobre a luz',
    indexDesc: 'Aprenda as propriedades da luz, da reflexão à polarização, com pequenos experimentos e o jogo de quebra-cabeça de luz PRISM. Páginas de óptica para o 5º ao 9º ano do Ensino Fundamental e professores.',
    indexLead: 'Explicamos as propriedades da luz uma a uma, cada uma com um pequeno experimento que você pode fazer em casa ou na sala de aula. As sete primeiras seguem os sete capítulos do jogo PRISM, e as seguintes são conceitos de Ciências da escola que não têm capítulo no jogo.',
    soon: 'Em breve',
    guide: 'Os sete conceitos de uma vez: o guia para professores',
    level: 'Para',
    minutes: 'Tempo',
    materials: 'Materiais',
    curriculum: 'Currículo',
    checkH: 'Verifique o que você aprendeu',
    differsH: 'Aqui o jogo é diferente da luz real',
    nextH: 'Continue',
    worksheet: 'Atividade para imprimir',
    play: 'Jogue o capítulo 1 de PRISM no navegador',
  },
  vi: {
    indexTitle: 'Tìm hiểu về ánh sáng',
    indexDesc: 'Tìm hiểu các tính chất của ánh sáng, từ phản xạ đến phân cực, qua những thí nghiệm nhỏ và trò chơi giải đố ánh sáng PRISM. Các trang quang học dành cho học sinh lớp 5 tiểu học, học sinh THCS và giáo viên.',
    indexLead: 'Chúng tôi giải thích từng tính chất của ánh sáng, mỗi tính chất kèm một thí nghiệm nhỏ mà bạn có thể thử ở nhà hoặc trên lớp. Bảy khái niệm đầu tiên theo thứ tự bảy chương của trò chơi PRISM, còn các khái niệm sau là kiến thức khoa học ở trường không có chương tương ứng trong trò chơi.',
    soon: 'Sắp ra mắt',
    guide: 'Xem cả bảy khái niệm cùng lúc: hướng dẫn cho giáo viên',
    level: 'Dành cho',
    minutes: 'Thời gian',
    materials: 'Dụng cụ',
    curriculum: 'Chương trình học',
    checkH: 'Kiểm tra xem bạn đã hiểu chưa',
    differsH: 'Chỗ trò chơi khác với ánh sáng thật',
    nextH: 'Tiếp tục',
    worksheet: 'Phiếu bài tập để in',
    play: 'Chơi chương 1 của PRISM trên trình duyệt',
  },
  it: {
    indexTitle: 'Capire la luce',
    indexDesc: 'Scopri le proprietà della luce, dalla riflessione alla polarizzazione, con piccoli esperimenti e il gioco di puzzle di luce PRISM. Pagine di ottica per la scuola primaria (classi alte), la scuola secondaria di primo grado e gli insegnanti.',
    indexLead: 'Spieghiamo le proprietà della luce una alla volta, ognuna con un piccolo esperimento che puoi fare a casa o in classe. I primi sette seguono i sette capitoli del gioco PRISM, mentre gli altri sono concetti di scienze della scuola che nel gioco non hanno un capitolo.',
    soon: 'In arrivo',
    guide: 'Tutti e sette i concetti in un colpo d’occhio: la guida per insegnanti',
    level: 'Per',
    minutes: 'Durata',
    materials: 'Materiali',
    curriculum: 'Programma',
    checkH: 'Verifica quello che hai capito',
    differsH: 'Dove il gioco è diverso dalla luce vera',
    nextH: 'Continua',
    worksheet: 'Scheda da stampare',
    play: 'Gioca il capitolo 1 di PRISM nel browser',
  },
  tr: {
    indexTitle: 'Işığı öğren',
    indexDesc: 'Işığın özelliklerini yansımadan kutuplanmaya kadar küçük deneylerle ve ışık bulmacası oyunu PRISM ile öğren. İlkokul üst sınıfları, ortaokul öğrencileri ve öğretmenler için optik sayfaları.',
    indexLead: 'Işığın özelliklerini tek tek anlatıyoruz; her birinde evde ya da sınıfta deneyebileceğin küçük bir deney var. İlk yedisi PRISM oyununun yedi bölümünü izler, sonrakiler ise oyunda bölümü olmayan okul fen konularıdır.',
    soon: 'Yakında',
    guide: 'Yedi kavramı bir arada gör: öğretmenler için kılavuz',
    level: 'Kimler için',
    minutes: 'Süre',
    materials: 'Malzemeler',
    curriculum: 'Öğretim programı',
    checkH: 'Ne kadar anladığını kontrol et',
    differsH: 'Oyunun gerçek ışıktan ayrıldığı yer',
    nextH: 'Devam et',
    worksheet: 'Yazdırılabilir çalışma kâğıdı',
    play: 'PRISM’in 1. bölümünü tarayıcıda oyna',
  },
  'zh-Hant': {
    indexTitle: '認識光',
    indexDesc: '從光的反射到偏振，透過小實驗和光線謎題遊戲 PRISM 認識光的性質。為國小高年級、國中生和老師準備的光學頁面。',
    indexLead: '一次說明一種光的性質，每種都附上在家裡或教室就能做的小實驗。前面七個依照遊戲 PRISM 的七個章節排列，後面則是遊戲裡沒有對應章節的課堂科學概念。',
    soon: '準備中',
    guide: '一次看完七個概念：給老師的導覽文章',
    level: '適合對象',
    minutes: '時間',
    materials: '準備材料',
    curriculum: '課程綱要',
    checkH: '檢查你懂了嗎',
    differsH: '遊戲和真實的光在這些地方不一樣',
    nextH: '接著試試',
    worksheet: '可列印的學習單',
    play: '在瀏覽器裡玩 PRISM 第 1 章',
  },
  th: {
    indexTitle: 'เรียนรู้เรื่องแสง',
    indexDesc: 'เรียนรู้สมบัติของแสง ตั้งแต่การสะท้อนไปจนถึงโพลาไรเซชัน ผ่านการทดลองเล็กๆ และเกมปริศนาแสง PRISM หน้าความรู้เรื่องทัศนศาสตร์สำหรับนักเรียนชั้นประถมศึกษาตอนปลาย นักเรียนมัธยมศึกษาตอนต้น และครู',
    indexLead: 'อธิบายสมบัติของแสงทีละเรื่อง พร้อมการทดลองเล็กๆ ที่ลองทำได้ที่บ้านหรือในห้องเรียน เจ็ดเรื่องแรกเรียงตามเจ็ดบทของเกม PRISM ส่วนเรื่องที่ตามมาเป็นความรู้วิทยาศาสตร์ในโรงเรียนที่ในเกมไม่มีบทของตัวเอง',
    soon: 'เร็วๆ นี้',
    guide: 'ดูทั้งเจ็ดแนวคิดในที่เดียว: คู่มือสำหรับครู',
    level: 'เหมาะสำหรับ',
    minutes: 'เวลา',
    materials: 'อุปกรณ์',
    curriculum: 'หลักสูตร',
    checkH: 'ตรวจสอบความเข้าใจ',
    differsH: 'จุดที่เกมต่างจากแสงจริง',
    nextH: 'ลองต่อ',
    worksheet: 'ใบงานสำหรับพิมพ์',
    play: 'เล่น PRISM บทที่ 1 บนเบราว์เซอร์',
  },
  ru: {
    indexTitle: 'Узнаём о свете',
    indexDesc: 'Узнайте, как ведёт себя свет, от отражения до поляризации, с помощью небольших опытов и головоломки со светом PRISM. Страницы по оптике для учеников старших классов начальной школы, для средней школы и для учителей.',
    indexLead: 'Свойства света разбираются по одному, и к каждому есть небольшой опыт, который можно провести дома или в классе. Первые семь идут в порядке семи глав игры PRISM, а следующие – это школьные понятия, для которых в игре нет отдельной главы.',
    soon: 'Скоро',
    guide: 'Все семь понятий сразу: руководство для учителей',
    level: 'Для кого',
    minutes: 'Время',
    materials: 'Что понадобится',
    curriculum: 'Программа',
    checkH: 'Проверьте себя',
    differsH: 'Чем игра отличается от настоящего света',
    nextH: 'Что дальше',
    worksheet: 'Рабочий лист для печати',
    play: 'Сыграть в 1-ю главу PRISM в браузере',
  },
};

export function learnPages() {
  const out = [];
  for (const lang of LEARN_PAGE_LANGS) {
    out.push({ path: learnPath(lang), html: indexPage(lang), updated: latest(lang) });
    for (const c of learnIn(lang)) out.push({ path: learnPath(lang, c.slug), html: conceptPage(lang, c), updated: c.updated });
  }
  return out;
}

const latest = (lang) => learnIn(lang).map((c) => c.updated).sort().at(-1);
const alternatesOf = (slug) => Object.fromEntries(
  LEARN_PAGE_LANGS.filter((l) => !slug || availableIn(l).includes(slug)).map((l) => [l, learnPath(l, slug)]),
);

function indexPage(lang) {
  const t = T[lang];
  const items = CONCEPTS.map((c, i) => {
    const data = learnIn(lang).find((l) => l.slug === c.slug);
    if (!data) {
      return `        <li class="card card--muted"><h2>${i + 1}. ${esc(c[lang])}</h2><p class="card__meta">${esc(t.soon)}</p></li>`;
    }
    return `        <li class="card"><h2>${i + 1}. <a href="${learnPath(lang, c.slug)}">${esc(c[lang])}</a></h2><p>${esc(data.text[lang].definition)}</p><p class="card__meta">${esc(data.text[lang].level)}</p></li>`;
  });
  return page({
    lang,
    title: `${t.indexTitle} | PRISM`,
    h1: t.indexTitle,
    desc: t.indexDesc,
    path: learnPath(lang),
    alternates: alternatesOf(),
    section: 'learn',
    crumbs: [[UI[lang].home, homeOf(lang)]],
    ld: [{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.indexTitle,
      description: t.indexDesc,
      inLanguage: lang,
      url: ORIGIN + learnPath(lang),
      publisher: ORG,
      hasPart: learnIn(lang).map((c) => ({ '@type': 'Article', headline: c.text[lang].title, url: ORIGIN + learnPath(lang, c.slug) })),
    }],
    main: `      <header class="page-head">
        <h1>${esc(t.indexTitle)}</h1>
        <p class="lead">${esc(t.indexLead)}</p>
        <p><a href="${prefix(lang)}/optics/">${esc(t.guide)}</a></p>
      </header>
      <ol class="card-list stack">
${items.join('\n')}
      </ol>`,
  });
}

function conceptPage(lang, c) {
  const t = T[lang];
  const x = c.text[lang];
  const path = learnPath(lang, c.slug);
  const ws = c.worksheet ? worksheetOf(c.worksheet).text[lang] ?? null : null;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: x.title,
    description: x.desc,
    inLanguage: lang,
    url: ORIGIN + path,
    datePublished: c.date,
    dateModified: c.updated,
    author: ORG,
    publisher: ORG,
    isAccessibleForFree: true,
    about: { '@type': 'DefinedTerm', name: x.title, description: x.definition },
    teaches: x.title,
    educationalLevel: x.level,
    mentions: { '@type': 'MobileApplication', '@id': APP_ID, name: 'PRISM' },
    ...(x.body.some(([k]) => k === 'img') ? { image: x.body.filter(([k]) => k === 'img').map(([, v]) => ORIGIN + v.src) } : {}),
  };

  const meta = [
    [t.level, x.level],
    [t.minutes, x.minutes],
    [t.materials, x.materials],
    [t.curriculum, x.curriculum],
  ].map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');

  return page({
    lang,
    title: x.seoTitle ?? `${x.title}: ${x.subtitle} | PRISM`,
    h1: x.title,
    desc: x.desc,
    path,
    alternates: alternatesOf(c.slug),
    section: 'learn',
    crumbs: [[UI[lang].home, homeOf(lang)], [UI[lang].learn, learnPath(lang)]],
    ld: [ld],
    mainClass: 'with-sidebar',
    main: `      <div>
        ${sideNav(lang, c.slug, availableIn(lang))}
        <script>
          /* 좁은 화면에서는 개념 목록을 접어 본문이 먼저 보이게 한다. 스크립트가 없으면 펼친 채다. */
          if (matchMedia('(max-width: 49.99rem)').matches) document.currentScript.previousElementSibling.open = false;
        </script>
      </div>
      <article>
        <header class="page-head">
          <p class="page-head__kicker">${CONCEPTS.findIndex((k) => k.slug === c.slug) + 1} / ${CONCEPTS.length}</p>
          <h1>${esc(x.title)}</h1>
          <p class="page-head__sub">${esc(x.subtitle)}</p>
          ${updatedLine(lang, c.updated)}
          <p class="definition">${esc(x.definition)}</p>
          <dl class="meta">${meta}</dl>
        </header>
        <div class="prose">
${blocks(x.body)}
          <h2>${esc(t.checkH)}</h2>
          <div>${x.check.map(({ q, a }) => disclosure(q, a)).join('')}</div>
          <h2>${esc(t.differsH)}</h2>
          <ul>${x.differs.map((d) => `<li>${d}</li>`).join('')}</ul>
          <h2>${esc(t.nextH)}</h2>
          <ul>
            ${ws ? `<li>${esc(t.worksheet)}: <a href="${wsPathOf(lang, c.worksheet)}">${esc(ws.title)}</a></li>` : ''}
            <li><a href="/play/">${esc(t.play)}</a></li>
          </ul>
        </div>
        ${pager(lang, c.slug, availableIn(lang))}
      </article>`,
  });
}
