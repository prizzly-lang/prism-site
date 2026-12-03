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
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인(LOMLOE 초등·ESO)·프랑스(cycle 3·4, seconde)에서도
 *   편광을 직접 다루는 내용을 확인하지 못해 「심화」로 썼다. 게임이 두 언어를 지원하지 않아 원리 카드는 영어판(en-ch7),
 *   원리 그림은 polarization-es/-fr.svg.
 */
export default {
  slug: 'polarization',
  order: 7,
  chapter: 7,
  date: '2026-12-02',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'es', 'fr'],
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
  },
};
