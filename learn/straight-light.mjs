/**
 * 개념 페이지 8 「빛의 직진과 그림자」(`/learn/straight-light/`)의 한·영 문구. 게임에 챕터가 없는
 * 교과 개념(OPTICS-SITE.md 3절 「게임에 없지만 교과에 있는 개념」)의 첫 페이지다. 틀은 다른 개념
 * 페이지와 같고, 게임 챕터 이름은 없어서 `chapter: null`이다.
 *
 * ## 게임과 닿는 곳 (prism 저장소, v1.6 브랜치)
 * - `src/engine/beam.ts`: 빛은 칸을 따라 한 방향으로 곧게 나아가고, 조각(거울·반투명 거울·프리즘 등)을
 *   만나기 전까지 방향이 바뀌지 않는다. 벽·결정·광원에 닿으면 흡수되어 끝난다.
 * - 게임에는 그림자가 없다. 벽 뒤가 어두워지는 것이 아니라, 빛이 거기서 끝날 뿐이다.
 *   게임이 그림자를 다룬다고 쓰지 않는다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 균일한 매질(공기)에서 빛은 직진한다. 불투명한 물체가 가로막으면 그 뒤에 빛이 닿지 않는 어두운 영역이
 *   생긴다(그림자). 점광원에 가까운 작은 광원은 경계가 또렷한 그림자를, 큰 광원은 가장자리가 흐린 그림자
 *   (본그림자와 반그림자)를 만든다.
 * - 광원과 물체 사이가 가까울수록 같은 물체의 그림자는 커진다(광원-물체 거리 d, 광원-벽 거리 D이면 점광원에서
 *   그림자 크기 = 물체 크기 × D / d).
 * - 일식은 달의 그림자가 지구에 드리우는 것, 월식은 지구의 그림자 속으로 달이 들어가는 것.
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 한국 2022 개정 초5~6 [6과02-02]. NGSS 1-PS4-3, 4-PS4-2. 영국 Y3, Y6 Light. 표에 있는 것만 썼고,
 *   성취기준 문장은 인용하지 않았다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 그림자·굴절을 다룬다는 말. 굴절은 이 페이지에서 다루지 않는다.
 */
