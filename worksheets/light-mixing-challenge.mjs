/**
 * 학습지 A12 「빛의 합성 도전」(`/worksheets/light-mixing-challenge/`)의 판과 15개 언어 문구(ko·en을 쓰고 검수한 뒤 2026-12-12 번역 에이전트 3개로 13개 언어를 더함).
 * 시리즈 A(챕터 연습)의 열두째 장: 4챕터 「혼합」(빛의 합성) 도전. 그리는 쪽은 `worksheet-page.mjs`.
 * `worksheet-page.mjs`는 `text`에 있는 언어마다 페이지를 만든다(`wsLangsOf`, `worksheetsIn`).
 *
 * ## 판
 * 앱 137, 139, 141, 142번 판(4챕터, par 7·7·8·8, 모두 6×6, 색 광원 둘). 137은 벽 1개(E5), 139는 벽 2개(E1·A4).
 * A10의 91·93·94·95번, A11의 103·111·117·125번, path-of-light의 92번은 쓰지 않았다. prism 저장소
 * `tools/make-worksheet-boards.ts --sheet light-mixing-challenge --site ../prism-site-wt`가 판 그림을 그리고 정답이 하나뿐인지
 * (countSolutions), 탭 합이 par와 같은지(solve) 다시 확인한다. 아래 길은 엔진(`src/engine/beam.ts`의 makeBoard·Tracer·pieceAt,
 * 반사표 REFLECT)을 불러 칸별로 빛을 따라간 scratch 추적 스크립트(2026-12-12)의 출력이고, 결정이 받은 색은 같은 엔진의
 * Tracer.trace 결과다(스크립트가 따라간 색과 Tracer 결과가 결정마다 같은지 대조했다). 「처음 판」은 아무것도 안 돌린 판,
 * 「풀린 판」은 정답 탭을 모두 적용한 판. 규칙은 A10·A11 머리 주석과 같다(결정에서만 색 비트를 OR로 쌓고, 그려진 색과 정확히
 * 같아야 켜진다. 거울 rot 0 「/」, rot 1 「\」). 벽(type 'wall', 판 그림에서 빗금 친 네모)은 beam.ts에서 빛을 흡수한다
 * (`case 'wall': case 'emitter': break; // 흡수`). 광원에 닿은 빛도 같은 줄에서 멈춘다. 거울과 반투명 거울은
 * ORIENTATIONS가 2라 두 번 돌리면 처음 모양으로 돌아온다(types.ts).
 *   137번(par 7, 위 D1에서 아래로 초록, 오른쪽 F3에서 왼쪽으로 빨강, 결정 E4 노랑·C6·A5·B1 초록, 벽 E5):
 *         처음 판: 초록은 D2를 지나 D3 거울 「\」에서 오른쪽으로 E3을 지나 F3 광원에서 끝, 빨강은 E3을 지나 D3 「\」에서 위로 D2를
 *         지나 D1 광원에서 끝. 두 빛이 서로의 광원에서 멈춰 결정 넷 모두 아무것도 못 받는다.
 *         돌리는 것: C3, D3, D5 거울, C4, D4, C5, B5 반투명 거울 한 번씩(그대로 두는 조각 없음).
 *         풀린 판: 초록이 D3 「/」에서 왼쪽, C3 「/」에서 아래로 C4 「\」에서 둘. 곧게 C5 「/」에서 둘: 곧게 C6 결정(위에서),
 *         왼쪽으로 B5 「\」에서 둘: 곧게 A5 결정(오른쪽에서), 위로 B4, B3, B2를 지나 B1 결정(아래에서). C4에서 오른쪽으로 꺾인
 *         초록은 D4 「\」에 왼쪽에서 닿아 곧게 E4 결정, 아래로 꺾여 D5 거울 「\」에서 오른쪽으로 E5 벽에서 끝.
 *         빨강은 E3을 지나 D3 「/」에서 아래로 D4에 위에서 닿아 곧게 D5 「\」에서 오른쪽 E5 벽, 오른쪽으로 꺾여 E4 결정(왼쪽에서).
 *         D4에서 오른쪽으로 나가는 빛과 아래로 나가는 빛 모두 빨강과 초록을 함께 싣는다. E4는 노랑으로 켜진다.
 *         뒷면 확인(엔진): D5만 처음 모양(「/」)이면 D4에서 내려온 빨강·초록이 D5에서 왼쪽으로 꺾여 C5 반투명 거울로 들어가
 *         C6·A5·B1이 모두 빨강+초록(노랑)을 받아 꺼지고 E4만 켜져 있다. E5 벽을 지운 판(같은 탭)에서는 그 빛이 F5를 지나
 *         오른쪽 판 밖으로 나가고 결정 넷은 모두 켜져 있다(정답 수 1, 최소 탭 7 그대로).
 *   139번(par 7, 아래 D6에서 위로 파랑, 오른쪽 F5에서 왼쪽으로 빨강, 결정 C5 자홍·D1·A1 파랑, 벽 E1·A4):
 *         처음 판: 파랑은 D5를 지나 D4 반투명 거울 「/」에서 둘: 곧게 D3 거울 「\」에서 왼쪽으로 C3, B3, A3을 지나 판 밖, 오른쪽으로
 *         E4, F4를 지나 판 밖. 빨강은 E5, D5를 지나 C5 결정(오른쪽에서). C5는 빨강만, D1·A1은 아무것도. 빨강 길에는 조각이 없다.
 *         돌리는 것: B1, A2, D3, E3 거울, E2, C4, D4 반투명 거울 한 번씩. B4 반투명 거울 「\」은 그대로.
 *         풀린 판: 파랑이 D4 「\」에서 둘. 곧게 D3 「/」에서 오른쪽, E3 「/」에서 위로 E2 「\」에서 둘: 곧게 E1 벽에서 끝, 왼쪽으로
 *         D2, C2, B2를 지나 A2 거울 「\」에서 위로 A1 결정(아래에서). D4에서 왼쪽으로 꺾인 파랑은 C4 「/」에서 둘: 아래로 C5 결정
 *         (위에서, 빨강과 합쳐 자홍), 곧게 B4 「\」에서 둘: 곧게 A4 벽에서 끝, 위로 B3, B2를 지나 B1 거울 「/」에서 오른쪽으로 C1을
 *         지나 D1 결정(왼쪽에서). 파랑 한 광원이 결정 셋에 모두 닿고, 남는 두 갈래는 벽 둘에서 끝난다.
 *         뒷면 확인(엔진): 풀린 판에서 B4만 한 번 돌리면(「/」) B4에서 꺾인 파랑이 아래로 B5, B6을 지나 판 밖이라 D1만 꺼지고 C5·A1은
 *         켜져 있다. 벽 E1만, A4만, 둘 다 지운 판(같은 탭) 모두 세 결정이 켜져 있고 정답 수 1, 최소 탭 7 그대로(E1 자리에서는 위로,
 *         A4 자리에서는 왼쪽으로 판 밖).
 *   141번(par 8, 위 E1에서 아래로 빨강, 왼쪽 A2에서 오른쪽으로 파랑, 결정 D2 자홍·F3 파랑·F4·C6 빨강, 벽 없음):
 *         처음 판: 빨강은 E2를 지나 E3 반투명 거울 「\」에서 둘: 곧게 E4 「\」에서 둘(곧게 E5 거울 「/」에서 왼쪽으로 D5~A5를 지나 판 밖,
 *         오른쪽으로 F4 결정), 오른쪽으로 F3 결정. 파랑은 B2를 지나 C2 「/」에서 둘: 곧게 D2 결정, 위로 C1을 지나 판 밖.
 *         F4만 켜지고, F3은 빨강을, D2는 파랑만 받아 꺼져 있다. C6은 아무것도.
 *         돌리는 것: C2, D3, E3, E4 반투명 거울, C3, C4, E5, F5 거울 한 번씩(그대로 두는 조각 없음).
 *         풀린 판: 빨강이 E3 「/」에서 둘. 곧게 E4 「/」에서 둘: 곧게 E5 「\」에서 오른쪽, F5 「/」에서 위로 F4 결정(아래에서),
 *         왼쪽으로 D4를 지나 C4 「/」에서 아래로 C5를 지나 C6 결정(위에서). E3에서 왼쪽으로 꺾인 빨강은 D3 「\」에 오른쪽에서 닿아
 *         위로 D2 결정(아래에서), 곧게 C3 「\」에서 위로 C2 「\」에서 둘: 곧게 C1을 지나 판 밖, 왼쪽으로 B2를 지나 A2 광원에서 끝.
 *         파랑은 C2 「\」에서 둘: 곧게 D2 결정(왼쪽에서), 아래로 C3 「\」에서 오른쪽으로 D3에 왼쪽에서 닿아 아래로 D4, D5, D6을 지나
 *         판 밖, 곧게 E3 「/」에서 둘: 곧게 F3 결정(왼쪽에서), 위로 E2를 지나 E1 광원에서 끝. D3은 빨강(오른쪽에서)과 파랑(왼쪽에서)을 서로 반대쪽에서 받는다(2026-12-12 검수로 C3을 뺌).
 *         D4 빈칸에서 왼쪽으로 가는 빨강과 아래로 가는 파랑이 엇갈린다. D2는 파랑(왼쪽)과 빨강(아래)을 받아 자홍.
 *         뒷면 확인(엔진): E3만 처음 모양(「\」)이면 빨강이 E3에서 오른쪽 F3으로 가고 왼쪽 갈래가 없어진다. 파랑은 E3에서 아래로 꺾여
 *         E4에서 빨강의 두 길을 따라간다. D2=파랑만, F3·F4·C6=빨강+파랑(자홍)이라 넷 다 꺼진다.
 *   142번(par 8, 오른쪽 위 F1에서 왼쪽으로 파랑, 오른쪽 아래 F6에서 위로 초록, 결정 D5 청록·A6·A1·C6 파랑, 벽 없음):
 *         처음 판: 파랑은 E1을 지나 D1 거울 「\」에서 위로 판 밖, 초록은 F5를 지나 F4 거울 「/」에서 오른쪽 판 밖. 아무 결정에도 안 닿는다.
 *         돌리는 것: B1, D1, A4, D4, F4 거울, B4, C4, C5 반투명 거울 한 번씩(그대로 두는 조각 없음).
 *         풀린 판: 파랑이 D1 「/」에서 아래로 D2, D3을 지나 D4 「/」에서 왼쪽으로 C4 「/」에서 둘: 곧게 B4 「\」에서 둘(곧게 A4 「/」에서
 *         아래로 A5를 지나 A6 결정, 위로 B3, B2를 지나 B1 「\」에서 왼쪽으로 A1 결정), 아래로 C5 「\」에서 둘(곧게 C6 결정, 오른쪽으로
 *         D5 결정에 왼쪽에서). 초록은 F4 「\」에서 왼쪽으로 E4를 지나 D4 「/」에서 아래로 D5 결정(위에서). D4 한 거울이 파랑을 왼쪽으로,
 *         초록을 아래로 꺾는다. 남는 갈래가 없다(모든 갈래가 결정에서 끝).
 *         엔진 확인(뒷면에는 안 씀): D4만 처음 모양이면 파랑은 F6 광원에서, 초록은 F1 광원에서 끝나 넷 다 꺼진다. F4만 처음 모양이면 D5는
 *         파랑만 받아 꺼지고 파란 결정 셋은 켜져 있다.
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절 표)
 * A10·A11과 같다. 빛의 합성: 한국 2022 개정 중학교 [9과10-03], NGSS 없음, 영국 없음(표 그대로). 바탕이 되는 반사는 초5~6 [6과02-02].
 * 반투명 거울과 벽은 교과 밖 심화(벽은 게임의 조각). 영어판은 NGSS·영국에 이름이 없다고만 쓰고 대응 표준을 지어내지 않는다.
 * 가산(빛)과 감산(물감·잉크)의 차이, 게임이 세 색을 켜짐/꺼짐으로만 세는 단순화를 A10·A11·개념 페이지와 다른 문장으로 밝힌다.
 *
 * ## 뒷면
 * A10(혼합의 기본, 모자란 색, 한 색을 두 결정에, 거울을 두 번), A11(한 광원이 두 종류의 결정, 색이 하나 더 와도 꺼짐, 두 색이 한 길,
 * 엇갈림), A9(남는 색은 판 밖·벽·광원에서 끝나야 함)와 다른 각도:
 *   1. 남는 갈래를 결정에서 떼어 놓는 거울(137 D5, 되돌리면 초록 결정 셋이 노랑을 받음).
 *   2. 벽은 빛이 끝나는 자리일 뿐(139 벽 둘을 지워도 결과가 같다는 엔진 반사실, 141의 광원에서 끝나는 빛).
 *   3. 조각 하나가 네 결정을 모두 바꾼다(141 E3, 두 색이 D3에서 서로 반대쪽으로 지나감).
 *   4. 심화: 탭 수가 par보다 많아지는 까닭(거울·반투명 거울은 모양이 둘이라 조각마다 탭 수의 홀짝이 정해지고, 군더더기 탭은 늘
 *      둘씩 붙는다. 139 B4를 한 번 돌리면 D1만 꺼짐).
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다. 기호 설명에 벽(137 E5)을 더했다.
 *
 * ## 쓰지 않은 것
 * 가격. 「계정」. 굴절·렌즈(게임이 다루지 않는다). 원뿔세포·화면 점·손전등 실험(개념 페이지 learn/light-mixing.mjs)은 되풀이하지 않았다.
 * 판 이름·목표·힌트·뒷면·정답 문장은 A10(light-mixing-basics.mjs), A11(light-mixing-practice.mjs), learn/light-mixing.mjs,
 * A6·A9(beam-splitter-challenge, prism-challenge)의 문장을 옮기지 않고 새로 썼다. 기호 설명, 라이선스, 저작권 줄, 화면 링크 문구
 * (pdf·print 등)는 공통 틀 그대로다. 「푸는 방법」은 A11의 세 줄에 벽 한 문장을 더해 고쳐 썼다.
 * QR은 체험판에 4챕터가 없어서 A10·A11처럼 오늘의 퍼즐(`/daily/`)로 간다.
 */

