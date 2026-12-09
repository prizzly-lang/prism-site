/**
 * 개념 페이지 4/7 「빛의 합성」(`/learn/light-mixing/`)의 한·영 문구. 틀은 prism 저장소
 * `docs/OPTICS-SITE.md` 3절, 순서는 `site.mjs`의 CONCEPTS. 확인 문제(`check`)와 게임과
 * 다른 점(`differs`)은 템플릿이 본문 뒤에 그리므로 `body`에 되풀이하지 않는다.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - `src/engine/types.ts`: 색은 빨강 1, 초록 2, 파랑 4의 비트다. 노랑=빨강+초록, 마젠타=빨강+파랑,
 *   시안=초록+파랑, 흰색=셋 모두.
 * - `src/engine/beam.ts`의 `case 'crystal'`: 결정에 닿은 빛의 색을 비트 합(OR)으로 쌓는다.
 *   결과가 결정의 목표 색과 **정확히 같을 때만** 켜진다. 모자라도, 남는 색이 섞여 들어와도 꺼진다.
 *   빛줄기끼리는 공중에서 섞이지 않고, 결정에서만 합쳐진다.
 * - 4챕터 이름은 `src/engine/levels.ts`의 CHAPTER_NAMES에서 「혼합」(영어 Mixing).
 * - 원리 그림은 `src/game/optics.ts`의 CMP_MIX(`/img/optics/<lang>-ch4.webp`).
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 빛의 삼원색은 빨강, 초록, 파랑이다. 겹치면 밝아지는 가산혼합이다.
 * - 사람 눈에는 색을 구별하는 원뿔세포가 세 종류 있다. 노랑 파장이 새로 생기는 것이 아니라,
 *   빨강과 초록이 함께 자극될 때 뇌가 노랑으로 해석한다(`optics.ts`의 ADDITIVE 설명과 같은 내용).
 * - 화면은 빨강·초록·파랑의 작은 점으로 색을 만든다.
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 한국 2022 개정 과학과 중학교 [9과10-03]에 빛의 합성이 있다. 표의 NGSS·영국 칸은 「없음」이라
 *   영어 쪽에는 대응 표준을 지어내지 않고 「표준에 이름이 없다」고 쓴다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 물감(감산혼합)의 자세한 설명(다음 개념 「색 필터」에서). 「계정」.
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 줄이지 않고 ko와 절·문단·문항을 하나씩 맞췄다. 교육과정:
 *   일본은 학습지도요령에서 光の三原色 항목을 확인하지 못해 中1「光と音」에 잇는 발전 내용으로만 썼고,
 *   중국은 八年级「光现象」의 色光三原色·色光混合에 대응시켰다. 이름은 CONCEPTS(光の混色/色光的混合).
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 LOMLOE(초등 5~6학년 Conocimiento del Medio,
 *   ESO Física y Química)와 프랑스(cycle 3 Sciences et technologie, cycle 4 「Des signaux pour observer et
 *   communiquer」의 색)에 「이어진다」 수준으로 썼다. 원리 그림은 `light-mixing-es/fr.svg`, 게임 카드는 영어판
 *   `en-ch4.webp`(카드 글이 영어임을 alt에 밝혔다). 챕터 이름은 화면 이름 「Mix」에 뜻을 붙였다.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 원리 그림은 `light-mixing-<lang>.svg`(alt = learn-diagrams.mjs의 desc),
 *   게임 카드는 es/fr처럼 영어판 `en-ch4.webp`(카드 글이 영어임을 alt에 밝힘). 교육과정은 dispersion.mjs와 같은 수준으로 썼다(BNCC 코드 없음).
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다.
 */
