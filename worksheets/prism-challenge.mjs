/**
 * 학습지 A9 「프리즘 도전」(`/worksheets/prism-challenge/`)의 판과 아홉 언어(ko·en·ja·zh-Hans·es·fr·id·de·pt-BR) 문구.
 * 시리즈 A(챕터 연습)의 아홉째 장: 3챕터 「분산」(프리즘) 도전. 그리는 쪽은 `worksheet-page.mjs`.
 * 2026-12-08: 사용자 요청(「빈 페이지 채워」)으로 ja·zh-Hans·es·fr을 더했다(용어·교육과정 문장은 prism-basics와 같게).
 * (`worksheet-page.mjs`는 `text`에 있는 언어만 페이지를 만든다: `wsLangsOf`, `worksheetsIn`.)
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
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 고정 문구·학년·교육과정·라이선스 문장은 prism-basics와 같게,
 *   독일어는 판 = Brett, 칸 = Feld(prism-basics를 따름).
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
      '실제 프리즘은 빛을 연속된 색띠로 펼치고, 빨강은 가장 조금, 파랑과 보라는 가장 많이 꺾입니다. 게임은 이를 빨강·초록·파랑 세 줄기가 곧게, 왼쪽, 오른쪽으로 나뉘는 규칙으로 단순하게 바꾼 것입니다. 프리즘과 흰 빛은 교육과정에 따로 없는(고1 탐구 활동 정도) 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년([6과02-02] 관련)에서, 색을 더해 섞는 빛의 합성은 중학교([9과10-03] 관련)에서 배웁니다. 「프리즘 중급」을 먼저 풀었다면 더 쉽습니다.',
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
    curriculum: '프리즘과 흰 빛은 초중등 교육과정에 없는 교과 밖 심화 주제입니다. 바탕이 되는 반사는 초등 5~6학년([6과02-02] 관련)에서 배웁니다.',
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
      'In a real prism the light spreads into a continuous band, and every color bends the same way, red the least and blue and violet the most. The game replaces this with a simple rule: red, green and blue go straight, left and right. Prisms are an extension topic here (the UK KS3 curriculum mentions white light and prisms), and the reflection behind them is taught in upper elementary science. It is easier after the “Prism Practice” worksheet.',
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

  ja: {
    pageTitle: 'プリズムチャレンジ：壁とハーフミラーのあいだに色を送る学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：プリズムチャレンジ',
    desc: '回すピースが6つから8つに増えた第3章の4つの盤面で、プリズムがつくった色をハーフミラーと壁のあいだで最後までたどり、結晶へ届ける無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。',
    level: '小学5・6年（発展）',
    meta: '小学5・6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      'プリズムが出てくる第3章の盤面のうち、回すピースが6つから8つに増えた4つの盤面でつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、プリズムのそばに壁がある盤面、マゼンタの結晶に赤と青が別の道から届く盤面、白い結晶と黄色の結晶をいっしょに灯す盤面、1枚のハーフミラーが別々の2本の光をあつかう盤面を解きます。裏では、結晶にほかの色まで当たるとき、1つの色を2つに分けて使うとき、2本の光が1枚の鏡をいっしょに使うとき、1枚のハーフミラーが2本の光に1回ずつ出会うときについて考えます。',
      '白黒で印刷しても解けます。光の色は図形でも区別できます（赤△、緑□、青○、白い光は3つの図形すべて）。黄色の結晶は△□、マゼンタの結晶は△○でかかれています。',
      '本物のプリズムでは、光は切れ目のない色の帯に広がり、曲がり方は赤がいちばん小さく、青や紫がいちばん大きくなります。ゲームはこれを、赤・緑・青の3本がまっすぐ・左・右に分かれるきまりに単純化しています。プリズムは発展的な内容で、光の反射や屈折は中学校1年「光と音」、もとになる反射は小学校3年「光と音の性質」につながります。「プリズム中級」を先に解いておくと取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：光の分散',

    kicker: 'PRISM学習プリント · プリズムチャレンジ',
    title: 'プリズムチャレンジ',
    subtitle: '壁とハーフミラーをこえて、色ごとに自分の結晶へ',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（小さな矢印のついた四角い箱）から矢印の向きに白い光が出ます。光は何かに当たるまでまっすぐ進み、交差する光どうしはおたがいに影響しません。斜線の入った四角は壁です。壁や光源に当たった光はそこで終わります。',
      'プリズム（太い辺のある三角形）は、とがった頂点の向きに進む白い光が太い底面から入るときだけ、光を3色に分けます。赤はそのまままっすぐ、緑は左へ、青は右へ進みます（左右は、光の進む向きを向いて立った人から見た向きです）。すでに色のついた光や、ほかの面から入った白い光は、分かれずにそのまま通りぬけます。',
      '鏡は光を90度曲げ、ハーフミラー（線が2本のピース）は光を同じ色の2本、まっすぐ進む光と曲がる光に分けます。鏡、ハーフミラー、プリズムは1回回すごとに時計回りに90度回ります。光源、結晶、壁は動きません。結晶（六角形）は、中にかかれた色がすべて当たり、ほかの色が当たらないときに灯ります。使わない色は盤面の外へ出てもかまいません。',
    ],
    legendH: '記号',
    legend: { white: '白い光の光源', mirror: '鏡', splitter: 'ハーフミラー', prism: 'プリズム', crystal: '結晶', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み（何回も回すピースは回数も書き）、光源から結晶までの光の道を鉛筆でかきましょう。プリズムで分かれた色とハーフミラーで分かれた光は、それぞれ分けてかきます。',
    boards: [
      { name: '壁のそばのプリズム', goal: '白い光で、いちばん上の列の左から2番目の緑の結晶（□）と、いちばん下の列の白い結晶（△□○）、赤い結晶（△）を灯しましょう。', taps: 'プリズムを2回、ほかのピース4つを1回ずつ回します（全部で6回）。', hint: '白い光は右はしから左へ進みます。プリズムのすぐ下のマスは壁です。白い結晶には分かれていない白い光を送ってみましょう。赤い結晶には赤だけが当たる必要があります。' },
      { name: '青でマゼンタを助ける', goal: '白い光で、右上のすみの青い結晶（○）、いちばん上の列の右から2番目のマゼンタの結晶（△○）、左下のすみの緑の結晶（□）を灯しましょう。', taps: 'プリズムを3回、ほかのピース4つを1回ずつ回します（全部で7回）。', hint: '白い光はいちばん下の列の左から3番目のマスから上へ進みます。マゼンタの結晶は赤と青の両方が当たると灯ります。ハーフミラーは2枚とも上の2列にあります。' },
      { name: '白はそのまま、残りは分けて', goal: '白い光で、いちばん上の列の左から3番目の黄色の結晶（△□）と、左上のすみの白い結晶（△□○）を灯しましょう。', taps: 'プリズムを3回、ほかのピース5つを1回ずつ回します（全部で8回）。', hint: '白い光はいちばん下の列の右から2番目のマスから上へ進みます。白い結晶には分かれていない白い光が、黄色の結晶にはプリズムがつくった赤と緑が当たる必要があります。ハーフミラーは2枚ともE列にあります。' },
      { name: '青がもどってくる道', goal: '白い光で、いちばん上の列の左から4番目の青い結晶（○）と、いちばん下の列の左から4番目の白い結晶（△□○）を灯しましょう。', taps: 'プリズムを3回、ほかのピース5つを1回ずつ回します（全部で8回）。', hint: '白い光はいちばん上の列の左から2番目のマスから下へ進みます。2枚のハーフミラーは上から4番目の列にあります。青はプリズムを出たあと、鏡で向きを変えて上へ進み、青い結晶を見つけなければなりません。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの85、88、89、90面です。第3章「分散」の盤面です。',

    page2H: 'プリズムの盤面を解くときにもっと考えること',
    page2Note: '解けた盤面は表を解いたあとの盤面、はじめの盤面は何も回す前の盤面です。',
    concepts: [
      {
        h: 'ほかの色もいっしょに当たると灯らない',
        body: '結晶は、かかれた色が当たったときではなく、かかれた色とまったく同じ色が当たったときに灯ります。赤い結晶に白い光が当たると、赤がふくまれていても灯りません。プリズムがつくった色のうち使わない色は、盤面の外、壁、光源で終わるようにします。',
        q: '解けた1番の盤面で、プリズムがつくった青はどこで終わりますか？赤と緑はそれぞれどの結晶に当たりますか？',
        q2: '解けた1番の盤面で、B5のプリズムだけをはじめの形（頂点が左）にもどすと、C6とD6の結晶にはそれぞれ何色が当たりますか？灯る結晶はどれですか？',
        lines: 6,
      },
      {
        h: '1つの色を2つに分けて使う',
        body: 'ハーフミラーは色のついた光も、同じ色の2本に分けます。プリズムがつくった青1本を分けて、1本は青い結晶へ、もう1本はマゼンタの結晶へ送って赤と出会わせることができます。',
        q: '解けた2番の盤面で、E2のハーフミラーには何色が当たりますか？そこで分かれた2本は、それぞれどの結晶へ行きますか？',
        q2: '解けた2番の盤面で、E2だけをはじめの形にもどすと、F1とE1の結晶にはそれぞれ何色が当たりますか？2つの結晶は灯るでしょうか？',
        lines: 6,
      },
      {
        h: '1枚の鏡を2本の光がいっしょに使う',
        body: '1枚の鏡が受けもつのは1本だけとはかぎりません。別々の向きから来た2本の光が同じ鏡に当たると、それぞれ別に曲がります。だから、その鏡を回すときは、通る光をすべて考える必要があります。',
        q: '解けた3番の盤面で、C2の鏡にはどんな光が2本当たりますか？それぞれどちらから来て、どちらへ曲がりますか？',
        q2: '解けた3番の盤面で、C2だけをはじめの形にもどすと、C1とA1の結晶にはそれぞれ何色が当たりますか？',
        lines: 6,
      },
      {
        h: '1枚のハーフミラーが2回はたらく',
        body: '1枚のハーフミラーに光が2回当たることもあります。はじめに白い光が、あとからもどってきた色が当たると、2回ともまっすぐ進む光と曲がる光に分かれます。',
        q: '解けた4番の盤面で、D4のハーフミラーには光が何回当たりますか？それぞれ何色で、分かれた光はどこへ行きますか？',
        q2: '解けた4番の盤面で、D4だけをはじめの形にもどすと、D1とD6の結晶にはそれぞれ何色が当たりますか？灯るでしょうか？',
        lines: 6,
      },
    ],
    qrH: 'アプリなしでやってみる',
    qrBody: 'スマートフォンのカメラで読み取ると、毎日新しく出る「今日の光パズル」をブラウザですぐに解けます。プリズムが出てくる盤面もあります。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'プリズムは発展的な内容です。光の反射や屈折は、中学校1年「光と音」や小学校3年「光と音の性質」につながります。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { white: '白い光', r: '赤', g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'C4のハーフミラー、A4の鏡、A5の鏡、D5の鏡を1回ずつ、B5のプリズムを2回回します。', path: 'F4から左へ進んだ白い光は、E4、D4を通ってC4のハーフミラーで2本になります。まっすぐ進んだ光はB4を通り、A4の鏡で下へ、A5の鏡で右へ曲がって、B5のプリズムの底面から入って分かれます。赤は右へ進んでC5を通り、D5の鏡で下へ曲がってD6の結晶に当たります。緑は上へ進んでB4、B3、B2を通り、B1の結晶に当たります。青は下へ進んでB6の壁で終わります。C4で下へ曲がった白い光はC5を通り（赤と交差して）、C6の白い結晶に当たります。プリズムは、はじめの盤面では頂点が左を向いていました。' },
      { taps: 'C2のプリズムを3回、A2の鏡、E2のハーフミラー、F2の鏡、C1のハーフミラーを1回ずつ回します。', path: 'C6から上へ進んだ白い光は、C5、C4、C3を通ってC2のプリズムの底面から入り、分かれます。赤は上へ進んでC1のハーフミラーで2本になります。まっすぐ進んだ光は盤面の外へ出て、右へ曲がった光はD1を通ってE1の結晶に当たります。緑は左へ進んでB2を通り、A2の鏡で下へ曲がって、A3、A4、A5を通ってA6の結晶に当たります。青は右へ進んでD2を通り、E2のハーフミラーで2本になります。まっすぐ進んだ光はF2の鏡で上へ曲がってF1の結晶に当たり、上へ曲がった光はE1の結晶に当たります。E1には赤と青が当たってマゼンタになります。プリズムは、はじめの盤面では頂点が右を向いていました。' },
      { taps: 'E2のプリズムを3回、E3のハーフミラー、C3の鏡、C2の鏡、E1のハーフミラー、A2の鏡を1回ずつ回します。', path: 'E6から上へ進んだ白い光は、E5、E4を通ってE3のハーフミラーで2本になります。まっすぐ進んだ光はE2のプリズムの底面から入って分かれます。赤は上へ進んでE1のハーフミラーで2本になり、まっすぐ進んだ光は盤面の外へ出て、左へ曲がった光はD1を通ってC1の結晶に当たります。緑は左へ進んでD2を通り、C2の鏡で上へ曲がってC1の結晶に当たり、赤といっしょになって黄色になります。青は右のF2から盤面の外へ出ます。E3で左へ曲がった白い光はD3を通り、C3の鏡で上へ、C2の鏡で左へ曲がり（C2は緑も使う鏡です）、B2を通ってA2の鏡で上へ曲がり、A1の白い結晶に当たります。プリズムは、はじめの盤面では頂点が右を向いていました。' },
      { taps: 'F6のプリズムを3回、B4の鏡、D4のハーフミラー、E4のハーフミラー、E6の鏡、F4の鏡を1回ずつ回します。', path: 'B1から下へ進んだ白い光は、B2、B3を通ってB4の鏡で右へ曲がり、C4を通ってD4のハーフミラーで2本になります。下へ曲がった光はD5を通ってD6の白い結晶に当たります。まっすぐ進んだ光はE4のハーフミラーでまた2本になります。まっすぐ進んだ光はF4の鏡で下へ曲がり、F5を通ってF6のプリズムの底面から入って分かれ、赤は下へ、緑は右へ盤面の外に出ます。青は左へ進んでE6の鏡で上へ曲がり、E5を通ってE4のハーフミラーで2本になります。まっすぐ進んだ光はE3、E2、E1を通って盤面の外へ出て、左へ曲がった光はD4のハーフミラーでふたたび2本になります。上へ曲がった光はD3、D2を通ってD1の青い結晶に当たり、まっすぐ進んだ光はC4を通ってB4の鏡で上へ曲がり、B1の光源で終わります。E4で下へ曲がった白い光はE5を通り、E6の鏡で右へ曲がって、F6のプリズムの横の面を通りぬけて盤面の外へ出ます。プリズムは、はじめの盤面では頂点が左を向いていました。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 青は下へ進んでB6の壁で終わります。赤はD5の鏡を通ってD6の結晶に、緑は上へ進んでB1の結晶に当たります。B5だけをはじめの形にもどすと、頂点が左なので白い光が横の面から入り、分かれずに通りぬけてD5の鏡でD6へ下ります。C6には白い光が当たって灯りますが、D6にも白い光が当たるので、赤だけが必要な結晶は灯りません。B1にはどの光も当たらないので、灯るのはC6だけです。',
      '2. 青が当たります。まっすぐ進んだ光はF2の鏡で上へ曲がってF1の青い結晶に、上へ曲がった光はE1のマゼンタの結晶に当たって赤と出会います。E2だけをはじめの形にもどすと、まっすぐ進む光はそのままF1に当たって灯りますが、曲がる光が上ではなく下へ進んで盤面の外へ出ます。E1には赤だけが当たってマゼンタにならず、灯りません。',
      '3. 緑と白い光です。緑はD2を通って右から来て上へ曲がりC1へ、白い光はC3の鏡を通って下から来て左へ曲がりB2へ進みます。C2だけをはじめの形にもどすと、2本とも曲がる向きが変わります。緑がC1に行けないのでC1は赤だけを受けて黄色にならず、A1にはどの光も当たりません。',
      '4. 2回当たります。1回目はC4から来る白い光で、まっすぐ進む光はE4へ、曲がる光は下へ進んでD5を通り、D6の白い結晶に当たります。2回目はE4で左へ曲がってくる青で、上へ曲がった光はD3、D2を通ってD1の結晶に当たり、まっすぐ進む光はC4、B4の鏡を通ってB1の光源で終わります。D4だけをはじめの形にもどすと、白い光は上へ曲がってD1に、青は下へ曲がってD6に当たります。どちらの結晶も必要な色ではないので灯りません。',
    ],
  },

  'zh-Hans': {
    pageTitle: '三棱镜挑战：在墙和半透镜之间送出颜色的学习单（可打印）',
    navLabel: '可打印学习单：三棱镜挑战',
    desc: '在要转的零件增加到 6 到 8 个的第 3 章 4 个盘面上，把三棱镜分出的颜色穿过半透镜和墙一路追踪到底、送到结晶，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。',
    level: '小学五、六年级（拓展）',
    meta: '小学五、六年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这份学习单用第 3 章出现三棱镜的盘面中、要转的零件增加到 6 到 8 个的 4 个盘面做成，包括一张 A4（正反 2 页）和一页给老师用的答案。正面要解开墙就在三棱镜旁边的盘面、红光和蓝光从不同路线到达品红色结晶的盘面、同时点亮白色结晶和黄色结晶的盘面，以及一片半透镜要处理两束不同光的盘面；反面思考结晶多照到别的颜色、把一种颜色分成两束使用、两束光共用一面镜子，以及一片半透镜先后遇到两束光的情况。',
      '黑白打印也能做。光的颜色还用图形区分（红 △、绿 □、蓝 ○，白光三个图形都有）。黄色结晶画成 △□，品红色结晶画成 △○。',
      '真实的三棱镜会把光展开成连续的彩色光带，红光偏折得最少，蓝光和紫光最多。游戏把它简化成红、绿、蓝三束分别直走、向左、向右的规则。白光经三棱镜分解成各种色光，对应初中物理八年级“光现象”中光的色散的内容；它所依据的光的反射，对应小学科学“光”的内容。先做过“三棱镜进阶”再做会更容易。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：光的色散',

    kicker: 'PRISM 学习单 · 三棱镜挑战',
    title: '三棱镜挑战',
    subtitle: '穿过墙和半透镜，让每种颜色找到自己的结晶',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '白光从光源（带小箭头的方形盒子）沿箭头方向射出。光在碰到东西之前一直沿直线前进，交叉的光束互不影响。画有斜线的方格是墙，照到墙或光源的光就在那里停止。',
      '只有沿尖顶点所指方向前进的白光从粗底面射入时，三棱镜（有一条粗边的三角形）才会把光分成三种颜色：红光继续直走，绿光向左，蓝光向右（左右是按面朝光前进方向站立的人来说的）。本来就有颜色的光，或从侧面射入的白光，不会分开，照原样穿过去。',
      '镜子把光转 90 度，半透镜（画有两条线的零件）把光分成颜色相同的两束：一束直走，一束转弯。镜子、半透镜和三棱镜每转一次，就顺时针转 90 度；光源、结晶和墙不能动。结晶（六边形）要照到里面所画的全部颜色、又没有照到别的颜色才会亮。用不上的颜色射出盘面也没关系。',
    ],
    legendH: '图例',
    legend: { white: '白光光源', mirror: '镜子', splitter: '半透镜', prism: '三棱镜', crystal: '结晶', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件（转好几次的零件也写上次数），再用铅笔画出从光源到结晶的光路。三棱镜分出的颜色和半透镜分出的光束要分别画。',
    boards: [
      { name: '墙边的三棱镜', goal: '用白光点亮最上面一行左起第二格的绿色结晶（□），以及最下面一行的白色结晶（△□○）和红色结晶（△）。', taps: '三棱镜转 2 次，另外 4 个零件各转 1 次（共 6 次）。', hint: '白光从右端向左走。三棱镜正下方的格子是墙。试着把没有分开的白光送到白色结晶；红色结晶只能照到红光。' },
      { name: '用蓝光凑成品红', goal: '用白光点亮右上角的蓝色结晶（○）、最上面一行右起第二格的品红色结晶（△○），以及左下角的绿色结晶（□）。', taps: '三棱镜转 3 次，另外 4 个零件各转 1 次（共 7 次）。', hint: '白光从最下面一行左起第三格向上走。品红色结晶要同时照到红光和蓝光才会亮。两片半透镜都在上面两行。' },
      { name: '白光留着，其余分开', goal: '用白光点亮最上面一行左起第三格的黄色结晶（△□）和左上角的白色结晶（△□○）。', taps: '三棱镜转 3 次，另外 5 个零件各转 1 次（共 8 次）。', hint: '白光从最下面一行右起第二格向上走。白色结晶要照到没有分开的白光，黄色结晶要照到三棱镜分出的红光和绿光。两片半透镜都在 E 列。' },
      { name: '蓝光折返的路', goal: '用白光点亮最上面一行左起第四格的蓝色结晶（○）和最下面一行左起第四格的白色结晶（△□○）。', taps: '三棱镜转 3 次，另外 5 个零件各转 1 次（共 8 次）。', hint: '白光从最上面一行左起第二格向下走。两片半透镜都在第 4 行。蓝光离开三棱镜后，要靠镜子改变方向向上走，找到蓝色结晶。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 85、88、89、90 关，属于第 3 章“色散”。',

    page2H: '解三棱镜盘面时还要想的事',
    page2Note: '解开的盘面是做完正面之后的盘面，原来的盘面是什么都没转之前的盘面。',
    concepts: [
      {
        h: '多照到别的颜色就不会亮',
        body: '结晶不是照到所画的颜色就亮，而是照到和所画颜色完全相同的颜色才亮。白光照到红色结晶，虽然白光里有红光，结晶也不会亮。三棱镜分出的颜色中用不上的，要让它在盘面外、墙或光源那里结束。',
        q: '解开的第 1 题中，三棱镜分出的蓝光在哪里结束？红光和绿光分别照到哪个结晶？',
        q2: '解开的第 1 题中，如果只把 B5 的三棱镜转回原来的形状（顶点朝左），C6 和 D6 的结晶分别照到什么颜色？哪个结晶会亮？',
        lines: 6,
      },
      {
        h: '把一种颜色分成两束用',
        body: '半透镜也会把有颜色的光分成颜色相同的两束。可以把三棱镜分出的一束蓝光分开，一束送到蓝色结晶，另一束送到品红色结晶，和红光会合。',
        q: '解开的第 2 题中，照到 E2 的半透镜的是什么颜色？在那里分出的两束光分别去哪个结晶？',
        q2: '解开的第 2 题中，如果只把 E2 转回原来的形状，F1 和 E1 的结晶分别照到什么颜色？两个结晶会亮吗？',
        lines: 6,
      },
      {
        h: '两束光共用一面镜子',
        body: '一面镜子不一定只负责一束光。从不同方向射来的两束光照到同一面镜子时，会各自转弯。所以转这面镜子时，要把经过它的光全部考虑进去。',
        q: '解开的第 3 题中，照到 C2 的镜子的是哪两束光？它们分别从哪边来、向哪边转？',
        q2: '解开的第 3 题中，如果只把 C2 转回原来的形状，C1 和 A1 的结晶分别照到什么颜色？',
        lines: 6,
      },
      {
        h: '一片半透镜工作两次',
        body: '光也可能两次照到同一片半透镜。先是白光，后来是折返的颜色，两次都会分成直走的一束和转弯的一束。',
        q: '解开的第 4 题中，光照到 D4 的半透镜几次？分别是什么颜色，分出的光束去了哪里？',
        q2: '解开的第 4 题中，如果只把 D4 转回原来的形状，D1 和 D6 的结晶分别照到什么颜色？会亮吗？',
        lines: 6,
      },
    ],
    qrH: '不用应用也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩每天更新的“每日光线谜题”，有些盘面会出现三棱镜。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '对应初中物理八年级“光现象”中光的色散的内容；它所依据的光的反射，对应小学科学“光”的内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { white: '白光', r: '红', g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: '把 C4 的半透镜、A4 的镜子、A5 的镜子、D5 的镜子各转 1 次，把 B5 的三棱镜转 2 次。', path: '从 F4 向左的白光经过 E4、D4，在 C4 的半透镜分成两束。直走的一束经过 B4，在 A4 的镜子向下转，在 A5 的镜子向右转，从 B5 的三棱镜底面射入并分开。红光向右经过 C5，在 D5 的镜子向下转，照到 D6 的结晶。绿光向上经过 B4、B3、B2，照到 B1 的结晶。蓝光向下，在 B6 的墙结束。在 C4 向下转的白光经过 C5（和红光交叉），照到 C6 的白色结晶。三棱镜在原来的盘面里顶点朝左。' },
      { taps: '把 C2 的三棱镜转 3 次，把 A2 的镜子、E2 的半透镜、F2 的镜子、C1 的半透镜各转 1 次。', path: '从 C6 向上的白光经过 C5、C4、C3，从 C2 的三棱镜底面射入并分开。红光向上，在 C1 的半透镜分成两束：直走的一束射出盘面，向右转的一束经过 D1，照到 E1 的结晶。绿光向左经过 B2，在 A2 的镜子向下转，经过 A3、A4、A5，照到 A6 的结晶。蓝光向右经过 D2，在 E2 的半透镜分成两束：直走的一束在 F2 的镜子向上转，照到 F1 的结晶；向上转的一束照到 E1 的结晶。E1 照到红光和蓝光，成为品红色。三棱镜在原来的盘面里顶点朝右。' },
      { taps: '把 E2 的三棱镜转 3 次，把 E3 的半透镜、C3 的镜子、C2 的镜子、E1 的半透镜、A2 的镜子各转 1 次。', path: '从 E6 向上的白光经过 E5、E4，在 E3 的半透镜分成两束。直走的一束从 E2 的三棱镜底面射入并分开。红光向上，在 E1 的半透镜分成两束：直走的一束射出盘面，向左转的一束经过 D1，照到 C1 的结晶。绿光向左经过 D2，在 C2 的镜子向上转，照到 C1 的结晶，和红光合成黄色。蓝光向右从 F2 射出盘面。在 E3 向左转的白光经过 D3，在 C3 的镜子向上转，在 C2 的镜子向左转（C2 也是绿光用的镜子），经过 B2，在 A2 的镜子向上转，照到 A1 的白色结晶。三棱镜在原来的盘面里顶点朝右。' },
      { taps: '把 F6 的三棱镜转 3 次，把 B4 的镜子、D4 的半透镜、E4 的半透镜、E6 的镜子、F4 的镜子各转 1 次。', path: '从 B1 向下的白光经过 B2、B3，在 B4 的镜子向右转，经过 C4，在 D4 的半透镜分成两束。向下转的一束经过 D5，照到 D6 的白色结晶。直走的一束在 E4 的半透镜又分成两束：直走的一束在 F4 的镜子向下转，经过 F5，从 F6 的三棱镜底面射入并分开，红光向下、绿光向右射出盘面。蓝光向左，在 E6 的镜子向上转，经过 E5，在 E4 的半透镜分成两束：直走的一束经过 E3、E2、E1 射出盘面，向左转的一束在 D4 的半透镜再次分成两束。向上转的一束经过 D3、D2，照到 D1 的蓝色结晶；直走的一束经过 C4，在 B4 的镜子向上转，在 B1 的光源结束。在 E4 向下转的白光经过 E5，在 E6 的镜子向右转，从 F6 的三棱镜侧面穿过，射出盘面。三棱镜在原来的盘面里顶点朝左。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 蓝光向下，在 B6 的墙结束。红光经过 D5 的镜子照到 D6 的结晶，绿光向上照到 B1 的结晶。如果只把 B5 转回原来的形状，顶点朝左，白光从侧面射入，不分开就穿过去，在 D5 的镜子向下照到 D6。C6 照到白光会亮，但 D6 也照到白光，只需要红光的结晶不会亮。B1 照不到任何光，所以亮的只有 C6。',
      '2. 照到的是蓝光。直走的一束在 F2 的镜子向上转，照到 F1 的蓝色结晶；向上转的一束照到 E1 的品红色结晶，和红光会合。如果只把 E2 转回原来的形状，直走的一束照样照到 F1，F1 会亮；但转弯的一束不是向上而是向下，射出盘面。E1 只照到红光，成不了品红色，不会亮。',
      '3. 绿光和白光。绿光经过 D2 从右边来，向上转射向 C1；白光经过 C3 的镜子从下面来，向左转射向 B2。如果只把 C2 转回原来的形状，两束光转弯的方向都会改变。绿光到不了 C1，C1 只照到红光，成不了黄色；A1 照不到任何光。',
      '4. 照到两次。第一次是从 C4 来的白光：直走的一束射向 E4，转弯的一束向下经过 D5，照到 D6 的白色结晶。第二次是在 E4 向左转过来的蓝光：向上转的一束经过 D3、D2，照到 D1 的结晶；直走的一束经过 C4 和 B4 的镜子，在 B1 的光源结束。如果只把 D4 转回原来的形状，白光向上转照到 D1，蓝光向下转照到 D6。两个结晶照到的都不是需要的颜色，所以都不亮。',
    ],
  },

  es: {
    pageTitle: 'Reto del prisma: ficha imprimible para llevar cada color entre paredes y espejos semitransparentes',
    navLabel: 'Ficha imprimible: Reto del prisma',
    desc: 'Ficha imprimible gratuita con cuatro tableros del capítulo 3 de PRISM, el juego de puzles de luz de A Driven, para seguir los colores de un prisma a través de espejos semitransparentes y junto a una pared hasta que cada uno llega a su cristal. Hay que girar de seis a ocho piezas en cada tablero. Para imprimir en blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria (ampliación)',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + solucionario de 1 página · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros del capítulo 3 en los que hay que girar de seis a ocho piezas. Tiene una hoja A4 (2 caras) y un solucionario de una página para el profesorado. En el anverso resuelves un tablero con una pared junto al prisma, otro en el que el rojo y el azul llegan por caminos distintos a un cristal magenta, otro que enciende a la vez un cristal blanco y uno amarillo, y otro en el que un solo espejo semitransparente tiene que ocuparse de dos haces distintos. En el reverso piensas en un cristal al que le llega un color de más, un color dividido en dos, dos haces que comparten un espejo y un espejo semitransparente que recibe dos haces, uno tras otro.',
      'Se puede resolver en blanco y negro: cada color de luz también lleva una forma (rojo △, verde □, azul ○, y la luz blanca, las tres). El cristal amarillo se dibuja △□ y el magenta, △○.',
      'En un prisma real la luz se abre en una banda continua de colores: el rojo es el que menos se desvía, y el azul y el violeta, los que más. El juego lo simplifica con una regla: el rojo, el verde y el azul siguen recto, a la izquierda y a la derecha. Se relaciona con «la luz y sus propiedades» del 3.er ciclo de primaria (Conocimiento del Medio Natural, Social y Cultural: reflexión, refracción, descomposición de la luz blanca) y con Física y Química de ESO; el reparto en tres haces es un tema de ampliación. Es más fácil si antes has hecho la ficha «Prisma intermedio».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Solucionario en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Concepto: la dispersión de la luz',

    kicker: 'Ficha PRISM · Reto del prisma',
    title: 'Reto del prisma',
    subtitle: 'Entre paredes y espejos semitransparentes, cada color a su cristal',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz blanca sale de la fuente (el cuadrado con una flechita) en la dirección de la flecha y sigue recta hasta que choca con algo. Los haces que se cruzan no se afectan. El cuadrado rayado es una pared: la luz que llega a una pared o a una fuente se acaba ahí.',
      'Un prisma (el triángulo con un lado grueso) solo separa la luz blanca en tres colores si la luz, que va hacia la punta, entra por la base gruesa. El rojo sigue recto, el verde va a la izquierda y el azul a la derecha (izquierda y derecha para alguien que mira hacia donde va la luz). La luz que ya tiene color, y la luz blanca que entra por un lado, pasan rectas sin separarse.',
      'Un espejo desvía la luz 90°. Un espejo semitransparente (la pieza de dos líneas) da dos haces del mismo color: uno sigue recto y el otro gira. Cada toque gira un espejo, un espejo semitransparente o un prisma 90° en el sentido de las agujas del reloj. Fuentes, cristales y paredes no se mueven. Un cristal (hexágono) se enciende cuando le llegan todos los colores dibujados dentro y ningún otro. Los colores que no hacen falta pueden salir del tablero.',
    ],
    legendH: 'Símbolos',
    legend: { white: 'Fuente de luz blanca', mirror: 'Espejo', splitter: 'Espejo semitransparente', prism: 'Prisma', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar (si se giran más de una vez, escribe cuántas) y dibuja a lápiz la luz desde la fuente hasta los cristales. Dibuja aparte cada color del prisma y cada haz de un espejo semitransparente.',
    boards: [
      { name: 'Un prisma junto a una pared', goal: 'Enciende el cristal verde (□), segundo por la izquierda en la fila de arriba, y el blanco (△□○) y el rojo (△) de la fila de abajo.', taps: 'El prisma dos veces y cuatro piezas una vez cada una (6 giros).', hint: 'La luz blanca sale del borde derecho hacia la izquierda. La casilla justo debajo del prisma es una pared. Prueba a mandar luz blanca sin separar al cristal blanco; al rojo solo le puede llegar rojo.' },
      { name: 'El azul ayuda al magenta', goal: 'Enciende el cristal azul (○) de la esquina superior derecha, el magenta (△○), segundo por la derecha en la fila de arriba, y el verde (□) de la esquina inferior izquierda.', taps: 'El prisma tres veces y cuatro piezas una vez cada una (7 giros).', hint: 'La luz blanca sube desde la tercera casilla de la fila de abajo. El magenta necesita rojo y azul a la vez. Los dos espejos semitransparentes están en las dos filas de arriba.' },
      { name: 'El blanco entero, el resto separado', goal: 'Enciende el cristal amarillo (△□), tercero por la izquierda en la fila de arriba, y el blanco (△□○) de la esquina superior izquierda.', taps: 'El prisma tres veces y cinco piezas una vez cada una (8 giros).', hint: 'La luz blanca sube desde la segunda casilla por la derecha de la fila de abajo. Al blanco le hace falta luz blanca sin separar, y al amarillo, el rojo y el verde del prisma. Los dos espejos semitransparentes están en la columna E.' },
      { name: 'El azul de vuelta', goal: 'Enciende el cristal azul (○), cuarto por la izquierda en la fila de arriba, y el blanco (△□○), cuarto por la izquierda en la fila de abajo.', taps: 'El prisma tres veces y cinco piezas una vez cada una (8 giros).', hint: 'La luz blanca baja desde la segunda casilla de la fila de arriba. Los dos espejos semitransparentes están en la fila 4. Al salir del prisma, un espejo tiene que mandar el azul hacia arriba, hasta el cristal azul.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 85, 88, 89 y 90 de la app PRISM, del capítulo 3, «Disperse» (dispersar).',

    page2H: 'Más cosas que pensar en los tableros con prisma',
    page2Note: 'Tablero resuelto = el tablero después de resolver el anverso. Tablero inicial = antes de girar nada.',
    concepts: [
      {
        h: 'Un color de más deja el cristal apagado',
        body: 'Un cristal se enciende cuando le llega exactamente el color dibujado, no solo cuando ese color está entre los que llegan. La luz blanca no enciende un cristal rojo, aunque contenga rojo. Los colores del prisma que no usas tienen que acabar fuera del tablero, en una pared o en una fuente.',
        q: 'En el tablero 1 resuelto, ¿dónde acaba el azul que da el prisma? ¿A qué cristal llega el rojo y a cuál el verde?',
        q2: 'En el tablero 1 resuelto, si solo devuelves el prisma B5 a su forma inicial (punta a la izquierda), ¿qué colores llegan a los cristales C6 y D6? ¿Cuál se enciende?',
        lines: 6,
      },
      {
        h: 'Un color dividido en dos',
        body: 'Un espejo semitransparente también divide la luz de color, en dos haces del mismo color. Un haz azul del prisma se puede dividir para que una parte llegue a un cristal azul y la otra a un cristal magenta, donde se junta con el rojo.',
        q: 'En el tablero 2 resuelto, ¿qué color llega al espejo semitransparente E2? ¿A qué cristal va cada uno de los dos haces que salen de él?',
        q2: 'En el tablero 2 resuelto, si solo devuelves E2 a su forma inicial, ¿qué colores llegan a los cristales F1 y E1? ¿Se encienden?',
        lines: 6,
      },
      {
        h: 'Dos haces, un espejo',
        body: 'Un espejo no sirve solo a un haz. Si dos haces que vienen de direcciones distintas llegan al mismo espejo, cada uno se desvía por separado. Por eso, al decidir cómo girar ese espejo, hay que tener en cuenta todos los haces que pasan por él.',
        q: 'En el tablero 3 resuelto, ¿qué dos haces llegan al espejo C2? ¿De dónde viene cada uno y hacia dónde gira?',
        q2: 'En el tablero 3 resuelto, si solo devuelves C2 a su forma inicial, ¿qué colores llegan a los cristales C1 y A1?',
        lines: 6,
      },
      {
        h: 'Un espejo semitransparente, dos trabajos',
        body: 'La luz puede llegar dos veces al mismo espejo semitransparente. Si primero llega luz blanca y después un color que vuelve, las dos veces se divide en un haz recto y un haz desviado.',
        q: 'En el tablero 4 resuelto, ¿cuántas veces llega luz al espejo semitransparente D4? ¿De qué color es cada vez y adónde van los haces que salen?',
        q2: 'En el tablero 4 resuelto, si solo devuelves D4 a su forma inicial, ¿qué colores llegan a los cristales D1 y D6? ¿Se encienden?',
        lines: 6,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz del día, nuevo cada día. Hay tableros con prismas.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Los prismas son un tema de ampliación, en relación con «la luz y sus propiedades» de primaria y con Física y Química de ESO.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: { white: 'blanca', r: 'rojo', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gira una vez el espejo semitransparente C4 y los espejos A4, A5 y D5, y dos veces el prisma B5.', path: 'La luz blanca va a la izquierda desde F4, pasa por E4 y D4 y se divide en el espejo semitransparente C4. El haz recto pasa por B4, baja en el espejo A4, gira a la derecha en el espejo A5 y entra por la base del prisma B5, donde se separa. El rojo va a la derecha por C5, baja en el espejo D5 y llega al cristal D6. El verde sube por B4, B3 y B2 hasta el cristal B1. El azul baja y acaba en la pared B6. El haz blanco que baja en C4 pasa por C5 (cruzándose con el rojo) y llega al cristal blanco C6. Tablero inicial: punta a la izquierda.' },
      { taps: 'Gira tres veces el prisma C2, y una vez los espejos A2 y F2 y los espejos semitransparentes E2 y C1.', path: 'La luz blanca sube desde C6, pasa por C5, C4 y C3 y entra por la base del prisma C2, donde se separa. El rojo sube hasta el espejo semitransparente C1: el haz recto sale del tablero y el desviado pasa por D1 y llega al cristal E1. El verde va a la izquierda por B2, baja en el espejo A2, pasa por A3, A4 y A5 y llega al cristal A6. El azul va a la derecha por D2 hasta el espejo semitransparente E2: el haz recto sube en el espejo F2 y llega al cristal F1, y el desviado sube al cristal E1. A E1 le llegan rojo y azul, que dan magenta. Tablero inicial: punta a la derecha.' },
      { taps: 'Gira tres veces el prisma E2, y una vez los espejos semitransparentes E3 y E1 y los espejos C3, C2 y A2.', path: 'La luz blanca sube desde E6, pasa por E5 y E4 y se divide en el espejo semitransparente E3. El haz recto entra por la base del prisma E2, donde se separa. El rojo sube hasta el espejo semitransparente E1: el haz recto sale del tablero y el desviado pasa por D1 y llega al cristal C1. El verde va a la izquierda por D2, sube en el espejo C2 y llega al cristal C1, donde se junta con el rojo y da amarillo. El azul sale del tablero por F2. El haz blanco que gira a la izquierda en E3 pasa por D3, sube en el espejo C3, gira a la izquierda en el espejo C2 (el mismo que usa el verde), pasa por B2, sube en el espejo A2 y llega al cristal blanco A1. Tablero inicial: punta a la derecha.' },
      { taps: 'Gira tres veces el prisma F6, y una vez los espejos B4, E6 y F4 y los espejos semitransparentes D4 y E4.', path: 'La luz blanca baja desde B1, pasa por B2 y B3, gira a la derecha en el espejo B4, pasa por C4 y se divide en el espejo semitransparente D4. El haz que baja pasa por D5 y llega al cristal blanco D6. El recto se divide otra vez en el espejo semitransparente E4: su haz recto baja en el espejo F4, pasa por F5 y entra por la base del prisma F6, donde se separa (el rojo sale hacia abajo y el verde hacia la derecha). El azul va a la izquierda hasta el espejo E6, sube por E5 y se divide en E4: el haz recto sale del tablero por E1 y el desviado va a la izquierda y se divide otra vez en D4. La parte que sube pasa por D3 y D2 y llega al cristal azul D1. La parte recta pasa por C4, sube en el espejo B4 y acaba en la fuente B1. El haz blanco que baja en E4 pasa por E5, gira a la derecha en el espejo E6, pasa por un lado del prisma F6 y sale del tablero. Tablero inicial: punta a la izquierda.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. El azul baja y acaba en la pared B6. El rojo llega a D6 pasando por el espejo D5, y el verde sube hasta B1. Si solo devuelves B5 a su forma inicial (punta a la izquierda), la luz blanca entra por un lado del prisma, no se separa y sigue hasta el espejo D5, que la baja a D6. A C6 le llega luz blanca y se enciende, pero a D6 también le llega luz blanca y, como solo necesita rojo, se queda apagado. A B1 no llega nada, así que solo se enciende C6.',
      '2. Le llega azul. El haz recto sube en el espejo F2 y llega al cristal azul F1, y el desviado sube al cristal magenta E1, donde se junta con el rojo. Si solo devuelves E2 a su forma inicial, el haz recto sigue llegando a F1, que se enciende, pero el desviado baja en lugar de subir y sale del tablero. A E1 solo le llega rojo, así que no es magenta y se queda apagado.',
      '3. El verde y la luz blanca. El verde viene de la derecha por D2 y gira hacia arriba, hacia C1; la luz blanca sube desde el espejo C3 y gira a la izquierda, hacia B2. Si solo devuelves C2 a su forma inicial, los dos haces giran hacia el otro lado. El verde ya no llega a C1, así que C1 solo recibe rojo y no puede ser amarillo, y a A1 no llega nada.',
      '4. Dos veces. Primero, la luz blanca que viene de C4: su haz recto sigue hasta E4 y el desviado baja por D5 hasta el cristal blanco D6. Después, el azul que llega desde E4 hacia la izquierda: la parte que sube pasa por D3 y D2 y llega a D1, y la parte recta pasa por C4 y el espejo B4 y acaba en la fuente B1. Si solo devuelves D4 a su forma inicial, la luz blanca gira hacia arriba, a D1, y el azul hacia abajo, a D6. A ninguno de los dos cristales le llega su color, así que ninguno se enciende.',
    ],
  },

  fr: {
    pageTitle: 'Défi du prisme : fiche à imprimer pour mener chaque couleur entre murs et miroirs semi-réfléchissants',
    navLabel: 'Fiche à imprimer : Défi du prisme',
    desc: 'Fiche gratuite à imprimer avec quatre plateaux du chapitre 3 de PRISM, le jeu de puzzles de lumière d’A Driven, pour suivre les couleurs d’un prisme à travers des miroirs semi-réfléchissants et près d’un mur jusqu’à ce que chacune atteigne son cristal. Six à huit pièces à tourner par plateau. Pour impression en noir et blanc, avec corrigé.',
    level: 'CM2 et 6e (approfondissement)',
    meta: 'CM2 et 6e · 2 pages A4 + corrigé d’une page · Matériel : un crayon',
    intro: [
      'Une fiche faite de quatre plateaux du chapitre 3 où il faut tourner six à huit pièces. Elle comprend une feuille A4 (recto verso) et un corrigé d’une page pour l’enseignant. Au recto, vous résolvez un plateau où un mur est placé à côté du prisme, un autre où le rouge et le bleu atteignent un cristal magenta par des chemins différents, un autre qui allume ensemble un cristal blanc et un cristal jaune, et un dernier où un seul miroir semi-réfléchissant doit traiter deux faisceaux différents. Au verso, vous réfléchissez à un cristal qui reçoit une couleur en trop, à une couleur divisée en deux, à deux faisceaux qui partagent un miroir et à un miroir semi-réfléchissant qui rencontre deux faisceaux l’un après l’autre.',
      'Elle se résout en noir et blanc : chaque couleur de lumière porte aussi une forme (rouge △, vert □, bleu ○, et la lumière blanche les trois). Le cristal jaune est dessiné △□ et le cristal magenta △○.',
      'Dans un vrai prisme, la lumière s’étale en une bande continue de couleurs : le rouge est le moins dévié, le bleu et le violet le plus. Le jeu simplifie cela par une règle : le rouge, le vert et le bleu vont tout droit, à gauche et à droite. La dispersion de la lumière blanche par un prisme est au programme de seconde (« Ondes et signaux ») : ici, c’est un approfondissement, en lien avec la lumière en « Sciences et technologie » au cycle 3 (propagation rectiligne) et en physique-chimie au cycle 4 (lumière et couleurs). C’est plus facile après la fiche « Prisme, niveau 2 ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé expliqué →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : la dispersion de la lumière',

    kicker: 'Fiche PRISM · Défi du prisme',
    title: 'Défi du prisme',
    subtitle: 'Entre murs et miroirs semi-réfléchissants, chaque couleur à son cristal',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière blanche sort de la source (le carré à petite flèche) dans le sens de la flèche et va tout droit jusqu’à ce qu’elle rencontre quelque chose. Des faisceaux qui se croisent ne se gênent pas. Le carré hachuré est un mur : la lumière qui atteint un mur ou une source s’arrête là.',
      'Un prisme (le triangle à un côté épais) ne sépare la lumière blanche en trois couleurs que si la lumière, qui va vers la pointe, entre par la base épaisse. Le rouge continue tout droit, le vert part à gauche et le bleu à droite (gauche et droite pour quelqu’un qui regarde dans le sens de la lumière). Une lumière déjà colorée, ou une lumière blanche qui entre par un côté, passe tout droit sans se séparer.',
      'Un miroir dévie la lumière de 90°. Un miroir semi-réfléchissant (la pièce à deux traits) donne deux faisceaux de la même couleur : l’un continue tout droit, l’autre tourne. Chaque appui tourne un miroir, un miroir semi-réfléchissant ou un prisme de 90° dans le sens des aiguilles d’une montre. Les sources, les cristaux et les murs ne bougent pas. Un cristal (hexagone) s’allume quand toutes les couleurs dessinées à l’intérieur l’atteignent, et aucune autre. Les couleurs inutiles peuvent sortir du plateau.',
    ],
    legendH: 'Symboles',
    legend: { white: 'Source de lumière blanche', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', prism: 'Prisme', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner (notez le nombre de tours s’il y en a plusieurs), puis tracez au crayon la lumière de la source jusqu’aux cristaux. Tracez à part chaque couleur du prisme et chaque faisceau d’un miroir semi-réfléchissant.',
    boards: [
      { name: 'Un prisme à côté d’un mur', goal: 'Allumez le cristal vert (□), deuxième à partir de la gauche sur la rangée du haut, ainsi que le cristal blanc (△□○) et le cristal rouge (△) de la rangée du bas.', taps: 'Le prisme deux fois, quatre pièces une fois chacune (6 tours).', hint: 'La lumière blanche part du bord droit vers la gauche. La case juste sous le prisme est un mur. Essayez d’envoyer de la lumière blanche non séparée au cristal blanc ; le cristal rouge ne doit recevoir que du rouge.' },
      { name: 'Le bleu aide le magenta', goal: 'Allumez le cristal bleu (○) en haut à droite, le cristal magenta (△○), deuxième à partir de la droite sur la rangée du haut, et le cristal vert (□) en bas à gauche.', taps: 'Le prisme trois fois, quatre pièces une fois chacune (7 tours).', hint: 'La lumière blanche monte depuis la troisième case de la rangée du bas. Le magenta a besoin du rouge et du bleu ensemble. Les deux miroirs semi-réfléchissants sont sur les deux rangées du haut.' },
      { name: 'Garder le blanc, séparer le reste', goal: 'Allumez le cristal jaune (△□), troisième à partir de la gauche sur la rangée du haut, et le cristal blanc (△□○) en haut à gauche.', taps: 'Le prisme trois fois, cinq pièces une fois chacune (8 tours).', hint: 'La lumière blanche monte depuis la deuxième case à partir de la droite sur la rangée du bas. Le blanc a besoin de lumière blanche non séparée, et le jaune du rouge et du vert du prisme. Les deux miroirs semi-réfléchissants sont dans la colonne E.' },
      { name: 'Le bleu qui revient', goal: 'Allumez le cristal bleu (○), quatrième à partir de la gauche sur la rangée du haut, et le cristal blanc (△□○), quatrième à partir de la gauche sur la rangée du bas.', taps: 'Le prisme trois fois, cinq pièces une fois chacune (8 tours).', hint: 'La lumière blanche descend depuis la deuxième case de la rangée du haut. Les deux miroirs semi-réfléchissants sont sur la rangée 4. Après le prisme, un miroir doit renvoyer le bleu vers le haut, jusqu’au cristal bleu.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 85, 88, 89 et 90 de l’app PRISM, du chapitre 3, « Disperse » (disperser).',

    page2H: 'Encore à réfléchir sur les plateaux à prisme',
    page2Note: 'Plateau résolu = le plateau une fois le recto résolu. Plateau de départ = avant de tourner quoi que ce soit.',
    concepts: [
      {
        h: 'Une couleur en trop laisse le cristal éteint',
        body: 'Un cristal s’allume quand il reçoit exactement la couleur dessinée, pas seulement quand cette couleur fait partie de celles qui arrivent. La lumière blanche n’allume pas un cristal rouge, même si elle contient du rouge. Les couleurs du prisme dont vous n’avez pas besoin doivent finir hors du plateau, sur un mur ou sur une source.',
        q: 'Sur le plateau 1 résolu, où finit le bleu produit par le prisme ? Quel cristal le rouge atteint-il, et lequel le vert atteint-il ?',
        q2: 'Sur le plateau 1 résolu, si l’on remet seulement le prisme B5 dans sa position de départ (pointe à gauche), quelles couleurs atteignent les cristaux C6 et D6 ? Lequel s’allume ?',
        lines: 6,
      },
      {
        h: 'Une couleur divisée en deux',
        body: 'Un miroir semi-réfléchissant divise aussi une lumière colorée, en deux faisceaux de la même couleur. Un faisceau bleu sorti du prisme peut être divisé pour qu’une partie atteigne un cristal bleu et l’autre un cristal magenta, où elle rejoint le rouge.',
        q: 'Sur le plateau 2 résolu, quelle couleur atteint le miroir semi-réfléchissant E2 ? Vers quel cristal va chacun des deux faisceaux qui en sortent ?',
        q2: 'Sur le plateau 2 résolu, si l’on remet seulement E2 dans sa position de départ, quelles couleurs atteignent les cristaux F1 et E1 ? S’allument-ils ?',
        lines: 6,
      },
      {
        h: 'Deux faisceaux, un miroir',
        body: 'Un miroir ne sert pas qu’à un seul faisceau. Quand deux faisceaux venus de directions différentes atteignent le même miroir, chacun est dévié de son côté. Pour décider comment tourner ce miroir, il faut donc vérifier tous les faisceaux qui y passent.',
        q: 'Sur le plateau 3 résolu, quels deux faisceaux atteignent le miroir C2 ? D’où vient chacun, et de quel côté est-il dévié ?',
        q2: 'Sur le plateau 3 résolu, si l’on remet seulement C2 dans sa position de départ, quelles couleurs atteignent les cristaux C1 et A1 ?',
        lines: 6,
      },
      {
        h: 'Un miroir semi-réfléchissant, deux tâches',
        body: 'La lumière peut atteindre deux fois le même miroir semi-réfléchissant. Si la lumière blanche arrive d’abord et une couleur qui revient ensuite, chacune est divisée en un faisceau droit et un faisceau dévié.',
        q: 'Sur le plateau 4 résolu, combien de fois la lumière atteint-elle le miroir semi-réfléchissant D4 ? De quelle couleur est-elle chaque fois, et où vont les faisceaux qui en sortent ?',
        q2: 'Sur le plateau 4 résolu, si l’on remet seulement D4 dans sa position de départ, quelles couleurs atteignent les cristaux D1 et D6 ? S’allument-ils ?',
        lines: 6,
      },
    ],
    qrH: 'Essayer sans l’app',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au puzzle de lumière du jour, nouveau chaque jour. Certains plateaux ont des prismes.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Les prismes sont un approfondissement : la dispersion par un prisme est au programme de seconde.',
    license: 'CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé expliqué',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { white: 'blanche', r: 'rouge', g: 'vert', b: 'bleu', tap: 'nombre d’appuis' },
    answers: [
      { taps: 'Tournez une fois le miroir semi-réfléchissant C4 et les miroirs A4, A5 et D5, et deux fois le prisme B5.', path: 'La lumière blanche part de F4 vers la gauche, passe par E4 et D4 et se divise sur le miroir semi-réfléchissant C4. Le faisceau droit passe par B4, descend sur le miroir A4, tourne à droite sur le miroir A5 et entre par la base du prisme B5, où il se sépare. Le rouge part à droite par C5, descend sur le miroir D5 et atteint le cristal D6. Le vert monte par B4, B3 et B2 jusqu’au cristal B1. Le bleu descend et s’arrête sur le mur B6. Le faisceau blanc qui descend en C4 passe par C5 (en croisant le rouge) et atteint le cristal blanc C6. Plateau de départ : pointe à gauche.' },
      { taps: 'Tournez trois fois le prisme C2, et une fois les miroirs A2 et F2 et les miroirs semi-réfléchissants E2 et C1.', path: 'La lumière blanche monte de C6, passe par C5, C4 et C3 et entre par la base du prisme C2, où elle se sépare. Le rouge monte jusqu’au miroir semi-réfléchissant C1 : le faisceau droit sort du plateau, le faisceau dévié passe par D1 et atteint le cristal E1. Le vert part à gauche par B2, descend sur le miroir A2, passe par A3, A4 et A5 et atteint le cristal A6. Le bleu part à droite par D2 jusqu’au miroir semi-réfléchissant E2 : le faisceau droit monte sur le miroir F2 et atteint le cristal F1, le faisceau dévié monte au cristal E1. E1 reçoit du rouge et du bleu, ce qui donne du magenta. Plateau de départ : pointe à droite.' },
      { taps: 'Tournez trois fois le prisme E2, et une fois les miroirs semi-réfléchissants E3 et E1 et les miroirs C3, C2 et A2.', path: 'La lumière blanche monte de E6, passe par E5 et E4 et se divise sur le miroir semi-réfléchissant E3. Le faisceau droit entre par la base du prisme E2, où il se sépare. Le rouge monte jusqu’au miroir semi-réfléchissant E1 : le faisceau droit sort du plateau, le faisceau dévié passe par D1 et atteint le cristal C1. Le vert part à gauche par D2, monte sur le miroir C2 et atteint le cristal C1, où il rejoint le rouge pour donner du jaune. Le bleu sort du plateau en F2. Le faisceau blanc dévié à gauche en E3 passe par D3, monte sur le miroir C3, tourne à gauche sur le miroir C2 (celui qu’utilise aussi le vert), passe par B2, monte sur le miroir A2 et atteint le cristal blanc A1. Plateau de départ : pointe à droite.' },
      { taps: 'Tournez trois fois le prisme F6, et une fois les miroirs B4, E6 et F4 et les miroirs semi-réfléchissants D4 et E4.', path: 'La lumière blanche descend de B1, passe par B2 et B3, tourne à droite sur le miroir B4, passe par C4 et se divise sur le miroir semi-réfléchissant D4. Le faisceau qui descend passe par D5 et atteint le cristal blanc D6. Le faisceau droit se divise encore sur le miroir semi-réfléchissant E4 : son faisceau droit descend sur le miroir F4, passe par F5 et entre par la base du prisme F6, où il se sépare (le rouge sort vers le bas et le vert vers la droite). Le bleu part à gauche jusqu’au miroir E6, monte par E5 et se divise en E4 : le faisceau droit sort du plateau en E1, le faisceau dévié part à gauche et se divise encore en D4. La partie qui monte passe par D3 et D2 et atteint le cristal bleu D1. La partie droite passe par C4, monte sur le miroir B4 et s’arrête sur la source B1. Le faisceau blanc qui descend en E4 passe par E5, tourne à droite sur le miroir E6, passe par un côté du prisme F6 et sort du plateau. Plateau de départ : pointe à gauche.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Le bleu descend et s’arrête sur le mur B6. Le rouge atteint D6 en passant par le miroir D5, et le vert monte jusqu’à B1. Si l’on remet seulement B5 dans sa position de départ (pointe à gauche), la lumière blanche entre par un côté du prisme : elle ne se sépare pas et va jusqu’au miroir D5, qui l’envoie vers D6. C6 reçoit du blanc et s’allume, mais D6 reçoit aussi du blanc et, comme il ne lui faut que du rouge, reste éteint. Rien n’atteint B1 : seul C6 s’allume.',
      '2. Du bleu. Le faisceau droit monte sur le miroir F2 et atteint le cristal bleu F1, et le faisceau dévié monte au cristal magenta E1, où il rejoint le rouge. Si l’on remet seulement E2 dans sa position de départ, le faisceau droit atteint toujours F1, qui s’allume, mais le faisceau dévié descend au lieu de monter et sort du plateau. E1 ne reçoit que du rouge : il n’est pas magenta et reste éteint.',
      '3. Le vert et la lumière blanche. Le vert vient de la droite par D2 et est dévié vers le haut, vers C1 ; la lumière blanche monte depuis le miroir C3 et est déviée à gauche, vers B2. Si l’on remet seulement C2 dans sa position de départ, les deux faisceaux sont déviés de l’autre côté. Le vert n’atteint plus C1, qui ne reçoit que du rouge et ne peut pas être jaune, et rien n’atteint A1.',
      '4. Deux fois. D’abord la lumière blanche venue de C4 : son faisceau droit continue vers E4 et son faisceau dévié descend par D5 jusqu’au cristal blanc D6. Ensuite le bleu qui arrive de E4 vers la gauche : la partie déviée vers le haut passe par D3 et D2 et atteint D1, la partie droite passe par C4 et le miroir B4 et s’arrête sur la source B1. Si l’on remet seulement D4 dans sa position de départ, la lumière blanche est déviée vers le haut, vers D1, et le bleu vers le bas, vers D6. Aucun des deux cristaux ne reçoit sa couleur : aucun ne s’allume.',
    ],
  },

  id: {
    pageTitle: 'Prisma tantangan: lembar kerja cetak untuk mengantar setiap warna di antara dinding dan cermin setengah tembus',
    navLabel: 'Lembar kerja cetak: Prisma tantangan',
    desc: 'Lembar kerja cetak gratis dengan empat papan bab 3 PRISM, permainan teka-teki cahaya dari A Driven, untuk menelusuri warna-warna dari prisma melewati cermin setengah tembus dan di samping dinding sampai masing-masing tiba di kristalnya. Di setiap papan ada enam sampai delapan putaran. Untuk cetak hitam putih, dengan kunci jawaban.',
    level: 'Kelas 5–6 SD (pengayaan)',
    meta: 'Kelas 5–6 SD · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Lembar kerja dari empat papan bab 3 yang butuh enam sampai delapan putaran. Isinya satu lembar A4 (bolak-balik) dan kunci jawaban satu halaman untuk guru. Di halaman depan, kamu mengerjakan papan dengan dinding di samping prisma, papan tempat merah dan biru sampai ke kristal magenta lewat jalan berbeda, papan yang menyalakan kristal putih dan kuning sekaligus, dan papan tempat satu cermin setengah tembus harus menangani dua berkas berbeda. Di halaman belakang, kamu memikirkan kristal yang menerima warna berlebih, satu warna yang dibagi dua, dua berkas yang memakai satu cermin, dan cermin setengah tembus yang menerima dua berkas bergantian.',
      'Bisa dikerjakan dengan cetakan hitam putih: setiap warna cahaya juga ditandai bentuk (merah △, hijau □, biru ○, dan cahaya putih ketiganya). Kristal kuning digambar △□ dan kristal magenta △○.',
      'Pada prisma sungguhan, cahaya menyebar menjadi pita warna yang bersambung: merah paling sedikit dibelokkan, biru dan ungu paling banyak. Permainan ini menyederhanakannya dengan satu aturan: merah, hijau, dan biru lurus, ke kiri, dan ke kanan. Topik ini berkaitan dengan materi cahaya pada IPA SD fase C dan IPA SMP fase D (Kurikulum Merdeka); pembagian menjadi tiga berkas adalah pengayaan. Akan lebih mudah jika kamu sudah mengerjakan lembar kerja “Prisma tingkat menengah”.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: dispersi cahaya',

    kicker: 'Lembar kerja PRISM · Prisma tantangan',
    title: 'Prisma tantangan',
    subtitle: 'Di antara dinding dan cermin setengah tembus, setiap warna ke kristalnya',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya putih keluar dari sumber cahaya (kotak dengan panah kecil) searah panah dan bergerak lurus sampai menabrak sesuatu. Berkas yang bersilangan tidak saling memengaruhi. Kotak bergaris miring adalah dinding: cahaya yang sampai ke dinding atau ke sumber cahaya berhenti di situ.',
      'Prisma (segitiga dengan satu sisi tebal) hanya menguraikan cahaya putih menjadi tiga warna jika cahaya itu, yang bergerak ke arah ujung, masuk lewat alas tebal. Merah lurus, hijau ke kiri, biru ke kanan (kiri dan kanan bagi orang yang menghadap ke arah gerak cahaya). Cahaya yang sudah berwarna, dan cahaya putih yang masuk lewat sisi, lewat lurus tanpa terurai.',
      'Cermin membelokkan cahaya 90°. Cermin setengah tembus (kepingan bergaris dua) menghasilkan dua berkas berwarna sama: satu lurus, satu berbelok. Setiap ketukan memutar cermin, cermin setengah tembus, atau prisma 90° searah jarum jam. Sumber cahaya, kristal, dan dinding tidak bergerak. Kristal (segi enam) menyala jika semua warna yang tergambar di dalamnya sampai, dan tidak ada warna lain. Warna yang tidak diperlukan boleh keluar papan.',
    ],
    legendH: 'Simbol',
    legend: { white: 'Sumber cahaya putih', mirror: 'Cermin', splitter: 'Cermin setengah tembus', prism: 'Prisma', crystal: 'Kristal', r: 'merah', g: 'hijau', b: 'biru' },
    task: 'Lingkari kepingan yang harus diputar (tulis jumlah putarannya jika lebih dari sekali) dan gambar dengan pensil cahaya dari sumber ke kristal. Gambar terpisah setiap warna prisma dan setiap berkas dari cermin setengah tembus.',
    boards: [
      { name: 'Prisma di samping dinding', goal: 'Nyalakan kristal hijau (□), kedua dari kiri di baris atas, serta kristal putih (△□○) dan merah (△) di baris bawah.', taps: 'Prisma dua kali dan empat kepingan masing-masing sekali (6 putaran).', hint: 'Cahaya putih keluar dari tepi kanan ke kiri. Petak tepat di bawah prisma adalah dinding. Coba kirim cahaya putih yang tidak terurai ke kristal putih; kristal merah hanya boleh menerima merah.' },
      { name: 'Biru membantu magenta', goal: 'Nyalakan kristal biru (○) di pojok kanan atas, kristal magenta (△○), kedua dari kanan di baris atas, dan kristal hijau (□) di pojok kiri bawah.', taps: 'Prisma tiga kali dan empat kepingan masing-masing sekali (7 putaran).', hint: 'Cahaya putih naik dari petak ketiga di baris bawah. Magenta butuh merah dan biru sekaligus. Kedua cermin setengah tembus ada di dua baris teratas.' },
      { name: 'Putih utuh, sisanya terurai', goal: 'Nyalakan kristal kuning (△□), ketiga dari kiri di baris atas, dan kristal putih (△□○) di pojok kiri atas.', taps: 'Prisma tiga kali dan lima kepingan masing-masing sekali (8 putaran).', hint: 'Cahaya putih naik dari petak kedua dari kanan di baris bawah. Putih butuh cahaya putih yang tidak terurai, dan kuning butuh merah dan hijau dari prisma. Kedua cermin setengah tembus ada di kolom E.' },
      { name: 'Biru yang kembali', goal: 'Nyalakan kristal biru (○), keempat dari kiri di baris atas, dan kristal putih (△□○), keempat dari kiri di baris bawah.', taps: 'Prisma tiga kali dan lima kepingan masing-masing sekali (8 putaran).', hint: 'Cahaya putih turun dari petak kedua di baris atas. Kedua cermin setengah tembus ada di baris 4. Setelah keluar dari prisma, biru harus dikirim sebuah cermin ke atas sampai ke kristal biru.' },
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 85, 88, 89, dan 90 di aplikasi PRISM, dari bab 3 “Disperse” (menguraikan).',

    page2H: 'Hal lain untuk dipikirkan di papan prisma',
    page2Note: 'Papan selesai = papan setelah halaman depan diselesaikan. Papan awal = sebelum apa pun diputar.',
    concepts: [
      {
        h: 'Satu warna berlebih membuat kristal padam',
        body: 'Kristal menyala jika yang sampai tepat warna yang tergambar, bukan sekadar jika warna itu termasuk di antara yang sampai. Cahaya putih tidak menyalakan kristal merah, meskipun mengandung merah. Warna prisma yang tidak kamu pakai harus berakhir di luar papan, di dinding, atau di sumber cahaya.',
        q: 'Pada papan 1 yang sudah selesai, di mana biru dari prisma berakhir? Ke kristal mana merah sampai, dan ke kristal mana hijau?',
        q2: 'Pada papan 1 yang sudah selesai, jika hanya prisma B5 dikembalikan ke bentuk awalnya (ujung ke kiri), warna apa yang sampai ke kristal C6 dan D6? Mana yang menyala?',
        lines: 6,
      },
      {
        h: 'Satu warna dibagi dua',
        body: 'Cermin setengah tembus juga membagi cahaya berwarna, menjadi dua berkas berwarna sama. Berkas biru dari prisma bisa dibagi agar sebagian sampai ke kristal biru dan sebagian lagi ke kristal magenta, tempat ia bergabung dengan merah.',
        q: 'Pada papan 2 yang sudah selesai, warna apa yang sampai ke cermin setengah tembus E2? Ke kristal mana masing-masing dari dua berkas yang keluar darinya?',
        q2: 'Pada papan 2 yang sudah selesai, jika hanya E2 dikembalikan ke bentuk awalnya, warna apa yang sampai ke kristal F1 dan E1? Apakah menyala?',
        lines: 6,
      },
      {
        h: 'Dua berkas, satu cermin',
        body: 'Satu cermin tidak hanya melayani satu berkas. Jika dua berkas dari arah berbeda sampai ke cermin yang sama, masing-masing berbelok sendiri-sendiri. Karena itu, saat menentukan cara memutar cermin itu, kamu harus memperhitungkan semua berkas yang melewatinya.',
        q: 'Pada papan 3 yang sudah selesai, dua berkas apa yang sampai ke cermin C2? Dari mana masing-masing datang, dan ke mana berbeloknya?',
        q2: 'Pada papan 3 yang sudah selesai, jika hanya C2 dikembalikan ke bentuk awalnya, warna apa yang sampai ke kristal C1 dan A1?',
        lines: 6,
      },
      {
        h: 'Satu cermin setengah tembus, dua tugas',
        body: 'Cahaya bisa dua kali sampai ke cermin setengah tembus yang sama. Jika cahaya putih datang lebih dulu lalu sebuah warna kembali kemudian, keduanya sama-sama dibagi menjadi berkas lurus dan berkas belok.',
        q: 'Pada papan 4 yang sudah selesai, berapa kali cahaya sampai ke cermin setengah tembus D4? Apa warnanya setiap kali, dan ke mana berkas yang keluar pergi?',
        q2: 'Pada papan 4 yang sudah selesai, jika hanya D4 dikembalikan ke bentuk awalnya, warna apa yang sampai ke kristal D1 dan D6? Apakah menyala?',
        lines: 6,
      },
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk memainkan teka-teki cahaya harian di peramban, baru setiap hari. Ada papan dengan prisma.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prisma adalah topik pengayaan, berkaitan dengan materi cahaya di IPA SD dan SMP (Kurikulum Merdeka).',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Jawaban dan penjelasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada gambar jawaban',
    beamLegend: { white: 'putih', r: 'merah', g: 'hijau', b: 'biru', tap: 'jumlah ketukan' },
    answers: [
      { taps: 'Putar sekali cermin setengah tembus C4 dan cermin A4, A5, dan D5, serta dua kali prisma B5.', path: 'Cahaya putih dari F4 ke kiri melewati E4 dan D4 lalu terbagi di cermin setengah tembus C4. Berkas lurus melewati B4, turun di cermin A4, berbelok ke kanan di cermin A5, dan masuk lewat alas prisma B5, tempat ia terurai. Merah ke kanan lewat C5, turun di cermin D5, dan sampai ke kristal D6. Hijau naik lewat B4, B3, dan B2 sampai kristal B1. Biru turun dan berakhir di dinding B6. Berkas putih yang turun di C4 melewati C5 (bersilangan dengan merah) dan sampai ke kristal putih C6. Papan awal: ujung ke kiri.' },
      { taps: 'Putar tiga kali prisma C2, serta sekali cermin A2 dan F2 dan cermin setengah tembus E2 dan C1.', path: 'Cahaya putih dari C6 naik melewati C5, C4, dan C3 lalu masuk lewat alas prisma C2, tempat ia terurai. Merah naik ke cermin setengah tembus C1: berkas lurus keluar papan, berkas belok melewati D1 dan sampai ke kristal E1. Hijau ke kiri lewat B2, turun di cermin A2, melewati A3, A4, dan A5, dan sampai ke kristal A6. Biru ke kanan lewat D2 sampai cermin setengah tembus E2: berkas lurus naik di cermin F2 dan sampai ke kristal F1, berkas belok naik ke kristal E1. E1 menerima merah dan biru, menjadi magenta. Papan awal: ujung ke kanan.' },
      { taps: 'Putar tiga kali prisma E2, serta sekali cermin setengah tembus E3 dan E1 dan cermin C3, C2, dan A2.', path: 'Cahaya putih dari E6 naik melewati E5 dan E4 lalu terbagi di cermin setengah tembus E3. Berkas lurus masuk lewat alas prisma E2, tempat ia terurai. Merah naik ke cermin setengah tembus E1: berkas lurus keluar papan, berkas belok melewati D1 dan sampai ke kristal C1. Hijau ke kiri lewat D2, naik di cermin C2, dan sampai ke kristal C1, bergabung dengan merah menjadi kuning. Biru keluar papan di F2. Berkas putih yang berbelok ke kiri di E3 melewati D3, naik di cermin C3, berbelok ke kiri di cermin C2 (cermin yang juga dipakai hijau), melewati B2, naik di cermin A2, dan sampai ke kristal putih A1. Papan awal: ujung ke kanan.' },
      { taps: 'Putar tiga kali prisma F6, serta sekali cermin B4, E6, dan F4 dan cermin setengah tembus D4 dan E4.', path: 'Cahaya putih dari B1 turun melewati B2 dan B3, berbelok ke kanan di cermin B4, melewati C4, dan terbagi di cermin setengah tembus D4. Berkas yang turun melewati D5 dan sampai ke kristal putih D6. Berkas lurus terbagi lagi di cermin setengah tembus E4: berkas lurusnya turun di cermin F4, melewati F5, dan masuk lewat alas prisma F6, tempat ia terurai (merah keluar ke bawah dan hijau ke kanan). Biru ke kiri sampai cermin E6, naik lewat E5, dan terbagi di E4: berkas lurus keluar papan di E1, berkas belok ke kiri dan terbagi lagi di D4. Bagian yang naik melewati D3 dan D2 dan sampai ke kristal biru D1. Bagian yang lurus melewati C4, naik di cermin B4, dan berakhir di sumber cahaya B1. Berkas putih yang turun di E4 melewati E5, berbelok ke kanan di cermin E6, lewat sisi prisma F6, dan keluar papan. Papan awal: ujung ke kiri.' },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Biru turun dan berakhir di dinding B6. Merah sampai ke D6 lewat cermin D5, dan hijau naik ke B1. Jika hanya B5 dikembalikan ke bentuk awalnya (ujung ke kiri), cahaya putih masuk lewat sisi prisma, tidak terurai, dan terus ke cermin D5, yang menurunkannya ke D6. C6 menerima cahaya putih dan menyala, tetapi D6 juga menerima cahaya putih dan, karena hanya butuh merah, tetap padam. Tidak ada yang sampai ke B1, jadi hanya C6 yang menyala.',
      '2. Biru. Berkas lurus naik di cermin F2 dan sampai ke kristal biru F1, dan berkas belok naik ke kristal magenta E1, tempat ia bergabung dengan merah. Jika hanya E2 dikembalikan ke bentuk awalnya, berkas lurus tetap sampai ke F1, yang menyala, tetapi berkas belok turun, bukan naik, dan keluar papan. E1 hanya menerima merah, jadi bukan magenta dan tetap padam.',
      '3. Hijau dan cahaya putih. Hijau datang dari kanan lewat D2 dan berbelok ke atas, ke C1; cahaya putih naik dari cermin C3 dan berbelok ke kiri, ke B2. Jika hanya C2 dikembalikan ke bentuk awalnya, kedua berkas berbelok ke arah sebaliknya. Hijau tidak lagi sampai ke C1, jadi C1 hanya menerima merah dan tidak bisa kuning, dan tidak ada yang sampai ke A1.',
      '4. Dua kali. Pertama, cahaya putih dari C4: berkas lurusnya terus ke E4 dan berkas beloknya turun lewat D5 ke kristal putih D6. Kemudian, biru yang datang dari E4 ke arah kiri: bagian yang naik melewati D3 dan D2 dan sampai ke D1, dan bagian yang lurus melewati C4 dan cermin B4 lalu berakhir di sumber cahaya B1. Jika hanya D4 dikembalikan ke bentuk awalnya, cahaya putih berbelok ke atas, ke D1, dan biru ke bawah, ke D6. Tidak ada kristal yang menerima warnanya, jadi tidak ada yang menyala.',
    ],
  },

  de: {
    pageTitle: 'Prisma – Herausforderung: Arbeitsblatt zum Ausdrucken, um jede Farbe zwischen Wänden und halbdurchlässigen Spiegeln ans Ziel zu bringen',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Prisma – Herausforderung',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken mit vier Brettern aus Kapitel 3 von PRISM, dem Lichträtsel von A Driven: Du verfolgst die Farben eines Prismas durch halbdurchlässige Spiegel und an einer Wand vorbei, bis jede ihren Kristall erreicht. Pro Brett sind sechs bis acht Drehungen nötig. Für Schwarz-Weiß-Druck, mit Lösungen.',
    level: 'Klasse 5 und 6 (Vertiefung)',
    meta: 'Klasse 5 und 6 · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Ein Arbeitsblatt aus vier Brettern von Kapitel 3, die sechs bis acht Drehungen brauchen. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) und einer Lösungsseite für Lehrkräfte. Auf der Vorderseite löst du ein Brett mit einer Wand neben dem Prisma, eines, auf dem Rot und Blau auf verschiedenen Wegen einen magentafarbenen Kristall erreichen, eines, das einen weißen und einen gelben Kristall zugleich leuchten lässt, und eines, auf dem ein einziger halbdurchlässiger Spiegel zwei verschiedene Strahlen bedienen muss. Auf der Rückseite denkst du über einen Kristall nach, der eine Farbe zu viel bekommt, über eine Farbe, die in zwei geteilt wird, über zwei Strahlen, die sich einen Spiegel teilen, und über einen halbdurchlässigen Spiegel, der nacheinander zwei Strahlen empfängt.',
      'Es funktioniert auch in Schwarz-Weiß: Jede Lichtfarbe hat auch eine Form (Rot △, Grün □, Blau ○, weißes Licht alle drei). Der gelbe Kristall ist als △□ gezeichnet, der magentafarbene als △○.',
      'In einem echten Prisma fächert sich das Licht zu einem durchgehenden Farbband auf: Rot wird am wenigsten gebrochen, Blau und Violett am stärksten. Das Spiel vereinfacht das zu einer Regel: Rot, Grün und Blau gehen geradeaus, nach links und nach rechts. Im Lehrplan steht das in Bezug zum Thema Licht im Sachunterricht der Grundschule und zur Optik im Physikunterricht der Sekundarstufe I (je nach Bundesland unterschiedlich); die Aufteilung in drei Strahlen ist eine Vertiefung. Leichter geht es nach dem Arbeitsblatt „Prisma – Mittelstufe“.',
      'Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven).',
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen mit Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Jedes Prinzip genauer: der Leitfaden für Lehrkräfte',
    learnLink: 'Begriff: Dispersion des Lichts',

    kicker: 'PRISM-Arbeitsblatt · Prisma – Herausforderung',
    title: 'Prisma – Herausforderung',
    subtitle: 'Zwischen Wänden und halbdurchlässigen Spiegeln: jede Farbe zu ihrem Kristall',
    fields: ['Name', 'Klasse', 'Datum'],
    rulesH: 'So wird gespielt',
    rules: [
      'Weißes Licht verlässt die Lichtquelle (das Kästchen mit kleinem Pfeil) in Pfeilrichtung und läuft geradeaus, bis es auf etwas trifft. Sich kreuzende Strahlen beeinflussen sich nicht. Das schraffierte Kästchen ist eine Wand: Licht, das eine Wand oder eine Lichtquelle erreicht, endet dort.',
      'Ein Prisma (das Dreieck mit einer dicken Seite) zerlegt weißes Licht nur dann in drei Farben, wenn es in Richtung Spitze läuft und durch die dicke Grundseite eintritt. Rot geht geradeaus, Grün nach links, Blau nach rechts (links und rechts in Laufrichtung des Lichts gesehen). Bereits farbiges Licht und weißes Licht, das durch eine Seite eintritt, gehen unzerlegt geradeaus.',
      'Ein Spiegel lenkt Licht um 90° ab. Ein halbdurchlässiger Spiegel (das Teil mit zwei Linien) macht zwei Strahlen gleicher Farbe: einer geht geradeaus, einer wird abgelenkt. Jedes Antippen dreht einen Spiegel, halbdurchlässigen Spiegel oder ein Prisma um 90° im Uhrzeigersinn. Lichtquellen, Kristalle und Wände bewegen sich nicht. Ein Kristall (Sechseck) leuchtet, wenn alle eingezeichneten Farben ankommen und keine andere. Unnötige Farben dürfen das Brett verlassen.',
    ],
    legendH: 'Zeichen',
    legend: { white: 'Weißlichtquelle', mirror: 'Spiegel', splitter: 'Halbdurchlässiger Spiegel', prism: 'Prisma', crystal: 'Kristall', r: 'Rot', g: 'Grün', b: 'Blau' },
    task: 'Kreise die Teile ein, die du drehen musst (bei mehreren Drehungen die Anzahl dazuschreiben), und zeichne mit Bleistift das Licht von der Quelle bis zu den Kristallen. Zeichne jede Prismenfarbe und jeden Strahl eines halbdurchlässigen Spiegels einzeln.',
    boards: [
      { name: 'Ein Prisma neben einer Wand', goal: 'Bring den grünen Kristall (□), oben der zweite von links, sowie den weißen (△□○) und den roten (△) in der untersten Reihe zum Leuchten.', taps: 'Prisma zweimal, vier Teile je einmal (6 Drehungen).', hint: 'Weißes Licht startet am rechten Rand nach links. Das Feld direkt unter dem Prisma ist eine Wand. Schick unzerlegtes weißes Licht zum weißen Kristall; der rote darf nur Rot bekommen.' },
      { name: 'Blau hilft Magenta', goal: 'Bring den blauen Kristall (○) oben rechts, den magentafarbenen (△○), oben der zweite von rechts, und den grünen (□) unten links zum Leuchten.', taps: 'Prisma dreimal, vier Teile je einmal (7 Drehungen).', hint: 'Weißes Licht läuft vom dritten Feld der untersten Reihe nach oben. Magenta braucht Rot und Blau zugleich. Die beiden halbdurchlässigen Spiegel liegen in den oberen zwei Reihen.' },
      { name: 'Weiß bleibt ganz, der Rest zerlegt', goal: 'Bring den gelben Kristall (△□), oben der dritte von links, und den weißen (△□○) oben links zum Leuchten.', taps: 'Prisma dreimal, fünf Teile je einmal (8 Drehungen).', hint: 'Weißes Licht läuft vom zweiten Feld von rechts in der untersten Reihe nach oben. Weiß braucht unzerlegtes weißes Licht, Gelb das Rot und Grün des Prismas. Beide halbdurchlässigen Spiegel liegen in Spalte E.' },
      { name: 'Blau auf dem Rückweg', goal: 'Bring den blauen Kristall (○), oben der vierte von links, und den weißen (△□○), unten der vierte von links, zum Leuchten.', taps: 'Prisma dreimal, fünf Teile je einmal (8 Drehungen).', hint: 'Weißes Licht läuft vom zweiten Feld der obersten Reihe nach unten. Beide halbdurchlässigen Spiegel liegen in Reihe 4. Nach dem Prisma muss ein Spiegel das Blau nach oben zum blauen Kristall schicken.' },
    ],
    answerLine: 'Gedrehte Bretter',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 85, 88, 89 und 90 der PRISM-App, aus Kapitel 3 „Disperse“ (zerstreuen).',

    page2H: 'Noch mehr zum Nachdenken über Prismenfelder',
    page2Note: 'Gelöstes Brett = das Brett nach der Vorderseite. Startbrett = bevor etwas gedreht wird.',
    concepts: [
      {
        h: 'Eine Farbe zu viel lässt den Kristall dunkel',
        body: 'Ein Kristall leuchtet, wenn genau die eingezeichnete Farbe ankommt – nicht schon dann, wenn sie unter den ankommenden Farben ist. Weißes Licht lässt einen roten Kristall nicht leuchten, obwohl es Rot enthält. Prismenfarben, die du nicht brauchst, müssen außerhalb des Bretts, an einer Wand oder an einer Lichtquelle enden.',
        q: 'Wo endet auf dem gelösten Brett 1 das Blau aus dem Prisma? Welchen Kristall erreicht das Rot, welchen das Grün?',
        q2: 'Wenn auf dem gelösten Brett 1 nur das Prisma B5 in seine Anfangsform zurückgedreht wird (Spitze nach links): Welche Farben erreichen die Kristalle C6 und D6? Welcher leuchtet?',
        lines: 6,
      },
      {
        h: 'Eine Farbe, in zwei geteilt',
        body: 'Ein halbdurchlässiger Spiegel teilt auch farbiges Licht, in zwei Strahlen gleicher Farbe. Ein blauer Strahl aus dem Prisma lässt sich so teilen, dass ein Teil einen blauen Kristall erreicht und der andere einen magentafarbenen, wo er sich mit Rot trifft.',
        q: 'Welche Farbe erreicht auf dem gelösten Brett 2 den halbdurchlässigen Spiegel E2? Zu welchem Kristall geht jeder der beiden Strahlen, die ihn verlassen?',
        q2: 'Wenn auf dem gelösten Brett 2 nur E2 in seine Anfangsform zurückgedreht wird: Welche Farben erreichen die Kristalle F1 und E1? Leuchten sie?',
        lines: 6,
      },
      {
        h: 'Zwei Strahlen, ein Spiegel',
        body: 'Ein Spiegel dient nicht nur einem Strahl. Erreichen zwei Strahlen aus verschiedenen Richtungen denselben Spiegel, wird jeder für sich abgelenkt. Wenn du entscheidest, wie du diesen Spiegel drehst, musst du deshalb alle Strahlen beachten, die ihn treffen.',
        q: 'Welche zwei Strahlen erreichen auf dem gelösten Brett 3 den Spiegel C2? Woher kommt jeder, und wohin wird er abgelenkt?',
        q2: 'Wenn auf dem gelösten Brett 3 nur C2 in seine Anfangsform zurückgedreht wird: Welche Farben erreichen die Kristalle C1 und A1?',
        lines: 6,
      },
      {
        h: 'Ein halbdurchlässiger Spiegel, zwei Aufgaben',
        body: 'Licht kann denselben halbdurchlässigen Spiegel zweimal erreichen. Kommt zuerst weißes Licht und später eine zurückkehrende Farbe, wird beide Male in einen geraden und einen abgelenkten Strahl geteilt.',
        q: 'Wie oft erreicht auf dem gelösten Brett 4 Licht den halbdurchlässigen Spiegel D4? Welche Farbe hat es jedes Mal, und wohin gehen die Strahlen, die ihn verlassen?',
        q2: 'Wenn auf dem gelösten Brett 4 nur D4 in seine Anfangsform zurückgedreht wird: Welche Farben erreichen die Kristalle D1 und D6? Leuchten sie?',
        lines: 6,
      },
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Mit der Handykamera scannen und das tägliche Lichträtsel direkt im Browser spielen – jeden Tag neu. Manche Bretter haben Prismen.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prismen sind ein Vertiefungsthema, in Bezug zum Thema Licht in Sachunterricht und Physik (Sekundarstufe I).',
    license: 'CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Das Licht in den Lösungsbildern',
    beamLegend: { white: 'Weiß', r: 'Rot', g: 'Grün', b: 'Blau', tap: 'Anzahl der Drehungen' },
    answers: [
      { taps: 'Drehe den halbdurchlässigen Spiegel C4 und die Spiegel A4, A5 und D5 je einmal, das Prisma B5 zweimal.', path: 'Weißes Licht läuft von F4 nach links über E4 und D4 und wird am halbdurchlässigen Spiegel C4 geteilt. Der gerade Strahl läuft über B4, wird am Spiegel A4 nach unten und am Spiegel A5 nach rechts gelenkt und tritt durch die Grundseite des Prismas B5 ein, wo er zerlegt wird. Rot läuft nach rechts über C5, wird am Spiegel D5 nach unten gelenkt und erreicht den Kristall D6. Grün läuft über B4, B3 und B2 nach oben zum Kristall B1. Blau läuft nach unten und endet an der Wand B6. Der in C4 nach unten gelenkte Weißstrahl läuft über C5 (kreuzt das Rot) und erreicht den weißen Kristall C6. Startbrett: Spitze nach links.' },
      { taps: 'Drehe das Prisma C2 dreimal, die Spiegel A2 und F2 und die halbdurchlässigen Spiegel E2 und C1 je einmal.', path: 'Weißes Licht läuft von C6 über C5, C4 und C3 nach oben und tritt durch die Grundseite des Prismas C2 ein, wo es zerlegt wird. Rot läuft nach oben zum halbdurchlässigen Spiegel C1: Der gerade Strahl verlässt das Brett, der abgelenkte läuft über D1 zum Kristall E1. Grün läuft nach links über B2, wird am Spiegel A2 nach unten gelenkt, läuft über A3, A4 und A5 und erreicht den Kristall A6. Blau läuft nach rechts über D2 zum halbdurchlässigen Spiegel E2: Der gerade Strahl wird am Spiegel F2 nach oben gelenkt und erreicht den Kristall F1, der abgelenkte läuft nach oben zum Kristall E1. E1 bekommt Rot und Blau, das ergibt Magenta. Startbrett: Spitze nach rechts.' },
      { taps: 'Drehe das Prisma E2 dreimal, die halbdurchlässigen Spiegel E3 und E1 und die Spiegel C3, C2 und A2 je einmal.', path: 'Weißes Licht läuft von E6 über E5 und E4 nach oben und wird am halbdurchlässigen Spiegel E3 geteilt. Der gerade Strahl tritt durch die Grundseite des Prismas E2 ein, wo er zerlegt wird. Rot läuft nach oben zum halbdurchlässigen Spiegel E1: Der gerade Strahl verlässt das Brett, der abgelenkte läuft über D1 zum Kristall C1. Grün läuft nach links über D2, wird am Spiegel C2 nach oben gelenkt und erreicht C1, wo es mit Rot Gelb ergibt. Blau verlässt das Brett bei F2. Der in E3 nach links gelenkte weiße Strahl läuft über D3, wird am Spiegel C3 nach oben und am Spiegel C2 (den auch das Grün nutzt) nach links gelenkt, läuft über B2, wird am Spiegel A2 nach oben gelenkt und erreicht den weißen Kristall A1. Startbrett: Spitze nach rechts.' },
      { taps: 'Drehe das Prisma F6 dreimal, die Spiegel B4, E6 und F4 und die halbdurchlässigen Spiegel D4 und E4 je einmal.', path: 'Weißes Licht läuft von B1 über B2 und B3 nach unten, wird am Spiegel B4 nach rechts gelenkt, läuft über C4 und wird am halbdurchlässigen Spiegel D4 geteilt. Der Strahl nach unten läuft über D5 zum weißen Kristall D6. Der gerade Strahl wird am halbdurchlässigen Spiegel E4 noch einmal geteilt: Sein gerader Strahl wird am Spiegel F4 nach unten gelenkt, läuft über F5 und tritt durch die Grundseite des Prismas F6 ein, wo er zerlegt wird (Rot verlässt das Brett nach unten, Grün nach rechts). Blau läuft nach links zum Spiegel E6, über E5 nach oben und wird in E4 geteilt: Der gerade Strahl verlässt das Brett bei E1, der abgelenkte läuft nach links und wird in D4 noch einmal geteilt. Der Teil nach oben läuft über D3 und D2 zum blauen Kristall D1. Der gerade Teil läuft über C4, wird am Spiegel B4 nach oben gelenkt und endet an der Lichtquelle B1. Der in E4 nach unten gelenkte weiße Strahl läuft über E5, wird am Spiegel E6 nach rechts gelenkt, geht durch eine Seite des Prismas F6 und verlässt das Brett. Startbrett: Spitze nach links.' },
    ],
    conceptAnswersH: 'Lösungen der Rückseite',
    conceptAnswers: [
      '1. Blau läuft nach unten und endet an der Wand B6. Rot erreicht D6 über den Spiegel D5, Grün läuft nach oben zu B1. Wird nur B5 in seine Anfangsform zurückgedreht (Spitze nach links), tritt das weiße Licht durch eine Seite des Prismas ein, wird nicht zerlegt und läuft weiter zum Spiegel D5, der es nach unten zu D6 lenkt. C6 bekommt weißes Licht und leuchtet, aber auch D6 bekommt weißes Licht und bleibt dunkel, weil es nur Rot braucht. B1 erreicht nichts; nur C6 leuchtet.',
      '2. Blau. Der gerade Strahl wird am Spiegel F2 nach oben gelenkt und erreicht den blauen Kristall F1, der abgelenkte läuft nach oben zum magentafarbenen Kristall E1, wo er sich mit Rot trifft. Wird nur E2 in seine Anfangsform zurückgedreht, erreicht der gerade Strahl weiterhin F1, der leuchtet; der abgelenkte läuft aber nach unten statt nach oben und verlässt das Brett. E1 bekommt nur Rot, ist also nicht Magenta und bleibt dunkel.',
      '3. Das Grün und das weiße Licht. Das Grün kommt von rechts über D2 und wird nach oben zu C1 gelenkt; das weiße Licht kommt vom Spiegel C3 nach oben und wird nach links zu B2 gelenkt. Wird nur C2 in seine Anfangsform zurückgedreht, werden beide Strahlen zur anderen Seite gelenkt. Das Grün erreicht C1 nicht mehr, C1 bekommt nur Rot und kann nicht gelb werden, und A1 erreicht nichts.',
      '4. Zweimal. Zuerst das weiße Licht aus C4: Sein gerader Strahl läuft weiter zu E4, der abgelenkte über D5 nach unten zum weißen Kristall D6. Danach das Blau, das von E4 nach links kommt: Der Teil nach oben läuft über D3 und D2 zu D1, der gerade Teil über C4 und den Spiegel B4 und endet an der Lichtquelle B1. Wird nur D4 in seine Anfangsform zurückgedreht, wird das weiße Licht nach oben zu D1 gelenkt und das Blau nach unten zu D6. Keiner der beiden Kristalle bekommt seine Farbe; keiner leuchtet.',
    ],
  },

  'pt-BR': {
    pageTitle: 'Prisma desafio: atividade para imprimir sobre levar cada cor entre paredes e espelhos semitransparentes',
    navLabel: 'Atividade para imprimir: Prisma desafio',
    desc: 'Atividade gratuita para imprimir com quatro tabuleiros do capítulo 3 de PRISM, o jogo de quebra-cabeças de luz da A Driven, para seguir as cores de um prisma através de espelhos semitransparentes e ao lado de uma parede até cada uma chegar ao seu cristal. É preciso girar de seis a oito vezes em cada tabuleiro. Para imprimir em preto e branco, com gabarito.',
    level: '5º e 6º ano (aprofundamento)',
    meta: '5º e 6º ano · 2 páginas A4 + gabarito de 1 página · Material: um lápis',
    intro: [
      'Atividade feita com quatro tabuleiros do capítulo 3 que pedem de seis a oito giros. Tem uma folha A4 (frente e verso) e um gabarito de uma página para o professor. Na frente, você resolve um tabuleiro com uma parede ao lado do prisma, outro em que o vermelho e o azul chegam por caminhos diferentes a um cristal magenta, outro que acende ao mesmo tempo um cristal branco e um amarelo, e outro em que um único espelho semitransparente precisa cuidar de dois feixes diferentes. No verso, você pensa em um cristal que recebe uma cor a mais, em uma cor dividida em duas, em dois feixes que dividem um espelho e em um espelho semitransparente que recebe dois feixes, um depois do outro.',
      'Dá para resolver em preto e branco: cada cor de luz também tem uma forma (vermelho △, verde □, azul ○, e a luz branca, as três). O cristal amarelo é desenhado △□ e o magenta, △○.',
      'Num prisma de verdade, a luz se abre numa faixa contínua de cores: o vermelho é o que menos se desvia, e o azul e o violeta, os que mais. O jogo simplifica isso com uma regra: o vermelho, o verde e o azul seguem reto, para a esquerda e para a direita. O tema se relaciona com os conteúdos sobre luz de Ciências nos anos iniciais e finais do Ensino Fundamental (BNCC); a divisão em três feixes é um aprofundamento. Fica mais fácil depois da atividade “Prisma intermediário”.',
      'Publicada com licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).',
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver respostas e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Cada princípio em detalhe: guia para professores',
    learnLink: 'Conceito: a dispersão da luz',

    kicker: 'Atividade PRISM · Prisma desafio',
    title: 'Prisma desafio',
    subtitle: 'Entre paredes e espelhos semitransparentes, cada cor ao seu cristal',
    fields: ['Nome', 'Turma', 'Data'],
    rulesH: 'Como jogar',
    rules: [
      'A luz branca sai da fonte de luz (o quadrado com uma setinha) no sentido da seta e segue reto até encontrar algo. Feixes que se cruzam não se afetam. O quadrado hachurado é uma parede: a luz que chega a uma parede ou a uma fonte termina ali.',
      'Um prisma (o triângulo com um lado grosso) só separa a luz branca em três cores se a luz, que vai em direção à ponta, entra pela base grossa. O vermelho segue reto, o verde vai para a esquerda e o azul para a direita (esquerda e direita para quem olha no sentido em que a luz vai). A luz que já tem cor, e a luz branca que entra por um lado, passam reto sem se separar.',
      'Um espelho desvia a luz em 90°. Um espelho semitransparente (a peça de duas linhas) dá dois feixes da mesma cor: um segue reto e o outro vira. Cada toque gira um espelho, um espelho semitransparente ou um prisma 90° no sentido horário. Fontes, cristais e paredes não se movem. Um cristal (hexágono) acende quando chegam todas as cores desenhadas dentro dele e nenhuma outra. As cores que não são necessárias podem sair do tabuleiro.',
    ],
    legendH: 'Símbolos',
    legend: { white: 'Fonte de luz branca', mirror: 'Espelho', splitter: 'Espelho semitransparente', prism: 'Prisma', crystal: 'Cristal', r: 'vermelho', g: 'verde', b: 'azul' },
    task: 'Circule as peças que precisam girar (se girarem mais de uma vez, escreva quantas) e desenhe a lápis a luz da fonte até os cristais. Desenhe separadamente cada cor do prisma e cada feixe de um espelho semitransparente.',
    boards: [
      { name: 'Um prisma ao lado de uma parede', goal: 'Acenda o cristal verde (□), segundo da esquerda na fileira de cima, e o branco (△□○) e o vermelho (△) da fileira de baixo.', taps: 'O prisma duas vezes e quatro peças uma vez cada (6 giros).', hint: 'A luz branca sai da borda direita para a esquerda. A casa logo abaixo do prisma é uma parede. Tente mandar luz branca não separada ao cristal branco; ao vermelho só pode chegar vermelho.' },
      { name: 'O azul ajuda o magenta', goal: 'Acenda o cristal azul (○) do canto superior direito, o magenta (△○), segundo da direita na fileira de cima, e o verde (□) do canto inferior esquerdo.', taps: 'O prisma três vezes e quatro peças uma vez cada (7 giros).', hint: 'A luz branca sobe a partir da terceira casa da fileira de baixo. O magenta precisa de vermelho e azul ao mesmo tempo. Os dois espelhos semitransparentes estão nas duas fileiras de cima.' },
      { name: 'O branco inteiro, o resto separado', goal: 'Acenda o cristal amarelo (△□), terceiro da esquerda na fileira de cima, e o branco (△□○) do canto superior esquerdo.', taps: 'O prisma três vezes e cinco peças uma vez cada (8 giros).', hint: 'A luz branca sobe a partir da segunda casa da direita na fileira de baixo. O branco precisa de luz branca não separada, e o amarelo, do vermelho e do verde do prisma. Os dois espelhos semitransparentes estão na coluna E.' },
      { name: 'O azul de volta', goal: 'Acenda o cristal azul (○), quarto da esquerda na fileira de cima, e o branco (△□○), quarto da esquerda na fileira de baixo.', taps: 'O prisma três vezes e cinco peças uma vez cada (8 giros).', hint: 'A luz branca desce a partir da segunda casa da fileira de cima. Os dois espelhos semitransparentes estão na fileira 4. Depois do prisma, um espelho precisa mandar o azul para cima, até o cristal azul.' },
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 85, 88, 89 e 90 do app PRISM, do capítulo 3, “Disperse” (dispersar).',

    page2H: 'Mais coisas para pensar nos tabuleiros com prisma',
    page2Note: 'Tabuleiro resolvido = o tabuleiro depois de resolver a frente. Tabuleiro inicial = antes de girar qualquer peça.',
    concepts: [
      {
        h: 'Uma cor a mais deixa o cristal apagado',
        body: 'Um cristal acende quando chega exatamente a cor desenhada, não só quando essa cor está entre as que chegam. A luz branca não acende um cristal vermelho, mesmo contendo vermelho. As cores do prisma que você não usa precisam terminar fora do tabuleiro, numa parede ou numa fonte.',
        q: 'No tabuleiro 1 resolvido, onde termina o azul que sai do prisma? A que cristal chega o vermelho, e a qual o verde?',
        q2: 'No tabuleiro 1 resolvido, se só o prisma B5 voltar à forma inicial (ponta para a esquerda), que cores chegam aos cristais C6 e D6? Qual acende?',
        lines: 6,
      },
      {
        h: 'Uma cor dividida em duas',
        body: 'Um espelho semitransparente também divide a luz colorida, em dois feixes da mesma cor. Um feixe azul do prisma pode ser dividido para que uma parte chegue a um cristal azul e a outra a um cristal magenta, onde se junta ao vermelho.',
        q: 'No tabuleiro 2 resolvido, que cor chega ao espelho semitransparente E2? A que cristal vai cada um dos dois feixes que saem dele?',
        q2: 'No tabuleiro 2 resolvido, se só E2 voltar à forma inicial, que cores chegam aos cristais F1 e E1? Eles acendem?',
        lines: 6,
      },
      {
        h: 'Dois feixes, um espelho',
        body: 'Um espelho não serve a um só feixe. Se dois feixes vindos de direções diferentes chegam ao mesmo espelho, cada um vira por conta própria. Por isso, ao decidir como girar esse espelho, é preciso levar em conta todos os feixes que passam por ele.',
        q: 'No tabuleiro 3 resolvido, que dois feixes chegam ao espelho C2? De onde vem cada um e para onde vira?',
        q2: 'No tabuleiro 3 resolvido, se só C2 voltar à forma inicial, que cores chegam aos cristais C1 e A1?',
        lines: 6,
      },
      {
        h: 'Um espelho semitransparente, dois trabalhos',
        body: 'A luz pode chegar duas vezes ao mesmo espelho semitransparente. Se primeiro chega luz branca e depois uma cor que volta, nas duas vezes ela se divide em um feixe reto e um feixe desviado.',
        q: 'No tabuleiro 4 resolvido, quantas vezes a luz chega ao espelho semitransparente D4? De que cor ela é em cada vez, e para onde vão os feixes que saem?',
        q2: 'No tabuleiro 4 resolvido, se só D4 voltar à forma inicial, que cores chegam aos cristais D1 e D6? Eles acendem?',
        lines: 6,
      },
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, novo todo dia. Alguns tabuleiros têm prismas.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Os prismas são um tema de aprofundamento, ligado ao estudo da luz em Ciências no Ensino Fundamental (BNCC).',
    license: 'CC BY-NC 4.0: você pode compartilhar e adaptar sem fins comerciais, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Respostas e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nos desenhos das respostas',
    beamLegend: { white: 'branca', r: 'vermelho', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gire uma vez o espelho semitransparente C4 e os espelhos A4, A5 e D5, e duas vezes o prisma B5.', path: 'A luz branca vai para a esquerda a partir de F4, passa por E4 e D4 e se divide no espelho semitransparente C4. O feixe reto passa por B4, desce no espelho A4, vira à direita no espelho A5 e entra pela base do prisma B5, onde se separa. O vermelho vai para a direita por C5, desce no espelho D5 e chega ao cristal D6. O verde sobe por B4, B3 e B2 até o cristal B1. O azul desce e termina na parede B6. O feixe branco que desce em C4 passa por C5 (cruzando o vermelho) e chega ao cristal branco C6. Tabuleiro inicial: ponta para a esquerda.' },
      { taps: 'Gire três vezes o prisma C2, e uma vez os espelhos A2 e F2 e os espelhos semitransparentes E2 e C1.', path: 'A luz branca sobe a partir de C6, passa por C5, C4 e C3 e entra pela base do prisma C2, onde se separa. O vermelho sobe até o espelho semitransparente C1: o feixe reto sai do tabuleiro e o desviado passa por D1 e chega ao cristal E1. O verde vai para a esquerda por B2, desce no espelho A2, passa por A3, A4 e A5 e chega ao cristal A6. O azul vai para a direita por D2 até o espelho semitransparente E2: o feixe reto sobe no espelho F2 e chega ao cristal F1, e o desviado sobe ao cristal E1. E1 recebe vermelho e azul, que dão magenta. Tabuleiro inicial: ponta para a direita.' },
      { taps: 'Gire três vezes o prisma E2, e uma vez os espelhos semitransparentes E3 e E1 e os espelhos C3, C2 e A2.', path: 'A luz branca sobe a partir de E6, passa por E5 e E4 e se divide no espelho semitransparente E3. O feixe reto entra pela base do prisma E2, onde se separa. O vermelho sobe até o espelho semitransparente E1: o feixe reto sai do tabuleiro e o desviado passa por D1 e chega ao cristal C1. O verde vai para a esquerda por D2, sobe no espelho C2 e chega ao cristal C1, onde se junta ao vermelho e dá amarelo. O azul sai do tabuleiro por F2. O feixe branco que vira à esquerda em E3 passa por D3, sobe no espelho C3, vira à esquerda no espelho C2 (o mesmo que o verde usa), passa por B2, sobe no espelho A2 e chega ao cristal branco A1. Tabuleiro inicial: ponta para a direita.' },
      { taps: 'Gire três vezes o prisma F6, e uma vez os espelhos B4, E6 e F4 e os espelhos semitransparentes D4 e E4.', path: 'A luz branca desce a partir de B1, passa por B2 e B3, vira à direita no espelho B4, passa por C4 e se divide no espelho semitransparente D4. O feixe que desce passa por D5 e chega ao cristal branco D6. O reto se divide de novo no espelho semitransparente E4: seu feixe reto desce no espelho F4, passa por F5 e entra pela base do prisma F6, onde se separa (o vermelho sai para baixo e o verde para a direita). O azul vai para a esquerda até o espelho E6, sobe por E5 e se divide em E4: o feixe reto sai do tabuleiro por E1 e o desviado vai para a esquerda e se divide de novo em D4. A parte que sobe passa por D3 e D2 e chega ao cristal azul D1. A parte reta passa por C4, sobe no espelho B4 e termina na fonte B1. O feixe branco que desce em E4 passa por E5, vira à direita no espelho E6, passa por um lado do prisma F6 e sai do tabuleiro. Tabuleiro inicial: ponta para a esquerda.' },
    ],
    conceptAnswersH: 'Respostas do verso',
    conceptAnswers: [
      '1. O azul desce e termina na parede B6. O vermelho chega a D6 passando pelo espelho D5, e o verde sobe até B1. Se só B5 voltar à forma inicial (ponta para a esquerda), a luz branca entra por um lado do prisma, não se separa e segue até o espelho D5, que a manda para baixo, para D6. C6 recebe luz branca e acende, mas D6 também recebe luz branca e, como só precisa de vermelho, fica apagado. Nada chega a B1, então só C6 acende.',
      '2. Chega azul. O feixe reto sobe no espelho F2 e chega ao cristal azul F1, e o desviado sobe ao cristal magenta E1, onde se junta ao vermelho. Se só E2 voltar à forma inicial, o feixe reto continua chegando a F1, que acende, mas o desviado desce em vez de subir e sai do tabuleiro. E1 só recebe vermelho, então não é magenta e fica apagado.',
      '3. O verde e a luz branca. O verde vem da direita por D2 e vira para cima, rumo a C1; a luz branca sobe do espelho C3 e vira à esquerda, rumo a B2. Se só C2 voltar à forma inicial, os dois feixes viram para o outro lado. O verde não chega mais a C1, então C1 só recebe vermelho e não pode ser amarelo, e nada chega a A1.',
      '4. Duas vezes. Primeiro, a luz branca que vem de C4: o feixe reto segue até E4 e o desviado desce por D5 até o cristal branco D6. Depois, o azul que chega de E4 para a esquerda: a parte que sobe passa por D3 e D2 e chega a D1, e a parte reta passa por C4 e pelo espelho B4 e termina na fonte B1. Se só D4 voltar à forma inicial, a luz branca vira para cima, para D1, e o azul para baixo, para D6. Nenhum dos dois cristais recebe sua cor, então nenhum acende.',
    ],
  },
};

export default {
  slug: 'prism-challenge',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-08',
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
