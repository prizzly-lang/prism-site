/**
 * 학습지 A5 「갈라진 빛 모두 보내기」(`/worksheets/beam-splitter-practice/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 다섯째 장: 2챕터 「분열」(반투명 거울) 중급. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 19, 20, 21, 25번 판(2챕터, 모두 par 3). prism 저장소
 * `tools/make-worksheet-boards.ts --sheet beam-splitter-practice --site ../prism-site`가 엔진으로
 * 그리고 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다. 아래 길 설명은 정답 그림을 보고 적었다.
 * "\" 모양에는 오른쪽·아래로 가던 빛이 각각 아래·오른쪽으로(왼쪽·위로 가던 빛은 위·왼쪽으로) 꺾이고,
 * "/" 모양에는 오른쪽·아래로 가던 빛이 각각 위·왼쪽으로(왼쪽·위로 가던 빛은 아래·오른쪽으로) 꺾인다.
 *   19번(빨강, E3 왼쪽): B3 반투명 거울 「\」: 위로 꺾인 갈래는 B2, B1 거울 「\」에서 왼쪽으로 A1 결정.
 *         곧게 간 갈래는 A3 거울 「/」에서 아래로, A5 반투명 거울 「\」에서 오른쪽으로 꺾여 B5~D5를 지나
 *         E5 결정(곧게 내려간 갈래는 판 밖으로). 돌리는 것은 B3, A3, A5. B1은 이미 맞다.
 *   20번(파랑, A5 위): A2 거울 「/」에서 오른쪽으로 → D2 반투명 거울 「/」: 위로 꺾인 갈래는 D1 거울 「/」에서
 *         오른쪽으로 E1 결정. 곧게 간 갈래는 E2 반투명 거울 「\」: 아래로 꺾인 갈래는 E3, E4를 지나 E5 결정,
 *         곧게 간 갈래는 판 밖으로. 돌리는 것은 A2, D2, E2. D1은 이미 맞다.
 *   21번(파랑, A4 오른쪽): D4 거울 「/」에서 위로 → D3 반투명 거울 「\」: 왼쪽 갈래는 C3 결정, 곧게 올라간
 *         갈래는 D2 반투명 거울 「/」: 오른쪽 갈래는 E2 결정, 곧게 간 갈래는 D1 거울 「/」에서 오른쪽으로 E1 결정.
 *         돌리는 것은 D4, D2, D1. D3은 이미 맞다. 세 갈래가 모두 결정에 닿는다.
 *   25번(빨강, D1 아래): D4 반투명 거울 「/」: 왼쪽으로 꺾인 갈래는 C4, B4 반투명 거울 「/」: 아래로 꺾인 갈래는
 *         B5 거울 「/」에서 왼쪽으로 A5 결정, 곧게 간 갈래는 A4 벽에서 끝. D4에서 곧게 내려간 갈래는 D5 거울
 *         「\」에서 오른쪽으로 E5 결정. 돌리는 것은 B4, B5, D5. D4는 이미 맞다. 벽은 빛을 흡수한다(beam.ts).
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * 반투명 거울은 어디에도 직접 맞는 기준이 없어 「교과 밖 심화」라고 쓰고 바탕이 되는 반사([6과02-02])만 잇는다.
 * 영어판은 「extension」이라고 쓴다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 빛의 밝기(게임에는 밝기가 없다). 판 이름·풀이·뒷면 문항은 앞 학습지(A4)와 다르게 새로 썼다. 「푸는 방법」, 과제 문장, QR, 교육과정 문장은 공통 틀이다.
 * QR은 체험판에 반투명 거울이 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 *
 * 2026-12-03: 스페인어·프랑스어를 더했다. 용어는 A4와 같다. 교육과정은 「교과 밖 심화」로 쓰고 바탕만 이었다. 그림 없음.
 */

