/**
 * 학습지 A8 「프리즘 중급」(`/worksheets/prism-practice/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 여덟째 장: 3챕터 「분산」(프리즘) 중급. 그리는 쪽은 `worksheet-page.mjs`.
 * 한국어·영어만 쓴다(`worksheet-page.mjs`는 `text`에 있는 언어만 페이지를 만든다: `wsLangsOf`, `worksheetsIn`).
 *
 * ## 판
 * 앱 53, 67, 74, 61번 판(3챕터, par 4·5·6·4, 모두 6×6, 광원은 모두 흰 빛). A7이 쓴 47·48·50·51번과 path-of-light의
 * 49번은 뺐다. 3챕터 전체(47~90번)를 엔진으로 돌려 보니 모두 정답이 하나뿐이고 탭 합이 par와 같다.
 * prism 저장소 `tools/make-worksheet-boards.ts --sheet prism-practice --site ../prism-site`가 판 그림을 그리고
 * 유일성·par를 다시 확인한다. 아래 길은 엔진(`src/engine/beam.ts`)으로 탭을 적용해 칸별로 빛을 따라가 적었다
 * (scratch의 추적 스크립트, 2026-12-05). 「처음 판」은 아무것도 안 돌린 판, 「풀린 판」은 정답 탭을 모두 적용한 판.
 * 프리즘 규칙(`case 'prism'`): 흰 빛이 프리즘의 꼭짓점 방향과 같은 방향으로 가다 들어올 때(밑면으로 들어올 때)만
 * 갈라진다. 빨강은 곧게, 초록은 가는 방향의 왼쪽, 파랑은 오른쪽. 색이 있는 빛이나 다른 면으로 들어온 흰 빛은 그대로
 * 지나간다. 프리즘은 한 번에 시계 방향 90도(방향 4가지), 거울·반투명 거울은 두 가지 모양. 결정은 닿은 색을 모아
 * 그려진 색과 정확히 같을 때 켜진다(노랑 = 빨강+초록, 자홍 = 빨강+파랑).
 *   53번(par 4, 오른쪽 F4에서 왼쪽으로, 결정 C1 노랑·F2 파랑): 처음 판은 C4 거울 「/」가 빛을 아래로 보내 판 밖.
 *         돌리는 것은 C4(「/」→「\」), C2 프리즘(처음 판 꼭짓점 왼쪽 → 풀린 판 위쪽), B2 반투명 거울(「/」→「\」),
 *         B1 거울(「\」→「/」) 한 번씩. 풀린 판: 흰 빛이 E4, D4를 지나 C4에서 위로, C3을 지나 C2 프리즘 밑면으로.
 *         빨강은 위로 C1 결정. 초록은 왼쪽 B2 반투명 거울: 곧게 간 갈래는 A2에서 판 밖, 위로 꺾인 갈래는 B1 거울에서
 *         오른쪽으로 꺾여 C1 결정(빨강과 합쳐 노랑). 파랑은 오른쪽으로 D2, E2를 지나 F2 결정.
 *         B1만 처음 모양이면 초록은 B1 거울에서 왼쪽 A1로 판 밖, C1은 빨강만 받아 꺼진다(엔진 확인).
 *   67번(par 5, 왼쪽 A3에서 오른쪽으로, 결정 D1 파랑·E1 초록·F6 파랑): 돌리는 것은 E3 프리즘 두 번(처음 판 꼭짓점
 *         왼쪽 → 풀린 판 오른쪽), E5 반투명 거울(「\」→「/」), E6 거울(「/」→「\」), D5 거울(「/」→「\」) 한 번씩.
 *         풀린 판: 흰 빛이 B3~D3을 지나 E3 프리즘 밑면으로. 빨강은 오른쪽 F3에서 판 밖, 초록은 위로 E2를 지나
 *         E1 결정, 파랑은 아래로 E4를 지나 E5 반투명 거울: 곧게 간 갈래는 E6 거울에서 오른쪽으로 F6 결정,
 *         왼쪽으로 꺾인 갈래는 D5 거울에서 위로 D4, D3(흰 빛이 지나는 칸에서 십자로 엇갈림), D2를 지나 D1 결정.
 *         프리즘을 한 번만 돌리면(꼭짓점 위) 흰 빛이 옆면으로 들어가 F3으로 곧게 판 밖, 결정 셋 모두 꺼진다.
 *         D5만 처음 모양이면 파랑 갈래가 D5 「/」에서 아래 D6으로 판 밖, D1만 꺼진다(엔진 확인).
 *   74번(par 6, 왼쪽 A4에서 오른쪽으로, 결정 F1 자홍·E6 흰): 처음 판은 D4 프리즘 꼭짓점이 오른쪽이라 흰 빛이 바로
 *         밑면으로 들어가 갈라지지만 세 색 모두 판 밖으로 가고 결정은 꺼져 있다. 돌리는 것은 D4 프리즘 세 번
 *         (처음 판 꼭짓점 오른쪽 → 풀린 판 위쪽), E4 거울(「/」→「\」), D5 거울(「/」→「\」), D1 거울(「\」→「/」)
 *         한 번씩. 풀린 판: 흰 빛이 B4, C4를 지나 D4 프리즘에 옆면으로 들어가 갈라지지 않고 E4 거울에서 아래로,
 *         E5 반투명 거울: 곧게 간 갈래는 E6 흰 결정, 왼쪽으로 꺾인 갈래는 D5 거울에서 위로 올라가 D4 프리즘의 밑면으로
 *         들어가 갈라진다. 빨강은 곧게 위로 D3, D2를 지나 D1 거울에서 오른쪽으로 E1, F1 결정. 초록은 왼쪽으로 C4,
 *         B4를 지나 A4 광원에서 끝난다. 파랑은 오른쪽으로 E4 거울에서 아래로 E5 반투명 거울: 한 갈래는 E6 결정에
 *         닿고, 다른 갈래는 D5 거울에서 위로 다시 올라가(이번에는 색이 있어 D4를 곧게 지난다) 빨강과 같은 길로 F1 결정.
 *         F1은 빨강+파랑으로 자홍. D4를 돌리지 않고 나머지 셋만 돌리면 F1은 빨강+초록(노랑), E6은 빨강만 받아
 *         둘 다 꺼진다(엔진 확인).
 *   61번(par 4, 아래 B6에서 위로, 결정 A1 파랑·F1 노랑, 프리즘 둘 F2·F3): 처음 판은 B3 거울 「\」가 빛을 왼쪽 판 밖으로
 *         보낸다. 돌리는 것은 B3(「\」→「/」), F3 프리즘(처음 판 꼭짓점 위 → 풀린 판 오른쪽), E3 반투명 거울(「/」→
 *         「\」), E4 거울(「/」→「\」) 한 번씩. F2 프리즘(꼭짓점 위), E1 거울 「\」, F4 반투명 거울 「/」는 그대로.
 *         풀린 판: 흰 빛이 B5, B4를 지나 B3에서 오른쪽으로, C3, D3을 지나 E3 반투명 거울. 곧게 간 갈래는 F3 프리즘
 *         밑면으로 들어가 갈라진다: 빨강은 오른쪽 판 밖, 초록은 위로 F2(색이 있어 곧게 지난다)를 지나 F1 결정,
 *         파랑은 아래로 F4 반투명 거울. 아래로 꺾인 흰 갈래는 E4 거울에서 오른쪽으로, F4 반투명 거울: 곧게 간 갈래는 판
 *         밖, 위로 꺾인 갈래는 F3 프리즘을 옆면으로 곧게 지나(꼭짓점이 오른쪽) F2 프리즘 밑면으로 들어가 갈라진다:
 *         빨강은 위로 F1 결정, 초록은 왼쪽으로 판 밖, 파랑은 오른쪽 판 밖. F1은 초록(F3 몫)+빨강(F2 몫)으로 노랑.
 *         F3의 파랑은 F4 반투명 거울에서 곧게 간 갈래는 아래 판 밖, 왼쪽으로 꺾인 갈래는 E4 거울에서 위로 E3 반투명
 *         거울: 위로 곧게 E2, E1 거울에서 왼쪽으로 D1~B1을 지나 A1 결정, 왼쪽으로 꺾인 갈래는 D3~C3을 지나 B3 거울에서
 *         아래로 내려가 B6 광원에서 끝난다. F3만 처음 모양(꼭짓점 위)이면 F1은 빨강만, A1은 초록만 받아 둘 다 꺼진다
 *         (엔진 확인).
 * 뒷면 확인(엔진): 74번 D4를 돌리지 않으면 위와 같다. 67번 E3를 한 번만 돌리면 결정 셋 모두 꺼진다. 53번 B1을 안
 * 돌리면 C1이 꺼진다. 61번 F3을 안 돌리면 F1·A1이 꺼진다. 처음 판 시계 방향 세 번 = 반대 방향 한 번(74번 D4는
 * 오른쪽 → 아래 → 왼쪽 → 위).
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * 프리즘·흰 빛은 한국 2022 개정에 없어(고1 탐구 활동 정도) 「교과 밖 심화」, 바탕이 되는 반사는 초5~6 [6과02-02],
 * 색을 더해 섞는 빛의 합성은 중학교 [9과10-03]. 영국 KS3 「white light and prisms」(영어판 한 줄).
 * 실제 프리즘은 빨강이 가장 적게, 파랑·보라가 가장 많이 꺾이는 연속 색띠이고, 게임의 세 방향은 단순화라고 밝힌다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 꺾임 각도 숫자. 굴절·굴절률(게임이 다루지 않는다). 판 이름·풀이·뒷면 문항은 A7과 다르게 새로 썼다
 * (뒷면 개념: 같은 프리즘이 흰 빛을 두 번 만남, 갈라진 색이 다시 만나 섞임, 프리즘을 두 번·세 번 돌림, 프리즘이 둘).
 * 「푸는 방법」, 과제 문장, QR, 라이선스 문장은 공통 틀. QR은 체험판에 프리즘이 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 * 일본어·중국어·스페인어·프랑스어는 만들지 않았다(이 학습지는 ko·en만).
 */

