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
 */
export default {
  slug: 'color-filters',
  order: 5,
  chapter: 5,
  date: '2026-11-28',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr'],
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
  },
};