const BOARDS = [
  { id: 19, chapter: 2, taps: { B3: 1, A3: 1, A5: 1 } },
  { id: 20, chapter: 2, taps: { A2: 1, D2: 1, E2: 1 } },
  { id: 21, chapter: 2, taps: { D4: 1, D2: 1, D1: 1 } },
  { id: 25, chapter: 2, taps: { B4: 1, B5: 1, D5: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '갈라진 빛 모두 보내기: 반투명 거울 중급 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 갈라진 빛 모두 보내기',
    desc: '반투명 거울이 여러 개 나오는 판 네 개에서, 갈라진 빛줄기 하나하나를 연필로 따라가며 모든 결정에 보내는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM 2챕터 판들로, 벽에 막히는 빛도 다룹니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년 (교과 밖 심화)',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '반투명 거울이 두 개 이상 나오는 2챕터 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 거울과 반투명 거울을 어떻게 돌려야 갈라진 모든 줄기가 결정에 닿는지 찾고, 뒷면에서는 돌리는 순서, 갈래를 고르는 일, 결정에 닿는 갈래 세기, 벽에 막힌 갈래를 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 파랑 ○).',
      '반투명 거울은 2022 개정 교육과정에 직접 나오지 않는 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다([6과02-02] 관련). 「빛을 둘로 나누기」를 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 반투명 거울(빔 스플리터)',

    kicker: 'PRISM 학습지 · 반투명 거울 중급',
    title: '갈라진 빛 모두 보내기',
    subtitle: '갈래마다 길을 이어 주는 판',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 빛이 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아갑니다.',
      '반투명 거울(선이 두 줄인 조각)에 닿은 빛은 둘이 됩니다. 한 줄기는 오던 방향으로 곧게 가고, 한 줄기는 거울처럼 90도 꺾입니다. 두 줄기의 색은 같습니다. 빗금 친 네모는 벽입니다. 벽에 닿은 빛은 거기서 끝납니다.',
      '거울과 반투명 거울은 한 번 돌리면 90도 돌아가서 「/」 모양과 「\\」 모양이 서로 바뀝니다. 결정, 광원, 벽은 움직이지 않습니다. 모든 결정(육각형)에 그 안에 그려진 색의 빛이 닿으면 풀린 것입니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', splitter: '반투명 거울', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고, 광원에서 결정까지 빛의 길을 연필로 그리세요. 갈라진 빛은 두 줄기를 모두 그립니다.',
    boards: [
      { name: '위로 한 줄기, 아래로 한 줄기', goal: '빨간 빛(△) 한 줄기로 결정 둘을 밝히세요.', taps: '조각 세 개를 한 번씩 돌리면 됩니다.', hint: '반투명 거울에서 갈라진 두 줄기를 따로 따라가 보세요. 결정은 왼쪽 위와 오른쪽 아래에 있습니다. 돌릴 필요 없는 조각도 하나 있습니다.' },
      { name: '갈래 둘, 거울 둘', goal: '파란 빛(○) 한 줄기로 결정 둘을 밝히세요.', taps: '조각 세 개를 한 번씩 돌리면 됩니다.', hint: '빛이 처음 닿는 거울부터 돌려 봅니다. 위쪽 결정으로 가는 길과 아래쪽 결정으로 가는 길이 서로 다릅니다.' },
      { name: '빛 하나, 결정 셋', goal: '파란 빛(○) 한 줄기로 결정 셋을 모두 밝히세요.', taps: '조각 세 개를 한 번씩 돌리면 됩니다.', hint: '반투명 거울 두 개가 줄기를 세 갈래까지 늘려 줍니다. 결정 셋에 한 갈래씩 보내는 길을 찾으세요. 반투명 거울 하나는 그대로 둡니다.' },
      { name: '벽이 있는 판', goal: '빨간 빛(△) 한 줄기로 결정 둘을 밝히세요.', taps: '조각 세 개를 한 번씩 돌리면 됩니다.', hint: '빛은 위쪽에서 아래로 내려옵니다. 벽에 닿는 갈래는 쓸 수 없으니, 다른 갈래로 두 결정을 모두 밝혀야 합니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 19, 20, 21, 25번 판입니다. 반투명 거울은 브라우저의 오늘의 퍼즐에도 자주 나옵니다.',

    page2H: '갈라진 빛을 이어 주는 생각',
    concepts: [
      {
        h: '돌리는 순서는 상관없다',
        body: '조각을 어떤 순서로 돌려도, 마지막 모양이 같으면 빛의 길도 같습니다. 중요한 것은 어떤 순서로 돌렸느냐가 아니라 풀린 판의 모양입니다.',
        q: '1번 판에서 돌리는 조각 셋(B3, A3, A5)을 A5, A3, B3 순서로 돌려도 풀린 판은 같을까요? 풀린 판에서 A3 거울은 왼쪽으로 가던 빛을 어느 쪽으로 보내나요?',
        lines: 3,
      },
      {
        h: '갈래마다 도착할 결정이 다르다',
        body: '빛이 갈라질 때마다 두 줄기는 서로 다른 길로 갑니다. 줄기를 하나씩 따로 따라가야 어느 결정이 어느 줄기로 켜지는지 알 수 있습니다.',
        q: '풀린 2번 판에서 D2 반투명 거울에서 갈라진 두 줄기는 각각 어느 결정을 향하나요?',
        q2: '곧게 간 줄기는 E2 반투명 거울에서 또 갈라집니다. 이 가운데 결정에 닿지 못하는 줄기는 어디로 가나요?',
        lines: 4,
      },
      {
        h: '갈래가 늘어도 결정은 그대로',
        body: '반투명 거울을 만날 때마다 줄기는 최대 하나씩 늘어납니다. 그래도 결정마다 같은 색 빛 한 줄기만 닿으면 켜집니다. 같은 결정에 두 줄기가 닿아도 결정은 한 번 켜질 뿐입니다.',
        q: '풀린 3번 판에서 빛은 모두 몇 줄기로 끝나나요? 그 줄기들은 모두 결정에 닿나요?',
        q2: '3번 판에서 D3 반투명 거울을 한 번 돌려 모양을 바꾸면 어느 결정이 꺼지나요? 그 갈래의 빛은 어디로 가게 되나요?',
        lines: 4,
      },
      {
        h: '벽에 닿은 갈래는 끝난다',
        body: '벽은 빛을 받아서 거기서 끝내 버립니다. 빛이 갈라져도 한 갈래가 벽에 닿으면 그 갈래는 거기서 끝나고, 나머지 갈래만 결정을 찾아갑니다.',
        q: '풀린 4번 판에서 B4 반투명 거울에서 갈라진 두 줄기는 각각 어떻게 끝나나요?',
        q2: '벽이 있던 A4 칸이 빈칸이었다면, 그 줄기는 어떻게 되었을까요?',
        lines: 4,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 매일 새로 나오는 오늘의 빛 퍼즐을 브라우저에서 바로 풀어 볼 수 있습니다. 반투명 거울이 자주 나옵니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '반투명 거울은 교과 밖 심화 주제입니다. 바탕이 되는 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'B3 반투명 거울, A3 거울, A5 반투명 거울을 한 번씩 돌립니다. B1 거울은 그대로 둡니다.', path: 'E3에서 왼쪽으로 간 빛이 B3 반투명 거울에서 둘이 됩니다. 위로 꺾인 갈래는 B2를 지나 B1 거울에서 왼쪽으로 꺾여 A1 결정에 닿습니다. 곧게 간 갈래는 A3 거울에서 아래로 꺾여 A4를 지나 A5 반투명 거울에서 또 둘이 됩니다. 오른쪽으로 꺾인 갈래는 B5, C5, D5를 지나 E5 결정에 닿고, 곧게 내려간 갈래는 판 밖으로 나갑니다.' },
      { taps: 'A2 거울, D2 반투명 거울, E2 반투명 거울을 한 번씩 돌립니다. D1 거울은 그대로 둡니다.', path: 'A5에서 위로 간 빛이 A2 거울에서 오른쪽으로 꺾여 B2, C2를 지나 D2 반투명 거울에서 둘이 됩니다. 위로 꺾인 갈래는 D1 거울에서 오른쪽으로 꺾여 E1 결정에 닿습니다. 곧게 간 갈래는 E2 반투명 거울에서 또 둘이 됩니다. 아래로 꺾인 갈래는 E3, E4를 지나 E5 결정에 닿고, 곧게 간 갈래는 판 밖으로 나갑니다.' },
      { taps: 'D4 거울, D2 반투명 거울, D1 거울을 한 번씩 돌립니다. D3 반투명 거울은 그대로 둡니다.', path: 'A4에서 오른쪽으로 간 빛이 D4 거울에서 위로 꺾여 D3 반투명 거울에서 둘이 됩니다. 왼쪽으로 꺾인 갈래는 C3 결정에 닿습니다. 곧게 올라간 갈래는 D2 반투명 거울에서 또 둘이 되어, 오른쪽 갈래는 E2 결정에 닿고, 곧게 올라간 갈래는 D1 거울에서 오른쪽으로 꺾여 E1 결정에 닿습니다.' },
      { taps: 'B4 반투명 거울, B5 거울, D5 거울을 한 번씩 돌립니다. D4 반투명 거울은 그대로 둡니다.', path: 'D1에서 아래로 간 빛이 D4 반투명 거울에서 둘이 됩니다. 곧게 내려간 갈래는 D5 거울에서 오른쪽으로 꺾여 E5 결정에 닿습니다. 왼쪽으로 꺾인 갈래는 C4를 지나 B4 반투명 거울에서 또 둘이 됩니다. 아래로 꺾인 갈래는 B5 거울에서 왼쪽으로 꺾여 A5 결정에 닿고, 곧게 간 갈래는 A4 벽에 닿아 끝납니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 같습니다. 풀린 판의 모양이 같으면 길도 같고, 순서는 결과에 영향이 없습니다. 풀린 판의 A3 거울은 왼쪽으로 가던 빛을 아래로 보냅니다.',
      '2. 위로 꺾인 줄기는 D1 거울을 거쳐 E1 결정으로, 곧게 간 줄기는 E2 반투명 거울로 가서 갈라지고, E2에서 아래로 꺾인 갈래는 E5 결정에 닿고, 곧게 간 갈래는 오른쪽으로 판 밖으로 나가 결정에 닿지 못합니다.',
      '3. 세 줄기로 끝납니다. 모두 결정(C3, E2, E1)에 닿습니다. D3을 돌리면 왼쪽으로 꺾이던 갈래가 오른쪽으로 꺾여서 C3 결정이 꺼지고, 그 갈래는 E3을 지나 판 밖으로 나갑니다.',
      '4. 아래로 꺾인 줄기는 B5 거울을 거쳐 A5 결정에 닿고, 곧게 간 줄기는 A4 벽에 닿아 끝납니다. 벽이 없고 빈칸이었다면 그 줄기는 A4를 지나 판 밖으로 나갔을 것입니다.',
    ],
  },

  en: {
    pageTitle: 'Send Every Split Beam Home: a printable beam splitter worksheet, level 2',
    navLabel: 'Printable worksheet: Send Every Split Beam Home',
    desc: 'A free printable worksheet where students follow every branch of a split beam of light to the crystals, on four chapter 2 boards of PRISM, a light puzzle by A Driven, including a board with a wall that stops light. Black and white, with an answer key.',
    level: 'Ages 10 to 12 (extension)',
    meta: 'Ages 10 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four chapter 2 boards that have two or more beam splitters. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students work out how to turn the mirrors and beam splitters so every branch of the split light finds a crystal. On the back, they think about the order of turns, choosing between branches, counting the branches that reach crystals, and a branch that a wall stops.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, blue ○).',
      'Beam splitters are an extension topic beyond the standard curriculum. The reflection behind them is taught in upper elementary science. It is easier after the “Splitting Light in Two” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: beam splitters',

    kicker: 'PRISM worksheet · Beam splitters, level 2',
    title: 'Send Every Split Beam Home',
    subtitle: 'Boards where each branch needs a path',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Light leaves the source (the square box) in the direction of its small arrow. It keeps going straight until it meets something.',
      'When light reaches a beam splitter (the piece drawn with two lines), it becomes two beams. One carries on straight the way it came, and one bends 90 degrees like it would off a mirror. Both beams have the same color. A square with diagonal stripes is a wall. Light that reaches a wall ends there.',
      'Each tap turns a mirror or a beam splitter 90 degrees, so it swaps between a “/” shape and a “\\” shape. Crystals, sources and walls never move. The board is solved when every crystal (hexagon) receives light of the color drawn inside it.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', splitter: 'Beam splitter', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces you would turn, then draw the path of the light from the source to the crystals in pencil. When the light splits, draw both beams.',
    boards: [
      { name: 'One branch up, one branch down', goal: 'Light both crystals with the one red beam (△).', taps: 'Turn three pieces once each.', hint: 'Follow the two beams from the beam splitter one at a time. The crystals are at the top left and the bottom right. One piece does not need turning.' },
      { name: 'Two branches, two mirrors', goal: 'Light both crystals with the one blue beam (○).', taps: 'Turn three pieces once each.', hint: 'Start by turning the first mirror the light reaches. The way to the top crystal and the way to the bottom crystal are different.' },
      { name: 'One beam, three crystals', goal: 'Light all three crystals with the one blue beam (○).', taps: 'Turn three pieces once each.', hint: 'Two beam splitters turn the beam into three branches. Find a way to send one branch to each crystal. One beam splitter stays as it is.' },
      { name: 'A board with a wall', goal: 'Light both crystals with the one red beam (△).', taps: 'Turn three pieces once each.', hint: 'The light comes down from the top. A branch that reaches the wall is no use, so the other branches must light both crystals.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 19, 20, 21 and 25 of the PRISM app. Beam splitters also show up often in the daily puzzle in the browser.',

    page2H: 'Ways of thinking about connecting split beams',
    concepts: [
      {
        h: 'The order of the turns does not matter',
        body: 'Whatever order you turn the pieces in, the light follows the same paths if the final shapes are the same. What matters is the solved board, not the order you turned things in.',
        q: 'On board 1, if you turn the three pieces (B3, A3, A5) in the order A5, A3, B3, is the solved board the same? On the solved board, which way does the mirror in A3 send the light that is travelling left?',
        lines: 3,
      },
      {
        h: 'Each branch has its own crystal',
        body: 'Each time the light splits, the two beams go different ways. Follow one beam at a time to see which beam lights which crystal.',
        q: 'On the solved board 2, which crystal does each of the two beams from the beam splitter in D2 head for?',
        q2: 'The beam that goes straight splits again at the beam splitter in E2. Which of those beams cannot reach a crystal, and where does it go?',
        lines: 4,
      },
      {
        h: 'More branches, same crystals',
        body: 'Each beam splitter the light meets can add a beam. A crystal still lights up as long as one beam reaches it. If two beams reach the same crystal, it just stays lit.',
        q: 'On the solved board 3, how many beams does the light end up as? Do all of them reach a crystal?',
        q2: 'On board 3, if you turn the beam splitter in D3 once, which crystal goes dark? Where does that branch go instead?',
        lines: 4,
      },
      {
        h: 'A branch that hits a wall ends',
        body: 'A wall takes in the light that reaches it and stops it there. When the light splits and one branch hits a wall, that branch ends and only the other branches can find crystals.',
        q: 'On the solved board 4, how does each of the two beams from the beam splitter in B4 end?',
        q2: 'If the cell A4 had been empty instead of a wall, what would have happened to that beam?',
        lines: 4,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play the daily light puzzle, a new set of three every day, right in the browser. Beam splitters come up often.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Beam splitters are an extension topic. The reflection behind them is taught in upper elementary science.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the beam splitter in B3, the mirror in A3 and the beam splitter in A5 once each. Leave the mirror in B1 alone.', path: 'The light going left from E3 splits at the beam splitter in B3. The beam that bends up passes B2 and bends left at the mirror in B1 to reach the crystal at A1. The beam that goes straight bends down at the mirror in A3, passes A4 and splits again at the beam splitter in A5. The beam that bends right passes B5, C5 and D5 and reaches the crystal at E5. The beam that goes straight down leaves the board.' },
      { taps: 'Turn the mirror in A2 and the beam splitters in D2 and E2 once each. Leave the mirror in D1 alone.', path: 'The light going up from A5 bends right at the mirror in A2, passes B2 and C2 and splits at the beam splitter in D2. The beam that bends up bends right at the mirror in D1 and reaches the crystal at E1. The beam that goes straight splits again at the beam splitter in E2. The beam that bends down passes E3 and E4 and reaches the crystal at E5. The beam that goes straight leaves the board.' },
      { taps: 'Turn the mirrors in D4 and D1 and the beam splitter in D2 once each. Leave the beam splitter in D3 alone.', path: 'The light going right from A4 bends up at the mirror in D4 and splits at the beam splitter in D3. The beam that bends left reaches the crystal at C3. The beam that goes straight up splits again at the beam splitter in D2: the beam that bends right reaches the crystal at E2, and the beam that goes straight up bends right at the mirror in D1 and reaches the crystal at E1.' },
      { taps: 'Turn the beam splitter in B4 and the mirrors in B5 and D5 once each. Leave the beam splitter in D4 alone.', path: 'The light going down from D1 splits at the beam splitter in D4. The beam that goes straight down bends right at the mirror in D5 and reaches the crystal at E5. The beam that bends left passes C4 and splits again at the beam splitter in B4. The beam that bends down bends left at the mirror in B5 and reaches the crystal at A5. The beam that goes straight hits the wall in A4 and ends.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. Yes. If the final shapes are the same, the paths are the same, and the order makes no difference. On the solved board the mirror in A3 sends the light that is travelling left down.',
      '2. The beam that bends up goes by the mirror in D1 to the crystal at E1. The beam that goes straight reaches the beam splitter in E2 and splits again. There, the beam that bends down reaches the crystal at E5, and the beam that goes straight leaves the board without reaching a crystal.',
      '3. Three beams, and all of them reach a crystal (C3, E2 and E1). Turning D3 makes the beam that bent left bend right instead, so the crystal at C3 goes dark and that beam passes E3 and leaves the board.',
      '4. The beam that bends down reaches the crystal at A5 by way of the mirror in B5. The beam that goes straight hits the wall in A4 and ends. With an empty cell there, it would have passed A4 and left the board.',
    ],
  },
  es: {
    pageTitle: 'Todos los haces a su cristal: ficha imprimible sobre el espejo semitransparente, nivel intermedio',
    navLabel: 'Ficha imprimible: Todos los haces a su cristal',
    desc: 'Ficha imprimible gratuita con cuatro tableros de varios espejos semitransparentes: se sigue a lápiz cada rayo dividido hasta llevarlo a un cristal. Con tableros del capítulo 2 de PRISM, el juego de puzles de óptica de A Driven, incluida luz que se detiene en un muro. En blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria (ampliación)',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + 1 de soluciones · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros del capítulo 2 que tienen dos o más espejos semitransparentes. Tiene una hoja A4 (2 caras) y una hoja de soluciones para el profesorado. En el anverso se busca cómo girar espejos y espejos semitransparentes para que todos los rayos divididos lleguen a un cristal; en el reverso se piensa en el orden de los giros, en elegir entre ramas, en contar las ramas que llegan a un cristal y en la rama que detiene un muro.',
      'Se puede resolver impresa en blanco y negro: cada color de luz lleva también una forma (rojo △, azul ○).',
      'El espejo semitransparente no aparece directamente en el currículo: es un tema de ampliación. La reflexión en la que se basa se estudia en 5.º y 6.º de primaria (la luz y sus propiedades, en Conocimiento del Medio). Resulta más fácil después de «Divide la luz en dos».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Soluciones en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Más sobre cada principio: guía para docentes',
    learnLink: 'Explicación del concepto: el espejo semitransparente (divisor de haz)',

    kicker: 'Ficha PRISM · Espejo semitransparente, nivel intermedio',
    title: 'Todos los haces a su cristal',
    subtitle: 'Tableros donde cada rama necesita su camino',
    fields: ['Nombre', 'Curso y grupo', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz sale de la fuente (el cuadrado) en el sentido de su flechita. Avanza en línea recta hasta que encuentra algo.',
      'Al llegar a un espejo semitransparente (la pieza de dos líneas), la luz se convierte en dos rayos: uno sigue recto en la misma dirección y el otro se desvía 90° como en un espejo. Los dos rayos son del mismo color. El cuadrado rayado es un muro: la luz que llega a él se detiene allí.',
      'Cada vez que giras un espejo o un espejo semitransparente, rota 90° y pasa de la forma «/» a «\\» o al revés. Los cristales, las fuentes y los muros no se mueven. El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado en su interior.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fuente de luz', mirror: 'Espejo', splitter: 'Espejo semitransparente', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar y dibuja a lápiz el camino de la luz desde la fuente hasta los cristales. Si la luz se divide, dibuja los dos rayos.',
    boards: [
      { name: 'Una rama arriba, otra abajo', goal: 'Ilumina los dos cristales con un solo rayo rojo (△).', taps: 'Gira tres piezas una vez cada una.', hint: 'Sigue por separado los dos rayos del espejo semitransparente. Los cristales están arriba a la izquierda y abajo a la derecha. Hay una pieza que no hace falta girar.' },
      { name: 'Dos ramas, dos espejos', goal: 'Ilumina los dos cristales con un solo rayo azul (○).', taps: 'Gira tres piezas una vez cada una.', hint: 'Empieza girando el primer espejo que encuentra la luz. El camino al cristal de arriba y el camino al de abajo son distintos.' },
      { name: 'Un rayo, tres cristales', goal: 'Ilumina los tres cristales con un solo rayo azul (○).', taps: 'Gira tres piezas una vez cada una.', hint: 'Dos espejos semitransparentes multiplican el rayo hasta tres ramas. Busca cómo mandar una rama a cada cristal. Un espejo semitransparente se queda como está.' },
      { name: 'Un tablero con muro', goal: 'Ilumina los dos cristales con un solo rayo rojo (△).', taps: 'Gira tres piezas una vez cada una.', hint: 'La luz baja desde arriba. La rama que choca con el muro no sirve, así que las otras ramas deben iluminar los dos cristales.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 19, 20, 21 y 25 de la app PRISM. Los espejos semitransparentes también salen a menudo en el puzle diario del navegador.',

    page2H: 'Ideas para conectar la luz dividida',
    concepts: [
      {
        h: 'El orden de los giros no importa',
        body: 'Gires las piezas en el orden que sea, si la posición final es la misma, el camino de la luz también lo es. Lo que importa no es el orden de los giros, sino cómo queda el tablero resuelto.',
        q: 'En el tablero 1, si giras las tres piezas (B3, A3, A5) en el orden A5, A3, B3, ¿queda igual el tablero resuelto? En el tablero resuelto, ¿hacia dónde envía el espejo A3 la luz que va a la izquierda?',
        lines: 3,
      },
      {
        h: 'Cada rama llega a un cristal distinto',
        body: 'Cada vez que la luz se divide, los dos rayos toman caminos distintos. Hay que seguirlos uno a uno para saber qué rayo enciende cada cristal.',
        q: 'En el tablero 2 resuelto, ¿hacia qué cristal va cada uno de los dos rayos que salen del espejo semitransparente D2?',
        q2: 'El rayo que sigue recto se divide otra vez en el espejo semitransparente E2. De esos dos, ¿adónde va el que no llega a ningún cristal?',
        lines: 4,
      },
      {
        h: 'Más ramas, los mismos cristales',
        body: 'Cada espejo semitransparente añade como mucho un rayo. Aun así, a cada cristal le basta un rayo de su color para encenderse. Si le llegan dos, se enciende igual, una sola vez.',
        q: 'En el tablero 3 resuelto, ¿en cuántos rayos termina la luz? ¿Llegan todos a un cristal?',
        q2: 'En el tablero 3, si giras una vez el espejo semitransparente D3, ¿qué cristal se apaga? ¿Adónde va entonces esa rama?',
        lines: 4,
      },
      {
        h: 'La rama que llega a un muro termina',
        body: 'El muro recibe la luz y la detiene. Aunque la luz se divida, la rama que llega a un muro termina allí, y solo las demás ramas buscan cristales.',
        q: 'En el tablero 4 resuelto, ¿cómo termina cada uno de los dos rayos que salen del espejo semitransparente B4?',
        q2: 'Si la casilla A4, donde está el muro, estuviera vacía, ¿qué le pasaría a ese rayo?',
        lines: 4,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz diario, nuevo cada día. Los espejos semitransparentes salen a menudo.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'El espejo semitransparente es un tema de ampliación. La reflexión en la que se basa se estudia en 5.º y 6.º de primaria.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales citando la fuente (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: { r: 'rojo', g: 'verde', b: 'azul', tap: 'veces que se gira' },
    answers: [
      { taps: 'Gira una vez el espejo semitransparente B3, el espejo A3 y el espejo semitransparente A5. Deja el espejo B1 como está.', path: 'La luz que va a la izquierda desde E3 se divide en dos en el espejo semitransparente B3. La rama desviada hacia arriba pasa por B2, se desvía a la izquierda en el espejo B1 y llega al cristal A1. La rama recta se desvía hacia abajo en el espejo A3, pasa por A4 y se divide otra vez en el espejo semitransparente A5. La rama desviada a la derecha pasa por B5, C5 y D5 y llega al cristal E5; la que baja recta sale del tablero.' },
      { taps: 'Gira una vez el espejo A2 y los espejos semitransparentes D2 y E2. Deja el espejo D1 como está.', path: 'La luz que sube desde A5 se desvía a la derecha en el espejo A2, pasa por B2 y C2 y se divide en dos en el espejo semitransparente D2. La rama desviada hacia arriba se desvía a la derecha en el espejo D1 y llega al cristal E1. La rama recta se divide otra vez en el espejo semitransparente E2: la desviada hacia abajo pasa por E3 y E4 y llega al cristal E5; la recta sale del tablero.' },
      { taps: 'Gira una vez el espejo D4, el espejo semitransparente D2 y el espejo D1. Deja el espejo semitransparente D3 como está.', path: 'La luz que va a la derecha desde A4 se desvía hacia arriba en el espejo D4 y se divide en dos en el espejo semitransparente D3. La rama desviada a la izquierda llega al cristal C3. La que sube recta se divide otra vez en el espejo semitransparente D2: la rama de la derecha llega al cristal E2, y la que sube recta se desvía a la derecha en el espejo D1 y llega al cristal E1.' },
      { taps: 'Gira una vez el espejo semitransparente B4 y los espejos B5 y D5. Deja el espejo semitransparente D4 como está.', path: 'La luz que baja desde D1 se divide en dos en el espejo semitransparente D4. La rama que baja recta se desvía a la derecha en el espejo D5 y llega al cristal E5. La desviada a la izquierda pasa por C4 y se divide otra vez en el espejo semitransparente B4: la desviada hacia abajo se desvía a la izquierda en el espejo B5 y llega al cristal A5; la recta choca con el muro A4 y termina.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Sí, queda igual. Si la posición final es la misma, el camino también: el orden no cambia el resultado. En el tablero resuelto, el espejo A3 envía hacia abajo la luz que va a la izquierda.',
      '2. El rayo desviado hacia arriba va al cristal E1 pasando por el espejo D1; el recto llega al espejo semitransparente E2 y se divide: la rama desviada hacia abajo llega al cristal E5 y la recta sale del tablero por la derecha sin llegar a ningún cristal.',
      '3. En tres rayos, y todos llegan a un cristal (C3, E2, E1). Si giras D3, la rama que se desviaba a la izquierda se desvía a la derecha: el cristal C3 se apaga y esa rama pasa por E3 y sale del tablero.',
      '4. El rayo desviado hacia abajo pasa por el espejo B5 y llega al cristal A5; el recto choca con el muro A4 y termina. Si A4 estuviera vacía, ese rayo pasaría por A4 y saldría del tablero.',
    ],
  },

  fr: {
    pageTitle: 'Chaque faisceau à son cristal : fiche imprimable sur le miroir semi-réfléchissant, niveau 2',
    navLabel: 'Fiche imprimable : Chaque faisceau à son cristal',
    desc: 'Fiche imprimable gratuite : sur quatre grilles comptant plusieurs miroirs semi-réfléchissants, on suit au crayon chaque faisceau divisé pour l’amener à un cristal. Grilles du chapitre 2 de PRISM, le jeu de casse-tête d’optique d’A Driven, avec aussi une lumière arrêtée par un mur. En noir et blanc, avec corrigé.',
    level: 'CM2 et 6e (approfondissement)',
    meta: 'CM2 et 6e · 2 pages A4 + 1 page de corrigé · Matériel : un crayon',
    intro: [
      'Fiche conçue à partir de quatre grilles du chapitre 2 comptant au moins deux miroirs semi-réfléchissants. Elle comprend une feuille A4 recto verso pour les élèves et une page de corrigé pour l’enseignant. Au recto, on cherche comment tourner miroirs et miroirs semi-réfléchissants pour que chaque faisceau divisé atteigne un cristal ; au verso, on étudie l’ordre des rotations, le choix entre les branches, le nombre de branches qui atteignent un cristal et la branche arrêtée par un mur.',
      'Elle fonctionne en noir et blanc : chaque couleur de lumière est aussi indiquée par une forme (rouge △, bleu ○).',
      'Le miroir semi-réfléchissant ne figure pas directement dans les programmes : c’est un sujet d’approfondissement. Il s’appuie sur la lumière et sa propagation, vues en sciences et technologie au cycle 3 ; les lois de la réflexion sont étudiées en seconde. Elle est plus facile après « Diviser la lumière en deux ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement pour un usage non commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : le miroir semi-réfléchissant (lame séparatrice)',

    kicker: 'Fiche PRISM · Miroir semi-réfléchissant, niveau 2',
    title: 'Chaque faisceau à son cristal',
    subtitle: 'Des grilles où chaque branche a besoin d’un chemin',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Règles du jeu',
    rules: [
      'La lumière sort de la source (le carré) dans le sens de sa petite flèche. Elle va tout droit jusqu’à ce qu’elle rencontre un objet.',
      'Quand la lumière atteint un miroir semi-réfléchissant (la pièce à deux traits), elle devient deux faisceaux : l’un continue tout droit, l’autre est dévié de 90° comme par un miroir. Les deux faisceaux ont la même couleur. Le carré hachuré est un mur : la lumière qui l’atteint s’y arrête.',
      'Chaque fois qu’on tourne un miroir ou un miroir semi-réfléchissant, il pivote de 90° : la forme « / » devient « \\ » et inversement. Les cristaux, les sources et les murs ne bougent pas. La grille est résolue quand chaque cristal (hexagone) reçoit une lumière de la couleur dessinée à l’intérieur.',
    ],
    legendH: 'Légende',
    legend: { source: 'Source de lumière', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner, puis tracez au crayon le trajet de la lumière de la source jusqu’aux cristaux. Quand la lumière se divise, tracez les deux faisceaux.',
    boards: [
      { name: 'Une branche en haut, une en bas', goal: 'Éclairez les deux cristaux avec un seul faisceau rouge (△).', taps: 'Tournez trois pièces une fois chacune.', hint: 'Suivez séparément les deux faisceaux issus du miroir semi-réfléchissant. Les cristaux sont en haut à gauche et en bas à droite. Une pièce n’a pas besoin d’être tournée.' },
      { name: 'Deux branches, deux miroirs', goal: 'Éclairez les deux cristaux avec un seul faisceau bleu (○).', taps: 'Tournez trois pièces une fois chacune.', hint: 'Commencez par tourner le premier miroir que rencontre la lumière. Le chemin vers le cristal du haut et celui vers le cristal du bas sont différents.' },
      { name: 'Un faisceau, trois cristaux', goal: 'Éclairez les trois cristaux avec un seul faisceau bleu (○).', taps: 'Tournez trois pièces une fois chacune.', hint: 'Deux miroirs semi-réfléchissants multiplient le faisceau jusqu’à trois branches. Trouvez comment envoyer une branche vers chaque cristal. Un miroir semi-réfléchissant reste tel quel.' },
      { name: 'Une grille avec un mur', goal: 'Éclairez les deux cristaux avec un seul faisceau rouge (△).', taps: 'Tournez trois pièces une fois chacune.', hint: 'La lumière descend depuis le haut. La branche qui atteint le mur ne sert à rien : les autres branches doivent éclairer les deux cristaux.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Pour aller plus loin',
    appNote: 'Ce sont les niveaux 19, 20, 21 et 25 de l’appli PRISM. Les miroirs semi-réfléchissants apparaissent aussi souvent dans le casse-tête du jour, en ligne.',

    page2H: 'Relier toutes les branches de lumière',
    concepts: [
      {
        h: 'L’ordre des rotations ne compte pas',
        body: 'Quel que soit l’ordre des rotations, si la position finale est la même, le trajet de la lumière est le même. Ce qui compte, ce n’est pas l’ordre, c’est l’aspect de la grille résolue.',
        q: 'Sur la grille 1, si l’on tourne les trois pièces (B3, A3, A5) dans l’ordre A5, A3, B3, la grille résolue est-elle la même ? Sur la grille résolue, où le miroir A3 envoie-t-il la lumière qui va vers la gauche ?',
        lines: 3,
      },
      {
        h: 'Chaque branche a son cristal',
        body: 'Chaque fois que la lumière se divise, les deux faisceaux prennent des chemins différents. Il faut les suivre un par un pour savoir quel faisceau allume quel cristal.',
        q: 'Sur la grille 2 résolue, vers quel cristal se dirige chacun des deux faisceaux issus du miroir semi-réfléchissant D2 ?',
        q2: 'Le faisceau qui va tout droit se divise de nouveau sur le miroir semi-réfléchissant E2. Où va celui qui n’atteint aucun cristal ?',
        lines: 4,
      },
      {
        h: 'Plus de branches, mêmes cristaux',
        body: 'Chaque miroir semi-réfléchissant ajoute au plus un faisceau. Pourtant, un seul faisceau de la bonne couleur suffit à allumer un cristal. Si deux faisceaux l’atteignent, il ne s’allume qu’une fois.',
        q: 'Sur la grille 3 résolue, en combien de faisceaux la lumière finit-elle ? Atteignent-ils tous un cristal ?',
        q2: 'Sur la grille 3, si l’on tourne une fois le miroir semi-réfléchissant D3, quel cristal s’éteint ? Où va alors cette branche ?',
        lines: 4,
      },
      {
        h: 'Une branche qui atteint un mur s’arrête',
        body: 'Le mur reçoit la lumière et l’arrête. Même si la lumière se divise, la branche qui atteint un mur s’y arrête, et seules les autres branches vont vers les cristaux.',
        q: 'Sur la grille 4 résolue, comment se termine chacun des deux faisceaux issus du miroir semi-réfléchissant B4 ?',
        q2: 'Si la case A4, où se trouve le mur, était vide, que deviendrait ce faisceau ?',
        lines: 4,
      },
    ],
    qrH: 'Essayer sans l’appli',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au casse-tête de lumière du jour, nouveau chaque jour. Les miroirs semi-réfléchissants y sont fréquents.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Le miroir semi-réfléchissant est un sujet d’approfondissement. Il s’appuie sur la propagation de la lumière (cycle 3) ; la réflexion est étudiée en seconde.',
    license: 'CC BY-NC 4.0 : partage et adaptation libres pour un usage non commercial, en citant la source (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé et explications',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { r: 'rouge', g: 'vert', b: 'bleu', tap: 'nombre de rotations' },
    answers: [
      { taps: 'Tournez une fois le miroir semi-réfléchissant B3, le miroir A3 et le miroir semi-réfléchissant A5. Laissez le miroir B1 tel quel.', path: 'La lumière qui part vers la gauche de E3 se divise en deux sur le miroir semi-réfléchissant B3. La branche déviée vers le haut passe par B2, est déviée vers la gauche par le miroir B1 et atteint le cristal A1. La branche qui va tout droit est déviée vers le bas par le miroir A3, passe par A4 et se divise de nouveau sur le miroir semi-réfléchissant A5. La branche déviée vers la droite passe par B5, C5 et D5 et atteint le cristal E5 ; celle qui descend tout droit sort de la grille.' },
      { taps: 'Tournez une fois le miroir A2 et les miroirs semi-réfléchissants D2 et E2. Laissez le miroir D1 tel quel.', path: 'La lumière qui monte de A5 est déviée vers la droite par le miroir A2, passe par B2 et C2 et se divise en deux sur le miroir semi-réfléchissant D2. La branche déviée vers le haut est déviée vers la droite par le miroir D1 et atteint le cristal E1. La branche qui va tout droit se divise de nouveau sur le miroir semi-réfléchissant E2 : celle déviée vers le bas passe par E3 et E4 et atteint le cristal E5 ; celle qui va tout droit sort de la grille.' },
      { taps: 'Tournez une fois le miroir D4, le miroir semi-réfléchissant D2 et le miroir D1. Laissez le miroir semi-réfléchissant D3 tel quel.', path: 'La lumière qui part vers la droite de A4 est déviée vers le haut par le miroir D4 et se divise en deux sur le miroir semi-réfléchissant D3. La branche déviée vers la gauche atteint le cristal C3. Celle qui monte tout droit se divise de nouveau sur le miroir semi-réfléchissant D2 : la branche de droite atteint le cristal E2, et celle qui monte tout droit est déviée vers la droite par le miroir D1 et atteint le cristal E1.' },
      { taps: 'Tournez une fois le miroir semi-réfléchissant B4 et les miroirs B5 et D5. Laissez le miroir semi-réfléchissant D4 tel quel.', path: 'La lumière qui descend de D1 se divise en deux sur le miroir semi-réfléchissant D4. La branche qui descend tout droit est déviée vers la droite par le miroir D5 et atteint le cristal E5. Celle déviée vers la gauche passe par C4 et se divise de nouveau sur le miroir semi-réfléchissant B4 : celle déviée vers le bas est renvoyée vers la gauche par le miroir B5 et atteint le cristal A5 ; celle qui va tout droit atteint le mur A4 et s’arrête.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Oui. Si la position finale est la même, le trajet aussi : l’ordre ne change pas le résultat. Sur la grille résolue, le miroir A3 envoie vers le bas la lumière qui va vers la gauche.',
      '2. Le faisceau dévié vers le haut passe par le miroir D1 et va au cristal E1 ; celui qui va tout droit atteint le miroir semi-réfléchissant E2 et se divise : la branche déviée vers le bas atteint le cristal E5, celle qui va tout droit sort de la grille par la droite sans atteindre de cristal.',
      '3. En trois faisceaux, qui atteignent tous un cristal (C3, E2, E1). Si l’on tourne D3, la branche déviée vers la gauche part vers la droite : le cristal C3 s’éteint et cette branche passe par E3 et sort de la grille.',
      '4. Le faisceau dévié vers le bas passe par le miroir B5 et atteint le cristal A5 ; celui qui va tout droit atteint le mur A4 et s’arrête. Si A4 était vide, ce faisceau traverserait A4 et sortirait de la grille.',
    ],
  },
};

export default {
  slug: 'beam-splitter-practice',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-11-29',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [19, 'E', 3],
    mirror: [19, 'B', 1],
    splitter: [19, 'B', 3],
    crystal: [19, 'A', 1],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'beam-splitter',
  text: TEXT,
};
