/**
 * 사이트 생성기. `node build.mjs`
 *
 * 페이지를 언어마다 손으로 관리하면 **반드시 어긋난다.** 한국어에만 문단을 하나 고치고
 * 나머지 셋을 잊는 날이 오고, 그 어긋남은 화면에 아무 표시도 나지 않는다. 그래서 내용은
 * 데이터 파일에 두고 HTML은 전부 여기서 만든다.
 *
 * 파일 지도(SITE-UX-PLAN.md 4절)
 *   site.mjs              사이트 구조: 언어, 주 메뉴, 개념 순서, 패밀리 사이트, 화면 글자
 *   ui/page.mjs           모든 페이지의 틀(<head>, 머리말, 바닥글)
 *   ui/nav.mjs            브레드크럼, 개념 사이드바, 이전·다음
 *   ui/content.mjs        본문 블록, 스토어 버튼, 접기
 *   css/*.css             디자인 시스템(tokens → base → layout → components, sheet). 여기서 묶는다
 *   build.mjs             앱 소개 첫 화면(아래 L)과 모든 페이지 출력, sitemap·robots·llms, 검사
 *   article-page.mjs + articles/          글
 *   learn-page.mjs + learn/               개념(배우기)
 *   worksheet-page.mjs + worksheets/<slug>.mjs   학습지(PDF는 print-worksheet.mjs, 발행 전 검사는
 *                         check-worksheets.mjs와 tools/pdf-gray.swift)
 *   daily-page.mjs + daily/  오늘의 빛 퍼즐(재료는 prism 저장소 tools/make-daily.ts·daily-site.ts)
 *   pages/                개인정보·지원(4개 언어), 에이드리븐 소개, 404, 디자인 견본
 *
 * AEO/GEO(자세한 근거는 prism 저장소 docs/SITE-AEO.md): 언어마다 독립된 문서, 실제로 있는 언어끼리만 hreflang,
 * 페이지마다 JSON-LD(앱 MobileApplication·FAQPage·VideoObject, 사이트 WebSite, 글 Article,
 * 개념 DefinedTerm, 학습지 LearningResource, 경로 BreadcrumbList).
 *
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 게임은 세 언어를 지원하지 않아
 * es·fr처럼 영어 영상(site.mjs appLang)을 쓰고, llms.txt의 「언어」 줄은 게임이 지원하는 네 언어 그대로 둔다.
 *
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 같은 방식이고, 안드로이드 문답은 현재 ko를 옮겼다(옛 「같은 가격」 문구 아님).
 *
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 같은 방식이다. zh-Hant는 ja·zh-Hans처럼 문장 사이를 띄우지 않고(NOSPACE 집합),
 * 게임 영상·체험판은 영어(간체 영상으로 가지 않는다). 홈 hero 문장의 `scale` 줄이 vi·it·tr에 빠져 「undefined」로 찍히던 것을 같이 채웠다.
 */

import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { ORIGIN, APPSTORE, PLAYSTORE, APP_ID, ORG, updatedLine, LANGS, appLang, LANG_NAME, esc, plain, homeOf, learnPath, worksheetsPath, aboutPath, ANALYTICS, cfBeacon } from './site.mjs';
import { ARTICLES, articlesIn, articlePathOf } from './articles/index.mjs';
import { articlePage, articleSitemap, articleLlmsSection } from './article-page.mjs';
import { wsLangsOf, WORKSHEETS, wsPathOf, worksheetPages } from './worksheet-page.mjs';
import { learnPages, LEARN } from './learn-page.mjs';
import { dailyPages } from './daily-page.mjs';
import { playPages } from './play-page.mjs';
import { docPages } from './pages/doc-page.mjs';
import { aboutPages } from './pages/about.mjs';
import { notFoundPage } from './pages/not-found.mjs';
import { designPage } from './pages/design.mjs';
import { page } from './ui/page.mjs';
import { storeLinks, disclosure } from './ui/content.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

/** 스토어에 실제로 올라간 버전. JSON-LD가 이 값을 그대로 쓴다. 버전을 올릴 때 잊지 않도록 한 곳에 둔다. */
const VERSION = '1.11';
/*
  Android 1.7이 먼저 나갔고(2026-12-07) iOS 1.7은 2026-12-08에 출시했다. JSON-LD의 softwareVersion은
  값이 하나라 iOS(VERSION)를 따르고, llms.txt에는 둘을 따로 적는다.
*/
const ANDROID_VERSION = '1.11';

/**
 * 앱 소개 첫 화면 내용을 마지막으로 고친 날. sitemap의 lastmod가 이 값을 쓴다.
 *
 * 예전에는 빌드한 날을 모든 주소에 찍었다. Bing은 lastmod를 재수집 신호로 쓰는데,
 * 고치지 않은 페이지까지 매번 「오늘 바뀜」이라고 하면 그 값을 믿지 않게 된다.
 * 문구를 고칠 때 이 날짜도 같이 고친다. 다른 페이지는 각자 자기 날짜를 갖는다.
 */
const SITE_UPDATED = '2026-12-09';

/** 홈 맨 아래 「평가 남기기」 한 줄. 앞 글 + App Store 평가 직행 링크 + Google Play 링크. */
const REVIEW_LINE = {
  ko: ['PRISM이 마음에 드셨다면 평가를 남겨 주세요.', 'App Store에서 평가하기', 'Google Play에서 평가하기'],
  en: ['If you enjoy PRISM, a rating helps a lot.', 'Rate on the App Store', 'Rate on Google Play'],
  ja: ['PRISM を気に入っていただけたら、評価をお寄せください。', 'App Store で評価する', 'Google Play で評価する'],
  'zh-Hans': ['如果你喜欢 PRISM，欢迎留下评价。', '在 App Store 评分', '在 Google Play 评分'],
  'zh-Hant': ['如果你喜歡 PRISM，歡迎留下評價。', '在 App Store 評分', '在 Google Play 評分'],
  es: ['Si te gusta PRISM, una valoración nos ayuda mucho.', 'Valorar en App Store', 'Valorar en Google Play'],
  fr: ['Si PRISM vous plaît, une note nous aide beaucoup.', 'Noter sur l’App Store', 'Noter sur Google Play'],
  id: ['Jika kamu suka PRISM, beri kami penilaian ya.', 'Beri nilai di App Store', 'Beri nilai di Google Play'],
  de: ['Wenn dir PRISM gefällt, freuen wir uns über eine Bewertung.', 'Im App Store bewerten', 'Bei Google Play bewerten'],
  'pt-BR': ['Se você gosta de PRISM, deixe uma avaliação.', 'Avaliar na App Store', 'Avaliar no Google Play'],
  vi: ['Nếu bạn thích PRISM, hãy để lại đánh giá nhé.', 'Đánh giá trên App Store', 'Đánh giá trên Google Play'],
  it: ['Se ti piace PRISM, lascia una valutazione.', 'Valuta su App Store', 'Valuta su Google Play'],
  tr: ['PRISM’i beğendiysen bir değerlendirme bırakırsan çok sevinirim.', 'App Store’da değerlendir', 'Google Play’de değerlendir'],
  th: ['ถ้าชอบ PRISM ช่วยให้คะแนนได้ไหม', 'ให้คะแนนบน App Store', 'ให้คะแนนบน Google Play'],
  ru: ['Если вам нравится PRISM, оставьте, пожалуйста, оценку.', 'Оценить в App Store', 'Оценить в Google Play'],
};
const reviewLine = (lang) => {
  const [a, b, c] = REVIEW_LINE[lang] || REVIEW_LINE.en;
  return `<p class="closer__review">${esc(a)} <a href="${esc(APPSTORE)}?action=write-review" rel="noopener">${esc(b)}</a> · <a href="${esc(PLAYSTORE)}" rel="noopener">${esc(c)}</a></p>`;
};


/*
  영상은 앱 UI가 그대로 찍혀 있어 **언어별**이다. 1.6(종이와 잉크)부터는 네 언어
  모두 iOS 시뮬레이터에서 앱을 실제로 돌려 녹화한다(prism 저장소 docs/PREVIEW.md의
  「사이트용 영상」). 자동화·헤드리스 브라우저로는 찍지 않는다.
  `requestAnimationFrame`이 그런 환경에서 제대로 안 돌아 애니메이션이 얼어붙은
  채로 찍히기 때문이다(자세한 경위는 prism 저장소 `docs/SITE-TODO.md` 참고).
*/
// 영상 길이(초, 반올림). 영상을 바꾸면 ffprobe로 다시 재서 고친다. 게임이 지원하지 않는 사이트 언어(es·fr·id·de·pt-BR·vi·it·tr·zh-Hant·th·ru)는 영어 영상을 쓴다(site.mjs appLang).
const VIDEO_SEC = { ko: 28, en: 26, ja: 27, 'zh-Hans': 27 };

