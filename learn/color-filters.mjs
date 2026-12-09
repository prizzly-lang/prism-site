/**
 * 개념 페이지 5/7 「색 필터」(`/learn/color-filters/`)의 한·영 문구. 틀은 prism 저장소
 * `docs/OPTICS-SITE.md` 3절, 순서는 `site.mjs`의 CONCEPTS. 확인 문제(`check`)와 게임과
 * 다른 점(`differs`)은 템플릿이 본문 뒤에 그리므로 `body`에 되풀이하지 않는다.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - `src/engine/beam.ts`의 `case 'filter'`: 필터에 닿은 빛은 방향을 바꾸지 않고
 *   `color & 필터의 통과 마스크`만 남아 직진한다. 남는 색이 없으면(0) 그 자리에서 빛이 끝난다.
 * - `src/levels.json`: 필터는 5챕터(53판)와 6챕터(18판)에만 나오고 색은 빨강(1)·초록(2)·파랑(4) 셋뿐이다.
 * - 5챕터 이름은 `src/engine/levels.ts`의 CHAPTER_NAMES에서 「정제」(영어 Filtering).
 * - 결정은 합쳐진 색이 목표와 정확히 같을 때만 켜지므로, 흰 빛 그대로는 빨강 결정을 켜지 못한다
 *   (`src/game/optics.ts` CMP_FILTER 주석).
 * - 원리 그림은 `optics.ts`의 CMP_FILTER(`/img/optics/<lang>-ch5.webp`).
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 색 필터(셀로판지 등)는 자기 색 파장대의 빛은 대부분 통과시키고 나머지는 흡수한다.
 *   그래서 겹칠수록 어두워진다(감산). 노랑 필터는 빨강+초록을, 시안 필터는 초록+파랑을 통과시키므로
 *   둘을 겹치면 초록이 남는다.
 * - 필터 뒤에서 물체의 색은 「그 필터가 통과시키는 색을 물체가 얼마나 반사하느냐」로 밝기가 정해진다.
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 색 필터: 한국 없음(심화), NGSS 없음, 영국 KS3 「흡수·반사에 따른 색」.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」. 게임에 없는 노랑·시안 필터를 게임이 다룬다는 말.
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 분량·구성은 ko와 같다(절·단계·문단·그림·확인 문제·다른 점 하나씩 대응). 「오늘의 빛 퍼즐」 링크는 /ja/daily/·/zh-Hans/daily/로.
 *   교육과정은 일본 中1「光と音」(빛이 여러 색으로 나뉨)의 발전, 중국 八年级「光现象」의 빛의 분산(色散)·물체의 색에 이었다.
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 한국·NGSS·KS3 대신 스페인 LOMLOE(초등 3주기·ESO 물리화학)와 프랑스(cycle 4 물리화학, seconde 「Ondes et signaux」)에 「이어진다」 수준으로 잇고 심화 활동이라고 밝혔다. 게임이 두 언어를 지원하지 않아 원리 카드는 영어판(en-ch5.webp)을 쓰고, 원리 그림은 color-filter-es/fr.svg다.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 인도네시아 Kurikulum Merdeka(IPA SD fase C·SMP fase D), 독일 Lehrplan(Sachunterricht·Sekundarstufe I 광학, 주마다 다름), 브라질 BNCC(Ciências 초·중)에 「이어진다」 수준으로만 잇고 BNCC 번호는 쓰지 않았다. 게임이 세 언어를 지원하지 않아 원리 카드는 영어판(en-ch5.webp), 원리 그림은 color-filter-id/de/pt-BR.svg. 셀로판지는 id 「kertas mika」, de 「Farbfolie」로 옮겼다.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다.
 */
