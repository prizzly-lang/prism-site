/**
 * 학습지 A3 「거울 판 도전하기」(`/worksheets/reflection-challenge/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 셋째 장: 1챕터 「반사」 도전. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 10, 12, 13, 14번 판(11번은 남겨 둔다). 1챕터에는 벽이 없다(벽은 25번 판, 2챕터부터).
 * 그래서 계획서의 「벽이 있는 판」 대신 돌릴 거울이 가장 많은(par 3~4) 1챕터 판을 쓴다. prism 저장소
 * `tools/make-worksheet-boards.ts --sheet reflection-challenge --site ../prism-site`가 엔진으로
 * 그리고 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다. 아래 길 설명은 정답 그림을 보고 적었다.
 *   10번: C1 광원(아래로) → C3 「\」에서 오른쪽으로 → D3 「\」에서 아래로 → D5 결정.
 *         B5 광원(위로) → B3 「\」에서 왼쪽으로 → A3 결정. 거울 셋 모두 처음에는 「/」(틀림).
 *   12번: A2 광원(오른쪽으로) → C2를 지나 D2 「\」에서 아래로 → D4 「\」에서 오른쪽으로 → E4 결정.
 *         C1 광원(아래로) → C2에서 앞의 빛과 가로지름 → C3 「/」에서 왼쪽으로 → B3 결정.
 *   13번: D5 광원(위로) → D3 「\」에서 왼쪽으로 → B3 「\」에서 위로 → B2 「/」에서 오른쪽으로 →
 *         D2 「/」에서 위로 → D1 결정. 네 번 꺾임, 거울 넷 모두 돌림.
 *   14번: C1 광원(아래로) → C3 「/」에서 왼쪽으로 → B3 「/」에서 아래로 → B4 「/」에서 왼쪽으로 →
 *         A4 「\」에서 위로 → A1 결정. E1 광원(왼쪽으로)의 빛은 D1을 지나 C1 광원에서 끝난다
 *         (엔진 beam.ts: 광원은 빛을 흡수한다).
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * - 초5~6 [6과02-02]: 빛의 직진·반사 현상. 각도 규칙은 묻지 않는다.
 * - 영어판: NGSS 4-PS4-2, 영국 KS2 Light(Year 6)에 「connects to」로만 잇는다.
 * - 성취기준 원문 문장은 옮기지 않았다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 입사각·반사각. 뒷면 문항은 A1, A2, 「빛의 길 찾기」, 개념 페이지의 문장을 되풀이하지 않고
 * 새로 썼다. 「푸는 방법」과 화면 머리말은 학습지 공통 틀이다.
 *
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 문단·판·문항·답 수는 ko와 같다. 교육과정은 일본 小3
 *   「光と音の性質」·中1「光と音」(光の反射), 중국 小学科学「光」·初中物理八年级「光的反射」에
 *   「つながります/对应」으로만 이었다.
 * 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 초등 5~6 「Conocimiento del Medio」, 프랑스 cycle 3
 *   「Sciences et technologie」에 「se relaciona con / en lien avec」로만 잇는다. 삽화 없음.
 */