export default {
  slug: 'light-mixing',
  order: 4,
  chapter: 4,
  date: '2026-11-26',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 합성',
      seoTitle: '빛의 합성과 빛의 삼원색: 빨강·초록·파랑을 겹치면 | PRISM',
      subtitle: 'PRISM 4챕터 「혼합」',
      desc: '빨강, 초록, 파랑 빛을 겹치면 왜 노랑, 마젠타, 시안, 흰색이 될까요? 손전등 실험, 눈의 세 가지 원뿔세포, 화면의 색, 빛 퍼즐 PRISM 4챕터로 빛의 합성을 알아봅니다.',
      definition: '빛의 합성은 서로 다른 색의 빛을 겹쳐 새로운 색으로 보이게 하는 것으로, 빨강·초록·파랑 빛 가운데 두 가지를 겹치면 노랑·마젠타·시안이 되고 셋을 모두 겹치면 흰빛에 가깝게 보입니다.',
      level: '중학교 (초등 5~6학년은 실험으로)',
      minutes: '10분',
      materials: '손전등 3개, 빨강·초록·파랑 셀로판지(없으면 색 투명 필름), 고무줄, 흰 벽이나 흰 종이, 어두운 방.',
      curriculum: '2022 개정 과학과 중학교 「빛과 파동」의 [9과10-03]에서 빛의 합성을 다룹니다. 미국의 NGSS와 영국(잉글랜드) KS3 표준에는 이 주제의 이름이 따로 없어서, 영어권 학생에게는 색에 관한 심화 활동으로 읽으면 됩니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '손전등 세 개의 앞을 각각 빨강, 초록, 파랑 셀로판지로 막고 고무줄로 고정합니다. 어두운 방에서 세 손전등을 흰 벽에 비춥니다. 처음에는 한 번에 하나씩, 그다음에는 둘씩, 마지막에는 셋을 겹쳐 봅니다.'],
        ['ol', [
          '한 번에 한 손전등만 켭니다. 벽에 빨강, 초록, 파랑 빛 점이 하나씩 생깁니다.',
          '빨강과 초록 손전등을 같은 자리에 겹쳐 비춥니다. 어떤 색이 되는지 봅니다. 같은 방법으로 빨강과 파랑, 초록과 파랑도 해 봅니다.',
          '세 손전등을 모두 한 자리에 겹칩니다. 색이 어떻게 보이는지 봅니다. 벽에서 1m쯤 떨어져 책이나 테이프로 손전등을 받쳐 두면 빛을 한 자리에 모으기 쉽습니다. 셀로판지는 한 겹씩만 쓰고(두 겹이면 많이 어두워집니다), 완전한 흰색이 아니어도 흰색에 가깝게 보이면 성공입니다.',
        ]],
        ['note', '<strong>안전</strong>: 손전등 빛을 사람의 눈에 직접 비추지 않습니다. 레이저 포인터는 쓰지 않습니다. 셀로판지가 뜨거워지지 않도록 LED 손전등처럼 열이 적은 것을 씁니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '빨강과 초록이 겹친 곳은 <strong>노랑</strong>, 빨강과 파랑이 겹친 곳은 <strong>마젠타</strong>(자홍색), 초록과 파랑이 겹친 곳은 <strong>시안</strong>(청록색)으로 보입니다. 세 빛을 모두 겹치면 <strong>흰색</strong>에 가깝게 보입니다. 빨강·초록·파랑을 <strong>빛의 삼원색</strong>이라고 부릅니다.'],
        ['img', {
          src: '/img/learn/light-mixing-ko.svg',
          alt: '그림: 어두운 바탕에 빨강, 초록, 파랑 빛의 동그라미 셋이 겹쳐 있습니다. 빨강과 초록이 겹친 곳은 노랑, 초록과 파랑은 시안, 빨강과 파랑은 마젠타, 셋이 모두 겹친 가운데는 흰색입니다.',
          w: 640,
          h: 380,
        }],
        ['p', '이 섞임은 물감과 반대입니다. 물감은 섞을수록 어두워지지만, 빛은 겹칠수록 밝아집니다. 이렇게 빛을 더하는 섞임을 「합성」(가산혼합)이라고 합니다. 앞에서 본 <a href="/learn/dispersion/">빛의 분산</a>이 흰 빛을 색으로 나누는 일이라면, 합성은 그 색들을 다시 모아 흰빛으로 되돌리는 일입니다.'],
        ['h3', '노란 빛은 정말 노란 빛일까'],
        ['p', '벽에 생긴 노랑은 노란색 파장의 빛이 새로 생겨서가 아닙니다. 사람 눈의 망막에는 색을 구별하는 <strong>원뿔세포</strong>가 세 종류 있고, 각각 빨강, 초록, 파랑 계열 빛에 가장 잘 반응하고 그 범위는 서로 겹칩니다. 빨강 빛과 초록 빛이 함께 들어와 두 세포가 같이 자극되면, 뇌가 그 신호를 노랑으로 해석합니다. 그러니 같은 노랑으로 보여도 노란 파장 하나일 수도, 빨강과 초록의 합일 수도 있습니다.'],

        ['h2', '합성은 어디에 쓰일까'],
        ['ul', [
          '<strong>텔레비전, 휴대폰, 컴퓨터 화면</strong>: 빨강, 초록, 파랑 세 가지 작은 점의 밝기를 조절해서 모든 색을 만듭니다. 확대경으로 화면을 보면 이 점들이 보입니다.',
          '<strong>무대 조명</strong>: 빨강, 초록, 파랑 조명의 세기를 바꿔 원하는 색의 빛을 만듭니다.',
          '<strong>프린터와 물감</strong>은 다른 원리를 씁니다. 색이 빛을 흡수해 가며 어두워지는 쪽으로 섞입니다. 다음 개념 「색 필터」에서 이어집니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM은 4챕터 「혼합」에서 노랑, 마젠타, 시안 결정을 본격적으로 다룹니다. 결정에는 켜야 할 목표 색이 정해져 있습니다. 빨강 결정에는 빨강 빛이, 노랑 결정에는 <strong>빨강과 초록이 함께</strong> 닿아야 합니다.'],
        ['img', {
          src: '/img/optics/ko-ch4.webp',
          alt: 'PRISM 4챕터 「혼합」 원리 카드. 왼쪽 「탭 전」 판에서는 왼쪽 빨강 광원의 빛이 오른쪽으로 가서 노란 결정에 닿지만, 오른쪽 아래 초록 광원의 빛은 왼쪽 거울에서 아래로 꺾여 결정을 지나칩니다. 결정은 꺼져 있습니다. 오른쪽 「탭 후」 판에서는 거울을 돌려 초록 빛이 위로 올라가 같은 결정에 닿고, 노란 결정이 켜집니다. 아래에 빛의 합성 설명과 게임 규칙이 적혀 있습니다.',
          w: 680,
          h: 1052,
        }],
        ['p', '규칙은 두 가지입니다. 첫째, 빛줄기끼리는 공중에서 섞이지 않습니다. 빛이 한 결정에 닿았을 때 비로소 색이 합쳐집니다. 둘째, 결정은 합쳐진 색이 목표 색과 <strong>정확히 같을 때만</strong> 켜집니다. 노랑 결정에 빨강만 닿으면 모자라서 꺼지고, 빨강과 초록과 파랑이 모두 닿으면 흰색이 되어 노랑이 아니니 역시 꺼집니다.'],
        ['p', '그래서 4챕터는 「어느 색 빛을 어느 결정으로 보낼까」와 「이 결정에 닿으면 안 되는 색은 누가 막을까」를 함께 푸는 문제가 됩니다. 한 빛줄기를 <a href="/learn/beam-splitter/">반투명 거울</a>로 나누면 같은 색을 두 결정에 보낼 수 있어서, 앞의 개념이 함께 쓰입니다. <a href="/daily/">오늘의 빛 퍼즐</a>에도 색 결정이 자주 나옵니다. 수업에서는 탭하기 전에 「이 결정에는 어떤 색 빛이 와야 하고, 어떤 색은 오면 안 될까?」를 먼저 말해 보게 하세요.'],
      ],
      check: [
        {
          q: '빨강 빛과 초록 빛을 겹치면 어떤 색이 되고, 파랑과 초록을 겹치면 어떤 색이 될까요?',
          a: '빨강과 초록은 노랑, 초록과 파랑은 시안(청록색)이 됩니다. 빨강과 파랑은 마젠타(자홍색)가 됩니다.',
        },
        {
          q: '물감을 섞는 것과 빛을 섞는 것은 어떻게 다른가요?',
          a: '물감은 섞을수록 빛을 더 많이 흡수해서 어두워지고, 빛은 겹칠수록 밝아집니다. 그래서 빛의 삼원색을 모두 겹치면 어두운 색이 아니라 흰빛이 됩니다.',
        },
        {
          q: 'PRISM에서 노란 결정에 빨강, 초록, 파랑 빛이 모두 닿으면 켜질까요?',
          a: '켜지지 않습니다. 세 색이 합쳐지면 흰색이 되어 목표 색인 노랑과 다릅니다. 결정은 합쳐진 색이 목표 색과 정확히 같을 때만 켜집니다.',
        },
      ],
      differs: [
        '게임에는 빨강, 초록, 파랑과 그 합 네 가지(노랑, 마젠타, 시안, 흰색)만 있습니다. 실제 빛은 무한히 많은 파장과 밝기를 가집니다.',
        '게임의 색은 켜짐과 꺼짐뿐이어서 밝기를 따지지 않습니다. 실제로는 세 빛의 세기를 달리하면 주황, 분홍, 연두처럼 더 많은 색을 만들 수 있습니다.',
        '게임에서는 빛줄기끼리 공중에서 섞이지 않고 결정에서만 합쳐집니다. 실제로도 빛줄기는 공중에서 서로 섞이지 않고 그대로 지나갑니다. 다만 두 빛이 같은 벽이나 같은 눈에 닿으면 그 자리에서 합쳐진 색으로 보입니다. 게임에서는 결정이 그 자리 역할을 합니다.',
        '게임의 결정은 합쳐진 색이 정확히 같아야 켜집니다. 실제 눈은 비슷한 색을 같은 색으로 보기도 합니다.',
      ],
    },

    en: {
      title: 'Mixing colored light',
      seoTitle: 'Mixing Colored Light: How Red, Green and Blue Make White | PRISM',
      subtitle: 'PRISM chapter 4 “Mixing”',
      desc: 'Why red, green and blue light make yellow, magenta, cyan and white when they overlap: a flashlight experiment, the three cone cells in the eye, screen colors and chapter 4 of the PRISM light puzzle.',
      definition: 'Mixing colored light means overlapping lights of different colors so the eye sees a new color: overlapping two of red, green and blue light makes yellow, magenta or cyan, and all three together look white.',
      level: 'Ages 10 to 14 (the topic itself is middle school; younger students can try the experiment)',
      minutes: '10 minutes',
      materials: 'Three flashlights (torches), red, green and blue cellophane (or colored transparent film), rubber bands, a white wall or sheet of white paper, and a dark room.',
      curriculum: 'The national standards of the United States (NGSS) and England (KS3) do not name this topic on its own, so this page works as an extension activity about color. Korea’s 2022 middle school science curriculum includes it as the composition of light.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'Cover the front of each of three flashlights with red, green and blue cellophane, and hold it on with a rubber band. In a dark room, shine the three flashlights at a white wall. First try one at a time, then two at a time, and finally all three overlapping.'],
        ['ol', [
          'Turn on one flashlight at a time. You get a red, a green and a blue spot on the wall.',
          'Shine the red and green flashlights on the same spot and look at the color. Try red with blue, and green with blue, in the same way.',
          'Overlap all three flashlights on one spot and look at the color. Prop the flashlights on books or tape about a meter from the wall so the spots are easy to overlap. Use one layer of cellophane (two layers make the light much dimmer). It is a success if the spot looks close to white, even if not perfectly white.',
        ]],
        ['note', '<strong>Safety</strong>: do not shine a flashlight into anyone’s eyes. Do not use a laser pointer. Avoid flashlights whose bulbs get hot, so the cellophane cannot heat up.'],

        ['h2', 'What happened'],
        ['p', 'Where red and green overlap, you see <strong>yellow</strong>. Red and blue make <strong>magenta</strong> (a purplish pink), and green and blue make <strong>cyan</strong> (blue-green). All three together look close to <strong>white</strong>. Red, green and blue are called the <strong>primary colors of light</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-en.svg',
          alt: 'Diagram: Three circles of red, green and blue light overlap on a dark background. Where red and green overlap the light is yellow, green and blue make cyan, red and blue make magenta, and the center where all three overlap is white.',
          w: 640,
          h: 380,
        }],
        ['p', 'This is the opposite of mixing paint. Paint gets darker the more you mix it, but light gets brighter the more you overlap it. Mixing by adding light together is called additive mixing. The page on <a href="/learn/dispersion/">dispersion of light</a> showed white light splitting into colors; mixing gathers those colors back into white.'],
        ['h3', 'Is yellow light really yellow?'],
        ['p', 'The yellow on the wall is not a new yellow wavelength of light. The retina of the human eye has three kinds of <strong>cone cells</strong> for color, and they respond most to red, green and blue light. When red and green light arrive together and stimulate two kinds of cone, the brain reads the signal as yellow. So the same yellow can come from one yellow wavelength, or from red and green added together.'],

        ['h2', 'Where mixing light is used'],
        ['ul', [
          '<strong>TV, phone and computer screens</strong>: they make every color by changing the brightness of tiny red, green and blue dots. A magnifying glass held to a screen shows the dots.',
          '<strong>Stage lighting</strong>: lamps in red, green and blue are turned up and down to make light of any color.',
          '<strong>Printers and paint</strong> work differently. Colors absorb light, so mixing them gets darker. The next concept, color filters, picks this up.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'In the light puzzle PRISM, chapter 4 “Mixing” puts yellow, magenta and cyan crystals at the center. Each crystal has a target color to light up. A red crystal needs red light, and a yellow crystal needs <strong>red and green together</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'The principle card for PRISM chapter 4, Mixing. In the left board, before a tap, the red beam from the left emitter travels right to a yellow crystal, but the green beam from the lower right is bent down by a mirror and misses the crystal, so the crystal stays off. In the right board, after a tap, the mirror has turned and the green beam goes up to the same crystal, which lights up. Below are an explanation of mixing light and the game rule.',
          w: 680,
          h: 1144,
        }],
        ['p', 'There are two rules. First, beams do not mix in mid air. Colors combine only when light reaches a crystal. Second, a crystal lights up only when the combined color is <strong>exactly</strong> its target. If only red reaches a yellow crystal, there is too little, so it stays off. If red, green and blue all reach it, the result is white, not yellow, so it stays off as well.'],
        ['p', 'So chapter 4 asks two questions together: which colored beam goes to which crystal, and what stops a color from reaching a crystal that must not get it. Splitting a beam with a <a href="/learn/beam-splitter/">beam splitter</a> lets one color serve two crystals, so the earlier concept is used here too. <a href="/daily/">Today’s light puzzles</a> often include colored crystals. In class, ask students what colors a crystal needs, and which colors it must not get, before they tap anything.'],
      ],
      check: [
        {
          q: 'What color do red and green light make when they overlap, and what do green and blue make?',
          a: 'Red and green make yellow, and green and blue make cyan (blue-green). Red and blue make magenta (a purplish pink).',
        },
        {
          q: 'How is mixing light different from mixing paint?',
          a: 'Paint absorbs more light the more you mix it, so it gets darker. Light gets brighter the more you overlap it. That is why all three primary colors of light make white, not a dark color.',
        },
        {
          q: 'In PRISM, does a yellow crystal light up if red, green and blue light all reach it?',
          a: 'No. The three colors combine into white, which is different from the target yellow. A crystal lights only when the combined color is exactly its target.',
        },
      ],
      differs: [
        'The game has only red, green and blue and their combinations: yellow, magenta, cyan and white. Real light has endless wavelengths and brightnesses.',
        'Each color in the game is simply on or off, with no brightness. In reality, changing the strength of the three lights makes many more colors, such as orange, pink and lime.',
        'In the game, beams do not mix in mid air and combine only at crystals. In reality too, light beams pass through each other in mid air without mixing. The combined color appears where both lights land on the same wall or enter the same eye. In the game, the crystal plays that role.',
        'A game crystal lights only on an exact color match. A real eye can treat similar colors as the same color.',
      ],
    },

    ja: {
      title: '光の混色',
      seoTitle: '光の三原色と混色：赤・緑・青を重ねると白になるしくみ | PRISM',
      subtitle: 'PRISM 第4章「混色」',
      desc: '赤、緑、青の光を重ねると、なぜ黄、マゼンタ、シアン、白になるのでしょう？懐中電灯の実験、目の3種類の錐体細胞、画面の色、光のパズルPRISM第4章で光の混色を説明します。',
      definition: '光の混色とは、ちがう色の光を重ねて新しい色に見せることで、赤・緑・青の光のうち2つを重ねると黄・マゼンタ・シアンになり、3つすべてを重ねると白に近く見えます。',
      level: '中学生（小学校高学年は実験で）',
      minutes: '10分',
      materials: '懐中電灯3本、赤・緑・青のセロハン（なければ色つきの透明フィルム）、輪ゴム、白い壁か白い紙、暗い部屋。',
      curriculum: '中学校1年「光と音」の光の性質につながる発展的な内容です。光の三原色は、テレビやスマートフォンの画面の色のしくみとして身近に出会うテーマなので、色について考える発展活動として使えます。',
      body: [
        ['h2', '小さな実験'],
        ['p', '3本の懐中電灯の前を、それぞれ赤、緑、青のセロハンでおおって輪ゴムでとめます。暗い部屋で3本の懐中電灯を白い壁に向けます。はじめは1本ずつ、次に2本ずつ、最後に3本を重ねてみます。'],
        ['ol', [
          '懐中電灯を1本ずつつけます。壁に赤、緑、青の光の点が1つずつできます。',
          '赤と緑の懐中電灯を同じ場所に重ねて当てます。何色になるか見ます。同じようにして、赤と青、緑と青も試します。',
          '3本の懐中電灯をすべて1か所に重ねます。何色に見えるか見ます。壁から1mくらいはなれて、本やテープで懐中電灯を支えておくと、光を1か所に集めやすくなります。セロハンは1枚ずつ使い（2枚重ねるとかなり暗くなります）、真っ白でなくても白に近く見えれば成功です。',
        ]],
        ['note', '<strong>安全</strong>：懐中電灯の光を人の目に直接向けません。レーザーポインターは使いません。セロハンが熱くならないように、LEDの懐中電灯のように熱をあまり出さないものを使います。'],

        ['h2', '何が起きたのか'],
        ['p', '赤と緑が重なったところは<strong>黄</strong>、赤と青が重なったところは<strong>マゼンタ</strong>（赤むらさき）、緑と青が重なったところは<strong>シアン</strong>（青緑）に見えます。3つの光をすべて重ねると<strong>白</strong>に近く見えます。赤・緑・青を<strong>光の三原色</strong>といいます。'],
        ['img', {
          src: '/img/learn/light-mixing-ja.svg',
          alt: '図：暗い背景に赤、緑、青の光の円が3つ重なっています。赤と緑が重なったところは黄、緑と青はシアン、赤と青はマゼンタ、3つすべてが重なったまん中は白です。',
          w: 640,
          h: 380,
        }],
        ['p', 'この混ざり方は絵の具と反対です。絵の具は混ぜるほど暗くなりますが、光は重ねるほど明るくなります。このように光をたし合わせる混ざり方を「加法混色」といいます。前に見た<a href="/ja/learn/dispersion/">光の分散</a>が白い光を色に分けることだとすれば、混色はその色をもう一度集めて白い光にもどすことです。'],
        ['h3', '黄色い光は本当に黄色の光？'],
        ['p', '壁にできた黄は、黄色の波長の光が新しく生まれたわけではありません。人の目の網膜には、色を見分ける<strong>錐体細胞</strong>が3種類あり、それぞれ赤、緑、青のあたりの光にいちばんよく反応します。反応する範囲はおたがいに重なっています。赤い光と緑の光がいっしょに入って2種類の細胞が同時に刺激されると、脳はその信号を黄だと受け取ります。ですから同じ黄に見えても、黄色の波長1つのこともあれば、赤と緑をたしたものであることもあります。'],

        ['h2', '混色はどこで使われているか'],
        ['ul', [
          '<strong>テレビ、スマートフォン、パソコンの画面</strong>：赤、緑、青の3種類の小さな点の明るさを変えて、すべての色をつくります。虫めがねで画面を見ると、この点が見えます。',
          '<strong>舞台の照明</strong>：赤、緑、青の照明の強さを変えて、好きな色の光をつくります。',
          '<strong>プリンターや絵の具</strong>はちがうしくみを使います。色が光を吸収していくので、混ぜるほど暗くなる方向に混ざります。次の「色フィルター」につづきます。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMは、第4章「混色」で黄、マゼンタ、シアンの結晶を本格的にあつかいます。結晶には、灯すための目標の色が決まっています。赤の結晶には赤い光が、黄の結晶には<strong>赤と緑がいっしょに</strong>届かなければなりません。'],
        ['img', {
          src: '/img/optics/ja-ch4.webp',
          alt: 'PRISM第4章「混色」の原理カード。タップ前は左の赤い光源の光が右へ進んで黄の結晶に届きますが、右下の緑の光源の光は鏡で下へ曲がって結晶に届かず、結晶は灯っていません。タップ後は鏡が回って緑の光が上へ進み、同じ結晶に届いて黄の結晶が灯ります。下に光の混色の説明とゲームのルールが書かれています。',
          w: 680,
          h: 1060,
        }],
        ['p', 'ルールは2つです。1つ目、光どうしは空中では混ざりません。光が結晶に届いたときに、はじめて色が合わさります。2つ目、結晶は合わさった色が目標の色と<strong>ぴったり同じときだけ</strong>灯ります。黄の結晶に赤だけが届くと足りないので灯らず、赤と緑と青がすべて届くと白になって黄ではないので、やはり灯りません。'],
        ['p', 'そのため第4章は、「どの色の光をどの結晶へ送るか」と「この結晶に届いてはいけない色を何で止めるか」をいっしょに考える問題になります。1本の光を<a href="/ja/learn/beam-splitter/">ハーフミラー</a>で分ければ同じ色を2つの結晶に送れるので、前に学んだ考え方もいっしょに使います。<a href="/ja/daily/">今日のパズル</a>にも色の結晶がよく出てきます。授業では、タップする前に「この結晶にはどの色の光が来ればよくて、どの色が来てはいけないかな？」を先に言わせてみてください。'],
      ],
      check: [
        {
          q: '赤い光と緑の光を重ねると何色になるでしょう？青と緑を重ねると何色でしょう？',
          a: '赤と緑は黄、緑と青はシアン（青緑）になります。赤と青はマゼンタ（赤むらさき）になります。',
        },
        {
          q: '絵の具を混ぜることと光を混ぜることは、どうちがうでしょう？',
          a: '絵の具は混ぜるほど光を多く吸収して暗くなり、光は重ねるほど明るくなります。そのため光の三原色をすべて重ねると、暗い色ではなく白い光になります。',
        },
        {
          q: 'PRISMで黄の結晶に赤、緑、青の光がすべて届くと、灯るでしょうか？',
          a: '灯りません。3つの色が合わさると白になり、目標の色の黄とちがうからです。結晶は、合わさった色が目標の色とぴったり同じときだけ灯ります。',
        },
      ],
      differs: [
        'ゲームには赤、緑、青と、その組み合わせの4つ（黄、マゼンタ、シアン、白）しかありません。本物の光には、数えきれないほどの波長と明るさがあります。',
        'ゲームの色はついているか消えているかだけで、明るさはあつかいません。本物の光では、3つの光の強さを変えれば、だいだい、ピンク、黄緑のように、もっと多くの色をつくれます。',
        'ゲームでは光どうしは空中で混ざらず、結晶でだけ合わさります。本物の光も、空中ではおたがいに混ざらずにそのまま通りすぎます。ただ、2つの光が同じ壁や同じ目に届くと、その場所で合わさった色に見えます。ゲームでは結晶がその場所の役目をしています。',
        'ゲームの結晶は、合わさった色がぴったり同じでないと灯りません。本物の目は、似た色を同じ色と見ることもあります。',
      ],
    },

    'zh-Hans': {
      title: '色光的混合',
      seoTitle: '色光的三原色与混合：红、绿、蓝叠加变成白光图解 | PRISM',
      subtitle: 'PRISM 第 4 章“混色”',
      desc: '红、绿、蓝三种色光叠在一起，为什么会变成黄、品红、青和白？通过手电筒实验、眼睛里的三种视锥细胞、屏幕的颜色，以及光线解谜游戏 PRISM 第 4 章，了解色光的混合。',
      definition: '色光的混合是把不同颜色的光叠加在一起，使人看到新的颜色：红、绿、蓝三种色光中任意两种叠加，分别得到黄、品红、青，三种全部叠加看起来接近白光。',
      level: '初中（小学高年级可以只做实验）',
      minutes: '10 分钟',
      materials: '三个手电筒，红、绿、蓝玻璃纸（没有的话用彩色透明胶片），橡皮筋，白墙或白纸，一个暗的房间。',
      curriculum: '对应初中物理八年级“光现象”单元中色光的三原色（红、绿、蓝）和色光混合的内容。它紧接在“光的色散”之后：色散把白光分成各种色光，色光混合又把它们合成白光。',
      body: [
        ['h2', '一个小实验'],
        ['p', '把三个手电筒的前端分别用红、绿、蓝玻璃纸蒙住，用橡皮筋固定。在暗的房间里，把三个手电筒照向白墙。先一个一个地照，再两个两个地叠，最后三个一起叠。'],
        ['ol', [
          '每次只打开一个手电筒，墙上分别出现红、绿、蓝三个光斑。',
          '把红色和绿色手电筒照在同一个地方，看看变成什么颜色。用同样的方法再试红和蓝、绿和蓝。',
          '把三个手电筒都叠在同一个地方，看看是什么颜色。在离墙大约 1 米的地方，用书或胶带把手电筒架稳，光斑更容易叠在一起。玻璃纸只用一层（两层会暗很多）；即使不是纯白，看起来接近白色就算成功。',
        ]],
        ['note', '<strong>安全</strong>：不要把手电筒的光直接照向别人的眼睛。不要使用激光笔。为了不让玻璃纸变热，请用 LED 手电筒这类发热少的手电筒。'],

        ['h2', '发生了什么'],
        ['p', '红和绿重叠的地方看起来是<strong>黄色</strong>，红和蓝重叠的地方是<strong>品红色</strong>（紫红色），绿和蓝重叠的地方是<strong>青色</strong>（蓝绿色）。三种光全部重叠，看起来接近<strong>白色</strong>。红、绿、蓝叫作<strong>色光的三原色</strong>。'],
        ['img', {
          src: '/img/learn/light-mixing-zh-Hans.svg',
          alt: '图：深色背景上有红、绿、蓝三个光圈互相重叠。红和绿重叠处是黄色，绿和蓝是青色，红和蓝是品红色，三色都重叠的中间是白色。',
          w: 640,
          h: 380,
        }],
        ['p', '这种混合和颜料正好相反：颜料越混越暗，光越叠越亮。这种把光加在一起的混合叫作“色光的混合”（加色混合）。前面的<a href="/zh-Hans/learn/dispersion/">光的色散</a>是把白光分成各种颜色，色光的混合则是把这些颜色重新合成白光。'],
        ['h3', '黄光真的是黄色的光吗'],
        ['p', '墙上的黄色，并不是产生了新的黄色波长的光。人眼的视网膜上有三种分辨颜色的<strong>视锥细胞</strong>，分别对红、绿、蓝一带的光反应最强，它们的反应范围互相重叠。红光和绿光同时进入眼睛、两种细胞一起受到刺激时，大脑就把这个信号理解为黄色。所以，同样看起来是黄色，可能是单一的黄色波长，也可能是红光和绿光的叠加。'],

        ['h2', '色光混合用在哪里'],
        ['ul', [
          '<strong>电视、手机和电脑屏幕</strong>：调节红、绿、蓝三种小点的亮度，组合出所有颜色。用放大镜看屏幕，就能看到这些小点。',
          '<strong>舞台灯光</strong>：改变红、绿、蓝灯光的强弱，调出想要的颜色。',
          '<strong>打印机和颜料</strong>用的是另一种原理：颜色会吸收光，所以越混越暗。下一个概念“滤色片”会接着讲。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 在第 4 章“混色”里正式引入黄色、品红色和青色的结晶。每个结晶都有要点亮的目标颜色。红色结晶要照到红光，黄色结晶要<strong>同时照到红光和绿光</strong>。'],
        ['img', {
          src: '/img/optics/zh-Hans-ch4.webp',
          alt: 'PRISM 第 4 章“混色”原理卡片。点击前，左边红色光源的光向右照到黄色结晶，但右下方绿色光源的光在镜子处向下转，没有照到结晶，结晶没有点亮；点击后镜子转过来，绿光向上照到同一个结晶，黄色结晶点亮。下方是色光混合的说明和游戏规则。',
          w: 680,
          h: 1008,
        }],
        ['p', '规则有两条。第一，光束之间在空中不会混合，光照到结晶上时颜色才会相加。第二，只有相加后的颜色和目标颜色<strong>完全相同</strong>时，结晶才会点亮。黄色结晶只照到红光，颜色不够，不会点亮；红、绿、蓝全照到，就变成白色而不是黄色，也不会点亮。'],
        ['p', '所以第 4 章要同时想两件事：“哪种颜色的光送到哪个结晶”和“不该照到这个结晶的颜色由谁来挡住”。用<a href="/zh-Hans/learn/beam-splitter/">半透镜</a>把一束光分开，就能把同一种颜色送到两个结晶，前面学过的概念在这里也用得上。<a href="/zh-Hans/daily/">每日谜题</a>里也常有彩色结晶。上课时，可以让学生在点击前先说一说：“这个结晶需要什么颜色的光？哪些颜色不能照到它？”'],
      ],
      check: [
        {
          q: '红光和绿光叠加是什么颜色？蓝光和绿光叠加呢？',
          a: '红和绿叠加是黄色，绿和蓝叠加是青色（蓝绿色）。红和蓝叠加是品红色（紫红色）。',
        },
        {
          q: '混合颜料和混合色光有什么不同？',
          a: '颜料越混吸收的光越多，所以越来越暗；光越叠越亮。所以色光的三原色全部叠加，得到的不是暗色，而是白光。',
        },
        {
          q: '在 PRISM 里，黄色结晶同时照到红、绿、蓝三种光，会点亮吗？',
          a: '不会。三种颜色相加变成白色，和目标颜色黄色不同。只有相加后的颜色和目标颜色完全相同时，结晶才会点亮。',
        },
      ],
      differs: [
        '游戏里只有红、绿、蓝和它们的四种组合（黄、品红、青、白）。真实的光有无数种波长和亮度。',
        '游戏里的颜色只有亮和灭，不计算亮度。现实中改变三种光的强弱，可以调出橙色、粉色、黄绿色等更多颜色。',
        '游戏里光束在空中不会混合，只在结晶处相加。现实中光束在空中也不会互相混合，而是各自穿过。只是两束光照到同一面墙或进入同一只眼睛时，在那里看起来是混合后的颜色。游戏里的结晶就起这个作用。',
        '游戏里的结晶要求相加后的颜色完全相同才会点亮。真实的眼睛有时会把相近的颜色看成同一种颜色。',
      ],
    },
    es: {
      title: 'La mezcla de luces de colores',
      seoTitle: 'Mezcla aditiva de la luz y colores primarios: rojo, verde y azul | PRISM',
      subtitle: 'PRISM, capítulo 4 «Mix» (mezclar)',
      desc: '¿Por qué al superponer luz roja, verde y azul se obtiene amarillo, magenta, cian y blanco? Lo descubrimos con un experimento con linternas, los tres tipos de conos del ojo, los colores de las pantallas y el capítulo 4 del puzle de luz PRISM.',
      definition: 'La mezcla de luces (mezcla aditiva) consiste en superponer luces de colores distintos para que se vea un color nuevo: al superponer dos de las luces roja, verde y azul se obtiene amarillo, magenta o cian, y al superponer las tres se ve una luz casi blanca.',
      level: 'ESO (en 5.º y 6.º de primaria, como experimento)',
      minutes: '10 minutos',
      materials: 'Tres linternas, papel celofán rojo, verde y azul (o lámina transparente de color), gomas elásticas, una pared blanca o una hoja de papel blanco y una habitación oscura.',
      curriculum: 'En el currículo de España (LOMLOE), la luz y sus propiedades se trabajan en 5.º y 6.º de primaria, en «Conocimiento del Medio Natural, Social y Cultural», y la luz vuelve a estudiarse en «Física y Química» de 2.º y 3.º de ESO. Esta página se relaciona con esos contenidos sobre la luz y el color: el experimento sirve en primaria, y las secciones «Qué ha pasado» y «¿La luz amarilla es de verdad amarilla?» encajan en ESO como ampliación sobre la mezcla aditiva y la visión del color.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Tapa la parte delantera de tres linternas con celofán rojo, verde y azul, uno en cada una, y sujétalo con una goma elástica. En una habitación oscura, apunta las tres linternas a una pared blanca. Primero enciéndelas de una en una, después de dos en dos y, por último, superpón las tres.'],
        ['ol', [
          'Enciende una sola linterna cada vez. En la pared aparece una mancha de luz roja, una verde y una azul.',
          'Ilumina el mismo punto con la linterna roja y la verde a la vez. Mira qué color se forma. Haz lo mismo con la roja y la azul, y con la verde y la azul.',
          'Superpón las tres linternas en el mismo punto. Mira cómo se ve el color. Si colocas las linternas a 1 m de la pared, apoyadas en libros o sujetas con cinta adhesiva, te costará menos juntar la luz en un mismo punto. Usa una sola capa de celofán (con dos capas la luz se oscurece mucho). Aunque no salga un blanco perfecto, si se ve casi blanco, ¡lo has conseguido!',
        ]],
        ['note', '<strong>Seguridad</strong>: no dirijas la luz de las linternas directamente a los ojos de nadie. No uses un puntero láser. Para que el celofán no se caliente, usa linternas que den poco calor, como las de LED.'],

        ['h2', 'Qué ha pasado'],
        ['p', 'Donde se superponen el rojo y el verde se ve <strong>amarillo</strong>; donde se superponen el rojo y el azul, <strong>magenta</strong> (un rosa púrpura), y donde se superponen el verde y el azul, <strong>cian</strong> (un azul verdoso). Si superpones las tres luces, se ve casi <strong>blanco</strong>. El rojo, el verde y el azul se llaman <strong>colores primarios de la luz</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-es.svg',
          alt: 'Figura: Tres círculos de luz roja, verde y azul se superponen sobre un fondo oscuro. Donde se cruzan el rojo y el verde la luz es amarilla; el verde y el azul dan cian; el rojo y el azul dan magenta, y el centro, donde se superponen los tres, es blanco.',
          w: 640,
          h: 380,
        }],
        ['p', 'Esta mezcla es lo contrario de mezclar pinturas. Las pinturas se oscurecen cuanto más se mezclan, pero la luz se vuelve más brillante cuanto más se superpone. Esta mezcla en la que se suman luces se llama «mezcla aditiva» (síntesis aditiva). Si <a href="/es/learn/dispersion/">la dispersión de la luz</a>, que vimos antes, separa la luz blanca en colores, la mezcla aditiva vuelve a reunir esos colores para obtener luz blanca.'],
        ['h3', '¿La luz amarilla es de verdad amarilla?'],
        ['p', 'El amarillo de la pared no aparece porque se cree una luz nueva con longitud de onda amarilla. La retina del ojo humano tiene tres tipos de <strong>conos</strong>, las células que distinguen los colores; cada tipo responde mejor a la luz de la gama del rojo, del verde o del azul, y sus gamas se solapan. Cuando la luz roja y la verde llegan juntas y estimulan a la vez dos tipos de conos, el cerebro interpreta esa señal como amarillo. Así que un mismo amarillo puede ser una sola longitud de onda amarilla o la suma de rojo y verde.'],

        ['h2', '¿Dónde se usa la mezcla de luces?'],
        ['ul', [
          '<strong>Pantallas de televisión, móvil y ordenador</strong>: forman todos los colores ajustando el brillo de tres tipos de puntitos: rojos, verdes y azules. Si miras una pantalla con una lupa, puedes ver esos puntos.',
          '<strong>Iluminación de escenarios</strong>: se cambia la intensidad de focos rojos, verdes y azules para conseguir luz del color que se quiera.',
          '<strong>Las impresoras y las pinturas</strong> funcionan con otro principio. Los colores absorben luz y, al mezclarlos, el resultado se oscurece. Lo verás en el siguiente concepto, «Filtros de color».',
        ]],

        ['h2', 'Una escena del juego'],
        ['p', 'El puzle de luz PRISM, de A Driven, trabaja a fondo los cristales amarillos, magenta y cian en el capítulo 4, «Mix» (mezclar). Cada cristal tiene un color objetivo que hay que encender. Al cristal rojo le tiene que llegar luz roja, y al cristal amarillo, <strong>luz roja y verde a la vez</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Tarjeta del principio del capítulo 4 de PRISM, «Mixing» (mezcla), con el texto en inglés, como aparece en el juego. En el tablero de la izquierda, antes de tocar, el rayo rojo del emisor de la izquierda va hacia la derecha hasta un cristal amarillo, pero el rayo verde que sale de abajo a la derecha se desvía hacia abajo en un espejo y no llega al cristal, así que el cristal sigue apagado. En el tablero de la derecha, después de tocar, el espejo ha girado y el rayo verde sube hasta el mismo cristal, que se enciende. Debajo hay una explicación de la mezcla de luces y la regla del juego.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Hay dos reglas. Primera: los rayos de luz no se mezclan en el aire. Los colores solo se suman cuando la luz llega a un cristal. Segunda: un cristal solo se enciende cuando el color sumado es <strong>exactamente igual</strong> a su color objetivo. Si al cristal amarillo solo le llega luz roja, falta color y sigue apagado; si le llegan la roja, la verde y la azul, el resultado es blanco, no amarillo, así que también sigue apagado.'],
        ['p', 'Por eso, en el capítulo 4 hay que resolver a la vez dos preguntas: «¿qué luz de color mando a cada cristal?» y «¿quién bloquea los colores que no deben llegar a este cristal?». Si divides un rayo con un <a href="/es/learn/beam-splitter/">espejo semitransparente</a>, puedes mandar el mismo color a dos cristales, así que también se usa el concepto anterior. En el <a href="/es/daily/">puzle de luz del día</a> aparecen a menudo cristales de color. En clase, antes de tocar nada, pide a los alumnos que digan primero «¿qué color de luz necesita este cristal y qué colores no deben llegarle?».'],
      ],
      check: [
        {
          q: 'Si superpones luz roja y verde, ¿qué color se obtiene? ¿Y si superpones azul y verde?',
          a: 'El rojo y el verde dan amarillo, y el verde y el azul dan cian (un azul verdoso). El rojo y el azul dan magenta (un rosa púrpura).',
        },
        {
          q: '¿En qué se diferencia mezclar pinturas de mezclar luces?',
          a: 'Las pinturas absorben más luz cuanto más se mezclan, así que se oscurecen; la luz, en cambio, se vuelve más brillante cuanto más se superpone. Por eso, al superponer los tres colores primarios de la luz no se obtiene un color oscuro, sino luz blanca.',
        },
        {
          q: 'En PRISM, si a un cristal amarillo le llegan luz roja, verde y azul, ¿se enciende?',
          a: 'No se enciende. Los tres colores juntos dan blanco, que no es el amarillo del objetivo. Un cristal solo se enciende cuando el color sumado es exactamente igual a su color objetivo.',
        },
      ],
      differs: [
        'En el juego solo hay rojo, verde y azul y sus cuatro combinaciones (amarillo, magenta, cian y blanco). La luz real tiene infinitas longitudes de onda y niveles de brillo.',
        'En el juego, cada color está solo encendido o apagado, sin niveles de brillo. En la realidad, si cambias la intensidad de las tres luces puedes conseguir muchos más colores, como naranja, rosa o verde lima.',
        'En el juego, los rayos no se mezclan en el aire y solo se suman en los cristales. En la realidad, los rayos de luz tampoco se mezclan en el aire: se cruzan y siguen su camino. Pero cuando dos luces llegan a la misma pared o al mismo ojo, en ese punto se ve el color sumado. En el juego, el cristal hace el papel de ese punto.',
        'Los cristales del juego solo se encienden si el color sumado es exactamente igual. El ojo real a veces ve como iguales dos colores parecidos.',
      ],
    },

    fr: {
      title: 'La synthèse additive de la lumière',
      seoTitle: 'Synthèse additive des couleurs : rouge, vert et bleu donnent du blanc | PRISM',
      subtitle: 'PRISM, chapitre 4 « Mix » (mélanger)',
      desc: 'Pourquoi des lumières rouge, verte et bleue superposées donnent-elles du jaune, du magenta, du cyan et du blanc ? Une expérience avec des lampes de poche, les trois types de cônes de l’œil, les couleurs des écrans et le chapitre 4 du puzzle de lumière PRISM.',
      definition: 'La synthèse additive consiste à superposer des lumières de couleurs différentes pour faire voir une couleur nouvelle : en superposant deux des lumières rouge, verte et bleue, on obtient du jaune, du magenta ou du cyan, et en superposant les trois, on voit une lumière presque blanche.',
      level: 'collège (en CM2 et 6e, sous forme d’expérience)',
      minutes: '10 minutes',
      materials: 'Trois lampes de poche, du papier cellophane rouge, vert et bleu (à défaut, du film transparent coloré), des élastiques, un mur blanc ou une feuille de papier blanc et une pièce sombre.',
      curriculum: 'En France, la lumière est abordée au cycle 3 (CM1, CM2, 6e) en « Sciences et technologie » (sources de lumière, propagation rectiligne), puis au cycle 4 (5e à 3e) en physique-chimie, dans le thème « Des signaux pour observer et communiquer », qui traite notamment des couleurs. Cette page est en lien avec ce thème : l’expérience convient dès le cycle 3, et les parties « Que s’est-il passé ? » et « La lumière jaune est-elle vraiment jaune ? » prolongent au collège l’étude de la lumière et des couleurs.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Couvrez l’avant de trois lampes de poche avec du cellophane rouge, vert et bleu, une couleur par lampe, et fixez-le avec un élastique. Dans une pièce sombre, dirigez les trois lampes vers un mur blanc. Allumez-les d’abord une à une, puis deux par deux, et enfin superposez les trois.'],
        ['ol', [
          'Allumez une seule lampe à la fois. Une tache de lumière rouge, une verte et une bleue apparaissent sur le mur.',
          'Éclairez le même endroit avec la lampe rouge et la lampe verte en même temps. Regardez quelle couleur apparaît. Faites de même avec le rouge et le bleu, puis avec le vert et le bleu.',
          'Superposez les trois lampes au même endroit. Regardez la couleur obtenue. Placez les lampes à environ 1 m du mur, calées sur des livres ou fixées avec du ruban adhésif : il sera plus facile de réunir la lumière au même endroit. N’utilisez qu’une seule épaisseur de cellophane (avec deux épaisseurs, la lumière devient beaucoup plus sombre). Même si le blanc n’est pas parfait, c’est réussi s’il paraît presque blanc.',
        ]],
        ['note', '<strong>Sécurité</strong> : ne dirigez jamais la lumière d’une lampe directement vers les yeux de quelqu’un. N’utilisez pas de pointeur laser. Pour que le cellophane ne chauffe pas, utilisez des lampes qui dégagent peu de chaleur, comme les lampes à LED.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'Là où le rouge et le vert se superposent, on voit du <strong>jaune</strong> ; là où le rouge et le bleu se superposent, du <strong>magenta</strong> (un rose violacé) ; et là où le vert et le bleu se superposent, du <strong>cyan</strong> (un bleu-vert). Quand les trois lumières se superposent, on voit presque du <strong>blanc</strong>. Le rouge, le vert et le bleu sont appelés les <strong>couleurs primaires de la lumière</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-fr.svg',
          alt: 'Figure : Trois disques de lumière rouge, verte et bleue se superposent sur un fond sombre. Là où le rouge et le vert se rencontrent, la lumière est jaune ; le vert et le bleu donnent du cyan ; le rouge et le bleu donnent du magenta, et le centre, où les trois se superposent, est blanc.',
          w: 640,
          h: 380,
        }],
        ['p', 'Ce mélange est l’inverse de celui des peintures. Les peintures s’assombrissent à mesure qu’on les mélange, alors que la lumière devient plus claire à mesure qu’on la superpose. Ce mélange où l’on ajoute des lumières s’appelle la « synthèse additive ». Si <a href="/fr/learn/dispersion/">la dispersion de la lumière</a>, vue plus haut, sépare la lumière blanche en couleurs, la synthèse additive rassemble ces couleurs pour retrouver la lumière blanche.'],
        ['h3', 'La lumière jaune est-elle vraiment jaune ?'],
        ['p', 'Le jaune sur le mur n’apparaît pas parce qu’une nouvelle lumière de longueur d’onde jaune serait créée. La rétine de l’œil humain possède trois types de <strong>cônes</strong>, les cellules qui distinguent les couleurs ; chacun réagit le mieux aux lumières de la gamme du rouge, du vert ou du bleu, et leurs gammes se chevauchent. Quand de la lumière rouge et de la lumière verte arrivent ensemble et stimulent à la fois deux types de cônes, le cerveau interprète ce signal comme du jaune. Un même jaune peut donc être une seule longueur d’onde jaune, ou la somme du rouge et du vert.'],

        ['h2', 'Où utilise-t-on la synthèse additive ?'],
        ['ul', [
          '<strong>Écrans de télévision, de téléphone et d’ordinateur</strong> : ils fabriquent toutes les couleurs en réglant la luminosité de trois sortes de petits points, rouges, verts et bleus. En regardant un écran à la loupe, on voit ces points.',
          '<strong>Éclairage de scène</strong> : on fait varier l’intensité de projecteurs rouges, verts et bleus pour obtenir une lumière de la couleur voulue.',
          '<strong>Les imprimantes et les peintures</strong> fonctionnent selon un autre principe. Les couleurs absorbent la lumière, et leur mélange s’assombrit. La suite au concept suivant, « Filtres colorés ».',
        ]],

        ['h2', 'Une scène du jeu'],
        ['p', 'Le puzzle de lumière PRISM, d’A Driven, fait travailler en profondeur les cristaux jaunes, magenta et cyan au chapitre 4, « Mix » (mélanger). Chaque cristal a une couleur cible à allumer. Un cristal rouge doit recevoir de la lumière rouge, et un cristal jaune doit recevoir <strong>de la lumière rouge et verte à la fois</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Carte du principe du chapitre 4 de PRISM, « Mixing » (mélange), avec le texte en anglais, tel qu’il apparaît dans le jeu. Sur le plateau de gauche, avant de toucher, le faisceau rouge de l’émetteur de gauche va vers la droite jusqu’à un cristal jaune, mais le faisceau vert venu d’en bas à droite est dévié vers le bas par un miroir et manque le cristal, qui reste éteint. Sur le plateau de droite, après avoir touché, le miroir a tourné et le faisceau vert monte jusqu’au même cristal, qui s’allume. En dessous figurent une explication de la synthèse additive et la règle du jeu.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Il y a deux règles. Premièrement, les faisceaux ne se mélangent pas dans l’air. Les couleurs ne s’additionnent que lorsque la lumière atteint un cristal. Deuxièmement, un cristal ne s’allume que si la couleur obtenue est <strong>exactement identique</strong> à sa couleur cible. Si seul le rouge atteint un cristal jaune, il manque une couleur et le cristal reste éteint ; si le rouge, le vert et le bleu l’atteignent tous, on obtient du blanc, qui n’est pas du jaune, et il reste éteint lui aussi.'],
        ['p', 'Le chapitre 4 demande donc de résoudre ensemble deux questions : « quelle lumière colorée envoyer vers quel cristal ? » et « qui bloque les couleurs qui ne doivent pas atteindre ce cristal ? ». En divisant un faisceau avec un <a href="/fr/learn/beam-splitter/">miroir semi-réfléchissant</a>, on peut envoyer la même couleur vers deux cristaux : la notion précédente sert donc aussi ici. Le <a href="/fr/daily/">puzzle de lumière du jour</a> contient souvent des cristaux colorés. En classe, avant de toucher quoi que ce soit, demandez d’abord aux élèves de dire « de quelle couleur de lumière ce cristal a-t-il besoin, et quelles couleurs ne doivent pas l’atteindre ? ».'],
      ],
      check: [
        {
          q: 'Quelle couleur obtient-on en superposant de la lumière rouge et de la lumière verte ? Et en superposant du bleu et du vert ?',
          a: 'Le rouge et le vert donnent du jaune, et le vert et le bleu donnent du cyan (un bleu-vert). Le rouge et le bleu donnent du magenta (un rose violacé).',
        },
        {
          q: 'Quelle différence y a-t-il entre mélanger des peintures et mélanger des lumières ?',
          a: 'Plus on mélange des peintures, plus elles absorbent de lumière et s’assombrissent ; plus on superpose des lumières, plus elles deviennent claires. C’est pourquoi, en superposant les trois couleurs primaires de la lumière, on n’obtient pas une couleur sombre, mais de la lumière blanche.',
        },
        {
          q: 'Dans PRISM, un cristal jaune s’allume-t-il si les lumières rouge, verte et bleue l’atteignent toutes ?',
          a: 'Non. Les trois couleurs réunies donnent du blanc, qui est différent du jaune visé. Un cristal ne s’allume que si la couleur obtenue est exactement identique à sa couleur cible.',
        },
      ],
      differs: [
        'Le jeu ne connaît que le rouge, le vert et le bleu et leurs quatre combinaisons (jaune, magenta, cyan et blanc). La lumière réelle possède une infinité de longueurs d’onde et de luminosités.',
        'Dans le jeu, chaque couleur est seulement allumée ou éteinte, sans notion de luminosité. En réalité, en faisant varier l’intensité des trois lumières, on peut obtenir bien d’autres couleurs, comme l’orange, le rose ou le vert pomme.',
        'Dans le jeu, les faisceaux ne se mélangent pas dans l’air et ne s’additionnent que dans les cristaux. En réalité aussi, les faisceaux lumineux ne se mélangent pas dans l’air : ils se croisent et poursuivent leur chemin. Mais quand deux lumières arrivent sur le même mur ou dans le même œil, on y voit la couleur obtenue par leur somme. Dans le jeu, c’est le cristal qui joue ce rôle.',
        'Les cristaux du jeu ne s’allument que si la couleur obtenue est exactement identique. Un œil réel voit parfois deux couleurs proches comme une seule et même couleur.',
      ],
    },

    id: {
      title: 'Pencampuran cahaya berwarna',
      seoTitle: 'Pencampuran cahaya dan warna primer cahaya: merah, hijau, dan biru | PRISM',
      subtitle: 'PRISM, bab 4 “Mix” (mencampur)',
      desc: 'Mengapa cahaya merah, hijau, dan biru yang ditumpuk menghasilkan kuning, magenta, sian, dan putih? Kita pelajari pencampuran cahaya lewat percobaan senter, tiga jenis sel kerucut di mata, warna layar, dan bab 4 puzzle cahaya PRISM.',
      definition: 'Pencampuran cahaya (pencampuran aditif) adalah menumpuk cahaya dengan warna berbeda sehingga terlihat warna baru: jika dua dari cahaya merah, hijau, dan biru ditumpuk, hasilnya kuning, magenta, atau sian, dan jika ketiganya ditumpuk, cahayanya tampak hampir putih.',
      level: 'SMP (SD kelas 5–6 lewat percobaan)',
      minutes: '10 menit',
      materials: 'Tiga senter, kertas plastik (selofan) merah, hijau, dan biru (atau lembar plastik bening berwarna), karet gelang, dinding putih atau kertas putih, dan ruangan gelap.',
      curriculum: 'Dalam Kurikulum Merdeka di Indonesia, cahaya dan sifat-sifatnya dipelajari dalam IPA (IPAS) SD fase C (kelas 5–6), lalu cahaya dipelajari lagi dalam IPA SMP fase D (kelas 7–9). Halaman ini berkaitan dengan materi cahaya dan warna tersebut: percobaannya cocok untuk SD, dan bagian “Apa yang terjadi?” serta “Apakah cahaya kuning benar-benar kuning?” cocok untuk SMP sebagai pengayaan tentang pencampuran aditif dan penglihatan warna.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Tutup bagian depan tiga senter masing-masing dengan selofan merah, hijau, dan biru, lalu ikat dengan karet gelang. Di ruangan gelap, sorotkan ketiga senter ke dinding putih. Mula-mula nyalakan satu per satu, lalu dua-dua, dan terakhir tumpuk ketiganya.'],
        ['ol', [
          'Nyalakan satu senter saja setiap kali. Di dinding muncul satu titik cahaya merah, satu hijau, dan satu biru.',
          'Sorotkan senter merah dan hijau ke titik yang sama. Lihat warna apa yang terbentuk. Dengan cara yang sama, coba juga merah dan biru, serta hijau dan biru.',
          'Tumpuk ketiga senter di satu titik. Lihat bagaimana warnanya. Jika senter diletakkan sekitar 1 m dari dinding dan ditopang dengan buku atau selotip, cahayanya lebih mudah dikumpulkan di satu titik. Gunakan selofan satu lapis saja (dua lapis membuat cahaya jauh lebih redup). Walaupun tidak putih sempurna, kalau tampak hampir putih, kamu berhasil.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan arahkan cahaya senter langsung ke mata orang. Jangan gunakan laser pointer. Agar selofan tidak panas, gunakan senter yang tidak banyak mengeluarkan panas, seperti senter LED.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Tempat merah dan hijau bertumpuk tampak <strong>kuning</strong>, tempat merah dan biru bertumpuk tampak <strong>magenta</strong> (merah keunguan), dan tempat hijau dan biru bertumpuk tampak <strong>sian</strong> (biru kehijauan). Jika ketiga cahaya ditumpuk, warnanya tampak hampir <strong>putih</strong>. Merah, hijau, dan biru disebut <strong>warna primer cahaya</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-id.svg',
          alt: 'Gambar: Tiga lingkaran cahaya merah, hijau, dan biru saling bertumpuk di atas latar gelap. Di tempat merah dan hijau bertumpuk, cahayanya kuning; hijau dan biru menghasilkan sian; merah dan biru menghasilkan magenta; dan bagian tengah, tempat ketiganya bertumpuk, berwarna putih.',
          w: 640,
          h: 380,
        }],
        ['p', 'Pencampuran ini kebalikan dari mencampur cat. Cat makin gelap jika makin banyak dicampur, tetapi cahaya makin terang jika makin banyak ditumpuk. Pencampuran yang menjumlahkan cahaya seperti ini disebut “pencampuran aditif”. Jika <a href="/id/learn/dispersion/">dispersi cahaya</a> yang kita lihat sebelumnya menguraikan cahaya putih menjadi warna-warna, pencampuran aditif mengumpulkan kembali warna-warna itu menjadi cahaya putih.'],
        ['h3', 'Apakah cahaya kuning benar-benar kuning?'],
        ['p', 'Kuning di dinding tidak muncul karena ada cahaya baru dengan panjang gelombang kuning. Retina mata manusia memiliki tiga jenis <strong>sel kerucut</strong> yang membedakan warna; masing-masing paling peka terhadap cahaya kelompok merah, hijau, atau biru, dan rentang kepekaannya saling bertumpang tindih. Ketika cahaya merah dan hijau masuk bersama dan merangsang dua jenis sel itu sekaligus, otak menafsirkan sinyal itu sebagai kuning. Jadi, kuning yang tampak sama bisa berasal dari satu panjang gelombang kuning, bisa juga dari gabungan merah dan hijau.'],

        ['h2', 'Di mana pencampuran cahaya digunakan?'],
        ['ul', [
          '<strong>Layar televisi, ponsel, dan komputer</strong>: membuat semua warna dengan mengatur kecerahan tiga jenis titik kecil: merah, hijau, dan biru. Jika layar dilihat dengan kaca pembesar, titik-titik itu terlihat.',
          '<strong>Lampu panggung</strong>: kekuatan lampu merah, hijau, dan biru diubah-ubah untuk menghasilkan cahaya dengan warna yang diinginkan.',
          '<strong>Printer dan cat</strong> memakai prinsip yang berbeda. Warna-warnanya menyerap cahaya, sehingga hasil campurannya makin gelap. Ini dilanjutkan di konsep berikutnya, “Filter warna”.',
        ]],

        ['h2', 'Adegan dalam game'],
        ['p', 'Puzzle cahaya PRISM buatan A Driven membahas kristal kuning, magenta, dan sian secara mendalam di bab 4, “Mix” (mencampur). Setiap kristal punya warna tujuan yang harus dinyalakan. Kristal merah harus terkena cahaya merah, dan kristal kuning harus terkena <strong>cahaya merah dan hijau sekaligus</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Kartu prinsip bab 4 PRISM, “Mixing” (pencampuran), dengan teks berbahasa Inggris seperti yang tampil di game. Di papan kiri, sebelum diketuk, berkas merah dari sumber cahaya di kiri menuju ke kanan sampai ke kristal kuning, tetapi berkas hijau dari kanan bawah dibelokkan ke bawah oleh cermin dan tidak mengenai kristal, sehingga kristal tetap padam. Di papan kanan, setelah diketuk, cermin berputar dan berkas hijau naik sampai ke kristal yang sama, yang kemudian menyala. Di bawahnya ada penjelasan tentang pencampuran cahaya dan aturan game.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Ada dua aturan. Pertama, berkas-berkas cahaya tidak bercampur di udara. Warna baru dijumlahkan ketika cahaya mengenai sebuah kristal. Kedua, kristal hanya menyala jika warna gabungannya <strong>tepat sama</strong> dengan warna tujuannya. Jika kristal kuning hanya terkena cahaya merah, warnanya kurang sehingga kristal tetap padam; jika terkena merah, hijau, dan biru sekaligus, hasilnya putih, bukan kuning, sehingga kristal juga tetap padam.'],
        ['p', 'Karena itu, di bab 4 kamu harus memecahkan dua pertanyaan sekaligus: “cahaya warna apa yang dikirim ke kristal mana?” dan “siapa yang menghalangi warna yang tidak boleh sampai ke kristal ini?”. Jika satu berkas cahaya dibagi dengan <a href="/id/learn/beam-splitter/">cermin setengah tembus</a>, warna yang sama bisa dikirim ke dua kristal, jadi konsep sebelumnya juga terpakai. Di <a href="/id/daily/">puzzle cahaya hari ini</a> juga sering muncul kristal berwarna. Di kelas, sebelum mengetuk apa pun, minta siswa mengatakan dulu “kristal ini perlu cahaya warna apa, dan warna apa yang tidak boleh sampai ke sini?”.'],
      ],
      check: [
        {
          q: 'Jika cahaya merah dan hijau ditumpuk, warna apa yang terbentuk? Bagaimana jika biru dan hijau ditumpuk?',
          a: 'Merah dan hijau menjadi kuning, dan hijau dan biru menjadi sian (biru kehijauan). Merah dan biru menjadi magenta (merah keunguan).',
        },
        {
          q: 'Apa bedanya mencampur cat dengan mencampur cahaya?',
          a: 'Cat makin banyak menyerap cahaya jika makin banyak dicampur sehingga makin gelap, sedangkan cahaya makin terang jika makin banyak ditumpuk. Karena itu, jika ketiga warna primer cahaya ditumpuk, hasilnya bukan warna gelap, melainkan cahaya putih.',
        },
        {
          q: 'Di PRISM, apakah kristal kuning menyala jika terkena cahaya merah, hijau, dan biru sekaligus?',
          a: 'Tidak menyala. Ketiga warna itu jika digabung menjadi putih, yang berbeda dari warna tujuannya, yaitu kuning. Kristal hanya menyala jika warna gabungannya tepat sama dengan warna tujuannya.',
        },
      ],
      differs: [
        'Dalam game hanya ada merah, hijau, dan biru serta empat gabungannya (kuning, magenta, sian, dan putih). Cahaya sungguhan memiliki panjang gelombang dan tingkat kecerahan yang tak terhingga banyaknya.',
        'Dalam game, setiap warna hanya menyala atau padam, tanpa tingkat kecerahan. Dalam kenyataan, jika kekuatan ketiga cahaya diubah-ubah, kamu bisa membuat jauh lebih banyak warna, seperti jingga, merah muda, atau hijau muda.',
        'Dalam game, berkas cahaya tidak bercampur di udara dan hanya dijumlahkan di kristal. Dalam kenyataan pun, berkas cahaya tidak bercampur di udara: berkas-berkas itu saling bersilangan dan terus melaju. Namun, jika dua cahaya mengenai dinding yang sama atau mata yang sama, di tempat itu terlihat warna gabungannya. Dalam game, kristallah yang berperan sebagai tempat itu.',
        'Kristal dalam game hanya menyala jika warna gabungannya tepat sama. Mata sungguhan kadang melihat dua warna yang mirip sebagai warna yang sama.',
      ],
    },

    de: {
      title: 'Die Mischung von farbigem Licht',
      seoTitle: 'Additive Farbmischung und Grundfarben des Lichts: Rot, Grün und Blau | PRISM',
      subtitle: 'PRISM, Kapitel 4 „Mix“ (mischen)',
      desc: 'Warum ergeben rotes, grünes und blaues Licht übereinander Gelb, Magenta, Cyan und Weiß? Wir finden es heraus mit einem Taschenlampen-Versuch, den drei Arten von Zapfen im Auge, den Farben von Bildschirmen und Kapitel 4 des Lichtpuzzles PRISM.',
      definition: 'Bei der Mischung von farbigem Licht (additive Farbmischung) werden Lichter verschiedener Farben überlagert, sodass eine neue Farbe zu sehen ist: Überlagert man zwei der Lichter Rot, Grün und Blau, entsteht Gelb, Magenta oder Cyan, und alle drei zusammen sehen fast weiß aus.',
      level: 'Sekundarstufe I (in Klasse 5 und 6 als Versuch)',
      minutes: '10 Minuten',
      materials: 'Drei Taschenlampen, rote, grüne und blaue Transparentfolie (Zellophan), Gummibänder, eine weiße Wand oder ein Blatt weißes Papier und ein dunkler Raum.',
      curriculum: 'In Deutschland regelt jedes Bundesland seine Lehrpläne selbst, die Inhalte unterscheiden sich daher. Licht und seine Eigenschaften kommen meist schon im Sachunterricht der Grundschule vor, und in der Sekundarstufe I wird Licht im Physikunterricht im Bereich Optik wieder behandelt, oft auch mit Farben. Diese Seite steht in Verbindung mit diesen Inhalten zu Licht und Farbe: Der Versuch passt schon für jüngere Kinder, und die Abschnitte „Was ist passiert?“ und „Ist gelbes Licht wirklich gelb?“ eignen sich in der Sekundarstufe I als Vertiefung zur additiven Farbmischung und zum Farbensehen.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Decke die Vorderseite von drei Taschenlampen mit roter, grüner und blauer Folie ab, auf jede eine Farbe, und halte sie mit einem Gummiband fest. Richte die drei Taschenlampen in einem dunklen Raum auf eine weiße Wand. Schalte sie zuerst einzeln ein, dann zu zweit und zum Schluss alle drei übereinander.'],
        ['ol', [
          'Schalte immer nur eine Taschenlampe ein. An der Wand erscheint ein roter, ein grüner und ein blauer Lichtfleck.',
          'Leuchte mit der roten und der grünen Taschenlampe auf dieselbe Stelle. Schau, welche Farbe entsteht. Mach dasselbe mit Rot und Blau und mit Grün und Blau.',
          'Überlagere alle drei Taschenlampen an derselben Stelle. Schau, wie die Farbe aussieht. Wenn du die Taschenlampen etwa 1 m vor der Wand auf Bücher legst oder mit Klebeband festmachst, lässt sich das Licht leichter an einer Stelle zusammenbringen. Nimm nur eine Lage Folie (mit zwei Lagen wird das Licht viel dunkler). Auch wenn es kein perfektes Weiß wird: Sieht es fast weiß aus, hat es geklappt.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Leuchte niemandem mit der Taschenlampe direkt in die Augen. Benutze keinen Laserpointer. Damit die Folie nicht heiß wird, nimm Taschenlampen, die wenig Wärme abgeben, zum Beispiel LED-Lampen.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Wo sich Rot und Grün überlagern, sieht man <strong>Gelb</strong>; wo sich Rot und Blau überlagern, <strong>Magenta</strong> (ein purpurnes Rosa), und wo sich Grün und Blau überlagern, <strong>Cyan</strong> (ein grünliches Blau). Überlagerst du alle drei Lichter, sieht es fast <strong>weiß</strong> aus. Rot, Grün und Blau heißen <strong>Grundfarben des Lichts</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-de.svg',
          alt: 'Abbildung: Drei Kreise aus rotem, grünem und blauem Licht überlagern sich auf dunklem Hintergrund. Wo sich Rot und Grün überlagern, ist das Licht gelb; Grün und Blau ergeben Cyan, Rot und Blau ergeben Magenta, und die Mitte, wo sich alle drei überlagern, ist weiß.',
          w: 640,
          h: 380,
        }],
        ['p', 'Diese Mischung ist das Gegenteil vom Mischen von Malfarben. Malfarben werden umso dunkler, je mehr man sie mischt, Licht dagegen wird umso heller, je mehr man es überlagert. Diese Mischung, bei der Licht addiert wird, heißt „additive Farbmischung“. Wenn <a href="/de/learn/dispersion/">die Dispersion des Lichts</a>, die wir vorher gesehen haben, weißes Licht in Farben zerlegt, dann bringt die additive Farbmischung diese Farben wieder zu weißem Licht zusammen.'],
        ['h3', 'Ist gelbes Licht wirklich gelb?'],
        ['p', 'Das Gelb an der Wand entsteht nicht dadurch, dass neues Licht mit gelber Wellenlänge erzeugt wird. Die Netzhaut des menschlichen Auges hat drei Arten von <strong>Zapfen</strong>, die Sinneszellen, die Farben unterscheiden; jede Art reagiert am besten auf Licht aus dem roten, grünen oder blauen Bereich, und ihre Bereiche überlappen sich. Wenn rotes und grünes Licht zusammen ankommen und zwei Zapfenarten gleichzeitig reizen, deutet das Gehirn dieses Signal als Gelb. Ein gleich aussehendes Gelb kann also eine einzige gelbe Wellenlänge sein oder die Summe aus Rot und Grün.'],

        ['h2', 'Wo wird die Mischung von Licht genutzt?'],
        ['ul', [
          '<strong>Fernseher, Handy- und Computerbildschirme</strong>: Sie erzeugen alle Farben, indem sie die Helligkeit von drei Arten winziger Punkte regeln: rot, grün und blau. Schaust du mit einer Lupe auf einen Bildschirm, kannst du diese Punkte sehen.',
          '<strong>Bühnenbeleuchtung</strong>: Man verändert die Stärke roter, grüner und blauer Scheinwerfer, um Licht in der gewünschten Farbe zu bekommen.',
          '<strong>Drucker und Malfarben</strong> funktionieren nach einem anderen Prinzip. Die Farben schlucken Licht, und beim Mischen wird das Ergebnis dunkler. Das geht im nächsten Begriff, „Farbfilter“, weiter.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'Das Lichtpuzzle PRISM von A Driven beschäftigt sich in Kapitel 4, „Mix“ (mischen), ausführlich mit gelben, magentafarbenen und cyanfarbenen Kristallen. Jeder Kristall hat eine Zielfarbe, mit der er eingeschaltet werden muss. Beim roten Kristall muss rotes Licht ankommen, beim gelben Kristall <strong>rotes und grünes Licht zugleich</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Prinzip-Karte zu Kapitel 4 von PRISM, „Mixing“ (Mischung), mit englischem Text, wie sie im Spiel erscheint. Auf dem linken Spielfeld, vor dem Tippen, läuft der rote Strahl der Lichtquelle links nach rechts bis zu einem gelben Kristall, aber der grüne Strahl von rechts unten wird an einem Spiegel nach unten abgelenkt und verfehlt den Kristall, der deshalb aus bleibt. Auf dem rechten Spielfeld, nach dem Tippen, ist der Spiegel gedreht, der grüne Strahl steigt bis zum selben Kristall auf, und dieser leuchtet. Darunter stehen eine Erklärung der Lichtmischung und die Spielregel.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Es gibt zwei Regeln. Erstens: Lichtstrahlen mischen sich nicht in der Luft. Die Farben addieren sich erst, wenn das Licht auf einen Kristall trifft. Zweitens: Ein Kristall leuchtet nur, wenn die addierte Farbe <strong>genau gleich</strong> seiner Zielfarbe ist. Kommt beim gelben Kristall nur rotes Licht an, fehlt etwas, und er bleibt aus; kommen Rot, Grün und Blau an, ergibt das Weiß und nicht Gelb, also bleibt er ebenfalls aus.'],
        ['p', 'Deshalb musst du in Kapitel 4 zwei Fragen zugleich lösen: „Welches farbige Licht schicke ich zu welchem Kristall?“ und „Wer hält die Farben ab, die diesen Kristall nicht erreichen dürfen?“ Teilst du einen Strahl mit einem <a href="/de/learn/beam-splitter/">halbdurchlässigen Spiegel</a>, kannst du dieselbe Farbe zu zwei Kristallen schicken, so kommt auch der vorige Begriff zum Einsatz. Im <a href="/de/daily/">Lichtpuzzle des Tages</a> gibt es oft farbige Kristalle. Lass im Unterricht vor dem ersten Tippen zuerst sagen: „Welche Lichtfarbe braucht dieser Kristall, und welche Farben dürfen ihn nicht erreichen?“'],
      ],
      check: [
        {
          q: 'Welche Farbe entsteht, wenn du rotes und grünes Licht überlagerst? Und wenn du Blau und Grün überlagerst?',
          a: 'Rot und Grün ergeben Gelb, Grün und Blau ergeben Cyan (ein grünliches Blau). Rot und Blau ergeben Magenta (ein purpurnes Rosa).',
        },
        {
          q: 'Was ist der Unterschied zwischen dem Mischen von Malfarben und dem Mischen von Licht?',
          a: 'Malfarben schlucken umso mehr Licht, je mehr man sie mischt, und werden dunkler; Licht dagegen wird umso heller, je mehr man es überlagert. Deshalb ergeben die drei Grundfarben des Lichts übereinander keine dunkle Farbe, sondern weißes Licht.',
        },
        {
          q: 'Leuchtet in PRISM ein gelber Kristall, wenn rotes, grünes und blaues Licht ihn erreichen?',
          a: 'Nein. Die drei Farben zusammen ergeben Weiß, und das ist nicht das gelbe Ziel. Ein Kristall leuchtet nur, wenn die addierte Farbe genau gleich seiner Zielfarbe ist.',
        },
      ],
      differs: [
        'Im Spiel gibt es nur Rot, Grün und Blau und ihre vier Kombinationen (Gelb, Magenta, Cyan und Weiß). Echtes Licht hat unendlich viele Wellenlängen und Helligkeitsstufen.',
        'Im Spiel ist jede Farbe nur an oder aus, ohne Helligkeitsstufen. In Wirklichkeit kannst du durch unterschiedliche Stärke der drei Lichter viel mehr Farben erzeugen, etwa Orange, Rosa oder Hellgrün.',
        'Im Spiel mischen sich Strahlen nicht in der Luft und addieren sich nur in Kristallen. Auch in Wirklichkeit mischen sich Lichtstrahlen nicht in der Luft: Sie kreuzen sich und laufen weiter. Treffen zwei Lichter aber auf dieselbe Wand oder ins selbe Auge, sieht man an dieser Stelle die addierte Farbe. Im Spiel übernimmt der Kristall die Rolle dieser Stelle.',
        'Die Kristalle im Spiel leuchten nur, wenn die addierte Farbe genau gleich ist. Ein echtes Auge sieht zwei ähnliche Farben manchmal als dieselbe Farbe.',
      ],
    },

    'pt-BR': {
      title: 'A mistura de luzes coloridas',
      seoTitle: 'Mistura aditiva da luz e cores primárias: vermelho, verde e azul | PRISM',
      subtitle: 'PRISM, capítulo 4 “Mix” (misturar)',
      desc: 'Por que luz vermelha, verde e azul sobrepostas dão amarelo, magenta, ciano e branco? Descobrimos com um experimento com lanternas, os três tipos de cones do olho, as cores das telas e o capítulo 4 do quebra-cabeça de luz PRISM.',
      definition: 'A mistura de luzes (mistura aditiva) consiste em sobrepor luzes de cores diferentes para que se veja uma cor nova: ao sobrepor duas das luzes vermelha, verde e azul, obtém-se amarelo, magenta ou ciano, e ao sobrepor as três, vê-se uma luz quase branca.',
      level: 'anos finais do Ensino Fundamental (no 5º ano, como experimento)',
      minutes: '10 minutos',
      materials: 'Três lanternas, papel celofane vermelho, verde e azul (ou filme transparente colorido), elásticos, uma parede branca ou uma folha de papel branco e um cômodo escuro.',
      curriculum: 'No Brasil, a Base Nacional Comum Curricular (BNCC) trata da luz em Ciências do Ensino Fundamental: nos anos iniciais, com a luz e sua interação com os materiais, e nos anos finais, com a luz e as cores. Esta página se relaciona com esses conteúdos sobre luz e cor: o experimento serve para os anos iniciais, e as seções “O que aconteceu?” e “A luz amarela é amarela de verdade?” se encaixam nos anos finais como aprofundamento sobre a mistura aditiva e a visão das cores.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Cubra a frente de três lanternas com celofane vermelho, verde e azul, um em cada, e prenda com um elástico. Em um cômodo escuro, aponte as três lanternas para uma parede branca. Primeiro acenda uma de cada vez, depois de duas em duas e, por último, sobreponha as três.'],
        ['ol', [
          'Acenda uma lanterna de cada vez. Na parede aparece uma mancha de luz vermelha, uma verde e uma azul.',
          'Ilumine o mesmo ponto com a lanterna vermelha e a verde ao mesmo tempo. Veja que cor se forma. Faça o mesmo com a vermelha e a azul, e com a verde e a azul.',
          'Sobreponha as três lanternas no mesmo ponto. Veja como fica a cor. Se você colocar as lanternas a cerca de 1 m da parede, apoiadas em livros ou presas com fita adesiva, fica mais fácil juntar a luz em um só ponto. Use uma única camada de celofane (com duas camadas a luz fica muito mais fraca). Mesmo que não saia um branco perfeito, se parecer quase branco, deu certo!',
        ]],
        ['note', '<strong>Segurança</strong>: não aponte a luz das lanternas diretamente para os olhos de ninguém. Não use apontador laser. Para o celofane não esquentar, use lanternas que esquentem pouco, como as de LED.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'Onde o vermelho e o verde se sobrepõem, vê-se <strong>amarelo</strong>; onde o vermelho e o azul se sobrepõem, <strong>magenta</strong> (um rosa arroxeado); e onde o verde e o azul se sobrepõem, <strong>ciano</strong> (um azul esverdeado). Se você sobrepuser as três luzes, a cor parece quase <strong>branca</strong>. O vermelho, o verde e o azul são chamados de <strong>cores primárias da luz</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-pt-BR.svg',
          alt: 'Figura: Três círculos de luz vermelha, verde e azul se sobrepõem sobre um fundo escuro. Onde o vermelho e o verde se cruzam, a luz é amarela; o verde e o azul dão ciano; o vermelho e o azul dão magenta, e o centro, onde os três se sobrepõem, é branco.',
          w: 640,
          h: 380,
        }],
        ['p', 'Essa mistura é o contrário de misturar tintas. As tintas ficam mais escuras quanto mais são misturadas, mas a luz fica mais clara quanto mais é sobreposta. Essa mistura em que as luzes se somam se chama “mistura aditiva” (síntese aditiva). Se <a href="/pt-BR/learn/dispersion/">a dispersão da luz</a>, que vimos antes, separa a luz branca em cores, a mistura aditiva junta de novo essas cores para formar luz branca.'],
        ['h3', 'A luz amarela é amarela de verdade?'],
        ['p', 'O amarelo na parede não aparece porque surge uma luz nova com comprimento de onda amarelo. A retina do olho humano tem três tipos de <strong>cones</strong>, as células que distinguem as cores; cada tipo responde melhor à luz da faixa do vermelho, do verde ou do azul, e essas faixas se sobrepõem. Quando a luz vermelha e a verde chegam juntas e estimulam ao mesmo tempo dois tipos de cones, o cérebro interpreta esse sinal como amarelo. Assim, um mesmo amarelo pode ser um único comprimento de onda amarelo ou a soma de vermelho e verde.'],

        ['h2', 'Onde se usa a mistura de luzes?'],
        ['ul', [
          '<strong>Telas de televisão, celular e computador</strong>: formam todas as cores ajustando o brilho de três tipos de pontinhos: vermelhos, verdes e azuis. Se você olhar uma tela com uma lupa, vai ver esses pontos.',
          '<strong>Iluminação de palco</strong>: muda-se a intensidade de refletores vermelhos, verdes e azuis para conseguir luz da cor desejada.',
          '<strong>Impressoras e tintas</strong> funcionam com outro princípio. As cores absorvem luz e, ao misturá-las, o resultado fica mais escuro. Isso continua no próximo conceito, “Filtros de cor”.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'O quebra-cabeça de luz PRISM, da A Driven, trabalha a fundo os cristais amarelos, magenta e ciano no capítulo 4, “Mix” (misturar). Cada cristal tem uma cor-alvo que precisa ser acesa. Ao cristal vermelho precisa chegar luz vermelha, e ao cristal amarelo, <strong>luz vermelha e verde ao mesmo tempo</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Cartão do princípio do capítulo 4 do PRISM, “Mixing” (mistura), com o texto em inglês, como aparece no jogo. No tabuleiro da esquerda, antes de tocar, o feixe vermelho da fonte de luz da esquerda vai para a direita até um cristal amarelo, mas o feixe verde que vem de baixo à direita é desviado para baixo por um espelho e não chega ao cristal, que continua apagado. No tabuleiro da direita, depois de tocar, o espelho girou e o feixe verde sobe até o mesmo cristal, que se acende. Embaixo há uma explicação da mistura de luzes e a regra do jogo.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Há duas regras. Primeira: os feixes de luz não se misturam no ar. As cores só se somam quando a luz chega a um cristal. Segunda: um cristal só acende quando a cor somada é <strong>exatamente igual</strong> à sua cor-alvo. Se ao cristal amarelo chega só luz vermelha, falta cor e ele continua apagado; se chegam a vermelha, a verde e a azul, o resultado é branco, não amarelo, então ele também continua apagado.'],
        ['p', 'Por isso, no capítulo 4 é preciso resolver duas perguntas ao mesmo tempo: “que luz colorida mando para cada cristal?” e “quem bloqueia as cores que não podem chegar a este cristal?”. Se você dividir um feixe com um <a href="/pt-BR/learn/beam-splitter/">espelho semitransparente</a>, pode mandar a mesma cor para dois cristais, então o conceito anterior também entra em jogo. No <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a> aparecem muitas vezes cristais coloridos. Em sala de aula, antes de tocar em qualquer coisa, peça aos alunos que digam primeiro “de que cor de luz este cristal precisa e que cores não podem chegar até ele?”.'],
      ],
      check: [
        {
          q: 'Se você sobrepuser luz vermelha e verde, que cor se forma? E se sobrepuser azul e verde?',
          a: 'O vermelho e o verde dão amarelo, e o verde e o azul dão ciano (um azul esverdeado). O vermelho e o azul dão magenta (um rosa arroxeado).',
        },
        {
          q: 'Qual é a diferença entre misturar tintas e misturar luzes?',
          a: 'As tintas absorvem mais luz quanto mais são misturadas, por isso ficam mais escuras; a luz, ao contrário, fica mais clara quanto mais é sobreposta. Por isso, ao sobrepor as três cores primárias da luz, não se obtém uma cor escura, mas luz branca.',
        },
        {
          q: 'No PRISM, se luz vermelha, verde e azul chegarem a um cristal amarelo, ele acende?',
          a: 'Não acende. As três cores juntas dão branco, que é diferente do amarelo da cor-alvo. Um cristal só acende quando a cor somada é exatamente igual à sua cor-alvo.',
        },
      ],
      differs: [
        'No jogo só existem vermelho, verde e azul e suas quatro combinações (amarelo, magenta, ciano e branco). A luz real tem infinitos comprimentos de onda e níveis de brilho.',
        'No jogo, cada cor está só acesa ou apagada, sem níveis de brilho. Na realidade, se você mudar a intensidade das três luzes, pode conseguir muito mais cores, como laranja, rosa ou verde-claro.',
        'No jogo, os feixes não se misturam no ar e só se somam nos cristais. Na realidade, os feixes de luz também não se misturam no ar: eles se cruzam e seguem seu caminho. Mas, quando duas luzes chegam à mesma parede ou ao mesmo olho, nesse ponto se vê a cor somada. No jogo, o cristal faz o papel desse ponto.',
        'Os cristais do jogo só acendem se a cor somada for exatamente igual. O olho real às vezes vê duas cores parecidas como se fossem a mesma.',
      ],
    },

    vi: {
      title: 'Trộn ánh sáng màu',
      seoTitle: 'Trộn ánh sáng màu: đỏ, xanh lá và xanh dương tạo ra màu trắng thế nào | PRISM',
      subtitle: 'PRISM, chương 4 “Mix” (trộn màu)',
      desc: 'Vì sao chồng ánh sáng đỏ, xanh lá và xanh dương lên nhau lại ra màu vàng, đỏ tươi (magenta), xanh lơ (cyan) và trắng? Tìm hiểu qua thí nghiệm đèn pin, ba loại tế bào nón trong mắt, màu sắc của màn hình và chương 4 của trò chơi giải đố ánh sáng PRISM.',
      definition: 'Trộn ánh sáng màu là chồng các ánh sáng khác màu lên nhau để mắt thấy một màu mới: chồng hai trong ba ánh sáng đỏ, xanh lá, xanh dương sẽ được màu vàng, đỏ tươi (magenta) hoặc xanh lơ (cyan), còn chồng cả ba thì nhìn gần như màu trắng.',
      level: 'THCS (học sinh tiểu học lớp trên có thể làm thí nghiệm)',
      minutes: '10 phút',
      materials: 'Ba chiếc đèn pin, giấy bóng kính màu đỏ, xanh lá và xanh dương (hoặc màng nhựa trong có màu), dây thun, một bức tường trắng hoặc tờ giấy trắng và một căn phòng tối.',
      curriculum: 'Trong Chương trình Giáo dục phổ thông 2018 của Việt Nam, ánh sáng được học ở môn Khoa học (tiểu học) và môn Khoa học tự nhiên (THCS, chủ đề ánh sáng). Trang này liên quan đến nội dung về ánh sáng và màu sắc đó: phần thí nghiệm có thể dùng ở tiểu học, còn các mục “Điều gì đã xảy ra?” và “Ánh sáng vàng có thật sự là màu vàng không?” hợp với THCS như phần mở rộng về sự trộn ánh sáng và cách mắt nhìn màu.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Dùng giấy bóng kính đỏ, xanh lá và xanh dương che phía trước ba chiếc đèn pin, mỗi đèn một màu, rồi cố định bằng dây thun. Trong phòng tối, chiếu ba đèn pin vào bức tường trắng. Đầu tiên bật từng đèn một, sau đó bật hai đèn cùng lúc, cuối cùng chồng cả ba lên nhau.'],
        ['ol', [
          'Bật từng đèn pin một. Trên tường sẽ có một vệt sáng đỏ, một vệt xanh lá và một vệt xanh dương.',
          'Chiếu đèn đỏ và đèn xanh lá vào cùng một chỗ rồi xem màu tạo thành. Làm tương tự với đỏ và xanh dương, xanh lá và xanh dương.',
          'Chồng cả ba đèn pin lên cùng một chỗ rồi xem màu. Đặt đèn pin cách tường khoảng 1 m, kê trên sách hoặc dán băng dính để dễ chồng các vệt sáng. Chỉ dùng một lớp giấy bóng kính (hai lớp làm ánh sáng tối đi nhiều). Dù không ra trắng hoàn toàn, chỉ cần vệt sáng nhìn gần như trắng là thành công.',
        ]],
        ['note', '<strong>An toàn</strong>: không chiếu đèn pin thẳng vào mắt ai. Không dùng bút laser. Để giấy bóng kính không bị nóng, hãy dùng đèn pin ít tỏa nhiệt như đèn LED.'],

        ['h2', 'Điều gì đã xảy ra?'],
        ['p', 'Chỗ đỏ và xanh lá chồng lên nhau, bạn thấy màu <strong>vàng</strong>. Đỏ và xanh dương cho màu <strong>đỏ tươi (magenta)</strong> (một màu hồng pha tím), còn xanh lá và xanh dương cho màu <strong>xanh lơ (cyan)</strong> (một màu xanh dương pha xanh lá). Khi chồng cả ba, màu nhìn gần như <strong>trắng</strong>. Đỏ, xanh lá và xanh dương được gọi là <strong>ba màu cơ bản của ánh sáng</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-vi.svg',
          alt: 'Hình minh họa: Ba vòng tròn ánh sáng đỏ, xanh lá và xanh dương chồng lên nhau trên nền tối. Chỗ đỏ và xanh lá chồng lên nhau có màu vàng, xanh lá và xanh dương cho màu xanh lơ, đỏ và xanh dương cho màu đỏ tươi, còn ở giữa, nơi cả ba chồng lên nhau, là màu trắng.',
          w: 640,
          h: 380,
        }],
        ['p', 'Cách trộn này ngược với trộn màu vẽ. Màu vẽ càng trộn càng tối, còn ánh sáng càng chồng lên nhau càng sáng. Kiểu trộn cộng các ánh sáng lại với nhau này gọi là “trộn cộng” (tổng hợp cộng). Nếu <a href="/vi/learn/dispersion/">sự tán sắc ánh sáng</a> mà ta đã xem trước đó tách ánh sáng trắng thành các màu, thì trộn cộng lại gom các màu ấy về thành ánh sáng trắng.'],
        ['h3', 'Ánh sáng vàng có thật sự là màu vàng không?'],
        ['p', 'Màu vàng trên tường không phải do có một ánh sáng mới với bước sóng vàng. Võng mạc của mắt người có ba loại <strong>tế bào nón</strong>, là những tế bào phân biệt màu; mỗi loại phản ứng mạnh nhất với ánh sáng vùng đỏ, vùng xanh lá hoặc vùng xanh dương, và các vùng này chồng lấn lên nhau. Khi ánh sáng đỏ và xanh lá cùng đến và kích thích hai loại tế bào nón cùng lúc, não sẽ hiểu tín hiệu đó là màu vàng. Vì vậy, cùng một màu vàng có thể là một ánh sáng bước sóng vàng, hoặc là tổng của đỏ và xanh lá.'],

        ['h2', 'Trộn ánh sáng được dùng ở đâu?'],
        ['ul', [
          '<strong>Màn hình tivi, điện thoại và máy tính</strong>: tạo ra mọi màu bằng cách điều chỉnh độ sáng của ba loại chấm nhỏ màu đỏ, xanh lá và xanh dương. Nếu soi màn hình bằng kính lúp, bạn sẽ thấy những chấm này.',
          '<strong>Ánh sáng sân khấu</strong>: thay đổi độ sáng của các đèn đỏ, xanh lá và xanh dương để có ánh sáng đúng màu mong muốn.',
          '<strong>Máy in và màu vẽ</strong> hoạt động theo nguyên lý khác. Các màu hấp thụ ánh sáng, nên trộn lại thì tối hơn. Nội dung này được nối tiếp ở khái niệm sau, “Kính lọc màu”.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Trò chơi giải đố ánh sáng PRISM của A Driven xoay quanh các tinh thể màu vàng, đỏ tươi và xanh lơ ở chương 4, “Mix” (trộn màu). Mỗi tinh thể có một màu mục tiêu cần được thắp sáng. Tinh thể đỏ cần ánh sáng đỏ chiếu tới, còn tinh thể vàng cần <strong>ánh sáng đỏ và xanh lá cùng lúc</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Thẻ nguyên lý của chương 4 PRISM, “Mixing” (trộn màu), chữ trên thẻ bằng tiếng Anh như trong trò chơi. Ở bàn chơi bên trái, trước khi chạm, tia đỏ từ nguồn sáng bên trái đi sang phải tới một tinh thể vàng, nhưng tia xanh lá từ phía dưới bên phải bị một chiếc gương làm lệch xuống dưới và không tới tinh thể, nên tinh thể vẫn tắt. Ở bàn chơi bên phải, sau khi chạm, chiếc gương đã xoay và tia xanh lá đi lên tới cùng tinh thể đó, tinh thể sáng lên. Bên dưới là phần giải thích về trộn ánh sáng và luật chơi.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Có hai luật. Thứ nhất, các tia sáng không trộn với nhau giữa không khí. Màu chỉ được cộng lại khi ánh sáng tới tinh thể. Thứ hai, tinh thể chỉ sáng khi màu sau khi cộng <strong>đúng bằng</strong> màu mục tiêu của nó. Nếu tinh thể vàng chỉ nhận ánh sáng đỏ thì còn thiếu màu nên nó vẫn tắt; nếu nhận cả đỏ, xanh lá và xanh dương thì kết quả là trắng chứ không phải vàng, nên nó cũng vẫn tắt.'],
        ['p', 'Vì thế, ở chương 4 bạn phải giải cùng lúc hai câu hỏi: “mình gửi ánh sáng màu nào tới mỗi tinh thể?” và “cái gì chặn những màu không được tới tinh thể này?”. Nếu bạn chia một tia bằng <a href="/vi/learn/beam-splitter/">gương bán mờ (bộ tách tia)</a>, bạn có thể gửi cùng một màu tới hai tinh thể, nên khái niệm trước đó cũng được dùng lại ở đây. Trong <a href="/vi/daily/">câu đố mỗi ngày</a> thường xuất hiện các tinh thể có màu. Trên lớp, trước khi chạm vào bất cứ thứ gì, hãy yêu cầu học sinh nói trước: “tinh thể này cần ánh sáng màu nào và những màu nào không được tới nó?”.'],
      ],
      check: [
        {
          q: 'Chồng ánh sáng đỏ và xanh lá lên nhau thì được màu gì? Còn xanh dương và xanh lá thì sao?',
          a: 'Đỏ và xanh lá cho màu vàng, xanh lá và xanh dương cho màu xanh lơ (cyan, một màu xanh dương pha xanh lá). Đỏ và xanh dương cho màu đỏ tươi (magenta, một màu hồng pha tím).',
        },
        {
          q: 'Trộn ánh sáng khác trộn màu vẽ ở điểm nào?',
          a: 'Màu vẽ càng trộn càng hấp thụ nhiều ánh sáng hơn, nên càng tối. Ánh sáng thì càng chồng lên nhau càng sáng. Vì vậy chồng ba màu cơ bản của ánh sáng không được màu tối mà được ánh sáng trắng.',
        },
        {
          q: 'Trong PRISM, nếu ánh sáng đỏ, xanh lá và xanh dương cùng tới một tinh thể vàng thì nó có sáng không?',
          a: 'Không sáng. Ba màu cộng lại thành màu trắng, khác với màu vàng mục tiêu. Tinh thể chỉ sáng khi màu sau khi cộng đúng bằng màu mục tiêu của nó.',
        },
      ],
      differs: [
        'Trong trò chơi chỉ có đỏ, xanh lá, xanh dương và bốn cách kết hợp của chúng (vàng, đỏ tươi, xanh lơ và trắng). Ánh sáng thật có vô số bước sóng và mức sáng.',
        'Trong trò chơi, mỗi màu chỉ có bật hoặc tắt, không có mức sáng. Ngoài đời, nếu thay đổi cường độ của ba ánh sáng, bạn có thể tạo ra nhiều màu hơn nữa, như cam, hồng hay xanh lá nhạt.',
        'Trong trò chơi, các tia sáng không trộn với nhau giữa không khí mà chỉ cộng lại ở tinh thể. Ngoài đời, các tia sáng cũng không trộn với nhau giữa không khí: chúng đi xuyên qua nhau rồi tiếp tục đường của mình. Nhưng khi hai ánh sáng rọi vào cùng một bức tường hoặc cùng đi vào một con mắt, ở đó ta mới thấy màu đã cộng. Trong trò chơi, tinh thể đóng vai trò của chỗ đó.',
        'Tinh thể trong trò chơi chỉ sáng khi màu cộng lại đúng hoàn toàn. Mắt thật đôi khi coi hai màu gần giống nhau là cùng một màu.',
      ],
    },

    it: {
      title: 'La miscela delle luci colorate',
      seoTitle: 'Miscela delle luci colorate: come rosso, verde e blu fanno il bianco | PRISM',
      subtitle: 'PRISM, capitolo 4 “Mix” (miscelare)',
      desc: 'Perché sovrapponendo luce rossa, verde e blu si ottengono giallo, magenta, ciano e bianco? Lo scopriamo con un esperimento con le torce, i tre tipi di coni dell’occhio, i colori degli schermi e il capitolo 4 del puzzle di luce PRISM.',
      definition: 'Miscelare luci colorate significa sovrapporre luci di colori diversi in modo che l’occhio veda un colore nuovo: sovrapponendo due delle luci rossa, verde e blu si ottiene giallo, magenta o ciano, e sovrapponendole tutte e tre la luce appare quasi bianca.',
      level: 'scuola secondaria di primo grado (alla scuola primaria, come esperimento)',
      minutes: '10 minuti',
      materials: 'Tre torce, cellophane rosso, verde e blu (o pellicola trasparente colorata), elastici, una parete bianca o un foglio di carta bianco e una stanza buia.',
      curriculum: 'In Italia le Indicazioni nazionali trattano la luce in scienze, nella scuola primaria e nella scuola secondaria di primo grado. Questa pagina si collega a quei contenuti su luce e colori: l’esperimento si può proporre alla primaria, mentre le sezioni “Che cosa è successo?” e “La luce gialla è davvero gialla?” si adattano alla secondaria di primo grado come approfondimento sulla miscela additiva e sulla visione dei colori.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Copri la parte anteriore di tre torce con cellophane rosso, verde e blu, uno per torcia, e fissalo con un elastico. In una stanza buia, punta le tre torce su una parete bianca. Prima accendine una alla volta, poi due alla volta e infine sovrapponile tutte e tre.'],
        ['ol', [
          'Accendi una torcia alla volta. Sulla parete compaiono una macchia di luce rossa, una verde e una blu.',
          'Illumina lo stesso punto con la torcia rossa e con quella verde insieme e guarda che colore si forma. Fai lo stesso con rosso e blu, e con verde e blu.',
          'Sovrapponi le tre torce nello stesso punto e guarda il colore. Se le appoggi su dei libri o le fissi con del nastro a circa 1 m dalla parete, è più facile far coincidere le macchie di luce. Usa un solo strato di cellophane (con due strati la luce diventa molto più debole). Anche se non esce un bianco perfetto, se la macchia sembra quasi bianca l’esperimento è riuscito.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non puntare la luce delle torce direttamente negli occhi di nessuno. Non usare puntatori laser. Perché il cellophane non si scaldi, usa torce che scaldano poco, come quelle a LED.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'Dove il rosso e il verde si sovrappongono, vedi il <strong>giallo</strong>. Rosso e blu danno il <strong>magenta</strong> (un rosa tendente al viola), e verde e blu danno il <strong>ciano</strong> (un azzurro tendente al verde). Se sovrapponi tutte e tre le luci, il colore sembra quasi <strong>bianco</strong>. Rosso, verde e blu si chiamano <strong>colori primari della luce</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-it.svg',
          alt: 'Figura: Tre cerchi di luce rossa, verde e blu si sovrappongono su uno sfondo scuro. Dove rosso e verde si incrociano la luce è gialla, verde e blu danno ciano, rosso e blu danno magenta, e al centro, dove si sovrappongono tutti e tre, è bianca.',
          w: 640,
          h: 380,
        }],
        ['p', 'Questa miscela è il contrario di quella dei colori a tempera. I colori a tempera diventano più scuri quanto più li mescoli, mentre la luce diventa più chiara quanto più la sovrapponi. La miscela in cui le luci si sommano si chiama “miscela additiva” (sintesi additiva). Se <a href="/it/learn/dispersion/">la dispersione della luce</a>, che abbiamo visto prima, separa la luce bianca nei suoi colori, la miscela additiva riunisce di nuovo quei colori in luce bianca.'],
        ['h3', 'La luce gialla è davvero gialla?'],
        ['p', 'Il giallo sulla parete non compare perché nasce una nuova luce con lunghezza d’onda gialla. La retina dell’occhio umano ha tre tipi di <strong>coni</strong>, le cellule che distinguono i colori; ognuno risponde meglio alla luce della zona del rosso, del verde o del blu, e queste zone si sovrappongono. Quando la luce rossa e quella verde arrivano insieme e stimolano due tipi di coni nello stesso momento, il cervello interpreta quel segnale come giallo. Così lo stesso giallo può essere una sola lunghezza d’onda gialla oppure la somma di rosso e verde.'],

        ['h2', 'Dove si usa la miscela delle luci?'],
        ['ul', [
          '<strong>Schermi di televisori, telefoni e computer</strong>: formano tutti i colori regolando la luminosità di tre tipi di puntini: rossi, verdi e blu. Se guardi uno schermo con una lente d’ingrandimento, vedrai questi puntini.',
          '<strong>Illuminazione di scena</strong>: si cambia l’intensità di proiettori rossi, verdi e blu per ottenere la luce del colore desiderato.',
          '<strong>Stampanti e colori a tempera</strong> funzionano con un altro principio. I colori assorbono la luce e, mescolandoli, il risultato diventa più scuro. Questo prosegue nel prossimo concetto, “Filtri colorati”.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'Il puzzle di luce PRISM di A Driven lavora a fondo sui cristalli gialli, magenta e ciano nel capitolo 4, “Mix” (miscelare). Ogni cristallo ha un colore obiettivo da accendere. Al cristallo rosso deve arrivare luce rossa, e al cristallo giallo <strong>luce rossa e verde insieme</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Scheda del principio del capitolo 4 di PRISM, “Mixing” (miscela), con il testo in inglese, come appare nel gioco. Nel campo di gioco a sinistra, prima di toccare, il raggio rosso della sorgente di luce di sinistra va verso destra fino a un cristallo giallo, ma il raggio verde che arriva dal basso a destra viene deviato verso il basso da uno specchio e non raggiunge il cristallo, che resta spento. Nel campo di gioco a destra, dopo il tocco, lo specchio è girato e il raggio verde sale fino allo stesso cristallo, che si accende. Sotto ci sono una spiegazione della miscela delle luci e la regola del gioco.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Ci sono due regole. La prima: i raggi di luce non si mescolano a mezz’aria. I colori si sommano solo quando la luce arriva a un cristallo. La seconda: un cristallo si accende solo quando il colore sommato è <strong>esattamente uguale</strong> al suo colore obiettivo. Se al cristallo giallo arriva solo luce rossa, manca colore e resta spento; se arrivano rosso, verde e blu, il risultato è bianco, non giallo, quindi resta spento anche così.'],
        ['p', 'Per questo, nel capitolo 4 bisogna risolvere due domande insieme: “che luce colorata mando a ogni cristallo?” e “chi blocca i colori che non devono arrivare a questo cristallo?”. Se dividi un raggio con uno <a href="/it/learn/beam-splitter/">specchio semiriflettente (divisore di fascio)</a>, puoi mandare lo stesso colore a due cristalli, quindi qui entra in gioco anche il concetto precedente. Nell’<a href="/it/daily/">enigma del giorno</a> compaiono spesso cristalli colorati. In classe, prima di toccare qualsiasi cosa, chiedi agli alunni di dire prima: “di che colore di luce ha bisogno questo cristallo e quali colori non devono arrivarci?”.'],
      ],
      check: [
        {
          q: 'Se sovrapponi luce rossa e verde, che colore si forma? E se sovrapponi blu e verde?',
          a: 'Rosso e verde danno il giallo, e verde e blu danno il ciano (un azzurro tendente al verde). Rosso e blu danno il magenta (un rosa tendente al viola).',
        },
        {
          q: 'Qual è la differenza tra mescolare colori a tempera e mescolare luci?',
          a: 'I colori a tempera assorbono più luce quanto più li mescoli, perciò diventano più scuri; la luce, al contrario, diventa più chiara quanto più la sovrapponi. Per questo, sovrapponendo i tre colori primari della luce non si ottiene un colore scuro, ma luce bianca.',
        },
        {
          q: 'In PRISM, se luce rossa, verde e blu arrivano a un cristallo giallo, questo si accende?',
          a: 'No, non si accende. I tre colori insieme danno il bianco, che è diverso dal giallo del colore obiettivo. Un cristallo si accende solo quando il colore sommato è esattamente uguale al suo colore obiettivo.',
        },
      ],
      differs: [
        'Nel gioco esistono solo rosso, verde e blu e le loro quattro combinazioni (giallo, magenta, ciano e bianco). La luce reale ha infinite lunghezze d’onda e livelli di luminosità.',
        'Nel gioco ogni colore è solo acceso o spento, senza livelli di luminosità. Nella realtà, se cambi l’intensità delle tre luci, puoi ottenere molti più colori, come arancione, rosa o verde chiaro.',
        'Nel gioco i raggi non si mescolano a mezz’aria e si sommano solo nei cristalli. Nella realtà, anche i raggi di luce non si mescolano a mezz’aria: si incrociano e proseguono per la loro strada. Ma quando due luci arrivano sulla stessa parete o nello stesso occhio, lì si vede il colore sommato. Nel gioco, il cristallo fa la parte di quel punto.',
        'I cristalli del gioco si accendono solo se il colore sommato è esattamente uguale. L’occhio reale a volte vede due colori simili come se fossero lo stesso.',
      ],
    },

    tr: {
      title: 'Renkli ışıkları karıştırmak',
      seoTitle: 'Renkli ışıkların karışımı: kırmızı, yeşil ve mavi beyazı nasıl oluşturur | PRISM',
      subtitle: 'PRISM, 4. bölüm “Mix” (karıştır)',
      desc: 'Kırmızı, yeşil ve mavi ışık üst üste gelince neden sarı, magenta, camgöbeği ve beyaz oluşur? Bir el feneri deneyi, gözdeki üç çeşit koni hücresi, ekranların renkleri ve PRISM ışık bulmacasının 4. bölümüyle öğreniyoruz.',
      definition: 'Renkli ışıkları karıştırmak, farklı renkteki ışıkları üst üste getirip gözün yeni bir renk görmesini sağlamaktır: kırmızı, yeşil ve mavi ışıktan ikisini üst üste getirince sarı, magenta ya da camgöbeği, üçünü birden getirince neredeyse beyaz bir ışık görülür.',
      level: 'ortaokul (ilkokulda deney olarak)',
      minutes: '10 dakika',
      materials: 'Üç el feneri, kırmızı, yeşil ve mavi selofan (ya da renkli şeffaf film), lastik, beyaz bir duvar ya da beyaz kâğıt ve karanlık bir oda.',
      curriculum: 'Türkiye’de MEB Fen Bilimleri Dersi Öğretim Programı’nda ışık, ilkokul ve ortaokul fen bilimlerinde işlenir. Bu sayfa ışık ve renk konularıyla ilgilidir: deney ilkokulda kullanılabilir; “Ne oldu?” ve “Sarı ışık gerçekten sarı mı?” bölümleri ise toplamsal karışım ve renk görme konusunda ek bilgi olarak ortaokula uyar.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Üç el fenerinin önünü sırasıyla kırmızı, yeşil ve mavi selofanla kapat ve bir lastikle sabitle. Karanlık bir odada üç el fenerini beyaz bir duvara tut. Önce teker teker, sonra ikişer ikişer, en son da üçünü üst üste getirerek dene.'],
        ['ol', [
          'El fenerlerini tek tek yak. Duvarda bir kırmızı, bir yeşil ve bir mavi ışık lekesi görürsün.',
          'Kırmızı ve yeşil el fenerini aynı yere tut ve oluşan rengi gör. Aynısını kırmızı ile mavi, yeşil ile mavi için de yap.',
          'Üç el fenerini aynı yerde üst üste getir ve rengi gör. El fenerlerini duvardan yaklaşık 1 m uzağa, kitaplara dayayarak ya da bantla sabitleyerek yerleştirirsen ışık lekelerini üst üste getirmek kolaylaşır. Tek kat selofan kullan (iki katta ışık çok sönükleşir). Tam beyaz çıkmasa da leke neredeyse beyaz görünüyorsa deney başarılıdır.',
        ]],
        ['note', '<strong>Güvenlik</strong>: el feneri ışığını kimsenin gözüne doğrultma. Lazer işaretleyici kullanma. Selofan ısınmasın diye LED’li fenerler gibi az ısınan el fenerleri kullan.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Kırmızı ile yeşilin üst üste geldiği yerde <strong>sarı</strong> görürsün. Kırmızı ile mavi <strong>magenta</strong> (morumsu pembe), yeşil ile mavi <strong>camgöbeği</strong> (yeşilimsi mavi) verir. Üçünü birden üst üste getirince renk neredeyse <strong>beyaz</strong> görünür. Kırmızı, yeşil ve mavi <strong>ışığın ana renkleri</strong> olarak adlandırılır.'],
        ['img', {
          src: '/img/learn/light-mixing-tr.svg',
          alt: 'Şekil: Koyu bir arka planda kırmızı, yeşil ve mavi ışıktan üç daire üst üste biniyor. Kırmızı ile yeşilin kesiştiği yerde ışık sarı, yeşil ile mavi camgöbeği, kırmızı ile mavi magenta veriyor; üçünün birden üst üste bindiği merkez ise beyaz.',
          w: 640,
          h: 380,
        }],
        ['p', 'Bu karışım, boyaları karıştırmanın tersidir. Boyalar ne kadar çok karıştırılırsa o kadar koyulaşır, ışık ise ne kadar çok üst üste gelirse o kadar parlaklaşır. Işıkların toplandığı bu karışıma “toplamsal karışım” (toplamsal sentez) denir. Daha önce gördüğümüz <a href="/tr/learn/dispersion/">ışığın dispersiyonu</a> beyaz ışığı renklerine ayırıyorsa, toplamsal karışım bu renkleri yeniden bir araya getirip beyaz ışık yapar.'],
        ['h3', 'Sarı ışık gerçekten sarı mı?'],
        ['p', 'Duvardaki sarı, sarı dalga boyunda yeni bir ışık ortaya çıktığı için görünmez. İnsan gözünün ağ tabakasında renkleri ayırt eden üç çeşit <strong>koni hücresi</strong> vardır; her biri kırmızı, yeşil ya da mavi bölgesindeki ışığa en iyi yanıt verir ve bu bölgeler birbirine biner. Kırmızı ve yeşil ışık birlikte gelip iki çeşit koniyi aynı anda uyardığında beyin bu sinyali sarı olarak yorumlar. Yani aynı sarı, tek bir sarı dalga boyu da olabilir, kırmızı ile yeşilin toplamı da.'],

        ['h2', 'Işık karışımı nerelerde kullanılır?'],
        ['ul', [
          '<strong>Televizyon, telefon ve bilgisayar ekranları</strong>: kırmızı, yeşil ve mavi üç çeşit küçük noktanın parlaklığını ayarlayarak bütün renkleri oluşturur. Bir ekrana büyüteçle bakarsan bu noktaları görürsün.',
          '<strong>Sahne aydınlatması</strong>: istenen renkte ışık elde etmek için kırmızı, yeşil ve mavi spotların şiddeti değiştirilir.',
          '<strong>Yazıcılar ve boyalar</strong> başka bir ilkeyle çalışır. Renkler ışığı soğurur ve karıştırınca sonuç koyulaşır. Bu, bir sonraki kavram olan “Renk filtreleri”nde devam eder.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'A Driven’ın ışık bulmacası PRISM, 4. bölüm “Mix” (karıştır) bölümünde sarı, magenta ve camgöbeği kristalleri derinlemesine işler. Her kristalin yakılması gereken bir hedef rengi vardır. Kırmızı kristale kırmızı ışık, sarı kristale ise <strong>kırmızı ve yeşil ışık birlikte</strong> ulaşmalıdır.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'PRISM 4. bölümün, “Mixing” (karıştırma) ilke kartı; yazılar oyundaki gibi İngilizce. Soldaki tahtada, dokunmadan önce, soldaki ışık kaynağından çıkan kırmızı ışın sağa doğru gidip sarı bir kristale ulaşıyor; ama sağ alttan gelen yeşil ışın bir ayna tarafından aşağıya saptırılıyor ve kristale ulaşmıyor, kristal sönük kalıyor. Sağdaki tahtada, dokunduktan sonra ayna dönmüş ve yeşil ışın aynı kristale yukarı çıkıyor, kristal yanıyor. Altta ışık karışımının açıklaması ve oyun kuralı var.',
          w: 680,
          h: 1144,
        }],
        ['p', 'İki kural var. Birincisi: ışınlar havada birbirine karışmaz. Renkler yalnızca ışık bir kristale ulaştığında toplanır. İkincisi: bir kristal ancak toplanan renk hedef rengiyle <strong>tam olarak aynı</strong> olduğunda yanar. Sarı kristale yalnızca kırmızı ışık ulaşırsa renk eksiktir ve sönük kalır; kırmızı, yeşil ve mavi ulaşırsa sonuç sarı değil beyazdır, bu yüzden yine sönük kalır.'],
        ['p', 'Bu yüzden 4. bölümde iki soruyu birlikte çözmen gerekir: “her kristale hangi renkli ışığı gönderiyorum?” ve “bu kristale ulaşmaması gereken renkleri kim engelliyor?”. Bir ışını <a href="/tr/learn/beam-splitter/">yarı geçirgen ayna (ışın bölücü)</a> ile bölersen aynı rengi iki kristale gönderebilirsin; yani önceki kavram burada da devreye girer. <a href="/tr/daily/">Günün bulmacası</a>nda sık sık renkli kristaller çıkar. Sınıfta, herhangi bir şeye dokunmadan önce öğrencilerden önce şunu söylemelerini iste: “bu kristalin hangi renkte ışığa ihtiyacı var ve hangi renkler ona ulaşmamalı?”.'],
      ],
      check: [
        {
          q: 'Kırmızı ve yeşil ışığı üst üste getirirsen hangi renk oluşur? Peki mavi ile yeşili getirirsen?',
          a: 'Kırmızı ile yeşil sarıyı, yeşil ile mavi camgöbeğini (yeşilimsi mavi) verir. Kırmızı ile mavi magentayı (morumsu pembe) verir.',
        },
        {
          q: 'Işıkları karıştırmak ile boyaları karıştırmak arasındaki fark nedir?',
          a: 'Boyalar ne kadar çok karıştırılırsa o kadar çok ışık soğurur, bu yüzden koyulaşır; ışık ise tam tersine ne kadar çok üst üste gelirse o kadar parlaklaşır. Bu yüzden ışığın üç ana rengini üst üste getirince koyu bir renk değil, beyaz ışık elde edilir.',
        },
        {
          q: 'PRISM’de sarı bir kristale kırmızı, yeşil ve mavi ışık ulaşırsa kristal yanar mı?',
          a: 'Yanmaz. Üç renk birlikte beyazı verir; bu, hedef rengi olan sarıdan farklıdır. Bir kristal ancak toplanan renk hedef rengiyle tam olarak aynı olduğunda yanar.',
        },
      ],
      differs: [
        'Oyunda yalnızca kırmızı, yeşil ve mavi ile bunların dört birleşimi (sarı, magenta, camgöbeği ve beyaz) vardır. Gerçek ışığın sonsuz sayıda dalga boyu ve parlaklık düzeyi vardır.',
        'Oyunda her renk yalnızca açık ya da kapalıdır, parlaklık düzeyi yoktur. Gerçekte üç ışığın şiddetini değiştirirsen turuncu, pembe ya da açık yeşil gibi çok daha fazla renk elde edebilirsin.',
        'Oyunda ışınlar havada karışmaz, yalnızca kristallerde toplanır. Gerçekte de ışık ışınları havada birbirine karışmaz: birbirinin içinden geçip yollarına devam eder. Ama iki ışık aynı duvara ya da aynı göze ulaştığında toplanmış renk orada görülür. Oyunda kristal o noktanın rolünü oynar.',
        'Oyundaki kristaller yalnızca toplanan renk tam olarak aynıysa yanar. Gerçek göz, birbirine benzeyen iki rengi bazen aynı renk olarak görür.',
      ],
    },

    'zh-Hant': {
      title: '光的混合',
      seoTitle: '光的混合與光的三原色：紅、綠、藍疊在一起會變成什麼色 | PRISM',
      subtitle: 'PRISM 第 4 章「混合」',
      desc: '紅光、綠光、藍光疊在一起，為什麼會變成黃、洋紅、青和白？透過手電筒實驗、眼睛裡的三種視錐細胞、螢幕上的顏色，以及光線謎題 PRISM 第 4 章，一起認識光的混合。',
      definition: '光的混合，是把不同顏色的光疊在一起，讓眼睛看見新的顏色：紅、綠、藍光中任兩種疊在一起會變成黃、洋紅或青，三種全部疊在一起則看起來接近白光。',
      level: '國中（國小可以當作實驗來做）',
      minutes: '10 分鐘',
      materials: '手電筒 3 支、紅色・綠色・藍色的玻璃紙（沒有的話可用彩色透明片）、橡皮筋、白牆或白紙、昏暗的房間。',
      curriculum: '這一頁和臺灣 108 課綱自然科學領域（國小・國中）的「光與影像」、「光的反射與折射」等光學主題相關。實驗可以在國小進行；「發生了什麼事」和「黃光真的是黃光嗎」兩節談的是加色混合與色覺，作為國中的延伸內容很適合。',
      body: [
        ['h2', '小實驗'],
        ['p', '把三支手電筒的前端分別用紅、綠、藍玻璃紙蓋住，再用橡皮筋固定。在昏暗的房間裡，把三支手電筒照向白牆。先一次只開一支，接著兩支一起，最後三支疊在一起。'],
        ['ol', [
          '一次只開一支手電筒。牆上會各出現一個紅色、綠色、藍色的光點。',
          '把紅色和綠色手電筒照在同一個位置，看看變成什麼顏色。紅與藍、綠與藍也用同樣的方法試試看。',
          '把三支手電筒全部疊在同一個位置，看看顏色變成什麼樣。手電筒離牆約 1 公尺，用書本或膠帶墊住固定，光點就容易疊在一起。玻璃紙只用一層（兩層會暗很多）。即使不是純白，只要看起來接近白色就算成功。',
        ]],
        ['note', '<strong>安全</strong>：不要把手電筒的光直接照向別人的眼睛。不要使用雷射筆。為了避免玻璃紙受熱，請使用 LED 手電筒這類發熱較少的手電筒。'],

        ['h2', '發生了什麼事'],
        ['p', '紅光和綠光疊在一起的地方看起來是<strong>黃色</strong>，紅光和藍光疊在一起是<strong>洋紅</strong>（偏紫的粉紅色），綠光和藍光疊在一起是<strong>青</strong>（偏綠的藍色）。三種光全部疊在一起，看起來接近<strong>白色</strong>。紅、綠、藍稱為<strong>光的三原色</strong>。'],
        ['img', {
          src: '/img/learn/light-mixing-zh-Hant.svg',
          alt: '圖：在深色背景上，紅、綠、藍光的三個圓互相重疊。紅與綠重疊的地方是黃，綠與藍重疊的地方是青，紅與藍重疊的地方是洋紅，三個圓全部重疊的中央是白。',
          w: 640,
          h: 380,
        }],
        ['p', '這種混合和顏料正好相反。顏料越混越暗，光卻越疊越亮。這種把光加在一起的混合稱為「光的混合」（加色混合）。前面學過的<a href="/zh-Hant/learn/dispersion/">光的色散</a>是把白光分成各種顏色，光的混合則是把這些顏色重新聚在一起，變回白光。'],
        ['h3', '黃光真的是黃光嗎'],
        ['p', '牆上的黃色，並不是因為出現了黃色波長的新光。人眼的視網膜上有三種能分辨顏色的<strong>視錐細胞</strong>，分別對紅、綠、藍這幾段的光反應最強，而且它們的範圍互相重疊。當紅光和綠光一起進來，同時刺激其中兩種視錐細胞時，大腦就把這個訊號解讀為黃色。也就是說，同樣是黃色，可能是單一的黃色波長，也可能是紅光加綠光的結果。'],

        ['h2', '光的混合用在哪裡'],
        ['ul', [
          '<strong>電視、手機、電腦螢幕</strong>：調整紅、綠、藍三種小點的亮度，做出所有的顏色。用放大鏡看螢幕，就能看到這些小點。',
          '<strong>舞臺燈光</strong>：改變紅、綠、藍燈光的強弱，做出想要的顏色的光。',
          '<strong>印表機和顏料</strong>用的是另一種原理。顏色會吸收光，越混越暗。這會在下一個概念「濾色鏡」接著談。',
        ]],

        ['h2', '遊戲裡的場景'],
        ['p', 'A Driven 的光線謎題 PRISM，在第 4 章「混合」中正式登場的是黃、洋紅、青水晶。每顆水晶都有要點亮的目標色。紅色水晶需要紅光，黃色水晶則需要<strong>紅光和綠光同時</strong>照到。'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'PRISM 第 4 章「Mixing」（混合）的原理卡，文字和遊戲裡一樣是英文。左邊「點一下之前」的棋盤上，左邊光源發出的紅光向右走，照到黃色水晶；但右下方的綠光被鏡子往下反射，沒有照到水晶，水晶是熄滅的。右邊「點一下之後」的棋盤上，鏡子轉了方向，綠光向上走，照到同一顆水晶，水晶亮了起來。下方是光的混合的說明和遊戲規則。',
          w: 680,
          h: 1144,
        }],
        ['p', '規則有兩條。第一，光束在空中不會互相混合，光照到水晶的時候，顏色才會合在一起。第二，只有合起來的顏色和目標色<strong>完全相同</strong>，水晶才會亮。黃色水晶如果只照到紅光，顏色不夠，所以不亮；如果紅、綠、藍都照到，合起來是白色而不是黃色，所以也不亮。'],
        ['p', '因此第 4 章要同時思考兩件事：「哪種顏色的光要送到哪顆水晶」，以及「不該照到這顆水晶的顏色，要由誰擋下來」。用<a href="/zh-Hant/learn/beam-splitter/">半透鏡（分光鏡）</a>把一束光分開，就能把同一種顏色送到兩顆水晶，前面學過的概念在這裡也會用到。<a href="/zh-Hant/daily/">每日謎題</a>也常出現彩色水晶。在課堂上，請學生在動手之前先說說看：「這顆水晶需要什麼顏色的光？哪些顏色不能照到它？」'],
      ],
      check: [
        {
          q: '紅光和綠光疊在一起會變成什麼顏色？藍光和綠光疊在一起呢？',
          a: '紅與綠變成黃，綠與藍變成青（偏綠的藍色）。紅與藍變成洋紅（偏紫的粉紅色）。',
        },
        {
          q: '混合顏料和混合光，有什麼不同？',
          a: '顏料越混，吸收的光越多，所以越暗；光卻是越疊越亮。所以把光的三原色全部疊在一起，得到的不是暗色，而是白光。',
        },
        {
          q: '在 PRISM 裡，如果紅、綠、藍光都照到黃色水晶，水晶會亮嗎？',
          a: '不會亮。三種顏色合起來是白色，和目標色黃色不同。只有合起來的顏色和目標色完全相同，水晶才會亮。',
        },
      ],
      differs: [
        '遊戲裡只有紅、綠、藍，以及它們組合出的四種顏色（黃、洋紅、青、白）。真實的光有無限多種波長和亮度。',
        '遊戲裡的顏色只有亮和不亮，不考慮亮度。實際上，只要改變三種光的強度，就能做出橘、粉紅、黃綠等更多顏色。',
        '遊戲裡，光束在空中不會互相混合，只在水晶處合在一起。現實中光束也不會在空中互相混合，而是各自穿過去。只是當兩道光照到同一面牆或同一隻眼睛時，在那個地方就會看到混合後的顏色。在遊戲裡，水晶就扮演那個地方。',
        '遊戲裡的水晶，必須合起來的顏色完全相同才會亮。真實的眼睛有時會把相近的顏色看成同一種顏色。',
      ],
    },

    th: {
      title: 'การผสมแสงสี',
      seoTitle: 'การผสมแสงสี: แสงสีแดง เขียว น้ำเงินซ้อนกันได้สีอะไร | PRISM',
      subtitle: 'PRISM บทที่ 4 “Mixing” (ผสมสี)',
      desc: 'ทำไมแสงสีแดง เขียว และน้ำเงินที่ซ้อนกันจึงกลายเป็นสีเหลือง แมเจนตา ฟ้าไซแอน และขาว ทำความรู้จักการผสมแสงสีผ่านการทดลองไฟฉาย เซลล์รูปกรวย 3 ชนิดในดวงตา สีบนหน้าจอ และบทที่ 4 ของเกมปริศนาแสง PRISM',
      definition: 'การผสมแสงสีคือการนำแสงต่างสีมาซ้อนกันจนตามองเห็นเป็นสีใหม่ แสงสีแดง เขียว น้ำเงินเมื่อซ้อนกันสองสีจะได้สีเหลือง แมเจนตา หรือฟ้าไซแอน และเมื่อซ้อนกันทั้งสามสีจะเห็นเป็นแสงใกล้เคียงสีขาว',
      level: 'มัธยมศึกษาตอนต้น (ระดับประถมศึกษาทำเป็นการทดลองได้)',
      minutes: '10 นาที',
      materials: 'ไฟฉาย 3 กระบอก กระดาษแก้วสีแดง เขียว น้ำเงิน (หากไม่มีใช้แผ่นฟิล์มใสสีแทนได้) หนังยาง ผนังสีขาวหรือกระดาษสีขาว และห้องมืด',
      curriculum: 'หน้านี้เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง การทดลองใช้ได้ในระดับประถมศึกษา ส่วน “เกิดอะไรขึ้น” และ “แสงสีเหลืองคือแสงสีเหลืองจริงหรือ” เป็นเนื้อหาเสริมเรื่องการผสมแสงสีและการมองเห็นสี ซึ่งเหมาะกับระดับมัธยมศึกษาตอนต้น',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ใช้กระดาษแก้วสีแดง เขียว และน้ำเงินปิดหน้าไฟฉายทีละกระบอก แล้วใช้หนังยางรัดให้แน่น ในห้องมืด ส่องไฟฉายทั้งสามกระบอกไปที่ผนังสีขาว เริ่มจากเปิดทีละกระบอก จากนั้นเปิดทีละสองกระบอก และสุดท้ายให้แสงทั้งสามซ้อนกัน'],
        ['ol', [
          'เปิดไฟฉายทีละกระบอก บนผนังจะเกิดจุดแสงสีแดง เขียว และน้ำเงินอย่างละหนึ่งจุด',
          'ส่องไฟฉายสีแดงและสีเขียวไปที่ตำแหน่งเดียวกัน แล้วสังเกตว่าเป็นสีอะไร ลองทำแบบเดียวกันกับสีแดงกับน้ำเงิน และสีเขียวกับน้ำเงิน',
          'ส่องไฟฉายทั้งสามกระบอกให้ซ้อนกันที่ตำแหน่งเดียว แล้วสังเกตสีที่ได้ หากวางไฟฉายห่างจากผนังประมาณ 1 เมตร และใช้หนังสือหรือเทปช่วยยึดไฟฉายไว้ จะทำให้จุดแสงซ้อนกันได้ง่าย ใช้กระดาษแก้วเพียงชั้นเดียว (ถ้าใช้สองชั้นแสงจะมืดลงมาก) ต่อให้ไม่ขาวสนิท แต่ถ้าเห็นเป็นสีใกล้เคียงสีขาวก็ถือว่าสำเร็จ',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามส่องแสงไฟฉายเข้าดวงตาของผู้อื่นโดยตรง ห้ามใช้เลเซอร์พอยน์เตอร์ ควรใช้ไฟฉายที่ร้อนน้อย เช่น ไฟฉาย LED เพื่อไม่ให้กระดาษแก้วร้อนจนเสียหาย'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'ตรงที่แสงสีแดงกับสีเขียวซ้อนกันจะเห็นเป็น<strong>สีเหลือง</strong> แสงสีแดงกับน้ำเงินซ้อนกันเป็น<strong>แมเจนตา</strong> (สีชมพูอมม่วง) และแสงสีเขียวกับน้ำเงินซ้อนกันเป็น<strong>ฟ้าไซแอน</strong> (สีน้ำเงินอมเขียว) เมื่อแสงทั้งสามสีซ้อนกันจะเห็นเป็น<strong>สีขาว</strong>ใกล้เคียง สีแดง เขียว และน้ำเงินเรียกว่า<strong>แม่สีของแสง</strong>'],
        ['img', {
          src: '/img/learn/light-mixing-th.svg',
          alt: 'ภาพ: บนพื้นหลังสีเข้ม วงกลมแสงสีแดง เขียว และน้ำเงินสามวงซ้อนกัน ตรงที่สีแดงกับเขียวซ้อนกันเป็นสีเหลือง เขียวกับน้ำเงินเป็นฟ้าไซแอน แดงกับน้ำเงินเป็นแมเจนตา และตรงกลางที่ทั้งสามวงซ้อนกันเป็นสีขาว',
          w: 640,
          h: 380,
        }],
        ['p', 'การผสมแบบนี้ตรงข้ามกับการผสมสีน้ำหรือสีวาด สีวาดยิ่งผสมยิ่งมืด แต่แสงยิ่งซ้อนยิ่งสว่าง การผสมที่นำแสงมารวมกันเช่นนี้เรียกว่า “การผสมแสงสี” (การผสมแบบบวก) <a href="/th/learn/dispersion/">การกระจายแสง</a>ที่เรียนไปก่อนหน้านี้คือการแยกแสงขาวออกเป็นสีต่าง ๆ ส่วนการผสมแสงสีคือการนำสีเหล่านั้นกลับมารวมกันเป็นแสงขาวอีกครั้ง'],
        ['h3', 'แสงสีเหลืองคือแสงสีเหลืองจริงหรือ'],
        ['p', 'สีเหลืองบนผนังไม่ได้เกิดจากการมีแสงความยาวคลื่นสีเหลืองเกิดขึ้นใหม่ ที่จอตาของดวงตามนุษย์มี<strong>เซลล์รูปกรวย</strong>ที่แยกสีได้ 3 ชนิด แต่ละชนิดตอบสนองต่อแสงช่วงสีแดง เขียว และน้ำเงินได้ดีที่สุด และช่วงเหล่านี้ซ้อนทับกัน เมื่อแสงสีแดงและแสงสีเขียวเข้ามาพร้อมกันและกระตุ้นเซลล์รูปกรวยสองชนิดไปพร้อมกัน สมองจะแปลสัญญาณนั้นเป็นสีเหลือง นั่นคือสีเหลืองเดียวกันอาจเกิดจากแสงความยาวคลื่นสีเหลืองเพียงอย่างเดียว หรือเกิดจากแสงสีแดงรวมกับสีเขียวก็ได้'],

        ['h2', 'การผสมแสงสีนำไปใช้ที่ไหน'],
        ['ul', [
          '<strong>โทรทัศน์ โทรศัพท์มือถือ และหน้าจอคอมพิวเตอร์</strong>: ปรับความสว่างของจุดเล็ก ๆ สามชนิดคือแดง เขียว และน้ำเงินเพื่อสร้างสีทุกสี หากดูหน้าจอด้วยแว่นขยายจะมองเห็นจุดเหล่านี้',
          '<strong>แสงไฟบนเวที</strong>: ปรับความเข้มของไฟสีแดง เขียว และน้ำเงินเพื่อให้ได้แสงสีที่ต้องการ',
          '<strong>เครื่องพิมพ์และสีวาด</strong>ใช้หลักการอีกแบบ สีจะดูดกลืนแสงและยิ่งผสมยิ่งมืดลง เรื่องนี้จะต่อกันในแนวคิดถัดไปคือ “ฟิลเตอร์สี”',
        ]],

        ['h2', 'ฉากในเกม'],
        ['p', 'PRISM เกมปริศนาแสงของ A Driven นำคริสตัลสีเหลือง แมเจนตา และฟ้าไซแอนมาเล่นอย่างจริงจังในบทที่ 4 “Mixing” (ผสมสี) คริสตัลแต่ละอันมีสีเป้าหมายที่ต้องทำให้ติด คริสตัลสีแดงต้องการแสงสีแดง ส่วนคริสตัลสีเหลืองต้องการให้<strong>แสงสีแดงและสีเขียวมาถึงพร้อมกัน</strong>'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'การ์ดอธิบายหลักการของ PRISM บทที่ 4 “Mixing” (การผสมสี) ข้อความบนการ์ดเป็นภาษาอังกฤษเหมือนในเกม บนกระดานทางซ้ายก่อนแตะ ลำแสงสีแดงจากแหล่งกำเนิดแสงทางซ้ายไปทางขวาถึงคริสตัลสีเหลือง แต่ลำแสงสีเขียวจากด้านขวาล่างถูกกระจกสะท้อนลงด้านล่างและไปไม่ถึงคริสตัล คริสตัลจึงดับอยู่ บนกระดานทางขวาหลังแตะ กระจกหมุนไปแล้ว ลำแสงสีเขียวจึงขึ้นไปถึงคริสตัลอันเดียวกัน คริสตัลจึงติด ด้านล่างมีคำอธิบายการผสมแสงสีและกติกาของเกม',
          w: 680,
          h: 1144,
        }],
        ['p', 'กติกามีสองข้อ ข้อแรก ลำแสงไม่ผสมกันกลางอากาศ สีจะรวมกันก็ต่อเมื่อแสงมาถึงคริสตัล ข้อสอง คริสตัลจะติดก็ต่อเมื่อสีที่รวมกันได้<strong>ตรงกับสีเป้าหมายพอดี</strong> ถ้าคริสตัลสีเหลืองได้รับแสงสีแดงอย่างเดียวก็ยังขาดสี จึงดับ และถ้าได้รับแสงสีแดง เขียว และน้ำเงินครบ สีที่รวมกันจะเป็นสีขาวไม่ใช่สีเหลือง จึงดับเช่นกัน'],
        ['p', 'ดังนั้นบทที่ 4 จึงต้องคิดสองเรื่องไปพร้อมกัน คือ “จะส่งแสงสีไหนไปที่คริสตัลอันไหน” และ “สีที่ไม่ควรไปถึงคริสตัลอันนี้ ใครจะเป็นคนกั้นไว้” หากใช้<a href="/th/learn/beam-splitter/">กระจกกึ่งสะท้อน (ตัวแยกลำแสง)</a>แบ่งลำแสงหนึ่งเส้น ก็ส่งสีเดียวกันไปที่คริสตัลสองอันได้ แนวคิดก่อนหน้านี้จึงได้ใช้ที่นี่ด้วย <a href="/th/daily/">ปริศนาประจำวัน</a>ก็มักมีคริสตัลสีต่าง ๆ ออกมา ส่วนในห้องเรียน ลองให้นักเรียนบอกก่อนลงมือว่า “คริสตัลอันนี้ต้องการแสงสีอะไร และสีไหนที่ห้ามไปถึง”'],
      ],
      check: [
        {
          q: 'ถ้าแสงสีแดงกับแสงสีเขียวซ้อนกันจะได้สีอะไร และถ้าน้ำเงินกับเขียวซ้อนกันจะได้สีอะไร',
          a: 'แดงกับเขียวได้สีเหลือง เขียวกับน้ำเงินได้ฟ้าไซแอน (สีน้ำเงินอมเขียว) และแดงกับน้ำเงินได้แมเจนตา (สีชมพูอมม่วง)',
        },
        {
          q: 'การผสมสีวาดกับการผสมแสงต่างกันอย่างไร',
          a: 'สีวาดยิ่งผสมยิ่งดูดกลืนแสงมากขึ้น จึงมืดลง ส่วนแสงยิ่งซ้อนกันยิ่งสว่าง ดังนั้นเมื่อซ้อนแม่สีของแสงทั้งสามสีเข้าด้วยกัน จะไม่ได้สีมืด แต่ได้แสงสีขาว',
        },
        {
          q: 'ใน PRISM ถ้าแสงสีแดง เขียว และน้ำเงินมาถึงคริสตัลสีเหลืองทั้งหมด คริสตัลจะติดหรือไม่',
          a: 'ไม่ติด เพราะสามสีรวมกันได้สีขาว ซึ่งต่างจากสีเป้าหมายคือสีเหลือง คริสตัลจะติดก็ต่อเมื่อสีที่รวมกันตรงกับสีเป้าหมายพอดีเท่านั้น',
        },
      ],
      differs: [
        'ในเกมมีเพียงสีแดง เขียว น้ำเงิน และสีที่ได้จากการรวมกันอีกสี่สี (เหลือง แมเจนตา ฟ้าไซแอน และขาว) แสงจริงมีความยาวคลื่นและความสว่างได้นับไม่ถ้วน',
        'สีในเกมมีเพียงติดกับดับ ไม่มีเรื่องความสว่าง ในความเป็นจริงหากปรับความเข้มของแสงทั้งสามให้ต่างกัน จะสร้างสีได้มากกว่านั้น เช่น ส้ม ชมพู และเขียวอ่อน',
        'ในเกม ลำแสงไม่ผสมกันกลางอากาศ แต่รวมกันที่คริสตัลเท่านั้น ในความเป็นจริงลำแสงก็ไม่ผสมกันกลางอากาศเช่นกัน แต่ผ่านทะลุกันไปตามทางเดิม เพียงแต่เมื่อแสงสองลำตกที่ผนังเดียวกันหรือเข้าตาเดียวกัน ตรงจุดนั้นจะเห็นเป็นสีที่รวมกันแล้ว ในเกม คริสตัลทำหน้าที่เป็นจุดนั้น',
        'คริสตัลในเกมจะติดก็ต่อเมื่อสีที่รวมกันตรงกันพอดี ตาจริงบางครั้งมองสีที่ใกล้เคียงกันเป็นสีเดียวกัน',
      ],
    },

    ru: {
      title: 'Смешение цветного света',
      seoTitle: 'Смешение цветного света: как красный, зелёный и синий дают белый | PRISM',
      subtitle: 'PRISM, глава 4 «Mixing» («Смешение»)',
      desc: 'Почему красный, зелёный и синий свет при наложении дают жёлтый, пурпурный (magenta), голубой (cyan) и белый? Опыт с фонариками, три вида колбочек в глазу, цвета на экране и глава 4 головоломки со светом PRISM.',
      definition: 'Смешение цветного света – это наложение лучей разных цветов, при котором глаз видит новый цвет: два из трёх лучей (красный, зелёный, синий) дают жёлтый, пурпурный или голубой, а все три вместе выглядят почти белым светом.',
      level: 'основная школа (в начальной школе – как опыт)',
      minutes: '10 минут',
      materials: 'Три фонарика, красный, зелёный и синий целлофан (или цветная прозрачная плёнка), резинки, белая стена или лист белой бумаги, затемнённая комната.',
      curriculum: 'Страница связана с ФГОС: окружающий мир в начальной школе, физика в 8 классе – раздел «Световые явления». Опыт подходит для начальной школы, а разделы «Что произошло» и «Жёлтый свет – это правда жёлтый свет?» о сложении цветов и цветовом зрении служат дополнением для основной школы.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Закройте переднюю часть каждого из трёх фонариков красным, зелёным и синим целлофаном и закрепите резинкой. В тёмной комнате направьте три фонарика на белую стену. Сначала включайте их по одному, потом по два, а в конце наложите все три.'],
        ['ol', [
          'Включайте только один фонарик за раз. На стене появится по одному красному, зелёному и синему световому пятну.',
          'Направьте красный и зелёный фонарики в одно место и посмотрите, какого цвета получилось пятно. Так же попробуйте красный с синим и зелёный с синим.',
          'Наложите пятна от всех трёх фонариков в одном месте и посмотрите на цвет. Если поставить фонарики примерно в 1 м от стены и подпереть их книгами или закрепить скотчем, пятна легче совместить. Берите один слой целлофана (с двумя слоями свет станет намного тусклее). Если пятно выглядит почти белым, опыт удался, даже если оно не идеально белое.',
        ]],
        ['note', '<strong>Безопасность</strong>: не светите фонариком людям в глаза. Не используйте лазерную указку. Берите фонарики, которые мало нагреваются, например светодиодные, чтобы целлофан не нагрелся.'],

        ['h2', 'Что произошло'],
        ['p', 'Там, где налагаются красный и зелёный свет, пятно выглядит <strong>жёлтым</strong>; красный и синий дают <strong>пурпурный</strong> (magenta, розово-фиолетовый); зелёный и синий дают <strong>голубой</strong> (cyan, зеленовато-синий). Когда налагаются все три луча, цвет выглядит почти <strong>белым</strong>. Красный, зелёный и синий называют <strong>основными цветами света</strong>.'],
        ['img', {
          src: '/img/learn/light-mixing-ru.svg',
          alt: 'Рисунок: на тёмном фоне три круга света – красный, зелёный и синий – частично накладываются друг на друга. Где красный и зелёный накладываются, получается жёлтый, зелёный и синий дают голубой, красный и синий дают пурпурный, а в центре, где накладываются все три, – белый.',
          w: 640,
          h: 380,
        }],
        ['p', 'Такое смешение противоположно смешению красок. Краски при смешивании темнеют, а свет при наложении становится ярче. Смешение, при котором лучи складываются, называют «сложением цветов» (аддитивным смешением). Если <a href="/ru/learn/dispersion/">дисперсия света</a>, о которой шла речь раньше, разделяет белый свет на цвета, то сложение цветов собирает эти цвета обратно в белый свет.'],
        ['h3', 'Жёлтый свет – это правда жёлтый свет?'],
        ['p', 'Жёлтый цвет на стене появляется не потому, что возник новый свет с жёлтой длиной волны. На сетчатке человеческого глаза есть три вида <strong>колбочек</strong>, различающих цвета. Каждый вид сильнее всего реагирует на свет красной, зелёной или синей области, и эти области перекрываются. Когда красный и зелёный свет приходят вместе и одновременно возбуждают два вида колбочек, мозг истолковывает этот сигнал как жёлтый. Иначе говоря, один и тот же жёлтый может быть как светом с единственной жёлтой длиной волны, так и суммой красного и зелёного.'],

        ['h2', 'Где применяется сложение цветов'],
        ['ul', [
          '<strong>Телевизоры, телефоны и компьютерные экраны</strong>: яркость маленьких точек трёх видов – красных, зелёных и синих – регулируется, и так получаются все цвета. Если посмотреть на экран через лупу, эти точки видны.',
          '<strong>Сценическое освещение</strong>: меняя силу красных, зелёных и синих приборов, получают свет нужного цвета.',
          '<strong>Принтеры и краски</strong> работают по другому принципу. Цвета поглощают свет, и при смешивании результат становится темнее. Это продолжится в следующем понятии, «Цветные светофильтры».',
        ]],

        ['h2', 'Сцена из игры'],
        ['p', 'В головоломке со светом PRISM от A Driven жёлтые, пурпурные и голубые кристаллы всерьёз появляются в главе 4 «Mixing» («Смешение»). У каждого кристалла есть цель – цвет, в который его нужно зажечь. Красному кристаллу нужен красный свет, а жёлтому – <strong>красный и зелёный свет одновременно</strong>.'],
        ['img', {
          src: '/img/optics/en-ch4.webp',
          alt: 'Карточка с принципом главы 4 PRISM «Mixing» («Смешение»); надписи на ней английские, как в игре. На левом поле, до нажатия, красный луч от левого источника света идёт вправо и попадает на жёлтый кристалл, но зелёный луч справа внизу отражается зеркалом вниз и мимо кристалла, поэтому кристалл не горит. На правом поле, после нажатия, зеркало повёрнуто, зелёный луч идёт вверх к тому же кристаллу, и кристалл загорается. Внизу – объяснение смешения света и правило игры.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Правил два. Первое: лучи не смешиваются в воздухе. Цвета складываются только тогда, когда свет попадает на кристалл. Второе: кристалл загорается, только если сложившийся цвет <strong>в точности совпадает</strong> с целевым. Если на жёлтый кристалл попадает только красный свет, цвета не хватает, и он не горит; если попадают красный, зелёный и синий, получается белый, а не жёлтый, и кристалл тоже не горит.'],
        ['p', 'Поэтому в главе 4 нужно решать сразу две задачи: «какого цвета свет направить на какой кристалл» и «кто остановит цвета, которые не должны попасть на этот кристалл». Если разделить один луч <a href="/ru/learn/beam-splitter/">полупрозрачным зеркалом (светоделителем)</a>, один и тот же цвет можно отправить на два кристалла, так что и предыдущее понятие здесь пригодится. Цветные кристаллы часто встречаются и в <a href="/ru/daily/">головоломке дня</a>. На уроке попросите учеников, прежде чем что-то трогать, сказать: «Какой свет нужен этому кристаллу и какие цвета на него попадать не должны?»'],
      ],
      check: [
        {
          q: 'Какой цвет получится, если наложить красный и зелёный свет? А если синий и зелёный?',
          a: 'Красный и зелёный дают жёлтый, зелёный и синий дают голубой (cyan, зеленовато-синий). Красный и синий дают пурпурный (magenta, розово-фиолетовый).',
        },
        {
          q: 'Чем смешение красок отличается от смешения света?',
          a: 'Краски при смешивании поглощают всё больше света и поэтому темнеют, а свет при наложении становится ярче. Поэтому, если наложить все три основных цвета света, получится не тёмный цвет, а белый свет.',
        },
        {
          q: 'Загорится ли в PRISM жёлтый кристалл, если на него попадут красный, зелёный и синий свет?',
          a: 'Не загорится. Три цвета вместе дают белый, а он отличается от целевого жёлтого. Кристалл загорается, только если сложившийся цвет в точности совпадает с целевым.',
        },
      ],
      differs: [
        'В игре есть только красный, зелёный, синий и четыре их сочетания (жёлтый, пурпурный, голубой и белый). У настоящего света бесконечно много длин волн и уровней яркости.',
        'Цвета в игре – это только «горит» и «не горит», яркость не учитывается. В реальности, если менять силу трёх лучей, можно получить гораздо больше цветов, например оранжевый, розовый или салатовый.',
        'В игре лучи не смешиваются в воздухе и складываются только в кристаллах. В реальности лучи света тоже не смешиваются в воздухе, а проходят друг сквозь друга. Но если два луча попадают на одну стену или в один глаз, то в этом месте виден сложившийся цвет. В игре эту роль играет кристалл.',
        'Кристалл в игре загорается, только если сложившийся цвет совпадает в точности. Настоящий глаз иногда видит два похожих цвета как один и тот же.',
      ],
    },
  },
};