const L = {
  ko: {
    title: 'PRISM: 빛의 퍼즐 · 빛을 접어 결정을 밝힌다',
    desc: "탭하면 빛이 꺾입니다. 규칙이 하나뿐인 미니멀 퍼즐. 300레벨, 정답은 모두 하나, 전부 무료. 구독도 가입도 없고, 광고는 힌트를 위해 직접 고를 때만.",
    /*
      「접어」다. 「꺾어」가 아니다.

      동작 자체는 90도 반사이므로 설명문에서는 「꺾인다」를 쓴다(아래 lead,
      Play 짧은 설명). 하지만 이 한 줄은 설명이 아니라 **어조**이고, 앱의
      타이틀 화면과 App Store 부제가 같은 말을 한다. 세 곳이 한 목소리여야
      한다. 한때 여기만 「꺾어」로 바꿨다가 되돌렸다.
    */
    tagline: '빛을 접어 결정을 밝힌다',
    what: "iPhone·iPad·Android용 빛 퍼즐 게임입니다. 무료로 받으면 300판이 처음부터 전부 열려 있습니다.",
    videoPlay: '영상 재생',
    videoPause: '영상 일시정지',
    heroAlt: '흰 빛이 프리즘을 지나 빨강과 초록으로 갈라져 결정 두 개를 켠 판, 위에서 결정 친구 셋이 만세를 부른다',
    cta: 'App Store에서 받기',
    ctaAndroid: 'Google Play에서 받기',
    ctaDemo: '먼저 14판 해보기',
    ruleH: '규칙은 하나입니다',
    lead: '탭하면 조각이 90° 돌고, 빛은 그 즉시 새로운 길을 찾습니다. 모든 결정에 정확히 요구된 색을 동시에 비추면 그 판은 풀립니다. 그것뿐이고, 설명서는 없습니다. 레벨이 규칙을 가르칩니다.',
    videoH: '30초면 무슨 게임인지 압니다',
    videoCap: '실제 플레이 화면입니다. 소리는 없습니다.',
    h1Sub: "빛 퍼즐 게임",
    maker: "서울의 에이드리븐(A Driven Inc.)이 만듭니다.",
    scale: "PRISM(에이드리븐)은 7챕터, 300판으로 이루어져 있습니다.",
    videoDesc: "실제 PRISM 플레이 30초. 거울과 프리즘을 탭해 돌려 빛을 결정까지 보냅니다. 소리는 없습니다.",
    offerDesc: "무료로 받아 300판 전부를 할 수 있습니다. 보상형 광고는 힌트를 위해 직접 누를 때만 나옵니다.",
    faqGuide: "교사용 안내 글",
    opticsMore: "챕터마다 나오는 빛의 원리를 그림으로 더 보기",
    ruleCap: '첫 번째 레벨. 거울을 한 번 탭하면 풀립니다.',
    facts: [
      '<strong>300개</strong> 퍼즐, 일곱 개의 챕터',
      '모든 퍼즐의 <strong>정답은 하나뿐</strong>입니다',
      '표시되는 최소 탭 수는 <strong>전수 탐색으로 증명한</strong> 실제 최솟값입니다',
      "강제 광고 없음 · 구독 없음 · 회원가입 없음",
      "힌트용으로 직접 고른 광고를 볼 때 말고는 네트워크를 쓰지 않습니다",
    ],
    stats: [
      ['300', '퍼즐'],
      ['7', '챕터'],
      ['1', '판마다 정답'],
      ['0', "강제 광고 · 구독 · 가입"],
    ],
    chaptersH: '일곱 개의 챕터',
    chaptersLead: '레벨이 순서대로 광학을 가르칩니다. 새 조각은 챕터가 시작될 때 하나씩만 들어옵니다.',
    chapters: [
      ['반사', '거울이 빛을 90도로 꺾습니다'],
      ['분열', '반투명 거울은 빛을 통과시키면서 동시에 반사합니다'],
      ['분산', '프리즘이 흰 빛을 빨강·초록·파랑으로 가릅니다'],
      ['혼합', '두 빛이 한 결정에서 겹치면 새로운 색이 됩니다'],
      ['정제', '필터는 원하는 성분만 남깁니다'],
      ['수렴', '배운 조각을 한 판에서 이어 붙입니다. 진짜 분광기도 이렇게 만듭니다'],
      ['편광', '무늬가 엇갈린 편광판은 빛을 지웁니다'],
    ],
    opticsH: '진짜 광학입니다',
    opticsP: '거울의 반사각, 프리즘의 분산, 빛의 가산혼합, 엇갈린 편광판이 빛을 지우는 현상은 실제 물리 그대로입니다. 챕터마다 원리 카드가 열리고, 탭하기 전과 후를 그림 두 장으로 나란히 보여줍니다. 초등학생이 읽을 수 있게 썼습니다. 게임이 실제 물리와 어디서 달라지는지도 함께 적어뒀습니다.',
    a11yH: '색을 구분하기 어려워도 끝까지 풀 수 있습니다',
    a11yP: '모든 결정에는 요구하는 색이 도형으로 함께 각인되어 있습니다. 섞인 색은 성분 도형이 나란히 놓입니다. 노란 결정에는 삼각형과 사각형이 함께 새겨집니다. 색을 전혀 보지 못해도 300개 퍼즐 전부를 풀 수 있습니다.',
    a11yMore: [
      '글자 크기를 보통 · 크게 · 아주 크게 중에서 고를 수 있습니다',
      '기기의 「동작 줄이기」를 켜면 화면 연출이 줄어듭니다',
      '탭이 조금 빗나가도 가장 가까운 조각이 돌아갑니다',
    ],
    mixCap: '빨강과 초록을 함께 보내면 노랑이 됩니다. 결정에 삼각형과 사각형이 함께 새겨진 이유입니다.',
    glyphs: [['빨강', '삼각형'], ['초록', '사각형'], ['파랑', '원']],
    langsH: '네 가지 언어',
    langsP: '한국어, English, 日本語, 简体中文을 지원합니다. 기기 언어를 따르거나 설정에서 직접 고를 수 있습니다.',
    faqH: '자주 묻는 것',
    faq: [
      ["광고가 있나요?", "게임을 방해하는 광고는 없습니다. 300판은 iPhone·iPad·Android 모두 무료입니다. 힌트는 3개로 시작하고 4시간마다 1개씩 다시 채워집니다(최대 3개). 힌트가 0이면 「광고 보고 힌트 받기」를 눌러 짧은 보상형 영상 광고를 보고 힌트를 받을 수 있고, 누르지 않으면 광고는 나오지 않습니다. PRISM이 유료이던 때 구입한 분은 힌트가 무제한이고 광고도 나오지 않습니다. 구독도, 회원가입도, 로그인도 없습니다."],
      ["인터넷 없이 되나요?", "됩니다. 비행기 안에서도, 지하철에서도, 신호가 없는 곳에서도 그대로 동작합니다. 힌트용으로 직접 고른 광고를 볼 때만 인터넷에 연결합니다. 진행 상황은 이 기기 안에만 저장되고 어디로도 전송되지 않습니다."],
      ['색약인데 할 수 있나요?', '할 수 있습니다. 모든 결정에 요구하는 색이 도형으로 함께 새겨져 있어(빨강은 삼각형, 초록은 사각형, 파랑은 원) 색을 전혀 보지 못해도 300판 전부를 풀 수 있습니다.'],
      ['몇 판이고 얼마나 어렵나요?', '일곱 챕터에 300판입니다. 모든 판에 정답이 하나뿐이라 운으로 풀리지 않고, 막히면 반드시 이유가 있습니다. 표시되는 최소 탭 수는 전수 탐색으로 증명한 실제 최솟값입니다.'],
      ["안드로이드 버전이 있나요?", "있습니다. 같은 300판이고, iOS와 Android 모두 무료이며 힌트 규칙도 같습니다."],
      ['용량이 얼마나 되나요?', '5MB가 되지 않습니다. 이미지 파일이 한 장도 없기 때문입니다. 화면의 빛과 도형은 전부 코드로 그립니다.'],
      ['수업에 쓸 수 있나요?', '쓸 수 있습니다. 일곱 챕터가 반사, 빔 분할, 프리즘 분산, 빛의 삼원색, 색 필터, 분광, 편광을 하나씩 다루고, 챕터를 시작할 때 실제 물리와 게임이 단순화한 점을 카드로 설명합니다. 챕터별 원리와 학생에게 던질 질문을 정리한 교사용 안내 글이 이 사이트에 있습니다.'],
      ['「Prism - Daily Light Puzzle」과 같은 게임인가요?', '아닙니다. PRISM(에이드리븐)은 300판, 7챕터의 빛 퍼즐입니다. Reddit의 「Prism - Daily Light Puzzle」, Prism Riddle은 이름만 비슷한 다른 회사의 다른 게임이라 판 수도 구성도 다릅니다. 이 게임의 정식 이름은 「PRISM: 빛의 퍼즐」이고, App Store 번호는 6803019903, Google Play 주소는 co.adriven.prism입니다.'],
      ['「Prism」이라는 다른 퍼즐 게임과 같은 건가요?', '아닙니다. 이 게임의 정식 이름은 「PRISM: 빛의 퍼즐」이고 에이드리븐(A Driven Inc.)이 만듭니다. App Store 번호는 6803019903, Google Play 주소는 co.adriven.prism입니다. Prism Riddle, Prism - Daily Light Puzzle, Prism Out, Prismlight 같은 이름이 비슷한 빛 퍼즐은 다른 회사가 만든 다른 게임입니다.'],
    ],
  },

  en: {
    title: 'PRISM: Light Puzzle · Bend light. Wake the crystals.',
    desc: "Tap and the light bends. A minimal puzzle with exactly one rule. 300 levels, one solution each, all free. No subscription, no sign-up; an optional ad only if you choose it for a hint.",
    tagline: 'Bend light. Wake the crystals.',
    what: "A light puzzle game for iPhone, iPad and Android. Free to download, with all 300 levels open from the start.",
    videoPlay: 'Play video',
    videoPause: 'Pause video',
    heroAlt: 'A solved board: white light splits in a prism into red and green and lights two crystals, while three crystal friends cheer above',
    cta: 'Get it on the App Store',
    ctaAndroid: 'Get it on Google Play',
    ctaDemo: 'Try 14 levels first',
    ruleH: 'There is only one rule',
    lead: 'Tap a piece and it turns 90°; the light finds a new path instantly. Light every crystal with exactly the color it asks for, all at once, and the board is solved. That is the only rule, and there is no manual. The levels teach it.',
    videoH: 'Thirty seconds and you know the game',
    videoCap: 'Real gameplay. No sound.',
    h1Sub: "Light puzzle game",
    maker: "Made by A Driven Inc. in Seoul.",
    scale: "PRISM by A Driven has 300 levels in 7 chapters.",
    videoDesc: "30 seconds of real PRISM gameplay: tapping mirrors and prisms to bend light onto the crystals. No sound.",
    offerDesc: "Free to download with all 300 levels. An optional rewarded ad appears only when you choose to watch it for a hint.",
    faqGuide: "teacher's guide",
    opticsMore: "See each principle of light explained with diagrams",
    ruleCap: 'The first level. One tap on a mirror solves it.',
    facts: [
      '<strong>300</strong> puzzles across seven chapters',
      'Every puzzle has <strong>exactly one solution</strong>',
      'The par shown is the <strong>true minimum</strong>, found by exhaustive search',
      "No forced ads · no subscription · no sign-up",
      "It goes online only for an ad you choose to watch for a hint",
    ],
    stats: [
      ['300', 'puzzles'],
      ['7', 'chapters'],
      ['1', 'solution each'],
      ['0', "forced ads · subscriptions · sign-ups"],
    ],
    chaptersH: 'Seven chapters',
    chaptersLead: 'The levels teach optics in order. Each chapter introduces exactly one new piece.',
    chapters: [
      ['Reflect', 'a mirror turns light by 90 degrees'],
      ['Split', 'a half-silvered mirror passes light and reflects it at the same time'],
      ['Disperse', 'a prism splits white light into red, green and blue'],
      ['Mix', 'two beams meeting at one crystal make a new color'],
      ['Refine', 'a filter keeps only the component you want'],
      ['Converge', 'everything you have learned meets on one board, the way a real spectroscope chains its parts'],
      ['Polarize', 'crossed polarizers make light disappear'],
    ],
    opticsH: 'Real optics',
    opticsP: 'The angle of reflection, dispersion through a prism, additive color mixing, and crossed polarizers blocking light are real physics. Each chapter opens a principle card that shows the board before and after a single tap, side by side, written so a child can follow it. Where the game simplifies real physics, we say so.',
    a11yH: 'Playable without seeing color',
    a11yP: 'Every crystal also shows its required color as a shape, and mixed colors show their component shapes side by side: a yellow crystal carries a triangle and a square together. All 300 puzzles can be finished without distinguishing color.',
    a11yMore: [
      'Text size can be set to normal, large or extra large',
      'Turning on Reduce Motion cuts down the effects',
      'A tap that misses a piece by a little still rotates the nearest one',
    ],
    mixCap: 'Send red and green together and you get yellow. That is why the crystal carries both a triangle and a square.',
    glyphs: [['red', 'triangle'], ['green', 'square'], ['blue', 'circle']],
    langsH: 'Four languages',
    langsP: 'Korean, English, Japanese and Simplified Chinese. Follows your device language, or pick one in Settings.',
    faqH: 'Questions people ask',
    faq: [
      ["Are there ads?", "Nothing gets in the way of play. All 300 levels are free on iPhone, iPad and Android. You start with 3 hints and get 1 more every 4 hours (up to 3). When you are out, you can tap \"Watch an ad for a hint\" to watch one short optional video ad and get a hint; no ad ever appears unless you tap it. If you bought PRISM when it was paid, you keep unlimited hints and see no ads. No subscription, no sign-up, no sign-in."],
      ["Does it work without internet?", "Yes. It works on a plane, underground, anywhere with no signal. It only goes online to show an ad you chose to watch for a hint. Your progress is stored only on this device and is never sent anywhere."],
      ['Can I play if I am colorblind?', 'Yes. Every crystal carries its required color as a shape as well (red is a triangle, green a square, blue a circle), so all 300 puzzles can be finished without distinguishing color at all.'],
      ['How many levels, and how hard?', 'Seven chapters, 300 boards. Every board has exactly one solution, so nothing is solved by luck, and if you are stuck there is always a reason. The par shown is the true minimum, proven by exhaustive search.'],
      ["Is there an Android version?", "Yes. Same 300 puzzles, free on both iOS and Android, with the same hint rule."],
      ['How big is it?', 'Under 5 MB. There is not a single image file in the app. Every beam and shape is drawn in code.'],
      ['Can I use it to teach?', 'Yes. The seven chapters cover reflection, beam splitting, dispersion, additive color mixing, color filters, spectroscopy and polarization, and each opens with a card on the real physics and what the game simplifies. A teacher\'s guide on this site lists every chapter\'s principle with a question to ask students.'],
      ['Is this the same as other puzzle games called Prism?', 'No. PRISM by A Driven has 300 levels in 7 chapters. This game is PRISM: Light Puzzle, made by A Driven Inc. (에이드리븐) in Korea. Its App Store ID is 6803019903 and its Google Play ID is co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out and Prismlight are different light puzzle games by other makers.'],
    ],
  },

  ja: {
    title: 'PRISM：光のパズル｜光を折り、結晶を灯す',
    desc: "タップすると光が曲がります。ルールがひとつだけのミニマルなパズル。300レベル、答えはすべてひとつで、すべて無料。サブスクも会員登録もなく、広告はヒントのために自分で選んだときだけ。",
    tagline: '光を折り、結晶を灯す',
    what: "iPhone・iPad・Android向けの光のパズルゲームです。無料でダウンロードでき、300面が最初からすべて開いています。",
    videoPlay: '動画を再生',
    videoPause: '動画を一時停止',
    heroAlt: '白い光がプリズムで赤と緑に分かれ、二つの結晶を灯した盤面。上で結晶の仲間三人がばんざいしている',
    cta: 'App Store で入手',
    ctaAndroid: 'Google Play で入手',
    ctaDemo: 'まず14面を試す',
    ruleH: 'ルールはひとつだけ',
    lead: 'ピースをタップすると90°回り、光はその場で新しい道を見つけます。すべての結晶に求められた色をちょうど同時に当てると、その盤面はクリアです。ルールはそれだけで、説明書はありません。レベルが教えてくれます。',
    videoH: '30秒でどんなゲームかわかります',
    videoCap: '実際のプレイ画面です。音はありません。',
    h1Sub: "光のパズルゲーム",
    maker: "ソウルのA Driven Inc.が作っています。",
    scale: "PRISM（エイドリブン）は7チャプター、300面です。",
    videoDesc: "実際のPRISMのプレイ30秒。鏡とプリズムをタップして回し、光を結晶まで届けます。音はありません。",
    offerDesc: "無料でダウンロードして300面すべてを遊べます。リワード広告は、ヒントのために自分で選んだときだけ表示されます。",
    faqGuide: "先生向けのガイド",
    opticsMore: "光の原理を図でもっと見る",
    ruleCap: '最初のレベル。鏡を一度タップすると解けます。',
    facts: [
      '<strong>300</strong>のパズル、7つのチャプター',
      'すべてのパズルに<strong>答えはひとつだけ</strong>',
      '表示される最小タップ数は<strong>全探索で証明した</strong>本当の最小値です',
      "強制広告なし · サブスクなし · 会員登録なし",
      "ヒント用に自分で選んだ広告を見るとき以外はネットワークを使いません",
    ],
    stats: [
      ['300', 'パズル'],
      ['7', 'チャプター'],
      ['1', '盤面ごとの答え'],
      ['0', "強制広告 · 課金 · 登録"],
    ],
    chaptersH: '7つのチャプター',
    chaptersLead: 'レベルが順に光のしくみを教えます。新しいピースはチャプターごとにひとつずつ増えます。',
    chapters: [
      ['反射', '鏡が光を90度曲げます'],
      ['分割', 'ハーフミラーは光を通しながら同時に反射します'],
      ['分散', 'プリズムが白い光を赤・緑・青に分けます'],
      ['混色', '2本の光が1つの結晶で重なると新しい色になります'],
      ['フィルター', 'フィルターは必要な成分だけを残します'],
      ['収束', '学んだすべてが1つの盤面で出会います。本物の分光器もこうしてできています'],
      ['偏光', 'しまが交差した偏光板は光を消します'],
    ],
    opticsH: '本物の光学です',
    opticsP: '鏡の反射角、プリズムの分散、光の加法混色、交差した偏光板が光を消すしくみは実際の物理そのままです。チャプターごとに「しくみカード」が開き、タップの前と後を2枚の絵で並べて見せます。小学生が読めるように書きました。ゲームが実際の物理とどこで違うのかも一緒に書いてあります。',
    a11yH: '色が見分けにくくても最後まで解けます',
    a11yP: 'すべての結晶には求める色が図形としても刻まれています。混ざった色は成分の図形が並びます。黄色の結晶には三角と四角が一緒に刻まれます。色がまったく見えなくても300のパズルすべてを解けます。',
    a11yMore: [
      '文字の大きさを 標準・大・特大 から選べます',
      '端末の「視差効果を減らす」をオンにすると演出が控えめになります',
      'タップが少しずれても、いちばん近いピースが回ります',
    ],
    mixCap: '赤と緑を一緒に届けると黄色になります。結晶に三角と四角が一緒に刻まれているのはそのためです。',
    glyphs: [['赤', '三角'], ['緑', '四角'], ['青', '円']],
    langsH: '4つの言語',
    langsP: '한국어、English、日本語、简体中文に対応しています。端末の言語に従うか、設定で直接選べます。',
    faqH: 'よくある質問',
    faq: [
      ["広告はありますか？", "遊びをさえぎる広告はありません。300面はiPhone・iPad・Androidのどれでも無料です。ヒントは3個から始まり、4時間ごとに1個ずつ戻ります（最大3個）。ヒントが0になったら「広告を見てヒントをもらう」を押して、短いリワード動画広告を見るとヒントがもらえます。押さないかぎり広告は表示されません。PRISMが有料だった時期に購入した方は、ヒントが無制限で広告も表示されません。サブスクも、会員登録も、ログインもありません。"],
      ["インターネットなしで遊べますか？", "遊べます。飛行機の中でも、地下鉄でも、電波のない場所でもそのまま動きます。ヒント用に自分で選んだ広告を見るときだけネットワークに接続します。進行状況はこの端末の中だけに保存され、どこにも送信されません。"],
      ['色覚に特性がありますが遊べますか？', '遊べます。すべての結晶に求める色が図形としても刻まれているので（赤は三角、緑は四角、青は円）、色がまったく見えなくても300面すべてを解けます。'],
      ['何面あって、どのくらい難しいですか？', '7チャプターに300面です。すべての面に答えがひとつだけなので運では解けず、詰まったときは必ず理由があります。表示される最小タップ数は全探索で証明した本当の最小値です。'],
      ["Android版はありますか？", "あります。同じ300面で、iOSもAndroidも無料、ヒントのルールも同じです。"],
      ['容量はどのくらいですか？', '5MB もありません。画像ファイルが1枚もないからです。画面の光も図形もすべてコードで描いています。'],
      ['授業で使えますか？', '使えます。7つの章が反射、ビームスプリッター、プリズムの分散、光の三原色、色フィルター、分光、偏光をひとつずつ扱い、章の始めに本物の物理とゲームが単純化した点をカードで説明します。章ごとの原理と生徒への問いをまとめた先生向けのガイドがこのサイトにあります。'],
      ['「Prism」という名前のほかのパズルゲームと同じですか？', '違います。PRISM（エイドリブン）は7チャプター、300面です。このゲームの正式名は「PRISM：光のパズル」で、韓国のA Driven Inc.（エイドリブン）が作っています。App StoreのIDは6803019903、Google PlayのIDはco.adriven.prismです。Prism Riddle、Prism - Daily Light Puzzle、Prism Out、Prismlight、「PRISM 光を導くパズル」など名前の似た光のパズルは、別の会社の別のゲームです。'],
    ],
  },

  'zh-Hans': {
    title: 'PRISM：光线解谜｜折转光线，点亮结晶',
    desc: "点一下，光就会拐弯。只有一条规则的极简解谜。300 个关卡，每关只有一个答案，全部免费。没有订阅，无需注册；只有在你主动选择换取提示时才会出现广告。",
    tagline: '折转光线，点亮结晶',
    what: "适用于 iPhone、iPad 和 Android 的光线解谜游戏。免费下载，300 关从一开始就全部开放。",
    videoPlay: '播放视频',
    videoPause: '暂停视频',
    heroAlt: '白光经过棱镜分成红色和绿色，点亮两颗晶体的棋盘，上方三个晶体小伙伴在欢呼',
    cta: '在 App Store 获取',
    ctaAndroid: '在 Google Play 获取',
    ctaDemo: '先试玩 14 关',
    ruleH: '只有一条规则',
    lead: '点击元件，它会转 90 度，光立刻找到新的路径。让每个结晶都恰好收到它要求的颜色，同时点亮，这一关就解开了。规则只有这一条，也没有说明书，关卡自己会教你。',
    videoH: '三十秒就知道这是什么游戏',
    videoCap: '真实的游戏画面。没有声音。',
    h1Sub: "光线解谜游戏",
    maker: "由首尔的 A Driven Inc. 开发。",
    scale: "PRISM（A Driven）共有 7 个章节、300 关。",
    videoDesc: "30 秒真实的 PRISM 游戏画面：点击转动镜子和棱镜，把光送到晶体。没有声音。",
    offerDesc: "免费下载，全部 300 关都能玩。激励广告只在你为了提示而主动选择观看时才会出现。",
    faqGuide: "面向老师的指南",
    opticsMore: "用图解看更多光的原理",
    ruleCap: '第一关。点一次镜子就能解开。',
    facts: [
      '<strong>300</strong> 个谜题，七个章节',
      '每个谜题<strong>只有一个答案</strong>',
      '显示的最少点击次数是<strong>穷举验证过</strong>的真实最小值',
      "没有强制广告 · 没有订阅 · 无需注册",
      "除了观看你为提示主动选择的广告外，不使用网络",
    ],
    stats: [
      ['300', '谜题'],
      ['7', '章节'],
      ['1', '每关唯一解'],
      ['0', "强制广告 · 订阅 · 注册"],
    ],
    chaptersH: '七个章节',
    chaptersLead: '关卡会按顺序教你光的原理。每个章节只引入一种新元件。',
    chapters: [
      ['反射', '镜子把光转 90 度'],
      ['分束', '半透镜让光通过的同时也把它反射'],
      ['色散', '棱镜把白光分成红、绿、蓝'],
      ['混色', '两束光在同一个结晶上相遇会变成新的颜色'],
      ['滤光', '滤光片只留下你需要的成分'],
      ['汇聚', '学过的一切在一个盘面上相遇，真正的光谱仪就是这样组成的'],
      ['偏振', '条纹交叉的偏振片会让光消失'],
    ],
    opticsH: '这是真实的光学',
    opticsP: '镜子的反射角、棱镜的色散、光的加法混色、交叉的偏振片挡住光线，都是真实的物理。每个章节会打开一张原理卡片，把点击前和点击后的两幅图并排放在一起，写得连小学生都能看懂。游戏在哪里简化了真实物理，我们也一并写出来。',
    a11yH: '分不清颜色也能通关',
    a11yP: '每个结晶都把它要求的颜色同时刻成了图形。混合色会把成分图形并排放着，比如黄色结晶上同时刻着三角形和方形。即使完全看不到颜色，300 个谜题也都能解开。',
    a11yMore: [
      '文字大小可以选择 标准 · 大 · 特大',
      '打开设备的「减弱动态效果」后，画面特效会减少',
      '点击稍微偏一点，最近的元件也会转动',
    ],
    mixCap: '把红和绿一起送到，就得到黄色。这就是结晶上同时刻着三角形和方形的原因。',
    glyphs: [['红', '三角形'], ['绿', '方形'], ['蓝', '圆形']],
    langsH: '四种语言',
    langsP: '支持 한국어、English、日本語、简体中文。跟随设备语言，也可以在设置里直接选择。',
    faqH: '常见问题',
    faq: [
      ["有广告吗？", "没有会打断游戏的广告。300 关在 iPhone、iPad 和 Android 上都免费。提示一开始有 3 个，每 4 小时恢复 1 个（最多 3 个）。提示用完时，可以点“观看广告获得提示”，看一段简短的激励视频广告来获得提示；不点就不会出现广告。在游戏还是付费时购买过的用户，提示不受限制，也不会看到广告。没有订阅、注册和登录。"],
      ["没有网络能玩吗？", "能。在飞机上、地铁里、没有信号的地方都照常运行。只有观看你为提示主动选择的广告时才会联网。进度只保存在这台设备上，不会发送到任何地方。"],
      ['我有色觉障碍，能玩吗？', '能。每个结晶都把要求的颜色同时刻成了图形（红是三角形，绿是方形，蓝是圆形），即使完全看不到颜色，300 关也都能解开。'],
      ['一共多少关？难吗？', '七个章节，300 关。每关只有一个答案，所以不会靠运气解开；卡住的时候一定有原因。显示的最少点击次数是穷举验证过的真实最小值。'],
      ["有 Android 版吗？", "有。同样的 300 关，iOS 和 Android 都免费，提示规则也一样。"],
      ['占多大空间？', '不到 5MB。因为应用里连一张图片文件都没有，画面上的光和图形全部由代码绘制。'],
      ['能用来上课吗？', '能。七个章节分别讲反射、分束器、棱镜色散、光的三原色、滤光片、光谱分析和偏振，每章开头都有一张卡片，说明真实的物理以及游戏做了哪些简化。本站有一篇面向老师的指南，整理了每章的原理和可以问学生的问题。'],
      ['和其他名叫 Prism 的解谜游戏是同一个吗？', '不是。PRISM（A Driven）共有 7 个章节、300 关。本游戏的正式名称是“PRISM：光线解谜”，由韩国 A Driven Inc.（에이드리븐）开发。App Store ID 为 6803019903，Google Play ID 为 co.adriven.prism。Prism Riddle、Prism - Daily Light Puzzle、Prism Out、Prismlight 等名字相近的光线解谜，是其他公司的其他游戏。'],
    ],
  },

  /*
    2026-12-03: 스페인어·프랑스어를 더했다. 게임은 두 언어를 지원하지 않아 화면·영상·체험판이 영어로
    뜬다. 그래서 챕터 이름은 화면의 영어 이름을 두고 설명 앞에 뜻을 붙였고, 언어 절과 영상 설명에서
    게임이 영어로 보인다는 것을 밝힌다. 사실(1.5 기준)은 ko·en과 같다.
  */
  es: {
    title: 'PRISM: Light Puzzle · Dobla la luz y enciende los cristales',
    desc: "Toca y la luz cambia de dirección. Un puzle minimalista con una sola regla. 300 niveles, una única solución en cada uno, todos gratis. Sin suscripciones ni registro; un anuncio opcional solo si eliges verlo para conseguir una pista.",
    tagline: 'Dobla la luz y enciende los cristales',
    what: "Un juego de puzles de luz para iPhone, iPad y Android. Es gratis y los 300 niveles están abiertos desde el principio.",
    videoPlay: 'Reproducir vídeo',
    videoPause: 'Pausar vídeo',
    heroAlt: 'Tablero resuelto: la luz blanca atraviesa un prisma, se separa en rojo y verde y enciende dos cristales, mientras tres amigos de cristal lo celebran arriba',
    cta: 'Descárgalo en el App Store',
    ctaAndroid: 'Disponible en Google Play',
    ctaDemo: 'Prueba primero 14 niveles (en inglés)',
    ruleH: 'Solo hay una regla',
    lead: 'Toca una pieza y gira 90°; la luz encuentra al instante un camino nuevo. Cuando todos los cristales reciben a la vez exactamente el color que piden, el tablero queda resuelto. Esa es toda la regla, y no hay manual: los niveles te la enseñan.',
    videoH: 'En 30 segundos sabes de qué va el juego',
    videoCap: 'Partida real (el juego aparece en inglés). Sin sonido.',
    h1Sub: "Juego de puzles de luz",
    maker: "Creado por A Driven Inc., en Seúl.",
    scale: "PRISM, de A Driven, tiene 300 niveles en 7 capítulos.",
    videoDesc: "30 segundos de partida real de PRISM (en inglés): se tocan espejos y prismas para llevar la luz a los cristales. Sin sonido.",
    offerDesc: "Descarga gratuita con los 300 niveles. El anuncio opcional con recompensa solo aparece si eliges verlo para conseguir una pista.",
    faqGuide: "guía para docentes",
    opticsMore: "Ver cada principio de la luz explicado con dibujos",
    ruleCap: 'El primer nivel. Se resuelve tocando una vez el espejo.',
    facts: [
      '<strong>300</strong> puzles en siete capítulos',
      'Cada puzle tiene <strong>una única solución</strong>',
      'El mínimo de toques que se muestra es el <strong>mínimo real, demostrado por búsqueda exhaustiva</strong>',
      "Sin anuncios forzados · sin suscripciones · sin registro",
      "Solo usa la red para un anuncio que eliges ver a cambio de una pista",
    ],
    stats: [
      ['300', 'puzles'],
      ['7', 'capítulos'],
      ['1', 'solución por tablero'],
      ['0', "anuncios forzados · suscripciones · registros"],
    ],
    chaptersH: 'Siete capítulos',
    chaptersLead: 'Los niveles enseñan óptica en orden. Cada capítulo añade una sola pieza nueva. Los nombres aparecen en inglés, como en el juego.',
    chapters: [
      ['Reflect', 'Reflejar: un espejo gira la luz 90 grados'],
      ['Split', 'Dividir: un espejo semitransparente deja pasar la luz y a la vez la refleja'],
      ['Disperse', 'Dispersar: un prisma separa la luz blanca en rojo, verde y azul'],
      ['Mix', 'Mezclar: dos haces que coinciden en un cristal forman un color nuevo'],
      ['Refine', 'Refinar: un filtro deja solo el componente que quieres'],
      ['Converge', 'Converger: todo lo aprendido se reúne en un mismo tablero, como las piezas de un espectroscopio real'],
      ['Polarize', 'Polarizar: dos polarizadores con las rayas cruzadas borran la luz'],
    ],
    opticsH: 'Óptica de verdad',
    opticsP: 'El ángulo de reflexión de un espejo, la dispersión en un prisma, la mezcla aditiva de la luz y la luz que desaparece entre dos polarizadores cruzados son física real. Cada capítulo abre una tarjeta del principio que muestra el tablero antes y después de un toque, en dos imágenes una al lado de la otra (en el juego, las tarjetas están en inglés). Está escrita para que la pueda leer un niño de primaria. También explicamos en qué se aparta el juego de la física real.',
    a11yH: 'Puedes terminarlo aunque te cueste distinguir los colores',
    a11yP: 'Cada cristal lleva grabado, además del color que pide, una forma. En los colores mezclados, las formas de sus componentes aparecen juntas: un cristal amarillo lleva un triángulo y un cuadrado. Aunque no veas ningún color, puedes resolver los 300 puzles.',
    a11yMore: [
      'Puedes elegir el tamaño del texto: normal, grande o muy grande',
      'Si activas «Reducir movimiento» en el dispositivo, hay menos efectos en pantalla',
      'Si el toque se desvía un poco, gira la pieza más cercana',
    ],
    mixCap: 'Si envías rojo y verde juntos, obtienes amarillo. Por eso el cristal lleva un triángulo y un cuadrado.',
    glyphs: [['rojo', 'triángulo'], ['verde', 'cuadrado'], ['azul', 'círculo']],
    langsH: 'El juego, en cuatro idiomas',
    langsP: 'El juego está en cuatro idiomas: coreano, inglés, japonés y chino simplificado. No está en español: en un dispositivo configurado en español, se muestra en inglés. También puedes elegir el idioma en Ajustes.',
    faqH: 'Preguntas frecuentes',
    faq: [
      ["¿Hay anuncios?", "Ninguno que moleste. Los 300 niveles son gratis en iPhone, iPad y Android. Empiezas con 3 pistas y recuperas 1 cada 4 horas (hasta 3). Cuando se acaban, puedes tocar «Ver un anuncio para una pista» y ver un breve vídeo opcional para conseguir una; sin tocarlo, nunca sale ningún anuncio. Quien compró PRISM cuando era de pago conserva las pistas ilimitadas y no ve anuncios. No hay suscripción, registro ni inicio de sesión."],
      ["¿Funciona sin internet?", "Sí. Funciona en un avión, en el metro o donde no haya cobertura. Solo se conecta para mostrar un anuncio que tú eliges ver a cambio de una pista. Tu progreso se guarda solo en este dispositivo y no se envía a ningún sitio."],
      ['¿Puedo jugar si soy daltónico?', 'Sí. Cada cristal lleva grabado también el color que pide en forma de figura (el rojo es un triángulo; el verde, un cuadrado; el azul, un círculo), así que puedes resolver los 300 tableros sin distinguir ningún color.'],
      ['¿Cuántos niveles tiene y qué dificultad?', 'Siete capítulos y 300 tableros. Cada tablero tiene una única solución, así que nada se resuelve por suerte, y si te atascas siempre hay un motivo. El mínimo de toques que se muestra es el mínimo real, demostrado por búsqueda exhaustiva.'],
      ["¿Hay versión para Android?", "Sí. Los mismos 300 tableros, gratis tanto en iOS como en Android, con la misma regla de pistas."],
      ['¿Cuánto ocupa?', 'Menos de 5 MB, porque no lleva ni un solo archivo de imagen. La luz y las formas de la pantalla se dibujan con código.'],
      ['¿Se puede usar en clase?', 'Sí. Los siete capítulos tratan uno a uno la reflexión, la división de un haz, la dispersión en un prisma, los colores primarios de la luz, los filtros de color, la espectroscopia y la polarización, y al empezar cada capítulo una tarjeta explica la física real y lo que el juego simplifica. En esta web hay una guía para docentes con el principio de cada capítulo y preguntas para hacer al alumnado.'],
      ['¿Es el mismo juego que otros puzles llamados Prism?', 'No. PRISM, de A Driven, tiene 300 niveles en 7 capítulos. El nombre oficial de este juego es «PRISM: Light Puzzle» y lo hace A Driven Inc., una empresa de Corea. Su ID en el App Store es 6803019903 y en Google Play, co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out y Prismlight son otros juegos de puzles de luz, de otras empresas.'],
    ],
  },

  fr: {
    title: 'PRISM: Light Puzzle · Pliez la lumière, éveillez les cristaux',
    desc: "Touchez et la lumière tourne. Un puzzle minimaliste avec une seule règle. 300 niveaux, une seule solution chacun, tous gratuits. Ni abonnement ni inscription ; une publicité facultative seulement si vous choisissez de la regarder pour un indice.",
    tagline: 'Pliez la lumière, éveillez les cristaux',
    what: "Un jeu de puzzle de lumière pour iPhone, iPad et Android. Il est gratuit, et les 300 niveaux sont ouverts dès le départ.",
    videoPlay: 'Lire la vidéo',
    videoPause: 'Mettre la vidéo en pause',
    heroAlt: 'Plateau résolu : la lumière blanche traverse un prisme, se sépare en rouge et en vert et allume deux cristaux, pendant que trois amis de cristal applaudissent au-dessus',
    cta: 'Télécharger dans l’App Store',
    ctaAndroid: 'Disponible sur Google Play',
    ctaDemo: 'Essayer d’abord 14 niveaux (en anglais)',
    ruleH: 'Une seule règle',
    lead: 'Touchez une pièce : elle tourne de 90°, et la lumière trouve aussitôt un nouveau chemin. Quand chaque cristal reçoit en même temps exactement la couleur demandée, le plateau est résolu. C’est la seule règle, et il n’y a pas de mode d’emploi : ce sont les niveaux qui l’enseignent.',
    videoH: 'Trente secondes pour comprendre le jeu',
    videoCap: 'Partie réelle (le jeu s’affiche en anglais). Sans son.',
    h1Sub: "Jeu de puzzle de lumière",
    maker: "Créé par A Driven Inc., à Séoul.",
    scale: "PRISM, d’A Driven, compte 300 niveaux répartis en 7 chapitres.",
    videoDesc: "30 secondes de vraie partie de PRISM (en anglais) : on touche miroirs et prismes pour amener la lumière jusqu’aux cristaux. Sans son.",
    offerDesc: "Téléchargement gratuit avec les 300 niveaux. La publicité récompensée facultative n’apparaît que si vous choisissez de la regarder pour un indice.",
    faqGuide: "guide pour les enseignants",
    opticsMore: "Voir chaque principe de la lumière expliqué en schémas",
    ruleCap: 'Le premier niveau. Un seul toucher sur le miroir suffit.',
    facts: [
      '<strong>300</strong> puzzles répartis en sept chapitres',
      'Chaque puzzle a <strong>une seule solution</strong>',
      'Le nombre minimal de touchers affiché est le <strong>vrai minimum, prouvé par recherche exhaustive</strong>',
      "Aucune publicité imposée · pas d’abonnement · pas d’inscription",
      "Il ne se connecte que pour une publicité que vous choisissez de regarder pour un indice",
    ],
    stats: [
      ['300', 'puzzles'],
      ['7', 'chapitres'],
      ['1', 'solution par plateau'],
      ['0', "publicités imposées · abonnements · inscriptions"],
    ],
    chaptersH: 'Sept chapitres',
    chaptersLead: 'Les niveaux enseignent l’optique dans l’ordre. Chaque chapitre n’introduit qu’une seule nouvelle pièce. Les noms s’affichent en anglais, comme dans le jeu.',
    chapters: [
      ['Reflect', 'Réfléchir : un miroir fait tourner la lumière de 90 degrés'],
      ['Split', 'Diviser : un miroir semi-réfléchissant laisse passer la lumière et la réfléchit en même temps'],
      ['Disperse', 'Disperser : un prisme sépare la lumière blanche en rouge, vert et bleu'],
      ['Mix', 'Mélanger : deux faisceaux qui se rejoignent sur un cristal donnent une nouvelle couleur'],
      ['Refine', 'Affiner : un filtre ne garde que la composante voulue'],
      ['Converge', 'Converger : tout ce que vous avez appris se retrouve sur un même plateau, comme les pièces d’un vrai spectroscope'],
      ['Polarize', 'Polariser : deux polariseurs aux rayures croisées font disparaître la lumière'],
    ],
    opticsH: 'De la vraie optique',
    opticsP: 'L’angle de réflexion d’un miroir, la dispersion par un prisme, la synthèse additive des couleurs et la lumière qui disparaît entre deux polariseurs croisés relèvent de la vraie physique. Chaque chapitre ouvre une carte du principe qui montre le plateau avant et après un toucher, en deux images côte à côte (dans le jeu, les cartes sont en anglais). Elle est écrite pour qu’un écolier puisse la lire. Nous indiquons aussi où le jeu s’écarte de la physique réelle.',
    a11yH: 'Jouable jusqu’au bout, même si vous distinguez mal les couleurs',
    a11yP: 'Chaque cristal porte aussi la couleur demandée sous forme de symbole. Pour une couleur mélangée, les symboles de ses composantes sont côte à côte : un cristal jaune porte un triangle et un carré. Même sans voir aucune couleur, vous pouvez résoudre les 300 puzzles.',
    a11yMore: [
      'La taille du texte se règle sur normal, grand ou très grand',
      'Si vous activez « Réduire les animations » sur l’appareil, les effets à l’écran sont réduits',
      'Un toucher un peu à côté fait tout de même tourner la pièce la plus proche',
    ],
    mixCap: 'Envoyez du rouge et du vert ensemble, et vous obtenez du jaune. C’est pourquoi le cristal porte à la fois un triangle et un carré.',
    glyphs: [['rouge', 'triangle'], ['vert', 'carré'], ['bleu', 'cercle']],
    langsH: 'Le jeu en quatre langues',
    langsP: 'Le jeu est disponible en quatre langues : coréen, anglais, japonais et chinois simplifié. Il n’existe pas en français : sur un appareil réglé en français, il s’affiche en anglais. Vous pouvez aussi choisir la langue dans les Réglages.',
    faqH: 'Questions fréquentes',
    faq: [
      ["Y a-t-il de la publicité ?", "Aucune qui vous gêne. Les 300 niveaux sont gratuits sur iPhone, iPad et Android. Vous commencez avec 3 indices et en regagnez 1 toutes les 4 heures (jusqu’à 3). Quand il n’y en a plus, vous pouvez toucher « Regarder une pub pour un indice » et voir une courte vidéo facultative pour en obtenir un ; sans cela, aucune publicité n’apparaît. Ceux qui ont acheté PRISM quand il était payant gardent des indices illimités et ne voient aucune publicité. Pas d’abonnement, pas d’inscription, pas d’identification."],
      ["Ça marche sans internet ?", "Oui. Le jeu fonctionne en avion, dans le métro, partout où il n’y a pas de réseau. Il ne se connecte que pour afficher une publicité que vous choisissez de regarder pour un indice. Votre progression est enregistrée uniquement sur cet appareil et n’est envoyée nulle part."],
      ['Puis-je jouer si je suis daltonien ?', 'Oui. Chaque cristal porte aussi la couleur demandée sous forme de symbole (rouge : triangle, vert : carré, bleu : cercle), si bien que les 300 plateaux peuvent être résolus sans distinguer aucune couleur.'],
      ['Combien de niveaux, et quelle difficulté ?', 'Sept chapitres, 300 plateaux. Chaque plateau a une seule solution : rien ne se résout par chance, et si vous bloquez, il y a toujours une raison. Le nombre minimal de touchers affiché est le vrai minimum, prouvé par recherche exhaustive.'],
      ["Y a-t-il une version Android ?", "Oui. Les mêmes 300 niveaux, gratuits sur iOS comme sur Android, avec la même règle pour les indices."],
      ['Quelle taille fait-il ?', 'Moins de 5 Mo, car il ne contient aucun fichier image. La lumière et les formes à l’écran sont toutes dessinées par le code.'],
      ['Peut-on l’utiliser en classe ?', 'Oui. Les sept chapitres abordent un à un la réflexion, la séparation d’un faisceau, la dispersion par un prisme, les couleurs primaires de la lumière, les filtres colorés, la spectroscopie et la polarisation, et chaque chapitre s’ouvre sur une carte qui explique la vraie physique et ce que le jeu simplifie. Ce site propose un guide pour les enseignants qui présente le principe de chaque chapitre et une question à poser aux élèves.'],
      ['Est-ce le même jeu que d’autres puzzles appelés Prism ?', 'Non. PRISM, d’A Driven, compte 300 niveaux répartis en 7 chapitres. Le nom officiel de ce jeu est « PRISM: Light Puzzle », et il est conçu par A Driven Inc., une entreprise coréenne. Son identifiant App Store est 6803019903 et son identifiant Google Play est co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out et Prismlight sont d’autres jeux de puzzle de lumière, créés par d’autres éditeurs.'],
    ],
  },

  /*
    2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 인도네시아어·독일어·포르투갈어(브라질)를 더했다.
    es·fr과 같은 방식이다. 게임은 세 언어를 지원하지 않아 화면·영상·체험판이 영어로 뜨므로 챕터 이름은
    화면의 영어 이름을 두고 설명 앞에 뜻을 붙였고, 언어 절과 영상 설명에서 게임이 영어로 보인다는 것을
    밝힌다. 안드로이드 문답은 es·fr(「같은 가격」)이 아니라 지금의 ko를 옮겼다(1.6부터 두 스토어의 값이 다르다).
  */
  id: {
    title: 'PRISM: Light Puzzle · Belokkan cahaya, nyalakan kristal',
    desc: "Ketuk dan cahaya pun berbelok. Teka-teki minimalis dengan satu aturan saja. 300 level, tiap level hanya punya satu solusi, semuanya gratis. Tanpa langganan dan pendaftaran; iklan opsional hanya jika kamu memilih menontonnya untuk mendapat petunjuk.",
    tagline: 'Belokkan cahaya, nyalakan kristal',
    what: "Gim teka-teki cahaya untuk iPhone, iPad, dan Android. Gratis, dan ke-300 level terbuka sejak awal.",
    videoPlay: 'Putar video',
    videoPause: 'Jeda video',
    heroAlt: 'Papan yang sudah terpecahkan: cahaya putih melewati prisma, terurai menjadi merah dan hijau, lalu menyalakan dua kristal, sementara tiga teman kristal bersorak di atasnya',
    cta: 'Download di App Store',
    ctaAndroid: 'Temukan di Google Play',
    ctaDemo: 'Coba dulu 14 level (dalam bahasa Inggris)',
    ruleH: 'Aturannya hanya satu',
    lead: 'Ketuk sebuah bidak dan bidak itu berputar 90°; cahaya langsung menemukan jalan baru. Saat semua kristal menerima tepat warna yang dimintanya secara bersamaan, papan itu terpecahkan. Hanya itu aturannya, dan tidak ada buku petunjuk: level-levelnya yang mengajarkannya.',
    videoH: 'Dalam 30 detik kamu tahu gim apa ini',
    videoCap: 'Permainan sungguhan (gimnya tampil dalam bahasa Inggris). Tanpa suara.',
    h1Sub: "Gim teka-teki cahaya",
    maker: "Dibuat oleh A Driven Inc. di Seoul.",
    scale: "PRISM dari A Driven terdiri atas 300 level dalam 7 bab.",
    videoDesc: "30 detik permainan PRISM sungguhan (dalam bahasa Inggris): cermin dan prisma diketuk agar cahaya sampai ke kristal. Tanpa suara.",
    offerDesc: "Unduh gratis dengan ke-300 level. Iklan berhadiah yang opsional hanya muncul jika kamu memilih menontonnya untuk mendapat petunjuk.",
    faqGuide: "panduan untuk guru",
    opticsMore: "Lihat setiap prinsip cahaya yang dijelaskan dengan gambar",
    ruleCap: 'Level pertama. Terpecahkan dengan satu ketukan pada cermin.',
    facts: [
      '<strong>300</strong> teka-teki dalam tujuh bab',
      'Setiap teka-teki hanya punya <strong>satu solusi</strong>',
      'Jumlah ketukan minimum yang ditampilkan adalah <strong>minimum sebenarnya, dibuktikan dengan pencarian menyeluruh</strong>',
      "Tanpa iklan paksaan · tanpa langganan · tanpa pendaftaran",
      "Hanya terhubung ke internet untuk iklan yang kamu pilih untuk ditonton demi petunjuk",
    ],
    stats: [
      ['300', 'teka-teki'],
      ['7', 'bab'],
      ['1', 'solusi per papan'],
      ['0', "iklan paksaan · langganan · pendaftaran"],
    ],
    chaptersH: 'Tujuh bab',
    chaptersLead: 'Level-levelnya mengajarkan optika secara berurutan. Setiap bab hanya menambahkan satu bidak baru. Nama-namanya tampil dalam bahasa Inggris, seperti di dalam gim.',
    chapters: [
      ['Reflect', 'Memantulkan: cermin membelokkan cahaya 90 derajat'],
      ['Split', 'Membagi: cermin setengah tembus meneruskan cahaya sekaligus memantulkannya'],
      ['Disperse', 'Menguraikan: prisma memisahkan cahaya putih menjadi merah, hijau, dan biru'],
      ['Mix', 'Mencampur: dua berkas yang bertemu di satu kristal membentuk warna baru'],
      ['Refine', 'Menyaring: filter hanya menyisakan komponen yang kamu inginkan'],
      ['Converge', 'Memadukan: semua yang sudah kamu pelajari bertemu di satu papan, seperti bagian-bagian spektroskop sungguhan'],
      ['Polarize', 'Mempolarisasi: dua polarisator dengan garis-garis bersilangan menghapus cahaya'],
    ],
    opticsH: 'Optika sungguhan',
    opticsP: 'Sudut pantul cermin, dispersi pada prisma, pencampuran warna cahaya secara aditif, dan cahaya yang lenyap di antara dua polarisator yang bersilangan adalah fisika sungguhan. Setiap bab membuka kartu prinsip yang menampilkan papan sebelum dan sesudah satu ketukan dalam dua gambar berdampingan (di dalam gim, kartunya berbahasa Inggris). Kartu itu ditulis agar bisa dibaca anak SD. Kami juga menjelaskan di mana gim ini berbeda dari fisika yang sebenarnya.',
    a11yH: 'Bisa diselesaikan meskipun kamu sulit membedakan warna',
    a11yP: 'Setiap kristal juga diberi bentuk yang menandai warna yang dimintanya. Pada warna campuran, bentuk-bentuk komponennya tampil berdampingan: kristal kuning memuat segitiga dan persegi sekaligus. Meskipun kamu sama sekali tidak bisa melihat warna, kamu bisa menyelesaikan ke-300 teka-teki.',
    a11yMore: [
      'Ukuran teks bisa dipilih: normal, besar, atau sangat besar',
      'Jika kamu menyalakan «Kurangi Gerakan» di perangkat, efek di layar berkurang',
      'Jika ketukan sedikit meleset, bidak terdekat tetap berputar',
    ],
    mixCap: 'Kirim merah dan hijau bersamaan, dan kamu mendapat kuning. Karena itulah kristalnya memuat segitiga dan persegi sekaligus.',
    glyphs: [['merah', 'segitiga'], ['hijau', 'persegi'], ['biru', 'lingkaran']],
    langsH: 'Gimnya dalam empat bahasa',
    langsP: 'Gim ini tersedia dalam empat bahasa: Korea, Inggris, Jepang, dan Tionghoa Sederhana. Gim ini tidak tersedia dalam bahasa Indonesia: di perangkat yang diatur ke bahasa Indonesia, gim tampil dalam bahasa Inggris. Kamu juga bisa memilih bahasa di Pengaturan.',
    faqH: 'Pertanyaan yang sering diajukan',
    faq: [
      ["Apakah ada iklan?", "Tidak ada yang mengganggu. Ke-300 level gratis di iPhone, iPad, dan Android. Kamu mulai dengan 3 petunjuk dan dapat 1 lagi setiap 4 jam (maksimal 3). Saat habis, kamu bisa mengetuk \"Tonton iklan untuk petunjuk\" dan menonton satu video pendek opsional untuk mendapatkannya; tanpa ketukan itu, iklan tidak pernah muncul. Yang membeli PRISM saat masih berbayar tetap mendapat petunjuk tanpa batas dan tidak melihat iklan. Tanpa langganan, tanpa pendaftaran, tanpa login."],
      ["Apakah bisa dimainkan tanpa internet?", "Bisa. Berjalan di pesawat, di kereta bawah tanah, di mana pun tanpa sinyal. Gim hanya terhubung ke internet untuk menampilkan iklan yang kamu pilih untuk ditonton demi petunjuk. Progresmu disimpan hanya di perangkat ini dan tidak dikirim ke mana pun."],
      ['Apakah aku bisa bermain kalau buta warna?', 'Bisa. Setiap kristal juga memuat warna yang dimintanya dalam bentuk gambar (merah berupa segitiga, hijau berupa persegi, biru berupa lingkaran), jadi ke-300 papan bisa diselesaikan tanpa membedakan warna sama sekali.'],
      ['Ada berapa level, dan seberapa sulit?', 'Tujuh bab, 300 papan. Setiap papan hanya punya satu solusi, jadi tidak ada yang terpecahkan karena untung-untungan, dan kalau kamu buntu, pasti ada alasannya. Jumlah ketukan minimum yang ditampilkan adalah minimum sebenarnya, dibuktikan dengan pencarian menyeluruh.'],
      ["Apakah ada versi Android?", "Ada. Ke-300 level yang sama, gratis di iOS maupun Android, dengan aturan petunjuk yang sama."],
      ['Berapa ukurannya?', 'Kurang dari 5 MB, karena tidak ada satu pun file gambar di dalamnya. Cahaya dan bentuk di layar semuanya digambar dengan kode.'],
      ['Apakah bisa dipakai untuk mengajar?', 'Bisa. Ketujuh bab membahas satu per satu pemantulan, pembagian berkas cahaya, dispersi pada prisma, warna primer cahaya, filter warna, spektroskopi, dan polarisasi, dan di awal setiap bab ada kartu yang menjelaskan fisika sebenarnya serta apa yang disederhanakan oleh gim. Di situs ini ada panduan untuk guru yang merangkum prinsip setiap bab beserta pertanyaan untuk diajukan kepada siswa.'],
      ['Apakah ini sama dengan gim teka-teki lain yang bernama Prism?', 'Bukan. PRISM dari A Driven terdiri atas 300 level dalam 7 bab. Nama resmi gim ini adalah «PRISM: Light Puzzle», dibuat oleh A Driven Inc., perusahaan asal Korea. ID App Store-nya 6803019903 dan ID Google Play-nya co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out, dan Prismlight adalah gim teka-teki cahaya lain buatan perusahaan lain.'],
    ],
  },

  de: {
    title: 'PRISM: Light Puzzle · Lenk das Licht, weck die Kristalle',
    desc: "Tippen, und das Licht knickt ab. Ein minimalistisches Rätsel mit nur einer Regel. 300 Level, jeweils genau eine Lösung, alle kostenlos. Kein Abo, keine Registrierung; eine optionale Werbung nur, wenn du sie für einen Tipp wählst.",
    tagline: 'Lenk das Licht, weck die Kristalle',
    what: "Ein Lichträtselspiel für iPhone, iPad und Android. Kostenlos, alle 300 Level sind von Anfang an offen.",
    videoPlay: 'Video abspielen',
    videoPause: 'Video pausieren',
    heroAlt: 'Ein gelöstes Spielfeld: Weißes Licht geht durch ein Prisma, teilt sich in Rot und Grün und lässt zwei Kristalle leuchten, während oben drei Kristallfreunde jubeln',
    cta: 'Laden im App Store',
    ctaAndroid: 'Jetzt bei Google Play',
    ctaDemo: 'Erst 14 Level ausprobieren (auf Englisch)',
    ruleH: 'Es gibt nur eine Regel',
    lead: 'Tippst du ein Teil an, dreht es sich um 90°, und das Licht findet sofort einen neuen Weg. Bekommen alle Kristalle gleichzeitig genau die Farbe, die sie verlangen, ist das Spielfeld gelöst. Das ist die ganze Regel, und es gibt keine Anleitung: Die Level bringen sie dir bei.',
    videoH: 'In 30 Sekunden weißt du, worum es geht',
    videoCap: 'Echtes Spiel (das Spiel erscheint auf Englisch). Ohne Ton.',
    h1Sub: "Lichträtselspiel",
    maker: "Entwickelt von A Driven Inc. in Seoul.",
    scale: "PRISM von A Driven hat 300 Level in 7 Kapiteln.",
    videoDesc: "30 Sekunden echtes PRISM-Spiel (auf Englisch): Spiegel und Prismen werden angetippt, um das Licht zu den Kristallen zu lenken. Ohne Ton.",
    offerDesc: "Kostenloser Download mit allen 300 Leveln. Optionale Belohnungswerbung erscheint nur, wenn du sie für einen Tipp wählst.",
    faqGuide: "Leitfaden für Lehrkräfte",
    opticsMore: "Jedes Prinzip des Lichts mit Zeichnungen erklärt ansehen",
    ruleCap: 'Das erste Level. Einmal auf den Spiegel tippen, und es ist gelöst.',
    facts: [
      '<strong>300</strong> Rätsel in sieben Kapiteln',
      'Jedes Rätsel hat <strong>genau eine Lösung</strong>',
      'Die angezeigte Mindestzahl an Tipps ist das <strong>echte Minimum, bewiesen durch vollständige Suche</strong>',
      "Keine aufgezwungene Werbung · kein Abo · keine Registrierung",
      "Es geht nur online, um eine Werbung zu zeigen, die du für einen Tipp wählst",
    ],
    stats: [
      ['300', 'Rätsel'],
      ['7', 'Kapitel'],
      ['1', 'Lösung pro Spielfeld'],
      ['0', "aufgezwungene Werbung · Abos · Registrierungen"],
    ],
    chaptersH: 'Sieben Kapitel',
    chaptersLead: 'Die Level bringen dir Optik der Reihe nach bei. Jedes Kapitel fügt genau ein neues Teil hinzu. Die Namen erscheinen auf Englisch, wie im Spiel.',
    chapters: [
      ['Reflect', 'Reflektieren: Ein Spiegel lenkt das Licht um 90 Grad um'],
      ['Split', 'Teilen: Ein halbdurchlässiger Spiegel lässt Licht durch und reflektiert es zugleich'],
      ['Disperse', 'Zerlegen: Ein Prisma zerlegt weißes Licht in Rot, Grün und Blau'],
      ['Mix', 'Mischen: Zwei Strahlen, die sich an einem Kristall treffen, ergeben eine neue Farbe'],
      ['Refine', 'Filtern: Ein Filter lässt nur den Anteil übrig, den du willst'],
      ['Converge', 'Zusammenführen: Alles, was du gelernt hast, trifft auf einem Spielfeld zusammen, wie die Teile eines echten Spektroskops'],
      ['Polarize', 'Polarisieren: Zwei Polarisatoren mit gekreuzten Streifen löschen das Licht aus'],
    ],
    opticsH: 'Echte Optik',
    opticsP: 'Der Reflexionswinkel eines Spiegels, die Dispersion in einem Prisma, die additive Farbmischung des Lichts und das Licht, das zwischen zwei gekreuzten Polarisatoren verschwindet, sind echte Physik. Jedes Kapitel öffnet eine Prinzipkarte, die das Spielfeld vor und nach einem Tippen in zwei Bildern nebeneinander zeigt (im Spiel sind die Karten auf Englisch). Sie ist so geschrieben, dass ein Grundschulkind sie lesen kann. Wir erklären auch, wo das Spiel von der echten Physik abweicht.',
    a11yH: 'Bis zum Ende spielbar, auch wenn du Farben schlecht unterscheidest',
    a11yP: 'Jeder Kristall trägt die verlangte Farbe zusätzlich als Form. Bei Mischfarben stehen die Formen der Anteile nebeneinander: Ein gelber Kristall trägt ein Dreieck und ein Quadrat zugleich. Selbst wenn du gar keine Farben siehst, kannst du alle 300 Rätsel lösen.',
    a11yMore: [
      'Die Textgröße lässt sich auf normal, groß oder sehr groß stellen',
      'Wenn du auf dem Gerät „Bewegung reduzieren“ einschaltest, gibt es weniger Effekte auf dem Bildschirm',
      'Geht ein Tippen knapp daneben, dreht sich trotzdem das nächstgelegene Teil',
    ],
    mixCap: 'Schickst du Rot und Grün zusammen, bekommst du Gelb. Deshalb trägt der Kristall ein Dreieck und ein Quadrat zugleich.',
    glyphs: [['Rot', 'Dreieck'], ['Grün', 'Quadrat'], ['Blau', 'Kreis']],
    langsH: 'Das Spiel in vier Sprachen',
    langsP: 'Das Spiel gibt es in vier Sprachen: Koreanisch, Englisch, Japanisch und vereinfachtes Chinesisch. Auf Deutsch gibt es es nicht: Auf einem Gerät, das auf Deutsch eingestellt ist, erscheint es auf Englisch. Du kannst die Sprache auch in den Einstellungen wählen.',
    faqH: 'Häufige Fragen',
    faq: [
      ["Gibt es Werbung?", "Keine, die stört. Alle 300 Level sind auf iPhone, iPad und Android kostenlos. Du startest mit 3 Tipps und bekommst alle 4 Stunden 1 zurück (bis zu 3). Sind sie weg, kannst du „Werbung ansehen für einen Tipp“ antippen und ein kurzes optionales Video ansehen, um einen zu bekommen; ohne dein Antippen erscheint nie Werbung. Wer PRISM gekauft hat, als es noch kostenpflichtig war, behält unbegrenzte Tipps und sieht keine Werbung. Kein Abo, keine Registrierung, keine Anmeldung."],
      ["Läuft es ohne Internet?", "Ja. Das Spiel läuft im Flugzeug, in der U-Bahn, überall ohne Empfang. Es geht nur online, um eine Werbung zu zeigen, die du für einen Tipp gewählt hast. Dein Fortschritt wird nur auf diesem Gerät gespeichert und nirgendwohin gesendet."],
      ['Kann ich spielen, wenn ich farbenblind bin?', 'Ja. Jeder Kristall trägt die verlangte Farbe auch als Form (Rot ist ein Dreieck, Grün ein Quadrat, Blau ein Kreis), sodass du alle 300 Spielfelder lösen kannst, ohne überhaupt Farben zu unterscheiden.'],
      ['Wie viele Level gibt es, und wie schwer sind sie?', 'Sieben Kapitel, 300 Spielfelder. Jedes Spielfeld hat genau eine Lösung, also wird nichts durch Glück gelöst, und wenn du feststeckst, gibt es immer einen Grund. Die angezeigte Mindestzahl an Tipps ist das echte Minimum, bewiesen durch vollständige Suche.'],
      ["Gibt es eine Android-Version?", "Ja. Dieselben 300 Level, auf iOS und Android kostenlos, mit derselben Tipp-Regel."],
      ['Wie groß ist es?', 'Unter 5 MB, denn es enthält keine einzige Bilddatei. Das Licht und die Formen auf dem Bildschirm werden alle per Code gezeichnet.'],
      ['Kann man es im Unterricht einsetzen?', 'Ja. Die sieben Kapitel behandeln nacheinander Reflexion, Strahlteilung, Dispersion im Prisma, die Grundfarben des Lichts, Farbfilter, Spektroskopie und Polarisation, und zu Beginn jedes Kapitels erklärt eine Karte die echte Physik und was das Spiel vereinfacht. Auf dieser Website gibt es einen Leitfaden für Lehrkräfte mit dem Prinzip jedes Kapitels und Fragen an die Schülerinnen und Schüler.'],
      ['Ist das dasselbe wie andere Rätselspiele namens Prism?', 'Nein. PRISM von A Driven hat 300 Level in 7 Kapiteln. Der offizielle Name dieses Spiels ist „PRISM: Light Puzzle“, und es stammt von A Driven Inc., einem Unternehmen aus Korea. Seine App-Store-ID ist 6803019903, seine Google-Play-ID co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out und Prismlight sind andere Lichträtselspiele von anderen Firmen.'],
    ],
  },

  'pt-BR': {
    title: 'PRISM: Light Puzzle · Dobre a luz e acenda os cristais',
    desc: "Toque e a luz muda de direção. Um quebra-cabeça minimalista com uma única regra. 300 níveis, uma única solução em cada um, todos de graça. Sem assinatura nem cadastro; um anúncio opcional só se você escolher assisti-lo para ganhar uma dica.",
    tagline: 'Dobre a luz e acenda os cristais',
    what: "Um jogo de quebra-cabeça de luz para iPhone, iPad e Android. É gratuito e os 300 níveis ficam abertos desde o início.",
    videoPlay: 'Reproduzir vídeo',
    videoPause: 'Pausar vídeo',
    heroAlt: 'Tabuleiro resolvido: a luz branca atravessa um prisma, se separa em vermelho e verde e acende dois cristais, enquanto três amigos de cristal comemoram lá em cima',
    cta: 'Baixar na App Store',
    ctaAndroid: 'Disponível no Google Play',
    ctaDemo: 'Experimente antes 14 níveis (em inglês)',
    ruleH: 'Só existe uma regra',
    lead: 'Toque numa peça e ela gira 90°; a luz encontra na hora um caminho novo. Quando todos os cristais recebem ao mesmo tempo exatamente a cor que pedem, o tabuleiro está resolvido. Essa é a regra inteira, e não há manual: os níveis ensinam.',
    videoH: 'Em 30 segundos você entende o jogo',
    videoCap: 'Partida real (o jogo aparece em inglês). Sem som.',
    h1Sub: "Jogo de quebra-cabeça de luz",
    maker: "Criado pela A Driven Inc., em Seul.",
    scale: "PRISM, da A Driven, tem 300 níveis em 7 capítulos.",
    videoDesc: "30 segundos de partida real de PRISM (em inglês): toques em espelhos e prismas levam a luz até os cristais. Sem som.",
    offerDesc: "Download gratuito com os 300 níveis. O anúncio opcional com recompensa só aparece se você escolher assisti-lo para ganhar uma dica.",
    faqGuide: "guia para professores",
    opticsMore: "Ver cada princípio da luz explicado com desenhos",
    ruleCap: 'O primeiro nível. Basta tocar uma vez no espelho.',
    facts: [
      '<strong>300</strong> quebra-cabeças em sete capítulos',
      'Cada quebra-cabeça tem <strong>uma única solução</strong>',
      'O mínimo de toques mostrado é o <strong>mínimo real, comprovado por busca exaustiva</strong>',
      "Sem anúncios forçados · sem assinatura · sem cadastro",
      "Só usa a internet para um anúncio que você escolhe assistir por uma dica",
    ],
    stats: [
      ['300', 'quebra-cabeças'],
      ['7', 'capítulos'],
      ['1', 'solução por tabuleiro'],
      ['0', "anúncios forçados · assinaturas · cadastros"],
    ],
    chaptersH: 'Sete capítulos',
    chaptersLead: 'Os níveis ensinam óptica em ordem. Cada capítulo traz uma única peça nova. Os nomes aparecem em inglês, como no jogo.',
    chapters: [
      ['Reflect', 'Refletir: um espelho gira a luz em 90 graus'],
      ['Split', 'Dividir: um espelho semitransparente deixa a luz passar e ao mesmo tempo a reflete'],
      ['Disperse', 'Dispersar: um prisma separa a luz branca em vermelho, verde e azul'],
      ['Mix', 'Misturar: dois feixes que se encontram num cristal formam uma cor nova'],
      ['Refine', 'Refinar: um filtro deixa só o componente que você quer'],
      ['Converge', 'Convergir: tudo o que você aprendeu se junta num mesmo tabuleiro, como as peças de um espectroscópio de verdade'],
      ['Polarize', 'Polarizar: dois polarizadores com as listras cruzadas apagam a luz'],
    ],
    opticsH: 'Óptica de verdade',
    opticsP: 'O ângulo de reflexão de um espelho, a dispersão num prisma, a mistura aditiva da luz e a luz que desaparece entre dois polarizadores cruzados são física real. Cada capítulo abre um cartão do princípio que mostra o tabuleiro antes e depois de um toque, em duas imagens lado a lado (no jogo, os cartões estão em inglês). Ele foi escrito para que uma criança do ensino fundamental consiga ler. Também explicamos onde o jogo se afasta da física real.',
    a11yH: 'Dá para terminar mesmo se você tem dificuldade para distinguir cores',
    a11yP: 'Cada cristal traz gravada, além da cor que pede, uma forma. Nas cores misturadas, as formas dos componentes aparecem lado a lado: um cristal amarelo traz um triângulo e um quadrado juntos. Mesmo sem enxergar nenhuma cor, você consegue resolver os 300 quebra-cabeças.',
    a11yMore: [
      'Você pode escolher o tamanho do texto: normal, grande ou muito grande',
      'Se você ativar «Reduzir Movimento» no aparelho, há menos efeitos na tela',
      'Se o toque errar um pouco, a peça mais próxima gira mesmo assim',
    ],
    mixCap: 'Envie vermelho e verde juntos e você obtém amarelo. Por isso o cristal traz um triângulo e um quadrado juntos.',
    glyphs: [['vermelho', 'triângulo'], ['verde', 'quadrado'], ['azul', 'círculo']],
    langsH: 'O jogo em quatro idiomas',
    langsP: 'O jogo está em quatro idiomas: coreano, inglês, japonês e chinês simplificado. Ele não está em português: num aparelho configurado em português, aparece em inglês. Você também pode escolher o idioma nos Ajustes.',
    faqH: 'Perguntas frequentes',
    faq: [
      ["Tem anúncios?", "Nenhum que atrapalhe. Os 300 níveis são gratuitos no iPhone, no iPad e no Android. Você começa com 3 dicas e ganha 1 a cada 4 horas (até 3). Quando acabam, você pode tocar em “Assistir a um anúncio por uma dica” e ver um vídeo curto opcional para ganhar uma; sem esse toque, nenhum anúncio aparece. Quem comprou o PRISM quando ele era pago mantém dicas ilimitadas e não vê anúncios. Sem assinatura, sem cadastro, sem login."],
      ["Funciona sem internet?", "Funciona. Roda num avião, no metrô, em qualquer lugar sem sinal. Só se conecta para mostrar um anúncio que você escolheu assistir por uma dica. Seu progresso fica salvo só neste dispositivo e não é enviado a lugar nenhum."],
      ['Posso jogar se sou daltônico?', 'Pode. Cada cristal também traz a cor que pede em forma de figura (vermelho é triângulo, verde é quadrado, azul é círculo), então dá para resolver os 300 tabuleiros sem distinguir cor nenhuma.'],
      ['Quantos níveis são, e qual a dificuldade?', 'Sete capítulos e 300 tabuleiros. Cada tabuleiro tem uma única solução, então nada se resolve por sorte, e se você empacar, sempre há um motivo. O mínimo de toques mostrado é o mínimo real, comprovado por busca exaustiva.'],
      ["Existe versão para Android?", "Existe. Os mesmos 300 níveis, grátis no iOS e no Android, com a mesma regra de dicas."],
      ['Quanto espaço ocupa?', 'Menos de 5 MB, porque não tem nenhum arquivo de imagem. A luz e as formas da tela são todas desenhadas com código.'],
      ['Dá para usar em sala de aula?', 'Dá. Os sete capítulos tratam, um de cada vez, da reflexão, da divisão de um feixe, da dispersão num prisma, das cores primárias da luz, dos filtros de cor, da espectroscopia e da polarização, e no começo de cada capítulo um cartão explica a física real e o que o jogo simplifica. Neste site há um guia para professores com o princípio de cada capítulo e perguntas para fazer aos alunos.'],
      ['É o mesmo jogo que outros quebra-cabeças chamados Prism?', 'Não. PRISM, da A Driven, tem 300 níveis em 7 capítulos. O nome oficial deste jogo é «PRISM: Light Puzzle», e ele é feito pela A Driven Inc., uma empresa da Coreia. O ID na App Store é 6803019903 e no Google Play, co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out e Prismlight são outros jogos de quebra-cabeça de luz, de outras empresas.'],
    ],
  },

  /*
    2026-12-09: 사용자 요청(「2차 언어」)으로 베트남어·이탈리아어·터키어를 더했다. id·de·pt-BR과 같은 방식이다.
    게임은 세 언어를 지원하지 않아 화면·영상·체험판이 영어로 뜨므로 챕터 이름은 화면의 영어 이름을 두고
    설명 앞에 뜻을 붙였고, 언어 절과 영상 설명에서 게임이 영어로 보인다는 것을 밝힌다. 안드로이드 문답은
    지금의 ko를 옮겼다(1.6부터 두 스토어의 값이 다르다. 예전의 「같은 가격」 문구가 아니다).
  */
  vi: {
    title: 'PRISM: Light Puzzle · Bẻ cong ánh sáng, thắp sáng tinh thể',
    desc: "Chạm một cái, ánh sáng sẽ rẽ hướng. Trò giải đố tối giản chỉ có một luật. 300 màn, mỗi màn chỉ có một đáp án, tất cả đều miễn phí. Không gói đăng ký, không cần tài khoản; chỉ có quảng cáo tùy chọn khi bạn tự chọn xem để nhận gợi ý.",
    tagline: 'Bẻ cong ánh sáng, thắp sáng tinh thể',
    what: "Trò chơi giải đố ánh sáng cho iPhone, iPad và Android. Miễn phí, và cả 300 màn đã mở sẵn từ đầu.",
    videoPlay: 'Phát video',
    videoPause: 'Tạm dừng video',
    heroAlt: 'Một bàn chơi đã giải xong: ánh sáng trắng đi qua lăng kính, tách thành đỏ và xanh lá rồi thắp sáng hai tinh thể, trong khi ba người bạn tinh thể reo mừng phía trên',
    cta: 'Tải trên App Store',
    ctaAndroid: 'Tải trên Google Play',
    ctaDemo: 'Chơi thử 14 màn trước (bằng tiếng Anh)',
    ruleH: 'Chỉ có một luật',
    lead: 'Chạm vào một mảnh, mảnh đó xoay 90°, và ánh sáng lập tức tìm ra đường đi mới. Khi mọi tinh thể cùng lúc nhận đúng màu mà chúng yêu cầu, bàn chơi được giải xong. Luật chỉ có vậy, và không có sách hướng dẫn: chính các màn chơi sẽ dạy bạn.',
    videoH: 'Chỉ 30 giây là bạn hiểu đây là trò chơi gì',
    videoCap: 'Cảnh chơi thật (trò chơi hiển thị bằng tiếng Anh). Không có âm thanh.',
    h1Sub: 'Trò chơi giải đố ánh sáng',
    maker: 'Do A Driven Inc. ở Seoul tạo ra.',
    scale: 'PRISM của A Driven có 300 màn trong 7 chương.',
    videoDesc: '30 giây chơi PRISM thật (bằng tiếng Anh): chạm vào gương và lăng kính để đưa ánh sáng tới các tinh thể. Không có âm thanh.',
    offerDesc: "Tải miễn phí với cả 300 màn. Quảng cáo nhận thưởng (tùy chọn) chỉ xuất hiện khi bạn tự chọn xem để nhận gợi ý.",
    faqGuide: 'hướng dẫn cho giáo viên',
    opticsMore: 'Xem từng nguyên lý ánh sáng được giải thích bằng hình vẽ',
    ruleCap: 'Màn đầu tiên. Chạm vào gương một lần là giải xong.',
    facts: [
      '<strong>300</strong> câu đố trong bảy chương',
      'Mỗi câu đố chỉ có <strong>một lời giải</strong>',
      'Số lần chạm tối thiểu được hiển thị là <strong>mức tối thiểu thật sự, đã được chứng minh bằng tìm kiếm vét cạn</strong>',
      "Không quảng cáo ép buộc · không gói đăng ký · không cần tài khoản",
      "Chỉ kết nối mạng để hiện quảng cáo mà bạn tự chọn xem để nhận gợi ý",
    ],
    stats: [
      ['300', 'câu đố'],
      ['7', 'chương'],
      ['1', 'lời giải mỗi bàn chơi'],
      ['0', "quảng cáo ép buộc · gói đăng ký · tài khoản"],
    ],
    chaptersH: 'Bảy chương',
    chaptersLead: 'Các màn chơi dạy quang học theo thứ tự. Mỗi chương chỉ đưa vào đúng một mảnh mới. Tên chương hiển thị bằng tiếng Anh, giống như trong trò chơi.',
    chapters: [
      ['Reflect', 'Phản xạ: gương làm ánh sáng đổi hướng 90 độ'],
      ['Split', 'Tách: gương bán mờ cho ánh sáng đi qua và đồng thời phản xạ nó'],
      ['Disperse', 'Tán sắc: lăng kính tách ánh sáng trắng thành đỏ, xanh lá và xanh dương'],
      ['Mix', 'Trộn: hai chùm sáng gặp nhau ở một tinh thể tạo thành một màu mới'],
      ['Refine', 'Lọc: kính lọc màu chỉ giữ lại thành phần bạn muốn'],
      ['Converge', 'Hội tụ: mọi thứ bạn đã học gặp nhau trên một bàn chơi, giống như các bộ phận của một máy quang phổ thật'],
      ['Polarize', 'Phân cực: hai kính phân cực có vân đan chéo nhau sẽ xóa sạch ánh sáng'],
    ],
    opticsH: 'Quang học thật sự',
    opticsP: 'Góc phản xạ của gương, sự tán sắc qua lăng kính, sự trộn màu cộng của ánh sáng và hiện tượng ánh sáng biến mất giữa hai kính phân cực đan chéo nhau đều là vật lí thật. Mỗi chương mở ra một thẻ nguyên lý, cho thấy bàn chơi trước và sau một lần chạm trong hai hình đặt cạnh nhau (trong trò chơi, các thẻ bằng tiếng Anh). Thẻ được viết để học sinh tiểu học cũng đọc được. Chúng tôi cũng nêu rõ chỗ trò chơi khác với vật lí thực tế.',
    a11yH: 'Vẫn chơi đến cùng được dù bạn khó phân biệt màu',
    a11yP: 'Mỗi tinh thể còn được khắc màu yêu cầu dưới dạng hình dạng. Với màu pha trộn, các hình của thành phần nằm cạnh nhau: một tinh thể vàng mang cả hình tam giác lẫn hình vuông. Dù bạn hoàn toàn không nhìn thấy màu, bạn vẫn giải được cả 300 câu đố.',
    a11yMore: [
      'Bạn có thể chọn cỡ chữ: bình thường, lớn hoặc rất lớn',
      'Nếu bạn bật «Giảm chuyển động» trên thiết bị, hiệu ứng trên màn hình sẽ ít hơn',
      'Nếu bạn chạm lệch một chút, mảnh gần nhất vẫn xoay',
    ],
    mixCap: 'Gửi đỏ và xanh lá cùng lúc, bạn sẽ được màu vàng. Đó là lí do tinh thể mang cả hình tam giác lẫn hình vuông.',
    glyphs: [['đỏ', 'tam giác'], ['xanh lá', 'hình vuông'], ['xanh dương', 'hình tròn']],
    langsH: 'Trò chơi có bốn ngôn ngữ',
    langsP: 'Trò chơi có bốn ngôn ngữ: tiếng Hàn, tiếng Anh, tiếng Nhật và tiếng Trung giản thể. Trò chơi không có tiếng Việt: trên thiết bị đặt ngôn ngữ tiếng Việt, trò chơi hiển thị bằng tiếng Anh. Bạn cũng có thể chọn ngôn ngữ trong phần Cài đặt.',
    faqH: 'Những câu hỏi thường gặp',
    faq: [
      ["Có quảng cáo không?", "Không có quảng cáo nào gây cản trở. Cả 300 màn đều miễn phí trên iPhone, iPad và Android. Bạn bắt đầu với 3 gợi ý và được thêm 1 gợi ý sau mỗi 4 giờ (tối đa 3). Khi hết, bạn có thể chạm \"Xem quảng cáo để nhận gợi ý\" và xem một video ngắn tùy chọn để nhận một gợi ý; nếu không chạm, quảng cáo sẽ không bao giờ xuất hiện. Ai đã mua PRISM khi trò còn trả phí thì vẫn có gợi ý không giới hạn và không thấy quảng cáo. Không có gói đăng ký, không cần tài khoản, cũng không cần đăng nhập."],
      ["Không có mạng có chơi được không?", "Có. Trò chạy được trên máy bay, trong tàu điện ngầm, ở bất cứ đâu không có sóng. Trò chỉ kết nối mạng để hiện quảng cáo mà bạn tự chọn xem để nhận gợi ý. Tiến trình chỉ được lưu trên thiết bị này và không gửi đi đâu cả."],
      ['Tôi bị mù màu thì có chơi được không?', 'Được. Mỗi tinh thể còn mang màu yêu cầu dưới dạng hình dạng (đỏ là hình tam giác, xanh lá là hình vuông, xanh dương là hình tròn), nên bạn có thể giải cả 300 bàn chơi mà hoàn toàn không cần phân biệt màu.'],
      ['Có bao nhiêu màn, và khó đến mức nào?', 'Bảy chương, 300 bàn chơi. Mỗi bàn chơi chỉ có đúng một lời giải, nên không có gì được giải nhờ may mắn, và nếu bạn bị kẹt thì luôn có lí do. Số lần chạm tối thiểu được hiển thị là mức tối thiểu thật sự, đã được chứng minh bằng tìm kiếm vét cạn.'],
      ["Có bản Android không?", "Có. Cùng 300 màn, miễn phí trên cả iOS và Android, với cùng quy tắc gợi ý."],
      ['Dung lượng bao nhiêu?', 'Dưới 5 MB, vì bên trong không có một tệp hình ảnh nào. Ánh sáng và các hình trên màn hình đều được vẽ bằng mã.'],
      ['Có dùng để dạy học được không?', 'Được. Bảy chương lần lượt nói về phản xạ, tách chùm sáng, tán sắc qua lăng kính, các màu cơ bản của ánh sáng, kính lọc màu, quang phổ học và phân cực, và đầu mỗi chương có một thẻ giải thích vật lí thực tế cùng những điều trò chơi đã đơn giản hóa. Trên trang web này có hướng dẫn cho giáo viên, tóm tắt nguyên lý của từng chương kèm các câu hỏi để hỏi học sinh.'],
      ['Đây có phải cùng một trò chơi với các trò giải đố khác tên Prism không?', 'Không. Tên chính thức của trò chơi này là «PRISM: Light Puzzle», do A Driven Inc., một công ty Hàn Quốc, tạo ra. ID trên App Store là 6803019903 và ID trên Google Play là co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out và Prismlight là những trò giải đố ánh sáng khác của các nhà làm game khác.'],
    ],
  },

  it: {
    title: 'PRISM: Light Puzzle · Piega la luce, accendi i cristalli',
    desc: "Tocca e la luce cambia direzione. Un puzzle minimalista con una sola regola. 300 livelli, una sola soluzione per ciascuno, tutti gratis. Niente abbonamento né registrazione; una pubblicità facoltativa solo se scegli di guardarla per avere un indizio.",
    tagline: 'Piega la luce, accendi i cristalli',
    what: "Un gioco di puzzle di luce per iPhone, iPad e Android. È gratuito e tutti i 300 livelli sono aperti fin dall’inizio.",
    videoPlay: 'Riproduci il video',
    videoPause: 'Metti in pausa il video',
    heroAlt: 'Un campo di gioco risolto: la luce bianca attraversa un prisma, si divide in rosso e verde e accende due cristalli, mentre in alto tre amici cristallo esultano',
    cta: 'Scarica su App Store',
    ctaAndroid: 'Disponibile su Google Play',
    ctaDemo: 'Prova prima 14 livelli (in inglese)',
    ruleH: 'C’è una sola regola',
    lead: 'Tocca un pezzo e lui ruota di 90°; la luce trova subito una nuova strada. Quando tutti i cristalli ricevono nello stesso momento esattamente il colore che chiedono, il campo di gioco è risolto. La regola è tutta qui, e non c’è nessun manuale: a insegnarla sono i livelli.',
    videoH: 'In 30 secondi capisci di che gioco si tratta',
    videoCap: 'Partita vera (il gioco appare in inglese). Senza audio.',
    h1Sub: 'Gioco di puzzle di luce',
    maker: 'Creato da A Driven Inc. a Seul.',
    scale: 'PRISM di A Driven ha 300 livelli in 7 capitoli.',
    videoDesc: '30 secondi di partita vera a PRISM (in inglese): si toccano specchi e prismi per portare la luce fino ai cristalli. Senza audio.',
    offerDesc: "Download gratuito con tutti i 300 livelli. La pubblicità con premio, facoltativa, compare solo se scegli di guardarla per avere un indizio.",
    faqGuide: 'guida per insegnanti',
    opticsMore: 'Vedi ogni principio della luce spiegato con i disegni',
    ruleCap: 'Il primo livello. Basta toccare lo specchio una volta.',
    facts: [
      '<strong>300</strong> puzzle in sette capitoli',
      'Ogni puzzle ha <strong>una sola soluzione</strong>',
      'Il numero minimo di tocchi mostrato è il <strong>vero minimo, dimostrato con una ricerca esaustiva</strong>',
      "Nessuna pubblicità forzata · nessun abbonamento · nessuna registrazione",
      "Si collega a internet solo per una pubblicità che scegli di guardare per un indizio",
    ],
    stats: [
      ['300', 'puzzle'],
      ['7', 'capitoli'],
      ['1', 'soluzione per campo di gioco'],
      ['0', "pubblicità forzate · abbonamenti · registrazioni"],
    ],
    chaptersH: 'Sette capitoli',
    chaptersLead: 'I livelli insegnano l’ottica in ordine. Ogni capitolo introduce un solo pezzo nuovo. I nomi appaiono in inglese, come nel gioco.',
    chapters: [
      ['Reflect', 'Riflettere: uno specchio devia la luce di 90 gradi'],
      ['Split', 'Dividere: uno specchio semiriflettente lascia passare la luce e allo stesso tempo la riflette'],
      ['Disperse', 'Disperdere: un prisma separa la luce bianca in rosso, verde e blu'],
      ['Mix', 'Mescolare: due raggi che si incontrano in un cristallo formano un colore nuovo'],
      ['Refine', 'Raffinare: un filtro lascia solo la componente che vuoi'],
      ['Converge', 'Convergere: tutto ciò che hai imparato si incontra in un solo campo di gioco, come i pezzi di un vero spettroscopio'],
      ['Polarize', 'Polarizzare: due polarizzatori con le strisce incrociate cancellano la luce'],
    ],
    opticsH: 'Ottica vera',
    opticsP: 'L’angolo di riflessione di uno specchio, la dispersione in un prisma, la miscela additiva della luce e la luce che sparisce tra due polarizzatori incrociati sono fisica vera. Ogni capitolo apre una carta del principio che mostra il campo di gioco prima e dopo un tocco, in due immagini affiancate (nel gioco le carte sono in inglese). È scritta in modo che la possa leggere anche un bambino della scuola primaria. Spieghiamo anche dove il gioco si discosta dalla fisica reale.',
    a11yH: 'Si può finire anche se fai fatica a distinguere i colori',
    a11yP: 'Ogni cristallo riporta, oltre al colore richiesto, anche una forma. Nei colori misti le forme dei componenti compaiono affiancate: un cristallo giallo porta insieme un triangolo e un quadrato. Anche se non vedi i colori per niente, puoi risolvere tutti i 300 puzzle.',
    a11yMore: [
      'Puoi scegliere la dimensione del testo: normale, grande o molto grande',
      'Se attivi «Riduci movimento» sul dispositivo, gli effetti sullo schermo diminuiscono',
      'Se il tocco sbaglia di poco, ruota comunque il pezzo più vicino',
    ],
    mixCap: 'Invia rosso e verde insieme e ottieni il giallo. Per questo il cristallo porta insieme un triangolo e un quadrato.',
    glyphs: [['rosso', 'triangolo'], ['verde', 'quadrato'], ['blu', 'cerchio']],
    langsH: 'Il gioco in quattro lingue',
    langsP: 'Il gioco è disponibile in quattro lingue: coreano, inglese, giapponese e cinese semplificato. Non è disponibile in italiano: su un dispositivo impostato in italiano appare in inglese. Puoi anche scegliere la lingua nelle Impostazioni.',
    faqH: 'Domande frequenti',
    faq: [
      ["C’è pubblicità?", "Nessuna che dia fastidio. Tutti i 300 livelli sono gratis su iPhone, iPad e Android. Inizi con 3 indizi e ne recuperi 1 ogni 4 ore (fino a 3). Quando finiscono, puoi toccare «Guarda una pubblicità per un indizio» e vedere un breve video facoltativo per ottenerne uno; senza questo tocco non compare mai nessuna pubblicità. Chi ha comprato PRISM quando era a pagamento mantiene gli indizi illimitati e non vede pubblicità. Niente abbonamento, registrazione o login."],
      ["Funziona senza internet?", "Sì. Funziona in aereo, in metropolitana, ovunque non ci sia campo. Si collega a internet solo per mostrare una pubblicità che hai scelto di guardare per un indizio. I tuoi progressi restano solo su questo dispositivo e non vengono inviati da nessuna parte."],
      ['Posso giocare se sono daltonico?', 'Sì. Ogni cristallo riporta il colore richiesto anche come forma (il rosso è un triangolo, il verde un quadrato, il blu un cerchio), quindi puoi risolvere tutti i 300 campi di gioco senza distinguere affatto i colori.'],
      ['Quanti livelli ci sono e quanto sono difficili?', 'Sette capitoli, 300 campi di gioco. Ogni campo di gioco ha una sola soluzione, quindi niente si risolve per fortuna, e se ti blocchi c’è sempre un motivo. Il numero minimo di tocchi mostrato è il vero minimo, dimostrato con una ricerca esaustiva.'],
      ["Esiste una versione per Android?", "Sì. Gli stessi 300 livelli, gratis sia su iOS sia su Android, con la stessa regola per gli indizi."],
      ['Quanto spazio occupa?', 'Meno di 5 MB, perché non contiene nemmeno un file immagine. La luce e le forme sullo schermo sono tutte disegnate con il codice.'],
      ['Si può usare per insegnare?', 'Sì. I sette capitoli trattano uno alla volta la riflessione, la divisione di un raggio, la dispersione in un prisma, i colori primari della luce, i filtri colorati, la spettroscopia e la polarizzazione, e all’inizio di ogni capitolo una carta spiega la fisica reale e che cosa il gioco semplifica. Su questo sito trovi una guida per insegnanti con il principio di ogni capitolo e domande da fare agli studenti.'],
      ['È lo stesso gioco di altri puzzle chiamati Prism?', 'No. Il nome ufficiale di questo gioco è «PRISM: Light Puzzle», ed è creato da A Driven Inc., un’azienda coreana. Il suo ID su App Store è 6803019903 e il suo ID su Google Play è co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out e Prismlight sono altri giochi di puzzle di luce, di altri sviluppatori.'],
    ],
  },

  tr: {
    title: 'PRISM: Light Puzzle · Işığı bük, kristalleri yak',
    desc: "Dokun, ışık yön değiştirsin. Tek kuralı olan minimalist bir bulmaca. 300 seviye, her birinin tek çözümü var, hepsi ücretsiz. Abonelik ve kayıt yok; isteğe bağlı reklam yalnızca ipucu için izlemeyi seçersen çıkar.",
    tagline: 'Işığı bük, kristalleri yak',
    what: "iPhone, iPad ve Android için bir ışık bulmacası oyunu. Ücretsiz; 300 seviyenin hepsi baştan açık.",
    videoPlay: 'Videoyu oynat',
    videoPause: 'Videoyu duraklat',
    heroAlt: 'Çözülmüş bir tahta: beyaz ışık bir prizmadan geçip kırmızı ve yeşile ayrılıyor ve iki kristali yakıyor; üstte üç kristal arkadaş sevinç çığlığı atıyor',
    cta: 'App Store’dan indir',
    ctaAndroid: 'Google Play’den indir',
    ctaDemo: 'Önce 14 seviyeyi dene (İngilizce)',
    ruleH: 'Tek bir kural var',
    lead: 'Bir parçaya dokun, parça 90° döner; ışık hemen yeni bir yol bulur. Tüm kristaller aynı anda tam olarak istedikleri rengi alınca tahta çözülür. Kural bundan ibaret, kılavuz da yok: seviyeler öğretir.',
    videoH: '30 saniyede bunun nasıl bir oyun olduğunu anlarsın',
    videoCap: 'Gerçek oyun (oyun İngilizce görünür). Sessiz.',
    h1Sub: 'Işık bulmacası oyunu',
    maker: 'Seul’deki A Driven Inc. yapıyor.',
    scale: 'A Driven’ın PRISM oyununda 7 bölümde 300 seviye var.',
    videoDesc: 'Gerçek PRISM oyunundan 30 saniye (İngilizce): ışığı kristallere ulaştırmak için aynalara ve prizmalara dokunuluyor. Sessiz.',
    offerDesc: "Tüm 300 seviyeyle ücretsiz indirilir. İsteğe bağlı ödüllü reklam yalnızca ipucu için izlemeyi seçersen görünür.",
    faqGuide: 'öğretmenler için kılavuz',
    opticsMore: 'Işığın her ilkesini çizimlerle anlatılmış olarak gör',
    ruleCap: 'İlk seviye. Aynaya bir kez dokunmak yeter.',
    facts: [
      'Yedi bölümde <strong>300</strong> bulmaca',
      'Her bulmacanın <strong>tek bir çözümü</strong> var',
      'Gösterilen en az dokunuş sayısı, <strong>kapsamlı aramayla kanıtlanmış gerçek en küçük değerdir</strong>',
      "Zorunlu reklam yok · abonelik yok · kayıt yok",
      "İnternete yalnızca ipucu için izlemeyi seçtiğin reklam için bağlanır",
    ],
    stats: [
      ['300', 'bulmaca'],
      ['7', 'bölüm'],
      ['1', 'tahta başına çözüm'],
      ['0', "zorunlu reklam · abonelik · kayıt"],
    ],
    chaptersH: 'Yedi bölüm',
    chaptersLead: 'Seviyeler optiği sırayla öğretir. Her bölüm tam olarak bir yeni parça getirir. Adlar, oyundaki gibi İngilizce görünür.',
    chapters: [
      ['Reflect', 'Yansıtmak: bir ayna ışığı 90 derece döndürür'],
      ['Split', 'Bölmek: yarı geçirgen ayna ışığı hem geçirir hem de yansıtır'],
      ['Disperse', 'Ayrıştırmak: bir prizma beyaz ışığı kırmızı, yeşil ve maviye ayırır'],
      ['Mix', 'Karıştırmak: bir kristalde buluşan iki ışın yeni bir renk oluşturur'],
      ['Refine', 'Arıtmak: bir filtre yalnızca istediğin bileşeni bırakır'],
      ['Converge', 'Birleştirmek: öğrendiğin her şey tek bir tahtada buluşur, tıpkı gerçek bir spektroskobun parçaları gibi'],
      ['Polarize', 'Kutuplamak: çizgileri çapraz iki polarizör ışığı yok eder'],
    ],
    opticsH: 'Gerçek optik',
    opticsP: 'Bir aynanın yansıma açısı, prizmadaki dispersiyon, ışığın toplamsal renk karışımı ve çapraz iki polarizör arasında ışığın kaybolması gerçek fiziktir. Her bölüm, tahtayı bir dokunuştan önce ve sonra yan yana iki resimle gösteren bir ilke kartı açar (oyunda kartlar İngilizcedir). Kart, bir ilkokul çocuğunun okuyabileceği şekilde yazılmıştır. Oyunun gerçek fizikten nerede ayrıldığını da anlatıyoruz.',
    a11yH: 'Renkleri ayırt etmekte zorlansan da sonuna kadar oynanır',
    a11yP: 'Her kristalde istenen renk bir şekil olarak da işlenmiştir. Karışık renklerde bileşenlerin şekilleri yan yana durur: sarı bir kristalde hem üçgen hem kare birlikte bulunur. Hiç renk göremesen bile 300 bulmacanın hepsini çözebilirsin.',
    a11yMore: [
      'Yazı boyutunu normal, büyük veya çok büyük olarak seçebilirsin',
      'Cihazında «Hareketi Azalt»ı açarsan ekrandaki efektler azalır',
      'Dokunuşun biraz kaçsa bile en yakın parça yine de döner',
    ],
    mixCap: 'Kırmızı ve yeşili birlikte gönder, sarı elde edersin. Kristalin hem üçgen hem kare taşımasının nedeni budur.',
    glyphs: [['kırmızı', 'üçgen'], ['yeşil', 'kare'], ['mavi', 'daire']],
    langsH: 'Oyun dört dilde',
    langsP: 'Oyun dört dilde var: Korece, İngilizce, Japonca ve Basitleştirilmiş Çince. Türkçe yok: Türkçe ayarlı bir cihazda oyun İngilizce görünür. Dili Ayarlar’dan da seçebilirsin.',
    faqH: 'Sık sorulan sorular',
    faq: [
      ["Reklam var mı?", "Oyunu bölen reklam yok. 300 seviyenin hepsi iPhone, iPad ve Android’de ücretsiz. 3 ipucuyla başlarsın ve her 4 saatte 1 ipucu geri gelir (en fazla 3). Bittiğinde “İpucu için reklam izle”ye dokunup kısa, isteğe bağlı bir video izleyerek bir ipucu kazanabilirsin; dokunmazsan hiç reklam çıkmaz. PRISM’i ücretliyken satın almış olanların ipuçları sınırsız kalır ve reklam görmezler. Abonelik, kayıt ya da giriş yok."],
      ["İnternetsiz çalışır mı?", "Evet. Uçakta, metroda, sinyalin olmadığı her yerde çalışır. İnternete yalnızca ipucu için izlemeyi seçtiğin bir reklamı göstermek için bağlanır. İlerlemen yalnızca bu cihazda saklanır ve hiçbir yere gönderilmez."],
      ['Renk körüysem oynayabilir miyim?', 'Evet. Her kristal istenen rengi bir şekil olarak da taşır (kırmızı üçgen, yeşil kare, mavi daire), bu yüzden renkleri hiç ayırt etmeden 300 tahtanın hepsini çözebilirsin.'],
      ['Kaç seviye var, ne kadar zor?', 'Yedi bölüm, 300 tahta. Her tahtanın tek bir çözümü var, yani hiçbir şey şansla çözülmez ve takılırsan mutlaka bir nedeni vardır. Gösterilen en az dokunuş sayısı, kapsamlı aramayla kanıtlanmış gerçek en küçük değerdir.'],
      ["Android sürümü var mı?", "Evet. Aynı 300 seviye, iOS’ta da Android’de de ücretsiz, ipucu kuralı da aynı."],
      ['Ne kadar yer kaplıyor?', '5 MB’tan az, çünkü içinde tek bir resim dosyası bile yok. Ekrandaki ışık ve şekillerin hepsi kodla çizilir.'],
      ['Derste kullanılabilir mi?', 'Evet. Yedi bölüm sırayla yansımayı, ışın bölmeyi, prizmada dispersiyonu, ışığın temel renklerini, renk filtrelerini, tayf bilimini ve kutuplanmayı ele alır; her bölümün başında gerçek fiziği ve oyunun neyi basitleştirdiğini anlatan bir kart bulunur. Bu sitede, her bölümün ilkesini ve öğrencilere sorulacak soruları özetleyen bir öğretmen kılavuzu var.'],
      ['Prism adlı diğer bulmaca oyunlarıyla aynı mı?', 'Hayır. Bu oyunun resmî adı «PRISM: Light Puzzle», yapımcısı Koreli bir şirket olan A Driven Inc. App Store kimliği 6803019903, Google Play kimliği co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out ve Prismlight, başka yapımcıların başka ışık bulmacası oyunlarıdır.'],
    ],
  },

  /*
    2026-12-09: 사용자 요청(「3차 언어」)으로 중국어(번체)·태국어·러시아어를 더했다. vi·it·tr과 같은 방식이다.
    게임은 세 언어를 지원하지 않아 화면·영상·체험판이 영어로 뜨므로(zh-Hant도 간체 중국어 영상을 쓰지 않는다)
    챕터 이름은 화면의 영어 이름을 두고 설명 앞에 뜻을 붙였고, 언어 절과 영상 설명에서 게임이 영어로
    보인다는 것을 밝힌다. 안드로이드 문답은 지금의 ko를 옮겼다. 태국어는 단어 사이를 띄우지 않고 문장·절 사이에만 띄운다.
  */
  'zh-Hant': {
    title: 'PRISM：光線謎題｜折轉光線，點亮水晶',
    desc: "點一下，光就會轉彎。只有一條規則的極簡謎題遊戲。300 個關卡，每關只有一個解答，全部免費。沒有訂閱，不用註冊；只有在你主動選擇換取提示時才會出現廣告。",
    tagline: '折轉光線，點亮水晶',
    what: "適用於 iPhone、iPad 和 Android 的光線謎題遊戲。免費下載，300 關從一開始就全部開放。",
    videoPlay: '播放影片',
    videoPause: '暫停影片',
    heroAlt: '已解開的棋盤：白光穿過稜鏡分成紅色和綠色，點亮兩顆水晶，上方三個水晶夥伴正在歡呼',
    cta: '在 App Store 下載',
    ctaAndroid: '在 Google Play 下載',
    ctaDemo: '先試玩 14 關（英文）',
    ruleH: '只有一條規則',
    lead: '點一下零件，它就會轉 90 度，光立刻找到新的路徑。讓每顆水晶都同時收到它要求的顏色，這個棋盤就解開了。規則只有這一條，也沒有說明書，關卡自己會教你。',
    videoH: '三十秒就知道這是什麼遊戲',
    videoCap: '真實的遊戲畫面（遊戲以英文顯示）。沒有聲音。',
    h1Sub: '光線謎題遊戲',
    maker: '由首爾的 A Driven Inc. 開發。',
    scale: 'PRISM（A Driven）共有 7 個章、300 個關卡。',
    videoDesc: '30 秒真實的 PRISM 遊戲畫面（英文）：點一下鏡子和稜鏡，把光送到水晶上。沒有聲音。',
    offerDesc: "免費下載，全部 300 關都能玩。獎勵廣告只在你為了提示而主動選擇觀看時才會出現。",
    faqGuide: '給老師的指南',
    opticsMore: '用圖解看更多光的原理',
    ruleCap: '第一關。點一下鏡子就能解開。',
    facts: [
      '<strong>300</strong> 個謎題，分成七章',
      '每個謎題<strong>只有一個解答</strong>',
      '顯示的最少點擊次數是<strong>經過窮舉搜尋證明的真正最小值</strong>',
      "沒有強制廣告 · 沒有訂閱 · 不用註冊",
      "除了觀看你為提示主動選擇的廣告外，不使用網路",
    ],
    stats: [
      ['300', '個謎題'],
      ['7', '章'],
      ['1', '每個棋盤唯一解'],
      ['0', "強制廣告 · 訂閱 · 註冊"],
    ],
    chaptersH: '七個章',
    chaptersLead: '關卡會依序教你光學。每一章只引入一種新零件。章名和遊戲裡一樣以英文顯示。',
    chapters: [
      ['Reflect', '反射：鏡子讓光轉 90 度'],
      ['Split', '分光：半透鏡讓光穿過的同時也把它反射'],
      ['Disperse', '色散：稜鏡把白光分成紅、綠、藍'],
      ['Mix', '混色：兩道光在同一顆水晶上相遇，會變成新的顏色'],
      ['Refine', '濾色：濾色鏡只留下你需要的成分'],
      ['Converge', '匯聚：學過的一切在同一個棋盤上相遇，真正的光譜儀就是這樣組成的'],
      ['Polarize', '偏振：條紋交叉的偏光片會讓光消失'],
    ],
    opticsH: '這是真正的光學',
    opticsP: '鏡子的反射角、稜鏡的色散、光的加法混色、交叉的偏光片擋住光線，都是真正的物理。每一章都會打開一張原理卡片，把點擊前和點擊後的兩張棋盤圖並排放在一起（遊戲裡的卡片是英文），寫得連國小學生都能看懂。遊戲在哪些地方簡化了真實的物理，我們也一併寫出來。',
    a11yH: '分不清顏色也能破關',
    a11yP: '每顆水晶都把它要求的顏色同時刻成了圖形。混合色會把成分的圖形並排放著，例如黃色水晶上同時刻著三角形和正方形。即使完全看不到顏色，300 個謎題也都能解開。',
    a11yMore: [
      '文字大小可以選擇標準、大或特大',
      '打開裝置的「減少動態效果」後，畫面特效會減少',
      '點擊稍微偏一點，最近的零件也會轉動',
    ],
    mixCap: '把紅和綠一起送到，就會得到黃色。這就是水晶上同時刻著三角形和正方形的原因。',
    glyphs: [['紅', '三角形'], ['綠', '正方形'], ['藍', '圓形']],
    langsH: '遊戲有四種語言',
    langsP: '遊戲有四種語言：한국어、English、日本語和简体中文。沒有繁體中文：在設為繁體中文的裝置上，遊戲會以英文顯示。你也可以在設定裡直接選擇語言。',
    faqH: '常見問題',
    faq: [
      ["有廣告嗎？", "沒有會打斷遊戲的廣告。300 關在 iPhone、iPad 和 Android 上都免費。提示一開始有 3 個，每 4 小時恢復 1 個（最多 3 個）。提示用完時，可以點「觀看廣告獲得提示」，看一段簡短的獎勵影片廣告來獲得提示；不點就不會出現廣告。在遊戲還是付費時購買過的使用者，提示不受限制，也不會看到廣告。沒有訂閱、註冊和登入。"],
      ["沒有網路能玩嗎？", "能。在飛機上、地鐵裡、沒有訊號的地方都照常運作。只有觀看你為提示主動選擇的廣告時才會連網。進度只儲存在這台裝置上，不會傳送到任何地方。"],
      ['我有色覺障礙，能玩嗎？', '能。每顆水晶都把要求的顏色同時刻成了圖形（紅是三角形，綠是正方形，藍是圓形），即使完全看不到顏色，300 個棋盤也都能解開。'],
      ['一共有多少關？難不難？', '七章，300 個棋盤。每個棋盤只有一個解答，所以不會靠運氣解開；卡住的時候一定有原因。顯示的最少點擊次數是經過窮舉搜尋證明的真正最小值。'],
      ["有 Android 版嗎？", "有。同樣的 300 關，iOS 和 Android 都免費，提示規則也一樣。"],
      ['佔多少空間？', '不到 5 MB。因為應用程式裡連一個圖片檔都沒有，畫面上的光和圖形全部由程式碼繪製。'],
      ['可以用來上課嗎？', '可以。七章分別談反射、分光、稜鏡的色散、光的三原色、濾色鏡、光譜分析和偏振，每章開頭都有一張卡片，說明真實的物理，以及遊戲做了哪些簡化。本站有一篇給老師的指南，整理了每章的原理和可以問學生的問題。'],
      ['和其他名叫 Prism 的謎題遊戲是同一個嗎？', '不是。這個遊戲的正式名稱是「PRISM: Light Puzzle」，由韓國公司 A Driven Inc. 開發。App Store ID 是 6803019903，Google Play ID 是 co.adriven.prism。Prism Riddle、Prism - Daily Light Puzzle、Prism Out、Prismlight 是其他公司的其他光線謎題遊戲。'],
    ],
  },

  th: {
    title: 'PRISM: Light Puzzle · เบนแสง จุดคริสตัลให้สว่าง',
    desc: "แตะแล้วแสงจะเลี้ยวทิศทาง เกมปริศนาแบบมินิมอลที่มีกติกาเดียว 300 ด่าน แต่ละด่านมีคำตอบเดียว เล่นฟรีทั้งหมด ไม่มีการสมัครสมาชิกหรือลงทะเบียน มีโฆษณาแบบเลือกได้เฉพาะเมื่อคุณเลือกดูเพื่อรับคำใบ้",
    tagline: 'เบนแสง จุดคริสตัลให้สว่าง',
    what: "เกมปริศนาแสงสำหรับ iPhone, iPad และ Android ดาวน์โหลดฟรี และเปิดให้เล่นครบทั้ง 300 ด่านตั้งแต่แรก",
    videoPlay: 'เล่นวิดีโอ',
    videoPause: 'หยุดวิดีโอชั่วคราว',
    heroAlt: 'กระดานที่แก้เสร็จแล้ว: แสงสีขาวผ่านปริซึมแยกเป็นสีแดงกับสีเขียว แล้วทำให้คริสตัลสองก้อนสว่างขึ้น ขณะที่เพื่อนคริสตัลสามตัวด้านบนส่งเสียงเฉลิมฉลอง',
    cta: 'ดาวน์โหลดบน App Store',
    ctaAndroid: 'ดาวน์โหลดบน Google Play',
    ctaDemo: 'ลองเล่น 14 ด่านก่อน (ภาษาอังกฤษ)',
    ruleH: 'กติกามีข้อเดียว',
    lead: 'แตะชิ้นส่วนหนึ่ง ชิ้นส่วนนั้นจะหมุน 90° และแสงจะหาเส้นทางใหม่ทันที เมื่อคริสตัลทุกก้อนได้รับสีที่ต้องการพอดีในเวลาเดียวกัน กระดานก็ผ่าน กติกามีเท่านี้ ไม่มีคู่มือ เพราะด่านต่างๆ จะสอนเอง',
    videoH: 'ดู 30 วินาทีก็รู้ว่าเป็นเกมแบบไหน',
    videoCap: 'ภาพการเล่นจริง (เกมแสดงเป็นภาษาอังกฤษ) ไม่มีเสียง',
    h1Sub: 'เกมปริศนาแสง',
    maker: 'สร้างโดย A Driven Inc. ในกรุงโซล',
    scale: 'PRISM ของ A Driven มี 300 ด่านใน 7 บท',
    videoDesc: 'ภาพการเล่น PRISM จริง 30 วินาที (ภาษาอังกฤษ): แตะกระจกและปริซึมเพื่อนำแสงไปยังคริสตัล ไม่มีเสียง',
    offerDesc: "ดาวน์โหลดฟรีพร้อมครบทั้ง 300 ด่าน โฆษณาแบบมีรางวัลที่เลือกได้จะแสดงเฉพาะเมื่อคุณเลือกดูเพื่อรับคำใบ้",
    faqGuide: 'คู่มือสำหรับครู',
    opticsMore: 'ดูหลักการของแสงแต่ละข้อที่อธิบายด้วยภาพประกอบ',
    ruleCap: 'ด่านแรก แตะกระจกครั้งเดียวก็ผ่าน',
    facts: [
      'ปริศนา <strong>300</strong> ข้อ แบ่งเป็นเจ็ดบท',
      'ปริศนาทุกข้อมี<strong>คำตอบเดียว</strong>',
      'จำนวนการแตะขั้นต่ำที่แสดงคือ<strong>ค่าต่ำสุดที่แท้จริงซึ่งพิสูจน์ด้วยการค้นหาทุกความเป็นไปได้</strong>',
      "ไม่มีโฆษณาบังคับ · ไม่มีการสมัครสมาชิก · ไม่ต้องลงทะเบียน",
      "เชื่อมต่ออินเทอร์เน็ตเฉพาะเพื่อแสดงโฆษณาที่คุณเลือกดูเพื่อรับคำใบ้",
    ],
    stats: [
      ['300', 'ปริศนา'],
      ['7', 'บท'],
      ['1', 'คำตอบต่อกระดาน'],
      ['0', "โฆษณาบังคับ · การสมัครสมาชิก · การลงทะเบียน"],
    ],
    chaptersH: 'เจ็ดบท',
    chaptersLead: 'ด่านต่างๆ สอนทัศนศาสตร์ไปตามลำดับ แต่ละบทเพิ่มชิ้นส่วนใหม่เพียงชิ้นเดียว ชื่อบทแสดงเป็นภาษาอังกฤษเหมือนในเกม',
    chapters: [
      ['Reflect', 'การสะท้อน: กระจกเบนแสงไป 90 องศา'],
      ['Split', 'การแยกแสง: กระจกกึ่งสะท้อนปล่อยให้แสงผ่านและสะท้อนแสงไปพร้อมกัน'],
      ['Disperse', 'การกระจายแสง: ปริซึมแยกแสงสีขาวเป็นสีแดง สีเขียว และสีน้ำเงิน'],
      ['Mix', 'การผสม: แสงสองลำที่มาพบกันที่คริสตัลจะกลายเป็นสีใหม่'],
      ['Refine', 'การกรอง: ฟิลเตอร์สีเหลือไว้เฉพาะองค์ประกอบที่ต้องการ'],
      ['Converge', 'การรวมกัน: ทุกอย่างที่เรียนมาพบกันบนกระดานเดียว เหมือนชิ้นส่วนของเครื่องสเปกโทรสโคปจริง'],
      ['Polarize', 'การโพลาไรซ์: แผ่นโพลาไรซ์สองแผ่นที่ลายตัดกันทำให้แสงหายไป'],
    ],
    opticsH: 'ทัศนศาสตร์ของจริง',
    opticsP: 'มุมสะท้อนของกระจก การกระจายแสงในปริซึม การผสมแสงสีแบบบวก และแสงที่หายไประหว่างแผ่นโพลาไรซ์สองแผ่นที่ไขว้กัน ล้วนเป็นฟิสิกส์จริง แต่ละบทจะเปิดการ์ดหลักการที่แสดงกระดานก่อนและหลังการแตะหนึ่งครั้งเป็นภาพคู่กัน (การ์ดในเกมเป็นภาษาอังกฤษ) เขียนให้เด็กประถมอ่านเข้าใจได้ และเรายังบอกด้วยว่าเกมทำให้ฟิสิกส์จริงง่ายขึ้นตรงไหนบ้าง',
    a11yH: 'เล่นจนจบได้แม้แยกสีได้ยาก',
    a11yP: 'คริสตัลทุกก้อนมีสีที่ต้องการสลักเป็นรูปร่างด้วย สีผสมจะแสดงรูปร่างขององค์ประกอบเรียงข้างกัน เช่น คริสตัลสีเหลืองมีทั้งสามเหลี่ยมและสี่เหลี่ยมจัตุรัส แม้มองไม่เห็นสีเลย ก็แก้ปริศนาได้ครบทั้ง 300 ข้อ',
    a11yMore: [
      'เลือกขนาดตัวอักษรได้ 3 ระดับ คือปกติ ใหญ่ และใหญ่มาก',
      'หากเปิด «ลดการเคลื่อนไหว» ในอุปกรณ์ เอฟเฟกต์บนหน้าจอจะลดลง',
      'ถ้าแตะพลาดไปนิดหน่อย ชิ้นส่วนที่อยู่ใกล้ที่สุดก็ยังหมุน',
    ],
    mixCap: 'ส่งแสงสีแดงกับสีเขียวไปพร้อมกัน จะได้สีเหลือง นี่คือเหตุผลที่คริสตัลมีทั้งสามเหลี่ยมและสี่เหลี่ยมจัตุรัส',
    glyphs: [['แดง', 'สามเหลี่ยม'], ['เขียว', 'สี่เหลี่ยมจัตุรัส'], ['น้ำเงิน', 'วงกลม']],
    langsH: 'เกมมีสี่ภาษา',
    langsP: 'เกมมีสี่ภาษา คือเกาหลี อังกฤษ ญี่ปุ่น และจีนตัวย่อ ไม่มีภาษาไทย: บนอุปกรณ์ที่ตั้งเป็นภาษาไทย เกมจะแสดงเป็นภาษาอังกฤษ เลือกภาษาได้เองในการตั้งค่า',
    faqH: 'คำถามที่พบบ่อย',
    faq: [
      ["มีโฆษณาไหม", "ไม่มีโฆษณาที่มารบกวน ทั้ง 300 ด่านเล่นฟรีบน iPhone, iPad และ Android คุณเริ่มด้วยคำใบ้ 3 ครั้ง และได้เพิ่ม 1 ครั้งทุก 4 ชั่วโมง (สูงสุด 3) เมื่อหมด คุณแตะ \"ดูโฆษณาเพื่อรับคำใบ้\" เพื่อดูวิดีโอสั้นๆ ที่เลือกได้และรับคำใบ้ 1 ครั้ง ถ้าไม่แตะ โฆษณาจะไม่ปรากฏเลย ผู้ที่ซื้อ PRISM ตอนที่เป็นเกมเสียเงินยังคงมีคำใบ้ไม่จำกัดและไม่เห็นโฆษณา ไม่มีการสมัครสมาชิก ไม่มีการลงทะเบียน และไม่ต้องเข้าสู่ระบบ"],
      ["เล่นโดยไม่มีอินเทอร์เน็ตได้ไหม", "ได้ เล่นได้บนเครื่องบิน ในรถไฟใต้ดิน หรือที่ไหนก็ตามที่ไม่มีสัญญาณ เกมจะเชื่อมต่ออินเทอร์เน็ตเฉพาะเพื่อแสดงโฆษณาที่คุณเลือกดูเพื่อรับคำใบ้ ความคืบหน้าจะถูกเก็บไว้ในอุปกรณ์เครื่องนี้เท่านั้น และไม่ถูกส่งไปที่ใด"],
      ['ถ้าตาบอดสีจะเล่นได้ไหม', 'ได้ คริสตัลทุกก้อนมีสีที่ต้องการเป็นรูปร่างด้วย (แดงเป็นสามเหลี่ยม เขียวเป็นสี่เหลี่ยมจัตุรัส น้ำเงินเป็นวงกลม) จึงแก้ได้ครบทั้ง 300 กระดานแม้มองไม่เห็นสีเลย'],
      ['มีกี่ด่าน และยากแค่ไหน', 'เจ็ดบท 300 กระดาน กระดานทุกอันมีคำตอบเดียว จึงไม่มีอะไรที่แก้ได้ด้วยโชค และเมื่อติดอยู่ก็ต้องมีเหตุผลเสมอ จำนวนการแตะขั้นต่ำที่แสดงคือค่าต่ำสุดที่แท้จริงซึ่งพิสูจน์ด้วยการค้นหาทุกความเป็นไปได้'],
      ["มีเวอร์ชัน Android ไหม", "มี ด่านเดียวกัน 300 ด่าน เล่นฟรีทั้งบน iOS และ Android และใช้กติกาคำใบ้เดียวกัน"],
      ['ใช้พื้นที่เท่าไร', 'ไม่ถึง 5 MB เพราะข้างในไม่มีไฟล์รูปภาพแม้แต่ไฟล์เดียว แสงและรูปร่างบนหน้าจอทั้งหมดวาดด้วยโค้ด'],
      ['ใช้สอนในชั้นเรียนได้ไหม', 'ได้ เจ็ดบทว่าด้วยการสะท้อน การแยกลำแสง การกระจายแสงในปริซึม สีหลักของแสง ฟิลเตอร์สี สเปกโทรสโกปี และโพลาไรเซชันไปตามลำดับ ต้นบททุกบทมีการ์ดอธิบายฟิสิกส์จริงและสิ่งที่เกมทำให้ง่ายขึ้น เว็บไซต์นี้มีคู่มือสำหรับครูที่สรุปหลักการของแต่ละบทและคำถามที่ถามนักเรียนได้'],
      ['เป็นเกมเดียวกับเกมปริศนาอื่นที่ชื่อ Prism ไหม', 'ไม่ใช่ ชื่ออย่างเป็นทางการของเกมนี้คือ «PRISM: Light Puzzle» สร้างโดย A Driven Inc. บริษัทจากเกาหลี App Store ID คือ 6803019903 และ Google Play ID คือ co.adriven.prism ส่วน Prism Riddle, Prism - Daily Light Puzzle, Prism Out และ Prismlight เป็นเกมปริศนาแสงอื่นของผู้พัฒนารายอื่น'],
    ],
  },

  ru: {
    title: 'PRISM: Light Puzzle · Изгибайте свет, зажигайте кристаллы',
    desc: "Нажмите, и свет изменит направление. Минималистичная головоломка с единственным правилом. 300 уровней, у каждого одно решение, все бесплатно. Без подписки и регистрации; необязательная реклама только если вы сами решите посмотреть её ради подсказки.",
    tagline: 'Изгибайте свет, зажигайте кристаллы',
    what: "Головоломка со светом для iPhone, iPad и Android. Игра бесплатная, все 300 уровней открыты с самого начала.",
    videoPlay: 'Воспроизвести видео',
    videoPause: 'Приостановить видео',
    heroAlt: 'Решённое поле: белый свет проходит через призму, разделяется на красный и зелёный и зажигает два кристалла, а три кристалла-друга наверху радуются',
    cta: 'Скачать в App Store',
    ctaAndroid: 'Скачать в Google Play',
    ctaDemo: 'Сначала попробовать 14 уровней (на английском)',
    ruleH: 'Правило всего одно',
    lead: 'Нажмите на элемент, и он повернётся на 90°, а свет сразу найдёт новый путь. Когда все кристаллы одновременно получают ровно тот цвет, который им нужен, поле решено. Правило одно, и никакой инструкции нет: научат сами уровни.',
    videoH: 'За 30 секунд станет понятно, что это за игра',
    videoCap: 'Настоящая игра (игра отображается на английском). Без звука.',
    h1Sub: 'Головоломка со светом',
    maker: 'Создана компанией A Driven Inc. в Сеуле.',
    scale: 'В PRISM от A Driven 300 уровней в 7 главах.',
    videoDesc: '30 секунд настоящей игры PRISM (на английском): нажимая на зеркала и призмы, нужно направить свет на кристаллы. Без звука.',
    offerDesc: "Бесплатная загрузка со всеми 300 уровнями. Необязательная реклама с наградой появляется, только если вы сами решите посмотреть её ради подсказки.",
    faqGuide: 'руководство для учителей',
    opticsMore: 'Посмотреть, как каждый принцип света объясняется на рисунках',
    ruleCap: 'Первый уровень. Достаточно один раз нажать на зеркало.',
    facts: [
      '<strong>300</strong> головоломок в семи главах',
      'У каждой головоломки <strong>одно решение</strong>',
      'Показанное минимальное число нажатий – это <strong>настоящий минимум, доказанный полным перебором</strong>',
      "Без навязчивой рекламы · без подписки · без регистрации",
      "В сеть выходит только ради рекламы, которую вы сами выбрали посмотреть за подсказку",
    ],
    stats: [
      ['300', 'головоломок'],
      ['7', 'глав'],
      ['1', 'решение на поле'],
      ['0', "навязчивая реклама · подписки · регистрации"],
    ],
    chaptersH: 'Семь глав',
    chaptersLead: 'Уровни последовательно знакомят с оптикой. В каждой главе появляется ровно один новый элемент. Названия отображаются на английском, как в игре.',
    chapters: [
      ['Reflect', 'Отражение: зеркало поворачивает свет на 90 градусов'],
      ['Split', 'Разделение: полупрозрачное зеркало и пропускает свет, и отражает его'],
      ['Disperse', 'Дисперсия: призма разделяет белый свет на красный, зелёный и синий'],
      ['Mix', 'Смешение: два луча, встретившиеся на кристалле, дают новый цвет'],
      ['Refine', 'Фильтрация: цветной светофильтр оставляет только нужную составляющую'],
      ['Converge', 'Объединение: всё, чему вы научились, встречается на одном поле, как детали настоящего спектроскопа'],
      ['Polarize', 'Поляризация: два поляризатора со скрещёнными полосами гасят свет'],
    ],
    opticsH: 'Настоящая оптика',
    opticsP: 'Угол отражения от зеркала, дисперсия в призме, аддитивное смешение света и исчезновение света между двумя скрещёнными поляризаторами – это настоящая физика. В каждой главе открывается карточка с принципом: поле до и после одного нажатия показано двумя рисунками рядом (в игре карточки на английском). Она написана так, чтобы её мог прочитать младший школьник. Мы также рассказываем, где игра упрощает настоящую физику.',
    a11yH: 'Пройти игру можно, даже если трудно различать цвета',
    a11yP: 'На каждом кристалле нужный цвет ещё и выгравирован в виде фигуры. У смешанных цветов фигуры составляющих стоят рядом: на жёлтом кристалле есть и треугольник, и квадрат. Даже если вы совсем не видите цвета, можно решить все 300 головоломок.',
    a11yMore: [
      'Размер текста можно выбрать: обычный, большой или очень большой',
      'Если включить на устройстве «Уменьшение движения», эффектов на экране станет меньше',
      'Если нажать чуть мимо, ближайший элемент всё равно повернётся',
    ],
    mixCap: 'Отправьте красный и зелёный вместе, и получится жёлтый. Поэтому на кристалле есть и треугольник, и квадрат.',
    glyphs: [['красный', 'треугольник'], ['зелёный', 'квадрат'], ['синий', 'круг']],
    langsH: 'Игра на четырёх языках',
    langsP: 'Игра есть на четырёх языках: корейском, английском, японском и упрощённом китайском. Русского нет: на устройстве с русским языком игра отображается на английском. Язык можно выбрать и в настройках.',
    faqH: 'Частые вопросы',
    faq: [
      ["Есть ли реклама?", "Такой, что мешает игре, нет. Все 300 уровней бесплатны на iPhone, iPad и Android. Вы начинаете с 3 подсказок и получаете 1 новую каждые 4 часа (максимум 3). Когда они кончились, можно нажать «Посмотреть рекламу за подсказку» и посмотреть короткое необязательное видео, чтобы получить одну; пока вы не нажали, реклама не появляется. Кто купил PRISM, когда игра была платной, сохраняет безлимитные подсказки и не видит рекламу. Ни подписки, ни регистрации, ни входа в аккаунт."],
      ["Работает ли без интернета?", "Да. Игра работает в самолёте, в метро, везде, где нет сети. В сеть она выходит только ради рекламы, которую вы сами выбрали посмотреть за подсказку. Ваш прогресс хранится только на этом устройстве и никуда не отправляется."],
      ['Смогу ли я играть, если у меня нарушено цветовосприятие?', 'Да. На каждом кристалле нужный цвет ещё и изображён фигурой (красный – треугольник, зелёный – квадрат, синий – круг), поэтому все 300 полей можно решить, совсем не различая цвета.'],
      ['Сколько уровней и насколько они сложные?', 'Семь глав, 300 полей. У каждого поля одно решение, поэтому ничего не решается по везению, а если вы застряли, у этого всегда есть причина. Показанное минимальное число нажатий – это настоящий минимум, доказанный полным перебором.'],
      ["Есть ли версия для Android?", "Да. Те же 300 уровней, бесплатно и на iOS, и на Android, с тем же правилом подсказок."],
      ['Сколько места занимает игра?', 'Меньше 5 МБ, потому что внутри нет ни одного файла с картинкой. Весь свет и все фигуры на экране рисуются кодом.'],
      ['Можно ли использовать игру на уроках?', 'Да. Семь глав по очереди посвящены отражению, делению луча, дисперсии в призме, основным цветам света, цветным светофильтрам, спектроскопии и поляризации; в начале каждой главы есть карточка о настоящей физике и о том, что игра упрощает. На этом сайте есть руководство для учителей: в нём собраны принцип каждой главы и вопросы, которые можно задать ученикам.'],
      ['Это та же игра, что и другие головоломки под названием Prism?', 'Нет. Официальное название этой игры – «PRISM: Light Puzzle», её делает корейская компания A Driven Inc. ID в App Store – 6803019903, ID в Google Play – co.adriven.prism. Prism Riddle, Prism - Daily Light Puzzle, Prism Out и Prismlight – это другие головоломки со светом от других разработчиков.'],
    ],
  },
};

