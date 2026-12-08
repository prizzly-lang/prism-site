/**
 * 학습지 A2 「거울 두 장으로 빛 돌리기」(`/worksheets/reflection-two-mirrors/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 둘째 장: 1챕터 「반사」 중급. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 6, 7, 8, 9번 판(1~5번은 「빛의 길 찾기」와 A1이 썼고, 10~14번은 A3 몫이다). prism 저장소
 * `tools/make-worksheet-boards.ts --sheet reflection-two-mirrors --site ../prism-site`가 엔진으로
 * 그리고 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다. 아래 길 설명은 정답 그림을 보고 적었다.
 *   6번: E5 광원(왼쪽으로) → B5 「\」에서 위로 → B2 「/」에서 오른쪽으로 → D2 「\」에서 아래로 →
 *        D3 「\」에서 오른쪽으로 → E3 결정. 네 번 꺾임. 돌리기 전에는 B5 「/」가 빛을 아래로 보내 판 밖.
 *   7번: A2 광원(오른쪽으로) → C2 「/」에서 위로 → C1 결정(처음부터 켜져 있다).
 *        E1 광원(아래로) → E4 「/」에서 왼쪽으로 → C4 「/」에서 아래로 → C5 결정.
 *        돌리기 전에는 E4 「\」가 빛을 오른쪽으로 보내 판 밖.
 *   8번: B5 광원(위로) → B2 「\」에서 왼쪽으로 → A2 「/」에서 아래로 → A4 「\」에서 오른쪽으로 →
 *        B4 빈칸을 가로질러 → E4 결정. 세 번 꺾임.
 *   9번: A1 광원(오른쪽으로) → D1 「\」에서 아래로 → D5 「\」에서 오른쪽으로 → E5 「/」에서 위로 →
 *        E1 결정. 세 번 꺾임.
 *
 * ## 거울 두 장 규칙 (2번 문항의 표)
 * 「/」는 오른쪽↔위, 왼쪽↔아래를 바꾸고 「\」는 오른쪽↔아래, 왼쪽↔위를 바꾼다. 그래서 같은 쪽으로
 * 기운 두 장을 차례로 만나면 처음 방향으로 돌아오고(잠망경), 다른 쪽으로 기운 두 장을 차례로
 * 만나면 반대 방향이 된다(되돌아가는 빛). 실제 거울도 같다: 나란한 두 장은 방향을 지키고,
 * 직각으로 놓인 두 장은 빛을 온 쪽으로 돌려보낸다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * - 초5~6 [6과02-02]: 빛의 직진·반사 현상. 각도 규칙은 묻지 않고 「어느 쪽으로 가나」만 묻는다.
 * - 초5~6 [6과02-03]: 거울을 이용한 도구. 잠망경을 여기에 잇는다.
 * - 영어판: NGSS 4-PS4-2, 영국 KS2 Light(Year 6, 잠망경은 비법정 예시)에 「connects to」로만 잇는다.
 * - 성취기준 원문 문장은 옮기지 않았다.
 *
 * ## 삽화
 * 2번 문항 옆 잠망경 단면도(ch2.webp)는 삽화 창고의 `periscope-two-mirrors`. 모델이 그린 삽화가
 * 아니라 계산한 선 도면이다(prism 저장소 worksheet/art/prompts/periscope_ref.py: 나란한 45도 거울
 * 두 장, 나가는 빛이 들어온 빛과 같은 방향). 2026-11-20 무인 실행에서 gcloud 재로그인이 필요해
 * 동판화풍 삽화는 만들지 못했다.
 *
 * ## 쓰지 않은 것
 * 가격. 입사각·반사각(A1의 「중학교 미리 보기」와 개념 페이지가 다룬다). 뒷면 문항은 A1, 「빛의 길
 * 찾기」, 개념 페이지 「빛의 반사」의 문장을 되풀이하지 않고 새로 썼다. 「푸는 방법」과 화면 머리말은
 * 학습지 공통 틀이다. 자전거 반사판은 실제로는 직각으로 만나는 면 셋을 쓰지만, 여기서는 「직각으로
 * 만나는 작은 거울면」이라고만 적었다(면의 개수를 틀리게 말하지 않는다).
 *
 * ## 검수 (2026-11-20, 다른 에이전트)
 * 보류 3건을 고쳤다: 2번 본문은 「풀린 1번 판」이어야 한다(처음에는 D2가 「/」), 3번 문항은 3번 판에서
 * A2·A4도 답이 되어 「위로 가던 빛을 아래로」로 좁혔다, 잠망경 도면 뒤의 회색 바탕을 없앴다.
 *
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 문단·판·문항·답 수는 ko와 같다. 교육과정은 일본 小3
 *   「光と音の性質」·中1「光と音」(光の反射), 중국 小学科学「光」·初中物理八年级「光的反射」에
 *   「つながります/对应」으로만 이었다(「거울을 이용한 도구」에 딱 맞는 일·중 단원은 확인 못 해 적지 않았다).
 * 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 초등 5~6학년 Conocimiento del Medio(빛의 성질), 프랑스 cycle 3·4와
 *   seconde(반사 법칙)에 「관련」 수준으로 이었다. 잠망경 도면은 글자가 없어 그대로 쓴다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 인도네시아 IPAS SD fase C
 *   (Kurikulum Merdeka), 독일 Sachunterricht·Physik Sek. I(주마다 다름), 브라질 BNCC Ciências에 「관련」 수준으로만 잇는다.
 *   자전거 반사판: id reflektor, de Rückstrahler, pt-BR olho de gato. 판·칸 이름: de Spielfeld·Feld, id papan·petak, pt-BR tabuleiro·casa.
 */

