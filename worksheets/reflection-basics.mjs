/**
 * 학습지 A1 「거울로 빛 보내기」(`/worksheets/reflection-basics/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 첫 장: 1챕터 「반사」 기초. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 1, 2, 4, 5번 판(1챕터에서 가장 쉬운 넷. 3번은 「빛의 길 찾기」가 이미 썼고, 6~9번은 A2,
 * 10~14번은 A3 몫이다). prism 저장소 `tools/make-worksheet-boards.ts --sheet reflection-basics
 * --site ../prism-site`가 엔진으로 그리고 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다.
 * 아래 문구의 길 설명은 정답 그림(`<id>-answer.svg`)을 보고 적었다.
 *   1번: A4 광원 → C4 「/」에서 위로 → C2 「\」에서 왼쪽으로 → A2 결정. 두 번 꺾임.
 *        돌리기 전에는 C4 「\」가 빛을 아래로 보내 판 밖으로 나간다.
 *   2번: A5 광원 → D5 「/」에서 위로 → D2 「\」에서 왼쪽으로 → A2 결정. 두 번 꺾임.
 *   4번: E3 광원(왼쪽으로) → A3 「/」에서 아래로 → A4 「\」에서 오른쪽으로 → C4 「\」에서 아래로 → C5. 세 번.
 *   5번: A3 광원 → D3 「\」에서 아래로 → D5 「/」에서 왼쪽으로 → C5 「\」에서 위로 → C3 빈칸을
 *        가로질러 → C1 결정. 세 번 꺾이고 C3에서 자기 길과 엇갈린다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * - 초5~6 [6과02-02]: 빛의 직진·반사 현상. 각도 규칙은 다루지 않으므로 문항은 「어느 쪽으로
 *   꺾이나」만 묻는다. 입사각 = 반사각은 중학교 [9과10-01]이라 「중학교 미리 보기」로만 둔다.
 * - 영어판: NGSS 4-PS4-2, 영국 KS2 Light(Year 3, Year 6)에 「connects to」로만 잇는다.
 * - 성취기준 원문 문장은 옮기지 않았다.
 *
 * ## 삽화
 * 새로 만들지 않았다. 삽화 창고(prism 저장소 worksheet/art/library.json)의
 * `law-of-reflection-flashlight`(법선과 같은 크기의 두 각)를 2번 문항 「중학교 미리 보기」 위에 다시 쓴다.
 * 머리 그림(optical-bench-overview)은 반투명 거울과 프리즘이 그려져 있어 이 학습지에는 쓰지 않는다.
 *
 * ## 쓰지 않은 것
 * 가격. 뒷면 문항과 힌트, 풀이는 「빛의 길 찾기」와 개념 페이지 「빛의 반사」의 문장을 되풀이하지
 * 않고 새로 썼다. 「푸는 방법」의 규칙 문장과 화면 머리말(버튼, 이용 허락, 저작권)은 학습지마다 같은
 * 공통 틀이라 「빛의 길 찾기」와 거의 같다(11/18 검수에서 짚음). 두 빛줄기가 엇갈려도 서로 방해하지
 * 않는다는 내용(4번 문항)은 실제 빛의 성질이고, 게임에서도 빈칸에서 엇갈린 빛은 그대로 지나간다.
 *
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 문단·판·문항·답 수는 ko와 같다. 교육과정은 일본 小3
 *   「光と音の性質」(반사는 小3)·中1「光と音」, 중국 小学科学「光」·初中物理八年级「光的反射」에
 *   「つながります/对应」으로만 이었다. 그래서 level은 ja 「小学校3〜6年」, zh 「小学中高年级」.
 */