/** 도형 범례. 색은 CSS(glyph--r 등)가 토큰으로 칠한다. 앱의 palette.ts와 같은 색이다. */
const GLYPH_SVG = [
  '<svg class="glyph glyph--r" viewBox="0 0 20 20" aria-hidden="true"><polygon points="10,3 18,17 2,17" /></svg>',
  '<svg class="glyph glyph--g" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2" /></svg>',
  '<svg class="glyph glyph--b" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /></svg>',
];

/** 챕터 번호. 스토어 설명도 로마자를 쓴다. */
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/**
 * 앱 소개(지금의 첫 화면). 12월 초 허브 전환 때 `/app/`으로 옮긴다(SITE-UX-PLAN 2절).
 *
 * JSON-LD: 답변 엔진이 인용할 때 필요한 것은 정해져 있다. 무엇인지, 어느 플랫폼인지,
 * 얼마인지, 누가 만들었는지, 어디서 받는지. `aggregateRating`은 넣지 않는다(리뷰가 쌓이기
 * 전에 넣으면 거짓이다).
 */
/*
  첫 화면 meta description 앞머리. 「빛 퍼즐 게임」이라는 말과 무엇을 하는 게임인지를 가격과 떼어
  둔다. 뒤에 붙는 L[lang].desc는 1.6 출시일에 가격 문구가 바뀌므로(8f4d460 되돌리기) 그 줄을
  건드리지 않으려고 따로 둔다. 2026-11-25 외부 진단: 72자, 핵심 말 없음.
*/
const DESC_LEAD = {
  ko: '빛 퍼즐 게임 PRISM: 거울과 프리즘으로 빛을 꺾어 모든 목표를 밝힙니다.',
  ja: '光のパズルゲームPRISM：鏡とプリズムで光を曲げ、すべての目標を照らします。',
  'zh-Hans': '光线解谜游戏 PRISM：用镜子和棱镜让光拐弯，点亮所有目标。',
  'zh-Hant': '光線謎題遊戲 PRISM：用鏡子和稜鏡讓光轉彎，點亮所有目標。',
};
/*
  라틴 문자 언어(en·es·fr·id·de·pt-BR·vi·it·tr·th·ru; zh-Hant는 CJK라 DESC_LEAD를 쓴다)는 앞머리 + L[lang].desc를 붙이면 170~300자가 되어 검색 결과에서 잘린다
  (2026-12-07 점검). 그래서 meta description을 통째로 따로 쓴다. 160자 안. en은 x-default라
  해외 검색·답변 엔진이 기본으로 읽는 문장이다. 가격 문구를 바꿀 때 여기도 같이 본다.
*/
const META_DESC = {
  // ko: 네이버 서치어드바이저가 80자 이내를 권한다(2026-12-30 진단). 다른 언어 앞머리+desc 방식은 그대로 둔다.
  ko: "거울과 프리즘으로 빛을 꺾어 목표를 밝히는 미니멀 빛 퍼즐 PRISM. 300레벨 전부 무료, 가입 없음.",
  en: "PRISM is a light puzzle game: turn mirrors and prisms to bend light onto crystals. 300 levels, one solution each. Free, no subscription; ads only if you choose one for a hint.",
  es: "PRISM es un juego de puzles de luz: gira espejos y prismas para llevar la luz a los cristales. 300 niveles, una solución cada uno. Gratis; anuncio solo si lo eliges para una pista.",
  fr: "PRISM est un jeu de puzzle de lumière : tournez miroirs et prismes vers les cristaux. 300 niveaux, une solution chacun. Gratuit ; pub seulement si vous la choisissez pour un indice.",
  id: "PRISM adalah gim teka-teki cahaya: putar cermin dan prisma untuk membelokkan cahaya ke kristal. 300 level, satu solusi masing-masing. Gratis; iklan hanya jika kamu pilih untuk petunjuk.",
  de: "PRISM ist ein Lichträtselspiel: Dreh Spiegel und Prismen, um das Licht zu den Kristallen zu lenken. 300 Level, je eine Lösung. Kostenlos; Werbung nur, wenn du sie für einen Tipp wählst.",
  'pt-BR': "PRISM é um jogo de quebra-cabeça de luz: gire espelhos e prismas para levar a luz aos cristais. 300 níveis, uma solução cada. Grátis; anúncio só se você escolher para uma dica.",
  vi: "PRISM là trò chơi giải đố ánh sáng: xoay gương và lăng kính để đưa ánh sáng tới các tinh thể. 300 màn, mỗi màn một lời giải. Miễn phí; quảng cáo chỉ khi bạn tự chọn để nhận gợi ý.",
  it: "PRISM è un gioco di puzzle di luce: ruota specchi e prismi per portare la luce ai cristalli. 300 livelli, una soluzione ciascuno. Gratis; pubblicità solo se la scegli per un indizio.",
  tr: "PRISM bir ışık bulmacası oyunu: aynaları ve prizmaları döndürüp ışığı kristallere ulaştır. 300 seviye, her birinin tek çözümü var. Ücretsiz; reklam yalnızca ipucu için seçersen.",
  th: "PRISM เกมปริศนาแสง: หมุนกระจกและปริซึมเพื่อเบนแสงไปยังคริสตัล 300 ด่าน แต่ละด่านมีคำตอบเดียว เล่นฟรี มีโฆษณาเฉพาะเมื่อคุณเลือกเพื่อรับคำใบ้",
  ru: "PRISM – головоломка со светом: поворачивайте зеркала и призмы, чтобы направить свет на кристаллы. 300 уровней, по одному решению. Бесплатно; реклама только если вы выберете её за подсказку.",
};
/** ja·zh-Hans·zh-Hant는 문장 사이를 띄우지 않는다(「照らします。 タップ」처럼 공백이 끼던 것). */
const NOSPACE = new Set(['ja', 'zh-Hans', 'zh-Hant']);
const metaDescOf = (lang) => META_DESC[lang] ?? `${DESC_LEAD[lang]}${NOSPACE.has(lang) ? '' : ' '}${L[lang].desc}`;

