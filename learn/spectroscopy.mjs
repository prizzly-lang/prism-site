/**
 * 개념 페이지 6/7 「분광」(`/learn/spectroscopy/`)의 한·영 문구. 틀은 prism 저장소
 * `docs/OPTICS-SITE.md` 3절, 순서는 `site.mjs`의 CONCEPTS. 확인 문제(`check`)와 게임과
 * 다른 점(`differs`)은 템플릿이 본문 뒤에 그리므로 `body`에 되풀이하지 않는다.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - 6챕터 「수렴」(영어 Convergence)은 새 조각이 없다. `src/levels.json`의 6챕터 판은
 *   광원·프리즘·거울·반투명 거울·필터·결정·벽만 쓴다. 이름은 `src/engine/levels.ts`의
 *   CHAPTER_NAMES, 원리 그림은 `src/game/optics.ts`의 CMP_SYSTEM(`/img/optics/<lang>-ch6.webp`).
 * - 게임에는 스펙트럼 분석이 없다. 어두운 선(흡수선)도, 파장 눈금도, 세기 측정도 없고, 프리즘이
 *   내는 색은 빨강·초록·파랑 셋뿐이다(`src/engine/beam.ts`의 prism). 별빛과 헬륨 이야기는
 *   원리 카드의 `extra` 문장에 있는 것을 같은 내용으로 풀어 쓴다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 뜨거운 고체(백열전구의 필라멘트)의 빛은 모든 색이 이어진 띠(연속 스펙트럼)다.
 * - 뜨거운 기체는 원소마다 정해진 색의 빛만 내놓는다(방출선). 형광등의 수은 증기가 내는
 *   줄이 그 예다(안쪽 형광체의 연속 띠 위에 얹혀 보인다). 원소마다 줄의 자리가 달라 지문처럼 쓴다.
 * - 이어진 빛이 차가운 기체를 지나면 그 원소가 내놓는 색과 같은 자리의 빛을 삼켜 어두운 선(흡수선)이
 *   생긴다. 태양빛의 어두운 선(프라운호퍼선)이 그 예다.
 * - 헬륨은 1868년 일식 때 태양 스펙트럼에서 먼저 보였고(이름은 그리스어 helios, 태양),
 *   지구에서는 1895년에 찾았다.
 * - CD의 기록면은 촘촘한 홈이 있어 빛을 색별로 다른 각도로 보내는 회절 격자처럼 쓸 수 있다.
 *   프리즘의 굴절과는 원리가 다르다(색 순서가 반대이고 무늬가 여러 차례 생긴다). 본문은 「색별로 갈라 본다」까지만 쓴다.
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 이 주제는 표에 없다. 한국·NGSS·영국의 해당 성취기준을 확인하지 못했으므로 「심화」로 쓰고
 *   근거 번호를 지어내지 않는다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」. 게임이 분광이나 원소 찾기를 다룬다는 말. 적색편이.
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 */
export default {
  slug: 'spectroscopy',
  order: 6,
  chapter: 6,
  date: '2026-11-30',
  updated: '2026-12-03',
  langs: ['ko', 'en'],
  worksheet: null,
  text: {
    ko: {
      title: '분광',
      seoTitle: '분광이란: 빛을 갈라 별의 성분을 알아내는 방법 | PRISM',
      subtitle: 'PRISM 6챕터 「수렴」',
      desc: '별은 너무 멀어서 가 볼 수 없는데 무엇으로 만들어졌는지 어떻게 알까요? 빛을 색별로 갈라 보는 분광을 CD 조각 실험, 원소의 지문, 태양에서 먼저 발견된 헬륨, 빛 퍼즐 PRISM 6챕터로 알아봅니다.',
      definition: '분광은 빛을 파장(색)별로 갈라 어떤 색이 얼마나 들어 있는지 살펴보는 방법입니다. 원소마다 내거나 삼키는 색이 달라서, 별빛을 갈라 보면 별의 겉층에 어떤 원소가 있는지 알 수 있습니다.',
      level: '초등 5~6학년부터 중학생',
      minutes: '15분',
      materials: '못 쓰는 CD나 DVD 한 장(어른이 미리 잘라 둔 조각), 검은 종이, 가위, 테이프, 서로 다른 전등 몇 개(백열전구나 LED 전등, 형광등), 어두운 방.',
      curriculum: '한국 2022 개정 과학과, 미국 NGSS, 영국 KS3에서 이 주제를 직접 다루는 성취기준은 확인하지 못했습니다. 그래서 심화 활동으로 읽으면 됩니다. 바탕이 되는 빛의 분산과 색 필터를 먼저 보면 도움이 됩니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', 'CD의 반짝이는 기록면은 아주 촘촘한 홈이 파여 있어서, 빛을 색별로 다른 방향으로 보냅니다. 프리즘 대신 이것으로 빛을 색별로 갈라 볼 수 있습니다. CD 조각 하나와 몇 개의 전등만 있으면 됩니다.'],
        ['ol', [
          'CD 조각의 기록면(반짝이는 쪽)을 전등 쪽으로 향하고 눈 가까이에서 천천히 기울여 봅니다. 어느 각도에서 무지개 띠가 보일 수 있습니다. 띠가 보이지 않으면 조각을 돌려 가며 각도를 바꿔 봅니다.',
          '검은 종이 두 장의 곧은 가장자리를 1밀리미터쯤 떼어 맞대 가는 틈을 만들고, 전등 앞을 가려 틈으로만 빛이 나오게 합니다. 틈의 방향을 CD의 홈(동그란 줄) 방향과 맞추면 색 띠가 번지지 않고 또렷해집니다.',
          '백열전구나 LED 전등과 형광등을 차례로 비교합니다. 백열전구와 흰색 LED는 거의 이어진 색 띠로 보이고, 형광등은 띠 위에 밝은 줄이 띄엄띄엄 보이는지 살펴봅니다. 전등마다 띠가 어떻게 다른지 그림으로 그려 봅니다.',
        ]],
        ['note', '<strong>안전</strong>: 태양을 CD로 보지 않습니다. 눈을 다칩니다. 밝은 전등도 오래 쳐다보지 말고 잠깐씩만 봅니다. 레이저 포인터는 쓰지 않습니다. CD는 어른이 대신 잘라 주고, 자를 때 파편이 튀지 않게 천으로 덮습니다. 조각은 가장자리가 날카로우니 조심합니다. 종이 가위질도 조심합니다. 방 안 전등의 모양에 따라 잘 안 보일 수도 있으니, 안 보이면 각도와 거리를 바꿔 봅니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '흰 빛은 여러 색이 섞인 것이고, 프리즘이나 CD 같은 장치가 이 색들을 갈라 줍니다(<a href="/learn/dispersion/">빛의 분산</a>에서 본 것처럼요). 이렇게 갈라 놓은 색의 줄을 <strong>스펙트럼</strong>이라고 하고, 스펙트럼을 살펴보는 일이 분광입니다.'],
        ['p', '백열전구의 필라멘트처럼 뜨겁게 달궈진 고체의 빛은 모든 색이 끊김 없이 이어진 띠로 나옵니다. 하지만 전기로 들뜬 기체가 내는 빛은 다릅니다. 기체의 원소는 <strong>자기만의 정해진 색</strong>만 내놓기 때문에, 스펙트럼에 밝은 줄이 나타납니다. 원소마다 줄이 나타나는 자리가 달라서 마치 지문과 같습니다. 형광등은 안쪽의 형광 물질이 내는 빛이 넓게 깔려 있어서, 이어진 띠 위에 수은 기체의 줄이 얹혀 보입니다. 그래서 어떤 빛의 줄 자리를 보면 그 빛을 내는 원소를 알아낼 수 있습니다.'],
        ['img', {
          src: '/img/learn/spectrum-ko.svg',
          alt: '그림: 위 띠는 흰빛을 갈라 본 연속 스펙트럼으로, 보라(400nm 근처)부터 빨강(700nm 근처)까지 색이 끊기지 않고 이어집니다. 아래 띠는 수소 기체가 내는 빛을 갈라 본 것으로, 검은 바탕에 410, 434, 486, 656nm 네 곳에만 밝은 선이 있습니다. 원소마다 선의 위치가 달라 지문처럼 쓰입니다.',
          w: 640,
          h: 320,
        }],
        ['h3', '별 안에 무엇이 있는지 어떻게 알까'],
        ['p', '반대로 원소는 자기가 내놓는 색과 같은 색의 빛을 <strong>삼키기도</strong> 합니다. 이어진 빛이 차가운 기체를 지나가면, 그 기체의 원소가 삼킨 자리만 어두운 선으로 빠져 있습니다. 태양빛을 갈라 보면 어두운 선이 여러 개 나타나는데, 태양의 겉층 대기에 있는 원소들이 그 색을 삼킨 자국입니다.'],
        ['p', '이 방법으로 별에 가지 않고도 별이 무엇으로 만들어졌는지 알 수 있습니다. 헬륨은 1868년 일식 때 태양 스펙트럼의 낯선 노란 선으로 지구보다 먼저 알려져, 그리스어로 태양을 뜻하는 「helios」에서 이름을 얻었습니다. 지구에서 헬륨을 찾은 것은 그 뒤인 1895년입니다.'],

        ['h2', '분광은 어디에 쓰일까'],
        ['ul', [
          '<strong>천문학</strong>: 별과 먼 은하의 빛을 갈라서 성분과 온도를 알아냅니다.',
          '<strong>과학수사와 재료 검사</strong>: 아주 적은 양의 물질도 빛을 내거나 삼키는 색으로 무엇인지 확인합니다.',
          '<strong>불꽃놀이</strong>: 불꽃의 색은 안에 넣은 원소가 내놓는 색에서 나옵니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM의 6챕터 「수렴」은 <strong>새 조각이 없습니다</strong>. 지금까지 배운 조각을 이어 붙여 씁니다. 원리 카드의 장면에서는 흰 빛이 프리즘을 지나 빨강, 초록, 파랑으로 갈라지고, 거울을 돌려 초록 빛만 초록 결정으로 보냅니다.'],
        ['img', {
          src: '/img/optics/ko-ch6.webp',
          alt: 'PRISM 6챕터 「수렴」 원리 카드. 왼쪽 「탭 전」 판에서는 광원의 흰 빛이 프리즘을 지나 빨강, 초록, 파랑 세 줄기로 갈라지고, 초록 줄기는 거울에 맞아 위로 꺾여 초록 결정에서 멀어집니다. 오른쪽 「탭 후」 판에서는 거울을 돌려 초록 줄기가 아래로 꺾여 초록 결정이 켜집니다. 아래에 진짜 광학 기계에 대한 설명과 게임 규칙이 적혀 있습니다.',
          w: 680,
          h: 1052,
        }],
        ['p', '진짜 분광기는 빛을 좁히고, 프리즘으로 색을 가르고, 색별 세기를 잽니다. 게임에서 닮은 부분은 프리즘으로 색을 가르는 단계뿐입니다. 6챕터의 판에서는 <a href="/learn/dispersion/">프리즘</a>으로 색을 가르고, <a href="/learn/beam-splitter/">반투명 거울</a>로 빛줄기를 나누고, <a href="/learn/color-filters/">필터</a>로 필요 없는 색을 걸러 필요한 색만 각 결정에 보냅니다. <a href="/daily/">오늘의 빛 퍼즐</a>의 「어려움」은 5·6·7챕터를 돌아가며 나와서, 6챕터 판은 며칠에 한 번 나옵니다. 수업에서는 탭하기 전에 「이 판에서 어떤 색을 어디로 보내야 할까?」를 먼저 말해 보게 하세요.'],
        ['note', '게임이 분광 분석을 하는 것은 아닙니다. 어두운 선이나 원소 찾기는 게임에 없습니다. 게임은 프리즘, 거울, 필터로 빛줄기를 보내는 길을 찾는 퍼즐입니다.'],
      ],
      check: [
        {
          q: '백열전구의 빛과 형광등의 빛을 분광하면 스펙트럼이 어떻게 다를까요?',
          a: '백열전구의 빛은 모든 색이 끊김 없이 이어진 띠로 보입니다. 형광등은 이어진 띠 위에 정해진 색의 밝은 줄이 띄엄띄엄 보입니다. 줄은 안에 든 수은 기체가 내는 빛입니다.',
        },
        {
          q: '스펙트럼의 줄 자리를 보면 왜 원소를 알아낼 수 있을까요?',
          a: '원소마다 내거나 삼키는 빛의 색이 정해져 있고 서로 달라서, 줄이 나타나는 자리가 원소마다 지문처럼 다르기 때문입니다.',
        },
        {
          q: 'PRISM 6챕터의 원리 카드에서 초록 결정을 켜려면 무엇이 필요했나요?',
          a: '프리즘으로 흰 빛을 갈라 낸 뒤, 거울을 돌려 초록 줄기가 초록 결정에 닿게 해야 했습니다.',
        },
      ],
      differs: [
        '게임에는 스펙트럼을 보고 원소를 알아내는 장치가 없습니다. 어두운 선이나 밝은 줄도 나오지 않습니다.',
        '게임의 프리즘은 빛을 빨강, 초록, 파랑 세 줄기로만 가릅니다. 실제 스펙트럼은 수많은 색이 이어진 띠입니다.',
        '게임에는 색이 켜져 있거나 꺼져 있을 뿐, 색이 얼마나 센지 재는 일이 없습니다. 실제 분광기는 색별 세기를 재서 그래프로 그립니다.',
        '실제 분광기는 빛을 가는 틈으로 좁히는 단계가 먼저 있습니다. 게임의 광원은 처음부터 가는 한 줄기입니다.',
      ],
    },

    en: {
      title: 'Spectroscopy',
      seoTitle: 'Spectroscopy: How Light Reveals What Stars Are Made Of | PRISM',
      subtitle: 'PRISM chapter 6 “Convergence”',
      desc: 'Stars are too far to visit, so how do we know what they are made of? A CD experiment shows how splitting light by color reveals the elements inside, why helium was found in the Sun first, and how chapter 6 of the PRISM light puzzle ties it together.',
      definition: 'Spectroscopy is a way of splitting light into its colors (wavelengths) to see which colors are present and how strong they are. Each element gives off or absorbs its own colors, so splitting starlight shows which elements are in the outer layers of a star.',
      level: 'Ages 10 to 14',
      minutes: '15 minutes',
      materials: 'A spare CD or DVD (a piece an adult has cut in advance), black paper, scissors, tape, a few different lamps (an incandescent or LED bulb and a fluorescent light), and a dark room.',
      curriculum: 'We have not confirmed a standard that covers this topic directly in the Korean 2022 science curriculum, the US NGSS or England’s KS3. Treat it as an extension activity. It helps to read the dispersion of light and color filters pages first.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'The shiny side of a CD has extremely fine grooves that send light of different colors in different directions. You can use it instead of a prism to split light into colors. All you need is a piece of CD and a few lamps.'],
        ['ol', [
          'Hold a piece of CD with its shiny side toward a lamp and tilt it slowly near your eye. At some angle you may see a rainbow band. If you do not see one, turn the piece and change the angle.',
          'Hold the straight edges of two sheets of black paper about 1 millimeter apart to make a thin slit, and block the lamp so light comes only through the slit. Lining the slit up with the grooves of the CD (the circular tracks) keeps the colored band sharp instead of blurred.',
          'Compare an incandescent or LED bulb with a fluorescent light. The incandescent and white LED bulbs should show a nearly smooth band of colors. Look for bright lines spaced apart on top of the band from the fluorescent light. Draw how the band differs for each lamp.',
        ]],
        ['note', '<strong>Safety</strong>: never look at the Sun through a CD, because it can damage your eyes. Do not stare at bright lamps either, just glance. Do not use a laser pointer. An adult should cut the CD, covering it with cloth so no fragments fly. The piece has sharp edges, so handle it with care. Be careful with the scissors for the paper too. The effect depends on the lamp, so if you cannot see it, change the angle and distance.'],

        ['h2', 'What happened'],
        ['p', 'White light is a mixture of colors, and a device like a prism or a CD pulls them apart (as the page on <a href="/learn/dispersion/">dispersion of light</a> showed). The strip of colors that comes out is called a <strong>spectrum</strong>, and studying spectra is spectroscopy.'],
        ['p', 'Light from a hot solid, such as the filament of an incandescent bulb, comes out as a smooth band with every color in it. Light from a gas excited by electricity is different. The atoms of each element give off <strong>only their own particular colors</strong>, so the spectrum shows bright lines. The lines fall in different places for each element, like a fingerprint. A fluorescent tube also has a coating that glows over a wide range of colors, so the lines of its mercury gas sit on top of a smooth band. So the positions of the lines tell you which element is giving off the light.'],
        ['img', {
          src: '/img/learn/spectrum-en.svg',
          alt: 'Diagram: The top band is the continuous spectrum of white light, running without a break from violet near 400 nm to red near 700 nm. The bottom band is light from hydrogen gas: on a black background there are bright lines only at 410, 434, 486 and 656 nm. Each element has lines in its own places, like a fingerprint.',
          w: 640,
          h: 320,
        }],
        ['h3', 'How do we know what is inside a star?'],
        ['p', 'The reverse also happens: an element can <strong>swallow</strong> light of the same colors it gives off. When a smooth band of light passes through a cooler gas, dark lines are missing at the colors that gas swallowed. Split sunlight and you see many dark lines, left by elements in the Sun’s outer atmosphere that took those colors.'],
        ['p', 'This is how we can tell what a star is made of without going there. Helium first showed up as an unfamiliar yellow line in the Sun’s spectrum during an eclipse in 1868, before anyone had found it on Earth, and its name comes from “helios,” the Greek word for the Sun. It was found on Earth in 1895.'],

        ['h2', 'Where spectroscopy is used'],
        ['ul', [
          '<strong>Astronomy</strong>: splitting the light of stars and faraway galaxies shows what they contain and how hot they are.',
          '<strong>Forensics and materials testing</strong>: even a tiny amount of material can be identified by the colors it gives off or swallows.',
          '<strong>Fireworks</strong>: the colors of the flames come from the colors given off by the elements put inside.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'Chapter 6 “Convergence” of the light puzzle PRISM has <strong>no new piece</strong>. It chains together the pieces you learned so far. In the scene on the principle card, white light goes through a prism and splits into red, green and blue, and a turned mirror sends just the green light to a green crystal.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'The principle card for PRISM chapter 6, Convergence. In the left board, before a tap, white light from the emitter goes through a prism and splits into red, green and blue beams, and the green beam hits a mirror and bends up, away from the green crystal. In the right board, after a tap, the mirror has turned and the green beam bends down so the green crystal lights up. Below are an explanation of real optical instruments and the game rule.',
          w: 680,
          h: 1188,
        }],
        ['p', 'A real spectrometer narrows the light, splits the colors with a prism, and measures how strong each color is. The only similar step in the game is splitting colors with a prism. Chapter 6 boards split colors with a <a href="/learn/dispersion/">prism</a>, divide beams with a <a href="/learn/beam-splitter/">beam splitter</a>, and use <a href="/learn/color-filters/">filters</a> to block unwanted colors so each crystal gets just the right ones. The “hard” puzzle of <a href="/daily/">today’s light puzzles</a> rotates through chapters 5, 6 and 7, so a chapter 6 board comes up every few days. In class, ask students which color has to go where before they tap anything.'],
        ['note', 'The game does not do spectral analysis. It has no dark lines and no element finding. It is a puzzle about finding paths for beams with prisms, mirrors and filters.'],
      ],
      check: [
        {
          q: 'How does the spectrum of an incandescent bulb differ from that of a fluorescent light?',
          a: 'An incandescent bulb gives a smooth band with every color in it. A fluorescent light shows bright lines at particular colors, spaced apart, on top of a smooth band. The lines come from the mercury gas inside.',
        },
        {
          q: 'Why can the positions of lines in a spectrum tell us which element is there?',
          a: 'Each element gives off or swallows its own particular colors, different from every other element, so the lines fall in different places like a fingerprint.',
        },
        {
          q: 'On the PRISM chapter 6 principle card, what did it take to light the green crystal?',
          a: 'The prism first had to split the white light, and then the mirror had to be turned so the green beam hit the green crystal.',
        },
      ],
      differs: [
        'The game has no device that reads a spectrum to find an element. It shows no dark or bright lines.',
        'The game’s prism splits light into just three beams: red, green and blue. A real spectrum is a band of countless colors.',
        'In the game a color is simply on or off, and nothing measures how strong it is. A real spectrometer measures the strength of each color and plots it on a graph.',
        'A real spectrometer first narrows the light with a thin slit. The light source in the game starts out as a single thin beam.',
      ],
    },
  },
};