const BOARDS = [
  { id: 1, chapter: 1, taps: { C4: 1 } },
  { id: 2, chapter: 1, taps: { D2: 1, D5: 1 } },
  { id: 4, chapter: 1, taps: { A4: 1, C4: 1 } },
  { id: 5, chapter: 1, taps: { D3: 1, D5: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '거울로 빛 보내기: 빛의 반사 기초 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 거울로 빛 보내기',
    desc: '빛의 반사를 처음 배우는 학생을 위한 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM 1챕터의 판 네 개에서 거울을 돌려 빛을 결정까지 보내고, 빛이 곧게 나아가다 거울에서 꺾이는 모습을 연필로 그려 봅니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '거울만 나오는 가장 쉬운 판들 가운데 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 거울을 돌려 빛을 결정까지 보내고, 뒷면에서는 빛이 곧게 나아가는 것과 거울에서 꺾이는 것을 질문으로 확인합니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(초록 □, 파랑 ○).',
      '초등 5~6학년 「빛의 성질」 단원에서 빛의 직진과 반사를 배운 뒤에 쓰기 좋습니다(2022 개정 [6과02-02] 관련). 뒷면의 「중학교 미리 보기」 한 칸은 중학교 「빛과 파동」의 반사 법칙을 소개합니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 반사',

    kicker: 'PRISM 학습지 · 반사 기초',
    title: '거울로 빛 보내기',
    subtitle: '빛의 직진과 반사',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 빛이 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아갑니다.',
      '거울을 한 번 돌리면 90도 돌아가서 「/」 모양과 「\\」 모양이 서로 바뀝니다. 결정과 광원은 움직이지 않습니다.',
      '결정(육각형)에 그 안에 그려진 색의 빛이 닿으면 풀린 것입니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', crystal: '결정', g: '초록', b: '파랑' },
    task: '먼저 빛의 길을 눈으로 따라간 다음, 돌려야 할 거울에 동그라미를 치고 길을 연필로 그리세요.',
    boards: [
      { name: '거울 하나 돌리기', goal: '파란 빛(○)을 파란 결정까지 보내세요.', taps: '한 번 돌리면 됩니다.', hint: '지금 빛이 어디로 가는지부터 그려 보세요.' },
      { name: '두 번 꺾기', goal: '파란 빛이 거울 두 개를 거쳐 결정에 닿게 하세요.', taps: '두 번 돌리면 됩니다.', hint: '빛이 먼저 만나는 거울부터 생각합니다.' },
      { name: '맞는 거울 찾기', goal: '파란 빛을 아래쪽 결정까지 보내세요.', taps: '두 번 돌리면 됩니다.', hint: '거울 세 개 가운데 하나는 돌리지 않습니다.' },
      { name: '길을 가로질러', goal: '초록 빛(□)을 초록 결정까지 보내세요.', taps: '두 번 돌리면 됩니다.', hint: '빛은 자기가 지나온 길을 가로질러 갈 수 있습니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 1, 2, 4, 5번 판입니다. 브라우저 체험판에서도 풀 수 있습니다.',

    page2H: '빛은 곧게 가다가 거울에서 꺾입니다',
    concepts: [
      {
        h: '빛은 곧게 나아갑니다',
        body: '손전등을 켜면 빛은 휘지 않고 똑바로 뻗어 갑니다. 그래서 물체 뒤에는 그림자가 생깁니다. 판에서도 빛은 거울이나 결정을 만나기 전까지 한 줄로 곧게 갑니다.',
        q: '1번 판에서 거울을 돌리기 전에는 빛이 어디로 갔나요? 빛의 길을 말로 써 보세요.',
        lines: 3,
      },
      {
        h: '거울은 빛의 방향을 바꿉니다',
        body: '빛이 거울에 닿으면 튕겨 나와 다른 쪽으로 갑니다. 이것을 빛의 반사라고 합니다. 판의 거울은 기운 방향에 따라 빛을 보내는 쪽이 다릅니다.',
        q: '빛은 어느 쪽으로 꺾일까요? 위, 아래 가운데 골라 쓰세요.',
        sign: '→',
        artTall: true,
        table: [
          ['오른쪽으로 가던 빛이 「/」 거울을 만나면', ''],
          ['오른쪽으로 가던 빛이 「\\」 거울을 만나면', ''],
          ['왼쪽으로 가던 빛이 「/」 거울을 만나면', ''],
          ['왼쪽으로 가던 빛이 「\\」 거울을 만나면', ''],
        ],
        preview: {
          h: '중학교 미리 보기',
          body: '거울면에 수직으로 세운 선을 법선이라고 합니다. 들어오는 빛과 법선 사이의 각(입사각)은 나가는 빛과 법선 사이의 각(반사각)과 늘 같습니다. 위 그림에 표시한 두 각이 같은 크기입니다.',
        },
      },
      {
        h: '꺾인 횟수 세기',
        body: '빛이 거울을 한 번 만날 때마다 길이 한 번 꺾입니다.',
        q: '풀린 판에서 빛은 결정에 닿을 때까지 몇 번 꺾였나요?',
        blanks: ['2번 판', '3번 판', '4번 판'],
        q2: '풀린 3번 판에서 A3 거울을 한 번 돌리면 빛은 어디로 갈까요?',
        lines: 2,
      },
      {
        h: '엇갈려도 제 길을 갑니다',
        body: '손전등 두 개의 빛을 서로 엇갈리게 비춰도, 두 빛은 부딪혀 튕기지 않고 각자 가던 길을 그대로 갑니다.',
        q: '4번 판에서 빛은 자기가 지나온 길을 한 번 가로지릅니다. 어느 칸에서 가로지르나요? 그 칸에서 빛의 방향이 바뀌었나요?',
        lines: 2,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 이 학습지의 판이 들어 있는 1챕터 14판을 브라우저에서 바로 풀 수 있습니다.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '초등 5~6학년 「빛의 성질」 단원과 함께 쓸 수 있습니다. 「중학교 미리 보기」는 중학교 「빛과 파동」 단원의 내용입니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'C4를 한 번 돌립니다. C2는 그대로 둡니다.', path: '오른쪽으로 가던 빛이 C4에서 위로, C2에서 왼쪽으로 꺾여 A2 결정에 닿습니다.' },
      { taps: 'D2와 D5를 한 번씩 돌립니다.', path: '빛은 D5에서 위로 꺾여 올라가고, D2에서 왼쪽으로 꺾여 A2 결정에 닿습니다.' },
      { taps: 'A4와 C4를 한 번씩 돌립니다. A3은 그대로 둡니다.', path: '왼쪽으로 가던 빛이 A3에서 아래로, A4에서 오른쪽으로, C4에서 다시 아래로 꺾여 C5 결정에 닿습니다.' },
      { taps: 'D3과 D5를 한 번씩 돌립니다. C5는 그대로 둡니다.', path: '빛은 D3에서 아래로, D5에서 왼쪽으로, C5에서 위로 꺾입니다. 올라가면서 C3을 가로질러 C1 결정에 닿습니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 광원에서 오른쪽으로 곧게 가다가 C4 거울에서 아래로 꺾여 판 밖으로 나갔습니다.',
      '2. 차례로 위, 아래, 아래, 위.',
      '3. 2번 판 두 번, 3번 판 세 번, 4번 판 세 번. A3 거울을 돌리면 빛은 A3에서 위로 꺾여 판 밖으로 나갑니다.',
      '4. C3에서 가로지릅니다. 방향은 바뀌지 않았습니다. 빛은 거울을 만날 때만 꺾였습니다.',
    ],
  },

  en: {
    pageTitle: 'Steering Light with Mirrors: a printable reflection worksheet for beginners',
    navLabel: 'Printable worksheet: Steering Light with Mirrors',
    desc: 'A free printable worksheet for a first lesson on reflection. Students turn mirrors on four boards from chapter 1 of PRISM, a light puzzle by A Driven, and draw how light travels straight, then turns. Black and white, with an answer key.',
    level: 'Ages 9 to 12',
    meta: 'Ages 9 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four of the easiest boards in the game, with mirrors and nothing else. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students turn mirrors to send light to a crystal. On the back, short questions check two ideas: light travels in straight lines, and a mirror changes its direction.',
      'It works on a black and white printer: every color of light is also marked with a shape (green □, blue ○).',
      'For ages about 9 to 12, after a first lesson on how light travels and reflects. Connects to NGSS 4-PS4-2 (US) and KS2 Light (England). One “Going further” box on the back introduces the law of reflection.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: reflection of light',

    kicker: 'PRISM worksheet · Reflection basics',
    title: 'Steering Light with Mirrors',
    subtitle: 'Straight lines and reflection',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Light leaves the source (the square box) in the direction of its small arrow. It keeps going straight until it meets something.',
      'Each tap turns a mirror 90 degrees, so it swaps between a “/” shape and a “\\” shape. Crystals and sources never move.',
      'The board is solved when the crystal (hexagon) receives light of the color drawn inside it.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', crystal: 'Crystal', g: 'green', b: 'blue' },
    task: 'Follow the light with your eyes first. Then circle the mirrors you would turn and draw the path in pencil.',
    boards: [
      { name: 'Turn one mirror', goal: 'Send the blue light (○) to the blue crystal.', taps: 'It takes one tap.', hint: 'Start by drawing where the light goes right now.' },
      { name: 'Two bends', goal: 'Make the blue light reach the crystal by way of both mirrors.', taps: 'It takes two taps.', hint: 'Think about the mirror the light meets first.' },
      { name: 'Find the right mirrors', goal: 'Send the blue light to the crystal at the bottom.', taps: 'It takes two taps.', hint: 'One of the three mirrors should not be turned.' },
      { name: 'Across its own path', goal: 'Send the green light (□) to the green crystal.', taps: 'It takes two taps.', hint: 'Light is allowed to cross a path it has already taken.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 1, 2, 4 and 5 of the PRISM app. You can also play them in the browser demo.',

    page2H: 'Light goes straight, then bends at a mirror',
    concepts: [
      {
        h: 'Light travels in straight lines',
        body: 'Switch on a flashlight and the beam does not curve. It goes straight ahead, which is why a shadow forms behind an object. On the boards, light also runs in one straight line until it meets a mirror or a crystal.',
        q: 'On board 1, where did the light go before you turned a mirror? Describe its path in words.',
        lines: 3,
      },
      {
        h: 'A mirror changes the direction of light',
        body: 'When light hits a mirror it bounces off and heads a different way. This is called reflection. On the boards, the way a mirror leans decides where it sends the light.',
        q: 'Which way does the light go next? Write “up” or “down”.',
        sign: '→',
        artTall: true,
        table: [
          ['Light heading right meets a “/” mirror', ''],
          ['Light heading right meets a “\\” mirror', ''],
          ['Light heading left meets a “/” mirror', ''],
          ['Light heading left meets a “\\” mirror', ''],
        ],
        preview: {
          h: 'Going further',
          body: 'A line drawn at right angles to a mirror is called the normal. The angle between the incoming light and the normal always equals the angle between the outgoing light and the normal. The two angles marked in the picture above are the same size.',
        },
      },
      {
        h: 'Count the bends',
        body: 'Every time the light meets a mirror, its path bends once.',
        q: 'On the solved boards, how many times did the light bend before it reached the crystal?',
        blanks: ['Board 2', 'Board 3', 'Board 4'],
        q2: 'On the solved board 3, where would the light go if you turned the A3 mirror once?',
        lines: 2,
      },
      {
        h: 'Crossing beams carry on',
        body: 'Shine two flashlights so that their beams cross. The beams do not bump into each other. Each one carries on along its own path.',
        q: 'On board 4, the light crosses its own earlier path once. In which cell? Did the light change direction there?',
        lines: 2,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play chapter 1 (14 levels, including the boards on this sheet) in the browser.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'For ages about 9 to 12. Connects to NGSS 4-PS4-2 and KS2 Light. The “Going further” box is for older students.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn C4 once. Leave C2 alone.', path: 'The light heading right turns up at C4 and left at C2, reaching the crystal at A2.' },
      { taps: 'Turn D2 and D5 once each.', path: 'The light turns up at D5, climbs the column, and turns left at D2 to reach the crystal at A2.' },
      { taps: 'Turn A4 and C4 once each. Leave A3 alone.', path: 'The light heading left turns down at A3, right at A4 and down again at C4, reaching the crystal at C5.' },
      { taps: 'Turn D3 and D5 once each. Leave C5 alone.', path: 'The light turns down at D3, left at D5 and up at C5. On its way up it crosses C3 and reaches the crystal at C1.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. It went straight to the right from the source, turned down at the C4 mirror and left the board at the bottom.',
      '2. In order: up, down, down, up.',
      '3. Board 2: twice. Board 3: three times. Board 4: three times. With the A3 mirror turned, the light turns up at A3 and leaves the board at the top.',
      '4. In cell C3. It did not change direction there. The light only bent where it met a mirror.',
    ],
  },

  ja: {
    pageTitle: '鏡で光を送ろう：光の反射の基本 学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：鏡で光を送ろう',
    desc: '光の反射をはじめて学ぶ子ども向けの、無料で印刷できる学習プリントです。A Drivenの光のパズルゲームPRISM第1章の盤面4つで鏡を回して光を結晶まで届け、まっすぐ進んだ光が鏡で曲がるようすを鉛筆でかきます。白黒印刷対応、解答つき。',
    level: '小学校3〜6年',
    meta: '小学校3〜6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      '鏡だけが出てくるいちばんやさしい盤面から4つを選んでつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1ページです。表では鏡を回して光を結晶まで届け、裏では光がまっすぐ進むことと鏡で曲がることを問いで確かめます。',
      '白黒で印刷しても解けます。光の色は形でも示しています（緑□、青○）。',
      '小学校3年「光と音の性質」で、光がまっすぐ進むことや鏡ではね返ることを学んだあとに使うのに向いています。裏面の「中学校で学ぶこと」の欄は、中学校1年「光と音」の反射の法則を紹介しています。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説ページ：光の反射',

    kicker: 'PRISM 学習プリント · 反射の基本',
    title: '鏡で光を送ろう',
    subtitle: '光の直進と反射',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から、小さな矢印の向きに光が出ます。光は何かに当たるまでまっすぐ進みます。',
      '鏡を1回回すと90度回り、「/」の形と「\\」の形が入れかわります。結晶と光源は動きません。',
      '結晶（六角形）に、中にかかれた色の光が届けばクリアです。',
    ],
    legendH: '記号',
    legend: { source: '光源', mirror: '鏡', crystal: '結晶', g: '緑', b: '青' },
    task: 'まず光の道すじを目でたどってから、回す鏡を○で囲み、道すじを鉛筆でかきましょう。',
    boards: [
      { name: '鏡を1枚回す', goal: '青い光（○）を青い結晶まで届けましょう。', taps: '1回回せばできます。', hint: 'いま光がどこへ行くかを、先にかいてみましょう。' },
      { name: '2回曲げる', goal: '青い光が2枚の鏡を通って結晶に届くようにしましょう。', taps: '2回回せばできます。', hint: '光が最初に当たる鏡から考えます。' },
      { name: '正しい鏡をさがす', goal: '青い光を下の結晶まで届けましょう。', taps: '2回回せばできます。', hint: '3枚の鏡のうち1枚は回しません。' },
      { name: '道すじを横切って', goal: '緑の光（□）を緑の結晶まで届けましょう。', taps: '2回回せばできます。', hint: '光は、自分が通ってきた道すじを横切ることができます。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの1、2、4、5面です。ブラウザの体験版でも解けます。',

    page2H: '光はまっすぐ進み、鏡で曲がります',
    concepts: [
      {
        h: '光はまっすぐ進む',
        body: '懐中電灯をつけると、光は曲がらずにまっすぐのびます。だから物の後ろにかげができます。盤面でも、光は鏡や結晶に当たるまで一直線に進みます。',
        q: '1番の盤面で、鏡を回す前、光はどこへ行きましたか？光の道すじを言葉で書きましょう。',
        lines: 3,
      },
      {
        h: '鏡は光の向きを変える',
        body: '光は鏡に当たると、はね返ってほかの向きへ進みます。これを光の反射といいます。盤面の鏡は、かたむいている向きによって、光を送る方向がちがいます。',
        q: '光はどちらへ曲がるでしょう？「上」か「下」で答えましょう。',
        sign: '→',
        artTall: true,
        table: [
          ['右へ進む光が「/」の鏡に当たると', ''],
          ['右へ進む光が「\\」の鏡に当たると', ''],
          ['左へ進む光が「/」の鏡に当たると', ''],
          ['左へ進む光が「\\」の鏡に当たると', ''],
        ],
        preview: {
          h: '中学校で学ぶこと',
          body: '鏡の面に垂直に立てた線を法線といいます。入ってくる光と法線の間の角（入射角）は、出ていく光と法線の間の角（反射角）といつも等しくなります。上の図にしるした2つの角は同じ大きさです。',
        },
      },
      {
        h: '曲がった回数を数える',
        body: '光が鏡に1回当たるごとに、道すじは1回曲がります。',
        q: '解いた盤面で、光は結晶に届くまでに何回曲がりましたか？',
        blanks: ['2番', '3番', '4番'],
        q2: '解いた3番の盤面で、A3の鏡を1回回すと、光はどこへ行くでしょう？',
        lines: 2,
      },
      {
        h: '交差してもそのまま進む',
        body: '2つの懐中電灯の光を交差させても、2本の光はぶつかってはね返ったりせず、それぞれの道をそのまま進みます。',
        q: '4番の盤面で、光は自分が通ってきた道すじを1回横切ります。どのマスで横切りますか？そのマスで光の向きは変わりましたか？',
        lines: 2,
      },
    ],
    qrH: 'アプリなしでためす',
    qrBody: 'スマートフォンのカメラで読み取ると、このプリントの盤面が入った第1章の14面を、ブラウザですぐに解けます。',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '小学校3年「光と音の性質」の学習につながります。「中学校で学ぶこと」は中学校1年「光と音」の内容です。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'C4を1回回します。C2はそのままです。', path: '右へ進む光がC4で上へ、C2で左へ曲がって、A2の結晶に届きます。' },
      { taps: 'D2とD5を1回ずつ回します。', path: '光はD5で上へ曲がってのぼり、D2で左へ曲がって、A2の結晶に届きます。' },
      { taps: 'A4とC4を1回ずつ回します。A3はそのままです。', path: '左へ進む光がA3で下へ、A4で右へ、C4でまた下へ曲がって、C5の結晶に届きます。' },
      { taps: 'D3とD5を1回ずつ回します。C5はそのままです。', path: '光はD3で下へ、D5で左へ、C5で上へ曲がります。のぼる途中でC3を横切り、C1の結晶に届きます。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 光源から右へまっすぐ進み、C4の鏡で下へ曲がって、盤面の外へ出ました。',
      '2. 順に、上、下、下、上。',
      '3. 2番は2回、3番は3回、4番は3回。A3の鏡を回すと、光はA3で上へ曲がって盤面の外へ出ます。',
      '4. C3で横切ります。向きは変わりませんでした。光が曲がったのは鏡に当たったときだけです。',
    ],
  },

  'zh-Hans': {
    pageTitle: '用镜子送光：光的反射入门学习单（可打印）',
    navLabel: '可打印学习单：用镜子送光',
    desc: '给第一次学习光的反射的学生准备的免费可打印学习单。在 A Driven 的光线解谜游戏 PRISM 第 1 章的 4 个关卡里转动镜子，把光送到结晶，再用铅笔画出光沿直线传播、遇到镜子转弯的样子。适合黑白打印，附答案。',
    level: '小学中高年级',
    meta: '小学中高年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '从只有镜子的最简单关卡中选了 4 关做成的学习单：A4 一张（正反 2 页），加上给老师的答案 1 页。正面转动镜子把光送到结晶，背面用问题确认光沿直线传播、遇到镜子会转弯。',
      '黑白打印也能做。光的颜色同时用形状标出（绿 □，蓝 ○）。',
      '适合在小学科学学过“光沿直线传播、光遇到物体会反射”之后使用。背面的“初中预习”一栏介绍初中物理八年级“光的反射”中的反射定律。',
      '以 CC BY-NC 4.0 许可公开。注明出处（PRISM，A Driven），即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：光的反射',

    kicker: 'PRISM 学习单 · 反射入门',
    title: '用镜子送光',
    subtitle: '光的直线传播与反射',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '光从光源（方形盒子）沿小箭头的方向射出，碰到东西之前一直沿直线传播。',
      '镜子每转一次转 90 度，在“/”和“\\”两种形状之间切换。结晶和光源不能动。',
      '结晶（六边形）收到与里面所画颜色相同的光，就过关了。',
    ],
    legendH: '图例',
    legend: { source: '光源', mirror: '镜子', crystal: '结晶', g: '绿', b: '蓝' },
    task: '先用眼睛跟着光走一遍，再把要转的镜子圈出来，用铅笔画出光的路径。',
    boards: [
      { name: '转一面镜子', goal: '把蓝光（○）送到蓝色结晶。', taps: '转 1 次就行。', hint: '先画出光现在往哪里走。' },
      { name: '转两次弯', goal: '让蓝光经过两面镜子到达结晶。', taps: '转 2 次就行。', hint: '从光最先碰到的镜子想起。' },
      { name: '找对镜子', goal: '把蓝光送到下方的结晶。', taps: '转 2 次就行。', hint: '三面镜子中有一面不用转。' },
      { name: '穿过自己的路', goal: '把绿光（□）送到绿色结晶。', taps: '转 2 次就行。', hint: '光可以穿过自己走过的路。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: '这些是 PRISM 应用的第 1、2、4、5 关，也可以在浏览器体验版里玩。',

    page2H: '光沿直线传播，遇到镜子会转弯',
    concepts: [
      {
        h: '光沿直线传播',
        body: '打开手电筒，光不会弯，而是笔直地射出去，所以物体后面会形成影子。在盘面上，光在碰到镜子或结晶之前，也沿一条直线传播。',
        q: '第 1 题中，转镜子之前，光去了哪里？用文字写出光的路径。',
        lines: 3,
      },
      {
        h: '镜子改变光的方向',
        body: '光照到镜子上会被弹回，朝另一个方向走，这叫光的反射。盘面上的镜子朝哪边斜，决定了它把光送往哪个方向。',
        q: '光会往哪边转？从“上”“下”中选一个填写。',
        sign: '→',
        artTall: true,
        table: [
          ['向右的光遇到“/”形镜子', ''],
          ['向右的光遇到“\\”形镜子', ''],
          ['向左的光遇到“/”形镜子', ''],
          ['向左的光遇到“\\”形镜子', ''],
        ],
        preview: {
          h: '初中预习',
          body: '垂直于镜面画的直线叫法线。入射光与法线的夹角（入射角）总是等于反射光与法线的夹角（反射角）。上图标出的两个角大小相同。',
        },
      },
      {
        h: '数一数转弯次数',
        body: '光每碰到一次镜子，路径就转一次弯。',
        q: '在解开的关卡中，光到达结晶前转了几次弯？',
        blanks: ['第 2 题', '第 3 题', '第 4 题'],
        q2: '在解开的第 3 题中，如果把 A3 的镜子转 1 次，光会去哪里？',
        lines: 2,
      },
      {
        h: '交叉后各走各的',
        body: '让两只手电筒的光交叉，两束光不会撞在一起弹开，而是各自沿原来的路继续前进。',
        q: '第 4 题中，光会穿过自己走过的路一次。在哪一格穿过？在那一格，光的方向改变了吗？',
        lines: 2,
      },
    ],
    qrH: '不用安装也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩包含本学习单关卡的第 1 章 14 关。',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '对应小学科学“光”的内容。“初中预习”属于初中物理八年级“光的反射”的内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven），即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: 'C4 转 1 次，C2 不动。', path: '向右传播的光在 C4 向上转，在 C2 向左转，到达 A2 的结晶。' },
      { taps: 'D2 和 D5 各转 1 次。', path: '光在 D5 向上转，一直往上，在 D2 向左转，到达 A2 的结晶。' },
      { taps: 'A4 和 C4 各转 1 次，A3 不动。', path: '向左传播的光在 A3 向下转，在 A4 向右转，在 C4 再向下转，到达 C5 的结晶。' },
      { taps: 'D3 和 D5 各转 1 次，C5 不动。', path: '光在 D3 向下转，在 D5 向左转，在 C5 向上转。往上走时穿过 C3，到达 C1 的结晶。' },
    ],
    conceptAnswersH: '背面答案',
    conceptAnswers: [
      '1. 从光源向右直线传播，在 C4 的镜子向下转，射出了盘面。',
      '2. 依次是：上、下、下、上。',
      '3. 第 2 题 2 次，第 3 题 3 次，第 4 题 3 次。把 A3 的镜子转 1 次，光会在 A3 向上转，射出盘面。',
      '4. 在 C3 穿过。方向没有改变。光只在碰到镜子时才转弯。',
    ],
  },
};

export default {
  slug: 'reflection-basics',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-03',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [1, 'A', 4],
    mirror: [1, 'C', 2],
    crystal: [1, 'A', 2],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'reflection',
  text: TEXT,
};
