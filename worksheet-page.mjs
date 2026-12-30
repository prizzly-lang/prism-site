/**
 * 인쇄용 학습지 목록과 학습지 페이지를 그린다. 학습지 하나 = 주제 하나 = 주소 하나
 * (prism 저장소 docs/WORKSHEETS.md). 학습지마다 `worksheets/<slug>.mjs` 하나:
 *   slug, updated, boards([{ id, chapter, taps: { 칸: 횟수 } }], 빌드가 엔진과 대조),
 *   legendCells(기호 아이콘을 잘라 올 판 칸. 적은 것만 기호 설명에 나온다), text.{ko,en}(문구),
 *   colors(나오는 빛의 색. 없으면 흰 빛·빨강·초록·파랑 모두), learn(이어지는 개념 페이지 slug)
 * 판 그림과 boards.json은 `worksheets/<slug>/assets/`(prism 저장소의
 * `make-worksheet-boards.ts --sheet <slug> --site`가 넘긴다). 삽화(header, ch1…)는 같은 폴더의
 * webp이고 없으면 그 자리를 비운다. 새 학습지는 아래 WORKSHEETS에 import 한 줄.
 *
 * 한 페이지에 A4 「장」(.sheet)을 이어 붙인다. 화면에서는 종이 몇 장이 놓인 것처럼
 * 보이고(A4보다 좁으면 한 줄로 흘러내린다, css/sheet.css), 인쇄하면 장마다 A4 한 쪽이 된다.
 * PDF는 같은 HTML을 Chrome으로 인쇄해 만든다(`print-worksheet.mjs`). 화면 전용 머리말
 * (.screen-only)과 사이트 머리말·바닥글은 인쇄에서 빠진다.
 *
 *   /worksheets/                학습지 목록          /en/worksheets/
 *   /worksheets/<slug>/         학습지 2쪽           /en/worksheets/<slug>/
 *   /worksheets/<slug>/answers/ 정답지 1쪽(교사용, 검색에서 뺀다)
 *
 * 판 그림은 <img>가 아니라 SVG를 본문에 그대로 넣는다. 그래야 판 가장자리 글자가
 * 사이트 글꼴(Prism Sans)을 쓰고, 기호 설명의 아이콘을 같은 그림에서 잘라 쓸 수 있다.
 * 스크린 리더에는 판마다 role="img"와 이름을 준다(그림 속 글자 대신 무엇을 하는 판인지).
 *
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. CC deed는 id·de·pt(브라질 포르투갈어도 pt).
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. CC deed 번역본은 zh-hant·ru만 있다(th는 영어로 되돌아가 DEED에 넣지 않았다. 2026-12-09 확인).
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. CC deed는 it·tr만 번역본이 있다(vi는 영어로 되돌아가 DEED에 넣지 않았다. 2026-12-09 확인).
 */

import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import pathOfLight from './worksheets/path-of-light.mjs';
import reflectionBasics from './worksheets/reflection-basics.mjs';
import reflectionTwoMirrors from './worksheets/reflection-two-mirrors.mjs';
import reflectionChallenge from './worksheets/reflection-challenge.mjs';
import beamSplitterBasics from './worksheets/beam-splitter-basics.mjs';
import beamSplitterPractice from './worksheets/beam-splitter-practice.mjs';
import beamSplitterChallenge from './worksheets/beam-splitter-challenge.mjs';
import prismBasics from './worksheets/prism-basics.mjs';
import prismPractice from './worksheets/prism-practice.mjs';
import prismChallenge from './worksheets/prism-challenge.mjs';
import lightMixingBasics from './worksheets/light-mixing-basics.mjs';
import lightMixingPractice from './worksheets/light-mixing-practice.mjs';
import lightMixingChallenge from './worksheets/light-mixing-challenge.mjs';
import colorFiltersBasics from './worksheets/color-filters-basics.mjs';
import colorFiltersPractice from './worksheets/color-filters-practice.mjs';
import colorFiltersChallenge from './worksheets/color-filters-challenge.mjs';
import opticalDevicesBasics from './worksheets/optical-devices-basics.mjs';
import opticalDevicesPractice from './worksheets/optical-devices-practice.mjs';
import opticalDevicesChallenge from './worksheets/optical-devices-challenge.mjs';
import polarizationBasics from './worksheets/polarization-basics.mjs';
import { harumathHref } from './crosslinks.mjs';
import { ORIGIN, ORG, APP_ID, UI, LEARN_LANGS, esc, plain, homeOf, worksheetsPath, learnPath, prefix } from './site.mjs';
import { page } from './ui/page.mjs';

