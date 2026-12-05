/**
 * 개념 페이지 9 「빛의 굴절」(`/learn/refraction/`)의 한·영 문구. 게임에 챕터가 없는 교과 개념(OPTICS-SITE.md 3절
 * 「게임에 없지만 교과에 있는 개념」)의 둘째 페이지다. 틀은 다른 개념 페이지와 같고 `chapter: null`이다.
 *
 * ## 게임과 닿는 곳 (prism 저장소, v1.6 브랜치)
 * - 게임은 굴절을 계산하지 않는다. 프리즘 조각이 흰 빛을 색별로 갈라 내보내는 것도 정해진 규칙(`beam.ts`)이지
 *   굴절률 계산이 아니다. 이 페이지는 게임이 굴절을 다룬다고 쓰지 않고, 「게임과 다른 점」에서 분명히 한다.
 * - 직접 해 보기는 엔진 대신 물컵 실험이다(OPTICS-SITE.md 3절: 엔진을 고쳐야 하는 것은 넣지 않는다).
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 빛은 물질마다 속력이 다르다. 물에서는 공기에서의 약 4분의 3이다. 빛이 두 물질의 경계에 비스듬히 들어가면
 *   방향이 꺾인다(굴절). 경계에 수직으로 들어가면 꺾이지 않는다.
 * - 공기에서 물로 들어갈 때는 경계면에 세운 수직선 쪽으로, 물에서 공기로 나올 때는 수직선에서 멀어지는 쪽으로 꺾인다.
 * - 물속 물체는 위에서 내려다보면 실제보다 얕은 곳에 있는 것처럼 보인다(수직에 가깝게 볼 때 약 4분의 3 깊이).
 * - 빛이 색마다 다르게 꺾이는 것이 분산이다(`/learn/dispersion/`). 렌즈와 안경은 굴절을 이용한다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표에 굴절 행이 없어 성취기준 번호를 쓰지 않았다. 같은 문서 3절의 E2 설명(중학교
 *   「빛과 파동」 반사·굴절)만 근거로 「중학교에서 다룬다」고만 썼고 「심화」라고 단정하지 않았다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 굴절·렌즈를 다룬다는 말, 스넬의 법칙 식, 전반사(다음 페이지).
 */
