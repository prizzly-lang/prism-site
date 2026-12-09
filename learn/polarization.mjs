/**
 * 개념 페이지 7/7 「편광」(`/learn/polarization/`)의 한·영 문구. 틀은 prism 저장소
 * `docs/OPTICS-SITE.md` 3절, 순서는 `site.mjs`의 CONCEPTS.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - 7챕터 「편광」(영어 Polarization). `src/levels.json`의 7챕터 60판은 광원·거울·반투명 거울·
 *   편광판·결정만 쓴다(프리즘·필터·벽 없음). 규칙은 `src/engine/beam.ts`의 passesPolarizer와
 *   polarizer 분기, 타입은 `src/engine/types.ts`의 Pol.
 * - 편광판은 두 자세뿐(세로 무늬, 가로 무늬)이고 탭하면 바뀐다. 무늬가 새겨진 광원의 빛은 처음부터
 *   한 방향이다. 같은 무늬를 만나면 지나가고 엇갈리면 사라진다. 밝기는 변하지 않는다.
 *   무늬 없는 광원의 빛은 어느 편광판이든 지나가고 그 무늬로 편광된다(1~6챕터의 모든 광원은 무늬 없음).
 *   거울·반투명 거울은 편광을 그대로 둔다.
 * - 원리 카드: `src/game/optics.ts`의 CMP_POLARIZE, 그림 `/img/optics/<lang>-ch7.webp`.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 빛은 나아가는 방향에 수직으로 떨리는 가로파다. 햇빛·전구 빛은 온갖 방향으로 떨린다(편광되지 않음).
 * - 편광판은 한 방향으로 떨리는 빛만 통과시킨다. 편광되지 않은 빛은 통과하면 밝기가 대략 절반이 된다.
 * - 투과 방향이 90도 어긋난 두 장은 빛을 거의 다 막는다. 그 사이에 45도로 한 장을 끼우면 빛이 다시 지난다.
 * - 물이나 도로 같은 매끈한 면에서 반사된 빛은 면과 나란한 방향으로 떨리는 성분이 많다(부분 편광).
 *   편광 선글라스는 그 방향을 막아 눈부심을 줄인다.
 * - 액정 화면(LCD)은 편광판을 쓰고, 그래서 편광 선글라스를 쓰고 돌리면 화면이 어두워질 수 있다.
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 편광은 한국·NGSS·영국 표에 모두 없다. 「심화」로 쓰고 근거 번호를 지어내지 않는다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」. 게임이 비스듬한 각도나 밝기 변화를 다룬다는 말.
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 분량·구성은 ko와 같다(절·단계·문단·그림·확인 문제·다른 점 하나씩 대응). 「오늘의 빛 퍼즐」 링크는 /ja/daily/·/zh-Hans/daily/로.
 *   교육과정은 ko처럼 「직접 다루는 단원은 확인하지 못함, 발전(拓展)」으로 쓰고 바탕으로 일본 中1「光と音」 빛의 반사, 중국 八年级「光的反射」만 들었다.
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인(LOMLOE 초등·ESO)·프랑스(cycle 3·4, seconde)에서도
 *   편광을 직접 다루는 내용을 확인하지 못해 「심화」로 썼다. 게임이 두 언어를 지원하지 않아 원리 카드는 영어판(en-ch7),
 *   원리 그림은 polarization-es/-fr.svg.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다.
 *   교육과정은 인도네시아 Kurikulum Merdeka(SD는 IPAS 과목이라 IPAS로 썼다), 독일 Lehrplan, 브라질 BNCC에서도 편광을 직접 다루는 내용을 확인하지 못해
 *   「심화」로 썼다. 원리 카드는 영어판(en-ch7), 원리 그림은 polarization-id/-de/-pt-BR.svg.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다.
 */
