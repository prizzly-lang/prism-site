/**
 * 학습지 A7 「프리즘 기초」(`/worksheets/prism-basics/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 일곱째 장: 3챕터 「분산」(프리즘) 기초. 그리는 쪽은 `worksheet-page.mjs`.
 *
 * ## 판
 * 앱 47, 48, 50, 51번 판(3챕터, par 1·1·4·4, 모두 6×6, 광원은 모두 흰 빛). 49번은 path-of-light가 써서 뺐다.
 * prism 저장소 `tools/make-worksheet-boards.ts --sheet prism-basics --site ../prism-site`가 엔진으로 그리고
 * 정답이 하나뿐인지, 탭 합이 par와 같은지 확인한다. 아래 길 설명은 엔진(`src/engine/beam.ts`)으로 탭을
 * 적용해 `tools/tmp-trace.ts`로 칸별로 빛을 따라가 적었다(2026-12-03).
 * 프리즘 규칙(`case 'prism'`): 흰 빛이 프리즘의 꼭짓점 방향과 같은 방향으로 가다 들어올 때(굵은 밑면으로
 * 들어올 때)만 갈라진다. 빨강은 그대로 곧게, 초록은 가는 방향의 왼쪽, 파랑은 오른쪽으로 간다. 색이 있는
 * 빛이나 다른 면으로 들어온 흰 빛은 갈라지지 않고 곧게 지나간다. 프리즘은 한 번 돌리면 시계 방향으로 90도.
 * 「왼쪽·오른쪽」은 빛이 가는 방향을 보고 선 사람 기준이라, 아래로 가는 빛에서는 화면의 오른쪽이 왼쪽이다.
 *   47번(위에서 아래로, 결정 E6 빨강·F6 초록): A5 프리즘(그대로)에서 빨강은 아래로 A6 거울 「\」을 거쳐
 *         오른쪽으로 E6, 초록은 오른쪽으로 E5 반투명 거울 「/」(그대로)에서 둘이 됨: 곧게 간 갈래는 F5 거울에서
 *         아래로 F6, 위로 꺾인 갈래는 판 밖. 파랑은 왼쪽 판 밖. 돌리는 것은 F5 거울 한 번(1).
 *   48번(위에서 아래로, 결정 A6 흰·B6 파랑): E4 반투명 거울에서 왼쪽으로 꺾인 갈래는 A4 거울 「/」(그대로)에서
 *         아래로 A6 흰 결정. 곧은 갈래는 E5 거울 「\」(그대로)에서 오른쪽으로 F5 프리즘(그대로): 빨강은 오른쪽,
 *         초록은 위로 판 밖, 파랑은 아래로 F6 거울 「/」(그대로)에서 왼쪽으로 B6 결정. 돌리는 것은 E4(1).
 *   50번(위에서 아래로, 결정 A6 빨강·F6 초록): C4 거울이 흰 빛을 왼쪽으로, B4 프리즘이 왼쪽을 향해 흰 빛을
 *         밑면으로 받음. 빨강은 왼쪽으로 A4 거울에서 아래로 A6, 초록은 아래로 B6 반투명 거울에서 오른쪽으로
 *         C6~E6, F6, 파랑은 위로 판 밖. 돌리는 것은 C4, B4, A4, B6 한 번씩(4). 프리즘은 처음 아래를 향했다.
 *   51번(아래에서 위로, 결정 C1 초록·F1 빨강): E3, F3 거울을 거쳐 F2 프리즘(위를 향함)에 들어가 빨강은
 *         위로 F1, 초록은 왼쪽으로 E2, D2, C2 거울에서 위로 C1, 파랑은 오른쪽 판 밖. 돌리는 것은 E3, F3, F2, C2(4).
 *         프리즘은 처음 왼쪽을 향했다.
 * 뒷면 확인(엔진): 50번에서 프리즘만 처음 모양으로 되돌리면 흰 빛이 갈라지지 않고 A4 거울을 거쳐 A6 결정에
 * 닿지만 빨간 결정은 흰 빛으로 켜지지 않는다(결정은 그려진 색과 같은 색의 빛이 닿아야 켜진다). 48번에서 E4를
 * 돌리지 않으면 꺾인 갈래가 오른쪽 판 밖으로 가 A6 흰 결정이 꺼지고 B6만 켜진다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절)
 * 한국 2022 개정에 프리즘·흰 빛은 없다(고1 탐구 활동 정도) → 「교과 밖 심화」. 바탕이 되는 반사는 초등 5~6학년
 * [6과02-02]. 영국 KS3 Light waves에 「white light and prisms」가 있어 영어판에 한 줄 적는다.
 * 실제 프리즘은 빨강이 가장 적게, 파랑·보라가 가장 많이 꺾인다. 게임의 세 방향은 단순화이고 그렇게 밝힌다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 꺾임 각도 숫자. 굴절·굴절률(게임이 다루지 않는다). 판 이름·풀이·뒷면 문항은 앞 학습지와 다르게 새로 썼다.
 * QR은 체험판에 프리즘이 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 */

