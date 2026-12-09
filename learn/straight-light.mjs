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
 * - 2026-12-04: 일본어·중국어(간체)를 더했다. 한국어와 같은 절·실험 단계·문단·안전·확인 문제 3개·「게임과 다른 점」 4개로
 *   줄이지 않았다. 교육과정만 일본 学習指導要領(小3「光と音の性質」 日光の直進, 小3「太陽と地面の様子」 かげ, 中1「光と音」)과
 *   중국 课程标准(小学科学 「光」 光沿直线传播·影子, 初中物理 八年级「光现象」 光的直线传播)에 「つながります」「对应」 수준으로 이었다.
 * - 2026-12-04: 스페인어·프랑스어를 더했다. 한국어와 같은 절·실험 단계·안전·확인 문제 3개·「게임과 다른 점」 4개로
 *   줄이지 않았고, 게임에 그림자가 없다는 말도 그대로 옮겼다. 교육과정은 스페인 LOMLOE(초등 Conocimiento del Medio의
 *   빛의 직진·그림자, ESO Física y Química)와 프랑스(cycle 2 « Questionner le monde », cycle 3 « Sciences et technologie »의
 *   propagation rectiligne·ombres, cycle 4 « Des signaux pour observer et communiquer »)에 「se relaciona con」「en lien avec」
 *   수준으로 이었다. 그림 블록은 한국어에 없어서 넣지 않았다.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다.
 *   교육과정은 인도네시아 Kurikulum Merdeka(IPAS SD fase C, IPA SMP fase D), 독일(Sachunterricht, Physik Sek. I Optik, 주마다 다름),
 *   브라질 BNCC(Ciências 초·중, 코드는 확실하지 않아 쓰지 않음)에 일반적인 수준으로만 이었다.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 교육과정은 GDPT 2018(Khoa học 초·Khoa học tự nhiên 중)·Indicazioni nazionali·MEB Fen Bilimleri에 일반적인 수준으로만 이었다.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 이 페이지에는 그림이 없다. 교육과정 문단은 한국어판의 NGSS·영국 언급 없이 각국 일반 수준으로만 적었다.
 */