/** 학습지. 목록 페이지가 이 순서로 카드를 늘어놓는다(새 것이 앞). */
export const WORKSHEETS = [polarizationBasics, opticalDevicesChallenge, opticalDevicesPractice, opticalDevicesBasics, colorFiltersChallenge, colorFiltersPractice, colorFiltersBasics, lightMixingChallenge, lightMixingPractice, lightMixingBasics, prismChallenge, prismPractice, prismBasics, beamSplitterChallenge, beamSplitterPractice, beamSplitterBasics, reflectionChallenge, reflectionTwoMirrors, reflectionBasics, pathOfLight];
export const worksheetOf = (slug) => WORKSHEETS.find((w) => w.slug === slug);
export const WS_LANGS = LEARN_LANGS;
/** 이 학습지를 쓴 언어(`text`에 있는 언어). 일본어·중국어는 학습지마다 원고가 생기는 대로 연다. */
export const wsLangsOf = (sheet) => WS_LANGS.filter((l) => sheet.text[l]);
/** 그 언어로 쓴 학습지. */
export const worksheetsIn = (lang) => WORKSHEETS.filter((w) => w.text[lang]);
export const wsPathOf = (l, slug, answers = false) => `${worksheetsPath(l, slug)}${answers ? 'answers/' : ''}`;
/** PDF 파일 이름. 내려받은 교사의 폴더에서도 무슨 학습지인지 보이게 slug를 넣는다. */
export const wsPdf = (slug, l, answers = false) => `prism-${slug}${answers ? '-answers' : ''}-${l}.pdf`;