export default {
  slug: 'straight-light',
  order: 8,
  chapter: null,
  date: '2026-12-04',
  updated: '2026-12-04',
  langs: ['ko', 'en'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 직진과 그림자',
      seoTitle: '빛의 직진과 그림자: 그림자는 왜 생기고 어떻게 커질까 | PRISM',
      subtitle: '손전등과 손 그림자 실험 · 교과 개념',
      desc: '빛은 왜 곧게 나아갈까요? 구멍 뚫린 카드 세 장과 손전등 실험으로 빛의 직진을 확인하고, 그림자가 생기는 까닭과 그림자 크기가 달라지는 이유를 초등학생도 이해하도록 설명합니다.',
      definition: '빛의 직진은 빛이 공기처럼 한결같은 물질 속에서 꺾이지 않고 곧은 선으로 나아가는 성질이고, 빛이 불투명한 물체에 가로막히면 그 뒤에 그 광원의 빛이 닿지 않는 어두운 부분인 그림자가 생깁니다.',
      level: '초등 5~6학년',
      minutes: '15분',
      materials: '손전등 1개, 같은 크기의 골판지나 검은 종이 3장(세 장을 겹쳐 연필 끝으로 한 번에 같은 높이에 작은 구멍을 뚫습니다), 점토 또는 클립, 실 한 가닥, 흰 벽이나 흰 종이, 손이나 장난감 같은 물체, 자, 어두운 방.',
      curriculum: '2022 개정 과학과 교육과정. 초등 5~6학년 「빛의 성질」에서 빛이 직진하는 현상을 관찰합니다([6과02-02]). 미국 NGSS 1-PS4-3(물체가 빛을 막는 일)과 4-PS4-2(빛과 보는 것), 영국(잉글랜드) 초등 3학년과 6학년 Light 단원에서도 빛과 그림자를 다룹니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '두 가지를 해 봅니다. 먼저 빛이 곧게 가는지 확인하고, 다음에 그림자가 어떻게 달라지는지 봅니다.'],
        ['h3', '1. 구멍이 한 줄로 서야 빛이 지나간다'],
        ['ol', [
          '골판지나 검은 종이 세 장을 겹쳐 연필 끝으로 가운데에 구멍을 뚫으면 같은 높이에 뚫립니다. 점토로 책상 위에 세우고 구멍이 한 줄이 되도록 맞춥니다. 구멍에 실을 꿰어 팽팽하게 당기면 한 줄이 되었는지 알 수 있고, 확인한 뒤에는 실을 뺍니다. 세 번째 종이 뒤에는 흰 종이(스크린)를 세웁니다.',
          '방을 어둡게 하고, 손전등을 구멍들이 이루는 한 줄 위에서 첫 번째 종이 구멍 가까이에 대고 비춥니다. 스크린에 작고 흐린 빛점이 생기는지 봅니다.',
          '가운데 종이를 구멍 하나의 너비보다 더 크게 옆으로 옮겨 구멍이 한 줄에서 벗어나게 한 뒤 다시 비춥니다. 스크린에 빛점이 남아 있는지 봅니다.',
        ]],
        ['h3', '2. 그림자의 크기와 모양'],
        ['ol', [
          '어두운 방에서 손전등을 흰 벽 쪽으로 비춥니다. 손전등과 벽 사이에 한 손을 펴서 들고 벽에 생긴 그림자를 봅니다.',
          '손을 손전등 쪽으로 가까이 가져갔다가 벽 쪽으로 멀리 가져갑니다. 그림자의 크기와 가장자리가 어떻게 달라지는지 봅니다.',
          '손으로 새나 토끼 모양을 만들어 그림자로 맞혀 봅니다.',
        ]],
        ['note', '<strong>안전</strong>: 손전등 빛을 사람의 눈에 직접 비추지 않습니다. 구멍을 뚫을 때는 구멍은 어른이 뾰족한 연필 끝이나 구멍 펀치로 뚫고, 레이저 포인터는 쓰지 않습니다. 일식 때도 태양을 맨눈이나 보호 장치 없이 보지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '첫 번째 실험에서 구멍이 한 줄로 서 있을 때만 스크린에 빛이 닿았습니다. 가운데 구멍을 옆으로 크게 옮기자 빛이 막혔습니다. 빛이 구멍을 따라 휘어서 가지 않고 <strong>곧은 선</strong>으로 나아갔기 때문입니다. 이것이 <strong>빛의 직진</strong>입니다. 공기처럼 어디나 같은 물질 속에서 빛은 곧게 나아갑니다.'],
        ['p', '두 번째 실험의 그림자도 같은 까닭으로 생깁니다. 손전등에서 나온 빛은 곧게 나아가다가 손에 가로막힙니다. 손을 뚫고 지나가는 빛은 없으므로, 손 뒤쪽 벽에는 빛이 닿지 않는 어두운 부분이 생깁니다. 이것이 <strong>그림자</strong>입니다. 그림자는 새로 생긴 무언가가 아니라 빛이 닿지 않은 자리입니다.'],
        ['p', '손을 손전등에 가까이 가져가면 그림자가 커집니다. 손전등을 점으로 본다면, 그 한 점에서 퍼져 나온 빛이 손의 가장자리를 스치고 계속 곧게 가기 때문에, 손이 광원에 가까울수록 그 가장자리를 지난 빛이 더 넓게 벌어져 벽에 닿기 때문입니다. 손을 벽에 붙이면 그림자는 손과 거의 같은 크기가 되고 가장자리도 더 또렷해집니다.'],
        ['p', '그림자의 가장자리는 광원이 클수록 흐려집니다. 작은 LED 한 개처럼 점에 가까운 광원은 또렷한 그림자를, 넓은 형광등이나 구름 낀 하늘은 가장자리가 흐린 그림자를 만듭니다. 큰 광원은 물체의 가장자리를 여러 방향에서 비추므로, 완전히 어두운 부분 둘레에 빛이 일부만 가려진 어슴푸레한 부분이 생깁니다.'],
        ['h3', '그림자와 일식, 월식'],
        ['p', '달이 태양과 지구 사이에 들어와 달의 그림자가 지구의 일부에 닿는 것이 일식입니다. 지구의 그림자 속으로 달이 들어가는 것이 월식입니다. 우주의 그림자도 손 그림자와 같은 원리입니다.'],

        ['h2', '빛의 직진은 어디에 쓰일까'],
        ['ul', [
          '<strong>구름 사이로 내리는 빛줄기</strong>: 햇빛이 공기 중의 먼지와 물방울에 흩어져 곧은 줄로 보이고, 줄 사이의 어두운 부분은 구름의 그림자입니다.',
          '<strong>해시계</strong>: 지구가 자전해서 해가 움직이는 것처럼 보이면 막대의 그림자 방향과 길이가 달라지는 것을 이용합니다.',
          '<strong>일직선 맞추기</strong>: 목수가 나무판이 휘었는지 한쪽 눈으로 끝에서 끝까지 들여다보며 살피는 것도 빛이 곧게 온다는 성질을 이용한 것입니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에서 빛줄기는 칸을 따라 한 방향으로 곧게 나아갑니다. 거울이나 프리즘 같은 조각을 만나기 전까지는 스스로 꺾이지 않고, 거울처럼 돌릴 수 있는 조각을 탭해야 빛이 가는 길이 바뀝니다. 빛이 벽이나 결정, 광원에 닿으면 거기서 끝납니다.'],
        ['p', '게임에는 그림자가 없습니다. 벽 뒤쪽이 어두워지는 것이 아니라 빛이 벽에서 그치는 것뿐입니다. 하지만 「빛은 곧게 가고, 막히면 거기서 끝난다」는 생각이 있으면 퍼즐 판을 읽기 쉬워집니다. 광원에서 시작해 빛이 어디까지 곧게 가는지 눈으로 따라가 보세요. <a href="/learn/reflection/">반사</a> 페이지에서 이어서 거울로 빛의 길을 꺾어 보고, <a href="/daily/">오늘의 빛 퍼즐</a>도 풀어 보세요.'],
      ],
      check: [
        {
          q: '구멍 뚫린 카드 세 장에서 가운데 카드를 옆으로 크게 옮기면 왜 스크린에 빛이 닿지 않을까요?',
          a: '빛은 곧은 선으로 나아가서 구멍을 따라 휘어 가지 못합니다. 구멍이 한 줄에서 벗어나면 빛이 가운데 카드에 가로막힙니다.',
        },
        {
          q: '그림자는 왜 생길까요?',
          a: '빛이 곧게 나아가다가 불투명한 물체에 가로막히면 그 뒤쪽에는 빛이 닿지 않습니다. 빛이 닿지 않는 그 부분이 그림자입니다.',
        },
        {
          q: '손을 손전등 쪽으로 가까이 가져가면 벽의 그림자는 어떻게 될까요?',
          a: '그림자가 커집니다. 손이 광원에 가까울수록 손의 가장자리를 지나 곧게 가는 빛이 더 넓게 퍼져서 벽에 닿기 때문입니다.',
        },
      ],
      differs: [
        '게임에서 빛은 칸을 따라 위, 아래, 왼쪽, 오른쪽으로만 나아갑니다. 실제 전구나 손전등의 빛은 모든 방향으로 퍼져 나갑니다.',
        '게임의 빛줄기 하나는 한 방향의 선이고 물리적인 폭이나 세기는 계산하지 않습니다. 실제 빛은 퍼지면서 점점 약해집니다.',
        '게임에는 그림자가 없습니다. 벽이나 결정에 닿은 빛이 그 자리에서 끝날 뿐, 그 뒤쪽이 어두워지는 장면은 그리지 않습니다.',
        '실제 빛도 늘 곧게만 가지는 않습니다. 공기에서 물로 들어갈 때처럼 지나가는 물질이 바뀌는 곳에서는 꺾이는데(굴절), 게임은 이렇게 꺾이는 것을 계산하지는 않습니다.',
      ],
    },

    en: {
      title: 'Light travels in straight lines',
      seoTitle: 'Why Light Travels in Straight Lines and How Shadows Form | PRISM',
      subtitle: 'A flashlight and hand-shadow experiment · science concept',
      desc: 'Why does light travel in a straight line? A three-card flashlight experiment shows straight-line travel, and a hand shadow shows why shadows form and why they grow or blur. Explained for ages 10 to 12.',
      definition: 'Light travels in straight lines through a uniform material such as air, and when an opaque object blocks the light, the dark area behind it that light from that source cannot reach is called a shadow.',
      level: 'Ages 10 to 12',
      minutes: '15 minutes',
      materials: 'One flashlight (torch), three same-size pieces of corrugated card or black paper (stack them and poke one small hole through all three with a pencil tip so the holes sit at the same height), modeling clay or clips to stand them up, a piece of thread, a white wall or sheet of white paper, a hand or a toy as the object, a ruler, and a dark room.',
      curriculum: 'This matches the Korean 2022 science curriculum for grades 5 to 6 ([6과02-02]), US NGSS 1-PS4-3 (objects blocking light) and 4-PS4-2 (light and seeing), and the England National Curriculum Year 3 and Year 6 Light units, which all cover light and shadows.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'There are two parts. First check that light goes in a straight line, then see how a shadow changes.'],
        ['h3', '1. Light only gets through when the holes line up'],
        ['ol', [
          'Stack the three cards and poke a hole through the middle of all of them with a pencil tip, so the holes are at the same height. Stand them on a desk with clay and line the holes up. Threading a piece of thread through them and pulling it tight shows whether they are in one line; take the thread out afterward. Stand a sheet of white paper (the screen) behind the third card.',
          'Darken the room. Hold the flashlight on the line the holes make, close to the hole in the first card, and switch it on. See whether a small, dim spot of light appears on the screen.',
          'Slide the middle card sideways by more than the width of one hole so its hole is out of line, and shine the light again. See whether the spot on the screen is still there.',
        ]],
        ['h3', '2. The size and look of a shadow'],
        ['ol', [
          'In a dark room, shine the flashlight at a white wall. Hold up one open hand between the flashlight and the wall and look at the shadow on the wall.',
          'Move your hand close to the flashlight, then far away toward the wall. See how the size and edge of the shadow change.',
          'Make a bird or a rabbit with your hand and let a friend guess it from the shadow.',
        ]],
        ['note', '<strong>Safety</strong>: do not shine a flashlight into anyone’s eyes. An adult should make the holes with a sharp pencil tip or a hole punch, and do not use a laser pointer. Never look at the Sun during an eclipse without proper eye protection.'],

        ['h2', 'What happened'],
        ['p', 'In the first experiment, light reached the screen only when all three holes were in a line. When the middle hole moved well aside, the light was blocked. Light did not bend to follow the holes. It went along a <strong>straight line</strong>. This is the <strong>straight-line travel of light</strong>. In a material that is the same all the way through, such as air, light goes straight.'],
        ['p', 'The hand shadow in the second experiment forms for the same reason. Light from the flashlight goes straight until your hand blocks it. No light passes through the hand, so the wall behind it has a dark area that light does not reach. That dark area is the <strong>shadow</strong>. A shadow is not something new that appears. It is the place the light never gets to.'],
        ['p', 'The shadow grows when your hand moves toward the flashlight. If you treat the flashlight as a single point, light spreads out from it and keeps going straight past the edge of your hand, so the closer your hand is to the source, the wider that light has spread by the time it reaches the wall. With your hand almost touching the wall, the shadow is about the same size as your hand, and its edge is sharper.'],
        ['p', 'The edge of a shadow gets blurrier the bigger the light source is. A near-point source such as one small LED makes a sharp shadow, while a wide fluorescent tube or a cloudy sky makes a soft-edged one. A large source lights the edge of an object from many directions, so around the fully dark part there is a dim ring where only part of the light is blocked.'],
        ['h3', 'Shadows in space: eclipses'],
        ['p', 'A solar eclipse happens when the Moon moves between the Sun and Earth and its shadow falls on part of Earth. A lunar eclipse happens when the Moon moves into Earth’s shadow. Shadows in space work the same way as the shadow of your hand.'],

        ['h2', 'Where straight-line travel shows up'],
        ['ul', [
          '<strong>Sunbeams through clouds</strong>: sunlight scatters off dust and water droplets, so the straight paths of the light show up as lines, with the darker gaps between them being the shadows of clouds.',
          '<strong>Sundials</strong>: as Earth turns and the Sun seems to move, the shadow of the pointer changes direction and length.',
          '<strong>Sighting along an edge</strong>: a carpenter checks whether a board is straight by looking along it with one eye, trusting that light comes in straight.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'In the light puzzle PRISM by A Driven, a beam moves along the cells in one direction and goes straight until it meets a piece such as a mirror or a prism. A beam never turns by itself. You tap a turnable piece such as a mirror to change where the light goes, and a beam that hits a wall, a crystal or a light source ends there.'],
        ['p', 'The game has no shadows. The area behind a wall does not get darker. The light just stops at the wall. Still, the idea that light goes straight and ends where it is blocked makes the boards easier to read. Start at a light source and follow with your eyes how far the beam goes in a straight line. Then continue to the <a href="/learn/reflection/">reflection</a> page to bend a beam with a mirror, and try <a href="/daily/">today’s light puzzles</a>.'],
      ],
      check: [
        {
          q: 'In the three-card experiment, why does light stop reaching the screen when you slide the middle card well aside?',
          a: 'Light travels in a straight line, so it cannot bend to follow the holes. When the holes are no longer in a line, the middle card blocks the light.',
        },
        {
          q: 'Why does a shadow form?',
          a: 'Light goes straight until an opaque object blocks it, and no light reaches the area behind the object. That area the light does not reach is the shadow.',
        },
        {
          q: 'What happens to the shadow on the wall when you bring your hand closer to the flashlight?',
          a: 'The shadow gets bigger. The closer your hand is to the light source, the wider the light passing the edge of your hand has spread by the time it reaches the wall.',
        },
      ],
      differs: [
        'In the game, light moves along the cells only up, down, left or right. Real light from a bulb or flashlight spreads out in every direction.',
        'One beam in the game is a line in a single direction, with no physical width or strength calculated. Real light spreads out and gets weaker as it goes.',
        'The game has no shadows. Light that hits a wall or a crystal simply ends there, and the area behind it is not drawn as darker.',
        'Real light does not always go straight. It bends where it passes from one material into another, as from air into water (refraction), and the game does not calculate that kind of bending.',
      ],
    },
  },
};