export default {
  slug: 'color-filters',
  order: 5,
  chapter: 5,
  date: '2026-11-28',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '색 필터',
      seoTitle: '색 필터의 원리: 셀로판지로 보면 왜 그 색만 보일까 | PRISM',
      subtitle: 'PRISM 5챕터 「정제」',
      desc: '빨간 셀로판지를 통해 보면 왜 세상이 빨갛게 보일까요? 색 필터가 빛을 걸러 내는 원리를 손전등과 셀로판지 실험, 겹칠수록 어두워지는 이유, 빛 퍼즐 PRISM 5챕터로 알아봅니다.',
      definition: '색 필터는 빛 가운데 자기 색의 성분만 통과시키고 나머지는 대부분 흡수하는 투명한 재료로, 흰빛이 빨간 필터를 지나면 빨강만 남고 파란 빛은 빨간 필터를 지나지 못합니다.',
      level: '초등 5~6학년부터 중학생',
      minutes: '10분',
      materials: '흰색 LED 손전등 1개, 빨강·초록·파랑 셀로판지(노랑·시안이 있으면 더 좋습니다), 고무줄, 흰 벽이나 흰 종이, 색깔이 있는 물건 몇 개(빨간 컵, 초록 잎 등), 어두운 방.',
      curriculum: '한국 2022 개정 과학과와 미국 NGSS에는 색 필터를 따로 다루는 성취기준이 없어서 심화 활동으로 읽으면 됩니다. 영국(잉글랜드) KS3 빛 단원은 물체의 색이 빛을 흡수하고 반사하는 방식에 따라 정해진다는 내용과 이어집니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '흰색 손전등의 앞을 빨간 셀로판지로 막고 고무줄로 고정한 뒤, 어두운 방에서 흰 벽에 비춥니다. 손전등은 흰빛을 내는데, 벽에는 빨간 빛 점이 생깁니다. 셀로판지를 바꿔 가며 아래를 해 봅니다.'],
        ['ol', [
          '빨간 셀로판지 한 겹으로 벽을 비춥니다. 벽에 빨간 점이 생기는지 봅니다. 초록, 파랑 셀로판지로도 해 봅니다.',
          '빨간 셀로판지 위에 초록 셀로판지를 한 겹 더 겹쳐 손전등을 막고 비춥니다. 벽의 점이 얼마나 밝은지 보고, 한 겹일 때와 비교합니다. 셀로판지는 완벽하지 않아서 완전히 깜깜해지지 않을 수 있지만, 눈에 띄게 어두워집니다.',
          '손전등을 끄고 방을 밝게 한 뒤, 빨간 셀로판지를 눈앞에 대고 빨간 물건과 초록 물건을 봅니다. 어느 쪽이 더 밝게 보이는지, 어느 쪽이 어둡게 보이는지 말해 봅니다.',
          '(더 해 보기) 노랑과 시안 셀로판지가 있다면 둘을 겹쳐서 흰 벽을 비춰 봅니다. 초록에 가까운 색이 보입니다.',
        ]],
        ['note', '<strong>안전</strong>: 손전등 빛을 사람의 눈에 직접 비추지 않습니다. 레이저 포인터는 쓰지 않습니다. 셀로판지가 뜨거워지지 않도록 LED 손전등처럼 열이 적은 것을 씁니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '흰빛에는 여러 색의 빛이 섞여 있습니다(<a href="/learn/dispersion/">빛의 분산</a>에서 본 것처럼 프리즘이 이 색들을 갈라 줍니다). 빨간 셀로판지는 이 가운데 <strong>빨강은 통과시키고 나머지 색은 흡수</strong>합니다. 그래서 벽에는 빨강만 닿습니다. 셀로판지가 빨강을 새로 만든 것이 아니라, 다른 색을 걸러 낸 것입니다.'],
        ['img', {
          src: '/img/learn/color-filter-ko.svg',
          alt: '그림: 위: 흰빛이 빨간 필터를 지나면 빨간 빛만 남아 나옵니다. 아래: 파란 빛은 빨간 필터에 흡수되어 지나가지 못합니다.',
          w: 640,
          h: 310,
        }],
        ['p', '두 번째 실험에서 초록 셀로판지를 겹치면 어두워지는 이유도 같습니다. 빨간 셀로판지를 지나온 빛은 거의 빨강만 남았는데, 초록 셀로판지는 빨강을 흡수합니다. 겹칠 때마다 통과하는 빛이 줄어들 뿐 늘어나지는 않으므로 필터를 겹칠수록 어두워집니다. 노랑 셀로판지는 빨강과 초록을, 시안 셀로판지는 초록과 파랑을 통과시키므로, 둘을 겹치면 둘 다 통과시키는 초록만 남습니다.'],
        ['p', '이것은 <a href="/learn/light-mixing/">빛의 합성</a>과 반대 방향입니다. 합성은 색을 더해서 밝아지고, 필터는 색을 빼서 어두워집니다. 이렇게 빛을 빼는 섞임을 「감산」이라고 합니다. 물감과 프린터 잉크가 섞을수록 어두워지는 것도 같은 종류의 일입니다.'],
        ['h3', '물체의 색도 비슷한 발상일까'],
        ['p', '세 번째 실험에서 빨간 셀로판지를 통해 보면 빨간 물건은 밝게, 초록 물건은 어둡게 보입니다. 빨간 물건은 빨강 빛을 잘 반사하고, 초록 물건은 빨강 빛을 별로 반사하지 않기 때문입니다. 물체의 색도 「어떤 색 빛을 반사하고 어떤 색 빛을 흡수하느냐」에서 나옵니다.'],

        ['h2', '필터는 어디에 쓰일까'],
        ['ul', [
          '<strong>사진과 영화</strong>: 렌즈 앞에 색 필터를 달아 분위기를 바꾸거나 필요 없는 색을 줄입니다.',
          '<strong>무대 조명</strong>: 흰 조명 앞에 색 필름을 끼워 빨강, 파랑 같은 색 조명을 만듭니다.',
          '<strong>신호등</strong>: 색 덮개가 램프의 빛 가운데 정해진 색만 내보냅니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM은 5챕터 「정제」에서 필터 조각이 처음 나옵니다. 필터는 빛을 꺾지 않고 곧게 통과시키되, <strong>필터의 색 성분만 남깁니다</strong>. 흰빛이 빨간 필터를 지나면 빨강이 되고, 파란 빛이 빨간 필터에 닿으면 남는 것이 없어서 그 자리에서 빛이 끝납니다. 게임의 필터는 빨강, 초록, 파랑 세 가지입니다.'],
        ['img', {
          src: '/img/optics/ko-ch5.webp',
          alt: 'PRISM 5챕터 「정제」 원리 카드. 왼쪽 「탭 전」 판에서는 왼쪽 광원의 흰 빛이 거울에서 아래로 꺾여 빨간 필터와 빨간 결정에서 멀어집니다. 오른쪽 「탭 후」 판에서는 거울을 돌려 흰 빛이 위로 올라가 빨간 필터를 지나 빨강만 남고, 빨간 결정이 켜집니다. 아래에 필터 설명과 게임 규칙이 적혀 있습니다.',
          w: 680,
          h: 1004,
        }],
        ['p', '4챕터에서 배운 대로 결정은 합쳐진 색이 목표와 <strong>정확히 같을 때만</strong> 켜집니다. 흰 빛이 빨강 결정에 그대로 닿으면 빨강, 초록, 파랑이 모두 있어서 꺼집니다. 빨간 필터를 한 번 지나 빨강만 남겨야 켜집니다. 필터는 「이 결정에 닿으면 안 되는 색을 막는 장치」입니다.'],
        ['p', '원리 카드의 장면은 필터 하나뿐이지만, 5챕터의 판은 모두 <a href="/learn/dispersion/">프리즘</a>으로 흰빛을 색으로 나누고, <a href="/learn/beam-splitter/">반투명 거울</a>로 빛줄기를 갈라, 필요한 색만 필터로 골라 각 결정에 보내는 판입니다. 필터는 6챕터에도 나옵니다. <a href="/daily/">오늘의 빛 퍼즐</a>에서도 만날 수 있습니다. 수업에서는 탭하기 전에 「이 빛이 필터를 지나면 무슨 색이 남을까, 남는 것이 없으면 어디서 끝날까?」를 먼저 말해 보게 하세요.'],
      ],
      check: [
        {
          q: '빨간 필터에 흰빛을 비추면 무슨 색 빛이 나오고, 파란 빛을 비추면 어떻게 될까요?',
          a: '흰빛은 빨강만 남아 빨간 빛이 나옵니다. 파란 빛은 빨간 필터에 흡수되어 거의 아무것도 나오지 않습니다.',
        },
        {
          q: '색 필터를 여러 장 겹칠수록 왜 어두워질까요?',
          a: '필터는 자기 색이 아닌 빛을 흡수해서 걸러 내기만 하고 빛을 새로 만들지는 못합니다. 겹칠 때마다 통과하는 빛이 줄기만 하므로 어두워집니다.',
        },
        {
          q: 'PRISM에서 흰빛이 빨강 결정에 그대로 닿으면 켜질까요? 켜려면 무엇이 필요할까요?',
          a: '켜지지 않습니다. 흰빛은 빨강, 초록, 파랑이 모두 있어서 목표 색인 빨강과 다릅니다. 빨간 필터를 먼저 지나 빨강만 남겨서 보내야 합니다.',
        },
      ],
      differs: [
        '게임의 필터는 빨강, 초록, 파랑 세 가지이고, 자기 색은 그대로, 나머지는 완전히 없앱니다. 실제 필터는 자기 색 빛도 조금 흡수해서 약간 어두워지고, 다른 색도 조금 통과시킵니다.',
        '게임의 빛에는 밝기가 없고 색이 켜져 있거나 꺼져 있을 뿐입니다. 실제로는 필터를 지날 때마다 빛의 세기가 줄어듭니다.',
        '게임에는 노랑이나 시안 필터가 없습니다. 실제 노랑 필터는 빨강과 초록을 함께 통과시킵니다.',
        '실제 필터는 한 가지 색이 아니라 어느 정도 넓은 범위의 파장을 통과시킵니다. 게임은 이를 빨강, 초록, 파랑 세 가지로 단순하게 나눕니다.',
      ],
    },

    en: {
      title: 'Color filters',
      seoTitle: 'How Color Filters Work: A Red Cellophane Experiment | PRISM',
      subtitle: 'PRISM chapter 5 “Filtering”',
      desc: 'Why does the world look red through red cellophane? A flashlight and cellophane experiment shows how a color filter removes light, why stacking filters makes things darker, and how chapter 5 of the PRISM light puzzle uses them.',
      definition: 'A color filter is a transparent material that lets through only light of its own color and mostly absorbs the rest, so white light that passes a red filter comes out red, while blue light cannot pass a red filter.',
      level: 'Ages 10 to 14',
      minutes: '10 minutes',
      materials: 'One white LED flashlight (torch), red, green and blue cellophane (yellow and cyan too if you have them), rubber bands, a white wall or sheet of white paper, a few colored objects (a red cup, a green leaf), and a dark room.',
      curriculum: 'The Korean 2022 science curriculum and the US NGSS have no standard for color filters on their own, so treat this as an extension activity. In England, the KS3 light unit connects to the idea that the color of an object depends on how it absorbs and reflects light.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'Cover the front of a white flashlight with red cellophane, hold it on with a rubber band, and shine it at a white wall in a dark room. The flashlight gives white light, but the spot on the wall is red. Swap the cellophane to try the steps below.'],
        ['ol', [
          'Shine the flashlight through one layer of red cellophane and look at the spot. Try green and blue cellophane too.',
          'Cover the flashlight with red cellophane and a layer of green cellophane on top of it, and shine it. Compare how bright the spot is with the single-layer one. Cellophane is not perfect, so it may not go fully dark, but it is clearly dimmer.',
          'Turn off the flashlight and light the room. Hold red cellophane in front of your eye and look at a red object and a green object. Say which one looks brighter and which looks darker.',
          '(Extra) If you have yellow and cyan cellophane, stack them and shine the light on the wall. You see a color close to green.',
        ]],
        ['note', '<strong>Safety</strong>: do not shine a flashlight into anyone’s eyes. Do not use a laser pointer. Use a cool LED flashlight so the cellophane cannot heat up.'],

        ['h2', 'What happened'],
        ['p', 'White light is a mixture of many colors (the page on <a href="/learn/dispersion/">dispersion of light</a> showed a prism pulling them apart). Red cellophane <strong>lets red through and absorbs the other colors</strong>, so only red reaches the wall. The cellophane did not make red. It removed the rest.'],
        ['img', {
          src: '/img/learn/color-filter-en.svg',
          alt: 'Diagram: Top: white light passes through a red filter and only red light comes out. Bottom: blue light is absorbed by the red filter and does not get through.',
          w: 640,
          h: 310,
        }],
        ['p', 'Stacking green cellophane on top makes the spot darker for the same reason. Light that passed the red cellophane is nearly all red, and green cellophane absorbs red. Each extra layer can only take light away, never add it, so more filters means a darker result. Yellow cellophane passes red and green, and cyan cellophane passes green and blue, so stacking them leaves only green, the one color both let through.'],
        ['p', 'This is the opposite direction from <a href="/learn/light-mixing/">mixing colored light</a>. Mixing adds colors and gets brighter, while filtering removes colors and gets darker. Mixing by taking light away is called subtractive mixing. Paint and printer ink get darker as you mix them for the same kind of reason.'],
        ['h3', 'Is the color of an object a similar idea?'],
        ['p', 'In the third step, a red object looks bright through red cellophane and a green object looks dark. The red object reflects red light well, and the green object reflects little red light. The color of an object also comes from which colors of light it reflects and which it absorbs.'],

        ['h2', 'Where filters are used'],
        ['ul', [
          '<strong>Photography and film</strong>: a colored filter on the lens changes the mood or cuts out an unwanted color.',
          '<strong>Stage lighting</strong>: a sheet of colored film in front of a white lamp makes red or blue light.',
          '<strong>Traffic lights</strong>: a colored cover lets only one color of the lamp’s light out.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'In the light puzzle PRISM, filter pieces first appear in chapter 5 “Filtering”. A filter does not bend light. It lets it straight through but <strong>keeps only the filter’s own color</strong>. White light that passes a red filter becomes red, and blue light that reaches a red filter has nothing left, so the beam ends right there. The game has red, green and blue filters.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'The principle card for PRISM chapter 5, Filtering. In the left board, before a tap, white light from the left emitter is bent down by a mirror, away from the red filter and the red crystal. In the right board, after a tap, the mirror has turned and the white light goes up through the red filter, leaving only red, and the red crystal lights up. Below are an explanation of filtering and the game rule.',
          w: 680,
          h: 1052,
        }],
        ['p', 'As in chapter 4, a crystal lights up only when the combined color is <strong>exactly</strong> its target. White light that hits a red crystal directly contains red, green and blue, so the crystal stays off. The light has to pass a red filter first, leaving only red. A filter is the piece that stops a color from reaching a crystal that must not get it.'],
        ['p', 'The principle card shows a single filter, but every chapter 5 board splits white light into colors with a <a href="/learn/dispersion/">prism</a>, divide beams with a <a href="/learn/beam-splitter/">beam splitter</a>, and use filters to send just the right colors to each crystal. Filters appear in chapter 6 as well, and you can meet them in <a href="/daily/">today’s light puzzles</a>. In class, ask students what color is left after a beam passes a filter, and where the beam ends if nothing is left, before they tap anything.'],
      ],
      check: [
        {
          q: 'What comes out when white light shines on a red filter, and what happens to blue light?',
          a: 'White light comes out red, because only the red part is left. Blue light is absorbed by the red filter, so almost nothing comes out.',
        },
        {
          q: 'Why does stacking more color filters make the light darker?',
          a: 'A filter only absorbs the colors that are not its own and never makes new light. Each extra layer can only reduce the light that gets through.',
        },
        {
          q: 'In PRISM, does a red crystal light up if white light hits it directly? What does it need?',
          a: 'No. White light has red, green and blue together, which is different from the target red. The light has to pass a red filter first so only red is left.',
        },
      ],
      differs: [
        'Game filters are red, green or blue, and keep their own color fully while removing the rest completely. Real filters absorb a little of their own color too, so they dim it slightly, and they let a little of other colors through.',
        'Light in the game has no brightness, only colors that are on or off. In reality the light gets weaker every time it passes a filter.',
        'The game has no yellow or cyan filters. A real yellow filter lets red and green through together.',
        'A real filter passes a fairly wide range of wavelengths, not one exact color. The game simplifies this into red, green and blue.',
      ],
    },

    ja: {
      title: '色フィルター',
      seoTitle: '色フィルターのしくみ：赤いセロハンで見るとなぜ赤くなる？ | PRISM',
      subtitle: 'PRISM 第5章「フィルター」',
      desc: '赤いセロハンを通して見ると、なぜ世界が赤く見えるのでしょう？色フィルターが光をこし取るしくみを、懐中電灯とセロハンの実験、重ねるほど暗くなる理由、光のパズルPRISM第5章で説明します。',
      definition: '色フィルターは、光のうち自分の色の成分だけを通し、それ以外の多くを吸収する透明な材料です。白い光が赤いフィルターを通ると赤だけが残り、青い光は赤いフィルターを通りぬけられません。',
      level: '小学校高学年〜中学生',
      minutes: '10分',
      materials: '白色LEDの懐中電灯1本、赤・緑・青のセロハン（黄・シアンもあればなおよい）、輪ゴム、白い壁か白い紙、色のついた物いくつか（赤いコップ、緑の葉など）、暗い部屋。',
      curriculum: '学習指導要領には色フィルターを直接扱う内容はないので、発展的な活動として読んでください。中学校1年「光と音」で学ぶ、白い光がプリズムでいろいろな色の光に分かれることや、物が光を反射して見えることの先にある内容です。',
      body: [
        ['h2', '小さな実験'],
        ['p', '白い懐中電灯の前を赤いセロハンでおおって輪ゴムでとめ、暗い部屋で白い壁を照らします。懐中電灯は白い光を出しているのに、壁には赤い光の点ができます。セロハンを取りかえながら、次のことをやってみましょう。'],
        ['ol', [
          '赤いセロハン1枚で壁を照らし、赤い点ができるか見ます。緑、青のセロハンでもやってみます。',
          '赤いセロハンの上に緑のセロハンをもう1枚重ねて懐中電灯をおおい、照らします。点の明るさを1枚のときとくらべます。セロハンは完全ではないので真っ暗にはならないこともありますが、はっきり暗くなります。',
          '懐中電灯を消して部屋を明るくし、赤いセロハンを目の前に当てて、赤い物と緑の物を見ます。どちらが明るく、どちらが暗く見えるか言ってみます。',
          '（発展）黄とシアンのセロハンがあれば、2枚を重ねて白い壁を照らします。緑に近い色が見えます。',
        ]],
        ['note', '<strong>安全</strong>：懐中電灯の光を人の目に直接向けません。レーザーポインターは使いません。セロハンが熱くならないよう、LEDのような熱の少ない懐中電灯を使います。'],

        ['h2', '何が起きたのか'],
        ['p', '白い光にはいろいろな色の光がまざっています（<a href="/ja/learn/dispersion/">光の分散</a>で見たように、プリズムがこの色を分けてくれます）。赤いセロハンはその中の<strong>赤を通し、ほかの色を吸収</strong>します。だから壁には赤だけが届きます。セロハンが赤を新しく作ったのではなく、ほかの色をこし取ったのです。'],
        ['img', {
          src: '/img/learn/color-filter-ja.svg',
          alt: '図：上：白い光が赤いフィルターを通ると、赤い光だけが出てきます。下：青い光は赤いフィルターに吸収されて通りぬけられません。',
          w: 640,
          h: 310,
        }],
        ['p', '2番目の実験で緑のセロハンを重ねると暗くなるのも同じ理由です。赤いセロハンを通った光はほとんど赤だけですが、緑のセロハンは赤を吸収します。重ねるたびに通る光は減るだけで増えはしないので、フィルターは重ねるほど暗くなります。黄のセロハンは赤と緑を、シアンのセロハンは緑と青を通すので、2枚を重ねると両方が通す緑だけが残ります。'],
        ['p', 'これは<a href="/ja/learn/light-mixing/">光の混色</a>と反対の向きです。光の混色は色を足して明るくなり、フィルターは色を引いて暗くなります。このように光を引いていく混ざり方を「減法混色」といいます。絵の具やプリンターのインクが混ぜるほど暗くなるのも、同じ種類のことです。'],
        ['h3', '物の色も同じ考え方？'],
        ['p', '3番目の実験で赤いセロハンを通して見ると、赤い物は明るく、緑の物は暗く見えます。赤い物は赤い光をよく反射し、緑の物は赤い光をあまり反射しないからです。物の色も「どの色の光を反射し、どの色の光を吸収するか」で決まります。'],

        ['h2', 'フィルターはどこで使われている？'],
        ['ul', [
          '<strong>写真と映画</strong>：レンズの前に色フィルターをつけて、ふんいきを変えたり、いらない色をへらしたりします。',
          '<strong>舞台の照明</strong>：白いライトの前に色のフィルムをはさんで、赤や青の照明を作ります。',
          '<strong>信号機</strong>：色のついたカバーが、ランプの光のうち決まった色だけを外に出します。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMでは、第5章「フィルター」でフィルターのピースが初めて登場します。フィルターは光を曲げずにまっすぐ通しますが、<strong>フィルターの色の成分だけを残します</strong>。白い光が赤いフィルターを通ると赤になり、青い光が赤いフィルターに当たると残る色がないので、光はそこで消えます。ゲームのフィルターは赤、緑、青の3種類です。'],
        ['img', {
          src: '/img/optics/ja-ch5.webp',
          alt: 'PRISM第5章「フィルター」の原理カード。タップ前の盤面では、左の光源の白い光が鏡で下へ曲がり、赤いフィルターと赤い結晶から外れます。タップ後の盤面では鏡が回って白い光が上へ進み、赤いフィルターを通って赤だけが残り、赤い結晶が灯ります。下にフィルターの説明とゲームのルールが書かれています。',
          w: 680,
          h: 1108,
        }],
        ['p', '第4章で学んだとおり、結晶は合わさった色が目標と<strong>ぴったり同じときだけ</strong>灯ります。白い光が赤い結晶にそのまま当たると、赤・緑・青がすべてふくまれているので灯りません。赤いフィルターを1回通して赤だけにすると灯ります。フィルターは「この結晶に届いてはいけない色を止める装置」です。'],
        ['p', '原理カードの場面はフィルター1つだけですが、第5章の盤面はどれも、<a href="/ja/learn/dispersion/">プリズム</a>で白い光を色に分け、<a href="/ja/learn/beam-splitter/">ハーフミラー</a>で光を分け、必要な色だけをフィルターで選んで各結晶に送る問題です。フィルターは第6章にも出てきます。<a href="/ja/daily/">今日のパズル</a>でも出会えます。授業では、タップする前に「この光がフィルターを通ると何色が残る？何も残らないならどこで消える？」と言わせてみてください。'],
      ],
      check: [
        {
          q: '赤いフィルターに白い光を当てると何色の光が出てくるでしょう？青い光を当てるとどうなるでしょう？',
          a: '白い光は赤だけが残り、赤い光が出てきます。青い光は赤いフィルターに吸収され、ほとんど何も出てきません。',
        },
        {
          q: '色フィルターを何枚も重ねると、なぜ暗くなるのでしょう？',
          a: 'フィルターは自分の色でない光を吸収してこし取るだけで、光を新しく作ることはできません。重ねるたびに通る光が減るだけなので、暗くなります。',
        },
        {
          q: 'PRISMで白い光が赤い結晶にそのまま当たると灯るでしょうか？灯すには何が必要でしょう？',
          a: '灯りません。白い光には赤・緑・青がすべてあり、目標の赤とちがうからです。先に赤いフィルターを通して赤だけにしてから送ります。',
        },
      ],
      differs: [
        'ゲームのフィルターは赤・緑・青の3種類で、自分の色はそのまま、ほかの色は完全に消します。実際のフィルターは自分の色も少し吸収して少し暗くし、ほかの色も少し通します。',
        'ゲームの光には明るさがなく、色がついているか消えているかだけです。実際にはフィルターを通るたびに光は弱くなります。',
        'ゲームには黄やシアンのフィルターはありません。実際の黄のフィルターは赤と緑をいっしょに通します。',
        '実際のフィルターは1つの色ではなく、ある程度の幅の波長を通します。ゲームはこれを赤・緑・青の3つに単純化しています。',
      ],
    },

    'zh-Hans': {
      title: '滤色片',
      seoTitle: '滤色片的原理：透过红色玻璃纸为什么只看到红色？ | PRISM',
      subtitle: 'PRISM 第 5 章“滤光”',
      desc: '透过红色玻璃纸看，为什么整个世界都变红了？用手电筒和玻璃纸的实验，讲清滤色片怎样把光“滤”掉、为什么越叠越暗，再连到光线解谜游戏 PRISM 第 5 章。',
      definition: '滤色片是只让自己颜色的光通过、把其他颜色的光大部分吸收的透明材料。白光穿过红色滤色片后只剩红光，蓝光则透不过红色滤色片。',
      level: '小学高年级 · 初中',
      minutes: '10 分钟',
      materials: '白光 LED 手电筒 1 个，红、绿、蓝玻璃纸（有黄色、青色更好），橡皮筋，白墙或白纸，几样有颜色的物品（红杯子、绿叶等），一个暗的房间。',
      curriculum: '对应初中物理八年级“光现象”中光的色散、物体的颜色等内容（透明物体的颜色由它透过的色光决定）。课程标准里没有专门讲滤色片的条目，可作为拓展活动来读。',
      body: [
        ['h2', '一个小实验'],
        ['p', '用红色玻璃纸蒙住白光手电筒的前面，用橡皮筋固定，在暗房间里照白墙。手电筒发出的是白光，墙上却出现一个红色的光斑。换着玻璃纸做下面几步。'],
        ['ol', [
          '用一层红色玻璃纸照墙，看墙上是不是红色光斑。再换绿色、蓝色玻璃纸试试。',
          '在红色玻璃纸上再叠一层绿色玻璃纸蒙住手电筒去照墙，和只有一层时比一比光斑有多亮。玻璃纸并不完美，未必会全黑，但会明显变暗。',
          '关掉手电筒，打开房间的灯。把红色玻璃纸放在眼前，看一个红色物品和一个绿色物品，说说哪个看起来亮、哪个看起来暗。',
          '（拓展）如果有黄色和青色玻璃纸，把两张叠起来照白墙，会看到接近绿色的颜色。',
        ]],
        ['note', '<strong>安全</strong>：不要把手电筒的光直接照向别人的眼睛。不要使用激光笔。请用 LED 这类发热少的手电筒，以免玻璃纸变热。'],

        ['h2', '发生了什么'],
        ['p', '白光里混有多种颜色的光（就像在<a href="/zh-Hans/learn/dispersion/">光的色散</a>里看到的，三棱镜能把这些颜色分开）。红色玻璃纸让其中的<strong>红光通过，把其他颜色吸收</strong>，所以只有红光照到墙上。玻璃纸并没有造出红色，而是把别的颜色滤掉了。'],
        ['img', {
          src: '/img/learn/color-filter-zh-Hans.svg',
          alt: '图：上：白光穿过红色滤色片后，只剩红光射出。下：蓝光被红色滤色片吸收，透不过去。',
          w: 640,
          h: 310,
        }],
        ['p', '第 2 步叠上绿色玻璃纸后变暗，也是同样的道理。穿过红色玻璃纸的光几乎只剩红光，而绿色玻璃纸会吸收红光。每叠一层，透过的光只会减少，不会增加，所以滤色片叠得越多越暗。黄色玻璃纸让红光和绿光通过，青色玻璃纸让绿光和蓝光通过，两张叠在一起，只剩两张都放行的绿光。'],
        ['p', '这和<a href="/zh-Hans/learn/light-mixing/">色光的混合</a>方向正好相反。色光混合是把颜色加起来，越加越亮；滤色片是把颜色减掉，越减越暗。这种减去光的混合叫“减色混合”。颜料和打印机墨水越混越暗，也是同一类现象。'],
        ['h3', '物体的颜色也是这个道理吗'],
        ['p', '第 3 步里透过红色玻璃纸看，红色物品显得亮，绿色物品显得暗。因为红色物品能很好地反射红光，绿色物品却很少反射红光。物体的颜色也取决于它“反射哪些色光、吸收哪些色光”。'],

        ['h2', '滤色片用在哪里'],
        ['ul', [
          '<strong>摄影和电影</strong>：在镜头前装上滤色片，改变画面气氛，或减少不需要的颜色。',
          '<strong>舞台灯光</strong>：在白色灯前夹一张彩色胶片，做出红色、蓝色等彩色灯光。',
          '<strong>交通信号灯</strong>：彩色灯罩只让灯光中某一种颜色透出来。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 在第 5 章“滤光”里第一次出现滤色片。滤色片不会让光转弯，而是让光直直穿过，但<strong>只留下滤色片自己的颜色</strong>。白光穿过红色滤色片变成红光；蓝光照到红色滤色片，什么颜色都不剩，光就在那里消失。游戏里的滤色片有红、绿、蓝三种。'],
        ['img', {
          src: '/img/optics/zh-Hans-ch5.webp',
          alt: 'PRISM 第 5 章“滤光”原理卡片。点击前的盘面里，左边光源的白光被镜子向下反射，离开了红色滤光片和红色结晶；点击后镜子转过来，白光向上穿过红色滤光片，只剩红光，红色结晶点亮。下方是滤光片的说明和游戏规则。',
          w: 680,
          h: 1008,
        }],
        ['p', '和第 4 章学过的一样，结晶只有在合起来的颜色与目标<strong>完全相同</strong>时才会点亮。白光直接照到红色结晶上，里面红、绿、蓝都有，所以不会点亮；要先穿过一次红色滤色片，只剩红光，才能点亮。滤色片就是“挡住不该到达这个结晶的颜色”的装置。'],
        ['p', '原理卡片上只有一片滤色片，但第 5 章的关卡都要用<a href="/zh-Hans/learn/dispersion/">三棱镜</a>把白光分成几种颜色，用<a href="/zh-Hans/learn/beam-splitter/">半透镜</a>把光分成几束，再用滤色片挑出需要的颜色送到各个结晶。第 6 章也会出现滤色片，在<a href="/zh-Hans/daily/">每日谜题</a>里也能遇到。上课时，可以让学生在点击之前先说“这束光穿过滤色片后还剩什么颜色？如果什么都不剩，会在哪里消失？”'],
      ],
      check: [
        {
          q: '白光照到红色滤色片上，会射出什么颜色的光？蓝光照上去又会怎样？',
          a: '白光只剩红色，射出红光。蓝光被红色滤色片吸收，几乎什么也射不出来。',
        },
        {
          q: '为什么滤色片叠得越多越暗？',
          a: '滤色片只会吸收不是自己颜色的光，把它滤掉，不能产生新的光。每多叠一层，透过的光只会减少，所以越来越暗。',
        },
        {
          q: '在 PRISM 里，白光直接照到红色结晶上会点亮吗？要点亮需要什么？',
          a: '不会。白光里红、绿、蓝都有，和目标颜色红色不同。要先让光穿过红色滤色片，只剩红光再送过去。',
        },
      ],
      differs: [
        '游戏里的滤色片只有红、绿、蓝三种，自己的颜色全部放行，其他颜色全部去掉。真实的滤色片也会吸收一点自己颜色的光，让它稍微变暗，同时也会漏过一点其他颜色。',
        '游戏里的光没有亮度，颜色只有“有”和“没有”两种状态。真实的光每穿过一次滤色片都会变弱。',
        '游戏里没有黄色或青色滤色片。真实的黄色滤色片会同时放行红光和绿光。',
        '真实的滤色片放行的是一段较宽范围的波长，而不是某一种颜色。游戏把它简化成红、绿、蓝三种。',
      ],
    },
    es: {
      title: 'Filtros de color',
      seoTitle: 'Cómo funcionan los filtros de color: experimento con papel celofán | PRISM',
      subtitle: 'PRISM, capítulo 5 «Filtering» (filtrar)',
      desc: '¿Por qué el mundo se ve rojo a través de un papel celofán rojo? Descubre cómo un filtro de color separa la luz con un experimento de linterna y celofán, por qué se oscurece al superponer filtros y cómo los usa el capítulo 5 del puzle de luz PRISM.',
      definition: 'Un filtro de color es un material transparente que deja pasar solo la luz de su propio color y absorbe casi todo lo demás: la luz blanca que atraviesa un filtro rojo sale roja, y la luz azul no consigue atravesar un filtro rojo.',
      level: '5.º y 6.º de primaria · ESO',
      minutes: '10 minutos',
      materials: 'Una linterna LED de luz blanca, papel celofán rojo, verde y azul (si tienes amarillo y cian, mejor), gomas elásticas, una pared blanca o una hoja de papel blanco, algunos objetos de colores (un vaso rojo, una hoja verde, etc.) y una habitación a oscuras.',
      curriculum: 'El currículo LOMLOE no tiene un saber básico dedicado solo a los filtros de color, así que puedes usar esta página como actividad de ampliación. Se relaciona con la luz y sus propiedades, incluida la descomposición de la luz blanca, en el tercer ciclo de primaria (5.º y 6.º, Conocimiento del Medio Natural, Social y Cultural), y con el estudio de la luz en Física y Química de la ESO: el color de un objeto depende de qué luz absorbe y qué luz refleja.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Tapa la parte delantera de una linterna blanca con papel celofán rojo, sujétalo con una goma elástica y, en una habitación a oscuras, apunta a una pared blanca. La linterna da luz blanca, pero en la pared aparece una mancha de luz roja. Cambia el celofán y prueba los pasos siguientes.'],
        ['ol', [
          'Ilumina la pared a través de una capa de celofán rojo. Fíjate en si aparece una mancha roja. Prueba también con celofán verde y azul.',
          'Pon una capa de celofán verde encima del rojo, tapa con las dos la linterna e ilumina la pared. Mira lo brillante que es la mancha y compárala con la de una sola capa. El celofán no es perfecto, así que puede que no quede totalmente a oscuras, pero se nota claramente más oscura.',
          'Apaga la linterna y enciende la luz de la habitación. Ponte el celofán rojo delante del ojo y mira un objeto rojo y uno verde. Di cuál se ve más brillante y cuál más oscuro.',
          '(Para ir más allá) Si tienes celofán amarillo y cian, superponlos e ilumina la pared blanca. Verás un color parecido al verde.',
        ]],
        ['note', '<strong>Seguridad</strong>: no apuntes con la linterna directamente a los ojos de nadie. No uses punteros láser. Usa una linterna que dé poco calor, como una LED, para que el celofán no se caliente.'],

        ['h2', '¿Qué ha pasado?'],
        ['p', 'La luz blanca es una mezcla de luces de muchos colores (como viste en <a href="/es/learn/dispersion/">la dispersión de la luz</a>, un prisma separa esos colores). El celofán rojo <strong>deja pasar el rojo y absorbe los demás colores</strong>. Por eso a la pared solo llega el rojo. El celofán no ha creado el rojo: ha quitado los otros colores.'],
        ['img', {
          src: '/img/learn/color-filter-es.svg',
          alt: 'Figura: Arriba: la luz blanca atraviesa un filtro rojo y solo sale luz roja. Abajo: la luz azul es absorbida por el filtro rojo y no pasa.',
          w: 640,
          h: 310,
        }],
        ['p', 'En el segundo paso, la mancha se oscurece al añadir el celofán verde por la misma razón. La luz que ha atravesado el celofán rojo es casi solo roja, y el celofán verde absorbe el rojo. Cada capa que añades solo puede quitar luz, nunca añadirla, así que cuantos más filtros superpones, más oscuro queda. El celofán amarillo deja pasar el rojo y el verde, y el cian deja pasar el verde y el azul; si los superpones, solo queda el verde, el color que dejan pasar los dos.'],
        ['p', 'Esto va en sentido contrario a <a href="/es/learn/light-mixing/">la mezcla de luces</a>. Al mezclar luces se suman colores y todo se vuelve más brillante; con los filtros se restan colores y todo se oscurece. A esta mezcla que quita luz se la llama «sustractiva». Que las pinturas y las tintas de impresora se oscurezcan al mezclarlas es un fenómeno del mismo tipo.'],
        ['h3', '¿El color de los objetos funciona de forma parecida?'],
        ['p', 'En el tercer paso, a través del celofán rojo el objeto rojo se ve brillante y el verde se ve oscuro. El objeto rojo refleja bien la luz roja, y el verde refleja muy poca luz roja. El color de un objeto también depende de «qué colores de luz refleja y cuáles absorbe».'],

        ['h2', '¿Dónde se usan los filtros?'],
        ['ul', [
          '<strong>Fotografía y cine</strong>: se pone un filtro de color delante del objetivo para cambiar el ambiente o reducir un color que no interesa.',
          '<strong>Iluminación de teatro</strong>: se coloca una lámina de color delante de un foco blanco para conseguir luz roja, azul, etc.',
          '<strong>Semáforos</strong>: una tapa de color solo deja salir un color determinado de la luz de la lámpara.',
        ]],

        ['h2', 'Una escena del juego'],
        ['p', 'En PRISM, el puzle de luz de A Driven, las piezas de filtro aparecen por primera vez en el capítulo 5, «Filtering» (filtrar). Un filtro no desvía la luz: la deja pasar en línea recta, pero <strong>solo conserva el color del filtro</strong>. La luz blanca que atraviesa un filtro rojo se vuelve roja, y si la luz azul llega a un filtro rojo no queda nada, así que el rayo termina allí mismo. El juego tiene tres filtros: rojo, verde y azul.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Tarjeta del principio del capítulo 5 de PRISM, «Filtering» (en inglés, como aparece en el juego). En el tablero de la izquierda, antes de tocar, la luz blanca del emisor de la izquierda se desvía hacia abajo en un espejo y se aleja del filtro rojo y del cristal rojo. En el tablero de la derecha, después de tocar, el espejo ha girado y la luz blanca sube, atraviesa el filtro rojo, solo queda el rojo y el cristal rojo se enciende. Debajo hay una explicación del filtrado y la regla del juego.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Como aprendiste en el capítulo 4, un cristal solo se enciende cuando el color combinado es <strong>exactamente igual</strong> a su objetivo. Si la luz blanca llega directamente a un cristal rojo, contiene rojo, verde y azul, así que el cristal sigue apagado. Tiene que atravesar antes un filtro rojo para que solo quede el rojo. El filtro es «la pieza que impide que llegue a un cristal un color que no debe recibir».'],
        ['p', 'La tarjeta del principio muestra un solo filtro, pero en todos los tableros del capítulo 5 hay que separar la luz blanca en colores con un <a href="/es/learn/dispersion/">prisma</a>, dividir los rayos con un <a href="/es/learn/beam-splitter/">espejo semitransparente</a> y elegir con filtros solo los colores necesarios para enviarlos a cada cristal. Los filtros también aparecen en el capítulo 6, y puedes encontrarlos en <a href="/es/daily/">el puzle de luz del día</a>. En clase, antes de tocar nada, pide a tus alumnos que digan: «Si esta luz atraviesa el filtro, ¿qué color queda? Y si no queda nada, ¿dónde termina?».'],
      ],
      check: [
        {
          q: 'Si iluminas un filtro rojo con luz blanca, ¿de qué color es la luz que sale? ¿Y qué pasa si lo iluminas con luz azul?',
          a: 'De la luz blanca solo queda el rojo, así que sale luz roja. La luz azul es absorbida por el filtro rojo y casi no sale nada.',
        },
        {
          q: '¿Por qué se oscurece la luz cuantos más filtros de color superpones?',
          a: 'Un filtro solo absorbe y elimina la luz que no es de su color; no puede crear luz nueva. Cada capa solo reduce la luz que pasa, así que todo se oscurece.',
        },
        {
          q: 'En PRISM, ¿se enciende un cristal rojo si le llega directamente luz blanca? ¿Qué hace falta para encenderlo?',
          a: 'No se enciende. La luz blanca tiene rojo, verde y azul a la vez, y eso es distinto del color objetivo, el rojo. Primero tiene que atravesar un filtro rojo para que solo quede el rojo.',
        },
      ],
      differs: [
        'En el juego hay tres filtros (rojo, verde y azul) que conservan su propio color tal cual y eliminan por completo los demás. Un filtro real también absorbe un poco de la luz de su propio color, así que la oscurece algo, y deja pasar un poco de los otros colores.',
        'En el juego la luz no tiene brillo: los colores solo están encendidos o apagados. En la realidad, la intensidad de la luz disminuye cada vez que atraviesa un filtro.',
        'En el juego no hay filtros amarillos ni cian. Un filtro amarillo real deja pasar el rojo y el verde a la vez.',
        'Un filtro real no deja pasar un único color, sino un intervalo de longitudes de onda bastante amplio. El juego lo simplifica en tres colores: rojo, verde y azul.',
      ],
    },

    fr: {
      title: 'Filtres colorés',
      seoTitle: 'Comment fonctionne un filtre coloré : l’expérience du papier cellophane | PRISM',
      subtitle: 'PRISM, chapitre 5 « Filtering » (filtrer)',
      desc: 'Pourquoi le monde paraît-il rouge à travers un papier cellophane rouge ? Découvrez comment un filtre coloré trie la lumière grâce à une expérience avec une lampe de poche et du cellophane, pourquoi superposer des filtres assombrit tout, et comment le chapitre 5 du puzzle de lumière PRISM s’en sert.',
      definition: 'Un filtre coloré est un matériau transparent qui ne laisse passer que la lumière de sa propre couleur et absorbe presque tout le reste : la lumière blanche qui traverse un filtre rouge en ressort rouge, et la lumière bleue ne peut pas traverser un filtre rouge.',
      level: 'CM2, 6e · collège',
      minutes: '10 minutes',
      materials: 'Une lampe de poche à LED blanche, du papier cellophane rouge, vert et bleu (jaune et cyan en plus si vous en avez), des élastiques, un mur blanc ou une feuille de papier blanc, quelques objets colorés (un gobelet rouge, une feuille verte…) et une pièce sombre.',
      curriculum: 'Les programmes français ne consacrent pas de notion propre aux filtres colorés à l’école et au collège : lisez cette page comme une activité d’approfondissement. Elle est en lien avec le cycle 4 en physique-chimie, thème « Des signaux pour observer et communiquer » (lumière, couleurs), et avec la seconde, thème « Ondes et signaux » (lumière blanche, lumière colorée). L’idée que la couleur d’un objet dépend de la lumière qu’il absorbe et qu’il diffuse y trouve sa place.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Couvrez l’avant d’une lampe de poche blanche avec du papier cellophane rouge, fixez-le avec un élastique, puis, dans une pièce sombre, éclairez un mur blanc. La lampe donne une lumière blanche, et pourtant la tache sur le mur est rouge. Changez de cellophane et essayez les étapes suivantes.'],
        ['ol', [
          'Éclairez le mur à travers une seule épaisseur de cellophane rouge. Regardez si une tache rouge apparaît. Essayez aussi avec du cellophane vert et bleu.',
          'Superposez une épaisseur de cellophane vert sur le rouge, couvrez la lampe avec les deux et éclairez le mur. Observez la luminosité de la tache et comparez-la avec celle d’une seule épaisseur. Le cellophane n’est pas parfait, la tache ne devient donc pas forcément tout à fait noire, mais elle est nettement plus sombre.',
          'Éteignez la lampe et allumez la lumière de la pièce. Placez le cellophane rouge devant votre œil et regardez un objet rouge et un objet vert. Dites lequel paraît le plus clair et lequel paraît sombre.',
          '(Pour aller plus loin) Si vous avez du cellophane jaune et cyan, superposez-les et éclairez le mur blanc. Vous voyez une couleur proche du vert.',
        ]],
        ['note', '<strong>Sécurité</strong> : n’éclairez jamais directement les yeux de quelqu’un avec la lampe. N’utilisez pas de pointeur laser. Prenez une lampe qui chauffe peu, comme une lampe à LED, pour que le cellophane ne chauffe pas.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'La lumière blanche est un mélange de lumières de plusieurs couleurs (comme on l’a vu avec <a href="/fr/learn/dispersion/">la dispersion de la lumière</a>, un prisme sépare ces couleurs). Le cellophane rouge <strong>laisse passer le rouge et absorbe les autres couleurs</strong>. Seul le rouge arrive donc sur le mur. Le cellophane n’a pas fabriqué du rouge : il a retiré les autres couleurs.'],
        ['img', {
          src: '/img/learn/color-filter-fr.svg',
          alt: 'Figure : En haut : la lumière blanche traverse un filtre rouge et il n’en sort que de la lumière rouge. En bas : la lumière bleue est absorbée par le filtre rouge et ne passe pas.',
          w: 640,
          h: 310,
        }],
        ['p', 'Dans la deuxième étape, la tache s’assombrit quand on ajoute le cellophane vert pour la même raison. La lumière qui a traversé le cellophane rouge est presque uniquement rouge, et le cellophane vert absorbe le rouge. Chaque épaisseur ajoutée ne peut que retirer de la lumière, jamais en ajouter : plus on superpose de filtres, plus c’est sombre. Le cellophane jaune laisse passer le rouge et le vert, le cyan laisse passer le vert et le bleu ; en les superposant, il ne reste que le vert, la couleur que les deux laissent passer.'],
        ['p', 'C’est l’inverse de <a href="/fr/learn/light-mixing/">la synthèse des lumières</a>. Quand on mélange des lumières, on ajoute des couleurs et tout devient plus lumineux ; avec des filtres, on retire des couleurs et tout s’assombrit. Ce mélange qui retire de la lumière s’appelle la « synthèse soustractive ». Les peintures et les encres d’imprimante qui s’assombrissent quand on les mélange relèvent du même phénomène.'],
        ['h3', 'La couleur des objets suit-elle la même idée ?'],
        ['p', 'Dans la troisième étape, à travers le cellophane rouge, l’objet rouge paraît clair et l’objet vert paraît sombre. L’objet rouge renvoie bien la lumière rouge, alors que l’objet vert en renvoie très peu. La couleur d’un objet vient elle aussi de « quelles couleurs de lumière il renvoie et lesquelles il absorbe ».'],

        ['h2', 'À quoi servent les filtres ?'],
        ['ul', [
          '<strong>Photographie et cinéma</strong> : on place un filtre coloré devant l’objectif pour changer l’ambiance ou atténuer une couleur indésirable.',
          '<strong>Éclairage de scène</strong> : on glisse une feuille colorée devant un projecteur blanc pour obtenir une lumière rouge, bleue, etc.',
          '<strong>Feux de circulation</strong> : un cache coloré ne laisse sortir qu’une couleur précise de la lumière de la lampe.',
        ]],

        ['h2', 'Une scène du jeu'],
        ['p', 'Dans PRISM, le puzzle de lumière d’A Driven, les filtres apparaissent pour la première fois au chapitre 5, « Filtering » (filtrer). Un filtre ne dévie pas la lumière : il la laisse passer en ligne droite, mais <strong>ne garde que la couleur du filtre</strong>. La lumière blanche qui traverse un filtre rouge devient rouge, et quand une lumière bleue arrive sur un filtre rouge, il ne reste rien : le rayon s’arrête là. Le jeu propose trois filtres : rouge, vert et bleu.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Carte de principe du chapitre 5 de PRISM, « Filtering » (en anglais, comme dans le jeu). Sur le plateau de gauche, avant le toucher, la lumière blanche de la source de gauche est déviée vers le bas par un miroir et s’éloigne du filtre rouge et du cristal rouge. Sur le plateau de droite, après le toucher, le miroir a tourné : la lumière blanche monte, traverse le filtre rouge, il ne reste que le rouge et le cristal rouge s’allume. En dessous figurent une explication du filtrage et la règle du jeu.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Comme au chapitre 4, un cristal ne s’allume que si la couleur reçue est <strong>exactement</strong> sa couleur cible. Si la lumière blanche arrive directement sur un cristal rouge, elle contient du rouge, du vert et du bleu : le cristal reste éteint. Elle doit d’abord traverser un filtre rouge pour qu’il ne reste que le rouge. Le filtre est « la pièce qui empêche une couleur d’atteindre un cristal qui ne doit pas la recevoir ».'],
        ['p', 'La carte de principe ne montre qu’un seul filtre, mais dans tous les plateaux du chapitre 5, il faut séparer la lumière blanche en couleurs avec un <a href="/fr/learn/dispersion/">prisme</a>, diviser les faisceaux avec un <a href="/fr/learn/beam-splitter/">miroir semi-réfléchissant</a> et choisir avec des filtres les seules couleurs utiles pour les envoyer à chaque cristal. Les filtres reviennent au chapitre 6, et vous pouvez aussi les retrouver dans <a href="/fr/daily/">l’énigme de lumière du jour</a>. En classe, avant de toucher quoi que ce soit, demandez aux élèves : « Si cette lumière traverse le filtre, quelle couleur reste-t-il ? Et s’il ne reste rien, où s’arrête-t-elle ? »'],
      ],
      check: [
        {
          q: 'Si l’on éclaire un filtre rouge avec de la lumière blanche, de quelle couleur est la lumière qui en sort ? Et avec de la lumière bleue ?',
          a: 'Il ne reste que le rouge de la lumière blanche : il en sort une lumière rouge. La lumière bleue est absorbée par le filtre rouge, et presque rien n’en sort.',
        },
        {
          q: 'Pourquoi la lumière s’assombrit-elle quand on superpose plusieurs filtres colorés ?',
          a: 'Un filtre se contente d’absorber la lumière qui n’est pas de sa couleur ; il ne peut pas créer de lumière. Chaque épaisseur ne fait que réduire la lumière qui passe : tout s’assombrit.',
        },
        {
          q: 'Dans PRISM, un cristal rouge s’allume-t-il si la lumière blanche l’atteint directement ? Que faut-il pour l’allumer ?',
          a: 'Non. La lumière blanche contient à la fois du rouge, du vert et du bleu, ce qui n’est pas la couleur cible, le rouge. Elle doit d’abord traverser un filtre rouge pour qu’il ne reste que le rouge.',
        },
      ],
      differs: [
        'Le jeu a trois filtres (rouge, vert et bleu) qui gardent leur propre couleur intacte et suppriment complètement les autres. Un vrai filtre absorbe aussi un peu de sa propre couleur, ce qui l’assombrit légèrement, et laisse passer un peu des autres couleurs.',
        'Dans le jeu, la lumière n’a pas d’intensité : une couleur est seulement présente ou absente. En réalité, l’intensité de la lumière diminue à chaque filtre traversé.',
        'Le jeu n’a pas de filtre jaune ni cyan. Un vrai filtre jaune laisse passer à la fois le rouge et le vert.',
        'Un vrai filtre ne laisse pas passer une seule couleur, mais une plage de longueurs d’onde assez large. Le jeu simplifie cela en trois couleurs : rouge, vert et bleu.',
      ],
    },

    id: {
      title: 'Filter warna',
      seoTitle: 'Cara kerja filter warna: percobaan dengan kertas mika warna | PRISM',
      subtitle: 'PRISM, bab 5 “Filtering” (menyaring)',
      desc: 'Mengapa dunia terlihat merah jika dilihat lewat kertas mika merah? Pelajari cara filter warna menyaring cahaya lewat percobaan senter dan kertas mika, mengapa makin gelap jika filter ditumpuk, dan cara bab 5 gim teka-teki cahaya PRISM memakainya.',
      definition: 'Filter warna adalah bahan bening yang hanya meloloskan cahaya warnanya sendiri dan menyerap hampir semua sisanya: cahaya putih yang melewati filter merah keluar sebagai cahaya merah, sedangkan cahaya biru tidak bisa melewati filter merah.',
      level: 'Kelas 5–6 SD sampai SMP',
      minutes: '10 menit',
      materials: 'Satu senter LED cahaya putih, kertas mika (plastik bening berwarna) merah, hijau, dan biru (lebih baik lagi jika ada kuning dan sian), karet gelang, dinding putih atau selembar kertas putih, beberapa benda berwarna (gelas merah, daun hijau, dan sebagainya), dan ruangan yang gelap.',
      curriculum: 'Kurikulum Merdeka tidak memiliki capaian pembelajaran yang khusus membahas filter warna, jadi kamu bisa memakai halaman ini sebagai kegiatan pengayaan. Halaman ini berkaitan dengan materi cahaya dan sifat-sifatnya di IPA SD fase C (kelas 5–6) dan IPA SMP fase D: warna sebuah benda bergantung pada cahaya yang diserap dan dipantulkannya.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Tutup bagian depan senter putih dengan kertas mika merah, ikat dengan karet gelang, lalu di ruangan gelap arahkan ke dinding putih. Senter memancarkan cahaya putih, tetapi di dinding muncul bercak cahaya merah. Ganti-ganti kertas mikanya dan coba langkah-langkah berikut.'],
        ['ol', [
          'Sinari dinding melalui selapis kertas mika merah. Perhatikan apakah muncul bercak merah di dinding. Coba juga dengan kertas mika hijau dan biru.',
          'Tumpuk selapis kertas mika hijau di atas kertas mika merah, tutup senter dengan keduanya, lalu sinari dinding. Lihat seberapa terang bercaknya dan bandingkan dengan saat hanya selapis. Kertas mika tidak sempurna, jadi mungkin tidak benar-benar gelap, tetapi jelas terlihat lebih redup.',
          'Matikan senter dan nyalakan lampu ruangan. Pegang kertas mika merah di depan mata, lalu lihat benda merah dan benda hijau. Sebutkan mana yang terlihat lebih terang dan mana yang terlihat gelap.',
          '(Coba lebih jauh) Jika kamu punya kertas mika kuning dan sian, tumpuk keduanya dan sinari dinding putih. Akan terlihat warna yang mendekati hijau.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan arahkan cahaya senter langsung ke mata orang. Jangan memakai penunjuk laser. Pakai senter yang tidak cepat panas, seperti senter LED, agar kertas mika tidak menjadi panas.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Cahaya putih adalah campuran cahaya berbagai warna (seperti yang kamu lihat di <a href="/id/learn/dispersion/">dispersi cahaya</a>, prisma memisahkan warna-warna itu). Kertas mika merah <strong>meloloskan warna merah dan menyerap warna lainnya</strong>. Karena itu hanya warna merah yang sampai ke dinding. Kertas mika tidak membuat warna merah yang baru; ia menyaring warna lainnya.'],
        ['img', {
          src: '/img/learn/color-filter-id.svg',
          alt: 'Gambar: Atas: cahaya putih melewati filter merah dan hanya cahaya merah yang keluar. Bawah: cahaya biru diserap oleh filter merah dan tidak bisa lewat.',
          w: 640,
          h: 310,
        }],
        ['p', 'Pada langkah kedua, bercak menjadi lebih gelap saat kertas mika hijau ditumpuk karena alasan yang sama. Cahaya yang sudah melewati kertas mika merah hampir hanya tinggal merah, dan kertas mika hijau menyerap warna merah. Setiap kali ditumpuk, cahaya yang lolos hanya bisa berkurang, tidak pernah bertambah, jadi makin banyak filter yang ditumpuk, makin gelap hasilnya. Kertas mika kuning meloloskan merah dan hijau, sedangkan kertas mika sian meloloskan hijau dan biru; jika keduanya ditumpuk, hanya hijau yang tersisa, yaitu warna yang diloloskan keduanya.'],
        ['p', 'Ini kebalikan dari <a href="/id/learn/light-mixing/">pencampuran cahaya</a>. Pencampuran cahaya menambahkan warna sehingga makin terang, sedangkan filter mengurangi warna sehingga makin gelap. Pencampuran yang mengurangi cahaya seperti ini disebut pencampuran “subtraktif”. Cat dan tinta printer yang makin gelap saat dicampur juga merupakan peristiwa sejenis.'],
        ['h3', 'Apakah warna benda juga mirip idenya?'],
        ['p', 'Pada langkah ketiga, jika dilihat lewat kertas mika merah, benda merah terlihat terang dan benda hijau terlihat gelap. Benda merah memantulkan cahaya merah dengan baik, sedangkan benda hijau hanya sedikit memantulkan cahaya merah. Warna sebuah benda juga berasal dari “warna cahaya apa yang dipantulkannya dan warna cahaya apa yang diserapnya”.'],

        ['h2', 'Di mana filter dipakai?'],
        ['ul', [
          '<strong>Fotografi dan film</strong>: filter warna dipasang di depan lensa untuk mengubah suasana atau mengurangi warna yang tidak diinginkan.',
          '<strong>Lampu panggung</strong>: lembaran film berwarna dipasang di depan lampu putih untuk membuat cahaya berwarna seperti merah atau biru.',
          '<strong>Lampu lalu lintas</strong>: penutup berwarna hanya mengeluarkan satu warna tertentu dari cahaya lampunya.',
        ]],

        ['h2', 'Satu adegan dalam gim'],
        ['p', 'Dalam PRISM, gim teka-teki cahaya buatan A Driven, kepingan filter pertama kali muncul di bab 5, “Filtering” (menyaring). Filter tidak membelokkan cahaya: cahaya diteruskan lurus, tetapi <strong>hanya warna filter yang tersisa</strong>. Cahaya putih yang melewati filter merah menjadi merah, dan jika cahaya biru sampai di filter merah, tidak ada yang tersisa sehingga berkas cahaya berhenti di situ. Gim ini memiliki tiga filter: merah, hijau, dan biru.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Kartu prinsip bab 5 PRISM, “Filtering” (dalam bahasa Inggris, seperti di dalam gim). Di papan kiri, sebelum diketuk, cahaya putih dari sumber cahaya di kiri dibelokkan ke bawah oleh cermin dan menjauh dari filter merah dan kristal merah. Di papan kanan, setelah diketuk, cermin sudah berputar sehingga cahaya putih naik, melewati filter merah, hanya merah yang tersisa, dan kristal merah menyala. Di bawahnya ada penjelasan tentang penyaringan dan aturan gim.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Seperti yang kamu pelajari di bab 4, kristal hanya menyala jika warna gabungan yang diterimanya <strong>tepat sama</strong> dengan warna targetnya. Jika cahaya putih langsung mengenai kristal merah, cahaya itu berisi merah, hijau, dan biru, jadi kristal tetap padam. Cahaya harus lebih dulu melewati filter merah agar hanya merah yang tersisa. Filter adalah “kepingan yang mencegah warna yang tidak boleh diterima sebuah kristal sampai ke kristal itu”.'],
        ['p', 'Kartu prinsip hanya menunjukkan satu filter, tetapi di semua papan bab 5 kamu harus memisahkan cahaya putih menjadi warna-warna dengan <a href="/id/learn/dispersion/">prisma</a>, membagi berkas cahaya dengan <a href="/id/learn/beam-splitter/">cermin setengah tembus</a>, lalu memilih dengan filter hanya warna yang diperlukan untuk dikirim ke setiap kristal. Filter juga muncul di bab 6, dan kamu bisa menemuinya di <a href="/id/daily/">teka-teki cahaya hari ini</a>. Di kelas, sebelum mengetuk apa pun, minta murid menjawab dulu: “Jika cahaya ini melewati filter, warna apa yang tersisa? Jika tidak ada yang tersisa, di mana cahaya ini berhenti?”'],
      ],
      check: [
        {
          q: 'Jika filter merah disinari cahaya putih, cahaya warna apa yang keluar? Lalu apa yang terjadi jika disinari cahaya biru?',
          a: 'Dari cahaya putih hanya merah yang tersisa, jadi yang keluar adalah cahaya merah. Cahaya biru diserap oleh filter merah sehingga hampir tidak ada yang keluar.',
        },
        {
          q: 'Mengapa cahaya makin gelap jika makin banyak filter warna ditumpuk?',
          a: 'Filter hanya menyerap dan menyaring cahaya yang bukan warnanya sendiri; filter tidak bisa membuat cahaya baru. Setiap lapisan hanya mengurangi cahaya yang lolos, jadi makin gelap.',
        },
        {
          q: 'Di PRISM, apakah kristal merah menyala jika cahaya putih langsung mengenainya? Apa yang diperlukan untuk menyalakannya?',
          a: 'Tidak menyala. Cahaya putih berisi merah, hijau, dan biru sekaligus, sehingga berbeda dari warna target, yaitu merah. Cahaya harus lebih dulu melewati filter merah agar hanya merah yang tersisa.',
        },
      ],
      differs: [
        'Filter di dalam gim ada tiga (merah, hijau, dan biru); warnanya sendiri diloloskan utuh dan warna lainnya dihapus sepenuhnya. Filter sungguhan juga sedikit menyerap cahaya warnanya sendiri sehingga agak meredupkannya, dan sedikit meloloskan warna lain.',
        'Cahaya di dalam gim tidak punya kecerahan; warna hanya menyala atau padam. Di dunia nyata, kekuatan cahaya berkurang setiap kali melewati filter.',
        'Di dalam gim tidak ada filter kuning atau sian. Filter kuning sungguhan meloloskan merah dan hijau sekaligus.',
        'Filter sungguhan tidak meloloskan satu warna saja, tetapi rentang panjang gelombang yang cukup lebar. Gim menyederhanakannya menjadi tiga warna: merah, hijau, dan biru.',
      ],
    },

    de: {
      title: 'Farbfilter',
      seoTitle: 'Wie Farbfilter funktionieren: ein Versuch mit Farbfolie | PRISM',
      subtitle: 'PRISM, Kapitel 5 „Filtering“ (Filtern)',
      desc: 'Warum sieht die Welt durch rote Folie rot aus? Entdecke mit einem Versuch mit Taschenlampe und Farbfolie, wie ein Farbfilter Licht aussiebt, warum es dunkler wird, wenn man Filter übereinanderlegt, und wie Kapitel 5 des Lichträtsels PRISM sie einsetzt.',
      definition: 'Ein Farbfilter ist ein durchsichtiges Material, das nur Licht seiner eigenen Farbe durchlässt und fast alles andere absorbiert: Weißes Licht, das durch einen roten Filter geht, kommt rot heraus, und blaues Licht kommt durch einen roten Filter nicht hindurch.',
      level: 'Klasse 5 bis 9',
      minutes: '10 Minuten',
      materials: 'Eine LED-Taschenlampe mit weißem Licht, rote, grüne und blaue Farbfolie (Transparentfolie oder Cellophan; Gelb und Cyan sind noch besser, wenn du sie hast), Gummibänder, eine weiße Wand oder ein Blatt weißes Papier, ein paar farbige Gegenstände (ein roter Becher, ein grünes Blatt usw.) und ein dunkler Raum.',
      curriculum: 'Die Lehrpläne haben kein eigenes Thema nur für Farbfilter, deshalb kannst du diese Seite als Vertiefung nutzen. Sie steht in Verbindung mit dem Thema Licht im Sachunterricht der Grundschule und mit der Optik im Physikunterricht der Sekundarstufe I: Die Farbe eines Gegenstands hängt davon ab, welches Licht er absorbiert und welches er zurückwirft. Die genauen Inhalte unterscheiden sich je nach Bundesland.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Bedecke die Vorderseite einer weißen Taschenlampe mit roter Folie, halte sie mit einem Gummiband fest und leuchte in einem dunklen Raum auf eine weiße Wand. Die Taschenlampe gibt weißes Licht, aber auf der Wand erscheint ein roter Lichtfleck. Wechsle die Folie und probiere die folgenden Schritte aus.'],
        ['ol', [
          'Leuchte durch eine Lage rote Folie auf die Wand. Achte darauf, ob ein roter Fleck entsteht. Probiere es auch mit grüner und blauer Folie.',
          'Lege eine Lage grüne Folie auf die rote, decke die Taschenlampe mit beiden ab und leuchte auf die Wand. Sieh dir an, wie hell der Fleck ist, und vergleiche ihn mit dem bei einer Lage. Folie ist nicht perfekt, deshalb wird es vielleicht nicht ganz dunkel, aber deutlich dunkler.',
          'Schalte die Taschenlampe aus und mach das Licht im Raum an. Halte die rote Folie vor dein Auge und schau einen roten und einen grünen Gegenstand an. Sag, welcher heller und welcher dunkler aussieht.',
          '(Zum Weitermachen) Wenn du gelbe und cyanfarbene Folie hast, lege sie übereinander und leuchte damit auf die weiße Wand. Du siehst eine Farbe, die fast grün ist.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Leuchte niemandem direkt in die Augen. Benutze keinen Laserpointer. Nimm eine Lampe, die wenig Wärme abgibt, zum Beispiel eine LED-Taschenlampe, damit die Folie nicht heiß wird.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Weißes Licht ist eine Mischung aus Licht vieler Farben (wie du bei der <a href="/de/learn/dispersion/">Dispersion des Lichts</a> gesehen hast, trennt ein Prisma diese Farben). Die rote Folie <strong>lässt Rot durch und absorbiert die anderen Farben</strong>. Deshalb kommt nur Rot an der Wand an. Die Folie hat das Rot nicht neu gemacht, sondern die anderen Farben herausgefiltert.'],
        ['img', {
          src: '/img/learn/color-filter-de.svg',
          alt: 'Abbildung: Oben: Weißes Licht geht durch einen roten Filter, und nur rotes Licht kommt heraus. Unten: Blaues Licht wird vom roten Filter absorbiert und kommt nicht durch.',
          w: 640,
          h: 310,
        }],
        ['p', 'Im zweiten Schritt wird der Fleck aus demselben Grund dunkler, wenn du die grüne Folie dazulegst. Das Licht, das durch die rote Folie gekommen ist, ist fast nur noch rot, und die grüne Folie absorbiert Rot. Jede weitere Lage kann Licht nur wegnehmen, nie hinzufügen; je mehr Filter du übereinanderlegst, desto dunkler wird es. Gelbe Folie lässt Rot und Grün durch, cyanfarbene Folie Grün und Blau; legst du beide übereinander, bleibt nur Grün übrig, die Farbe, die beide durchlassen.'],
        ['p', 'Das ist die Gegenrichtung zur <a href="/de/learn/light-mixing/">Farbmischung des Lichts</a>. Beim Mischen von Licht kommen Farben hinzu, und es wird heller; mit Filtern werden Farben weggenommen, und es wird dunkler. Diese Mischung, die Licht wegnimmt, nennt man „subtraktive“ Farbmischung. Dass Malfarben und Druckertinte beim Mischen dunkler werden, ist ein Vorgang derselben Art.'],
        ['h3', 'Funktioniert die Farbe von Gegenständen ähnlich?'],
        ['p', 'Im dritten Schritt sieht der rote Gegenstand durch die rote Folie hell aus und der grüne dunkel. Der rote Gegenstand wirft rotes Licht gut zurück, der grüne dagegen kaum. Auch die Farbe eines Gegenstands kommt daher, „welche Farben des Lichts er zurückwirft und welche er absorbiert“.'],

        ['h2', 'Wo werden Filter verwendet?'],
        ['ul', [
          '<strong>Fotografie und Film</strong>: Ein Farbfilter vor dem Objektiv verändert die Stimmung oder schwächt eine unerwünschte Farbe ab.',
          '<strong>Bühnenbeleuchtung</strong>: Eine farbige Folie vor einem weißen Scheinwerfer erzeugt rotes, blaues oder anderes farbiges Licht.',
          '<strong>Ampeln</strong>: Eine farbige Abdeckung lässt vom Licht der Lampe nur eine bestimmte Farbe heraus.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'In PRISM, dem Lichträtsel von A Driven, tauchen Filterteile zum ersten Mal in Kapitel 5 „Filtering“ (Filtern) auf. Ein Filter lenkt das Licht nicht ab: Er lässt es geradeaus durch, <strong>behält aber nur die Farbe des Filters</strong>. Weißes Licht, das durch einen roten Filter geht, wird rot, und wenn blaues Licht auf einen roten Filter trifft, bleibt nichts übrig, also endet der Strahl genau dort. Das Spiel hat drei Filter: Rot, Grün und Blau.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Prinzipkarte zu Kapitel 5 von PRISM, „Filtering“ (auf Englisch, wie im Spiel). Auf dem linken Spielfeld, vor dem Tippen, wird das weiße Licht der linken Lichtquelle von einem Spiegel nach unten abgelenkt und läuft vom roten Filter und vom roten Kristall weg. Auf dem rechten Spielfeld, nach dem Tippen, hat sich der Spiegel gedreht: Das weiße Licht geht nach oben, durch den roten Filter, nur Rot bleibt übrig, und der rote Kristall leuchtet auf. Darunter stehen eine Erklärung zum Filtern und die Spielregel.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Wie du in Kapitel 4 gelernt hast, leuchtet ein Kristall nur, wenn die zusammengesetzte Farbe <strong>genau</strong> seiner Zielfarbe entspricht. Trifft weißes Licht direkt auf einen roten Kristall, enthält es Rot, Grün und Blau, also bleibt der Kristall aus. Das Licht muss zuerst durch einen roten Filter, damit nur Rot übrig bleibt. Der Filter ist „das Teil, das eine Farbe von einem Kristall fernhält, der sie nicht bekommen darf“.'],
        ['p', 'Die Prinzipkarte zeigt nur einen einzigen Filter, aber auf allen Spielfeldern von Kapitel 5 musst du weißes Licht mit einem <a href="/de/learn/dispersion/">Prisma</a> in Farben zerlegen, Strahlen mit einem <a href="/de/learn/beam-splitter/">halbdurchlässigen Spiegel</a> teilen und mit Filtern nur die nötigen Farben auswählen, um sie zu jedem Kristall zu schicken. Filter kommen auch in Kapitel 6 vor, und du kannst ihnen im <a href="/de/daily/">Lichträtsel des Tages</a> begegnen. Lass im Unterricht vor dem ersten Tippen erst sagen: „Welche Farbe bleibt übrig, wenn dieses Licht durch den Filter geht? Und wenn nichts übrig bleibt, wo endet es?“'],
      ],
      check: [
        {
          q: 'Welche Farbe hat das Licht, das herauskommt, wenn du einen roten Filter mit weißem Licht beleuchtest? Und was passiert mit blauem Licht?',
          a: 'Vom weißen Licht bleibt nur Rot übrig, also kommt rotes Licht heraus. Blaues Licht wird vom roten Filter absorbiert, und fast nichts kommt heraus.',
        },
        {
          q: 'Warum wird das Licht dunkler, je mehr Farbfilter man übereinanderlegt?',
          a: 'Ein Filter absorbiert nur das Licht, das nicht seine Farbe hat, und filtert es heraus; neues Licht kann er nicht erzeugen. Jede Lage verringert das durchgelassene Licht nur, deshalb wird es dunkler.',
        },
        {
          q: 'Leuchtet in PRISM ein roter Kristall, wenn weißes Licht ihn direkt trifft? Was braucht man, um ihn zum Leuchten zu bringen?',
          a: 'Nein. Weißes Licht enthält Rot, Grün und Blau zugleich und ist damit anders als die Zielfarbe Rot. Es muss zuerst durch einen roten Filter, damit nur Rot übrig bleibt.',
        },
      ],
      differs: [
        'Im Spiel gibt es drei Filter (Rot, Grün und Blau), die ihre eigene Farbe vollständig behalten und die anderen ganz entfernen. Ein echter Filter absorbiert auch etwas Licht seiner eigenen Farbe, macht sie also etwas dunkler, und lässt ein wenig von anderen Farben durch.',
        'Im Spiel hat Licht keine Helligkeit: Farben sind nur an oder aus. In Wirklichkeit wird das Licht jedes Mal schwächer, wenn es durch einen Filter geht.',
        'Im Spiel gibt es keine gelben oder cyanfarbenen Filter. Ein echter gelber Filter lässt Rot und Grün zugleich durch.',
        'Ein echter Filter lässt nicht genau eine Farbe durch, sondern einen ziemlich breiten Bereich von Wellenlängen. Das Spiel vereinfacht das auf drei Farben: Rot, Grün und Blau.',
      ],
    },

    'pt-BR': {
      title: 'Filtros de cor',
      seoTitle: 'Como funcionam os filtros de cor: experimento com papel celofane | PRISM',
      subtitle: 'PRISM, capítulo 5 “Filtering” (filtragem)',
      desc: 'Por que o mundo fica vermelho visto através de um papel celofane vermelho? Descubra como um filtro de cor seleciona a luz com um experimento de lanterna e celofane, por que tudo escurece quando você sobrepõe filtros e como o capítulo 5 do quebra-cabeça de luz PRISM usa isso.',
      definition: 'Um filtro de cor é um material transparente que deixa passar só a luz da sua própria cor e absorve quase todo o resto: a luz branca que atravessa um filtro vermelho sai vermelha, e a luz azul não consegue atravessar um filtro vermelho.',
      level: 'Do 5º ao 9º ano do Ensino Fundamental',
      minutes: '10 minutos',
      materials: 'Uma lanterna de LED de luz branca, papel celofane vermelho, verde e azul (se tiver amarelo e ciano, melhor ainda), elásticos, uma parede branca ou uma folha de papel branco, alguns objetos coloridos (um copo vermelho, uma folha verde etc.) e um cômodo escuro.',
      curriculum: 'A BNCC não tem uma habilidade dedicada só aos filtros de cor, então você pode usar esta página como atividade de aprofundamento. Ela se relaciona com o estudo da luz em Ciências nos anos iniciais e nos anos finais do Ensino Fundamental, incluindo a decomposição da luz branca: a cor de um objeto depende de qual luz ele absorve e qual luz ele reflete.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Cubra a frente de uma lanterna branca com papel celofane vermelho, prenda com um elástico e, num cômodo escuro, aponte para uma parede branca. A lanterna emite luz branca, mas na parede aparece uma mancha de luz vermelha. Troque o celofane e experimente os passos a seguir.'],
        ['ol', [
          'Ilumine a parede através de uma camada de celofane vermelho. Veja se aparece uma mancha vermelha. Experimente também com celofane verde e azul.',
          'Coloque uma camada de celofane verde em cima do vermelho, cubra a lanterna com os dois e ilumine a parede. Veja o quanto a mancha está clara e compare com a de uma camada só. O celofane não é perfeito, então pode ser que não fique totalmente escuro, mas fica visivelmente mais escuro.',
          'Desligue a lanterna e acenda a luz do cômodo. Coloque o celofane vermelho na frente do olho e olhe para um objeto vermelho e um verde. Diga qual parece mais claro e qual parece mais escuro.',
          '(Para ir além) Se você tiver celofane amarelo e ciano, sobreponha os dois e ilumine a parede branca. Você verá uma cor parecida com verde.',
        ]],
        ['note', '<strong>Segurança</strong>: não aponte a lanterna diretamente para os olhos de ninguém. Não use apontador laser. Use uma lanterna que esquente pouco, como uma de LED, para o celofane não esquentar.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'A luz branca é uma mistura de luzes de muitas cores (como você viu em <a href="/pt-BR/learn/dispersion/">dispersão da luz</a>, um prisma separa essas cores). O celofane vermelho <strong>deixa passar o vermelho e absorve as outras cores</strong>. Por isso, só o vermelho chega à parede. O celofane não criou o vermelho: ele tirou as outras cores.'],
        ['img', {
          src: '/img/learn/color-filter-pt-BR.svg',
          alt: 'Figura: Em cima: a luz branca atravessa um filtro vermelho e só sai luz vermelha. Embaixo: a luz azul é absorvida pelo filtro vermelho e não passa.',
          w: 640,
          h: 310,
        }],
        ['p', 'No segundo passo, a mancha escurece quando você acrescenta o celofane verde pelo mesmo motivo. A luz que atravessou o celofane vermelho é quase só vermelha, e o celofane verde absorve o vermelho. Cada camada que você acrescenta só pode tirar luz, nunca acrescentar, então quanto mais filtros você sobrepõe, mais escuro fica. O celofane amarelo deixa passar o vermelho e o verde, e o ciano deixa passar o verde e o azul; se você sobrepõe os dois, só sobra o verde, a cor que os dois deixam passar.'],
        ['p', 'Isso vai no sentido contrário da <a href="/pt-BR/learn/light-mixing/">mistura de luzes</a>. Quando misturamos luzes, somamos cores e tudo fica mais claro; com filtros, subtraímos cores e tudo escurece. Essa mistura que tira luz se chama mistura “subtrativa”. As tintas de pintura e de impressora que escurecem quando misturadas são um fenômeno do mesmo tipo.'],
        ['h3', 'A cor dos objetos funciona de um jeito parecido?'],
        ['p', 'No terceiro passo, através do celofane vermelho, o objeto vermelho parece claro e o verde parece escuro. O objeto vermelho reflete bem a luz vermelha, e o verde reflete muito pouca luz vermelha. A cor de um objeto também vem de “quais cores de luz ele reflete e quais ele absorve”.'],

        ['h2', 'Onde os filtros são usados?'],
        ['ul', [
          '<strong>Fotografia e cinema</strong>: um filtro de cor na frente da lente muda o clima da imagem ou reduz uma cor indesejada.',
          '<strong>Iluminação de palco</strong>: uma folha colorida na frente de um refletor branco produz luz vermelha, azul etc.',
          '<strong>Semáforos</strong>: uma tampa colorida só deixa sair uma cor específica da luz da lâmpada.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'Em PRISM, o quebra-cabeça de luz da A Driven, as peças de filtro aparecem pela primeira vez no capítulo 5, “Filtering” (filtragem). Um filtro não desvia a luz: deixa passar em linha reta, mas <strong>só mantém a cor do filtro</strong>. A luz branca que atravessa um filtro vermelho fica vermelha, e se a luz azul chega a um filtro vermelho não sobra nada, então o raio termina ali mesmo. O jogo tem três filtros: vermelho, verde e azul.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Cartão do princípio do capítulo 5 de PRISM, “Filtering” (em inglês, como aparece no jogo). No tabuleiro da esquerda, antes do toque, a luz branca da fonte de luz da esquerda é desviada para baixo por um espelho e se afasta do filtro vermelho e do cristal vermelho. No tabuleiro da direita, depois do toque, o espelho girou: a luz branca sobe, atravessa o filtro vermelho, só sobra o vermelho e o cristal vermelho acende. Embaixo há uma explicação da filtragem e a regra do jogo.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Como você aprendeu no capítulo 4, um cristal só acende quando a cor combinada é <strong>exatamente igual</strong> ao seu alvo. Se a luz branca chega direto a um cristal vermelho, ela contém vermelho, verde e azul, então o cristal continua apagado. Ela precisa atravessar antes um filtro vermelho para que só sobre o vermelho. O filtro é “a peça que impede que chegue a um cristal uma cor que ele não deve receber”.'],
        ['p', 'O cartão do princípio mostra um filtro só, mas em todos os tabuleiros do capítulo 5 é preciso separar a luz branca em cores com um <a href="/pt-BR/learn/dispersion/">prisma</a>, dividir os raios com um <a href="/pt-BR/learn/beam-splitter/">espelho semitransparente</a> e escolher com filtros só as cores necessárias para enviá-las a cada cristal. Os filtros também aparecem no capítulo 6, e você pode encontrá-los no <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a>. Na aula, antes de tocar em qualquer coisa, peça aos alunos que digam: “Se esta luz atravessar o filtro, que cor sobra? E se não sobrar nada, onde ela termina?”'],
      ],
      check: [
        {
          q: 'Se você ilumina um filtro vermelho com luz branca, de que cor é a luz que sai? E o que acontece se você o ilumina com luz azul?',
          a: 'Da luz branca só sobra o vermelho, então sai luz vermelha. A luz azul é absorvida pelo filtro vermelho e quase nada sai.',
        },
        {
          q: 'Por que a luz escurece quanto mais filtros de cor você sobrepõe?',
          a: 'Um filtro só absorve e elimina a luz que não é da sua cor; ele não consegue criar luz nova. Cada camada só reduz a luz que passa, então tudo escurece.',
        },
        {
          q: 'No PRISM, um cristal vermelho acende se a luz branca chega direto nele? O que é preciso para acendê-lo?',
          a: 'Não acende. A luz branca tem vermelho, verde e azul ao mesmo tempo, e isso é diferente da cor alvo, o vermelho. Primeiro ela precisa atravessar um filtro vermelho para que só sobre o vermelho.',
        },
      ],
      differs: [
        'No jogo há três filtros (vermelho, verde e azul) que mantêm a própria cor inteira e eliminam completamente as outras. Um filtro real também absorve um pouco da luz da própria cor, então a escurece um pouco, e deixa passar um pouco das outras cores.',
        'No jogo a luz não tem brilho: as cores só estão acesas ou apagadas. Na realidade, a intensidade da luz diminui toda vez que ela atravessa um filtro.',
        'No jogo não há filtros amarelos nem ciano. Um filtro amarelo real deixa passar o vermelho e o verde ao mesmo tempo.',
        'Um filtro real não deixa passar uma única cor, mas uma faixa de comprimentos de onda bem larga. O jogo simplifica isso em três cores: vermelho, verde e azul.',
      ],
    },

    vi: {
      title: 'Kính lọc màu',
      seoTitle: 'Kính lọc màu hoạt động thế nào: thí nghiệm với giấy bóng kính đỏ | PRISM',
      subtitle: 'PRISM, chương 5 “Filtering” (lọc màu)',
      desc: 'Vì sao nhìn qua giấy bóng kính đỏ thì cả thế giới ngả sang màu đỏ? Thí nghiệm với đèn pin và giấy bóng kính cho thấy kính lọc màu loại bỏ ánh sáng ra sao, vì sao chồng nhiều lớp thì tối đi, và chương 5 của trò chơi giải đố ánh sáng PRISM dùng chúng thế nào.',
      definition: 'Kính lọc màu là vật liệu trong suốt chỉ cho ánh sáng cùng màu với nó đi qua và hấp thụ phần lớn phần còn lại, nên ánh sáng trắng đi qua kính lọc đỏ thì ra màu đỏ, còn ánh sáng xanh dương không đi qua được kính lọc đỏ.',
      level: 'từ tiểu học lớp trên đến THCS',
      minutes: '10 phút',
      materials: 'Một chiếc đèn pin LED ánh sáng trắng, giấy bóng kính màu đỏ, xanh lá và xanh dương (nếu có thêm màu vàng và xanh lơ thì càng tốt), dây thun, một bức tường trắng hoặc tờ giấy trắng, vài đồ vật có màu (cốc đỏ, lá xanh) và một căn phòng tối.',
      curriculum: 'Trong Chương trình Giáo dục phổ thông 2018 của Việt Nam, ánh sáng được học ở môn Khoa học (tiểu học) và môn Khoa học tự nhiên (THCS, chủ đề ánh sáng). Trang này liên quan đến nội dung ấy nhưng không bám sát một yêu cầu cần đạt nào, nên có thể dùng như hoạt động mở rộng về màu sắc: màu của một vật phụ thuộc vào việc nó hấp thụ và phản xạ những màu ánh sáng nào.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Che phía trước chiếc đèn pin trắng bằng giấy bóng kính đỏ, cố định bằng dây thun rồi chiếu vào bức tường trắng trong phòng tối. Đèn pin phát ra ánh sáng trắng, nhưng vệt sáng trên tường lại màu đỏ. Hãy đổi giấy bóng kính để thử các bước dưới đây.'],
        ['ol', [
          'Chiếu đèn pin qua một lớp giấy bóng kính đỏ và nhìn vệt sáng. Thử cả giấy bóng kính xanh lá và xanh dương.',
          'Che đèn pin bằng giấy bóng kính đỏ, rồi đặt thêm một lớp giấy bóng kính xanh lá lên trên và chiếu. So sánh độ sáng của vệt sáng với khi chỉ có một lớp. Giấy bóng kính không hoàn hảo nên có thể không tối hẳn, nhưng rõ ràng tối đi.',
          'Tắt đèn pin và bật sáng căn phòng. Đặt giấy bóng kính đỏ trước mắt rồi nhìn một vật màu đỏ và một vật màu xanh lá. Hãy nói vật nào trông sáng hơn và vật nào trông tối hơn.',
          '(Làm thêm) Nếu có giấy bóng kính màu vàng và xanh lơ, hãy chồng chúng lại và chiếu lên tường. Bạn sẽ thấy một màu gần với xanh lá.',
        ]],
        ['note', '<strong>An toàn</strong>: không chiếu đèn pin thẳng vào mắt ai. Không dùng bút laser. Hãy dùng đèn pin LED ít nóng để giấy bóng kính không bị nóng lên.'],

        ['h2', 'Điều gì đã xảy ra?'],
        ['p', 'Ánh sáng trắng là hỗn hợp của ánh sáng nhiều màu (ở trang <a href="/vi/learn/dispersion/">sự tán sắc ánh sáng</a>, lăng kính đã tách các màu ấy ra). Giấy bóng kính đỏ <strong>cho ánh sáng đỏ đi qua và hấp thụ các màu còn lại</strong>, nên chỉ có màu đỏ tới được tường. Giấy bóng kính không tạo ra màu đỏ. Nó chỉ loại bỏ phần còn lại.'],
        ['img', {
          src: '/img/learn/color-filter-vi.svg',
          alt: 'Hình minh họa: Phía trên: ánh sáng trắng đi qua kính lọc đỏ và chỉ có ánh sáng đỏ đi ra. Phía dưới: ánh sáng xanh dương bị kính lọc đỏ hấp thụ và không đi qua được.',
          w: 640,
          h: 310,
        }],
        ['p', 'Chồng thêm giấy bóng kính xanh lá lên trên làm vệt sáng tối đi cũng vì lý do đó. Ánh sáng đã đi qua giấy bóng kính đỏ gần như toàn là ánh sáng đỏ, mà giấy bóng kính xanh lá hấp thụ ánh sáng đỏ. Mỗi lớp thêm vào chỉ có thể lấy bớt ánh sáng đi chứ không bao giờ thêm vào, nên càng nhiều kính lọc thì kết quả càng tối. Giấy bóng kính vàng cho đỏ và xanh lá đi qua, còn giấy bóng kính xanh lơ cho xanh lá và xanh dương đi qua, nên khi chồng chúng lại chỉ còn xanh lá, màu duy nhất mà cả hai đều cho đi qua.'],
        ['p', 'Đây là chiều ngược lại với <a href="/vi/learn/light-mixing/">trộn ánh sáng màu</a>. Trộn thì cộng thêm màu và sáng lên, còn lọc thì bớt đi màu và tối đi. Kiểu trộn bằng cách lấy bớt ánh sáng đi được gọi là trộn trừ. Màu vẽ và mực in cũng tối đi khi trộn vì lý do tương tự.'],
        ['h3', 'Màu của một vật có phải là ý tưởng tương tự không?'],
        ['p', 'Ở bước thứ ba, vật màu đỏ trông sáng qua giấy bóng kính đỏ còn vật màu xanh lá trông tối. Vật màu đỏ phản xạ tốt ánh sáng đỏ, còn vật màu xanh lá phản xạ rất ít ánh sáng đỏ. Màu của một vật cũng đến từ việc nó phản xạ những màu ánh sáng nào và hấp thụ những màu nào.'],

        ['h2', 'Kính lọc được dùng ở đâu?'],
        ['ul', [
          '<strong>Chụp ảnh và làm phim</strong>: kính lọc màu gắn trên ống kính làm thay đổi không khí bức ảnh hoặc loại bớt một màu không mong muốn.',
          '<strong>Ánh sáng sân khấu</strong>: một tấm màng màu đặt trước đèn trắng tạo ra ánh sáng đỏ hoặc xanh dương.',
          '<strong>Đèn giao thông</strong>: nắp màu chỉ cho một màu trong ánh sáng của bóng đèn đi ra.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Trong trò chơi giải đố ánh sáng PRISM, các mảnh kính lọc màu xuất hiện lần đầu ở chương 5 “Filtering” (lọc màu). Kính lọc không làm lệch ánh sáng. Nó cho ánh sáng đi thẳng qua nhưng <strong>chỉ giữ lại màu của chính nó</strong>. Ánh sáng trắng đi qua kính lọc đỏ thành ánh sáng đỏ, còn ánh sáng xanh dương tới kính lọc đỏ thì không còn gì, nên tia sáng kết thúc ngay tại đó. Trò chơi có kính lọc đỏ, xanh lá và xanh dương.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Thẻ nguyên lý của chương 5 PRISM, “Filtering” (lọc màu), chữ trên thẻ bằng tiếng Anh như trong trò chơi. Ở bàn chơi bên trái, trước khi chạm, ánh sáng trắng từ nguồn sáng bên trái bị một chiếc gương làm lệch xuống dưới, tránh xa kính lọc đỏ và tinh thể đỏ. Ở bàn chơi bên phải, sau khi chạm, chiếc gương đã xoay và ánh sáng trắng đi lên qua kính lọc đỏ, chỉ còn lại màu đỏ, và tinh thể đỏ sáng lên. Bên dưới là phần giải thích về lọc màu và luật chơi.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Giống như ở chương 4, tinh thể chỉ sáng khi màu sau khi cộng <strong>đúng bằng</strong> màu mục tiêu của nó. Ánh sáng trắng chiếu thẳng vào tinh thể đỏ có chứa đỏ, xanh lá và xanh dương, nên tinh thể vẫn tắt. Ánh sáng phải đi qua kính lọc đỏ trước để chỉ còn màu đỏ. Kính lọc là mảnh ngăn một màu không cho tới tinh thể không được nhận màu đó.'],
        ['p', 'Thẻ nguyên lý chỉ cho thấy một kính lọc, nhưng mọi bàn chơi ở chương 5 đều tách ánh sáng trắng thành các màu bằng <a href="/vi/learn/dispersion/">lăng kính</a>, chia tia bằng <a href="/vi/learn/beam-splitter/">gương bán mờ (bộ tách tia)</a> và dùng kính lọc để gửi đúng những màu cần thiết tới từng tinh thể. Kính lọc cũng xuất hiện ở chương 6, và bạn có thể gặp chúng trong <a href="/vi/daily/">câu đố mỗi ngày</a>. Trên lớp, trước khi chạm vào bất cứ thứ gì, hãy hỏi học sinh: sau khi một tia đi qua kính lọc thì còn lại màu gì, và nếu không còn gì thì tia kết thúc ở đâu?'],
      ],
      check: [
        {
          q: 'Khi ánh sáng trắng chiếu vào kính lọc đỏ thì ra ánh sáng gì, còn ánh sáng xanh dương thì sao?',
          a: 'Ánh sáng trắng đi ra thành màu đỏ, vì chỉ còn lại phần màu đỏ. Ánh sáng xanh dương bị kính lọc đỏ hấp thụ nên gần như không có gì đi ra.',
        },
        {
          q: 'Vì sao chồng thêm nhiều kính lọc màu thì ánh sáng tối đi?',
          a: 'Kính lọc chỉ hấp thụ những màu không phải màu của nó và không bao giờ tạo thêm ánh sáng mới. Mỗi lớp thêm vào chỉ có thể làm giảm ánh sáng đi qua.',
        },
        {
          q: 'Trong PRISM, nếu ánh sáng trắng chiếu thẳng vào tinh thể đỏ thì nó có sáng không? Nó cần gì?',
          a: 'Không. Ánh sáng trắng có cả đỏ, xanh lá và xanh dương, khác với màu đỏ mục tiêu. Ánh sáng phải đi qua kính lọc đỏ trước để chỉ còn lại màu đỏ.',
        },
      ],
      differs: [
        'Kính lọc trong trò chơi là đỏ, xanh lá hoặc xanh dương, giữ lại hoàn toàn màu của mình và loại bỏ hết phần còn lại. Kính lọc thật cũng hấp thụ một chút màu của chính nó nên làm màu đó hơi tối đi, và để lọt một ít các màu khác.',
        'Ánh sáng trong trò chơi không có độ sáng, chỉ có các màu bật hoặc tắt. Ngoài đời, ánh sáng yếu đi mỗi lần đi qua một kính lọc.',
        'Trò chơi không có kính lọc vàng hay xanh lơ. Một kính lọc vàng thật cho cả đỏ và xanh lá cùng đi qua.',
        'Kính lọc thật cho một dải bước sóng khá rộng đi qua chứ không phải đúng một màu. Trò chơi đơn giản hóa điều này thành đỏ, xanh lá và xanh dương.',
      ],
    },

    it: {
      title: 'I filtri colorati',
      seoTitle: 'Come funzionano i filtri colorati: un esperimento con il cellophane rosso | PRISM',
      subtitle: 'PRISM, capitolo 5 “Filtering” (filtrare)',
      desc: 'Perché guardando attraverso il cellophane rosso il mondo sembra rosso? Un esperimento con torcia e cellophane mostra come un filtro colorato toglie luce, perché sovrapporre i filtri scurisce e come il capitolo 5 del puzzle di luce PRISM li usa.',
      definition: 'Un filtro colorato è un materiale trasparente che lascia passare solo la luce del proprio colore e ne assorbe per lo più il resto, perciò la luce bianca che attraversa un filtro rosso esce rossa, mentre la luce blu non riesce a passare attraverso un filtro rosso.',
      level: 'dalla scuola primaria (classi alte) alla secondaria di primo grado',
      minutes: '10 minuti',
      materials: 'Una torcia LED a luce bianca, cellophane rosso, verde e blu (e anche giallo e ciano, se li hai), elastici, una parete bianca o un foglio di carta bianco, alcuni oggetti colorati (una tazza rossa, una foglia verde) e una stanza buia.',
      curriculum: 'In Italia le Indicazioni nazionali trattano la luce in scienze, nella scuola primaria e nella scuola secondaria di primo grado. Questa pagina si collega a quei contenuti ma non segue un obiettivo preciso, quindi si può usare come attività di approfondimento sui colori: il colore di un oggetto dipende da quali colori di luce assorbe e quali riflette.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Copri la parte anteriore di una torcia bianca con cellophane rosso, fissalo con un elastico e punta la torcia su una parete bianca in una stanza buia. La torcia emette luce bianca, ma la macchia sulla parete è rossa. Cambia il cellophane per provare i passaggi qui sotto.'],
        ['ol', [
          'Illumina la parete attraverso uno strato di cellophane rosso e guarda la macchia. Prova anche con cellophane verde e blu.',
          'Copri la torcia con cellophane rosso e aggiungi sopra uno strato di cellophane verde, poi accendi. Confronta la luminosità della macchia con quella ottenuta con un solo strato. Il cellophane non è perfetto, quindi può non diventare completamente buio, ma è chiaramente più scuro.',
          'Spegni la torcia e illumina la stanza. Tieni il cellophane rosso davanti all’occhio e guarda un oggetto rosso e uno verde. Di’ quale sembra più luminoso e quale più scuro.',
          '(In più) Se hai cellophane giallo e ciano, sovrapponili e illumina la parete. Vedrai un colore vicino al verde.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non puntare la luce della torcia negli occhi di nessuno. Non usare puntatori laser. Usa una torcia LED che non scaldi, così il cellophane non si surriscalda.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'La luce bianca è una miscela di luci di molti colori (nella pagina sulla <a href="/it/learn/dispersion/">dispersione della luce</a> un prisma li separava). Il cellophane rosso <strong>lascia passare il rosso e assorbe gli altri colori</strong>, perciò sulla parete arriva solo il rosso. Il cellophane non ha prodotto il rosso. Ha eliminato il resto.'],
        ['img', {
          src: '/img/learn/color-filter-it.svg',
          alt: 'Figura: In alto: la luce bianca attraversa un filtro rosso e ne esce solo luce rossa. In basso: la luce blu viene assorbita dal filtro rosso e non passa.',
          w: 640,
          h: 310,
        }],
        ['p', 'Sovrapporre sopra del cellophane verde scurisce la macchia per lo stesso motivo. La luce che ha attraversato il cellophane rosso è quasi tutta rossa, e il cellophane verde assorbe il rosso. Ogni strato in più può solo togliere luce, mai aggiungerla, quindi più filtri significano un risultato più scuro. Il cellophane giallo lascia passare rosso e verde, e quello ciano lascia passare verde e blu, perciò sovrapponendoli resta solo il verde, l’unico colore che entrambi lasciano passare.'],
        ['p', 'È la direzione opposta rispetto alla <a href="/it/learn/light-mixing/">miscela delle luci colorate</a>. Miscelare somma colori e schiarisce, filtrare toglie colori e scurisce. La miscela che toglie luce si chiama miscela sottrattiva. I colori a tempera e l’inchiostro delle stampanti si scuriscono quando li mescoli per un motivo dello stesso tipo.'],
        ['h3', 'Il colore di un oggetto segue un’idea simile?'],
        ['p', 'Nel terzo passaggio, un oggetto rosso sembra luminoso attraverso il cellophane rosso e un oggetto verde sembra scuro. L’oggetto rosso riflette bene la luce rossa, mentre quello verde riflette poca luce rossa. Anche il colore di un oggetto deriva da quali colori di luce riflette e da quali assorbe.'],

        ['h2', 'Dove si usano i filtri?'],
        ['ul', [
          '<strong>Fotografia e cinema</strong>: un filtro colorato sull’obiettivo cambia l’atmosfera o elimina un colore indesiderato.',
          '<strong>Illuminazione di scena</strong>: un foglio di pellicola colorata davanti a una lampada bianca produce luce rossa o blu.',
          '<strong>Semafori</strong>: una copertura colorata lascia uscire un solo colore della luce della lampada.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'Nel puzzle di luce PRISM, i pezzi filtro compaiono per la prima volta nel capitolo 5 “Filtering” (filtrare). Un filtro non piega la luce. La lascia passare dritta ma <strong>tiene solo il colore del filtro stesso</strong>. La luce bianca che attraversa un filtro rosso diventa rossa, e la luce blu che arriva a un filtro rosso non ha più niente da dare, quindi il raggio finisce lì. Il gioco ha filtri rossi, verdi e blu.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Scheda del principio del capitolo 5 di PRISM, “Filtering” (filtrare), con il testo in inglese, come appare nel gioco. Nel campo di gioco a sinistra, prima di toccare, la luce bianca della sorgente di luce di sinistra viene deviata verso il basso da uno specchio, lontano dal filtro rosso e dal cristallo rosso. Nel campo di gioco a destra, dopo il tocco, lo specchio è girato e la luce bianca sale attraverso il filtro rosso, lasciando solo il rosso, e il cristallo rosso si accende. Sotto ci sono una spiegazione del filtrare e la regola del gioco.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Come nel capitolo 4, un cristallo si accende solo quando il colore sommato è <strong>esattamente uguale</strong> al suo colore obiettivo. La luce bianca che colpisce direttamente un cristallo rosso contiene rosso, verde e blu, perciò il cristallo resta spento. La luce deve prima attraversare un filtro rosso, che lascia solo il rosso. Un filtro è il pezzo che impedisce a un colore di arrivare a un cristallo che non deve riceverlo.'],
        ['p', 'La scheda del principio mostra un solo filtro, ma in ogni campo di gioco del capitolo 5 si separa la luce bianca nei colori con un <a href="/it/learn/dispersion/">prisma</a>, si dividono i raggi con uno <a href="/it/learn/beam-splitter/">specchio semiriflettente (divisore di fascio)</a> e si usano i filtri per mandare a ogni cristallo solo i colori giusti. I filtri compaiono anche nel capitolo 6, e li puoi incontrare nell’<a href="/it/daily/">enigma del giorno</a>. In classe, prima di toccare qualsiasi cosa, chiedi agli alunni che colore resta dopo che un raggio passa un filtro e dove finisce il raggio se non resta niente.'],
      ],
      check: [
        {
          q: 'Che cosa esce quando la luce bianca colpisce un filtro rosso, e che cosa succede alla luce blu?',
          a: 'La luce bianca esce rossa, perché resta solo la parte rossa. La luce blu viene assorbita dal filtro rosso, quindi non esce quasi nulla.',
        },
        {
          q: 'Perché sovrapporre più filtri colorati rende la luce più scura?',
          a: 'Un filtro assorbe solo i colori che non sono i suoi e non crea mai nuova luce. Ogni strato in più può solo ridurre la luce che passa.',
        },
        {
          q: 'In PRISM, un cristallo rosso si accende se la luce bianca lo colpisce direttamente? Di che cosa ha bisogno?',
          a: 'No. La luce bianca ha insieme rosso, verde e blu, che è diverso dal rosso obiettivo. La luce deve prima attraversare un filtro rosso, in modo che resti solo il rosso.',
        },
      ],
      differs: [
        'I filtri del gioco sono rossi, verdi o blu, e tengono intero il proprio colore eliminando del tutto il resto. I filtri reali assorbono un po’ anche il proprio colore, che quindi si attenua leggermente, e lasciano passare un po’ degli altri colori.',
        'La luce nel gioco non ha luminosità, solo colori accesi o spenti. Nella realtà la luce si indebolisce a ogni filtro che attraversa.',
        'Il gioco non ha filtri gialli o ciano. Un filtro giallo reale lascia passare insieme rosso e verde.',
        'Un filtro reale lascia passare un intervallo piuttosto ampio di lunghezze d’onda, non un colore esatto. Il gioco lo semplifica in rosso, verde e blu.',
      ],
    },

    tr: {
      title: 'Renk filtreleri',
      seoTitle: 'Renk filtreleri nasıl çalışır: kırmızı selofanla bir deney | PRISM',
      subtitle: 'PRISM, 5. bölüm “Filtering” (süzmek)',
      desc: 'Kırmızı selofandan bakınca dünya neden kırmızı görünür? Bir el feneri ve selofan deneyi, renk filtresinin ışığı nasıl ayıkladığını, filtreleri üst üste koyunca neden daha karanlık olduğunu ve PRISM ışık bulmacasının 5. bölümünün onları nasıl kullandığını gösteriyor.',
      definition: 'Renk filtresi, ışıktan yalnızca kendi rengindeki kısmı geçiren ve geri kalanının çoğunu soğuran şeffaf bir malzemedir; bu yüzden beyaz ışık kırmızı filtreden geçince kırmızı çıkar, mavi ışık ise kırmızı filtreden geçemez.',
      level: 'ilkokul üst sınıflardan ortaokula',
      minutes: '10 dakika',
      materials: 'Beyaz ışıklı bir LED el feneri, kırmızı, yeşil ve mavi selofan (varsa sarı ve camgöbeği de), lastik, beyaz bir duvar ya da beyaz kâğıt, birkaç renkli nesne (kırmızı bir bardak, yeşil bir yaprak) ve karanlık bir oda.',
      curriculum: 'Türkiye’de MEB Fen Bilimleri Dersi Öğretim Programı’nda ışık, ilkokul ve ortaokul fen bilimlerinde işlenir. Bu sayfa o içeriklerle ilgilidir ama belirli bir kazanıma tam oturmaz; bu yüzden renkler üzerine ek bir etkinlik olarak kullanılabilir: bir nesnenin rengi, hangi renkteki ışığı soğurup hangisini yansıttığına bağlıdır.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Beyaz bir el fenerinin önünü kırmızı selofanla kapat, lastikle sabitle ve karanlık bir odada beyaz bir duvara tut. El feneri beyaz ışık verir ama duvardaki leke kırmızıdır. Aşağıdaki adımları denemek için selofanı değiştir.'],
        ['ol', [
          'El fenerini tek kat kırmızı selofandan geçirerek tut ve lekeye bak. Yeşil ve mavi selofanla da dene.',
          'El fenerini kırmızı selofanla kapat, üstüne bir kat yeşil selofan daha koy ve ışığı tut. Lekenin ne kadar parlak olduğuna bak ve tek katla karşılaştır. Selofan kusursuz değildir; bu yüzden tamamen kararmayabilir ama belirgin biçimde sönükleşir.',
          'El fenerini kapat ve odayı aydınlat. Kırmızı selofanı gözünün önüne tut ve kırmızı bir nesneye ve yeşil bir nesneye bak. Hangisinin daha parlak, hangisinin daha koyu göründüğünü söyle.',
          '(Ekstra) Sarı ve camgöbeği selofanın varsa ikisini üst üste koy ve ışığı beyaz duvara tut. Yeşile yakın bir renk görürsün.',
        ]],
        ['note', '<strong>Güvenlik</strong>: el feneri ışığını kimsenin gözüne doğrultma. Lazer işaretleyici kullanma. Selofan ısınmasın diye az ısınan bir LED el feneri kullan.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Beyaz ışık birçok renkteki ışığın karışımıdır (<a href="/tr/learn/dispersion/">ışığın dispersiyonu</a> sayfasında bir prizma bu renkleri ayırmıştı). Kırmızı selofan <strong>kırmızıyı geçirir, diğer renkleri soğurur</strong>; bu yüzden duvara yalnızca kırmızı ulaşır. Selofan kırmızıyı üretmedi. Geri kalanını ayıkladı.'],
        ['img', {
          src: '/img/learn/color-filter-tr.svg',
          alt: 'Şekil: Üstte: beyaz ışık kırmızı bir filtreden geçiyor ve yalnızca kırmızı ışık çıkıyor. Altta: mavi ışık kırmızı filtre tarafından soğuruluyor ve geçemiyor.',
          w: 640,
          h: 310,
        }],
        ['p', 'Üstüne yeşil selofan koymak da lekeyi aynı nedenle koyulaştırır. Kırmızı selofandan geçen ışık neredeyse tamamen kırmızıdır ve yeşil selofan kırmızıyı soğurur. Eklenen her kat ışığı yalnızca azaltabilir, asla artıramaz; bu yüzden filtre sayısı arttıkça sonuç koyulaşır. Sarı selofan kırmızıyı ve yeşili, camgöbeği selofan ise yeşili ve maviyi geçirir; bu yüzden üst üste konunca yalnızca ikisinin de geçirdiği tek renk olan yeşil kalır.'],
        ['p', 'Bu, <a href="/tr/learn/light-mixing/">renkli ışıkları karıştırmanın</a> tersi yöndür. Karıştırmak renk ekler ve parlaklaştırır, filtrelemek ise renk çıkarır ve koyulaştırır. Işığı çıkararak yapılan karışıma çıkarmalı karışım denir. Boya ve yazıcı mürekkebi de benzer bir nedenle karıştırdıkça koyulaşır.'],
        ['h3', 'Bir nesnenin rengi de benzer bir fikir mi?'],
        ['p', 'Üçüncü adımda kırmızı bir nesne kırmızı selofandan parlak, yeşil bir nesne ise koyu görünür. Kırmızı nesne kırmızı ışığı iyi yansıtır, yeşil nesne ise çok az kırmızı ışık yansıtır. Bir nesnenin rengi de hangi renkteki ışığı yansıttığından ve hangisini soğurduğundan gelir.'],

        ['h2', 'Filtreler nerelerde kullanılır?'],
        ['ul', [
          '<strong>Fotoğraf ve film</strong>: merceğe takılan renkli bir filtre havayı değiştirir ya da istenmeyen bir rengi keser.',
          '<strong>Sahne aydınlatması</strong>: beyaz bir lambanın önüne konan renkli bir film kırmızı ya da mavi ışık üretir.',
          '<strong>Trafik lambaları</strong>: renkli bir kapak, lambanın ışığından yalnızca tek bir rengi dışarı çıkarır.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'PRISM ışık bulmacasında filtre parçaları ilk kez 5. bölüm “Filtering” (süzmek) bölümünde karşına çıkar. Filtre ışığı kırmaz. Işığı düz geçirir ama <strong>yalnızca filtrenin kendi rengini tutar</strong>. Kırmızı filtreden geçen beyaz ışık kırmızı olur, kırmızı filtreye ulaşan mavi ışıktan ise geriye bir şey kalmaz; bu yüzden ışın tam orada biter. Oyunda kırmızı, yeşil ve mavi filtreler vardır.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'PRISM 5. bölümün, “Filtering” (süzme) ilke kartı; yazılar oyundaki gibi İngilizce. Soldaki tahtada, dokunmadan önce, soldaki ışık kaynağından çıkan beyaz ışık bir ayna tarafından aşağıya saptırılıyor ve kırmızı filtreden ile kırmızı kristalden uzaklaşıyor. Sağdaki tahtada, dokunduktan sonra ayna dönmüş ve beyaz ışık kırmızı filtreden yukarı geçerek yalnızca kırmızı kalıyor, kırmızı kristal yanıyor. Altta süzmenin açıklaması ve oyun kuralı var.',
          w: 680,
          h: 1052,
        }],
        ['p', '4. bölümde olduğu gibi bir kristal ancak toplanan renk hedef rengiyle <strong>tam olarak aynı</strong> olduğunda yanar. Kırmızı bir kristale doğrudan çarpan beyaz ışık kırmızı, yeşil ve mavi içerir; bu yüzden kristal sönük kalır. Işığın önce kırmızı bir filtreden geçmesi gerekir; böylece yalnızca kırmızı kalır. Filtre, bir rengin o rengi almaması gereken bir kristale ulaşmasını engelleyen parçadır.'],
        ['p', 'İlke kartı tek bir filtre gösteriyor ama 5. bölümün her tahtasında beyaz ışığı bir <a href="/tr/learn/dispersion/">prizma</a> ile renklerine ayırır, ışınları bir <a href="/tr/learn/beam-splitter/">yarı geçirgen ayna (ışın bölücü)</a> ile bölersin ve her kristale yalnızca doğru renkleri göndermek için filtreleri kullanırsın. Filtreler 6. bölümde de var ve onlarla <a href="/tr/daily/">günün bulmacası</a>nda da karşılaşabilirsin. Sınıfta, herhangi bir şeye dokunmadan önce öğrencilere şunu sor: bir ışın filtreden geçince hangi renk kalır ve hiçbir şey kalmazsa ışın nerede biter?'],
      ],
      check: [
        {
          q: 'Beyaz ışık kırmızı bir filtreye çarpınca ne çıkar, mavi ışığa ne olur?',
          a: 'Beyaz ışık kırmızı çıkar, çünkü yalnızca kırmızı kısım kalır. Mavi ışık kırmızı filtre tarafından soğurulur; bu yüzden neredeyse hiçbir şey çıkmaz.',
        },
        {
          q: 'Daha fazla renk filtresi üst üste koymak ışığı neden daha karanlık yapar?',
          a: 'Bir filtre yalnızca kendi rengi olmayan renkleri soğurur ve asla yeni ışık üretmez. Eklenen her kat, geçen ışığı yalnızca azaltabilir.',
        },
        {
          q: 'PRISM’de kırmızı bir kristale doğrudan beyaz ışık çarparsa yanar mı? Neye ihtiyacı var?',
          a: 'Hayır. Beyaz ışık kırmızı, yeşil ve maviyi birlikte taşır; bu, hedef olan kırmızıdan farklıdır. Işığın önce kırmızı bir filtreden geçmesi gerekir ki yalnızca kırmızı kalsın.',
        },
      ],
      differs: [
        'Oyundaki filtreler kırmızı, yeşil ya da mavidir; kendi renklerini tamamen korur, geri kalanı tamamen ortadan kaldırır. Gerçek filtreler kendi renklerini de biraz soğurur, bu yüzden onu hafifçe sönükleştirir ve diğer renklerden biraz geçirir.',
        'Oyundaki ışığın parlaklığı yoktur, yalnızca açık ya da kapalı renkler vardır. Gerçekte ışık her filtreden geçişte zayıflar.',
        'Oyunda sarı ya da camgöbeği filtre yoktur. Gerçek bir sarı filtre kırmızıyı ve yeşili birlikte geçirir.',
        'Gerçek bir filtre tam olarak tek bir rengi değil, oldukça geniş bir dalga boyu aralığını geçirir. Oyun bunu kırmızı, yeşil ve maviye sadeleştirir.',
      ],
    },

    'zh-Hant': {
      title: '濾色鏡',
      seoTitle: '濾色鏡的原理：透過玻璃紙看，為什麼只看得到那個顏色 | PRISM',
      subtitle: 'PRISM 第 5 章「過濾」',
      desc: '透過紅色玻璃紙看，為什麼世界會變紅？用手電筒和玻璃紙的實驗，了解濾色鏡過濾光的原理、為什麼疊越多越暗，以及光線謎題 PRISM 第 5 章。',
      definition: '濾色鏡是一種透明材料，只讓光中和自己同色的成分通過，其餘大多被吸收，所以白光通過紅色濾色鏡後只剩紅光，藍光則無法通過紅色濾色鏡。',
      level: '國小高年級到國中',
      minutes: '10 分鐘',
      materials: '白光 LED 手電筒 1 支、紅色・綠色・藍色玻璃紙（有黃色和青色的話更好）、橡皮筋、白牆或白紙、幾樣有顏色的物品（紅色杯子、綠色葉子等）、昏暗的房間。',
      curriculum: '這一頁和臺灣 108 課綱自然科學領域（國小・國中）的「光與影像」、「光的反射與折射」等主題相關。濾色鏡本身不是獨立的學習內容，可以當作延伸活動；它和「物體的顏色取決於光被吸收或反射的方式」這個觀念也能連結起來。',
      body: [
        ['h2', '小實驗'],
        ['p', '用紅色玻璃紙蓋住白光手電筒的前端，用橡皮筋固定，在昏暗的房間裡照向白牆。手電筒發出的是白光，牆上卻出現紅色的光點。換不同的玻璃紙，依序做下面的步驟。'],
        ['ol', [
          '用一層紅色玻璃紙照向牆壁，看看牆上有沒有出現紅色光點。綠色、藍色玻璃紙也試試看。',
          '在紅色玻璃紙上再疊一層綠色玻璃紙，蓋住手電筒照過去。看看牆上的光點有多亮，和只有一層的時候比較。玻璃紙並不完美，所以可能不會完全變黑，但會明顯變暗。',
          '關掉手電筒，把房間弄亮，把紅色玻璃紙放在眼前，看看紅色的東西和綠色的東西。說說看哪一個看起來比較亮，哪一個比較暗。',
          '（進階）如果有黃色和青色的玻璃紙，把兩張疊在一起照向白牆。你會看到接近綠色的顏色。',
        ]],
        ['note', '<strong>安全</strong>：不要把手電筒的光直接照向別人的眼睛。不要使用雷射筆。為了避免玻璃紙受熱，請使用 LED 手電筒這類發熱較少的手電筒。'],

        ['h2', '發生了什麼事'],
        ['p', '白光裡混合了許多顏色的光（就像在<a href="/zh-Hant/learn/dispersion/">光的色散</a>中看到的，稜鏡能把這些顏色分開）。紅色玻璃紙會<strong>讓紅光通過，吸收其餘的顏色</strong>，所以牆上只剩下紅色。玻璃紙並不是製造了紅色，而是把其他顏色濾掉了。'],
        ['img', {
          src: '/img/learn/color-filter-zh-Hant.svg',
          alt: '圖：上圖：白光通過紅色濾色鏡後，只剩紅光透出來。下圖：藍光被紅色濾色鏡吸收，無法通過。',
          w: 640,
          h: 310,
        }],
        ['p', '第二個實驗中疊上綠色玻璃紙會變暗，原因也一樣。通過紅色玻璃紙的光幾乎只剩紅色，而綠色玻璃紙會吸收紅色。每多疊一層，通過的光只會減少，不會增加，所以濾色鏡疊越多就越暗。黃色玻璃紙讓紅光和綠光通過，青色玻璃紙讓綠光和藍光通過，所以把兩張疊起來，只剩下兩者都能通過的綠色。'],
        ['p', '這和<a href="/zh-Hant/learn/light-mixing/">光的混合</a>是相反的方向。混合是把顏色加上去，所以變亮；濾色鏡是把顏色減掉，所以變暗。這種把光減掉的混合稱為「減色混合」。顏料和印表機的墨水越混越暗，也是同一類的現象。'],
        ['h3', '物體的顏色也是類似的想法嗎'],
        ['p', '第三個實驗中，透過紅色玻璃紙看，紅色的東西看起來亮，綠色的東西看起來暗。這是因為紅色的東西能把紅光反射得很好，而綠色的東西幾乎不反射紅光。物體的顏色，同樣來自「反射哪些顏色的光、吸收哪些顏色的光」。'],

        ['h2', '濾色鏡用在哪裡'],
        ['ul', [
          '<strong>攝影和電影</strong>：在鏡頭前裝上濾色鏡，可以改變氣氛，或減少不需要的顏色。',
          '<strong>舞臺燈光</strong>：在白色燈前夾上彩色濾片，就能做出紅色、藍色等顏色的燈光。',
          '<strong>紅綠燈</strong>：彩色的燈罩只讓燈光中特定顏色的光透出去。',
        ]],

        ['h2', '遊戲裡的場景'],
        ['p', 'A Driven 的光線謎題 PRISM，濾色鏡零件在第 5 章「過濾」第一次出現。濾色鏡不會讓光轉彎，而是讓光直直通過，但<strong>只留下濾色鏡那個顏色的成分</strong>。白光通過紅色濾色鏡會變成紅光，藍光照到紅色濾色鏡則什麼也不剩，光就在那個地方結束。遊戲裡的濾色鏡有紅、綠、藍三種。'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'PRISM 第 5 章「Filtering」（過濾）的原理卡，文字和遊戲裡一樣是英文。左邊「點一下之前」的棋盤上，左邊光源發出的白光被鏡子往下反射，離開了紅色濾色鏡和紅色水晶。右邊「點一下之後」的棋盤上，鏡子轉了方向，白光向上走，通過紅色濾色鏡後只剩紅光，紅色水晶亮了起來。下方是濾色鏡的說明和遊戲規則。',
          w: 680,
          h: 1052,
        }],
        ['p', '就像第 4 章學到的，水晶只有在合起來的顏色和目標<strong>完全相同</strong>時才會亮。白光直接照到紅色水晶，裡面有紅、綠、藍全部的顏色，所以不會亮。必須先通過一次紅色濾色鏡，只留下紅色，水晶才會亮。濾色鏡就是「擋住不該照到這顆水晶的顏色的裝置」。'],
        ['p', '原理卡上只有一個濾色鏡，但第 5 章的每一關都要用<a href="/zh-Hant/learn/dispersion/">稜鏡</a>把白光分成各種顏色，用<a href="/zh-Hant/learn/beam-splitter/">半透鏡（分光鏡）</a>把光束分開，再用濾色鏡挑出需要的顏色，送到各個水晶。濾色鏡在第 6 章也會出現，在<a href="/zh-Hant/daily/">每日謎題</a>裡也能遇到。上課時，請學生在點下去之前，先說說看：「這道光通過濾色鏡後會剩下什麼顏色？如果什麼都不剩，光會在哪裡結束？」'],
      ],
      check: [
        {
          q: '白光照到紅色濾色鏡，會透出什麼顏色的光？藍光照上去會怎麼樣？',
          a: '白光只剩紅色，所以透出紅光。藍光被紅色濾色鏡吸收，幾乎什麼也透不出來。',
        },
        {
          q: '為什麼濾色鏡疊越多，光就越暗？',
          a: '濾色鏡只會吸收不是自己顏色的光，把它濾掉，不會製造新的光。每多疊一層，通過的光只會減少，所以越來越暗。',
        },
        {
          q: '在 PRISM 裡，白光直接照到紅色水晶，水晶會亮嗎？要讓它亮，需要什麼？',
          a: '不會亮。白光含有紅、綠、藍全部的顏色，和目標色紅色不同。必須先讓光通過紅色濾色鏡，只留下紅色再送過去。',
        },
      ],
      differs: [
        '遊戲裡的濾色鏡有紅、綠、藍三種，自己的顏色原封不動，其餘完全去除。真實的濾色鏡連自己顏色的光也會吸收一點，所以會稍微變暗，也會讓一點其他顏色通過。',
        '遊戲裡的光沒有亮度，顏色只有亮或不亮。實際上，光每通過一次濾色鏡，強度就會減弱。',
        '遊戲裡沒有黃色或青色的濾色鏡。真實的黃色濾色鏡會讓紅光和綠光一起通過。',
        '真實的濾色鏡讓通過的不是單一顏色，而是一段相當寬的波長範圍。遊戲把它簡化成紅、綠、藍三種。',
      ],
    },

    th: {
      title: 'ฟิลเตอร์สี',
      seoTitle: 'หลักการของฟิลเตอร์สี: ทำไมมองผ่านกระดาษแก้วแล้วเห็นแต่สีนั้น | PRISM',
      subtitle: 'PRISM บทที่ 5 “Filtering” (กรองแสง)',
      desc: 'ทำไมมองผ่านกระดาษแก้วสีแดงแล้วโลกดูเป็นสีแดง เรียนรู้หลักการที่ฟิลเตอร์สีกรองแสงผ่านการทดลองด้วยไฟฉายและกระดาษแก้ว เหตุผลที่ซ้อนกันมากขึ้นแล้วยิ่งมืด และบทที่ 5 ของเกมปริศนาแสง PRISM',
      definition: 'ฟิลเตอร์สีคือวัสดุโปร่งใสที่ยอมให้ผ่านเฉพาะส่วนของแสงที่เป็นสีเดียวกับตัวเอง ส่วนที่เหลือถูกดูดกลืนไปเป็นส่วนใหญ่ แสงขาวที่ผ่านฟิลเตอร์สีแดงจึงเหลือเพียงแสงสีแดง ส่วนแสงสีน้ำเงินผ่านฟิลเตอร์สีแดงไปไม่ได้',
      level: 'ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น',
      minutes: '10 นาที',
      materials: 'ไฟฉาย LED แสงขาว 1 กระบอก กระดาษแก้วสีแดง เขียว น้ำเงิน (ถ้ามีสีเหลืองและฟ้าไซแอนด้วยจะดียิ่งขึ้น) หนังยาง ผนังสีขาวหรือกระดาษสีขาว ของมีสีสองสามชิ้น (แก้วสีแดง ใบไม้สีเขียว ฯลฯ) และห้องมืด',
      curriculum: 'หน้านี้เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง ฟิลเตอร์สีเองไม่ได้เป็นหัวข้อแยกต่างหาก จึงใช้เป็นกิจกรรมต่อยอดได้ และเชื่อมกับแนวคิดที่ว่าสีของวัตถุขึ้นอยู่กับวิธีที่วัตถุดูดกลืนและสะท้อนแสง',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ใช้กระดาษแก้วสีแดงปิดหน้าไฟฉายแสงขาว รัดด้วยหนังยางให้แน่น แล้วส่องไปที่ผนังสีขาวในห้องมืด ไฟฉายให้แสงขาว แต่บนผนังกลับเกิดจุดแสงสีแดง ลองเปลี่ยนกระดาษแก้วแล้วทำตามขั้นตอนต่อไปนี้'],
        ['ol', [
          'ส่องผ่านกระดาษแก้วสีแดงหนึ่งชั้นไปที่ผนัง แล้วดูว่าเกิดจุดสีแดงบนผนังหรือไม่ ลองกับกระดาษแก้วสีเขียวและสีน้ำเงินด้วย',
          'ซ้อนกระดาษแก้วสีเขียวทับกระดาษแก้วสีแดงอีกหนึ่งชั้น ปิดหน้าไฟฉายแล้วส่อง ดูว่าจุดบนผนังสว่างแค่ไหน และเปรียบเทียบกับตอนที่มีชั้นเดียว กระดาษแก้วไม่สมบูรณ์แบบ จึงอาจไม่มืดสนิท แต่จะมืดลงอย่างเห็นได้ชัด',
          'ปิดไฟฉายและเปิดไฟให้ห้องสว่าง ถือกระดาษแก้วสีแดงไว้หน้าตา แล้วดูของสีแดงและของสีเขียว ลองบอกว่าอันไหนดูสว่างกว่าและอันไหนดูมืดกว่า',
          '(ลองเพิ่ม) ถ้ามีกระดาษแก้วสีเหลืองและสีฟ้าไซแอน ให้ซ้อนสองแผ่นเข้าด้วยกันแล้วส่องไปที่ผนังสีขาว จะเห็นสีที่ใกล้เคียงสีเขียว',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามส่องแสงไฟฉายเข้าดวงตาของผู้อื่นโดยตรง ห้ามใช้เลเซอร์พอยน์เตอร์ ควรใช้ไฟฉายที่ร้อนน้อย เช่น ไฟฉาย LED เพื่อไม่ให้กระดาษแก้วร้อนจนเสียหาย'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แสงขาวมีแสงหลายสีผสมอยู่ (เหมือนที่เห็นในหน้า<a href="/th/learn/dispersion/">การกระจายแสง</a> ซึ่งปริซึมแยกสีเหล่านี้ออกจากกัน) กระดาษแก้วสีแดง<strong>ยอมให้แสงสีแดงผ่านและดูดกลืนสีอื่น ๆ</strong> บนผนังจึงเหลือแต่สีแดง กระดาษแก้วไม่ได้สร้างสีแดงขึ้นมาใหม่ แต่กรองสีอื่นออกไป'],
        ['img', {
          src: '/img/learn/color-filter-th.svg',
          alt: 'ภาพ: ด้านบน แสงขาวผ่านฟิลเตอร์สีแดงแล้วเหลือเพียงแสงสีแดงออกมา ด้านล่าง แสงสีน้ำเงินถูกฟิลเตอร์สีแดงดูดกลืนไว้และผ่านไปไม่ได้',
          w: 640,
          h: 310,
        }],
        ['p', 'เหตุผลที่ซ้อนกระดาษแก้วสีเขียวในการทดลองที่สองแล้วมืดลงก็เหมือนกัน แสงที่ผ่านกระดาษแก้วสีแดงมาเหลือเกือบเป็นสีแดงอย่างเดียว แต่กระดาษแก้วสีเขียวดูดกลืนสีแดง ทุกครั้งที่ซ้อนเพิ่ม แสงที่ผ่านได้มีแต่ลดลง ไม่เพิ่มขึ้น ฟิลเตอร์ยิ่งซ้อนมากจึงยิ่งมืด กระดาษแก้วสีเหลืองยอมให้แสงสีแดงและเขียวผ่าน กระดาษแก้วสีฟ้าไซแอนยอมให้แสงสีเขียวและน้ำเงินผ่าน เมื่อซ้อนกันสองแผ่นจึงเหลือเพียงสีเขียวที่ทั้งสองยอมให้ผ่าน'],
        ['p', 'นี่คือทิศทางตรงข้ามกับ<a href="/th/learn/light-mixing/">การผสมแสงสี</a> การผสมเป็นการเพิ่มสีจึงสว่างขึ้น ส่วนฟิลเตอร์เป็นการลบสีออกจึงมืดลง การผสมที่ลบแสงออกเช่นนี้เรียกว่า “การผสมแบบลบ” สีวาดและหมึกพิมพ์ยิ่งผสมยิ่งมืดก็เป็นเรื่องประเภทเดียวกัน'],
        ['h3', 'สีของวัตถุเป็นแนวคิดคล้ายกันหรือไม่'],
        ['p', 'ในการทดลองที่สาม เมื่อมองผ่านกระดาษแก้วสีแดง ของสีแดงจะดูสว่างและของสีเขียวจะดูมืด เพราะของสีแดงสะท้อนแสงสีแดงได้ดี ส่วนของสีเขียวสะท้อนแสงสีแดงได้น้อย สีของวัตถุก็มาจาก “สะท้อนแสงสีไหนและดูดกลืนแสงสีไหน” เช่นกัน'],

        ['h2', 'ฟิลเตอร์นำไปใช้ที่ไหน'],
        ['ul', [
          '<strong>การถ่ายภาพและภาพยนตร์</strong>: ติดฟิลเตอร์สีหน้าเลนส์เพื่อเปลี่ยนบรรยากาศ หรือลดสีที่ไม่ต้องการ',
          '<strong>แสงไฟบนเวที</strong>: ใส่แผ่นฟิล์มสีหน้าไฟสีขาวเพื่อทำแสงสีแดง สีน้ำเงิน และสีอื่น ๆ',
          '<strong>สัญญาณไฟจราจร</strong>: ฝาครอบสีปล่อยให้แสงจากหลอดไฟออกมาเฉพาะสีที่กำหนด',
        ]],

        ['h2', 'ฉากในเกม'],
        ['p', 'ในเกมปริศนาแสง PRISM ของ A Driven ชิ้นส่วนฟิลเตอร์สีปรากฏครั้งแรกในบทที่ 5 “Filtering” (กรองแสง) ฟิลเตอร์ไม่ได้ทำให้แสงหักเห แต่ปล่อยให้ผ่านตรง ๆ โดย<strong>เหลือเพียงส่วนที่เป็นสีของฟิลเตอร์</strong> แสงขาวที่ผ่านฟิลเตอร์สีแดงจะกลายเป็นแสงสีแดง ส่วนแสงสีน้ำเงินที่ไปถึงฟิลเตอร์สีแดงจะไม่เหลืออะไรเลย แสงจึงสิ้นสุดตรงนั้น ฟิลเตอร์ในเกมมีสามสี คือ แดง เขียว และน้ำเงิน'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'การ์ดอธิบายหลักการของ PRISM บทที่ 5 “Filtering” (กรองแสง) ข้อความบนการ์ดเป็นภาษาอังกฤษเหมือนในเกม บนกระดานทางซ้ายก่อนแตะ แสงขาวจากแหล่งกำเนิดแสงทางซ้ายถูกกระจกสะท้อนลงด้านล่าง ห่างจากฟิลเตอร์สีแดงและคริสตัลสีแดง บนกระดานทางขวาหลังแตะ กระจกหมุนไปแล้ว แสงขาวจึงขึ้นไปผ่านฟิลเตอร์สีแดงจนเหลือแต่สีแดง และคริสตัลสีแดงติด ด้านล่างมีคำอธิบายเรื่องฟิลเตอร์และกติกาของเกม',
          w: 680,
          h: 1052,
        }],
        ['p', 'เหมือนที่เรียนในบทที่ 4 คริสตัลจะติดก็ต่อเมื่อสีที่รวมกันได้<strong>ตรงกับเป้าหมายพอดี</strong> เมื่อแสงขาวไปถึงคริสตัลสีแดงโดยตรงจะมีสีแดง เขียว และน้ำเงินครบ คริสตัลจึงดับ ต้องให้ผ่านฟิลเตอร์สีแดงหนึ่งครั้งเพื่อให้เหลือแต่สีแดง คริสตัลจึงจะติด ฟิลเตอร์คือ “อุปกรณ์ที่กั้นสีที่ไม่ควรไปถึงคริสตัลอันนี้”'],
        ['p', 'การ์ดอธิบายหลักการแสดงฟิลเตอร์เพียงชิ้นเดียว แต่ทุกกระดานในบทที่ 5 ใช้<a href="/th/learn/dispersion/">ปริซึม</a>แยกแสงขาวออกเป็นสีต่าง ๆ ใช้<a href="/th/learn/beam-splitter/">กระจกกึ่งสะท้อน (ตัวแยกลำแสง)</a>แบ่งลำแสง และใช้ฟิลเตอร์เลือกเฉพาะสีที่ต้องการส่งไปที่คริสตัลแต่ละอัน ฟิลเตอร์ยังปรากฏในบทที่ 6 ด้วย และพบได้ใน<a href="/th/daily/">ปริศนาประจำวัน</a> ในห้องเรียน ลองให้นักเรียนบอกก่อนแตะว่า “แสงนี้เมื่อผ่านฟิลเตอร์จะเหลือสีอะไร และถ้าไม่เหลืออะไรเลยแสงจะสิ้นสุดที่ไหน”'],
      ],
      check: [
        {
          q: 'เมื่อส่องแสงขาวไปที่ฟิลเตอร์สีแดงจะมีแสงสีอะไรออกมา และถ้าส่องแสงสีน้ำเงินจะเกิดอะไรขึ้น',
          a: 'แสงขาวเหลือแต่สีแดง จึงมีแสงสีแดงออกมา ส่วนแสงสีน้ำเงินถูกฟิลเตอร์สีแดงดูดกลืนไว้ แทบไม่มีอะไรออกมาเลย',
        },
        {
          q: 'ทำไมซ้อนฟิลเตอร์สีหลายแผ่นแล้วยิ่งมืด',
          a: 'ฟิลเตอร์ดูดกลืนแสงที่ไม่ใช่สีของตัวเองเพื่อกรองออกเท่านั้น และสร้างแสงใหม่ไม่ได้ ทุกครั้งที่ซ้อนเพิ่ม แสงที่ผ่านได้มีแต่ลดลง จึงมืดลง',
        },
        {
          q: 'ใน PRISM ถ้าแสงขาวไปถึงคริสตัลสีแดงโดยตรง คริสตัลจะติดหรือไม่ ถ้าจะให้ติดต้องมีอะไร',
          a: 'ไม่ติด แสงขาวมีทั้งสีแดง เขียว และน้ำเงิน ซึ่งต่างจากสีเป้าหมายคือสีแดง ต้องให้ผ่านฟิลเตอร์สีแดงก่อนเพื่อให้เหลือแต่สีแดงแล้วจึงส่งไป',
        },
      ],
      differs: [
        'ฟิลเตอร์ในเกมมีสามสีคือแดง เขียว และน้ำเงิน เก็บสีของตัวเองไว้ครบและตัดสีอื่นออกหมด ฟิลเตอร์จริงดูดกลืนแสงสีของตัวเองไปบ้างเล็กน้อย จึงมืดลงเล็กน้อย และยังปล่อยสีอื่นผ่านไปบ้างเล็กน้อย',
        'แสงในเกมไม่มีความสว่าง มีเพียงสีที่ติดหรือดับ ในความเป็นจริง ทุกครั้งที่แสงผ่านฟิลเตอร์ ความเข้มของแสงจะลดลง',
        'ในเกมไม่มีฟิลเตอร์สีเหลืองหรือฟ้าไซแอน ฟิลเตอร์สีเหลืองจริงยอมให้แสงสีแดงและเขียวผ่านไปพร้อมกัน',
        'ฟิลเตอร์จริงยอมให้ความยาวคลื่นช่วงค่อนข้างกว้างผ่านได้ ไม่ใช่สีเดียวเป๊ะ ๆ เกมทำให้ง่ายขึ้นเป็นสามสีคือแดง เขียว และน้ำเงิน',
      ],
    },

    ru: {
      title: 'Цветные светофильтры',
      seoTitle: 'Как работают цветные светофильтры: опыт с красным целлофаном | PRISM',
      subtitle: 'PRISM, глава 5 «Filtering» («Фильтрация»)',
      desc: 'Почему сквозь красный целлофан мир кажется красным? Опыт с фонариком и целлофаном показывает, как цветной светофильтр отсеивает свет, почему несколько фильтров подряд делают свет темнее и как они используются в главе 5 головоломки со светом PRISM.',
      definition: 'Цветной светофильтр – это прозрачный материал, который пропускает только составляющую света своего цвета, а остальное в основном поглощает: белый свет после красного фильтра становится красным, а синий свет красный фильтр не пропускает.',
      level: 'от 5–6 классов начальной школы до основной школы',
      minutes: '10 минут',
      materials: 'Один светодиодный фонарик с белым светом, красный, зелёный и синий целлофан (жёлтый и голубой тоже, если есть), резинки, белая стена или лист белой бумаги, несколько цветных предметов (красная чашка, зелёный лист и т. п.), затемнённая комната.',
      curriculum: 'Страница связана с ФГОС: окружающий мир в начальной школе, физика в 8 классе – раздел «Световые явления». Цветные светофильтры не выделены в отдельную тему, поэтому материал можно использовать как дополнительное задание; он связан с идеей, что цвет предмета зависит от того, как предмет поглощает и отражает свет.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Закройте переднюю часть фонарика с белым светом красным целлофаном, закрепите резинкой и посветите в тёмной комнате на белую стену. Фонарик даёт белый свет, а на стене появляется красное пятно. Меняйте целлофан и выполняйте шаги ниже.'],
        ['ol', [
          'Посветите на стену через один слой красного целлофана и посмотрите, появилось ли красное пятно. Попробуйте также зелёный и синий целлофан.',
          'Положите поверх красного целлофана ещё один слой зелёного, закройте им фонарик и посветите. Посмотрите, насколько ярко пятно на стене, и сравните с одним слоем. Целлофан несовершенен, поэтому может не стать совсем темно, но заметно потемнеет.',
          'Выключите фонарик, включите в комнате свет, поднесите красный целлофан к глазам и посмотрите на красный и зелёный предметы. Скажите, какой выглядит ярче, а какой темнее.',
          '(Дополнительно) Если у вас есть жёлтый и голубой целлофан, сложите их вместе и посветите на белую стену. Вы увидите цвет, близкий к зелёному.',
        ]],
        ['note', '<strong>Безопасность</strong>: не светите фонариком людям в глаза. Не используйте лазерную указку. Берите фонарик, который мало нагревается, например светодиодный, чтобы целлофан не нагрелся.'],

        ['h2', 'Что произошло'],
        ['p', 'Белый свет – это смесь лучей многих цветов (на странице о <a href="/ru/learn/dispersion/">дисперсии света</a> призма разделяла эти цвета). Красный целлофан <strong>пропускает красный и поглощает остальные цвета</strong>, поэтому до стены доходит только красный. Целлофан не создал красный свет, он отфильтровал остальное.'],
        ['img', {
          src: '/img/learn/color-filter-ru.svg',
          alt: 'Схема: сверху белый свет проходит через красный фильтр, и выходит только красный свет. Снизу синий свет поглощается красным фильтром и не проходит.',
          w: 640,
          h: 310,
        }],
        ['p', 'Если положить сверху зелёный целлофан, пятно темнеет по той же причине. Свет, прошедший красный целлофан, почти целиком красный, а зелёный целлофан поглощает красный. Каждый дополнительный слой может только убавлять свет, но не добавлять, поэтому чем больше фильтров, тем темнее. Жёлтый целлофан пропускает красный и зелёный, а голубой пропускает зелёный и синий, поэтому, если сложить их вместе, остаётся только зелёный – единственный цвет, который пропускают оба.'],
        ['p', 'Это обратное направление по сравнению со <a href="/ru/learn/light-mixing/">смешением цветного света</a>. При смешении цвета добавляются, и становится ярче, а фильтр убирает цвета, и становится темнее. Смешение, при котором свет убирают, называют субтрактивным (вычитательным). Краски и принтерные чернила при смешивании темнеют по причине того же рода.'],
        ['h3', 'Цвет предмета – это похожая идея?'],
        ['p', 'В третьем шаге красный предмет сквозь красный целлофан выглядит ярким, а зелёный – тёмным. Красный предмет хорошо отражает красный свет, а зелёный почти не отражает красного. Цвет предмета тоже определяется тем, свет каких цветов он отражает и свет каких цветов поглощает.'],

        ['h2', 'Где применяются светофильтры'],
        ['ul', [
          '<strong>Фотография и кино</strong>: цветной фильтр на объективе меняет настроение кадра или убирает ненужный цвет.',
          '<strong>Сценическое освещение</strong>: цветная плёнка перед белой лампой даёт красный, синий и другие цвета света.',
          '<strong>Светофоры</strong>: цветная крышка выпускает из света лампы только свет определённого цвета.',
        ]],

        ['h2', 'Сцена из игры'],
        ['p', 'В головоломке со светом PRISM элементы-фильтры впервые появляются в главе 5 «Filtering» («Фильтрация»). Фильтр не преломляет свет, а пропускает его прямо, но <strong>оставляет только составляющую цвета самого фильтра</strong>. Белый свет после красного фильтра становится красным, а синий свет, дойдя до красного фильтра, не оставляет ничего, и луч заканчивается прямо там. В игре есть красные, зелёные и синие фильтры.'],
        ['img', {
          src: '/img/optics/en-ch5.webp',
          alt: 'Карточка с принципом главы 5 PRISM «Filtering» («Фильтрация»); надписи на ней английские, как в игре. На левом поле, до нажатия, белый свет от левого источника отражается зеркалом вниз, мимо красного фильтра и красного кристалла. На правом поле, после нажатия, зеркало повёрнуто, белый свет идёт вверх через красный фильтр, остаётся только красный, и красный кристалл загорается. Внизу – объяснение фильтрации и правило игры.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Как и в главе 4, кристалл загорается, только если сложившийся цвет <strong>в точности совпадает</strong> с целевым. Белый свет, попавший прямо на красный кристалл, содержит красный, зелёный и синий, поэтому кристалл не горит. Свет сначала должен пройти красный фильтр, чтобы остался только красный. Фильтр – это элемент, который не пускает цвет к кристаллу, которому он не нужен.'],
        ['p', 'На карточке с принципом показан всего один фильтр, но на каждом поле главы 5 белый свет разделяют на цвета <a href="/ru/learn/dispersion/">призмой</a>, делят лучи <a href="/ru/learn/beam-splitter/">полупрозрачным зеркалом (светоделителем)</a> и с помощью фильтров отбирают нужные цвета для каждого кристалла. Фильтры встречаются и в главе 6, а также в <a href="/ru/daily/">головоломке дня</a>. На уроке попросите учеников, прежде чем что-то нажимать, сказать: «Какой цвет останется после прохождения этого луча через фильтр, и где луч закончится, если ничего не останется?»'],
      ],
      check: [
        {
          q: 'Какой свет выйдет, если направить белый свет на красный фильтр, и что будет с синим светом?',
          a: 'Из белого света остаётся только красный, поэтому выходит красный свет. Синий свет поглощается красным фильтром, и почти ничего не выходит.',
        },
        {
          q: 'Почему при добавлении цветных фильтров свет становится темнее?',
          a: 'Фильтр только поглощает свет не своего цвета и отфильтровывает его, а новый свет создать не может. Каждый дополнительный слой лишь уменьшает проходящий свет, поэтому становится темнее.',
        },
        {
          q: 'Загорится ли в PRISM красный кристалл, если на него прямо попадёт белый свет? Что для этого нужно?',
          a: 'Не загорится. В белом свете есть красный, зелёный и синий вместе, а это отличается от целевого красного. Свет сначала должен пройти красный фильтр, чтобы остался только красный.',
        },
      ],
      differs: [
        'Фильтры в игре красные, зелёные или синие: свой цвет они сохраняют полностью, а остальные убирают полностью. Настоящие фильтры немного поглощают и свет своего цвета, поэтому слегка его притемняют, и немного пропускают другие цвета.',
        'У света в игре нет яркости: цвета только горят или не горят. В реальности при каждом прохождении через фильтр свет слабеет.',
        'В игре нет жёлтых и голубых фильтров. Настоящий жёлтый фильтр пропускает красный и зелёный вместе.',
        'Настоящий фильтр пропускает довольно широкий диапазон длин волн, а не один точный цвет. Игра упрощает это до красного, зелёного и синего.',
      ],
    },
  },
};
