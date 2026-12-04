/**
 * 학습지 「빛의 길 찾기」(`/worksheets/path-of-light/`)의 판과 한·영 문구. 그리는 쪽은
 * `worksheet-page.mjs`(학습지 하나의 모양은 그 파일 첫 주석).
 *
 * ## 판
 * 판 그림·정답 그림·탭 목록은 prism 저장소의 `tools/make-worksheet-boards.ts`가
 * 게임 엔진으로 만들어 `worksheets/path-of-light/assets/`로 넘긴다
 * (`--sheet path-of-light --site ../prism-site`). 정답은
 * 엔진이 푼 결과이고, 그 도구가 정답이 하나뿐인지와 탭 수가 par와 같은지 확인한다.
 * 아래 `boards`의 문구(몇 번 돌리는지, 어느 칸인지)는 그 boards.json과 같아야 한다.
 * `worksheet-page.mjs`가 빌드할 때 대조하고 어긋나면 멈춘다.
 *
 * ## 교육과정 표기 (2026-11-10 조사)
 * - 한국 2022 개정: 초5~6 「빛의 성질」 [6과02-02]는 빛의 직진·반사·굴절 **현상**을 관찰하고
 *   각도 규칙은 다루지 않는다. 입사각 = 반사각(반사 법칙)은 중학교 [9과10-01]부터, [9과10-02]는
 *   그 법칙으로 평면거울의 상을 설명한다(11/10 검수에서 [9과10-02]로 잘못 적은 것을 바로잡음).
 *   그래서 반사 문항은 각도 규칙 없이 내고, 규칙은 「중학교 미리 보기」로 따로 둔다.
 * - 빛의 합성은 중학교 [9과10-03]에만 있다. 프리즘은 초·중에 없고(고1 탐구 활동),
 *   반투명 거울은 어느 나라에도 직접 맞는 기준이 없다. 둘은 「심화」로 표시한다.
 * - 영어판은 NGSS 4-PS4-2, MS-PS4-2, 영국 KS2 Light·KS3 Light waves와 「connects to」로만
 *   잇는다. 색 섞기는 영미 기준에 없으므로 기준 코드 옆에 두지 않는다.
 * 출처: 교육부 고시 제2022-33호 [별책 9] 과학과 교육과정, nextgenscience.org, gov.uk
 * National curriculum in England: science programmes of study.
 *
 * ## 가격을 쓰지 않는다
 * 학습지는 오래 돌아다닌다. 1.5와 1.6의 판매 방식이 다르고 앞으로도 바뀔 수 있다.
 * 앱 없이 해 볼 수 있는 체험판 주소만 쓴다.
 *
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 문단·판·문항·답 수는 ko와 같다. 교육과정은 일본 小3
 *   「光と音の性質」·中1「光と音」, 중국 小学科学「光」·初中物理八年级「光现象」에 「つながります/对应」으로만
 *   이었다. 「심화」 표시는 ja는 ko와 같게(반투명 거울·프리즘), zh는 반투명 거울만(중국 课标은 光的色散과
 *   色光混合을 八年级에서 다룬다). ko intro의 「인디스쿨·클래스룸」은 「학교·학급 페이지」로 바꿨다.
 * 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 LOMLOE(초등 5~6 「Conocimiento del Medio」, ESO
 *   「Física y Química」), 프랑스 cycle 3·4와 seconde(반사 법칙·프리즘)에 「se relaciona con / en lien avec」로만 잇는다.
 *   인디스쿨 문장은 영어판처럼 「학급 페이지에 올려도 된다」로 바꿨다. 삽화 없음.
 */