/** FAQ 답의 화면용 HTML. 교사용 안내 글을 말하는 문장에 그 글로 가는 링크를 단다(JSON-LD의 답은 글자 그대로). */
const faqHtml = (lang, a) => esc(a).replace(esc(L[lang].faqGuide), `<a href="${homeOf(lang)}optics/">${esc(L[lang].faqGuide)}</a>`);

/** 회사 노드는 @graph 맨 앞에 한 번만 전체로 둔다(ui/page.mjs ORG_NODE). 나머지는 @id로 가리킨다. */
const ORG_REF = { '@id': ORG['@id'] };

function homePage(lang) {
  const t = L[lang];
  const path = homeOf(lang);
  const videoId = `${ORIGIN}${path}#video`;
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      name: 'PRISM',
      alternateName: 'PRISM by A Driven',
      url: `${ORIGIN}/`,
      inLanguage: LANGS,
      publisher: ORG_REF,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      '@id': APP_ID,
      name: 'PRISM',
      sameAs: ['https://apps.apple.com/app/id6803019903', PLAYSTORE],
      // 두 스토어에 올라간 이름을 첫째로 둔다. 이름이 같은 다른 「Prism」 앱과 구별하는 단서다.
      alternateName: ['PRISM: Light Puzzle', t.title],
      description: t.desc,
      url: ORIGIN + path,
      inLanguage: lang,
      applicationCategory: 'GameApplication',
      applicationSubCategory: 'PuzzleGame',
      operatingSystem: 'iOS 16.0 or later, Android 7.0 or later',
      downloadUrl: [APPSTORE, PLAYSTORE],
      installUrl: [APPSTORE, PLAYSTORE],
      fileSize: '5MB',
      softwareVersion: VERSION,
      availableOnDevice: ['iPhone', 'iPad', 'Android'],
      // 첫 출시일(iOS 1.0). prism 저장소 docs/MARKETING.md.
      datePublished: '2026-08-27',
      /*
        1.8부터 iOS·Android 모두 무료로 받고 300판이 전부 열려 있다(광고는 힌트용 선택 보상형뿐). 이전 유료 구매자는
        힌트 무제한·광고 없음. Offer는 price 0이고 설명은 t.offerDesc.

        2026-12-07 사용자 결정: 화면에 금액을 적지 않으므로 구조화 데이터에도 금액을 두지
        않는다(Google: 구조화 데이터는 보이는 내용과 같아야 한다). 그래서 Android Offer(3900)를
        빼고, iOS Offer에는 「무료로 받고 앱 안에서 한 번 결제」를 설명으로 붙인다.
        countriesSupported('Worldwide')도 뺐다. schema.org는 ISO 3166 코드를 기대한다.
      */
      offers: [
        { '@type': 'Offer', price: '0', priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: APPSTORE, description: t.offerDesc },
      ],
      author: ORG_REF,
      publisher: ORG_REF,
      video: { '@id': videoId },
      screenshot: [`${ORIGIN}/img/board-prism.png`, `${ORIGIN}/img/board-rule.png`, `${ORIGIN}/img/board-mixing.png`],
      featureList: t.facts.map(plain),
      accessibilityFeature: ['highContrastDisplay', 'largePrint', 'reducedMotion'],
      accessibilityHazard: ['noFlashingHazard', 'noMotionSimulationHazard', 'noSoundHazard'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': videoId,
      name: t.videoH,
      description: t.videoDesc,
      thumbnailUrl: `${ORIGIN}/media/preview-${appLang(lang)}.jpg`,
      contentUrl: `${ORIGIN}/media/preview-${appLang(lang)}.mp4`,
      // 시간대까지 적는다(Google 권장). 한국 시간 정오로 둔다.
      uploadDate: '2026-12-07T12:00:00+09:00',
      publisher: ORG_REF,
      duration: `PT${VIDEO_SEC[appLang(lang)]}S`,
      inLanguage: appLang(lang),
    },
  ];

  return page({
    lang,
    title: t.title,
    desc: metaDescOf(lang),
    path,
    alternates: Object.fromEntries(LANGS.map((l) => [l, homeOf(l)])),
    section: 'app',
    ld,
    headExtra: lang === 'ko' ? '\n    <meta name="naver-site-verification" content="f0f2912db3453f625329e38789dbbe62ee563db2" />' : '',
    main: `      <header class="hero">
        <img class="hero__board" src="/img/board-prism.png" alt="${esc(t.heroAlt)}" width="720" height="720" fetchpriority="high" />
        <!-- h1에 장르를 넣는다. 브랜드명 하나뿐이면 검색·답변 엔진이 무엇에 관한 페이지인지 h1에서 못 읽는다(2026-12-07 점검). -->
        <h1>PRISM <span class="hero__genre">${esc(t.h1Sub)}</span></h1>
        <p class="tagline">${esc(t.tagline)}</p>
        <p class="hero__what">${esc(t.what)}${NOSPACE.has(lang) ? '' : ' '}${esc(t.maker)}${NOSPACE.has(lang) ? '' : ' '}${esc(t.scale)}</p>
        ${storeLinks(lang, '', 'home-top')}
        <!--
          체험판 링크. 설치도 결제도 없이 브라우저에서 바로 돌아간다. 스토어 버튼 아래에
          밑줄 링크로 둔다. 살 사람의 길이 먼저 보여야 하고, 체험판은 그 길을 지나친 사람에게만 필요하다.
        -->
        <p class="hero__demo"><a href="/play/">${esc(t.ctaDemo)}</a></p>
        <!-- 숫자 넷으로 제품 전체를 말한다. 답변 엔진이 인용할 때 집는 것도 이 숫자들이다. -->
        <ul class="stats">
${t.stats.map(([v, k]) => `          <li><b>${esc(v)}</b><span>${esc(k)}</span></li>`).join('\n')}
        </ul>
      </header>

      <hr class="rule" />

      <section class="section">
        <h2>${esc(t.videoH)}</h2>
        <!--
          영상: 소리 없이 저절로 돌지만 멈출 수 있어야 한다(WCAG 2.2.2). 「동작 줄이기」를 켠
          방문자에게는 저절로 틀지 않는다. 스크립트가 없으면 기본 컨트롤을 그대로 보인다.
        -->
        <figure class="video-preview">
          <video src="/media/preview-${appLang(lang)}.mp4" poster="/media/preview-${appLang(lang)}.jpg" width="540" height="856" muted loop playsinline preload="metadata" controls></video>
          <button class="video-preview__toggle" type="button" hidden data-play="${esc(t.videoPlay)}" data-pause="${esc(t.videoPause)}"></button>
          <figcaption>${esc(t.videoCap)}</figcaption>
        </figure>
        <script>
          (function () {
            var f = document.currentScript.previousElementSibling;
            var v = f.querySelector('video');
            var b = f.querySelector('button');
            var label = function () { b.textContent = v.paused ? b.dataset.play : b.dataset.pause; };
            v.removeAttribute('controls');
            b.hidden = false;
            b.onclick = function () { v.paused ? v.play() : v.pause(); };
            v.onplay = v.onpause = label;
            label();
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            // 화면에 들어올 때 튼다. 첫 화면 아래에 있어 로드 직후 영상 전체를 받을 까닭이 없다.
            if (!('IntersectionObserver' in window)) { v.play().catch(label); return; }
            var seen = false;
            new IntersectionObserver(function (es) {
              if (seen || !es[0].isIntersecting) return;
              seen = true;
              v.play().catch(label);
            }, { rootMargin: '200px' }).observe(v);
          })();
        </script>
      </section>

      <section class="section">
        <h2>${esc(t.ruleH)}</h2>
        <p class="lead">${esc(t.lead)}</p>
        <figure class="board-figure">
          <img src="/img/board-rule.png" alt="${esc(t.ruleCap)}" width="720" height="720" loading="lazy" />
          <figcaption>${esc(t.ruleCap)}</figcaption>
        </figure>
        <ul class="facts">
${t.facts.map((f) => `          <li>${f}</li>`).join('\n')}
        </ul>
      </section>

      <hr class="rule" />

      <section class="section">
        <h2>${esc(t.chaptersH)}</h2>
        <p>${esc(t.chaptersLead)}</p>
        <ol class="chapters">
${t.chapters.map(([n, d], i) => `          <li class="chapter chapter--${i + 1}"><span class="chapter__num">${ROMAN[i]}</span><strong class="chapter__name">${esc(n)}</strong><span class="chapter__desc">${esc(d)}</span></li>`).join('\n')}
        </ol>
      </section>

      <hr class="rule" />

      <section class="section">
        <h2>${esc(t.opticsH)}</h2>
        <p>${esc(t.opticsP)}</p>
        <p><a href="${learnPath(lang)}">${esc(t.opticsMore)}</a></p>
      </section>

      <section class="section">
        <h2>${esc(t.a11yH)}</h2>
        <p>${esc(t.a11yP)}</p>
        <ul class="shape-legend">
${t.glyphs.map(([color, shape], i) => `          <li>${GLYPH_SVG[i]}${esc(color)} = ${esc(shape)}</li>`).join('\n')}
        </ul>
        <figure class="board-figure">
          <img src="/img/board-mixing.png" alt="${esc(t.mixCap)}" width="720" height="720" loading="lazy" />
          <figcaption>${esc(t.mixCap)}</figcaption>
        </figure>
        <ul class="facts">
${t.a11yMore.map((f) => `          <li>${esc(f)}</li>`).join('\n')}
        </ul>
      </section>

      <section class="section">
        <h2>${esc(t.langsH)}</h2>
        <p>${esc(t.langsP)}</p>
      </section>

      <hr class="rule" />

      <section class="section">
        <h2>${esc(t.faqH)}</h2>
        <!-- 접어 둔다. 첫 문답만 열어 무엇이 접혀 있는지 보이게 한다. 답은 DOM에 그대로 있다. -->
        <div>${t.faq.map(([q, a], i) => disclosure(q, faqHtml(lang, a), i === 0)).join('')}</div>
      </section>

      <section class="closer">
        <p class="closer__line">${esc(t.tagline)}</p>
        ${storeLinks(lang, 'store-links--lg', 'home-end')}
        ${reviewLine(lang)}
        ${updatedLine(lang, SITE_UPDATED)}
      </section>`,
  });
}

