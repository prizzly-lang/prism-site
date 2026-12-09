/**
 * 학습지 A11 「빛의 합성 중급」(`/worksheets/light-mixing-practice/`)의 판과 ko·en 문구(다른 언어는 번역 담당이 나중에 더한다).
 * 시리즈 A(챕터 연습)의 열한째 장: 4챕터 「혼합」(빛의 합성) 중급. 그리는 쪽은 `worksheet-page.mjs`.
 * `worksheet-page.mjs`는 `text`에 있는 언어마다 페이지를 만든다(`wsLangsOf`, `worksheetsIn`).
 *
 * ## 판
 * 앱 103, 111, 117, 125번 판(4챕터, par 5·5·6·6, 모두 6×6, 벽 없음, 색 광원 둘). A10이 쓴 91·93·94·95번과
 * path-of-light의 92번은 쓰지 않았다. prism 저장소 `tools/make-worksheet-boards.ts --sheet light-mixing-practice --site ../prism-site`가
 * 판 그림을 그리고 정답이 하나뿐인지(countSolutions), 탭 합이 par와 같은지(solve) 다시 확인한다. 아래 길은 엔진
 * (`src/engine/beam.ts`의 makeBoard·Tracer, 반사표 REFLECT)를 불러 칸별로 빛을 따라간 scratch 추적 스크립트(2026-12-10)의
 * 출력이고, 결정이 받은 색은 같은 엔진의 Tracer.trace 결과다. 「처음 판」은 아무것도 안 돌린 판, 「풀린 판」은 정답 탭을 모두
 * 적용한 판. 규칙은 A10 머리 주석과 같다(결정에서만 색 비트를 OR로 쌓고, 그려진 색과 정확히 같아야 켜진다. 거울 rot 0 「/」, rot 1 「\」).
 *   103번(par 5, 왼쪽 A3에서 오른쪽으로 초록, 오른쪽 F5에서 왼쪽으로 빨강, 결정 E6 노랑·C1·C2·F3 초록):
 *         처음 판: 초록은 C3 반투명 거울 「\」에서 곧게 D3 「\」, E3 「/」를 지나 F3 결정(켜짐). C3의 꺾인 갈래는 아래 C6에서,
 *         E3의 꺾인 갈래는 위 E1에서 판 밖, D3의 꺾인 갈래는 D5 거울 「\」에서 오른쪽으로 E5를 지나 F5 광원에서 끝.
 *         빨강은 E5를 지나 D5 「\」에서 위로, D4를 지나 D3에서 둘: 곧게 D2, D1 거울 「\」(안 돌림)에서 왼쪽으로 C1 결정,
 *         꺾여 왼쪽 C3에서 또 둘: 위로 C2 결정, 곧게 B3을 지나 A3 광원에서 끝. 그래서 C1·C2는 빨강만 받아 꺼져 있고 E6은 아무것도 못 받는다.
 *         돌리는 것: C3, D3, E3 반투명 거울, D5, D6 거울 한 번씩. 풀린 판: 초록이 C3 「/」에서 위로 C2 결정, 곧게 D3 「/」에서 위로
 *         D2, D1 「\」에서 왼쪽으로 C1 결정, 곧게 E3 「\」에서 곧게 F3 결정, 아래로 E4, E5를 지나 E6 결정(위에서). 빨강은 E5를 지나
 *         D5 「/」에서 아래로, D6 「\」에서 오른쪽으로 E6 결정(왼쪽에서). E5 빈칸에서 왼쪽으로 가는 빨강과 아래로 가는 초록이 엇갈린다.
 *         초록 한 광원이 결정 넷(초록 셋, 노랑 하나)에 닿고, 빨강은 E6에만 닿는다.
 *         뒷면 확인(엔진): 풀린 판에서 D5만 처음 모양이면 빨강이 D5에서 위로 가 D3 「/」에서 곧게 C1로, 꺾여 E3에서 곧게 F3, 꺾여 E6으로
 *         간다. C1·F3은 빨강+초록=노랑을 받아 꺼지고, C2는 초록만 받아 켜져 있고, E6은 위에서 초록과 빨강을 받아 켜져 있다.
 *   111번(par 5, 아래 D6에서 위로 초록, 오른쪽 위 F1에서 아래로 파랑, 결정 F4·A4·A6 청록):
 *         처음 판: 초록은 D5를 지나 D4 거울 「/」(안 돌림)에서 오른쪽으로 E4 반투명 거울 「/」에서 둘: 곧게 F4 결정, 위로 E3 거울 「/」
 *         (안 돌림)에서 오른쪽으로 F3 거울 「\」에서 아래로 F4 결정. 파랑은 F2를 지나 F3 「\」에서 오른쪽으로 판 밖. F4는 초록만, A4·A6은 아무것도.
 *         돌리는 것: F3 거울, E4 반투명 거울, A5 거울, C5 반투명 거울, E5 반투명 거울 한 번씩. C4, D4, E3 거울은 그대로.
 *         풀린 판: 파랑이 F3 「/」에서 왼쪽으로, E3 「/」에서 아래로 E4 「\」에 위에서 닿고, 초록은 왼쪽에서 닿는다. E4에서 초록의 곧은 갈래와
 *         파랑의 꺾인 갈래가 오른쪽 F4 결정으로, 초록의 꺾인 갈래와 파랑의 곧은 갈래가 아래 E5 「/」로 함께 간다. E5에서 곧게 E6을 지나
 *         판 밖, 왼쪽으로 꺾여 D5(초록이 위로 지나는 칸과 엇갈림)를 지나 C5 「\」에서 둘: 곧게 B5, A5 거울 「/」에서 아래로 A6 결정,
 *         위로 C4 거울 「\」에서 왼쪽으로 B4를 지나 A4 결정. E4 다음부터는 모든 갈래가 두 색을 함께 싣는다. 세 결정 모두 청록.
 *         뒷면 확인(엔진): E5만 처음 모양이면 두 색이 E5에서 오른쪽으로 꺾여 F5를 지나 판 밖이라 A4·A6은 아무것도 못 받고 F4는 켜져 있다.
 *         F3만 처음 모양이면 파랑이 F3에서 오른쪽 판 밖으로 나가 세 결정 모두 초록만 받아 꺼진다.
 *   117번(par 6, 위 D1에서 아래로 빨강, 왼쪽 아래 A6에서 오른쪽으로 파랑, 결정 C6 자홍·A2·B1 빨강):
 *         처음 판: 파랑은 B6을 지나 C6 결정(왼쪽에서). 빨강은 D2를 지나 D3 반투명 거울 「\」에서 둘: 곧게 D4, D5 거울 「/」에서 왼쪽으로
 *         C5, B5, A5를 지나 판 밖, 오른쪽으로 E3, F3을 지나 판 밖. C6은 파랑만, A2·B1은 아무것도.
 *         돌리는 것: B2 반투명 거울, B3 거울, D3 반투명 거울, D5 거울, E5 거울, E6 반투명 거울 한 번씩(그대로 두는 조각 없음).
 *         풀린 판: 빨강이 D3 「/」에서 둘. 곧은 갈래는 D4, D5 「\」에서 오른쪽, E5 「\」에서 아래로 E6 「/」에서 둘: 곧게 아래 판 밖,
 *         왼쪽으로 D6을 지나 C6 결정(오른쪽에서, 파랑과 합쳐 자홍). 꺾인 갈래는 왼쪽 C3을 지나 B3 「\」에서 위로 B2 「\」에서 둘: 곧게 B1 결정,
 *         왼쪽으로 A2 결정. 빨강 한 광원이 자홍 결정(섞인 색)과 빨간 결정 둘(한 색)을 함께 켠다.
 *         뒷면 확인(엔진): E5만 처음 모양이면 빨강이 E5에서 위로 꺾여 E4~E1을 지나 판 밖이라 C6은 파랑만 받아 꺼지고 A2·B1은 켜져 있다.
 *   125번(par 6, 왼쪽 A5에서 오른쪽으로 초록, 아래 E6에서 위로 빨강, 결정 F3·E1·F1 노랑, C6 초록):
 *         처음 판: 초록은 B5를 지나 C5 반투명 거울 「\」(안 돌림)에서 둘: 아래로 C6 결정(켜짐), 곧게 D5 「/」에서 둘: 위로 D4 「\」에서 왼쪽
 *         C4, B4, A4를 지나 판 밖, 곧게 E5, F5 「\」에서 아래로 F6을 지나 판 밖. 빨강은 E5를 지나 E4 「/」에서 오른쪽으로 F4 「/」에서 둘:
 *         곧게 오른쪽 판 밖, 위로 F3 결정. F3은 빨강만, E1·F1은 아무것도.
 *         돌리는 것: E2 반투명 거울, D4 거울, E4 거울, F4 반투명 거울, D5 반투명 거울, F5 거울 한 번씩. C5 반투명 거울과 F2 거울은 그대로.
 *         풀린 판: 초록이 C5에서 아래로 C6 결정, 곧게 D5 「\」에서 둘: 아래로 D6을 지나 판 밖, 곧게 E5를 지나 F5 「/」에서 위로.
 *         빨강이 E5를 지나 E4 「\」에서 왼쪽, D4 「/」에서 아래로 D5에 위에서 닿아 둘: 곧게 D6을 지나 판 밖, 오른쪽으로 E5를 지나 F5 「/」에서 위로.
 *         E5 빈칸에서 위로 가는 빨강, 오른쪽으로 가는 초록과 빨강이 엇갈린다(섞이지 않는다). F5부터 두 색이 함께 F4 「\」에서 둘: 곧게 F3 결정,
 *         왼쪽으로 E4 「\」(두 번째, 이번에는 오른쪽에서)에서 위로 E3을 지나 E2 「/」에서 둘: 곧게 E1 결정, 오른쪽으로 F2 거울 「/」에서 위로 F1 결정.
 *         노란 결정 셋 모두 아래쪽에서 초록과 빨강을 받는다. C6에는 초록만 닿는다.
 *         뒷면 확인(엔진): D5만 처음 모양이면 빨강이 D5에서 곧게 D6 판 밖, 왼쪽으로 꺾여 C5에서 둘: 곧게 B5를 지나 A5 광원에서 끝, 위로 C4~C1을
 *         지나 판 밖. 노란 결정 셋은 초록만 받아 꺼지고, C6은 초록만 받아 켜져 있다(왼쪽으로 가는 빨강을 C5가 위로 꺾어 C6에 가지 않는다).
 *
 * ## 교육과정 (prism 저장소 docs/WORKSHEETS.md 4절 표)
 * A10과 같다. 빛의 합성: 한국 2022 개정 중학교 [9과10-03], NGSS 없음, 영국 없음(표 그대로). 바탕이 되는 반사는 초5~6 [6과02-02].
 * 반투명 거울은 교과 밖 심화. 영어판은 NGSS·영국에 이름이 없다고만 쓰고 대응 표준을 지어내지 않는다. 가산(빛)과 감산(물감·잉크)의 차이,
 * 게임이 세 색을 켜짐/꺼짐으로만 세고 밝기를 따지지 않는 단순화를 A10·개념 페이지와 다른 문장으로 밝힌다.
 *
 * ## 뒷면
 * A10(혼합의 기본, 모자란 색, 한 색을 두 결정에, 거울을 두 번)과 개념 페이지가 쓰지 않은 각도: 한 광원이 한 색 결정과 섞인 색 결정을 함께 켜기(117),
 * 남는 색이 결정을 끄기(103 처음 판과 D5 되돌리기), 두 색이 한 반투명 거울에서 만나 같은 길을 가기(111), 빈칸에서 엇갈리는 빛(125, 심화 표시).
 *
 * ## 삽화
 * 없음(새 생성 0회). 판 그림과 기호만 쓴다.
 *
 * ## 쓰지 않은 것
 * 가격. 「계정」. 굴절·렌즈(게임이 다루지 않는다). 원뿔세포·화면 점·손전등 실험(개념 페이지 learn/light-mixing.mjs)은 되풀이하지 않았다.
 * 판 이름·목표·힌트·뒷면·정답 문장은 A10(light-mixing-basics.mjs)과 learn/light-mixing.mjs의 문장을 옮기지 않고 새로 썼다.
 * 「푸는 방법」·과제·QR·교육과정 줄은 A10과 같은 내용을 다른 문장으로 고쳐 썼다(같은 규칙을 말하므로 뜻은 같다). 기호 설명,
 * 라이선스, 저작권 줄, 화면 링크 문구(pdf·print 등)는 공통 틀 그대로다.
 * 2026-12-10 독립 검수 반영: 영어판 판 그림이 작아 영어 규칙·목표·힌트·정답 2·4번·뒷면을 줄였고, 「열」(세로)과 「줄」(가로)을 나눴고,
 *   소개의 자홍 결정 문장, 개념 2 문장, 개념 3·4의 게임/실제 빛 구분, 교육과정 문장과 힌트 1의 틀을 고쳤다.
 * QR은 체험판에 4챕터가 없어서 A10처럼 오늘의 퍼즐(`/daily/`)로 간다.
 * 2026-12-10: 같은 날 ja·zh-Hans·es·fr·id·de·pt-BR·vi·it·tr·zh-Hant·th·ru를 더했다(번역 에이전트 3개, 용어·교육과정·틀 문장은 각 언어의 light-mixing-basics를 따름).
 *   id·vi·tr·ru 2번 판 이름은 「거울」로만 옮겨져 반투명 거울로 고쳤다.
 */

const BOARDS = [
  { id: 103, chapter: 4, taps: { C3: 1, D3: 1, E3: 1, D5: 1, D6: 1 } },
  { id: 111, chapter: 4, taps: { F3: 1, E4: 1, A5: 1, C5: 1, E5: 1 } },
  { id: 117, chapter: 4, taps: { B2: 1, B3: 1, D3: 1, D5: 1, E5: 1, E6: 1 } },
  { id: 125, chapter: 4, taps: { E2: 1, D4: 1, E4: 1, F4: 1, D5: 1, F5: 1 } },
];

