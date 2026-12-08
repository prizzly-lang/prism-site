/**
 * 학습지 A8 「프리즘 중급」(`/worksheets/prism-practice/`)의 판과 아홉 언어(ko·en·ja·zh-Hans·es·fr·id·de·pt-BR) 문구.
 * 시리즈 A(챕터 연습)의 여덟째 장: 3챕터 「분산」(프리즘) 중급. 그리는 쪽은 `worksheet-page.mjs`.
 * `worksheet-page.mjs`는 `text`에 있는 언어만 페이지를 만든다(`wsLangsOf`, `worksheetsIn`).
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
 * 2026-12-08: 사용자 요청(「빈 페이지 채워」)으로 ja·zh-Hans·es·fr을 더했다(용어·교육과정 문장은 prism-basics와 같게).
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 고정 문구·학년·교육과정·라이선스 문장은 prism-basics와 같게,
 *   독일어는 판 = Brett, 칸 = Feld(prism-basics를 따름).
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
      '실제 프리즘은 빛을 연속된 색띠로 펼치고, 모든 색이 같은 쪽으로 꺾이되 빨강이 가장 적게, 파랑과 보라가 가장 많이 꺾입니다. 게임은 이것을 빨강·초록·파랑 세 줄기가 곧게, 왼쪽, 오른쪽으로 나뉘는 규칙으로 단순하게 바꾼 것입니다. 프리즘과 흰 빛은 초중등 교육과정에 나오지 않는(고1 탐구 활동 정도) 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년([6과02-02] 관련)에서, 빛의 색을 더해 섞는 빛의 합성은 중학교([9과10-03] 관련)에서 배웁니다. 먼저 「프리즘 기초」를 풀었다면 더 쉽습니다.',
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
    curriculum: '프리즘과 흰 빛은 초중등 교육과정에 없는 교과 밖 심화 주제입니다. 바탕이 되는 반사는 초등 5~6학년([6과02-02] 관련)에서 배웁니다.',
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
      'In a real prism the light spreads into a continuous band, and every color bends the same way, red the least and blue and violet the most. The game replaces this with a simple rule: red, green and blue go straight, left and right. Prisms are an extension topic here (the UK KS3 curriculum mentions white light and prisms), and the reflection behind them is taught in upper elementary science. It is easier after the “Prism Basics” worksheet.',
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

  ja: {
    pageTitle: 'プリズム中級：分かれた光をもう一度集める学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：プリズム中級',
    desc: 'プリズムの前後に鏡とハーフミラーが置かれた第3章の4つの盤面で、分かれた光がふたたび出会って色が混ざる道を鉛筆でたどる無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。',
    level: '小学5・6年（発展）',
    meta: '小学5・6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      'プリズムで分かれた光が鏡を回ってふたたび出会う4つの盤面でつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、プリズムの前後の鏡とハーフミラーを回して、分かれた色をそれぞれの結晶へ送ります。黄色、マゼンタ、白の結晶はいくつかの色がいっしょに当たらないと灯りません。プリズムが2つある盤面や、プリズムを2回、3回回す盤面もあります。裏では、同じプリズムが白い光に2回出会うとき、分かれた色がふたたび出会うとき、プリズムを回す回数、プリズムが2つあるときについて考えます。',
      '白黒で印刷しても解けます。光の色は図形でも区別できます（赤△、緑□、青○、白い光は3つの図形すべて）。黄色の結晶は△□、マゼンタの結晶は△○でかかれています。',
      '本物のプリズムでは、光は切れ目のない色の帯に広がり、すべての色が同じ側へ曲がります。曲がり方は赤がいちばん小さく、青や紫がいちばん大きくなります。ゲームはこれを、赤・緑・青の3本がまっすぐ・左・右に分かれる規則に単純化しています。プリズムは発展的な内容で、光の反射や屈折は中学校1年「光と音」、もとになる反射は小学校3年「光と音の性質」につながります。先に「プリズム基礎」を解いておくと取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：光の分散',

    kicker: 'PRISM学習プリント · プリズム中級',
    title: 'プリズム中級',
    subtitle: '分かれた光を鏡で回してもう一度集める',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から小さな矢印の向きに白い光が出ます。光は何かに当たるまでまっすぐ進み、光どうしが交差してもじゃまし合いません。',
      'プリズム（太い辺のある三角形）は、とがった頂点の向きへ進む白い光を太い底面で受けたときだけ3色に分けます。赤はまっすぐ、緑は左へ、青は右へ進みます（左右は、光の進む向きを向いて立った人から見た向きです）。色のついた光や、ほかの面から入った白い光は、分かれずにまっすぐ通りぬけます。',
      '鏡、ハーフミラー、プリズムは1回回すごとに時計回りに90度回ります。結晶と光源は動きません。結晶（六角形）は中にかかれた色の光が当たると灯り、図形がいくつもかかれた結晶はその色がすべて当たると灯ります。いらない色は盤面の外へ出てもかまいません。',
    ],
    legendH: '記号',
    legend: { white: '白い光の光源', mirror: '鏡', splitter: 'ハーフミラー', prism: 'プリズム', crystal: '結晶', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み（何回も回すピースは回数も書き）、光源から結晶までの光の道を鉛筆でかきましょう。プリズムで分かれた色は、色ごとに分けてかきます。',
    boards: [
      { name: '分かれて、また出会う', goal: '白い光で、いちばん上の列の左から3番目の黄色の結晶（△□）と、右はしの上から2番目の青い結晶（○）を灯しましょう。', taps: 'ピース4つを1回ずつ回せば解けます。', hint: '白い光は右はしから左へ進みます。黄色の結晶は赤と緑の両方が当たらないと灯りません。ハーフミラーはプリズムのすぐ左にあります。' },
      { name: '青い1本を2つに', goal: '白い光で、いちばん上の列の緑の結晶（□）と青い結晶（○）、右下のすみの青い結晶（○）を灯しましょう。', taps: 'プリズムを2回、ほかのピース3つを1回ずつ回します（全部で5回）。', hint: '白い光は左のまん中から右へ進みます。青い結晶が2つあるので、青い光1本を2つに分けます。赤は使いません。' },
      { name: 'プリズムに2回出会う光', goal: '白い光で、右上のすみのマゼンタの結晶（△○）と、いちばん下の列の白い結晶（△□○）を灯しましょう。', taps: 'プリズムを3回、ほかのピース3つを1回ずつ回します（全部で6回）。', hint: '白い光は左から右へ進みます。この盤面では、はじめの盤面でも白い光がプリズムの底面にすぐ入って分かれます。白い結晶には分かれていない白い光を当てます。' },
      { name: 'プリズム2つ、黄色の結晶1つ', goal: '白い光で、左上のすみの青い結晶（○）と右上のすみの黄色の結晶（△□）を灯しましょう。', taps: 'ピース4つを1回ずつ回せば解けます。', hint: '白い光は下の左側から上へ進みます。プリズムが2つあり、黄色の結晶はプリズムごとに1色ずつ受けます。ハーフミラーは右側に2つあります。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの53、67、74、61面です。第3章「分散」の盤面です。',

    page2H: 'プリズムの盤面を解くときにもっと考えること',
    page2Note: '解けた盤面は表を解いたあとの盤面、はじめの盤面は何も回す前の盤面です。',
    concepts: [
      {
        h: '同じプリズムでも来る向きでちがう',
        body: 'プリズムに白い光が2回当たっても、2回とも分かれるとはかぎりません。頂点の向きへ進んできた白い光だけが底面から入って分かれ、ほかの向きから来た白い光はまっすぐ通りぬけます。',
        q: '解けた3番の盤面で、D4のプリズムに白い光は何回当たりますか？そのうち分かれる光はどちらから来ますか？',
        q2: '解けた3番の盤面で、D4だけをはじめの形にもどし、ほかはそのままにすると、F1とE6の結晶にはそれぞれ何色が当たりますか？2つの結晶は灯るでしょうか？',
        lines: 6,
      },
      {
        h: '分かれた色がふたたび出会うと',
        body: '黄色の結晶（△□）は赤と緑の両方が当たると灯り、1色だけでは消えたままです。分かれた色がちがう道を回っても、同じ結晶でふたたび出会えば、いっしょに当たったことになります。実際に、赤い光と緑の光が重なると黄色に見えます。',
        q: '解けた1番の盤面で、C1の黄色の結晶に来る赤と緑は、それぞれどんな道を通って来ますか？',
        q2: '解けた1番の盤面で、B1の鏡だけをはじめの形にもどすと、C1の結晶はどうなりますか？緑はどこへ行きますか？',
        lines: 6,
      },
      {
        h: 'プリズムは一方向にしか回らない',
        body: 'プリズムは1回で時計回りに90度だけ回り、頂点は上、右、下、左の順に変わります。反時計回りに1つ回したくても時計回りに3回回す必要があり、4回回すともとにもどります。',
        q: '3番の盤面のD4のプリズムの頂点は、はじめの盤面と解けた盤面でそれぞれどちらを向いていますか？時計回りに何回回したのでしょうか？',
        q2: '解けた2番の盤面で、E3のプリズムを1回だけ回し、ほかはそのままにすると、白い光はどうなりますか？3つの結晶は灯るでしょうか？',
        lines: 6,
      },
      {
        h: 'プリズムが2つあるとき',
        body: 'プリズムが2つあると、白い光がどのプリズムにどちら側から当たるかを、プリズムごとに考えます。一方のプリズムには底面から、もう一方には横の面から入る光もあります。一方のプリズムがつくった色を、もう一方がそのまま通すこともあります。',
        q: '解けた4番の盤面で、F1の黄色の結晶に当たる赤はF2とF3のどちらのプリズムが、緑はどちらのプリズムがつくりましたか？',
        q2: '解けた4番の盤面で、F3だけをはじめの形にもどし、ほかはそのままにすると、F1とA1の結晶にはそれぞれ何色が当たりますか？',
        lines: 6,
      },
    ],
    qrH: 'アプリなしでやってみる',
    qrBody: 'スマートフォンのカメラで読み取ると、毎日新しく出る3つの盤面の「今日の光パズル」をブラウザですぐに解けます。プリズムが出てくる盤面もあります。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'プリズムは発展的な内容です。光の反射や屈折は、中学校1年「光と音」や小学校3年「光と音の性質」につながります。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { white: '白い光', r: '赤', g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'C4の鏡、C2のプリズム、B2のハーフミラー、B1の鏡を1回ずつ回します。', path: 'F4から左へ進んだ白い光は、E4、D4を通ってC4の鏡で上へ曲がり、C3を通ってC2のプリズムの底面から入って分かれます。赤はまっすぐ上ってC1の結晶に当たります。緑は左へ進み、B2のハーフミラーで2本になります。まっすぐ進んだ光はA2で盤面の外へ出て、上へ曲がった光はB1の鏡で右へ曲がってC1の結晶に当たり、赤と合わさって黄色になります。青は右へ進んでD2、E2を通り、F2の結晶に当たります。' },
      { taps: 'E3のプリズムを2回、E5のハーフミラー、E6の鏡、D5の鏡を1回ずつ回します。', path: 'A3から右へ進んだ白い光は、B3〜D3を通ってE3のプリズムの底面から入り、分かれます。赤は右へ進んでF3で盤面の外へ出ます。緑は上へ進んでE2を通り、E1の結晶に当たります。青は下へ進んでE4を通り、E5のハーフミラーで2本になります。まっすぐ進んだ光はE6の鏡で右へ曲がってF6の結晶に当たり、左へ曲がった光はD5の鏡で上へ曲がってD4、D3、D2を通り、D1の結晶に当たります。D3では白い光と交差して通りぬけます。プリズムは、はじめの盤面では頂点が左を向いていました。' },
      { taps: 'D4のプリズムを3回、E4の鏡、D5の鏡、D1の鏡を1回ずつ回します。', path: 'A4から右へ進んだ白い光はD4のプリズムに当たりますが、解けた盤面では頂点が上なので横の面から入り、分かれずにE4の鏡で下へ曲がって、E5のハーフミラーで2本になります。まっすぐ進んだ光はE6の白い結晶に当たります。曲がった光はD5の鏡で上へ進み、D4の底面から入って分かれます。赤は上へ進んでD3、D2を通り、D1の鏡で右へ曲がってF1の結晶に当たります。緑は左へ進み、A4の光源で終わります。青はE4、E5へもどり、1本はE6に当たり、もう1本はD5からふたたび上ってD4をまっすぐ通り（色のついた光）、赤と同じ道でF1に当たります。F1は赤＋青でマゼンタです。プリズムは、はじめの盤面では頂点が右を向いていました。' },
      { taps: 'B3の鏡、F3のプリズム、E3のハーフミラー、E4の鏡を1回ずつ回します。F2のプリズムとほかのピースはそのままです。', path: 'B6から上へ進んだ白い光は、B3の鏡で右へ曲がり、E3のハーフミラーで2本になります。まっすぐ進んだ光はF3のプリズムの底面から入り、赤は盤面の外へ出て、緑は上へF2をまっすぐ通ってF1の結晶に当たります。下へ曲がった光はE4の鏡で右へ曲がってF4のハーフミラーに当たり、上へ曲がった光はF3を横の面から通ってF2の底面から入って分かれ、赤がF1に当たって緑と合わさり黄色になります。F3の青はF4、E4、E3を通り、E1で左へ曲がってA1の結晶に当たります。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 2回当たります。解けた盤面ではプリズムの頂点は上です。A4から右へ来る白い光は横の面から入ってそのまま通りぬけ、D5の鏡から上ってくる白い光が底面から入って分かれます。D4だけをはじめの形（頂点が右）にもどすと、白い光は最初に来たときにすぐ分かれます。F1には赤と緑が当たって黄色になり（青が当たらないのでマゼンタになりません）、E6には赤だけが当たって白になりません。2つの結晶はどちらも灯りません。',
      '2. 赤はまっすぐ上ってC1に当たります。緑は左へ進み、B2のハーフミラーで上へ曲がって、B1の鏡で右へ曲がってC1に当たります。B1だけをはじめの形（「\\」）にもどすと、B1の鏡が緑を左のA1へ送って盤面の外へ出すので、C1は赤しか受けられず、黄色にならずに消えたままです。',
      '3. はじめの盤面では右、解けた盤面では上です。右から時計回りに下、左、上となるので、3回回したことになります（反時計回りに1回回した形と同じです）。2番の盤面のE3のプリズムは、はじめの盤面の頂点が左、解けた盤面では右なので2回回します。1回だけ回すと頂点が上を向き、白い光が横の面から入るので分かれずにまっすぐF3から盤面の外へ出て、3つの結晶はすべて消えたままです。',
      '4. 赤はF2のプリズムが、緑はF3のプリズムがつくります。F3のプリズムの緑が上へF2を通ってF1に来て、F4で上へ曲がった白い光がF3を横の面から通りぬけ、F2の底面から入って赤がF1へ行きます。F3だけをはじめの形（頂点が上）にもどすと、F3で右へ進んでいた白い光は横の面から通りぬけ、F4から上ってきた白い光がF3で分かれます。そのため、F1には赤だけ、A1には緑だけが当たり、2つの結晶はどちらも灯りません。',
    ],
  },

  'zh-Hans': {
    pageTitle: '三棱镜进阶：把分开的光重新聚在一起的学习单（可打印）',
    navLabel: '可打印学习单：三棱镜进阶',
    desc: '在三棱镜前后放着镜子和半透镜的第 3 章 4 个盘面上，用铅笔追踪分开的光重新相遇、颜色混合的光路，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。',
    level: '小学五、六年级（拓展）',
    meta: '小学五、六年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这份学习单用 4 个盘面做成：三棱镜分开的光经过镜子绕回来，再次相遇。包括一张 A4（正反 2 页）和一页给老师用的答案。正面要转动三棱镜前后的镜子和半透镜，把分开的颜色送到各自的结晶。黄色、品红、白色结晶要几种颜色一起照到才会亮；有的盘面有两个三棱镜，有的要把三棱镜转两次、三次。反面思考同一个三棱镜两次遇到白光、分开的颜色再次相遇、三棱镜要转几次，以及有两个三棱镜的情况。',
      '黑白打印也能做。光的颜色还用图形区分（红 △、绿 □、蓝 ○，白光三个图形都有）。黄色结晶画成 △□，品红结晶画成 △○。',
      '真实的三棱镜会把光展开成连续的彩色光带，所有颜色都向同一侧偏折，红光偏折得最少，蓝光和紫光最多。游戏把它简化成红、绿、蓝三束分别直走、向左、向右的规则。白光经三棱镜分解成各种色光，对应初中物理八年级“光现象”中光的色散的内容；它所依据的光的反射，对应小学科学“光”的内容。先做过“三棱镜基础”再做会更容易。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：光的色散',

    kicker: 'PRISM 学习单 · 三棱镜进阶',
    title: '三棱镜进阶',
    subtitle: '用镜子把分开的光绕回来，重新聚在一起',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '白光从光源（方形盒子）沿小箭头的方向射出。光在碰到东西之前一直沿直线前进，光束交叉时互不干扰。',
      '三棱镜（有一条粗边的三角形）只有在朝尖顶方向前进的白光从粗底面射入时，才会把它分成三种颜色：红光直走，绿光向左，蓝光向右（左右是按面朝光前进方向站立的人来说的）。有颜色的光，或从其他面射入的白光，不会分开，直接穿过去。',
      '镜子、半透镜和三棱镜每转一次，就顺时针转 90 度。结晶和光源不能动。结晶（六边形）照到里面所画颜色的光就会亮；画着几个图形的结晶，要那几种颜色都照到才会亮。用不上的颜色射出盘面也没关系。',
    ],
    legendH: '图例',
    legend: { white: '白光光源', mirror: '镜子', splitter: '半透镜', prism: '三棱镜', crystal: '结晶', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件（要转几次的零件也写上次数），再用铅笔画出从光源到结晶的光路。三棱镜分出的颜色要按颜色分别画。',
    boards: [
      { name: '分开后再相遇', goal: '用白光点亮最上面一行左起第三格的黄色结晶（△□）和最右边一列第二行的蓝色结晶（○）。', taps: '4 个零件各转 1 次即可。', hint: '白光从最右边向左走。黄色结晶要红光和绿光都照到才会亮。半透镜就在三棱镜的左边。' },
      { name: '把一束蓝光分成两束', goal: '用白光点亮最上面一行的绿色结晶（□）和蓝色结晶（○），以及右下角的蓝色结晶（○）。', taps: '三棱镜转 2 次，另外 3 个零件各转 1 次（共 5 次）。', hint: '白光从左边中间向右走。有两个蓝色结晶，所以要把一束蓝光分成两束。用不上红光。' },
      { name: '两次遇到三棱镜的光', goal: '用白光点亮右上角的品红结晶（△○）和最下面一行的白色结晶（△□○）。', taps: '三棱镜转 3 次，另外 3 个零件各转 1 次（共 6 次）。', hint: '白光从左向右走。这个盘面即使在原来的盘面上，白光也会直接从三棱镜底面射入并分开。白色结晶要照到没有分开的白光。' },
      { name: '两个三棱镜，一个黄色结晶', goal: '用白光点亮左上角的蓝色结晶（○）和右上角的黄色结晶（△□）。', taps: '4 个零件各转 1 次即可。', hint: '白光从下方左侧向上走。有两个三棱镜，黄色结晶从每个三棱镜各接收一种颜色。右侧有两片半透镜。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 53、67、74、61 关，属于第 3 章“色散”。',

    page2H: '解三棱镜盘面时还要想一想',
    page2Note: '解开的盘面是做完正面之后的盘面，原来的盘面是什么都没转之前的盘面。',
    concepts: [
      {
        h: '同一个三棱镜，方向不同结果不同',
        body: '白光两次照到三棱镜，并不一定两次都分开。只有朝尖顶方向前进的白光从底面射入才会分开，从其他方向来的白光会直接穿过去。',
        q: '解开的第 3 题中，白光照到 D4 的三棱镜几次？其中会分开的光是从哪边来的？',
        q2: '解开的第 3 题中，如果只把 D4 转回原来的形状，其他不动，F1 和 E6 的结晶分别照到什么颜色？两个结晶会亮吗？',
        lines: 6,
      },
      {
        h: '分开的颜色再次相遇',
        body: '黄色结晶（△□）要红光和绿光都照到才会亮，只照到一种颜色就不亮。分开的颜色即使绕不同的路，只要在同一个结晶再次相遇，就算一起照到。实际上，红光和绿光叠在一起看起来也是黄色。',
        q: '解开的第 1 题中，照到 C1 黄色结晶的红光和绿光，分别走的是什么路？',
        q2: '解开的第 1 题中，如果只把 B1 的镜子转回原来的形状，C1 的结晶会怎样？绿光去了哪里？',
        lines: 6,
      },
      {
        h: '三棱镜只能朝一个方向转',
        body: '三棱镜每次只顺时针转 90 度，尖顶按上、右、下、左的顺序变化。想逆时针转一格，也得顺时针转 3 次；转 4 次就回到原样。',
        q: '第 3 题 D4 的三棱镜，尖顶在原来的盘面和解开的盘面分别朝哪边？顺时针转了几次？',
        q2: '解开的第 2 题中，如果 E3 的三棱镜只转 1 次，其他不动，白光会怎样？三个结晶会亮吗？',
        lines: 6,
      },
      {
        h: '有两个三棱镜时',
        body: '有两个三棱镜时，要分别想清楚白光从哪一侧照到哪个三棱镜。同一束光可能从一个三棱镜的底面射入，又从另一个的侧面射入。一个三棱镜造出的颜色，也可能直接穿过另一个三棱镜。',
        q: '解开的第 4 题中，照到 F1 黄色结晶的红光是 F2 和 F3 中哪个三棱镜造出的？绿光又是哪个？',
        q2: '解开的第 4 题中，如果只把 F3 转回原来的形状，其他不动，F1 和 A1 的结晶分别照到什么颜色？',
        lines: 6,
      },
    ],
    qrH: '不用应用也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩每天更新三个盘面的“每日光线谜题”，有些盘面会出现三棱镜。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '对应初中物理八年级“光现象”中光的色散的内容；它所依据的光的反射，对应小学科学“光”的内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { white: '白光', r: '红', g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: '把 C4 的镜子、C2 的三棱镜、B2 的半透镜、B1 的镜子各转 1 次。', path: '从 F4 向左的白光经过 E4、D4，在 C4 的镜子向上转，经过 C3，从 C2 的三棱镜底面射入并分开。红光直着向上，照到 C1 的结晶。绿光向左，在 B2 的半透镜分成两束：直走的一束在 A2 射出盘面，向上转的一束在 B1 的镜子向右转，照到 C1 的结晶，和红光合成黄色。蓝光向右经过 D2、E2，照到 F2 的结晶。' },
      { taps: '把 E3 的三棱镜转 2 次，E5 的半透镜、E6 的镜子、D5 的镜子各转 1 次。', path: '从 A3 向右的白光经过 B3 到 D3，从 E3 的三棱镜底面射入并分开。红光向右在 F3 射出盘面。绿光向上经过 E2，照到 E1 的结晶。蓝光向下经过 E4，在 E5 的半透镜分成两束：直走的一束在 E6 的镜子向右转，照到 F6 的结晶；向左转的一束在 D5 的镜子向上转，经过 D4、D3、D2，照到 D1 的结晶。在 D3 和白光交叉穿过。三棱镜在原来的盘面上尖顶朝左。' },
      { taps: '把 D4 的三棱镜转 3 次，E4、D5、D1 的镜子各转 1 次。', path: '从 A4 向右的白光照到 D4 的三棱镜，但解开的盘面上尖顶朝上，所以光从侧面射入，不会分开，在 E4 的镜子向下转，在 E5 的半透镜分成两束。直走的一束照到 E6 的白色结晶。转弯的一束在 D5 的镜子向上，从 D4 底面射入并分开。红光向上经过 D3、D2，在 D1 的镜子向右转，照到 F1 的结晶。绿光向左，到 A4 的光源为止。蓝光回到 E4、E5，一束照到 E6，另一束在 D5 再次向上，直接穿过 D4（有颜色的光），沿红光的路照到 F1。F1 是红+蓝，成为品红。三棱镜在原来的盘面上尖顶朝右。' },
      { taps: '把 B3 的镜子、F3 的三棱镜、E3 的半透镜、E4 的镜子各转 1 次。F2 的三棱镜和其他零件不动。', path: '从 B6 向上的白光在 B3 的镜子向右转，在 E3 的半透镜分成两束。直走的一束从 F3 的三棱镜底面射入：红光射出盘面，绿光向上直接穿过 F2，照到 F1 的结晶。向下转的一束在 E4 的镜子向右转，照到 F4 的半透镜；向上转的一束从侧面穿过 F3，从 F2 底面射入并分开，红光照到 F1，和绿光合成黄色。F3 的蓝光经过 F4、E4、E3，在 E1 向左转，照到 A1 的结晶。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 照到两次。解开的盘面上三棱镜尖顶朝上。从 A4 向右来的白光从侧面射入，直接穿过；从 D5 的镜子向上来的白光从底面射入并分开。如果只把 D4 转回原来的形状（尖顶朝右），白光第一次到达就会分开。F1 照到红光和绿光，成为黄色（没有蓝光，所以不是品红）；E6 只照到红光，不是白色。两个结晶都不亮。',
      '2. 红光直着向上照到 C1。绿光向左，在 B2 的半透镜向上转，再在 B1 的镜子向右转，照到 C1。如果只把 B1 转回原来的形状（「\\」），B1 的镜子会把绿光送向左边的 A1，射出盘面，C1 只照到红光，成不了黄色，不亮。',
      '3. 原来的盘面朝右，解开的盘面朝上。从右开始顺时针依次是下、左、上，所以转了 3 次（和逆时针转 1 次的形状相同）。第 2 题 E3 的三棱镜，原来尖顶朝左，解开后朝右，所以转 2 次。只转 1 次的话尖顶朝上，白光从侧面射入，不会分开，直接从 F3 射出盘面，三个结晶都不亮。',
      '4. 红光由 F2 的三棱镜造出，绿光由 F3 的三棱镜造出。F3 的绿光向上穿过 F2 到 F1；在 F4 向上转的白光从侧面穿过 F3，从 F2 底面射入，红光照到 F1。如果只把 F3 转回原来的形状（尖顶朝上），在 F3 向右走的白光会从侧面穿过，从 F4 向上来的白光改在 F3 分开。所以 F1 只照到红光，A1 只照到绿光，两个结晶都不亮。',
    ],
  },

  es: {
    pageTitle: 'Prisma intermedio: ficha imprimible para volver a reunir la luz separada',
    navLabel: 'Ficha imprimible: Prisma intermedio',
    desc: 'Ficha imprimible gratuita para seguir a lápiz cómo la luz separada vuelve a encontrarse y se mezcla, en cuatro tableros del capítulo 3 de PRISM, el juego de puzles de luz de A Driven, con espejos y espejos semitransparentes antes y después del prisma. Para imprimir en blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria (ampliación)',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + solucionario de 1 página · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros en los que la luz separada por un prisma vuelve gracias a los espejos y se encuentra de nuevo. Tiene una hoja A4 (2 caras) y un solucionario de una página para el profesorado. En el anverso giras los espejos y espejos semitransparentes de antes y después del prisma para que cada color llegue a su cristal. Los cristales amarillo, magenta y blanco necesitan varios colores a la vez; un tablero tiene dos prismas y en otros hay que girar un prisma dos o tres veces. En el reverso piensas en un prisma que recibe luz blanca dos veces, colores separados que se vuelven a encontrar, cuántas vueltas necesita un prisma y tableros con dos prismas.',
      'Se puede resolver en blanco y negro: cada color de luz también lleva una forma (rojo △, verde □, azul ○, y la luz blanca, las tres). El cristal amarillo se dibuja △□ y el magenta △○.',
      'En un prisma real la luz se abre en una banda continua de colores y todos se desvían hacia el mismo lado: el rojo es el que menos, y el azul y el violeta, los que más. El juego lo simplifica con una regla: rojo, verde y azul siguen recto, a la izquierda y a la derecha. Se relaciona con «la luz y sus propiedades» del 3.er ciclo de primaria (Conocimiento del Medio Natural, Social y Cultural: reflexión, refracción, descomposición de la luz blanca) y con Física y Química de ESO; el reparto en tres haces es un tema de ampliación. Es más fácil si antes has hecho la ficha «Prisma básico».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Solucionario en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Concepto: la dispersión de la luz',

    kicker: 'Ficha PRISM · Prisma, nivel intermedio',
    title: 'Prisma intermedio',
    subtitle: 'Devuelve con espejos la luz separada y reúnela',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz blanca sale de la fuente (el cuadrado) en la dirección de su flechita y sigue recta hasta que choca con algo. Los haces que se cruzan no se molestan.',
      'Un prisma (el triángulo con un lado grueso) solo separa la luz blanca si, yendo hacia la punta, entra por la base gruesa: el rojo sigue recto, el verde va a la izquierda y el azul a la derecha (para alguien que mira hacia donde va la luz). La luz de color, o la blanca que entra por otro lado, pasa recta.',
      'Cada toque gira un espejo, un espejo semitransparente o un prisma 90° en el sentido de las agujas del reloj. Cristales y fuentes no se mueven. Un cristal (hexágono) se enciende con luz del color dibujado dentro; si tiene varias formas, necesita todos esos colores. Los colores que sobran pueden salir del tablero.',
    ],
    legendH: 'Símbolos',
    legend: { white: 'Fuente de luz blanca', mirror: 'Espejo', splitter: 'Espejo semitransparente', prism: 'Prisma', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar (si es más de una vez, escribe cuántas) y dibuja a lápiz la luz desde la fuente hasta los cristales, cada color del prisma por separado.',
    boards: [
      { name: 'Separarse y volver a encontrarse', goal: 'Enciende el cristal amarillo (△□) de la fila de arriba y el cristal azul (○) del borde derecho.', taps: 'Gira cuatro piezas una vez cada una.', hint: 'La luz blanca sale del borde derecho hacia la izquierda. El amarillo necesita rojo y verde juntos. El espejo semitransparente está a la izquierda del prisma.' },
      { name: 'Un haz azul, dos cristales', goal: 'Enciende el cristal verde (□) y el azul (○) de la fila de arriba y el azul (○) de abajo a la derecha.', taps: 'El prisma dos veces, tres piezas una vez (5 toques).', hint: 'La luz blanca sale del lado izquierdo hacia la derecha. Dos cristales azules comparten un haz azul. El rojo no hace falta.' },
      { name: 'Luz que pasa dos veces por el prisma', goal: 'Enciende el cristal magenta (△○) de arriba a la derecha y el cristal blanco (△□○) de la fila de abajo.', taps: 'El prisma tres veces, tres piezas una vez (6 toques).', hint: 'La luz blanca va de izquierda a derecha. En este tablero el prisma ya la separa al principio. El blanco necesita luz blanca sin separar.' },
      { name: 'Dos prismas, un cristal amarillo', goal: 'Enciende el cristal azul (○) de arriba a la izquierda y el cristal amarillo (△□) de arriba a la derecha.', taps: 'Gira cuatro piezas una vez cada una.', hint: 'La luz blanca sube desde abajo a la izquierda. El amarillo recibe un color de cada prisma. Hay dos espejos semitransparentes a la derecha.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 53, 67, 74 y 61 de la app PRISM, del capítulo 3, «Disperse» (dispersar).',

    page2H: 'Más para pensar en los tableros con prisma',
    page2Note: 'Tablero resuelto = el tablero después de resolver el anverso. Tablero inicial = antes de girar nada.',
    concepts: [
      {
        h: 'El mismo prisma, desde distintos lados',
        body: 'La luz blanca puede llegar dos veces a un prisma sin separarse las dos veces. Solo la luz blanca que va hacia la punta entra por la base y se separa. La luz blanca que viene de cualquier otro lado pasa recta.',
        q: 'En el tablero 3 resuelto, ¿cuántas veces llega luz blanca al prisma D4? ¿Cuál de ellas se separa y de dónde viene?',
        q2: 'En el tablero 3 resuelto, si solo devuelves D4 a su forma inicial y dejas lo demás igual, ¿qué colores llegan a los cristales F1 y E6? ¿Se encienden?',
        lines: 6,
      },
      {
        h: 'Cuando los colores separados se reencuentran',
        body: 'Un cristal amarillo (△□) solo se enciende si le llegan el rojo y el verde, y se queda apagado si llega solo uno. Los colores separados pueden ir por caminos distintos y encontrarse en el mismo cristal; entonces llegan juntos. La luz roja y la verde reales también se ven amarillas al superponerse.',
        q: 'En el tablero 1 resuelto, ¿por qué caminos llegan el rojo y el verde al cristal amarillo C1?',
        q2: 'En el tablero 1 resuelto, si solo devuelves el espejo B1 a su forma inicial, ¿qué le pasa al cristal C1? ¿Adónde va el verde?',
        lines: 6,
      },
      {
        h: 'Un prisma solo gira en un sentido',
        body: 'Cada toque gira un prisma 90° en el sentido de las agujas del reloj, así que su punta mira arriba, a la derecha, abajo y a la izquierda. Para girarlo un paso en sentido contrario hay que tocarlo tres veces, y con cuatro toques vuelve a como estaba.',
        q: 'En el tablero 3, ¿hacia dónde apunta la punta del prisma D4 en el tablero inicial y en el resuelto? ¿Cuántos giros en el sentido de las agujas del reloj son?',
        q2: 'En el tablero 2 resuelto, si el prisma E3 se gira solo una vez y lo demás queda igual, ¿qué le pasa a la luz blanca? ¿Se encienden los tres cristales?',
        lines: 6,
      },
      {
        h: 'Cuando hay dos prismas',
        body: 'Con dos prismas, hay que ver para cada uno por qué lado le llega la luz blanca. Una misma luz blanca puede entrar en un prisma por la base y en el otro por un lado. Un color que sale de un prisma también puede atravesar el otro en línea recta.',
        q: 'En el tablero 4 resuelto, ¿qué prisma, F2 o F3, da el rojo que llega al cristal amarillo F1, y cuál da el verde?',
        q2: 'En el tablero 4 resuelto, si solo devuelves F3 a su forma inicial y dejas lo demás igual, ¿qué colores llegan a los cristales F1 y A1?',
        lines: 6,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz del día, tres tableros nuevos cada día. Hay tableros con prismas.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Los prismas son un tema de ampliación, en relación con «la luz y sus propiedades» de primaria y con Física y Química de ESO.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: { white: 'blanca', r: 'rojo', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gira una vez cada una: el espejo C4, el prisma C2, el espejo semitransparente B2 y el espejo B1.', path: 'La luz blanca va a la izquierda desde F4, sube en C4 y entra por la base del prisma C2. El rojo sube hasta C1. El verde va a la izquierda hasta el espejo semitransparente B2: el haz recto sale por A2 y el reflejado gira a la derecha en B1 y llega a C1, donde se une al rojo y da amarillo. El azul va a la derecha hasta F2.' },
      { taps: 'Gira el prisma E3 dos veces, y una vez el espejo semitransparente E5 y los espejos E6 y D5.', path: 'La luz blanca va a la derecha desde A3 y entra por la base del prisma E3. El rojo sale por F3 y el verde sube hasta E1. El azul baja hasta el espejo semitransparente E5: el haz recto gira a la derecha en E6 y llega a F6; el reflejado sube en D5, cruza la luz blanca en D3 y llega a D1. Tablero inicial: punta hacia la izquierda.' },
      { taps: 'Gira el prisma D4 tres veces, y una vez los espejos E4, D5 y D1.', path: 'La luz blanca va a la derecha desde A4 y llega al prisma D4, ahora con la punta arriba, así que entra por un lado sin separarse, baja en E4 y llega al espejo semitransparente E5. El haz recto llega al cristal blanco E6. El reflejado sube en D5 y entra por la base de D4. El rojo sube, gira a la derecha en D1 y llega a F1. El verde va a la izquierda y acaba en la fuente A4. El azul vuelve a E5: una parte llega a E6 y la otra sube atravesando D4 (la luz de color no se separa) y sigue al rojo hasta F1, donde da magenta. Tablero inicial: punta hacia la derecha.' },
      { taps: 'Gira una vez cada una: el espejo B3, el prisma F3, el espejo semitransparente E3 y el espejo E4. Deja el prisma F2 como está.', path: 'La luz blanca sube desde B6, gira a la derecha en B3 y llega al espejo semitransparente E3. El haz recto entra por la base de F3: el rojo sale del tablero y el verde sube atravesando F2 hasta F1. El reflejado gira a la derecha en E4 hacia el espejo semitransparente F4, que manda una parte hacia arriba por un lado de F3 hasta la base de F2: el rojo llega a F1 y se une al verde para dar amarillo. El azul de F3 vuelve por F4, E4, E3 y la fila 1 hasta A1.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Dos veces. En el tablero resuelto la punta mira arriba: la luz blanca que va a la derecha desde A4 entra por un lado y pasa, y la que sube desde el espejo D5 entra por la base y se separa. Si solo devuelves D4 a su forma inicial (punta a la derecha), la luz blanca se separa la primera vez que llega. Entonces a F1 le llegan rojo y verde (amarillo, no magenta, porque no llega azul) y a E6 solo rojo (no blanco). Ninguno se enciende.',
      '2. El rojo sube recto hasta C1. El verde va a la izquierda, sube en el espejo semitransparente B2 y gira a la derecha en el espejo B1 hasta C1. Si solo devuelves B1 a su forma inicial («\\»), manda el verde a la izquierda, hacia A1 y fuera del tablero, así que a C1 solo le llega rojo y se queda apagado.',
      '3. La punta mira a la derecha en el tablero inicial y arriba en el resuelto: desde la derecha, en el sentido de las agujas del reloj, vienen abajo, izquierda y arriba, así que son tres giros (lo mismo que un giro en sentido contrario). En el tablero 2, el prisma E3 apunta a la izquierda y luego a la derecha: dos giros. Con un solo giro la punta mira arriba, la luz blanca entra por un lado y sale recta por F3, así que no se enciende ningún cristal.',
      '4. F2 da el rojo y F3 el verde. El verde de F3 sube pasando F2 hasta F1, y la luz blanca que sube desde F4 atraviesa F3 por un lado y entra por la base de F2, así que su rojo va a F1. Si solo devuelves F3 a su forma inicial (punta arriba), la luz blanca que va a la derecha atraviesa F3 y la que sube desde F4 se separa en F3. A F1 solo le llega rojo y a A1 solo verde, así que ninguno se enciende.',
    ],
  },

  fr: {
    pageTitle: 'Prisme, niveau 2 : fiche à imprimer pour réunir la lumière séparée',
    navLabel: 'Fiche à imprimer : Prisme, niveau 2',
    desc: 'Fiche gratuite à imprimer pour suivre au crayon la lumière séparée qui se retrouve et se mélange, sur quatre plateaux du chapitre 3 de PRISM, le jeu de puzzles de lumière d’A Driven, avec des miroirs et des miroirs semi-réfléchissants avant et après le prisme. Pour impression en noir et blanc, avec corrigé.',
    level: 'CM2 et 6e (approfondissement)',
    meta: 'CM2 et 6e · 2 pages A4 + corrigé d’une page · Matériel : un crayon',
    intro: [
      'Une fiche faite de quatre plateaux où la lumière séparée par un prisme est renvoyée par des miroirs et se retrouve. Elle comprend une feuille A4 (recto verso) et un corrigé d’une page pour l’enseignant. Au recto, vous tournez les miroirs et miroirs semi-réfléchissants placés avant et après le prisme pour que chaque couleur atteigne son cristal. Les cristaux jaune, magenta et blanc demandent plusieurs couleurs à la fois ; un plateau a deux prismes, et sur d’autres il faut tourner un prisme deux ou trois fois. Au verso, vous réfléchissez à un prisme qui reçoit deux fois la lumière blanche, aux couleurs séparées qui se retrouvent, au nombre de tours d’un prisme et aux plateaux à deux prismes.',
      'Elle se résout en noir et blanc : chaque couleur de lumière porte aussi une forme (rouge △, vert □, bleu ○, et la lumière blanche les trois). Le cristal jaune est dessiné △□ et le cristal magenta △○.',
      'Dans un vrai prisme, la lumière s’étale en une bande continue de couleurs, toutes déviées du même côté : le rouge le moins, le bleu et le violet le plus. Le jeu simplifie cela par une règle : rouge, vert et bleu vont tout droit, à gauche et à droite. La dispersion de la lumière blanche par un prisme est au programme de seconde (« Ondes et signaux ») : ici, c’est un approfondissement, en lien avec la lumière en « Sciences et technologie » au cycle 3 (propagation rectiligne) et en physique-chimie au cycle 4 (lumière et couleurs). C’est plus facile après la fiche « Bases du prisme ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé expliqué →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : la dispersion de la lumière',

    kicker: 'Fiche PRISM · Prisme, niveau 2',
    title: 'Prisme, niveau 2',
    subtitle: 'Renvoyer la lumière séparée avec des miroirs et la réunir',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière blanche sort de la source (le carré) dans le sens de sa petite flèche et va tout droit jusqu’à ce qu’elle rencontre quelque chose. Les faisceaux qui se croisent ne se gênent pas.',
      'Un prisme (le triangle à un côté épais) ne sépare la lumière blanche que si, allant vers la pointe, elle entre par la base épaisse : le rouge va tout droit, le vert à gauche, le bleu à droite (pour quelqu’un qui regarde dans le sens de la lumière). La lumière colorée, ou la blanche entrant par un autre côté, passe tout droit.',
      'Chaque appui tourne un miroir, un miroir semi-réfléchissant ou un prisme de 90° dans le sens des aiguilles d’une montre. Les cristaux et les sources ne bougent pas. Un cristal (hexagone) s’allume quand la lumière de la couleur dessinée à l’intérieur l’atteint ; s’il porte plusieurs formes, il lui faut toutes ces couleurs. Les couleurs inutiles peuvent sortir du plateau.',
    ],
    legendH: 'Symboles',
    legend: { white: 'Source de lumière blanche', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', prism: 'Prisme', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner (notez le nombre de tours s’il y en a plusieurs) et tracez au crayon la lumière de la source aux cristaux, chaque couleur du prisme à part.',
    boards: [
      { name: 'Se séparer, puis se retrouver', goal: 'Allumez le cristal jaune (△□) de la rangée du haut et le cristal bleu (○) du bord droit.', taps: 'Tournez quatre pièces une fois chacune.', hint: 'La lumière blanche part du bord droit vers la gauche. Le jaune demande le rouge et le vert ensemble. Le miroir semi-réfléchissant est à gauche du prisme.' },
      { name: 'Un faisceau bleu, deux cristaux', goal: 'Allumez les cristaux vert (□) et bleu (○) de la rangée du haut et le bleu (○) en bas à droite.', taps: 'Le prisme deux fois, trois pièces une fois (5 tours).', hint: 'La lumière blanche part du côté gauche vers la droite. Deux cristaux bleus se partagent un faisceau bleu. Le rouge ne sert pas.' },
      { name: 'Une lumière qui rencontre deux fois le prisme', goal: 'Allumez le cristal magenta (△○) en haut à droite et le cristal blanc (△□○) de la rangée du bas.', taps: 'Le prisme trois fois, trois pièces une fois (6 tours).', hint: 'La lumière blanche va de gauche à droite. Sur ce plateau, le prisme la sépare déjà au départ. Le blanc demande une lumière blanche non séparée.' },
      { name: 'Deux prismes, un cristal jaune', goal: 'Allumez le cristal bleu (○) en haut à gauche et le cristal jaune (△□) en haut à droite.', taps: 'Tournez quatre pièces une fois chacune.', hint: 'La lumière blanche monte depuis le bas à gauche. Le jaune reçoit une couleur de chaque prisme. Deux miroirs semi-réfléchissants sont à droite.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 53, 67, 74 et 61 de l’app PRISM, du chapitre 3, « Disperse » (disperser).',

    page2H: 'Pour aller plus loin sur les plateaux à prisme',
    page2Note: 'Plateau résolu = le plateau une fois le recto résolu. Plateau de départ = avant de tourner quoi que ce soit.',
    concepts: [
      {
        h: 'Le même prisme, selon la direction',
        body: 'La lumière blanche peut atteindre deux fois un prisme sans se séparer les deux fois. Seule la lumière blanche qui va vers la pointe entre par la base et se sépare. Celle qui vient d’une autre direction passe tout droit.',
        q: 'Sur le plateau 3 résolu, combien de fois la lumière blanche atteint-elle le prisme D4 ? Laquelle se sépare, et d’où vient-elle ?',
        q2: 'Sur le plateau 3 résolu, si l’on remet seulement D4 dans sa position de départ sans rien changer d’autre, quelles couleurs atteignent les cristaux F1 et E6 ? S’allument-ils ?',
        lines: 6,
      },
      {
        h: 'Quand les couleurs séparées se retrouvent',
        body: 'Un cristal jaune (△□) ne s’allume que si le rouge et le vert l’atteignent tous les deux ; avec un seul, il reste éteint. Les couleurs séparées peuvent prendre des chemins différents et se retrouver sur le même cristal : elles arrivent alors ensemble. Une vraie lumière rouge et une verte superposées paraissent aussi jaunes.',
        q: 'Sur le plateau 1 résolu, par quels chemins le rouge et le vert arrivent-ils au cristal jaune C1 ?',
        q2: 'Sur le plateau 1 résolu, si l’on remet seulement le miroir B1 dans sa position de départ, que devient le cristal C1 ? Où va le vert ?',
        lines: 6,
      },
      {
        h: 'Un prisme ne tourne que dans un sens',
        body: 'Chaque appui tourne un prisme de 90° dans le sens des aiguilles d’une montre : sa pointe vise le haut, la droite, le bas puis la gauche. Pour le tourner d’un cran dans l’autre sens, il faut trois appuis, et quatre appuis le ramènent au départ.',
        q: 'Sur le plateau 3, vers où pointe le prisme D4 sur le plateau de départ, et sur le plateau résolu ? Combien de tours dans le sens des aiguilles d’une montre cela fait-il ?',
        q2: 'Sur le plateau 2 résolu, si l’on tourne le prisme E3 une seule fois sans rien changer d’autre, que devient la lumière blanche ? Les trois cristaux s’allument-ils ?',
        lines: 6,
      },
      {
        h: 'Quand il y a deux prismes',
        body: 'Avec deux prismes, il faut voir pour chacun par quel côté la lumière blanche l’atteint. Une lumière blanche peut entrer dans un prisme par la base et dans l’autre par un côté. Une couleur produite par un prisme peut aussi traverser l’autre tout droit.',
        q: 'Sur le plateau 4 résolu, quel prisme, F2 ou F3, produit le rouge qui atteint le cristal jaune F1, et lequel produit le vert ?',
        q2: 'Sur le plateau 4 résolu, si l’on remet seulement F3 dans sa position de départ sans rien changer d’autre, quelles couleurs atteignent les cristaux F1 et A1 ?',
        lines: 6,
      },
    ],
    qrH: 'Essayer sans l’app',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au puzzle de lumière du jour, trois nouveaux plateaux chaque jour. Certains plateaux ont des prismes.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Les prismes sont un approfondissement : la dispersion par un prisme est au programme de seconde.',
    license: 'CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé expliqué',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { white: 'blanche', r: 'rouge', g: 'vert', b: 'bleu', tap: 'nombre d’appuis' },
    answers: [
      { taps: 'Tournez une fois chacun : le miroir C4, le prisme C2, le miroir semi-réfléchissant B2 et le miroir B1.', path: 'La lumière blanche part de F4 vers la gauche, monte en C4 et entre par la base du prisme C2. Le rouge monte jusqu’à C1. Le vert part à gauche jusqu’au miroir semi-réfléchissant B2 : le faisceau droit sort en A2, le faisceau réfléchi tourne à droite en B1 et atteint C1, où il rejoint le rouge pour donner du jaune. Le bleu part à droite jusqu’à F2.' },
      { taps: 'Tournez le prisme E3 deux fois, et une fois le miroir semi-réfléchissant E5 et les miroirs E6 et D5.', path: 'La lumière blanche part de A3 vers la droite et entre par la base du prisme E3. Le rouge sort en F3 et le vert monte jusqu’à E1. Le bleu descend jusqu’au miroir semi-réfléchissant E5 : le faisceau droit tourne à droite en E6 et atteint F6 ; le réfléchi monte en D5, croise la lumière blanche en D3 et atteint D1. Plateau de départ : pointe vers la gauche.' },
      { taps: 'Tournez le prisme D4 trois fois, et une fois les miroirs E4, D5 et D1.', path: 'La lumière blanche part de A4 vers la droite et atteint le prisme D4, pointe désormais vers le haut : elle entre par un côté sans se séparer, descend en E4 et atteint le miroir semi-réfléchissant E5. Le faisceau droit atteint le cristal blanc E6. Le réfléchi monte en D5 et entre par la base de D4. Le rouge monte, tourne à droite en D1 et atteint F1. Le vert part à gauche et finit sur la source en A4. Le bleu revient en E5 : une partie atteint E6, l’autre monte à travers D4 (la lumière colorée ne se sépare pas) et suit le rouge jusqu’à F1, ce qui donne du magenta. Plateau de départ : pointe vers la droite.' },
      { taps: 'Tournez une fois chacun : le miroir B3, le prisme F3, le miroir semi-réfléchissant E3 et le miroir E4. Laissez le prisme F2 tel quel.', path: 'La lumière blanche part de B6, tourne à droite en B3 et atteint le miroir semi-réfléchissant E3. Le faisceau droit entre par la base de F3 : le rouge sort du plateau, le vert monte à travers F2 jusqu’à F1. Le réfléchi tourne à droite en E4 vers le miroir semi-réfléchissant F4, qui envoie une partie vers le haut par un côté de F3 jusqu’à la base de F2 : le rouge atteint F1 et rejoint le vert pour donner du jaune. Le bleu de F3 revient par F4, E4, E3 et la rangée 1 jusqu’à A1.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Deux fois. Sur le plateau résolu, la pointe est vers le haut : la lumière blanche qui part de A4 vers la droite entre par un côté et passe, et celle qui monte depuis le miroir D5 entre par la base et se sépare. Si l’on remet seulement D4 dans sa position de départ (pointe à droite), la lumière blanche se sépare dès sa première arrivée. F1 reçoit alors rouge et vert (jaune, pas magenta, faute de bleu) et E6 seulement du rouge (pas du blanc). Aucun ne s’allume.',
      '2. Le rouge monte tout droit jusqu’à C1. Le vert part à gauche, est renvoyé vers le haut par le miroir semi-réfléchissant B2, puis tourne à droite sur le miroir B1 pour atteindre C1. Si l’on remet seulement B1 dans sa position de départ (« \\ »), il envoie le vert à gauche vers A1, hors du plateau : C1 ne reçoit que du rouge et reste éteint.',
      '3. La pointe vise la droite sur le plateau de départ et le haut sur le plateau résolu : depuis la droite, dans le sens des aiguilles d’une montre, viennent le bas, la gauche et le haut, soit trois tours (comme un tour dans l’autre sens). Sur le plateau 2, le prisme E3 pointe à gauche puis à droite : deux tours. Avec un seul tour, la pointe vise le haut, la lumière blanche entre par un côté et sort tout droit en F3 : aucun cristal ne s’allume.',
      '4. F2 produit le rouge et F3 le vert. Le vert de F3 monte en passant F2 jusqu’à F1, et la lumière blanche renvoyée vers le haut en F4 traverse F3 par un côté et entre par la base de F2 : son rouge va en F1. Si l’on remet seulement F3 dans sa position de départ (pointe en haut), la lumière blanche qui va vers la droite traverse F3, et celle qui monte depuis F4 se sépare en F3. F1 ne reçoit que du rouge et A1 que du vert : aucun ne s’allume.',
    ],
  },

  id: {
    pageTitle: 'Prisma tingkat menengah: lembar kerja cetak untuk menyatukan kembali cahaya yang terurai',
    navLabel: 'Lembar kerja cetak: Prisma tingkat menengah',
    desc: 'Lembar kerja cetak gratis untuk menelusuri dengan pensil cahaya terurai yang bertemu lagi dan bercampur, pada empat papan bab 3 PRISM, permainan teka-teki cahaya dari A Driven, dengan cermin dan cermin setengah tembus sebelum dan sesudah prisma. Untuk cetak hitam putih, dengan kunci jawaban.',
    level: 'Kelas 5–6 SD (pengayaan)',
    meta: 'Kelas 5–6 SD · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Lembar kerja dari empat papan tempat cahaya yang diuraikan prisma dibelokkan kembali oleh cermin lalu bertemu lagi. Isinya satu lembar A4 (bolak-balik) dan kunci jawaban satu halaman untuk guru. Di halaman depan, kamu memutar cermin dan cermin setengah tembus sebelum dan sesudah prisma agar setiap warna sampai ke kristalnya sendiri. Kristal kuning, magenta, dan putih butuh beberapa warna sekaligus; satu papan punya dua prisma, dan di papan lain prisma harus diputar dua atau tiga kali. Di halaman belakang, kamu memikirkan prisma yang dua kali menerima cahaya putih, warna terurai yang bertemu lagi, berapa kali prisma perlu diputar, dan papan dengan dua prisma.',
      'Bisa dikerjakan dengan cetakan hitam putih: setiap warna cahaya juga ditandai bentuk (merah △, hijau □, biru ○, dan cahaya putih ketiganya). Kristal kuning digambar △□ dan kristal magenta △○.',
      'Pada prisma sungguhan, cahaya menyebar menjadi pita warna yang bersambung, dan semua warna dibelokkan ke arah yang sama: merah paling sedikit, biru dan ungu paling banyak. Permainan ini menyederhanakannya dengan satu aturan: merah, hijau, dan biru lurus, ke kiri, dan ke kanan. Topik ini berkaitan dengan materi cahaya pada IPA SD fase C dan IPA SMP fase D (Kurikulum Merdeka); pembagian menjadi tiga berkas adalah pengayaan. Akan lebih mudah jika kamu sudah mengerjakan lembar kerja “Dasar Prisma”.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: dispersi cahaya',

    kicker: 'Lembar kerja PRISM · Prisma tingkat menengah',
    title: 'Prisma tingkat menengah',
    subtitle: 'Belokkan cahaya terurai dengan cermin dan satukan lagi',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya putih keluar dari sumber cahaya (kotak) searah panah kecilnya dan bergerak lurus sampai menabrak sesuatu. Berkas yang bersilangan tidak saling mengganggu.',
      'Prisma (segitiga dengan satu sisi tebal) hanya menguraikan cahaya putih jika cahaya itu, yang bergerak ke arah ujung, masuk lewat alas tebal: merah lurus, hijau ke kiri, biru ke kanan (bagi orang yang menghadap ke arah gerak cahaya). Cahaya berwarna, atau cahaya putih yang masuk lewat sisi lain, lewat lurus.',
      'Setiap ketukan memutar cermin, cermin setengah tembus, atau prisma 90° searah jarum jam. Kristal dan sumber cahaya tidak bergerak. Kristal (segi enam) menyala saat cahaya dengan warna yang tergambar di dalamnya sampai; jika ada beberapa bentuk, semua warna itu harus sampai. Warna yang tidak diperlukan boleh keluar papan.',
    ],
    legendH: 'Simbol',
    legend: { white: 'Sumber cahaya putih', mirror: 'Cermin', splitter: 'Cermin setengah tembus', prism: 'Prisma', crystal: 'Kristal', r: 'merah', g: 'hijau', b: 'biru' },
    task: 'Lingkari kepingan yang harus diputar (tulis jumlah putarannya jika lebih dari sekali) dan gambar dengan pensil cahaya dari sumber ke kristal, setiap warna prisma secara terpisah.',
    boards: [
      { name: 'Terurai, lalu bertemu lagi', goal: 'Nyalakan kristal kuning (△□) di baris atas dan kristal biru (○) di tepi kanan.', taps: 'Putar empat kepingan masing-masing sekali.', hint: 'Cahaya putih keluar dari tepi kanan ke kiri. Kuning butuh merah dan hijau bersama. Cermin setengah tembus ada di kiri prisma.' },
      { name: 'Satu berkas biru, dua kristal', goal: 'Nyalakan kristal hijau (□) dan biru (○) di baris atas serta kristal biru (○) di kanan bawah.', taps: 'Prisma dua kali, tiga kepingan sekali (5 putaran).', hint: 'Cahaya putih keluar dari sisi kiri ke kanan. Dua kristal biru berbagi satu berkas biru. Merah tidak diperlukan.' },
      { name: 'Cahaya yang dua kali bertemu prisma', goal: 'Nyalakan kristal magenta (△○) di kanan atas dan kristal putih (△□○) di baris bawah.', taps: 'Prisma tiga kali, tiga kepingan sekali (6 putaran).', hint: 'Cahaya putih bergerak dari kiri ke kanan. Di papan ini prisma sudah menguraikannya sejak awal. Putih butuh cahaya putih yang tidak terurai.' },
      { name: 'Dua prisma, satu kristal kuning', goal: 'Nyalakan kristal biru (○) di kiri atas dan kristal kuning (△□) di kanan atas.', taps: 'Putar empat kepingan masing-masing sekali.', hint: 'Cahaya putih naik dari kiri bawah. Kuning mendapat satu warna dari setiap prisma. Ada dua cermin setengah tembus di kanan.' },
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 53, 67, 74, dan 61 di aplikasi PRISM, dari bab 3 “Disperse” (menguraikan).',

    page2H: 'Hal lain untuk dipikirkan di papan prisma',
    page2Note: 'Papan selesai = papan setelah halaman depan diselesaikan. Papan awal = sebelum apa pun diputar.',
    concepts: [
      {
        h: 'Prisma yang sama, dari arah berbeda',
        body: 'Cahaya putih bisa dua kali sampai ke prisma tanpa terurai dua-duanya. Hanya cahaya putih yang bergerak ke arah ujung yang masuk lewat alas dan terurai. Cahaya putih dari arah lain lewat lurus.',
        q: 'Pada papan 3 yang sudah selesai, berapa kali cahaya putih sampai ke prisma D4? Yang mana yang terurai, dan dari mana datangnya?',
        q2: 'Pada papan 3 yang sudah selesai, jika hanya D4 dikembalikan ke bentuk awalnya dan yang lain dibiarkan, warna apa yang sampai ke kristal F1 dan E6? Apakah menyala?',
        lines: 6,
      },
      {
        h: 'Saat warna terurai bertemu lagi',
        body: 'Kristal kuning (△□) hanya menyala jika merah dan hijau sama-sama sampai, dan tetap padam jika hanya satu. Warna terurai bisa menempuh jalan berbeda lalu bertemu di kristal yang sama; saat itu keduanya sampai bersama. Cahaya merah dan hijau sungguhan juga tampak kuning saat bertumpuk.',
        q: 'Pada papan 1 yang sudah selesai, lewat jalan mana merah dan hijau sampai ke kristal kuning C1?',
        q2: 'Pada papan 1 yang sudah selesai, jika hanya cermin B1 dikembalikan ke bentuk awalnya, apa yang terjadi pada kristal C1? Ke mana hijau pergi?',
        lines: 6,
      },
      {
        h: 'Prisma hanya berputar ke satu arah',
        body: 'Setiap ketukan memutar prisma 90° searah jarum jam, jadi ujungnya menghadap ke atas, kanan, bawah, lalu kiri. Untuk memutarnya satu langkah berlawanan arah jarum jam, kamu harus mengetuk tiga kali, dan empat ketukan mengembalikannya ke posisi awal.',
        q: 'Pada papan 3, ke mana ujung prisma D4 menghadap di papan awal, dan ke mana di papan yang sudah selesai? Berapa kali putaran searah jarum jam itu?',
        q2: 'Pada papan 2 yang sudah selesai, jika prisma E3 hanya diputar sekali dan yang lain dibiarkan, apa yang terjadi pada cahaya putih? Apakah ketiga kristal menyala?',
        lines: 6,
      },
      {
        h: 'Saat ada dua prisma',
        body: 'Dengan dua prisma, kamu harus menentukan untuk setiap prisma dari arah mana cahaya putih sampai. Ada cahaya putih yang masuk ke satu prisma lewat alas dan ke prisma lain lewat sisi. Warna yang dibuat satu prisma juga bisa lewat lurus menembus prisma lainnya.',
        q: 'Pada papan 4 yang sudah selesai, prisma mana, F2 atau F3, yang membuat merah yang sampai ke kristal kuning F1, dan mana yang membuat hijau?',
        q2: 'Pada papan 4 yang sudah selesai, jika hanya F3 dikembalikan ke bentuk awalnya dan yang lain dibiarkan, warna apa yang sampai ke kristal F1 dan A1?',
        lines: 6,
      },
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk memainkan teka-teki cahaya harian di peramban, tiga papan baru setiap hari. Ada papan dengan prisma.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prisma adalah topik pengayaan, berkaitan dengan materi cahaya di IPA SD dan SMP (Kurikulum Merdeka).',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Jawaban dan penjelasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada gambar jawaban',
    beamLegend: { white: 'putih', r: 'merah', g: 'hijau', b: 'biru', tap: 'jumlah ketukan' },
    answers: [
      { taps: 'Putar masing-masing sekali: cermin C4, prisma C2, cermin setengah tembus B2, dan cermin B1.', path: 'Cahaya putih dari F4 bergerak ke kiri, berbelok naik di C4, dan masuk lewat alas prisma C2. Merah naik ke C1. Hijau ke kiri sampai cermin setengah tembus B2: berkas lurus keluar di A2, berkas pantul berbelok ke kanan di B1 dan sampai ke C1, bergabung dengan merah menjadi kuning. Biru ke kanan sampai F2.' },
      { taps: 'Putar prisma E3 dua kali, serta cermin setengah tembus E5 dan cermin E6 dan D5 masing-masing sekali.', path: 'Cahaya putih dari A3 ke kanan masuk lewat alas prisma E3. Merah keluar di F3 dan hijau naik ke E1. Biru turun ke cermin setengah tembus E5: berkas lurus berbelok ke kanan di E6 dan sampai ke F6; berkas pantul naik di D5, bersilangan dengan cahaya putih di D3, dan sampai ke D1. Papan awal: ujung menghadap kiri.' },
      { taps: 'Putar prisma D4 tiga kali, serta cermin E4, D5, dan D1 masing-masing sekali.', path: 'Cahaya putih dari A4 ke kanan sampai ke prisma D4 yang kini ujungnya ke atas, jadi masuk lewat sisi tanpa terurai, berbelok turun di E4, dan sampai ke cermin setengah tembus E5. Berkas lurus sampai ke kristal putih E6. Berkas pantul naik di D5 dan masuk lewat alas D4. Merah naik, berbelok ke kanan di D1, dan sampai ke F1. Hijau ke kiri dan berakhir di sumber cahaya A4. Biru kembali ke E5: sebagian sampai ke E6, sebagian lagi naik menembus D4 (cahaya berwarna tidak terurai) dan mengikuti merah ke F1, menjadi magenta. Papan awal: ujung menghadap kanan.' },
      { taps: 'Putar masing-masing sekali: cermin B3, prisma F3, cermin setengah tembus E3, dan cermin E4. Biarkan prisma F2.', path: 'Cahaya putih dari B6 berbelok ke kanan di B3 dan sampai ke cermin setengah tembus E3. Berkas lurus masuk lewat alas F3: merah keluar papan, hijau naik menembus F2 ke F1. Berkas pantul berbelok ke kanan di E4 menuju cermin setengah tembus F4, yang mengirim sebagian ke atas lewat sisi F3 ke alas F2: merah sampai ke F1 dan bergabung dengan hijau menjadi kuning. Biru dari F3 berputar kembali lewat F4, E4, E3, dan baris 1 sampai A1.' },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Dua kali. Di papan yang sudah selesai ujungnya menghadap atas: cahaya putih dari A4 ke kanan masuk lewat sisi dan lewat saja, sedangkan cahaya putih yang naik dari cermin D5 masuk lewat alas dan terurai. Jika hanya D4 dikembalikan ke bentuk awalnya (ujung ke kanan), cahaya putih langsung terurai saat pertama kali tiba. F1 lalu mendapat merah dan hijau (kuning, bukan magenta, karena biru tidak sampai) dan E6 hanya merah (bukan putih). Tidak ada yang menyala.',
      '2. Merah naik lurus ke C1. Hijau ke kiri, dipantulkan ke atas oleh cermin setengah tembus B2, lalu berbelok ke kanan di cermin B1 sampai ke C1. Jika hanya B1 dikembalikan ke bentuk awalnya (“\\”), cermin itu mengirim hijau ke kiri ke A1 dan keluar papan, jadi C1 hanya mendapat merah dan tetap padam.',
      '3. Ujungnya menghadap kanan di papan awal dan atas di papan yang sudah selesai: dari kanan, searah jarum jam, berikutnya bawah, kiri, atas, jadi tiga putaran (sama dengan satu putaran berlawanan arah jarum jam). Di papan 2, prisma E3 menghadap kiri lalu kanan: dua putaran. Jika diputar sekali saja, ujungnya menghadap atas, cahaya putih masuk lewat sisi dan keluar lurus di F3, jadi tidak ada kristal yang menyala.',
      '4. F2 membuat merah dan F3 membuat hijau. Hijau dari F3 naik melewati F2 ke F1, dan cahaya putih yang dipantulkan ke atas di F4 lewat sisi F3 lalu masuk lewat alas F2, jadi merahnya pergi ke F1. Jika hanya F3 dikembalikan ke bentuk awalnya (ujung ke atas), cahaya putih yang bergerak ke kanan lewat saja di F3 dan cahaya yang naik dari F4 justru terurai di F3. F1 hanya mendapat merah dan A1 hanya hijau, jadi tidak ada yang menyala.',
    ],
  },

  de: {
    pageTitle: 'Prisma – Mittelstufe: Arbeitsblatt zum Ausdrucken, um zerlegtes Licht wieder zusammenzuführen',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Prisma – Mittelstufe',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken: Mit dem Bleistift verfolgst du, wie zerlegtes Licht wieder zusammentrifft und sich mischt – auf vier Brettern aus Kapitel 3 von PRISM, dem Lichträtsel von A Driven, mit Spiegeln und halbdurchlässigen Spiegeln vor und hinter dem Prisma. Für Schwarz-Weiß-Druck, mit Lösungen.',
    level: 'Klasse 5 und 6 (Vertiefung)',
    meta: 'Klasse 5 und 6 · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Ein Arbeitsblatt aus vier Brettern, auf denen Licht, das ein Prisma zerlegt hat, von Spiegeln umgelenkt wird und wieder zusammentrifft. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) und einer Lösungsseite für Lehrkräfte. Auf der Vorderseite drehst du die Spiegel und halbdurchlässigen Spiegel vor und hinter dem Prisma, bis jede Farbe ihren Kristall erreicht. Gelbe, magentafarbene und weiße Kristalle brauchen mehrere Farben zugleich; ein Brett hat zwei Prismen, auf anderen musst du ein Prisma zwei- oder dreimal drehen. Auf der Rückseite denkst du über ein Prisma nach, das zweimal weißes Licht empfängt, über zerlegte Farben, die sich wiedertreffen, über die Zahl der Drehungen eines Prismas und über Bretter mit zwei Prismen.',
      'Es funktioniert auch in Schwarz-Weiß: Jede Lichtfarbe hat auch eine Form (Rot △, Grün □, Blau ○, weißes Licht alle drei). Der gelbe Kristall ist als △□ gezeichnet, der magentafarbene als △○.',
      'In einem echten Prisma fächert sich das Licht zu einem durchgehenden Farbband auf, und alle Farben werden zur selben Seite gebrochen: Rot am wenigsten, Blau und Violett am stärksten. Das Spiel vereinfacht das zu einer Regel: Rot, Grün und Blau gehen geradeaus, nach links und nach rechts. Im Lehrplan steht das in Bezug zum Thema Licht im Sachunterricht der Grundschule und zur Optik im Physikunterricht der Sekundarstufe I (je nach Bundesland unterschiedlich); die Aufteilung in drei Strahlen ist eine Vertiefung. Leichter geht es nach dem Arbeitsblatt „Prisma-Grundlagen“.',
      'Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven).',
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen mit Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Jedes Prinzip genauer: der Leitfaden für Lehrkräfte',
    learnLink: 'Begriff: Dispersion des Lichts',

    kicker: 'PRISM-Arbeitsblatt · Prisma – Mittelstufe',
    title: 'Prisma – Mittelstufe',
    subtitle: 'Zerlegtes Licht mit Spiegeln umlenken und wieder vereinen',
    fields: ['Name', 'Klasse', 'Datum'],
    rulesH: 'So wird gespielt',
    rules: [
      'Weißes Licht verlässt die Lichtquelle (das Kästchen) in Pfeilrichtung und läuft geradeaus, bis es auf etwas trifft. Sich kreuzende Strahlen stören einander nicht.',
      'Ein Prisma (das Dreieck mit einer dicken Seite) zerlegt weißes Licht nur, wenn es in Richtung Spitze läuft und durch die dicke Grundseite eintritt: Rot geht geradeaus, Grün nach links, Blau nach rechts (in Laufrichtung des Lichts gesehen). Farbiges Licht oder weißes Licht, das durch eine andere Seite eintritt, geht geradeaus durch.',
      'Jedes Antippen dreht einen Spiegel, halbdurchlässigen Spiegel oder ein Prisma um 90° im Uhrzeigersinn. Kristalle und Lichtquellen bewegen sich nie. Ein Kristall (Sechseck) leuchtet, wenn Licht der eingezeichneten Farbe ankommt; mit mehreren Formen braucht er alle diese Farben. Unnötige Farben dürfen das Brett verlassen.',
    ],
    legendH: 'Zeichen',
    legend: { white: 'Weißlichtquelle', mirror: 'Spiegel', splitter: 'Halbdurchlässiger Spiegel', prism: 'Prisma', crystal: 'Kristall', r: 'Rot', g: 'Grün', b: 'Blau' },
    task: 'Kreise die Teile ein, die du drehen musst (bei mehreren Drehungen die Anzahl dazuschreiben), und zeichne mit Bleistift das Licht von der Quelle bis zu den Kristallen, jede Prismenfarbe einzeln.',
    boards: [
      { name: 'Zerlegt und wieder vereint', goal: 'Bring den gelben Kristall (△□) in der obersten Reihe und den blauen (○) am rechten Rand zum Leuchten.', taps: 'Drehe vier Teile je einmal.', hint: 'Weißes Licht startet am rechten Rand nach links. Gelb braucht Rot und Grün zusammen. Der halbdurchlässige Spiegel liegt links vom Prisma.' },
      { name: 'Ein blauer Strahl, zwei Kristalle', goal: 'Bring den grünen (□) und blauen (○) Kristall oben und den blauen (○) unten rechts zum Leuchten.', taps: 'Prisma zweimal, drei Teile einmal (5 Drehungen).', hint: 'Weißes Licht startet links nach rechts. Zwei blaue Kristalle teilen sich einen blauen Strahl. Rot wird nicht gebraucht.' },
      { name: 'Licht, das zweimal aufs Prisma trifft', goal: 'Bring den magentafarbenen Kristall (△○) oben rechts und den weißen (△□○) unten zum Leuchten.', taps: 'Prisma dreimal, drei Teile einmal (6 Drehungen).', hint: 'Weißes Licht läuft von links nach rechts. Hier zerlegt es das Prisma schon am Start. Weiß braucht unzerlegtes weißes Licht.' },
      { name: 'Zwei Prismen, ein gelber Kristall', goal: 'Bring den blauen Kristall (○) oben links und den gelben (△□) oben rechts zum Leuchten.', taps: 'Drehe vier Teile je einmal.', hint: 'Weißes Licht läuft von unten links nach oben. Gelb bekommt von jedem Prisma eine Farbe. Rechts liegen zwei halbdurchlässige Spiegel.' },
    ],
    answerLine: 'Gedrehte Bretter',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 53, 67, 74 und 61 der PRISM-App, aus Kapitel 3 „Disperse“ (zerstreuen).',

    page2H: 'Mehr zum Nachdenken über Prismenfelder',
    page2Note: 'Gelöstes Brett = das Brett nach der Vorderseite. Startbrett = bevor etwas gedreht wird.',
    concepts: [
      {
        h: 'Dasselbe Prisma, aus verschiedenen Richtungen',
        body: 'Weißes Licht kann ein Prisma zweimal erreichen, ohne beide Male zerlegt zu werden. Nur weißes Licht, das in Richtung Spitze läuft, tritt durch die Grundseite ein und wird zerlegt. Weißes Licht aus jeder anderen Richtung geht geradeaus durch.',
        q: 'Wie oft erreicht weißes Licht auf dem gelösten Brett 3 das Prisma D4? Welches davon wird zerlegt, und woher kommt es?',
        q2: 'Wenn auf dem gelösten Brett 3 nur D4 in seine Anfangsform zurückgedreht wird und alles andere bleibt: Welche Farben erreichen die Kristalle F1 und E6? Leuchten sie?',
        lines: 6,
      },
      {
        h: 'Wenn zerlegte Farben sich wiedertreffen',
        body: 'Ein gelber Kristall (△□) leuchtet nur, wenn Rot und Grün beide ankommen; kommt nur eine Farbe an, bleibt er dunkel. Zerlegte Farben können verschiedene Wege nehmen und sich am selben Kristall treffen – dann kommen sie zusammen an. Auch echtes rotes und grünes Licht wirkt gelb, wenn es sich überlagert.',
        q: 'Auf welchen Wegen erreichen Rot und Grün auf dem gelösten Brett 1 den gelben Kristall C1?',
        q2: 'Was passiert auf dem gelösten Brett 1 mit dem Kristall C1, wenn nur der Spiegel B1 in seine Anfangsform zurückgedreht wird? Wohin geht das Grün?',
        lines: 6,
      },
      {
        h: 'Ein Prisma dreht sich nur in eine Richtung',
        body: 'Jedes Antippen dreht ein Prisma um 90° im Uhrzeigersinn, seine Spitze zeigt also nach oben, rechts, unten, dann links. Um es einen Schritt gegen den Uhrzeigersinn zu drehen, musst du dreimal tippen, und nach viermal Tippen steht es wieder wie am Anfang.',
        q: 'Wohin zeigt auf Brett 3 die Spitze des Prismas D4 auf dem Startbrett und wohin auf dem gelösten Brett? Wie viele Drehungen im Uhrzeigersinn sind das?',
        q2: 'Was passiert auf dem gelösten Brett 2 mit dem weißen Licht, wenn das Prisma E3 nur einmal gedreht wird und alles andere bleibt? Leuchten die drei Kristalle?',
        lines: 6,
      },
      {
        h: 'Wenn es zwei Prismen gibt',
        body: 'Bei zwei Prismen musst du für jedes Prisma klären, von welcher Seite das weiße Licht kommt. Manches weiße Licht tritt in ein Prisma durch die Grundseite ein und in das andere durch eine Seite. Eine Farbe aus einem Prisma kann das andere auch geradeaus durchqueren.',
        q: 'Welches Prisma, F2 oder F3, erzeugt auf dem gelösten Brett 4 das Rot, das den gelben Kristall F1 erreicht, und welches das Grün?',
        q2: 'Wenn auf dem gelösten Brett 4 nur F3 in seine Anfangsform zurückgedreht wird und alles andere bleibt: Welche Farben erreichen die Kristalle F1 und A1?',
        lines: 6,
      },
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Mit der Handykamera scannen und das tägliche Lichträtsel direkt im Browser spielen – jeden Tag drei neue Bretter. Manche Bretter haben Prismen.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prismen sind ein Vertiefungsthema, in Bezug zum Thema Licht in Sachunterricht und Physik (Sekundarstufe I).',
    license: 'CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Das Licht in den Lösungsbildern',
    beamLegend: { white: 'Weiß', r: 'Rot', g: 'Grün', b: 'Blau', tap: 'Anzahl der Drehungen' },
    answers: [
      { taps: 'Drehe je einmal: den Spiegel C4, das Prisma C2, den halbdurchlässigen Spiegel B2 und den Spiegel B1.', path: 'Weißes Licht läuft von F4 nach links, wird in C4 nach oben gelenkt und tritt durch die Grundseite des Prismas C2 ein. Rot läuft nach oben zu C1. Grün läuft nach links zum halbdurchlässigen Spiegel B2: Der gerade Strahl verlässt das Brett bei A2, der reflektierte wird in B1 nach rechts gelenkt und erreicht C1, wo er mit Rot Gelb ergibt. Blau läuft nach rechts zu F2.' },
      { taps: 'Drehe das Prisma E3 zweimal und den halbdurchlässigen Spiegel E5 sowie die Spiegel E6 und D5 je einmal.', path: 'Weißes Licht läuft von A3 nach rechts und tritt durch die Grundseite des Prismas E3 ein. Rot verlässt das Brett bei F3, Grün läuft nach oben zu E1. Blau läuft nach unten zum halbdurchlässigen Spiegel E5: Der gerade Strahl wird in E6 nach rechts gelenkt und erreicht F6; der reflektierte wird in D5 nach oben gelenkt, kreuzt in D3 das weiße Licht und erreicht D1. Startbrett: Spitze nach links.' },
      { taps: 'Drehe das Prisma D4 dreimal und die Spiegel E4, D5 und D1 je einmal.', path: 'Weißes Licht läuft von A4 nach rechts zum Prisma D4, dessen Spitze jetzt nach oben zeigt; es tritt also unzerlegt durch eine Seite, wird in E4 nach unten gelenkt und erreicht den halbdurchlässigen Spiegel E5. Der gerade Strahl erreicht den weißen Kristall E6. Der reflektierte wird in D5 nach oben gelenkt und tritt durch die Grundseite von D4 ein. Rot läuft nach oben, wird in D1 nach rechts gelenkt und erreicht F1. Grün läuft nach links und endet an der Lichtquelle A4. Blau kehrt zu E5 zurück: Ein Teil erreicht E6, der andere läuft nach oben durch D4 (farbiges Licht wird nicht zerlegt) und folgt dem Rot zu F1 – das ergibt Magenta. Startbrett: Spitze nach rechts.' },
      { taps: 'Drehe je einmal: den Spiegel B3, das Prisma F3, den halbdurchlässigen Spiegel E3 und den Spiegel E4. Das Prisma F2 bleibt.', path: 'Weißes Licht läuft von B6 nach oben, wird in B3 nach rechts gelenkt und erreicht den halbdurchlässigen Spiegel E3. Der gerade Strahl tritt durch die Grundseite von F3 ein: Rot verlässt das Brett, Grün läuft nach oben durch F2 zu F1. Der reflektierte Strahl wird in E4 nach rechts zum halbdurchlässigen Spiegel F4 gelenkt, der einen Teil nach oben durch eine Seite von F3 in die Grundseite von F2 schickt: Rot erreicht F1 und ergibt mit Grün Gelb. Blau aus F3 läuft über F4, E4, E3 und Reihe 1 zurück bis A1.' },
    ],
    conceptAnswersH: 'Lösungen der Rückseite',
    conceptAnswers: [
      '1. Zweimal. Auf dem gelösten Brett zeigt die Spitze nach oben: Weißes Licht, das von A4 nach rechts läuft, tritt durch eine Seite ein und geht durch; weißes Licht, das vom Spiegel D5 nach oben kommt, tritt durch die Grundseite ein und wird zerlegt. Wird nur D4 in seine Anfangsform zurückgedreht (Spitze nach rechts), wird das weiße Licht schon beim ersten Ankommen zerlegt. F1 bekommt dann Rot und Grün (Gelb, nicht Magenta, weil kein Blau ankommt), E6 nur Rot (nicht Weiß). Keiner der beiden leuchtet.',
      '2. Rot läuft geradeaus nach oben zu C1. Grün läuft nach links, wird am halbdurchlässigen Spiegel B2 nach oben reflektiert und am Spiegel B1 nach rechts zu C1 gelenkt. Wird nur B1 in seine Anfangsform zurückgedreht („\\“), schickt er das Grün nach links zu A1 und aus dem Brett; C1 bekommt nur Rot und bleibt dunkel.',
      '3. Auf dem Startbrett zeigt die Spitze nach rechts, auf dem gelösten Brett nach oben: Von rechts aus folgen im Uhrzeigersinn unten, links, oben – also drei Drehungen (so viel wie eine Drehung gegen den Uhrzeigersinn). Auf Brett 2 zeigt das Prisma E3 erst nach links, dann nach rechts: zwei Drehungen. Nach nur einer Drehung zeigt die Spitze nach oben, das weiße Licht tritt durch eine Seite ein und verlässt das Brett geradeaus bei F3; kein Kristall leuchtet.',
      '4. F2 erzeugt das Rot, F3 das Grün. Das Grün aus F3 läuft nach oben an F2 vorbei zu F1, und das in F4 nach oben reflektierte weiße Licht geht durch eine Seite von F3 und tritt durch die Grundseite von F2 ein; dessen Rot geht zu F1. Wird nur F3 in seine Anfangsform zurückgedreht (Spitze nach oben), geht das nach rechts laufende weiße Licht durch F3, und das von F4 kommende wird stattdessen in F3 zerlegt. F1 bekommt nur Rot, A1 nur Grün; keiner leuchtet.',
    ],
  },

  'pt-BR': {
    pageTitle: 'Prisma intermediário: atividade para imprimir sobre reunir de novo a luz separada',
    navLabel: 'Atividade para imprimir: Prisma intermediário',
    desc: 'Atividade gratuita para imprimir em que você segue a lápis a luz separada que volta a se encontrar e se mistura, em quatro tabuleiros do capítulo 3 de PRISM, o jogo de quebra-cabeças de luz da A Driven, com espelhos e espelhos semitransparentes antes e depois do prisma. Para imprimir em preto e branco, com gabarito.',
    level: '5º e 6º ano (aprofundamento)',
    meta: '5º e 6º ano · 2 páginas A4 + gabarito de 1 página · Material: um lápis',
    intro: [
      'Atividade feita com quatro tabuleiros em que a luz separada por um prisma é desviada de volta por espelhos e se encontra de novo. Tem uma folha A4 (frente e verso) e um gabarito de uma página para o professor. Na frente, você gira os espelhos e espelhos semitransparentes antes e depois do prisma para que cada cor chegue ao seu cristal. Os cristais amarelo, magenta e branco precisam de várias cores ao mesmo tempo; um tabuleiro tem dois prismas, e em outros é preciso girar um prisma duas ou três vezes. No verso, você pensa em um prisma que recebe luz branca duas vezes, em cores separadas que se reencontram, em quantas voltas um prisma precisa e em tabuleiros com dois prismas.',
      'Dá para resolver em preto e branco: cada cor de luz também tem uma forma (vermelho △, verde □, azul ○, e a luz branca, as três). O cristal amarelo é desenhado △□ e o magenta △○.',
      'Num prisma de verdade, a luz se abre numa faixa contínua de cores, e todas se desviam para o mesmo lado: o vermelho é o que menos se desvia, e o azul e o violeta, os que mais. O jogo simplifica isso com uma regra: vermelho, verde e azul seguem reto, para a esquerda e para a direita. O tema se relaciona com os conteúdos sobre luz de Ciências nos anos iniciais e finais do Ensino Fundamental (BNCC); a divisão em três feixes é um aprofundamento. Fica mais fácil depois da atividade “Prisma básico”.',
      'Publicada com licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).',
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver respostas e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Cada princípio em detalhe: guia para professores',
    learnLink: 'Conceito: a dispersão da luz',

    kicker: 'Atividade PRISM · Prisma intermediário',
    title: 'Prisma intermediário',
    subtitle: 'Desvie com espelhos a luz separada e reúna-a de novo',
    fields: ['Nome', 'Turma', 'Data'],
    rulesH: 'Como jogar',
    rules: [
      'A luz branca sai da fonte de luz (o quadrado) no sentido da setinha e segue reto até encontrar algo. Feixes que se cruzam não se atrapalham.',
      'Um prisma (o triângulo com um lado grosso) só separa a luz branca se ela, indo em direção à ponta, entra pela base grossa: o vermelho segue reto, o verde vai para a esquerda e o azul para a direita (para quem olha no sentido em que a luz vai). A luz colorida, ou a branca que entra por outro lado, passa reto.',
      'Cada toque gira um espelho, um espelho semitransparente ou um prisma 90° no sentido horário. Cristais e fontes não se movem. Um cristal (hexágono) acende quando chega luz da cor desenhada dentro dele; se tiver várias formas, precisa de todas essas cores. As cores que sobram podem sair do tabuleiro.',
    ],
    legendH: 'Símbolos',
    legend: { white: 'Fonte de luz branca', mirror: 'Espelho', splitter: 'Espelho semitransparente', prism: 'Prisma', crystal: 'Cristal', r: 'vermelho', g: 'verde', b: 'azul' },
    task: 'Circule as peças que precisam girar (se for mais de uma vez, escreva quantas) e desenhe a lápis a luz da fonte até os cristais, cada cor do prisma separadamente.',
    boards: [
      { name: 'Separar e se reencontrar', goal: 'Acenda o cristal amarelo (△□) da fileira de cima e o cristal azul (○) da borda direita.', taps: 'Gire quatro peças uma vez cada.', hint: 'A luz branca sai da borda direita para a esquerda. O amarelo precisa de vermelho e verde juntos. O espelho semitransparente fica à esquerda do prisma.' },
      { name: 'Um feixe azul, dois cristais', goal: 'Acenda o cristal verde (□) e o azul (○) da fileira de cima e o azul (○) do canto inferior direito.', taps: 'O prisma duas vezes, três peças uma vez (5 toques).', hint: 'A luz branca sai do lado esquerdo para a direita. Dois cristais azuis dividem um feixe azul. O vermelho não é necessário.' },
      { name: 'Luz que encontra o prisma duas vezes', goal: 'Acenda o cristal magenta (△○) do canto superior direito e o cristal branco (△□○) da fileira de baixo.', taps: 'O prisma três vezes, três peças uma vez (6 toques).', hint: 'A luz branca vai da esquerda para a direita. Neste tabuleiro, o prisma já a separa no início. O branco precisa de luz branca não separada.' },
      { name: 'Dois prismas, um cristal amarelo', goal: 'Acenda o cristal azul (○) do canto superior esquerdo e o cristal amarelo (△□) do canto superior direito.', taps: 'Gire quatro peças uma vez cada.', hint: 'A luz branca sobe a partir do canto inferior esquerdo. O amarelo recebe uma cor de cada prisma. Há dois espelhos semitransparentes à direita.' },
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 53, 67, 74 e 61 do app PRISM, do capítulo 3, “Disperse” (dispersar).',

    page2H: 'Mais para pensar nos tabuleiros com prisma',
    page2Note: 'Tabuleiro resolvido = o tabuleiro depois de resolver a frente. Tabuleiro inicial = antes de girar qualquer peça.',
    concepts: [
      {
        h: 'O mesmo prisma, de direções diferentes',
        body: 'A luz branca pode chegar duas vezes a um prisma sem se separar nas duas. Só a luz branca que vai em direção à ponta entra pela base e se separa. A luz branca que vem de qualquer outra direção passa reto.',
        q: 'No tabuleiro 3 resolvido, quantas vezes a luz branca chega ao prisma D4? Qual delas se separa, e de onde ela vem?',
        q2: 'No tabuleiro 3 resolvido, se só D4 voltar à forma inicial e o resto ficar igual, que cores chegam aos cristais F1 e E6? Eles acendem?',
        lines: 6,
      },
      {
        h: 'Quando as cores separadas se reencontram',
        body: 'Um cristal amarelo (△□) só acende se o vermelho e o verde chegarem, e fica apagado se chegar só um. As cores separadas podem seguir caminhos diferentes e se encontrar no mesmo cristal; aí chegam juntas. Luz vermelha e verde de verdade também parecem amarelas quando se sobrepõem.',
        q: 'No tabuleiro 1 resolvido, por quais caminhos o vermelho e o verde chegam ao cristal amarelo C1?',
        q2: 'No tabuleiro 1 resolvido, se só o espelho B1 voltar à forma inicial, o que acontece com o cristal C1? Para onde vai o verde?',
        lines: 6,
      },
      {
        h: 'Um prisma só gira num sentido',
        body: 'Cada toque gira um prisma 90° no sentido horário, então a ponta aponta para cima, para a direita, para baixo e para a esquerda. Para girá-lo um passo no sentido anti-horário, é preciso tocar três vezes, e com quatro toques ele volta ao início.',
        q: 'No tabuleiro 3, para onde aponta a ponta do prisma D4 no tabuleiro inicial e no resolvido? Quantos giros no sentido horário são?',
        q2: 'No tabuleiro 2 resolvido, se o prisma E3 for girado só uma vez e o resto ficar igual, o que acontece com a luz branca? Os três cristais acendem?',
        lines: 6,
      },
      {
        h: 'Quando há dois prismas',
        body: 'Com dois prismas, é preciso ver para cada um por qual lado a luz branca chega. Uma luz branca pode entrar num prisma pela base e no outro por um lado. Uma cor que sai de um prisma também pode atravessar o outro em linha reta.',
        q: 'No tabuleiro 4 resolvido, qual prisma, F2 ou F3, produz o vermelho que chega ao cristal amarelo F1, e qual produz o verde?',
        q2: 'No tabuleiro 4 resolvido, se só F3 voltar à forma inicial e o resto ficar igual, que cores chegam aos cristais F1 e A1?',
        lines: 6,
      },
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, três tabuleiros novos todo dia. Alguns tabuleiros têm prismas.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Os prismas são um tema de aprofundamento, ligado ao estudo da luz em Ciências no Ensino Fundamental (BNCC).',
    license: 'CC BY-NC 4.0: você pode compartilhar e adaptar sem fins comerciais, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Respostas e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nos desenhos das respostas',
    beamLegend: { white: 'branca', r: 'vermelho', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gire uma vez cada: o espelho C4, o prisma C2, o espelho semitransparente B2 e o espelho B1.', path: 'A luz branca vai para a esquerda a partir de F4, sobe em C4 e entra pela base do prisma C2. O vermelho sobe até C1. O verde vai para a esquerda até o espelho semitransparente B2: o feixe reto sai por A2 e o refletido vira à direita em B1 e chega a C1, onde se junta ao vermelho e dá amarelo. O azul vai para a direita até F2.' },
      { taps: 'Gire o prisma E3 duas vezes, e uma vez o espelho semitransparente E5 e os espelhos E6 e D5.', path: 'A luz branca vai para a direita a partir de A3 e entra pela base do prisma E3. O vermelho sai por F3 e o verde sobe até E1. O azul desce até o espelho semitransparente E5: o feixe reto vira à direita em E6 e chega a F6; o refletido sobe em D5, cruza a luz branca em D3 e chega a D1. Tabuleiro inicial: ponta para a esquerda.' },
      { taps: 'Gire o prisma D4 três vezes, e uma vez os espelhos E4, D5 e D1.', path: 'A luz branca vai para a direita a partir de A4 e chega ao prisma D4, agora com a ponta para cima; então entra por um lado sem se separar, desce em E4 e chega ao espelho semitransparente E5. O feixe reto chega ao cristal branco E6. O refletido sobe em D5 e entra pela base de D4. O vermelho sobe, vira à direita em D1 e chega a F1. O verde vai para a esquerda e termina na fonte A4. O azul volta a E5: uma parte chega a E6 e a outra sobe atravessando D4 (a luz colorida não se separa) e segue o vermelho até F1, dando magenta. Tabuleiro inicial: ponta para a direita.' },
      { taps: 'Gire uma vez cada: o espelho B3, o prisma F3, o espelho semitransparente E3 e o espelho E4. Deixe o prisma F2 como está.', path: 'A luz branca sobe a partir de B6, vira à direita em B3 e chega ao espelho semitransparente E3. O feixe reto entra pela base de F3: o vermelho sai do tabuleiro e o verde sobe atravessando F2 até F1. O refletido vira à direita em E4 rumo ao espelho semitransparente F4, que manda uma parte para cima por um lado de F3 até a base de F2: o vermelho chega a F1 e se junta ao verde para dar amarelo. O azul de F3 volta por F4, E4, E3 e a fileira 1 até A1.' },
    ],
    conceptAnswersH: 'Respostas do verso',
    conceptAnswers: [
      '1. Duas vezes. No tabuleiro resolvido a ponta aponta para cima: a luz branca que vai para a direita a partir de A4 entra por um lado e passa, e a que sobe do espelho D5 entra pela base e se separa. Se só D4 voltar à forma inicial (ponta para a direita), a luz branca se separa logo na primeira vez que chega. Então F1 recebe vermelho e verde (amarelo, não magenta, porque não chega azul) e E6 só vermelho (não branco). Nenhum acende.',
      '2. O vermelho sobe reto até C1. O verde vai para a esquerda, é refletido para cima no espelho semitransparente B2 e vira à direita no espelho B1 até C1. Se só B1 voltar à forma inicial (“\\”), ele manda o verde para a esquerda, para A1 e para fora do tabuleiro, então C1 só recebe vermelho e fica apagado.',
      '3. A ponta aponta para a direita no tabuleiro inicial e para cima no resolvido: a partir da direita, no sentido horário, vêm baixo, esquerda e cima, então são três giros (o mesmo que um giro no sentido anti-horário). No tabuleiro 2, o prisma E3 aponta para a esquerda e depois para a direita: dois giros. Com um giro só, a ponta aponta para cima, a luz branca entra por um lado e sai reto por F3, então nenhum cristal acende.',
      '4. F2 produz o vermelho e F3 o verde. O verde de F3 sobe passando por F2 até F1, e a luz branca refletida para cima em F4 atravessa F3 por um lado e entra pela base de F2, então o vermelho dela vai para F1. Se só F3 voltar à forma inicial (ponta para cima), a luz branca que vai para a direita atravessa F3, e a que sobe de F4 se separa em F3. F1 só recebe vermelho e A1 só verde, então nenhum acende.',
    ],
  },
};

export default {
  slug: 'prism-practice',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-08',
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
