/**
 * 기술 글 한 편.
 *
 * 왜 랜딩 페이지가 아니라 별도 글인가: 답변 엔진이 인용하는 것은 제품 소개가
 * 아니라 **설명**이다. 그리고 긱뉴스·Hacker News·개발자 커뮤니티는 앱 링크를
 * 싫어하고 글을 좋아한다. 거기에 올릴 물건이 여기 있어야 한다
 * (`prism/docs/MARKETING-ROADMAP.md` 2단계).
 *
 * 처음에는 한국어와 영어만 썼다. 랜딩 페이지는 앱이 지원하는 네 언어를 따라가지만,
 * 이 글의 독자는 개발자 커뮤니티고 그 커뮤니티는 두 언어에 있다고 봤다.
 * 2026-12-03: 사용자 요청으로 일본어·중국어(간체)를 더했다. 독자는 일본 Qiita·Zenn,
 * 중국 개발자 커뮤니티를 생각했다. ko와 같은 절·문단·표·코드를 하나씩 대응시켰고,
 * 코드는 그대로 두고 주석만 그 언어로 옮겼다. 숫자(240판, 300판, 20만, 백만 회, 표)는
 * 원문과 같다. 챕터 이름은 `articles/optics.mjs` ja·zh-Hans 표를 따랐다. 내용 사실이
 * 바뀌지 않았으므로 UPDATED는 그대로 둔다.
 *
 * 본문에 적힌 사실은 전부 코드에서 확인한 것이다. 근거 파일을 각 절에 적어뒀다.
 * 숫자가 바뀌면 `prism` 저장소의 `tools/level-stats.ts`를 다시 돌려 고친다.
 * 2026-12-03: 스페인어·프랑스어를 더했다(요청에 따라). 한국어판 구조를 따랐고, 챕터 이름은 게임 화면의 영어 이름(Reflect 등)에 뜻을 괄호로 붙였다. 그림은 없다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. es·fr처럼 챕터 이름은 영어 이름에 뜻을 괄호로 붙였고, 「Perfect」도 영어 그대로 두었다. 소수점은 세 언어 모두 쉼표(2,6), 20만은 200.000으로 적었다.
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 챕터 이름은 영어 이름에 뜻을 괄호로 붙였고 「Perfect」는 영어 그대로, 소수점 쉼표(2,6)·200.000. 따옴표 vi·tr “ ” it« ». 코드 블록 주석도 번역했다.
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 챕터 이름은 영어 이름에 뜻을 괄호로 붙였고 「Perfect」는 영어 그대로. 소수점은 zh-Hant·th 마침표(2.6), ru 쉼표(2,6)·200 000(NBSP). 코드 블록 주석도 번역했다.
 */

/** 글이 사는 경로. 언어별 규칙은 랜딩 페이지와 같다(한국어는 루트). */
const SLUG = 'proven-unique';

/** 최초 게시일. JSON-LD의 `datePublished`가 이 값을 쓴다. */
const DATE = '2026-09-22';

/**
 * 마지막으로 내용을 고친 날. JSON-LD의 `dateModified`가 이 값을 쓴다.
 *
 * 1.5에서 판이 300개가 됐다. 본문은 처음 240판을 만든 기록이라 숫자를 고치지
 * 않고, 맨 앞 `update`에 지금 수를 적는다. 고치면 쓴 날의 사실과 어긋난다.
 */
const UPDATED = '2026-11-12';

/** 이 글을 쓴 근거가 되는 소스. 내용을 고칠 때 같이 열어볼 파일들이다. */
const SOURCES = [
  'prism/tools/generate-levels.ts',
  'prism/src/engine/solver.ts',
  'prism/tests/levels.test.ts',
];