const BOARDS = [
  { id: 6, chapter: 1, taps: { D2: 1, B5: 1 } },
  { id: 7, chapter: 1, taps: { C4: 1, E4: 1 } },
  { id: 8, chapter: 1, taps: { A2: 1, B2: 1, A4: 1 } },
  { id: 9, chapter: 1, taps: { D1: 1, D5: 1, E5: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '거울 두 장으로 빛 돌리기: 빛의 반사 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 거울 두 장으로 빛 돌리기',
    desc: '빛이 거울에 여러 번 반사되는 길을 연필로 그려 보는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM 1챕터의 판 네 개로, 나란한 거울 두 장이 잠망경처럼 빛을 옮기는 것과 서로 다른 쪽으로 기운 거울 두 장이 빛을 되돌려 보내는 것을 알아봅니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '거울이 서너 개 놓인 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 거울을 돌려 빛을 결정까지 보내고, 뒷면에서는 거울 두 장이 짝을 이루면 빛의 방향이 어떻게 되는지 알아봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □).',
      '초등 5~6학년 「빛의 성질」 단원에서 빛의 반사와 거울을 이용한 도구를 배울 때 쓰기 좋습니다(2022 개정 [6과02-02], [6과02-03] 관련). 「거울로 빛 보내기」 학습지를 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 반사',

    kicker: 'PRISM 학습지 · 반사 중급',
    title: '거울 두 장으로 빛 돌리기',
    subtitle: '여러 번 반사되는 빛의 길',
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
      { name: '거울 네 개', goal: '초록 빛(□)을 초록 결정까지 보내세요.', taps: '두 번 돌리면 됩니다.', hint: '빛은 거울 네 개를 모두 거칩니다. 그 가운데 둘은 이미 맞게 놓여 있습니다.' },
      { name: '광원 둘, 결정 둘', goal: '빨간 빛(△) 두 줄기로 결정 두 개를 모두 밝히세요.', taps: '두 번 돌리면 됩니다.', hint: '결정 하나에는 처음부터 빛이 닿아 있습니다.' },
      { name: '올라갔다 내려오기', goal: '초록 빛을 오른쪽 끝의 결정까지 보내세요.', taps: '세 번 돌리면 됩니다.', hint: '위로 올라간 빛이 옆줄로 옮겨 가서 다시 내려와야 합니다.' },
      { name: '돌아서 가는 길', goal: '초록 빛을 광원과 같은 줄에 있는 결정까지 보내세요.', taps: '세 번 돌리면 됩니다.', hint: '이 판의 거울은 빛을 통과시키지 않습니다. 돌아서 가는 길을 찾으세요.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 6, 7, 8, 9번 판입니다. 브라우저 체험판에서도 풀 수 있습니다.',

    page2H: '거울 두 장이 짝을 이루면',
    concepts: [
      {
        h: '거울을 만나는 순서',
        body: '거울이 여러 개인 판에서는 빛이 어느 거울을 먼저 만나는지가 중요합니다. 앞의 거울이 빛을 보낸 곳에 다음 거울이 있어야 길이 이어집니다.',
        q: '풀린 1번 판에서 빛이 만나는 거울을 순서대로 칸 이름으로 쓰세요. 빛은 모두 몇 번 꺾였나요?',
        lines: 3,
      },
      {
        h: '같은 쪽으로 기운 두 장: 잠망경',
        body: '풀린 1번 판에서 D2와 D3 거울은 같은 쪽으로 기울어 있습니다. 오른쪽으로 가던 빛은 두 거울을 만난 뒤에도 오른쪽으로 갑니다. 방향은 그대로이고 줄만 한 칸 아래로 옮겨졌습니다. 잠망경(위 그림)은 이렇게 나란히 놓은 거울 두 장으로 빛을 옮겨서, 잠수함 안에서도 물 위를 볼 수 있게 합니다.',
        q: '거울 두 장을 차례로 만난 빛은 어느 쪽으로 갈까요? 위, 아래, 왼쪽, 오른쪽 가운데 골라 쓰세요.',
        sign: '→',
        artTall: true,
        table: [
          ['오른쪽으로 가던 빛이 「\\」 다음에 「\\」를 만나면', ''],
          ['오른쪽으로 가던 빛이 「\\」 다음에 「/」를 만나면', ''],
          ['위로 가던 빛이 「/」 다음에 「/」를 만나면', ''],
          ['위로 가던 빛이 「\\」 다음에 「/」를 만나면', ''],
        ],
      },
      {
        h: '다른 쪽으로 기운 두 장: 되돌아가는 빛',
        body: '「/」와 「\\」처럼 서로 다른 쪽으로 기운 거울 두 장을 차례로 만나면, 빛은 왔던 쪽으로 되돌아갑니다. 자전거 뒤의 반사판에는 거울처럼 빛을 되비추는 작은 면들이 직각으로 맞물려 가득 들어 있어서, 자동차 불빛을 온 쪽으로 돌려보냅니다.',
        q: '풀린 3번 판에는 위로 가던 빛을 아래로 되돌려 보낸 거울 두 개가, 풀린 4번 판에는 아래로 가던 빛을 위로 되돌려 보낸 거울 두 개가 있습니다. 어느 칸에 있나요?',
        blanks: ['3번 판', '4번 판'],
        q2: '4번 판의 결정은 D1 거울 바로 옆에 있습니다. 그런데도 빛이 먼 길을 돌아서 가야 하는 까닭은 무엇일까요?',
        lines: 2,
      },
      {
        h: '빛줄기가 둘일 때',
        body: '광원이 둘이면 빛줄기도 둘입니다. 거울 하나를 돌리면 그 거울을 만나는 빛줄기의 길만 바뀝니다.',
        q: '2번 판에서 처음부터 빛이 닿아 있던 결정은 어느 칸에 있나요? 그 빛은 어느 칸의 광원에서 왔나요?',
        q2: '풀린 2번 판에서 C2 거울을 한 번 돌리면 두 결정은 각각 어떻게 될까요?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 이 학습지의 판이 들어 있는 1챕터 14판을 브라우저에서 바로 풀 수 있습니다.',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '초등 5~6학년 「빛의 성질」 단원(빛의 반사, 거울을 이용한 도구)과 함께 쓸 수 있습니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { r: '빨강', g: '초록', tap: '돌리는 횟수' },
    answers: [
      { taps: 'B5와 D2를 한 번씩 돌립니다. B2와 D3은 그대로 둡니다.', path: '왼쪽으로 가던 빛이 B5에서 위로, B2에서 오른쪽으로, D2에서 아래로, D3에서 다시 오른쪽으로 꺾여 E3 결정에 닿습니다.' },
      { taps: 'C4와 E4를 한 번씩 돌립니다. C2는 그대로 둡니다.', path: 'E1에서 내려온 빛이 E4에서 왼쪽으로, C4에서 아래로 꺾여 C5 결정에 닿습니다. A2에서 나온 빛은 C2에서 위로 꺾여 C1 결정에 닿습니다.' },
      { taps: 'A2, B2, A4를 한 번씩 돌립니다.', path: '위로 가던 빛이 B2에서 왼쪽으로, A2에서 아래로, A4에서 오른쪽으로 꺾입니다. B4에서 자기 길을 가로질러 E4 결정에 닿습니다.' },
      { taps: 'D1, D5, E5를 한 번씩 돌립니다.', path: '오른쪽으로 가던 빛이 D1에서 아래로, D5에서 오른쪽으로, E5에서 위로 꺾여 E1 결정에 닿습니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. B5, B2, D2, D3 순서로 만나고 네 번 꺾였습니다.',
      '2. 차례로 오른쪽, 왼쪽, 위, 아래. 같은 쪽으로 기운 두 장을 만나면 처음 방향 그대로이고, 다른 쪽으로 기운 두 장을 만나면 반대 방향이 됩니다.',
      '3. 3번 판은 B2와 A2(위로 가던 빛이 아래로), 4번 판은 D5와 E5(아래로 가던 빛이 위로). 거울은 빛을 통과시키지 않기 때문입니다. D1 거울은 오른쪽으로 가던 빛을 위나 아래로만 보낼 수 있고, 오른쪽에 있는 결정 쪽으로는 보내지 못합니다.',
      '4. C1 결정이고, A2 광원에서 온 빛입니다. C2를 돌리면 A2에서 온 빛이 C2에서 아래로, C4에서 왼쪽으로 꺾여 판 밖으로 나갑니다. C1 결정은 꺼지고 C5 결정은 그대로 켜져 있습니다.',
    ],
  },

  en: {
    pageTitle: 'Light Around Corners: a printable worksheet on reflection with two mirrors',
    navLabel: 'Printable worksheet: Light Around Corners',
    desc: 'A free printable worksheet on light that reflects several times. On four boards from chapter 1 of PRISM, a light puzzle by A Driven, students find out how two parallel mirrors shift a beam like a periscope and how two mirrors at right angles send it back. Black and white, with an answer key.',
    level: 'Ages 9 to 12',
    meta: 'Ages 9 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four boards with three or four mirrors each. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students turn mirrors to send light to the crystals. On the back, they work out what happens to the direction of light when two mirrors act as a pair.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □).',
      'For ages about 9 to 12, in a unit on reflection and on tools that use mirrors. Connects to NGSS 4-PS4-2 (US) and KS2 Light, Year 6 (England). It is easier after the “Steering Light with Mirrors” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: reflection of light',

    kicker: 'PRISM worksheet · Reflection, level 2',
    title: 'Light Around Corners',
    subtitle: 'Paths with several reflections',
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
      { name: 'Four mirrors', goal: 'Send the green light (□) to the green crystal.', taps: 'It takes two taps.', hint: 'The light visits all four mirrors. Two of them are already set the right way.' },
      { name: 'Two sources, two crystals', goal: 'Light both crystals with the two red beams (△).', taps: 'It takes two taps.', hint: 'One crystal is lit from the start.' },
      { name: 'Up and back down', goal: 'Send the green light to the crystal at the right edge.', taps: 'It takes three taps.', hint: 'The light goes up, moves over to the next column and has to come back down.' },
      { name: 'The long way round', goal: 'Send the green light to the crystal in the same row as the source.', taps: 'It takes three taps.', hint: 'Light cannot pass through these mirrors. Look for a way around.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 6, 7, 8 and 9 of the PRISM app. You can also play them in the browser demo.',

    page2H: 'When two mirrors work as a pair',
    concepts: [
      {
        h: 'The order of the mirrors',
        body: 'On a board with several mirrors, it matters which mirror the light meets first. The path only carries on if the next mirror stands where the mirror before it sends the light.',
        q: 'On the solved board 1, list the mirrors the light meets, in order, by cell name. How many times does the light bend in all?',
        lines: 3,
      },
      {
        h: 'Two mirrors leaning the same way: a periscope',
        body: 'On the solved board 1, the mirrors at D2 and D3 lean the same way. Light heading right is still heading right after it has met both. Its direction is unchanged, and it has only moved down one row. A periscope (pictured above) uses two parallel mirrors like these to shift light, so the crew of a submarine can see above the water.',
        q: 'Which way does the light go after it has met both mirrors? Write up, down, left or right.',
        sign: '→',
        artTall: true,
        table: [
          ['Light heading right meets “\\” and then “\\”', ''],
          ['Light heading right meets “\\” and then “/”', ''],
          ['Light heading up meets “/” and then “/”', ''],
          ['Light heading up meets “\\” and then “/”', ''],
        ],
      },
      {
        h: 'Two mirrors leaning opposite ways: light sent back',
        body: 'When light meets two mirrors that lean opposite ways, like “/” and “\\”, it ends up heading back the way it came. The reflector on the back of a bicycle is packed with tiny faces that meet at right angles and act like mirrors, so it sends the light of a car back toward the car.',
        q: 'On the solved boards, two mirrors turn the light right around: from up to down on board 3, from down to up on board 4. Which cells are they in?',
        blanks: ['Board 3', 'Board 4'],
        q2: 'On board 4 the crystal is right next to the mirror at D1. Why does the light still have to go the long way round?',
        lines: 2,
      },
      {
        h: 'Two beams at once',
        body: 'Two sources make two beams. Turning a mirror only changes the path of a beam that meets that mirror.',
        q: 'On board 2, which cell holds the crystal that is lit from the start? Which cell holds the source of that light?',
        q2: 'On the solved board 2, what happens to each crystal if you turn the mirror at C2 once?',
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
      { taps: 'Turn B5 and D2 once each. Leave B2 and D3 alone.', path: 'The light heading left bends up at B5, right at B2, down at D2 and right again at D3, reaching the crystal at E3.' },
      { taps: 'Turn C4 and E4 once each. Leave C2 alone.', path: 'The light coming down from E1 bends left at E4 and down at C4, reaching the crystal at C5. The light from A2 bends up at C2 and reaches the crystal at C1.' },
      { taps: 'Turn A2, B2 and A4 once each.', path: 'The light heading up bends left at B2, down at A2 and right at A4. It crosses its own path at B4 and reaches the crystal at E4.' },
      { taps: 'Turn D1, D5 and E5 once each.', path: 'The light heading right bends down at D1, right at D5 and up at E5, reaching the crystal at E1.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. B5, B2, D2, D3, in that order. It bends four times.',
      '2. In order: right, left, up, down. After two mirrors leaning the same way the light keeps its first direction. After two mirrors leaning opposite ways it heads the opposite way.',
      '3. Board 3: B2 and A2 (light heading up ends up heading down). Board 4: D5 and E5 (light heading down ends up heading up). Light cannot pass through a mirror. The mirror at D1 can only turn light arriving from the left upward or downward, never on to the crystal behind it.',
      '4. The crystal at C1, lit by the source at A2. With C2 turned, the light from A2 bends down at C2 and left at C4, then leaves the board. The crystal at C1 goes dark and the crystal at C5 stays lit.',
    ],
  },

  ja: {
    pageTitle: '2枚の鏡で光を曲げよう：光の反射 学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：2枚の鏡で光を曲げよう',
    desc: '光が鏡で何回も反射する道すじを鉛筆でかく、無料で印刷できる学習プリントです。A Drivenの光のパズルゲームPRISM第1章の盤面4つで、平行な2枚の鏡が潜望鏡のように光をずらすことと、ちがう向きにかたむいた2枚の鏡が光を送り返すことを調べます。白黒印刷対応、解答つき。',
    level: '小学校3〜6年',
    meta: '小学校3〜6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      '鏡が3〜4枚ある盤面4つでつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1ページです。表では鏡を回して光を結晶まで届け、裏では2枚の鏡が組になると光の向きがどうなるかを調べます。',
      '白黒で印刷しても解けます。光の色は形でも示しています（赤△、緑□）。',
      '小学校3年「光と音の性質」（鏡ではね返した光）と、中学校1年「光と音」の光の反射の学習につながります。「鏡で光を送ろう」の学習プリントを先に解いておくと、より取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を明記すれば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説ページ：光の反射',

    kicker: 'PRISM 学習プリント · 反射 中級',
    title: '2枚の鏡で光を曲げよう',
    subtitle: '何回も反射する光の道すじ',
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
      { name: '鏡が4枚', goal: '緑の光（□）を緑の結晶まで届けましょう。', taps: '2回回せばできます。', hint: '光は4枚の鏡をすべて通ります。そのうち2枚は、はじめから正しい向きです。' },
      { name: '光源2つ、結晶2つ', goal: '赤い光（△）2本で、2つの結晶をどちらも灯しましょう。', taps: '2回回せばできます。', hint: '結晶の1つには、はじめから光が届いています。' },
      { name: 'のぼっておりる', goal: '緑の光を右はしの結晶まで届けましょう。', taps: '3回回せばできます。', hint: '上へのぼった光が、となりの列へ移って、またおりてこなければなりません。' },
      { name: '回り道', goal: '緑の光を、光源と同じ行にある結晶まで届けましょう。', taps: '3回回せばできます。', hint: 'この盤面の鏡は光を通しません。回り道をさがしましょう。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの6、7、8、9面です。ブラウザの体験版でも解けます。',

    page2H: '2枚の鏡が組になると',
    concepts: [
      {
        h: '鏡に当たる順番',
        body: '鏡がいくつもある盤面では、光がどの鏡に先に当たるかが大切です。前の鏡が光を送った先に次の鏡がなければ、道すじはつながりません。',
        q: '解いた1番の盤面で、光が当たる鏡を順番にマスの名前で書きましょう。光は全部で何回曲がりましたか？',
        lines: 3,
      },
      {
        h: '同じ向きにかたむいた2枚：潜望鏡',
        body: '解いた1番の盤面では、D2とD3の鏡が同じ向きにかたむいています。右へ進んでいた光は、2枚の鏡に当たったあとも右へ進みます。向きはそのままで、1行下へずれただけです。潜望鏡（上の図）は、このように平行に置いた2枚の鏡で光をずらし、潜水艦の中からでも水の上を見られるようにします。',
        q: '2枚の鏡につづけて当たった光は、どちらへ進むでしょう？上・下・左・右から選んで書きましょう。',
        sign: '→',
        artTall: true,
        table: [
          ['右へ進む光が「\\」のあと「\\」に当たると', ''],
          ['右へ進む光が「\\」のあと「/」に当たると', ''],
          ['上へ進む光が「/」のあと「/」に当たると', ''],
          ['上へ進む光が「\\」のあと「/」に当たると', ''],
        ],
      },
      {
        h: 'ちがう向きにかたむいた2枚：もどっていく光',
        body: '「/」と「\\」のように、ちがう向きにかたむいた2枚の鏡につづけて当たると、光は来た方向へもどっていきます。自転車の後ろの反射板には、鏡のように光をはね返す小さな面が直角に組み合わさってたくさん並んでいて、車のライトを来た方向へ返します。',
        q: '解いた3番の盤面には上へ進む光を下へもどした2枚の鏡が、解いた4番の盤面には下へ進む光を上へもどした2枚の鏡があります。どのマスにありますか？',
        blanks: ['3番', '4番'],
        q2: '4番の盤面の結晶は、D1の鏡のすぐとなりにあります。それなのに光が遠回りしなければならないのはなぜでしょう？',
        lines: 2,
      },
      {
        h: '光が2本のとき',
        body: '光源が2つなら、光も2本です。鏡を1枚回すと、その鏡に当たる光の道すじだけが変わります。',
        q: '2番の盤面で、はじめから光が届いていた結晶はどのマスにありますか？その光はどのマスの光源から来ましたか？',
        q2: '解いた2番の盤面で、C2の鏡を1回回すと、2つの結晶はそれぞれどうなるでしょう？',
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
      { taps: 'B5とD2を1回ずつ回します。B2とD3はそのままです。', path: '左へ進む光がB5で上へ、B2で右へ、D2で下へ、D3でまた右へ曲がって、E3の結晶に届きます。' },
      { taps: 'C4とE4を1回ずつ回します。C2はそのままです。', path: 'E1からおりてきた光がE4で左へ、C4で下へ曲がって、C5の結晶に届きます。A2から出た光はC2で上へ曲がって、C1の結晶に届きます。' },
      { taps: 'A2、B2、A4を1回ずつ回します。', path: '上へ進む光がB2で左へ、A2で下へ、A4で右へ曲がります。B4で自分の道すじを横切って、E4の結晶に届きます。' },
      { taps: 'D1、D5、E5を1回ずつ回します。', path: '右へ進む光がD1で下へ、D5で右へ、E5で上へ曲がって、E1の結晶に届きます。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. B5、B2、D2、D3の順に当たり、4回曲がりました。',
      '2. 順に、右、左、上、下。同じ向きにかたむいた2枚に当たると最初の向きのまま、ちがう向きにかたむいた2枚に当たると反対の向きになります。',
      '3. 3番はB2とA2（上へ進む光が下へ）、4番はD5とE5（下へ進む光が上へ）。鏡は光を通さないからです。D1の鏡は右へ進む光を上か下へしか送れず、右にある結晶のほうへは送れません。',
      '4. C1の結晶で、A2の光源から来た光です。C2を回すと、A2から来た光はC2で下へ、C4で左へ曲がって盤面の外へ出ます。C1の結晶は消え、C5の結晶は灯ったままです。',
    ],
  },

  'zh-Hans': {
    pageTitle: '用两面镜子让光转弯：光的反射学习单（可打印）',
    navLabel: '可打印学习单：用两面镜子让光转弯',
    desc: '用铅笔画出光在镜子之间多次反射的路径的免费可打印学习单。通过 A Driven 的光线解谜游戏 PRISM 第 1 章的 4 个关卡，探究两面平行的镜子怎样像潜望镜一样平移光线，两面朝不同方向斜的镜子怎样把光送回去。适合黑白打印，附答案。',
    level: '小学中高年级',
    meta: '小学中高年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '用每关有三四面镜子的 4 个关卡做成的学习单：A4 一张（正反 2 页），加上给老师的答案 1 页。正面转动镜子把光送到结晶，背面探究两面镜子配成一对时，光的方向会怎样变化。',
      '黑白打印也能做。光的颜色同时用形状标出（红 △，绿 □）。',
      '对应小学科学“光”的内容（光的反射）和初中物理八年级“光的反射”。先做完《用镜子送光》学习单会更容易。',
      '以 CC BY-NC 4.0 许可公开。注明出处（PRISM，A Driven），即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：光的反射',

    kicker: 'PRISM 学习单 · 反射进阶',
    title: '用两面镜子让光转弯',
    subtitle: '多次反射的光路',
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
      { name: '四面镜子', goal: '把绿光（□）送到绿色结晶。', taps: '转 2 次就行。', hint: '光会经过全部四面镜子，其中两面一开始就放对了。' },
      { name: '两个光源，两个结晶', goal: '用两束红光（△）把两个结晶都点亮。', taps: '转 2 次就行。', hint: '有一个结晶一开始就已经被照亮了。' },
      { name: '上去再下来', goal: '把绿光送到最右边的结晶。', taps: '转 3 次就行。', hint: '向上走的光要移到旁边一列，再往下走。' },
      { name: '绕远路', goal: '把绿光送到和光源在同一行的结晶。', taps: '转 3 次就行。', hint: '这一关的镜子不让光透过。找一条绕过去的路。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: '这些是 PRISM 应用的第 6、7、8、9 关，也可以在浏览器体验版里玩。',

    page2H: '两面镜子配成一对时',
    concepts: [
      {
        h: '碰到镜子的顺序',
        body: '镜子多的关卡里，光先碰到哪面镜子很重要。下一面镜子必须正好在上一面镜子把光送去的地方，路径才接得上。',
        q: '在解开的第 1 题中，按顺序写出光碰到的镜子所在的格子。光一共转了几次弯？',
        lines: 3,
      },
      {
        h: '朝同一边斜的两面：潜望镜',
        body: '在解开的第 1 题中，D2 和 D3 的镜子朝同一边斜。向右传播的光碰到这两面镜子后，仍然向右传播：方向不变，只是往下移了一行。潜望镜（上图）就是用这样平行放置的两面镜子平移光线，让人在潜艇里也能看到水面上的情况。',
        q: '光依次碰到两面镜子后，会往哪边走？从上、下、左、右中选一个填写。',
        sign: '→',
        artTall: true,
        table: [
          ['向右的光先遇到“\\”，再遇到“\\”', ''],
          ['向右的光先遇到“\\”，再遇到“/”', ''],
          ['向上的光先遇到“/”，再遇到“/”', ''],
          ['向上的光先遇到“\\”，再遇到“/”', ''],
        ],
      },
      {
        h: '朝不同边斜的两面：光被送回',
        body: '依次碰到像“/”和“\\”这样朝不同边斜的两面镜子，光就会朝来的方向返回。自行车尾部的反光片里排满了像镜子一样反光、互成直角的小面，能把汽车的灯光送回汽车那边。',
        q: '在解开的第 3 题中，有两面镜子把向上的光送回向下；在解开的第 4 题中，有两面镜子把向下的光送回向上。它们在哪些格子里？',
        blanks: ['第 3 题', '第 4 题'],
        q2: '第 4 题的结晶就在 D1 镜子的旁边，为什么光还要绕一大圈才能到达？',
        lines: 2,
      },
      {
        h: '有两束光时',
        body: '两个光源就有两束光。转动一面镜子，只会改变碰到这面镜子的那束光的路径。',
        q: '第 2 题中，一开始就被照亮的结晶在哪一格？那束光来自哪一格的光源？',
        q2: '在解开的第 2 题中，把 C2 的镜子转 1 次，两个结晶分别会怎样？',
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
      { taps: 'B5 和 D2 各转 1 次，B2 和 D3 不动。', path: '向左传播的光在 B5 向上转，在 B2 向右转，在 D2 向下转，在 D3 再向右转，到达 E3 的结晶。' },
      { taps: 'C4 和 E4 各转 1 次，C2 不动。', path: '从 E1 向下的光在 E4 向左转，在 C4 向下转，到达 C5 的结晶。从 A2 射出的光在 C2 向上转，到达 C1 的结晶。' },
      { taps: 'A2、B2、A4 各转 1 次。', path: '向上传播的光在 B2 向左转，在 A2 向下转，在 A4 向右转。在 B4 穿过自己的路，到达 E4 的结晶。' },
      { taps: 'D1、D5、E5 各转 1 次。', path: '向右传播的光在 D1 向下转，在 D5 向右转，在 E5 向上转，到达 E1 的结晶。' },
    ],
    conceptAnswersH: '背面答案',
    conceptAnswers: [
      '1. 依次碰到 B5、B2、D2、D3，转了 4 次弯。',
      '2. 依次是：右、左、上、下。碰到朝同一边斜的两面镜子，方向保持不变；碰到朝不同边斜的两面镜子，方向变成相反。',
      '3. 第 3 题是 B2 和 A2（向上的光变成向下），第 4 题是 D5 和 E5（向下的光变成向上）。因为镜子不让光透过。D1 的镜子只能把向右的光送往上或下，不能送往右边的结晶。',
      '4. 是 C1 的结晶，光来自 A2 的光源。转动 C2 后，来自 A2 的光在 C2 向下转，在 C4 向左转，射出盘面。C1 的结晶熄灭，C5 的结晶仍然亮着。',
    ],
  },
  es: {
    pageTitle: 'Gira la luz con dos espejos: ficha imprimible sobre la reflexión de la luz',
    navLabel: 'Ficha imprimible: Gira la luz con dos espejos',
    desc: 'Ficha imprimible gratuita para dibujar a lápiz el camino de la luz que se refleja varias veces en espejos. Con cuatro tableros del capítulo 1 de PRISM, el juego de puzles de óptica de A Driven, se descubre cómo dos espejos paralelos desplazan la luz como un periscopio y cómo dos espejos inclinados hacia lados opuestos la devuelven. En blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + 1 de soluciones · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros de tres o cuatro espejos cada uno. Tiene una hoja A4 (2 caras) y una hoja de soluciones para el profesorado. En el anverso se giran espejos para llevar la luz hasta los cristales; en el reverso se descubre qué pasa con la dirección de la luz cuando dos espejos forman pareja.',
      'Se puede resolver impresa en blanco y negro: cada color de luz lleva también una forma (rojo △, verde □).',
      'Útil en 5.º y 6.º de primaria, en Conocimiento del Medio Natural, Social y Cultural, al estudiar la luz y sus propiedades: la reflexión y los instrumentos que usan espejos. Resulta más fácil después de la ficha «Guía la luz con espejos».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Soluciones en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Más sobre cada principio: guía para docentes',
    learnLink: 'Explicación del concepto: la reflexión de la luz',

    kicker: 'Ficha PRISM · Reflexión, nivel intermedio',
    title: 'Gira la luz con dos espejos',
    subtitle: 'El camino de la luz que se refleja varias veces',
    fields: ['Nombre', 'Curso y grupo', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz sale de la fuente (el cuadrado) en el sentido de su flechita. Avanza en línea recta hasta que encuentra algo.',
      'Cada vez que giras un espejo, rota 90° y pasa de la forma «/» a «\\» o al revés. Los cristales y las fuentes no se mueven.',
      'El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado en su interior.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fuente de luz', mirror: 'Espejo', crystal: 'Cristal', r: 'rojo', g: 'verde' },
    task: 'Rodea los espejos que hay que girar y dibuja a lápiz el camino de la luz desde la fuente hasta el cristal.',
    boards: [
      { name: 'Cuatro espejos', goal: 'Lleva la luz verde (□) hasta el cristal verde.', taps: 'Basta con girar dos veces.', hint: 'La luz pasa por los cuatro espejos. Dos de ellos ya están bien colocados.' },
      { name: 'Dos fuentes, dos cristales', goal: 'Ilumina los dos cristales con los dos rayos rojos (△).', taps: 'Basta con girar dos veces.', hint: 'Uno de los cristales recibe luz desde el principio.' },
      { name: 'Subir y volver a bajar', goal: 'Lleva la luz verde hasta el cristal del borde derecho.', taps: 'Basta con girar tres veces.', hint: 'La luz que sube tiene que pasar a la columna de al lado y volver a bajar.' },
      { name: 'El camino largo', goal: 'Lleva la luz verde hasta el cristal que está en la misma fila que la fuente.', taps: 'Basta con girar tres veces.', hint: 'Los espejos de este tablero no dejan pasar la luz. Busca un camino que dé la vuelta.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 6, 7, 8 y 9 de la app PRISM. También puedes jugarlos en la demo del navegador.',

    page2H: 'Cuando dos espejos forman pareja',
    concepts: [
      {
        h: 'El orden de los espejos',
        body: 'En un tablero con varios espejos importa cuál encuentra primero la luz. El camino solo sigue si el siguiente espejo está donde el anterior envía la luz.',
        q: 'En el tablero 1 resuelto, escribe por orden las casillas de los espejos que encuentra la luz. ¿Cuántas veces se desvía en total?',
        lines: 3,
      },
      {
        h: 'Dos espejos inclinados igual: el periscopio',
        body: 'En el tablero 1 resuelto, los espejos D2 y D3 están inclinados hacia el mismo lado. La luz que iba a la derecha sigue yendo a la derecha después de los dos: la dirección no cambia, solo baja una fila. El periscopio (dibujo de arriba) desplaza así la luz con dos espejos paralelos, y desde un submarino se puede ver por encima del agua.',
        q: '¿Hacia dónde va la luz después de los dos espejos? Escribe arriba, abajo, izquierda o derecha.',
        sign: '→',
        artTall: true,
        table: [
          ['La luz va a la derecha y encuentra «\\» y luego «\\»', ''],
          ['La luz va a la derecha y encuentra «\\» y luego «/»', ''],
          ['La luz va hacia arriba y encuentra «/» y luego «/»', ''],
          ['La luz va hacia arriba y encuentra «\\» y luego «/»', ''],
        ],
      },
      {
        h: 'Dos espejos inclinados al revés: la luz vuelve',
        body: 'Si la luz encuentra seguidos dos espejos inclinados hacia lados opuestos, como «/» y «\\», vuelve por donde vino. El catadióptrico de una bicicleta está lleno de caritas que reflejan como espejos y se unen en ángulo recto: así devuelve la luz de los faros hacia el coche.',
        q: 'En el tablero 3 resuelto, dos espejos hacen bajar la luz que subía; en el tablero 4 resuelto, otros dos hacen subir la luz que bajaba. ¿En qué casillas están?',
        blanks: ['Tablero 3', 'Tablero 4'],
        q2: 'En el tablero 4, el cristal está justo al lado del espejo D1. ¿Por qué la luz tiene que dar un rodeo tan largo?',
        lines: 2,
      },
      {
        h: 'Cuando hay dos rayos',
        body: 'Dos fuentes dan dos rayos. Al girar un espejo, solo cambia el camino del rayo que pasa por ese espejo.',
        q: 'En el tablero 2, ¿en qué casilla está el cristal que recibe luz desde el principio? ¿En qué casilla está la fuente de esa luz?',
        q2: 'En el tablero 2 resuelto, si giras una vez el espejo C2, ¿qué les pasa a los dos cristales?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador a los 14 niveles del capítulo 1, incluidos los de esta ficha (el juego está en inglés).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: '5.º y 6.º de primaria: la luz y sus propiedades (reflexión, instrumentos con espejos), en Conocimiento del Medio.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales citando la fuente (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: { r: 'rojo', g: 'verde', tap: 'veces que se gira' },
    answers: [
      { taps: 'Gira una vez B5 y D2. Deja B2 y D3 como están.', path: 'La luz que va a la izquierda se desvía hacia arriba en B5, a la derecha en B2, hacia abajo en D2 y otra vez a la derecha en D3, y llega al cristal E3.' },
      { taps: 'Gira una vez C4 y E4. Deja C2 como está.', path: 'La luz que baja desde E1 se desvía a la izquierda en E4 y hacia abajo en C4, y llega al cristal C5. La luz de A2 se desvía hacia arriba en C2 y llega al cristal C1.' },
      { taps: 'Gira una vez A2, B2 y A4.', path: 'La luz que sube se desvía a la izquierda en B2, hacia abajo en A2 y a la derecha en A4. Cruza su propio camino en B4 y llega al cristal E4.' },
      { taps: 'Gira una vez D1, D5 y E5.', path: 'La luz que va a la derecha se desvía hacia abajo en D1, a la derecha en D5 y hacia arriba en E5, y llega al cristal E1.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Encuentra B5, B2, D2 y D3, en ese orden, y se desvía cuatro veces.',
      '2. Por orden: derecha, izquierda, arriba, abajo. Con dos espejos inclinados igual, la luz conserva su dirección inicial; con dos inclinados al revés, va en sentido contrario.',
      '3. Tablero 3: B2 y A2 (la luz que subía baja). Tablero 4: D5 y E5 (la luz que bajaba sube). Porque los espejos no dejan pasar la luz: el espejo D1 solo puede enviar hacia arriba o hacia abajo la luz que va a la derecha, nunca hacia el cristal que tiene a su derecha.',
      '4. El cristal C1, iluminado por la fuente A2. Si giras C2, la luz de A2 se desvía hacia abajo en C2 y a la izquierda en C4, y sale del tablero. El cristal C1 se apaga y el C5 sigue encendido.',
    ],
  },

  fr: {
    pageTitle: 'Faire tourner la lumière avec deux miroirs : fiche imprimable sur la réflexion de la lumière',
    navLabel: 'Fiche imprimable : Faire tourner la lumière avec deux miroirs',
    desc: 'Fiche imprimable gratuite pour tracer au crayon le trajet d’une lumière réfléchie plusieurs fois par des miroirs. Sur quatre grilles du chapitre 1 de PRISM, le jeu de casse-tête d’optique d’A Driven, on découvre comment deux miroirs parallèles déplacent la lumière comme un périscope et comment deux miroirs inclinés en sens opposés la renvoient. En noir et blanc, avec corrigé.',
    level: 'CM2 et 6e',
    meta: 'CM2 et 6e · 2 pages A4 + 1 page de corrigé · Matériel : un crayon',
    intro: [
      'Fiche conçue à partir de quatre grilles de trois ou quatre miroirs. Elle comprend une feuille A4 recto verso pour les élèves et une page de corrigé pour l’enseignant. Au recto, on tourne les miroirs pour conduire la lumière jusqu’aux cristaux ; au verso, on étudie ce que devient la direction de la lumière quand deux miroirs font équipe.',
      'Elle fonctionne en noir et blanc : chaque couleur de lumière est aussi indiquée par une forme (rouge △, vert □).',
      'En lien avec le programme de sciences et technologie du cycle 3 (la lumière et sa propagation rectiligne) et, au cycle 4, avec le thème « Des signaux pour observer et communiquer » (modèle du rayon lumineux) ; les lois de la réflexion sont étudiées en seconde. Elle est plus facile après la fiche « Guider la lumière avec des miroirs ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement pour un usage non commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : la réflexion de la lumière',

    kicker: 'Fiche PRISM · Réflexion, niveau 2',
    title: 'Faire tourner la lumière avec deux miroirs',
    subtitle: 'Le trajet d’une lumière réfléchie plusieurs fois',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Règles du jeu',
    rules: [
      'La lumière sort de la source (le carré) dans le sens de sa petite flèche. Elle va tout droit jusqu’à ce qu’elle rencontre un objet.',
      'Chaque fois qu’on tourne un miroir, il pivote de 90° : la forme « / » devient « \\ » et inversement. Les cristaux et les sources ne bougent pas.',
      'La grille est résolue quand chaque cristal (hexagone) reçoit une lumière de la couleur dessinée à l’intérieur.',
    ],
    legendH: 'Légende',
    legend: { source: 'Source de lumière', mirror: 'Miroir', crystal: 'Cristal', r: 'rouge', g: 'vert' },
    task: 'Entourez les miroirs à tourner, puis tracez au crayon le trajet de la lumière de la source jusqu’au cristal.',
    boards: [
      { name: 'Quatre miroirs', goal: 'Conduisez la lumière verte (□) jusqu’au cristal vert.', taps: 'Deux rotations suffisent.', hint: 'La lumière passe par les quatre miroirs. Deux d’entre eux sont déjà bien placés.' },
      { name: 'Deux sources, deux cristaux', goal: 'Éclairez les deux cristaux avec les deux faisceaux rouges (△).', taps: 'Deux rotations suffisent.', hint: 'Un cristal est éclairé dès le départ.' },
      { name: 'Monter puis redescendre', goal: 'Conduisez la lumière verte jusqu’au cristal du bord droit.', taps: 'Trois rotations suffisent.', hint: 'La lumière monte, passe dans la colonne voisine et doit redescendre.' },
      { name: 'Le grand détour', goal: 'Conduisez la lumière verte jusqu’au cristal situé sur la même ligne que la source.', taps: 'Trois rotations suffisent.', hint: 'Les miroirs de cette grille ne laissent pas passer la lumière. Cherchez un chemin qui contourne.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Pour aller plus loin',
    appNote: 'Ce sont les niveaux 6, 7, 8 et 9 de l’appli PRISM. Vous pouvez aussi y jouer dans la démo en ligne.',

    page2H: 'Quand deux miroirs font équipe',
    concepts: [
      {
        h: 'L’ordre des miroirs',
        body: 'Sur une grille à plusieurs miroirs, l’ordre dans lequel la lumière les rencontre compte. Le trajet ne continue que si le miroir suivant se trouve là où le précédent envoie la lumière.',
        q: 'Sur la grille 1 résolue, écrivez dans l’ordre les cases des miroirs que rencontre la lumière. Combien de fois est-elle déviée en tout ?',
        lines: 3,
      },
      {
        h: 'Deux miroirs inclinés du même côté : le périscope',
        body: 'Sur la grille 1 résolue, les miroirs D2 et D3 sont inclinés du même côté. La lumière qui allait vers la droite va toujours vers la droite après les deux : sa direction ne change pas, elle descend juste d’une ligne. Le périscope (dessin ci-dessus) déplace ainsi la lumière avec deux miroirs parallèles pour voir au-dessus de l’eau depuis un sous-marin.',
        q: 'Dans quel sens va la lumière après les deux miroirs ? Écrivez haut, bas, gauche ou droite.',
        sign: '→',
        artTall: true,
        table: [
          ['La lumière va vers la droite et rencontre « \\ » puis « \\ »', ''],
          ['La lumière va vers la droite et rencontre « \\ » puis « / »', ''],
          ['La lumière monte et rencontre « / » puis « / »', ''],
          ['La lumière monte et rencontre « \\ » puis « / »', ''],
        ],
      },
      {
        h: 'Deux miroirs inclinés en sens opposés : la lumière revient',
        body: 'Quand la lumière rencontre l’un après l’autre deux miroirs inclinés en sens opposés, comme « / » et « \\ », elle repart d’où elle venait. Le catadioptre d’un vélo est rempli de petites faces réfléchissantes qui se rejoignent à angle droit : il renvoie la lumière des phares vers la voiture.',
        q: 'Sur la grille 3 résolue, deux miroirs renvoient vers le bas la lumière qui montait ; sur la grille 4 résolue, deux miroirs renvoient vers le haut la lumière qui descendait. Dans quelles cases sont-ils ?',
        blanks: ['Grille 3', 'Grille 4'],
        q2: 'Sur la grille 4, le cristal est juste à côté du miroir D1. Pourquoi la lumière doit-elle quand même faire un grand détour ?',
        lines: 2,
      },
      {
        h: 'Quand il y a deux faisceaux',
        body: 'Deux sources donnent deux faisceaux. Tourner un miroir ne change que le trajet du faisceau qui le rencontre.',
        q: 'Sur la grille 2, dans quelle case se trouve le cristal éclairé dès le départ ? Dans quelle case se trouve la source de cette lumière ?',
        q2: 'Sur la grille 2 résolue, que deviennent les deux cristaux si l’on tourne une fois le miroir C2 ?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Essayer sans l’appli',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur aux 14 niveaux du chapitre 1, dont ceux de cette fiche (le jeu est en anglais).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'CM2 et 6e : en lien avec la lumière et sa propagation en sciences et technologie (cycle 3).',
    license: 'CC BY-NC 4.0 : partage et adaptation libres pour un usage non commercial, en citant la source (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé et explications',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { r: 'rouge', g: 'vert', tap: 'nombre de rotations' },
    answers: [
      { taps: 'Tournez une fois B5 et D2. Laissez B2 et D3 tels quels.', path: 'La lumière qui va vers la gauche est déviée vers le haut en B5, vers la droite en B2, vers le bas en D2, puis de nouveau vers la droite en D3, et atteint le cristal E3.' },
      { taps: 'Tournez une fois C4 et E4. Laissez C2 tel quel.', path: 'La lumière qui descend de E1 est déviée vers la gauche en E4 et vers le bas en C4, et atteint le cristal C5. La lumière de A2 est déviée vers le haut en C2 et atteint le cristal C1.' },
      { taps: 'Tournez une fois A2, B2 et A4.', path: 'La lumière qui monte est déviée vers la gauche en B2, vers le bas en A2 et vers la droite en A4. Elle croise son propre trajet en B4 et atteint le cristal E4.' },
      { taps: 'Tournez une fois D1, D5 et E5.', path: 'La lumière qui va vers la droite est déviée vers le bas en D1, vers la droite en D5 et vers le haut en E5, et atteint le cristal E1.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. B5, B2, D2, D3, dans cet ordre : elle est déviée quatre fois.',
      '2. Dans l’ordre : droite, gauche, haut, bas. Avec deux miroirs inclinés du même côté, la lumière garde sa direction de départ ; avec deux miroirs inclinés en sens opposés, elle part dans le sens contraire.',
      '3. Grille 3 : B2 et A2 (la lumière qui montait redescend). Grille 4 : D5 et E5 (la lumière qui descendait remonte). Un miroir ne laisse pas passer la lumière : le miroir D1 ne peut envoyer la lumière venue de la gauche que vers le haut ou le bas, jamais vers le cristal situé à sa droite.',
      '4. Le cristal C1, éclairé par la source A2. Si l’on tourne C2, la lumière de A2 est déviée vers le bas en C2 et vers la gauche en C4, puis sort de la grille. Le cristal C1 s’éteint et le cristal C5 reste allumé.',
    ],
  },

  id: {
    pageTitle: 'Membelokkan Cahaya dengan Dua Cermin: lembar kerja pemantulan cahaya untuk dicetak',
    navLabel: 'Lembar kerja cetak: Membelokkan Cahaya dengan Dua Cermin',
    desc: 'Lembar kerja gratis untuk dicetak: gambar dengan pensil jalur cahaya yang dipantulkan cermin beberapa kali. Dengan empat papan dari bab 1 PRISM, gim teka-teki cahaya dari A Driven, siswa menemukan bagaimana dua cermin sejajar menggeser cahaya seperti periskop dan bagaimana dua cermin yang miring berlawanan mengembalikannya. Hitam putih, dengan kunci jawaban.',
    level: 'Kelas 5–6 SD',
    meta: 'Kelas 5–6 SD · 2 halaman A4 + 1 halaman kunci jawaban · Perlu: pensil',
    intro: [
      'Lembar kerja dari empat papan yang masing-masing berisi tiga atau empat cermin. Isinya satu lembar A4 (depan dan belakang) dan satu lembar kunci jawaban untuk guru. Di halaman depan, siswa memutar cermin untuk mengirim cahaya ke kristal. Di halaman belakang, mereka mencari tahu apa yang terjadi pada arah cahaya saat dua cermin berpasangan.',
      'Bisa dicetak hitam putih: setiap warna cahaya juga ditandai dengan bentuk (merah △, hijau □).',
      'Cocok untuk kelas 5–6 SD saat mempelajari pemantulan cahaya dan alat yang memakai cermin; berkaitan dengan IPAS fase C Kurikulum Merdeka (cahaya dan sifat-sifatnya). Lebih mudah jika sudah mengerjakan lembar kerja “Arahkan Cahaya dengan Cermin”.',
      'Berlisensi CC BY-NC 4.0: dengan menyebutkan sumbernya (PRISM, A Driven), kamu boleh mencetak, menyalin, membagikan, dan mengubahnya secara bebas untuk keperluan nonkomersial.',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan pembahasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Lebih lanjut tentang setiap prinsip: panduan untuk guru',
    learnLink: 'Penjelasan konsep: pemantulan cahaya',

    kicker: 'Lembar kerja PRISM · Pemantulan, tingkat menengah',
    title: 'Membelokkan Cahaya dengan Dua Cermin',
    subtitle: 'Jalur cahaya yang dipantulkan beberapa kali',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya keluar dari sumber cahaya (kotak persegi) ke arah panah kecilnya. Cahaya terus lurus sampai bertemu sesuatu.',
      'Setiap kali diputar, cermin berputar 90° dan bentuknya berganti antara “/” dan “\\”. Kristal dan sumber cahaya tidak bergerak.',
      'Papan selesai jika setiap kristal (segi enam) menerima cahaya dengan warna yang tergambar di dalamnya.',
    ],
    legendH: 'Simbol',
    legend: { source: 'Sumber cahaya', mirror: 'Cermin', crystal: 'Kristal', r: 'merah', g: 'hijau' },
    task: 'Lingkari cermin yang harus diputar, lalu gambar jalur cahaya dari sumber ke kristal dengan pensil.',
    boards: [
      { name: 'Empat cermin', goal: 'Kirim cahaya hijau (□) ke kristal hijau.', taps: 'Cukup dua putaran.', hint: 'Cahaya melewati keempat cermin. Dua di antaranya sudah benar arahnya.' },
      { name: 'Dua sumber, dua kristal', goal: 'Nyalakan kedua kristal dengan dua berkas cahaya merah (△).', taps: 'Cukup dua putaran.', hint: 'Satu kristal sudah terkena cahaya sejak awal.' },
      { name: 'Naik lalu turun lagi', goal: 'Kirim cahaya hijau ke kristal di tepi kanan.', taps: 'Cukup tiga putaran.', hint: 'Cahaya yang naik harus pindah ke kolom sebelah lalu turun lagi.' },
      { name: 'Jalan memutar', goal: 'Kirim cahaya hijau ke kristal yang sebaris dengan sumber cahaya.', taps: 'Cukup tiga putaran.', hint: 'Cermin di papan ini tidak meneruskan cahaya. Cari jalan memutar.' },
    ],
    answerLine: 'Petak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 6, 7, 8, dan 9 di aplikasi PRISM. Kamu juga bisa memainkannya di demo browser.',

    page2H: 'Saat dua cermin berpasangan',
    concepts: [
      {
        h: 'Urutan cermin',
        body: 'Di papan dengan banyak cermin, penting cermin mana yang lebih dulu ditemui cahaya. Jalur hanya berlanjut jika cermin berikutnya ada di tempat cermin sebelumnya mengirim cahaya.',
        q: 'Di papan 1 yang sudah selesai, tulis nama petak cermin yang ditemui cahaya secara berurutan. Berapa kali cahaya berbelok seluruhnya?',
        lines: 3,
      },
      {
        h: 'Dua cermin miring ke arah sama: periskop',
        body: 'Di papan 1 yang sudah selesai, cermin D2 dan D3 miring ke arah yang sama. Cahaya yang bergerak ke kanan tetap bergerak ke kanan setelah melewati keduanya. Arahnya tidak berubah, hanya bergeser satu baris ke bawah. Periskop (gambar di atas) memakai dua cermin sejajar seperti ini untuk menggeser cahaya, sehingga dari dalam kapal selam orang bisa melihat ke atas permukaan air.',
        q: 'Ke mana cahaya bergerak setelah melewati kedua cermin? Tulis atas, bawah, kiri, atau kanan.',
        sign: '→',
        artTall: true,
        table: [
          ['Cahaya ke kanan bertemu “\\” lalu “\\”', ''],
          ['Cahaya ke kanan bertemu “\\” lalu “/”', ''],
          ['Cahaya ke atas bertemu “/” lalu “/”', ''],
          ['Cahaya ke atas bertemu “\\” lalu “/”', ''],
        ],
      },
      {
        h: 'Dua cermin miring berlawanan: cahaya kembali',
        body: 'Jika cahaya bertemu berturut-turut dua cermin yang miring berlawanan, seperti “/” dan “\\”, cahaya kembali ke arah datangnya. Reflektor di belakang sepeda penuh dengan bidang kecil yang memantul seperti cermin dan bertemu tegak lurus, sehingga cahaya lampu mobil dikembalikan ke arah mobil.',
        q: 'Di papan 3 yang sudah selesai, dua cermin membuat cahaya yang naik menjadi turun; di papan 4 yang sudah selesai, dua cermin membuat cahaya yang turun menjadi naik. Di petak mana cermin-cermin itu?',
        blanks: ['Papan 3', 'Papan 4'],
        q2: 'Di papan 4, kristal ada tepat di sebelah cermin D1. Mengapa cahaya tetap harus menempuh jalan memutar yang jauh?',
        lines: 2,
      },
      {
        h: 'Saat ada dua berkas cahaya',
        body: 'Dua sumber menghasilkan dua berkas cahaya. Memutar satu cermin hanya mengubah jalur berkas yang melewati cermin itu.',
        q: 'Di papan 2, di petak mana kristal yang sudah terkena cahaya sejak awal? Di petak mana sumber cahayanya?',
        q2: 'Di papan 2 yang sudah selesai, apa yang terjadi pada kedua kristal jika cermin C2 diputar sekali?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk memainkan 14 level bab 1, termasuk papan di lembar ini, langsung di browser (gimnya dalam bahasa Inggris).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'Berkaitan dengan IPAS SD fase C (kelas 5–6): cahaya dan sifat-sifatnya (pemantulan, alat yang memakai cermin).',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial dengan menyebutkan sumber (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Jawaban dan pembahasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada gambar jawaban',
    beamLegend: { r: 'merah', g: 'hijau', tap: 'jumlah putaran' },
    answers: [
      { taps: 'Putar B5 dan D2 masing-masing sekali. Biarkan B2 dan D3.', path: 'Cahaya yang bergerak ke kiri berbelok ke atas di B5, ke kanan di B2, ke bawah di D2, dan ke kanan lagi di D3, lalu mencapai kristal di E3.' },
      { taps: 'Putar C4 dan E4 masing-masing sekali. Biarkan C2.', path: 'Cahaya yang turun dari E1 berbelok ke kiri di E4 dan ke bawah di C4, lalu mencapai kristal di C5. Cahaya dari A2 berbelok ke atas di C2 dan mencapai kristal di C1.' },
      { taps: 'Putar A2, B2, dan A4 masing-masing sekali.', path: 'Cahaya yang naik berbelok ke kiri di B2, ke bawah di A2, dan ke kanan di A4. Cahaya memotong jalurnya sendiri di B4 dan mencapai kristal di E4.' },
      { taps: 'Putar D1, D5, dan E5 masing-masing sekali.', path: 'Cahaya yang bergerak ke kanan berbelok ke bawah di D1, ke kanan di D5, dan ke atas di E5, lalu mencapai kristal di E1.' },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Berurutan B5, B2, D2, D3. Cahaya berbelok empat kali.',
      '2. Berurutan: kanan, kiri, atas, bawah. Setelah dua cermin yang miring ke arah sama, cahaya tetap pada arah awalnya. Setelah dua cermin yang miring berlawanan, cahaya berbalik arah.',
      '3. Papan 3: B2 dan A2 (cahaya yang naik menjadi turun). Papan 4: D5 dan E5 (cahaya yang turun menjadi naik). Karena cermin tidak meneruskan cahaya. Cermin D1 hanya bisa mengirim cahaya yang datang dari kiri ke atas atau ke bawah, tidak pernah ke kristal di sebelah kanannya.',
      '4. Kristal di C1, yang mendapat cahaya dari sumber di A2. Jika C2 diputar, cahaya dari A2 berbelok ke bawah di C2 dan ke kiri di C4, lalu keluar dari papan. Kristal C1 padam dan kristal C5 tetap menyala.',
    ],
  },

  de: {
    pageTitle: 'Licht mit zwei Spiegeln umlenken: Arbeitsblatt zur Reflexion des Lichts zum Ausdrucken',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Licht mit zwei Spiegeln umlenken',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken: Mit Bleistift wird der Weg von Licht eingezeichnet, das mehrmals an Spiegeln reflektiert wird. Auf vier Spielfeldern aus Kapitel 1 von PRISM, dem Lichträtselspiel von A Driven, entdecken die Kinder, wie zwei parallele Spiegel Licht wie ein Periskop versetzen und wie zwei entgegengesetzt geneigte Spiegel es zurückschicken. Schwarz-Weiß, mit Lösungen.',
    level: 'Klasse 4 bis 6',
    meta: 'Klasse 4 bis 6 · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Arbeitsblatt mit vier Spielfeldern mit je drei oder vier Spiegeln: ein A4-Blatt (Vorder- und Rückseite) und ein Lösungsblatt für Lehrkräfte. Vorne drehen die Kinder Spiegel, um das Licht zu den Kristallen zu schicken. Hinten finden sie heraus, was mit der Richtung des Lichts passiert, wenn zwei Spiegel ein Paar bilden.',
      'Funktioniert auch in Schwarz-Weiß: Jede Lichtfarbe ist zusätzlich mit einer Form markiert (Rot △, Grün □).',
      'Passend für Klasse 4 bis 6 beim Thema Reflexion des Lichts und Geräte mit Spiegeln, im Zusammenhang mit Licht im Sachunterricht und Optik in Physik der Sekundarstufe I (je nach Bundesland verschieden). Leichter nach dem Arbeitsblatt „Licht mit Spiegeln lenken“.',
      'Lizenz CC BY-NC 4.0: Mit Quellenangabe (PRISM, A Driven) darfst du es für nichtkommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten.',
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen und Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Mehr zu jedem Prinzip: Leitfaden für Lehrkräfte',
    learnLink: 'Begriff erklärt: Reflexion des Lichts',

    kicker: 'PRISM-Arbeitsblatt · Reflexion, Stufe 2',
    title: 'Licht mit zwei Spiegeln umlenken',
    subtitle: 'Lichtwege mit mehreren Reflexionen',
    fields: ['Name', 'Klasse', 'Datum'],
    rulesH: 'So wird gespielt',
    rules: [
      'Das Licht verlässt die Lichtquelle (das Quadrat) in Richtung ihres kleinen Pfeils. Es läuft geradeaus, bis es auf etwas trifft.',
      'Jedes Mal, wenn du einen Spiegel drehst, dreht er sich um 90°: „/“ wird zu „\\“ und umgekehrt. Kristalle und Lichtquellen bewegen sich nicht.',
      'Das Spielfeld ist gelöst, wenn jeder Kristall (Sechseck) Licht in der Farbe bekommt, die in ihm gezeichnet ist.',
    ],
    legendH: 'Zeichen',
    legend: { source: 'Lichtquelle', mirror: 'Spiegel', crystal: 'Kristall', r: 'Rot', g: 'Grün' },
    task: 'Kreise die Spiegel ein, die gedreht werden müssen, und zeichne mit Bleistift den Lichtweg von der Lichtquelle zum Kristall.',
    boards: [
      { name: 'Vier Spiegel', goal: 'Schick das grüne Licht (□) zum grünen Kristall.', taps: 'Zwei Drehungen genügen.', hint: 'Das Licht trifft auf alle vier Spiegel. Zwei davon stehen schon richtig.' },
      { name: 'Zwei Quellen, zwei Kristalle', goal: 'Bring beide Kristalle mit den zwei roten Strahlen (△) zum Leuchten.', taps: 'Zwei Drehungen genügen.', hint: 'Ein Kristall leuchtet schon von Anfang an.' },
      { name: 'Hinauf und wieder hinunter', goal: 'Schick das grüne Licht zum Kristall am rechten Rand.', taps: 'Drei Drehungen genügen.', hint: 'Das Licht geht nach oben, wechselt in die Nachbarspalte und muss wieder nach unten.' },
      { name: 'Der lange Umweg', goal: 'Schick das grüne Licht zum Kristall in derselben Zeile wie die Lichtquelle.', taps: 'Drei Drehungen genügen.', hint: 'Die Spiegel auf diesem Spielfeld lassen kein Licht durch. Such einen Umweg.' },
    ],
    answerLine: 'Gedrehte Felder',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 6, 7, 8 und 9 der PRISM-App. Du kannst sie auch in der Browser-Demo spielen.',

    page2H: 'Wenn zwei Spiegel ein Paar bilden',
    concepts: [
      {
        h: 'Die Reihenfolge der Spiegel',
        body: 'Auf einem Spielfeld mit mehreren Spiegeln kommt es darauf an, welchen Spiegel das Licht zuerst trifft. Der Weg geht nur weiter, wenn der nächste Spiegel dort steht, wohin der vorige das Licht schickt.',
        q: 'Schreib für das gelöste Spielfeld 1 die Felder der Spiegel, auf die das Licht trifft, der Reihe nach auf. Wie oft wird das Licht insgesamt umgelenkt?',
        lines: 3,
      },
      {
        h: 'Zwei gleich geneigte Spiegel: das Periskop',
        body: 'Auf dem gelösten Spielfeld 1 sind die Spiegel in D2 und D3 gleich geneigt. Licht, das nach rechts läuft, läuft nach beiden Spiegeln immer noch nach rechts. Die Richtung bleibt gleich, nur die Zeile rückt eins nach unten. Ein Periskop (Bild oben) versetzt Licht mit zwei solchen parallelen Spiegeln, damit man aus einem U-Boot über das Wasser sehen kann.',
        q: 'In welche Richtung läuft das Licht nach beiden Spiegeln? Schreib oben, unten, links oder rechts.',
        sign: '→',
        artTall: true,
        table: [
          ['Licht nach rechts trifft auf „\\“, dann auf „\\“', ''],
          ['Licht nach rechts trifft auf „\\“, dann auf „/“', ''],
          ['Licht nach oben trifft auf „/“, dann auf „/“', ''],
          ['Licht nach oben trifft auf „\\“, dann auf „/“', ''],
        ],
      },
      {
        h: 'Zwei entgegengesetzt geneigte Spiegel: Licht kehrt um',
        body: 'Trifft Licht nacheinander auf zwei entgegengesetzt geneigte Spiegel, etwa „/“ und „\\“, läuft es dorthin zurück, woher es kam. Der Rückstrahler am Fahrrad steckt voller winziger spiegelnder Flächen, die im rechten Winkel aufeinandertreffen, und schickt so das Scheinwerferlicht zum Auto zurück.',
        q: 'Auf dem gelösten Spielfeld 3 schicken zwei Spiegel Licht, das nach oben lief, nach unten zurück; auf dem gelösten Spielfeld 4 schicken zwei Spiegel Licht, das nach unten lief, nach oben zurück. In welchen Feldern stehen sie?',
        blanks: ['Spielfeld 3', 'Spielfeld 4'],
        q2: 'Auf Spielfeld 4 steht der Kristall direkt neben dem Spiegel in D1. Warum muss das Licht trotzdem den langen Umweg nehmen?',
        lines: 2,
      },
      {
        h: 'Zwei Strahlen auf einmal',
        body: 'Zwei Lichtquellen ergeben zwei Strahlen. Dreht man einen Spiegel, ändert sich nur der Weg des Strahls, der auf diesen Spiegel trifft.',
        q: 'In welchem Feld steht auf Spielfeld 2 der Kristall, der von Anfang an leuchtet? In welchem Feld steht die Quelle dieses Lichts?',
        q2: 'Was passiert auf dem gelösten Spielfeld 2 mit den beiden Kristallen, wenn du den Spiegel in C2 einmal drehst?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Mit der Handykamera scannen und die 14 Level von Kapitel 1, darunter die Spielfelder dieses Blatts, im Browser spielen (das Spiel ist auf Englisch).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'Passend zu Klasse 4 bis 6: Licht im Sachunterricht (Reflexion, Geräte mit Spiegeln), Optik in Physik (Sek. I); je nach Bundesland verschieden.',
    license: 'CC BY-NC 4.0: frei teilen und bearbeiten für nichtkommerzielle Zwecke, mit Quellenangabe (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Licht in den Lösungsbildern',
    beamLegend: { r: 'Rot', g: 'Grün', tap: 'Zahl der Drehungen' },
    answers: [
      { taps: 'Drehe B5 und D2 je einmal. B2 und D3 bleiben.', path: 'Das Licht nach links wird in B5 nach oben, in B2 nach rechts, in D2 nach unten und in D3 wieder nach rechts gelenkt und erreicht den Kristall in E3.' },
      { taps: 'Drehe C4 und E4 je einmal. C2 bleibt.', path: 'Das Licht von E1 nach unten wird in E4 nach links und in C4 nach unten gelenkt und erreicht den Kristall in C5. Das Licht von A2 wird in C2 nach oben gelenkt und erreicht den Kristall in C1.' },
      { taps: 'Drehe A2, B2 und A4 je einmal.', path: 'Das Licht nach oben wird in B2 nach links, in A2 nach unten und in A4 nach rechts gelenkt. In B4 kreuzt es seinen eigenen Weg und erreicht den Kristall in E4.' },
      { taps: 'Drehe D1, D5 und E5 je einmal.', path: 'Das Licht nach rechts wird in D1 nach unten, in D5 nach rechts und in E5 nach oben gelenkt und erreicht den Kristall in E1.' },
    ],
    conceptAnswersH: 'Antworten zur Rückseite',
    conceptAnswers: [
      '1. Der Reihe nach B5, B2, D2, D3. Es wird viermal umgelenkt.',
      '2. Der Reihe nach: rechts, links, oben, unten. Nach zwei gleich geneigten Spiegeln behält das Licht seine erste Richtung, nach zwei entgegengesetzt geneigten läuft es in die Gegenrichtung.',
      '3. Spielfeld 3: B2 und A2 (Licht nach oben läuft danach nach unten). Spielfeld 4: D5 und E5 (Licht nach unten läuft danach nach oben). Spiegel lassen kein Licht durch. Der Spiegel in D1 kann Licht von links nur nach oben oder unten lenken, nie weiter zum Kristall rechts von ihm.',
      '4. Der Kristall in C1, beleuchtet von der Quelle in A2. Ist C2 gedreht, wird das Licht von A2 in C2 nach unten und in C4 nach links gelenkt und verlässt das Spielfeld. Der Kristall in C1 erlischt, der in C5 leuchtet weiter.',
    ],
  },

  'pt-BR': {
    pageTitle: 'Desvie a luz com dois espelhos: atividade sobre reflexão da luz para imprimir',
    navLabel: 'Atividade para imprimir: Desvie a luz com dois espelhos',
    desc: 'Atividade gratuita para imprimir em que se desenha a lápis o caminho da luz refletida várias vezes por espelhos. Com quatro tabuleiros do capítulo 1 de PRISM, o jogo de quebra-cabeças de luz da A Driven, descobre-se como dois espelhos paralelos deslocam a luz como um periscópio e como dois espelhos inclinados para lados opostos a mandam de volta. Em preto e branco, com gabarito.',
    level: '5º e 6º ano',
    meta: '5º e 6º ano · 2 páginas A4 + 1 de gabarito · Material: um lápis',
    intro: [
      'Atividade feita com quatro tabuleiros de três ou quatro espelhos cada. Tem uma folha A4 (frente e verso) e uma folha de gabarito para o professor. Na frente, os alunos giram espelhos para levar a luz até os cristais; no verso, descobrem o que acontece com a direção da luz quando dois espelhos formam um par.',
      'Pode ser impressa em preto e branco: cada cor de luz também é marcada por uma forma (vermelho △, verde □).',
      'Boa para o 5º e o 6º ano, ao estudar a reflexão da luz e instrumentos que usam espelhos; relaciona-se com a BNCC de Ciências do Ensino Fundamental (a luz e suas propriedades). Fica mais fácil depois da atividade “Guie a luz com espelhos”.',
      'Licença CC BY-NC 4.0: citando a fonte (PRISM, A Driven), você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais.',
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver gabarito e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Mais sobre cada princípio: guia para professores',
    learnLink: 'Explicação do conceito: a reflexão da luz',

    kicker: 'Atividade PRISM · Reflexão, nível intermediário',
    title: 'Desvie a luz com dois espelhos',
    subtitle: 'O caminho da luz que se reflete várias vezes',
    fields: ['Nome', 'Turma', 'Data'],
    rulesH: 'Como jogar',
    rules: [
      'A luz sai da fonte (o quadrado) no sentido da sua setinha. Ela segue em linha reta até encontrar algo.',
      'Cada vez que você gira um espelho, ele gira 90° e passa da forma “/” para “\\”, ou o contrário. Cristais e fontes não se movem.',
      'O tabuleiro está resolvido quando cada cristal (hexágono) recebe luz da cor desenhada dentro dele.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fonte de luz', mirror: 'Espelho', crystal: 'Cristal', r: 'vermelho', g: 'verde' },
    task: 'Circule os espelhos que precisam ser girados e desenhe a lápis o caminho da luz da fonte até o cristal.',
    boards: [
      { name: 'Quatro espelhos', goal: 'Leve a luz verde (□) até o cristal verde.', taps: 'Bastam dois giros.', hint: 'A luz passa pelos quatro espelhos. Dois deles já estão na posição certa.' },
      { name: 'Duas fontes, dois cristais', goal: 'Acenda os dois cristais com os dois feixes vermelhos (△).', taps: 'Bastam dois giros.', hint: 'Um dos cristais recebe luz desde o início.' },
      { name: 'Subir e descer de novo', goal: 'Leve a luz verde até o cristal da borda direita.', taps: 'Bastam três giros.', hint: 'A luz que sobe precisa passar para a coluna ao lado e descer de novo.' },
      { name: 'O caminho mais longo', goal: 'Leve a luz verde até o cristal que está na mesma linha da fonte.', taps: 'Bastam três giros.', hint: 'Os espelhos deste tabuleiro não deixam a luz passar. Procure um caminho que dê a volta.' },
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 6, 7, 8 e 9 do app PRISM. Você também pode jogá-las na demo no navegador.',

    page2H: 'Quando dois espelhos formam um par',
    concepts: [
      {
        h: 'A ordem dos espelhos',
        body: 'Em um tabuleiro com vários espelhos, importa qual deles a luz encontra primeiro. O caminho só continua se o próximo espelho estiver onde o anterior manda a luz.',
        q: 'No tabuleiro 1 resolvido, escreva em ordem as casas dos espelhos que a luz encontra. Quantas vezes ela se desvia no total?',
        lines: 3,
      },
      {
        h: 'Dois espelhos inclinados para o mesmo lado: o periscópio',
        body: 'No tabuleiro 1 resolvido, os espelhos D2 e D3 estão inclinados para o mesmo lado. A luz que ia para a direita continua indo para a direita depois dos dois: a direção não muda, ela só desce uma linha. O periscópio (desenho acima) desloca a luz assim, com dois espelhos paralelos, e de dentro de um submarino é possível ver acima da água.',
        q: 'Para onde vai a luz depois dos dois espelhos? Escreva cima, baixo, esquerda ou direita.',
        sign: '→',
        artTall: true,
        table: [
          ['A luz vai para a direita e encontra “\\” e depois “\\”', ''],
          ['A luz vai para a direita e encontra “\\” e depois “/”', ''],
          ['A luz vai para cima e encontra “/” e depois “/”', ''],
          ['A luz vai para cima e encontra “\\” e depois “/”', ''],
        ],
      },
      {
        h: 'Dois espelhos inclinados para lados opostos: a luz volta',
        body: 'Se a luz encontra seguidos dois espelhos inclinados para lados opostos, como “/” e “\\”, ela volta por onde veio. O olho de gato de uma bicicleta é cheio de pequenas faces que refletem como espelhos e se encontram em ângulo reto: assim ele devolve a luz dos faróis na direção do carro.',
        q: 'No tabuleiro 3 resolvido, dois espelhos fazem descer a luz que subia; no tabuleiro 4 resolvido, outros dois fazem subir a luz que descia. Em que casas eles estão?',
        blanks: ['Tabuleiro 3', 'Tabuleiro 4'],
        q2: 'No tabuleiro 4, o cristal está bem ao lado do espelho D1. Por que a luz precisa dar uma volta tão longa?',
        lines: 2,
      },
      {
        h: 'Quando há dois feixes',
        body: 'Duas fontes dão dois feixes. Ao girar um espelho, só muda o caminho do feixe que passa por esse espelho.',
        q: 'No tabuleiro 2, em que casa está o cristal que recebe luz desde o início? Em que casa está a fonte dessa luz?',
        q2: 'No tabuleiro 2 resolvido, se você girar uma vez o espelho C2, o que acontece com cada um dos dois cristais?',
        extra: true,
        lines: 5,
      },
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para jogar no navegador as 14 fases do capítulo 1, incluindo as desta atividade (o jogo está em inglês).',
    qrUrl: 'prism.adriven.co/play',
    curriculum: 'Relaciona-se com a BNCC de Ciências, 5º e 6º ano (a luz e suas propriedades: reflexão, instrumentos com espelhos).',
    license: 'CC BY-NC 4.0: pode ser compartilhada e adaptada livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Gabarito e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nos desenhos do gabarito',
    beamLegend: { r: 'vermelho', g: 'verde', tap: 'número de giros' },
    answers: [
      { taps: 'Gire B5 e D2 uma vez cada. Deixe B2 e D3 como estão.', path: 'A luz que vai para a esquerda se desvia para cima em B5, para a direita em B2, para baixo em D2 e de novo para a direita em D3, e chega ao cristal E3.' },
      { taps: 'Gire C4 e E4 uma vez cada. Deixe C2 como está.', path: 'A luz que desce de E1 se desvia para a esquerda em E4 e para baixo em C4, e chega ao cristal C5. A luz de A2 se desvia para cima em C2 e chega ao cristal C1.' },
      { taps: 'Gire A2, B2 e A4 uma vez cada.', path: 'A luz que sobe se desvia para a esquerda em B2, para baixo em A2 e para a direita em A4. Ela cruza o próprio caminho em B4 e chega ao cristal E4.' },
      { taps: 'Gire D1, D5 e E5 uma vez cada.', path: 'A luz que vai para a direita se desvia para baixo em D1, para a direita em D5 e para cima em E5, e chega ao cristal E1.' },
    ],
    conceptAnswersH: 'Respostas do verso',
    conceptAnswers: [
      '1. Encontra B5, B2, D2 e D3, nessa ordem, e se desvia quatro vezes.',
      '2. Em ordem: direita, esquerda, cima, baixo. Com dois espelhos inclinados para o mesmo lado, a luz mantém a direção inicial; com dois inclinados para lados opostos, vai no sentido contrário.',
      '3. Tabuleiro 3: B2 e A2 (a luz que subia desce). Tabuleiro 4: D5 e E5 (a luz que descia sobe). Porque os espelhos não deixam a luz passar: o espelho D1 só pode mandar para cima ou para baixo a luz que vai para a direita, nunca para o cristal à sua direita.',
      '4. O cristal C1, iluminado pela fonte A2. Se você girar C2, a luz de A2 se desvia para baixo em C2 e para a esquerda em C4, e sai do tabuleiro. O cristal C1 se apaga e o C5 continua aceso.',
    ],
  },
};

export default {
  slug: 'reflection-two-mirrors',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-03',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [6, 'E', 5],
    mirror: [6, 'B', 2],
    crystal: [6, 'E', 3],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'g'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'reflection',
  text: TEXT,
};