const BOARDS = [
  { id: 47, chapter: 3, taps: { F5: 1 } },
  { id: 48, chapter: 3, taps: { E4: 1 } },
  { id: 50, chapter: 3, taps: { C4: 1, B4: 1, A4: 1, B6: 1 } },
  { id: 51, chapter: 3, taps: { E3: 1, F3: 1, F2: 1, C2: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '프리즘 기초: 흰 빛을 세 색으로 가르는 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 프리즘 기초',
    desc: '흰 빛이 프리즘의 밑면으로 들어올 때 빨강·초록·파랑으로 갈라지는 것을, 3챕터 판 네 개에서 연필로 따라가 보는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM의 판들입니다. 흑백 인쇄용, 정답지 포함.',
    level: '초등 5~6학년 (교과 밖 심화)',
    meta: '초등 5~6학년 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '프리즘이 흰 빛을 세 색으로 가르는 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 프리즘의 밑면으로 흰 빛이 들어오게 조각을 돌려 빨강·초록·파랑이 각자의 길로 가게 하고, 뒷면에서는 프리즘이 갈라지는 조건, 세 색이 가는 방향, 쓰지 않는 색, 흰 결정을 켜는 방법을 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □, 파랑 ○, 흰 빛은 세 도형 모두).',
      '실제 프리즘은 빛이 연속된 색띠로 퍼지고, 모든 색이 같은 쪽으로 꺾이되 빨강이 가장 적게, 파랑과 보라가 가장 많이 꺾입니다. 게임은 이것을 빨강·초록·파랑 세 줄기로, 왼쪽·오른쪽 갈래로 단순하게 나눈 것입니다. 프리즘은 초중등 교육과정에 나오지 않는(고1 탐구 활동 정도) 교과 밖 심화 주제이고, 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다([6과02-02] 관련). 반투명 거울이 나오는 판이 있으니 「빛을 둘로 나누기」 학습지를 먼저 풀었다면 더 쉽습니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 분산',

    kicker: 'PRISM 학습지 · 프리즘 기초',
    title: '프리즘 기초',
    subtitle: '흰 빛을 세 색으로 갈라 결정에 보내기',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(네모 상자)에서 작은 화살표 방향으로 흰 빛이 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아갑니다.',
      '프리즘(굵은 면이 있는 삼각형)의 굵은 밑면으로 흰 빛이 들어오면 세 색으로 갈라집니다. 빨강은 오던 방향으로 곧게, 초록은 왼쪽으로, 파랑은 오른쪽으로 나갑니다(왼쪽·오른쪽은 빛이 가는 쪽을 보고 선 사람 기준입니다). 다른 면으로 들어온 빛은 갈라지지 않고 그대로 지나갑니다.',
      '거울, 반투명 거울, 프리즘은 한 번 돌릴 때마다 시계 방향으로 90도 돌아갑니다. 결정, 광원은 움직이지 않습니다. 모든 결정(육각형)에 그 안에 그려진 색의 빛이 닿으면 풀린 것입니다. 빛이 닿지 않거나 판 밖으로 나가도 괜찮은 색이 있습니다.',
    ],
    legendH: '기호',
    legend: { white: '흰 빛 광원', mirror: '거울', splitter: '반투명 거울', prism: '프리즘', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고, 광원에서 결정까지 빛의 길을 연필로 그리세요. 프리즘에서 갈라진 색은 색마다 따로 그립니다.',
    boards: [
      { name: '이미 맞는 프리즘', goal: '흰 빛을 프리즘으로 갈라 빨간 결정(△)과 초록 결정(□)을 밝히세요.', taps: '한 번 돌리면 됩니다.', hint: '흰 빛은 왼쪽 위 구석에서 아래로 내려옵니다. 결정 둘은 맨 아래 줄 오른쪽에 있습니다. 프리즘에서 갈라진 색 하나가 반투명 거울을 지나 계속 갑니다.' },
      { name: '흰 빛 한 줄기를 따로 떼기', goal: '흰 빛으로 왼쪽 아래 구석의 흰 결정(△□○)과 파란 결정(○)을 밝히세요.', taps: '한 번 돌리면 됩니다.', hint: '흰 빛은 위에서 아래로 내려옵니다. 흰 결정에는 갈라지지 않은 빛이 닿아야 합니다. 파랑은 프리즘에서 갈라져 나옵니다.' },
      { name: '프리즘을 돌려 세우기', goal: '흰 빛으로 아래쪽 양 끝의 빨간 결정(△)과 초록 결정(□)을 밝히세요.', taps: '조각 네 개를 한 번씩 돌리면 됩니다.', hint: '흰 빛은 위에서 아래로 내려옵니다. 맨 아래 줄 왼쪽에는 반투명 거울이 있습니다. 빨강이 갈 길부터 정하면 쉽습니다.' },
      { name: '위로 올라가는 흰 빛', goal: '흰 빛으로 맨 윗줄의 초록 결정(□)과 빨간 결정(△)을 밝히세요.', taps: '조각 네 개를 한 번씩 돌리면 됩니다.', hint: '흰 빛은 아래쪽에서 위로 올라갑니다. 결정은 맨 윗줄에 있고, 프리즘은 오른쪽 위에 있습니다. 파랑을 받을 결정은 없습니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 47, 48, 50, 51번 판입니다. 3챕터 「분산」의 판들입니다.',

    page2H: '프리즘 판을 푸는 생각',
    concepts: [
      {
        h: '밑면으로 받을 때만 갈라진다',
        body: '프리즘은 흰 빛이 굵은 밑면으로 들어올 때만 빛을 세 색으로 가릅니다. 다른 면으로 들어온 흰 빛이나 이미 색이 있는 빛은 갈라지지 않고 곧게 지나갑니다. 그래서 프리즘 앞의 거울들이 흰 빛을 어느 쪽에서 보내는지가 중요합니다.',
        q: '풀린 3번 판에서 B4 프리즘은 왼쪽으로 가던 흰 빛을 어느 쪽 면으로 받나요?',
        q2: '풀린 3번 판에서 프리즘만 처음 모양(꼭짓점이 아래)으로 되돌리면 흰 빛은 어떻게 되나요? 두 결정은 켜질까요?',
        lines: 4,
      },
      {
        h: '세 색이 가는 쪽',
        body: '갈라진 빛 가운데 빨강은 오던 방향으로 곧게 가고, 초록과 파랑은 양옆으로 나뉩니다. 초록은 빛이 가는 쪽을 보고 선 사람의 왼쪽, 파랑은 오른쪽입니다. 그래서 같은 색도 빛이 오는 방향에 따라 화면에서 가는 쪽이 달라집니다.',
        q: '풀린 4번 판의 F2 프리즘에서 빨강, 초록, 파랑은 각각 화면의 어느 쪽(위·아래·왼쪽·오른쪽)으로 나가나요?',
        q2: '풀린 1번 판의 A5 프리즘에서 초록과 파랑은 각각 어느 쪽으로 가나요? 4번 판과 초록이 가는 쪽이 다른 까닭을 한 줄로 쓰세요.',
        lines: 5,
      },
      {
        h: '쓰지 않는 색은 버려도 된다',
        body: '흰 빛이 밑면으로 들어오면 프리즘은 늘 세 색을 모두 만들지만, 결정이 필요로 하는 색만 닿으면 풀립니다. 쓰지 않는 색은 판 밖으로 나가도 되고, 그렇게 나가도록 길을 정하는 것도 푸는 방법입니다.',
        q: '풀린 1번 판에서 프리즘이 만든 파랑은 어디로 가나요? 파란 결정이 없는데도 이 판이 풀리는 까닭은 무엇인가요?',
        q2: '풀린 4번 판에서 파랑은 프리즘을 지나 어디로 가나요?',
        lines: 4,
      },
      {
        h: '흰 결정과 반투명 거울',
        body: '흰 결정은 흰 빛이 닿아야 켜집니다. 프리즘을 지난 빛은 한 색씩이라, 흰 결정은 세 색이 모두 닿아야 켜집니다. 이 판에서는 프리즘에 닿기 전에 반투명 거울로 흰 빛 한 줄기를 떼어 두는 쪽이 쉽습니다.',
        q: '풀린 2번 판에서 E4 반투명 거울이 갈라 놓은 두 갈래는 각각 어디로 가나요? 어느 갈래가 프리즘에 닿나요?',
        q2: '풀린 2번 판에서 E4 하나만 처음 모양으로 되돌리면 어느 결정이 켜지고 어느 결정이 꺼지나요?',
        lines: 5,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 매일 새로 나오는 오늘의 빛 퍼즐을 브라우저에서 바로 풀어 볼 수 있습니다. 프리즘이 나오는 판도 있습니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '프리즘은 초중등 교육과정에 없는 교과 밖 심화 주제입니다. 바탕이 되는 반사는 초등 5~6학년 「빛의 성질」 단원에서 배웁니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { white: '흰 빛', r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'F5 거울을 한 번 돌립니다. 프리즘과 나머지 조각은 그대로 둡니다.', path: 'A1에서 아래로 간 흰 빛이 A2~A4를 지나 A5 프리즘의 밑면으로 들어가 세 색으로 갈라집니다. 빨강은 곧게 A6 거울에서 오른쪽으로 꺾이고, B6~D6을 지나 E6 결정에 닿습니다. 초록은 오른쪽으로 B5~D5를 지나 E5 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 F5 거울에서 아래로 꺾여 F6 결정에 닿고, 위로 꺾인 갈래는 E4~E1을 지나 판 밖으로 나갑니다. 파랑은 왼쪽으로 판 밖에 나갑니다.' },
      { taps: 'E4 반투명 거울을 한 번 돌립니다. 나머지 조각은 그대로 둡니다.', path: 'E1에서 아래로 간 흰 빛이 E2, E3을 지나 E4 반투명 거울에서 둘이 됩니다. 왼쪽으로 꺾인 갈래는 D4, C4, B4를 지나 A4 거울에서 아래로 꺾이고, A5를 지나 A6 흰 결정에 닿습니다. 곧게 내려간 갈래는 E5 거울에서 오른쪽으로 꺾여 F5 프리즘의 밑면으로 들어가 갈라집니다. 파랑은 아래로 가서 F6 거울에서 왼쪽으로 꺾이고, E6~C6을 지나 B6 파란 결정에 닿습니다. 빨강은 오른쪽으로, 초록은 위로 판 밖에 나갑니다.' },
      { taps: 'C4 거울, B4 프리즘, A4 거울, B6 반투명 거울을 한 번씩 돌립니다.', path: 'C1에서 아래로 간 흰 빛이 C2, C3을 지나 C4 거울에서 왼쪽으로 꺾이고, B4 프리즘의 밑면으로 들어가 갈라집니다. 빨강은 곧게 왼쪽으로 가 A4 거울에서 아래로 꺾이고, A5를 지나 A6 결정에 닿습니다. 초록은 아래로 B5를 지나 B6 반투명 거울에서 둘이 됩니다. 오른쪽으로 꺾인 갈래는 C6~E6을 지나 F6 결정에 닿고, 곧게 간 갈래는 판 밖으로 나갑니다. 파랑은 위로 B3~B1을 지나 판 밖에 나갑니다.' },
      { taps: 'E3 거울, F3 거울, F2 프리즘, C2 거울을 한 번씩 돌립니다.', path: 'E6에서 위로 간 흰 빛이 E5, E4를 지나 E3 거울에서 오른쪽으로 꺾이고, F3 거울에서 위로 꺾여 F2 프리즘의 밑면으로 들어가 갈라집니다. 빨강은 곧게 올라가 F1 결정에 닿습니다. 초록은 왼쪽으로 E2, D2를 지나 C2 거울에서 위로 꺾여 C1 결정에 닿습니다. 파랑은 오른쪽으로 판 밖에 나갑니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 프리즘의 오른쪽 굵은 면(밑면)으로 받습니다. 프리즘만 처음 모양으로 되돌리면 흰 빛은 갈라지지 않고 한 줄기로 곧게 지나가 A4 거울에서 아래로 꺾여 A6 결정에 닿습니다. 하지만 흰 빛은 빨간 결정을 켜지 못하고, 초록 결정에는 빛이 가지 않아서 두 결정 모두 꺼집니다.',
      '2. 4번 판의 F2 프리즘에서 빨강은 위로, 초록은 왼쪽으로, 파랑은 오른쪽(판 밖)으로 나갑니다. 1번 판의 A5 프리즘에서는 아래로 내려온 빛에서 초록이 오른쪽으로, 파랑이 왼쪽(판 밖)으로 갑니다. 초록은 빛이 가는 쪽을 보고 선 사람의 왼쪽으로 가기 때문에, 위로 가는 빛은 화면의 왼쪽으로, 아래로 가는 빛은 화면의 오른쪽으로 갑니다.',
      '3. 1번 판의 파랑은 프리즘에서 왼쪽으로 나가 판 밖으로 갑니다. 결정이 빨강과 초록뿐이라 파랑은 필요 없기 때문에 풀립니다. 4번 판에서도 파랑은 오른쪽으로 곧바로 판 밖에 나갑니다.',
      '4. 곧게 내려간 갈래는 E5 거울을 거쳐 F5 프리즘에 닿고, 왼쪽으로 꺾인 갈래는 D4, C4, B4를 지나 A4 거울에서 아래로 꺾여 A6 흰 결정에 닿습니다. E4를 처음 모양으로 두면 꺾인 갈래가 오른쪽으로 나가 버려 A6 흰 결정이 꺼지고, 프리즘으로 가는 빛은 그대로여서 B6 파란 결정만 켜집니다.',
    ],
  },

  en: {
    pageTitle: 'Prism Basics: a printable worksheet on splitting white light into three colors',
    navLabel: 'Printable worksheet: Prism Basics',
    desc: 'A free printable worksheet where students trace white light splitting into red, green and blue at a prism on four chapter 3 boards of PRISM, a light puzzle by A Driven. Black and white, with an answer key.',
    level: 'Ages 10 to 12 (extension)',
    meta: 'Ages 10 to 12 · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four boards where a prism splits white light into three colors. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students turn pieces so white light enters the prism through its base and red, green and blue each go their own way. On the back, they think about when a prism splits light, which way each color goes, colors you do not need, and how to light a white crystal.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □, blue ○, and white light with all three).',
      'In a real prism the light spreads into a continuous band, and every color bends the same way, red the least and blue and violet the most. The game simplifies this into three beams, red, green and blue, that go straight, left and right. Prisms are an extension topic here (the UK KS3 Light waves topic, for ages 11 to 14, mentions white light and prisms), and the reflection behind them is taught in upper elementary science. Some boards use a beam splitter, so it is easier after the “Splitting Light in Two” worksheet.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: dispersion',

    kicker: 'PRISM worksheet · Prism basics',
    title: 'Prism Basics',
    subtitle: 'Split white light into three colors and send it to the crystals',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'White light leaves the source (the square box) in the direction of its small arrow. It keeps going straight until it meets something.',
      'When white light enters a prism (the triangle with a thick side) through its thick base, it splits into three colors. Red carries straight on the way it came, green goes to the left and blue goes to the right (left and right are as seen by someone facing the way the light travels). Light that enters any other side does not split and passes straight through.',
      'Each tap turns a mirror, beam splitter or prism 90 degrees clockwise. Crystals and sources never move. The board is solved when every crystal (hexagon) receives light of the color drawn inside it. Some colors are allowed to miss every crystal or leave the board.',
    ],
    legendH: 'Key',
    legend: { white: 'White light source', mirror: 'Mirror', splitter: 'Beam splitter', prism: 'Prism', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces you would turn, then draw the path of the light from the source to the crystals in pencil. Draw each color that leaves the prism separately.',
    boards: [
      { name: 'A prism that is already right', goal: 'Split the white light with the prism to light the red crystal (△) and the green crystal (□).', taps: 'Turn one piece once.', hint: 'The white light comes down from the top left corner. Both crystals are on the bottom row, on the right. One of the colors from the prism carries on past a beam splitter.' },
      { name: 'Keeping one beam white', goal: 'Use the white light to light the white crystal (△□○) in the bottom left corner and the blue crystal (○).', taps: 'Turn one piece once.', hint: 'The white light comes down from the top. The white crystal needs light that has not been split. Blue comes out of the prism.' },
      { name: 'Turning the prism round', goal: 'Use the white light to light the red crystal (△) and the green crystal (□) at the two ends of the bottom.', taps: 'Turn four pieces once each.', hint: 'The white light comes down from the top. There is a beam splitter on the bottom row, on the left. It helps to decide where the red goes first.' },
      { name: 'White light going up', goal: 'Use the white light to light the green crystal (□) and the red crystal (△) on the top row.', taps: 'Turn four pieces once each.', hint: 'The white light travels up from the bottom. The crystals are on the top row and the prism is near the top right. There is no crystal for blue.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 47, 48, 50 and 51 of the PRISM app, from chapter 3 “Dispersion”.',

    page2H: 'Ways of thinking about prism boards',
    concepts: [
      {
        h: 'It only splits through the base',
        body: 'A prism only splits light into three colors when white light enters through its thick base. White light that enters another side, or light that already has a color, passes straight through. So it matters which way the mirrors in front of the prism send the white light.',
        q: 'On the solved board 3, which side of the B4 prism does the white light, travelling left, enter by?',
        q2: 'On the solved board 3, what happens to the white light if only the prism is put back to its first shape (point facing down)? Do the two crystals light?',
        lines: 4,
      },
      {
        h: 'Where each color goes',
        body: 'Of the light that splits, red carries straight on the way it came, and green and blue go to the two sides. Green goes to the left of someone facing the way the light travels, and blue goes to the right. So the same color can go a different way on the page depending on which way the light was coming.',
        q: 'On the solved board 4, which way on the page (up, down, left or right) do red, green and blue each leave the F2 prism?',
        q2: 'On the solved board 1, which way do green and blue go from the A5 prism? In one line, say why green goes a different way than on board 4.',
        lines: 5,
      },
      {
        h: 'Colors you do not need can be thrown away',
        body: 'When white light enters through the base, a prism always makes all three colors, but a board is solved as soon as each crystal gets the color it needs. A color you do not use can leave the board, and choosing a path that sends it off the board is part of solving.',
        q: 'On the solved board 1, where does the blue made by the prism go? Why can the board be solved with no blue crystal?',
        q2: 'On the solved board 4, where does the blue go after the prism?',
        lines: 4,
      },
      {
        h: 'A white crystal and a beam splitter',
        body: 'A white crystal lights up when white light reaches it. Light that has been through a prism is one color at a time, and so a white crystal needs all three colors to arrive. On this board it is easier to take a beam of white light off with a beam splitter before it reaches the prism.',
        q: 'On the solved board 2, where do the two beams from the beam splitter in E4 go? Which one reaches the prism?',
        q2: 'On the solved board 2, if only E4 is put back to its first shape, which crystal lights and which goes dark?',
        lines: 5,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play the daily light puzzle, a new set of three every day, right in the browser. Some boards have prisms.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prisms are an extension topic. The reflection behind them is taught in upper elementary science.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { white: 'white', r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the mirror in F5 once. Leave the prism and the other pieces alone.', path: 'The white light going down from A1 passes A2 to A4 and enters the base of the prism in A5, where it splits into three colors. Red goes straight on, bends right at the mirror in A6, passes B6 to D6 and reaches the crystal at E6. Green goes right past B5 to D5 and splits at the beam splitter in E5. The beam that goes straight bends down at the mirror in F5 and reaches the crystal at F6. The beam that bends up passes E4 to E1 and leaves the board. Blue goes left and leaves the board.' },
      { taps: 'Turn the beam splitter in E4 once. Leave the other pieces alone.', path: 'The white light going down from E1 passes E2 and E3 and splits at the beam splitter in E4. The beam that bends left passes D4, C4 and B4, bends down at the mirror in A4, passes A5 and reaches the white crystal at A6. The beam that goes straight down bends right at the mirror in E5 and enters the base of the prism in F5, where it splits. Blue goes down, bends left at the mirror in F6, passes E6 to C6 and reaches the blue crystal at B6. Red goes right and green goes up, and both leave the board.' },
      { taps: 'Turn the mirror in C4, the prism in B4, the mirror in A4 and the beam splitter in B6 once each.', path: 'The white light going down from C1 passes C2 and C3, bends left at the mirror in C4 and enters the base of the prism in B4, where it splits. Red goes straight left, bends down at the mirror in A4, passes A5 and reaches the crystal at A6. Green goes down past B5 and splits at the beam splitter in B6. The beam that bends right passes C6 to E6 and reaches the crystal at F6, and the beam that goes straight on leaves the board. Blue goes up past B3 to B1 and leaves the board.' },
      { taps: 'Turn the mirrors in E3, F3 and C2 and the prism in F2 once each.', path: 'The white light going up from E6 passes E5 and E4, bends right at the mirror in E3, bends up at the mirror in F3 and enters the base of the prism in F2, where it splits. Red goes straight up and reaches the crystal at F1. Green goes left past E2 and D2, bends up at the mirror in C2 and reaches the crystal at C1. Blue goes right and leaves the board.' },
    ],
    conceptAnswers: [
      '1. By its thick base, on the right. If only the prism is put back to its first shape, the white light does not split: it goes straight through as one beam, bends down at the mirror in A4 and reaches the crystal at A6. But white light cannot light a red crystal, and no light goes to the green crystal, so both crystals stay dark.',
      '2. On board 4, red leaves the F2 prism going up, green goes left and blue goes right (off the board). On board 1, for the light coming down into the A5 prism, green goes right and blue goes left (off the board). Green always goes to the left of someone facing the way the light travels, so for light going up that is the left of the page, and for light going down it is the right of the page.',
      '3. On board 1 the blue leaves the prism going left and off the board. It can be solved because the crystals only need red and green. On board 4 the blue also goes straight off the board to the right.',
      '4. The beam that goes straight down reaches the prism in F5 by way of the mirror in E5, and the beam that bends left passes D4, C4 and B4 and bends down at the mirror in A4 to light the white crystal at A6. If E4 is left in its first shape, the bent beam goes off to the right, so the white crystal at A6 goes dark. The light going to the prism is unchanged, so only the blue crystal at B6 is lit.',
    ],
    conceptAnswersH: 'Back page answers',
  },
};

export default {
  slug: 'prism-basics',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-03',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    white: [47, 'A', 1],
    mirror: [47, 'A', 6],
    splitter: [47, 'E', 5],
    prism: [47, 'A', 5],
    crystal: [47, 'F', 6],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['white', 'r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'dispersion',
  text: TEXT,
};
