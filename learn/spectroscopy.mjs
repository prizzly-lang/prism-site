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
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 분량·구성은 ko와 같다(절·단계·문단·그림·확인 문제·다른 점 하나씩 대응). 「오늘의 빛 퍼즐」 링크는 /ja/daily/·/zh-Hans/daily/로.
 *   교육과정은 ko처럼 「직접 다루는 단원은 확인하지 못함, 발전(拓展)」으로 쓰고 일본 中1「光と音」·중국 八年级「光的色散」을 바탕으로만 들었다.
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 LOMLOE(초등 3주기 흰빛의 분해, ESO 물리화학의 빛)와 프랑스 seconde 「Ondes et signaux」(분산, 방출 스펙트럼)에 「이어진다」 수준으로 잇고 심화 활동이라고 밝혔다. 게임이 두 언어를 지원하지 않아 원리 카드는 영어판(en-ch6.webp)을 쓰고, 원리 그림은 spectrum-es/fr.svg다.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 es·fr처럼 「직접 다루는 기준은 확인하지 못함, 심화」로 쓰고 인도네시아 Kurikulum Merdeka(IPA SD fase C·SMP fase D), 독일 Lehrplan(Sachunterricht·Sekundarstufe I 광학, 주마다 다름), 브라질 BNCC(Ciências 초·중)에 「이어진다」 수준으로만 이었다. BNCC 번호는 쓰지 않았다. 원리 카드는 영어판(en-ch6.webp), 원리 그림은 spectrum-id/de/pt-BR.svg. 형광등은 id 「lampu neon」(인도네시아 일상어), de 「Leuchtstoffröhre」, pt-BR 「lâmpada fluorescente」.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다.
 */
