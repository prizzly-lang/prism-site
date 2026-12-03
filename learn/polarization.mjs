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
 */
export default {
  slug: 'polarization',
  order: 7,
  chapter: 7,
  date: '2026-12-02',
  updated: '2026-12-03',
  langs: ['ko', 'en'],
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
  },
};