// ── 출력 ─────────────────────────────────────────────────────────

/** 생성한 페이지: { path, html, updated, sitemap(어느 묶음, 없으면 넣지 않음) } */
const PAGES = [
  ...LANGS.map((l) => ({ path: homeOf(l), html: homePage(l), updated: SITE_UPDATED, sitemap: 'core' })),
  ...ARTICLES.flatMap((a) => a.langs.map((l) => ({ path: articlePathOf(a, l), html: articlePage(a, l), updated: a.updated, sitemap: 'core' }))),
  ...aboutPages().map((p) => ({ ...p, sitemap: 'core' })),
  ...docPages().map((p) => ({ ...p, sitemap: 'core' })),
  ...learnPages().map((p) => ({ ...p, sitemap: 'learn' })),
  ...worksheetPages(HERE).map((p) => ({ ...p, sitemap: p.noindex ? undefined : 'worksheets' })),
  ...dailyPages(HERE).map((p) => ({ ...p, sitemap: p.noindex ? undefined : 'daily' })),
  ...playPages(HERE),
  { path: '/404.html', html: notFoundPage() },
  { path: '/design/', html: designPage() },
];

const fileOf = (path) => resolve(HERE, path.slice(1), path.endsWith('/') ? 'index.html' : '');
for (const { path, html } of PAGES) {
  const f = fileOf(path);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html, 'utf8');
}

