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
 * 2026-12-03: 일본어·중국어(간체)를 더했다. 내용은 ko와 같다. 교육과정만 현지화: ja는 「발전적 내용」으로 쓰고 中1 「光と音」·
 * 小3 「光と音の性質」에 잇는다. zh는 色散이 과정표준(初中物理 八年级 「光现象」)에 있어 「拓展」이라 하지 않고 그 내용에
 * 「对应」으로 잇는다(ko의 「고1 탐구 활동 정도」는 한국 사정이라 옮기지 않았다).
 * 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 LOMLOE(초등 3주기 Conocimiento del Medio의 「빛과 그 성질」,
 * ESO Física y Química)와 프랑스(분산은 seconde 「Ondes et signaux」, cycle 3·4는 빛의 직진·색)로 이었다.
 * 챕터 이름은 게임 화면의 영어 이름 「Disperse」를 그대로 쓰고 뜻을 덧붙였다. 삽화는 없다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 Kurikulum Merdeka(IPA SD fase C,
 * SMP fase D 「빛」), 독일 Lehrplan(Sachunterricht, Sek. I Physik의 Optik, 주마다 다름), 브라질 BNCC(Ciências, Ensino
 * Fundamental 「빛」)에 일반적인 수준으로만 잇고 세 갈래는 심화라고 썼다. 챕터 이름은 es·fr처럼 「Disperse」에 뜻을 덧붙였다.
 * 앞 학습지 이름은 「Membagi Cahaya Menjadi Dua」「Licht in zwei teilen」「Dividir a luz em dois」로 옮겼다.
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
      '실제 프리즘은 빛이 연속된 색띠로 퍼지고, 모든 색이 같은 쪽으로 꺾이되 빨강이 가장 적게, 파랑과 보라가 가장 많이 꺾입니다. 게임은 이것을 빨강·초록·파랑 세 줄기로, 왼쪽·오른쪽 갈래로 단순하게 나눈 것입니다. 프리즘은 초중등 교육과정에 나오지 않는(고1 탐구 활동 정도) 교과 밖 심화 주제이고, 바탕이 되는 빛의 반사는 초등 5~6학년([6과02-02] 관련)에서 배웁니다([6과02-02] 관련). 반투명 거울이 나오는 판이 있으니 「빛을 둘로 나누기」 학습지를 먼저 풀었다면 더 쉽습니다.',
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
    curriculum: '프리즘은 초중등 교육과정에 없는 교과 밖 심화 주제입니다. 바탕이 되는 반사는 초등 5~6학년([6과02-02] 관련)에서 배웁니다.',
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
      'In a real prism the light spreads into a continuous band, and every color bends the same way, red the least and blue and violet the most. The game simplifies this into three beams, red, green and blue, that go straight, left and right. Prisms are an extension topic here (the UK KS3 curriculum mentions white light and prisms), and the reflection behind them is taught in upper elementary science. Some boards use a beam splitter, so it is easier after the “Splitting Light in Two” worksheet.',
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

  ja: {
    pageTitle: 'プリズム基礎：白い光を3色に分ける学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：プリズム基礎',
    desc: '白い光がプリズムの底面から入ると赤・緑・青に分かれるようすを、第3章の4つの盤面で鉛筆でたどる無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。',
    level: '小学5・6年（発展）',
    meta: '小学5・6年 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      'プリズムが白い光を3色に分ける4つの盤面でつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、白い光がプリズムの底面から入るようにピースを回し、赤・緑・青をそれぞれの道へ進ませます。裏では、プリズムで光が分かれる条件、3色が進む向き、使わない色、白い結晶を灯す方法について考えます。',
      '白黒で印刷しても解けます。光の色は図形でも区別できます（赤△、緑□、青○、白い光は3つの図形すべて）。',
      '本物のプリズムでは、光は切れ目のない色の帯に広がり、すべての色が同じ側へ曲がります。曲がり方は赤がいちばん小さく、青や紫がいちばん大きくなります。ゲームはこれを、赤・緑・青の3本と左右の枝に単純化しています。プリズムは発展的な内容で、光の反射や屈折は中学校1年「光と音」、もとになる反射は小学校3年「光と音の性質」につながります。ハーフミラーが出てくる盤面があるので、「光を2つに分ける」を先に解いておくと取り組みやすくなります。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：光の分散',

    kicker: 'PRISM学習プリント · プリズム基礎',
    title: 'プリズム基礎',
    subtitle: '白い光を3色に分けて結晶へ届ける',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（四角い箱）から小さな矢印の向きに白い光が出ます。光は何かに当たるまでまっすぐ進みます。',
      'プリズム（太い辺のある三角形）の太い底面から白い光が入ると、3色に分かれます。赤は来た向きにまっすぐ、緑は左へ、青は右へ進みます（左右は、光の進む向きを向いて立った人から見た向きです）。ほかの面から入った光は分かれずにそのまま通りぬけます。',
      '鏡、ハーフミラー、プリズムは1回回すごとに時計回りに90度回ります。結晶と光源は動きません。すべての結晶（六角形）に、中にかかれた色の光が当たればクリアです。光が当たらなくても、盤面の外へ出てもかまわない色もあります。',
    ],
    legendH: '記号',
    legend: { white: '白い光の光源', mirror: '鏡', splitter: 'ハーフミラー', prism: 'プリズム', crystal: '結晶', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み、光源から結晶までの光の道を鉛筆でかきましょう。プリズムで分かれた色は、色ごとに分けてかきます。',
    boards: [
      { name: 'もう正しいプリズム', goal: '白い光をプリズムで分けて、赤い結晶（△）と緑の結晶（□）を灯しましょう。', taps: '1回回せば解けます。', hint: '白い光は左上のすみから下へ進みます。2つの結晶はいちばん下の列の右側にあります。プリズムで分かれた色の1つが、ハーフミラーを通ってさらに進みます。' },
      { name: '白い光を1本取り分ける', goal: '白い光で、左下のすみの白い結晶（△□○）と青い結晶（○）を灯しましょう。', taps: '1回回せば解けます。', hint: '白い光は上から下へ進みます。白い結晶には分かれていない光を当てます。青はプリズムで分かれて出てきます。' },
      { name: 'プリズムの向きを変える', goal: '白い光で、下の両はしの赤い結晶（△）と緑の結晶（□）を灯しましょう。', taps: 'ピース4つを1回ずつ回せば解けます。', hint: '白い光は上から下へ進みます。いちばん下の列の左側にはハーフミラーがあります。赤の行き先から決めると解きやすくなります。' },
      { name: '上へ進む白い光', goal: '白い光で、いちばん上の列の緑の結晶（□）と赤い結晶（△）を灯しましょう。', taps: 'ピース4つを1回ずつ回せば解けます。', hint: '白い光は下から上へ進みます。結晶はいちばん上の列にあり、プリズムは右上にあります。青を受ける結晶はありません。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの47、48、50、51面です。第3章「分散」の盤面です。',

    page2H: 'プリズムの盤面を解くときの考え方',
    concepts: [
      {
        h: '底面から入るときだけ分かれる',
        body: 'プリズムは、白い光が太い底面から入るときだけ光を3色に分けます。ほかの面から入った白い光や、すでに色のついた光は、分かれずにまっすぐ通りぬけます。だから、プリズムの手前の鏡が白い光をどちら側から送るかが大切です。',
        q: '解けた3番の盤面で、B4のプリズムは左へ進む白い光をどの面で受けますか？',
        q2: '解けた3番の盤面で、プリズムだけをはじめの形（頂点が下）にもどすと、白い光はどうなりますか？2つの結晶は灯るでしょうか？',
        lines: 4,
      },
      {
        h: '3色が進む向き',
        body: '分かれた光のうち、赤は来た向きにまっすぐ進み、緑と青は両側に分かれます。緑は光の進む向きを向いて立った人の左、青は右です。だから同じ色でも、光が来る向きによって、紙の上で進む向きが変わります。',
        q: '解けた4番の盤面のF2のプリズムで、赤、緑、青はそれぞれ紙の上のどちら（上・下・左・右）へ出ますか？',
        q2: '解けた1番の盤面のA5のプリズムで、緑と青はそれぞれどちらへ進みますか？4番の盤面と緑の向きがちがう理由を1行で書きましょう。',
        lines: 5,
      },
      {
        h: '使わない色は捨ててよい',
        body: '白い光が底面から入ると、プリズムはいつも3色をすべてつくりますが、結晶が必要とする色さえ当たれば解けます。使わない色は盤面の外へ出てもよく、そう出ていくように道を決めるのも解き方の1つです。',
        q: '解けた1番の盤面で、プリズムがつくった青はどこへ行きますか？青い結晶がないのにこの盤面が解けるのはなぜですか？',
        q2: '解けた4番の盤面で、青はプリズムを出てどこへ行きますか？',
        lines: 4,
      },
      {
        h: '白い結晶とハーフミラー',
        body: '白い結晶は白い光が当たると灯ります。プリズムを通った光は1色ずつなので、白い結晶を灯すには3色すべてが当たる必要があります。この盤面では、プリズムに着く前にハーフミラーで白い光を1本取り分けておくほうが簡単です。',
        q: '解けた2番の盤面で、E4のハーフミラーで分かれた2本は、それぞれどこへ行きますか？どちらがプリズムに当たりますか？',
        q2: '解けた2番の盤面で、E4だけをはじめの形にもどすと、どの結晶が灯り、どの結晶が消えますか？',
        lines: 5,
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
      { taps: 'F5の鏡を1回回します。プリズムとほかのピースはそのままです。', path: 'A1から下へ進んだ白い光は、A2〜A4を通ってA5のプリズムの底面から入り、3色に分かれます。赤はまっすぐ進んでA6の鏡で右へ曲がり、B6〜D6を通ってE6の結晶に当たります。緑は右へ進んでB5〜D5を通り、E5のハーフミラーで2本になります。まっすぐ進んだ光はF5の鏡で下へ曲がってF6の結晶に当たり、上へ曲がった光はE4〜E1を通って盤面の外へ出ます。青は左へ盤面の外に出ます。' },
      { taps: 'E4のハーフミラーを1回回します。ほかのピースはそのままです。', path: 'E1から下へ進んだ白い光は、E2、E3を通ってE4のハーフミラーで2本になります。左へ曲がった光はD4、C4、B4を通り、A4の鏡で下へ曲がって、A5を通ってA6の白い結晶に当たります。まっすぐ下りた光はE5の鏡で右へ曲がり、F5のプリズムの底面から入って分かれます。青は下へ進んでF6の鏡で左へ曲がり、E6〜C6を通ってB6の青い結晶に当たります。赤は右へ、緑は上へ盤面の外に出ます。' },
      { taps: 'C4の鏡、B4のプリズム、A4の鏡、B6のハーフミラーを1回ずつ回します。', path: 'C1から下へ進んだ白い光は、C2、C3を通ってC4の鏡で左へ曲がり、B4のプリズムの底面から入って分かれます。赤はまっすぐ左へ進んでA4の鏡で下へ曲がり、A5を通ってA6の結晶に当たります。緑は下へ進んでB5を通り、B6のハーフミラーで2本になります。右へ曲がった光はC6〜E6を通ってF6の結晶に当たり、まっすぐ進んだ光は盤面の外へ出ます。青は上へ進んでB3〜B1を通り、盤面の外に出ます。' },
      { taps: 'E3の鏡、F3の鏡、F2のプリズム、C2の鏡を1回ずつ回します。', path: 'E6から上へ進んだ白い光は、E5、E4を通ってE3の鏡で右へ曲がり、F3の鏡で上へ曲がってF2のプリズムの底面から入り、分かれます。赤はまっすぐ上ってF1の結晶に当たります。緑は左へ進んでE2、D2を通り、C2の鏡で上へ曲がってC1の結晶に当たります。青は右へ盤面の外に出ます。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. プリズムの右側の太い面（底面）で受けます。プリズムだけをはじめの形にもどすと、白い光は分かれずに1本のまままっすぐ通りぬけ、A4の鏡で下へ曲がってA6の結晶に当たります。しかし白い光では赤い結晶は灯らず、緑の結晶には光が行かないので、2つの結晶はどちらも消えたままです。',
      '2. 4番の盤面のF2のプリズムでは、赤は上へ、緑は左へ、青は右（盤面の外）へ出ます。1番の盤面のA5のプリズムでは、下りてきた光の緑が右へ、青が左（盤面の外）へ進みます。緑は光の進む向きを向いて立った人の左へ進むので、上へ進む光では紙の左へ、下へ進む光では紙の右へ進みます。',
      '3. 1番の盤面の青は、プリズムから左へ出て盤面の外へ行きます。結晶は赤と緑だけで、青はいらないので解けます。4番の盤面でも、青は右へそのまま盤面の外に出ます。',
      '4. まっすぐ下りた光はE5の鏡を通ってF5のプリズムに当たり、左へ曲がった光はD4、C4、B4を通ってA4の鏡で下へ曲がり、A6の白い結晶に当たります。E4をはじめの形にしておくと、曲がった光が右へ出ていってしまうのでA6の白い結晶は消え、プリズムへ行く光は変わらないので、B6の青い結晶だけが灯ります。',
    ],
  },

  'zh-Hans': {
    pageTitle: '三棱镜基础：把白光分成三种颜色的学习单（可打印）',
    navLabel: '可打印学习单：三棱镜基础',
    desc: '在第 3 章的 4 个盘面上，用铅笔追踪白光从三棱镜的底面射入后分成红、绿、蓝的过程，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。',
    level: '小学五、六年级（拓展）',
    meta: '小学五、六年级 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这份学习单用三棱镜把白光分成三种颜色的 4 个盘面做成，包括一张 A4（正反 2 页）和一页给老师用的答案。正面要转动零件，让白光从三棱镜的底面射入，使红、绿、蓝各走各的路；反面思考三棱镜分光的条件、三种颜色前进的方向、用不上的颜色，以及点亮白色结晶的方法。',
      '黑白打印也能做。光的颜色还用图形区分（红 △、绿 □、蓝 ○，白光三个图形都有）。',
      '真实的三棱镜会把光展开成连续的彩色光带，所有颜色都向同一侧偏折，红光偏折得最少，蓝光和紫光最多。游戏把它简化成红、绿、蓝三束，并分成左右两个分支。白光经三棱镜分解成各种色光，对应初中物理八年级“光现象”中光的色散的内容；它所依据的光的反射，对应小学科学“光”的内容。有的盘面会出现半透镜，先做过“把光一分为二”再做会更容易。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：光的色散',

    kicker: 'PRISM 学习单 · 三棱镜基础',
    title: '三棱镜基础',
    subtitle: '把白光分成三种颜色，送到结晶',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '白光从光源（方形盒子）沿小箭头的方向射出。光在碰到东西之前一直沿直线前进。',
      '白光从三棱镜（有一条粗边的三角形）的粗底面射入时，会分成三种颜色：红光沿原来的方向直走，绿光向左，蓝光向右（左右是按面朝光前进方向站立的人来说的）。从其他面射入的光不会分开，照原样穿过去。',
      '镜子、半透镜和三棱镜每转一次，就顺时针转 90 度。结晶和光源不能动。所有结晶（六边形）都照到里面所画颜色的光，就过关了。有的颜色照不到结晶、射出盘面也没关系。',
    ],
    legendH: '图例',
    legend: { white: '白光光源', mirror: '镜子', splitter: '半透镜', prism: '三棱镜', crystal: '结晶', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件，再用铅笔画出从光源到结晶的光路。三棱镜分出的颜色要按颜色分别画。',
    boards: [
      { name: '已经摆对的三棱镜', goal: '用三棱镜把白光分开，点亮红色结晶（△）和绿色结晶（□）。', taps: '转 1 次即可。', hint: '白光从左上角向下走。两个结晶在最下面一行的右侧。三棱镜分出的一种颜色会穿过半透镜继续前进。' },
      { name: '单独留出一束白光', goal: '用白光点亮左下角的白色结晶（△□○）和蓝色结晶（○）。', taps: '转 1 次即可。', hint: '白光从上往下走。白色结晶要照到没有分开的光。蓝光是从三棱镜分出来的。' },
      { name: '把三棱镜转过来', goal: '用白光点亮下方两端的红色结晶（△）和绿色结晶（□）。', taps: '4 个零件各转 1 次即可。', hint: '白光从上往下走。最下面一行的左侧有一片半透镜。先定下红光的去向会比较容易。' },
      { name: '向上走的白光', goal: '用白光点亮最上面一行的绿色结晶（□）和红色结晶（△）。', taps: '4 个零件各转 1 次即可。', hint: '白光从下往上走。结晶在最上面一行，三棱镜在右上方。没有接收蓝光的结晶。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 47、48、50、51 关，属于第 3 章“色散”。',

    page2H: '解三棱镜盘面时怎么想',
    concepts: [
      {
        h: '只有从底面射入才会分开',
        body: '只有白光从粗底面射入时，三棱镜才会把光分成三种颜色。从其他面射入的白光，或本来就有颜色的光，都不会分开，而是直接穿过去。所以，三棱镜前面的镜子从哪一侧把白光送进来很重要。',
        q: '解开的第 3 题中，B4 的三棱镜用哪个面接收向左走的白光？',
        q2: '解开的第 3 题中，如果只把三棱镜转回原来的形状（顶点朝下），白光会怎样？两个结晶会亮吗？',
        lines: 4,
      },
      {
        h: '三种颜色前进的方向',
        body: '分开的光中，红光沿原来的方向直走，绿光和蓝光分向两侧。绿光在面朝光前进方向站立的人的左边，蓝光在右边。所以同一种颜色，会因为光射来的方向不同，在纸上走向不同的方向。',
        q: '解开的第 4 题中，红、绿、蓝光分别从 F2 的三棱镜向纸上的哪边（上、下、左、右）射出？',
        q2: '解开的第 1 题中，绿光和蓝光分别从 A5 的三棱镜往哪边走？用一行字写出绿光的方向和第 4 题不同的原因。',
        lines: 5,
      },
      {
        h: '用不上的颜色可以不要',
        body: '白光从底面射入时，三棱镜总会造出全部三种颜色，但只要每个结晶照到它需要的颜色就能过关。用不上的颜色可以射出盘面，安排光路让它射出去，也是一种解法。',
        q: '解开的第 1 题中，三棱镜造出的蓝光去了哪里？没有蓝色结晶，为什么这一题也能解开？',
        q2: '解开的第 4 题中，蓝光离开三棱镜后去了哪里？',
        lines: 4,
      },
      {
        h: '白色结晶和半透镜',
        body: '白色结晶要照到白光才会亮。经过三棱镜的光都是单一颜色，所以要点亮白色结晶，三种颜色都得照到。在这个盘面里，先在到达三棱镜之前用半透镜分出一束白光会更容易。',
        q: '解开的第 2 题中，E4 的半透镜分出的两束光分别去了哪里？哪一束照到三棱镜？',
        q2: '解开的第 2 题中，如果只把 E4 转回原来的形状，哪个结晶亮，哪个结晶熄灭？',
        lines: 5,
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
      { taps: '把 F5 的镜子转 1 次。三棱镜和其他零件不动。', path: '从 A1 向下的白光经过 A2 到 A4，从 A5 的三棱镜底面射入，分成三种颜色。红光直走，在 A6 的镜子向右转，经过 B6 到 D6，照到 E6 的结晶。绿光向右经过 B5 到 D5，在 E5 的半透镜分成两束：直走的一束在 F5 的镜子向下转，照到 F6 的结晶；向上转的一束经过 E4 到 E1 射出盘面。蓝光向左射出盘面。' },
      { taps: '把 E4 的半透镜转 1 次。其他零件不动。', path: '从 E1 向下的白光经过 E2、E3，在 E4 的半透镜分成两束。向左转的一束经过 D4、C4、B4，在 A4 的镜子向下转，经过 A5，照到 A6 的白色结晶。直着向下的一束在 E5 的镜子向右转，从 F5 的三棱镜底面射入并分开。蓝光向下，在 F6 的镜子向左转，经过 E6 到 C6，照到 B6 的蓝色结晶。红光向右、绿光向上射出盘面。' },
      { taps: '把 C4 的镜子、B4 的三棱镜、A4 的镜子、B6 的半透镜各转 1 次。', path: '从 C1 向下的白光经过 C2、C3，在 C4 的镜子向左转，从 B4 的三棱镜底面射入并分开。红光直着向左，在 A4 的镜子向下转，经过 A5，照到 A6 的结晶。绿光向下经过 B5，在 B6 的半透镜分成两束：向右转的一束经过 C6 到 E6，照到 F6 的结晶；直走的一束射出盘面。蓝光向上经过 B3 到 B1，射出盘面。' },
      { taps: '把 E3 的镜子、F3 的镜子、F2 的三棱镜、C2 的镜子各转 1 次。', path: '从 E6 向上的白光经过 E5、E4，在 E3 的镜子向右转，在 F3 的镜子向上转，从 F2 的三棱镜底面射入并分开。红光直着向上，照到 F1 的结晶。绿光向左经过 E2、D2，在 C2 的镜子向上转，照到 C1 的结晶。蓝光向右射出盘面。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 用三棱镜右侧的粗面（底面）接收。如果只把三棱镜转回原来的形状，白光不会分开，而是作为一束光直接穿过，在 A4 的镜子向下转，照到 A6 的结晶。但白光点不亮红色结晶，绿色结晶也照不到光，所以两个结晶都不亮。',
      '2. 第 4 题 F2 的三棱镜：红光向上，绿光向左，蓝光向右（射出盘面）。第 1 题 A5 的三棱镜：对向下射来的光，绿光向右，蓝光向左（射出盘面）。绿光总是走向面朝光前进方向站立的人的左边，所以向上走的光是纸上的左边，向下走的光是纸上的右边。',
      '3. 第 1 题的蓝光从三棱镜向左射出盘面。结晶只有红色和绿色，用不上蓝光，所以能解开。第 4 题的蓝光也是向右直接射出盘面。',
      '4. 直着向下的一束经过 E5 的镜子照到 F5 的三棱镜；向左转的一束经过 D4、C4、B4，在 A4 的镜子向下转，照到 A6 的白色结晶。如果 E4 保持原来的形状，转弯的那束光会向右射出去，A6 的白色结晶熄灭；射向三棱镜的光不变，所以只有 B6 的蓝色结晶亮着。',
    ],
  },
  es: {
    pageTitle: 'Prisma básico: ficha imprimible para separar la luz blanca en tres colores',
    navLabel: 'Ficha imprimible: Prisma básico',
    desc: 'Ficha imprimible gratuita para seguir a lápiz cómo la luz blanca se separa en rojo, verde y azul al entrar por la base de un prisma, en cuatro tableros del capítulo 3 de PRISM, el juego de puzles de luz de A Driven. Para imprimir en blanco y negro, con solucionario.',
    level: '5.º y 6.º de primaria (ampliación)',
    meta: '5.º y 6.º de primaria · 2 páginas A4 + solucionario de 1 página · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros en los que un prisma separa la luz blanca en tres colores. Tiene una hoja A4 (2 caras) y un solucionario de una página para el profesorado. En el anverso giras piezas para que la luz blanca entre por la base del prisma y el rojo, el verde y el azul sigan cada uno su camino. En el reverso piensas en cuándo se separa la luz en un prisma, hacia dónde va cada color, los colores que no hacen falta y cómo encender un cristal blanco.',
      'Se puede resolver en blanco y negro: cada color de luz también lleva una forma (rojo △, verde □, azul ○, y la luz blanca, las tres).',
      'En un prisma real la luz se abre en una banda continua de colores y todos se desvían hacia el mismo lado: el rojo es el que menos, y el azul y el violeta, los que más. El juego lo simplifica en tres haces, rojo, verde y azul, que siguen recto, a la izquierda y a la derecha. Se relaciona con «la luz y sus propiedades» del 3.er ciclo de primaria (Conocimiento del Medio Natural, Social y Cultural: reflexión, refracción, descomposición de la luz blanca) y con Física y Química de ESO; el reparto en tres haces es un tema de ampliación. Algunos tableros tienen espejos semitransparentes, así que es más fácil si antes has hecho la ficha «Divide la luz en dos».',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Solucionario en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Concepto: la dispersión de la luz',

    kicker: 'Ficha PRISM · Prisma básico',
    title: 'Prisma básico',
    subtitle: 'Separa la luz blanca en tres colores y llévala a los cristales',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz blanca sale de la fuente (el cuadrado) en la dirección de su flechita. Sigue recta hasta que choca con algo.',
      'Si la luz blanca entra en un prisma (el triángulo con un lado grueso) por su base gruesa, se separa en tres colores: el rojo sigue recto, el verde va a la izquierda y el azul a la derecha (izquierda y derecha para alguien que mira hacia donde va la luz). La luz que entra por otro lado no se separa y pasa recta.',
      'Cada toque gira un espejo, un espejo semitransparente o un prisma 90° en el sentido de las agujas del reloj. Cristales y fuentes no se mueven. El tablero está resuelto cuando cada cristal (hexágono) recibe luz del color dibujado dentro. Algunos colores pueden no llegar a ningún cristal o salir del tablero.',
    ],
    legendH: 'Símbolos',
    legend: { white: 'Fuente de luz blanca', mirror: 'Espejo', splitter: 'Espejo semitransparente', prism: 'Prisma', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar y dibuja a lápiz el camino de la luz desde la fuente hasta los cristales. Dibuja aparte cada color que sale del prisma.',
    boards: [
      { name: 'Un prisma que ya está bien', goal: 'Separa la luz blanca con el prisma para encender el cristal rojo (△) y el verde (□).', taps: 'Basta con girar una pieza una vez.', hint: 'La luz blanca baja desde la esquina superior izquierda. Los dos cristales están en la fila de abajo, a la derecha. Uno de los colores del prisma sigue más allá de un espejo semitransparente.' },
      { name: 'Apartar un haz blanco', goal: 'Usa la luz blanca para encender el cristal blanco (△□○) de la esquina inferior izquierda y el azul (○).', taps: 'Basta con girar una pieza una vez.', hint: 'La luz blanca baja desde arriba. Al cristal blanco tiene que llegar luz sin separar. El azul sale del prisma.' },
      { name: 'Girar el prisma a su sitio', goal: 'Usa la luz blanca para encender el cristal rojo (△) y el verde (□) de los dos extremos de abajo.', taps: 'Gira cuatro piezas una vez cada una.', hint: 'La luz blanca baja desde arriba. En la fila de abajo, a la izquierda, hay un espejo semitransparente. Ayuda decidir primero por dónde irá el rojo.' },
      { name: 'Luz blanca hacia arriba', goal: 'Usa la luz blanca para encender el cristal verde (□) y el rojo (△) de la fila de arriba.', taps: 'Gira cuatro piezas una vez cada una.', hint: 'La luz blanca sube desde abajo. Los cristales están en la fila de arriba y el prisma, arriba a la derecha. No hay cristal para el azul.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 47, 48, 50 y 51 de la app PRISM, del capítulo 3, «Disperse» (dispersar).',

    page2H: 'Cómo pensar los tableros con prisma',
    concepts: [
      {
        h: 'Solo se separa si entra por la base',
        body: 'Un prisma solo separa la luz en tres colores si la luz blanca entra por su base gruesa. La luz blanca que entra por otro lado, o la luz que ya tiene color, pasa recta sin separarse. Por eso importa desde qué lado mandan la luz blanca los espejos que hay antes del prisma.',
        q: 'En el tablero 3 resuelto, la luz blanca va hacia la izquierda: ¿por qué lado entra en el prisma B4?',
        q2: 'En el tablero 3 resuelto, si solo devuelves el prisma a su forma inicial (punta hacia abajo), ¿qué le pasa a la luz blanca? ¿Se encienden los dos cristales?',
        lines: 4,
      },
      {
        h: 'Hacia dónde va cada color',
        body: 'De la luz separada, el rojo sigue recto y el verde y el azul se van a los lados: el verde a la izquierda de alguien que mira hacia donde va la luz, y el azul a la derecha. Así, un mismo color puede ir hacia lados distintos en el papel según de dónde venga la luz.',
        q: 'En el tablero 4 resuelto, ¿hacia qué lado del papel (arriba, abajo, izquierda o derecha) sale del prisma F2 cada color: rojo, verde y azul?',
        q2: 'En el tablero 1 resuelto, ¿hacia dónde van el verde y el azul desde el prisma A5? Explica en una línea por qué el verde va a otro lado que en el tablero 4.',
        lines: 5,
      },
      {
        h: 'Los colores que no usas se pueden perder',
        body: 'Si la luz blanca entra por la base, el prisma siempre da los tres colores, pero el tablero se resuelve en cuanto cada cristal recibe el color que necesita. Un color que no usas puede salir del tablero, y elegir un camino que lo saque también es parte de resolverlo.',
        q: 'En el tablero 1 resuelto, ¿adónde va el azul que da el prisma? ¿Por qué se resuelve aunque no haya cristal azul?',
        q2: 'En el tablero 4 resuelto, ¿adónde va el azul después del prisma?',
        lines: 4,
      },
      {
        h: 'Cristal blanco y espejo semitransparente',
        body: 'Un cristal blanco se enciende con luz blanca. La luz que ha pasado por un prisma va de un color en un color, así que tendrían que llegarle los tres. En este tablero es más fácil apartar un haz de luz blanca con un espejo semitransparente antes del prisma.',
        q: 'En el tablero 2 resuelto, ¿adónde va cada uno de los dos haces del espejo semitransparente E4? ¿Cuál llega al prisma?',
        q2: 'En el tablero 2 resuelto, si solo devuelves E4 a su forma inicial, ¿qué cristal se enciende y cuál se apaga?',
        lines: 5,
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
      { taps: 'Gira una vez el espejo F5. Deja el prisma y las demás piezas como están.', path: 'La luz blanca baja desde A1, pasa por A2 a A4 y entra por la base del prisma A5, donde se separa en tres colores. El rojo sigue recto, gira a la derecha en el espejo A6, pasa por B6 a D6 y llega al cristal E6. El verde va a la derecha por B5 a D5 y se divide en el espejo semitransparente E5: el haz que sigue recto baja en el espejo F5 y llega al cristal F6; el que sube pasa por E4 a E1 y sale del tablero. El azul va a la izquierda y sale del tablero.' },
      { taps: 'Gira una vez el espejo semitransparente E4. Deja las demás piezas como están.', path: 'La luz blanca baja desde E1, pasa por E2 y E3 y se divide en el espejo semitransparente E4. El haz que gira a la izquierda pasa por D4, C4 y B4, baja en el espejo A4, pasa por A5 y llega al cristal blanco A6. El que sigue bajando gira a la derecha en el espejo E5 y entra por la base del prisma F5, donde se separa. El azul baja, gira a la izquierda en el espejo F6, pasa por E6 a C6 y llega al cristal azul B6. El rojo va a la derecha y el verde hacia arriba, y los dos salen del tablero.' },
      { taps: 'Gira una vez cada una: el espejo C4, el prisma B4, el espejo A4 y el espejo semitransparente B6.', path: 'La luz blanca baja desde C1, pasa por C2 y C3, gira a la izquierda en el espejo C4 y entra por la base del prisma B4, donde se separa. El rojo sigue recto a la izquierda, baja en el espejo A4, pasa por A5 y llega al cristal A6. El verde baja por B5 y se divide en el espejo semitransparente B6: el haz que gira a la derecha pasa por C6 a E6 y llega al cristal F6; el que sigue recto sale del tablero. El azul sube por B3 a B1 y sale del tablero.' },
      { taps: 'Gira una vez cada una: el espejo E3, el espejo F3, el prisma F2 y el espejo C2.', path: 'La luz blanca sube desde E6, pasa por E5 y E4, gira a la derecha en el espejo E3, sube en el espejo F3 y entra por la base del prisma F2, donde se separa. El rojo sigue recto hacia arriba y llega al cristal F1. El verde va a la izquierda por E2 y D2, sube en el espejo C2 y llega al cristal C1. El azul va a la derecha y sale del tablero.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Por su lado grueso de la derecha (la base). Si solo devuelves el prisma a su forma inicial, la luz blanca no se separa: pasa recta como un solo haz, baja en el espejo A4 y llega al cristal A6. Pero la luz blanca no enciende un cristal rojo y al cristal verde no llega luz, así que los dos se quedan apagados.',
      '2. En el prisma F2 del tablero 4, el rojo sale hacia arriba, el verde a la izquierda y el azul a la derecha (fuera del tablero). En el prisma A5 del tablero 1, con la luz que baja, el verde va a la derecha y el azul a la izquierda (fuera del tablero). El verde va siempre a la izquierda de alguien que mira hacia donde va la luz: si la luz sube, es la izquierda del papel; si baja, la derecha.',
      '3. En el tablero 1, el azul sale del prisma hacia la izquierda y se va del tablero. Se resuelve porque los cristales solo necesitan rojo y verde. En el tablero 4, el azul también sale directamente del tablero por la derecha.',
      '4. El haz que sigue bajando llega al prisma F5 por el espejo E5, y el que gira a la izquierda pasa por D4, C4 y B4, baja en el espejo A4 y llega al cristal blanco A6. Si E4 se queda en su forma inicial, el haz desviado se va hacia la derecha y el cristal blanco A6 se apaga; la luz que va al prisma no cambia, así que solo se enciende el cristal azul B6.',
    ],
  },

  fr: {
    pageTitle: 'Bases du prisme : fiche à imprimer pour séparer la lumière blanche en trois couleurs',
    navLabel: 'Fiche à imprimer : Bases du prisme',
    desc: 'Fiche gratuite à imprimer pour suivre au crayon la lumière blanche qui se sépare en rouge, vert et bleu en entrant par la base d’un prisme, sur quatre plateaux du chapitre 3 de PRISM, le jeu de puzzles de lumière d’A Driven. Pour impression en noir et blanc, avec corrigé.',
    level: 'CM2 et 6e (approfondissement)',
    meta: 'CM2 et 6e · 2 pages A4 + corrigé d’une page · Matériel : un crayon',
    intro: [
      'Une fiche faite de quatre plateaux où un prisme sépare la lumière blanche en trois couleurs. Elle comprend une feuille A4 (recto verso) et un corrigé d’une page pour l’enseignant. Au recto, vous tournez des pièces pour que la lumière blanche entre par la base du prisme et que le rouge, le vert et le bleu suivent chacun leur chemin. Au verso, vous réfléchissez à quand un prisme sépare la lumière, à la direction de chaque couleur, aux couleurs inutiles et à la façon d’allumer un cristal blanc.',
      'Elle se résout en noir et blanc : chaque couleur de lumière porte aussi une forme (rouge △, vert □, bleu ○, et la lumière blanche les trois).',
      'Dans un vrai prisme, la lumière s’étale en une bande continue de couleurs, toutes déviées du même côté : le rouge le moins, le bleu et le violet le plus. Le jeu simplifie cela en trois faisceaux, rouge, vert et bleu, qui vont tout droit, à gauche et à droite. La dispersion de la lumière blanche par un prisme est au programme de seconde (« Ondes et signaux ») : ici, c’est un approfondissement, en lien avec la lumière en « Sciences et technologie » au cycle 3 (propagation rectiligne) et en physique-chimie au cycle 4 (lumière et couleurs). Certains plateaux ont des miroirs semi-réfléchissants : c’est plus facile après la fiche « Diviser la lumière en deux ».',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé expliqué →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : la dispersion de la lumière',

    kicker: 'Fiche PRISM · Bases du prisme',
    title: 'Bases du prisme',
    subtitle: 'Séparer la lumière blanche en trois couleurs et l’envoyer aux cristaux',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière blanche sort de la source (le carré) dans le sens de sa petite flèche. Elle va tout droit jusqu’à ce qu’elle rencontre quelque chose.',
      'Si la lumière blanche entre dans un prisme (le triangle à un côté épais) par sa base épaisse, elle se sépare en trois couleurs : le rouge continue tout droit, le vert part à gauche et le bleu à droite (gauche et droite pour quelqu’un qui regarde dans le sens de la lumière). La lumière qui entre par un autre côté ne se sépare pas et passe tout droit.',
      'Chaque appui tourne un miroir, un miroir semi-réfléchissant ou un prisme de 90° dans le sens des aiguilles d’une montre. Les cristaux et les sources ne bougent pas. Le plateau est résolu quand chaque cristal (hexagone) reçoit la lumière de la couleur dessinée à l’intérieur. Certaines couleurs peuvent n’atteindre aucun cristal ou sortir du plateau.',
    ],
    legendH: 'Symboles',
    legend: { white: 'Source de lumière blanche', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', prism: 'Prisme', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner, puis tracez au crayon le chemin de la lumière de la source jusqu’aux cristaux. Tracez à part chaque couleur qui sort du prisme.',
    boards: [
      { name: 'Un prisme déjà bien placé', goal: 'Séparez la lumière blanche avec le prisme pour allumer le cristal rouge (△) et le cristal vert (□).', taps: 'Il suffit de tourner une pièce une fois.', hint: 'La lumière blanche descend du coin en haut à gauche. Les deux cristaux sont sur la rangée du bas, à droite. Une des couleurs du prisme continue après un miroir semi-réfléchissant.' },
      { name: 'Mettre un faisceau blanc à part', goal: 'Avec la lumière blanche, allumez le cristal blanc (△□○) du coin en bas à gauche et le cristal bleu (○).', taps: 'Il suffit de tourner une pièce une fois.', hint: 'La lumière blanche descend du haut. Le cristal blanc doit recevoir une lumière non séparée. Le bleu sort du prisme.' },
      { name: 'Remettre le prisme dans le bon sens', goal: 'Avec la lumière blanche, allumez le cristal rouge (△) et le cristal vert (□) aux deux bouts de la rangée du bas.', taps: 'Tournez quatre pièces une fois chacune.', hint: 'La lumière blanche descend du haut. Sur la rangée du bas, à gauche, il y a un miroir semi-réfléchissant. Décidez d’abord par où passera le rouge.' },
      { name: 'Une lumière blanche qui monte', goal: 'Avec la lumière blanche, allumez le cristal vert (□) et le cristal rouge (△) de la rangée du haut.', taps: 'Tournez quatre pièces une fois chacune.', hint: 'La lumière blanche monte depuis le bas. Les cristaux sont sur la rangée du haut et le prisme en haut à droite. Il n’y a pas de cristal pour le bleu.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 47, 48, 50 et 51 de l’app PRISM, du chapitre 3, « Disperse » (disperser).',

    page2H: 'Comment raisonner sur les plateaux à prisme',
    concepts: [
      {
        h: 'Il ne sépare que par la base',
        body: 'Un prisme ne sépare la lumière en trois couleurs que si la lumière blanche entre par sa base épaisse. La lumière blanche qui entre par un autre côté, ou une lumière déjà colorée, passe tout droit. Il importe donc de quel côté les miroirs placés avant le prisme envoient la lumière blanche.',
        q: 'Sur le plateau 3 résolu, la lumière blanche va vers la gauche : par quel côté entre-t-elle dans le prisme B4 ?',
        q2: 'Sur le plateau 3 résolu, si l’on remet seulement le prisme dans sa position de départ (pointe vers le bas), que devient la lumière blanche ? Les deux cristaux s’allument-ils ?',
        lines: 4,
      },
      {
        h: 'Où va chaque couleur',
        body: 'Dans la lumière séparée, le rouge continue tout droit, et le vert et le bleu partent sur les côtés : le vert à gauche de quelqu’un qui regarde dans le sens de la lumière, le bleu à droite. Une même couleur peut donc aller d’un côté différent sur la feuille selon d’où vient la lumière.',
        q: 'Sur le plateau 4 résolu, de quel côté de la feuille (haut, bas, gauche ou droite) le rouge, le vert et le bleu sortent-ils du prisme F2 ?',
        q2: 'Sur le plateau 1 résolu, où vont le vert et le bleu à partir du prisme A5 ? En une ligne, expliquez pourquoi le vert ne va pas du même côté que sur le plateau 4.',
        lines: 5,
      },
      {
        h: 'Les couleurs inutiles peuvent se perdre',
        body: 'Quand la lumière blanche entre par la base, le prisme donne toujours les trois couleurs, mais le plateau est résolu dès que chaque cristal reçoit sa couleur. Une couleur inutile peut sortir du plateau, et choisir un chemin qui l’envoie dehors fait aussi partie de la solution.',
        q: 'Sur le plateau 1 résolu, où va le bleu produit par le prisme ? Pourquoi le plateau est-il résolu sans cristal bleu ?',
        q2: 'Sur le plateau 4 résolu, où va le bleu après le prisme ?',
        lines: 4,
      },
      {
        h: 'Cristal blanc et miroir semi-réfléchissant',
        body: 'Un cristal blanc s’allume quand de la lumière blanche l’atteint. Après un prisme, la lumière est d’une seule couleur par faisceau : il faudrait que les trois arrivent. Sur ce plateau, il est plus simple de prélever un faisceau blanc avec un miroir semi-réfléchissant avant le prisme.',
        q: 'Sur le plateau 2 résolu, où vont les deux faisceaux du miroir semi-réfléchissant E4 ? Lequel atteint le prisme ?',
        q2: 'Sur le plateau 2 résolu, si l’on remet seulement E4 dans sa position de départ, quel cristal s’allume et lequel s’éteint ?',
        lines: 5,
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
      { taps: 'Tournez une fois le miroir F5. Laissez le prisme et les autres pièces tels quels.', path: 'La lumière blanche descend de A1, passe par A2 à A4 et entre par la base du prisme A5, où elle se sépare en trois couleurs. Le rouge continue tout droit, tourne à droite sur le miroir A6, passe par B6 à D6 et atteint le cristal E6. Le vert part à droite par B5 à D5 et se divise sur le miroir semi-réfléchissant E5 : le faisceau qui continue tout droit descend sur le miroir F5 et atteint le cristal F6 ; celui qui monte passe par E4 à E1 et sort du plateau. Le bleu part à gauche et sort du plateau.' },
      { taps: 'Tournez une fois le miroir semi-réfléchissant E4. Laissez les autres pièces telles quelles.', path: 'La lumière blanche descend de E1, passe par E2 et E3 et se divise sur le miroir semi-réfléchissant E4. Le faisceau qui tourne à gauche passe par D4, C4 et B4, descend sur le miroir A4, passe par A5 et atteint le cristal blanc A6. Celui qui continue à descendre tourne à droite sur le miroir E5 et entre par la base du prisme F5, où il se sépare. Le bleu descend, tourne à gauche sur le miroir F6, passe par E6 à C6 et atteint le cristal bleu B6. Le rouge part à droite et le vert vers le haut : tous deux sortent du plateau.' },
      { taps: 'Tournez une fois chacun : le miroir C4, le prisme B4, le miroir A4 et le miroir semi-réfléchissant B6.', path: 'La lumière blanche descend de C1, passe par C2 et C3, tourne à gauche sur le miroir C4 et entre par la base du prisme B4, où elle se sépare. Le rouge continue tout droit vers la gauche, descend sur le miroir A4, passe par A5 et atteint le cristal A6. Le vert descend par B5 et se divise sur le miroir semi-réfléchissant B6 : le faisceau qui tourne à droite passe par C6 à E6 et atteint le cristal F6 ; celui qui continue tout droit sort du plateau. Le bleu monte par B3 à B1 et sort du plateau.' },
      { taps: 'Tournez une fois chacun : le miroir E3, le miroir F3, le prisme F2 et le miroir C2.', path: 'La lumière blanche monte de E6, passe par E5 et E4, tourne à droite sur le miroir E3, monte sur le miroir F3 et entre par la base du prisme F2, où elle se sépare. Le rouge continue tout droit vers le haut et atteint le cristal F1. Le vert part à gauche par E2 et D2, monte sur le miroir C2 et atteint le cristal C1. Le bleu part à droite et sort du plateau.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Par son côté épais de droite (la base). Si l’on remet seulement le prisme dans sa position de départ, la lumière blanche ne se sépare pas : elle passe tout droit en un seul faisceau, descend sur le miroir A4 et atteint le cristal A6. Mais la lumière blanche n’allume pas un cristal rouge, et aucune lumière ne va au cristal vert : les deux restent éteints.',
      '2. Au prisme F2 du plateau 4, le rouge sort vers le haut, le vert à gauche et le bleu à droite (hors du plateau). Au prisme A5 du plateau 1, pour la lumière qui descend, le vert va à droite et le bleu à gauche (hors du plateau). Le vert va toujours à gauche de quelqu’un qui regarde dans le sens de la lumière : pour une lumière qui monte, c’est la gauche de la feuille ; pour une lumière qui descend, la droite.',
      '3. Sur le plateau 1, le bleu sort du prisme vers la gauche et quitte le plateau. Le plateau est résolu car les cristaux n’ont besoin que du rouge et du vert. Sur le plateau 4, le bleu sort lui aussi directement du plateau par la droite.',
      '4. Le faisceau qui continue à descendre atteint le prisme F5 en passant par le miroir E5, et celui qui tourne à gauche passe par D4, C4 et B4, descend sur le miroir A4 et atteint le cristal blanc A6. Si E4 reste dans sa position de départ, le faisceau dévié part à droite et le cristal blanc A6 s’éteint ; la lumière qui va au prisme ne change pas, donc seul le cristal bleu B6 s’allume.',
    ],
  },

  id: {
    pageTitle: 'Dasar Prisma: lembar kerja cetak untuk menguraikan cahaya putih menjadi tiga warna',
    navLabel: 'Lembar kerja cetak: Dasar Prisma',
    desc: 'Lembar kerja cetak gratis untuk menelusuri dengan pensil cahaya putih yang terurai menjadi merah, hijau, dan biru saat masuk lewat alas prisma, pada empat papan bab 3 PRISM, permainan teka-teki cahaya dari A Driven. Untuk cetak hitam putih, dengan kunci jawaban.',
    level: 'Kelas 5–6 SD (pengayaan)',
    meta: 'Kelas 5–6 SD · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Lembar kerja dari empat papan tempat prisma menguraikan cahaya putih menjadi tiga warna. Isinya selembar A4 (bolak-balik, 2 halaman) dan kunci jawaban 1 halaman untuk guru. Di halaman depan, kamu memutar kepingan agar cahaya putih masuk lewat alas prisma dan merah, hijau, serta biru masing-masing menempuh jalannya sendiri. Di halaman belakang, kamu memikirkan kapan prisma menguraikan cahaya, ke mana setiap warna pergi, warna yang tidak diperlukan, dan cara menyalakan kristal putih.',
      'Bisa dikerjakan dengan cetakan hitam putih: setiap warna cahaya juga ditandai bentuk (merah △, hijau □, biru ○, dan cahaya putih ketiganya).',
      'Pada prisma sungguhan, cahaya menyebar menjadi pita warna yang bersambung, dan semua warna dibelokkan ke arah yang sama: merah paling sedikit, biru dan ungu paling banyak. Permainan ini menyederhanakannya menjadi tiga berkas, merah, hijau, dan biru, yang lurus, ke kiri, dan ke kanan. Topik ini berkaitan dengan materi cahaya pada IPA SD fase C dan IPA SMP fase D (Kurikulum Merdeka); pembagian menjadi tiga berkas adalah pengayaan. Ada papan dengan cermin setengah tembus, jadi akan lebih mudah jika kamu sudah mengerjakan lembar kerja “Membagi Cahaya Menjadi Dua”.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: dispersi cahaya',

    kicker: 'Lembar kerja PRISM · Dasar prisma',
    title: 'Dasar Prisma',
    subtitle: 'Uraikan cahaya putih menjadi tiga warna dan kirim ke kristal',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya putih keluar dari sumber cahaya (kotak persegi) ke arah panah kecilnya. Cahaya terus lurus sampai menabrak sesuatu.',
      'Jika cahaya putih masuk ke prisma (segitiga dengan satu sisi tebal) lewat alasnya yang tebal, cahaya terurai menjadi tiga warna: merah terus lurus, hijau ke kiri, dan biru ke kanan (kiri dan kanan menurut orang yang menghadap ke arah gerak cahaya). Cahaya yang masuk lewat sisi lain tidak terurai dan lewat lurus.',
      'Setiap ketukan memutar cermin, cermin setengah tembus, atau prisma 90° searah jarum jam. Kristal dan sumber cahaya tidak bergerak. Papan selesai jika setiap kristal (segi enam) menerima cahaya dengan warna yang tergambar di dalamnya. Ada warna yang boleh tidak mengenai kristal mana pun atau keluar dari papan.',
    ],
    legendH: 'Simbol',
    legend: { white: 'Sumber cahaya putih', mirror: 'Cermin', splitter: 'Cermin setengah tembus', prism: 'Prisma', crystal: 'Kristal', r: 'merah', g: 'hijau', b: 'biru' },
    task: 'Lingkari kepingan yang harus diputar, lalu gambar dengan pensil jalan cahaya dari sumber sampai ke kristal. Gambar terpisah setiap warna yang keluar dari prisma.',
    boards: [
      { name: 'Prisma yang sudah tepat', goal: 'Uraikan cahaya putih dengan prisma untuk menyalakan kristal merah (△) dan kristal hijau (□).', taps: 'Cukup putar satu kepingan sekali.', hint: 'Cahaya putih turun dari pojok kiri atas. Kedua kristal ada di baris bawah, di sebelah kanan. Salah satu warna dari prisma terus berjalan melewati cermin setengah tembus.' },
      { name: 'Memisahkan satu berkas putih', goal: 'Pakai cahaya putih untuk menyalakan kristal putih (△□○) di pojok kiri bawah dan kristal biru (○).', taps: 'Cukup putar satu kepingan sekali.', hint: 'Cahaya putih turun dari atas. Kristal putih perlu cahaya yang belum terurai. Biru keluar dari prisma.' },
      { name: 'Memutar prisma ke posisinya', goal: 'Pakai cahaya putih untuk menyalakan kristal merah (△) dan kristal hijau (□) di kedua ujung bawah.', taps: 'Putar empat kepingan, masing-masing sekali.', hint: 'Cahaya putih turun dari atas. Di baris bawah sebelah kiri ada cermin setengah tembus. Lebih mudah jika kamu menentukan dulu jalan untuk merah.' },
      { name: 'Cahaya putih yang naik', goal: 'Pakai cahaya putih untuk menyalakan kristal hijau (□) dan kristal merah (△) di baris atas.', taps: 'Putar empat kepingan, masing-masing sekali.', hint: 'Cahaya putih naik dari bawah. Kristal ada di baris atas dan prisma di kanan atas. Tidak ada kristal untuk biru.' },
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 47, 48, 50, dan 51 di aplikasi PRISM, dari bab 3 “Disperse” (menguraikan).',

    page2H: 'Cara berpikir untuk papan prisma',
    concepts: [
      {
        h: 'Hanya terurai lewat alas',
        body: 'Prisma hanya menguraikan cahaya menjadi tiga warna jika cahaya putih masuk lewat alasnya yang tebal. Cahaya putih yang masuk lewat sisi lain, atau cahaya yang sudah berwarna, lewat lurus tanpa terurai. Karena itu, penting dari arah mana cermin-cermin sebelum prisma mengirim cahaya putih.',
        q: 'Pada papan 3 yang sudah selesai, cahaya putih bergerak ke kiri: lewat sisi mana cahaya itu masuk ke prisma B4?',
        q2: 'Pada papan 3 yang sudah selesai, jika hanya prisma yang dikembalikan ke bentuk awalnya (ujung menghadap ke bawah), apa yang terjadi pada cahaya putih? Apakah kedua kristal menyala?',
        lines: 4,
      },
      {
        h: 'Ke mana setiap warna pergi',
        body: 'Dari cahaya yang terurai, merah terus lurus, sedangkan hijau dan biru pergi ke samping: hijau ke kiri orang yang menghadap ke arah gerak cahaya, biru ke kanan. Jadi, warna yang sama bisa pergi ke arah berbeda di kertas, tergantung dari mana cahaya datang.',
        q: 'Pada papan 4 yang sudah selesai, ke arah mana di kertas (atas, bawah, kiri, atau kanan) merah, hijau, dan biru masing-masing keluar dari prisma F2?',
        q2: 'Pada papan 1 yang sudah selesai, ke mana hijau dan biru pergi dari prisma A5? Jelaskan dalam satu baris mengapa arah hijau berbeda dari papan 4.',
        lines: 5,
      },
      {
        h: 'Warna yang tidak dipakai boleh dibuang',
        body: 'Jika cahaya putih masuk lewat alas, prisma selalu membuat ketiga warna, tetapi papan selesai begitu setiap kristal mendapat warna yang diperlukannya. Warna yang tidak dipakai boleh keluar dari papan, dan memilih jalan yang mengirimnya keluar juga termasuk cara menyelesaikan.',
        q: 'Pada papan 1 yang sudah selesai, ke mana biru yang dibuat prisma pergi? Mengapa papan ini bisa selesai padahal tidak ada kristal biru?',
        q2: 'Pada papan 4 yang sudah selesai, ke mana biru pergi setelah prisma?',
        lines: 4,
      },
      {
        h: 'Kristal putih dan cermin setengah tembus',
        body: 'Kristal putih menyala jika terkena cahaya putih. Cahaya yang sudah melewati prisma hanya satu warna per berkas, jadi kristal putih harus menerima ketiga warna. Di papan ini lebih mudah memisahkan satu berkas cahaya putih dengan cermin setengah tembus sebelum sampai di prisma.',
        q: 'Pada papan 2 yang sudah selesai, ke mana dua berkas dari cermin setengah tembus E4 pergi? Berkas mana yang sampai di prisma?',
        q2: 'Pada papan 2 yang sudah selesai, jika hanya E4 yang dikembalikan ke bentuk awalnya, kristal mana yang menyala dan mana yang padam?',
        lines: 5,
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
      { taps: 'Putar cermin F5 sekali. Biarkan prisma dan kepingan lain seperti semula.', path: 'Cahaya putih turun dari A1, melewati A2 sampai A4, dan masuk lewat alas prisma A5, tempat cahaya terurai menjadi tiga warna. Merah terus lurus, berbelok ke kanan di cermin A6, melewati B6 sampai D6, dan sampai di kristal E6. Hijau ke kanan melewati B5 sampai D5 dan terbagi di cermin setengah tembus E5: berkas yang terus lurus berbelok ke bawah di cermin F5 dan sampai di kristal F6; berkas yang naik melewati E4 sampai E1 dan keluar dari papan. Biru ke kiri dan keluar dari papan.' },
      { taps: 'Putar cermin setengah tembus E4 sekali. Biarkan kepingan lain seperti semula.', path: 'Cahaya putih turun dari E1, melewati E2 dan E3, dan terbagi di cermin setengah tembus E4. Berkas yang berbelok ke kiri melewati D4, C4, dan B4, berbelok ke bawah di cermin A4, melewati A5, dan sampai di kristal putih A6. Berkas yang terus turun berbelok ke kanan di cermin E5 dan masuk lewat alas prisma F5, tempat cahaya terurai. Biru turun, berbelok ke kiri di cermin F6, melewati E6 sampai C6, dan sampai di kristal biru B6. Merah ke kanan dan hijau ke atas, dan keduanya keluar dari papan.' },
      { taps: 'Putar masing-masing sekali: cermin C4, prisma B4, cermin A4, dan cermin setengah tembus B6.', path: 'Cahaya putih turun dari C1, melewati C2 dan C3, berbelok ke kiri di cermin C4, dan masuk lewat alas prisma B4, tempat cahaya terurai. Merah terus lurus ke kiri, berbelok ke bawah di cermin A4, melewati A5, dan sampai di kristal A6. Hijau turun melewati B5 dan terbagi di cermin setengah tembus B6: berkas yang berbelok ke kanan melewati C6 sampai E6 dan sampai di kristal F6; berkas yang terus lurus keluar dari papan. Biru naik melewati B3 sampai B1 dan keluar dari papan.' },
      { taps: 'Putar masing-masing sekali: cermin E3, cermin F3, prisma F2, dan cermin C2.', path: 'Cahaya putih naik dari E6, melewati E5 dan E4, berbelok ke kanan di cermin E3, berbelok ke atas di cermin F3, dan masuk lewat alas prisma F2, tempat cahaya terurai. Merah terus naik dan sampai di kristal F1. Hijau ke kiri melewati E2 dan D2, berbelok ke atas di cermin C2, dan sampai di kristal C1. Biru ke kanan dan keluar dari papan.' },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Lewat sisi tebal di kanan (alasnya). Jika hanya prisma yang dikembalikan ke bentuk awalnya, cahaya putih tidak terurai: cahaya lewat lurus sebagai satu berkas, berbelok ke bawah di cermin A4, dan sampai di kristal A6. Tetapi cahaya putih tidak bisa menyalakan kristal merah, dan tidak ada cahaya yang sampai ke kristal hijau, jadi kedua kristal tetap padam.',
      '2. Di prisma F2 pada papan 4, merah keluar ke atas, hijau ke kiri, dan biru ke kanan (keluar dari papan). Di prisma A5 pada papan 1, untuk cahaya yang turun, hijau ke kanan dan biru ke kiri (keluar dari papan). Hijau selalu pergi ke kiri orang yang menghadap ke arah gerak cahaya: jika cahaya naik, itu kiri kertas; jika cahaya turun, itu kanan kertas.',
      '3. Di papan 1, biru keluar dari prisma ke kiri lalu meninggalkan papan. Papan ini selesai karena kristal hanya perlu merah dan hijau. Di papan 4, biru juga langsung keluar dari papan ke kanan.',
      '4. Berkas yang terus turun sampai di prisma F5 lewat cermin E5, dan berkas yang berbelok ke kiri melewati D4, C4, dan B4, berbelok ke bawah di cermin A4, dan sampai di kristal putih A6. Jika E4 dibiarkan dalam bentuk awalnya, berkas yang dibelokkan pergi ke kanan dan kristal putih A6 padam; cahaya yang menuju prisma tidak berubah, jadi hanya kristal biru B6 yang menyala.',
    ],
  },

  de: {
    pageTitle: 'Prisma-Grundlagen: Arbeitsblatt zum Ausdrucken über die Zerlegung von weißem Licht in drei Farben',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Prisma-Grundlagen',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken: Auf vier Brettern aus Kapitel 3 von PRISM, dem Lichträtsel von A Driven, verfolgst du mit dem Bleistift, wie weißes Licht beim Eintritt durch die Grundseite eines Prismas in Rot, Grün und Blau zerfällt. Für Schwarz-Weiß-Druck, mit Lösungen.',
    level: 'Klasse 5 und 6 (Vertiefung)',
    meta: 'Klasse 5 und 6 · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Ein Arbeitsblatt aus vier Brettern, auf denen ein Prisma weißes Licht in drei Farben zerlegt. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) und einer Lösungsseite für Lehrkräfte. Auf der Vorderseite drehst du Teile so, dass weißes Licht durch die Grundseite ins Prisma fällt und Rot, Grün und Blau jeweils ihren eigenen Weg nehmen. Auf der Rückseite denkst du darüber nach, wann ein Prisma Licht zerlegt, wohin jede Farbe geht, welche Farben du nicht brauchst und wie ein weißer Kristall leuchtet.',
      'Es funktioniert auch in Schwarz-Weiß: Jede Lichtfarbe hat zusätzlich eine Form (Rot △, Grün □, Blau ○, weißes Licht alle drei).',
      'In einem echten Prisma fächert sich das Licht zu einem durchgehenden Farbband auf, und alle Farben werden zur selben Seite gebrochen: Rot am wenigsten, Blau und Violett am stärksten. Das Spiel vereinfacht das zu drei Strahlen, Rot, Grün und Blau, die geradeaus, nach links und nach rechts gehen. Im Lehrplan steht das in Bezug zum Thema Licht im Sachunterricht der Grundschule und zur Optik im Physikunterricht der Sekundarstufe I (je nach Bundesland unterschiedlich); die Aufteilung in drei Strahlen ist eine Vertiefung. Einige Bretter haben halbdurchlässige Spiegel, daher geht es leichter nach dem Arbeitsblatt „Licht in zwei teilen“.',
      'Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven).',
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen mit Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Jedes Prinzip genauer: der Leitfaden für Lehrkräfte',
    learnLink: 'Begriff: Dispersion des Lichts',

    kicker: 'PRISM-Arbeitsblatt · Prisma-Grundlagen',
    title: 'Prisma-Grundlagen',
    subtitle: 'Weißes Licht in drei Farben zerlegen und zu den Kristallen schicken',
    fields: ['Name', 'Klasse', 'Datum'],
    rulesH: 'So wird gespielt',
    rules: [
      'Weißes Licht verlässt die Lichtquelle (das Quadrat) in Richtung ihres kleinen Pfeils. Es läuft geradeaus, bis es auf etwas trifft.',
      'Fällt weißes Licht durch die dicke Grundseite in ein Prisma (das Dreieck mit einer dicken Seite), zerfällt es in drei Farben: Rot läuft geradeaus weiter, Grün nach links und Blau nach rechts (links und rechts aus Sicht von jemandem, der in Laufrichtung des Lichts schaut). Licht, das durch eine andere Seite eintritt, wird nicht zerlegt und läuft geradeaus durch.',
      'Jedes Antippen dreht einen Spiegel, halbdurchlässigen Spiegel oder ein Prisma um 90° im Uhrzeigersinn. Kristalle und Lichtquellen bewegen sich nicht. Das Brett ist gelöst, wenn jeder Kristall (Sechseck) Licht in der Farbe erhält, die in ihm eingezeichnet ist. Manche Farben dürfen alle Kristalle verfehlen oder das Brett verlassen.',
    ],
    legendH: 'Zeichen',
    legend: { white: 'Weißlichtquelle', mirror: 'Spiegel', splitter: 'Halbdurchlässiger Spiegel', prism: 'Prisma', crystal: 'Kristall', r: 'Rot', g: 'Grün', b: 'Blau' },
    task: 'Kreise die Teile ein, die du drehen würdest, und zeichne mit Bleistift den Weg des Lichts von der Quelle bis zu den Kristallen. Zeichne jede Farbe, die das Prisma verlässt, einzeln.',
    boards: [
      { name: 'Ein Prisma, das schon stimmt', goal: 'Zerlege das weiße Licht mit dem Prisma und lass den roten (△) und den grünen Kristall (□) leuchten.', taps: 'Ein Teil einmal drehen genügt.', hint: 'Das weiße Licht kommt aus der Ecke oben links herunter. Beide Kristalle liegen in der unteren Reihe rechts. Eine Farbe aus dem Prisma läuft durch einen halbdurchlässigen Spiegel weiter.' },
      { name: 'Einen Strahl weiß lassen', goal: 'Lass mit dem weißen Licht den weißen Kristall (△□○) in der Ecke unten links und den blauen Kristall (○) leuchten.', taps: 'Ein Teil einmal drehen genügt.', hint: 'Das weiße Licht kommt von oben herunter. Der weiße Kristall braucht unzerlegtes Licht. Blau kommt aus dem Prisma.' },
      { name: 'Das Prisma richtig drehen', goal: 'Lass mit dem weißen Licht den roten (△) und den grünen Kristall (□) an beiden Enden der unteren Reihe leuchten.', taps: 'Drehe vier Teile je einmal.', hint: 'Das weiße Licht kommt von oben herunter. In der unteren Reihe links steht ein halbdurchlässiger Spiegel. Lege am besten zuerst den Weg für Rot fest.' },
      { name: 'Weißes Licht nach oben', goal: 'Lass mit dem weißen Licht den grünen (□) und den roten Kristall (△) in der oberen Reihe leuchten.', taps: 'Drehe vier Teile je einmal.', hint: 'Das weiße Licht läuft von unten nach oben. Die Kristalle liegen in der oberen Reihe, das Prisma oben rechts. Für Blau gibt es keinen Kristall.' },
    ],
    answerLine: 'Gedrehte Felder',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 47, 48, 50 und 51 der PRISM-App, aus Kapitel 3 „Disperse“ (zerstreuen).',

    page2H: 'So denkst du über Prisma-Bretter nach',
    concepts: [
      {
        h: 'Zerlegt wird nur durch die Grundseite',
        body: 'Ein Prisma zerlegt Licht nur dann in drei Farben, wenn weißes Licht durch seine dicke Grundseite eintritt. Weißes Licht, das durch eine andere Seite kommt, oder Licht, das schon eine Farbe hat, läuft geradeaus durch. Deshalb ist wichtig, von welcher Seite die Spiegel vor dem Prisma das weiße Licht schicken.',
        q: 'Auf dem gelösten Brett 3 läuft das weiße Licht nach links: Durch welche Seite tritt es in das Prisma B4 ein?',
        q2: 'Was passiert auf dem gelösten Brett 3 mit dem weißen Licht, wenn nur das Prisma in seine Anfangsform (Spitze nach unten) zurückgedreht wird? Leuchten beide Kristalle?',
        lines: 4,
      },
      {
        h: 'Wohin jede Farbe geht',
        body: 'Vom zerlegten Licht läuft Rot geradeaus weiter, Grün und Blau gehen zu den Seiten: Grün nach links aus Sicht von jemandem, der in Laufrichtung des Lichts schaut, Blau nach rechts. So kann dieselbe Farbe auf dem Blatt in verschiedene Richtungen gehen, je nachdem, woher das Licht kommt.',
        q: 'In welche Richtung auf dem Blatt (oben, unten, links oder rechts) verlassen Rot, Grün und Blau auf dem gelösten Brett 4 jeweils das Prisma F2?',
        q2: 'Wohin gehen auf dem gelösten Brett 1 Grün und Blau vom Prisma A5 aus? Erkläre in einer Zeile, warum Grün anders geht als auf Brett 4.',
        lines: 5,
      },
      {
        h: 'Unnötige Farben dürfen verloren gehen',
        body: 'Tritt weißes Licht durch die Grundseite ein, erzeugt das Prisma immer alle drei Farben, aber das Brett ist gelöst, sobald jeder Kristall seine Farbe bekommt. Eine Farbe, die du nicht brauchst, darf das Brett verlassen, und einen Weg zu wählen, der sie hinausschickt, gehört auch zum Lösen.',
        q: 'Wohin geht auf dem gelösten Brett 1 das Blau aus dem Prisma? Warum ist das Brett ohne blauen Kristall lösbar?',
        q2: 'Wohin geht auf dem gelösten Brett 4 das Blau nach dem Prisma?',
        lines: 4,
      },
      {
        h: 'Weißer Kristall und halbdurchlässiger Spiegel',
        body: 'Ein weißer Kristall leuchtet, wenn weißes Licht ihn erreicht. Nach einem Prisma hat jeder Strahl nur eine Farbe, also müssten alle drei ankommen. Auf diesem Brett ist es einfacher, vor dem Prisma mit einem halbdurchlässigen Spiegel einen weißen Strahl abzuzweigen.',
        q: 'Wohin gehen auf dem gelösten Brett 2 die beiden Strahlen vom halbdurchlässigen Spiegel E4? Welcher erreicht das Prisma?',
        q2: 'Welcher Kristall leuchtet auf dem gelösten Brett 2 und welcher erlischt, wenn nur E4 in seine Anfangsform zurückgedreht wird?',
        lines: 5,
      },
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Scanne mit der Handykamera und spiele im Browser das tägliche Lichträtsel, jeden Tag neu. Manche Bretter haben Prismen.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Prismen sind ein Vertiefungsthema, in Bezug zum Thema Licht in Sachunterricht und Physik (Sekundarstufe I).',
    license: 'CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Das Licht in den Lösungsbildern',
    beamLegend: { white: 'Weiß', r: 'Rot', g: 'Grün', b: 'Blau', tap: 'Anzahl der Drehungen' },
    answers: [
      { taps: 'Drehe den Spiegel F5 einmal. Lass das Prisma und die übrigen Teile, wie sie sind.', path: 'Das weiße Licht läuft von A1 nach unten durch A2 bis A4 und tritt durch die Grundseite in das Prisma A5 ein, wo es in drei Farben zerfällt. Rot läuft geradeaus, biegt am Spiegel A6 nach rechts ab, läuft durch B6 bis D6 und erreicht den Kristall E6. Grün läuft nach rechts durch B5 bis D5 und teilt sich am halbdurchlässigen Spiegel E5: Der gerade Strahl biegt am Spiegel F5 nach unten ab und erreicht den Kristall F6; der Strahl nach oben läuft durch E4 bis E1 und verlässt das Brett. Blau läuft nach links und verlässt das Brett.' },
      { taps: 'Drehe den halbdurchlässigen Spiegel E4 einmal. Lass die übrigen Teile, wie sie sind.', path: 'Das weiße Licht läuft von E1 nach unten durch E2 und E3 und teilt sich am halbdurchlässigen Spiegel E4. Der Strahl nach links läuft durch D4, C4 und B4, biegt am Spiegel A4 nach unten ab, läuft durch A5 und erreicht den weißen Kristall A6. Der Strahl, der weiter nach unten läuft, biegt am Spiegel E5 nach rechts ab und tritt durch die Grundseite in das Prisma F5 ein, wo er zerfällt. Blau läuft nach unten, biegt am Spiegel F6 nach links ab, läuft durch E6 bis C6 und erreicht den blauen Kristall B6. Rot läuft nach rechts, Grün nach oben, und beide verlassen das Brett.' },
      { taps: 'Drehe je einmal: den Spiegel C4, das Prisma B4, den Spiegel A4 und den halbdurchlässigen Spiegel B6.', path: 'Das weiße Licht läuft von C1 nach unten durch C2 und C3, biegt am Spiegel C4 nach links ab und tritt durch die Grundseite in das Prisma B4 ein, wo es zerfällt. Rot läuft geradeaus nach links, biegt am Spiegel A4 nach unten ab, läuft durch A5 und erreicht den Kristall A6. Grün läuft nach unten durch B5 und teilt sich am halbdurchlässigen Spiegel B6: Der Strahl nach rechts läuft durch C6 bis E6 und erreicht den Kristall F6; der gerade Strahl verlässt das Brett. Blau läuft nach oben durch B3 bis B1 und verlässt das Brett.' },
      { taps: 'Drehe je einmal: den Spiegel E3, den Spiegel F3, das Prisma F2 und den Spiegel C2.', path: 'Das weiße Licht läuft von E6 nach oben durch E5 und E4, biegt am Spiegel E3 nach rechts und am Spiegel F3 nach oben ab und tritt durch die Grundseite in das Prisma F2 ein, wo es zerfällt. Rot läuft geradeaus nach oben und erreicht den Kristall F1. Grün läuft nach links durch E2 und D2, biegt am Spiegel C2 nach oben ab und erreicht den Kristall C1. Blau läuft nach rechts und verlässt das Brett.' },
    ],
    conceptAnswersH: 'Lösungen der Rückseite',
    conceptAnswers: [
      '1. Durch seine dicke Seite rechts (die Grundseite). Wird nur das Prisma in seine Anfangsform zurückgedreht, zerfällt das weiße Licht nicht: Es läuft als ein Strahl geradeaus durch, biegt am Spiegel A4 nach unten ab und erreicht den Kristall A6. Weißes Licht kann aber keinen roten Kristall leuchten lassen, und zum grünen Kristall kommt kein Licht: Beide bleiben dunkel.',
      '2. Am Prisma F2 von Brett 4 geht Rot nach oben, Grün nach links und Blau nach rechts (vom Brett). Am Prisma A5 von Brett 1 geht beim Licht, das nach unten läuft, Grün nach rechts und Blau nach links (vom Brett). Grün geht immer nach links aus Sicht von jemandem, der in Laufrichtung des Lichts schaut: Läuft das Licht nach oben, ist das links auf dem Blatt; läuft es nach unten, rechts.',
      '3. Auf Brett 1 verlässt Blau das Prisma nach links und dann das Brett. Das Brett ist lösbar, weil die Kristalle nur Rot und Grün brauchen. Auf Brett 4 verlässt Blau das Brett ebenfalls direkt nach rechts.',
      '4. Der Strahl, der weiter nach unten läuft, erreicht über den Spiegel E5 das Prisma F5, und der Strahl nach links läuft durch D4, C4 und B4, biegt am Spiegel A4 nach unten ab und erreicht den weißen Kristall A6. Bleibt E4 in seiner Anfangsform, läuft der abgelenkte Strahl nach rechts weg und der weiße Kristall A6 erlischt; das Licht zum Prisma ändert sich nicht, also leuchtet nur der blaue Kristall B6.',
    ],
  },

  'pt-BR': {
    pageTitle: 'Prisma básico: atividade para imprimir sobre separar a luz branca em três cores',
    navLabel: 'Atividade para imprimir: Prisma básico',
    desc: 'Atividade gratuita para imprimir em que você segue a lápis como a luz branca se separa em vermelho, verde e azul ao entrar pela base de um prisma, em quatro tabuleiros do capítulo 3 de PRISM, o jogo de quebra-cabeças de luz da A Driven. Para imprimir em preto e branco, com gabarito.',
    level: '5º e 6º ano (aprofundamento)',
    meta: '5º e 6º ano · 2 páginas A4 + gabarito de 1 página · Material: um lápis',
    intro: [
      'Atividade feita com quatro tabuleiros em que um prisma separa a luz branca em três cores. Tem uma folha A4 (frente e verso) e um gabarito de uma página para o professor. Na frente, você gira peças para que a luz branca entre pela base do prisma e o vermelho, o verde e o azul sigam cada um seu caminho. No verso, você pensa em quando o prisma separa a luz, para onde vai cada cor, nas cores que não são necessárias e em como acender um cristal branco.',
      'Dá para resolver em preto e branco: cada cor de luz também tem uma forma (vermelho △, verde □, azul ○, e a luz branca, as três).',
      'Num prisma de verdade, a luz se abre numa faixa contínua de cores, e todas se desviam para o mesmo lado: o vermelho é o que menos se desvia, e o azul e o violeta, os que mais. O jogo simplifica isso em três feixes, vermelho, verde e azul, que seguem reto, para a esquerda e para a direita. O tema se relaciona com os conteúdos sobre luz de Ciências nos anos iniciais e finais do Ensino Fundamental (BNCC); a divisão em três feixes é um aprofundamento. Alguns tabuleiros têm espelhos semitransparentes, então fica mais fácil se você já fez a atividade “Dividir a luz em dois”.',
      'Publicada com licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).',
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver respostas e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Cada princípio em detalhe: guia para professores',
    learnLink: 'Conceito: a dispersão da luz',

    kicker: 'Atividade PRISM · Prisma básico',
    title: 'Prisma básico',
    subtitle: 'Separe a luz branca em três cores e leve-a aos cristais',
    fields: ['Nome', 'Turma', 'Data'],
    rulesH: 'Como jogar',
    rules: [
      'A luz branca sai da fonte de luz (o quadrado) na direção da setinha. Ela segue reto até encontrar alguma coisa.',
      'Se a luz branca entra num prisma (o triângulo com um lado grosso) pela base grossa, ela se separa em três cores: o vermelho segue reto, o verde vai para a esquerda e o azul para a direita (esquerda e direita para quem olha para onde a luz vai). A luz que entra por outro lado não se separa e passa reto.',
      'Cada toque gira um espelho, um espelho semitransparente ou um prisma 90° no sentido horário. Cristais e fontes não se movem. O tabuleiro está resolvido quando cada cristal (hexágono) recebe luz da cor desenhada dentro dele. Algumas cores podem não chegar a nenhum cristal ou sair do tabuleiro.',
    ],
    legendH: 'Símbolos',
    legend: { white: 'Fonte de luz branca', mirror: 'Espelho', splitter: 'Espelho semitransparente', prism: 'Prisma', crystal: 'Cristal', r: 'vermelho', g: 'verde', b: 'azul' },
    task: 'Circule as peças que precisam girar e desenhe a lápis o caminho da luz da fonte até os cristais. Desenhe separadamente cada cor que sai do prisma.',
    boards: [
      { name: 'Um prisma que já está certo', goal: 'Separe a luz branca com o prisma para acender o cristal vermelho (△) e o verde (□).', taps: 'Basta girar uma peça uma vez.', hint: 'A luz branca desce do canto superior esquerdo. Os dois cristais estão na fileira de baixo, à direita. Uma das cores do prisma continua passando por um espelho semitransparente.' },
      { name: 'Separar um feixe branco', goal: 'Use a luz branca para acender o cristal branco (△□○) do canto inferior esquerdo e o azul (○).', taps: 'Basta girar uma peça uma vez.', hint: 'A luz branca desce de cima. O cristal branco precisa de luz que não foi separada. O azul sai do prisma.' },
      { name: 'Girar o prisma para o lugar certo', goal: 'Use a luz branca para acender o cristal vermelho (△) e o verde (□) nas duas pontas de baixo.', taps: 'Gire quatro peças, uma vez cada.', hint: 'A luz branca desce de cima. Na fileira de baixo, à esquerda, há um espelho semitransparente. Ajuda decidir primeiro por onde vai o vermelho.' },
      { name: 'Luz branca subindo', goal: 'Use a luz branca para acender o cristal verde (□) e o vermelho (△) da fileira de cima.', taps: 'Gire quatro peças, uma vez cada.', hint: 'A luz branca sobe de baixo. Os cristais estão na fileira de cima e o prisma, em cima à direita. Não há cristal para o azul.' },
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 47, 48, 50 e 51 do app PRISM, do capítulo 3, “Disperse” (dispersar).',

    page2H: 'Como pensar nos tabuleiros com prisma',
    concepts: [
      {
        h: 'Só se separa se entrar pela base',
        body: 'Um prisma só separa a luz em três cores se a luz branca entrar pela sua base grossa. A luz branca que entra por outro lado, ou a luz que já tem cor, passa reto sem se separar. Por isso importa de que lado os espelhos antes do prisma mandam a luz branca.',
        q: 'No tabuleiro 3 resolvido, a luz branca vai para a esquerda: por qual lado ela entra no prisma B4?',
        q2: 'No tabuleiro 3 resolvido, se você só voltar o prisma à forma inicial (ponta para baixo), o que acontece com a luz branca? Os dois cristais acendem?',
        lines: 4,
      },
      {
        h: 'Para onde vai cada cor',
        body: 'Da luz separada, o vermelho segue reto, e o verde e o azul vão para os lados: o verde para a esquerda de quem olha para onde a luz vai, e o azul para a direita. Assim, uma mesma cor pode ir para lados diferentes no papel, dependendo de onde vem a luz.',
        q: 'No tabuleiro 4 resolvido, para que lado do papel (cima, baixo, esquerda ou direita) sai do prisma F2 cada cor: vermelho, verde e azul?',
        q2: 'No tabuleiro 1 resolvido, para onde vão o verde e o azul a partir do prisma A5? Explique em uma linha por que o verde vai para outro lado que no tabuleiro 4.',
        lines: 5,
      },
      {
        h: 'As cores que você não usa podem se perder',
        body: 'Se a luz branca entra pela base, o prisma sempre dá as três cores, mas o tabuleiro se resolve assim que cada cristal recebe a cor de que precisa. Uma cor que você não usa pode sair do tabuleiro, e escolher um caminho que a mande para fora também faz parte da solução.',
        q: 'No tabuleiro 1 resolvido, para onde vai o azul que o prisma produz? Por que ele se resolve mesmo sem cristal azul?',
        q2: 'No tabuleiro 4 resolvido, para onde vai o azul depois do prisma?',
        lines: 4,
      },
      {
        h: 'Cristal branco e espelho semitransparente',
        body: 'Um cristal branco acende com luz branca. Depois de um prisma, cada feixe tem uma só cor, então as três teriam de chegar. Neste tabuleiro é mais fácil separar um feixe de luz branca com um espelho semitransparente antes do prisma.',
        q: 'No tabuleiro 2 resolvido, para onde vai cada um dos dois feixes do espelho semitransparente E4? Qual chega ao prisma?',
        q2: 'No tabuleiro 2 resolvido, se você só voltar E4 à forma inicial, que cristal acende e qual se apaga?',
        lines: 5,
      },
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, novo todo dia. Há tabuleiros com prismas.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Os prismas são um tema de aprofundamento, ligado ao estudo da luz em Ciências no Ensino Fundamental (BNCC).',
    license: 'CC BY-NC 4.0: você pode compartilhar e adaptar sem fins comerciais, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Respostas e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nos desenhos das respostas',
    beamLegend: { white: 'branca', r: 'vermelho', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gire uma vez o espelho F5. Deixe o prisma e as outras peças como estão.', path: 'A luz branca desce a partir de A1, passa por A2 a A4 e entra pela base do prisma A5, onde se separa em três cores. O vermelho segue reto, vira à direita no espelho A6, passa por B6 a D6 e chega ao cristal E6. O verde vai para a direita por B5 a D5 e se divide no espelho semitransparente E5: o feixe que segue reto desce no espelho F5 e chega ao cristal F6; o que sobe passa por E4 a E1 e sai do tabuleiro. O azul vai para a esquerda e sai do tabuleiro.' },
      { taps: 'Gire uma vez o espelho semitransparente E4. Deixe as outras peças como estão.', path: 'A luz branca desce a partir de E1, passa por E2 e E3 e se divide no espelho semitransparente E4. O feixe que vira à esquerda passa por D4, C4 e B4, desce no espelho A4, passa por A5 e chega ao cristal branco A6. O que continua descendo vira à direita no espelho E5 e entra pela base do prisma F5, onde se separa. O azul desce, vira à esquerda no espelho F6, passa por E6 a C6 e chega ao cristal azul B6. O vermelho vai para a direita e o verde para cima, e os dois saem do tabuleiro.' },
      { taps: 'Gire uma vez cada: o espelho C4, o prisma B4, o espelho A4 e o espelho semitransparente B6.', path: 'A luz branca desce a partir de C1, passa por C2 e C3, vira à esquerda no espelho C4 e entra pela base do prisma B4, onde se separa. O vermelho segue reto para a esquerda, desce no espelho A4, passa por A5 e chega ao cristal A6. O verde desce por B5 e se divide no espelho semitransparente B6: o feixe que vira à direita passa por C6 a E6 e chega ao cristal F6; o que segue reto sai do tabuleiro. O azul sobe por B3 a B1 e sai do tabuleiro.' },
      { taps: 'Gire uma vez cada: o espelho E3, o espelho F3, o prisma F2 e o espelho C2.', path: 'A luz branca sobe a partir de E6, passa por E5 e E4, vira à direita no espelho E3, sobe no espelho F3 e entra pela base do prisma F2, onde se separa. O vermelho segue reto para cima e chega ao cristal F1. O verde vai para a esquerda por E2 e D2, sobe no espelho C2 e chega ao cristal C1. O azul vai para a direita e sai do tabuleiro.' },
    ],
    conceptAnswersH: 'Respostas do verso',
    conceptAnswers: [
      '1. Pelo lado grosso da direita (a base). Se você só voltar o prisma à forma inicial, a luz branca não se separa: passa reto como um único feixe, desce no espelho A4 e chega ao cristal A6. Mas a luz branca não acende um cristal vermelho, e nenhuma luz chega ao cristal verde, então os dois ficam apagados.',
      '2. No prisma F2 do tabuleiro 4, o vermelho sai para cima, o verde para a esquerda e o azul para a direita (para fora do tabuleiro). No prisma A5 do tabuleiro 1, com a luz que desce, o verde vai para a direita e o azul para a esquerda (para fora do tabuleiro). O verde vai sempre para a esquerda de quem olha para onde a luz vai: se a luz sobe, é a esquerda do papel; se desce, a direita.',
      '3. No tabuleiro 1, o azul sai do prisma para a esquerda e deixa o tabuleiro. Ele se resolve porque os cristais só precisam de vermelho e verde. No tabuleiro 4, o azul também sai direto do tabuleiro pela direita.',
      '4. O feixe que continua descendo chega ao prisma F5 pelo espelho E5, e o que vira à esquerda passa por D4, C4 e B4, desce no espelho A4 e chega ao cristal branco A6. Se E4 ficar na forma inicial, o feixe desviado vai para a direita e o cristal branco A6 se apaga; a luz que vai ao prisma não muda, então só o cristal azul B6 acende.',
    ],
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