const BOARDS = [
  { id: 53, chapter: 3, taps: { C4: 1, C2: 1, B2: 1, B1: 1 } },
  { id: 67, chapter: 3, taps: { E3: 2, E5: 1, E6: 1, D5: 1 } },
  { id: 74, chapter: 3, taps: { D4: 3, E4: 1, D5: 1, D1: 1 } },
  { id: 61, chapter: 3, taps: { B3: 1, F3: 1, E3: 1, E4: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '프리즘 중급: 갈라진 빛을 다시 모으는 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 프리즘 중급',
    desc: '프리즘 앞뒤에 거울과 반투명 거울이 놓인 3챕터 판 네 개에서, 갈라진 빛이 다시 만나 색이 섞이는 길을 연필로 따라가 보는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM의 판들입니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년 (교과 밖 심화)',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '프리즘으로 갈라진 빛이 거울을 돌아 다시 만나는 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 프리즘 앞뒤의 거울과 반투명 거울을 돌려 갈라진 색을 각자의 결정으로 보냅니다. 노랑, 자홍, 흰색 결정은 여러 색이 함께 닿아야 켜지고, 프리즘이 둘 나오는 판과 프리즘을 두 번, 세 번 돌려야 하는 판도 있습니다. 뒷면에서는 같은 프리즘이 흰 빛을 두 번 만날 때, 갈라진 색이 다시 만날 때, 프리즘을 돌리는 횟수, 프리즘이 둘일 때를 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □, 파랑 ○, 흰 빛은 세 도형 모두). 노란 결정은 △□, 자홍 결정은 △○로 그려져 있습니다.',
      '실제 프리즘은 빛을 연속된 색띠로 펼치고, 모든 색이 같은 쪽으로 꺾이되 빨강이 가장 적게, 파랑과 보라가 가장 많이 꺾입니다. 게임은 이것을 빨강·초록·파랑 세 줄기가 곧게, 왼쪽, 오른쪽으로 나뉘는 규칙으로 단순하게 바꾼 것입니다. 프리즘과 흰 빛은 초중등 교육과정에 나오지 않는(고1 탐구 활동 정도) 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」 단원([6과02-02] 관련)에서, 빛의 색을 더해 섞는 빛의 합성은 중학교([9과10-03] 관련)에서 배웁니다. 먼저 「프리즘 기초」를 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 분산',

    kicker: 'PRISM 학습지 · 프리즘 중급',
    title: '프리즘 중급',
    subtitle: '갈라진 빛을 거울로 돌려 다시 모으기',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 흰 빛이 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아가고, 빛줄기끼리는 엇갈려 지나가도 서로 방해하지 않습니다.',
      '프리즘(굵은 면이 있는 삼각형)은 뾰족한 꼭짓점이 향한 쪽으로 가는 흰 빛을 굵은 밑면으로 받을 때만 세 색으로 가릅니다. 빨강은 곧게, 초록은 왼쪽으로, 파랑은 오른쪽으로 나갑니다(왼쪽·오른쪽은 빛이 가는 쪽을 보고 선 사람 기준입니다). 이미 색이 있는 빛이나 다른 면으로 들어온 흰 빛은 갈라지지 않고 곧게 지나갑니다.',
      '거울, 반투명 거울, 프리즘은 한 번 돌릴 때마다 시계 방향으로 90도 돌아갑니다. 결정과 광원은 움직이지 않습니다. 결정(육각형)은 안에 그려진 색의 빛이 닿으면 켜지고, 여러 도형이 그려진 결정은 그 색들이 모두 닿아야 켜집니다. 필요 없는 색은 판 밖으로 나가도 괜찮습니다.',
    ],
    legendH: '기호',
    legend: { white: '흰 빛 광원', mirror: '거울', splitter: '반투명 거울', prism: '프리즘', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고(여러 번 돌리는 조각은 횟수도 적고), 광원에서 결정까지 빛의 길을 연필로 그리세요. 프리즘에서 갈라진 색은 색마다 따로 그립니다.',
    boards: [
      { name: '갈라졌다 다시 만나기', goal: '흰 빛으로 맨 윗줄 왼쪽에서 셋째 칸의 노란 결정(△□)과 오른쪽 끝 둘째 줄의 파란 결정(○)을 밝히세요.', taps: '조각 네 개를 한 번씩 돌리면 됩니다.', hint: '흰 빛은 오른쪽 끝에서 왼쪽으로 나갑니다. 노란 결정은 빨강과 초록이 모두 닿아야 켜집니다. 반투명 거울은 프리즘 바로 왼쪽에 있습니다.' },
      { name: '파랑 한 줄기를 둘로', goal: '흰 빛으로 맨 윗줄의 초록 결정(□)과 파란 결정(○), 오른쪽 아래 구석의 파란 결정(○)을 밝히세요.', taps: '프리즘을 두 번, 다른 조각 셋을 한 번씩 돌립니다(모두 5번).', hint: '흰 빛은 왼쪽 가운데에서 오른쪽으로 나갑니다. 파란 결정이 둘이라 파랑 한 줄기를 둘로 나누어야 합니다. 빨강은 쓰지 않습니다.' },
      { name: '프리즘을 두 번 만나는 빛', goal: '흰 빛으로 오른쪽 위 구석의 자홍 결정(△○)과 맨 아래 줄의 흰 결정(△□○)을 밝히세요.', taps: '프리즘을 세 번, 다른 조각 셋을 한 번씩 돌립니다(모두 6번).', hint: '흰 빛은 왼쪽에서 오른쪽으로 나갑니다. 이 판에서는 처음 판에서도 흰 빛이 프리즘의 밑면으로 곧바로 들어가 갈라집니다. 흰 결정에는 갈라지지 않은 흰 빛이 닿아야 합니다.' },
      { name: '프리즘 둘, 노란 결정 하나', goal: '흰 빛으로 왼쪽 위 구석의 파란 결정(○)과 오른쪽 위 구석의 노란 결정(△□)을 밝히세요.', taps: '조각 네 개를 한 번씩 돌리면 됩니다.', hint: '흰 빛은 아래쪽 왼쪽에서 위로 올라갑니다. 프리즘이 둘 있고, 노란 결정은 프리즘마다 색 하나씩을 받습니다. 반투명 거울은 오른쪽에 둘 있습니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 53, 67, 74, 61번 판입니다. 3챕터 「분산」의 판들입니다.',

    page2H: '프리즘 판을 풀 때 더 생각할 것',
    page2Note: '풀린 판은 앞면을 푼 뒤의 판, 처음 판은 아무것도 돌리기 전의 판입니다.',
    concepts: [
      {
        h: '같은 프리즘도 오는 쪽에 따라 다르다',
        body: '프리즘에 흰 빛이 두 번 닿아도 두 번 다 갈라지는 것은 아닙니다. 꼭짓점이 향한 쪽으로 가던 흰 빛만 밑면으로 받아 갈라지고, 다른 쪽에서 온 흰 빛은 곧게 지나갑니다.',
        q: '풀린 3번 판에서 D4 프리즘에 흰 빛은 몇 번 닿나요? 그중 갈라지는 빛은 어느 쪽에서 오나요?',
        q2: '풀린 3번 판에서 D4만 처음 판 모양으로 되돌리고 나머지는 그대로 두면, F1과 E6 결정에는 각각 어떤 색이 닿나요? 두 결정은 켜질까요?',
        lines: 6,
      },
      {
        h: '갈라진 색이 다시 만나면',
        body: '노란 결정(△□)은 빨강과 초록이 모두 닿아야 켜지고, 한 색만 닿으면 꺼진 채입니다. 갈라진 색이 서로 다른 길을 돌아도 같은 결정에서 다시 만나면 함께 닿은 것입니다. 실제로도 빨간 빛과 초록 빛이 겹치면 노랗게 보입니다.',
        q: '풀린 1번 판에서 C1 노란 결정에 오는 빨강과 초록은 각각 어떤 길로 오나요?',
        q2: '풀린 1번 판에서 B1 거울만 처음 판 모양으로 되돌리면 C1 결정은 어떻게 되나요? 초록은 어디로 가나요?',
        lines: 6,
      },
      {
        h: '프리즘은 한쪽으로만 돌아간다',
        body: '프리즘은 한 번 돌릴 때 시계 방향으로 90도만 돌아가 꼭짓점이 위, 오른쪽, 아래, 왼쪽 순서로 바뀝니다. 반시계 방향으로 한 칸 돌리고 싶어도 시계 방향으로 세 번 돌려야 하고, 네 번 돌리면 처음으로 돌아옵니다.',
        q: '3번 판 D4 프리즘의 꼭짓점은 처음 판에서 어느 쪽이고 풀린 판에서 어느 쪽인가요? 시계 방향으로 몇 번 돌린 것일까요?',
        q2: '풀린 2번 판에서 E3 프리즘을 한 번만 돌리고 나머지는 그대로 두면 흰 빛은 어떻게 되나요? 세 결정은 켜질까요?',
        lines: 6,
      },
      {
        h: '프리즘이 둘일 때',
        body: '프리즘이 둘이면 흰 빛이 어느 프리즘에 어느 쪽으로 닿는지를 프리즘마다 따로 정해야 합니다. 한 프리즘은 밑면으로, 다른 프리즘은 옆면으로 받는 빛도 있습니다. 한 프리즘이 만든 색을 다른 프리즘이 그대로 통과시키기도 합니다.',
        q: '풀린 4번 판에서 F1 노란 결정에 닿는 빨강은 F2와 F3 중 어느 프리즘이, 초록은 어느 프리즘이 만들었나요?',
        q2: '풀린 4번 판에서 F3만 처음 판 모양으로 되돌리고 나머지는 그대로 두면, F1과 A1 결정에는 각각 어떤 색이 닿나요?',
        lines: 6,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 매일 새로 나오는 세 판의 오늘의 빛 퍼즐을 브라우저에서 바로 풀어 볼 수 있습니다. 프리즘이 나오는 판도 있습니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '프리즘과 흰 빛은 초중등 교육과정에 없는 교과 밖 심화 주제입니다. 바탕이 되는 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { white: '흰 빛', r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'C4 거울, C2 프리즘, B2 반투명 거울, B1 거울을 한 번씩 돌립니다.', path: 'F4에서 왼쪽으로 간 흰 빛이 E4, D4를 지나 C4 거울에서 위로 꺾이고, C3을 지나 C2 프리즘의 밑면으로 들어가 갈라집니다. 빨강은 곧게 위로 올라가 C1 결정에 닿습니다. 초록은 왼쪽으로 가 B2 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 A2에서 판 밖으로 나가고, 위로 꺾인 갈래는 B1 거울에서 오른쪽으로 꺾여 C1 결정에 닿아, 빨강과 합쳐 노랑이 됩니다. 파랑은 오른쪽으로 D2, E2를 지나 F2 결정에 닿습니다.' },
      { taps: 'E3 프리즘을 두 번, E5 반투명 거울, E6 거울, D5 거울을 한 번씩 돌립니다.', path: 'A3에서 오른쪽으로 간 흰 빛이 B3~D3을 지나 E3 프리즘의 밑면으로 들어가 갈라집니다. 빨강은 오른쪽 F3에서 판 밖으로 나갑니다. 초록은 위로 E2를 지나 E1 결정에 닿습니다. 파랑은 아래로 E4를 지나 E5 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 E6 거울에서 오른쪽으로 꺾여 F6 결정에 닿고, 왼쪽으로 꺾인 갈래는 D5 거울에서 위로 꺾여 D4, D3, D2를 지나 D1 결정에 닿습니다. D3에서는 흰 빛과 엇갈려 지나갑니다. 프리즘은 처음 판에서 꼭짓점이 왼쪽을 향했습니다.' },
      { taps: 'D4 프리즘을 세 번, E4 거울, D5 거울, D1 거울을 한 번씩 돌립니다.', path: 'A4에서 오른쪽으로 간 흰 빛이 D4 프리즘에 닿지만, 풀린 판에서 꼭짓점이 위라 옆면으로 들어와 갈라지지 않고 E4 거울에서 아래로 꺾여 E5 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 E6 흰 결정에 닿습니다. 꺾인 갈래는 D5 거울에서 위로 올라가 D4 밑면으로 들어가 갈라집니다. 빨강은 위로 D3, D2를 지나 D1 거울에서 오른쪽으로 꺾여 F1 결정에 닿습니다. 초록은 왼쪽으로 가 A4 광원에서 끝납니다. 파랑은 E4, E5로 돌아와 한 갈래는 E6에 닿고, 다른 갈래는 D5에서 다시 올라가 D4를 곧게 지나(색이 있는 빛) 빨강과 같은 길로 F1에 닿습니다. F1은 빨강+파랑으로 자홍입니다. 프리즘은 처음 판에서 꼭짓점이 오른쪽을 향했습니다.' },
      { taps: 'B3 거울, F3 프리즘, E3 반투명 거울, E4 거울을 한 번씩 돌립니다. F2 프리즘과 나머지 조각은 그대로 둡니다.', path: 'B6에서 위로 간 흰 빛이 B3 거울에서 오른쪽으로 꺾여 E3 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 F3 프리즘 밑면으로 들어가, 빨강은 판 밖으로 나가고 초록은 위로 F2를 곧게 지나 F1 결정에 닿습니다. 아래로 꺾인 갈래는 E4 거울에서 오른쪽으로 꺾여 F4 반투명 거울에 닿고, 위로 꺾인 갈래는 F3를 옆면으로 지나 F2 밑면으로 들어가 갈라져, 빨강이 F1에 닿아 초록과 합쳐 노랑이 됩니다. F3의 파랑은 F4, E4, E3을 거쳐 E1에서 왼쪽으로 꺾여 A1 결정에 닿습니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 두 번 닿습니다. 풀린 판에서 프리즘의 꼭짓점은 위쪽입니다. A4에서 오른쪽으로 오는 흰 빛은 옆면으로 들어와 그냥 지나가고, D5 거울에서 위로 올라오는 흰 빛이 밑면으로 들어와 갈라집니다. D4만 처음 판 모양(꼭짓점이 오른쪽)으로 되돌리면 흰 빛이 처음 오자마자 갈라집니다. F1에는 빨강과 초록이 닿아 노랑이 되고(파랑이 닿지 않아 자홍이 안 됩니다), E6에는 빨강만 닿아 흰색이 안 됩니다. 두 결정 모두 켜지지 않습니다.',
      '2. 빨강은 곧게 위로 올라가 C1에 닿습니다. 초록은 왼쪽으로 가다 B2 반투명 거울에서 위로 꺾이고, B1 거울에서 오른쪽으로 꺾여 C1에 닿습니다. B1만 처음 판 모양(「\\」)으로 되돌리면 B1 거울이 초록을 왼쪽 A1로 보내 판 밖으로 나가므로, C1은 빨강만 받아 노랑이 되지 못하고 꺼집니다.',
      '3. 처음 판에서는 오른쪽, 풀린 판에서는 위쪽입니다. 오른쪽에서 시계 방향으로 아래, 왼쪽, 위가 되므로 세 번 돌린 것입니다(반시계 방향으로 한 번 돌린 모양과 같습니다). 2번 판 E3 프리즘은 처음 판의 꼭짓점이 왼쪽이고 풀린 판은 오른쪽이라 두 번 돌립니다. 한 번만 돌리면 꼭짓점이 위를 향해 흰 빛이 옆면으로 들어오므로 갈라지지 않고 곧게 F3에서 판 밖으로 나가, 세 결정 모두 꺼집니다.',
      '4. 빨강은 F2 프리즘이, 초록은 F3 프리즘이 만듭니다. F3 프리즘의 초록이 위로 F2를 지나 F1에 오고, F4에서 위로 꺾인 흰 빛이 F3를 옆면으로 지나 F2 밑면으로 들어가 빨강이 F1로 갑니다. F3만 처음 판 모양(꼭짓점이 위)으로 되돌리면 F3에서 오른쪽으로 가던 흰 빛은 옆면으로 지나가고, F4에서 올라온 흰 빛이 F3에서 갈라집니다. 그래서 F1에는 빨강만, A1에는 초록만 닿아 두 결정 모두 꺼집니다.',
    ],
  },

  en: {
    pageTitle: 'Prism Practice: a printable worksheet on bringing split light back together',
    navLabel: 'Printable worksheet: Prism Practice',
    desc: 'A free printable worksheet where students trace split light as it meets again and mixes on four chapter 3 boards of PRISM, a light puzzle by A Driven, with mirrors and beam splitters before and after the prism. Black and white, with an answer key.',
    level: 'Ages 10 to 12 (extension)',
    meta: 'Ages 10 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four boards where light split by a prism is bent back by mirrors and meets again. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students turn the mirrors, beam splitters and prisms before and after the prism so each color reaches its own crystal. Yellow, magenta and white crystals need several colors at once, one board has two prisms, and two boards need a prism turned twice or three times. On the back, they think about a prism that meets white light twice, split colors that meet again, how many turns a prism needs, and boards with two prisms.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □, blue ○, and white light with all three). A yellow crystal is drawn △□ and a magenta crystal △○.',
      'In a real prism the light spreads into a continuous band, and every color bends the same way, red the least and blue and violet the most. The game replaces this with a simple rule: red, green and blue go straight, left and right. Prisms are an extension topic here (the UK KS3 Light waves topic, for ages 11 to 14, mentions white light and prisms), and the reflection behind them is taught in upper elementary science. It is easier after the “Prism Basics” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: dispersion',

    kicker: 'PRISM worksheet · Prism practice',
    title: 'Prism Practice',
    subtitle: 'Bend split light back with mirrors and bring it together',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'White light leaves the source (the box) the way its arrow points and goes straight until it meets something. Crossing beams do not disturb each other.',
      'A prism (the triangle with a thick side) splits white light only if the light, travelling toward the tip, enters through the thick base: red goes straight, green left, blue right (as seen facing the way the light travels). Colored light, or white light entering another side, passes straight through.',
      'Each tap turns a mirror, beam splitter or prism 90 degrees clockwise. Crystals and sources never move. A crystal lights when light of the color drawn inside it arrives; one with several shapes needs all those colors. Unneeded colors may leave the board.',
    ],
    legendH: 'Key',
    legend: { white: 'White light source', mirror: 'Mirror', splitter: 'Beam splitter', prism: 'Prism', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces to turn (write the number of turns if more than one) and draw the light from the source to the crystals in pencil, each prism color separately.',
    boards: [
      { name: 'Split, then meet again', goal: 'Light the yellow crystal (△□) on the top row and the blue crystal (○) at the right edge.', taps: 'Turn four pieces once each.', hint: 'White light leaves the right edge going left. Yellow needs red and green together. The beam splitter is left of the prism.' },
      { name: 'One blue beam, two crystals', goal: 'Light the green (□) and blue (○) crystals on the top row and the blue one (○) at bottom right.', taps: 'Prism twice, three pieces once (5 turns).', hint: 'White light leaves the left side going right. Two blue crystals share one blue beam. Red is not needed.' },
      { name: 'Light that meets the prism twice', goal: 'Light the magenta crystal (△○) at top right and the white crystal (△□○) on the bottom row.', taps: 'Prism three times, three pieces once (6 turns).', hint: 'White light goes left to right. On this board the starting prism already splits it. White needs unsplit white light.' },
      { name: 'Two prisms, one yellow crystal', goal: 'Light the blue crystal (○) at top left and the yellow crystal (△□) at top right.', taps: 'Turn four pieces once each.', hint: 'White light goes up from bottom left. Yellow gets one color from each prism. Two beam splitters are on the right.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 53, 67, 74 and 61 of the PRISM app, from chapter 3 “Disperse” (dispersion).',

    page2H: 'More to think about on prism boards',
    page2Note: 'Solved board = the board after you solve the front page. Starting board = before you turn anything.',
    concepts: [
      {
        h: 'The same prism, from different directions',
        body: 'White light can reach a prism twice without splitting both times. Only white light travelling toward the tip enters through the base and splits. White light from any other direction passes straight through.',
        q: 'On the solved board 3, how many times does white light reach the D4 prism? Which of them splits, and where does it come from?',
        q2: 'On the solved board 3, if only D4 is put back to its starting shape and everything else is left alone, what colors reach the crystals at F1 and E6? Do they light?',
        lines: 6,
      },
      {
        h: 'When split colors meet again',
        body: 'A yellow crystal (△□) lights only when red and green both arrive, and it stays dark if only one does. Split colors can go different ways and still meet on the same crystal, and then they arrive together. Real red and green light also look yellow when they overlap.',
        q: 'On the solved board 1, by which routes do the red and the green reach the yellow crystal at C1?',
        q2: 'On the solved board 1, if only the mirror in B1 is put back to its starting shape, what happens to the crystal at C1? Where does the green go?',
        lines: 6,
      },
      {
        h: 'A prism only turns one way',
        body: 'Each tap turns a prism 90 degrees clockwise, so its tip points up, right, down, then left. To turn it counterclockwise by one step you have to tap three times, and four taps bring it back to where it started.',
        q: 'On board 3, which way does the tip of the D4 prism point on the starting board, and which way on the solved board? How many clockwise turns is that?',
        q2: 'On the solved board 2, if the E3 prism is turned only once and everything else is left alone, what happens to the white light? Do the three crystals light?',
        lines: 6,
      },
      {
        h: 'When there are two prisms',
        body: 'With two prisms, you decide for each prism which way the white light reaches it. Some white light enters one prism through its base and another through its side. A color made by one prism may also pass straight through the other.',
        q: 'On the solved board 4, which prism, F2 or F3, makes the red that reaches the yellow crystal at F1, and which makes the green?',
        q2: 'On the solved board 4, if only F3 is put back to its starting shape and everything else is left alone, what colors reach the crystals at F1 and A1?',
        lines: 6,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play the daily light puzzle, a new set of three every day, right in the browser. Some boards have prisms.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prisms and white light are an extension topic. The reflection behind them is taught in upper elementary science.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { white: 'white', r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the mirror in C4, the prism in C2, the beam splitter in B2 and the mirror in B1 once each.', path: 'White light from F4 goes left, turns up at C4 and enters the base of the C2 prism. Red goes up to C1. Green goes left to the beam splitter in B2: the straight beam leaves at A2, the reflected beam turns right at B1 and reaches C1, joining the red to make yellow. Blue goes right to F2.' },
      { taps: 'Turn the prism in E3 twice, and the beam splitter in E5 and the mirrors in E6 and D5 once each.', path: 'White light going right from A3 enters the base of the prism in E3. Red leaves at F3 and green goes up to E1. Blue goes down to the beam splitter in E5: the straight beam turns right at E6 and reaches F6, the reflected beam turns up at D5, crosses the white light at D3 and reaches D1. Starting board: tip pointed left.' },
      { taps: 'Turn the prism in D4 three times, and the mirrors in E4, D5 and D1 once each.', path: 'White light going right from A4 meets the D4 prism, tip now up, so it passes a side unsplit, turns down at E4 and reaches the beam splitter in E5. The straight beam reaches the white crystal at E6. The reflected beam turns up at D5 and enters the base of D4. Red goes up, turns right at D1 and reaches F1. Green goes left and ends at the source in A4. Blue returns to E5: one part reaches E6, the other goes up through D4 (colored light does not split) and follows the red to F1, making magenta. Starting board: tip pointed right.' },
      { taps: 'Turn the mirror in B3, the prism in F3, the beam splitter in E3 and the mirror in E4 once each. Leave the prism in F2 alone.', path: 'White light from B6 turns right at B3 and reaches the beam splitter in E3. The straight beam enters the base of F3: red leaves the board, green goes up through F2 to F1. The reflected beam turns right at E4 to the beam splitter in F4, which sends a part up through the side of F3 into the base of F2: red reaches F1 and joins the green to make yellow. Blue from F3 loops back through F4, E4, E3 and along row 1 to A1.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. Twice. On the solved board the tip points up: white light from A4 going right enters a side and passes through, and white light coming up from the mirror in D5 enters the base and splits. If only D4 is put back to its starting shape (tip right), the white light splits the first time it arrives. F1 then gets red and green (yellow, not magenta, because no blue arrives) and E6 gets only red (not white). Neither crystal lights.',
      '2. Red goes straight up to C1. Green goes left, is reflected up at the beam splitter in B2, and turns right at the mirror in B1 to reach C1. If only B1 is put back to its starting shape (“\\”), it sends the green left to A1 and off the board, so C1 gets only red and stays dark.',
      '3. The tip points right on the starting board and up on the solved board: clockwise from right is down, left, up, so three turns (the same as one counterclockwise turn). On board 2 the E3 prism points left, then right, so two turns. Turned once, the tip points up, the white light enters a side and passes straight out at F3, so no crystal lights.',
      '4. F2 makes the red and F3 makes the green. The green from F3 goes up past F2 to F1, and the white light reflected up at F4 passes through the side of F3 and enters the base of F2, so its red goes to F1. If only F3 is put back to its starting shape (tip up), white light going right passes through F3 and the light coming up from F4 splits at F3 instead. F1 gets only red and A1 only green, so neither lights.',
    ],
  },
};

export default {
  slug: 'prism-practice',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-05',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    white: [53, 'F', 4],
    mirror: [53, 'C', 4],
    splitter: [53, 'B', 2],
    prism: [53, 'C', 2],
    crystal: [53, 'F', 2],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['white', 'r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'dispersion',
  text: TEXT,
};