const TEXT = {
  ko: {
    pageTitle: '빛의 합성 중급: 한 줄기를 여러 결정에 나누고 두 색을 한 길로 보내는 학습지 (인쇄용)',
    navLabel: '인쇄용 학습지: 빛의 합성 중급',
    desc: '빨강·초록·파랑 빛을 반투명 거울로 나누고 모아 노랑·자홍·청록 결정과 한 색 결정을 함께 켜는 4챕터 판 네 개를 연필로 푸는 무료 인쇄용 학습지입니다. 에이드리븐(A Driven)이 만든 광학 퍼즐 게임 PRISM의 판입니다. 흑백 인쇄용, 정답지 포함.',
    level: '중학교',
    meta: '중학교 · A4 2쪽 + 정답지 1쪽 · 준비물: 연필',
    intro: [
      '「빛의 합성 기초」 다음 장으로, 조각을 다섯 번에서 여섯 번 돌려야 하는 4챕터 판 네 개를 모았습니다. 학생용 A4 한 장(앞뒤 2쪽)과 교사용 정답지 한 장입니다. 앞면에는 초록 한 줄기가 결정 네 개를 맡는 판, 초록과 파랑이 한 반투명 거울에서 만나 청록 결정 셋으로 가는 판, 빨강 한 줄기가 파랑과 함께 자홍 결정을, 혼자서 빨간 결정 둘을 켜는 판, 빨강과 초록이 엇갈렸다가 같은 길로 노란 결정 셋에 가는 판이 있습니다. 뒷면에서는 한 광원이 서로 다른 종류의 결정을 켜는 경우, 색이 하나 더 와서 결정이 꺼지는 경우, 두 색이 한 길을 함께 가는 경우, 빈칸에서 엇갈리는 빛을 다룹니다.',
      '흑백으로 인쇄해도 풀 수 있도록 빛의 색마다 도형이 붙어 있습니다(빨강 △, 초록 □, 파랑 ○). 결정 안에는 받아야 할 색의 도형이 모두 들어 있어 노란 결정은 △□, 자홍 결정은 △○, 청록 결정은 □○로 보입니다.',
      '빛을 섞으면 눈에 들어오는 빛이 늘어나는 쪽(가산)이고, 물감이나 잉크를 섞으면 색마다 빛의 일부를 걸러 내 남는 빛이 줄어드는 쪽(감산)입니다. 이 판들은 앞의 경우만 다루며, 빨강·초록·파랑 세 빛을 저마다 켜짐과 꺼짐으로만 셉니다. 빛이 세거나 약한 차이는 없습니다. 교육과정에서는 중학교 과학의 빛의 합성([9과10-03] 관련)과 이어지고, 빛의 반사는 그보다 앞서 초등 5~6학년([6과02-02] 관련)에 나옵니다. 반투명 거울은 교과서 밖의 심화 내용입니다.',
      'CC BY-NC 4.0으로 공개합니다. 출처(PRISM, 에이드리븐)를 밝히면 돈을 받지 않는 범위에서 자유롭게 인쇄·복사·공유하고 고쳐 쓸 수 있습니다.',
    ],
    pdf: '학습지 PDF (A4 2쪽)',
    answersPdf: '정답지 PDF (A4 1쪽)',
    print: '이 화면 인쇄하기',
    answersLink: '정답과 풀이 보기 →',
    worksheetLink: '← 학습지로',
    guideLink: '챕터별 원리를 더 자세히: 교사용 안내 글',
    learnLink: '개념 설명: 빛의 합성',

    kicker: 'PRISM 학습지 · 빛의 합성 중급',
    title: '빛의 합성 중급',
    subtitle: '한 줄기를 여러 결정에, 두 색을 한 길로',
    fields: ['이름', '학년·반', '날짜'],
    rulesH: '푸는 방법',
    rules: [
      '광원(작은 화살표가 달린 네모 상자)에서 색이 있는 빛이 화살표 방향으로 나갑니다. 빛은 무언가를 만날 때까지 곧게 나아가며, 서로 엇갈리는 빛줄기는 아무 영향도 주고받지 않습니다. 광원이나 결정을 만난 빛은 거기서 멈춥니다.',
      '거울은 빛을 90도 꺾습니다. 반투명 거울(선이 두 줄인 조각)은 빛을 같은 색 두 줄기로 나눠, 하나는 곧게 보내고 하나는 꺾습니다. 거울과 반투명 거울은 한 번 돌리면 시계 방향으로 90도 돌아가고, 광원과 결정은 움직이지 않습니다.',
      '이 게임에서 색이 합쳐지는 곳은 결정뿐입니다(빨강+초록=노랑, 빨강+파랑=자홍, 초록+파랑=청록). 결정(육각형)은 그려진 색과 꼭 같은 색을 받을 때만 켜지므로, 색이 빠져도 더 와도 꺼진 채입니다. 쓰지 않는 빛은 판 밖으로 나가도 됩니다.',
    ],
    legendH: '기호',
    legend: { source: '광원', mirror: '거울', splitter: '반투명 거울', crystal: '결정', r: '빨강', g: '초록', b: '파랑' },
    task: '돌려야 할 조각에 동그라미를 치고, 광원에서 결정까지 빛의 길을 연필로 그리세요. 반투명 거울에서 나뉜 빛은 두 줄기를 모두 그리고, 두 색이 같은 길을 가면 두 색을 함께 적습니다.',
    boards: [
      { name: '초록 한 줄기, 결정 넷', goal: '초록 빛(□)과 빨간 빛(△)으로 맨 아랫줄 오른쪽에서 둘째 칸의 노란 결정(△□)과 초록 결정(□) 세 개를 모두 밝히세요.', taps: '조각 다섯 개를 한 번씩 돌립니다.', hint: '초록 광원이 있는 위에서 셋째 줄에는 반투명 거울 세 개가 잇달아 놓여 있습니다. 처음 판에서는 빨강이 C열 위쪽의 초록 결정 두 개에 닿아 있어서 둘 다 꺼져 있습니다. 빨강이 가야 할 결정은 하나뿐입니다.' },
      { name: '한 반투명 거울에서 만나는 두 색', goal: '초록 빛(□)과 파란 빛(○)으로 청록 결정(□○) 세 개를 모두 밝히세요. 하나는 맨 오른쪽 열(F열), 둘은 맨 왼쪽 열(A열)에 있습니다.', taps: '조각 다섯 개를 한 번씩 돌립니다.', hint: '처음 판에서 오른쪽 청록 결정에는 초록만 닿고, 오른쪽 위 구석에서 내려오는 파랑은 곧 판 밖으로 나가 버립니다. 두 색을 저마다 다른 길로 왼쪽 결정까지 보내지 않아도 됩니다.' },
      { name: '빨강 하나로 세 결정', goal: '빨간 빛(△)과 파란 빛(○)으로 맨 아랫줄의 자홍 결정(△○)과 왼쪽 위 구석 가까이에 있는 빨간 결정(△) 두 개를 밝히세요.', taps: '조각 여섯 개를 한 번씩 돌립니다.', hint: '파랑은 처음 판부터 자홍 결정에 닿아 있습니다. 빨강 한 줄기로 결정 세 개를 다 채워야 하니, 빨강이 처음 만나는 반투명 거울에서 갈라진 두 갈래가 각각 어디로 가야 할지부터 정해 보세요.' },
      { name: '엇갈렸다가 함께', goal: '초록 빛(□)과 빨간 빛(△)으로 오른쪽 위에 모인 노란 결정(△□) 세 개와 맨 아랫줄의 초록 결정(□)을 밝히세요.', taps: '조각 여섯 개를 한 번씩 돌립니다.', hint: '초록 결정은 처음 판부터 켜져 있으니 빨강이 들어가지 않게 지켜야 합니다. 풀린 판에서 노란 결정 셋은 모두 아래쪽에서 빛을 받습니다. 빨강과 초록이 같은 길에 올라타는 곳을 찾아보세요.' },
    ],
    answerLine: '돌린 칸',
    extraTag: '심화',
    appNote: 'PRISM 앱의 103, 111, 117, 125번 판입니다. 4챕터 「혼합」의 판들입니다.',

    page2H: '빛의 합성, 한 걸음 더',
    page2Note: '처음 판은 아무것도 돌리지 않은 판, 풀린 판은 앞면의 답대로 모두 돌린 판입니다.',
    concepts: [
      {
        h: '한 광원이 두 종류의 결정을',
        body: '한 색 빛을 반투명 거울로 나누면, 한 갈래는 그 색 하나만 원하는 결정을 혼자 켜고 다른 갈래는 다른 광원의 빛과 짝을 지어 섞인 색 결정을 켤 수 있습니다. 같은 빨강이 어느 결정에서는 그대로 쓰이고, 어느 결정에서는 파랑의 짝이 됩니다.',
        q: '풀린 3번 판에서 빨강은 D3 반투명 거울에서 두 갈래가 됩니다. 각 갈래는 어떤 조각을 거쳐 어느 결정에 닿나요?',
        q2: '풀린 3번 판에서 E5 거울만 처음 판 모양으로 되돌리면 꺼지는 결정은 어느 것이고, 그 결정에는 무슨 색이 남나요?',
        lines: 6,
      },
      {
        h: '색이 하나 더 와도 꺼진다',
        body: '결정은 그려진 색들이 「들어 있기만 하면」 켜지는 것이 아니라, 「꼭 그 색들만」 와야 켜집니다. 초록 결정에 빨강이 끼어들면 받은 색은 노랑이 되어 초록과 달라집니다. 자홍 결정에 초록이 끼어들어도 마찬가지로 꺼집니다. 그래서 빛을 보낼 곳만큼, 빛이 가지 말아야 할 곳도 중요합니다.',
        q: '처음 1번 판에서 C1과 C2 초록 결정에는 어떤 색이 닿나요? 그 빛은 어느 광원에서 어떤 조각을 거쳐 오나요?',
        q2: '풀린 1번 판에서 D5 거울만 처음 판 모양으로 되돌리면 C1, C2, F3, E6 결정은 각각 어떤 색을 받고, 켜지나요?',
        lines: 6,
      },
      {
        h: '두 색이 한 길을 함께 간다',
        body: '서로 다른 쪽에서 온 두 색이 한 반투명 거울에 닿으면, 한 색의 곧은 줄기와 다른 색의 꺾인 줄기가 같은 방향으로 나갈 수 있습니다. 게임 판에서는 그다음부터 두 색이 한 길을 나란히 가므로, 그 길 끝의 결정은 두 색을 한꺼번에 받거나 한꺼번에 놓칩니다.',
        q: '풀린 2번 판에서 초록과 파랑은 E4 반투명 거울에 각각 어느 쪽에서 닿나요? E4에서 오른쪽(F4)으로 나가는 빛과 아래(E5)로 나가는 빛에는 각각 어떤 색이 들어 있나요?',
        q2: '풀린 2번 판에서 E5 반투명 거울만 처음 판 모양으로 되돌리면 세 결정은 각각 어떻게 되나요? F3 거울만 되돌릴 때와 무엇이 다른가요?',
        lines: 6,
      },
      {
        h: '엇갈려도 그대로 지나간다',
        extra: true,
        body: '조각이 없는 빈칸에서 두 빛줄기가 엇갈려도 색도 방향도 바뀌지 않습니다. 게임에서 색이 합쳐지는 자리는 결정뿐이라, 빈칸에서 겹친 빛은 각자 제 길을 갑니다. 같은 칸을 지났다고 같은 색이 되는 것이 아닙니다. 실제 빛도 엇갈려 지나가며 서로를 바꾸지 않지만, 빨강과 초록이 겹친 자리에 흰 종이를 대면 그곳은 노랗게 보입니다. 이 게임은 결정에 닿은 빛만 색으로 셉니다.',
        q: '풀린 4번 판에서 E5 빈칸을 지나는 빛줄기를 모두 적으세요. 각각 무슨 색이고 어느 쪽으로 가나요? 이 빛들은 어디에서 처음 합쳐지나요?',
        q2: '풀린 4번 판에서 D5 반투명 거울만 처음 판 모양으로 되돌리면 노란 결정 셋과 C6 초록 결정에는 각각 무엇이 닿나요? 왼쪽으로 꺾인 빨강은 어디로 가나요?',
        lines: 6,
      },
    ],
    qrH: '앱 없이 해 보기',
    qrBody: '휴대폰 카메라로 찍으면 브라우저에서 오늘의 빛 퍼즐을 풀 수 있습니다. 날마다 세 판이 새로 나오고, 색을 섞어야 하는 판도 섞여 나옵니다.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: '관련 교육과정: 빛의 합성은 중학교 [9과10-03], 바탕이 되는 빛의 반사는 초등 5~6학년 [6과02-02]. 반투명 거울은 교과 밖 심화입니다.',
    license: 'CC BY-NC 4.0: 출처(PRISM, 에이드리븐)를 밝히면 비영리로 자유롭게 공유하고 고쳐 쓸 수 있습니다.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: '정답과 풀이',
    answersKicker: '교사용',
    beamLegendH: '정답 그림의 빛',
    beamLegend: { r: '빨강', g: '초록', b: '파랑', tap: '돌리는 횟수' },
    answers: [
      { taps: 'C3, D3, E3 반투명 거울과 D5, D6 거울을 한 번씩 돌립니다. D1 거울은 그대로 둡니다.', path: 'A3의 초록은 C3 반투명 거울에서 위로 꺾여 C2 결정에, D3 반투명 거울에서 위로 꺾여 D1 거울을 거쳐 C1 결정에 닿습니다. E3 반투명 거울에서는 곧게 F3 결정에, 아래로 꺾여 E4, E5를 지나 E6 결정에 닿습니다. F5의 빨강은 E5(내려가는 초록과 엇갈림)를 지나 D5 거울에서 아래로, D6 거울에서 오른쪽으로 꺾여 E6에 왼쪽에서 닿아 초록과 합쳐 노랑이 됩니다. 처음 판에서는 빨강이 D5에서 위로 꺾여 C1과 C2에 닿았습니다.' },
      { taps: 'F3 거울, E4 반투명 거울, A5 거울, C5 반투명 거울, E5 반투명 거울을 한 번씩 돌립니다. C4, D4, E3 거울은 그대로 둡니다.', path: 'D6의 초록은 D4 거울에서 오른쪽으로 꺾여 E4 반투명 거울에 왼쪽에서, F1의 파랑은 F3 거울에서 왼쪽, E3 거울에서 아래로 꺾여 E4에 위에서 닿습니다. E4에서 두 색이 함께 오른쪽 F4 결정으로, 또 함께 아래 E5 반투명 거울로 갑니다. E5에서 곧게 간 빛은 판 밖으로 나가고, 왼쪽으로 꺾인 빛은 D5를 지나 C5 반투명 거울에서 둘이 되어 곧게 A5 거울을 거쳐 A6 결정에, 위로 C4 거울을 거쳐 A4 결정에 닿습니다. 세 결정 모두 초록과 파랑을 받아 청록입니다.' },
      { taps: 'B2 반투명 거울, B3 거울, D3 반투명 거울, D5 거울, E5 거울, E6 반투명 거울을 한 번씩 돌립니다. 그대로 두는 조각은 없습니다.', path: 'A6의 파랑은 처음 판부터 C6 자홍 결정에 왼쪽에서 닿습니다. D1의 빨강은 D3 반투명 거울에서 둘이 됩니다. 곧은 갈래는 D5 거울에서 오른쪽, E5 거울에서 아래로 꺾이고, E6 반투명 거울에서 왼쪽으로 꺾인 갈래가 D6을 지나 C6에 오른쪽에서 닿아 자홍이 됩니다(E6에서 곧게 간 갈래는 판 밖). D3에서 왼쪽으로 꺾인 갈래는 C3을 지나 B3 거울에서 위로 꺾여 B2 반투명 거울에서 둘이 되어 B1과 A2 빨간 결정에 닿습니다.' },
      { taps: 'E2 반투명 거울, D4 거울, E4 거울, F4 반투명 거울, D5 반투명 거울, F5 거울을 한 번씩 돌립니다. C5 반투명 거울과 F2 거울은 그대로 둡니다.', path: 'A5의 초록은 C5 반투명 거울에서 아래로 꺾여 C6 초록 결정에 닿고(처음 판부터), 곧게 간 갈래는 D5 반투명 거울을 그대로 지나 E5를 거쳐 F5 거울에서 위로 꺾입니다. E6의 빨강은 E5를 지나 E4 거울에서 왼쪽, D4 거울에서 아래로 꺾이고, D5에서 오른쪽으로 꺾인 갈래가 E5를 지나 F5에서 위로 꺾입니다. D5에서 아래로 가는 갈래는 두 색 모두 판 밖으로 나갑니다. F5부터 두 색이 함께 F4 반투명 거울에서 곧게 F3 결정에, 왼쪽으로 E4 거울(이번에는 오른쪽에서 닿음)에서 위로 꺾여 E2 반투명 거울에서 곧게 E1 결정에, 오른쪽으로 F2 거울을 거쳐 F1 결정에 닿습니다. 세 결정 모두 노랑입니다.' },
    ],
    conceptAnswersH: '뒷면 답',
    conceptAnswers: [
      '1. 곧은 갈래는 D5, E5 거울과 E6 반투명 거울을 거쳐 C6 자홍 결정에 오른쪽에서, 꺾인 갈래는 B3 거울과 B2 반투명 거울을 거쳐 B1과 A2 빨간 결정에 닿습니다. E5만 되돌리면 빨강이 E5에서 위로 꺾여 판 밖으로 나가, C6에는 파랑만 남아 꺼집니다. A2와 B1은 켜져 있습니다.',
      '2. 둘 다 빨강만 닿아 꺼져 있습니다. F5의 빨강이 D5 거울에서 위로 꺾여 D3 반투명 거울에서 갈라지고, 곧은 갈래는 D1 거울을 거쳐 C1에, 꺾인 갈래는 C3 반투명 거울에서 위로 꺾여 C2에 닿습니다. D5만 되돌리면 C1과 F3은 초록과 빨강을 함께 받아 노랑이 되어 꺼지고, C2(초록만)와 E6(초록과 빨강)은 켜져 있습니다.',
      '3. 초록은 왼쪽에서, 파랑은 위에서 닿습니다. 오른쪽으로 나가는 빛도 아래로 나가는 빛도 초록과 파랑을 함께 담고 있습니다. E5만 되돌리면 두 색이 E5에서 오른쪽으로 꺾여 판 밖으로 나가 A4와 A6은 아무 빛도 받지 못해 꺼지고, F4는 켜져 있습니다. F3만 되돌리면 파랑이 판 밖으로 나가 세 결정 모두 초록만 받아 꺼집니다.',
      '4. 위로 가는 빨강(E6에서), 오른쪽으로 가는 초록과 빨강(둘 다 D5에서) 세 줄기입니다. 게임에서는 E5에 결정이 없어 섞이지 않고, F3, E1, F1 노란 결정에서 처음 합쳐집니다. D5만 되돌리면 노란 결정 셋은 초록만 받아 꺼지고 C6은 켜져 있습니다. 왼쪽으로 꺾인 빨강은 C5 반투명 거울에서 갈라져 A5 광원에서 멈추거나 C열을 따라 위로 판 밖에 나가므로 C6에 닿지 않습니다.',
    ],
  },

  en: {
    pageTitle: 'Light Mixing Practice: splitting one beam among several crystals and sending two colors down one route (printable worksheet)',
    navLabel: 'Printable worksheet: Light Mixing Practice',
    desc: 'A free printable worksheet with four chapter 4 boards of PRISM, a light puzzle by A Driven, where red, green and blue beams are split and brought together to light yellow, magenta and cyan crystals alongside single-color ones. Black and white, with an answer key.',
    level: 'Middle school',
    meta: 'Middle school · 2 A4 pages + 1-page answer key · You need: a pencil',
    intro: [
      'The next step after Light Mixing Basics: four chapter 4 boards that each need five or six turns. It has two A4 pages (front and back) for students and a one-page answer key for teachers. On the front, one green beam has to serve four crystals, green and blue meet on one beam splitter on their way to three cyan crystals, a single red beam joins blue on a magenta crystal and lights two red ones by itself, and red and green cross before sharing one route to three yellow crystals. On the back, students look at one source lighting two kinds of crystal, a crystal that goes dark because one color too many arrives, two colors traveling one route together, and beams that cross on an empty square.',
      'Every color of light carries a shape so the sheet works on a black and white printer (red △, green □, blue ○). Each crystal holds the shapes of every color it needs: yellow is △□, magenta △○ and cyan □○.',
      'Mixing light is additive: adding a second colored light puts more light into the eye. Mixing paint or ink is subtractive: each color filters some light out, so less is left the more you mix. These boards use only the additive kind, and count each of red, green and blue as simply on or off, with no strong or weak light. In Korea’s 2022 curriculum, light mixing belongs to middle school science, and mirror reflection comes earlier, in grades 5 and 6. Neither the US NGSS nor England’s KS3 has a standard named for it. Beam splitters go beyond the curriculum.',
      'Licensed CC BY-NC 4.0: you may print, copy, share and adapt it for any non-commercial use, with credit to PRISM by A Driven.',
    ],
    pdf: 'Worksheet PDF (2 A4 pages)',
    answersPdf: 'Answer key PDF (1 A4 page)',
    print: 'Print this page',
    answersLink: 'See the answers →',
    worksheetLink: '← Back to the worksheet',
    guideLink: 'More on each principle: the teacher\'s guide',
    learnLink: 'Concept page: mixing colored light',

    kicker: 'PRISM worksheet · Light mixing practice',
    title: 'Light Mixing Practice',
    subtitle: 'One beam for several crystals, two colors on one route',
    fields: ['Name', 'Class', 'Date'],
    rulesH: 'How to play',
    rules: [
      'Colored light leaves each source (the box with a small arrow) the way the arrow points and goes straight until it meets something. Crossing beams do not affect each other. Light stops at a source or a crystal.',
      'A mirror turns light 90 degrees. A beam splitter (two lines) makes two beams of the same color: one goes straight on, one is turned. Each tap turns a mirror or beam splitter 90 degrees clockwise. Sources and crystals stay put.',
      'In this game, colors combine only on a crystal (red + green = yellow, red + blue = magenta, green + blue = cyan). A crystal (hexagon) lights only when it gets exactly the colors drawn in it; a missing or extra color keeps it dark. Unused light may leave the board.',
    ],
    legendH: 'Key',
    legend: { source: 'Light source', mirror: 'Mirror', splitter: 'Beam splitter', crystal: 'Crystal', r: 'red', g: 'green', b: 'blue' },
    task: 'Circle the pieces to turn and draw the light in pencil, both beams at every beam splitter. Where two colors share a route, label both.',
    boards: [
      { name: 'One green beam, four crystals', goal: 'Use green (□) and red (△) to light the yellow crystal (△□) on the bottom row and all three green crystals (□).', taps: 'Five pieces, once each.', hint: 'All three beam splitters are on the green source’s row (the third from the top). On the starting board, red lands on the two green crystals in column C, so both are dark. Red is needed at only one crystal.' },
      { name: 'Two colors meet on one splitter', goal: 'Use green (□) and blue (○) to light all three cyan crystals (□○), one in column F and two in column A.', taps: 'Five pieces, once each.', hint: 'On the starting board, only green reaches the cyan crystal on the right, and blue from the top right corner soon leaves the board. The two colors need not take separate routes to the left.' },
      { name: 'One red beam, three crystals', goal: 'Use red (△) and blue (○) to light the magenta crystal (△○) on the bottom row and the two red crystals (△) at the top left.', taps: 'Six pieces, once each.', hint: 'Blue reaches the magenta crystal on the starting board. One red beam must fill all three crystals, so first decide where the two beams leaving the first beam splitter on red’s path should each go.' },
      { name: 'Crossing, then together', goal: 'Use green (□) and red (△) to light the three yellow crystals (△□) at the top right and the green crystal (□) on the bottom row.', taps: 'Six pieces, once each.', hint: 'The green crystal is lit on the starting board, so keep red out of it. On the solved board, all three yellow crystals take their light from below. Find where red and green join one route.' },
    ],
    answerLine: 'Pieces turned',
    extraTag: 'Extension',
    appNote: 'These are levels 103, 111, 117 and 125 of the PRISM app, from chapter 4 “Mixing”.',

    page2H: 'Mixing light, one step further',
    page2Note: 'Starting board = nothing turned yet. Solved board = every piece turned as in the front page answer.',
    concepts: [
      {
        h: 'One source, two kinds of crystal',
        body: 'When a beam splitter divides one colored beam, one branch can light a crystal that wants only that color while the other pairs up with another source’s light on a mixed-color crystal. The same red works alone in one place and as blue’s partner in another.',
        q: 'On the solved board 3, red splits in two at the beam splitter in D3. Which pieces does each beam pass, and which crystals does it reach?',
        q2: 'On the solved board 3, if only the mirror in E5 is put back to its starting shape, which crystal goes dark, and what color is left on it?',
        lines: 6,
      },
      {
        h: 'One color too many',
        body: 'Getting at least its colors is not enough: a crystal lights only when it gets exactly those colors. Red slipping onto a green crystal makes yellow, which is not green; green on a magenta crystal darkens it too. Where light must not go matters as much as where it must.',
        q: 'On the starting board 1, which color reaches the green crystals at C1 and C2? From which source, and through which pieces?',
        q2: 'On the solved board 1, if only the mirror in D5 is put back to its starting shape, what colors do the crystals at C1, C2, F3 and E6 receive, and which of them light?',
        lines: 6,
      },
      {
        h: 'Two colors share one route',
        body: 'When two colors reach one beam splitter from different sides, one color’s straight beam and the other’s turned beam can leave the same way. On the game board they then travel side by side, so a crystal at the end gains or loses both colors at once.',
        q: 'On the solved board 2, from which side do green and blue each reach the beam splitter in E4? Which colors leave E4 to the right (toward F4) and downward (toward E5)?',
        q2: 'On the solved board 2, if only the beam splitter in E5 is put back to its starting shape, what happens to each of the three crystals? How is that different from putting back only the mirror in F3?',
        lines: 6,
      },
      {
        h: 'Crossing beams pass straight through',
        extra: true,
        body: 'Two beams crossing on an empty square change neither color nor direction. Real beams also cross unchanged, but white paper held where red and green overlap looks yellow there. The game counts color only in light that reaches a crystal.',
        q: 'On the solved board 4, list every beam that passes the empty square E5. What color is each, and which way is it going? Where do these colors first combine?',
        q2: 'On the solved board 4, if only the beam splitter in D5 is put back to its starting shape, what reaches the three yellow crystals and the green crystal at C6? Where does the red turned left go?',
        lines: 6,
      },
    ],
    qrH: 'Try it without the app',
    qrBody: 'Scan with a phone camera to play the daily light puzzle in the browser. Three new boards appear every day, and some of them ask you to mix colors.',
    qrUrl: 'prism.adriven.co/daily',
    curriculum: 'Mixing light is part of Korea’s 2022 middle school science curriculum; the reflection behind it comes in upper elementary. The NGSS and England’s KS3 have no standard named for it. Beam splitters are an extension topic.',
    license: 'CC BY-NC 4.0: share and adapt for non-commercial use, with credit to PRISM by A Driven.',
    copyright: '© 2026 A Driven Inc. · PRISM',

    answersTitle: 'Answers and explanations',
    answersKicker: 'For teachers',
    beamLegendH: 'Light in the answer diagrams',
    beamLegend: { r: 'red', g: 'green', b: 'blue', tap: 'number of taps' },
    answers: [
      { taps: 'Turn the beam splitters in C3, D3 and E3 and the mirrors in D5 and D6 once each. Leave the mirror in D1 as it is.', path: 'Green from A3 is turned up at the beam splitter in C3 to the crystal at C2, turned up at the beam splitter in D3 and by the mirror in D1 to C1, sent straight on at the beam splitter in E3 to F3, and turned down there past E4 and E5 to E6. Red from F5 passes E5 (crossing the green going down), turns down at the mirror in D5 and right at the mirror in D6, and reaches E6 from the left, where it joins the green to make yellow. On the starting board, red turned up at D5 and landed on C1 and C2.' },
      { taps: 'Turn the mirror in F3, the beam splitter in E4, the mirror in A5 and the beam splitters in C5 and E5 once each. Leave the mirrors in C4, D4 and E3 as they are.', path: 'Green from D6, turned at D4, enters the beam splitter in E4 from the left; blue from F1, turned at F3 and E3, enters it from above. Both colors leave E4 together to F4, and together down to the beam splitter in E5, where the straight beams leave the board. The beams turned left pass D5 and split at C5 to A6 (by the mirror in A5) and A4 (by the mirror in C4). All three get green and blue: cyan.' },
      { taps: 'Turn the beam splitter in B2, the mirror in B3, the beam splitter in D3, the mirrors in D5 and E5 and the beam splitter in E6 once each. No piece is left as it is.', path: 'Blue from A6 has reached the magenta crystal at C6 from the left since the starting board. Red from D1 splits at the beam splitter in D3. The straight beam turns right at the mirror in D5 and down at the mirror in E5; at the beam splitter in E6 its turned beam passes D6 and reaches C6 from the right, making magenta (the straight beam leaves the board). The beam turned left at D3 passes C3, turns up at the mirror in B3 and splits at the beam splitter in B2, reaching the red crystals at B1 and A2.' },
      { taps: 'Turn the beam splitter in E2, the mirrors in D4 and E4, the beam splitters in F4 and D5 and the mirror in F5 once each. Leave the beam splitter in C5 and the mirror in F2 as they are.', path: 'Green from A5 is turned down at the beam splitter in C5 to the green crystal at C6; its straight beam passes through D5 and E5 and turns up at the mirror in F5. Red from E6 passes E5, turns left at E4 and down at D4; at D5 its beam turned right passes E5 and also turns up at F5. The beams going down from D5 leave the board. From F5 both colors split at F4: straight to F3, and left to E4, up to the beam splitter in E2, then straight to E1 and right to the mirror in F2, which turns it up to F1. All three are yellow.' },
    ],
    conceptAnswersH: 'Back page answers',
    conceptAnswers: [
      '1. The straight beam goes by way of the mirrors in D5 and E5 and the beam splitter in E6 to the magenta crystal at C6, arriving from the right. The turned beam goes by way of the mirror in B3 and the beam splitter in B2 to the red crystals at B1 and A2. With only E5 put back, red is turned up at E5 and leaves the board, so C6 keeps only blue and goes dark; A2 and B1 stay lit.',
      '2. Only red, so both are dark. Red from F5 is turned up at the mirror in D5 and split at the beam splitter in D3: the straight beam goes by way of the mirror in D1 to C1, and the turned beam is turned up at the beam splitter in C3 to C2. With only D5 put back, C1 and F3 get green and red, which makes yellow, so they go dark; C2 (green only) and E6 (green and red) stay lit.',
      '3. Green from the left, blue from above. The light leaving to the right and the light leaving downward both carry green and blue. With only E5 put back, both colors are turned right at E5 and leave the board: A4 and A6 get nothing and go dark, and F4 stays lit. With only F3 put back, blue leaves the board at F3, so all three crystals get only green and go dark.',
      '4. Three: red going up (from E6), and green and red going right (both from D5). In the game nothing combines at E5, which has no crystal; they first combine on the yellow crystals at F3, E1 and F1. With only D5 put back, the three yellow crystals get only green and go dark, and C6 stays lit. The red turned left splits at the beam splitter in C5 and either stops at the source in A5 or leaves the board up column C, so it never reaches C6.',
    ],
  },
  ja: {
    "pageTitle": "光の混色中級：1本の光を複数の結晶に分け、2色を1つの道で送る学習プリント（印刷用）",
    "navLabel": "印刷用学習プリント：光の混色中級",
    "desc": "赤・緑・青の光をハーフミラーで分けたり集めたりして、黄・マゼンタ・シアンの結晶と1色の結晶をいっしょに灯す、第4章の4つの盤面を鉛筆で解く無料の印刷用学習プリントです。A Drivenの光のパズルゲームPRISMの盤面を使っています。白黒印刷対応、解答つき。",
    "level": "中学生",
    "meta": "中学生 · A4 2ページ＋解答1ページ · 用意するもの：鉛筆",
    "intro": [
      "「光の混色基礎」の次のプリントで、ピースを5回から6回回す第4章の4つの盤面を集めました。A4 1枚（表と裏の2ページ）と先生用の解答1枚です。表では、1本の緑で4つの結晶を受け持つ盤面、緑と青が1枚のハーフミラーで出会って3つのシアンの結晶へ向かう盤面、1本の赤が青といっしょにマゼンタの結晶を、ひとりで2つの赤い結晶を灯す盤面、赤と緑が交差したあと同じ道で3つの黄の結晶へ向かう盤面を解きます。裏では、1つの光源が種類のちがう結晶を灯すこと、色が1つ多いと結晶が消えること、2色がいっしょに1つの道を進むこと、空きマスで交差する光について考えます。",
      "白黒で印刷しても解けるように、光の色には図形がついています（赤△、緑□、青○）。結晶には受けるべき色の図形がすべてかかれていて、黄は△□、マゼンタは△○、シアンは□○です。",
      "光の混色は加法混色で、色光を足すほど目に入る光が増えます。絵の具やインクの混色は減法混色で、色ごとに光の一部を取りのぞくので、混ぜるほど残る光が減ります。この盤面は加法混色だけをあつかい、赤・緑・青をそれぞれあるかないかだけで数えます（光の強い弱いは考えません）。光の混色は中学校1年「光と音」につながる発展的な内容で、もとになる光の反射は小学校3年「光と音の性質」につながります。ハーフミラーは発展です。",
      "CC BY-NC 4.0で公開しています。出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に印刷・コピー・共有・改変できます。"
    ],
    "pdf": "学習プリントPDF（A4 2ページ）",
    "answersPdf": "解答PDF（A4 1ページ）",
    "print": "この画面を印刷する",
    "answersLink": "解答と解説を見る →",
    "worksheetLink": "← 学習プリントへ",
    "guideLink": "章ごとの原理をくわしく：先生向けガイド",
    "learnLink": "解説：光の混色",
    "kicker": "PRISM学習プリント · 光の混色中級",
    "title": "光の混色中級",
    "subtitle": "1本の光を複数の結晶へ、2色を1つの道で",
    "fields": [
      "名前",
      "年・組",
      "日付"
    ],
    "rulesH": "解き方",
    "rules": [
      "光源（小さな矢印のついた四角い箱）から、色のついた光が矢印の向きに出ます。光は何かに当たるまでまっすぐ進み、交差する光どうしはおたがいに影響しません。光源や結晶に当たった光はそこで終わります。",
      "鏡は光を90度曲げ、ハーフミラー（線が2本のピース）は光を同じ色の2本、まっすぐ進む光と曲がる光に分けます。鏡とハーフミラーは1回回すごとに時計回りに90度回ります。光源と結晶は動きません。",
      "このゲームでは、色が混ざるのは結晶の上だけです（赤＋緑＝黄、赤＋青＝マゼンタ、緑＋青＝シアン）。結晶（六角形）は、かかれた色とまったく同じ色の光が当たったときだけ灯ります。色が足りなくても、余分な色が当たっても灯りません。使わない光は盤面の外へ出てもかまいません。"
    ],
    "legendH": "記号",
    "legend": {
      "source": "光源",
      "mirror": "鏡",
      "splitter": "ハーフミラー",
      "crystal": "結晶",
      "r": "赤",
      "g": "緑",
      "b": "青"
    },
    "task": "回すピースを丸で囲み、光の道を鉛筆でかきましょう。ハーフミラーでは2本ともかき、2色が同じ道を進むところには両方の色を書きます。",
    "boards": [
      {
        "name": "1本の緑で4つの結晶",
        "goal": "緑の光（□）と赤い光（△）で、いちばん下の行の黄の結晶（△□）と3つの緑の結晶（□）をすべて灯しましょう。",
        "taps": "ピース5つを1回ずつ回せば解けます。",
        "hint": "3つのハーフミラーはどれも緑の光源の行（上から3行目）にあります。はじめの盤面では赤がC列の緑の結晶2つに当たり、どちらも消えています。赤が必要な結晶は1つだけです。"
      },
      {
        "name": "1枚のハーフミラーで出会う2色",
        "goal": "緑の光（□）と青い光（○）で、3つのシアンの結晶（□○）をすべて灯しましょう。1つはF列、2つはA列にあります。",
        "taps": "ピース5つを1回ずつ回せば解けます。",
        "hint": "はじめの盤面では右のシアンの結晶に緑だけが当たり、右上のすみから来る青はすぐ盤面の外へ出ます。2色を別々の道で左へ送る必要はありません。"
      },
      {
        "name": "1本の赤で3つの結晶",
        "goal": "赤い光（△）と青い光（○）で、いちばん下の行のマゼンタの結晶（△○）と、左上の2つの赤い結晶（△）を灯しましょう。",
        "taps": "ピース6つを1回ずつ回せば解けます。",
        "hint": "青ははじめの盤面からマゼンタの結晶に当たっています。1本の赤で3つの結晶をすべて満たすので、まず赤が最初に当たるハーフミラーで分かれた2本の行き先を決めましょう。"
      },
      {
        "name": "交差してから、いっしょに",
        "goal": "緑の光（□）と赤い光（△）で、右上の3つの黄の結晶（△□）と、いちばん下の行の緑の結晶（□）を灯しましょう。",
        "taps": "ピース6つを1回ずつ回せば解けます。",
        "hint": "緑の結晶ははじめから灯っているので、赤が入らないようにします。解けた盤面では、3つの黄の結晶はどれも下から光を受けます。赤と緑が1つの道に合流するところを探しましょう。"
      }
    ],
    "answerLine": "回したマス",
    "extraTag": "発展",
    "appNote": "PRISMアプリの103、111、117、125面です。第4章「混色」の盤面です。",
    "page2H": "光の混色、もう一歩",
    "page2Note": "はじめの盤面は何も回す前の盤面、解けた盤面は表の答えのとおりにすべて回した盤面です。",
    "concepts": [
      {
        "h": "1つの光源で2種類の結晶を",
        "body": "1色の光をハーフミラーで分けると、1本はその色だけがほしい結晶をひとりで灯し、もう1本はほかの光源の光と組んで混色の結晶を灯せます。同じ赤が、ある結晶ではそのまま使われ、別の結晶では青の相手になります。",
        "q": "解けた3番の盤面で、赤はD3のハーフミラーで2本に分かれます。それぞれどのピースを通り、どの結晶に当たりますか？",
        "q2": "解けた3番の盤面で、E5の鏡だけをはじめの形にもどすと、消える結晶はどれですか？その結晶には何色が残りますか？",
        "lines": 6
      },
      {
        "h": "色が1つ多くても消える",
        "body": "結晶は、かかれた色が「入っていれば」灯るのではなく、「その色だけ」が当たったときに灯ります。緑の結晶に赤が混ざると黄になり、緑ではなくなります。マゼンタの結晶に緑が入っても消えます。光を送る場所と同じくらい、光を行かせない場所も大切です。",
        "q": "はじめの1番の盤面で、C1とC2の緑の結晶にはどの色が当たっていますか？その光はどの光源から、どのピースを通って来ますか？",
        "q2": "解けた1番の盤面で、D5の鏡だけをはじめの形にもどすと、C1、C2、F3、E6の結晶はそれぞれどの色を受け、どれが灯りますか？",
        "lines": 6
      },
      {
        "h": "2色が1つの道をいっしょに進む",
        "body": "ちがう側から来た2色が1枚のハーフミラーに当たると、一方の色のまっすぐ進む光と、もう一方の色の曲がる光が同じ向きに出ることがあります。ゲームの盤面ではそのあと2色が並んで進むので、道の先の結晶は2色をいっぺんに受けるか、いっぺんに失います。",
        "q": "解けた2番の盤面で、緑と青はE4のハーフミラーにそれぞれどちらから当たりますか？E4から右（F4）へ出る光と下（E5）へ出る光には、それぞれどの色が入っていますか？",
        "q2": "解けた2番の盤面で、E5のハーフミラーだけをはじめの形にもどすと、3つの結晶はそれぞれどうなりますか？F3の鏡だけをもどしたときとどうちがいますか？",
        "lines": 6
      },
      {
        "h": "交差してもそのまま通りぬける",
        "extra": true,
        "body": "空きマスで2本の光が交差しても、色も向きも変わりません。実際の光も交差してそのまま進みますが、赤と緑が重なるところに白い紙を置くと、そこは黄に見えます。ゲームでは結晶に当たった光だけを色として数えます。",
        "q": "解けた4番の盤面で、空きマスE5を通る光をすべて書きましょう。それぞれ何色で、どちらへ進みますか？これらの色が初めて混ざるのはどこですか？",
        "q2": "解けた4番の盤面で、D5のハーフミラーだけをはじめの形にもどすと、3つの黄の結晶とC6の緑の結晶にはそれぞれ何が当たりますか？左へ曲がった赤はどこへ行きますか？",
        "lines": 6
      }
    ],
    "qrH": "アプリなしでやってみる",
    "qrBody": "スマートフォンのカメラで読み取ると、ブラウザで「今日の光パズル」を解けます。毎日3つの盤面が新しく出て、色を混ぜる盤面も出てきます。",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "光の混色は中学校1年「光と音」につながる発展的な内容で、もとになる光の反射は小学校3年「光と音の性質」につながります。ハーフミラーは発展です。",
    "license": "CC BY-NC 4.0：出典（PRISM、A Driven）を示せば、営利目的でないかぎり自由に共有・改変できます。",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "解答と解説",
    "answersKicker": "先生用",
    "beamLegendH": "解答図の光",
    "beamLegend": {
      "r": "赤",
      "g": "緑",
      "b": "青",
      "tap": "回す回数"
    },
    "answers": [
      {
        "taps": "C3、D3、E3のハーフミラーとD5、D6の鏡を1回ずつ回します。D1の鏡はそのままです。",
        "path": "A3から出た緑は、C3のハーフミラーで上へ曲がってC2の結晶に、D3のハーフミラーで上へ曲がりD1の鏡を通ってC1に、E3のハーフミラーをまっすぐ進んでF3に当たります。E3で下へ曲がった光はE4、E5を通ってE6に当たります。F5から出た赤はE5（下りる緑と交差）を通り、D5の鏡で下へ、D6の鏡で右へ曲がってE6に左から当たり、緑と混ざって黄になります。はじめの盤面では、赤がD5で上へ曲がってC1とC2に当たっていました。"
      },
      {
        "taps": "F3の鏡、E4のハーフミラー、A5の鏡、C5とE5のハーフミラーを1回ずつ回します。C4、D4、E3の鏡はそのままです。",
        "path": "D6から出た緑はD4で曲がってE4のハーフミラーに左から、F1から出た青はF3とE3で曲がってE4に上から当たります。2色はいっしょにE4から右のF4へ、またいっしょに下のE5のハーフミラーへ進み、まっすぐ進んだ光は盤面の外へ出ます。左へ曲がった光はD5を通ってC5で分かれ、A6（A5の鏡を通って）とA4（C4の鏡を通って）に当たります。3つとも緑と青を受けてシアンです。"
      },
      {
        "taps": "B2のハーフミラー、B3の鏡、D3のハーフミラー、D5とE5の鏡、E6のハーフミラーを1回ずつ回します。そのままのピースはありません。",
        "path": "A6から出た青は、はじめの盤面からC6のマゼンタの結晶に左から当たっています。D1から出た赤はD3のハーフミラーで2本に分かれます。まっすぐ進んだ光はD5の鏡で右へ、E5の鏡で下へ曲がり、E6のハーフミラーで曲がった光がD6を通ってC6に右から当たってマゼンタになります（まっすぐ進んだ光は盤面の外へ）。D3で左へ曲がった光はC3を通り、B3の鏡で上へ曲がってB2のハーフミラーで分かれ、B1とA2の赤い結晶に当たります。"
      },
      {
        "taps": "E2のハーフミラー、D4とE4の鏡、F4とD5のハーフミラー、F5の鏡を1回ずつ回します。C5のハーフミラーとF2の鏡はそのままです。",
        "path": "A5から出た緑はC5のハーフミラーで下へ曲がってC6の緑の結晶に当たり、まっすぐ進んだ光はD5とE5を通ってF5の鏡で上へ曲がります。E6から出た赤はE5を通り、E4で左へ、D4で下へ曲がり、D5で右へ曲がった光がE5を通ってF5で同じく上へ曲がります。D5から下へ行く光は盤面の外へ出ます。F5からは2色がいっしょにF4で分かれ、まっすぐF3へ、左へ曲がってE4から上のE2のハーフミラーへ進み、まっすぐE1へ、右へ曲がってF2の鏡で上へ曲がりF1に当たります。3つとも黄です。"
      }
    ],
    "conceptAnswersH": "裏面の答え",
    "conceptAnswers": [
      "1. まっすぐ進んだ光はD5、E5の鏡とE6のハーフミラーを通って、C6のマゼンタの結晶に右から当たります。曲がった光はB3の鏡とB2のハーフミラーを通って、B1とA2の赤い結晶に当たります。E5だけをもどすと、赤はE5で上へ曲がって盤面の外へ出るので、C6は青だけになって消えます。A2とB1は灯ったままです。",
      "2. 赤だけが当たり、どちらも消えています。F5から出た赤はD5の鏡で上へ曲がり、D3のハーフミラーで分かれます。まっすぐ進んだ光はD1の鏡を通ってC1へ、曲がった光はC3のハーフミラーで上へ曲がってC2へ行きます。D5だけをもどすと、C1とF3は緑と赤を受けて黄になり消えます。C2（緑だけ）とE6（緑と赤）は灯ったままです。",
      "3. 緑は左から、青は上から当たります。右へ出る光にも下へ出る光にも、緑と青の両方が入っています。E5だけをもどすと、2色はE5で右へ曲がって盤面の外へ出るので、A4とA6は何も受けずに消え、F4は灯ったままです。F3だけをもどすと、青がF3で盤面の外へ出るので、3つの結晶はどれも緑だけを受けて消えます。",
      "4. 3本です。上へ進む赤（E6から）と、右へ進む緑と赤（どちらもD5から）です。ゲームでは結晶のないE5では何も混ざらず、F3、E1、F1の黄の結晶で初めて混ざります。D5だけをもどすと、3つの黄の結晶は緑だけを受けて消え、C6は灯ったままです。左へ曲がった赤はC5のハーフミラーで分かれ、A5の光源で止まるか、C列を上って盤面の外へ出るので、C6には届きません。"
    ]
  },
  'zh-Hans': {
    "pageTitle": "色光混合中级：把一束光分给多个结晶、让两种颜色走同一条路的学习单（可打印）",
    "navLabel": "可打印学习单：色光混合中级",
    "desc": "在第 4 章的 4 个盘面上，用半透镜把红、绿、蓝光分开又汇合，同时点亮黄、品红、青色结晶和单色结晶，用铅笔来解，免费可打印。使用 A Driven 的光线解谜游戏 PRISM 的盘面。适合黑白打印，附答案。",
    "level": "初中",
    "meta": "初中 · A4 2 页 + 答案 1 页 · 准备：铅笔",
    "intro": [
      "这是“色光混合基础”的下一份，收集了第 4 章中要转动五到六次的 4 个盘面。包括一张 A4（正反 2 页）和一页给老师用的答案。正面要解：一束绿光负责 4 个结晶的盘面，绿光和蓝光在同一片半透镜相遇、再去 3 个青色结晶的盘面，一束红光既和蓝光一起点亮品红色结晶、又独自点亮 2 个红色结晶的盘面，以及红光和绿光先交叉、再沿同一条路去 3 个黄色结晶的盘面。反面思考一个光源点亮不同种类的结晶、多来一种颜色使结晶熄灭、两种颜色同走一条路，以及在空格交叉的光。",
      "黑白打印也能做：每种颜色的光都带有图形（红 △、绿 □、蓝 ○）。结晶里画着它需要的所有颜色的图形：黄色是 △□，品红色是 △○，青色是 □○。",
      "色光混合是加法混色：多加一种色光，进入眼睛的光就更多。颜料或墨水的混合是减法混色：每种颜色都会滤掉一部分光，混得越多，剩下的光越少。这些盘面只用加法混色，并把红、绿、蓝各自只当成“有”或“没有”（不分光的强弱）。色光混合对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；它所依据的光的反射，对应小学科学“光”的内容。半透镜是拓展内容。",
      "以 CC BY-NC 4.0 发布。注明出处（PRISM，A Driven）即可在非商业用途下自由打印、复印、分享和改编。"
    ],
    "pdf": "学习单 PDF（A4 2 页）",
    "answersPdf": "答案 PDF（A4 1 页）",
    "print": "打印本页",
    "answersLink": "查看答案与讲解 →",
    "worksheetLink": "← 返回学习单",
    "guideLink": "各章原理详解：教师指南",
    "learnLink": "概念讲解：色光的混合",
    "kicker": "PRISM 学习单 · 色光混合中级",
    "title": "色光混合中级",
    "subtitle": "一束光分给多个结晶，两种颜色走同一条路",
    "fields": [
      "姓名",
      "班级",
      "日期"
    ],
    "rulesH": "玩法",
    "rules": [
      "有颜色的光从光源（带小箭头的方形盒子）沿箭头方向射出。光在碰到东西之前一直沿直线前进，交叉的光束互不影响。照到光源或结晶的光就停在那里。",
      "镜子把光转 90 度；半透镜（画有两条线的零件）把光分成颜色相同的两束：一束直走，一束转弯。镜子和半透镜每转一次，就顺时针转 90 度。光源和结晶不能动。",
      "在这个游戏里，颜色只在结晶上合在一起（红＋绿＝黄，红＋蓝＝品红，绿＋蓝＝青）。结晶（六边形）只有照到和里面所画颜色完全相同的光才会亮。颜色不够，或多照到别的颜色，都不会亮。用不上的光射出盘面也没关系。"
    ],
    "legendH": "图例",
    "legend": {
      "source": "光源",
      "mirror": "镜子",
      "splitter": "半透镜",
      "crystal": "结晶",
      "r": "红",
      "g": "绿",
      "b": "蓝"
    },
    "task": "圈出要转动的零件，再用铅笔画出光路。在半透镜两束都要画；两种颜色走同一条路时，两种颜色都要标出。",
    "boards": [
      {
        "name": "一束绿光，四个结晶",
        "goal": "用绿光（□）和红光（△）点亮最下面一行的黄色结晶（△□）和全部 3 个绿色结晶（□）。",
        "taps": "5 个零件各转 1 次即可。",
        "hint": "三片半透镜都在绿色光源所在的行（从上往下第三行）。原来的盘面上，红光照到 C 列的两个绿色结晶，两个都不亮。只有一个结晶需要红光。"
      },
      {
        "name": "两种颜色在一片半透镜相遇",
        "goal": "用绿光（□）和蓝光（○）点亮全部 3 个青色结晶（□○），1 个在 F 列，2 个在 A 列。",
        "taps": "5 个零件各转 1 次即可。",
        "hint": "原来的盘面上，右边的青色结晶只照到绿光，从右上角来的蓝光很快射出盘面。两种颜色不必分开走到左边。"
      },
      {
        "name": "一束红光，三个结晶",
        "goal": "用红光（△）和蓝光（○）点亮最下面一行的品红色结晶（△○）和左上方的 2 个红色结晶（△）。",
        "taps": "6 个零件各转 1 次即可。",
        "hint": "蓝光从原来的盘面起就照到品红色结晶。要用一束红光填满 3 个结晶，先决定红光遇到的第一片半透镜分出的两束各去哪里。"
      },
      {
        "name": "先交叉，再同行",
        "goal": "用绿光（□）和红光（△）点亮右上方的 3 个黄色结晶（△□）和最下面一行的绿色结晶（□）。",
        "taps": "6 个零件各转 1 次即可。",
        "hint": "绿色结晶在原来的盘面上就亮着，所以别让红光进去。解开的盘面上，3 个黄色结晶都从下面得到光。找一找红光和绿光汇入同一条路的地方。"
      }
    ],
    "answerLine": "转动的格子",
    "extraTag": "拓展",
    "appNote": "PRISM 应用中的第 103、111、117、125 关，属于第 4 章“混色”。",
    "page2H": "色光混合，再进一步",
    "page2Note": "原来的盘面是什么都还没转的盘面，解开的盘面是按正面答案全部转好的盘面。",
    "concepts": [
      {
        "h": "一个光源点亮两种结晶",
        "body": "用半透镜把一种颜色的光分开后，一束可以独自点亮只要这种颜色的结晶，另一束可以和别的光源的光配对，点亮混合色的结晶。同样的红光，在一处单独起作用，在另一处成为蓝光的搭档。",
        "q": "解开的第 3 题中，红光在 D3 的半透镜分成两束。每一束经过哪些零件，照到哪些结晶？",
        "q2": "解开的第 3 题中，如果只把 E5 的镜子转回原来的形状，哪个结晶会熄灭？上面还剩什么颜色？",
        "lines": 6
      },
      {
        "h": "多一种颜色也不亮",
        "body": "结晶不是“包含”所画颜色就会亮，而是“只”照到这些颜色才会亮。红光混进绿色结晶会变成黄色，就不是绿色了；绿光照进品红色结晶也会让它熄灭。光不该去的地方，和光要去的地方一样重要。",
        "q": "原来的第 1 题中，C1 和 C2 的绿色结晶照到什么颜色？这束光从哪个光源出发，经过哪些零件？",
        "q2": "解开的第 1 题中，如果只把 D5 的镜子转回原来的形状，C1、C2、F3、E6 的结晶各照到什么颜色？哪些会亮？",
        "lines": 6
      },
      {
        "h": "两种颜色走同一条路",
        "body": "两种颜色从不同方向照到同一片半透镜时，一种颜色直走的一束和另一种颜色转弯的一束可能朝同一个方向射出。在游戏盘面上，它们之后并排前进，所以路尽头的结晶会同时得到或同时失去两种颜色。",
        "q": "解开的第 2 题中，绿光和蓝光各从哪边照到 E4 的半透镜？从 E4 向右（往 F4）和向下（往 E5）射出的光各含有什么颜色？",
        "q2": "解开的第 2 题中，如果只把 E5 的半透镜转回原来的形状，3 个结晶各会怎样？和只把 F3 的镜子转回去时有什么不同？",
        "lines": 6
      },
      {
        "h": "交叉的光直接穿过",
        "extra": true,
        "body": "两束光在空格交叉，颜色和方向都不会改变。真实的光交叉后也不会改变，但在红光和绿光重叠的地方放一张白纸，那里看起来是黄色。游戏只把照到结晶的光算作颜色。",
        "q": "解开的第 4 题中，写出经过空格 E5 的所有光束。各是什么颜色、朝哪个方向？这些颜色最先在哪里合在一起？",
        "q2": "解开的第 4 题中，如果只把 D5 的半透镜转回原来的形状，3 个黄色结晶和 C6 的绿色结晶各照到什么？向左转的红光去了哪里？",
        "lines": 6
      }
    ],
    "qrH": "不用应用也能玩",
    "qrBody": "用手机相机扫一扫，就能在浏览器里玩“每日光线谜题”。每天更新三个盘面，其中也有要混合颜色的盘面。",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "对应初中物理八年级“光现象”中色光的三原色和色光混合的内容；它所依据的光的反射，对应小学科学“光”的内容。半透镜是拓展内容。",
    "license": "CC BY-NC 4.0：注明出处（PRISM，A Driven）即可在非商业用途下自由分享和改编。",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "答案与讲解",
    "answersKicker": "教师用",
    "beamLegendH": "答案图中的光",
    "beamLegend": {
      "r": "红",
      "g": "绿",
      "b": "蓝",
      "tap": "转动次数"
    },
    "answers": [
      {
        "taps": "把 C3、D3、E3 的半透镜和 D5、D6 的镜子各转 1 次。D1 的镜子不动。",
        "path": "从 A3 出发的绿光在 C3 的半透镜向上转，照到 C2 的结晶；在 D3 的半透镜向上转，经过 D1 的镜子照到 C1；在 E3 的半透镜直走照到 F3，向下转的一束经过 E4、E5 照到 E6。从 F5 出发的红光经过 E5（和向下的绿光交叉），在 D5 的镜子向下转，在 D6 的镜子向右转，从左边照到 E6，和绿光合成黄色。原来的盘面上，红光在 D5 向上转，照到了 C1 和 C2。"
      },
      {
        "taps": "把 F3 的镜子、E4 的半透镜、A5 的镜子、C5 和 E5 的半透镜各转 1 次。C4、D4、E3 的镜子不动。",
        "path": "从 D6 出发的绿光在 D4 转弯，从左边照到 E4 的半透镜；从 F1 出发的蓝光在 F3 和 E3 转弯，从上面照到 E4。两种颜色一起从 E4 向右到 F4，又一起向下到 E5 的半透镜，直走的光射出盘面。向左转的光经过 D5，在 C5 分开，照到 A6（经过 A5 的镜子）和 A4（经过 C4 的镜子）。3 个都照到绿光和蓝光：青色。"
      },
      {
        "taps": "把 B2 的半透镜、B3 的镜子、D3 的半透镜、D5 和 E5 的镜子、E6 的半透镜各转 1 次。没有不动的零件。",
        "path": "从 A6 出发的蓝光，从原来的盘面起就从左边照到 C6 的品红色结晶。从 D1 出发的红光在 D3 的半透镜分成两束。直走的一束在 D5 的镜子向右转，在 E5 的镜子向下转；在 E6 的半透镜转弯的一束经过 D6，从右边照到 C6，成为品红色（直走的一束射出盘面）。在 D3 向左转的一束经过 C3，在 B3 的镜子向上转，在 B2 的半透镜分开，照到 B1 和 A2 的红色结晶。"
      },
      {
        "taps": "把 E2 的半透镜、D4 和 E4 的镜子、F4 和 D5 的半透镜、F5 的镜子各转 1 次。C5 的半透镜和 F2 的镜子不动。",
        "path": "从 A5 出发的绿光在 C5 的半透镜向下转，照到 C6 的绿色结晶；直走的一束穿过 D5 和 E5，在 F5 的镜子向上转。从 E6 出发的红光经过 E5，在 E4 向左转，在 D4 向下转；在 D5 向右转的一束经过 E5，也在 F5 向上转。从 D5 向下的光射出盘面。从 F5 起两种颜色一起在 F4 分开：直走到 F3；向左到 E4，向上到 E2 的半透镜，再直走到 E1，向右到 F2 的镜子，向上转照到 F1。3 个都是黄色。"
      }
    ],
    "conceptAnswersH": "反面答案",
    "conceptAnswers": [
      "1. 直走的一束经过 D5、E5 的镜子和 E6 的半透镜，从右边照到 C6 的品红色结晶。转弯的一束经过 B3 的镜子和 B2 的半透镜，照到 B1 和 A2 的红色结晶。只把 E5 转回去，红光在 E5 向上转射出盘面，C6 只剩蓝光而熄灭；A2 和 B1 继续亮着。",
      "2. 只照到红光，所以都不亮。从 F5 出发的红光在 D5 的镜子向上转，在 D3 的半透镜分开：直走的一束经过 D1 的镜子到 C1，转弯的一束在 C3 的半透镜向上转到 C2。只把 D5 转回去，C1 和 F3 照到绿光和红光，成为黄色而熄灭；C2（只有绿光）和 E6（绿光和红光）继续亮着。",
      "3. 绿光从左边，蓝光从上面。向右和向下射出的光都同时含有绿光和蓝光。只把 E5 转回去，两种颜色在 E5 向右转射出盘面：A4 和 A6 什么都照不到而熄灭，F4 继续亮着。只把 F3 转回去，蓝光在 F3 射出盘面，3 个结晶都只照到绿光而熄灭。",
      "4. 3 束：向上的红光（来自 E6），以及向右的绿光和红光（都来自 D5）。在游戏里，没有结晶的 E5 不会合成颜色；它们最先在 F3、E1、F1 的黄色结晶合在一起。只把 D5 转回去，3 个黄色结晶只照到绿光而熄灭，C6 继续亮着。向左转的红光在 C5 的半透镜分开，不是停在 A5 的光源，就是沿 C 列向上射出盘面，所以照不到 C6。"
    ]
  },
  es: {
    "pageTitle": "Práctica de mezcla de luces: ficha imprimible para repartir un haz entre varios cristales y llevar dos colores por un mismo camino",
    "navLabel": "Ficha imprimible: Práctica de mezcla de luces",
    "desc": "Ficha imprimible gratuita con cuatro tableros del capítulo 4 de PRISM, el juego de puzles de luz de A Driven, en los que la luz roja, verde y azul se divide y se junta para encender cristales amarillos, magenta y cian junto a cristales de un solo color. Para imprimir en blanco y negro, con solucionario.",
    "level": "ESO",
    "meta": "ESO · 2 páginas A4 + solucionario de 1 página · Material: un lápiz",
    "intro": [
      "El paso siguiente a «Mezcla de luces básica»: cuatro tableros del capítulo 4 en los que hay que girar piezas cinco o seis veces. Tiene una hoja A4 (2 caras) para el alumnado y un solucionario de una página para el profesorado. En el anverso, un solo haz verde tiene que servir a cuatro cristales; el verde y el azul se encuentran en un espejo semitransparente camino de tres cristales cian; un único haz rojo se une al azul en un cristal magenta y enciende por sí solo dos cristales rojos; y el rojo y el verde se cruzan antes de compartir camino hacia tres cristales amarillos. En el reverso se estudia una fuente que enciende dos tipos de cristal, un cristal que se apaga porque le llega un color de más, dos colores que recorren juntos un camino y haces que se cruzan en una casilla vacía.",
      "Se puede resolver en blanco y negro: cada color de luz lleva una forma (rojo △, verde □, azul ○). Cada cristal muestra las formas de todos los colores que necesita: el amarillo es △□, el magenta △○ y el cian □○.",
      "Mezclar luces es aditivo: una segunda luz de color lleva más luz al ojo. Mezclar pinturas o tintas es sustractivo: cada color filtra parte de la luz, y cuanto más se mezcla, menos luz queda. Estos tableros solo usan la mezcla aditiva y tratan el rojo, el verde y el azul como encendidos o apagados, sin luz fuerte ni débil. La mezcla de luces se relaciona con «la luz y sus propiedades» de 5.º y 6.º de primaria (Conocimiento del Medio Natural, Social y Cultural) y con Física y Química de ESO. Los espejos semitransparentes son un tema de ampliación.",
      "Publicada con licencia CC BY-NC 4.0: puedes imprimirla, copiarla, compartirla y adaptarla libremente sin fines comerciales, citando la fuente (PRISM, A Driven)."
    ],
    "pdf": "Ficha en PDF (2 páginas A4)",
    "answersPdf": "Solucionario en PDF (1 página A4)",
    "print": "Imprimir esta página",
    "answersLink": "Ver soluciones y explicaciones →",
    "worksheetLink": "← Volver a la ficha",
    "guideLink": "Cada principio con más detalle: guía para docentes",
    "learnLink": "Concepto: la mezcla de luces de colores",
    "kicker": "Ficha PRISM · Práctica de mezcla de luces",
    "title": "Práctica de mezcla de luces",
    "subtitle": "Un haz para varios cristales, dos colores por un camino",
    "fields": [
      "Nombre",
      "Curso",
      "Fecha"
    ],
    "rulesH": "Cómo se juega",
    "rules": [
      "La luz de color sale de cada fuente (el cuadrado con una flechita) en la dirección de la flecha y sigue recta hasta que choca con algo. Los haces que se cruzan no se afectan. La luz que llega a una fuente o a un cristal termina ahí.",
      "Un espejo desvía la luz 90°. Un espejo semitransparente (la pieza de dos líneas) da dos haces del mismo color: uno sigue recto y el otro se desvía. Cada toque gira un espejo o un espejo semitransparente 90° en el sentido de las agujas del reloj. Fuentes y cristales no se mueven.",
      "En este juego, los colores solo se combinan en un cristal (rojo + verde = amarillo, rojo + azul = magenta, verde + azul = cian). Un cristal (hexágono) solo se enciende si le llegan exactamente los colores dibujados dentro. Si falta un color o sobra otro, sigue apagado. La luz que no necesitas puede salir del tablero."
    ],
    "legendH": "Símbolos",
    "legend": {
      "source": "Fuente de luz",
      "mirror": "Espejo",
      "splitter": "Espejo semitransparente",
      "crystal": "Cristal",
      "r": "rojo",
      "g": "verde",
      "b": "azul"
    },
    "task": "Rodea las piezas que hay que girar y dibuja a lápiz la luz, con los dos haces en cada espejo semitransparente. Donde dos colores comparten camino, anota los dos.",
    "boards": [
      {
        "name": "Un haz verde, cuatro cristales",
        "goal": "Usa la luz verde (□) y la roja (△) para encender el cristal amarillo (△□) de la fila de abajo y los tres cristales verdes (□).",
        "taps": "Gira cinco piezas una vez cada una.",
        "hint": "Los tres espejos semitransparentes están en la fila de la fuente verde (la tercera desde arriba). En el tablero inicial, el rojo llega a los dos cristales verdes de la columna C, así que los dos están apagados. El rojo solo hace falta en un cristal."
      },
      {
        "name": "Dos colores, un espejo semitransparente",
        "goal": "Usa la luz verde (□) y la azul (○) para encender los tres cristales cian (□○), uno en la columna F y dos en la columna A.",
        "taps": "Gira cinco piezas una vez cada una.",
        "hint": "En el tablero inicial, al cristal cian de la derecha solo llega el verde, y el azul que baja desde la esquina superior derecha pronto sale del tablero. Los dos colores no necesitan caminos separados hacia la izquierda."
      },
      {
        "name": "Un haz rojo, tres cristales",
        "goal": "Usa la luz roja (△) y la azul (○) para encender el cristal magenta (△○) de la fila de abajo y los dos cristales rojos (△) de arriba a la izquierda.",
        "taps": "Gira seis piezas una vez cada una.",
        "hint": "El azul ya llega al cristal magenta en el tablero inicial. Un solo haz rojo tiene que llenar los tres cristales: decide primero adónde va cada haz que sale del primer espejo semitransparente del camino del rojo."
      },
      {
        "name": "Se cruzan y luego van juntos",
        "goal": "Usa la luz verde (□) y la roja (△) para encender los tres cristales amarillos (△□) de arriba a la derecha y el cristal verde (□) de la fila de abajo.",
        "taps": "Gira seis piezas una vez cada una.",
        "hint": "El cristal verde ya está encendido en el tablero inicial, así que el rojo no debe llegar a él. En el tablero resuelto, los tres cristales amarillos reciben la luz desde abajo. Busca dónde se unen el rojo y el verde en un mismo camino."
      }
    ],
    "answerLine": "Casillas giradas",
    "extraTag": "Ampliación",
    "appNote": "Son los niveles 103, 111, 117 y 125 de la app PRISM, del capítulo 4, «Mix» (mezclar).",
    "page2H": "Mezcla de luces, un paso más",
    "page2Note": "Tablero inicial = antes de girar nada. Tablero resuelto = con todas las piezas giradas como en la solución del anverso.",
    "concepts": [
      {
        "h": "Una fuente, dos tipos de cristal",
        "body": "Cuando un espejo semitransparente divide un haz de color, una rama puede encender un cristal que solo quiere ese color, y la otra unirse a la luz de otra fuente en un cristal de color mezclado. El mismo rojo trabaja solo en un sitio y como pareja del azul en otro.",
        "q": "En el tablero 3 resuelto, el rojo se divide en el espejo semitransparente D3. ¿Por qué piezas pasa cada haz y a qué cristales llega?",
        "q2": "En el tablero 3 resuelto, si solo devuelves el espejo E5 a su forma inicial, ¿qué cristal se apaga y qué color le queda?",
        "lines": 6
      },
      {
        "h": "Un color de más",
        "body": "No basta con recibir sus colores: un cristal solo se enciende si recibe exactamente esos colores. Si el rojo se cuela en un cristal verde, da amarillo, que no es verde; el verde en un cristal magenta también lo apaga. Importa tanto adónde no debe ir la luz como adónde debe ir.",
        "q": "En el tablero 1 inicial, ¿qué color llega a los cristales verdes C1 y C2? ¿Desde qué fuente y por qué piezas?",
        "q2": "En el tablero 1 resuelto, si solo devuelves el espejo D5 a su forma inicial, ¿qué colores reciben los cristales C1, C2, F3 y E6, y cuáles se encienden?",
        "lines": 6
      },
      {
        "h": "Dos colores comparten camino",
        "body": "Cuando dos colores llegan a un espejo semitransparente por lados distintos, el haz recto de uno y el haz desviado del otro pueden salir en la misma dirección. En el tablero viajan entonces juntos, así que un cristal al final del camino gana o pierde los dos colores a la vez.",
        "q": "En el tablero 2 resuelto, ¿por qué lado llegan el verde y el azul al espejo semitransparente E4? ¿Qué colores salen de E4 hacia la derecha (hacia F4) y hacia abajo (hacia E5)?",
        "q2": "En el tablero 2 resuelto, si solo devuelves el espejo semitransparente E5 a su forma inicial, ¿qué les pasa a los tres cristales? ¿En qué se diferencia de devolver solo el espejo F3?",
        "lines": 6
      },
      {
        "h": "Los haces que se cruzan siguen de largo",
        "extra": true,
        "body": "Dos haces que se cruzan en una casilla vacía no cambian ni de color ni de dirección. Los haces reales también se cruzan sin cambiar, pero un papel blanco puesto donde se superponen el rojo y el verde se ve amarillo. Para el juego, solo vale el color de la luz que llega a un cristal.",
        "q": "En el tablero 4 resuelto, anota todos los haces que pasan por la casilla vacía E5. ¿De qué color es cada uno y hacia dónde va? ¿Dónde se combinan estos colores por primera vez?",
        "q2": "En el tablero 4 resuelto, si solo devuelves el espejo semitransparente D5 a su forma inicial, ¿qué llega a los tres cristales amarillos y al cristal verde C6? ¿Adónde va el rojo desviado a la izquierda?",
        "lines": 6
      }
    ],
    "qrH": "Pruébalo sin la app",
    "qrBody": "Escanéalo con la cámara del móvil para jugar en el navegador al puzle de luz del día, tres tableros nuevos cada día. Algunos piden mezclar colores.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "La mezcla de luces se relaciona con «la luz y sus propiedades» de primaria y con Física y Química de ESO. Los espejos semitransparentes son ampliación.",
    "license": "CC BY-NC 4.0: puedes compartirla y adaptarla sin fines comerciales, citando a PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Soluciones y explicaciones",
    "answersKicker": "Para docentes",
    "beamLegendH": "La luz en los dibujos de solución",
    "beamLegend": {
      "r": "rojo",
      "g": "verde",
      "b": "azul",
      "tap": "número de toques"
    },
    "answers": [
      {
        "taps": "Gira una vez cada uno: los espejos semitransparentes C3, D3 y E3 y los espejos D5 y D6. Deja como está el espejo D1.",
        "path": "El verde de A3 sube en el espejo semitransparente C3 hasta el cristal C2, sube en el espejo semitransparente D3 y, por el espejo D1, llega a C1. En el espejo semitransparente E3 sigue recto hasta F3, y su haz desviado baja por E4 y E5 hasta E6. El rojo de F5 pasa por E5 (cruzándose con el verde que baja), baja en el espejo D5, gira a la derecha en el espejo D6 y llega a E6 por la izquierda, donde se junta con el verde para dar amarillo. En el tablero inicial, el rojo subía en D5 y llegaba a C1 y C2."
      },
      {
        "taps": "Gira una vez cada uno: el espejo F3, el espejo semitransparente E4, el espejo A5 y los espejos semitransparentes C5 y E5. Deja como están los espejos C4, D4 y E3.",
        "path": "El verde de D6, desviado en D4, entra en el espejo semitransparente E4 por la izquierda; el azul de F1, desviado en F3 y E3, entra por arriba. Los dos colores salen juntos de E4 hacia F4, y juntos hacia abajo hasta el espejo semitransparente E5, donde los haces rectos salen del tablero. Los haces desviados a la izquierda pasan por D5 y se dividen en C5 hacia A6 (por el espejo A5) y A4 (por el espejo C4). Los tres reciben verde y azul: cian."
      },
      {
        "taps": "Gira una vez cada uno: los espejos semitransparentes B2, D3 y E6 y los espejos B3, D5 y E5. No queda ninguna pieza sin girar.",
        "path": "El azul de A6 llega al cristal magenta C6 por la izquierda desde el tablero inicial. El rojo de D1 se divide en el espejo semitransparente D3. El haz recto gira a la derecha en el espejo D5 y baja en el espejo E5; en el espejo semitransparente E6, su haz desviado pasa por D6 y llega a C6 por la derecha, formando magenta (el recto sale del tablero). El haz desviado a la izquierda en D3 pasa por C3, sube en el espejo B3 y se divide en el espejo semitransparente B2, que lo lleva a los cristales rojos B1 y A2."
      },
      {
        "taps": "Gira una vez cada uno: los espejos semitransparentes E2, F4 y D5 y los espejos D4, E4 y F5. Deja como están el espejo semitransparente C5 y el espejo F2.",
        "path": "El verde de A5 baja en el espejo semitransparente C5 hasta el cristal verde C6; su haz recto atraviesa D5 y E5 y sube en el espejo F5. El rojo de E6 pasa por E5, gira a la izquierda en E4 y baja en D4; en D5, su haz desviado a la derecha pasa por E5 y también sube en F5. Los haces que bajan desde D5 salen del tablero. Desde F5, los dos colores se dividen en F4: recto hasta F3, y a la izquierda hasta E4, que los sube al espejo semitransparente E2; de ahí, recto hasta E1 y a la derecha hasta el espejo F2, que los sube a F1. Los tres son amarillos."
      }
    ],
    "conceptAnswersH": "Respuestas del reverso",
    "conceptAnswers": [
      "1. El haz recto pasa por los espejos D5 y E5 y el espejo semitransparente E6 hasta el cristal magenta C6, al que llega por la derecha. El haz desviado pasa por el espejo B3 y el espejo semitransparente B2 hasta los cristales rojos B1 y A2. Si solo devuelves E5, el rojo sube en E5 y sale del tablero, así que a C6 solo le queda el azul y se apaga; A2 y B1 siguen encendidos.",
      "2. Solo rojo, así que los dos están apagados. El rojo de F5 sube en el espejo D5 y se divide en el espejo semitransparente D3: el haz recto pasa por el espejo D1 hasta C1, y el desviado sube en el espejo semitransparente C3 hasta C2. Si solo devuelves D5, C1 y F3 reciben verde y rojo, que dan amarillo, y se apagan; C2 (solo verde) y E6 (verde y rojo) siguen encendidos.",
      "3. El verde por la izquierda, el azul por arriba. La luz que sale hacia la derecha y la que sale hacia abajo llevan verde y azul. Si solo devuelves E5, los dos colores giran a la derecha en E5 y salen del tablero: a A4 y A6 no les llega nada y se apagan, y F4 sigue encendido. Si solo devuelves F3, el azul sale del tablero en F3, así que los tres cristales reciben solo verde y se apagan.",
      "4. Tres: el rojo que sube (desde E6) y el verde y el rojo que van a la derecha (los dos desde D5). En el juego nada se combina en E5, que no tiene cristal; se combinan por primera vez en los cristales amarillos F3, E1 y F1. Si solo devuelves D5, los tres cristales amarillos reciben solo verde y se apagan, y C6 sigue encendido. El rojo desviado a la izquierda se divide en el espejo semitransparente C5 y se detiene en la fuente A5 o sale del tablero subiendo por la columna C, así que nunca llega a C6."
    ]
  },
  fr: {
    "pageTitle": "Entraînement à la synthèse additive : fiche à imprimer pour partager un faisceau entre plusieurs cristaux et envoyer deux couleurs sur un même chemin",
    "navLabel": "Fiche à imprimer : Entraînement à la synthèse additive",
    "desc": "Fiche gratuite à imprimer avec quatre plateaux du chapitre 4 de PRISM, le jeu de puzzles de lumière d’A Driven, où des lumières rouge, verte et bleue sont divisées et réunies pour allumer des cristaux jaunes, magenta et cyan à côté de cristaux d’une seule couleur. Pour impression en noir et blanc, avec corrigé.",
    "level": "collège",
    "meta": "Collège · 2 pages A4 + corrigé d’une page · Matériel : un crayon",
    "intro": [
      "La suite de « Bases de la synthèse additive » : quatre plateaux du chapitre 4 où il faut tourner des pièces cinq ou six fois. Elle comprend une feuille A4 (recto verso) pour les élèves et un corrigé d’une page pour l’enseignant. Au recto, un seul faisceau vert doit servir quatre cristaux ; le vert et le bleu se rencontrent sur un miroir semi-réfléchissant en route vers trois cristaux cyan ; un seul faisceau rouge rejoint le bleu sur un cristal magenta et allume seul deux cristaux rouges ; le rouge et le vert se croisent avant de partager un chemin vers trois cristaux jaunes. Au verso, on étudie une source qui allume deux sortes de cristaux, un cristal qui s’éteint parce qu’une couleur de trop arrive, deux couleurs qui suivent ensemble un chemin et des faisceaux qui se croisent sur une case vide.",
      "Elle se résout en noir et blanc : chaque couleur de lumière porte une forme (rouge △, vert □, bleu ○). Chaque cristal montre les formes de toutes les couleurs qu’il lui faut : le jaune est △□, le magenta △○ et le cyan □○.",
      "Mélanger des lumières est additif : une deuxième lumière colorée envoie plus de lumière à l’œil. Mélanger des peintures ou des encres est soustractif : chaque couleur filtre une partie de la lumière, et plus on mélange, moins il en reste. Ces plateaux n’utilisent que le mélange additif et traitent le rouge, le vert et le bleu comme présents ou absents, sans lumière forte ni faible. La synthèse additive est en lien avec la lumière en « Sciences et technologie » au cycle 3 et avec les couleurs en physique-chimie au cycle 4 (« Des signaux pour observer et communiquer »). Les miroirs semi-réfléchissants sont un approfondissement.",
      "Publiée sous licence CC BY-NC 4.0 : vous pouvez l’imprimer, la copier, la partager et l’adapter librement sans usage commercial, en citant la source (PRISM, A Driven)."
    ],
    "pdf": "Fiche en PDF (2 pages A4)",
    "answersPdf": "Corrigé en PDF (1 page A4)",
    "print": "Imprimer cette page",
    "answersLink": "Voir le corrigé expliqué →",
    "worksheetLink": "← Retour à la fiche",
    "guideLink": "Chaque principe en détail : le guide pour les enseignants",
    "learnLink": "Notion : la synthèse additive de la lumière",
    "kicker": "Fiche PRISM · Entraînement à la synthèse additive",
    "title": "Entraînement à la synthèse additive",
    "subtitle": "Un faisceau pour plusieurs cristaux, deux couleurs sur un chemin",
    "fields": [
      "Nom",
      "Classe",
      "Date"
    ],
    "rulesH": "Comment jouer",
    "rules": [
      "La lumière colorée sort de chaque source (le carré à petite flèche) dans le sens de la flèche et va tout droit jusqu’à ce qu’elle rencontre quelque chose. Des faisceaux qui se croisent ne se gênent pas. La lumière qui atteint une source ou un cristal s’arrête là.",
      "Un miroir dévie la lumière de 90°. Un miroir semi-réfléchissant (la pièce à deux traits) donne deux faisceaux de la même couleur : l’un continue tout droit, l’autre est dévié. Chaque appui tourne un miroir ou un miroir semi-réfléchissant de 90° dans le sens horaire. Les sources et les cristaux ne bougent pas.",
      "Dans ce jeu, les couleurs ne se combinent que sur un cristal (rouge + vert = jaune, rouge + bleu = magenta, vert + bleu = cyan). Un cristal (hexagone) ne s’allume que s’il reçoit exactement les couleurs dessinées dedans. Une couleur en moins ou en trop, et il reste éteint. La lumière inutile peut sortir du plateau."
    ],
    "legendH": "Symboles",
    "legend": {
      "source": "Source de lumière",
      "mirror": "Miroir",
      "splitter": "Miroir semi-réfléchissant",
      "crystal": "Cristal",
      "r": "rouge",
      "g": "vert",
      "b": "bleu"
    },
    "task": "Entourez les pièces à tourner et tracez la lumière au crayon, avec les deux faisceaux à chaque miroir semi-réfléchissant. Là où deux couleurs partagent un chemin, notez les deux.",
    "boards": [
      {
        "name": "Un faisceau vert, quatre cristaux",
        "goal": "Avec la lumière verte (□) et la lumière rouge (△), allumez le cristal jaune (△□) de la rangée du bas et les trois cristaux verts (□).",
        "taps": "Tournez cinq pièces une fois chacune.",
        "hint": "Les trois miroirs semi-réfléchissants sont sur la rangée de la source verte (la troisième depuis le haut). Au départ, le rouge atteint les deux cristaux verts de la colonne C, qui sont donc éteints. Le rouge n’est utile qu’à un seul cristal."
      },
      {
        "name": "Deux couleurs, un miroir semi-réfléchissant",
        "goal": "Avec la lumière verte (□) et la lumière bleue (○), allumez les trois cristaux cyan (□○), un dans la colonne F et deux dans la colonne A.",
        "taps": "Tournez cinq pièces une fois chacune.",
        "hint": "Au départ, seul le vert atteint le cristal cyan de droite, et le bleu venu du coin en haut à droite sort vite du plateau. Les deux couleurs n’ont pas besoin de chemins séparés vers la gauche."
      },
      {
        "name": "Un faisceau rouge, trois cristaux",
        "goal": "Avec la lumière rouge (△) et la lumière bleue (○), allumez le cristal magenta (△○) de la rangée du bas et les deux cristaux rouges (△) en haut à gauche.",
        "taps": "Tournez six pièces une fois chacune.",
        "hint": "Le bleu atteint le cristal magenta dès le départ. Un seul faisceau rouge doit remplir les trois cristaux : décidez d’abord où va chacun des deux faisceaux qui sortent du premier miroir semi-réfléchissant sur le chemin du rouge."
      },
      {
        "name": "Croisés, puis ensemble",
        "goal": "Avec la lumière verte (□) et la lumière rouge (△), allumez les trois cristaux jaunes (△□) en haut à droite et le cristal vert (□) de la rangée du bas.",
        "taps": "Tournez six pièces une fois chacune.",
        "hint": "Le cristal vert est allumé dès le départ : empêchez le rouge d’y arriver. Sur le plateau résolu, les trois cristaux jaunes reçoivent leur lumière par le bas. Cherchez où le rouge et le vert rejoignent un même chemin."
      }
    ],
    "answerLine": "Cases tournées",
    "extraTag": "Approfondissement",
    "appNote": "Ce sont les niveaux 103, 111, 117 et 125 de l’app PRISM, du chapitre 4, « Mix » (mélanger).",
    "page2H": "La synthèse additive, un pas plus loin",
    "page2Note": "Plateau de départ = rien n’est encore tourné. Plateau résolu = toutes les pièces tournées comme dans la réponse du recto.",
    "concepts": [
      {
        "h": "Une source, deux sortes de cristaux",
        "body": "Quand un miroir semi-réfléchissant divise un faisceau coloré, une branche peut allumer un cristal qui ne veut que cette couleur, et l’autre s’associer à la lumière d’une autre source sur un cristal de couleur mélangée. Le même rouge agit seul à un endroit et en partenaire du bleu à un autre.",
        "q": "Sur le plateau 3 résolu, le rouge se divise sur le miroir semi-réfléchissant D3. Par quelles pièces passe chaque faisceau, et quels cristaux atteint-il ?",
        "q2": "Sur le plateau 3 résolu, si l’on remet seulement le miroir E5 dans sa position de départ, quel cristal s’éteint, et quelle couleur lui reste-t-il ?",
        "lines": 6
      },
      {
        "h": "Une couleur de trop",
        "body": "Recevoir au moins ses couleurs ne suffit pas : un cristal ne s’allume que s’il reçoit exactement ces couleurs. Du rouge qui se glisse sur un cristal vert donne du jaune, qui n’est pas du vert ; du vert sur un cristal magenta l’éteint aussi. Là où la lumière ne doit pas aller est aussi important que là où elle doit aller.",
        "q": "Sur le plateau 1 de départ, quelle couleur atteint les cristaux verts C1 et C2 ? De quelle source, et par quelles pièces ?",
        "q2": "Sur le plateau 1 résolu, si l’on remet seulement le miroir D5 dans sa position de départ, quelles couleurs reçoivent les cristaux C1, C2, F3 et E6, et lesquels s’allument ?",
        "lines": 6
      },
      {
        "h": "Deux couleurs sur un même chemin",
        "body": "Quand deux couleurs atteignent un miroir semi-réfléchissant par des côtés différents, le faisceau droit de l’une et le faisceau dévié de l’autre peuvent partir dans la même direction. Sur le plateau, elles voyagent alors côte à côte : un cristal au bout du chemin gagne ou perd les deux couleurs à la fois.",
        "q": "Sur le plateau 2 résolu, par quel côté le vert et le bleu atteignent-ils le miroir semi-réfléchissant E4 ? Quelles couleurs quittent E4 vers la droite (vers F4) et vers le bas (vers E5) ?",
        "q2": "Sur le plateau 2 résolu, si l’on remet seulement le miroir semi-réfléchissant E5 dans sa position de départ, que deviennent les trois cristaux ? Qu’est-ce qui change si l’on remet seulement le miroir F3 ?",
        "lines": 6
      },
      {
        "h": "Des faisceaux croisés passent tout droit",
        "extra": true,
        "body": "Deux faisceaux qui se croisent sur une case vide ne changent ni de couleur ni de direction. Les vrais faisceaux se croisent aussi sans changer, mais une feuille blanche placée là où le rouge et le vert se superposent paraît jaune à cet endroit. Le jeu ne retient la couleur que de la lumière qui atteint un cristal.",
        "q": "Sur le plateau 4 résolu, notez tous les faisceaux qui passent par la case vide E5. De quelle couleur est chacun, et dans quel sens va-t-il ? Où ces couleurs se combinent-elles pour la première fois ?",
        "q2": "Sur le plateau 4 résolu, si l’on remet seulement le miroir semi-réfléchissant D5 dans sa position de départ, qu’est-ce qui atteint les trois cristaux jaunes et le cristal vert C6 ? Où va le rouge dévié vers la gauche ?",
        "lines": 6
      }
    ],
    "qrH": "Essayer sans l’app",
    "qrBody": "Scannez avec l’appareil photo d’un téléphone pour jouer dans le navigateur au puzzle de lumière du jour, trois nouveaux plateaux chaque jour. Certains demandent de mélanger les couleurs.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "La synthèse additive est en lien avec la lumière au cycle 3 et les couleurs au cycle 4. Les miroirs semi-réfléchissants sont un approfondissement.",
    "license": "CC BY-NC 4.0 : partage et adaptation libres sans usage commercial, en citant PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Corrigé expliqué",
    "answersKicker": "Pour l’enseignant",
    "beamLegendH": "La lumière sur les schémas du corrigé",
    "beamLegend": {
      "r": "rouge",
      "g": "vert",
      "b": "bleu",
      "tap": "nombre d’appuis"
    },
    "answers": [
      {
        "taps": "Tournez une fois chacun : les miroirs semi-réfléchissants C3, D3 et E3 et les miroirs D5 et D6. Laissez tel quel le miroir D1.",
        "path": "Le vert de A3 monte au miroir semi-réfléchissant C3 jusqu’au cristal C2, monte au miroir semi-réfléchissant D3 puis, par le miroir D1, atteint C1. Au miroir semi-réfléchissant E3, il continue tout droit jusqu’à F3, et son faisceau dévié descend par E4 et E5 jusqu’à E6. Le rouge de F5 passe par E5 (en croisant le vert qui descend), descend au miroir D5, tourne à droite au miroir D6 et atteint E6 par la gauche, où il s’ajoute au vert pour donner du jaune. Au départ, le rouge montait en D5 et atteignait C1 et C2."
      },
      {
        "taps": "Tournez une fois chacun : le miroir F3, le miroir semi-réfléchissant E4, le miroir A5 et les miroirs semi-réfléchissants C5 et E5. Laissez tels quels les miroirs C4, D4 et E3.",
        "path": "Le vert de D6, dévié en D4, entre dans le miroir semi-réfléchissant E4 par la gauche ; le bleu de F1, dévié en F3 et E3, y entre par le haut. Les deux couleurs quittent E4 ensemble vers F4, et ensemble vers le bas jusqu’au miroir semi-réfléchissant E5, où les faisceaux droits sortent du plateau. Les faisceaux déviés à gauche passent par D5 et se divisent en C5 vers A6 (par le miroir A5) et A4 (par le miroir C4). Les trois reçoivent du vert et du bleu : du cyan."
      },
      {
        "taps": "Tournez une fois chacun : les miroirs semi-réfléchissants B2, D3 et E6 et les miroirs B3, D5 et E5. Aucune pièce ne reste telle quelle.",
        "path": "Le bleu de A6 atteint le cristal magenta C6 par la gauche dès le départ. Le rouge de D1 se divise sur le miroir semi-réfléchissant D3. Le faisceau droit tourne à droite au miroir D5 et descend au miroir E5 ; au miroir semi-réfléchissant E6, son faisceau dévié passe par D6 et atteint C6 par la droite : magenta (le faisceau droit sort du plateau). Le faisceau dévié à gauche en D3 passe par C3, monte au miroir B3 et se divise au miroir semi-réfléchissant B2 vers les cristaux rouges B1 et A2."
      },
      {
        "taps": "Tournez une fois chacun : les miroirs semi-réfléchissants E2, F4 et D5 et les miroirs D4, E4 et F5. Laissez tels quels le miroir semi-réfléchissant C5 et le miroir F2.",
        "path": "Le vert de A5 descend au miroir semi-réfléchissant C5 jusqu’au cristal vert C6 ; son faisceau droit traverse D5 et E5 et monte au miroir F5. Le rouge de E6 passe par E5, tourne à gauche en E4 et descend en D4 ; en D5, son faisceau dévié à droite passe par E5 et monte lui aussi en F5. Les faisceaux qui descendent de D5 sortent du plateau. Depuis F5, les deux couleurs se divisent en F4 : tout droit vers F3, et à gauche vers E4, qui les monte au miroir semi-réfléchissant E2 ; de là, tout droit vers E1 et à droite vers le miroir F2, qui les monte à F1. Les trois sont jaunes."
      }
    ],
    "conceptAnswersH": "Réponses du verso",
    "conceptAnswers": [
      "1. Le faisceau droit passe par les miroirs D5 et E5 et le miroir semi-réfléchissant E6 jusqu’au cristal magenta C6, qu’il atteint par la droite. Le faisceau dévié passe par le miroir B3 et le miroir semi-réfléchissant B2 jusqu’aux cristaux rouges B1 et A2. Si l’on remet seulement E5, le rouge monte en E5 et sort du plateau : C6 ne garde que le bleu et s’éteint ; A2 et B1 restent allumés.",
      "2. Seulement du rouge : les deux sont éteints. Le rouge de F5 monte au miroir D5 et se divise au miroir semi-réfléchissant D3 : le faisceau droit passe par le miroir D1 jusqu’à C1, le faisceau dévié monte au miroir semi-réfléchissant C3 jusqu’à C2. Si l’on remet seulement D5, C1 et F3 reçoivent du vert et du rouge, donc du jaune, et s’éteignent ; C2 (vert seul) et E6 (vert et rouge) restent allumés.",
      "3. Le vert par la gauche, le bleu par le haut. La lumière qui part à droite comme celle qui part vers le bas contient du vert et du bleu. Si l’on remet seulement E5, les deux couleurs tournent à droite en E5 et sortent du plateau : A4 et A6 ne reçoivent rien et s’éteignent, F4 reste allumé. Si l’on remet seulement F3, le bleu sort du plateau en F3 : les trois cristaux ne reçoivent que du vert et s’éteignent.",
      "4. Trois : le rouge qui monte (depuis E6), et le vert et le rouge qui vont à droite (tous deux depuis D5). Dans le jeu, rien ne se combine en E5, qui n’a pas de cristal ; ces couleurs se combinent d’abord sur les cristaux jaunes F3, E1 et F1. Si l’on remet seulement D5, les trois cristaux jaunes ne reçoivent que du vert et s’éteignent, et C6 reste allumé. Le rouge dévié à gauche se divise au miroir semi-réfléchissant C5 et s’arrête à la source A5 ou sort du plateau en remontant la colonne C : il n’atteint jamais C6."
    ]
  },
  id: {
    "pageTitle": "Latihan Pencampuran Cahaya: lembar kerja cetak untuk membagi satu berkas ke beberapa kristal dan mengirim dua warna lewat satu jalan",
    "navLabel": "Lembar kerja cetak: Latihan Pencampuran Cahaya",
    "desc": "Lembar kerja cetak gratis dengan empat papan bab 4 PRISM, permainan teka-teki cahaya buatan A Driven, tempat berkas merah, hijau, dan biru dibagi dan dipertemukan untuk menyalakan kristal kuning, magenta, dan sian bersama kristal satu warna. Untuk cetak hitam-putih, dengan kunci jawaban.",
    "level": "SMP",
    "meta": "SMP · 2 halaman A4 + kunci jawaban 1 halaman · Bahan: pensil",
    "intro": [
      "Langkah berikutnya setelah Dasar Pencampuran Cahaya: empat papan bab 4 yang masing-masing perlu lima atau enam putaran. Isinya satu lembar A4 (2 halaman, bolak-balik) untuk siswa dan satu halaman kunci jawaban untuk guru. Di halaman depan, satu berkas hijau harus melayani empat kristal, hijau dan biru bertemu di satu cermin setengah tembus dalam perjalanan ke tiga kristal sian, satu berkas merah bergabung dengan biru di kristal magenta dan sendirian menyalakan dua kristal merah, serta merah dan hijau bersilangan sebelum berbagi satu jalan ke tiga kristal kuning. Di halaman belakang, siswa melihat satu sumber yang menyalakan dua jenis kristal, kristal yang padam karena satu warna berlebih, dua warna yang menempuh satu jalan bersama, dan berkas yang bersilangan di kotak kosong.",
      "Setiap warna cahaya ditandai bentuk agar bisa dikerjakan dengan cetak hitam-putih (merah △, hijau □, biru ○). Setiap kristal memuat bentuk semua warna yang dibutuhkannya: kuning △□, magenta △○, dan sian □○.",
      "Mencampur cahaya bersifat aditif: menambah cahaya berwarna kedua membuat makin banyak cahaya masuk ke mata. Mencampur cat atau tinta bersifat subtraktif: tiap warna menyaring sebagian cahaya, jadi makin banyak dicampur, makin sedikit cahaya yang tersisa. Papan-papan ini hanya memakai jenis aditif, dan menghitung merah, hijau, dan biru hanya sebagai ada atau tidak ada, tanpa cahaya kuat atau lemah. Pencampuran cahaya berkaitan dengan materi cahaya pada IPA SMP fase D (Kurikulum Merdeka), dan pemantulan cermin yang mendasarinya muncul lebih awal, pada IPA SD fase C. Cermin setengah tembus adalah materi pengayaan.",
      "Dirilis dengan lisensi CC BY-NC 4.0: kamu boleh mencetak, menyalin, membagikan, dan mengubahnya dengan bebas untuk keperluan nonkomersial, dengan menyebut sumbernya (PRISM, A Driven)."
    ],
    "pdf": "Lembar kerja PDF (2 halaman A4)",
    "answersPdf": "Kunci jawaban PDF (1 halaman A4)",
    "print": "Cetak halaman ini",
    "answersLink": "Lihat jawaban dan penjelasan →",
    "worksheetLink": "← Kembali ke lembar kerja",
    "guideLink": "Setiap prinsip lebih rinci: panduan untuk guru",
    "learnLink": "Konsep: pencampuran cahaya berwarna",
    "kicker": "Lembar kerja PRISM · Latihan pencampuran cahaya",
    "title": "Latihan Pencampuran Cahaya",
    "subtitle": "Satu berkas untuk beberapa kristal, dua warna di satu jalan",
    "fields": [
      "Nama",
      "Kelas",
      "Tanggal"
    ],
    "rulesH": "Cara bermain",
    "rules": [
      "Cahaya berwarna keluar dari setiap sumber cahaya (kotak dengan panah kecil) ke arah panah dan lurus sampai mengenai sesuatu. Berkas yang bersilangan tidak saling memengaruhi. Cahaya berhenti di sumber cahaya atau kristal.",
      "Cermin membelokkan cahaya 90°. Cermin setengah tembus (bergaris dua) membuat dua berkas berwarna sama: satu lurus, satu dibelokkan. Setiap ketukan memutar cermin atau cermin setengah tembus 90° searah jarum jam. Sumber cahaya dan kristal tidak bergerak.",
      "Dalam permainan ini, warna hanya bergabung di kristal (merah + hijau = kuning, merah + biru = magenta, hijau + biru = sian). Kristal (segi enam) hanya menyala jika menerima tepat warna yang tergambar di dalamnya; kurang atau lebih satu warna, ia tetap padam. Cahaya yang tidak dipakai boleh keluar dari papan."
    ],
    "legendH": "Simbol",
    "legend": {
      "source": "Sumber cahaya",
      "mirror": "Cermin",
      "splitter": "Cermin setengah tembus",
      "crystal": "Kristal",
      "r": "merah",
      "g": "hijau",
      "b": "biru"
    },
    "task": "Lingkari kepingan yang harus diputar dan gambar jalan cahaya dengan pensil, kedua berkas di setiap cermin setengah tembus. Jika dua warna berbagi satu jalan, tulis keduanya.",
    "boards": [
      {
        "name": "Satu berkas hijau, empat kristal",
        "goal": "Pakai hijau (□) dan merah (△) untuk menyalakan kristal kuning (△□) di baris paling bawah dan ketiga kristal hijau (□).",
        "taps": "Putar lima kepingan, masing-masing sekali.",
        "hint": "Ketiga cermin setengah tembus ada di baris sumber hijau (ketiga dari atas). Di papan awal, merah mengenai dua kristal hijau di kolom C, jadi keduanya padam. Merah hanya diperlukan di satu kristal."
      },
      {
        "name": "Dua warna di satu cermin setengah tembus",
        "goal": "Pakai hijau (□) dan biru (○) untuk menyalakan ketiga kristal sian (□○), satu di kolom F dan dua di kolom A.",
        "taps": "Putar lima kepingan, masing-masing sekali.",
        "hint": "Di papan awal, hanya hijau yang tiba di kristal sian sebelah kanan, dan biru dari sudut kanan atas segera keluar dari papan. Kedua warna tidak perlu menempuh jalan terpisah ke kiri."
      },
      {
        "name": "Satu berkas merah, tiga kristal",
        "goal": "Pakai merah (△) dan biru (○) untuk menyalakan kristal magenta (△○) di baris paling bawah dan dua kristal merah (△) di kiri atas.",
        "taps": "Putar enam kepingan, masing-masing sekali.",
        "hint": "Biru sudah tiba di kristal magenta di papan awal. Satu berkas merah harus mengisi ketiga kristal, jadi tentukan dulu ke mana tiap berkas yang keluar dari cermin setengah tembus pertama di jalan merah harus pergi."
      },
      {
        "name": "Bersilangan, lalu bersama",
        "goal": "Pakai hijau (□) dan merah (△) untuk menyalakan tiga kristal kuning (△□) di kanan atas dan kristal hijau (□) di baris paling bawah.",
        "taps": "Putar enam kepingan, masing-masing sekali.",
        "hint": "Kristal hijau sudah menyala di papan awal, jadi jaga agar merah tidak masuk ke sana. Di papan selesai, ketiga kristal kuning menerima cahaya dari bawah. Cari tempat merah dan hijau masuk ke satu jalan."
      }
    ],
    "answerLine": "Kotak yang diputar",
    "extraTag": "Pengayaan",
    "appNote": "Ini level 103, 111, 117, dan 125 aplikasi PRISM, dari bab 4, “Mix” (mencampur).",
    "page2H": "Pencampuran cahaya, selangkah lebih jauh",
    "page2Note": "Papan awal = belum ada yang diputar. Papan selesai = semua kepingan diputar seperti jawaban halaman depan.",
    "concepts": [
      {
        "h": "Satu sumber, dua jenis kristal",
        "body": "Jika cermin setengah tembus membagi satu berkas berwarna, satu cabang bisa menyalakan kristal yang hanya menginginkan warna itu, sementara cabang lain berpasangan dengan cahaya sumber lain di kristal warna campuran. Merah yang sama bekerja sendiri di satu tempat dan menjadi pasangan biru di tempat lain.",
        "q": "Pada papan 3 yang sudah selesai, merah terbagi dua di cermin setengah tembus D3. Kepingan mana yang dilewati tiap berkas, dan kristal mana yang dicapainya?",
        "q2": "Pada papan 3 yang sudah selesai, jika hanya cermin E5 dikembalikan ke bentuk awal, kristal mana yang padam, dan warna apa yang tersisa di sana?",
        "lines": 6
      },
      {
        "h": "Satu warna berlebih",
        "body": "Menerima warna-warnanya saja tidak cukup: kristal hanya menyala jika menerima tepat warna itu. Merah yang menyelinap ke kristal hijau menghasilkan kuning, bukan hijau; hijau di kristal magenta juga membuatnya padam. Tempat yang tidak boleh dicapai cahaya sama pentingnya dengan tempat yang harus dicapainya.",
        "q": "Pada papan 1 awal, warna apa yang tiba di kristal hijau C1 dan C2? Dari sumber mana, dan lewat kepingan apa?",
        "q2": "Pada papan 1 yang sudah selesai, jika hanya cermin D5 dikembalikan ke bentuk awal, warna apa yang diterima kristal C1, C2, F3, dan E6, dan mana yang menyala?",
        "lines": 6
      },
      {
        "h": "Dua warna berbagi satu jalan",
        "body": "Jika dua warna tiba di satu cermin setengah tembus dari sisi berbeda, berkas lurus satu warna dan berkas belok warna lain bisa keluar ke arah yang sama. Di papan permainan keduanya lalu berjalan berdampingan, sehingga kristal di ujung jalan mendapat atau kehilangan kedua warna sekaligus.",
        "q": "Pada papan 2 yang sudah selesai, dari sisi mana hijau dan biru masing-masing tiba di cermin setengah tembus E4? Warna apa yang keluar dari E4 ke kanan (ke F4) dan ke bawah (ke E5)?",
        "q2": "Pada papan 2 yang sudah selesai, jika hanya cermin setengah tembus E5 dikembalikan ke bentuk awal, apa yang terjadi pada tiap kristal? Apa bedanya dengan mengembalikan hanya cermin F3?",
        "lines": 6
      },
      {
        "h": "Berkas bersilangan lewat begitu saja",
        "extra": true,
        "body": "Dua berkas yang bersilangan di kotak kosong tidak berubah warna maupun arah. Berkas nyata juga bersilangan tanpa berubah, tetapi kertas putih yang dipegang di tempat merah dan hijau bertumpuk tampak kuning di sana. Permainan ini hanya menghitung warna cahaya yang tiba di kristal.",
        "q": "Pada papan 4 yang sudah selesai, tulis semua berkas yang melewati kotak kosong E5. Apa warna masing-masing, dan ke arah mana? Di mana warna-warna ini pertama kali bergabung?",
        "q2": "Pada papan 4 yang sudah selesai, jika hanya cermin setengah tembus D5 dikembalikan ke bentuk awal, apa yang tiba di ketiga kristal kuning dan kristal hijau C6? Ke mana perginya merah yang dibelokkan ke kiri?",
        "lines": 6
      }
    ],
    "qrH": "Coba tanpa aplikasi",
    "qrBody": "Pindai dengan kamera ponsel untuk memainkan teka-teki cahaya harian di peramban. Setiap hari ada tiga papan baru, dan sebagian memintamu mencampur warna.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "Pencampuran cahaya berkaitan dengan materi cahaya pada IPA SMP fase D, dan pemantulan yang mendasarinya dengan IPA SD fase C (Kurikulum Merdeka). Cermin setengah tembus adalah pengayaan.",
    "license": "CC BY-NC 4.0: boleh dibagikan dan diubah untuk keperluan nonkomersial, dengan menyebut PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Jawaban dan penjelasan",
    "answersKicker": "Untuk guru",
    "beamLegendH": "Cahaya pada gambar jawaban",
    "beamLegend": {
      "r": "merah",
      "g": "hijau",
      "b": "biru",
      "tap": "jumlah ketukan"
    },
    "answers": [
      {
        "taps": "Putar masing-masing sekali: cermin setengah tembus C3, D3, dan E3 serta cermin D5 dan D6. Biarkan cermin D1.",
        "path": "Hijau dari A3 dibelokkan ke atas oleh cermin setengah tembus C3 ke kristal C2, dibelokkan ke atas oleh cermin setengah tembus D3 lalu lewat cermin D1 ke C1, diteruskan lurus oleh cermin setengah tembus E3 ke F3, dan di sana juga dibelokkan ke bawah melewati E4 dan E5 ke E6. Merah dari F5 melewati E5 (bersilangan dengan hijau yang turun), turun di cermin D5, berbelok ke kanan di cermin D6, dan tiba di E6 dari kiri, lalu bergabung dengan hijau menjadi kuning. Di papan awal, merah dibelokkan ke atas di D5 dan mengenai C1 dan C2."
      },
      {
        "taps": "Putar masing-masing sekali: cermin F3, cermin setengah tembus E4, cermin A5, serta cermin setengah tembus C5 dan E5. Biarkan cermin C4, D4, dan E3.",
        "path": "Hijau dari D6, yang dibelokkan di D4, masuk ke cermin setengah tembus E4 dari kiri; biru dari F1, yang dibelokkan di F3 dan E3, masuk dari atas. Kedua warna keluar dari E4 bersama ke F4, dan bersama turun ke cermin setengah tembus E5, tempat berkas lurusnya keluar papan. Berkas yang dibelokkan ke kiri melewati D5 dan terbagi di C5 ke A6 (lewat cermin A5) dan A4 (lewat cermin C4). Ketiganya mendapat hijau dan biru: sian."
      },
      {
        "taps": "Putar masing-masing sekali: cermin setengah tembus B2, cermin B3, cermin setengah tembus D3, cermin D5 dan E5, serta cermin setengah tembus E6. Tidak ada kepingan yang dibiarkan.",
        "path": "Biru dari A6 sudah tiba di kristal magenta C6 dari kiri sejak papan awal. Merah dari D1 terbagi di cermin setengah tembus D3. Berkas lurus berbelok ke kanan di cermin D5 dan turun di cermin E5; di cermin setengah tembus E6, berkas beloknya melewati D6 dan tiba di C6 dari kanan, menjadi magenta (berkas lurusnya keluar papan). Berkas yang dibelokkan ke kiri di D3 melewati C3, naik di cermin B3, dan terbagi di cermin setengah tembus B2, lalu tiba di kristal merah B1 dan A2."
      },
      {
        "taps": "Putar masing-masing sekali: cermin setengah tembus E2, cermin D4 dan E4, cermin setengah tembus F4 dan D5, serta cermin F5. Biarkan cermin setengah tembus C5 dan cermin F2.",
        "path": "Hijau dari A5 dibelokkan ke bawah oleh cermin setengah tembus C5 ke kristal hijau C6; berkas lurusnya melewati D5 dan E5 lalu naik di cermin F5. Merah dari E6 melewati E5, berbelok ke kiri di E4 dan turun di D4; di D5, berkasnya yang dibelokkan ke kanan melewati E5 dan juga naik di F5. Berkas yang turun dari D5 keluar papan. Dari F5, kedua warna terbagi di F4: lurus ke F3, dan ke kiri ke E4, naik ke cermin setengah tembus E2, lalu lurus ke E1 dan ke kanan ke cermin F2, yang membelokkannya ke atas ke F1. Ketiganya kuning."
      }
    ],
    "conceptAnswersH": "Jawaban halaman belakang",
    "conceptAnswers": [
      "1. Berkas lurus lewat cermin D5 dan E5 serta cermin setengah tembus E6 ke kristal magenta C6, tiba dari kanan. Berkas belok lewat cermin B3 dan cermin setengah tembus B2 ke kristal merah B1 dan A2. Jika hanya E5 dikembalikan, merah dibelokkan ke atas di E5 dan keluar papan, jadi C6 hanya menyisakan biru dan padam; A2 dan B1 tetap menyala.",
      "2. Hanya merah, jadi keduanya padam. Merah dari F5 dibelokkan ke atas oleh cermin D5 dan terbagi di cermin setengah tembus D3: berkas lurus lewat cermin D1 ke C1, dan berkas belok dibelokkan ke atas oleh cermin setengah tembus C3 ke C2. Jika hanya D5 dikembalikan, C1 dan F3 mendapat hijau dan merah, yaitu kuning, jadi padam; C2 (hanya hijau) dan E6 (hijau dan merah) tetap menyala.",
      "3. Hijau dari kiri, biru dari atas. Cahaya yang keluar ke kanan dan yang keluar ke bawah sama-sama membawa hijau dan biru. Jika hanya E5 dikembalikan, kedua warna dibelokkan ke kanan di E5 dan keluar papan: A4 dan A6 tidak mendapat apa-apa dan padam, dan F4 tetap menyala. Jika hanya F3 dikembalikan, biru keluar papan di F3, jadi ketiga kristal hanya mendapat hijau dan padam.",
      "4. Tiga: merah yang naik (dari E6), serta hijau dan merah yang ke kanan (keduanya dari D5). Dalam permainan tidak ada yang bergabung di E5, yang tidak punya kristal; warna-warna itu pertama kali bergabung di kristal kuning F3, E1, dan F1. Jika hanya D5 dikembalikan, ketiga kristal kuning hanya mendapat hijau dan padam, dan C6 tetap menyala. Merah yang dibelokkan ke kiri terbagi di cermin setengah tembus C5 lalu berhenti di sumber A5 atau keluar papan ke atas lewat kolom C, jadi tidak pernah tiba di C6."
    ]
  },
  de: {
    "pageTitle": "Lichtmischung üben: Arbeitsblatt zum Ausdrucken, um einen Strahl auf mehrere Kristalle zu verteilen und zwei Farben auf einem Weg zu schicken",
    "navLabel": "Arbeitsblatt zum Ausdrucken: Lichtmischung üben",
    "desc": "Kostenloses Arbeitsblatt zum Ausdrucken mit vier Brettern aus Kapitel 4 von PRISM, dem Lichträtsel von A Driven: Rotes, grünes und blaues Licht wird geteilt und zusammengeführt, um gelbe, magentafarbene und cyanfarbene Kristalle neben einfarbigen zum Leuchten zu bringen. Für Schwarz-Weiß-Druck, mit Lösungsblatt.",
    "level": "Sekundarstufe I",
    "meta": "Sekundarstufe I · 2 Seiten A4 + 1 Seite Lösungen · Material: ein Bleistift",
    "intro": [
      "Der nächste Schritt nach „Grundlagen der Lichtmischung“: vier Bretter aus Kapitel 4, auf denen jeweils fünf oder sechs Drehungen nötig sind. Es besteht aus einem A4-Blatt (Vorder- und Rückseite) für Schülerinnen und Schüler und einer Lösungsseite für Lehrkräfte. Auf der Vorderseite muss ein einziger grüner Strahl vier Kristalle versorgen; Grün und Blau treffen sich an einem halbdurchlässigen Spiegel auf dem Weg zu drei Cyan-Kristallen; ein einziger roter Strahl trifft auf einem Magenta-Kristall mit Blau zusammen und bringt allein zwei rote Kristalle zum Leuchten; Rot und Grün kreuzen sich, bevor sie gemeinsam zu drei gelben Kristallen laufen. Auf der Rückseite geht es um eine Lichtquelle, die zwei Arten von Kristallen versorgt, einen Kristall, der dunkel wird, weil eine Farbe zu viel ankommt, zwei Farben auf einem gemeinsamen Weg und Strahlen, die sich auf einem leeren Feld kreuzen.",
      "Es lässt sich schwarz-weiß lösen: Jede Lichtfarbe hat ein Zeichen (Rot △, Grün □, Blau ○). Jeder Kristall zeigt die Zeichen aller Farben, die er braucht: Gelb ist △□, Magenta △○ und Cyan □○.",
      "Lichtmischung ist additiv: Ein zweites farbiges Licht bringt mehr Licht ins Auge. Das Mischen von Malfarben oder Tinten ist subtraktiv: Jede Farbe filtert einen Teil des Lichts heraus, und je mehr man mischt, desto weniger bleibt übrig. Diese Bretter nutzen nur die additive Mischung und zählen Rot, Grün und Blau jeweils nur als an oder aus, ohne starkes oder schwaches Licht. Die additive Farbmischung knüpft an die Optik im Physikunterricht der Sekundarstufe I an, die Reflexion dahinter an das Thema Licht im Sachunterricht; die Lehrpläne unterscheiden sich je nach Bundesland. Halbdurchlässige Spiegel sind ein Vertiefungsthema.",
      "Veröffentlicht unter CC BY-NC 4.0: Du darfst es für nicht kommerzielle Zwecke frei ausdrucken, kopieren, teilen und bearbeiten, wenn du die Quelle nennst (PRISM, A Driven)."
    ],
    "pdf": "Arbeitsblatt als PDF (2 Seiten A4)",
    "answersPdf": "Lösungen als PDF (1 Seite A4)",
    "print": "Diese Seite drucken",
    "answersLink": "Lösungen mit Erklärungen ansehen →",
    "worksheetLink": "← Zurück zum Arbeitsblatt",
    "guideLink": "Jedes Prinzip genauer: der Leitfaden für Lehrkräfte",
    "learnLink": "Begriff: die Mischung von farbigem Licht",
    "kicker": "PRISM-Arbeitsblatt · Lichtmischung üben",
    "title": "Lichtmischung üben",
    "subtitle": "Ein Strahl für mehrere Kristalle, zwei Farben auf einem Weg",
    "fields": [
      "Name",
      "Klasse",
      "Datum"
    ],
    "rulesH": "So wird gespielt",
    "rules": [
      "Farbiges Licht verlässt jede Lichtquelle (das Kästchen mit kleinem Pfeil) in Pfeilrichtung und läuft geradeaus, bis es auf etwas trifft. Sich kreuzende Strahlen stören sich nicht. Licht, das eine Lichtquelle oder einen Kristall erreicht, endet dort.",
      "Ein Spiegel lenkt Licht um 90° ab. Ein halbdurchlässiger Spiegel (das Teil mit zwei Linien) macht zwei Strahlen derselben Farbe: einer läuft geradeaus, einer wird abgelenkt. Jedes Antippen dreht einen Spiegel oder halbdurchlässigen Spiegel um 90° im Uhrzeigersinn. Lichtquellen und Kristalle bewegen sich nicht.",
      "In diesem Spiel verbinden sich Farben nur auf einem Kristall (Rot + Grün = Gelb, Rot + Blau = Magenta, Grün + Blau = Cyan). Ein Kristall (Sechseck) leuchtet nur, wenn genau die Farben ankommen, die in ihm gezeichnet sind. Fehlt eine Farbe oder kommt eine zu viel, bleibt er dunkel. Nicht benötigtes Licht darf das Brett verlassen."
    ],
    "legendH": "Zeichen",
    "legend": {
      "source": "Lichtquelle",
      "mirror": "Spiegel",
      "splitter": "Halbdurchlässiger Spiegel",
      "crystal": "Kristall",
      "r": "Rot",
      "g": "Grün",
      "b": "Blau"
    },
    "task": "Kreise die zu drehenden Teile ein und zeichne das Licht mit Bleistift, an jedem halbdurchlässigen Spiegel beide Strahlen. Wo zwei Farben einen Weg teilen, schreib beide dazu.",
    "boards": [
      {
        "name": "Ein grüner Strahl, vier Kristalle",
        "goal": "Bring mit dem grünen (□) und dem roten Licht (△) den gelben Kristall (△□) in der untersten Reihe und alle drei grünen Kristalle (□) zum Leuchten.",
        "taps": "Fünf Teile je einmal drehen.",
        "hint": "Alle drei halbdurchlässigen Spiegel liegen in der Reihe der grünen Lichtquelle (der dritten von oben). Auf dem Startbrett trifft Rot die beiden grünen Kristalle in Spalte C, deshalb sind beide dunkel. Rot wird nur an einem Kristall gebraucht."
      },
      {
        "name": "Zwei Farben, ein halbdurchlässiger Spiegel",
        "goal": "Bring mit dem grünen (□) und dem blauen Licht (○) alle drei Cyan-Kristalle (□○) zum Leuchten, einen in Spalte F und zwei in Spalte A.",
        "taps": "Fünf Teile je einmal drehen.",
        "hint": "Auf dem Startbrett erreicht nur Grün den Cyan-Kristall rechts, und Blau aus der Ecke oben rechts verlässt bald das Brett. Die beiden Farben brauchen keine getrennten Wege nach links."
      },
      {
        "name": "Ein roter Strahl, drei Kristalle",
        "goal": "Bring mit dem roten (△) und dem blauen Licht (○) den Magenta-Kristall (△○) in der untersten Reihe und die beiden roten Kristalle (△) oben links zum Leuchten.",
        "taps": "Sechs Teile je einmal drehen.",
        "hint": "Blau erreicht den Magenta-Kristall schon auf dem Startbrett. Ein roter Strahl muss alle drei Kristalle füllen: Entscheide zuerst, wohin die beiden Strahlen aus dem ersten halbdurchlässigen Spiegel auf dem Weg von Rot laufen sollen."
      },
      {
        "name": "Erst gekreuzt, dann zusammen",
        "goal": "Bring mit dem grünen (□) und dem roten Licht (△) die drei gelben Kristalle (△□) oben rechts und den grünen Kristall (□) in der untersten Reihe zum Leuchten.",
        "taps": "Sechs Teile je einmal drehen.",
        "hint": "Der grüne Kristall leuchtet schon auf dem Startbrett, also halte Rot von ihm fern. Auf dem gelösten Brett bekommen alle drei gelben Kristalle ihr Licht von unten. Finde die Stelle, an der Rot und Grün auf einen gemeinsamen Weg kommen."
      }
    ],
    "answerLine": "Gedrehte Felder",
    "extraTag": "Vertiefung",
    "appNote": "Das sind die Level 103, 111, 117 und 125 der PRISM-App aus Kapitel 4, „Mix“ (mischen).",
    "page2H": "Lichtmischung, einen Schritt weiter",
    "page2Note": "Startbrett = noch nichts gedreht. Gelöstes Brett = alle Teile gedreht wie in der Lösung der Vorderseite.",
    "concepts": [
      {
        "h": "Eine Lichtquelle, zwei Arten von Kristallen",
        "body": "Teilt ein halbdurchlässiger Spiegel einen farbigen Strahl, kann ein Zweig einen Kristall versorgen, der nur diese Farbe will, während der andere sich auf einem Mischfarben-Kristall mit dem Licht einer anderen Quelle verbindet. Dasselbe Rot wirkt an einer Stelle allein und an einer anderen als Partner von Blau.",
        "q": "Auf dem gelösten Brett 3 teilt sich Rot am halbdurchlässigen Spiegel D3. Über welche Teile läuft jeder Strahl, und welche Kristalle erreicht er?",
        "q2": "Wenn auf dem gelösten Brett 3 nur der Spiegel E5 in die Startstellung zurückkommt, welcher Kristall wird dunkel, und welche Farbe bleibt ihm?",
        "lines": 6
      },
      {
        "h": "Eine Farbe zu viel",
        "body": "Mindestens die eigenen Farben zu bekommen reicht nicht: Ein Kristall leuchtet nur, wenn genau diese Farben ankommen. Rot, das auf einen grünen Kristall gerät, ergibt Gelb, und Gelb ist nicht Grün; Grün auf einem Magenta-Kristall macht ihn ebenso dunkel. Wohin Licht nicht darf, ist so wichtig wie das, wohin es muss.",
        "q": "Welche Farbe erreicht auf dem Startbrett 1 die grünen Kristalle C1 und C2? Von welcher Lichtquelle, und über welche Teile?",
        "q2": "Wenn auf dem gelösten Brett 1 nur der Spiegel D5 in die Startstellung zurückkommt, welche Farben bekommen die Kristalle C1, C2, F3 und E6, und welche leuchten?",
        "lines": 6
      },
      {
        "h": "Zwei Farben auf einem Weg",
        "body": "Erreichen zwei Farben einen halbdurchlässigen Spiegel von verschiedenen Seiten, können der gerade Strahl der einen und der abgelenkte Strahl der anderen in dieselbe Richtung laufen. Auf dem Brett laufen sie dann nebeneinander, also bekommt oder verliert ein Kristall am Ende des Wegs beide Farben zugleich.",
        "q": "Von welcher Seite erreichen Grün und Blau auf dem gelösten Brett 2 den halbdurchlässigen Spiegel E4? Welche Farben verlassen E4 nach rechts (zu F4) und nach unten (zu E5)?",
        "q2": "Wenn auf dem gelösten Brett 2 nur der halbdurchlässige Spiegel E5 in die Startstellung zurückkommt, was passiert mit jedem der drei Kristalle? Was ist anders, wenn nur der Spiegel F3 zurückkommt?",
        "lines": 6
      },
      {
        "h": "Gekreuzte Strahlen laufen weiter",
        "extra": true,
        "body": "Zwei Strahlen, die sich auf einem leeren Feld kreuzen, ändern weder Farbe noch Richtung. Echte Strahlen kreuzen sich auch, ohne sich zu ändern, aber ein weißes Blatt dort, wo sich Rot und Grün überlagern, sieht an dieser Stelle gelb aus. Das Spiel zählt die Farbe nur bei Licht, das einen Kristall erreicht.",
        "q": "Notiere auf dem gelösten Brett 4 alle Strahlen, die über das leere Feld E5 laufen. Welche Farbe hat jeder, und in welche Richtung läuft er? Wo verbinden sich diese Farben zum ersten Mal?",
        "q2": "Wenn auf dem gelösten Brett 4 nur der halbdurchlässige Spiegel D5 in die Startstellung zurückkommt, was erreicht die drei gelben Kristalle und den grünen Kristall C6? Wohin läuft das nach links gelenkte Rot?",
        "lines": 6
      }
    ],
    "qrH": "Ohne App ausprobieren",
    "qrBody": "Mit der Handykamera scannen und das tägliche Lichträtsel, jeden Tag drei neue Bretter, direkt im Browser spielen. Bei manchen müssen Farben gemischt werden.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "Lichtmischung knüpft an die Optik der Sekundarstufe I an, die Reflexion an den Sachunterricht (je nach Bundesland). Halbdurchlässige Spiegel sind Vertiefung.",
    "license": "CC BY-NC 4.0: für nicht kommerzielle Zwecke frei teilen und bearbeiten, mit Nennung von PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Lösungen und Erklärungen",
    "answersKicker": "Für Lehrkräfte",
    "beamLegendH": "Das Licht in den Lösungsbildern",
    "beamLegend": {
      "r": "Rot",
      "g": "Grün",
      "b": "Blau",
      "tap": "Anzahl der Drehungen"
    },
    "answers": [
      {
        "taps": "Dreh je einmal: die halbdurchlässigen Spiegel C3, D3 und E3 und die Spiegel D5 und D6. Lass den Spiegel D1, wie er ist.",
        "path": "Grün aus A3 wird am halbdurchlässigen Spiegel C3 nach oben zum Kristall C2 gelenkt, am halbdurchlässigen Spiegel D3 nach oben und über den Spiegel D1 zu C1. Am halbdurchlässigen Spiegel E3 läuft es geradeaus zu F3, und sein abgelenkter Strahl läuft nach unten über E4 und E5 zu E6. Rot aus F5 läuft über E5 (kreuzt das herabkommende Grün), biegt am Spiegel D5 nach unten und am Spiegel D6 nach rechts ab und erreicht E6 von links, wo es mit Grün Gelb ergibt. Auf dem Startbrett bog Rot in D5 nach oben ab und traf C1 und C2."
      },
      {
        "taps": "Dreh je einmal: den Spiegel F3, den halbdurchlässigen Spiegel E4, den Spiegel A5 und die halbdurchlässigen Spiegel C5 und E5. Lass die Spiegel C4, D4 und E3, wie sie sind.",
        "path": "Grün aus D6, in D4 abgelenkt, kommt von links in den halbdurchlässigen Spiegel E4; Blau aus F1, in F3 und E3 abgelenkt, kommt von oben. Beide Farben verlassen E4 gemeinsam nach rechts zu F4 und gemeinsam nach unten zum halbdurchlässigen Spiegel E5, wo die geraden Strahlen das Brett verlassen. Die nach links gelenkten Strahlen laufen über D5 und teilen sich in C5 zu A6 (über den Spiegel A5) und A4 (über den Spiegel C4). Alle drei bekommen Grün und Blau: Cyan."
      },
      {
        "taps": "Dreh je einmal: die halbdurchlässigen Spiegel B2, D3 und E6 und die Spiegel B3, D5 und E5. Kein Teil bleibt, wie es ist.",
        "path": "Blau aus A6 erreicht den Magenta-Kristall C6 schon auf dem Startbrett von links. Rot aus D1 teilt sich am halbdurchlässigen Spiegel D3. Der gerade Strahl biegt am Spiegel D5 nach rechts und am Spiegel E5 nach unten ab; am halbdurchlässigen Spiegel E6 läuft sein abgelenkter Strahl über D6 und erreicht C6 von rechts: Magenta (der gerade Strahl verlässt das Brett). Der in D3 nach links gelenkte Strahl läuft über C3, biegt am Spiegel B3 nach oben ab und teilt sich am halbdurchlässigen Spiegel B2 zu den roten Kristallen B1 und A2."
      },
      {
        "taps": "Dreh je einmal: die halbdurchlässigen Spiegel E2, F4 und D5 und die Spiegel D4, E4 und F5. Lass den halbdurchlässigen Spiegel C5 und den Spiegel F2, wie sie sind.",
        "path": "Grün aus A5 wird am halbdurchlässigen Spiegel C5 nach unten zum grünen Kristall C6 gelenkt; sein gerader Strahl läuft durch D5 und E5 und biegt am Spiegel F5 nach oben ab. Rot aus E6 läuft über E5, biegt in E4 nach links und in D4 nach unten ab; in D5 läuft sein nach rechts gelenkter Strahl über E5 und biegt ebenfalls in F5 nach oben ab. Die Strahlen, die D5 nach unten verlassen, verlassen das Brett. Ab F5 teilen sich beide Farben in F4: geradeaus zu F3 und nach links zu E4, das sie nach oben zum halbdurchlässigen Spiegel E2 lenkt; von dort geradeaus zu E1 und nach rechts zum Spiegel F2, der sie nach oben zu F1 lenkt. Alle drei sind gelb."
      }
    ],
    "conceptAnswersH": "Lösungen der Rückseite",
    "conceptAnswers": [
      "1. Der gerade Strahl läuft über die Spiegel D5 und E5 und den halbdurchlässigen Spiegel E6 zum Magenta-Kristall C6, den er von rechts erreicht. Der abgelenkte Strahl läuft über den Spiegel B3 und den halbdurchlässigen Spiegel B2 zu den roten Kristallen B1 und A2. Kommt nur E5 zurück, wird Rot in E5 nach oben gelenkt und verlässt das Brett: C6 behält nur Blau und wird dunkel; A2 und B1 leuchten weiter.",
      "2. Nur Rot, also sind beide dunkel. Rot aus F5 wird am Spiegel D5 nach oben gelenkt und teilt sich am halbdurchlässigen Spiegel D3: Der gerade Strahl läuft über den Spiegel D1 zu C1, der abgelenkte wird am halbdurchlässigen Spiegel C3 nach oben zu C2 gelenkt. Kommt nur D5 zurück, bekommen C1 und F3 Grün und Rot, also Gelb, und werden dunkel; C2 (nur Grün) und E6 (Grün und Rot) leuchten weiter.",
      "3. Grün von links, Blau von oben. Das Licht nach rechts und das Licht nach unten enthalten beide Grün und Blau. Kommt nur E5 zurück, werden beide Farben in E5 nach rechts gelenkt und verlassen das Brett: A4 und A6 bekommen nichts und werden dunkel, F4 leuchtet weiter. Kommt nur F3 zurück, verlässt Blau in F3 das Brett, also bekommen alle drei Kristalle nur Grün und werden dunkel.",
      "4. Drei: Rot nach oben (aus E6) sowie Grün und Rot nach rechts (beide aus D5). Im Spiel verbindet sich in E5, wo kein Kristall ist, nichts; diese Farben verbinden sich erst auf den gelben Kristallen F3, E1 und F1. Kommt nur D5 zurück, bekommen die drei gelben Kristalle nur Grün und werden dunkel, C6 leuchtet weiter. Das nach links gelenkte Rot teilt sich am halbdurchlässigen Spiegel C5 und endet an der Lichtquelle A5 oder verlässt das Brett nach oben über Spalte C, erreicht C6 also nie."
    ]
  },
  'pt-BR': {
    "pageTitle": "Prática de mistura de luzes: atividade para imprimir que divide um feixe entre vários cristais e leva duas cores pelo mesmo caminho",
    "navLabel": "Atividade para imprimir: Prática de mistura de luzes",
    "desc": "Atividade gratuita para imprimir com quatro tabuleiros do capítulo 4 de PRISM, o jogo de quebra-cabeças de luz da A Driven, em que a luz vermelha, verde e azul é dividida e reunida para acender cristais amarelos, magenta e ciano junto com cristais de uma só cor. Para impressão em preto e branco, com gabarito.",
    "level": "Anos finais do Ensino Fundamental",
    "meta": "Anos finais do EF · 2 páginas A4 + gabarito de 1 página · Material: um lápis",
    "intro": [
      "O passo seguinte a “Mistura de luzes básica”: quatro tabuleiros do capítulo 4 em que é preciso girar peças cinco ou seis vezes. Tem uma folha A4 (frente e verso) para os alunos e um gabarito de uma página para o professor. Na frente, um só feixe verde precisa atender quatro cristais; o verde e o azul se encontram em um espelho semitransparente a caminho de três cristais ciano; um único feixe vermelho se junta ao azul em um cristal magenta e acende sozinho dois cristais vermelhos; e o vermelho e o verde se cruzam antes de dividir o caminho até três cristais amarelos. No verso, você estuda uma fonte que acende dois tipos de cristal, um cristal que apaga porque chega uma cor a mais, duas cores que seguem juntas um caminho e feixes que se cruzam em uma casa vazia.",
      "Dá para resolver em preto e branco: cada cor de luz tem uma forma (vermelho △, verde □, azul ○). Cada cristal mostra as formas de todas as cores de que precisa: o amarelo é △□, o magenta △○ e o ciano □○.",
      "Misturar luzes é aditivo: uma segunda luz colorida leva mais luz ao olho. Misturar tintas é subtrativo: cada cor filtra parte da luz, e quanto mais se mistura, menos luz sobra. Estes tabuleiros usam só a mistura aditiva e tratam o vermelho, o verde e o azul como acesos ou apagados, sem luz forte ou fraca. A mistura de luzes se relaciona com o estudo da luz e das cores em Ciências nos anos finais do Ensino Fundamental (BNCC), e a reflexão por trás dela, com o tema luz nos anos iniciais. Os espelhos semitransparentes são um aprofundamento.",
      "Publicada sob a licença CC BY-NC 4.0: você pode imprimir, copiar, compartilhar e adaptar livremente, sem fins comerciais, citando a fonte (PRISM, A Driven)."
    ],
    "pdf": "Atividade em PDF (2 páginas A4)",
    "answersPdf": "Gabarito em PDF (1 página A4)",
    "print": "Imprimir esta página",
    "answersLink": "Ver respostas e explicações →",
    "worksheetLink": "← Voltar à atividade",
    "guideLink": "Cada princípio em detalhe: guia para professores",
    "learnLink": "Conceito: a mistura de luzes coloridas",
    "kicker": "Atividade PRISM · Prática de mistura de luzes",
    "title": "Prática de mistura de luzes",
    "subtitle": "Um feixe para vários cristais, duas cores por um caminho",
    "fields": [
      "Nome",
      "Turma",
      "Data"
    ],
    "rulesH": "Como jogar",
    "rules": [
      "A luz colorida sai de cada fonte de luz (o quadrado com uma setinha) no sentido da seta e segue reta até encontrar algo. Feixes que se cruzam não se atrapalham. A luz que chega a uma fonte de luz ou a um cristal termina ali.",
      "Um espelho desvia a luz em 90°. Um espelho semitransparente (a peça de duas linhas) forma dois feixes da mesma cor: um segue reto e o outro é desviado. Cada toque gira um espelho ou espelho semitransparente 90° no sentido horário. Fontes de luz e cristais não se movem.",
      "Neste jogo, as cores só se combinam em um cristal (vermelho + verde = amarelo, vermelho + azul = magenta, verde + azul = ciano). Um cristal (hexágono) só acende se receber exatamente as cores desenhadas nele. Se faltar uma cor ou sobrar outra, ele fica apagado. A luz que não for necessária pode sair do tabuleiro."
    ],
    "legendH": "Símbolos",
    "legend": {
      "source": "Fonte de luz",
      "mirror": "Espelho",
      "splitter": "Espelho semitransparente",
      "crystal": "Cristal",
      "r": "vermelho",
      "g": "verde",
      "b": "azul"
    },
    "task": "Circule as peças que devem girar e desenhe a luz a lápis, com os dois feixes em cada espelho semitransparente. Onde duas cores dividem o caminho, anote as duas.",
    "boards": [
      {
        "name": "Um feixe verde, quatro cristais",
        "goal": "Use a luz verde (□) e a vermelha (△) para acender o cristal amarelo (△□) da fileira de baixo e os três cristais verdes (□).",
        "taps": "Gire cinco peças, uma vez cada.",
        "hint": "Os três espelhos semitransparentes estão na fileira da fonte verde (a terceira de cima). No tabuleiro inicial, o vermelho chega aos dois cristais verdes da coluna C, então os dois estão apagados. O vermelho só é necessário em um cristal."
      },
      {
        "name": "Duas cores, um espelho semitransparente",
        "goal": "Use a luz verde (□) e a azul (○) para acender os três cristais ciano (□○), um na coluna F e dois na coluna A.",
        "taps": "Gire cinco peças, uma vez cada.",
        "hint": "No tabuleiro inicial, só o verde chega ao cristal ciano da direita, e o azul que desce do canto superior direito logo sai do tabuleiro. As duas cores não precisam de caminhos separados até a esquerda."
      },
      {
        "name": "Um feixe vermelho, três cristais",
        "goal": "Use a luz vermelha (△) e a azul (○) para acender o cristal magenta (△○) da fileira de baixo e os dois cristais vermelhos (△) no alto à esquerda.",
        "taps": "Gire seis peças, uma vez cada.",
        "hint": "O azul já chega ao cristal magenta no tabuleiro inicial. Um só feixe vermelho precisa preencher os três cristais: decida primeiro para onde vai cada um dos dois feixes que saem do primeiro espelho semitransparente no caminho do vermelho."
      },
      {
        "name": "Cruzam e depois vão juntos",
        "goal": "Use a luz verde (□) e a vermelha (△) para acender os três cristais amarelos (△□) no alto à direita e o cristal verde (□) da fileira de baixo.",
        "taps": "Gire seis peças, uma vez cada.",
        "hint": "O cristal verde já está aceso no tabuleiro inicial, então não deixe o vermelho chegar a ele. No tabuleiro resolvido, os três cristais amarelos recebem a luz por baixo. Procure onde o vermelho e o verde entram no mesmo caminho."
      }
    ],
    "answerLine": "Casas giradas",
    "extraTag": "Aprofundamento",
    "appNote": "São as fases 103, 111, 117 e 125 do app PRISM, do capítulo 4, “Mix” (misturar).",
    "page2H": "Mistura de luzes, um passo além",
    "page2Note": "Tabuleiro inicial = antes de girar qualquer peça. Tabuleiro resolvido = todas as peças giradas como na resposta da frente.",
    "concepts": [
      {
        "h": "Uma fonte, dois tipos de cristal",
        "body": "Quando um espelho semitransparente divide um feixe colorido, um ramo pode acender um cristal que quer só aquela cor, enquanto o outro se junta à luz de outra fonte em um cristal de cor misturada. O mesmo vermelho trabalha sozinho em um lugar e como par do azul em outro.",
        "q": "No tabuleiro 3 resolvido, o vermelho se divide no espelho semitransparente D3. Por quais peças passa cada feixe, e a quais cristais chega?",
        "q2": "No tabuleiro 3 resolvido, se você voltar só o espelho E5 à posição inicial, qual cristal apaga, e que cor fica nele?",
        "lines": 6
      },
      {
        "h": "Uma cor a mais",
        "body": "Receber pelo menos as suas cores não basta: um cristal só acende se receber exatamente essas cores. O vermelho que escapa para um cristal verde forma amarelo, que não é verde; o verde em um cristal magenta também o apaga. Importa tanto onde a luz não deve ir quanto onde deve ir.",
        "q": "No tabuleiro 1 inicial, que cor chega aos cristais verdes C1 e C2? De qual fonte, e por quais peças?",
        "q2": "No tabuleiro 1 resolvido, se você voltar só o espelho D5 à posição inicial, que cores recebem os cristais C1, C2, F3 e E6, e quais acendem?",
        "lines": 6
      },
      {
        "h": "Duas cores no mesmo caminho",
        "body": "Quando duas cores chegam a um espelho semitransparente por lados diferentes, o feixe reto de uma e o feixe desviado da outra podem sair na mesma direção. No tabuleiro elas seguem então lado a lado, e um cristal no fim do caminho ganha ou perde as duas cores ao mesmo tempo.",
        "q": "No tabuleiro 2 resolvido, por que lado o verde e o azul chegam ao espelho semitransparente E4? Que cores saem de E4 para a direita (rumo a F4) e para baixo (rumo a E5)?",
        "q2": "No tabuleiro 2 resolvido, se você voltar só o espelho semitransparente E5 à posição inicial, o que acontece com cada um dos três cristais? Qual é a diferença para voltar só o espelho F3?",
        "lines": 6
      },
      {
        "h": "Feixes que se cruzam seguem retos",
        "extra": true,
        "body": "Dois feixes que se cruzam em uma casa vazia não mudam nem de cor nem de direção. Feixes reais também se cruzam sem mudar, mas um papel branco colocado onde o vermelho e o verde se sobrepõem parece amarelo ali. O jogo só considera a cor da luz que chega a um cristal.",
        "q": "No tabuleiro 4 resolvido, anote todos os feixes que passam pela casa vazia E5. Qual é a cor de cada um, e para onde vai? Onde essas cores se combinam pela primeira vez?",
        "q2": "No tabuleiro 4 resolvido, se você voltar só o espelho semitransparente D5 à posição inicial, o que chega aos três cristais amarelos e ao cristal verde C6? Para onde vai o vermelho desviado para a esquerda?",
        "lines": 6
      }
    ],
    "qrH": "Experimente sem o app",
    "qrBody": "Escaneie com a câmera do celular para jogar no navegador o quebra-cabeça de luz do dia, três tabuleiros novos todo dia. Alguns pedem para misturar cores.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "A mistura de luzes se relaciona com luz e cores em Ciências nos anos finais do EF, e a reflexão com os anos iniciais. Espelhos semitransparentes são aprofundamento.",
    "license": "CC BY-NC 4.0: compartilhe e adapte sem fins comerciais, citando PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Respostas e explicações",
    "answersKicker": "Para professores",
    "beamLegendH": "A luz nos desenhos das respostas",
    "beamLegend": {
      "r": "vermelho",
      "g": "verde",
      "b": "azul",
      "tap": "número de toques"
    },
    "answers": [
      {
        "taps": "Gire uma vez cada: os espelhos semitransparentes C3, D3 e E3 e os espelhos D5 e D6. Deixe como está o espelho D1.",
        "path": "O verde de A3 sobe no espelho semitransparente C3 até o cristal C2, sobe no espelho semitransparente D3 e, pelo espelho D1, chega a C1. No espelho semitransparente E3, segue reto até F3, e seu feixe desviado desce por E4 e E5 até E6. O vermelho de F5 passa por E5 (cruzando o verde que desce), desce no espelho D5, vira à direita no espelho D6 e chega a E6 pela esquerda, onde se junta ao verde para formar amarelo. No tabuleiro inicial, o vermelho subia em D5 e chegava a C1 e C2."
      },
      {
        "taps": "Gire uma vez cada: o espelho F3, o espelho semitransparente E4, o espelho A5 e os espelhos semitransparentes C5 e E5. Deixe como estão os espelhos C4, D4 e E3.",
        "path": "O verde de D6, desviado em D4, entra no espelho semitransparente E4 pela esquerda; o azul de F1, desviado em F3 e E3, entra por cima. As duas cores saem juntas de E4 rumo a F4, e juntas para baixo até o espelho semitransparente E5, onde os feixes retos saem do tabuleiro. Os feixes desviados para a esquerda passam por D5 e se dividem em C5 rumo a A6 (pelo espelho A5) e A4 (pelo espelho C4). Os três recebem verde e azul: ciano."
      },
      {
        "taps": "Gire uma vez cada: os espelhos semitransparentes B2, D3 e E6 e os espelhos B3, D5 e E5. Nenhuma peça fica como está.",
        "path": "O azul de A6 chega ao cristal magenta C6 pela esquerda desde o tabuleiro inicial. O vermelho de D1 se divide no espelho semitransparente D3. O feixe reto vira à direita no espelho D5 e desce no espelho E5; no espelho semitransparente E6, seu feixe desviado passa por D6 e chega a C6 pela direita: magenta (o feixe reto sai do tabuleiro). O feixe desviado para a esquerda em D3 passa por C3, sobe no espelho B3 e se divide no espelho semitransparente B2 rumo aos cristais vermelhos B1 e A2."
      },
      {
        "taps": "Gire uma vez cada: os espelhos semitransparentes E2, F4 e D5 e os espelhos D4, E4 e F5. Deixe como estão o espelho semitransparente C5 e o espelho F2.",
        "path": "O verde de A5 desce no espelho semitransparente C5 até o cristal verde C6; seu feixe reto atravessa D5 e E5 e sobe no espelho F5. O vermelho de E6 passa por E5, vira à esquerda em E4 e desce em D4; em D5, seu feixe desviado para a direita passa por E5 e também sobe em F5. Os feixes que descem de D5 saem do tabuleiro. A partir de F5, as duas cores se dividem em F4: reto até F3, e para a esquerda até E4, que as sobe ao espelho semitransparente E2; dali, reto até E1 e para a direita até o espelho F2, que as sobe a F1. Os três são amarelos."
      }
    ],
    "conceptAnswersH": "Respostas do verso",
    "conceptAnswers": [
      "1. O feixe reto passa pelos espelhos D5 e E5 e pelo espelho semitransparente E6 até o cristal magenta C6, onde chega pela direita. O feixe desviado passa pelo espelho B3 e pelo espelho semitransparente B2 até os cristais vermelhos B1 e A2. Se você voltar só E5, o vermelho sobe em E5 e sai do tabuleiro: em C6 fica só o azul e ele apaga; A2 e B1 continuam acesos.",
      "2. Só vermelho, então os dois estão apagados. O vermelho de F5 sobe no espelho D5 e se divide no espelho semitransparente D3: o feixe reto passa pelo espelho D1 até C1, e o desviado sobe no espelho semitransparente C3 até C2. Se você voltar só D5, C1 e F3 recebem verde e vermelho, que formam amarelo, e apagam; C2 (só verde) e E6 (verde e vermelho) continuam acesos.",
      "3. O verde pela esquerda, o azul por cima. Tanto a luz que sai para a direita quanto a que sai para baixo levam verde e azul. Se você voltar só E5, as duas cores viram à direita em E5 e saem do tabuleiro: A4 e A6 não recebem nada e apagam, e F4 continua aceso. Se você voltar só F3, o azul sai do tabuleiro em F3, então os três cristais recebem só verde e apagam.",
      "4. Três: o vermelho que sobe (vindo de E6), e o verde e o vermelho que vão para a direita (os dois vindos de D5). No jogo nada se combina em E5, que não tem cristal; essas cores se combinam pela primeira vez nos cristais amarelos F3, E1 e F1. Se você voltar só D5, os três cristais amarelos recebem só verde e apagam, e C6 continua aceso. O vermelho desviado para a esquerda se divide no espelho semitransparente C5 e para na fonte A5 ou sai do tabuleiro subindo pela coluna C, então nunca chega a C6."
    ]
  },
  vi: {
    "pageTitle": "Luyện tập trộn ánh sáng: phiếu bài tập in chia một tia cho nhiều tinh thể và đưa hai màu đi chung một đường",
    "navLabel": "Phiếu bài tập in: Luyện tập trộn ánh sáng",
    "desc": "Phiếu bài tập in miễn phí với bốn bàn chơi của chương 4 trong PRISM, trò chơi giải đố ánh sáng của A Driven: các tia đỏ, xanh lá và xanh dương được chia ra và gộp lại để làm sáng tinh thể vàng, đỏ tươi và xanh lơ cùng với các tinh thể một màu. In trắng đen được, có đáp án.",
    "level": "THCS",
    "meta": "THCS · 2 trang A4 + 1 trang đáp án · Chuẩn bị: một cây bút chì",
    "intro": [
      "Bước tiếp theo sau Trộn ánh sáng cơ bản: bốn bàn chơi của chương 4, mỗi bàn cần năm hoặc sáu lần xoay. Có một tờ A4 (hai mặt) cho học sinh và một trang đáp án cho giáo viên. Ở mặt trước, một tia xanh lá phải lo cho bốn tinh thể, xanh lá và xanh dương gặp nhau ở một gương bán mờ trên đường đến ba tinh thể xanh lơ, một tia đỏ cùng xanh dương làm sáng tinh thể đỏ tươi và tự mình làm sáng hai tinh thể đỏ, còn đỏ và xanh lá cắt nhau rồi đi chung một đường đến ba tinh thể vàng. Ở mặt sau, học sinh xem xét một nguồn sáng làm sáng hai loại tinh thể, một tinh thể tắt vì thừa một màu, hai màu đi chung một đường và các tia cắt nhau ở ô trống.",
      "Mỗi màu ánh sáng có một hình đi kèm để in trắng đen vẫn giải được (đỏ △, xanh lá □, xanh dương ○). Mỗi tinh thể chứa hình của mọi màu nó cần: vàng là △□, đỏ tươi là △○ và xanh lơ là □○.",
      "Trộn ánh sáng là cộng màu: thêm một ánh sáng màu thứ hai thì có nhiều ánh sáng vào mắt hơn. Trộn màu vẽ hay mực là trừ màu: mỗi màu lọc bớt một phần ánh sáng, nên càng trộn nhiều thì ánh sáng còn lại càng ít. Các bàn chơi này chỉ dùng kiểu cộng màu, và coi đỏ, xanh lá, xanh dương chỉ là bật hoặc tắt, không có ánh sáng mạnh hay yếu. Sự trộn ánh sáng liên quan đến nội dung về ánh sáng và màu sắc trong Chương trình giáo dục phổ thông 2018 (môn Khoa học tự nhiên ở THCS), còn sự phản xạ của gương phía sau nó liên quan đến chủ đề ánh sáng ở tiểu học. Gương bán mờ là phần nâng cao.",
      "Phát hành theo giấy phép CC BY-NC 4.0: bạn có thể in, sao chép, chia sẻ và chỉnh sửa tự do cho mục đích phi thương mại, với điều kiện ghi nguồn (PRISM, A Driven)."
    ],
    "pdf": "Phiếu bài tập PDF (2 trang A4)",
    "answersPdf": "Đáp án PDF (1 trang A4)",
    "print": "In trang này",
    "answersLink": "Xem đáp án và lời giải →",
    "worksheetLink": "← Quay lại phiếu bài tập",
    "guideLink": "Nguyên lý từng chương chi tiết hơn: bài hướng dẫn cho giáo viên",
    "learnLink": "Khái niệm: sự trộn các ánh sáng màu",
    "kicker": "Phiếu bài tập PRISM · Luyện tập trộn ánh sáng",
    "title": "Luyện tập trộn ánh sáng",
    "subtitle": "Một tia cho nhiều tinh thể, hai màu chung một đường",
    "fields": [
      "Họ tên",
      "Lớp",
      "Ngày"
    ],
    "rulesH": "Cách chơi",
    "rules": [
      "Ánh sáng màu đi ra từ mỗi nguồn sáng (hình vuông có mũi tên nhỏ) theo hướng mũi tên và đi thẳng cho đến khi gặp một vật. Các tia cắt nhau không ảnh hưởng đến nhau. Ánh sáng dừng lại ở nguồn sáng hoặc tinh thể.",
      "Gương làm lệch ánh sáng 90°. Gương bán mờ (hai đường kẻ) tạo ra hai tia cùng màu: một tia đi thẳng, tia kia bị lệch. Mỗi lần chạm, gương hoặc gương bán mờ quay 90° theo chiều kim đồng hồ. Nguồn sáng và tinh thể không di chuyển.",
      "Trong trò chơi này, các màu chỉ kết hợp ở tinh thể (đỏ + xanh lá = vàng, đỏ + xanh dương = đỏ tươi, xanh lá + xanh dương = xanh lơ). Tinh thể (hình lục giác) chỉ sáng khi nhận đúng các màu vẽ trên nó; thiếu hay thừa một màu thì nó vẫn tắt. Ánh sáng không dùng có thể ra khỏi bàn chơi."
    ],
    "legendH": "Ký hiệu",
    "legend": {
      "source": "Nguồn sáng",
      "mirror": "Gương",
      "splitter": "Gương bán mờ",
      "crystal": "Tinh thể",
      "r": "đỏ",
      "g": "xanh lá",
      "b": "xanh dương"
    },
    "task": "Khoanh tròn các mảnh cần xoay và dùng bút chì vẽ ánh sáng, vẽ cả hai tia ở mỗi gương bán mờ. Nơi hai màu đi chung một đường, hãy ghi cả hai màu.",
    "boards": [
      {
        "name": "Một tia xanh lá, bốn tinh thể",
        "goal": "Dùng xanh lá (□) và đỏ (△) để làm sáng tinh thể vàng (△□) ở hàng dưới cùng và cả ba tinh thể xanh lá (□).",
        "taps": "Xoay năm mảnh, mỗi mảnh một lần.",
        "hint": "Cả ba gương bán mờ nằm trên hàng của nguồn xanh lá (hàng thứ ba từ trên xuống). Ở bàn chơi ban đầu, tia đỏ đến hai tinh thể xanh lá ở cột C nên cả hai đều tắt. Chỉ một tinh thể cần màu đỏ."
      },
      {
        "name": "Hai màu gặp nhau ở một gương bán mờ",
        "goal": "Dùng xanh lá (□) và xanh dương (○) để làm sáng cả ba tinh thể xanh lơ (□○), một ở cột F và hai ở cột A.",
        "taps": "Xoay năm mảnh, mỗi mảnh một lần.",
        "hint": "Ở bàn chơi ban đầu, chỉ xanh lá đến tinh thể xanh lơ bên phải, còn tia xanh dương từ góc trên bên phải sớm ra khỏi bàn chơi. Hai màu không cần đi hai đường riêng sang bên trái."
      },
      {
        "name": "Một tia đỏ, ba tinh thể",
        "goal": "Dùng đỏ (△) và xanh dương (○) để làm sáng tinh thể đỏ tươi (△○) ở hàng dưới cùng và hai tinh thể đỏ (△) ở góc trên bên trái.",
        "taps": "Xoay sáu mảnh, mỗi mảnh một lần.",
        "hint": "Tia xanh dương đã đến tinh thể đỏ tươi ở bàn chơi ban đầu. Một tia đỏ phải lo cho cả ba tinh thể, nên trước hết hãy quyết định mỗi tia ra khỏi gương bán mờ đầu tiên trên đường của tia đỏ sẽ đi đâu."
      },
      {
        "name": "Cắt nhau, rồi đi cùng nhau",
        "goal": "Dùng xanh lá (□) và đỏ (△) để làm sáng ba tinh thể vàng (△□) ở phía trên bên phải và tinh thể xanh lá (□) ở hàng dưới cùng.",
        "taps": "Xoay sáu mảnh, mỗi mảnh một lần.",
        "hint": "Tinh thể xanh lá đã sáng ở bàn chơi ban đầu, nên đừng để tia đỏ vào đó. Ở bàn chơi đã giải, cả ba tinh thể vàng nhận ánh sáng từ phía dưới. Hãy tìm nơi đỏ và xanh lá nhập vào một đường."
      }
    ],
    "answerLine": "Ô đã xoay",
    "extraTag": "Nâng cao",
    "appNote": "Đây là các màn 103, 111, 117 và 125 của ứng dụng PRISM, thuộc chương 4 «Mix» (trộn).",
    "page2H": "Trộn ánh sáng, tiến thêm một bước",
    "page2Note": "Bàn chơi ban đầu = chưa xoay mảnh nào. Bàn chơi đã giải = mọi mảnh đã xoay như đáp án mặt trước.",
    "concepts": [
      {
        "h": "Một nguồn, hai loại tinh thể",
        "body": "Khi gương bán mờ chia một tia màu, một nhánh có thể làm sáng tinh thể chỉ cần đúng màu đó, còn nhánh kia ghép đôi với ánh sáng của nguồn khác ở một tinh thể màu trộn. Cùng một tia đỏ vừa tự làm việc ở chỗ này, vừa làm bạn đồng hành của xanh dương ở chỗ khác.",
        "q": "Ở bàn chơi 3 đã giải, tia đỏ chia làm hai ở gương bán mờ D3. Mỗi tia đi qua những mảnh nào và đến tinh thể nào?",
        "q2": "Ở bàn chơi 3 đã giải, nếu bạn chỉ đưa gương E5 về vị trí ban đầu thì tinh thể nào tắt, và màu nào còn lại trên nó?",
        "lines": 6
      },
      {
        "h": "Thừa một màu",
        "body": "Nhận đủ các màu của mình là chưa đủ: tinh thể chỉ sáng khi nhận đúng các màu đó. Tia đỏ lọt vào tinh thể xanh lá tạo ra màu vàng, không phải xanh lá; xanh lá vào tinh thể đỏ tươi cũng làm nó tắt. Chỗ ánh sáng không được đến cũng quan trọng như chỗ nó phải đến.",
        "q": "Ở bàn chơi 1 ban đầu, màu nào đến các tinh thể xanh lá C1 và C2? Từ nguồn nào, qua những mảnh nào?",
        "q2": "Ở bàn chơi 1 đã giải, nếu bạn chỉ đưa gương D5 về vị trí ban đầu thì các tinh thể C1, C2, F3 và E6 nhận những màu nào, và tinh thể nào sáng?",
        "lines": 6
      },
      {
        "h": "Hai màu đi chung một đường",
        "body": "Khi hai màu đến một gương bán mờ từ hai phía khác nhau, tia đi thẳng của màu này và tia bị lệch của màu kia có thể đi ra cùng một hướng. Trên bàn chơi, sau đó chúng đi song song, nên tinh thể ở cuối đường nhận hoặc mất cả hai màu cùng lúc.",
        "q": "Ở bàn chơi 2 đã giải, xanh lá và xanh dương mỗi màu đến gương bán mờ E4 từ phía nào? Những màu nào ra khỏi E4 sang phải (về F4) và đi xuống (về E5)?",
        "q2": "Ở bàn chơi 2 đã giải, nếu bạn chỉ đưa gương bán mờ E5 về vị trí ban đầu thì mỗi tinh thể trong ba tinh thể ra sao? Điều đó khác gì so với chỉ đưa gương F3 về ban đầu?",
        "lines": 6
      },
      {
        "h": "Các tia cắt nhau vẫn đi thẳng",
        "extra": true,
        "body": "Hai tia cắt nhau ở một ô trống không đổi màu cũng không đổi hướng. Các tia sáng thật cũng cắt nhau mà không thay đổi, nhưng tờ giấy trắng đặt ở chỗ đỏ và xanh lá chồng lên nhau sẽ trông vàng ở đó. Trò chơi chỉ tính màu của ánh sáng đến tinh thể.",
        "q": "Ở bàn chơi 4 đã giải, hãy liệt kê mọi tia đi qua ô trống E5. Mỗi tia màu gì và đi về hướng nào? Những màu này kết hợp lần đầu ở đâu?",
        "q2": "Ở bàn chơi 4 đã giải, nếu bạn chỉ đưa gương bán mờ D5 về vị trí ban đầu thì ba tinh thể vàng và tinh thể xanh lá C6 nhận được gì? Tia đỏ bị lệch sang trái đi đâu?",
        "lines": 6
      }
    ],
    "qrH": "Thử mà không cần ứng dụng",
    "qrBody": "Quét bằng camera điện thoại để chơi câu đố ánh sáng mỗi ngày trên trình duyệt. Mỗi ngày có ba bàn chơi mới, và một số bàn yêu cầu bạn trộn màu.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "Sự trộn ánh sáng liên quan đến ánh sáng và màu sắc trong môn Khoa học tự nhiên ở THCS, còn sự phản xạ liên quan đến môn Khoa học ở tiểu học (Chương trình giáo dục phổ thông 2018). Gương bán mờ là phần nâng cao.",
    "license": "CC BY-NC 4.0: được chia sẻ và chỉnh sửa cho mục đích phi thương mại, với điều kiện ghi nguồn PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Đáp án và lời giải",
    "answersKicker": "Dành cho giáo viên",
    "beamLegendH": "Ánh sáng trong các hình đáp án",
    "beamLegend": {
      "r": "đỏ",
      "g": "xanh lá",
      "b": "xanh dương",
      "tap": "số lần chạm"
    },
    "answers": [
      {
        "taps": "Xoay mỗi mảnh một lần: các gương bán mờ C3, D3 và E3 và các gương D5, D6. Giữ nguyên gương D1.",
        "path": "Tia xanh lá từ A3 bị gương bán mờ C3 làm lệch lên đến tinh thể C2, bị gương bán mờ D3 làm lệch lên rồi qua gương D1 đến C1, được gương bán mờ E3 cho đi thẳng đến F3, và tại đó cũng bị lệch xuống qua E4 và E5 đến E6. Tia đỏ từ F5 qua E5 (cắt tia xanh lá đang đi xuống), đi xuống ở gương D5, rẽ phải ở gương D6 và đến E6 từ bên trái, nơi nó hợp với xanh lá tạo ra màu vàng. Ở bàn chơi ban đầu, tia đỏ bị lệch lên ở D5 và đến C1 và C2."
      },
      {
        "taps": "Xoay mỗi mảnh một lần: gương F3, gương bán mờ E4, gương A5 và các gương bán mờ C5, E5. Giữ nguyên các gương C4, D4 và E3.",
        "path": "Tia xanh lá từ D6, bị lệch ở D4, vào gương bán mờ E4 từ bên trái; tia xanh dương từ F1, bị lệch ở F3 và E3, vào từ phía trên. Cả hai màu cùng ra khỏi E4 sang F4, và cùng đi xuống gương bán mờ E5, nơi các tia đi thẳng ra khỏi bàn chơi. Các tia rẽ trái qua D5 và chia ở C5 đến A6 (qua gương A5) và A4 (qua gương C4). Cả ba nhận xanh lá và xanh dương: màu xanh lơ."
      },
      {
        "taps": "Xoay mỗi mảnh một lần: gương bán mờ B2, gương B3, gương bán mờ D3, các gương D5, E5 và gương bán mờ E6. Không có mảnh nào giữ nguyên.",
        "path": "Tia xanh dương từ A6 đã đến tinh thể đỏ tươi C6 từ bên trái ngay từ bàn chơi ban đầu. Tia đỏ từ D1 chia làm hai ở gương bán mờ D3. Tia đi thẳng rẽ phải ở gương D5 và đi xuống ở gương E5; ở gương bán mờ E6, tia bị lệch của nó qua D6 và đến C6 từ bên phải, tạo ra màu đỏ tươi (tia đi thẳng ra khỏi bàn chơi). Tia rẽ trái ở D3 qua C3, đi lên ở gương B3 và chia làm hai ở gương bán mờ B2, đến các tinh thể đỏ B1 và A2."
      },
      {
        "taps": "Xoay mỗi mảnh một lần: gương bán mờ E2, các gương D4, E4, các gương bán mờ F4, D5 và gương F5. Giữ nguyên gương bán mờ C5 và gương F2.",
        "path": "Tia xanh lá từ A5 bị gương bán mờ C5 làm lệch xuống đến tinh thể xanh lá C6; tia đi thẳng của nó qua D5 và E5 rồi đi lên ở gương F5. Tia đỏ từ E6 qua E5, rẽ trái ở E4 và đi xuống ở D4; ở D5, tia rẽ phải của nó qua E5 và cũng đi lên ở F5. Các tia đi xuống từ D5 ra khỏi bàn chơi. Từ F5, cả hai màu chia ở F4: đi thẳng đến F3, và sang trái đến E4, lên gương bán mờ E2, rồi đi thẳng đến E1 và sang phải đến gương F2, gương này làm nó lệch lên đến F1. Cả ba đều vàng."
      }
    ],
    "conceptAnswersH": "Đáp án mặt sau",
    "conceptAnswers": [
      "1. Tia đi thẳng qua các gương D5, E5 và gương bán mờ E6 đến tinh thể đỏ tươi C6, đến từ bên phải. Tia bị lệch qua gương B3 và gương bán mờ B2 đến các tinh thể đỏ B1 và A2. Nếu chỉ đưa E5 về ban đầu, tia đỏ bị lệch lên ở E5 và ra khỏi bàn chơi, nên C6 chỉ còn xanh dương và tắt; A2 và B1 vẫn sáng.",
      "2. Chỉ có đỏ, nên cả hai đều tắt. Tia đỏ từ F5 bị gương D5 làm lệch lên và chia ở gương bán mờ D3: tia đi thẳng qua gương D1 đến C1, tia bị lệch được gương bán mờ C3 làm lệch lên đến C2. Nếu chỉ đưa D5 về ban đầu, C1 và F3 nhận xanh lá và đỏ, tức màu vàng, nên tắt; C2 (chỉ xanh lá) và E6 (xanh lá và đỏ) vẫn sáng.",
      "3. Xanh lá từ bên trái, xanh dương từ phía trên. Ánh sáng ra bên phải và ánh sáng đi xuống đều mang cả xanh lá và xanh dương. Nếu chỉ đưa E5 về ban đầu, cả hai màu bị lệch sang phải ở E5 và ra khỏi bàn chơi: A4 và A6 không nhận gì và tắt, còn F4 vẫn sáng. Nếu chỉ đưa F3 về ban đầu, tia xanh dương ra khỏi bàn chơi ở F3, nên cả ba tinh thể chỉ nhận xanh lá và tắt.",
      "4. Ba tia: đỏ đi lên (từ E6), và xanh lá cùng đỏ đi sang phải (cả hai từ D5). Trong trò chơi, không có gì kết hợp ở E5 vì ở đó không có tinh thể; chúng kết hợp lần đầu ở các tinh thể vàng F3, E1 và F1. Nếu chỉ đưa D5 về ban đầu, ba tinh thể vàng chỉ nhận xanh lá và tắt, còn C6 vẫn sáng. Tia đỏ bị lệch sang trái chia ở gương bán mờ C5, rồi hoặc dừng ở nguồn A5, hoặc theo cột C đi lên ra khỏi bàn chơi, nên không bao giờ đến C6."
    ]
  },
  it: {
    "pageTitle": "Esercizi di miscela di luci: scheda da stampare per dividere un raggio tra più cristalli e mandare due colori sulla stessa strada",
    "navLabel": "Scheda da stampare: Esercizi di miscela di luci",
    "desc": "Scheda gratuita da stampare con quattro campi del capitolo 4 di PRISM, il puzzle di luce di A Driven, in cui luce rossa, verde e blu viene divisa e riunita per accendere cristalli gialli, magenta e ciano insieme a cristalli di un solo colore. Si stampa in bianco e nero, con soluzioni.",
    "level": "Scuola secondaria di primo grado",
    "meta": "Scuola secondaria di primo grado · 2 pagine A4 + 1 pagina di soluzioni · Occorrente: una matita",
    "intro": [
      "Il passo successivo a «Miscela di luci di base»: quattro campi del capitolo 4 in cui bisogna girare pezzi cinque o sei volte. Ci sono un foglio A4 (fronte e retro) per gli studenti e una pagina di soluzioni per l’insegnante. Sul fronte, un solo raggio verde deve servire quattro cristalli; verde e blu si incontrano su uno specchio semiriflettente diretti a tre cristalli ciano; un solo raggio rosso si unisce al blu su un cristallo magenta e da solo accende due cristalli rossi; rosso e verde si incrociano prima di condividere la strada verso tre cristalli gialli. Sul retro si studiano una sorgente che accende due tipi di cristallo, un cristallo che si spegne perché arriva un colore di troppo, due colori che percorrono insieme una strada e raggi che si incrociano in una casella vuota.",
      "Si può risolvere anche stampando in bianco e nero: ogni colore della luce ha una forma (rosso △, verde □, blu ○). Ogni cristallo mostra le forme di tutti i colori di cui ha bisogno: il giallo è △□, il magenta △○ e il ciano □○.",
      "Mescolare luci è additivo: una seconda luce colorata porta più luce all’occhio. Mescolare colori a pigmento o inchiostri è sottrattivo: ogni colore filtra via parte della luce, e più si mescola, meno ne resta. Questi campi usano solo la miscela additiva e trattano rosso, verde e blu come accesi o spenti, senza luce forte o debole. La miscela di luci si collega ai contenuti su luce e colori delle Indicazioni nazionali (scienze, scuola secondaria di primo grado), e la riflessione che ne sta alla base al tema della luce nella scuola primaria. Gli specchi semiriflettenti sono un approfondimento.",
      "Pubblicata con licenza CC BY-NC 4.0: puoi stampare, copiare, condividere e adattare liberamente, senza scopo commerciale, citando la fonte (PRISM, A Driven)."
    ],
    "pdf": "Scheda in PDF (2 pagine A4)",
    "answersPdf": "Soluzioni in PDF (1 pagina A4)",
    "print": "Stampa questa pagina",
    "answersLink": "Vedi soluzioni e spiegazioni →",
    "worksheetLink": "← Torna alla scheda",
    "guideLink": "Ogni principio nel dettaglio: guida per insegnanti",
    "learnLink": "Concetto: la miscela di luci colorate",
    "kicker": "Scheda PRISM · Esercizi di miscela di luci",
    "title": "Esercizi di miscela di luci",
    "subtitle": "Un raggio per più cristalli, due colori su una strada",
    "fields": [
      "Nome",
      "Classe",
      "Data"
    ],
    "rulesH": "Come si gioca",
    "rules": [
      "La luce colorata esce da ogni sorgente di luce (il quadrato con una piccola freccia) nella direzione della freccia e va dritta finché non incontra qualcosa. I raggi che si incrociano non si disturbano. La luce che arriva a una sorgente di luce o a un cristallo si ferma lì.",
      "Uno specchio devia la luce di 90°. Uno specchio semiriflettente (il pezzo con due linee) forma due raggi dello stesso colore: uno prosegue dritto e l’altro viene deviato. A ogni tocco uno specchio o uno specchio semiriflettente ruota di 90° in senso orario. Le sorgenti di luce e i cristalli non si muovono.",
      "In questo gioco i colori si combinano solo in un cristallo (rosso + verde = giallo, rosso + blu = magenta, verde + blu = ciano). Un cristallo (esagono) si accende solo se riceve esattamente i colori disegnati su di esso. Se manca un colore o ne avanza uno, resta spento. La luce non necessaria può uscire dal campo."
    ],
    "legendH": "Simboli",
    "legend": {
      "source": "Sorgente di luce",
      "mirror": "Specchio",
      "splitter": "Specchio semiriflettente",
      "crystal": "Cristallo",
      "r": "rosso",
      "g": "verde",
      "b": "blu"
    },
    "task": "Cerchia i pezzi da girare e disegna a matita la luce, con entrambi i raggi a ogni specchio semiriflettente. Dove due colori condividono la strada, scrivili tutti e due.",
    "boards": [
      {
        "name": "Un raggio verde, quattro cristalli",
        "goal": "Usa la luce verde (□) e quella rossa (△) per accendere il cristallo giallo (△□) della riga in basso e i tre cristalli verdi (□).",
        "taps": "Gira cinque pezzi, uno alla volta.",
        "hint": "I tre specchi semiriflettenti sono sulla riga della sorgente verde (la terza dall’alto). Nel campo iniziale il rosso arriva ai due cristalli verdi della colonna C, che quindi sono spenti. Il rosso serve a un solo cristallo."
      },
      {
        "name": "Due colori, uno specchio semiriflettente",
        "goal": "Usa la luce verde (□) e quella blu (○) per accendere i tre cristalli ciano (□○), uno nella colonna F e due nella colonna A.",
        "taps": "Gira cinque pezzi, uno alla volta.",
        "hint": "Nel campo iniziale al cristallo ciano di destra arriva solo il verde, e il blu che scende dall’angolo in alto a destra esce presto dal campo. I due colori non hanno bisogno di strade separate verso sinistra."
      },
      {
        "name": "Un raggio rosso, tre cristalli",
        "goal": "Usa la luce rossa (△) e quella blu (○) per accendere il cristallo magenta (△○) della riga in basso e i due cristalli rossi (△) in alto a sinistra.",
        "taps": "Gira sei pezzi, uno alla volta.",
        "hint": "Il blu arriva al cristallo magenta già nel campo iniziale. Un solo raggio rosso deve riempire tutti e tre i cristalli: decidi prima dove va ciascuno dei due raggi che escono dal primo specchio semiriflettente sulla strada del rosso."
      },
      {
        "name": "Incrociati, poi insieme",
        "goal": "Usa la luce verde (□) e quella rossa (△) per accendere i tre cristalli gialli (△□) in alto a destra e il cristallo verde (□) della riga in basso.",
        "taps": "Gira sei pezzi, uno alla volta.",
        "hint": "Il cristallo verde è già acceso nel campo iniziale, quindi tieni lontano il rosso. Nel campo risolto, tutti e tre i cristalli gialli ricevono la luce dal basso. Trova dove rosso e verde salgono sulla stessa strada."
      }
    ],
    "answerLine": "Caselle girate",
    "extraTag": "Approfondimento",
    "appNote": "Sono i livelli 103, 111, 117 e 125 dell’app PRISM, del capitolo 4, «Mix» (mescolare).",
    "page2H": "Miscela di luci, un passo avanti",
    "page2Note": "Campo iniziale = prima di girare qualsiasi pezzo. Campo risolto = tutti i pezzi girati come nella soluzione del fronte.",
    "concepts": [
      {
        "h": "Una sorgente, due tipi di cristallo",
        "body": "Quando uno specchio semiriflettente divide un raggio colorato, un ramo può accendere un cristallo che vuole solo quel colore, mentre l’altro si unisce alla luce di un’altra sorgente su un cristallo di colore misto. Lo stesso rosso lavora da solo in un punto e in coppia con il blu in un altro.",
        "q": "Nel campo 3 risolto, il rosso si divide allo specchio semiriflettente D3. Da quali pezzi passa ciascun raggio, e a quali cristalli arriva?",
        "q2": "Nel campo 3 risolto, se riporti solo lo specchio E5 alla posizione iniziale, quale cristallo si spegne, e che colore gli resta?",
        "lines": 6
      },
      {
        "h": "Un colore di troppo",
        "body": "Ricevere almeno i propri colori non basta: un cristallo si accende solo se riceve esattamente quei colori. Il rosso che finisce su un cristallo verde forma il giallo, che non è verde; anche il verde su un cristallo magenta lo spegne. È importante dove la luce non deve andare quanto dove deve andare.",
        "q": "Nel campo 1 iniziale, quale colore arriva ai cristalli verdi C1 e C2? Da quale sorgente, e attraverso quali pezzi?",
        "q2": "Nel campo 1 risolto, se riporti solo lo specchio D5 alla posizione iniziale, quali colori ricevono i cristalli C1, C2, F3 ed E6, e quali si accendono?",
        "lines": 6
      },
      {
        "h": "Due colori sulla stessa strada",
        "body": "Quando due colori arrivano a uno specchio semiriflettente da lati diversi, il raggio dritto dell’uno e il raggio deviato dell’altro possono uscire nella stessa direzione. Sul campo viaggiano poi affiancati, così un cristallo in fondo alla strada guadagna o perde entrambi i colori insieme.",
        "q": "Nel campo 2 risolto, da che lato arrivano il verde e il blu allo specchio semiriflettente E4? Quali colori escono da E4 verso destra (verso F4) e verso il basso (verso E5)?",
        "q2": "Nel campo 2 risolto, se riporti solo lo specchio semiriflettente E5 alla posizione iniziale, che cosa succede a ciascuno dei tre cristalli? Che differenza c’è con riportare solo lo specchio F3?",
        "lines": 6
      },
      {
        "h": "I raggi incrociati passano dritti",
        "extra": true,
        "body": "Due raggi che si incrociano in una casella vuota non cambiano né colore né direzione. Anche i raggi veri si incrociano senza cambiare, ma un foglio bianco messo dove rosso e verde si sovrappongono lì appare giallo. Il gioco considera il colore solo della luce che arriva a un cristallo.",
        "q": "Nel campo 4 risolto, elenca tutti i raggi che passano dalla casella vuota E5. Di che colore è ciascuno, e in che direzione va? Dove si combinano per la prima volta questi colori?",
        "q2": "Nel campo 4 risolto, se riporti solo lo specchio semiriflettente D5 alla posizione iniziale, che cosa arriva ai tre cristalli gialli e al cristallo verde C6? Dove va il rosso deviato a sinistra?",
        "lines": 6
      }
    ],
    "qrH": "Provalo senza l’app",
    "qrBody": "Inquadra con la fotocamera del telefono per giocare nel browser l’enigma di luce del giorno, tre campi nuovi ogni giorno. Alcuni chiedono di mescolare i colori.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "La miscela di luci si collega a luce e colori nelle scienze della scuola secondaria di primo grado, e la riflessione alla scuola primaria (Indicazioni nazionali). Gli specchi semiriflettenti sono un approfondimento.",
    "license": "CC BY-NC 4.0: condividi e adatta senza scopo commerciale, citando PRISM (A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Soluzioni e spiegazioni",
    "answersKicker": "Per gli insegnanti",
    "beamLegendH": "La luce nei disegni delle soluzioni",
    "beamLegend": {
      "r": "rosso",
      "g": "verde",
      "b": "blu",
      "tap": "numero di tocchi"
    },
    "answers": [
      {
        "taps": "Gira una volta ciascuno: gli specchi semiriflettenti C3, D3 ed E3 e gli specchi D5 e D6. Lascia com’è lo specchio D1.",
        "path": "Il verde da A3 sale allo specchio semiriflettente C3 fino al cristallo C2, sale allo specchio semiriflettente D3 e, attraverso lo specchio D1, arriva a C1. Allo specchio semiriflettente E3 prosegue dritto fino a F3, e il suo raggio deviato scende per E4 ed E5 fino a E6. Il rosso da F5 passa da E5 (incrociando il verde che scende), scende allo specchio D5, gira a destra allo specchio D6 e arriva a E6 da sinistra, dove si unisce al verde per formare il giallo. Nel campo iniziale il rosso saliva in D5 e arrivava a C1 e C2."
      },
      {
        "taps": "Gira una volta ciascuno: lo specchio F3, lo specchio semiriflettente E4, lo specchio A5 e gli specchi semiriflettenti C5 ed E5. Lascia come sono gli specchi C4, D4 ed E3.",
        "path": "Il verde da D6, deviato in D4, entra nello specchio semiriflettente E4 da sinistra; il blu da F1, deviato in F3 ed E3, vi entra dall’alto. I due colori escono insieme da E4 verso F4, e insieme verso il basso fino allo specchio semiriflettente E5, dove i raggi dritti escono dal campo. I raggi deviati a sinistra passano da D5 e si dividono in C5 verso A6 (attraverso lo specchio A5) e A4 (attraverso lo specchio C4). Tutti e tre ricevono verde e blu: ciano."
      },
      {
        "taps": "Gira una volta ciascuno: gli specchi semiriflettenti B2, D3 ed E6 e gli specchi B3, D5 ed E5. Nessun pezzo resta com’è.",
        "path": "Il blu da A6 arriva da sinistra al cristallo magenta C6 già nel campo iniziale. Il rosso da D1 si divide allo specchio semiriflettente D3. Il raggio dritto gira a destra allo specchio D5 e scende allo specchio E5; allo specchio semiriflettente E6, il suo raggio deviato passa da D6 e arriva a C6 da destra: magenta (il raggio dritto esce dal campo). Il raggio deviato a sinistra in D3 passa da C3, sale allo specchio B3 e si divide allo specchio semiriflettente B2 verso i cristalli rossi B1 e A2."
      },
      {
        "taps": "Gira una volta ciascuno: gli specchi semiriflettenti E2, F4 e D5 e gli specchi D4, E4 e F5. Lascia come sono lo specchio semiriflettente C5 e lo specchio F2.",
        "path": "Il verde da A5 scende allo specchio semiriflettente C5 fino al cristallo verde C6; il suo raggio dritto attraversa D5 ed E5 e sale allo specchio F5. Il rosso da E6 passa da E5, gira a sinistra in E4 e scende in D4; in D5 il suo raggio deviato a destra passa da E5 e sale anch’esso in F5. I raggi che scendono da D5 escono dal campo. Da F5 i due colori si dividono in F4: dritti verso F3, e a sinistra verso E4, che li fa salire allo specchio semiriflettente E2; da lì, dritti verso E1 e a destra verso lo specchio F2, che li fa salire a F1. Tutti e tre sono gialli."
      }
    ],
    "conceptAnswersH": "Soluzioni del retro",
    "conceptAnswers": [
      "1. Il raggio dritto passa dagli specchi D5 ed E5 e dallo specchio semiriflettente E6 fino al cristallo magenta C6, dove arriva da destra. Il raggio deviato passa dallo specchio B3 e dallo specchio semiriflettente B2 fino ai cristalli rossi B1 e A2. Se riporti solo E5, il rosso sale in E5 ed esce dal campo: a C6 resta solo il blu e si spegne; A2 e B1 restano accesi.",
      "2. Solo rosso, quindi sono spenti tutti e due. Il rosso da F5 sale allo specchio D5 e si divide allo specchio semiriflettente D3: il raggio dritto passa dallo specchio D1 fino a C1, quello deviato sale allo specchio semiriflettente C3 fino a C2. Se riporti solo D5, C1 e F3 ricevono verde e rosso, cioè giallo, e si spengono; C2 (solo verde) ed E6 (verde e rosso) restano accesi.",
      "3. Il verde da sinistra, il blu dall’alto. Sia la luce che esce a destra sia quella che esce verso il basso portano verde e blu. Se riporti solo E5, i due colori girano a destra in E5 ed escono dal campo: A4 e A6 non ricevono nulla e si spengono, F4 resta acceso. Se riporti solo F3, il blu esce dal campo in F3, quindi i tre cristalli ricevono solo verde e si spengono.",
      "4. Tre: il rosso che sale (da E6), e il verde e il rosso che vanno a destra (entrambi da D5). Nel gioco in E5, che non ha cristallo, non si combina nulla; questi colori si combinano per la prima volta nei cristalli gialli F3, E1 e F1. Se riporti solo D5, i tre cristalli gialli ricevono solo verde e si spengono, e C6 resta acceso. Il rosso deviato a sinistra si divide allo specchio semiriflettente C5 e si ferma alla sorgente A5 oppure esce dal campo risalendo la colonna C, quindi non arriva mai a C6."
    ]
  },
  tr: {
    "pageTitle": "Işık Karışımı Alıştırması: bir ışını birkaç kristale bölen ve iki rengi tek yoldan gönderen yazdırılabilir çalışma kâğıdı",
    "navLabel": "Yazdırılabilir çalışma kâğıdı: Işık Karışımı Alıştırması",
    "desc": "A Driven’ın ışık bulmacası oyunu PRISM’in 4. bölümünden dört tahtada kırmızı, yeşil ve mavi ışınları bölüp birleştirerek sarı, magenta ve camgöbeği kristalleri tek renkli kristallerle birlikte yaktığın ücretsiz, yazdırılabilir bir çalışma kâğıdı. Siyah beyaz yazdırılabilir, cevap anahtarı var.",
    "level": "Ortaokul",
    "meta": "Ortaokul · 2 sayfa A4 + 1 sayfa cevap anahtarı · Gerekenler: bir kurşun kalem",
    "intro": [
      "Işık Karışımı Temelleri’nden sonraki adım: her biri beş ya da altı çevirme isteyen 4. bölümden dört tahta. Öğrenci için bir A4 kâğıt (ön ve arka) ile öğretmen için tek sayfalık bir cevap anahtarı var. Ön yüzde tek bir yeşil ışın dört kristale yetmeli, yeşil ile mavi üç camgöbeği kristale giderken bir yarı geçirgen aynada buluşur, tek bir kırmızı ışın magenta kristalde maviye katılır ve iki kırmızı kristali tek başına yakar, kırmızı ile yeşil ise kesiştikten sonra üç sarı kristale aynı yoldan gider. Arka yüzde öğrenciler iki tür kristali yakan tek bir kaynağı, fazladan bir renk geldiği için sönen bir kristali, aynı yoldan birlikte giden iki rengi ve boş karede kesişen ışınları inceler.",
      "Siyah beyaz yazdırsan da çözebilmen için her ışık rengi bir şekil taşır (kırmızı △, yeşil □, mavi ○). Her kristal ihtiyaç duyduğu bütün renklerin şekillerini taşır: sarı △□, magenta △○, camgöbeği □○.",
      "Işık karışımı toplamalıdır: ikinci bir renkli ışık eklemek göze daha fazla ışık getirir. Boya ya da mürekkep karışımı çıkarmalıdır: her renk ışığın bir kısmını süzer, bu yüzden ne kadar çok karıştırırsan o kadar az ışık kalır. Bu tahtalar yalnızca toplamalı türü kullanır ve kırmızı, yeşil, maviyi yalnızca yanık ya da sönük sayar; güçlü ya da zayıf ışık yoktur. Işık karışımı, MEB Fen Bilimleri Dersi Öğretim Programı’ndaki ışık ve renk konularıyla ilişkilidir; arkasındaki aynada yansıma ise daha önce, ilkokuldaki ışık konusuyla ilişkilidir. Yarı geçirgen aynalar ek bilgidir.",
      "CC BY-NC 4.0 lisansıyla yayımlanmıştır: kaynağı (PRISM, A Driven) belirtmek koşuluyla ticari olmayan amaçlarla özgürce yazdırabilir, kopyalayabilir, paylaşabilir ve uyarlayabilirsin."
    ],
    "pdf": "Çalışma kâğıdı PDF (2 sayfa A4)",
    "answersPdf": "Cevap anahtarı PDF (1 sayfa A4)",
    "print": "Bu sayfayı yazdır",
    "answersLink": "Cevaplar ve açıklamalar →",
    "worksheetLink": "← Çalışma kâğıdına dön",
    "guideLink": "Her ilke daha ayrıntılı: öğretmen rehberi",
    "learnLink": "Kavram: renkli ışıkların karışımı",
    "kicker": "PRISM çalışma kâğıdı · Işık Karışımı Alıştırması",
    "title": "Işık Karışımı Alıştırması",
    "subtitle": "Birkaç kristale bir ışın, tek yolda iki renk",
    "fields": [
      "Ad",
      "Sınıf",
      "Tarih"
    ],
    "rulesH": "Nasıl oynanır",
    "rules": [
      "Renkli ışık, her ışık kaynağından (küçük oklu kare) okun yönünde çıkar ve bir şeye çarpana kadar düz gider. Kesişen ışınlar birbirini etkilemez. Işık, bir ışık kaynağında ya da kristalde durur.",
      "Bir ayna ışığı 90° saptırır. Yarı geçirgen ayna (iki çizgi) aynı renkte iki ışın oluşturur: biri düz devam eder, diğeri sapar. Her dokunuşta bir ayna ya da yarı geçirgen ayna saat yönünde 90° döner. Işık kaynakları ve kristaller yerinden oynamaz.",
      "Bu oyunda renkler yalnızca kristalde birleşir (kırmızı + yeşil = sarı, kırmızı + mavi = magenta, yeşil + mavi = camgöbeği). Bir kristal (altıgen) yalnızca üzerinde çizili renkleri tam olarak alırsa yanar; bir renk eksik ya da fazlaysa sönük kalır. Kullanılmayan ışık tahtadan çıkabilir."
    ],
    "legendH": "Simgeler",
    "legend": {
      "source": "Işık kaynağı",
      "mirror": "Ayna",
      "splitter": "Yarı geçirgen ayna",
      "crystal": "Kristal",
      "r": "kırmızı",
      "g": "yeşil",
      "b": "mavi"
    },
    "task": "Çevrilecek parçaları daire içine al ve ışığı kurşun kalemle çiz; her yarı geçirgen aynada iki ışını da çiz. İki renk aynı yoldan gidiyorsa ikisini de yaz.",
    "boards": [
      {
        "name": "Bir yeşil ışın, dört kristal",
        "goal": "Yeşil (□) ve kırmızı (△) ile en alt satırdaki sarı (△□) kristali ve üç yeşil (□) kristalin hepsini yak.",
        "taps": "Beş parçayı birer kez çevir.",
        "hint": "Üç yarı geçirgen aynanın üçü de yeşil kaynağın satırında (yukarıdan üçüncü). Başlangıç tahtasında kırmızı C sütunundaki iki yeşil kristale ulaşır, bu yüzden ikisi de sönük. Kırmızı yalnızca bir kristalde gerekli."
      },
      {
        "name": "İki renk bir yarı geçirgen aynada",
        "goal": "Yeşil (□) ve mavi (○) ile üç camgöbeği (□○) kristalin hepsini yak: biri F sütununda, ikisi A sütununda.",
        "taps": "Beş parçayı birer kez çevir.",
        "hint": "Başlangıç tahtasında sağdaki camgöbeği kristale yalnızca yeşil ulaşır, sağ üst köşeden gelen mavi ise hemen tahtadan çıkar. İki rengin sola ayrı yollardan gitmesi gerekmez."
      },
      {
        "name": "Bir kırmızı ışın, üç kristal",
        "goal": "Kırmızı (△) ve mavi (○) ile en alt satırdaki magenta (△○) kristali ve sol üstteki iki kırmızı (△) kristali yak.",
        "taps": "Altı parçayı birer kez çevir.",
        "hint": "Mavi, başlangıç tahtasında magenta kristale ulaşıyor. Tek bir kırmızı ışın üç kristali de doldurmalı; önce kırmızının yolundaki ilk yarı geçirgen aynadan çıkan iki ışının her birinin nereye gideceğine karar ver."
      },
      {
        "name": "Önce kesişir, sonra birlikte",
        "goal": "Yeşil (□) ve kırmızı (△) ile sağ üstteki üç sarı (△□) kristali ve en alt satırdaki yeşil (□) kristali yak.",
        "taps": "Altı parçayı birer kez çevir.",
        "hint": "Yeşil kristal başlangıç tahtasında yanıyor, bu yüzden kırmızıyı ondan uzak tut. Çözülmüş tahtada üç sarı kristal de ışığını aşağıdan alır. Kırmızı ile yeşilin aynı yola girdiği yeri bul."
      }
    ],
    "answerLine": "Çevrilen kareler",
    "extraTag": "Ek bilgi",
    "appNote": "PRISM uygulamasının 4. bölümü «Mix» (karıştırmak) içindeki 103, 111, 117 ve 125. seviyeleridir.",
    "page2H": "Işık karışımında bir adım öteye",
    "page2Note": "Başlangıç tahtası = henüz hiçbir şey çevrilmemiş. Çözülmüş tahta = her parça ön yüzün cevabındaki gibi çevrilmiş.",
    "concepts": [
      {
        "h": "Bir kaynak, iki tür kristal",
        "body": "Bir yarı geçirgen ayna tek renkli bir ışını böldüğünde, bir kol yalnızca o rengi isteyen bir kristali yakabilir, diğer kol ise başka bir kaynağın ışığıyla karışık renkli bir kristalde eşleşir. Aynı kırmızı bir yerde tek başına, başka bir yerde mavinin eşi olarak çalışır.",
        "q": "Çözülmüş 3. tahtada kırmızı, D3 yarı geçirgen aynasında ikiye ayrılır. Her ışın hangi parçalardan geçer ve hangi kristallere ulaşır?",
        "q2": "Çözülmüş 3. tahtada yalnızca E5 aynasını başlangıç konumuna döndürürsen hangi kristal söner ve üzerinde hangi renk kalır?",
        "lines": 6
      },
      {
        "h": "Bir renk fazla",
        "body": "Renklerini almak yetmez: bir kristal yalnızca tam olarak o renkleri alırsa yanar. Yeşil kristale sızan kırmızı sarı oluşturur, bu da yeşil değildir; magenta kristale gelen yeşil de onu söndürür. Işığın gitmemesi gereken yer, gitmesi gereken yer kadar önemlidir.",
        "q": "Başlangıçtaki 1. tahtada C1 ve C2 yeşil kristallerine hangi renk ulaşır? Hangi kaynaktan, hangi parçalardan geçerek?",
        "q2": "Çözülmüş 1. tahtada yalnızca D5 aynasını başlangıç konumuna döndürürsen C1, C2, F3 ve E6 kristalleri hangi renkleri alır ve hangileri yanar?",
        "lines": 6
      },
      {
        "h": "İki renk tek yolu paylaşır",
        "body": "İki renk bir yarı geçirgen aynaya farklı taraflardan ulaştığında, bir rengin düz ışını ile ötekinin sapan ışını aynı yöne çıkabilir. Oyun tahtasında bundan sonra yan yana giderler, bu yüzden yolun sonundaki kristal iki rengi birden kazanır ya da kaybeder.",
        "q": "Çözülmüş 2. tahtada yeşil ve mavi E4 yarı geçirgen aynasına hangi taraftan ulaşır? E4’ten sağa (F4’e doğru) ve aşağı (E5’e doğru) hangi renkler çıkar?",
        "q2": "Çözülmüş 2. tahtada yalnızca E5 yarı geçirgen aynasını başlangıç konumuna döndürürsen üç kristalin her birine ne olur? Bu, yalnızca F3 aynasını döndürmekten nasıl farklıdır?",
        "lines": 6
      },
      {
        "h": "Kesişen ışınlar düz geçer",
        "extra": true,
        "body": "Boş bir karede kesişen iki ışının ne rengi ne yönü değişir. Gerçek ışınlar da değişmeden kesişir, ama kırmızı ile yeşilin üst üste geldiği yere tutulan beyaz kâğıt orada sarı görünür. Oyun yalnızca kristale ulaşan ışığın rengini sayar.",
        "q": "Çözülmüş 4. tahtada boş E5 karesinden geçen bütün ışınları yaz. Her biri ne renk ve hangi yöne gidiyor? Bu renkler ilk kez nerede birleşir?",
        "q2": "Çözülmüş 4. tahtada yalnızca D5 yarı geçirgen aynasını başlangıç konumuna döndürürsen üç sarı kristale ve C6 yeşil kristaline ne ulaşır? Sola sapan kırmızı nereye gider?",
        "lines": 6
      }
    ],
    "qrH": "Uygulama olmadan dene",
    "qrBody": "Telefon kameranla tarayarak günün ışık bulmacasını tarayıcıda oyna. Her gün üç yeni tahta çıkar ve bazıları renk karıştırmanı ister.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "Işık karışımı ortaokul fen bilimlerindeki ışık ve renk konularıyla, yansıma ise ilkokuldaki ışık konusuyla ilişkilidir (MEB Fen Bilimleri Dersi Öğretim Programı). Yarı geçirgen aynalar ek bilgidir.",
    "license": "CC BY-NC 4.0: PRISM’i (A Driven) belirtmek koşuluyla ticari olmayan amaçlarla paylaşabilir ve uyarlayabilirsin.",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Cevaplar ve açıklamalar",
    "answersKicker": "Öğretmenler için",
    "beamLegendH": "Cevap çizimlerindeki ışık",
    "beamLegend": {
      "r": "kırmızı",
      "g": "yeşil",
      "b": "mavi",
      "tap": "dokunma sayısı"
    },
    "answers": [
      {
        "taps": "Birer kez çevir: C3, D3 ve E3 yarı geçirgen aynalarını ve D5, D6 aynalarını. D1 aynasını olduğu gibi bırak.",
        "path": "A3’ten çıkan yeşil, C3 yarı geçirgen aynasında yukarı sapıp C2 kristaline, D3 yarı geçirgen aynasında yukarı sapıp D1 aynası üzerinden C1’e ulaşır; E3 yarı geçirgen aynasında düz devam edip F3’e gider, orada aşağı da sapıp E4 ve E5’ten geçerek E6’ya ulaşır. F5’ten çıkan kırmızı E5’ten geçer (aşağı inen yeşili keserek), D5 aynasında aşağı iner, D6 aynasında sağa döner ve E6’ya soldan ulaşır; orada yeşille birleşip sarı oluşturur. Başlangıç tahtasında kırmızı D5’te yukarı sapıp C1 ve C2’ye ulaşıyordu."
      },
      {
        "taps": "Birer kez çevir: F3 aynasını, E4 yarı geçirgen aynasını, A5 aynasını ve C5, E5 yarı geçirgen aynalarını. C4, D4 ve E3 aynalarını olduğu gibi bırak.",
        "path": "D6’dan çıkıp D4’te sapan yeşil E4 yarı geçirgen aynasına soldan girer; F1’den çıkıp F3 ve E3’te sapan mavi ise yukarıdan girer. İki renk E4’ten birlikte F4’e, birlikte de aşağı E5 yarı geçirgen aynasına gider; orada düz ışınlar tahtadan çıkar. Sola sapan ışınlar D5’ten geçer ve C5’te ayrılarak A6’ya (A5 aynası üzerinden) ve A4’e (C4 aynası üzerinden) gider. Üçü de yeşil ve mavi alır: camgöbeği."
      },
      {
        "taps": "Birer kez çevir: B2 yarı geçirgen aynasını, B3 aynasını, D3 yarı geçirgen aynasını, D5 ve E5 aynalarını ve E6 yarı geçirgen aynasını. Olduğu gibi bırakılan parça yok.",
        "path": "A6’dan çıkan mavi, başlangıç tahtasından beri C6 magenta kristaline soldan ulaşır. D1’den çıkan kırmızı D3 yarı geçirgen aynasında ayrılır. Düz ışın D5 aynasında sağa döner ve E5 aynasında aşağı iner; E6 yarı geçirgen aynasında sapan ışını D6’dan geçip C6’ya sağdan ulaşır ve magenta oluşturur (düz ışın tahtadan çıkar). D3’te sola sapan ışın C3’ten geçer, B3 aynasında yukarı çıkar ve B2 yarı geçirgen aynasında ayrılarak B1 ve A2 kırmızı kristallerine ulaşır."
      },
      {
        "taps": "Birer kez çevir: E2 yarı geçirgen aynasını, D4 ve E4 aynalarını, F4 ve D5 yarı geçirgen aynalarını ve F5 aynasını. C5 yarı geçirgen aynasını ve F2 aynasını olduğu gibi bırak.",
        "path": "A5’ten çıkan yeşil, C5 yarı geçirgen aynasında aşağı sapıp C6 yeşil kristaline ulaşır; düz ışını D5 ve E5’ten geçer ve F5 aynasında yukarı çıkar. E6’dan çıkan kırmızı E5’ten geçer, E4’te sola döner ve D4’te aşağı iner; D5’te sağa sapan ışını E5’ten geçer ve o da F5’te yukarı çıkar. D5’ten aşağı inen ışınlar tahtadan çıkar. F5’ten itibaren iki renk F4’te ayrılır: düz F3’e, sola ise E4’e, oradan yukarı E2 yarı geçirgen aynasına, sonra düz E1’e ve sağa F2 aynasına gider; bu ayna ışığı yukarı F1’e saptırır. Üçü de sarıdır."
      }
    ],
    "conceptAnswersH": "Arka yüzün cevapları",
    "conceptAnswers": [
      "1. Düz ışın D5 ve E5 aynalarından ve E6 yarı geçirgen aynasından geçip C6 magenta kristaline sağdan ulaşır. Sapan ışın B3 aynasından ve B2 yarı geçirgen aynasından geçip B1 ve A2 kırmızı kristallerine ulaşır. Yalnızca E5’i başlangıca döndürürsen kırmızı E5’te yukarı sapıp tahtadan çıkar, bu yüzden C6’da yalnızca mavi kalır ve söner; A2 ve B1 yanık kalır.",
      "2. Yalnızca kırmızı, bu yüzden ikisi de sönük. F5’ten çıkan kırmızı D5 aynasında yukarı sapar ve D3 yarı geçirgen aynasında ayrılır: düz ışın D1 aynası üzerinden C1’e gider, sapan ışın C3 yarı geçirgen aynasında yukarı sapıp C2’ye gider. Yalnızca D5’i başlangıca döndürürsen C1 ve F3 yeşil ve kırmızı, yani sarı alır ve söner; C2 (yalnızca yeşil) ve E6 (yeşil ve kırmızı) yanık kalır.",
      "3. Yeşil soldan, mavi yukarıdan. Sağa çıkan ışık da aşağı çıkan ışık da yeşil ve maviyi birlikte taşır. Yalnızca E5’i başlangıca döndürürsen iki renk E5’te sağa sapıp tahtadan çıkar: A4 ve A6 hiçbir şey almaz ve söner, F4 yanık kalır. Yalnızca F3’ü başlangıca döndürürsen mavi F3’te tahtadan çıkar, bu yüzden üç kristal de yalnızca yeşil alır ve söner.",
      "4. Üç: yukarı giden kırmızı (E6’dan) ile sağa giden yeşil ve kırmızı (ikisi de D5’ten). Oyunda kristal olmayan E5’te hiçbir şey birleşmez; renkler ilk kez F3, E1 ve F1 sarı kristallerinde birleşir. Yalnızca D5’i başlangıca döndürürsen üç sarı kristal yalnızca yeşil alır ve söner, C6 yanık kalır. Sola sapan kırmızı C5 yarı geçirgen aynasında ayrılır; ya A5’teki kaynakta durur ya da C sütunu boyunca yukarı çıkıp tahtadan çıkar, bu yüzden C6’ya hiç ulaşmaz."
    ]
  },
  'zh-Hant': {
    "pageTitle": "色光混合中級：把一束光分給多個水晶、讓兩種顏色走同一條路的學習單（可列印）",
    "navLabel": "可列印學習單：色光混合中級",
    "desc": "在第 4 章的 4 個棋盤上，用半透鏡把紅、綠、藍光分開又匯合，同時點亮黃、洋紅、青色水晶和單色水晶，用鉛筆來解，免費可列印。使用 A Driven 的光線謎題遊戲 PRISM 的棋盤。適合黑白列印，附答案。",
    "level": "國中",
    "meta": "國中 · A4 2 頁 + 答案 1 頁 · 準備：鉛筆",
    "intro": [
      "這是「色光混合基礎」的下一份，收集了第 4 章中要轉動五到六次的 4 個棋盤。包括一張 A4（正反 2 頁）和一頁給老師用的答案。正面要解：一束綠光負責 4 個水晶的棋盤，綠光和藍光在同一片半透鏡相遇、再去 3 個青色水晶的棋盤，一束紅光既和藍光一起點亮洋紅色水晶、又獨自點亮 2 個紅色水晶的棋盤，以及紅光和綠光先交叉、再沿同一條路去 3 個黃色水晶的棋盤。反面思考一個光源點亮不同種類的水晶、多來一種顏色使水晶熄滅、兩種顏色同走一條路，以及在空格交叉的光。",
      "黑白列印也能做：每種顏色的光都帶有圖形（紅 △、綠 □、藍 ○）。水晶裡畫著它需要的所有顏色的圖形：黃色是 △□，洋紅色是 △○，青色是 □○。",
      "色光混合是加法混色：多加一種色光，進入眼睛的光就更多。顏料或墨水的混合是減法混色：每種顏色都會濾掉一部分光，混得越多，剩下的光越少。這些棋盤只用加法混色，並把紅、綠、藍各自只當成「有」或「沒有」（不分光的強弱）。色光混合與 108 課綱自然科學領域國中「光與影像」中色光的內容相關；它所依據的光的反射，與國小「光的反射與折射」的內容相關。半透鏡是延伸內容。",
      "以 CC BY-NC 4.0 發布。註明出處（PRISM，A Driven）即可在非商業用途下自由列印、影印、分享和改編。"
    ],
    "pdf": "學習單 PDF（A4 2 頁）",
    "answersPdf": "答案 PDF（A4 1 頁）",
    "print": "列印本頁",
    "answersLink": "查看答案與講解 →",
    "worksheetLink": "← 回到學習單",
    "guideLink": "各章原理詳解：教師指南",
    "learnLink": "概念講解：色光的混合",
    "kicker": "PRISM 學習單 · 色光混合中級",
    "title": "色光混合中級",
    "subtitle": "一束光分給多個水晶，兩種顏色走同一條路",
    "fields": [
      "姓名",
      "班級",
      "日期"
    ],
    "rulesH": "玩法",
    "rules": [
      "有顏色的光從光源（帶小箭頭的方形盒子）沿箭頭方向射出。光在碰到東西之前一直沿直線前進，交叉的光束互不影響。照到光源或水晶的光就停在那裡。",
      "鏡子把光轉 90 度；半透鏡（畫有兩條線的零件）把光分成顏色相同的兩束：一束直走，一束轉彎。鏡子和半透鏡每轉一次，就順時針轉 90 度。光源和水晶不能動。",
      "在這個遊戲裡，顏色只在水晶上合在一起（紅＋綠＝黃，紅＋藍＝洋紅，綠＋藍＝青）。水晶（六邊形）只有照到和裡面所畫顏色完全相同的光才會亮。顏色不夠，或多照到別的顏色，都不會亮。用不上的光射出棋盤也沒關係。"
    ],
    "legendH": "圖例",
    "legend": {
      "source": "光源",
      "mirror": "鏡子",
      "splitter": "半透鏡",
      "crystal": "水晶",
      "r": "紅",
      "g": "綠",
      "b": "藍"
    },
    "task": "圈出要轉動的零件，再用鉛筆畫出光路。在半透鏡兩束都要畫；兩種顏色走同一條路時，兩種顏色都要標出。",
    "boards": [
      {
        "name": "一束綠光，四個水晶",
        "goal": "用綠光（□）和紅光（△）點亮最下面一行的黃色水晶（△□）和全部 3 個綠色水晶（□）。",
        "taps": "5 個零件各轉 1 次即可。",
        "hint": "三片半透鏡都在綠色光源所在的行（從上往下第三行）。原來的棋盤上，紅光照到 C 列的兩個綠色水晶，兩個都不亮。只有一個水晶需要紅光。"
      },
      {
        "name": "兩種顏色在一片半透鏡相遇",
        "goal": "用綠光（□）和藍光（○）點亮全部 3 個青色水晶（□○），1 個在 F 列，2 個在 A 列。",
        "taps": "5 個零件各轉 1 次即可。",
        "hint": "原來的棋盤上，右邊的青色水晶只照到綠光，從右上角來的藍光很快射出棋盤。兩種顏色不必分開走到左邊。"
      },
      {
        "name": "一束紅光，三個水晶",
        "goal": "用紅光（△）和藍光（○）點亮最下面一行的洋紅色水晶（△○）和左上方的 2 個紅色水晶（△）。",
        "taps": "6 個零件各轉 1 次即可。",
        "hint": "藍光從原來的棋盤起就照到洋紅色水晶。要用一束紅光填滿 3 個水晶，先決定紅光遇到的第一片半透鏡分出的兩束各去哪裡。"
      },
      {
        "name": "先交叉，再同行",
        "goal": "用綠光（□）和紅光（△）點亮右上方的 3 個黃色水晶（△□）和最下面一行的綠色水晶（□）。",
        "taps": "6 個零件各轉 1 次即可。",
        "hint": "綠色水晶在原來的棋盤上就亮著，所以別讓紅光進去。解開的棋盤上，3 個黃色水晶都從下面得到光。找一找紅光和綠光匯入同一條路的地方。"
      }
    ],
    "answerLine": "轉動的格子",
    "extraTag": "延伸",
    "appNote": "PRISM App 中的第 103、111、117、125 關，屬於第 4 章「混色」。",
    "page2H": "色光混合，再進一步",
    "page2Note": "原來的棋盤是什麼都還沒轉的棋盤，解開的棋盤是按正面答案全部轉好的棋盤。",
    "concepts": [
      {
        "h": "一個光源點亮兩種水晶",
        "body": "用半透鏡把一種顏色的光分開後，一束可以獨自點亮只要這種顏色的水晶，另一束可以和別的光源的光配對，點亮混合色的水晶。同樣的紅光，在一處單獨起作用，在另一處成為藍光的搭檔。",
        "q": "解開的第 3 題中，紅光在 D3 的半透鏡分成兩束。每一束經過哪些零件，照到哪些水晶？",
        "q2": "解開的第 3 題中，如果只把 E5 的鏡子轉回原來的形狀，哪個水晶會熄滅？上面還剩什麼顏色？",
        "lines": 6
      },
      {
        "h": "多一種顏色也不亮",
        "body": "水晶不是「包含」所畫顏色就會亮，而是「只」照到這些顏色才會亮。紅光混進綠色水晶會變成黃色，就不是綠色了；綠光照進洋紅色水晶也會讓它熄滅。光不該去的地方，和光要去的地方一樣重要。",
        "q": "原來的第 1 題中，C1 和 C2 的綠色水晶照到什麼顏色？這束光從哪個光源出發，經過哪些零件？",
        "q2": "解開的第 1 題中，如果只把 D5 的鏡子轉回原來的形狀，C1、C2、F3、E6 的水晶各照到什麼顏色？哪些會亮？",
        "lines": 6
      },
      {
        "h": "兩種顏色走同一條路",
        "body": "兩種顏色從不同方向照到同一片半透鏡時，一種顏色直走的一束和另一種顏色轉彎的一束可能朝同一個方向射出。在遊戲棋盤上，它們之後並排前進，所以路盡頭的水晶會同時得到或同時失去兩種顏色。",
        "q": "解開的第 2 題中，綠光和藍光各從哪邊照到 E4 的半透鏡？從 E4 向右（往 F4）和向下（往 E5）射出的光各含有什麼顏色？",
        "q2": "解開的第 2 題中，如果只把 E5 的半透鏡轉回原來的形狀，3 個水晶各會怎樣？和只把 F3 的鏡子轉回去時有什麼不同？",
        "lines": 6
      },
      {
        "h": "交叉的光直接穿過",
        "extra": true,
        "body": "兩束光在空格交叉，顏色和方向都不會改變。真實的光交叉後也不會改變，但在紅光和綠光重疊的地方放一張白紙，那裡看起來是黃色。遊戲只把照到水晶的光算作顏色。",
        "q": "解開的第 4 題中，寫出經過空格 E5 的所有光束。各是什麼顏色、朝哪個方向？這些顏色最先在哪裡合在一起？",
        "q2": "解開的第 4 題中，如果只把 D5 的半透鏡轉回原來的形狀，3 個黃色水晶和 C6 的綠色水晶各照到什麼？向左轉的紅光去了哪裡？",
        "lines": 6
      }
    ],
    "qrH": "不用 App 也能玩",
    "qrBody": "用手機相機掃一下，就能在瀏覽器裡玩「每日光線謎題」。每天更新三個棋盤，其中也有要混合顏色的棋盤。",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "色光混合與 108 課綱自然科學領域國中「光與影像」中色光的內容相關；它所依據的光的反射，與國小「光的反射與折射」的內容相關。半透鏡是延伸內容。",
    "license": "CC BY-NC 4.0：註明出處（PRISM，A Driven）即可在非商業用途下自由分享和改編。",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "答案與講解",
    "answersKicker": "教師用",
    "beamLegendH": "答案圖中的光",
    "beamLegend": {
      "r": "紅",
      "g": "綠",
      "b": "藍",
      "tap": "轉動次數"
    },
    "answers": [
      {
        "taps": "把 C3、D3、E3 的半透鏡和 D5、D6 的鏡子各轉 1 次。D1 的鏡子不動。",
        "path": "從 A3 出發的綠光在 C3 的半透鏡向上轉，照到 C2 的水晶；在 D3 的半透鏡向上轉，經過 D1 的鏡子照到 C1；在 E3 的半透鏡直走照到 F3，向下轉的一束經過 E4、E5 照到 E6。從 F5 出發的紅光經過 E5（和向下的綠光交叉），在 D5 的鏡子向下轉，在 D6 的鏡子向右轉，從左邊照到 E6，和綠光合成黃色。原來的棋盤上，紅光在 D5 向上轉，照到了 C1 和 C2。"
      },
      {
        "taps": "把 F3 的鏡子、E4 的半透鏡、A5 的鏡子、C5 和 E5 的半透鏡各轉 1 次。C4、D4、E3 的鏡子不動。",
        "path": "從 D6 出發的綠光在 D4 轉彎，從左邊照到 E4 的半透鏡；從 F1 出發的藍光在 F3 和 E3 轉彎，從上面照到 E4。兩種顏色一起從 E4 向右到 F4，又一起向下到 E5 的半透鏡，直走的光射出棋盤。向左轉的光經過 D5，在 C5 分開，照到 A6（經過 A5 的鏡子）和 A4（經過 C4 的鏡子）。3 個都照到綠光和藍光：青色。"
      },
      {
        "taps": "把 B2 的半透鏡、B3 的鏡子、D3 的半透鏡、D5 和 E5 的鏡子、E6 的半透鏡各轉 1 次。沒有不動的零件。",
        "path": "從 A6 出發的藍光，從原來的棋盤起就從左邊照到 C6 的洋紅色水晶。從 D1 出發的紅光在 D3 的半透鏡分成兩束。直走的一束在 D5 的鏡子向右轉，在 E5 的鏡子向下轉；在 E6 的半透鏡轉彎的一束經過 D6，從右邊照到 C6，成為洋紅色（直走的一束射出棋盤）。在 D3 向左轉的一束經過 C3，在 B3 的鏡子向上轉，在 B2 的半透鏡分開，照到 B1 和 A2 的紅色水晶。"
      },
      {
        "taps": "把 E2 的半透鏡、D4 和 E4 的鏡子、F4 和 D5 的半透鏡、F5 的鏡子各轉 1 次。C5 的半透鏡和 F2 的鏡子不動。",
        "path": "從 A5 出發的綠光在 C5 的半透鏡向下轉，照到 C6 的綠色水晶；直走的一束穿過 D5 和 E5，在 F5 的鏡子向上轉。從 E6 出發的紅光經過 E5，在 E4 向左轉，在 D4 向下轉；在 D5 向右轉的一束經過 E5，也在 F5 向上轉。從 D5 向下的光射出棋盤。從 F5 起兩種顏色一起在 F4 分開：直走到 F3；向左到 E4，向上到 E2 的半透鏡，再直走到 E1，向右到 F2 的鏡子，向上轉照到 F1。3 個都是黃色。"
      }
    ],
    "conceptAnswersH": "反面答案",
    "conceptAnswers": [
      "1. 直走的一束經過 D5、E5 的鏡子和 E6 的半透鏡，從右邊照到 C6 的洋紅色水晶。轉彎的一束經過 B3 的鏡子和 B2 的半透鏡，照到 B1 和 A2 的紅色水晶。只把 E5 轉回去，紅光在 E5 向上轉射出棋盤，C6 只剩藍光而熄滅；A2 和 B1 繼續亮著。",
      "2. 只照到紅光，所以都不亮。從 F5 出發的紅光在 D5 的鏡子向上轉，在 D3 的半透鏡分開：直走的一束經過 D1 的鏡子到 C1，轉彎的一束在 C3 的半透鏡向上轉到 C2。只把 D5 轉回去，C1 和 F3 照到綠光和紅光，成為黃色而熄滅；C2（只有綠光）和 E6（綠光和紅光）繼續亮著。",
      "3. 綠光從左邊，藍光從上面。向右和向下射出的光都同時含有綠光和藍光。只把 E5 轉回去，兩種顏色在 E5 向右轉射出棋盤：A4 和 A6 什麼都照不到而熄滅，F4 繼續亮著。只把 F3 轉回去，藍光在 F3 射出棋盤，3 個水晶都只照到綠光而熄滅。",
      "4. 3 束：向上的紅光（來自 E6），以及向右的綠光和紅光（都來自 D5）。在遊戲裡，沒有水晶的 E5 不會合成顏色；它們最先在 F3、E1、F1 的黃色水晶合在一起。只把 D5 轉回去，3 個黃色水晶只照到綠光而熄滅，C6 繼續亮著。向左轉的紅光在 C5 的半透鏡分開，不是停在 A5 的光源，就是沿 C 列向上射出棋盤，所以照不到 C6。"
    ]
  },
  th: {
    "pageTitle": "การผสมแสงระดับกลาง: ใบงานพิมพ์แบ่งลำแสงเดียวให้คริสตัลหลายก้อนและส่งสองสีไปทางเดียวกัน",
    "navLabel": "ใบงานพิมพ์: การผสมแสงระดับกลาง",
    "desc": "ใบงานพิมพ์ฟรีสำหรับใช้ดินสอแก้กระดาน 4 แบบของบทที่ 4 ใน PRISM เกมปริศนาแสงจาก A Driven ที่ต้องแยกและรวมแสงสีแดง เขียว น้ำเงิน ด้วยกระจกกึ่งสะท้อน เพื่อให้คริสตัลสีเหลือง แมเจนตา ฟ้าไซแอน และคริสตัลสีเดียวสว่างพร้อมกัน เหมาะกับการพิมพ์ขาวดำ มีเฉลย",
    "level": "มัธยมศึกษา",
    "meta": "มัธยมศึกษา · A4 2 หน้า + เฉลย 1 หน้า · เตรียม: ดินสอ",
    "intro": [
      "ขั้นต่อจากใบงานพื้นฐานการผสมแสง: กระดาน 4 แบบของบทที่ 4 ที่ต้องหมุนห้าถึงหกครั้ง ประกอบด้วยกระดาษ A4 หนึ่งแผ่น (หน้า-หลัง 2 หน้า) และเฉลยสำหรับครู 1 หน้า ด้านหน้ามีกระดานที่แสงสีเขียวเส้นเดียวต้องดูแลคริสตัลสี่ก้อน กระดานที่แสงสีเขียวกับสีน้ำเงินมาพบกันที่กระจกกึ่งสะท้อนบานเดียวแล้วไปยังคริสตัลสีฟ้าไซแอนสามก้อน กระดานที่แสงสีแดงเส้นเดียวรวมกับสีน้ำเงินที่คริสตัลสีแมเจนตาและทำให้คริสตัลสีแดงสองก้อนสว่างเอง และกระดานที่แสงสีแดงกับสีเขียวตัดกันก่อนจะไปทางเดียวกันสู่คริสตัลสีเหลืองสามก้อน ด้านหลังชวนคิดเรื่องแหล่งกำเนิดแสงเดียวที่ทำให้คริสตัลต่างชนิดสว่าง คริสตัลที่ดับเพราะมีสีเกินมาหนึ่งสี สองสีที่เดินทางไปด้วยกัน และลำแสงที่ตัดกันในช่องว่าง",
      "พิมพ์ขาวดำก็ทำได้ เพราะสีของแสงมีรูปร่างกำกับด้วย (แดง △ เขียว □ น้ำเงิน ○) คริสตัลแต่ละก้อนมีรูปร่างของทุกสีที่ต้องการอยู่ข้างใน สีเหลืองเป็น △□ สีแมเจนตาเป็น △○ และสีฟ้าไซแอนเป็น □○",
      "การผสมแสงเป็นแบบบวก ยิ่งเติมแสงสีเข้าไป แสงก็ยิ่งเข้าตามากขึ้น ส่วนการผสมสีวาดหรือหมึกเป็นแบบลบ แต่ละสีกรองแสงบางส่วนออกไป ยิ่งผสมแสงก็ยิ่งเหลือน้อยลง กระดานเหล่านี้ใช้เฉพาะแบบบวก และนับแสงสีแดง เขียว น้ำเงิน เพียงว่า \"มี\" หรือ \"ไม่มี\" (ไม่คำนึงถึงความแรงของแสง) การผสมแสงสีเกี่ยวข้องกับเรื่องแสงในหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ส่วนการสะท้อนของแสงซึ่งเป็นพื้นฐานก็เกี่ยวข้องกับเรื่องแสงเช่นกัน กระจกกึ่งสะท้อนเป็นเนื้อหาส่วนขยาย",
      "เผยแพร่ภายใต้สัญญาอนุญาต CC BY-NC 4.0 พิมพ์ ถ่ายสำเนา แบ่งปัน และดัดแปลงได้อย่างอิสระเพื่อการไม่แสวงหากำไร โดยระบุที่มา (PRISM, A Driven)"
    ],
    "pdf": "ใบงาน PDF (A4 2 หน้า)",
    "answersPdf": "เฉลย PDF (A4 1 หน้า)",
    "print": "พิมพ์หน้านี้",
    "answersLink": "ดูเฉลยและคำอธิบาย →",
    "worksheetLink": "← กลับไปที่ใบงาน",
    "guideLink": "หลักการของแต่ละบทโดยละเอียด: คู่มือครู",
    "learnLink": "อธิบายแนวคิด: การผสมแสงสี",
    "kicker": "ใบงาน PRISM · การผสมแสงระดับกลาง",
    "title": "การผสมแสงระดับกลาง",
    "subtitle": "ลำแสงเดียวสู่คริสตัลหลายก้อน สองสีบนทางเดียวกัน",
    "fields": [
      "ชื่อ",
      "ชั้น",
      "วันที่"
    ],
    "rulesH": "วิธีเล่น",
    "rules": [
      "แสงสีออกจากแหล่งกำเนิดแสงแต่ละแห่ง (กล่องที่มีลูกศรเล็ก) ตามทิศของลูกศร และเคลื่อนที่เป็นเส้นตรงจนกว่าจะชนกับบางสิ่ง ลำแสงที่ตัดกันไม่รบกวนกัน แสงที่ไปถึงแหล่งกำเนิดแสงหรือคริสตัลจะหยุดอยู่ตรงนั้น",
      "กระจกทำให้แสงหักเลี้ยว 90 องศา กระจกกึ่งสะท้อน (ชิ้นส่วนที่วาดด้วยเส้นสองเส้น) แยกแสงเป็นลำแสงสีเดียวกันสองเส้น เส้นหนึ่งไปตรง อีกเส้นหักเลี้ยว การแตะแต่ละครั้งจะหมุนกระจกหรือกระจกกึ่งสะท้อน 90 องศาตามเข็มนาฬิกา แหล่งกำเนิดแสงและคริสตัลขยับไม่ได้",
      "ในเกมนี้ สีจะรวมกันที่คริสตัลเท่านั้น (แดง + เขียว = เหลือง แดง + น้ำเงิน = แมเจนตา เขียว + น้ำเงิน = ฟ้าไซแอน) คริสตัล (หกเหลี่ยม) จะสว่างก็ต่อเมื่อได้รับแสงสีที่วาดอยู่ข้างในครบพอดี ขาดสีใดสีหนึ่ง หรือมีสีอื่นเกินมา ก็จะไม่สว่าง แสงที่ไม่ได้ใช้ออกจากกระดานไปได้"
    ],
    "legendH": "สัญลักษณ์",
    "legend": {
      "source": "แหล่งกำเนิดแสง",
      "mirror": "กระจก",
      "splitter": "กระจกกึ่งสะท้อน",
      "crystal": "คริสตัล",
      "r": "แดง",
      "g": "เขียว",
      "b": "น้ำเงิน"
    },
    "task": "วงกลมชิ้นส่วนที่ต้องหมุน แล้วใช้ดินสอวาดแสง ที่กระจกกึ่งสะท้อนให้วาดลำแสงทั้งสองเส้น ถ้าสองสีไปทางเดียวกันให้เขียนกำกับทั้งสองสี",
    "boards": [
      {
        "name": "แสงสีเขียวเส้นเดียว คริสตัลสี่ก้อน",
        "goal": "ใช้แสงสีเขียว (□) และแสงสีแดง (△) ทำให้คริสตัลสีเหลือง (△□) ในแถวล่างสุด และคริสตัลสีเขียว (□) ทั้งสามก้อนสว่าง",
        "taps": "ชิ้นส่วน 5 ชิ้น ชิ้นละ 1 ครั้ง",
        "hint": "กระจกกึ่งสะท้อนทั้งสามบานอยู่ในแถวของแหล่งกำเนิดแสงสีเขียว (แถวที่สามจากบน) ในกระดานเริ่มต้น แสงสีแดงถึงคริสตัลสีเขียวสองก้อนในคอลัมน์ C ทั้งคู่จึงดับ คริสตัลที่ต้องการแสงสีแดงมีก้อนเดียว"
      },
      {
        "name": "สองสีพบกันที่กระจกกึ่งสะท้อนบานเดียว",
        "goal": "ใช้แสงสีเขียว (□) และแสงสีน้ำเงิน (○) ทำให้คริสตัลสีฟ้าไซแอน (□○) ทั้งสามก้อนสว่าง ก้อนหนึ่งในคอลัมน์ F สองก้อนในคอลัมน์ A",
        "taps": "ชิ้นส่วน 5 ชิ้น ชิ้นละ 1 ครั้ง",
        "hint": "ในกระดานเริ่มต้น คริสตัลสีฟ้าไซแอนทางขวาได้รับเพียงแสงสีเขียว และแสงสีน้ำเงินจากมุมขวาบนออกจากกระดานไปเร็ว ๆ สองสีไม่ต้องแยกทางกันไปทางซ้าย"
      },
      {
        "name": "แสงสีแดงเส้นเดียว คริสตัลสามก้อน",
        "goal": "ใช้แสงสีแดง (△) และแสงสีน้ำเงิน (○) ทำให้คริสตัลสีแมเจนตา (△○) ในแถวล่างสุด และคริสตัลสีแดง (△) สองก้อนทางซ้ายบนสว่าง",
        "taps": "ชิ้นส่วน 6 ชิ้น ชิ้นละ 1 ครั้ง",
        "hint": "แสงสีน้ำเงินถึงคริสตัลสีแมเจนตาตั้งแต่ต้น แสงสีแดงเส้นเดียวต้องเติมครบสามก้อน ให้ตัดสินก่อนว่าสองเส้นจากกระจกกึ่งสะท้อนบานแรกที่แสงสีแดงพบควรไปที่ใด"
      },
      {
        "name": "ตัดกันก่อน แล้วไปด้วยกัน",
        "goal": "ใช้แสงสีเขียว (□) และแสงสีแดง (△) ทำให้คริสตัลสีเหลือง (△□) สามก้อนทางขวาบน และคริสตัลสีเขียว (□) ในแถวล่างสุดสว่าง",
        "taps": "ชิ้นส่วน 6 ชิ้น ชิ้นละ 1 ครั้ง",
        "hint": "คริสตัลสีเขียวสว่างตั้งแต่ต้น อย่าให้แสงสีแดงเข้า ในกระดานที่แก้เสร็จ คริสตัลสีเหลืองทั้งสามรับแสงจากข้างล่าง ลองหาจุดที่แสงสีแดงกับสีเขียวเข้าทางเดียวกัน"
      }
    ],
    "answerLine": "ช่องที่หมุน",
    "extraTag": "ส่วนขยาย",
    "appNote": "ด่านที่ 103, 111, 117, 125 ในแอป PRISM จากบทที่ 4 \"ผสมสี\"",
    "page2H": "การผสมแสง อีกขั้นหนึ่ง",
    "page2Note": "กระดานเริ่มต้นคือกระดานก่อนหมุนอะไร ส่วนกระดานที่แก้เสร็จคือกระดานที่หมุนทุกชิ้นตามคำตอบด้านหน้าแล้ว",
    "concepts": [
      {
        "h": "แหล่งกำเนิดแสงเดียว คริสตัลสองชนิด",
        "body": "เมื่อกระจกกึ่งสะท้อนแยกแสงสีเดียว เส้นหนึ่งทำให้คริสตัลที่ต้องการแค่สีนั้นสว่างได้เอง อีกเส้นจับคู่กับแสงจากแหล่งอื่นที่คริสตัลสีผสม แสงสีแดงเดียวกันทำงานเดี่ยวที่หนึ่ง และเป็นคู่ของแสงสีน้ำเงินอีกที่หนึ่ง",
        "q": "ในกระดานที่ 3 ที่แก้เสร็จแล้ว แสงสีแดงแยกเป็นสองเส้นที่กระจกกึ่งสะท้อนใน D3 แต่ละเส้นผ่านชิ้นส่วนใดบ้าง และไปถึงคริสตัลใด",
        "q2": "ในกระดานที่ 3 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกที่ E5 กลับเป็นรูปเริ่มต้นเพียงบานเดียว คริสตัลใดจะดับ และเหลือสีอะไรอยู่บนคริสตัลนั้น",
        "lines": 6
      },
      {
        "h": "สีเกินมาหนึ่งสีก็ดับ",
        "body": "การได้รับสีที่ต้องการครบยังไม่พอ คริสตัลจะสว่างก็ต่อเมื่อได้รับเฉพาะสีเหล่านั้นพอดี แสงสีแดงที่หลุดเข้าคริสตัลสีเขียวทำให้กลายเป็นสีเหลืองซึ่งไม่ใช่สีเขียว แสงสีเขียวเข้าคริสตัลสีแมเจนตาก็ทำให้ดับเช่นกัน ที่ที่แสงต้องไม่ไปจึงสำคัญพอ ๆ กับที่ที่แสงต้องไป",
        "q": "ในกระดานที่ 1 แบบเริ่มต้น แสงสีใดไปถึงคริสตัลสีเขียวที่ C1 และ C2 มาจากแหล่งกำเนิดแสงใด และผ่านชิ้นส่วนใดบ้าง",
        "q2": "ในกระดานที่ 1 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกที่ D5 กลับเป็นรูปเริ่มต้นเพียงบานเดียว คริสตัลที่ C1, C2, F3 และ E6 ได้รับสีอะไร และก้อนใดสว่าง",
        "lines": 6
      },
      {
        "h": "สองสีไปทางเดียวกัน",
        "body": "เมื่อสองสีมาถึงกระจกกึ่งสะท้อนบานเดียวจากคนละด้าน ลำแสงที่ไปตรงของสีหนึ่งกับลำแสงที่หักของอีกสีอาจออกไปทางเดียวกัน บนกระดานเกมทั้งสองสีจึงเดินทางคู่กันต่อไป คริสตัลที่ปลายทางจะได้หรือเสียทั้งสองสีพร้อมกัน",
        "q": "ในกระดานที่ 2 ที่แก้เสร็จแล้ว แสงสีเขียวและสีน้ำเงินมาถึงกระจกกึ่งสะท้อนใน E4 จากด้านใด แสงที่ออกจาก E4 ไปทางขวา (ไปยัง F4) และลงล่าง (ไปยัง E5) มีสีอะไรบ้าง",
        "q2": "ในกระดานที่ 2 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกกึ่งสะท้อนที่ E5 กลับเป็นรูปเริ่มต้นเพียงบานเดียว คริสตัลทั้งสามก้อนจะเป็นอย่างไร ต่างจากการหมุนกระจกที่ F3 กลับเพียงบานเดียวอย่างไร",
        "lines": 6
      },
      {
        "h": "ลำแสงตัดกันแล้วผ่านไปตรง ๆ",
        "extra": true,
        "body": "ลำแสงสองเส้นที่ตัดกันในช่องว่างไม่เปลี่ยนทั้งสีและทิศทาง แสงจริงก็ตัดกันแล้วผ่านไปโดยไม่เปลี่ยน แต่ถ้าถือกระดาษขาวไว้ตรงที่แสงสีแดงกับสีเขียวซ้อนกัน ตรงนั้นจะดูเป็นสีเหลือง เกมนับสีเฉพาะแสงที่ไปถึงคริสตัล",
        "q": "ในกระดานที่ 4 ที่แก้เสร็จแล้ว จงเขียนลำแสงทุกเส้นที่ผ่านช่องว่าง E5 แต่ละเส้นเป็นสีอะไร และไปทางไหน สีเหล่านี้รวมกันครั้งแรกที่ใด",
        "q2": "ในกระดานที่ 4 ที่แก้เสร็จแล้ว ถ้าหมุนกระจกกึ่งสะท้อนที่ D5 กลับเป็นรูปเริ่มต้นเพียงบานเดียว คริสตัลสีเหลืองสามก้อนและคริสตัลสีเขียวที่ C6 ได้รับอะไร แสงสีแดงที่หักไปทางซ้ายไปที่ใด",
        "lines": 6
      }
    ],
    "qrH": "เล่นได้แม้ไม่มีแอป",
    "qrBody": "สแกนด้วยกล้องโทรศัพท์เพื่อเล่น \"ปริศนาแสงประจำวัน\" ในเบราว์เซอร์ มีกระดานใหม่สามกระดานทุกวัน และบางกระดานต้องผสมสี",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "การผสมแสงสีเกี่ยวข้องกับเรื่องแสงในหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ส่วนการสะท้อนของแสงซึ่งเป็นพื้นฐานก็เกี่ยวข้องกับเรื่องแสงเช่นกัน กระจกกึ่งสะท้อนเป็นเนื้อหาส่วนขยาย",
    "license": "CC BY-NC 4.0: แบ่งปันและดัดแปลงได้เพื่อการไม่แสวงหากำไร โดยระบุที่มา (PRISM, A Driven)",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "เฉลยและคำอธิบาย",
    "answersKicker": "สำหรับครู",
    "beamLegendH": "แสงในภาพเฉลย",
    "beamLegend": {
      "r": "แดง",
      "g": "เขียว",
      "b": "น้ำเงิน",
      "tap": "จำนวนครั้งที่แตะ"
    },
    "answers": [
      {
        "taps": "หมุนกระจกกึ่งสะท้อนที่ C3, D3 และ E3 และกระจกที่ D5 และ D6 อย่างละ 1 ครั้ง ส่วนกระจกที่ D1 ไม่ต้องขยับ",
        "path": "แสงสีเขียวจาก A3 หักขึ้นที่กระจกกึ่งสะท้อนใน C3 ไปถึงคริสตัลที่ C2 หักขึ้นที่กระจกกึ่งสะท้อนใน D3 แล้วผ่านกระจกใน D1 ไปถึง C1 และไปตรงที่กระจกกึ่งสะท้อนใน E3 ไปถึง F3 ส่วนเส้นที่หักลงตรงนั้นผ่าน E4, E5 ไปถึง E6 แสงสีแดงจาก F5 ผ่าน E5 (ตัดกับแสงสีเขียวที่ลงมา) หักลงที่กระจกใน D5 หักไปทางขวาที่กระจกใน D6 แล้วไปถึง E6 จากทางซ้าย รวมกับแสงสีเขียวเป็นสีเหลือง ในกระดานเริ่มต้น แสงสีแดงหักขึ้นที่ D5 และไปตกที่ C1 และ C2"
      },
      {
        "taps": "หมุนกระจกที่ F3 กระจกกึ่งสะท้อนที่ E4 กระจกที่ A5 และกระจกกึ่งสะท้อนที่ C5 และ E5 อย่างละ 1 ครั้ง ส่วนกระจกที่ C4, D4 และ E3 ไม่ต้องขยับ",
        "path": "แสงสีเขียวจาก D6 หักที่ D4 แล้วเข้ากระจกกึ่งสะท้อนใน E4 จากทางซ้าย แสงสีน้ำเงินจาก F1 หักที่ F3 และ E3 แล้วเข้า E4 จากข้างบน ทั้งสองสีออกจาก E4 ไปด้วยกันที่ F4 และลงไปด้วยกันที่กระจกกึ่งสะท้อนใน E5 ซึ่งเส้นที่ไปตรงออกจากกระดาน เส้นที่หักไปทางซ้ายผ่าน D5 แล้วแยกที่ C5 ไปยัง A6 (ผ่านกระจกใน A5) และ A4 (ผ่านกระจกใน C4) ทั้งสามก้อนได้รับแสงสีเขียวและสีน้ำเงิน จึงเป็นสีฟ้าไซแอน"
      },
      {
        "taps": "หมุนกระจกกึ่งสะท้อนที่ B2 กระจกที่ B3 กระจกกึ่งสะท้อนที่ D3 กระจกที่ D5 และ E5 และกระจกกึ่งสะท้อนที่ E6 อย่างละ 1 ครั้ง ไม่มีชิ้นส่วนที่ไม่ต้องขยับ",
        "path": "แสงสีน้ำเงินจาก A6 ไปถึงคริสตัลสีแมเจนตาที่ C6 จากทางซ้ายตั้งแต่กระดานเริ่มต้น แสงสีแดงจาก D1 แยกเป็นสองเส้นที่กระจกกึ่งสะท้อนใน D3 เส้นที่ไปตรงหักไปทางขวาที่กระจกใน D5 และหักลงที่กระจกใน E5 ที่กระจกกึ่งสะท้อนใน E6 เส้นที่หักผ่าน D6 แล้วไปถึง C6 จากทางขวา เกิดเป็นสีแมเจนตา (เส้นที่ไปตรงออกจากกระดาน) เส้นที่หักไปทางซ้ายที่ D3 ผ่าน C3 หักขึ้นที่กระจกใน B3 แล้วแยกที่กระจกกึ่งสะท้อนใน B2 ไปถึงคริสตัลสีแดงที่ B1 และ A2"
      },
      {
        "taps": "หมุนกระจกกึ่งสะท้อนที่ E2 กระจกที่ D4 และ E4 กระจกกึ่งสะท้อนที่ F4 และ D5 และกระจกที่ F5 อย่างละ 1 ครั้ง ส่วนกระจกกึ่งสะท้อนที่ C5 และกระจกที่ F2 ไม่ต้องขยับ",
        "path": "แสงสีเขียวจาก A5 หักลงที่กระจกกึ่งสะท้อนใน C5 ไปถึงคริสตัลสีเขียวที่ C6 เส้นที่ไปตรงผ่าน D5 และ E5 แล้วหักขึ้นที่กระจกใน F5 แสงสีแดงจาก E6 ผ่าน E5 หักไปทางซ้ายที่ E4 และหักลงที่ D4 ที่ D5 เส้นที่หักไปทางขวาผ่าน E5 แล้วหักขึ้นที่ F5 เช่นกัน ลำแสงที่ลงจาก D5 ออกจากกระดาน จาก F5 ทั้งสองสีแยกที่ F4 เส้นตรงไปถึง F3 อีกเส้นไปทางซ้ายถึง E4 แล้วขึ้นไปที่กระจกกึ่งสะท้อนใน E2 จากนั้นไปตรงถึง E1 และไปทางขวาที่กระจกใน F2 ซึ่งหักขึ้นไปถึง F1 ทั้งสามก้อนเป็นสีเหลือง"
      }
    ],
    "conceptAnswersH": "เฉลยด้านหลัง",
    "conceptAnswers": [
      "1. เส้นที่ไปตรงผ่านกระจกใน D5 และ E5 และกระจกกึ่งสะท้อนใน E6 ไปถึงคริสตัลสีแมเจนตาที่ C6 จากทางขวา เส้นที่หักผ่านกระจกใน B3 และกระจกกึ่งสะท้อนใน B2 ไปถึงคริสตัลสีแดงที่ B1 และ A2 ถ้าหมุน E5 กลับเพียงบานเดียว แสงสีแดงจะหักขึ้นที่ E5 และออกจากกระดาน C6 จึงเหลือเพียงแสงสีน้ำเงินและดับ ส่วน A2 และ B1 ยังสว่าง",
      "2. มีเพียงแสงสีแดง ทั้งคู่จึงดับ แสงสีแดงจาก F5 หักขึ้นที่กระจกใน D5 แล้วแยกที่กระจกกึ่งสะท้อนใน D3 เส้นที่ไปตรงผ่านกระจกใน D1 ไปถึง C1 เส้นที่หักขึ้นที่กระจกกึ่งสะท้อนใน C3 ไปถึง C2 ถ้าหมุน D5 กลับเพียงบานเดียว C1 และ F3 ได้รับแสงสีเขียวและสีแดงซึ่งเป็นสีเหลือง จึงดับ ส่วน C2 (สีเขียวอย่างเดียว) และ E6 (สีเขียวและสีแดง) ยังสว่าง",
      "3. แสงสีเขียวมาจากทางซ้าย แสงสีน้ำเงินมาจากข้างบน แสงที่ออกไปทางขวาและแสงที่ลงล่างมีทั้งสีเขียวและสีน้ำเงิน ถ้าหมุน E5 กลับเพียงบานเดียว ทั้งสองสีจะหักไปทางขวาที่ E5 และออกจากกระดาน A4 และ A6 ไม่ได้รับแสงเลยจึงดับ ส่วน F4 ยังสว่าง ถ้าหมุน F3 กลับเพียงบานเดียว แสงสีน้ำเงินออกจากกระดานที่ F3 คริสตัลทั้งสามก้อนได้รับเพียงแสงสีเขียวและดับ",
      "4. สามเส้น คือแสงสีแดงที่ขึ้นไป (จาก E6) และแสงสีเขียวกับสีแดงที่ไปทางขวา (ทั้งคู่จาก D5) ในเกม E5 ไม่มีคริสตัลจึงไม่มีสีใดรวมกันที่นั่น สีเหล่านี้รวมกันครั้งแรกที่คริสตัลสีเหลืองที่ F3, E1 และ F1 ถ้าหมุน D5 กลับเพียงบานเดียว คริสตัลสีเหลืองทั้งสามได้รับเพียงแสงสีเขียวและดับ ส่วน C6 ยังสว่าง แสงสีแดงที่หักไปทางซ้ายแยกที่กระจกกึ่งสะท้อนใน C5 แล้วหยุดที่แหล่งกำเนิดแสงใน A5 หรือขึ้นไปตามคอลัมน์ C และออกจากกระดาน จึงไม่ถึง C6"
    ]
  },
  ru: {
    "pageTitle": "Практика смешения света: печатный лист о том, как разделить один луч между кристаллами и пустить два цвета одним путём",
    "navLabel": "Печатный лист: Практика смешения света",
    "desc": "Бесплатный печатный лист: на четырёх полях главы 4 PRISM, игры-головоломки со светом от A Driven, красный, зелёный и синий лучи нужно разделить и свести, чтобы зажечь жёлтые, пурпурные и голубые кристаллы вместе с одноцветными. Подходит для чёрно-белой печати, с ответами.",
    "level": "12–14 лет",
    "meta": "12–14 лет · 2 страницы A4 + 1 страница с ответами · Понадобится: карандаш",
    "intro": [
      "Следующий шаг после «Основ смешения света»: четыре поля главы 4, на каждом нужно пять или шесть поворотов. Здесь один лист A4 (две стороны) для учеников и страница с ответами для учителя. На лицевой стороне один зелёный луч должен обслужить четыре кристалла; зелёный и синий встречаются на одном полупрозрачном зеркале по пути к трём голубым кристаллам; один красный луч вместе с синим зажигает пурпурный кристалл и сам зажигает два красных; красный и зелёный пересекаются, а потом идут одним путём к трём жёлтым кристаллам. На обратной стороне: один источник, зажигающий кристаллы двух видов; кристалл, который гаснет из-за лишнего цвета; два цвета на одном пути; лучи, пересекающиеся на пустой клетке.",
      "Каждый цвет света обозначен фигурой, чтобы лист подходил для чёрно-белой печати (красный △, зелёный □, синий ○). В кристалле нарисованы фигуры всех нужных ему цветов: жёлтый – △□, пурпурный – △○, голубой – □○.",
      "Смешение света аддитивное: второй цветной луч даёт глазу больше света. Смешение красок или чернил субтрактивное: каждый цвет отфильтровывает часть света, и чем больше смешиваешь, тем меньше света остаётся. Эти поля используют только аддитивное смешение и считают красный, зелёный и синий свет просто «есть» или «нет», без сильного и слабого света. Смешение цветного света относится к разделам о свете в ФГОС (физика, 8 класс – «Световые явления»), а отражение в зеркале, на котором оно основано, – к разделам о свете в окружающем мире в начальной школе. Полупрозрачное зеркало – тема для углубления.",
      "Лицензия CC BY-NC 4.0: можно свободно печатать, копировать, распространять и адаптировать в некоммерческих целях с указанием источника (PRISM, A Driven)."
    ],
    "pdf": "Лист в PDF (2 страницы A4)",
    "answersPdf": "Ответы в PDF (1 страница A4)",
    "print": "Распечатать эту страницу",
    "answersLink": "Ответы и пояснения →",
    "worksheetLink": "← Назад к листу",
    "guideLink": "Подробнее о принципе каждой главы: руководство для учителя",
    "learnLink": "Объяснение понятия: смешение цветного света",
    "kicker": "Лист PRISM · Практика смешения света",
    "title": "Практика смешения света",
    "subtitle": "Один луч на несколько кристаллов, два цвета на одном пути",
    "fields": [
      "Имя",
      "Класс",
      "Дата"
    ],
    "rulesH": "Как играть",
    "rules": [
      "Цветной свет выходит из каждого источника (коробочка с маленькой стрелкой) в направлении стрелки и идёт прямо, пока ни с чем не столкнётся. Пересекающиеся лучи не влияют друг на друга. Свет останавливается на источнике или кристалле.",
      "Зеркало поворачивает свет на 90 градусов. Полупрозрачное зеркало (две линии) делает два луча того же цвета: один идёт прямо, другой поворачивает. Каждое нажатие поворачивает зеркало или полупрозрачное зеркало на 90 градусов по часовой стрелке. Источники и кристаллы не двигаются.",
      "В этой игре цвета складываются только на кристалле (красный + зелёный = жёлтый, красный + синий = пурпурный, зелёный + синий = голубой). Кристалл (шестиугольник) загорается, только если получает ровно те цвета, что нарисованы внутри; если цвета не хватает или есть лишний, он остаётся тёмным. Неиспользованный свет может уйти за пределы поля."
    ],
    "legendH": "Обозначения",
    "legend": {
      "source": "Источник света",
      "mirror": "Зеркало",
      "splitter": "Полупрозрачное зеркало",
      "crystal": "Кристалл",
      "r": "красный",
      "g": "зелёный",
      "b": "синий"
    },
    "task": "Обведите элементы, которые нужно повернуть, и карандашом проведите свет, у каждого полупрозрачного зеркала оба луча. Где два цвета идут одним путём, подпишите оба.",
    "boards": [
      {
        "name": "Один зелёный луч, четыре кристалла",
        "goal": "Зелёным (□) и красным (△) светом зажгите жёлтый кристалл (△□) в нижнем ряду и все три зелёных кристалла (□).",
        "taps": "Пять элементов, каждый по одному разу.",
        "hint": "Все три полупрозрачных зеркала стоят в ряду зелёного источника (третьем сверху). На исходном поле красный попадает в два зелёных кристалла в столбце C, поэтому оба тёмные. Красный нужен только одному кристаллу."
      },
      {
        "name": "Два цвета на одном полупрозрачном зеркале",
        "goal": "Зелёным (□) и синим (○) светом зажгите все три голубых кристалла (□○): один в столбце F и два в столбце A.",
        "taps": "Пять элементов, каждый по одному разу.",
        "hint": "На исходном поле до правого голубого кристалла доходит только зелёный, а синий из правого верхнего угла скоро уходит за пределы поля. Двум цветам не обязательно идти влево разными путями."
      },
      {
        "name": "Один красный луч, три кристалла",
        "goal": "Красным (△) и синим (○) светом зажгите пурпурный кристалл (△○) в нижнем ряду и два красных кристалла (△) слева вверху.",
        "taps": "Шесть элементов, каждый по одному разу.",
        "hint": "Синий доходит до пурпурного кристалла уже на исходном поле. Один красный луч должен заполнить все три кристалла, поэтому сначала решите, куда пойдёт каждый из двух лучей, выходящих из первого полупрозрачного зеркала на пути красного."
      },
      {
        "name": "Сначала крест, потом вместе",
        "goal": "Зелёным (□) и красным (△) светом зажгите три жёлтых кристалла (△□) справа вверху и зелёный кристалл (□) в нижнем ряду.",
        "taps": "Шесть элементов, каждый по одному разу.",
        "hint": "Зелёный кристалл горит уже на исходном поле, поэтому не пускайте в него красный. На решённом поле все три жёлтых кристалла получают свет снизу. Найдите, где красный и зелёный выходят на один путь."
      }
    ],
    "answerLine": "Повёрнутые клетки",
    "extraTag": "Углубление",
    "appNote": "Это уровни 103, 111, 117 и 125 приложения PRISM из главы 4 «Смешение».",
    "page2H": "Смешение света: ещё один шаг",
    "page2Note": "Исходное поле – ничего ещё не повёрнуто. Решённое поле – все элементы повёрнуты, как в ответе к лицевой стороне.",
    "concepts": [
      {
        "h": "Один источник, два вида кристаллов",
        "body": "Когда полупрозрачное зеркало делит цветной луч, одна ветвь может зажечь кристалл, которому нужен только этот цвет, а другая встретиться со светом другого источника на кристалле смешанного цвета. Один и тот же красный в одном месте работает сам, а в другом становится парой для синего.",
        "q": "На решённом поле 3 красный делится на два луча в полупрозрачном зеркале D3. Через какие элементы проходит каждый луч и до каких кристаллов доходит?",
        "q2": "На решённом поле 3, если вернуть в исходную форму только зеркало в E5, какой кристалл погаснет и какой цвет на нём останется?",
        "lines": 6
      },
      {
        "h": "Лишний цвет",
        "body": "Получить свои цвета недостаточно: кристалл загорается, только если получает ровно эти цвета. Красный, попавший на зелёный кристалл, даёт жёлтый, а не зелёный; зелёный на пурпурном кристалле тоже гасит его. Важно не только, куда свет должен попасть, но и куда не должен.",
        "q": "На исходном поле 1 какой цвет доходит до зелёных кристаллов в C1 и C2? От какого источника и через какие элементы?",
        "q2": "На решённом поле 1, если вернуть в исходную форму только зеркало в D5, какие цвета получат кристаллы в C1, C2, F3 и E6 и какие из них загорятся?",
        "lines": 6
      },
      {
        "h": "Два цвета на одном пути",
        "body": "Когда два цвета приходят на одно полупрозрачное зеркало с разных сторон, прямой луч одного цвета и повёрнутый луч другого могут выйти в одну сторону. Дальше на игровом поле они идут рядом, и кристалл в конце пути получает или теряет оба цвета сразу.",
        "q": "На решённом поле 2 с какой стороны приходят зелёный и синий к полупрозрачному зеркалу в E4? Какие цвета выходят из E4 вправо (к F4) и вниз (к E5)?",
        "q2": "На решённом поле 2, если вернуть в исходную форму только полупрозрачное зеркало в E5, что будет с каждым из трёх кристаллов? Чем это отличается от возврата только зеркала в F3?",
        "lines": 6
      },
      {
        "h": "Пересекающиеся лучи проходят насквозь",
        "extra": true,
        "body": "Два луча, пересекающиеся на пустой клетке, не меняют ни цвета, ни направления. Настоящие лучи тоже пересекаются, не меняясь, но белая бумага там, где красный и зелёный накладываются, выглядит жёлтой. Игра учитывает цвет только у света, дошедшего до кристалла.",
        "q": "На решённом поле 4 перечислите все лучи, проходящие через пустую клетку E5. Какого цвета каждый и куда идёт? Где эти цвета впервые складываются?",
        "q2": "На решённом поле 4, если вернуть в исходную форму только полупрозрачное зеркало в D5, что дойдёт до трёх жёлтых кристаллов и зелёного кристалла в C6? Куда пойдёт красный, повернувший влево?",
        "lines": 6
      }
    ],
    "qrH": "Попробуйте без приложения",
    "qrBody": "Наведите камеру телефона и играйте в «головоломку со светом дня» прямо в браузере. Каждый день появляются три новых поля, и в некоторых нужно смешивать цвета.",
    "qrUrl": "prism.adriven.co/daily",
    "curriculum": "Смешение цветного света относится к разделам о свете в ФГОС (физика, 8 класс – «Световые явления»), а отражение, на котором оно основано, – к разделам о свете в окружающем мире в начальной школе. Полупрозрачное зеркало – тема для углубления.",
    "license": "CC BY-NC 4.0: можно распространять и адаптировать в некоммерческих целях с указанием источника (PRISM, A Driven).",
    "copyright": "© 2026 A Driven Inc. · PRISM",
    "answersTitle": "Ответы и пояснения",
    "answersKicker": "Для учителя",
    "beamLegendH": "Свет на рисунках с ответами",
    "beamLegend": {
      "r": "красный",
      "g": "зелёный",
      "b": "синий",
      "tap": "число нажатий"
    },
    "answers": [
      {
        "taps": "Нажмите по одному разу на полупрозрачные зеркала в C3, D3 и E3 и зеркала в D5 и D6. Зеркало в D1 не трогайте.",
        "path": "Зелёный свет из A3 поворачивает вверх в полупрозрачном зеркале C3 к кристаллу C2, поворачивает вверх в полупрозрачном зеркале D3 и через зеркало D1 доходит до C1, проходит прямо через полупрозрачное зеркало E3 к F3, а там же поворачивает вниз и через E4 и E5 доходит до E6. Красный свет из F5 проходит E5 (пересекаясь с зелёным, идущим вниз), в зеркале D5 поворачивает вниз, в зеркале D6 вправо и приходит в E6 слева, где вместе с зелёным даёт жёлтый. На исходном поле красный поворачивал вверх в D5 и попадал в C1 и C2."
      },
      {
        "taps": "Нажмите по одному разу на зеркало в F3, полупрозрачное зеркало в E4, зеркало в A5 и полупрозрачные зеркала в C5 и E5. Зеркала в C4, D4 и E3 не трогайте.",
        "path": "Зелёный свет из D6, повёрнутый в D4, входит в полупрозрачное зеркало E4 слева; синий из F1, повёрнутый в F3 и E3, входит сверху. Оба цвета вместе выходят из E4 к F4 и вместе идут вниз к полупрозрачному зеркалу E5, где прямые лучи уходят за пределы поля. Лучи, повернувшие влево, проходят D5 и делятся в C5: к A6 (через зеркало A5) и к A4 (через зеркало C4). Все три получают зелёный и синий: голубой."
      },
      {
        "taps": "Нажмите по одному разу на полупрозрачное зеркало в B2, зеркало в B3, полупрозрачное зеркало в D3, зеркала в D5 и E5 и полупрозрачное зеркало в E6. Нетронутых элементов нет.",
        "path": "Синий свет из A6 уже на исходном поле приходит в пурпурный кристалл C6 слева. Красный из D1 делится в полупрозрачном зеркале D3. Прямой луч в зеркале D5 поворачивает вправо, в зеркале E5 вниз; в полупрозрачном зеркале E6 его повёрнутый луч проходит D6 и приходит в C6 справа, давая пурпурный (прямой луч уходит за пределы поля). Луч, повернувший влево в D3, проходит C3, в зеркале B3 поворачивает вверх и делится в полупрозрачном зеркале B2, доходя до красных кристаллов B1 и A2."
      },
      {
        "taps": "Нажмите по одному разу на полупрозрачное зеркало в E2, зеркала в D4 и E4, полупрозрачные зеркала в F4 и D5 и зеркало в F5. Полупрозрачное зеркало в C5 и зеркало в F2 не трогайте.",
        "path": "Зелёный свет из A5 поворачивает вниз в полупрозрачном зеркале C5 к зелёному кристаллу C6; его прямой луч проходит D5 и E5 и в зеркале F5 поворачивает вверх. Красный из E6 проходит E5, в E4 поворачивает влево, в D4 вниз; в D5 его луч, повернувший вправо, проходит E5 и тоже поворачивает вверх в F5. Лучи, идущие вниз из D5, уходят за пределы поля. От F5 оба цвета делятся в F4: прямо к F3 и влево к E4, вверх к полупрозрачному зеркалу E2, затем прямо к E1 и вправо к зеркалу F2, которое поворачивает свет вверх к F1. Все три жёлтые."
      }
    ],
    "conceptAnswersH": "Ответы к обратной стороне",
    "conceptAnswers": [
      "1. Прямой луч через зеркала D5 и E5 и полупрозрачное зеркало E6 приходит в пурпурный кристалл C6 справа. Повёрнутый луч через зеркало B3 и полупрозрачное зеркало B2 доходит до красных кристаллов B1 и A2. Если вернуть только E5, красный поворачивает вверх в E5 и уходит за пределы поля, поэтому в C6 остаётся только синий и кристалл гаснет; A2 и B1 продолжают гореть.",
      "2. Только красный, поэтому оба тёмные. Красный из F5 поворачивает вверх в зеркале D5 и делится в полупрозрачном зеркале D3: прямой луч через зеркало D1 идёт к C1, а повёрнутый поворачивает вверх в полупрозрачном зеркале C3 к C2. Если вернуть только D5, C1 и F3 получают зелёный и красный, то есть жёлтый, и гаснут; C2 (только зелёный) и E6 (зелёный и красный) продолжают гореть.",
      "3. Зелёный слева, синий сверху. И свет, выходящий вправо, и свет, выходящий вниз, несёт зелёный и синий. Если вернуть только E5, оба цвета поворачивают вправо в E5 и уходят за пределы поля: A4 и A6 ничего не получают и гаснут, а F4 продолжает гореть. Если вернуть только F3, синий уходит за пределы поля в F3, и все три кристалла получают только зелёный и гаснут.",
      "4. Три: красный, идущий вверх (из E6), и зелёный и красный, идущие вправо (оба из D5). В игре в E5 ничего не складывается, там нет кристалла; цвета впервые складываются на жёлтых кристаллах F3, E1 и F1. Если вернуть только D5, три жёлтых кристалла получают только зелёный и гаснут, а C6 продолжает гореть. Красный, повернувший влево, делится в полупрозрачном зеркале C5 и либо останавливается на источнике A5, либо уходит вверх по столбцу C за пределы поля, поэтому до C6 не доходит."
    ]
  },
};

export default {
  slug: 'light-mixing-practice',
  /** 마지막으로 고친 날. sitemap lastmod와 JSON-LD dateModified. 문구·판을 고치면 같이 고친다. */
  updated: '2026-12-10',
  boards: BOARDS,
  /** 기호 설명 아이콘을 잘라 올 판 칸: [판 번호, 열, 행]. 여기 적은 것만 기호 설명에 나온다. */
  legendCells: {
    source: [103, 'A', 3],
    mirror: [103, 'D', 1],
    splitter: [103, 'C', 3],
    crystal: [103, 'C', 1],
  },
  /** 이 학습지에 나오는 빛의 색(기호 설명과 정답 그림 설명에 이것만 보인다). */
  colors: ['r', 'g', 'b'],
  /** 이어지는 개념 페이지(`/learn/<slug>/`). */
  learn: 'light-mixing',
  text: TEXT,
};