/** 목록 페이지 문구. */
const LIST = {
  ko: {
    title: '인쇄용 광학 학습지',
    desc: '광학 퍼즐 게임 PRISM의 판으로 만든 무료 인쇄용 학습지 모음입니다. 반사, 반투명 거울, 프리즘, 빛의 합성을 연필로 풀어 봅니다. 흑백 인쇄용이고 정답지가 따로 있습니다.',
    lead: '교실과 가정에서 바로 인쇄해 쓰는 A4 학습지입니다. 흑백으로 인쇄해도 풀 수 있고, 교사용 정답지가 따로 있습니다.',
  },
  en: {
    title: 'Printable optics worksheets',
    desc: 'Free printable worksheets built from PRISM puzzle boards: reflection, half-silvered mirrors, prisms and color mixing. Made for black-and-white printing.',
    lead: 'A4 worksheets to print for the classroom or at home. They work in black and white, and each has a separate answer key for teachers.',
  },
  ja: {
    title: '印刷用 光の学習プリント',
    desc: '光のパズルゲームPRISMの盤面でつくった、無料で印刷できる学習プリント集です。光の反射、ハーフミラー、プリズム、光の混色を鉛筆で解きます。白黒印刷に対応し、解答は別紙です。',
    lead: '教室や家庭でそのまま印刷して使えるA4の学習プリントです。白黒で印刷しても解けます。先生用の解答は別紙になっています。',
  },
  'zh-Hans': {
    title: '可打印的光学学习单',
    desc: '用光线解谜游戏 PRISM 的关卡做成的免费可打印学习单：光的反射、半透镜、三棱镜和色光的混合，用铅笔就能做。适合黑白打印，另附答案页。',
    lead: '可以直接打印在课堂或家里使用的 A4 学习单。黑白打印也能做，另有一页给老师用的答案。',
  },
  es: {
    title: 'Fichas de óptica para imprimir',
    desc: 'Fichas gratuitas para imprimir hechas con tableros de PRISM, el juego de puzles de luz: reflexión, espejos semitransparentes, prismas y mezcla de luces de colores, para resolver a lápiz. Pensadas para imprimir en blanco y negro, con solucionario aparte.',
    lead: 'Fichas A4 para imprimir y usar en clase o en casa. Se pueden resolver en blanco y negro, y cada una tiene un solucionario aparte para el profesorado.',
  },
  fr: {
    title: 'Fiches d’optique à imprimer',
    desc: 'Fiches gratuites à imprimer, faites à partir des plateaux de PRISM, le jeu de puzzles de lumière : réflexion, miroirs semi-réfléchissants, prismes et synthèse des couleurs, à résoudre au crayon. Conçues pour une impression en noir et blanc, avec un corrigé à part.',
    lead: 'Des fiches A4 à imprimer pour la classe ou la maison. Elles se résolvent en noir et blanc, et chacune a un corrigé à part pour l’enseignant.',
  },
  id: {
    title: 'Lembar kerja optika untuk dicetak',
    desc: 'Kumpulan lembar kerja gratis untuk dicetak yang dibuat dari papan PRISM, gim teka-teki cahaya: pemantulan, cermin setengah tembus, prisma, dan pencampuran cahaya berwarna, untuk dikerjakan dengan pensil. Dirancang untuk dicetak hitam-putih, dengan lembar jawaban terpisah.',
    lead: 'Lembar kerja A4 untuk dicetak dan dipakai di kelas atau di rumah. Tetap bisa dikerjakan walau dicetak hitam-putih, dan masing-masing punya lembar jawaban terpisah untuk guru.',
  },
  de: {
    title: 'Arbeitsblätter zur Optik zum Ausdrucken',
    desc: 'Kostenlose Arbeitsblätter zum Ausdrucken, gemacht aus Spielfeldern von PRISM, dem Lichträtselspiel: Reflexion, halbdurchlässige Spiegel, Prismen und additive Farbmischung, zum Lösen mit dem Bleistift. Für den Schwarz-Weiß-Druck gedacht, mit separatem Lösungsblatt.',
    lead: 'A4-Arbeitsblätter zum Ausdrucken für den Unterricht oder zu Hause. Sie lassen sich auch in Schwarz-Weiß lösen, und zu jedem gibt es ein separates Lösungsblatt für Lehrkräfte.',
  },
  'pt-BR': {
    title: 'Atividades de óptica para imprimir',
    desc: 'Atividades gratuitas para imprimir, feitas com tabuleiros do PRISM, o jogo de quebra-cabeças de luz: reflexão, espelhos semitransparentes, prismas e mistura de luzes coloridas, para resolver a lápis. Pensadas para impressão em preto e branco, com gabarito separado.',
    lead: 'Atividades em A4 para imprimir e usar na sala de aula ou em casa. Dá para resolver mesmo impressas em preto e branco, e cada uma tem um gabarito separado para o professor.',
  },
  vi: {
    title: 'Phiếu bài tập quang học để in',
    desc: 'Bộ phiếu bài tập miễn phí để in, làm từ các bàn chơi của PRISM, trò chơi giải đố ánh sáng: phản xạ, gương bán mờ, lăng kính và trộn ánh sáng màu, để giải bằng bút chì. Thiết kế để in đen trắng, kèm đáp án riêng.',
    lead: 'Phiếu bài tập khổ A4 để in và dùng trên lớp hoặc ở nhà. In đen trắng vẫn giải được, và mỗi phiếu có một bản đáp án riêng dành cho giáo viên.',
  },
  it: {
    title: 'Schede di ottica da stampare',
    desc: 'Schede gratuite da stampare, realizzate con i campi di gioco di PRISM, il gioco di puzzle di luce: riflessione, specchi semiriflettenti, prismi e miscela di luci colorate, da risolvere a matita. Pensate per la stampa in bianco e nero, con soluzioni separate.',
    lead: 'Schede in formato A4 da stampare e usare in classe o a casa. Si risolvono anche stampate in bianco e nero, e ognuna ha una scheda delle soluzioni separata per l’insegnante.',
  },
  tr: {
    title: 'Yazdırılabilir optik çalışma kâğıtları',
    desc: 'PRISM ışık bulmacası oyununun tahtalarından hazırlanmış, yazdırılabilir ücretsiz çalışma kâğıtları: yansıma, yarı geçirgen aynalar, prizmalar ve renkli ışıkların karışımı, kurşun kalemle çözülür. Siyah-beyaz yazdırma için tasarlandı, cevap anahtarı ayrıdır.',
    lead: 'Sınıfta ya da evde yazdırıp kullanabileceğin A4 çalışma kâğıtları. Siyah-beyaz yazdırınca da çözülür ve her birinin öğretmen için ayrı bir cevap anahtarı vardır.',
  },
  'zh-Hant': {
    title: '可列印的光學學習單',
    desc: '用光線謎題遊戲 PRISM 的棋盤製作的免費可列印學習單：反射、半透鏡、稜鏡和色光混合，用鉛筆作答。專為黑白列印設計，另附解答。',
    lead: '可列印的 A4 學習單，在教室或家裡都能使用。黑白列印也能作答，每份學習單都另附一張給老師的解答。',
  },
  th: {
    title: 'ใบงานทัศนศาสตร์สำหรับพิมพ์',
    desc: 'ใบงานฟรีสำหรับพิมพ์ ทำจากกระดานของ PRISM เกมปริศนาแสง ครอบคลุมการสะท้อน กระจกกึ่งสะท้อน ปริซึม และการผสมแสงสี ใช้ดินสอทำได้ ออกแบบมาสำหรับพิมพ์ขาวดำ และมีเฉลยแยกต่างหาก',
    lead: 'ใบงานขนาด A4 สำหรับพิมพ์ไปใช้ในห้องเรียนหรือที่บ้าน พิมพ์ขาวดำก็ทำได้ และทุกใบมีใบเฉลยแยกไว้ให้ครู',
  },
  ru: {
    title: 'Рабочие листы по оптике для печати',
    desc: 'Бесплатные рабочие листы для печати на основе полей PRISM, головоломки со светом: отражение, полупрозрачные зеркала, призмы и смешение цветного света. Решаются карандашом. Рассчитаны на чёрно-белую печать, ответы приложены отдельно.',
    lead: 'Рабочие листы формата A4, которые можно распечатать и использовать в классе или дома. Их можно решать и после чёрно-белой печати, а к каждому есть отдельный лист с ответами для учителя.',
  },
};
/*
  이용 허락: CC BY-NC 4.0(사용자 결정 2026-11-10). 교사가 커뮤니티·클래스룸에 올려 나누는 것이
  학습지가 퍼지는 길이라(인디스쿨은 업체 홍보 금지), 표준 라이선스로 공유·수정을 분명히 허락한다.
*/
const LICENSE = 'https://creativecommons.org/licenses/by-nc/4.0/';
/** 라이선스 설명 페이지(deed)는 CC가 번역해 둔 언어로. 없는 언어는 영어. */
const DEED = { ko: 'ko', ja: 'ja', 'zh-Hans': 'zh-hans', es: 'es', fr: 'fr', id: 'id', de: 'de', 'pt-BR': 'pt', it: 'it', tr: 'tr', 'zh-Hant': 'zh-hant', ru: 'ru' };
const licenseDeed = (l) => `${LICENSE}deed.${DEED[l] ?? 'en'}`;