const TEXT = {
  ko: {
    title: '퍼즐 판을 손으로 만들지 않았습니다',
    desc: 'PRISM의 레벨은 정답에서 거꾸로 생성됩니다. 판마다 정답이 정확히 하나뿐임을 전수 탐색으로 증명한 뒤에만 출하하고, 표시되는 최소 탭 수도 너비 우선 탐색으로 구한 실제 최솟값입니다.',
    lead: '퍼즐 게임을 만들 때 가장 비싼 일은 판을 짜는 게 아니라 <strong>그 판이 정말 풀리는지 확인하는 일</strong>입니다. 240판이면 사람이 할 수 있는 규모가 아닙니다. 그래서 순서를 뒤집었습니다.',
    dateLabel: '2026년 9월 22일',
    update: '덧붙임(2026년 11월 12일): 1.5에서 일곱 번째 챕터 「편광」 60판이 더해져 지금은 300판입니다. 새 판도 같은 생성기와 같은 검사를 거쳤습니다. 아래는 처음 240판을 만들 때의 기록입니다.',
    body: [
      ['h2', '문제: 손으로 만들면 검증할 수 없다'],
      [
        'p',
        'PRISM의 규칙은 하나입니다. 조각을 탭하면 90도 돌고, 빛이 그 즉시 새 길을 찾습니다. 모든 결정에 정확히 요구된 색을 동시에 비추면 그 판이 풀립니다.',
      ],
      [
        'p',
        '규칙이 단순하다고 판을 짜기 쉬운 건 아닙니다. 조각을 늘어놓고 "이게 풀리긴 하나"를 사람이 확인하려면 결국 직접 풀어봐야 하고, 못 풀었을 때 그게 <em>어려운 판</em>인지 <em>불가능한 판</em>인지 구별할 방법이 없습니다. 240판을 그렇게 만들 수는 없습니다.',
      ],

      ['h2', '뒤집기: 정답에서 출발한다'],
      [
        'p',
        '회전 퍼즐 생성기의 표준 접근을 썼습니다. 판을 만들고 정답을 찾는 대신, <strong>정답을 먼저 만들고 흐트러뜨립니다.</strong>',
      ],
      [
        'ol',
        [
          '광원과 조각을 배치하고 빛을 흘려봅니다.',
          '빛이 <strong>실제로 도달한 자리</strong>에 그 색의 결정을 놓습니다. 이 순간 정답 상태가 구성적으로 완성됩니다.',
          '목표 탭 수만큼 거꾸로 회전시켜 흐트러뜨립니다.',
        ],
      ],
      [
        'p',
        '이렇게 하면 <strong>풀 수 없는 레벨이 존재할 수 없습니다.</strong> 정답에서 출발했기 때문입니다. 흐트러뜨린 회전을 되돌리는 것이 곧 정답입니다.',
      ],

      ['h2', '"풀린다"로는 부족합니다'],
      [
        'p',
        '여기서 멈추면 나쁜 퍼즐이 잔뜩 나옵니다. 풀리기는 하는데 <strong>정답이 여러 개</strong>인 판이 섞이기 때문입니다. 정답이 둘이면 논리로 좁혀지지 않고, 아무렇게나 돌리다 맞는 일이 생깁니다.',
      ],
      [
        'p',
        '그래서 후보마다 전수 조사를 합니다. 회전 가능한 조각들의 <strong>모든 조합</strong>을 만들어 보고, 클리어 상태가 몇 개인지 셉니다. 정확히 1이 아니면 그 후보는 버립니다.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // 조각별 회전 상태 수를 곱한다
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // state를 각 조각의 회전값으로 풀어 넣고
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        '상태 공간이 20만을 넘으면 세는 것을 포기하고, <strong>그 후보도 버립니다.</strong> "아마 유일할 것"으로 통과시키지 않습니다. 증명하지 못한 판은 출하하지 않습니다.',
      ],
      [
        'p',
        '이 검사에는 예상하지 못한 부수 효과가 하나 있었습니다. <strong>놀고 있는 조각이 자동으로 걸러집니다.</strong> 빛이 닿지 않는 조각은 어떻게 돌려도 결과가 같습니다. 그러면 클리어 상태가 그 조각의 회전 수만큼 배로 잡히고, 해가 2개 이상이 되어 탈락합니다. 화면에 있는 모든 회전 조각은 반드시 쓰입니다.',
      ],

      ['h2', '최소 탭 수는 추정이 아닙니다'],
      [
        'p',
        '각 레벨에는 최소 탭 수가 표시됩니다. 그 수 안에 풀면 「완벽」입니다. 이 값은 대략 잡은 목표치가 아니라 <strong>실제 최솟값</strong>입니다.',
      ],
      [
        'p',
        '정답이 유일하다는 것이 여기서 다시 일합니다. 정답이 하나뿐이면 "각 조각을 정답까지 몇 번 더 돌려야 하는가"의 합이 곧 최소 탭 수입니다. 그래서 생성기는 최소 탭 수를 <em>추정</em>하지 않고 <strong>지정</strong>할 수 있습니다. 목표치를 정하고 그만큼만 거꾸로 돌리면 됩니다.',
      ],
      [
        'p',
        '그리고 그 지정이 맞았는지를 <strong>독립적으로 다시 확인합니다.</strong> 흐트러진 판을 너비 우선 탐색으로 처음부터 풀어보고, 나온 최단 길이가 지정한 값과 다르면 그 후보를 버립니다. 생성기에 버그가 있으면 여기서 잡힙니다.',
      ],

      ['h2', '대부분은 버려집니다'],
      [
        'p',
        '증명을 통과해도 재미없으면 소용이 없습니다. 그래서 품질 게이트가 더 붙습니다. 너무 쉬운 판, 이미 풀려 있는 판, 결정이 모자란 판, 빛이 한 번도 꺾이지 않는 판, 그 챕터가 가르치려는 현상(분산, 혼합색)이 실제로 안 일어나는 판을 전부 떨어뜨립니다.',
      ],
      [
        'p',
        '통과율은 낮습니다. 조각이 많아지는 후반 챕터에서는 빛이 지나갈 빈 칸이 귀해지고 결정 배치가 시도 대부분을 잡아먹습니다. <strong>6챕터 45판을 채우는 데 백만 회 규모의 시도가 듭니다.</strong> 릴리스 준비 때 한 번 돌리는 스크립트라 시간보다 결과가 중요합니다.',
      ],
      [
        'p',
        '어느 게이트가 후보를 얼마나 떨어뜨렸는지는 집계해서 출력합니다. 챕터 설정을 조율할 근거가 그것밖에 없기 때문입니다.',
      ],

      ['h2', '출하물에서 다시 증명합니다'],
      [
        'p',
        '생성기가 옳게 돌았다는 것과 <strong>실제로 나간 파일이 옳다는 것</strong>은 다른 사실입니다. 그래서 같은 검사를 최종 레벨 데이터에 대고 다시 합니다. 매 커밋마다 240판 전부에 대해 세 가지를 확인합니다. 풀리는가, 솔버가 낸 경로대로 탭하면 진짜로 클리어되는가, 그리고 해가 정확히 하나인가.',
      ],
      [
        'p',
        '이 테스트가 없어서 한 번 사고가 났습니다. 빛줄기를 흡수 조각 앞에서 조금 일찍 끊는 <em>렌더링</em> 개선이 빛 세그먼트의 끝점을 정수가 아닌 값으로 만들었는데, 생성기의 게이트가 끝점의 정수 여부로 "빛이 여기 닿았는가"를 판정하고 있었습니다. 그 순간부터 벽이 있는 레벨은 전부 탈락하게 됐습니다. 그런데도 테스트는 전부 초록이었습니다. <strong>이미 커밋된 결과물만 검증하고 생성 규칙은 검증하지 않았기 때문입니다.</strong>',
      ],
      [
        'p',
        '지금은 도달 판정을 끝점 좌표가 아니라 <strong>위치와 진행 방향</strong>으로 합니다. 렌더링이 빛줄기를 얼마나 짧게 끊든 결과가 달라지지 않습니다.',
      ],

      ['h2', '결과'],
      [
        'p',
        '6개 챕터에 240판입니다. 평균 최소 탭 수가 챕터마다 단조 증가합니다.',
      ],
      [
        'table',
        [
          ['챕터', '판 수', '최소 탭 수', '평균'],
          ['I 반사', '14', '1–4', '2.6'],
          ['II 분열', '32', '1–6', '3.7'],
          ['III 분산', '44', '1–8', '5.1'],
          ['IV 혼합', '52', '1–8', '5.7'],
          ['V 정제', '53', '1–11', '7.2'],
          ['VI 수렴', '45', '2–11', '8.3'],
        ],
      ],
      [
        'p',
        '플레이어에게 이 이야기가 의미하는 것은 하나입니다. <strong>막히면 반드시 이유가 있습니다.</strong> 운으로 풀리는 판이 없고, 표시된 탭 수는 실제로 도달 가능한 값입니다. 못 푸는 판이 있다면 그건 버그가 아니라 아직 안 보인 논리입니다.',
      ],
    ],
  },

  en: {
    title: 'I did not hand-build the puzzle levels',
    desc: "PRISM's levels are generated backwards from the solved state. A board ships only after brute force proves it has exactly one solution.",
    lead: 'The expensive part of making a puzzle game is not laying out the board. It is <strong>proving the board can be solved at all</strong>. At 240 levels that is not something a person can do. So I reversed the order.',
    dateLabel: '22 September 2026',
    update: 'Update (12 November 2026): version 1.5 added a seventh chapter, Polarization, with 60 more levels, so there are now 300. They went through the same generator and the same checks. What follows is the record of building the first 240.',
    body: [
      ['h2', 'The problem: a hand-built board cannot be checked'],
      [
        'p',
        'PRISM has one rule. Tap a piece and it rotates 90°, and the light instantly finds a new path. Light every crystal with exactly the color it asks for, all at once, and the board is solved.',
      ],
      [
        'p',
        'A simple rule does not make boards easy to author. To check a hand-placed board you have to solve it yourself, and when you fail there is no way to tell a <em>hard</em> board from an <em>impossible</em> one. You cannot build 240 levels that way.',
      ],

      ['h2', 'Reversing it: start from the answer'],
      [
        'p',
        'This is the standard approach for rotation puzzle generators. Instead of building a board and searching for its solution, <strong>build the solution and then break it.</strong>',
      ],
      [
        'ol',
        [
          'Place emitters and pieces, then trace the light.',
          'Put a crystal of the matching color <strong>wherever the light actually lands</strong>. The solved state is now complete by construction.',
          'Rotate pieces backwards by the target number of taps to scramble it.',
        ],
      ],
      [
        'p',
        'With this order an <strong>unsolvable level cannot exist</strong>, because the board started from a solution. Undoing the scramble is the solution.',
      ],

      ['h2', '"Solvable" is not good enough'],
      [
        'p',
        'Stopping there produces a lot of bad puzzles, because some boards have <strong>more than one</strong> solution. When two arrangements both work, the board cannot be narrowed down by logic and players stumble into the answer by spinning pieces.',
      ],
      [
        'p',
        'So every candidate is brute-forced. The generator enumerates <strong>every combination</strong> of the rotatable pieces and counts how many of them are solved states. Anything other than exactly one is thrown away.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // multiply each piece's rotation count
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // unpack state into per-piece rotations, then
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'If the state space exceeds 200,000 the count is abandoned and <strong>the candidate is discarded too</strong>. Nothing ships on "it is probably unique". A board that could not be proven does not go in.',
      ],
      [
        'p',
        'The check turned out to have a second effect I did not plan for. It <strong>eliminates dead pieces automatically.</strong> A piece the light never reaches gives the same result at every rotation, which multiplies the number of solved states by that piece\'s rotation count, pushes the total above one, and fails the board. Every rotatable piece on screen is load-bearing.',
      ],

      ['h2', 'Par is not an estimate'],
      [
        'p',
        'Each level displays a minimum tap count. Solve within it and you earn Perfect. That number is not a designer\'s guess, it is the <strong>true minimum</strong>.',
      ],
      [
        'p',
        'Uniqueness does the work again here. When exactly one solution exists, the minimum tap count is simply the sum of how many more turns each piece needs to reach it. That means the generator does not have to <em>estimate</em> par, it can <strong>choose</strong> it: pick a target and rotate backwards by exactly that much.',
      ],
      [
        'p',
        'Then it <strong>verifies the choice independently.</strong> The scrambled board is solved from scratch with breadth-first search, and if the shortest path found does not match the intended par, the candidate is dropped. Generator bugs surface right here.',
      ],

      ['h2', 'Most candidates are thrown away'],
      [
        'p',
        'Passing the proof is not enough to be worth playing, so more gates follow. Boards that are too easy, boards that arrive already solved, boards with too few crystals, boards where the light never bends, and boards where the phenomenon the chapter is meant to teach (dispersion, color mixing) never actually happens are all rejected.',
      ],
      [
        'p',
        'The pass rate is low. In later chapters there are more pieces, empty cells for the light to travel through get scarce, and crystal placement eats most attempts. <strong>Filling the 45 levels of chapter VI takes on the order of a million tries.</strong> This script runs once while preparing a release, so the result matters more than the runtime.',
      ],
      [
        'p',
        'The generator tallies which gate rejected how many candidates and prints it, because that tally is the only evidence available for tuning a chapter\'s settings.',
      ],

      ['h2', 'Proving it again on the shipped data'],
      [
        'p',
        '"The generator ran correctly" and <strong>"the file that shipped is correct"</strong> are two different facts. So the same checks run against the final level data on every commit, across all 240 levels: is it solvable, does tapping the solver\'s path actually clear the board, and is there exactly one solution.',
      ],
      [
        'p',
        'Not having that test cost me once. A <em>rendering</em> change that stops beams slightly short of absorbing pieces made beam segment endpoints non-integral, and the generator gate was deciding "did the light reach here" by testing whether the endpoint was an integer. From that moment every level containing a wall was rejected. The tests stayed green the whole time, <strong>because they validated the committed output and never the generation rules.</strong>',
      ],
      [
        'p',
        'Reachability is now decided by <strong>position and travel direction</strong> instead of endpoint coordinates, so it no longer matters how short the renderer draws a beam.',
      ],

      ['h2', 'The result'],
      ['p', '240 levels across six chapters, with average par rising monotonically.'],
      [
        'table',
        [
          ['Chapter', 'Levels', 'Par', 'Average'],
          ['I Reflection', '14', '1–4', '2.6'],
          ['II Splitting', '32', '1–6', '3.7'],
          ['III Dispersion', '44', '1–8', '5.1'],
          ['IV Mixing', '52', '1–8', '5.7'],
          ['V Filtering', '53', '1–11', '7.2'],
          ['VI Convergence', '45', '2–11', '8.3'],
        ],
      ],
      [
        'p',
        'For a player all of this reduces to one promise. <strong>If you are stuck, there is a reason.</strong> No board yields to luck, and the tap count on screen is genuinely reachable. A level you cannot solve is not a bug, it is logic you have not seen yet.',
      ],
    ],
  },

  ja: {
    title: 'パズルの盤面を手で作りませんでした',
    desc: 'PRISMのレベルは、正解の状態から逆向きに生成しています。どの盤面も答えがちょうどひとつであることを全探索で証明してから出荷し、表示する最少タップ数も幅優先探索で求めた本当の最小値です。',
    lead: 'パズルゲーム作りでいちばん高くつくのは、盤面を組むことではなく<strong>その盤面が本当に解けるかを確かめること</strong>です。240面となると、人の手で確かめられる量ではありません。そこで順番を逆にしました。',
    dateLabel: '2026年9月22日',
    update: '追記（2026年11月12日）：1.5で7つ目の章「偏光」の60面が加わり、いまは300面です。新しい面も同じ生成器、同じ検査を通っています。以下は最初の240面を作ったときの記録です。',
    body: [
      ['h2', '問題：手で作ると検証できない'],
      [
        'p',
        'PRISMのルールはひとつです。ピースをタップすると90度回り、光がすぐに新しい道を探します。すべての結晶に求められた色をぴったり同時に当てれば、その盤面はクリアです。',
      ],
      [
        'p',
        'ルールが単純でも、盤面を作るのが簡単になるわけではありません。ピースを並べて「これは解けるのか」を人が確かめるには、結局自分で解いてみるしかなく、解けなかったときにそれが<em>難しい盤面</em>なのか<em>解けない盤面</em>なのかを見分ける方法がありません。240面をそのやり方で作ることはできません。',
      ],

      ['h2', '逆転：正解から出発する'],
      [
        'p',
        '回転パズル生成器の定番の方法を使いました。盤面を作ってから正解を探すのではなく、<strong>先に正解を作り、それを崩します。</strong>',
      ],
      [
        'ol',
        [
          '光源とピースを配置し、光を流してみます。',
          '光が<strong>実際に届いた場所</strong>に、その色の結晶を置きます。この時点で、正解の状態が構成的に完成します。',
          '目標のタップ数だけ逆向きに回転させて崩します。',
        ],
      ],
      [
        'p',
        'こうすると<strong>解けないレベルは存在しえません。</strong>正解から出発しているからです。崩した回転を元に戻すことが、そのまま正解です。',
      ],

      ['h2', '「解ける」だけでは足りない'],
      [
        'p',
        'ここで止めると、出来の悪いパズルがたくさん出てきます。解けはするものの<strong>正解が複数ある</strong>盤面が混ざるからです。正解が2つあると論理で絞り込めず、適当に回していたら当たった、ということが起きます。',
      ],
      [
        'p',
        'そこで候補ごとに全数調査をします。回転できるピースの<strong>すべての組み合わせ</strong>を作り、クリア状態がいくつあるかを数えます。ちょうど1でなければ、その候補は捨てます。',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // ピースごとの回転状態数を掛ける
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // state を各ピースの回転値に展開して入れ
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        '状態空間が20万を超えたら数えるのをあきらめ、<strong>その候補も捨てます。</strong>「たぶん一意だろう」で通すことはしません。証明できなかった盤面は出荷しません。',
      ],
      [
        'p',
        'この検査には、思ってもみなかった副作用がひとつありました。<strong>遊んでいるピースが自動的にふるい落とされる</strong>のです。光が届かないピースは、どう回しても結果が変わりません。するとクリア状態がそのピースの回転数の倍だけ数えられ、解が2つ以上になって落ちます。画面にある回転ピースは、どれも必ず使われます。',
      ],

      ['h2', '最少タップ数は推定ではない'],
      [
        'p',
        '各レベルには最少タップ数が表示されます。その数以内で解けば「パーフェクト」です。この値はおおよその目標値ではなく、<strong>本当の最小値</strong>です。',
      ],
      [
        'p',
        'ここでも正解がひとつだけであることが効いてきます。正解がひとつなら、「各ピースを正解まであと何回回せばよいか」の合計がそのまま最少タップ数です。だから生成器は最少タップ数を<em>推定</em>するのではなく、<strong>指定</strong>できます。目標値を決めて、その分だけ逆向きに回せばよいのです。',
      ],
      [
        'p',
        'そして、その指定が正しかったかを<strong>独立にもう一度確かめます。</strong>崩した盤面を幅優先探索で最初から解き直し、得られた最短の長さが指定した値と違えば、その候補を捨てます。生成器にバグがあれば、ここで捕まります。',
      ],

      ['h2', 'ほとんどは捨てられる'],
      [
        'p',
        '証明を通っても、面白くなければ意味がありません。そこで品質のゲートをさらに重ねます。簡単すぎる盤面、最初から解けている盤面、結晶が足りない盤面、光が一度も曲がらない盤面、その章で教えたい現象（分散、混色）が実際には起きない盤面を、すべて落とします。',
      ],
      [
        'p',
        '通過率は低いです。ピースが増える後半の章では、光が通る空きマスが貴重になり、結晶の配置が試行のほとんどを食いつぶします。<strong>第6章の45面を埋めるのに、百万回規模の試行がかかります。</strong>リリース準備のときに一度だけ回すスクリプトなので、時間より結果が大事です。',
      ],
      [
        'p',
        'どのゲートが候補をどれだけ落としたかは集計して出力します。章の設定を調整する根拠が、それしかないからです。',
      ],

      ['h2', '出荷物でもう一度証明する'],
      [
        'p',
        '生成器が正しく動いたことと、<strong>実際に出ていったファイルが正しいこと</strong>は別の事実です。そこで同じ検査を最終的なレベルデータに対してもう一度行います。コミットのたびに、240面すべてについて3つを確かめます。解けるか、ソルバーが出した手順どおりにタップすると本当にクリアになるか、そして解がちょうどひとつか。',
      ],
      [
        'p',
        'このテストがなかったせいで、一度事故が起きました。光線を吸収ピースの手前で少し早めに切る<em>描画</em>の改善が、光のセグメントの端点を整数でない値にしたのですが、生成器のゲートは端点が整数かどうかで「光がここに届いたか」を判定していました。その瞬間から、壁のあるレベルはすべて落とされるようになりました。それでもテストは全部グリーンでした。<strong>コミット済みの成果物だけを検証し、生成ルールは検証していなかったからです。</strong>',
      ],
      [
        'p',
        'いまは到達の判定を端点の座標ではなく<strong>位置と進行方向</strong>で行っています。描画が光線をどれだけ短く切っても、結果は変わりません。',
      ],

      ['h2', '結果'],
      [
        'p',
        '6つの章で240面です。平均の最少タップ数は、章ごとに単調に増えています。',
      ],
      [
        'table',
        [
          ['章', '面数', '最少タップ数', '平均'],
          ['I 反射', '14', '1–4', '2.6'],
          ['II 分割', '32', '1–6', '3.7'],
          ['III 分散', '44', '1–8', '5.1'],
          ['IV 混色', '52', '1–8', '5.7'],
          ['V フィルター', '53', '1–11', '7.2'],
          ['VI 収束', '45', '2–11', '8.3'],
        ],
      ],
      [
        'p',
        'プレイヤーにとって、この話が意味することはひとつです。<strong>つまずいたら、必ず理由があります。</strong>運で解ける盤面はなく、表示されたタップ数は実際に到達できる値です。解けない盤面があるなら、それはバグではなく、まだ見えていない論理です。',
      ],
    ],
  },

  'zh-Hans': {
    title: '我没有手工设计谜题关卡',
    desc: 'PRISM 的关卡是从正确答案倒推生成的。每一关都先用穷举搜索证明答案恰好只有一个才会发布，显示的最少点击数也是用广度优先搜索求出的真实最小值。',
    lead: '做解谜游戏，最费功夫的不是摆关卡，而是<strong>确认这一关真的能解</strong>。240 关，已经不是靠人工能核对的规模。所以我把顺序倒了过来。',
    dateLabel: '2026年9月22日',
    update: '补记（2026年11月12日）：1.5 版新增第七章“偏振”60 关，现在共有 300 关。新关卡也经过同一个生成器和同样的检查。下文是最初制作 240 关时的记录。',
    body: [
      ['h2', '问题：手工设计的关卡无法验证'],
      [
        'p',
        'PRISM 只有一条规则。点击零件，它旋转 90 度，光线立即寻找新的路径。让所有结晶同时照到恰好要求的颜色，这一关就过了。',
      ],
      [
        'p',
        '规则简单，并不代表关卡好设计。把零件摆好后，要人工确认“这关到底能不能解”，最终只能自己去解；解不出来时，也没办法分辨它是<em>很难的关卡</em>还是<em>根本无解的关卡</em>。240 关不可能这样做出来。',
      ],

      ['h2', '倒过来：从答案出发'],
      [
        'p',
        '我用的是旋转类谜题生成器的标准做法。不是先摆关卡再找答案，而是<strong>先造出答案，再把它打乱。</strong>',
      ],
      [
        'ol',
        [
          '放置光源和零件，让光跑一遍。',
          '在光<strong>实际到达的位置</strong>放上同色的结晶。此刻，正确状态在构造上就已经成立。',
          '按目标点击数反向旋转，把它打乱。',
        ],
      ],
      [
        'p',
        '这样一来，<strong>不可能存在无解的关卡</strong>，因为它是从答案出发的。把打乱的旋转还原回去，就是答案。',
      ],

      ['h2', '“能解”还不够'],
      [
        'p',
        '到这里就停手，会产出一大堆糟糕的谜题。因为其中会混进能解、但<strong>答案不止一个</strong>的关卡。有两个答案时，就无法靠逻辑排除，随手乱转也可能碰巧解开。',
      ],
      [
        'p',
        '所以对每个候选都做穷举。把可旋转零件的<strong>所有组合</strong>都生成出来，数一数其中有几个是过关状态。不是恰好 1 个，就丢掉这个候选。',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // 乘上每个零件的旋转状态数
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // 把 state 展开成各零件的旋转值并填入
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        '状态空间超过 20 万就放弃计数，<strong>这个候选也丢掉。</strong>不会以“大概是唯一的”为理由放行。没能证明的关卡不发布。',
      ],
      [
        'p',
        '这项检查还有一个意料之外的副作用：<strong>闲置的零件会被自动筛掉。</strong>光照不到的零件，怎么转结果都一样。于是过关状态会按这个零件的旋转数成倍计入，解的个数变成 2 个以上，关卡被淘汰。屏幕上的每个旋转零件都一定会用到。',
      ],

      ['h2', '最少点击数不是估算'],
      [
        'p',
        '每一关都会显示最少点击数，在这个次数以内解开就是“完美”。这个值不是大致定下的目标，而是<strong>真实的最小值</strong>。',
      ],
      [
        'p',
        '答案唯一这一点在这里又起了作用。答案只有一个时，“每个零件还要转几次才能到达答案”的总和就是最少点击数。所以生成器不需要<em>估算</em>最少点击数，而是可以<strong>指定</strong>它：定好目标值，反向转那么多次就行。',
      ],
      [
        'p',
        '然后<strong>再独立确认一遍</strong>这个指定是否正确。用广度优先搜索把打乱后的关卡从头解一遍，如果得到的最短长度和指定值不同，就丢掉这个候选。生成器有 bug 的话，会在这里被抓到。',
      ],

      ['h2', '大部分都被丢掉了'],
      [
        'p',
        '就算通过了证明，不好玩也没有用。所以后面还有质量关卡：太简单的、一开始就已经解开的、结晶太少的、光一次都没拐弯的、这一章想教的现象（色散、混色）实际上没有发生的，全部淘汰。',
      ],
      [
        'p',
        '通过率很低。零件变多的后几章里，供光通过的空格变得稀缺，结晶的摆放吃掉了大部分尝试。<strong>填满第六章的 45 关，需要百万次量级的尝试。</strong>这是准备发布时只跑一次的脚本，结果比耗时更重要。',
      ],
      [
        'p',
        '每道质量关卡淘汰了多少候选，都会汇总输出。因为调整章节参数的依据只有这个。',
      ],

      ['h2', '在发布物上再证明一次'],
      [
        'p',
        '生成器运行正确，和<strong>实际发出去的文件是正确的</strong>，是两回事。所以同样的检查会对最终的关卡数据再跑一遍。每次提交，都对全部 240 关确认三件事：能不能解；按求解器给出的路径点击，是否真的过关；以及解是否恰好只有一个。',
      ],
      [
        'p',
        '曾经因为没有这项测试出过一次事故。一次<em>渲染</em>上的改进让光束在吸收零件前稍早截断，结果光线段的端点变成了非整数；而生成器的质量关卡正是用端点是否为整数来判断“光有没有到达这里”。从那一刻起，所有带墙的关卡都会被淘汰。可测试依然全绿。<strong>因为测试只验证了已提交的产物，没有验证生成规则。</strong>',
      ],
      [
        'p',
        '现在判断是否到达，不再看端点坐标，而是看<strong>位置和前进方向</strong>。渲染把光束截得多短，结果都不会变。',
      ],

      ['h2', '结果'],
      [
        'p',
        '6 个章节，共 240 关。平均最少点击数逐章单调递增。',
      ],
      [
        'table',
        [
          ['章节', '关卡数', '最少点击数', '平均'],
          ['I 反射', '14', '1–4', '2.6'],
          ['II 分束', '32', '1–6', '3.7'],
          ['III 色散', '44', '1–8', '5.1'],
          ['IV 混色', '52', '1–8', '5.7'],
          ['V 滤光', '53', '1–11', '7.2'],
          ['VI 汇聚', '45', '2–11', '8.3'],
        ],
      ],
      [
        'p',
        '对玩家来说，这些归结为一句话：<strong>卡住了，就一定有原因。</strong>没有靠运气解开的关卡，显示的点击数也是真正能达到的值。如果有解不开的关卡，那不是 bug，而是还没看出来的逻辑。',
      ],
    ],
  },
  es: {
    title: 'No diseñé a mano los tableros del puzle',
    desc: 'Los niveles de PRISM se generan hacia atrás a partir de la solución. Un tablero solo se publica después de demostrar por búsqueda exhaustiva que tiene exactamente una solución, y el número mínimo de toques que se muestra es el mínimo real, calculado con búsqueda en anchura.',
    lead: 'Lo más caro de hacer un juego de puzles no es diseñar el tablero, sino <strong>comprobar que ese tablero de verdad tiene solución</strong>. Con 240 tableros, no es algo que pueda hacer una persona. Así que le di la vuelta al orden.',
    dateLabel: '22 de septiembre de 2026',
    update: 'Añadido (12 de noviembre de 2026): la versión 1.5 incorporó un séptimo capítulo, «Polarize» (polarización), con 60 tableros más, así que ahora hay 300. Los nuevos pasaron por el mismo generador y las mismas comprobaciones. Lo que sigue es el registro de cómo se hicieron los primeros 240.',
    body: [
      ['h2', 'El problema: lo que se hace a mano no se puede verificar'],
      [
        'p',
        'PRISM tiene una sola regla. Al tocar una pieza, gira 90 grados y la luz encuentra al instante un nuevo camino. Si todos los cristales reciben a la vez exactamente el color que piden, el tablero queda resuelto.',
      ],
      [
        'p',
        'Que la regla sea sencilla no significa que diseñar tableros sea fácil. Para comprobar si unas piezas colocadas a mano «tienen solución», una persona tiene que acabar resolviéndolas ella misma, y si no lo consigue, no hay forma de saber si el tablero es <em>difícil</em> o <em>imposible</em>. Así no se pueden hacer 240 tableros.',
      ],

      ['h2', 'Darle la vuelta: empezar por la solución'],
      [
        'p',
        'Usé el enfoque habitual de los generadores de puzles de rotación. En lugar de construir un tablero y buscar su solución, <strong>primero se construye la solución y luego se desordena.</strong>',
      ],
      [
        'ol',
        [
          'Se colocan las fuentes de luz y las piezas, y se deja correr la luz.',
          'Se pone un cristal de ese color <strong>allí donde la luz llega de verdad</strong>. En ese momento, el estado resuelto queda completo por construcción.',
          'Se desordena girando las piezas hacia atrás tantas veces como el número de toques objetivo.',
        ],
      ],
      [
        'p',
        'Así <strong>no puede existir un nivel sin solución</strong>, porque se partió de la solución. Deshacer los giros del desorden es, precisamente, la solución.',
      ],

      ['h2', '«Tiene solución» no basta'],
      [
        'p',
        'Si te paras ahí, salen muchos puzles malos, porque se cuelan tableros que tienen solución pero <strong>más de una</strong>. Si hay dos soluciones, la lógica no permite descartar opciones, y acabas acertando a base de girar piezas al azar.',
      ],
      [
        'p',
        'Por eso cada candidato se revisa de forma exhaustiva. Se prueban <strong>todas las combinaciones</strong> de las piezas que pueden girar y se cuenta cuántos estados resueltos hay. Si no es exactamente 1, el candidato se descarta.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // multiplica el número de giros posibles de cada pieza
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // traduce state al giro de cada pieza y
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Si el espacio de estados supera los 200.000, se deja de contar y <strong>ese candidato también se descarta.</strong> Nada pasa con un «seguramente es única». Un tablero que no se ha podido demostrar no se publica.',
      ],
      [
        'p',
        'Esta comprobación tuvo un efecto secundario que no esperaba: <strong>elimina automáticamente las piezas que no hacen nada.</strong> Una pieza a la que no llega la luz da el mismo resultado la gires como la gires. Entonces los estados resueltos se multiplican por su número de giros, hay 2 soluciones o más y el tablero queda descartado. Todas las piezas giratorias que ves en pantalla se usan sí o sí.',
      ],

      ['h2', 'El número mínimo de toques no es una estimación'],
      [
        'p',
        'Cada nivel muestra un número mínimo de toques. Si lo resuelves dentro de ese número, consigues «Perfect» (perfecto). Ese valor no es un objetivo aproximado, sino <strong>el mínimo real</strong>.',
      ],
      [
        'p',
        'Aquí vuelve a trabajar el hecho de que la solución sea única. Si solo hay una solución, la suma de «cuántos giros más necesita cada pieza para llegar a la solución» es exactamente el número mínimo de toques. Por eso el generador no tiene que <em>estimar</em> ese número: lo puede <strong>fijar</strong>. Basta con elegir un objetivo y girar hacia atrás justo esa cantidad.',
      ],
      [
        'p',
        'Y luego <strong>se comprueba de forma independiente</strong> que el valor fijado es correcto. El tablero desordenado se resuelve desde cero con búsqueda en anchura y, si la longitud más corta encontrada no coincide con el valor fijado, el candidato se descarta. Si el generador tiene un error, aquí salta.',
      ],

      ['h2', 'La mayoría se descarta'],
      [
        'p',
        'Pasar la demostración no sirve de nada si el tablero no es divertido. Por eso hay más filtros de calidad. Se descartan los tableros demasiado fáciles, los que ya empiezan resueltos, los que tienen pocos cristales, aquellos en los que la luz no cambia de dirección ni una vez y aquellos en los que no llega a ocurrir el fenómeno que quiere enseñar el capítulo (dispersión, mezcla de colores).',
      ],
      [
        'p',
        'La tasa de aprobados es baja. En los últimos capítulos hay más piezas, escasean las casillas vacías por donde puede pasar la luz y colocar los cristales se lleva la mayoría de los intentos. <strong>Completar los 45 tableros del capítulo 6 requiere del orden de un millón de intentos.</strong> Es un script que se ejecuta una vez al preparar cada versión, así que importa más el resultado que el tiempo.',
      ],
      [
        'p',
        'El generador cuenta y muestra cuántos candidatos ha descartado cada filtro, porque es la única base que hay para ajustar la configuración de cada capítulo.',
      ],

      ['h2', 'Se vuelve a demostrar sobre lo publicado'],
      [
        'p',
        'Que el generador haya funcionado bien y que <strong>el archivo que se ha publicado sea correcto</strong> son dos hechos distintos. Por eso las mismas comprobaciones se repiten sobre los datos finales de los niveles. En cada commit se verifican tres cosas en los 240 tableros: si tiene solución, si al tocar siguiendo el camino que da el solucionador se resuelve de verdad, y si la solución es exactamente una.',
      ],
      [
        'p',
        'Por no tener esta prueba, una vez hubo un accidente. Una mejora de <em>renderizado</em> que cortaba el rayo un poco antes de las piezas que absorben la luz hizo que los extremos de los segmentos de luz dejaran de ser números enteros, y el filtro del generador decidía «¿ha llegado aquí la luz?» según si el extremo era entero. Desde ese momento, todos los niveles con paredes quedaban descartados. Aun así, todas las pruebas seguían en verde, <strong>porque solo verificaban los resultados ya guardados y no las reglas de generación.</strong>',
      ],
      [
        'p',
        'Ahora la llegada de la luz no se decide por las coordenadas del extremo, sino por <strong>la posición y la dirección de avance</strong>. Ya da igual lo corto que el renderizado dibuje el rayo.',
      ],

      ['h2', 'El resultado'],
      [
        'p',
        '240 tableros en 6 capítulos. El número mínimo de toques medio crece de forma monótona de un capítulo al siguiente.',
      ],
      [
        'table',
        [
          ['Capítulo', 'Tableros', 'Mínimo de toques', 'Media'],
          ['I «Reflect» (reflexión)', '14', '1–4', '2,6'],
          ['II «Split» (división)', '32', '1–6', '3,7'],
          ['III «Disperse» (dispersión)', '44', '1–8', '5,1'],
          ['IV «Mix» (mezcla)', '52', '1–8', '5,7'],
          ['V «Refine» (filtrado)', '53', '1–11', '7,2'],
          ['VI «Converge» (convergencia)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Para quien juega, todo esto significa una sola cosa: <strong>si te atascas, siempre hay un motivo.</strong> Ningún tablero se resuelve por suerte, y el número de toques que se muestra se puede alcanzar de verdad. Si hay un tablero que no consigues resolver, no es un error del juego, sino una lógica que todavía no has visto.',
      ],
    ],
  },

  fr: {
    title: 'Je n’ai pas construit les niveaux à la main',
    desc: 'Les niveaux de PRISM sont générés à rebours à partir de la solution. Un plateau n’est publié qu’une fois prouvé, par recherche exhaustive, qu’il a exactement une solution, et le nombre minimal de touches affiché est le vrai minimum, calculé par un parcours en largeur.',
    lead: 'Le plus coûteux, quand on fait un jeu de réflexion, n’est pas de dessiner le plateau, mais de <strong>vérifier que ce plateau a vraiment une solution</strong>. Avec 240 plateaux, ce n’est pas à la portée d’une personne. Alors j’ai inversé l’ordre.',
    dateLabel: '22 septembre 2026',
    update: 'Ajout (12 novembre 2026) : la version 1.5 a ajouté un septième chapitre, « Polarize » (polarisation), avec 60 plateaux de plus ; il y en a donc 300 aujourd’hui. Les nouveaux sont passés par le même générateur et les mêmes contrôles. Ce qui suit raconte la fabrication des 240 premiers.',
    body: [
      ['h2', 'Le problème : ce qui est fait à la main ne se vérifie pas'],
      [
        'p',
        'PRISM n’a qu’une règle. Touchez une pièce : elle tourne de 90 degrés et la lumière trouve aussitôt un nouveau chemin. Quand tous les cristaux reçoivent en même temps exactement la couleur demandée, le plateau est résolu.',
      ],
      [
        'p',
        'Une règle simple ne rend pas les plateaux faciles à concevoir. Pour vérifier qu’une disposition de pièces « a une solution », il faut finir par la résoudre soi-même, et en cas d’échec, impossible de savoir si le plateau est <em>difficile</em> ou <em>impossible</em>. On ne peut pas faire 240 plateaux comme ça.',
      ],

      ['h2', 'Inverser : partir de la solution'],
      [
        'p',
        'J’ai utilisé l’approche classique des générateurs de casse-têtes à rotation. Au lieu de construire un plateau puis d’en chercher la solution, <strong>on construit d’abord la solution, puis on la mélange.</strong>',
      ],
      [
        'ol',
        [
          'On place les sources de lumière et les pièces, et on laisse la lumière se propager.',
          'On pose un cristal de cette couleur <strong>là où la lumière arrive réellement</strong>. À cet instant, l’état résolu est complet par construction.',
          'On mélange en faisant tourner les pièces à rebours autant de fois que le nombre de touches visé.',
        ],
      ],
      [
        'p',
        'De cette façon, <strong>un niveau sans solution ne peut pas exister</strong>, puisqu’on est parti de la solution. Annuler les rotations du mélange, c’est justement la solution.',
      ],

      ['h2', '« A une solution » ne suffit pas'],
      [
        'p',
        'S’arrêter là donne beaucoup de mauvais casse-têtes, car il s’y glisse des plateaux qui ont une solution, mais <strong>plusieurs</strong>. Avec deux solutions, la logique ne permet plus de trancher, et on finit par tomber sur la réponse en tournant les pièces au hasard.',
      ],
      [
        'p',
        'Chaque candidat est donc examiné de façon exhaustive. On essaie <strong>toutes les combinaisons</strong> des pièces orientables et on compte les états résolus. Si ce n’est pas exactement 1, le candidat est rejeté.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // multiplie le nombre d'orientations de chaque pièce
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // décode state en orientation de chaque pièce, puis
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Si l’espace des états dépasse 200 000, on renonce à compter et <strong>ce candidat est rejeté lui aussi.</strong> Rien ne passe avec un « elle est sans doute unique ». Un plateau qui n’a pas pu être prouvé n’est pas publié.',
      ],
      [
        'p',
        'Ce contrôle a eu un effet secondaire imprévu : <strong>il élimine automatiquement les pièces inutiles.</strong> Une pièce que la lumière n’atteint pas donne le même résultat quelle que soit son orientation. Les états résolus sont alors multipliés par son nombre d’orientations, il y a 2 solutions ou plus, et le plateau est éliminé. Toutes les pièces orientables visibles à l’écran servent forcément.',
      ],

      ['h2', 'Le nombre minimal de touches n’est pas une estimation'],
      [
        'p',
        'Chaque niveau affiche un nombre minimal de touches. Le résoudre dans cette limite donne « Perfect » (parfait). Cette valeur n’est pas un objectif approximatif, c’est <strong>le vrai minimum</strong>.',
      ],
      [
        'p',
        'L’unicité de la solution sert encore ici. S’il n’y a qu’une solution, la somme de « combien de rotations il reste à chaque pièce pour atteindre la solution » est exactement le nombre minimal de touches. Le générateur n’a donc pas à <em>estimer</em> ce nombre : il peut le <strong>fixer</strong>. Il suffit de choisir une cible et de tourner à rebours d’autant.',
      ],
      [
        'p',
        'Ensuite, <strong>on vérifie ce choix de façon indépendante.</strong> Le plateau mélangé est résolu depuis zéro par un parcours en largeur, et si la longueur la plus courte trouvée diffère de la valeur fixée, le candidat est rejeté. Si le générateur a un bogue, c’est ici qu’il apparaît.',
      ],

      ['h2', 'La plupart sont rejetés'],
      [
        'p',
        'Passer la preuve ne sert à rien si le plateau n’est pas amusant. D’autres filtres de qualité s’ajoutent donc. Sont éliminés les plateaux trop faciles, ceux qui sont déjà résolus au départ, ceux qui ont trop peu de cristaux, ceux où la lumière ne change jamais de direction et ceux où le phénomène que le chapitre veut enseigner (dispersion, mélange des couleurs) ne se produit pas réellement.',
      ],
      [
        'p',
        'Le taux de réussite est faible. Dans les derniers chapitres, il y a plus de pièces, les cases vides où la lumière peut passer se font rares et le placement des cristaux absorbe la plupart des essais. <strong>Remplir les 45 plateaux du chapitre 6 demande de l’ordre d’un million d’essais.</strong> C’est un script lancé une fois lors de la préparation d’une version : le résultat compte plus que le temps.',
      ],
      [
        'p',
        'Le générateur compte et affiche combien de candidats chaque filtre a rejetés, car c’est la seule base dont on dispose pour régler les paramètres d’un chapitre.',
      ],

      ['h2', 'On refait la preuve sur ce qui est publié'],
      [
        'p',
        'Que le générateur ait bien fonctionné et que <strong>le fichier réellement publié soit correct</strong> sont deux faits différents. Les mêmes contrôles sont donc refaits sur les données finales des niveaux. À chaque commit, on vérifie trois choses sur les 240 plateaux : a-t-il une solution, le chemin donné par le solveur résout-il vraiment le plateau quand on le suit, et la solution est-elle unique.',
      ],
      [
        'p',
        'L’absence de ce test a causé un incident une fois. Une amélioration du <em>rendu</em>, qui arrêtait le rayon un peu avant les pièces absorbantes, a rendu non entières les extrémités des segments de lumière, alors que le filtre du générateur décidait « la lumière est-elle arrivée ici ? » en regardant si l’extrémité était entière. À partir de là, tous les niveaux comportant un mur étaient rejetés. Pourtant, tous les tests restaient au vert, <strong>parce qu’ils vérifiaient seulement les résultats déjà enregistrés, jamais les règles de génération.</strong>',
      ],
      [
        'p',
        'Aujourd’hui, l’arrivée de la lumière se décide non plus par les coordonnées de l’extrémité, mais par <strong>la position et la direction de propagation</strong>. Peu importe désormais à quel point le rendu raccourcit le rayon.',
      ],

      ['h2', 'Le résultat'],
      [
        'p',
        '240 plateaux répartis en 6 chapitres. Le nombre minimal de touches moyen augmente de façon monotone d’un chapitre à l’autre.',
      ],
      [
        'table',
        [
          ['Chapitre', 'Plateaux', 'Minimum de touches', 'Moyenne'],
          ['I « Reflect » (réflexion)', '14', '1–4', '2,6'],
          ['II « Split » (séparation)', '32', '1–6', '3,7'],
          ['III « Disperse » (dispersion)', '44', '1–8', '5,1'],
          ['IV « Mix » (mélange)', '52', '1–8', '5,7'],
          ['V « Refine » (filtrage)', '53', '1–11', '7,2'],
          ['VI « Converge » (convergence)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Pour le joueur, tout cela se résume à une chose : <strong>si vous êtes bloqué, il y a forcément une raison.</strong> Aucun plateau ne se résout par chance, et le nombre de touches affiché est réellement atteignable. Si un plateau vous résiste, ce n’est pas un bogue, c’est une logique que vous n’avez pas encore vue.',
      ],
    ],
  },

  id: {
    title: 'Aku tidak menyusun papan teka-teki dengan tangan',
    desc: 'Level PRISM dibuat secara terbalik, dimulai dari jawabannya. Sebuah papan baru dirilis setelah dibuktikan lewat pencarian menyeluruh bahwa jawabannya tepat satu, dan jumlah ketukan minimum yang ditampilkan adalah nilai minimum sebenarnya, yang dihitung dengan pencarian melebar (BFS).',
    lead: 'Pekerjaan paling mahal dalam membuat game teka-teki bukanlah menyusun papan, melainkan <strong>memastikan papan itu benar-benar bisa diselesaikan</strong>. Dengan 240 papan, itu bukan skala yang bisa dikerjakan manusia. Jadi aku membalik urutannya.',
    dateLabel: '22 September 2026',
    update: 'Tambahan (12 November 2026): versi 1.5 menambahkan bab ketujuh, “Polarize” (polarisasi), berisi 60 papan, sehingga sekarang ada 300 papan. Papan baru juga melewati generator yang sama dan pemeriksaan yang sama. Tulisan di bawah ini adalah catatan saat membuat 240 papan pertama.',
    body: [
      ['h2', 'Masalahnya: yang dibuat dengan tangan tidak bisa diverifikasi'],
      [
        'p',
        'PRISM hanya punya satu aturan. Ketuk sebuah kepingan, kepingan itu berputar 90 derajat, dan cahaya langsung menemukan jalur baru. Jika semua kristal disinari tepat dengan warna yang diminta secara bersamaan, papan itu selesai.',
      ],
      [
        'p',
        'Aturan yang sederhana tidak berarti papannya mudah disusun. Untuk memastikan apakah susunan kepingan “memang bisa diselesaikan”, manusia pada akhirnya harus menyelesaikannya sendiri, dan kalau gagal, tidak ada cara untuk membedakan apakah papan itu <em>sulit</em> atau <em>mustahil</em>. Membuat 240 papan dengan cara itu tidak mungkin.',
      ],

      ['h2', 'Membalik: mulai dari jawaban'],
      [
        'p',
        'Aku memakai pendekatan standar generator teka-teki rotasi. Alih-alih membuat papan lalu mencari jawabannya, <strong>jawabannya dibuat lebih dulu, lalu diacak.</strong>',
      ],
      [
        'ol',
        [
          'Letakkan sumber cahaya dan kepingan, lalu alirkan cahayanya.',
          'Letakkan kristal berwarna sama <strong>di tempat yang benar-benar dicapai cahaya</strong>. Pada saat itu, keadaan terjawab sudah lengkap secara konstruktif.',
          'Acak papan dengan memutar kepingan secara terbalik sebanyak jumlah ketukan target.',
        ],
      ],
      [
        'p',
        'Dengan cara ini, <strong>level yang tidak bisa diselesaikan tidak mungkin ada</strong>, karena semuanya berangkat dari jawaban. Mengembalikan putaran pengacakan itulah jawabannya.',
      ],

      ['h2', '“Bisa diselesaikan” saja tidak cukup'],
      [
        'p',
        'Kalau berhenti di sini, akan muncul banyak teka-teki yang buruk, karena ikut tercampur papan yang bisa diselesaikan tetapi <strong>jawabannya lebih dari satu</strong>. Kalau jawabannya dua, logika tidak bisa mempersempit pilihan, dan kamu bisa saja berhasil hanya karena memutar kepingan sembarangan.',
      ],
      [
        'p',
        'Karena itu, setiap kandidat diperiksa secara menyeluruh. <strong>Semua kombinasi</strong> kepingan yang bisa diputar dicoba, lalu dihitung berapa banyak keadaan selesai. Jika hasilnya tidak tepat 1, kandidat itu dibuang.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // kalikan jumlah keadaan putaran tiap kepingan
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // uraikan state menjadi nilai putaran tiap kepingan, lalu
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Jika ruang keadaan melebihi 200.000, penghitungan dihentikan dan <strong>kandidat itu juga dibuang.</strong> Tidak ada yang diloloskan dengan alasan “mungkin jawabannya tunggal”. Papan yang tidak bisa dibuktikan tidak dirilis.',
      ],
      [
        'p',
        'Pemeriksaan ini punya satu efek samping yang tidak terduga: <strong>kepingan yang menganggur tersaring dengan sendirinya.</strong> Kepingan yang tidak terkena cahaya memberi hasil yang sama bagaimanapun diputar. Akibatnya, keadaan selesai terhitung berlipat sebanyak jumlah putaran kepingan itu, jawabannya menjadi 2 atau lebih, dan papan itu gugur. Semua kepingan putar yang ada di layar pasti terpakai.',
      ],

      ['h2', 'Jumlah ketukan minimum bukan perkiraan'],
      [
        'p',
        'Setiap level menampilkan jumlah ketukan minimum. Jika kamu menyelesaikannya dalam jumlah itu, kamu mendapat “Perfect” (sempurna). Nilai ini bukan target kira-kira, melainkan <strong>nilai minimum yang sebenarnya</strong>.',
      ],
      [
        'p',
        'Di sini, jawaban yang tunggal kembali berperan. Jika jawabannya hanya satu, jumlah dari “berapa kali lagi tiap kepingan harus diputar sampai ke jawaban” itulah jumlah ketukan minimum. Karena itu, generator tidak perlu <em>memperkirakan</em> jumlah ketukan minimum, tetapi bisa <strong>menetapkannya</strong>. Cukup tentukan targetnya, lalu putar terbalik sebanyak itu.',
      ],
      [
        'p',
        'Lalu ketepatan penetapan itu <strong>diperiksa ulang secara independen.</strong> Papan yang sudah diacak diselesaikan dari awal dengan pencarian melebar (BFS), dan jika panjang terpendek yang ditemukan berbeda dari nilai yang ditetapkan, kandidat itu dibuang. Kalau generator punya bug, bug itu tertangkap di sini.',
      ],

      ['h2', 'Sebagian besar dibuang'],
      [
        'p',
        'Lolos pembuktian tidak ada gunanya kalau papannya tidak seru. Karena itu, ada gerbang kualitas tambahan. Papan yang terlalu mudah, papan yang sudah terjawab sejak awal, papan yang kekurangan kristal, papan yang cahayanya tidak pernah berbelok sekali pun, dan papan yang tidak benar-benar memunculkan fenomena yang ingin diajarkan bab itu (dispersi, warna campuran) semuanya digugurkan.',
      ],
      [
        'p',
        'Tingkat kelulusannya rendah. Di bab-bab akhir yang kepingannya makin banyak, petak kosong untuk jalur cahaya makin langka, dan penempatan kristal menghabiskan sebagian besar percobaan. <strong>Untuk mengisi 45 papan bab 6, dibutuhkan percobaan dalam skala sejuta kali.</strong> Ini skrip yang dijalankan sekali saat menyiapkan rilis, jadi hasilnya lebih penting daripada waktunya.',
      ],
      [
        'p',
        'Berapa banyak kandidat yang digugurkan tiap gerbang dihitung dan ditampilkan, karena hanya itulah dasar untuk menyetel pengaturan tiap bab.',
      ],

      ['h2', 'Dibuktikan ulang pada yang dirilis'],
      [
        'p',
        'Generator yang berjalan dengan benar dan <strong>berkas yang benar-benar dirilis itu benar</strong> adalah dua fakta yang berbeda. Karena itu, pemeriksaan yang sama dijalankan lagi pada data level final. Di setiap commit, tiga hal diperiksa untuk seluruh 240 papan: apakah bisa diselesaikan, apakah papan benar-benar selesai jika diketuk mengikuti jalur yang diberikan solver, dan apakah jawabannya tepat satu.',
      ],
      [
        'p',
        'Karena tes ini belum ada, pernah terjadi satu insiden. Perbaikan <em>rendering</em> yang memotong berkas cahaya sedikit lebih awal di depan kepingan penyerap membuat titik ujung segmen cahaya menjadi bukan bilangan bulat, padahal gerbang di generator menentukan “apakah cahaya sampai di sini” dari bulat-tidaknya titik ujung itu. Sejak saat itu, semua level yang punya dinding jadi gugur. Meski begitu, semua tes tetap hijau, <strong>karena yang diverifikasi hanya hasil yang sudah di-commit, bukan aturan pembuatannya.</strong>',
      ],
      [
        'p',
        'Sekarang, sampai-tidaknya cahaya ditentukan bukan dari koordinat titik ujung, melainkan dari <strong>posisi dan arah rambatnya</strong>. Seberapa pendek pun rendering memotong berkas cahaya, hasilnya tidak berubah.',
      ],

      ['h2', 'Hasilnya'],
      [
        'p',
        '240 papan dalam 6 bab. Rata-rata jumlah ketukan minimum naik secara monoton dari bab ke bab.',
      ],
      [
        'table',
        [
          ['Bab', 'Jumlah papan', 'Ketukan minimum', 'Rata-rata'],
          ['I “Reflect” (pemantulan)', '14', '1–4', '2,6'],
          ['II “Split” (pemisahan)', '32', '1–6', '3,7'],
          ['III “Disperse” (dispersi)', '44', '1–8', '5,1'],
          ['IV “Mix” (pencampuran)', '52', '1–8', '5,7'],
          ['V “Refine” (penyaringan)', '53', '1–11', '7,2'],
          ['VI “Converge” (pemusatan)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Bagi pemain, semua cerita ini berarti satu hal: <strong>kalau kamu buntu, pasti ada alasannya.</strong> Tidak ada papan yang selesai karena untung-untungan, dan jumlah ketukan yang ditampilkan benar-benar bisa dicapai. Kalau ada papan yang belum bisa kamu selesaikan, itu bukan bug, melainkan logika yang belum terlihat.',
      ],
    ],
  },

  de: {
    title: 'Ich habe die Rätselfelder nicht von Hand gebaut',
    desc: 'Die Level von PRISM werden rückwärts aus der Lösung erzeugt. Ein Spielfeld wird erst veröffentlicht, nachdem durch vollständige Suche bewiesen ist, dass es genau eine Lösung hat, und die angezeigte Mindestzahl an Tipps ist das echte Minimum, berechnet mit Breitensuche.',
    lead: 'Das Teuerste an einem Rätselspiel ist nicht, das Spielfeld zu entwerfen, sondern <strong>zu prüfen, ob dieses Spielfeld wirklich lösbar ist</strong>. Bei 240 Spielfeldern ist das nichts mehr, was ein Mensch schaffen kann. Also habe ich die Reihenfolge umgedreht.',
    dateLabel: '22. September 2026',
    update: 'Nachtrag (12. November 2026): Mit Version 1.5 kam ein siebtes Kapitel, „Polarize“ (Polarisation), mit 60 Spielfeldern hinzu, es sind jetzt also 300. Auch die neuen Spielfelder liefen durch denselben Generator und dieselben Prüfungen. Was folgt, ist das Protokoll davon, wie die ersten 240 entstanden sind.',
    body: [
      ['h2', 'Das Problem: Was von Hand gebaut ist, lässt sich nicht prüfen'],
      [
        'p',
        'PRISM hat nur eine Regel. Tippst du ein Teil an, dreht es sich um 90 Grad, und das Licht findet sofort einen neuen Weg. Bekommen alle Kristalle gleichzeitig genau die Farbe, die sie verlangen, ist das Spielfeld gelöst.',
      ],
      [
        'p',
        'Eine einfache Regel heißt nicht, dass sich Spielfelder leicht entwerfen lassen. Um zu prüfen, ob eine Anordnung von Teilen „überhaupt lösbar ist“, muss ein Mensch sie am Ende selbst lösen, und wenn das nicht klappt, gibt es keine Möglichkeit zu unterscheiden, ob das Spielfeld <em>schwer</em> oder <em>unmöglich</em> ist. So lassen sich keine 240 Spielfelder bauen.',
      ],

      ['h2', 'Umdrehen: bei der Lösung anfangen'],
      [
        'p',
        'Ich habe den üblichen Ansatz für Generatoren von Drehrätseln verwendet. Statt ein Spielfeld zu bauen und dann seine Lösung zu suchen, <strong>wird zuerst die Lösung gebaut und dann durcheinandergebracht.</strong>',
      ],
      [
        'ol',
        [
          'Lichtquellen und Teile platzieren und das Licht laufen lassen.',
          'Einen Kristall in dieser Farbe <strong>genau dort hinsetzen, wo das Licht tatsächlich ankommt</strong>. In diesem Moment ist der gelöste Zustand konstruktionsbedingt fertig.',
          'Die Teile so oft rückwärts drehen, wie die angestrebte Zahl an Tipps vorgibt, und das Feld damit durcheinanderbringen.',
        ],
      ],
      [
        'p',
        'So <strong>kann es kein unlösbares Level geben</strong>, denn alles beginnt bei der Lösung. Die Drehungen des Durcheinanderbringens rückgängig zu machen, ist genau die Lösung.',
      ],

      ['h2', '„Lösbar“ reicht nicht'],
      [
        'p',
        'Wer hier aufhört, bekommt viele schlechte Rätsel, denn es rutschen Spielfelder durch, die zwar lösbar sind, aber <strong>mehrere Lösungen</strong> haben. Bei zwei Lösungen lässt sich nichts mehr logisch eingrenzen, und man landet auch mal durch planloses Drehen beim Ziel.',
      ],
      [
        'p',
        'Deshalb wird jeder Kandidat vollständig durchsucht. Es werden <strong>alle Kombinationen</strong> der drehbaren Teile durchprobiert und die gelösten Zustände gezählt. Ist das Ergebnis nicht genau 1, wird der Kandidat verworfen.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // multipliziert die Zahl der Drehzustände jedes Teils
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // zerlegt state in die Drehung jedes Teils und
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Übersteigt der Zustandsraum 200.000, wird das Zählen abgebrochen und <strong>auch dieser Kandidat verworfen.</strong> Nichts kommt mit einem „wahrscheinlich eindeutig“ durch. Ein Spielfeld, das nicht bewiesen werden konnte, wird nicht veröffentlicht.',
      ],
      [
        'p',
        'Diese Prüfung hatte einen Nebeneffekt, mit dem ich nicht gerechnet hatte: <strong>Untätige Teile werden automatisch aussortiert.</strong> Ein Teil, das kein Licht abbekommt, liefert dasselbe Ergebnis, egal wie man es dreht. Dann werden die gelösten Zustände um die Zahl seiner Drehungen vervielfacht, es gibt 2 oder mehr Lösungen, und das Spielfeld fällt durch. Jedes drehbare Teil auf dem Bildschirm wird zwingend gebraucht.',
      ],

      ['h2', 'Die Mindestzahl an Tipps ist keine Schätzung'],
      [
        'p',
        'Jedes Level zeigt eine Mindestzahl an Tipps an. Löst du es innerhalb dieser Zahl, gibt es „Perfect“ (perfekt). Dieser Wert ist kein grob gesetztes Ziel, sondern <strong>das echte Minimum</strong>.',
      ],
      [
        'p',
        'Hier arbeitet die Eindeutigkeit der Lösung noch einmal mit. Gibt es nur eine Lösung, ist die Summe aus „wie oft muss jedes Teil noch gedreht werden, bis es in der Lösung steht“ genau die Mindestzahl an Tipps. Deshalb muss der Generator diese Zahl nicht <em>schätzen</em>, sondern kann sie <strong>festlegen</strong>. Man wählt ein Ziel und dreht genau so oft rückwärts.',
      ],
      [
        'p',
        'Und ob diese Festlegung stimmt, wird <strong>unabhängig noch einmal geprüft.</strong> Das durcheinandergebrachte Spielfeld wird mit Breitensuche von vorn gelöst, und weicht die gefundene kürzeste Länge vom festgelegten Wert ab, wird der Kandidat verworfen. Hat der Generator einen Bug, fällt er hier auf.',
      ],

      ['h2', 'Die meisten werden verworfen'],
      [
        'p',
        'Den Beweis zu bestehen nützt nichts, wenn das Spielfeld keinen Spaß macht. Deshalb kommen weitere Qualitätsfilter hinzu. Aussortiert werden Spielfelder, die zu leicht sind, die schon gelöst sind, die zu wenige Kristalle haben, in denen das Licht kein einziges Mal abknickt, und in denen das Phänomen, das das Kapitel vermitteln will (Dispersion, Mischfarben), gar nicht auftritt.',
      ],
      [
        'p',
        'Die Durchlassquote ist niedrig. In den späteren Kapiteln mit mehr Teilen werden freie Felder, durch die das Licht laufen kann, knapp, und das Platzieren der Kristalle verschlingt die meisten Versuche. <strong>Um die 45 Spielfelder von Kapitel 6 zu füllen, braucht es Versuche in der Größenordnung von einer Million.</strong> Es ist ein Skript, das einmal bei der Vorbereitung einer Version läuft, also zählt das Ergebnis mehr als die Zeit.',
      ],
      [
        'p',
        'Wie viele Kandidaten welcher Filter verworfen hat, wird gezählt und ausgegeben, denn das ist die einzige Grundlage, um die Einstellungen eines Kapitels abzustimmen.',
      ],

      ['h2', 'Am Veröffentlichten wird erneut bewiesen'],
      [
        'p',
        'Dass der Generator richtig gelaufen ist und dass <strong>die tatsächlich ausgelieferte Datei richtig ist</strong>, sind zwei verschiedene Tatsachen. Deshalb laufen dieselben Prüfungen noch einmal über die endgültigen Leveldaten. Bei jedem Commit werden für alle 240 Spielfelder drei Dinge geprüft: Ist es lösbar, wird es wirklich gelöst, wenn man den Weg des Solvers nachtippt, und gibt es genau eine Lösung?',
      ],
      [
        'p',
        'Weil dieser Test fehlte, gab es einmal einen Unfall. Eine Verbesserung beim <em>Rendering</em>, die den Lichtstrahl vor absorbierenden Teilen etwas früher enden ließ, machte die Endpunkte der Lichtsegmente zu nicht ganzzahligen Werten, während der Filter des Generators anhand der Ganzzahligkeit des Endpunkts entschied, ob „das Licht hier ankommt“. Von da an fielen alle Level mit Wänden durch. Trotzdem waren alle Tests grün, <strong>weil sie nur die bereits committeten Ergebnisse prüften und nicht die Erzeugungsregeln.</strong>',
      ],
      [
        'p',
        'Heute wird das Ankommen des Lichts nicht mehr über die Koordinaten des Endpunkts entschieden, sondern über <strong>Position und Ausbreitungsrichtung</strong>. Wie kurz das Rendering den Strahl auch abschneidet, das Ergebnis bleibt gleich.',
      ],

      ['h2', 'Das Ergebnis'],
      [
        'p',
        '240 Spielfelder in 6 Kapiteln. Die durchschnittliche Mindestzahl an Tipps steigt von Kapitel zu Kapitel monoton an.',
      ],
      [
        'table',
        [
          ['Kapitel', 'Spielfelder', 'Mindestzahl an Tipps', 'Durchschnitt'],
          ['I „Reflect“ (Reflexion)', '14', '1–4', '2,6'],
          ['II „Split“ (Aufteilung)', '32', '1–6', '3,7'],
          ['III „Disperse“ (Dispersion)', '44', '1–8', '5,1'],
          ['IV „Mix“ (Mischung)', '52', '1–8', '5,7'],
          ['V „Refine“ (Filterung)', '53', '1–11', '7,2'],
          ['VI „Converge“ (Bündelung)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Für Spielende bedeutet das alles nur eins: <strong>Wenn du feststeckst, gibt es immer einen Grund.</strong> Kein Spielfeld löst sich durch Glück, und die angezeigte Zahl an Tipps ist tatsächlich erreichbar. Wenn du ein Spielfeld nicht lösen kannst, ist das kein Bug, sondern eine Logik, die du noch nicht gesehen hast.',
      ],
    ],
  },

  'pt-BR': {
    title: 'Não montei os tabuleiros do quebra-cabeça à mão',
    desc: 'Os níveis de PRISM são gerados de trás para frente, a partir da solução. Um tabuleiro só é publicado depois de se provar, por busca exaustiva, que ele tem exatamente uma solução, e o número mínimo de toques exibido é o mínimo real, calculado com busca em largura.',
    lead: 'A parte mais cara de fazer um jogo de quebra-cabeça não é montar o tabuleiro, e sim <strong>verificar se esse tabuleiro tem mesmo solução</strong>. Com 240 tabuleiros, não é algo que uma pessoa dê conta de fazer. Então inverti a ordem.',
    dateLabel: '22 de setembro de 2026',
    update: 'Acréscimo (12 de novembro de 2026): a versão 1.5 trouxe um sétimo capítulo, “Polarize” (polarização), com mais 60 tabuleiros, então agora são 300. Os novos passaram pelo mesmo gerador e pelas mesmas verificações. O que vem abaixo é o registro de como os primeiros 240 foram feitos.',
    body: [
      ['h2', 'O problema: o que é feito à mão não pode ser verificado'],
      [
        'p',
        'PRISM tem uma única regra. Ao tocar numa peça, ela gira 90 graus e a luz encontra na hora um novo caminho. Se todos os cristais recebem ao mesmo tempo exatamente a cor que pedem, o tabuleiro está resolvido.',
      ],
      [
        'p',
        'Uma regra simples não quer dizer que montar tabuleiros seja fácil. Para conferir se um arranjo de peças “tem solução”, uma pessoa acaba tendo que resolvê-lo ela mesma, e, se não conseguir, não há como saber se o tabuleiro é <em>difícil</em> ou <em>impossível</em>. Não dá para fazer 240 tabuleiros assim.',
      ],

      ['h2', 'Inverter: começar pela solução'],
      [
        'p',
        'Usei a abordagem padrão dos geradores de quebra-cabeças de rotação. Em vez de montar um tabuleiro e procurar sua solução, <strong>primeiro se monta a solução e depois ela é embaralhada.</strong>',
      ],
      [
        'ol',
        [
          'Colocam-se as fontes de luz e as peças, e deixa-se a luz correr.',
          'Coloca-se um cristal daquela cor <strong>onde a luz chega de verdade</strong>. Nesse momento, o estado resolvido fica completo por construção.',
          'Embaralha-se girando as peças para trás tantas vezes quanto o número de toques desejado.',
        ],
      ],
      [
        'p',
        'Assim, <strong>não pode existir um nível sem solução</strong>, porque se partiu da solução. Desfazer os giros do embaralhamento é justamente a solução.',
      ],

      ['h2', '“Tem solução” não basta'],
      [
        'p',
        'Se você parar aí, vão sair muitos quebra-cabeças ruins, porque entram no meio tabuleiros que têm solução, mas <strong>mais de uma</strong>. Com duas soluções, a lógica não permite eliminar opções, e você acaba acertando de tanto girar peças ao acaso.',
      ],
      [
        'p',
        'Por isso cada candidato passa por uma verificação exaustiva. Testam-se <strong>todas as combinações</strong> das peças que podem girar e conta-se quantos estados resolvidos existem. Se não for exatamente 1, o candidato é descartado.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // multiplica o número de giros possíveis de cada peça
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // converte state no giro de cada peça e
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Se o espaço de estados passar de 200.000, a contagem é abandonada e <strong>esse candidato também é descartado.</strong> Nada passa com um “provavelmente é única”. Um tabuleiro que não pôde ser provado não é publicado.',
      ],
      [
        'p',
        'Essa verificação teve um efeito colateral que eu não esperava: <strong>ela elimina automaticamente as peças que não fazem nada.</strong> Uma peça que a luz não alcança dá o mesmo resultado, gire como girar. Aí os estados resolvidos se multiplicam pelo número de giros dela, passam a existir 2 soluções ou mais e o tabuleiro é eliminado. Todas as peças giratórias que aparecem na tela são usadas, sem exceção.',
      ],

      ['h2', 'O número mínimo de toques não é uma estimativa'],
      [
        'p',
        'Cada nível mostra um número mínimo de toques. Se você resolver dentro desse número, ganha “Perfect” (perfeito). Esse valor não é uma meta aproximada, e sim <strong>o mínimo real</strong>.',
      ],
      [
        'p',
        'Aqui o fato de a solução ser única trabalha de novo. Se só há uma solução, a soma de “quantos giros a mais cada peça precisa para chegar à solução” é exatamente o número mínimo de toques. Por isso o gerador não precisa <em>estimar</em> esse número: ele pode <strong>defini-lo</strong>. Basta escolher uma meta e girar para trás exatamente essa quantidade.',
      ],
      [
        'p',
        'E depois <strong>se confere de forma independente</strong> se o valor definido está certo. O tabuleiro embaralhado é resolvido do zero com busca em largura e, se o menor comprimento encontrado for diferente do valor definido, o candidato é descartado. Se o gerador tiver um bug, ele aparece aqui.',
      ],

      ['h2', 'A maioria é descartada'],
      [
        'p',
        'Passar na prova não adianta nada se o tabuleiro não for divertido. Por isso há mais filtros de qualidade. São descartados os tabuleiros fáceis demais, os que já começam resolvidos, os que têm poucos cristais, aqueles em que a luz não muda de direção nem uma vez e aqueles em que o fenômeno que o capítulo quer ensinar (dispersão, mistura de cores) não chega a acontecer.',
      ],
      [
        'p',
        'A taxa de aprovação é baixa. Nos capítulos finais há mais peças, as casas vazias por onde a luz pode passar ficam raras e posicionar os cristais consome a maior parte das tentativas. <strong>Preencher os 45 tabuleiros do capítulo 6 exige na casa de um milhão de tentativas.</strong> É um script que roda uma vez na preparação de cada versão, então o resultado importa mais que o tempo.',
      ],
      [
        'p',
        'O gerador conta e exibe quantos candidatos cada filtro descartou, porque essa é a única base para ajustar a configuração de cada capítulo.',
      ],

      ['h2', 'A prova é refeita sobre o que foi publicado'],
      [
        'p',
        'O gerador ter funcionado direito e <strong>o arquivo que foi publicado estar correto</strong> são dois fatos diferentes. Por isso as mesmas verificações são repetidas sobre os dados finais dos níveis. A cada commit, verificam-se três coisas nos 240 tabuleiros: se tem solução, se tocar seguindo o caminho dado pelo solucionador resolve de verdade, e se a solução é exatamente uma.',
      ],
      [
        'p',
        'Por falta desse teste, houve um acidente uma vez. Uma melhoria de <em>renderização</em> que cortava o raio um pouco antes das peças que absorvem a luz fez os extremos dos segmentos de luz deixarem de ser números inteiros, e o filtro do gerador decidia “a luz chegou aqui?” com base em o extremo ser inteiro ou não. A partir daí, todos os níveis com paredes passaram a ser descartados. Mesmo assim, todos os testes continuavam verdes, <strong>porque só verificavam os resultados já salvos no commit, e não as regras de geração.</strong>',
      ],
      [
        'p',
        'Hoje a chegada da luz não é decidida pelas coordenadas do extremo, e sim pela <strong>posição e pela direção de propagação</strong>. Não importa mais o quanto a renderização encurte o raio.',
      ],

      ['h2', 'O resultado'],
      [
        'p',
        '240 tabuleiros em 6 capítulos. O número mínimo de toques médio cresce de forma monótona de um capítulo para o outro.',
      ],
      [
        'table',
        [
          ['Capítulo', 'Tabuleiros', 'Mínimo de toques', 'Média'],
          ['I “Reflect” (reflexão)', '14', '1–4', '2,6'],
          ['II “Split” (divisão)', '32', '1–6', '3,7'],
          ['III “Disperse” (dispersão)', '44', '1–8', '5,1'],
          ['IV “Mix” (mistura)', '52', '1–8', '5,7'],
          ['V “Refine” (filtragem)', '53', '1–11', '7,2'],
          ['VI “Converge” (convergência)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Para quem joga, tudo isso significa uma coisa só: <strong>se você travar, sempre há um motivo.</strong> Nenhum tabuleiro se resolve por sorte, e o número de toques exibido pode mesmo ser alcançado. Se existe um tabuleiro que você não consegue resolver, não é um bug, e sim uma lógica que você ainda não enxergou.',
      ],
    ],
  },
  vi: {
    title: 'Tôi không làm các màn chơi bằng tay',
    desc: 'Các màn chơi của PRISM được tạo ngược từ đáp án. Một bàn chơi chỉ được phát hành sau khi tìm kiếm vét cạn chứng minh nó có đúng một đáp án, và số lần chạm tối thiểu hiển thị là mức tối thiểu thật sự, tính bằng tìm kiếm theo chiều rộng.',
    lead: 'Phần tốn kém nhất khi làm một trò chơi giải đố không phải là dựng bàn chơi, mà là <strong>xác minh rằng bàn chơi đó thật sự giải được</strong>. Với 240 bàn chơi, một người không thể làm nổi việc đó. Vì vậy tôi đảo ngược thứ tự.',
    dateLabel: 'Ngày 22 tháng 9 năm 2026',
    update: 'Bổ sung (ngày 12 tháng 11 năm 2026): phiên bản 1.5 có thêm chương thứ bảy, “Polarize” (phân cực), với thêm 60 bàn chơi, nên giờ có 300 bàn. Các bàn mới đi qua cùng một bộ tạo màn và cùng những bước kiểm tra. Phần dưới đây là bản ghi lại cách 240 bàn đầu tiên được làm ra.',
    body: [
      ['h2', 'Vấn đề: thứ làm bằng tay thì không kiểm chứng được'],
      [
        'p',
        'PRISM chỉ có một luật. Chạm vào một mảnh, mảnh đó xoay 90 độ và ánh sáng tìm ngay đường đi mới. Nếu mọi tinh thể cùng lúc nhận đúng màu mà chúng yêu cầu thì bàn chơi được giải.',
      ],
      [
        'p',
        'Luật đơn giản không có nghĩa là dựng bàn chơi dễ. Để kiểm tra một cách sắp xếp các mảnh “có đáp án hay không”, rốt cuộc người ta phải tự giải nó, và nếu không giải được thì không có cách nào biết bàn chơi đó là <em>khó</em> hay <em>bất khả thi</em>. Không thể làm 240 bàn chơi theo cách này.',
      ],

      ['h2', 'Đảo ngược: bắt đầu từ đáp án'],
      [
        'p',
        'Tôi dùng cách tiếp cận chuẩn của các bộ tạo câu đố xoay mảnh. Thay vì dựng một bàn chơi rồi tìm đáp án của nó, <strong>trước hết ta dựng đáp án, rồi sau đó xáo trộn nó.</strong>',
      ],
      [
        'ol',
        [
          'Đặt các nguồn sáng và các mảnh, rồi cho ánh sáng chạy.',
          'Đặt một tinh thể màu đó <strong>ở nơi ánh sáng thật sự tới</strong>. Lúc này, trạng thái đã giải được hoàn tất theo đúng cách dựng.',
          'Xáo trộn bằng cách xoay các mảnh ngược lại đúng bằng số lần chạm mong muốn.',
        ],
      ],
      [
        'p',
        'Như vậy, <strong>không thể có màn nào vô nghiệm</strong>, vì ta xuất phát từ đáp án. Hoàn tác các lần xoay khi xáo trộn chính là đáp án.',
      ],

      ['h2', '“Có đáp án” là chưa đủ'],
      [
        'p',
        'Nếu dừng ở đó, sẽ có rất nhiều câu đố dở lọt vào, vì giữa chừng sẽ xuất hiện những bàn chơi có đáp án nhưng <strong>có hơn một</strong>. Với hai đáp án, logic không cho phép loại trừ các lựa chọn, và rốt cuộc bạn đúng chỉ nhờ xoay các mảnh ngẫu nhiên.',
      ],
      [
        'p',
        'Vì vậy mỗi ứng viên đều phải qua một bước kiểm tra vét cạn. Thử <strong>mọi tổ hợp</strong> của các mảnh có thể xoay và đếm xem có bao nhiêu trạng thái đã giải được. Nếu không đúng bằng 1, ứng viên đó bị loại.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // nhân số trạng thái xoay của từng mảnh
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // giải state thành giá trị xoay của từng mảnh rồi
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Nếu không gian trạng thái vượt quá 200.000, việc đếm bị bỏ dở và <strong>ứng viên đó cũng bị loại.</strong> Không có gì được qua với câu “chắc là duy nhất”. Một bàn chơi không chứng minh được thì không được phát hành.',
      ],
      [
        'p',
        'Bước kiểm tra này có một tác dụng phụ mà tôi không ngờ tới: <strong>nó tự động loại bỏ những mảnh không làm gì cả.</strong> Một mảnh mà ánh sáng không chạm tới thì xoay thế nào cũng cho cùng một kết quả. Khi đó các trạng thái đã giải được nhân lên theo số cách xoay của nó, có từ 2 đáp án trở lên và bàn chơi bị loại. Mọi mảnh xoay được hiện trên màn hình đều được dùng, không có ngoại lệ.',
      ],

      ['h2', 'Số lần chạm tối thiểu không phải là một ước lượng'],
      [
        'p',
        'Mỗi màn hiển thị một số lần chạm tối thiểu. Nếu bạn giải trong số lần đó, bạn nhận “Perfect” (hoàn hảo). Giá trị này không phải một mục tiêu đại khái, mà là <strong>mức tối thiểu thật sự</strong>.',
      ],
      [
        'p',
        'Ở đây, việc đáp án là duy nhất lại phát huy tác dụng. Nếu chỉ có một đáp án, tổng của “mỗi mảnh cần xoay thêm bao nhiêu lần để đến đáp án” chính là số lần chạm tối thiểu. Vì vậy bộ tạo màn không cần <em>ước lượng</em> con số này: nó có thể <strong>định ra</strong> nó. Chỉ cần chọn một mục tiêu rồi xoay ngược đúng chừng đó lần.',
      ],
      [
        'p',
        'Sau đó <strong>kiểm tra độc lập</strong> xem giá trị đã định có đúng không. Bàn chơi đã xáo trộn được giải lại từ đầu bằng tìm kiếm theo chiều rộng, và nếu độ dài ngắn nhất tìm được khác giá trị đã định, ứng viên đó bị loại. Nếu bộ tạo màn có lỗi, lỗi sẽ lộ ra ở đây.',
      ],

      ['h2', 'Phần lớn bị loại'],
      [
        'p',
        'Qua được kiểm chứng cũng vô ích nếu bàn chơi không thú vị. Vì vậy còn có thêm các bộ lọc chất lượng. Bị loại là những bàn quá dễ, những bàn vừa bắt đầu đã giải xong, những bàn có ít tinh thể, những bàn mà ánh sáng không đổi hướng lấy một lần, và những bàn mà hiện tượng chương đó muốn dạy (tán sắc, trộn màu) rốt cuộc không xảy ra.',
      ],
      [
        'p',
        'Tỉ lệ đạt rất thấp. Ở các chương cuối có nhiều mảnh hơn, các ô trống để ánh sáng đi qua trở nên hiếm, và việc đặt các tinh thể tốn phần lớn số lần thử. <strong>Để lấp đầy 45 bàn chơi của chương 6 cần cỡ một triệu lần thử.</strong> Đó là một đoạn mã chạy một lần khi chuẩn bị mỗi phiên bản, nên kết quả quan trọng hơn thời gian.',
      ],
      [
        'p',
        'Bộ tạo màn đếm và hiển thị số ứng viên bị mỗi bộ lọc loại, vì đó là cơ sở duy nhất để chỉnh cấu hình của từng chương.',
      ],

      ['h2', 'Phép chứng minh được làm lại trên bản đã phát hành'],
      [
        'p',
        'Việc bộ tạo màn chạy đúng và việc <strong>tệp đã phát hành đúng</strong> là hai sự thật khác nhau. Vì vậy các bước kiểm tra giống hệt được lặp lại trên dữ liệu màn chơi cuối cùng. Mỗi lần commit, ba điều được kiểm tra trên 240 bàn chơi: có đáp án hay không, chạm theo đường đi mà bộ giải đưa ra có thật sự giải được không, và đáp án có đúng một hay không.',
      ],
      [
        'p',
        'Vì thiếu bài kiểm tra này, đã từng có một sự cố. Một cải tiến về <em>kết xuất hình ảnh</em> cắt tia sáng ngắn lại một chút trước các mảnh hấp thụ ánh sáng khiến đầu mút của các đoạn sáng không còn là số nguyên, trong khi bộ lọc của bộ tạo màn quyết định “ánh sáng đã tới đây chưa?” dựa vào việc đầu mút có là số nguyên hay không. Từ đó, mọi màn có tường đều bị loại. Vậy mà mọi bài kiểm tra vẫn xanh, <strong>vì chúng chỉ kiểm tra các kết quả đã lưu trong commit, chứ không kiểm tra quy tắc tạo màn.</strong>',
      ],
      [
        'p',
        'Giờ đây việc ánh sáng có tới nơi hay không không còn được quyết định bằng tọa độ đầu mút, mà bằng <strong>vị trí và hướng truyền</strong>. Việc kết xuất rút ngắn tia sáng bao nhiêu không còn quan trọng nữa.',
      ],

      ['h2', 'Kết quả'],
      [
        'p',
        '240 bàn chơi trong 6 chương. Số lần chạm tối thiểu trung bình tăng đều từ chương này sang chương khác.',
      ],
      [
        'table',
        [
          ['Chương', 'Số bàn chơi', 'Số lần chạm tối thiểu', 'Trung bình'],
          ['I “Reflect” (phản xạ)', '14', '1–4', '2,6'],
          ['II “Split” (tách)', '32', '1–6', '3,7'],
          ['III “Disperse” (tán sắc)', '44', '1–8', '5,1'],
          ['IV “Mix” (trộn màu)', '52', '1–8', '5,7'],
          ['V “Refine” (lọc)', '53', '1–11', '7,2'],
          ['VI “Converge” (hội tụ)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Với người chơi, tất cả những điều này chỉ có một nghĩa: <strong>nếu bạn bị kẹt thì luôn có lý do.</strong> Không bàn chơi nào giải được nhờ may mắn, và số lần chạm hiển thị thật sự đạt được. Nếu có một bàn bạn không giải được, đó không phải lỗi, mà là một logic bạn chưa nhìn ra.',
      ],
    ],
  },

  it: {
    title: 'Non ho costruito a mano i livelli del puzzle',
    desc: 'I livelli di PRISM sono generati al contrario, a partire dalla soluzione. Un campo di gioco viene pubblicato solo dopo che una ricerca esaustiva ha dimostrato che ha esattamente una soluzione, e il numero minimo di tocchi mostrato è il minimo reale, calcolato con una ricerca in ampiezza.',
    lead: 'La parte più costosa del realizzare un puzzle non è costruire il campo di gioco, ma <strong>verificare che quel campo sia davvero risolvibile</strong>. Con 240 campi di gioco non è una cosa che una persona possa fare. Così ho invertito l\'ordine.',
    dateLabel: '22 settembre 2026',
    update: 'Aggiunta (12 novembre 2026): la versione 1.5 ha portato un settimo capitolo, «Polarize» (polarizzazione), con altri 60 campi di gioco, quindi ora sono 300. I nuovi sono passati dallo stesso generatore e dalle stesse verifiche. Quello che segue è il resoconto di come sono stati fatti i primi 240.',
    body: [
      ['h2', 'Il problema: ciò che è fatto a mano non si può verificare'],
      [
        'p',
        'PRISM ha una sola regola. Tocchi un pezzo, lui ruota di 90 gradi e la luce trova subito un nuovo percorso. Se tutti i cristalli ricevono contemporaneamente esattamente il colore che chiedono, il campo di gioco è risolto.',
      ],
      [
        'p',
        'Una regola semplice non significa che costruire campi di gioco sia facile. Per controllare se una disposizione di pezzi «ha una soluzione», alla fine una persona deve risolverla da sé, e se non ci riesce non c\'è modo di sapere se il campo è <em>difficile</em> o <em>impossibile</em>. Non si possono fare 240 campi di gioco così.',
      ],

      ['h2', 'Invertire: partire dalla soluzione'],
      [
        'p',
        'Ho usato l\'approccio standard dei generatori di puzzle a rotazione. Invece di costruire un campo di gioco e cercarne la soluzione, <strong>si costruisce prima la soluzione e poi la si rimescola.</strong>',
      ],
      [
        'ol',
        [
          'Si mettono le sorgenti di luce e i pezzi, e si lascia correre la luce.',
          'Si mette un cristallo di quel colore <strong>dove la luce arriva davvero</strong>. A quel punto lo stato risolto è completo per costruzione.',
          'Si rimescola ruotando i pezzi all\'indietro tante volte quanto è il numero di tocchi desiderato.',
        ],
      ],
      [
        'p',
        'In questo modo <strong>non può esistere un livello senza soluzione</strong>, perché si è partiti dalla soluzione. Annullare le rotazioni del rimescolamento è proprio la soluzione.',
      ],

      ['h2', '«Ha una soluzione» non basta'],
      [
        'p',
        'Se ti fermi qui, escono molti puzzle brutti, perché in mezzo entrano campi di gioco che hanno una soluzione, ma <strong>più di una</strong>. Con due soluzioni la logica non permette di eliminare le opzioni, e alla fine azzecchi la risposta solo ruotando pezzi a caso.',
      ],
      [
        'p',
        'Per questo ogni candidato passa una verifica esaustiva. Si provano <strong>tutte le combinazioni</strong> dei pezzi che possono ruotare e si conta quanti stati risolti esistono. Se non sono esattamente 1, il candidato viene scartato.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // moltiplica il numero di stati di rotazione di ogni pezzo
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // scompone state nella rotazione di ogni pezzo e
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Se lo spazio degli stati supera 200.000, il conteggio viene abbandonato e <strong>anche quel candidato viene scartato.</strong> Niente passa con un «probabilmente è unica». Un campo di gioco che non si è potuto dimostrare non viene pubblicato.',
      ],
      [
        'p',
        'Questa verifica ha avuto un effetto collaterale che non mi aspettavo: <strong>elimina automaticamente i pezzi che non fanno niente.</strong> Un pezzo che la luce non raggiunge dà lo stesso risultato comunque lo si giri. Allora gli stati risolti si moltiplicano per il numero delle sue rotazioni, esistono 2 soluzioni o più e il campo di gioco viene eliminato. Tutti i pezzi girevoli che compaiono sullo schermo vengono usati, senza eccezioni.',
      ],

      ['h2', 'Il numero minimo di tocchi non è una stima'],
      [
        'p',
        'Ogni livello mostra un numero minimo di tocchi. Se lo risolvi entro quel numero, ottieni «Perfect» (perfetto). Questo valore non è un obiettivo approssimativo, ma <strong>il minimo reale</strong>.',
      ],
      [
        'p',
        'Qui lavora di nuovo il fatto che la soluzione sia unica. Se c\'è una sola soluzione, la somma di «quante rotazioni in più serve a ogni pezzo per arrivare alla soluzione» è esattamente il numero minimo di tocchi. Per questo il generatore non ha bisogno di <em>stimare</em> questo numero: può <strong>stabilirlo</strong>. Basta scegliere un obiettivo e ruotare all\'indietro esattamente quel numero di volte.',
      ],
      [
        'p',
        'E poi <strong>si controlla in modo indipendente</strong> che il valore stabilito sia giusto. Il campo di gioco rimescolato viene risolto da zero con una ricerca in ampiezza e, se la lunghezza minima trovata è diversa dal valore stabilito, il candidato viene scartato. Se il generatore ha un bug, salta fuori qui.',
      ],

      ['h2', 'La maggior parte viene scartata'],
      [
        'p',
        'Superare la dimostrazione non serve a niente se il campo di gioco non è divertente. Per questo ci sono altri filtri di qualità. Vengono scartati i campi troppo facili, quelli che partono già risolti, quelli con pochi cristalli, quelli in cui la luce non cambia direzione nemmeno una volta e quelli in cui il fenomeno che il capitolo vuole insegnare (dispersione, mescolanza dei colori) non avviene.',
      ],
      [
        'p',
        'Il tasso di approvazione è basso. Nei capitoli finali ci sono più pezzi, le caselle vuote dove la luce può passare diventano rare e posizionare i cristalli consuma la maggior parte dei tentativi. <strong>Riempire i 45 campi di gioco del capitolo 6 richiede circa un milione di tentativi.</strong> È uno script che gira una volta nella preparazione di ogni versione, quindi conta più il risultato che il tempo.',
      ],
      [
        'p',
        'Il generatore conta e mostra quanti candidati ha scartato ogni filtro, perché è l\'unica base per regolare la configurazione di ogni capitolo.',
      ],

      ['h2', 'La dimostrazione viene rifatta su ciò che è stato pubblicato'],
      [
        'p',
        'Che il generatore abbia funzionato bene e che <strong>il file pubblicato sia corretto</strong> sono due fatti diversi. Per questo le stesse verifiche vengono ripetute sui dati finali dei livelli. A ogni commit si controllano tre cose sui 240 campi di gioco: se hanno una soluzione, se toccando seguendo il percorso dato dal risolutore si risolve davvero, e se la soluzione è esattamente una.',
      ],
      [
        'p',
        'Per mancanza di questo test, una volta c\'è stato un incidente. Un miglioramento del <em>rendering</em> che tagliava il raggio un po\' prima dei pezzi che assorbono la luce ha fatto sì che gli estremi dei segmenti di luce non fossero più numeri interi, e il filtro del generatore decideva «la luce è arrivata qui?» in base al fatto che l\'estremo fosse intero o no. Da lì in poi tutti i livelli con pareti sono stati scartati. Eppure tutti i test restavano verdi, <strong>perché controllavano solo i risultati già salvati nel commit, e non le regole di generazione.</strong>',
      ],
      [
        'p',
        'Oggi l\'arrivo della luce non è deciso dalle coordinate dell\'estremo, ma dalla <strong>posizione e dalla direzione di propagazione</strong>. Non importa più quanto il rendering accorci il raggio.',
      ],

      ['h2', 'Il risultato'],
      [
        'p',
        '240 campi di gioco in 6 capitoli. Il numero minimo medio di tocchi cresce in modo monotono da un capitolo all\'altro.',
      ],
      [
        'table',
        [
          ['Capitolo', 'Campi di gioco', 'Minimo di tocchi', 'Media'],
          ['I «Reflect» (riflessione)', '14', '1–4', '2,6'],
          ['II «Split» (divisione)', '32', '1–6', '3,7'],
          ['III «Disperse» (dispersione)', '44', '1–8', '5,1'],
          ['IV «Mix» (mescolanza)', '52', '1–8', '5,7'],
          ['V «Refine» (filtraggio)', '53', '1–11', '7,2'],
          ['VI «Converge» (convergenza)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Per chi gioca, tutto questo significa una cosa sola: <strong>se ti blocchi, c\'è sempre un motivo.</strong> Nessun campo di gioco si risolve per fortuna, e il numero di tocchi mostrato si può davvero raggiungere. Se c\'è un campo di gioco che non riesci a risolvere, non è un bug, ma una logica che non hai ancora visto.',
      ],
    ],
  },

  tr: {
    title: 'Bulmaca seviyelerini elle yapmadım',
    desc: 'PRISM\'in seviyeleri çözümden geriye doğru üretilir. Bir tahta, kapsamlı bir arama tam olarak bir çözümü olduğunu kanıtladıktan sonra yayımlanır ve gösterilen en az dokunuş sayısı, genişlik öncelikli aramayla hesaplanmış gerçek asgari sayıdır.',
    lead: 'Bir bulmaca oyunu yapmanın en pahalı kısmı tahtayı kurmak değil, <strong>o tahtanın gerçekten çözülebildiğini kanıtlamaktır</strong>. 240 tahtada bu, bir insanın yapabileceği bir şey değil. Ben de sırayı tersine çevirdim.',
    dateLabel: '22 Eylül 2026',
    update: 'Ek (12 Kasım 2026): 1.5 sürümü yedinci bölümü, “Polarize” (kutuplanma), 60 tahta daha ekledi; yani artık 300 tahta var. Yeniler aynı üreteçten ve aynı kontrollerden geçti. Aşağıdakiler, ilk 240 tahtanın nasıl yapıldığının kaydıdır.',
    body: [
      ['h2', 'Sorun: elle yapılan şey doğrulanamaz'],
      [
        'p',
        'PRISM\'in tek bir kuralı var. Bir parçaya dokunursun, parça 90 derece döner ve ışık hemen yeni yolunu bulur. Tüm kristaller aynı anda tam istedikleri rengi alırsa tahta çözülmüştür.',
      ],
      [
        'p',
        'Basit bir kural, tahta yapmanın kolay olduğu anlamına gelmez. Bir parça düzeninin “çözümü var mı” diye kontrol edilmesi için sonunda birinin onu kendisinin çözmesi gerekir; çözemezse tahtanın <em>zor</em> mu yoksa <em>imkânsız</em> mı olduğunu bilmenin yolu yoktur. 240 tahta bu şekilde yapılamaz.',
      ],

      ['h2', 'Tersine çevirmek: çözümden başlamak'],
      [
        'p',
        'Döndürmeli bulmaca üreteçlerinin standart yaklaşımını kullandım. Bir tahta kurup çözümünü aramak yerine, <strong>önce çözüm kurulur, sonra karıştırılır.</strong>',
      ],
      [
        'ol',
        [
          'Işık kaynakları ve parçalar yerleştirilir, ışık akmaya bırakılır.',
          'O renkte bir kristal, <strong>ışığın gerçekten ulaştığı yere</strong> konur. Bu noktada çözülmüş durum, yapısı gereği tamamlanmıştır.',
          'İstenen dokunuş sayısı kadar parçalar geriye doğru döndürülerek karıştırılır.',
        ],
      ],
      [
        'p',
        'Böylece <strong>çözümsüz bir seviye olamaz</strong>, çünkü çözümden yola çıkılmıştır. Karıştırma sırasındaki dönüşleri geri almak, tam olarak çözümdür.',
      ],

      ['h2', '“Çözümü var” yetmez'],
      [
        'p',
        'Burada dursan, çok sayıda kötü bulmaca çıkar; çünkü arada çözümü olan ama <strong>birden fazla</strong> çözümü olan tahtalar da girer. İki çözümle mantık seçenekleri elemene izin vermez ve sonunda parçaları rastgele döndürerek doğruyu bulursun.',
      ],
      [
        'p',
        'Bu yüzden her aday kapsamlı bir kontrolden geçer. Dönebilen parçaların <strong>tüm kombinasyonları</strong> denenir ve kaç tane çözülmüş durum olduğu sayılır. Tam olarak 1 değilse aday elenir.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // her parçanın dönüş durumu sayısını çarp
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // state'i her parçanın dönüş değerine aç ve
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Durum uzayı 200.000\'i aşarsa sayım bırakılır ve <strong>o aday da elenir.</strong> Hiçbir şey “muhtemelen tektir” diyerek geçemez. Kanıtlanamayan bir tahta yayımlanmaz.',
      ],
      [
        'p',
        'Bu kontrolün beklemediğim bir yan etkisi oldu: <strong>hiçbir şey yapmayan parçaları kendiliğinden eliyor.</strong> Işığın ulaşmadığı bir parça, nasıl çevrilirse çevrilsin aynı sonucu verir. O zaman çözülmüş durumlar, onun dönüş sayısıyla çarpılır, 2 ya da daha fazla çözüm oluşur ve tahta elenir. Ekranda görünen tüm döndürülebilir parçalar, istisnasız, kullanılır.',
      ],

      ['h2', 'En az dokunuş sayısı bir tahmin değildir'],
      [
        'p',
        'Her seviye bir en az dokunuş sayısı gösterir. Bu sayı içinde çözersen “Perfect” (kusursuz) alırsın. Bu değer yaklaşık bir hedef değil, <strong>gerçek asgari sayıdır</strong>.',
      ],
      [
        'p',
        'Burada çözümün tek olması yeniden işe yarar. Yalnızca bir çözüm varsa, “her parçanın çözüme ulaşmak için kaç dönüş daha gerektiği”nin toplamı tam olarak en az dokunuş sayısıdır. Bu yüzden üreteç bu sayıyı <em>tahmin etmek</em> zorunda değildir: onu <strong>belirleyebilir</strong>. Bir hedef seçip tam o kadar geriye doğru döndürmek yeter.',
      ],
      [
        'p',
        'Sonra belirlenen değerin doğru olup olmadığı <strong>bağımsız olarak kontrol edilir</strong>. Karıştırılmış tahta, genişlik öncelikli aramayla sıfırdan çözülür ve bulunan en kısa uzunluk belirlenen değerden farklıysa aday elenir. Üreteçte bir hata varsa burada ortaya çıkar.',
      ],

      ['h2', 'Çoğu elenir'],
      [
        'p',
        'Kanıttan geçmek, tahta eğlenceli değilse hiçbir işe yaramaz. Bu yüzden başka kalite süzgeçleri de var. Fazla kolay olan tahtalar, baştan çözülmüş başlayanlar, kristali az olanlar, ışığın hiç yön değiştirmediği tahtalar ve bölümün öğretmek istediği olayın (dispersiyon, renk karışımı) gerçekleşmediği tahtalar elenir.',
      ],
      [
        'p',
        'Geçme oranı düşüktür. Son bölümlerde daha çok parça vardır, ışığın geçebileceği boş kareler azalır ve kristalleri yerleştirmek denemelerin çoğunu tüketir. <strong>6. bölümün 45 tahtasını doldurmak yaklaşık bir milyon deneme gerektirir.</strong> Bu, her sürümün hazırlığında bir kez çalışan bir betiktir; bu yüzden süreden çok sonuç önemlidir.',
      ],
      [
        'p',
        'Üreteç, her süzgecin kaç adayı elediğini sayar ve gösterir; çünkü her bölümün ayarını düzenlemek için tek dayanak budur.',
      ],

      ['h2', 'Kanıt, yayımlanan şey üzerinde yeniden yapılır'],
      [
        'p',
        'Üretecin doğru çalışmış olması ile <strong>yayımlanan dosyanın doğru olması</strong> iki ayrı gerçektir. Bu yüzden aynı kontroller seviyelerin son verisi üzerinde tekrarlanır. Her commit\'te 240 tahta üzerinde üç şey denetlenir: çözümü olup olmadığı, çözücünün verdiği yolu izleyerek dokunmanın gerçekten çözüp çözmediği ve çözümün tam olarak bir tane olup olmadığı.',
      ],
      [
        'p',
        'Bu test eksik olduğu için bir kez kaza yaşandı. Işını, ışığı soğuran parçalardan biraz önce kesen bir <em>görüntüleme</em> iyileştirmesi, ışık parçalarının uç noktalarının artık tam sayı olmamasına yol açtı; üretecin süzgeci ise “ışık buraya ulaştı mı?” kararını uç noktanın tam sayı olup olmamasına göre veriyordu. O andan itibaren duvarlı tüm seviyeler elendi. Yine de bütün testler yeşil kalıyordu, <strong>çünkü yalnızca commit\'e kaydedilmiş sonuçları denetliyorlardı, üretim kurallarını değil.</strong>',
      ],
      [
        'p',
        'Bugün ışığın ulaşıp ulaşmadığına uç noktanın koordinatlarıyla değil, <strong>konumu ve yayılma yönüyle</strong> karar veriliyor. Görüntülemenin ışını ne kadar kısaltması artık önemli değil.',
      ],

      ['h2', 'Sonuç'],
      [
        'p',
        '6 bölümde 240 tahta. Ortalama en az dokunuş sayısı bölümden bölüme tekdüze artar.',
      ],
      [
        'table',
        [
          ['Bölüm', 'Tahta sayısı', 'En az dokunuş', 'Ortalama'],
          ['I “Reflect” (yansıma)', '14', '1–4', '2,6'],
          ['II “Split” (bölme)', '32', '1–6', '3,7'],
          ['III “Disperse” (dispersiyon)', '44', '1–8', '5,1'],
          ['IV “Mix” (karışım)', '52', '1–8', '5,7'],
          ['V “Refine” (süzme)', '53', '1–11', '7,2'],
          ['VI “Converge” (yakınsama)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Oynayan biri için tüm bunlar tek bir anlama gelir: <strong>takıldıysan her zaman bir sebep vardır.</strong> Hiçbir tahta şansla çözülmez ve gösterilen dokunuş sayısına gerçekten ulaşılabilir. Çözemediğin bir tahta varsa bu bir hata değil, henüz görmediğin bir mantıktır.',
      ],
    ],
  },
  'zh-Hant': {
    title: '我沒有手工設計謎題關卡',
    desc: 'PRISM 的關卡是從正確答案倒推產生的。每一關都先用窮舉搜尋證明答案恰好只有一個才會發布，顯示的最少點擊數也是用廣度優先搜尋求出的真實最小值。',
    lead: '做解謎遊戲，最費工夫的不是擺關卡，而是<strong>確認這一關真的能解</strong>。240 關，已經不是靠人工能核對的規模。所以我把順序倒了過來。',
    dateLabel: '2026年9月22日',
    update: '補記（2026年11月12日）：1.5 版新增第七章「Polarize」（偏振）60 關，現在共有 300 關。新關卡也經過同一個產生器和同樣的檢查。下文是最初製作 240 關時的紀錄。',
    body: [
      ['h2', '問題：手工設計的關卡無法驗證'],
      [
        'p',
        'PRISM 只有一條規則。點一下零件，它旋轉 90 度，光線立即尋找新的路徑。讓所有水晶同時照到恰好要求的顏色，這一關就過了。',
      ],
      [
        'p',
        '規則簡單，並不代表關卡好設計。把零件擺好後，要人工確認「這關到底能不能解」，最後只能自己去解；解不出來時，也沒辦法分辨它是<em>很難的關卡</em>還是<em>根本無解的關卡</em>。240 關不可能這樣做出來。',
      ],

      ['h2', '倒過來：從答案出發'],
      [
        'p',
        '我用的是旋轉類謎題產生器的標準做法。不是先擺關卡再找答案，而是<strong>先造出答案，再把它打亂。</strong>',
      ],
      [
        'ol',
        [
          '放置光源和零件，讓光跑一遍。',
          '在光<strong>實際到達的位置</strong>放上同色的水晶。此刻，正確狀態在構造上就已經成立。',
          '依目標點擊數反向旋轉，把它打亂。',
        ],
      ],
      [
        'p',
        '這樣一來，<strong>不可能存在無解的關卡</strong>，因為它是從答案出發的。把打亂的旋轉還原回去，就是答案。',
      ],

      ['h2', '「能解」還不夠'],
      [
        'p',
        '到這裡就停手，會產出一大堆糟糕的謎題。因為其中會混進能解、但<strong>答案不只一個</strong>的關卡。有兩個答案時，就無法靠邏輯排除，隨手亂轉也可能碰巧解開。',
      ],
      [
        'p',
        '所以對每個候選都做窮舉。把可旋轉零件的<strong>所有組合</strong>都產生出來，數一數其中有幾個是過關狀態。不是恰好 1 個，就丟掉這個候選。',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // 乘上每個零件的旋轉狀態數
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // 把 state 展開成各零件的旋轉值並填入
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        '狀態空間超過 20 萬就放棄計數，<strong>這個候選也丟掉。</strong>不會以「大概是唯一的」為理由放行。沒能證明的關卡不發布。',
      ],
      [
        'p',
        '這項檢查還有一個意料之外的副作用：<strong>閒置的零件會被自動篩掉。</strong>光照不到的零件，怎麼轉結果都一樣。於是過關狀態會按這個零件的旋轉數成倍計入，解的個數變成 2 個以上，關卡被淘汰。螢幕上的每個可旋轉零件一定都會用到。',
      ],

      ['h2', '最少點擊數不是估算'],
      [
        'p',
        '每一關都會顯示最少點擊數，在這個次數以內解開就是「Perfect」（完美）。這個值不是大致訂下的目標，而是<strong>真實的最小值</strong>。',
      ],
      [
        'p',
        '答案唯一這一點在這裡又派上用場。答案只有一個時，「每個零件還要轉幾次才能到達答案」的總和就是最少點擊數。所以產生器不需要<em>估算</em>最少點擊數，而是可以<strong>指定</strong>它：訂好目標值，反向轉那麼多次就行。',
      ],
      [
        'p',
        '然後<strong>再獨立確認一遍</strong>這個指定是否正確。用廣度優先搜尋把打亂後的關卡從頭解一遍，如果得到的最短長度和指定值不同，就丟掉這個候選。產生器有 bug 的話，會在這裡被抓到。',
      ],

      ['h2', '大部分都被丟掉了'],
      [
        'p',
        '就算通過了證明，不好玩也沒有用。所以後面還有品質關卡：太簡單的、一開始就已經解開的、水晶太少的、光一次都沒轉彎的、這一章想教的現象（色散、混色）實際上沒有發生的，全部淘汰。',
      ],
      [
        'p',
        '通過率很低。零件變多的後幾章裡，供光通過的空格變得稀少，水晶的擺放吃掉了大部分嘗試。<strong>填滿第六章的 45 關，需要百萬次等級的嘗試。</strong>這是準備發布時只跑一次的腳本，結果比耗時更重要。',
      ],
      [
        'p',
        '每道品質關卡淘汰了多少候選，都會彙總輸出。因為調整章節參數的依據只有這個。',
      ],

      ['h2', '在發布的成品上再證明一次'],
      [
        'p',
        '產生器運作正確，和<strong>實際發出去的檔案是正確的</strong>，是兩回事。所以同樣的檢查會對最終的關卡資料再跑一遍。每次 commit，都對全部 240 關確認三件事：能不能解；照求解器給出的路徑點一下，是否真的過關；以及解是否恰好只有一個。',
      ],
      [
        'p',
        '曾經因為沒有這項測試出過一次事故。一次<em>渲染</em>上的改進讓光束在吸收零件前稍早截斷，結果光線段的端點變成了非整數；而產生器的品質關卡正是用端點是否為整數來判斷「光有沒有到達這裡」。從那一刻起，所有帶牆的關卡都會被淘汰。可是測試依然全是綠燈。<strong>因為測試只驗證了已 commit 的產出，沒有驗證產生規則。</strong>',
      ],
      [
        'p',
        '現在判斷是否到達，不再看端點座標，而是看<strong>位置和前進方向</strong>。渲染把光束截得多短，結果都不會變。',
      ],

      ['h2', '結果'],
      [
        'p',
        '6 個章節，共 240 關。平均最少點擊數逐章單調遞增。',
      ],
      [
        'table',
        [
          ['章節', '關卡數', '最少點擊數', '平均'],
          ['I 「Reflect」（反射）', '14', '1–4', '2.6'],
          ['II 「Split」（分光）', '32', '1–6', '3.7'],
          ['III 「Disperse」（色散）', '44', '1–8', '5.1'],
          ['IV 「Mix」（混色）', '52', '1–8', '5.7'],
          ['V 「Refine」（濾色）', '53', '1–11', '7.2'],
          ['VI 「Converge」（匯聚）', '45', '2–11', '8.3'],
        ],
      ],
      [
        'p',
        '對玩家來說，這些歸結為一句話：<strong>卡住了，就一定有原因。</strong>沒有靠運氣解開的關卡，顯示的點擊數也是真正能達到的值。如果有解不開的關卡，那不是 bug，而是還沒看出來的邏輯。',
      ],
    ],
  },
  th: {
    title: 'ด่านปริศนาไม่ได้ทำด้วยมือ',
    desc: 'ด่านของ PRISM สร้างย้อนกลับจากคำตอบ ทุกกระดานจะถูกปล่อยออกมาก็ต่อเมื่อการค้นหาแบบครบทุกกรณีพิสูจน์แล้วว่ามีคำตอบเพียงหนึ่งเดียว และจำนวนครั้งที่แตะน้อยที่สุดซึ่งแสดงในเกมก็เป็นค่าต่ำสุดจริงที่คำนวณด้วยการค้นหาแบบกว้างก่อน',
    lead: 'ส่วนที่แพงที่สุดของการทำเกมปริศนาไม่ใช่การจัดกระดาน แต่คือ<strong>การยืนยันว่ากระดานนั้นแก้ได้จริง</strong> กระดาน 240 ด่านเกินกว่าที่คนจะตรวจเองไหว จึงกลับลำดับเสียใหม่',
    dateLabel: '22 กันยายน 2026',
    update: 'หมายเหตุเพิ่มเติม (12 พฤศจิกายน 2026): เวอร์ชัน 1.5 เพิ่มบทที่เจ็ด “Polarize” (การโพลาไรซ์) อีก 60 ด่าน ตอนนี้จึงมี 300 ด่าน ด่านใหม่ผ่านตัวสร้างและการตรวจแบบเดียวกัน ส่วนเนื้อหาด้านล่างเป็นบันทึกจากตอนทำ 240 ด่านแรก',
    body: [
      ['h2', 'ปัญหา: สิ่งที่ทำด้วยมือพิสูจน์ไม่ได้'],
      [
        'p',
        'กติกาของ PRISM มีข้อเดียว แตะชิ้นส่วนแล้วชิ้นส่วนจะหมุน 90 องศา และแสงจะหาเส้นทางใหม่ทันที เมื่อคริสตัลทุกก้อนได้รับสีที่ต้องการพอดีพร้อมกัน กระดานก็ผ่านด่าน',
      ],
      [
        'p',
        'กติกาที่เรียบง่ายไม่ได้ทำให้การสร้างกระดานง่ายตามไปด้วย การตรวจว่าการวางชิ้นส่วนชุดหนึ่ง “แก้ได้หรือเปล่า” สุดท้ายก็ต้องมีคนลงมือแก้เอง และถ้าแก้ไม่ได้ก็ไม่มีทางรู้ว่ากระดานนั้น<em>ยาก</em>หรือ<em>เป็นไปไม่ได้</em> กระดาน 240 ด่านสร้างด้วยวิธีนี้ไม่ได้',
      ],

      ['h2', 'กลับด้าน: เริ่มจากคำตอบ'],
      [
        'p',
        'ใช้วิธีมาตรฐานของตัวสร้างปริศนาแบบหมุน คือแทนที่จะจัดกระดานก่อนแล้วหาคำตอบ ให้<strong>สร้างคำตอบก่อน แล้วค่อยสลับให้ยุ่ง</strong>',
      ],
      [
        'ol',
        [
          'วางแหล่งกำเนิดแสงและชิ้นส่วน แล้วปล่อยให้แสงวิ่งไป',
          'วางคริสตัลสีนั้นไว้ใน<strong>ตำแหน่งที่แสงไปถึงจริง</strong> ณ จุดนี้ สถานะที่แก้เสร็จแล้วสมบูรณ์โดยโครงสร้างอยู่แล้ว',
          'หมุนชิ้นส่วนย้อนกลับตามจำนวนครั้งที่แตะที่ต้องการเพื่อสลับให้ยุ่ง',
        ],
      ],
      [
        'p',
        'ด้วยวิธีนี้ <strong>จึงไม่มีด่านที่ไร้คำตอบ</strong> เพราะเริ่มต้นมาจากคำตอบ การหมุนย้อนการสลับกลับไปก็คือคำตอบนั่นเอง',
      ],

      ['h2', '“แก้ได้” ยังไม่พอ'],
      [
        'p',
        'ถ้าหยุดแค่นี้ จะได้ปริศนาแย่ๆ จำนวนมาก เพราะจะมีกระดานที่แก้ได้แต่<strong>มีคำตอบมากกว่าหนึ่ง</strong>ปนเข้ามา เมื่อมีสองคำตอบ ตรรกะก็ตัดตัวเลือกออกไม่ได้ และอาจแก้ผ่านด้วยการหมุนมั่วๆ ได้',
      ],
      [
        'p',
        'ดังนั้นตัวเลือกทุกตัวต้องผ่านการค้นหาแบบครบทุกกรณี สร้าง<strong>ทุกการจัดรวม</strong>ของชิ้นส่วนที่หมุนได้ขึ้นมา แล้วนับว่าเป็นสถานะที่แก้เสร็จกี่แบบ ถ้าไม่ใช่ 1 พอดีก็ตัดทิ้ง',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // คูณด้วยจำนวนสถานะการหมุนของแต่ละชิ้นส่วน
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // กระจาย state เป็นค่าการหมุนของแต่ละชิ้นส่วนแล้วใส่ลงไป
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'ถ้าปริภูมิสถานะเกิน 200,000 จะเลิกนับ และ<strong>ตัวเลือกนั้นก็ถูกตัดทิ้งเช่นกัน</strong> จะไม่ปล่อยผ่านด้วยเหตุผลว่า “น่าจะมีคำตอบเดียว” กระดานที่พิสูจน์ไม่ได้จะไม่ถูกปล่อยออกมา',
      ],
      [
        'p',
        'การตรวจนี้มีผลข้างเคียงที่ไม่ได้คาดไว้ คือ<strong>คัดชิ้นส่วนที่ไม่มีหน้าที่ทิ้งไปเอง</strong> ชิ้นส่วนที่แสงไปไม่ถึงจะหมุนอย่างไรผลก็เหมือนเดิม สถานะที่แก้เสร็จจึงถูกนับคูณด้วยจำนวนการหมุนของชิ้นส่วนนั้น เกิดเป็น 2 คำตอบขึ้นไป และกระดานก็ถูกตัดทิ้ง ชิ้นส่วนที่หมุนได้ทุกชิ้นบนหน้าจอจึงถูกใช้งานโดยไม่มีข้อยกเว้น',
      ],

      ['h2', 'จำนวนครั้งที่แตะน้อยที่สุดไม่ใช่ค่าประมาณ'],
      [
        'p',
        'ทุกด่านแสดงจำนวนครั้งที่แตะน้อยที่สุด ถ้าแก้ได้ภายในจำนวนนี้จะได้ “Perfect” (สมบูรณ์แบบ) ค่านี้ไม่ใช่เป้าหมายคร่าวๆ แต่เป็น<strong>ค่าต่ำสุดที่แท้จริง</strong>',
      ],
      [
        'p',
        'ตรงนี้การที่คำตอบมีเพียงหนึ่งเดียวช่วยอีกครั้ง เมื่อมีคำตอบเดียว ผลรวมของ “จำนวนครั้งที่แต่ละชิ้นส่วนยังต้องหมุนเพื่อไปถึงคำตอบ” ก็คือจำนวนครั้งที่แตะน้อยที่สุดพอดี ตัวสร้างจึงไม่ต้อง<em>ประมาณ</em>ค่านี้ แต่<strong>กำหนด</strong>ได้เลย คือเลือกค่าเป้าหมาย แล้วหมุนย้อนกลับตามจำนวนนั้น',
      ],
      [
        'p',
        'จากนั้น<strong>ตรวจสอบอย่างอิสระอีกครั้ง</strong>ว่าค่าที่กำหนดถูกต้องหรือไม่ นำกระดานที่สลับแล้วมาแก้ใหม่ตั้งแต่ต้นด้วยการค้นหาแบบกว้างก่อน ถ้าความยาวสั้นที่สุดที่พบไม่ตรงกับค่าที่กำหนดก็ตัดทิ้ง ถ้าตัวสร้างมีบั๊ก จะถูกจับได้ตรงนี้',
      ],

      ['h2', 'ส่วนใหญ่ถูกตัดทิ้ง'],
      [
        'p',
        'ต่อให้ผ่านการพิสูจน์ ถ้าไม่สนุกก็ไม่มีประโยชน์ จึงมีตัวกรองคุณภาพต่อท้ายอีก กระดานที่ง่ายเกินไป กระดานที่เริ่มต้นมาก็แก้เสร็จแล้ว กระดานที่มีคริสตัลน้อยเกินไป กระดานที่แสงไม่เลี้ยวเลยสักครั้ง และกระดานที่ปรากฏการณ์ซึ่งบทนั้นต้องการสอน (การกระจายแสง การผสมสี) ไม่เกิดขึ้นจริง ล้วนถูกตัดทิ้ง',
      ],
      [
        'p',
        'อัตราที่ผ่านต่ำมาก ในบทท้ายๆ ที่มีชิ้นส่วนมากขึ้น ช่องว่างให้แสงผ่านก็หายาก และการวางคริสตัลก็กินการลองไปเกือบทั้งหมด <strong>การเติมกระดาน 45 ด่านของบทที่ 6 ต้องลองในระดับล้านครั้ง</strong> นี่เป็นสคริปต์ที่รันเพียงครั้งเดียวตอนเตรียมปล่อยเวอร์ชัน ผลลัพธ์จึงสำคัญกว่าเวลาที่ใช้',
      ],
      [
        'p',
        'ตัวกรองแต่ละตัวตัดตัวเลือกไปเท่าไรจะถูกสรุปและแสดงออกมา เพราะสิ่งเดียวที่ใช้เป็นเกณฑ์ปรับค่าของแต่ละบทก็คือตัวเลขนี้',
      ],

      ['h2', 'พิสูจน์ซ้ำบนของที่ปล่อยจริง'],
      [
        'p',
        'ตัวสร้างทำงานถูกต้องกับ<strong>ไฟล์ที่ปล่อยออกไปถูกต้อง</strong>เป็นคนละเรื่องกัน จึงนำการตรวจเดียวกันไปรันซ้ำบนข้อมูลด่านฉบับสุดท้าย ทุกครั้งที่ commit จะตรวจกระดานทั้ง 240 ด่านใน 3 เรื่อง คือ แก้ได้หรือไม่ แตะตามเส้นทางที่ตัวแก้ปริศนาให้มาแล้วผ่านด่านจริงหรือไม่ และคำตอบมีเพียงหนึ่งเดียวพอดีหรือไม่',
      ],
      [
        'p',
        'เคยเกิดอุบัติเหตุครั้งหนึ่งเพราะขาดการทดสอบนี้ การปรับปรุงด้าน<em>การแสดงผล</em>ทำให้ลำแสงถูกตัดก่อนถึงชิ้นส่วนที่ดูดกลืนแสงเล็กน้อย ผลคือจุดปลายของช่วงแสงไม่เป็นจำนวนเต็มอีกต่อไป ขณะที่ตัวกรองคุณภาพของตัวสร้างตัดสินว่า “แสงมาถึงตรงนี้หรือไม่” จากการที่จุดปลายเป็นจำนวนเต็มหรือเปล่า ตั้งแต่นั้นทุกด่านที่มีกำแพงก็ถูกตัดทิ้งหมด แต่การทดสอบทั้งหมดยังเป็นสีเขียวอยู่ <strong>เพราะตรวจเฉพาะผลที่ commit ไว้แล้ว ไม่ได้ตรวจกฎการสร้าง</strong>',
      ],
      [
        'p',
        'ปัจจุบันการตัดสินว่าแสงไปถึงหรือไม่ไม่ดูพิกัดของจุดปลายอีกต่อไป แต่ดู<strong>ตำแหน่งและทิศทางที่เคลื่อนไป</strong> การแสดงผลจะตัดลำแสงสั้นแค่ไหนก็ไม่ทำให้ผลเปลี่ยน',
      ],

      ['h2', 'ผลลัพธ์'],
      [
        'p',
        '6 บท รวม 240 ด่าน ค่าเฉลี่ยของจำนวนครั้งที่แตะน้อยที่สุดเพิ่มขึ้นอย่างสม่ำเสมอไปตามบท',
      ],
      [
        'table',
        [
          ['บท', 'จำนวนด่าน', 'จำนวนครั้งที่แตะน้อยที่สุด', 'ค่าเฉลี่ย'],
          ['I “Reflect” (สะท้อน)', '14', '1–4', '2.6'],
          ['II “Split” (แยก)', '32', '1–6', '3.7'],
          ['III “Disperse” (กระจาย)', '44', '1–8', '5.1'],
          ['IV “Mix” (ผสม)', '52', '1–8', '5.7'],
          ['V “Refine” (กรอง)', '53', '1–11', '7.2'],
          ['VI “Converge” (รวม)', '45', '2–11', '8.3'],
        ],
      ],
      [
        'p',
        'สำหรับผู้เล่น ทั้งหมดนี้สรุปได้ในประโยคเดียว: <strong>ถ้าติดอยู่ ก็ต้องมีเหตุผลเสมอ</strong> ไม่มีกระดานไหนที่ผ่านได้ด้วยโชค และจำนวนครั้งที่แตะซึ่งแสดงไว้ก็ทำได้จริง ถ้ามีกระดานที่แก้ไม่ออก นั่นไม่ใช่บั๊ก แต่เป็นตรรกะที่ยังมองไม่เห็น',
      ],
    ],
  },
  ru: {
    title: 'Уровни этой головоломки я не делал вручную',
    desc: 'Уровни PRISM создаются в обратном порядке, от решения. Поле выпускается только после того, как полный перебор докажет, что у него ровно одно решение, а показанное минимальное число нажатий – настоящий минимум, найденный поиском в ширину.',
    lead: 'Самое дорогое в создании головоломки – не расстановка поля, а <strong>проверка, что оно действительно решается</strong>. 240 полей – масштаб, с которым человек не справится. Поэтому я перевернул порядок.',
    dateLabel: '22 сентября 2026 г.',
    update: 'Дополнение (12 ноября 2026 г.): в версии 1.5 добавлена седьмая глава «Polarize» (поляризация) с 60 полями, так что теперь их 300. Новые поля прошли через тот же генератор и те же проверки. Ниже – запись о том, как создавались первые 240 полей.',
    body: [
      ['h2', 'Проблема: сделанное вручную не проверить'],
      [
        'p',
        'У PRISM одно правило. Нажмите на элемент – он повернётся на 90 градусов, и свет сразу найдёт новый путь. Если все кристаллы одновременно получают ровно тот цвет, который им нужен, поле решено.',
      ],
      [
        'p',
        'Простое правило не означает, что поля легко делать. Чтобы проверить, «решается ли» расстановка элементов, в итоге кому-то придётся решить её самому, а если решить не вышло, неизвестно, <em>трудное</em> это поле или <em>невозможное</em>. 240 полей так не сделать.',
      ],

      ['h2', 'Наоборот: начать с решения'],
      [
        'p',
        'Я использовал стандартный подход генераторов вращательных головоломок. Вместо того чтобы сначала расставить поле и искать решение, <strong>сначала строится решение, а потом его перемешивают.</strong>',
      ],
      [
        'ol',
        [
          'Расставляются источники света и элементы, свет пускается в путь.',
          'Кристалл этого цвета ставится <strong>туда, куда свет действительно дошёл</strong>. В этот момент решённое состояние по построению уже готово.',
          'Элементы поворачиваются в обратную сторону на нужное число нажатий – так поле перемешивается.',
        ],
      ],
      [
        'p',
        'Так <strong>уровня без решения быть не может</strong>, ведь он начат с решения. Откатить перемешивающие повороты – это и есть решение.',
      ],

      ['h2', '«Решается» – ещё не всё'],
      [
        'p',
        'Если остановиться здесь, получится много плохих головоломок: среди них попадутся поля, которые решаются, но <strong>решений у них больше одного</strong>. При двух решениях логикой ничего не отсечь, и можно пройти, крутя элементы наугад.',
      ],
      [
        'p',
        'Поэтому каждый кандидат проходит полный перебор. Создаются <strong>все комбинации</strong> поворачиваемых элементов, и считается, сколько среди них решённых состояний. Если их не ровно 1, кандидат отбрасывается.',
      ],
      [
        'pre',
        `let total = 1;
for (let i = 0; i < n; i++) {
  total *= radix[i];          // умножаем на число состояний поворота каждого элемента
  if (total > maxStates) return null;
}
for (let state = 0; state < total; state++) {
  // разворачиваем state в значения поворота каждого элемента и подставляем
  if (tracer.isSolved(scratch)) count++;
}`,
      ],
      [
        'p',
        'Если пространство состояний превышает 200 000, подсчёт прекращается, и <strong>этот кандидат тоже отбрасывается.</strong> Ничто не проходит на основании «вероятно, единственное». Поле, которое не удалось доказать, не выпускается.',
      ],
      [
        'p',
        'У этой проверки оказался неожиданный побочный эффект: <strong>она сама отсеивает элементы, которые ничего не делают.</strong> Элемент, до которого не доходит свет, при любом повороте даёт один и тот же результат. Тогда число решённых состояний умножается на число его поворотов, получается 2 или более решений, и поле отбрасывается. Каждый поворачиваемый элемент на экране без исключения используется.',
      ],

      ['h2', 'Минимальное число нажатий – не оценка'],
      [
        'p',
        'Каждый уровень показывает минимальное число нажатий. Если уложиться в него, вы получите «Perfect» («идеально»). Это значение – не приблизительная цель, а <strong>настоящий минимум</strong>.',
      ],
      [
        'p',
        'Здесь снова помогает единственность решения. Когда решение одно, сумма «сколько ещё поворотов нужно каждому элементу, чтобы дойти до решения» – это ровно минимальное число нажатий. Поэтому генератору не нужно <em>оценивать</em> его: он может его <strong>задать</strong>. Достаточно выбрать целевое значение и повернуть элементы назад ровно столько раз.',
      ],
      [
        'p',
        'Затем <strong>независимо проверяется</strong>, верно ли заданное значение. Перемешанное поле решается с нуля поиском в ширину, и если найденная наименьшая длина отличается от заданного значения, кандидат отбрасывается. Если в генераторе есть ошибка, она обнаружится здесь.',
      ],

      ['h2', 'Большинство отбрасывается'],
      [
        'p',
        'Даже если доказательство пройдено, без интереса от поля нет пользы. Поэтому дальше идут фильтры качества. Отбрасываются слишком лёгкие поля, поля, решённые с самого начала, поля с малым числом кристаллов, поля, где свет ни разу не повернул, и поля, где явление, которому учит глава (дисперсия, смешение цветов), на деле не происходит.',
      ],
      [
        'p',
        'Доля прошедших невелика. В поздних главах элементов больше, свободных клеток для света становится мало, и расстановка кристаллов съедает большую часть попыток. <strong>Чтобы заполнить 45 полей 6-й главы, нужен порядка миллиона попыток.</strong> Это скрипт, который запускается один раз при подготовке выпуска, поэтому результат важнее затраченного времени.',
      ],
      [
        'p',
        'Сколько кандидатов отбросил каждый фильтр качества, подсчитывается и выводится: подстраивать параметры глав больше не по чему.',
      ],

      ['h2', 'Ещё одно доказательство – на выпущенном'],
      [
        'p',
        'То, что генератор отработал правильно, и то, что <strong>выпущенный файл правилен</strong>, – разные вещи. Поэтому те же проверки повторяются на итоговых данных уровней. При каждом коммите на всех 240 полях проверяются три вещи: решается ли поле, проходится ли оно, если нажимать по пути, который выдал решатель, и ровно ли одно решение.',
      ],
      [
        'p',
        'Однажды из-за отсутствия этого теста произошла авария. Улучшение <em>отрисовки</em> стало обрезать луч чуть раньше элементов-поглотителей, и концы отрезков света перестали быть целыми числами, а фильтр качества генератора судил, «дошёл ли сюда свет», именно по тому, целые ли концы отрезка. С этого момента отбрасывались все поля со стенами. Но все тесты оставались зелёными, <strong>потому что проверяли только то, что уже зафиксировано в коммите, а не правила генерации.</strong>',
      ],
      [
        'p',
        'Теперь о том, дошёл ли свет, судят не по координатам концов, а по <strong>положению и направлению распространения</strong>. Насколько отрисовка укоротит луч, результат уже не меняет.',
      ],

      ['h2', 'Итог'],
      [
        'p',
        '240 полей в 6 главах. Среднее минимальное число нажатий растёт от главы к главе без исключений.',
      ],
      [
        'table',
        [
          ['Глава', 'Полей', 'Мин. нажатий', 'В среднем'],
          ['I «Reflect» (отражать)', '14', '1–4', '2,6'],
          ['II «Split» (делить)', '32', '1–6', '3,7'],
          ['III «Disperse» (рассеивать)', '44', '1–8', '5,1'],
          ['IV «Mix» (смешивать)', '52', '1–8', '5,7'],
          ['V «Refine» (очищать)', '53', '1–11', '7,2'],
          ['VI «Converge» (сводить)', '45', '2–11', '8,3'],
        ],
      ],
      [
        'p',
        'Для играющего всё это сводится к одному: <strong>если вы застряли, причина всегда есть.</strong> Ни одно поле не проходится наугад, а показанное число нажатий действительно достижимо. Если какое-то поле не поддаётся, это не ошибка, а логика, которую вы пока не увидели.',
      ],
    ],
  },
};

export default {
  slug: SLUG,
  date: DATE,
  updated: UPDATED,
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  type: 'TechArticle',
  sources: SOURCES,
  text: TEXT,
};
