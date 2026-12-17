/**
 * 학습지 A14 「색 필터 중급」(`/worksheets/color-filters-practice/`)의 판과 열다섯 언어 문구. ko·en을 쓰고 검수한 뒤 번역 에이전트 셋이 13개 언어를 더했다(2026-12-18).
 * 시리즈 A(챕터 연습)의 열넷째 장: 5챕터 「정제」(색 필터) 중급. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 157, 168, 170, 171번 판(5챕터, 모두 par 7, 6×6, 흰빛 광원 하나와 프리즘 하나, 벽 없음). 5챕터의 par 7 판은 156~171번
 * 열여섯이고, 그 가운데 필터를 모두 빼면 풀리지 않는(countSolutions 0) 판은 이 넷뿐이다(2026-12-18 엔진 확인).
 * A13(143·144·145·153)과 겹치지 않는다. par 8 이상의 필터 필수 판(172·174·178·183·184·185)은 A15 몫.
 * 주제: 한 색 빛을 얻는 두 길(프리즘이 가른 색, 필터가 남긴 색)과 두 길의 색이 한 결정에서 만나는 판.
 * 아래 길은 엔진(`src/engine/beam.ts`의 Tracer)이 낸 세그먼트를 그대로 적었다. 거울 「/」·「\」, 프리즘은 꼭짓점 방향.
 *   157(F4 흰빛 왼쪽으로, 결정 A3 노랑·F2 초록, 필터 D2 초록): 처음 판은 E4, D4를 지나 C4 「/」에서 아래로 C5, C6, 판 밖. 결정 모두 꺼짐.
 *     탭 C4(→「\」), C1(→「\」), B1(→「/」), B3(→「/」), 반투명 C2(→「/」) 한 번씩, 프리즘 B2 두 번(위→아래). 손대지 않는 조각 없음.
 *     풀린 판: C4에서 위로 C3, C2에서 둘. 오른쪽 갈래 흰빛은 D2 필터에서 초록이 되어 E2, F2. 곧은 갈래는 C1 왼쪽, B1 아래로 B2 프리즘
 *     밑면. 빨강은 곧게 B3에서 왼쪽 A3. 파랑은 A2에서 판 밖. 초록은 오른쪽 C2에서 둘: 곧은 갈래는 D2(초록→초록), E2, F2. 꺾인 갈래는
 *     위로 C1, 왼쪽 B1, 아래로 B2 프리즘(초록이라 그대로), B3, A3. A3 = 빨강+초록. D2를 빼면 F2가 흰빛(7)이라 꺼지고 A3은 그대로.
 *   168(C6 흰빛 위로, 결정 E1 초록·B1 파랑·A3 자홍, 필터 B2 파랑): 처음 판은 C3 반투명 「/」에서 위와 오른쪽으로 나뉘어 모두 판 밖. 모두 꺼짐.
 *     탭 C2, A2, B4 거울, C3, E3, E4 반투명, B3 프리즘(아래→왼쪽) 한 번씩. 풀린 판: C3에서 곧은 갈래는 C2에서 왼쪽 B2 필터에서 파랑,
 *     A2에서 아래로 A3. 왼쪽 갈래는 B3 프리즘: 빨강 곧게 A3, 파랑 위로 B2(파랑→파랑) B1, 초록 아래로 B4에서 오른쪽 C4(올라가는 흰빛과
 *     엇갈림), D4, E4에서 둘(곧은 갈래 F4 판 밖), 위로 E3에서 둘(오른쪽 F3 판 밖), E2, E1. B2를 빼면 A3이 흰빛이라 꺼지고 E1·B1은 그대로.
 *   170(C1 흰빛 아래로, 결정 F6 파랑·A6 노랑, 필터 B6 초록·E5 파랑): 처음 판은 C5 반투명 「\」에서 둘. 곧은 갈래는 C6에서 왼쪽 B6에서
 *     초록이 되어 A6(초록만이라 꺼짐), 오른쪽 갈래는 D5, E5에서 파랑이 되어 F5, 판 밖. 탭 A5, B3 거울, C5, E6 반투명 한 번씩, B5 프리즘 세 번
 *     (위→왼쪽). C6·E3 거울은 그대로. 풀린 판: C5 곧은 갈래 흰빛은 C6 왼쪽 B6(초록) A6. 왼쪽 갈래는 B5 프리즘: 빨강 A5에서 아래로 A6, 초록
 *     아래로 B6(초록→초록) 판 밖, 파랑 위로 B4, B3 오른쪽 C3(흰빛과 엇갈림), D3, E3 아래로 E4, E5(파랑→파랑), E6에서 둘(곧은 갈래 판 밖),
 *     오른쪽 F6. B6을 빼면 A6이 흰빛이라 꺼짐. E5를 빼도 F6은 파랑 그대로.
 *   171(F3 흰빛 왼쪽으로, 결정 A4 빨강·D1 초록·B1 파랑·F5 흰빛, 필터 B2 파랑): 처음 판은 C3 「\」에서 위로 C2, C1, 판 밖. 모두 꺼짐.
 *     탭 C3, D6 거울, C4, D5, B6 반투명 한 번씩, B4 프리즘 두 번(오른쪽→왼쪽). C5 거울은 그대로. 풀린 판: C3에서 아래로 C4에서 둘.
 *     왼쪽 갈래는 B4 프리즘 밑면: 빨강 A4, 파랑 위로 B3, B2(파랑→파랑), B1, 초록 아래로 B5, B6에서 둘(곧은 갈래 판 밖), 오른쪽 C6, D6 위로
 *     D5에서 둘: 곧은 갈래 D4, D3, D2, D1. 꺾인 갈래는 왼쪽 C5, 위로 C4에서 다시 갈라져 판 밖이나 F3 광원에서 끝남. C4의 곧은 갈래 흰빛은
 *     C5에서 오른쪽 D5에서 둘: 곧게 E5, F5. 아래로 꺾여 D6 왼쪽 C6, B6에서 둘(곧게 A6 판 밖), 위로 B5, B4(옆면이라 안 갈라짐), B3, B2
 *     (흰빛→파랑), B1. B2를 빼면 B1이 흰빛이라 꺼지고 나머지는 그대로.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절 표)
 * 색 필터·프리즘·반투명 거울은 한국 교과 밖 → 심화, 영국 KS3(프리즘과 흰빛, 흡수·반사에 따른 색). 노랑·자홍 결정의 빛의 합성만
 * 중학교 [9과10-03]. 표에 없는 것은 쓰지 않았다.
 *
 * ## 쓰지 않은 것
 * 삽화(새 생성 0회). 가격, 「계정」, 굴절·렌즈. 실험·쓰임새·물체의 색은 개념 페이지(learn/color-filters.mjs)로 넘겼다.
 * QR은 체험판(1챕터뿐)에 5챕터가 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 */

