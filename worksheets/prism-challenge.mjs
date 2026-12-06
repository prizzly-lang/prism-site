/**
 * 학습지 A9 「프리즘 도전」(`/worksheets/prism-challenge/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 아홉째 장: 3챕터 「분산」(프리즘) 도전. 그리는 쪽은 `worksheet-page.mjs`.
 * 한국어·영어만 쓴다(`worksheet-page.mjs`는 `text`에 있는 언어만 페이지를 만든다: `wsLangsOf`, `worksheetsIn`).
 *
 * ## 판
 * 앱 85, 88, 89, 90번 판(3챕터, par 6·7·8·8, 모두 6×6, 광원은 모두 흰 빛). 이미 쓴 47·48·50·51(A7), 53·61·67·74(A8),
 * 49(path-of-light)는 뺐다. 3챕터 전체(47~90번)를 엔진(`src/engine/solver.ts`의 solve, countSolutions)으로 돌려 보니 모두
 * 정답이 하나뿐이고 탭 합이 par와 같다. 3챕터에서 프리즘이 둘인 판은 61번뿐(A8이 씀)이라 「프리즘이 둘」은 못 쓰고,
 * 대신 par가 큰 86~90번 중 반투명 거울이 둘인 88·89·90번과, 3챕터에서 벽과 반투명 거울이 함께 나오는 유일한 판 85번을 골랐다
 * (벽이 있는 판은 54·77·85번이고 54·77에는 반투명 거울이 없다).
 * prism 저장소 `tools/make-worksheet-boards.ts --sheet prism-challenge --site ../prism-site`가 판 그림을 그리고 유일성·par를
 * 다시 확인한다. 아래 길은 엔진(`src/engine/beam.ts`)의 규칙대로 탭을 적용해 칸별로 빛을 따라가 적었다(scratch의 추적
 * 스크립트, 2026-12-07). 「처음 판」은 아무것도 안 돌린 판, 「풀린 판」은 정답 탭을 모두 적용한 판.
 * 프리즘 규칙(`case 'prism'`): 흰 빛이 프리즘의 꼭짓점 방향과 같은 방향으로 가다 들어올 때(밑면으로 들어올 때)만 갈라진다.
 * 빨강은 곧게, 초록은 가는 방향의 왼쪽, 파랑은 오른쪽. 색이 있는 빛이나 다른 면으로 들어온 흰 빛은 그대로 지나간다.
 * 프리즘은 한 번에 시계 방향 90도(방향 4가지), 거울·반투명 거울은 두 가지 모양. 반투명 거울은 곧게 가는 줄기와 꺾이는 줄기를
 * 같은 색으로 낸다. 벽은 빛을 흡수한다. 결정은 닿은 색을 모아 그려진 색과 정확히 같을 때만 켜진다(다른 색이 더 닿아도 안 켜짐).
 *   85번(par 6, 오른쪽 F4에서 왼쪽으로, 결정 B1 초록·C6 흰·D6 빨강, 벽 B6): 처음 판은 C4 반투명 거울 「\」가 빛을 왼쪽 A4와
 *         위 C1로 보내 둘 다 판 밖. 돌리는 것은 C4(「\」→「/」), A4 거울(「\」→「/」), A5 거울(「/」→「\」), D5 거울(「/」→「\」)
 *         한 번씩과 B5 프리즘 두 번(꼭짓점 왼쪽 → 위 → 오른쪽). 풀린 판: 흰 빛이 E4, D4를 지나 C4 반투명 거울에서 둘이 된다.
 *         곧게 간 갈래는 B4를 지나 A4 거울에서 아래로, A5 거울에서 오른쪽으로 꺾여 B5 프리즘 밑면으로 들어가 갈라진다: 빨강은
 *         오른쪽 C5를 지나 D5 거울에서 아래로 D6 결정, 초록은 위로 B4, B3, B2를 지나 B1 결정, 파랑은 아래 B6 벽에서 끝.
 *         아래로 꺾인 갈래는 C5를 지나 C6 흰 결정(C5에서 빨강과 엇갈린다).
 *         뒷면 확인(엔진): B5만 처음 모양(꼭짓점 왼쪽)이면 흰 빛이 프리즘 옆면으로 지나 D5에서 D6에 닿아 D6은 흰 빛을 받고(빨강이
 *         아니라 꺼짐), C6만 켜지고 B1은 아무것도 못 받는다. 프리즘을 한 번만 돌려도(꼭짓점 위) 결정 셋 중 C6만 켜진다. C4만 처음
 *         모양이면 C6이 꺼진다. A4 또는 A5만 처음 모양이면 B1·D6이 꺼진다. D5만 처음 모양이면 D6이 꺼진다.
 *   88번(par 7, 아래 C6에서 위로, 결정 F1 파랑·A6 초록·E1 자홍): 처음 판은 C2 프리즘 꼭짓점이 오른쪽이라 흰 빛이 옆면으로
 *         지나 C1 반투명 거울 「\」에서 곧게 위로(판 밖), 꺾여 왼쪽 B1, A1(판 밖). 돌리는 것은 C2 프리즘 세 번(오른쪽 → 아래 →
 *         왼쪽 → 위), A2·E2·F2 거울과 C1 반투명 거울(모두 「\」→「/」) 한 번씩. 풀린 판: 흰 빛이 C5~C3을 지나 C2 프리즘 밑면으로
 *         들어가 갈라진다. 빨강은 위로 C1 반투명 거울에서 둘이 된다: 곧게 간 갈래는 판 밖, 오른쪽으로 꺾인 갈래는 D1을 지나 E1
 *         결정. 초록은 왼쪽 B2를 지나 A2 거울에서 아래로 A3~A5를 지나 A6 결정. 파랑은 오른쪽 D2를 지나 E2 반투명 거울에서 둘이
 *         된다: 곧게 간 갈래는 F2 거울에서 위로 F1 결정, 위로 꺾인 갈래는 E1 결정. E1은 빨강+파랑으로 자홍.
 *         뒷면 확인(엔진): C2만 처음 모양이면 흰 빛이 C1에서 E1로 꺾여 E1이 흰 빛을 받고 결정 셋 모두 꺼진다. E2만 처음 모양이면
 *         파랑이 곧게 F1은 켜지지만 꺾인 갈래가 아래로 가 판 밖으로 나가 E1은 빨강만 받아 꺼진다. C1만 처음 모양이면 E1은 파랑만
 *         받아 꺼진다. A2 또는 F2만 처음 모양이면 A6 또는 F1이 꺼진다.
 *   89번(par 8, 아래 E6에서 위로, 결정 C1 노랑·A1 흰): 처음 판은 E3 반투명 거울 「/」에서 곧게 간 갈래가 E2 프리즘(꼭짓점
 *         오른쪽)을 옆면으로 지나 E1 반투명 거울에서 판 밖, 꺾인 갈래는 F3에서 판 밖. 돌리는 것은 E3 반투명 거울(「/」→「\」),
 *         C3·C2·A2 거울(「/」→「\」), E1 반투명 거울(「/」→「\」) 한 번씩과 E2 프리즘 세 번(오른쪽 → 아래 → 왼쪽 → 위).
 *         풀린 판: 흰 빛이 E5, E4를 지나 E3 반투명 거울에서 둘이 된다. 곧게 간 갈래는 E2 프리즘 밑면으로 들어가 갈라진다: 빨강은
 *         위로 E1 반투명 거울에서 둘이 되어 곧게 간 갈래는 판 밖, 왼쪽으로 꺾인 갈래는 D1을 지나 C1 결정. 초록은 왼쪽 D2를 지나
 *         C2 거울에서 위로 C1 결정(C1은 빨강+초록으로 노랑). 파랑은 오른쪽 F2에서 판 밖. 왼쪽으로 꺾인 흰 갈래는 D3을 지나 C3
 *         거울에서 위로, C2 거울에서 왼쪽으로(C2를 초록과 같이 씀), B2를 지나 A2 거울에서 위로 A1 흰 결정.
 *         뒷면 확인(엔진): C2만 처음 모양이면 C1은 빨강만 받고 A1은 아무것도 못 받는다. E2만 처음 모양이면 갈라지지 않은 흰 빛이
 *         C1과 A1 둘 다에 닿아 A1만 켜진다(C1은 흰 빛이라 노랑이 못 됨). 프리즘을 한 번이나 두 번만 돌려도 같다. E1만 처음 모양이면
 *         C1은 초록만 받아 꺼진다. C3 또는 A2만 처음 모양이면 A1이 꺼진다. E3만 처음 모양이면 A1이 꺼진다.
 *   90번(par 8, 위 B1에서 아래로, 결정 D1 파랑·D6 흰): 처음 판은 B4 거울 「/」가 빛을 왼쪽 A4로 보내 판 밖. 돌리는 것은 B4,
 *         D4(반투명), E4(반투명), E6, F4 (모두 「/」→「\」) 한 번씩과 F6 프리즘 세 번(왼쪽 → 위 → 오른쪽 → 아래). 풀린 판: 흰 빛이
 *         B2, B3을 지나 B4 거울에서 오른쪽으로, C4를 지나 D4 반투명 거울에서 둘이 된다. 아래로 꺾인 갈래는 D5를 지나 D6 흰
 *         결정. 곧게 간 갈래는 E4 반투명 거울에서 또 둘이 된다: 곧게 간 갈래는 F4 거울에서 아래로 F5를 지나 F6 프리즘 밑면으로
 *         들어가 갈라진다(빨강은 아래, 초록은 오른쪽으로 판 밖). 파랑은 왼쪽 E6 거울에서 위로 E5를 지나 E4 반투명 거울에서 둘이 된다:
 *         곧게 위로 간 갈래는 E3~E1에서 판 밖, 왼쪽으로 꺾인 갈래는 D4 반투명 거울(두 번째 만남)에서 또 둘이 된다. 위로 꺾인
 *         갈래는 D3, D2를 지나 D1 파란 결정, 곧게 왼쪽으로 간 갈래는 C4를 지나 B4 거울에서 위로 B3, B2를 지나 B1 광원에서 끝난다.
 *         E4에서 아래로 꺾인 흰 갈래는 E5를 지나 E6 거울에서 오른쪽으로 F6 프리즘을 옆면으로(꼭짓점 아래) 지나 판 밖.
 *         뒷면 확인(엔진): D4만 처음 모양이면 D1은 흰 빛, D6은 파랑을 받아(서로 바뀜) 둘 다 꺼진다. F6을 한 번 돌리거나 두 번만
 *         돌리면 D1이 파랑을 못 받아 꺼진다. B4만 처음 모양이면 둘 다 꺼지고, E4·E6·F4 중 하나만 처음 모양이어도 D1이 꺼진다.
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
 * 가격. 꺾임 각도 숫자. 굴절·굴절률(게임이 다루지 않는다). 프리즘 둘(3챕터에 쓸 판이 없다). 판 이름·풀이·뒷면 문항은 A7·A8과
 * 다르게 새로 썼다(뒷면 개념: 결정에 다른 색이 더 닿으면 꺼짐과 벽에 막히는 색, 한 색을 반투명 거울로 둘로 나눠 자홍에 보태기,
 * 한 거울을 두 빛줄기가 함께 씀, 한 반투명 거울이 두 줄기를 한 번씩 만남).
 * 「푸는 방법」 구조, 과제 문장 구조, QR, 라이선스 문장은 공통 틀. QR은 체험판에 프리즘이 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 * 일본어·중국어·스페인어·프랑스어는 만들지 않았다(이 학습지는 ko·en만).
 */