/** 학습지에 level이 없을 때 JSON-LD educationalLevel. */
const LEVEL = { ko: '초등 5~6학년, 중학교', en: 'Ages 10 to 14', ja: '小学校高学年・中学生', 'zh-Hans': '小学高年级 · 初中', es: '10 a 14 años', fr: '10 à 14 ans', id: '10–14 tahun', de: '10 bis 14 Jahre', 'pt-BR': '10 a 14 anos', vi: '10–14 tuổi', it: '10–14 anni', tr: '10–14 yaş', 'zh-Hant': '國小高年級 · 國中', th: '10–14 ปี', ru: '10–14 лет' };

export function worksheetPages(HERE) {
  const out = [];
  for (const lang of WS_LANGS) if (worksheetsIn(lang).length) out.push({ path: worksheetsPath(lang), html: listPage(lang), updated: worksheetsIn(lang).map((w) => w.updated).sort().at(-1) });
  for (const sheet of WORKSHEETS) out.push(...sheetPages(HERE, sheet));
  return out;
}

/** 학습지 목록. 학습지가 늘면 카드가 는다. 카드마다 대상·시간·준비물 한 줄. */
function listPage(lang) {
  const L = LIST[lang];
  return page({
    lang,
    title: `${L.title} | PRISM`,
    h1: L.title,
    desc: L.desc,
    path: worksheetsPath(lang),
    alternates: Object.fromEntries(WS_LANGS.filter((l) => worksheetsIn(l).length).map((l) => [l, worksheetsPath(l)])),
    section: 'worksheets',
    crumbs: [[UI[lang].home, homeOf(lang)]],
    ld: [{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: L.title,
      description: L.desc,
      inLanguage: lang,
      url: ORIGIN + worksheetsPath(lang),
      publisher: ORG,
      hasPart: worksheetsIn(lang).map((s) => ({ '@type': 'LearningResource', name: s.text[lang].title, url: ORIGIN + wsPathOf(lang, s.slug) })),
    }],
    main: `      <header class="page-head">
        <h1>${esc(L.title)}</h1>
        <p class="lead">${esc(L.lead)}</p>
      </header>
      <ul class="card-list stack">${worksheetsIn(lang).map((s) => {
        const w = s.text[lang];
        return `
        <li class="card">
          <h2><a href="${wsPathOf(lang, s.slug)}">${esc(w.title)}</a></h2>
          <p>${esc(w.subtitle)}</p>
          <p class="card__meta">${esc(w.meta)}</p>
        </li>`;
      }).join('')}
      </ul>`,
  });
}