/** 정답과 맞춰 볼 사실. worksheet-page.mjs가 boards.json과 대조한다. */
const BOARDS = [
  { id: 3, chapter: 1, taps: { A3: 1, C5: 1 } },
  { id: 22, chapter: 2, taps: { A4: 1, C4: 1, D4: 1 } },
  { id: 49, chapter: 3, taps: { D4: 1, D5: 1 } },
  { id: 92, chapter: 4, taps: { D3: 1, F4: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '빛의 길 찾기: 인쇄용 광학 학습지 (반사·프리즘·빛의 합성)',
    navLabel: '인쇄용 학습지: 빛의 길 찾기',
    desc: '광학 퍼즐 게임 PRISM의 판 네 개로 만든 무료 인쇄용 학습지입니다. 거울의 반사, 반투명 거울, 프리즘, 빛의 합성을 연필로 풀어 봅니다. 흑백 인쇄용이고 정답지가 따로 있습니다. 초등 5~6학년 「빛의 성질」, 중학교 「빛과 파동」 단원과 함께 쓸 수 있습니다.',
    meta: '초등 5~6학년 · 중학교 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      'A4 두 장(앞뒤)짜리 학습지와 교사용 정답지 한 장입니다. 앞면에서는 PRISM 게임의 판 네 개를 연필로 풀고, 뒷면에서는 그 판에 숨은 빛의 성질을 질문으로 짚습니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □, 파랑 ○).',
      '초등 5~6학년 「빛의 성질」, 중학교 「빛과 파동」 단원과 함께 쓸 수 있습니다(2022 개정 [6과02-02], [9과10-01]~[9과10-03] 관련). 반투명 거울과 프리즘은 교과 밖 심화 내용입니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다. 인디스쿨이나 클래스룸에 올려 나누셔도 됩니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',

    kicker: 'PRISM 학습지',
    title: '빛의 길 찾기',
    subtitle: '반사 · 반투명 거울 · 프리즘 · 빛의 합성',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 빛이 나갑니다.',
      '거울, 반투명 거울, 프리즘은 한 번 돌릴 때마다 시계 방향으로 90도 돌아갑니다. 결정과 광원은 움직이지 않습니다.',
      '모든 결정(육각형)에 그 안에 그려진 색의 빛이 닿으면 풀린 것입니다.',
    ],
    legendH: '기호',
    legend: {
      source: '광원',
      white: '흰 빛 광원',
      mirror: '거울',
      splitter: '반투명 거울',
      prism: '프리즘',
      crystal: '결정',
      r: '빨강',
      g: '초록',
      b: '파랑',
    },
    task: '돌려야 할 조각에 동그라미를 치고, 빛이 가는 길을 연필로 그려 보세요.',
    boards: [
      { name: '반사', goal: '파란 빛을 파란 결정까지 보내세요.', taps: '두 번 돌리면 됩니다.', hint: '거울 하나는 이미 맞게 놓여 있습니다.' },
      { name: '반투명 거울', extra: true, goal: '빨간 빛 하나로 빨간 결정 세 개를 모두 켜세요.', taps: '세 번 돌리면 됩니다.', hint: '반투명 거울은 빛을 통과시키면서 동시에 반사합니다.' },
      { name: '프리즘', extra: true, goal: '흰 빛을 프리즘으로 나눠 초록 결정과 빨간 결정을 켜세요.', taps: '두 번 돌리면 됩니다.', hint: '흰 빛은 프리즘의 굵은 밑면으로 들어가야 갈라집니다.' },
      { name: '빛의 합성', goal: '청록 결정(□○)에는 초록 빛과 파란 빛이 함께 닿아야 합니다.', taps: '두 번 돌리면 됩니다.', hint: '초록 결정(□)도 잊지 마세요.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: '이 판들은 PRISM 앱의 3, 22, 49, 92번 판입니다.',

    page2H: '판 속에 숨은 빛의 성질',
    concepts: [
      {
        h: '반사',
        body: '거울에 비스듬히 들어온 빛은 반대쪽으로 튕겨 나갑니다. 잠망경은 거울 두 장으로 빛의 길을 두 번 꺾어, 담 너머를 볼 수 있게 합니다.',
        q: '1번 판에서 빛은 결정에 닿기까지 몇 번 꺾였나요? 한 번 꺾일 때마다 몇 도씩 방향이 바뀌었나요?',
        lines: 2,
        preview: {
          h: '중학교 미리 보기',
          body: '거울에 닿는 빛이 거울면에 수직인 선(법선)과 이루는 각(입사각)과, 튕겨 나가는 빛이 이루는 각(반사각)은 같습니다. 45도로 놓인 거울에서 빛이 90도 꺾이는 까닭입니다.',
        },
      },
      {
        h: '반투명 거울',
        extra: true,
        body: '유리에 은을 아주 얇게 입히면 빛의 절반은 통과하고 절반은 반사됩니다. 중력파를 처음 찾아낸 LIGO 실험 장치의 핵심 부품입니다.',
        q: '2번 판에서 결정 E3, C2, A5에 닿는 빛의 밝기는 각각 처음 빛의 얼마일까요? (유리가 빛을 흡수하는 것은 생각하지 않습니다.)',
        blanks: ['E3', 'C2', 'A5'],
      },
      {
        h: '프리즘',
        extra: true,
        body: '흰 빛은 여러 색이 섞인 빛입니다. 프리즘을 지나면 색마다 꺾이는 정도가 달라 갈라지는데, 빨강이 가장 적게, 파랑과 보라가 가장 많이 꺾입니다. 뉴턴이 이 실험으로 흰 빛이 여러 색의 합이라는 것을 밝혔습니다. 게임은 빨강·초록·파랑 세 줄기로 단순하게 나눴습니다.',
        q: '3번 판에서 파란 빛은 어디로 갔나요? 파란 결정이 하나 더 있었다면 판의 어느 칸에 놓아야 켜졌을까요?',
        lines: 2,
      },
      {
        h: '빛의 합성',
        body: '물감은 섞을수록 어두워지지만, 빛은 겹칠수록 밝아집니다. 휴대폰 화면도 빨강·초록·파랑 세 가지 작은 점만으로 모든 색을 만듭니다.',
        q: '빛을 겹치면 무슨 색이 될까요?',
        table: [
          ['빨강 + 초록', ''],
          ['빨강 + 파랑', ''],
          ['초록 + 파랑', ''],
          ['빨강 + 초록 + 파랑', ''],
        ],
        q2: '물감은 노랑과 파랑을 섞으면 초록이 됩니다. 노란 빛과 파란 빛을 겹치면 무슨 색일까요?',
        lines: 1,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 브라우저에서 1챕터 14판을 바로 해 볼 수 있습니다.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '초등 5~6학년 「빛의 성질」, 중학교 「빛과 파동」 단원과 함께 쓸 수 있습니다. 반투명 거울과 프리즘은 교과 밖 심화 내용입니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { white: '흰 빛', r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'A3과 C5를 한 번씩 돌립니다. C3은 그대로 둡니다.', path: '빛은 C5에서 위로, C3에서 왼쪽으로, A3에서 다시 위로 꺾여 A1 결정에 닿습니다.' },
      { taps: 'A4, C4, D4를 한 번씩 돌립니다. D3은 그대로 둡니다.', path: 'D3의 반투명 거울에서 빛이 둘로 나뉘어 하나는 E3으로 갑니다. 나머지는 D4 거울에서 왼쪽으로 꺾여 C4의 반투명 거울에서 다시 나뉘고, C2와 (A4 거울을 거쳐) A5에 닿습니다.' },
      { taps: 'D4와 D5를 한 번씩 돌립니다. C5는 그대로 둡니다.', path: 'C5 거울이 흰 빛을 프리즘의 밑면으로 보냅니다. 빨강은 곧장 F5로, 초록은 위로 나가 D4 거울에서 F4로 꺾이고, 파랑은 아래로 판 밖으로 나갑니다.' },
      { taps: 'D3과 F4를 한 번씩 돌립니다. D1, E4는 그대로 둡니다.', path: '오른쪽 위 광원의 초록 빛이 D1 반투명 거울에서 나뉘어 하나는 A1 결정으로, 하나는 아래 D3 거울에서 F3으로 갑니다. 파란 빛은 E4, F4 거울을 거쳐 같은 F3에 닿아 청록이 됩니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 세 번 꺾였고, 한 번에 90도씩 바뀌었습니다.',
      '2. E3은 2분의 1, C2와 A5는 각각 4분의 1입니다. 반투명 거울을 한 번 지날 때마다 절반씩 나뉩니다.',
      '3. 아래쪽으로 판 밖으로 나갔습니다. 파란 결정을 D6에 두었다면 켜졌습니다.',
      '4. 노랑, 마젠타(자홍), 청록(시안), 흰색. 노란 빛과 파란 빛을 겹치면 흰색입니다. 노란 빛 안에 빨강과 초록이 이미 들어 있기 때문입니다.',
    ],
  },

  en: {
    pageTitle: 'Path of Light: a printable optics worksheet',
    navLabel: 'Printable worksheet: Path of Light',
    desc: 'A free printable optics worksheet built from four PRISM puzzle boards: reflection, beam splitters, prisms and color mixing. Black and white, for ages 10 to 14.',
    meta: 'Ages 10 to 14 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'Two A4 pages (front and back) for students, plus a one-page answer key for teachers. On the front, students solve four boards from the PRISM game with a pencil; on the back, short questions draw out the physics hidden in those boards.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □, blue ○).',
      'For ages about 10 to 14. Connects to light topics in NGSS 4-PS4-2 and MS-PS4-2 (US) and KS2 Light and KS3 Light waves (England). The beam splitter is an extension beyond the standard curriculum.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven. Feel free to post it on your class page.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',

    kicker: 'PRISM worksheet',
    title: 'Path of Light',
    subtitle: 'Reflection · Beam splitters · Prisms · Mixing light',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Light leaves each source (the square box) in the direction of its small arrow.',
      'Each tap turns a mirror, beam splitter or prism 90 degrees clockwise. Crystals and sources never move.',
      'The board is solved when every crystal (hexagon) receives light of the color drawn inside it.',
    ],
    legendH: 'Key',
    legend: {
      source: 'Light source',
      white: 'White light source',
      mirror: 'Mirror',
      splitter: 'Beam splitter',
      prism: 'Prism',
      crystal: 'Crystal',
      r: 'red',
      g: 'green',
      b: 'blue',
    },
    task: 'Circle the pieces you would turn, then draw the path of the light in pencil.',
    boards: [
      { name: 'Reflection', goal: 'Send the blue light to the blue crystal.', taps: 'It takes two taps.', hint: 'One mirror is already in the right position.' },
      { name: 'Beam splitter', extra: true, goal: 'Light all three red crystals with a single red beam.', taps: 'It takes three taps.', hint: 'A beam splitter lets light through and reflects it at the same time.' },
      { name: 'Prism', goal: 'Split white light with the prism to light the green and red crystals.', taps: 'It takes two taps.', hint: 'White light must enter through the prism\'s thick base to split.' },
      { name: 'Mixing light', goal: 'The cyan crystal (□○) needs green and blue light at the same time.', taps: 'It takes two taps.', hint: 'Do not forget the green crystal (□).' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 3, 22, 49 and 92 of the PRISM app.',

    page2H: 'The physics hidden in the boards',
    concepts: [
      {
        h: 'Reflection',
        body: 'Light that hits a mirror at a slant bounces off to the other side. A periscope uses two mirrors to turn the light twice, so you can see over a wall.',
        q: 'On board 1, how many times did the light turn before it reached the crystal? By how many degrees did it turn each time?',
        lines: 2,
        preview: {
          h: 'Going further',
          body: 'The angle between the incoming light and the line perpendicular to the mirror (the normal) equals the angle of the outgoing light. That is why a mirror at 45 degrees turns light through 90 degrees.',
        },
      },
      {
        h: 'Beam splitter',
        extra: true,
        body: 'Coat glass with a very thin layer of silver and half the light passes through while half is reflected. Beam splitters are at the heart of LIGO, the instrument that first detected gravitational waves.',
        q: 'On board 2, what fraction of the original light reaches crystals E3, C2 and A5? (Ignore any light the glass absorbs.)',
        blanks: ['E3', 'C2', 'A5'],
      },
      {
        h: 'Prism',
        body: 'White light is a mixture of colors. A prism bends each color by a different amount, red the least and blue and violet the most, so the colors fan apart. Newton used this to show that white light is made of colors. The game simplifies the spread to red, green and blue.',
        q: 'On board 3, where did the blue light go? If there were a blue crystal too, which cell would it need to be on?',
        lines: 2,
      },
      {
        h: 'Mixing light',
        body: 'Paint gets darker as you mix it, but light gets brighter. Your phone screen makes every color from tiny red, green and blue dots.',
        q: 'What color do you get when these lights overlap?',
        table: [
          ['red + green', ''],
          ['red + blue', ''],
          ['green + blue', ''],
          ['red + green + blue', ''],
        ],
        q2: 'Yellow and blue paint make green. What do yellow and blue light make?',
        lines: 1,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play chapter 1 (14 levels) in the browser.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'For ages about 10 to 14. Connects to NGSS 4-PS4-2 and MS-PS4-2, and to KS2 Light and KS3 Light waves.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { white: 'white', r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn A3 and C5 once each. Leave C3 alone.', path: 'The light turns up at C5, left at C3 and up again at A3, reaching the crystal at A1.' },
      { taps: 'Turn A4, C4 and D4 once each. Leave D3 alone.', path: 'The beam splitter at D3 sends one beam to E3. The rest turns left at the D4 mirror and splits again at C4, reaching C2 and, by way of the A4 mirror, A5.' },
      { taps: 'Turn D4 and D5 once each. Leave C5 alone.', path: 'The C5 mirror sends white light into the base of the prism. Red goes straight on to F5, green leaves upward and turns at the D4 mirror to F4, and blue runs off the bottom of the board.' },
      { taps: 'Turn D3 and F4 once each. Leave D1 and E4 alone.', path: 'Green light from the top right source splits at D1: one beam reaches the A1 crystal, the other turns at the D3 mirror toward F3. Blue light reaches the same F3 crystal by way of the E4 and F4 mirrors, making cyan.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. Three times, by 90 degrees each time.',
      '2. E3 gets one half; C2 and A5 get one quarter each. Every pass through a beam splitter divides the light in two.',
      '3. It ran off the bottom of the board. A blue crystal on D6 would have lit up.',
      '4. Yellow, magenta, cyan, white. Yellow and blue light make white, because yellow light already contains red and green.',
    ],
  },

  ja: {
    pageTitle: '光の道すじ：印刷用 光の学習プリント（反射・プリズム・光の混色）',
    navLabel: '印刷用学習プリント：光の道すじ',
    desc: '光のパズルゲームPRISMの盤面4つでつくった、無料で印刷できる学習プリントです。鏡の反射、ハーフミラー、プリズム、光の混色を鉛筆で解きます。白黒印刷に対応し、解答は別紙です。小学校3年「光と音の性質」、中学校1年「光と音」の学習と合わせて使えます。',
    meta: '小学校高学年・中学生 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      'A4 2ページ（表と裏）の学習プリントと、先生用の解答1ページです。表ではPRISMの盤面4つを鉛筆で解き、裏ではその盤面にかくれた光の性質を問いで確かめます。',
      '白黒で印刷しても解けます。光の色は形でも示しています（赤△、緑□、青○）。',
      '小学校3年「光と音の性質」と、中学校1年「光と音」（光の反射・屈折）の学習につながります。ハーフミラーとプリズムは、教科の範囲をこえた発展の内容です。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。学校や学級のページで共有してもかまいません。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',

    kicker: 'PRISM 学習プリント',
    title: '光の道すじ',
    subtitle: '反射 · ハーフミラー · プリズム · 光の混色',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から、小さな矢印の向きに光が出ます。',
      '鏡、ハーフミラー、プリズムは、1回回すごとに時計回りに90度回ります。結晶と光源は動きません。',
      'すべての結晶（六角形）に、中にかかれた色の光が届けばクリアです。',
    ],
    legendH: '記号',
    legend: {
      source: '光源',
      white: '白い光の光源',
      mirror: '鏡',
      splitter: 'ハーフミラー',
      prism: 'プリズム',
      crystal: '結晶',
      r: '赤',
      g: '緑',
      b: '青',
    },
    task: '回すピースを○で囲み、光の道すじを鉛筆でかきましょう。',
    boards: [
      { name: '反射', goal: '青い光を青い結晶まで届けましょう。', taps: '2回回せばできます。', hint: '鏡の1つは、はじめから正しい向きに置かれています。' },
      { name: 'ハーフミラー', extra: true, goal: '赤い光1本で、赤い結晶3つをすべて灯しましょう。', taps: '3回回せばできます。', hint: 'ハーフミラーは光を通しながら、同時に反射もします。' },
      { name: 'プリズム', extra: true, goal: '白い光をプリズムで分けて、緑の結晶と赤の結晶を灯しましょう。', taps: '2回回せばできます。', hint: '白い光は、プリズムの太い底の面から入ると分かれます。' },
      { name: '光の混色', goal: 'シアンの結晶（□○）には、緑の光と青い光がいっしょに届く必要があります。', taps: '2回回せばできます。', hint: '緑の結晶（□）も忘れずに。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'この盤面はPRISMアプリの3、22、49、92面です。',

    page2H: '盤面にかくれた光の性質',
    concepts: [
      {
        h: '反射',
        body: '鏡にななめに当たった光は、反対がわへはね返ります。潜望鏡は2枚の鏡で光の道すじを2回曲げて、へいの向こうを見られるようにします。',
        q: '1番の盤面で、光は結晶に届くまでに何回曲がりましたか？1回曲がるごとに、向きは何度変わりましたか？',
        lines: 2,
        preview: {
          h: '中学校で学ぶこと',
          body: '鏡の面に垂直な線（法線）と入ってくる光がつくる角（入射角）は、法線とはね返る光がつくる角（反射角）と等しくなります。45度に置いた鏡で光が90度曲がるのはそのためです。',
        },
      },
      {
        h: 'ハーフミラー',
        extra: true,
        body: 'ガラスに銀をごくうすくつけると、光の半分は通りぬけ、半分は反射します。重力波をはじめて見つけたLIGOの実験装置でも、中心となる部品です。',
        q: '2番の盤面で、結晶E3、C2、A5に届く光の明るさは、それぞれはじめの光のどれだけでしょう？（ガラスが光を吸収することは考えません。）',
        blanks: ['E3', 'C2', 'A5'],
      },
      {
        h: 'プリズム',
        extra: true,
        body: '白い光は、いろいろな色がまざった光です。プリズムを通ると色ごとに曲がり方がちがうので分かれます。赤がいちばん小さく、青やむらさきがいちばん大きく曲がります。ニュートンはこの実験で、白い光がいろいろな色の集まりだと明らかにしました。ゲームでは赤・緑・青の3本に単純化しています。',
        q: '3番の盤面で、青い光はどこへ行きましたか？青い結晶がもう1つあったら、盤面のどのマスに置けば灯ったでしょう？',
        lines: 2,
      },
      {
        h: '光の混色',
        body: '絵の具は混ぜるほど暗くなりますが、光は重ねるほど明るくなります。スマートフォンの画面も、赤・緑・青の3種類の小さな点だけですべての色をつくっています。',
        q: '光を重ねると何色になるでしょう？',
        table: [
          ['赤 ＋ 緑', ''],
          ['赤 ＋ 青', ''],
          ['緑 ＋ 青', ''],
          ['赤 ＋ 緑 ＋ 青', ''],
        ],
        q2: '絵の具は黄と青を混ぜると緑になります。黄色の光と青い光を重ねると何色でしょう？',
        lines: 1,
      },
    ],
    qrH: 'アプリなしでためす',
    qrBody: 'スマートフォンのカメラで読み取ると、ブラウザで第1章の14面をすぐに遊べます。',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '小学校3年「光と音の性質」、中学校1年「光と音」の学習につながります。ハーフミラーとプリズムは発展の内容です。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { white: '白い光', r: '赤', g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'A3とC5を1回ずつ回します。C3はそのままです。', path: '光はC5で上へ、C3で左へ、A3でまた上へ曲がって、A1の結晶に届きます。' },
      { taps: 'A4、C4、D4を1回ずつ回します。D3はそのままです。', path: 'D3のハーフミラーで光が2つに分かれ、1本はE3へ行きます。もう1本はD4の鏡で左へ曲がり、C4のハーフミラーでまた分かれて、C2と（A4の鏡を通って）A5に届きます。' },
      { taps: 'D4とD5を1回ずつ回します。C5はそのままです。', path: 'C5の鏡が白い光をプリズムの底の面へ送ります。赤はそのままF5へ、緑は上へ出てD4の鏡でF4へ曲がり、青は下へ進んで盤面の外へ出ます。' },
      { taps: 'D3とF4を1回ずつ回します。D1、E4はそのままです。', path: '右上の光源から出た緑の光はD1のハーフミラーで分かれ、1本はA1の結晶へ、もう1本は下のD3の鏡でF3へ向かいます。青い光はE4、F4の鏡を通って同じF3に届き、シアンになります。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 3回曲がり、1回ごとに90度ずつ向きが変わりました。',
      '2. E3は2分の1、C2とA5はそれぞれ4分の1です。ハーフミラーを1回通るごとに半分ずつに分かれます。',
      '3. 下へ進んで盤面の外へ出ました。青い結晶をD6に置いていれば灯りました。',
      '4. 黄、マゼンタ、シアン、白。黄色の光と青い光を重ねると白になります。黄色の光には、もともと赤と緑が入っているからです。',
    ],
  },

  'zh-Hans': {
    pageTitle: '光的路径：可打印的光学学习单（反射 · 三棱镜 · 色光混合）',
    navLabel: '可打印学习单：光的路径',
    desc: '用光线解谜游戏 PRISM 的 4 个关卡做成的免费可打印学习单：镜子的反射、半透镜、三棱镜和色光的混合，用铅笔就能做。适合黑白打印，另附答案页。可配合小学科学“光”和初中物理八年级“光现象”使用。',
    meta: '小学高年级 · 初中 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '学生用的 A4 学习单 2 页（正反面），加上给老师的答案 1 页。正面用铅笔解 PRISM 游戏的 4 个关卡，背面通过几个问题弄清关卡里藏着的光的性质。',
      '黑白打印也能做。光的颜色同时用形状标出（红 △，绿 □，蓝 ○）。',
      '对应小学科学“光”的内容和初中物理八年级“光现象”（光的反射、光的色散、色光的混合）。半透镜超出课程标准，属于拓展内容。',
      '以 CC BY-NC 4.0 许可公开。注明出处（PRISM，A Driven），即可在非商业用途下自由打印、复印、分享和改编，也可以发到学校或班级的平台上分享。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',

    kicker: 'PRISM 学习单',
    title: '光的路径',
    subtitle: '反射 · 半透镜 · 三棱镜 · 色光混合',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '光从光源（方形盒子）沿小箭头的方向射出。',
      '镜子、半透镜和三棱镜每转一次，都顺时针转 90 度。结晶和光源不能动。',
      '每个结晶（六边形）都收到与里面所画颜色相同的光，就过关了。',
    ],
    legendH: '图例',
    legend: {
      source: '光源',
      white: '白光光源',
      mirror: '镜子',
      splitter: '半透镜',
      prism: '三棱镜',
      crystal: '结晶',
      r: '红',
      g: '绿',
      b: '蓝',
    },
    task: '把要转动的零件圈出来，再用铅笔画出光的路径。',
    boards: [
      { name: '反射', goal: '把蓝光送到蓝色结晶。', taps: '转 2 次就行。', hint: '有一面镜子一开始就放对了。' },
      { name: '半透镜', extra: true, goal: '只用一束红光，点亮全部 3 个红色结晶。', taps: '转 3 次就行。', hint: '半透镜让光透过去的同时，也把光反射出去。' },
      { name: '三棱镜', goal: '用三棱镜把白光分开，点亮绿色结晶和红色结晶。', taps: '转 2 次就行。', hint: '白光要从三棱镜粗的底面射入才会分开。' },
      { name: '色光混合', goal: '青色结晶（□○）需要绿光和蓝光同时照到。', taps: '转 2 次就行。', hint: '别忘了绿色结晶（□）。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: '这些关卡是 PRISM 应用的第 3、22、49、92 关。',

    page2H: '关卡里藏着的光的性质',
    concepts: [
      {
        h: '反射',
        body: '斜着照到镜子上的光，会向另一侧反射出去。潜望镜用两面镜子让光路转两次弯，人就能看到墙那边的东西。',
        q: '第 1 题中，光到达结晶前转了几次弯？每转一次弯，方向改变多少度？',
        lines: 2,
        preview: {
          h: '初中预习',
          body: '照到镜面的光与垂直于镜面的直线（法线）所成的角（入射角），等于反射光与法线所成的角（反射角）。所以斜放 45 度的镜子能让光转 90 度。',
        },
      },
      {
        h: '半透镜',
        extra: true,
        body: '在玻璃上镀一层很薄的银，就会有一半的光透过、一半的光被反射。首次探测到引力波的 LIGO 实验装置里，它是核心部件。',
        q: '第 2 题中，照到结晶 E3、C2、A5 的光，亮度分别是原来的多少？（不考虑玻璃吸收的光。）',
        blanks: ['E3', 'C2', 'A5'],
      },
      {
        h: '三棱镜',
        body: '白光是由多种颜色混合成的光。经过三棱镜时，不同颜色偏折的程度不同，于是分开：红光偏折最小，蓝光和紫光偏折最大。牛顿用这个实验证明了白光是由多种色光组成的。游戏把它简化成红、绿、蓝三束。',
        q: '第 3 题中，蓝光去了哪里？如果还有一个蓝色结晶，要放在哪一格才能点亮？',
        lines: 2,
      },
      {
        h: '色光混合',
        body: '颜料越混越暗，光却越叠越亮。手机屏幕也只用红、绿、蓝三种小点，就能显示出所有颜色。',
        q: '把下面的色光叠在一起，会是什么颜色？',
        table: [
          ['红 + 绿', ''],
          ['红 + 蓝', ''],
          ['绿 + 蓝', ''],
          ['红 + 绿 + 蓝', ''],
        ],
        q2: '黄色颜料和蓝色颜料混合会变成绿色。黄光和蓝光叠在一起是什么颜色？',
        lines: 1,
      },
    ],
    qrH: '不用安装也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩第 1 章的 14 关。',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '对应小学科学“光”的内容和初中物理八年级“光现象”。半透镜属于拓展内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven），即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { white: '白光', r: '红', g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: 'A3 和 C5 各转 1 次，C3 不动。', path: '光在 C5 向上转，在 C3 向左转，在 A3 再向上转，到达 A1 的结晶。' },
      { taps: 'A4、C4、D4 各转 1 次，D3 不动。', path: '光在 D3 的半透镜分成两束，一束射向 E3。另一束在 D4 的镜子向左转，在 C4 的半透镜再次分开，分别到达 C2 和（经过 A4 的镜子）A5。' },
      { taps: 'D4 和 D5 各转 1 次，C5 不动。', path: 'C5 的镜子把白光送进三棱镜的底面。红光直接到 F5，绿光向上射出，在 D4 的镜子转向 F4，蓝光向下射出盘面。' },
      { taps: 'D3 和 F4 各转 1 次，D1、E4 不动。', path: '右上方光源的绿光在 D1 的半透镜分开，一束到达 A1 的结晶，另一束在下方 D3 的镜子转向 F3。蓝光经过 E4、F4 的镜子也到达 F3，合成青色。' },
    ],
    conceptAnswersH: '背面答案',
    conceptAnswers: [
      '1. 转了 3 次弯，每次改变 90 度。',
      '2. E3 是二分之一，C2 和 A5 各是四分之一。每经过一次半透镜，光就分成两半。',
      '3. 向下射出了盘面。如果把蓝色结晶放在 D6，就会点亮。',
      '4. 黄、品红、青、白。黄光和蓝光叠在一起是白色，因为黄光里本来就有红光和绿光。',
    ],
  },
  es: {
    pageTitle: 'El camino de la luz: ficha de óptica para imprimir (reflexión, prisma y mezcla de luz)',
    navLabel: 'Ficha para imprimir: El camino de la luz',
    desc: 'Ficha de óptica gratuita para imprimir, hecha con cuatro tableros de PRISM, un juego de puzles de luz. Se resuelven con lápiz la reflexión en espejos, el espejo semitransparente, el prisma y la mezcla de luz. En blanco y negro, con hoja de soluciones aparte. Para 5.º y 6.º de primaria (la luz y sus propiedades) y Física y Química de ESO.',
    meta: '5.º y 6.º de primaria · ESO · 2 páginas A4 + 1 de soluciones · Material: un lápiz',
    intro: [
      'Dos páginas A4 (anverso y reverso) para el alumnado y una hoja de soluciones para el profesorado. En el anverso se resuelven con lápiz cuatro tableros del juego PRISM; en el reverso, unas preguntas descubren la física escondida en esos tableros.',
      'Se puede imprimir en blanco y negro: cada color de luz se marca también con una forma (rojo △, verde □, azul ○).',
      'Se relaciona con 5.º y 6.º de primaria (Conocimiento del Medio Natural, Social y Cultural: la luz y sus propiedades) y con Física y Química de ESO (la luz, reflexión y refracción). El espejo semitransparente y el prisma son contenidos de ampliación.',
      'Licencia CC BY-NC 4.0: citando la fuente (PRISM, A Driven), puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales. También puedes subirla a la página o al aula virtual de tu clase.',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Soluciones en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',

    kicker: 'Ficha PRISM',
    title: 'El camino de la luz',
    subtitle: 'Reflexión · Espejo semitransparente · Prisma · Mezcla de luz',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz sale de cada fuente (la caja cuadrada) en la dirección de su flechita.',
      'Con cada toque, un espejo, espejo semitransparente o prisma gira 90° en el sentido de las agujas del reloj. Los cristales y las fuentes no se mueven.',
      'El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado en su interior.',
    ],
    legendH: 'Símbolos',
    legend: {
      source: 'Fuente de luz',
      white: 'Fuente de luz blanca',
      mirror: 'Espejo',
      splitter: 'Espejo semitransparente',
      prism: 'Prisma',
      crystal: 'Cristal',
      r: 'rojo',
      g: 'verde',
      b: 'azul',
    },
    task: 'Rodea las piezas que hay que girar y dibuja con lápiz el camino de la luz.',
    boards: [
      { name: 'Reflexión', goal: 'Lleva la luz azul hasta el cristal azul.', taps: 'Bastan dos giros.', hint: 'Un espejo ya está bien colocado.' },
      { name: 'Espejo semitransparente', extra: true, goal: 'Enciende los tres cristales rojos con un solo haz rojo.', taps: 'Bastan tres giros.', hint: 'El espejo semitransparente deja pasar la luz y a la vez la refleja.' },
      { name: 'Prisma', extra: true, goal: 'Separa la luz blanca con el prisma para encender el cristal verde y el rojo.', taps: 'Bastan dos giros.', hint: 'La luz blanca solo se separa si entra por la base ancha del prisma.' },
      { name: 'Mezcla de luz', goal: 'El cristal cian (□○) necesita luz verde y luz azul a la vez.', taps: 'Bastan dos giros.', hint: 'No olvides el cristal verde (□).' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 3, 22, 49 y 92 de la app PRISM.',

    page2H: 'La física escondida en los tableros',
    concepts: [
      {
        h: 'Reflexión',
        body: 'La luz que llega inclinada a un espejo rebota hacia el otro lado. El periscopio usa dos espejos para desviar la luz dos veces y así ver por encima de un muro.',
        q: 'En el tablero 1, ¿cuántas veces se desvió la luz antes de llegar al cristal? ¿Cuántos grados cambió de dirección cada vez?',
        lines: 2,
        preview: {
          h: 'Avance de ESO',
          body: 'El ángulo que forma la luz que llega con la recta perpendicular al espejo (la normal), o ángulo de incidencia, es igual al que forma la luz que sale (ángulo de reflexión). Por eso un espejo a 45° desvía la luz 90°.',
        },
      },
      {
        h: 'Espejo semitransparente',
        extra: true,
        body: 'Si se cubre un vidrio con una capa finísima de plata, la mitad de la luz pasa y la otra mitad se refleja. Es una pieza clave de LIGO, el instrumento que detectó por primera vez las ondas gravitacionales.',
        q: 'En el tablero 2, ¿qué fracción de la luz inicial llega a los cristales E3, C2 y A5? (Sin contar la luz que absorbe el vidrio.)',
        blanks: ['E3', 'C2', 'A5'],
      },
      {
        h: 'Prisma',
        extra: true,
        body: 'La luz blanca es una mezcla de colores. Al atravesar un prisma, cada color se desvía de forma distinta y se separan: el rojo es el que menos, y el azul y el violeta, los que más. Con este experimento Newton demostró que la luz blanca es la suma de muchos colores. El juego lo simplifica en tres haces: rojo, verde y azul.',
        q: 'En el tablero 3, ¿adónde fue la luz azul? Si hubiera otro cristal azul, ¿en qué casilla tendría que estar para encenderse?',
        lines: 2,
      },
      {
        h: 'Mezcla de luz',
        body: 'La pintura se oscurece al mezclarla, pero la luz se aclara al superponerla. La pantalla del móvil forma todos los colores solo con puntitos rojos, verdes y azules.',
        q: '¿Qué color se obtiene al superponer estas luces?',
        table: [
          ['rojo + verde', ''],
          ['rojo + azul', ''],
          ['verde + azul', ''],
          ['rojo + verde + azul', ''],
        ],
        q2: 'Con pintura, amarillo y azul dan verde. ¿Y si superponemos luz amarilla y luz azul?',
        lines: 1,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador a los 14 niveles del capítulo 1 (el juego está en inglés).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'Se relaciona con 5.º y 6.º de primaria (la luz y sus propiedades) y con Física y Química de ESO. El espejo semitransparente y el prisma son de ampliación.',
    license: 'CC BY-NC 4.0: citando la fuente (PRISM, A Driven), se puede compartir y adaptar libremente sin fines comerciales.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de soluciones',
    beamLegend: { white: 'luz blanca', r: 'rojo', g: 'verde', b: 'azul', tap: 'número de giros' },
    answers: [
      { taps: 'Gira A3 y C5 una vez cada uno. Deja C3 como está.', path: 'La luz sube en C5, gira a la izquierda en C3 y vuelve a subir en A3 hasta el cristal de A1.' },
      { taps: 'Gira A4, C4 y D4 una vez cada uno. Deja D3 como está.', path: 'En el espejo semitransparente de D3 la luz se divide en dos y un haz va a E3. El otro gira a la izquierda en el espejo de D4, se divide de nuevo en el espejo semitransparente de C4 y llega a C2 y (pasando por el espejo de A4) a A5.' },
      { taps: 'Gira D4 y D5 una vez cada uno. Deja C5 como está.', path: 'El espejo de C5 envía la luz blanca a la base del prisma. El rojo sigue recto hasta F5, el verde sale hacia arriba y el espejo de D4 lo desvía a F4, y el azul sale del tablero por abajo.' },
      { taps: 'Gira D3 y F4 una vez cada uno. Deja D1 y E4 como están.', path: 'La luz verde de la fuente de arriba a la derecha se divide en el espejo semitransparente de D1: un haz va al cristal de A1 y el otro baja al espejo de D3, que lo envía a F3. La luz azul pasa por los espejos de E4 y F4 y llega al mismo F3: juntas dan cian.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Se desvió tres veces, 90° cada vez.',
      '2. E3 recibe la mitad; C2 y A5, un cuarto cada uno. Cada vez que pasa por un espejo semitransparente, la luz se reparte en dos mitades.',
      '3. Salió del tablero por abajo. Un cristal azul en D6 se habría encendido.',
      '4. Amarillo, magenta, cian, blanco. La luz amarilla y la azul dan blanco, porque la luz amarilla ya contiene rojo y verde.',
    ],
  },

  fr: {
    pageTitle: 'Le chemin de la lumière : fiche d’optique à imprimer (réflexion, prisme, synthèse de la lumière)',
    navLabel: 'Fiche à imprimer : Le chemin de la lumière',
    desc: 'Fiche d’optique gratuite à imprimer, conçue avec quatre grilles de PRISM, un jeu de puzzles de lumière. On y résout au crayon la réflexion sur un miroir, le miroir semi-réfléchissant, le prisme et la synthèse additive de la lumière. Impression en noir et blanc, corrigé séparé. Pour le CM2, la 6e et le collège.',
    meta: 'CM2, 6e · collège · 2 pages A4 + corrigé d’1 page · Matériel : un crayon',
    intro: [
      'Deux pages A4 (recto verso) pour les élèves et un corrigé d’une page pour l’enseignant. Au recto, on résout au crayon quatre grilles du jeu PRISM ; au verso, des questions font ressortir la physique cachée dans ces grilles.',
      'La fiche fonctionne en noir et blanc : chaque couleur de lumière est aussi marquée par une forme (rouge △, vert □, bleu ○).',
      'En lien avec le cycle 3 (Sciences et technologie : propagation de la lumière) et le cycle 4 (Physique-chimie, « Des signaux pour observer et communiquer » : lumière, couleurs). La loi de la réflexion et la dispersion par un prisme sont étudiées en seconde ; le miroir semi-réfléchissant et le prisme sont des approfondissements.',
      'Sous licence CC BY-NC 4.0 : en citant la source (PRISM, A Driven), vous pouvez l’imprimer, la copier, la partager et l’adapter librement à des fins non commerciales. Vous pouvez aussi la publier sur l’espace numérique de votre classe.',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé et les explications →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',

    kicker: 'Fiche PRISM',
    title: 'Le chemin de la lumière',
    subtitle: 'Réflexion · Miroir semi-réfléchissant · Prisme · Synthèse de la lumière',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière sort de chaque source (la boîte carrée) dans la direction de sa petite flèche.',
      'À chaque appui, un miroir, un miroir semi-réfléchissant ou un prisme tourne de 90° dans le sens des aiguilles d’une montre. Les cristaux et les sources ne bougent pas.',
      'La grille est résolue quand chaque cristal (hexagone) reçoit une lumière de la couleur dessinée à l’intérieur.',
    ],
    legendH: 'Légende',
    legend: {
      source: 'Source lumineuse',
      white: 'Source de lumière blanche',
      mirror: 'Miroir',
      splitter: 'Miroir semi-réfléchissant',
      prism: 'Prisme',
      crystal: 'Cristal',
      r: 'rouge',
      g: 'vert',
      b: 'bleu',
    },
    task: 'Entourez les pièces à tourner, puis tracez au crayon le chemin de la lumière.',
    boards: [
      { name: 'Réflexion', goal: 'Envoyez la lumière bleue jusqu’au cristal bleu.', taps: 'Il faut deux rotations.', hint: 'Un miroir est déjà bien placé.' },
      { name: 'Miroir semi-réfléchissant', extra: true, goal: 'Allumez les trois cristaux rouges avec un seul faisceau rouge.', taps: 'Il faut trois rotations.', hint: 'Un miroir semi-réfléchissant laisse passer la lumière et la réfléchit en même temps.' },
      { name: 'Prisme', extra: true, goal: 'Décomposez la lumière blanche avec le prisme pour allumer le cristal vert et le cristal rouge.', taps: 'Il faut deux rotations.', hint: 'La lumière blanche ne se décompose que si elle entre par la base épaisse du prisme.' },
      { name: 'Synthèse de la lumière', goal: 'Le cristal cyan (□○) doit recevoir à la fois de la lumière verte et de la lumière bleue.', taps: 'Il faut deux rotations.', hint: 'N’oubliez pas le cristal vert (□).' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 3, 22, 49 et 92 de l’application PRISM.',

    page2H: 'La physique cachée dans les grilles',
    concepts: [
      {
        h: 'Réflexion',
        body: 'Une lumière qui arrive en biais sur un miroir rebondit de l’autre côté. Le périscope utilise deux miroirs pour dévier deux fois la lumière et voir par-dessus un mur.',
        q: 'Dans la grille 1, combien de fois la lumière a-t-elle changé de direction avant d’atteindre le cristal ? De combien de degrés à chaque fois ?',
        lines: 2,
        preview: {
          h: 'Pour aller plus loin (seconde)',
          body: 'L’angle entre la lumière qui arrive et la droite perpendiculaire au miroir (la normale), ou angle d’incidence, est égal à l’angle de la lumière qui repart (angle de réflexion). Voilà pourquoi un miroir à 45° dévie la lumière de 90°.',
        },
      },
      {
        h: 'Miroir semi-réfléchissant',
        extra: true,
        body: 'Si l’on dépose une couche très fine d’argent sur du verre, la moitié de la lumière passe et l’autre moitié est réfléchie. C’est une pièce essentielle de LIGO, l’instrument qui a détecté les premières ondes gravitationnelles.',
        q: 'Dans la grille 2, quelle fraction de la lumière de départ atteint les cristaux E3, C2 et A5 ? (On néglige la lumière absorbée par le verre.)',
        blanks: ['E3', 'C2', 'A5'],
      },
      {
        h: 'Prisme',
        extra: true,
        body: 'La lumière blanche est un mélange de couleurs. En traversant un prisme, chaque couleur est déviée différemment et elles se séparent : le rouge le moins, le bleu et le violet le plus. Newton a montré ainsi que la lumière blanche est la somme de plusieurs couleurs. Le jeu simplifie en trois faisceaux : rouge, vert et bleu.',
        q: 'Dans la grille 3, où est passée la lumière bleue ? S’il y avait un autre cristal bleu, dans quelle case faudrait-il le placer pour qu’il s’allume ?',
        lines: 2,
      },
      {
        h: 'Synthèse de la lumière',
        body: 'La peinture devient plus sombre quand on la mélange, mais la lumière devient plus claire quand on la superpose. L’écran d’un téléphone crée toutes les couleurs avec de minuscules points rouges, verts et bleus.',
        q: 'Quelle couleur obtient-on en superposant ces lumières ?',
        table: [
          ['rouge + vert', ''],
          ['rouge + bleu', ''],
          ['vert + bleu', ''],
          ['rouge + vert + bleu', ''],
        ],
        q2: 'En peinture, jaune et bleu donnent du vert. Et une lumière jaune superposée à une lumière bleue ?',
        lines: 1,
      },
    ],
    qrH: 'Essayer sans l’application',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur aux 14 niveaux du chapitre 1 (le jeu est en anglais).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'En lien avec le cycle 3 (lumière) et le cycle 4 (Physique-chimie : lumière, couleurs). Miroir semi-réfléchissant et prisme : approfondissement (le prisme est vu en seconde).',
    license: 'CC BY-NC 4.0 : partage et adaptation libres à des fins non commerciales, en citant la source (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé et explications',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { white: 'lumière blanche', r: 'rouge', g: 'vert', b: 'bleu', tap: 'nombre de rotations' },
    answers: [
      { taps: 'Tournez A3 et C5 une fois chacun. Laissez C3 tel quel.', path: 'La lumière monte en C5, part à gauche en C3 puis remonte en A3 jusqu’au cristal en A1.' },
      { taps: 'Tournez A4, C4 et D4 une fois chacun. Laissez D3 tel quel.', path: 'Le miroir semi-réfléchissant en D3 divise la lumière en deux et un faisceau va en E3. L’autre est dévié vers la gauche par le miroir en D4, se divise de nouveau au miroir semi-réfléchissant en C4 et atteint C2 et (par le miroir en A4) A5.' },
      { taps: 'Tournez D4 et D5 une fois chacun. Laissez C5 tel quel.', path: 'Le miroir en C5 envoie la lumière blanche dans la base du prisme. Le rouge va tout droit en F5, le vert part vers le haut et le miroir en D4 le dévie vers F4, et le bleu sort de la grille par le bas.' },
      { taps: 'Tournez D3 et F4 une fois chacun. Laissez D1 et E4 tels quels.', path: 'La lumière verte de la source en haut à droite se divise au miroir semi-réfléchissant en D1 : un faisceau va au cristal en A1, l’autre descend au miroir en D3, qui l’envoie en F3. La lumière bleue passe par les miroirs en E4 et F4 et atteint le même F3 : ensemble, elles donnent du cyan.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Trois fois, de 90° à chaque fois.',
      '2. E3 reçoit la moitié ; C2 et A5, un quart chacun. À chaque passage par un miroir semi-réfléchissant, la lumière est partagée en deux.',
      '3. Elle est sortie de la grille par le bas. Un cristal bleu en D6 se serait allumé.',
      '4. Jaune, magenta, cyan, blanc. Une lumière jaune et une lumière bleue donnent du blanc, car la lumière jaune contient déjà du rouge et du vert.',
    ],
  },
};

export default {
  slug: 'path-of-light',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-03',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. */
  legendCells: {
    source: [3, 'A', 5],
    white: [49, 'C', 1],
    mirror: [3, 'C', 3],
    splitter: [22, 'D', 3],
    prism: [49, 'D', 5],
    crystal: [3, 'A', 1],
  },
  text: TEXT,
};
