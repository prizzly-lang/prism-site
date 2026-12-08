/**
 * 학습지 A10 「빛의 합성 기초」(`/worksheets/light-mixing-basics/`)의 판과 아홉 언어(ko·en·ja·zh-Hans·es·fr·id·de·pt-BR) 문구.
 * 시리즈 A(챕터 연습)의 열째 장: 4챕터 「혼합」(빛의 합성) 기초. 그리는 쪽은 `worksheet-page.mjs`.
 * `worksheet-page.mjs`는 `text`에 있는 언어마다 페이지를 만든다(`wsLangsOf`, `worksheetsIn`).
 *
 * ## 판
 * 앱 91, 93, 94, 95번 판(4챕터, par 1·2·5·5, 모두 6×6, 광원은 모두 빨강·초록·파랑 중 한 색). 92번은 path-of-light가 써서 뺐다.
 * prism 저장소 `tools/make-worksheet-boards.ts --sheet light-mixing-basics --site ../prism-site`가 판 그림을 그리고 정답이
 * 하나뿐인지(countSolutions), 탭 합이 par와 같은지(solve) 다시 확인한다. 아래 길은 엔진(`src/engine/beam.ts`)의 규칙대로 탭을
 * 적용해 칸별로 빛을 따라가 적었다(scratch의 추적 스크립트, 2026-12-08). 「처음 판」은 아무것도 안 돌린 판,
 * 「풀린 판」은 정답 탭을 모두 적용한 판.
 * 규칙(`beam.ts`): 빛줄기는 공중에서 섞이지 않고, 결정(`case 'crystal'`)에서만 닿은 색의 비트를 OR로 쌓는다(빨강 1, 초록 2,
 * 파랑 4: 노랑 3, 자홍 5, 청록 6, 흰색 7). 결과가 그려진 색과 정확히 같을 때만 켜진다. 거울 rot 0 「/」, rot 1 「\」.
 * 반투명 거울은 곧게 가는 줄기와 꺾이는 줄기를 같은 색으로 낸다. 광원·결정·벽에 닿은 빛은 거기서 끝난다.
 * (주의: 편집장 지시문의 「같은 칸에서 만나 섞임」과 달리 엔진은 결정에서만 합친다. 개념 페이지 light-mixing과 같다.)
 *   91번(par 1, 오른쪽 F5에서 왼쪽으로 빨강, 왼쪽 A5에서 오른쪽으로 파랑, 결정 D5 자홍·F2 파랑): 처음 판에서도 D5는 켜져 있다
 *         (빨강이 E5를 지나 오고, 파랑이 B5, C5 반투명 거울을 곧게 지나 온다). C5 반투명 거울 「/」가 파랑을 위로 꺾어 C4 거울 「\」로
 *         보내는데, 이 거울이 왼쪽으로 꺾어 A4에서 판 밖. 돌리는 것은 C4 한 번(「\」→「/」). 풀린 판: 위로 꺾인 파랑이 C4에서
 *         오른쪽으로, D4 거울 「/」에서 위로, D3을 지나 D2 거울 「/」에서 오른쪽으로, E2를 지나 F2 결정.
 *         뒷면 확인(엔진): C5를 한 번 더 돌리면 파랑의 곧은 줄기는 D5에 그대로 닿아 D5는 켜지고, 꺾이는 줄기는 아래 C6에서 판 밖이라
 *         F2는 아무것도 못 받아 꺼진다.
 *   93번(par 2, 위 C1에서 아래로 빨강, 아래 C6에서 위로 초록, 결정 A2 노랑·F3 빨강): C3 거울 「\」(안 돌림)가 위에서 온 빨강을
 *         오른쪽으로, 아래에서 온 초록을 왼쪽으로 꺾는다. 처음 판에서 F3은 켜져 있다(빨강이 D3, E3 반투명 거울을 곧게 지나 온다).
 *         E3 「\」는 빨강의 꺾이는 줄기를 아래 E6으로, A3 거울 「/」는 초록을 아래 A6으로 보내 판 밖. 돌리는 것은 E3, A3 한 번씩.
 *         풀린 판: E3 「/」에서 위로 꺾인 빨강이 E2 거울 「\」(안 돌림)에서 왼쪽으로, D2, C2(위의 빨강이 아래로 지나는 칸과 가로지름),
 *         B2를 지나 A2 결정. 초록은 B3을 지나 A3 「\」에서 위로 A2 결정. A2는 빨강+초록=노랑.
 *         뒷면 확인(엔진): E3만 처음 모양이면 A2는 초록만 받아 꺼지고(빨강은 아래 E6에서 판 밖) F3은 켜져 있다. A3만 처음 모양이면
 *         A2는 빨강만 받아 꺼진다(초록은 아래 A6에서 판 밖).
 *   94번(par 5, 위 C1에서 아래로 초록, 아래 C6에서 위로 파랑, 결정 D5·F5 청록): 처음 판에서는 두 결정 모두 아무것도 못 받는다.
 *         C3 반투명 거울 「\」(안 돌림)가 초록을 곧게(아래 C4 거울로)와 오른쪽(D3 거울로)으로 가른다. 돌리는 것은 C4(「\」→「/」),
 *         D4 반투명 거울(「/」→「\」), D3, E4, E5(「/」→「\」) 한 번씩. 풀린 판: 곧게 내려간 초록은 C4 「/」에서 왼쪽으로 B4, A4에서
 *         판 밖(쓰지 않음). 오른쪽 갈래는 D3 「\」에서 아래로 D4 반투명 거울에서 둘이 되어 곧게 D5 결정, 꺾여 오른쪽 E4 「\」에서 아래로,
 *         E5 「\」에서 오른쪽으로 F5 결정. 파랑은 C5를 지나 C4 「/」에서 오른쪽으로 D4 반투명 거울(초록과 같은 거울)에서 둘이 되어
 *         꺾인 갈래는 아래로 D5, 곧게 간 갈래는 E4, E5를 거쳐 F5. C4 거울은 위에서 온 초록과 아래에서 온 파랑을 함께 맡는다.
 *         D5·F5 모두 초록+파랑=청록.
 *         뒷면 확인(엔진): C4만 처음 모양이면 파랑은 왼쪽 A4에서 판 밖이라 D5·F5는 초록만 받아 둘 다 꺼진다. D3만 처음 모양이면 초록이
 *         위로 가 D1에서 판 밖이라 두 결정 모두 파랑만 받는다. E4 또는 E5만 처음 모양이면 F5는 아무것도 못 받고 D5는 켜져 있다
 *         (E5만 처음 모양이면 E5가 왼쪽으로 꺾어 두 색이 D5로 간다). D4만 처음 모양이면 D5는 초록만, F5는 파랑만 받는다.
 *   95번(par 5, 위 E1에서 아래로 초록, 오른쪽 아래 F6에서 위로 빨강, 결정 E3 노랑·C1 빨강): 처음 판에서 E3은 초록만 받는다. 빨강은
 *         F4 거울 「/」에서 오른쪽으로 꺾여 판 밖. 돌리는 것은 F4(「/」→「\」), E4(「\」→「/」), E5, D5, C5(반투명 거울 「\」「/」「/」 →
 *         각각 한 번). 풀린 판: 빨강이 F5를 지나 F4에서 왼쪽으로, E4 「/」에서 아래로(첫 번째), E5 반투명 거울에서 둘이 된다.
 *         곧게 내려간 갈래는 E6에서 판 밖, 꺾인 갈래는 왼쪽 D5 반투명 거울에서 또 둘이 된다. 위로 꺾인 갈래는 D4 거울 「/」(안 돌림)에서
 *         오른쪽으로, E4 「/」에서 위로(두 번째) E3 결정(초록+빨강=노랑). 곧게 간 갈래는 C5 반투명 거울에서 또 둘이 되어 곧게 가는 갈래는
 *         B5, A5에서 판 밖, 위로 꺾인 갈래는 C4, C3, C2를 지나 C1 결정.
 *         뒷면 확인(엔진): E4만 처음 모양이면 빨강이 E4에서 바로 위로 꺾여 E3에 닿아 E3은 켜지지만(초록+빨강) C1은 아무것도 못 받아 꺼진다.
 *         F4만 처음 모양이면 빨강이 판 밖으로 나가 E3은 초록만 받아 꺼지고 C1도 꺼진다. D5만 처음 모양이면 위로 꺾인 갈래가 아래 D6에서
 *         판 밖이라 E3이 꺼진다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절 표)
 * 빛의 합성: 한국 2022 개정 중학교 [9과10-03], NGSS 없음, 영국 없음(표 그대로). 바탕이 되는 반사는 같은 표의 초5~6 [6과02-02].
 * 반투명 거울은 표에서 교과 밖 심화. 영어판은 NGSS·영국에 이름이 없다고만 쓰고 대응 표준을 지어내지 않는다.
 * 물감 섞기(감산)와 빛 섞기(가산)는 구분하고, 게임이 켜짐/꺼짐 세 색만 쓰고 밝기를 따지지 않는 단순화임을 밝힌다.
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 「계정」. 굴절·렌즈(게임이 다루지 않는다). 원뿔세포·화면 점 같은 개념 페이지(learn/light-mixing.mjs)의 설명과 실험은
 * 되풀이하지 않았다. 문장은 앞 학습지와 learn/light-mixing.mjs와 겹치지 않게 새로 썼다. 「푸는 방법」 구조, 과제 문장 구조,
 * QR, 라이선스 문장은 공통 틀. QR은 체험판에 4챕터가 없어서 오늘의 퍼즐(`/daily/`)로 간다.
 * 2026-12-08: 사용자 요청(「빈 페이지 채워」)으로 ja·zh-Hans·es·fr을 더했다(용어·교육과정 문장은 prism-basics·learn/light-mixing과 같게).
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 es·fr처럼 「이어진다」 수준(인도네시아
 *   Kurikulum Merdeka IPA SMP fase D·SD fase C, 독일 Sek. I 물리 광학·Sachunterricht(주마다 다름), 브라질 BNCC Ciências anos
 *   finais·iniciais, 스킬 코드는 쓰지 않음). 챕터 이름은 es·fr처럼 화면 이름 「Mix」에 뜻을 붙였다.
 */