/*
  CSS. 손으로 쓰는 것은 css/의 층별 파일이고, 브라우저가 받는 것은 묶은 두 장이다
  (/site.css 모든 페이지, /sheet.css 학습지만). @import는 요청을 직렬로 늘려 첫 화면을 늦춘다.
*/
const css = (names) => names.map((n) => readFileSync(resolve(HERE, 'css', `${n}.css`), 'utf8')).join('\n');
writeFileSync(resolve(HERE, 'site.css'), css(['tokens', 'base', 'layout', 'components']), 'utf8');
writeFileSync(resolve(HERE, 'sheet.css'), css(['sheet']), 'utf8');

/*
  robots.txt: **전부 허용한다.** 2026년의 일반적 조언은 학습 크롤러를 막으라는 것인데, 그건
  지킬 콘텐츠 자산이 있는 퍼블리셔의 논리다. 이 사이트는 빛을 배우는 곳이고 앱을 알리는
  곳이라 학습 데이터에 들어가는 것조차 이득이다. 명시하면 의도가 기록된다.

  **단 하나 뺀다: 정답지 PDF.** 정답지 HTML 페이지는 noindex이고 어느 sitemap에도 없는데, PDF는
  GitHub Pages가 응답 헤더(X-Robots-Tag)를 못 붙여 같은 약속을 지킬 길이 없었다. 그래서
  크롤링 자체를 막는다. 가장 긴 규칙이 이기므로(Google·Bing) 위의 `Allow: /`보다 우선한다.
  학습지 PDF(`prism-<slug>-<언어>.pdf`)는 `-answers-`가 없어 그대로 열려 있다.
*/
writeFileSync(
  resolve(HERE, 'robots.txt'),
  `# PRISM. 전부 허용한다. 이유는 build.mjs의 주석에 있다.
User-agent: *
Allow: /
Disallow: /worksheets/*-answers-*.pdf$

Sitemap: ${ORIGIN}/sitemap.xml
`,
  'utf8',
);