const BOARDS = [
  { id: 137, chapter: 4, taps: { D3: 1, C3: 1, C4: 1, D4: 1, B5: 1, C5: 1, D5: 1 } },
  { id: 139, chapter: 4, taps: { B1: 1, A2: 1, E2: 1, D3: 1, E3: 1, C4: 1, D4: 1 } },
  { id: 141, chapter: 4, taps: { C2: 1, C3: 1, D3: 1, E3: 1, C4: 1, E4: 1, E5: 1, F5: 1 } },
  { id: 142, chapter: 4, taps: { B1: 1, D1: 1, A4: 1, B4: 1, C4: 1, D4: 1, F4: 1, C5: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '빛의 합성 도전: 남는 빛을 결정에서 떼어 놓으며 색을 맞추는 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 빛의 합성 도전',
    desc: '조각을 일곱 번에서 여덟 번 돌려야 하는 4챕터 판 네 개에서, 섞인 색 결정과 한 색 결정을 함께 켜고 남는 빛을 벽이나 판 밖으로 보내는 무료 인쇄용 학습지입니다. 에이드리븐(A Driven)이 만든 광학 퍼즐 게임 PRISM의 판입니다. 흑백 인쇄용, 정답지 포함.',
    level: '중학교',
    meta: '중학교 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '빛의 합성 학습지의 세 번째 장입니다. 판마다 조각을 일곱 번이나 여덟 번 돌려야 하고, 섞인 색 결정 옆에 한 색 결정이 여럿 있어서 필요한 빛을 보내는 것만큼 남는 빛을 치우는 일이 중요합니다. 학생용 A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면의 네 판 가운데 두 판에는 빛을 멈추는 벽이 있습니다. 뒷면에서는 남는 갈래를 어디로 보낼지, 벽이 하는 일, 조각 하나가 판 전체를 바꾸는 경우, 돌린 횟수가 최소 횟수보다 늘어나는 까닭을 생각합니다.',
      '흑백 인쇄로도 풀 수 있게 빛의 색마다 도형을 붙였습니다(빨강 △, 초록 □, 파랑 ○). 결정 안의 도형은 그 결정이 받아야 할 색입니다. 노랑은 △□, 자홍은 △○, 청록은 □○입니다.',
      '색 빛을 겹치면 눈에 오는 빛이 더해지고(가산 혼합), 물감이나 잉크를 겹치면 저마다 빛을 조금씩 빨아들여 남는 빛이 줄어듭니다(감산 혼합). 이 학습지는 빛을 겹치는 쪽만 다룹니다. 게임은 빨강·초록·파랑이 각각 왔는지 안 왔는지만 따지고 밝기는 세지 않으며, 색은 결정에서만 합칩니다. 교육과정으로는 중학교 과학 빛의 합성([9과10-03] 관련)에 닿고, 빛의 반사는 초등 5~6학년([6과02-02] 관련)에서 먼저 배웁니다. 반투명 거울과 벽은 교과서에 없는 심화 내용입니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 합성',

    kicker: 'PRISM 학습지 · 빛의 합성 도전',
    title: '빛의 합성 도전',
    subtitle: '보낼 빛은 결정으로, 남는 빛은 다른 데로',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(작은 화살표가 달린 네모 상자)에서 색 빛이 화살표 쪽으로 나가 무언가를 만날 때까지 곧게 갑니다. 엇갈리는 빛줄기끼리는 서로 영향을 주지 않습니다. 빗금 친 네모는 벽입니다. 빛은 벽, 광원, 결정에 닿으면 거기서 멈춥니다.',
      '거울은 빛을 90도 꺾고, 반투명 거울(선이 두 줄인 조각)은 같은 색 두 줄기로 나눠 하나는 곧게, 하나는 꺾어 보냅니다. 거울과 반투명 거울은 한 번 돌릴 때마다 시계 방향으로 90도 돌아갑니다. 광원·결정·벽은 움직이지 않습니다.',
      '이 게임에서 색은 결정에서만 합쳐집니다(빨강+초록=노랑, 빨강+파랑=자홍, 초록+파랑=청록). 결정(육각형)은 그려진 색과 꼭 같은 색을 받아야 켜지고, 색이 모자라도 남아도 꺼진 채입니다. 쓰지 않는 빛은 판 밖으로 나가도 됩니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', splitter: '반투명 거울', crystal: '결정', wall: '벽', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고, 광원에서 빛이 멈추는 곳까지 연필로 그리세요. 반투명 거울에서는 두 줄기를 다 그리고, 한 길에 두 색이 실리면 두 색을 모두 적습니다.',
    boards: [
      { name: '남는 빛은 벽으로', goal: '초록 빛(□)과 빨간 빛(△)으로 E4의 노란 결정(△□)과 초록 결정(□) 세 개를 밝히세요.', taps: '조각 일곱 개를 한 번씩 돌립니다.', hint: '처음 판에서는 두 빛이 D3 거울에서 꺾여 서로의 광원에 부딪혀 멈춥니다. 노란 결정에 갈 두 색은 한 반투명 거울에서 함께 나올 수 있습니다. 그 거울의 다른 갈래가 초록 결정 쪽으로 가지 않게 하세요.' },
      { name: '파랑 한 줄기, 세 갈래', goal: '파란 빛(○)과 빨간 빛(△)으로 C5의 자홍 결정(△○)과 맨 윗줄의 파란 결정(○) 두 개를 밝히세요.', taps: '조각 일곱 개를 한 번씩 돌립니다. 하나는 그대로 둡니다.', hint: '빨강은 처음 판부터 자홍 결정에 닿아 있고, 빨강이 가는 길에는 돌릴 조각이 없습니다. 아래 광원의 파랑 한 줄기로 결정 셋을 다 채워야 합니다.' },
      { name: '반대쪽에서 온 두 색', goal: '빨간 빛(△)과 파란 빛(○)으로 자홍 결정(△○), 파란 결정(○), 빨간 결정(△) 두 개를 모두 밝히세요.', taps: '조각 여덟 개를 한 번씩 돌립니다.', hint: '처음 판에서는 F4 빨간 결정만 켜져 있습니다. F3 파란 결정에는 빨강이, 자홍 결정에는 파랑만 닿아 있습니다. 빨강과 파랑이 D3 반투명 거울을 서로 반대 방향으로 지나게 해 보세요.' },
      { name: '파랑은 네 곳, 초록은 한 곳', goal: '파란 빛(○)과 초록 빛(□)으로 D5의 청록 결정(□○)과 파란 결정(○) 세 개를 밝히세요.', taps: '조각 여덟 개를 한 번씩 돌립니다.', hint: '처음 판에서는 두 빛 모두 곧 판 밖으로 나갑니다. 파랑은 결정 넷에 다 가야 하고, 초록은 청록 결정에만 가야 합니다. 두 빛이 함께 쓰는 거울이 하나 있습니다.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 137, 139, 141, 142번 판입니다. 4챕터 「혼합」의 판들입니다.',

    page2H: '빛의 합성, 끝까지 따라가기',
    page2Note: '처음 판은 아무것도 돌리지 않은 판, 풀린 판은 앞면의 답대로 모두 돌린 판입니다.',
    concepts: [
      {
        h: '남는 갈래는 어디로 보낼까',
        body: '반투명 거울은 쓸 갈래와 함께 쓰지 않을 갈래도 만듭니다. 그 갈래에 다른 색이 실려 있으면, 한 색 결정에 닿는 순간 그 결정을 끕니다. 그래서 어려운 판일수록 거울 몇 개는 결정에 빛을 보내는 대신 남는 빛을 결정이 없는 쪽으로 돌려놓는 데 쓰입니다.',
        q: '풀린 1번 판에서 D4 반투명 거울을 떠나 아래로 가는 빛에는 무슨 색이 들어 있나요? 그 빛은 어떤 조각을 거쳐 어디에서 멈추나요?',
        q2: '풀린 1번 판에서 D5 거울만 처음 판 모양으로 되돌리면 그 빛은 어디로 가나요? 결정 넷은 각각 무슨 색을 받고, 켜지나요?',
        lines: 6,
      },
      {
        h: '벽은 빛이 끝나는 자리',
        body: '벽에 닿은 빛은 반사되지도 통과하지도 않고 그 자리에서 사라집니다. 결정에 닿지 않는 빛이라면 벽에서 멈추든, 판 밖으로 나가든, 광원에 부딪혀 멈추든 결정의 색은 같습니다. 중요한 것은 빛이 어디서 끝나느냐가 아니라, 끝나기 전에 결정에 닿느냐입니다.',
        q: '풀린 2번 판에서 벽에 닿아 멈추는 파랑 두 줄기는 각각 어느 반투명 거울에서 갈라져 나왔나요? 풀린 3번 판에서 광원에 닿아 멈추는 빛도 찾아 적으세요.',
        q2: '2번 판에서 두 벽을 지우고 앞면의 답대로 돌리면 벽에 닿던 빛은 어디로 가나요? 결정 셋은 켜지나요?',
        lines: 6,
      },
      {
        h: '조각 하나가 판 전체를',
        body: '빛이 여러 번 갈라지는 판에서는 앞쪽의 조각 하나가 그 뒤의 모든 갈래를 정합니다. 한 조각만 틀려도 한 색이 엉뚱한 길로 들어서고, 그 길 끝의 결정들이 한꺼번에 꺼질 수 있습니다.',
        q: '풀린 3번 판에서 빨강과 파랑은 D3 반투명 거울에 각각 어느 쪽에서 닿나요? D2 자홍 결정에는 각각 어느 쪽에서 닿나요?',
        q2: '풀린 3번 판에서 E3 반투명 거울만 처음 판 모양으로 되돌리면 결정 넷은 각각 무슨 색을 받나요? 왜 그렇게 되나요?',
        lines: 6,
      },
      {
        h: '돌린 횟수가 늘어나는 까닭',
        extra: true,
        body: '거울과 반투명 거울은 모양이 「/」와 「\\」 두 가지뿐이라, 두 번 돌리면 처음 모양으로 돌아옵니다. 그래서 바꿔야 하는 조각은 홀수 번, 그대로 둘 조각은 짝수 번 돌리게 됩니다. 필요 없이 한 번 돌린 조각은 한 번 더 돌려야 하므로, 이 판들처럼 정답 모양이 하나뿐이면, 가장 적은 횟수보다 늘 둘, 넷처럼 짝수만큼 많아집니다.',
        q: '풀린 2번 판에서 B4 반투명 거울을 한 번 돌리면 어느 결정이 꺼지나요? 그 결정으로 가던 파랑은 어디로 가나요?',
        q2: '어떤 학생이 2번 판을 아홉 번 돌려서 풀었습니다. 더 돌린 두 번은 어떤 경우일 수 있나요? 여덟 번 만에 푸는 방법도 있을까요?',
        lines: 6,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 브라우저에서 오늘의 빛 퍼즐을 풀 수 있습니다. 날마다 세 판이 새로 나오고, 색을 섞어야 하는 판도 섞여 나옵니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '관련 교육과정: 빛의 합성은 중학교 [9과10-03], 그 바탕인 빛의 반사는 초등 5~6학년 [6과02-02]. 반투명 거울과 벽은 교과 밖 심화입니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'C3, D3, D5 거울과 B5, C4, C5, D4 반투명 거울을 한 번씩 돌립니다. 그대로 두는 조각은 없습니다.', path: 'D1의 초록은 D3 거울에서 왼쪽, C3 거울에서 아래로 꺾여 C4 반투명 거울에서 둘이 됩니다. 곧게 간 초록은 C5 반투명 거울에서 곧게 C6 결정에, 왼쪽으로 꺾여 B5 반투명 거울에서 곧게 A5 결정에, 위로 꺾여 B1 결정에 닿습니다. C4에서 오른쪽으로 꺾인 초록은 D4 반투명 거울에서 곧게 E4 결정에 닿습니다. F3의 빨강은 D3 거울에서 아래로 꺾여 D4에 위에서 닿고, 오른쪽으로 꺾인 갈래가 E4에 닿아 노랑이 됩니다. D4에서 아래로 가는 빨강과 초록은 D5 거울에서 오른쪽으로 꺾여 E5 벽에서 멈춥니다.' },
      { taps: 'B1, A2, D3, E3 거울과 C4, D4, E2 반투명 거울을 한 번씩 돌립니다. B4 반투명 거울은 그대로 둡니다.', path: 'F5의 빨강은 처음 판부터 C5 자홍 결정에 오른쪽에서 닿습니다. D6의 파랑은 D4 반투명 거울에서 둘이 됩니다. 곧게 간 파랑은 D3 거울에서 오른쪽, E3 거울에서 위로 꺾여 E2 반투명 거울에서 둘이 되어, 곧게 E1 벽에서 멈추고 왼쪽으로 A2 거울을 거쳐 A1 결정에 닿습니다. D4에서 왼쪽으로 꺾인 파랑은 C4 반투명 거울에서 아래로 꺾여 C5에 위에서 닿아 자홍이 되고, 곧게 B4 반투명 거울에서 둘이 되어 곧게 A4 벽에서 멈추고 위로 B1 거울을 거쳐 D1 결정에 닿습니다.' },
      { taps: 'C2, D3, E3, E4 반투명 거울과 C3, C4, E5, F5 거울을 한 번씩 돌립니다. 그대로 두는 조각은 없습니다.', path: 'E1의 빨강은 E3 반투명 거울에서 둘이 됩니다. 곧은 갈래는 E4 반투명 거울에서 다시 둘이 되어 E5, F5 거울을 거쳐 F4 결정에, C4 거울을 거쳐 C6 결정에 닿습니다. 왼쪽 갈래는 D3 반투명 거울에서 위로 꺾여 D2 결정에 아래에서 닿습니다(D3을 곧게 지난 빨강은 판 밖과 A2 광원에서 끝). A2의 파랑은 C2 반투명 거울을 곧게 지나 D2에 왼쪽에서 닿아 자홍이 되고, 아래로 꺾인 갈래는 C3 거울에서 오른쪽으로 D3, E3을 곧게 지나 F3 결정에 닿습니다. 남는 파랑은 D3에서 아래 판 밖으로, E3에서 위로 E1 광원까지 갑니다.' },
      { taps: 'B1, D1, A4, D4, F4 거울과 B4, C4, C5 반투명 거울을 한 번씩 돌립니다. 그대로 두는 조각은 없습니다.', path: 'F1의 파랑은 D1 거울에서 아래로, D4 거울에서 왼쪽으로 꺾여 C4 반투명 거울에서 둘이 됩니다. 곧게 간 파랑은 B4 반투명 거울에서 곧게 A4 거울을 거쳐 A6 결정에, 위로 꺾여 B1 거울을 거쳐 A1 결정에 닿습니다. C4에서 아래로 꺾인 파랑은 C5 반투명 거울에서 곧게 C6 결정에, 오른쪽으로 꺾여 D5 결정에 왼쪽에서 닿습니다. F6의 초록은 F4 거울에서 왼쪽, D4 거울에서 아래로 꺾여 D5에 위에서 닿아 청록이 됩니다. 판 밖으로 나가는 빛이 없습니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 빨강(D4를 곧게 지난 빛)과 초록(D4에서 꺾인 빛)이 함께 들어 있습니다. D5 거울에서 오른쪽으로 꺾여 E5 벽에서 멈춥니다. D5만 되돌리면 두 색이 D5에서 왼쪽으로 꺾여 C5 반투명 거울로 들어가, C6, A5, B1 초록 결정이 모두 빨강과 초록(노랑)을 받아 꺼집니다. E4는 노랑을 받아 켜져 있습니다.',
      '2. E1 벽의 파랑은 E2 반투명 거울을 곧게 지난 갈래, A4 벽의 파랑은 B4 반투명 거울을 곧게 지난 갈래입니다. 3번 판에서는 빨강이 A2 광원에서, 파랑이 E1 광원에서 멈춥니다. 벽을 지우면 E1에서는 위로, A4에서는 왼쪽으로 판 밖으로 나갑니다. 결정 셋은 그대로 켜집니다.',
      '3. 빨강은 오른쪽에서(E3에서 꺾여 와서), 파랑은 왼쪽에서(C3 거울에서) 닿습니다. D2에는 파랑이 왼쪽에서, 빨강이 아래에서 닿습니다. E3만 되돌리면 D2는 파랑만, F3, F4, C6은 빨강과 파랑(자홍)을 받아 넷 다 꺼집니다. 빨강은 E3에서 오른쪽 F3으로 꺾여 왼쪽 갈래가 사라지고, 파랑은 E3에서 아래로 꺾여 빨강의 길을 따라 F4와 C6까지 갑니다.',
      '4. D1이 꺼집니다. 파랑이 B4에서 위가 아니라 아래로 꺾여 B5, B6을 지나 판 밖으로 나갑니다(C5, A1은 켜져 있음). 아홉 번은 일곱 조각을 한 번씩 돌리고 어떤 조각을 두 번 더 돌린 경우입니다. 예를 들어 B4를 한 번 돌렸다가 되돌리거나, 바꿔야 할 조각을 세 번 돌린 경우입니다. 조각마다 홀짝이 정해져 있어 합은 늘 홀수이므로 여덟 번으로는 풀 수 없습니다.',
    ],
  },

  en: {
    pageTitle: 'Light Mixing Challenge: matching colors while keeping leftover light away from the crystals (printable worksheet)',
    navLabel: 'Printable worksheet: Light Mixing Challenge',
    desc: 'A free printable worksheet with four chapter 4 boards of PRISM, a light puzzle by A Driven, each needing seven or eight turns: light mixed-color and single-color crystals together and send leftover light to a wall or off the board. Black and white, with an answer key.',
    level: 'Middle school',
    meta: 'Middle school · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'The third light mixing worksheet. Each board needs seven or eight turns, and with single-color crystals next to the mixed ones, clearing away unwanted light matters as much as sending the right light. It has two A4 pages (front and back) for students and a one-page answer key for teachers. Two of the four boards have walls that stop light. On the back, students decide where leftover beams should go, look at what a wall does, see one piece change a whole board, and work out why the number of turns can grow past the minimum.',
      'Every color of light carries a shape so the sheet works on a black and white printer (red △, green □, blue ○). The shapes inside a crystal are the colors it must receive: yellow △□, magenta △○, cyan □○.',
      'Overlapping colored lights adds light reaching the eye (additive mixing); overlapping paints or inks each soak up some light, so less is left (subtractive mixing). This sheet covers only the first. The game only asks whether red, green and blue each arrive, ignores brightness, and combines colors only on crystals. In Korea’s 2022 curriculum, light mixing is middle school science and reflection comes earlier, in grades 5 and 6. Neither the US NGSS nor England’s KS3 has a standard named for it. Beam splitters and walls go beyond the curriculum.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: mixing colored light',

    kicker: 'PRISM worksheet · Light mixing challenge',
    title: 'Light Mixing Challenge',
    subtitle: 'Wanted light to the crystals, the rest elsewhere',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Colored light leaves each source (box with a small arrow) the way the arrow points and goes straight until it meets something. Crossing beams do not affect each other. A striped square is a wall. Light stops at a wall, a source or a crystal.',
      'A mirror turns light 90 degrees. A beam splitter (two lines) makes two beams of the same color: one straight on, one turned. Each tap turns a mirror or beam splitter 90 degrees clockwise. Sources, crystals and walls stay put.',
      'In this game, colors combine only on a crystal (red + green = yellow, red + blue = magenta, green + blue = cyan). A crystal (hexagon) lights only with exactly the colors drawn in it. Unused light may leave the board.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', splitter: 'Beam splitter', crystal: 'Crystal', wall: 'Wall', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces to turn and draw the light in pencil to where it stops, both beams at every splitter. Label both colors where they share a route.',
    boards: [
      { name: 'Leftover light to the wall', goal: 'Use green (□) and red (△) to light the yellow crystal (△□) in E4 and the three green crystals (□).', taps: 'Seven pieces, once each.', hint: 'At the start, both beams turn at the mirror in D3 and stop at each other’s source. The two colors for yellow can leave one splitter together. Keep its other beam away from the green crystals.' },
      { name: 'One blue beam, three ways', goal: 'Use blue (○) and red (△) to light the magenta crystal (△○) in C5 and the two blue crystals (○) on the top row.', taps: 'Seven pieces, once each; one stays.', hint: 'Red reaches the magenta crystal at the start, with no piece on its way. One blue beam must fill all three crystals.' },
      { name: 'Two colors, opposite ways', goal: 'Use red (△) and blue (○) to light the magenta (△○) crystal in D2, the blue (○) one in F3 and both red (△) ones.', taps: 'Eight pieces, once each.', hint: 'At the start only F4 is lit; F3 gets red and D2 only blue. Send red and blue opposite ways through the splitter in D3.' },
      { name: 'Blue to four, green to one', goal: 'Use blue (○) and green (□) to light the cyan crystal (□○) in D5 and the three blue crystals (○).', taps: 'Eight pieces, once each.', hint: 'At the start both beams soon leave the board. Blue must reach all four crystals, green only the cyan one. One mirror serves both.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 137, 139, 141 and 142 of the PRISM app, from chapter 4 “Mixing”.',

    page2H: 'Mixing light, to the very end',
    page2Note: 'Starting board = nothing turned yet. Solved board = every piece turned as in the front page answer.',
    concepts: [
      {
        h: 'Where do leftover beams go?',
        body: 'A beam splitter makes the beam you want and one you may not. If that beam carries another color, it darkens any single-color crystal it hits. On hard boards, some mirrors are there to steer leftover light away from the crystals.',
        q: 'On solved board 1, which colors are in the light leaving the splitter in D4 downward? Which pieces does it pass, and where does it stop?',
        q2: 'On solved board 1, if only the mirror in D5 is put back to its starting shape, where does that light go? What does each of the four crystals get, and which ones light?',
        lines: 6,
      },
      {
        h: 'A wall is where light ends',
        body: 'Light that hits a wall is neither turned nor passed on; it stops. For light that misses every crystal, ending at a wall, off the board or at a source gives the same result. What matters is not where it ends but whether it reaches a crystal first.',
        q: 'On solved board 2, from which splitter does each of the two blue beams that stop at walls come? On solved board 3, which beams stop at a source?',
        q2: 'If both walls on board 2 are removed and the same pieces turned, where does that light go? Do the three crystals light?',
        lines: 6,
      },
      {
        h: 'One piece, the whole board',
        body: 'Where light splits again and again, one early piece decides every beam after it. One wrong piece can send a color down the wrong route and darken all the crystals at its end.',
        q: 'On solved board 3, from which side do red and blue each reach the splitter in D3? From which side does each reach the magenta crystal in D2?',
        q2: 'On solved board 3, if only the splitter in E3 is put back to its starting shape, what color does each crystal get, and why?',
        lines: 6,
      },
      {
        h: 'Why the turns can add up',
        extra: true,
        body: 'Mirrors and splitters have only two shapes, / and \\, so two turns bring a piece back. A piece that must change is turned an odd number of times, one that must stay an even number. A needless turn needs another to undo, so on boards with only one solved layout, like these, you go over the minimum by 2, 4 and so on.',
        q: 'On solved board 2, if the splitter in B4 is turned once, which crystal goes dark? Where does its blue go?',
        q2: 'A student solved board 2 in nine turns. What could the two extra turns have been? Can it be solved in eight?',
        lines: 6,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play the daily light puzzle in the browser. Three new boards appear every day, and some of them ask you to mix colors.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Mixing light is part of Korea’s 2022 middle school science curriculum; the reflection behind it comes in upper elementary. The NGSS and England’s KS3 have no standard named for it. Beam splitters and walls are extension topics.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the mirrors in C3, D3 and D5 and the beam splitters in B5, C4, C5 and D4 once each. No piece is left as it is.', path: 'Green from D1 turns left at the mirror in D3 and down at C3, and splits at the beam splitter in C4. Its straight beam goes straight through C5 to C6, and the beam turned left at C5 splits at B5 to A5 (straight) and B1 (turned up). The green turned right at C4 goes straight through D4 to E4. Red from F3 turns down at D3, enters D4 from above, and its turned beam reaches E4, making yellow. The red and green going down from D4 turn right at the mirror in D5 and stop at the wall in E5.' },
      { taps: 'Turn the mirrors in B1, A2, D3 and E3 and the beam splitters in C4, D4 and E2 once each. Leave the beam splitter in B4 as it is.', path: 'Red from F5 reaches the magenta crystal at C5 from the right from the start. Blue from D6 splits at D4. The straight beam turns right at D3 and up at E3 and splits at E2: straight on, it stops at the wall in E1; turned left, it reaches A1 by way of the mirror in A2. The blue turned left at D4 splits at C4: turned down, it reaches C5 from above, making magenta; straight on, it splits at B4, stopping at the wall in A4 and, turned up, reaching D1 by way of the mirror in B1.' },
      { taps: 'Turn the beam splitters in C2, D3, E3 and E4 and the mirrors in C3, C4, E5 and F5 once each. No piece is left as it is.', path: 'Red from E1 splits at E3. Its straight beam splits at E4 and reaches F4 from below (by the mirrors in E5 and F5) and C6 (by the mirror in C4). The red turned left at E3 is turned up at D3 to D2 (its straight beam ends off the board and at the source in A2). Blue from A2 goes straight through C2 to D2 from the left, making magenta; its turned beam turns right at C3 and goes straight through D3 and E3 to F3. Leftover blue leaves the board below D3 and stops at the source in E1.' },
      { taps: 'Turn the mirrors in B1, D1, A4, D4 and F4 and the beam splitters in B4, C4 and C5 once each. No piece is left as it is.', path: 'Blue from F1 turns down at the mirror in D1 and left at D4, and splits at C4. The straight beam splits at B4: straight on by way of the mirror in A4 to A6, and turned up by way of the mirror in B1 to A1. The blue turned down at C4 splits at C5: straight to C6, and turned right to D5 (from the left). Green from F6 turns left at the mirror in F4 and down at D4, reaching D5 from above: cyan. No light leaves the board.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. Red (the beam that went straight through D4) and green (the beam turned at D4). It turns right at the mirror in D5 and stops at the wall in E5. With only D5 put back, both colors turn left at D5 into the splitter in C5, so the green crystals at C6, A5 and B1 get red and green (yellow) and go dark. E4 still gets yellow and stays lit.',
      '2. The blue at the wall in E1 went straight through the splitter in E2; the blue at the wall in A4 went straight through the splitter in B4. On board 3, red stops at the source in A2 and blue at the source in E1. Without walls, the beams leave the board upward at E1 and leftward at A4. All three crystals still light.',
      '3. Red from the right (turned at E3), blue from the left (from the mirror in C3). At D2, blue arrives from the left and red from below. With only E3 put back, D2 gets only blue, and F3, F4 and C6 get red and blue (magenta): all four go dark. Red turns right at E3 to F3, so its left branch is gone; blue turns down at E3 and follows red’s route to F4 and C6.',
      '4. D1 goes dark: blue turns down at B4 instead of up and leaves the board past B5 and B6 (C5 and A1 stay lit). Nine turns means the seven pieces once each plus two more on one piece, for example B4 turned and turned back, or a piece that must change turned three times. Each piece’s count is odd or even by need, so the total is always odd: eight is impossible.',
    ],
  },
  ja: {
    pageTitle: '光の混色チャレンジ：余った光を結晶から遠ざけながら色をそろえる学習プリント（印刷用）',
    navLabel: '印刷用学習プリント：光の混色チャレンジ',
    desc: 'ピースを7回から8回回す第4章の4つの盤面で、混色の結晶と1色の結晶をいっしょに灯し、余った光を壁や盤面の外へ送る無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。',
    level: '中学生',
    meta: '中学生 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆',
    intro: [
      '光の混色プリントの3枚目です。どの盤面もピースを7回か8回回し、混色の結晶のそばに1色の結晶がいくつもあるので、必要な光を送ることと同じくらい、余った光を片づけることが大切です。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表の4つの盤面のうち2つには光を止める壁があります。裏では、余った光をどこへ送るか、壁の役わり、1つのピースが盤面全体を変える場合、回した回数が最少回数より増えるわけを考えます。',
      '白黒で印刷しても解けるように、光の色には図形がついています（赤△、緑□、青○）。結晶の中の図形は、その結晶が受けるべき色です。黄は△□、マゼンタは△○、シアンは□○です。',
      '色光を重ねると目に届く光が足されます（加法混色）。絵の具やインクを重ねると、それぞれが光の一部を吸収するので残る光が減ります（減法混色）。このプリントは光を重ねるほうだけをあつかいます。ゲームは赤・緑・青がそれぞれ来たかどうかだけを見て明るさは数えず、色は結晶の上でだけ混ざります。光の混色は中学校1年「光と音」につながる発展的な内容で、もとになる光の反射は小学校3年「光と音の性質」につながります。ハーフミラーと壁は発展です。',
      'CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。',
    ],
    pdf: '学習プリントPDF（A4 2ページ）',
    answersPdf: '解答PDF（A4 1ページ）',
    print: 'この画面を印刷する',
    answersLink: '解答と解説を見る →',
    worksheetLink: '← 学習プリントへ',
    guideLink: '章ごとの原理をくわしく：先生向けガイド',
    learnLink: '解説：光の混色',
    kicker: 'PRISM学習プリント · 光の混色チャレンジ',
    title: '光の混色チャレンジ',
    subtitle: '送る光は結晶へ、余った光はほかへ',
    fields: ['名前', '年・組', '日付'],
    rulesH: '解き方',
    rules: [
      '光源（小さな矢印のついた四角い箱）から、色のついた光が矢印の向きに出ます。光は何かに当たるまでまっすぐ進み、交差する光どうしはおたがいに影響しません。斜線の入った四角は壁です。壁、光源、結晶に当たった光はそこで終わります。',
      '鏡は光を90度曲げ、ハーフミラー（線が2本のピース）は光を同じ色の2本、まっすぐ進む光と曲がる光に分けます。鏡とハーフミラーは1回回すごとに時計回りに90度回ります。光源、結晶、壁は動きません。',
      'このゲームでは、色が混ざるのは結晶の上だけです（赤＋緑＝黄、赤＋青＝マゼンタ、緑＋青＝シアン）。結晶（六角形）は、かかれた色とまったく同じ色の光が当たったときだけ灯ります。色が足りなくても、余分な色が当たっても灯りません。使わない光は盤面の外へ出てもかまいません。',
    ],
    legendH: '記号',
    legend: { source: '光源', mirror: '鏡', splitter: 'ハーフミラー', crystal: '結晶', wall: '壁', r: '赤', g: '緑', b: '青' },
    task: '回すピースを丸で囲み、光が止まるところまで鉛筆でかきましょう。ハーフミラーでは2本ともかき、2色が同じ道を進むところには両方の色を書きます。',
    boards: [
      { name: '余った光は壁へ', goal: '緑の光（□）と赤い光（△）で、E4の黄の結晶（△□）と3つの緑の結晶（□）を灯しましょう。', taps: 'ピース7つを1回ずつ回せば解けます。', hint: 'はじめの盤面では、2本の光がD3の鏡で曲がり、おたがいの光源で止まります。黄の2色は1枚のハーフミラーからいっしょに出せます。そのもう1本を緑の結晶から遠ざけましょう。' },
      { name: '1本の青、3つの行き先', goal: '青い光（○）と赤い光（△）で、C5のマゼンタの結晶（△○）と、いちばん上の行の2つの青い結晶（○）を灯しましょう。', taps: 'ピース7つを1回ずつ回せば解けます。1つはそのままです。', hint: '赤ははじめの盤面から、回すピースのない道でマゼンタの結晶に当たっています。1本の青で3つの結晶をすべて満たします。' },
      { name: '反対側から来た2色', goal: '赤い光（△）と青い光（○）で、D2のマゼンタ（△○）、F3の青（○）、2つの赤（△）の結晶をすべて灯しましょう。', taps: 'ピース8つを1回ずつ回せば解けます。', hint: 'はじめの盤面ではF4だけが灯り、F3には赤が、D2には青だけが当たっています。赤と青をD3のハーフミラーに反対向きに通しましょう。' },
      { name: '青は4か所、緑は1か所', goal: '青い光（○）と緑の光（□）で、D5のシアンの結晶（□○）と3つの青い結晶（○）を灯しましょう。', taps: 'ピース8つを1回ずつ回せば解けます。', hint: 'はじめの盤面では、2本ともすぐ盤面の外へ出ます。青は4つの結晶すべてに、緑はシアンの結晶だけに届けます。2本が共有する鏡が1枚あります。' },
    ],
    answerLine: '回したマス',
    extraTag: '発展',
    appNote: 'PRISMアプリの137、139、141、142面です。第4章「混色」の盤面です。',
    page2H: '光の混色、最後までたどる',
    page2Note: 'はじめの盤面は何も回す前の盤面、解けた盤面は表の答えのとおりにすべて回した盤面です。',
    concepts: [
      {
        h: '余った光はどこへ送る？',
        body: 'ハーフミラーは、使う光といっしょに使わない光もつくります。その光にほかの色がのっていると、1色の結晶に当たったとたんにその結晶を消してしまいます。むずかしい盤面では、結晶に光を送るのではなく、余った光を結晶のない方へ向けるための鏡もあります。',
        q: '解けた1番の盤面で、D4のハーフミラーから下へ出る光には何色が入っていますか？その光はどのピースを通り、どこで止まりますか？',
        q2: '解けた1番の盤面で、D5の鏡だけをはじめの形にもどすと、その光はどこへ行きますか？4つの結晶はそれぞれ何色を受け、灯りますか？',
        lines: 6,
      },
      {
        h: '壁は光が終わる場所',
        body: '壁に当たった光は、反射も通りぬけもせず、そこで消えます。結晶に当たらない光なら、壁で止まっても、盤面の外へ出ても、光源に当たって止まっても、結晶の色は同じです。大切なのは光がどこで終わるかではなく、終わる前に結晶に当たるかどうかです。',
        q: '解けた2番の盤面で、壁に当たって止まる2本の青は、それぞれどのハーフミラーから分かれてきましたか？解けた3番の盤面で、光源に当たって止まる光もさがしましょう。',
        q2: '2番の盤面で2つの壁を消して表の答えのとおりに回すと、壁に当たっていた光はどこへ行きますか？3つの結晶は灯りますか？',
        lines: 6,
      },
      {
        h: '1つのピースが盤面全体を',
        body: '光が何度も分かれる盤面では、手前のピース1つが、そのあとのすべての光の行き先を決めます。1つまちがえるだけで1色がちがう道に入り、その先の結晶がいっぺんに消えることがあります。',
        q: '解けた3番の盤面で、赤と青はD3のハーフミラーにそれぞれどちらから当たりますか？D2のマゼンタの結晶にはそれぞれどちらから当たりますか？',
        q2: '解けた3番の盤面で、E3のハーフミラーだけをはじめの形にもどすと、4つの結晶はそれぞれ何色を受けますか？なぜそうなりますか？',
        lines: 6,
      },
      {
        h: '回した回数が増えるわけ',
        extra: true,
        body: '鏡とハーフミラーの形は「/」と「\\」の2つだけなので、2回回すともとの形にもどります。そのため、変えるピースは奇数回、そのままにするピースは偶数回回すことになります。むだに1回回したピースはもう1回回す必要があるので、この盤面のように正解の形が1つだけなら、最少回数より2回、4回と偶数回だけ多くなります。',
        q: '解けた2番の盤面で、B4のハーフミラーを1回回すと、どの結晶が消えますか？その結晶へ向かっていた青はどこへ行きますか？',
        q2: 'ある生徒が2番の盤面を9回回して解きました。多く回した2回はどんな場合が考えられますか？8回で解く方法はありますか？',
        lines: 6,
      },
    ],
    qrH: 'アプリなしでやってみる',
    qrBody: 'スマートフォンのカメラで読み取ると、ブラウザで「今日の光パズル」を解けます。毎日3つの盤面が新しく出て、色を混ぜる盤面も出てきます。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '光の混色は中学校1年「光と音」につながる発展的な内容で、もとになる光の反射は小学校3年「光と音の性質」につながります。ハーフミラーと壁は発展です。',
    license: 'CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: '解答と解説',
    answersKicker: '先生用',
    beamLegendH: '解答図の光',
    beamLegend: { r: '赤', g: '緑', b: '青', tap: '回す回数' },
    answers: [
      { taps: 'C3、D3、D5の鏡とB5、C4、C5、D4のハーフミラーを1回ずつ回します。そのままのピースはありません。', path: 'D1の緑はD3の鏡で左へ、C3の鏡で下へ曲がり、C4のハーフミラーで分かれます。まっすぐ進んだ緑はC5をまっすぐ通ってC6に、C5で左へ曲がった光はB5で分かれてA5（まっすぐ）とB1（上へ）に当たります。C4で右へ曲がった緑はD4をまっすぐ通ってE4に当たります。F3の赤はD3で下へ曲がってD4に上から入り、右へ曲がった光がE4に当たって黄になります。D4から下へ進む赤と緑はD5の鏡で右へ曲がり、E5の壁で止まります。' },
      { taps: 'B1、A2、D3、E3の鏡とC4、D4、E2のハーフミラーを1回ずつ回します。B4のハーフミラーはそのままです。', path: 'F5の赤は、はじめの盤面からC5のマゼンタの結晶に右から当たっています。D6の青はD4のハーフミラーで分かれます。まっすぐ進んだ青はD3で右へ、E3で上へ曲がってE2で分かれ、まっすぐ進む光はE1の壁で止まり、左へ曲がる光はA2の鏡を通ってA1に当たります。D4で左へ曲がった青はC4で分かれ、下へ曲がってC5に上から当たりマゼンタになります。まっすぐ進んだ光はB4で分かれ、A4の壁で止まる光と、上へ曲がってB1の鏡を通りD1に当たる光になります。' },
      { taps: 'C2、D3、E3、E4のハーフミラーとC3、C4、E5、F5の鏡を1回ずつ回します。そのままのピースはありません。', path: 'E1の赤はE3のハーフミラーで分かれます。まっすぐ進んだ光はE4でさらに分かれ、E5、F5の鏡を通ってF4に、C4の鏡を通ってC6に当たります。左へ曲がった光はD3で上へ曲がってD2に下から当たります（D3をまっすぐ進んだ赤は盤面の外とA2の光源で終わります）。A2の青はC2をまっすぐ通ってD2に左から当たり、マゼンタになります。下へ曲がった光はC3の鏡で右へ曲がり、D3、E3をまっすぐ通ってF3に当たります。余った青はD3から下の盤面の外へ、E3から上のE1の光源へ進みます。' },
      { taps: 'B1、D1、A4、D4、F4の鏡とB4、C4、C5のハーフミラーを1回ずつ回します。そのままのピースはありません。', path: 'F1の青はD1の鏡で下へ、D4の鏡で左へ曲がり、C4のハーフミラーで分かれます。まっすぐ進んだ青はB4で分かれ、まっすぐA4の鏡を通ってA6に、上へ曲がってB1の鏡を通ってA1に当たります。C4で下へ曲がった青はC5で分かれ、まっすぐC6に、右へ曲がってD5に左から当たります。F6の緑はF4の鏡で左へ、D4の鏡で下へ曲がってD5に上から当たり、シアンになります。盤面の外へ出る光はありません。' },
    ],
    conceptAnswersH: '裏面の答え',
    conceptAnswers: [
      '1. 赤（D4をまっすぐ進んだ光）と緑（D4で曲がった光）がいっしょに入っています。D5の鏡で右へ曲がり、E5の壁で止まります。D5だけをもどすと、2色はD5で左へ曲がってC5のハーフミラーに入り、C6、A5、B1の緑の結晶はどれも赤と緑（黄）を受けて消えます。E4は黄を受けて灯ったままです。',
      '2. E1の壁の青はE2のハーフミラーをまっすぐ進んだ光、A4の壁の青はB4のハーフミラーをまっすぐ進んだ光です。3番の盤面では、赤がA2の光源で、青がE1の光源で止まります。壁を消すと、光はE1では上へ、A4では左へ盤面の外へ出ます。3つの結晶は灯ったままです。',
      '3. 赤は右から（E3で曲がって）、青は左から（C3の鏡から）当たります。D2には青が左から、赤が下から当たります。E3だけをもどすと、D2は青だけ、F3、F4、C6は赤と青（マゼンタ）を受けて、4つとも消えます。赤はE3で右のF3へ曲がるので左へ行く光がなくなり、青はE3で下へ曲がって赤の道をたどり、F4とC6まで行きます。',
      '4. D1が消えます。青がB4で上ではなく下へ曲がり、B5、B6を通って盤面の外へ出ます（C5とA1は灯ったまま）。9回は、7つのピースを1回ずつ回したうえで、どれかのピースを2回多く回した場合です。たとえばB4を回してからもどした場合や、変えるピースを3回回した場合です。ピースごとに奇数回か偶数回かが決まっていて合計はいつも奇数なので、8回では解けません。',
    ],
  },
  'zh-Hans': {
    pageTitle: '色光混合挑战：让多余的光避开结晶、同时配好颜色的学习单（可打印）',
    navLabel: '可打印学习单：色光混合挑战',
    desc: '在第 4 章要转动七到八次的 4 个盘面上，同时点亮混合色结晶和单色结晶，并把多余的光送到墙上或盘面外，用铅笔来解，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。',
    level: '初中',
    meta: '初中 · A4 2 页 + 答案 1 页 · 准备：铅笔',
    intro: [
      '这是色光混合学习单的第三份。每个盘面都要转动七次或八次，混合色结晶旁边还有好几个单色结晶，所以清走多余的光和送出需要的光一样重要。包括一张 A4（正反 2 页）和一页给老师用的答案。正面 4 个盘面中有 2 个有挡住光的墙。反面思考多余的光该送到哪里、墙的作用、一个零件改变整个盘面的情况，以及转动次数比最少次数多的原因。',
      '黑白打印也能做：每种颜色的光都带有图形（红 △、绿 □、蓝 ○）。结晶里的图形就是它需要的颜色：黄色是 △□，品红色是 △○，青色是 □○。',
      '色光叠加时，进入眼睛的光会增加（加法混色）；颜料或墨水叠加时，每种都会吸收一部分光，剩下的光变少（减法混色）。这份学习单只讲色光叠加。游戏只看红、绿、蓝是否各自到达，不计亮度，颜色只在结晶上合在一起。色光混合对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；它所依据的光的反射，对应小学科学“光”的内容。半透镜和墙是拓展内容。',
      '以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。',
    ],
    pdf: '学习单 PDF（A4 2 页）',
    answersPdf: '答案 PDF（A4 1 页）',
    print: '打印本页',
    answersLink: '查看答案与讲解 →',
    worksheetLink: '← 返回学习单',
    guideLink: '各章原理详解：教师指南',
    learnLink: '概念讲解：色光的混合',
    kicker: 'PRISM 学习单 · 色光混合挑战',
    title: '色光混合挑战',
    subtitle: '要送的光去结晶，多余的光去别处',
    fields: ['姓名', '班级', '日期'],
    rulesH: '玩法',
    rules: [
      '有颜色的光从光源（带小箭头的方形盒子）沿箭头方向射出。光在碰到东西之前一直沿直线前进，交叉的光束互不影响。画有斜线的方格是墙。照到墙、光源或结晶的光就停在那里。',
      '镜子把光转 90 度；半透镜（画有两条线的零件）把光分成颜色相同的两束：一束直走，一束转弯。镜子和半透镜每转一次，就顺时针转 90 度。光源、结晶和墙不能动。',
      '在这个游戏里，颜色只在结晶上合在一起（红＋绿＝黄，红＋蓝＝品红，绿＋蓝＝青）。结晶（六边形）只有照到和里面所画颜色完全相同的光才会亮。颜色不够，或多照到别的颜色，都不会亮。用不上的光射出盘面也没关系。',
    ],
    legendH: '图例',
    legend: { source: '光源', mirror: '镜子', splitter: '半透镜', crystal: '结晶', wall: '墙', r: '红', g: '绿', b: '蓝' },
    task: '圈出要转动的零件，再用铅笔画出光路，画到光停下的地方。在半透镜两束都要画；两种颜色走同一条路时，两种颜色都要标出。',
    boards: [
      { name: '多余的光送到墙上', goal: '用绿光（□）和红光（△）点亮 E4 的黄色结晶（△□）和 3 个绿色结晶（□）。', taps: '7 个零件各转 1 次即可。', hint: '原来的盘面上，两束光都在 D3 的镜子转弯，停在对方的光源。黄色需要的两种颜色可以从同一片半透镜一起射出，别让它的另一束去绿色结晶。' },
      { name: '一束蓝光，三个去处', goal: '用蓝光（○）和红光（△）点亮 C5 的品红色结晶（△○）和最上面一行的 2 个蓝色结晶（○）。', taps: '7 个零件各转 1 次即可，有 1 个不动。', hint: '红光从原来的盘面起就照到品红色结晶，路上没有要转的零件。要用一束蓝光填满 3 个结晶。' },
      { name: '从相反方向来的两种颜色', goal: '用红光（△）和蓝光（○）点亮 D2 的品红色（△○）、F3 的蓝色（○）和 2 个红色（△）结晶。', taps: '8 个零件各转 1 次即可。', hint: '原来的盘面上只有 F4 亮着；F3 照到红光，D2 只照到蓝光。让红光和蓝光从相反方向穿过 D3 的半透镜。' },
      { name: '蓝光去四处，绿光去一处', goal: '用蓝光（○）和绿光（□）点亮 D5 的青色结晶（□○）和 3 个蓝色结晶（○）。', taps: '8 个零件各转 1 次即可。', hint: '原来的盘面上，两束光都很快射出盘面。蓝光要到达全部 4 个结晶，绿光只去青色结晶。有一面镜子两束光共用。' },
    ],
    answerLine: '转动的格子',
    extraTag: '拓展',
    appNote: 'PRISM 应用中的第 137、139、141、142 关，属于第 4 章“混色”。',
    page2H: '色光混合，追踪到底',
    page2Note: '原来的盘面是什么都还没转的盘面，解开的盘面是按正面答案全部转好的盘面。',
    concepts: [
      {
        h: '多余的光送到哪里',
        body: '半透镜会造出要用的一束，也会造出不用的一束。如果那一束带着别的颜色，一照到单色结晶就会让它熄灭。所以在难的盘面上，有些镜子不是用来给结晶送光，而是把多余的光引到没有结晶的方向。',
        q: '解开的第 1 题中，从 D4 的半透镜向下射出的光含有什么颜色？它经过哪个零件，停在哪里？',
        q2: '解开的第 1 题中，如果只把 D5 的镜子转回原来的形状，这束光会去哪里？4 个结晶各照到什么颜色？哪些会亮？',
        lines: 6,
      },
      {
        h: '墙是光的终点',
        body: '照到墙的光既不反射也不穿过，就在那里消失。照不到结晶的光，不管停在墙上、射出盘面，还是照到光源停下，结晶的颜色都一样。重要的不是光在哪里结束，而是结束前有没有照到结晶。',
        q: '解开的第 2 题中，照到墙而停下的两束蓝光各是从哪片半透镜分出来的？在解开的第 3 题中，也找出照到光源而停下的光。',
        q2: '把第 2 题的两面墙去掉，再按正面答案转动，原来照到墙的光会去哪里？3 个结晶会亮吗？',
        lines: 6,
      },
      {
        h: '一个零件决定整个盘面',
        body: '在光分了又分的盘面上，前面的一个零件决定后面所有光束的去向。只要一个零件转错，一种颜色就会走错路，路尽头的结晶可能一起熄灭。',
        q: '解开的第 3 题中，红光和蓝光各从哪边照到 D3 的半透镜？又各从哪边照到 D2 的品红色结晶？',
        q2: '解开的第 3 题中，如果只把 E3 的半透镜转回原来的形状，4 个结晶各照到什么颜色？为什么？',
        lines: 6,
      },
      {
        h: '转动次数变多的原因',
        extra: true,
        body: '镜子和半透镜只有“/”和“\\”两种形状，转两次就回到原来的形状。所以要改变的零件转奇数次，保持不变的零件转偶数次。多转一次的零件必须再转一次才能复原，所以像这些盘面一样正确形状只有一种时，总次数总是比最少次数多 2 次、4 次这样的偶数次。',
        q: '解开的第 2 题中，如果把 B4 的半透镜转 1 次，哪个结晶会熄灭？原来去那里的蓝光去了哪里？',
        q2: '有个学生转了 9 次解开第 2 题。多转的 2 次可能是什么情况？有没有转 8 次就解开的方法？',
        lines: 6,
      },
    ],
    qrH: '不用应用也能玩',
    qrBody: '用手机相机扫一扫，就能在浏览器里玩“每日光线谜题”。每天更新三个盘面，其中也有要混合颜色的盘面。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；它所依据的光的反射，对应小学科学“光”的内容。半透镜和墙是拓展内容。',
    license: 'CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: '答案与讲解',
    answersKicker: '教师用',
    beamLegendH: '答案图中的光',
    beamLegend: { r: '红', g: '绿', b: '蓝', tap: '转动次数' },
    answers: [
      { taps: '把 C3、D3、D5 的镜子和 B5、C4、C5、D4 的半透镜各转 1 次。没有不动的零件。', path: '从 D1 出发的绿光在 D3 的镜子向左转，在 C3 的镜子向下转，在 C4 的半透镜分开。直走的绿光直穿 C5 照到 C6；在 C5 向左转的一束在 B5 分开，直走照到 A5，向上转照到 B1。在 C4 向右转的绿光直穿 D4 照到 E4。从 F3 出发的红光在 D3 向下转，从上面照到 D4，向右转的一束照到 E4，合成黄色。从 D4 向下的红光和绿光在 D5 的镜子向右转，停在 E5 的墙上。' },
      { taps: '把 B1、A2、D3、E3 的镜子和 C4、D4、E2 的半透镜各转 1 次。B4 的半透镜不动。', path: '从 F5 出发的红光，从原来的盘面起就从右边照到 C5 的品红色结晶。从 D6 出发的蓝光在 D4 的半透镜分开。直走的蓝光在 D3 向右转，在 E3 向上转，在 E2 分开：直走停在 E1 的墙上，向左转经过 A2 的镜子照到 A1。在 D4 向左转的蓝光在 C4 分开：向下转从上面照到 C5，成为品红色；直走在 B4 分开，直走停在 A4 的墙上，向上转经过 B1 的镜子照到 D1。' },
      { taps: '把 C2、D3、E3、E4 的半透镜和 C3、C4、E5、F5 的镜子各转 1 次。没有不动的零件。', path: '从 E1 出发的红光在 E3 的半透镜分开。直走的一束在 E4 再分开，经过 E5、F5 的镜子照到 F4，经过 C4 的镜子照到 C6。在 E3 向左转的一束在 D3 向上转，从下面照到 D2（直穿 D3 的红光在盘面外和 A2 的光源结束）。从 A2 出发的蓝光直穿 C2，从左边照到 D2，成为品红色；向下转的一束在 C3 的镜子向右转，直穿 D3、E3 照到 F3。多余的蓝光从 D3 向下射出盘面，从 E3 向上到 E1 的光源为止。' },
      { taps: '把 B1、D1、A4、D4、F4 的镜子和 B4、C4、C5 的半透镜各转 1 次。没有不动的零件。', path: '从 F1 出发的蓝光在 D1 的镜子向下转，在 D4 的镜子向左转，在 C4 的半透镜分开。直走的蓝光在 B4 分开：直走经过 A4 的镜子照到 A6，向上转经过 B1 的镜子照到 A1。在 C4 向下转的蓝光在 C5 分开：直走照到 C6，向右转从左边照到 D5。从 F6 出发的绿光在 F4 的镜子向左转，在 D4 的镜子向下转，从上面照到 D5，成为青色。没有射出盘面的光。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 同时含有红光（直走穿过 D4 的光）和绿光（在 D4 转弯的光）。它在 D5 的镜子向右转，停在 E5 的墙上。只把 D5 转回去，两种颜色在 D5 向左转进入 C5 的半透镜，C6、A5、B1 的绿色结晶都照到红光和绿光（黄色）而熄灭。E4 照到黄色，继续亮着。',
      '2. E1 墙上的蓝光是直走穿过 E2 半透镜的一束，A4 墙上的蓝光是直走穿过 B4 半透镜的一束。第 3 题中，红光停在 A2 的光源，蓝光停在 E1 的光源。去掉墙后，光在 E1 向上、在 A4 向左射出盘面。3 个结晶仍然亮着。',
      '3. 红光从右边（在 E3 转弯而来），蓝光从左边（来自 C3 的镜子）。照到 D2 时，蓝光从左边，红光从下面。只把 E3 转回去，D2 只照到蓝光，F3、F4、C6 照到红光和蓝光（品红色），4 个都熄灭。红光在 E3 向右转到 F3，向左的一束就没有了；蓝光在 E3 向下转，沿着红光的路到达 F4 和 C6。',
      '4. D1 会熄灭。蓝光在 B4 不向上而向下转，经过 B5、B6 射出盘面（C5 和 A1 继续亮着）。转 9 次，是 7 个零件各转 1 次之后，某个零件又多转了 2 次，例如把 B4 转 1 次又转回来，或把要改变的零件转了 3 次。每个零件要转奇数次还是偶数次是定好的，总数一定是奇数，所以转 8 次解不开。',
    ],
  },
  es: {
    pageTitle: "Reto de mezcla de luces: ficha imprimible para igualar colores apartando de los cristales la luz sobrante",
    navLabel: "Ficha imprimible: Reto de mezcla de luces",
    desc: "Ficha imprimible gratuita con cuatro tableros del capítulo 4 de PRISM, el juego de puzles de luz de A Driven, que piden siete u ocho giros: encender a la vez cristales de color mezclado y de un solo color, y mandar la luz sobrante a una pared o fuera del tablero. Para imprimir en blanco y negro, con solucionario.",
    level: "ESO",
    meta: "ESO · 2 páginas A4 + solucionario de 1 página · Material: un lápiz",
    intro: [
      "La tercera ficha de mezcla de luces. Cada tablero pide siete u ocho giros y, con cristales de un solo color junto a los de color mezclado, apartar la luz que sobra importa tanto como enviar la que falta. Tiene una hoja A4 (2 caras) para el alumnado y un solucionario de una página para el profesorado. Dos de los cuatro tableros tienen paredes que detienen la luz. En el reverso se decide adónde mandar los haces sobrantes, se ve qué hace una pared, cómo una pieza cambia todo un tablero y por qué los giros pueden pasar del mínimo.",
      "Se puede resolver en blanco y negro: cada color de luz lleva una forma (rojo △, verde □, azul ○). Las formas dentro de un cristal son los colores que debe recibir: amarillo △□, magenta △○, cian □○.",
      "Al superponer luces de colores llega más luz al ojo (mezcla aditiva); al superponer pinturas o tintas, cada una absorbe parte de la luz y queda menos (mezcla sustractiva). Esta ficha solo trata la primera. El juego solo mira si llegan el rojo, el verde y el azul, sin contar el brillo, y combina colores solo en los cristales. La mezcla de luces se relaciona con «la luz y sus propiedades» de 5.º y 6.º de primaria (Conocimiento del Medio Natural, Social y Cultural) y con Física y Química de ESO. Los espejos semitransparentes y las paredes son ampliación.",
      "Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven)."
    ],
    pdf: "Ficha en PDF (2 páginas A4)",
    answersPdf: "Solucionario en PDF (1 página A4)",
    print: "Imprimir esta página",
    answersLink: "Ver soluciones y explicaciones →",
    worksheetLink: "← Volver a la ficha",
    guideLink: "Cada principio con más detalle: guía para docentes",
    learnLink: "Concepto: la mezcla de luces de colores",

    kicker: "Ficha PRISM · Reto de mezcla de luces",
    title: "Reto de mezcla de luces",
    subtitle: "La luz útil a los cristales, la sobrante a otra parte",
    fields: ["Nombre", "Curso", "Fecha"],
    rulesH: "Cómo se juega",
    rules: [
      "La luz de color sale de cada fuente (cuadrado con flechita) hacia donde apunta la flecha y sigue recta hasta chocar con algo. Los haces que se cruzan no se afectan. El cuadrado rayado es una pared. La luz se acaba en una pared, una fuente o un cristal.",
      "Un espejo desvía la luz 90°. Un espejo semitransparente (dos líneas) da dos haces del mismo color: uno recto y otro desviado. Cada toque gira un espejo o espejo semitransparente 90° en sentido horario. Fuentes, cristales y paredes no se mueven.",
      "En este juego, los colores solo se combinan en un cristal (rojo + verde = amarillo, rojo + azul = magenta, verde + azul = cian). Un cristal (hexágono) solo se enciende con exactamente sus colores dibujados. La luz que no usas puede salir del tablero."
    ],
    legendH: "Símbolos",
    legend: { source: "Fuente de luz", mirror: "Espejo", splitter: "Espejo semitransparente", crystal: "Cristal", wall: "Pared", r: "rojo", g: "verde", b: "azul" },
    task: "Rodea las piezas que hay que girar y dibuja la luz hasta donde se detiene, con los dos haces de cada espejo semitransparente. Si dos colores comparten camino, anota los dos.",
    boards: [
      { name: "La luz sobrante, a la pared", goal: "Usa el verde (□) y el rojo (△) para encender el cristal amarillo (△□) de E4 y los tres cristales verdes (□).", taps: "Siete piezas, una vez cada una.", hint: "Al principio, los dos haces giran en el espejo D3 y se detienen en la fuente del otro. Los dos colores del amarillo pueden salir juntos de un espejo semitransparente. Aparta su otro haz de los cristales verdes." },
      { name: "Un haz azul, tres ramas", goal: "Usa el azul (○) y el rojo (△) para encender el cristal magenta (△○) de C5 y los dos cristales azules (○) de la fila de arriba.", taps: "Siete piezas, una vez cada una; una se queda.", hint: "El rojo llega al cristal magenta desde el principio, sin piezas en su camino. Un solo haz azul debe llenar los tres cristales." },
      { name: "Dos colores en sentidos opuestos", goal: "Usa el rojo (△) y el azul (○) para encender el cristal magenta (△○) de D2, el azul (○) de F3 y los dos rojos (△).", taps: "Ocho piezas, una vez cada una.", hint: "Al principio solo F4 está encendido; a F3 le llega rojo y a D2 solo azul. Haz que el rojo y el azul crucen el espejo semitransparente D3 en sentidos opuestos." },
      { name: "Azul a cuatro, verde a uno", goal: "Usa el azul (○) y el verde (□) para encender el cristal cian (□○) de D5 y los tres cristales azules (○).", taps: "Ocho piezas, una vez cada una.", hint: "Al principio los dos haces salen pronto del tablero. El azul debe llegar a los cuatro cristales; el verde, solo al cian. Un espejo sirve a los dos." }
    ],
    answerLine: "Casillas giradas",
    extraTag: "Ampliación",
    appNote: "Son los niveles 137, 139, 141 y 142 de la app PRISM, del capítulo 4, «Mix» (mezclar).",

    page2H: "Mezcla de luces, hasta el final",
    page2Note: "Tablero inicial = antes de girar nada. Tablero resuelto = con todas las piezas giradas como en la solución del anverso.",
    concepts: [
      {
        h: "¿Adónde van los haces sobrantes?",
        body: "Un espejo semitransparente da el haz que quieres y otro que quizá no. Si ese haz lleva otro color, apaga cualquier cristal de un solo color al que llegue. En los tableros difíciles, algunos espejos sirven para apartar la luz sobrante de los cristales.",
        q: "En el tablero 1 resuelto, ¿qué colores lleva la luz que sale hacia abajo del espejo semitransparente D4? ¿Por qué piezas pasa y dónde se detiene?",
        q2: "En el tablero 1 resuelto, si solo devuelves el espejo D5 a su forma inicial, ¿adónde va esa luz? ¿Qué recibe cada uno de los cuatro cristales y cuáles se encienden?",
        lines: 6
      },
      {
        h: "Una pared es donde la luz se acaba",
        body: "La luz que llega a una pared ni se desvía ni pasa: se detiene. Si la luz no toca ningún cristal, da igual que acabe en una pared, fuera del tablero o en una fuente. Lo que importa no es dónde acaba, sino si antes llega a un cristal.",
        q: "En el tablero 2 resuelto, ¿de qué espejo semitransparente sale cada uno de los dos haces azules que se detienen en una pared? En el tablero 3 resuelto, ¿qué haces se detienen en una fuente?",
        q2: "Si quitas las dos paredes del tablero 2 y giras las mismas piezas, ¿adónde va esa luz? ¿Se encienden los tres cristales?",
        lines: 6
      },
      {
        h: "Una pieza, todo el tablero",
        body: "Donde la luz se divide una y otra vez, una pieza del principio decide todos los haces que vienen después. Una sola pieza mal puesta puede mandar un color por el camino equivocado y apagar todos los cristales del final.",
        q: "En el tablero 3 resuelto, ¿por qué lado llegan el rojo y el azul al espejo semitransparente D3? ¿Y por qué lado llega cada uno al cristal magenta D2?",
        q2: "En el tablero 3 resuelto, si solo devuelves el espejo semitransparente E3 a su forma inicial, ¿qué color recibe cada cristal, y por qué?",
        lines: 6
      },
      {
        h: "Por qué pueden sumarse giros",
        extra: true,
        body: "Espejos y espejos semitransparentes solo tienen dos formas, / y \\, así que dos giros devuelven la pieza. Una pieza que debe cambiar se gira un número impar de veces; una que debe quedarse, un número par. Un giro de más pide otro para deshacerlo, así que, con una sola solución como aquí, se pasa del mínimo en 2, 4, etc.",
        q: "En el tablero 2 resuelto, si giras una vez el espejo semitransparente B4, ¿qué cristal se apaga? ¿Adónde va su azul?",
        q2: "Un alumno resolvió el tablero 2 con nueve giros. ¿Cuáles pudieron ser los dos giros de más? ¿Se puede resolver con ocho?",
        lines: 6
      }
    ],
    qrH: "Pruébalo sin la app",
    qrBody: "Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz del día, tres tableros nuevos cada día. Algunos piden mezclar colores.",
    qrUrl: "prism.adriven.co/daily",
    curriculum: "La mezcla de luces se relaciona con «la luz y sus propiedades» de primaria y con Física y Química de ESO. Los espejos semitransparentes y las paredes son ampliación.",
    license: "CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).",
    copyright: "© 2026 A Driven Inc. · PRISM",

    answersTitle: "Soluciones y explicaciones",
    answersKicker: "Para docentes",
    beamLegendH: "La luz en los dibujos de solución",
    beamLegend: { r: "rojo", g: "verde", b: "azul", tap: "número de toques" },
    answers: [
      { taps: "Gira una vez cada uno: los espejos C3, D3 y D5 y los espejos semitransparentes B5, C4, C5 y D4. No queda ninguna pieza sin girar.", path: "El verde de D1 gira a la izquierda en el espejo D3, baja en C3 y se divide en el espejo semitransparente C4. Su haz recto sigue recto por C5 hasta C6, y el desviado a la izquierda en C5 se divide en B5 hacia A5 (recto) y B1 (hacia arriba). El verde desviado a la derecha en C4 sigue recto por D4 hasta E4. El rojo de F3 baja en D3, entra en D4 por arriba y su haz desviado llega a E4: amarillo. El rojo y el verde que bajan de D4 giran a la derecha en el espejo D5 y se detienen en la pared E5." },
      { taps: "Gira una vez cada uno: los espejos B1, A2, D3 y E3 y los espejos semitransparentes C4, D4 y E2. Deja como está el espejo semitransparente B4.", path: "El rojo de F5 llega al cristal magenta C5 por la derecha desde el principio. El azul de D6 se divide en D4. El haz recto gira a la derecha en D3, sube en E3 y se divide en E2: recto, se detiene en la pared E1; a la izquierda, llega a A1 por el espejo A2. El azul desviado a la izquierda en D4 se divide en C4: hacia abajo llega a C5 por arriba, formando magenta; recto, se divide en B4, se detiene en la pared A4 y, hacia arriba, llega a D1 por el espejo B1." },
      { taps: "Gira una vez cada uno: los espejos semitransparentes C2, D3, E3 y E4 y los espejos C3, C4, E5 y F5. No queda ninguna pieza sin girar.", path: "El rojo de E1 se divide en E3. Su haz recto se divide en E4 y llega a F4 por abajo (por los espejos E5 y F5) y a C6 (por el espejo C4). El rojo desviado a la izquierda en E3 sube en D3 hasta D2 (su haz recto acaba fuera del tablero y en la fuente A2). El azul de A2 cruza recto C2 y llega a D2 por la izquierda: magenta; su haz desviado gira a la derecha en C3 y cruza recto D3 y E3 hasta F3. El azul sobrante sale del tablero por debajo de D3 y se detiene en la fuente E1." },
      { taps: "Gira una vez cada uno: los espejos B1, D1, A4, D4 y F4 y los espejos semitransparentes B4, C4 y C5. No queda ninguna pieza sin girar.", path: "El azul de F1 baja en el espejo D1, gira a la izquierda en D4 y se divide en C4. El haz recto se divide en B4: recto, por el espejo A4 hasta A6; hacia arriba, por el espejo B1 hasta A1. El azul que baja desde C4 se divide en C5: recto hasta C6 y a la derecha hasta D5 (por la izquierda). El verde de F6 gira a la izquierda en el espejo F4 y baja en D4 hasta D5 por arriba: cian. Ninguna luz sale del tablero." }
    ],
    conceptAnswersH: "Respuestas del reverso",
    conceptAnswers: [
      "1. Rojo (el haz que cruzó recto D4) y verde (el desviado en D4). Gira a la derecha en el espejo D5 y se detiene en la pared E5. Si solo devuelves D5, los dos colores giran a la izquierda hacia el espejo semitransparente C5, y los cristales verdes C6, A5 y B1 reciben rojo y verde (amarillo) y se apagan. E4 sigue recibiendo amarillo y encendido.",
      "2. El azul de la pared E1 cruzó recto el espejo semitransparente E2; el de la pared A4 cruzó recto B4. En el tablero 3, el rojo se detiene en la fuente A2 y el azul en la fuente E1. Sin paredes, los haces salen del tablero hacia arriba en E1 y hacia la izquierda en A4. Los tres cristales siguen encendidos.",
      "3. El rojo por la derecha (desviado en E3), el azul por la izquierda (desde el espejo C3). A D2, el azul llega por la izquierda y el rojo por abajo. Si solo devuelves E3, D2 recibe solo azul, y F3, F4 y C6 rojo y azul (magenta): los cuatro se apagan. El rojo gira a la derecha en E3 hacia F3 y pierde su rama izquierda; el azul baja en E3 y sigue el camino del rojo hasta F4 y C6.",
      "4. Se apaga D1: el azul baja en B4 en vez de subir y sale del tablero por B5 y B6 (C5 y A1 siguen encendidos). Nueve giros son las siete piezas una vez más dos giros en una pieza: por ejemplo, B4 girado y devuelto, o una pieza que debe cambiar girada tres veces. Cada pieza pide un número par o impar, así que el total siempre es impar: con ocho no se puede."
    ]
  },
  fr: {
    pageTitle: "Défi de la synthèse additive : fiche à imprimer pour accorder les couleurs en écartant des cristaux la lumière en trop",
    navLabel: "Fiche à imprimer : Défi de la synthèse additive",
    desc: "Fiche gratuite à imprimer avec quatre plateaux du chapitre 4 de PRISM, le jeu de puzzles de lumière d’A Driven, demandant chacun sept ou huit rotations : allumer ensemble des cristaux de couleur mélangée et d’une seule couleur, et envoyer la lumière en trop vers un mur ou hors du plateau. Pour impression en noir et blanc, avec corrigé.",
    level: "collège",
    meta: "Collège · 2 pages A4 + corrigé d’une page · Matériel : un crayon",
    intro: [
      "La troisième fiche de synthèse additive. Chaque plateau demande sept ou huit rotations et, avec des cristaux d’une seule couleur à côté des cristaux mélangés, écarter la lumière en trop compte autant qu’envoyer la bonne. Elle comprend une feuille A4 (recto verso) pour les élèves et un corrigé d’une page pour l’enseignant. Deux des quatre plateaux ont des murs qui arrêtent la lumière. Au verso, on décide où envoyer les faisceaux en trop, on voit ce que fait un mur, comment une pièce change tout un plateau et pourquoi le nombre de rotations peut dépasser le minimum.",
      "Elle se résout en noir et blanc : chaque couleur de lumière porte une forme (rouge △, vert □, bleu ○). Les formes dans un cristal sont les couleurs qu’il doit recevoir : jaune △□, magenta △○, cyan □○.",
      "Superposer des lumières colorées ajoute de la lumière qui arrive à l’œil (synthèse additive) ; avec des peintures ou des encres superposées, chacune en absorbe une partie et il en reste moins (synthèse soustractive). Cette fiche ne traite que la première. Le jeu regarde seulement si le rouge, le vert et le bleu arrivent, sans compter la luminosité, et ne combine les couleurs que sur les cristaux. La synthèse additive est en lien avec la lumière en « Sciences et technologie » au cycle 3 et avec les couleurs en physique-chimie au cycle 4 (« Des signaux pour observer et communiquer »). Les miroirs semi-réfléchissants et les murs sont un approfondissement.",
      "Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven)."
    ],
    pdf: "Fiche en PDF (2 pages A4)",
    answersPdf: "Corrigé en PDF (1 page A4)",
    print: "Imprimer cette page",
    answersLink: "Voir le corrigé expliqué →",
    worksheetLink: "← Retour à la fiche",
    guideLink: "Chaque principe en détail : le guide pour les enseignants",
    learnLink: "Notion : la synthèse additive de la lumière",

    kicker: "Fiche PRISM · Défi de la synthèse additive",
    title: "Défi de la synthèse additive",
    subtitle: "La bonne lumière aux cristaux, le reste ailleurs",
    fields: ["Nom", "Classe", "Date"],
    rulesH: "Comment jouer",
    rules: [
      "La lumière colorée sort de chaque source (carré à petite flèche) dans le sens de la flèche et va tout droit jusqu’à un obstacle. Des faisceaux qui se croisent ne se gênent pas. Le carré hachuré est un mur. La lumière s’arrête sur un mur, une source ou un cristal.",
      "Un miroir dévie la lumière de 90°. Un miroir semi-réfléchissant (deux traits) donne deux faisceaux de même couleur : l’un tout droit, l’autre dévié. Chaque appui tourne la pièce de 90° dans le sens horaire. Sources, cristaux et murs ne bougent pas.",
      "Dans ce jeu, les couleurs ne se combinent que sur un cristal (rouge + vert = jaune, rouge + bleu = magenta, vert + bleu = cyan). Un cristal (hexagone) ne s’allume qu’avec exactement ses couleurs dessinées. La lumière inutile peut sortir du plateau."
    ],
    legendH: "Symboles",
    legend: { source: "Source de lumière", mirror: "Miroir", splitter: "Miroir semi-réfléchissant", crystal: "Cristal", wall: "Mur", r: "rouge", g: "vert", b: "bleu" },
    task: "Entourez les pièces à tourner et tracez la lumière jusqu’à son arrêt, avec les deux faisceaux de chaque miroir semi-réfléchissant. Sur un chemin partagé, notez les deux couleurs.",
    boards: [
      { name: "La lumière en trop vers le mur", goal: "Avec le vert (□) et le rouge (△), allumez le cristal jaune (△□) en E4 et les trois cristaux verts (□).", taps: "Sept pièces, une fois chacune.", hint: "Au départ, les faisceaux tournent au miroir D3 et finissent à la source de l’autre. Les couleurs du jaune peuvent sortir d’un même miroir semi-réfléchissant ; éloignez l’autre faisceau des cristaux verts." },
      { name: "Un faisceau bleu, trois branches", goal: "Avec le bleu (○) et le rouge (△), allumez le cristal magenta (△○) en C5 et les deux cristaux bleus (○) de la rangée du haut.", taps: "Sept pièces, une fois chacune ; une reste.", hint: "Le rouge atteint le cristal magenta dès le départ, sans pièce sur son chemin. Un seul faisceau bleu doit remplir les trois cristaux." },
      { name: "Deux couleurs en sens opposés", goal: "Avec le rouge (△) et le bleu (○), allumez le cristal magenta (△○) en D2, le bleu (○) en F3 et les deux rouges (△).", taps: "Huit pièces, une fois chacune.", hint: "Au départ, seul F4 est allumé ; F3 reçoit du rouge et D2 seulement du bleu. Faites traverser le miroir semi-réfléchissant D3 au rouge et au bleu en sens opposés." },
      { name: "Bleu pour quatre, vert pour un", goal: "Avec le bleu (○) et le vert (□), allumez le cristal cyan (□○) en D5 et les trois cristaux bleus (○).", taps: "Huit pièces, une fois chacune.", hint: "Au départ, les deux faisceaux sortent vite du plateau. Le bleu doit atteindre les quatre cristaux, le vert seulement le cyan. Un miroir sert aux deux." }
    ],
    answerLine: "Cases tournées",
    extraTag: "Approfondissement",
    appNote: "Ce sont les niveaux 137, 139, 141 et 142 de l’app PRISM, du chapitre 4, « Mix » (mélanger).",

    page2H: "La synthèse additive, jusqu’au bout",
    page2Note: "Plateau de départ = rien n’est encore tourné. Plateau résolu = toutes les pièces tournées comme dans la réponse du recto.",
    concepts: [
      {
        h: "Où vont les faisceaux en trop ?",
        body: "Un miroir semi-réfléchissant donne le faisceau voulu et un autre, parfois gênant. S’il porte une autre couleur, il éteint tout cristal d’une seule couleur qu’il touche. Sur les plateaux difficiles, certains miroirs servent à écarter la lumière en trop des cristaux.",
        q: "Sur le plateau 1 résolu, quelles couleurs contient la lumière qui quitte le miroir semi-réfléchissant D4 vers le bas ? Par quelles pièces passe-t-elle, et où s’arrête-t-elle ?",
        q2: "Sur le plateau 1 résolu, si l’on remet seulement le miroir D5 dans sa position de départ, où va cette lumière ? Que reçoit chacun des quatre cristaux, et lesquels s’allument ?",
        lines: 6
      },
      {
        h: "Un mur, là où la lumière finit",
        body: "La lumière qui touche un mur n’est ni déviée ni transmise : elle s’arrête. Pour une lumière qui ne touche aucun cristal, finir sur un mur, hors du plateau ou sur une source revient au même. Ce qui compte n’est pas où elle finit, mais si elle atteint d’abord un cristal.",
        q: "Sur le plateau 2 résolu, de quel miroir semi-réfléchissant vient chacun des deux faisceaux bleus arrêtés par un mur ? Sur le plateau 3 résolu, quels faisceaux s’arrêtent sur une source ?",
        q2: "Si l’on enlève les deux murs du plateau 2 et qu’on tourne les mêmes pièces, où va cette lumière ? Les trois cristaux s’allument-ils ?",
        lines: 6
      },
      {
        h: "Une pièce, tout le plateau",
        body: "Là où la lumière se divise encore et encore, une pièce placée tôt décide de tous les faisceaux qui suivent. Une seule pièce fausse peut lancer une couleur sur le mauvais chemin et éteindre tous les cristaux au bout.",
        q: "Sur le plateau 3 résolu, par quel côté le rouge et le bleu atteignent-ils le miroir semi-réfléchissant D3 ? Par quel côté chacun atteint-il le cristal magenta D2 ?",
        q2: "Sur le plateau 3 résolu, si l’on remet seulement le miroir semi-réfléchissant E3 dans sa position de départ, quelle couleur reçoit chaque cristal, et pourquoi ?",
        lines: 6
      },
      {
        h: "Pourquoi les rotations s’ajoutent",
        extra: true,
        body: "Miroirs et miroirs semi-réfléchissants n’ont que deux formes, / et \\ : deux rotations ramènent la pièce. Une pièce à changer tourne un nombre impair de fois, une pièce à garder un nombre pair. Une rotation inutile en exige une autre ; avec une seule solution, comme ici, on dépasse le minimum de 2, 4, etc.",
        q: "Sur le plateau 2 résolu, si l’on tourne une fois le miroir semi-réfléchissant B4, quel cristal s’éteint ? Où va son bleu ?",
        q2: "Un élève a résolu le plateau 2 en neuf rotations. Quelles ont pu être les deux en trop ? Peut-on le résoudre en huit ?",
        lines: 6
      }
    ],
    qrH: "Essayer sans l’app",
    qrBody: "Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au puzzle de lumière du jour, trois nouveaux plateaux chaque jour. Certains demandent de mélanger les couleurs.",
    qrUrl: "prism.adriven.co/daily",
    curriculum: "La synthèse additive est en lien avec la lumière au cycle 3 et les couleurs au cycle 4. Les miroirs semi-réfléchissants et les murs sont un approfondissement.",
    license: "CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).",
    copyright: "© 2026 A Driven Inc. · PRISM",

    answersTitle: "Corrigé expliqué",
    answersKicker: "Pour l’enseignant",
    beamLegendH: "La lumière sur les schémas du corrigé",
    beamLegend: { r: "rouge", g: "vert", b: "bleu", tap: "nombre d’appuis" },
    answers: [
      { taps: "Tournez une fois chacun : les miroirs C3, D3 et D5 et les miroirs semi-réfléchissants B5, C4, C5 et D4. Aucune pièce ne reste telle quelle.", path: "Le vert de D1 tourne à gauche au miroir D3, descend en C3 et se divise au miroir semi-réfléchissant C4. Son faisceau droit traverse C5 jusqu’à C6, et celui dévié à gauche en C5 se divise en B5 vers A5 (tout droit) et B1 (vers le haut). Le vert dévié à droite en C4 traverse D4 jusqu’à E4. Le rouge de F3 descend en D3, entre en D4 par le haut, et son faisceau dévié atteint E4 : jaune. Le rouge et le vert qui descendent de D4 tournent à droite au miroir D5 et s’arrêtent sur le mur E5." },
      { taps: "Tournez une fois chacun : les miroirs B1, A2, D3 et E3 et les miroirs semi-réfléchissants C4, D4 et E2. Laissez tel quel le miroir semi-réfléchissant B4.", path: "Le rouge de F5 atteint le cristal magenta C5 par la droite dès le départ. Le bleu de D6 se divise en D4. Le faisceau droit tourne à droite en D3, monte en E3 et se divise en E2 : tout droit, il s’arrête sur le mur E1 ; à gauche, il atteint A1 par le miroir A2. Le bleu dévié à gauche en D4 se divise en C4 : vers le bas, il atteint C5 par le haut, d’où le magenta ; tout droit, il se divise en B4, s’arrête sur le mur A4 et, vers le haut, atteint D1 par le miroir B1." },
      { taps: "Tournez une fois chacun : les miroirs semi-réfléchissants C2, D3, E3 et E4 et les miroirs C3, C4, E5 et F5. Aucune pièce ne reste telle quelle.", path: "Le rouge de E1 se divise en E3. Son faisceau droit se divise en E4 et atteint F4 par le bas (par les miroirs E5 et F5) et C6 (par le miroir C4). Le rouge dévié à gauche en E3 monte en D3 jusqu’à D2 (son faisceau droit finit hors du plateau et sur la source A2). Le bleu de A2 traverse C2 et atteint D2 par la gauche : magenta ; son faisceau dévié tourne à droite en C3 et traverse D3 et E3 jusqu’à F3. Le bleu en trop sort du plateau sous D3 et s’arrête sur la source E1." },
      { taps: "Tournez une fois chacun : les miroirs B1, D1, A4, D4 et F4 et les miroirs semi-réfléchissants B4, C4 et C5. Aucune pièce ne reste telle quelle.", path: "Le bleu de F1 descend au miroir D1, tourne à gauche en D4 et se divise en C4. Le faisceau droit se divise en B4 : tout droit, par le miroir A4 jusqu’à A6 ; vers le haut, par le miroir B1 jusqu’à A1. Le bleu dévié vers le bas en C4 se divise en C5 : tout droit jusqu’à C6, et à droite jusqu’à D5 (par la gauche). Le vert de F6 tourne à gauche au miroir F4 et descend en D4 jusqu’à D5 par le haut : cyan. Aucune lumière ne sort du plateau." }
    ],
    conceptAnswersH: "Réponses du verso",
    conceptAnswers: [
      "1. Du rouge (le faisceau qui a traversé D4) et du vert (celui dévié en D4). Elle tourne à droite au miroir D5 et s’arrête sur le mur E5. Si l’on remet seulement D5, les deux couleurs tournent à gauche vers le miroir semi-réfléchissant C5 : les cristaux verts C6, A5 et B1 reçoivent rouge et vert (jaune) et s’éteignent. E4 reçoit toujours du jaune et reste allumé.",
      "2. Le bleu du mur E1 a traversé le miroir semi-réfléchissant E2 ; celui du mur A4 a traversé B4. Sur le plateau 3, le rouge s’arrête sur la source A2 et le bleu sur la source E1. Sans murs, les faisceaux sortent du plateau vers le haut en E1 et vers la gauche en A4. Les trois cristaux restent allumés.",
      "3. Le rouge par la droite (dévié en E3), le bleu par la gauche (depuis le miroir C3). En D2, le bleu arrive par la gauche et le rouge par le bas. Si l’on remet seulement E3, D2 ne reçoit que du bleu, et F3, F4 et C6 du rouge et du bleu (magenta) : les quatre s’éteignent. Le rouge tourne à droite en E3 vers F3 et perd sa branche gauche ; le bleu descend en E3 et suit le chemin du rouge jusqu’à F4 et C6.",
      "4. D1 s’éteint : le bleu descend en B4 au lieu de monter et sort du plateau par B5 et B6 (C5 et A1 restent allumés). Neuf rotations, ce sont les sept pièces une fois plus deux rotations sur une pièce : par exemple B4 tourné puis remis, ou une pièce à changer tournée trois fois. Chaque pièce exige un nombre pair ou impair, donc le total est toujours impair : huit est impossible."
    ]
  },
  id: {
    pageTitle: 'Tantangan Pencampuran Cahaya: lembar kerja cetak untuk mencocokkan warna sambil menjauhkan cahaya sisa dari kristal',
    navLabel: 'Lembar kerja cetak: Tantangan Pencampuran Cahaya',
    desc: 'Lembar kerja cetak gratis dengan empat papan bab 4 PRISM, permainan teka-teki cahaya buatan A Driven, yang masing-masing perlu tujuh atau delapan putaran: nyalakan kristal warna campuran dan kristal satu warna bersama-sama, lalu kirim cahaya sisa ke dinding atau keluar papan. Untuk cetak hitam-putih, dengan kunci jawaban.',
    level: 'SMP',
    meta: 'SMP · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil',
    intro: [
      'Lembar kerja pencampuran cahaya yang ketiga. Setiap papan perlu tujuh atau delapan putaran, dan karena ada kristal satu warna di samping kristal warna campuran, menyingkirkan cahaya sisa sama pentingnya dengan mengirim cahaya yang tepat. Isinya satu lembar A4 (2 halaman, bolak-balik) untuk siswa dan satu halaman kunci jawaban untuk guru. Dua dari empat papan punya dinding yang menghentikan cahaya. Di halaman belakang, siswa menentukan ke mana cabang sisa harus pergi, melihat apa yang dilakukan dinding, melihat satu kepingan mengubah seluruh papan, dan mencari tahu mengapa jumlah putaran bisa melebihi jumlah paling sedikit.',
      'Setiap warna cahaya ditandai bentuk agar bisa dikerjakan dengan cetak hitam-putih (merah △, hijau □, biru ○). Bentuk di dalam kristal adalah warna yang harus diterimanya: kuning △□, magenta △○, dan sian □○.',
      'Cahaya berwarna yang ditumpuk menambah cahaya yang masuk ke mata (pencampuran aditif); cat atau tinta yang ditumpuk masing-masing menyerap sebagian cahaya, jadi cahaya yang tersisa makin sedikit (pencampuran subtraktif). Lembar ini hanya membahas yang pertama. Permainan hanya memeriksa apakah merah, hijau, dan biru masing-masing tiba, tidak menghitung terang atau redup, dan menggabungkan warna hanya di kristal. Pencampuran cahaya berkaitan dengan materi cahaya pada IPA SMP fase D (Kurikulum Merdeka), dan pemantulan cermin yang mendasarinya muncul lebih awal, pada IPA SD fase C. Cermin setengah tembus dan dinding adalah materi pengayaan.',
      'Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven).',
    ],
    pdf: 'Lembar kerja PDF (2 halaman A4)',
    answersPdf: 'Kunci jawaban PDF (1 halaman A4)',
    print: 'Cetak halaman ini',
    answersLink: 'Lihat jawaban dan penjelasan →',
    worksheetLink: '← Kembali ke lembar kerja',
    guideLink: 'Setiap prinsip lebih rinci: panduan untuk guru',
    learnLink: 'Konsep: pencampuran cahaya berwarna',
    kicker: 'Lembar kerja PRISM · Tantangan pencampuran cahaya',
    title: 'Tantangan Pencampuran Cahaya',
    subtitle: 'Cahaya perlu ke kristal, sisanya ke tempat lain',
    fields: ['Nama', 'Kelas', 'Tanggal'],
    rulesH: 'Cara bermain',
    rules: [
      'Cahaya keluar dari sumber (kotak berpanah) searah panah, lurus sampai mengenai sesuatu. Berkas bersilangan tak saling memengaruhi. Kotak bergaris miring adalah dinding. Cahaya berhenti di dinding, sumber, atau kristal.',
      'Cermin membelokkan cahaya 90°. Cermin setengah tembus (garis dua) membuat dua berkas sewarna, lurus dan belok. Ketukan memutarnya 90° searah jarum jam. Sumber, kristal, dan dinding tetap.',
      'Warna hanya bergabung di kristal (merah + hijau = kuning, merah + biru = magenta, hijau + biru = sian). Kristal (segi enam) menyala hanya jika menerima tepat warna di dalamnya. Cahaya sisa boleh keluar papan.',
    ],
    legendH: 'Simbol',
    legend: { source: 'Sumber cahaya', mirror: 'Cermin', splitter: 'Cermin setengah tembus', crystal: 'Kristal', wall: 'Dinding', r: 'merah', g: 'hijau', b: 'biru' },
    task: 'Lingkari kepingan yang diputar dan gambar cahaya dengan pensil sampai berhenti, kedua berkas di tiap cermin setengah tembus. Tulis kedua warna di jalan bersama.',
    boards: [
      {
        name: 'Cahaya sisa ke dinding',
        goal: 'Hijau (□) dan merah (△): nyalakan kuning (△□) di E4 dan ketiga kristal hijau (□).',
        taps: 'Tujuh kepingan, sekali tiap kepingan.',
        hint: 'Awalnya kedua berkas belok di cermin D3 ke sumber lawan. Dua warna kuning bisa keluar dari satu cermin setengah tembus; jauhkan cabang lainnya dari kristal hijau.',
      },
      {
        name: 'Satu berkas biru, tiga cabang',
        goal: 'Biru (○) dan merah (△): nyalakan kristal magenta (△○) di C5 dan dua kristal biru (○) di baris atas.',
        taps: 'Tujuh kepingan, masing-masing sekali; satu tetap.',
        hint: 'Merah sudah tiba di kristal magenta sejak awal, tanpa kepingan di jalannya. Satu berkas biru harus mengisi ketiga kristal.',
      },
      {
        name: 'Dua warna, arah berlawanan',
        goal: 'Merah (△) dan biru (○): nyalakan kristal magenta (△○) di D2, biru (○) di F3, dan kedua kristal merah (△).',
        taps: 'Delapan kepingan, masing-masing sekali.',
        hint: 'Awalnya hanya F4 menyala; F3 mendapat merah, D2 hanya biru. Kirim merah dan biru berlawanan arah lewat cermin setengah tembus D3.',
      },
      {
        name: 'Biru ke empat, hijau ke satu',
        goal: 'Biru (○) dan hijau (□): nyalakan kristal sian (□○) di D5 dan ketiga kristal biru (○).',
        taps: 'Delapan kepingan, masing-masing sekali.',
        hint: 'Awalnya kedua berkas segera keluar papan. Biru harus ke keempat kristal, hijau hanya ke kristal sian. Satu cermin dipakai keduanya.',
      },
    ],
    answerLine: 'Kotak yang diputar',
    extraTag: 'Pengayaan',
    appNote: 'Level 137, 139, 141, dan 142 aplikasi PRISM, bab 4 “Mix” (mencampur).',
    page2H: 'Pencampuran cahaya, sampai ujung',
    page2Note: 'Papan awal = belum ada yang diputar. Papan selesai = semua kepingan diputar seperti jawaban halaman depan.',
    concepts: [
      {
        h: 'Ke mana cabang sisa pergi?',
        body: 'Cermin setengah tembus membuat berkas yang diperlukan dan berkas yang mungkin tidak. Jika berkas itu membawa warna lain, kristal satu warna yang dikenainya padam. Di papan sulit, sebagian cermin bertugas menjauhkan cahaya sisa dari kristal.',
        q: 'Pada papan 1 yang sudah selesai, warna apa yang dibawa cahaya yang keluar ke bawah dari cermin setengah tembus D4? Lewat kepingan apa, dan di mana berhentinya?',
        q2: 'Pada papan 1 yang sudah selesai, jika hanya cermin D5 dikembalikan ke bentuk awal, ke mana cahaya itu pergi? Warna apa yang diterima tiap kristal, dan mana yang menyala?',
        lines: 6,
      },
      {
        h: 'Dinding adalah tempat cahaya berakhir',
        body: 'Cahaya yang mengenai dinding tidak dibelokkan dan tidak diteruskan; ia berhenti. Bagi cahaya yang tidak mengenai kristal, berakhir di dinding, di luar papan, atau di sumber cahaya sama saja hasilnya. Yang penting bukan di mana ia berakhir, tetapi apakah ia lebih dulu tiba di kristal.',
        q: 'Pada papan 2 yang sudah selesai, dari cermin setengah tembus mana datangnya tiap berkas biru yang berhenti di dinding? Pada papan 3, berkas mana yang berhenti di sumber cahaya?',
        q2: 'Jika kedua dinding di papan 2 dihapus dan kepingan yang sama diputar, ke mana cahaya itu pergi? Apakah ketiga kristal menyala?',
        lines: 6,
      },
      {
        h: 'Satu kepingan, seluruh papan',
        body: 'Jika cahaya terbagi berkali-kali, satu kepingan di depan menentukan semua cabang sesudahnya. Satu kepingan salah bisa membawa satu warna ke jalan yang salah dan memadamkan semua kristal di ujungnya.',
        q: 'Pada papan 3 yang sudah selesai, dari sisi mana merah dan biru tiba di cermin setengah tembus D3? Dari sisi mana keduanya tiba di kristal magenta D2?',
        q2: 'Pada papan 3 yang sudah selesai, jika hanya cermin setengah tembus E3 dikembalikan ke bentuk awal, warna apa yang diterima tiap kristal, dan mengapa?',
        lines: 6,
      },
      {
        h: 'Mengapa putaran bisa bertambah',
        extra: true,
        body: 'Cermin dan cermin setengah tembus hanya punya dua bentuk, / dan \\, jadi dua putaran mengembalikan kepingan. Kepingan yang harus berubah diputar ganjil kali, yang harus tetap genap kali. Putaran sia-sia perlu satu putaran lagi untuk dibatalkan, jadi di papan dengan satu susunan jawaban seperti ini, kelebihannya dari jumlah paling sedikit selalu 2, 4, dan seterusnya.',
        q: 'Pada papan 2 yang sudah selesai, jika cermin setengah tembus B4 diputar sekali, kristal mana yang padam? Ke mana birunya pergi?',
        q2: 'Seorang siswa menyelesaikan papan 2 dalam sembilan putaran. Dua putaran tambahannya mungkin apa? Bisakah dalam delapan?',
        lines: 6,
      },
    ],
    qrH: 'Coba tanpa aplikasi',
    qrBody: 'Pindai dengan kamera ponsel untuk memainkan teka-teki cahaya harian di peramban. Setiap hari ada tiga papan baru, dan sebagian memintamu mencampur warna.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Pencampuran cahaya berkaitan dengan materi cahaya pada IPA SMP fase D, dan pemantulan yang mendasarinya dengan IPA SD fase C (Kurikulum Merdeka). Cermin setengah tembus dan dinding adalah pengayaan.',
    license: 'CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Jawaban dan penjelasan',
    answersKicker: 'Untuk guru',
    beamLegendH: 'Cahaya pada gambar jawaban',
    beamLegend: { r: 'merah', g: 'hijau', b: 'biru', tap: 'jumlah ketukan' },
    answers: [
      {
        taps: 'Putar sekali: cermin C3, D3, D5 serta cermin setengah tembus B5, C4, C5, D4. Tak ada yang dibiarkan.',
        path: 'Hijau dari D1 belok ke kiri di cermin D3 dan ke bawah di C3, lalu terbagi di cermin setengah tembus C4. Berkas lurusnya lewat C5 ke C6; yang belok kiri di C5 terbagi di B5 ke A5 (lurus) dan B1 (ke atas). Hijau yang belok kanan di C4 lurus lewat D4 ke E4. Merah dari F3 belok ke bawah di D3, masuk D4 dari atas, dan berkas beloknya tiba di E4: kuning. Merah dan hijau yang turun dari D4 belok kanan di cermin D5 dan berhenti di dinding E5.',
      },
      {
        taps: 'Putar sekali: cermin B1, A2, D3, E3 serta cermin setengah tembus C4, D4, E2. Biarkan cermin setengah tembus B4.',
        path: 'Sejak awal, merah dari F5 tiba di kristal magenta C5 dari kanan. Biru dari D6 terbagi di D4. Berkas lurusnya belok kanan di D3 dan ke atas di E3, lalu terbagi di E2: yang lurus berhenti di dinding E1, yang belok kiri tiba di A1 lewat cermin A2. Biru yang belok kiri di D4 terbagi di C4: yang ke bawah tiba di C5 dari atas, menjadi magenta; yang lurus terbagi di B4, berhenti di dinding A4 dan, ke atas, tiba di D1 lewat cermin B1.',
      },
      {
        taps: 'Putar sekali: cermin setengah tembus C2, D3, E3, E4 serta cermin C3, C4, E5, F5. Tak ada yang dibiarkan.',
        path: 'Merah dari E1 terbagi di E3. Berkas lurusnya terbagi di E4 dan tiba di F4 dari bawah (lewat cermin E5 dan F5) dan di C6 (lewat cermin C4). Merah yang dibelokkan ke kiri di E3 dibelokkan ke atas di D3 ke D2 (berkas lurusnya berakhir di luar papan dan di sumber A2). Biru dari A2 lurus melewati C2 ke D2 dari kiri, menjadi magenta; berkas beloknya berbelok ke kanan di C3 dan lurus melewati D3 dan E3 ke F3. Biru sisa keluar papan di bawah D3 dan berhenti di sumber E1.',
      },
      {
        taps: 'Putar sekali: cermin B1, D1, A4, D4, F4 serta cermin setengah tembus B4, C4, C5. Tak ada yang dibiarkan.',
        path: 'Biru dari F1 berbelok ke bawah di cermin D1 dan ke kiri di D4, lalu terbagi di C4. Berkas lurusnya terbagi di B4: lurus lewat cermin A4 ke A6, dan dibelokkan ke atas lewat cermin B1 ke A1. Biru yang dibelokkan ke bawah di C4 terbagi di C5: lurus ke C6, dan dibelokkan ke kanan ke D5 (dari kiri). Hijau dari F6 berbelok ke kiri di cermin F4 dan ke bawah di D4, lalu tiba di D5 dari atas: sian. Tidak ada cahaya yang keluar papan.',
      },
    ],
    conceptAnswersH: 'Jawaban halaman belakang',
    conceptAnswers: [
      '1. Merah (berkas yang lurus melewati D4) dan hijau (berkas yang dibelokkan di D4). Cahaya itu berbelok ke kanan di cermin D5 dan berhenti di dinding E5. Jika hanya D5 dikembalikan, kedua warna berbelok ke kiri di D5 masuk ke cermin setengah tembus C5, jadi kristal hijau C6, A5, dan B1 mendapat merah dan hijau (kuning) dan padam. E4 tetap mendapat kuning dan menyala.',
      '2. Biru di dinding E1 lurus melewati cermin setengah tembus E2; biru di dinding A4 lurus melewati cermin setengah tembus B4. Pada papan 3, merah berhenti di sumber A2 dan biru di sumber E1. Tanpa dinding, berkas-berkas itu keluar papan ke atas di E1 dan ke kiri di A4. Ketiga kristal tetap menyala.',
      '3. Merah dari kanan (dibelokkan di E3), biru dari kiri (dari cermin C3). Di D2, biru tiba dari kiri dan merah dari bawah. Jika hanya E3 dikembalikan, D2 hanya mendapat biru, sedangkan F3, F4, dan C6 mendapat merah dan biru (magenta): keempatnya padam. Merah berbelok ke kanan di E3 ke F3, jadi cabang kirinya hilang; biru berbelok ke bawah di E3 dan mengikuti jalan merah ke F4 dan C6.',
      '4. D1 padam: biru dibelokkan ke bawah di B4, bukan ke atas, dan keluar papan melewati B5 dan B6 (C5 dan A1 tetap menyala). Sembilan putaran berarti tujuh kepingan masing-masing sekali ditambah dua putaran lagi pada satu kepingan, misalnya B4 diputar lalu dikembalikan, atau kepingan yang harus berubah diputar tiga kali. Ganjil atau genapnya putaran tiap kepingan sudah tertentu, jadi totalnya selalu ganjil: delapan tidak mungkin.',
    ],
  },
  de: {
    pageTitle: "Lichtmischung für Profis: Arbeitsblatt zum Ausdrucken, um Farben zu treffen und übriges Licht von den Kristallen fernzuhalten",
    navLabel: "Arbeitsblatt zum Ausdrucken: Lichtmischung für Profis",
    desc: "Kostenloses Arbeitsblatt zum Ausdrucken mit vier Brettern aus Kapitel 4 von PRISM, dem Lichträtsel von A Driven, mit je sieben oder acht Drehungen: Mischfarben- und einfarbige Kristalle gemeinsam zum Leuchten bringen und übriges Licht zu einer Wand oder vom Brett schicken. Für Schwarz-Weiß-Druck, mit Lösungsblatt.",
    level: "Sekundarstufe I",
    meta: "Sekundarstufe I · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift",
    intro: [
      "Das dritte Arbeitsblatt zur Lichtmischung. Jedes Brett braucht sieben oder acht Drehungen, und weil einfarbige Kristalle neben den Mischfarben-Kristallen liegen, ist es so wichtig, übriges Licht fernzuhalten, wie das richtige zu schicken. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) für Schülerinnen und Schüler und einer Lösungsseite für Lehrkräfte. Zwei der vier Bretter haben Wände, die Licht stoppen. Auf der Rückseite geht es darum, wohin übrige Strahlen sollen, was eine Wand tut, wie ein Teil ein ganzes Brett ändert und warum die Zahl der Drehungen über das Minimum wachsen kann.",
      "Es lässt sich schwarz-weiß lösen: Jede Lichtfarbe hat ein Zeichen (Rot △, Grün □, Blau ○). Die Zeichen in einem Kristall sind die Farben, die er bekommen muss: Gelb △□, Magenta △○, Cyan □○.",
      "Überlagertes farbiges Licht bringt mehr Licht ins Auge (additive Mischung); überlagerte Malfarben oder Tinten schlucken je einen Teil des Lichts, sodass weniger übrig bleibt (subtraktive Mischung). Dieses Blatt behandelt nur die erste. Das Spiel fragt nur, ob Rot, Grün und Blau ankommen, ohne Helligkeit, und verbindet Farben nur auf Kristallen. Die additive Farbmischung knüpft an die Optik im Physikunterricht der Sekundarstufe I an, die Reflexion dahinter an das Thema Licht im Sachunterricht; die Lehrpläne unterscheiden sich je nach Bundesland. Halbdurchlässige Spiegel und Wände sind ein Vertiefungsthema.",
      "Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven)."
    ],
    pdf: "Arbeitsblatt als PDF (2 Seiten A4)",
    answersPdf: "Lösungen als PDF (1 Seite A4)",
    print: "Diese Seite drucken",
    answersLink: "Lösungen mit Erklärungen ansehen →",
    worksheetLink: "← Zurück zum Arbeitsblatt",
    guideLink: "Jedes Prinzip genauer: der Leitfaden für Lehrkräfte",
    learnLink: "Begriff: die Mischung von farbigem Licht",

    kicker: "PRISM-Arbeitsblatt · Lichtmischung für Profis",
    title: "Lichtmischung für Profis",
    subtitle: "Das nötige Licht zu den Kristallen, den Rest woandershin",
    fields: ["Name", "Klasse", "Datum"],
    rulesH: "So wird gespielt",
    rules: [
      "Farbiges Licht verlässt jede Lichtquelle (Kästchen mit kleinem Pfeil) in Pfeilrichtung und läuft geradeaus, bis es auf etwas trifft. Kreuzende Strahlen stören sich nicht. Das schraffierte Kästchen ist eine Wand. Licht endet an Wand, Lichtquelle oder Kristall.",
      "Ein Spiegel lenkt Licht um 90° ab. Ein halbdurchlässiger Spiegel (zwei Linien) macht zwei gleichfarbige Strahlen: einer geradeaus, einer abgelenkt. Antippen dreht das Teil um 90° im Uhrzeigersinn. Quellen, Kristalle und Wände bleiben fest.",
      "Im Spiel verbinden sich Farben nur auf einem Kristall (Rot + Grün = Gelb, Rot + Blau = Magenta, Grün + Blau = Cyan). Ein Kristall (Sechseck) leuchtet nur mit genau den Farben in ihm. Übriges Licht darf das Brett verlassen."
    ],
    legendH: "Zeichen",
    legend: { source: "Lichtquelle", mirror: "Spiegel", splitter: "Halbdurchlässiger Spiegel", crystal: "Kristall", wall: "Wand", r: "Rot", g: "Grün", b: "Blau" },
    task: "Kreise die zu drehenden Teile ein und zeichne das Licht bis zu seinem Ende, an halbdurchlässigen Spiegeln beide Strahlen. Teilen zwei Farben einen Weg, schreib beide dazu.",
    boards: [
      { name: "Übriges Licht zur Wand", goal: "Bring mit Grün (□) und Rot (△) den gelben Kristall (△□) in E4 und die drei grünen Kristalle (□) zum Leuchten.", taps: "Sieben Teile je einmal.", hint: "Am Start enden beide Strahlen nach dem Spiegel D3 an der Quelle des anderen. Rot und Grün können einen halbdurchlässigen Spiegel zusammen verlassen; sein zweiter Strahl meidet die grünen Kristalle." },
      { name: "Ein blauer Strahl, drei Zweige", goal: "Bring mit Blau (○) und Rot (△) den Magenta-Kristall (△○) in C5 und die zwei blauen Kristalle (○) in der obersten Reihe zum Leuchten.", taps: "Sieben Teile je einmal; eins bleibt.", hint: "Rot erreicht den Magenta-Kristall schon am Start, ohne Teil auf seinem Weg. Ein einziger blauer Strahl muss alle drei Kristalle füllen." },
      { name: "Zwei Farben, entgegengesetzt", goal: "Bring mit Rot (△) und Blau (○) den Magenta-Kristall (△○) in D2, den blauen (○) in F3 und beide roten (△) zum Leuchten.", taps: "Acht Teile je einmal.", hint: "Am Start leuchtet nur F4; F3 bekommt Rot und D2 nur Blau. Schick Rot und Blau in entgegengesetzter Richtung durch den halbdurchlässigen Spiegel D3." },
      { name: "Blau für vier, Grün für einen", goal: "Bring mit Blau (○) und Grün (□) den Cyan-Kristall (□○) in D5 und die drei blauen Kristalle (○) zum Leuchten.", taps: "Acht Teile je einmal.", hint: "Am Start verlassen beide Strahlen bald das Brett. Blau muss alle vier Kristalle erreichen, Grün nur den Cyan-Kristall. Ein Spiegel dient beiden." }
    ],
    answerLine: "Gedrehte Felder",
    extraTag: "Vertiefung",
    appNote: "Das sind die Level 137, 139, 141 und 142 der PRISM-App aus Kapitel 4, „Mix“ (mischen).",

    page2H: "Lichtmischung bis zum Ende",
    page2Note: "Startbrett = noch nichts gedreht. Gelöstes Brett = alle Teile gedreht wie in der Lösung der Vorderseite.",
    concepts: [
      {
        h: "Wohin mit übrigen Strahlen?",
        body: "Ein halbdurchlässiger Spiegel macht den gewünschten Strahl und einen, den man vielleicht nicht will. Trägt dieser eine andere Farbe, macht er jeden einfarbigen Kristall dunkel, den er trifft. Auf schweren Brettern lenken manche Spiegel übriges Licht von den Kristallen weg.",
        q: "Welche Farben enthält auf dem gelösten Brett 1 das Licht, das den halbdurchlässigen Spiegel D4 nach unten verlässt? Über welche Teile läuft es, und wo endet es?",
        q2: "Wenn auf dem gelösten Brett 1 nur der Spiegel D5 in die Startstellung zurückkommt, wohin läuft dieses Licht? Was bekommt jeder der vier Kristalle, und welche leuchten?",
        lines: 6
      },
      {
        h: "An der Wand endet das Licht",
        body: "Licht, das auf eine Wand trifft, wird weder abgelenkt noch durchgelassen; es endet. Für Licht, das keinen Kristall trifft, ist es gleich, ob es an einer Wand, außerhalb des Bretts oder an einer Lichtquelle endet. Wichtig ist nicht, wo es endet, sondern ob es vorher einen Kristall erreicht.",
        q: "Aus welchem halbdurchlässigen Spiegel kommen auf dem gelösten Brett 2 die beiden blauen Strahlen, die an Wänden enden? Welche Strahlen enden auf dem gelösten Brett 3 an einer Lichtquelle?",
        q2: "Wenn man die beiden Wände auf Brett 2 entfernt und dieselben Teile dreht, wohin läuft dieses Licht? Leuchten die drei Kristalle?",
        lines: 6
      },
      {
        h: "Ein Teil, das ganze Brett",
        body: "Wo sich Licht immer wieder teilt, bestimmt ein frühes Teil alle Strahlen danach. Ein einziges falsches Teil kann eine Farbe auf den falschen Weg schicken und alle Kristalle an dessen Ende dunkel machen.",
        q: "Von welcher Seite erreichen Rot und Blau auf dem gelösten Brett 3 den halbdurchlässigen Spiegel D3? Von welcher Seite erreicht jede Farbe den Magenta-Kristall D2?",
        q2: "Wenn auf dem gelösten Brett 3 nur der halbdurchlässige Spiegel E3 in die Startstellung zurückkommt, welche Farbe bekommt jeder Kristall, und warum?",
        lines: 6
      },
      {
        h: "Warum Drehungen dazukommen",
        extra: true,
        body: "Spiegel und halbdurchlässige Spiegel haben nur zwei Formen, / und \\, also bringen zwei Drehungen ein Teil zurück. Ein Teil, das sich ändern muss, wird ungerade oft gedreht, eins, das bleibt, gerade oft. Eine unnötige Drehung braucht eine zweite; bei nur einer Lösung wie hier liegt man 2, 4 usw. über dem Minimum.",
        q: "Wenn auf dem gelösten Brett 2 der halbdurchlässige Spiegel B4 einmal gedreht wird, welcher Kristall wird dunkel? Wohin läuft sein Blau?",
        q2: "Jemand hat Brett 2 mit neun Drehungen gelöst. Was könnten die zwei zusätzlichen gewesen sein? Geht es mit acht?",
        lines: 6
      }
    ],
    qrH: "Ohne App ausprobieren",
    qrBody: "Mit der Handykamera scannen und das tägliche Lichträtsel, jeden Tag drei neue Bretter, direkt im Browser spielen. Bei manchen müssen Farben gemischt werden.",
    qrUrl: "prism.adriven.co/daily",
    curriculum: "Lichtmischung knüpft an die Optik der Sekundarstufe I an, die Reflexion an den Sachunterricht (je nach Bundesland). Halbdurchlässige Spiegel und Wände sind Vertiefung.",
    license: "CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).",
    copyright: "© 2026 A Driven Inc. · PRISM",

    answersTitle: "Lösungen und Erklärungen",
    answersKicker: "Für Lehrkräfte",
    beamLegendH: "Das Licht in den Lösungsbildern",
    beamLegend: { r: "Rot", g: "Grün", b: "Blau", tap: "Anzahl der Drehungen" },
    answers: [
      { taps: "Dreh je einmal: die Spiegel C3, D3 und D5 und die halbdurchlässigen Spiegel B5, C4, C5 und D4. Kein Teil bleibt, wie es ist.", path: "Grün aus D1 biegt am Spiegel D3 nach links und in C3 nach unten ab und teilt sich am halbdurchlässigen Spiegel C4. Der gerade Strahl läuft durch C5 zu C6; der in C5 nach links gelenkte teilt sich in B5 zu A5 (geradeaus) und B1 (nach oben). Das in C4 nach rechts gelenkte Grün läuft durch D4 zu E4. Rot aus F3 biegt in D3 nach unten ab, kommt von oben in D4, und sein abgelenkter Strahl erreicht E4: Gelb. Rot und Grün, die D4 nach unten verlassen, biegen am Spiegel D5 nach rechts ab und enden an der Wand E5." },
      { taps: "Dreh je einmal: die Spiegel B1, A2, D3 und E3 und die halbdurchlässigen Spiegel C4, D4 und E2. Lass den halbdurchlässigen Spiegel B4, wie er ist.", path: "Rot aus F5 erreicht den Magenta-Kristall C5 schon am Start von rechts. Blau aus D6 teilt sich in D4. Der gerade Strahl biegt in D3 nach rechts und in E3 nach oben ab und teilt sich in E2: geradeaus endet er an der Wand E1, nach links erreicht er A1 über den Spiegel A2. Das in D4 nach links gelenkte Blau teilt sich in C4: nach unten erreicht es C5 von oben, Magenta; geradeaus teilt es sich in B4, endet an der Wand A4 und erreicht nach oben D1 über den Spiegel B1." },
      { taps: "Dreh je einmal: die halbdurchlässigen Spiegel C2, D3, E3 und E4 und die Spiegel C3, C4, E5 und F5. Kein Teil bleibt, wie es ist.", path: "Rot aus E1 teilt sich in E3. Der gerade Strahl teilt sich in E4 und erreicht F4 von unten (über die Spiegel E5 und F5) und C6 (über den Spiegel C4). Das in E3 nach links gelenkte Rot biegt in D3 nach oben zu D2 ab (sein gerader Strahl endet außerhalb des Bretts und an der Lichtquelle A2). Blau aus A2 läuft gerade durch C2 und erreicht D2 von links: Magenta; sein abgelenkter Strahl biegt in C3 nach rechts ab und läuft gerade durch D3 und E3 zu F3. Übriges Blau verlässt das Brett unter D3 und endet an der Lichtquelle E1." },
      { taps: "Dreh je einmal: die Spiegel B1, D1, A4, D4 und F4 und die halbdurchlässigen Spiegel B4, C4 und C5. Kein Teil bleibt, wie es ist.", path: "Blau aus F1 biegt am Spiegel D1 nach unten und in D4 nach links ab und teilt sich in C4. Der gerade Strahl teilt sich in B4: geradeaus über den Spiegel A4 zu A6, nach oben über den Spiegel B1 zu A1. Das in C4 nach unten gelenkte Blau teilt sich in C5: geradeaus zu C6, nach rechts zu D5 (von links). Grün aus F6 biegt am Spiegel F4 nach links und in D4 nach unten ab und erreicht D5 von oben: Cyan. Kein Licht verlässt das Brett." }
    ],
    conceptAnswersH: "Lösungen der Rückseite",
    conceptAnswers: [
      "1. Rot (der gerade durch D4 gelaufene Strahl) und Grün (der in D4 abgelenkte). Es biegt am Spiegel D5 nach rechts ab und endet an der Wand E5. Kommt nur D5 zurück, biegen beide Farben in D5 nach links in den halbdurchlässigen Spiegel C5: Die grünen Kristalle C6, A5 und B1 bekommen Rot und Grün (Gelb) und werden dunkel. E4 bekommt weiter Gelb und leuchtet.",
      "2. Das Blau an der Wand E1 lief gerade durch den halbdurchlässigen Spiegel E2, das an der Wand A4 gerade durch B4. Auf Brett 3 endet Rot an der Lichtquelle A2 und Blau an der Lichtquelle E1. Ohne Wände verlassen die Strahlen das Brett in E1 nach oben und in A4 nach links. Alle drei Kristalle leuchten weiter.",
      "3. Rot von rechts (in E3 abgelenkt), Blau von links (vom Spiegel C3). In D2 kommt Blau von links und Rot von unten. Kommt nur E3 zurück, bekommt D2 nur Blau, F3, F4 und C6 Rot und Blau (Magenta): Alle vier werden dunkel. Rot biegt in E3 nach rechts zu F3 ab, sein linker Zweig fällt weg; Blau biegt in E3 nach unten ab und folgt dem Weg von Rot zu F4 und C6.",
      "4. D1 wird dunkel: Blau biegt in B4 nach unten statt nach oben ab und verlässt das Brett über B5 und B6 (C5 und A1 leuchten weiter). Neun Drehungen sind die sieben Teile je einmal plus zwei weitere an einem Teil, etwa B4 gedreht und zurückgedreht oder ein zu änderndes Teil dreimal gedreht. Jedes Teil braucht eine gerade oder ungerade Zahl, also ist die Summe immer ungerade: Acht geht nicht."
    ]
  },
  'pt-BR': {
    pageTitle: "Desafio de mistura de luzes: atividade para imprimir sobre acertar as cores afastando dos cristais a luz que sobra",
    navLabel: "Atividade para imprimir: Desafio de mistura de luzes",
    desc: "Atividade gratuita para imprimir com quatro tabuleiros do capítulo 4 de PRISM, o jogo de quebra-cabeças de luz da A Driven, que pedem sete ou oito giros: acender juntos cristais de cor misturada e de uma só cor, e mandar a luz que sobra para uma parede ou para fora do tabuleiro. Para impressão em preto e branco, com gabarito.",
    level: "Anos finais do Ensino Fundamental",
    meta: "Anos finais do EF · 2 páginas A4 + gabarito de 1 página · Material: um lápis",
    intro: [
      "A terceira atividade de mistura de luzes. Cada tabuleiro pede sete ou oito giros e, com cristais de uma só cor ao lado dos de cor misturada, afastar a luz que sobra importa tanto quanto enviar a certa. Tem uma folha A4 (frente e verso) para os alunos e um gabarito de uma página para o professor. Dois dos quatro tabuleiros têm paredes que param a luz. No verso, você decide para onde mandar os feixes que sobram, vê o que faz uma parede, como uma peça muda o tabuleiro inteiro e por que os giros podem passar do mínimo.",
      "Dá para resolver em preto e branco: cada cor de luz tem uma forma (vermelho △, verde □, azul ○). As formas dentro de um cristal são as cores que ele deve receber: amarelo △□, magenta △○, ciano □○.",
      "Sobrepor luzes coloridas leva mais luz ao olho (mistura aditiva); sobrepor tintas faz cada uma absorver parte da luz, e sobra menos (mistura subtrativa). Esta atividade trata só da primeira. O jogo só verifica se o vermelho, o verde e o azul chegam, sem contar o brilho, e combina cores só nos cristais. A mistura de luzes se relaciona com o estudo da luz e das cores em Ciências nos anos finais do Ensino Fundamental (BNCC), e a reflexão por trás dela, com o tema luz nos anos iniciais. Os espelhos semitransparentes e as paredes são um aprofundamento.",
      "Publicada sob a licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven)."
    ],
    pdf: "Atividade em PDF (2 páginas A4)",
    answersPdf: "Gabarito em PDF (1 página A4)",
    print: "Imprimir esta página",
    answersLink: "Ver respostas e explicações →",
    worksheetLink: "← Voltar à atividade",
    guideLink: "Cada princípio em detalhe: guia para professores",
    learnLink: "Conceito: a mistura de luzes coloridas",

    kicker: "Atividade PRISM · Desafio de mistura de luzes",
    title: "Desafio de mistura de luzes",
    subtitle: "A luz certa aos cristais, a que sobra para outro lugar",
    fields: ["Nome", "Turma", "Data"],
    rulesH: "Como jogar",
    rules: [
      "A luz colorida sai de cada fonte (quadrado com setinha) no sentido da seta e segue reta até encontrar algo. Feixes que se cruzam não se atrapalham. O quadrado hachurado é uma parede. A luz termina numa parede, numa fonte ou num cristal.",
      "Um espelho desvia a luz em 90°. Um espelho semitransparente (duas linhas) forma dois feixes da mesma cor: um reto e outro desviado. Cada toque gira a peça 90° no sentido horário. Fontes, cristais e paredes não se movem.",
      "Neste jogo, as cores só se combinam em um cristal (vermelho + verde = amarelo, vermelho + azul = magenta, verde + azul = ciano). Um cristal (hexágono) só acende com exatamente as cores desenhadas nele. A luz que sobra pode sair do tabuleiro."
    ],
    legendH: "Símbolos",
    legend: { source: "Fonte de luz", mirror: "Espelho", splitter: "Espelho semitransparente", crystal: "Cristal", wall: "Parede", r: "vermelho", g: "verde", b: "azul" },
    task: "Circule as peças que devem girar e desenhe a lápis a luz até onde ela para, com os dois feixes em cada espelho semitransparente. Onde duas cores dividem o caminho, anote as duas.",
    boards: [
      { name: "A luz que sobra vai para a parede", goal: "Use o verde (□) e o vermelho (△) para acender o cristal amarelo (△□) em E4 e os três cristais verdes (□).", taps: "Sete peças, uma vez cada.", hint: "No início, os dois feixes viram no espelho D3 e param na fonte um do outro. As duas cores do amarelo podem sair juntas de um espelho semitransparente. Afaste o outro feixe dele dos cristais verdes." },
      { name: "Um feixe azul, três ramos", goal: "Use o azul (○) e o vermelho (△) para acender o cristal magenta (△○) em C5 e os dois cristais azuis (○) da fileira de cima.", taps: "Sete peças, uma vez cada; uma fica.", hint: "O vermelho chega ao cristal magenta desde o início, sem peças no caminho. Um só feixe azul precisa preencher os três cristais." },
      { name: "Duas cores em sentidos opostos", goal: "Use o vermelho (△) e o azul (○) para acender o cristal magenta (△○) em D2, o azul (○) em F3 e os dois vermelhos (△).", taps: "Oito peças, uma vez cada.", hint: "No início só F4 está aceso; F3 recebe vermelho e D2 só azul. Faça o vermelho e o azul atravessarem o espelho semitransparente D3 em sentidos opostos." },
      { name: "Azul para quatro, verde para um", goal: "Use o azul (○) e o verde (□) para acender o cristal ciano (□○) em D5 e os três cristais azuis (○).", taps: "Oito peças, uma vez cada.", hint: "No início, os dois feixes logo saem do tabuleiro. O azul deve chegar aos quatro cristais; o verde, só ao ciano. Um espelho serve aos dois." }
    ],
    answerLine: "Casas giradas",
    extraTag: "Aprofundamento",
    appNote: "São as fases 137, 139, 141 e 142 do app PRISM, do capítulo 4, “Mix” (misturar).",

    page2H: "Mistura de luzes, até o fim",
    page2Note: "Tabuleiro inicial = antes de girar qualquer peça. Tabuleiro resolvido = todas as peças giradas como na resposta da frente.",
    concepts: [
      {
        h: "Para onde vão os feixes que sobram?",
        body: "Um espelho semitransparente forma o feixe que você quer e outro que talvez não. Se esse feixe leva outra cor, apaga qualquer cristal de uma só cor em que chegar. Nos tabuleiros difíceis, alguns espelhos servem para afastar dos cristais a luz que sobra.",
        q: "No tabuleiro 1 resolvido, que cores tem a luz que sai para baixo do espelho semitransparente D4? Por quais peças ela passa e onde para?",
        q2: "No tabuleiro 1 resolvido, se você voltar só o espelho D5 à posição inicial, para onde vai essa luz? O que recebe cada um dos quatro cristais, e quais acendem?",
        lines: 6
      },
      {
        h: "A parede é onde a luz termina",
        body: "A luz que bate numa parede não é desviada nem passa: ela para. Para a luz que não toca nenhum cristal, tanto faz terminar numa parede, fora do tabuleiro ou numa fonte. O que importa não é onde ela termina, mas se antes chega a um cristal.",
        q: "No tabuleiro 2 resolvido, de qual espelho semitransparente vem cada um dos dois feixes azuis que param numa parede? No tabuleiro 3 resolvido, quais feixes param numa fonte?",
        q2: "Se você tirar as duas paredes do tabuleiro 2 e girar as mesmas peças, para onde vai essa luz? Os três cristais acendem?",
        lines: 6
      },
      {
        h: "Uma peça, o tabuleiro inteiro",
        body: "Onde a luz se divide várias vezes, uma peça do começo decide todos os feixes seguintes. Uma única peça errada pode mandar uma cor pelo caminho errado e apagar todos os cristais no fim dele.",
        q: "No tabuleiro 3 resolvido, por que lado o vermelho e o azul chegam ao espelho semitransparente D3? Por que lado cada um chega ao cristal magenta D2?",
        q2: "No tabuleiro 3 resolvido, se você voltar só o espelho semitransparente E3 à posição inicial, que cor recebe cada cristal, e por quê?",
        lines: 6
      },
      {
        h: "Por que os giros podem aumentar",
        extra: true,
        body: "Espelhos e espelhos semitransparentes têm só duas formas, / e \\, então dois giros trazem a peça de volta. Uma peça que deve mudar gira um número ímpar de vezes; uma que deve ficar, um número par. Um giro a mais pede outro para desfazer; com uma só solução, como aqui, passa-se do mínimo em 2, 4 etc.",
        q: "No tabuleiro 2 resolvido, se você girar uma vez o espelho semitransparente B4, qual cristal apaga? Para onde vai o azul dele?",
        q2: "Um aluno resolveu o tabuleiro 2 com nove giros. Quais podem ter sido os dois giros a mais? Dá para resolver com oito?",
        lines: 6
      }
    ],
    qrH: "Experimente sem o app",
    qrBody: "Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, três tabuleiros novos todo dia. Alguns pedem para misturar cores.",
    qrUrl: "prism.adriven.co/daily",
    curriculum: "A mistura de luzes se relaciona com luz e cores em Ciências nos anos finais do EF, e a reflexão com os anos iniciais. Espelhos semitransparentes e paredes são aprofundamento.",
    license: "CC BY-NC 4.0: compartilhe e adapte sem fins comerciais, citando PRISM (A Driven).",
    copyright: "© 2026 A Driven Inc. · PRISM",

    answersTitle: "Respostas e explicações",
    answersKicker: "Para professores",
    beamLegendH: "A luz nos desenhos das respostas",
    beamLegend: { r: "vermelho", g: "verde", b: "azul", tap: "número de toques" },
    answers: [
      { taps: "Gire uma vez cada: os espelhos C3, D3 e D5 e os espelhos semitransparentes B5, C4, C5 e D4. Nenhuma peça fica como está.", path: "O verde de D1 vira à esquerda no espelho D3, desce em C3 e se divide no espelho semitransparente C4. Seu feixe reto passa por C5 até C6, e o desviado para a esquerda em C5 se divide em B5 rumo a A5 (reto) e B1 (para cima). O verde desviado para a direita em C4 passa reto por D4 até E4. O vermelho de F3 desce em D3, entra em D4 por cima, e seu feixe desviado chega a E4: amarelo. O vermelho e o verde que descem de D4 viram à direita no espelho D5 e param na parede E5." },
      { taps: "Gire uma vez cada: os espelhos B1, A2, D3 e E3 e os espelhos semitransparentes C4, D4 e E2. Deixe como está o espelho semitransparente B4.", path: "O vermelho de F5 chega ao cristal magenta C5 pela direita desde o início. O azul de D6 se divide em D4. O feixe reto vira à direita em D3, sobe em E3 e se divide em E2: reto, para na parede E1; para a esquerda, chega a A1 pelo espelho A2. O azul desviado para a esquerda em D4 se divide em C4: para baixo, chega a C5 por cima, formando magenta; reto, se divide em B4, para na parede A4 e, para cima, chega a D1 pelo espelho B1." },
      { taps: "Gire uma vez cada: os espelhos semitransparentes C2, D3, E3 e E4 e os espelhos C3, C4, E5 e F5. Nenhuma peça fica como está.", path: "O vermelho de E1 se divide em E3. Seu feixe reto se divide em E4 e chega a F4 por baixo (pelos espelhos E5 e F5) e a C6 (pelo espelho C4). O vermelho desviado para a esquerda em E3 sobe em D3 até D2 (seu feixe reto termina fora do tabuleiro e na fonte A2). O azul de A2 passa reto por C2 e chega a D2 pela esquerda: magenta; seu feixe desviado vira à direita em C3 e passa reto por D3 e E3 até F3. O azul que sobra sai do tabuleiro abaixo de D3 e para na fonte E1." },
      { taps: "Gire uma vez cada: os espelhos B1, D1, A4, D4 e F4 e os espelhos semitransparentes B4, C4 e C5. Nenhuma peça fica como está.", path: "O azul de F1 desce no espelho D1, vira à esquerda em D4 e se divide em C4. O feixe reto se divide em B4: reto, pelo espelho A4 até A6; para cima, pelo espelho B1 até A1. O azul desviado para baixo em C4 se divide em C5: reto até C6 e para a direita até D5 (pela esquerda). O verde de F6 vira à esquerda no espelho F4 e desce em D4 até D5 por cima: ciano. Nenhuma luz sai do tabuleiro." }
    ],
    conceptAnswersH: "Respostas do verso",
    conceptAnswers: [
      "1. Vermelho (o feixe que passou reto por D4) e verde (o desviado em D4). Ela vira à direita no espelho D5 e para na parede E5. Se você voltar só D5, as duas cores viram à esquerda rumo ao espelho semitransparente C5, e os cristais verdes C6, A5 e B1 recebem vermelho e verde (amarelo) e apagam. E4 continua recebendo amarelo e aceso.",
      "2. O azul da parede E1 passou reto pelo espelho semitransparente E2; o da parede A4 passou reto por B4. No tabuleiro 3, o vermelho para na fonte A2 e o azul na fonte E1. Sem paredes, os feixes saem do tabuleiro para cima em E1 e para a esquerda em A4. Os três cristais continuam acesos.",
      "3. O vermelho pela direita (desviado em E3), o azul pela esquerda (vindo do espelho C3). Em D2, o azul chega pela esquerda e o vermelho por baixo. Se você voltar só E3, D2 recebe só azul, e F3, F4 e C6 vermelho e azul (magenta): os quatro apagam. O vermelho vira à direita em E3 rumo a F3 e perde o ramo da esquerda; o azul desce em E3 e segue o caminho do vermelho até F4 e C6.",
      "4. D1 apaga: o azul desce em B4 em vez de subir e sai do tabuleiro por B5 e B6 (C5 e A1 continuam acesos). Nove giros são as sete peças uma vez cada mais dois giros numa peça: por exemplo, B4 girado e desfeito, ou uma peça que deve mudar girada três vezes. Cada peça pede um número par ou ímpar, então o total é sempre ímpar: com oito não dá."
    ]
  },
  vi: {
    pageTitle: 'Thử thách trộn ánh sáng: phiếu bài tập in để khớp màu mà vẫn giữ ánh sáng thừa tránh xa các tinh thể',
    navLabel: 'Phiếu bài tập in: Thử thách trộn ánh sáng',
    desc: 'Phiếu bài tập in miễn phí với bốn bàn chơi của chương 4 trong PRISM, trò chơi giải đố ánh sáng của A Driven, mỗi bàn cần bảy hoặc tám lần xoay: làm sáng cùng lúc tinh thể màu trộn và tinh thể một màu, rồi đưa ánh sáng thừa vào tường hoặc ra khỏi bàn chơi. In trắng đen được, có đáp án.',
    level: 'THCS',
    meta: 'THCS · 2 trang A4 + 1 trang đáp án · Chuẩn bị: một cây bút chì',
    intro: [
      'Phiếu bài tập trộn ánh sáng thứ ba. Mỗi bàn chơi cần bảy hoặc tám lần xoay, và vì có tinh thể một màu nằm cạnh tinh thể màu trộn, dọn ánh sáng thừa cũng quan trọng như đưa đúng ánh sáng đến. Có một tờ A4 (hai mặt) cho học sinh và một trang đáp án cho giáo viên. Hai trong bốn bàn chơi có tường chặn ánh sáng. Ở mặt sau, học sinh quyết định nhánh thừa nên đi đâu, xem tường làm gì, thấy một mảnh thay đổi cả bàn chơi, và tìm hiểu vì sao số lần xoay có thể vượt quá mức ít nhất.',
      'Mỗi màu ánh sáng có một hình đi kèm để in trắng đen vẫn giải được (đỏ △, xanh lá □, xanh dương ○). Các hình trong tinh thể là những màu nó phải nhận: vàng là △□, đỏ tươi là △○ và xanh lơ là □○.',
      'Chồng các ánh sáng màu lên nhau thì ánh sáng vào mắt nhiều thêm (cộng màu); chồng màu vẽ hay mực lên nhau thì mỗi lớp hút bớt một phần ánh sáng, nên ánh sáng còn lại ít đi (trừ màu). Phiếu này chỉ nói về kiểu thứ nhất. Trò chơi chỉ xét đỏ, xanh lá và xanh dương có đến hay không, không tính độ sáng, và chỉ kết hợp màu ở tinh thể. Sự trộn ánh sáng liên quan đến nội dung về ánh sáng và màu sắc trong Chương trình giáo dục phổ thông 2018 (môn Khoa học tự nhiên ở THCS), còn sự phản xạ của gương phía sau nó liên quan đến chủ đề ánh sáng ở tiểu học. Gương bán mờ và tường là phần nâng cao.',
      'Phát hành theo giấy phép CC BY-NC 4.0: bạn có thể in, sao chép, chia sẻ và chỉnh sửa tự do cho mục đích phi thương mại, với điều kiện ghi nguồn (PRISM, A Driven).',
    ],
    pdf: 'Phiếu bài tập PDF (2 trang A4)',
    answersPdf: 'Đáp án PDF (1 trang A4)',
    print: 'In trang này',
    answersLink: 'Xem đáp án và lời giải →',
    worksheetLink: '← Quay lại phiếu bài tập',
    guideLink: 'Nguyên lý từng chương chi tiết hơn: bài hướng dẫn cho giáo viên',
    learnLink: 'Khái niệm: sự trộn các ánh sáng màu',
    kicker: 'Phiếu bài tập PRISM · Thử thách trộn ánh sáng',
    title: 'Thử thách trộn ánh sáng',
    subtitle: 'Ánh sáng cần thì đến tinh thể, phần thừa đi chỗ khác',
    fields: ['Họ tên', 'Lớp', 'Ngày'],
    rulesH: 'Cách chơi',
    rules: [
      'Ánh sáng màu đi ra từ nguồn sáng (ô vuông có mũi tên nhỏ) theo hướng mũi tên và đi thẳng đến khi gặp một vật. Các tia cắt nhau không ảnh hưởng nhau. Ô vuông có sọc chéo là bức tường. Ánh sáng dừng ở tường, nguồn sáng hoặc tinh thể.',
      'Gương làm lệch ánh sáng 90°. Gương bán mờ (hai đường kẻ) tạo ra hai tia cùng màu: một tia đi thẳng, tia kia bị lệch. Mỗi lần chạm, gương hoặc gương bán mờ quay 90° theo chiều kim đồng hồ. Nguồn sáng, tinh thể và tường không di chuyển.',
      'Trong trò chơi này, màu chỉ kết hợp ở tinh thể (đỏ + xanh lá = vàng, đỏ + xanh dương = đỏ tươi, xanh lá + xanh dương = xanh lơ). Tinh thể (lục giác) chỉ sáng khi nhận đúng các màu vẽ trên nó. Ánh sáng không dùng có thể ra khỏi bàn chơi.',
    ],
    legendH: 'Ký hiệu',
    legend: { source: 'Nguồn sáng', mirror: 'Gương', splitter: 'Gương bán mờ', crystal: 'Tinh thể', wall: 'Tường', r: 'đỏ', g: 'xanh lá', b: 'xanh dương' },
    task: 'Khoanh tròn các mảnh cần xoay và dùng bút chì vẽ ánh sáng đến chỗ nó dừng, vẽ cả hai tia ở mỗi gương bán mờ. Nơi hai màu đi chung một đường, hãy ghi cả hai màu.',
    boards: [
      {
        name: 'Ánh sáng thừa vào tường',
        goal: 'Dùng xanh lá (□) và đỏ (△) để làm sáng tinh thể vàng (△□) ở E4 và cả ba tinh thể xanh lá (□).',
        taps: 'Xoay bảy mảnh, mỗi mảnh một lần.',
        hint: 'Ban đầu hai tia bị lệch ở gương D3 và dừng ở nguồn của nhau. Hai màu cho tinh thể vàng có thể cùng ra từ một gương bán mờ; hãy giữ tia còn lại của nó xa các tinh thể xanh lá.',
      },
      {
        name: 'Một tia xanh dương, ba nhánh',
        goal: 'Dùng xanh dương (○) và đỏ (△) để làm sáng tinh thể đỏ tươi (△○) ở C5 và hai tinh thể xanh dương (○) ở hàng trên cùng.',
        taps: 'Xoay bảy mảnh, mỗi mảnh một lần; giữ nguyên một mảnh.',
        hint: 'Tia đỏ đã đến tinh thể đỏ tươi từ bàn chơi ban đầu, và trên đường của nó không có mảnh nào. Một tia xanh dương phải lo cho cả ba tinh thể.',
      },
      {
        name: 'Hai màu, hai hướng ngược nhau',
        goal: 'Dùng đỏ (△) và xanh dương (○) để làm sáng tinh thể đỏ tươi (△○) ở D2, tinh thể xanh dương (○) ở F3 và cả hai tinh thể đỏ (△).',
        taps: 'Xoay tám mảnh, mỗi mảnh một lần.',
        hint: 'Ở bàn chơi ban đầu chỉ F4 sáng; F3 nhận đỏ, còn D2 chỉ nhận xanh dương. Hãy cho đỏ và xanh dương đi qua gương bán mờ D3 theo hai hướng ngược nhau.',
      },
      {
        name: 'Xanh dương đến bốn, xanh lá đến một',
        goal: 'Dùng xanh dương (○) và xanh lá (□) để làm sáng tinh thể xanh lơ (□○) ở D5 và ba tinh thể xanh dương (○).',
        taps: 'Xoay tám mảnh, mỗi mảnh một lần.',
        hint: 'Ở bàn chơi ban đầu, cả hai tia sớm ra khỏi bàn chơi. Xanh dương phải đến cả bốn tinh thể, xanh lá chỉ đến tinh thể xanh lơ. Có một gương dùng chung cho cả hai.',
      },
    ],
    answerLine: 'Ô đã xoay',
    extraTag: 'Nâng cao',
    appNote: 'Đây là các màn 137, 139, 141 và 142 của ứng dụng PRISM, thuộc chương 4 «Mix» (trộn).',
    page2H: 'Trộn ánh sáng, đi đến cùng',
    page2Note: 'Bàn chơi ban đầu = chưa xoay mảnh nào. Bàn chơi đã giải = mọi mảnh đã xoay như đáp án mặt trước.',
    concepts: [
      {
        h: 'Nhánh thừa đi đâu?',
        body: 'Gương bán mờ tạo ra tia bạn cần và cả một tia có thể không cần. Nếu tia đó mang màu khác, nó sẽ làm tắt tinh thể một màu nào mà nó chạm tới. Ở các bàn chơi khó, có những chiếc gương chỉ để dẫn ánh sáng thừa tránh xa các tinh thể.',
        q: 'Ở bàn chơi 1 đã giải, ánh sáng đi xuống khỏi gương bán mờ D4 mang những màu nào? Nó đi qua những mảnh nào và dừng ở đâu?',
        q2: 'Ở bàn chơi 1 đã giải, nếu chỉ đưa gương D5 về vị trí ban đầu thì ánh sáng đó đi đâu? Mỗi tinh thể trong bốn tinh thể nhận gì, và tinh thể nào sáng?',
        lines: 6,
      },
      {
        h: 'Tường là nơi ánh sáng kết thúc',
        body: 'Ánh sáng chạm tường không bị lệch cũng không đi tiếp; nó dừng lại. Với ánh sáng không đến tinh thể nào, kết thúc ở tường, ngoài bàn chơi hay ở nguồn sáng đều cho cùng một kết quả. Điều quan trọng không phải nó kết thúc ở đâu, mà là trước đó nó có đến tinh thể hay không.',
        q: 'Ở bàn chơi 2 đã giải, mỗi tia trong hai tia xanh dương dừng ở tường đến từ gương bán mờ nào? Ở bàn chơi 3 đã giải, những tia nào dừng ở nguồn sáng?',
        q2: 'Nếu bỏ cả hai bức tường ở bàn chơi 2 và xoay đúng các mảnh như đáp án thì ánh sáng đó đi đâu? Ba tinh thể có sáng không?',
        lines: 6,
      },
      {
        h: 'Một mảnh, cả bàn chơi',
        body: 'Ở nơi ánh sáng bị chia nhiều lần, một mảnh ở phía trước quyết định mọi nhánh phía sau. Chỉ một mảnh sai cũng có thể đưa một màu vào nhầm đường và làm tắt mọi tinh thể ở cuối đường đó.',
        q: 'Ở bàn chơi 3 đã giải, đỏ và xanh dương mỗi màu đến gương bán mờ D3 từ phía nào? Mỗi màu đến tinh thể đỏ tươi D2 từ phía nào?',
        q2: 'Ở bàn chơi 3 đã giải, nếu chỉ đưa gương bán mờ E3 về vị trí ban đầu thì mỗi tinh thể nhận màu gì, và vì sao?',
        lines: 6,
      },
      {
        h: 'Vì sao số lần xoay có thể tăng',
        extra: true,
        body: 'Gương và gương bán mờ chỉ có hai hình, / và \\, nên xoay hai lần thì mảnh trở về như cũ. Mảnh phải đổi được xoay số lẻ lần, mảnh phải giữ nguyên được xoay số chẵn lần. Một lần xoay thừa cần thêm một lần nữa để gỡ lại, nên ở những bàn chơi chỉ có một cách xếp đáp án như các bàn này, bạn vượt mức ít nhất 2 lần, 4 lần, v.v.',
        q: 'Ở bàn chơi 2 đã giải, nếu xoay gương bán mờ B4 một lần thì tinh thể nào tắt? Tia xanh dương của nó đi đâu?',
        q2: 'Một học sinh giải bàn chơi 2 bằng chín lần xoay. Hai lần xoay thêm có thể là gì? Có giải được bằng tám lần không?',
        lines: 6,
      },
    ],
    qrH: 'Thử mà không cần ứng dụng',
    qrBody: 'Quét bằng camera điện thoại để chơi câu đố ánh sáng mỗi ngày trên trình duyệt. Mỗi ngày có ba bàn chơi mới, và một số bàn yêu cầu bạn trộn màu.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Sự trộn ánh sáng liên quan đến ánh sáng và màu sắc trong môn Khoa học tự nhiên ở THCS, còn sự phản xạ liên quan đến môn Khoa học ở tiểu học (Chương trình giáo dục phổ thông 2018). Gương bán mờ và tường là phần nâng cao.',
    license: 'CC BY-NC 4.0: được chia sẻ và chỉnh sửa cho mục đích phi thương mại, với điều kiện ghi nguồn PRISM (A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Đáp án và lời giải',
    answersKicker: 'Dành cho giáo viên',
    beamLegendH: 'Ánh sáng trong các hình đáp án',
    beamLegend: { r: 'đỏ', g: 'xanh lá', b: 'xanh dương', tap: 'số lần chạm' },
    answers: [
      {
        taps: 'Xoay mỗi mảnh một lần: các gương C3, D3, D5 và các gương bán mờ B5, C4, C5, D4. Không có mảnh nào giữ nguyên.',
        path: 'Tia xanh lá từ D1 rẽ trái ở gương D3, đi xuống ở gương C3 và chia ở gương bán mờ C4. Tia đi thẳng đi thẳng qua gương bán mờ C5 đến C6, còn tia rẽ trái ở C5 chia ở gương bán mờ B5 đến A5 (đi thẳng) và B1 (lệch lên). Tia xanh lá rẽ phải ở C4 đi thẳng qua gương bán mờ D4 đến E4. Tia đỏ từ F3 đi xuống ở gương D3, vào D4 từ phía trên, và tia bị lệch của nó đến E4, tạo ra màu vàng. Đỏ và xanh lá đi xuống từ D4 rẽ phải ở gương D5 và dừng ở tường E5.',
      },
      {
        taps: 'Xoay mỗi mảnh một lần: các gương B1, A2, D3, E3 và các gương bán mờ C4, D4, E2. Giữ nguyên gương bán mờ B4.',
        path: 'Tia đỏ từ F5 đã đến tinh thể đỏ tươi C5 từ bên phải ngay từ bàn chơi ban đầu. Tia xanh dương từ D6 chia ở gương bán mờ D4. Tia đi thẳng rẽ phải ở gương D3, đi lên ở gương E3 và chia ở gương bán mờ E2: tia đi thẳng dừng ở tường E1, tia rẽ trái qua gương A2 đến A1. Tia xanh dương rẽ trái ở D4 chia ở gương bán mờ C4: tia lệch xuống đến C5 từ phía trên, tạo ra màu đỏ tươi; tia đi thẳng chia ở gương bán mờ B4, một tia dừng ở tường A4, tia lệch lên qua gương B1 đến D1.',
      },
      {
        taps: 'Xoay mỗi mảnh một lần: các gương bán mờ C2, D3, E3, E4 và các gương C3, C4, E5, F5. Không có mảnh nào giữ nguyên.',
        path: 'Tia đỏ từ E1 chia ở gương bán mờ E3. Tia đi thẳng lại chia ở gương bán mờ E4 và đến F4 từ phía dưới (qua các gương E5, F5) và đến C6 (qua gương C4). Tia đỏ rẽ trái ở E3 bị gương bán mờ D3 làm lệch lên đến D2 (tia đi thẳng của nó kết thúc ngoài bàn chơi và ở nguồn A2). Tia xanh dương từ A2 đi thẳng qua gương bán mờ C2 đến D2 từ bên trái, tạo ra màu đỏ tươi; tia bị lệch của nó rẽ phải ở gương C3 và đi thẳng qua D3, E3 đến F3. Xanh dương thừa ra khỏi bàn chơi phía dưới D3 và dừng ở nguồn E1.',
      },
      {
        taps: 'Xoay mỗi mảnh một lần: các gương B1, D1, A4, D4, F4 và các gương bán mờ B4, C4, C5. Không có mảnh nào giữ nguyên.',
        path: 'Tia xanh dương từ F1 đi xuống ở gương D1, rẽ trái ở gương D4 và chia ở gương bán mờ C4. Tia đi thẳng chia ở gương bán mờ B4: đi thẳng qua gương A4 đến A6, và lệch lên qua gương B1 đến A1. Tia xanh dương lệch xuống ở C4 chia ở gương bán mờ C5: đi thẳng đến C6, và rẽ phải đến D5 (từ bên trái). Tia xanh lá từ F6 rẽ trái ở gương F4 và đi xuống ở gương D4, đến D5 từ phía trên: xanh lơ. Không có ánh sáng nào ra khỏi bàn chơi.',
      },
    ],
    conceptAnswersH: 'Đáp án mặt sau',
    conceptAnswers: [
      '1. Đỏ (tia đi thẳng qua D4) và xanh lá (tia bị lệch ở D4). Nó rẽ phải ở gương D5 và dừng ở tường E5. Nếu chỉ đưa D5 về ban đầu, cả hai màu rẽ trái ở D5 vào gương bán mờ C5, nên các tinh thể xanh lá C6, A5 và B1 nhận đỏ và xanh lá (vàng) và tắt. E4 vẫn nhận vàng và vẫn sáng.',
      '2. Tia xanh dương ở tường E1 đã đi thẳng qua gương bán mờ E2; tia xanh dương ở tường A4 đã đi thẳng qua gương bán mờ B4. Ở bàn chơi 3, đỏ dừng ở nguồn A2 và xanh dương dừng ở nguồn E1. Không có tường, các tia ra khỏi bàn chơi: đi lên ở E1 và sang trái ở A4. Cả ba tinh thể vẫn sáng.',
      '3. Đỏ từ bên phải (bị lệch ở E3), xanh dương từ bên trái (từ gương C3). Ở D2, xanh dương đến từ bên trái và đỏ từ phía dưới. Nếu chỉ đưa E3 về ban đầu, D2 chỉ nhận xanh dương, còn F3, F4 và C6 nhận đỏ và xanh dương (đỏ tươi): cả bốn đều tắt. Đỏ rẽ phải ở E3 sang F3 nên nhánh bên trái biến mất; xanh dương đi xuống ở E3 và theo đường của đỏ đến F4 và C6.',
      '4. D1 tắt: tia xanh dương bị lệch xuống ở B4 thay vì lên, qua B5 và B6 rồi ra khỏi bàn chơi (C5 và A1 vẫn sáng). Chín lần xoay nghĩa là bảy mảnh mỗi mảnh một lần cộng thêm hai lần ở một mảnh, ví dụ B4 xoay rồi xoay lại, hoặc một mảnh phải đổi bị xoay ba lần. Số lần xoay của mỗi mảnh là lẻ hay chẵn đã được định sẵn, nên tổng luôn là số lẻ: không thể là tám.',
    ],
  },
  it: {
    pageTitle: "La sfida della miscela di luci: scheda da stampare per ottenere i colori giusti tenendo la luce in più lontana dai cristalli",
    navLabel: "Scheda da stampare: La sfida della miscela di luci",
    desc: "Scheda gratuita da stampare con quattro campi del capitolo 4 di PRISM, il puzzle di luce di A Driven, che chiedono sette o otto rotazioni: accendere insieme cristalli di colore misto e di un solo colore, e mandare la luce in più su una parete o fuori dal campo. Si stampa in bianco e nero, con soluzioni.",
    level: "Scuola secondaria di primo grado",
    meta: "Scuola secondaria di primo grado · 2 pagine A4 + 1 pagina di soluzioni · Occorrente: una matita",
    intro: [
      "La terza scheda sulla miscela di luci. Ogni campo chiede sette o otto rotazioni e, con cristalli di un solo colore accanto a quelli di colore misto, togliere di mezzo la luce in più conta quanto mandare quella giusta. Ci sono un foglio A4 (fronte e retro) per gli studenti e una pagina di soluzioni per l’insegnante. Due dei quattro campi hanno pareti che fermano la luce. Sul retro si decide dove mandare i raggi in più, si vede che cosa fa una parete, come un pezzo cambia un intero campo e perché le rotazioni possono superare il minimo.",
      "Si può risolvere anche stampando in bianco e nero: ogni colore della luce ha una forma (rosso △, verde □, blu ○). Le forme in un cristallo sono i colori che deve ricevere: giallo △□, magenta △○, ciano □○.",
      "Sovrapporre luci colorate porta più luce all’occhio (miscela additiva); sovrapporre colori a pigmento o inchiostri fa assorbire a ciascuno parte della luce, e ne resta meno (miscela sottrattiva). Questa scheda tratta solo la prima. Il gioco guarda solo se rosso, verde e blu arrivano, senza contare la luminosità, e combina i colori solo sui cristalli. La miscela di luci si collega ai contenuti su luce e colori delle Indicazioni nazionali (scienze, scuola secondaria di primo grado), e la riflessione che ne sta alla base al tema della luce nella scuola primaria. Gli specchi semiriflettenti e le pareti sono un approfondimento.",
      "Pubblicata con licenza CC BY-NC 4.0: puoi stampare, copiare, condividere e adattare liberamente, senza scopo commerciale, citando la fonte (PRISM, A Driven)."
    ],
    pdf: "Scheda in PDF (2 pagine A4)",
    answersPdf: "Soluzioni in PDF (1 pagina A4)",
    print: "Stampa questa pagina",
    answersLink: "Vedi soluzioni e spiegazioni →",
    worksheetLink: "← Torna alla scheda",
    guideLink: "Ogni principio nel dettaglio: guida per insegnanti",
    learnLink: "Concetto: la miscela di luci colorate",

    kicker: "Scheda PRISM · La sfida della miscela di luci",
    title: "La sfida della miscela di luci",
    subtitle: "La luce giusta ai cristalli, il resto altrove",
    fields: ["Nome", "Classe", "Data"],
    rulesH: "Come si gioca",
    rules: [
      "La luce colorata esce da ogni sorgente (quadrato con freccia) nel verso della freccia e va dritta finché incontra qualcosa. I raggi incrociati non si disturbano. Il quadrato a righe oblique è una parete. La luce si ferma su parete, sorgente o cristallo.",
      "Uno specchio devia la luce di 90°. Uno specchio semiriflettente (due linee) forma due raggi dello stesso colore: uno dritto, uno deviato. A ogni tocco il pezzo ruota di 90° in senso orario. Sorgenti, cristalli e pareti non si muovono.",
      "In questo gioco i colori si combinano solo in un cristallo (rosso + verde = giallo, rosso + blu = magenta, verde + blu = ciano). Un cristallo (esagono) si accende solo con esattamente i colori disegnati dentro. La luce inutile può uscire dal campo."
    ],
    legendH: "Simboli",
    legend: { source: "Sorgente di luce", mirror: "Specchio", splitter: "Specchio semiriflettente", crystal: "Cristallo", wall: "Parete", r: "rosso", g: "verde", b: "blu" },
    task: "Cerchia i pezzi da girare e disegna a matita la luce fino a dove si ferma, con entrambi i raggi a ogni specchio semiriflettente. Dove due colori condividono la strada, scrivili tutti e due.",
    boards: [
      { name: "La luce in più sulla parete", goal: "Usa il verde (□) e il rosso (△) per accendere il cristallo giallo (△□) in E4 e i tre cristalli verdi (□).", taps: "Sette pezzi, una volta ciascuno.", hint: "All’inizio i raggi girano allo specchio D3 e finiscono sulla sorgente dell’altro. I colori del giallo possono uscire da uno stesso specchio semiriflettente: tieni l’altro raggio lontano dai cristalli verdi." },
      { name: "Un raggio blu, tre rami", goal: "Usa il blu (○) e il rosso (△) per accendere il cristallo magenta (△○) in C5 e i due cristalli blu (○) della riga in alto.", taps: "Sette pezzi, una volta ciascuno; uno resta.", hint: "Il rosso arriva al cristallo magenta fin dall’inizio, senza pezzi sulla sua strada. Un solo raggio blu deve riempire tutti e tre i cristalli." },
      { name: "Due colori in versi opposti", goal: "Usa il rosso (△) e il blu (○) per accendere il cristallo magenta (△○) in D2, quello blu (○) in F3 e i due rossi (△).", taps: "Otto pezzi, una volta ciascuno.", hint: "All’inizio è acceso solo F4; a F3 arriva il rosso e a D2 solo il blu. Fai attraversare al rosso e al blu lo specchio semiriflettente D3 in versi opposti." },
      { name: "Blu a quattro, verde a uno", goal: "Usa il blu (○) e il verde (□) per accendere il cristallo ciano (□○) in D5 e i tre cristalli blu (○).", taps: "Otto pezzi, una volta ciascuno.", hint: "All’inizio entrambi i raggi escono presto dal campo. Il blu deve arrivare a tutti e quattro i cristalli, il verde solo al ciano. Uno specchio serve a entrambi." }
    ],
    answerLine: "Caselle girate",
    extraTag: "Approfondimento",
    appNote: "Sono i livelli 137, 139, 141 e 142 dell’app PRISM, del capitolo 4, «Mix» (mescolare).",

    page2H: "Miscela di luci, fino in fondo",
    page2Note: "Campo iniziale = prima di girare qualsiasi pezzo. Campo risolto = tutti i pezzi girati come nella soluzione del fronte.",
    concepts: [
      {
        h: "Dove vanno i raggi in più?",
        body: "Uno specchio semiriflettente forma il raggio che vuoi e un altro che forse no. Se quel raggio porta un altro colore, spegne qualsiasi cristallo di un solo colore che raggiunge. Nei campi difficili, alcuni specchi servono a tenere la luce in più lontana dai cristalli.",
        q: "Nel campo 1 risolto, quali colori ha la luce che lascia verso il basso lo specchio semiriflettente D4? Da quali pezzi passa e dove si ferma?",
        q2: "Nel campo 1 risolto, se riporti solo lo specchio D5 alla posizione iniziale, dove va quella luce? Che cosa riceve ciascuno dei quattro cristalli, e quali si accendono?",
        lines: 6
      },
      {
        h: "La parete è dove la luce finisce",
        body: "La luce che urta una parete non viene deviata né passa: si ferma. Per la luce che non tocca nessun cristallo, finire su una parete, fuori dal campo o su una sorgente dà lo stesso risultato. Conta non dove finisce, ma se prima raggiunge un cristallo.",
        q: "Nel campo 2 risolto, da quale specchio semiriflettente viene ciascuno dei due raggi blu che si fermano su una parete? Nel campo 3 risolto, quali raggi si fermano su una sorgente?",
        q2: "Se togli le due pareti del campo 2 e giri gli stessi pezzi, dove va quella luce? I tre cristalli si accendono?",
        lines: 6
      },
      {
        h: "Un pezzo, tutto il campo",
        body: "Dove la luce si divide più e più volte, un pezzo all’inizio decide tutti i raggi che vengono dopo. Un solo pezzo sbagliato può mandare un colore sulla strada sbagliata e spegnere tutti i cristalli in fondo.",
        q: "Nel campo 3 risolto, da che lato arrivano il rosso e il blu allo specchio semiriflettente D3? Da che lato arriva ciascuno al cristallo magenta D2?",
        q2: "Nel campo 3 risolto, se riporti solo lo specchio semiriflettente E3 alla posizione iniziale, che colore riceve ciascun cristallo, e perché?",
        lines: 6
      },
      {
        h: "Perché le rotazioni aumentano",
        extra: true,
        body: "Specchi e specchi semiriflettenti hanno solo due forme, / e \\, quindi due rotazioni riportano il pezzo com’era. Un pezzo da cambiare ruota un numero dispari di volte, uno da lasciare un numero pari. Una rotazione inutile ne chiede un’altra; con una sola soluzione, come qui, si supera il minimo di 2, 4 e così via.",
        q: "Nel campo 2 risolto, se giri una volta lo specchio semiriflettente B4, quale cristallo si spegne? Dove va il suo blu?",
        q2: "Uno studente ha risolto il campo 2 con nove rotazioni. Quali possono essere state le due in più? Si può risolvere con otto?",
        lines: 6
      }
    ],
    qrH: "Provalo senza l’app",
    qrBody: "Inquadra con la fotocamera del telefono per giocare nel browser l’enigma di luce del giorno, tre campi nuovi ogni giorno. Alcuni chiedono di mescolare i colori.",
    qrUrl: "prism.adriven.co/daily",
    curriculum: "La miscela di luci si collega a luce e colori nelle scienze della scuola secondaria di primo grado, e la riflessione alla scuola primaria (Indicazioni nazionali). Specchi semiriflettenti e pareti sono un approfondimento.",
    license: "CC BY-NC 4.0: condividi e adatta senza scopo commerciale, citando PRISM (A Driven).",
    copyright: "© 2026 A Driven Inc. · PRISM",

    answersTitle: "Soluzioni e spiegazioni",
    answersKicker: "Per gli insegnanti",
    beamLegendH: "La luce nei disegni delle soluzioni",
    beamLegend: { r: "rosso", g: "verde", b: "blu", tap: "numero di tocchi" },
    answers: [
      { taps: "Gira una volta ciascuno: gli specchi C3, D3 e D5 e gli specchi semiriflettenti B5, C4, C5 e D4. Nessun pezzo resta com’è.", path: "Il verde da D1 gira a sinistra allo specchio D3, scende in C3 e si divide allo specchio semiriflettente C4. Il suo raggio dritto passa da C5 fino a C6, e quello deviato a sinistra in C5 si divide in B5 verso A5 (dritto) e B1 (verso l’alto). Il verde deviato a destra in C4 passa dritto da D4 fino a E4. Il rosso da F3 scende in D3, entra in D4 dall’alto e il suo raggio deviato arriva a E4: giallo. Il rosso e il verde che scendono da D4 girano a destra allo specchio D5 e si fermano sulla parete E5." },
      { taps: "Gira una volta ciascuno: gli specchi B1, A2, D3 ed E3 e gli specchi semiriflettenti C4, D4 ed E2. Lascia com’è lo specchio semiriflettente B4.", path: "Il rosso da F5 arriva da destra al cristallo magenta C5 fin dall’inizio. Il blu da D6 si divide in D4. Il raggio dritto gira a destra in D3, sale in E3 e si divide in E2: dritto, si ferma sulla parete E1; a sinistra, arriva ad A1 attraverso lo specchio A2. Il blu deviato a sinistra in D4 si divide in C4: verso il basso arriva a C5 dall’alto, formando il magenta; dritto, si divide in B4, si ferma sulla parete A4 e, verso l’alto, arriva a D1 attraverso lo specchio B1." },
      { taps: "Gira una volta ciascuno: gli specchi semiriflettenti C2, D3, E3 ed E4 e gli specchi C3, C4, E5 e F5. Nessun pezzo resta com’è.", path: "Il rosso da E1 si divide in E3. Il suo raggio dritto si divide in E4 e arriva a F4 dal basso (attraverso gli specchi E5 e F5) e a C6 (attraverso lo specchio C4). Il rosso deviato a sinistra in E3 sale in D3 fino a D2 (il suo raggio dritto finisce fuori dal campo e sulla sorgente A2). Il blu da A2 passa dritto da C2 e arriva a D2 da sinistra: magenta; il suo raggio deviato gira a destra in C3 e passa dritto da D3 ed E3 fino a F3. Il blu in più esce dal campo sotto D3 e si ferma sulla sorgente E1." },
      { taps: "Gira una volta ciascuno: gli specchi B1, D1, A4, D4 e F4 e gli specchi semiriflettenti B4, C4 e C5. Nessun pezzo resta com’è.", path: "Il blu da F1 scende allo specchio D1, gira a sinistra in D4 e si divide in C4. Il raggio dritto si divide in B4: dritto, attraverso lo specchio A4 fino ad A6; verso l’alto, attraverso lo specchio B1 fino ad A1. Il blu deviato verso il basso in C4 si divide in C5: dritto fino a C6 e a destra fino a D5 (da sinistra). Il verde da F6 gira a sinistra allo specchio F4 e scende in D4 fino a D5 dall’alto: ciano. Nessuna luce esce dal campo." }
    ],
    conceptAnswersH: "Soluzioni del retro",
    conceptAnswers: [
      "1. Rosso (il raggio passato dritto da D4) e verde (quello deviato in D4). Gira a destra allo specchio D5 e si ferma sulla parete E5. Se riporti solo D5, i due colori girano a sinistra verso lo specchio semiriflettente C5, e i cristalli verdi C6, A5 e B1 ricevono rosso e verde (giallo) e si spengono. E4 riceve ancora giallo e resta acceso.",
      "2. Il blu sulla parete E1 è passato dritto dallo specchio semiriflettente E2; quello sulla parete A4 è passato dritto da B4. Nel campo 3 il rosso si ferma sulla sorgente A2 e il blu sulla sorgente E1. Senza pareti, i raggi escono dal campo verso l’alto in E1 e verso sinistra in A4. I tre cristalli restano accesi.",
      "3. Il rosso da destra (deviato in E3), il blu da sinistra (dallo specchio C3). In D2 il blu arriva da sinistra e il rosso dal basso. Se riporti solo E3, D2 riceve solo blu, e F3, F4 e C6 rosso e blu (magenta): si spengono tutti e quattro. Il rosso gira a destra in E3 verso F3 e perde il ramo di sinistra; il blu scende in E3 e segue la strada del rosso fino a F4 e C6.",
      "4. Si spegne D1: il blu scende in B4 invece di salire ed esce dal campo passando da B5 e B6 (C5 e A1 restano accesi). Nove rotazioni sono i sette pezzi una volta ciascuno più due rotazioni su un pezzo: per esempio B4 girato e rimesso, o un pezzo da cambiare girato tre volte. Ogni pezzo chiede un numero pari o dispari, quindi il totale è sempre dispari: con otto non si può."
    ]
  },
  tr: {
    pageTitle: 'Işık Karışımı Mücadelesi: artan ışığı kristallerden uzak tutarak renkleri eşleştiren yazdırılabilir çalışma kâğıdı',
    navLabel: 'Yazdırılabilir çalışma kâğıdı: Işık Karışımı Mücadelesi',
    desc: 'A Driven’ın ışık bulmacası oyunu PRISM’in 4. bölümünden, her biri yedi ya da sekiz çevirme isteyen dört tahtada karışık renkli ve tek renkli kristalleri birlikte yakıp artan ışığı duvara ya da tahta dışına gönderdiğin ücretsiz, yazdırılabilir bir çalışma kâğıdı. Siyah beyaz yazdırılabilir, cevap anahtarı var.',
    level: 'Ortaokul',
    meta: 'Ortaokul · 2 sayfa A4 + 1 sayfa cevap anahtarı · Gerekenler: bir kurşun kalem',
    intro: [
      'Üçüncü ışık karışımı çalışma kâğıdı. Her tahta yedi ya da sekiz çevirme ister ve karışık renkli kristallerin yanında tek renkli kristaller de olduğu için istenmeyen ışığı uzaklaştırmak, doğru ışığı göndermek kadar önemlidir. Öğrenci için bir A4 kâğıt (ön ve arka) ile öğretmen için tek sayfalık bir cevap anahtarı var. Dört tahtanın ikisinde ışığı durduran duvarlar var. Arka yüzde öğrenciler artan kolların nereye gitmesi gerektiğine karar verir, bir duvarın ne yaptığına bakar, tek bir parçanın bütün tahtayı değiştirdiğini görür ve çevirme sayısının neden en azın üstüne çıkabildiğini bulur.',
      'Siyah beyaz yazdırsan da çözebilmen için her ışık rengi bir şekil taşır (kırmızı △, yeşil □, mavi ○). Bir kristalin içindeki şekiller, onun alması gereken renklerdir: sarı △□, magenta △○, camgöbeği □○.',
      'Renkli ışıkları üst üste getirmek göze ulaşan ışığı artırır (toplamalı karışım); boya ya da mürekkepler ise üst üste gelince her biri ışığın bir kısmını emer ve kalan ışık azalır (çıkarmalı karışım). Bu kâğıt yalnızca birincisini ele alır. Oyun yalnızca kırmızı, yeşil ve mavinin ayrı ayrı gelip gelmediğine bakar, parlaklığı saymaz ve renkleri yalnızca kristalde birleştirir. Işık karışımı, MEB Fen Bilimleri Dersi Öğretim Programı’ndaki ışık ve renk konularıyla ilişkilidir; arkasındaki aynada yansıma ise daha önce, ilkokuldaki ışık konusuyla ilişkilidir. Yarı geçirgen aynalar ve duvarlar ek bilgidir.',
      'CC BY-NC 4.0 lisansıyla yayımlanmıştır: kaynağı (PRISM, A Driven) belirtmek koşuluyla ticari olmayan amaçlarla özgürce yazdırabilir, kopyalayabilir, paylaşabilir ve uyarlayabilirsin.',
    ],
    pdf: 'Çalışma kâğıdı PDF (2 sayfa A4)',
    answersPdf: 'Cevap anahtarı PDF (1 sayfa A4)',
    print: 'Bu sayfayı yazdır',
    answersLink: 'Cevaplar ve açıklamalar →',
    worksheetLink: '← Çalışma kâğıdına dön',
    guideLink: 'Her ilke daha ayrıntılı: öğretmen rehberi',
    learnLink: 'Kavram: renkli ışıkların karışımı',
    kicker: 'PRISM çalışma kâğıdı · Işık Karışımı Mücadelesi',
    title: 'Işık Karışımı Mücadelesi',
    subtitle: 'Gereken ışık kristallere, kalanı başka yere',
    fields: ['Ad', 'Sınıf', 'Tarih'],
    rulesH: 'Nasıl oynanır',
    rules: [
      'Renkli ışık, her ışık kaynağından (küçük oklu kare) okun yönünde çıkar ve bir şeye çarpana kadar düz gider. Kesişen ışınlar birbirini etkilemez. Çapraz çizgili kare bir duvardır. Işık duvarda, ışık kaynağında ya da kristalde durur.',
      'Bir ayna ışığı 90° saptırır. Yarı geçirgen ayna (iki çizgi) aynı renkte iki ışın oluşturur: biri düz devam eder, diğeri sapar. Her dokunuşta bir ayna ya da yarı geçirgen ayna saat yönünde 90° döner. Işık kaynakları, kristaller ve duvarlar yerinden oynamaz.',
      'Bu oyunda renkler yalnızca kristalde birleşir (kırmızı + yeşil = sarı, kırmızı + mavi = magenta, yeşil + mavi = camgöbeği). Bir kristal (altıgen) yalnızca üzerinde çizili renkleri tam olarak alırsa yanar. Kullanılmayan ışık tahtadan çıkabilir.',
    ],
    legendH: 'Simgeler',
    legend: { source: 'Işık kaynağı', mirror: 'Ayna', splitter: 'Yarı geçirgen ayna', crystal: 'Kristal', wall: 'Duvar', r: 'kırmızı', g: 'yeşil', b: 'mavi' },
    task: 'Çevrilecek parçaları daire içine al ve ışığı durduğu yere kadar kurşun kalemle çiz; her yarı geçirgen aynada iki ışını da çiz. İki renk aynı yoldan gidiyorsa ikisini de yaz.',
    boards: [
      {
        name: 'Artan ışık duvara',
        goal: 'Yeşil (□) ve kırmızı (△) ile E4’teki sarı (△□) kristali ve üç yeşil (□) kristalin hepsini yak.',
        taps: 'Yedi parçayı birer kez çevir.',
        hint: 'Başlangıç tahtasında iki ışın da D3 aynasında sapar ve birbirinin kaynağında durur. Sarı için gereken iki renk tek bir yarı geçirgen aynadan birlikte çıkabilir. O yarı geçirgen aynanın öbür ışınını yeşil kristallerden uzak tut.',
      },
      {
        name: 'Bir mavi ışın, üç kol',
        goal: 'Mavi (○) ve kırmızı (△) ile C5’teki magenta (△○) kristali ve en üst satırdaki iki mavi (○) kristali yak.',
        taps: 'Yedi parçayı birer kez çevir; biri olduğu gibi kalır.',
        hint: 'Kırmızı başlangıç tahtasında magenta kristale ulaşıyor ve yolunda hiç parça yok. Tek bir mavi ışın üç kristali de doldurmalı.',
      },
      {
        name: 'İki renk, zıt yönlerde',
        goal: 'Kırmızı (△) ve mavi (○) ile D2’deki magenta (△○) kristali, F3’teki mavi (○) kristali ve iki kırmızı (△) kristalin ikisini de yak.',
        taps: 'Sekiz parçayı birer kez çevir.',
        hint: 'Başlangıç tahtasında yalnızca F4 yanıyor; F3’e kırmızı, D2’ye yalnızca mavi ulaşıyor. Kırmızı ile maviyi D3 yarı geçirgen aynasından zıt yönlerde geçir.',
      },
      {
        name: 'Mavi dörde, yeşil bire',
        goal: 'Mavi (○) ve yeşil (□) ile D5’teki camgöbeği (□○) kristali ve üç mavi (○) kristali yak.',
        taps: 'Sekiz parçayı birer kez çevir.',
        hint: 'Başlangıç tahtasında iki ışın da kısa sürede tahtadan çıkar. Mavi dört kristalin hepsine, yeşil yalnızca camgöbeği kristale ulaşmalı. İkisinin de kullandığı bir ayna var.',
      },
    ],
    answerLine: 'Çevrilen kareler',
    extraTag: 'Ek bilgi',
    appNote: 'PRISM uygulamasının 4. bölümü «Mix» (karıştırmak) içindeki 137, 139, 141 ve 142. seviyeleridir.',
    page2H: 'Işık karışımı, sonuna kadar',
    page2Note: 'Başlangıç tahtası = henüz hiçbir şey çevrilmemiş. Çözülmüş tahta = her parça ön yüzün cevabındaki gibi çevrilmiş.',
    concepts: [
      {
        h: 'Artan kollar nereye gider?',
        body: 'Yarı geçirgen ayna istediğin ışının yanında istemeyebileceğin bir ışın da oluşturur. O ışın başka bir renk taşıyorsa çarptığı tek renkli kristali söndürür. Zor tahtalarda bazı aynalar, artan ışığı kristallerden uzağa yönlendirmek için oradadır.',
        q: 'Çözülmüş 1. tahtada D4 yarı geçirgen aynasından aşağı çıkan ışıkta hangi renkler var? Hangi parçalardan geçer ve nerede durur?',
        q2: 'Çözülmüş 1. tahtada yalnızca D5 aynasını başlangıç konumuna döndürürsen o ışık nereye gider? Dört kristalin her biri ne alır ve hangileri yanar?',
        lines: 6,
      },
      {
        h: 'Duvar, ışığın bittiği yerdir',
        body: 'Duvara çarpan ışık ne sapar ne de geçer; durur. Hiçbir kristale ulaşmayan ışık için duvarda, tahta dışında ya da bir kaynakta bitmek aynı sonucu verir. Önemli olan nerede bittiği değil, önce bir kristale ulaşıp ulaşmadığıdır.',
        q: 'Çözülmüş 2. tahtada duvarlarda duran iki mavi ışının her biri hangi yarı geçirgen aynadan gelir? Çözülmüş 3. tahtada hangi ışınlar bir kaynakta durur?',
        q2: '2. tahtadaki iki duvar kaldırılıp aynı parçalar çevrilirse o ışık nereye gider? Üç kristal yanar mı?',
        lines: 6,
      },
      {
        h: 'Tek parça, bütün tahta',
        body: 'Işığın tekrar tekrar ayrıldığı yerde, öndeki tek bir parça arkasındaki bütün kolları belirler. Tek bir yanlış parça bir rengi yanlış yola sokabilir ve o yolun sonundaki bütün kristalleri söndürebilir.',
        q: 'Çözülmüş 3. tahtada kırmızı ve mavi D3 yarı geçirgen aynasına hangi taraftan ulaşır? D2 magenta kristaline her biri hangi taraftan ulaşır?',
        q2: 'Çözülmüş 3. tahtada yalnızca E3 yarı geçirgen aynasını başlangıç konumuna döndürürsen her kristal hangi rengi alır, neden?',
        lines: 6,
      },
      {
        h: 'Çevirmeler neden artabilir',
        extra: true,
        body: 'Aynaların ve yarı geçirgen aynaların yalnızca iki biçimi vardır, / ve ; bu yüzden iki çevirme bir parçayı geri getirir. Değişmesi gereken parça tek sayıda, kalması gereken çift sayıda çevrilir. Gereksiz bir çevirmeyi geri almak için bir çevirme daha gerekir; bu yüzden bunlar gibi tek bir çözüm düzeni olan tahtalarda en azı 2, 4 gibi sayılarla aşarsın.',
        q: 'Çözülmüş 2. tahtada B4 yarı geçirgen aynası bir kez çevrilirse hangi kristal söner? Ona giden mavi nereye gider?',
        q2: 'Bir öğrenci 2. tahtayı dokuz çevirmede çözdü. Fazladan iki çevirme ne olabilir? Sekizde çözülebilir mi?',
        lines: 6,
      },
    ],
    qrH: 'Uygulama olmadan dene',
    qrBody: 'Telefon kameranla tarayarak günün ışık bulmacasını tarayıcıda oyna. Her gün üç yeni tahta çıkar ve bazıları renk karıştırmanı ister.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Işık karışımı ortaokul fen bilimlerindeki ışık ve renk konularıyla, yansıma ise ilkokuldaki ışık konusuyla ilişkilidir (MEB Fen Bilimleri Dersi Öğretim Programı). Yarı geçirgen aynalar ve duvarlar ek bilgidir.',
    license: 'CC BY-NC 4.0: PRISM’i (A Driven) belirtmek koşuluyla ticari olmayan amaçlarla paylaşabilir ve uyarlayabilirsin.',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Cevaplar ve açıklamalar',
    answersKicker: 'Öğretmenler için',
    beamLegendH: 'Cevap çizimlerindeki ışık',
    beamLegend: { r: 'kırmızı', g: 'yeşil', b: 'mavi', tap: 'dokunma sayısı' },
    answers: [
      {
        taps: 'Birer kez çevir: C3, D3 ve D5 aynalarını ve B5, C4, C5, D4 yarı geçirgen aynalarını. Olduğu gibi bırakılan parça yok.',
        path: 'D1’den çıkan yeşil D3 aynasında sola, C3 aynasında aşağı döner ve C4 yarı geçirgen aynasında ayrılır. Düz ışını C5 yarı geçirgen aynasından düz geçip C6’ya gider; C5’te sola sapan ışın B5 yarı geçirgen aynasında ayrılarak A5’e (düz) ve B1’e (yukarı sapıp) ulaşır. C4’te sağa sapan yeşil D4 yarı geçirgen aynasından düz geçip E4’e ulaşır. F3’ten çıkan kırmızı D3 aynasında aşağı döner, D4’e yukarıdan girer ve sapan ışını E4’e ulaşarak sarı oluşturur. D4’ten aşağı inen kırmızı ve yeşil D5 aynasında sağa döner ve E5 duvarında durur.',
      },
      {
        taps: 'Birer kez çevir: B1, A2, D3 ve E3 aynalarını ve C4, D4, E2 yarı geçirgen aynalarını. B4 yarı geçirgen aynasını olduğu gibi bırak.',
        path: 'F5’ten çıkan kırmızı baştan beri C5 magenta kristaline sağdan ulaşır. D6’dan çıkan mavi D4’te ayrılır. Düz ışın D3’te sağa, E3’te yukarı döner ve E2’de ayrılır: düz giden E1 duvarında durur, sola sapan A2 aynası üzerinden A1’e ulaşır. D4’te sola sapan mavi C4’te ayrılır: aşağı sapan C5’e yukarıdan ulaşıp magenta oluşturur; düz giden B4’te ayrılır, A4 duvarında durur, yukarı sapan kolu B1 aynası üzerinden D1’e ulaşır.',
      },
      {
        taps: 'Birer kez çevir: C2, D3, E3 ve E4 yarı geçirgen aynalarını ve C3, C4, E5, F5 aynalarını. Olduğu gibi bırakılan parça yok.',
        path: 'E1’den çıkan kırmızı E3’te ayrılır. Düz ışını E4’te yeniden ayrılır; F4’e aşağıdan (E5 ve F5 aynaları üzerinden), C6’ya C4 aynası üzerinden ulaşır. E3’te sola sapan kırmızı D3’te yukarı sapıp D2’ye gider (düz ışını tahta dışında ve A2 kaynağında biter). A2’den çıkan mavi C2’den düz geçip D2’ye soldan ulaşır: magenta. Sapan ışını C3 aynasında sağa döner, D3 ile E3’ten düz geçip F3’e ulaşır. Artan mavi D3’ün altından tahtadan çıkar ve E1 kaynağında durur.',
      },
      {
        taps: 'Birer kez çevir: B1, D1, A4, D4 ve F4 aynalarını ve B4, C4, C5 yarı geçirgen aynalarını. Olduğu gibi bırakılan parça yok.',
        path: 'F1’den çıkan mavi D1 aynasında aşağı, D4 aynasında sola döner ve C4 yarı geçirgen aynasında ayrılır. Düz ışın B4 yarı geçirgen aynasında ayrılır: düz giden A4 aynası üzerinden A6’ya, yukarı sapan B1 aynası üzerinden A1’e ulaşır. C4’te aşağı sapan mavi C5 yarı geçirgen aynasında ayrılır: düz C6’ya, sağa sapıp D5’e (soldan) gider. F6’dan çıkan yeşil F4 aynasında sola, D4 aynasında aşağı döner ve D5’e yukarıdan ulaşır: camgöbeği. Tahtadan hiç ışık çıkmaz.',
      },
    ],
    conceptAnswersH: 'Arka yüzün cevapları',
    conceptAnswers: [
      '1. Kırmızı (D4’ten düz geçen ışın) ve yeşil (D4’te sapan ışın). D5 aynasında sağa döner ve E5 duvarında durur. Yalnızca D5’i başlangıca döndürürsen iki renk D5’te sola dönüp C5 yarı geçirgen aynasına girer, bu yüzden C6, A5 ve B1 yeşil kristalleri kırmızı ve yeşil (sarı) alır ve söner. E4 yine sarı alır ve yanık kalır.',
      '2. E1 duvarındaki mavi E2 yarı geçirgen aynasından düz geçmiştir; A4 duvarındaki mavi B4 yarı geçirgen aynasından düz geçmiştir. 3. tahtada kırmızı A2 kaynağında, mavi E1 kaynağında durur. Duvarlar olmazsa ışınlar E1’de yukarı, A4’te sola tahtadan çıkar. Üç kristal de yanmaya devam eder.',
      '3. Kırmızı sağdan (E3’te sapıp), mavi soldan (C3 aynasından) ulaşır. D2’ye mavi soldan, kırmızı aşağıdan ulaşır. Yalnızca E3’ü başlangıca döndürürsen D2 yalnızca mavi, F3, F4 ve C6 ise kırmızı ve mavi (magenta) alır: dördü de söner. Kırmızı E3’te sağa, F3’e döner ve sol kolu kaybolur; mavi E3’te aşağı döner ve kırmızının yolunu izleyerek F4 ile C6’ya gider.',
      '4. D1 söner: mavi B4’te yukarı yerine aşağı sapar ve B5 ile B6’dan geçip tahtadan çıkar (C5 ve A1 yanık kalır). Dokuz çevirme, yedi parçanın birer kez çevrilmesi artı bir parçaya iki çevirme daha demektir; örneğin B4’ü çevirip geri çevirmek ya da değişmesi gereken bir parçayı üç kez çevirmek. Her parçanın çevirme sayısının tek mi çift mi olacağı bellidir, bu yüzden toplam hep tektir: sekiz olamaz.',
    ],
  },
  'zh-Hant': {
    pageTitle: '色光混合挑戰：讓多餘的光避開水晶、同時配好顏色的學習單（可列印）',
    navLabel: '可列印學習單：色光混合挑戰',
    desc: '在第 4 章要轉動七到八次的 4 個棋盤上，同時點亮混合色水晶和單色水晶，並把多餘的光送到牆上或棋盤外，用鉛筆來解，免費可列印。使用 A Driven 的光線謎題遊戲 PRISM 的棋盤。適合黑白列印，附答案。',
    level: '國中',
    meta: '國中 · A4 2 頁 + 答案 1 頁 · 準備：鉛筆',
    intro: [
      '這是色光混合學習單的第三份。每個棋盤都要轉動七次或八次，混合色水晶旁邊還有好幾個單色水晶，所以清走多餘的光和送出需要的光一樣重要。包括一張 A4（正反 2 頁）和一頁給老師用的答案。正面 4 個棋盤中有 2 個有擋住光的牆。反面思考多餘的光該送到哪裡、牆的作用、一個零件改變整個棋盤的情況，以及轉動次數比最少次數多的原因。',
      '黑白列印也能做：每種顏色的光都帶有圖形（紅 △、綠 □、藍 ○）。水晶裡的圖形就是它需要的顏色：黃色是 △□，洋紅色是 △○，青色是 □○。',
      '色光疊加時，進入眼睛的光會增加（加法混色）；顏料或墨水疊加時，每種都會吸收一部分光，剩下的光變少（減法混色）。這份學習單只講色光疊加。遊戲只看紅、綠、藍是否各自到達，不計亮度，顏色只在水晶上合在一起。色光混合與 108 課綱自然科學領域國中「光與影像」中色光的內容相關；它所依據的光的反射，與國小「光的反射與折射」的內容相關。半透鏡和牆是延伸內容。',
      '以 CC BY-NC 4.0 發布。註明出處（PRISM，A Driven）即可在非商業用途下自由列印、影印、分享和改編。',
    ],
    pdf: '學習單 PDF（A4 2 頁）',
    answersPdf: '答案 PDF（A4 1 頁）',
    print: '列印本頁',
    answersLink: '查看答案與講解 →',
    worksheetLink: '← 回到學習單',
    guideLink: '各章原理詳解：教師指南',
    learnLink: '概念講解：色光的混合',
    kicker: 'PRISM 學習單 · 色光混合挑戰',
    title: '色光混合挑戰',
    subtitle: '要送的光去水晶，多餘的光去別處',
    fields: ['姓名', '班級', '日期'],
    rulesH: '玩法',
    rules: [
      '有顏色的光從光源（帶小箭頭的方形盒子）沿箭頭方向射出。光在碰到東西之前一直沿直線前進，交叉的光束互不影響。畫有斜線的方格是牆。照到牆、光源或水晶的光就停在那裡。',
      '鏡子把光轉 90 度；半透鏡（畫有兩條線的零件）把光分成顏色相同的兩束：一束直走，一束轉彎。鏡子和半透鏡每轉一次，就順時針轉 90 度。光源、水晶和牆不能動。',
      '在這個遊戲裡，顏色只在水晶上合在一起（紅＋綠＝黃，紅＋藍＝洋紅，綠＋藍＝青）。水晶（六邊形）只有照到和裡面所畫顏色完全相同的光才會亮。顏色不夠，或多照到別的顏色，都不會亮。用不上的光射出棋盤也沒關係。',
    ],
    legendH: '圖例',
    legend: { source: '光源', mirror: '鏡子', splitter: '半透鏡', crystal: '水晶', wall: '牆', r: '紅', g: '綠', b: '藍' },
    task: '圈出要轉動的零件，再用鉛筆畫出光路，畫到光停下的地方。在半透鏡兩束都要畫；兩種顏色走同一條路時，兩種顏色都要標出。',
    boards: [
      { name: '多餘的光送到牆上', goal: '用綠光（□）和紅光（△）點亮 E4 的黃色水晶（△□）和 3 個綠色水晶（□）。', taps: '7 個零件各轉 1 次即可。', hint: '原來的棋盤上，兩束光都在 D3 的鏡子轉彎，停在對方的光源。黃色需要的兩種顏色可以從同一片半透鏡一起射出，別讓它的另一束去綠色水晶。' },
      { name: '一束藍光，三個去處', goal: '用藍光（○）和紅光（△）點亮 C5 的洋紅色水晶（△○）和最上面一行的 2 個藍色水晶（○）。', taps: '7 個零件各轉 1 次即可，有 1 個不動。', hint: '紅光從原來的棋盤起就照到洋紅色水晶，路上沒有要轉的零件。要用一束藍光填滿 3 個水晶。' },
      { name: '從相反方向來的兩種顏色', goal: '用紅光（△）和藍光（○）點亮 D2 的洋紅色（△○）、F3 的藍色（○）和 2 個紅色（△）水晶。', taps: '8 個零件各轉 1 次即可。', hint: '原來的棋盤上只有 F4 亮著；F3 照到紅光，D2 只照到藍光。讓紅光和藍光從相反方向穿過 D3 的半透鏡。' },
      { name: '藍光去四處，綠光去一處', goal: '用藍光（○）和綠光（□）點亮 D5 的青色水晶（□○）和 3 個藍色水晶（○）。', taps: '8 個零件各轉 1 次即可。', hint: '原來的棋盤上，兩束光都很快射出棋盤。藍光要到達全部 4 個水晶，綠光只去青色水晶。有一面鏡子兩束光共用。' },
    ],
    answerLine: '轉動的格子',
    extraTag: '延伸',
    appNote: 'PRISM App 中的第 137、139、141、142 關，屬於第 4 章「混色」。',
    page2H: '色光混合，追蹤到底',
    page2Note: '原來的棋盤是什麼都還沒轉的棋盤，解開的棋盤是按正面答案全部轉好的棋盤。',
    concepts: [
      {
        h: '多餘的光送到哪裡',
        body: '半透鏡會造出要用的一束，也會造出不用的一束。如果那一束帶著別的顏色，一照到單色水晶就會讓它熄滅。所以在難的棋盤上，有些鏡子不是用來給水晶送光，而是把多餘的光引到沒有水晶的方向。',
        q: '解開的第 1 題中，從 D4 的半透鏡向下射出的光含有什麼顏色？它經過哪個零件，停在哪裡？',
        q2: '解開的第 1 題中，如果只把 D5 的鏡子轉回原來的形狀，這束光會去哪裡？4 個水晶各照到什麼顏色？哪些會亮？',
        lines: 6,
      },
      {
        h: '牆是光的終點',
        body: '照到牆的光既不反射也不穿過，就在那裡消失。照不到水晶的光，不管停在牆上、射出棋盤，還是照到光源停下，水晶的顏色都一樣。重要的不是光在哪裡結束，而是結束前有沒有照到水晶。',
        q: '解開的第 2 題中，照到牆而停下的兩束藍光各是從哪片半透鏡分出來的？在解開的第 3 題中，也找出照到光源而停下的光。',
        q2: '把第 2 題的兩面牆拿掉，再按正面答案轉動，原來照到牆的光會去哪裡？3 個水晶會亮嗎？',
        lines: 6,
      },
      {
        h: '一個零件決定整個棋盤',
        body: '在光分了又分的棋盤上，前面的一個零件決定後面所有光束的去向。只要一個零件轉錯，一種顏色就會走錯路，路盡頭的水晶可能一起熄滅。',
        q: '解開的第 3 題中，紅光和藍光各從哪邊照到 D3 的半透鏡？又各從哪邊照到 D2 的洋紅色水晶？',
        q2: '解開的第 3 題中，如果只把 E3 的半透鏡轉回原來的形狀，4 個水晶各照到什麼顏色？為什麼？',
        lines: 6,
      },
      {
        h: '轉動次數變多的原因',
        extra: true,
        body: '鏡子和半透鏡只有「/」和「\\」兩種形狀，轉兩次就回到原來的形狀。所以要改變的零件轉奇數次，保持不變的零件轉偶數次。多轉一次的零件必須再轉一次才能復原，所以像這些棋盤一樣正確形狀只有一種時，總次數總是比最少次數多 2 次、4 次這樣的偶數次。',
        q: '解開的第 2 題中，如果把 B4 的半透鏡轉 1 次，哪個水晶會熄滅？原來去那裡的藍光去了哪裡？',
        q2: '有個學生轉了 9 次解開第 2 題。多轉的 2 次可能是什麼情況？有沒有轉 8 次就解開的方法？',
        lines: 6,
      },
    ],
    qrH: '不用 App 也能玩',
    qrBody: '用手機相機掃一下，就能在瀏覽器裡玩「每日光線謎題」。每天更新三個棋盤，其中也有要混合顏色的棋盤。',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '色光混合與 108 課綱自然科學領域國中「光與影像」中色光的內容相關；它所依據的光的反射，與國小「光的反射與折射」的內容相關。半透鏡和牆是延伸內容。',
    license: 'CC BY-NC 4.0：註明出處（PRISM，A Driven）即可在非商業用途下自由分享和改編。',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: '答案與講解',
    answersKicker: '教師用',
    beamLegendH: '答案圖中的光',
    beamLegend: { r: '紅', g: '綠', b: '藍', tap: '轉動次數' },
    answers: [
      { taps: '把 C3、D3、D5 的鏡子和 B5、C4、C5、D4 的半透鏡各轉 1 次。沒有不動的零件。', path: '從 D1 出發的綠光在 D3 的鏡子向左轉，在 C3 的鏡子向下轉，在 C4 的半透鏡分開。直走的綠光直穿 C5 照到 C6；在 C5 向左轉的一束在 B5 分開，直走照到 A5，向上轉照到 B1。在 C4 向右轉的綠光直穿 D4 照到 E4。從 F3 出發的紅光在 D3 向下轉，從上面照到 D4，向右轉的一束照到 E4，合成黃色。從 D4 向下的紅光和綠光在 D5 的鏡子向右轉，停在 E5 的牆上。' },
      { taps: '把 B1、A2、D3、E3 的鏡子和 C4、D4、E2 的半透鏡各轉 1 次。B4 的半透鏡不動。', path: '從 F5 出發的紅光，從原來的棋盤起就從右邊照到 C5 的洋紅色水晶。從 D6 出發的藍光在 D4 的半透鏡分開。直走的藍光在 D3 向右轉，在 E3 向上轉，在 E2 分開：直走停在 E1 的牆上，向左轉經過 A2 的鏡子照到 A1。在 D4 向左轉的藍光在 C4 分開：向下轉從上面照到 C5，成為洋紅色；直走在 B4 分開，直走停在 A4 的牆上，向上轉經過 B1 的鏡子照到 D1。' },
      { taps: '把 C2、D3、E3、E4 的半透鏡和 C3、C4、E5、F5 的鏡子各轉 1 次。沒有不動的零件。', path: '從 E1 出發的紅光在 E3 的半透鏡分開。直走的一束在 E4 再分開，經過 E5、F5 的鏡子照到 F4，經過 C4 的鏡子照到 C6。在 E3 向左轉的一束在 D3 向上轉，從下面照到 D2（直穿 D3 的紅光在棋盤外和 A2 的光源結束）。從 A2 出發的藍光直穿 C2，從左邊照到 D2，成為洋紅色；向下轉的一束在 C3 的鏡子向右轉，直穿 D3、E3 照到 F3。多餘的藍光從 D3 向下射出棋盤，從 E3 向上到 E1 的光源為止。' },
      { taps: '把 B1、D1、A4、D4、F4 的鏡子和 B4、C4、C5 的半透鏡各轉 1 次。沒有不動的零件。', path: '從 F1 出發的藍光在 D1 的鏡子向下轉，在 D4 的鏡子向左轉，在 C4 的半透鏡分開。直走的藍光在 B4 分開：直走經過 A4 的鏡子照到 A6，向上轉經過 B1 的鏡子照到 A1。在 C4 向下轉的藍光在 C5 分開：直走照到 C6，向右轉從左邊照到 D5。從 F6 出發的綠光在 F4 的鏡子向左轉，在 D4 的鏡子向下轉，從上面照到 D5，成為青色。沒有射出棋盤的光。' },
    ],
    conceptAnswersH: '反面答案',
    conceptAnswers: [
      '1. 同時含有紅光（直走穿過 D4 的光）和綠光（在 D4 轉彎的光）。它在 D5 的鏡子向右轉，停在 E5 的牆上。只把 D5 轉回去，兩種顏色在 D5 向左轉進入 C5 的半透鏡，C6、A5、B1 的綠色水晶都照到紅光和綠光（黃色）而熄滅。E4 照到黃色，繼續亮著。',
      '2. E1 牆上的藍光是直走穿過 E2 半透鏡的一束，A4 牆上的藍光是直走穿過 B4 半透鏡的一束。第 3 題中，紅光停在 A2 的光源，藍光停在 E1 的光源。拿掉牆後，光在 E1 向上、在 A4 向左射出棋盤。3 個水晶仍然亮著。',
      '3. 紅光從右邊（在 E3 轉彎而來），藍光從左邊（來自 C3 的鏡子）。照到 D2 時，藍光從左邊，紅光從下面。只把 E3 轉回去，D2 只照到藍光，F3、F4、C6 照到紅光和藍光（洋紅色），4 個都熄滅。紅光在 E3 向右轉到 F3，向左的一束就沒有了；藍光在 E3 向下轉，沿著紅光的路到達 F4 和 C6。',
      '4. D1 會熄滅。藍光在 B4 不向上而向下轉，經過 B5、B6 射出棋盤（C5 和 A1 繼續亮著）。轉 9 次，是 7 個零件各轉 1 次之後，某個零件又多轉了 2 次，例如把 B4 轉 1 次又轉回來，或把要改變的零件轉了 3 次。每個零件要轉奇數次還是偶數次是定好的，總數一定是奇數，所以轉 8 次解不開。',
    ],
  },
  th: {
    pageTitle: 'การผสมแสงขั้นท้าทาย: ใบงานพิมพ์ให้สีตรงกันโดยกันแสงที่เหลือออกจากคริสตัล',
    navLabel: 'ใบงานพิมพ์: การผสมแสงขั้นท้าทาย',
    desc: 'ใบงานพิมพ์ฟรีที่มีกระดาน 4 แบบของบทที่ 4 ใน PRISM เกมปริศนาแสงจาก A Driven ซึ่งต้องหมุนเจ็ดถึงแปดครั้ง ให้คริสตัลสีผสมและคริสตัลสีเดียวสว่างพร้อมกัน และส่งแสงที่เหลือไปที่กำแพงหรือออกนอกกระดาน เหมาะกับการพิมพ์ขาวดำ มีเฉลย',
    level: 'มัธยมศึกษา',
    meta: 'มัธยมศึกษา · A4 2 หน้า + เฉลย 1 หน้า · เตรียม: ดินสอ',
    intro: [
      'ใบงานการผสมแสงฉบับที่สาม กระดานแต่ละแบบต้องหมุนเจ็ดหรือแปดครั้ง และมีคริสตัลสีเดียวหลายก้อนอยู่ข้างคริสตัลสีผสม การเก็บแสงที่เหลือจึงสำคัญพอ ๆ กับการส่งแสงที่ต้องการ ประกอบด้วยกระดาษ A4 หนึ่งแผ่น (หน้า-หลัง 2 หน้า) และเฉลยสำหรับครู 1 หน้า กระดาน 2 ใน 4 แบบด้านหน้ามีกำแพงที่หยุดแสง ด้านหลังชวนคิดว่าจะส่งลำแสงที่เหลือไปที่ใด กำแพงทำหน้าที่อะไร ชิ้นส่วนเดียวเปลี่ยนทั้งกระดานได้อย่างไร และทำไมจำนวนครั้งที่หมุนจึงเกินจำนวนน้อยที่สุด',
      'พิมพ์ขาวดำก็ทำได้ เพราะสีของแสงมีรูปร่างกำกับด้วย (แดง △ เขียว □ น้ำเงิน ○) รูปร่างในคริสตัลคือสีที่คริสตัลนั้นต้องได้รับ สีเหลืองเป็น △□ สีแมเจนตาเป็น △○ และสีฟ้าไซแอนเป็น □○',
      'เมื่อซ้อนแสงสี แสงที่เข้าตาจะเพิ่มขึ้น (การผสมแบบบวก) ส่วนเมื่อซ้อนสีวาดหรือหมึก แต่ละสีดูดกลืนแสงบางส่วน แสงที่เหลือจึงน้อยลง (การผสมแบบลบ) ใบงานนี้ว่าด้วยแบบแรกเท่านั้น เกมดูเพียงว่าแสงสีแดง เขียว น้ำเงิน แต่ละสีมาถึงหรือไม่ ไม่นับความสว่าง และรวมสีที่คริสตัลเท่านั้น การผสมแสงสีเกี่ยวข้องกับเรื่องแสงในหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ส่วนการสะท้อนของแสงซึ่งเป็นพื้นฐานก็เกี่ยวข้องกับเรื่องแสงเช่นกัน กระจกกึ่งสะท้อนและกำแพงเป็นเนื้อหาส่วนขยาย',
      'เผยแพร่ภายใต้สัญญาอนุญาต CC BY-NC 4.0 พิมพ์ ถ่ายสำเนา แบ่งปัน และดัดแปลงได้อย่างอิสระเพื่อการไม่แสวงหากำไร โดยระบุที่มา (PRISM, A Driven)',
    ],
    pdf: 'ใบงาน PDF (A4 2 หน้า)',
    answersPdf: 'เฉลย PDF (A4 1 หน้า)',
    print: 'พิมพ์หน้านี้',
    answersLink: 'ดูเฉลยและคำอธิบาย →',
    worksheetLink: '← กลับไปที่ใบงาน',
    guideLink: 'หลักการของแต่ละบทโดยละเอียด: คู่มือครู',
    learnLink: 'อธิบายแนวคิด: การผสมแสงสี',
    kicker: 'ใบงาน PRISM · การผสมแสงขั้นท้าทาย',
    title: 'การผสมแสงขั้นท้าทาย',
    subtitle: 'แสงที่ต้องการไปที่คริสตัล แสงที่เหลือไปที่อื่น',
    fields: ['ชื่อ', 'ชั้น', 'วันที่'],
    rulesH: 'วิธีเล่น',
    rules: [
      'แสงสีออกจากแหล่งกำเนิดแสงแต่ละแห่ง (กล่องที่มีลูกศรเล็ก) ตามทิศของลูกศร และเคลื่อนที่เป็นเส้นตรงจนกว่าจะชนกับบางสิ่ง ลำแสงที่ตัดกันไม่รบกวนกัน ช่องสี่เหลี่ยมที่ขีดเส้นเฉียงคือกำแพง แสงที่ไปถึงกำแพง แหล่งกำเนิดแสง หรือคริสตัลจะหยุดอยู่ตรงนั้น',
      'กระจกทำให้แสงหักเลี้ยว 90 องศา กระจกกึ่งสะท้อน (ชิ้นส่วนที่วาดด้วยเส้นสองเส้น) แยกแสงเป็นลำแสงสีเดียวกันสองเส้น เส้นหนึ่งไปตรง อีกเส้นหักเลี้ยว การแตะแต่ละครั้งจะหมุนกระจกหรือกระจกกึ่งสะท้อน 90 องศาตามเข็มนาฬิกา แหล่งกำเนิดแสง คริสตัล และกำแพงขยับไม่ได้',
      'ในเกมนี้ สีจะรวมกันที่คริสตัลเท่านั้น (แดง + เขียว = เหลือง แดง + น้ำเงิน = แมเจนตา เขียว + น้ำเงิน = ฟ้าไซแอน) คริสตัล (หกเหลี่ยม) จะสว่างก็ต่อเมื่อได้รับแสงสีที่วาดอยู่ข้างในครบพอดี ขาดสีใดสีหนึ่ง หรือมีสีอื่นเกินมา ก็จะไม่สว่าง แสงที่ไม่ได้ใช้ออกจากกระดานไปได้',
    ],
    legendH: 'สัญลักษณ์',
    legend: { source: 'แหล่งกำเนิดแสง', mirror: 'กระจก', splitter: 'กระจกกึ่งสะท้อน', crystal: 'คริสตัล', wall: 'กำแพง', r: 'แดง', g: 'เขียว', b: 'น้ำเงิน' },
    task: 'วงกลมชิ้นส่วนที่ต้องหมุน แล้วใช้ดินสอวาดแสงจนถึงจุดที่แสงหยุด ที่กระจกกึ่งสะท้อนให้วาดลำแสงทั้งสองเส้น ถ้าสองสีไปทางเดียวกันให้เขียนกำกับทั้งสองสี',
    boards: [
      { name: 'แสงที่เหลือไปที่กำแพง', goal: 'ใช้แสงสีเขียว (□) และแสงสีแดง (△) ทำให้คริสตัลสีเหลือง (△□) ที่ E4 และคริสตัลสีเขียว (□) ทั้งสามก้อนสว่าง', taps: 'ชิ้นส่วน 7 ชิ้น ชิ้นละ 1 ครั้ง', hint: 'ในกระดานเริ่มต้น ลำแสงทั้งสองหักที่กระจกใน D3 แล้วหยุดที่แหล่งกำเนิดแสงของอีกฝ่าย สองสีของคริสตัลสีเหลืองออกจากกระจกกึ่งสะท้อนบานเดียวพร้อมกันได้ อย่าให้ลำแสงอีกเส้นของบานนั้นไปทางคริสตัลสีเขียว' },
      { name: 'แสงสีน้ำเงินเส้นเดียว สามทาง', goal: 'ใช้แสงสีน้ำเงิน (○) และแสงสีแดง (△) ทำให้คริสตัลสีแมเจนตา (△○) ที่ C5 และคริสตัลสีน้ำเงิน (○) สองก้อนในแถวบนสุดสว่าง', taps: 'ชิ้นส่วน 7 ชิ้น ชิ้นละ 1 ครั้ง อีก 1 ชิ้นไม่ต้องขยับ', hint: 'แสงสีแดงถึงคริสตัลสีแมเจนตาตั้งแต่ต้น โดยไม่มีชิ้นส่วนให้หมุนบนทาง แสงสีน้ำเงินเส้นเดียวต้องเติมคริสตัลให้ครบทั้งสามก้อน' },
      { name: 'สองสีจากฝั่งตรงข้าม', goal: 'ใช้แสงสีแดง (△) และแสงสีน้ำเงิน (○) ทำให้คริสตัลสีแมเจนตา (△○) ที่ D2 คริสตัลสีน้ำเงิน (○) ที่ F3 และคริสตัลสีแดง (△) ทั้งสองก้อนสว่าง', taps: 'ชิ้นส่วน 8 ชิ้น ชิ้นละ 1 ครั้ง', hint: 'ในกระดานเริ่มต้น มีเพียง F4 ที่สว่าง F3 ได้รับแสงสีแดง และ D2 ได้รับเพียงแสงสีน้ำเงิน ลองให้แสงสีแดงและสีน้ำเงินผ่านกระจกกึ่งสะท้อนใน D3 ในทิศตรงข้ามกัน' },
      { name: 'น้ำเงินไปสี่ที่ เขียวไปที่เดียว', goal: 'ใช้แสงสีน้ำเงิน (○) และแสงสีเขียว (□) ทำให้คริสตัลสีฟ้าไซแอน (□○) ที่ D5 และคริสตัลสีน้ำเงิน (○) ทั้งสามก้อนสว่าง', taps: 'ชิ้นส่วน 8 ชิ้น ชิ้นละ 1 ครั้ง', hint: 'ในกระดานเริ่มต้น ลำแสงทั้งสองออกจากกระดานไปเร็ว ๆ แสงสีน้ำเงินต้องไปถึงคริสตัลทั้งสี่ก้อน ส่วนแสงสีเขียวไปที่คริสตัลสีฟ้าไซแอนเท่านั้น มีกระจกหนึ่งบานที่ลำแสงทั้งสองใช้ร่วมกัน' },
    ],
    answerLine: 'ช่องที่หมุน',
    extraTag: 'ส่วนขยาย',
    appNote: 'ด่านที่ 137, 139, 141, 142 ในแอป PRISM จากบทที่ 4 "ผสมสี"',
    page2H: 'การผสมแสง ตามไปจนสุดทาง',
    page2Note: 'กระดานเริ่มต้นคือกระดานก่อนหมุนอะไร ส่วนกระดานที่แก้เสร็จคือกระดานที่หมุนทุกชิ้นตามคำตอบด้านหน้าแล้ว',
    concepts: [
      {
        h: 'ลำแสงที่เหลือจะไปที่ใด',
        body: 'กระจกกึ่งสะท้อนสร้างทั้งลำแสงที่ต้องการและลำแสงที่ไม่ได้ใช้ ถ้าลำแสงนั้นมีสีอื่นอยู่ด้วย เมื่อไปถึงคริสตัลสีเดียวก็จะทำให้คริสตัลนั้นดับทันที ในกระดานยาก ๆ กระจกบางบานจึงมีไว้หันแสงที่เหลือออกไปทางที่ไม่มีคริสตัล แทนที่จะส่งแสงไปยังคริสตัล',
        q: 'ในกระดานที่ 1 ที่แก้เสร็จแล้ว แสงที่ออกจากกระจกกึ่งสะท้อนใน D4 ลงล่างมีสีอะไรบ้าง ผ่านชิ้นส่วนใด และหยุดที่ใด',
        q2: 'ในกระดานที่ 1 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกที่ D5 กลับเป็นรูปเริ่มต้นเพียงบานเดียว แสงนั้นจะไปที่ใด คริสตัลทั้งสี่ก้อนได้รับสีอะไร และก้อนใดสว่าง',
        lines: 6,
      },
      {
        h: 'กำแพงคือที่ที่แสงสิ้นสุด',
        body: 'แสงที่ชนกำแพงไม่สะท้อนและไม่ผ่านไป แต่หายไปตรงนั้น สำหรับแสงที่ไม่ถึงคริสตัล ไม่ว่าจะหยุดที่กำแพง ออกนอกกระดาน หรือชนแหล่งกำเนิดแสงแล้วหยุด สีของคริสตัลก็เหมือนกัน สิ่งสำคัญไม่ใช่ว่าแสงสิ้นสุดที่ใด แต่คือแสงถึงคริสตัลก่อนสิ้นสุดหรือไม่',
        q: 'ในกระดานที่ 2 ที่แก้เสร็จแล้ว แสงสีน้ำเงินสองเส้นที่หยุดที่กำแพงแยกออกมาจากกระจกกึ่งสะท้อนบานใด ในกระดานที่ 3 ที่แก้เสร็จแล้ว ให้หาแสงที่หยุดที่แหล่งกำเนิดแสงด้วย',
        q2: 'ถ้าลบกำแพงทั้งสองในกระดานที่ 2 แล้วหมุนตามคำตอบด้านหน้า แสงที่เคยชนกำแพงจะไปที่ใด คริสตัลทั้งสามก้อนสว่างหรือไม่',
        lines: 6,
      },
      {
        h: 'ชิ้นส่วนเดียวกับทั้งกระดาน',
        body: 'ในกระดานที่แสงแยกหลายครั้ง ชิ้นส่วนเดียวที่อยู่ข้างหน้ากำหนดทุกลำแสงที่ตามมา หมุนผิดเพียงชิ้นเดียว สีหนึ่งก็อาจเข้าผิดทาง และคริสตัลที่ปลายทางอาจดับพร้อมกันหมด',
        q: 'ในกระดานที่ 3 ที่แก้เสร็จแล้ว แสงสีแดงและสีน้ำเงินมาถึงกระจกกึ่งสะท้อนใน D3 จากด้านใด และมาถึงคริสตัลสีแมเจนตาที่ D2 จากด้านใด',
        q2: 'ในกระดานที่ 3 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกกึ่งสะท้อนที่ E3 กลับเป็นรูปเริ่มต้นเพียงบานเดียว คริสตัลทั้งสี่ก้อนได้รับสีอะไร เพราะเหตุใด',
        lines: 6,
      },
      {
        h: 'ทำไมจำนวนครั้งที่หมุนจึงเพิ่มขึ้น',
        extra: true,
        body: 'กระจกและกระจกกึ่งสะท้อนมีเพียงสองรูป คือ / และ \\ หมุนสองครั้งก็กลับเป็นรูปเดิม ชิ้นส่วนที่ต้องเปลี่ยนจึงหมุนเป็นจำนวนคี่ ชิ้นที่ต้องคงไว้หมุนเป็นจำนวนคู่ ชิ้นที่หมุนเกินไปหนึ่งครั้งต้องหมุนอีกครั้งเพื่อแก้กลับ ในกระดานที่มีรูปคำตอบแบบเดียวอย่างกระดานเหล่านี้ จำนวนครั้งจึงเกินจำนวนน้อยที่สุดเป็น 2, 4 ครั้ง ไปเรื่อย ๆ',
        q: 'ในกระดานที่ 2 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกกึ่งสะท้อนที่ B4 หนึ่งครั้ง คริสตัลใดจะดับ แสงสีน้ำเงินที่เคยไปที่นั่นไปที่ใด',
        q2: 'นักเรียนคนหนึ่งแก้กระดานที่ 2 ด้วยการหมุนเก้าครั้ง สองครั้งที่เกินมาอาจเป็นอย่างไร แก้ด้วยการหมุนแปดครั้งได้หรือไม่',
        lines: 6,
      },
    ],
    qrH: 'เล่นได้แม้ไม่มีแอป',
    qrBody: 'สแกนด้วยกล้องโทรศัพท์เพื่อเล่น "ปริศนาแสงประจำวัน" ในเบราว์เซอร์ มีกระดานใหม่สามกระดานทุกวัน และบางกระดานต้องผสมสี',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'การผสมแสงสีเกี่ยวข้องกับเรื่องแสงในหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ส่วนการสะท้อนของแสงซึ่งเป็นพื้นฐานก็เกี่ยวข้องกับเรื่องแสงเช่นกัน กระจกกึ่งสะท้อนและกำแพงเป็นเนื้อหาส่วนขยาย',
    license: 'CC BY-NC 4.0: แบ่งปันและดัดแปลงได้เพื่อการไม่แสวงหากำไร โดยระบุที่มา (PRISM, A Driven)',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'เฉลยและคำอธิบาย',
    answersKicker: 'สำหรับครู',
    beamLegendH: 'แสงในภาพเฉลย',
    beamLegend: { r: 'แดง', g: 'เขียว', b: 'น้ำเงิน', tap: 'จำนวนครั้งที่แตะ' },
    answers: [
      { taps: 'หมุนกระจกที่ C3, D3 และ D5 และกระจกกึ่งสะท้อนที่ B5, C4, C5 และ D4 อย่างละ 1 ครั้ง ไม่มีชิ้นส่วนที่ไม่ต้องขยับ', path: 'แสงสีเขียวจาก D1 หักไปทางซ้ายที่กระจกใน D3 หักลงที่ C3 แล้วแยกเป็นสองเส้นที่กระจกกึ่งสะท้อนใน C4 เส้นที่ไปตรงผ่านกระจกกึ่งสะท้อนใน C5 ไปตรงถึงคริสตัลที่ C6 ส่วนเส้นที่หักไปทางซ้ายที่ C5 แยกที่ B5 ไปตรงถึง A5 และหักขึ้นถึง B1 แสงสีเขียวที่หักไปทางขวาที่ C4 ผ่าน D4 ไปตรงถึง E4 แสงสีแดงจาก F3 หักลงที่ D3 เข้า D4 จากข้างบน และเส้นที่หักไปถึง E4 เกิดเป็นสีเหลือง แสงสีแดงและสีเขียวที่ลงจาก D4 หักไปทางขวาที่กระจกใน D5 แล้วหยุดที่กำแพงใน E5' },
      { taps: 'หมุนกระจกที่ B1, A2, D3 และ E3 และกระจกกึ่งสะท้อนที่ C4, D4 และ E2 อย่างละ 1 ครั้ง ส่วนกระจกกึ่งสะท้อนที่ B4 ไม่ต้องขยับ', path: 'แสงสีแดงจาก F5 ไปถึงคริสตัลสีแมเจนตาที่ C5 จากทางขวาตั้งแต่กระดานเริ่มต้น แสงสีน้ำเงินจาก D6 แยกที่ D4 เส้นที่ไปตรงหักไปทางขวาที่ D3 หักขึ้นที่ E3 แล้วแยกที่ E2 เส้นที่ไปตรงหยุดที่กำแพงใน E1 เส้นที่หักไปทางซ้ายผ่านกระจกใน A2 ไปถึง A1 แสงสีน้ำเงินที่หักไปทางซ้ายที่ D4 แยกที่ C4 เส้นที่หักลงไปถึง C5 จากข้างบน เกิดเป็นสีแมเจนตา เส้นที่ไปตรงแยกที่ B4 โดยเส้นที่ไปตรงหยุดที่กำแพงใน A4 และเส้นที่หักขึ้นผ่านกระจกใน B1 ไปถึง D1' },
      { taps: 'หมุนกระจกกึ่งสะท้อนที่ C2, D3, E3 และ E4 และกระจกที่ C3, C4, E5 และ F5 อย่างละ 1 ครั้ง ไม่มีชิ้นส่วนที่ไม่ต้องขยับ', path: 'แสงสีแดงจาก E1 แยกที่ E3 เส้นที่ไปตรงแยกอีกครั้งที่ E4 แล้วไปถึง F4 จากข้างล่าง (ผ่านกระจกใน E5 และ F5) และถึง C6 (ผ่านกระจกใน C4) เส้นที่หักไปทางซ้ายที่ E3 หักขึ้นที่ D3 ไปถึง D2 (เส้นที่ไปตรงผ่าน D3 สิ้นสุดนอกกระดานและที่แหล่งกำเนิดแสงใน A2) แสงสีน้ำเงินจาก A2 ผ่าน C2 ไปตรงถึง D2 จากทางซ้าย เกิดเป็นสีแมเจนตา เส้นที่หักลงหักไปทางขวาที่กระจกใน C3 แล้วผ่าน D3 และ E3 ไปตรงถึง F3 แสงสีน้ำเงินที่เหลือออกจากกระดานด้านล่างที่ D3 และขึ้นไปหยุดที่แหล่งกำเนิดแสงใน E1' },
      { taps: 'หมุนกระจกที่ B1, D1, A4, D4 และ F4 และกระจกกึ่งสะท้อนที่ B4, C4 และ C5 อย่างละ 1 ครั้ง ไม่มีชิ้นส่วนที่ไม่ต้องขยับ', path: 'แสงสีน้ำเงินจาก F1 หักลงที่กระจกใน D1 หักไปทางซ้ายที่ D4 แล้วแยกที่ C4 เส้นที่ไปตรงแยกที่ B4 เส้นหนึ่งไปตรงผ่านกระจกใน A4 ถึง A6 อีกเส้นหักขึ้นผ่านกระจกใน B1 ถึง A1 แสงสีน้ำเงินที่หักลงที่ C4 แยกที่ C5 ไปตรงถึง C6 และหักไปทางขวาถึง D5 (จากทางซ้าย) แสงสีเขียวจาก F6 หักไปทางซ้ายที่กระจกใน F4 หักลงที่ D4 แล้วไปถึง D5 จากข้างบน เกิดเป็นสีฟ้าไซแอน ไม่มีแสงออกจากกระดานเลย' },
    ],
    conceptAnswersH: 'เฉลยด้านหลัง',
    conceptAnswers: [
      '1. มีแสงสีแดง (เส้นที่ไปตรงผ่าน D4) และแสงสีเขียว (เส้นที่หักที่ D4) แสงนี้หักไปทางขวาที่กระจกใน D5 แล้วหยุดที่กำแพงใน E5 ถ้าหมุน D5 กลับเพียงบานเดียว ทั้งสองสีจะหักไปทางซ้ายที่ D5 เข้ากระจกกึ่งสะท้อนใน C5 คริสตัลสีเขียวที่ C6, A5 และ B1 จึงได้รับแสงสีแดงและสีเขียว (สีเหลือง) และดับ ส่วน E4 ยังได้รับสีเหลืองและสว่างอยู่',
      '2. แสงสีน้ำเงินที่กำแพงใน E1 คือเส้นที่ไปตรงผ่านกระจกกึ่งสะท้อนใน E2 และแสงสีน้ำเงินที่กำแพงใน A4 คือเส้นที่ไปตรงผ่านกระจกกึ่งสะท้อนใน B4 ในกระดานที่ 3 แสงสีแดงหยุดที่แหล่งกำเนิดแสงใน A2 และแสงสีน้ำเงินหยุดที่แหล่งกำเนิดแสงใน E1 ถ้าไม่มีกำแพง แสงจะออกจากกระดานขึ้นไปที่ E1 และไปทางซ้ายที่ A4 คริสตัลทั้งสามก้อนยังสว่าง',
      '3. แสงสีแดงมาจากทางขวา (หักมาจาก E3) แสงสีน้ำเงินมาจากทางซ้าย (มาจากกระจกใน C3) ที่ D2 แสงสีน้ำเงินมาจากทางซ้าย และแสงสีแดงมาจากข้างล่าง ถ้าหมุน E3 กลับเพียงบานเดียว D2 ได้รับเพียงแสงสีน้ำเงิน ส่วน F3, F4 และ C6 ได้รับแสงสีแดงและสีน้ำเงิน (สีแมเจนตา) ทั้งสี่ก้อนจึงดับ แสงสีแดงหักไปทางขวาที่ E3 ไปยัง F3 เส้นที่ไปทางซ้ายจึงหายไป และแสงสีน้ำเงินหักลงที่ E3 ตามทางของแสงสีแดงไปถึง F4 และ C6',
      '4. D1 ดับ แสงสีน้ำเงินหักลงที่ B4 แทนที่จะหักขึ้น แล้วผ่าน B5, B6 ออกจากกระดาน (C5 และ A1 ยังสว่าง) การหมุนเก้าครั้งคือหมุนเจ็ดชิ้นชิ้นละครั้ง แล้วหมุนชิ้นใดชิ้นหนึ่งเพิ่มอีกสองครั้ง เช่น หมุน B4 แล้วหมุนกลับ หรือหมุนชิ้นที่ต้องเปลี่ยนสามครั้ง แต่ละชิ้นถูกกำหนดแล้วว่าต้องหมุนเป็นจำนวนคี่หรือคู่ ผลรวมจึงเป็นจำนวนคี่เสมอ แก้ด้วยการหมุนแปดครั้งไม่ได้',
    ],
  },
  ru: {
    pageTitle: 'Смешение света: испытание. Печатный лист о том, как подобрать цвета и увести лишний свет от кристаллов',
    navLabel: 'Печатный лист: Смешение света, испытание',
    desc: 'Бесплатный печатный лист: четыре поля главы 4 PRISM, игры-головоломки со светом от A Driven, на каждом нужно семь или восемь поворотов. Зажгите вместе кристаллы смешанного и одного цвета и уведите лишний свет в стену или за пределы поля. Подходит для чёрно-белой печати, с ответами.',
    level: '12–14 лет',
    meta: '12–14 лет · 2 страницы A4 + 1 страница с ответами · Понадобится: карандаш',
    intro: [
      'Третий лист о смешении света. На каждом поле нужно семь или восемь поворотов, а рядом со смешанными кристаллами стоят одноцветные, поэтому убрать лишний свет так же важно, как направить нужный. Здесь один лист A4 (две стороны) для учеников и страница с ответами для учителя. На двух полях из четырёх есть стены, которые останавливают свет. На обратной стороне ученики решают, куда направить лишние ветви, смотрят, что делает стена, видят, как один элемент меняет всё поле, и выясняют, почему число поворотов может превысить минимум.',
      'Каждый цвет света обозначен фигурой, чтобы лист подходил для чёрно-белой печати (красный △, зелёный □, синий ○). Фигуры в кристалле – цвета, которые он должен получить: жёлтый – △□, пурпурный – △○, голубой – □○.',
      'Наложение цветных лучей добавляет свет, попадающий в глаз (аддитивное смешение), а наложенные краски или чернила поглощают часть света, и его остаётся меньше (субтрактивное смешение). Этот лист касается только первого. Игра проверяет лишь, дошли ли красный, зелёный и синий, не учитывает яркость и складывает цвета только на кристалле. Смешение цветного света относится к разделам о свете в ФГОС (физика, 8 класс – «Световые явления»), а отражение в зеркале, на котором оно основано, – к разделам о свете в окружающем мире в начальной школе. Полупрозрачное зеркало и стены – тема для углубления.',
      'Лицензия CC BY-NC 4.0: можно свободно печатать, копировать, распространять и адаптировать в некоммерческих целях с указанием источника (PRISM, A Driven).',
    ],
    pdf: 'Лист в PDF (2 страницы A4)',
    answersPdf: 'Ответы в PDF (1 страница A4)',
    print: 'Распечатать эту страницу',
    answersLink: 'Ответы и пояснения →',
    worksheetLink: '← Назад к листу',
    guideLink: 'Подробнее о принципе каждой главы: руководство для учителя',
    learnLink: 'Объяснение понятия: смешение цветного света',
    kicker: 'Лист PRISM · Смешение света: испытание',
    title: 'Смешение света: испытание',
    subtitle: 'Нужный свет к кристаллам, остальной в сторону',
    fields: ['Имя', 'Класс', 'Дата'],
    rulesH: 'Как играть',
    rules: [
      'Свет идёт из источника (коробка со стрелкой) прямо по стрелке до первого препятствия. Скрещённые лучи не мешают друг другу. Квадрат со штриховкой – стена. Свет останавливается на стене, источнике или кристалле.',
      'Зеркало поворачивает свет на 90°. Полупрозрачное зеркало (две линии) даёт два луча одного цвета: прямой и повёрнутый. Нажатие поворачивает элемент на 90° по часовой стрелке. Источники, кристаллы и стены неподвижны.',
      'Цвета складываются только на кристалле (красный + зелёный = жёлтый, красный + синий = пурпурный, зелёный + синий = голубой). Кристалл (шестиугольник) горит, лишь получив ровно свои цвета. Лишний свет может уйти с поля.',
    ],
    legendH: 'Обозначения',
    legend: { source: 'Источник света', mirror: 'Зеркало', splitter: 'Полупрозрачное зеркало', crystal: 'Кристалл', wall: 'Стена', r: 'красный', g: 'зелёный', b: 'синий' },
    task: 'Обведите элементы для поворота и проведите свет карандашом до остановки, у полупрозрачных зеркал оба луча. Общий путь подпишите двумя цветами.',
    boards: [
      {
        name: 'Лишний свет в стену',
        goal: 'Зелёным (□) и красным (△) зажгите жёлтый кристалл (△□) в E4 и три зелёных (□).',
        taps: 'Семь элементов по разу.',
        hint: 'Вначале оба луча поворачивают в зеркале D3 и упираются в чужие источники. Цвета для жёлтого выходят из одного полупрозрачного зеркала; другой его луч уведите от зелёных.',
      },
      {
        name: 'Один синий луч, три ветви',
        goal: 'Синим (○) и красным (△) зажгите пурпурный кристалл (△○) в C5 и два синих (○) в верхнем ряду.',
        taps: 'Семь элементов по разу; один не трогайте.',
        hint: 'Красный с начала доходит до пурпурного, элементов на его пути нет. Один синий луч должен заполнить три кристалла.',
      },
      {
        name: 'Два цвета с разных сторон',
        goal: 'Красным (△) и синим (○) зажгите пурпурный кристалл (△○) в D2, синий (○) в F3 и оба красных (△).',
        taps: 'Восемь элементов по разу.',
        hint: 'Вначале горит только F4; F3 получает красный, D2 только синий. Пустите их через полупрозрачное зеркало D3 навстречу.',
      },
      {
        name: 'Синий к четырём, зелёный к одному',
        goal: 'Синим (○) и зелёным (□) зажгите голубой кристалл (□○) в D5 и три синих (○).',
        taps: 'Восемь элементов по разу.',
        hint: 'Вначале оба луча быстро уходят с поля. Синий нужен четырём кристаллам, зелёный только голубому. Одно зеркало служит обоим.',
      },
    ],
    answerLine: 'Повёрнутые клетки',
    extraTag: 'Углубление',
    appNote: 'Уровни 137, 139, 141 и 142 приложения PRISM, глава 4 «Смешение».',
    page2H: 'Смешение света до самого конца',
    page2Note: 'Исходное поле – ничего ещё не повёрнуто. Решённое поле – все элементы повёрнуты, как в ответе к лицевой стороне.',
    concepts: [
      {
        h: 'Куда девать лишние ветви?',
        body: 'Полупрозрачное зеркало даёт нужный луч и ещё один, который может быть не нужен. Если в нём другой цвет, он гасит любой одноцветный кристалл, в который попадёт. На трудных полях некоторые зеркала стоят для того, чтобы уводить лишний свет от кристаллов.',
        q: 'На решённом поле 1 какие цвета есть в свете, выходящем вниз из полупрозрачного зеркала D4? Через какие элементы он проходит и где останавливается?',
        q2: 'На решённом поле 1, если вернуть в исходную форму только зеркало в D5, куда пойдёт этот свет? Что получит каждый из четырёх кристаллов и какие загорятся?',
        lines: 6,
      },
      {
        h: 'Стена – место, где свет кончается',
        body: 'Свет, попавший в стену, не поворачивает и не проходит дальше: он останавливается. Для света, который не попадает ни в один кристалл, конец на стене, за пределами поля или на источнике даёт одинаковый результат. Важно не где он кончается, а дойдёт ли он сначала до кристалла.',
        q: 'На решённом поле 2 из какого полупрозрачного зеркала выходит каждый из двух синих лучей, остановившихся на стенах? На решённом поле 3 какие лучи останавливаются на источнике?',
        q2: 'Если убрать обе стены на поле 2 и повернуть те же элементы, куда пойдёт этот свет? Загорятся ли три кристалла?',
        lines: 6,
      },
      {
        h: 'Один элемент, всё поле',
        body: 'Где свет делится снова и снова, один ранний элемент определяет все ветви после него. Один неверный элемент может пустить цвет не тем путём и погасить все кристаллы в его конце.',
        q: 'На решённом поле 3 с какой стороны красный и синий приходят к полупрозрачному зеркалу D3? С какой стороны каждый приходит к пурпурному кристаллу D2?',
        q2: 'На решённом поле 3, если вернуть в исходную форму только полупрозрачное зеркало в E3, какой цвет получит каждый кристалл и почему?',
        lines: 6,
      },
      {
        h: 'Почему поворотов может стать больше',
        extra: true,
        body: 'У зеркал и полупрозрачных зеркал только две формы, / и \\, поэтому два поворота возвращают элемент назад. Элемент, который нужно изменить, поворачивают нечётное число раз, а тот, что должен остаться, чётное. Лишний поворот приходится отменять ещё одним, поэтому на полях с единственным решением, как эти, минимум превышается на 2, 4 и так далее.',
        q: 'На решённом поле 2, если один раз повернуть полупрозрачное зеркало в B4, какой кристалл погаснет? Куда пойдёт его синий?',
        q2: 'Ученик решил поле 2 за девять поворотов. Какими могли быть два лишних поворота? Можно ли решить за восемь?',
        lines: 6,
      },
    ],
    qrH: 'Попробуйте без приложения',
    qrBody: 'Наведите камеру телефона и играйте в «головоломку со светом дня» прямо в браузере. Каждый день появляются три новых поля, и в некоторых нужно смешивать цвета.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Смешение цветного света относится к разделам о свете в ФГОС (физика, 8 класс – «Световые явления»), а отражение, на котором оно основано, – к разделам о свете в окружающем мире в начальной школе. Полупрозрачное зеркало и стены – тема для углубления.',
    license: 'CC BY-NC 4.0: можно распространять и адаптировать в некоммерческих целях с указанием источника (PRISM, A Driven).',
    copyright: '© 2026 A Driven Inc. · PRISM',
    answersTitle: 'Ответы и пояснения',
    answersKicker: 'Для учителя',
    beamLegendH: 'Свет на рисунках с ответами',
    beamLegend: { r: 'красный', g: 'зелёный', b: 'синий', tap: 'число нажатий' },
    answers: [
      {
        taps: 'По разу: зеркала C3, D3, D5 и полупрозрачные зеркала B5, C4, C5, D4. Нетронутых нет.',
        path: 'Зелёный из D1 поворачивает в D3 влево, в C3 вниз и делится в C4. Прямой луч проходит C5 к C6, а повёрнутый в C5 делится в B5: к A5 и вверх к B1. Луч, повёрнутый в C4 вправо, проходит D4 к E4. Красный из F3 поворачивает в D3 вниз, входит в D4 сверху, и повёрнутый луч приходит в E4: жёлтый. Красный и зелёный из D4 вниз поворачивают в зеркале D5 вправо и останавливаются на стене E5.',
      },
      {
        taps: 'По разу: зеркала B1, A2, D3, E3 и полупрозрачные зеркала C4, D4, E2. Полупрозрачное зеркало B4 не трогайте.',
        path: 'Красный из F5 с самого начала приходит в C5 справа. Синий из D6 делится в D4. Прямой луч поворачивает в D3 вправо, в E3 вверх и делится в E2: прямой останавливается на стене E1, левый через A2 доходит до A1. Синий, повёрнутый в D4 влево, делится в C4: вниз к C5 (пурпурный) и прямо к B4, где снова делится: прямой останавливается на стене A4, верхний через B1 доходит до D1.',
      },
      {
        taps: 'По разу: полупрозрачные зеркала C2, D3, E3, E4 и зеркала C3, C4, E5, F5. Нетронутых нет.',
        path: 'Красный из E1 делится в E3. Прямой луч снова делится в E4: через E5 и F5 к F4 снизу и через C4 к C6. Красный, повёрнутый в E3 влево, поворачивает в D3 вверх к D2 (прямой уходит с поля и в источник A2). Синий из A2 проходит C2 прямо к D2 слева: пурпурный; повёрнутый луч в C3 поворачивает вправо и через D3 и E3 доходит до F3. Лишний синий уходит с поля ниже D3 и в источник E1.',
      },
      {
        taps: 'По разу: зеркала B1, D1, A4, D4, F4 и полупрозрачные зеркала B4, C4, C5. Нетронутых нет.',
        path: 'Синий из F1 поворачивает в D1 вниз, в D4 влево и делится в C4. Прямой луч делится в B4: прямо через A4 к A6, вверх через B1 к A1. Повёрнутый в C4 вниз делится в C5: прямо к C6, вправо к D5 (слева). Зелёный из F6 поворачивает в F4 влево, в D4 вниз и приходит в D5 сверху: голубой. С поля свет не уходит.',
      },
    ],
    conceptAnswersH: 'Ответы к обратной стороне',
    conceptAnswers: [
      '1. Красный (прошёл D4 прямо) и зелёный (повёрнут в D4). Этот свет поворачивает в зеркале D5 вправо и останавливается на стене E5. Если вернуть только D5, оба цвета уходят влево в полупрозрачное зеркало C5, и зелёные кристаллы C6, A5, B1 получают жёлтый и гаснут. E4 горит.',
      '2. Синий у стены E1 прошёл прямо через полупрозрачное зеркало E2, у стены A4 – через полупрозрачное зеркало B4. На поле 3 красный останавливается на источнике A2, синий на источнике E1. Без стен лучи уходят с поля вверх у E1 и влево у A4. Все три кристалла горят.',
      '3. Красный справа (из E3), синий слева (от зеркала C3). В D2 синий приходит слева, красный снизу. Если вернуть только E3, D2 получает только синий, а F3, F4, C6 пурпурный: все четыре гаснут. Красный в E3 уходит вправо к F3, левой ветви нет; синий в E3 поворачивает вниз и идёт путём красного к F4 и C6.',
      '4. Гаснет D1: синий в B4 поворачивает вниз и через B5, B6 уходит с поля (C5 и A1 горят). Девять поворотов: семь элементов по разу и ещё два на одном элементе, например B4 туда и обратно или нужный элемент три раза. Чётность для каждого элемента задана, сумма всегда нечётна: восемь невозможно.',
    ],
  },
};

export default {
  slug: 'light-mixing-challenge',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-12',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [137, 'D', 1],
    mirror: [137, 'D', 3],
    splitter: [137, 'C', 4],
    crystal: [137, 'E', 4],
    wall: [137, 'E', 5],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'light-mixing',
  text: TEXT,
};
