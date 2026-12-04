/**
 * 학습지 A4 「빛을 둘로 나누기」(`/worksheets/beam-splitter-basics/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 넷째 장: 2챕터 「분열」(반투명 거울) 기초. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 15, 16, 17, 18번 판(2챕터 앞쪽 네 판. 22번은 「빛의 길 찾기」가 이미 썼다). prism 저장소
 * `tools/make-worksheet-boards.ts --sheet beam-splitter-basics --site ../prism-site`가 엔진으로
 * 그리고 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다. 아래 길 설명은 정답 그림을 보고 적었다.
 * 반투명 거울: 들어온 빛을 직진 하나와 90도 꺾인 하나로 가른다(`src/engine/beam.ts`의 splitter).
 * "\" 모양에는 오른쪽·아래로 가던 빛이 각각 아래·오른쪽으로 꺾이고, "/" 모양에는 오른쪽·아래로
 * 가던 빛이 각각 위·왼쪽으로 꺾인다.
 *   15번(파랑, A1 오른쪽): D1 「\」에서 아래로 → D3 반투명 거울 「\」: 오른쪽 갈래는 E3 결정,
 *         직진 갈래는 D4 거울을 돌려 「\」로 만들면 오른쪽으로 꺾여 E4 결정. 처음에는 E3만 켜져 있다.
 *   16번(초록, A1 아래): A4 반투명 거울 「\」: 오른쪽 갈래는 B4, C4를 지나 D4 「/」에서 위로 D1 결정.
 *         직진 갈래는 A5 거울을 「\」로 돌려 오른쪽으로, C5 「/」에서 위로 C4(앞 갈래와 가로지름)를
 *         지나 C1 결정. 돌리는 것은 A5 하나.
 *   17번(초록, B1 아래): B3 반투명 거울 「/」: 아래로 온 빛이 왼쪽으로 꺾이는 갈래와 직진 갈래.
 *         A3 거울을 「\」로 돌리면 왼쪽 갈래가 위로 꺾여 A2 결정, B4 거울을 「/」로 돌리면 직진 갈래가
 *         왼쪽으로 꺾여 A4 결정. 처음에는 A3 「/」가 왼쪽 갈래를 A4 결정으로 보내 A4만 켜져 있다.
 *   18번(빨강, E3 왼쪽): B3까지 곧게 가서 A3 거울을 「\」로 돌리면 위로 → A2 「/」에서 오른쪽으로 →
 *         B2 반투명 거울을 「\」로 돌리면 한 갈래는 오른쪽으로 곧게 C2, D2, E2를 지나 판 밖으로, 한 갈래는
 *         아래로 B3(앞의 빛과 가로지름) → B4 반투명 거울을 「/」로 돌리면 왼쪽 갈래는 A4 결정, 직진 갈래는
 *         B5 결정. 처음에는 A3 「/」가 빛을 A4 결정으로 보내 A4만 켜져 있다. A2 거울은 이미 맞다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * 반투명 거울은 한국 2022 개정, NGSS, 영국 어디에도 직접 맞는 기준이 없다. 그래서 「교과 밖 심화」라고
 * 쓰고 바탕이 되는 반사([6과02-02])만 잇는다. 영어판은 NGSS·영국 기준과 잇지 않고 「extension」이라고 쓴다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 빛의 밝기(게임에는 밝기가 없다. 개념 페이지 「반투명 거울」의 「게임과 다른 점」에서 다룬다).
 * 앞 학습지와 개념 페이지의 문장을 되풀이하지 않고 새로 썼다. 「푸는 방법」과 화면 머리말은 공통 틀이다.
 * QR은 체험판에 반투명 거울이 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 * 2026-12-03: 일본어·중국어(간체)를 더했다. 내용은 ko와 같다. 교육과정은 학습지도요령(小3 「光と音の性質」, 中1 「光と音」)·
 * 의무교육 과정표준(小学科学 「光」, 初中物理 八年级 「光现象」)에 「つながります」「对应」 수준으로만 이었다.
 * 2026-12-03: 스페인어·프랑스어를 더했다. 반투명 거울은 es «espejo semitransparente», fr « miroir semi-réfléchissant ».
 *   교육과정은 「교과 밖 심화」로 쓰고 바탕(스페인 초등 5~6학년, 프랑스 cycle 3·seconde)만 이었다. 그림 없음.
 */

