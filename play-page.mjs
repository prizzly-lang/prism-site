/**
 * 체험판 페이지: `/play/`, `/en/play/`, `/ja/play/`, `/zh-Hans/play/` … (사이트 언어마다 하나).
 *
 * 2026-12-03 전에는 prism 저장소 `npm run demo`가 만든 `index.html`을 그대로 복사해 올렸다.
 * 그래서 한국어 한 장뿐이었고(제목·설명·공유 카드·`<html lang>`이 한국어 고정), 사이트 머리말이
 * 없어 「해 보기」를 누르면 주 메뉴가 사라졌다. 이제 HTML은 여기서 만들고, prism 저장소는
 * 게임 번들(`play/assets/`)만 넣는다(`npm run demo -- --site ../prism-site`).
 *
 * 게임의 언어: 페이지가 `<meta name="prism-lang">`으로 알려 주면 게임 설정이 「기기 설정」일 때
 * 그 언어로 뜬다(prism `src/game/i18n.ts`의 `pageLang`). 한국어 `/play/`에는 적지 않는다.
 * 예전 링크(스토어 설명, 글, 다른 언어 페이지)가 전부 `/play/`를 가리키므로 거기서는 예전처럼
 * 브라우저 언어를 따른다. 게임이 모르는 사이트 언어(스페인어·프랑스어·인도네시아어·독일어·포르투갈어(브라질)·베트남어·이탈리아어·터키어·중국어(번체)·태국어·러시아어)는 영어로 띄운다.
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 같은 처리(영어로 띄움. zh-Hant도 zh-Hans 게임 언어로 넘기지 않는다).
 *
 * 배치: 머리말 아래를 게임이 꽉 채운다. 게임은 캔버스 크기를 부모 크기(clientWidth/Height)로
 * 재므로 `#app`을 화면 전체(fixed) 대신 머리말 아래 영역(absolute)에 둔다. 바닥글은 두지 않는다
 * (게임 화면 아래로 스크롤이 생긴다). 검색과 화면 읽기 프로그램을 위해 제목과 한 줄 설명을
 * 화면 밖에 둔다.
 *
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 셋 다 게임이 모르는 언어라 es·fr처럼 영어로 띄운다.
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 같은 처리(영어로 띄움).
 */

import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { LANGS, esc, playPath } from './site.mjs';
import { page } from './ui/page.mjs';

/** 게임(앱)이 지원하는 언어. prism `src/game/i18n.ts`의 LANGS와 같아야 한다. */
const GAME_LANGS = ['ko', 'en', 'ja', 'zh-Hans'];

/** 이 페이지들을 마지막으로 고친 날(sitemap lastmod). */
export const PLAY_UPDATED = '2026-12-03';