const BOARDS = [
  { id: 85, chapter: 3, taps: { C4: 1, A4: 1, A5: 1, D5: 1, B5: 2 } },
  { id: 88, chapter: 3, taps: { C2: 3, A2: 1, E2: 1, F2: 1, C1: 1 } },
  { id: 89, chapter: 3, taps: { E3: 1, C3: 1, C2: 1, E2: 3, E1: 1, A2: 1 } },
  { id: 90, chapter: 3, taps: { B4: 1, D4: 1, E4: 1, E6: 1, F4: 1, F6: 3 } },
];

const TEXT = {
  ko: {
    pageTitle: '프리즘 도전: 벽과 반투명 거울 사이로 색 보내기 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 프리즘 도전',
    desc: '돌려야 할 조각이 여섯 개에서 여덟 개까지 늘어난 3챕터 판 네 개에서, 프리즘이 만든 색을 반투명 거울과 벽 사이로 끝까지 따라가 결정에 보내는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM의 판들입니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년 (교과 밖 심화)',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '프리즘이 나오는 3챕터 판 중에서 돌려야 할 조각이 여섯 개에서 여덟 개로 늘어난 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 벽이 프리즘 곁에 있는 판, 자홍 결정에 빨강과 파랑이 다른 길로 오는 판, 흰 결정과 노란 결정을 함께 밝히는 판, 한 반투명 거울이 서로 다른 두 빛을 다뤄야 하는 판을 풉니다. 뒷면에서는 결정에 다른 색이 더 닿을 때, 한 색을 둘로 나눠 쓸 때, 두 빛줄기가 한 거울을 함께 쓸 때, 한 반투명 거울이 두 줄기를 한 번씩 만날 때를 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □, 파랑 ○, 흰 빛은 세 도형 모두). 노란 결정은 △□, 자홍 결정은 △○로 그려져 있습니다.',
      '실제 프리즘은 빛을 연속된 색띠로 펼치고, 빨강은 가장 조금, 파랑과 보라는 가장 많이 꺾입니다. 게임은 이를 빨강·초록·파랑 세 줄기가 곧게, 왼쪽, 오른쪽으로 나뉘는 규칙으로 단순하게 바꾼 것입니다. 프리즘과 흰 빛은 초중등 교육과정에 없는(고1 탐구 활동 정도) 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」 단원([6과02-02] 관련)에서, 색을 더해 섞는 빛의 합성은 중학교([9과10-03] 관련)에서 배웁니다. 「프리즘 중급」을 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 분산',

    kicker: 'PRISM 학습지 · 프리즘 도전',
    title: '프리즘 도전',
    subtitle: '벽과 반투명 거울을 지나 색마다 제 결정 찾아 주기',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(작은 화살표가 달린 네모 상자)에서 흰 빛이 화살표 쪽으로 나갑니다. 빛은 무언가에 닿을 때까지 곧게 가고, 엇갈려 지나가는 빛줄기끼리는 서로 영향을 주지 않습니다. 빗금 친 네모는 벽이고, 벽이나 광원에 닿은 빛은 거기서 끝납니다.',
      '프리즘(굵은 면이 한쪽에 있는 삼각형)은 뾰족한 꼭짓점이 가리키는 쪽으로 가던 흰 빛이 굵은 밑면으로 들어올 때만 빛을 세 색으로 나눕니다. 빨강은 계속 곧게, 초록은 왼쪽으로, 파랑은 오른쪽으로 나갑니다(왼쪽·오른쪽은 빛이 가는 쪽을 보고 선 사람 기준입니다). 이미 색이 있는 빛이나 옆면으로 들어온 흰 빛은 나뉘지 않고 그대로 지나갑니다.',
      '거울은 빛을 90도 꺾고, 반투명 거울(선이 두 줄인 조각)은 같은 색의 두 줄기, 곧게 가는 줄기와 꺾이는 줄기로 나눕니다. 거울, 반투명 거울, 프리즘은 한 번 돌릴 때마다 시계 방향으로 90도 돌아가고, 광원·결정·벽은 움직이지 않습니다. 결정(육각형)은 안에 그려진 색이 모두 닿고 다른 색은 닿지 않을 때 켜집니다. 쓰지 않는 색은 판 밖으로 나가도 괜찮습니다.',
    ],
    legendH: '기호',
    legend: { white: '흰 빛 광원', mirror: '거울', splitter: '반투명 거울', prism: '프리즘', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고(여러 번 돌리는 조각은 횟수도 적고), 광원에서 결정까지 빛의 길을 연필로 그리세요. 프리즘에서 갈라진 색과 반투명 거울에서 나뉜 줄기는 따로따로 그립니다.',
    boards: [
      { name: '벽 곁의 프리즘', goal: '흰 빛으로 맨 윗줄 왼쪽에서 둘째 칸의 초록 결정(□)과 맨 아랫줄의 흰 결정(△□○), 빨간 결정(△)을 밝히세요.', taps: '프리즘을 두 번, 다른 조각 넷을 한 번씩 돌립니다(모두 6번).', hint: '흰 빛은 오른쪽 끝에서 왼쪽으로 나갑니다. 프리즘 바로 아래 칸이 벽입니다. 흰 결정에는 갈라지지 않은 흰 빛을 보내 보고, 빨간 결정에는 빨강만 닿아야 합니다.' },
      { name: '파랑으로 자홍 보태기', goal: '흰 빛으로 오른쪽 위 구석의 파란 결정(○), 맨 윗줄 오른쪽에서 둘째 칸의 자홍 결정(△○), 왼쪽 아래 구석의 초록 결정(□)을 밝히세요.', taps: '프리즘을 세 번, 다른 조각 넷을 한 번씩 돌립니다(모두 7번).', hint: '흰 빛은 아래쪽 왼쪽에서 셋째 칸에서 위로 올라갑니다. 자홍 결정은 빨강과 파랑이 모두 닿아야 켜집니다. 반투명 거울은 둘 다 위쪽 두 줄에 있습니다.' },
      { name: '흰 빛은 그대로, 나머지는 갈라서', goal: '흰 빛으로 맨 윗줄 왼쪽에서 셋째 칸의 노란 결정(△□)과 왼쪽 위 구석의 흰 결정(△□○)을 밝히세요.', taps: '프리즘을 세 번, 다른 조각 다섯을 한 번씩 돌립니다(모두 8번).', hint: '흰 빛은 아래쪽 오른쪽에서 둘째 칸에서 위로 올라갑니다. 흰 결정에는 갈라지지 않은 흰 빛이, 노란 결정에는 프리즘이 만든 빨강과 초록이 닿아야 합니다. 반투명 거울은 둘 다 E열에 있습니다.' },
      { name: '파랑이 되돌아오는 길', goal: '흰 빛으로 맨 윗줄 왼쪽에서 넷째 칸의 파란 결정(○)과 맨 아랫줄 왼쪽에서 넷째 칸의 흰 결정(△□○)을 밝히세요.', taps: '프리즘을 세 번, 다른 조각 다섯을 한 번씩 돌립니다(모두 8번).', hint: '흰 빛은 맨 윗줄 왼쪽에서 둘째 칸에서 아래로 내려옵니다. 반투명 거울 둘은 넷째 줄에 있습니다. 파랑은 프리즘에서 나온 뒤 거울로 방향을 바꿔 위로 올라가 파란 결정을 찾아야 합니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 85, 88, 89, 90번 판입니다. 3챕터 「분산」의 판들입니다.',

    page2H: '프리즘 판을 풀 때 더 생각할 것',
    page2Note: '풀린 판은 앞면을 푼 뒤의 판, 처음 판은 아무것도 돌리기 전의 판입니다.',
    concepts: [
      {
        h: '다른 색이 같이 닿으면 켜지지 않는다',
        body: '결정은 그려진 색이 닿을 때가 아니라 그려진 색과 똑같은 색이 닿을 때 켜집니다. 빨간 결정에 흰 빛이 닿으면 빨강이 들어 있어도 켜지지 않습니다. 프리즘이 만든 색 중 쓰지 않는 색은 판 밖, 벽, 광원에서 끝나게 해야 합니다.',
        q: '풀린 1번 판에서 프리즘이 만든 파랑은 어디에서 끝나나요? 빨강과 초록은 각각 어느 결정에 닿나요?',
        q2: '풀린 1번 판에서 B5 프리즘만 처음 판 모양(꼭짓점이 왼쪽)으로 되돌리면 C6과 D6 결정에는 각각 어떤 색이 닿나요? 켜지는 결정은 어느 것인가요?',
        lines: 6,
      },
      {
        h: '한 색을 둘로 나눠 쓰기',
        body: '반투명 거울은 색이 있는 빛도 같은 색의 두 줄기로 나눕니다. 프리즘이 만든 파랑 한 줄기를 나누어 한 줄기는 파란 결정으로, 다른 줄기는 자홍 결정으로 보내 빨강과 만나게 할 수 있습니다.',
        q: '풀린 2번 판에서 E2 반투명 거울에는 어떤 색이 닿나요? 거기서 나뉜 두 줄기는 각각 어느 결정으로 가나요?',
        q2: '풀린 2번 판에서 E2만 처음 판 모양으로 되돌리면 F1과 E1 결정에는 각각 어떤 색이 닿나요? 두 결정은 켜질까요?',
        lines: 6,
      },
      {
        h: '한 거울을 두 빛줄기가 함께 쓴다',
        body: '거울 한 장이 한 줄기만 맡는 것은 아닙니다. 서로 다른 방향에서 온 두 줄기가 한 거울에 닿으면 각각 따로 꺾입니다. 그래서 그 거울을 돌릴 때는 지나가는 줄기를 모두 따져야 합니다.',
        q: '풀린 3번 판에서 C2 거울에는 어떤 빛 두 줄기가 닿나요? 각각 어느 쪽에서 와서 어느 쪽으로 꺾이나요?',
        q2: '풀린 3번 판에서 C2만 처음 판 모양으로 되돌리면 C1과 A1 결정에는 각각 어떤 색이 닿나요?',
        lines: 6,
      },
      {
        h: '한 반투명 거울이 두 번 일한다',
        body: '반투명 거울 한 장에 빛이 두 번 닿을 수도 있습니다. 처음에는 흰 빛이, 나중에는 되돌아온 색이 닿으면 두 번 모두 곧게 가는 줄기와 꺾이는 줄기로 나뉩니다.',
        q: '풀린 4번 판에서 D4 반투명 거울에는 빛이 몇 번 닿나요? 각각 어떤 색이고, 나뉜 줄기는 어디로 가나요?',
        q2: '풀린 4번 판에서 D4만 처음 판 모양으로 되돌리면 D1과 D6 결정에는 각각 어떤 색이 닿나요? 켜질까요?',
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
      { taps: 'C4 반투명 거울, A4 거울, A5 거울, D5 거울을 한 번씩, B5 프리즘을 두 번 돌립니다.', path: 'F4에서 왼쪽으로 간 흰 빛이 E4, D4를 지나 C4 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 B4를 지나 A4 거울에서 아래로, A5 거울에서 오른쪽으로 꺾여 B5 프리즘 밑면으로 들어가 갈라집니다. 빨강은 오른쪽으로 C5를 지나 D5 거울에서 아래로 꺾여 D6 결정에 닿습니다. 초록은 위로 B4, B3, B2를 지나 B1 결정에 닿습니다. 파랑은 아래로 가 B6 벽에서 끝납니다. C4에서 아래로 꺾인 흰 갈래는 C5를 지나(빨강과 엇갈려) C6 흰 결정에 닿습니다. 프리즘은 처음 판에서 꼭짓점이 왼쪽을 향했습니다.' },
      { taps: 'C2 프리즘을 세 번, A2 거울, E2 반투명 거울, F2 거울, C1 반투명 거울을 한 번씩 돌립니다.', path: 'C6에서 위로 간 흰 빛이 C5, C4, C3을 지나 C2 프리즘 밑면으로 들어가 갈라집니다. 빨강은 위로 올라가 C1 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 판 밖으로 나가고, 오른쪽으로 꺾인 갈래는 D1을 지나 E1 결정에 닿습니다. 초록은 왼쪽으로 B2를 지나 A2 거울에서 아래로 꺾여 A3, A4, A5를 지나 A6 결정에 닿습니다. 파랑은 오른쪽으로 D2를 지나 E2 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 F2 거울에서 위로 꺾여 F1 결정에 닿고, 위로 꺾인 갈래는 E1 결정에 닿습니다. E1은 빨강과 파랑이 닿아 자홍입니다. 프리즘은 처음 판에서 꼭짓점이 오른쪽을 향했습니다.' },
      { taps: 'E2 프리즘을 세 번, E3 반투명 거울, C3 거울, C2 거울, E1 반투명 거울, A2 거울을 한 번씩 돌립니다.', path: 'E6에서 위로 간 흰 빛이 E5, E4를 지나 E3 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 E2 프리즘 밑면으로 들어가 갈라집니다. 빨강은 위로 E1 반투명 거울에서 둘이 되어, 곧게 간 갈래는 판 밖으로 나가고 왼쪽으로 꺾인 갈래는 D1을 지나 C1 결정에 닿습니다. 초록은 왼쪽으로 D2를 지나 C2 거울에서 위로 꺾여 C1 결정에 닿아, 빨강과 합쳐 노랑이 됩니다. 파랑은 오른쪽 F2에서 판 밖으로 나갑니다. E3에서 왼쪽으로 꺾인 흰 갈래는 D3을 지나 C3 거울에서 위로, C2 거울에서 왼쪽으로 꺾이고(C2는 초록도 쓰는 거울입니다), B2를 지나 A2 거울에서 위로 꺾여 A1 흰 결정에 닿습니다. 프리즘은 처음 판에서 꼭짓점이 오른쪽을 향했습니다.' },
      { taps: 'F6 프리즘을 세 번, B4 거울, D4 반투명 거울, E4 반투명 거울, E6 거울, F4 거울을 한 번씩 돌립니다.', path: 'B1에서 아래로 간 흰 빛이 B2, B3을 지나 B4 거울에서 오른쪽으로 꺾여 C4를 지나 D4 반투명 거울에서 둘이 됩니다. 아래로 꺾인 갈래는 D5를 지나 D6 흰 결정에 닿습니다. 곧게 간 갈래는 E4 반투명 거울에서 또 둘이 됩니다. 곧게 간 갈래는 F4 거울에서 아래로 꺾여 F5를 지나 F6 프리즘 밑면으로 들어가 갈라지고, 빨강은 아래로, 초록은 오른쪽으로 판 밖으로 나갑니다. 파랑은 왼쪽으로 E6 거울에서 위로 꺾여 E5를 지나 E4 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 E3, E2, E1에서 판 밖으로 나가고, 왼쪽으로 꺾인 갈래는 D4 반투명 거울에서 다시 둘이 됩니다. 위로 꺾인 갈래는 D3, D2를 지나 D1 파란 결정에 닿고, 곧게 간 갈래는 C4를 지나 B4 거울에서 위로 꺾여 B1 광원에서 끝납니다. E4에서 아래로 꺾인 흰 갈래는 E5를 지나 E6 거울에서 오른쪽으로 꺾여 F6 프리즘의 옆면으로 지나 판 밖으로 나갑니다. 프리즘은 처음 판에서 꼭짓점이 왼쪽을 향했습니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 파랑은 아래로 가 B6 벽에서 끝납니다. 빨강은 D5 거울을 거쳐 D6 결정에, 초록은 위로 올라가 B1 결정에 닿습니다. B5만 처음 판 모양으로 되돌리면 꼭짓점이 왼쪽이라 흰 빛이 옆면으로 들어와 갈라지지 않고 지나가 D5 거울에서 D6으로 내려갑니다. C6에는 흰 빛이 닿아 켜지지만, D6에도 흰 빛이 닿아 빨강만 필요한 결정이 켜지지 않습니다. B1에는 아무 빛도 닿지 않으므로 켜지는 것은 C6 하나입니다.',
      '2. 파랑이 닿습니다. 곧게 간 줄기는 F2 거울에서 위로 꺾여 F1 파란 결정에, 위로 꺾인 줄기는 E1 자홍 결정에 닿아 빨강과 만납니다. E2만 처음 판 모양으로 되돌리면 곧게 가는 줄기는 그대로 F1에 닿아 켜지지만, 꺾이는 줄기가 위가 아니라 아래로 가서 판 밖으로 나갑니다. E1에는 빨강만 닿아 자홍이 되지 못하고 켜지지 않습니다.',
      '3. 초록과 흰 빛입니다. 초록은 D2를 지나 오른쪽에서 와 위로 꺾여 C1로 가고, 흰 빛은 C3 거울을 거쳐 아래에서 올라와 왼쪽으로 꺾여 B2로 갑니다. C2만 처음 판 모양으로 되돌리면 두 줄기의 꺾이는 방향이 모두 바뀝니다. 초록이 C1에 못 가서 C1은 빨강만 받아 노랑이 못 되고, A1에는 아무 빛도 닿지 않습니다.',
      '4. 두 번 닿습니다. 처음에는 C4에서 오는 흰 빛으로, 곧게 가는 줄기는 E4로, 꺾이는 줄기는 아래로 D5를 지나 D6 흰 결정에 닿습니다. 두 번째는 E4에서 왼쪽으로 꺾여 오는 파랑으로, 위로 꺾인 줄기는 D3, D2를 지나 D1 결정에 닿고, 곧게 가는 줄기는 C4, B4 거울을 지나 B1 광원에서 끝납니다. D4만 처음 판 모양으로 되돌리면 흰 빛은 위로 꺾여 D1에, 파랑은 아래로 꺾여 D6에 닿습니다. 두 결정 모두 필요한 색이 아니라 켜지지 않습니다.',
    ],
  },

  en: {
    pageTitle: 'Prism Challenge: sending each color through splitters and walls to its own crystal (printable worksheet)',
    navLabel: 'Printable worksheet: Prism Challenge',
    desc: 'A free printable worksheet with four chapter 3 boards of PRISM, a light puzzle by A Driven, where students trace the colors a prism makes through beam splitters and past a wall until each reaches its crystal. Six to eight pieces to turn on each board. Black and white, with an answer key.',
    level: 'Ages 10 to 12 (extension)',
    meta: 'Ages 10 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four chapter 3 boards where six to eight pieces have to be turned. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students solve a board where a wall sits next to the prism, one where red and blue reach a magenta crystal by different routes, one that lights a white crystal and a yellow crystal together, and one where a single beam splitter has to deal with two different beams. On the back, they think about a crystal that gets an extra color, one color split in two, two beams sharing one mirror, and a beam splitter that meets two beams one after the other.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □, blue ○, and white light with all three). A yellow crystal is drawn △□ and a magenta crystal △○.',
      'In a real prism the light spreads into a continuous band, and every color bends the same way, red the least and blue and violet the most. The game replaces this with a simple rule: red, green and blue go straight, left and right. Prisms are an extension topic here (the UK KS3 Light waves topic, for ages 11 to 14, mentions white light and prisms), and the reflection behind them is taught in upper elementary science. It is easier after the “Prism Practice” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: dispersion',

    kicker: 'PRISM worksheet · Prism challenge',
    title: 'Prism Challenge',
    subtitle: 'Past walls and splitters, to the crystal each color belongs to',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'White light leaves the source (the box with a small arrow) the way the arrow points and goes straight until it meets something. Crossing beams do not disturb each other. A square with diagonal stripes is a wall, and light that reaches a wall or a source ends there.',
      'A prism (the triangle with a thick side) splits white light into three colors only if the light, travelling toward the tip, enters through the thick base. Red keeps going straight, green goes left, blue goes right (as seen facing the way the light travels). Colored light, and white light entering a side, passes straight through.',
      'A mirror bends light 90 degrees. A beam splitter (the piece drawn with two lines) makes two beams of the same color, one going straight on and one bent. Each tap turns a mirror, beam splitter or prism 90 degrees clockwise. Sources, crystals and walls never move. A crystal (hexagon) lights when all the colors drawn inside it arrive and no other color does. Unneeded colors may leave the board.',
    ],
    legendH: 'Key',
    legend: { white: 'White light source', mirror: 'Mirror', splitter: 'Beam splitter', prism: 'Prism', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces to turn (write the number of turns if more than one) and draw the light from the source to the crystals in pencil. Draw each color from the prism, and each branch from a beam splitter, separately.',
    boards: [
      { name: 'A prism next to a wall', goal: 'Light the green crystal (□) second from the left on the top row, and the white (△□○) and red (△) crystals on the bottom row.', taps: 'Prism twice, four pieces once each (6 turns).', hint: 'White light leaves the right edge going left. The cell right below the prism is a wall. Try sending unsplit white light to the white crystal; the red crystal needs red only.' },
      { name: 'Blue helps make magenta', goal: 'Light the blue crystal (○) at top right, the magenta crystal (△○) second from the right on the top row, and the green crystal (□) at bottom left.', taps: 'Prism three times, four pieces once each (7 turns).', hint: 'White light goes up from the third cell on the bottom row. Magenta needs red and blue together. Both beam splitters are in the top two rows.' },
      { name: 'Keep the white, split the rest', goal: 'Light the yellow crystal (△□) third from the left on the top row and the white crystal (△□○) at top left.', taps: 'Prism three times, five pieces once each (8 turns).', hint: 'White light goes up from the second cell from the right on the bottom row. Try unsplit white light for white, and yellow needs the red and green from the prism. Both beam splitters are in column E.' },
      { name: 'Blue on the way back', goal: 'Light the blue crystal (○) fourth from the left on the top row and the white crystal (△□○) fourth from the left on the bottom row.', taps: 'Prism three times, five pieces once each (8 turns).', hint: 'White light comes down from the second cell on the top row. Both beam splitters are on row 4. After leaving the prism, a mirror has to send the blue back up to the blue crystal.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 85, 88, 89 and 90 of the PRISM app, from chapter 3 “Disperse” (dispersion).',

    page2H: 'More to think about on prism boards',
    page2Note: 'Solved board = the board after you solve the front page. Starting board = before you turn anything.',
    concepts: [
      {
        h: 'An extra color keeps a crystal dark',
        body: 'A crystal lights when exactly the color drawn in it arrives, not just when that color is among those arriving. White light on a red crystal does not light it, even though white contains red. Colors from the prism that you do not need have to end off the board, at a wall or at a source.',
        q: 'On the solved board 1, where does the blue made by the prism end? Which crystal does the red reach, and which does the green reach?',
        q2: 'On the solved board 1, if only the prism in B5 is put back to its starting shape (tip left), what colors reach the crystals at C6 and D6? Which crystal lights?',
        lines: 6,
      },
      {
        h: 'One color, split in two',
        body: 'A beam splitter splits colored light too, into two beams of the same color. One beam of blue from the prism can be split so that one part reaches a blue crystal and the other reaches a magenta crystal, where it meets red.',
        q: 'On the solved board 2, what color reaches the beam splitter in E2? Which crystals do the two beams made there go to?',
        q2: 'On the solved board 2, if only E2 is put back to its starting shape, what colors reach the crystals at F1 and E1? Do they light?',
        lines: 6,
      },
      {
        h: 'Two beams, one mirror',
        body: 'A mirror does not serve just one beam. When two beams come from different directions and meet the same mirror, each is bent on its own. So when you decide how to turn that mirror, you have to check every beam that passes it.',
        q: 'On the solved board 3, which two beams meet the mirror in C2? Which way does each come from, and which way is each bent?',
        q2: 'On the solved board 3, if only C2 is put back to its starting shape, what colors reach the crystals at C1 and A1?',
        lines: 6,
      },
      {
        h: 'One beam splitter, two jobs',
        body: 'Light can reach the same beam splitter twice. If white light comes first and a returning color comes later, each is split into a straight beam and a bent beam.',
        q: 'On the solved board 4, how many times does light reach the D4 beam splitter? What color is each, and where do the beams made there go?',
        q2: 'On the solved board 4, if only D4 is put back to its starting shape, what colors reach the crystals at D1 and D6? Do they light?',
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
      { taps: 'Turn the beam splitter in C4 and the mirrors in A4, A5 and D5 once each, and the prism in B5 twice.', path: 'White light from F4 goes left and splits at the beam splitter in C4. The straight beam passes B4, turns down at the mirror in A4 and right at the mirror in A5, and enters the base of the B5 prism. Red goes right past C5, turns down at the mirror in D5 and reaches D6. Green goes up past B4, B3 and B2 to B1. Blue goes down and ends at the wall in B6. The beam bent down at C4 passes C5 (crossing the red) and reaches the white crystal at C6. Starting board: tip pointed left.' },
      { taps: 'Turn the prism in C2 three times, and the mirrors in A2 and F2 and the beam splitters in E2 and C1 once each.', path: 'White light from C6 goes up past C5, C4 and C3 and enters the base of the C2 prism. Red goes up to the beam splitter in C1: the straight beam leaves the board, the bent beam passes D1 and reaches E1. Green goes left past B2, turns down at the mirror in A2 and reaches A6. Blue goes right past D2 to the beam splitter in E2: the straight beam turns up at the mirror in F2 and reaches F1, the bent beam goes up to E1. E1 gets red and blue, which makes magenta. Starting board: tip pointed right.' },
      { taps: 'Turn the prism in E2 three times, and the beam splitters in E3 and E1 and the mirrors in C3, C2 and A2 once each.', path: 'White light from E6 goes up past E5 and E4 to the beam splitter in E3. The straight beam enters the base of the E2 prism. Red goes up to the beam splitter in E1: the straight beam leaves the board, the bent beam passes D1 and reaches C1. Green goes left past D2, turns up at the mirror in C2 and reaches C1, joining the red to make yellow. Blue leaves at F2. The white beam bent left at E3 passes D3, turns up at the mirror in C3 and left at the mirror in C2 (the same mirror the green uses), passes B2, turns up at the mirror in A2 and reaches the white crystal at A1. Starting board: tip pointed right.' },
      { taps: 'Turn the prism in F6 three times, and the mirrors in B4, E6 and F4 and the beam splitters in D4 and E4 once each.', path: 'White light from B1 goes down past B2 and B3, turns right at the mirror in B4, passes C4 and splits at the beam splitter in D4. The beam bent down passes D5 and reaches the white crystal at D6. The straight beam splits again at the beam splitter in E4: its straight beam turns down at the mirror in F4, passes F5 and enters the base of the F6 prism (red leaves downward and green rightward). The blue goes left to the mirror in E6, turns up past E5 and splits at E4: the straight beam leaves the board at E1, the bent beam goes left and splits again at D4. The part bent up passes D3 and D2 and reaches the blue crystal at D1. The straight part passes C4, turns up at the mirror in B4 and ends at the source in B1. The white beam bent down at E4 passes E5, turns right at the mirror in E6 and passes the side of the F6 prism and off the board. Starting board: tip pointed left.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. The blue goes down and ends at the wall in B6. The red reaches D6 by way of the mirror in D5, and the green goes up to B1. With only B5 put back (tip left), white light enters the side of the prism, so it does not split and passes on to the mirror in D5, which sends it down to D6. White reaches C6, which lights, but white also reaches D6, which needs red only, so it stays dark. Nothing reaches B1, so only C6 lights.',
      '2. Blue reaches it. The straight beam turns up at the mirror in F2 and reaches the blue crystal at F1, and the bent beam goes up to the magenta crystal at E1, where it meets red. With only E2 put back, the straight beam still reaches F1, which lights, but the bent beam goes down instead of up and leaves the board. E1 gets only red, so it is not magenta and stays dark.',
      '3. Green and white. The green comes from the right past D2 and is bent up to C1, and the white comes up from the mirror in C3 and is bent left to B2. With only C2 put back, both beams are bent the other way. The green no longer reaches C1, so C1 gets only red and cannot be yellow, and nothing reaches A1.',
      '4. Twice. First white light from C4: its straight beam goes on to E4 and its bent beam goes down past D5 to the white crystal at D6. Then the blue that comes left from E4: the part bent up passes D3 and D2 and reaches D1, and the straight part passes C4 and the mirror in B4 and ends at the source in B1. With only D4 put back, the white light is bent up to D1 and the blue is bent down to D6. Neither crystal gets its own color, so neither lights.',
    ],
  },
};

export default {
  slug: 'prism-challenge',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-07',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    white: [85, 'F', 4],
    mirror: [85, 'A', 4],
    splitter: [85, 'C', 4],
    prism: [85, 'B', 5],
    crystal: [85, 'D', 6],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['white', 'r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'dispersion',
  text: TEXT,
};