const BOARDS = [
  { id: 15, chapter: 2, taps: { D4: 1 } },
  { id: 16, chapter: 2, taps: { A5: 1 } },
  { id: 17, chapter: 2, taps: { A3: 1, B4: 1 } },
  { id: 18, chapter: 2, taps: { A3: 1, B2: 1, B4: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '빛을 둘로 나누기: 반투명 거울 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 빛을 둘로 나누기',
    desc: '반투명 거울이 빛 한 줄기를 둘로 나누는 것을 판 네 개에서 연필로 따라가 보는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM 2챕터 앞쪽 판들로, 갈라진 두 빛이 각각 어디로 가는지 그려 봅니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년 (교과 밖 심화)',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '반투명 거울이 나오는 2챕터 앞쪽 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 빛이 반투명 거울에서 둘로 갈라지는 길을 따라 모든 결정에 빛을 보내고, 뒷면에서는 갈라진 두 빛, 돌려도 그대로인 빛, 서로 가로지르는 빛, 결정에 닿지 않는 갈래를 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □, 파랑 ○).',
      '반투명 거울은 2022 개정 교육과정에 직접 나오지 않는 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다([6과02-02] 관련). 「거울로 빛 보내기」를 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 반투명 거울(빔 스플리터)',

    kicker: 'PRISM 학습지 · 반투명 거울 기초',
    title: '빛을 둘로 나누기',
    subtitle: '반투명 거울에서 갈라지는 빛의 길',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 빛이 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아갑니다.',
      '반투명 거울(선이 두 줄인 조각)에 닿은 빛은 둘이 됩니다. 한 줄기는 오던 방향으로 곧게 가고, 한 줄기는 거울처럼 90도 꺾입니다. 두 줄기의 색은 같습니다.',
      '거울과 반투명 거울은 한 번 돌리면 90도 돌아가서 「/」 모양과 「\\」 모양이 서로 바뀝니다. 결정과 광원은 움직이지 않습니다. 모든 결정(육각형)에 그 안에 그려진 색의 빛이 닿으면 풀린 것입니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', splitter: '반투명 거울', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고, 광원에서 결정까지 빛의 길을 연필로 그리세요. 갈라진 빛은 두 줄기를 모두 그립니다.',
    boards: [
      { name: '반투명 거울 하나', goal: '파란 빛(○) 한 줄기로 결정 두 개를 모두 밝히세요.', taps: '한 번 돌리면 됩니다.', hint: '처음에도 결정 하나는 이미 켜져 있습니다. 반투명 거울에서 갈라진 빛이 어디로 가는지 따라가 보세요.' },
      { name: '두 갈래가 만나는 판', goal: '초록 빛(□) 한 줄기로 결정 두 개를 모두 밝히세요.', taps: '한 번 돌리면 됩니다.', hint: '반투명 거울에서 갈라진 한 줄기는 이미 맞게 가고 있습니다. 곧게 가는 줄기를 따라가 보세요.' },
      { name: '한쪽만 켜진 판', goal: '초록 빛(□) 한 줄기로 결정 두 개를 모두 밝히세요.', taps: '두 번 돌리면 됩니다.', hint: '돌리기 전에도 결정 하나가 켜져 있지만, 위쪽 결정은 꺼져 있습니다. 반투명 거울은 돌리지 않습니다.' },
      { name: '반투명 거울 둘', goal: '빨간 빛(△) 한 줄기로 아래쪽 결정 두 개를 모두 밝히세요.', taps: '세 번 돌리면 됩니다.', hint: '반투명 거울 둘을 모두 돌려야 합니다. 맞게 놓여 있는 조각도 하나 있으니 그것은 그대로 둡니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 15, 16, 17, 18번 판입니다. 반투명 거울은 브라우저의 오늘의 퍼즐에도 자주 나옵니다.',

    page2H: '빛을 둘로 나누는 생각',
    concepts: [
      {
        h: '한 줄기가 두 줄기가 된다',
        body: '반투명 거울에 닿은 빛은 사라지거나 한 줄기만 남지 않고, 곧게 가는 빛과 꺾이는 빛 둘이 됩니다. 두 빛은 처음 빛과 같은 색입니다.',
        q: '1번 판에서 파란 빛이 반투명 거울(D3)에 닿으면 두 줄기가 각각 어느 쪽으로 가나요?',
        lines: 2,
      },
      {
        h: '돌리면 꺾이는 쪽만 바뀐다',
        body: '반투명 거울을 돌리면 꺾이는 빛이 가는 쪽이 바뀝니다. 곧게 가는 빛은 거울을 어느 모양으로 놓아도 그대로 곧게 갑니다. 이 판들에서는 반투명 거울을 돌리지 않아도 되는 때도 많습니다.',
        q: '3번 판에서 돌리기 전에는 어느 결정이 켜져 있나요? 풀린 판에서 그 결정은 반투명 거울에서 갈라진 두 줄기 가운데 어느 쪽 빛으로 켜지나요?',
        lines: 3,
      },
      {
        h: '갈라진 빛이 서로 지나칠 때',
        body: '갈라진 두 줄기가 같은 칸에서 만나도 서로 막지 않고 그대로 지나갑니다. 빛이 꺾이거나 갈라지는 것은 거울이나 반투명 거울이 있는 칸에서뿐입니다.',
        q: '풀린 2번 판에서 갈라진 두 갈래가 다시 만나는 칸은 어디인가요? 그 칸은 무엇으로 채워져 있나요?',
        q2: '그 칸에 거울이 놓여 있었다면 두 갈래에는 어떤 일이 생길까요?',
        lines: 3,
      },
      {
        h: '모든 갈래가 결정에 닿을 필요는 없다',
        body: '빛이 갈라지면 갈래가 늘어납니다. 그 갈래가 모두 결정에 닿아야 하는 것은 아닙니다. 어느 갈래는 판 밖으로 나가 버려도 괜찮습니다.',
        q: '4번 판에서 빛은 반투명 거울을 두 번 만납니다. 풀린 판에서 빛은 모두 몇 줄기로 끝나나요? 그 가운데 결정에 닿는 것은 몇 줄기인가요?',
        q2: '판 밖으로 나가는 줄기는 어느 반투명 거울에서 갈라졌고, 어느 칸들을 지나가나요?',
        lines: 5,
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
      { taps: 'D4 거울을 한 번 돌립니다. D1과 D3은 그대로 둡니다.', path: 'A1에서 오른쪽으로 간 빛이 D1에서 아래로 꺾이고, D3 반투명 거울에서 둘이 됩니다. 오른쪽으로 꺾인 갈래는 E3 결정에 닿습니다. 곧게 내려간 갈래는 D4에서 오른쪽으로 꺾여 E4 결정에 닿습니다.' },
      { taps: 'A5 거울을 한 번 돌립니다. A4, C5, D4는 그대로 둡니다.', path: 'A1에서 내려온 빛이 A4 반투명 거울에서 둘이 됩니다. 오른쪽으로 꺾인 갈래는 B4, C4를 지나 D4에서 위로 꺾여 D1 결정에 닿습니다. 곧게 내려간 갈래는 A5에서 오른쪽으로, C5에서 위로 꺾여 C4(앞의 갈래와 가로지름)를 지나 C1 결정에 닿습니다.' },
      { taps: 'A3과 B4 거울을 한 번씩 돌립니다. B3 반투명 거울은 그대로 둡니다.', path: 'B1에서 내려온 빛이 B3 반투명 거울에서 둘이 됩니다. 왼쪽으로 꺾인 갈래는 A3에서 위로 꺾여 A2 결정에 닿습니다. 곧게 내려간 갈래는 B4에서 왼쪽으로 꺾여 A4 결정에 닿습니다.' },
      { taps: 'A3 거울과 B2, B4 반투명 거울을 한 번씩 돌립니다. A2 거울은 그대로 둡니다.', path: 'E3에서 왼쪽으로 간 빛이 A3에서 위로, A2에서 오른쪽으로 꺾여 B2 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 C2, D2, E2를 지나 판 밖으로 나갑니다. 아래로 꺾인 갈래는 B3에서 앞의 빛과 가로지른 뒤 B4 반투명 거울에서 또 둘이 되어, 왼쪽 갈래는 A4 결정에, 곧게 내려간 갈래는 B5 결정에 닿습니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 한 줄기는 오른쪽으로 꺾여 E3 결정으로, 한 줄기는 곧게 아래로 D4 거울로 갑니다.',
      '2. A4 결정이 켜져 있습니다. 풀린 판에서는 반투명 거울(B3)에서 곧게 내려가 B4 거울에서 꺾인 갈래의 빛으로 켜집니다. 꺾이는 갈래는 A3 거울을 돌린 뒤 A2 결정을 켭니다.',
      '3. C4 칸이고, 거울 없이 빈칸입니다. 거울이 있었다면 그 칸을 지나던 두 줄기 가운데 두 줄기 모두 그 칸에서 꺾여 다른 곳으로 갔을 것입니다.',
      '4. 세 줄기로 끝납니다. 결정에 닿는 것은 두 줄기(A4, B5)입니다. 나머지 한 줄기는 B2 반투명 거울에서 곧게 간 갈래로, C2, D2, E2를 지나 판 밖으로 나갑니다.',
    ],
  },

  en: {
    pageTitle: 'Splitting Light in Two: a printable beam splitter worksheet',
    navLabel: 'Printable worksheet: Splitting Light in Two',
    desc: 'A free printable worksheet where students follow a beam of light as a beam splitter divides it into two, on four early chapter 2 boards of PRISM, a light puzzle by A Driven. Students draw where each of the two beams goes. Black and white, with an answer key.',
    level: 'Ages 10 to 12 (extension)',
    meta: 'Ages 10 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four early boards of chapter 2, where beam splitters first appear. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students follow the light as a beam splitter divides it in two and send it to every crystal. On the back, they think about the two beams, the beam that stays straight when you turn the splitter, beams that cross, and branches that never reach a crystal.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □, blue ○).',
      'Beam splitters are an extension topic beyond the standard curriculum. The reflection behind them is taught in upper elementary science. It is easier after the “Steering Light with Mirrors” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: beam splitters',

    kicker: 'PRISM worksheet · Beam splitter basics',
    title: 'Splitting Light in Two',
    subtitle: 'Where the two beams go',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Light leaves the source (the square box) in the direction of its small arrow. It keeps going straight until it meets something.',
      'When light reaches a beam splitter (the piece drawn with two lines), it becomes two beams. One carries on straight the way it came, and one bends 90 degrees like it would off a mirror. Both beams have the same color.',
      'Each tap turns a mirror or a beam splitter 90 degrees, so it swaps between a “/” shape and a “\\” shape. Crystals and sources never move. The board is solved when every crystal (hexagon) receives light of the color drawn inside it.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', splitter: 'Beam splitter', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces you would turn, then draw the path of the light from the source to the crystals in pencil. When the light splits, draw both beams.',
    boards: [
      { name: 'One beam splitter', goal: 'Light both crystals with the one blue beam (○).', taps: 'It takes one tap.', hint: 'One crystal is already lit before you turn anything. Follow where the two beams from the beam splitter go.' },
      { name: 'Two beams that meet', goal: 'Light both crystals with the one green beam (□).', taps: 'It takes one tap.', hint: 'One of the two beams from the beam splitter is already going the right way. Follow the one that stays straight.' },
      { name: 'Only one crystal is lit', goal: 'Light both crystals with the one green beam (□).', taps: 'It takes two taps.', hint: 'One crystal is lit before you turn anything, but the one at the top is dark. You do not turn the beam splitter.' },
      { name: 'Two beam splitters', goal: 'Light both crystals at the bottom with the one red beam (△).', taps: 'It takes three taps.', hint: 'You have to turn both beam splitters. One piece already starts out the right way, so leave it alone.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 15, 16, 17 and 18 of the PRISM app. Beam splitters also show up often in the daily puzzle in the browser.',

    page2H: 'Ways of thinking about splitting light',
    concepts: [
      {
        h: 'One beam becomes two',
        body: 'Light that reaches a beam splitter does not disappear and does not turn into just one beam. It becomes two: one that goes straight and one that bends. Both are the color of the light that came in.',
        q: 'On board 1, when the blue light reaches the beam splitter in D3, which way does each of the two beams go?',
        lines: 2,
      },
      {
        h: 'Turning changes only the bending beam',
        body: 'When you turn a beam splitter, the beam that bends goes the other way. The beam that goes straight keeps going straight whichever way the splitter is turned. On these boards you often do not need to turn the beam splitter at all.',
        q: 'On board 3, which crystal is lit before you turn anything? On the solved board, which of the two beams from the beam splitter lights that crystal?',
        lines: 3,
      },
      {
        h: 'When split beams cross',
        body: 'When two split beams meet in a cell, they do not block each other and each carries on as it was. Light bends or splits only in a cell that holds a mirror or a beam splitter.',
        q: 'On the solved board 2, the two branches from the splitter meet again in one cell. Which cell is it, and what fills it?',
        q2: 'What would happen to the two beams if a mirror stood in that cell?',
        lines: 3,
      },
      {
        h: 'Not every branch has to reach a crystal',
        body: 'Each split adds a branch. Not every branch has to end on a crystal. One may simply leave the board.',
        q: 'On board 4 the light meets a beam splitter twice. On the solved board, how many beams does the light end up as? How many of them reach a crystal?',
        q2: 'Which beam splitter does the beam that leaves the board split off from, and which cells does it pass through?',
        lines: 5,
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
      { taps: 'Turn the mirror in D4 once. Leave D1 and D3 alone.', path: 'The light going right from A1 bends down at D1 and splits at the beam splitter in D3. The beam that bends right reaches the crystal at E3. The beam that goes straight down bends right at D4 and reaches the crystal at E4.' },
      { taps: 'Turn the mirror in A5 once. Leave A4, C5 and D4 alone.', path: 'The light coming down from A1 splits at the beam splitter in A4. The beam that bends right passes B4 and C4, bends up at D4 and reaches the crystal at D1. The beam that goes straight down bends right at A5 and up at C5, passes C4 (crossing the first beam) and reaches the crystal at C1.' },
      { taps: 'Turn the mirrors in A3 and B4 once each. Leave the beam splitter in B3 alone.', path: 'The light coming down from B1 splits at the beam splitter in B3. The beam that bends left bends up at A3 and reaches the crystal at A2. The beam that goes straight down bends left at B4 and reaches the crystal at A4.' },
      { taps: 'Turn the mirror in A3 and the beam splitters in B2 and B4 once each. Leave the mirror in A2 alone.', path: 'The light going left from E3 bends up at A3 and right at A2, then splits at the beam splitter in B2. The beam that goes straight passes C2, D2 and E2 and leaves the board. The beam that bends down crosses the first beam in B3 and splits again at the beam splitter in B4: the beam that bends left reaches the crystal at A4, and the beam that goes straight down reaches the crystal at B5.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. One beam bends right and reaches the crystal at E3. The other goes straight down to the mirror in D4.',
      '2. The crystal at A4. On the solved board it is lit by the beam that goes straight down from the beam splitter (B3) and bends at the mirror in B4. The beam that bends left, after the mirror in A3 is turned, lights the crystal at A2.',
      '3. In C4, which is an empty cell with no mirror. With a mirror there, both beams passing through would have bent in that cell and gone somewhere else.',
      '4. Three beams. Two reach a crystal (A4 and B5). The third is the beam that goes straight on at the beam splitter in B2: it passes C2, D2 and E2 and leaves the board.',
    ],
  },

  ja: {
    pageTitle: '光を2つに分ける：ハーフミラーの学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：光を2つに分ける',
    desc: 'ハーフミラーが1本の光を2本に分けるようすを、4つの盤面で鉛筆でたどる無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISM第2章のはじめの盤面を使い、分かれた2本の光がそれぞれどこへ進むかをかきます。白黒印刷対応、解答つき。',
    level: '小学5・6年（発展）',
    meta: '小学5・6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      'ハーフミラーが登場する第2章のはじめの4つの盤面でつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、ハーフミラーで2つに分かれる光の道をたどって、すべての結晶に光を届けます。裏では、分かれた2本の光、回しても変わらない光、交差する光、結晶に届かない枝分かれについて考えます。',
      '白黒で印刷しても解けます。光の色は図形でも区別できます（赤△、緑□、青○）。',
      'ハーフミラーは学習指導要領に直接は出てこない発展的な内容です。もとになる光の反射は、小学校3年「光と音の性質」や中学校1年「光と音」につながります。学習プリント「鏡で光を送ろう」を先に解いておくと取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：ハーフミラー（ビームスプリッター）',

    kicker: 'PRISM学習プリント · ハーフミラー基礎',
    title: '光を2つに分ける',
    subtitle: 'ハーフミラーで分かれる光の道',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から小さな矢印の向きに光が出ます。光は何かに当たるまでまっすぐ進みます。',
      'ハーフミラー（線が2本のピース）に当たった光は2本になります。1本は来た向きにまっすぐ進み、もう1本は鏡と同じように90度曲がります。2本の光の色は同じです。',
      '鏡とハーフミラーは1回回すと90度回って、「/」の形と「\\」の形が入れかわります。結晶と光源は動きません。すべての結晶（六角形）に、中にかかれた色の光が当たればクリアです。',
    ],
    legendH: '記号',
    legend: { source: '光源', mirror: '鏡', splitter: 'ハーフミラー', crystal: '結晶', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み、光源から結晶までの光の道を鉛筆でかきましょう。分かれた光は2本ともかきます。',
    boards: [
      { name: 'ハーフミラー1枚', goal: '青い光（○）1本で、2つの結晶をどちらも灯しましょう。', taps: '1回回せば解けます。', hint: 'はじめから結晶が1つ灯っています。ハーフミラーで分かれた光がどこへ行くかたどってみましょう。' },
      { name: '2本が出会う盤面', goal: '緑の光（□）1本で、2つの結晶をどちらも灯しましょう。', taps: '1回回せば解けます。', hint: 'ハーフミラーで分かれた1本は、もう正しく進んでいます。まっすぐ進むほうをたどってみましょう。' },
      { name: '片方だけ灯った盤面', goal: '緑の光（□）1本で、2つの結晶をどちらも灯しましょう。', taps: '2回回せば解けます。', hint: '回す前から結晶が1つ灯っていますが、上の結晶は消えています。ハーフミラーは回しません。' },
      { name: 'ハーフミラー2枚', goal: '赤い光（△）1本で、下の2つの結晶をどちらも灯しましょう。', taps: '3回回せば解けます。', hint: 'ハーフミラーは2枚とも回します。はじめから正しい向きのピースも1つあるので、それはそのままにします。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの15、16、17、18面です。ハーフミラーはブラウザの「今日のパズル」にもよく出てきます。',

    page2H: '光を2つに分けるときの考え方',
    concepts: [
      {
        h: '1本の光が2本になる',
        body: 'ハーフミラーに当たった光は、消えたり1本だけ残ったりせず、まっすぐ進む光と曲がる光の2本になります。2本とも、もとの光と同じ色です。',
        q: '1番の盤面で、青い光がハーフミラー（D3）に当たると、2本の光はそれぞれどちらへ進みますか？',
        lines: 2,
      },
      {
        h: '回すと曲がる向きだけが変わる',
        body: 'ハーフミラーを回すと、曲がる光の向きが変わります。まっすぐ進む光は、どちらの形に置いてもそのまままっすぐ進みます。これらの盤面では、ハーフミラーを回さなくてよいことも多くあります。',
        q: '3番の盤面で、回す前に灯っている結晶はどれですか？解けた盤面で、その結晶はハーフミラーで分かれた2本のうち、どちらの光で灯りますか？',
        lines: 3,
      },
      {
        h: '分かれた光がすれちがうとき',
        body: '分かれた2本の光が同じマスで出会っても、たがいにじゃまをせず、そのまま通りぬけます。光が曲がったり分かれたりするのは、鏡やハーフミラーのあるマスだけです。',
        q: '解けた2番の盤面で、分かれた2本がふたたび出会うマスはどこですか？そのマスには何がありますか？',
        q2: 'そのマスに鏡が置かれていたら、2本の光はどうなるでしょう？',
        lines: 3,
      },
      {
        h: 'すべての枝が結晶に届かなくてもよい',
        body: '光が分かれると、枝が増えます。その枝がすべて結晶に届く必要はありません。盤面の外へ出ていってしまう枝があってもかまいません。',
        q: '4番の盤面で、光はハーフミラーに2回出会います。解けた盤面で、光は最後に何本になりますか？そのうち結晶に届くのは何本ですか？',
        q2: '盤面の外へ出る光は、どのハーフミラーで分かれ、どのマスを通りますか？',
        lines: 5,
      },
    ],
    qrH: 'アプリなしでやってみる',
    qrBody: 'スマートフォンのカメラで読み取ると、毎日新しく出る「今日の光パズル」をブラウザですぐに解けます。ハーフミラーもよく出てきます。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'ハーフミラーは発展的な内容です。もとになる光の反射は、小学校3年「光と音の性質」や中学校1年「光と音」につながります。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { r: '赤', g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'D4の鏡を1回回します。D1とD3はそのままです。', path: 'A1から右へ進んだ光はD1で下へ曲がり、D3のハーフミラーで2本になります。右へ曲がった光はE3の結晶に当たります。まっすぐ下りた光はD4で右へ曲がり、E4の結晶に当たります。' },
      { taps: 'A5の鏡を1回回します。A4、C5、D4はそのままです。', path: 'A1から下りてきた光は、A4のハーフミラーで2本になります。右へ曲がった光はB4、C4を通り、D4で上へ曲がってD1の結晶に当たります。まっすぐ下りた光はA5で右へ、C5で上へ曲がり、C4（先の光と交差）を通ってC1の結晶に当たります。' },
      { taps: 'A3とB4の鏡を1回ずつ回します。B3のハーフミラーはそのままです。', path: 'B1から下りてきた光は、B3のハーフミラーで2本になります。左へ曲がった光はA3で上へ曲がり、A2の結晶に当たります。まっすぐ下りた光はB4で左へ曲がり、A4の結晶に当たります。' },
      { taps: 'A3の鏡と、B2、B4のハーフミラーを1回ずつ回します。A2の鏡はそのままです。', path: 'E3から左へ進んだ光は、A3で上へ、A2で右へ曲がり、B2のハーフミラーで2本になります。まっすぐ進んだ光はC2、D2、E2を通って盤面の外へ出ます。下へ曲がった光はB3で先の光と交差し、B4のハーフミラーでまた2本になります。左へ曲がった光はA4の結晶に、まっすぐ下りた光はB5の結晶に当たります。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 1本は右へ曲がってE3の結晶へ、もう1本はまっすぐ下へ進んでD4の鏡へ向かいます。',
      '2. A4の結晶が灯っています。解けた盤面では、ハーフミラー（B3）からまっすぐ下りてB4の鏡で曲がった光で灯ります。曲がるほうの光は、A3の鏡を回したあとA2の結晶を灯します。',
      '3. C4のマスで、鏡のない空きマスです。鏡があったら、そのマスを通る2本の光はどちらもそこで曲がり、別の場所へ行ってしまいます。',
      '4. 3本になります。結晶に届くのは2本（A4、B5）です。残りの1本はB2のハーフミラーでまっすぐ進んだ光で、C2、D2、E2を通って盤面の外へ出ます。',
    ],
  },

  'zh-Hans': {
    pageTitle: '把光一分为二：半透镜学习单（可打印）',
    navLabel: '可打印学习单：把光一分为二',
    desc: '在 4 个盘面上用铅笔追踪半透镜把一束光分成两束的过程，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 第 2 章开头的盘面，画出分开的两束光各自去了哪里。适合黑白打印，附答案。',
    level: '小学五、六年级（拓展）',
    meta: '小学五、六年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这份学习单用第 2 章开头出现半透镜的 4 个盘面做成，包括一张 A4（正反 2 页）和一页给老师用的答案。正面沿着在半透镜处一分为二的光路，把光送到所有结晶；反面思考分开的两束光、转动后不变的光、交叉的光，以及到不了结晶的分支。',
      '黑白打印也能做。光的颜色还用图形区分（红 △、绿 □、蓝 ○）。',
      '半透镜不在课程标准之内，属于拓展内容。它所依据的光的反射，对应小学科学“光”和初中物理八年级“光现象”中光的反射的内容。先做过学习单“用镜子送光”再做会更容易。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：半透镜（分束器）',

    kicker: 'PRISM 学习单 · 半透镜基础',
    title: '把光一分为二',
    subtitle: '在半透镜处分开的光路',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '光从光源（方形盒子）沿小箭头的方向射出。光在碰到东西之前一直沿直线前进。',
      '照到半透镜（画有两条线的零件）上的光会变成两束：一束沿原来的方向直走，一束像遇到镜子一样转 90 度。两束光颜色相同。',
      '镜子和半透镜每转一次转 90 度，在“/”和“\\”两种形状之间切换。结晶和光源不能动。所有结晶（六边形）都照到里面所画颜色的光，就过关了。',
    ],
    legendH: '图例',
    legend: { source: '光源', mirror: '镜子', splitter: '半透镜', crystal: '结晶', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件，再用铅笔画出从光源到结晶的光路。光分开后，两束都要画。',
    boards: [
      { name: '一片半透镜', goal: '用一束蓝光（○）点亮两个结晶。', taps: '转 1 次即可。', hint: '一开始就有一个结晶亮着。沿着半透镜分出的光，看看它们去了哪里。' },
      { name: '两束光相遇', goal: '用一束绿光（□）点亮两个结晶。', taps: '转 1 次即可。', hint: '半透镜分出的一束光已经走对了。沿着直走的那一束看看。' },
      { name: '只亮了一边', goal: '用一束绿光（□）点亮两个结晶。', taps: '转 2 次即可。', hint: '转动之前已有一个结晶亮着，但上面的结晶是暗的。半透镜不用转。' },
      { name: '两片半透镜', goal: '用一束红光（△）点亮下方的两个结晶。', taps: '转 3 次即可。', hint: '两片半透镜都要转。有一个零件本来就放对了，不要动它。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 15、16、17、18 关。浏览器里的“每日谜题”也常出现半透镜。',

    page2H: '把光分开时怎么想',
    concepts: [
      {
        h: '一束光变成两束',
        body: '照到半透镜上的光不会消失，也不会只剩一束，而是变成直走的光和转弯的光两束。两束光都和原来的光颜色相同。',
        q: '第 1 题中，蓝光照到半透镜（D3）后，两束光分别往哪边走？',
        lines: 2,
      },
      {
        h: '转动只改变转弯的方向',
        body: '转动半透镜，转弯的光就换个方向。直走的光无论半透镜摆成哪种形状，都照样直走。在这些盘面里，很多时候半透镜不用转。',
        q: '第 3 题中，转动之前哪个结晶亮着？解开后，这个结晶是被半透镜分出的两束光中的哪一束点亮的？',
        lines: 3,
      },
      {
        h: '分开的光交叉时',
        body: '分开的两束光在同一格相遇时，不会互相阻挡，各自照原样穿过去。光只在有镜子或半透镜的格子里转弯或分开。',
        q: '解开的第 2 题中，分开的两束光在哪一格再次相遇？那一格里有什么？',
        q2: '如果那一格放着一面镜子，两束光会怎样？',
        lines: 3,
      },
      {
        h: '不是每个分支都要到达结晶',
        body: '光每分开一次，分支就多一条。这些分支不必都到达结晶，有的分支射出盘面也没关系。',
        q: '第 4 题中，光两次遇到半透镜。解开后，光最后变成几束？其中几束到达结晶？',
        q2: '射出盘面的那束光是在哪片半透镜分出的？它经过哪些格子？',
        lines: 5,
      },
    ],
    qrH: '不用应用也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩每天更新的“每日光线谜题”，里面常有半透镜。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '半透镜属于拓展内容。它所依据的光的反射，对应小学科学“光”和初中物理八年级“光现象”的内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { r: '红', g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: '把 D4 的镜子转 1 次。D1 和 D3 不动。', path: '从 A1 向右的光在 D1 向下转，在 D3 的半透镜分成两束。向右转的一束照到 E3 的结晶。直着向下的一束在 D4 向右转，照到 E4 的结晶。' },
      { taps: '把 A5 的镜子转 1 次。A4、C5、D4 不动。', path: '从 A1 向下的光在 A4 的半透镜分成两束。向右转的一束经过 B4、C4，在 D4 向上转，照到 D1 的结晶。直着向下的一束在 A5 向右、在 C5 向上转，经过 C4（与前一束交叉），照到 C1 的结晶。' },
      { taps: '把 A3 和 B4 的镜子各转 1 次。B3 的半透镜不动。', path: '从 B1 向下的光在 B3 的半透镜分成两束。向左转的一束在 A3 向上转，照到 A2 的结晶。直着向下的一束在 B4 向左转，照到 A4 的结晶。' },
      { taps: '把 A3 的镜子和 B2、B4 的半透镜各转 1 次。A2 的镜子不动。', path: '从 E3 向左的光在 A3 向上、在 A2 向右转，在 B2 的半透镜分成两束。直走的一束经过 C2、D2、E2 射出盘面。向下转的一束在 B3 与前面的光交叉，在 B4 的半透镜又分成两束：向左的一束照到 A4 的结晶，直着向下的一束照到 B5 的结晶。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 一束向右转，照到 E3 的结晶；另一束直着向下，射向 D4 的镜子。',
      '2. A4 的结晶亮着。解开后，它由从半透镜（B3）直着向下、在 B4 的镜子转弯的那束光点亮。转弯的那束光在 A3 的镜子转动后点亮 A2 的结晶。',
      '3. 在 C4，这是没有镜子的空格。如果那里有镜子，经过的两束光都会在那一格转弯，去别的地方。',
      '4. 最后是 3 束。到达结晶的是 2 束（A4、B5）。剩下的一束是在 B2 的半透镜直走的光，经过 C2、D2、E2 射出盘面。',
    ],
  },
  es: {
    pageTitle: 'Divide la luz en dos: ficha imprimible sobre el espejo semitransparente',
    navLabel: 'Ficha imprimible: Divide la luz en dos',
    desc: 'Ficha imprimible gratuita para seguir a lápiz, en cuatro tableros, cómo un espejo semitransparente divide un rayo de luz en dos. Con los primeros tableros del capítulo 2 de PRISM, el juego de puzles de óptica de A Driven, se dibuja adónde va cada uno de los dos rayos. En blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria (ampliación)',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + 1 de soluciones · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro de los primeros tableros del capítulo 2, donde aparecen los espejos semitransparentes. Tiene una hoja A4 (2 caras) y una hoja de soluciones para el profesorado. En el anverso se sigue la luz que se divide en dos en el espejo semitransparente para llevarla a todos los cristales; en el reverso se piensa en los dos rayos divididos, en el rayo que no cambia al girar, en los rayos que se cruzan y en las ramas que no llegan a ningún cristal.',
      'Se puede resolver impresa en blanco y negro: cada color de luz lleva también una forma (rojo △, verde □, azul ○).',
      'El espejo semitransparente no aparece directamente en el currículo: es un tema de ampliación. La reflexión en la que se basa se estudia en 5.º y 6.º de primaria (la luz y sus propiedades, en Conocimiento del Medio). Resulta más fácil después de «Guía la luz con espejos».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Soluciones en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Más sobre cada principio: guía para docentes',
    learnLink: 'Explicación del concepto: el espejo semitransparente (divisor de haz)',

    kicker: 'Ficha PRISM · Espejo semitransparente, nivel básico',
    title: 'Divide la luz en dos',
    subtitle: 'Adónde va la luz que se divide en un espejo semitransparente',
    fields: ['Nombre', 'Curso y grupo', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz sale de la fuente (el cuadrado) en el sentido de su flechita. Avanza en línea recta hasta que encuentra algo.',
      'Al llegar a un espejo semitransparente (la pieza de dos líneas), la luz se convierte en dos rayos: uno sigue recto en la misma dirección y el otro se desvía 90° como en un espejo. Los dos rayos son del mismo color.',
      'Cada vez que giras un espejo o un espejo semitransparente, rota 90° y pasa de la forma «/» a «\\» o al revés. Los cristales y las fuentes no se mueven. El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado en su interior.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fuente de luz', mirror: 'Espejo', splitter: 'Espejo semitransparente', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar y dibuja a lápiz el camino de la luz desde la fuente hasta los cristales. Si la luz se divide, dibuja los dos rayos.',
    boards: [
      { name: 'Un espejo semitransparente', goal: 'Ilumina los dos cristales con un solo rayo azul (○).', taps: 'Basta con girar una vez.', hint: 'Al principio ya hay un cristal encendido. Sigue adónde van los rayos que salen del espejo semitransparente.' },
      { name: 'Dos ramas que se encuentran', goal: 'Ilumina los dos cristales con un solo rayo verde (□).', taps: 'Basta con girar una vez.', hint: 'Uno de los dos rayos del espejo semitransparente ya va bien. Sigue el que continúa recto.' },
      { name: 'Solo un cristal encendido', goal: 'Ilumina los dos cristales con un solo rayo verde (□).', taps: 'Basta con girar dos veces.', hint: 'Antes de girar ya hay un cristal encendido, pero el de arriba está apagado. El espejo semitransparente no se gira.' },
      { name: 'Dos espejos semitransparentes', goal: 'Ilumina los dos cristales de abajo con un solo rayo rojo (△).', taps: 'Basta con girar tres veces.', hint: 'Hay que girar los dos espejos semitransparentes. Una pieza ya está bien colocada: déjala como está.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 15, 16, 17 y 18 de la app PRISM. Los espejos semitransparentes también salen a menudo en el puzle diario del navegador.',

    page2H: 'Ideas para dividir la luz en dos',
    concepts: [
      {
        h: 'Un rayo se convierte en dos',
        body: 'La luz que llega a un espejo semitransparente no desaparece ni se queda en un solo rayo: se convierte en dos, uno que sigue recto y otro que se desvía. Los dos tienen el color de la luz inicial.',
        q: 'En el tablero 1, cuando la luz azul llega al espejo semitransparente (D3), ¿hacia dónde va cada uno de los dos rayos?',
        lines: 2,
      },
      {
        h: 'Al girar, solo cambia el rayo desviado',
        body: 'Al girar un espejo semitransparente cambia el lado hacia el que se desvía la luz. El rayo que sigue recto continúa recto en cualquier posición. En estos tableros, muchas veces no hace falta girar el espejo semitransparente.',
        q: 'En el tablero 3, ¿qué cristal está encendido antes de girar nada? En el tablero resuelto, ¿cuál de los dos rayos del espejo semitransparente lo enciende?',
        lines: 3,
      },
      {
        h: 'Cuando los rayos divididos se cruzan',
        body: 'Si dos rayos divididos coinciden en una casilla, no se bloquean: cada uno sigue su camino. La luz solo se desvía o se divide en las casillas con un espejo o un espejo semitransparente.',
        q: 'En el tablero 2 resuelto, ¿en qué casilla vuelven a encontrarse las dos ramas? ¿Qué hay en esa casilla?',
        q2: 'Si en esa casilla hubiera un espejo, ¿qué les pasaría a las dos ramas?',
        lines: 3,
      },
      {
        h: 'No todas las ramas tienen que llegar a un cristal',
        body: 'Cuando la luz se divide, aumentan las ramas, pero no todas tienen que llegar a un cristal. Alguna puede salir del tablero sin problema.',
        q: 'En el tablero 4, la luz encuentra dos veces un espejo semitransparente. En el tablero resuelto, ¿en cuántos rayos termina la luz? ¿Cuántos llegan a un cristal?',
        q2: '¿En qué espejo semitransparente se separa el rayo que sale del tablero, y por qué casillas pasa?',
        lines: 5,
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
      { taps: 'Gira una vez el espejo D4. Deja D1 y D3 como están.', path: 'La luz que va a la derecha desde A1 se desvía hacia abajo en D1 y se divide en dos en el espejo semitransparente D3. La rama desviada a la derecha llega al cristal E3. La que baja recta se desvía a la derecha en D4 y llega al cristal E4.' },
      { taps: 'Gira una vez el espejo A5. Deja A4, C5 y D4 como están.', path: 'La luz que baja desde A1 se divide en dos en el espejo semitransparente A4. La rama desviada a la derecha pasa por B4 y C4, se desvía hacia arriba en D4 y llega al cristal D1. La que baja recta se desvía a la derecha en A5 y hacia arriba en C5, pasa por C4 (cruzando la otra rama) y llega al cristal C1.' },
      { taps: 'Gira una vez los espejos A3 y B4. Deja el espejo semitransparente B3 como está.', path: 'La luz que baja desde B1 se divide en dos en el espejo semitransparente B3. La rama desviada a la izquierda se desvía hacia arriba en A3 y llega al cristal A2. La que baja recta se desvía a la izquierda en B4 y llega al cristal A4.' },
      { taps: 'Gira una vez el espejo A3 y los espejos semitransparentes B2 y B4. Deja el espejo A2 como está.', path: 'La luz que va a la izquierda desde E3 se desvía hacia arriba en A3 y a la derecha en A2, y se divide en dos en el espejo semitransparente B2. La rama recta pasa por C2, D2 y E2 y sale del tablero. La desviada hacia abajo cruza la primera luz en B3 y se divide otra vez en el espejo semitransparente B4: la rama de la izquierda llega al cristal A4 y la que baja recta, al cristal B5.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Un rayo se desvía a la derecha hacia el cristal E3; el otro baja recto hacia el espejo D4.',
      '2. El cristal A4. En el tablero resuelto lo enciende la rama que baja recta desde el espejo semitransparente (B3) y se desvía en el espejo B4. La rama desviada enciende el cristal A2 después de girar el espejo A3.',
      '3. En C4, una casilla vacía, sin espejo. Si hubiera un espejo, las dos ramas que pasan por ella se desviarían allí y se irían a otro sitio.',
      '4. En tres rayos. Dos llegan a un cristal (A4 y B5). El tercero es la rama que sigue recta en el espejo semitransparente B2: pasa por C2, D2 y E2 y sale del tablero.',
    ],
  },

  fr: {
    pageTitle: 'Diviser la lumière en deux : fiche imprimable sur le miroir semi-réfléchissant',
    navLabel: 'Fiche imprimable : Diviser la lumière en deux',
    desc: 'Fiche imprimable gratuite pour suivre au crayon, sur quatre grilles, comment un miroir semi-réfléchissant divise un faisceau de lumière en deux. Avec les premières grilles du chapitre 2 de PRISM, le jeu de casse-tête d’optique d’A Driven, on trace où va chacun des deux faisceaux. En noir et blanc, avec corrigé.',
    level: 'CM2 et 6e (approfondissement)',
    meta: 'CM2 et 6e · 2 pages A4 + 1 page de corrigé · Matériel : un crayon',
    intro: [
      'Fiche conçue à partir de quatre des premières grilles du chapitre 2, où apparaissent les miroirs semi-réfléchissants. Elle comprend une feuille A4 recto verso pour les élèves et une page de corrigé pour l’enseignant. Au recto, on suit la lumière qui se divise en deux sur le miroir semi-réfléchissant pour éclairer tous les cristaux ; au verso, on étudie les deux faisceaux issus de la division, le faisceau qui ne change pas quand on tourne, les faisceaux qui se croisent et les branches qui n’atteignent aucun cristal.',
      'Elle fonctionne en noir et blanc : chaque couleur de lumière est aussi indiquée par une forme (rouge △, vert □, bleu ○).',
      'Le miroir semi-réfléchissant ne figure pas directement dans les programmes : c’est un sujet d’approfondissement. Il s’appuie sur la lumière et sa propagation, vues en sciences et technologie au cycle 3 ; les lois de la réflexion sont étudiées en seconde. Elle est plus facile après « Guider la lumière avec des miroirs ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement pour un usage non commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : le miroir semi-réfléchissant (lame séparatrice)',

    kicker: 'Fiche PRISM · Miroir semi-réfléchissant, bases',
    title: 'Diviser la lumière en deux',
    subtitle: 'Où va la lumière divisée par un miroir semi-réfléchissant',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Règles du jeu',
    rules: [
      'La lumière sort de la source (le carré) dans le sens de sa petite flèche. Elle va tout droit jusqu’à ce qu’elle rencontre un objet.',
      'Quand la lumière atteint un miroir semi-réfléchissant (la pièce à deux traits), elle devient deux faisceaux : l’un continue tout droit, l’autre est dévié de 90° comme par un miroir. Les deux faisceaux ont la même couleur.',
      'Chaque fois qu’on tourne un miroir ou un miroir semi-réfléchissant, il pivote de 90° : la forme « / » devient « \\ » et inversement. Les cristaux et les sources ne bougent pas. La grille est résolue quand chaque cristal (hexagone) reçoit une lumière de la couleur dessinée à l’intérieur.',
    ],
    legendH: 'Légende',
    legend: { source: 'Source de lumière', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner, puis tracez au crayon le trajet de la lumière de la source jusqu’aux cristaux. Quand la lumière se divise, tracez les deux faisceaux.',
    boards: [
      { name: 'Un miroir semi-réfléchissant', goal: 'Éclairez les deux cristaux avec un seul faisceau bleu (○).', taps: 'Une rotation suffit.', hint: 'Au départ, un cristal est déjà allumé. Suivez où vont les faisceaux issus du miroir semi-réfléchissant.' },
      { name: 'Deux branches qui se rejoignent', goal: 'Éclairez les deux cristaux avec un seul faisceau vert (□).', taps: 'Une rotation suffit.', hint: 'L’un des deux faisceaux issus du miroir semi-réfléchissant va déjà dans la bonne direction. Suivez celui qui continue tout droit.' },
      { name: 'Un seul cristal allumé', goal: 'Éclairez les deux cristaux avec un seul faisceau vert (□).', taps: 'Deux rotations suffisent.', hint: 'Avant toute rotation, un cristal est allumé, mais celui du haut est éteint. On ne tourne pas le miroir semi-réfléchissant.' },
      { name: 'Deux miroirs semi-réfléchissants', goal: 'Éclairez les deux cristaux du bas avec un seul faisceau rouge (△).', taps: 'Trois rotations suffisent.', hint: 'Il faut tourner les deux miroirs semi-réfléchissants. Une pièce est déjà bien placée : laissez-la telle quelle.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Pour aller plus loin',
    appNote: 'Ce sont les niveaux 15, 16, 17 et 18 de l’appli PRISM. Les miroirs semi-réfléchissants apparaissent aussi souvent dans le casse-tête du jour, en ligne.',

    page2H: 'Comprendre la division de la lumière',
    concepts: [
      {
        h: 'Un faisceau devient deux',
        body: 'La lumière qui atteint un miroir semi-réfléchissant ne disparaît pas et ne reste pas un seul faisceau : elle en devient deux, l’un tout droit, l’autre dévié. Les deux ont la couleur de la lumière de départ.',
        q: 'Sur la grille 1, quand la lumière bleue atteint le miroir semi-réfléchissant (D3), dans quelle direction part chacun des deux faisceaux ?',
        lines: 2,
      },
      {
        h: 'Tourner ne change que le faisceau dévié',
        body: 'Quand on tourne un miroir semi-réfléchissant, le faisceau dévié part de l’autre côté. Le faisceau qui va tout droit continue tout droit, quelle que soit la position. Sur ces grilles, il est souvent inutile de tourner le miroir semi-réfléchissant.',
        q: 'Sur la grille 3, quel cristal est allumé avant toute rotation ? Sur la grille résolue, lequel des deux faisceaux issus du miroir semi-réfléchissant l’allume ?',
        lines: 3,
      },
      {
        h: 'Quand les faisceaux divisés se croisent',
        body: 'Si deux faisceaux divisés se rencontrent dans une case, ils ne se bloquent pas : chacun continue son chemin. La lumière n’est déviée ou divisée que dans une case qui contient un miroir ou un miroir semi-réfléchissant.',
        q: 'Sur la grille 2 résolue, dans quelle case les deux branches se rejoignent-elles ? Qu’y a-t-il dans cette case ?',
        q2: 'Si un miroir se trouvait dans cette case, qu’arriverait-il aux deux branches ?',
        lines: 3,
      },
      {
        h: 'Toutes les branches n’ont pas à atteindre un cristal',
        body: 'Quand la lumière se divise, les branches se multiplient, mais elles n’ont pas toutes à atteindre un cristal. L’une d’elles peut très bien sortir de la grille.',
        q: 'Sur la grille 4, la lumière rencontre deux fois un miroir semi-réfléchissant. Sur la grille résolue, en combien de faisceaux la lumière finit-elle ? Combien atteignent un cristal ?',
        q2: 'Sur quel miroir semi-réfléchissant le faisceau qui sort de la grille se sépare-t-il, et par quelles cases passe-t-il ?',
        lines: 5,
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
      { taps: 'Tournez une fois le miroir D4. Laissez D1 et D3 tels quels.', path: 'La lumière qui part vers la droite de A1 est déviée vers le bas en D1, puis se divise en deux sur le miroir semi-réfléchissant D3. La branche déviée vers la droite atteint le cristal E3. Celle qui descend tout droit est déviée vers la droite en D4 et atteint le cristal E4.' },
      { taps: 'Tournez une fois le miroir A5. Laissez A4, C5 et D4 tels quels.', path: 'La lumière qui descend de A1 se divise en deux sur le miroir semi-réfléchissant A4. La branche déviée vers la droite passe par B4 et C4, est déviée vers le haut en D4 et atteint le cristal D1. Celle qui descend tout droit est déviée vers la droite en A5 et vers le haut en C5, passe par C4 (en croisant l’autre branche) et atteint le cristal C1.' },
      { taps: 'Tournez une fois les miroirs A3 et B4. Laissez le miroir semi-réfléchissant B3 tel quel.', path: 'La lumière qui descend de B1 se divise en deux sur le miroir semi-réfléchissant B3. La branche déviée vers la gauche est déviée vers le haut en A3 et atteint le cristal A2. Celle qui descend tout droit est déviée vers la gauche en B4 et atteint le cristal A4.' },
      { taps: 'Tournez une fois le miroir A3 et les miroirs semi-réfléchissants B2 et B4. Laissez le miroir A2 tel quel.', path: 'La lumière qui part vers la gauche de E3 est déviée vers le haut en A3 et vers la droite en A2, puis se divise en deux sur le miroir semi-réfléchissant B2. La branche qui va tout droit passe par C2, D2 et E2 et sort de la grille. Celle déviée vers le bas croise la première lumière en B3 et se divise de nouveau sur le miroir semi-réfléchissant B4 : la branche de gauche atteint le cristal A4, celle qui descend tout droit atteint le cristal B5.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Un faisceau est dévié vers la droite jusqu’au cristal E3 ; l’autre descend tout droit vers le miroir D4.',
      '2. Le cristal A4. Sur la grille résolue, il est allumé par la branche qui descend tout droit depuis le miroir semi-réfléchissant (B3) et que le miroir B4 dévie. La branche déviée allume le cristal A2 une fois le miroir A3 tourné.',
      '3. En C4, une case vide, sans miroir. Avec un miroir, les deux faisceaux qui la traversent y seraient déviés et partiraient ailleurs.',
      '4. En trois faisceaux. Deux atteignent un cristal (A4 et B5). Le troisième est la branche qui continue tout droit sur le miroir semi-réfléchissant B2 : il passe par C2, D2 et E2 et sort de la grille.',
    ],
  },
};

export default {
  slug: 'beam-splitter-basics',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-03',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [15, 'A', 1],
    mirror: [15, 'D', 1],
    splitter: [15, 'D', 3],
    crystal: [15, 'E', 3],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'beam-splitter',
  text: TEXT,
};