const PLAY_TEXT = {
  ko: {
    title: 'PRISM 체험판: 14판 무료로 해보기',
    ogTitle: 'PRISM 체험판: 14판을 설치 없이',
    desc: '설치 없이 브라우저에서 바로. PRISM 1챕터 14판을 무료로 해볼 수 있습니다. 탭하면 빛이 꺾이는, 규칙이 하나뿐인 퍼즐.',
  },
  en: {
    title: 'PRISM demo: play 14 puzzles free in your browser',
    ogTitle: 'PRISM demo: 14 puzzles, no install',
    desc: 'No install, right in your browser. Play all 14 levels of PRISM chapter 1 for free: a one-rule puzzle where a tap bends the light.',
  },
  ja: {
    title: 'PRISM 体験版：14面を無料でプレイ',
    ogTitle: 'PRISM 体験版：インストール不要で14面',
    desc: 'インストール不要、ブラウザですぐ遊べます。PRISM第1章の14面を無料でプレイできます。タップすると光が曲がる、ルールがひとつだけのパズルです。',
  },
  'zh-Hans': {
    title: 'PRISM 试玩版：免费玩 14 关',
    ogTitle: 'PRISM 试玩版：无需安装，14 关',
    desc: '无需安装，在浏览器里直接玩。PRISM 第 1 章的 14 关全部免费。点一下，光就会转弯，规则只有一条的解谜游戏。',
  },
  es: {
    title: 'Demo de PRISM: juega 14 puzles gratis en el navegador',
    ogTitle: 'Demo de PRISM: 14 puzles sin instalar nada',
    desc: 'Sin instalar nada, directamente en tu navegador. Juega gratis los 14 niveles del capítulo 1 de PRISM, un puzle de una sola regla en el que cada toque desvía la luz. El juego está en inglés.',
  },
  fr: {
    title: 'Démo de PRISM : 14 puzzles gratuits dans le navigateur',
    ogTitle: 'Démo de PRISM : 14 puzzles sans installation',
    desc: 'Sans installation, directement dans votre navigateur. Jouez gratuitement aux 14 niveaux du chapitre 1 de PRISM, un puzzle à une seule règle où chaque toucher fait dévier la lumière. Le jeu est en anglais.',
  },
  id: {
    title: 'Demo PRISM: mainkan 14 teka-teki gratis di browser',
    ogTitle: 'Demo PRISM: 14 teka-teki tanpa instalasi',
    desc: 'Tanpa instalasi, langsung di browser. Mainkan gratis 14 level bab 1 PRISM, teka-teki dengan satu aturan saja: setiap ketukan membelokkan cahaya. Gimnya dalam bahasa Inggris.',
  },
  de: {
    title: 'PRISM-Demo: 14 Rätsel kostenlos im Browser spielen',
    ogTitle: 'PRISM-Demo: 14 Rätsel ohne Installation',
    desc: 'Ohne Installation, direkt im Browser. Spiel die 14 Level von Kapitel 1 von PRISM kostenlos: ein Rätsel mit nur einer Regel, bei dem jedes Tippen das Licht umlenkt. Das Spiel ist auf Englisch.',
  },
  'pt-BR': {
    title: 'Demo do PRISM: jogue 14 quebra-cabeças grátis no navegador',
    ogTitle: 'Demo do PRISM: 14 quebra-cabeças sem instalar nada',
    desc: 'Sem instalar nada, direto no navegador. Jogue de graça os 14 níveis do capítulo 1 do PRISM, um quebra-cabeça de uma regra só em que cada toque desvia a luz. O jogo está em inglês.',
  },
  vi: {
    title: 'Bản thử PRISM: chơi miễn phí 14 câu đố ngay trên trình duyệt',
    ogTitle: 'Bản thử PRISM: 14 câu đố, không cần cài đặt',
    desc: 'Không cần cài đặt, chơi ngay trên trình duyệt. Chơi miễn phí 14 màn của chương 1 PRISM, trò chơi giải đố chỉ có một luật: mỗi lần chạm làm ánh sáng đổi hướng. Trò chơi bằng tiếng Anh.',
  },
  it: {
    title: 'Demo di PRISM: gioca gratis 14 puzzle nel browser',
    ogTitle: 'Demo di PRISM: 14 puzzle senza installare nulla',
    desc: 'Senza installare nulla, direttamente nel browser. Gioca gratis i 14 livelli del capitolo 1 di PRISM, un puzzle con una sola regola in cui ogni tocco devia la luce. Il gioco è in inglese.',
  },
  tr: {
    title: 'PRISM demosu: 14 bulmacayı tarayıcıda ücretsiz oyna',
    ogTitle: 'PRISM demosu: kurulum gerektirmeyen 14 bulmaca',
    desc: 'Kurulum yok, doğrudan tarayıcında. PRISM’in 1. bölümündeki 14 seviyeyi ücretsiz oyna: tek kuralı olan, her dokunuşun ışığı saptırdığı bir bulmaca. Oyun İngilizcedir.',
  },
  'zh-Hant': {
    title: 'PRISM 試玩版：免費玩 14 關',
    ogTitle: 'PRISM 試玩版：免安裝，14 關',
    desc: '免安裝，直接在瀏覽器裡玩。免費試玩 PRISM 第 1 章的 14 個關卡，規則只有一條的光線謎題：每點一下，光就會轉彎。遊戲為英文版。',
  },
  th: {
    title: 'เดโม PRISM: เล่นปริศนา 14 ด่านฟรีบนเบราว์เซอร์',
    ogTitle: 'เดโม PRISM: ปริศนา 14 ด่าน ไม่ต้องติดตั้ง',
    desc: 'ไม่ต้องติดตั้ง เล่นบนเบราว์เซอร์ได้ทันที เล่นฟรี 14 ด่านในบทที่ 1 ของ PRISM เกมปริศนาแสงที่มีกติกาเดียว คือแตะหนึ่งครั้งแล้วแสงจะเปลี่ยนทิศ เกมเป็นภาษาอังกฤษ',
  },
  ru: {
    title: 'Демо PRISM: 14 головоломок бесплатно в браузере',
    ogTitle: 'Демо PRISM: 14 головоломок без установки',
    desc: 'Ничего устанавливать не нужно, играйте прямо в браузере. Бесплатно доступны 14 уровней 1-й главы PRISM, головоломки со светом с единственным правилом: каждое нажатие меняет путь луча. Игра на английском языке.',
  },
};