const BOARDS = [
  { id: 10, chapter: 1, taps: { B3: 1, C3: 1, D3: 1 } },
  { id: 12, chapter: 1, taps: { C3: 1, D2: 1, D4: 1 } },
  { id: 13, chapter: 1, taps: { B2: 1, B3: 1, D2: 1, D3: 1 } },
  { id: 14, chapter: 1, taps: { A4: 1, B3: 1, B4: 1, C3: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '거울 판 도전하기: 빛의 반사 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 거울 판 도전하기',
    desc: '돌려야 할 거울이 셋에서 넷인 판 네 개에서 빛의 길을 연필로 그려 보는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM 1챕터 후반의 판들로, 최소 몇 번 돌리면 되는지 생각하고 결정에서 광원으로 길을 거꾸로 짚어 봅니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '돌려야 할 거울이 셋에서 넷인 1챕터 후반 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 어느 거울을 돌려야 하는지 찾아 빛을 결정까지 보내고, 뒷면에서는 돌리는 횟수, 거꾸로 따라가기, 빛이 서로 가로지르는 것, 다른 광원에 막히는 빛을 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □).',
      '초등 5~6학년 「빛의 성질」 단원에서 빛의 반사를 배울 때 쓰기 좋습니다(2022 개정 [6과02-02] 관련). 「거울로 빛 보내기」와 「거울 두 장으로 빛 돌리기」를 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 반사',

    kicker: 'PRISM 학습지 · 반사 도전',
    title: '거울 판 도전하기',
    subtitle: '돌려야 할 거울을 가려내기',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 빛이 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아갑니다.',
      '거울을 한 번 돌리면 90도 돌아가서 「/」 모양과 「\\」 모양이 서로 바뀝니다. 결정과 광원은 움직이지 않습니다.',
      '모든 결정(육각형)에 그 안에 그려진 색의 빛이 닿으면 풀린 것입니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', crystal: '결정', r: '빨강', g: '초록' },
    task: '돌려야 할 거울에 동그라미를 치고, 광원에서 결정까지 빛의 길을 연필로 그리세요.',
    boards: [
      { name: '광원 둘, 거울 셋', goal: '빨간 빛(△) 두 줄기로 결정 두 개를 모두 밝히세요.', taps: '세 번 돌리면 됩니다.', hint: '한 광원은 위로, 다른 광원은 아래로 빛을 보냅니다. 거울 셋이 모두 틀리게 놓여 있습니다.' },
      { name: '빛이 서로 지나치는 판', goal: '초록 빛(□) 두 줄기로 결정 두 개를 모두 밝히세요.', taps: '세 번 돌리면 됩니다.', hint: '두 빛줄기는 어느 한 칸에서 서로 가로지릅니다.' },
      { name: '네모로 도는 길', goal: '빨간 빛(△)을 위쪽 결정까지 보내세요.', taps: '네 번 돌리면 됩니다.', hint: '결정은 광원과 같은 세로줄 맨 위에 있지만, 그 사이의 거울이 빛을 옆으로 보내 곧바로 갈 수 없습니다.' },
      { name: '광원 둘, 결정 하나', goal: '초록 빛(□)으로 왼쪽 위의 결정을 밝히세요.', taps: '네 번 돌리면 됩니다.', hint: '광원 둘 가운데 하나의 빛만 결정에 닿을 수 있습니다. 어느 쪽일까요?' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 10, 12, 13, 14번 판입니다. 브라우저 체험판에서도 풀 수 있습니다.',

    page2H: '큰 판을 푸는 생각',
    concepts: [
      {
        h: '거울은 한 번만 돌린다',
        body: '거울은 「/」와 「\\」, 두 모양뿐입니다. 한 번 돌리면 다른 모양이 되고, 두 번 돌리면 처음 모양으로 돌아옵니다. 그래서 한 거울을 두 번 돌릴 일은 없고, 모양이 틀린 거울의 수가 가장 적게 돌리는 횟수입니다.',
        q: '1번 판에서 처음부터 맞게 놓인 거울이 있나요? 풀려면 거울을 모두 몇 번 돌려야 하나요?',
        lines: 2,
      },
      {
        h: '결정에서 거꾸로 따라가기',
        body: '이 판들에서는 빛의 길을 거꾸로 짚어도 같은 길입니다. 결정에서 출발해 빛이 온 쪽으로 거슬러 가면 광원에 닿습니다. 길이 복잡하면 광원에서 앞으로 가는 것보다 결정에서 거꾸로 가는 편이 쉬울 때가 있습니다.',
        q: '풀린 3번 판에서 D1 결정에서 출발해 아래쪽으로 거슬러 가며 만나는 거울을 순서대로 칸 이름으로 쓰세요. 마지막에 닿는 것은 무엇인가요?',
        lines: 3,
      },
      {
        h: '빛이 서로 지나칠 때',
        body: '빛줄기 둘이 한 칸에서 만나도 서로 부딪치거나 막지 않고 그대로 지나갑니다. 그 칸에 거울이 있을 때만 빛이 꺾입니다.',
        q: '풀린 2번 판에서 두 빛이 서로 가로지르는 칸은 어디인가요? 그 칸에는 무엇이 있나요?',
        q2: '두 빛 가운데 한 줄기가 C2에서 거울을 만났다면 어떻게 달라졌을까요?',
        lines: 3,
      },
      {
        h: '다른 광원에 막히는 빛',
        body: '이 게임의 규칙에서는 빛이 다른 광원에 닿으면 거기서 끝납니다. 광원이 있다고 해서 그 빛이 모두 결정에 쓰이는 것은 아닙니다.',
        q: '4번 판의 E1 광원에서 나온 빛은 어느 칸을 지나 어디에서 끝나나요?',
        q2: '4번 판에서 결정을 밝히는 빛은 어느 칸의 광원에서 왔나요? 그 빛은 거울을 몇 개 거치나요?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 이 학습지의 판이 들어 있는 1챕터 14판을 브라우저에서 바로 풀 수 있습니다.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '초등 5~6학년 「빛의 성질」 단원(빛의 반사)과 함께 쓸 수 있습니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { r: '빨강', g: '초록', tap: '돌리는 횟수' },
    answers: [
      { taps: 'B3, C3, D3을 한 번씩 돌립니다.', path: 'C1에서 내려온 빛이 C3에서 오른쪽으로, D3에서 아래로 꺾여 D5 결정에 닿습니다. B5에서 올라온 빛은 B3에서 왼쪽으로 꺾여 A3 결정에 닿습니다.' },
      { taps: 'C3, D2, D4를 한 번씩 돌립니다.', path: 'A2에서 오른쪽으로 간 빛은 C2를 지나 D2에서 아래로, D4에서 오른쪽으로 꺾여 E4 결정에 닿습니다. C1에서 내려온 빛은 C2에서 앞의 빛과 가로지른 뒤 C3에서 왼쪽으로 꺾여 B3 결정에 닿습니다.' },
      { taps: 'B2, B3, D2, D3을 한 번씩 돌립니다.', path: 'D5에서 올라온 빛이 D3에서 왼쪽으로, B3에서 위로, B2에서 오른쪽으로, D2에서 위로 꺾여 D1 결정에 닿습니다.' },
      { taps: 'A4, B3, B4, C3을 한 번씩 돌립니다.', path: 'C1에서 내려온 빛이 C3에서 왼쪽으로, B3에서 아래로, B4에서 왼쪽으로, A4에서 위로 꺾여 A1 결정에 닿습니다. E1 광원의 빛은 C1 광원에서 끝납니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 처음부터 맞게 놓인 거울은 없습니다. 세 개를 한 번씩, 모두 세 번 돌립니다.',
      '2. D2, B2, B3, D3 순서로 만나고, 마지막에 D5 광원에 닿습니다.',
      '3. C2 칸이고, 거울 없이 빈칸입니다. 거울이 없어서 두 빛은 그대로 지나갑니다. 거울이 있었다면 그 빛은 C2에서 꺾였을 것입니다.',
      '4. D1을 지나 C1 광원에서 끝납니다. 결정을 밝히는 빛은 C1 광원에서 왔고, 거울 네 개(C3, B3, B4, A4)를 거칩니다.',
    ],
  },

  en: {
    pageTitle: 'Mirror Board Challenge: a printable worksheet on reflection',
    navLabel: 'Printable worksheet: Mirror Board Challenge',
    desc: 'A free printable worksheet with four later boards from chapter 1 of PRISM, a light puzzle by A Driven. Students work out which three or four mirrors to turn, think about the fewest turns, and trace a beam backwards from the crystal to the source. Black and white, with an answer key.',
    level: 'Ages 9 to 12',
    meta: 'Ages 9 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four later boards of chapter 1, each with three or four mirrors to turn. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students find which mirrors to turn and send the light to the crystals. On the back, they think about the number of turns, tracing a beam backwards, beams that cross, and light stopped by another source.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □).',
      'For ages about 9 to 12, in a unit on reflection. Connects to NGSS 4-PS4-2 (US) and KS2 Light, Year 6 (England). It is easier after the “Steering Light with Mirrors” and “Light Around Corners” worksheets.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: reflection of light',

    kicker: 'PRISM worksheet · Reflection challenge',
    title: 'Mirror Board Challenge',
    subtitle: 'Sorting out which mirrors to turn',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Light leaves the source (the square box) in the direction of its small arrow. It keeps going straight until it meets something.',
      'Each tap turns a mirror 90 degrees, so it swaps between a “/” shape and a “\\” shape. Crystals and sources never move.',
      'The board is solved when every crystal (hexagon) receives light of the color drawn inside it.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', crystal: 'Crystal', r: 'red', g: 'green' },
    task: 'Circle the mirrors you would turn, then draw the path of the light from the source to the crystal in pencil.',
    boards: [
      { name: 'Two sources, three mirrors', goal: 'Light both crystals with the two red beams (△).', taps: 'It takes three taps.', hint: 'One source sends light up, the other down. All three mirrors start out the wrong way.' },
      { name: 'Beams that cross', goal: 'Light both crystals with the two green beams (□).', taps: 'It takes three taps.', hint: 'The two beams cross each other in one cell.' },
      { name: 'Around the square', goal: 'Send the red light (△) to the crystal at the top.', taps: 'It takes four taps.', hint: 'The crystal is at the top of the same column as the source, but the mirrors in between send the light off to the side, so it cannot go straight.' },
      { name: 'Two sources, one crystal', goal: 'Light the crystal at the top left with green light (□).', taps: 'It takes four taps.', hint: 'Only one of the two sources can reach the crystal. Which one?' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 10, 12, 13 and 14 of the PRISM app. You can also play them in the browser demo.',

    page2H: 'Ways of thinking about big boards',
    concepts: [
      {
        h: 'Turn a mirror at most once',
        body: 'A mirror has only two shapes, “/” and “\\”. One turn gives the other shape, and a second turn brings it back. So you never need to turn a mirror twice, and the fewest turns is the number of mirrors that start out the wrong way.',
        q: 'On board 1, does any mirror start out the right way? How many turns does it take in all?',
        lines: 2,
      },
      {
        h: 'Tracing back from the crystal',
        body: 'On these boards the path of the light is the same read backwards. Start at the crystal and go back the way the light came, and you reach the source. When the path is tangled, going backwards from the crystal can be easier than going forwards from the source.',
        q: 'On the solved board 3, start at the crystal in D1 and go down, back along the beam. List the mirrors you meet, in order, by cell name. What do you reach at the end?',
        lines: 3,
      },
      {
        h: 'When beams cross',
        body: 'When two beams meet in a cell, they do not collide or block each other. They carry on as they were. Light only bends in a cell that holds a mirror.',
        q: 'On the solved board 2, in which cell do the two beams cross? What is in that cell?',
        q2: 'What would have changed if one of the two beams had met a mirror in C2?',
        lines: 3,
      },
      {
        h: 'Light stopped by another source',
        body: 'In this game, light that reaches another light source ends there. Having a source does not mean its light is used to light a crystal.',
        q: 'On board 4, which cells does the light from the source in E1 pass through, and where does it end?',
        q2: 'On board 4, which source does the light that lights the crystal come from? How many mirrors does it meet?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play chapter 1 (14 levels, including the boards on this sheet) in the browser.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'For ages about 9 to 12. Connects to NGSS 4-PS4-2 and KS2 Light (Year 6).',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { r: 'red', g: 'green', tap: 'number of taps' },
    answers: [
      { taps: 'Turn B3, C3 and D3 once each.', path: 'The light coming down from C1 bends right at C3 and down at D3, reaching the crystal at D5. The light going up from B5 bends left at B3 and reaches the crystal at A3.' },
      { taps: 'Turn C3, D2 and D4 once each.', path: 'The light going right from A2 passes C2, bends down at D2 and right at D4, reaching the crystal at E4. The light coming down from C1 crosses the first beam at C2, then bends left at C3 and reaches the crystal at B3.' },
      { taps: 'Turn B2, B3, D2 and D3 once each.', path: 'The light going up from D5 bends left at D3, up at B3, right at B2 and up again at D2, reaching the crystal at D1.' },
      { taps: 'Turn A4, B3, B4 and C3 once each.', path: 'The light coming down from C1 bends left at C3, down at B3, left at B4 and up at A4, reaching the crystal at A1. The light from the source at E1 ends at the source at C1.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. No mirror starts out the right way. Turn all three once: three turns in all.',
      '2. D2, B2, B3, D3, in that order. At the end you reach the source at D5.',
      '3. In C2, which is an empty cell with no mirror. With no mirror, both beams carry straight on. With a mirror there, that beam would have bent in C2.',
      '4. It passes D1 and ends at the source in C1. The light that lights the crystal comes from the source in C1 and meets four mirrors (C3, B3, B4, A4).',
    ],
  },

  ja: {
    pageTitle: '鏡の盤面にチャレンジ：光の反射 学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：鏡の盤面にチャレンジ',
    desc: '回す鏡が3〜4枚ある盤面4つで、光の道すじを鉛筆でかく無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISM第1章後半の盤面で、最少で何回回せばよいかを考え、結晶から光源へ道すじを逆にたどります。白黒印刷対応、解答つき。',
    level: '小学校3〜6年',
    meta: '小学校3〜6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      '回す鏡が3〜4枚ある第1章後半の盤面4つでつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1ページです。表ではどの鏡を回すかを見つけて光を結晶まで届け、裏では回す回数、逆にたどること、光どうしが横切り合うこと、ほかの光源にさえぎられる光について考えます。',
      '白黒で印刷しても解けます。光の色は形でも示しています（赤△、緑□）。',
      '小学校3年「光と音の性質」と、中学校1年「光と音」の光の反射の学習につながります。「鏡で光を送ろう」と「2枚の鏡で光を曲げよう」を先に解いておくと、より取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説ページ：光の反射',

    kicker: 'PRISM 学習プリント · 反射チャレンジ',
    title: '鏡の盤面にチャレンジ',
    subtitle: '回す鏡を見きわめる',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から、小さな矢印の向きに光が出ます。光は何かに当たるまでまっすぐ進みます。',
      '鏡を1回回すと90度回り、「/」の形と「\\」の形が入れかわります。結晶と光源は動きません。',
      'すべての結晶（六角形）に、中にかかれた色の光が届けばクリアです。',
    ],
    legendH: '記号',
    legend: { source: '光源', mirror: '鏡', crystal: '結晶', r: '赤', g: '緑' },
    task: '回す鏡を○で囲み、光源から結晶までの光の道すじを鉛筆でかきましょう。',
    boards: [
      { name: '光源2つ、鏡3枚', goal: '赤い光（△）2本で、2つの結晶をどちらも灯しましょう。', taps: '3回回せばできます。', hint: '一方の光源は上へ、もう一方は下へ光を出します。3枚の鏡はすべてまちがった向きに置かれています。' },
      { name: '光がすれちがう盤面', goal: '緑の光（□）2本で、2つの結晶をどちらも灯しましょう。', taps: '3回回せばできます。', hint: '2本の光は、あるマスでたがいに横切ります。' },
      { name: '四角く回る道', goal: '赤い光（△）を上の結晶まで届けましょう。', taps: '4回回せばできます。', hint: '結晶は光源と同じたての列のいちばん上にありますが、間の鏡が光を横へ送るので、まっすぐには行けません。' },
      { name: '光源2つ、結晶1つ', goal: '緑の光（□）で左上の結晶を灯しましょう。', taps: '4回回せばできます。', hint: '2つの光源のうち、結晶に届くのは一方の光だけです。どちらでしょう？' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの10、12、13、14面です。ブラウザの体験版でも解けます。',

    page2H: '大きな盤面を解く考え方',
    concepts: [
      {
        h: '鏡は1回だけ回す',
        body: '鏡の形は「/」と「\\」の2つだけです。1回回すともう一方の形になり、2回回すと元にもどります。だから同じ鏡を2回回すことはなく、向きがまちがっている鏡の数が、いちばん少ない回す回数です。',
        q: '1番の盤面で、はじめから正しい向きの鏡はありますか？解くには鏡を全部で何回回せばよいですか？',
        lines: 2,
      },
      {
        h: '結晶から逆にたどる',
        body: 'この盤面では、光の道すじを逆にたどっても同じ道になります。結晶から出発して光が来た方へさかのぼると、光源に着きます。道すじが複雑なときは、光源から進むより、結晶から逆にたどるほうが楽なこともあります。',
        q: '解いた3番の盤面で、D1の結晶から下へさかのぼりながら当たる鏡を、順番にマスの名前で書きましょう。最後に着くのは何ですか？',
        lines: 3,
      },
      {
        h: '光がすれちがうとき',
        body: '2本の光が同じマスで出会っても、ぶつかったりさえぎり合ったりせず、そのまま進みます。光が曲がるのは、そのマスに鏡があるときだけです。',
        q: '解いた2番の盤面で、2本の光が横切り合うのはどのマスですか？そのマスには何がありますか？',
        q2: '2本のうち1本がC2で鏡に当たっていたら、どう変わったでしょう？',
        lines: 3,
      },
      {
        h: 'ほかの光源にさえぎられる光',
        body: 'このゲームのルールでは、光がほかの光源に当たると、そこで止まります。光源があっても、その光がすべて結晶に使われるわけではありません。',
        q: '4番の盤面で、E1の光源から出た光は、どのマスを通ってどこで止まりますか？',
        q2: '4番の盤面で、結晶を灯す光はどのマスの光源から来ましたか？その光は鏡をいくつ通りますか？',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'アプリなしでためす',
    qrBody: 'スマートフォンのカメラで読み取ると、このプリントの盤面が入った第1章の14面を、ブラウザですぐに解けます。',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '小学校3年「光と音の性質」と、中学校1年「光と音」の光の反射の学習につながります。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { r: '赤', g: '緑', tap: '回す回数' },
    answers: [
      { taps: 'B3、C3、D3を1回ずつ回します。', path: 'C1からおりてきた光がC3で右へ、D3で下へ曲がって、D5の結晶に届きます。B5からのぼってきた光はB3で左へ曲がって、A3の結晶に届きます。' },
      { taps: 'C3、D2、D4を1回ずつ回します。', path: 'A2から右へ進んだ光はC2を通りぬけ、D2で下へ、D4で右へ曲がって、E4の結晶に届きます。C1からおりてきた光はC2でもう1本の光と横切ったあと、C3で左へ曲がって、B3の結晶に届きます。' },
      { taps: 'B2、B3、D2、D3を1回ずつ回します。', path: 'D5からのぼってきた光がD3で左へ、B3で上へ、B2で右へ、D2で上へ曲がって、D1の結晶に届きます。' },
      { taps: 'A4、B3、B4、C3を1回ずつ回します。', path: 'C1からおりてきた光がC3で左へ、B3で下へ、B4で左へ、A4で上へ曲がって、A1の結晶に届きます。E1の光源の光は、C1の光源で止まります。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. はじめから正しい向きの鏡はありません。3枚を1回ずつ、全部で3回回します。',
      '2. D2、B2、B3、D3の順に当たり、最後にD5の光源に着きます。',
      '3. C2のマスで、鏡のない空きマスです。鏡がないので、2本の光はそのまま進みます。鏡があったら、その光はC2で曲がっていたはずです。',
      '4. D1を通って、C1の光源で止まります。結晶を灯す光はC1の光源から来ていて、4枚の鏡（C3、B3、B4、A4）を通ります。',
    ],
  },

  'zh-Hans': {
    pageTitle: '挑战镜子关卡：光的反射学习单（可打印）',
    navLabel: '可打印学习单：挑战镜子关卡',
    desc: '在 4 个要转动三到四面镜子的关卡里，用铅笔画出光路的免费可打印学习单。关卡来自 A Driven 的光线解谜游戏 PRISM 第 1 章后半段：想一想最少要转几次，再从结晶倒着找回光源。适合黑白打印，附答案。',
    level: '小学中高年级',
    meta: '小学中高年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '用第 1 章后半段 4 个要转三到四面镜子的关卡做成的学习单：A4 一张（正反 2 页），加上给老师的答案 1 页。正面找出要转的镜子，把光送到结晶；背面思考转动次数、倒着追踪、光线互相穿过，以及被别的光源挡住的光。',
      '黑白打印也能做。光的颜色同时用形状标出（红 △，绿 □）。',
      '对应小学科学“光”的内容（光的反射）和初中物理八年级“光的反射”。先做完《用镜子送光》和《用两面镜子让光转弯》会更容易。',
      '以 CC BY-NC 4.0 许可公开。注明出处（PRISM，A Driven），即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：光的反射',

    kicker: 'PRISM 学习单 · 反射挑战',
    title: '挑战镜子关卡',
    subtitle: '找出要转的镜子',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '光从光源（方形盒子）沿小箭头的方向射出，碰到东西之前一直沿直线传播。',
      '镜子每转一次转 90 度，在“/”和“\\”两种形状之间切换。结晶和光源不能动。',
      '所有结晶（六边形）都收到与里面所画颜色相同的光，就过关了。',
    ],
    legendH: '图例',
    legend: { source: '光源', mirror: '镜子', crystal: '结晶', r: '红', g: '绿' },
    task: '把要转的镜子圈出来，用铅笔画出从光源到结晶的光路。',
    boards: [
      { name: '两个光源，三面镜子', goal: '用两束红光（△）把两个结晶都点亮。', taps: '转 3 次就行。', hint: '一个光源向上发光，另一个向下发光。三面镜子一开始全都放错了。' },
      { name: '光线交错的关卡', goal: '用两束绿光（□）把两个结晶都点亮。', taps: '转 3 次就行。', hint: '两束光会在某一格互相穿过。' },
      { name: '绕成方形的路', goal: '把红光（△）送到上方的结晶。', taps: '转 4 次就行。', hint: '结晶在光源同一列的最上面，但中间的镜子会把光送到旁边，所以不能直接到达。' },
      { name: '两个光源，一个结晶', goal: '用绿光（□）点亮左上角的结晶。', taps: '转 4 次就行。', hint: '两个光源中只有一个的光能到达结晶。是哪一个？' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: '这些是 PRISM 应用的第 10、12、13、14 关，也可以在浏览器体验版里玩。',

    page2H: '解大关卡的思路',
    concepts: [
      {
        h: '每面镜子最多转一次',
        body: '镜子只有“/”和“\\”两种形状。转一次变成另一种，转两次就回到原样。所以同一面镜子不需要转两次，放错的镜子有几面，最少就要转几次。',
        q: '第 1 题中，有没有一开始就放对的镜子？要解开一共要转几次？',
        lines: 2,
      },
      {
        h: '从结晶倒着追',
        body: '在这些关卡里，把光路倒过来走也是同一条路。从结晶出发，沿着光来的方向往回走，就会到达光源。路径复杂时，从结晶倒着追有时比从光源往前找更容易。',
        q: '在解开的第 3 题中，从 D1 的结晶出发向下往回追，按顺序写出碰到的镜子所在的格子。最后到达的是什么？',
        lines: 3,
      },
      {
        h: '光线互相穿过时',
        body: '两束光在同一格相遇，也不会相撞或互相阻挡，而是照常前进。只有格子里有镜子时，光才会转弯。',
        q: '在解开的第 2 题中，两束光在哪一格互相穿过？那一格里有什么？',
        q2: '如果其中一束光在 C2 碰到了镜子，会有什么不同？',
        lines: 3,
      },
      {
        h: '被别的光源挡住的光',
        body: '按照这个游戏的规则，光碰到别的光源就会停在那里。有光源，并不代表它的光都会用来点亮结晶。',
        q: '第 4 题中，E1 光源发出的光经过哪一格，停在哪里？',
        q2: '第 4 题中，点亮结晶的光来自哪一格的光源？这束光经过几面镜子？',
        extra: true,
        lines: 5,
      },
    ],
    qrH: '不用安装也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩包含本学习单关卡的第 1 章 14 关。',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '对应小学科学“光”的内容（光的反射）和初中物理八年级“光的反射”。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven），即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { r: '红', g: '绿', tap: '转动次数' },
    answers: [
      { taps: 'B3、C3、D3 各转 1 次。', path: '从 C1 向下的光在 C3 向右转，在 D3 向下转，到达 D5 的结晶。从 B5 向上的光在 B3 向左转，到达 A3 的结晶。' },
      { taps: 'C3、D2、D4 各转 1 次。', path: '从 A2 向右的光穿过 C2，在 D2 向下转，在 D4 向右转，到达 E4 的结晶。从 C1 向下的光在 C2 与前一束光交叉，然后在 C3 向左转，到达 B3 的结晶。' },
      { taps: 'B2、B3、D2、D3 各转 1 次。', path: '从 D5 向上的光在 D3 向左转，在 B3 向上转，在 B2 向右转，在 D2 再向上转，到达 D1 的结晶。' },
      { taps: 'A4、B3、B4、C3 各转 1 次。', path: '从 C1 向下的光在 C3 向左转，在 B3 向下转，在 B4 向左转，在 A4 向上转，到达 A1 的结晶。E1 光源的光停在 C1 光源。' },
    ],
    conceptAnswersH: '背面答案',
    conceptAnswers: [
      '1. 没有一开始就放对的镜子。三面各转 1 次，一共转 3 次。',
      '2. 依次碰到 D2、B2、B3、D3，最后到达 D5 的光源。',
      '3. 在 C2，那是没有镜子的空格。因为没有镜子，两束光照常前进。如果那里有镜子，那束光就会在 C2 转弯。',
      '4. 经过 D1，停在 C1 的光源。点亮结晶的光来自 C1 的光源，经过 4 面镜子（C3、B3、B4、A4）。',
    ],
  },
  es: {
    pageTitle: 'Reto de espejos: ficha de reflexión de la luz para imprimir',
    navLabel: 'Ficha para imprimir: Reto de espejos',
    desc: 'Ficha gratuita para imprimir con cuatro tableros en los que hay que girar de tres a cuatro espejos y dibujar con lápiz el camino de la luz. Son tableros del final del capítulo 1 de PRISM, el juego de puzles de luz de A Driven: se piensa en el mínimo de giros y se sigue el camino al revés, del cristal a la fuente. En blanco y negro, con soluciones.',
    level: '5.º y 6.º de primaria',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + 1 de soluciones · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros del final del capítulo 1, con tres o cuatro espejos que girar. Son una hoja A4 (anverso y reverso) y una hoja de soluciones para el profesorado. En el anverso se buscan los espejos que hay que girar para llevar la luz a los cristales; en el reverso se piensa en el número de giros, en seguir el camino al revés, en los haces que se cruzan y en la luz detenida por otra fuente.',
      'Se puede imprimir en blanco y negro: cada color de luz se marca también con una forma (rojo △, verde □).',
      'Va bien en 5.º y 6.º de primaria, al estudiar la reflexión de la luz (Conocimiento del Medio Natural, Social y Cultural: la luz y sus propiedades). Es más fácil después de las fichas «Guía la luz con espejos» y «Gira la luz con dos espejos».',
      'Licencia CC BY-NC 4.0: citando la fuente (PRISM, A Driven), puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales.',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Soluciones en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Explicación del concepto: la reflexión de la luz',

    kicker: 'Ficha PRISM · Reto de reflexión',
    title: 'Reto de espejos',
    subtitle: 'Descubre qué espejos hay que girar',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz sale de la fuente (la caja cuadrada) en la dirección de su flechita. Avanza en línea recta hasta que encuentra algo.',
      'Con cada toque, el espejo gira 90° y cambia de la forma «/» a la forma «\\», o al revés. Los cristales y las fuentes no se mueven.',
      'El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado en su interior.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fuente de luz', mirror: 'Espejo', crystal: 'Cristal', r: 'rojo', g: 'verde' },
    task: 'Rodea los espejos que hay que girar y dibuja con lápiz el camino de la luz desde la fuente hasta el cristal.',
    boards: [
      { name: 'Dos fuentes, tres espejos', goal: 'Enciende los dos cristales con los dos haces rojos (△).', taps: 'Bastan tres giros.', hint: 'Una fuente envía la luz hacia arriba y la otra hacia abajo. Los tres espejos empiezan mal colocados.' },
      { name: 'Haces que se cruzan', goal: 'Enciende los dos cristales con los dos haces verdes (□).', taps: 'Bastan tres giros.', hint: 'Los dos haces se cruzan en una casilla.' },
      { name: 'Un camino en cuadrado', goal: 'Lleva la luz roja (△) hasta el cristal de arriba.', taps: 'Bastan cuatro giros.', hint: 'El cristal está arriba del todo, en la misma columna que la fuente, pero los espejos de en medio desvían la luz hacia un lado y no puede ir recta.' },
      { name: 'Dos fuentes, un cristal', goal: 'Enciende el cristal de arriba a la izquierda con luz verde (□).', taps: 'Bastan cuatro giros.', hint: 'Solo la luz de una de las dos fuentes puede llegar al cristal. ¿Cuál?' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 10, 12, 13 y 14 de la app PRISM. También puedes jugarlos en la demo del navegador.',

    page2H: 'Cómo pensar los tableros grandes',
    concepts: [
      {
        h: 'Cada espejo se gira una vez como mucho',
        body: 'Un espejo solo tiene dos formas: «/» y «\\». Un giro da la otra forma y un segundo giro devuelve la primera. Por eso nunca hace falta girar dos veces el mismo espejo, y el mínimo de giros es el número de espejos mal colocados.',
        q: 'En el tablero 1, ¿hay algún espejo bien colocado desde el principio? ¿Cuántos giros hacen falta en total?',
        lines: 2,
      },
      {
        h: 'Seguir el camino desde el cristal',
        body: 'En estos tableros, el camino de la luz es el mismo si se recorre al revés. Si sales del cristal y vuelves por donde vino la luz, llegas a la fuente. Cuando el camino es enrevesado, a veces es más fácil ir hacia atrás desde el cristal que hacia delante desde la fuente.',
        q: 'En el tablero 3 resuelto, sal del cristal de D1 y baja recorriendo el haz al revés. Escribe en orden las casillas de los espejos que encuentras. ¿A qué llegas al final?',
        lines: 3,
      },
      {
        h: 'Cuando los haces se cruzan',
        body: 'Si dos haces se encuentran en una casilla, no chocan ni se bloquean: siguen como iban. La luz solo se desvía en una casilla con espejo.',
        q: 'En el tablero 2 resuelto, ¿en qué casilla se cruzan los dos haces? ¿Qué hay en esa casilla?',
        q2: 'Si uno de los dos haces hubiera encontrado un espejo en C2, ¿qué habría cambiado?',
        lines: 3,
      },
      {
        h: 'Luz detenida por otra fuente',
        body: 'Según las reglas de este juego, la luz que llega a otra fuente termina allí. Que haya una fuente no significa que su luz sirva para encender un cristal.',
        q: 'En el tablero 4, ¿por qué casillas pasa la luz de la fuente de E1 y dónde termina?',
        q2: 'En el tablero 4, ¿de qué fuente viene la luz que enciende el cristal? ¿Por cuántos espejos pasa?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador a los 14 niveles del capítulo 1, entre ellos los de esta ficha (el juego está en inglés).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'Se relaciona con 5.º y 6.º de primaria (la luz y sus propiedades: la reflexión).',
    license: 'CC BY-NC 4.0: citando la fuente (PRISM, A Driven), se puede compartir y adaptar libremente sin fines comerciales.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de soluciones',
    beamLegend: { r: 'rojo', g: 'verde', tap: 'número de giros' },
    answers: [
      { taps: 'Gira B3, C3 y D3 una vez cada uno.', path: 'La luz que baja de C1 gira a la derecha en C3 y baja en D3 hasta el cristal de D5. La luz que sube de B5 gira a la izquierda en B3 y llega al cristal de A3.' },
      { taps: 'Gira C3, D2 y D4 una vez cada uno.', path: 'La luz que sale de A2 hacia la derecha pasa por C2, baja en D2 y gira a la derecha en D4 hasta el cristal de E4. La luz que baja de C1 cruza el primer haz en C2, gira a la izquierda en C3 y llega al cristal de B3.' },
      { taps: 'Gira B2, B3, D2 y D3 una vez cada uno.', path: 'La luz que sube de D5 gira a la izquierda en D3, sube en B3, gira a la derecha en B2 y vuelve a subir en D2 hasta el cristal de D1.' },
      { taps: 'Gira A4, B3, B4 y C3 una vez cada uno.', path: 'La luz que baja de C1 gira a la izquierda en C3, baja en B3, gira a la izquierda en B4 y sube en A4 hasta el cristal de A1. La luz de la fuente de E1 termina en la fuente de C1.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Ningún espejo está bien colocado al principio. Se giran los tres una vez: tres giros en total.',
      '2. Por orden: D2, B2, B3, D3. Al final se llega a la fuente de D5.',
      '3. En C2, una casilla vacía, sin espejo. Como no hay espejo, los dos haces siguen rectos. Con un espejo, ese haz se habría desviado en C2.',
      '4. Pasa por D1 y termina en la fuente de C1. La luz que enciende el cristal viene de la fuente de C1 y pasa por cuatro espejos (C3, B3, B4, A4).',
    ],
  },

  fr: {
    pageTitle: 'Défi des miroirs : fiche sur la réflexion à imprimer',
    navLabel: 'Fiche à imprimer : Défi des miroirs',
    desc: 'Fiche gratuite à imprimer : sur quatre grilles où il faut tourner trois ou quatre miroirs, on trace au crayon le chemin de la lumière. Ce sont des grilles de la fin du chapitre 1 de PRISM, le jeu de puzzles de lumière d’A Driven : on cherche le nombre minimal de rotations et on remonte le chemin du cristal jusqu’à la source. Noir et blanc, corrigé inclus.',
    level: 'CM2 et 6e',
    meta: 'CM2 et 6e · 2 pages A4 + corrigé d’1 page · Matériel : un crayon',
    intro: [
      'Fiche conçue avec quatre grilles de la fin du chapitre 1, avec trois ou quatre miroirs à tourner : une feuille A4 (recto verso) et un corrigé d’une page pour l’enseignant. Au recto, on cherche quels miroirs tourner pour envoyer la lumière jusqu’aux cristaux ; au verso, on réfléchit au nombre de rotations, au chemin parcouru à l’envers, aux faisceaux qui se croisent et à la lumière arrêtée par une autre source.',
      'Elle fonctionne en noir et blanc : chaque couleur de lumière est aussi marquée par une forme (rouge △, vert □).',
      'À utiliser en CM2 et en 6e, en lien avec la lumière en Sciences et technologie (cycle 3). Elle est plus facile après les fiches « Guider la lumière avec des miroirs » et « Faire tourner la lumière avec deux miroirs ».',
      'Sous licence CC BY-NC 4.0 : en citant la source (PRISM, A Driven), vous pouvez l’imprimer, la copier, la partager et l’adapter librement à des fins non commerciales.',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé et les explications →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Le concept expliqué : la réflexion de la lumière',

    kicker: 'Fiche PRISM · Réflexion, défi',
    title: 'Défi des miroirs',
    subtitle: 'Trouver les miroirs à tourner',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière sort de la source (la boîte carrée) dans la direction de sa petite flèche. Elle va tout droit jusqu’à ce qu’elle rencontre quelque chose.',
      'À chaque appui, le miroir tourne de 90° et passe de la forme « / » à la forme « \\ », ou l’inverse. Les cristaux et les sources ne bougent pas.',
      'La grille est résolue quand chaque cristal (hexagone) reçoit une lumière de la couleur dessinée à l’intérieur.',
    ],
    legendH: 'Légende',
    legend: { source: 'Source lumineuse', mirror: 'Miroir', crystal: 'Cristal', r: 'rouge', g: 'vert' },
    task: 'Entourez les miroirs à tourner, puis tracez au crayon le chemin de la lumière de la source jusqu’au cristal.',
    boards: [
      { name: 'Deux sources, trois miroirs', goal: 'Allumez les deux cristaux avec les deux faisceaux rouges (△).', taps: 'Il faut trois rotations.', hint: 'Une source envoie la lumière vers le haut, l’autre vers le bas. Les trois miroirs sont mal placés au départ.' },
      { name: 'Des faisceaux qui se croisent', goal: 'Allumez les deux cristaux avec les deux faisceaux verts (□).', taps: 'Il faut trois rotations.', hint: 'Les deux faisceaux se croisent dans une case.' },
      { name: 'Le tour du carré', goal: 'Envoyez la lumière rouge (△) jusqu’au cristal du haut.', taps: 'Il faut quatre rotations.', hint: 'Le cristal est tout en haut de la même colonne que la source, mais les miroirs entre les deux envoient la lumière sur le côté : elle ne peut pas aller tout droit.' },
      { name: 'Deux sources, un cristal', goal: 'Allumez le cristal en haut à gauche avec la lumière verte (□).', taps: 'Il faut quatre rotations.', hint: 'Une seule des deux sources peut atteindre le cristal. Laquelle ?' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 10, 12, 13 et 14 de l’application PRISM. Vous pouvez aussi y jouer dans la démo en ligne.',

    page2H: 'Comment raisonner sur les grandes grilles',
    concepts: [
      {
        h: 'Chaque miroir se tourne au plus une fois',
        body: 'Un miroir n’a que deux formes : « / » et « \\ ». Une rotation donne l’autre forme, une deuxième ramène la première. On n’a donc jamais besoin de tourner deux fois le même miroir, et le nombre minimal de rotations est le nombre de miroirs mal placés.',
        q: 'Dans la grille 1, un miroir est-il bien placé dès le départ ? Combien de rotations faut-il en tout ?',
        lines: 2,
      },
      {
        h: 'Remonter depuis le cristal',
        body: 'Sur ces grilles, le chemin de la lumière est le même dans les deux sens. Si l’on part du cristal et qu’on revient par où la lumière est arrivée, on atteint la source. Quand le chemin est compliqué, il est parfois plus facile de remonter depuis le cristal que d’avancer depuis la source.',
        q: 'Dans la grille 3 résolue, partez du cristal en D1 et descendez en remontant le faisceau. Notez dans l’ordre les cases des miroirs rencontrés. Qu’atteignez-vous à la fin ?',
        lines: 3,
      },
      {
        h: 'Quand des faisceaux se croisent',
        body: 'Quand deux faisceaux se rencontrent dans une case, ils ne se heurtent pas et ne se bloquent pas : ils continuent comme avant. La lumière ne tourne que dans une case qui contient un miroir.',
        q: 'Dans la grille 2 résolue, dans quelle case les deux faisceaux se croisent-ils ? Qu’y a-t-il dans cette case ?',
        q2: 'Qu’est-ce qui aurait changé si l’un des deux faisceaux avait rencontré un miroir en C2 ?',
        lines: 3,
      },
      {
        h: 'Une lumière arrêtée par une autre source',
        body: 'Selon les règles de ce jeu, une lumière qui atteint une autre source s’arrête là. Avoir une source ne veut pas dire que sa lumière sert à allumer un cristal.',
        q: 'Dans la grille 4, par quelles cases passe la lumière de la source en E1, et où s’arrête-t-elle ?',
        q2: 'Dans la grille 4, de quelle source vient la lumière qui allume le cristal ? Combien de miroirs rencontre-t-elle ?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Essayer sans l’application',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur aux 14 niveaux du chapitre 1, dont ceux de cette fiche (le jeu est en anglais).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'En lien avec le cycle 3 (CM2, 6e : la lumière en Sciences et technologie).',
    license: 'CC BY-NC 4.0 : partage et adaptation libres à des fins non commerciales, en citant la source (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé et explications',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { r: 'rouge', g: 'vert', tap: 'nombre de rotations' },
    answers: [
      { taps: 'Tournez B3, C3 et D3 une fois chacun.', path: 'La lumière qui descend de C1 part à droite en C3 et descend en D3 jusqu’au cristal en D5. La lumière qui monte de B5 part à gauche en B3 et atteint le cristal en A3.' },
      { taps: 'Tournez C3, D2 et D4 une fois chacun.', path: 'La lumière qui part de A2 vers la droite traverse C2, descend en D2 et part à droite en D4 jusqu’au cristal en E4. La lumière qui descend de C1 croise le premier faisceau en C2, part à gauche en C3 et atteint le cristal en B3.' },
      { taps: 'Tournez B2, B3, D2 et D3 une fois chacun.', path: 'La lumière qui monte de D5 part à gauche en D3, monte en B3, part à droite en B2 et remonte en D2 jusqu’au cristal en D1.' },
      { taps: 'Tournez A4, B3, B4 et C3 une fois chacun.', path: 'La lumière qui descend de C1 part à gauche en C3, descend en B3, part à gauche en B4 et monte en A4 jusqu’au cristal en A1. La lumière de la source en E1 s’arrête à la source en C1.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Aucun miroir n’est bien placé au départ. On tourne les trois une fois : trois rotations en tout.',
      '2. Dans l’ordre : D2, B2, B3, D3. À la fin, on atteint la source en D5.',
      '3. En C2, une case vide, sans miroir. Comme il n’y a pas de miroir, les deux faisceaux continuent tout droit. Avec un miroir, ce faisceau aurait tourné en C2.',
      '4. Elle traverse D1 et s’arrête à la source en C1. La lumière qui allume le cristal vient de la source en C1 et rencontre quatre miroirs (C3, B3, B4, A4).',
    ],
  },
};

export default {
  slug: 'reflection-challenge',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-03',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [10, 'C', 1],
    mirror: [10, 'B', 3],
    crystal: [10, 'A', 3],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'g'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'reflection',
  text: TEXT,
};