export default {
  slug: 'polarization',
  order: 7,
  chapter: 7,
  date: '2026-12-02',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '편광',
      seoTitle: '빛의 편광: 편광 선글라스가 눈부심을 줄이는 원리 | PRISM',
      subtitle: 'PRISM 7챕터 「편광」',
      desc: '편광 선글라스는 어떻게 물에 반사된 눈부심을 줄일까요? 빛이 한쪽 방향으로만 떨리게 걸러 주는 편광을 선글라스 겹쳐 돌리기 실험, 휴대폰 화면, 빛 퍼즐 PRISM 7챕터로 알아봅니다.',
      definition: '편광은 빛이 한쪽 방향으로만 떨리는 상태입니다. 햇빛은 온갖 방향으로 떨리지만, 편광판은 한 방향으로 떨리는 빛만 통과시켜 빛을 편광시킵니다.',
      level: '초등 5~6학년부터 중학생',
      minutes: '15분',
      materials: '편광 선글라스(렌즈 두 개를 쓰거나 선글라스 두 개), 휴대폰이나 컴퓨터 화면, 유리컵과 물이나 쟁반, 밝은 전등.',
      curriculum: '한국 2022 개정 과학과, 미국 NGSS, 영국 KS3에서 편광을 직접 다루는 성취기준은 확인하지 못했습니다. 그래서 심화 활동으로 읽으면 됩니다. 바탕이 되는 빛의 반사를 먼저 보면 도움이 됩니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '편광 선글라스가 있으면 빛이 어느 방향으로 떨리는지를 눈으로 확인할 수 있습니다. 편광 렌즈 두 개(선글라스 두 개, 또는 한 개와 편광 필름 조각)와 휴대폰 화면만 있으면 됩니다. 편광 선글라스가 아닌 보통 선글라스는 이 실험이 되지 않습니다.'],
        ['ol', [
          '렌즈 하나를 밝은 전등 앞에 두고 들여다봅니다. 전등이 조금 어두워 보입니다.',
          '렌즈 두 개를 겹쳐 같은 전등을 보면서, 한 개를 천천히 돌립니다. 돌리다 보면 밝아졌다가 어두워지고, 가장 밝았던 자리에서 90도 돌린 자리에서 가장 어두워집니다. 한 바퀴 돌리면 이런 자리가 두 번 나옵니다.',
          '이번에는 렌즈 하나로 휴대폰이나 컴퓨터 화면을 봅니다. 렌즈를 천천히 돌리면 화면이 어두워지거나 사라지는 자리가 있을 수 있습니다. 화면과 렌즈 종류에 따라 안 보일 수도 있으니, 안 되면 휴대폰을 가로와 세로로 돌려 봅니다.',
          '물이 담긴 쟁반이나 매끈한 바닥에 반사된 전등 불빛을, 낮은 각도로 비스듬히 바라보며 렌즈를 돌려 봅니다. 바로 위에서 내려다보면 잘 안 됩니다. 불빛이 가장 흐려지는 자리가 있는지 살펴봅니다.',
        ]],
        ['note', '<strong>안전</strong>: 렌즈로 태양을 보지 않습니다. 편광 렌즈도 태양을 똑바로 보는 것을 막아 주지 못합니다. 밝은 전등도 오래 쳐다보지 말고 잠깐씩만 봅니다. 유리컵은 깨지지 않게 조심합니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '빛은 나아가는 방향에 수직으로 떨리면서 나아갑니다. 햇빛이나 전구의 빛은 온갖 방향으로 떨리는 빛이 섞여 있습니다. <strong>편광판</strong>은 통과시키는 방향이 정해져 있어서, 그 방향으로 떨리는 빛만 통과시킵니다. 이렇게 한 방향으로만 떨리게 걸러 낸 빛을 <strong>편광된 빛</strong>이라고 합니다. 편광되지 않은 빛이 편광판을 지나면 밝기는 대략 절반이 됩니다.'],
        ['p', '두 번째 렌즈를 돌리면 두 렌즈의 방향이 같을 때는 빛이 그대로 지나가고, 90도 어긋나면 첫 렌즈를 지난 빛이 둘째 렌즈에서 거의 다 막힙니다. 방향이 엇갈린 두 편광판이 빛을 막는다는 것이 편광의 가장 기본적인 모습입니다. 재미있게도, 엇갈린 두 장 사이에 45도쯤 기울인 한 장을 더 끼우면 막혔던 빛이 다시 조금 지나갑니다(렌즈 세 장이 있으면 해 볼 수 있습니다).'],
        ['img', {
          src: '/img/learn/polarization-ko.svg',
          alt: '그림: 왼쪽의 빛은 온갖 방향으로 떨립니다. 세로 편광판을 지나면 세로로만 떨리는 빛이 남습니다. 그 빛은 가로 편광판을 거의 지나가지 못해서, 두 장을 엇갈려 겹치면 어둡게 보입니다.',
          w: 640,
          h: 310,
        }],
        ['h3', '편광 선글라스는 어떻게 눈부심을 줄일까'],
        ['p', '물이나 젖은 도로처럼 매끈한 면에서 반사된 빛은, 그 면과 나란한 방향으로 떨리는 빛이 많습니다. 편광 선글라스는 그 방향의 빛을 막도록 만들어져 있어서, 반사된 눈부심은 줄이고 다른 빛은 많이 남깁니다. 그래서 낚시, 운전, 스키에서 많이 씁니다. 이것도 거울에서 일어나는 것과 같은 <a href="/learn/reflection/">반사</a> 현상입니다.'],

        ['h2', '편광은 어디에 쓰일까'],
        ['ul', [
          '<strong>액정 화면(LCD)</strong>: 많은 휴대폰과 컴퓨터 화면의 액정은 편광판 사이에서 빛의 떨림 방향을 바꿔 밝기를 조절합니다.',
          '<strong>3D 영화 안경</strong>: 두 눈에 서로 다른 편광판을 씌워, 눈마다 다른 영상이 들어가게 합니다.',
          '<strong>카메라 편광 필터</strong>: 렌즈 앞에 달아 물과 유리의 반사를 줄이고 하늘을 더 짙게 찍습니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM의 7챕터 「편광」에는 <strong>편광판</strong>이 나옵니다. 편광판에는 세로 무늬와 가로 무늬 두 가지 자세가 있고, 탭하면 서로 바뀝니다. 몸통에 무늬가 새겨진 광원은 처음부터 한 방향으로 떨리는 빛을 냅니다. 편광판은 자기 무늬와 같은 방향으로 떨리는 빛만 통과시키고, 엇갈린 무늬에 닿은 빛은 거기서 사라집니다. 거울과 반투명 거울은 빛의 떨림 방향을 그대로 둡니다. 원리 카드의 장면에서는 무늬가 새겨진 광원의 파랑 빛이 가로 무늬 편광판에 막혀 결정이 꺼져 있다가, 편광판을 세로 무늬로 돌리자 빛이 지나가 결정이 켜집니다.'],
        ['img', {
          src: '/img/optics/ko-ch7.webp',
          alt: 'PRISM 7챕터 「편광」 원리 카드. 왼쪽 「탭 전」 판에서는 세로 무늬가 새겨진 광원이 파랑 빛을 내지만 가로 무늬 편광판에 막혀 파랑 결정이 꺼져 있습니다. 오른쪽 「탭 후」 판에서는 편광판이 세로 무늬로 돌아가 파랑 빛이 지나가 파랑 결정이 켜집니다. 아래에 진짜 편광과 게임 규칙에 대한 설명이 적혀 있습니다.',
          w: 680,
          h: 1096,
        }],
        ['p', '7챕터의 판은 편광판과 함께 <a href="/learn/reflection/">거울</a>과 <a href="/learn/beam-splitter/">반투명 거울</a>을 씁니다. 7챕터의 모든 판에는 무늬가 새겨진 광원이 있고, 많은 판에서 빛줄기를 나눈 뒤 갈래마다 무늬가 맞는 편광판을 거치게 해야 결정이 켜집니다. 수업에서는 탭하기 전에 「이 빛은 지금 어느 편광판에서 막힐까?」를 먼저 말해 보게 하세요. 7챕터 판은 <a href="/daily/">오늘의 빛 퍼즐</a>의 「어려움」에도 나옵니다.'],
        ['note', '게임이 편광을 완전히 재현하는 것은 아닙니다. 실제 편광판은 비스듬히 돌려도 쓸 수 있지만, 게임의 편광판은 두 자세뿐입니다. 또 게임에서는 빛이 지나가도 밝기가 그대로입니다.'],
      ],
      check: [
        {
          q: '편광 렌즈 두 개를 겹쳐 하나를 돌리면 왜 어두워지는 자리가 생길까요?',
          a: '두 렌즈의 방향이 같으면 빛이 지나가지만, 90도 어긋나면 첫 렌즈를 지난 빛은 한 방향으로만 떨리는데, 둘째 렌즈는 그와 수직인 방향의 빛만 통과시키기 때문입니다.',
        },
        {
          q: '편광 선글라스가 물에 반사된 눈부심을 줄여 주는 까닭은 무엇일까요?',
          a: '매끈한 면에서 반사된 빛에는 그 면과 나란한 방향으로 떨리는 빛이 많은데, 선글라스가 그 방향의 빛을 막기 때문입니다.',
        },
        {
          q: 'PRISM 7챕터에서 가로 무늬 편광판에 막히던 빛을 지나가게 하려면 어떻게 해야 하나요?',
          a: '광원에 새겨진 무늬와 편광판의 무늬가 같아지도록 편광판을 탭해 돌립니다. 무늬가 같으면 빛이 지나갑니다.',
        },
      ],
      differs: [
        '실제 편광판은 비스듬히 돌려 빛을 일부만 통과시킬 수 있지만, 게임의 편광판은 세로와 가로 두 자세뿐입니다.',
        '실제로는 편광되지 않은 빛이 편광판을 지나면 대략 절반으로 어두워집니다. 게임에서는 빛이 지나가도 밝기가 그대로입니다.',
        '게임에서는 같은 무늬는 전부 통과하고 엇갈린 무늬는 전부 막힙니다. 실제로는 엇갈린 두 장 사이에 한 장을 비스듬히 끼우면 빛이 다시 지나가지만, 게임에는 이런 경우가 없습니다.',
      ],
    },

    en: {
      title: 'Polarization',
      seoTitle: 'Polarization of Light: How Polarized Sunglasses Work | PRISM',
      subtitle: 'PRISM chapter 7 “Polarization”',
      desc: 'How can polarized sunglasses cut the glare reflected from water? A sunglasses experiment, phone screens, and chapter 7 of the PRISM light puzzle show how polarization lets light shake in only one direction.',
      definition: 'Polarization is light that shakes in only one direction. Sunlight shakes in every direction, but a polarizer lets through only light shaking one way, which polarizes the light.',
      level: 'Ages 10 to 14',
      minutes: '15 minutes',
      materials: 'Polarized sunglasses (two lenses or two pairs), a phone or computer screen, a glass of water or a tray, and a bright lamp.',
      curriculum: 'We have not confirmed a standard that covers polarization directly in the Korean 2022 science curriculum, the US NGSS or England’s KS3. Treat it as an extension activity. It helps to read the reflection of light page first.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'With polarized sunglasses you can see which way light shakes. You need two polarized lenses (two pairs of sunglasses, or one pair and a piece of polarizing film) and a phone screen. Ordinary tinted sunglasses will not work for this.'],
        ['ol', [
          'Look at a bright lamp through one lens. The lamp looks a little dimmer.',
          'Stack two lenses and look at the same lamp while you slowly turn one. It gets brighter and then darker, and it is darkest a quarter turn (90 degrees) from the brightest spot. In one full turn this happens twice.',
          'Now look at a phone or computer screen through one lens and turn the lens slowly. At some angle the screen may go dark or vanish. It depends on the screen and the lens, so if nothing happens, turn the phone between landscape and portrait.',
          'Look at the reflection of the lamp on a tray of water or a smooth floor from a low, slanting angle, and turn the lens. It will not work well looking straight down. See whether the reflection fades at some angle.',
        ]],
        ['note', '<strong>Safety</strong>: never look at the Sun through a lens. Polarized lenses do not make it safe. Do not stare at bright lamps either, just glance. Handle the glass carefully so it does not break.'],

        ['h2', 'What happened'],
        ['p', 'Light shakes at right angles to the direction it travels. Sunlight and bulb light are a mix of light shaking in every direction. A <strong>polarizer</strong> has a built-in direction and lets through only light that shakes along it. Light filtered to shake in one direction is called <strong>polarized</strong>. Unpolarized light that goes through a polarizer comes out about half as bright.'],
        ['p', 'When you turn the second lens, light passes straight through when the two lenses point the same way. When they are 90 degrees apart, the light that left the first lens is almost all blocked by the second. Crossed polarizers blocking light is the most basic picture of polarization. Oddly, if you slip a third one in between the crossed pair at about 45 degrees (you can try it if you have three lenses), some of the blocked light gets through again.'],
        ['img', {
          src: '/img/learn/polarization-en.svg',
          alt: 'Diagram: On the left, light shakes in every direction. After a vertical polarizer, only light shaking up and down is left. Almost none of that light can pass a horizontal polarizer, so two crossed polarizers look dark.',
          w: 640,
          h: 310,
        }],
        ['h3', 'How do polarized sunglasses cut glare?'],
        ['p', 'Light reflected from a smooth surface such as water or a wet road contains a lot of light shaking parallel to that surface. Polarized sunglasses are made to block that direction, so they cut the reflected glare and leave most other light. That is why they are popular for fishing, driving and skiing. This is the same kind of <a href="/learn/reflection/">reflection</a> that happens at a mirror.'],

        ['h2', 'Where polarization is used'],
        ['ul', [
          '<strong>LCD screens</strong>: the liquid crystals in many phone and computer screens twist the direction light shakes between polarizers to set brightness.',
          '<strong>3D cinema glasses</strong>: a different polarizer over each eye sends a different picture to each eye.',
          '<strong>Camera polarizing filters</strong>: they sit in front of the lens to cut reflections off water and glass and to darken the sky.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'Chapter 7 “Polarization” of the light puzzle PRISM from A Driven brings in the <strong>polarizer</strong>. It has two positions, vertical stripes and horizontal stripes, and a tap switches between them. A light source with stripes on its body sends out light that already shakes one way. A polarizer passes only light shaking the same way as its stripes, and light that meets crossed stripes disappears there. Mirrors and beam splitters leave the shaking direction alone. In the scene on the principle card, blue light from a striped source is blocked by a horizontal polarizer so the crystal is dark. Then the polarizer is turned to vertical, the light passes, and the crystal lights up.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'The principle card for PRISM chapter 7, Polarization. In the left board, before a tap, a light source marked with vertical stripes sends blue light, but a horizontal polarizer blocks it and the blue crystal stays dark. In the right board, after a tap, the polarizer has turned to vertical stripes, the blue light passes, and the blue crystal lights up. Below are an explanation of real polarization and the game rule.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Chapter 7 boards use polarizers together with <a href="/learn/reflection/">mirrors</a> and <a href="/learn/beam-splitter/">beam splitters</a>. Every chapter 7 board has a striped light source, and on many boards you split a beam and send each branch through a polarizer with matching stripes to light a crystal. In class, ask students where the light will be blocked before they tap anything. Chapter 7 boards also show up as the “hard” puzzle in <a href="/daily/">today’s light puzzles</a>.'],
        ['note', 'The game does not copy polarization completely. A real polarizer works at a slant too, but the polarizers in the game have just two positions. Light also keeps its brightness when it passes.'],
      ],
      check: [
        {
          q: 'Why are there angles where two stacked polarized lenses go dark as you turn one?',
          a: 'When the two lenses point the same way, light passes. When they are 90 degrees apart, the light from the first lens shakes in only one direction, and the second lens passes only light shaking at right angles to that.',
        },
        {
          q: 'Why do polarized sunglasses cut glare reflected off water?',
          a: 'Light reflected from a smooth surface has a lot of light shaking parallel to that surface, and the sunglasses block that direction.',
        },
        {
          q: 'In PRISM chapter 7, how do you get light through a polarizer with horizontal stripes that blocks it?',
          a: 'Tap the polarizer to turn it so its stripes match the stripes on the light source. When the stripes match, the light passes.',
        },
      ],
      differs: [
        'A real polarizer can be turned to any angle and pass part of the light, but the polarizers in the game have just two positions, vertical and horizontal.',
        'Real unpolarized light comes out about half as bright after a polarizer. In the game, light keeps its brightness when it passes.',
        'In the game, matching stripes pass everything and crossed stripes block everything. In real life, slipping a third polarizer at a slant between a crossed pair lets light through again, and the game has no such case.',
      ],
    },

    ja: {
      title: '偏光',
      seoTitle: '偏光とは？偏光板2枚で光が消えるしくみを図で | PRISM',
      subtitle: 'PRISM 第7章「偏光」',
      desc: '偏光サングラスは、どうやって水面のギラつきをへらすのでしょう？光がひとつの向きにだけふるえるようにこし取る偏光を、サングラスを重ねて回す実験、スマートフォンの画面、光のパズルPRISM第7章で説明します。',
      definition: '偏光とは、光がひとつの向きにだけふるえている状態です。太陽の光はあらゆる向きにふるえていますが、偏光板はひとつの向きにふるえる光だけを通して、光を偏光させます。',
      level: '小学校高学年〜中学生',
      minutes: '15分',
      materials: '偏光サングラス（レンズ2枚分、またはサングラス2つ）、スマートフォンかパソコンの画面、水の入ったコップかおぼん、明るい電灯。',
      curriculum: '学習指導要領で偏光を直接扱う単元は確認できていません。発展的な活動として読んでください。中学校1年「光と音」で学ぶ光の反射が土台になるので、光の反射のページを先に読むと理解しやすくなります。',
      body: [
        ['h2', '小さな実験'],
        ['p', '偏光サングラスがあれば、光がどの向きにふるえているかを目で確かめられます。偏光レンズ2枚（サングラス2つ、または1つと偏光フィルムのきれはし）と、スマートフォンの画面があれば十分です。偏光でないふつうのサングラスでは、この実験はできません。'],
        ['ol', [
          'レンズ1枚を明るい電灯の前に置いてのぞきます。電灯が少し暗く見えます。',
          'レンズ2枚を重ねて同じ電灯を見ながら、1枚をゆっくり回します。回していくと明るくなったり暗くなったりし、いちばん明るかった位置から90度回した位置でいちばん暗くなります。1回転させると、このような位置が2回あらわれます。',
          '今度はレンズ1枚でスマートフォンやパソコンの画面を見ます。レンズをゆっくり回すと、画面が暗くなったり消えたりする位置があるかもしれません。画面やレンズの種類によっては見えないこともあるので、うまくいかなければスマートフォンを横向きと縦向きに回してみます。',
          '水を入れたおぼんやなめらかな床に映った電灯の光を、低い角度からななめに見ながら、レンズを回します。真上から見下ろすとうまくいきません。光がいちばんぼやける位置があるか見てみます。',
        ]],
        ['note', '<strong>安全</strong>：レンズで太陽を見てはいけません。偏光レンズでも、太陽をまっすぐ見るのは防げません。明るい電灯も長く見つめず、ちらっと見るだけにします。コップはわらないように気をつけます。'],

        ['h2', '何が起きたのか'],
        ['p', '光は進む向きに対して垂直な向きにふるえながら進みます。太陽の光や電球の光には、あらゆる向きにふるえる光がまざっています。<strong>偏光板</strong>は通す向きが決まっていて、その向きにふるえる光だけを通します。このようにひとつの向きにだけふるえるようにこし取った光を<strong>偏光</strong>といいます。偏光していない光が偏光板を通ると、明るさはおよそ半分になります。'],
        ['p', '2枚目のレンズを回すと、2枚の向きが同じときは光がそのまま通り、90度ずれると、1枚目を通った光が2枚目でほとんどさえぎられます。向きが直交した2枚の偏光板が光をさえぎることが、偏光のいちばん基本的なすがたです。おもしろいことに、直交した2枚のあいだに45度ほどかたむけた1枚をはさむと、さえぎられていた光がまた少し通ります（レンズが3枚あればためせます）。'],
        ['img', {
          src: '/img/learn/polarization-ja.svg',
          alt: '図：左の光はいろいろな向きにふるえています。たての偏光板を通ると、たてにだけふるえる光が残ります。その光はよこの偏光板をほとんど通りぬけられないので、2枚を直交させて重ねると暗く見えます。',
          w: 640,
          h: 310,
        }],
        ['h3', '偏光サングラスはどうやってギラつきをへらすの？'],
        ['p', '水面やぬれた道路のようになめらかな面で反射した光には、その面と平行な向きにふるえる光が多くふくまれます。偏光サングラスはその向きの光をさえぎるように作られているので、反射のギラつきはへらし、ほかの光は多く残します。そのため、釣りや運転、スキーでよく使われます。これも鏡で起きるのと同じ<a href="/ja/learn/reflection/">反射</a>の現象です。'],

        ['h2', '偏光はどこで使われている？'],
        ['ul', [
          '<strong>液晶画面（LCD）</strong>：多くのスマートフォンやパソコンの画面では、液晶が偏光板のあいだで光のふるえる向きを変えて、明るさを調節しています。',
          '<strong>3D映画のメガネ</strong>：左右の目にちがう偏光板をかぶせて、それぞれの目にちがう映像が入るようにしています。',
          '<strong>カメラの偏光フィルター</strong>：レンズの前につけて、水やガラスの反射をへらし、空をより濃く写します。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMの第7章「偏光」には<strong>偏光板</strong>が登場します。偏光板には、たてじまとよこじまの2つの向きがあり、タップすると入れかわります。本体にしま模様のある光源は、はじめからひとつの向きにふるえる光を出します。偏光板は自分のしまと同じ向きにふるえる光だけを通し、しまが交差した偏光板に当たった光はそこで消えます。鏡とハーフミラーは、光のふるえる向きを変えません。原理カードの場面では、しま模様のある光源の青い光がよこじまの偏光板にさえぎられて結晶が消えていますが、偏光板をたてじまに回すと光が通って結晶が灯ります。'],
        ['img', {
          src: '/img/optics/ja-ch7.webp',
          alt: 'PRISM第7章「偏光」の原理カード。タップ前の盤面では、たてじまのある光源が青い光を出しますが、よこじまの偏光板にさえぎられて青い結晶は消えています。タップ後の盤面では偏光板がたてじまに回り、青い光が通って青い結晶が灯ります。下に本物の偏光とゲームのルールの説明が書かれています。',
          w: 680,
          h: 1152,
        }],
        ['p', '第7章の盤面では、偏光板といっしょに<a href="/ja/learn/reflection/">鏡</a>と<a href="/ja/learn/beam-splitter/">ハーフミラー</a>を使います。第7章のすべての盤面にしま模様のある光源があり、多くの盤面では光を分けたあと、分かれた光それぞれにしまの合う偏光板を通らせないと結晶が灯りません。授業では、タップする前に「この光は今、どの偏光板でさえぎられる？」と言わせてみてください。第7章の盤面は<a href="/ja/daily/">今日のパズル</a>の「むずかしい」にも出てきます。'],
        ['note', 'ゲームは偏光を完全に再現しているわけではありません。実際の偏光板はななめに回しても使えますが、ゲームの偏光板は2つの向きだけです。また、ゲームでは光が通っても明るさは変わりません。'],
      ],
      check: [
        {
          q: '偏光レンズ2枚を重ねて1枚を回すと、なぜ暗くなる位置があるのでしょう？',
          a: '2枚の向きが同じなら光は通りますが、90度ずれると、1枚目を通った光はひとつの向きにだけふるえていて、2枚目はそれと垂直な向きの光しか通さないからです。',
        },
        {
          q: '偏光サングラスが水面に反射したギラつきをへらすのは、なぜでしょう？',
          a: 'なめらかな面で反射した光には、その面と平行な向きにふるえる光が多く、サングラスがその向きの光をさえぎるからです。',
        },
        {
          q: 'PRISM第7章で、よこじまの偏光板にさえぎられていた光を通すにはどうすればよいでしょう？',
          a: '光源のしまと偏光板のしまが同じ向きになるように、偏光板をタップして回します。しまが同じなら光は通ります。',
        },
      ],
      differs: [
        '実際の偏光板はななめに回して光を一部だけ通すことができますが、ゲームの偏光板はたてとよこの2つの向きだけです。',
        '実際には、偏光していない光が偏光板を通るとおよそ半分の明るさになります。ゲームでは光が通っても明るさは変わりません。',
        'ゲームでは、しまが同じならすべて通り、交差していればすべてさえぎられます。実際には直交した2枚のあいだにななめの1枚をはさむと光がまた通りますが、ゲームにはこのような場合はありません。',
      ],
    },

    'zh-Hans': {
      title: '偏振',
      seoTitle: '偏振光是什么？两片偏振片挡光的原理图解 | PRISM',
      subtitle: 'PRISM 第 7 章“偏振”',
      desc: '偏光太阳镜是怎样减少水面反光的？用两副太阳镜叠起来转动的实验、手机屏幕和光线解谜游戏 PRISM 第 7 章，讲清让光只朝一个方向振动的偏振。',
      definition: '偏振是光只朝一个方向振动的状态。阳光朝各个方向振动，而偏振片只放行朝一个方向振动的光，使光变成偏振光。',
      level: '小学高年级 · 初中',
      minutes: '15 分钟',
      materials: '偏光太阳镜（两片镜片，或两副太阳镜），手机或电脑屏幕，一杯水或一个托盘，一盏明亮的灯。',
      curriculum: '我们没有在义务教育课程标准里找到直接讲偏振的内容，可作为拓展活动来读。初中物理八年级“光现象”中的光的反射是它的基础，先看光的反射一页会更容易理解。',
      body: [
        ['h2', '一个小实验'],
        ['p', '有了偏光太阳镜，就能亲眼看出光朝哪个方向振动。只需要两片偏振镜片（两副太阳镜，或一副太阳镜加一小块偏振膜）和一块手机屏幕。普通的有色太阳镜做不了这个实验。'],
        ['ol', [
          '把一片镜片放在明亮的灯前往里看，灯看起来稍微暗了一些。',
          '把两片镜片叠在一起看同一盏灯，慢慢转动其中一片。转着转着会忽亮忽暗，从最亮的位置转过 90 度时最暗。转一整圈，这样的位置会出现两次。',
          '这次用一片镜片看手机或电脑屏幕。慢慢转动镜片，可能会有屏幕变暗或消失的位置。屏幕和镜片的种类不同，可能看不到；看不到时，把手机横过来、竖过来试试。',
          '从低处斜着看盛水托盘或光滑地面上反射的灯光，同时转动镜片。从正上方往下看效果不好。看看有没有灯光变得最淡的位置。',
        ]],
        ['note', '<strong>安全</strong>：不要用镜片看太阳。偏振镜片也不能让人直视太阳变得安全。明亮的灯也不要长时间盯着看，只看一下就好。小心别把玻璃杯打碎。'],

        ['h2', '发生了什么'],
        ['p', '光在前进时，沿着与前进方向垂直的方向振动。阳光和灯泡的光里，混有朝各个方向振动的光。<strong>偏振片</strong>有一个固定的放行方向，只让沿这个方向振动的光通过。这样被筛选成只朝一个方向振动的光，叫作<strong>偏振光</strong>。没有偏振的光穿过偏振片后，亮度大约变成一半。'],
        ['p', '转动第二片镜片时，两片方向相同，光就直接通过；方向相差 90 度，穿过第一片的光几乎全被第二片挡住。方向交叉的两片偏振片会挡光，这是偏振最基本的样子。有趣的是，在交叉的两片之间再夹一片倾斜约 45 度的，被挡住的光又会透过一些（有三片镜片就可以试试）。'],
        ['img', {
          src: '/img/learn/polarization-zh-Hans.svg',
          alt: '图：左边的光向各个方向振动。穿过竖直的偏振片后，只剩下上下振动的光。这种光几乎透不过水平的偏振片，所以两片偏振片正交叠放时看起来是暗的。',
          w: 640,
          h: 310,
        }],
        ['h3', '偏光太阳镜怎样减少刺眼的反光'],
        ['p', '从水面、湿路面这类光滑表面反射的光里，有很多是沿着与表面平行的方向振动的。偏光太阳镜正是为挡住这个方向的光而做的，所以能减少刺眼的反光，同时留下大部分其他的光。因此钓鱼、开车、滑雪时常用它。这也和镜子上发生的一样，是<a href="/zh-Hans/learn/reflection/">光的反射</a>现象。'],

        ['h2', '偏振用在哪里'],
        ['ul', [
          '<strong>液晶屏（LCD）</strong>：许多手机和电脑屏幕的液晶，在偏振片之间改变光的振动方向来调节亮度。',
          '<strong>3D 电影眼镜</strong>：给左右眼各配不同的偏振片，让两只眼睛看到不同的画面。',
          '<strong>相机偏振镜</strong>：装在镜头前，减少水面和玻璃的反光，把天空拍得更蓝更深。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 第 7 章“偏振”里出现了<strong>偏振片</strong>。偏振片有竖条纹和横条纹两种方向，点击就会切换。机身上带条纹的光源，发出的光一开始就只朝一个方向振动。偏振片只放行和自己条纹方向相同的光，照到交叉条纹的光就在那里消失。镜子和半透镜不会改变光的振动方向。原理卡片上的场景是：带条纹的光源发出的蓝光被横条纹偏振片挡住，结晶不亮；把偏振片转成竖条纹后，光通过了，结晶点亮。'],
        ['img', {
          src: '/img/optics/zh-Hans-ch7.webp',
          alt: 'PRISM 第 7 章“偏振”原理卡片。点击前的盘面里，带竖条纹的光源发出蓝光，却被横条纹偏振片挡住，蓝色结晶不亮；点击后偏振片转成竖条纹，蓝光通过，蓝色结晶点亮。下方是真实偏振的说明和游戏规则。',
          w: 680,
          h: 1008,
        }],
        ['p', '第 7 章的关卡除了偏振片，还会用到<a href="/zh-Hans/learn/reflection/">镜子</a>和<a href="/zh-Hans/learn/beam-splitter/">半透镜</a>。第 7 章的每一关都有带条纹的光源，很多关要先把光分成几束，再让每一束都经过条纹方向相符的偏振片，结晶才会点亮。上课时，可以让学生在点击之前先说“这束光现在会被哪片偏振片挡住？”第 7 章的关卡也会出现在<a href="/zh-Hans/daily/">每日谜题</a>的“困难”题里。'],
        ['note', '游戏并没有完全再现偏振。真实的偏振片斜着转也能用，而游戏里的偏振片只有两种方向。另外，游戏里光通过偏振片后亮度不变。'],
      ],
      check: [
        {
          q: '把两片偏振镜片叠起来转动其中一片，为什么会出现变暗的位置？',
          a: '两片方向相同时光能通过；相差 90 度时，穿过第一片的光只朝一个方向振动，而第二片只放行与它垂直方向的光。',
        },
        {
          q: '偏光太阳镜为什么能减少水面反射的刺眼光？',
          a: '光滑表面反射的光里，有很多是沿与表面平行的方向振动的，而太阳镜会挡住这个方向的光。',
        },
        {
          q: '在 PRISM 第 7 章里，被横条纹偏振片挡住的光，怎样才能让它通过？',
          a: '点击偏振片把它转过来，让它的条纹和光源上的条纹方向相同。条纹相同，光就能通过。',
        },
      ],
      differs: [
        '真实的偏振片可以斜着转，只放行一部分光；游戏里的偏振片只有竖、横两种方向。',
        '真实情况下，没有偏振的光穿过偏振片后大约暗一半。游戏里光通过后亮度不变。',
        '游戏里条纹相同就全部通过，条纹交叉就全部挡住。真实情况下，在交叉的两片之间斜着夹一片，光又能透过，游戏里没有这种情况。',
      ],
    },
    es: {
      title: 'Polarización',
      seoTitle: 'Polarización de la luz: cómo funcionan las gafas de sol polarizadas | PRISM',
      subtitle: 'PRISM, capítulo 7: «Polarize»',
      desc: '¿Cómo reducen las gafas de sol polarizadas los reflejos del agua? Descubre la polarización, que deja pasar solo la luz que vibra en una dirección, con un experimento de girar dos gafas superpuestas, la pantalla del móvil y el capítulo 7 del puzle de luz PRISM.',
      definition: 'La polarización es el estado de la luz que vibra en una sola dirección. La luz del sol vibra en todas direcciones, pero un polarizador solo deja pasar la luz que vibra en una dirección y así la polariza.',
      level: 'De 5.º y 6.º de primaria a ESO',
      minutes: '15 minutos',
      materials: 'Gafas de sol polarizadas (dos lentes, o dos gafas), la pantalla de un móvil o de un ordenador, un vaso con agua o una bandeja, y una lámpara potente.',
      curriculum: 'No hemos encontrado en el currículo español (LOMLOE), ni en Conocimiento del Medio Natural, Social y Cultural de primaria ni en Física y Química de la ESO, un contenido que trate la polarización directamente. Por eso puedes usar esta página como actividad de ampliación. Antes ayuda leer la página sobre la reflexión de la luz, que es la base.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Con unas gafas de sol polarizadas puedes ver con tus propios ojos en qué dirección vibra la luz. Solo necesitas dos lentes polarizadas (dos gafas de sol, o unas gafas y un trozo de lámina polarizadora) y la pantalla de un móvil. Con unas gafas de sol normales, que no sean polarizadas, el experimento no funciona.'],
        ['ol', [
          'Pon una lente delante de una lámpara potente y mira a través de ella. La lámpara se ve un poco más oscura.',
          'Superpón las dos lentes, mira la misma lámpara y gira una de ellas despacio. Al girarla, la luz se hace más brillante y luego más oscura, y el punto más oscuro está a 90° del más brillante. En una vuelta completa esto ocurre dos veces.',
          'Ahora mira la pantalla de un móvil o de un ordenador a través de una sola lente. Si giras la lente despacio, puede haber una posición en la que la pantalla se oscurece o desaparece. Depende de la pantalla y de la lente, así que si no lo ves, gira el móvil entre horizontal y vertical.',
          'Mira el reflejo de la lámpara en una bandeja con agua o en un suelo liso desde un ángulo bajo, de lado, y gira la lente. Si miras justo desde arriba no funciona bien. Busca si hay una posición en la que el reflejo se vuelve más débil.',
        ]],
        ['note', '<strong>Seguridad</strong>: no mires el Sol a través de las lentes. Las lentes polarizadas tampoco te protegen si miras el Sol directamente. No mires una lámpara potente durante mucho rato, solo un momento cada vez. Ten cuidado de que el vaso no se rompa.'],

        ['h2', '¿Qué ha pasado?'],
        ['p', 'La luz avanza vibrando en dirección perpendicular a la dirección en que viaja. La luz del sol o de una bombilla es una mezcla de luz que vibra en todas direcciones. Un <strong>polarizador</strong> tiene una dirección fija de paso y solo deja pasar la luz que vibra en esa dirección. La luz filtrada para que vibre en una sola dirección se llama <strong>luz polarizada</strong>. Cuando la luz no polarizada atraviesa un polarizador, su brillo se reduce más o menos a la mitad.'],
        ['p', 'Al girar la segunda lente, si las dos lentes tienen la misma dirección la luz pasa tal cual, y si están a 90° la luz que ha salido de la primera lente queda casi toda bloqueada en la segunda. Que dos polarizadores cruzados bloqueen la luz es la imagen más básica de la polarización. Curiosamente, si entre los dos polarizadores cruzados pones un tercero inclinado unos 45°, parte de la luz bloqueada vuelve a pasar (puedes probarlo si tienes tres lentes).'],
        ['img', {
          src: '/img/learn/polarization-es.svg',
          alt: 'Figura: A la izquierda, la luz vibra en todas las direcciones. Después de un polarizador vertical solo queda la luz que vibra de arriba abajo. Esa luz casi no puede atravesar un polarizador horizontal, así que dos polarizadores cruzados se ven oscuros.',
          w: 640,
          h: 310,
        }],
        ['h3', '¿Cómo reducen los reflejos las gafas de sol polarizadas?'],
        ['p', 'La luz reflejada en una superficie lisa, como el agua o una carretera mojada, tiene mucha luz que vibra en dirección paralela a esa superficie. Las gafas de sol polarizadas están hechas para bloquear esa dirección, así que reducen los reflejos molestos y dejan pasar buena parte del resto de la luz. Por eso se usan mucho para pescar, conducir y esquiar. Este también es un caso de <a href="/es/learn/reflection/">reflexión</a>, lo mismo que ocurre en un espejo.'],

        ['h2', '¿Dónde se usa la polarización?'],
        ['ul', [
          '<strong>Pantallas de cristal líquido (LCD)</strong>: en muchas pantallas de móviles y ordenadores, el cristal líquido cambia la dirección de vibración de la luz entre dos polarizadores para regular el brillo.',
          '<strong>Gafas de cine 3D</strong>: cada ojo lleva un polarizador distinto, así que a cada ojo le llega una imagen diferente.',
          '<strong>Filtros polarizadores de cámara</strong>: se colocan delante del objetivo para reducir los reflejos del agua y del cristal y sacar el cielo más intenso.',
        ]],

        ['h2', 'Una escena del juego'],
        ['p', 'En el capítulo 7 del puzle de luz PRISM, de A Driven, aparece el <strong>polarizador</strong>. En el juego, que está en inglés, el capítulo se llama «Polarize» (polarizar). El polarizador tiene dos posiciones, rayas verticales y rayas horizontales, y al tocarlo cambia de una a otra. Una fuente de luz con rayas dibujadas en el cuerpo emite desde el principio luz que vibra en una sola dirección. El polarizador solo deja pasar la luz que vibra en la misma dirección que sus rayas, y la luz que llega a unas rayas cruzadas desaparece allí. Los espejos y los espejos semitransparentes no cambian la dirección de vibración de la luz. En la escena de la tarjeta del principio, la luz azul de una fuente con rayas queda bloqueada por un polarizador de rayas horizontales y el cristal está apagado; al girar el polarizador a rayas verticales, la luz pasa y el cristal se enciende.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Tarjeta del principio del capítulo 7 de PRISM, «Polarize» (en inglés, como aparece en el juego). En el tablero de la izquierda, antes de tocar, una fuente de luz con rayas verticales emite luz azul, pero un polarizador de rayas horizontales la bloquea y el cristal azul sigue apagado. En el tablero de la derecha, después de tocar, el polarizador ha girado a rayas verticales, la luz azul pasa y el cristal azul se enciende. Debajo hay una explicación de la polarización real y de la regla del juego.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Los tableros del capítulo 7 usan los polarizadores junto con <a href="/es/learn/reflection/">espejos</a> y <a href="/es/learn/beam-splitter/">espejos semitransparentes</a>. Todos los tableros del capítulo 7 tienen una fuente de luz con rayas, y en muchos hay que dividir el haz y hacer pasar cada rama por un polarizador con las rayas adecuadas para que se encienda el cristal. En clase, antes de tocar nada, pide que digan primero: «¿En qué polarizador se va a bloquear ahora esta luz?». Los tableros del capítulo 7 también salen como puzle «difícil» en los <a href="/es/daily/">puzles de luz del día</a>.'],
        ['note', 'El juego no reproduce la polarización por completo. Un polarizador real también funciona girado en ángulo, pero los polarizadores del juego solo tienen dos posiciones. Además, en el juego la luz mantiene su brillo al pasar.'],
      ],
      check: [
        {
          q: 'Si superpones dos lentes polarizadas y giras una, ¿por qué hay posiciones en las que se oscurece?',
          a: 'Si las dos lentes tienen la misma dirección, la luz pasa. Pero si están a 90°, la luz que sale de la primera lente vibra en una sola dirección, y la segunda lente solo deja pasar la luz que vibra en la dirección perpendicular a esa.',
        },
        {
          q: '¿Por qué las gafas de sol polarizadas reducen los reflejos del agua?',
          a: 'Porque la luz reflejada en una superficie lisa tiene mucha luz que vibra en dirección paralela a esa superficie, y las gafas bloquean la luz que vibra en esa dirección.',
        },
        {
          q: 'En el capítulo 7 de PRISM, ¿qué hay que hacer para que pase la luz que bloquea un polarizador de rayas horizontales?',
          a: 'Tocar el polarizador para girarlo hasta que sus rayas coincidan con las rayas de la fuente de luz. Si las rayas coinciden, la luz pasa.',
        },
      ],
      differs: [
        'Un polarizador real se puede girar en ángulo y dejar pasar solo parte de la luz, pero los polarizadores del juego solo tienen dos posiciones, vertical y horizontal.',
        'En la realidad, la luz no polarizada sale más o menos con la mitad de brillo después de un polarizador. En el juego, la luz mantiene su brillo al pasar.',
        'En el juego, las rayas iguales lo dejan pasar todo y las rayas cruzadas lo bloquean todo. En la realidad, si pones un polarizador inclinado entre dos cruzados, la luz vuelve a pasar, pero en el juego no existe ese caso.',
      ],
    },

    fr: {
      title: 'Polarisation',
      seoTitle: 'Polarisation de la lumière : comment fonctionnent les lunettes polarisantes | PRISM',
      subtitle: 'PRISM, chapitre 7 : « Polarize »',
      desc: 'Comment les lunettes de soleil polarisantes réduisent-elles les reflets éblouissants sur l’eau ? Découvrez la polarisation, qui ne laisse passer que la lumière vibrant dans une seule direction, avec une expérience de lunettes superposées que l’on fait tourner, un écran de téléphone et le chapitre 7 du puzzle de lumière PRISM.',
      definition: 'La polarisation est l’état d’une lumière qui vibre dans une seule direction. La lumière du soleil vibre dans toutes les directions, mais un polariseur ne laisse passer que la lumière qui vibre dans une direction et polarise ainsi la lumière.',
      level: 'Du CM2 et de la 6e au collège',
      minutes: '15 minutes',
      materials: 'Des lunettes de soleil polarisantes (deux verres, ou deux paires), un écran de téléphone ou d’ordinateur, un verre d’eau ou un plateau, et une lampe lumineuse.',
      curriculum: 'Nous n’avons pas trouvé, dans les programmes français du cycle 3 (Sciences et technologie), du cycle 4 (Physique-chimie) ni de seconde (Ondes et signaux), de notion qui traite directement de la polarisation. Vous pouvez donc utiliser cette page comme activité d’approfondissement. Il est utile de lire d’abord la page sur la réflexion de la lumière, qui en est la base.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Avec des lunettes de soleil polarisantes, vous pouvez voir de vos propres yeux dans quelle direction vibre la lumière. Il suffit de deux verres polarisants (deux paires de lunettes, ou une paire et un morceau de film polarisant) et d’un écran de téléphone. Avec des lunettes de soleil ordinaires, non polarisantes, l’expérience ne marche pas.'],
        ['ol', [
          'Placez un verre devant une lampe lumineuse et regardez à travers. La lampe paraît un peu plus sombre.',
          'Superposez les deux verres, regardez la même lampe et faites tourner lentement l’un des deux. En tournant, la lumière devient plus vive puis plus sombre, et la position la plus sombre se trouve à 90° de la plus lumineuse. En un tour complet, cela se produit deux fois.',
          'Regardez maintenant un écran de téléphone ou d’ordinateur à travers un seul verre. En tournant lentement le verre, il peut y avoir une position où l’écran s’assombrit ou disparaît. Cela dépend de l’écran et du verre : si vous ne voyez rien, tournez le téléphone entre la position horizontale et la position verticale.',
          'Regardez le reflet de la lampe sur un plateau d’eau ou sur un sol lisse, de biais et sous un angle rasant, en faisant tourner le verre. En regardant juste d’au-dessus, cela marche mal. Cherchez s’il existe une position où le reflet devient le plus faible.',
        ]],
        ['note', '<strong>Sécurité</strong> : ne regardez jamais le Soleil à travers les verres. Les verres polarisants ne protègent pas non plus quand on regarde le Soleil en face. Ne fixez pas longtemps une lampe lumineuse, seulement quelques instants à la fois. Faites attention à ne pas casser le verre d’eau.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'La lumière avance en vibrant perpendiculairement à sa direction de propagation. La lumière du soleil ou d’une ampoule est un mélange de lumière qui vibre dans toutes les directions. Un <strong>polariseur</strong> a une direction de passage fixe et ne laisse passer que la lumière qui vibre dans cette direction. Une lumière filtrée pour ne vibrer que dans une seule direction s’appelle une <strong>lumière polarisée</strong>. Quand une lumière non polarisée traverse un polariseur, sa luminosité est réduite à peu près de moitié.'],
        ['p', 'Quand vous faites tourner le second verre, la lumière passe telle quelle si les deux verres ont la même direction ; s’ils sont décalés de 90°, la lumière sortie du premier verre est presque entièrement arrêtée par le second. Deux polariseurs croisés qui bloquent la lumière : c’est l’image la plus simple de la polarisation. Curieusement, si l’on glisse un troisième polariseur incliné d’environ 45° entre les deux polariseurs croisés, une partie de la lumière bloquée passe de nouveau (vous pouvez l’essayer si vous avez trois verres).'],
        ['img', {
          src: '/img/learn/polarization-fr.svg',
          alt: 'Figure : À gauche, la lumière vibre dans toutes les directions. Après un polariseur vertical, il ne reste que la lumière qui vibre de haut en bas. Cette lumière ne peut presque pas traverser un polariseur horizontal : deux polariseurs croisés paraissent donc sombres.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Comment les lunettes polarisantes réduisent-elles l’éblouissement ?'],
        ['p', 'La lumière réfléchie par une surface lisse, comme l’eau ou une route mouillée, contient beaucoup de lumière qui vibre parallèlement à cette surface. Les lunettes de soleil polarisantes sont conçues pour bloquer cette direction : elles réduisent les reflets éblouissants et laissent passer une bonne partie du reste de la lumière. C’est pourquoi on les utilise beaucoup pour la pêche, la conduite et le ski. C’est aussi un phénomène de <a href="/fr/learn/reflection/">réflexion</a>, le même que sur un miroir.'],

        ['h2', 'À quoi sert la polarisation ?'],
        ['ul', [
          '<strong>Écrans à cristaux liquides (LCD)</strong> : dans beaucoup d’écrans de téléphones et d’ordinateurs, les cristaux liquides changent la direction de vibration de la lumière entre deux polariseurs pour régler la luminosité.',
          '<strong>Lunettes de cinéma 3D</strong> : chaque œil a un polariseur différent, si bien que chaque œil reçoit une image différente.',
          '<strong>Filtres polarisants d’appareil photo</strong> : placés devant l’objectif, ils réduisent les reflets sur l’eau et le verre et rendent le ciel plus profond sur la photo.',
        ]],

        ['h2', 'Une scène du jeu'],
        ['p', 'Le chapitre 7 du puzzle de lumière PRISM, d’A Driven, introduit le <strong>polariseur</strong>. Dans le jeu, qui est en anglais, ce chapitre s’appelle « Polarize » (polariser). Le polariseur a deux positions, rayures verticales et rayures horizontales, et un toucher fait passer de l’une à l’autre. Une source de lumière dont le corps porte des rayures émet dès le départ une lumière qui vibre dans une seule direction. Le polariseur ne laisse passer que la lumière qui vibre dans la même direction que ses rayures ; la lumière qui rencontre des rayures croisées disparaît à cet endroit. Les miroirs et les miroirs semi-réfléchissants ne changent pas la direction de vibration de la lumière. Dans la scène de la carte du principe, la lumière bleue d’une source à rayures est arrêtée par un polariseur à rayures horizontales et le cristal reste éteint ; quand on tourne le polariseur sur les rayures verticales, la lumière passe et le cristal s’allume.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Carte du principe du chapitre 7 de PRISM, « Polarize » (en anglais, comme dans le jeu). Sur le plateau de gauche, avant le toucher, une source de lumière à rayures verticales émet une lumière bleue, mais un polariseur à rayures horizontales la bloque et le cristal bleu reste éteint. Sur le plateau de droite, après le toucher, le polariseur est passé aux rayures verticales, la lumière bleue passe et le cristal bleu s’allume. En dessous, une explication de la vraie polarisation et de la règle du jeu.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Les plateaux du chapitre 7 utilisent les polariseurs avec des <a href="/fr/learn/reflection/">miroirs</a> et des <a href="/fr/learn/beam-splitter/">miroirs semi-réfléchissants</a>. Tous les plateaux du chapitre 7 ont une source de lumière à rayures, et dans beaucoup d’entre eux il faut diviser le faisceau puis faire passer chaque branche par un polariseur aux rayures adaptées pour allumer le cristal. En classe, avant de toucher quoi que ce soit, demandez d’abord aux élèves : « Sur quel polariseur cette lumière va-t-elle être arrêtée ? ». Les plateaux du chapitre 7 apparaissent aussi comme puzzle « difficile » dans les <a href="/fr/daily/">puzzles de lumière du jour</a>.'],
        ['note', 'Le jeu ne reproduit pas complètement la polarisation. Un vrai polariseur fonctionne aussi quand on le tourne en biais, mais les polariseurs du jeu n’ont que deux positions. De plus, dans le jeu, la lumière garde sa luminosité en passant.'],
      ],
      check: [
        {
          q: 'Quand on superpose deux verres polarisants et qu’on en fait tourner un, pourquoi y a-t-il des positions où tout s’assombrit ?',
          a: 'Si les deux verres ont la même direction, la lumière passe. Mais s’ils sont décalés de 90°, la lumière sortie du premier verre ne vibre que dans une direction, et le second verre ne laisse passer que la lumière qui vibre perpendiculairement à celle-ci.',
        },
        {
          q: 'Pourquoi les lunettes de soleil polarisantes réduisent-elles les reflets éblouissants sur l’eau ?',
          a: 'Parce que la lumière réfléchie par une surface lisse contient beaucoup de lumière qui vibre parallèlement à cette surface, et que les lunettes bloquent la lumière qui vibre dans cette direction.',
        },
        {
          q: 'Dans le chapitre 7 de PRISM, que faut-il faire pour laisser passer la lumière arrêtée par un polariseur à rayures horizontales ?',
          a: 'Toucher le polariseur pour le tourner jusqu’à ce que ses rayures soient les mêmes que celles de la source de lumière. Quand les rayures sont les mêmes, la lumière passe.',
        },
      ],
      differs: [
        'Un vrai polariseur peut être tourné en biais et ne laisser passer qu’une partie de la lumière, mais les polariseurs du jeu n’ont que deux positions, verticale et horizontale.',
        'En réalité, une lumière non polarisée ressort à peu près deux fois moins lumineuse après un polariseur. Dans le jeu, la lumière garde sa luminosité en passant.',
        'Dans le jeu, des rayures identiques laissent tout passer et des rayures croisées bloquent tout. En réalité, si l’on glisse un polariseur incliné entre deux polariseurs croisés, la lumière passe de nouveau, mais ce cas n’existe pas dans le jeu.',
      ],
    },

    id: {
      title: 'Polarisasi',
      seoTitle: 'Polarisasi cahaya: cara kerja kacamata hitam polarisasi | PRISM',
      subtitle: 'PRISM, bab 7: “Polarize”',
      desc: 'Bagaimana kacamata hitam polarisasi mengurangi silau pantulan dari air? Kenali polarisasi, yang hanya meloloskan cahaya yang bergetar ke satu arah, lewat percobaan memutar dua kacamata yang ditumpuk, layar ponsel, dan bab 7 puzzle cahaya PRISM.',
      definition: 'Polarisasi adalah keadaan cahaya yang bergetar hanya ke satu arah. Cahaya matahari bergetar ke segala arah, tetapi polarisator hanya meloloskan cahaya yang bergetar ke satu arah sehingga cahaya itu terpolarisasi.',
      level: 'Kelas 5–6 SD sampai SMP',
      minutes: '15 menit',
      materials: 'Kacamata hitam polarisasi (dua lensa, atau dua kacamata), layar ponsel atau komputer, gelas berisi air atau nampan, dan lampu yang terang.',
      curriculum: 'Kami belum menemukan capaian pembelajaran yang membahas polarisasi secara langsung dalam Kurikulum Merdeka, baik di IPAS SD fase C maupun di IPA SMP fase D (cahaya). Jadi, kamu bisa memakai halaman ini sebagai kegiatan pengayaan. Sebaiknya baca dulu halaman tentang pemantulan cahaya yang menjadi dasarnya.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Dengan kacamata hitam polarisasi, kamu bisa melihat sendiri ke arah mana cahaya bergetar. Kamu cukup butuh dua lensa polarisasi (dua kacamata hitam, atau satu kacamata dan sepotong lembar polarisasi) dan layar ponsel. Dengan kacamata hitam biasa yang bukan polarisasi, percobaan ini tidak berhasil.'],
        ['ol', [
          'Letakkan satu lensa di depan lampu yang terang lalu lihat lampu melaluinya. Lampu tampak sedikit lebih redup.',
          'Tumpuk kedua lensa, lihat lampu yang sama, dan putar salah satunya pelan-pelan. Saat diputar, cahaya menjadi lebih terang lalu lebih redup, dan posisi paling gelap berada 90° dari posisi paling terang. Dalam satu putaran penuh, hal ini terjadi dua kali.',
          'Sekarang lihat layar ponsel atau komputer melalui satu lensa saja. Jika lensa diputar pelan-pelan, mungkin ada posisi saat layar menjadi gelap atau menghilang. Ini bergantung pada jenis layar dan lensa, jadi kalau tidak terlihat, putar ponsel antara posisi mendatar dan tegak.',
          'Lihat pantulan lampu di nampan berisi air atau di lantai yang licin dari sudut yang rendah dan miring, lalu putar lensanya. Kalau dilihat tepat dari atas, hasilnya kurang terlihat. Perhatikan apakah ada posisi saat pantulan itu menjadi paling redup.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan melihat Matahari melalui lensa. Lensa polarisasi juga tidak melindungi matamu jika melihat Matahari secara langsung. Jangan menatap lampu terang terlalu lama, cukup sebentar-sebentar saja. Hati-hati agar gelas tidak pecah.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Cahaya merambat sambil bergetar tegak lurus terhadap arah rambatnya. Cahaya matahari atau cahaya bola lampu adalah campuran cahaya yang bergetar ke segala arah. <strong>Polarisator</strong> punya arah lolos yang tetap dan hanya meloloskan cahaya yang bergetar ke arah itu. Cahaya yang sudah disaring sehingga hanya bergetar ke satu arah disebut <strong>cahaya terpolarisasi</strong>. Saat cahaya yang tidak terpolarisasi melewati polarisator, kecerahannya berkurang kira-kira menjadi setengahnya.'],
        ['p', 'Saat lensa kedua diputar, jika arah kedua lensa sama, cahaya lewat begitu saja; jika arahnya berbeda 90°, cahaya yang keluar dari lensa pertama hampir seluruhnya terhalang di lensa kedua. Dua polarisator bersilangan yang menghalangi cahaya adalah gambaran paling dasar dari polarisasi. Menariknya, jika di antara dua polarisator yang bersilangan itu kamu selipkan satu lagi yang dimiringkan sekitar 45°, sebagian cahaya yang tadi terhalang bisa lewat lagi (kamu bisa mencobanya kalau punya tiga lensa).'],
        ['img', {
          src: '/img/learn/polarization-id.svg',
          alt: 'Gambar: Di kiri, cahaya bergetar ke segala arah. Setelah melewati polarisator tegak, yang tersisa hanya cahaya yang bergetar naik-turun. Cahaya itu hampir tidak bisa menembus polarisator mendatar, jadi dua polarisator yang bersilangan tampak gelap.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Bagaimana kacamata hitam polarisasi mengurangi silau?'],
        ['p', 'Cahaya yang dipantulkan permukaan licin, seperti air atau jalan yang basah, banyak mengandung cahaya yang bergetar sejajar dengan permukaan itu. Kacamata hitam polarisasi dibuat untuk menghalangi arah tersebut, sehingga silau dari pantulan berkurang dan sebagian besar cahaya lainnya tetap lewat. Karena itu kacamata ini banyak dipakai untuk memancing, mengemudi, dan bermain ski. Ini juga peristiwa <a href="/id/learn/reflection/">pemantulan</a>, sama seperti yang terjadi pada cermin.'],

        ['h2', 'Di mana polarisasi dipakai?'],
        ['ul', [
          '<strong>Layar kristal cair (LCD)</strong>: pada banyak layar ponsel dan komputer, kristal cair mengubah arah getar cahaya di antara dua polarisator untuk mengatur kecerahan.',
          '<strong>Kacamata bioskop 3D</strong>: setiap mata memakai polarisator yang berbeda, sehingga gambar yang masuk ke tiap mata juga berbeda.',
          '<strong>Filter polarisasi kamera</strong>: dipasang di depan lensa untuk mengurangi pantulan dari air dan kaca serta membuat langit tampak lebih pekat di foto.',
        ]],

        ['h2', 'Satu adegan dalam game'],
        ['p', 'Di bab 7 puzzle cahaya PRISM buatan A Driven, muncul <strong>polarisator</strong>. Di dalam game, yang tampil dalam bahasa Inggris, bab ini bernama “Polarize” (memolarisasi). Polarisator punya dua posisi, bergaris tegak dan bergaris mendatar, dan berganti posisi saat diketuk. Sumber cahaya yang badannya bergaris memancarkan cahaya yang sejak awal bergetar ke satu arah saja. Polarisator hanya meloloskan cahaya yang bergetar searah dengan garis-garisnya, dan cahaya yang bertemu garis yang bersilangan lenyap di situ. Cermin dan cermin setengah tembus tidak mengubah arah getar cahaya. Dalam adegan di kartu prinsip, cahaya biru dari sumber cahaya bergaris terhalang oleh polarisator bergaris mendatar sehingga kristal padam; ketika polarisator diputar menjadi bergaris tegak, cahaya lewat dan kristal menyala.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Kartu prinsip bab 7 PRISM, “Polarize” (dalam bahasa Inggris, seperti di dalam game). Di papan kiri, sebelum diketuk, sumber cahaya bergaris tegak memancarkan cahaya biru, tetapi polarisator bergaris mendatar menghalanginya sehingga kristal biru tetap padam. Di papan kanan, setelah diketuk, polarisator sudah berputar menjadi bergaris tegak, cahaya biru lewat, dan kristal biru menyala. Di bawahnya ada penjelasan tentang polarisasi yang sebenarnya dan aturan game.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Papan-papan bab 7 memakai polarisator bersama <a href="/id/learn/reflection/">cermin</a> dan <a href="/id/learn/beam-splitter/">cermin setengah tembus</a>. Semua papan bab 7 punya sumber cahaya bergaris, dan di banyak papan kamu harus membagi berkas cahaya lalu melewatkan tiap cabangnya melalui polarisator dengan garis yang cocok agar kristal menyala. Di kelas, sebelum mengetuk apa pun, minta siswa mengatakan dulu: “Di polarisator mana cahaya ini akan terhalang sekarang?” Papan bab 7 juga muncul sebagai puzzle “sulit” di <a href="/id/daily/">puzzle cahaya hari ini</a>.'],
        ['note', 'Game ini tidak meniru polarisasi sepenuhnya. Polarisator sungguhan juga bisa dipakai saat diputar miring, tetapi polarisator di dalam game hanya punya dua posisi. Selain itu, di dalam game kecerahan cahaya tetap sama saat lewat.'],
      ],
      check: [
        {
          q: 'Jika dua lensa polarisasi ditumpuk lalu salah satunya diputar, mengapa ada posisi saat semuanya menjadi gelap?',
          a: 'Jika arah kedua lensa sama, cahaya lewat. Tetapi jika berbeda 90°, cahaya yang keluar dari lensa pertama hanya bergetar ke satu arah, sedangkan lensa kedua hanya meloloskan cahaya yang bergetar tegak lurus terhadap arah itu.',
        },
        {
          q: 'Mengapa kacamata hitam polarisasi mengurangi silau pantulan dari air?',
          a: 'Karena cahaya yang dipantulkan permukaan licin banyak mengandung cahaya yang bergetar sejajar dengan permukaan itu, dan kacamata menghalangi cahaya yang bergetar ke arah tersebut.',
        },
        {
          q: 'Di bab 7 PRISM, apa yang harus dilakukan agar cahaya yang terhalang polarisator bergaris mendatar bisa lewat?',
          a: 'Ketuk polarisator untuk memutarnya sampai garis-garisnya sama dengan garis pada sumber cahaya. Jika garisnya sama, cahaya lewat.',
        },
      ],
      differs: [
        'Polarisator sungguhan bisa diputar miring dan hanya meloloskan sebagian cahaya, tetapi polarisator di dalam game hanya punya dua posisi, tegak dan mendatar.',
        'Dalam kenyataan, cahaya yang tidak terpolarisasi keluar dengan kecerahan kira-kira setengahnya setelah melewati polarisator. Di dalam game, kecerahan cahaya tetap sama saat lewat.',
        'Di dalam game, garis yang sama meloloskan semuanya dan garis yang bersilangan menghalangi semuanya. Dalam kenyataan, jika satu polarisator diselipkan miring di antara dua polarisator yang bersilangan, cahaya bisa lewat lagi, tetapi kasus seperti ini tidak ada di dalam game.',
      ],
    },

    de: {
      title: 'Polarisation',
      seoTitle: 'Polarisation des Lichts: So funktionieren polarisierende Sonnenbrillen | PRISM',
      subtitle: 'PRISM, Kapitel 7: „Polarize“',
      desc: 'Wie dämpfen polarisierende Sonnenbrillen die Spiegelungen auf dem Wasser? Lerne die Polarisation kennen, die nur Licht durchlässt, das in eine Richtung schwingt – mit einem Experiment mit zwei übereinandergelegten, gedrehten Brillen, einem Handybildschirm und Kapitel 7 des Lichtpuzzles PRISM.',
      definition: 'Polarisation ist der Zustand von Licht, das nur in einer Richtung schwingt. Sonnenlicht schwingt in alle Richtungen, aber ein Polarisator lässt nur Licht durch, das in einer Richtung schwingt, und polarisiert es so.',
      level: 'Klasse 5 bis 9',
      minutes: '15 Minuten',
      materials: 'Eine polarisierende Sonnenbrille (zwei Gläser oder zwei Brillen), ein Handy- oder Computerbildschirm, ein Glas Wasser oder ein Tablett und eine helle Lampe.',
      curriculum: 'In den deutschen Lehrplänen, die sich je nach Bundesland unterscheiden, haben wir weder im Sachunterricht der Grundschule noch im Physikunterricht der Sekundarstufe I (Optik) einen Inhalt gefunden, der die Polarisation direkt behandelt. Du kannst diese Seite deshalb als Vertiefung nutzen. Es hilft, vorher die Seite zur Reflexion des Lichts zu lesen, die die Grundlage dafür ist.',
      body: [
        ['h2', 'Ein kleines Experiment'],
        ['p', 'Mit einer polarisierenden Sonnenbrille kannst du mit eigenen Augen sehen, in welche Richtung Licht schwingt. Du brauchst nur zwei Polarisationsgläser (zwei Sonnenbrillen oder eine Brille und ein Stück Polarisationsfolie) und einen Handybildschirm. Mit einer gewöhnlichen, nicht polarisierenden Sonnenbrille funktioniert das Experiment nicht.'],
        ['ol', [
          'Halte ein Glas vor eine helle Lampe und schau hindurch. Die Lampe sieht etwas dunkler aus.',
          'Lege die beiden Gläser übereinander, schau auf dieselbe Lampe und drehe eines davon langsam. Beim Drehen wird das Licht heller und dann dunkler, und die dunkelste Stellung liegt 90° von der hellsten entfernt. Bei einer vollen Umdrehung passiert das zweimal.',
          'Schau jetzt durch nur ein Glas auf einen Handy- oder Computerbildschirm. Wenn du das Glas langsam drehst, kann es eine Stellung geben, in der der Bildschirm dunkel wird oder verschwindet. Das hängt vom Bildschirm und vom Glas ab. Wenn du nichts siehst, drehe das Handy zwischen Quer- und Hochformat.',
          'Schau von schräg unten, in flachem Winkel, auf die Spiegelung der Lampe in einem Tablett mit Wasser oder auf einem glatten Boden und drehe dabei das Glas. Wenn du genau von oben schaust, klappt es schlecht. Achte darauf, ob es eine Stellung gibt, in der die Spiegelung am schwächsten wird.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Schau niemals durch die Gläser in die Sonne. Auch Polarisationsgläser schützen dich nicht, wenn du direkt in die Sonne schaust. Schau auch nicht lange in eine helle Lampe, sondern immer nur kurz. Pass auf, dass das Glas nicht zerbricht.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Licht breitet sich aus und schwingt dabei senkrecht zu seiner Ausbreitungsrichtung. Sonnenlicht oder das Licht einer Glühbirne ist eine Mischung aus Licht, das in alle Richtungen schwingt. Ein <strong>Polarisator</strong> hat eine feste Durchlassrichtung und lässt nur Licht durch, das in dieser Richtung schwingt. Licht, das so gefiltert wurde, dass es nur noch in einer Richtung schwingt, heißt <strong>polarisiertes Licht</strong>. Wenn unpolarisiertes Licht durch einen Polarisator geht, sinkt seine Helligkeit ungefähr auf die Hälfte.'],
        ['p', 'Wenn du das zweite Glas drehst, geht das Licht ungehindert durch, solange beide Gläser die gleiche Richtung haben; stehen sie um 90° versetzt, wird das Licht, das aus dem ersten Glas kommt, im zweiten fast vollständig aufgehalten. Dass zwei gekreuzte Polarisatoren das Licht sperren, ist das grundlegendste Bild der Polarisation. Seltsamerweise kommt ein Teil des gesperrten Lichts wieder durch, wenn du zwischen die beiden gekreuzten Polarisatoren einen dritten schiebst, der um etwa 45° geneigt ist (das kannst du ausprobieren, wenn du drei Gläser hast).'],
        ['img', {
          src: '/img/learn/polarization-de.svg',
          alt: 'Abbildung: Links schwingt das Licht in alle Richtungen. Nach einem senkrechten Polarisator bleibt nur Licht übrig, das auf und ab schwingt. Dieses Licht kommt durch einen waagerechten Polarisator fast nicht hindurch, deshalb sehen zwei gekreuzte Polarisatoren dunkel aus.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Wie dämpfen polarisierende Sonnenbrillen die Blendung?'],
        ['p', 'Licht, das von einer glatten Fläche wie Wasser oder einer nassen Straße reflektiert wird, enthält viel Licht, das parallel zu dieser Fläche schwingt. Polarisierende Sonnenbrillen sind so gebaut, dass sie diese Richtung sperren. Sie dämpfen also die blendenden Spiegelungen und lassen einen großen Teil des übrigen Lichts durch. Deshalb werden sie beim Angeln, Autofahren und Skifahren viel benutzt. Auch das ist eine <a href="/de/learn/reflection/">Reflexion</a>, wie sie an einem Spiegel geschieht.'],

        ['h2', 'Wo wird Polarisation genutzt?'],
        ['ul', [
          '<strong>Flüssigkristallbildschirme (LCD)</strong>: In vielen Handy- und Computerbildschirmen ändern Flüssigkristalle zwischen zwei Polarisatoren die Schwingungsrichtung des Lichts und regeln so die Helligkeit.',
          '<strong>3D-Kinobrillen</strong>: Vor jedem Auge sitzt ein anderer Polarisator, sodass jedes Auge ein anderes Bild bekommt.',
          '<strong>Polarisationsfilter für Kameras</strong>: Sie werden vor das Objektiv gesetzt, um Spiegelungen auf Wasser und Glas zu verringern und den Himmel auf dem Foto kräftiger wirken zu lassen.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'In Kapitel 7 des Lichtpuzzles PRISM von A Driven kommt der <strong>Polarisator</strong> dazu. Im Spiel, das auf Englisch angezeigt wird, heißt dieses Kapitel „Polarize“ (polarisieren). Der Polarisator hat zwei Stellungen, senkrechte und waagerechte Streifen, und wechselt beim Antippen zwischen ihnen. Eine Lichtquelle mit Streifen auf ihrem Gehäuse sendet von Anfang an Licht aus, das nur in einer Richtung schwingt. Der Polarisator lässt nur Licht durch, das in derselben Richtung wie seine Streifen schwingt; Licht, das auf gekreuzte Streifen trifft, verschwindet dort. Spiegel und halbdurchlässige Spiegel ändern die Schwingungsrichtung des Lichts nicht. In der Szene auf der Prinzipkarte wird das blaue Licht einer gestreiften Lichtquelle von einem Polarisator mit waagerechten Streifen aufgehalten, und der Kristall bleibt dunkel; dreht man den Polarisator auf senkrechte Streifen, geht das Licht durch und der Kristall leuchtet auf.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Prinzipkarte zu Kapitel 7 von PRISM, „Polarize“ (auf Englisch, wie im Spiel). Auf dem linken Spielfeld, vor dem Antippen, sendet eine Lichtquelle mit senkrechten Streifen blaues Licht aus, aber ein Polarisator mit waagerechten Streifen hält es auf, und der blaue Kristall bleibt dunkel. Auf dem rechten Spielfeld, nach dem Antippen, ist der Polarisator auf senkrechte Streifen gedreht, das blaue Licht geht durch und der blaue Kristall leuchtet. Darunter steht eine Erklärung zur echten Polarisation und zur Spielregel.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Die Spielfelder in Kapitel 7 verwenden Polarisatoren zusammen mit <a href="/de/learn/reflection/">Spiegeln</a> und <a href="/de/learn/beam-splitter/">halbdurchlässigen Spiegeln</a>. Alle Spielfelder in Kapitel 7 haben eine gestreifte Lichtquelle, und auf vielen musst du den Lichtstrahl teilen und jeden Zweig durch einen Polarisator mit passenden Streifen schicken, damit der Kristall leuchtet. Lass die Klasse im Unterricht vor dem ersten Antippen zuerst sagen: „An welchem Polarisator wird dieses Licht jetzt aufgehalten?“ Spielfelder aus Kapitel 7 kommen auch als „schweres“ Puzzle bei den <a href="/de/daily/">Lichtpuzzles des Tages</a> vor.'],
        ['note', 'Das Spiel bildet die Polarisation nicht vollständig nach. Ein echter Polarisator funktioniert auch schräg gedreht, aber die Polarisatoren im Spiel haben nur zwei Stellungen. Außerdem behält das Licht im Spiel seine Helligkeit, wenn es durchgeht.'],
      ],
      check: [
        {
          q: 'Warum gibt es Stellungen, in denen es dunkel wird, wenn du zwei Polarisationsgläser übereinanderlegst und eines drehst?',
          a: 'Haben beide Gläser die gleiche Richtung, geht das Licht durch. Stehen sie aber um 90° versetzt, schwingt das Licht aus dem ersten Glas nur in einer Richtung, und das zweite Glas lässt nur Licht durch, das senkrecht dazu schwingt.',
        },
        {
          q: 'Warum dämpfen polarisierende Sonnenbrillen die Spiegelungen auf dem Wasser?',
          a: 'Weil Licht, das von einer glatten Fläche reflektiert wird, viel Licht enthält, das parallel zu dieser Fläche schwingt, und die Brille Licht sperrt, das in dieser Richtung schwingt.',
        },
        {
          q: 'Was musst du in Kapitel 7 von PRISM tun, damit Licht durchkommt, das ein Polarisator mit waagerechten Streifen aufhält?',
          a: 'Den Polarisator antippen und so drehen, dass seine Streifen mit den Streifen der Lichtquelle übereinstimmen. Wenn die Streifen übereinstimmen, geht das Licht durch.',
        },
      ],
      differs: [
        'Einen echten Polarisator kann man schräg drehen, sodass er nur einen Teil des Lichts durchlässt, aber die Polarisatoren im Spiel haben nur zwei Stellungen, senkrecht und waagerecht.',
        'In Wirklichkeit kommt unpolarisiertes Licht nach einem Polarisator nur noch mit ungefähr halber Helligkeit heraus. Im Spiel behält das Licht seine Helligkeit, wenn es durchgeht.',
        'Im Spiel lassen gleiche Streifen alles durch und gekreuzte Streifen sperren alles. In Wirklichkeit kommt das Licht wieder durch, wenn man einen schräg gestellten Polarisator zwischen zwei gekreuzte schiebt, aber diesen Fall gibt es im Spiel nicht.',
      ],
    },

    'pt-BR': {
      title: 'Polarização',
      seoTitle: 'Polarização da luz: como funcionam os óculos de sol polarizados | PRISM',
      subtitle: 'PRISM, capítulo 7: “Polarize”',
      desc: 'Como os óculos de sol polarizados reduzem o reflexo ofuscante da água? Conheça a polarização, que deixa passar só a luz que vibra em uma direção, com um experimento de girar dois óculos sobrepostos, a tela do celular e o capítulo 7 do quebra-cabeça de luz PRISM.',
      definition: 'Polarização é o estado da luz que vibra em uma só direção. A luz do sol vibra em todas as direções, mas um polarizador só deixa passar a luz que vibra em uma direção e, assim, polariza a luz.',
      level: 'Do 5.º ano aos anos finais do Ensino Fundamental',
      minutes: '15 minutos',
      materials: 'Óculos de sol polarizados (duas lentes, ou dois óculos), a tela de um celular ou de um computador, um copo com água ou uma bandeja e uma lâmpada forte.',
      curriculum: 'Não encontramos na BNCC, nem em Ciências dos anos iniciais nem dos anos finais do Ensino Fundamental, uma habilidade que trate diretamente da polarização. Por isso, você pode usar esta página como atividade de aprofundamento. Ajuda ler antes a página sobre a reflexão da luz, que é a base.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Com óculos de sol polarizados, você pode ver com os próprios olhos em que direção a luz vibra. Basta ter duas lentes polarizadas (dois óculos de sol, ou um óculos e um pedaço de película polarizadora) e a tela de um celular. Com óculos de sol comuns, que não são polarizados, o experimento não funciona.'],
        ['ol', [
          'Coloque uma lente na frente de uma lâmpada forte e olhe através dela. A lâmpada parece um pouco mais escura.',
          'Sobreponha as duas lentes, olhe para a mesma lâmpada e gire uma delas devagar. Ao girar, a luz fica mais clara e depois mais escura, e a posição mais escura fica a 90° da mais clara. Em uma volta completa, isso acontece duas vezes.',
          'Agora olhe para a tela de um celular ou de um computador através de uma lente só. Se você girar a lente devagar, pode haver uma posição em que a tela escurece ou some. Isso depende da tela e da lente; se não aparecer, gire o celular entre a posição horizontal e a vertical.',
          'Olhe o reflexo da lâmpada em uma bandeja com água ou em um piso liso de um ângulo baixo, de lado, e gire a lente. Olhando bem de cima, não funciona direito. Veja se há uma posição em que o reflexo fica mais fraco.',
        ]],
        ['note', '<strong>Segurança</strong>: não olhe para o Sol através das lentes. As lentes polarizadas também não protegem quando você olha diretamente para o Sol. Não fique olhando muito tempo para uma lâmpada forte, só por um instante de cada vez. Tome cuidado para o copo não quebrar.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'A luz avança vibrando na direção perpendicular à direção em que se propaga. A luz do sol ou de uma lâmpada é uma mistura de luz que vibra em todas as direções. Um <strong>polarizador</strong> tem uma direção de passagem fixa e só deixa passar a luz que vibra nessa direção. A luz filtrada para vibrar em uma só direção se chama <strong>luz polarizada</strong>. Quando a luz não polarizada atravessa um polarizador, o brilho cai mais ou menos pela metade.'],
        ['p', 'Ao girar a segunda lente, se as duas lentes têm a mesma direção, a luz passa direto; se estão a 90°, a luz que saiu da primeira lente fica quase toda bloqueada na segunda. Dois polarizadores cruzados bloqueando a luz é a imagem mais básica da polarização. Curiosamente, se você colocar um terceiro polarizador inclinado uns 45° entre os dois cruzados, parte da luz bloqueada volta a passar (dá para testar se você tiver três lentes).'],
        ['img', {
          src: '/img/learn/polarization-pt-BR.svg',
          alt: 'Figura: À esquerda, a luz vibra em todas as direções. Depois de um polarizador vertical, só resta a luz que vibra de cima para baixo. Essa luz quase não consegue atravessar um polarizador horizontal, por isso dois polarizadores cruzados parecem escuros.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Como os óculos de sol polarizados reduzem o ofuscamento?'],
        ['p', 'A luz refletida em uma superfície lisa, como a água ou uma estrada molhada, tem muita luz que vibra na direção paralela a essa superfície. Os óculos de sol polarizados são feitos para bloquear essa direção, então reduzem o reflexo ofuscante e deixam passar boa parte do resto da luz. Por isso são muito usados para pescar, dirigir e esquiar. Isso também é um caso de <a href="/pt-BR/learn/reflection/">reflexão</a>, o mesmo que acontece em um espelho.'],

        ['h2', 'Onde a polarização é usada?'],
        ['ul', [
          '<strong>Telas de cristal líquido (LCD)</strong>: em muitas telas de celulares e computadores, o cristal líquido muda a direção de vibração da luz entre dois polarizadores para regular o brilho.',
          '<strong>Óculos de cinema 3D</strong>: cada olho tem um polarizador diferente, então cada olho recebe uma imagem diferente.',
          '<strong>Filtros polarizadores de câmera</strong>: colocados na frente da objetiva, reduzem os reflexos da água e do vidro e deixam o céu mais intenso na foto.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'No capítulo 7 do quebra-cabeça de luz PRISM, da A Driven, aparece o <strong>polarizador</strong>. No jogo, que aparece em inglês, esse capítulo se chama “Polarize” (polarizar). O polarizador tem duas posições, listras verticais e listras horizontais, e troca de uma para a outra quando você toca nele. Uma fonte de luz com listras desenhadas no corpo emite desde o início luz que vibra em uma só direção. O polarizador só deixa passar a luz que vibra na mesma direção das suas listras, e a luz que chega a listras cruzadas desaparece ali. Os espelhos e os espelhos semitransparentes não mudam a direção de vibração da luz. Na cena do cartão do princípio, a luz azul de uma fonte com listras é bloqueada por um polarizador de listras horizontais e o cristal fica apagado; ao girar o polarizador para listras verticais, a luz passa e o cristal acende.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Cartão do princípio do capítulo 7 de PRISM, “Polarize” (em inglês, como aparece no jogo). No tabuleiro da esquerda, antes do toque, uma fonte de luz com listras verticais emite luz azul, mas um polarizador de listras horizontais a bloqueia e o cristal azul continua apagado. No tabuleiro da direita, depois do toque, o polarizador girou para listras verticais, a luz azul passa e o cristal azul acende. Embaixo há uma explicação da polarização real e da regra do jogo.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Os tabuleiros do capítulo 7 usam os polarizadores junto com <a href="/pt-BR/learn/reflection/">espelhos</a> e <a href="/pt-BR/learn/beam-splitter/">espelhos semitransparentes</a>. Todos os tabuleiros do capítulo 7 têm uma fonte de luz com listras, e em muitos é preciso dividir o feixe e fazer cada ramo passar por um polarizador com as listras certas para o cristal acender. Na aula, antes de tocar em qualquer coisa, peça que digam primeiro: “Em qual polarizador esta luz vai ser bloqueada agora?” Os tabuleiros do capítulo 7 também aparecem como quebra-cabeça “difícil” nos <a href="/pt-BR/daily/">quebra-cabeças de luz do dia</a>.'],
        ['note', 'O jogo não reproduz a polarização por completo. Um polarizador de verdade também funciona girado em ângulo, mas os polarizadores do jogo só têm duas posições. Além disso, no jogo a luz mantém o brilho ao passar.'],
      ],
      check: [
        {
          q: 'Se você sobrepõe duas lentes polarizadas e gira uma delas, por que há posições em que tudo escurece?',
          a: 'Se as duas lentes têm a mesma direção, a luz passa. Mas, se estão a 90°, a luz que sai da primeira lente vibra em uma só direção, e a segunda lente só deixa passar a luz que vibra na direção perpendicular a essa.',
        },
        {
          q: 'Por que os óculos de sol polarizados reduzem o reflexo ofuscante da água?',
          a: 'Porque a luz refletida em uma superfície lisa tem muita luz que vibra na direção paralela a essa superfície, e os óculos bloqueiam a luz que vibra nessa direção.',
        },
        {
          q: 'No capítulo 7 de PRISM, o que é preciso fazer para passar a luz que um polarizador de listras horizontais está bloqueando?',
          a: 'Tocar no polarizador para girá-lo até que as listras dele fiquem iguais às listras da fonte de luz. Quando as listras são iguais, a luz passa.',
        },
      ],
      differs: [
        'Um polarizador de verdade pode ser girado em ângulo e deixar passar só parte da luz, mas os polarizadores do jogo só têm duas posições, vertical e horizontal.',
        'Na realidade, a luz não polarizada sai com mais ou menos metade do brilho depois de um polarizador. No jogo, a luz mantém o brilho ao passar.',
        'No jogo, listras iguais deixam passar tudo e listras cruzadas bloqueiam tudo. Na realidade, se você colocar um polarizador inclinado entre dois cruzados, a luz volta a passar, mas esse caso não existe no jogo.',
      ],
    },

    vi: {
      title: 'Sự phân cực của ánh sáng',
      seoTitle: 'Sự phân cực của ánh sáng: kính râm phân cực hoạt động thế nào | PRISM',
      subtitle: 'PRISM, chương 7 “Polarization” (phân cực)',
      desc: 'Vì sao kính râm phân cực có thể giảm độ chói phản chiếu từ mặt nước? Thí nghiệm với kính râm, màn hình điện thoại và chương 7 của trò chơi giải đố ánh sáng PRISM cho thấy sự phân cực làm ánh sáng chỉ dao động theo một phương như thế nào.',
      definition: 'Phân cực là hiện tượng ánh sáng chỉ dao động theo một phương. Ánh sáng Mặt Trời dao động theo mọi phương, nhưng kính phân cực chỉ cho đi qua ánh sáng dao động theo một phương, nên ánh sáng trở thành ánh sáng phân cực.',
      level: 'từ tiểu học lớp trên đến THCS',
      minutes: '15 phút',
      materials: 'Kính râm phân cực (hai mắt kính hoặc hai chiếc kính), màn hình điện thoại hoặc máy tính, một cốc nước hoặc một khay nước, và một chiếc đèn sáng.',
      curriculum: 'Trong Chương trình Giáo dục phổ thông 2018 của Việt Nam, ánh sáng được học ở môn Khoa học (tiểu học) và môn Khoa học tự nhiên (THCS, chủ đề ánh sáng). Chúng tôi chưa xác nhận được yêu cầu cần đạt nào nói trực tiếp về sự phân cực, nên trang này liên quan đến chủ đề ánh sáng ở mức chung và có thể dùng như hoạt động mở rộng. Nên đọc trang về phản xạ ánh sáng trước.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Với kính râm phân cực, bạn có thể thấy ánh sáng dao động theo phương nào. Bạn cần hai mắt kính phân cực (hai chiếc kính râm, hoặc một chiếc kính và một mảnh màng phân cực) và một màn hình điện thoại. Kính râm sẫm màu thông thường không dùng được cho thí nghiệm này.'],
        ['ol', [
          'Nhìn một chiếc đèn sáng qua một mắt kính. Chiếc đèn trông tối đi một chút.',
          'Chồng hai mắt kính lên nhau và nhìn cùng chiếc đèn đó trong khi từ từ xoay một mắt kính. Đèn sáng lên rồi tối đi, và chỗ tối nhất cách chỗ sáng nhất một phần tư vòng (90 độ). Trong một vòng xoay đầy đủ, điều này xảy ra hai lần.',
          'Bây giờ nhìn màn hình điện thoại hoặc máy tính qua một mắt kính và từ từ xoay mắt kính. Ở một góc nào đó, màn hình có thể tối đi hoặc biến mất. Việc này tùy vào màn hình và mắt kính, nên nếu không thấy gì, hãy xoay điện thoại giữa chiều ngang và chiều dọc.',
          'Nhìn hình phản chiếu của chiếc đèn trên khay nước hoặc sàn nhẵn từ một góc thấp, nghiêng, và xoay mắt kính. Nhìn thẳng từ trên xuống sẽ không hiệu quả. Hãy xem hình phản chiếu có mờ đi ở một góc nào đó không.',
        ]],
        ['note', '<strong>An toàn</strong>: tuyệt đối không nhìn Mặt Trời qua mắt kính. Kính phân cực không làm việc đó an toàn. Cũng đừng nhìn chằm chằm vào đèn sáng, chỉ liếc qua thôi. Cầm các mắt kính cẩn thận để không làm vỡ.'],

        ['h2', 'Điều gì đã xảy ra?'],
        ['p', 'Ánh sáng dao động vuông góc với phương truyền. Ánh sáng Mặt Trời và ánh sáng bóng đèn là hỗn hợp của ánh sáng dao động theo mọi phương. <strong>Kính phân cực</strong> có sẵn một phương và chỉ cho đi qua ánh sáng dao động dọc theo phương đó. Ánh sáng được lọc để chỉ dao động theo một phương gọi là ánh sáng <strong>phân cực</strong>. Ánh sáng không phân cực đi qua kính phân cực thì đi ra chỉ còn sáng bằng khoảng một nửa.'],
        ['p', 'Khi bạn xoay mắt kính thứ hai, ánh sáng đi thẳng qua khi hai mắt kính hướng cùng một phía. Khi hai mắt kính lệch nhau 90 độ, ánh sáng ra khỏi mắt kính thứ nhất gần như bị mắt kính thứ hai chặn hết. Hai kính phân cực đặt vuông góc chặn ánh sáng là hình ảnh cơ bản nhất của sự phân cực. Thật kỳ lạ, nếu bạn xen một kính thứ ba vào giữa hai kính đang vuông góc, nghiêng khoảng 45 độ (bạn có thể thử nếu có ba mắt kính), một phần ánh sáng đã bị chặn lại đi qua được lần nữa.'],
        ['img', {
          src: '/img/learn/polarization-vi.svg',
          alt: 'Hình minh họa: Bên trái, ánh sáng dao động theo mọi phương. Sau một kính phân cực thẳng đứng, chỉ còn ánh sáng dao động lên xuống. Gần như không có ánh sáng nào trong số đó đi qua được một kính phân cực nằm ngang, nên hai kính phân cực đặt vuông góc trông tối.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Kính râm phân cực giảm độ chói như thế nào?'],
        ['p', 'Ánh sáng phản xạ từ một bề mặt nhẵn như mặt nước hoặc mặt đường ướt chứa nhiều ánh sáng dao động song song với bề mặt đó. Kính râm phân cực được chế tạo để chặn phương này, nên chúng giảm độ chói phản xạ và giữ lại phần lớn ánh sáng khác. Đó là lý do chúng được ưa chuộng khi câu cá, lái xe và trượt tuyết. Đây cũng là loại <a href="/vi/learn/reflection/">phản xạ</a> xảy ra ở một chiếc gương.'],

        ['h2', 'Sự phân cực được dùng ở đâu?'],
        ['ul', [
          '<strong>Màn hình LCD</strong>: tinh thể lỏng trong nhiều màn hình điện thoại và máy tính xoay phương dao động của ánh sáng giữa các kính phân cực để điều chỉnh độ sáng.',
          '<strong>Kính xem phim 3D</strong>: một kính phân cực khác nhau đặt trước mỗi mắt gửi một hình ảnh khác nhau tới mỗi mắt.',
          '<strong>Kính lọc phân cực của máy ảnh</strong>: đặt trước ống kính để giảm phản chiếu từ mặt nước và kính, và làm bầu trời đậm màu hơn.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Chương 7 “Polarization” (phân cực) của trò chơi giải đố ánh sáng PRISM do A Driven làm đưa vào <strong>kính phân cực</strong>. Nó có hai vị trí, sọc dọc và sọc ngang, và chạm vào sẽ chuyển qua lại giữa hai vị trí. Một nguồn sáng có sọc trên thân phát ra ánh sáng đã dao động theo một phương. Kính phân cực chỉ cho đi qua ánh sáng dao động cùng phương với sọc của nó, và ánh sáng gặp sọc vuông góc sẽ biến mất ở đó. Gương và gương bán mờ không làm đổi phương dao động. Trong cảnh trên thẻ nguyên lý, ánh sáng xanh dương từ một nguồn sáng có sọc bị kính phân cực ngang chặn lại nên tinh thể tối. Sau đó kính phân cực được xoay sang dọc, ánh sáng đi qua và tinh thể sáng lên.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Thẻ nguyên lý của chương 7 PRISM, “Polarization” (phân cực), chữ trên thẻ bằng tiếng Anh như trong trò chơi. Ở bàn chơi bên trái, trước khi chạm, một nguồn sáng có sọc dọc phát ra ánh sáng xanh dương, nhưng một kính phân cực ngang chặn nó lại và tinh thể xanh dương vẫn tối. Ở bàn chơi bên phải, sau khi chạm, kính phân cực đã xoay sang sọc dọc, ánh sáng xanh dương đi qua và tinh thể xanh dương sáng lên. Bên dưới là phần giải thích về sự phân cực thật và luật chơi.',
          w: 680,
          h: 1144,
        }],
        ['p', 'Các bàn chơi ở chương 7 dùng kính phân cực cùng với <a href="/vi/learn/reflection/">gương</a> và <a href="/vi/learn/beam-splitter/">gương bán mờ (bộ tách tia)</a>. Mọi bàn chơi ở chương 7 đều có một nguồn sáng có sọc, và ở nhiều bàn bạn chia một tia rồi cho mỗi nhánh đi qua một kính phân cực có sọc phù hợp để thắp sáng một tinh thể. Trên lớp, trước khi chạm vào bất cứ thứ gì, hãy hỏi học sinh ánh sáng sẽ bị chặn ở đâu. Các bàn chơi ở chương 7 cũng xuất hiện làm câu đố “khó” trong <a href="/vi/daily/">câu đố mỗi ngày</a>.'],
        ['note', 'Trò chơi không sao chép hoàn toàn sự phân cực. Kính phân cực thật cũng hoạt động ở góc nghiêng, nhưng kính phân cực trong trò chơi chỉ có hai vị trí. Ánh sáng cũng giữ nguyên độ sáng khi đi qua.'],
      ],
      check: [
        {
          q: 'Vì sao có những góc mà hai mắt kính phân cực chồng nhau bị tối khi ta xoay một mắt kính?',
          a: 'Khi hai mắt kính hướng cùng một phía, ánh sáng đi qua. Khi hai mắt kính lệch nhau 90 độ, ánh sáng ra khỏi mắt kính thứ nhất chỉ dao động theo một phương, và mắt kính thứ hai chỉ cho đi qua ánh sáng dao động vuông góc với phương đó.',
        },
        {
          q: 'Vì sao kính râm phân cực giảm độ chói phản xạ từ mặt nước?',
          a: 'Ánh sáng phản xạ từ một bề mặt nhẵn có nhiều ánh sáng dao động song song với bề mặt đó, và kính râm chặn phương này.',
        },
        {
          q: 'Trong chương 7 của PRISM, làm thế nào để cho ánh sáng đi qua một kính phân cực sọc ngang đang chặn nó?',
          a: 'Chạm vào kính phân cực để xoay nó sao cho sọc của nó khớp với sọc trên nguồn sáng. Khi các sọc khớp nhau, ánh sáng đi qua.',
        },
      ],
      differs: [
        'Kính phân cực thật có thể xoay tới bất kỳ góc nào và cho một phần ánh sáng đi qua, nhưng kính phân cực trong trò chơi chỉ có hai vị trí, dọc và ngang.',
        'Ánh sáng không phân cực thật đi qua kính phân cực thì chỉ còn sáng bằng khoảng một nửa. Trong trò chơi, ánh sáng giữ nguyên độ sáng khi đi qua.',
        'Trong trò chơi, các sọc khớp nhau thì cho qua hết và các sọc vuông góc thì chặn hết. Ngoài đời, xen một kính phân cực thứ ba nghiêng vào giữa hai kính vuông góc thì ánh sáng lại đi qua được, và trò chơi không có trường hợp như vậy.',
      ],
    },

    it: {
      title: 'La polarizzazione della luce',
      seoTitle: 'Polarizzazione della luce: come funzionano gli occhiali da sole polarizzati | PRISM',
      subtitle: 'PRISM, capitolo 7 “Polarization” (polarizzazione)',
      desc: 'Come fanno gli occhiali da sole polarizzati a ridurre l’abbagliamento riflesso dall’acqua? Un esperimento con gli occhiali, gli schermi dei telefoni e il capitolo 7 del puzzle di luce PRISM mostrano come la polarizzazione faccia oscillare la luce in una sola direzione.',
      definition: 'La polarizzazione è la luce che oscilla in una sola direzione. La luce del Sole oscilla in ogni direzione, ma un polarizzatore lascia passare solo la luce che oscilla in un verso, e così la luce diventa polarizzata.',
      level: 'dalla scuola primaria (classi alte) alla secondaria di primo grado',
      minutes: '15 minuti',
      materials: 'Occhiali da sole polarizzati (due lenti o due paia), lo schermo di un telefono o di un computer, un bicchiere d’acqua o un vassoio e una lampada luminosa.',
      curriculum: 'In Italia le Indicazioni nazionali trattano la luce in scienze, nella scuola primaria e nella scuola secondaria di primo grado. Non abbiamo trovato un obiettivo che parli direttamente di polarizzazione, quindi questa pagina si collega al tema della luce solo in generale e si può usare come attività di approfondimento. Conviene leggere prima la pagina sulla riflessione della luce.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Con gli occhiali da sole polarizzati puoi vedere in che direzione oscilla la luce. Ti servono due lenti polarizzate (due paia di occhiali da sole, oppure un paio e un pezzo di pellicola polarizzante) e lo schermo di un telefono. Gli occhiali da sole normali, solo scuri, non vanno bene per questo.'],
        ['ol', [
          'Guarda una lampada luminosa attraverso una lente. La lampada sembra un po’ più scura.',
          'Sovrapponi due lenti e guarda la stessa lampada mentre ne giri lentamente una. Diventa più luminosa e poi più scura, e il punto più scuro si trova a un quarto di giro (90 gradi) dal punto più luminoso. In un giro completo succede due volte.',
          'Ora guarda lo schermo di un telefono o di un computer attraverso una lente e girala lentamente. A un certo angolo lo schermo può diventare scuro o sparire. Dipende dallo schermo e dalla lente, quindi se non succede niente, ruota il telefono tra orizzontale e verticale.',
          'Guarda il riflesso della lampada su un vassoio d’acqua o su un pavimento liscio da un angolo basso, obliquo, e gira la lente. Guardando dritto dall’alto non funziona bene. Controlla se il riflesso si attenua a un certo angolo.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non guardare mai il Sole attraverso una lente. Le lenti polarizzate non lo rendono sicuro. Non fissare nemmeno le lampade luminose, dai solo un’occhiata. Maneggia il vetro con cura perché non si rompa.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'La luce oscilla perpendicolarmente alla direzione in cui si propaga. La luce del Sole e quella delle lampadine sono una miscela di luce che oscilla in ogni direzione. Un <strong>polarizzatore</strong> ha una direzione propria e lascia passare solo la luce che oscilla lungo di essa. La luce filtrata in modo da oscillare in una sola direzione si chiama <strong>polarizzata</strong>. La luce non polarizzata che attraversa un polarizzatore ne esce con circa la metà della luminosità.'],
        ['p', 'Quando giri la seconda lente, la luce passa direttamente se le due lenti sono orientate nello stesso modo. Quando sono sfasate di 90 gradi, la luce uscita dalla prima lente viene quasi tutta bloccata dalla seconda. Due polarizzatori incrociati che bloccano la luce sono l’immagine più semplice della polarizzazione. Curiosamente, se inserisci un terzo polarizzatore tra i due incrociati, inclinato di circa 45 gradi (puoi provare se hai tre lenti), parte della luce bloccata passa di nuovo.'],
        ['img', {
          src: '/img/learn/polarization-it.svg',
          alt: 'Figura: A sinistra, la luce oscilla in ogni direzione. Dopo un polarizzatore verticale resta solo la luce che oscilla su e giù. Quasi nessuna di quella luce riesce a passare attraverso un polarizzatore orizzontale, quindi due polarizzatori incrociati appaiono scuri.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Come fanno gli occhiali polarizzati a ridurre l’abbagliamento?'],
        ['p', 'La luce riflessa da una superficie liscia come l’acqua o una strada bagnata contiene molta luce che oscilla parallelamente a quella superficie. Gli occhiali da sole polarizzati sono fatti per bloccare quella direzione, quindi riducono l’abbagliamento riflesso e lasciano passare gran parte della luce restante. Per questo sono apprezzati per la pesca, la guida e lo sci. È lo stesso tipo di <a href="/it/learn/reflection/">riflessione</a> che avviene su uno specchio.'],

        ['h2', 'Dove si usa la polarizzazione?'],
        ['ul', [
          '<strong>Schermi LCD</strong>: i cristalli liquidi di molti schermi di telefoni e computer ruotano la direzione di oscillazione della luce tra i polarizzatori per regolare la luminosità.',
          '<strong>Occhiali per il cinema 3D</strong>: un polarizzatore diverso su ciascun occhio manda un’immagine diversa a ogni occhio.',
          '<strong>Filtri polarizzatori per fotocamere</strong>: si mettono davanti all’obiettivo per ridurre i riflessi sull’acqua e sul vetro e scurire il cielo.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'Il capitolo 7 “Polarization” (polarizzazione) del puzzle di luce PRISM di A Driven introduce il <strong>polarizzatore</strong>. Ha due posizioni, strisce verticali e strisce orizzontali, e un tocco passa dall’una all’altra. Una sorgente di luce con strisce sul corpo emette luce che già oscilla in un verso. Un polarizzatore lascia passare solo la luce che oscilla nello stesso verso delle sue strisce, e la luce che incontra strisce incrociate scompare lì. Specchi e divisori di fascio non cambiano la direzione di oscillazione. Nella scena sulla scheda del principio, la luce blu di una sorgente a strisce viene bloccata da un polarizzatore orizzontale e il cristallo resta scuro. Poi il polarizzatore viene girato in verticale, la luce passa e il cristallo si accende.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Scheda del principio del capitolo 7 di PRISM, “Polarization” (polarizzazione), con il testo in inglese, come appare nel gioco. Nel campo di gioco a sinistra, prima di toccare, una sorgente di luce con strisce verticali manda luce blu, ma un polarizzatore orizzontale la blocca e il cristallo blu resta scuro. Nel campo di gioco a destra, dopo il tocco, il polarizzatore è passato alle strisce verticali, la luce blu passa e il cristallo blu si accende. Sotto ci sono una spiegazione della polarizzazione reale e la regola del gioco.',
          w: 680,
          h: 1144,
        }],
        ['p', 'I campi di gioco del capitolo 7 usano i polarizzatori insieme a <a href="/it/learn/reflection/">specchi</a> e <a href="/it/learn/beam-splitter/">specchi semiriflettenti (divisori di fascio)</a>. Ogni campo di gioco del capitolo 7 ha una sorgente di luce a strisce, e in molti campi si divide un raggio e si manda ogni ramo attraverso un polarizzatore con strisce corrispondenti per accendere un cristallo. In classe, prima di toccare qualsiasi cosa, chiedi agli alunni dove la luce verrà bloccata. I campi di gioco del capitolo 7 compaiono anche come enigma “difficile” nell’<a href="/it/daily/">enigma del giorno</a>.'],
        ['note', 'Il gioco non copia del tutto la polarizzazione. Un polarizzatore reale funziona anche in obliquo, ma i polarizzatori del gioco hanno solo due posizioni. Inoltre la luce mantiene la propria luminosità quando passa.'],
      ],
      check: [
        {
          q: 'Perché ci sono angoli in cui due lenti polarizzate sovrapposte diventano scure quando se ne gira una?',
          a: 'Quando le due lenti sono orientate nello stesso modo, la luce passa. Quando sono sfasate di 90 gradi, la luce della prima lente oscilla in una sola direzione, e la seconda lente lascia passare solo la luce che oscilla perpendicolarmente a quella.',
        },
        {
          q: 'Perché gli occhiali da sole polarizzati riducono l’abbagliamento riflesso dall’acqua?',
          a: 'La luce riflessa da una superficie liscia ha molta luce che oscilla parallelamente a quella superficie, e gli occhiali bloccano quella direzione.',
        },
        {
          q: 'Nel capitolo 7 di PRISM, come fai a far passare la luce attraverso un polarizzatore a strisce orizzontali che la blocca?',
          a: 'Tocca il polarizzatore per girarlo in modo che le sue strisce corrispondano alle strisce della sorgente di luce. Quando le strisce corrispondono, la luce passa.',
        },
      ],
      differs: [
        'Un polarizzatore reale si può girare a qualsiasi angolo e lascia passare parte della luce, ma i polarizzatori del gioco hanno solo due posizioni, verticale e orizzontale.',
        'La luce reale non polarizzata esce da un polarizzatore con circa la metà della luminosità. Nel gioco la luce mantiene la propria luminosità quando passa.',
        'Nel gioco, strisce corrispondenti lasciano passare tutto e strisce incrociate bloccano tutto. Nella realtà, inserendo un terzo polarizzatore inclinato tra due incrociati la luce passa di nuovo, e il gioco non ha un caso simile.',
      ],
    },

    tr: {
      title: 'Işığın kutuplanması',
      seoTitle: 'Işığın kutuplanması: polarize güneş gözlükleri nasıl çalışır | PRISM',
      subtitle: 'PRISM, 7. bölüm “Polarization” (kutuplanma)',
      desc: 'Polarize güneş gözlükleri sudan yansıyan parlamayı nasıl azaltır? Bir güneş gözlüğü deneyi, telefon ekranları ve PRISM ışık bulmacasının 7. bölümü, kutuplanmanın ışığı tek bir yönde titreştirdiğini gösteriyor.',
      definition: 'Kutuplanma, ışığın yalnızca tek bir yönde titreşmesidir. Güneş ışığı her yönde titreşir ama bir polarizör yalnızca tek yönde titreşen ışığı geçirir; böylece ışık kutuplanmış olur.',
      level: 'ilkokul üst sınıflardan ortaokula',
      minutes: '15 dakika',
      materials: 'Polarize güneş gözlüğü (iki cam ya da iki gözlük), bir telefon ya da bilgisayar ekranı, bir bardak su ya da bir tepsi ve parlak bir lamba.',
      curriculum: 'Türkiye’de MEB Fen Bilimleri Dersi Öğretim Programı’nda ışık, ilkokul ve ortaokul fen bilimlerinde işlenir. Doğrudan kutuplanmayı konu alan bir kazanım bulamadık; bu yüzden bu sayfa ışık konusuyla yalnızca genel olarak ilgilidir ve ek bir etkinlik olarak kullanılabilir. Önce ışığın yansıması sayfasını okumak yardımcı olur.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Polarize güneş gözlüğüyle ışığın hangi yönde titreştiğini görebilirsin. İki polarize cama (iki güneş gözlüğü ya da bir gözlük ile bir parça polarize film) ve bir telefon ekranına ihtiyacın var. Sıradan koyu renkli güneş gözlükleri bunun için işe yaramaz.'],
        ['ol', [
          'Parlak bir lambaya tek bir camdan bak. Lamba biraz daha sönük görünür.',
          'İki camı üst üste koy ve aynı lambaya bakarken birini yavaşça çevir. Önce parlaklaşır, sonra kararır; en karanlık konum, en parlak konumdan çeyrek tur (90 derece) uzaktadır. Tam bir turda bu iki kez olur.',
          'Şimdi bir telefon ya da bilgisayar ekranına tek camdan bak ve camı yavaşça çevir. Bir açıda ekran kararabilir ya da kaybolabilir. Bu ekrana ve cama bağlıdır; bir şey olmazsa telefonu yatay ile dikey arasında çevir.',
          'Lambanın bir tepsi sudaki ya da düz bir zemindeki yansımasına alçak, eğik bir açıdan bak ve camı çevir. Dik yukarıdan bakınca iyi çalışmaz. Yansımanın bir açıda sönükleşip sönükleşmediğine bak.',
        ]],
        ['note', '<strong>Güvenlik</strong>: Güneş’e asla bir camdan bakma. Polarize camlar bunu güvenli yapmaz. Parlak lambalara da dik dik bakma, yalnızca göz at. Camı kırılmasın diye dikkatli tut.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Işık, ilerlediği yöne dik titreşir. Güneş ışığı ve ampul ışığı her yönde titreşen ışığın karışımıdır. Bir <strong>polarizör</strong>in kendine ait bir yönü vardır ve yalnızca o yönde titreşen ışığı geçirir. Tek bir yönde titreşecek şekilde süzülen ışığa <strong>kutuplanmış</strong> ışık denir. Kutuplanmamış ışık bir polarizörden geçince yaklaşık yarı parlaklıkta çıkar.'],
        ['p', 'İkinci camı çevirdiğinde, iki cam aynı yöne baktığında ışık doğrudan geçer. İki cam arasında 90 derece fark olduğunda, birinci camdan çıkan ışığın neredeyse tamamı ikinci cam tarafından engellenir. Çapraz konumdaki polarizörlerin ışığı engellemesi, kutuplanmanın en temel görüntüsüdür. İlginç olarak, çapraz iki camın arasına yaklaşık 45 derecelik eğimle üçüncüyü sokarsan (üç camın varsa deneyebilirsin) engellenen ışığın bir kısmı yeniden geçer.'],
        ['img', {
          src: '/img/learn/polarization-tr.svg',
          alt: 'Şekil: Solda ışık her yönde titreşiyor. Dikey bir polarizörden sonra yalnızca aşağı yukarı titreşen ışık kalıyor. Bu ışığın neredeyse hiçbiri yatay bir polarizörden geçemiyor; bu yüzden çapraz duran iki polarizör karanlık görünüyor.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Polarize güneş gözlükleri parlamayı nasıl azaltır?'],
        ['p', 'Su ya da ıslak yol gibi düzgün bir yüzeyden yansıyan ışık, o yüzeye paralel titreşen çok ışık içerir. Polarize güneş gözlükleri bu yönü engelleyecek şekilde yapılır; bu yüzden yansıyan parlamayı azaltır ve diğer ışığın büyük bölümünü bırakır. Balık tutarken, araba sürerken ve kayak yaparken sevilmelerinin nedeni budur. Bu, bir aynada olan <a href="/tr/learn/reflection/">yansıma</a> ile aynı türdendir.'],

        ['h2', 'Kutuplanma nerelerde kullanılır?'],
        ['ul', [
          '<strong>LCD ekranlar</strong>: birçok telefon ve bilgisayar ekranındaki sıvı kristaller, parlaklığı ayarlamak için ışığın titreşim yönünü polarizörler arasında döndürür.',
          '<strong>3D sinema gözlükleri</strong>: her gözün önündeki farklı bir polarizör, her göze farklı bir görüntü gönderir.',
          '<strong>Kamera polarizör filtreleri</strong>: su ve camdan gelen yansımaları azaltmak ve gökyüzünü koyulaştırmak için merceğin önüne takılır.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'A Driven’ın ışık bulmacası PRISM’in 7. bölümü “Polarization” (kutuplanma), <strong>polarizörü</strong> getirir. İki konumu vardır, dikey çizgiler ve yatay çizgiler; dokunmak ikisi arasında geçiş yapar. Gövdesinde çizgiler olan bir ışık kaynağı, zaten tek yönde titreşen ışık yayar. Bir polarizör yalnızca kendi çizgileriyle aynı yönde titreşen ışığı geçirir; çapraz çizgilerle karşılaşan ışık orada kaybolur. Aynalar ve ışın bölücüler titreşim yönüne dokunmaz. İlke kartındaki sahnede çizgili bir kaynaktan çıkan mavi ışık yatay bir polarizör tarafından engellenir ve kristal karanlık kalır. Sonra polarizör dikeye çevrilir, ışık geçer ve kristal yanar.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'PRISM 7. bölümün, “Polarization” (kutuplanma) ilke kartı; yazılar oyundaki gibi İngilizce. Soldaki tahtada, dokunmadan önce, dikey çizgili bir ışık kaynağı mavi ışık gönderiyor ama yatay bir polarizör onu engelliyor ve mavi kristal karanlık kalıyor. Sağdaki tahtada, dokunduktan sonra polarizör dikey çizgilere dönmüş, mavi ışık geçiyor ve mavi kristal yanıyor. Altta gerçek kutuplanmanın açıklaması ve oyun kuralı var.',
          w: 680,
          h: 1144,
        }],
        ['p', '7. bölüm tahtaları polarizörleri <a href="/tr/learn/reflection/">aynalar</a> ve <a href="/tr/learn/beam-splitter/">yarı geçirgen aynalar (ışın bölücüler)</a> ile birlikte kullanır. 7. bölümün her tahtasında çizgili bir ışık kaynağı vardır ve birçok tahtada bir ışını bölüp her kolu, bir kristali yakmak için çizgileri uyan bir polarizörden geçirirsin. Sınıfta, herhangi bir şeye dokunmadan önce öğrencilere ışığın nerede engelleneceğini sor. 7. bölüm tahtaları <a href="/tr/daily/">günün bulmacası</a>nda “zor” bulmaca olarak da çıkar.'],
        ['note', 'Oyun kutuplanmayı tamamen kopyalamaz. Gerçek bir polarizör eğik açılarda da çalışır ama oyundaki polarizörlerin yalnızca iki konumu vardır. Işık da geçerken parlaklığını korur.'],
      ],
      check: [
        {
          q: 'Üst üste konan iki polarize camdan birini çevirirken neden kararan açılar vardır?',
          a: 'İki cam aynı yöne baktığında ışık geçer. İki cam arasında 90 derece fark olduğunda, birinci camdan çıkan ışık yalnızca tek yönde titreşir ve ikinci cam yalnızca buna dik titreşen ışığı geçirir.',
        },
        {
          q: 'Polarize güneş gözlükleri sudan yansıyan parlamayı neden azaltır?',
          a: 'Düzgün bir yüzeyden yansıyan ışık, o yüzeye paralel titreşen çok ışık içerir ve gözlükler bu yönü engeller.',
        },
        {
          q: 'PRISM 7. bölümde, ışığı engelleyen yatay çizgili bir polarizörden ışığı nasıl geçirirsin?',
          a: 'Polarizöre dokunup çizgileri ışık kaynağındaki çizgilerle aynı olacak şekilde çevir. Çizgiler uyunca ışık geçer.',
        },
      ],
      differs: [
        'Gerçek bir polarizör herhangi bir açıya çevrilip ışığın bir kısmını geçirebilir ama oyundaki polarizörlerin yalnızca iki konumu vardır: dikey ve yatay.',
        'Gerçek kutuplanmamış ışık bir polarizörden sonra yaklaşık yarı parlaklıkta çıkar. Oyunda ışık geçerken parlaklığını korur.',
        'Oyunda uyan çizgiler her şeyi geçirir, çapraz çizgiler her şeyi engeller. Gerçekte, çapraz iki polarizörün arasına eğik üçüncüyü sokmak ışığı yeniden geçirir ve oyunda böyle bir durum yoktur.',
      ],
    },

    'zh-Hant': {
      title: '偏振',
      seoTitle: '光的偏振：偏光太陽眼鏡為什麼能減少刺眼的反光 | PRISM',
      subtitle: 'PRISM 第 7 章「偏振」',
      desc: '偏光太陽眼鏡是怎麼減少水面反光的刺眼感？透過兩副眼鏡疊著轉的實驗、手機螢幕，以及光線謎題 PRISM 第 7 章，認識把光過濾成只朝一個方向振動的偏振。',
      definition: '偏振是指光只朝一個方向振動的狀態。陽光會朝各個方向振動，而偏光片只讓朝某個方向振動的光通過，使光變成偏振光。',
      level: '國小高年級到國中',
      minutes: '15 分鐘',
      materials: '偏光太陽眼鏡（用兩片鏡片，或兩副太陽眼鏡）、手機或電腦螢幕、玻璃杯和水或托盤、明亮的燈。',
      curriculum: '這一頁和臺灣 108 課綱自然科學領域（國小・國中）的「光與影像」、「光的反射與折射」等主題只有一般性的關聯，並沒有直接談偏振的學習內容，所以可以當作延伸活動。先看過作為基礎的光的反射，會很有幫助。',
      body: [
        ['h2', '小實驗'],
        ['p', '有了偏光太陽眼鏡，就能用眼睛確認光是朝哪個方向振動。只要有兩片偏光鏡片（兩副太陽眼鏡，或一副加上一小片偏光膜）和手機螢幕就夠了。不是偏光的一般太陽眼鏡，做不出這個實驗。'],
        ['ol', [
          '把一片鏡片放在明亮的燈前，從鏡片看過去。燈看起來稍微暗一點。',
          '把兩片鏡片疊在一起看同一盞燈，慢慢轉動其中一片。轉著轉著會變亮又變暗，從最亮的位置轉 90 度，會變得最暗。轉一圈，這樣的位置會出現兩次。',
          '這次用一片鏡片看手機或電腦螢幕。慢慢轉動鏡片，可能會有螢幕變暗或消失的位置。依螢幕和鏡片種類不同，也可能看不出來，如果不行，就把手機橫放、直放轉轉看。',
          '看著盛了水的托盤或光滑地面上反射的燈光，以較低的角度斜著看，並轉動鏡片。從正上方往下看就不太容易成功。觀察看看有沒有燈光最模糊的位置。',
        ]],
        ['note', '<strong>安全</strong>：不要用鏡片直接看太陽。偏光鏡片也無法保護你直視太陽。明亮的燈也不要盯著看太久，只要瞄一下就好。玻璃杯請小心，不要打破。'],

        ['h2', '發生了什麼事'],
        ['p', '光是一邊前進，一邊朝和前進方向垂直的方向振動。陽光或燈泡的光，混合了朝各種方向振動的光。<strong>偏光片</strong>有固定的透光方向，只讓朝那個方向振動的光通過。這樣被過濾成只朝一個方向振動的光，稱為<strong>偏振光</strong>。沒有偏振的光通過偏光片後，亮度大約會剩下一半。'],
        ['p', '轉動第二片鏡片時，兩片鏡片的方向相同，光就直接通過；錯開 90 度，通過第一片鏡片的光幾乎全被第二片擋住。方向交錯的兩片偏光片會擋住光，這是偏振最基本的樣子。有趣的是，如果在交錯的兩片之間再夾入一片傾斜約 45 度的偏光片，原本被擋住的光又會有一點通過（有三片鏡片的話可以試試看）。'],
        ['img', {
          src: '/img/learn/polarization-zh-Hant.svg',
          alt: '圖：左邊的光朝各個方向振動。通過垂直的偏光片後，只剩下朝垂直方向振動的光。那道光幾乎無法通過水平的偏光片，所以兩片交錯疊在一起時看起來是暗的。',
          w: 640,
          h: 310,
        }],
        ['h3', '偏光太陽眼鏡是怎麼減少刺眼的'],
        ['p', '從水面或濕路面這類光滑表面反射出來的光，有很多是朝著和那個表面平行的方向振動。偏光太陽眼鏡就是設計來擋住那個方向的光，所以能減少反射造成的刺眼，同時保留許多其他的光。因此常用在釣魚、開車和滑雪。這和鏡子上發生的是同樣的<a href="/zh-Hant/learn/reflection/">反射</a>現象。'],

        ['h2', '偏振用在哪裡'],
        ['ul', [
          '<strong>液晶螢幕（LCD）</strong>：許多手機和電腦螢幕的液晶，在偏光片之間改變光的振動方向來調整亮度。',
          '<strong>3D 電影眼鏡</strong>：兩隻眼睛前面放不同的偏光片，讓每隻眼睛看到不同的影像。',
          '<strong>相機偏光濾鏡</strong>：裝在鏡頭前，可以減少水面和玻璃的反光，讓天空拍起來更深。',
        ]],

        ['h2', '遊戲裡的場景'],
        ['p', 'A Driven 的光線謎題 PRISM 的第 7 章「偏振」裡會出現<strong>偏光片</strong>。偏光片有直紋和橫紋兩種姿勢，點一下就會互相切換。機身上刻有紋路的光源，一開始就發出朝某一個方向振動的光。偏光片只讓和自己紋路方向相同振動的光通過，碰到紋路交錯的偏光片，光就在那裡消失。鏡子和半透鏡不會改變光的振動方向。原理卡的場景中，刻有紋路的光源發出的藍光被橫紋偏光片擋住，水晶是熄滅的；把偏光片轉成直紋後，光通過，水晶就亮了。'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'PRISM 第 7 章「Polarization」（偏振）的原理卡，文字和遊戲裡一樣是英文。左邊「點一下之前」的棋盤上，刻有直紋的光源發出藍光，但被橫紋偏光片擋住，藍色水晶是熄滅的。右邊「點一下之後」的棋盤上，偏光片轉成直紋，藍光通過，藍色水晶亮了起來。下方是真實偏振和遊戲規則的說明。',
          w: 680,
          h: 1144,
        }],
        ['p', '第 7 章的關卡除了偏光片，還會用到<a href="/zh-Hant/learn/reflection/">鏡子</a>和<a href="/zh-Hant/learn/beam-splitter/">半透鏡（分光鏡）</a>。第 7 章的每一關都有刻著紋路的光源，許多關卡要先把光束分開，再讓每一條分支經過紋路相符的偏光片，水晶才會亮。上課時，請學生在點下去之前，先說說看：「這道光現在會被哪一片偏光片擋住？」第 7 章的關卡也會出現在<a href="/zh-Hant/daily/">每日謎題</a>的「困難」中。'],
        ['note', '遊戲並沒有完整重現偏振。真實的偏光片斜著轉也能使用，但遊戲裡的偏光片只有兩種姿勢。另外，在遊戲裡光通過之後亮度不變。'],
      ],
      check: [
        {
          q: '把兩片偏光鏡片疊在一起，轉動其中一片，為什麼會出現變暗的位置？',
          a: '兩片鏡片方向相同時光會通過；錯開 90 度時，通過第一片鏡片的光只朝一個方向振動，而第二片只讓與它垂直方向的光通過。',
        },
        {
          q: '偏光太陽眼鏡為什麼能減少水面反射的刺眼？',
          a: '從光滑表面反射出來的光，有很多是朝著和那個表面平行的方向振動，而太陽眼鏡會擋住那個方向的光。',
        },
        {
          q: '在 PRISM 第 7 章，要讓被橫紋偏光片擋住的光通過，該怎麼做？',
          a: '點一下偏光片轉動它，讓光源上刻的紋路和偏光片的紋路相同。紋路相同，光就會通過。',
        },
      ],
      differs: [
        '真實的偏光片可以斜著轉，讓光只通過一部分，但遊戲裡的偏光片只有直紋和橫紋兩種姿勢。',
        '實際上，沒有偏振的光通過偏光片後，大約會暗到一半。在遊戲裡，光通過之後亮度不變。',
        '在遊戲裡，相同的紋路全部通過，交錯的紋路全部擋住。實際上，在交錯的兩片之間斜著夾進一片，光又會通過，但遊戲裡沒有這種情況。',
      ],
    },

    th: {
      title: 'โพลาไรเซชัน',
      seoTitle: 'โพลาไรเซชันของแสง: ทำไมแว่นกันแดดโพลาไรซ์จึงลดแสงจ้าได้ | PRISM',
      subtitle: 'PRISM บทที่ 7 “Polarization” (โพลาไรเซชัน)',
      desc: 'แว่นกันแดดโพลาไรซ์ลดแสงจ้าที่สะท้อนจากผิวน้ำได้อย่างไร เรียนรู้โพลาไรเซชันซึ่งกรองแสงให้สั่นในทิศทางเดียว ผ่านการทดลองซ้อนแว่นแล้วหมุน หน้าจอโทรศัพท์ และบทที่ 7 ของเกมปริศนาแสง PRISM',
      definition: 'โพลาไรเซชันคือสภาพที่แสงสั่นในทิศทางเดียว แสงอาทิตย์สั่นในทุกทิศทาง แต่แผ่นโพลาไรซ์ยอมให้ผ่านเฉพาะแสงที่สั่นในทิศทางหนึ่ง ทำให้แสงกลายเป็นแสงโพลาไรซ์',
      level: 'ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น',
      minutes: '15 นาที',
      materials: 'แว่นกันแดดโพลาไรซ์ (ใช้เลนส์สองชิ้น หรือแว่นกันแดดสองอัน) หน้าจอโทรศัพท์หรือคอมพิวเตอร์ แก้วน้ำใสกับน้ำ หรือถาด และหลอดไฟสว่าง',
      curriculum: 'หน้านี้เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง เพียงในระดับทั่วไป เพราะไม่มีเนื้อหาที่พูดถึงโพลาไรเซชันโดยตรง จึงใช้เป็นกิจกรรมต่อยอดได้ การดูเรื่องการสะท้อนของแสงซึ่งเป็นพื้นฐานก่อนจะช่วยได้มาก',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ถ้ามีแว่นกันแดดโพลาไรซ์ จะมองเห็นด้วยตาได้ว่าแสงสั่นไปในทิศทางใด ใช้เพียงเลนส์โพลาไรซ์สองชิ้น (แว่นกันแดดสองอัน หรือหนึ่งอันกับแผ่นฟิล์มโพลาไรซ์ชิ้นเล็ก) และหน้าจอโทรศัพท์ก็พอ แว่นกันแดดธรรมดาที่ไม่ใช่แบบโพลาไรซ์ทำการทดลองนี้ไม่ได้'],
        ['ol', [
          'วางเลนส์หนึ่งชิ้นไว้หน้าหลอดไฟสว่างแล้วมองผ่าน หลอดไฟจะดูมืดลงเล็กน้อย',
          'ซ้อนเลนส์สองชิ้นแล้วมองหลอดไฟดวงเดิม พร้อมกับค่อย ๆ หมุนเลนส์ชิ้นหนึ่ง เมื่อหมุนไปจะสว่างขึ้นแล้วมืดลง และมืดที่สุดเมื่อหมุนจากตำแหน่งที่สว่างที่สุดไป 90 องศา หมุนครบหนึ่งรอบจะมีตำแหน่งแบบนี้สองครั้ง',
          'คราวนี้ใช้เลนส์หนึ่งชิ้นมองหน้าจอโทรศัพท์หรือคอมพิวเตอร์ ค่อย ๆ หมุนเลนส์ อาจมีตำแหน่งที่หน้าจอมืดลงหรือหายไป ขึ้นอยู่กับชนิดของหน้าจอและเลนส์ อาจมองไม่เห็นผลก็ได้ ถ้าไม่เป็นเช่นนั้นให้ลองหมุนโทรศัพท์เป็นแนวนอนและแนวตั้ง',
          'มองแสงไฟที่สะท้อนบนถาดใส่น้ำหรือพื้นเรียบจากมุมต่ำแบบเฉียง ๆ แล้วลองหมุนเลนส์ ถ้ามองจากด้านบนตรง ๆ จะไม่ค่อยได้ผล ดูว่ามีตำแหน่งที่แสงไฟจางที่สุดหรือไม่',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามมองดวงอาทิตย์ผ่านเลนส์ แม้เป็นเลนส์โพลาไรซ์ก็ไม่ช่วยให้มองดวงอาทิตย์ตรง ๆ ได้อย่างปลอดภัย หลอดไฟสว่างก็อย่าจ้องนาน ให้เหลือบมองชั่วครู่เท่านั้น แก้วน้ำควรระวังไม่ให้แตก'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แสงเคลื่อนที่ไปพร้อมกับสั่นในทิศทางตั้งฉากกับทิศทางที่เคลื่อนที่ แสงอาทิตย์หรือแสงจากหลอดไฟมีแสงที่สั่นในทุกทิศทางผสมกันอยู่ <strong>แผ่นโพลาไรซ์</strong>มีทิศทางที่ยอมให้ผ่านกำหนดไว้ จึงยอมให้ผ่านเฉพาะแสงที่สั่นในทิศทางนั้น แสงที่ถูกกรองให้สั่นในทิศทางเดียวเช่นนี้เรียกว่า<strong>แสงโพลาไรซ์</strong> เมื่อแสงที่ยังไม่โพลาไรซ์ผ่านแผ่นโพลาไรซ์ ความสว่างจะเหลือประมาณครึ่งหนึ่ง'],
        ['p', 'เมื่อหมุนเลนส์ชิ้นที่สอง ถ้าทิศทางของเลนส์ทั้งสองตรงกัน แสงจะผ่านไปได้ตามเดิม แต่ถ้าเยื้องกัน 90 องศา แสงที่ผ่านเลนส์ชิ้นแรกมาจะถูกเลนส์ชิ้นที่สองกั้นไว้เกือบหมด แผ่นโพลาไรซ์สองแผ่นที่ทิศทางไขว้กันกั้นแสงได้ คือรูปแบบพื้นฐานที่สุดของโพลาไรเซชัน ที่น่าสนใจคือ ถ้าสอดแผ่นโพลาไรซ์อีกแผ่นที่เอียงประมาณ 45 องศาไว้ระหว่างสองแผ่นที่ไขว้กัน แสงที่เคยถูกกั้นไว้จะผ่านได้อีกเล็กน้อย (ถ้ามีเลนส์สามชิ้นลองทำดูได้)'],
        ['img', {
          src: '/img/learn/polarization-th.svg',
          alt: 'ภาพ: แสงทางซ้ายสั่นในทุกทิศทาง เมื่อผ่านแผ่นโพลาไรซ์แนวตั้งจะเหลือแต่แสงที่สั่นในแนวตั้ง แสงนั้นแทบผ่านแผ่นโพลาไรซ์แนวนอนไม่ได้ เมื่อซ้อนสองแผ่นให้ไขว้กันจึงดูมืด',
          w: 640,
          h: 310,
        }],
        ['h3', 'แว่นกันแดดโพลาไรซ์ลดแสงจ้าได้อย่างไร'],
        ['p', 'แสงที่สะท้อนจากพื้นผิวเรียบ เช่น ผิวน้ำหรือถนนเปียก มีแสงที่สั่นในทิศทางขนานกับพื้นผิวนั้นมาก แว่นกันแดดโพลาไรซ์ทำมาให้กั้นแสงในทิศทางนั้น จึงลดแสงจ้าที่สะท้อนมาได้ ขณะที่แสงอื่นยังเหลืออยู่มาก จึงนิยมใช้ในการตกปลา ขับรถ และเล่นสกี นี่เป็นปรากฏการณ์<a href="/th/learn/reflection/">การสะท้อน</a>เช่นเดียวกับที่เกิดกับกระจก'],

        ['h2', 'โพลาไรเซชันนำไปใช้ที่ไหน'],
        ['ul', [
          '<strong>จอผลึกเหลว (LCD)</strong>: ผลึกเหลวในหน้าจอโทรศัพท์และคอมพิวเตอร์จำนวนมากเปลี่ยนทิศทางการสั่นของแสงระหว่างแผ่นโพลาไรซ์เพื่อควบคุมความสว่าง',
          '<strong>แว่นดูหนัง 3 มิติ</strong>: ใช้แผ่นโพลาไรซ์ต่างชนิดกันครอบตาแต่ละข้าง เพื่อให้ตาแต่ละข้างเห็นภาพต่างกัน',
          '<strong>ฟิลเตอร์โพลาไรซ์สำหรับกล้อง</strong>: ติดหน้าเลนส์เพื่อลดแสงสะท้อนจากน้ำและกระจก และทำให้ท้องฟ้าในภาพเข้มขึ้น',
        ]],

        ['h2', 'ฉากในเกม'],
        ['p', 'ในบทที่ 7 “Polarization” (โพลาไรเซชัน) ของเกมปริศนาแสง PRISM จาก A Driven มี<strong>แผ่นโพลาไรซ์</strong>ปรากฏขึ้น แผ่นโพลาไรซ์มีสองท่า คือลายแนวตั้งและลายแนวนอน และเมื่อแตะจะสลับกัน แหล่งกำเนิดแสงที่มีลายสลักอยู่บนตัวเครื่องปล่อยแสงที่สั่นในทิศทางเดียวตั้งแต่ต้น แผ่นโพลาไรซ์ยอมให้ผ่านเฉพาะแสงที่สั่นในทิศทางเดียวกับลายของตัวเอง ส่วนแสงที่ไปถึงลายที่ไขว้กันจะหายไปตรงนั้น กระจกและกระจกกึ่งสะท้อนไม่เปลี่ยนทิศทางการสั่นของแสง ในฉากบนการ์ดอธิบายหลักการ แสงสีน้ำเงินจากแหล่งกำเนิดแสงที่มีลายถูกแผ่นโพลาไรซ์ลายแนวนอนกั้นไว้ คริสตัลจึงดับ แต่เมื่อหมุนแผ่นโพลาไรซ์เป็นลายแนวตั้ง แสงผ่านไปได้และคริสตัลก็ติด'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'การ์ดอธิบายหลักการของ PRISM บทที่ 7 “Polarization” (โพลาไรเซชัน) ข้อความบนการ์ดเป็นภาษาอังกฤษเหมือนในเกม บนกระดานทางซ้ายก่อนแตะ แหล่งกำเนิดแสงที่มีลายแนวตั้งปล่อยแสงสีน้ำเงิน แต่ถูกแผ่นโพลาไรซ์ลายแนวนอนกั้นไว้ คริสตัลสีน้ำเงินจึงดับ บนกระดานทางขวาหลังแตะ แผ่นโพลาไรซ์หมุนเป็นลายแนวตั้ง แสงสีน้ำเงินจึงผ่านไปได้และคริสตัลสีน้ำเงินติด ด้านล่างมีคำอธิบายเรื่องโพลาไรเซชันจริงและกติกาของเกม',
          w: 680,
          h: 1144,
        }],
        ['p', 'กระดานของบทที่ 7 ใช้ทั้งแผ่นโพลาไรซ์ <a href="/th/learn/reflection/">กระจก</a>และ<a href="/th/learn/beam-splitter/">กระจกกึ่งสะท้อน (ตัวแยกลำแสง)</a> ทุกกระดานในบทที่ 7 มีแหล่งกำเนิดแสงที่มีลาย และหลายกระดานต้องแบ่งลำแสงก่อน แล้วให้แต่ละแขนงผ่านแผ่นโพลาไรซ์ที่ลายตรงกัน คริสตัลจึงจะติด ในห้องเรียน ลองให้นักเรียนบอกก่อนแตะว่า “แสงนี้ตอนนี้จะถูกแผ่นโพลาไรซ์แผ่นไหนกั้นไว้” กระดานบทที่ 7 ยังปรากฏในระดับ “ยาก” ของ<a href="/th/daily/">ปริศนาประจำวัน</a>ด้วย'],
        ['note', 'เกมไม่ได้จำลองโพลาไรเซชันได้ครบถ้วน แผ่นโพลาไรซ์จริงหมุนเอียงเท่าไรก็ใช้ได้ แต่แผ่นโพลาไรซ์ในเกมมีเพียงสองท่า และในเกมเมื่อแสงผ่านไปแล้วความสว่างยังเท่าเดิม'],
      ],
      check: [
        {
          q: 'ถ้าซ้อนเลนส์โพลาไรซ์สองชิ้นแล้วหมุนชิ้นหนึ่ง ทำไมจึงมีตำแหน่งที่มืดลง',
          a: 'ถ้าทิศทางของเลนส์สองชิ้นตรงกัน แสงจะผ่านไปได้ แต่ถ้าเยื้องกัน 90 องศา แสงที่ผ่านเลนส์ชิ้นแรกมาสั่นในทิศทางเดียว ส่วนเลนส์ชิ้นที่สองยอมให้ผ่านเฉพาะแสงในทิศทางที่ตั้งฉากกับนั้น',
        },
        {
          q: 'ทำไมแว่นกันแดดโพลาไรซ์จึงลดแสงจ้าที่สะท้อนจากผิวน้ำได้',
          a: 'แสงที่สะท้อนจากพื้นผิวเรียบมีแสงที่สั่นในทิศทางขนานกับพื้นผิวนั้นมาก และแว่นกันแดดกั้นแสงในทิศทางนั้นไว้',
        },
        {
          q: 'ใน PRISM บทที่ 7 ถ้าจะให้แสงที่ถูกแผ่นโพลาไรซ์ลายแนวนอนกั้นไว้ผ่านไปได้ ต้องทำอย่างไร',
          a: 'แตะแผ่นโพลาไรซ์เพื่อหมุนให้ลายที่สลักบนแหล่งกำเนิดแสงกับลายของแผ่นโพลาไรซ์เป็นลายเดียวกัน เมื่อลายตรงกันแสงจะผ่านไปได้',
        },
      ],
      differs: [
        'แผ่นโพลาไรซ์จริงหมุนเอียงเท่าไรก็ได้เพื่อให้แสงผ่านบางส่วน แต่แผ่นโพลาไรซ์ในเกมมีเพียงสองท่า คือแนวตั้งและแนวนอน',
        'ในความเป็นจริง เมื่อแสงที่ยังไม่โพลาไรซ์ผ่านแผ่นโพลาไรซ์ จะมืดลงเหลือประมาณครึ่งหนึ่ง ในเกมเมื่อแสงผ่านไปแล้วความสว่างยังเท่าเดิม',
        'ในเกม ลายเดียวกันผ่านได้หมดและลายที่ไขว้กันถูกกั้นหมด ในความเป็นจริง ถ้าสอดแผ่นหนึ่งแบบเอียงไว้ระหว่างสองแผ่นที่ไขว้กัน แสงจะผ่านได้อีก แต่ในเกมไม่มีกรณีเช่นนี้',
      ],
    },

    ru: {
      title: 'Поляризация',
      seoTitle: 'Поляризация света: почему поляризационные очки уменьшают блики | PRISM',
      subtitle: 'PRISM, глава 7 «Polarization» («Поляризация»)',
      desc: 'Как поляризационные солнцезащитные очки уменьшают слепящие блики от воды? Поляризацию – отбор света, колеблющегося только в одном направлении, – можно изучить в опыте с двумя вращающимися очками, на экране телефона и в главе 7 головоломки со светом PRISM.',
      definition: 'Поляризация – это состояние света, при котором он колеблется только в одном направлении. Солнечный свет колеблется во всех направлениях, а поляризатор пропускает только свет, колеблющийся в одном направлении, и тем самым поляризует свет.',
      level: 'от 5–6 классов начальной школы до основной школы',
      minutes: '15 минут',
      materials: 'Поляризационные солнцезащитные очки (две линзы или двое очков), экран телефона или компьютера, стеклянный стакан с водой или поднос, яркая лампа.',
      curriculum: 'Страница лишь в общем смысле связана с ФГОС: окружающий мир в начальной школе, физика в 8 классе – раздел «Световые явления». Тему поляризации непосредственно эти требования не называют, поэтому материал можно использовать как дополнительное задание. Полезно сначала разобрать отражение света, на котором всё основано.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'С поляризационными солнцезащитными очками можно увидеть глазами, в каком направлении колеблется свет. Нужны всего две поляризационные линзы (двое очков или одни очки и кусочек поляризационной плёнки) и экран телефона. Обычные солнцезащитные очки, не поляризационные, для этого опыта не подходят.'],
        ['ol', [
          'Поставьте одну линзу перед яркой лампой и посмотрите сквозь неё. Лампа покажется немного темнее.',
          'Сложите две линзы и смотрите на ту же лампу, медленно поворачивая одну из них. При повороте станет то светлее, то темнее, а темнее всего будет при повороте на 90 градусов от самого светлого положения. За один полный оборот такие положения встречаются дважды.',
          'Теперь посмотрите одной линзой на экран телефона или компьютера. Медленно поворачивайте линзу: возможны положения, в которых экран темнеет или пропадает. В зависимости от экрана и линзы эффекта может и не быть; если не получается, поворачивайте телефон горизонтально и вертикально.',
          'Смотрите на отражение лампы на подносе с водой или на гладком полу под небольшим углом, наискосок, и поворачивайте линзу. Если смотреть строго сверху, получится плохо. Проверьте, есть ли положение, в котором отражение лампы бледнеет сильнее всего.',
        ]],
        ['note', '<strong>Безопасность</strong>: не смотрите на Солнце через линзы. Поляризационные линзы тоже не позволяют безопасно смотреть прямо на Солнце. Не смотрите долго и на яркую лампу, только мельком. Обращайтесь со стеклянным стаканом осторожно, чтобы не разбить.'],

        ['h2', 'Что произошло'],
        ['p', 'Свет распространяется, колеблясь перпендикулярно направлению движения. В солнечном свете и в свете лампы смешаны лучи, колеблющиеся во всех направлениях. У <strong>поляризатора</strong> есть определённое направление пропускания, и он пропускает только свет, колеблющийся в этом направлении. Свет, отфильтрованный так, чтобы он колебался только в одном направлении, называют <strong>поляризованным светом</strong>. Когда неполяризованный свет проходит через поляризатор, его яркость становится примерно вдвое меньше.'],
        ['p', 'Когда вы поворачиваете вторую линзу, при одинаковом направлении двух линз свет проходит как есть, а при сдвиге на 90 градусов свет, прошедший первую линзу, почти полностью задерживается второй. То, что два поляризатора со скрещенными направлениями задерживают свет, – самое основное проявление поляризации. Интересно, что если между двумя скрещенными поляризаторами вставить ещё один, наклонённый примерно на 45 градусов, то задержанный свет снова немного проходит (если есть три линзы, это можно проверить).'],
        ['img', {
          src: '/img/learn/polarization-ru.svg',
          alt: 'Рисунок: свет слева колеблется во всех направлениях. После вертикального поляризатора остаётся свет, колеблющийся только вертикально. Этот свет почти не проходит через горизонтальный поляризатор, поэтому два скрещенных поляризатора выглядят тёмными.',
          w: 640,
          h: 310,
        }],
        ['h3', 'Как поляризационные очки уменьшают блики'],
        ['p', 'В свете, отражённом от гладкой поверхности, например от воды или мокрой дороги, много света, колеблющегося параллельно этой поверхности. Поляризационные очки сделаны так, чтобы задерживать свет этого направления, поэтому слепящие блики уменьшаются, а остальной свет в основном остаётся. Поэтому их часто используют на рыбалке, за рулём и при катании на лыжах. Это то же явление <a href="/ru/learn/reflection/">отражения</a>, что и на зеркале.'],

        ['h2', 'Где применяется поляризация'],
        ['ul', [
          '<strong>Жидкокристаллические экраны (ЖК-экраны)</strong>: жидкие кристаллы во многих экранах телефонов и компьютеров меняют направление колебаний света между поляризаторами и так управляют яркостью.',
          '<strong>Очки для 3D-кино</strong>: перед каждым глазом стоят разные поляризаторы, поэтому каждый глаз видит своё изображение.',
          '<strong>Поляризационный фильтр для фотоаппарата</strong>: его ставят перед объективом, чтобы уменьшить блики от воды и стекла и сделать небо на снимке темнее.',
        ]],

        ['h2', 'Сцена из игры'],
        ['p', 'В главе 7 «Polarization» («Поляризация») головоломки со светом PRISM от A Driven появляются <strong>поляризаторы</strong>. У поляризатора два положения – с вертикальным рисунком и с горизонтальным, и при нажатии они переключаются. Источник света с рисунком на корпусе с самого начала испускает свет, колеблющийся в одном направлении. Поляризатор пропускает только свет, колеблющийся в том же направлении, что и его рисунок, а свет, пришедший на скрещенный рисунок, там исчезает. Зеркала и полупрозрачные зеркала направление колебаний света не меняют. В сцене на карточке с принципом синий свет от источника с рисунком задерживается поляризатором с горизонтальным рисунком, и кристалл не горит; когда поляризатор поворачивают в положение с вертикальным рисунком, свет проходит и кристалл загорается.'],
        ['img', {
          src: '/img/optics/en-ch7.webp',
          alt: 'Карточка с принципом главы 7 PRISM «Polarization» («Поляризация»); надписи на ней английские, как в игре. На левом поле, до нажатия, источник света с вертикальным рисунком испускает синий свет, но его задерживает поляризатор с горизонтальным рисунком, и синий кристалл не горит. На правом поле, после нажатия, поляризатор повёрнут в положение с вертикальным рисунком, синий свет проходит, и синий кристалл загорается. Внизу – объяснение настоящей поляризации и правило игры.',
          w: 680,
          h: 1144,
        }],
        ['p', 'На полях главы 7 вместе с поляризаторами используются <a href="/ru/learn/reflection/">зеркала</a> и <a href="/ru/learn/beam-splitter/">полупрозрачные зеркала (светоделители)</a>. На каждом поле главы 7 есть источник света с рисунком, а на многих полях нужно сначала разделить луч, а затем пропустить каждую ветвь через поляризатор с подходящим рисунком, чтобы кристалл загорелся. На уроке попросите учеников, прежде чем нажимать, сказать: «На каком поляризаторе этот луч задержится сейчас?» Поля главы 7 встречаются и в «сложных» уровнях <a href="/ru/daily/">головоломки дня</a>.'],
        ['note', 'Игра воспроизводит поляризацию не полностью. Настоящий поляризатор работает и при наклонном повороте, а у поляризаторов в игре только два положения. Кроме того, в игре яркость света после прохождения не меняется.'],
      ],
      check: [
        {
          q: 'Почему при повороте одной из двух сложенных поляризационных линз появляются положения, в которых темнее?',
          a: 'Если направления двух линз совпадают, свет проходит, а при сдвиге на 90 градусов свет, прошедший первую линзу, колеблется только в одном направлении, тогда как вторая линза пропускает только свет перпендикулярного ему направления.',
        },
        {
          q: 'Почему поляризационные очки уменьшают блики от воды?',
          a: 'В свете, отражённом от гладкой поверхности, много света, колеблющегося параллельно этой поверхности, а очки задерживают свет этого направления.',
        },
        {
          q: 'Что нужно сделать в главе 7 PRISM, чтобы свет, задержанный поляризатором с горизонтальным рисунком, прошёл?',
          a: 'Нажать на поляризатор и повернуть его так, чтобы рисунок на источнике света и рисунок поляризатора совпали. Если рисунки совпадают, свет проходит.',
        },
      ],
      differs: [
        'Настоящий поляризатор можно повернуть наискосок, и он пропустит лишь часть света, а у поляризаторов в игре только два положения – вертикальное и горизонтальное.',
        'В реальности неполяризованный свет после поляризатора становится примерно вдвое темнее. В игре яркость света после прохождения не меняется.',
        'В игре одинаковые рисунки пропускают весь свет, а скрещенные задерживают весь. В реальности, если между двумя скрещенными поляризаторами вставить третий наискосок, свет снова проходит, но в игре такого случая нет.',
      ],
    },
  },
};