/* `/play/`(언어별 체험판)는 이제 play-page.mjs가 만든다. 방문 분석 스크립트도 page()가 넣는다. */

/*
  sitemap. `/sitemap.xml`은 이미 Search Console·Bing에 제출된 이름이라 그대로 두고 index로
  바꾼다. 아래에 묶음별 파일. hreflang은 HTML <link>에만 둔다(Google: sitemap과 같은 효과,
  두 곳에 두면 두 곳을 맞춰야 한다). lastmod는 페이지마다 자기 수정일이다.

  `/play/`(언어별)는 play-page.mjs가 만들어 PAGES의 core 묶음에 들어간다. 예전에는 복사한 폴더라
  손으로 넣었고, 13일 동안 빠져 있던 적이 있다.
*/
const SITEMAPS = {
  core: [...PAGES.filter((p) => p.sitemap === 'core').map((p) => [p.path, p.updated]), ],
  learn: PAGES.filter((p) => p.sitemap === 'learn').map((p) => [p.path, p.updated]),
  worksheets: PAGES.filter((p) => p.sitemap === 'worksheets').map((p) => [p.path, p.updated]),
  daily: PAGES.filter((p) => p.sitemap === 'daily').map((p) => [p.path, p.updated]),
};
for (const [name, urls] of Object.entries(SITEMAPS)) {
  writeFileSync(
    resolve(HERE, `sitemap-${name}.xml`),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, d]) => `  <url><loc>${ORIGIN}${p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`,
    'utf8',
  );
}
writeFileSync(
  resolve(HERE, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(SITEMAPS).map(([name, urls]) => `  <sitemap><loc>${ORIGIN}/sitemap-${name}.xml</loc><lastmod>${urls.map(([, d]) => d).sort().at(-1)}</lastmod></sitemap>`).join('\n')}
</sitemapindex>
`,
  'utf8',
);

/*
  llms.txt: 접근 제어가 아니라 **길 안내**다. 표준으로 확정되지 않았지만 파일 하나에 몇
  줄이라 비용이 거의 없다. 학습지 목록은 길어서(파일의 대부분) 「Optional」 아래에 둔다.
  짧게 읽는 도구가 사실·배우기·앱 소개를 먼저 읽게 하려는 것이다(2026-12-07).
*/
writeFileSync(
  resolve(HERE, 'llms.txt'),
  `# PRISM

> 빛을 배우는 곳과, 탭 한 번으로 빛을 접어 결정을 밝히는 iOS·Android 퍼즐 게임. 게임은 300판,
> 모든 판의 정답은 하나뿐. 300판이 iOS·Android 모두 무료로 처음부터 열려 있고, 구독·회원가입이 없다. 광고는 힌트가 0일 때
> 사용자가 직접 누르는 보상형 영상 광고뿐이다(힌트 3개로 시작, 4시간마다 1개 충전, 최대 3개). 유료이던 때 구입한 사람은 힌트 무제한·광고 없음.
> A place to learn about light, and a tap-to-rotate light puzzle game for iOS and Android.
> 300 boards, each with exactly one solution, all free on iOS and Android, no subscription, no sign-up. The only ad is an optional rewarded
> video the player taps when out of hints (3 hints to start, +1 every 4 hours, max 3). People who bought the game when it was paid keep unlimited hints and no ads.

## 사실 / Facts

- 개발사 / Publisher: A Driven Inc. (에이드리븐, https://adriven.co/). 이름이 같은 다른 「Prism」 퍼즐 앱과 다른 앱이다 / not the same as other puzzle apps named Prism (Prism Riddle, Prism - Daily Light Puzzle, Prism Out, Prismlight). Store names: 「PRISM: 빛의 퍼즐」, 「PRISM: Light Puzzle」
- 규모 / Scale: PRISM(에이드리븐)은 300판, 7챕터. Reddit의 「Prism - Daily Light Puzzle」·Prism Riddle과 다른 게임 / PRISM by A Driven has 300 levels in 7 chapters, a different game from Prism - Daily Light Puzzle (Reddit) and Prism Riddle
- 플랫폼 / Platform: iOS 16.0+ (iPhone, iPad), Android 7.0+
- 버전 / Version: iOS ${VERSION}, Android ${ANDROID_VERSION}. 첫 출시 / First released: 2026-08-27. 이 파일 갱신 / Updated: ${SITE_UPDATED}
- 스토어 / Stores: [App Store](${APPSTORE}), [Google Play](${PLAYSTORE})
- 가격 / Price: iOS·Android 모두 무료, 300판 전부 열림. 힌트 3개 시작·4시간마다 +1(최대 3), 0일 때 선택형 보상 광고 / free on iOS and Android, all 300 levels open; hints start at 3, +1 per 4 hours (max 3), optional rewarded ad only when out
- 용량 / Size: 5MB 미만. 이미지 파일이 없고 전부 코드로 그린다 / under 5MB, no image files, everything drawn in code
- 언어 / Languages: 한국어, English, 日本語, 简体中文
- 접근성 / Accessibility: 색을 보지 못해도 전부 플레이 가능(결정마다 도형 표시), 글자 크기 3단계, 「동작 줄이기」 지원 / fully playable without color vision

## 배우기 / Learn

${LEARN.flatMap((c) => c.langs.map((l) => `- [${c.text[l].title}](${ORIGIN}${learnPath(l, c.slug)}): ${c.text[l].definition}`)).join('\n')}

## 앱 소개 / The app

${LANGS.map((l) => `- [${LANG_NAME[l]}](${ORIGIN}${homeOf(l)}): ${L[l].desc}`).join('\n')}

## 글 / Writing

${articleLlmsSection()}

## Optional

- [오늘의 빛 퍼즐 / Daily light puzzle](${ORIGIN}/daily/): 매일 새 세 판, 다음 날 정답 / three new boards a day, answers the next day
- [체험판 / Playable demo](${ORIGIN}/play/): 1챕터 14판을 설치 없이 브라우저에서 / chapter 1, 14 levels, playable in the browser (English: ${ORIGIN}/en/play/)
- [에이드리븐 / About A Driven](${ORIGIN}${aboutPath('ko')})
- [개인정보 처리방침 / Privacy](${ORIGIN}/privacy.html), [지원 / Support](${ORIGIN}/support.html)

### 학습지 / Printable worksheets

${WORKSHEETS.flatMap((s) => wsLangsOf(s).map((l) => `- [${s.text[l].pageTitle}](${ORIGIN}${wsPathOf(l, s.slug)}): ${s.text[l].desc}`)).join('\n')}
`,
  'utf8',
);

console.log(`생성 완료: 페이지 ${PAGES.length}장`);
for (const name of Object.keys(SITEMAPS)) console.log(`  sitemap-${name}.xml ${SITEMAPS[name].length}개`);

// ── 검사 ─────────────────────────────────────────────────────────

/*
  색 코드는 css/tokens.css에만 있어야 한다. 컴포넌트가 색을 직접 쓰기 시작하면 「색은 빛에만」과
  1.7 다크 모드(의미 토큰만 갈아 끼우기)가 같이 무너진다.
*/
for (const f of readdirSync(resolve(HERE, 'css'))) {
  if (f === 'tokens.css') continue;
  const text = readFileSync(resolve(HERE, 'css', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const hex = text.match(/#[0-9a-fA-F]{3,8}\b/g);
  if (hex) {
    console.error(`\ncss/${f}에 색 코드가 있다: ${[...new Set(hex)].join(' ')}. css/tokens.css의 토큰을 써라.`);
    process.exitCode = 1;
  }
}

/*
  한글 글꼴은 이 사이트에 나오는 글자만 잘라 넣었다(fonts/, prism 저장소의
  `npm run fonts -- --site ../prism-site`). 문구를 고쳐 새 글자가 생겼는데 글꼴을 다시
  만들지 않으면 그 글자만 시스템 글꼴로 섞여 나온다. 깨지지 않아서 눈으로는 잘 안 보인다.
*/
{
  const cov = JSON.parse(readFileSync(resolve(HERE, 'fonts/coverage.json'), 'utf8')).hangul;
  const missing = new Set();
  for (const { html } of PAGES) {
    for (const ch of html.replace(/<!--[\s\S]*?-->/g, '')) if (/[가-힣]/.test(ch) && !cov.includes(ch)) missing.add(ch);
  }
  if (missing.size > 0) {
    console.error(
      `\n글꼴에 없는 한글 ${missing.size}자: ${[...missing].join('')}\n` +
        `prism 저장소에서 npm run fonts -- --site ../prism-site 를 돌려라.`,
    );
    process.exitCode = 1;
  }
}
