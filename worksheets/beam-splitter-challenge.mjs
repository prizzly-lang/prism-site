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
 * 2026-12-03: 일본어·중국어(간체)를 더했다. 내용은 ko와 같다. 교육과정은 학습지도요령(小3 「光と音の性質」, 中1 「光と音」)·
 * 의무교육 과정표준(小学科学 「光」, 初中物理 八年级 「光现象」)에 「つながります」「对应」 수준으로만 이었다.
 * 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 「교과 밖 심화」로 두고 바탕이 되는 반사를 스페인 LOMLOE
 * (초등 3주기 Conocimiento del Medio의 「빛과 그 성질」, ESO Física y Química)와 프랑스(반사 법칙은 seconde,
 * cycle 3·4는 빛의 직진)로 이었다. 삽화는 없다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 「교과 밖 심화」로 두고 바탕이 되는
 * 반사를 Kurikulum Merdeka(IPA SD fase C, SMP fase D), 독일 Lehrplan(Sachunterricht, Sek. I Physik의 Optik, 주마다 다름),
 * 브라질 BNCC(Ciências, Ensino Fundamental)에 「berkaitan / in Bezug / se relaciona」 수준으로만 이었다(BNCC 코드는 쓰지 않음).
 * 앞 학습지 이름은 「Semua Berkas ke Kristalnya」「Jeder Strahl zu seinem Kristall」「Cada feixe ao seu cristal」로 옮겼다.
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

  ja: {
    pageTitle: 'ハーフミラーの多い盤面に挑戦：長く分かれていく光の学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：ハーフミラーの多い盤面に挑戦',
    desc: '回すピースが4つから6つある第2章の4つの盤面で、長く曲がって分かれていく光を最後まで鉛筆でたどる無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使い、壁のある盤面や、1枚の鏡を2本の枝が使う盤面も出てきます。白黒印刷対応、解答つき。',
    level: '小学5・6年（発展）',
    meta: '小学5・6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      '回すピースが4つから6つに増えた第2章の4つの盤面でつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、どのピースまで回せば長くつながる光がすべての結晶に届くかを考えます。裏では、1枚の鏡を使う2本の枝、結晶から逆にたどる方法、壁のそばで分かれる光、回した回数とparのくらべ方について考えます。',
      '白黒で印刷しても解けます。光の色は図形でも区別できます（赤△、青○）。',
      'ハーフミラーは学習指導要領に直接は出てこない発展的な内容です。もとになる光の反射は、小学校3年「光と音の性質」や中学校1年「光と音」につながります。「分かれた光をぜんぶ届ける」を先に解いておくと取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：ハーフミラー（ビームスプリッター）',

    kicker: 'PRISM学習プリント · ハーフミラー挑戦',
    title: 'ハーフミラーの多い盤面に挑戦',
    subtitle: '長く曲がって分かれる光を最後までたどる',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から小さな矢印の向きに光が出ます。光は何かに当たるまでまっすぐ進みます。',
      'ハーフミラー（線が2本のピース）に当たった光は2本になります。1本は来た向きにまっすぐ進み、もう1本は鏡と同じように90度曲がります。2本の光の色は同じです。斜線の入った四角は壁です。壁に当たった光はそこで終わります。',
      '鏡とハーフミラーは1回回すと90度回って、「/」の形と「\\」の形が入れかわります。結晶、光源、壁は動きません。すべての結晶（六角形）に、中にかかれた色の光が当たればクリアです。',
    ],
    legendH: '記号',
    legend: { source: '光源', mirror: '鏡', splitter: 'ハーフミラー', crystal: '結晶', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み、光源から結晶までの光の道を鉛筆でかきましょう。分かれた光は2本ともかきます。',
    boards: [
      { name: 'ぐるりと回って上る道', goal: '青い光（○）1本で、2つの結晶を灯しましょう。', taps: 'ピース4つを1回ずつ回せば解けます。', hint: '光は左のまん中から右へ出ます。結晶はいちばん下の列といちばん上の列に1つずつあります。回すピースのうち2つはハーフミラーです。' },
      { name: 'ひと回りしてから分かれる道', goal: '青い光（○）1本で、下の2つの結晶を灯しましょう。', taps: 'ピース4つを1回ずつ回します。回さない鏡が2枚あります。', hint: '光は上から下へ進みます。結晶はどちらもいちばん下の列にあります。光がハーフミラーに当たるまでに鏡をいくつ通るか数えてみましょう。' },
      { name: '壁のそばで分かれる道', goal: '青い光（○）1本で、2つの結晶を灯しましょう。', taps: 'ピース5つを1回ずつ回せば解けます。', hint: '光は上から下へ進みます。結晶は左上のすみと右の列（壁のすぐ上）にあり、右下のすみは壁です。2枚のハーフミラーが枝をつくります。' },
      { name: '2つの道が出会う鏡', goal: '赤い光（△）1本で、右上の2つの結晶を灯しましょう。', taps: 'ピース6つを1回ずつ回せば解けます。', hint: '光は左下から上へ進みます。回すピースはハーフミラー2枚と鏡4枚です。2本の枝が同じ鏡を使うところがないか探してみましょう。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの31、36、41、43面です。ハーフミラーはブラウザの「今日のパズル」にもよく出てきます。',

    page2H: 'ピースの多い盤面を解くときの考え方',
    concepts: [
      {
        h: '1枚の鏡を2本の枝が使う',
        body: '分かれた2本の枝が、あとで同じ鏡に別の向きから当たることがあります。その鏡を1回回すと2本とも別の向きに曲がるので、1つのピースが2つの道をいっしょに決めます。',
        q: '解けた4番の盤面で、D2の鏡には光が2回当たります。右へ進む光と上へ進む光は、それぞれどちらへ曲がりますか？',
        q2: 'D2の鏡だけを回さないと、E1とE2の結晶はどうなるでしょう？',
        lines: 4,
      },
      {
        h: '結晶から逆にたどってみる',
        body: '道が長いときは、光源から出発するより結晶からさかのぼるほうが楽なことがあります。光が結晶に当たる直前にどちらへ進んでいたかがわかれば、その前のマスを1マスずつたどれます。',
        q: '解けた2番の盤面で、A5の結晶から逆にたどると、最初に出会う3つのピースは何ですか？（結晶に近いものから）',
        q2: 'その光が光源D1からC3のハーフミラーまで来るあいだに通る3枚の鏡は、どこにありますか？',
        lines: 4,
      },
      {
        h: '壁のそばの枝を選ぶ',
        body: '壁に当たった光はそこで消え、壁は結晶のように灯りもしません。壁のほうへ行く枝があっても、ハーフミラーはもう1本の枝をつくってくれるので、その枝で結晶をさがせばよいのです。',
        q: '解けた3番の盤面で、D5のハーフミラーで分かれた2本は、それぞれどこへ行きますか？',
        q2: '上へ曲がった枝がD4のハーフミラーでまた分かれると、2本はそれぞれどの結晶を灯しますか？',
        lines: 5,
      },
      {
        h: '回した回数とpar',
        body: '鏡とハーフミラーは形が2つしかないので、2回回すともとにもどります。だから、変えるべきピースを1回ずつだけ回すのがいちばん少ない回し方で、その回数がparです。',
        q: '1番の盤面のparは4です。解けた盤面で回したピースはいくつで、それぞれ何回ずつ回しましたか？',
        q2: '1番の盤面で、D4のハーフミラーを回さないと、どの結晶が消えますか？2回回すとどうなりますか？',
        lines: 4,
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
      { taps: 'C3のハーフミラー、E3の鏡、D4のハーフミラー、E4の鏡を1回ずつ回します。', path: 'A3から右へ進んだ光は、B3を通ってC3のハーフミラーで2本になります。下へ曲がった光はC4を通ってC5の結晶に当たります。まっすぐ進んだ光はD3を通り、E3の鏡で下へ、E4の鏡で左へ曲がって、D4のハーフミラーでまた2本になります。上へ曲がった光はD3、D2を通ってD1の結晶に当たり、まっすぐ進んだ光はC4、B4、A4を通って盤面の外へ出ます。' },
      { taps: 'C3のハーフミラー、E3の鏡、E4の鏡、B5のハーフミラーを1回ずつ回します。D4とB3の鏡はそのままです。', path: 'D1から下へ進んだ光は、D2、D3を通り、D4の鏡で右へ、E4の鏡で上へ、E3の鏡で左へ曲がります。D3を通ってC3のハーフミラーで2本になります。下へ曲がった光はC4を通ってC5の結晶に当たります。まっすぐ進んだ光はB3の鏡で下へ曲がり、B4を通ってB5のハーフミラーでまた2本になります。左へ曲がった光はA5の結晶に当たり、まっすぐ下りた光は盤面の外へ出ます。' },
      { taps: 'A3の鏡、D3の鏡、D4のハーフミラー、C5の鏡、D5のハーフミラーを1回ずつ回します。', path: 'C1から下へ進んだ光は、C2、C3、C4を通り、C5の鏡で右へ曲がってD5のハーフミラーで2本になります。まっすぐ進んだ光はE5の壁に当たって終わります。上へ曲がった光はD4のハーフミラーでまた2本になります。右へ曲がった光はE4の結晶に当たります。まっすぐ上った光はD3の鏡で左へ曲がり、C3、B3を通ってA3の鏡で上へ曲がり、A2を通ってA1の結晶に当たります。' },
      { taps: 'D1のハーフミラー、C2のハーフミラー、A2の鏡、D2の鏡、C3の鏡、D3の鏡を1回ずつ回します。', path: 'A5から上へ進んだ光は、A4、A3を通ってA2の鏡で右へ曲がり、B2を通ってC2のハーフミラーで2本になります。まっすぐ進んだ光はD2の鏡で上へ曲がり、D1のハーフミラーでまた2本になります。右へ曲がった光はE1の結晶に当たり、まっすぐ上った光は盤面の外へ出ます。C2で下へ曲がった光は、C3の鏡で右へ、D3の鏡で上へ曲がり、D2の鏡で右へ曲がってE2の結晶に当たります。D2の鏡は2本の枝がいっしょに使います。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. C2のほうから右へ進んできた光は上へ曲がってD1へ行き、D3のほうから上ってきた光は右へ曲がってE2の結晶に当たります。D2の鏡だけを回さないと、2本とも別の向きに曲がるので、E1とE2の結晶はどちらも消えます。',
      '2. A5の結晶から逆にたどると、B5のハーフミラー、B3の鏡、C3のハーフミラーの順に出会います。光源D1からC3までは、D4、E4、E3の鏡の順に通ります。',
      '3. まっすぐ進んだ枝はE5の壁に当たって終わり、上へ曲がった枝はD4のハーフミラーへ行きます。D4で右へ曲がった枝はE4の結晶を灯し、まっすぐ上った枝はD3の鏡とA3の鏡を通ってA1の結晶を灯します。',
      '4. ピース4つ（C3、E3、D4、E4）を1回ずつ回しました。D4を回さないと上へ曲がる枝がなくなり、D1の結晶が消えてC5だけが灯ります。D4を2回回すともとの形にもどるので、回さないのと同じで、回数が2回増えるだけです。',
    ],
  },

  'zh-Hans': {
    pageTitle: '挑战多半透镜盘面：长距离分开的光学习单（可打印）',
    navLabel: '可打印学习单：挑战多半透镜盘面',
    desc: '在要转 4 到 6 个零件的第 2 章 4 个盘面上，用铅笔把一路转弯、不断分开的光追踪到底，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面，其中有带墙的盘面，也有两个分支共用一面镜子的盘面。适合黑白打印，附答案。',
    level: '小学五、六年级（拓展）',
    meta: '小学五、六年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这份学习单用第 2 章中要转的零件增加到 4 到 6 个的 4 个盘面做成，包括一张 A4（正反 2 页）和一页给老师用的答案。正面要找出转动哪些零件，才能让长长相连的光到达所有结晶；反面思考共用一面镜子的两个分支、从结晶倒着追踪、在墙边分开的光，以及转动次数与 par 的比较。',
      '黑白打印也能做。光的颜色还用图形区分（红 △、蓝 ○）。',
      '半透镜不在课程标准之内，属于拓展内容。它所依据的光的反射，对应小学科学“光”和初中物理八年级“光现象”中光的反射的内容。先做过“把分开的光全部送到”再做会更容易。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：半透镜（分束器）',

    kicker: 'PRISM 学习单 · 半透镜挑战',
    title: '挑战多半透镜盘面',
    subtitle: '把一路转弯、不断分开的光追踪到底',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '光从光源（方形盒子）沿小箭头的方向射出。光在碰到东西之前一直沿直线前进。',
      '照到半透镜（画有两条线的零件）上的光会变成两束：一束沿原来的方向直走，一束像遇到镜子一样转 90 度。两束光颜色相同。画有斜线的方格是墙，照到墙上的光就在那里停止。',
      '镜子和半透镜每转一次转 90 度，在“/”和“\\”两种形状之间切换。结晶、光源和墙不能动。所有结晶（六边形）都照到里面所画颜色的光，就过关了。',
    ],
    legendH: '图例',
    legend: { source: '光源', mirror: '镜子', splitter: '半透镜', crystal: '结晶', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件，再用铅笔画出从光源到结晶的光路。光分开后，两束都要画。',
    boards: [
      { name: '绕一圈再上来', goal: '用一束蓝光（○）点亮两个结晶。', taps: '4 个零件各转 1 次即可。', hint: '光从左边中间向右射出。最下面一行和最上面一行各有一个结晶。要转的零件中有两个是半透镜。' },
      { name: '绕一圈后再分开', goal: '用一束蓝光（○）点亮下方的两个结晶。', taps: '4 个零件各转 1 次。有两面镜子不转。', hint: '光从上往下走。两个结晶都在最下面一行。数一数光在照到半透镜之前经过了几面镜子。' },
      { name: '在墙边分开', goal: '用一束蓝光（○）点亮两个结晶。', taps: '5 个零件各转 1 次即可。', hint: '光从上往下走。结晶在左上角和右边一列（墙的正上方），右下角是墙。两片半透镜会造出分支。' },
      { name: '两条路相遇的镜子', goal: '用一束红光（△）点亮右上方的两个结晶。', taps: '6 个零件各转 1 次即可。', hint: '光从左下向上走。要转的是两片半透镜和四面镜子。找找有没有两个分支共用同一面镜子的地方。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 31、36、41、43 关。浏览器里的“每日谜题”也常出现半透镜。',

    page2H: '解零件多的盘面时怎么想',
    concepts: [
      {
        h: '两个分支共用一面镜子',
        body: '分开的两个分支，后来可能从不同方向照到同一面镜子。把这面镜子转 1 次，两个分支都会转向另一边，所以一个零件同时决定两条路。',
        q: '解开的第 4 题中，光两次照到 D2 的镜子。向右走的光和向上走的光分别往哪边转？',
        q2: '如果只有 D2 的镜子不转，E1 和 E2 的结晶会怎样？',
        lines: 4,
      },
      {
        h: '从结晶倒着追踪',
        body: '路很长时，从结晶往回推，有时比从光源出发更容易。只要知道光照到结晶前一刻往哪个方向走，就能一格一格往回找。',
        q: '解开的第 2 题中，从 A5 的结晶倒着追踪，最先遇到的三个零件是什么？（从离结晶近的开始）',
        q2: '这束光从光源 D1 到 C3 的半透镜，途中经过的三面镜子在哪里？',
        lines: 4,
      },
      {
        h: '选择墙边的分支',
        body: '照到墙的光就在那里消失，墙也不会像结晶那样点亮。即使有一个分支射向墙，半透镜还会多造出一个分支，用那个分支去找结晶就行了。',
        q: '解开的第 3 题中，在 D5 的半透镜分开的两束光，分别去了哪里？',
        q2: '向上转的分支在 D4 的半透镜又分开后，两束光分别点亮哪个结晶？',
        lines: 5,
      },
      {
        h: '转动次数与 par',
        body: '镜子和半透镜只有两种形状，转 2 次就回到原样。所以，需要改变的零件各转 1 次，就是转得最少的方法，这个次数就是 par。',
        q: '第 1 题的 par 是 4。解开时转了几个零件？每个零件各转了几次？',
        q2: '第 1 题中，如果不转 D4 的半透镜，哪个结晶会熄灭？转 2 次又会怎样？',
        lines: 4,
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
      { taps: '把 C3 的半透镜、E3 的镜子、D4 的半透镜、E4 的镜子各转 1 次。', path: '从 A3 向右的光经过 B3，在 C3 的半透镜分成两束。向下转的一束经过 C4，照到 C5 的结晶。直走的一束经过 D3，在 E3 的镜子向下、在 E4 的镜子向左转，在 D4 的半透镜又分成两束。向上转的一束经过 D3、D2，照到 D1 的结晶；直走的一束经过 C4、B4、A4 射出盘面。' },
      { taps: '把 C3 的半透镜、E3 的镜子、E4 的镜子、B5 的半透镜各转 1 次。D4 和 B3 的镜子不动。', path: '从 D1 向下的光经过 D2、D3，在 D4 的镜子向右、在 E4 的镜子向上、在 E3 的镜子向左转，再经过 D3，在 C3 的半透镜分成两束。向下转的一束经过 C4，照到 C5 的结晶。直走的一束在 B3 的镜子向下转，经过 B4，在 B5 的半透镜又分成两束。向左转的一束照到 A5 的结晶，直着向下的一束射出盘面。' },
      { taps: '把 A3 的镜子、D3 的镜子、D4 的半透镜、C5 的镜子、D5 的半透镜各转 1 次。', path: '从 C1 向下的光经过 C2、C3、C4，在 C5 的镜子向右转，在 D5 的半透镜分成两束。直走的一束照到 E5 的墙，就此结束。向上转的一束在 D4 的半透镜又分成两束。向右转的一束照到 E4 的结晶。直着向上的一束在 D3 的镜子向左转，经过 C3、B3，在 A3 的镜子向上转，经过 A2，照到 A1 的结晶。' },
      { taps: '把 D1 的半透镜、C2 的半透镜、A2 的镜子、D2 的镜子、C3 的镜子、D3 的镜子各转 1 次。', path: '从 A5 向上的光经过 A4、A3，在 A2 的镜子向右转，经过 B2，在 C2 的半透镜分成两束。直走的一束在 D2 的镜子向上转，在 D1 的半透镜又分成两束。向右转的一束照到 E1 的结晶，直着向上的一束射出盘面。在 C2 向下转的一束在 C3 的镜子向右、在 D3 的镜子向上转，再在 D2 的镜子向右转，照到 E2 的结晶。D2 的镜子由两个分支共用。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 从 C2 那边向右来的光向上转，射向 D1；从 D3 那边向上来的光向右转，照到 E2 的结晶。如果只有 D2 的镜子不转，两个分支都会转向另一边，E1 和 E2 的结晶都会熄灭。',
      '2. 从 A5 的结晶倒着追踪，依次遇到 B5 的半透镜、B3 的镜子、C3 的半透镜。从光源 D1 到 C3，依次经过 D4、E4、E3 的镜子。',
      '3. 直走的分支照到 E5 的墙就结束了，向上转的分支射向 D4 的半透镜。在 D4 向右的分支点亮 E4 的结晶，直着向上的分支经过 D3 和 A3 的镜子，点亮 A1 的结晶。',
      '4. 4 个零件（C3、E3、D4、E4）各转了 1 次。不转 D4，就没有向上转的分支，D1 的结晶熄灭，只有 C5 亮着。D4 转 2 次会回到原来的形状，和不转一样，只是多转了 2 次。',
    ],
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

  id: {
    pageTitle: 'Tantangan Cermin Setengah Tembus: lembar kerja cetak tentang cahaya yang bercabang',
    navLabel: 'Lembar kerja cetak: Tantangan Cermin Setengah Tembus',
    desc: 'Lembar kerja cetak gratis untuk menelusuri dengan pensil sampai akhir cahaya yang berbelok dan terbagi berkali-kali, pada empat papan bab 2 PRISM, permainan teka-teki cahaya dari A Driven, dengan empat sampai enam kepingan yang harus diputar. Satu papan punya dinding, dan satu lagi punya cermin yang dipakai dua cabang. Untuk cetak hitam putih, dengan kunci jawaban.',
    level: 'Kelas 5–6 SD (pengayaan)',
    meta: 'Kelas 5–6 SD · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Lembar kerja dari empat papan bab 2 yang perlu empat sampai enam putaran. Isinya selembar A4 (bolak-balik, 2 halaman) dan kunci jawaban 1 halaman untuk guru. Di halaman depan, kamu mencari kepingan mana yang harus diputar agar cahaya panjang yang bercabang sampai ke semua kristal. Di halaman belakang, kamu memikirkan dua cabang yang memakai satu cermin, menelusuri cahaya mundur dari kristal, cahaya yang terbagi di dekat dinding, dan membandingkan putaranmu dengan par.',
      'Bisa dikerjakan dengan cetakan hitam putih: setiap warna cahaya juga ditandai bentuk (merah △, biru ○).',
      'Cermin setengah tembus adalah topik pengayaan di luar kurikulum. Pemantulan cahaya yang menjadi dasarnya berkaitan dengan materi cahaya pada IPA SD fase C dan IPA SMP fase D (Kurikulum Merdeka). Akan lebih mudah jika kamu sudah mengerjakan lembar kerja “Semua Berkas ke Kristalnya”.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: cermin setengah tembus (pembagi berkas)',

    kicker: 'Lembar kerja PRISM · Tantangan cermin setengah tembus',
    title: 'Tantangan Cermin Setengah Tembus',
    subtitle: 'Ikuti sampai akhir cahaya yang berbelok dan terbagi',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya keluar dari sumber cahaya (kotak persegi) ke arah panah kecilnya. Cahaya terus lurus sampai menabrak sesuatu.',
      'Cahaya yang sampai di cermin setengah tembus (kepingan bergaris dua) menjadi dua berkas: satu terus lurus, satu lagi berbelok 90° seperti pada cermin. Keduanya berwarna sama. Persegi bergaris miring adalah dinding: cahaya yang mengenainya berhenti di situ.',
      'Setiap ketukan memutar cermin atau cermin setengah tembus 90°, sehingga bentuknya berganti antara “/” dan “\\”. Kristal, sumber cahaya, dan dinding tidak bergerak. Papan selesai jika setiap kristal (segi enam) menerima cahaya dengan warna yang tergambar di dalamnya.',
    ],
    legendH: 'Simbol',
    legend: { source: 'Sumber cahaya', mirror: 'Cermin', splitter: 'Cermin setengah tembus', crystal: 'Kristal', r: 'merah', g: 'hijau', b: 'biru' },
    task: 'Lingkari kepingan yang harus diputar, lalu gambar dengan pensil jalan cahaya dari sumber sampai ke kristal. Saat cahaya terbagi, gambar kedua berkasnya.',
    boards: [
      { name: 'Jalan memutar', goal: 'Nyalakan kedua kristal dengan satu berkas biru (○).', taps: 'Putar empat kepingan, masing-masing sekali.', hint: 'Cahaya keluar dari tengah sisi kiri ke kanan. Satu kristal ada di baris bawah dan satu di baris atas. Dua kepingan yang kamu putar adalah cermin setengah tembus.' },
      { name: 'Satu putaran penuh sebelum terbagi', goal: 'Nyalakan kedua kristal di baris bawah dengan satu berkas biru (○).', taps: 'Putar empat kepingan, masing-masing sekali. Dua cermin tetap seperti semula.', hint: 'Cahaya turun dari atas. Kedua kristal ada di baris bawah. Hitung berapa cermin yang dilewati cahaya sebelum sampai di cermin setengah tembus.' },
      { name: 'Terbagi di dekat dinding', goal: 'Nyalakan kedua kristal dengan satu berkas biru (○).', taps: 'Putar lima kepingan, masing-masing sekali.', hint: 'Cahaya turun dari atas. Kristal ada di pojok kiri atas dan di kolom kanan tepat di atas dinding; pojok kanan bawah adalah dinding. Dua cermin setengah tembus membuat cabang-cabangnya.' },
      { name: 'Cermin tempat dua jalan bertemu', goal: 'Nyalakan kedua kristal di kanan atas dengan satu berkas merah (△).', taps: 'Putar enam kepingan, masing-masing sekali.', hint: 'Cahaya naik dari kiri bawah. Kamu memutar dua cermin setengah tembus dan empat cermin. Cari tempat dua cabang memakai cermin yang sama.' },
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 31, 36, 41, dan 43 di aplikasi PRISM. Cermin setengah tembus juga sering muncul di teka-teki harian di peramban.',

    page2H: 'Cara berpikir untuk papan dengan banyak kepingan',
    concepts: [
      {
        h: 'Satu cermin, dua cabang',
        body: 'Dua cabang yang sudah berpisah bisa bertemu cermin yang sama nanti, dari arah berbeda. Jika cermin itu diputar sekali, kedua cabang berbelok ke arah sebaliknya: satu kepingan menentukan dua jalan sekaligus.',
        q: 'Pada papan 4 yang sudah selesai, cahaya sampai di cermin D2 dua kali. Ke mana cahaya yang bergerak ke kanan berbelok, dan ke mana cahaya yang bergerak ke atas?',
        q2: 'Jika hanya cermin D2 yang tidak diputar, apa yang terjadi pada kristal E1 dan E2?',
        lines: 4,
      },
      {
        h: 'Telusuri mundur dari kristal',
        body: 'Jika jalannya panjang, kadang lebih mudah menelusuri mundur dari kristal daripada mulai dari sumber. Jika kamu tahu ke arah mana cahaya bergerak tepat sebelum sampai di kristal, kamu bisa mundur kotak demi kotak.',
        q: 'Pada papan 2 yang sudah selesai, telusuri mundur dari kristal A5. Tiga kepingan apa yang pertama kamu temui? (Mulai dari yang paling dekat dengan kristal.)',
        q2: 'Di mana tiga cermin yang dilewati cahaya itu antara sumber D1 dan cermin setengah tembus C3?',
        lines: 4,
      },
      {
        h: 'Memilih cabang di dekat dinding',
        body: 'Cahaya yang menabrak dinding hilang, dan dinding tidak menyala seperti kristal. Meskipun satu cabang menuju dinding, cermin setengah tembus membuat satu cabang lagi, dan cabang itu bisa mencari kristal.',
        q: 'Pada papan 3 yang sudah selesai, ke mana masing-masing dari dua berkas cermin setengah tembus D5 pergi?',
        q2: 'Berkas yang naik terbagi lagi di cermin setengah tembus D4. Kristal mana yang dinyalakan masing-masing dari dua berkasnya?',
        lines: 5,
      },
      {
        h: 'Putaran dan par',
        body: 'Cermin dan cermin setengah tembus hanya punya dua bentuk, jadi jika diputar dua kali, bentuknya kembali seperti semula. Karena itu, memutar sekali saja setiap kepingan yang perlu diubah adalah putaran paling sedikit, dan jumlah itulah par.',
        q: 'Par papan 1 adalah 4. Pada papan yang sudah selesai, berapa kepingan yang diputar, dan berapa kali masing-masing?',
        q2: 'Pada papan 1, kristal mana yang padam jika cermin setengah tembus D4 tidak diputar? Bagaimana jika diputar dua kali?',
        lines: 4,
      },
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk memainkan teka-teki cahaya harian di peramban, baru setiap hari. Cermin setengah tembus sering muncul.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Cermin setengah tembus adalah topik pengayaan. Pemantulan yang menjadi dasarnya berkaitan dengan materi cahaya di IPA SD dan SMP.',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Jawaban dan penjelasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada gambar jawaban',
    beamLegend: { r: 'merah', g: 'hijau', b: 'biru', tap: 'jumlah ketukan' },
    answers: [
      { taps: 'Putar masing-masing sekali: cermin setengah tembus C3, cermin E3, cermin setengah tembus D4, dan cermin E4.', path: 'Cahaya bergerak ke kanan dari A3, melewati B3, dan terbagi di cermin setengah tembus C3. Berkas yang berbelok ke bawah melewati C4 dan sampai di kristal C5. Berkas yang terus lurus melewati D3, berbelok ke bawah di cermin E3, berbelok ke kiri di cermin E4, lalu terbagi lagi di cermin setengah tembus D4. Berkas yang berbelok ke atas melewati D3 dan D2 dan sampai di kristal D1; berkas yang terus lurus melewati C4, B4, dan A4 lalu keluar dari papan.' },
      { taps: 'Putar masing-masing sekali: cermin setengah tembus C3, cermin E3, cermin E4, dan cermin setengah tembus B5. Biarkan cermin D4 dan B3 seperti semula.', path: 'Cahaya turun dari D1, melewati D2 dan D3, berbelok ke kanan di cermin D4, ke atas di cermin E4, dan ke kiri di cermin E3. Cahaya melewati D3 dan terbagi di cermin setengah tembus C3. Berkas yang berbelok ke bawah melewati C4 dan sampai di kristal C5. Berkas yang terus lurus berbelok ke bawah di cermin B3, melewati B4, dan terbagi lagi di cermin setengah tembus B5. Berkas yang berbelok ke kiri sampai di kristal A5; berkas yang terus turun keluar dari papan.' },
      { taps: 'Putar masing-masing sekali: cermin A3, cermin D3, cermin setengah tembus D4, cermin C5, dan cermin setengah tembus D5.', path: 'Cahaya turun dari C1, melewati C2, C3, dan C4, berbelok ke kanan di cermin C5, dan terbagi di cermin setengah tembus D5. Berkas yang terus lurus menabrak dinding E5 dan berhenti. Berkas yang naik terbagi lagi di cermin setengah tembus D4. Berkas yang berbelok ke kanan sampai di kristal E4. Berkas yang terus naik berbelok ke kiri di cermin D3, melewati C3 dan B3, berbelok ke atas di cermin A3, melewati A2, dan sampai di kristal A1.' },
      { taps: 'Putar masing-masing sekali: cermin setengah tembus D1, cermin setengah tembus C2, cermin A2, cermin D2, cermin C3, dan cermin D3.', path: 'Cahaya naik dari A5, melewati A4 dan A3, berbelok ke kanan di cermin A2, melewati B2, dan terbagi di cermin setengah tembus C2. Berkas yang terus lurus berbelok ke atas di cermin D2 dan terbagi lagi di cermin setengah tembus D1. Berkas yang berbelok ke kanan sampai di kristal E1; berkas yang terus naik keluar dari papan. Berkas yang berbelok ke bawah di C2 berbelok ke kanan di cermin C3, ke atas di cermin D3, dan ke kanan di cermin D2 sampai di kristal E2. Kedua cabang memakai cermin D2 yang sama.' },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Cahaya yang datang dari C2 ke kanan berbelok ke atas menuju D1; cahaya yang naik dari D3 berbelok ke kanan dan sampai di kristal E2. Jika hanya D2 yang tidak diputar, kedua cabang berbelok ke arah sebaliknya, sehingga kristal E1 dan E2 sama-sama padam.',
      '2. Menelusuri mundur dari kristal A5, kamu bertemu berturut-turut cermin setengah tembus B5, cermin B3, dan cermin setengah tembus C3. Antara sumber D1 dan C3, cahaya melewati berturut-turut cermin D4, E4, dan E3.',
      '3. Berkas yang terus lurus menabrak dinding E5 dan berhenti; berkas yang naik menuju cermin setengah tembus D4. Di sana, berkas yang berbelok ke kanan menyalakan kristal E4, dan berkas yang terus naik menyalakan kristal A1 lewat cermin D3 dan A3.',
      '4. Ada 4 kepingan (C3, E3, D4, dan E4) yang diputar, masing-masing sekali. Jika D4 tidak diputar, tidak ada cabang yang naik di sana, jadi kristal D1 padam dan hanya C5 yang menyala. Memutar D4 dua kali mengembalikannya ke bentuk awal, sama dengan tidak memutarnya, dan hanya menambah dua ketukan.',
    ],
  },

  de: {
    pageTitle: 'Herausforderung mit halbdurchlässigen Spiegeln: Arbeitsblatt zum Ausdrucken über verzweigtes Licht',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Herausforderung mit halbdurchlässigen Spiegeln',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken: Auf vier Brettern aus Kapitel 2 von PRISM, dem Lichträtsel von A Driven, verfolgst du mit dem Bleistift Licht, das oft abbiegt und sich teilt, bis zum Ende. Pro Brett sind vier bis sechs Teile zu drehen. Ein Brett hat eine Wand, ein anderes einen Spiegel, den zwei Zweige teilen. Für Schwarz-Weiß-Druck, mit Lösungen.',
    level: 'Klasse 5 und 6 (Vertiefung)',
    meta: 'Klasse 5 und 6 · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Ein Arbeitsblatt aus vier Brettern von Kapitel 2, auf denen vier bis sechs Teile gedreht werden müssen. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) und einer Lösungsseite für Lehrkräfte. Auf der Vorderseite suchst du, welche Teile du drehen musst, damit ein langer, verzweigter Lichtstrahl alle Kristalle erreicht. Auf der Rückseite denkst du über zwei Zweige nach, die sich einen Spiegel teilen, über das Rückwärtsverfolgen vom Kristall aus, über Licht, das sich neben einer Wand teilt, und über den Vergleich deiner Drehungen mit dem Par.',
      'Es funktioniert auch in Schwarz-Weiß: Jede Lichtfarbe hat zusätzlich eine Form (Rot △, Blau ○).',
      'Halbdurchlässige Spiegel sind ein Vertiefungsthema außerhalb des Lehrplans. Die Reflexion des Lichts, auf der sie beruhen, steht in Bezug zum Thema Licht im Sachunterricht der Grundschule und zur Optik im Physikunterricht der Sekundarstufe I (je nach Bundesland unterschiedlich). Leichter geht es nach dem Arbeitsblatt „Jeder Strahl zu seinem Kristall“.',
      'Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven).',
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen mit Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Jedes Prinzip genauer: der Leitfaden für Lehrkräfte',
    learnLink: 'Begriff: halbdurchlässige Spiegel (Strahlteiler)',

    kicker: 'PRISM-Arbeitsblatt · Halbdurchlässige Spiegel, Herausforderung',
    title: 'Herausforderung mit halbdurchlässigen Spiegeln',
    subtitle: 'Verfolge Licht, das abbiegt und sich teilt, bis zum Ende',
    fields: ['Name', 'Klasse', 'Datum'],
    rulesH: 'So wird gespielt',
    rules: [
      'Das Licht verlässt die Lichtquelle (das Quadrat) in Richtung ihres kleinen Pfeils. Es läuft geradeaus, bis es auf etwas trifft.',
      'Trifft Licht auf einen halbdurchlässigen Spiegel (das Teil mit zwei Linien), wird es zu zwei Strahlen: Einer läuft geradeaus weiter, der andere biegt wie an einem Spiegel um 90° ab. Beide haben dieselbe Farbe. Das schraffierte Quadrat ist eine Wand: Licht, das sie erreicht, endet dort.',
      'Jedes Antippen dreht einen Spiegel oder halbdurchlässigen Spiegel um 90°, seine Form wechselt also zwischen „/“ und „\\“. Kristalle, Lichtquellen und Wände bewegen sich nicht. Das Brett ist gelöst, wenn jeder Kristall (Sechseck) Licht in der Farbe erhält, die in ihm eingezeichnet ist.',
    ],
    legendH: 'Zeichen',
    legend: { source: 'Lichtquelle', mirror: 'Spiegel', splitter: 'Halbdurchlässiger Spiegel', crystal: 'Kristall', r: 'Rot', g: 'Grün', b: 'Blau' },
    task: 'Kreise die Teile ein, die du drehen würdest, und zeichne mit Bleistift den Weg des Lichts von der Quelle bis zu den Kristallen. Teilt sich das Licht, zeichne beide Strahlen.',
    boards: [
      { name: 'Der Weg außen herum', goal: 'Lass beide Kristalle mit dem einen blauen Strahl (○) leuchten.', taps: 'Drehe vier Teile je einmal.', hint: 'Das Licht startet in der Mitte der linken Seite nach rechts. Ein Kristall liegt in der unteren Reihe, einer in der oberen. Zwei der Teile, die du drehst, sind halbdurchlässige Spiegel.' },
      { name: 'Eine ganze Runde vor der Teilung', goal: 'Lass beide Kristalle in der unteren Reihe mit dem einen blauen Strahl (○) leuchten.', taps: 'Drehe vier Teile je einmal. Zwei Spiegel bleiben, wie sie sind.', hint: 'Das Licht kommt von oben herunter. Beide Kristalle liegen in der unteren Reihe. Zähle, an wie vielen Spiegeln das Licht vorbeikommt, bevor es einen halbdurchlässigen Spiegel erreicht.' },
      { name: 'Teilung neben einer Wand', goal: 'Lass beide Kristalle mit dem einen blauen Strahl (○) leuchten.', taps: 'Drehe fünf Teile je einmal.', hint: 'Das Licht kommt von oben herunter. Die Kristalle liegen in der Ecke oben links und in der rechten Spalte direkt über der Wand; die Ecke unten rechts ist eine Wand. Zwei halbdurchlässige Spiegel bilden die Zweige.' },
      { name: 'Der Spiegel, an dem sich zwei Wege treffen', goal: 'Lass beide Kristalle oben rechts mit dem einen roten Strahl (△) leuchten.', taps: 'Drehe sechs Teile je einmal.', hint: 'Das Licht läuft von unten links nach oben. Du drehst zwei halbdurchlässige Spiegel und vier Spiegel. Suche eine Stelle, an der zwei Zweige denselben Spiegel nutzen.' },
    ],
    answerLine: 'Gedrehte Felder',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 31, 36, 41 und 43 der PRISM-App. Halbdurchlässige Spiegel kommen auch oft im Tagesrätsel im Browser vor.',

    page2H: 'So denkst du über Bretter mit vielen Teilen nach',
    concepts: [
      {
        h: 'Ein Spiegel, zwei Zweige',
        body: 'Zwei Zweige, die sich getrennt haben, können später aus verschiedenen Richtungen auf denselben Spiegel treffen. Dreht man diesen Spiegel einmal, biegen beide Zweige zur anderen Seite ab: Ein Teil entscheidet über zwei Wege zugleich.',
        q: 'Auf dem gelösten Brett 4 erreicht das Licht den Spiegel D2 zweimal. Wohin biegt das Licht ab, das nach rechts läuft, und wohin das Licht, das nach oben läuft?',
        q2: 'Was passiert mit den Kristallen E1 und E2, wenn nur der Spiegel D2 nicht gedreht wird?',
        lines: 4,
      },
      {
        h: 'Vom Kristall aus rückwärts',
        body: 'Bei einem langen Weg ist es manchmal leichter, vom Kristall aus zurückzugehen, als bei der Quelle zu beginnen. Wenn du weißt, in welche Richtung das Licht kurz vor dem Kristall lief, kannst du Feld für Feld zurückgehen.',
        q: 'Verfolge auf dem gelösten Brett 2 das Licht vom Kristall A5 aus rückwärts. Auf welche drei Teile triffst du zuerst? (Beginne mit dem, das dem Kristall am nächsten ist.)',
        q2: 'Wo liegen die drei Spiegel, an denen dieses Licht zwischen der Quelle D1 und dem halbdurchlässigen Spiegel C3 vorbeikommt?',
        lines: 4,
      },
      {
        h: 'Den Zweig neben der Wand wählen',
        body: 'Licht, das auf eine Wand trifft, verschwindet, und eine Wand leuchtet nicht wie ein Kristall. Auch wenn ein Zweig zur Wand läuft, erzeugt der halbdurchlässige Spiegel einen zweiten Zweig, und der kann einen Kristall suchen.',
        q: 'Wohin läuft auf dem gelösten Brett 3 jeder der beiden Strahlen vom halbdurchlässigen Spiegel D5?',
        q2: 'Der Strahl nach oben teilt sich am halbdurchlässigen Spiegel D4 erneut. Welchen Kristall lässt jeder seiner beiden Strahlen leuchten?',
        lines: 5,
      },
      {
        h: 'Drehungen und Par',
        body: 'Ein Spiegel oder halbdurchlässiger Spiegel hat nur zwei Formen: Zweimal gedreht, ist er wieder wie am Anfang. Jedes Teil, das sich ändern muss, genau einmal zu drehen, ist also die kleinste Zahl an Drehungen, und diese Zahl ist das Par.',
        q: 'Das Par von Brett 1 ist 4. Wie viele Teile wurden auf dem gelösten Brett gedreht, und wie oft jedes?',
        q2: 'Welcher Kristall erlischt auf Brett 1, wenn der halbdurchlässige Spiegel D4 nicht gedreht wird? Und wenn er zweimal gedreht wird?',
        lines: 4,
      },
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Scanne mit der Handykamera und spiele im Browser das tägliche Lichträtsel, jeden Tag neu. Halbdurchlässige Spiegel kommen oft vor.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Halbdurchlässige Spiegel sind ein Vertiefungsthema. Die Reflexion, auf der sie beruhen, gehört zum Thema Licht in Sachunterricht und Physik.',
    license: 'CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Das Licht in den Lösungsbildern',
    beamLegend: { r: 'Rot', g: 'Grün', b: 'Blau', tap: 'Anzahl der Drehungen' },
    answers: [
      { taps: 'Drehe je einmal: den halbdurchlässigen Spiegel C3, den Spiegel E3, den halbdurchlässigen Spiegel D4 und den Spiegel E4.', path: 'Das Licht läuft von A3 nach rechts durch B3 und teilt sich am halbdurchlässigen Spiegel C3. Der Strahl nach unten läuft durch C4 zum Kristall C5. Der gerade Strahl läuft durch D3, biegt am Spiegel E3 nach unten und am Spiegel E4 nach links ab und teilt sich am halbdurchlässigen Spiegel D4 erneut. Der Strahl nach oben läuft durch D3 und D2 zum Kristall D1; der gerade Strahl läuft durch C4, B4 und A4 und verlässt das Brett.' },
      { taps: 'Drehe je einmal: den halbdurchlässigen Spiegel C3, den Spiegel E3, den Spiegel E4 und den halbdurchlässigen Spiegel B5. Lass die Spiegel D4 und B3, wie sie sind.', path: 'Das Licht läuft von D1 nach unten durch D2 und D3, biegt am Spiegel D4 nach rechts, am Spiegel E4 nach oben und am Spiegel E3 nach links ab. Es läuft durch D3 und teilt sich am halbdurchlässigen Spiegel C3. Der Strahl nach unten läuft durch C4 zum Kristall C5. Der gerade Strahl biegt am Spiegel B3 nach unten ab, läuft durch B4 und teilt sich am halbdurchlässigen Spiegel B5 erneut. Der Strahl nach links erreicht den Kristall A5; der Strahl, der weiter nach unten läuft, verlässt das Brett.' },
      { taps: 'Drehe je einmal: den Spiegel A3, den Spiegel D3, den halbdurchlässigen Spiegel D4, den Spiegel C5 und den halbdurchlässigen Spiegel D5.', path: 'Das Licht läuft von C1 nach unten durch C2, C3 und C4, biegt am Spiegel C5 nach rechts ab und teilt sich am halbdurchlässigen Spiegel D5. Der gerade Strahl trifft auf die Wand E5 und endet. Der Strahl nach oben teilt sich am halbdurchlässigen Spiegel D4 erneut. Der Strahl nach rechts erreicht den Kristall E4. Der Strahl, der weiter nach oben läuft, biegt am Spiegel D3 nach links ab, läuft durch C3 und B3, biegt am Spiegel A3 nach oben ab, läuft durch A2 und erreicht den Kristall A1.' },
      { taps: 'Drehe je einmal: den halbdurchlässigen Spiegel D1, den halbdurchlässigen Spiegel C2, den Spiegel A2, den Spiegel D2, den Spiegel C3 und den Spiegel D3.', path: 'Das Licht läuft von A5 nach oben durch A4 und A3, biegt am Spiegel A2 nach rechts ab, läuft durch B2 und teilt sich am halbdurchlässigen Spiegel C2. Der gerade Strahl biegt am Spiegel D2 nach oben ab und teilt sich am halbdurchlässigen Spiegel D1 erneut. Der Strahl nach rechts erreicht den Kristall E1; der Strahl, der weiter nach oben läuft, verlässt das Brett. Der Strahl, der bei C2 nach unten abbiegt, biegt am Spiegel C3 nach rechts, am Spiegel D3 nach oben und am Spiegel D2 nach rechts ab und erreicht den Kristall E2. Beide Zweige nutzen den Spiegel D2.' },
    ],
    conceptAnswersH: 'Lösungen der Rückseite',
    conceptAnswers: [
      '1. Das Licht, das von C2 nach rechts kommt, biegt nach oben ab und läuft nach D1; das Licht, das von D3 nach oben kommt, biegt nach rechts ab und erreicht den Kristall E2. Wird nur D2 nicht gedreht, biegen beide Zweige zur anderen Seite ab, und die Kristalle E1 und E2 erlöschen beide.',
      '2. Rückwärts vom Kristall A5 triffst du der Reihe nach auf den halbdurchlässigen Spiegel B5, den Spiegel B3 und den halbdurchlässigen Spiegel C3. Zwischen der Quelle D1 und C3 kommt das Licht der Reihe nach an den Spiegeln D4, E4 und E3 vorbei.',
      '3. Der gerade Strahl trifft auf die Wand E5 und endet; der Strahl nach oben läuft zum halbdurchlässigen Spiegel D4. Dort lässt der Strahl nach rechts den Kristall E4 leuchten, und der Strahl, der weiter nach oben läuft, über die Spiegel D3 und A3 den Kristall A1.',
      '4. Es wurden 4 Teile (C3, E3, D4 und E4) je einmal gedreht. Wird D4 nicht gedreht, läuft dort kein Zweig nach oben: Der Kristall D1 erlischt, und nur C5 leuchtet. D4 zweimal zu drehen bringt ihn in seine Anfangsform zurück, wie ungedreht, und kostet nur zwei Drehungen mehr.',
    ],
  },

  'pt-BR': {
    pageTitle: 'Desafio dos espelhos semitransparentes: atividade para imprimir sobre luz que se ramifica',
    navLabel: 'Atividade para imprimir: Desafio dos espelhos semitransparentes',
    desc: 'Atividade gratuita para imprimir em que você segue a lápis, até o fim, uma luz que vira e se divide muitas vezes, em quatro tabuleiros do capítulo 2 de PRISM, o jogo de quebra-cabeças de luz da A Driven, com quatro a seis peças para girar. Um tabuleiro tem uma parede e outro tem um espelho usado por dois ramos. Para imprimir em preto e branco, com gabarito.',
    level: '5º e 6º ano (aprofundamento)',
    meta: '5º e 6º ano · 2 páginas A4 + gabarito de 1 página · Material: um lápis',
    intro: [
      'Atividade feita com quatro tabuleiros do capítulo 2 em que é preciso girar de quatro a seis peças. Tem uma folha A4 (frente e verso) e um gabarito de uma página para o professor. Na frente, você descobre quais peças girar para que uma luz longa e ramificada chegue a todos os cristais. No verso, você pensa em dois ramos que usam o mesmo espelho, em seguir a luz de trás para frente a partir de um cristal, na luz que se divide perto de uma parede e em comparar seus giros com o par.',
      'Dá para resolver em preto e branco: cada cor de luz também tem uma forma (vermelho △, azul ○).',
      'Os espelhos semitransparentes são um tema de aprofundamento fora do currículo. A reflexão da luz, que está na base deles, se relaciona com os conteúdos sobre luz de Ciências nos anos iniciais e finais do Ensino Fundamental (BNCC). Fica mais fácil se você já fez a atividade “Cada feixe ao seu cristal”.',
      'Publicada com licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).',
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver respostas e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Cada princípio em detalhe: guia para professores',
    learnLink: 'Conceito: espelhos semitransparentes (divisores de feixe)',

    kicker: 'Atividade PRISM · Desafio dos espelhos semitransparentes',
    title: 'Desafio dos espelhos semitransparentes',
    subtitle: 'Siga até o fim uma luz que vira e se divide',
    fields: ['Nome', 'Turma', 'Data'],
    rulesH: 'Como jogar',
    rules: [
      'A luz sai da fonte de luz (o quadrado) na direção da setinha. Ela segue reto até encontrar alguma coisa.',
      'A luz que chega a um espelho semitransparente (a peça de duas linhas) vira dois feixes: um segue reto e o outro vira 90° como num espelho. Os dois têm a mesma cor. O quadrado listrado é uma parede: a luz que chega nela termina ali.',
      'Cada toque gira um espelho ou um espelho semitransparente 90°, e sua forma muda de “/” para “\\” ou o contrário. Cristais, fontes e paredes não se movem. O tabuleiro está resolvido quando cada cristal (hexágono) recebe luz da cor desenhada dentro dele.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fonte de luz', mirror: 'Espelho', splitter: 'Espelho semitransparente', crystal: 'Cristal', r: 'vermelho', g: 'verde', b: 'azul' },
    task: 'Circule as peças que precisam girar e desenhe a lápis o caminho da luz da fonte até os cristais. Quando a luz se dividir, desenhe os dois feixes.',
    boards: [
      { name: 'O caminho que dá a volta', goal: 'Acenda os dois cristais com um único feixe azul (○).', taps: 'Gire quatro peças, uma vez cada.', hint: 'A luz sai do meio do lado esquerdo para a direita. Há um cristal na fileira de baixo e outro na de cima. Duas das peças que você gira são espelhos semitransparentes.' },
      { name: 'Uma volta inteira antes de se dividir', goal: 'Acenda os dois cristais de baixo com um único feixe azul (○).', taps: 'Gire quatro peças, uma vez cada. Dois espelhos ficam como estão.', hint: 'A luz desce de cima. Os dois cristais estão na fileira de baixo. Conte por quantos espelhos a luz passa antes de chegar a um espelho semitransparente.' },
      { name: 'Dividir-se perto de uma parede', goal: 'Acenda os dois cristais com um único feixe azul (○).', taps: 'Gire cinco peças, uma vez cada.', hint: 'A luz desce de cima. Os cristais estão no canto superior esquerdo e na coluna da direita, logo acima da parede; o canto inferior direito é uma parede. Dois espelhos semitransparentes criam os ramos.' },
      { name: 'O espelho onde dois caminhos se encontram', goal: 'Acenda os dois cristais do canto superior direito com um único feixe vermelho (△).', taps: 'Gire seis peças, uma vez cada.', hint: 'A luz sobe a partir do canto inferior esquerdo. Você gira dois espelhos semitransparentes e quatro espelhos. Procure um lugar onde dois ramos usam o mesmo espelho.' },
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 31, 36, 41 e 43 do app PRISM. Os espelhos semitransparentes também aparecem muito no quebra-cabeça do dia, no navegador.',

    page2H: 'Como pensar nos tabuleiros com muitas peças',
    concepts: [
      {
        h: 'Um espelho para dois ramos',
        body: 'Dois ramos que se separaram podem encontrar depois o mesmo espelho, vindo de direções diferentes. Se você gira esse espelho uma vez, os dois ramos viram para o outro lado: uma única peça decide dois caminhos ao mesmo tempo.',
        q: 'No tabuleiro 4 resolvido, a luz chega duas vezes ao espelho D2. Para onde vira a luz que ia para a direita, e para onde vira a que subia?',
        q2: 'Se só o espelho D2 ficar sem girar, o que acontece com os cristais E1 e E2?',
        lines: 4,
      },
      {
        h: 'Seguir a luz de trás para frente',
        body: 'Quando o caminho é longo, às vezes é mais fácil voltar a partir do cristal do que sair da fonte. Se você sabe para onde a luz ia logo antes de chegar ao cristal, pode recuar casa por casa.',
        q: 'No tabuleiro 2 resolvido, siga a luz de trás para frente a partir do cristal A5. Quais são as três primeiras peças que você encontra? (Comece pela mais próxima do cristal.)',
        q2: 'Onde estão os três espelhos pelos quais essa luz passa entre a fonte D1 e o espelho semitransparente C3?',
        lines: 4,
      },
      {
        h: 'Escolher o ramo perto da parede',
        body: 'A luz que bate numa parede desaparece, e a parede não acende como um cristal. Mesmo que um ramo vá para a parede, o espelho semitransparente cria outro ramo, e com ele você pode procurar o cristal.',
        q: 'No tabuleiro 3 resolvido, para onde vai cada um dos dois feixes do espelho semitransparente D5?',
        q2: 'O feixe que sobe se divide de novo no espelho semitransparente D4. Que cristal cada um dos seus dois feixes acende?',
        lines: 5,
      },
      {
        h: 'Os giros e o par',
        body: 'Um espelho ou um espelho semitransparente só tem duas formas, então, se você o gira duas vezes, ele volta a ser como era. Por isso, girar uma só vez cada peça que precisa mudar é girar o mínimo, e esse número é o par.',
        q: 'O par do tabuleiro 1 é 4. No tabuleiro resolvido, quantas peças foram giradas e quantas vezes cada uma?',
        q2: 'No tabuleiro 1, que cristal se apaga se você não girar o espelho semitransparente D4? E se girar duas vezes?',
        lines: 4,
      },
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, novo todo dia. Os espelhos semitransparentes aparecem muito.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Os espelhos semitransparentes são um tema de aprofundamento. A reflexão, base deles, se relaciona com o estudo da luz em Ciências (BNCC).',
    license: 'CC BY-NC 4.0: você pode compartilhar e adaptar sem fins comerciais, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Respostas e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nos desenhos das respostas',
    beamLegend: { r: 'vermelho', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gire uma vez cada: o espelho semitransparente C3, o espelho E3, o espelho semitransparente D4 e o espelho E4.', path: 'A luz vai para a direita a partir de A3, passa por B3 e se divide no espelho semitransparente C3. O feixe que desce passa por C4 e chega ao cristal C5. O que segue reto passa por D3, desce no espelho E3, vira à esquerda no espelho E4 e se divide de novo no espelho semitransparente D4. O feixe que sobe passa por D3 e D2 e chega ao cristal D1; o que segue reto passa por C4, B4 e A4 e sai do tabuleiro.' },
      { taps: 'Gire uma vez cada: o espelho semitransparente C3, o espelho E3, o espelho E4 e o espelho semitransparente B5. Deixe os espelhos D4 e B3 como estão.', path: 'A luz desce a partir de D1, passa por D2 e D3 e vira à direita no espelho D4, para cima no espelho E4 e à esquerda no espelho E3. Passa por D3 e se divide no espelho semitransparente C3. O feixe que desce passa por C4 e chega ao cristal C5. O que segue reto desce no espelho B3, passa por B4 e se divide de novo no espelho semitransparente B5. O feixe que vira à esquerda chega ao cristal A5; o que continua descendo sai do tabuleiro.' },
      { taps: 'Gire uma vez cada: o espelho A3, o espelho D3, o espelho semitransparente D4, o espelho C5 e o espelho semitransparente D5.', path: 'A luz desce a partir de C1, passa por C2, C3 e C4, vira à direita no espelho C5 e se divide no espelho semitransparente D5. O feixe que segue reto bate na parede E5 e termina. O que sobe se divide de novo no espelho semitransparente D4. O feixe que vira à direita chega ao cristal E4. O que continua subindo vira à esquerda no espelho D3, passa por C3 e B3, sobe no espelho A3, passa por A2 e chega ao cristal A1.' },
      { taps: 'Gire uma vez cada: o espelho semitransparente D1, o espelho semitransparente C2, o espelho A2, o espelho D2, o espelho C3 e o espelho D3.', path: 'A luz sobe a partir de A5, passa por A4 e A3, vira à direita no espelho A2, passa por B2 e se divide no espelho semitransparente C2. O feixe que segue reto sobe no espelho D2 e se divide de novo no espelho semitransparente D1. O que vira à direita chega ao cristal E1; o que continua subindo sai do tabuleiro. O feixe que desce em C2 vira à direita no espelho C3, sobe no espelho D3 e vira à direita no espelho D2 até o cristal E2. Os dois ramos usam o mesmo espelho D2.' },
    ],
    conceptAnswersH: 'Respostas do verso',
    conceptAnswers: [
      '1. A luz que vem de C2 para a direita vira para cima e vai para D1; a que sobe a partir de D3 vira à direita e chega ao cristal E2. Se só D2 ficar sem girar, os dois ramos viram para o outro lado e os cristais E1 e E2 se apagam.',
      '2. De trás para frente a partir do cristal A5, você encontra, nesta ordem, o espelho semitransparente B5, o espelho B3 e o espelho semitransparente C3. Entre a fonte D1 e C3, a luz passa, nesta ordem, pelos espelhos D4, E4 e E3.',
      '3. O feixe que segue reto bate na parede E5 e termina; o que sobe vai para o espelho semitransparente D4. Ali, o feixe que vira à direita acende o cristal E4, e o que continua subindo acende o cristal A1 passando pelos espelhos D3 e A3.',
      '4. Foram giradas 4 peças (C3, E3, D4 e E4), uma vez cada. Se você não girar D4, nenhum ramo sobe ali, então o cristal D1 se apaga e só C5 acende. Girar D4 duas vezes o deixa como no começo, igual a não girar, e só soma dois toques.',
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
  updated: '2026-12-03',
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