export default {
  slug: 'refraction',
  order: 9,
  chapter: null,
  date: '2026-12-06',
  updated: '2026-12-06',
  langs: ['ko', 'en'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 굴절',
      seoTitle: '빛의 굴절: 물컵 속 동전이 떠 보이는 까닭 | PRISM',
      subtitle: '물컵과 동전 실험 · 교과 개념',
      desc: '빛은 왜 물에 들어갈 때 꺾일까요? 물컵 속 동전이 떠오르는 실험과 연필이 꺾여 보이는 실험으로 빛의 굴절을 확인하고, 수영장이 얕아 보이는 까닭까지 쉽게 설명합니다.',
      definition: '빛의 굴절은 빛이 공기에서 물로 들어갈 때처럼 한 물질에서 다른 물질로 비스듬히 들어가면, 물질마다 빛의 속력이 달라서 두 물질의 경계에서 나아가는 방향이 꺾이는 현상입니다.',
      level: '초등 고학년~중학교',
      minutes: '15분',
      materials: '불투명하고 바닥이 평평한 컵(종이컵도 됩니다) 1개, 동전 1개와 테이프, 물, 투명한 플라스틱 컵(또는 유리컵) 1개, 연필 1자루, 도와줄 친구 1명.',
      curriculum: '한국 중학교 과학 「빛과 파동」에서 반사와 함께 굴절을 다룹니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '두 가지를 해 봅니다. 먼저 물을 붓기 전과 후에 동전이 어떻게 보이는지 보고, 다음에 물속의 연필을 비스듬히 위에서 봅니다.'],
        ['h3', '1. 숨은 동전이 다시 보인다'],
        ['ol', [
          '불투명한 컵 바닥 한가운데에 동전을 테이프로 붙입니다. 컵을 책상 위에 놓습니다.',
          '컵에서 멀어지면서 고개를 낮추어, 컵 가장자리 때문에 동전이 막 보이지 않게 되는 자리를 찾습니다. 그 자리에서 머리를 움직이지 않습니다.',
          '친구가 컵에 물을 천천히 붓습니다. 컵을 건드리지 않게 조심합니다. 컵이나 머리가 움직이면 처음 자리가 달라집니다. 물결이 가라앉은 뒤 한 눈으로 보고, 동전이 다시 보이는지 확인합니다.',
        ]],
        ['h3', '2. 물속에서 꺾여 보이는 연필'],
        ['ol', [
          '투명한 컵에 물을 컵의 반쯤 채우고, 연필을 비스듬히 담급니다.',
          '컵 위쪽에서 비스듬히 내려다보며, 수면 근처에서 연필이 어떻게 보이는지 봅니다.',
          '연필의 물속 부분이 실제보다 짧게 보이는지도 봅니다. 옆에서 보면 둥근 컵이 렌즈처럼 작용해 굵게 보이기도 하는데, 이것은 컵 모양의 영향이어서 수면의 굴절과는 따로 생기는 일입니다.',
        ]],
        ['note', '<strong>안전</strong>: 깨지기 쉬운 유리컵은 책상 가운데에 놓고, 물을 쏟으면 바로 닦아 미끄러지지 않게 합니다. 전기 기구 가까이에서는 하지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '첫 번째 실험에서 물을 붓기 전에는 동전에서 나온 빛이 컵 가장자리에 막혀 눈에 오지 못했습니다. 물을 붓자 동전이 보인 것은 동전에서 나온 빛이 <strong>물과 공기의 경계에서 꺾여</strong> 컵 가장자리 위로 넘어와 눈에 들어왔기 때문입니다. 이것이 <strong>빛의 굴절</strong>입니다.'],
        ['p', '빛이 꺾이는 까닭은 물질마다 빛의 속력이 다르기 때문입니다. 빛은 물속에서 느려져 공기에서의 약 4분의 3 속력으로 나아갑니다. 빛이 두 물질의 경계에 비스듬히 닿으면 한쪽부터 속력이 바뀌면서 나아가는 방향이 꺾입니다. 경계에 수직으로 들어가는 빛은 속력만 바뀌고 방향은 꺾이지 않습니다.'],
        ['p', '빛이 공기에서 물로 들어갈 때는 경계면에 세운 수직선 쪽으로 꺾이고, 물에서 공기로 나올 때는 수직선에서 멀어지는 쪽으로 꺾입니다. 그런데 우리 눈은 빛이 꺾였다는 것을 알지 못하고, 빛이 곧게 온 것처럼 그 연장선 위에서 물체를 봅니다. 그래서 동전은 실제 자리보다 떠올라 보이고, 물속의 연필은 수면에서 꺾여 보입니다.'],
        ['h3', '수영장이 얕아 보이는 까닭'],
        ['p', '같은 까닭으로 물속의 바닥은 위에서 내려다보면 실제보다 얕아 보입니다. 거의 수직으로 내려다볼 때 실제 깊이의 약 4분의 3 깊이에 있는 것처럼 보입니다. 물이 얕아 보여도 방심하지 말고, 깊이를 모를 때는 들어가지 않습니다.'],

        ['h2', '빛의 굴절은 어디에 쓰일까'],
        ['ul', [
          '<strong>안경과 카메라 렌즈</strong>: 유리나 플라스틱 렌즈의 휘어진 면에서 빛이 꺾이는 것을 이용해 빛을 모으거나 퍼뜨립니다.',
          '<strong>프리즘과 무지개</strong>: 빛이 색마다 조금씩 다른 정도로 꺾이기 때문에 흰 빛이 여러 색으로 갈라집니다. 자세한 내용은 <a href="/learn/dispersion/">빛의 분산</a> 페이지에 있습니다.',
          '<strong>물속 물고기를 잡을 때</strong>: 물속 물고기는 실제 자리와 다르게 보여서, 물고기를 잡는 동물이나 사람은 보이는 자리와 실제 자리의 차이를 감안해야 합니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 굴절을 계산하는 장치가 없습니다. 빛은 칸을 따라 곧게 나아가고, 거울이나 반투명 거울 같은 조각을 만났을 때 정해진 규칙에 따라 방향이 바뀌거나 둘로 나뉩니다.'],
        ['p', '프리즘 조각은 흰 빛이 밑면으로 들어오면 색별로 갈라 내보내지만, 이것은 게임이 정한 규칙으로 갈라 내는 것이지 굴절을 계산해서 나오는 결과가 아닙니다. 실제 프리즘에서 색이 갈라지는 원인이 굴절이라는 점만 알아 두면 됩니다. <a href="/learn/dispersion/">빛의 분산</a> 페이지에서 프리즘 조각을 더 알아보고, <a href="/daily/">오늘의 빛 퍼즐</a>도 풀어 보세요.'],
      ],
      check: [
        {
          q: '물컵 실험에서 물을 붓자 숨어 있던 동전이 왜 보였을까요?',
          a: '동전에서 나온 빛이 물에서 공기로 나올 때 경계에서 꺾여 컵 가장자리 위로 넘어와 눈에 들어왔기 때문입니다. 이렇게 빛이 경계에서 꺾이는 것이 굴절입니다.',
        },
        {
          q: '빛은 왜 물에 들어갈 때 꺾일까요?',
          a: '빛의 속력이 물질마다 다르기 때문입니다. 빛은 물에서 공기에서보다 느려지고, 경계에 비스듬히 들어가면 속력이 바뀌면서 방향이 꺾입니다.',
        },
        {
          q: '빛이 물 표면에 수직으로 들어가면 꺾일까요?',
          a: '꺾이지 않습니다. 수직으로 들어가는 빛은 속력만 바뀌고 나아가는 방향은 그대로입니다.',
        },
      ],
      differs: [
        '게임에는 굴절이 없습니다. 빛이 물이나 유리를 지나며 속력이 바뀌고 꺾이는 일을 계산하지 않습니다.',
        '게임의 프리즘 조각은 흰 빛이 밑면으로 들어오면 색별로 갈라 내보내지만, 굴절률 같은 물리량으로 계산하지 않고 게임이 정한 규칙으로 방향을 정합니다.',
        '실제 빛은 경계에 닿는 각도에 따라 여러 각도로 꺾입니다. 게임의 빛은 네 방향으로만 나아가므로 이런 연속적인 각도는 나오지 않습니다.',
        '이 페이지는 꺾이는 방향과 까닭을 말로 설명했습니다. 얼마나 꺾이는지를 정확히 계산하는 법(스넬의 법칙)은 다루지 않았습니다.',
      ],
    },

    en: {
      title: 'Refraction of light',
      seoTitle: 'Refraction of Light: Why a Coin in a Cup Seems to Float Up | PRISM',
      subtitle: 'A cup and coin experiment · science concept',
      desc: 'Why does light bend when it enters water? A hidden-coin cup experiment and a bent-pencil experiment show refraction, and explain why a pool looks shallower than it is. Explained for ages 11 to 14.',
      definition: 'Refraction is the bending of light at the boundary between two materials: when light passes at an angle from one material into another, as from air into water, its speed changes and its direction of travel bends.',
      level: 'Ages 11 to 14',
      minutes: '15 minutes',
      materials: 'One opaque cup with a flat bottom (a paper cup works), one coin and tape, water, one clear glass or clear plastic cup, one pencil, and a friend to help.',
      curriculum: 'Refraction is covered together with reflection in Korean middle school science (light and waves).',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'There are two parts. First see how a coin looks before and after you pour in water, then look at a pencil in water from above at a slant.'],
        ['h3', '1. A hidden coin comes back into view'],
        ['ol', [
          'Tape a coin to the middle of the bottom of the opaque cup. Put the cup on a table.',
          'Step back and lower your head until the edge of the cup just hides the coin. Find that spot and keep your head still.',
          'A friend slowly pours water into the cup. Take care not to bump the cup so the coin does not move. See whether the coin comes back into view as the water rises.',
        ]],
        ['h3', '2. A pencil that looks bent'],
        ['ol', [
          'Fill a clear cup about halfway with water and lean a pencil in it at a slant.',
          'Look down at the cup from above at a slant and see how the pencil looks near the water surface.',
          'See whether the part of the pencil under water looks shorter than it really is. Seen from the side, a round cup acts like a lens and can make the pencil look thicker, but that comes from the shape of the cup and is separate from refraction at the water surface.',
        ]],
        ['note', '<strong>Safety</strong>: put a breakable glass in the middle of the table, and wipe up spilled water right away so no one slips. Do not do this near electrical equipment.'],

        ['h2', 'What happened'],
        ['p', 'In the first experiment, light from the coin was blocked by the cup’s edge before you poured water. The coin came into view after pouring because light from the coin <strong>bends at the boundary between the water and the air</strong>, passes over the cup’s edge and reaches your eye. This is <strong>refraction</strong> of light.'],
        ['p', 'Light bends because it travels at different speeds in different materials. Light slows down in water, and in water it moves at about three quarters of its speed in air. When light reaches the boundary between two materials at an angle, its speed changes first on one side, and its direction of travel bends. Light reaching the boundary straight on (along the perpendicular) changes speed but does not change direction.'],
        ['p', 'When light goes from air into water, it bends toward the perpendicular line drawn at the boundary. When it goes from water into air, it bends away from that line. Your eye cannot tell that the light bent, and it places the object along a straight line back from where the light arrives. So the coin looks higher than it really is, and the pencil looks bent at the water surface.'],
        ['h3', 'Why a pool looks shallower'],
        ['p', 'For the same reason, the bottom of a pool looks shallower than it is when you look down into it. When you look almost straight down, the bottom seems to be at about three quarters of its real depth. Do not be fooled by how shallow it looks, and do not go in when you do not know the depth.'],

        ['h2', 'Where refraction shows up'],
        ['ul', [
          '<strong>Glasses and camera lenses</strong>: the curved surface of a glass or plastic lens bends light to gather it or spread it out.',
          '<strong>Prisms and rainbows</strong>: light bends by a slightly different amount for each color, so white light spreads into many colors. The <a href="/en/learn/dispersion/">dispersion of light</a> page has more.',
          '<strong>Catching fish in water</strong>: a fish in water appears in a different place than it really is, so animals and people that catch fish have to allow for the difference between the seen place and the real place.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'In the light puzzle PRISM by A Driven, there is nothing that calculates refraction. A beam goes straight along the cells, and when it meets a piece such as a mirror or a beam splitter, its direction changes or it splits in two by a fixed rule.'],
        ['p', 'The prism piece sends out white light split into colors when it enters the base, but that is a rule the game sets, not a result calculated from refraction. All you need to know is that in a real prism the cause of the color split is refraction. Learn more about the prism piece on the <a href="/en/learn/dispersion/">dispersion of light</a> page, and try <a href="/en/daily/">today’s light puzzles</a>.'],
      ],
      check: [
        {
          q: 'In the cup experiment, why did the hidden coin come into view when water was poured in?',
          a: 'Light from the coin bends at the boundary as it leaves the water for the air, passes over the cup’s edge and reaches the eye. This bending of light at a boundary is refraction.',
        },
        {
          q: 'Why does light bend when it enters water?',
          a: 'Light travels at different speeds in different materials. It slows down in water compared with air, and when it reaches the boundary at an angle, its speed changes and its direction bends.',
        },
        {
          q: 'Does light bend if it enters the water surface straight on?',
          a: 'No. Light entering along the perpendicular changes speed but keeps going in the same direction.',
        },
      ],
      differs: [
        'The game has no refraction. It does not calculate light changing speed and bending as it passes through water or glass.',
        'The game’s prism piece sends out white light split into colors when it enters the base, but it does not compute a physical quantity such as a refractive index. The game sets the directions by its own rule.',
        'Real light bends by many different amounts depending on the angle at which it meets the boundary. A beam in the game only has four directions, so these continuous angles never appear.',
        'This page explains in words which way light bends and why. It does not cover how to calculate exactly how much it bends (Snell’s law).',
      ],
    },
  },
};
