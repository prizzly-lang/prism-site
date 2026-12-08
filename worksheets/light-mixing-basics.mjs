/**
 * 학습지 A10 「빛의 합성 기초」(`/worksheets/light-mixing-basics/`)의 판과 한·영 문구.
 * 시리즈 A(챕터 연습)의 열째 장: 4챕터 「혼합」(빛의 합성) 기초. 그리는 쪽은 `worksheet-page.mjs`.
 * 한국어·영어만 쓴다(`worksheet-page.mjs`는 `text`에 있는 언어만 페이지를 만든다: `wsLangsOf`, `worksheetsIn`).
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
 * 일본어·중국어·스페인어·프랑스어는 만들지 않았다(이 학습지는 ko·en만).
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