export default {
  slug: 'spectroscopy',
  order: 6,
  chapter: 6,
  date: '2026-11-30',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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

    ja: {
      title: '分光',
      seoTitle: '分光とは？光を分けて星の成分を調べる方法 | PRISM',
      subtitle: 'PRISM 第6章「収束」',
      desc: '星は遠すぎて行けないのに、何でできているかがなぜわかるのでしょう？光を色ごとに分けて調べる分光を、CDのかけらの実験、元素の指紋、太陽で先に見つかったヘリウム、光のパズルPRISM第6章で説明します。',
      definition: '分光とは、光を波長（色）ごとに分けて、どの色がどれだけふくまれているかを調べる方法です。元素ごとに出す色や吸収する色がちがうので、星の光を分ければ、星の表面の層にどんな元素があるかがわかります。',
      level: '小学校高学年〜中学生',
      minutes: '15分',
      materials: '使わなくなったCDかDVD1枚（大人が前もって切ったかけら）、黒い紙、はさみ、テープ、種類のちがう電灯いくつか（白熱電球かLED電球、蛍光灯）、暗い部屋。',
      curriculum: '学習指導要領で分光を直接扱う単元は確認できていません。発展的な活動として読んでください。中学校1年「光と音」で学ぶ、白い光がプリズムでいろいろな色に分かれることが土台になるので、光の分散と色フィルターのページを先に読むと理解しやすくなります。',
      body: [
        ['h2', '小さな実験'],
        ['p', 'CDのきらきらした記録面には、とても細かいみぞがきざまれていて、光を色ごとにちがう向きへ送ります。プリズムのかわりに、これで光を色ごとに分けて見ることができます。CDのかけら1つと、電灯がいくつかあれば十分です。'],
        ['ol', [
          'CDのかけらの記録面（きらきらした面）を電灯のほうへ向け、目の近くでゆっくりかたむけます。ある角度で虹色の帯が見えることがあります。見えなければ、かけらを回しながら角度を変えてみます。',
          '黒い紙2枚のまっすぐなふちを1ミリメートルほどはなして合わせ、細いすきまを作ります。電灯の前をおおって、すきまからだけ光が出るようにします。すきまの向きをCDのみぞ（丸い線）の向きにそろえると、色の帯がにじまずにはっきりします。',
          '白熱電球かLED電球と、蛍光灯を順にくらべます。白熱電球や白いLEDはほぼつながった色の帯に見え、蛍光灯は帯の上に明るい線がとびとびに見えるか、よく見ます。電灯ごとに帯がどうちがうか、絵にかいてみます。',
        ]],
        ['note', '<strong>安全</strong>：CDで太陽を見てはいけません。目をいためます。明るい電灯も長く見つめず、ちらっと見るだけにします。レーザーポインターは使いません。CDは大人が切り、切るときはかけらが飛ばないよう布でおおいます。かけらはふちがするどいので気をつけます。紙をはさみで切るときも気をつけます。部屋の電灯の形によっては見えにくいこともあるので、見えなければ角度と距離を変えてみます。'],

        ['h2', '何が起きたのか'],
        ['p', '白い光はいろいろな色がまざったもので、プリズムやCDのような道具がこの色を分けてくれます（<a href="/ja/learn/dispersion/">光の分散</a>で見たとおりです）。こうして分けた色の並びを<strong>スペクトル</strong>といい、スペクトルを調べることが分光です。'],
        ['p', '白熱電球のフィラメントのように熱く熱せられた固体の光は、すべての色がとぎれずにつながった帯になります。ところが、電気でエネルギーをもらった気体が出す光はちがいます。気体の元素は<strong>自分だけの決まった色</strong>しか出さないので、スペクトルに明るい線があらわれます。線があらわれる位置は元素ごとにちがい、まるで指紋のようです。蛍光灯は内側の蛍光物質が出す光が広く重なっているので、つながった帯の上に水銀の気体の線がのって見えます。だから、ある光の線の位置を見れば、その光を出している元素がわかります。'],
        ['img', {
          src: '/img/learn/spectrum-ja.svg',
          alt: '図：上の帯は白い光を分けた連続スペクトルで、紫（400nm付近）から赤（700nm付近）まで色がとぎれずにつながっています。下の帯は水素ガスが出す光を分けたもので、黒い背景に410、434、486、656nmの4か所だけ明るい線があります。元素ごとに線の位置がちがうので、指紋のように使えます。',
          w: 640,
          h: 320,
        }],
        ['h3', '星の中に何があるか、どうしてわかるの？'],
        ['p', '反対に、元素は自分が出す色と同じ色の光を<strong>吸収する</strong>こともあります。つながった光が冷たい気体を通りぬけると、その気体の元素が吸収した位置だけが暗い線になってぬけます。太陽の光を分けると暗い線がたくさんあらわれます。太陽の表面の大気にある元素が、その色を吸収したあとです。'],
        ['p', 'この方法で、星まで行かなくても星が何でできているかがわかります。ヘリウムは1868年の日食のとき、太陽のスペクトルの見なれない黄色の線として地球より先に知られ、ギリシャ語で太陽を意味する「helios」から名前がつきました。地球でヘリウムが見つかったのは、そのあとの1895年です。'],

        ['h2', '分光はどこで使われている？'],
        ['ul', [
          '<strong>天文学</strong>：星や遠い銀河の光を分けて、成分や温度を調べます。',
          '<strong>科学捜査や材料の検査</strong>：ごく少しの物質でも、出す色や吸収する色から何かを確かめます。',
          '<strong>花火</strong>：花火の色は、中に入れた元素が出す色から生まれます。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMの第6章「収束」には、<strong>新しいピースがありません</strong>。これまでに学んだピースをつなげて使います。原理カードの場面では、白い光がプリズムを通って赤・緑・青に分かれ、鏡を回して緑の光だけを緑の結晶に送ります。'],
        ['img', {
          src: '/img/optics/ja-ch6.webp',
          alt: 'PRISM第6章「収束」の原理カード。タップ前の盤面では、光源の白い光がプリズムを通って赤・緑・青の3本に分かれ、緑の光は鏡に当たって上へ曲がり、緑の結晶から外れます。タップ後の盤面では鏡が回って緑の光が下へ曲がり、緑の結晶が灯ります。下に本物の光学装置の説明とゲームのルールが書かれています。',
          w: 680,
          h: 1152,
        }],
        ['p', '本物の分光器は、光を細くしぼり、プリズムで色を分け、色ごとの強さを測ります。ゲームで似ているのは、プリズムで色を分ける段階だけです。第6章の盤面では、<a href="/ja/learn/dispersion/">プリズム</a>で色を分け、<a href="/ja/learn/beam-splitter/">ハーフミラー</a>で光を分け、<a href="/ja/learn/color-filters/">色フィルター</a>でいらない色をこし取って、必要な色だけを各結晶に送ります。<a href="/ja/daily/">今日のパズル</a>の「むずかしい」は第5・6・7章を順番に回って出るので、第6章の盤面は数日に1回出てきます。授業では、タップする前に「この盤面では、どの色をどこへ送ればいい？」と言わせてみてください。'],
        ['note', 'ゲームが分光分析をするわけではありません。暗い線や元素さがしはゲームにはありません。ゲームは、プリズム、鏡、フィルターで光の通り道を見つけるパズルです。'],
      ],
      check: [
        {
          q: '白熱電球の光と蛍光灯の光を分光すると、スペクトルはどうちがうでしょう？',
          a: '白熱電球の光は、すべての色がとぎれずにつながった帯に見えます。蛍光灯は、つながった帯の上に決まった色の明るい線がとびとびに見えます。線は中に入っている水銀の気体が出す光です。',
        },
        {
          q: 'スペクトルの線の位置を見ると、なぜ元素がわかるのでしょう？',
          a: '元素ごとに出す色や吸収する色が決まっていて、たがいにちがうので、線があらわれる位置が元素ごとに指紋のようにちがうからです。',
        },
        {
          q: 'PRISM第6章の原理カードで、緑の結晶を灯すには何が必要でしたか？',
          a: 'プリズムで白い光を分けてから、鏡を回して緑の光が緑の結晶に当たるようにする必要がありました。',
        },
      ],
      differs: [
        'ゲームには、スペクトルを見て元素を調べる装置はありません。暗い線や明るい線も出てきません。',
        'ゲームのプリズムは光を赤・緑・青の3本にしか分けません。実際のスペクトルは、数えきれない色がつながった帯です。',
        'ゲームでは色がついているか消えているかだけで、色の強さを測ることはありません。実際の分光器は色ごとの強さを測ってグラフにします。',
        '実際の分光器には、まず光を細いすきまでしぼる段階があります。ゲームの光源ははじめから細い1本の光です。',
      ],
    },

    'zh-Hans': {
      title: '分光',
      seoTitle: '分光与光谱：把光分开，就能知道恒星由什么组成 | PRISM',
      subtitle: 'PRISM 第 6 章“汇聚”',
      desc: '恒星远得去不了，我们怎么知道它们由什么组成？用 CD 碎片的实验、元素的“指纹”、先在太阳上发现的氦，以及光线解谜游戏 PRISM 第 6 章，讲清把光按颜色分开来看的分光。',
      definition: '分光是把光按波长（颜色）分开，看看里面有哪些颜色、各有多强的方法。每种元素发出或吸收的颜色都不一样，所以把星光分开，就能知道恒星外层有哪些元素。',
      level: '小学高年级 · 初中',
      minutes: '15 分钟',
      materials: '一张不用的 CD 或 DVD（由大人事先剪好的碎片），黑纸，剪刀，胶带，几盏不同的灯（白炽灯或 LED 灯、荧光灯），一个暗的房间。',
      curriculum: '我们没有在义务教育课程标准里找到直接讲分光的内容，可作为拓展活动来读。初中物理八年级“光现象”中的光的色散（白光经三棱镜分成多种色光）是它的基础，先看光的色散和滤色片两页会更容易理解。',
      body: [
        ['h2', '一个小实验'],
        ['p', 'CD 亮闪闪的记录面上刻着非常细密的纹路，能把不同颜色的光送往不同的方向。我们可以用它代替三棱镜，把光按颜色分开来看。只要一块 CD 碎片和几盏灯就够了。'],
        ['ol', [
          '把 CD 碎片的记录面（亮闪闪的一面）朝向灯，放在眼前慢慢倾斜。在某个角度可能会看到一条彩虹色的光带。看不到的话，转动碎片换个角度试试。',
          '把两张黑纸的直边对齐，中间留出约 1 毫米的细缝，挡在灯前，让光只从细缝里出来。把细缝的方向和 CD 纹路（一圈圈的线）的方向对齐，彩色光带就不会模糊，而是变得清楚。',
          '依次比较白炽灯或 LED 灯和荧光灯。白炽灯和白光 LED 看起来是几乎连续的彩色光带；仔细看荧光灯的光带上有没有一条条分开的亮线。把每盏灯的光带有什么不同画下来。',
        ]],
        ['note', '<strong>安全</strong>：不要用 CD 看太阳，会伤害眼睛。明亮的灯也不要长时间盯着看，只看一下就好。不要使用激光笔。CD 由大人来剪，剪的时候用布盖住，以免碎片飞出。碎片边缘很锋利，拿的时候要小心。用剪刀剪纸时也要小心。房间里灯的形状不同，可能不太容易看到，看不到时可以改变角度和距离。'],

        ['h2', '发生了什么'],
        ['p', '白光是多种颜色混在一起的光，三棱镜或 CD 这样的工具能把这些颜色分开（就像在<a href="/zh-Hans/learn/dispersion/">光的色散</a>里看到的）。这样分开排列的颜色叫作<strong>光谱</strong>，研究光谱就是分光。'],
        ['p', '像白炽灯灯丝这样被烧得很热的固体，发出的光是所有颜色连续不断的光带。可是通电后被激发的气体发出的光就不一样了。气体中的元素只发出<strong>自己特定的几种颜色</strong>，所以光谱上会出现亮线。每种元素亮线出现的位置都不同，就像指纹一样。荧光灯里的荧光物质发出的光铺得很宽，所以在连续的光带上还叠着汞蒸气的亮线。因此，看一束光的谱线位置，就能知道是哪种元素发出了这束光。'],
        ['img', {
          src: '/img/learn/spectrum-zh-Hans.svg',
          alt: '图：上面的带是白光分开后的连续光谱，从紫色（400nm 附近）到红色（700nm 附近）颜色连续不断。下面的带是氢气发出的光分开后的样子：黑色背景上只有 410、434、486、656nm 四处亮线。每种元素的谱线位置不同，可以像指纹一样用来辨认。',
          w: 640,
          h: 320,
        }],
        ['h3', '怎么知道恒星里有什么'],
        ['p', '反过来，元素也会<strong>吸收</strong>和自己发出的颜色相同的光。连续的光穿过较冷的气体时，被这种气体的元素吸收的位置就会缺掉，变成暗线。把太阳光分开，会看到许多暗线，那是太阳外层大气里的元素吸收了这些颜色留下的痕迹。'],
        ['p', '用这个方法，不用去恒星上也能知道恒星由什么组成。氦是在 1868 年日食时，作为太阳光谱里一条陌生的黄线，比在地球上更早被人知道的，它的名字来自希腊语中表示太阳的“helios”。在地球上找到氦，是之后的 1895 年。'],

        ['h2', '分光用在哪里'],
        ['ul', [
          '<strong>天文学</strong>：把恒星和遥远星系的光分开，测出它们的成分和温度。',
          '<strong>刑侦和材料检测</strong>：哪怕只有一点点物质，也能根据它发出或吸收的颜色确认是什么。',
          '<strong>烟花</strong>：烟花的颜色来自里面加入的元素发出的颜色。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 第 6 章“汇聚”<strong>没有新零件</strong>，要把前面学过的零件串起来用。原理卡片上的场景是：白光穿过三棱镜分成红、绿、蓝三束，转动镜子，只把绿光送到绿色结晶。'],
        ['img', {
          src: '/img/optics/zh-Hans-ch6.webp',
          alt: 'PRISM 第 6 章“汇聚”原理卡片。点击前的盘面里，光源的白光穿过三棱镜分成红、绿、蓝三束，绿光照到镜子后向上转，离开了绿色结晶；点击后镜子转过来，绿光向下转，绿色结晶点亮。下方是真实光学仪器的说明和游戏规则。',
          w: 680,
          h: 1052,
        }],
        ['p', '真正的分光仪器先把光收窄，再用三棱镜把颜色分开，然后测出每种颜色有多强。游戏里与它相似的只有用三棱镜分开颜色这一步。第 6 章的关卡要用<a href="/zh-Hans/learn/dispersion/">三棱镜</a>分开颜色，用<a href="/zh-Hans/learn/beam-splitter/">半透镜</a>把光分成几束，用<a href="/zh-Hans/learn/color-filters/">滤色片</a>滤掉不需要的颜色，只把需要的颜色送到各个结晶。<a href="/zh-Hans/daily/">每日谜题</a>的“困难”题轮流出自第 5、6、7 章，所以第 6 章的关卡每隔几天出现一次。上课时，可以让学生在点击之前先说“这一关要把什么颜色送到哪里？”'],
        ['note', '游戏并不做光谱分析，里面没有暗线，也没有辨认元素。游戏是用三棱镜、镜子和滤色片为光束找路线的解谜。'],
      ],
      check: [
        {
          q: '把白炽灯的光和荧光灯的光分开来看，光谱有什么不同？',
          a: '白炽灯的光是所有颜色连续不断的光带。荧光灯是在连续的光带上，叠着几条分开的、特定颜色的亮线。亮线是灯里汞蒸气发出的光。',
        },
        {
          q: '为什么看光谱里谱线的位置就能知道是哪种元素？',
          a: '因为每种元素发出或吸收的颜色是固定的，而且各不相同，所以谱线出现的位置像指纹一样因元素而异。',
        },
        {
          q: '在 PRISM 第 6 章的原理卡片里，要点亮绿色结晶需要做什么？',
          a: '先用三棱镜把白光分开，再转动镜子，让绿光照到绿色结晶上。',
        },
      ],
      differs: [
        '游戏里没有通过看光谱来辨认元素的装置，也不会出现暗线或亮线。',
        '游戏里的三棱镜只把光分成红、绿、蓝三束。真实的光谱是无数颜色连在一起的光带。',
        '游戏里颜色只有“有”和“没有”，不测量颜色有多强。真实的分光仪器会测量每种颜色的强度并画成图表。',
        '真实的分光仪器先要用细缝把光收窄。游戏里的光源一开始就是一束细光。',
      ],
    },
    es: {
      title: 'Espectroscopia',
      seoTitle: 'Qué es la espectroscopia: cómo la luz revela de qué están hechas las estrellas | PRISM',
      subtitle: 'PRISM, capítulo 6 «Convergence» (convergencia)',
      desc: 'Las estrellas están demasiado lejos para visitarlas, así que ¿cómo sabemos de qué están hechas? Descubre la espectroscopia, que separa la luz por colores, con un experimento con un trozo de CD, la huella dactilar de los elementos, el helio descubierto primero en el Sol y el capítulo 6 del puzle de luz PRISM.',
      definition: 'La espectroscopia es una forma de separar la luz por longitudes de onda (colores) para ver qué colores contiene y en qué cantidad. Cada elemento emite o absorbe sus propios colores, así que al separar la luz de una estrella podemos saber qué elementos hay en sus capas exteriores.',
      level: '5.º y 6.º de primaria · ESO',
      minutes: '15 minutos',
      materials: 'Un CD o DVD que ya no sirva (un trozo que un adulto haya cortado antes), papel negro, tijeras, cinta adhesiva, varias lámparas distintas (una bombilla incandescente o LED y un fluorescente) y una habitación a oscuras.',
      curriculum: 'No hemos confirmado ningún saber básico del currículo LOMLOE que trate este tema directamente, así que puedes usar esta página como actividad de ampliación. Se relaciona con la descomposición de la luz blanca del tercer ciclo de primaria (Conocimiento del Medio Natural, Social y Cultural) y con el estudio de la luz en Física y Química de la ESO. Ayuda leer antes las páginas sobre la dispersión de la luz y los filtros de color.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'La cara brillante de un CD, donde se graban los datos, tiene surcos finísimos que envían la luz de cada color en una dirección distinta. Puedes usarla en lugar de un prisma para separar la luz por colores. Solo necesitas un trozo de CD y unas cuantas lámparas.'],
        ['ol', [
          'Pon la cara grabada (la brillante) del trozo de CD mirando hacia una lámpara e inclínalo despacio cerca del ojo. Con cierto ángulo puede aparecer una franja de arcoíris. Si no la ves, gira el trozo y cambia el ángulo.',
          'Junta los bordes rectos de dos hojas de papel negro dejando una separación de 1 milímetro más o menos para formar una rendija estrecha, y tapa la lámpara de modo que la luz solo salga por la rendija. Si orientas la rendija en la misma dirección que los surcos del CD (las líneas circulares), la franja de colores se ve nítida en lugar de borrosa.',
          'Compara una bombilla incandescente o LED con un fluorescente. La incandescente y la LED blanca deberían verse como una franja de colores casi continua; en el fluorescente, busca líneas brillantes separadas encima de la franja. Dibuja en qué se diferencia la franja de cada lámpara.',
        ]],
        ['note', '<strong>Seguridad</strong>: no mires el Sol a través del CD; puedes dañarte los ojos. Tampoco mires fijamente una lámpara brillante durante mucho rato: hazlo solo un momento. No uses punteros láser. El CD debe cortarlo un adulto, cubriéndolo con un trapo para que no salten trozos. Los bordes del trozo cortan, así que manéjalo con cuidado. Ten cuidado también al recortar el papel con las tijeras. Según la forma de las lámparas de la habitación puede que no se vea bien; si no lo ves, cambia el ángulo y la distancia.'],

        ['h2', '¿Qué ha pasado?'],
        ['p', 'La luz blanca es una mezcla de colores, y aparatos como un prisma o un CD separan esos colores (como viste en <a href="/es/learn/dispersion/">la dispersión de la luz</a>). La banda de colores que se obtiene se llama <strong>espectro</strong>, y estudiar los espectros es la espectroscopia.'],
        ['p', 'La luz de un sólido muy caliente, como el filamento de una bombilla incandescente, sale como una franja en la que todos los colores van seguidos, sin cortes. Pero la luz que emite un gas excitado por la electricidad es distinta. Los elementos de un gas solo emiten <strong>sus propios colores, siempre los mismos</strong>, así que en el espectro aparecen líneas brillantes. Las líneas caen en lugares distintos para cada elemento, como si fueran una huella dactilar. En un fluorescente, la sustancia fluorescente del interior emite luz de muchos colores, de modo que las líneas del vapor de mercurio aparecen encima de una franja continua. Por eso, mirando dónde están las líneas de una luz, se puede saber qué elemento la emite.'],
        ['img', {
          src: '/img/learn/spectrum-es.svg',
          alt: 'Figura: La banda de arriba es el espectro continuo de la luz blanca: va sin cortes desde el violeta, cerca de 400 nm, hasta el rojo, cerca de 700 nm. La banda de abajo es la luz del hidrógeno gaseoso: sobre un fondo negro solo hay líneas brillantes en 410, 434, 486 y 656 nm. Cada elemento tiene sus líneas en lugares propios, como una huella dactilar.',
          w: 640,
          h: 320,
        }],
        ['h3', '¿Cómo sabemos qué hay dentro de una estrella?'],
        ['p', 'Al revés, un elemento también puede <strong>absorber</strong> luz de los mismos colores que emite. Cuando una luz continua atraviesa un gas más frío, faltan, en forma de líneas oscuras, justo los colores que han absorbido los elementos de ese gas. Si separas la luz del Sol, aparecen muchas líneas oscuras: son las marcas de los colores que han absorbido los elementos de la atmósfera exterior del Sol.'],
        ['p', 'Con este método podemos saber de qué está hecha una estrella sin ir hasta ella. El helio se conoció en 1868, durante un eclipse, como una línea amarilla desconocida en el espectro del Sol, antes que en la Tierra, y por eso recibió su nombre de «helios», la palabra griega para el Sol. En la Tierra no se encontró hasta 1895.'],

        ['h2', '¿Dónde se usa la espectroscopia?'],
        ['ul', [
          '<strong>Astronomía</strong>: se separa la luz de las estrellas y de galaxias lejanas para averiguar su composición y su temperatura.',
          '<strong>Ciencia forense y análisis de materiales</strong>: incluso una cantidad muy pequeña de una sustancia se puede identificar por los colores de luz que emite o absorbe.',
          '<strong>Fuegos artificiales</strong>: los colores de los fuegos vienen de los colores que emiten los elementos que llevan dentro.',
        ]],

        ['h2', 'Una escena del juego'],
        ['p', 'El capítulo 6 de PRISM, el puzle de luz de A Driven, se llama «Convergence» (convergencia) y <strong>no tiene piezas nuevas</strong>: combina las piezas que has aprendido hasta ahora. En la escena de la tarjeta del principio, la luz blanca atraviesa un prisma y se separa en rojo, verde y azul, y al girar un espejo solo la luz verde llega al cristal verde.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Tarjeta del principio del capítulo 6 de PRISM, «Convergence» (en inglés, como aparece en el juego). En el tablero de la izquierda, antes de tocar, la luz blanca del emisor atraviesa un prisma y se separa en tres rayos, rojo, verde y azul; el rayo verde choca con un espejo, se desvía hacia arriba y se aleja del cristal verde. En el tablero de la derecha, después de tocar, el espejo ha girado, el rayo verde se desvía hacia abajo y el cristal verde se enciende. Debajo hay una explicación sobre los instrumentos ópticos reales y la regla del juego.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Un espectroscopio de verdad estrecha la luz, separa los colores con un prisma y mide la intensidad de cada color. Lo único que se le parece en el juego es el paso de separar los colores con un prisma. En los tableros del capítulo 6 separas los colores con un <a href="/es/learn/dispersion/">prisma</a>, divides los rayos con un <a href="/es/learn/beam-splitter/">espejo semitransparente</a> y quitas con <a href="/es/learn/color-filters/">filtros</a> los colores que sobran para enviar a cada cristal solo los que necesita. El nivel «difícil» del <a href="/es/daily/">puzle de luz del día</a> va rotando entre los capítulos 5, 6 y 7, así que cada pocos días sale un tablero del capítulo 6. En clase, antes de tocar nada, pide a tus alumnos que digan: «En este tablero, ¿qué color hay que enviar y adónde?».'],
        ['note', 'El juego no hace análisis espectral. No tiene líneas oscuras ni sirve para identificar elementos. Es un puzle en el que buscas el camino de los rayos de luz con prismas, espejos y filtros.'],
      ],
      check: [
        {
          q: 'Si analizas con espectroscopia la luz de una bombilla incandescente y la de un fluorescente, ¿en qué se diferencian sus espectros?',
          a: 'La luz de la bombilla incandescente se ve como una franja en la que todos los colores van seguidos, sin cortes. En el fluorescente se ven líneas brillantes de colores concretos, separadas entre sí, encima de una franja continua. Esas líneas son la luz que emite el vapor de mercurio de su interior.',
        },
        {
          q: '¿Por qué mirando dónde están las líneas de un espectro se puede saber de qué elemento se trata?',
          a: 'Porque cada elemento emite o absorbe unos colores de luz concretos, distintos de los de los demás, así que el lugar donde aparecen las líneas cambia de un elemento a otro, como una huella dactilar.',
        },
        {
          q: 'En la tarjeta del principio del capítulo 6 de PRISM, ¿qué hacía falta para encender el cristal verde?',
          a: 'Había que separar la luz blanca con el prisma y luego girar el espejo para que el rayo verde llegara al cristal verde.',
        },
      ],
      differs: [
        'En el juego no hay ningún aparato que mire un espectro para identificar un elemento. Tampoco aparecen líneas oscuras ni líneas brillantes.',
        'El prisma del juego solo separa la luz en tres rayos: rojo, verde y azul. Un espectro real es una franja de innumerables colores seguidos.',
        'En el juego los colores solo están encendidos o apagados; nada mide su intensidad. Un espectroscopio real mide la intensidad de cada color y la representa en una gráfica.',
        'Un espectroscopio real empieza estrechando la luz con una rendija fina. En el juego, el emisor da desde el principio un único rayo fino.',
      ],
    },

    fr: {
      title: 'Spectroscopie',
      seoTitle: 'La spectroscopie : comment la lumière révèle la composition des étoiles | PRISM',
      subtitle: 'PRISM, chapitre 6 « Convergence » (convergence)',
      desc: 'Les étoiles sont bien trop loin pour qu’on aille les voir : comment savoir de quoi elles sont faites ? Découvrez la spectroscopie, qui décompose la lumière par couleurs, avec une expérience au morceau de CD, l’empreinte des éléments, l’hélium découvert d’abord dans le Soleil et le chapitre 6 du puzzle de lumière PRISM.',
      definition: 'La spectroscopie consiste à décomposer la lumière selon ses longueurs d’onde (ses couleurs) pour voir quelles couleurs elle contient et en quelle quantité. Chaque élément émet ou absorbe ses propres couleurs : en décomposant la lumière d’une étoile, on peut savoir quels éléments se trouvent dans ses couches extérieures.',
      level: 'CM2, 6e · collège',
      minutes: '15 minutes',
      materials: 'Un CD ou un DVD hors d’usage (un morceau découpé à l’avance par un adulte), du papier noir, des ciseaux, du ruban adhésif, plusieurs lampes différentes (une ampoule à incandescence ou à LED et un tube fluorescent) et une pièce sombre.',
      curriculum: 'À l’école et au collège, aucun programme français ne traite directement ce sujet : lisez cette page comme une activité d’approfondissement. Elle est en lien avec la seconde, thème « Ondes et signaux », qui aborde la lumière blanche, la dispersion par un prisme et les spectres d’émission (spectres continus et spectres de raies). Il est utile de lire d’abord les pages sur la dispersion de la lumière et les filtres colorés.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'La face brillante d’un CD, où sont gravées les données, porte des sillons extrêmement serrés qui envoient la lumière de chaque couleur dans une direction différente. On peut s’en servir à la place d’un prisme pour décomposer la lumière par couleurs. Il suffit d’un morceau de CD et de quelques lampes.'],
        ['ol', [
          'Tournez la face gravée (le côté brillant) du morceau de CD vers une lampe et inclinez-le lentement près de votre œil. Sous un certain angle, une bande arc-en-ciel peut apparaître. Si vous ne la voyez pas, faites tourner le morceau et changez l’angle.',
          'Rapprochez les bords droits de deux feuilles de papier noir en laissant un écart d’environ 1 millimètre pour former une fente étroite, et masquez la lampe pour que la lumière ne sorte que par la fente. Si vous orientez la fente dans le même sens que les sillons du CD (les lignes circulaires), la bande de couleurs devient nette au lieu d’être floue.',
          'Comparez une ampoule à incandescence ou à LED avec un tube fluorescent. L’ampoule à incandescence et la LED blanche devraient donner une bande de couleurs presque continue ; pour le tube fluorescent, cherchez des raies brillantes espacées par-dessus la bande. Dessinez en quoi la bande diffère d’une lampe à l’autre.',
        ]],
        ['note', '<strong>Sécurité</strong> : ne regardez jamais le Soleil à travers le CD, vous pourriez vous abîmer les yeux. Ne fixez pas non plus longtemps une lampe vive : regardez-la seulement par moments. N’utilisez pas de pointeur laser. Un adulte découpe le CD à votre place, en le couvrant d’un tissu pour que les éclats ne volent pas. Les bords du morceau sont coupants : manipulez-le avec précaution. Faites aussi attention en découpant le papier avec les ciseaux. Selon la forme des lampes de la pièce, l’effet peut être difficile à voir ; dans ce cas, changez l’angle et la distance.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'La lumière blanche est un mélange de couleurs, et des objets comme un prisme ou un CD séparent ces couleurs (comme on l’a vu avec <a href="/fr/learn/dispersion/">la dispersion de la lumière</a>). La bande de couleurs ainsi obtenue s’appelle un <strong>spectre</strong>, et l’étude des spectres, c’est la spectroscopie.'],
        ['p', 'La lumière d’un solide chauffé très fort, comme le filament d’une ampoule à incandescence, forme une bande où toutes les couleurs se suivent sans interruption. Mais la lumière émise par un gaz excité par l’électricité est différente. Les éléments d’un gaz n’émettent que <strong>leurs propres couleurs, toujours les mêmes</strong> : des raies brillantes apparaissent dans le spectre. Ces raies se trouvent à des places différentes pour chaque élément, comme une empreinte digitale. Dans un tube fluorescent, la substance fluorescente qui tapisse l’intérieur émet une lumière étalée sur beaucoup de couleurs : les raies de la vapeur de mercure apparaissent par-dessus une bande continue. C’est pourquoi la place des raies d’une lumière permet de savoir quel élément l’émet.'],
        ['img', {
          src: '/img/learn/spectrum-fr.svg',
          alt: 'Figure : La bande du haut est le spectre continu de la lumière blanche : il va sans interruption du violet, vers 400 nm, au rouge, vers 700 nm. La bande du bas est la lumière de l’hydrogène gazeux : sur un fond noir, il n’y a de raies brillantes qu’à 410, 434, 486 et 656 nm. Chaque élément a ses raies à des places qui lui sont propres, comme une empreinte digitale.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Comment savoir ce que contient une étoile ?'],
        ['p', 'À l’inverse, un élément peut aussi <strong>absorber</strong> la lumière des mêmes couleurs que celles qu’il émet. Quand une lumière continue traverse un gaz plus froid, il manque, sous forme de raies sombres, exactement les couleurs absorbées par les éléments de ce gaz. Si l’on décompose la lumière du Soleil, de nombreuses raies sombres apparaissent : ce sont les traces des couleurs absorbées par les éléments de l’atmosphère extérieure du Soleil.'],
        ['p', 'Grâce à cette méthode, on peut savoir de quoi est faite une étoile sans s’y rendre. L’hélium a été repéré en 1868, lors d’une éclipse, sous la forme d’une raie jaune inconnue dans le spectre du Soleil, avant d’être connu sur Terre ; il tire d’ailleurs son nom de « hélios », le mot grec qui désigne le Soleil. On ne l’a trouvé sur Terre qu’en 1895.'],

        ['h2', 'À quoi sert la spectroscopie ?'],
        ['ul', [
          '<strong>Astronomie</strong> : on décompose la lumière des étoiles et des galaxies lointaines pour connaître leur composition et leur température.',
          '<strong>Police scientifique et analyse des matériaux</strong> : même une toute petite quantité de matière peut être identifiée grâce aux couleurs de lumière qu’elle émet ou absorbe.',
          '<strong>Feux d’artifice</strong> : les couleurs des feux viennent des couleurs émises par les éléments qu’on y a mis.',
        ]],

        ['h2', 'Une scène du jeu'],
        ['p', 'Le chapitre 6 de PRISM, le puzzle de lumière d’A Driven, s’intitule « Convergence » (convergence) et <strong>n’apporte aucune pièce nouvelle</strong> : il combine les pièces apprises jusque-là. Dans la scène de la carte de principe, la lumière blanche traverse un prisme et se sépare en rouge, vert et bleu, puis on fait tourner un miroir pour n’envoyer que la lumière verte vers le cristal vert.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Carte de principe du chapitre 6 de PRISM, « Convergence » (en anglais, comme dans le jeu). Sur le plateau de gauche, avant le toucher, la lumière blanche de la source traverse un prisme et se sépare en trois faisceaux, rouge, vert et bleu ; le faisceau vert frappe un miroir, est dévié vers le haut et s’éloigne du cristal vert. Sur le plateau de droite, après le toucher, le miroir a tourné : le faisceau vert est dévié vers le bas et le cristal vert s’allume. En dessous figurent une explication sur les vrais instruments d’optique et la règle du jeu.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Un vrai spectroscope rétrécit la lumière, sépare les couleurs avec un prisme et mesure l’intensité de chaque couleur. Dans le jeu, seule l’étape où le prisme sépare les couleurs lui ressemble. Dans les plateaux du chapitre 6, vous séparez les couleurs avec un <a href="/fr/learn/dispersion/">prisme</a>, divisez les faisceaux avec un <a href="/fr/learn/beam-splitter/">miroir semi-réfléchissant</a> et retirez avec des <a href="/fr/learn/color-filters/">filtres</a> les couleurs inutiles pour n’envoyer à chaque cristal que celles dont il a besoin. Le niveau « difficile » de <a href="/fr/daily/">l’énigme de lumière du jour</a> passe tour à tour par les chapitres 5, 6 et 7 : un plateau du chapitre 6 revient donc tous les quelques jours. En classe, avant de toucher quoi que ce soit, demandez aux élèves : « Sur ce plateau, quelle couleur faut-il envoyer, et où ? »'],
        ['note', 'Le jeu ne fait pas d’analyse spectrale. Il n’y a ni raies sombres ni identification d’éléments. C’est un puzzle où l’on cherche le chemin des faisceaux de lumière avec des prismes, des miroirs et des filtres.'],
      ],
      check: [
        {
          q: 'Si l’on décompose la lumière d’une ampoule à incandescence et celle d’un tube fluorescent, en quoi leurs spectres diffèrent-ils ?',
          a: 'La lumière de l’ampoule à incandescence forme une bande où toutes les couleurs se suivent sans interruption. Le tube fluorescent montre des raies brillantes de couleurs précises, espacées, par-dessus une bande continue. Ces raies sont la lumière émise par la vapeur de mercure qu’il contient.',
        },
        {
          q: 'Pourquoi la place des raies d’un spectre permet-elle d’identifier un élément ?',
          a: 'Parce que chaque élément émet ou absorbe des couleurs de lumière précises, différentes de celles des autres : la place des raies change d’un élément à l’autre, comme une empreinte digitale.',
        },
        {
          q: 'Sur la carte de principe du chapitre 6 de PRISM, que fallait-il faire pour allumer le cristal vert ?',
          a: 'Il fallait d’abord décomposer la lumière blanche avec le prisme, puis faire tourner le miroir pour que le faisceau vert atteigne le cristal vert.',
        },
      ],
      differs: [
        'Le jeu n’a aucun appareil qui lit un spectre pour identifier un élément. Il n’y apparaît ni raies sombres ni raies brillantes.',
        'Le prisme du jeu ne sépare la lumière qu’en trois faisceaux : rouge, vert et bleu. Un vrai spectre est une bande d’innombrables couleurs qui se suivent.',
        'Dans le jeu, une couleur est seulement présente ou absente ; rien ne mesure son intensité. Un vrai spectroscope mesure l’intensité de chaque couleur et la trace sur un graphique.',
        'Un vrai spectroscope commence par rétrécir la lumière avec une fente fine. Dans le jeu, la source donne dès le départ un seul faisceau fin.',
      ],
    },

    id: {
      title: 'Spektroskopi',
      seoTitle: 'Apa itu spektroskopi: cara cahaya mengungkap bahan penyusun bintang | PRISM',
      subtitle: 'PRISM, bab 6 “Convergence” (konvergensi)',
      desc: 'Bintang terlalu jauh untuk dikunjungi, jadi bagaimana kita tahu bintang terbuat dari apa? Pelajari spektroskopi, cara memisahkan cahaya menurut warnanya, lewat percobaan potongan CD, sidik jari unsur, helium yang lebih dulu ditemukan di Matahari, dan bab 6 gim teka-teki cahaya PRISM.',
      definition: 'Spektroskopi adalah cara memisahkan cahaya menurut panjang gelombang (warna) untuk melihat warna apa saja yang ada di dalamnya dan seberapa banyak. Setiap unsur memancarkan atau menyerap warnanya sendiri, jadi dengan memisahkan cahaya bintang kita bisa tahu unsur apa yang ada di lapisan luar bintang itu.',
      level: 'Kelas 5–6 SD sampai SMP',
      minutes: '15 menit',
      materials: 'Satu CD atau DVD bekas (potongan yang sudah dipotong orang dewasa sebelumnya), kertas hitam, gunting, selotip, beberapa lampu yang berbeda (bohlam pijar atau lampu LED, dan lampu neon), dan ruangan yang gelap.',
      curriculum: 'Kami belum memastikan adanya capaian pembelajaran dalam Kurikulum Merdeka yang membahas topik ini secara langsung, jadi kamu bisa memakai halaman ini sebagai kegiatan pengayaan. Halaman ini berkaitan dengan materi cahaya di IPA SD fase C (kelas 5–6), termasuk penguraian cahaya putih, dan di IPA SMP fase D. Akan membantu jika kamu lebih dulu membaca halaman dispersi cahaya dan filter warna.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Permukaan CD yang berkilau, tempat data direkam, memiliki alur yang sangat rapat sehingga mengirim cahaya setiap warna ke arah yang berbeda. Kamu bisa memakainya sebagai pengganti prisma untuk memisahkan cahaya menurut warnanya. Yang kamu perlukan hanya sepotong CD dan beberapa lampu.'],
        ['ol', [
          'Hadapkan permukaan rekam (sisi yang berkilau) potongan CD ke arah lampu, lalu miringkan perlahan di dekat mata. Pada sudut tertentu, pita pelangi bisa terlihat. Jika pita tidak terlihat, putar potongan itu dan ubah sudutnya.',
          'Dekatkan tepi lurus dua lembar kertas hitam dengan jarak sekitar 1 milimeter untuk membuat celah sempit, lalu tutupi lampu sehingga cahaya hanya keluar lewat celah itu. Jika arah celah disejajarkan dengan arah alur CD (garis-garis melingkar), pita warna terlihat tajam dan tidak kabur.',
          'Bandingkan bohlam pijar atau lampu LED dengan lampu neon secara bergantian. Bohlam pijar dan LED putih seharusnya terlihat sebagai pita warna yang hampir menyambung; pada lampu neon, perhatikan apakah ada garis terang yang terpisah-pisah di atas pita. Gambarlah perbedaan pita dari setiap lampu.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan melihat Matahari lewat CD, karena matamu bisa rusak. Jangan juga menatap lampu terang terlalu lama; lihat sebentar-sebentar saja. Jangan memakai penunjuk laser. CD harus dipotong oleh orang dewasa, dengan ditutupi kain agar serpihannya tidak terpental. Tepi potongan CD tajam, jadi peganglah dengan hati-hati. Hati-hati juga saat menggunting kertas. Tergantung bentuk lampu di ruangan, efeknya mungkin sulit terlihat; jika tidak terlihat, ubah sudut dan jaraknya.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Cahaya putih adalah campuran berbagai warna, dan alat seperti prisma atau CD memisahkan warna-warna itu (seperti yang kamu lihat di <a href="/id/learn/dispersion/">dispersi cahaya</a>). Deretan warna yang dipisahkan seperti ini disebut <strong>spektrum</strong>, dan mengamati spektrum disebut spektroskopi.'],
        ['p', 'Cahaya dari benda padat yang sangat panas, seperti filamen bohlam pijar, keluar sebagai pita tempat semua warna menyambung tanpa putus. Tetapi cahaya yang dipancarkan gas yang dirangsang listrik berbeda. Unsur dalam gas hanya memancarkan <strong>warna-warna tertentu miliknya sendiri</strong>, sehingga di spektrum muncul garis-garis terang. Letak garis itu berbeda untuk setiap unsur, seperti sidik jari. Pada lampu neon, zat berpendar di bagian dalamnya memancarkan cahaya dengan banyak warna, sehingga garis-garis uap raksa terlihat di atas pita yang menyambung. Karena itu, dengan melihat letak garis suatu cahaya, kita bisa tahu unsur apa yang memancarkannya.'],
        ['img', {
          src: '/img/learn/spectrum-id.svg',
          alt: 'Gambar: Pita atas adalah spektrum kontinu cahaya putih: warnanya bersambung tanpa putus dari ungu, sekitar 400 nm, sampai merah, sekitar 700 nm. Pita bawah adalah cahaya dari gas hidrogen: di atas latar hitam hanya ada garis terang pada 410, 434, 486, dan 656 nm. Setiap unsur punya letak garisnya sendiri, seperti sidik jari.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Bagaimana kita tahu isi sebuah bintang?'],
        ['p', 'Sebaliknya, unsur juga bisa <strong>menyerap</strong> cahaya dengan warna yang sama dengan warna yang dipancarkannya. Jika cahaya yang menyambung melewati gas yang lebih dingin, warna-warna yang diserap unsur dalam gas itu hilang dan tampak sebagai garis gelap. Jika cahaya Matahari dipisahkan, muncul banyak garis gelap: itulah jejak warna yang diserap unsur-unsur di atmosfer luar Matahari.'],
        ['p', 'Dengan cara ini kita bisa tahu bintang terbuat dari apa tanpa pergi ke sana. Helium dikenal pada tahun 1868, saat gerhana, sebagai garis kuning yang asing di spektrum Matahari, lebih dulu daripada di Bumi, sehingga namanya diambil dari “helios”, kata Yunani untuk Matahari. Helium baru ditemukan di Bumi pada tahun 1895.'],

        ['h2', 'Di mana spektroskopi dipakai?'],
        ['ul', [
          '<strong>Astronomi</strong>: cahaya bintang dan galaksi yang jauh dipisahkan untuk mengetahui komposisi dan suhunya.',
          '<strong>Ilmu forensik dan pengujian bahan</strong>: zat dalam jumlah sangat sedikit pun bisa dikenali dari warna cahaya yang dipancarkan atau diserapnya.',
          '<strong>Kembang api</strong>: warna kembang api berasal dari warna yang dipancarkan unsur-unsur yang dimasukkan ke dalamnya.',
        ]],

        ['h2', 'Satu adegan dalam gim'],
        ['p', 'Bab 6 PRISM, gim teka-teki cahaya buatan A Driven, berjudul “Convergence” (konvergensi) dan <strong>tidak punya kepingan baru</strong>: bab ini menggabungkan kepingan-kepingan yang sudah kamu pelajari. Dalam adegan kartu prinsip, cahaya putih melewati prisma dan terpisah menjadi merah, hijau, dan biru, lalu cermin diputar sehingga hanya cahaya hijau yang sampai ke kristal hijau.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Kartu prinsip bab 6 PRISM, “Convergence” (dalam bahasa Inggris, seperti di dalam gim). Di papan kiri, sebelum diketuk, cahaya putih dari sumber cahaya melewati prisma dan terpisah menjadi tiga berkas, merah, hijau, dan biru; berkas hijau mengenai cermin, dibelokkan ke atas, dan menjauh dari kristal hijau. Di papan kanan, setelah diketuk, cermin sudah berputar sehingga berkas hijau dibelokkan ke bawah dan kristal hijau menyala. Di bawahnya ada penjelasan tentang alat optik sungguhan dan aturan gim.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Spektroskop sungguhan menyempitkan cahaya, memisahkan warna dengan prisma, dan mengukur kekuatan setiap warna. Satu-satunya bagian yang mirip di dalam gim adalah langkah memisahkan warna dengan prisma. Di papan bab 6, kamu memisahkan warna dengan <a href="/id/learn/dispersion/">prisma</a>, membagi berkas cahaya dengan <a href="/id/learn/beam-splitter/">cermin setengah tembus</a>, dan menyaring warna yang tidak diperlukan dengan <a href="/id/learn/color-filters/">filter</a> agar setiap kristal hanya menerima warna yang dibutuhkannya. Tingkat “sulit” di <a href="/id/daily/">teka-teki cahaya hari ini</a> bergiliran antara bab 5, 6, dan 7, jadi papan bab 6 muncul setiap beberapa hari. Di kelas, sebelum mengetuk apa pun, minta murid menjawab dulu: “Di papan ini, warna apa yang harus dikirim, dan ke mana?”'],
        ['note', 'Gim ini tidak melakukan analisis spektrum. Tidak ada garis gelap dan tidak ada pencarian unsur. Gim ini adalah teka-teki mencari jalan bagi berkas cahaya dengan prisma, cermin, dan filter.'],
      ],
      check: [
        {
          q: 'Jika cahaya bohlam pijar dan cahaya lampu neon diamati dengan spektroskopi, apa beda spektrumnya?',
          a: 'Cahaya bohlam pijar terlihat sebagai pita tempat semua warna menyambung tanpa putus. Lampu neon menunjukkan garis-garis terang dengan warna tertentu yang terpisah-pisah di atas pita yang menyambung. Garis-garis itu adalah cahaya yang dipancarkan uap raksa di dalamnya.',
        },
        {
          q: 'Mengapa letak garis di spektrum bisa menunjukkan unsur apa yang ada?',
          a: 'Karena setiap unsur memancarkan atau menyerap warna cahaya tertentu yang berbeda dari unsur lain, sehingga letak garisnya berbeda untuk setiap unsur, seperti sidik jari.',
        },
        {
          q: 'Pada kartu prinsip bab 6 PRISM, apa yang diperlukan untuk menyalakan kristal hijau?',
          a: 'Cahaya putih harus dipisahkan dulu dengan prisma, lalu cermin diputar agar berkas hijau mengenai kristal hijau.',
        },
      ],
      differs: [
        'Di dalam gim tidak ada alat yang membaca spektrum untuk mengenali unsur. Garis gelap maupun garis terang juga tidak muncul.',
        'Prisma di dalam gim hanya memisahkan cahaya menjadi tiga berkas: merah, hijau, dan biru. Spektrum sungguhan adalah pita berisi warna yang tak terhitung banyaknya dan saling menyambung.',
        'Di dalam gim, warna hanya menyala atau padam; tidak ada yang mengukur kekuatannya. Spektroskop sungguhan mengukur kekuatan setiap warna dan menggambarkannya dalam grafik.',
        'Spektroskop sungguhan lebih dulu menyempitkan cahaya dengan celah tipis. Di dalam gim, sumber cahaya sejak awal sudah memancarkan satu berkas tipis.',
      ],
    },

    de: {
      title: 'Spektroskopie',
      seoTitle: 'Was ist Spektroskopie? Wie Licht verrät, woraus Sterne bestehen | PRISM',
      subtitle: 'PRISM, Kapitel 6 „Convergence“ (Konvergenz)',
      desc: 'Sterne sind viel zu weit weg, um sie zu besuchen. Woher wissen wir also, woraus sie bestehen? Entdecke die Spektroskopie, die Licht nach Farben zerlegt, mit einem Versuch mit einem CD-Stück, dem Fingerabdruck der Elemente, dem zuerst in der Sonne entdeckten Helium und Kapitel 6 des Lichträtsels PRISM.',
      definition: 'Spektroskopie ist ein Verfahren, bei dem man Licht nach Wellenlängen (Farben) zerlegt, um zu sehen, welche Farben es enthält und wie viel davon. Jedes Element sendet eigene Farben aus oder absorbiert sie, deshalb kann man am zerlegten Sternenlicht erkennen, welche Elemente es in den äußeren Schichten eines Sterns gibt.',
      level: 'Klasse 5 bis 9',
      minutes: '15 Minuten',
      materials: 'Eine CD oder DVD, die nicht mehr gebraucht wird (ein Stück, das ein Erwachsener vorher abgeschnitten hat), schwarzes Papier, eine Schere, Klebeband, verschiedene Lampen (eine Glühlampe oder LED-Lampe und eine Leuchtstoffröhre) und ein dunkler Raum.',
      curriculum: 'Wir haben in den Lehrplänen keine Stelle gefunden, die dieses Thema direkt behandelt, deshalb kannst du diese Seite als Vertiefung nutzen. Sie steht in Verbindung mit dem Thema Licht im Sachunterricht der Grundschule und mit der Optik im Physikunterricht der Sekundarstufe I, etwa der Zerlegung von weißem Licht. Die genauen Inhalte unterscheiden sich je nach Bundesland. Es hilft, vorher die Seiten zur Dispersion des Lichts und zu Farbfiltern zu lesen.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Die glänzende Seite einer CD, auf der die Daten gespeichert sind, hat extrem feine Rillen, die Licht jeder Farbe in eine andere Richtung schicken. Du kannst sie statt eines Prismas benutzen, um Licht nach Farben zu zerlegen. Du brauchst nur ein Stück CD und ein paar Lampen.'],
        ['ol', [
          'Richte die beschriebene (glänzende) Seite des CD-Stücks zu einer Lampe und kippe es langsam nahe am Auge. In einem bestimmten Winkel kann ein Regenbogenstreifen erscheinen. Wenn du keinen siehst, dreh das Stück und ändere den Winkel.',
          'Halte die geraden Kanten von zwei Blättern schwarzem Papier etwa 1 Millimeter auseinander, sodass ein schmaler Spalt entsteht, und decke die Lampe so ab, dass Licht nur durch den Spalt kommt. Wenn du den Spalt in dieselbe Richtung wie die Rillen der CD (die kreisförmigen Linien) drehst, wird der Farbstreifen scharf statt verschwommen.',
          'Vergleiche nacheinander eine Glühlampe oder LED-Lampe mit einer Leuchtstoffröhre. Die Glühlampe und die weiße LED sollten einen fast durchgehenden Farbstreifen zeigen; bei der Leuchtstoffröhre achte darauf, ob auf dem Streifen einzelne helle Linien mit Abstand zu sehen sind. Zeichne, wie sich der Streifen von Lampe zu Lampe unterscheidet.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Schau niemals durch die CD in die Sonne, das kann deine Augen schädigen. Starre auch helle Lampen nicht lange an, sondern schau nur kurz hin. Benutze keinen Laserpointer. Ein Erwachsener schneidet die CD für dich und deckt sie dabei mit einem Tuch ab, damit keine Splitter herumfliegen. Die Kanten des Stücks sind scharf, also geh vorsichtig damit um. Sei auch beim Schneiden des Papiers mit der Schere vorsichtig. Je nach Form der Lampen im Raum ist der Effekt vielleicht schwer zu sehen; ändere dann Winkel und Abstand.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Weißes Licht ist eine Mischung aus Farben, und Dinge wie ein Prisma oder eine CD trennen diese Farben (wie du bei der <a href="/de/learn/dispersion/">Dispersion des Lichts</a> gesehen hast). Das so entstandene Farbband heißt <strong>Spektrum</strong>, und das Untersuchen von Spektren ist die Spektroskopie.'],
        ['p', 'Das Licht eines sehr heißen festen Körpers, etwa des Glühfadens einer Glühlampe, bildet ein Band, in dem alle Farben ohne Unterbrechung ineinander übergehen. Das Licht eines Gases, das durch Strom angeregt wird, ist aber anders. Die Elemente eines Gases senden nur <strong>ihre eigenen, immer gleichen Farben</strong> aus, deshalb erscheinen im Spektrum helle Linien. Diese Linien liegen bei jedem Element an anderen Stellen, wie ein Fingerabdruck. In einer Leuchtstoffröhre sendet der Leuchtstoff auf der Innenseite Licht in vielen Farben aus, deshalb liegen die Linien des Quecksilberdampfs auf einem durchgehenden Band. Darum kann man an der Lage der Linien eines Lichts erkennen, welches Element es aussendet.'],
        ['img', {
          src: '/img/learn/spectrum-de.svg',
          alt: 'Abbildung: Das obere Band ist das kontinuierliche Spektrum von weißem Licht: Es reicht ohne Lücke von Violett bei etwa 400 nm bis Rot bei etwa 700 nm. Das untere Band ist Licht von Wasserstoffgas: Auf schwarzem Grund gibt es nur bei 410, 434, 486 und 656 nm helle Linien. Jedes Element hat seine Linien an eigenen Stellen, wie ein Fingerabdruck.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Woher wissen wir, was in einem Stern steckt?'],
        ['p', 'Umgekehrt kann ein Element Licht derselben Farben, die es aussendet, auch <strong>verschlucken</strong> (absorbieren). Wenn durchgehendes Licht durch ein kühleres Gas geht, fehlen genau die Farben, die die Elemente dieses Gases absorbiert haben, und erscheinen als dunkle Linien. Zerlegt man das Sonnenlicht, sieht man viele dunkle Linien: Es sind die Spuren der Farben, die Elemente in der äußeren Atmosphäre der Sonne absorbiert haben.'],
        ['p', 'Mit dieser Methode können wir herausfinden, woraus ein Stern besteht, ohne hinzufliegen. Helium wurde 1868 bei einer Sonnenfinsternis als unbekannte gelbe Linie im Spektrum der Sonne entdeckt, noch bevor man es auf der Erde kannte, und bekam deshalb seinen Namen von „helios“, dem griechischen Wort für Sonne. Auf der Erde fand man es erst 1895.'],

        ['h2', 'Wo wird Spektroskopie eingesetzt?'],
        ['ul', [
          '<strong>Astronomie</strong>: Man zerlegt das Licht von Sternen und fernen Galaxien, um ihre Zusammensetzung und Temperatur herauszufinden.',
          '<strong>Kriminaltechnik und Materialprüfung</strong>: Selbst eine winzige Menge eines Stoffes lässt sich an den Farben des Lichts erkennen, die er aussendet oder absorbiert.',
          '<strong>Feuerwerk</strong>: Die Farben des Feuerwerks kommen von den Farben, die die hineingemischten Elemente aussenden.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'Kapitel 6 von PRISM, dem Lichträtsel von A Driven, heißt „Convergence“ (Konvergenz) und hat <strong>keine neuen Teile</strong>: Es verbindet die Teile, die du bisher kennengelernt hast. In der Szene auf der Prinzipkarte geht weißes Licht durch ein Prisma und teilt sich in Rot, Grün und Blau, und durch Drehen eines Spiegels kommt nur das grüne Licht zum grünen Kristall.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Prinzipkarte zu Kapitel 6 von PRISM, „Convergence“ (auf Englisch, wie im Spiel). Auf dem linken Spielfeld, vor dem Tippen, geht das weiße Licht der Lichtquelle durch ein Prisma und teilt sich in drei Strahlen, Rot, Grün und Blau; der grüne Strahl trifft auf einen Spiegel, wird nach oben abgelenkt und läuft vom grünen Kristall weg. Auf dem rechten Spielfeld, nach dem Tippen, hat sich der Spiegel gedreht: Der grüne Strahl wird nach unten abgelenkt, und der grüne Kristall leuchtet auf. Darunter stehen eine Erklärung zu echten optischen Instrumenten und die Spielregel.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Ein echtes Spektroskop engt das Licht ein, trennt die Farben mit einem Prisma und misst, wie stark jede Farbe ist. Das Einzige, was im Spiel daran erinnert, ist der Schritt, in dem ein Prisma die Farben trennt. Auf den Spielfeldern von Kapitel 6 trennst du Farben mit einem <a href="/de/learn/dispersion/">Prisma</a>, teilst Strahlen mit einem <a href="/de/learn/beam-splitter/">halbdurchlässigen Spiegel</a> und filterst mit <a href="/de/learn/color-filters/">Farbfiltern</a> überflüssige Farben heraus, damit jeder Kristall nur die Farben bekommt, die er braucht. Die Stufe „schwer“ im <a href="/de/daily/">Lichträtsel des Tages</a> wechselt reihum zwischen den Kapiteln 5, 6 und 7, deshalb kommt alle paar Tage ein Spielfeld aus Kapitel 6. Lass im Unterricht vor dem ersten Tippen erst sagen: „Welche Farbe muss auf diesem Spielfeld wohin?“'],
        ['note', 'Das Spiel macht keine Spektralanalyse. Es gibt keine dunklen Linien und keine Suche nach Elementen. Es ist ein Rätsel, bei dem du mit Prismen, Spiegeln und Filtern Wege für Lichtstrahlen findest.'],
      ],
      check: [
        {
          q: 'Wenn du das Licht einer Glühlampe und das einer Leuchtstoffröhre spektroskopisch zerlegst, wie unterscheiden sich ihre Spektren?',
          a: 'Das Licht der Glühlampe bildet ein Band, in dem alle Farben ohne Unterbrechung ineinander übergehen. Die Leuchtstoffröhre zeigt auf einem durchgehenden Band helle Linien bestimmter Farben mit Abstand voneinander. Diese Linien sind das Licht des Quecksilberdampfs in ihrem Inneren.',
        },
        {
          q: 'Warum kann man an der Lage der Linien in einem Spektrum erkennen, um welches Element es sich handelt?',
          a: 'Weil jedes Element bestimmte Farben des Lichts aussendet oder absorbiert, die sich von denen anderer Elemente unterscheiden. Deshalb liegen die Linien bei jedem Element an anderen Stellen, wie ein Fingerabdruck.',
        },
        {
          q: 'Was war auf der Prinzipkarte zu Kapitel 6 von PRISM nötig, um den grünen Kristall zum Leuchten zu bringen?',
          a: 'Das weiße Licht musste zuerst mit dem Prisma zerlegt werden, dann musste der Spiegel gedreht werden, damit der grüne Strahl den grünen Kristall trifft.',
        },
      ],
      differs: [
        'Im Spiel gibt es kein Gerät, das ein Spektrum liest, um ein Element zu erkennen. Es erscheinen auch keine dunklen oder hellen Linien.',
        'Das Prisma im Spiel teilt das Licht nur in drei Strahlen: Rot, Grün und Blau. Ein echtes Spektrum ist ein Band aus unzähligen Farben, die ineinander übergehen.',
        'Im Spiel sind Farben nur an oder aus; nichts misst, wie stark sie sind. Ein echtes Spektroskop misst die Stärke jeder Farbe und stellt sie in einem Diagramm dar.',
        'Ein echtes Spektroskop engt das Licht zuerst mit einem schmalen Spalt ein. Im Spiel gibt die Lichtquelle von Anfang an einen einzigen dünnen Strahl ab.',
      ],
    },

    'pt-BR': {
      title: 'Espectroscopia',
      seoTitle: 'O que é espectroscopia: como a luz revela do que as estrelas são feitas | PRISM',
      subtitle: 'PRISM, capítulo 6 “Convergence” (convergência)',
      desc: 'As estrelas estão longe demais para visitarmos, então como sabemos do que elas são feitas? Descubra a espectroscopia, que separa a luz por cores, com um experimento com um pedaço de CD, a impressão digital dos elementos, o hélio descoberto primeiro no Sol e o capítulo 6 do quebra-cabeça de luz PRISM.',
      definition: 'A espectroscopia é uma forma de separar a luz por comprimentos de onda (cores) para ver quais cores ela contém e em que quantidade. Cada elemento emite ou absorve suas próprias cores, então, separando a luz de uma estrela, podemos saber quais elementos existem nas suas camadas externas.',
      level: 'Do 5º ao 9º ano do Ensino Fundamental',
      minutes: '15 minutos',
      materials: 'Um CD ou DVD que não sirva mais (um pedaço que um adulto tenha cortado antes), papel preto, tesoura, fita adesiva, várias lâmpadas diferentes (uma lâmpada incandescente ou de LED e uma fluorescente) e um cômodo escuro.',
      curriculum: 'Não confirmamos nenhuma habilidade da BNCC que trate deste tema diretamente, então você pode usar esta página como atividade de aprofundamento. Ela se relaciona com o estudo da luz em Ciências nos anos iniciais e nos anos finais do Ensino Fundamental, incluindo a decomposição da luz branca. Ajuda ler antes as páginas sobre dispersão da luz e filtros de cor.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'A face brilhante de um CD, onde ficam gravados os dados, tem sulcos finíssimos que mandam a luz de cada cor numa direção diferente. Você pode usá-la no lugar de um prisma para separar a luz por cores. Basta um pedaço de CD e algumas lâmpadas.'],
        ['ol', [
          'Vire a face gravada (o lado brilhante) do pedaço de CD para uma lâmpada e incline-o devagar perto do olho. Em certo ângulo, pode aparecer uma faixa de arco-íris. Se você não a vir, gire o pedaço e mude o ângulo.',
          'Aproxime as bordas retas de duas folhas de papel preto deixando uma distância de mais ou menos 1 milímetro para formar uma fenda estreita, e cubra a lâmpada de modo que a luz só saia pela fenda. Se você alinhar a fenda na mesma direção dos sulcos do CD (as linhas circulares), a faixa de cores fica nítida em vez de borrada.',
          'Compare uma lâmpada incandescente ou de LED com uma fluorescente. A incandescente e a de LED branca devem aparecer como uma faixa de cores quase contínua; na fluorescente, procure linhas brilhantes separadas em cima da faixa. Desenhe como a faixa de cada lâmpada é diferente.',
        ]],
        ['note', '<strong>Segurança</strong>: nunca olhe para o Sol através do CD; você pode machucar os olhos. Também não fique olhando fixamente para uma lâmpada forte por muito tempo: olhe só por um instante. Não use apontador laser. O CD deve ser cortado por um adulto, coberto com um pano para que não voem pedaços. As bordas do pedaço cortam, então manuseie com cuidado. Tenha cuidado também ao recortar o papel com a tesoura. Dependendo do formato das lâmpadas do cômodo, pode ser difícil ver o efeito; se não der para ver, mude o ângulo e a distância.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'A luz branca é uma mistura de cores, e objetos como um prisma ou um CD separam essas cores (como você viu em <a href="/pt-BR/learn/dispersion/">dispersão da luz</a>). A faixa de cores que se obtém assim se chama <strong>espectro</strong>, e estudar os espectros é a espectroscopia.'],
        ['p', 'A luz de um sólido muito quente, como o filamento de uma lâmpada incandescente, sai como uma faixa em que todas as cores vêm em sequência, sem interrupção. Mas a luz emitida por um gás excitado pela eletricidade é diferente. Os elementos de um gás só emitem <strong>suas próprias cores, sempre as mesmas</strong>, então aparecem linhas brilhantes no espectro. As linhas ficam em lugares diferentes para cada elemento, como uma impressão digital. Numa lâmpada fluorescente, a substância fluorescente do interior emite luz de muitas cores, de modo que as linhas do vapor de mercúrio aparecem em cima de uma faixa contínua. Por isso, olhando onde estão as linhas de uma luz, dá para saber qual elemento a emite.'],
        ['img', {
          src: '/img/learn/spectrum-pt-BR.svg',
          alt: 'Figura: A faixa de cima é o espectro contínuo da luz branca: vai sem interrupção do violeta, perto de 400 nm, até o vermelho, perto de 700 nm. A faixa de baixo é a luz do gás hidrogênio: sobre um fundo preto, só há linhas brilhantes em 410, 434, 486 e 656 nm. Cada elemento tem suas linhas em lugares próprios, como uma impressão digital.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Como sabemos o que há dentro de uma estrela?'],
        ['p', 'Ao contrário, um elemento também pode <strong>absorver</strong> luz das mesmas cores que emite. Quando uma luz contínua atravessa um gás mais frio, faltam, na forma de linhas escuras, justamente as cores que os elementos desse gás absorveram. Se você separar a luz do Sol, aparecem muitas linhas escuras: são as marcas das cores absorvidas pelos elementos da atmosfera externa do Sol.'],
        ['p', 'Com esse método, podemos saber do que uma estrela é feita sem ir até ela. O hélio foi conhecido em 1868, durante um eclipse, como uma linha amarela desconhecida no espectro do Sol, antes de ser encontrado na Terra, e por isso recebeu o nome de “helios”, a palavra grega para Sol. Na Terra, ele só foi encontrado em 1895.'],

        ['h2', 'Onde a espectroscopia é usada?'],
        ['ul', [
          '<strong>Astronomia</strong>: a luz das estrelas e de galáxias distantes é separada para descobrir sua composição e sua temperatura.',
          '<strong>Ciência forense e análise de materiais</strong>: mesmo uma quantidade muito pequena de uma substância pode ser identificada pelas cores de luz que ela emite ou absorve.',
          '<strong>Fogos de artifício</strong>: as cores dos fogos vêm das cores emitidas pelos elementos colocados dentro deles.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'O capítulo 6 de PRISM, o quebra-cabeça de luz da A Driven, se chama “Convergence” (convergência) e <strong>não tem peças novas</strong>: ele combina as peças que você aprendeu até agora. Na cena do cartão do princípio, a luz branca atravessa um prisma e se separa em vermelho, verde e azul, e, girando um espelho, só a luz verde chega ao cristal verde.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Cartão do princípio do capítulo 6 de PRISM, “Convergence” (em inglês, como aparece no jogo). No tabuleiro da esquerda, antes do toque, a luz branca da fonte de luz atravessa um prisma e se separa em três raios, vermelho, verde e azul; o raio verde bate num espelho, é desviado para cima e se afasta do cristal verde. No tabuleiro da direita, depois do toque, o espelho girou: o raio verde é desviado para baixo e o cristal verde acende. Embaixo há uma explicação sobre instrumentos ópticos reais e a regra do jogo.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Um espectroscópio de verdade estreita a luz, separa as cores com um prisma e mede a intensidade de cada cor. A única coisa parecida no jogo é a etapa de separar as cores com um prisma. Nos tabuleiros do capítulo 6, você separa as cores com um <a href="/pt-BR/learn/dispersion/">prisma</a>, divide os raios com um <a href="/pt-BR/learn/beam-splitter/">espelho semitransparente</a> e tira com <a href="/pt-BR/learn/color-filters/">filtros</a> as cores que sobram para mandar a cada cristal só as que ele precisa. O nível “difícil” do <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a> vai se revezando entre os capítulos 5, 6 e 7, então a cada poucos dias aparece um tabuleiro do capítulo 6. Na aula, antes de tocar em qualquer coisa, peça aos alunos que digam: “Neste tabuleiro, que cor precisa ir para onde?”'],
        ['note', 'O jogo não faz análise espectral. Não tem linhas escuras nem serve para identificar elementos. É um quebra-cabeça em que você procura o caminho dos raios de luz com prismas, espelhos e filtros.'],
      ],
      check: [
        {
          q: 'Se você analisar com espectroscopia a luz de uma lâmpada incandescente e a de uma fluorescente, em que os espectros delas são diferentes?',
          a: 'A luz da lâmpada incandescente aparece como uma faixa em que todas as cores vêm em sequência, sem interrupção. Na fluorescente aparecem linhas brilhantes de cores específicas, separadas entre si, em cima de uma faixa contínua. Essas linhas são a luz emitida pelo vapor de mercúrio do seu interior.',
        },
        {
          q: 'Por que, olhando onde estão as linhas de um espectro, dá para saber de qual elemento se trata?',
          a: 'Porque cada elemento emite ou absorve cores de luz específicas, diferentes das dos outros, então o lugar onde as linhas aparecem muda de um elemento para outro, como uma impressão digital.',
        },
        {
          q: 'No cartão do princípio do capítulo 6 de PRISM, o que era preciso para acender o cristal verde?',
          a: 'Era preciso separar a luz branca com o prisma e depois girar o espelho para que o raio verde chegasse ao cristal verde.',
        },
      ],
      differs: [
        'No jogo não há nenhum aparelho que leia um espectro para identificar um elemento. Também não aparecem linhas escuras nem linhas brilhantes.',
        'O prisma do jogo só separa a luz em três raios: vermelho, verde e azul. Um espectro real é uma faixa de inúmeras cores em sequência.',
        'No jogo as cores só estão acesas ou apagadas; nada mede a intensidade delas. Um espectroscópio real mede a intensidade de cada cor e a representa num gráfico.',
        'Um espectroscópio real começa estreitando a luz com uma fenda fina. No jogo, a fonte de luz já emite desde o início um único raio fino.',
      ],
    },

    vi: {
      title: 'Quang phổ học',
      seoTitle: 'Quang phổ học: ánh sáng cho biết các ngôi sao được tạo thành từ gì | PRISM',
      subtitle: 'PRISM, chương 6 “Convergence” (hội tụ)',
      desc: 'Các ngôi sao quá xa để đến thăm, vậy làm sao ta biết chúng được tạo thành từ gì? Thí nghiệm với đĩa CD cho thấy việc tách ánh sáng theo màu hé lộ các nguyên tố bên trong như thế nào, vì sao heli được tìm thấy ở Mặt Trời trước tiên, và chương 6 của trò chơi giải đố ánh sáng PRISM gắn kết mọi thứ ra sao.',
      definition: 'Quang phổ học là cách tách ánh sáng thành các màu (bước sóng) của nó để xem có những màu nào và mỗi màu mạnh đến đâu. Mỗi nguyên tố phát ra hoặc hấp thụ những màu riêng của mình, nên tách ánh sáng của một ngôi sao cho thấy những nguyên tố nào có trong các lớp ngoài của nó.',
      level: 'từ tiểu học lớp trên đến THCS',
      minutes: '15 phút',
      materials: 'Một đĩa CD hoặc DVD không dùng nữa (một mảnh do người lớn cắt sẵn), giấy đen, kéo, băng dính, vài loại đèn khác nhau (bóng đèn sợi đốt hoặc LED và một đèn huỳnh quang) và một căn phòng tối.',
      curriculum: 'Trong Chương trình Giáo dục phổ thông 2018 của Việt Nam, ánh sáng được học ở môn Khoa học (tiểu học) và môn Khoa học tự nhiên (THCS, chủ đề ánh sáng). Chúng tôi chưa xác nhận được yêu cầu cần đạt nào nói trực tiếp về chủ đề này, nên trang này liên quan đến nội dung về ánh sáng ở mức chung và có thể dùng như hoạt động mở rộng. Nên đọc trước các trang về sự tán sắc ánh sáng và kính lọc màu.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Mặt sáng bóng của đĩa CD có những rãnh cực kỳ nhỏ làm ánh sáng các màu đi theo những hướng khác nhau. Bạn có thể dùng nó thay cho lăng kính để tách ánh sáng thành các màu. Bạn chỉ cần một mảnh CD và vài chiếc đèn.'],
        ['ol', [
          'Cầm một mảnh CD với mặt sáng bóng hướng về phía một chiếc đèn và từ từ nghiêng nó gần mắt. Ở một góc nào đó, bạn có thể thấy một dải cầu vồng. Nếu chưa thấy, hãy xoay mảnh CD và đổi góc.',
          'Cầm cạnh thẳng của hai tờ giấy đen cách nhau khoảng 1 milimét để tạo một khe hẹp, và che đèn sao cho ánh sáng chỉ lọt qua khe. Xếp khe thẳng hàng với các rãnh của CD (các đường tròn) sẽ giữ cho dải màu nét thay vì bị nhòe.',
          'So sánh bóng đèn sợi đốt hoặc LED với đèn huỳnh quang. Bóng đèn sợi đốt và đèn LED trắng sẽ cho một dải màu gần như liền mạch. Hãy tìm những vạch sáng cách xa nhau nằm trên dải màu của đèn huỳnh quang. Vẽ lại dải màu của mỗi loại đèn khác nhau thế nào.',
        ]],
        ['note', '<strong>An toàn</strong>: tuyệt đối không nhìn Mặt Trời qua đĩa CD vì có thể làm hại mắt. Cũng đừng nhìn chằm chằm vào đèn sáng, chỉ liếc qua thôi. Không dùng bút laser. Người lớn nên cắt đĩa CD, phủ vải lên để các mảnh vụn không bắn ra. Mảnh CD có cạnh sắc, nên hãy cầm cẩn thận. Cũng phải cẩn thận với kéo khi cắt giấy. Hiệu ứng này phụ thuộc vào loại đèn, nên nếu không thấy, hãy đổi góc và khoảng cách.'],

        ['h2', 'Điều gì đã xảy ra?'],
        ['p', 'Ánh sáng trắng là hỗn hợp của các màu, và một dụng cụ như lăng kính hay đĩa CD tách chúng ra (như trang <a href="/vi/learn/dispersion/">sự tán sắc ánh sáng</a> đã cho thấy). Dải màu thu được gọi là <strong>quang phổ</strong>, và nghiên cứu quang phổ là quang phổ học.'],
        ['p', 'Ánh sáng từ một vật rắn nóng, như dây tóc của bóng đèn sợi đốt, đi ra thành một dải liền mạch có đủ mọi màu. Ánh sáng từ một chất khí được kích thích bằng điện thì khác. Nguyên tử của mỗi nguyên tố chỉ phát ra <strong>những màu riêng của nó</strong>, nên quang phổ có các vạch sáng. Các vạch nằm ở những chỗ khác nhau với mỗi nguyên tố, như một dấu vân tay. Đèn huỳnh quang còn có lớp phủ phát sáng trong một dải màu rộng, nên các vạch của khí thủy ngân nằm chồng trên một dải liền. Vì vậy vị trí của các vạch cho biết nguyên tố nào đang phát ra ánh sáng.'],
        ['img', {
          src: '/img/learn/spectrum-vi.svg',
          alt: 'Hình minh họa: Dải phía trên là quang phổ liên tục của ánh sáng trắng, chạy liền mạch từ màu tím gần 400 nm đến màu đỏ gần 700 nm. Dải phía dưới là ánh sáng từ khí hiđro: trên nền đen chỉ có các vạch sáng ở 410, 434, 486 và 656 nm. Mỗi nguyên tố có các vạch ở những vị trí riêng, như một dấu vân tay.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Làm sao ta biết bên trong một ngôi sao có gì?'],
        ['p', 'Điều ngược lại cũng xảy ra: một nguyên tố có thể <strong>nuốt</strong> ánh sáng của chính những màu mà nó phát ra. Khi một dải ánh sáng liền mạch đi qua một chất khí lạnh hơn, các vạch tối sẽ thiếu vắng ở những màu mà chất khí đó đã nuốt. Tách ánh sáng Mặt Trời và bạn sẽ thấy nhiều vạch tối, do các nguyên tố ở bầu khí quyển ngoài của Mặt Trời đã lấy đi những màu ấy.'],
        ['p', 'Đây là cách ta biết một ngôi sao được tạo thành từ gì mà không cần tới đó. Heli lần đầu xuất hiện như một vạch vàng lạ trong quang phổ của Mặt Trời trong một lần nhật thực năm 1868, trước khi có ai tìm thấy nó trên Trái Đất, và tên của nó bắt nguồn từ “helios”, từ tiếng Hy Lạp chỉ Mặt Trời. Nó được tìm thấy trên Trái Đất vào năm 1895.'],

        ['h2', 'Quang phổ học được dùng ở đâu?'],
        ['ul', [
          '<strong>Thiên văn học</strong>: tách ánh sáng của các ngôi sao và các thiên hà xa xôi cho biết chúng chứa gì và nóng đến mức nào.',
          '<strong>Pháp y và kiểm tra vật liệu</strong>: ngay cả một lượng vật liệu rất nhỏ cũng có thể được nhận biết qua những màu nó phát ra hoặc nuốt vào.',
          '<strong>Pháo hoa</strong>: màu của ngọn lửa đến từ những màu do các nguyên tố được cho vào phát ra.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Chương 6 “Convergence” (hội tụ) của trò chơi giải đố ánh sáng PRISM <strong>không có mảnh mới</strong>. Nó nối chuỗi các mảnh bạn đã học cho đến giờ. Trong cảnh trên thẻ nguyên lý, ánh sáng trắng đi qua một lăng kính và tách thành đỏ, xanh lá và xanh dương, rồi một chiếc gương được xoay chỉ gửi ánh sáng xanh lá tới một tinh thể xanh lá.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Thẻ nguyên lý của chương 6 PRISM, “Convergence” (hội tụ), chữ trên thẻ bằng tiếng Anh như trong trò chơi. Ở bàn chơi bên trái, trước khi chạm, ánh sáng trắng từ nguồn sáng đi qua một lăng kính và tách thành các tia đỏ, xanh lá và xanh dương, còn tia xanh lá gặp một chiếc gương và bị lệch lên trên, tránh xa tinh thể xanh lá. Ở bàn chơi bên phải, sau khi chạm, chiếc gương đã xoay và tia xanh lá bị lệch xuống dưới nên tinh thể xanh lá sáng lên. Bên dưới là phần giải thích về các dụng cụ quang học thật và luật chơi.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Một máy quang phổ thật thu hẹp ánh sáng, tách các màu bằng lăng kính và đo xem mỗi màu mạnh đến đâu. Bước duy nhất giống trong trò chơi là tách màu bằng lăng kính. Các bàn chơi ở chương 6 tách màu bằng <a href="/vi/learn/dispersion/">lăng kính</a>, chia tia bằng <a href="/vi/learn/beam-splitter/">gương bán mờ (bộ tách tia)</a> và dùng <a href="/vi/learn/color-filters/">kính lọc màu</a> để chặn các màu không mong muốn, để mỗi tinh thể chỉ nhận đúng những màu cần thiết. Câu đố “khó” của <a href="/vi/daily/">câu đố mỗi ngày</a> luân phiên qua các chương 5, 6 và 7, nên cứ vài ngày lại có một bàn chơi ở chương 6. Trên lớp, trước khi chạm vào bất cứ thứ gì, hãy hỏi học sinh màu nào phải đi tới đâu.'],
        ['note', 'Trò chơi không phân tích quang phổ. Nó không có vạch tối và không có việc tìm nguyên tố. Đó là trò chơi giải đố về việc tìm đường đi cho các tia sáng bằng lăng kính, gương và kính lọc.'],
      ],
      check: [
        {
          q: 'Quang phổ của bóng đèn sợi đốt khác quang phổ của đèn huỳnh quang như thế nào?',
          a: 'Bóng đèn sợi đốt cho một dải liền mạch có đủ mọi màu. Đèn huỳnh quang cho thấy các vạch sáng ở những màu nhất định, cách xa nhau, nằm trên một dải liền. Các vạch đến từ khí thủy ngân bên trong.',
        },
        {
          q: 'Vì sao vị trí các vạch trong quang phổ cho ta biết có nguyên tố nào?',
          a: 'Mỗi nguyên tố phát ra hoặc nuốt vào những màu riêng của nó, khác với mọi nguyên tố khác, nên các vạch nằm ở những vị trí khác nhau như một dấu vân tay.',
        },
        {
          q: 'Trên thẻ nguyên lý chương 6 của PRISM, cần làm gì để thắp sáng tinh thể xanh lá?',
          a: 'Trước hết lăng kính phải tách ánh sáng trắng, rồi chiếc gương phải được xoay để tia xanh lá chiếu vào tinh thể xanh lá.',
        },
      ],
      differs: [
        'Trò chơi không có thiết bị nào đọc quang phổ để tìm nguyên tố. Nó không hiện vạch tối hay vạch sáng nào.',
        'Lăng kính trong trò chơi chỉ tách ánh sáng thành ba tia: đỏ, xanh lá và xanh dương. Quang phổ thật là một dải có vô số màu.',
        'Trong trò chơi, một màu chỉ có bật hoặc tắt, và không có gì đo độ mạnh của nó. Một máy quang phổ thật đo độ mạnh của từng màu và vẽ nó lên đồ thị.',
        'Một máy quang phổ thật trước hết thu hẹp ánh sáng bằng một khe mỏng. Nguồn sáng trong trò chơi bắt đầu đã là một tia mảnh duy nhất.',
      ],
    },

    it: {
      title: 'La spettroscopia',
      seoTitle: 'Spettroscopia: come la luce rivela di cosa sono fatte le stelle | PRISM',
      subtitle: 'PRISM, capitolo 6 “Convergence” (convergenza)',
      desc: 'Le stelle sono troppo lontane per andarci: come facciamo a sapere di cosa sono fatte? Un esperimento con un CD mostra come separare la luce nei suoi colori riveli gli elementi al suo interno, perché l’elio è stato trovato prima nel Sole e come il capitolo 6 del puzzle di luce PRISM mette tutto insieme.',
      definition: 'La spettroscopia è un modo di separare la luce nei suoi colori (lunghezze d’onda) per vedere quali colori ci sono e quanto sono intensi. Ogni elemento emette o assorbe i propri colori, quindi separare la luce di una stella mostra quali elementi ci sono negli strati esterni della stella.',
      level: 'dalla scuola primaria (classi alte) alla secondaria di primo grado',
      minutes: '15 minuti',
      materials: 'Un CD o DVD che non usi più (un pezzo tagliato in anticipo da un adulto), carta nera, forbici, nastro adesivo, alcune lampade diverse (una lampadina a incandescenza o LED e una luce fluorescente) e una stanza buia.',
      curriculum: 'In Italia le Indicazioni nazionali trattano la luce in scienze, nella scuola primaria e nella scuola secondaria di primo grado. Non abbiamo trovato un obiettivo che parli direttamente di questo argomento, quindi questa pagina si collega ai contenuti sulla luce solo in generale e si può usare come attività di approfondimento. Conviene leggere prima le pagine sulla dispersione della luce e sui filtri colorati.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Il lato lucido di un CD ha solchi finissimi che mandano la luce di colori diversi in direzioni diverse. Puoi usarlo al posto di un prisma per separare la luce nei colori. Ti servono solo un pezzo di CD e qualche lampada.'],
        ['ol', [
          'Tieni un pezzo di CD con il lato lucido rivolto verso una lampada e inclinalo lentamente vicino all’occhio. A un certo angolo puoi vedere una banda arcobaleno. Se non la vedi, gira il pezzo e cambia l’angolo.',
          'Tieni i bordi dritti di due fogli di carta nera a circa 1 millimetro di distanza per fare una fenditura sottile, e copri la lampada in modo che la luce passi solo dalla fenditura. Allineare la fenditura ai solchi del CD (le tracce circolari) mantiene nitida la banda colorata invece di sfocarla.',
          'Confronta una lampadina a incandescenza o LED con una luce fluorescente. La lampadina a incandescenza e quella LED bianca dovrebbero mostrare una banda di colori quasi continua. Cerca sulla banda della luce fluorescente delle righe luminose distanziate. Disegna come cambia la banda per ogni lampada.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non guardare mai il Sole attraverso un CD, perché può danneggiare gli occhi. Non fissare nemmeno le lampade luminose, dai solo un’occhiata. Non usare puntatori laser. Il CD dovrebbe essere tagliato da un adulto, coprendolo con un panno perché non volino schegge. Il pezzo ha bordi affilati, quindi maneggialo con cura. Fai attenzione anche alle forbici per la carta. L’effetto dipende dalla lampada, quindi se non lo vedi cambia angolo e distanza.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'La luce bianca è una miscela di colori, e uno strumento come un prisma o un CD li separa (come mostrava la pagina sulla <a href="/it/learn/dispersion/">dispersione della luce</a>). La striscia di colori che ne esce si chiama <strong>spettro</strong>, e studiare gli spettri è la spettroscopia.'],
        ['p', 'La luce di un solido caldo, come il filamento di una lampadina a incandescenza, esce come una banda continua con tutti i colori. La luce di un gas eccitato dall’elettricità è diversa. Gli atomi di ogni elemento emettono <strong>solo i propri colori particolari</strong>, quindi lo spettro mostra righe luminose. Le righe cadono in posti diversi per ogni elemento, come un’impronta digitale. Un tubo fluorescente ha inoltre un rivestimento che brilla in un ampio intervallo di colori, quindi le righe del suo gas di mercurio stanno sopra una banda continua. Quindi la posizione delle righe dice quale elemento sta emettendo la luce.'],
        ['img', {
          src: '/img/learn/spectrum-it.svg',
          alt: 'Figura: La banda in alto è lo spettro continuo della luce bianca, che va senza interruzioni dal violetto vicino a 400 nm al rosso vicino a 700 nm. La banda in basso è la luce del gas idrogeno: su sfondo nero ci sono righe luminose solo a 410, 434, 486 e 656 nm. Ogni elemento ha righe in posizioni proprie, come un’impronta digitale.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Come facciamo a sapere cosa c’è dentro una stella?'],
        ['p', 'Succede anche il contrario: un elemento può <strong>inghiottire</strong> la luce degli stessi colori che emette. Quando una banda continua di luce attraversa un gas più freddo, mancano righe scure nei colori che quel gas ha inghiottito. Separa la luce del Sole e vedrai molte righe scure, lasciate dagli elementi dell’atmosfera esterna del Sole che hanno preso quei colori.'],
        ['p', 'È così che possiamo dire di cosa è fatta una stella senza andarci. L’elio comparve per la prima volta come una riga gialla sconosciuta nello spettro del Sole durante un’eclissi nel 1868, prima che qualcuno lo trovasse sulla Terra, e il suo nome deriva da “helios”, la parola greca per il Sole. Fu trovato sulla Terra nel 1895.'],

        ['h2', 'Dove si usa la spettroscopia?'],
        ['ul', [
          '<strong>Astronomia</strong>: separare la luce delle stelle e delle galassie lontane mostra cosa contengono e quanto sono calde.',
          '<strong>Scienze forensi e analisi dei materiali</strong>: anche una piccolissima quantità di materiale si può identificare dai colori che emette o inghiotte.',
          '<strong>Fuochi d’artificio</strong>: i colori delle fiamme vengono dai colori emessi dagli elementi inseriti.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'Il capitolo 6 “Convergence” (convergenza) del puzzle di luce PRISM <strong>non ha pezzi nuovi</strong>. Collega in catena i pezzi che hai imparato finora. Nella scena sulla scheda del principio, la luce bianca attraversa un prisma e si separa in rosso, verde e blu, e uno specchio girato manda solo la luce verde a un cristallo verde.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Scheda del principio del capitolo 6 di PRISM, “Convergence” (convergenza), con il testo in inglese, come appare nel gioco. Nel campo di gioco a sinistra, prima di toccare, la luce bianca della sorgente attraversa un prisma e si separa in raggi rosso, verde e blu, e il raggio verde colpisce uno specchio e viene deviato verso l’alto, lontano dal cristallo verde. Nel campo di gioco a destra, dopo il tocco, lo specchio è girato e il raggio verde viene deviato verso il basso, così il cristallo verde si accende. Sotto ci sono una spiegazione degli strumenti ottici reali e la regola del gioco.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Uno spettrometro reale restringe la luce, separa i colori con un prisma e misura quanto è intenso ciascun colore. L’unico passaggio simile nel gioco è la separazione dei colori con un prisma. I campi di gioco del capitolo 6 separano i colori con un <a href="/it/learn/dispersion/">prisma</a>, dividono i raggi con uno <a href="/it/learn/beam-splitter/">specchio semiriflettente (divisore di fascio)</a> e usano <a href="/it/learn/color-filters/">filtri colorati</a> per bloccare i colori indesiderati, così che ogni cristallo riceva solo quelli giusti. L’enigma “difficile” dell’<a href="/it/daily/">enigma del giorno</a> ruota tra i capitoli 5, 6 e 7, quindi un campo di gioco del capitolo 6 arriva ogni pochi giorni. In classe, prima di toccare qualsiasi cosa, chiedi agli alunni quale colore deve andare dove.'],
        ['note', 'Il gioco non fa analisi spettrale. Non ha righe scure né ricerca di elementi. È un puzzle sul trovare percorsi per i raggi con prismi, specchi e filtri.'],
      ],
      check: [
        {
          q: 'In che cosa lo spettro di una lampadina a incandescenza differisce da quello di una luce fluorescente?',
          a: 'Una lampadina a incandescenza dà una banda continua con tutti i colori. Una luce fluorescente mostra righe luminose a certi colori, distanziate, sopra una banda continua. Le righe vengono dal gas di mercurio all’interno.',
        },
        {
          q: 'Perché la posizione delle righe in uno spettro ci dice quale elemento c’è?',
          a: 'Ogni elemento emette o inghiotte i propri colori particolari, diversi da quelli di ogni altro elemento, quindi le righe cadono in posti diversi come un’impronta digitale.',
        },
        {
          q: 'Sulla scheda del principio del capitolo 6 di PRISM, che cosa è servito per accendere il cristallo verde?',
          a: 'Prima il prisma ha dovuto separare la luce bianca, poi lo specchio ha dovuto essere girato in modo che il raggio verde colpisse il cristallo verde.',
        },
      ],
      differs: [
        'Il gioco non ha uno strumento che legga uno spettro per trovare un elemento. Non mostra righe scure o luminose.',
        'Il prisma del gioco separa la luce in soli tre raggi: rosso, verde e blu. Uno spettro reale è una banda di innumerevoli colori.',
        'Nel gioco un colore è solo acceso o spento, e niente misura quanto è intenso. Uno spettrometro reale misura l’intensità di ogni colore e la riporta in un grafico.',
        'Uno spettrometro reale restringe prima la luce con una fenditura sottile. La sorgente di luce nel gioco parte già come un singolo raggio sottile.',
      ],
    },

    tr: {
      title: 'Tayf bilimi (spektroskopi)',
      seoTitle: 'Spektroskopi: ışık yıldızların neden yapıldığını nasıl ortaya çıkarır | PRISM',
      subtitle: 'PRISM, 6. bölüm “Convergence” (yakınsama)',
      desc: 'Yıldızlar ziyaret edilemeyecek kadar uzakta; peki neden yapıldıklarını nasıl biliyoruz? Bir CD deneyi, ışığı renklerine ayırmanın içindeki elementleri nasıl ortaya çıkardığını, helyumun neden önce Güneş’te bulunduğunu ve PRISM ışık bulmacasının 6. bölümünün her şeyi nasıl bir araya getirdiğini gösteriyor.',
      definition: 'Spektroskopi, ışığı renklerine (dalga boylarına) ayırarak hangi renklerin bulunduğunu ve ne kadar güçlü olduklarını görme yöntemidir. Her element kendi renklerini yayar ya da soğurur; bu yüzden yıldız ışığını ayırmak, yıldızın dış katmanlarında hangi elementlerin bulunduğunu gösterir.',
      level: 'ilkokul üst sınıflardan ortaokula',
      minutes: '15 dakika',
      materials: 'Kullanılmayan bir CD ya da DVD (bir yetişkinin önceden kestiği bir parça), siyah kâğıt, makas, bant, birkaç farklı lamba (akkor ya da LED ampul ile bir floresan lamba) ve karanlık bir oda.',
      curriculum: 'Türkiye’de MEB Fen Bilimleri Dersi Öğretim Programı’nda ışık, ilkokul ve ortaokul fen bilimlerinde işlenir. Bu konuyu doğrudan ele alan bir kazanım bulamadık; bu yüzden bu sayfa ışık konusuyla yalnızca genel olarak ilgilidir ve ek bir etkinlik olarak kullanılabilir. Önce ışığın dispersiyonu ve renk filtreleri sayfalarını okumak yardımcı olur.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Bir CD’nin parlak yüzünde, farklı renkteki ışığı farklı yönlere gönderen son derece ince oluklar vardır. Işığı renklerine ayırmak için bunu prizma yerine kullanabilirsin. Tek ihtiyacın bir parça CD ve birkaç lamba.'],
        ['ol', [
          'Bir parça CD’yi parlak yüzü bir lambaya bakacak şekilde tut ve gözünün yakınında yavaşça eğ. Bir açıda gökkuşağı şeridi görebilirsin. Görmezsen parçayı çevir ve açıyı değiştir.',
          'İki siyah kâğıdın düz kenarlarını yaklaşık 1 milimetre arayla tutarak ince bir yarık yap ve lambayı ışık yalnızca yarıktan gelecek şekilde kapat. Yarığı CD’nin olluklarıyla (daire biçimli izlerle) aynı hizaya getirmek renkli şeridi bulanık değil net tutar.',
          'Akkor ya da LED ampulü bir floresan lambayla karşılaştır. Akkor ve beyaz LED ampul neredeyse kesintisiz bir renk şeridi göstermeli. Floresan lambanın şeridinin üstünde aralıklı parlak çizgiler ara. Şeridin her lamba için nasıl farklı olduğunu çiz.',
        ]],
        ['note', '<strong>Güvenlik</strong>: Güneş’e asla bir CD’den bakma; gözlerine zarar verebilir. Parlak lambalara da dik dik bakma, yalnızca göz at. Lazer işaretleyici kullanma. CD’yi bir yetişkin kessin ve parçalar fırlamasın diye bezle örtsün. Parçanın kenarları keskindir, dikkatli tut. Kâğıt için makası da dikkatli kullan. Etki lambaya bağlıdır; görmezsen açıyı ve mesafeyi değiştir.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Beyaz ışık renklerin karışımıdır ve bir prizma ya da CD gibi bir araç bunları ayırır (<a href="/tr/learn/dispersion/">ışığın dispersiyonu</a> sayfasında gösterildiği gibi). Ortaya çıkan renk şeridine <strong>tayf</strong> (spektrum) denir ve tayfları incelemek spektroskopidir.'],
        ['p', 'Akkor ampulün teli gibi sıcak bir katıdan gelen ışık, her rengin bulunduğu kesintisiz bir şerit olarak çıkar. Elektrikle uyarılmış bir gazdan gelen ışık ise farklıdır. Her elementin atomları <strong>yalnızca kendine özgü renkleri</strong> yayar; bu yüzden tayfta parlak çizgiler görülür. Çizgiler her element için farklı yerlere düşer, tıpkı bir parmak izi gibi. Floresan bir tüpte ayrıca geniş bir renk aralığında parlayan bir kaplama da vardır; bu yüzden cıva gazının çizgileri kesintisiz bir şeridin üstünde durur. Yani çizgilerin konumu, ışığı hangi elementin yaydığını söyler.'],
        ['img', {
          src: '/img/learn/spectrum-tr.svg',
          alt: 'Şekil: Üstteki şerit, beyaz ışığın sürekli tayfıdır; 400 nm civarındaki mordan 700 nm civarındaki kırmızıya kesintisiz uzanır. Alttaki şerit hidrojen gazından gelen ışıktır: siyah arka planda yalnızca 410, 434, 486 ve 656 nm’de parlak çizgiler vardır. Her elementin çizgileri, tıpkı bir parmak izi gibi, kendine özgü yerlerdedir.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Bir yıldızın içinde ne olduğunu nasıl biliriz?'],
        ['p', 'Tersi de olur: bir element, yaydığı renklerin aynısındaki ışığı <strong>yutabilir</strong>. Kesintisiz bir ışık şeridi daha soğuk bir gazdan geçtiğinde, o gazın yuttuğu renklerde karanlık çizgiler eksik kalır. Güneş ışığını ayır; Güneş’in dış atmosferindeki elementlerin o renkleri almasıyla bırakılan çok sayıda karanlık çizgi görürsün.'],
        ['p', 'Bir yıldıza gitmeden neden yapıldığını böyle anlarız. Helyum, Dünya’da kimse bulmadan önce, 1868’deki bir tutulma sırasında Güneş’in tayfında tanıdık olmayan bir sarı çizgi olarak ilk kez göründü ve adı, Yunancada Güneş anlamına gelen “helios” sözcüğünden gelir. Dünya’da 1895’te bulundu.'],

        ['h2', 'Spektroskopi nerelerde kullanılır?'],
        ['ul', [
          '<strong>Astronomi</strong>: yıldızların ve uzak gökadaların ışığını ayırmak, neleri içerdiklerini ve ne kadar sıcak olduklarını gösterir.',
          '<strong>Adli bilimler ve malzeme testi</strong>: çok küçük bir miktardaki malzeme bile yaydığı ya da yuttuğu renklerle tanımlanabilir.',
          '<strong>Havai fişekler</strong>: alevlerin renkleri, içine konan elementlerin yaydığı renklerden gelir.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'PRISM ışık bulmacasının 6. bölümü “Convergence” (yakınsama) <strong>yeni bir parça getirmez</strong>. Şimdiye kadar öğrendiğin parçaları art arda zincirler. İlke kartındaki sahnede beyaz ışık bir prizmadan geçip kırmızı, yeşil ve maviye ayrılır ve çevrilmiş bir ayna yalnızca yeşil ışığı yeşil bir kristale gönderir.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'PRISM 6. bölümün, “Convergence” (yakınsama) ilke kartı; yazılar oyundaki gibi İngilizce. Soldaki tahtada, dokunmadan önce, ışık kaynağından çıkan beyaz ışık bir prizmadan geçip kırmızı, yeşil ve mavi ışınlara ayrılıyor; yeşil ışın bir aynaya çarpıp yukarı kırılıyor ve yeşil kristalden uzaklaşıyor. Sağdaki tahtada, dokunduktan sonra ayna dönmüş ve yeşil ışın aşağı kırılıyor, böylece yeşil kristal yanıyor. Altta gerçek optik aletlerin açıklaması ve oyun kuralı var.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Gerçek bir spektrometre ışığı daraltır, renkleri bir prizmayla ayırır ve her rengin ne kadar güçlü olduğunu ölçer. Oyundaki tek benzer adım, renkleri prizmayla ayırmaktır. 6. bölüm tahtaları renkleri bir <a href="/tr/learn/dispersion/">prizma</a> ile ayırır, ışınları bir <a href="/tr/learn/beam-splitter/">yarı geçirgen ayna (ışın bölücü)</a> ile böler ve her kristalin yalnızca doğru renkleri alması için istenmeyen renkleri engellemekte <a href="/tr/learn/color-filters/">renk filtrelerini</a> kullanır. <a href="/tr/daily/">Günün bulmacası</a>nın “zor” bulmacası 5., 6. ve 7. bölümler arasında dönüşümlü gelir; bu yüzden birkaç günde bir 6. bölüm tahtası çıkar. Sınıfta, herhangi bir şeye dokunmadan önce öğrencilere hangi rengin nereye gitmesi gerektiğini sor.'],
        ['note', 'Oyun tayf analizi yapmaz. Karanlık çizgiler ve element bulma yoktur. Prizmalar, aynalar ve filtrelerle ışınlara yol bulmayı konu alan bir bulmacadır.'],
      ],
      check: [
        {
          q: 'Akkor ampulün tayfı floresan lambanınkinden nasıl farklıdır?',
          a: 'Akkor ampul, her rengin bulunduğu kesintisiz bir şerit verir. Floresan lamba, kesintisiz bir şeridin üstünde belirli renklerde, aralıklı parlak çizgiler gösterir. Çizgiler içindeki cıva gazından gelir.',
        },
        {
          q: 'Tayftaki çizgilerin konumu hangi elementin orada olduğunu neden söyler?',
          a: 'Her element diğer her elementten farklı olan kendine özgü renkleri yayar ya da yutar; bu yüzden çizgiler tıpkı bir parmak izi gibi farklı yerlere düşer.',
        },
        {
          q: 'PRISM 6. bölüm ilke kartında yeşil kristali yakmak için ne gerekti?',
          a: 'Önce prizmanın beyaz ışığı ayırması, sonra da yeşil ışın yeşil kristale çarpsın diye aynanın çevrilmesi gerekti.',
        },
      ],
      differs: [
        'Oyunda bir element bulmak için tayfı okuyan bir araç yoktur. Karanlık ya da parlak çizgi göstermez.',
        'Oyundaki prizma ışığı yalnızca üç ışına ayırır: kırmızı, yeşil ve mavi. Gerçek bir tayf, sayısız renkten oluşan bir şerittir.',
        'Oyunda bir renk yalnızca açık ya da kapalıdır ve gücünü ölçen bir şey yoktur. Gerçek bir spektrometre her rengin gücünü ölçer ve grafik olarak çizer.',
        'Gerçek bir spektrometre önce ışığı ince bir yarıkla daraltır. Oyundaki ışık kaynağı zaten tek bir ince ışın olarak başlar.',
      ],
    },

    'zh-Hant': {
      title: '光譜分析',
      seoTitle: '什麼是光譜分析：把光分開，找出星星的成分 | PRISM',
      subtitle: 'PRISM 第 6 章「匯聚」',
      desc: '星星遠到無法親自去，我們怎麼知道它是由什麼組成的？透過光碟片碎片實驗、元素的指紋、比地球更早在太陽上發現的氦，以及光線謎題 PRISM 第 6 章，認識把光依顏色分開來看的光譜分析。',
      definition: '光譜分析是把光依波長（顏色）分開，看看裡面含有哪些顏色、各有多少的方法。每種元素發出或吸收的顏色都不同，所以把星光分開來看，就能知道星星外層有哪些元素。',
      level: '國小高年級到國中',
      minutes: '15 分鐘',
      materials: '不用的 CD 或 DVD 一片（由大人事先剪好的碎片）、黑紙、剪刀、膠帶、幾盞不同的燈（白熾燈泡或 LED 燈、日光燈）、昏暗的房間。',
      curriculum: '這一頁和臺灣 108 課綱自然科學領域（國小・國中）的「光與影像」、「光的反射與折射」等主題只有一般性的關聯，並沒有直接談這個主題的學習內容，所以可以當作延伸活動。先看過作為基礎的光的色散和濾色鏡，會很有幫助。',
      body: [
        ['h2', '小實驗'],
        ['p', 'CD 閃亮的記錄面刻有非常細密的溝槽，會把不同顏色的光送往不同的方向。用它來取代稜鏡，也能把光依顏色分開來看。只要一小片 CD 和幾盞燈就夠了。'],
        ['ol', [
          '把 CD 碎片的記錄面（閃亮的那一面）朝向燈，在靠近眼睛的地方慢慢傾斜。在某個角度可能會看到彩虹般的色帶。如果看不到色帶，就一邊轉動碎片一邊改變角度。',
          '把兩張黑紙的直邊對在一起，中間留約 1 公釐的細縫，擋在燈的前面，讓光只從細縫透出來。把細縫的方向和 CD 的溝槽（圓形的紋路）方向對齊，色帶就不會模糊，會變得清楚。',
          '依序比較白熾燈泡、LED 燈和日光燈。白熾燈泡和白光 LED 看起來幾乎是連成一片的色帶；日光燈則要觀察色帶上是不是有稀疏的亮線。把每盞燈的色帶有什麼不同畫下來。',
        ]],
        ['note', '<strong>安全</strong>：不要用 CD 看太陽，會傷到眼睛。明亮的燈也不要盯著看太久，只要瞄一下就好。不要使用雷射筆。CD 請由大人代為剪開，剪的時候用布蓋住，避免碎片飛濺。碎片的邊緣很鋒利，請小心。剪紙時也要小心。依房間裡燈的形狀，可能看不太清楚，如果看不到，就改變角度和距離試試看。'],

        ['h2', '發生了什麼事'],
        ['p', '白光是許多顏色混合而成，稜鏡或 CD 這類裝置能把這些顏色分開來（就像在<a href="/zh-Hant/learn/dispersion/">光的色散</a>中看到的那樣）。這樣分開排好的色彩條紋稱為<strong>光譜</strong>，觀察光譜就是光譜分析。'],
        ['p', '像白熾燈泡的燈絲這類燒得很熱的固體，發出的光是所有顏色連續不斷的色帶。但被電激發的氣體發出的光就不一樣了。氣體中的元素只會發出<strong>自己特定的顏色</strong>，所以光譜上會出現亮線。每種元素亮線出現的位置都不同，就像指紋一樣。日光燈裡面的螢光物質發出的光很寬廣，所以在連續的色帶上疊著水銀氣體的亮線。因此，看某道光的亮線位置，就能知道發出這道光的是什麼元素。'],
        ['img', {
          src: '/img/learn/spectrum-zh-Hant.svg',
          alt: '圖：上面的帶是白光分開後的連續光譜，從紫色（400nm 附近）到紅色（700nm 附近）顏色連續不斷。下面的帶是氫氣發出的光分開後的樣子：黑色背景上只有 410、434、486、656nm 四處亮線。每種元素的譜線位置不同，可以像指紋一樣用來辨認。',
          w: 640,
          h: 320,
        }],
        ['h3', '怎麼知道星星裡有什麼'],
        ['p', '反過來，元素也會<strong>吸收</strong>和自己發出的顏色相同的光。連續的光穿過冷的氣體時，只有那種氣體的元素吸收的位置，會缺了一條暗線。把太陽光分開來看，會出現許多暗線，那是太陽外層大氣中的元素吸收了那些顏色所留下的痕跡。'],
        ['p', '用這個方法，不必真的前往星星，也能知道星星是由什麼組成的。氦在 1868 年的日食中，因為太陽光譜裡一條陌生的黃線，比在地球上更早被人知道，並從希臘語中表示太陽的「helios」得名。在地球上找到氦，是更晚的 1895 年。'],

        ['h2', '光譜分析用在哪裡'],
        ['ul', [
          '<strong>天文學</strong>：把星星和遙遠星系的光分開，找出它們的成分和溫度。',
          '<strong>鑑識與材料檢測</strong>：即使是非常少量的物質，也能依它發出或吸收的光的顏色確認是什麼。',
          '<strong>煙火</strong>：煙火的顏色，來自裡面放入的元素所發出的顏色。',
        ]],

        ['h2', '遊戲裡的場景'],
        ['p', 'A Driven 的光線謎題 PRISM 的第 6 章「匯聚」<strong>沒有新零件</strong>，而是把到目前為止學過的零件接在一起使用。原理卡的場景中，白光通過稜鏡分成紅、綠、藍，再轉動鏡子，只把綠光送到綠色水晶。'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'PRISM 第 6 章「Convergence」（匯聚）的原理卡，文字和遊戲裡一樣是英文。左邊「點一下之前」的棋盤上，光源發出的白光通過稜鏡，分成紅、綠、藍三道光，綠光碰到鏡子向上反射，離開了綠色水晶。右邊「點一下之後」的棋盤上，鏡子轉了方向，綠光向下反射，綠色水晶亮了起來。下方是真實光學儀器的說明和遊戲規則。',
          w: 680,
          h: 1188,
        }],
        ['p', '真正的光譜儀會把光收窄，用稜鏡把顏色分開，再測量每種顏色的強度。遊戲裡相似的部分只有用稜鏡把顏色分開這一步。第 6 章的關卡用<a href="/zh-Hant/learn/dispersion/">稜鏡</a>把顏色分開，用<a href="/zh-Hant/learn/beam-splitter/">半透鏡（分光鏡）</a>把光束分開，再用<a href="/zh-Hant/learn/color-filters/">濾色鏡</a>濾掉不需要的顏色，只把需要的顏色送到各個水晶。<a href="/zh-Hant/daily/">每日謎題</a>的「困難」會輪流出現第 5、6、7 章的關卡，所以第 6 章的關卡每隔幾天會出現一次。上課時，請學生在點下去之前，先說說看：「這一關要把哪些顏色送到哪裡？」'],
        ['note', '遊戲並不是在做光譜分析。遊戲裡沒有暗線，也沒有找元素的玩法。遊戲是一個用稜鏡、鏡子和濾色鏡來找出光束路徑的謎題。'],
      ],
      check: [
        {
          q: '把白熾燈泡的光和日光燈的光做光譜分析，光譜會有什麼不同？',
          a: '白熾燈泡的光看起來是所有顏色連續不斷的色帶。日光燈則是在連續的色帶上，疏疏落落地出現特定顏色的亮線。那些亮線是裡面的水銀氣體發出的光。',
        },
        {
          q: '為什麼看光譜亮線的位置，就能知道是什麼元素？',
          a: '因為每種元素發出或吸收的光的顏色是固定的，而且彼此不同，所以每種元素亮線出現的位置都像指紋一樣不一樣。',
        },
        {
          q: '在 PRISM 第 6 章的原理卡中，要讓綠色水晶亮起來需要什麼？',
          a: '要先用稜鏡把白光分開，再轉動鏡子，讓綠色的那道光照到綠色水晶。',
        },
      ],
      differs: [
        '遊戲裡沒有看著光譜找出元素的裝置，也不會出現暗線或亮線。',
        '遊戲裡的稜鏡只會把光分成紅、綠、藍三道。真實的光譜是無數種顏色連成的色帶。',
        '遊戲裡的顏色只有亮或不亮，沒有測量顏色有多強的事。真實的光譜儀會測量每種顏色的強度，畫成圖表。',
        '真實的光譜儀一開始有把光收窄成細縫的步驟。遊戲裡的光源一開始就是一道細細的光束。',
      ],
    },

    th: {
      title: 'สเปกโทรสโกปี (การวิเคราะห์สเปกตรัม)',
      seoTitle: 'สเปกโทรสโกปีคืออะไร: วิธีแยกแสงเพื่อรู้ว่าดาวประกอบด้วยอะไร | PRISM',
      subtitle: 'PRISM บทที่ 6 “Convergence” (ลู่เข้า)',
      desc: 'ดาวอยู่ไกลเกินกว่าจะไปถึง แล้วรู้ได้อย่างไรว่าประกอบด้วยอะไร เรียนรู้สเปกโทรสโกปี ซึ่งแยกแสงตามสีเพื่อดู ผ่านการทดลองด้วยเศษแผ่นซีดี ลายนิ้วมือของธาตุ ฮีเลียมที่พบบนดวงอาทิตย์ก่อนบนโลก และบทที่ 6 ของเกมปริศนาแสง PRISM',
      definition: 'สเปกโทรสโกปีคือวิธีแยกแสงตามความยาวคลื่น (สี) เพื่อดูว่ามีสีใดอยู่บ้างและมีมากน้อยเพียงใด ธาตุแต่ละชนิดปล่อยและดูดกลืนสีไม่เหมือนกัน เมื่อแยกแสงดาวออกมาดูจึงรู้ได้ว่าชั้นนอกของดาวมีธาตุใดอยู่',
      level: 'ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น',
      minutes: '15 นาที',
      materials: 'แผ่นซีดีหรือดีวีดีที่ไม่ใช้แล้วหนึ่งแผ่น (เศษชิ้นที่ผู้ใหญ่ตัดไว้ล่วงหน้า) กระดาษสีดำ กรรไกร เทป หลอดไฟต่างชนิดกันหลายดวง (หลอดไส้ หลอดไฟ LED หลอดฟลูออเรสเซนต์) และห้องมืด',
      curriculum: 'หน้านี้เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง เพียงในระดับทั่วไป เพราะไม่มีเนื้อหาที่พูดถึงหัวข้อนี้โดยตรง จึงใช้เป็นกิจกรรมต่อยอดได้ การดูเรื่องการกระจายแสงและฟิลเตอร์สีซึ่งเป็นพื้นฐานก่อนจะช่วยได้มาก',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ด้านบันทึกข้อมูลที่เป็นประกายของซีดีมีร่องที่ถี่มาก จึงส่งแสงแต่ละสีไปคนละทิศทาง ใช้สิ่งนี้แทนปริซึมเพื่อแยกแสงตามสีได้ ใช้เพียงเศษซีดีหนึ่งชิ้นกับหลอดไฟสองสามดวงก็พอ'],
        ['ol', [
          'หันด้านบันทึกข้อมูล (ด้านที่เป็นประกาย) ของเศษซีดีไปทางหลอดไฟ แล้วค่อย ๆ เอียงใกล้ตา ที่มุมใดมุมหนึ่งอาจเห็นแถบสีรุ้ง ถ้าไม่เห็นแถบสี ให้หมุนเศษซีดีไปพร้อมกับเปลี่ยนมุม',
          'นำกระดาษสีดำสองแผ่นมาวางขอบตรงชิดกันโดยเว้นช่องประมาณ 1 มิลลิเมตรให้เป็นช่องแคบ แล้วบังหน้าหลอดไฟให้แสงออกมาได้เฉพาะทางช่อง ถ้าจัดทิศทางของช่องให้ตรงกับทิศทางของร่องซีดี (เส้นวงกลม) แถบสีจะไม่เบลอและชัดเจนขึ้น',
          'เปรียบเทียบหลอดไส้ หลอด LED และหลอดฟลูออเรสเซนต์ทีละดวง หลอดไส้และหลอด LED สีขาวจะเห็นเป็นแถบสีต่อเนื่องเกือบตลอด ส่วนหลอดฟลูออเรสเซนต์ให้ดูว่ามีเส้นสว่างห่าง ๆ อยู่บนแถบหรือไม่ ลองวาดภาพว่าแถบของหลอดไฟแต่ละดวงต่างกันอย่างไร',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามมองดวงอาทิตย์ผ่านซีดี เพราะเป็นอันตรายต่อดวงตา หลอดไฟสว่างก็อย่าจ้องนาน ให้เหลือบมองชั่วครู่เท่านั้น ห้ามใช้เลเซอร์พอยน์เตอร์ ให้ผู้ใหญ่เป็นคนตัดซีดีให้ และคลุมด้วยผ้าตอนตัดเพื่อไม่ให้เศษกระเด็น ขอบของเศษซีดีคม ควรระวัง การตัดกระดาษด้วยกรรไกรก็ควรระวังเช่นกัน ขึ้นอยู่กับรูปร่างของหลอดไฟในห้อง อาจมองเห็นไม่ชัด ถ้ามองไม่เห็นให้ลองเปลี่ยนมุมและระยะ'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แสงขาวคือแสงหลายสีผสมกัน และอุปกรณ์อย่างปริซึมหรือซีดีช่วยแยกสีเหล่านี้ออกจากกัน (เหมือนที่เห็นในหน้า<a href="/th/learn/dispersion/">การกระจายแสง</a>) แถบสีที่แยกออกมานี้เรียกว่า<strong>สเปกตรัม</strong> และการสำรวจสเปกตรัมคือสเปกโทรสโกปี'],
        ['p', 'แสงจากของแข็งที่ร้อนจัด เช่น ไส้หลอดของหลอดไส้ เป็นแถบสีที่ต่อเนื่องกันทุกสีโดยไม่ขาดตอน แต่แสงที่ก๊าซถูกกระตุ้นด้วยไฟฟ้าปล่อยออกมานั้นต่างออกไป ธาตุในก๊าซปล่อยออกมาเฉพาะ<strong>สีที่กำหนดของตัวเอง</strong> สเปกตรัมจึงมีเส้นสว่างปรากฏ ตำแหน่งที่เส้นปรากฏต่างกันไปตามธาตุ เหมือนเป็นลายนิ้วมือ หลอดฟลูออเรสเซนต์มีแสงจากสารเรืองแสงด้านในแผ่กว้าง จึงเห็นเส้นของไอปรอทซ้อนอยู่บนแถบต่อเนื่อง ดังนั้นเมื่อดูตำแหน่งเส้นของแสงใดก็รู้ได้ว่าธาตุใดเป็นผู้ปล่อยแสงนั้น'],
        ['img', {
          src: '/img/learn/spectrum-th.svg',
          alt: 'ภาพ: แถบด้านบนคือสเปกตรัมต่อเนื่องของแสงขาว ไล่ต่อเนื่องจากสีม่วง (ราว 400 นาโนเมตร) ไปจนถึงสีแดง (ราว 700 นาโนเมตร) แถบด้านล่างคือแสงจากแก๊สไฮโดรเจน ที่มีเพียงเส้นสว่างที่ 410, 434, 486 และ 656 นาโนเมตรบนพื้นสีดำ ธาตุแต่ละชนิดมีเส้นอยู่ตำแหน่งไม่เหมือนกัน จึงใช้ระบุธาตุได้เหมือนลายนิ้วมือ',
          w: 640,
          h: 320,
        }],
        ['h3', 'รู้ได้อย่างไรว่าในดาวมีอะไร'],
        ['p', 'ในทางกลับกัน ธาตุยัง<strong>ดูดกลืน</strong>แสงสีเดียวกับสีที่ตัวเองปล่อยออกมาด้วย เมื่อแสงต่อเนื่องผ่านก๊าซเย็น เฉพาะตำแหน่งที่ธาตุของก๊าซนั้นดูดกลืนไปจะหายไปเป็นเส้นมืด เมื่อแยกแสงอาทิตย์ออกมาดูจะเห็นเส้นมืดหลายเส้น นั่นคือรอยที่ธาตุในบรรยากาศชั้นนอกของดวงอาทิตย์ดูดกลืนสีเหล่านั้นไว้'],
        ['p', 'วิธีนี้ทำให้รู้ได้ว่าดาวประกอบด้วยอะไรโดยไม่ต้องไปถึงดาว ฮีเลียมเป็นที่รู้จักบนดวงอาทิตย์ก่อนบนโลก จากเส้นสีเหลืองแปลกตาในสเปกตรัมของดวงอาทิตย์ระหว่างสุริยุปราคาในปี 1868 และได้ชื่อมาจากคำภาษากรีก “helios” ที่แปลว่าดวงอาทิตย์ การพบฮีเลียมบนโลกเกิดขึ้นภายหลังในปี 1895'],

        ['h2', 'สเปกโทรสโกปีนำไปใช้ที่ไหน'],
        ['ul', [
          '<strong>ดาราศาสตร์</strong>: แยกแสงของดาวและกาแล็กซีที่อยู่ไกลเพื่อหาองค์ประกอบและอุณหภูมิ',
          '<strong>นิติวิทยาศาสตร์และการตรวจวัสดุ</strong>: แม้สารที่มีปริมาณน้อยมากก็ตรวจสอบได้ว่าคืออะไรจากสีของแสงที่สารปล่อยหรือดูดกลืน',
          '<strong>ดอกไม้ไฟ</strong>: สีของดอกไม้ไฟมาจากสีที่ธาตุซึ่งใส่ไว้ข้างในปล่อยออกมา',
        ]],

        ['h2', 'ฉากในเกม'],
        ['p', 'บทที่ 6 “Convergence” (ลู่เข้า) ของเกมปริศนาแสง PRISM จาก A Driven <strong>ไม่มีชิ้นส่วนใหม่</strong> แต่นำชิ้นส่วนที่เรียนมาจนถึงตอนนี้มาต่อกันใช้ ในฉากบนการ์ดอธิบายหลักการ แสงขาวผ่านปริซึมแยกเป็นสีแดง เขียว และน้ำเงิน แล้วหมุนกระจกเพื่อส่งเฉพาะแสงสีเขียวไปที่คริสตัลสีเขียว'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'การ์ดอธิบายหลักการของ PRISM บทที่ 6 “Convergence” (ลู่เข้า) ข้อความบนการ์ดเป็นภาษาอังกฤษเหมือนในเกม บนกระดานทางซ้ายก่อนแตะ แสงขาวจากแหล่งกำเนิดแสงผ่านปริซึมแยกเป็นลำแสงสีแดง เขียว และน้ำเงิน ลำแสงสีเขียวชนกระจกแล้วสะท้อนขึ้นด้านบน ห่างจากคริสตัลสีเขียว บนกระดานทางขวาหลังแตะ กระจกหมุนไปแล้ว ลำแสงสีเขียวจึงสะท้อนลงด้านล่างและคริสตัลสีเขียวติด ด้านล่างมีคำอธิบายเรื่องเครื่องมือทางแสงจริงและกติกาของเกม',
          w: 680,
          h: 1188,
        }],
        ['p', 'เครื่องสเปกโทรมิเตอร์จริงจะทำให้แสงแคบลง แยกสีด้วยปริซึม แล้ววัดว่าแต่ละสีแรงเท่าไร ส่วนที่คล้ายกันในเกมมีเพียงขั้นตอนแยกสีด้วยปริซึมเท่านั้น กระดานของบทที่ 6 ใช้<a href="/th/learn/dispersion/">ปริซึม</a>แยกสี ใช้<a href="/th/learn/beam-splitter/">กระจกกึ่งสะท้อน (ตัวแยกลำแสง)</a>แบ่งลำแสง และใช้<a href="/th/learn/color-filters/">ฟิลเตอร์สี</a>กรองสีที่ไม่ต้องการออก เพื่อส่งเฉพาะสีที่ต้องการไปที่คริสตัลแต่ละอัน ระดับ “ยาก” ของ<a href="/th/daily/">ปริศนาประจำวัน</a>จะวนมาจากบทที่ 5, 6 และ 7 ดังนั้นกระดานของบทที่ 6 จึงออกมาทุกสองสามวัน ในห้องเรียน ลองให้นักเรียนบอกก่อนแตะว่า “กระดานนี้ต้องส่งสีไหนไปที่ไหน”'],
        ['note', 'เกมไม่ได้วิเคราะห์สเปกตรัมจริง ในเกมไม่มีเส้นมืดหรือการค้นหาธาตุ เกมเป็นปริศนาที่ต้องหาเส้นทางส่งลำแสงด้วยปริซึม กระจก และฟิลเตอร์'],
      ],
      check: [
        {
          q: 'ถ้าแยกแสงของหลอดไส้กับแสงของหลอดฟลูออเรสเซนต์ สเปกตรัมจะต่างกันอย่างไร',
          a: 'แสงของหลอดไส้เห็นเป็นแถบสีต่อเนื่องทุกสีโดยไม่ขาดตอน ส่วนหลอดฟลูออเรสเซนต์เห็นเส้นสว่างของสีที่กำหนดอยู่ห่าง ๆ บนแถบต่อเนื่อง เส้นเหล่านั้นคือแสงที่ไอปรอทด้านในปล่อยออกมา',
        },
        {
          q: 'ทำไมดูตำแหน่งเส้นของสเปกตรัมแล้วจึงรู้ว่าเป็นธาตุอะไร',
          a: 'เพราะธาตุแต่ละชนิดปล่อยหรือดูดกลืนแสงสีที่กำหนดและต่างจากธาตุอื่น ตำแหน่งที่เส้นปรากฏจึงต่างกันไปตามธาตุเหมือนลายนิ้วมือ',
        },
        {
          q: 'ในการ์ดอธิบายหลักการของ PRISM บทที่ 6 ต้องทำอะไรจึงจะทำให้คริสตัลสีเขียวติด',
          a: 'ต้องใช้ปริซึมแยกแสงขาวออกมาก่อน แล้วหมุนกระจกให้ลำแสงสีเขียวไปถึงคริสตัลสีเขียว',
        },
      ],
      differs: [
        'ในเกมไม่มีอุปกรณ์ที่ดูสเปกตรัมแล้วหาว่าเป็นธาตุอะไร และไม่มีเส้นมืดหรือเส้นสว่างปรากฏ',
        'ปริซึมในเกมแยกแสงออกเป็นเพียงสามลำคือสีแดง เขียว และน้ำเงิน สเปกตรัมจริงเป็นแถบที่ต่อกันด้วยสีนับไม่ถ้วน',
        'ในเกมสีมีเพียงติดหรือดับ ไม่มีการวัดว่าสีแรงแค่ไหน เครื่องสเปกโทรมิเตอร์จริงวัดความเข้มของแต่ละสีแล้วเขียนเป็นกราฟ',
        'เครื่องสเปกโทรมิเตอร์จริงมีขั้นตอนแรกคือทำให้แสงแคบลงเป็นช่องแคบ แหล่งกำเนิดแสงในเกมเป็นลำแสงเส้นบางเส้นเดียวมาตั้งแต่ต้น',
      ],
    },

    ru: {
      title: 'Спектроскопия',
      seoTitle: 'Что такое спектроскопия: как свет рассказывает, из чего состоят звёзды | PRISM',
      subtitle: 'PRISM, глава 6 «Convergence» («Схождение»)',
      desc: 'Звёзды слишком далеко, чтобы к ним долететь, – как же узнать, из чего они состоят? Спектроскопия, при которой свет разделяют по цветам, показана в опыте с осколком компакт-диска, на примере «отпечатков пальцев» элементов, гелия, открытого сначала на Солнце, и в главе 6 головоломки со светом PRISM.',
      definition: 'Спектроскопия – это способ разделить свет по длинам волн (цветам) и посмотреть, какие цвета в нём есть и в каком количестве. Каждый элемент испускает и поглощает свои цвета, поэтому, разложив свет звезды, можно узнать, какие элементы есть во внешнем слое звезды.',
      level: 'от 5–6 классов начальной школы до основной школы',
      minutes: '15 минут',
      materials: 'Один ненужный CD или DVD (осколок, заранее вырезанный взрослым), чёрная бумага, ножницы, скотч, несколько разных ламп (лампа накаливания или светодиодная, люминесцентная), затемнённая комната.',
      curriculum: 'Страница лишь в общем смысле связана с ФГОС: окружающий мир в начальной школе, физика в 8 классе – раздел «Световые явления». Эту тему требования непосредственно не называют, поэтому материал можно использовать как дополнительное задание. Полезно сначала разобрать дисперсию света и цветные светофильтры, на которых всё основано.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'На блестящей стороне CD, где записаны данные, прорезаны очень частые бороздки, и они направляют свет разных цветов в разные стороны. Вместо призмы можно использовать этот диск, чтобы разделить свет по цветам. Достаточно одного осколка CD и нескольких ламп.'],
        ['ol', [
          'Поверните сторону записи осколка CD (блестящую) к лампе и медленно наклоняйте его близко к глазу. При каком-то угле может появиться радужная полоса. Если полосы нет, поворачивайте осколок и меняйте угол.',
          'Сложите два листа чёрной бумаги прямыми краями, оставив зазор около 1 миллиметра, чтобы получилась узкая щель, и закройте ими лампу так, чтобы свет выходил только через щель. Если направление щели совпадает с направлением бороздок CD (круговых линий), цветная полоса не расплывается и становится чёткой.',
          'По очереди сравните лампу накаливания, светодиодную и люминесцентную лампы. У лампы накаливания и белой светодиодной лампы полоса почти сплошная, а у люминесцентной посмотрите, видны ли на полосе редкие яркие линии. Нарисуйте, чем различаются полосы разных ламп.',
        ]],
        ['note', '<strong>Безопасность</strong>: не смотрите на Солнце через CD – это вредит глазам. Не смотрите долго и на яркую лампу, только мельком. Не используйте лазерную указку. CD пусть режет взрослый, накрыв его тканью, чтобы осколки не разлетались. Края осколков острые, будьте осторожны. Осторожно обращайтесь и с ножницами при резке бумаги. В зависимости от формы лампы в комнате может быть плохо видно; если ничего не видно, меняйте угол и расстояние.'],

        ['h2', 'Что произошло'],
        ['p', 'Белый свет – это смесь многих цветов, и такие устройства, как призма или CD, разделяют эти цвета (как мы видели на странице о <a href="/ru/learn/dispersion/">дисперсии света</a>). Разложенную таким образом полосу цветов называют <strong>спектром</strong>, а изучение спектров – спектроскопией.'],
        ['p', 'Свет раскалённого твёрдого тела, например нити лампы накаливания, – это сплошная полоса, в которой все цвета идут без разрывов. Но свет газа, возбуждённого электричеством, другой. Элементы газа испускают <strong>только свои определённые цвета</strong>, поэтому в спектре появляются яркие линии. У каждого элемента линии находятся в своих местах, как отпечатки пальцев. У люминесцентной лампы свет люминофора внутри широко разлит, поэтому на сплошной полосе видны линии паров ртути. Поэтому по положению линий в свете можно узнать, какой элемент этот свет испускает.'],
        ['img', {
          src: '/img/learn/spectrum-ru.svg',
          alt: 'Рисунок: Верхняя полоса – непрерывный спектр белого света: он идёт без разрывов от фиолетового (около 400 нм) до красного (около 700 нм). Нижняя полоса – свет водорода: на чёрном фоне видны только яркие линии на 410, 434, 486 и 656 нм. У каждого элемента линии находятся в своих местах, как отпечатки пальцев.',
          w: 640,
          h: 320,
        }],
        ['h3', 'Как узнать, что внутри звезды'],
        ['p', 'И наоборот, элементы <strong>поглощают</strong> свет тех же цветов, которые они сами испускают. Когда сплошной свет проходит через холодный газ, в тех местах, где элементы этого газа поглотили свет, остаются тёмные линии. Если разложить солнечный свет, появится много тёмных линий – это следы того, что элементы во внешней атмосфере Солнца поглотили эти цвета.'],
        ['p', 'Так можно узнать, из чего состоит звезда, не летя к ней. Гелий стал известен на Солнце раньше, чем на Земле: во время затмения 1868 года в спектре Солнца заметили незнакомую жёлтую линию, и название ему дали от греческого слова «helios», означающего Солнце. На Земле гелий нашли позже, в 1895 году.'],

        ['h2', 'Где применяется спектроскопия'],
        ['ul', [
          '<strong>Астрономия</strong>: свет звёзд и далёких галактик разлагают, чтобы узнать состав и температуру.',
          '<strong>Криминалистика и контроль материалов</strong>: даже очень малое количество вещества можно определить по цветам света, который оно испускает или поглощает.',
          '<strong>Фейерверки</strong>: цвет фейерверка происходит от цветов, которые испускают элементы, добавленные внутрь.',
        ]],

        ['h2', 'Сцена из игры'],
        ['p', 'В главе 6 «Convergence» («Схождение») головоломки со светом PRISM от A Driven <strong>нет новых элементов</strong>: используются те, что вы уже изучили, соединённые вместе. В сцене на карточке с принципом белый свет проходит через призму и разделяется на красный, зелёный и синий, а затем зеркало поворачивают, и только зелёный свет идёт на зелёный кристалл.'],
        ['img', {
          src: '/img/optics/en-ch6.webp',
          alt: 'Карточка с принципом главы 6 PRISM «Convergence» («Схождение»); надписи на ней английские, как в игре. На левом поле, до нажатия, белый свет от источника проходит через призму и разделяется на красный, зелёный и синий лучи; зелёный луч попадает на зеркало, отражается вверх и уходит от зелёного кристалла. На правом поле, после нажатия, зеркало повёрнуто, зелёный луч отражается вниз, и зелёный кристалл загорается. Внизу – объяснение настоящих оптических приборов и правило игры.',
          w: 680,
          h: 1188,
        }],
        ['p', 'Настоящий спектрометр сужает свет, разделяет цвета призмой и измеряет, насколько силён каждый цвет. В игре похож только шаг разделения цветов призмой. На полях главы 6 цвета разделяют <a href="/ru/learn/dispersion/">призмой</a>, лучи делят <a href="/ru/learn/beam-splitter/">полупрозрачным зеркалом (светоделителем)</a>, а ненужные цвета отсеивают <a href="/ru/learn/color-filters/">цветными светофильтрами</a>, посылая на каждый кристалл только нужные цвета. В «сложных» уровнях <a href="/ru/daily/">головоломки дня</a> по очереди выпадают поля глав 5, 6 и 7, поэтому поле главы 6 попадается раз в несколько дней. На уроке попросите учеников, прежде чем нажимать, сказать: «Какие цвета на этом поле нужно отправить куда?»'],
        ['note', 'Игра не занимается спектральным анализом. Тёмных линий и поиска элементов в игре нет. Игра – это головоломка, где нужно найти путь для луча с помощью призм, зеркал и фильтров.'],
      ],
      check: [
        {
          q: 'Чем различаются спектры света лампы накаливания и люминесцентной лампы?',
          a: 'Свет лампы накаливания виден как сплошная полоса, где все цвета идут без разрывов. У люминесцентной лампы на сплошной полосе видны редкие яркие линии определённых цветов. Эти линии – свет паров ртути внутри лампы.',
        },
        {
          q: 'Почему по положению линий в спектре можно узнать элемент?',
          a: 'Потому что каждый элемент испускает или поглощает свет строго определённых цветов, у разных элементов они разные, и поэтому места, где появляются линии, у каждого элемента свои, как отпечатки пальцев.',
        },
        {
          q: 'Что нужно было сделать на карточке с принципом главы 6 PRISM, чтобы зажечь зелёный кристалл?',
          a: 'Сначала призмой разделить белый свет, а затем повернуть зеркало так, чтобы зелёный луч попал на зелёный кристалл.',
        },
      ],
      differs: [
        'В игре нет устройства, которое по спектру определяет элемент. Тёмные и яркие линии там тоже не появляются.',
        'Призма в игре разделяет свет только на три луча – красный, зелёный и синий. Настоящий спектр – это полоса из бесчисленных цветов, идущих подряд.',
        'В игре цвета только горят или не горят, а силу цвета никто не измеряет. Настоящий спектрометр измеряет силу каждого цвета и строит график.',
        'У настоящего спектрометра первым идёт шаг, где свет сужают до узкой щели. Источник света в игре с самого начала даёт один тонкий луч.',
      ],
    },
  },
};
