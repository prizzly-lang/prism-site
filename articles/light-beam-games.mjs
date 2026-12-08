/**
 * 「Lazors 같은 게임」 안내 글.
 *
 * 왜 이 글인가: 2026-11-24 AI 답변 기록(prism 저장소 docs/ai-answers/2026-11-24.md)에서 「Lazors 같은 게임」,
 * 「God of Light 비슷한 게임」 같은 경쟁 질문 8개에 PRISM이 한 번도 나오지 않았다. 그 답의 출처는
 * thinkygames 목록, lumear.app의 「games like Lazors」 안내, alternativeto 같은 **비교·목록 글**이었다.
 * 답변 엔진이 인용하는 모양의 글을 우리 사이트에도 둔다. 질문이 네 언어에 다 있어서 네 언어로 쓴다.
 *
 * 지킬 것: 다른 게임에 대한 사실은 각 게임의 스토어·공식 페이지에서 확인한 것만 적는다. 가격처럼 자주
 * 바뀌는 것은 적지 않는다. PRISM이 우리 게임이라는 것을 글 첫머리에 밝힌다. PRISM 가격도 적지 않는다
 * (1.6 출시 전후로 바뀐다).
 *
 * 확인한 곳(2026-11-24): Lazors App Store id386458926, Play net.pyrosphere.lazors, Steam 341290 /
 * God of Light App Store id735128536, Nintendo·Xbox의 Remastered 페이지 / Chromatron: Silver Spaceship
 * Software, 무료 공개(2007) / Laser Puzzle: Mirror & Light, Play net.bohush.lasers.logic.puzzle /
 * Prism Out, Play com.vibeinc.prismout / Prism Riddle, prismriddle.com / Lumear, lumear.app.
 * 다음 점검 때 각 게임이 아직 있는지 본다.
 *
 * 2026-12-03: 스페인어·프랑스어를 더했다. 한국어판 구조를 따랐고, 게임 이름은 화면에 뜨는 영어 이름(PRISM: Light Puzzle)으로 적었다. 그림은 없다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. es·fr과 같이 다른 게임의 이름·사실은 그대로, PRISM은 영어 이름으로.
 * ItemList는 lang별 제목과 /<lang>/ 주소를 자동으로 쓰므로 langs만 늘렸다.
 */

const SLUG = 'light-beam-games';
const DATE = '2026-11-24';
/*
  2026-12-07: PRISM 항목을 다른 게임과 같은 모양으로 바꿨다(제목에서 「우리 게임」을 빼고, 첫 문단에 만든 곳·기기·스토어 링크).
  3차 손 측정(prism 저장소 docs/SITE-TODO.md 7절)에서 Google AI 개요가 이 글을 출처로 인용하면서도 PRISM은 앱 목록에서
  뺐다. 글이 우리 것이라는 밝힘은 첫머리 lead와 첫 문단에 그대로 둔다. 같은 날 표의 여덟 게임을 ItemList로도 낸다.
*/
const UPDATED = '2026-12-07';

import { ORIGIN, APPSTORE, PLAYSTORE, APP_ID } from '../site.mjs';

const LAZORS = 'https://apps.apple.com/app/lazors/id386458926';
const GOL = 'https://apps.apple.com/app/god-of-light/id735128536';

/** 표와 같은 순서. [이름, 주소]. PRISM은 앱 @id로 묶는다. */
const GAMES = [
  ['Lazors', LAZORS],
  ['God of Light', GOL],
  ['Chromatron', null],
  ['Laser Puzzle: Mirror & Light', 'https://play.google.com/store/apps/details?id=net.bohush.lasers.logic.puzzle'],
  ['Prism Out', 'https://play.google.com/store/apps/details?id=com.vibeinc.prismout'],
  ['Prism Riddle', 'https://prismriddle.com/'],
  ['Lumear', 'https://lumear.app/'],
  ['PRISM: Light Puzzle', 'PRISM'],
];