export default {
  slug: 'straight-light',
  order: 8,
  chapter: null,
  date: '2026-12-04',
  updated: '2026-12-04',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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

    ja: {
      title: '光の直進とかげ',
      seoTitle: '光の直進とかげ：かげはなぜできて、どうして大きさが変わるの？ | PRISM',
      subtitle: '懐中電灯と手かげの実験 · 理科の考え方',
      desc: '光はなぜまっすぐ進むのでしょう？穴をあけたカード3枚と懐中電灯の実験で光の直進を確かめ、かげができるわけと、かげの大きさが変わるわけを小学生にもわかるように説明します。',
      definition: '光の直進とは、光が空気のように一様な物質の中を、曲がらずにまっすぐな線で進む性質で、光が不透明な物にさえぎられると、その後ろにその光源の光が届かない暗い部分、つまりかげができます。',
      level: '小学校3年〜中学生',
      minutes: '15分',
      materials: '懐中電灯1個、同じ大きさの段ボールか黒い紙3枚（3枚を重ねて、えんぴつの先で一度に同じ高さに小さな穴をあけます）、ねんどかクリップ、糸1本、白いかべか白い紙、手やおもちゃなどの物、定規、暗い部屋。',
      curriculum: '小学校学習指導要領の第3学年「光と音の性質」では、日光は直進することを調べます。かげのでき方や、かげが太陽の反対がわにできることは、同じ第3学年の「太陽と地面の様子」でも扱います。中学校第1学年「光と音」では、光の進み方を光の道すじ（光線）で表し、物体が見えるしくみや光の反射・屈折を学びます。このページの実験とかげの説明は、これらの内容につながります。',
      body: [
        ['h2', '小さな実験'],
        ['p', '2つのことをやってみます。まず光がまっすぐ進むかを確かめ、次にかげがどのように変わるかを見ます。'],
        ['h3', '1. 穴が一列にならんだときだけ光が通る'],
        ['ol', [
          '段ボールか黒い紙3枚を重ねて、えんぴつの先でまん中に穴をあけると、同じ高さに穴があきます。ねんどで机の上に立て、穴が一列になるようにそろえます。穴に糸を通してぴんと引くと一列になったかがわかります。確かめたら糸はぬきます。3枚目の紙の後ろには白い紙（スクリーン）を立てます。',
          '部屋を暗くし、懐中電灯を穴がつくる一列の線の上で、1枚目の紙の穴の近くに当てて照らします。スクリーンに小さくてうすい光の点ができるか見ます。',
          'まん中の紙を、穴1つの幅より大きく横へずらして、穴が一列からはずれるようにしてから、もう一度照らします。スクリーンに光の点が残っているか見ます。',
        ]],
        ['h3', '2. かげの大きさと形'],
        ['ol', [
          '暗い部屋で、懐中電灯を白いかべのほうへ向けて照らします。懐中電灯とかべのあいだで片手を広げてかざし、かべにできたかげを見ます。',
          '手を懐中電灯のほうへ近づけたり、かべのほうへ遠ざけたりします。かげの大きさとふちがどう変わるか見ます。',
          '手で鳥やウサギの形をつくって、かげを見て当てっこをします。',
        ]],
        ['note', '<strong>安全</strong>：懐中電灯の光を人の目に直接向けません。穴は大人がとがったえんぴつの先か穴あけパンチであけ、レーザーポインターは使いません。日食のときも、太陽を目で直接見たり、専用の道具なしで見たりしません。'],

        ['h2', '何が起きたのか'],
        ['p', '1つ目の実験では、穴が一列にならんでいるときだけスクリーンに光が届きました。まん中の穴を横へ大きくずらすと光はさえぎられました。光が穴にそって曲がって進むのではなく、<strong>まっすぐな線</strong>で進んだからです。これが<strong>光の直進</strong>です。空気のようにどこも同じ物質の中では、光はまっすぐ進みます。'],
        ['p', '2つ目の実験のかげも、同じわけでできます。懐中電灯から出た光はまっすぐ進み、手にさえぎられます。手を通りぬける光はないので、手の後ろのかべには光が届かない暗い部分ができます。これが<strong>かげ</strong>です。かげは新しく生まれた何かではなく、光が届かなかった場所です。'],
        ['p', '手を懐中電灯に近づけると、かげは大きくなります。懐中電灯を1つの点と考えると、その点から広がって出た光は手のふちをかすめてそのまままっすぐ進みます。そのため、手が光源に近いほど、ふちを通った光が大きく広がってかべに届くのです。手をかべにつけると、かげは手とほとんど同じ大きさになり、ふちもはっきりします。'],
        ['p', 'かげのふちは、光源が大きいほどぼやけます。小さなLED1個のように点に近い光源ははっきりしたかげを、広い蛍光灯やくもり空はふちのぼやけたかげをつくります。大きな光源は物のふちをいろいろな方向から照らすので、まっ暗な部分のまわりに、光の一部だけがさえぎられたうす暗い部分ができます。'],
        ['h3', 'かげと日食、月食'],
        ['p', '月が太陽と地球のあいだに入り、月のかげが地球の一部に落ちるのが日食です。地球のかげの中に月が入るのが月食です。宇宙のかげも、手のかげと同じしくみです。'],

        ['h2', '光の直進はどこで役に立つ？'],
        ['ul', [
          '<strong>雲のすきまからさす光の筋</strong>：日光が空気中のちりや水のつぶで散らばって、まっすぐな筋に見えます。筋と筋のあいだの暗い部分は雲のかげです。',
          '<strong>日時計</strong>：地球が自転して太陽が動いて見えると、棒のかげの向きと長さが変わることを利用します。',
          '<strong>まっすぐかを見る</strong>：大工さんが板が曲がっていないかを、片目で端から端までのぞいて確かめるのも、光がまっすぐ届く性質を利用しています。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMでは、光の筋はマスにそって一方向にまっすぐ進みます。鏡やプリズムなどのピースに出会うまでは自分から曲がることはなく、鏡のように回せるピースをタップすると光の進む道が変わります。光がかべや結晶、光源に当たると、そこで終わります。'],
        ['p', 'ゲームにはかげがありません。かべの後ろが暗くなるのではなく、光がかべで止まるだけです。それでも「光はまっすぐ進み、さえぎられるとそこで終わる」と考えると、盤面が読みやすくなります。光源から始めて、光がどこまでまっすぐ進むかを目で追ってみましょう。続けて<a href="/ja/learn/reflection/">光の反射</a>のページで鏡を使って光の道を曲げてみたり、<a href="/ja/daily/">今日の光のパズル</a>を解いてみたりしてください。'],
      ],
      check: [
        {
          q: '穴をあけたカード3枚で、まん中のカードを横へ大きくずらすと、なぜスクリーンに光が届かなくなるのでしょう？',
          a: '光はまっすぐな線で進むので、穴にそって曲がって進むことはできません。穴が一列からはずれると、光はまん中のカードにさえぎられます。',
        },
        {
          q: 'かげはなぜできるのでしょう？',
          a: '光はまっすぐ進み、不透明な物にさえぎられると、その後ろには光が届きません。光が届かないその部分がかげです。',
        },
        {
          q: '手を懐中電灯のほうへ近づけると、かべのかげはどうなるでしょう？',
          a: 'かげは大きくなります。手が光源に近いほど、手のふちを通ってまっすぐ進む光が大きく広がってかべに届くからです。',
        },
      ],
      differs: [
        'ゲームでは、光はマスにそって上・下・左・右にしか進みません。本物の電球や懐中電灯の光は、あらゆる方向へ広がっていきます。',
        'ゲームの光の筋1本は一方向の線で、物理的な太さや強さは計算しません。本物の光は広がりながらだんだん弱くなります。',
        'ゲームにはかげがありません。かべや結晶に当たった光がそこで終わるだけで、その後ろが暗くなる様子はえがきません。',
        '本物の光もいつもまっすぐ進むとはかぎりません。空気から水に入るときのように、通る物質が変わるところでは曲がります（屈折）が、ゲームはこのように曲がることは計算しません。',
      ],
    },

    'zh-Hans': {
      title: '光的直线传播与影子',
      seoTitle: '光沿直线传播与影子：影子是怎样形成的，为什么会变大变小 | PRISM',
      subtitle: '手电筒和手影实验 · 科学概念',
      desc: '光为什么沿直线传播？用三张打孔卡片和手电筒做实验，验证光沿直线传播，再讲清影子是怎样形成的、影子的大小为什么会变化，小学生也能看懂。',
      definition: '光的直线传播是指光在空气这样均匀的物质中不拐弯、沿直线前进的性质；光被不透明的物体挡住时，物体后面这个光源的光照不到的暗区就是影子。',
      level: '小学中高年级 · 初中',
      minutes: '15 分钟',
      materials: '手电筒 1 个，大小相同的瓦楞纸板或黑纸 3 张（三张叠在一起，用铅笔尖一次在同样的高度扎一个小孔），橡皮泥或夹子，线 1 根，白墙或白纸，手或玩具等物体，尺子，一个暗的房间。',
      curriculum: '对应义务教育科学课程标准中小学阶段“光”的内容：观察光沿直线传播的现象，知道光被物体挡住会形成影子，影子的大小和方向会随光源位置变化。初中物理八年级“光现象”中的“光的直线传播”一节学习光在同种均匀介质中沿直线传播，用光线表示光的传播路径，并用它解释影子、日食和月食等现象。本页的实验和关于影子的说明对应这些内容。',
      body: [
        ['h2', '一个小实验'],
        ['p', '做两件事。先确认光是不是沿直线传播，再看影子会怎样变化。'],
        ['h3', '1. 小孔排成一条直线，光才能通过'],
        ['ol', [
          '把三张瓦楞纸板或黑纸叠在一起，用铅笔尖在中间扎一个孔，三个孔就在同样的高度。用橡皮泥把它们立在桌上，让三个孔排成一条直线。把线穿过小孔再拉紧，就能知道是否排成了一条直线，确认后把线抽出来。在第三张纸后面立一张白纸当光屏。',
          '把房间调暗，把手电筒放在小孔连成的那条直线上，贴近第一张纸的小孔照过去。看光屏上有没有出现一个又小又暗的光点。',
          '把中间那张纸向旁边移动，移动的距离比一个孔的宽度大，让小孔离开那条直线，然后再照一次。看光屏上的光点还在不在。',
        ]],
        ['h3', '2. 影子的大小和样子'],
        ['ol', [
          '在暗的房间里，用手电筒照向白墙。在手电筒和墙之间张开一只手，看墙上出现的影子。',
          '把手移近手电筒，再移远靠近墙。看影子的大小和边缘怎样变化。',
          '用手摆出小鸟或兔子的样子，让同伴看影子猜一猜。',
        ]],
        ['note', '<strong>安全</strong>：不要把手电筒的光直接照向别人的眼睛。小孔由大人用尖铅笔或打孔器来扎，不要使用激光笔。发生日食时也不要用眼睛直接看太阳，没有专用的护目工具时不要观看。'],

        ['h2', '发生了什么'],
        ['p', '第一个实验中，只有三个小孔排成一条直线时，光才照到光屏上。把中间的小孔向旁边移开一大段，光就被挡住了。这是因为光不会顺着小孔拐弯，而是沿着<strong>直线</strong>前进。这就是<strong>光的直线传播</strong>。在空气这样处处相同的物质中，光沿直线传播。'],
        ['p', '第二个实验中的影子也是同样的道理。手电筒发出的光沿直线前进，被手挡住了。没有光能穿过手，所以手后面的墙上出现了光照不到的暗区。这就是<strong>影子</strong>。影子不是新出现的什么东西，而是光没有照到的地方。'],
        ['p', '手移近手电筒时，影子会变大。如果把手电筒看成一个点，从这一点向外散开的光擦过手的边缘后继续沿直线前进，所以手离光源越近，经过手边缘的光到达墙面时张开得越大。手贴近墙时，影子和手差不多大，边缘也更清楚。'],
        ['p', '光源越大，影子的边缘越模糊。像一颗小 LED 这样接近一个点的光源，会形成边缘清楚的影子；宽大的日光灯或阴天的天空，会形成边缘模糊的影子。大光源从许多方向照到物体的边缘，所以在全黑的部分周围，会出现一圈只有一部分光被挡住的、半明半暗的区域。'],
        ['h3', '影子与日食、月食'],
        ['p', '月球运行到太阳和地球之间，月球的影子落到地球的一部分上，就是日食。月球进入地球的影子里，就是月食。宇宙中的影子和手影的道理是一样的。'],

        ['h2', '光的直线传播用在哪里'],
        ['ul', [
          '<strong>从云缝里照下来的光束</strong>：阳光被空气中的灰尘和小水滴散射，看起来是一条条直线，光束之间较暗的部分是云的影子。',
          '<strong>日晷</strong>：地球自转，太阳看起来在移动，日晷上指针影子的方向和长短也随之变化，人们利用这一点来计时。',
          '<strong>检查是否笔直</strong>：木匠闭上一只眼，从木板的一头看到另一头，检查木板有没有弯，也是利用了光沿直线传来的性质。',
        ]],

        ['h2', '游戏里的场景'],
        ['p', '在 A Driven 的光线解谜游戏 PRISM 里，光束沿着格子朝一个方向笔直前进。在遇到镜子、棱镜等零件之前，光不会自己拐弯；点击镜子这类可以转动的零件，光的路线才会改变。光照到墙、结晶或光源，就在那里结束。'],
        ['p', '游戏里没有影子。墙后面并不会变暗，只是光在墙那里停下了。不过，记住“光沿直线前进，被挡住就在那里结束”，关卡就更容易看懂。从光源出发，用眼睛跟着光看它能笔直走到哪里。接着可以到<a href="/zh-Hans/learn/reflection/">光的反射</a>页面用镜子让光拐弯，也可以试试<a href="/zh-Hans/daily/">今日光线谜题</a>。'],
      ],
      check: [
        {
          q: '用三张打孔卡片做实验时，把中间的卡片向旁边移开一大段，为什么光就照不到光屏上了？',
          a: '光沿直线传播，不能顺着小孔拐弯。小孔不在一条直线上时，光就被中间的卡片挡住了。',
        },
        {
          q: '影子是怎样形成的？',
          a: '光沿直线前进，被不透明的物体挡住后，物体后面就照不到光。光照不到的那部分就是影子。',
        },
        {
          q: '把手移近手电筒，墙上的影子会怎样？',
          a: '影子会变大。手离光源越近，经过手边缘沿直线前进的光到达墙面时散开得越大。',
        },
      ],
      differs: [
        '游戏里的光只沿格子向上、下、左、右传播。真实的灯泡或手电筒发出的光会向四面八方散开。',
        '游戏里的一条光束是一个方向上的线，不计算它的实际宽度和强弱。真实的光在散开的过程中会逐渐变弱。',
        '游戏里没有影子。照到墙或结晶上的光只是在那里结束，不会画出后面变暗的样子。',
        '真实的光也不总是沿直线传播。光从空气进入水中时，在物质改变的地方会发生偏折（折射），游戏不计算这种偏折。',
      ],
    },

    es: {
      title: 'La propagación de la luz en línea recta y las sombras',
      seoTitle: 'La luz viaja en línea recta: por qué se forman las sombras y cómo cambian de tamaño | PRISM',
      subtitle: 'Experimento con una linterna y sombras con las manos · concepto de ciencias',
      desc: '¿Por qué la luz avanza en línea recta? Con tres cartulinas agujereadas y una linterna compruebas que la luz se propaga en línea recta, y descubres por qué se forman las sombras y por qué cambia su tamaño, explicado para que lo entienda cualquier estudiante de primaria.',
      definition: 'La propagación rectilínea de la luz es la propiedad por la que la luz avanza en línea recta, sin desviarse, dentro de un material uniforme como el aire; cuando un objeto opaco le corta el paso, detrás de él se forma una zona oscura a la que no llega la luz de esa fuente: la sombra.',
      level: '5.º y 6.º de primaria',
      minutes: '15 minutos',
      materials: 'Una linterna, tres trozos iguales de cartón o de papel negro (ponlos uno encima de otro y haz con la punta de un lápiz un agujerito que los atraviese a los tres, así quedan a la misma altura), plastilina o pinzas, un trozo de hilo, una pared blanca o una hoja de papel blanco, un objeto como tu mano o un juguete, una regla y una habitación a oscuras.',
      curriculum: 'Se relaciona con el currículo de la LOMLOE. En Educación Primaria, el área de Conocimiento del Medio Natural, Social y Cultural trata la luz y sus propiedades, entre ellas la propagación en línea recta y la formación de sombras; en el tercer ciclo (5.º y 6.º) se observan estos fenómenos con experimentos sencillos como los de esta página. En la ESO, la materia de Física y Química estudia la luz con más detalle, y el modelo del rayo de luz que avanza en línea recta sirve para explicar las sombras y los eclipses.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Vas a hacer dos cosas. Primero compruebas si la luz va en línea recta y después miras cómo cambia una sombra.'],
        ['h3', '1. La luz solo pasa si los agujeros están en fila'],
        ['ol', [
          'Pon los tres trozos de cartón o papel negro uno encima de otro y haz un agujero en el centro con la punta de un lápiz: así los agujeros quedan a la misma altura. Ponlos de pie sobre la mesa con plastilina y colócalos de modo que los agujeros queden en fila. Si pasas un hilo por los agujeros y lo tensas, sabrás si están en línea recta; cuando lo compruebes, saca el hilo. Detrás del tercer cartón pon de pie una hoja de papel blanco (la pantalla).',
          'Oscurece la habitación y coloca la linterna en la línea que forman los agujeros, pegada al agujero del primer cartón, y enciéndela. Mira si en la pantalla aparece un punto de luz pequeño y tenue.',
          'Desplaza el cartón del medio hacia un lado, más de lo que mide un agujero, para que su agujero se salga de la fila, y vuelve a iluminar. Mira si el punto de luz sigue en la pantalla.',
        ]],
        ['h3', '2. El tamaño y la forma de la sombra'],
        ['ol', [
          'En una habitación a oscuras, apunta con la linterna a una pared blanca. Pon una mano abierta entre la linterna y la pared y mira la sombra que aparece en la pared.',
          'Acerca la mano a la linterna y luego aléjala hacia la pared. Fíjate en cómo cambian el tamaño y el borde de la sombra.',
          'Haz con las manos la forma de un pájaro o de un conejo y pide a alguien que adivine qué es mirando la sombra.',
        ]],
        ['note', '<strong>Seguridad</strong>: no apuntes nunca a los ojos de nadie con la linterna. Los agujeros debe hacerlos una persona adulta, con la punta afilada de un lápiz o con una perforadora, y no uses un puntero láser. Durante un eclipse, no mires nunca al Sol a simple vista ni sin una protección adecuada.'],

        ['h2', '¿Qué ha pasado?'],
        ['p', 'En el primer experimento, la luz solo llegó a la pantalla cuando los tres agujeros estaban en fila. Al mover mucho hacia un lado el agujero del medio, la luz quedó bloqueada. La luz no se curvó para seguir los agujeros: avanzó en <strong>línea recta</strong>. Esto es la <strong>propagación rectilínea de la luz</strong>. En un material que es igual en todas partes, como el aire, la luz va en línea recta.'],
        ['p', 'La sombra del segundo experimento se forma por la misma razón. La luz de la linterna avanza en línea recta hasta que tu mano le corta el paso. Ninguna luz atraviesa la mano, así que en la pared, detrás de ella, queda una zona oscura a la que no llega la luz. Eso es la <strong>sombra</strong>. Una sombra no es algo nuevo que aparece: es el lugar al que no llega la luz.'],
        ['p', 'Si acercas la mano a la linterna, la sombra se hace más grande. Si imaginas la linterna como un punto, la luz que sale de ese punto pasa rozando el borde de tu mano y sigue en línea recta; cuanto más cerca está la mano de la fuente de luz, más se ha abierto esa luz cuando llega a la pared. Si pones la mano pegada a la pared, la sombra tiene casi el mismo tamaño que la mano y su borde se ve más nítido.'],
        ['p', 'El borde de la sombra es más borroso cuanto más grande es la fuente de luz. Una fuente casi puntual, como un solo LED pequeño, da una sombra nítida; un tubo fluorescente ancho o un cielo nublado dan sombras de borde difuso. Una fuente grande ilumina el borde del objeto desde muchas direcciones, así que alrededor de la parte totalmente oscura aparece una zona en penumbra donde solo se tapa una parte de la luz.'],
        ['h3', 'Las sombras y los eclipses'],
        ['p', 'Un eclipse de Sol ocurre cuando la Luna se pone entre el Sol y la Tierra y su sombra cae sobre una parte de la Tierra. Un eclipse de Luna ocurre cuando la Luna entra en la sombra de la Tierra. Las sombras del espacio funcionan igual que la sombra de tu mano.'],

        ['h2', '¿Dónde se aprovecha la propagación en línea recta?'],
        ['ul', [
          '<strong>Los rayos de sol entre las nubes</strong>: la luz del sol se esparce en el polvo y las gotitas de agua del aire, así que su camino recto se ve como líneas, y las franjas oscuras entre ellas son las sombras de las nubes.',
          '<strong>El reloj de sol</strong>: como la Tierra gira, el Sol parece moverse por el cielo, y la sombra del palo cambia de dirección y de longitud.',
          '<strong>Comprobar si algo está recto</strong>: cuando un carpintero mira una tabla de punta a punta con un ojo para ver si está torcida, aprovecha que la luz le llega en línea recta.',
        ]],

        ['h2', 'En el juego'],
        ['p', 'En PRISM, el puzle de luz de A Driven, el rayo avanza por las casillas en una sola dirección y en línea recta. No gira por sí solo hasta que se encuentra con una pieza como un espejo o un prisma; tienes que tocar una pieza que se pueda girar, como un espejo, para cambiar el camino de la luz. Cuando el rayo llega a una pared, a un cristal o a una fuente de luz, termina ahí.'],
        ['p', 'En el juego no hay sombras. La zona detrás de una pared no se oscurece: la luz simplemente se detiene en la pared. Aun así, la idea de que «la luz va en línea recta y, si algo la bloquea, termina ahí» hace que los tableros sean más fáciles de leer. Empieza en una fuente de luz y sigue con la vista hasta dónde llega el rayo en línea recta. Después, en la página de la <a href="/es/learn/reflection/">reflexión</a>, desvía el camino de la luz con un espejo, y prueba también <a href="/es/daily/">los puzles de luz del día</a>.'],
      ],
      check: [
        {
          q: 'En el experimento de las tres cartulinas agujereadas, si desplazas mucho hacia un lado la del medio, ¿por qué deja de llegar luz a la pantalla?',
          a: 'La luz avanza en línea recta y no puede curvarse para seguir los agujeros. Cuando los agujeros dejan de estar en fila, la cartulina del medio bloquea la luz.',
        },
        {
          q: '¿Por qué se forma una sombra?',
          a: 'La luz avanza en línea recta y, si un objeto opaco le corta el paso, no llega a la zona que queda detrás de él. Esa zona a la que no llega la luz es la sombra.',
        },
        {
          q: 'Si acercas la mano a la linterna, ¿qué le pasa a la sombra de la pared?',
          a: 'La sombra se hace más grande. Cuanto más cerca está la mano de la fuente de luz, más se abre la luz que pasa en línea recta por el borde de la mano antes de llegar a la pared.',
        },
      ],
      differs: [
        'En el juego, la luz avanza por las casillas solo hacia arriba, abajo, izquierda o derecha. La luz de una bombilla o de una linterna de verdad se extiende en todas direcciones.',
        'Un rayo del juego es una línea con una sola dirección, y no se calcula su anchura física ni su intensidad. La luz de verdad se va debilitando a medida que se extiende.',
        'En el juego no hay sombras. La luz que llega a una pared o a un cristal simplemente termina ahí, y la zona de detrás no se dibuja más oscura.',
        'La luz de verdad tampoco va siempre en línea recta. Donde cambia el material por el que pasa, como al entrar del aire al agua, se desvía (refracción), y el juego no calcula ese cambio de dirección.',
      ],
    },

    fr: {
      title: 'La propagation rectiligne de la lumière et les ombres',
      seoTitle: 'La lumière se propage en ligne droite : pourquoi les ombres se forment et changent de taille | PRISM',
      subtitle: 'Expérience avec une lampe de poche et des ombres de mains · notion de sciences',
      desc: 'Pourquoi la lumière va-t-elle en ligne droite ? Avec trois cartons percés et une lampe de poche, vérifiez que la lumière se propage en ligne droite, puis découvrez pourquoi les ombres se forment et pourquoi leur taille change, expliqué pour les élèves de primaire.',
      definition: 'La propagation rectiligne de la lumière est la propriété de la lumière d’avancer en ligne droite, sans dévier, dans un milieu homogène comme l’air ; quand un objet opaque l’arrête, il se forme derrière lui une zone sombre que la lumière de cette source n’atteint pas : l’ombre.',
      level: 'CM2 et 6e',
      minutes: '15 minutes',
      materials: 'Une lampe de poche, trois morceaux identiques de carton ondulé ou de papier noir (empilez-les et percez-les ensemble d’un petit trou avec la pointe d’un crayon : les trous sont ainsi à la même hauteur), de la pâte à modeler ou des pinces, un morceau de fil, un mur blanc ou une feuille de papier blanc, un objet comme votre main ou un jouet, une règle et une pièce sombre.',
      curriculum: 'En lien avec les programmes de l’Éducation nationale. Dès le cycle 2, en « Questionner le monde », puis au cycle 3 (CM1, CM2, 6e), en « Sciences et technologie », les élèves étudient la lumière : sources de lumière, propagation rectiligne, ombres. Les deux expériences de cette page correspondent à ce niveau. Au cycle 4 (de la 5e à la 3e), en physique-chimie, le thème « Des signaux pour observer et communiquer » reprend la propagation rectiligne de la lumière et le modèle du rayon lumineux, qui permet d’expliquer les ombres et les éclipses.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Elle se fait en deux temps. D’abord, on vérifie que la lumière va en ligne droite ; ensuite, on regarde comment une ombre change.'],
        ['h3', '1. La lumière ne passe que si les trous sont alignés'],
        ['ol', [
          'Empilez les trois morceaux de carton ou de papier noir et percez un trou au milieu avec la pointe d’un crayon : les trous sont ainsi à la même hauteur. Faites-les tenir debout sur la table avec de la pâte à modeler et placez-les de façon que les trous soient alignés. En passant un fil dans les trous et en le tendant, vous verrez s’ils sont bien en ligne droite ; une fois la vérification faite, retirez le fil. Derrière le troisième carton, placez debout une feuille de papier blanc (l’écran).',
          'Faites l’obscurité dans la pièce, placez la lampe de poche sur la ligne formée par les trous, tout près du trou du premier carton, et allumez-la. Regardez si une petite tache de lumière pâle apparaît sur l’écran.',
          'Déplacez le carton du milieu sur le côté, de plus que la largeur d’un trou, pour que son trou ne soit plus aligné, puis éclairez de nouveau. Regardez si la tache de lumière est toujours sur l’écran.',
        ]],
        ['h3', '2. La taille et la forme de l’ombre'],
        ['ol', [
          'Dans une pièce sombre, dirigez la lampe de poche vers un mur blanc. Placez une main ouverte entre la lampe et le mur, et regardez l’ombre qui se forme sur le mur.',
          'Approchez la main de la lampe, puis éloignez-la vers le mur. Observez comment la taille et le bord de l’ombre changent.',
          'Formez un oiseau ou un lapin avec vos mains et faites deviner la forme à partir de l’ombre.',
        ]],
        ['note', '<strong>Sécurité</strong> : ne dirigez jamais la lumière de la lampe vers les yeux de quelqu’un. C’est un adulte qui perce les trous, avec la pointe bien taillée d’un crayon ou une perforatrice, et n’utilisez pas de pointeur laser. Pendant une éclipse, ne regardez jamais le Soleil à l’œil nu ni sans protection adaptée.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'Dans la première expérience, la lumière n’atteignait l’écran que lorsque les trois trous étaient alignés. Quand le trou du milieu a été nettement décalé, la lumière a été arrêtée. La lumière ne s’est pas courbée pour suivre les trous : elle a avancé en <strong>ligne droite</strong>. C’est la <strong>propagation rectiligne de la lumière</strong>. Dans un milieu identique partout, comme l’air, la lumière va tout droit.'],
        ['p', 'L’ombre de la deuxième expérience se forme pour la même raison. La lumière de la lampe avance en ligne droite jusqu’à ce que votre main l’arrête. Aucune lumière ne traverse la main : sur le mur, derrière elle, il reste donc une zone sombre que la lumière n’atteint pas. C’est l’<strong>ombre</strong>. Une ombre n’est pas quelque chose de nouveau qui apparaît : c’est l’endroit où la lumière n’arrive pas.'],
        ['p', 'Quand on approche la main de la lampe, l’ombre grandit. Si l’on considère la lampe comme un point, la lumière qui part de ce point frôle le bord de la main et continue tout droit ; plus la main est proche de la source, plus cette lumière s’est écartée quand elle arrive sur le mur. Quand la main touche presque le mur, l’ombre a à peu près la taille de la main et son bord est plus net.'],
        ['p', 'Le bord de l’ombre est d’autant plus flou que la source de lumière est grande. Une source presque ponctuelle, comme une seule petite LED, donne une ombre nette ; un large tube fluorescent ou un ciel nuageux donnent des ombres aux bords flous. Une grande source éclaire le bord de l’objet depuis de nombreuses directions : autour de la partie complètement sombre apparaît une zone de pénombre, où seule une partie de la lumière est cachée.'],
        ['h3', 'Les ombres et les éclipses'],
        ['p', 'Une éclipse de Soleil se produit quand la Lune passe entre le Soleil et la Terre et que son ombre tombe sur une partie de la Terre. Une éclipse de Lune se produit quand la Lune entre dans l’ombre de la Terre. Les ombres dans l’espace fonctionnent comme l’ombre de votre main.'],

        ['h2', 'Où sert la propagation rectiligne ?'],
        ['ul', [
          '<strong>Les rayons de soleil entre les nuages</strong> : la lumière du soleil est diffusée par les poussières et les gouttelettes d’eau de l’air, si bien que son trajet rectiligne apparaît sous forme de lignes ; les bandes sombres entre elles sont les ombres des nuages.',
          '<strong>Le cadran solaire</strong> : comme la Terre tourne sur elle-même, le Soleil semble se déplacer, et l’ombre du bâton change de direction et de longueur.',
          '<strong>Vérifier qu’une chose est droite</strong> : quand un menuisier regarde une planche d’un bout à l’autre avec un seul œil pour voir si elle est tordue, il se sert du fait que la lumière lui arrive en ligne droite.',
        ]],

        ['h2', 'Dans le jeu'],
        ['p', 'Dans PRISM, le jeu de casse-tête lumineux d’A Driven, le faisceau avance de case en case dans une seule direction, en ligne droite. Il ne tourne jamais de lui-même avant de rencontrer une pièce comme un miroir ou un prisme ; il faut toucher une pièce orientable, comme un miroir, pour changer le chemin de la lumière. Quand le faisceau atteint un mur, un cristal ou une source de lumière, il s’arrête là.'],
        ['p', 'Il n’y a pas d’ombres dans le jeu. La zone derrière un mur ne devient pas plus sombre : la lumière s’arrête simplement au mur. Pourtant, l’idée que « la lumière va tout droit et s’arrête là où elle est bloquée » rend les niveaux plus faciles à lire. Partez d’une source de lumière et suivez des yeux jusqu’où le faisceau va en ligne droite. Ensuite, sur la page de la <a href="/fr/learn/reflection/">réflexion</a>, déviez le chemin de la lumière avec un miroir, et essayez aussi <a href="/fr/daily/">les énigmes de lumière du jour</a>.'],
      ],
      check: [
        {
          q: 'Dans l’expérience des trois cartons percés, pourquoi la lumière n’atteint-elle plus l’écran quand on décale nettement le carton du milieu ?',
          a: 'La lumière se propage en ligne droite et ne peut pas se courber pour suivre les trous. Quand les trous ne sont plus alignés, le carton du milieu arrête la lumière.',
        },
        {
          q: 'Pourquoi une ombre se forme-t-elle ?',
          a: 'La lumière avance en ligne droite et, quand un objet opaque l’arrête, elle n’atteint pas la zone située derrière lui. Cette zone que la lumière n’atteint pas, c’est l’ombre.',
        },
        {
          q: 'Quand on approche la main de la lampe de poche, que devient l’ombre sur le mur ?',
          a: 'L’ombre grandit. Plus la main est proche de la source de lumière, plus la lumière qui passe en ligne droite au bord de la main s’écarte avant d’atteindre le mur.',
        },
      ],
      differs: [
        'Dans le jeu, la lumière avance de case en case seulement vers le haut, le bas, la gauche ou la droite. La lumière d’une vraie ampoule ou d’une vraie lampe de poche part dans toutes les directions.',
        'Un faisceau du jeu est une ligne orientée dans une seule direction, sans largeur physique ni intensité calculées. La vraie lumière s’affaiblit à mesure qu’elle s’étale.',
        'Il n’y a pas d’ombres dans le jeu. La lumière qui atteint un mur ou un cristal s’arrête simplement là, et la zone située derrière n’est pas dessinée plus sombre.',
        'La vraie lumière ne va pas toujours tout droit non plus. Là où le milieu qu’elle traverse change, par exemple quand elle passe de l’air à l’eau, elle est déviée (réfraction), et le jeu ne calcule pas ce changement de direction.',
      ],
    },

    id: {
      title: 'Perambatan lurus cahaya dan bayangan',
      seoTitle: 'Cahaya merambat lurus: mengapa bayangan terbentuk dan berubah ukuran | PRISM',
      subtitle: 'Percobaan senter dan bayangan tangan · konsep IPA',
      desc: 'Mengapa cahaya merambat lurus? Dengan tiga karton berlubang dan sebuah senter, kamu membuktikan bahwa cahaya merambat lurus, lalu mengetahui mengapa bayangan terbentuk dan mengapa ukurannya berubah, dijelaskan agar mudah dipahami siswa SD.',
      definition: 'Perambatan lurus cahaya adalah sifat cahaya yang bergerak dalam garis lurus tanpa berbelok di dalam bahan yang seragam seperti udara; jika cahaya terhalang benda yang tidak tembus cahaya, di belakang benda itu terbentuk bagian gelap yang tidak terkena cahaya dari sumber tersebut, yaitu bayangan.',
      level: 'Kelas 5–6 SD',
      minutes: '15 menit',
      materials: 'Satu senter, tiga lembar karton bergelombang atau kertas hitam yang sama besar (tumpuk ketiganya lalu lubangi sekaligus dengan ujung pensil agar lubangnya sama tinggi), plastisin atau penjepit, seutas benang, dinding putih atau selembar kertas putih, benda seperti tangan atau mainan, penggaris, dan ruangan yang gelap.',
      curriculum: 'Halaman ini berkaitan dengan Kurikulum Merdeka. Di SD, mata pelajaran IPAS fase C (kelas 5–6) membahas cahaya dan sifat-sifatnya, termasuk cahaya yang merambat lurus dan terbentuknya bayangan; kedua percobaan di halaman ini sesuai untuk tingkat itu. Di SMP, IPA fase D membahas cahaya lebih dalam, dan model sinar cahaya yang merambat lurus dipakai untuk menjelaskan bayangan serta gerhana.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Ada dua hal yang akan kamu lakukan. Pertama, buktikan apakah cahaya bergerak lurus, lalu lihat bagaimana bayangan berubah.'],
        ['h3', '1. Cahaya hanya lewat jika lubang-lubangnya sejajar dalam satu garis'],
        ['ol', [
          'Tumpuk tiga lembar karton atau kertas hitam, lalu lubangi bagian tengahnya dengan ujung pensil sehingga lubangnya sama tinggi. Berdirikan di atas meja dengan plastisin dan atur agar lubang-lubangnya membentuk satu garis. Jika benang dimasukkan ke lubang-lubang itu dan ditarik kencang, kamu bisa tahu apakah lubangnya sudah segaris; setelah dicek, lepaskan benangnya. Di belakang karton ketiga, berdirikan selembar kertas putih (layar).',
          'Gelapkan ruangan, letakkan senter di garis yang dibentuk lubang-lubang itu, dekat dengan lubang karton pertama, lalu nyalakan. Lihat apakah muncul titik cahaya kecil yang redup di layar.',
          'Geser karton tengah ke samping lebih jauh dari lebar satu lubang sehingga lubangnya keluar dari garis, lalu sorotkan lagi. Lihat apakah titik cahaya di layar masih ada.',
        ]],
        ['h3', '2. Ukuran dan bentuk bayangan'],
        ['ol', [
          'Di ruangan yang gelap, sorotkan senter ke dinding putih. Angkat satu tangan yang terbuka di antara senter dan dinding, lalu lihat bayangan di dinding.',
          'Dekatkan tangan ke senter, lalu jauhkan ke arah dinding. Perhatikan bagaimana ukuran dan tepi bayangan berubah.',
          'Bentuk tanganmu seperti burung atau kelinci, lalu minta orang lain menebaknya dari bayangan.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan menyorotkan senter langsung ke mata orang. Lubang sebaiknya dibuat oleh orang dewasa dengan ujung pensil yang runcing atau pelubang kertas, dan jangan memakai laser pointer. Saat gerhana pun, jangan melihat Matahari dengan mata telanjang atau tanpa pelindung yang tepat.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Pada percobaan pertama, cahaya hanya sampai ke layar ketika ketiga lubang berada dalam satu garis. Ketika lubang tengah digeser jauh ke samping, cahaya terhalang. Itu karena cahaya tidak berbelok mengikuti lubang, tetapi bergerak dalam <strong>garis lurus</strong>. Inilah <strong>perambatan lurus cahaya</strong>. Di dalam bahan yang sama di mana-mana, seperti udara, cahaya merambat lurus.'],
        ['p', 'Bayangan pada percobaan kedua terbentuk karena alasan yang sama. Cahaya dari senter bergerak lurus sampai terhalang tanganmu. Tidak ada cahaya yang menembus tangan, sehingga di dinding di belakang tangan terbentuk bagian gelap yang tidak terkena cahaya. Itulah <strong>bayangan</strong>. Bayangan bukan sesuatu yang baru muncul, melainkan tempat yang tidak terkena cahaya.'],
        ['p', 'Jika tangan didekatkan ke senter, bayangan menjadi lebih besar. Kalau senter dianggap sebagai satu titik, cahaya yang menyebar dari titik itu lewat menyentuh tepi tanganmu dan terus bergerak lurus, sehingga makin dekat tangan ke sumber cahaya, makin lebar cahaya yang melewati tepi tangan itu menyebar saat sampai di dinding. Jika tangan ditempelkan ke dinding, bayangan hampir sama besar dengan tangan dan tepinya juga lebih tajam.'],
        ['p', 'Tepi bayangan makin kabur jika sumber cahayanya makin besar. Sumber cahaya yang hampir berupa titik, seperti satu LED kecil, menghasilkan bayangan yang tajam, sedangkan lampu neon yang lebar atau langit berawan menghasilkan bayangan bertepi kabur. Sumber cahaya yang besar menyinari tepi benda dari banyak arah, sehingga di sekeliling bagian yang benar-benar gelap muncul bagian remang-remang tempat cahaya hanya terhalang sebagian.'],
        ['h3', 'Bayangan dan gerhana'],
        ['p', 'Gerhana matahari terjadi ketika Bulan berada di antara Matahari dan Bumi sehingga bayangan Bulan jatuh di sebagian Bumi. Gerhana bulan terjadi ketika Bulan masuk ke dalam bayangan Bumi. Bayangan di luar angkasa bekerja dengan prinsip yang sama seperti bayangan tanganmu.'],

        ['h2', 'Di mana perambatan lurus cahaya terlihat?'],
        ['ul', [
          '<strong>Berkas sinar matahari di sela awan</strong>: cahaya matahari dihamburkan oleh debu dan butiran air di udara sehingga jalurnya yang lurus tampak seperti garis-garis, dan bagian gelap di antara garis-garis itu adalah bayangan awan.',
          '<strong>Jam matahari</strong>: karena Bumi berputar, Matahari tampak bergerak di langit, dan arah serta panjang bayangan tongkatnya berubah.',
          '<strong>Memeriksa kelurusan</strong>: ketika tukang kayu melihat sebilah papan dari ujung ke ujung dengan satu mata untuk memeriksa apakah papan itu bengkok, ia memanfaatkan sifat cahaya yang datang dalam garis lurus.',
        ]],

        ['h2', 'Satu adegan dalam game'],
        ['p', 'Di PRISM, puzzle cahaya buatan A Driven, berkas cahaya bergerak lurus ke satu arah mengikuti petak-petak. Berkas itu tidak berbelok sendiri sampai bertemu kepingan seperti cermin atau prisma; kamu harus mengetuk kepingan yang bisa diputar, seperti cermin, untuk mengubah jalur cahaya. Jika cahaya mengenai dinding, kristal, atau sumber cahaya, cahaya berhenti di situ.'],
        ['p', 'Di dalam game tidak ada bayangan. Bagian di belakang dinding tidak menjadi gelap; cahaya hanya berhenti di dinding. Meski begitu, gagasan bahwa “cahaya bergerak lurus dan berhenti di tempat ia terhalang” membuat papan puzzle lebih mudah dibaca. Mulailah dari sumber cahaya dan ikuti dengan matamu sejauh mana cahaya bergerak lurus. Setelah itu, lanjutkan ke halaman <a href="/id/learn/reflection/">pemantulan</a> untuk membelokkan jalur cahaya dengan cermin, dan coba juga <a href="/id/daily/">puzzle cahaya hari ini</a>.'],
      ],
      check: [
        {
          q: 'Pada percobaan tiga karton berlubang, mengapa cahaya tidak sampai ke layar jika karton tengah digeser jauh ke samping?',
          a: 'Cahaya bergerak dalam garis lurus sehingga tidak bisa berbelok mengikuti lubang. Jika lubang-lubangnya tidak lagi segaris, cahaya terhalang oleh karton tengah.',
        },
        {
          q: 'Mengapa bayangan terbentuk?',
          a: 'Cahaya bergerak lurus, dan jika terhalang benda yang tidak tembus cahaya, cahaya tidak sampai ke bagian di belakang benda itu. Bagian yang tidak terkena cahaya itulah bayangan.',
        },
        {
          q: 'Jika tangan didekatkan ke senter, apa yang terjadi pada bayangan di dinding?',
          a: 'Bayangan menjadi lebih besar. Makin dekat tangan ke sumber cahaya, makin lebar cahaya yang lewat lurus di tepi tangan menyebar sebelum sampai di dinding.',
        },
      ],
      differs: [
        'Di dalam game, cahaya bergerak mengikuti petak hanya ke atas, bawah, kiri, atau kanan. Cahaya dari bola lampu atau senter sungguhan menyebar ke segala arah.',
        'Satu berkas cahaya di dalam game adalah garis dengan satu arah, dan lebar fisik maupun kekuatannya tidak dihitung. Cahaya sungguhan makin lemah saat menyebar.',
        'Di dalam game tidak ada bayangan. Cahaya yang mengenai dinding atau kristal hanya berhenti di situ, dan bagian di belakangnya tidak digambar lebih gelap.',
        'Cahaya sungguhan juga tidak selalu bergerak lurus. Di tempat bahan yang dilaluinya berganti, misalnya saat masuk dari udara ke air, cahaya berbelok (pembiasan), dan game ini tidak menghitung pembelokan seperti itu.',
      ],
    },

    de: {
      title: 'Geradlinige Ausbreitung des Lichts und Schatten',
      seoTitle: 'Licht breitet sich geradlinig aus: Warum Schatten entstehen und ihre Größe ändern | PRISM',
      subtitle: 'Experiment mit Taschenlampe und Handschatten · Sachthema',
      desc: 'Warum breitet sich Licht geradlinig aus? Mit drei gelochten Karten und einer Taschenlampe prüfst du, dass Licht geradeaus geht, und erfährst, warum Schatten entstehen und warum sich ihre Größe ändert – so erklärt, dass es auch Grundschulkinder verstehen.',
      definition: 'Die geradlinige Ausbreitung des Lichts ist die Eigenschaft, dass sich Licht in einem gleichmäßigen Stoff wie Luft auf einer geraden Linie ausbreitet, ohne abzuknicken; wird es von einem undurchsichtigen Gegenstand aufgehalten, entsteht dahinter ein dunkler Bereich, den das Licht dieser Lichtquelle nicht erreicht: der Schatten.',
      level: 'Klasse 5 und 6',
      minutes: '15 Minuten',
      materials: 'Eine Taschenlampe, drei gleich große Stücke Wellpappe oder schwarzes Papier (lege sie übereinander und stich mit einer Bleistiftspitze ein kleines Loch durch alle drei, damit die Löcher auf gleicher Höhe liegen), Knete oder Klammern, ein Stück Faden, eine weiße Wand oder ein weißes Blatt Papier, ein Gegenstand wie deine Hand oder ein Spielzeug, ein Lineal und ein dunkler Raum.',
      curriculum: 'Die Seite passt zu den Lehrplänen der Länder, die sich je nach Bundesland unterscheiden. In der Grundschule geht es im Sachunterricht um Licht und Schatten: Lichtquellen, die geradlinige Ausbreitung des Lichts und die Entstehung von Schatten. Die beiden Experimente auf dieser Seite passen zu diesem Niveau. In der Sekundarstufe I greift der Physikunterricht im Bereich Optik die geradlinige Ausbreitung des Lichts und das Modell des Lichtstrahls wieder auf, mit dem sich Schatten sowie Sonnen- und Mondfinsternisse erklären lassen.',
      body: [
        ['h2', 'Ein kleines Experiment'],
        ['p', 'Du machst zwei Dinge. Zuerst prüfst du, ob Licht geradeaus geht, danach schaust du, wie sich ein Schatten verändert.'],
        ['h3', '1. Licht kommt nur durch, wenn die Löcher in einer Reihe liegen'],
        ['ol', [
          'Lege die drei Stücke Pappe oder schwarzes Papier übereinander und stich mit einer Bleistiftspitze ein Loch in die Mitte; so liegen die Löcher auf gleicher Höhe. Stelle sie mit Knete auf dem Tisch auf und richte sie so aus, dass die Löcher in einer Reihe liegen. Wenn du einen Faden durch die Löcher ziehst und ihn straff spannst, siehst du, ob sie auf einer Linie liegen; danach nimmst du den Faden wieder heraus. Hinter die dritte Pappe stellst du ein weißes Blatt Papier (den Schirm).',
          'Mach den Raum dunkel, halte die Taschenlampe auf die Linie, die die Löcher bilden, dicht an das Loch der ersten Pappe, und schalte sie ein. Schau, ob auf dem Schirm ein kleiner, schwacher Lichtfleck erscheint.',
          'Schiebe die mittlere Pappe um mehr als die Breite eines Lochs zur Seite, sodass ihr Loch aus der Reihe gerät, und leuchte noch einmal. Schau, ob der Lichtfleck auf dem Schirm noch da ist.',
        ]],
        ['h3', '2. Größe und Form des Schattens'],
        ['ol', [
          'Leuchte in einem dunklen Raum mit der Taschenlampe auf eine weiße Wand. Halte eine offene Hand zwischen Taschenlampe und Wand und schau dir den Schatten an der Wand an.',
          'Bring die Hand nah an die Taschenlampe und dann weiter weg zur Wand hin. Achte darauf, wie sich die Größe und der Rand des Schattens verändern.',
          'Forme mit deinen Händen einen Vogel oder einen Hasen und lass jemanden am Schatten erraten, was es ist.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Leuchte niemandem mit der Taschenlampe direkt in die Augen. Die Löcher sollte ein Erwachsener mit einer spitzen Bleistiftspitze oder einem Locher machen, und benutze keinen Laserpointer. Schau auch bei einer Sonnenfinsternis nie ohne geeigneten Schutz oder mit bloßem Auge in die Sonne.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Im ersten Experiment kam das Licht nur dann auf dem Schirm an, wenn alle drei Löcher in einer Reihe lagen. Als das mittlere Loch weit zur Seite geschoben wurde, wurde das Licht aufgehalten. Das Licht hat sich nicht gebogen, um den Löchern zu folgen, sondern ist auf einer <strong>geraden Linie</strong> gegangen. Das ist die <strong>geradlinige Ausbreitung des Lichts</strong>. In einem Stoff, der überall gleich ist, wie Luft, geht Licht geradeaus.'],
        ['p', 'Der Schatten im zweiten Experiment entsteht aus demselben Grund. Das Licht der Taschenlampe geht geradeaus, bis deine Hand es aufhält. Durch die Hand kommt kein Licht hindurch, deshalb entsteht an der Wand hinter ihr ein dunkler Bereich, den das Licht nicht erreicht. Das ist der <strong>Schatten</strong>. Ein Schatten ist nichts Neues, das entsteht, sondern die Stelle, an die kein Licht gelangt.'],
        ['p', 'Wenn du die Hand näher an die Taschenlampe bringst, wird der Schatten größer. Stellst du dir die Taschenlampe als einen Punkt vor, streift das Licht, das sich von diesem Punkt ausbreitet, den Rand deiner Hand und geht geradeaus weiter. Je näher die Hand an der Lichtquelle ist, desto weiter ist dieses Licht auseinandergelaufen, wenn es an der Wand ankommt. Hältst du die Hand dicht an die Wand, ist der Schatten fast so groß wie die Hand, und sein Rand ist schärfer.'],
        ['p', 'Der Rand des Schattens wird umso unschärfer, je größer die Lichtquelle ist. Eine fast punktförmige Lichtquelle wie eine einzelne kleine LED wirft einen scharfen Schatten, eine breite Leuchtstoffröhre oder ein bewölkter Himmel dagegen Schatten mit unscharfem Rand. Eine große Lichtquelle beleuchtet den Rand eines Gegenstands aus vielen Richtungen, deshalb entsteht um den ganz dunklen Teil herum ein Halbschatten, in dem nur ein Teil des Lichts abgedeckt ist.'],
        ['h3', 'Schatten und Finsternisse'],
        ['p', 'Eine Sonnenfinsternis entsteht, wenn sich der Mond zwischen Sonne und Erde schiebt und sein Schatten auf einen Teil der Erde fällt. Eine Mondfinsternis entsteht, wenn der Mond in den Schatten der Erde gerät. Schatten im Weltall funktionieren genauso wie der Schatten deiner Hand.'],

        ['h2', 'Wo zeigt sich die geradlinige Ausbreitung?'],
        ['ul', [
          '<strong>Sonnenstrahlen zwischen Wolken</strong>: Das Sonnenlicht wird an Staub und Wassertröpfchen in der Luft gestreut, deshalb sieht man seinen geraden Weg als Linien, und die dunklen Streifen dazwischen sind die Schatten der Wolken.',
          '<strong>Sonnenuhr</strong>: Weil sich die Erde dreht, scheint die Sonne über den Himmel zu wandern, und der Schatten des Stabs ändert Richtung und Länge.',
          '<strong>Prüfen, ob etwas gerade ist</strong>: Wenn ein Tischler mit einem Auge an einem Brett entlangpeilt, um zu sehen, ob es verzogen ist, nutzt er, dass das Licht geradlinig zu ihm kommt.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'In PRISM, dem Lichtpuzzle von A Driven, geht ein Lichtstrahl entlang der Felder geradeaus in eine Richtung. Er knickt nicht von selbst ab, bis er auf ein Teil wie einen Spiegel oder ein Prisma trifft; du musst ein drehbares Teil wie einen Spiegel antippen, um den Weg des Lichts zu ändern. Trifft der Strahl auf eine Wand, einen Kristall oder eine Lichtquelle, endet er dort.'],
        ['p', 'Im Spiel gibt es keine Schatten. Der Bereich hinter einer Wand wird nicht dunkler; das Licht hört einfach an der Wand auf. Trotzdem macht der Gedanke „Licht geht geradeaus und endet dort, wo es aufgehalten wird“ die Spielfelder leichter lesbar. Beginne bei einer Lichtquelle und verfolge mit den Augen, wie weit der Strahl geradeaus geht. Danach kannst du auf der Seite zur <a href="/de/learn/reflection/">Reflexion</a> den Weg des Lichts mit einem Spiegel umlenken, und probiere auch die <a href="/de/daily/">Lichtpuzzles des Tages</a> aus.'],
      ],
      check: [
        {
          q: 'Warum kommt beim Experiment mit den drei gelochten Karten kein Licht mehr auf dem Schirm an, wenn du die mittlere Karte weit zur Seite schiebst?',
          a: 'Licht breitet sich auf einer geraden Linie aus und kann sich nicht biegen, um den Löchern zu folgen. Wenn die Löcher nicht mehr in einer Reihe liegen, hält die mittlere Karte das Licht auf.',
        },
        {
          q: 'Warum entsteht ein Schatten?',
          a: 'Licht geht geradeaus, und wenn ein undurchsichtiger Gegenstand es aufhält, erreicht es den Bereich hinter dem Gegenstand nicht. Dieser Bereich, den das Licht nicht erreicht, ist der Schatten.',
        },
        {
          q: 'Was passiert mit dem Schatten an der Wand, wenn du die Hand näher an die Taschenlampe bringst?',
          a: 'Der Schatten wird größer. Je näher die Hand an der Lichtquelle ist, desto weiter läuft das Licht, das geradlinig am Rand der Hand vorbeigeht, auseinander, bevor es an der Wand ankommt.',
        },
      ],
      differs: [
        'Im Spiel geht das Licht entlang der Felder nur nach oben, unten, links oder rechts. Das Licht einer echten Glühbirne oder Taschenlampe breitet sich in alle Richtungen aus.',
        'Ein Lichtstrahl im Spiel ist eine Linie mit nur einer Richtung, und seine physikalische Breite oder Stärke wird nicht berechnet. Echtes Licht wird schwächer, je weiter es sich ausbreitet.',
        'Im Spiel gibt es keine Schatten. Licht, das auf eine Wand oder einen Kristall trifft, endet einfach dort, und der Bereich dahinter wird nicht dunkler gezeichnet.',
        'Auch echtes Licht geht nicht immer geradeaus. Wo der Stoff wechselt, durch den es geht, etwa beim Übergang von Luft in Wasser, wird es abgelenkt (Brechung), und das Spiel berechnet diese Richtungsänderung nicht.',
      ],
    },

    'pt-BR': {
      title: 'A propagação retilínea da luz e as sombras',
      seoTitle: 'A luz se propaga em linha reta: por que as sombras se formam e mudam de tamanho | PRISM',
      subtitle: 'Experimento com lanterna e sombras com as mãos · conceito de ciências',
      desc: 'Por que a luz anda em linha reta? Com três cartões furados e uma lanterna, você comprova que a luz se propaga em linha reta e descobre por que as sombras se formam e por que o tamanho delas muda, com uma explicação que qualquer estudante do Ensino Fundamental entende.',
      definition: 'A propagação retilínea da luz é a propriedade de a luz avançar em linha reta, sem se desviar, dentro de um material uniforme como o ar; quando um objeto opaco bloqueia a passagem, forma-se atrás dele uma região escura aonde a luz daquela fonte não chega: a sombra.',
      level: '5.º e 6.º anos do Ensino Fundamental',
      minutes: '15 minutos',
      materials: 'Uma lanterna, três pedaços iguais de papelão ondulado ou de papel preto (empilhe os três e faça com a ponta de um lápis um furinho que atravesse todos, assim os furos ficam na mesma altura), massinha de modelar ou prendedores, um pedaço de linha, uma parede branca ou uma folha de papel branco, um objeto como a sua mão ou um brinquedo, uma régua e um cômodo escuro.',
      curriculum: 'Esta página se relaciona com a BNCC. Em Ciências, nos anos iniciais do Ensino Fundamental, as crianças observam a luz e seus efeitos, como a passagem da luz pelos objetos e a formação de sombras; os dois experimentos desta página combinam com esse nível. Nos anos finais, Ciências estuda a luz com mais detalhe, e o modelo do raio de luz que avança em linha reta ajuda a explicar as sombras e os eclipses.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Você vai fazer duas coisas. Primeiro, verifica se a luz anda em linha reta e, depois, observa como uma sombra muda.'],
        ['h3', '1. A luz só passa se os furos estiverem em fila'],
        ['ol', [
          'Empilhe os três pedaços de papelão ou papel preto e faça um furo no meio com a ponta de um lápis: assim os furos ficam na mesma altura. Deixe-os em pé sobre a mesa com massinha e posicione-os de modo que os furos fiquem em fila. Se você passar uma linha pelos furos e esticá-la bem, vai saber se estão em linha reta; depois de conferir, tire a linha. Atrás do terceiro papelão, coloque em pé uma folha de papel branco (a tela).',
          'Escureça o cômodo, coloque a lanterna na linha formada pelos furos, bem perto do furo do primeiro papelão, e acenda. Veja se aparece na tela um ponto de luz pequeno e fraco.',
          'Desloque o papelão do meio para o lado, mais do que a largura de um furo, para que o furo saia da fila, e ilumine de novo. Veja se o ponto de luz continua na tela.',
        ]],
        ['h3', '2. O tamanho e a forma da sombra'],
        ['ol', [
          'Em um cômodo escuro, aponte a lanterna para uma parede branca. Coloque uma mão aberta entre a lanterna e a parede e observe a sombra na parede.',
          'Aproxime a mão da lanterna e depois afaste-a em direção à parede. Repare como mudam o tamanho e a borda da sombra.',
          'Faça com as mãos a forma de um passarinho ou de um coelho e peça para alguém adivinhar o que é olhando a sombra.',
        ]],
        ['note', '<strong>Segurança</strong>: nunca aponte a lanterna diretamente para os olhos de alguém. Os furos devem ser feitos por um adulto, com a ponta afiada de um lápis ou com um furador, e não use apontador laser. Nem durante um eclipse olhe para o Sol a olho nu ou sem a proteção adequada.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'No primeiro experimento, a luz só chegou à tela quando os três furos estavam em fila. Quando o furo do meio foi bem deslocado para o lado, a luz ficou bloqueada. A luz não fez uma curva para seguir os furos: ela avançou em <strong>linha reta</strong>. Isso é a <strong>propagação retilínea da luz</strong>. Em um material que é igual em todos os lugares, como o ar, a luz anda em linha reta.'],
        ['p', 'A sombra do segundo experimento se forma pelo mesmo motivo. A luz da lanterna anda em linha reta até a sua mão bloquear a passagem. Nenhuma luz atravessa a mão, então na parede, atrás dela, fica uma região escura aonde a luz não chega. Isso é a <strong>sombra</strong>. A sombra não é algo novo que aparece: é o lugar aonde a luz não chega.'],
        ['p', 'Se você aproxima a mão da lanterna, a sombra fica maior. Se imaginar a lanterna como um ponto, a luz que sai desse ponto passa raspando a borda da sua mão e continua em linha reta; quanto mais perto a mão está da fonte de luz, mais essa luz já se abriu quando chega à parede. Se você encostar a mão na parede, a sombra fica quase do mesmo tamanho da mão e a borda fica mais nítida.'],
        ['p', 'A borda da sombra fica mais borrada quanto maior é a fonte de luz. Uma fonte quase pontual, como um único LED pequeno, faz uma sombra nítida; uma lâmpada fluorescente comprida ou um céu nublado fazem sombras de borda difusa. Uma fonte grande ilumina a borda do objeto de muitas direções, então em volta da parte totalmente escura aparece uma região de penumbra, onde só uma parte da luz é bloqueada.'],
        ['h3', 'As sombras e os eclipses'],
        ['p', 'Um eclipse solar acontece quando a Lua fica entre o Sol e a Terra e a sombra dela cai sobre uma parte da Terra. Um eclipse lunar acontece quando a Lua entra na sombra da Terra. As sombras no espaço funcionam do mesmo jeito que a sombra da sua mão.'],

        ['h2', 'Onde a propagação em linha reta aparece?'],
        ['ul', [
          '<strong>Raios de sol entre as nuvens</strong>: a luz do sol se espalha na poeira e nas gotinhas de água do ar, por isso o caminho reto dela aparece como linhas, e as faixas escuras entre elas são as sombras das nuvens.',
          '<strong>Relógio de sol</strong>: como a Terra gira, o Sol parece se mover no céu, e a sombra da haste muda de direção e de comprimento.',
          '<strong>Conferir se algo está reto</strong>: quando um marceneiro olha uma tábua de ponta a ponta com um olho só para ver se está empenada, ele aproveita o fato de a luz chegar até ele em linha reta.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'Em PRISM, o quebra-cabeça de luz da A Driven, o feixe de luz avança pelas casas em uma só direção e em linha reta. Ele não muda de direção sozinho até encontrar uma peça como um espelho ou um prisma; você precisa tocar em uma peça que pode girar, como um espelho, para mudar o caminho da luz. Quando o feixe chega a uma parede, a um cristal ou a uma fonte de luz, ele termina ali.'],
        ['p', 'No jogo não há sombras. A região atrás de uma parede não fica escura: a luz simplesmente para na parede. Mesmo assim, a ideia de que “a luz anda em linha reta e, se algo bloqueia, termina ali” deixa os tabuleiros mais fáceis de ler. Comece em uma fonte de luz e siga com os olhos até onde o feixe vai em linha reta. Depois, na página da <a href="/pt-BR/learn/reflection/">reflexão</a>, desvie o caminho da luz com um espelho, e experimente também os <a href="/pt-BR/daily/">quebra-cabeças de luz do dia</a>.'],
      ],
      check: [
        {
          q: 'No experimento dos três cartões furados, se você deslocar bastante para o lado o cartão do meio, por que a luz deixa de chegar à tela?',
          a: 'A luz avança em linha reta e não consegue fazer uma curva para seguir os furos. Quando os furos deixam de estar em fila, o cartão do meio bloqueia a luz.',
        },
        {
          q: 'Por que uma sombra se forma?',
          a: 'A luz anda em linha reta e, se um objeto opaco bloqueia a passagem, ela não chega à região atrás dele. Essa região aonde a luz não chega é a sombra.',
        },
        {
          q: 'Se você aproxima a mão da lanterna, o que acontece com a sombra na parede?',
          a: 'A sombra fica maior. Quanto mais perto a mão está da fonte de luz, mais se abre a luz que passa em linha reta pela borda da mão antes de chegar à parede.',
        },
      ],
      differs: [
        'No jogo, a luz avança pelas casas só para cima, para baixo, para a esquerda ou para a direita. A luz de uma lâmpada ou de uma lanterna de verdade se espalha em todas as direções.',
        'Um feixe do jogo é uma linha com uma só direção, e a largura física e a intensidade dele não são calculadas. A luz de verdade vai ficando mais fraca à medida que se espalha.',
        'No jogo não há sombras. A luz que chega a uma parede ou a um cristal simplesmente termina ali, e a região de trás não é desenhada mais escura.',
        'A luz de verdade também não anda sempre em linha reta. Onde muda o material por onde ela passa, como ao entrar do ar na água, ela se desvia (refração), e o jogo não calcula essa mudança de direção.',
      ],
    },

    vi: {
      title: 'Ánh sáng truyền thẳng và bóng tối',
      seoTitle: 'Ánh sáng truyền theo đường thẳng: vì sao hình thành bóng và vì sao bóng đổi kích thước | PRISM',
      subtitle: 'Thí nghiệm với đèn pin và bóng bàn tay · kiến thức khoa học',
      desc: 'Vì sao ánh sáng đi thẳng? Với ba tấm bìa đục lỗ và một chiếc đèn pin, bạn tự kiểm chứng rằng ánh sáng truyền theo đường thẳng và tìm hiểu vì sao bóng hình thành, vì sao kích thước của bóng thay đổi, bằng lời giải thích mà học sinh phổ thông nào cũng hiểu.',
      definition: 'Sự truyền thẳng của ánh sáng là tính chất ánh sáng đi theo đường thẳng, không bị lệch, trong một môi trường đồng đều như không khí; khi một vật không trong suốt chắn đường, phía sau nó hình thành một vùng tối mà ánh sáng từ nguồn đó không tới được: đó là bóng.',
      level: 'Lớp 5–6 · THCS',
      minutes: '15 phút',
      materials: 'Một chiếc đèn pin, ba mảnh bìa các-tông hoặc giấy đen giống nhau (xếp chồng cả ba lên nhau và dùng đầu bút chì chọc một lỗ nhỏ xuyên qua tất cả, như vậy các lỗ sẽ ở cùng độ cao), đất nặn hoặc kẹp, một đoạn chỉ, một bức tường trắng hoặc một tờ giấy trắng, một vật như bàn tay bạn hay một món đồ chơi, một cây thước và một căn phòng tối.',
      curriculum: 'Trang này liên quan đến Chương trình giáo dục phổ thông 2018. Ở môn Khoa học bậc tiểu học, học sinh quan sát ánh sáng và tác dụng của nó, như việc ánh sáng đi qua các vật và sự hình thành bóng; hai thí nghiệm trong trang này phù hợp với cấp học đó. Ở THCS, môn Khoa học tự nhiên tìm hiểu ánh sáng chi tiết hơn, và mô hình tia sáng đi theo đường thẳng giúp giải thích bóng tối và các hiện tượng nhật thực, nguyệt thực.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Bạn sẽ làm hai việc. Trước tiên, kiểm tra xem ánh sáng có đi thẳng không, sau đó quan sát bóng thay đổi như thế nào.'],
        ['h3', '1. Ánh sáng chỉ đi qua khi các lỗ thẳng hàng'],
        ['ol', [
          'Xếp chồng ba mảnh bìa hoặc giấy đen lên nhau và dùng đầu bút chì chọc một lỗ ở giữa: như vậy các lỗ ở cùng độ cao. Dùng đất nặn dựng chúng đứng trên bàn và đặt sao cho các lỗ thẳng hàng. Nếu bạn luồn một sợi chỉ qua các lỗ và căng thật thẳng, bạn sẽ biết chúng có thẳng hàng không; kiểm tra xong thì bỏ sợi chỉ ra. Phía sau mảnh bìa thứ ba, dựng đứng một tờ giấy trắng (màn hứng).',
          'Làm tối căn phòng, đặt đèn pin trên đường thẳng đi qua các lỗ, thật sát lỗ của mảnh bìa thứ nhất, rồi bật lên. Xem trên màn có hiện một vệt sáng nhỏ, mờ không.',
          'Dịch mảnh bìa ở giữa sang bên, nhiều hơn bề rộng của một lỗ, để lỗ của nó lệch khỏi hàng, rồi chiếu lại. Xem vệt sáng còn trên màn không.',
        ]],
        ['h3', '2. Kích thước và hình dạng của bóng'],
        ['ol', [
          'Trong căn phòng tối, chiếu đèn pin vào bức tường trắng. Đặt một bàn tay xòe ra giữa đèn pin và bức tường rồi quan sát bóng trên tường.',
          'Đưa bàn tay lại gần đèn pin, rồi lại đưa ra xa về phía bức tường. Để ý kích thước và đường viền của bóng thay đổi thế nào.',
          'Dùng hai tay tạo hình một chú chim hay một chú thỏ và nhờ ai đó nhìn cái bóng đoán xem đó là gì.',
        ]],
        ['note', '<strong>An toàn</strong>: không bao giờ chiếu đèn pin thẳng vào mắt người khác. Các lỗ nên do người lớn đục, bằng đầu nhọn của bút chì hoặc dụng cụ đục lỗ, và không dùng bút laser. Ngay cả khi có nhật thực, cũng không nhìn thẳng vào Mặt Trời bằng mắt thường hay khi không có dụng cụ bảo vệ phù hợp.'],

        ['h2', 'Chuyện gì đã xảy ra?'],
        ['p', 'Ở thí nghiệm đầu tiên, ánh sáng chỉ tới được màn khi cả ba lỗ thẳng hàng. Khi lỗ ở giữa bị dịch hẳn sang bên, ánh sáng bị chắn lại. Ánh sáng không uốn cong để đi theo các lỗ: nó đi theo <strong>đường thẳng</strong>. Đó là <strong>sự truyền thẳng của ánh sáng</strong>. Trong một môi trường đồng đều ở mọi chỗ như không khí, ánh sáng đi theo đường thẳng.'],
        ['p', 'Bóng ở thí nghiệm thứ hai hình thành vì cùng một lý do. Ánh sáng từ đèn pin đi theo đường thẳng cho đến khi bàn tay bạn chắn đường. Không có ánh sáng nào xuyên qua bàn tay, nên trên tường, phía sau nó, có một vùng tối mà ánh sáng không tới được. Đó là <strong>bóng</strong>. Bóng không phải là thứ gì mới xuất hiện: nó là nơi ánh sáng không tới.'],
        ['p', 'Nếu bạn đưa bàn tay lại gần đèn pin, bóng to hơn. Hãy hình dung đèn pin là một điểm: ánh sáng đi ra từ điểm đó lướt qua mép bàn tay bạn và tiếp tục theo đường thẳng; bàn tay càng gần nguồn sáng, ánh sáng ấy khi tới tường đã càng loe rộng ra. Nếu bạn áp bàn tay vào tường, bóng gần bằng bàn tay và đường viền rõ nét hơn.'],
        ['p', 'Nguồn sáng càng lớn thì đường viền của bóng càng nhòe. Một nguồn gần như là một điểm, như một bóng LED nhỏ, tạo ra bóng rõ nét; một bóng đèn huỳnh quang dài hay một bầu trời nhiều mây tạo ra bóng có viền mờ. Nguồn lớn chiếu sáng mép của vật từ nhiều hướng, nên quanh phần tối hoàn toàn xuất hiện một vùng nửa tối, nơi chỉ một phần ánh sáng bị chắn.'],
        ['h3', 'Bóng và nhật thực, nguyệt thực'],
        ['p', 'Nhật thực xảy ra khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất và bóng của nó đổ lên một phần của Trái Đất. Nguyệt thực xảy ra khi Mặt Trăng đi vào bóng của Trái Đất. Bóng trong không gian hoạt động giống hệt bóng bàn tay của bạn.'],

        ['h2', 'Sự truyền thẳng xuất hiện ở đâu?'],
        ['ul', [
          '<strong>Những tia nắng xuyên qua các đám mây</strong>: ánh sáng Mặt Trời bị tán xạ trên bụi và những giọt nước nhỏ trong không khí, nên đường đi thẳng của nó hiện ra thành những vệt, và các dải tối xen giữa là bóng của mây.',
          '<strong>Đồng hồ mặt trời</strong>: vì Trái Đất quay, Mặt Trời dường như di chuyển trên bầu trời, và bóng của chiếc cọc đổi hướng và đổi độ dài.',
          '<strong>Kiểm tra xem một vật có thẳng không</strong>: khi một người thợ mộc nhắm một mắt nhìn dọc theo tấm ván để xem nó có cong vênh không, ông ấy tận dụng việc ánh sáng đến mắt mình theo đường thẳng.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Trong PRISM, trò chơi giải đố ánh sáng của A Driven, tia sáng đi qua các ô theo một hướng và theo đường thẳng. Nó không tự đổi hướng cho đến khi gặp một mảnh như gương hay lăng kính; bạn cần chạm vào một mảnh có thể xoay, như gương, để đổi đường đi của ánh sáng. Khi tia sáng tới một bức tường, một tinh thể hoặc một nguồn sáng, nó kết thúc ở đó.'],
        ['p', 'Trong trò chơi không có bóng. Vùng phía sau một bức tường không tối đi: ánh sáng đơn giản là dừng lại ở bức tường. Dù vậy, ý tưởng “ánh sáng đi thẳng và nếu có gì chắn thì kết thúc ở đó” giúp bạn đọc các bàn chơi dễ hơn. Hãy bắt đầu từ một nguồn sáng và dùng mắt đi theo tia sáng đến chỗ nó đi thẳng được. Sau đó, ở trang về <a href="/vi/learn/reflection/">sự phản xạ</a>, hãy đổi đường đi của ánh sáng bằng một tấm gương, và thử cả <a href="/vi/daily/">câu đố ánh sáng mỗi ngày</a>.'],
      ],
      check: [
        {
          q: 'Trong thí nghiệm với ba tấm bìa đục lỗ, nếu bạn dịch hẳn tấm bìa ở giữa sang bên, vì sao ánh sáng không tới được màn nữa?',
          a: 'Ánh sáng đi theo đường thẳng và không uốn cong để đi theo các lỗ. Khi các lỗ không còn thẳng hàng, tấm bìa ở giữa chắn mất ánh sáng.',
        },
        {
          q: 'Vì sao bóng được hình thành?',
          a: 'Ánh sáng đi theo đường thẳng, và nếu một vật không trong suốt chắn đường thì ánh sáng không tới được vùng phía sau nó. Vùng mà ánh sáng không tới được đó chính là bóng.',
        },
        {
          q: 'Nếu bạn đưa bàn tay lại gần đèn pin thì bóng trên tường thế nào?',
          a: 'Bóng to hơn. Bàn tay càng gần nguồn sáng thì ánh sáng đi thẳng qua mép bàn tay càng loe rộng ra trước khi tới tường.',
        },
      ],
      differs: [
        'Trong trò chơi, ánh sáng đi qua các ô chỉ theo hướng lên, xuống, sang trái hoặc sang phải. Ánh sáng của một bóng đèn hay một chiếc đèn pin thật tỏa ra mọi hướng.',
        'Một tia sáng trong trò chơi là một đường chỉ có một hướng, và bề rộng vật lí cũng như cường độ của nó không được tính. Ánh sáng thật yếu dần đi khi lan rộng ra.',
        'Trong trò chơi không có bóng. Ánh sáng tới một bức tường hay một tinh thể đơn giản là kết thúc ở đó, và vùng phía sau không được vẽ tối hơn.',
        'Ánh sáng thật cũng không phải lúc nào cũng đi thẳng. Ở chỗ môi trường nó đi qua thay đổi, như khi đi từ không khí vào nước, nó bị lệch hướng (khúc xạ), và trò chơi không tính sự đổi hướng này.',
      ],
    },

    it: {
      title: 'La propagazione rettilinea della luce e le ombre',
      seoTitle: 'La luce si propaga in linea retta: perché si formano le ombre e perché cambiano di dimensione | PRISM',
      subtitle: 'Esperimento con la torcia e ombre con le mani · concetto di scienze',
      desc: 'Perché la luce va in linea retta? Con tre cartoncini forati e una torcia verifichi che la luce si propaga in linea retta e scopri perché si formano le ombre e perché cambia la loro dimensione, con una spiegazione che capisce qualsiasi studente di primaria e secondaria.',
      definition: 'La propagazione rettilinea della luce è la proprietà della luce di procedere in linea retta, senza deviare, in un mezzo uniforme come l’aria; quando un oggetto opaco ostacola il cammino, dietro di esso si forma una zona buia in cui la luce di quella sorgente non arriva: l’ombra.',
      level: 'Classi quarta e quinta della primaria · scuola secondaria di primo grado',
      minutes: '15 minuti',
      materials: 'Una torcia, tre pezzi uguali di cartone ondulato o di carta nera (impilali e fai con la punta di una matita un forellino che li attraversi tutti, così i fori sono alla stessa altezza), pongo o mollette, un pezzo di filo, una parete bianca o un foglio di carta bianca, un oggetto come la tua mano o un giocattolo, un righello e una stanza buia.',
      curriculum: 'Questa pagina si collega alle Indicazioni nazionali. In scienze, nella scuola primaria, i bambini osservano la luce e i suoi effetti, come il passaggio della luce attraverso gli oggetti e la formazione delle ombre; i due esperimenti di questa pagina sono adatti a quel livello. Nella scuola secondaria di primo grado, scienze studia la luce in modo più dettagliato, e il modello del raggio di luce che procede in linea retta aiuta a spiegare le ombre e le eclissi.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Farai due cose. Prima verifichi se la luce va in linea retta, poi osservi come cambia un’ombra.'],
        ['h3', '1. La luce passa solo se i fori sono allineati'],
        ['ol', [
          'Impila i tre pezzi di cartone o di carta nera e fai un foro al centro con la punta di una matita: così i fori sono alla stessa altezza. Mettili in piedi sul tavolo con il pongo e posizionali in modo che i fori siano allineati. Se fai passare un filo attraverso i fori e lo tendi bene, saprai se sono in linea retta; dopo aver controllato, togli il filo. Dietro il terzo cartone metti in piedi un foglio di carta bianca (lo schermo).',
          'Oscura la stanza, metti la torcia sulla linea formata dai fori, vicinissima al foro del primo cartone, e accendila. Guarda se sullo schermo compare un puntino di luce piccolo e debole.',
          'Sposta di lato il cartone di mezzo, più della larghezza di un foro, in modo che il suo foro esca dalla fila, e illumina di nuovo. Guarda se il puntino di luce c’è ancora sullo schermo.',
        ]],
        ['h3', '2. La dimensione e la forma dell’ombra'],
        ['ol', [
          'In una stanza buia, punta la torcia contro una parete bianca. Metti una mano aperta tra la torcia e la parete e osserva l’ombra sulla parete.',
          'Avvicina la mano alla torcia e poi allontanala verso la parete. Nota come cambiano la dimensione e il bordo dell’ombra.',
          'Con le mani fai la forma di un uccellino o di un coniglio e chiedi a qualcuno di indovinare che cos’è guardando l’ombra.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non puntare mai la torcia direttamente negli occhi di qualcuno. I fori devono essere fatti da un adulto, con la punta affilata di una matita o con una perforatrice, e non usare un puntatore laser. Nemmeno durante un’eclissi guardare il Sole a occhio nudo o senza la protezione adeguata.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'Nel primo esperimento la luce è arrivata allo schermo solo quando i tre fori erano allineati. Quando il foro di mezzo è stato spostato bene di lato, la luce è stata bloccata. La luce non ha fatto una curva per seguire i fori: è andata in <strong>linea retta</strong>. Questa è la <strong>propagazione rettilinea della luce</strong>. In un materiale uguale in ogni punto, come l’aria, la luce va in linea retta.'],
        ['p', 'L’ombra del secondo esperimento si forma per lo stesso motivo. La luce della torcia va in linea retta finché la tua mano non le sbarra la strada. Nessuna luce attraversa la mano, quindi sulla parete, dietro di essa, resta una zona buia in cui la luce non arriva. Questa è l’<strong>ombra</strong>. L’ombra non è qualcosa di nuovo che appare: è il luogo in cui la luce non arriva.'],
        ['p', 'Se avvicini la mano alla torcia, l’ombra diventa più grande. Se immagini la torcia come un punto, la luce che parte da quel punto sfiora il bordo della tua mano e prosegue in linea retta; più la mano è vicina alla sorgente di luce, più questa luce si è già aperta quando arriva alla parete. Se appoggi la mano alla parete, l’ombra è quasi della stessa dimensione della mano e il bordo è più netto.'],
        ['p', 'Il bordo dell’ombra è più sfumato quanto più grande è la sorgente di luce. Una sorgente quasi puntiforme, come un singolo piccolo LED, fa un’ombra nitida; una lunga lampada fluorescente o un cielo nuvoloso fanno ombre dal bordo sfumato. Una sorgente grande illumina il bordo dell’oggetto da molte direzioni, quindi intorno alla parte completamente buia compare una zona di penombra, dove solo una parte della luce è bloccata.'],
        ['h3', 'Le ombre e le eclissi'],
        ['p', 'Un’eclissi di Sole avviene quando la Luna si trova tra il Sole e la Terra e la sua ombra cade su una parte della Terra. Un’eclissi di Luna avviene quando la Luna entra nell’ombra della Terra. Le ombre nello spazio funzionano come l’ombra della tua mano.'],

        ['h2', 'Dove si vede la propagazione in linea retta?'],
        ['ul', [
          '<strong>I raggi di sole tra le nuvole</strong>: la luce del sole si diffonde sulla polvere e sulle goccioline d’acqua dell’aria, perciò il suo percorso rettilineo appare come linee, e le fasce scure in mezzo sono le ombre delle nuvole.',
          '<strong>La meridiana</strong>: poiché la Terra ruota, il Sole sembra muoversi nel cielo, e l’ombra dell’asta cambia direzione e lunghezza.',
          '<strong>Controllare se qualcosa è dritto</strong>: quando un falegname guarda un’asse da un’estremità all’altra con un occhio solo per vedere se è storta, sfrutta il fatto che la luce gli arriva in linea retta.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'In PRISM, il puzzle di luce di A Driven, il raggio di luce avanza attraverso le caselle in una sola direzione e in linea retta. Non cambia direzione da solo finché non incontra un pezzo come uno specchio o un prisma; devi toccare un pezzo che può ruotare, come uno specchio, per cambiare il percorso della luce. Quando il raggio arriva a una parete, a un cristallo o a una sorgente di luce, finisce lì.'],
        ['p', 'Nel gioco non ci sono ombre. La zona dietro una parete non diventa buia: la luce semplicemente si ferma alla parete. Eppure l’idea che «la luce va in linea retta e, se qualcosa la blocca, finisce lì» rende i campi di gioco più facili da leggere. Parti da una sorgente di luce e segui con lo sguardo fin dove il raggio va dritto. Poi, nella pagina sulla <a href="/it/learn/reflection/">riflessione</a>, devia il percorso della luce con uno specchio, e prova anche gli <a href="/it/daily/">enigmi del giorno</a>.'],
      ],
      check: [
        {
          q: 'Nell’esperimento con i tre cartoncini forati, se sposti molto di lato il cartoncino di mezzo, perché la luce non arriva più allo schermo?',
          a: 'La luce va in linea retta e non riesce a fare una curva per seguire i fori. Quando i fori non sono più allineati, il cartoncino di mezzo blocca la luce.',
        },
        {
          q: 'Perché si forma un’ombra?',
          a: 'La luce va in linea retta e, se un oggetto opaco ostacola il cammino, non arriva alla zona dietro di esso. Quella zona in cui la luce non arriva è l’ombra.',
        },
        {
          q: 'Se avvicini la mano alla torcia, che cosa succede all’ombra sulla parete?',
          a: 'L’ombra diventa più grande. Più la mano è vicina alla sorgente di luce, più si apre la luce che passa in linea retta rasente al bordo della mano prima di arrivare alla parete.',
        },
      ],
      differs: [
        'Nel gioco la luce avanza attraverso le caselle solo verso l’alto, verso il basso, a sinistra o a destra. La luce di una lampadina o di una torcia vera si diffonde in tutte le direzioni.',
        'Un raggio del gioco è una linea con una sola direzione, e la sua larghezza fisica e la sua intensità non vengono calcolate. La luce vera si indebolisce man mano che si diffonde.',
        'Nel gioco non ci sono ombre. La luce che arriva a una parete o a un cristallo finisce semplicemente lì, e la zona dietro non è disegnata più scura.',
        'Neanche la luce vera va sempre in linea retta. Dove cambia il materiale che attraversa, come quando passa dall’aria all’acqua, devia (rifrazione), e il gioco non calcola questo cambio di direzione.',
      ],
    },

    tr: {
      title: 'Işığın doğrusal yayılması ve gölgeler',
      seoTitle: 'Işık doğrusal yolla yayılır: gölgeler neden oluşur ve boyutları neden değişir | PRISM',
      subtitle: 'Fenerle deney ve el gölgeleri · fen kavramı',
      desc: 'Işık neden düz gider? Delikli üç kartonla ve bir fenerle ışığın doğrusal yolla yayıldığını kendin kanıtlar, gölgelerin neden oluştuğunu ve boyutlarının neden değiştiğini her öğrencinin anlayacağı bir açıklamayla öğrenirsin.',
      definition: 'Işığın doğrusal yayılması, ışığın havaya benzer düzgün bir ortamda sapmadan düz bir çizgide ilerleme özelliğidir; opak bir cisim yolu kapattığında cismin arkasında o kaynağın ışığının ulaşamadığı karanlık bir bölge oluşur: gölge.',
      level: '5–6. sınıf · ortaokul',
      minutes: '15 dakika',
      materials: 'Bir fener, aynı boyda üç parça oluklu karton ya da siyah kâğıt (üçünü üst üste koy ve bir kurşun kalemin ucuyla hepsini delen küçük bir delik aç; böylece delikler aynı yükseklikte olur), oyun hamuru ya da mandal, bir parça ip, beyaz bir duvar ya da beyaz bir kâğıt, elin ya da bir oyuncak gibi bir cisim, bir cetvel ve karanlık bir oda.',
      curriculum: 'Bu sayfa MEB Fen Bilimleri Dersi Öğretim Programı ile ilgilidir. İlkokul düzeyinde Fen Bilimleri dersinde çocuklar ışığı ve etkilerini gözlemler; ışığın cisimlerden geçmesi ve gölge oluşması bunlardandır, bu sayfadaki iki deney bu düzeye uygundur. Ortaokulda Fen Bilimleri ışığı daha ayrıntılı ele alır; ışığın doğrusal yolla ilerleyen ışın modeli gölgeleri ve tutulmaları açıklamaya yardım eder.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'İki şey yapacaksın. Önce ışığın düz gidip gitmediğini kontrol edeceksin, sonra bir gölgenin nasıl değiştiğini izleyeceksin.'],
        ['h3', '1. Işık yalnızca delikler hizalıysa geçer'],
        ['ol', [
          'Üç karton ya da siyah kâğıt parçasını üst üste koy ve bir kurşun kalemin ucuyla ortadan bir delik aç: böylece delikler aynı yükseklikte olur. Hamurla masanın üzerinde dik tut ve delikler aynı hizada olacak şekilde yerleştir. Deliklerden bir ip geçirip iyice gerersen deliklerin düz bir hatta olup olmadığını anlarsın; kontrol ettikten sonra ipi çıkar. Üçüncü kartonun arkasına beyaz bir kâğıdı (perde) dik koy.',
          'Odayı karart, feneri deliklerin oluşturduğu hatta, ilk kartonun deliğine çok yakın yerleştir ve yak. Perdede küçük ve soluk bir ışık noktası belirip belirmediğine bak.',
          'Ortadaki kartonu bir deliğin genişliğinden daha fazla yana kaydır; deliği sıradan çıksın. Yine aydınlat. Işık noktasının perdede hâlâ olup olmadığına bak.',
        ]],
        ['h3', '2. Gölgenin boyutu ve biçimi'],
        ['ol', [
          'Karanlık bir odada feneri beyaz bir duvara tut. Fenerle duvar arasına açık bir elini koy ve duvardaki gölgeyi izle.',
          'Elini fenere yaklaştır, sonra duvara doğru uzaklaştır. Gölgenin boyutunun ve kenarının nasıl değiştiğine dikkat et.',
          'Ellerinle bir kuş ya da tavşan biçimi yap ve birinden gölgeye bakarak ne olduğunu tahmin etmesini iste.',
        ]],
        ['note', '<strong>Güvenlik</strong>: feneri hiç kimsenin gözüne doğrudan tutma. Delikleri bir yetişkin kurşun kalemin sivri ucuyla ya da delgeçle açmalı; lazer işaretçi kullanma. Tutulma sırasında bile Güneş’e çıplak gözle ya da uygun koruma olmadan bakma.'],

        ['h2', 'Ne oldu?'],
        ['p', 'İlk deneyde ışık perdeye yalnızca üç delik hizalıyken ulaştı. Ortadaki delik iyice yana kaydırıldığında ışık engellendi. Işık delikleri izlemek için bir kıvrım yapmadı: <strong>düz bir çizgide</strong> ilerledi. Buna <strong>ışığın doğrusal yayılması</strong> denir. Her yerde aynı olan bir ortamda, örneğin havada, ışık düz bir çizgide gider.'],
        ['p', 'İkinci deneydeki gölge de aynı nedenle oluşur. Fenerin ışığı, elin yolu kapatana kadar düz bir çizgide gider. Elinden hiç ışık geçmez, bu yüzden duvarda, elinin arkasında ışığın ulaşamadığı karanlık bir bölge kalır. Bu <strong>gölge</strong>dir. Gölge yeni ortaya çıkan bir şey değildir: ışığın ulaşmadığı yerdir.'],
        ['p', 'Elini fenere yaklaştırırsan gölge büyür. Feneri bir nokta olarak düşün: bu noktadan çıkan ışık elinin kenarına sürtünerek geçer ve düz bir çizgide devam eder; el ışık kaynağına ne kadar yakınsa bu ışık duvara vardığında o kadar çok açılmıştır. Elini duvara dayarsan gölge neredeyse elin kadar olur ve kenarı daha net görünür.'],
        ['p', 'Işık kaynağı büyüdükçe gölgenin kenarı daha bulanık olur. Küçük tek bir LED gibi neredeyse noktasal bir kaynak keskin bir gölge yapar; uzun bir floresan lamba ya da bulutlu bir gökyüzü kenarı yumuşak gölgeler yapar. Büyük bir kaynak cismin kenarını birçok yönden aydınlatır, bu yüzden tamamen karanlık kısmın çevresinde ışığın yalnızca bir kısmının engellendiği yarı gölge bölgesi oluşur.'],
        ['h3', 'Gölgeler ve tutulmalar'],
        ['p', 'Güneş tutulması, Ay’ın Güneş ile Dünya arasına girip gölgesinin Dünya’nın bir bölümüne düşmesiyle olur. Ay tutulması ise Ay’ın Dünya’nın gölgesine girmesiyle olur. Uzaydaki gölgeler, elinin gölgesiyle aynı şekilde işler.'],

        ['h2', 'Doğrusal yayılma nerelerde görülür?'],
        ['ul', [
          '<strong>Bulutların arasından gelen güneş ışınları</strong>: güneş ışığı havadaki toz ve küçük su damlacıklarında saçılır, bu yüzden düz yolu çizgiler hâlinde görünür; aradaki karanlık şeritler bulutların gölgeleridir.',
          '<strong>Güneş saati</strong>: Dünya döndüğü için Güneş gökyüzünde hareket ediyormuş gibi görünür ve çubuğun gölgesi yön ve uzunluk değiştirir.',
          '<strong>Bir şeyin düz olup olmadığını kontrol etmek</strong>: bir marangoz bir tahtanın eğri olup olmadığını görmek için tahtaya bir ucundan tek gözüyle baktığında, ışığın gözüne düz bir çizgide ulaşmasından yararlanır.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'A Driven’ın ışık bulmacası PRISM’de ışık ışını kareler boyunca tek bir yönde ve düz bir çizgide ilerler. Ayna ya da prizma gibi bir parçayla karşılaşana kadar kendiliğinden yön değiştirmez; ışığın yolunu değiştirmek için ayna gibi dönebilen bir parçaya dokunman gerekir. Işın bir duvara, bir kristale ya da bir ışık kaynağına geldiğinde orada biter.'],
        ['p', 'Oyunda gölge yoktur. Bir duvarın arkasındaki bölge kararmaz: ışık duvarda yalnızca durur. Yine de “ışık düz gider ve bir şey engellerse orada biter” fikri tahtaları okumayı kolaylaştırır. Bir ışık kaynağından başla ve ışının düz gittiği yere kadar gözünle izle. Sonra <a href="/tr/learn/reflection/">yansıma</a> sayfasında ışığın yolunu bir aynayla değiştir; <a href="/tr/daily/">günün bulmacasını</a> da dene.'],
      ],
      check: [
        {
          q: 'Delikli üç kartonla yapılan deneyde ortadaki kartonu epey yana kaydırırsan ışık neden perdeye ulaşmaz?',
          a: 'Işık düz bir çizgide gider ve delikleri izlemek için kıvrılamaz. Delikler aynı hizada olmayınca ortadaki karton ışığı engeller.',
        },
        {
          q: 'Gölge neden oluşur?',
          a: 'Işık düz bir çizgide gider ve opak bir cisim yolu kapatırsa cismin arkasındaki bölgeye ulaşmaz. Işığın ulaşmadığı bu bölge gölgedir.',
        },
        {
          q: 'Elini fenere yaklaştırırsan duvardaki gölgeye ne olur?',
          a: 'Gölge büyür. El ışık kaynağına ne kadar yakınsa, elin kenarından düz geçen ışık duvara varmadan önce o kadar çok açılır.',
        },
      ],
      differs: [
        'Oyunda ışık kareler boyunca yalnızca yukarı, aşağı, sola ya da sağa ilerler. Gerçek bir ampulün ya da fenerin ışığı her yöne yayılır.',
        'Oyundaki bir ışın tek yönlü bir çizgidir ve fiziksel genişliği ile şiddeti hesaplanmaz. Gerçek ışık yayıldıkça zayıflar.',
        'Oyunda gölge yoktur. Bir duvara ya da kristale ulaşan ışık orada biter ve arkadaki bölge daha koyu çizilmez.',
        'Gerçek ışık da her zaman düz gitmez. Geçtiği ortamın değiştiği yerde, örneğin havadan suya girerken, yön değiştirir (kırılma) ve oyun bu yön değişimini hesaplamaz.',
      ],
    },

    'zh-Hant': {
      title: '光的直線前進與影子',
      seoTitle: '光沿直線前進與影子：影子是怎麼形成的，為什麼會變大變小 | PRISM',
      subtitle: '手電筒和手影實驗 · 科學概念',
      desc: '光為什麼沿直線前進？用三張打孔卡片和手電筒做實驗，驗證光沿直線前進，再講清楚影子是怎麼形成的、影子的大小為什麼會變化，國小學生也能看懂。',
      definition: '光的直線前進是指光在空氣這樣均勻的物質中不轉彎、沿直線前進的性質；光被不透明的物體擋住時，物體後面這個光源的光照不到的暗區就是影子。',
      level: '國小中高年級 · 國中',
      minutes: '15 分鐘',
      materials: '手電筒 1 支，大小相同的瓦楞紙板或黑紙 3 張（三張疊在一起，用鉛筆尖一次在同樣的高度戳一個小孔），黏土或夾子，線 1 條，白牆或白紙，手或玩具等物體，尺，一間暗的房間。',
      curriculum: '與 108 課綱自然科學領域有關。國小階段的「光與影像」觀察光沿直線前進的現象，知道光被物體擋住會形成影子，影子的大小和方向會隨光源位置變化。國中階段的「光的反射與折射」學習光在同一種均勻介質中沿直線前進，用光線表示光的行進路徑，並用它解釋影子、日食和月食等現象。本頁的實驗和關於影子的說明對應這些內容。',
      body: [
        ['h2', '一個小實驗'],
        ['p', '做兩件事。先確認光是不是沿直線前進，再看影子會怎麼變化。'],
        ['h3', '1. 小孔排成一直線，光才能通過'],
        ['ol', [
          '把三張瓦楞紙板或黑紙疊在一起，用鉛筆尖在中間戳一個孔，三個孔就在同樣的高度。用黏土把它們立在桌上，讓三個孔排成一直線。把線穿過小孔再拉緊，就能知道是否排成了一直線，確認後把線抽出來。在第三張紙後面立一張白紙當螢幕。',
          '把房間調暗，把手電筒放在小孔連成的那條直線上，貼近第一張紙的小孔照過去。看螢幕上有沒有出現一個又小又暗的光點。',
          '把中間那張紙向旁邊移動，移動的距離比一個孔的寬度大，讓小孔離開那條直線，然後再照一次。看螢幕上的光點還在不在。',
        ]],
        ['h3', '2. 影子的大小和樣子'],
        ['ol', [
          '在暗的房間裡，用手電筒照向白牆。在手電筒和牆之間張開一隻手，看牆上出現的影子。',
          '把手移近手電筒，再移遠靠近牆。看影子的大小和邊緣怎麼變化。',
          '用手比出小鳥或兔子的樣子，讓同伴看影子猜一猜。',
        ]],
        ['note', '<strong>安全</strong>：不要把手電筒的光直接照向別人的眼睛。小孔由大人用尖鉛筆或打孔器來戳，不要使用雷射筆。發生日食時也不要用眼睛直接看太陽，沒有專用的護目工具時不要觀看。'],

        ['h2', '發生了什麼事'],
        ['p', '第一個實驗中，只有三個小孔排成一直線時，光才照到螢幕上。把中間的小孔向旁邊移開一大段，光就被擋住了。這是因為光不會順著小孔轉彎，而是沿著<strong>直線</strong>前進。這就是<strong>光的直線前進</strong>。在空氣這樣處處相同的物質中，光沿直線前進。'],
        ['p', '第二個實驗中的影子也是同樣的道理。手電筒發出的光沿直線前進，被手擋住了。沒有光能穿過手，所以手後面的牆上出現了光照不到的暗區。這就是<strong>影子</strong>。影子不是新出現的什麼東西，而是光沒有照到的地方。'],
        ['p', '手移近手電筒時，影子會變大。如果把手電筒看成一個點，從這一點向外散開的光擦過手的邊緣後繼續沿直線前進，所以手離光源越近，經過手邊緣的光到達牆面時張開得越大。手貼近牆時，影子和手差不多大，邊緣也更清楚。'],
        ['p', '光源越大，影子的邊緣越模糊。像一顆小 LED 這樣接近一個點的光源，會形成邊緣清楚的影子；寬大的日光燈或陰天的天空，會形成邊緣模糊的影子。大光源從許多方向照到物體的邊緣，所以在全黑的部分周圍，會出現一圈只有一部分光被擋住的、半明半暗的區域。'],
        ['h3', '影子與日食、月食'],
        ['p', '月球運行到太陽和地球之間，月球的影子落到地球的一部分上，就是日食。月球進入地球的影子裡，就是月食。宇宙中的影子和手影的道理是一樣的。'],

        ['h2', '光的直線前進用在哪裡'],
        ['ul', [
          '<strong>從雲縫裡照下來的光束</strong>：陽光被空氣中的灰塵和小水滴散射，看起來是一條條直線，光束之間較暗的部分是雲的影子。',
          '<strong>日晷</strong>：地球自轉，太陽看起來在移動，日晷上指針影子的方向和長短也隨之變化，人們利用這一點來計時。',
          '<strong>檢查是否筆直</strong>：木匠閉上一隻眼，從木板的一頭看到另一頭，檢查木板有沒有彎，也是利用了光沿直線射來的性質。',
        ]],

        ['h2', '遊戲裡的場景'],
        ['p', '在 A Driven 的光線謎題遊戲 PRISM 裡，光束沿著格子朝一個方向筆直前進。在遇到鏡子、稜鏡等零件之前，光不會自己轉彎；點一下鏡子這類可以轉動的零件，光的路線才會改變。光照到牆、水晶或光源，就在那裡結束。'],
        ['p', '遊戲裡沒有影子。牆後面並不會變暗，只是光在牆那裡停下了。不過，記住「光沿直線前進，被擋住就在那裡結束」，關卡就更容易看懂。從光源出發，用眼睛跟著光看它能筆直走到哪裡。接著可以到<a href="/zh-Hant/learn/reflection/">光的反射</a>頁面用鏡子讓光轉彎，也可以試試<a href="/zh-Hant/daily/">今日光線謎題</a>。'],
      ],
      check: [
        {
          q: '用三張打孔卡片做實驗時，把中間的卡片向旁邊移開一大段，為什麼光就照不到螢幕上了？',
          a: '光沿直線前進，不能順著小孔轉彎。小孔不在一直線上時，光就被中間的卡片擋住了。',
        },
        {
          q: '影子是怎麼形成的？',
          a: '光沿直線前進，被不透明的物體擋住後，物體後面就照不到光。光照不到的那部分就是影子。',
        },
        {
          q: '把手移近手電筒，牆上的影子會怎樣？',
          a: '影子會變大。手離光源越近，經過手邊緣沿直線前進的光到達牆面時散開得越大。',
        },
      ],
      differs: [
        '遊戲裡的光只沿格子向上、下、左、右前進。真實的燈泡或手電筒發出的光會向四面八方散開。',
        '遊戲裡的一條光束是一個方向上的線，不計算它的實際寬度和強弱。真實的光在散開的過程中會逐漸變弱。',
        '遊戲裡沒有影子。照到牆或水晶上的光只是在那裡結束，不會畫出後面變暗的樣子。',
        '真實的光也不總是沿直線前進。光從空氣進入水中時，在物質改變的地方會發生偏折（折射），遊戲不計算這種偏折。',
      ],
    },
    th: {
      title: 'แสงเคลื่อนที่เป็นเส้นตรงและเงา',
      seoTitle: 'แสงเคลื่อนที่เป็นเส้นตรงและเงา: เงาเกิดขึ้นได้อย่างไร และทำไมจึงใหญ่ขึ้นหรือเล็กลง | PRISM',
      subtitle: 'การทดลองด้วยไฟฉายและเงามือ · แนวคิดวิทยาศาสตร์',
      desc: 'ทำไมแสงจึงเคลื่อนที่เป็นเส้นตรง ทดลองกับการ์ดเจาะรู 3 แผ่นและไฟฉายเพื่อยืนยันว่าแสงเดินทางเป็นเส้นตรง แล้วอธิบายว่าเงาเกิดขึ้นเพราะอะไรและขนาดของเงาเปลี่ยนไปเพราะอะไร ให้นักเรียนระดับประถมก็เข้าใจได้',
      definition: 'การเคลื่อนที่เป็นเส้นตรงของแสงคือสมบัติที่แสงเดินทางเป็นเส้นตรงโดยไม่หักเหในตัวกลางที่สม่ำเสมออย่างอากาศ และเมื่อแสงถูกวัตถุทึบแสงกั้น ด้านหลังวัตถุจะเกิดบริเวณมืดที่แสงจากแหล่งกำเนิดนั้นส่องไปไม่ถึง เรียกว่าเงา',
      level: 'ประถมศึกษาตอนปลาย (ป.5–6)',
      minutes: '15 นาที',
      materials: 'ไฟฉาย 1 กระบอก กระดาษลูกฟูกหรือกระดาษสีดำขนาดเท่ากัน 3 แผ่น (ซ้อนกันทั้งสามแผ่นแล้วใช้ปลายดินสอเจาะรูเล็ก ๆ ทีเดียวให้อยู่ระดับเดียวกัน) ดินน้ำมันหรือคลิป เชือกหรือด้าย 1 เส้น ผนังสีขาวหรือกระดาษขาว วัตถุอย่างมือหรือของเล่น ไม้บรรทัด และห้องมืด',
      curriculum: 'เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง ในระดับประถมศึกษา นักเรียนสังเกตการเคลื่อนที่เป็นเส้นตรงของแสงและการเกิดเงาเมื่อแสงถูกวัตถุกั้น ซึ่งตรงกับการทดลองสองอย่างในหน้านี้ ในระดับมัธยมศึกษาตอนต้น เรื่องแสงลงลึกขึ้น แบบจำลองรังสีของแสงที่เคลื่อนที่เป็นเส้นตรงช่วยอธิบายเงาและคราส',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ลองทำสองอย่าง อย่างแรกตรวจว่าแสงไปเป็นเส้นตรงหรือไม่ อย่างที่สองดูว่าเงาเปลี่ยนไปอย่างไร'],
        ['h3', '1. แสงผ่านได้ต่อเมื่อรูเรียงเป็นแนวเดียวกัน'],
        ['ol', [
          'ซ้อนกระดาษลูกฟูกหรือกระดาษสีดำ 3 แผ่น แล้วใช้ปลายดินสอเจาะรูตรงกลาง รูทั้งสามจะอยู่ระดับเดียวกัน ใช้ดินน้ำมันตั้งไว้บนโต๊ะแล้วปรับให้รูเรียงเป็นแนวเดียวกัน ร้อยเชือกผ่านรูแล้วดึงให้ตึงก็จะรู้ว่ารูเรียงเป็นแนวเดียวกันหรือไม่ เมื่อตรวจแล้วให้ดึงเชือกออก ตั้งกระดาษขาว (จอรับภาพ) ไว้หลังกระดาษแผ่นที่สาม',
          'ทำให้ห้องมืด แล้วส่องไฟฉายจากแนวที่รูทั้งหลายเรียงกัน โดยจ่อใกล้รูของกระดาษแผ่นแรก ดูว่าบนจอรับภาพเกิดจุดแสงเล็ก ๆ จาง ๆ หรือไม่',
          'เลื่อนกระดาษแผ่นกลางไปด้านข้างให้มากกว่าความกว้างของรู 1 รู เพื่อให้รูหลุดจากแนว แล้วส่องอีกครั้ง ดูว่าบนจอรับภาพยังมีจุดแสงอยู่หรือไม่',
        ]],
        ['h3', '2. ขนาดและรูปร่างของเงา'],
        ['ol', [
          'ในห้องมืด ส่องไฟฉายไปที่ผนังสีขาว กางมือข้างหนึ่งไว้ระหว่างไฟฉายกับผนัง แล้วดูเงาที่เกิดบนผนัง',
          'เลื่อนมือเข้าใกล้ไฟฉาย แล้วเลื่อนออกไปใกล้ผนัง ดูว่าขนาดและขอบของเงาเปลี่ยนไปอย่างไร',
          'ใช้มือทำเป็นรูปนกหรือกระต่าย แล้วทายจากเงา',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามส่องแสงไฟฉายเข้าตาใครโดยตรง ให้ผู้ใหญ่เป็นผู้เจาะรูด้วยปลายดินสอแหลมหรือที่เจาะรู ห้ามใช้เลเซอร์พอยน์เตอร์ แม้ในช่วงสุริยคราสก็ห้ามมองดวงอาทิตย์ด้วยตาเปล่าหรือโดยไม่มีอุปกรณ์ป้องกัน'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'ในการทดลองแรก แสงตกถึงจอรับภาพก็ต่อเมื่อรูเรียงเป็นแนวเดียวกัน เมื่อเลื่อนรูตรงกลางไปด้านข้างมาก แสงก็ถูกกั้น เพราะแสงไม่ได้โค้งตามรู แต่เคลื่อนที่เป็น<strong>เส้นตรง</strong> นี่คือ<strong>การเคลื่อนที่เป็นเส้นตรงของแสง</strong> ในตัวกลางที่เหมือนกันทุกแห่งอย่างอากาศ แสงเดินทางเป็นเส้นตรง'],
        ['p', 'เงาในการทดลองที่สองก็เกิดจากเหตุผลเดียวกัน แสงจากไฟฉายเคลื่อนที่เป็นเส้นตรงแล้วถูกมือกั้น ไม่มีแสงทะลุผ่านมือได้ ผนังด้านหลังมือจึงมีบริเวณมืดที่แสงส่องไปไม่ถึง นี่คือ<strong>เงา</strong> เงาไม่ใช่สิ่งใหม่ที่เกิดขึ้น แต่เป็นที่ซึ่งแสงส่องไปไม่ถึง'],
        ['p', 'เมื่อนำมือเข้าใกล้ไฟฉาย เงาจะใหญ่ขึ้น ถ้ามองไฟฉายเป็นจุดจุดเดียว แสงที่กระจายออกจากจุดนั้นเฉียดขอบมือแล้วเดินทางเป็นเส้นตรงต่อไป ดังนั้นยิ่งมืออยู่ใกล้แหล่งกำเนิดแสง แสงที่ผ่านขอบมือก็ยิ่งกางกว้างขึ้นเมื่อไปถึงผนัง เมื่อแนบมือกับผนัง เงาจะมีขนาดเกือบเท่ามือ และขอบจะคมชัดขึ้น'],
        ['p', 'ยิ่งแหล่งกำเนิดแสงใหญ่ ขอบของเงายิ่งพร่า แหล่งกำเนิดแสงที่ใกล้เคียงจุด เช่น หลอด LED ดวงเล็ก ๆ ให้เงาที่ขอบคมชัด ส่วนหลอดฟลูออเรสเซนต์ดวงกว้างหรือท้องฟ้าที่มีเมฆให้เงาที่ขอบพร่า แหล่งกำเนิดแสงขนาดใหญ่ส่องขอบของวัตถุจากหลายทิศทาง จึงเกิดบริเวณสลัวที่แสงถูกบังเพียงบางส่วนรอบ ๆ บริเวณมืดสนิท'],
        ['h3', 'เงากับสุริยคราสและจันทรคราส'],
        ['p', 'เมื่อดวงจันทร์เข้ามาอยู่ระหว่างดวงอาทิตย์กับโลก และเงาของดวงจันทร์ตกลงบนส่วนหนึ่งของโลก เรียกว่าสุริยคราส เมื่อดวงจันทร์เคลื่อนเข้าไปในเงาของโลก เรียกว่าจันทรคราส เงาในอวกาศก็มีหลักการเดียวกับเงามือ'],

        ['h2', 'การเคลื่อนที่เป็นเส้นตรงของแสงใช้ที่ไหนบ้าง'],
        ['ul', [
          '<strong>ลำแสงที่ส่องลงมาผ่านช่องระหว่างเมฆ</strong>: แสงอาทิตย์กระเจิงด้วยฝุ่นและหยดน้ำเล็ก ๆ ในอากาศ จึงเห็นเป็นเส้นตรง ส่วนบริเวณมืดระหว่างลำแสงคือเงาของเมฆ',
          '<strong>นาฬิกาแดด</strong>: เมื่อโลกหมุนรอบตัวเอง ดวงอาทิตย์ดูเหมือนเคลื่อนที่ ทิศทางและความยาวของเงาแท่งจึงเปลี่ยนไป ซึ่งนำมาใช้บอกเวลา',
          '<strong>การตรวจว่าเป็นเส้นตรงหรือไม่</strong>: ช่างไม้หรี่ตาข้างเดียวมองตามแผ่นไม้จากปลายหนึ่งไปอีกปลายหนึ่งเพื่อตรวจว่าโค้งงอหรือไม่ ก็ใช้สมบัติที่แสงมาเป็นเส้นตรงเช่นกัน',
        ]],

        ['h2', 'ในเกม'],
        ['p', 'ใน PRISM เกมปริศนาแสงของ A Driven ลำแสงเคลื่อนที่ตรงไปตามช่องในทิศทางเดียว ก่อนจะพบชิ้นส่วนอย่างกระจกหรือปริซึม แสงจะไม่เลี้ยวเอง ต้องแตะชิ้นส่วนที่หมุนได้อย่างกระจก เส้นทางของแสงจึงจะเปลี่ยน เมื่อแสงชนกำแพง คริสตัล หรือแหล่งกำเนิดแสง ก็จบอยู่ตรงนั้น'],
        ['p', 'ในเกมไม่มีเงา ด้านหลังกำแพงไม่ได้มืดลง เพียงแต่แสงหยุดที่กำแพง อย่างไรก็ตาม ถ้าจำแนวคิดที่ว่า “แสงไปเป็นเส้นตรง และถ้ามีอะไรกั้นก็จบตรงนั้น” ไว้ ก็จะอ่านกระดานปริศนาได้ง่ายขึ้น ลองเริ่มจากแหล่งกำเนิดแสงแล้วใช้สายตาตามดูว่าแสงตรงไปได้ไกลแค่ไหน จากนั้นไปที่หน้า<a href="/th/learn/reflection/">การสะท้อน</a>เพื่อเปลี่ยนเส้นทางของแสงด้วยกระจก และลองเล่น<a href="/th/daily/">ปริศนาแสงประจำวัน</a>ด้วย'],
      ],
      check: [
        {
          q: 'ในการ์ดเจาะรู 3 แผ่น ถ้าเลื่อนการ์ดแผ่นกลางไปด้านข้างมาก ทำไมแสงจึงไปไม่ถึงจอรับภาพ',
          a: 'แสงเคลื่อนที่เป็นเส้นตรงจึงโค้งตามรูไม่ได้ เมื่อรูไม่อยู่ในแนวเดียวกัน แสงก็ถูกการ์ดแผ่นกลางกั้นไว้',
        },
        {
          q: 'เงาเกิดขึ้นได้อย่างไร',
          a: 'เมื่อแสงเคลื่อนที่เป็นเส้นตรงแล้วถูกวัตถุทึบแสงกั้น ด้านหลังวัตถุจะไม่มีแสงส่องถึง บริเวณที่แสงส่องไม่ถึงนั้นคือเงา',
        },
        {
          q: 'ถ้านำมือเข้าใกล้ไฟฉาย เงาบนผนังจะเป็นอย่างไร',
          a: 'เงาจะใหญ่ขึ้น เพราะยิ่งมืออยู่ใกล้แหล่งกำเนิดแสง แสงที่ผ่านขอบมือเป็นเส้นตรงก็ยิ่งกระจายกว้างขึ้นเมื่อไปถึงผนัง',
        },
      ],
      differs: [
        'ในเกม แสงเคลื่อนที่ไปตามช่องได้เฉพาะขึ้น ลง ซ้าย ขวา แสงจากหลอดไฟหรือไฟฉายจริงกระจายออกไปทุกทิศทาง',
        'ลำแสงหนึ่งลำในเกมคือเส้นในทิศทางเดียว ไม่คิดความกว้างหรือความเข้มทางฟิสิกส์ แสงจริงจะอ่อนลงเรื่อย ๆ ขณะกระจายออก',
        'ในเกมไม่มีเงา แสงที่ชนกำแพงหรือคริสตัลเพียงจบอยู่ตรงนั้น ไม่มีภาพด้านหลังที่มืดลง',
        'แสงจริงก็ไม่ได้เดินทางเป็นเส้นตรงเสมอไป ตรงที่ตัวกลางเปลี่ยน เช่นตอนผ่านจากอากาศลงน้ำ แสงจะหักเห (การหักเห) ซึ่งเกมไม่ได้คำนวณการหักเหเช่นนี้',
      ],
    },
    ru: {
      title: 'Прямолинейное распространение света и тень',
      seoTitle: 'Свет распространяется прямолинейно: почему появляется тень и почему она меняет размер | PRISM',
      subtitle: 'Опыт с фонариком и тенью от руки · понятие из школьной программы',
      desc: 'Почему свет идёт по прямой? Опыт с тремя картонками с отверстиями и фонариком показывает прямолинейное распространение света, а тень от руки объясняет, почему возникает тень и почему она увеличивается или размывается. Объяснение рассчитано на младших школьников.',
      definition: 'Прямолинейное распространение света – это свойство света идти по прямой, не искривляясь, в однородной среде вроде воздуха; когда свет преграждает непрозрачный предмет, позади него возникает тёмная область, куда свет этого источника не попадает, – тень.',
      level: '5–6 классы',
      minutes: '15 минут',
      materials: 'Один фонарик, три одинаковых куска гофрокартона или чёрной бумаги (сложите их стопкой и проколите все три одним движением кончиком карандаша, чтобы отверстия оказались на одной высоте), пластилин или скрепки, чтобы поставить их стоймя, одна нитка, белая стена или лист белой бумаги, предмет вроде руки или игрушки, линейка и тёмная комната.',
      curriculum: 'Относится к ФГОС. В начальной школе (предмет «Окружающий мир») дети наблюдают, как свет распространяется прямолинейно и как образуются тени, когда предмет преграждает свет; два опыта на этой странице подходят для этого уровня. В курсе физики основной школы (раздел «Световые явления») свет изучают подробнее: модель светового луча, идущего по прямой, помогает объяснять тени и затмения.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Нужно сделать две вещи. Сначала проверить, идёт ли свет по прямой, а потом посмотреть, как меняется тень.'],
        ['h3', '1. Свет проходит, только если отверстия стоят в один ряд'],
        ['ol', [
          'Сложите три куска гофрокартона или чёрной бумаги стопкой и проколите в центре кончиком карандаша: отверстия окажутся на одной высоте. Поставьте их на стол с помощью пластилина и расположите так, чтобы отверстия были в один ряд. Если продеть в отверстия нитку и натянуть, будет видно, лежат ли они на одной прямой; проверив, вытащите нитку. За третьим куском поставьте лист белой бумаги (экран).',
          'Затемните комнату и поставьте фонарик на линию, которую образуют отверстия, вплотную к отверстию первого куска, и включите его. Посмотрите, появилось ли на экране маленькое тусклое световое пятнышко.',
          'Сдвиньте средний кусок вбок больше чем на ширину одного отверстия, чтобы его отверстие вышло из ряда, и посветите снова. Посмотрите, осталось ли пятнышко на экране.',
        ]],
        ['h3', '2. Размер и форма тени'],
        ['ol', [
          'В тёмной комнате направьте фонарик на белую стену. Между фонариком и стеной раскройте одну ладонь и посмотрите на тень на стене.',
          'Приблизьте руку к фонарику, а потом отодвиньте её к стене. Посмотрите, как меняются размер тени и её края.',
          'Сложите из руки птицу или зайца и угадывайте фигуру по тени.',
        ]],
        ['note', '<strong>Безопасность</strong>: не направляйте свет фонарика прямо в глаза людям. Отверстия должен проколоть взрослый острым карандашом или дыроколом. Не используйте лазерную указку. Даже во время солнечного затмения нельзя смотреть на Солнце невооружённым глазом или без защитных средств.'],

        ['h2', 'Что произошло'],
        ['p', 'В первом опыте свет доходил до экрана, только когда отверстия стояли в один ряд. Когда среднее отверстие сильно сдвинули вбок, свет оказался перекрыт. Дело в том, что свет не изгибается вслед за отверстиями, а идёт по <strong>прямой</strong>. Это и есть <strong>прямолинейное распространение света</strong>. В среде, везде одинаковой, например в воздухе, свет идёт по прямой.'],
        ['p', 'Тень во втором опыте возникает по той же причине. Свет фонарика идёт по прямой и натыкается на руку. Сквозь руку свет не проходит, поэтому на стене за рукой появляется тёмная область, куда свет не попадает. Это <strong>тень</strong>. Тень – не что-то новое, что появилось, а место, до которого не дошёл свет.'],
        ['p', 'Когда руку приближают к фонарику, тень увеличивается. Если считать фонарик точкой, свет, расходящийся из этой точки, скользит по краю руки и продолжает идти прямо, поэтому чем ближе рука к источнику, тем шире расходится свет, прошедший у края руки, к моменту, когда он достигнет стены. Если приложить руку к стене, тень почти равна руке по размеру, а её края становятся чётче.'],
        ['p', 'Чем больше источник света, тем размытее края тени. Источник, близкий к точке, например один маленький светодиод, даёт тень с чёткими краями, а широкая люминесцентная лампа или облачное небо дают тень с размытыми краями. Большой источник освещает край предмета со многих сторон, поэтому вокруг полностью тёмной области возникает полумрак, где свет закрыт лишь частично.'],
        ['h3', 'Тень, солнечные и лунные затмения'],
        ['p', 'Когда Луна оказывается между Солнцем и Землёй и её тень падает на часть Земли, это солнечное затмение. Когда Луна входит в тень Земли, это лунное затмение. Тени в космосе возникают по тому же принципу, что и тень от руки.'],

        ['h2', 'Где используется прямолинейное распространение света'],
        ['ul', [
          '<strong>Лучи света, пробивающиеся сквозь облака</strong>: солнечный свет рассеивается на пыли и мельчайших капельках воды в воздухе и кажется прямыми полосами, а тёмные промежутки между полосами – это тени облаков.',
          '<strong>Солнечные часы</strong>: из-за вращения Земли Солнце кажется движущимся, поэтому направление и длина тени от стержня меняются; этим пользуются, чтобы определять время.',
          '<strong>Проверка прямолинейности</strong>: когда плотник, прищурив один глаз, смотрит вдоль доски от одного конца к другому, чтобы проверить, не изогнута ли она, он тоже использует то, что свет приходит по прямой.',
        ]],

        ['h2', 'В игре'],
        ['p', 'В световой головоломке PRISM от A Driven луч идёт по клеткам прямо в одном направлении. Пока он не встретит такой элемент, как зеркало или призма, он сам не поворачивает; путь света меняется, только если нажать на поворачиваемый элемент, например на зеркало. Когда свет доходит до стены, кристалла или источника света, он на этом заканчивается.'],
        ['p', 'В игре нет теней. Область за стеной не темнеет: свет просто останавливается у стены. Но если помнить мысль «свет идёт прямо, а если что-то мешает, он на этом заканчивается», поля читать проще. Начните от источника света и проследите глазами, докуда свет идёт по прямой. Затем на странице <a href="/ru/learn/reflection/">«Отражение света»</a> измените путь света с помощью зеркала и попробуйте <a href="/ru/daily/">головоломку дня</a>.'],
      ],
      check: [
        {
          q: 'Почему свет не доходит до экрана, если среднюю из трёх картонок с отверстиями сильно сдвинуть вбок?',
          a: 'Свет идёт по прямой и не может изогнуться вслед за отверстиями. Когда отверстия не лежат на одной прямой, свет упирается в среднюю картонку.',
        },
        {
          q: 'Как возникает тень?',
          a: 'Когда свет, идущий по прямой, упирается в непрозрачный предмет, позади предмета света нет. Эта область, куда свет не попадает, и есть тень.',
        },
        {
          q: 'Что произойдёт с тенью на стене, если приблизить руку к фонарику?',
          a: 'Тень увеличится. Чем ближе рука к источнику света, тем шире расходится свет, прошедший прямо у края руки, к моменту, когда он достигнет стены.',
        },
      ],
      differs: [
        'В игре свет идёт по клеткам только вверх, вниз, влево и вправо. Свет настоящей лампочки или фонарика расходится во все стороны.',
        'Один луч в игре – это линия в одном направлении, физическая ширина и сила света не учитываются. Настоящий свет по мере расхождения постепенно ослабевает.',
        'В игре нет теней. Свет, дошедший до стены или кристалла, просто заканчивается на этом месте; затемнение за ними не рисуется.',
        'Настоящий свет тоже идёт по прямой не всегда. Там, где среда меняется, например когда свет переходит из воздуха в воду, он изгибается (преломление); игра такого изгибания не учитывает.',
      ],
    },
  },
};