const BOARDS = [
  { id: 157, chapter: 5, taps: { C4: 1, C1: 1, B1: 1, B2: 2, B3: 1, C2: 1 } },
  { id: 168, chapter: 5, taps: { C2: 1, C3: 1, A2: 1, B3: 1, B4: 1, E4: 1, E3: 1 } },
  { id: 170, chapter: 5, taps: { C5: 1, A5: 1, B5: 3, B3: 1, E6: 1 } },
  { id: 171, chapter: 5, taps: { C3: 1, D5: 1, C4: 1, D6: 1, B4: 2, B6: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '색 필터 중급: 필터가 남긴 색과 프리즘이 가른 색을 함께 쓰는 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 색 필터 중급',
    desc: '프리즘이 가른 색과 필터가 남긴 색을 한 결정에서 만나게 하는 5챕터 판 네 개를 연필로 푸는 무료 인쇄용 학습지입니다. 판마다 일곱 번 돌립니다. 에이드리븐이 만든 빛 퍼즐 게임 PRISM의 판이고, 흑백으로 인쇄할 수 있으며 정답지가 있습니다.',
    level: '중학교 (심화)',
    meta: '중학교 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '「색 필터 기초」 다음에 푸는 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장이고, 네 판 모두 일곱 번 돌려야 풀립니다. 흰빛에서 한 색을 얻는 길은 두 가지입니다. 프리즘으로 갈라 하나를 고르거나, 필터로 하나만 남깁니다. 앞면의 판들은 두 길을 함께 써야 하고, 필터를 모두 없애면 어떻게 돌려도 풀리지 않습니다. 뒷면에서는 한 색이 어디서 만들어졌는지, 프리즘과 필터가 빛을 다루는 방식이 어떻게 다른지, 섞인 색 결정에 필터가 필요할 때는 언제인지 따져 봅니다.',
      '색은 도형으로도 나타내므로 흑백 프린터로 인쇄해도 됩니다. 빨강은 △, 초록은 □, 파랑은 ○이고, 노랑 결정에는 △□, 자홍 결정에는 △○, 흰 결정에는 세 도형이 모두 그려져 있습니다.',
      '실제 색 필터를 지난 빛은 다른 색이 빠지고 자기 색도 얼마쯤 흡수되어 어두워집니다. 이 판들은 밝기를 따지지 않고 어떤 색이 남았는지만 봅니다. 노랑과 자홍 결정에서 색이 더해지는 부분은 중학교 과학의 빛의 합성([9과10-03] 관련)과 이어지고, 색 필터와 프리즘, 반투명 거울은 교과 밖 심화 내용입니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 색 필터',

    kicker: 'PRISM 학습지 · 색 필터 중급',
    title: '색 필터 중급',
    subtitle: '필터가 남긴 색, 프리즘이 가른 색',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '흰빛이 광원(검은 네모 상자)의 화살표 쪽으로 나가 곧게 갑니다. 거울은 빛을 90도 꺾고, 반투명 거울(두 줄 조각)은 곧은 줄기와 꺾인 줄기로 나눕니다. 빛줄기는 엇갈려도 그대로 갑니다.',
      '프리즘(삼각형)은 굵은 밑면으로 들어온 흰빛만 가릅니다. 빛이 가는 쪽을 바라볼 때 빨강은 곧게, 초록은 왼쪽, 파랑은 오른쪽으로 갑니다. 다른 빛은 곧게 지나갑니다. 거울, 반투명 거울, 프리즘은 한 번에 시계 방향으로 90도 돕니다.',
      '필터(회색 원)는 돌지 않고 그려진 색만 남깁니다. 결정(육각형)은 닿은 빛을 모두 더한 색이 그려진 색과 똑같을 때만 켜집니다(빨강+초록=노랑, 빨강+파랑=자홍).',
    ],
    legendH: '기호',
    legend: { white: '흰빛 광원', mirror: '거울', splitter: '반투명 거울', prism: '프리즘', filter: '색 필터', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고 빛의 길을 연필로 그리세요. 프리즘과 필터를 지난 빛줄기에는 색의 도형을 적습니다.',
    boards: [
      { name: '초록으로 가는 두 길', goal: 'A3 노란 결정(△□)과 F2 초록 결정(□)을 밝히세요.', taps: '프리즘 두 번, 다른 다섯 조각 한 번씩.', hint: 'C2 반투명 거울에는 흰빛도 닿고, 프리즘에서 나온 초록도 닿습니다.' },
      { name: '빨강과 파랑이 만나는 자홍', goal: 'A3 자홍 결정(△○), B1 파란 결정(○), E1 초록 결정(□)을 밝히세요.', taps: '조각 일곱 개를 한 번씩.', hint: 'A3에 닿는 빨강과 파랑은 서로 다른 조각에서 한 색이 됩니다.' },
      { name: '노랑에 모자란 빨강', goal: 'A6 노란 결정(△□)과 F6 파란 결정(○)을 밝히세요.', taps: '프리즘 세 번, 다른 네 조각 한 번씩.', hint: 'A6에는 처음 판에서도 초록이 닿습니다. 거울 두 개는 그대로 둡니다.' },
      { name: '결정 넷, 필터 하나', goal: 'A4 빨간 결정(△), B1 파란 결정(○), D1 초록 결정(□), F5 흰 결정(△□○)을 밝히세요.', taps: '프리즘 두 번, 다른 다섯 조각 한 번씩.', hint: '프리즘에는 흰빛이 두 번 닿지만 한 번만 갈라집니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 157, 168, 170, 171번 판입니다. 5챕터 「정제」(색 필터)의 판들입니다.',

    page2H: '필터와 프리즘을 견주어 보기',
    page2Note: '처음 판은 돌리기 전, 풀린 판은 앞면을 다 푼 뒤의 판입니다.',
    concepts: [
      {
        h: '한 색을 얻는 두 가지 길',
        body: '이 게임에서 프리즘은 흰빛을 세 줄기로 갈라 서로 다른 쪽으로 보냅니다. 필터는 줄기를 나누지 않고 한 색만 남기며 나머지를 없앱니다. 어느 길로 얻었든 빨강은 같은 빨강이고 파랑은 같은 파랑입니다.',
        q: '풀린 2번 판에서 A3에 닿는 빨강과 파랑은 각각 어느 조각에서 한 색이 되었나요?',
        q2: '풀린 2번 판에서 B1에 닿는 파랑은 어느 조각에서 한 색이 되었나요? B2 필터는 이 파랑을 바꾸나요?',
        lines: 6,
      },
      {
        h: '들어오는 쪽이 중요할까?',
        body: '필터는 빛이 어느 쪽으로 들어오든 필터 색만 내보냅니다. 프리즘은 다릅니다. 이 게임에서는 흰빛이라도 밑면으로 들어와야 갈라지고, 다른 쪽으로 들어오면 흰빛 그대로 나갑니다. 실제 프리즘은 다른 면으로 들어온 흰빛도 가를 수 있습니다.',
        q: '풀린 1번 판에서 D2 필터에는 왼쪽에서 두 빛이 닿습니다. 각각 무슨 색이고, 지난 뒤에는 무슨 색인가요?',
        q2: '풀린 4번 판에서 B4 프리즘에 닿는 두 흰빛은 각각 어느 쪽에서 오나요? 어느 쪽에서 온 빛이 갈라지나요?',
        lines: 6,
      },
      {
        h: '섞기 전에 거르기',
        body: '노란 결정에 빨강과 흰빛을 함께 보내면 파랑까지 더해져 흰색이 되므로 켜지지 않습니다. 흰빛으로 초록을 보태고 싶다면, 결정에 닿기 전에 필요 없는 색을 덜어 내야 합니다.',
        q: '풀린 3번 판에서 흰빛은 C5에서 두 줄기가 됩니다. 그 뒤 A6에 닿는 빨강과 초록은 각각 어떤 조각들을 거쳐 오나요?',
        q2: '풀린 3번 판에 B6 필터가 없다면 A6에 닿는 빛을 모두 더한 색은 무엇일까요? 결정이 켜질까요?',
        lines: 6,
      },
      {
        h: '같은 필터, 다른 일',
        body: '필터는 돌지 않지만, 조각을 돌리면 필터에 닿는 빛이 달라집니다. 그래서 같은 필터가 돌리기 전에는 빛의 색을 바꾸고, 다 돌린 뒤에는 들어온 빛을 그대로 보내기도 합니다.',
        q: '3번 판의 E5 파랑 필터에는 처음 판에서 무슨 색이 닿나요? 풀린 판에서는 무슨 색이 닿나요?',
        q2: '풀린 3번 판에서 E5 필터를 빼면 F6 결정에 닿는 빛이 달라질까요? 왜 그런가요?',
        lines: 6,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 날마다 세 판씩 바뀌는 오늘의 빛 퍼즐이 브라우저에서 열립니다. 필터가 나오는 날도 있습니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '관련 교육과정: 노랑·자홍 결정의 빛의 합성은 중학교 [9과10-03]. 색 필터, 프리즘, 반투명 거울은 교과 밖 심화입니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { white: '흰빛(색 빛이 겹친 곳도)', r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'B1, B3, C1, C4 거울과 C2 반투명 거울을 한 번씩, B2 프리즘을 두 번(꼭짓점 위 → 아래) 돌립니다.', path: '흰빛은 C4에서 위로 꺾여 C2에서 둘이 됩니다. 오른쪽 갈래는 D2 필터에서 초록만 남아 F2에 닿습니다. 곧은 갈래는 C1, B1을 돌아 B2 프리즘에서 갈라집니다. 빨강은 B3에서 왼쪽으로 꺾여 A3에 닿고, 파랑은 판 밖으로 나갑니다. 초록은 C2로 돌아와 둘이 됩니다. 곧은 갈래는 D2를 그대로 지나 F2에, 위로 꺾인 갈래는 C1, B1을 다시 돌아 B2를 갈라지지 않고 지나 빨강과 같은 길로 A3에 닿습니다.' },
      { taps: 'A2, B4, C2 거울, C3, E3, E4 반투명 거울, B3 프리즘(꼭짓점 아래 → 왼쪽)을 한 번씩 돌립니다.', path: '흰빛은 C3에서 둘이 됩니다. 곧은 갈래는 C2에서 왼쪽으로 꺾여 B2 필터에서 파랑만 남고, A2에서 아래로 꺾여 A3에 닿습니다. 왼쪽 갈래는 B3 프리즘에서 갈라집니다. 빨강은 곧게 A3에 닿고, 파랑과 만나 자홍이 됩니다. 파랑은 위로 B2를 그대로 지나 B1에 닿습니다. 초록은 B4에서 오른쪽으로 꺾여 C4에서 흰빛과 엇갈리고, E4에서 위로 꺾여 E3을 곧게 지나 E1에 닿습니다.' },
      { taps: 'A5, B3 거울과 C5, E6 반투명 거울을 한 번씩, B5 프리즘을 세 번(꼭짓점 위 → 왼쪽) 돌립니다. C6, E3 거울은 그대로 둡니다.', path: '흰빛은 C5에서 둘이 됩니다. 곧은 갈래는 C6에서 왼쪽으로 꺾여 B6 필터에서 초록만 남아 A6에 닿습니다. 왼쪽 갈래는 B5 프리즘에서 갈라집니다. 빨강은 A5에서 아래로 꺾여 A6에 닿고, 초록과 만나 노랑이 됩니다. 파랑은 위로 가 B3, E3을 돌아 E5 필터를 그대로 지나고, E6에서 오른쪽으로 꺾여 F6에 닿습니다. 프리즘의 초록은 B6을 지나 판 밖으로 나갑니다.' },
      { taps: 'C3, D6 거울과 B6, C4, D5 반투명 거울을 한 번씩, B4 프리즘을 두 번(꼭짓점 오른쪽 → 왼쪽) 돌립니다. C5 거울은 그대로 둡니다.', path: '흰빛은 C3에서 아래로 꺾여 C4에서 둘이 됩니다. 왼쪽 갈래는 B4 프리즘에서 갈라져 빨강은 A4에, 파랑은 B2를 그대로 지나 B1에 닿고, 초록은 B6, D6, D5를 거쳐 D1에 닿습니다. 곧은 갈래는 C5를 거쳐 D5에서 둘이 됩니다. 곧은 흰빛은 F5에 닿고, 아래로 꺾인 흰빛은 D6, B6을 거쳐 B4를 갈라지지 않고 지나 B2 필터에서 파랑만 남아 B1에 닿습니다.' },
    ],
    conceptAnswersH: '뒷면 답 (풀이에 적지 않은 갈래는 결정에 닿지 않습니다)',
    conceptAnswers: [
      '1. 빨강은 B3 프리즘에서, 파랑은 B2 필터에서 한 색이 되었습니다. B1에 닿는 파랑은 B3 프리즘에서 나온 빛이고, 필터와 같은 색이라 B2를 지나도 바뀌지 않습니다.',
      '2. D2에는 흰빛(C4에서 올라와 C2에서 꺾인 빛)과 초록(B2 프리즘에서 나와 C2를 곧게 지난 빛)이 닿고, 지난 뒤에는 둘 다 초록입니다. B4에는 오른쪽(C4)과 아래(B5)에서 흰빛이 옵니다. 밑면으로 들어오는 오른쪽 빛만 갈라집니다.',
      '3. 빨강은 B5 프리즘과 A5 거울을, 초록은 C6 거울과 B6 필터를 거칩니다. B6 필터가 없으면 흰빛이 그대로 A6에 닿습니다. 빨강을 더해도 흰색이고, 노랑에는 없는 파랑이 들어 있어서 켜지지 않습니다.',
      '4. 처음 판에서는 흰빛이 닿아 파랑만 남고, F5를 지나 판 밖으로 나갑니다. 풀린 판에서는 프리즘에서 나온 파랑이 닿습니다. 이미 파랑이라 필터를 빼도 F6에는 똑같이 파랑이 닿고, 결정은 켜져 있습니다.',
    ],
  },

  en: {
    pageTitle: 'Color Filter Practice: using colors from filters and colors from prisms together (printable worksheet)',
    navLabel: 'Printable worksheet: Color Filter Practice',
    desc: 'A free printable worksheet with four chapter 5 boards of PRISM, a light puzzle by A Driven. Each takes seven turns and brings a color split off by a prism together with a color kept by a filter on one crystal. Black and white, with an answer key.',
    level: 'Middle school (extension)',
    meta: 'Middle school · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'The next step after Color Filter Basics: two A4 pages (front and back) for students and a one-page answer key for teachers. Each of the four boards takes seven turns. There are two ways to get a single color out of white light: split it with a prism and pick one color, or keep just one with a filter. These boards need both, and with every filter taken away, no way of turning the pieces solves them. On the back, students work out where each single color was made, how a prism and a filter treat light differently, and when a mixed-color crystal needs a filter.',
      'Colors are also drawn as shapes, so a black and white printer is fine: red is △, green is □ and blue is ○. A yellow crystal shows △□, a magenta crystal △○, and a white crystal all three.',
      'Light that passes a real color filter is dimmer: the other colors are removed, and some of the filter’s own color is absorbed too. These boards ignore brightness and ask only which colors are left. Colors adding up on the yellow and magenta crystals belong to light mixing, a middle school topic in Korea’s 2022 science curriculum; color filters, prisms and beam splitters are extension topics there. England’s KS3 covers white light and prisms, and color through absorption and reflection.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: color filters',

    kicker: 'PRISM worksheet · Color filter practice',
    title: 'Color Filter Practice',
    subtitle: 'Colors from filters, colors from prisms',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'White light leaves the source (the black box) the way its arrow points and goes straight. A mirror bends it 90 degrees; a beam splitter (two lines) makes a straight and a bent beam. Beams that cross do not change.',
      'A prism (triangle) splits only white light entering its thick base: red straight, green left, blue right, as seen facing the way the light travels. Other light goes straight through. Each tap turns a mirror, beam splitter or prism 90 degrees clockwise.',
      'A filter (gray circle) never turns and keeps only the color drawn in it. A crystal (hexagon) lights only when the light reaching it adds up to exactly its color (red + green = yellow, red + blue = magenta).',
    ],
    legendH: 'Key',
    legend: { white: 'White light source', mirror: 'Mirror', splitter: 'Beam splitter', prism: 'Prism', filter: 'Color filter', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces to turn and draw the light in pencil. Mark each beam that leaves a prism or a filter with the shape of its color.',
    boards: [
      { name: 'Two routes to green', goal: 'Light the yellow crystal (△□) in A3 and the green crystal (□) in F2.', taps: 'Prism twice, five others once.', hint: 'White light and green both reach the beam splitter in C2.' },
      { name: 'Red and blue make magenta', goal: 'Light the magenta crystal (△○) in A3, the blue (○) in B1 and the green (□) in E1.', taps: 'Seven pieces, once each.', hint: 'Red and blue at A3 became single colors at different pieces.' },
      { name: 'Yellow needs red', goal: 'Light the yellow crystal (△□) in A6 and the blue crystal (○) in F6.', taps: 'Prism three times, four others once.', hint: 'Green reaches A6 from the start. Two mirrors stay as they are.' },
      { name: 'Four crystals, one filter', goal: 'Light the red (△) in A4, blue (○) in B1, green (□) in D1 and white (△□○) in F5.', taps: 'Prism twice, five others once.', hint: 'White light reaches the prism twice but splits only once.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 157, 168, 170 and 171 of the PRISM app, from chapter 5 “Refine” (color filters).',

    page2H: 'Comparing filters and prisms',
    page2Note: 'Starting board = before any turns. Solved board = after you finish the front page.',
    concepts: [
      {
        h: 'Two ways to a single color',
        body: 'In this game, a prism splits white light into three beams and sends them different ways. A filter does not divide the beam: it keeps one color and removes the rest. Either way, red is the same red and blue is the same blue.',
        q: 'On the solved board 2, at which piece did the red that reaches A3 become a single color? And the blue?',
        q2: 'On the solved board 2, at which piece did the blue that reaches B1 become a single color? Does the filter in B2 change it?',
        lines: 6,
      },
      {
        h: 'Does the side matter?',
        body: 'A filter lets out only its own color, whichever side the light enters. A prism is different: in this game even white light splits only if it enters through the base, and otherwise it comes out white. A real prism can split white light entering other faces too.',
        q: 'On the solved board 1, two beams reach the filter in D2 from the left. What color is each before the filter, and after it?',
        q2: 'On the solved board 4, from which side does each of the two white beams reach the prism in B4? Which one splits?',
        lines: 6,
      },
      {
        h: 'Filter first, then mix',
        body: 'Send red and white light to a yellow crystal together and it stays dark, because the blue in the white light makes the total white. To add green from white light, remove the unwanted colors before the light reaches the crystal.',
        q: 'On the solved board 3, white light becomes two beams at C5. After that, which pieces do the red and the green that reach A6 each pass?',
        q2: 'If the solved board 3 had no filter in B6, what color would all the light reaching A6 add up to? Would the crystal light?',
        lines: 6,
      },
      {
        h: 'Same filter, different job',
        body: 'A filter does not turn, but turning other pieces changes what light reaches it. So one filter may change the color of the light before you turn anything, and simply pass the light on once the board is solved.',
        q: 'On board 3, what color reaches the blue filter in E5 on the starting board? What color reaches it on the solved board?',
        q2: 'If you took the filter in E5 off the solved board 3, would the light reaching F6 change? Why or why not?',
        lines: 6,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to open the daily light puzzle in the browser. It changes every day, three boards at a time, and filters turn up on some days.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Light mixing on the yellow and magenta crystals is middle school science in Korea. Filters, prisms and beam splitters are extension topics there.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { white: 'white (also over a color)', r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the mirrors in B1, B3, C1 and C4 and the beam splitter in C2 once each, and the prism in B2 twice (apex up → down).', path: 'Left and right here are as seen on the page. White light turns up at C4 and splits at C2. The beam bent right keeps only green at the filter in D2 and reaches F2. The straight beam goes round C1 and B1 and splits at the prism in B2. Red turns left at B3 to A3; blue leaves the board. Green comes back to C2 and splits: one beam passes D2 unchanged to F2, the other goes round C1 and B1 again, passes B2 without splitting and takes the same way as red to A3.' },
      { taps: 'Turn the mirrors in A2, B4 and C2, the beam splitters in C3, E3 and E4 and the prism in B3 (apex down → left) once each.', path: 'White light splits at C3. The straight beam turns left at C2, keeps only blue at the filter in B2 and turns down at A2 to A3. The beam bent left splits at the prism in B3. Red goes straight to A3 and makes magenta with the blue. Blue goes up through B2, unchanged, to B1. Green turns right at B4, crosses the white light at C4, turns up at E4 and goes straight through E3 to E1.' },
      { taps: 'Turn the mirrors in A5 and B3 and the beam splitters in C5 and E6 once each, and the prism in B5 three times (apex up → left). Leave the mirrors in C6 and E3 as they are.', path: 'White light splits at C5. The straight beam turns left at C6, keeps only green at the filter in B6 and reaches A6. The beam bent left splits at the prism in B5. Red turns down at A5 to A6 and makes yellow with the green. Blue goes up, round B3 and E3, passes the filter in E5 unchanged and turns right at E6 to F6. Green from the prism passes B6 and leaves the board.' },
      { taps: 'Turn the mirrors in C3 and D6 and the beam splitters in B6, C4 and D5 once each, and the prism in B4 twice (apex right → left). Leave the mirror in C5 as it is.', path: 'White light turns down at C3 and splits at C4. The beam bent left splits at the prism in B4: red reaches A4, blue passes B2 unchanged to B1, and green goes by way of B6, D6 and D5 to D1. The straight beam goes by way of C5 to D5 and splits. The straight white beam reaches F5. The one bent down goes by way of D6 and B6, passes B4 without splitting, keeps only blue at the filter in B2 and reaches B1.' },
    ],
    conceptAnswersH: 'Back page answers (beams not mentioned above reach no crystal)',
    conceptAnswers: [
      '1. The red became a single color at the prism in B3, the blue at the filter in B2. The blue that reaches B1 came out of the prism in B3. It is already the filter’s color, so B2 does not change it.',
      '2. White light (up from C4 and bent at C2) and green (from the prism in B2, straight through C2) reach D2; after it both are green. White light reaches B4 from the right (C4) and from below (B5). Only the one from the right enters through the base and splits.',
      '3. Red passes the prism in B5 and the mirror in A5; green passes the mirror in C6 and the filter in B6. Without the filter in B6, white light would reach A6. Adding red to it still gives white, which has blue that yellow does not, so the crystal stays dark.',
      '4. On the starting board white light reaches the filter in E5, and the blue that is left goes past F5 off the board. On the solved board the filter gets blue from the prism. That light is already blue, so without the filter the same blue still reaches F6, and the crystal stays lit.',
    ],
  },
  ja: {
    pageTitle: '色フィルター中級：フィルターが残した色とプリズムが分けた色をいっしょに使う学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：色フィルター中級',
    desc: 'プリズムが分けた色とフィルターが残した色を1つの結晶で出会わせる、第5章の4つの盤面を鉛筆で解く無料の印刷用学習プリントです。どの盤面も7回回します。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。',
    level: '中学生（発展）',
    meta: '中学生 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      '「色フィルター基礎」の次に解く学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚で、4つの盤面はどれも7回回すと解けます。白い光から1つの色を取り出す方法は2つあります。プリズムで分けて1色を選ぶか、フィルターで1色だけを残すかです。表の盤面では両方を使う必要があり、フィルターをすべてなくすと、どう回しても解けません。裏では、それぞれの色がどこでつくられたのか、プリズムとフィルターで光のあつかい方がどうちがうのか、混ざった色の結晶にフィルターが必要なのはどんなときかを考えます。',
      '色は図形でも表しているので、白黒で印刷しても解けます。赤は△、緑は□、青は○で、黄の結晶には△□、マゼンタの結晶には△○、白い結晶には3つの図形がすべてかかれています。',
      '実際の色フィルターを通った光は、ほかの色が取りのぞかれ、フィルター自身の色も少し吸収されるので暗くなります。この盤面では明るさは考えず、どの色が残ったかだけを見ます。黄とマゼンタの結晶で色が足されるところは光の混色で、中学校1年「光と音」につながる発展的な内容です。色フィルター、プリズム、ハーフミラーも発展的な内容です。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。'
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：色フィルター',
    kicker: 'PRISM学習プリント · 色フィルター中級',
    title: '色フィルター中級',
    subtitle: 'フィルターが残した色、プリズムが分けた色',
    fields: [
      '名前',
      '年・組',
      '日付'
    ],
    rulesH: '解き方',
    rules: [
      '白い光が光源（黒い四角い箱）から矢印の向きに出て、まっすぐ進みます。鏡は光を90度曲げ、ハーフミラー（線が2本のピース）はまっすぐ進む光と曲がる光に分けます。光は交差しても変わりません。',
      'プリズム（三角形）は、太い底面から入った白い光だけを分けます。光の進む向きを向いて見たとき、赤はまっすぐ、緑は左、青は右へ進みます。ほかの光はまっすぐ通りぬけます。鏡、ハーフミラー、プリズムは1回回すごとに時計回りに90度回ります。',
      'フィルター（灰色の円）は回らず、かかれた色だけを残します。結晶（六角形）は、当たった光をすべて足した色が、かかれた色とまったく同じときだけ灯ります（赤＋緑＝黄、赤＋青＝マゼンタ）。'
    ],
    legendH: '記号',
    legend: {
      white: '白い光の光源',
      mirror: '鏡',
      splitter: 'ハーフミラー',
      prism: 'プリズム',
      filter: '色フィルター',
      crystal: '結晶',
      r: '赤',
      g: '緑',
      b: '青'
    },
    task: '回すピースを丸で囲み、光の道を鉛筆でかきましょう。プリズムやフィルターを通った光には、その色の図形を書きます。',
    boards: [
      {
        name: '緑への2つの道',
        goal: 'A3の黄の結晶（△□）とF2の緑の結晶（□）を灯しましょう。',
        taps: 'プリズムを2回、ほかの5つを1回ずつ。',
        hint: 'C2のハーフミラーには、白い光も緑も当たります。'
      },
      {
        name: '赤と青が出会うマゼンタ',
        goal: 'A3のマゼンタの結晶（△○）、B1の青い結晶（○）、E1の緑の結晶（□）を灯しましょう。',
        taps: 'ピース7つを1回ずつ。',
        hint: 'A3に当たる赤と青は、別々のピースで1色になります。'
      },
      {
        name: '黄に足りない赤',
        goal: 'A6の黄の結晶（△□）とF6の青い結晶（○）を灯しましょう。',
        taps: 'プリズムを3回、ほかの4つを1回ずつ。',
        hint: 'A6にははじめから緑が当たります。鏡2つはそのままです。'
      },
      {
        name: '結晶4つ、フィルター1つ',
        goal: 'A4の赤（△）、B1の青（○）、D1の緑（□）、F5の白（△□○）の結晶を灯しましょう。',
        taps: 'プリズムを2回、ほかの5つを1回ずつ。',
        hint: 'プリズムには白い光が2回当たりますが、分かれるのは1回だけです。'
      }
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの157、168、170、171面です。第5章「フィルター」（色フィルター）の盤面です。',
    page2H: 'フィルターとプリズムをくらべる',
    page2Note: 'はじめの盤面は何も回す前の盤面、解けた盤面は表を解いたあとの盤面です。',
    concepts: [
      {
        h: '1つの色を取り出す2つの方法',
        body: 'このゲームのプリズムは、白い光を3本に分けて別々の向きへ送ります。フィルターは光を分けず、1色だけを残してほかの色を取りのぞきます。どちらの方法で取り出しても、赤は同じ赤、青は同じ青です。',
        q: '解けた2番の盤面で、A3に当たる赤と青は、それぞれどのピースで1色になりましたか？',
        q2: '解けた2番の盤面で、B1に当たる青はどのピースで1色になりましたか？B2のフィルターはこの青を変えますか？',
        lines: 6
      },
      {
        h: '入る側は大切？',
        body: 'フィルターは、光がどちら側から入っても自分の色だけを通します。プリズムはちがいます。このゲームでは、白い光でも底面から入らないと分かれず、ほかの側から入ると白いまま出ていきます。実際のプリズムは、ほかの面から入った白い光も分けることがあります。',
        q: '解けた1番の盤面で、D2のフィルターには左から2本の光が当たります。それぞれ何色で、通ったあとは何色ですか？',
        q2: '解けた4番の盤面で、B4のプリズムに当たる2本の白い光は、それぞれどちら側から来ますか？分かれるのはどちらですか？',
        lines: 6
      },
      {
        h: '混ぜる前にこし取る',
        body: '黄の結晶に赤と白い光をいっしょに送ると、白い光の中の青まで足されて白になるので、結晶は灯りません。白い光から緑を足したいときは、結晶に当たる前に、いらない色を取りのぞく必要があります。',
        q: '解けた3番の盤面で、白い光はC5で2本になります。そのあと、A6に当たる赤と緑は、それぞれどのピースを通って来ますか？',
        q2: '解けた3番の盤面にB6のフィルターがなかったら、A6に当たる光をすべて足した色は何色でしょう？結晶は灯るでしょうか？',
        lines: 6
      },
      {
        h: '同じフィルター、ちがうはたらき',
        body: 'フィルターは回りませんが、ほかのピースを回すとフィルターに当たる光が変わります。そのため、同じフィルターが、回す前には光の色を変え、解けたあとには入ってきた光をそのまま通すこともあります。',
        q: '3番の盤面のE5の青いフィルターには、はじめの盤面では何色の光が当たりますか？解けた盤面では何色ですか？',
        q2: '解けた3番の盤面からE5のフィルターを取ると、F6に当たる光は変わるでしょうか？それはなぜですか？',
        lines: 6
      }
    ],
    qrH: 'アプリなしでやってみる',
    qrBody: 'スマートフォンのカメラで読み取ると、毎日3つずつ盤面が変わる「今日の光パズル」がブラウザで開きます。フィルターが出てくる日もあります。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '黄とマゼンタの結晶の光の混色は、中学校1年「光と音」につながる発展的な内容です。色フィルター、プリズム、ハーフミラーも発展です。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: {
      white: '白い光（色の光と重なるところも）',
      r: '赤',
      g: '緑',
      b: '青',
      tap: '回す回数'
    },
    answers: [
      {
        taps: 'B1、B3、C1、C4の鏡とC2のハーフミラーを1回ずつ、B2のプリズムを2回（頂点が上 → 下）回します。',
        path: 'ここでの左右は紙面で見た向きです。白い光はC4で上へ曲がり、C2で2本になります。右へ曲がった光はD2のフィルターで緑だけが残り、F2に当たります。まっすぐ進んだ光はC1、B1を回ってB2のプリズムで分かれます。赤はB3で左へ曲がってA3に当たり、青は盤面の外へ出ます。緑はC2にもどって2本になります。1本はD2をそのまま通ってF2へ、もう1本はまたC1、B1を回り、B2を分かれずに通って赤と同じ道でA3に当たります。'
      },
      {
        taps: 'A2、B4、C2の鏡、C3、E3、E4のハーフミラー、B3のプリズム（頂点が下 → 左）を1回ずつ回します。',
        path: '白い光はC3で2本になります。まっすぐ進んだ光はC2で左へ曲がり、B2のフィルターで青だけが残り、A2で下へ曲がってA3に当たります。左へ曲がった光はB3のプリズムで分かれます。赤はまっすぐA3に当たり、青と合わさってマゼンタになります。青は上へ進み、B2をそのまま通ってB1に当たります。緑はB4で右へ曲がり、C4で白い光と交差し、E4で上へ曲がってE3をまっすぐ通り、E1に当たります。'
      },
      {
        taps: 'A5、B3の鏡とC5、E6のハーフミラーを1回ずつ、B5のプリズムを3回（頂点が上 → 左）回します。C6、E3の鏡はそのままです。',
        path: '白い光はC5で2本になります。まっすぐ進んだ光はC6で左へ曲がり、B6のフィルターで緑だけが残ってA6に当たります。左へ曲がった光はB5のプリズムで分かれます。赤はA5で下へ曲がってA6に当たり、緑と合わさって黄になります。青は上へ進み、B3、E3を回ってE5のフィルターをそのまま通り、E6で右へ曲がってF6に当たります。プリズムから出た緑はB6を通って盤面の外へ出ます。'
      },
      {
        taps: 'C3、D6の鏡とB6、C4、D5のハーフミラーを1回ずつ、B4のプリズムを2回（頂点が右 → 左）回します。C5の鏡はそのままです。',
        path: '白い光はC3で下へ曲がり、C4で2本になります。左へ曲がった光はB4のプリズムで分かれ、赤はA4に、青はB2をそのまま通ってB1に、緑はB6、D6、D5を通ってD1に当たります。まっすぐ進んだ光はC5を通り、D5で2本になります。まっすぐ進んだ白い光はF5に当たります。下へ曲がった白い光はD6、B6を通り、B4を分かれずに通って、B2のフィルターで青だけが残り、B1に当たります。'
      }
    ],
    conceptAnswersH: '裏面の答え（解説に書いていない光は結晶に当たりません）',
    conceptAnswers: [
      '1. 赤はB3のプリズムで、青はB2のフィルターで1色になりました。B1に当たる青はB3のプリズムから出た光です。もともとフィルターと同じ色なので、B2を通っても変わりません。',
      '2. D2には、白い光（C4から上がってC2で曲がった光）と緑（B2のプリズムから出てC2をまっすぐ通った光）が当たり、通ったあとはどちらも緑です。B4には、右（C4）と下（B5）から白い光が来ます。底面から入る右からの光だけが分かれます。',
      '3. 赤はB5のプリズムとA5の鏡を、緑はC6の鏡とB6のフィルターを通ります。B6のフィルターがなければ、白い光がそのままA6に当たります。赤を足しても白で、黄にはない青が入っているので、結晶は灯りません。',
      '4. はじめの盤面ではE5のフィルターに白い光が当たり、残った青はF5を通って盤面の外へ出ます。解けた盤面では、プリズムから出た青が当たります。もともと青なので、フィルターを取ってもF6には同じ青が当たり、結晶は灯ったままです。'
    ]
  },
  'zh-Hans': {
    pageTitle: '滤色片进阶：把滤色片留下的颜色和三棱镜分出的颜色一起用的学习单（可打印）',
    navLabel: '可打印学习单：滤色片进阶',
    desc: '让三棱镜分出的颜色和滤色片留下的颜色在同一个结晶上相遇：用铅笔解第 5 章的 4 个盘面，每个盘面转 7 次，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。',
    level: '初中（拓展）',
    meta: '初中 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这是“滤色片基础”的下一份学习单，包括一张 A4（正反 2 页）和一页给老师用的答案，4 个盘面都要转 7 次才能解开。从白光中得到单一颜色有两种办法：用三棱镜分开，再选一种颜色；或者用滤色片只留下一种颜色。正面的盘面两种办法都要用上，如果把滤色片全部拿掉，怎么转都解不开。反面思考每种颜色是在哪里变成单一颜色的，三棱镜和滤色片对待光的方式有什么不同，以及混合色的结晶什么时候需要滤色片。',
      '颜色也用图形表示，所以黑白打印也能做。红是 △，绿是 □，蓝是 ○；黄色结晶画着 △□，品红色结晶画着 △○，白色结晶三个图形都有。',
      '穿过真实滤色片的光会变暗：其他颜色被去掉，滤色片自己的颜色也会被吸收一部分。这些盘面不考虑亮度，只看留下了哪些颜色。黄色和品红色结晶上颜色相加的部分，对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；滤色片、三棱镜和半透镜在这里属于拓展内容。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。'
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：滤色片',
    kicker: 'PRISM 学习单 · 滤色片进阶',
    title: '滤色片进阶',
    subtitle: '滤色片留下的颜色，三棱镜分出的颜色',
    fields: [
      '姓名',
      '班级',
      '日期'
    ],
    rulesH: '玩法',
    rules: [
      '白光从光源（黑色方形盒子）沿箭头方向射出，沿直线前进。镜子把光转 90 度；半透镜（画有两条线的零件）把光分成直走和转弯的两束。光束交叉时不会改变。',
      '三棱镜（三角形）只分开从粗底面射入的白光：面朝光前进的方向看，红光直走，绿光向左，蓝光向右。其他光直接穿过。镜子、半透镜和三棱镜每转一次，就顺时针转 90 度。',
      '滤色片（灰色圆圈）不能转，只留下所画的颜色。结晶（六边形）只有在照到的光全部加起来和所画颜色完全相同时才会亮（红＋绿＝黄，红＋蓝＝品红）。'
    ],
    legendH: '图例',
    legend: {
      white: '白光光源',
      mirror: '镜子',
      splitter: '半透镜',
      prism: '三棱镜',
      filter: '滤色片',
      crystal: '结晶',
      r: '红',
      g: '绿',
      b: '蓝'
    },
    task: '圈出要转动的零件，再用铅笔画出光路。在从三棱镜或滤色片出来的光束旁边，写上它的颜色的图形。',
    boards: [
      {
        name: '通往绿光的两条路',
        goal: '点亮 A3 的黄色结晶（△□）和 F2 的绿色结晶（□）。',
        taps: '三棱镜转 2 次，另外 5 个零件各转 1 次。',
        hint: '白光和绿光都会照到 C2 的半透镜。'
      },
      {
        name: '红蓝相遇成品红',
        goal: '点亮 A3 的品红色结晶（△○）、B1 的蓝色结晶（○）和 E1 的绿色结晶（□）。',
        taps: '7 个零件各转 1 次。',
        hint: '照到 A3 的红光和蓝光，是在不同的零件变成单一颜色的。'
      },
      {
        name: '黄色还缺红光',
        goal: '点亮 A6 的黄色结晶（△□）和 F6 的蓝色结晶（○）。',
        taps: '三棱镜转 3 次，另外 4 个零件各转 1 次。',
        hint: '绿光从一开始就照到 A6。有两面镜子不用动。'
      },
      {
        name: '四个结晶，一片滤色片',
        goal: '点亮 A4 的红色（△）、B1 的蓝色（○）、D1 的绿色（□）和 F5 的白色（△□○）结晶。',
        taps: '三棱镜转 2 次，另外 5 个零件各转 1 次。',
        hint: '白光两次照到三棱镜，但只分开一次。'
      }
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 157、168、170、171 关，属于第 5 章“滤光”（滤色片）。',
    page2H: '比较滤色片和三棱镜',
    page2Note: '原来的盘面是什么都还没转的盘面，解开的盘面是做完正面后的盘面。',
    concepts: [
      {
        h: '得到单一颜色的两种办法',
        body: '在这个游戏里，三棱镜把白光分成三束，送往不同的方向。滤色片不把光束分开，只留下一种颜色，去掉其余的颜色。不管用哪种办法得到，红光都是同样的红光，蓝光都是同样的蓝光。',
        q: '解开的第 2 题中，照到 A3 的红光和蓝光，各是在哪个零件变成单一颜色的？',
        q2: '解开的第 2 题中，照到 B1 的蓝光是在哪个零件变成单一颜色的？B2 的滤色片会改变这束蓝光吗？',
        lines: 6
      },
      {
        h: '从哪一面射入重要吗？',
        body: '不管光从哪一面射入，滤色片都只放出自己的颜色。三棱镜不一样：在这个游戏里，白光也要从底面射入才会分开，从其他面射入时，出来的仍是白光。真实的三棱镜也能分开从其他面射入的白光。',
        q: '解开的第 1 题中，有两束光从左边照到 D2 的滤色片。它们各是什么颜色？穿过之后各是什么颜色？',
        q2: '解开的第 4 题中，照到 B4 三棱镜的两束白光各从哪一边来？哪一束会分开？',
        lines: 6
      },
      {
        h: '先过滤，再混合',
        body: '把红光和白光一起送到黄色结晶，结晶不会亮，因为白光里的蓝光也加了进来，合起来成了白色。想用白光补上绿光，就要在光照到结晶之前去掉不需要的颜色。',
        q: '解开的第 3 题中，白光在 C5 分成两束。在那之后，照到 A6 的红光和绿光各经过哪些零件？',
        q2: '如果解开的第 3 题中没有 B6 的滤色片，照到 A6 的光全部加起来是什么颜色？结晶会亮吗？',
        lines: 6
      },
      {
        h: '同一片滤色片，不同的作用',
        body: '滤色片不能转，但转动其他零件，照到滤色片的光就会改变。所以同一片滤色片，在什么都没转时可能会改变光的颜色，解开之后却只是让射入的光原样穿过。',
        q: '第 3 题中，在原来的盘面上，照到 E5 蓝色滤色片的光是什么颜色？在解开的盘面上呢？',
        q2: '如果把解开的第 3 题中 E5 的滤色片拿掉，照到 F6 的光会改变吗？为什么？',
        lines: 6
      }
    ],
    qrH: '不用应用也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里打开每天更新三个盘面的“每日光线谜题”。有些日子会出现滤色片。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '黄色和品红色结晶上的色光混合，对应初中物理八年级“光现象”中色光混合的内容。滤色片、三棱镜和半透镜在这里属于拓展内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: {
      white: '白光（也包括与色光重叠处）',
      r: '红',
      g: '绿',
      b: '蓝',
      tap: '转动次数'
    },
    answers: [
      {
        taps: '把 B1、B3、C1、C4 的镜子和 C2 的半透镜各转 1 次，B2 的三棱镜转 2 次（顶点朝上 → 朝下）。',
        path: '这里的左右是在纸面上看到的左右。白光在 C4 向上转，在 C2 分成两束。向右转的一束在 D2 的滤色片只剩绿光，照到 F2。直走的一束绕过 C1、B1，在 B2 的三棱镜分开。红光在 B3 向左转，照到 A3；蓝光射出盘面。绿光回到 C2，分成两束：一束原样穿过 D2，照到 F2；另一束再次绕过 C1、B1，不分开地穿过 B2，沿和红光相同的路照到 A3。'
      },
      {
        taps: '把 A2、B4、C2 的镜子，C3、E3、E4 的半透镜，B3 的三棱镜（顶点朝下 → 朝左）各转 1 次。',
        path: '白光在 C3 分成两束。直走的一束在 C2 向左转，在 B2 的滤色片只剩蓝光，在 A2 向下转，照到 A3。向左转的一束在 B3 的三棱镜分开。红光直走照到 A3，和蓝光合成品红色。蓝光向上，原样穿过 B2，照到 B1。绿光在 B4 向右转，在 C4 和白光交叉，在 E4 向上转，直着穿过 E3，照到 E1。'
      },
      {
        taps: '把 A5、B3 的镜子和 C5、E6 的半透镜各转 1 次，B5 的三棱镜转 3 次（顶点朝上 → 朝左）。C6、E3 的镜子不动。',
        path: '白光在 C5 分成两束。直走的一束在 C6 向左转，在 B6 的滤色片只剩绿光，照到 A6。向左转的一束在 B5 的三棱镜分开。红光在 A5 向下转，照到 A6，和绿光合成黄色。蓝光向上，绕过 B3、E3，原样穿过 E5 的滤色片，在 E6 向右转，照到 F6。三棱镜射出的绿光穿过 B6，射出盘面。'
      },
      {
        taps: '把 C3、D6 的镜子和 B6、C4、D5 的半透镜各转 1 次，B4 的三棱镜转 2 次（顶点朝右 → 朝左）。C5 的镜子不动。',
        path: '白光在 C3 向下转，在 C4 分成两束。向左转的一束在 B4 的三棱镜分开：红光照到 A4，蓝光原样穿过 B2 照到 B1，绿光经过 B6、D6、D5 照到 D1。直走的一束经过 C5，在 D5 分成两束。直走的白光照到 F5。向下转的白光经过 D6、B6，不分开地穿过 B4，在 B2 的滤色片只剩蓝光，照到 B1。'
      }
    ],
    conceptAnswersH: '反面答案（讲解中没有提到的光束不会照到结晶）',
    conceptAnswers: [
      '1. 红光是在 B3 的三棱镜、蓝光是在 B2 的滤色片变成单一颜色的。照到 B1 的蓝光来自 B3 的三棱镜，它本来就和滤色片同色，所以穿过 B2 也不会改变。',
      '2. 照到 D2 的是白光（从 C4 向上、在 C2 转弯的光）和绿光（从 B2 的三棱镜射出、直着穿过 C2 的光），穿过之后都是绿光。照到 B4 的白光来自右边（C4）和下边（B5）。只有从右边来的光从底面射入，会分开。',
      '3. 红光经过 B5 的三棱镜和 A5 的镜子，绿光经过 C6 的镜子和 B6 的滤色片。没有 B6 的滤色片，白光会直接照到 A6。加上红光仍然是白色，里面有黄色所没有的蓝光，所以结晶不亮。',
      '4. 在原来的盘面上，照到 E5 滤色片的是白光，留下的蓝光经过 F5 射出盘面。在解开的盘面上，照到滤色片的是三棱镜射出的蓝光。它本来就是蓝光，所以拿掉滤色片，照到 F6 的仍是同样的蓝光，结晶仍然亮着。'
    ]
  },
  es: {
    pageTitle: 'Filtros de color intermedios: ficha imprimible para combinar colores de filtros y colores de prismas',
    navLabel: 'Ficha imprimible: Filtros de color intermedios',
    desc: 'Ficha imprimible gratuita con cuatro tableros del capítulo 5 de PRISM, el juego de puzles de luz de A Driven. Cada uno se resuelve con siete giros y reúne en un mismo cristal un color separado por un prisma y otro que deja un filtro. Para imprimir en blanco y negro, con solucionario.',
    level: 'ESO (ampliación)',
    meta: 'ESO · 2 páginas A4 + solucionario de 1 página · Material: un lápiz',
    intro: [
      'El paso siguiente a «Filtros de color básicos»: una hoja A4 (2 caras) para el alumnado y un solucionario de una página para el profesorado. Cada uno de los cuatro tableros se resuelve con siete giros. Hay dos maneras de obtener un solo color de la luz blanca: separarla con un prisma y elegir un color, o dejar solo uno con un filtro. Estos tableros necesitan las dos, y si se quitan todos los filtros no hay forma de resolverlos girando las piezas. En el reverso se averigua dónde se formó cada color, en qué se diferencian un prisma y un filtro al tratar la luz y cuándo necesita un filtro un cristal de color mezclado.',
      'Los colores también llevan una forma, así que se puede imprimir en blanco y negro: el rojo es △, el verde □ y el azul ○. Un cristal amarillo muestra △□, uno magenta △○ y uno blanco las tres formas.',
      'La luz que atraviesa un filtro de color real sale más tenue: se eliminan los otros colores y también se absorbe parte del color del propio filtro. Estos tableros ignoran el brillo y solo miran qué colores quedan. La suma de colores en los cristales amarillos y magenta es mezcla de luces, que se relaciona con la luz en Física y Química de ESO. Los filtros de color, los prismas y los espejos semitransparentes son temas de ampliación.',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).'
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Solucionario en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Concepto: los filtros de color',
    kicker: 'Ficha PRISM · Filtros de color, nivel intermedio',
    title: 'Filtros de color intermedios',
    subtitle: 'Colores de filtros, colores de prismas',
    fields: [
      'Nombre',
      'Curso',
      'Fecha'
    ],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz blanca sale de la fuente (el cuadrado negro) hacia donde apunta su flecha y va recta. Un espejo la desvía 90°; un espejo semitransparente (dos líneas) da un haz recto y otro desviado. Los haces que se cruzan no cambian.',
      'Un prisma (triángulo) solo separa la luz blanca que entra por su base gruesa: rojo recto, verde a la izquierda, azul a la derecha, mirando hacia donde va la luz. El resto pasa recto. Un toque gira 90° en sentido horario un espejo (de los dos tipos) o un prisma.',
      'Un filtro (círculo gris) no gira y solo deja el color dibujado en él. Un cristal (hexágono) solo se enciende si la luz que le llega suma exactamente su color (rojo + verde = amarillo, rojo + azul = magenta).'
    ],
    legendH: 'Símbolos',
    legend: {
      white: 'Fuente de luz blanca',
      mirror: 'Espejo',
      splitter: 'Espejo semitransparente',
      prism: 'Prisma',
      filter: 'Filtro de color',
      crystal: 'Cristal',
      r: 'rojo',
      g: 'verde',
      b: 'azul'
    },
    task: 'Rodea las piezas que hay que girar y dibuja la luz a lápiz. Tras un prisma o un filtro, marca cada haz con la forma de su color.',
    boards: [
      {
        name: 'Dos caminos hacia el verde',
        goal: 'Enciende el cristal amarillo (△□) de A3 y el verde (□) de F2.',
        taps: 'El prisma dos veces, cinco piezas una vez.',
        hint: 'Al espejo semitransparente de C2 llegan luz blanca y verde.'
      },
      {
        name: 'Rojo y azul dan magenta',
        goal: 'Enciende el cristal magenta (△○) de A3, el azul (○) de B1 y el verde (□) de E1.',
        taps: 'Siete piezas, una vez cada una.',
        hint: 'El rojo y el azul de A3 se forman en piezas distintas.'
      },
      {
        name: 'Al amarillo le falta rojo',
        goal: 'Enciende el cristal amarillo (△□) de A6 y el azul (○) de F6.',
        taps: 'El prisma tres veces, cuatro piezas una vez.',
        hint: 'A A6 ya le llega verde al inicio. Dos espejos no se giran.'
      },
      {
        name: 'Cuatro cristales, un filtro',
        goal: 'Enciende los cristales rojo (△) A4, azul (○) B1, verde (□) D1 y blanco (△□○) F5.',
        taps: 'El prisma dos veces, cinco piezas una vez.',
        hint: 'La luz blanca llega dos veces al prisma, pero se separa una.'
      }
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 157, 168, 170 y 171 de la app PRISM, del capítulo 5, «Filtrado» (filtros de color).',
    page2H: 'Comparar filtros y prismas',
    page2Note: 'Tablero inicial = antes de girar nada. Tablero resuelto = el tablero después de resolver el anverso.',
    concepts: [
      {
        h: 'Dos maneras de obtener un solo color',
        body: 'En este juego, un prisma separa la luz blanca en tres haces y los envía en direcciones distintas. Un filtro no divide el haz: deja un color y elimina los demás. De una manera o de otra, el rojo es el mismo rojo y el azul es el mismo azul.',
        q: 'En el tablero 2 resuelto, ¿en qué pieza quedó en un solo color el rojo que llega a A3? ¿Y el azul?',
        q2: 'En el tablero 2 resuelto, ¿en qué pieza quedó en un solo color el azul que llega a B1? ¿Lo cambia el filtro de B2?',
        lines: 6
      },
      {
        h: '¿Importa el lado?',
        body: 'Un filtro solo deja salir su propio color, entre la luz por el lado que entre. Un prisma es distinto: en este juego, incluso la luz blanca solo se separa si entra por la base; si no, sale blanca. Un prisma real también puede separar la luz blanca que entra por otras caras.',
        q: 'En el tablero 1 resuelto, dos haces llegan por la izquierda al filtro de D2. ¿De qué color es cada uno antes del filtro y después?',
        q2: 'En el tablero 4 resuelto, ¿por qué lado llega al prisma de B4 cada uno de los dos haces blancos? ¿Cuál se separa?',
        lines: 6
      },
      {
        h: 'Primero filtrar, luego mezclar',
        body: 'Si envías juntas luz roja y luz blanca a un cristal amarillo, sigue apagado, porque el azul de la luz blanca hace que el total sea blanco. Para añadir verde a partir de luz blanca, hay que quitar los colores que sobran antes de que la luz llegue al cristal.',
        q: 'En el tablero 3 resuelto, la luz blanca se divide en dos haces en C5. Después, ¿por qué piezas pasan el rojo y el verde que llegan a A6?',
        q2: 'Si el tablero 3 resuelto no tuviera el filtro de B6, ¿qué color daría la suma de toda la luz que llega a A6? ¿Se encendería el cristal?',
        lines: 6
      },
      {
        h: 'El mismo filtro, otra función',
        body: 'Un filtro no gira, pero al girar otras piezas cambia la luz que le llega. Por eso un mismo filtro puede cambiar el color de la luz antes de girar nada y, con el tablero resuelto, dejar pasar la luz tal como llega.',
        q: 'En el tablero 3, ¿de qué color es la luz que llega al filtro azul de E5 en el tablero inicial? ¿Y en el tablero resuelto?',
        q2: 'Si quitaras el filtro de E5 del tablero 3 resuelto, ¿cambiaría la luz que llega a F6? ¿Por qué?',
        lines: 6
      }
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para abrir en el navegador el puzle de luz del día. Cambia cada día, con tres tableros, y algunos días salen filtros.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'La mezcla de luces en los cristales amarillos y magenta se relaciona con la luz en Física y Química de ESO. Los filtros, los prismas y los espejos semitransparentes son ampliación.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: {
      white: 'blanca (también sobre un color)',
      r: 'rojo',
      g: 'verde',
      b: 'azul',
      tap: 'número de toques'
    },
    answers: [
      {
        taps: 'Gira una vez cada uno los espejos B1, B3, C1 y C4 y el espejo semitransparente C2, y dos veces el prisma B2 (vértice arriba → abajo).',
        path: 'Izquierda y derecha son aquí las que se ven en la página. La luz blanca sube en C4 y se divide en C2. El haz desviado a la derecha queda verde en el filtro D2 y llega a F2. El haz recto va por C1 y B1 y se separa en el prisma B2. El rojo gira a la izquierda en B3 y llega a A3; el azul sale del tablero. El verde vuelve a C2 y se divide: un haz pasa D2 sin cambiar hasta F2; el otro vuelve a ir por C1 y B1, pasa B2 sin separarse y sigue el camino del rojo hasta A3.'
      },
      {
        taps: 'Gira una vez cada uno los espejos A2, B4 y C2, los espejos semitransparentes C3, E3 y E4 y el prisma B3 (vértice abajo → izquierda).',
        path: 'La luz blanca se divide en C3. El haz recto gira a la izquierda en C2, queda azul en el filtro B2 y baja en A2 hasta A3. El haz desviado a la izquierda se separa en el prisma B3. El rojo va recto a A3 y da magenta con el azul. El azul sube, pasa B2 sin cambiar y llega a B1. El verde gira a la derecha en B4, se cruza con la luz blanca en C4, sube en E4 y pasa recto por E3 hasta E1.'
      },
      {
        taps: 'Gira una vez cada uno los espejos A5 y B3 y los espejos semitransparentes C5 y E6, y tres veces el prisma B5 (vértice arriba → izquierda). Deja como están los espejos C6 y E3.',
        path: 'La luz blanca se divide en C5. El haz recto gira a la izquierda en C6, queda verde en el filtro B6 y llega a A6. El haz desviado a la izquierda se separa en el prisma B5. El rojo baja en A5 hasta A6 y da amarillo con el verde. El azul sube, rodea por B3 y E3, pasa el filtro E5 sin cambiar y gira a la derecha en E6 hasta F6. El verde del prisma pasa B6 y sale del tablero.'
      },
      {
        taps: 'Gira una vez cada uno los espejos C3 y D6 y los espejos semitransparentes B6, C4 y D5, y dos veces el prisma B4 (vértice derecha → izquierda). Deja como está el espejo C5.',
        path: 'La luz blanca baja en C3 y se divide en C4. El haz desviado a la izquierda se separa en el prisma B4: el rojo llega a A4, el azul pasa B2 sin cambiar hasta B1 y el verde va por B6, D6 y D5 hasta D1. El haz recto va por C5 hasta D5 y se divide. El haz blanco recto llega a F5. El desviado hacia abajo va por D6 y B6, pasa B4 sin separarse, queda azul en el filtro B2 y llega a B1.'
      }
    ],
    conceptAnswersH: 'Respuestas del reverso (los haces no mencionados arriba no llegan a ningún cristal)',
    conceptAnswers: [
      '1. El rojo quedó en un solo color en el prisma de B3 y el azul, en el filtro de B2. El azul que llega a B1 salió del prisma de B3. Ya es del color del filtro, así que B2 no lo cambia.',
      '2. A D2 llegan luz blanca (sube desde C4 y se desvía en C2) y verde (del prisma de B2, recto por C2); después, las dos son verdes. A B4 llega luz blanca por la derecha (C4) y por abajo (B5). Solo la de la derecha entra por la base y se separa.',
      '3. El rojo pasa por el prisma de B5 y el espejo de A5; el verde, por el espejo de C6 y el filtro de B6. Sin el filtro de B6, a A6 llegaría luz blanca. Al sumarle rojo sigue siendo blanca y tiene azul, que el amarillo no tiene, así que el cristal sigue apagado.',
      '4. En el tablero inicial llega luz blanca al filtro de E5, y el azul que queda pasa por F5 y sale del tablero. En el tablero resuelto le llega el azul del prisma. Esa luz ya es azul, así que sin el filtro llega a F6 el mismo azul y el cristal sigue encendido.'
    ]
  },
  fr: {
    pageTitle: 'Filtres colorés, niveau 2 : fiche à imprimer pour associer couleurs des filtres et couleurs des prismes',
    navLabel: 'Fiche à imprimer : Filtres colorés, niveau 2',
    desc: 'Fiche gratuite à imprimer avec quatre plateaux du chapitre 5 de PRISM, le jeu de puzzles de lumière d’A Driven. Chacun se résout en sept tours et réunit sur un même cristal une couleur séparée par un prisme et une couleur gardée par un filtre. Pour impression en noir et blanc, avec corrigé.',
    level: 'Collège (approfondissement)',
    meta: 'Collège · 2 pages A4 + corrigé d’une page · Matériel : un crayon',
    intro: [
      'La suite de « Bases des filtres colorés » : une feuille A4 (recto verso) pour les élèves et un corrigé d’une page pour l’enseignant. Chacun des quatre plateaux se résout en sept tours. Il y a deux façons d’obtenir une seule couleur à partir de la lumière blanche : la séparer avec un prisme et choisir une couleur, ou n’en garder qu’une avec un filtre. Ces plateaux demandent les deux, et si l’on retire tous les filtres, aucune façon de tourner les pièces ne les résout. Au verso, on cherche où chaque couleur s’est formée, en quoi un prisme et un filtre traitent la lumière différemment et quand un cristal de couleur mélangée a besoin d’un filtre.',
      'Les couleurs portent aussi une forme, donc une imprimante noir et blanc suffit : le rouge est △, le vert □ et le bleu ○. Un cristal jaune montre △□, un cristal magenta △○ et un cristal blanc les trois formes.',
      'La lumière qui traverse un vrai filtre coloré est moins forte : les autres couleurs sont retirées, et une partie de la couleur du filtre est absorbée aussi. Ces plateaux ignorent la luminosité et regardent seulement quelles couleurs restent. Les couleurs qui s’ajoutent sur les cristaux jaunes et magenta relèvent de la synthèse additive, en lien avec les couleurs en physique-chimie au cycle 4. Les filtres colorés, les prismes et les miroirs semi-réfléchissants sont un approfondissement.',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven).'
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé expliqué →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : les filtres colorés',
    kicker: 'Fiche PRISM · Filtres colorés, niveau 2',
    title: 'Filtres colorés, niveau 2',
    subtitle: 'Couleurs des filtres, couleurs des prismes',
    fields: [
      'Nom',
      'Classe',
      'Date'
    ],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière blanche sort de la source (le carré noir) dans le sens de sa flèche et va tout droit. Un miroir la dévie de 90° ; un miroir semi-réfléchissant (deux traits) donne un faisceau droit et un faisceau dévié. Des faisceaux qui se croisent ne changent pas.',
      'Un prisme (triangle) ne sépare que le blanc entré par sa base épaisse : rouge tout droit, vert à gauche, bleu à droite, vu dans le sens de la lumière. Le reste passe tout droit. Un appui tourne un prisme ou un miroir (des deux types) de 90° en sens horaire.',
      'Un filtre (cercle gris) ne tourne pas et ne garde que la couleur dessinée dedans. Un cristal (hexagone) ne s’allume que si la somme des lumières reçues donne exactement sa couleur (rouge + vert = jaune, rouge + bleu = magenta).'
    ],
    legendH: 'Symboles',
    legend: {
      white: 'Source de lumière blanche',
      mirror: 'Miroir',
      splitter: 'Miroir semi-réfléchissant',
      prism: 'Prisme',
      filter: 'Filtre coloré',
      crystal: 'Cristal',
      r: 'rouge',
      g: 'vert',
      b: 'bleu'
    },
    task: 'Entourez les pièces à tourner et tracez la lumière au crayon. Après un prisme ou un filtre, notez la forme de chaque couleur.',
    boards: [
      {
        name: 'Deux chemins vers le vert',
        goal: 'Allumez le cristal jaune (△□) en A3 et le cristal vert (□) en F2.',
        taps: 'Le prisme deux fois, cinq pièces une fois.',
        hint: 'Le miroir semi-réfléchissant en C2 reçoit du blanc et du vert.'
      },
      {
        name: 'Rouge et bleu font magenta',
        goal: 'Allumez le cristal magenta (△○) en A3, le bleu (○) en B1 et le vert (□) en E1.',
        taps: 'Sept pièces, une fois chacune.',
        hint: 'Le rouge et le bleu de A3 se forment sur des pièces différentes.'
      },
      {
        name: 'Il manque du rouge au jaune',
        goal: 'Allumez le cristal jaune (△□) en A6 et le cristal bleu (○) en F6.',
        taps: 'Le prisme trois fois, quatre pièces une fois.',
        hint: 'Le vert atteint A6 dès le départ. Deux miroirs ne bougent pas.'
      },
      {
        name: 'Quatre cristaux, un filtre',
        goal: 'Allumez les cristaux rouge (△) A4, bleu (○) B1, vert (□) D1 et blanc (△□○) F5.',
        taps: 'Le prisme deux fois, cinq pièces une fois.',
        hint: 'Le blanc atteint deux fois le prisme, mais se sépare une fois.'
      }
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 157, 168, 170 et 171 de l’app PRISM, du chapitre 5, « Filtrage » (filtres colorés).',
    page2H: 'Comparer filtres et prismes',
    page2Note: 'Plateau de départ = avant de tourner quoi que ce soit. Plateau résolu = le plateau une fois le recto résolu.',
    concepts: [
      {
        h: 'Deux façons d’obtenir une seule couleur',
        body: 'Dans ce jeu, un prisme sépare la lumière blanche en trois faisceaux et les envoie dans des directions différentes. Un filtre ne divise pas le faisceau : il garde une couleur et retire les autres. Dans les deux cas, le rouge est le même rouge et le bleu est le même bleu.',
        q: 'Sur le plateau 2 résolu, sur quelle pièce le rouge qui atteint A3 est-il devenu une seule couleur ? Et le bleu ?',
        q2: 'Sur le plateau 2 résolu, sur quelle pièce le bleu qui atteint B1 est-il devenu une seule couleur ? Le filtre en B2 le change-t-il ?',
        lines: 6
      },
      {
        h: 'Le côté a-t-il de l’importance ?',
        body: 'Un filtre ne laisse sortir que sa propre couleur, quel que soit le côté par lequel la lumière entre. Un prisme est différent : dans ce jeu, même la lumière blanche ne se sépare que si elle entre par la base ; sinon, elle ressort blanche. Un vrai prisme peut aussi séparer la lumière blanche qui entre par d’autres faces.',
        q: 'Sur le plateau 1 résolu, deux faisceaux atteignent par la gauche le filtre en D2. De quelle couleur est chacun avant le filtre, et après ?',
        q2: 'Sur le plateau 4 résolu, par quel côté chacun des deux faisceaux blancs atteint-il le prisme en B4 ? Lequel se sépare ?',
        lines: 6
      },
      {
        h: 'Filtrer d’abord, mélanger ensuite',
        body: 'Si l’on envoie ensemble de la lumière rouge et de la lumière blanche sur un cristal jaune, il reste éteint, car avec le bleu de la lumière blanche le total est blanc. Pour ajouter du vert à partir de la lumière blanche, il faut retirer les couleurs inutiles avant que la lumière n’atteigne le cristal.',
        q: 'Sur le plateau 3 résolu, la lumière blanche se divise en deux faisceaux en C5. Ensuite, par quelles pièces passent le rouge et le vert qui atteignent A6 ?',
        q2: 'Si le plateau 3 résolu n’avait pas de filtre en B6, quelle couleur donnerait la somme de toute la lumière qui atteint A6 ? Le cristal s’allumerait-il ?',
        lines: 6
      },
      {
        h: 'Même filtre, autre rôle',
        body: 'Un filtre ne tourne pas, mais tourner d’autres pièces change la lumière qui l’atteint. Un même filtre peut donc changer la couleur de la lumière avant que l’on tourne quoi que ce soit et, une fois le plateau résolu, simplement laisser passer la lumière telle quelle.',
        q: 'Sur le plateau 3, quelle couleur atteint le filtre bleu en E5 sur le plateau de départ ? Et sur le plateau résolu ?',
        q2: 'Si l’on retirait le filtre en E5 du plateau 3 résolu, la lumière qui atteint F6 changerait-elle ? Pourquoi ?',
        lines: 6
      }
    ],
    qrH: 'Essayer sans l’app',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour ouvrir dans le navigateur le puzzle de lumière du jour. Il change chaque jour, avec trois plateaux, et des filtres apparaissent certains jours.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'La synthèse additive sur les cristaux jaunes et magenta est en lien avec les couleurs au cycle 4. Les filtres, les prismes et les miroirs semi-réfléchissants sont un approfondissement.',
    license: 'CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Corrigé expliqué',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: {
      white: 'blanche (aussi sur une couleur)',
      r: 'rouge',
      g: 'vert',
      b: 'bleu',
      tap: 'nombre d’appuis'
    },
    answers: [
      {
        taps: 'Tournez une fois chacun les miroirs B1, B3, C1 et C4 et le miroir semi-réfléchissant C2, et deux fois le prisme B2 (sommet en haut → en bas).',
        path: 'Ici, gauche et droite sont celles vues sur la page. La lumière blanche monte en C4 et se divise en C2. Le faisceau dévié à droite devient vert au filtre D2 et atteint F2. Le faisceau droit passe par C1 et B1 et se sépare en B2. Le rouge tourne à gauche en B3 jusqu’à A3 ; le bleu sort du plateau. Le vert revient en C2 et se divise : un faisceau traverse D2 sans changer jusqu’à F2 ; l’autre repasse par C1 et B1, traverse B2 sans se séparer et suit la voie du rouge vers A3.'
      },
      {
        taps: 'Tournez une fois chacun les miroirs A2, B4 et C2, les miroirs semi-réfléchissants C3, E3 et E4 et le prisme B3 (sommet en bas → à gauche).',
        path: 'La lumière blanche se divise en C3. Le faisceau droit tourne à gauche en C2, devient bleu au filtre B2 et descend en A2 jusqu’à A3. Le faisceau dévié à gauche se sépare au prisme B3. Le rouge va tout droit à A3 et donne du magenta avec le bleu. Le bleu monte, traverse B2 sans changer et atteint B1. Le vert tourne à droite en B4, croise la lumière blanche en C4, monte en E4 et traverse E3 tout droit jusqu’à E1.'
      },
      {
        taps: 'Tournez une fois chacun les miroirs A5 et B3 et les miroirs semi-réfléchissants C5 et E6, et trois fois le prisme B5 (sommet en haut → à gauche). Laissez tels quels les miroirs C6 et E3.',
        path: 'La lumière blanche se divise en C5. Le faisceau droit tourne à gauche en C6, devient vert au filtre B6 et atteint A6. Le faisceau dévié à gauche se sépare au prisme B5. Le rouge descend en A5 jusqu’à A6 et donne du jaune avec le vert. Le bleu monte, fait le tour par B3 et E3, traverse le filtre E5 sans changer et tourne à droite en E6 jusqu’à F6. Le vert du prisme traverse B6 et sort du plateau.'
      },
      {
        taps: 'Tournez une fois chacun les miroirs C3 et D6 et les miroirs semi-réfléchissants B6, C4 et D5, et deux fois le prisme B4 (sommet à droite → à gauche). Laissez tel quel le miroir C5.',
        path: 'La lumière blanche descend en C3 et se divise en C4. Le faisceau dévié à gauche se sépare au prisme B4 : le rouge atteint A4, le bleu traverse B2 sans changer jusqu’à B1 et le vert passe par B6, D6 et D5 jusqu’à D1. Le faisceau droit passe par C5 jusqu’à D5 et se divise. Le faisceau blanc droit atteint F5. Celui dévié vers le bas passe par D6 et B6, traverse B4 sans se séparer, devient bleu au filtre B2 et atteint B1.'
      }
    ],
    conceptAnswersH: 'Réponses du verso (les faisceaux non cités plus haut n’atteignent aucun cristal)',
    conceptAnswers: [
      '1. Le rouge est devenu une seule couleur au prisme en B3, le bleu au filtre en B2. Le bleu qui atteint B1 est sorti du prisme en B3. Il a déjà la couleur du filtre, donc B2 ne le change pas.',
      '2. D2 reçoit de la lumière blanche (montée de C4 et déviée en C2) et du vert (du prisme en B2, tout droit par C2) ; après, les deux sont verts. B4 reçoit de la lumière blanche par la droite (C4) et par le bas (B5). Seule celle de droite entre par la base et se sépare.',
      '3. Le rouge passe par le prisme en B5 et le miroir en A5 ; le vert, par le miroir en C6 et le filtre en B6. Sans filtre en B6, de la lumière blanche atteindrait A6. Avec le rouge en plus, elle reste blanche et contient du bleu, que le jaune n’a pas : le cristal reste éteint.',
      '4. Au départ, de la lumière blanche atteint le filtre en E5, et le bleu qui reste passe par F5 et sort du plateau. Sur le plateau résolu, le filtre reçoit le bleu du prisme. Cette lumière est déjà bleue : sans le filtre, le même bleu atteint F6 et le cristal reste allumé.'
    ]
  },
  id: {
    pageTitle: 'Filter warna menengah: lembar kerja cetak untuk memakai warna dari filter dan warna dari prisma bersama-sama',
    navLabel: 'Lembar kerja cetak: Filter warna menengah',
    desc: 'Lembar kerja cetak gratis dengan empat papan bab 5 PRISM, permainan teka-teki cahaya buatan A Driven. Setiap papan perlu tujuh putaran dan mempertemukan warna yang diuraikan prisma dengan warna yang disisakan filter di satu kristal. Untuk cetak hitam-putih, dengan kunci jawaban.',
    level: 'SMP (pengayaan)',
    meta: 'SMP · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Langkah berikutnya setelah Dasar Filter Warna: satu lembar A4 (2 halaman, bolak-balik) untuk siswa dan satu halaman kunci jawaban untuk guru. Keempat papannya masing-masing perlu tujuh putaran. Ada dua cara mendapatkan satu warna dari cahaya putih: menguraikannya dengan prisma lalu memilih satu warna, atau menyisakan satu warna saja dengan filter. Papan-papan ini membutuhkan keduanya, dan jika semua filter diambil, papan tidak bisa diselesaikan bagaimanapun kepingannya diputar. Di halaman belakang, siswa mencari tahu di mana setiap warna tunggal terbentuk, apa beda cara prisma dan filter memperlakukan cahaya, dan kapan kristal berwarna campuran membutuhkan filter.',
      'Warna juga digambar sebagai bentuk, jadi bisa dikerjakan dengan cetak hitam-putih: merah △, hijau □, dan biru ○. Kristal kuning memuat △□, kristal magenta △○, dan kristal putih ketiganya.',
      'Cahaya yang melewati filter warna sungguhan menjadi lebih redup: warna lain hilang, dan sebagian warna filter itu sendiri juga terserap. Papan-papan ini tidak menghitung terangnya dan hanya melihat warna apa yang tersisa. Warna yang dijumlahkan di kristal kuning dan magenta adalah pencampuran cahaya, yang berkaitan dengan materi cahaya pada IPA SMP fase D (Kurikulum Merdeka). Filter warna, prisma, dan cermin setengah tembus adalah materi pengayaan.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).'
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: filter warna',
    kicker: 'Lembar kerja PRISM · Filter warna menengah',
    title: 'Filter warna menengah',
    subtitle: 'Warna dari filter, warna dari prisma',
    fields: [
      'Nama',
      'Kelas',
      'Tanggal'
    ],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya putih keluar dari sumber cahaya (kotak hitam) ke arah panahnya dan bergerak lurus. Cermin membelokkannya 90°; cermin setengah tembus (dua garis) membuat berkas lurus dan berkas belok. Berkas yang bersilangan tidak berubah.',
      'Prisma (segitiga) hanya menguraikan cahaya putih yang masuk lewat alas tebal: merah lurus, hijau ke kiri, biru ke kanan, dilihat searah gerak cahaya. Cahaya lain lewat lurus. Ketukan memutar prisma dan kedua jenis cermin 90° searah jarum jam.',
      'Filter (lingkaran abu-abu) tidak berputar dan hanya menyisakan warna di dalamnya. Kristal (segi enam) hanya menyala jika jumlah cahaya yang tiba tepat warnanya (merah + hijau = kuning, merah + biru = magenta).'
    ],
    legendH: 'Simbol',
    legend: {
      white: 'Sumber cahaya putih',
      mirror: 'Cermin',
      splitter: 'Cermin setengah tembus',
      prism: 'Prisma',
      filter: 'Filter warna',
      crystal: 'Kristal',
      r: 'merah',
      g: 'hijau',
      b: 'biru'
    },
    task: 'Lingkari kepingan yang diputar dan gambar cahaya dengan pensil. Tandai berkas dari prisma dan filter dengan bentuk warna.',
    boards: [
      {
        name: 'Dua jalan menuju hijau',
        goal: 'Nyalakan kristal kuning (△□) di A3 dan kristal hijau (□) di F2.',
        taps: 'Prisma dua kali, lima kepingan lain sekali.',
        hint: 'Putih dan hijau sama-sama tiba di cermin setengah tembus C2.'
      },
      {
        name: 'Merah dan biru jadi magenta',
        goal: 'Nyalakan kristal magenta (△○) di A3, biru (○) di B1, dan hijau (□) di E1.',
        taps: 'Tujuh kepingan, masing-masing sekali.',
        hint: 'Merah dan biru di A3 menjadi warna tunggal di kepingan berbeda.'
      },
      {
        name: 'Kuning butuh merah',
        goal: 'Nyalakan kristal kuning (△□) di A6 dan kristal biru (○) di F6.',
        taps: 'Prisma tiga kali, empat kepingan lain sekali.',
        hint: 'Hijau tiba di A6 sejak awal. Dua cermin dibiarkan.'
      },
      {
        name: 'Empat kristal, satu filter',
        goal: 'Nyalakan merah (△) di A4, biru (○) di B1, hijau (□) di D1, dan putih (△□○) di F5.',
        taps: 'Prisma dua kali, lima kepingan lain sekali.',
        hint: 'Cahaya putih dua kali tiba di prisma, tetapi terurai sekali saja.'
      }
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 157, 168, 170, dan 171 aplikasi PRISM, dari bab 5, “Penyaringan” (filter warna).',
    page2H: 'Membandingkan filter dan prisma',
    page2Note: 'Papan awal = sebelum apa pun diputar. Papan selesai = papan setelah halaman depan diselesaikan.',
    concepts: [
      {
        h: 'Dua cara mendapat satu warna',
        body: 'Dalam permainan ini, prisma menguraikan cahaya putih menjadi tiga berkas dan mengirimnya ke arah berbeda. Filter tidak membagi berkas: ia menyisakan satu warna dan menghilangkan yang lain. Dengan cara mana pun, merahnya merah yang sama dan birunya biru yang sama.',
        q: 'Pada papan 2 yang sudah selesai, di kepingan mana merah yang tiba di A3 menjadi warna tunggal? Dan birunya?',
        q2: 'Pada papan 2 yang sudah selesai, di kepingan mana biru yang tiba di B1 menjadi warna tunggal? Apakah filter B2 mengubahnya?',
        lines: 6
      },
      {
        h: 'Apakah sisi masuknya penting?',
        body: 'Filter hanya mengeluarkan warnanya sendiri, dari sisi mana pun cahaya masuk. Prisma berbeda: dalam permainan ini, cahaya putih pun hanya terurai jika masuk lewat alas; jika tidak, ia keluar tetap putih. Prisma sungguhan juga bisa menguraikan cahaya putih yang masuk lewat sisi lain.',
        q: 'Pada papan 1 yang sudah selesai, dua berkas tiba di filter D2 dari kiri. Apa warna masing-masing sebelum filter, dan sesudahnya?',
        q2: 'Pada papan 4 yang sudah selesai, dari sisi mana masing-masing dari dua berkas putih tiba di prisma B4? Yang mana yang terurai?',
        lines: 6
      },
      {
        h: 'Saring dulu, baru campur',
        body: 'Jika merah dan cahaya putih dikirim bersama ke kristal kuning, kristal itu tetap padam, karena biru dalam cahaya putih membuat jumlahnya putih. Untuk menambahkan hijau dari cahaya putih, hilangkan warna yang tidak diperlukan sebelum cahaya tiba di kristal.',
        q: 'Pada papan 3 yang sudah selesai, cahaya putih menjadi dua berkas di C5. Setelah itu, kepingan apa saja yang dilewati merah dan hijau yang tiba di A6?',
        q2: 'Jika papan 3 yang sudah selesai tidak punya filter di B6, apa warna jumlah semua cahaya yang tiba di A6? Apakah kristalnya menyala?',
        lines: 6
      },
      {
        h: 'Filter sama, tugas berbeda',
        body: 'Filter tidak berputar, tetapi memutar kepingan lain mengubah cahaya yang tiba di filter. Jadi satu filter bisa mengubah warna cahaya sebelum apa pun diputar, lalu hanya meneruskan cahaya begitu saja setelah papan selesai.',
        q: 'Di papan 3, warna apa yang tiba di filter biru E5 pada papan awal? Warna apa yang tiba di sana pada papan selesai?',
        q2: 'Jika filter E5 diambil dari papan 3 yang sudah selesai, apakah cahaya yang tiba di F6 berubah? Mengapa?',
        lines: 6
      }
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk membuka teka-teki cahaya harian di peramban. Isinya berganti setiap hari, tiga papan sekaligus, dan pada hari tertentu ada filter.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Pencampuran cahaya di kristal kuning dan magenta berkaitan dengan IPA SMP fase D (Kurikulum Merdeka). Filter, prisma, dan cermin setengah tembus adalah pengayaan.',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Jawaban dan penjelasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada jawaban',
    beamLegend: {
      white: 'putih (juga di atas warna)',
      r: 'merah',
      g: 'hijau',
      b: 'biru',
      tap: 'jumlah ketukan'
    },
    answers: [
      {
        taps: 'Putar cermin B1, B3, C1, C4 dan cermin setengah tembus C2 masing-masing sekali, dan prisma B2 dua kali (ujung atas → bawah).',
        path: 'Kiri dan kanan di sini sesuai yang terlihat di halaman. Cahaya putih naik di C4 dan terbagi di C2. Berkas yang belok ke kanan hanya menyisakan hijau di filter D2 dan tiba di F2. Berkas lurus memutar lewat C1 dan B1 lalu terurai di prisma B2. Merah belok ke kiri di B3 ke A3; biru keluar papan. Hijau kembali ke C2 dan terbagi: satu berkas melewati D2 tanpa berubah ke F2, yang lain memutar lagi lewat C1 dan B1, melewati B2 tanpa terurai, dan menempuh jalan yang sama dengan merah ke A3.'
      },
      {
        taps: 'Putar cermin A2, B4, C2, cermin setengah tembus C3, E3, E4, dan prisma B3 (ujung bawah → kiri) masing-masing sekali.',
        path: 'Cahaya putih terbagi di C3. Berkas lurus belok ke kiri di C2, hanya menyisakan biru di filter B2, dan turun di A2 ke A3. Berkas yang belok ke kiri terurai di prisma B3. Merah lurus ke A3 dan menjadi magenta bersama biru. Biru naik melewati B2 tanpa berubah ke B1. Hijau belok ke kanan di B4, bersilangan dengan cahaya putih di C4, naik di E4, dan lurus melewati E3 ke E1.'
      },
      {
        taps: 'Putar cermin A5, B3 dan cermin setengah tembus C5, E6 masing-masing sekali, dan prisma B5 tiga kali (ujung atas → kiri). Biarkan cermin C6 dan E3.',
        path: 'Cahaya putih terbagi di C5. Berkas lurus belok ke kiri di C6, hanya menyisakan hijau di filter B6, dan tiba di A6. Berkas yang belok ke kiri terurai di prisma B5. Merah turun di A5 ke A6 dan menjadi kuning bersama hijau. Biru naik, memutar lewat B3 dan E3, melewati filter E5 tanpa berubah, dan belok ke kanan di E6 ke F6. Hijau dari prisma melewati B6 dan keluar papan.'
      },
      {
        taps: 'Putar cermin C3, D6 dan cermin setengah tembus B6, C4, D5 masing-masing sekali, dan prisma B4 dua kali (ujung kanan → kiri). Biarkan cermin C5.',
        path: 'Cahaya putih turun di C3 dan terbagi di C4. Berkas yang belok ke kiri terurai di prisma B4: merah tiba di A4, biru melewati B2 tanpa berubah ke B1, dan hijau lewat B6, D6, dan D5 ke D1. Berkas lurus lewat C5 ke D5 dan terbagi. Berkas putih yang lurus tiba di F5. Yang belok ke bawah lewat D6 dan B6, melewati B4 tanpa terurai, hanya menyisakan biru di filter B2, dan tiba di B1.'
      }
    ],
    conceptAnswersH: 'Jawaban halaman belakang (berkas yang tidak disebut di atas tidak tiba di kristal mana pun)',
    conceptAnswers: [
      '1. Merah menjadi warna tunggal di prisma B3, biru di filter B2. Biru yang tiba di B1 keluar dari prisma B3. Warnanya sudah sama dengan filter, jadi B2 tidak mengubahnya.',
      '2. Cahaya putih (naik dari C4 dan dibelokkan di C2) dan hijau (dari prisma B2, lurus melewati C2) tiba di D2; sesudahnya keduanya hijau. Cahaya putih tiba di B4 dari kanan (C4) dan dari bawah (B5). Hanya yang dari kanan masuk lewat alas dan terurai.',
      '3. Merah melewati prisma B5 dan cermin A5; hijau melewati cermin C6 dan filter B6. Tanpa filter B6, cahaya putih tiba di A6. Ditambah merah pun hasilnya tetap putih, yang punya biru sedangkan kuning tidak, jadi kristal tetap padam.',
      '4. Pada papan awal, cahaya putih tiba di filter E5, dan biru yang tersisa melewati F5 lalu keluar papan. Pada papan selesai, filter menerima biru dari prisma. Cahaya itu sudah biru, jadi tanpa filter pun biru yang sama tiba di F6, dan kristal tetap menyala.'
    ]
  },
  de: {
    pageTitle: 'Farbfilter – Mittelstufe: Arbeitsblatt zum Ausdrucken, um Farben aus Filtern und Farben aus Prismen zusammen zu nutzen',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Farbfilter – Mittelstufe',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken mit vier Brettern aus Kapitel 5 von PRISM, dem Lichträtsel von A Driven. Jedes braucht sieben Drehungen und bringt eine vom Prisma abgespaltene Farbe mit einer vom Filter übrig gelassenen Farbe auf einem Kristall zusammen. Für Schwarz-Weiß-Druck, mit Lösungsblatt.',
    level: 'Sekundarstufe I (Vertiefung)',
    meta: 'Sekundarstufe I · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Der nächste Schritt nach „Grundlagen der Farbfilter“: ein A4-Blatt (Vorder- und Rückseite) für Schülerinnen und Schüler und eine Lösungsseite für Lehrkräfte. Jedes der vier Bretter braucht sieben Drehungen. Es gibt zwei Wege, aus weißem Licht eine einzelne Farbe zu gewinnen: es mit einem Prisma zerlegen und eine Farbe auswählen oder mit einem Filter nur eine übrig lassen. Diese Bretter brauchen beides, und ohne die Filter lassen sie sich durch keine Drehung der Teile lösen. Auf der Rückseite finden die Schülerinnen und Schüler heraus, wo jede einzelne Farbe entstanden ist, wie unterschiedlich Prisma und Filter mit Licht umgehen und wann ein Kristall mit Mischfarbe einen Filter braucht.',
      'Die Farben sind auch als Zeichen dargestellt, ein Schwarz-Weiß-Drucker genügt also: Rot ist △, Grün □ und Blau ○. Ein gelber Kristall zeigt △□, ein Magenta-Kristall △○ und ein weißer Kristall alle drei.',
      'Licht, das einen echten Farbfilter passiert, ist schwächer: Die anderen Farben fehlen, und auch von der eigenen Farbe des Filters wird etwas absorbiert. Diese Bretter kennen keine Helligkeit und fragen nur, welche Farben übrig bleiben. Dass sich Farben auf den gelben und Magenta-Kristallen addieren, ist Lichtmischung und knüpft an die Optik im Physikunterricht der Sekundarstufe I an; die Lehrpläne unterscheiden sich je nach Bundesland. Farbfilter, Prismen und halbdurchlässige Spiegel sind Vertiefungsthemen.',
      'Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven).'
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen mit Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Jedes Prinzip genauer: der Leitfaden für Lehrkräfte',
    learnLink: 'Begriff: Farbfilter',
    kicker: 'PRISM-Arbeitsblatt · Farbfilter – Mittelstufe',
    title: 'Farbfilter – Mittelstufe',
    subtitle: 'Farben aus Filtern, Farben aus Prismen',
    fields: [
      'Name',
      'Klasse',
      'Datum'
    ],
    rulesH: 'So wird gespielt',
    rules: [
      'Weißes Licht verlässt die Lichtquelle (schwarzes Kästchen) in Pfeilrichtung und läuft geradeaus. Spiegel lenken es um 90° ab; halbdurchlässige (zwei Linien) machen einen geraden und einen abgelenkten Strahl. Gekreuzte Strahlen bleiben gleich.',
      'Ein Prisma (Dreieck) zerlegt nur weißes Licht, das durch die dicke Grundseite kommt: in Laufrichtung gesehen Rot geradeaus, Grün links, Blau rechts. Anderes läuft gerade durch. Antippen dreht Prismen und Spiegel 90° im Uhrzeigersinn.',
      'Ein Filter (grauer Kreis) dreht sich nie und lässt nur die Farbe übrig, die in ihm gezeichnet ist. Ein Kristall (Sechseck) leuchtet nur, wenn das ankommende Licht zusammen genau seine Farbe ergibt (Rot + Grün = Gelb, Rot + Blau = Magenta).'
    ],
    legendH: 'Zeichen',
    legend: {
      white: 'Weißlichtquelle',
      mirror: 'Spiegel',
      splitter: 'Halbdurchlässiger Spiegel',
      prism: 'Prisma',
      filter: 'Farbfilter',
      crystal: 'Kristall',
      r: 'Rot',
      g: 'Grün',
      b: 'Blau'
    },
    task: 'Kreise zu drehende Teile ein und zeichne das Licht mit Bleistift. Schreib an Strahlen aus Prisma oder Filter ihr Farbzeichen.',
    boards: [
      {
        name: 'Zwei Wege zu Grün',
        goal: 'Bring den gelben Kristall (△□) in A3 und den grünen (□) in F2 zum Leuchten.',
        taps: 'Prisma zweimal, fünf andere einmal.',
        hint: 'Weiß und Grün erreichen den halbdurchlässigen Spiegel C2.'
      },
      {
        name: 'Rot und Blau ergeben Magenta',
        goal: 'Bring Magenta (△○) in A3, Blau (○) in B1 und Grün (□) in E1 zum Leuchten.',
        taps: 'Sieben Teile, je einmal.',
        hint: 'Rot und Blau in A3 wurden an verschiedenen Teilen einfarbig.'
      },
      {
        name: 'Gelb braucht Rot',
        goal: 'Bring den gelben Kristall (△□) in A6 und den blauen (○) in F6 zum Leuchten.',
        taps: 'Prisma dreimal, vier andere einmal.',
        hint: 'Grün erreicht A6 schon am Start. Zwei Spiegel bleiben, wie sie sind.'
      },
      {
        name: 'Vier Kristalle, ein Filter',
        goal: 'Lass Rot (△) in A4, Blau (○) in B1, Grün (□) in D1 und Weiß (△□○) in F5 leuchten.',
        taps: 'Prisma zweimal, fünf andere einmal.',
        hint: 'Weißes Licht trifft das Prisma zweimal, wird aber nur einmal zerlegt.'
      }
    ],
    answerLine: 'Gedrehte Felder',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 157, 168, 170 und 171 der PRISM-App aus Kapitel 5, „Filterung“ (Farbfilter).',
    page2H: 'Filter und Prismen vergleichen',
    page2Note: 'Startbrett = bevor etwas gedreht wird. Gelöstes Brett = das Brett nach der Vorderseite.',
    concepts: [
      {
        h: 'Zwei Wege zu einer einzelnen Farbe',
        body: 'Im Spiel zerlegt ein Prisma weißes Licht in drei Strahlen und schickt sie in verschiedene Richtungen. Ein Filter teilt den Strahl nicht: Er lässt eine Farbe übrig und entfernt den Rest. Auf beiden Wegen ist Rot dasselbe Rot und Blau dasselbe Blau.',
        q: 'An welchem Teil wurde auf dem gelösten Brett 2 das Rot, das A3 erreicht, zu einer einzelnen Farbe? Und das Blau?',
        q2: 'An welchem Teil wurde auf dem gelösten Brett 2 das Blau, das B1 erreicht, zu einer einzelnen Farbe? Verändert der Filter in B2 es?',
        lines: 6
      },
      {
        h: 'Kommt es auf die Seite an?',
        body: 'Ein Filter lässt nur seine eigene Farbe heraus, egal von welcher Seite das Licht kommt. Ein Prisma ist anders: Im Spiel wird auch weißes Licht nur zerlegt, wenn es durch die Grundseite eintritt; sonst kommt es weiß heraus. Ein echtes Prisma kann auch weißes Licht zerlegen, das durch andere Flächen eintritt.',
        q: 'Auf dem gelösten Brett 1 erreichen zwei Strahlen den Filter in D2 von links. Welche Farbe hat jeder vor dem Filter und welche danach?',
        q2: 'Von welcher Seite erreicht auf dem gelösten Brett 4 jeder der beiden weißen Strahlen das Prisma in B4? Welcher wird zerlegt?',
        lines: 6
      },
      {
        h: 'Erst filtern, dann mischen',
        body: 'Schickst du Rot und weißes Licht zusammen zu einem gelben Kristall, bleibt er dunkel, denn mit dem Blau im weißen Licht ergibt sich insgesamt Weiß. Willst du Grün aus weißem Licht hinzufügen, entferne die unerwünschten Farben, bevor das Licht den Kristall erreicht.',
        q: 'Auf dem gelösten Brett 3 wird weißes Licht in C5 zu zwei Strahlen. Durch welche Teile laufen danach das Rot und das Grün, die A6 erreichen?',
        q2: 'Hätte das gelöste Brett 3 keinen Filter in B6, welche Farbe ergäbe alles Licht zusammen, das A6 erreicht? Würde der Kristall leuchten?',
        lines: 6
      },
      {
        h: 'Gleicher Filter, andere Aufgabe',
        body: 'Ein Filter dreht sich nicht, aber wenn du andere Teile drehst, erreicht ihn anderes Licht. So kann ein Filter die Farbe des Lichts verändern, bevor du etwas drehst, und das Licht auf dem gelösten Brett einfach weiterlaufen lassen.',
        q: 'Welche Farbe erreicht auf Brett 3 den blauen Filter in E5 auf dem Startbrett? Welche Farbe erreicht ihn auf dem gelösten Brett?',
        q2: 'Würde sich das Licht, das F6 erreicht, ändern, wenn du auf dem gelösten Brett 3 den Filter in E5 wegnimmst? Warum oder warum nicht?',
        lines: 6
      }
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Mit der Handykamera scannen und das tägliche Lichträtsel im Browser öffnen. Es wechselt jeden Tag, immer drei Bretter, und an manchen Tagen kommen Filter vor.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Lichtmischung auf den gelben und Magenta-Kristallen knüpft an die Optik der Sekundarstufe I an (je nach Bundesland). Filter, Prismen und halbdurchlässige Spiegel sind Vertiefung.',
    license: 'CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Licht in den Lösungen',
    beamLegend: {
      white: 'Weiß (auch über Farbe)',
      r: 'Rot',
      g: 'Grün',
      b: 'Blau',
      tap: 'Drehungen'
    },
    answers: [
      {
        taps: 'Dreh die Spiegel B1, B3, C1 und C4 und den halbdurchlässigen Spiegel C2 je einmal und das Prisma B2 zweimal (Spitze oben → unten).',
        path: 'Links und rechts: wie auf der Seite zu sehen. Weißes Licht läuft ab C4 nach oben und teilt sich in C2. Rechts lässt Filter D2 nur Grün zu F2 durch. Der gerade Strahl läuft über C1 und B1 und wird in Prisma B2 zerlegt. Rot läuft ab B3 nach links zu A3, Blau aus dem Brett. Grün läuft zurück zu C2 und teilt sich: durch D2 unverändert zu F2 und wieder über C1 und B1, unzerlegt durch B2 und wie Rot zu A3.'
      },
      {
        taps: 'Dreh die Spiegel A2, B4 und C2, die halbdurchlässigen Spiegel C3, E3 und E4 und das Prisma B3 (Spitze unten → links) je einmal.',
        path: 'Weißes Licht teilt sich in C3. Der gerade Strahl läuft ab C2 nach links; am Filter B2 bleibt nur Blau, das ab A2 nach unten zu A3 läuft. Der linke Strahl wird in B3 zerlegt. Rot läuft geradeaus zu A3 und ergibt mit Blau Magenta. Blau läuft nach oben unverändert durch B2 zu B1. Grün läuft ab B4 nach rechts, kreuzt in C4 das weiße Licht und läuft ab E4 nach oben gerade durch E3 zu E1.'
      },
      {
        taps: 'Dreh die Spiegel A5 und B3 und die halbdurchlässigen Spiegel C5 und E6 je einmal und das Prisma B5 dreimal (Spitze oben → links). C6 und E3 bleiben.',
        path: 'Weißes Licht teilt sich in C5. Der gerade Strahl läuft ab C6 nach links; am Filter B6 bleibt nur Grün, das A6 erreicht. Der linke Strahl wird in B5 zerlegt. Rot läuft ab A5 nach unten zu A6 und ergibt mit Grün Gelb. Blau läuft nach oben, über B3 und E3, unverändert durch Filter E5 und ab E6 nach rechts zu F6. Grün aus dem Prisma läuft durch B6 aus dem Brett.'
      },
      {
        taps: 'Dreh die Spiegel C3 und D6 und die halbdurchlässigen Spiegel B6, C4 und D5 je einmal und das Prisma B4 zweimal (Spitze rechts → links). C5 bleibt.',
        path: 'Weißes Licht läuft ab C3 nach unten und teilt sich in C4. Der linke Strahl wird in B4 zerlegt: Rot erreicht A4, Blau läuft unverändert durch B2 zu B1, Grün über B6, D6 und D5 zu D1. Der gerade Strahl läuft über C5 und teilt sich in D5: Gerade erreicht er F5; nach unten läuft er weiß über D6 und B6 und unzerlegt durch B4; am Filter B2 bleibt nur Blau, das B1 erreicht.'
      }
    ],
    conceptAnswersH: 'Lösungen der Rückseite (oben nicht genannte Strahlen erreichen keinen Kristall)',
    conceptAnswers: [
      '1. Das Rot wurde am Prisma in B3 zu einer einzelnen Farbe, das Blau am Filter in B2. Das Blau, das B1 erreicht, kam aus dem Prisma in B3. Es hat schon die Farbe des Filters, also verändert B2 es nicht.',
      '2. D2 erreichen Weiß (von C4 nach oben, in C2 abgelenkt) und Grün (aus Prisma B2, gerade durch C2); danach sind beide grün. B4 erreicht weißes Licht von rechts (C4) und von unten (B5). Nur das von rechts trifft die Grundseite und wird zerlegt.',
      '3. Rot läuft über Prisma B5 und Spiegel A5, Grün über Spiegel C6 und Filter B6. Ohne Filter B6 würde weißes Licht A6 erreichen. Mit Rot bleibt es Weiß und enthält Blau, das Gelb nicht hat; der Kristall bleibt dunkel.',
      '4. Auf dem Startbrett erreicht weißes Licht den Filter E5; das übrige Blau läuft über F5 aus dem Brett. Auf dem gelösten Brett kommt Blau aus dem Prisma an. Es ist schon blau: Auch ohne Filter erreicht dasselbe Blau F6, und der Kristall leuchtet weiter.'
    ]
  },
  'pt-BR': {
    pageTitle: 'Filtros de cor intermediários: atividade para imprimir sobre usar juntas as cores dos filtros e as dos prismas',
    navLabel: 'Atividade para imprimir: Filtros de cor intermediários',
    desc: 'Atividade gratuita para imprimir com quatro tabuleiros do capítulo 5 de PRISM, o jogo de quebra-cabeças de luz da A Driven. Cada um pede sete toques e reúne, em um mesmo cristal, uma cor separada por um prisma e uma cor deixada por um filtro. Para impressão em preto e branco, com gabarito.',
    level: 'Anos finais do Ensino Fundamental (aprofundamento)',
    meta: 'Anos finais do EF · 2 páginas A4 + gabarito de 1 página · Material: um lápis',
    intro: [
      'O passo seguinte a “Filtros de cor básicos”: uma folha A4 (frente e verso) para os alunos e um gabarito de uma página para o professor. Cada um dos quatro tabuleiros pede sete toques. Há duas maneiras de obter uma só cor da luz branca: separá-la com um prisma e escolher uma cor, ou deixar só uma com um filtro. Estes tabuleiros precisam das duas e, sem nenhum filtro, não há jeito de girar as peças que os resolva. No verso, os alunos descobrem onde cada cor única se formou, como um prisma e um filtro tratam a luz de modos diferentes e quando um cristal de cor misturada precisa de um filtro.',
      'As cores também são desenhadas como formas, então uma impressora em preto e branco serve: o vermelho é △, o verde é □ e o azul é ○. O cristal amarelo mostra △□, o magenta △○ e o branco, as três.',
      'A luz que atravessa um filtro de cor real fica mais fraca: as outras cores são retiradas, e parte da própria cor do filtro também é absorvida. Estes tabuleiros não consideram o brilho e só olham que cores sobraram. As cores que se somam nos cristais amarelo e magenta são mistura de luzes, que se relaciona com o estudo da luz e das cores em Ciências nos anos finais do Ensino Fundamental (BNCC). Filtros de cor, prismas e espelhos semitransparentes são temas de aprofundamento.',
      'Publicada com licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).'
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver respostas e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Cada princípio em detalhe: guia para professores',
    learnLink: 'Conceito: os filtros de cor',
    kicker: 'Atividade PRISM · Filtros de cor intermediários',
    title: 'Filtros de cor intermediários',
    subtitle: 'Cores dos filtros, cores dos prismas',
    fields: [
      'Nome',
      'Turma',
      'Data'
    ],
    rulesH: 'Como jogar',
    rules: [
      'A luz branca sai da fonte (o quadrado preto) na direção da seta e segue reto. Um espelho a desvia em 90°; um espelho semitransparente (duas linhas) forma um feixe reto e um desviado. Feixes que se cruzam não mudam.',
      'Um prisma (triângulo) só separa a luz branca que entra pela base grossa: vermelho reto, verde à esquerda, azul à direita, olhando no sentido da luz. Outra luz passa reto. Cada toque gira um prisma ou espelho de qualquer tipo 90° no sentido horário.',
      'Um filtro (círculo cinza) nunca gira e só deixa a cor desenhada nele. Um cristal (hexágono) só acende quando a luz que chega a ele soma exatamente a sua cor (vermelho + verde = amarelo, vermelho + azul = magenta).'
    ],
    legendH: 'Símbolos',
    legend: {
      white: 'Fonte de luz branca',
      mirror: 'Espelho',
      splitter: 'Espelho semitransparente',
      prism: 'Prisma',
      filter: 'Filtro de cor',
      crystal: 'Cristal',
      r: 'vermelho',
      g: 'verde',
      b: 'azul'
    },
    task: 'Circule as peças que devem girar e desenhe a luz a lápis. Marque os feixes que saem de prismas e filtros com a forma da cor.',
    boards: [
      {
        name: 'Dois caminhos até o verde',
        goal: 'Acenda o cristal amarelo (△□) em A3 e o verde (□) em F2.',
        taps: 'O prisma duas vezes, outras cinco peças uma vez.',
        hint: 'Branca e verde chegam ao espelho semitransparente C2.'
      },
      {
        name: 'Vermelho e azul dão magenta',
        goal: 'Acenda o cristal magenta (△○) em A3, o azul (○) em B1 e o verde (□) em E1.',
        taps: 'Sete peças, uma vez cada.',
        hint: 'O vermelho e o azul de A3 viraram cor única em peças diferentes.'
      },
      {
        name: 'O amarelo precisa de vermelho',
        goal: 'Acenda o cristal amarelo (△□) em A6 e o azul (○) em F6.',
        taps: 'O prisma três vezes, outras quatro peças uma vez.',
        hint: 'O verde chega a A6 desde o início. Dois espelhos ficam como estão.'
      },
      {
        name: 'Quatro cristais, um filtro',
        goal: 'Acenda vermelho (△) em A4, azul (○) em B1, verde (□) em D1 e branco (△□○) em F5.',
        taps: 'O prisma duas vezes, outras cinco peças uma vez.',
        hint: 'A luz branca chega ao prisma duas vezes, mas só se separa uma.'
      }
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 157, 168, 170 e 171 do app PRISM, do capítulo 5, “Filtragem” (filtros de cor).',
    page2H: 'Comparando filtros e prismas',
    page2Note: 'Tabuleiro inicial = antes de girar qualquer peça. Tabuleiro resolvido = o tabuleiro depois de resolver a frente.',
    concepts: [
      {
        h: 'Duas maneiras de obter uma só cor',
        body: 'Neste jogo, um prisma separa a luz branca em três feixes e os manda para lados diferentes. Um filtro não divide o feixe: deixa uma cor e retira o resto. De um jeito ou de outro, o vermelho é o mesmo vermelho e o azul é o mesmo azul.',
        q: 'No tabuleiro 2 resolvido, em que peça o vermelho que chega a A3 virou uma cor única? E o azul?',
        q2: 'No tabuleiro 2 resolvido, em que peça o azul que chega a B1 virou uma cor única? O filtro em B2 o muda?',
        lines: 6
      },
      {
        h: 'O lado faz diferença?',
        body: 'Um filtro só deixa sair a própria cor, seja qual for o lado por onde a luz entra. Um prisma é diferente: neste jogo, até a luz branca só se separa se entrar pela base; senão, sai branca. Um prisma real também pode separar a luz branca que entra por outras faces.',
        q: 'No tabuleiro 1 resolvido, dois feixes chegam ao filtro em D2 pela esquerda. De que cor é cada um antes do filtro, e depois dele?',
        q2: 'No tabuleiro 4 resolvido, de que lado cada um dos dois feixes brancos chega ao prisma em B4? Qual deles se separa?',
        lines: 6
      },
      {
        h: 'Primeiro filtrar, depois misturar',
        body: 'Se você mandar vermelho e luz branca juntos a um cristal amarelo, ele fica apagado, porque o azul da luz branca faz o total ser branco. Para somar o verde da luz branca, retire as cores indesejadas antes que a luz chegue ao cristal.',
        q: 'No tabuleiro 3 resolvido, a luz branca vira dois feixes em C5. Depois disso, por quais peças passam o vermelho e o verde que chegam a A6?',
        q2: 'Se o tabuleiro 3 resolvido não tivesse o filtro em B6, que cor daria a soma de toda a luz que chega a A6? O cristal acenderia?',
        lines: 6
      },
      {
        h: 'Mesmo filtro, outra função',
        body: 'Um filtro não gira, mas girar outras peças muda a luz que chega a ele. Assim, um mesmo filtro pode mudar a cor da luz antes de você girar qualquer peça e simplesmente deixar a luz seguir quando o tabuleiro está resolvido.',
        q: 'No tabuleiro 3, que cor chega ao filtro azul em E5 no tabuleiro inicial? E que cor chega a ele no tabuleiro resolvido?',
        q2: 'Se você tirasse o filtro em E5 do tabuleiro 3 resolvido, a luz que chega a F6 mudaria? Por quê?',
        lines: 6
      }
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para abrir no navegador o quebra-cabeça de luz do dia. Ele muda todo dia, com três tabuleiros por vez, e em alguns dias aparecem filtros.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'A mistura de luzes nos cristais amarelo e magenta se relaciona com luz e cores em Ciências nos anos finais do EF (BNCC). Filtros, prismas e espelhos semitransparentes são aprofundamento.',
    license: 'CC BY-NC 4.0: compartilhe e adapte sem fins comerciais, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Respostas e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nas respostas',
    beamLegend: {
      white: 'branca (também sobre uma cor)',
      r: 'vermelho',
      g: 'verde',
      b: 'azul',
      tap: 'número de toques'
    },
    answers: [
      {
        taps: 'Gire uma vez cada um os espelhos B1, B3, C1 e C4 e o espelho semitransparente C2, e duas vezes o prisma B2 (vértice para cima → para baixo).',
        path: 'Esquerda e direita aqui são como se vê na página. A luz branca sobe em C4 e se divide em C2. O feixe da direita fica só com o verde em D2 e chega a F2. O reto contorna por C1 e B1 e se separa no prisma B2. O vermelho vira à esquerda em B3 até A3; o azul sai do tabuleiro. O verde volta a C2 e se divide: um feixe passa por D2 sem mudar até F2, o outro contorna de novo C1 e B1, passa por B2 sem se separar e segue como o vermelho até A3.'
      },
      {
        taps: 'Gire uma vez cada um os espelhos A2, B4 e C2, os espelhos semitransparentes C3, E3 e E4 e o prisma B3 (vértice para baixo → para a esquerda).',
        path: 'A luz branca se divide em C3. O feixe reto vira à esquerda em C2, fica só com o azul no filtro B2 e desce em A2 até A3. O feixe desviado para a esquerda se separa no prisma B3. O vermelho segue reto até A3 e forma magenta com o azul. O azul sobe por B2, sem mudar, até B1. O verde vira à direita em B4, cruza a luz branca em C4, sobe em E4 e atravessa E3 reto até E1.'
      },
      {
        taps: 'Gire uma vez cada um os espelhos A5 e B3 e os espelhos semitransparentes C5 e E6, e três vezes o prisma B5 (vértice para cima → para a esquerda). C6 e E3 ficam como estão.',
        path: 'A luz branca se divide em C5. O feixe reto vira à esquerda em C6, fica só com o verde no filtro B6 e chega a A6. O feixe desviado para a esquerda se separa no prisma B5. O vermelho desce em A5 até A6 e forma amarelo com o verde. O azul sobe, contorna por B3 e E3, passa pelo filtro E5 sem mudar e vira à direita em E6 até F6. O verde do prisma passa por B6 e sai do tabuleiro.'
      },
      {
        taps: 'Gire uma vez cada um os espelhos C3 e D6 e os espelhos semitransparentes B6, C4 e D5, e duas vezes o prisma B4 (vértice à direita → à esquerda). C5 fica como está.',
        path: 'A luz branca desce em C3 e se divide em C4. O feixe desviado para a esquerda se separa no prisma B4: o vermelho chega a A4, o azul passa por B2 sem mudar até B1, e o verde vai por B6, D6 e D5 até D1. O feixe reto vai por C5 até D5 e se divide. O feixe branco reto chega a F5. O desviado para baixo vai por D6 e B6, passa por B4 sem se separar, fica só com o azul no filtro B2 e chega a B1.'
      }
    ],
    conceptAnswersH: 'Respostas do verso (os feixes não citados acima não chegam a nenhum cristal)',
    conceptAnswers: [
      '1. O vermelho virou cor única no prisma em B3, e o azul, no filtro em B2. O azul que chega a B1 saiu do prisma em B3. Ele já é da cor do filtro, então B2 não o muda.',
      '2. A luz branca (que sobe de C4 e é desviada em C2) e o verde (do prisma em B2, reto por C2) chegam a D2; depois dele, os dois são verdes. A luz branca chega a B4 pela direita (C4) e por baixo (B5). Só a da direita entra pela base e se separa.',
      '3. O vermelho passa pelo prisma em B5 e pelo espelho em A5; o verde, pelo espelho em C6 e pelo filtro em B6. Sem o filtro em B6, chegaria luz branca a A6. Somando o vermelho, continua branco, que tem o azul que o amarelo não tem, então o cristal fica apagado.',
      '4. No tabuleiro inicial, chega luz branca ao filtro em E5, e o azul que sobra passa por F5 e sai do tabuleiro. No tabuleiro resolvido, o filtro recebe o azul do prisma. Essa luz já é azul, então sem o filtro o mesmo azul chega a F6, e o cristal continua aceso.'
    ]
  },
  vi: {
    pageTitle: 'Kính lọc màu trung cấp: phiếu bài tập in về việc dùng chung màu từ kính lọc và màu từ lăng kính',
    navLabel: 'Phiếu bài tập in: Kính lọc màu trung cấp',
    desc: 'Phiếu bài tập in miễn phí với bốn bàn chơi chương 5 của PRISM, trò chơi giải đố ánh sáng của A Driven. Mỗi bàn cần bảy lần xoay và đưa màu do lăng kính tách ra cùng màu do kính lọc giữ lại đến chung một tinh thể. In trắng đen được, có đáp án.',
    level: 'THCS (nâng cao)',
    meta: 'THCS · 2 trang A4 + 1 trang đáp án · Chuẩn bị: một cây bút chì',
    intro: [
      'Bước tiếp theo sau Kính lọc màu cơ bản: một tờ A4 (hai mặt) cho học sinh và một trang đáp án cho giáo viên. Mỗi bàn trong bốn bàn chơi cần bảy lần xoay. Có hai cách lấy một màu duy nhất từ ánh sáng trắng: dùng lăng kính tách ra rồi chọn một màu, hoặc dùng kính lọc để chỉ giữ lại một màu. Các bàn chơi này cần cả hai cách; nếu bỏ hết kính lọc thì xoay các mảnh kiểu nào cũng không giải được. Ở mặt sau, học sinh tìm xem mỗi màu đơn được tạo ra ở đâu, lăng kính và kính lọc xử lý ánh sáng khác nhau thế nào, và khi nào một tinh thể màu trộn cần đến kính lọc.',
      'Màu còn được vẽ bằng hình nên in trắng đen vẫn giải được: đỏ là △, xanh lá là □, xanh dương là ○. Tinh thể vàng có △□, tinh thể đỏ tươi có △○, tinh thể trắng có cả ba hình.',
      'Ánh sáng đi qua kính lọc màu thật sẽ yếu đi: các màu khác bị loại bỏ, và một phần màu của chính kính lọc cũng bị hấp thụ. Các bàn chơi này không tính độ sáng mà chỉ xét còn lại những màu nào. Việc các màu cộng lại ở tinh thể vàng và đỏ tươi là sự trộn ánh sáng, liên quan đến nội dung về ánh sáng và màu sắc trong Chương trình giáo dục phổ thông 2018 (môn Khoa học tự nhiên ở THCS). Kính lọc màu, lăng kính và gương bán mờ là phần nâng cao.',
      'Phát hành theo giấy phép CC BY-NC 4.0: bạn có thể in, sao chép, chia sẻ và chỉnh sửa tự do cho mục đích phi thương mại, với điều kiện ghi nguồn (PRISM, A Driven).'
    ],
    pdf: 'Phiếu bài tập PDF (2 trang A4)',
    answersPdf: 'Đáp án PDF (1 trang A4)',
    print: 'In trang này',
    answersLink: 'Xem đáp án và lời giải →',
    worksheetLink: '← Quay lại phiếu bài tập',
    guideLink: 'Nguyên lý từng chương chi tiết hơn: bài hướng dẫn cho giáo viên',
    learnLink: 'Khái niệm: kính lọc màu',
    kicker: 'Phiếu bài tập PRISM · Kính lọc màu trung cấp',
    title: 'Kính lọc màu trung cấp',
    subtitle: 'Màu từ kính lọc, màu từ lăng kính',
    fields: [
      'Họ tên',
      'Lớp',
      'Ngày'
    ],
    rulesH: 'Cách chơi',
    rules: [
      'Ánh sáng trắng đi ra từ nguồn sáng (hộp đen) theo hướng mũi tên và đi thẳng. Gương bẻ nó 90°; gương bán mờ (hai vạch) tạo một tia đi thẳng và một tia rẽ. Các tia cắt nhau không thay đổi.',
      'Lăng kính (tam giác) chỉ tách ánh sáng trắng vào qua đáy dày: đỏ đi thẳng, xanh lá sang trái, xanh dương sang phải (nhìn theo hướng ánh sáng đi). Ánh sáng khác đi thẳng qua. Mỗi lần chạm quay gương, gương bán mờ hoặc lăng kính 90° theo chiều kim đồng hồ.',
      'Kính lọc (hình tròn xám) không bao giờ quay và chỉ giữ lại màu vẽ bên trong. Tinh thể (hình lục giác) chỉ sáng khi ánh sáng đến nó cộng lại đúng bằng màu của nó (đỏ + xanh lá = vàng, đỏ + xanh dương = đỏ tươi).'
    ],
    legendH: 'Ký hiệu',
    legend: {
      white: 'Nguồn sáng trắng',
      mirror: 'Gương',
      splitter: 'Gương bán mờ',
      prism: 'Lăng kính',
      filter: 'Kính lọc màu',
      crystal: 'Tinh thể',
      r: 'đỏ',
      g: 'xanh lá',
      b: 'xanh dương'
    },
    task: 'Khoanh tròn các mảnh cần xoay và dùng bút chì vẽ ánh sáng. Bên cạnh mỗi tia ra khỏi lăng kính hoặc kính lọc, ghi hình của màu tia đó.',
    boards: [
      {
        name: 'Hai đường đến xanh lá',
        goal: 'Làm sáng tinh thể vàng (△□) ở A3 và tinh thể xanh lá (□) ở F2.',
        taps: 'Lăng kính hai lần, năm mảnh khác một lần.',
        hint: 'Cả ánh sáng trắng và xanh lá đều đến gương bán mờ C2.'
      },
      {
        name: 'Đỏ và xanh dương thành đỏ tươi',
        goal: 'Làm sáng tinh thể đỏ tươi (△○) ở A3, xanh dương (○) ở B1 và xanh lá (□) ở E1.',
        taps: 'Bảy mảnh, mỗi mảnh một lần.',
        hint: 'Đỏ và xanh dương ở A3 thành màu đơn tại hai mảnh khác nhau.'
      },
      {
        name: 'Vàng còn thiếu đỏ',
        goal: 'Làm sáng tinh thể vàng (△□) ở A6 và tinh thể xanh dương (○) ở F6.',
        taps: 'Lăng kính ba lần, bốn mảnh khác một lần.',
        hint: 'Xanh lá đến A6 ngay từ đầu. Hai gương được giữ nguyên.'
      },
      {
        name: 'Bốn tinh thể, một kính lọc',
        goal: 'Làm sáng tinh thể đỏ (△) ở A4, xanh dương (○) ở B1, xanh lá (□) ở D1 và trắng (△□○) ở F5.',
        taps: 'Lăng kính hai lần, năm mảnh khác một lần.',
        hint: 'Ánh sáng trắng đến lăng kính hai lần nhưng chỉ tách một lần.'
      }
    ],
    answerLine: 'Ô đã xoay',
    extraTag: 'Nâng cao',
    appNote: 'Đây là các màn 157, 168, 170 và 171 của ứng dụng PRISM, thuộc chương 5 “Lọc màu” (kính lọc màu).',
    page2H: 'So sánh kính lọc và lăng kính',
    page2Note: 'Bàn chơi ban đầu = trước khi xoay mảnh nào. Bàn chơi đã giải = sau khi giải xong mặt trước.',
    concepts: [
      {
        h: 'Hai cách có một màu đơn',
        body: 'Trong trò chơi này, lăng kính tách ánh sáng trắng thành ba tia và gửi chúng đi ba hướng khác nhau. Kính lọc không chia tia sáng: nó giữ lại một màu và loại bỏ phần còn lại. Dù bằng cách nào, đỏ vẫn là cùng một màu đỏ và xanh dương vẫn là cùng một màu xanh dương.',
        q: 'Ở bàn 2 đã giải, màu đỏ đến A3 trở thành màu đơn ở mảnh nào? Còn màu xanh dương?',
        q2: 'Ở bàn 2 đã giải, màu xanh dương đến B1 trở thành màu đơn ở mảnh nào? Kính lọc B2 có làm nó thay đổi không?',
        lines: 6
      },
      {
        h: 'Đi vào từ phía nào có quan trọng không?',
        body: 'Dù ánh sáng đi vào từ phía nào, kính lọc cũng chỉ cho màu của nó đi ra. Lăng kính thì khác: trong trò chơi này, ngay cả ánh sáng trắng cũng chỉ tách khi đi vào qua đáy, còn nếu không thì đi ra vẫn là ánh sáng trắng. Lăng kính thật có thể tách cả ánh sáng trắng đi vào qua các mặt khác.',
        q: 'Ở bàn 1 đã giải, có hai tia đến kính lọc D2 từ bên trái. Mỗi tia có màu gì trước kính lọc, và sau kính lọc?',
        q2: 'Ở bàn 4 đã giải, mỗi tia trong hai tia trắng đến lăng kính B4 từ phía nào? Tia nào bị tách?',
        lines: 6
      },
      {
        h: 'Lọc trước, trộn sau',
        body: 'Nếu gửi cả màu đỏ và ánh sáng trắng đến tinh thể vàng, nó vẫn tối, vì màu xanh dương trong ánh sáng trắng làm tổng lại thành trắng. Muốn thêm xanh lá lấy từ ánh sáng trắng, phải loại bỏ những màu không cần trước khi ánh sáng đến tinh thể.',
        q: 'Ở bàn 3 đã giải, ánh sáng trắng chia thành hai tia ở C5. Sau đó, màu đỏ và màu xanh lá đến A6 lần lượt đi qua những mảnh nào?',
        q2: 'Nếu bàn 3 đã giải không có kính lọc ở B6, toàn bộ ánh sáng đến A6 cộng lại thành màu gì? Tinh thể có sáng không?',
        lines: 6
      },
      {
        h: 'Cùng một kính lọc, việc khác nhau',
        body: 'Kính lọc không quay, nhưng xoay các mảnh khác làm thay đổi ánh sáng đến nó. Vì vậy cùng một kính lọc có thể đổi màu ánh sáng khi chưa xoay gì, rồi chỉ cho ánh sáng đi qua nguyên vẹn khi bàn chơi đã giải xong.',
        q: 'Ở bàn 3, màu nào đến kính lọc xanh dương E5 trên bàn chơi ban đầu? Màu nào đến nó trên bàn chơi đã giải?',
        q2: 'Nếu bỏ kính lọc E5 khỏi bàn 3 đã giải, ánh sáng đến F6 có thay đổi không? Vì sao?',
        lines: 6
      }
    ],
    qrH: 'Thử mà không cần ứng dụng',
    qrBody: 'Quét bằng camera điện thoại để mở câu đố ánh sáng mỗi ngày trên trình duyệt. Mỗi ngày có ba bàn chơi mới, và có ngày xuất hiện kính lọc.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Sự trộn ánh sáng ở tinh thể vàng và đỏ tươi liên quan đến ánh sáng và màu sắc trong môn Khoa học tự nhiên ở THCS (Chương trình giáo dục phổ thông 2018). Kính lọc, lăng kính và gương bán mờ là phần nâng cao.',
    license: 'CC BY-NC 4.0: được chia sẻ và chỉnh sửa cho mục đích phi thương mại, với điều kiện ghi nguồn PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Đáp án và lời giải',
    answersKicker: 'Dành cho giáo viên',
    beamLegendH: 'Ánh sáng trong các hình đáp án',
    beamLegend: {
      white: 'trắng (cả khi chồng lên màu)',
      r: 'đỏ',
      g: 'xanh lá',
      b: 'xanh dương',
      tap: 'số lần chạm'
    },
    answers: [
      {
        taps: 'Xoay các gương B1, B3, C1, C4 và gương bán mờ C2 mỗi mảnh một lần, lăng kính B2 hai lần (đỉnh nhọn lên → xuống).',
        path: 'Trái và phải ở đây là theo hình trên trang giấy. Ánh sáng trắng rẽ lên ở C4 và chia hai ở C2. Tia rẽ phải chỉ còn xanh lá ở kính lọc D2 và đến F2. Tia đi thẳng vòng qua C1, B1 và bị tách ở lăng kính B2. Đỏ rẽ trái ở B3 đến A3; xanh dương ra khỏi bàn. Xanh lá trở lại C2 và chia hai: một tia qua D2 không đổi đến F2, tia kia lại vòng qua C1, B1, qua B2 mà không tách và theo cùng đường với đỏ đến A3.'
      },
      {
        taps: 'Xoay mỗi mảnh một lần: các gương A2, B4, C2, các gương bán mờ C3, E3, E4 và lăng kính B3 (đỉnh nhọn xuống → trái).',
        path: 'Ánh sáng trắng chia hai ở C3. Tia đi thẳng rẽ trái ở C2, chỉ còn xanh dương ở kính lọc B2 và rẽ xuống ở A2 đến A3. Tia rẽ trái bị tách ở lăng kính B3. Đỏ đi thẳng đến A3, cùng xanh dương tạo thành đỏ tươi. Xanh dương đi lên qua B2, không đổi, đến B1. Xanh lá rẽ phải ở B4, cắt ánh sáng trắng ở C4, rẽ lên ở E4 và đi thẳng qua E3 đến E1.'
      },
      {
        taps: 'Xoay các gương A5, B3 và các gương bán mờ C5, E6 mỗi mảnh một lần, lăng kính B5 ba lần (đỉnh nhọn lên → trái). Giữ nguyên các gương C6, E3.',
        path: 'Ánh sáng trắng chia hai ở C5. Tia đi thẳng rẽ trái ở C6, chỉ còn xanh lá ở kính lọc B6 và đến A6. Tia rẽ trái bị tách ở lăng kính B5. Đỏ rẽ xuống ở A5 đến A6, cùng xanh lá tạo thành vàng. Xanh dương đi lên, vòng qua B3 và E3, qua kính lọc E5 không đổi và rẽ phải ở E6 đến F6. Xanh lá từ lăng kính đi qua B6 và ra khỏi bàn.'
      },
      {
        taps: 'Xoay các gương C3, D6 và các gương bán mờ B6, C4, D5 mỗi mảnh một lần, lăng kính B4 hai lần (đỉnh nhọn phải → trái). Giữ nguyên gương C5.',
        path: 'Ánh sáng trắng rẽ xuống ở C3 và chia hai ở C4. Tia rẽ trái bị tách ở lăng kính B4: đỏ đến A4, xanh dương qua B2 không đổi đến B1, xanh lá qua B6, D6, D5 đến D1. Tia đi thẳng qua C5 đến D5 và chia hai. Tia trắng đi thẳng đến F5. Tia rẽ xuống qua D6, B6, qua B4 mà không tách, chỉ còn xanh dương ở kính lọc B2 và đến B1.'
      }
    ],
    conceptAnswersH: 'Đáp án mặt sau (các tia không nhắc đến ở trên không đến tinh thể nào)',
    conceptAnswers: [
      '1. Đỏ trở thành màu đơn ở lăng kính B3, xanh dương ở kính lọc B2. Xanh dương đến B1 đi ra từ lăng kính B3. Nó đã cùng màu với kính lọc nên B2 không làm nó thay đổi.',
      '2. Đến D2 có ánh sáng trắng (từ C4 đi lên, rẽ ở C2) và xanh lá (từ lăng kính B2, đi thẳng qua C2); sau kính lọc cả hai đều là xanh lá. Ánh sáng trắng đến B4 từ bên phải (C4) và từ bên dưới (B5). Chỉ tia từ bên phải đi vào qua đáy và bị tách.',
      '3. Đỏ đi qua lăng kính B5 và gương A5; xanh lá đi qua gương C6 và kính lọc B6. Không có kính lọc B6, ánh sáng trắng sẽ đến A6. Cộng thêm đỏ vẫn là trắng, có màu xanh dương mà màu vàng không có, nên tinh thể vẫn tối.',
      '4. Trên bàn chơi ban đầu, ánh sáng trắng đến kính lọc E5, và phần xanh dương còn lại đi qua F5 rồi ra khỏi bàn. Trên bàn chơi đã giải, kính lọc nhận xanh dương từ lăng kính. Ánh sáng ấy vốn đã là xanh dương, nên không có kính lọc thì cùng màu xanh dương ấy vẫn đến F6 và tinh thể vẫn sáng.'
    ]
  },
  it: {
    pageTitle: 'Filtri colorati intermedi: scheda da stampare per usare insieme i colori dei filtri e quelli dei prismi',
    navLabel: 'Scheda da stampare: Filtri colorati intermedi',
    desc: 'Scheda gratuita da stampare con quattro campi di gioco del capitolo 5 di PRISM, il puzzle di luce di A Driven. Ognuno richiede sette tocchi e riunisce in un solo cristallo un colore separato da un prisma e un colore tenuto da un filtro. Si stampa in bianco e nero, con soluzioni.',
    level: 'Scuola secondaria di primo grado (approfondimento)',
    meta: 'Scuola secondaria di primo grado · 2 pagine A4 + 1 pagina di soluzioni · Occorrente: una matita',
    intro: [
      'Il passo successivo a «Filtri colorati di base»: un foglio A4 (fronte e retro) per gli studenti e una pagina di soluzioni per l’insegnante. Ognuno dei quattro campi richiede sette tocchi. Ci sono due modi per ottenere un solo colore dalla luce bianca: separarla con un prisma e scegliere un colore, oppure tenerne uno solo con un filtro. Questi campi richiedono entrambi e, togliendo tutti i filtri, non c’è modo di girare i pezzi che li risolva. Sul retro gli studenti scoprono dove si è formato ogni singolo colore, come un prisma e un filtro trattano la luce in modo diverso e quando un cristallo di colore misto ha bisogno di un filtro.',
      'I colori sono disegnati anche come forme, quindi basta una stampante in bianco e nero: il rosso è △, il verde □ e il blu ○. Un cristallo giallo mostra △□, uno magenta △○ e uno bianco tutte e tre.',
      'La luce che attraversa un filtro colorato reale è più debole: gli altri colori vengono tolti, e viene assorbita anche una parte del colore del filtro. Questi campi non considerano la luminosità e guardano solo quali colori restano. I colori che si sommano nei cristalli giallo e magenta sono miscela di luci, che si collega ai contenuti su luce e colori delle Indicazioni nazionali (scienze, scuola secondaria di primo grado). Filtri colorati, prismi e specchi semiriflettenti sono temi di approfondimento.',
      'Pubblicata con licenza CC BY-NC 4.0: puoi stampare, copiare, condividere e adattare liberamente, senza scopo commerciale, citando la fonte (PRISM, A Driven).'
    ],
    pdf: 'Scheda in PDF (2 pagine A4)',
    answersPdf: 'Soluzioni in PDF (1 pagina A4)',
    print: 'Stampa questa pagina',
    answersLink: 'Vedi soluzioni e spiegazioni →',
    worksheetLink: '← Torna alla scheda',
    guideLink: 'Ogni principio nel dettaglio: guida per insegnanti',
    learnLink: 'Concetto: i filtri colorati',
    kicker: 'Scheda PRISM · Filtri colorati intermedi',
    title: 'Filtri colorati intermedi',
    subtitle: 'Colori dai filtri, colori dai prismi',
    fields: [
      'Nome',
      'Classe',
      'Data'
    ],
    rulesH: 'Come si gioca',
    rules: [
      'La luce bianca esce dalla sorgente (il quadrato nero) nella direzione della freccia e va dritta. Uno specchio la devia di 90°; uno specchio semiriflettente (due linee) forma un raggio dritto e uno deviato. I raggi che si incrociano non cambiano.',
      'Un prisma (triangolo) separa solo la luce bianca che entra dalla base spessa: rosso dritto, verde a sinistra, blu a destra, guardando nella direzione della luce. L’altra luce va dritta. Un tocco gira prismi e specchi di ogni tipo di 90° in senso orario.',
      'Un filtro (cerchio grigio) non gira mai e tiene solo il colore disegnato al suo interno. Un cristallo (esagono) si accende solo se la luce che gli arriva, sommata, dà esattamente il suo colore (rosso + verde = giallo, rosso + blu = magenta).'
    ],
    legendH: 'Simboli',
    legend: {
      white: 'Sorgente di luce bianca',
      mirror: 'Specchio',
      splitter: 'Specchio semiriflettente',
      prism: 'Prisma',
      filter: 'Filtro colorato',
      crystal: 'Cristallo',
      r: 'rosso',
      g: 'verde',
      b: 'blu'
    },
    task: 'Cerchia i pezzi da girare e disegna la luce a matita. Segna i raggi che escono da prismi e filtri con la forma del colore.',
    boards: [
      {
        name: 'Due strade per il verde',
        goal: 'Accendi il cristallo giallo (△□) in A3 e quello verde (□) in F2.',
        taps: 'Il prisma due volte, altri cinque pezzi una volta.',
        hint: 'Bianca e verde arrivano allo specchio semiriflettente C2.'
      },
      {
        name: 'Rosso e blu fanno magenta',
        goal: 'Accendi il cristallo magenta (△○) in A3, quello blu (○) in B1 e quello verde (□) in E1.',
        taps: 'Sette pezzi, una volta ciascuno.',
        hint: 'In A3 arrivano rosso e blu, resi colori singoli da pezzi diversi.'
      },
      {
        name: 'Al giallo serve il rosso',
        goal: 'Accendi il cristallo giallo (△□) in A6 e quello blu (○) in F6.',
        taps: 'Il prisma tre volte, altri quattro pezzi una volta.',
        hint: 'Il verde arriva ad A6 già all’inizio. Due specchi restano come sono.'
      },
      {
        name: 'Quattro cristalli, un filtro',
        goal: 'Accendi rosso (△) in A4, blu (○) in B1, verde (□) in D1 e bianco (△□○) in F5.',
        taps: 'Il prisma due volte, altri cinque pezzi una volta.',
        hint: 'La luce bianca arriva al prisma due volte, ma si separa una sola.'
      }
    ],
    answerLine: 'Caselle girate',
    extraTag: 'Approfondimento',
    appNote: 'Sono i livelli 157, 168, 170 e 171 dell’app PRISM, del capitolo 5, «Filtraggio» (filtri colorati).',
    page2H: 'Confrontare filtri e prismi',
    page2Note: 'Campo iniziale = prima di girare qualsiasi pezzo. Campo risolto = il campo dopo aver risolto il fronte.',
    concepts: [
      {
        h: 'Due modi per avere un solo colore',
        body: 'In questo gioco un prisma separa la luce bianca in tre raggi e li manda in direzioni diverse. Un filtro non divide il raggio: tiene un colore e toglie il resto. In un modo o nell’altro, il rosso è lo stesso rosso e il blu è lo stesso blu.',
        q: 'Nel campo 2 risolto, in quale pezzo il rosso che arriva ad A3 è diventato un colore singolo? E il blu?',
        q2: 'Nel campo 2 risolto, in quale pezzo il blu che arriva a B1 è diventato un colore singolo? Il filtro in B2 lo cambia?',
        lines: 6
      },
      {
        h: 'Conta il lato da cui entra?',
        body: 'Un filtro lascia uscire solo il proprio colore, da qualunque lato entri la luce. Un prisma è diverso: in questo gioco anche la luce bianca si separa solo se entra dalla base, altrimenti esce bianca. Un prisma reale può separare anche la luce bianca che entra da altre facce.',
        q: 'Nel campo 1 risolto, due raggi arrivano al filtro in D2 da sinistra. Di che colore è ciascuno prima del filtro, e dopo?',
        q2: 'Nel campo 4 risolto, da che lato arriva ciascuno dei due raggi bianchi al prisma in B4? Quale si separa?',
        lines: 6
      },
      {
        h: 'Prima filtrare, poi mescolare',
        body: 'Se mandi insieme rosso e luce bianca a un cristallo giallo, resta spento, perché con il blu della luce bianca il totale è bianco. Per aggiungere il verde della luce bianca, togli i colori indesiderati prima che la luce arrivi al cristallo.',
        q: 'Nel campo 3 risolto, la luce bianca diventa due raggi in C5. Dopo, per quali pezzi passano il rosso e il verde che arrivano ad A6?',
        q2: 'Se il campo 3 risolto non avesse il filtro in B6, che colore darebbe la somma di tutta la luce che arriva ad A6? Il cristallo si accenderebbe?',
        lines: 6
      },
      {
        h: 'Stesso filtro, compito diverso',
        body: 'Un filtro non gira, ma girando altri pezzi cambia la luce che gli arriva. Così uno stesso filtro può cambiare il colore della luce prima che tu giri qualcosa e lasciarla semplicemente proseguire quando il campo è risolto.',
        q: 'Nel campo 3, che colore arriva al filtro blu in E5 nel campo iniziale? E che colore gli arriva nel campo risolto?',
        q2: 'Se togliessi il filtro in E5 dal campo 3 risolto, la luce che arriva a F6 cambierebbe? Perché?',
        lines: 6
      }
    ],
    qrH: 'Provalo senza l’app',
    qrBody: 'Inquadra con la fotocamera del telefono per aprire nel browser l’enigma di luce del giorno. Cambia ogni giorno, tre campi alla volta, e in alcuni giorni ci sono dei filtri.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'La miscela di luci nei cristalli giallo e magenta si collega a luce e colori nelle scienze della scuola secondaria di primo grado (Indicazioni nazionali). Filtri, prismi e specchi semiriflettenti sono un approfondimento.',
    license: 'CC BY-NC 4.0: condividi e adatta senza scopo commerciale, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Soluzioni e spiegazioni',
    answersKicker: 'Per gli insegnanti',
    beamLegendH: 'La luce nelle soluzioni',
    beamLegend: {
      white: 'bianca (anche sopra un colore)',
      r: 'rosso',
      g: 'verde',
      b: 'blu',
      tap: 'numero di tocchi'
    },
    answers: [
      {
        taps: 'Gira una volta ciascuno gli specchi B1, B3, C1 e C4 e lo specchio semiriflettente C2, e due volte il prisma B2 (vertice in alto → in basso).',
        path: 'Qui sinistra e destra sono come si vedono sulla pagina. La luce bianca sale in C4 e si divide in C2. Del raggio deviato a destra resta solo il verde nel filtro D2, che arriva a F2. Il raggio dritto fa il giro per C1 e B1 e si separa nel prisma B2. Il rosso gira a sinistra in B3 fino ad A3; il blu esce dal campo. Il verde torna a C2 e si divide: un raggio passa D2 senza cambiare fino a F2, l’altro rifà il giro per C1 e B1, passa B2 senza separarsi e segue la stessa strada del rosso fino ad A3.'
      },
      {
        taps: 'Gira una volta ciascuno gli specchi A2, B4 e C2, gli specchi semiriflettenti C3, E3 ed E4 e il prisma B3 (vertice in basso → a sinistra).',
        path: 'La luce bianca si divide in C3. Il raggio dritto gira a sinistra in C2, nel filtro B2 ne resta solo il blu, che scende in A2 fino ad A3. Il raggio deviato a sinistra si separa nel prisma B3. Il rosso va dritto ad A3 e con il blu forma il magenta. Il blu sale attraverso B2, senza cambiare, fino a B1. Il verde gira a destra in B4, incrocia la luce bianca in C4, sale in E4 e attraversa dritto E3 fino a E1.'
      },
      {
        taps: 'Gira una volta ciascuno gli specchi A5 e B3 e gli specchi semiriflettenti C5 ed E6, e tre volte il prisma B5 (vertice in alto → a sinistra). Lascia come sono gli specchi C6 ed E3.',
        path: 'La luce bianca si divide in C5. Il raggio dritto gira a sinistra in C6, nel filtro B6 ne resta solo il verde, che arriva ad A6. Il raggio deviato a sinistra si separa nel prisma B5. Il rosso scende in A5 fino ad A6 e con il verde forma il giallo. Il blu sale, fa il giro per B3 ed E3, passa il filtro E5 senza cambiare e gira a destra in E6 fino a F6. Il verde del prisma passa B6 ed esce dal campo.'
      },
      {
        taps: 'Gira una volta ciascuno gli specchi C3 e D6 e gli specchi semiriflettenti B6, C4 e D5, e due volte il prisma B4 (vertice a destra → a sinistra). Lascia com’è lo specchio C5.',
        path: 'La luce bianca scende in C3 e si divide in C4. Il raggio deviato a sinistra si separa nel prisma B4: il rosso arriva ad A4, il blu passa B2 senza cambiare fino a B1 e il verde va per B6, D6 e D5 fino a D1. Il raggio dritto va per C5 fino a D5 e si divide. Il raggio bianco dritto arriva a F5. Quello deviato in basso va per D6 e B6 e passa B4 senza separarsi; nel filtro B2 ne resta solo il blu, che arriva a B1.'
      }
    ],
    conceptAnswersH: 'Soluzioni del retro (i raggi non citati sopra non arrivano a nessun cristallo)',
    conceptAnswers: [
      '1. Il rosso è diventato un colore singolo nel prisma in B3, il blu nel filtro in B2. Il blu che arriva a B1 è uscito dal prisma in B3. È già del colore del filtro, quindi B2 non lo cambia.',
      '2. A D2 arrivano la luce bianca (che sale da C4 ed è deviata in C2) e il verde (dal prisma in B2, dritto attraverso C2); dopo il filtro sono entrambi verdi. La luce bianca arriva a B4 da destra (C4) e dal basso (B5). Solo quella da destra entra dalla base e si separa.',
      '3. Il rosso passa per il prisma in B5 e lo specchio in A5; il verde per lo specchio in C6 e il filtro in B6. Senza il filtro in B6, ad A6 arriverebbe luce bianca. Aggiungendo il rosso resta bianco, che ha il blu che il giallo non ha, quindi il cristallo resta spento.',
      '4. Nel campo iniziale al filtro in E5 arriva luce bianca, e il blu che resta passa per F5 ed esce dal campo. Nel campo risolto il filtro riceve il blu del prisma. Quella luce è già blu, quindi senza il filtro a F6 arriva lo stesso blu, e il cristallo resta acceso.'
    ]
  },
  tr: {
    pageTitle: 'Renk Filtresi Orta Seviye: filtreden gelen renkleri prizmadan gelen renklerle birlikte kullanmak için yazdırılabilir çalışma kâğıdı',
    navLabel: 'Yazdırılabilir çalışma kâğıdı: Renk Filtresi Orta Seviye',
    desc: 'Ücretsiz yazdırılabilir çalışma kâğıdı: A Driven’ın ışık bulmacası PRISM’in 5. bölümünden dört tahta. Her tahta yedi çevirme ister ve prizmanın ayırdığı bir rengi filtrenin bıraktığı bir renkle aynı kristalde buluşturur. Siyah beyaz yazdırmaya uygun, cevap anahtarlı.',
    level: 'Ortaokul (ek bilgi)',
    meta: 'Ortaokul · 2 sayfa A4 + 1 sayfa cevap anahtarı · Gerekenler: bir kurşun kalem',
    intro: [
      'Renk Filtresi Temelleri’nden sonraki adım: öğrenci için bir A4 kâğıt (ön ve arka) ile öğretmen için tek sayfalık bir cevap anahtarı. Dört tahtanın her biri yedi çevirme ister. Beyaz ışıktan tek bir renk elde etmenin iki yolu vardır: ışığı prizmayla ayırıp bir rengi seçmek ya da filtreyle yalnızca bir rengi bırakmak. Bu tahtalar ikisini de gerektirir; bütün filtreler kaldırılırsa parçalar nasıl çevrilirse çevrilsin tahtalar çözülmez. Arka yüzde öğrenciler her tek rengin nerede oluştuğunu, prizma ile filtrenin ışığa nasıl farklı davrandığını ve karışık renkli bir kristalin ne zaman filtreye ihtiyaç duyduğunu bulur.',
      'Renkler şekillerle de gösterildiği için siyah beyaz yazdırsan da çözebilirsin: kırmızı △, yeşil □, mavi ○. Sarı kristalde △□, magenta kristalde △○, beyaz kristalde üç şeklin hepsi vardır.',
      'Gerçek bir renk filtresinden geçen ışık daha sönüktür: öteki renkler çıkarılır, filtrenin kendi renginin de bir kısmı soğurulur. Bu tahtalar parlaklığa bakmaz, yalnızca hangi renklerin kaldığını sorar. Renklerin sarı ve magenta kristallerde toplanması ışık karışımıdır ve MEB Fen Bilimleri Dersi Öğretim Programı’ndaki ışık ve renk konularıyla ilişkilidir. Renk filtreleri, prizmalar ve yarı geçirgen aynalar ek bilgidir.',
      'CC BY-NC 4.0 lisansıyla yayımlanmıştır: kaynağı (PRISM, A Driven) belirtmek koşuluyla ticari olmayan amaçlarla özgürce yazdırabilir, kopyalayabilir, paylaşabilir ve uyarlayabilirsin.'
    ],
    pdf: 'Çalışma kâğıdı PDF (2 sayfa A4)',
    answersPdf: 'Cevap anahtarı PDF (1 sayfa A4)',
    print: 'Bu sayfayı yazdır',
    answersLink: 'Cevaplar ve açıklamalar →',
    worksheetLink: '← Çalışma kâğıdına dön',
    guideLink: 'Her ilke daha ayrıntılı: öğretmen rehberi',
    learnLink: 'Kavram: renk filtreleri',
    kicker: 'PRISM çalışma kâğıdı · Renk Filtresi Orta Seviye',
    title: 'Renk Filtresi Orta Seviye',
    subtitle: 'Filtreden gelen renkler, prizmadan gelen renkler',
    fields: [
      'Ad',
      'Sınıf',
      'Tarih'
    ],
    rulesH: 'Nasıl oynanır',
    rules: [
      'Beyaz ışık, kaynaktan (siyah kutu) okun yönünde çıkar ve düz gider. Ayna onu 90° döndürür; yarı geçirgen ayna (iki çizgi) düz giden ve dönen iki ışın yapar. Kesişen ışınlar değişmez.',
      'Prizma (üçgen) yalnızca kalın tabanından giren beyaz ışığı ayırır: ışığın gittiği yöne bakana göre kırmızı düz, yeşil sola, mavi sağa. Başka ışık düz geçer. Her dokunuş aynayı, yarı geçirgen aynayı ya da prizmayı saat yönünde 90° döndürür.',
      'Filtre (gri daire) hiç dönmez ve yalnızca içinde çizili rengi bırakır. Kristal (altıgen) yalnızca gelen ışığın toplamı tam kendi rengiyse yanar (kırmızı + yeşil = sarı, kırmızı + mavi = magenta).'
    ],
    legendH: 'Simgeler',
    legend: {
      white: 'Beyaz ışık kaynağı',
      mirror: 'Ayna',
      splitter: 'Yarı geçirgen ayna',
      prism: 'Prizma',
      filter: 'Renk filtresi',
      crystal: 'Kristal',
      r: 'kırmızı',
      g: 'yeşil',
      b: 'mavi'
    },
    task: 'Çevrilecek parçaları daire içine al ve ışığı kurşun kalemle çiz. Prizmadan ya da filtreden çıkan her ışının yanına renginin şeklini yaz.',
    boards: [
      {
        name: 'Yeşile giden iki yol',
        goal: 'A3’teki sarı kristali (△□) ve F2’deki yeşil kristali (□) yak.',
        taps: 'Prizma iki kez, öteki beş parça birer kez.',
        hint: 'C2 yarı geçirgen aynasına hem beyaz ışık hem yeşil ulaşır.'
      },
      {
        name: 'Kırmızı ve mavi: magenta',
        goal: 'A3’teki magenta (△○), B1’deki mavi (○) ve E1’deki yeşil (□) kristali yak.',
        taps: 'Yedi parça, birer kez.',
        hint: 'A3’e gelen kırmızı ve mavi, farklı parçalarda tek renk oldu.'
      },
      {
        name: 'Sarıya kırmızı gerek',
        goal: 'A6’daki sarı kristali (△□) ve F6’daki mavi kristali (○) yak.',
        taps: 'Prizma üç kez, öteki dört parça birer kez.',
        hint: 'Yeşil, A6’ya baştan beri ulaşır. İki ayna olduğu gibi kalır.'
      },
      {
        name: 'Dört kristal, tek filtre',
        goal: 'A4’teki kırmızı (△), B1’deki mavi (○), D1’deki yeşil (□) ve F5’teki beyaz (△□○) kristali yak.',
        taps: 'Prizma iki kez, öteki beş parça birer kez.',
        hint: 'Beyaz ışık prizmaya iki kez ulaşır ama yalnızca bir kez ayrılır.'
      }
    ],
    answerLine: 'Çevrilen kareler',
    extraTag: 'Ek bilgi',
    appNote: 'PRISM uygulamasının 5. bölümü “Süzme” (renk filtreleri) içindeki 157, 168, 170 ve 171. seviyeleridir.',
    page2H: 'Filtreleri ve prizmaları karşılaştırmak',
    page2Note: 'Başlangıç tahtası = hiçbir şey çevrilmeden önce. Çözülmüş tahta = ön yüzü bitirdikten sonra.',
    concepts: [
      {
        h: 'Tek renge giden iki yol',
        body: 'Bu oyunda prizma beyaz ışığı üç ışına ayırır ve onları farklı yönlere gönderir. Filtre ışını bölmez: bir rengi bırakır, gerisini çıkarır. Hangi yoldan elde edilirse edilsin kırmızı aynı kırmızı, mavi aynı mavidir.',
        q: 'Çözülmüş 2. tahtada A3’e ulaşan kırmızı hangi parçada tek renk oldu? Peki mavi?',
        q2: 'Çözülmüş 2. tahtada B1’e ulaşan mavi hangi parçada tek renk oldu? B2’deki filtre onu değiştirir mi?',
        lines: 6
      },
      {
        h: 'Hangi yandan girdiği önemli mi?',
        body: 'Işık hangi yandan girerse girsin filtre yalnızca kendi rengini çıkarır. Prizma farklıdır: bu oyunda beyaz ışık bile yalnızca tabandan girerse ayrılır, yoksa beyaz olarak çıkar. Gerçek bir prizma başka yüzlerden giren beyaz ışığı da ayırabilir.',
        q: 'Çözülmüş 1. tahtada D2’deki filtreye soldan iki ışın ulaşır. Her biri filtreden önce ve sonra ne renktir?',
        q2: 'Çözülmüş 4. tahtada iki beyaz ışının her biri B4’teki prizmaya hangi yandan ulaşır? Hangisi ayrılır?',
        lines: 6
      },
      {
        h: 'Önce süz, sonra karıştır',
        body: 'Sarı bir kristale kırmızı ile beyaz ışığı birlikte gönderirsen sönük kalır, çünkü beyaz ışıktaki mavi toplamı beyaz yapar. Beyaz ışıktan yeşil eklemek için istenmeyen renkleri ışık kristale ulaşmadan önce çıkarmak gerekir.',
        q: 'Çözülmüş 3. tahtada beyaz ışık C5’te iki ışına bölünür. Bundan sonra A6’ya ulaşan kırmızı ve yeşil hangi parçalardan geçer?',
        q2: 'Çözülmüş 3. tahtada B6’da filtre olmasaydı A6’ya ulaşan bütün ışığın toplamı hangi renk olurdu? Kristal yanar mıydı?',
        lines: 6
      },
      {
        h: 'Aynı filtre, farklı iş',
        body: 'Filtre dönmez ama öteki parçaları çevirmek ona ulaşan ışığı değiştirir. Bu yüzden aynı filtre, hiçbir şey çevrilmeden önce ışığın rengini değiştirip tahta çözüldüğünde ışığı olduğu gibi geçirebilir.',
        q: '3. tahtada E5’teki mavi filtreye başlangıç tahtasında hangi renk ulaşır? Çözülmüş tahtada hangi renk ulaşır?',
        q2: 'Çözülmüş 3. tahtadan E5’teki filtreyi çıkarsaydın F6’ya ulaşan ışık değişir miydi? Neden?',
        lines: 6
      }
    ],
    qrH: 'Uygulama olmadan dene',
    qrBody: 'Telefon kameranla tarayarak günün ışık bulmacasını tarayıcıda aç. Her gün üç yeni tahta çıkar ve bazı günler filtre de olur.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Sarı ve magenta kristallerdeki ışık karışımı, ortaokul fen bilimlerindeki ışık ve renk konularıyla ilişkilidir (MEB Fen Bilimleri Dersi Öğretim Programı). Filtreler, prizmalar ve yarı geçirgen aynalar ek bilgidir.',
    license: 'CC BY-NC 4.0: PRISM’i (A Driven) belirtmek koşuluyla ticari olmayan amaçlarla paylaşabilir ve uyarlayabilirsin.',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Cevaplar ve açıklamalar',
    answersKicker: 'Öğretmenler için',
    beamLegendH: 'Cevap çizimlerindeki ışık',
    beamLegend: {
      white: 'beyaz (renk üstünde de)',
      r: 'kırmızı',
      g: 'yeşil',
      b: 'mavi',
      tap: 'dokunma sayısı'
    },
    answers: [
      {
        taps: 'B1, B3, C1, C4 aynalarını ve C2 yarı geçirgen aynasını birer kez, B2 prizmasını iki kez çevir (uç yukarı → aşağı).',
        path: 'Buradaki sol ve sağ, sayfada görüldüğü gibidir. Beyaz ışık C4’te yukarı döner ve C2’de ikiye ayrılır. Sağa dönen ışından D2 filtresinde yalnızca yeşil kalır ve F2’ye ulaşır. Düz giden ışın C1 ve B1’i dolaşıp B2 prizmasında ayrılır. Kırmızı B3’te sola dönüp A3’e ulaşır; mavi tahtadan çıkar. Yeşil C2’ye döner ve ikiye ayrılır: biri D2’den değişmeden geçip F2’ye gider, öteki yine C1 ve B1’i dolaşır, B2’den ayrılmadan geçer ve kırmızıyla aynı yoldan A3’e ulaşır.'
      },
      {
        taps: 'Birer kez çevir: A2, B4, C2 aynalarını, C3, E3, E4 yarı geçirgen aynalarını ve B3 prizmasını (uç aşağı → sol).',
        path: 'Beyaz ışık C3’te ikiye ayrılır. Düz giden ışın C2’de sola döner, B2 filtresinde yalnızca mavi kalır ve A2’de aşağı dönüp A3’e ulaşır. Sola dönen ışın B3 prizmasında ayrılır. Kırmızı düz A3’e gider ve maviyle magenta olur. Mavi yukarı, B2’den değişmeden geçip B1’e ulaşır. Yeşil B4’te sağa döner, C4’te beyaz ışıkla kesişir, E4’te yukarı döner ve E3’ten düz geçip E1’e ulaşır.'
      },
      {
        taps: 'A5, B3 aynalarını ve C5, E6 yarı geçirgen aynalarını birer kez, B5 prizmasını üç kez çevir (uç yukarı → sol). C6 ve E3 aynalarını olduğu gibi bırak.',
        path: 'Beyaz ışık C5’te ikiye ayrılır. Düz giden ışın C6’da sola döner, B6 filtresinde yalnızca yeşil kalır ve A6’ya ulaşır. Sola dönen ışın B5 prizmasında ayrılır. Kırmızı A5’te aşağı dönüp A6’ya ulaşır ve yeşille sarı olur. Mavi yukarı gider, B3 ve E3’ü dolaşır, E5 filtresinden değişmeden geçer ve E6’da sağa dönüp F6’ya ulaşır. Prizmadan çıkan yeşil B6’dan geçip tahtadan çıkar.'
      },
      {
        taps: 'C3, D6 aynalarını ve B6, C4, D5 yarı geçirgen aynalarını birer kez, B4 prizmasını iki kez çevir (uç sağ → sol). C5 aynasını olduğu gibi bırak.',
        path: 'Beyaz ışık C3’te aşağı döner ve C4’te ikiye ayrılır. Sola dönen ışın B4 prizmasında ayrılır: kırmızı A4’e ulaşır, mavi B2’den değişmeden geçip B1’e, yeşil B6, D6 ve D5 üzerinden D1’e gider. Düz giden ışın C5 üzerinden D5’e gelip ikiye ayrılır. Düz giden beyaz ışın F5’e ulaşır. Aşağı dönen ışın D6 ve B6 üzerinden gider, B4’ten ayrılmadan geçer, B2 filtresinde yalnızca mavi kalır ve B1’e ulaşır.'
      }
    ],
    conceptAnswersH: 'Arka yüzün cevapları (yukarıda anılmayan ışınlar hiçbir kristale ulaşmaz)',
    conceptAnswers: [
      '1. Kırmızı B3’teki prizmada, mavi B2’deki filtrede tek renk oldu. B1’e ulaşan mavi, B3’teki prizmadan çıktı. Zaten filtrenin renginde olduğu için B2 onu değiştirmez.',
      '2. D2’ye beyaz ışık (C4’ten yukarı gelip C2’de dönen) ve yeşil (B2 prizmasından çıkıp C2’den düz geçen) ulaşır; filtreden sonra ikisi de yeşildir. B4’e beyaz ışık sağdan (C4) ve aşağıdan (B5) ulaşır. Yalnızca sağdan gelen, tabandan girer ve ayrılır.',
      '3. Kırmızı B5 prizmasından ve A5 aynasından, yeşil C6 aynasından ve B6 filtresinden geçer. B6’da filtre olmasaydı A6’ya beyaz ışık ulaşırdı. Ona kırmızı eklenince yine beyaz olur; beyazda sarıda olmayan mavi bulunduğu için kristal sönük kalır.',
      '4. Başlangıç tahtasında E5 filtresine beyaz ışık ulaşır; kalan mavi F5’ten geçip tahtadan çıkar. Çözülmüş tahtada filtreye prizmadan gelen mavi ulaşır. Bu ışık zaten mavi olduğu için filtre olmasa da F6’ya aynı mavi ulaşır ve kristal yanmaya devam eder.'
    ]
  },
  'zh-Hant': {
    pageTitle: '濾色鏡進階：把濾色鏡留下的顏色和稜鏡分出的顏色一起用的學習單（可列印）',
    navLabel: '可列印學習單：濾色鏡進階',
    desc: '讓稜鏡分出的顏色和濾色鏡留下的顏色在同一個水晶上相遇：用鉛筆解第 5 章的 4 個棋盤，每個棋盤轉 7 次，免費可列印。使用 A Driven 的光線謎題遊戲 PRISM 的棋盤。適合黑白列印，附答案。',
    level: '國中（延伸）',
    meta: '國中 · A4 2 頁 + 答案 1 頁 · 準備：鉛筆',
    intro: [
      '這是「濾色鏡基礎」的下一份學習單，包括一張 A4（正反 2 頁）和一頁給老師用的答案，4 個棋盤都要轉 7 次才能解開。從白光中得到單一顏色有兩種辦法：用稜鏡分開，再選一種顏色；或者用濾色鏡只留下一種顏色。正面的棋盤兩種辦法都要用上，如果把濾色鏡全部拿掉，怎麼轉都解不開。反面思考每種顏色是在哪裡變成單一顏色的，稜鏡和濾色鏡對待光的方式有什麼不同，以及混合色的水晶什麼時候需要濾色鏡。',
      '顏色也用圖形表示，所以黑白列印也能做。紅是 △，綠是 □，藍是 ○；黃色水晶畫著 △□，洋紅色水晶畫著 △○，白色水晶三個圖形都有。',
      '通過真實濾色鏡的光會變暗：其他顏色被去掉，濾色鏡自己的顏色也會被吸收一部分。這些棋盤不考慮亮度，只看留下了哪些顏色。黃色和洋紅色水晶上顏色相加的部分，與 108 課綱自然科學領域國中「光與影像」中色光的內容相關；濾色鏡、稜鏡和半透鏡屬於延伸內容。',
      '以 CC BY-NC 4.0 發布。註明出處（PRISM，A Driven）即可在非商業用途下自由列印、影印、分享和改編。'
    ],
    pdf: '學習單 PDF（A4 2 頁）',
    answersPdf: '答案 PDF（A4 1 頁）',
    print: '列印本頁',
    answersLink: '查看答案與講解 →',
    worksheetLink: '← 回到學習單',
    guideLink: '各章原理詳解：教師指南',
    learnLink: '概念講解：濾色鏡',
    kicker: 'PRISM 學習單 · 濾色鏡進階',
    title: '濾色鏡進階',
    subtitle: '濾色鏡留下的顏色，稜鏡分出的顏色',
    fields: [
      '姓名',
      '班級',
      '日期'
    ],
    rulesH: '玩法',
    rules: [
      '白光從光源（黑色方形盒子）沿箭頭方向射出，沿直線前進。鏡子把光轉 90 度；半透鏡（畫有兩條線的零件）把光分成直走和轉彎的兩束。光束交叉時不會改變。',
      '稜鏡（三角形）只分開從粗底面射入的白光：面朝光前進的方向看，紅光直走，綠光向左，藍光向右。其他光直接穿過。鏡子、半透鏡和稜鏡每轉一次，就順時針轉 90 度。',
      '濾色鏡（灰色圓圈）不能轉，只留下所畫的顏色。水晶（六邊形）只有在照到的光全部加起來和所畫顏色完全相同時才會亮（紅＋綠＝黃，紅＋藍＝洋紅）。'
    ],
    legendH: '圖例',
    legend: {
      white: '白光光源',
      mirror: '鏡子',
      splitter: '半透鏡',
      prism: '稜鏡',
      filter: '濾色鏡',
      crystal: '水晶',
      r: '紅',
      g: '綠',
      b: '藍'
    },
    task: '圈出要轉動的零件，再用鉛筆畫出光路。在從稜鏡或濾色鏡出來的光束旁邊，寫上它的顏色的圖形。',
    boards: [
      {
        name: '通往綠光的兩條路',
        goal: '點亮 A3 的黃色水晶（△□）和 F2 的綠色水晶（□）。',
        taps: '稜鏡轉 2 次，另外 5 個零件各轉 1 次。',
        hint: '白光和綠光都會照到 C2 的半透鏡。'
      },
      {
        name: '紅藍相遇成洋紅',
        goal: '點亮 A3 的洋紅色水晶（△○）、B1 的藍色水晶（○）和 E1 的綠色水晶（□）。',
        taps: '7 個零件各轉 1 次。',
        hint: '照到 A3 的紅光和藍光，是在不同的零件變成單一顏色的。'
      },
      {
        name: '黃色還缺紅光',
        goal: '點亮 A6 的黃色水晶（△□）和 F6 的藍色水晶（○）。',
        taps: '稜鏡轉 3 次，另外 4 個零件各轉 1 次。',
        hint: '綠光從一開始就照到 A6。有兩面鏡子不用動。'
      },
      {
        name: '四個水晶，一個濾色鏡',
        goal: '點亮 A4 的紅色（△）、B1 的藍色（○）、D1 的綠色（□）和 F5 的白色（△□○）水晶。',
        taps: '稜鏡轉 2 次，另外 5 個零件各轉 1 次。',
        hint: '白光兩次照到稜鏡，但只分開一次。'
      }
    ],
    answerLine: '轉動的格子',
    extraTag: '延伸',
    appNote: 'PRISM App 中的第 157、168、170、171 關，屬於第 5 章「濾光」（濾色鏡）。',
    page2H: '比較濾色鏡和稜鏡',
    page2Note: '原來的棋盤是什麼都還沒轉的棋盤，解開的棋盤是做完正面後的棋盤。',
    concepts: [
      {
        h: '得到單一顏色的兩種辦法',
        body: '在這個遊戲裡，稜鏡把白光分成三束，送往不同的方向。濾色鏡不把光束分開，只留下一種顏色，去掉其餘的顏色。不管用哪種辦法得到，紅光都是同樣的紅光，藍光都是同樣的藍光。',
        q: '解開的第 2 題中，照到 A3 的紅光和藍光，各是在哪個零件變成單一顏色的？',
        q2: '解開的第 2 題中，照到 B1 的藍光是在哪個零件變成單一顏色的？B2 的濾色鏡會改變這束藍光嗎？',
        lines: 6
      },
      {
        h: '從哪一面射入重要嗎？',
        body: '不管光從哪一面射入，濾色鏡都只放出自己的顏色。稜鏡不一樣：在這個遊戲裡，白光也要從底面射入才會分開，從其他面射入時，出來的仍是白光。真實的稜鏡也能分開從其他面射入的白光。',
        q: '解開的第 1 題中，有兩束光從左邊照到 D2 的濾色鏡。它們各是什麼顏色？通過之後各是什麼顏色？',
        q2: '解開的第 4 題中，照到 B4 稜鏡的兩束白光各從哪一邊來？哪一束會分開？',
        lines: 6
      },
      {
        h: '先過濾，再混合',
        body: '把紅光和白光一起送到黃色水晶，水晶不會亮，因為白光裡的藍光也加了進來，合起來成了白色。想用白光補上綠光，就要在光照到水晶之前去掉不需要的顏色。',
        q: '解開的第 3 題中，白光在 C5 分成兩束。在那之後，照到 A6 的紅光和綠光各經過哪些零件？',
        q2: '如果解開的第 3 題中沒有 B6 的濾色鏡，照到 A6 的光全部加起來是什麼顏色？水晶會亮嗎？',
        lines: 6
      },
      {
        h: '同一個濾色鏡，不同的作用',
        body: '濾色鏡不能轉，但轉動其他零件，照到濾色鏡的光就會改變。所以同一個濾色鏡，在什麼都沒轉時可能會改變光的顏色，解開之後卻只是讓射入的光原樣通過。',
        q: '第 3 題中，在原來的棋盤上，照到 E5 藍色濾色鏡的光是什麼顏色？在解開的棋盤上呢？',
        q2: '如果把解開的第 3 題中 E5 的濾色鏡拿掉，照到 F6 的光會改變嗎？為什麼？',
        lines: 6
      }
    ],
    qrH: '不用 App 也能玩',
    qrBody: '用手機相機掃一下，就能在瀏覽器裡打開每天更新三個棋盤的「每日光線謎題」。有些日子會出現濾色鏡。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '黃色和洋紅色水晶上的色光混合，與 108 課綱自然科學領域國中「光與影像」中色光的內容相關。濾色鏡、稜鏡和半透鏡屬於延伸內容。',
    license: 'CC BY-NC 4.0：註明出處（PRISM，A Driven）即可在非商業用途下自由分享和改編。',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: '答案與講解',
    answersKicker: '教師用',
    beamLegendH: '答案圖中的光',
    beamLegend: {
      white: '白光（也包括與色光重疊處）',
      r: '紅',
      g: '綠',
      b: '藍',
      tap: '轉動次數'
    },
    answers: [
      {
        taps: '把 B1、B3、C1、C4 的鏡子和 C2 的半透鏡各轉 1 次，B2 的稜鏡轉 2 次（尖頂朝上 → 朝下）。',
        path: '這裡的左右是在紙面上看到的左右。白光在 C4 向上轉，在 C2 分成兩束。向右轉的一束在 D2 的濾色鏡只剩綠光，照到 F2。直走的一束繞過 C1、B1，在 B2 的稜鏡分開。紅光在 B3 向左轉，照到 A3；藍光射出棋盤。綠光回到 C2，分成兩束：一束原樣通過 D2，照到 F2；另一束再次繞過 C1、B1，不分開地穿過 B2，沿和紅光相同的路照到 A3。'
      },
      {
        taps: '把 A2、B4、C2 的鏡子，C3、E3、E4 的半透鏡，B3 的稜鏡（尖頂朝下 → 朝左）各轉 1 次。',
        path: '白光在 C3 分成兩束。直走的一束在 C2 向左轉，在 B2 的濾色鏡只剩藍光，在 A2 向下轉，照到 A3。向左轉的一束在 B3 的稜鏡分開。紅光直走照到 A3，和藍光合成洋紅色。藍光向上，原樣通過 B2，照到 B1。綠光在 B4 向右轉，在 C4 和白光交叉，在 E4 向上轉，直著穿過 E3，照到 E1。'
      },
      {
        taps: '把 A5、B3 的鏡子和 C5、E6 的半透鏡各轉 1 次，B5 的稜鏡轉 3 次（尖頂朝上 → 朝左）。C6、E3 的鏡子不動。',
        path: '白光在 C5 分成兩束。直走的一束在 C6 向左轉，在 B6 的濾色鏡只剩綠光，照到 A6。向左轉的一束在 B5 的稜鏡分開。紅光在 A5 向下轉，照到 A6，和綠光合成黃色。藍光向上，繞過 B3、E3，原樣通過 E5 的濾色鏡，在 E6 向右轉，照到 F6。稜鏡射出的綠光通過 B6，射出棋盤。'
      },
      {
        taps: '把 C3、D6 的鏡子和 B6、C4、D5 的半透鏡各轉 1 次，B4 的稜鏡轉 2 次（尖頂朝右 → 朝左）。C5 的鏡子不動。',
        path: '白光在 C3 向下轉，在 C4 分成兩束。向左轉的一束在 B4 的稜鏡分開：紅光照到 A4，藍光原樣通過 B2 照到 B1，綠光經過 B6、D6、D5 照到 D1。直走的一束經過 C5，在 D5 分成兩束。直走的白光照到 F5。向下轉的白光經過 D6、B6，不分開地穿過 B4，在 B2 的濾色鏡只剩藍光，照到 B1。'
      }
    ],
    conceptAnswersH: '反面答案（講解中沒有提到的光束不會照到水晶）',
    conceptAnswers: [
      '1. 紅光是在 B3 的稜鏡、藍光是在 B2 的濾色鏡變成單一顏色的。照到 B1 的藍光來自 B3 的稜鏡，它本來就和濾色鏡同色，所以通過 B2 也不會改變。',
      '2. 照到 D2 的是白光（從 C4 向上、在 C2 轉彎的光）和綠光（從 B2 的稜鏡射出、直著穿過 C2 的光），通過之後都是綠光。照到 B4 的白光來自右邊（C4）和下邊（B5）。只有從右邊來的光從底面射入，會分開。',
      '3. 紅光經過 B5 的稜鏡和 A5 的鏡子，綠光經過 C6 的鏡子和 B6 的濾色鏡。沒有 B6 的濾色鏡，白光會直接照到 A6。加上紅光仍然是白色，裡面有黃色所沒有的藍光，所以水晶不亮。',
      '4. 在原來的棋盤上，照到 E5 濾色鏡的是白光，留下的藍光經過 F5 射出棋盤。在解開的棋盤上，照到濾色鏡的是稜鏡射出的藍光。它本來就是藍光，所以拿掉濾色鏡，照到 F6 的仍是同樣的藍光，水晶仍然亮著。'
    ]
  },
  th: {
    pageTitle: 'ฟิลเตอร์สีขั้นกลาง: ใบงานพิมพ์ใช้สีจากฟิลเตอร์ร่วมกับสีจากปริซึม',
    navLabel: 'ใบงานพิมพ์: ฟิลเตอร์สีขั้นกลาง',
    desc: 'ใบงานพิมพ์ฟรีจากกระดาน 4 แบบของบทที่ 5 ใน PRISM เกมปริศนาแสงจาก A Driven แต่ละกระดานต้องหมุนเจ็ดครั้ง เพื่อให้สีที่ปริซึมแยกออกกับสีที่ฟิลเตอร์เก็บไว้มาพบกันที่คริสตัลก้อนเดียว เหมาะกับการพิมพ์ขาวดำ มีเฉลย',
    level: 'มัธยมศึกษาตอนต้น (ต่อยอด)',
    meta: 'มัธยมศึกษาตอนต้น · A4 2 หน้า + เฉลย 1 หน้า · เตรียม: ดินสอ',
    intro: [
      'ขั้นต่อจากใบงานพื้นฐานฟิลเตอร์สี ประกอบด้วยกระดาษ A4 หนึ่งแผ่น (หน้า-หลัง 2 หน้า) สำหรับนักเรียน และเฉลยสำหรับครู 1 หน้า กระดานทั้ง 4 แบบต้องหมุนแบบละเจ็ดครั้ง การทำให้ได้แสงสีเดียวจากแสงขาวมีสองวิธี คือใช้ปริซึมแยกแล้วเลือกมาหนึ่งสี หรือใช้ฟิลเตอร์เก็บไว้เพียงสีเดียว กระดานเหล่านี้ต้องใช้ทั้งสองวิธี ถ้าเอาฟิลเตอร์ออกทั้งหมด ไม่ว่าจะหมุนชิ้นส่วนอย่างไรก็แก้ไม่ได้ ด้านหลังให้นักเรียนหาว่าแสงสีเดียวแต่ละสีเกิดขึ้นที่ใด ปริซึมกับฟิลเตอร์จัดการแสงต่างกันอย่างไร และคริสตัลสีผสมต้องใช้ฟิลเตอร์เมื่อใด',
      'พิมพ์ขาวดำก็ทำได้ เพราะสีวาดเป็นรูปร่างด้วย แดงเป็น △ เขียวเป็น □ และน้ำเงินเป็น ○ คริสตัลสีเหลืองมี △□ คริสตัลสีแมเจนตามี △○ และคริสตัลสีขาวมีครบทั้งสามรูป',
      'แสงที่ผ่านฟิลเตอร์สีจริงจะอ่อนลง เพราะสีอื่นถูกตัดออก และสีของฟิลเตอร์เองก็ถูกดูดกลืนไปบางส่วนด้วย กระดานเหล่านี้ไม่คำนึงถึงความสว่าง ดูเพียงว่าเหลือสีใดบ้าง การที่สีรวมกันที่คริสตัลสีเหลืองและสีแมเจนตาคือการผสมแสงสี ซึ่งเกี่ยวข้องกับเรื่องแสงในหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ส่วนฟิลเตอร์สี ปริซึม และกระจกกึ่งสะท้อนเป็นหัวข้อต่อยอด',
      'เผยแพร่ภายใต้สัญญาอนุญาต CC BY-NC 4.0 พิมพ์ ถ่ายสำเนา แบ่งปัน และดัดแปลงได้อย่างอิสระเพื่อการไม่แสวงหากำไร โดยระบุที่มา (PRISM, A Driven)'
    ],
    pdf: 'ใบงาน PDF (A4 2 หน้า)',
    answersPdf: 'เฉลย PDF (A4 1 หน้า)',
    print: 'พิมพ์หน้านี้',
    answersLink: 'ดูเฉลยและคำอธิบาย →',
    worksheetLink: '← กลับไปที่ใบงาน',
    guideLink: 'หลักการของแต่ละบทโดยละเอียด: คู่มือครู',
    learnLink: 'อธิบายแนวคิด: ฟิลเตอร์สี',
    kicker: 'ใบงาน PRISM · ฟิลเตอร์สีขั้นกลาง',
    title: 'ฟิลเตอร์สีขั้นกลาง',
    subtitle: 'สีจากฟิลเตอร์ สีจากปริซึม',
    fields: [
      'ชื่อ',
      'ชั้น',
      'วันที่'
    ],
    rulesH: 'วิธีเล่น',
    rules: [
      'แสงขาวออกจากแหล่งกำเนิดแสง (กล่องสีดำ) ตามทิศของลูกศรและไปเป็นเส้นตรง กระจกหักแสง 90 องศา กระจกกึ่งสะท้อน (มีเส้นสองเส้น) แบ่งแสงเป็นสายที่ไปตรงกับสายที่หักเลี้ยว ลำแสงที่ตัดกันไม่เปลี่ยนแปลง',
      'ปริซึม (สามเหลี่ยม) แยกเฉพาะแสงขาวที่เข้าทางฐานด้านหนา เมื่อหันไปทางที่แสงเดินทาง แดงไปตรง เขียวไปทางซ้าย น้ำเงินไปทางขวา แสงอื่นผ่านไปตรง ๆ การแตะแต่ละครั้งหมุนกระจก กระจกกึ่งสะท้อน หรือปริซึมตามเข็มนาฬิกา 90 องศา',
      'ฟิลเตอร์ (วงกลมสีเทา) ไม่หมุน และเก็บไว้เฉพาะสีที่วาดอยู่ข้างใน คริสตัล (หกเหลี่ยม) จะสว่างก็ต่อเมื่อแสงที่มาถึงรวมกันได้สีของมันพอดี (แดง + เขียว = เหลือง, แดง + น้ำเงิน = แมเจนตา)'
    ],
    legendH: 'สัญลักษณ์',
    legend: {
      white: 'แหล่งกำเนิดแสงขาว',
      mirror: 'กระจก',
      splitter: 'กระจกกึ่งสะท้อน',
      prism: 'ปริซึม',
      filter: 'ฟิลเตอร์สี',
      crystal: 'คริสตัล',
      r: 'แดง',
      g: 'เขียว',
      b: 'น้ำเงิน'
    },
    task: 'วงกลมชิ้นส่วนที่ต้องหมุน แล้วใช้ดินสอวาดเส้นทางแสง ข้างลำแสงที่ออกจากปริซึมหรือฟิลเตอร์ให้เขียนรูปร่างของสีนั้น',
    boards: [
      {
        name: 'สองทางสู่สีเขียว',
        goal: 'ทำให้คริสตัลสีเหลือง (△□) ที่ A3 และคริสตัลสีเขียว (□) ที่ F2 สว่าง',
        taps: 'ปริซึม 2 ครั้ง อีกห้าชิ้น ชิ้นละ 1 ครั้ง',
        hint: 'ทั้งแสงขาวและแสงเขียวมาถึงกระจกกึ่งสะท้อน C2'
      },
      {
        name: 'แดงกับน้ำเงินเป็นแมเจนตา',
        goal: 'ทำให้คริสตัลสีแมเจนตา (△○) ที่ A3 สีน้ำเงิน (○) ที่ B1 และสีเขียว (□) ที่ E1 สว่าง',
        taps: 'ชิ้นส่วน 7 ชิ้น ชิ้นละ 1 ครั้ง',
        hint: 'แดงกับน้ำเงินที่ A3 กลายเป็นสีเดียวที่ชิ้นส่วนคนละชิ้น'
      },
      {
        name: 'สีเหลืองยังขาดสีแดง',
        goal: 'ทำให้คริสตัลสีเหลือง (△□) ที่ A6 และคริสตัลสีน้ำเงิน (○) ที่ F6 สว่าง',
        taps: 'ปริซึม 3 ครั้ง อีกสี่ชิ้น ชิ้นละ 1 ครั้ง',
        hint: 'แสงเขียวไปถึง A6 ตั้งแต่แรก กระจกสองบานปล่อยไว้ตามเดิม'
      },
      {
        name: 'คริสตัลสี่ก้อน ฟิลเตอร์อันเดียว',
        goal: 'ทำให้คริสตัลสีแดง (△) ที่ A4 น้ำเงิน (○) ที่ B1 เขียว (□) ที่ D1 และขาว (△□○) ที่ F5 สว่าง',
        taps: 'ปริซึม 2 ครั้ง อีกห้าชิ้น ชิ้นละ 1 ครั้ง',
        hint: 'แสงขาวมาถึงปริซึมสองครั้ง แต่แยกเพียงครั้งเดียว'
      }
    ],
    answerLine: 'ช่องที่หมุน',
    extraTag: 'ต่อยอด',
    appNote: 'ด่านที่ 157, 168, 170 และ 171 ของแอป PRISM เป็นกระดานในบทที่ 5 “การกรองสี” (ฟิลเตอร์สี)',
    page2H: 'เปรียบเทียบฟิลเตอร์กับปริซึม',
    page2Note: 'กระดานเริ่มต้นคือกระดานก่อนหมุนอะไรเลย กระดานที่แก้แล้วคือกระดานหลังทำด้านหน้าเสร็จ',
    concepts: [
      {
        h: 'สองวิธีที่ทำให้ได้สีเดียว',
        body: 'ในเกมนี้ ปริซึมแยกแสงขาวเป็นสามสายและส่งไปคนละทาง ส่วนฟิลเตอร์ไม่แบ่งลำแสง แต่เก็บไว้สีเดียวและตัดสีที่เหลือออก ไม่ว่าได้มาด้วยวิธีใด สีแดงก็เป็นสีแดงเดียวกัน และสีน้ำเงินก็เป็นสีน้ำเงินเดียวกัน',
        q: 'ในกระดาน 2 ที่แก้แล้ว แสงแดงที่ไปถึง A3 กลายเป็นสีเดียวที่ชิ้นส่วนใด แล้วแสงน้ำเงินล่ะ',
        q2: 'ในกระดาน 2 ที่แก้แล้ว แสงน้ำเงินที่ไปถึง B1 กลายเป็นสีเดียวที่ชิ้นส่วนใด ฟิลเตอร์ B2 ทำให้แสงนี้เปลี่ยนไปหรือไม่',
        lines: 6
      },
      {
        h: 'เข้าทางด้านไหนสำคัญไหม',
        body: 'ไม่ว่าแสงจะเข้าทางด้านไหน ฟิลเตอร์ก็ปล่อยออกมาเฉพาะสีของตัวเอง แต่ปริซึมต่างออกไป ในเกมนี้แม้แต่แสงขาวก็แยกเฉพาะเมื่อเข้าทางฐาน ถ้าเข้าทางอื่นจะออกมาเป็นแสงขาวตามเดิม ส่วนปริซึมจริงแยกแสงขาวที่เข้าทางหน้าอื่นได้ด้วย',
        q: 'ในกระดาน 1 ที่แก้แล้ว มีแสงสองสายมาถึงฟิลเตอร์ D2 จากทางซ้าย แต่ละสายเป็นสีอะไรก่อนผ่านฟิลเตอร์ และเป็นสีอะไรหลังผ่าน',
        q2: 'ในกระดาน 4 ที่แก้แล้ว แสงขาวสองสายที่มาถึงปริซึม B4 มาจากด้านไหนบ้าง สายไหนแยกออก',
        lines: 6
      },
      {
        h: 'กรองก่อนแล้วค่อยผสม',
        body: 'ถ้าส่งแสงแดงกับแสงขาวไปยังคริสตัลสีเหลืองพร้อมกัน คริสตัลจะยังดับอยู่ เพราะสีน้ำเงินในแสงขาวทำให้ผลรวมเป็นสีขาว ถ้าอยากเติมสีเขียวจากแสงขาว ต้องตัดสีที่ไม่ต้องการออกก่อนที่แสงจะไปถึงคริสตัล',
        q: 'ในกระดาน 3 ที่แก้แล้ว แสงขาวแบ่งเป็นสองสายที่ C5 หลังจากนั้น แสงแดงและแสงเขียวที่ไปถึง A6 ผ่านชิ้นส่วนใดบ้าง',
        q2: 'ถ้ากระดาน 3 ที่แก้แล้วไม่มีฟิลเตอร์ B6 แสงทั้งหมดที่ไปถึง A6 จะรวมกันเป็นสีอะไร คริสตัลจะสว่างหรือไม่',
        lines: 6
      },
      {
        h: 'ฟิลเตอร์อันเดิม หน้าที่ต่างกัน',
        body: 'ฟิลเตอร์ไม่หมุน แต่เมื่อหมุนชิ้นส่วนอื่น แสงที่มาถึงฟิลเตอร์จะเปลี่ยนไป ฟิลเตอร์อันเดียวกันจึงอาจเปลี่ยนสีของแสงตอนที่ยังไม่ได้หมุนอะไร และปล่อยแสงผ่านไปตามเดิมเมื่อแก้กระดานแล้ว',
        q: 'ในกระดาน 3 แสงที่มาถึงฟิลเตอร์สีน้ำเงิน E5 เป็นสีอะไรในกระดานเริ่มต้น และเป็นสีอะไรในกระดานที่แก้แล้ว',
        q2: 'ถ้าเอาฟิลเตอร์ E5 ออกจากกระดาน 3 ที่แก้แล้ว แสงที่ไปถึง F6 จะเปลี่ยนไปหรือไม่ เพราะเหตุใด',
        lines: 6
      }
    ],
    qrH: 'เล่นได้แม้ไม่มีแอป',
    qrBody: 'สแกนด้วยกล้องโทรศัพท์เพื่อเปิด “ปริศนาแสงประจำวัน” ในเบราว์เซอร์ เปลี่ยนใหม่ทุกวัน วันละสามกระดาน และบางวันมีฟิลเตอร์ด้วย',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'การผสมแสงสีที่คริสตัลสีเหลืองและสีแมเจนตาเกี่ยวข้องกับเรื่องแสงในหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ฟิลเตอร์ ปริซึม และกระจกกึ่งสะท้อนเป็นหัวข้อต่อยอด',
    license: 'CC BY-NC 4.0: แบ่งปันและดัดแปลงได้เพื่อการไม่แสวงหากำไร โดยระบุที่มา (PRISM, A Driven)',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'เฉลยและคำอธิบาย',
    answersKicker: 'สำหรับครู',
    beamLegendH: 'แสงในภาพเฉลย',
    beamLegend: {
      white: 'ขาว (รวมที่ทับแสงสี)',
      r: 'แดง',
      g: 'เขียว',
      b: 'น้ำเงิน',
      tap: 'จำนวนครั้งที่แตะ'
    },
    answers: [
      {
        taps: 'หมุนกระจก B1, B3, C1, C4 และกระจกกึ่งสะท้อน C2 อย่างละ 1 ครั้ง และปริซึม B2 2 ครั้ง (ปลายแหลมชี้ขึ้น → ชี้ลง)',
        path: 'ซ้ายและขวาในที่นี้คือตามที่เห็นบนหน้ากระดาษ แสงขาวหักขึ้นที่ C4 แล้วแบ่งเป็นสองสายที่ C2 สายที่หักไปทางขวาเหลือแต่สีเขียวที่ฟิลเตอร์ D2 แล้วไปถึง F2 สายที่ไปตรงอ้อมผ่าน C1 และ B1 แล้วแยกที่ปริซึม B2 แสงแดงเลี้ยวซ้ายที่ B3 ไปถึง A3 แสงน้ำเงินออกนอกกระดาน แสงเขียวกลับมาที่ C2 แล้วแบ่งเป็นสองสาย สายหนึ่งผ่าน D2 โดยไม่เปลี่ยนสีไปถึง F2 อีกสายอ้อมผ่าน C1 และ B1 อีกครั้ง ผ่าน B2 โดยไม่แยก แล้วไปทางเดียวกับแสงแดงจนถึง A3'
      },
      {
        taps: 'หมุนกระจก A2, B4, C2 กระจกกึ่งสะท้อน C3, E3, E4 และปริซึม B3 (ปลายแหลมชี้ลง → ชี้ซ้าย) อย่างละ 1 ครั้ง',
        path: 'แสงขาวแบ่งเป็นสองสายที่ C3 สายที่ไปตรงเลี้ยวซ้ายที่ C2 เหลือแต่สีน้ำเงินที่ฟิลเตอร์ B2 แล้วหักลงที่ A2 ไปถึง A3 สายที่หักไปทางซ้ายแยกที่ปริซึม B3 แสงแดงไปตรงถึง A3 รวมกับสีน้ำเงินเป็นสีแมเจนตา แสงน้ำเงินขึ้นไปผ่าน B2 โดยไม่เปลี่ยนสีไปถึง B1 แสงเขียวเลี้ยวขวาที่ B4 ตัดกับแสงขาวที่ C4 หักขึ้นที่ E4 แล้วผ่าน E3 ไปตรง ๆ ถึง E1'
      },
      {
        taps: 'หมุนกระจก A5, B3 และกระจกกึ่งสะท้อน C5, E6 อย่างละ 1 ครั้ง และปริซึม B5 3 ครั้ง (ปลายแหลมชี้ขึ้น → ชี้ซ้าย) ปล่อยกระจก C6 และ E3 ไว้ตามเดิม',
        path: 'แสงขาวแบ่งเป็นสองสายที่ C5 สายที่ไปตรงเลี้ยวซ้ายที่ C6 เหลือแต่สีเขียวที่ฟิลเตอร์ B6 แล้วไปถึง A6 สายที่หักไปทางซ้ายแยกที่ปริซึม B5 แสงแดงหักลงที่ A5 ไปถึง A6 รวมกับสีเขียวเป็นสีเหลือง แสงน้ำเงินขึ้นไปอ้อมผ่าน B3 และ E3 ผ่านฟิลเตอร์ E5 โดยไม่เปลี่ยนสี แล้วเลี้ยวขวาที่ E6 ไปถึง F6 แสงเขียวจากปริซึมผ่าน B6 แล้วออกนอกกระดาน'
      },
      {
        taps: 'หมุนกระจก C3, D6 และกระจกกึ่งสะท้อน B6, C4, D5 อย่างละ 1 ครั้ง และปริซึม B4 2 ครั้ง (ปลายแหลมชี้ขวา → ชี้ซ้าย) ปล่อยกระจก C5 ไว้ตามเดิม',
        path: 'แสงขาวหักลงที่ C3 แล้วแบ่งเป็นสองสายที่ C4 สายที่หักไปทางซ้ายแยกที่ปริซึม B4 แสงแดงไปถึง A4 แสงน้ำเงินผ่าน B2 โดยไม่เปลี่ยนสีไปถึง B1 แสงเขียวผ่าน B6, D6 และ D5 ไปถึง D1 สายที่ไปตรงผ่าน C5 ไปถึง D5 แล้วแบ่งเป็นสองสาย แสงขาวที่ไปตรงไปถึง F5 สายที่หักลงผ่าน D6 และ B6 ผ่าน B4 โดยไม่แยก เหลือแต่สีน้ำเงินที่ฟิลเตอร์ B2 แล้วไปถึง B1'
      }
    ],
    conceptAnswersH: 'เฉลยด้านหลัง (ลำแสงที่ไม่ได้กล่าวถึงข้างต้นไปไม่ถึงคริสตัลใด)',
    conceptAnswers: [
      '1. แสงแดงกลายเป็นสีเดียวที่ปริซึม B3 ส่วนแสงน้ำเงินที่ฟิลเตอร์ B2 แสงน้ำเงินที่ไปถึง B1 ออกมาจากปริซึม B3 และเป็นสีเดียวกับฟิลเตอร์อยู่แล้ว B2 จึงไม่ทำให้เปลี่ยน',
      '2. แสงที่มาถึง D2 คือแสงขาว (ขึ้นมาจาก C4 แล้วหักที่ C2) และแสงเขียว (จากปริซึม B2 ผ่าน C2 ไปตรง ๆ) หลังผ่านฟิลเตอร์เป็นสีเขียวทั้งคู่ แสงขาวมาถึง B4 จากทางขวา (C4) และจากด้านล่าง (B5) เฉพาะสายที่มาจากทางขวาเข้าทางฐานและแยกออก',
      '3. แสงแดงผ่านปริซึม B5 และกระจก A5 แสงเขียวผ่านกระจก C6 และฟิลเตอร์ B6 ถ้าไม่มีฟิลเตอร์ B6 แสงขาวจะไปถึง A6 แม้เติมสีแดงก็ยังเป็นสีขาว ซึ่งมีสีน้ำเงินที่สีเหลืองไม่มี คริสตัลจึงยังดับอยู่',
      '4. ในกระดานเริ่มต้น แสงขาวมาถึงฟิลเตอร์ E5 และแสงน้ำเงินที่เหลือผ่าน F5 ออกนอกกระดาน ในกระดานที่แก้แล้ว ฟิลเตอร์ได้รับแสงน้ำเงินจากปริซึม แสงนั้นเป็นสีน้ำเงินอยู่แล้ว แม้ไม่มีฟิลเตอร์ แสงน้ำเงินแบบเดียวกันก็ยังไปถึง F6 และคริสตัลยังสว่างอยู่'
    ]
  },
  ru: {
    pageTitle: 'Светофильтры: средний уровень. Печатный лист о том, как вместе использовать цвета из фильтров и цвета из призм',
    navLabel: 'Печатный лист: Светофильтры, средний уровень',
    desc: 'Бесплатный лист для печати с четырьмя полями главы 5 PRISM, головоломки со светом от A Driven. На каждом поле нужно семь поворотов, чтобы цвет, выделенный призмой, и цвет, оставленный фильтром, встретились в одном кристалле. Для чёрно-белой печати, с ответами.',
    level: '12–14 лет (углубление)',
    meta: '12–14 лет · 2 страницы A4 + 1 страница с ответами · Понадобится: карандаш',
    intro: [
      'Следующий шаг после листа «Светофильтры: основы»: один лист A4 (две стороны) для учеников и страница с ответами для учителя. На каждом из четырёх полей нужно семь поворотов. Получить из белого света один цвет можно двумя способами: разделить его призмой и выбрать один цвет или оставить только один цвет фильтром. Здесь нужны оба способа: если убрать все фильтры, поля не решить никакими поворотами. На обратной стороне ученики выясняют, где возник каждый отдельный цвет, чем призма и фильтр по-разному действуют на свет и когда кристаллу смешанного цвета нужен фильтр.',
      'Цвета обозначены ещё и фигурами, поэтому подойдёт и чёрно-белая печать: красный △, зелёный □, синий ○. У жёлтого кристалла △□, у пурпурного △○, у белого все три фигуры.',
      'Свет, прошедший настоящий светофильтр, слабее: другие цвета убраны, и часть собственного цвета фильтра тоже поглощена. На этих полях яркость не учитывается, важно лишь, какие цвета остались. Сложение цветов в жёлтом и пурпурном кристаллах – это смешение света; оно относится к разделам о свете в ФГОС (физика, 8 класс – «Световые явления»). Светофильтры, призмы и полупрозрачные зеркала – материал для углубления.',
      'Лицензия CC BY-NC 4.0: можно свободно печатать, копировать, распространять и адаптировать в некоммерческих целях с указанием источника (PRISM, A Driven).'
    ],
    pdf: 'Лист в PDF (2 страницы A4)',
    answersPdf: 'Ответы в PDF (1 страница A4)',
    print: 'Распечатать эту страницу',
    answersLink: 'Ответы и пояснения →',
    worksheetLink: '← Назад к листу',
    guideLink: 'Подробнее о принципе каждой главы: руководство для учителя',
    learnLink: 'Объяснение понятия: цветные светофильтры',
    kicker: 'Лист PRISM · Светофильтры: средний уровень',
    title: 'Светофильтры: средний уровень',
    subtitle: 'Цвета из фильтров, цвета из призм',
    fields: [
      'Имя',
      'Класс',
      'Дата'
    ],
    rulesH: 'Как играть',
    rules: [
      'Белый свет выходит из источника (чёрной коробочки) по стрелке и идёт прямо. Зеркало поворачивает его на 90°; полупрозрачное зеркало (две линии) даёт прямой и отражённый луч. Пересекаясь, лучи не меняются.',
      'Призма (треугольник) делит лишь белый свет, вошедший в толстое основание: по ходу света красный прямо, зелёный влево, синий вправо. Другой свет идёт прямо. Нажатие вращает зеркало или призму на 90° по часовой стрелке.',
      'Фильтр (серый круг) неподвижен и оставляет только свой нарисованный цвет. Кристалл (шестиугольник) горит, только если сумма света – ровно его цвет (красный + зелёный = жёлтый, красный + синий = пурпурный).'
    ],
    legendH: 'Обозначения',
    legend: {
      white: 'Источник белого света',
      mirror: 'Зеркало',
      splitter: 'Полупрозрачное зеркало',
      prism: 'Призма',
      filter: 'Светофильтр',
      crystal: 'Кристалл',
      r: 'красный',
      g: 'зелёный',
      b: 'синий'
    },
    task: 'Обведите, что повернуть, и проведите свет карандашом. У лучей из призмы и фильтра рисуйте фигуру их цвета.',
    boards: [
      {
        name: 'Два пути к зелёному',
        goal: 'Зажгите жёлтый кристалл (△□) в A3 и зелёный (□) в F2.',
        taps: 'Призма 2 раза, 5 других по разу.',
        hint: 'В полупрозрачное зеркало C2 приходят белый и зелёный.'
      },
      {
        name: 'Красный и синий: пурпурный',
        goal: 'Зажгите пурпурный кристалл (△○) в A3, синий (○) в B1 и зелёный (□) в E1.',
        taps: 'Семь элементов по разу.',
        hint: 'Красный и синий для A3 возникли в разных элементах.'
      },
      {
        name: 'Жёлтому нужен красный',
        goal: 'Зажгите жёлтый кристалл (△□) в A6 и синий (○) в F6.',
        taps: 'Призма 3 раза, 4 других по разу.',
        hint: 'Зелёный сразу приходит в A6. Два зеркала не трогайте.'
      },
      {
        name: 'Четыре кристалла, один фильтр',
        goal: 'Зажгите красный (△) в A4, синий (○) в B1, зелёный (□) в D1, белый (△□○) в F5.',
        taps: 'Призма 2 раза, 5 других по разу.',
        hint: 'Белый свет приходит в призму дважды, но делится один раз.'
      }
    ],
    answerLine: 'Повёрнутые клетки',
    extraTag: 'Углубление',
    appNote: 'Это уровни 157, 168, 170 и 171 приложения PRISM из главы 5 «Фильтрация» (цветные светофильтры).',
    page2H: 'Сравниваем фильтры и призмы',
    page2Note: 'Исходное поле – ничего ещё не повёрнуто. Решённое поле – поле после решения лицевой стороны.',
    concepts: [
      {
        h: 'Два способа получить один цвет',
        body: 'В этой игре призма делит белый свет на три луча и посылает их в разные стороны. Фильтр луч не делит: он оставляет один цвет и убирает остальные. Как бы цвет ни получился, красный – тот же красный, а синий – тот же синий.',
        q: 'В каком элементе на решённом поле 2 стал одним цветом красный, который приходит в A3? А синий?',
        q2: 'В каком элементе на решённом поле 2 стал одним цветом синий, который приходит в B1? Меняет ли его фильтр B2?',
        lines: 6
      },
      {
        h: 'Важно ли, с какой стороны?',
        body: 'С какой бы стороны ни вошёл свет, фильтр выпускает только свой цвет. С призмой иначе: в этой игре даже белый свет делится, только если входит через основание, а иначе выходит белым. Настоящая призма может разделить и белый свет, вошедший через другие грани.',
        q: 'На решённом поле 1 на фильтр D2 слева приходят два луча. Какого цвета каждый до фильтра и после него?',
        q2: 'С какой стороны на решённом поле 4 приходит в призму B4 каждый из двух белых лучей? Какой из них делится?',
        lines: 6
      },
      {
        h: 'Сначала фильтр, потом смешение',
        body: 'Если послать в жёлтый кристалл красный свет вместе с белым, он не загорится: из-за синего в белом свете в сумме получится белый. Чтобы добавить зелёный из белого света, лишние цвета нужно убрать до того, как свет попадёт в кристалл.',
        q: 'На решённом поле 3 белый свет в C5 делится на два луча. Через какие элементы после этого проходят красный и зелёный, которые приходят в A6?',
        q2: 'Если бы на решённом поле 3 не было фильтра в B6, какой цвет дал бы в сумме весь свет, приходящий в A6? Загорелся бы кристалл?',
        lines: 6
      },
      {
        h: 'Тот же фильтр, другая работа',
        body: 'Фильтр не поворачивается, но повороты других элементов меняют свет, который на него попадает. Поэтому один и тот же фильтр может менять цвет света, пока ничего не повёрнуто, и просто пропускать свет, когда поле решено.',
        q: 'Какой цвет попадает на синий фильтр E5 на исходном поле 3? А на решённом?',
        q2: 'Если убрать фильтр E5 с решённого поля 3, изменится ли свет, который приходит в F6? Почему?',
        lines: 6
      }
    ],
    qrH: 'Попробуйте без приложения',
    qrBody: 'Наведите камеру телефона, чтобы открыть «головоломку со светом дня» в браузере. Каждый день появляются три новых поля, и в некоторые дни на них есть фильтры.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Смешение света в жёлтом и пурпурном кристаллах относится к разделам о свете в ФГОС (физика, 8 класс – «Световые явления»). Светофильтры, призмы и полупрозрачные зеркала – темы для углубления.',
    license: 'CC BY-NC 4.0: можно распространять и адаптировать в некоммерческих целях с указанием источника (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Ответы и пояснения',
    answersKicker: 'Для учителя',
    beamLegendH: 'Свет на рисунках с ответами',
    beamLegend: {
      white: 'белый (и поверх цвета)',
      r: 'красный',
      g: 'зелёный',
      b: 'синий',
      tap: 'число нажатий'
    },
    answers: [
      {
        taps: 'По разу: зеркала B1, B3, C1, C4, полупрозрачное C2. Дважды: призма B2 (вершина вверх → вниз).',
        path: 'Лево и право здесь – как на странице. Белый свет в C4 идёт вверх и делится в C2. Луч, отражённый вправо, на фильтре D2 становится зелёным и приходит в F2. Прямой луч огибает C1 и B1 и делится в призме B2. Красный в B3 идёт влево в A3; синий уходит с поля. Зелёный возвращается в C2 и делится: один луч через D2 без изменений идёт в F2, другой снова огибает C1 и B1, проходит B2, не делясь, и путём красного идёт в A3.'
      },
      {
        taps: 'По разу: зеркала A2, B4, C2, полупрозрачные зеркала C3, E3, E4 и призма B3 (вершина вниз → влево).',
        path: 'Белый свет делится в C3. Прямой луч в C2 идёт влево, на фильтре B2 становится синим и в A2 поворачивает вниз, в A3. Луч, отражённый влево, делится в призме B3. Красный идёт прямо в A3 и вместе с синим даёт пурпурный. Синий идёт вверх, без изменений проходит B2 и приходит в B1. Зелёный в B4 идёт вправо, пересекает белый свет в C4, в E4 идёт вверх и прямо через E3 приходит в E1.'
      },
      {
        taps: 'По разу: зеркала A5, B3, полупрозрачные C5, E6. Трижды: призма B5 (вершина вверх → влево). Не трогайте C6 и E3.',
        path: 'Белый свет делится в C5. Прямой луч в C6 идёт влево, на фильтре B6 становится зелёным и приходит в A6. Левый луч делится в призме B5. Красный в A5 идёт вниз в A6 и вместе с зелёным даёт жёлтый. Синий идёт вверх, огибает B3 и E3, проходит фильтр E5 без изменений и в E6 идёт вправо в F6. Зелёный из призмы проходит B6 и уходит с поля.'
      },
      {
        taps: 'По разу: зеркала C3, D6, полупрозрачные B6, C4, D5. Дважды: призма B4 (вершина вправо → влево). Не трогайте C5.',
        path: 'Белый свет в C3 идёт вниз и делится в C4. Левый луч делится в призме B4: красный приходит в A4, синий без изменений через B2 в B1, зелёный через B6, D6 и D5 в D1. Прямой луч через C5 идёт в D5 и делится. Прямой белый приходит в F5. Отражённый вниз идёт через D6 и B6, проходит B4, не делясь, на фильтре B2 становится синим и приходит в B1.'
      }
    ],
    conceptAnswersH: 'Ответы к обратной стороне (не упомянутые выше лучи не приходят ни в один кристалл)',
    conceptAnswers: [
      '1. Красный стал одним цветом в призме B3, синий – на фильтре B2. Синий, который приходит в B1, вышел из призмы B3. Он уже того же цвета, что и фильтр, поэтому B2 его не меняет.',
      '2. На D2 приходят белый свет (вверх из C4, отражён в C2) и зелёный (из призмы B2, прямо через C2); после фильтра оба зелёные. В B4 белый свет приходит справа (из C4) и снизу (из B5). Только луч справа входит через основание и делится.',
      '3. Красный проходит призму B5 и зеркало A5, зелёный – зеркало C6 и фильтр B6. Без фильтра B6 в A6 пришёл бы белый свет. Вместе с красным он всё равно даёт белый, а в нём есть синий, которого нет в жёлтом, поэтому кристалл не загорелся бы.',
      '4. На исходном поле на фильтр E5 попадает белый свет, и оставшийся синий через F5 уходит с поля. На решённом поле на фильтр приходит синий из призмы. Этот свет уже синий, поэтому и без фильтра в F6 придёт тот же синий, и кристалл продолжит гореть.'
    ]
  },
};

export default {
  slug: 'color-filters-practice',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-18',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    white: [157, 'F', 4],
    mirror: [157, 'C', 4],
    splitter: [157, 'C', 2],
    prism: [157, 'B', 2],
    filter: [157, 'D', 2],
    crystal: [157, 'F', 2],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['white', 'r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'color-filters',
  text: TEXT,
};