const TEXT = {
  ko: {
    title: 'Lazors·God of Light 같은 게임: 빛을 반사시키는 퍼즐 게임 8가지',
    navTitle: 'Lazors 같은 빛 퍼즐 게임',
    desc: 'Lazors, God of Light처럼 거울과 프리즘으로 빛을 보내는 퍼즐 게임을 모았습니다. 기기, 규칙, 어떤 사람에게 맞는지를 표로 비교합니다. 이 글은 PRISM을 만든 에이드리븐이 썼습니다.',
    lead: '레이저나 빛을 거울에 튕겨 목표에 닿게 하는 퍼즐을 좋아한다면 고를 게임이 꽤 많습니다. 아래는 휴대폰과 PC에서 할 수 있는 것들입니다. <strong>이 글은 빛 퍼즐 게임 PRISM을 만든 에이드리븐(A Driven)이 썼습니다.</strong> 우리 게임도 목록에 있지만, 다른 게임이 더 맞는 경우도 그대로 적었습니다.',
    dateLabel: '2026년 11월 24일',
    body: [
      ['h2', '한눈에 보기'],
      [
        'table',
        [
          ['게임', '만든 곳', '기기', '이런 사람에게'],
          ['Lazors', 'Pyrosphere', 'iPhone·iPad, Android, PC(Steam)', '블록을 옮겨 레이저를 모든 목표에 닿게 하는 원조 격 퍼즐'],
          ['God of Light', 'Playmous', 'iPhone·iPad, Android, Switch·Xbox(리마스터)', '이야기와 분위기가 있는 빛 퍼즐'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', '색 있는 빛을 같은 색 목표에 보내는 고전 PC 퍼즐'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', '판 수가 아주 많은 거울 회전 퍼즐'],
          ['Prism Out', 'Vibe Inc.', 'Android', '흰 빛을 갈라 색별로 목표를 맞히는 퍼즐'],
          ['Prism Riddle', 'prismriddle.com', '웹 브라우저', '렌즈·굴절까지 다루는 브라우저 광학 퍼즐'],
          ['Lumear', 'lumear.app', '웹 브라우저', '하루 한 판, 색 필터가 있는 레이저 퍼즐'],
          ['PRISM: 빛의 퍼즐', '에이드리븐(이 글을 쓴 곳)', 'iPhone·iPad, Android', '정답이 하나뿐인 판, 실제 광학 순서로 배우는 퍼즐'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `블록을 옮겨 레이저를 튕기고, 모든 목표에 빛이 닿으면 풀립니다. 판이 100개가 넘고 하루 한 판 퍼즐도 있습니다. 「Lazors 같은 게임」을 찾는다면 이 규칙이 기준입니다. <a href="${LAZORS}">App Store</a>, Google Play, Steam에 있습니다.`],
      ['h2', 'God of Light'],
      ['p', `빛의 정령 「Shiny」를 도와 거울, 프리즘, 분할기, 필터로 빛줄기를 목표까지 보냅니다. 퍼즐보다 분위기와 진행을 좋아하는 사람에게 맞습니다. <a href="${GOL}">휴대폰판</a>과 Switch·Xbox용 리마스터가 있습니다.`],
      ['h2', 'Chromatron'],
      ['p', 'Sean Barrett가 만든 Windows용 고전입니다. 거울과 분할기를 놓아 색 있는 빛을 같은 색 목표에 보냅니다. 네 편이 2007년에 무료로 풀렸습니다. 색을 섞고 나누는 퍼즐을 좋아한다면 뿌리가 여기 있습니다.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', '거울을 탭해 돌려 레이저를 목표로 보내는 Android 퍼즐입니다. 스토어 설명에 따르면 손으로 만든 판이 300개가 넘습니다. 오래 붙잡을 판 수가 중요하다면 고를 만합니다.'],
      ['h2', 'Prism Out, Prism Riddle (이름이 비슷한 다른 게임)'],
      ['p', '「Prism」이라는 이름의 빛 퍼즐이 여럿 있습니다. Prism Out은 흰 빛을 거울·프리즘·렌즈로 갈라 색별로 목표를 맞히는 Android 게임이고, Prism Riddle은 렌즈와 굴절까지 다루는 브라우저 게임입니다. 둘 다 에이드리븐의 PRISM과는 다른 게임입니다.'],
      ['h2', 'Lumear'],
      ['p', '브라우저에서 하루 한 판씩 푸는 레이저 퍼즐입니다. 거울, 프리즘, 색 필터를 씁니다. 앱을 깔지 않고 짧게 하고 싶을 때 맞습니다.'],
      ['h2', 'PRISM: 빛의 퍼즐'],
      ['p', `에이드리븐이 만든 iPhone·iPad·Android용 빛 퍼즐입니다(이 글을 쓴 곳입니다). 조각을 탭하면 90도 돌고 빛이 바로 새 길을 찾습니다. 모든 결정에 요구된 색을 비추면 풀립니다. 300판, 7챕터이고 다른 게임과 다른 점은 아래 세 가지입니다. <a href="${APPSTORE}">App Store</a>와 <a href="${PLAYSTORE}">Google Play</a>에 있고, 1챕터 14판은 <a href="/play/">브라우저에서</a> 바로 해 볼 수 있습니다.`],
      [
        'ul',
        [
          '<strong>판마다 정답이 하나뿐입니다.</strong> 300판 모두 전수 탐색으로 증명했고, 표시되는 최소 탭 수도 실제 최솟값입니다(<a href="/proven-unique/">만든 방법</a>).',
          '<strong>챕터가 실제 광학 순서를 따릅니다.</strong> 반사, 반투명 거울, 분산, 색의 합성, 필터, 분광, 편광. 챕터마다 원리 카드가 있어 수업에도 씁니다(<a href="/optics/">교사용 안내</a>).',
          '<strong>색을 못 봐도 끝까지 할 수 있습니다.</strong> 결정마다 색이 도형(빨강 삼각형, 초록 사각형, 파랑 원)으로도 표시됩니다. 광고가 없고 인터넷 없이 됩니다.',
        ],
      ],
      ['p', '<a href="/">PRISM 소개와 스토어 링크</a>'],
      ['h2', '어떻게 고를까'],
      [
        'ul',
        [
          'Lazors의 규칙 그대로 더 하고 싶다: Laser Puzzle: Mirror & Light, Lumear',
          '분위기와 이야기: God of Light',
          '색을 나누고 섞는 퍼즐: Chromatron, Prism Out, PRISM',
          '아이와 함께, 또는 빛의 원리를 배우면서: PRISM',
          '색약이 있어도 할 수 있는 것: PRISM(색을 도형으로도 표시)',
        ],
      ],
    ],
  },

  en: {
    title: 'Games like Lazors and God of Light: 8 light-beam puzzle games',
    navTitle: 'Games like Lazors',
    desc: 'Puzzle games where you bounce light or lasers off mirrors and prisms, like Lazors and God of Light, compared by platform, rules and who each one suits. Written by A Driven, the maker of PRISM.',
    lead: 'If you like bouncing a laser off mirrors until it hits every target, there is more to play than you might think. Here are the ones on phones and PCs. <strong>This page is written by A Driven, the company that makes the light puzzle game PRISM.</strong> Our game is on the list, and we say plainly where another game is the better fit.',
    dateLabel: 'November 24, 2026',
    body: [
      ['h2', 'At a glance'],
      [
        'table',
        [
          ['Game', 'Made by', 'Platforms', 'Best for'],
          ['Lazors', 'Pyrosphere', 'iPhone, iPad, Android, PC (Steam)', 'The classic: move blocks so the laser hits every target'],
          ['God of Light', 'Playmous', 'iPhone, iPad, Android, Switch and Xbox (Remastered)', 'Light puzzles with a story and atmosphere'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', 'Classic PC puzzles sending colored beams to matching targets'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'A very large number of mirror-rotation levels'],
          ['Prism Out', 'Vibe Inc.', 'Android', 'Splitting white light and hitting targets by color'],
          ['Prism Riddle', 'prismriddle.com', 'Web browser', 'Browser optics puzzles that include lenses and refraction'],
          ['Lumear', 'lumear.app', 'Web browser', 'One daily laser puzzle with color filters'],
          ['PRISM: Light Puzzle', 'A Driven (author of this page)', 'iPhone, iPad, Android', 'One proven solution per board, chapters that follow real optics'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `Move blocks to bounce a laser, and the level is solved when the beam reaches every target. Over a hundred levels plus a daily puzzle. If you are searching for "games like Lazors", these are the rules you mean. On the <a href="${LAZORS}">App Store</a>, Google Play and Steam.`],
      ['h2', 'God of Light'],
      ['p', `Help a light creature called Shiny send beams to their goal with mirrors, prisms, splitters and filters. A good pick if you care about mood and progression as much as the puzzles. On <a href="${GOL}">phones</a>, with a Remastered edition for Switch and Xbox.`],
      ['h2', 'Chromatron'],
      ['p', 'A Windows classic by Sean Barrett. Place mirrors and splitters to send colored beams into targets of the same color. All four games were released free in 2007. If you like puzzles that split and mix color, this is where the idea comes from.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', 'An Android game where you tap mirrors to rotate them and guide a laser to the goal. Its store listing promises more than 300 handcrafted levels. Worth it if sheer number of levels matters to you.'],
      ['h2', 'Prism Out and Prism Riddle (similar names, different games)'],
      ['p', 'Several light puzzles are called Prism. Prism Out is an Android game where you split white light with mirrors, prisms and lenses and hit targets by color. Prism Riddle is a browser game that goes as far as lenses and refraction. Neither is A Driven\'s PRISM.'],
      ['h2', 'Lumear'],
      ['p', 'A daily laser puzzle in the browser, with mirrors, prisms and color filters. Good for a short session without installing anything.'],
      ['h2', 'PRISM: Light Puzzle'],
      ['p', `A light puzzle for iPhone, iPad and Android, made by A Driven (the author of this page). Tap a piece and it turns 90 degrees, and the light finds its new path at once; light every crystal with exactly the color it asks for and the board is solved. 300 boards in seven chapters, and three things set it apart, listed below. On the <a href="${APPSTORE}">App Store</a> and <a href="${PLAYSTORE}">Google Play</a>, and the 14 boards of chapter 1 are <a href="/play/">playable in the browser</a>.`],
      [
        'ul',
        [
          '<strong>Every board has exactly one solution.</strong> All 300 are proven by exhaustive search, and the tap count shown is the true minimum (<a href="/en/proven-unique/">how we built them</a>).',
          '<strong>The chapters follow real optics.</strong> Reflection, half-silvered mirrors, dispersion, additive color, filters, spectroscopy and polarization, each opened by a card on the real physics, so teachers use it in class (<a href="/en/optics/">teacher\'s guide</a>).',
          '<strong>You can finish it without seeing color.</strong> Every crystal shows its color as a shape too (red triangle, green square, blue circle). No ads, and it works offline.',
        ],
      ],
      ['p', '<a href="/en/">About PRISM and store links</a>'],
      ['h2', 'Which one to pick'],
      [
        'ul',
        [
          'More of exactly what Lazors does: Laser Puzzle: Mirror & Light, Lumear',
          'Atmosphere and story: God of Light',
          'Splitting and mixing color: Chromatron, Prism Out, PRISM',
          'Playing with a child, or learning how light works: PRISM',
          'Colorblind friendly: PRISM (colors are also shown as shapes)',
        ],
      ],
    ],
  },

  ja: {
    title: 'Lazorsに似たゲーム：光を反射させるパズルゲーム8選',
    navTitle: 'Lazorsに似たゲーム',
    desc: 'LazorsやGod of Lightのように、鏡やプリズムで光を導くパズルゲームを集めました。対応機種、ルール、向いている人を表で比べます。PRISMを作るA Drivenが書いています。',
    lead: 'レーザーや光を鏡で反射させて目標に届けるパズルが好きなら、選べるゲームは意外と多くあります。スマホとPCで遊べるものを並べました。<strong>この記事は光のパズルゲームPRISMを作るA Driven（エイドリブン）が書いています。</strong>自社のゲームも入っていますが、ほかのゲームのほうが合う場合もそのまま書きました。',
    dateLabel: '2026年11月24日',
    body: [
      ['h2', '一覧'],
      [
        'table',
        [
          ['ゲーム', '開発', '機種', '向いている人'],
          ['Lazors', 'Pyrosphere', 'iPhone・iPad、Android、PC（Steam）', 'ブロックを動かしてレーザーを全部の目標に当てる定番'],
          ['God of Light', 'Playmous', 'iPhone・iPad、Android、Switch・Xbox（リマスター）', '物語と雰囲気のある光のパズル'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', '色のついた光を同じ色の目標へ送るPCの古典'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'とにかく面数の多い鏡回転パズル'],
          ['Prism Out', 'Vibe Inc.', 'Android', '白い光を分けて色ごとに目標を当てる'],
          ['Prism Riddle', 'prismriddle.com', 'ウェブブラウザ', 'レンズや屈折まで扱うブラウザの光学パズル'],
          ['Lumear', 'lumear.app', 'ウェブブラウザ', '毎日1問、色フィルター付きのレーザーパズル'],
          ['PRISM：光のパズル', 'A Driven（この記事の筆者）', 'iPhone・iPad、Android', '答えがひとつだけの盤面、本物の光学の順に学べる'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `ブロックを動かしてレーザーを反射させ、すべての目標に光が届けばクリア。100面以上に加えて毎日のパズルもあります。「Lazorsに似たゲーム」の基準はこのルールです。<a href="${LAZORS}">App Store</a>、Google Play、Steamにあります。`],
      ['h2', 'God of Light'],
      ['p', `光の精「Shiny」を助け、鏡、プリズム、スプリッター、フィルターで光を目標まで導きます。パズルだけでなく雰囲気や進行も楽しみたい人に。<a href="${GOL}">スマホ版</a>と、Switch・Xbox向けのリマスター版があります。`],
      ['h2', 'Chromatron'],
      ['p', 'Sean BarrettによるWindowsの古典です。鏡やスプリッターを置いて、色のついた光を同じ色の目標へ送ります。4作すべてが2007年に無料公開されました。色を分けて混ぜるパズルの源流です。'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', '鏡をタップして回し、レーザーをゴールへ導くAndroidのパズルです。ストアの説明では手作りの面が300以上。長く遊べる面数を重視するなら。'],
      ['h2', 'Prism OutとPrism Riddle（名前が似た別のゲーム）'],
      ['p', '「Prism」という名前の光のパズルはいくつもあります。Prism Outは白い光を鏡・プリズム・レンズで分けて色ごとに目標を当てるAndroidのゲーム、Prism Riddleはレンズや屈折まで扱うブラウザゲームです。どちらもA DrivenのPRISMとは別のゲームです。'],
      ['h2', 'Lumear'],
      ['p', 'ブラウザで毎日1問解くレーザーパズルです。鏡、プリズム、色フィルターを使います。アプリを入れずに短く遊びたいときに。'],
      ['h2', 'PRISM：光のパズル'],
      ['p', `A Driven（この記事を書いた会社）が作った、iPhone・iPad・Android向けの光のパズルです。ピースをタップすると90度回り、光がすぐに新しい道を探します。すべての結晶に求められた色を当てればクリア。全300面・7章で、ほかのゲームとの違いは下の三つです。<a href="${APPSTORE}">App Store</a>と<a href="${PLAYSTORE}">Google Play</a>にあり、第1章の14面は<a href="/play/">ブラウザで</a>すぐ試せます。`],
      [
        'ul',
        [
          '<strong>どの盤面も答えはひとつだけ。</strong>300面すべてを全探索で証明し、表示される最少タップ数も本当の最小値です。',
          '<strong>章が本物の光学の順に並んでいます。</strong>反射、ハーフミラー、分散、加法混色、フィルター、分光、偏光。章ごとに原理のカードがあり、授業にも使えます（<a href="/ja/optics/">先生向けの案内</a>）。',
          '<strong>色が見えなくても最後まで遊べます。</strong>結晶の色は図形（赤は三角、緑は四角、青は丸）でも示されます。広告はなく、オフラインで遊べます。',
        ],
      ],
      ['p', '<a href="/ja/">PRISMの紹介とストアへのリンク</a>'],
      ['h2', '選び方'],
      [
        'ul',
        [
          'Lazorsと同じルールをもっと：Laser Puzzle: Mirror & Light、Lumear',
          '雰囲気と物語：God of Light',
          '色を分けて混ぜるパズル：Chromatron、Prism Out、PRISM',
          '子どもと一緒に、または光の仕組みを学びながら：PRISM',
          '色覚に関係なく遊べるもの：PRISM（色を図形でも表示）',
        ],
      ],
    ],
  },

  'zh-Hans': {
    title: '类似 Lazors 的游戏：8 款光线反射解谜游戏',
    navTitle: '类似 Lazors 的游戏',
    desc: '像 Lazors、God of Light 那样用镜子和棱镜引导光线的解谜游戏合集，按平台、规则和适合人群对比。本文由 PRISM 的开发商 A Driven 撰写。',
    lead: '如果你喜欢把激光或光线用镜子反射到目标上，可选的游戏其实不少。下面列出手机和电脑上能玩的几款。<strong>本文由光线解谜游戏 PRISM 的开发商 A Driven（에이드리븐）撰写。</strong>列表里有我们自己的游戏，但其他游戏更合适的情况也照实写出。',
    dateLabel: '2026年11月24日',
    body: [
      ['h2', '一览'],
      [
        'table',
        [
          ['游戏', '开发者', '平台', '适合'],
          ['Lazors', 'Pyrosphere', 'iPhone、iPad、Android、PC（Steam）', '移动方块让激光照到所有目标的经典之作'],
          ['God of Light', 'Playmous', 'iPhone、iPad、Android、Switch 和 Xbox（重制版）', '有故事和氛围的光线解谜'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', '把彩色光送到同色目标的经典 PC 解谜'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', '关卡数量非常多的旋转镜子解谜'],
          ['Prism Out', 'Vibe Inc.', 'Android', '分开白光、按颜色命中目标'],
          ['Prism Riddle', 'prismriddle.com', '网页浏览器', '涉及透镜和折射的浏览器光学解谜'],
          ['Lumear', 'lumear.app', '网页浏览器', '每天一题、带颜色滤镜的激光解谜'],
          ['PRISM：光线解谜', 'A Driven（本文作者）', 'iPhone、iPad、Android', '每关唯一解，章节按真实光学顺序编排'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `移动方块反射激光，光线照到所有目标即过关。一百多个关卡，另有每日谜题。搜索“类似 Lazors 的游戏”时，指的就是这套规则。可在 <a href="${LAZORS}">App Store</a>、Google Play 和 Steam 获取。`],
      ['h2', 'God of Light'],
      ['p', `帮助光之精灵 Shiny，用镜子、棱镜、分光器和滤镜把光线送到终点。适合除了解谜也在意氛围和流程的玩家。有<a href="${GOL}">手机版</a>以及 Switch、Xbox 重制版。`],
      ['h2', 'Chromatron'],
      ['p', 'Sean Barrett 制作的 Windows 经典游戏。放置镜子和分光器，把彩色光送进同色目标。四部作品已于 2007 年免费公开。喜欢分色、混色解谜的人，可以从这里追溯源头。'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', '点击镜子使其旋转、把激光引向终点的 Android 解谜游戏。商店介绍称有 300 多个手工关卡。看重关卡数量的话值得一试。'],
      ['h2', 'Prism Out 和 Prism Riddle（名字相近的其他游戏）'],
      ['p', '名叫 Prism 的光线解谜有好几款。Prism Out 是用镜子、棱镜、透镜分开白光并按颜色命中目标的 Android 游戏；Prism Riddle 是涉及透镜和折射的浏览器游戏。两者都不是 A Driven 的 PRISM。'],
      ['h2', 'Lumear'],
      ['p', '在浏览器里每天解一题的激光解谜，使用镜子、棱镜和颜色滤镜。适合不想安装应用、只想玩一会儿的时候。'],
      ['h2', 'PRISM：光线解谜'],
      ['p', `由 A Driven（本文作者）开发的 iPhone、iPad 和 Android 光线解谜游戏。点击零件会旋转 90 度，光线立即寻找新的路径；让每个结晶都照到要求的颜色即过关。共 300 关、7 章，与其他游戏的不同有下面三点。可在 <a href="${APPSTORE}">App Store</a> 和 <a href="${PLAYSTORE}">Google Play</a> 获取，第 1 章的 14 关可以<a href="/play/">在浏览器中</a>直接试玩。`],
      [
        'ul',
        [
          '<strong>每关只有一个答案。</strong>300 关全部经穷举搜索证明，显示的最少点击数也是真正的最小值。',
          '<strong>章节按真实光学顺序编排。</strong>反射、半透镜、色散、加色混合、滤色、分光、偏振，每章开头有原理卡片，也可用于课堂（<a href="/zh-Hans/optics/">教师指南</a>）。',
          '<strong>看不清颜色也能玩到最后。</strong>每个结晶的颜色同时用形状表示（红色三角、绿色方块、蓝色圆形）。没有广告，可离线游玩。',
        ],
      ],
      ['p', '<a href="/zh-Hans/">PRISM 介绍与商店链接</a>'],
      ['h2', '怎么选'],
      [
        'ul',
        [
          '想玩更多和 Lazors 一样的规则：Laser Puzzle: Mirror & Light、Lumear',
          '氛围与故事：God of Light',
          '分色、混色解谜：Chromatron、Prism Out、PRISM',
          '和孩子一起玩，或边玩边学光的原理：PRISM',
          '色弱也能玩：PRISM（颜色也用形状表示）',
        ],
      ],
    ],
  },

  es: {
    title: 'Juegos como Lazors y God of Light: 8 juegos de puzles en los que reflejas la luz',
    navTitle: 'Juegos de luz como Lazors',
    desc: 'Una selección de juegos de puzles en los que guías la luz con espejos y prismas, como Lazors y God of Light. Comparamos en una tabla las plataformas, las reglas y a quién le va mejor cada uno. Este artículo lo ha escrito A Driven, el estudio que crea PRISM.',
    lead: 'Si te gustan los puzles en los que haces rebotar un láser o un rayo de luz en espejos hasta que llega a su objetivo, tienes bastantes juegos donde elegir. Aquí están los que se pueden jugar en el móvil y en el ordenador. <strong>Este artículo lo ha escrito A Driven, el estudio que crea el juego de puzles de luz PRISM.</strong> Nuestro juego también está en la lista, pero hemos dicho con claridad cuándo otro juego encaja mejor.',
    dateLabel: '24 de noviembre de 2026',
    body: [
      ['h2', 'De un vistazo'],
      [
        'table',
        [
          ['Juego', 'Creado por', 'Plataformas', 'Ideal para'],
          ['Lazors', 'Pyrosphere', 'iPhone, iPad, Android, PC (Steam)', 'El clásico: mover bloques para que el láser llegue a todos los objetivos'],
          ['God of Light', 'Playmous', 'iPhone, iPad, Android, Switch y Xbox (Remastered)', 'Puzles de luz con historia y ambientación'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', 'Puzles clásicos de PC que envían rayos de colores a objetivos del mismo color'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'Puzles de girar espejos con muchísimos niveles'],
          ['Prism Out', 'Vibe Inc.', 'Android', 'Separar la luz blanca y acertar los objetivos por colores'],
          ['Prism Riddle', 'prismriddle.com', 'Navegador web', 'Puzles de óptica en el navegador que incluyen lentes y refracción'],
          ['Lumear', 'lumear.app', 'Navegador web', 'Un puzle de láser al día, con filtros de color'],
          ['PRISM: Light Puzzle', 'A Driven (autor de este artículo)', 'iPhone, iPad, Android', 'Tableros con una sola solución y capítulos que siguen el orden real de la óptica'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `Mueves bloques para hacer rebotar un láser, y el nivel se resuelve cuando la luz llega a todos los objetivos. Tiene más de cien niveles y además un puzle diario. Si buscas «juegos como Lazors», estas son las reglas de referencia. Está en la <a href="${LAZORS}">App Store</a>, Google Play y Steam.`],
      ['h2', 'God of Light'],
      ['p', `Ayudas a un espíritu de luz llamado «Shiny» a llevar los rayos hasta su meta con espejos, prismas, divisores y filtros. Te irá bien si, además de los puzles, te importan el ambiente y la progresión. Hay <a href="${GOL}">versión para móvil</a> y una edición Remastered para Switch y Xbox.`],
      ['h2', 'Chromatron'],
      ['p', 'Un clásico de Windows creado por Sean Barrett. Colocas espejos y divisores para enviar rayos de colores a objetivos del mismo color. Los cuatro juegos se publicaron gratis en 2007. Si te gustan los puzles de separar y mezclar colores, la idea viene de aquí.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', 'Un puzle para Android en el que tocas los espejos para girarlos y guiar un láser hasta la meta. Según la descripción de la tienda, tiene más de 300 niveles hechos a mano. Merece la pena si lo que más te importa es tener muchos niveles.'],
      ['h2', 'Prism Out y Prism Riddle (nombres parecidos, juegos distintos)'],
      ['p', 'Hay varios puzles de luz que se llaman «Prism». Prism Out es un juego para Android en el que separas la luz blanca con espejos, prismas y lentes para acertar los objetivos por colores, y Prism Riddle es un juego de navegador que llega a tratar lentes y refracción. Ninguno de los dos es el PRISM de A Driven.'],
      ['h2', 'Lumear'],
      ['p', 'Un puzle de láser en el navegador, uno al día. Usa espejos, prismas y filtros de color. Va bien para una partida corta sin instalar nada.'],
      ['h2', 'PRISM: Light Puzzle'],
      ['p', `Un puzle de luz para iPhone, iPad y Android hecho por A Driven (la empresa que escribe esta página). Al tocar una pieza, gira 90 grados y la luz encuentra enseguida su nuevo camino; el tablero se resuelve cuando cada cristal recibe exactamente el color que pide. Son 300 tableros en siete capítulos, y se diferencia de los demás en las tres cosas de abajo. Está en la <a href="${APPSTORE}">App Store</a> y en <a href="${PLAYSTORE}">Google Play</a>, y los 14 tableros del capítulo 1 se pueden <a href="/play/">probar en el navegador</a> (en inglés).`],
      [
        'ul',
        [
          '<strong>Cada tablero tiene una sola solución.</strong> Los 300 están demostrados por búsqueda exhaustiva, y el número mínimo de toques que se muestra es el mínimo real (<a href="/es/proven-unique/">cómo los hicimos</a>).',
          '<strong>Los capítulos siguen el orden real de la óptica.</strong> Reflexión, espejos semitransparentes, dispersión, mezcla de colores, filtros, espectroscopia y polarización. Cada capítulo tiene una tarjeta con el principio físico, así que también se usa en clase (<a href="/es/optics/">guía para docentes</a>).',
          '<strong>Puedes terminarlo aunque no distingas los colores.</strong> En cada cristal, el color también se indica con una forma (rojo, triángulo; verde, cuadrado; azul, círculo). No tiene anuncios y se juega sin internet.',
        ],
      ],
      ['p', '<a href="/es/">Presentación de PRISM y enlaces a las tiendas</a>'],
      ['h2', 'Cómo elegir'],
      [
        'ul',
        [
          'Quieres más de lo mismo que Lazors: Laser Puzzle: Mirror & Light, Lumear',
          'Ambientación e historia: God of Light',
          'Puzles de separar y mezclar colores: Chromatron, Prism Out, PRISM',
          'Para jugar con un niño o aprender cómo funciona la luz: PRISM',
          'Si tienes daltonismo: PRISM (los colores también se muestran con formas)',
        ],
      ],
    ],
  },

  fr: {
    title: 'Jeux comme Lazors et God of Light : 8 jeux de réflexion où l’on fait rebondir la lumière',
    navTitle: 'Jeux de lumière comme Lazors',
    desc: 'Une sélection de jeux de réflexion où l’on guide la lumière avec des miroirs et des prismes, comme Lazors et God of Light. Un tableau compare les plateformes, les règles et le public de chacun. Cet article est écrit par A Driven, le studio qui crée PRISM.',
    lead: 'Si vous aimez les casse-têtes où l’on fait rebondir un laser ou un rayon de lumière sur des miroirs jusqu’à sa cible, le choix est plus large qu’on ne le croit. Voici ceux auxquels on peut jouer sur téléphone et sur ordinateur. <strong>Cet article est écrit par A Driven, le studio qui crée le jeu de réflexion lumineux PRISM.</strong> Notre jeu figure dans la liste, mais nous indiquons franchement quand un autre jeu vous conviendra mieux.',
    dateLabel: '24 novembre 2026',
    body: [
      ['h2', 'En un coup d’œil'],
      [
        'table',
        [
          ['Jeu', 'Créé par', 'Plateformes', 'Pour qui'],
          ['Lazors', 'Pyrosphere', 'iPhone, iPad, Android, PC (Steam)', 'Le classique : déplacer des blocs pour que le laser atteigne toutes les cibles'],
          ['God of Light', 'Playmous', 'iPhone, iPad, Android, Switch et Xbox (Remastered)', 'Des énigmes lumineuses avec une histoire et une ambiance'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', 'Casse-têtes PC classiques : envoyer des rayons colorés vers des cibles de la même couleur'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'Des miroirs à faire pivoter, avec un très grand nombre de niveaux'],
          ['Prism Out', 'Vibe Inc.', 'Android', 'Décomposer la lumière blanche et atteindre les cibles par couleur'],
          ['Prism Riddle', 'prismriddle.com', 'Navigateur web', 'Énigmes d’optique dans le navigateur, avec lentilles et réfraction'],
          ['Lumear', 'lumear.app', 'Navigateur web', 'Une énigme laser par jour, avec des filtres colorés'],
          ['PRISM: Light Puzzle', 'A Driven (auteur de cet article)', 'iPhone, iPad, Android', 'Une seule solution par plateau, des chapitres qui suivent l’ordre réel de l’optique'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `On déplace des blocs pour faire rebondir un laser, et le niveau est résolu quand la lumière atteint toutes les cibles. Plus d’une centaine de niveaux, plus une énigme quotidienne. Si vous cherchez « jeux comme Lazors », ce sont ces règles qui servent de référence. Disponible sur l’<a href="${LAZORS}">App Store</a>, Google Play et Steam.`],
      ['h2', 'God of Light'],
      ['p', `On aide un esprit de lumière nommé « Shiny » à guider les rayons jusqu’à leur but avec des miroirs, des prismes, des séparateurs et des filtres. Un bon choix si l’ambiance et la progression comptent autant pour vous que les énigmes. Il existe une <a href="${GOL}">version mobile</a> et une édition Remastered pour Switch et Xbox.`],
      ['h2', 'Chromatron'],
      ['p', 'Un classique Windows de Sean Barrett. On place des miroirs et des séparateurs pour envoyer des rayons colorés vers des cibles de la même couleur. Les quatre jeux ont été rendus gratuits en 2007. Si vous aimez les casse-têtes où l’on sépare et mélange les couleurs, c’est de là que vient l’idée.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', 'Un jeu Android où l’on touche les miroirs pour les faire pivoter et guider un laser jusqu’à l’arrivée. D’après sa fiche sur la boutique, il propose plus de 300 niveaux faits à la main. À retenir si le nombre de niveaux est ce qui compte le plus pour vous.'],
      ['h2', 'Prism Out et Prism Riddle (noms proches, jeux différents)'],
      ['p', 'Plusieurs jeux de lumière s’appellent « Prism ». Prism Out est un jeu Android où l’on décompose la lumière blanche avec des miroirs, des prismes et des lentilles pour atteindre les cibles par couleur ; Prism Riddle est un jeu sur navigateur qui va jusqu’aux lentilles et à la réfraction. Ni l’un ni l’autre n’est le PRISM d’A Driven.'],
      ['h2', 'Lumear'],
      ['p', 'Une énigme laser par jour, dans le navigateur. On y utilise des miroirs, des prismes et des filtres colorés. Idéal pour une courte partie sans rien installer.'],
      ['h2', 'PRISM: Light Puzzle'],
      ['p', `Un puzzle de lumière pour iPhone, iPad et Android, créé par A Driven (l’auteur de cette page). Touchez une pièce : elle tourne de 90 degrés et la lumière trouve aussitôt son nouveau chemin ; le plateau est résolu quand chaque cristal reçoit exactement la couleur demandée. 300 plateaux en sept chapitres, et trois choses le distinguent des autres, détaillées ci-dessous. Disponible sur l’<a href="${APPSTORE}">App Store</a> et <a href="${PLAYSTORE}">Google Play</a>, et les 14 plateaux du chapitre 1 se jouent <a href="/play/">dans le navigateur</a> (en anglais).`],
      [
        'ul',
        [
          '<strong>Chaque plateau n’a qu’une seule solution.</strong> Les 300 ont été prouvés par recherche exhaustive, et le nombre minimal de touches affiché est le vrai minimum (<a href="/fr/proven-unique/">comment nous les avons construits</a>).',
          '<strong>Les chapitres suivent l’ordre réel de l’optique.</strong> Réflexion, miroirs semi-réfléchissants, dispersion, synthèse additive des couleurs, filtres, spectroscopie et polarisation. Chaque chapitre s’ouvre sur une carte expliquant le principe physique, si bien que des enseignants l’utilisent en classe (<a href="/fr/optics/">guide pour les enseignants</a>).',
          '<strong>On peut le finir sans distinguer les couleurs.</strong> Sur chaque cristal, la couleur est aussi indiquée par une forme (rouge : triangle, vert : carré, bleu : cercle). Il n’y a pas de publicité et on joue sans connexion internet.',
        ],
      ],
      ['p', '<a href="/fr/">Présentation de PRISM et liens vers les boutiques</a>'],
      ['h2', 'Comment choisir'],
      [
        'ul',
        [
          'Encore plus de jeux à la Lazors : Laser Puzzle: Mirror & Light, Lumear',
          'Ambiance et histoire : God of Light',
          'Séparer et mélanger les couleurs : Chromatron, Prism Out, PRISM',
          'Jouer avec un enfant, ou apprendre comment fonctionne la lumière : PRISM',
          'Si vous êtes daltonien : PRISM (les couleurs sont aussi indiquées par des formes)',
        ],
      ],
    ],
  },
  id: {
    title: 'Gim seperti Lazors dan God of Light: 8 gim teka-teki memantulkan cahaya',
    navTitle: 'Gim cahaya seperti Lazors',
    desc: 'Kumpulan gim teka-teki tempat kamu mengarahkan cahaya dengan cermin dan prisma, seperti Lazors dan God of Light. Tabel membandingkan perangkat, aturan, dan untuk siapa masing-masing gim cocok. Artikel ini ditulis oleh A Driven, pembuat PRISM.',
    lead: 'Kalau kamu suka teka-teki memantulkan laser atau cahaya ke cermin sampai mengenai sasaran, pilihannya cukup banyak. Berikut gim yang bisa dimainkan di ponsel dan PC. <strong>Artikel ini ditulis oleh A Driven, pembuat gim teka-teki cahaya PRISM.</strong> Gim kami juga ada di daftar, tetapi kami tulis apa adanya kalau gim lain lebih cocok.',
    dateLabel: '24 November 2026',
    body: [
      ['h2', 'Sekilas'],
      [
        'table',
        [
          ['Gim', 'Pembuat', 'Perangkat', 'Cocok untuk'],
          ['Lazors', 'Pyrosphere', 'iPhone, iPad, Android, PC (Steam)', 'Pelopornya: memindahkan balok agar laser mengenai semua sasaran'],
          ['God of Light', 'Playmous', 'iPhone, iPad, Android, Switch dan Xbox (Remastered)', 'Teka-teki cahaya dengan cerita dan suasana'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', 'Teka-teki PC klasik: mengirim cahaya berwarna ke sasaran yang warnanya sama'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'Teka-teki memutar cermin dengan jumlah level yang sangat banyak'],
          ['Prism Out', 'Vibe Inc.', 'Android', 'Menguraikan cahaya putih dan mengenai sasaran sesuai warnanya'],
          ['Prism Riddle', 'prismriddle.com', 'Peramban web', 'Teka-teki optika di peramban, sampai lensa dan pembiasan'],
          ['Lumear', 'lumear.app', 'Peramban web', 'Satu teka-teki laser per hari, dengan filter warna'],
          ['PRISM: Light Puzzle', 'A Driven (penulis artikel ini)', 'iPhone, iPad, Android', 'Satu jawaban per papan, bab yang mengikuti urutan optika yang sebenarnya'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `Pindahkan balok untuk memantulkan laser; level selesai saat cahaya mengenai semua sasaran. Ada lebih dari seratus level dan juga teka-teki harian. Kalau kamu mencari “gim seperti Lazors”, aturan inilah patokannya. Tersedia di <a href="${LAZORS}">App Store</a>, Google Play, dan Steam.`],
      ['h2', 'God of Light'],
      ['p', `Bantu roh cahaya bernama “Shiny” mengirim berkas cahaya ke tujuannya dengan cermin, prisma, pemisah, dan filter. Cocok untuk kamu yang peduli pada suasana dan alur permainan, bukan hanya teka-tekinya. Ada <a href="${GOL}">versi ponsel</a> dan edisi Remastered untuk Switch dan Xbox.`],
      ['h2', 'Chromatron'],
      ['p', 'Gim klasik Windows buatan Sean Barrett. Pasang cermin dan pemisah untuk mengirim cahaya berwarna ke sasaran yang warnanya sama. Keempat serinya dirilis gratis pada 2007. Kalau kamu suka teka-teki memisahkan dan mencampur warna, akarnya ada di sini.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', 'Teka-teki Android tempat kamu mengetuk cermin untuk memutarnya dan mengarahkan laser ke tujuan. Menurut deskripsi di tokonya, ada lebih dari 300 level buatan tangan. Layak dipilih kalau jumlah level yang banyak paling penting bagimu.'],
      ['h2', 'Prism Out dan Prism Riddle (nama mirip, gim berbeda)'],
      ['p', 'Ada beberapa teka-teki cahaya yang bernama “Prism”. Prism Out adalah gim Android tempat kamu menguraikan cahaya putih dengan cermin, prisma, dan lensa untuk mengenai sasaran sesuai warnanya, sedangkan Prism Riddle adalah gim peramban yang sampai membahas lensa dan pembiasan. Keduanya bukan PRISM buatan A Driven.'],
      ['h2', 'Lumear'],
      ['p', 'Teka-teki laser di peramban, satu per hari. Memakai cermin, prisma, dan filter warna. Cocok untuk main sebentar tanpa memasang apa pun.'],
      ['h2', 'PRISM: Light Puzzle'],
      ['p', `Teka-teki cahaya untuk iPhone, iPad, dan Android buatan A Driven (penulis halaman ini). Ketuk sebuah kepingan, kepingan itu berputar 90 derajat, dan cahaya langsung menemukan jalan barunya; papan selesai saat setiap kristal menerima tepat warna yang dimintanya. Ada 300 papan dalam tujuh bab, dan tiga hal di bawah ini yang membedakannya dari gim lain. Tersedia di <a href="${APPSTORE}">App Store</a> dan <a href="${PLAYSTORE}">Google Play</a>, dan 14 papan bab 1 bisa langsung <a href="/play/">dicoba di peramban</a> (dalam bahasa Inggris).`],
      [
        'ul',
        [
          '<strong>Setiap papan hanya punya satu jawaban.</strong> Ke-300 papan dibuktikan dengan pencarian menyeluruh, dan jumlah ketukan minimum yang ditampilkan adalah minimum yang sebenarnya (<a href="/id/proven-unique/">cara kami membuatnya</a>).',
          '<strong>Bab-babnya mengikuti urutan optika yang sebenarnya.</strong> Pemantulan, cermin setengah tembus, dispersi, pencampuran warna, filter, spektroskopi, dan polarisasi. Setiap bab punya kartu prinsip fisika, sehingga juga dipakai di kelas (<a href="/id/optics/">panduan untuk guru</a>).',
          '<strong>Kamu bisa menamatkannya meski tidak bisa membedakan warna.</strong> Di setiap kristal, warna juga ditandai dengan bentuk (merah segitiga, hijau persegi, biru lingkaran). Tanpa iklan, dan bisa dimainkan tanpa internet.',
        ],
      ],
      ['p', '<a href="/id/">Tentang PRISM dan tautan ke toko aplikasi</a>'],
      ['h2', 'Cara memilih'],
      [
        'ul',
        [
          'Ingin lebih banyak yang persis seperti Lazors: Laser Puzzle: Mirror & Light, Lumear',
          'Suasana dan cerita: God of Light',
          'Teka-teki memisahkan dan mencampur warna: Chromatron, Prism Out, PRISM',
          'Bermain bersama anak, atau sambil belajar cara kerja cahaya: PRISM',
          'Kalau kamu buta warna: PRISM (warna juga ditampilkan sebagai bentuk)',
        ],
      ],
    ],
  },

  de: {
    title: 'Spiele wie Lazors und God of Light: 8 Puzzlespiele, in denen du Licht reflektierst',
    navTitle: 'Lichtspiele wie Lazors',
    desc: 'Eine Auswahl von Puzzlespielen, in denen du Licht mit Spiegeln und Prismen lenkst, wie Lazors und God of Light. Eine Tabelle vergleicht Plattformen, Regeln und für wen sich welches Spiel eignet. Dieser Artikel stammt von A Driven, dem Studio hinter PRISM.',
    lead: 'Wenn du Rätsel magst, in denen du einen Laser oder Lichtstrahl über Spiegel lenkst, bis er sein Ziel trifft, hast du eine ziemlich große Auswahl. Hier sind die Spiele für Smartphone und PC. <strong>Dieser Artikel stammt von A Driven, dem Studio hinter dem Lichtpuzzle PRISM.</strong> Unser Spiel steht auch auf der Liste, aber wir sagen offen, wann ein anderes Spiel besser passt.',
    dateLabel: '24. November 2026',
    body: [
      ['h2', 'Auf einen Blick'],
      [
        'table',
        [
          ['Spiel', 'Entwickler', 'Plattformen', 'Ideal für'],
          ['Lazors', 'Pyrosphere', 'iPhone, iPad, Android, PC (Steam)', 'Der Klassiker: Blöcke verschieben, bis der Laser alle Ziele trifft'],
          ['God of Light', 'Playmous', 'iPhone, iPad, Android, Switch und Xbox (Remastered)', 'Lichträtsel mit Geschichte und Atmosphäre'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', 'Klassische PC-Rätsel: farbige Strahlen zu Zielen derselben Farbe schicken'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'Spiegel drehen, mit sehr vielen Levels'],
          ['Prism Out', 'Vibe Inc.', 'Android', 'Weißes Licht zerlegen und Ziele nach Farbe treffen'],
          ['Prism Riddle', 'prismriddle.com', 'Webbrowser', 'Optikrätsel im Browser, bis hin zu Linsen und Brechung'],
          ['Lumear', 'lumear.app', 'Webbrowser', 'Ein Laserrätsel pro Tag, mit Farbfiltern'],
          ['PRISM: Light Puzzle', 'A Driven (Autor dieses Artikels)', 'iPhone, iPad, Android', 'Genau eine Lösung pro Spielfeld, Kapitel in der echten Reihenfolge der Optik'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `Du verschiebst Blöcke, um einen Laser abzulenken, und das Level ist gelöst, wenn das Licht alle Ziele erreicht. Über hundert Levels und dazu ein tägliches Rätsel. Wenn du nach „Spielen wie Lazors“ suchst, sind das die Regeln, die du meinst. Im <a href="${LAZORS}">App Store</a>, bei Google Play und auf Steam.`],
      ['h2', 'God of Light'],
      ['p', `Du hilfst einem Lichtwesen namens „Shiny“, Lichtstrahlen mit Spiegeln, Prismen, Strahlteilern und Filtern ans Ziel zu bringen. Passt zu dir, wenn dir Atmosphäre und Spielverlauf genauso wichtig sind wie die Rätsel. Es gibt eine <a href="${GOL}">Smartphone-Version</a> und eine Remastered-Edition für Switch und Xbox.`],
      ['h2', 'Chromatron'],
      ['p', 'Ein Windows-Klassiker von Sean Barrett. Du platzierst Spiegel und Strahlteiler, um farbige Strahlen in Ziele derselben Farbe zu schicken. Alle vier Teile wurden 2007 kostenlos freigegeben. Wenn du Rätsel magst, in denen Farben getrennt und gemischt werden, liegen die Wurzeln hier.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', 'Ein Android-Rätsel, in dem du Spiegel antippst, um sie zu drehen und einen Laser ins Ziel zu lenken. Laut Store-Beschreibung gibt es über 300 handgemachte Levels. Lohnt sich, wenn dir vor allem viele Levels wichtig sind.'],
      ['h2', 'Prism Out und Prism Riddle (ähnliche Namen, andere Spiele)'],
      ['p', 'Mehrere Lichträtsel heißen „Prism“. Prism Out ist ein Android-Spiel, in dem du weißes Licht mit Spiegeln, Prismen und Linsen zerlegst und Ziele nach Farbe triffst; Prism Riddle ist ein Browserspiel, das bis zu Linsen und Brechung geht. Keines von beiden ist PRISM von A Driven.'],
      ['h2', 'Lumear'],
      ['p', 'Ein Laserrätsel im Browser, eines pro Tag. Mit Spiegeln, Prismen und Farbfiltern. Gut für eine kurze Runde, ohne etwas zu installieren.'],
      ['h2', 'PRISM: Light Puzzle'],
      ['p', `Ein Lichtpuzzle für iPhone, iPad und Android von A Driven (dem Autor dieser Seite). Tippst du ein Teil an, dreht es sich um 90 Grad, und das Licht findet sofort seinen neuen Weg; das Spielfeld ist gelöst, wenn jeder Kristall genau die Farbe bekommt, die er verlangt. 300 Spielfelder in sieben Kapiteln, und drei Dinge unterscheiden es von den anderen, siehe unten. Im <a href="${APPSTORE}">App Store</a> und bei <a href="${PLAYSTORE}">Google Play</a>, und die 14 Spielfelder von Kapitel 1 kannst du <a href="/play/">direkt im Browser spielen</a> (auf Englisch).`],
      [
        'ul',
        [
          '<strong>Jedes Spielfeld hat genau eine Lösung.</strong> Alle 300 sind durch vollständige Suche bewiesen, und die angezeigte Mindestzahl an Tipps ist das echte Minimum (<a href="/de/proven-unique/">wie wir sie gebaut haben</a>).',
          '<strong>Die Kapitel folgen der echten Reihenfolge der Optik.</strong> Reflexion, halbdurchlässige Spiegel, Dispersion, additive Farbmischung, Filter, Spektroskopie und Polarisation. Jedes Kapitel hat eine Karte zum physikalischen Prinzip, deshalb wird es auch im Unterricht eingesetzt (<a href="/de/optics/">Leitfaden für Lehrkräfte</a>).',
          '<strong>Du kannst es auch ohne Farbsehen durchspielen.</strong> Auf jedem Kristall wird die Farbe zusätzlich als Form angezeigt (Rot Dreieck, Grün Quadrat, Blau Kreis). Keine Werbung, und es läuft offline.',
        ],
      ],
      ['p', '<a href="/de/">Über PRISM und Links zu den Stores</a>'],
      ['h2', 'Wie wählen'],
      [
        'ul',
        [
          'Mehr von genau dem, was Lazors macht: Laser Puzzle: Mirror & Light, Lumear',
          'Atmosphäre und Geschichte: God of Light',
          'Farben trennen und mischen: Chromatron, Prism Out, PRISM',
          'Mit einem Kind spielen oder lernen, wie Licht funktioniert: PRISM',
          'Bei Farbsehschwäche: PRISM (Farben werden auch als Formen angezeigt)',
        ],
      ],
    ],
  },

  'pt-BR': {
    title: 'Jogos como Lazors e God of Light: 8 jogos de quebra-cabeça em que você reflete a luz',
    navTitle: 'Jogos de luz como Lazors',
    desc: 'Uma seleção de jogos de quebra-cabeça em que você guia a luz com espelhos e prismas, como Lazors e God of Light. Uma tabela compara plataformas, regras e para quem cada um é indicado. Este artigo foi escrito pela A Driven, o estúdio que cria PRISM.',
    lead: 'Se você gosta de quebra-cabeças em que faz um laser ou um raio de luz ricochetear em espelhos até chegar ao alvo, tem bastante coisa para escolher. Aqui estão os que dá para jogar no celular e no computador. <strong>Este artigo foi escrito pela A Driven, o estúdio que cria o quebra-cabeça de luz PRISM.</strong> Nosso jogo também está na lista, mas dizemos com franqueza quando outro jogo combina mais com você.',
    dateLabel: '24 de novembro de 2026',
    body: [
      ['h2', 'Visão geral'],
      [
        'table',
        [
          ['Jogo', 'Criado por', 'Plataformas', 'Ideal para'],
          ['Lazors', 'Pyrosphere', 'iPhone, iPad, Android, PC (Steam)', 'O clássico: mover blocos para o laser atingir todos os alvos'],
          ['God of Light', 'Playmous', 'iPhone, iPad, Android, Switch e Xbox (Remastered)', 'Quebra-cabeças de luz com história e atmosfera'],
          ['Chromatron', 'Silver Spaceship Software', 'Windows', 'Quebra-cabeças clássicos de PC: enviar raios coloridos a alvos da mesma cor'],
          ['Laser Puzzle: Mirror & Light', 'Bohush', 'Android', 'Girar espelhos, com uma quantidade enorme de fases'],
          ['Prism Out', 'Vibe Inc.', 'Android', 'Decompor a luz branca e acertar os alvos por cor'],
          ['Prism Riddle', 'prismriddle.com', 'Navegador web', 'Quebra-cabeças de óptica no navegador, incluindo lentes e refração'],
          ['Lumear', 'lumear.app', 'Navegador web', 'Um quebra-cabeça de laser por dia, com filtros de cor'],
          ['PRISM: Light Puzzle', 'A Driven (autora deste artigo)', 'iPhone, iPad, Android', 'Uma única solução por tabuleiro, capítulos que seguem a ordem real da óptica'],
        ],
      ],
      ['h2', 'Lazors'],
      ['p', `Você move blocos para fazer um laser ricochetear, e a fase é resolvida quando a luz chega a todos os alvos. São mais de cem fases, além de um quebra-cabeça diário. Se você procura “jogos como Lazors”, essas são as regras de referência. Está na <a href="${LAZORS}">App Store</a>, no Google Play e na Steam.`],
      ['h2', 'God of Light'],
      ['p', `Você ajuda um espírito de luz chamado “Shiny” a levar os raios até o destino com espelhos, prismas, divisores e filtros. Combina com você se, além dos quebra-cabeças, você se importa com atmosfera e progressão. Há <a href="${GOL}">versão para celular</a> e uma edição Remastered para Switch e Xbox.`],
      ['h2', 'Chromatron'],
      ['p', 'Um clássico de Windows criado por Sean Barrett. Você posiciona espelhos e divisores para enviar raios coloridos a alvos da mesma cor. Os quatro jogos foram liberados de graça em 2007. Se você gosta de quebra-cabeças de separar e misturar cores, a ideia vem daqui.'],
      ['h2', 'Laser Puzzle: Mirror & Light'],
      ['p', 'Um quebra-cabeça para Android em que você toca nos espelhos para girá-los e guiar um laser até o destino. Segundo a descrição na loja, tem mais de 300 fases feitas à mão. Vale a pena se o que mais importa para você é ter muitas fases.'],
      ['h2', 'Prism Out e Prism Riddle (nomes parecidos, jogos diferentes)'],
      ['p', 'Há vários quebra-cabeças de luz chamados “Prism”. Prism Out é um jogo para Android em que você decompõe a luz branca com espelhos, prismas e lentes para acertar os alvos por cor, e Prism Riddle é um jogo de navegador que chega a tratar de lentes e refração. Nenhum dos dois é o PRISM da A Driven.'],
      ['h2', 'Lumear'],
      ['p', 'Um quebra-cabeça de laser no navegador, um por dia. Usa espelhos, prismas e filtros de cor. Bom para uma partida rápida sem instalar nada.'],
      ['h2', 'PRISM: Light Puzzle'],
      ['p', `Um quebra-cabeça de luz para iPhone, iPad e Android feito pela A Driven (a autora desta página). Ao tocar numa peça, ela gira 90 graus e a luz encontra na hora o novo caminho; o tabuleiro é resolvido quando cada cristal recebe exatamente a cor que pede. São 300 tabuleiros em sete capítulos, e três coisas o diferenciam dos outros, listadas abaixo. Está na <a href="${APPSTORE}">App Store</a> e no <a href="${PLAYSTORE}">Google Play</a>, e os 14 tabuleiros do capítulo 1 podem ser <a href="/play/">jogados no navegador</a> (em inglês).`],
      [
        'ul',
        [
          '<strong>Cada tabuleiro tem uma única solução.</strong> Os 300 foram comprovados por busca exaustiva, e o número mínimo de toques exibido é o mínimo real (<a href="/pt-BR/proven-unique/">como os criamos</a>).',
          '<strong>Os capítulos seguem a ordem real da óptica.</strong> Reflexão, espelhos semitransparentes, dispersão, mistura aditiva de cores, filtros, espectroscopia e polarização. Cada capítulo tem um cartão com o princípio físico, por isso também é usado em sala de aula (<a href="/pt-BR/optics/">guia para professores</a>).',
          '<strong>Você consegue terminar mesmo sem distinguir as cores.</strong> Em cada cristal, a cor também aparece como forma (vermelho, triângulo; verde, quadrado; azul, círculo). Não tem anúncios e funciona sem internet.',
        ],
      ],
      ['p', '<a href="/pt-BR/">Sobre PRISM e links para as lojas</a>'],
      ['h2', 'Como escolher'],
      [
        'ul',
        [
          'Quer mais do mesmo que o Lazors: Laser Puzzle: Mirror & Light, Lumear',
          'Atmosfera e história: God of Light',
          'Quebra-cabeças de separar e misturar cores: Chromatron, Prism Out, PRISM',
          'Para jogar com uma criança ou aprender como a luz funciona: PRISM',
          'Se você tem daltonismo: PRISM (as cores também aparecem como formas)',
        ],
      ],
    ],
  },
};

export default {
  slug: SLUG,
  date: DATE,
  updated: UPDATED,
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR'],
  type: 'Article',
  text: TEXT,
  // 표의 여덟 게임을 같은 순서로 기계가 읽는 목록으로도 낸다. 주소는 위 「확인한 곳」의 것만 쓴다(Chromatron은 공식 주소를 확인하지 않아 이름만).
  ld: (lang) => ({
    mainEntity: {
      '@type': 'ItemList',
      name: TEXT[lang].title,
      itemListOrder: 'https://schema.org/ItemListUnordered',
      numberOfItems: GAMES.length,
      itemListElement: GAMES.map(([name, url], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        ...(url === 'PRISM' ? { item: { '@id': APP_ID, url: ORIGIN + (lang === 'ko' ? '/' : `/${lang}/`) } } : url ? { url } : {}),
      })),
    },
  }),
};
