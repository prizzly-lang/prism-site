/**
 * 학습지 A6 「반투명 거울 많은 판 도전」(`/worksheets/beam-splitter-challenge/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 여섯째 장: 2챕터 「분열」(반투명 거울) 도전. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 31, 36, 41, 43번 판(2챕터, par 4·4·5·6). prism 저장소
 * `tools/make-worksheet-boards.ts --sheet beam-splitter-challenge --site ../prism-site`가 엔진으로
 * 그리고 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다. 아래 길 설명은 엔진(`src/engine/beam.ts`)으로
 * 탭을 적용해 칸별로 빛을 따라가 적었다(모두 5×5, 처음에는 결정이 하나도 켜져 있지 않다).
 * "\" 모양에는 오른쪽·아래로 가던 빛이 각각 아래·오른쪽으로(왼쪽·위로 가던 빛은 위·왼쪽으로) 꺾이고,
 * "/" 모양에는 오른쪽·아래로 가던 빛이 각각 위·왼쪽으로(왼쪽·위로 가던 빛은 아래·오른쪽으로) 꺾인다.
 *   31번(파랑, A3 오른쪽, 결정 C5·D1): C3 반투명 거울 「\」: 아래로 꺾인 갈래는 C4를 지나 C5 결정. 곧게 간
 *         갈래는 D3를 지나 E3 거울 「\」에서 아래로, E4 거울 「/」에서 왼쪽으로 → D4 반투명 거울 「\」:
 *         위로 꺾인 갈래는 D3, D2를 지나 D1 결정, 곧게 간 갈래는 C4, B4, A4를 지나 판 밖으로.
 *         돌리는 것은 C3, E3, D4, E4 한 번씩(4).
 *   36번(파랑, D1 아래, 결정 A5·C5): D2, D3을 지나 D4 거울 「\」(그대로)에서 오른쪽, E4 거울 「/」에서 위,
 *         E3 거울 「\」에서 왼쪽 → D3을 지나 C3 반투명 거울 「/」: 아래로 꺾인 갈래는 C4를 지나 C5 결정.
 *         곧게 간 갈래는 B3 거울 「/」(그대로)에서 아래로, B4를 지나 B5 반투명 거울 「/」: 왼쪽으로 꺾인
 *         갈래는 A5 결정, 곧게 간 갈래는 판 밖으로. 돌리는 것은 C3, E3, E4, B5(4). D4, B3은 이미 맞다.
 *   41번(파랑, C1 아래, 결정 A1·E4, 벽 E5): C2~C4를 지나 C5 거울 「\」에서 오른쪽으로 → D5 반투명 거울 「/」:
 *         곧게 간 갈래는 E5 벽에서 끝, 위로 꺾인 갈래는 D4 반투명 거울 「/」: 오른쪽 갈래는 E4 결정, 곧게
 *         올라간 갈래는 D3 거울 「\」에서 왼쪽으로, C3, B3을 지나 A3 거울 「\」에서 위로, A2를 지나 A1 결정.
 *         돌리는 것은 A3, D3, D4, C5, D5(5).
 *   43번(빨강, A5 위, 결정 E1·E2): A4, A3을 지나 A2 거울 「/」에서 오른쪽으로, B2를 지나 C2 반투명 거울
 *         「\」: 곧게 간 갈래는 D2 거울 「/」에서 위로 → D1 반투명 거울 「/」: 오른쪽으로 꺾인 갈래는 E1 결정,
 *         곧게 간 갈래는 판 밖으로. C2에서 아래로 꺾인 갈래는 C3 거울 「\」에서 오른쪽, D3 거울 「/」에서 위,
 *         D2 거울 「/」(앞 갈래가 쓴 같은 거울)에서 오른쪽으로 E2 결정. 돌리는 것은 D1, C2, A2, D2, C3, D3(6).
 *         D2를 돌리지 않으면 E1·E2가 모두 꺼진다(엔진 확인).
 * 뒷면 확인(엔진): 31번에서 D4를 돌리지 않거나 두 번 돌리면 C5만 켜진다. 거울·반투명 거울은 모양이 둘뿐이라
 * 두 번 돌리면 처음으로 돌아온다(ORIENTATIONS). 판마다 돌리는 조각 수가 par와 같다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * 반투명 거울은 어디에도 직접 맞는 기준이 없어 「교과 밖 심화」라고 쓰고 바탕이 되는 반사([6과02-02])만 잇는다.
 * 영어판은 「extension」이라고 쓴다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 빛의 밝기(게임에는 밝기가 없다). 판 이름·풀이·뒷면 문항은 앞 학습지(A4, A5)와 다르게 새로 썼다
 * (뒷면 개념: 한 거울을 두 갈래가 쓴다, 결정에서 거꾸로 따라가기, 벽 곁의 갈래, par와 돌린 횟수).
 * 「푸는 방법」, 과제 문장, QR, 교육과정 문장은 공통 틀이다.
 * QR은 체험판에 반투명 거울이 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 *
 * 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 「교과 밖 심화」로 두고 바탕이 되는 반사를 스페인 LOMLOE
 * (초등 3주기 Conocimiento del Medio의 「빛과 그 성질」, ESO Física y Química)와 프랑스(반사 법칙은 seconde,
 * cycle 3·4는 빛의 직진)로 이었다. 삽화는 없다.
 */