const BOARDS = [
  { id: 91, chapter: 4, taps: { C4: 1 } },
  { id: 93, chapter: 4, taps: { E3: 1, A3: 1 } },
  { id: 94, chapter: 4, taps: { C4: 1, D4: 1, D3: 1, E4: 1, E5: 1 } },
  { id: 95, chapter: 4, taps: { F4: 1, E4: 1, E5: 1, D5: 1, C5: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '빛의 합성 기초: 색이 다른 빛을 한 결정에서 만나게 하는 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 빛의 합성 기초',
    desc: '빨강·초록·파랑 빛이 한 결정에 함께 닿으면 노랑·자홍·청록이 되는 것을, 4챕터 판 네 개에서 연필로 따라가 보는 무료 인쇄용 학습지입니다. 에이드리븐의 광학 퍼즐 게임 PRISM의 판들입니다. 흑백 인쇄용, 정답지 포함.',
    level: '중학교 (초등 5~6학년도 가능)',
    meta: '중학교 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '서로 다른 색의 빛을 한 결정으로 보내 노랑, 자홍(마젠타), 청록(시안)을 만드는 4챕터 판 네 개로 만든 학습지입니다. A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에서는 빨강과 파랑이 마주 보고 오는 판, 빨강과 초록이 서로 다른 길로 와 노랑이 되는 판, 초록과 파랑을 청록 결정 둘에 함께 보내는 판, 이미 초록이 닿은 결정에 빨강을 더하는 판을 풉니다. 뒷면에서는 빛 섞기와 물감 섞기의 차이, 한 색만 모자랄 때 결정이 어떻게 되는지, 반투명 거울로 한 색을 두 결정에 보내는 법, 한 거울을 두 번 쓰는 길을 생각해 봅니다.',
      '흑백으로 인쇄해도 풀 수 있습니다. 빛의 색은 도형으로도 표시되어 있습니다(빨강 △, 초록 □, 파랑 ○). 결정에는 받아야 할 색의 도형이 모두 그려져 있어서, 노란 결정은 △□, 자홍 결정은 △○, 청록 결정은 □○입니다.',
      '물감은 색을 섞을 때마다 빛을 더 흡수해 어두워지지만, 빛은 색을 더할 때 더 많은 빛이 눈에 들어옵니다. 이 게임은 그 가운데 빛 쪽만 쓰고, 빨강·초록·파랑 세 빛이 있거나 없거나 둘 중 하나로 다룹니다(밝기는 따지지 않습니다). 빛의 합성은 중학교([9과10-03] 관련)에서 배우고, 바탕이 되는 빛의 반사는 초등 5~6학년([6과02-02] 관련)에서 배웁니다. 반투명 거울은 교과 밖 심화입니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 합성',

    kicker: 'PRISM 학습지 · 빛의 합성 기초',
    title: '빛의 합성 기초',
    subtitle: '색이 다른 빛을 한 결정에서 만나게 하기',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(작은 화살표가 달린 네모 상자)에서 색이 있는 빛이 화살표 쪽으로 나갑니다. 빛은 무언가에 닿을 때까지 곧게 가고, 엇갈려 지나가는 빛줄기끼리는 서로 영향을 주지 않습니다. 광원이나 결정에 닿은 빛은 거기서 끝납니다.',
      '거울은 빛을 90도 꺾고, 반투명 거울(선이 두 줄인 조각)은 같은 색의 두 줄기, 곧게 가는 줄기와 꺾이는 줄기로 나눕니다. 거울과 반투명 거울은 한 번 돌릴 때마다 시계 방향으로 90도 돌아가고, 광원과 결정은 움직이지 않습니다.',
      '이 게임에서는 서로 다른 색의 빛이 같은 결정에 함께 닿을 때 합쳐집니다(빨강+초록=노랑, 빨강+파랑=자홍, 초록+파랑=청록). 결정(육각형)은 그려진 색과 똑같은 색의 빛이 닿을 때만 켜집니다. 색이 모자라거나 다른 색이 더 닿아도 켜지지 않습니다. 쓰지 않는 빛은 판 밖으로 나가도 괜찮습니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', splitter: '반투명 거울', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고(여러 번 돌리는 조각은 횟수도 적고), 광원에서 결정까지 빛의 길을 연필로 그리세요. 반투명 거울에서 나뉜 줄기는 두 줄기를 모두 그립니다.',
    boards: [
      { name: '마주 보고 오는 두 빛', goal: '빨간 빛(△)과 파란 빛(○)으로 아래에서 둘째 줄의 자홍 결정(△○)과 오른쪽 끝 줄 위에서 둘째 칸의 파란 결정(○)을 밝히세요.', taps: '한 번 돌리면 됩니다.', hint: '두 빛은 아래에서 둘째 줄에서 서로 마주 보고 나아갑니다. 자홍 결정은 돌리기 전에도 이미 켜져 있습니다. 반투명 거울에서 위로 꺾인 파랑이 어디로 가는지 따라가 보세요.' },
      { name: '위아래에서 온 두 빛', goal: '빨간 빛(△)과 초록 빛(□)으로 왼쪽 끝 줄 위에서 둘째 칸의 노란 결정(△□)과 오른쪽 끝 줄 위에서 셋째 칸의 빨간 결정(△)을 밝히세요.', taps: '두 번 돌리면 됩니다.', hint: '두 빛은 C열에서 위와 아래로 마주 보고 나아가다 C열 거울에서 서로 반대쪽으로 꺾입니다. 빨간 결정은 처음부터 켜져 있습니다. 노란 결정에는 빨강과 초록이 서로 다른 길로 와야 합니다.' },
      { name: '두 색을 두 결정에', goal: '초록 빛(□)과 파란 빛(○)으로 아래쪽 청록 결정(□○) 두 개를 모두 밝히세요.', taps: '조각 다섯 개를 한 번씩 돌립니다.', hint: '두 빛은 C열의 맨 위와 맨 아래에서 서로 마주 봅니다. 두 청록 결정 모두에 초록과 파랑이 함께 닿아야 합니다. 쓰지 않는 빛은 판 밖으로 나갑니다.' },
      { name: '초록에 빨강 보태기', goal: '초록 빛(□)과 빨간 빛(△)으로 위에서 셋째 줄 오른쪽에서 둘째 칸의 노란 결정(△□)과 맨 윗줄 왼쪽에서 셋째 칸의 빨간 결정(△)을 밝히세요.', taps: '조각 다섯 개를 한 번씩 돌립니다.', hint: '초록 빛은 맨 윗줄에서 노란 결정 위로 내려와 이미 닿아 있습니다. 빨강은 오른쪽 아래 구석에서 올라옵니다. 반투명 거울 셋은 모두 아래에서 둘째 줄에 있습니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 91, 93, 94, 95번 판입니다. 4챕터 「혼합」의 판들입니다.',

    page2H: '빛의 합성을 생각해 보기',
    page2Note: '풀린 판은 앞면을 푼 뒤의 판, 처음 판은 아무것도 돌리기 전의 판입니다.',
    concepts: [
      {
        h: '빛은 색을 더하며 섞인다',
        body: '물감은 색이 빛을 빼앗아 가며 섞이는 쪽이고, 빛은 색이 더해지며 섞이는 쪽입니다. 빨강 빛과 초록 빛이 함께 눈에 들어오면 노랑으로 보입니다. 게임에서는 이 섞임이 결정 위에서 일어나는 것으로 단순하게 만들어, 결정에 닿은 색을 모아 봅니다.',
        q: '풀린 2번 판에서 A2 노란 결정에는 어떤 색 두 줄기가 닿나요? 각각 어느 쪽에서 오나요?',
        q2: '빨강과 파랑이 합쳐지면 어떤 색이고, 그 결정에는 어떤 도형이 그려져 있나요? 초록과 파랑이 합쳐진 색은 어느 판에 나오나요?',
        lines: 6,
      },
      {
        h: '모자라면 켜지지 않는다',
        body: '결정은 그려진 색 가운데 하나만 닿아도 켜지는 것이 아니라, 모든 색이 닿아야 켜집니다. 한 색이 길을 잘못 들어 다른 데로 가 버리면 그 결정은 꺼진 채로 남습니다.',
        q: '풀린 3번 판에서 C4 거울만 처음 판 모양으로 되돌리면 D5와 F5 결정에는 각각 어떤 색이 닿나요? 켜질까요?',
        q2: '풀린 2번 판에서 E3 반투명 거울만 처음 판 모양으로 되돌리면 A2와 F3 결정은 어떻게 되나요?',
        lines: 6,
      },
      {
        h: '한 색을 두 결정에',
        body: '반투명 거울에 닿은 색 빛은 같은 색 두 갈래가 됩니다. 한 줄기가 결정 두 곳을 켜는 데 쓰일 수 있고, 거울 한 장이 두 색을 각각 나누어 줄 때도 있습니다.',
        q: '풀린 3번 판에서 D4 반투명 거울에는 어떤 색 빛이 닿나요? 그 색마다 갈라진 두 갈래는 각각 어느 결정에 닿나요?',
        q2: '풀린 1번 판에서 C5 반투명 거울만 한 번 더 돌리면 D5와 F2 결정에는 각각 어떤 색이 닿나요? 어느 결정이 켜질까요?',
        lines: 6,
      },
      {
        h: '한 거울을 두 번 쓴다',
        body: '같은 거울에 빛이 두 번 닿을 수 있습니다. 한 번은 왼쪽에서, 한 번은 오른쪽에서 닿으면 거울 모양 하나로 서로 다른 쪽으로 꺾입니다. 그래서 거울을 돌릴 때는 그 거울을 지나는 모든 길을 함께 따져야 합니다.',
        q: '풀린 4번 판에서 빨강은 E4 거울에 몇 번 닿나요? 각각 어느 쪽에서 와서 어느 쪽으로 꺾이나요?',
        q2: '풀린 4번 판에서 E4 거울만 처음 판 모양으로 되돌리면 E3과 C1 결정에는 각각 어떤 색이 닿나요? 켜지는 결정은 어느 것인가요?',
        lines: 6,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 매일 새로 나오는 세 판의 오늘의 빛 퍼즐을 브라우저에서 바로 풀어 볼 수 있습니다. 색이 다른 빛을 섞는 판도 나옵니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '빛의 합성은 중학교([9과10-03] 관련), 바탕이 되는 반사는 초등 5~6학년([6과02-02] 관련)에서 배웁니다. 반투명 거울은 교과 밖 심화입니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'C4 거울을 한 번 돌립니다. C5 반투명 거울과 D4, D2 거울은 그대로 둡니다.', path: 'F5에서 왼쪽으로 간 빨강은 E5를 지나 D5 결정에 닿습니다. A5에서 오른쪽으로 간 파랑은 B5를 지나 C5 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 D5 결정에 닿아 빨강과 합쳐 자홍이 됩니다(처음 판에서도 D5는 켜져 있습니다). 위로 꺾인 갈래는 C4 거울에서 오른쪽으로 꺾여(처음 판에서는 왼쪽으로 꺾여 A4에서 판 밖으로 나갔습니다) D4 거울에서 위로, D3을 지나 D2 거울에서 오른쪽으로 꺾이고 E2를 지나 F2 파란 결정에 닿습니다.' },
      { taps: 'E3 반투명 거울과 A3 거울을 한 번씩 돌립니다. C3, E2 거울은 그대로 둡니다.', path: 'C1에서 아래로 간 빨강은 C2를 지나 C3 거울에서 오른쪽으로 꺾여 D3을 지나 E3 반투명 거울에서 둘이 됩니다. 곧게 간 갈래는 F3 빨간 결정에 닿습니다(처음 판에서도 켜져 있습니다). 위로 꺾인 갈래는 E2 거울에서 왼쪽으로 꺾여 D2, C2(위에서 내려오는 빨강과 가로지름), B2를 지나 A2 결정에 닿습니다. C6에서 위로 간 초록은 C5, C4를 지나 C3 거울(빨강이 쓴 거울의 반대쪽 면)에서 왼쪽으로 꺾여 B3을 지나 A3 거울에서 위로 꺾여 A2 결정에 닿습니다. A2에는 빨강과 초록이 닿아 노랑입니다.' },
      { taps: 'C4 거울, D4 반투명 거울, D3 거울, E4 거울, E5 거울을 한 번씩 돌립니다. C3 반투명 거울은 그대로 둡니다.', path: 'C1에서 아래로 간 초록은 C2를 지나 C3 반투명 거울에서 둘이 됩니다. 곧게 내려간 갈래는 C4 거울에서 왼쪽으로 꺾여 B4, A4에서 판 밖으로 나갑니다. 오른쪽으로 꺾인 갈래는 D3 거울에서 아래로 꺾여 D4 반투명 거울에서 둘이 됩니다. 곧게 내려간 갈래는 D5 결정에, 오른쪽으로 꺾인 갈래는 E4 거울에서 아래로, E5 거울에서 오른쪽으로 꺾여 F5 결정에 닿습니다. C6에서 위로 간 파랑은 C5를 지나 C4 거울(초록이 쓴 거울의 반대쪽 면)에서 오른쪽으로 꺾여 D4 반투명 거울에서 둘이 됩니다. 아래로 꺾인 갈래는 D5 결정에, 곧게 간 갈래는 E4, E5 거울을 거쳐 F5 결정에 닿습니다. 두 결정 모두 초록과 파랑이 닿아 청록입니다.' },
      { taps: 'F4 거울, E4 거울, E5, D5, C5 반투명 거울을 한 번씩 돌립니다. D4 거울은 그대로 둡니다.', path: 'E1에서 아래로 간 초록은 E2를 지나 E3 노란 결정에 닿습니다(처음 판부터 그렇습니다). F6에서 위로 간 빨강은 F5를 지나 F4 거울에서 왼쪽으로 꺾이고, E4 거울에서 아래로 꺾여 E5 반투명 거울에서 둘이 됩니다. 곧게 내려간 갈래는 E6에서 판 밖으로 나갑니다. 왼쪽으로 꺾인 갈래는 D5 반투명 거울에서 또 둘이 됩니다. 위로 꺾인 갈래는 D4 거울에서 오른쪽으로 꺾이고 E4 거울(두 번째)에서 위로 꺾여 E3 결정에 닿아, 초록과 합쳐 노랑이 됩니다. 곧게 간 갈래는 C5 반투명 거울에서 또 둘이 됩니다. 위로 꺾인 갈래는 C4, C3, C2를 지나 C1 빨간 결정에 닿고, 곧게 간 갈래는 B5, A5에서 판 밖으로 나갑니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 빨강과 초록입니다. 빨강은 B2 쪽, 곧 오른쪽에서 왼쪽으로 와서 닿고, 초록은 A3 거울에서 위로 꺾여 아래쪽에서 올라와 닿습니다. 빨강과 파랑은 자홍이고 결정에는 △○가 그려져 있습니다(1번 판의 D5). 초록과 파랑이 합쳐진 청록(□○)은 3번 판에 나옵니다.',
      '2. D5와 F5 모두 초록만 닿아 켜지지 않습니다. 파랑은 C4 거울이 왼쪽으로 꺾어 A4에서 판 밖으로 나가기 때문입니다. 2번 판에서 E3만 되돌리면 빨강의 꺾이는 줄기가 아래 E6에서 판 밖으로 나가 A2에는 초록만 닿습니다. A2는 꺼지고, F3은 빨강이 그대로 닿아 켜져 있습니다.',
      '3. 초록과 파랑 두 색이 한 번씩 닿습니다. 초록은 위에서 내려와 곧게 D5로, 꺾여서 E4, E5 거울을 거쳐 F5로 갑니다. 파랑은 왼쪽에서 와서 곧게 E4, E5를 거쳐 F5로, 꺾여서 아래 D5로 갑니다. 그래서 두 결정 모두 초록과 파랑이 닿습니다. 1번 판에서 C5만 한 번 더 돌리면 파랑의 곧은 줄기는 D5에 그대로 닿아 D5는 자홍으로 켜져 있습니다. 꺾이는 줄기는 아래로 C6에서 판 밖으로 나가 F2에는 아무 빛도 닿지 않아 꺼집니다.',
      '4. 두 번 닿습니다. 먼저 F4 거울에서 왼쪽으로 꺾여 오는 빨강이 오른쪽에서 닿아 아래로 꺾입니다. 나중에 D4 거울에서 오른쪽으로 꺾여 오는 빨강이 왼쪽에서 닿아 위로 꺾입니다. E4만 처음 판 모양으로 되돌리면 F4에서 온 빨강이 E4에서 곧바로 위로 꺾여 E3에 닿습니다. E3은 초록과 빨강으로 켜지지만, 아래로 가는 빨강이 없어서 C1에는 아무 빛도 닿지 않아 꺼집니다.',
    ],
  },

  en: {
    pageTitle: 'Light Mixing Basics: bringing different colors of light together on one crystal (printable worksheet)',
    navLabel: 'Printable worksheet: Light Mixing Basics',
    desc: 'A free printable worksheet with four chapter 4 boards of PRISM, a light puzzle by A Driven, where students trace red, green and blue light to the same crystal to make yellow, magenta and cyan. Black and white, with an answer key.',
    level: 'Middle school (younger students can try)',
    meta: 'Middle school · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'A worksheet built from four chapter 4 boards where beams of different colors have to reach one crystal and make yellow, magenta or cyan. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, students solve a board where red and blue approach each other head on, one where red and green come by different routes to make yellow, one that sends green and blue to two cyan crystals together, and one that adds red to a crystal green already reaches. On the back, they think about how mixing light differs from mixing paint, what happens to a crystal when one color is missing, how a beam splitter can send one color to two crystals, and a route that uses one mirror twice.',
      'It works on a black and white printer: every color of light is also marked with a shape (red △, green □, blue ○). Each crystal shows the shapes of all the colors it needs, so a yellow crystal is △□, a magenta crystal △○ and a cyan crystal □○.',
      'Mixing paints absorbs more and more light, while adding colored lights sends more light to the eye. The game uses only the light side of this, and treats red, green and blue as either on or off (brightness does not matter). Korea’s 2022 middle school science curriculum covers the mixing of light, and the reflection behind it is taught in upper elementary science. The US NGSS and England’s KS3 do not name the topic on its own. Beam splitters are an extension topic.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: mixing colored light',

    kicker: 'PRISM worksheet · Light mixing basics',
    title: 'Light Mixing Basics',
    subtitle: 'Bring different colors of light together on one crystal',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Colored light leaves each source (the box with a small arrow) the way the arrow points and goes straight until it meets something. Crossing beams do not disturb each other. Light that reaches a source or a crystal ends there.',
      'A mirror bends light 90 degrees. A beam splitter (the piece drawn with two lines) makes two beams of the same color, one going straight on and one bent. Each tap turns a mirror or beam splitter 90 degrees clockwise. Sources and crystals never move.',
      'In this game, different colors of light combine when they reach the same crystal (red + green = yellow, red + blue = magenta, green + blue = cyan). A crystal (hexagon) lights only when exactly the colors drawn inside it arrive. A missing color, or an extra one, keeps it dark. Light you do not need may leave the board.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', splitter: 'Beam splitter', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces to turn (write the number of turns if more than one) and draw the light from the sources to the crystals in pencil. At a beam splitter, draw both beams.',
    boards: [
      { name: 'Two beams head on', goal: 'Use the red light (△) and blue light (○) to light the magenta crystal (△○) on the second row from the bottom and the blue crystal (○) second from the top in the right-hand column.', taps: 'One tap.', hint: 'The two beams travel toward each other along the second row from the bottom. The magenta crystal is already lit before you turn anything. Follow the blue beam that the beam splitter bends upward.' },
      { name: 'Beams from above and below', goal: 'Use the red light (△) and green light (□) to light the yellow crystal (△□) second from the top in the left-hand column and the red crystal (△) third from the top in the right-hand column.', taps: 'Two taps.', hint: 'The two beams travel toward each other in column C, one down and one up, and the mirror in column C bends them opposite ways. The red crystal is already lit. The yellow crystal needs red and green to arrive by different routes.' },
      { name: 'Two colors, two crystals', goal: 'Use the green light (□) and blue light (○) to light both cyan crystals (□○) near the bottom.', taps: 'Five pieces, once each.', hint: 'The two beams face each other from the top and bottom of column C. Both cyan crystals need green and blue together. Light you do not use leaves the board.' },
      { name: 'Adding red to green', goal: 'Use the green light (□) and red light (△) to light the yellow crystal (△□) on the third row, second from the right, and the red crystal (△) third from the left on the top row.', taps: 'Five pieces, once each.', hint: 'The green beam comes down from the top row and already reaches the yellow crystal. The red beam rises from the bottom right corner. All three beam splitters are on the second row from the bottom.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 91, 93, 94 and 95 of the PRISM app, from chapter 4 “Mixing”.',

    page2H: 'Thinking about mixing light',
    page2Note: 'Solved board = the board after you solve the front page. Starting board = before you turn anything.',
    concepts: [
      {
        h: 'Light mixes by adding colors',
        body: 'Paint mixes by colors taking light away, but light mixes by colors adding together. When red and green light enter the eye together, you see yellow. The game simplifies this so that the mixing happens on the crystal, and you collect the colors that reach it.',
        q: 'On the solved board 2, which two colors reach the yellow crystal at A2? Which way does each come from?',
        q2: 'What color do red and blue make together, and which shapes are drawn on that crystal? On which board does the color made by green and blue appear?',
        lines: 6,
      },
      {
        h: 'A missing color keeps it dark',
        body: 'A crystal does not light when just one of its colors arrives; all of them have to. If one color takes the wrong route and goes somewhere else, the crystal stays dark.',
        q: 'On the solved board 3, if only the mirror in C4 is put back to its starting shape, what colors reach the crystals at D5 and F5? Do they light?',
        q2: 'On the solved board 2, if only the beam splitter in E3 is put back to its starting shape, what happens to the crystals at A2 and F3?',
        lines: 6,
      },
      {
        h: 'One color, two crystals',
        body: 'Colored light that hits a beam splitter becomes two branches of that same color. One beam can end up lighting two crystals, and one splitter can divide two different colors in turn.',
        q: 'On the solved board 3, which colors of light reach the beam splitter in D4? For each color, where do the two beams made there go?',
        q2: 'On the solved board 1, if only the beam splitter in C5 is turned one more time, what colors reach the crystals at D5 and F2? Which crystal lights?',
        lines: 6,
      },
      {
        h: 'One mirror used twice',
        body: 'Light can reach the same mirror twice. If it arrives once from the left and once from the right, the same mirror shape bends the two beams different ways. So when you turn a mirror, you have to check every route that passes it.',
        q: 'On the solved board 4, how many times does the red reach the mirror in E4? Which way does each beam come from, and which way is it bent?',
        q2: 'On the solved board 4, if only the mirror in E4 is put back to its starting shape, what colors reach the crystals at E3 and C1? Which crystal lights?',
        lines: 6,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play the daily light puzzle, a new set of three every day, right in the browser. Some boards mix different colors of light.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Mixing light is in Korea’s 2022 middle school science curriculum, and the reflection behind it in upper elementary. Beam splitters are an extension topic.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the mirror in C4 once. Leave the beam splitter in C5 and the mirrors in D4 and D2 as they are.', path: 'Red from F5 goes left past E5 and reaches the crystal at D5. Blue from A5 goes right past B5 to the beam splitter in C5, where it splits. The straight beam reaches D5 and joins the red to make magenta (D5 is already lit on the starting board). The beam bent up turns right at the mirror in C4 (on the starting board it turned left and left the board at A4), turns up at the mirror in D4, passes D3, turns right at the mirror in D2, passes E2 and reaches the blue crystal at F2.' },
      { taps: 'Turn the beam splitter in E3 and the mirror in A3 once each. Leave the mirrors in C3 and E2 as they are.', path: 'Red from C1 goes down past C2, turns right at the mirror in C3, passes D3 and splits at the beam splitter in E3. The straight beam reaches the red crystal at F3 (already lit on the starting board). The beam bent up turns left at the mirror in E2, passes D2, C2 (crossing the red coming down), and B2, and reaches A2. Green from C6 goes up past C5 and C4, turns left at the mirror in C3 (the other face of the mirror the red used), passes B3, turns up at the mirror in A3 and reaches A2. A2 gets red and green, which makes yellow.' },
      { taps: 'Turn the mirrors in C4, D3, E4 and E5 and the beam splitter in D4 once each. Leave the beam splitter in C3 as it is.', path: 'Green from C1 goes down past C2 and splits at the beam splitter in C3. The straight beam turns left at the mirror in C4 and leaves the board at A4 after B4. The beam bent right turns down at the mirror in D3 and splits at the beam splitter in D4. Its straight beam reaches the crystal at D5, and its bent beam turns down at the mirror in E4, right at the mirror in E5 and reaches the crystal at F5. Blue from C6 goes up past C5, turns right at the mirror in C4 (the other face of the mirror the green used) and splits at D4. The beam bent down reaches D5, and the straight beam goes by way of the mirrors in E4 and E5 to F5. Both crystals get green and blue, which makes cyan.' },
      { taps: 'Turn the mirrors in F4 and E4 and the beam splitters in E5, D5 and C5 once each. Leave the mirror in D4 as it is.', path: 'Green from E1 goes down past E2 and reaches the yellow crystal at E3 (it does from the starting board). Red from F6 goes up past F5, turns left at the mirror in F4, turns down at the mirror in E4 and splits at the beam splitter in E5. The straight beam leaves the board at E6. The beam bent left splits again at the beam splitter in D5. The beam bent up turns right at the mirror in D4 and up at the mirror in E4 (its second time there) and reaches E3, where it joins the green to make yellow. The straight beam splits once more at the beam splitter in C5: the beam bent up passes C4, C3 and C2 and reaches the red crystal at C1, and the straight beam leaves the board at A5 after B5.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. Red and green. The red arrives from the right along row 2, and the green is bent up at the mirror in A3 and arrives from below. Red and blue make magenta, and its crystal shows △○ (D5 on board 1). Green and blue make cyan (□○), which appears on board 3.',
      '2. Both D5 and F5 get only green, so neither lights. The mirror in C4 would bend the blue to the left, and it would leave the board at A4. On board 2, with only E3 put back, the bent red beam goes down and leaves the board at E6, so A2 gets only green. A2 stays dark, and F3 still gets its red and stays lit.',
      '3. Green and blue, one beam of each. The green comes down and goes straight to D5, and the bent part goes by way of the mirrors in E4 and E5 to F5. The blue comes from the left, and its straight part goes by way of E4 and E5 to F5, and the bent part goes down to D5. So both crystals get green and blue. On board 1, if C5 is turned once more, the straight part of the blue still reaches D5, which stays lit as magenta. The bent part goes down and leaves the board at C6, so F2 gets no light and goes dark.',
      '4. Twice. First the red bent left at F4 reaches the mirror from the right and is bent down. Later the red bent right at D4 reaches the mirror from the left and is bent up. With only E4 put back, the red from F4 is bent straight up to E3. E3 lights with green and red, but no red goes down, so C1 gets no light and stays dark.',
    ],
  },

  ja: {
    pageTitle: '光の混色基礎：色のちがう光を1つの結晶で出会わせる学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：光の混色基礎',
    desc: '赤・緑・青の光が1つの結晶にいっしょに当たると黄・マゼンタ・シアンになるようすを、第4章の4つの盤面で鉛筆でたどる無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。',
    level: '中学生（小学5・6年も可）',
    meta: '中学生 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      'ちがう色の光を1つの結晶へ送り、黄、マゼンタ、シアンをつくる第4章の4つの盤面でつくった学習プリントです。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、赤と青が向かい合って進む盤面、赤と緑が別々の道から来て黄になる盤面、緑と青を2つのシアンの結晶にいっしょに送る盤面、すでに緑が当たっている結晶に赤を足す盤面を解きます。裏では、光を混ぜることと絵の具を混ぜることのちがい、1色だけ足りないと結晶がどうなるか、ハーフミラーで1色を2つの結晶へ送る方法、1枚の鏡を2回使う道について考えます。',
      '白黒で印刷しても解けます。光の色は図形でも区別できます（赤△、緑□、青○）。結晶には受けるべき色の図形がすべてかかれていて、黄の結晶は△□、マゼンタの結晶は△○、シアンの結晶は□○です。',
      '絵の具は色を混ぜるほど光を多く吸収して暗くなりますが、光は色を足すほど多くの光が目に入ります。このゲームはそのうち光の側だけを使い、赤・緑・青の3つの光をあるかないかのどちらかとしてあつかいます（明るさは考えません）。光の混色は中学校1年「光と音」の光の性質につながる発展的な内容で、もとになる光の反射は小学校3年「光と音の性質」につながります。ハーフミラーは発展です。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：光の混色',

    kicker: 'PRISM学習プリント · 光の混色基礎',
    title: '光の混色基礎',
    subtitle: '色のちがう光を1つの結晶で出会わせる',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（小さな矢印のついた四角い箱）から、色のついた光が矢印の向きに出ます。光は何かに当たるまでまっすぐ進み、交差する光どうしはおたがいに影響しません。光源や結晶に当たった光はそこで終わります。',
      '鏡は光を90度曲げ、ハーフミラー（線が2本のピース）は光を同じ色の2本、まっすぐ進む光と曲がる光に分けます。鏡とハーフミラーは1回回すごとに時計回りに90度回ります。光源と結晶は動きません。',
      'このゲームでは、ちがう色の光が同じ結晶にいっしょに当たると混ざります（赤＋緑＝黄、赤＋青＝マゼンタ、緑＋青＝シアン）。結晶（六角形）は、かかれた色とまったく同じ色の光が当たったときだけ灯ります。色が足りなくても、ほかの色が余分に当たっても灯りません。使わない光は盤面の外へ出てもかまいません。',
    ],
    legendH: '記号',
    legend: { source: '光源', mirror: '鏡', splitter: 'ハーフミラー', crystal: '結晶', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み（何回も回すピースは回数も書き）、光源から結晶までの光の道を鉛筆でかきましょう。ハーフミラーで分かれた光は、2本ともかきます。',
    boards: [
      { name: '向かい合って進む2つの光', goal: '赤い光（△）と青い光（○）で、下から2行目のマゼンタの結晶（△○）と、右はしの列の上から2番目の青い結晶（○）を灯しましょう。', taps: '1回回せば解けます。', hint: '2つの光は下から2行目を向かい合って進みます。マゼンタの結晶は、回す前からもう灯っています。ハーフミラーで上へ曲がった青がどこへ行くか、たどってみましょう。' },
      { name: '上と下から来る2つの光', goal: '赤い光（△）と緑の光（□）で、左はしの列の上から2番目の黄の結晶（△□）と、右はしの列の上から3番目の赤い結晶（△）を灯しましょう。', taps: '2回回せば解けます。', hint: '2つの光はC列を上と下から向かい合って進み、C列の鏡でおたがいに反対側へ曲がります。赤い結晶ははじめから灯っています。黄の結晶には、赤と緑が別々の道から来なければなりません。' },
      { name: '2つの色を2つの結晶へ', goal: '緑の光（□）と青い光（○）で、下のほうのシアンの結晶（□○）を2つとも灯しましょう。', taps: 'ピース5つを1回ずつ回せば解けます。', hint: '2つの光はC列のいちばん上といちばん下から向かい合っています。2つのシアンの結晶のどちらにも、緑と青がいっしょに当たらなければなりません。使わない光は盤面の外へ出ます。' },
      { name: '緑に赤を足す', goal: '緑の光（□）と赤い光（△）で、上から3行目の右から2番目の黄の結晶（△□）と、いちばん上の行の左から3番目の赤い結晶（△）を灯しましょう。', taps: 'ピース5つを1回ずつ回せば解けます。', hint: '緑の光はいちばん上の行から黄の結晶へ下りてきて、もう当たっています。赤は右下のすみから上ってきます。3つのハーフミラーはどれも下から2行目にあります。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの91、93、94、95面です。第4章「混色」の盤面です。',

    page2H: '光の混色について考える',
    page2Note: '解けた盤面は表を解いたあとの盤面、はじめの盤面は何も回す前の盤面です。',
    concepts: [
      {
        h: '光は色を足して混ざる',
        body: '絵の具は色が光をうばいながら混ざり、光は色が足されながら混ざります。赤い光と緑の光がいっしょに目に入ると、黄に見えます。ゲームではこの混ざり方を結晶の上で起こるものとして単純にし、結晶に当たった色を集めて考えます。',
        q: '解けた2番の盤面で、A2の黄の結晶にはどの色の光が2本当たりますか？それぞれどちらから来ますか？',
        q2: '赤と青が混ざると何色になり、その結晶にはどの図形がかかれていますか？緑と青が混ざった色はどの盤面に出てきますか？',
        lines: 6,
      },
      {
        h: '足りないと灯らない',
        body: '結晶は、かかれた色のうち1つが当たれば灯るのではなく、すべての色が当たらないと灯りません。1つの色が道をまちがえてほかへ行ってしまうと、その結晶は消えたままです。',
        q: '解けた3番の盤面で、C4の鏡だけをはじめの形にもどすと、D5とF5の結晶にはそれぞれどの色が当たりますか？灯るでしょうか？',
        q2: '解けた2番の盤面で、E3のハーフミラーだけをはじめの形にもどすと、A2とF3の結晶はどうなりますか？',
        lines: 6,
      },
      {
        h: '1つの色を2つの結晶へ',
        body: 'ハーフミラーに当たった色の光は、同じ色の2本に分かれます。1本の光が2つの結晶を灯すのに使われることもあり、1枚のハーフミラーが2つの色をそれぞれ分けることもあります。',
        q: '解けた3番の盤面で、D4のハーフミラーにはどの色の光が当たりますか？色ごとに分かれた2本は、それぞれどの結晶に当たりますか？',
        q2: '解けた1番の盤面で、C5のハーフミラーだけをもう1回回すと、D5とF2の結晶にはそれぞれどの色が当たりますか？どの結晶が灯るでしょうか？',
        lines: 6,
      },
      {
        h: '1枚の鏡を2回使う',
        body: '同じ鏡に光が2回当たることがあります。1回は左から、1回は右から当たると、1つの鏡の形で別々の向きに曲がります。だから鏡を回すときは、その鏡を通るすべての道をいっしょに考えなければなりません。',
        q: '解けた4番の盤面で、赤はE4の鏡に何回当たりますか？それぞれどちらから来て、どちらへ曲がりますか？',
        q2: '解けた4番の盤面で、E4の鏡だけをはじめの形にもどすと、E3とC1の結晶にはそれぞれどの色が当たりますか？灯る結晶はどれですか？',
        lines: 6,
      },
    ],
    qrH: 'アプリなしでやってみる',
    qrBody: 'スマートフォンのカメラで読み取ると、毎日新しく出る3つの盤面の「今日の光パズル」をブラウザですぐに解けます。ちがう色の光を混ぜる盤面も出てきます。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '光の混色は中学校1年「光と音」につながる発展的な内容で、もとになる光の反射は小学校3年「光と音の性質」につながります。ハーフミラーは発展です。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { r: '赤', g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'C4の鏡を1回回します。C5のハーフミラーとD4、D2の鏡はそのままです。', path: 'F5から左へ進んだ赤は、E5を通ってD5の結晶に当たります。A5から右へ進んだ青は、B5を通ってC5のハーフミラーで2本になります。まっすぐ進んだ光はD5の結晶に当たり、赤と混ざってマゼンタになります（はじめの盤面でもD5は灯っています）。上へ曲がった光はC4の鏡で右へ曲がり（はじめの盤面では左へ曲がってA4で盤面の外へ出ていました）、D4の鏡で上へ曲がってD3を通り、D2の鏡で右へ曲がってE2を通り、F2の青い結晶に当たります。' },
      { taps: 'E3のハーフミラーとA3の鏡を1回ずつ回します。C3、E2の鏡はそのままです。', path: 'C1から下へ進んだ赤は、C2を通ってC3の鏡で右へ曲がり、D3を通ってE3のハーフミラーで2本になります。まっすぐ進んだ光はF3の赤い結晶に当たります（はじめの盤面でも灯っています）。上へ曲がった光はE2の鏡で左へ曲がり、D2、C2（上から下りてくる赤と交差）、B2を通ってA2の結晶に当たります。C6から上へ進んだ緑は、C5、C4を通ってC3の鏡（赤が使った鏡の反対側の面）で左へ曲がり、B3を通ってA3の鏡で上へ曲がり、A2の結晶に当たります。A2には赤と緑が当たって黄になります。' },
      { taps: 'C4の鏡、D4のハーフミラー、D3の鏡、E4の鏡、E5の鏡を1回ずつ回します。C3のハーフミラーはそのままです。', path: 'C1から下へ進んだ緑は、C2を通ってC3のハーフミラーで2本になります。まっすぐ下りた光はC4の鏡で左へ曲がり、B4、A4を通って盤面の外へ出ます。右へ曲がった光はD3の鏡で下へ曲がり、D4のハーフミラーで2本になります。まっすぐ下りた光はD5の結晶に、右へ曲がった光はE4の鏡で下へ、E5の鏡で右へ曲がってF5の結晶に当たります。C6から上へ進んだ青は、C5を通ってC4の鏡（緑が使った鏡の反対側の面）で右へ曲がり、D4のハーフミラーで2本になります。下へ曲がった光はD5の結晶に、まっすぐ進んだ光はE4、E5の鏡を通ってF5の結晶に当たります。2つの結晶とも緑と青が当たってシアンになります。' },
      { taps: 'F4の鏡、E4の鏡、E5、D5、C5のハーフミラーを1回ずつ回します。D4の鏡はそのままです。', path: 'E1から下へ進んだ緑は、E2を通ってE3の黄の結晶に当たります（はじめの盤面からそうです）。F6から上へ進んだ赤は、F5を通ってF4の鏡で左へ曲がり、E4の鏡で下へ曲がってE5のハーフミラーで2本になります。まっすぐ下りた光はE6で盤面の外へ出ます。左へ曲がった光はD5のハーフミラーでまた2本になります。上へ曲がった光はD4の鏡で右へ曲がり、E4の鏡（2回目）で上へ曲がってE3の結晶に当たり、緑と混ざって黄になります。まっすぐ進んだ光はC5のハーフミラーでまた2本になります。上へ曲がった光はC4、C3、C2を通ってC1の赤い結晶に当たり、まっすぐ進んだ光はB5、A5を通って盤面の外へ出ます。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 赤と緑です。赤はB2の側、つまり右から左へ進んできて当たり、緑はA3の鏡で上へ曲がって下から上ってきて当たります。赤と青はマゼンタで、結晶には△○がかかれています（1番の盤面のD5）。緑と青が混ざったシアン（□○）は3番の盤面に出てきます。',
      '2. D5とF5のどちらにも緑だけが当たり、灯りません。青はC4の鏡で左へ曲がり、A4で盤面の外へ出てしまうからです。2番の盤面でE3だけをもどすと、赤の曲がる光が下のE6で盤面の外へ出て、A2には緑だけが当たります。A2は消え、F3には赤がそのまま当たって灯ったままです。',
      '3. 緑と青の2色が1回ずつ当たります。緑は上から下りてきて、まっすぐD5へ、曲がってE4、E5の鏡を通ってF5へ行きます。青は左から来て、まっすぐE4、E5を通ってF5へ、曲がって下のD5へ行きます。だから2つの結晶とも緑と青が当たります。1番の盤面でC5だけをもう1回回すと、青のまっすぐな光はそのままD5に当たり、D5はマゼンタで灯ったままです。曲がる光は下へ進んでC6で盤面の外へ出るので、F2には光が当たらず消えます。',
      '4. 2回当たります。まずF4の鏡で左へ曲がってきた赤が右から当たり、下へ曲がります。あとでD4の鏡で右へ曲がってきた赤が左から当たり、上へ曲がります。E4だけをはじめの形にもどすと、F4から来た赤がE4ですぐに上へ曲がってE3に当たります。E3は緑と赤で灯りますが、下へ行く赤がないので、C1には光が当たらず消えます。',
    ],
  },

  'zh-Hans': {
    pageTitle: '色光混合基础：让不同颜色的光在同一个结晶相遇的学习单（可打印）',
    navLabel: '可打印学习单：色光混合基础',
    desc: '在第 4 章的 4 个盘面上，用铅笔追踪红、绿、蓝光一起照到同一个结晶时变成黄、品红、青的过程，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。',
    level: '初中（小学五、六年级也可以做）',
    meta: '初中 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这份学习单用第 4 章的 4 个盘面做成：把不同颜色的光送到同一个结晶，得到黄、品红、青。包括一张 A4（正反 2 页）和一页给老师用的答案。正面要解：红光和蓝光迎面而来的盘面，红光和绿光从不同路线过来合成黄色的盘面，把绿光和蓝光一起送到两个青色结晶的盘面，以及给已经照到绿光的结晶再加上红光的盘面。反面思考混合色光和混合颜料的区别、少一种颜色时结晶会怎样、怎样用半透镜把一种颜色送到两个结晶，以及一面镜子用两次的光路。',
      '黑白打印也能做。光的颜色还用图形区分（红 △、绿 □、蓝 ○）。结晶里画着它需要的所有颜色的图形：黄色结晶是 △□，品红色结晶是 △○，青色结晶是 □○。',
      '颜料每多混合一种颜色就吸收更多的光，变得更暗；而色光每加一种，进入眼睛的光就更多。游戏只用了其中色光这一边，把红、绿、蓝三种光当成“有”或“没有”两种状态（不考虑亮度）。色光混合对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；它所依据的光的反射，对应小学科学“光”的内容。半透镜是拓展内容。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：色光的混合',

    kicker: 'PRISM 学习单 · 色光混合基础',
    title: '色光混合基础',
    subtitle: '让不同颜色的光在同一个结晶相遇',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '有颜色的光从光源（带小箭头的方形盒子）沿箭头方向射出。光在碰到东西之前一直沿直线前进，交叉的光束互不影响。照到光源或结晶的光就停在那里。',
      '镜子把光转 90 度；半透镜（画有两条线的零件）把光分成颜色相同的两束：一束直走，一束转弯。镜子和半透镜每转一次，就顺时针转 90 度。光源和结晶不能动。',
      '在这个游戏里，不同颜色的光一起照到同一个结晶时会合在一起（红＋绿＝黄，红＋蓝＝品红，绿＋蓝＝青）。结晶（六边形）只有照到和里面所画颜色完全相同的光才会亮。颜色不够，或多照到别的颜色，都不会亮。用不上的光射出盘面也没关系。',
    ],
    legendH: '图例',
    legend: { source: '光源', mirror: '镜子', splitter: '半透镜', crystal: '结晶', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件（转好几次的零件也写上次数），再用铅笔画出从光源到结晶的光路。在半透镜分开的光，两束都要画。',
    boards: [
      { name: '迎面而来的两束光', goal: '用红光（△）和蓝光（○）点亮从下往上第二行的品红色结晶（△○），以及最右边一列从上往下第二格的蓝色结晶（○）。', taps: '转 1 次即可。', hint: '两束光在从下往上第二行迎面前进。品红色结晶在转动之前就已经亮了。跟着在半透镜向上转的蓝光，看看它去了哪里。' },
      { name: '从上下两边来的光', goal: '用红光（△）和绿光（□）点亮最左边一列从上往下第二格的黄色结晶（△□），以及最右边一列从上往下第三格的红色结晶（△）。', taps: '转 2 次即可。', hint: '两束光在 C 列一上一下迎面前进，在 C 列的镜子向相反的方向转弯。红色结晶一开始就亮着。黄色结晶要让红光和绿光从不同的路线过来。' },
      { name: '两种颜色送到两个结晶', goal: '用绿光（□）和蓝光（○）点亮下方的两个青色结晶（□○）。', taps: '5 个零件各转 1 次即可。', hint: '两束光从 C 列的最上面和最下面迎面相对。两个青色结晶都要同时照到绿光和蓝光。用不上的光会射出盘面。' },
      { name: '给绿光加上红光', goal: '用绿光（□）和红光（△）点亮从上往下第三行、从右往左第二格的黄色结晶（△□），以及最上面一行从左往右第三格的红色结晶（△）。', taps: '5 个零件各转 1 次即可。', hint: '绿光从最上面一行向下来到黄色结晶，已经照到了。红光从右下角往上走。三片半透镜都在从下往上第二行。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 91、93、94、95 关，属于第 4 章“混色”。',

    page2H: '想一想色光的混合',
    page2Note: '解开的盘面是做完正面后的盘面，原来的盘面是什么都还没转的盘面。',
    concepts: [
      {
        h: '光是把颜色加起来混合的',
        body: '颜料是颜色把光夺走而混合，光则是颜色相加而混合。红光和绿光一起进入眼睛，看起来就是黄色。游戏把这种混合简化成发生在结晶上，把照到结晶的颜色合起来看。',
        q: '解开的第 2 题中，A2 的黄色结晶照到哪两种颜色的光？它们各从哪边来？',
        q2: '红光和蓝光合在一起是什么颜色？那个结晶上画着什么图形？绿光和蓝光合成的颜色出现在哪一题？',
        lines: 6,
      },
      {
        h: '少一种颜色就不亮',
        body: '结晶不是照到所画颜色中的一种就会亮，而是所有颜色都照到才会亮。只要有一种颜色走错路去了别的地方，那个结晶就一直不亮。',
        q: '解开的第 3 题中，如果只把 C4 的镜子转回原来的形状，D5 和 F5 的结晶各照到什么颜色？会亮吗？',
        q2: '解开的第 2 题中，如果只把 E3 的半透镜转回原来的形状，A2 和 F3 的结晶会怎样？',
        lines: 6,
      },
      {
        h: '一种颜色送到两个结晶',
        body: '照到半透镜的色光会变成同一颜色的两束。一束光可以用来点亮两个结晶，一片半透镜有时也会把两种颜色各自分开。',
        q: '解开的第 3 题中，D4 的半透镜照到哪些颜色的光？每种颜色分出的两束各照到哪个结晶？',
        q2: '解开的第 1 题中，如果只把 C5 的半透镜再转 1 次，D5 和 F2 的结晶各照到什么颜色？哪个结晶会亮？',
        lines: 6,
      },
      {
        h: '一面镜子用两次',
        body: '光可能两次照到同一面镜子。一次从左边、一次从右边照到时，同一个镜子形状会把光转向不同的方向。所以转镜子时，要把经过这面镜子的所有光路一起考虑。',
        q: '解开的第 4 题中，红光照到 E4 的镜子几次？每次从哪边来、向哪边转？',
        q2: '解开的第 4 题中，如果只把 E4 的镜子转回原来的形状，E3 和 C1 的结晶各照到什么颜色？哪个结晶会亮？',
        lines: 6,
      },
    ],
    qrH: '不用应用也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里直接玩每天更新三个盘面的“每日光线谜题”，也有混合不同颜色光的盘面。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；它所依据的光的反射，对应小学科学“光”的内容。半透镜是拓展内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { r: '红', g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: '把 C4 的镜子转 1 次。C5 的半透镜和 D4、D2 的镜子不动。', path: '从 F5 向左的红光经过 E5，照到 D5 的结晶。从 A5 向右的蓝光经过 B5，在 C5 的半透镜分成两束。直走的一束照到 D5 的结晶，和红光合成品红色（原来的盘面上 D5 也亮着）。向上转的一束在 C4 的镜子向右转（原来的盘面上是向左转，从 A4 射出盘面），在 D4 的镜子向上转，经过 D3，在 D2 的镜子向右转，经过 E2，照到 F2 的蓝色结晶。' },
      { taps: '把 E3 的半透镜和 A3 的镜子各转 1 次。C3、E2 的镜子不动。', path: '从 C1 向下的红光经过 C2，在 C3 的镜子向右转，经过 D3，在 E3 的半透镜分成两束。直走的一束照到 F3 的红色结晶（原来的盘面上也亮着）。向上转的一束在 E2 的镜子向左转，经过 D2、C2（和从上面下来的红光交叉）、B2，照到 A2 的结晶。从 C6 向上的绿光经过 C5、C4，在 C3 的镜子（红光所用镜子的另一面）向左转，经过 B3，在 A3 的镜子向上转，照到 A2 的结晶。A2 照到红光和绿光，成为黄色。' },
      { taps: '把 C4 的镜子、D4 的半透镜、D3 的镜子、E4 的镜子、E5 的镜子各转 1 次。C3 的半透镜不动。', path: '从 C1 向下的绿光经过 C2，在 C3 的半透镜分成两束。直着向下的一束在 C4 的镜子向左转，经过 B4、A4 射出盘面。向右转的一束在 D3 的镜子向下转，在 D4 的半透镜分成两束：直着向下的一束照到 D5 的结晶；向右转的一束在 E4 的镜子向下转，在 E5 的镜子向右转，照到 F5 的结晶。从 C6 向上的蓝光经过 C5，在 C4 的镜子（绿光所用镜子的另一面）向右转，在 D4 的半透镜分成两束：向下转的一束照到 D5 的结晶，直走的一束经过 E4、E5 的镜子照到 F5 的结晶。两个结晶都照到绿光和蓝光，成为青色。' },
      { taps: '把 F4 的镜子、E4 的镜子、E5、D5、C5 的半透镜各转 1 次。D4 的镜子不动。', path: '从 E1 向下的绿光经过 E2，照到 E3 的黄色结晶（原来的盘面上就是这样）。从 F6 向上的红光经过 F5，在 F4 的镜子向左转，在 E4 的镜子向下转，在 E5 的半透镜分成两束。直着向下的一束从 E6 射出盘面。向左转的一束在 D5 的半透镜又分成两束。向上转的一束在 D4 的镜子向右转，在 E4 的镜子（第二次）向上转，照到 E3 的结晶，和绿光合成黄色。直走的一束在 C5 的半透镜又分成两束：向上转的一束经过 C4、C3、C2，照到 C1 的红色结晶；直走的一束经过 B5、A5 射出盘面。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 红光和绿光。红光从 B2 那边，也就是从右往左照过来；绿光在 A3 的镜子向上转，从下面照上来。红光和蓝光合成品红色，结晶上画着 △○（第 1 题的 D5）。绿光和蓝光合成的青色（□○）出现在第 3 题。',
      '2. D5 和 F5 都只照到绿光，都不亮。因为蓝光会被 C4 的镜子向左转，从 A4 射出盘面。第 2 题中只把 E3 转回去，红光转弯的那一束会向下从 E6 射出盘面，A2 只照到绿光。A2 不亮；F3 仍然照到红光，继续亮着。',
      '3. 绿光和蓝光两种颜色各照到一次。绿光从上面下来，直走的一束到 D5，转弯的一束经过 E4、E5 的镜子到 F5。蓝光从左边来，直走的一束经过 E4、E5 到 F5，转弯的一束向下到 D5。所以两个结晶都照到绿光和蓝光。第 1 题中如果只把 C5 再转 1 次，蓝光直走的一束仍然照到 D5，D5 继续以品红色亮着；转弯的一束向下从 C6 射出盘面，F2 照不到任何光而熄灭。',
      '4. 照到两次。第一次是在 F4 的镜子向左转过来的红光从右边照到，向下转；后来在 D4 的镜子向右转过来的红光从左边照到，向上转。如果只把 E4 转回原来的形状，从 F4 来的红光在 E4 直接向上转，照到 E3。E3 因为绿光和红光而亮，但没有向下走的红光，C1 照不到任何光而熄灭。',
    ],
  },

  es: {
    pageTitle: 'Mezcla de luces básica: ficha imprimible para juntar luces de distinto color en un cristal',
    navLabel: 'Ficha imprimible: Mezcla de luces básica',
    desc: 'Ficha imprimible gratuita para seguir a lápiz cómo la luz roja, verde y azul que llega a un mismo cristal da amarillo, magenta y cian, en cuatro tableros del capítulo 4 de PRISM, el juego de puzles de luz de A Driven. Para imprimir en blanco y negro, con solucionario.',
    level: 'ESO (también 5.º y 6.º de primaria)',
    meta: 'ESO · 2 páginas A4 + solucionario de 1 página · Material: un lápiz',
    intro: [
      'Ficha hecha con cuatro tableros del capítulo 4 en los que luces de distinto color tienen que llegar a un mismo cristal para dar amarillo, magenta o cian. Tiene una hoja A4 (2 caras) y un solucionario de una página para el profesorado. En el anverso resuelves un tablero en el que el rojo y el azul avanzan de frente, otro en el que el rojo y el verde llegan por caminos distintos para dar amarillo, otro que lleva el verde y el azul juntos a dos cristales cian y otro que añade rojo a un cristal al que ya llega el verde. En el reverso piensas en la diferencia entre mezclar luces y mezclar pinturas, qué le pasa a un cristal cuando falta un color, cómo llevar un color a dos cristales con un espejo semitransparente y un camino que usa un espejo dos veces.',
      'Se puede resolver en blanco y negro: cada color de luz también lleva una forma (rojo △, verde □, azul ○). Cada cristal muestra las formas de todos los colores que necesita: el amarillo es △□, el magenta △○ y el cian □○.',
      'Al mezclar pinturas se absorbe cada vez más luz, mientras que al sumar luces de colores llega más luz al ojo. El juego solo usa el lado de la luz y trata el rojo, el verde y el azul como encendidos o apagados (el brillo no cuenta). La mezcla de luces se relaciona con «la luz y sus propiedades» de 5.º y 6.º de primaria (Conocimiento del Medio Natural, Social y Cultural) y con Física y Química de ESO. Los espejos semitransparentes son un tema de ampliación.',
      'Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven).',
    ],
    pdf: 'Ficha en PDF (2 páginas A4)',
    answersPdf: 'Solucionario en PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver soluciones y explicaciones →',
    worksheetLink: '← Volver a la ficha',
    guideLink: 'Cada principio con más detalle: guía para docentes',
    learnLink: 'Concepto: la mezcla de luces de colores',

    kicker: 'Ficha PRISM · Mezcla de luces básica',
    title: 'Mezcla de luces básica',
    subtitle: 'Junta luces de distinto color en un mismo cristal',
    fields: ['Nombre', 'Curso', 'Fecha'],
    rulesH: 'Cómo se juega',
    rules: [
      'La luz de color sale de cada fuente (el cuadrado con una flechita) en la dirección de la flecha y sigue recta hasta que choca con algo. Los haces que se cruzan no se afectan. La luz que llega a una fuente o a un cristal termina ahí.',
      'Un espejo desvía la luz 90°. Un espejo semitransparente (la pieza de dos líneas) da dos haces del mismo color: uno sigue recto y el otro se desvía. Cada toque gira un espejo o un espejo semitransparente 90° en el sentido de las agujas del reloj. Fuentes y cristales no se mueven.',
      'En este juego, las luces de distinto color se combinan cuando llegan al mismo cristal (rojo + verde = amarillo, rojo + azul = magenta, verde + azul = cian). Un cristal (hexágono) solo se enciende si le llegan exactamente los colores dibujados dentro. Si falta un color o sobra otro, sigue apagado. La luz que no necesitas puede salir del tablero.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fuente de luz', mirror: 'Espejo', splitter: 'Espejo semitransparente', crystal: 'Cristal', r: 'rojo', g: 'verde', b: 'azul' },
    task: 'Rodea las piezas que hay que girar (si giran más de una vez, anota cuántas) y dibuja a lápiz la luz desde las fuentes hasta los cristales. En un espejo semitransparente, dibuja los dos haces.',
    boards: [
      { name: 'Dos haces de frente', goal: 'Usa la luz roja (△) y la azul (○) para encender el cristal magenta (△○) de la segunda fila desde abajo y el cristal azul (○), segundo desde arriba en la columna de la derecha.', taps: 'Basta con girar una pieza una vez.', hint: 'Los dos haces avanzan uno hacia el otro por la segunda fila desde abajo. El cristal magenta ya está encendido antes de girar nada. Sigue el haz azul que el espejo semitransparente desvía hacia arriba.' },
      { name: 'Luz desde arriba y desde abajo', goal: 'Usa la luz roja (△) y la verde (□) para encender el cristal amarillo (△□), segundo desde arriba en la columna de la izquierda, y el cristal rojo (△), tercero desde arriba en la columna de la derecha.', taps: 'Basta con dos toques.', hint: 'Los dos haces avanzan uno hacia el otro por la columna C, uno bajando y otro subiendo, y el espejo de la columna C los desvía hacia lados opuestos. El cristal rojo ya está encendido. Al amarillo tienen que llegar el rojo y el verde por caminos distintos.' },
      { name: 'Dos colores, dos cristales', goal: 'Usa la luz verde (□) y la azul (○) para encender los dos cristales cian (□○) de la parte de abajo.', taps: 'Gira cinco piezas una vez cada una.', hint: 'Los dos haces se miran desde arriba y desde abajo de la columna C. A los dos cristales cian tienen que llegar el verde y el azul juntos. La luz que no usas sale del tablero.' },
      { name: 'Añadir rojo al verde', goal: 'Usa la luz verde (□) y la roja (△) para encender el cristal amarillo (△□) de la tercera fila, segundo desde la derecha, y el cristal rojo (△), tercero desde la izquierda en la fila de arriba.', taps: 'Gira cinco piezas una vez cada una.', hint: 'La luz verde baja desde la fila de arriba y ya llega al cristal amarillo. La roja sube desde la esquina inferior derecha. Los tres espejos semitransparentes están en la segunda fila desde abajo.' },
    ],
    answerLine: 'Casillas giradas',
    extraTag: 'Ampliación',
    appNote: 'Son los niveles 91, 93, 94 y 95 de la app PRISM, del capítulo 4, «Mix» (mezclar).',

    page2H: 'Pensar en la mezcla de luces',
    page2Note: 'Tablero resuelto = el tablero después de resolver el anverso. Tablero inicial = antes de girar nada.',
    concepts: [
      {
        h: 'La luz se mezcla sumando colores',
        body: 'La pintura se mezcla porque los colores quitan luz; la luz, porque los colores se suman. Cuando la luz roja y la verde entran juntas en el ojo, se ve amarillo. El juego lo simplifica: la mezcla ocurre en el cristal, y se juntan los colores que le llegan.',
        q: 'En el tablero 2 resuelto, ¿qué dos colores llegan al cristal amarillo A2? ¿De qué lado viene cada uno?',
        q2: '¿Qué color dan juntos el rojo y el azul, y qué formas lleva ese cristal? ¿En qué tablero aparece el color que dan el verde y el azul?',
        lines: 6,
      },
      {
        h: 'Si falta un color, no se enciende',
        body: 'Un cristal no se enciende cuando le llega solo uno de sus colores: tienen que llegar todos. Si un color toma un camino equivocado y se va a otra parte, el cristal se queda apagado.',
        q: 'En el tablero 3 resuelto, si solo devuelves el espejo C4 a su forma inicial, ¿qué colores llegan a los cristales D5 y F5? ¿Se encienden?',
        q2: 'En el tablero 2 resuelto, si solo devuelves el espejo semitransparente E3 a su forma inicial, ¿qué les pasa a los cristales A2 y F3?',
        lines: 6,
      },
      {
        h: 'Un color, dos cristales',
        body: 'La luz de color que llega a un espejo semitransparente se convierte en dos haces del mismo color. Un solo haz puede acabar encendiendo dos cristales, y un mismo espejo semitransparente puede dividir dos colores distintos.',
        q: 'En el tablero 3 resuelto, ¿qué colores de luz llegan al espejo semitransparente D4? Para cada color, ¿a qué cristal llega cada uno de los dos haces?',
        q2: 'En el tablero 1 resuelto, si solo giras una vez más el espejo semitransparente C5, ¿qué colores llegan a los cristales D5 y F2? ¿Cuál se enciende?',
        lines: 6,
      },
      {
        h: 'Un espejo usado dos veces',
        body: 'La luz puede llegar dos veces al mismo espejo. Si llega una vez por la izquierda y otra por la derecha, la misma forma del espejo desvía los dos haces hacia lados distintos. Por eso, al girar un espejo hay que revisar todos los caminos que pasan por él.',
        q: 'En el tablero 4 resuelto, ¿cuántas veces llega el rojo al espejo E4? ¿De qué lado viene cada vez y hacia dónde se desvía?',
        q2: 'En el tablero 4 resuelto, si solo devuelves el espejo E4 a su forma inicial, ¿qué colores llegan a los cristales E3 y C1? ¿Cuál se enciende?',
        lines: 6,
      },
    ],
    qrH: 'Pruébalo sin la app',
    qrBody: 'Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz del día, tres tableros nuevos cada día. Hay tableros que mezclan luces de distinto color.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'La mezcla de luces se relaciona con «la luz y sus propiedades» de primaria y con Física y Química de ESO. Los espejos semitransparentes son ampliación.',
    license: 'CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Soluciones y explicaciones',
    answersKicker: 'Para docentes',
    beamLegendH: 'La luz en los dibujos de solución',
    beamLegend: { r: 'rojo', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gira una vez el espejo C4. Deja como están el espejo semitransparente C5 y los espejos D4 y D2.', path: 'El rojo sale de F5 hacia la izquierda, pasa por E5 y llega al cristal D5. El azul sale de A5 hacia la derecha, pasa por B5 y se divide en el espejo semitransparente C5. El haz que sigue recto llega a D5 y se junta con el rojo para dar magenta (D5 ya está encendido en el tablero inicial). El haz que sube gira a la derecha en el espejo C4 (en el tablero inicial giraba a la izquierda y salía del tablero por A4), sube en el espejo D4, pasa por D3, gira a la derecha en el espejo D2, pasa por E2 y llega al cristal azul F2.' },
      { taps: 'Gira una vez el espejo semitransparente E3 y una vez el espejo A3. Deja como están los espejos C3 y E2.', path: 'El rojo baja desde C1, pasa por C2, gira a la derecha en el espejo C3, pasa por D3 y se divide en el espejo semitransparente E3. El haz que sigue recto llega al cristal rojo F3 (ya encendido en el tablero inicial). El que sube gira a la izquierda en el espejo E2, pasa por D2, C2 (cruzándose con el rojo que baja) y B2, y llega a A2. El verde sube desde C6, pasa por C5 y C4, gira a la izquierda en el espejo C3 (la otra cara del espejo que usa el rojo), pasa por B3, sube en el espejo A3 y llega a A2. A A2 le llegan rojo y verde: amarillo.' },
      { taps: 'Gira una vez cada uno: los espejos C4, D3, E4 y E5 y el espejo semitransparente D4. Deja como está el espejo semitransparente C3.', path: 'El verde baja desde C1, pasa por C2 y se divide en el espejo semitransparente C3. El haz que sigue bajando gira a la izquierda en el espejo C4, pasa por B4 y sale del tablero por A4. El que gira a la derecha baja en el espejo D3 y se divide en el espejo semitransparente D4: el haz recto llega al cristal D5, y el desviado baja en el espejo E4, gira a la derecha en el espejo E5 y llega al cristal F5. El azul sube desde C6, pasa por C5, gira a la derecha en el espejo C4 (la otra cara del espejo que usa el verde) y se divide en D4: el haz que baja llega a D5, y el recto pasa por los espejos E4 y E5 hasta F5. A los dos cristales les llegan verde y azul: cian.' },
      { taps: 'Gira una vez cada uno: los espejos F4 y E4 y los espejos semitransparentes E5, D5 y C5. Deja como está el espejo D4.', path: 'El verde baja desde E1, pasa por E2 y llega al cristal amarillo E3 (así es desde el tablero inicial). El rojo sube desde F6, pasa por F5, gira a la izquierda en el espejo F4, baja en el espejo E4 y se divide en el espejo semitransparente E5. El haz que sigue bajando sale del tablero por E6. El que gira a la izquierda se divide otra vez en el espejo semitransparente D5. El haz que sube gira a la derecha en el espejo D4 y sube en el espejo E4 (su segunda vez allí) hasta E3, donde se junta con el verde para dar amarillo. El haz recto se divide una vez más en el espejo semitransparente C5: el que sube pasa por C4, C3 y C2 y llega al cristal rojo C1, y el recto pasa por B5 y sale del tablero por A5.' },
    ],
    conceptAnswersH: 'Respuestas del reverso',
    conceptAnswers: [
      '1. Rojo y verde. El rojo llega desde la derecha por la fila 2 (por el lado de B2), y el verde se desvía hacia arriba en el espejo A3 y llega desde abajo. El rojo y el azul dan magenta, y su cristal lleva △○ (D5 del tablero 1). El verde y el azul dan cian (□○), que aparece en el tablero 3.',
      '2. A D5 y a F5 solo les llega verde, así que ninguno se enciende. El espejo C4 desviaría el azul a la izquierda, y saldría del tablero por A4. En el tablero 2, si solo devuelves E3, el haz rojo desviado baja y sale del tablero por E6, así que a A2 solo le llega verde. A2 se queda apagado, y F3 sigue recibiendo su rojo y sigue encendido.',
      '3. Verde y azul, un haz de cada uno. El verde baja y su parte recta va a D5, y la desviada pasa por los espejos E4 y E5 hasta F5. El azul viene de la izquierda: su parte recta pasa por E4 y E5 hasta F5, y la desviada baja a D5. Así, a los dos cristales les llegan verde y azul. En el tablero 1, si giras C5 una vez más, la parte recta del azul sigue llegando a D5, que sigue encendido en magenta. La parte desviada baja y sale del tablero por C6, así que a F2 no le llega luz y se apaga.',
      '4. Dos veces. Primero, el rojo desviado a la izquierda en F4 llega al espejo por la derecha y se desvía hacia abajo. Después, el rojo desviado a la derecha en D4 llega por la izquierda y se desvía hacia arriba. Si solo devuelves E4, el rojo que viene de F4 sube directamente a E3. E3 se enciende con verde y rojo, pero no baja ningún rojo, así que a C1 no le llega luz y sigue apagado.',
    ],
  },

  fr: {
    pageTitle: 'Bases de la synthèse additive : fiche à imprimer pour réunir des lumières de couleurs différentes sur un cristal',
    navLabel: 'Fiche à imprimer : Bases de la synthèse additive',
    desc: 'Fiche gratuite à imprimer pour suivre au crayon les lumières rouge, verte et bleue qui, en atteignant un même cristal, donnent du jaune, du magenta et du cyan, sur quatre plateaux du chapitre 4 de PRISM, le jeu de puzzles de lumière d’A Driven. Pour impression en noir et blanc, avec corrigé.',
    level: 'collège (possible dès le CM2)',
    meta: 'Collège · 2 pages A4 + corrigé d’une page · Matériel : un crayon',
    intro: [
      'Une fiche faite de quatre plateaux du chapitre 4 où des lumières de couleurs différentes doivent atteindre un même cristal pour donner du jaune, du magenta ou du cyan. Elle comprend une feuille A4 (recto verso) et un corrigé d’une page pour l’enseignant. Au recto, vous résolvez un plateau où le rouge et le bleu avancent l’un vers l’autre, un où le rouge et le vert arrivent par des chemins différents pour donner du jaune, un qui envoie le vert et le bleu ensemble à deux cristaux cyan, et un qui ajoute du rouge à un cristal que le vert atteint déjà. Au verso, vous réfléchissez à la différence entre mélanger des lumières et mélanger des peintures, à ce que devient un cristal quand une couleur manque, à la façon d’envoyer une couleur à deux cristaux avec un miroir semi-réfléchissant et à un chemin qui utilise deux fois le même miroir.',
      'Elle se résout en noir et blanc : chaque couleur de lumière porte aussi une forme (rouge △, vert □, bleu ○). Chaque cristal montre les formes de toutes les couleurs qu’il lui faut : le jaune est △□, le magenta △○ et le cyan □○.',
      'Mélanger des peintures absorbe de plus en plus de lumière, alors qu’ajouter des lumières colorées envoie plus de lumière à l’œil. Le jeu n’utilise que le côté lumière et traite le rouge, le vert et le bleu comme présents ou absents (la luminosité ne compte pas). La synthèse additive est en lien avec la lumière en « Sciences et technologie » au cycle 3 et avec les couleurs en physique-chimie au cycle 4 (« Des signaux pour observer et communiquer »). Les miroirs semi-réfléchissants sont un approfondissement.',
      'Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven).',
    ],
    pdf: 'Fiche en PDF (2 pages A4)',
    answersPdf: 'Corrigé en PDF (1 page A4)',
    print: 'Imprimer cette page',
    answersLink: 'Voir le corrigé expliqué →',
    worksheetLink: '← Retour à la fiche',
    guideLink: 'Chaque principe en détail : le guide pour les enseignants',
    learnLink: 'Notion : la synthèse additive de la lumière',

    kicker: 'Fiche PRISM · Bases de la synthèse additive',
    title: 'Bases de la synthèse additive',
    subtitle: 'Réunir des lumières de couleurs différentes sur un même cristal',
    fields: ['Nom', 'Classe', 'Date'],
    rulesH: 'Comment jouer',
    rules: [
      'La lumière colorée sort de chaque source (le carré à petite flèche) dans le sens de la flèche et va tout droit jusqu’à ce qu’elle rencontre quelque chose. Des faisceaux qui se croisent ne se gênent pas. La lumière qui atteint une source ou un cristal s’arrête là.',
      'Un miroir dévie la lumière de 90°. Un miroir semi-réfléchissant (la pièce à deux traits) donne deux faisceaux de la même couleur : l’un continue tout droit, l’autre est dévié. Chaque appui tourne un miroir ou un miroir semi-réfléchissant de 90° dans le sens horaire. Les sources et les cristaux ne bougent pas.',
      'Dans ce jeu, des lumières de couleurs différentes se combinent quand elles atteignent le même cristal (rouge + vert = jaune, rouge + bleu = magenta, vert + bleu = cyan). Un cristal (hexagone) ne s’allume que s’il reçoit exactement les couleurs dessinées dedans. Une couleur en moins ou en trop, et il reste éteint. La lumière inutile peut sortir du plateau.',
    ],
    legendH: 'Symboles',
    legend: { source: 'Source de lumière', mirror: 'Miroir', splitter: 'Miroir semi-réfléchissant', crystal: 'Cristal', r: 'rouge', g: 'vert', b: 'bleu' },
    task: 'Entourez les pièces à tourner (notez le nombre de tours s’il y en a plus d’un), puis tracez au crayon la lumière des sources jusqu’aux cristaux. À un miroir semi-réfléchissant, tracez les deux faisceaux.',
    boards: [
      { name: 'Deux faisceaux face à face', goal: 'Avec la lumière rouge (△) et la lumière bleue (○), allumez le cristal magenta (△○) de la deuxième rangée depuis le bas et le cristal bleu (○), deuxième depuis le haut dans la colonne de droite.', taps: 'Il suffit de tourner une pièce une fois.', hint: 'Les deux faisceaux avancent l’un vers l’autre sur la deuxième rangée depuis le bas. Le cristal magenta est déjà allumé au départ. Suivez le bleu que le miroir semi-réfléchissant dévie vers le haut.' },
      { name: 'Lumières d’en haut et d’en bas', goal: 'Avec la lumière rouge (△) et la lumière verte (□), allumez le cristal jaune (△□), deuxième depuis le haut dans la colonne de gauche, et le cristal rouge (△), troisième depuis le haut dans la colonne de droite.', taps: 'Il suffit de deux appuis.', hint: 'Les deux faisceaux avancent l’un vers l’autre dans la colonne C, l’un descend, l’autre monte, et le miroir de la colonne C les dévie de côtés opposés. Le cristal rouge est déjà allumé. Le cristal jaune doit recevoir le rouge et le vert par des chemins différents.' },
      { name: 'Deux couleurs, deux cristaux', goal: 'Avec la lumière verte (□) et la lumière bleue (○), allumez les deux cristaux cyan (□○) du bas.', taps: 'Tournez cinq pièces une fois chacune.', hint: 'Les deux faisceaux se font face depuis le haut et le bas de la colonne C. Les deux cristaux cyan doivent recevoir le vert et le bleu ensemble. La lumière inutile sort du plateau.' },
      { name: 'Ajouter du rouge au vert', goal: 'Avec la lumière verte (□) et la lumière rouge (△), allumez le cristal jaune (△□) de la troisième rangée, deuxième depuis la droite, et le cristal rouge (△), troisième depuis la gauche sur la rangée du haut.', taps: 'Tournez cinq pièces une fois chacune.', hint: 'La lumière verte descend de la rangée du haut et atteint déjà le cristal jaune. Le rouge monte depuis le coin en bas à droite. Les trois miroirs semi-réfléchissants sont sur la deuxième rangée depuis le bas.' },
    ],
    answerLine: 'Cases tournées',
    extraTag: 'Approfondissement',
    appNote: 'Ce sont les niveaux 91, 93, 94 et 95 de l’app PRISM, du chapitre 4, « Mix » (mélanger).',

    page2H: 'Réfléchir à la synthèse additive',
    page2Note: 'Plateau résolu = le plateau une fois le recto résolu. Plateau de départ = avant de tourner quoi que ce soit.',
    concepts: [
      {
        h: 'La lumière se mélange en ajoutant des couleurs',
        body: 'La peinture se mélange quand les couleurs retirent de la lumière, la lumière quand les couleurs s’ajoutent. Quand de la lumière rouge et de la lumière verte entrent ensemble dans l’œil, on voit du jaune. Le jeu simplifie : le mélange se fait sur le cristal, et l’on rassemble les couleurs qui l’atteignent.',
        q: 'Sur le plateau 2 résolu, quelles deux couleurs atteignent le cristal jaune A2 ? D’où vient chacune ?',
        q2: 'Quelle couleur donnent ensemble le rouge et le bleu, et quelles formes sont dessinées sur ce cristal ? Sur quel plateau apparaît la couleur donnée par le vert et le bleu ?',
        lines: 6,
      },
      {
        h: 'Une couleur manque, il reste éteint',
        body: 'Un cristal ne s’allume pas quand une seule de ses couleurs arrive : il les faut toutes. Si une couleur prend le mauvais chemin et part ailleurs, le cristal reste éteint.',
        q: 'Sur le plateau 3 résolu, si l’on remet seulement le miroir C4 dans sa position de départ, quelles couleurs atteignent les cristaux D5 et F5 ? S’allument-ils ?',
        q2: 'Sur le plateau 2 résolu, si l’on remet seulement le miroir semi-réfléchissant E3 dans sa position de départ, que deviennent les cristaux A2 et F3 ?',
        lines: 6,
      },
      {
        h: 'Une couleur, deux cristaux',
        body: 'Une lumière colorée qui atteint un miroir semi-réfléchissant devient deux faisceaux de la même couleur. Un seul faisceau peut ainsi allumer deux cristaux, et un même miroir semi-réfléchissant peut diviser tour à tour deux couleurs.',
        q: 'Sur le plateau 3 résolu, quelles couleurs atteignent le miroir semi-réfléchissant D4 ? Pour chaque couleur, quel cristal atteint chacun des deux faisceaux ?',
        q2: 'Sur le plateau 1 résolu, si l’on tourne seulement une fois de plus le miroir semi-réfléchissant C5, quelles couleurs atteignent les cristaux D5 et F2 ? Lequel s’allume ?',
        lines: 6,
      },
      {
        h: 'Un miroir utilisé deux fois',
        body: 'La lumière peut atteindre deux fois le même miroir. Si elle arrive une fois par la gauche et une fois par la droite, la même position du miroir dévie les deux faisceaux de côtés différents. Quand vous tournez un miroir, il faut donc vérifier tous les chemins qui y passent.',
        q: 'Sur le plateau 4 résolu, combien de fois le rouge atteint-il le miroir E4 ? D’où vient chaque faisceau et de quel côté est-il dévié ?',
        q2: 'Sur le plateau 4 résolu, si l’on remet seulement le miroir E4 dans sa position de départ, quelles couleurs atteignent les cristaux E3 et C1 ? Lequel s’allume ?',
        lines: 6,
      },
    ],
    qrH: 'Essayer sans l’app',
    qrBody: 'Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au puzzle de lumière du jour, trois nouveaux plateaux chaque jour. Certains plateaux mélangent des lumières de couleurs différentes.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'La synthèse additive est en lien avec la lumière au cycle 3 et les couleurs au cycle 4. Les miroirs semi-réfléchissants sont un approfondissement.',
    license: 'CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Corrigé expliqué',
    answersKicker: 'Pour l’enseignant',
    beamLegendH: 'La lumière sur les schémas du corrigé',
    beamLegend: { r: 'rouge', g: 'vert', b: 'bleu', tap: 'nombre d’appuis' },
    answers: [
      { taps: 'Tournez une fois le miroir C4. Laissez tels quels le miroir semi-réfléchissant C5 et les miroirs D4 et D2.', path: 'Le rouge part de F5 vers la gauche, passe par E5 et atteint le cristal D5. Le bleu part de A5 vers la droite, passe par B5 et se divise sur le miroir semi-réfléchissant C5. Le faisceau droit atteint D5 et s’ajoute au rouge pour donner du magenta (D5 est déjà allumé au départ). Le faisceau qui monte tourne à droite sur le miroir C4 (au départ, il tournait à gauche et sortait en A4), monte sur le miroir D4, passe par D3, tourne à droite sur le miroir D2, passe par E2 et atteint le cristal bleu F2.' },
      { taps: 'Tournez une fois le miroir semi-réfléchissant E3 et une fois le miroir A3. Laissez tels quels les miroirs C3 et E2.', path: 'Le rouge descend de C1, passe par C2, tourne à droite sur le miroir C3, passe par D3 et se divise sur le miroir semi-réfléchissant E3. Le faisceau droit atteint le cristal rouge F3 (déjà allumé au départ). Celui qui monte tourne à gauche sur le miroir E2, passe par D2, C2 (en croisant le rouge qui descend) et B2, et atteint A2. Le vert monte de C6, passe par C5 et C4, tourne à gauche sur le miroir C3 (l’autre face du miroir utilisé par le rouge), passe par B3, monte sur le miroir A3 et atteint A2. A2 reçoit du rouge et du vert : du jaune.' },
      { taps: 'Tournez une fois chacun : les miroirs C4, D3, E4 et E5 et le miroir semi-réfléchissant D4. Laissez tel quel le miroir semi-réfléchissant C3.', path: 'Le vert descend de C1, passe par C2 et se divise sur le miroir semi-réfléchissant C3. Le faisceau qui descend tourne à gauche sur le miroir C4, passe par B4 et sort du plateau en A4. Celui qui tourne à droite descend sur le miroir D3 et se divise sur le miroir semi-réfléchissant D4 : le faisceau droit atteint le cristal D5, et le faisceau dévié descend sur le miroir E4, tourne à droite sur le miroir E5 et atteint le cristal F5. Le bleu monte de C6, passe par C5, tourne à droite sur le miroir C4 (l’autre face du miroir utilisé par le vert) et se divise en D4 : le faisceau qui descend atteint D5, et le faisceau droit passe par les miroirs E4 et E5 jusqu’à F5. Les deux cristaux reçoivent du vert et du bleu : du cyan.' },
      { taps: 'Tournez une fois chacun : les miroirs F4 et E4 et les miroirs semi-réfléchissants E5, D5 et C5. Laissez tel quel le miroir D4.', path: 'Le vert descend de E1, passe par E2 et atteint le cristal jaune E3 (dès le plateau de départ). Le rouge monte de F6, passe par F5, tourne à gauche sur le miroir F4, descend sur le miroir E4 et se divise sur le miroir semi-réfléchissant E5. Le faisceau qui descend sort du plateau en E6. Celui qui tourne à gauche se divise encore sur le miroir semi-réfléchissant D5. Le faisceau qui monte tourne à droite sur le miroir D4 et monte sur le miroir E4 (son deuxième passage) jusqu’à E3, où il s’ajoute au vert pour donner du jaune. Le faisceau droit se divise une fois de plus sur le miroir semi-réfléchissant C5 : celui qui monte passe par C4, C3 et C2 et atteint le cristal rouge C1, et le faisceau droit passe par B5 et sort du plateau en A5.' },
    ],
    conceptAnswersH: 'Réponses du verso',
    conceptAnswers: [
      '1. Le rouge et le vert. Le rouge arrive de la droite le long de la rangée 2 (du côté de B2), et le vert, dévié vers le haut par le miroir A3, arrive par le bas. Le rouge et le bleu donnent du magenta, et son cristal porte △○ (D5 sur le plateau 1). Le vert et le bleu donnent du cyan (□○), qui apparaît sur le plateau 3.',
      '2. D5 et F5 ne reçoivent que du vert : aucun ne s’allume. Le miroir C4 dévierait le bleu vers la gauche, et il sortirait du plateau en A4. Sur le plateau 2, si l’on remet seulement E3, le faisceau rouge dévié descend et sort du plateau en E6 : A2 ne reçoit que du vert. A2 reste éteint, et F3 reçoit toujours son rouge et reste allumé.',
      '3. Le vert et le bleu, un faisceau de chaque. Le vert descend : sa partie droite va à D5, et sa partie déviée passe par les miroirs E4 et E5 jusqu’à F5. Le bleu vient de la gauche : sa partie droite passe par E4 et E5 jusqu’à F5, et sa partie déviée descend à D5. Les deux cristaux reçoivent donc du vert et du bleu. Sur le plateau 1, si l’on tourne C5 une fois de plus, la partie droite du bleu atteint toujours D5, qui reste allumé en magenta. La partie déviée descend et sort du plateau en C6 : F2 ne reçoit plus de lumière et s’éteint.',
      '4. Deux fois. D’abord, le rouge renvoyé à gauche par F4 arrive par la droite et part vers le bas. Ensuite, le rouge renvoyé à droite par D4 arrive par la gauche et part vers le haut. Si l’on remet seulement E4, le rouge venant de F4 monte directement à E3. E3 s’allume avec le vert et le rouge, mais aucun rouge ne descend : C1 ne reçoit pas de lumière et reste éteint.',
    ],
  },

  id: {
    pageTitle: 'Dasar Pencampuran Cahaya: lembar kerja cetak untuk mempertemukan cahaya berbeda warna di satu kristal',
    navLabel: 'Lembar kerja cetak: Dasar Pencampuran Cahaya',
    desc: 'Lembar kerja cetak gratis untuk menelusuri dengan pensil bagaimana cahaya merah, hijau, dan biru yang tiba di satu kristal menjadi kuning, magenta, dan sian, pada empat papan bab 4 PRISM, permainan teka-teki cahaya buatan A Driven. Untuk cetak hitam-putih, dengan kunci jawaban.',
    level: 'SMP (juga kelas 5–6 SD)',
    meta: 'SMP · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Lembar kerja dari empat papan bab 4 tempat cahaya berbeda warna harus tiba di satu kristal untuk menghasilkan kuning, magenta, atau sian. Isinya satu lembar A4 (2 halaman, bolak-balik) dan satu halaman kunci jawaban untuk guru. Di halaman depan, kamu menyelesaikan papan tempat merah dan biru saling berhadapan, papan tempat merah dan hijau datang lewat jalan berbeda menjadi kuning, papan yang mengirim hijau dan biru bersama ke dua kristal sian, dan papan yang menambahkan merah ke kristal yang sudah dicapai hijau. Di halaman belakang, kamu memikirkan beda mencampur cahaya dan mencampur cat, apa yang terjadi pada kristal jika satu warna kurang, cara mengirim satu warna ke dua kristal dengan cermin setengah tembus, dan jalan yang memakai satu cermin dua kali.',
      'Bisa dikerjakan dengan cetak hitam-putih: setiap warna cahaya juga ditandai bentuk (merah △, hijau □, biru ○). Setiap kristal menunjukkan bentuk semua warna yang dibutuhkannya: kristal kuning △□, magenta △○, dan sian □○.',
      'Mencampur cat menyerap makin banyak cahaya, sedangkan menambahkan cahaya berwarna membuat makin banyak cahaya sampai ke mata. Permainan ini hanya memakai sisi cahaya, dan memperlakukan merah, hijau, dan biru sebagai ada atau tidak ada (terangnya tidak dihitung). Pencampuran cahaya berkaitan dengan materi cahaya pada IPA SMP fase D (Kurikulum Merdeka), dan pemantulan yang mendasarinya dengan IPA SD fase C. Cermin setengah tembus adalah materi pengayaan.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: pencampuran cahaya berwarna',

    kicker: 'Lembar kerja PRISM · Dasar pencampuran cahaya',
    title: 'Dasar Pencampuran Cahaya',
    subtitle: 'Pertemukan cahaya berbeda warna di satu kristal',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya berwarna keluar dari setiap sumber cahaya (kotak dengan panah kecil) ke arah panah dan lurus sampai mengenai sesuatu. Berkas yang bersilangan tidak saling mengganggu. Cahaya yang mengenai sumber cahaya atau kristal berhenti di sana.',
      'Cermin membelokkan cahaya 90°. Cermin setengah tembus (kepingan bergaris dua) membuat dua berkas berwarna sama: satu lurus, satu dibelokkan. Setiap ketukan memutar cermin atau cermin setengah tembus 90° searah jarum jam. Sumber cahaya dan kristal tidak bergerak.',
      'Dalam permainan ini, cahaya berbeda warna bergabung saat tiba di kristal yang sama (merah + hijau = kuning, merah + biru = magenta, hijau + biru = sian). Kristal (segi enam) hanya menyala jika yang tiba tepat warna yang tergambar di dalamnya. Kurang satu warna atau lebih satu warna, ia tetap padam. Cahaya yang tidak diperlukan boleh keluar dari papan.',
    ],
    legendH: 'Simbol',
    legend: { source: 'Sumber cahaya', mirror: 'Cermin', splitter: 'Cermin setengah tembus', crystal: 'Kristal', r: 'merah', g: 'hijau', b: 'biru' },
    task: 'Lingkari kepingan yang harus diputar (tulis jumlah putarannya jika lebih dari sekali), lalu gambar dengan pensil jalan cahaya dari sumber ke kristal. Di cermin setengah tembus, gambar kedua berkasnya.',
    boards: [
      { name: 'Dua berkas berhadapan', goal: 'Pakai cahaya merah (△) dan biru (○) untuk menyalakan kristal magenta (△○) di baris kedua dari bawah dan kristal biru (○), kedua dari atas di kolom paling kanan.', taps: 'Cukup satu ketukan.', hint: 'Kedua berkas saling mendekat di baris kedua dari bawah. Kristal magenta sudah menyala sebelum apa pun diputar. Ikuti berkas biru yang dibelokkan ke atas oleh cermin setengah tembus.' },
      { name: 'Cahaya dari atas dan bawah', goal: 'Pakai cahaya merah (△) dan hijau (□) untuk menyalakan kristal kuning (△□), kedua dari atas di kolom paling kiri, dan kristal merah (△), ketiga dari atas di kolom paling kanan.', taps: 'Cukup dua ketukan.', hint: 'Kedua berkas saling mendekat di kolom C, satu turun dan satu naik, dan cermin di kolom C membelokkannya ke arah berlawanan. Kristal merah sudah menyala. Merah dan hijau harus tiba di kristal kuning lewat jalan berbeda.' },
      { name: 'Dua warna, dua kristal', goal: 'Pakai cahaya hijau (□) dan biru (○) untuk menyalakan kedua kristal sian (□○) di bagian bawah.', taps: 'Putar lima kepingan, masing-masing sekali.', hint: 'Kedua berkas berhadapan dari ujung atas dan ujung bawah kolom C. Kedua kristal sian perlu hijau dan biru bersama. Cahaya yang tidak dipakai keluar dari papan.' },
      { name: 'Menambahkan merah ke hijau', goal: 'Pakai cahaya hijau (□) dan merah (△) untuk menyalakan kristal kuning (△□) di baris ketiga, kedua dari kanan, dan kristal merah (△), ketiga dari kiri di baris paling atas.', taps: 'Putar lima kepingan, masing-masing sekali.', hint: 'Cahaya hijau turun dari baris paling atas dan sudah mengenai kristal kuning. Merah naik dari sudut kanan bawah. Ketiga cermin setengah tembus ada di baris kedua dari bawah.' },
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Ini level 91, 93, 94, dan 95 aplikasi PRISM, dari bab 4, “Mix” (mencampur).',

    page2H: 'Memikirkan pencampuran cahaya',
    page2Note: 'Papan selesai = papan setelah halaman depan diselesaikan. Papan awal = sebelum apa pun diputar.',
    concepts: [
      {
        h: 'Cahaya bercampur dengan menjumlahkan warna',
        body: 'Cat bercampur karena warna mengambil cahaya, sedangkan cahaya bercampur karena warna saling dijumlahkan. Saat cahaya merah dan hijau masuk ke mata bersama, kita melihat kuning. Permainan ini menyederhanakannya: pencampuran terjadi di kristal, dan warna yang tiba di sana dikumpulkan.',
        q: 'Pada papan 2 yang sudah selesai, dua warna apa yang tiba di kristal kuning A2? Dari arah mana masing-masing datang?',
        q2: 'Warna apa yang dihasilkan merah dan biru bersama, dan bentuk apa yang tergambar di kristalnya? Di papan mana muncul warna hasil hijau dan biru?',
        lines: 6,
      },
      {
        h: 'Kurang satu warna, tetap padam',
        body: 'Kristal tidak menyala jika hanya satu warnanya yang tiba; semuanya harus tiba. Jika satu warna salah jalan dan pergi ke tempat lain, kristal itu tetap padam.',
        q: 'Pada papan 3 yang sudah selesai, jika hanya cermin C4 dikembalikan ke bentuk awal, warna apa yang tiba di kristal D5 dan F5? Apakah menyala?',
        q2: 'Pada papan 2 yang sudah selesai, jika hanya cermin setengah tembus E3 dikembalikan ke bentuk awal, apa yang terjadi pada kristal A2 dan F3?',
        lines: 6,
      },
      {
        h: 'Satu warna, dua kristal',
        body: 'Cahaya berwarna yang mengenai cermin setengah tembus menjadi dua berkas berwarna sama. Satu berkas bisa menyalakan dua kristal, dan satu cermin setengah tembus bisa membagi dua warna berbeda secara bergantian.',
        q: 'Pada papan 3 yang sudah selesai, warna cahaya apa yang tiba di cermin setengah tembus D4? Untuk tiap warna, ke kristal mana kedua berkasnya pergi?',
        q2: 'Pada papan 1 yang sudah selesai, jika hanya cermin setengah tembus C5 diputar sekali lagi, warna apa yang tiba di kristal D5 dan F2? Kristal mana yang menyala?',
        lines: 6,
      },
      {
        h: 'Satu cermin dipakai dua kali',
        body: 'Cahaya bisa mengenai cermin yang sama dua kali. Jika sekali datang dari kiri dan sekali dari kanan, bentuk cermin yang sama membelokkan kedua berkas ke arah berbeda. Jadi saat memutar cermin, kamu harus memeriksa semua jalan yang melewatinya.',
        q: 'Pada papan 4 yang sudah selesai, berapa kali merah mengenai cermin E4? Dari arah mana tiap berkas datang, dan ke arah mana dibelokkan?',
        q2: 'Pada papan 4 yang sudah selesai, jika hanya cermin E4 dikembalikan ke bentuk awal, warna apa yang tiba di kristal E3 dan C1? Kristal mana yang menyala?',
        lines: 6,
      },
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk memainkan teka-teki cahaya harian di peramban, tiga papan baru setiap hari. Ada papan yang mencampur cahaya berbeda warna.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Pencampuran cahaya berkaitan dengan materi cahaya pada IPA SMP fase D, dan pemantulan dengan IPA SD fase C. Cermin setengah tembus adalah pengayaan.',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Jawaban dan penjelasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada gambar jawaban',
    beamLegend: { r: 'merah', g: 'hijau', b: 'biru', tap: 'jumlah ketukan' },
    answers: [
      { taps: 'Putar cermin C4 sekali. Biarkan cermin setengah tembus C5 serta cermin D4 dan D2.', path: 'Merah dari F5 ke kiri melewati E5 dan tiba di kristal D5. Biru dari A5 ke kanan melewati B5 dan terbagi di cermin setengah tembus C5. Berkas yang lurus tiba di D5 dan bergabung dengan merah menjadi magenta (D5 sudah menyala di papan awal). Berkas yang dibelokkan ke atas berbelok ke kanan di cermin C4 (di papan awal ia berbelok ke kiri dan keluar papan di A4), naik di cermin D4, melewati D3, berbelok ke kanan di cermin D2, melewati E2, dan tiba di kristal biru F2.' },
      { taps: 'Putar cermin setengah tembus E3 dan cermin A3 masing-masing sekali. Biarkan cermin C3 dan E2.', path: 'Merah dari C1 turun melewati C2, berbelok ke kanan di cermin C3, melewati D3, dan terbagi di cermin setengah tembus E3. Berkas yang lurus tiba di kristal merah F3 (sudah menyala di papan awal). Berkas yang naik berbelok ke kiri di cermin E2, melewati D2, C2 (bersilangan dengan merah yang turun), dan B2, lalu tiba di A2. Hijau dari C6 naik melewati C5 dan C4, berbelok ke kiri di cermin C3 (sisi lain cermin yang dipakai merah), melewati B3, naik di cermin A3, dan tiba di A2. A2 mendapat merah dan hijau: kuning.' },
      { taps: 'Putar masing-masing sekali: cermin C4, D3, E4, dan E5 serta cermin setengah tembus D4. Biarkan cermin setengah tembus C3.', path: 'Hijau dari C1 turun melewati C2 dan terbagi di cermin setengah tembus C3. Berkas yang terus turun berbelok ke kiri di cermin C4, melewati B4, dan keluar papan di A4. Berkas yang berbelok ke kanan turun di cermin D3 dan terbagi di cermin setengah tembus D4: berkas lurusnya tiba di kristal D5, dan berkas beloknya turun di cermin E4, berbelok ke kanan di cermin E5, dan tiba di kristal F5. Biru dari C6 naik melewati C5, berbelok ke kanan di cermin C4 (sisi lain cermin yang dipakai hijau), dan terbagi di D4: berkas yang turun tiba di D5, dan berkas lurus lewat cermin E4 dan E5 sampai F5. Kedua kristal mendapat hijau dan biru: sian.' },
      { taps: 'Putar masing-masing sekali: cermin F4 dan E4 serta cermin setengah tembus E5, D5, dan C5. Biarkan cermin D4.', path: 'Hijau dari E1 turun melewati E2 dan tiba di kristal kuning E3 (sejak papan awal). Merah dari F6 naik melewati F5, berbelok ke kiri di cermin F4, turun di cermin E4, dan terbagi di cermin setengah tembus E5. Berkas yang terus turun keluar papan di E6. Berkas yang berbelok ke kiri terbagi lagi di cermin setengah tembus D5. Berkas yang naik berbelok ke kanan di cermin D4 dan naik di cermin E4 (kali keduanya di sana) sampai E3, lalu bergabung dengan hijau menjadi kuning. Berkas lurus terbagi sekali lagi di cermin setengah tembus C5: yang naik melewati C4, C3, dan C2 lalu tiba di kristal merah C1, dan yang lurus melewati B5 dan keluar papan di A5.' },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Merah dan hijau. Merah datang dari kanan menyusuri baris 2 (dari arah B2), dan hijau dibelokkan ke atas oleh cermin A3 lalu datang dari bawah. Merah dan biru menjadi magenta, dan kristalnya bergambar △○ (D5 di papan 1). Hijau dan biru menjadi sian (□○), yang muncul di papan 3.',
      '2. D5 dan F5 hanya mendapat hijau, jadi keduanya tidak menyala. Cermin C4 membelokkan biru ke kiri sehingga keluar papan di A4. Di papan 2, jika hanya E3 dikembalikan, berkas merah yang dibelokkan turun dan keluar papan di E6, jadi A2 hanya mendapat hijau. A2 tetap padam, dan F3 tetap mendapat merahnya dan tetap menyala.',
      '3. Hijau dan biru, masing-masing satu berkas. Hijau turun: bagian lurusnya ke D5, dan bagian beloknya lewat cermin E4 dan E5 sampai F5. Biru datang dari kiri: bagian lurusnya lewat E4 dan E5 sampai F5, dan bagian beloknya turun ke D5. Jadi kedua kristal mendapat hijau dan biru. Di papan 1, jika C5 diputar sekali lagi, bagian lurus biru tetap tiba di D5, yang tetap menyala magenta. Bagian beloknya turun dan keluar papan di C6, jadi F2 tidak mendapat cahaya dan padam.',
      '4. Dua kali. Pertama, merah yang dibelokkan ke kiri di F4 tiba dari kanan dan dibelokkan ke bawah. Kemudian, merah yang dibelokkan ke kanan di D4 tiba dari kiri dan dibelokkan ke atas. Jika hanya E4 dikembalikan, merah dari F4 langsung dibelokkan ke atas ke E3. E3 menyala dengan hijau dan merah, tetapi tidak ada merah yang turun, jadi C1 tidak mendapat cahaya dan tetap padam.',
    ],
  },

  de: {
    pageTitle: 'Grundlagen der Lichtmischung: Arbeitsblatt zum Ausdrucken, um verschiedenfarbiges Licht auf einem Kristall zu vereinen',
    navLabel: 'Arbeitsblatt zum Ausdrucken: Grundlagen der Lichtmischung',
    desc: 'Kostenloses Arbeitsblatt zum Ausdrucken: Mit dem Bleistift verfolgen, wie rotes, grünes und blaues Licht auf einem Kristall Gelb, Magenta und Cyan ergibt, auf vier Brettern aus Kapitel 4 von PRISM, dem Lichträtsel von A Driven. Für Schwarz-Weiß-Druck, mit Lösungsblatt.',
    level: 'Sekundarstufe I (auch Klasse 5–6)',
    meta: 'Sekundarstufe I · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift',
    intro: [
      'Ein Arbeitsblatt aus vier Brettern von Kapitel 4, auf denen Licht verschiedener Farben einen Kristall erreichen muss, um Gelb, Magenta oder Cyan zu ergeben. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) und einer Lösungsseite für Lehrkräfte. Auf der Vorderseite löst du ein Brett, auf dem Rot und Blau aufeinander zulaufen, eines, auf dem Rot und Grün auf getrennten Wegen kommen und Gelb ergeben, eines, das Grün und Blau gemeinsam zu zwei cyanfarbenen Kristallen schickt, und eines, das einem Kristall, den Grün schon erreicht, Rot hinzufügt. Auf der Rückseite denkst du darüber nach, wie sich Lichtmischung von Farbmischung mit Malfarben unterscheidet, was mit einem Kristall passiert, wenn eine Farbe fehlt, wie ein halbdurchlässiger Spiegel eine Farbe zu zwei Kristallen schickt, und über einen Weg, der einen Spiegel zweimal nutzt.',
      'Es lässt sich schwarz-weiß lösen: Jede Lichtfarbe hat auch ein Zeichen (Rot △, Grün □, Blau ○). Jeder Kristall zeigt die Zeichen aller Farben, die er braucht: Gelb ist △□, Magenta △○ und Cyan □○.',
      'Beim Mischen von Malfarben wird immer mehr Licht verschluckt, beim Addieren farbiger Lichter gelangt mehr Licht ins Auge. Das Spiel nutzt nur die Lichtseite und behandelt Rot, Grün und Blau als an oder aus (die Helligkeit zählt nicht). Die additive Farbmischung knüpft an die Optik im Physikunterricht der Sekundarstufe I an, die Reflexion dahinter an das Thema Licht im Sachunterricht; die Lehrpläne unterscheiden sich je nach Bundesland. Halbdurchlässige Spiegel sind ein Vertiefungsthema.',
      'Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven).',
    ],
    pdf: 'Arbeitsblatt als PDF (2 Seiten A4)',
    answersPdf: 'Lösungen als PDF (1 Seite A4)',
    print: 'Diese Seite drucken',
    answersLink: 'Lösungen mit Erklärungen ansehen →',
    worksheetLink: '← Zurück zum Arbeitsblatt',
    guideLink: 'Jedes Prinzip genauer: der Leitfaden für Lehrkräfte',
    learnLink: 'Begriff: die Mischung von farbigem Licht',

    kicker: 'PRISM-Arbeitsblatt · Grundlagen der Lichtmischung',
    title: 'Grundlagen der Lichtmischung',
    subtitle: 'Verschiedenfarbiges Licht auf einem Kristall vereinen',
    fields: ['Name', 'Klasse', 'Datum'],
    rulesH: 'So wird gespielt',
    rules: [
      'Farbiges Licht verlässt jede Lichtquelle (das Kästchen mit kleinem Pfeil) in Pfeilrichtung und läuft geradeaus, bis es auf etwas trifft. Sich kreuzende Strahlen stören sich nicht. Licht, das eine Lichtquelle oder einen Kristall erreicht, endet dort.',
      'Ein Spiegel lenkt Licht um 90° ab. Ein halbdurchlässiger Spiegel (das Teil mit zwei Linien) macht zwei Strahlen derselben Farbe: einer läuft geradeaus, einer wird abgelenkt. Jedes Antippen dreht einen Spiegel oder halbdurchlässigen Spiegel um 90° im Uhrzeigersinn. Lichtquellen und Kristalle bewegen sich nicht.',
      'In diesem Spiel verbinden sich verschiedene Lichtfarben, wenn sie denselben Kristall erreichen (Rot + Grün = Gelb, Rot + Blau = Magenta, Grün + Blau = Cyan). Ein Kristall (Sechseck) leuchtet nur, wenn genau die Farben ankommen, die in ihm gezeichnet sind. Fehlt eine Farbe oder kommt eine zu viel, bleibt er dunkel. Nicht benötigtes Licht darf das Brett verlassen.',
    ],
    legendH: 'Zeichen',
    legend: { source: 'Lichtquelle', mirror: 'Spiegel', splitter: 'Halbdurchlässiger Spiegel', crystal: 'Kristall', r: 'Rot', g: 'Grün', b: 'Blau' },
    task: 'Kreise die zu drehenden Teile ein (bei mehr als einer Drehung mit Anzahl) und zeichne mit Bleistift das Licht von den Quellen zu den Kristallen. Am halbdurchlässigen Spiegel beide Strahlen zeichnen.',
    boards: [
      { name: 'Zwei Strahlen frontal', goal: 'Bring mit dem roten (△) und dem blauen Licht (○) den Magenta-Kristall (△○) in der zweiten Reihe von unten und den blauen Kristall (○), den zweiten von oben in der rechten Spalte, zum Leuchten.', taps: 'Einmal antippen genügt.', hint: 'Die beiden Strahlen laufen in der zweiten Reihe von unten aufeinander zu. Der Magenta-Kristall leuchtet schon, bevor du etwas drehst. Verfolge den blauen Strahl, den der halbdurchlässige Spiegel nach oben lenkt.' },
      { name: 'Licht von oben und unten', goal: 'Bring mit dem roten (△) und dem grünen Licht (□) den gelben Kristall (△□), den zweiten von oben in der linken Spalte, und den roten Kristall (△), den dritten von oben in der rechten Spalte, zum Leuchten.', taps: 'Zweimal antippen genügt.', hint: 'Die beiden Strahlen laufen in Spalte C aufeinander zu, einer nach unten, einer nach oben, und der Spiegel in Spalte C lenkt sie zu entgegengesetzten Seiten ab. Der rote Kristall leuchtet schon. Rot und Grün müssen den gelben Kristall auf verschiedenen Wegen erreichen.' },
      { name: 'Zwei Farben, zwei Kristalle', goal: 'Bring mit dem grünen (□) und dem blauen Licht (○) beide Cyan-Kristalle (□○) unten zum Leuchten.', taps: 'Fünf Teile je einmal drehen.', hint: 'Die beiden Strahlen stehen sich am oberen und unteren Ende von Spalte C gegenüber. Beide Cyan-Kristalle brauchen Grün und Blau zusammen. Nicht genutztes Licht verlässt das Brett.' },
      { name: 'Rot zu Grün hinzufügen', goal: 'Bring mit dem grünen (□) und dem roten Licht (△) den gelben Kristall (△□) in der dritten Reihe, den zweiten von rechts, und den roten Kristall (△), den dritten von links in der obersten Reihe, zum Leuchten.', taps: 'Fünf Teile je einmal drehen.', hint: 'Das grüne Licht kommt von der obersten Reihe herunter und erreicht den gelben Kristall schon. Rot steigt aus der Ecke unten rechts auf. Alle drei halbdurchlässigen Spiegel liegen in der zweiten Reihe von unten.' },
    ],
    answerLine: 'Gedrehte Felder',
    extraTag: 'Vertiefung',
    appNote: 'Das sind die Level 91, 93, 94 und 95 der PRISM-App aus Kapitel 4, „Mix“ (mischen).',

    page2H: 'Über Lichtmischung nachdenken',
    page2Note: 'Gelöstes Brett = das Brett nach der Vorderseite. Startbrett = bevor etwas gedreht wird.',
    concepts: [
      {
        h: 'Licht mischt sich durch Addieren',
        body: 'Malfarben mischen sich, indem Farben Licht wegnehmen, Licht dagegen, indem Farben sich addieren. Fallen rotes und grünes Licht zusammen ins Auge, sehen wir Gelb. Das Spiel vereinfacht das: Die Mischung geschieht auf dem Kristall, und die Farben, die ihn erreichen, werden gesammelt.',
        q: 'Welche zwei Farben erreichen auf dem gelösten Brett 2 den gelben Kristall A2? Aus welcher Richtung kommt jede?',
        q2: 'Welche Farbe ergeben Rot und Blau zusammen, und welche Zeichen hat dieser Kristall? Auf welchem Brett erscheint die Farbe aus Grün und Blau?',
        lines: 6,
      },
      {
        h: 'Fehlt eine Farbe, bleibt er dunkel',
        body: 'Ein Kristall leuchtet nicht, wenn nur eine seiner Farben ankommt; alle müssen ankommen. Nimmt eine Farbe den falschen Weg und landet woanders, bleibt der Kristall dunkel.',
        q: 'Wenn auf dem gelösten Brett 3 nur der Spiegel C4 in die Startstellung zurückkommt, welche Farben erreichen die Kristalle D5 und F5? Leuchten sie?',
        q2: 'Wenn auf dem gelösten Brett 2 nur der halbdurchlässige Spiegel E3 in die Startstellung zurückkommt, was passiert mit den Kristallen A2 und F3?',
        lines: 6,
      },
      {
        h: 'Eine Farbe, zwei Kristalle',
        body: 'Farbiges Licht, das einen halbdurchlässigen Spiegel trifft, wird zu zwei Strahlen derselben Farbe. So kann ein Strahl zwei Kristalle zum Leuchten bringen, und ein halbdurchlässiger Spiegel kann nacheinander zwei Farben teilen.',
        q: 'Welche Lichtfarben erreichen auf dem gelösten Brett 3 den halbdurchlässigen Spiegel D4? Zu welchem Kristall läuft für jede Farbe jeder der beiden Strahlen?',
        q2: 'Wenn auf dem gelösten Brett 1 nur der halbdurchlässige Spiegel C5 noch einmal gedreht wird, welche Farben erreichen die Kristalle D5 und F2? Welcher leuchtet?',
        lines: 6,
      },
      {
        h: 'Ein Spiegel, zweimal genutzt',
        body: 'Licht kann denselben Spiegel zweimal erreichen. Kommt es einmal von links und einmal von rechts, lenkt dieselbe Spiegelstellung die beiden Strahlen in verschiedene Richtungen. Wer einen Spiegel dreht, muss also alle Wege prüfen, die über ihn laufen.',
        q: 'Wie oft erreicht Rot auf dem gelösten Brett 4 den Spiegel E4? Woher kommt jeder Strahl, und wohin wird er abgelenkt?',
        q2: 'Wenn auf dem gelösten Brett 4 nur der Spiegel E4 in die Startstellung zurückkommt, welche Farben erreichen die Kristalle E3 und C1? Welcher leuchtet?',
        lines: 6,
      },
    ],
    qrH: 'Ohne App ausprobieren',
    qrBody: 'Mit der Handykamera scannen und das tägliche Lichträtsel, jeden Tag drei neue Bretter, direkt im Browser spielen. Manche Bretter mischen verschiedenfarbiges Licht.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Lichtmischung knüpft an die Optik der Sekundarstufe I an, die Reflexion an den Sachunterricht (je nach Bundesland). Halbdurchlässige Spiegel sind Vertiefung.',
    license: 'CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Lösungen und Erklärungen',
    answersKicker: 'Für Lehrkräfte',
    beamLegendH: 'Das Licht in den Lösungsbildern',
    beamLegend: { r: 'Rot', g: 'Grün', b: 'Blau', tap: 'Anzahl der Drehungen' },
    answers: [
      { taps: 'Dreh den Spiegel C4 einmal. Lass den halbdurchlässigen Spiegel C5 und die Spiegel D4 und D2, wie sie sind.', path: 'Rot läuft von F5 nach links über E5 zum Kristall D5. Blau läuft von A5 nach rechts über B5 und teilt sich am halbdurchlässigen Spiegel C5. Der gerade Strahl erreicht D5 und ergibt mit Rot Magenta (D5 leuchtet schon auf dem Startbrett). Der nach oben gelenkte Strahl biegt am Spiegel C4 nach rechts ab (auf dem Startbrett bog er nach links ab, aus dem Brett bei A4), am Spiegel D4 nach oben, läuft über D3, biegt am Spiegel D2 nach rechts ab, läuft über E2 und erreicht den blauen Kristall F2.' },
      { taps: 'Dreh den halbdurchlässigen Spiegel E3 und den Spiegel A3 je einmal. Lass die Spiegel C3 und E2, wie sie sind.', path: 'Rot läuft von C1 nach unten über C2, biegt am Spiegel C3 nach rechts ab, läuft über D3 und teilt sich am halbdurchlässigen Spiegel E3. Der gerade Strahl erreicht den roten Kristall F3 (leuchtet schon zu Beginn). Der nach oben gelenkte biegt am Spiegel E2 nach links ab, läuft über D2, C2 (kreuzt das herabkommende Rot) und B2 und erreicht A2. Grün läuft von C6 nach oben über C5 und C4, biegt am Spiegel C3 (die andere Seite des Spiegels, den Rot nutzt) nach links ab, läuft über B3, biegt am Spiegel A3 nach oben ab und erreicht A2. A2 bekommt Rot und Grün: Gelb.' },
      { taps: 'Dreh je einmal: die Spiegel C4, D3, E4 und E5 und den halbdurchlässigen Spiegel D4. Lass den halbdurchlässigen Spiegel C3, wie er ist.', path: 'Grün läuft von C1 nach unten über C2 und teilt sich am halbdurchlässigen Spiegel C3. Der weiter abwärts laufende Strahl biegt am Spiegel C4 nach links ab, läuft über B4 und verlässt das Brett bei A4. Der nach rechts gelenkte biegt am Spiegel D3 nach unten ab und teilt sich am halbdurchlässigen Spiegel D4: Der gerade Strahl erreicht den Kristall D5, der abgelenkte biegt am Spiegel E4 nach unten, am Spiegel E5 nach rechts ab und erreicht den Kristall F5. Blau läuft von C6 nach oben über C5, biegt am Spiegel C4 (die andere Seite des Spiegels, den Grün nutzt) nach rechts ab und teilt sich bei D4: Der nach unten gelenkte Strahl erreicht D5, der gerade läuft über die Spiegel E4 und E5 zu F5. Beide Kristalle bekommen Grün und Blau: Cyan.' },
      { taps: 'Dreh je einmal: die Spiegel F4 und E4 und die halbdurchlässigen Spiegel E5, D5 und C5. Lass den Spiegel D4, wie er ist.', path: 'Grün läuft von E1 nach unten über E2 und erreicht den gelben Kristall E3 (schon auf dem Startbrett). Rot läuft von F6 nach oben über F5, biegt am Spiegel F4 nach links ab, am Spiegel E4 nach unten und teilt sich am halbdurchlässigen Spiegel E5. Der weiter nach unten laufende Strahl verlässt das Brett bei E6. Der nach links gelenkte teilt sich erneut am halbdurchlässigen Spiegel D5. Der nach oben gelenkte biegt am Spiegel D4 nach rechts und am Spiegel E4 (sein zweites Mal dort) nach oben ab bis E3, wo er mit Grün Gelb ergibt. Der gerade Strahl teilt sich noch einmal am halbdurchlässigen Spiegel C5: Der nach oben gelenkte läuft über C4, C3 und C2 zum roten Kristall C1, der gerade läuft über B5 und verlässt das Brett bei A5.' },
    ],
    conceptAnswersH: 'Lösungen der Rückseite',
    conceptAnswers: [
      '1. Rot und Grün. Rot kommt von rechts entlang Reihe 2 (von B2 her), und Grün wird am Spiegel A3 nach oben gelenkt und kommt von unten. Rot und Blau ergeben Magenta, sein Kristall zeigt △○ (D5 auf Brett 1). Grün und Blau ergeben Cyan (□○), das auf Brett 3 vorkommt.',
      '2. D5 und F5 bekommen nur Grün, also leuchtet keiner. Der Spiegel C4 würde Blau nach links lenken, und es verließe das Brett bei A4. Auf Brett 2 läuft, wenn nur E3 zurückgedreht wird, der abgelenkte rote Strahl nach unten und verlässt das Brett bei E6, also bekommt A2 nur Grün. A2 bleibt dunkel, F3 bekommt weiter sein Rot und leuchtet.',
      '3. Grün und Blau, je ein Strahl. Grün kommt von oben: Der gerade Teil läuft zu D5, der abgelenkte über die Spiegel E4 und E5 zu F5. Blau kommt von links: Der gerade Teil läuft über E4 und E5 zu F5, der abgelenkte nach unten zu D5. So bekommen beide Kristalle Grün und Blau. Wird auf Brett 1 C5 noch einmal gedreht, erreicht der gerade Teil von Blau weiter D5, das magenta leuchtet. Der abgelenkte Teil läuft nach unten und verlässt das Brett bei C6, also bekommt F2 kein Licht und erlischt.',
      '4. Zweimal. Zuerst kommt das bei F4 nach links gelenkte Rot von rechts und wird nach unten abgelenkt. Später kommt das bei D4 nach rechts gelenkte Rot von links und wird nach oben abgelenkt. Wird nur E4 zurückgedreht, wird das Rot aus F4 direkt nach oben zu E3 gelenkt. E3 leuchtet mit Grün und Rot, aber kein Rot läuft nach unten, also bekommt C1 kein Licht und bleibt dunkel.',
    ],
  },

  'pt-BR': {
    pageTitle: 'Mistura de luzes básica: atividade para imprimir que junta luzes de cores diferentes em um cristal',
    navLabel: 'Atividade para imprimir: Mistura de luzes básica',
    desc: 'Atividade gratuita para imprimir e seguir a lápis como a luz vermelha, verde e azul que chega a um mesmo cristal forma amarelo, magenta e ciano, em quatro tabuleiros do capítulo 4 de PRISM, o jogo de quebra-cabeças de luz da A Driven. Para impressão em preto e branco, com gabarito.',
    level: 'Anos finais do Ensino Fundamental (também 5º ano)',
    meta: 'Anos finais do EF · 2 páginas A4 + gabarito de 1 página · Material: um lápis',
    intro: [
      'Atividade feita com quatro tabuleiros do capítulo 4 em que luzes de cores diferentes precisam chegar a um mesmo cristal para formar amarelo, magenta ou ciano. Tem uma folha A4 (frente e verso) e um gabarito de uma página para o professor. Na frente, você resolve um tabuleiro em que o vermelho e o azul avançam de frente um para o outro, um em que o vermelho e o verde chegam por caminhos diferentes para formar amarelo, um que leva o verde e o azul juntos a dois cristais ciano e um que acrescenta vermelho a um cristal que o verde já alcança. No verso, você pensa na diferença entre misturar luzes e misturar tintas, no que acontece com um cristal quando falta uma cor, em como levar uma cor a dois cristais com um espelho semitransparente e em um caminho que usa o mesmo espelho duas vezes.',
      'Dá para resolver em preto e branco: cada cor de luz também tem uma forma (vermelho △, verde □, azul ○). Cada cristal mostra as formas de todas as cores de que precisa: o amarelo é △□, o magenta △○ e o ciano □○.',
      'Misturar tintas absorve cada vez mais luz, enquanto somar luzes coloridas leva mais luz ao olho. O jogo usa só o lado da luz e trata o vermelho, o verde e o azul como acesos ou apagados (o brilho não conta). A mistura de luzes se relaciona com o estudo da luz e das cores em Ciências nos anos finais do Ensino Fundamental (BNCC), e a reflexão por trás dela, com o tema luz nos anos iniciais. Os espelhos semitransparentes são um aprofundamento.',
      'Publicada sob a licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven).',
    ],
    pdf: 'Atividade em PDF (2 páginas A4)',
    answersPdf: 'Gabarito em PDF (1 página A4)',
    print: 'Imprimir esta página',
    answersLink: 'Ver respostas e explicações →',
    worksheetLink: '← Voltar à atividade',
    guideLink: 'Cada princípio em detalhe: guia para professores',
    learnLink: 'Conceito: a mistura de luzes coloridas',

    kicker: 'Atividade PRISM · Mistura de luzes básica',
    title: 'Mistura de luzes básica',
    subtitle: 'Junte luzes de cores diferentes em um mesmo cristal',
    fields: ['Nome', 'Turma', 'Data'],
    rulesH: 'Como jogar',
    rules: [
      'A luz colorida sai de cada fonte de luz (o quadrado com uma setinha) no sentido da seta e segue reta até encontrar algo. Feixes que se cruzam não se atrapalham. A luz que chega a uma fonte de luz ou a um cristal termina ali.',
      'Um espelho desvia a luz em 90°. Um espelho semitransparente (a peça de duas linhas) forma dois feixes da mesma cor: um segue reto e o outro é desviado. Cada toque gira um espelho ou espelho semitransparente 90° no sentido horário. Fontes de luz e cristais não se movem.',
      'Neste jogo, luzes de cores diferentes se combinam quando chegam ao mesmo cristal (vermelho + verde = amarelo, vermelho + azul = magenta, verde + azul = ciano). Um cristal (hexágono) só acende se receber exatamente as cores desenhadas nele. Se faltar uma cor ou sobrar outra, ele fica apagado. A luz que não for necessária pode sair do tabuleiro.',
    ],
    legendH: 'Símbolos',
    legend: { source: 'Fonte de luz', mirror: 'Espelho', splitter: 'Espelho semitransparente', crystal: 'Cristal', r: 'vermelho', g: 'verde', b: 'azul' },
    task: 'Circule as peças que devem girar (anote quantas vezes, se for mais de uma) e desenhe a lápis a luz das fontes até os cristais. Em um espelho semitransparente, desenhe os dois feixes.',
    boards: [
      { name: 'Dois feixes de frente', goal: 'Use a luz vermelha (△) e a azul (○) para acender o cristal magenta (△○) da segunda fileira de baixo para cima e o cristal azul (○), segundo de cima na coluna da direita.', taps: 'Basta um toque.', hint: 'Os dois feixes avançam um em direção ao outro pela segunda fileira de baixo para cima. O cristal magenta já está aceso antes de você girar algo. Siga o feixe azul que o espelho semitransparente desvia para cima.' },
      { name: 'Luz de cima e de baixo', goal: 'Use a luz vermelha (△) e a verde (□) para acender o cristal amarelo (△□), segundo de cima na coluna da esquerda, e o cristal vermelho (△), terceiro de cima na coluna da direita.', taps: 'Bastam dois toques.', hint: 'Os dois feixes avançam um em direção ao outro pela coluna C, um descendo e outro subindo, e o espelho da coluna C os desvia para lados opostos. O cristal vermelho já está aceso. O vermelho e o verde precisam chegar ao amarelo por caminhos diferentes.' },
      { name: 'Duas cores, dois cristais', goal: 'Use a luz verde (□) e a azul (○) para acender os dois cristais ciano (□○) da parte de baixo.', taps: 'Gire cinco peças, uma vez cada.', hint: 'Os dois feixes ficam de frente, um no alto e outro na base da coluna C. Os dois cristais ciano precisam do verde e do azul juntos. A luz que você não usa sai do tabuleiro.' },
      { name: 'Somar vermelho ao verde', goal: 'Use a luz verde (□) e a vermelha (△) para acender o cristal amarelo (△□) da terceira fileira, segundo da direita, e o cristal vermelho (△), terceiro da esquerda na fileira de cima.', taps: 'Gire cinco peças, uma vez cada.', hint: 'A luz verde desce da fileira de cima e já chega ao cristal amarelo. O vermelho sobe do canto inferior direito. Os três espelhos semitransparentes estão na segunda fileira de baixo para cima.' },
    ],
    answerLine: 'Casas giradas',
    extraTag: 'Aprofundamento',
    appNote: 'São as fases 91, 93, 94 e 95 do app PRISM, do capítulo 4, “Mix” (misturar).',

    page2H: 'Pensando na mistura de luzes',
    page2Note: 'Tabuleiro resolvido = o tabuleiro depois de resolver a frente. Tabuleiro inicial = antes de girar qualquer peça.',
    concepts: [
      {
        h: 'A luz se mistura somando cores',
        body: 'A tinta se mistura porque as cores tiram luz; a luz, porque as cores se somam. Quando a luz vermelha e a verde entram juntas no olho, vemos amarelo. O jogo simplifica isso: a mistura acontece no cristal, e as cores que chegam a ele se juntam.',
        q: 'No tabuleiro 2 resolvido, quais duas cores chegam ao cristal amarelo A2? De que lado vem cada uma?',
        q2: 'Que cor o vermelho e o azul formam juntos, e que formas estão desenhadas nesse cristal? Em qual tabuleiro aparece a cor formada pelo verde e pelo azul?',
        lines: 6,
      },
      {
        h: 'Se falta uma cor, não acende',
        body: 'Um cristal não acende quando chega só uma das suas cores: todas precisam chegar. Se uma cor pega o caminho errado e vai para outro lugar, o cristal fica apagado.',
        q: 'No tabuleiro 3 resolvido, se você voltar só o espelho C4 à posição inicial, que cores chegam aos cristais D5 e F5? Eles acendem?',
        q2: 'No tabuleiro 2 resolvido, se você voltar só o espelho semitransparente E3 à posição inicial, o que acontece com os cristais A2 e F3?',
        lines: 6,
      },
      {
        h: 'Uma cor, dois cristais',
        body: 'A luz colorida que chega a um espelho semitransparente vira dois feixes da mesma cor. Um só feixe pode acabar acendendo dois cristais, e um mesmo espelho semitransparente pode dividir duas cores diferentes.',
        q: 'No tabuleiro 3 resolvido, que cores de luz chegam ao espelho semitransparente D4? Para cada cor, a que cristal chega cada um dos dois feixes?',
        q2: 'No tabuleiro 1 resolvido, se você girar só o espelho semitransparente C5 mais uma vez, que cores chegam aos cristais D5 e F2? Qual acende?',
        lines: 6,
      },
      {
        h: 'Um espelho usado duas vezes',
        body: 'A luz pode chegar duas vezes ao mesmo espelho. Se chega uma vez pela esquerda e outra pela direita, a mesma posição do espelho desvia os dois feixes para lados diferentes. Por isso, ao girar um espelho, é preciso conferir todos os caminhos que passam por ele.',
        q: 'No tabuleiro 4 resolvido, quantas vezes o vermelho chega ao espelho E4? De que lado vem cada feixe e para onde é desviado?',
        q2: 'No tabuleiro 4 resolvido, se você voltar só o espelho E4 à posição inicial, que cores chegam aos cristais E3 e C1? Qual acende?',
        lines: 6,
      },
    ],
    qrH: 'Experimente sem o app',
    qrBody: 'Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, três tabuleiros novos todo dia. Alguns tabuleiros misturam luzes de cores diferentes.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'A mistura de luzes se relaciona com luz e cores em Ciências nos anos finais do EF, e a reflexão com os anos iniciais. Espelhos semitransparentes são aprofundamento.',
    license: 'CC BY-NC 4.0: compartilhe e adapte sem fins comerciais, citando PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Respostas e explicações',
    answersKicker: 'Para professores',
    beamLegendH: 'A luz nos desenhos das respostas',
    beamLegend: { r: 'vermelho', g: 'verde', b: 'azul', tap: 'número de toques' },
    answers: [
      { taps: 'Gire uma vez o espelho C4. Deixe como estão o espelho semitransparente C5 e os espelhos D4 e D2.', path: 'O vermelho sai de F5 para a esquerda, passa por E5 e chega ao cristal D5. O azul sai de A5 para a direita, passa por B5 e se divide no espelho semitransparente C5. O feixe que segue reto chega a D5 e se junta ao vermelho para formar magenta (D5 já está aceso no tabuleiro inicial). O feixe que sobe vira à direita no espelho C4 (no tabuleiro inicial virava à esquerda e saía do tabuleiro por A4), sobe no espelho D4, passa por D3, vira à direita no espelho D2, passa por E2 e chega ao cristal azul F2.' },
      { taps: 'Gire uma vez o espelho semitransparente E3 e uma vez o espelho A3. Deixe como estão os espelhos C3 e E2.', path: 'O vermelho desce de C1, passa por C2, vira à direita no espelho C3, passa por D3 e se divide no espelho semitransparente E3. O feixe que segue reto chega ao cristal vermelho F3 (já aceso no tabuleiro inicial). O que sobe vira à esquerda no espelho E2, passa por D2, C2 (cruzando o vermelho que desce) e B2, e chega a A2. O verde sobe de C6, passa por C5 e C4, vira à esquerda no espelho C3 (a outra face do espelho que o vermelho usa), passa por B3, sobe no espelho A3 e chega a A2. A2 recebe vermelho e verde: amarelo.' },
      { taps: 'Gire uma vez cada: os espelhos C4, D3, E4 e E5 e o espelho semitransparente D4. Deixe como está o espelho semitransparente C3.', path: 'O verde desce de C1, passa por C2 e se divide no espelho semitransparente C3. O feixe que continua descendo vira à esquerda no espelho C4, passa por B4 e sai do tabuleiro por A4. O que vira à direita desce no espelho D3 e se divide no espelho semitransparente D4: o feixe reto chega ao cristal D5, e o desviado desce no espelho E4, vira à direita no espelho E5 e chega ao cristal F5. O azul sobe de C6, passa por C5, vira à direita no espelho C4 (a outra face do espelho que o verde usa) e se divide em D4: o feixe que desce chega a D5, e o reto passa pelos espelhos E4 e E5 até F5. Os dois cristais recebem verde e azul: ciano.' },
      { taps: 'Gire uma vez cada: os espelhos F4 e E4 e os espelhos semitransparentes E5, D5 e C5. Deixe como está o espelho D4.', path: 'O verde desce de E1, passa por E2 e chega ao cristal amarelo E3 (desde o tabuleiro inicial). O vermelho sobe de F6, passa por F5, vira à esquerda no espelho F4, desce no espelho E4 e se divide no espelho semitransparente E5. O feixe que continua descendo sai do tabuleiro por E6. O que vira à esquerda se divide de novo no espelho semitransparente D5. O feixe que sobe vira à direita no espelho D4 e sobe no espelho E4 (sua segunda vez ali) até E3, onde se junta ao verde para formar amarelo. O feixe reto se divide mais uma vez no espelho semitransparente C5: o que sobe passa por C4, C3 e C2 e chega ao cristal vermelho C1, e o reto passa por B5 e sai do tabuleiro por A5.' },
    ],
    conceptAnswersH: 'Respostas do verso',
    conceptAnswers: [
      '1. Vermelho e verde. O vermelho chega pela direita ao longo da fileira 2 (do lado de B2), e o verde é desviado para cima no espelho A3 e chega por baixo. O vermelho e o azul formam magenta, e o cristal dele tem △○ (D5 do tabuleiro 1). O verde e o azul formam ciano (□○), que aparece no tabuleiro 3.',
      '2. D5 e F5 recebem só verde, então nenhum acende. O espelho C4 desviaria o azul para a esquerda, e ele sairia do tabuleiro por A4. No tabuleiro 2, se você voltar só E3, o feixe vermelho desviado desce e sai do tabuleiro por E6, então A2 recebe só verde. A2 fica apagado, e F3 continua recebendo seu vermelho e continua aceso.',
      '3. Verde e azul, um feixe de cada. O verde desce: sua parte reta vai a D5, e a desviada passa pelos espelhos E4 e E5 até F5. O azul vem da esquerda: sua parte reta passa por E4 e E5 até F5, e a desviada desce até D5. Assim, os dois cristais recebem verde e azul. No tabuleiro 1, se você girar C5 mais uma vez, a parte reta do azul continua chegando a D5, que segue aceso em magenta. A parte desviada desce e sai do tabuleiro por C6, então F2 não recebe luz e se apaga.',
      '4. Duas vezes. Primeiro, o vermelho desviado para a esquerda em F4 chega ao espelho pela direita e é desviado para baixo. Depois, o vermelho desviado para a direita em D4 chega pela esquerda e é desviado para cima. Se você voltar só E4, o vermelho que vem de F4 sobe direto até E3. E3 acende com verde e vermelho, mas nenhum vermelho desce, então C1 não recebe luz e continua apagado.',
    ],
  },
};

export default {
  slug: 'light-mixing-basics',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-08',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [93, 'C', 1],
    mirror: [91, 'C', 4],
    splitter: [91, 'C', 5],
    crystal: [91, 'F', 2],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'light-mixing',
  text: TEXT,
};