/** 학습지 하나의 페이지들(언어마다 학습지와 정답지). */
function sheetPages(HERE, sheet) {
  const { slug, updated, boards: BOARDS } = sheet;
  const DIR = `/worksheets/${slug}`;
  const A = resolve(HERE, 'worksheets', slug, 'assets');
  const board = JSON.parse(readFileSync(resolve(A, 'boards.json'), 'utf8'));
  checkAgainstEngine(slug, BOARDS, board);

  const svgOf = (name) =>
    readFileSync(resolve(A, name), 'utf8')
      .replace(/<\?xml[^>]*>\s*/, '')
      .replace(/<title>[^<]*<\/title>/, '');
  const qr = readFileSync(resolve(A, 'qr-play.svg'), 'utf8');
  const hasArt = (name) => existsSync(resolve(A, `${name}.webp`));

  /*
    기호 설명 아이콘. 손으로 다시 그리지 않고 실제 판 그림의 한 칸을 viewBox로 잘라 쓴다.
    판에서 본 모양과 설명의 모양이 어긋날 수 없다.
  */
  const cell = (id, kind, col, row) => {
    const lv = board.levels.find((l) => l.id === id);
    const size = 68.5 / lv.grid.cols;
    const inner = svgOf(`${id}-${kind}.svg`).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    const x = 5 + (col.charCodeAt(0) - 65) * size;
    const y = 5 + (Number(row) - 1) * size;
    return `<svg class="ico" viewBox="${x} ${y} ${size} ${size}" aria-hidden="true">${inner}</svg>`;
  };
  const ICON = Object.fromEntries(
    Object.entries(sheet.legendCells).map(([k, [id, col, row]]) => [k, cell(id, 'puzzle', col, row)]),
  );
  const GLYPH = {
    r: '<svg class="glyph" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1 9.2 8.6H.8Z"/></svg>',
    g: '<svg class="glyph" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5h7v7h-7z"/></svg>',
    b: '<svg class="glyph" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="3.8"/></svg>',
  };
  /*
    문구 속 △□○를 판과 같은 도형 그림으로 바꾼다. 사이트 글꼴(SUIT·Instrument Sans)에는
    이 기호가 없어 인쇄하면 시스템 글꼴(맑은 고딕 등)로 섞여 나온다.
  */
  const INLINE = { '△': GLYPH.r, '□': GLYPH.g, '○': GLYPH.b };
  const gl = (s) =>
    esc(s).replace(/[△□○]/g, (c) => INLINE[c].replace('class="glyph"', 'class="glyph inline"'));
  /** 판 그림의 이름(스크린 리더). 도형 기호는 소리 내 읽을 것이 없으니 뺀다. */
  const label = (s) => esc(plain(s).replace(/[△□○]/g, '').replace(/\s+/g, ' '));

  /* 정답 그림의 선 모양. make-worksheet-boards.ts의 BEAM_STYLE과 같은 값이다. */
  const beam = (dash, w, cap) =>
    `<svg class="beam" viewBox="0 0 16 3" aria-hidden="true"><path d="M1 1.5H15" stroke="currentColor" stroke-width="${w}" stroke-linecap="${cap}"${dash ? ` stroke-dasharray="${dash}"` : ''}/></svg>`;
  const BEAM = {
    white: beam('', 0.6, 'round'),
    r: beam('3.4 1.3', 0.55, 'butt'),
    g: beam('2 1.2 0.01 1.2', 0.5, 'round'),
    b: beam('0.01 1.5', 0.9, 'round'),
  };

  /** 이 학습지에 나오는 빛. 안 나오는 색을 기호 설명에 두면 학생이 판에서 그 색을 찾는다. */
  const COLORS = sheet.colors ?? ['white', 'r', 'g', 'b'];

  const out = [];
  for (const lang of wsLangsOf(sheet)) {
    const w = sheet.text[lang];
    out.push({ path: wsPathOf(lang, slug), html: sheetPage(lang, w, false), updated });
    // 정답지는 검색에서 뺀다(사용자 결정 2026-11-10: 학생이 검색으로 답을 찾지 않게). 교사는 학습지의 링크로 들어간다.
    out.push({ path: wsPathOf(lang, slug, true), html: sheetPage(lang, w, true), updated, noindex: true });
  }
  return out;

  function sheetPage(lang, w, answers) {
    const path = wsPathOf(lang, slug, answers);
    const pdf = `${DIR}/${wsPdf(slug, lang)}`;
    const pdfA = `${DIR}/${wsPdf(slug, lang, true)}`;
    const h1 = answers ? `${w.title}: ${w.answersTitle}` : w.pageTitle;

    const ld = {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: answers ? `${w.title}: ${w.answersTitle}` : w.title,
      description: w.desc,
      inLanguage: lang,
      url: ORIGIN + path,
      dateModified: updated,
      learningResourceType: answers ? 'answer key' : 'worksheet',
      educationalLevel: w.level ?? (LEVEL[lang] ?? LEVEL.en),
      teaches: w.concepts.map((c) => c.h),
      isAccessibleForFree: true,
      license: LICENSE,
      audience: { '@type': 'EducationalAudience', educationalRole: answers ? 'teacher' : 'student' },
      author: ORG,
      publisher: ORG,
      about: { '@type': 'MobileApplication', '@id': APP_ID, name: 'PRISM' },
      encoding: {
        '@type': 'MediaObject',
        contentUrl: ORIGIN + (answers ? pdfA : pdf),
        encodingFormat: 'application/pdf',
      },
      ...(hasArt('header') ? { image: `${ORIGIN}${DIR}/assets/header.webp` } : {}),
    };
    const crumbs = [[UI[lang].home, homeOf(lang)], [UI[lang].worksheets, worksheetsPath(lang)]];
    if (answers) crumbs.push([w.title, wsPathOf(lang, slug)]);

    const screenHead = `      <header class="page page-head screen-only">
        <h1>${esc(h1)}</h1>
${answers ? '' : `        <div class="prose">${w.intro.map((p) => `<p>${gl(p)}</p>`).join('')}</div>\n`}        <p class="actions">
          <a class="button" href="${pdf}" download>${esc(w.pdf)}</a>
          <a class="button button--secondary" href="${pdfA}" download>${esc(w.answersPdf)}</a>
          <button class="button button--secondary" type="button" onclick="window.print()">${esc(w.print)}</button>
        </p>
        <ul class="cluster">
          <li><a href="${wsPathOf(lang, slug, !answers)}">${esc(answers ? w.worksheetLink : w.answersLink)}</a></li>
${sheet.learn && w.learnLink ? `          <li><a href="${learnPath(lang, sheet.learn)}">${esc(w.learnLink)}</a></li>\n` : ''}          <li><a href="${prefix(lang)}/optics/">${esc(w.guideLink)}</a></li>
          <li><a href="${licenseDeed(lang)}" rel="license">CC BY-NC 4.0</a></li>
        </ul>
${lang === 'ko' ? `        <p class="callout callout--note">매일 연산 연습은 <a href="${harumathHref('worksheet')}">하루연산</a>에서 할 수 있습니다. 에이드리븐이 만든 초등 연산 문제지 서비스로, 종이로도 태블릿으로도 풉니다.</p>\n` : ''}      </header>`;

    const body = answers ? answerSheet(w) : `${frontSheet(w)}\n${backSheet(w)}`;

    return page({
      lang,
      title: `${h1} | PRISM`,
      h1,
      desc: w.desc,
      path,
      alternates: Object.fromEntries(wsLangsOf(sheet).map((l) => [l, wsPathOf(l, slug, answers)])),
      section: 'worksheets',
      crumbs,
      ld: [ld],
      image: hasArt('header') ? `${DIR}/assets/header.webp` : undefined,
      noindex: answers,
      extraCss: ['sheet'],
      mainClass: 'sheets',
      main: `${screenHead}\n${body}`,
    });
  }

  function legend(w) {
    const g = w.legend;
    const item = (ico, label) => `<li>${ico}<span>${esc(label)}</span></li>`;
    return `
          <ul class="legend">
            ${Object.keys(sheet.legendCells).map((k) => item(ICON[k], g[k])).join('\n            ')}
          </ul>
          <p class="glyphs">${COLORS.filter((c) => c !== 'white').map((c) => `<span>${GLYPH[c]}${esc(g[c])}</span>`).join('')}</p>`;
  }

  function sheetHead(w, kicker, title, sub, withArt) {
    return `
        <header class="sheet-head">
          ${withArt && hasArt('header') ? `<img class="head-art" src="${DIR}/assets/header.webp" alt="" />` : ''}
          <div class="head-row">
            <div>
              <p class="kicker">${esc(kicker)}</p>
              <h2 class="sheet-title">${esc(title)}</h2>
              <p class="sheet-sub">${esc(sub)}</p>
            </div>
            <dl class="fields">${w.fields.map((f) => `<div><dt>${esc(f)}</dt><dd></dd></div>`).join('')}</dl>
          </div>
        </header>`;
  }

  function frontSheet(w) {
    const cards = BOARDS.map((b, i) => {
      const c = w.boards[i];
      return `
          <article class="board-card">
            <h3><span class="num">${i + 1}</span>${esc(c.name)}${c.extra ? ` <span class="tag">${esc(w.extraTag)}</span>` : ''}</h3>
            <p class="goal">${gl(c.goal)} <strong>${esc(c.taps)}</strong></p>
            <div class="board" role="img" aria-label="${label(`${c.name}. ${c.goal}`)}">${svgOf(`${b.id}-puzzle.svg`)}</div>
            <p class="hint">${gl(c.hint)}</p>
            <p class="write"><span>${esc(w.answerLine)}</span><i></i></p>
          </article>`;
    }).join('');
    return `
      <section class="sheet sheet-front" aria-label="1">
${sheetHead(w, w.kicker, w.title, w.subtitle, true)}
        <section class="rules">
          <div>
            <h3>${esc(w.rulesH)}</h3>
            <ol>${w.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ol>
            <p class="task">${esc(w.task)}</p>
          </div>
          <div class="legend-box">
            <h3>${esc(w.legendH)}</h3>${legend(w)}
          </div>
        </section>
        <section class="boards">${cards}
        </section>
        <footer class="sheet-foot"><span>${esc(w.appNote)}</span><span>1</span></footer>
      </section>`;
  }

  function backSheet(w) {
    const blocks = w.concepts.map((c, i) => {
      const art = hasArt(`ch${i + 1}`) ? `<img class="c-art${c.artTall ? ' c-art--tall' : ''}" src="${DIR}/assets/ch${i + 1}.webp" alt="" />` : '';
      const lines = (n) => `<div class="lines">${'<i></i>'.repeat(n)}</div>`;
      const extra = c.preview
        ? `<div class="preview"><strong>${esc(c.preview.h)}</strong> ${esc(c.preview.body)}</div>`
        : '';
      const blanks = c.blanks
        ? `<p class="blanks">${c.blanks.map((b) => `<span>${esc(b)} <i></i></span>`).join('')}</p>`
        : '';
      const table = c.table
        ? `<table class="mix">${c.table.map(([a]) => `<tr><th>${esc(a)}</th><td>${esc(c.sign ?? '=')}</td><td class="blank"></td></tr>`).join('')}</table>`
        : '';
      return `
          <article class="concept">
            ${art}
            <div class="c-text">
              <h3><span class="num">${i + 1}</span>${esc(c.h)}${c.extra ? ` <span class="tag">${esc(w.extraTag)}</span>` : ''}</h3>
              <p>${esc(c.body)}</p>
              ${extra}
              <p class="q">${esc(c.q)}</p>
              ${blanks}${table}${c.q2 ? `<p class="q">${esc(c.q2)}</p>` : ''}${c.lines ? lines(c.lines) : ''}
            </div>
          </article>`;
    }).join('');
    return `
      <section class="sheet sheet-back" aria-label="2">
        <h2 class="back-title">${esc(w.page2H)}</h2>${w.page2Note ? `
        <p class="back-note">${esc(w.page2Note)}</p>` : ''}
        <section class="concepts">${blocks}
        </section>
        <footer class="back-foot">
          <div class="qr" role="img" aria-label="QR ${esc(w.qrUrl)}">${qr}</div>
          <div>
            <p><strong>${esc(w.qrH)}</strong> ${esc(w.qrBody)} <span class="url">${esc(w.qrUrl)}</span></p>
            <p class="small">${esc(w.curriculum)} ${esc(w.license)}</p>
            <p class="small">${esc(w.copyright)}</p>
          </div>
          <span class="page-no">2</span>
        </footer>
      </section>`;
  }

  function answerSheet(w) {
    const g = w.beamLegend;
    const cards = BOARDS.map((b, i) => {
      const a = w.answers[i];
      return `
          <article class="board-card answer">
            <h3><span class="num">${i + 1}</span>${esc(w.boards[i].name)}</h3>
            <div class="board" role="img" aria-label="${label(`${w.boards[i].name}. ${a.path}`)}">${svgOf(`${b.id}-answer.svg`)}</div>
            <p class="taps"><strong>${esc(a.taps)}</strong></p>
            <p class="path">${esc(a.path)}</p>
          </article>`;
    }).join('');
    return `
      <section class="sheet sheet-answers" aria-label="${esc(w.answersTitle)}">
        <header class="sheet-head">
          <div class="head-row">
            <div>
              <p class="kicker">${esc(w.kicker)} · ${esc(w.answersKicker)}</p>
              <h2 class="sheet-title">${esc(w.answersTitle)}</h2>
              <p class="sheet-sub">${esc(w.title)}</p>
            </div>
            <div class="beam-legend">
              <p><strong>${esc(w.beamLegendH)}</strong></p>
              <ul>
                ${COLORS.map((c) => `<li>${BEAM[c]}${GLYPH[c] ?? ''}${esc(g[c])}</li>`).join('\n                ')}
                <li><span class="badge">1</span>${esc(g.tap)}</li>
              </ul>
            </div>
          </div>
        </header>
        <section class="boards">${cards}
        </section>
        <section class="concept-answers">
          <h3>${esc(w.conceptAnswersH)}</h3>
          <ol>${w.conceptAnswers.map((a) => `<li>${esc(a.replace(/^\d\.\s*/, ''))}</li>`).join('')}</ol>
        </section>
      </section>`;
  }
}

/**
 * 문구의 탭 목록이 엔진이 만든 boards.json과 같은지. 문구를 고치다 정답이 어긋나면
 * 학습지는 조용히 틀린 답을 가르친다. 그러기 전에 빌드를 멈춘다.
 */
function checkAgainstEngine(slug, BOARDS, board) {
  for (const b of BOARDS) {
    const lv = board.levels.find((l) => l.id === b.id);
    if (!lv) throw new Error(`학습지 ${slug}: boards.json에 ${b.id}번 판이 없다`);
    const engine = Object.fromEntries(lv.rotate.map((r) => [r.cell, r.taps]));
    const mine = JSON.stringify(Object.entries(b.taps).sort());
    const theirs = JSON.stringify(Object.entries(engine).sort());
    if (mine !== theirs) throw new Error(`학습지 ${slug} ${b.id}번 판: 문구 ${mine} ≠ 엔진 ${theirs}`);
  }
}