/** 게임 번들의 진입 파일 둘(해시 이름). 하나씩만 있어야 한다. */
function bundle(root) {
  const files = readdirSync(resolve(root, 'play/assets'));
  const one = (re) => {
    const hit = files.filter((f) => re.test(f));
    if (hit.length !== 1) throw new Error(`play/assets에 ${re}가 ${hit.length}개다. prism에서 npm run demo -- --site 로 다시 넣는다.`);
    return `/play/assets/${hit[0]}`;
  };
  return { js: one(/^index-.*\.js$/), css: one(/^index-.*\.css$/) };
}

export function playPages(root) {
  const { js, css } = bundle(root);
  const alternates = Object.fromEntries(LANGS.map((l) => [l, playPath(l)]));
  return LANGS.map((lang) => {
    const t = PLAY_TEXT[lang];
    if (!t) throw new Error(`PLAY_TEXT에 ${lang}이 없다(play-page.mjs).`);
    const gameLang = lang === 'ko' ? null : GAME_LANGS.includes(lang) ? lang : 'en';
    const headExtra = `
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="color-scheme" content="light" />${gameLang ? `\n    <meta name="prism-lang" content="${gameLang}" />` : ''}
    <script type="module" crossorigin src="${js}"></script>
    <link rel="stylesheet" crossorigin href="${css}" />
    <style>
      /* 게임 CSS(층 없음) 뒤에 둔다. 머리말 아래를 게임이 채운다. 이유는 play-page.mjs 머리 주석. */
      html, body { height: 100%; }
      body { display: flex; flex-direction: column; overflow: hidden; }
      .play-main { flex: 1 1 auto; min-height: 0; position: relative; }
      .play-main #app { position: absolute; inset: 0; }
      /* 게임 CSS의 \`* { margin: 0; padding: 0 }\`(층 없음)이 사이트 머리말(@layer)의 여백을 이긴다. 되살린다. */
      .site-header__inner { margin-inline: auto; padding: var(--s-1) var(--s-3); }
      .skip-link { padding: var(--s-1) var(--s-2); }
      @media (max-width: 40rem) { .lang-switch { margin-left: auto; } }
    </style>`;
    return {
      path: playPath(lang),
      updated: PLAY_UPDATED,
      sitemap: 'core',
      html: page({
        lang,
        title: t.title,
        ogTitle: t.ogTitle,
        desc: t.desc,
        path: playPath(lang),
        alternates,
        section: 'play',
        footer: false,
        mainClass: 'play-main',
        headExtra,
        ld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: t.title, description: t.desc, inLanguage: lang }],
        main: `      <h1 class="visually-hidden">${esc(t.title)}</h1>
      <p class="visually-hidden">${esc(t.desc)}</p>
      <div id="app">
        <canvas id="stage"></canvas>
        <div id="ui"></div>
      </div>`,
      }),
    };
  });
}