const BOARDS = [
  { id: 31, chapter: 2, taps: { C3: 1, E3: 1, D4: 1, E4: 1 } },
  { id: 36, chapter: 2, taps: { C3: 1, E3: 1, E4: 1, B5: 1 } },
  { id: 41, chapter: 2, taps: { A3: 1, D3: 1, D4: 1, C5: 1, D5: 1 } },
  { id: 43, chapter: 2, taps: { D1: 1, A2: 1, C2: 1, D2: 1, C3: 1, D3: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '반투명 거울 많은 판 도전: 길게 갈라지는 빛 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 반투명 거울 많은 판 도전',
    desc: '돌려야 할 조각이 네 개에서 여섯 개인 2챕터 판 네 개에서, 길게 꺾이고 갈라지는 빛을 연필로 끝까지 따라가는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM의 판들로, 벽이 있는 판과 한 거울을 두 갈래가 함께 쓰는 판도 나옵니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년 (교과 밖 심화)',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '돌려야 할 조각이 네 개에서 여섯 개로 늘어난 2챕터 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 조각을 어디까지 돌려야 길게 이어진 빛이 모든 결정에 닿는지 찾고, 뒷면에서는 한 거울을 함께 쓰는 두 갈래, 결정에서 거꾸로 따라가기, 벽 곁에서 갈라지는 빛, 돌린 횟수와 par 비교를 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 파랑 ○).',
      '반투명 거울은 2022 개정 교육과정에 직접 나오지 않는 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다([6과02-02] 관련). 「갈라진 빛 모두 보내기」를 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 반투명 거울(빔 스플리터)',

    kicker: 'PRISM 학습지 · 반투명 거울 도전',
    title: '반투명 거울 많은 판 도전',
    subtitle: '길게 꺾이고 갈라지는 빛을 끝까지 따라가기',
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
      { name: '빙 돌아 올라오는 길', goal: '파란 빛(○) 한 줄기로 결정 둘을 밝히세요.', taps: '조각 네 개를 한 번씩 돌리면 됩니다.', hint: '빛은 왼쪽 가운데에서 오른쪽으로 나갑니다. 결정은 맨 아래 줄과 맨 위 줄에 하나씩 있습니다. 돌릴 조각 가운데 둘은 반투명 거울입니다.' },
      { name: '한 바퀴 돈 뒤에 갈라지는 길', goal: '파란 빛(○) 한 줄기로 아래쪽 결정 둘을 밝히세요.', taps: '조각 네 개를 한 번씩 돌립니다. 돌리지 않는 거울이 둘 있습니다.', hint: '빛은 위에서 아래로 내려옵니다. 결정은 둘 다 맨 아래 줄에 있습니다. 거울을 몇 개 지나서 반투명 거울에 닿는지 세어 보세요.' },
      { name: '벽 곁에서 갈라지는 길', goal: '파란 빛(○) 한 줄기로 결정 둘을 밝히세요.', taps: '조각 다섯 개를 한 번씩 돌리면 됩니다.', hint: '빛은 위에서 내려옵니다. 결정은 왼쪽 위 구석과 오른쪽 줄(벽 바로 위)에 있고, 오른쪽 아래 구석은 벽입니다. 반투명 거울 둘이 갈래를 만들어 줍니다.' },
      { name: '두 길이 만나는 거울', goal: '빨간 빛(△) 한 줄기로 오른쪽 위의 결정 둘을 밝히세요.', taps: '조각 여섯 개를 한 번씩 돌리면 됩니다.', hint: '빛은 왼쪽 아래에서 위로 올라갑니다. 돌릴 조각은 반투명 거울 둘과 거울 넷입니다. 두 갈래가 같은 거울을 쓰는 곳이 있는지 살펴보세요.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 31, 36, 41, 43번 판입니다. 반투명 거울은 브라우저의 오늘의 퍼즐에도 자주 나옵니다.',

    page2H: '조각이 많은 판을 푸는 생각',
    concepts: [
      {
        h: '한 거울을 두 갈래가 쓴다',
        body: '갈라진 두 갈래가 나중에 같은 거울을 다른 방향에서 만나기도 합니다. 그 거울을 한 번 돌리면 두 갈래가 모두 다른 쪽으로 꺾이므로, 한 조각이 두 길을 함께 정합니다.',
        q: '풀린 4번 판의 D2 거울에는 빛이 두 번 닿습니다. 오른쪽으로 가던 빛과 위로 가던 빛은 각각 어느 쪽으로 꺾이나요?',
        q2: 'D2 거울만 돌리지 않으면 E1과 E2 결정은 어떻게 될까요?',
        lines: 4,
      },
      {
        h: '결정에서 거꾸로 따라가 본다',
        body: '길이 길면 광원에서 출발하는 것보다 결정에서 거슬러 오르는 편이 쉬울 때가 있습니다. 빛이 결정에 닿기 직전에 어느 쪽으로 가고 있었는지 알면, 그 앞 칸을 한 칸씩 되짚을 수 있습니다.',
        q: '풀린 2번 판의 A5 결정에서 거꾸로 따라가면, 처음 만나는 조각 셋은 무엇인가요? (결정에 가까운 것부터)',
        q2: '그 빛이 광원 D1에서 C3 반투명 거울까지 오는 동안 거치는 거울 셋은 어디에 있나요?',
        lines: 4,
      },
      {
        h: '벽 곁의 갈래를 고른다',
        body: '벽에 닿은 빛은 거기서 사라지고, 벽은 결정처럼 켜지지도 않습니다. 벽 쪽으로 가는 갈래가 있어도 반투명 거울은 다른 갈래를 한 줄기 더 만들어 주므로, 그 갈래로 결정을 찾으면 됩니다.',
        q: '풀린 3번 판에서 D5 반투명 거울에서 갈라진 두 갈래는 각각 어디로 가나요?',
        q2: '위로 올라간 갈래가 D4 반투명 거울에서 또 갈라지면, 두 갈래는 각각 어느 결정을 밝히나요?',
        lines: 5,
      },
      {
        h: '돌린 횟수와 par',
        body: '거울과 반투명 거울은 모양이 둘뿐이어서 두 번 돌리면 처음으로 돌아옵니다. 그래서 바꿔야 하는 조각을 한 번씩만 돌리는 것이 가장 적게 돌리는 것이고, 그 횟수가 par입니다.',
        q: '1번 판의 par는 4입니다. 풀린 판에서 돌린 조각은 몇 개이고, 조각마다 몇 번씩 돌렸나요?',
        q2: '1번 판에서 D4 반투명 거울을 돌리지 않으면 어느 결정이 꺼지나요? 두 번 돌리면 어떻게 되나요?',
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
      { taps: 'C3 반투명 거울, E3 거울, D4 반투명 거울, E4 거울을 한 번씩 돌립니다.', path: 'A3에서 오른쪽으로 간 빛이 B3를 지나 C3 반투명 거울에서 둘이 됩니다. 아래로 꺾인 갈래는 C4를 지나 C5 결정에 닿습니다. 곧게 간 갈래는 D3를 지나 E3 거울에서 아래로, E4 거울에서 왼쪽으로 꺾여 D4 반투명 거울에서 또 둘이 됩니다. 위로 꺾인 갈래는 D3, D2를 지나 D1 결정에 닿고, 곧게 간 갈래는 C4, B4, A4를 지나 판 밖으로 나갑니다.' },
      { taps: 'C3 반투명 거울, E3 거울, E4 거울, B5 반투명 거울을 한 번씩 돌립니다. D4와 B3 거울은 그대로 둡니다.', path: 'D1에서 아래로 간 빛이 D2, D3을 지나 D4 거울에서 오른쪽으로, E4 거울에서 위로, E3 거울에서 왼쪽으로 꺾입니다. D3을 지나 C3 반투명 거울에서 둘이 됩니다. 아래로 꺾인 갈래는 C4를 지나 C5 결정에 닿습니다. 곧게 간 갈래는 B3 거울에서 아래로 꺾여 B4를 지나 B5 반투명 거울에서 또 둘이 됩니다. 왼쪽으로 꺾인 갈래는 A5 결정에 닿고, 곧게 내려간 갈래는 판 밖으로 나갑니다.' },
      { taps: 'A3 거울, D3 거울, D4 반투명 거울, C5 거울, D5 반투명 거울을 한 번씩 돌립니다.', path: 'C1에서 아래로 간 빛이 C2, C3, C4를 지나 C5 거울에서 오른쪽으로 꺾여 D5 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 E5 벽에 닿아 끝납니다. 위로 꺾인 갈래는 D4 반투명 거울에서 또 둘이 됩니다. 오른쪽으로 꺾인 갈래는 E4 결정에 닿습니다. 곧게 올라간 갈래는 D3 거울에서 왼쪽으로 꺾여 C3, B3을 지나 A3 거울에서 위로 꺾이고, A2를 지나 A1 결정에 닿습니다.' },
      { taps: 'D1 반투명 거울, C2 반투명 거울, A2 거울, D2 거울, C3 거울, D3 거울을 한 번씩 돌립니다.', path: 'A5에서 위로 간 빛이 A4, A3을 지나 A2 거울에서 오른쪽으로 꺾이고, B2를 지나 C2 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 D2 거울에서 위로 꺾여 D1 반투명 거울에서 또 둘이 됩니다. 오른쪽으로 꺾인 갈래는 E1 결정에 닿고, 곧게 올라간 갈래는 판 밖으로 나갑니다. C2에서 아래로 꺾인 갈래는 C3 거울에서 오른쪽으로, D3 거울에서 위로 꺾이고, D2 거울에서 오른쪽으로 꺾여 E2 결정에 닿습니다. D2 거울은 두 갈래가 함께 씁니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. C2 쪽에서 오른쪽으로 오던 빛은 위로 꺾여 D1로 가고, D3 쪽에서 위로 올라오던 빛은 오른쪽으로 꺾여 E2 결정에 닿습니다. D2 거울만 돌리지 않으면 두 갈래가 모두 다른 쪽으로 꺾여서 E1과 E2 결정이 모두 꺼집니다.',
      '2. A5 결정에서 거꾸로 가면 B5 반투명 거울, B3 거울, C3 반투명 거울을 차례로 만납니다. 광원 D1에서 C3까지는 D4, E4, E3 거울을 차례로 지납니다.',
      '3. 곧게 간 갈래는 E5 벽에 닿아 끝나고, 위로 꺾인 갈래는 D4 반투명 거울로 갑니다. D4에서 오른쪽 갈래는 E4 결정을 밝히고, 곧게 올라간 갈래는 D3 거울과 A3 거울을 거쳐 A1 결정을 밝힙니다.',
      '4. 조각 4개(C3, E3, D4, E4)를 한 번씩 돌렸습니다. D4를 돌리지 않으면 위로 꺾이는 갈래가 없어져 D1 결정이 꺼지고 C5만 켜집니다. D4를 두 번 돌리면 처음 모양으로 돌아와서 돌리지 않은 것과 같고, 탭만 둘 늘어납니다.',
    ],
  },

  en: {
    pageTitle: 'Many-Piece Beam Splitter Challenge: a printable worksheet on long, branching light',
    navLabel: 'Printable worksheet: Many-Piece Beam Splitter Challenge',
    desc: 'A free printable worksheet where students trace long, bending, branching light to the end on four chapter 2 boards of PRISM, a light puzzle by A Driven, each needing four to six turns. One board has a wall and one has a mirror that two branches share. Black and white, with an answer key.',
    level: 'Ages 10 to 12 (extension)',
    meta: 'Ages 10 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four chapter 2 boards that need four to six turns each. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students work out which pieces to turn so a long, branching beam reaches every crystal. On the back, they think about a mirror that two branches share, tracing back from a crystal, a branch next to a wall, and comparing the turns made with the par.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, blue ○).',
      'Beam splitters are an extension topic beyond the standard curriculum. The reflection behind them is taught in upper elementary science. It is easier after the “Send Every Split Beam Home” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: beam splitters',

    kicker: 'PRISM worksheet · Beam splitter challenge',
    title: 'Many-Piece Beam Splitter Challenge',
    subtitle: 'Follow long, bending, branching light to the end',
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
      { name: 'The long way round', goal: 'Light both crystals with the one blue beam (○).', taps: 'Turn four pieces once each.', hint: 'The light leaves the middle of the left side going right. One crystal is on the bottom row and one is on the top row. Two of the pieces you turn are beam splitters.' },
      { name: 'A full loop before the split', goal: 'Light both crystals on the bottom row with the one blue beam (○).', taps: 'Turn four pieces once each. Two mirrors stay as they are.', hint: 'The light comes down from the top. Both crystals are on the bottom row. Count how many mirrors the light passes before it reaches a beam splitter.' },
      { name: 'Splitting beside a wall', goal: 'Light both crystals with the one blue beam (○).', taps: 'Turn five pieces once each.', hint: 'The light comes down from the top. The crystals are in the top left corner and in the right-hand column just above the wall, and the bottom right corner is a wall. Two beam splitters make the branches.' },
      { name: 'The mirror two paths meet at', goal: 'Light both crystals in the top right with the one red beam (△).', taps: 'Turn six pieces once each.', hint: 'The light goes up from the bottom left. You turn two beam splitters and four mirrors. Look for a place where two branches use the same mirror.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 31, 36, 41 and 43 of the PRISM app. Beam splitters also show up often in the daily puzzle in the browser.',

    page2H: 'Ways of thinking about boards with many pieces',
    concepts: [
      {
        h: 'One mirror, two branches',
        body: 'Two branches that split apart can meet the same mirror later, from different directions. Turning that mirror once bends both branches the other way, so one piece decides two paths at the same time.',
        q: 'On the solved board 4, light reaches the mirror in D2 twice. Which way does the light travelling right bend, and which way does the light travelling up bend?',
        q2: 'What happens to the crystals at E1 and E2 if only the mirror in D2 is left unturned?',
        lines: 4,
      },
      {
        h: 'Trace back from the crystal',
        body: 'When a path is long, it can be easier to climb back from a crystal than to start at the source. If you know which way the light was moving just before it reached the crystal, you can step back one cell at a time.',
        q: 'On the solved board 2, trace back from the crystal at A5. Which three pieces do you meet first, starting with the one nearest the crystal?',
        q2: 'Between the source in D1 and the beam splitter in C3, where are the three mirrors that beam passes?',
        lines: 4,
      },
      {
        h: 'Picking the branch next to a wall',
        body: 'Light that hits a wall disappears, and a wall never lights up like a crystal. Even if one branch heads for a wall, the beam splitter makes another branch, and that one can go look for a crystal.',
        q: 'On the solved board 3, where does each of the two beams from the beam splitter in D5 go?',
        q2: 'The beam that went up splits again at the beam splitter in D4. Which crystal does each of its two beams light?',
        lines: 5,
      },
      {
        h: 'Turns made and the par',
        body: 'A mirror or a beam splitter has only two shapes, so turning it twice brings it back to where it started. Turning each piece that needs changing exactly once is the fewest turns possible, and that number is the par.',
        q: 'The par of board 1 is 4. On the solved board, how many pieces were turned, and how many times was each one turned?',
        q2: 'On board 1, which crystal goes dark if the beam splitter in D4 is not turned? What happens if it is turned twice?',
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
      { taps: 'Turn the beam splitter in C3, the mirror in E3, the beam splitter in D4 and the mirror in E4 once each.', path: 'The light going right from A3 passes B3 and splits at the beam splitter in C3. The beam that bends down passes C4 and reaches the crystal at C5. The beam that goes straight passes D3, bends down at the mirror in E3 and bends left at the mirror in E4, then splits again at the beam splitter in D4. The beam that bends up passes D3 and D2 and reaches the crystal at D1. The beam that goes straight left passes C4, B4 and A4 and leaves the board.' },
      { taps: 'Turn the beam splitter in C3, the mirrors in E3 and E4 and the beam splitter in B5 once each. Leave the mirrors in D4 and B3 alone.', path: 'The light going down from D1 passes D2 and D3, bends right at the mirror in D4, up at the mirror in E4 and left at the mirror in E3. It passes D3 and splits at the beam splitter in C3. The beam that bends down passes C4 and reaches the crystal at C5. The beam that goes straight bends down at the mirror in B3, passes B4 and splits again at the beam splitter in B5. The beam that bends left reaches the crystal at A5. The beam that goes straight down leaves the board.' },
      { taps: 'Turn the mirrors in A3, D3 and C5 and the beam splitters in D4 and D5 once each.', path: 'The light going down from C1 passes C2, C3 and C4, bends right at the mirror in C5 and splits at the beam splitter in D5. The beam that goes straight hits the wall in E5 and ends. The beam that bends up splits again at the beam splitter in D4. The beam that bends right reaches the crystal at E4. The beam that goes straight up bends left at the mirror in D3, passes C3 and B3, bends up at the mirror in A3, passes A2 and reaches the crystal at A1.' },
      { taps: 'Turn the beam splitters in D1 and C2 and the mirrors in A2, D2, C3 and D3 once each.', path: 'The light going up from A5 passes A4 and A3, bends right at the mirror in A2, passes B2 and splits at the beam splitter in C2. The beam that goes straight bends up at the mirror in D2 and splits again at the beam splitter in D1. The beam that bends right reaches the crystal at E1, and the beam that goes straight up leaves the board. The beam that bends down at C2 bends right at the mirror in C3, up at the mirror in D3, and right at the mirror in D2 to reach the crystal at E2. The mirror in D2 is shared by both branches.' },
    ],
    conceptAnswers: undefined,
    conceptAnswersH: 'Back page answers',
  },

  es: {
    pageTitle: 'Reto de espejos semitransparentes: ficha imprimible de luz que se ramifica',
    navLabel: 'Ficha imprimible: Reto de espejos semitransparentes',
    desc: 'Ficha imprimible gratuita para seguir a lápiz hasta el final una luz que gira y se divide muchas veces, en cuatro tableros del capítulo 2 de PRISM, el juego de puzles de luz de A Driven, con cuatro a seis piezas que girar. Hay un tablero con pared y otro con un espejo que comparten dos ramas. Para imprimir en blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria (ampliación)',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + solucionario de 1 página · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros del capítulo 2 en los que hay que girar de cuatro a seis piezas. Tiene una hoja A4 (2 caras) y un solucionario de una página para el profesorado. En el anverso buscas qué piezas girar para que una luz larga y ramificada llegue a todos los cristales. En el reverso piensas en dos ramas que comparten un espejo, en seguir la luz hacia atrás desde un cristal, en la luz que se divide junto a una pared y en comparar los giros con el par.',
      'Se puede resolver en blanco y negro: cada color de luz también lleva una forma (rojo △, azul ○).',
      'Los espejos semitransparentes son un tema de ampliación que no aparece como tal en el currículo. La reflexión de la luz en la que se basan se relaciona con «la luz y sus propiedades» del 3.er ciclo de primaria (Conocimiento del Medio Natural, Social y Cultural) y con Física y Química de ESO. Es más fácil si antes has hecho la ficha «Todos los haces a su cristal».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Solucionario en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Concepto: espejos semitransparentes (divisores de haz)',

    kicker: 'Ficha PRISM · Reto de espejos semitransparentes',
    title: 'Reto de espejos semitransparentes',
    subtitle: 'Sigue hasta el final una luz que gira y se divide',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz sale de la fuente (el cuadrado) en la dirección de su flechita. Sigue recta hasta que choca con algo.',
      'La luz que llega a un espejo semitransparente (la pieza de dos líneas) se convierte en dos haces: uno sigue recto y el otro gira 90° como en un espejo. Los dos tienen el mismo color. El cuadrado rayado es una pared: la luz que llega a ella se acaba ahí.',
      'Cada toque gira un espejo o un espejo semitransparente 90°, y su forma cambia de «/» a «\\» o al revés. Cristales, fuentes y paredes no se mueven. El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado dentro.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fuente de luz', mirror: 'Espejo', splitter: 'Espejo semitransparente', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar y dibuja a lápiz el camino de la luz desde la fuente hasta los cristales. Cuando la luz se divida, dibuja los dos haces.',
    boards: [
      { name: 'El camino que da la vuelta', goal: 'Enciende los dos cristales con un solo haz azul (○).', taps: 'Gira cuatro piezas una vez cada una.', hint: 'La luz sale del centro del lado izquierdo hacia la derecha. Hay un cristal en la fila de abajo y otro en la de arriba. Dos de las piezas que giras son espejos semitransparentes.' },
      { name: 'Una vuelta entera antes de dividirse', goal: 'Enciende los dos cristales de abajo con un solo haz azul (○).', taps: 'Gira cuatro piezas una vez cada una. Hay dos espejos que no se giran.', hint: 'La luz baja desde arriba. Los dos cristales están en la fila de abajo. Fíjate en cuántos espejos pasa la luz antes de llegar a un espejo semitransparente.' },
      { name: 'Dividirse junto a una pared', goal: 'Enciende los dos cristales con un solo haz azul (○).', taps: 'Gira cinco piezas una vez cada una.', hint: 'La luz baja desde arriba. Los cristales están en la esquina superior izquierda y en la columna derecha, justo encima de la pared; la esquina inferior derecha es una pared. Dos espejos semitransparentes crean las ramas.' },
      { name: 'El espejo donde se cruzan dos caminos', goal: 'Enciende los dos cristales de arriba a la derecha con un solo haz rojo (△).', taps: 'Gira seis piezas una vez cada una.', hint: 'La luz sube desde abajo a la izquierda. Giras dos espejos semitransparentes y cuatro espejos. Busca un sitio donde dos ramas usen el mismo espejo.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 31, 36, 41 y 43 de la app PRISM. Los espejos semitransparentes también salen a menudo en el puzle del día del navegador.',

    page2H: 'Cómo pensar los tableros con muchas piezas',
    concepts: [
      {
        h: 'Un espejo para dos ramas',
        body: 'Dos ramas que se separaron pueden encontrarse después con el mismo espejo, desde direcciones distintas. Si giras ese espejo una vez, las dos ramas giran hacia el otro lado: una sola pieza decide dos caminos a la vez.',
        q: 'En el tablero 4 resuelto, la luz llega dos veces al espejo D2. ¿Hacia dónde gira la luz que iba a la derecha y hacia dónde la que iba hacia arriba?',
        q2: 'Si solo dejas sin girar el espejo D2, ¿qué pasa con los cristales E1 y E2?',
        lines: 4,
      },
      {
        h: 'Seguir la luz hacia atrás desde el cristal',
        body: 'Cuando el camino es largo, a veces es más fácil remontarlo desde el cristal que salir de la fuente. Si sabes hacia dónde iba la luz justo antes de llegar al cristal, puedes retroceder casilla a casilla.',
        q: 'En el tablero 2 resuelto, sigue la luz hacia atrás desde el cristal A5. ¿Cuáles son las tres primeras piezas que encuentras? (Empieza por la más cercana al cristal.)',
        q2: '¿Dónde están los tres espejos por los que pasa esa luz entre la fuente D1 y el espejo semitransparente C3?',
        lines: 4,
      },
      {
        h: 'Elegir la rama junto a la pared',
        body: 'La luz que choca con una pared desaparece, y la pared no se enciende como un cristal. Aunque una rama vaya hacia la pared, el espejo semitransparente da otra rama más, y con ella puedes buscar el cristal.',
        q: 'En el tablero 3 resuelto, ¿adónde va cada uno de los dos haces del espejo semitransparente D5?',
        q2: 'El haz que sube se vuelve a dividir en el espejo semitransparente D4. ¿Qué cristal enciende cada uno de sus dos haces?',
        lines: 5,
      },
      {
        h: 'Los giros y el par',
        body: 'Un espejo o un espejo semitransparente solo tiene dos formas, así que si lo giras dos veces vuelve a como estaba. Por eso girar una sola vez cada pieza que hay que cambiar es girar lo mínimo, y ese número es el par.',
        q: 'El par del tablero 1 es 4. En el tablero resuelto, ¿cuántas piezas se giraron y cuántas veces cada una?',
        q2: 'En el tablero 1, si no giras el espejo semitransparente D4, ¿qué cristal se apaga? ¿Y si lo giras dos veces?',
        lines: 4,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz del día, nuevo cada día. Los espejos semitransparentes salen a menudo.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Los espejos semitransparentes son un tema de ampliación. La reflexión en la que se basan se relaciona con «la luz y sus propiedades» de primaria.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: { r: 'rojo', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gira una vez cada una: el espejo semitransparente C3, el espejo E3, el espejo semitransparente D4 y el espejo E4.', path: 'La luz va a la derecha desde A3, pasa por B3 y se divide en el espejo semitransparente C3. El haz que baja pasa por C4 y llega al cristal C5. El que sigue recto pasa por D3, baja en el espejo E3, gira a la izquierda en el espejo E4 y se vuelve a dividir en el espejo semitransparente D4. El haz que sube pasa por D3 y D2 y llega al cristal D1; el que sigue recto pasa por C4, B4 y A4 y sale del tablero.' },
      { taps: 'Gira una vez cada una: el espejo semitransparente C3, el espejo E3, el espejo E4 y el espejo semitransparente B5. Deja los espejos D4 y B3 como están.', path: 'La luz baja desde D1, pasa por D2 y D3 y gira a la derecha en el espejo D4, hacia arriba en el espejo E4 y a la izquierda en el espejo E3. Pasa por D3 y se divide en el espejo semitransparente C3. El haz que baja pasa por C4 y llega al cristal C5. El que sigue recto baja en el espejo B3, pasa por B4 y se vuelve a dividir en el espejo semitransparente B5. El haz que gira a la izquierda llega al cristal A5; el que sigue bajando sale del tablero.' },
      { taps: 'Gira una vez cada una: el espejo A3, el espejo D3, el espejo semitransparente D4, el espejo C5 y el espejo semitransparente D5.', path: 'La luz baja desde C1, pasa por C2, C3 y C4, gira a la derecha en el espejo C5 y se divide en el espejo semitransparente D5. El haz que sigue recto choca con la pared E5 y se acaba. El que sube se vuelve a dividir en el espejo semitransparente D4. El haz que gira a la derecha llega al cristal E4. El que sigue subiendo gira a la izquierda en el espejo D3, pasa por C3 y B3, sube en el espejo A3, pasa por A2 y llega al cristal A1.' },
      { taps: 'Gira una vez cada una: el espejo semitransparente D1, el espejo semitransparente C2, el espejo A2, el espejo D2, el espejo C3 y el espejo D3.', path: 'La luz sube desde A5, pasa por A4 y A3, gira a la derecha en el espejo A2, pasa por B2 y se divide en el espejo semitransparente C2. El haz que sigue recto sube en el espejo D2 y se vuelve a dividir en el espejo semitransparente D1. El que gira a la derecha llega al cristal E1; el que sigue subiendo sale del tablero. El haz que baja en C2 gira a la derecha en el espejo C3, sube en el espejo D3 y gira a la derecha en el espejo D2 hasta el cristal E2. Las dos ramas comparten el espejo D2.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. La luz que viene de C2 hacia la derecha gira hacia arriba y va a D1; la que sube desde D3 gira a la derecha y llega al cristal E2. Si solo dejas D2 sin girar, las dos ramas giran hacia el otro lado y los cristales E1 y E2 se apagan los dos.',
      '2. Hacia atrás desde el cristal A5 encuentras, por orden, el espejo semitransparente B5, el espejo B3 y el espejo semitransparente C3. Entre la fuente D1 y C3, la luz pasa por orden por los espejos D4, E4 y E3.',
      '3. El haz que sigue recto choca con la pared E5 y se acaba; el que sube va al espejo semitransparente D4. Allí, el haz que gira a la derecha enciende el cristal E4, y el que sigue subiendo enciende el cristal A1 pasando por los espejos D3 y A3.',
      '4. Se giraron 4 piezas (C3, E3, D4 y E4), una vez cada una. Si no giras D4, no hay rama que suba, así que el cristal D1 se apaga y solo se enciende C5. Girar D4 dos veces lo deja como al principio, igual que no girarlo, y solo suma dos toques.',
    ],
  },

  fr: {
    pageTitle: 'Défi des miroirs semi-réfléchissants : fiche à imprimer sur la lumière qui se ramifie',
    navLabel: 'Fiche à imprimer : Défi des miroirs semi-réfléchissants',
    desc: 'Fiche gratuite à imprimer pour suivre au crayon jusqu’au bout une lumière qui tourne et se divise souvent, sur quatre plateaux du chapitre 2 de PRISM, le jeu de puzzles de lumière d’A Driven, avec quatre à six pièces à tourner. Un plateau a un mur, un autre un miroir partagé par deux branches. Pour impression en noir et blanc, avec corrigé.',
    level: 'CM2 et 6e (approfondissement)',
    meta: 'CM2 et 6e · 2 pages A4 + corrigé d’une page · Matériel : un crayon',
    intro: [
      'Une fiche faite de quatre plateaux du chapitre 2 où il faut tourner de quatre à six pièces. Elle comprend une feuille A4 (recto verso) et un corrigé d’une page pour l’enseignant. Au recto, vous cherchez quelles pièces tourner pour qu’une longue lumière ramifiée atteigne tous les cristaux. Au verso, vous réfléchissez à deux branches qui partagent un miroir, au trajet suivi à rebours depuis un cristal, à la lumière qui se divise près d’un mur et à la comparaison entre vos rotations et le par.',
      'Elle se résout en noir et blanc : chaque couleur de lumière porte aussi une forme (rouge △, bleu ○).',
      'Les miroirs semi-réfléchissants sont un approfondissement hors programme. Ils reposent sur la réflexion de la lumière, dont la loi est étudiée en seconde (« Ondes et signaux ») ; au cycle 3 (« Sciences et technologie ») et au cycle 4 (physique-chimie), c’est la propagation rectiligne de la lumière qui en est la base. C’est plus facile après la fiche « Chaque faisceau à son cristal ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé expliqué →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : les miroirs semi-réfléchissants (lames séparatrices)',

    kicker: 'Fiche PRISM · Défi des miroirs semi-réfléchissants',
    title: 'Défi des miroirs semi-réfléchissants',
    subtitle: 'Suivre jusqu’au bout une lumière qui tourne et se divise',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière sort de la source (le carré) dans le sens de sa petite flèche. Elle va tout droit jusqu’à ce qu’elle rencontre quelque chose.',
      'La lumière qui atteint un miroir semi-réfléchissant (la pièce à deux traits) devient deux faisceaux : l’un continue tout droit, l’autre tourne de 90° comme sur un miroir. Les deux ont la même couleur. Le carré hachuré est un mur : la lumière qui l’atteint s’arrête là.',
      'Chaque appui tourne un miroir ou un miroir semi-réfléchissant de 90° : sa forme passe de « / » à « \\ » ou l’inverse. Les cristaux, les sources et les murs ne bougent pas. Le plateau est résolu quand chaque cristal (hexagone) reçoit la lumière de la couleur dessinée à l’intérieur.',
    ],
    legendH: 'Symboles',
    legend: { source: 'Source lumineuse', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner, puis tracez au crayon le chemin de la lumière de la source jusqu’aux cristaux. Quand la lumière se divise, tracez les deux faisceaux.',
    boards: [
      { name: 'Le chemin qui fait le tour', goal: 'Allumez les deux cristaux avec un seul faisceau bleu (○).', taps: 'Tournez quatre pièces une fois chacune.', hint: 'La lumière part du milieu du bord gauche vers la droite. Un cristal est sur la rangée du bas, l’autre sur celle du haut. Deux des pièces à tourner sont des miroirs semi-réfléchissants.' },
      { name: 'Un tour complet avant de se diviser', goal: 'Allumez les deux cristaux du bas avec un seul faisceau bleu (○).', taps: 'Tournez quatre pièces une fois chacune. Deux miroirs restent tels quels.', hint: 'La lumière descend du haut. Les deux cristaux sont sur la rangée du bas. Repérez combien de miroirs la lumière passe avant d’atteindre un miroir semi-réfléchissant.' },
      { name: 'Se diviser près d’un mur', goal: 'Allumez les deux cristaux avec un seul faisceau bleu (○).', taps: 'Tournez cinq pièces une fois chacune.', hint: 'La lumière descend du haut. Les cristaux sont dans le coin en haut à gauche et dans la colonne de droite, juste au-dessus du mur ; le coin en bas à droite est un mur. Deux miroirs semi-réfléchissants créent les branches.' },
      { name: 'Le miroir où deux chemins se croisent', goal: 'Allumez les deux cristaux en haut à droite avec un seul faisceau rouge (△).', taps: 'Tournez six pièces une fois chacune.', hint: 'La lumière monte depuis le bas à gauche. Vous tournez deux miroirs semi-réfléchissants et quatre miroirs. Cherchez un endroit où deux branches utilisent le même miroir.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 31, 36, 41 et 43 de l’app PRISM. Les miroirs semi-réfléchissants reviennent souvent dans le puzzle du jour, dans le navigateur.',

    page2H: 'Comment raisonner sur les plateaux à nombreuses pièces',
    concepts: [
      {
        h: 'Un miroir pour deux branches',
        body: 'Deux branches séparées peuvent ensuite rencontrer le même miroir, venant de directions différentes. Tourner ce miroir une fois dévie les deux branches de l’autre côté : une seule pièce décide de deux chemins à la fois.',
        q: 'Sur le plateau 4 résolu, la lumière atteint deux fois le miroir D2. Où tourne la lumière qui allait vers la droite, et celle qui montait ?',
        q2: 'Si seul le miroir D2 n’est pas tourné, que deviennent les cristaux E1 et E2 ?',
        lines: 4,
      },
      {
        h: 'Remonter depuis le cristal',
        body: 'Quand le chemin est long, il est parfois plus simple de remonter depuis le cristal que de partir de la source. Si vous savez dans quel sens allait la lumière juste avant le cristal, vous pouvez reculer case par case.',
        q: 'Sur le plateau 2 résolu, remontez depuis le cristal A5. Quelles sont les trois premières pièces rencontrées ? (Commencez par la plus proche du cristal.)',
        q2: 'Où sont les trois miroirs par lesquels passe cette lumière entre la source D1 et le miroir semi-réfléchissant C3 ?',
        lines: 4,
      },
      {
        h: 'Choisir la branche près du mur',
        body: 'La lumière qui touche un mur disparaît, et un mur ne s’allume pas comme un cristal. Même si une branche part vers le mur, le miroir semi-réfléchissant en crée une autre, qui peut aller chercher le cristal.',
        q: 'Sur le plateau 3 résolu, où va chacun des deux faisceaux du miroir semi-réfléchissant D5 ?',
        q2: 'Le faisceau qui monte se divise à nouveau sur le miroir semi-réfléchissant D4. Quel cristal chacun de ses deux faisceaux allume-t-il ?',
        lines: 5,
      },
      {
        h: 'Les rotations et le par',
        body: 'Un miroir ou un miroir semi-réfléchissant n’a que deux formes : tourné deux fois, il revient à son état de départ. Tourner une seule fois chaque pièce à changer, c’est donc tourner le moins possible, et ce nombre est le par.',
        q: 'Le par du plateau 1 est 4. Sur le plateau résolu, combien de pièces ont été tournées, et combien de fois chacune ?',
        q2: 'Sur le plateau 1, quel cristal s’éteint si l’on ne tourne pas le miroir semi-réfléchissant D4 ? Et si on le tourne deux fois ?',
        lines: 4,
      },
    ],
    qrH: 'Essayer sans l’app',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au puzzle de lumière du jour, nouveau chaque jour. Les miroirs semi-réfléchissants y reviennent souvent.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Les miroirs semi-réfléchissants sont un approfondissement hors programme. La loi de la réflexion, sur laquelle ils reposent, est vue en seconde.',
    license: 'CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé expliqué',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { r: 'rouge', g: 'vert', b: 'bleu', tap: 'nombre d’appuis' },
    answers: [
      { taps: 'Tournez une fois chacun : le miroir semi-réfléchissant C3, le miroir E3, le miroir semi-réfléchissant D4 et le miroir E4.', path: 'La lumière part à droite de A3, passe par B3 et se divise sur le miroir semi-réfléchissant C3. Le faisceau qui descend passe par C4 et atteint le cristal C5. Celui qui continue tout droit passe par D3, descend sur le miroir E3, tourne à gauche sur le miroir E4 et se divise à nouveau sur le miroir semi-réfléchissant D4. Le faisceau qui monte passe par D3 et D2 et atteint le cristal D1 ; celui qui continue tout droit passe par C4, B4 et A4 et sort du plateau.' },
      { taps: 'Tournez une fois chacun : le miroir semi-réfléchissant C3, le miroir E3, le miroir E4 et le miroir semi-réfléchissant B5. Laissez les miroirs D4 et B3 tels quels.', path: 'La lumière descend de D1, passe par D2 et D3, tourne à droite sur le miroir D4, vers le haut sur le miroir E4 et à gauche sur le miroir E3. Elle passe par D3 et se divise sur le miroir semi-réfléchissant C3. Le faisceau qui descend passe par C4 et atteint le cristal C5. Celui qui continue tout droit descend sur le miroir B3, passe par B4 et se divise à nouveau sur le miroir semi-réfléchissant B5. Le faisceau qui tourne à gauche atteint le cristal A5 ; celui qui continue à descendre sort du plateau.' },
      { taps: 'Tournez une fois chacun : le miroir A3, le miroir D3, le miroir semi-réfléchissant D4, le miroir C5 et le miroir semi-réfléchissant D5.', path: 'La lumière descend de C1, passe par C2, C3 et C4, tourne à droite sur le miroir C5 et se divise sur le miroir semi-réfléchissant D5. Le faisceau qui continue tout droit touche le mur E5 et s’arrête. Celui qui monte se divise à nouveau sur le miroir semi-réfléchissant D4. Le faisceau qui tourne à droite atteint le cristal E4. Celui qui continue à monter tourne à gauche sur le miroir D3, passe par C3 et B3, monte sur le miroir A3, passe par A2 et atteint le cristal A1.' },
      { taps: 'Tournez une fois chacun : le miroir semi-réfléchissant D1, le miroir semi-réfléchissant C2, le miroir A2, le miroir D2, le miroir C3 et le miroir D3.', path: 'La lumière monte de A5, passe par A4 et A3, tourne à droite sur le miroir A2, passe par B2 et se divise sur le miroir semi-réfléchissant C2. Le faisceau qui continue tout droit monte sur le miroir D2 et se divise à nouveau sur le miroir semi-réfléchissant D1. Celui qui tourne à droite atteint le cristal E1 ; celui qui continue à monter sort du plateau. Le faisceau qui descend en C2 tourne à droite sur le miroir C3, monte sur le miroir D3 et tourne à droite sur le miroir D2 jusqu’au cristal E2. Les deux branches partagent le miroir D2.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. La lumière qui vient de C2 vers la droite tourne vers le haut et va en D1 ; celle qui monte depuis D3 tourne à droite et atteint le cristal E2. Si seul D2 n’est pas tourné, les deux branches partent de l’autre côté, et les cristaux E1 et E2 s’éteignent tous les deux.',
      '2. En remontant depuis le cristal A5, on rencontre dans l’ordre le miroir semi-réfléchissant B5, le miroir B3 et le miroir semi-réfléchissant C3. Entre la source D1 et C3, la lumière passe dans l’ordre par les miroirs D4, E4 et E3.',
      '3. Le faisceau qui continue tout droit touche le mur E5 et s’arrête ; celui qui monte va au miroir semi-réfléchissant D4. Là, le faisceau qui tourne à droite allume le cristal E4, et celui qui continue à monter allume le cristal A1 en passant par les miroirs D3 et A3.',
      '4. 4 pièces (C3, E3, D4 et E4) ont été tournées une fois chacune. Si D4 n’est pas tourné, aucune branche ne monte : le cristal D1 s’éteint et seul C5 s’allume. Tourner D4 deux fois le ramène à sa forme de départ, comme s’il n’était pas tourné, et ajoute seulement deux appuis.',
    ],
  },
};

TEXT.en.conceptAnswers = [
  '1. The light travelling right (coming from the C2 side) bends up toward D1, and the light travelling up (coming from the D3 side) bends right and reaches the crystal at E2. If only D2 is left unturned, both branches bend the other way, so the crystals at E1 and E2 both go dark.',
  '2. Tracing back from the crystal at A5, you meet the beam splitter in B5, the mirror in B3 and the beam splitter in C3, in that order. Between D1 and C3 the beam passes the mirrors in D4, E4 and E3, in that order.',
  '3. The beam that goes straight hits the wall in E5 and ends, and the beam that bends up goes to the beam splitter in D4. There, the beam that bends right lights the crystal at E4, and the beam that goes straight up lights the crystal at A1 by way of the mirrors in D3 and A3.',
  '4. Four pieces (C3, E3, D4 and E4) were turned once each. If D4 is not turned, nothing bends up there, so the crystal at D1 goes dark and only C5 is lit. Turning D4 twice brings it back to its first shape, the same as not turning it, and only adds two taps.',
];

export default {
  slug: 'beam-splitter-challenge',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-01',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [31, 'A', 3],
    mirror: [31, 'E', 3],
    splitter: [31, 'C', 3],
    crystal: [31, 'C', 5],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'beam-splitter',
  text: TEXT,
};
