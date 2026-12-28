/**
 * 개념 페이지 9 「빛의 굴절」(`/learn/refraction/`)의 한·영·일·중·서·프 문구. 게임에 챕터가 없는 교과 개념(OPTICS-SITE.md 3절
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
 * - 2026-12-08: 사용자 요청(「빈 페이지 채워」)으로 ja·zh-Hans·es·fr을 한국어와 같은 구성으로 더했다(절·문단·
 *   확인 문제 셋·「게임과 다른 점」 넷). 교육과정은 학년·단원 수준에서만 이었다: 일본 学習指導要領 中1「光と音」
 *   (반사와 함께 光の屈折), 중국 课程标准 初中物理 八年级「光现象」 光的折射, 스페인 LOMLOE ESO Física y Química
 *   (「se relaciona con」, 반사와 함께 굴절), 프랑스 cycle 4 physique-chimie 「Des signaux pour observer et
 *   communiquer」(「en lien avec」, 굴절의 정식 학습은 seconde라고 reflection.mjs와 같게 적음). 성취기준 번호는 쓰지 않았다.
 *   수직선은 각 언어의 표준어 法線/法线/la normale를 괄호로 붙였다. 조각 이름은 dispersion·reflection과 같다
 *   (鏡·ハーフミラー·プリズム / 镜子·半透镜·三棱镜 / espejo·espejo semitransparente·prisma / miroir·miroir
 *   semi-réfléchissant·prisme). 게임 언어는 이 페이지에서 언급하지 않는다(es·fr은 게임에서 영어로 뜬다).
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 굴절·렌즈를 다룬다는 말, 스넬의 법칙 식, 전반사(다음 페이지).
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. es·fr과 같은 구성. 교육과정은 일반 수준으로만:
 *   id Kurikulum Merdeka IPA SMP fase D(cahaya, 반사와 함께 pembiasan), de Physik Sek I Optik(Bundesland마다 다름),
 *   pt-BR BNCC Ciências anos finais(luz). 수직선은 garis normal / Lot / reta normal, 스넬 법칙은 hukum Snellius /
 *   Brechungsgesetz von Snellius / lei de Snell.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 교육과정은 GDPT 2018·Indicazioni nazionali·MEB Fen Bilimleri에 일반적인 수준으로만 이었다. 수준 표기: vi 5~9학년 / it classe quinta~terza media / tr 5–8. sınıf.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 이 페이지에는 그림이 없다. 교육과정 문단은 각국 일반 수준으로만 적었다.
 */
export default {
  slug: 'refraction',
  order: 9,
  chapter: null,
  date: '2026-12-06',
  updated: '2026-12-08',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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
        ['p', '빛이 꺾이는 까닭은 물질마다 <a href="/learn/speed-of-light/">빛의 속력</a>이 다르기 때문입니다. 빛은 물속에서 느려져 공기에서의 약 4분의 3 속력으로 나아갑니다. 빛이 두 물질의 경계에 비스듬히 닿으면 한쪽부터 속력이 바뀌면서 나아가는 방향이 꺾입니다. 경계에 수직으로 들어가는 빛은 속력만 바뀌고 방향은 꺾이지 않습니다.'],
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
        ['p', 'Light bends because it travels at <a href="/en/learn/speed-of-light/">different speeds</a> in different materials. Light slows down in water, and in water it moves at about three quarters of its speed in air. When light reaches the boundary between two materials at an angle, its speed changes first on one side, and its direction of travel bends. Light reaching the boundary straight on (along the perpendicular) changes speed but does not change direction.'],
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

    ja: {
      title: '光の屈折',
      seoTitle: '光の屈折とは？コップの水で硬貨が浮き上がって見えるわけ | PRISM',
      subtitle: 'コップと硬貨の実験 · 教科の概念',
      desc: '光はなぜ水に入るときに曲がるのでしょう？コップの中の硬貨が浮き上がって見える実験と、鉛筆が折れ曲がって見える実験で光の屈折をたしかめ、プールが浅く見えるわけまでわかりやすく説明します。',
      definition: '光の屈折とは、光が空気から水に入るときのように、ある物質から別の物質へななめに入ると、物質によって光の速さがちがうために、2つの物質の境界面で進む向きが曲がる現象です。',
      level: '小学校高学年〜中学生',
      minutes: '15分',
      materials: '不透明で底が平らなコップ（紙コップでもかまいません）1個、硬貨1枚とテープ、水、透明なプラスチックのコップ（またはガラスのコップ）1個、鉛筆1本、手伝ってくれる友だち1人。',
      curriculum: '中学校学習指導要領の第1学年「光と音」で、反射とともに光の屈折を学びます。',
      body: [
        ['h2', '小さな実験'],
        ['p', '2つのことをやってみます。まず、水を入れる前と後で硬貨がどう見えるかを見て、次に、水の中の鉛筆をななめ上から見ます。'],
        ['h3', '1. かくれた硬貨がまた見える'],
        ['ol', [
          '不透明なコップの底のまん中に、硬貨をテープではりつけます。コップを机の上に置きます。',
          'コップから離れながら頭を低くして、コップのふちにさえぎられて硬貨がちょうど見えなくなる位置を探します。その位置で頭を動かさないようにします。',
          '友だちがコップに水をゆっくり注ぎます。コップにさわらないように気をつけます。コップや頭が動くと、はじめの位置が変わってしまいます。水面のゆれがおさまってから片目で見て、硬貨がまた見えるかどうかをたしかめます。',
        ]],
        ['h3', '2. 水の中で折れ曲がって見える鉛筆'],
        ['ol', [
          '透明なコップに水を半分ほど入れ、鉛筆をななめに入れます。',
          'コップの上のほうからななめに見下ろして、水面の近くで鉛筆がどう見えるかを見ます。',
          '鉛筆の水の中の部分が実際より短く見えるかどうかも見ます。横から見ると、丸いコップがレンズのようにはたらいて鉛筆が太く見えることもありますが、これはコップの形によるもので、水面での屈折とは別に起きることです。',
        ]],
        ['note', '<strong>安全</strong>：割れやすいガラスのコップは机のまん中に置き、水をこぼしたらすぐにふいて、すべらないようにします。電気器具の近くではやりません。'],

        ['h2', '何が起きたのか'],
        ['p', '1つ目の実験では、水を入れる前は、硬貨から出た光がコップのふちにさえぎられて目に届きませんでした。水を入れると硬貨が見えたのは、硬貨から出た光が<strong>水と空気の境界面で曲がり</strong>、コップのふちをこえて目に入ったからです。これが<strong>光の屈折</strong>です。'],
        ['p', '光が曲がるのは、物質によって光の速さがちがうからです。光は水の中ではおそくなり、空気中の約4分の3の速さで進みます。光が2つの物質の境界面にななめに当たると、片側から先に速さが変わって、進む向きが曲がります。境界面に垂直に入る光は、速さが変わるだけで向きは曲がりません。'],
        ['p', '光が空気から水に入るときは、境界面に垂直に立てた線（法線）のほうへ曲がり、水から空気に出るときは、法線から離れるほうへ曲がります。ところが、わたしたちの目は光が曲がったことがわからず、光がまっすぐ来たかのように、その延長線の上に物体を見ます。そのため、硬貨は実際の位置より浮き上がって見え、水の中の鉛筆は水面で折れ曲がって見えます。'],
        ['h3', 'プールが浅く見えるわけ'],
        ['p', '同じわけで、水の底は上から見下ろすと実際より浅く見えます。ほぼ真上から見下ろすと、実際の深さの約4分の3の深さにあるように見えます。水が浅く見えても油断せず、深さがわからないときは入らないようにします。'],

        ['h2', '光の屈折はどこで使われているか'],
        ['ul', [
          '<strong>めがねとカメラのレンズ</strong>：ガラスやプラスチックのレンズの曲がった面で光が曲がることを利用して、光を集めたり広げたりします。',
          '<strong>プリズムと虹</strong>：光は色ごとに少しずつちがう大きさで曲がるので、白い光がいろいろな色に分かれます。くわしくは<a href="/ja/learn/dispersion/">光の分散</a>のページにあります。',
          '<strong>水の中の魚をとるとき</strong>：水の中の魚は実際の位置とちがうところに見えるので、魚をとる動物や人は、見える位置と実際の位置のずれを考えに入れなければなりません。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMには、屈折を計算するしくみはありません。光はマスにそってまっすぐ進み、鏡やハーフミラーのようなピースに出会うと、決まったきまりにしたがって向きが変わったり、2つに分かれたりします。'],
        ['p', 'プリズムは、白い光が底面のほうから入ると色ごとに分けて出しますが、これはゲームが決めたきまりで分けているのであって、屈折を計算して出てくる結果ではありません。本物のプリズムで色が分かれる原因が屈折だということだけ知っておけば十分です。<a href="/ja/learn/dispersion/">光の分散</a>のページでプリズムについてもっと調べ、<a href="/ja/daily/">今日のパズル</a>も解いてみてください。'],
      ],
      check: [
        {
          q: 'コップの実験で、水を入れるとかくれていた硬貨が見えたのはなぜでしょう？',
          a: '硬貨から出た光が水から空気に出るとき境界面で曲がり、コップのふちをこえて目に入ったからです。このように光が境界面で曲がることが屈折です。',
        },
        {
          q: '光はなぜ水に入るときに曲がるのでしょう？',
          a: '光の速さが物質によってちがうからです。光は水の中では空気中よりおそくなり、境界面にななめに入ると速さが変わって向きが曲がります。',
        },
        {
          q: '光が水面に垂直に入ると曲がるでしょうか？',
          a: '曲がりません。垂直に入る光は速さが変わるだけで、進む向きはそのままです。',
        },
      ],
      differs: [
        'ゲームには屈折がありません。光が水やガラスを通るときに速さが変わって曲がることを計算しません。',
        'ゲームのプリズムは、白い光が底面のほうから入ると色ごとに分けて出しますが、屈折率のような物理量では計算せず、ゲームが決めたきまりで向きを決めます。',
        '本物の光は、境界面に当たる角度によっていろいろな角度に曲がります。ゲームの光は4つの向きにしか進まないので、このような連続した角度は出てきません。',
        'このページでは、曲がる向きとわけをことばで説明しました。どれだけ曲がるかを正確に計算する方法（スネルの法則）は扱っていません。',
      ],
    },

    'zh-Hans': {
      title: '光的折射',
      seoTitle: '光的折射：为什么水杯里的硬币看起来浮起来了 | PRISM',
      subtitle: '水杯和硬币实验 · 课本概念',
      desc: '光进入水中时为什么会偏折？通过水杯里的硬币“浮起来”的实验和铅笔看起来被折断的实验认识光的折射，并简单说明游泳池为什么看起来比实际浅。',
      definition: '光的折射是指光从一种物质斜射入另一种物质时（比如从空气射入水中），由于光在不同物质中的传播速度不同，在两种物质的分界面上传播方向发生偏折的现象。',
      level: '小学高年级 · 初中',
      minutes: '15 分钟',
      materials: '一个不透明、杯底平的杯子（纸杯也可以），一枚硬币和胶带，水，一个透明的塑料杯（或玻璃杯），一支铅笔，一位帮忙的同学。',
      curriculum: '对应初中物理八年级“光现象”中“光的折射”的内容，和光的反射在同一单元学习。',
      body: [
        ['h2', '一个小实验'],
        ['p', '做两件事。先看看倒水前后硬币看起来有什么不同，再从斜上方看水中的铅笔。'],
        ['h3', '1. 看不见的硬币又出现了'],
        ['ol', [
          '用胶带把硬币粘在不透明杯子的杯底正中间，把杯子放在桌上。',
          '一边后退一边放低头，找到硬币刚好被杯口边缘挡住、看不见的位置。在这个位置保持头不动。',
          '请同学慢慢往杯里倒水，小心不要碰到杯子。杯子或头一动，原来的位置就变了。等水面平静后用一只眼睛看，确认硬币是否又能看见。',
        ]],
        ['h3', '2. 在水中看起来被折断的铅笔'],
        ['ol', [
          '在透明杯子里倒入约半杯水，把铅笔斜着放进去。',
          '从杯子上方斜着往下看，观察铅笔在水面附近看起来是什么样子。',
          '再看看铅笔在水中的部分是否看起来比实际短。从侧面看时，圆形的杯子像透镜一样，可能使铅笔看起来变粗，这是杯子形状造成的，和水面的折射是两回事。',
        ]],
        ['note', '<strong>安全</strong>：容易碎的玻璃杯要放在桌子中间；水洒了要马上擦干，以免滑倒。不要在电器附近做实验。'],

        ['h2', '发生了什么'],
        ['p', '在第一个实验中，倒水之前，从硬币射来的光被杯口边缘挡住，到不了眼睛。倒水后能看见硬币，是因为从硬币射来的光<strong>在水和空气的分界面上发生偏折</strong>，越过杯口边缘进入了眼睛。这就是<strong>光的折射</strong>。'],
        ['p', '光会偏折，是因为光在不同物质中的传播速度不同。光在水中会变慢，速度约为在空气中的四分之三。光斜射到两种物质的分界面上时，一侧先改变速度，传播方向就发生偏折。垂直射到分界面上的光只改变速度，方向不偏折。'],
        ['p', '光从空气射入水中时，向分界面上所作的垂线（法线）偏折；从水中射入空气时，向远离法线的方向偏折。可是我们的眼睛并不知道光偏折了，会把物体看成在光直线射来的延长线上。所以硬币看起来比实际位置高，水中的铅笔在水面处看起来被折断了。'],
        ['h3', '游泳池为什么看起来浅'],
        ['p', '由于同样的原因，从上往下看，水底看起来比实际浅。几乎竖直往下看时，水底看起来大约在实际深度的四分之三处。水看起来浅也不能大意，不知道水有多深时不要下水。'],

        ['h2', '光的折射用在哪里'],
        ['ul', [
          '<strong>眼镜和相机镜头</strong>：利用光在玻璃或塑料透镜的弯曲表面上发生偏折，把光会聚或发散。',
          '<strong>三棱镜和彩虹</strong>：不同颜色的光偏折的程度略有不同，所以白光会分成多种颜色。详细内容见<a href="/zh-Hans/learn/dispersion/">光的色散</a>页面。',
          '<strong>捉水中的鱼</strong>：水中的鱼看起来和实际位置不同，所以捉鱼的动物和人要考虑看到的位置和实际位置之间的差别。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 里没有计算折射的装置。光沿着格子直线前进，遇到镜子或半透镜这样的零件时，按照固定的规则改变方向或分成两束。'],
        ['p', '三棱镜在白光从底边一侧射入时，会按颜色把光分开射出，但这是游戏规定的规则，不是计算折射得出的结果。只要知道真实三棱镜里颜色分开的原因是折射就可以了。到<a href="/zh-Hans/learn/dispersion/">光的色散</a>页面进一步了解三棱镜，也来解一解<a href="/zh-Hans/daily/">每日谜题</a>吧。'],
      ],
      check: [
        {
          q: '在水杯实验中，倒水后原来看不见的硬币为什么能看见了？',
          a: '从硬币射来的光从水中射入空气时，在分界面上发生偏折，越过杯口边缘进入了眼睛。光在分界面上这样偏折，就是折射。',
        },
        {
          q: '光进入水中时为什么会偏折？',
          a: '因为光在不同物质中的传播速度不同。光在水中比在空气中慢，斜射到分界面上时速度改变，方向就发生偏折。',
        },
        {
          q: '光垂直射到水面上会偏折吗？',
          a: '不会。垂直射入的光只改变速度，传播方向不变。',
        },
      ],
      differs: [
        '游戏里没有折射。游戏不计算光穿过水或玻璃时速度改变、方向偏折的过程。',
        '游戏里的三棱镜在白光从底边一侧射入时会按颜色分开射出，但不是用折射率这样的物理量计算的，而是按游戏规定的规则决定方向。',
        '真实的光会随射到分界面的角度不同，偏折成各种角度。游戏里的光只沿四个方向前进，所以不会出现这种连续的角度。',
        '本页用文字说明了光向哪边偏折以及原因，没有讲怎样精确计算偏折多少（斯涅尔定律）。',
      ],
    },

    es: {
      title: 'La refracción de la luz',
      seoTitle: 'Refracción de la luz: por qué una moneda en un vaso parece subir | PRISM',
      subtitle: 'Experimento con un vaso y una moneda · concepto de ciencias',
      desc: '¿Por qué se desvía la luz al entrar en el agua? Con un experimento en el que una moneda escondida en un vaso parece subir y otro en el que un lápiz parece quebrado, comprobamos la refracción de la luz y explicamos de forma sencilla por qué una piscina parece menos profunda de lo que es.',
      definition: 'La refracción de la luz es el fenómeno por el que la luz, al pasar de forma inclinada de un material a otro (por ejemplo, del aire al agua), cambia de dirección en la superficie de separación entre los dos materiales, porque la velocidad de la luz es distinta en cada material.',
      level: '5.º y 6.º de primaria · ESO',
      minutes: '15 minutos',
      materials: 'Un vaso opaco de fondo plano (sirve un vaso de papel), una moneda y cinta adhesiva, agua, un vaso transparente de plástico (o de vidrio), un lápiz y un amigo o una amiga que te ayude.',
      curriculum: 'Se relaciona con el currículo de la LOMLOE: en la ESO, la materia de Física y Química estudia la luz, y en ella se trata la refracción junto con la reflexión.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Vas a hacer dos cosas. Primero observa cómo se ve una moneda antes y después de echar agua, y después mira un lápiz dentro del agua desde arriba, de forma inclinada.'],
        ['h3', '1. Una moneda escondida vuelve a verse'],
        ['ol', [
          'Pega con cinta una moneda en el centro del fondo del vaso opaco. Pon el vaso sobre la mesa.',
          'Aléjate del vaso bajando la cabeza hasta encontrar el punto en el que el borde del vaso justo te tapa la moneda. Desde ese punto, no muevas la cabeza.',
          'Tu amigo o amiga echa agua despacio en el vaso. Ten cuidado de no tocar el vaso: si el vaso o tu cabeza se mueven, el punto de partida cambia. Cuando el agua deje de moverse, mira con un solo ojo y comprueba si la moneda vuelve a verse.',
        ]],
        ['h3', '2. Un lápiz que parece quebrado en el agua'],
        ['ol', [
          'Llena el vaso transparente de agua hasta la mitad y mete el lápiz inclinado.',
          'Mira el vaso desde arriba, de forma inclinada, y observa cómo se ve el lápiz cerca de la superficie del agua.',
          'Fíjate también en si la parte del lápiz que está bajo el agua parece más corta de lo que es. Visto de lado, el vaso redondo actúa como una lente y puede hacer que el lápiz parezca más grueso, pero eso se debe a la forma del vaso y es algo distinto de la refracción en la superficie del agua.',
        ]],
        ['note', '<strong>Seguridad</strong>: pon el vaso de vidrio, que se rompe con facilidad, en el centro de la mesa, y si se derrama agua, sécala enseguida para que nadie resbale. No hagas el experimento cerca de aparatos eléctricos.'],

        ['h2', 'Qué ha pasado'],
        ['p', 'En el primer experimento, antes de echar agua, la luz que venía de la moneda chocaba con el borde del vaso y no llegaba a tu ojo. Al echar agua, la moneda se vio porque la luz que venía de ella <strong>se desvió en la superficie de separación entre el agua y el aire</strong>, pasó por encima del borde del vaso y entró en tu ojo. Esto es la <strong>refracción de la luz</strong>.'],
        ['p', 'La luz se desvía porque su velocidad es distinta en cada material. En el agua, la luz va más despacio: avanza a unas tres cuartas partes de su velocidad en el aire. Cuando la luz llega de forma inclinada a la superficie de separación entre dos materiales, su velocidad cambia primero por un lado y su dirección se desvía. La luz que llega a la superficie de separación en perpendicular solo cambia de velocidad; su dirección no se desvía.'],
        ['p', 'Cuando la luz pasa del aire al agua, se desvía acercándose a la línea perpendicular a la superficie de separación (la normal); cuando pasa del agua al aire, se desvía alejándose de la normal. Pero nuestros ojos no saben que la luz se ha desviado: vemos el objeto en la prolongación de la línea por la que llega la luz, como si hubiera venido en línea recta. Por eso la moneda parece estar más arriba de donde está en realidad, y el lápiz parece quebrado en la superficie del agua.'],
        ['h3', 'Por qué una piscina parece menos profunda'],
        ['p', 'Por la misma razón, el fondo del agua parece menos profundo de lo que es cuando lo miras desde arriba. Si miras casi en vertical, parece estar a unas tres cuartas partes de su profundidad real. Aunque el agua parezca poco profunda, no te confíes, y no entres si no sabes qué profundidad tiene.'],

        ['h2', '¿Dónde se usa la refracción de la luz?'],
        ['ul', [
          '<strong>Gafas y objetivos de cámara</strong>: aprovechan que la luz se desvía en las superficies curvas de las lentes de vidrio o de plástico para concentrarla o esparcirla.',
          '<strong>Prismas y arcoíris</strong>: la luz se desvía una cantidad un poco distinta según su color, así que la luz blanca se separa en muchos colores. Tienes más información en la página sobre <a href="/es/learn/dispersion/">la dispersión de la luz</a>.',
          '<strong>Al pescar peces en el agua</strong>: un pez en el agua se ve en un lugar distinto de donde está en realidad, así que los animales y las personas que pescan tienen que tener en cuenta la diferencia entre el lugar donde se ve y el lugar real.',
        ]],

        ['h2', 'Una escena del juego'],
        ['p', 'En el puzle de luz PRISM, de A Driven, no hay nada que calcule la refracción. La luz avanza en línea recta por las casillas y, cuando encuentra una pieza como un espejo o un espejo semitransparente, cambia de dirección o se divide en dos según una regla fija.'],
        ['p', 'El prisma separa por colores la luz blanca que entra por el lado de la base, pero lo hace con una regla fijada por el juego, no como resultado de calcular la refracción. Basta con saber que, en un prisma real, la causa de que los colores se separen es la refracción. Descubre más sobre el prisma en la página sobre <a href="/es/learn/dispersion/">la dispersión de la luz</a> y prueba también el <a href="/es/daily/">puzle de luz del día</a>.'],
      ],
      check: [
        {
          q: 'En el experimento del vaso, ¿por qué se vio la moneda escondida al echar agua?',
          a: 'Porque la luz que venía de la moneda, al pasar del agua al aire, se desvió en la superficie de separación, pasó por encima del borde del vaso y llegó al ojo. Este desvío de la luz en la superficie de separación es la refracción.',
        },
        {
          q: '¿Por qué se desvía la luz al entrar en el agua?',
          a: 'Porque la velocidad de la luz es distinta en cada material. En el agua la luz va más despacio que en el aire, y cuando llega de forma inclinada a la superficie de separación, su velocidad cambia y su dirección se desvía.',
        },
        {
          q: 'Si la luz llega a la superficie del agua en perpendicular, ¿se desvía?',
          a: 'No. La luz que entra en perpendicular solo cambia de velocidad; sigue avanzando en la misma dirección.',
        },
      ],
      differs: [
        'En el juego no hay refracción. No calcula cómo la luz cambia de velocidad y se desvía al atravesar el agua o el vidrio.',
        'El prisma del juego separa por colores la luz blanca que entra por el lado de la base, pero no calcula magnitudes físicas como el índice de refracción: el juego fija las direcciones con su propia regla.',
        'La luz real se desvía con muchos ángulos distintos según el ángulo con que llega a la superficie de separación. En el juego la luz solo avanza en cuatro direcciones, así que estos ángulos continuos no aparecen.',
        'Esta página explica con palabras hacia dónde se desvía la luz y por qué. No trata cómo calcular con exactitud cuánto se desvía (la ley de Snell).',
      ],
    },

    fr: {
      title: 'La réfraction de la lumière',
      seoTitle: 'Réfraction de la lumière : pourquoi une pièce au fond d’un verre semble remonter | PRISM',
      subtitle: 'Expérience du verre et de la pièce de monnaie · notion de sciences',
      desc: 'Pourquoi la lumière est-elle déviée en entrant dans l’eau ? Une expérience où une pièce cachée au fond d’un verre semble remonter et une autre où un crayon paraît cassé permettent d’observer la réfraction de la lumière et d’expliquer simplement pourquoi une piscine paraît moins profonde qu’elle ne l’est.',
      definition: 'La réfraction de la lumière est le phénomène par lequel la lumière, lorsqu’elle passe en biais d’un milieu à un autre (par exemple de l’air à l’eau), change de direction à la surface de séparation entre les deux milieux, parce que la vitesse de la lumière n’est pas la même dans chaque milieu.',
      level: 'CM2, 6e · collège',
      minutes: '15 minutes',
      materials: 'Un verre opaque à fond plat (un gobelet en carton convient), une pièce de monnaie et du ruban adhésif, de l’eau, un verre transparent en plastique (ou en verre), un crayon et un ami ou une amie pour vous aider.',
      curriculum: 'En lien avec le programme de physique-chimie du cycle 4 (de la 5e à la 3e), thème « Des signaux pour observer et communiquer » (propagation de la lumière, modèle du rayon lumineux). La réfraction est étudiée de façon formelle en seconde.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Il y a deux parties. Regardez d’abord comment une pièce de monnaie apparaît avant et après avoir versé de l’eau, puis observez un crayon dans l’eau, en biais, par le dessus.'],
        ['h3', '1. Une pièce cachée réapparaît'],
        ['ol', [
          'Collez une pièce de monnaie avec du ruban adhésif au centre du fond du verre opaque. Posez le verre sur la table.',
          'Reculez en baissant la tête jusqu’à trouver la position où le bord du verre cache tout juste la pièce. À cet endroit, ne bougez plus la tête.',
          'Votre ami ou amie verse lentement de l’eau dans le verre. Faites attention à ne pas toucher le verre : si le verre ou votre tête bouge, la position de départ change. Quand l’eau ne bouge plus, regardez avec un seul œil et vérifiez si la pièce réapparaît.',
        ]],
        ['h3', '2. Un crayon qui paraît cassé dans l’eau'],
        ['ol', [
          'Remplissez le verre transparent d’eau à moitié environ et plongez-y le crayon en biais.',
          'Regardez le verre en biais, par le dessus, et observez l’aspect du crayon près de la surface de l’eau.',
          'Regardez aussi si la partie du crayon qui est sous l’eau paraît plus courte qu’elle ne l’est. Vu de côté, le verre rond agit comme une lentille et peut faire paraître le crayon plus épais, mais cela vient de la forme du verre : c’est un effet distinct de la réfraction à la surface de l’eau.',
        ]],
        ['note', '<strong>Sécurité</strong> : posez le verre fragile au milieu de la table, et essuyez tout de suite l’eau renversée pour que personne ne glisse. Ne faites pas cette expérience près d’appareils électriques.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'Dans la première expérience, avant de verser l’eau, la lumière venant de la pièce était arrêtée par le bord du verre et n’atteignait pas votre œil. Si la pièce est apparue après avoir versé l’eau, c’est que la lumière venant de la pièce <strong>a été déviée à la surface de séparation entre l’eau et l’air</strong>, est passée au-dessus du bord du verre et est entrée dans votre œil. C’est la <strong>réfraction de la lumière</strong>.'],
        ['p', 'La lumière est déviée parce que sa vitesse n’est pas la même dans tous les milieux. Dans l’eau, la lumière ralentit : elle avance à environ les trois quarts de sa vitesse dans l’air. Quand la lumière arrive en biais sur la surface de séparation entre deux milieux, sa vitesse change d’abord d’un côté, et sa direction de propagation est déviée. La lumière qui arrive perpendiculairement à la surface de séparation change seulement de vitesse ; sa direction n’est pas déviée.'],
        ['p', 'Quand la lumière passe de l’air à l’eau, elle se rapproche de la droite perpendiculaire à la surface de séparation (la normale) ; quand elle passe de l’eau à l’air, elle s’écarte de la normale. Mais nos yeux ne savent pas que la lumière a été déviée : ils voient l’objet dans le prolongement de la direction d’où arrive la lumière, comme si elle était venue en ligne droite. C’est pourquoi la pièce paraît plus haute qu’elle ne l’est, et le crayon paraît cassé à la surface de l’eau.'],
        ['h3', 'Pourquoi une piscine paraît moins profonde'],
        ['p', 'Pour la même raison, le fond de l’eau paraît moins profond qu’il ne l’est quand on le regarde d’en haut. Quand on regarde presque à la verticale, il semble se trouver à environ les trois quarts de sa profondeur réelle. Même si l’eau paraît peu profonde, restez prudent, et n’entrez pas dans l’eau si vous ne connaissez pas sa profondeur.'],

        ['h2', 'À quoi sert la réfraction de la lumière ?'],
        ['ul', [
          '<strong>Lunettes et objectifs d’appareil photo</strong> : la lumière est déviée par les faces courbes des lentilles en verre ou en plastique, ce qui permet de la concentrer ou de l’étaler.',
          '<strong>Prismes et arcs-en-ciel</strong> : la lumière est déviée d’une quantité légèrement différente selon sa couleur, si bien que la lumière blanche se sépare en plusieurs couleurs. La page sur <a href="/fr/learn/dispersion/">la dispersion de la lumière</a> en dit plus.',
          '<strong>Pour attraper des poissons dans l’eau</strong> : un poisson dans l’eau paraît se trouver à un autre endroit que sa position réelle, donc les animaux et les personnes qui pêchent doivent tenir compte de l’écart entre la position vue et la position réelle.',
        ]],

        ['h2', 'Une scène du jeu'],
        ['p', 'Dans le puzzle de lumière PRISM, d’A Driven, rien ne calcule la réfraction. La lumière avance en ligne droite le long des cases et, lorsqu’elle rencontre une pièce comme un miroir ou un miroir semi-réfléchissant, elle change de direction ou se divise en deux selon une règle fixe.'],
        ['p', 'Le prisme envoie la lumière blanche séparée par couleurs quand elle entre du côté de la base, mais c’est une règle fixée par le jeu, pas le résultat d’un calcul de réfraction. Il suffit de savoir que, dans un vrai prisme, c’est la réfraction qui sépare les couleurs. Découvrez-en plus sur le prisme dans la page sur <a href="/fr/learn/dispersion/">la dispersion de la lumière</a>, et essayez aussi le <a href="/fr/daily/">puzzle de lumière du jour</a>.'],
      ],
      check: [
        {
          q: 'Dans l’expérience du verre, pourquoi la pièce cachée est-elle apparue quand on a versé l’eau ?',
          a: 'Parce que la lumière venant de la pièce, en passant de l’eau à l’air, a été déviée à la surface de séparation, est passée au-dessus du bord du verre et a atteint l’œil. Cette déviation de la lumière à la surface de séparation est la réfraction.',
        },
        {
          q: 'Pourquoi la lumière est-elle déviée en entrant dans l’eau ?',
          a: 'Parce que la vitesse de la lumière n’est pas la même dans tous les milieux. Dans l’eau, la lumière va moins vite que dans l’air, et quand elle arrive en biais sur la surface de séparation, sa vitesse change et sa direction est déviée.',
        },
        {
          q: 'La lumière est-elle déviée si elle arrive perpendiculairement à la surface de l’eau ?',
          a: 'Non. La lumière qui arrive perpendiculairement change seulement de vitesse ; elle continue dans la même direction.',
        },
      ],
      differs: [
        'Le jeu ne comporte pas de réfraction. Il ne calcule pas le changement de vitesse ni la déviation de la lumière qui traverse l’eau ou le verre.',
        'Le prisme du jeu envoie la lumière blanche séparée par couleurs quand elle entre du côté de la base, mais il ne calcule pas de grandeur physique comme l’indice de réfraction : le jeu fixe les directions selon sa propre règle.',
        'La lumière réelle est déviée selon toutes sortes d’angles, en fonction de l’angle sous lequel elle arrive sur la surface de séparation. Dans le jeu, la lumière n’avance que dans quatre directions, donc ces angles continus n’apparaissent jamais.',
        'Cette page explique avec des mots dans quel sens la lumière est déviée et pourquoi. Elle ne traite pas du calcul exact de la déviation (loi de Snell-Descartes).',
      ],
    },

    id: {
      title: 'Pembiasan cahaya',
      seoTitle: 'Pembiasan cahaya: mengapa koin di dalam gelas tampak terangkat | PRISM',
      subtitle: 'Percobaan gelas dan koin · konsep pelajaran sains',
      desc: 'Mengapa cahaya berbelok saat masuk ke air? Dengan percobaan koin di dalam gelas yang tampak terangkat dan percobaan pensil yang tampak patah, kita mengamati pembiasan cahaya dan menjelaskan dengan mudah mengapa kolam renang tampak lebih dangkal daripada sebenarnya.',
      definition: 'Pembiasan cahaya adalah peristiwa ketika cahaya yang masuk secara miring dari satu zat ke zat lain (misalnya dari udara ke air) berubah arah di bidang batas kedua zat itu, karena kecepatan cahaya berbeda di setiap zat.',
      level: 'Kelas 5–6 SD · SMP',
      minutes: '15 menit',
      materials: '1 gelas tidak tembus pandang yang dasarnya datar (gelas kertas juga bisa), 1 koin dan selotip, air, 1 gelas plastik bening (atau gelas kaca), 1 pensil, dan 1 teman yang membantu.',
      curriculum: 'Berkaitan dengan Kurikulum Merdeka: dalam IPA SMP (fase D), materi cahaya membahas pembiasan bersama pemantulan.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Kamu akan melakukan dua hal. Pertama, lihat bagaimana sebuah koin tampak sebelum dan sesudah air dituangkan. Kemudian, lihat pensil di dalam air secara miring dari atas.'],
        ['h3', '1. Koin yang tersembunyi terlihat lagi'],
        ['ol', [
          'Tempelkan koin dengan selotip di tengah dasar gelas yang tidak tembus pandang. Letakkan gelas di atas meja.',
          'Sambil menjauh dari gelas, turunkan kepalamu sampai menemukan posisi ketika koin baru saja tertutup oleh tepi gelas. Dari posisi itu, jangan gerakkan kepalamu.',
          'Temanmu menuangkan air ke dalam gelas pelan-pelan. Hati-hati agar gelas tidak tersentuh: kalau gelas atau kepalamu bergerak, posisi awalnya berubah. Setelah riak air tenang, lihat dengan satu mata dan periksa apakah koin terlihat lagi.',
        ]],
        ['h3', '2. Pensil yang tampak patah di dalam air'],
        ['ol', [
          'Isi gelas bening dengan air sampai kira-kira setengahnya, lalu masukkan pensil secara miring.',
          'Lihat gelas secara miring dari atas, dan amati bagaimana pensil terlihat di dekat permukaan air.',
          'Perhatikan juga apakah bagian pensil yang ada di dalam air tampak lebih pendek daripada sebenarnya. Jika dilihat dari samping, gelas yang bulat bekerja seperti lensa sehingga pensil bisa tampak lebih tebal, tetapi itu akibat bentuk gelas dan terjadi terpisah dari pembiasan di permukaan air.',
        ]],
        ['note', '<strong>Keselamatan</strong>: letakkan gelas kaca yang mudah pecah di tengah meja, dan jika air tumpah, segera lap supaya tidak ada yang terpeleset. Jangan lakukan percobaan ini di dekat alat listrik.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Pada percobaan pertama, sebelum air dituangkan, cahaya dari koin terhalang tepi gelas dan tidak sampai ke matamu. Koin terlihat setelah air dituangkan karena cahaya dari koin <strong>berbelok di bidang batas antara air dan udara</strong>, melewati bagian atas tepi gelas, lalu masuk ke matamu. Inilah <strong>pembiasan cahaya</strong>.'],
        ['p', 'Cahaya berbelok karena kecepatan cahaya berbeda di setiap zat. Di dalam air, cahaya melambat dan bergerak dengan kecepatan kira-kira tiga perempat kecepatannya di udara. Ketika cahaya mengenai bidang batas dua zat secara miring, kecepatannya berubah lebih dulu di satu sisi sehingga arah rambatnya berbelok. Cahaya yang masuk tegak lurus terhadap bidang batas hanya berubah kecepatannya; arahnya tidak berbelok.'],
        ['p', 'Ketika cahaya masuk dari udara ke air, cahaya berbelok mendekati garis yang tegak lurus terhadap bidang batas (garis normal); ketika keluar dari air ke udara, cahaya berbelok menjauhi garis normal. Namun, mata kita tidak tahu bahwa cahaya telah berbelok: kita melihat benda pada perpanjangan garis datangnya cahaya, seolah-olah cahaya datang lurus. Karena itu, koin tampak lebih tinggi daripada letak sebenarnya, dan pensil di dalam air tampak patah di permukaan air.'],
        ['h3', 'Mengapa kolam renang tampak dangkal'],
        ['p', 'Karena alasan yang sama, dasar air tampak lebih dangkal daripada sebenarnya jika dilihat dari atas. Jika dilihat hampir tegak lurus dari atas, dasar itu tampak berada pada kira-kira tiga perempat kedalaman sebenarnya. Meskipun air tampak dangkal, jangan lengah, dan jangan masuk ke air jika kamu tidak tahu seberapa dalam air itu.'],

        ['h2', 'Di mana pembiasan cahaya digunakan?'],
        ['ul', [
          '<strong>Kacamata dan lensa kamera</strong>: memanfaatkan cahaya yang berbelok di permukaan lengkung lensa kaca atau plastik untuk mengumpulkan atau menyebarkan cahaya.',
          '<strong>Prisma dan pelangi</strong>: setiap warna cahaya berbelok dengan besar yang sedikit berbeda, sehingga cahaya putih terurai menjadi banyak warna. Penjelasan lengkapnya ada di halaman <a href="/id/learn/dispersion/">dispersi cahaya</a>.',
          '<strong>Saat menangkap ikan di dalam air</strong>: ikan di dalam air terlihat di tempat yang berbeda dari letak sebenarnya, sehingga hewan dan orang yang menangkap ikan harus memperhitungkan selisih antara tempat yang terlihat dan tempat yang sebenarnya.',
        ]],

        ['h2', 'Adegan dalam game'],
        ['p', 'Dalam PRISM, puzzle cahaya dari A Driven, tidak ada perangkat yang menghitung pembiasan. Cahaya bergerak lurus mengikuti petak, dan ketika bertemu kepingan seperti cermin atau cermin setengah tembus, cahaya berubah arah atau terbagi dua menurut aturan yang sudah ditetapkan.'],
        ['p', 'Prisma menguraikan cahaya putih yang masuk dari sisi alasnya menurut warna, tetapi itu dilakukan dengan aturan yang ditetapkan game, bukan hasil perhitungan pembiasan. Cukup ingat bahwa pada prisma sungguhan, penyebab warna-warna terurai adalah pembiasan. Pelajari prisma lebih lanjut di halaman <a href="/id/learn/dispersion/">dispersi cahaya</a>, dan coba juga <a href="/id/daily/">puzzle cahaya hari ini</a>.'],
      ],
      check: [
        {
          q: 'Pada percobaan gelas, mengapa koin yang tersembunyi terlihat setelah air dituangkan?',
          a: 'Karena cahaya dari koin, saat keluar dari air ke udara, berbelok di bidang batas, melewati bagian atas tepi gelas, lalu masuk ke mata. Pembelokan cahaya di bidang batas seperti ini adalah pembiasan.',
        },
        {
          q: 'Mengapa cahaya berbelok saat masuk ke air?',
          a: 'Karena kecepatan cahaya berbeda di setiap zat. Di dalam air cahaya lebih lambat daripada di udara, dan ketika cahaya mengenai bidang batas secara miring, kecepatannya berubah sehingga arahnya berbelok.',
        },
        {
          q: 'Jika cahaya masuk tegak lurus ke permukaan air, apakah cahaya berbelok?',
          a: 'Tidak. Cahaya yang masuk tegak lurus hanya berubah kecepatannya; arah rambatnya tetap sama.',
        },
      ],
      differs: [
        'Dalam game tidak ada pembiasan. Game tidak menghitung perubahan kecepatan dan pembelokan cahaya saat melewati air atau kaca.',
        'Prisma dalam game menguraikan cahaya putih yang masuk dari sisi alasnya menurut warna, tetapi tidak menghitung besaran fisika seperti indeks bias: game menentukan arahnya dengan aturannya sendiri.',
        'Cahaya sungguhan berbelok dengan berbagai sudut, tergantung sudut datangnya pada bidang batas. Dalam game cahaya hanya bergerak ke empat arah, jadi sudut-sudut yang berkesinambungan seperti itu tidak muncul.',
        'Halaman ini menjelaskan dengan kata-kata ke arah mana cahaya berbelok dan mengapa. Cara menghitung dengan tepat seberapa besar cahaya berbelok (hukum Snellius) tidak dibahas.',
      ],
    },

    de: {
      title: 'Die Brechung des Lichts',
      seoTitle: 'Lichtbrechung: Warum eine Münze im Becher zu schweben scheint | PRISM',
      subtitle: 'Versuch mit Becher und Münze · Schulstoff Naturwissenschaften',
      desc: 'Warum wird Licht abgelenkt, wenn es ins Wasser eintritt? Mit einem Versuch, bei dem eine versteckte Münze im Becher nach oben zu rücken scheint, und einem, bei dem ein Stift geknickt aussieht, beobachten wir die Brechung des Lichts und erklären einfach, warum ein Schwimmbecken flacher aussieht, als es ist.',
      definition: 'Die Brechung des Lichts ist die Erscheinung, dass Licht, das schräg von einem Stoff in einen anderen übergeht (zum Beispiel von Luft in Wasser), an der Grenzfläche zwischen den beiden Stoffen seine Richtung ändert, weil die Lichtgeschwindigkeit in jedem Stoff verschieden ist.',
      level: 'Klasse 5–6 · Sekundarstufe I',
      minutes: '15 Minuten',
      materials: 'Ein undurchsichtiger Becher mit flachem Boden (ein Pappbecher geht auch), eine Münze und Klebeband, Wasser, ein durchsichtiger Plastikbecher (oder ein Glas), ein Stift und ein Freund oder eine Freundin, die dir hilft.',
      curriculum: 'Passt zum Physikunterricht der Sekundarstufe I: Im Themenbereich Optik wird die Brechung des Lichts zusammen mit der Reflexion behandelt. Wann genau, ist je nach Bundesland unterschiedlich geregelt.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Du machst zwei Dinge. Zuerst schaust du, wie eine Münze vor und nach dem Eingießen von Wasser aussieht, und danach betrachtest du einen Stift im Wasser schräg von oben.'],
        ['h3', '1. Eine versteckte Münze taucht wieder auf'],
        ['ol', [
          'Klebe eine Münze mit Klebeband in die Mitte des Bodens des undurchsichtigen Bechers. Stelle den Becher auf den Tisch.',
          'Geh vom Becher weg und senke dabei den Kopf, bis du die Stelle findest, an der der Becherrand die Münze gerade verdeckt. Bewege von dort aus den Kopf nicht mehr.',
          'Dein Freund oder deine Freundin gießt langsam Wasser in den Becher. Pass auf, dass niemand den Becher berührt: Wenn sich der Becher oder dein Kopf bewegt, ändert sich die Ausgangsstelle. Wenn sich das Wasser beruhigt hat, schau mit einem Auge und prüfe, ob die Münze wieder zu sehen ist.',
        ]],
        ['h3', '2. Ein Stift, der im Wasser geknickt aussieht'],
        ['ol', [
          'Fülle den durchsichtigen Becher etwa zur Hälfte mit Wasser und stelle den Stift schräg hinein.',
          'Schau schräg von oben in den Becher und beobachte, wie der Stift nahe der Wasseroberfläche aussieht.',
          'Achte auch darauf, ob der Teil des Stifts unter Wasser kürzer aussieht, als er ist. Von der Seite gesehen wirkt der runde Becher wie eine Linse und kann den Stift dicker aussehen lassen. Das liegt an der Form des Bechers und ist etwas anderes als die Brechung an der Wasseroberfläche.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Stelle ein zerbrechliches Glas in die Mitte des Tisches, und wische verschüttetes Wasser sofort auf, damit niemand ausrutscht. Mach den Versuch nicht in der Nähe von Elektrogeräten.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Im ersten Versuch wurde das Licht von der Münze vor dem Eingießen vom Becherrand aufgehalten und kam nicht in dein Auge. Dass die Münze nach dem Eingießen zu sehen war, liegt daran, dass das Licht von der Münze <strong>an der Grenzfläche zwischen Wasser und Luft abgeknickt</strong> ist, über den Becherrand hinweg kam und in dein Auge fiel. Das ist die <strong>Brechung des Lichts</strong>.'],
        ['p', 'Licht wird abgelenkt, weil seine Geschwindigkeit in jedem Stoff verschieden ist. Im Wasser wird Licht langsamer und bewegt sich mit etwa drei Vierteln seiner Geschwindigkeit in Luft. Trifft Licht schräg auf die Grenzfläche zwischen zwei Stoffen, ändert sich seine Geschwindigkeit zuerst auf einer Seite, und seine Ausbreitungsrichtung knickt ab. Licht, das senkrecht auf die Grenzfläche trifft, ändert nur seine Geschwindigkeit; seine Richtung knickt nicht ab.'],
        ['p', 'Geht Licht von Luft in Wasser über, wird es zur senkrechten Linie auf der Grenzfläche (dem Lot) hin gebrochen; geht es von Wasser in Luft über, wird es vom Lot weg gebrochen. Unsere Augen wissen aber nicht, dass das Licht abgeknickt ist: Wir sehen den Gegenstand in der Verlängerung der Richtung, aus der das Licht kommt, als wäre es geradlinig gekommen. Darum sieht die Münze höher aus, als sie wirklich liegt, und der Stift im Wasser sieht an der Wasseroberfläche geknickt aus.'],
        ['h3', 'Warum ein Schwimmbecken flacher aussieht'],
        ['p', 'Aus demselben Grund sieht der Boden unter Wasser von oben flacher aus, als er ist. Schaut man fast senkrecht hinunter, scheint er in etwa drei Vierteln der wirklichen Tiefe zu liegen. Auch wenn das Wasser flach aussieht, sei vorsichtig, und geh nicht hinein, wenn du nicht weißt, wie tief es ist.'],

        ['h2', 'Wo wird die Brechung des Lichts genutzt?'],
        ['ul', [
          '<strong>Brillen und Kameraobjektive</strong>: Sie nutzen, dass Licht an den gewölbten Flächen von Linsen aus Glas oder Kunststoff abgeknickt wird, um Licht zu sammeln oder zu zerstreuen.',
          '<strong>Prismen und Regenbogen</strong>: Licht wird je nach Farbe etwas unterschiedlich stark gebrochen, deshalb wird weißes Licht in viele Farben zerlegt. Mehr dazu steht auf der Seite <a href="/de/learn/dispersion/">Dispersion des Lichts</a>.',
          '<strong>Beim Fangen von Fischen im Wasser</strong>: Ein Fisch im Wasser ist an einer anderen Stelle zu sehen, als er wirklich ist. Tiere und Menschen, die Fische fangen, müssen den Unterschied zwischen der gesehenen und der wirklichen Stelle berücksichtigen.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'Im Lichtpuzzle PRISM von A Driven gibt es nichts, was die Brechung berechnet. Das Licht läuft geradeaus an den Feldern entlang, und wenn es auf ein Teil wie einen Spiegel oder einen halbdurchlässigen Spiegel trifft, ändert es nach einer festen Regel die Richtung oder teilt sich in zwei.'],
        ['p', 'Das Prisma zerlegt weißes Licht, das von der Grundseite her eintritt, nach Farben, aber das geschieht nach einer Regel, die das Spiel festlegt, nicht als Ergebnis einer Brechungsrechnung. Es genügt zu wissen, dass bei einem echten Prisma die Brechung der Grund dafür ist, dass sich die Farben trennen. Mehr über das Prisma erfährst du auf der Seite <a href="/de/learn/dispersion/">Dispersion des Lichts</a>, und probier auch das <a href="/de/daily/">Lichtpuzzle des Tages</a>.'],
      ],
      check: [
        {
          q: 'Warum war im Becher-Versuch die versteckte Münze zu sehen, als Wasser eingegossen wurde?',
          a: 'Weil das Licht von der Münze beim Übergang vom Wasser in die Luft an der Grenzfläche abgeknickt ist, über den Becherrand hinweg kam und ins Auge fiel. Dieses Abknicken des Lichts an der Grenzfläche ist die Brechung.',
        },
        {
          q: 'Warum wird Licht abgelenkt, wenn es ins Wasser eintritt?',
          a: 'Weil die Lichtgeschwindigkeit in jedem Stoff verschieden ist. Im Wasser ist Licht langsamer als in Luft, und wenn es schräg auf die Grenzfläche trifft, ändert sich seine Geschwindigkeit und seine Richtung knickt ab.',
        },
        {
          q: 'Wird Licht abgelenkt, wenn es senkrecht auf die Wasseroberfläche trifft?',
          a: 'Nein. Licht, das senkrecht eintritt, ändert nur seine Geschwindigkeit; es läuft in derselben Richtung weiter.',
        },
      ],
      differs: [
        'Im Spiel gibt es keine Brechung. Es berechnet nicht, wie Licht beim Durchgang durch Wasser oder Glas seine Geschwindigkeit ändert und abknickt.',
        'Das Prisma im Spiel zerlegt weißes Licht, das von der Grundseite her eintritt, nach Farben, berechnet dabei aber keine physikalischen Größen wie die Brechzahl: Das Spiel legt die Richtungen nach seiner eigenen Regel fest.',
        'Echtes Licht wird je nach dem Winkel, unter dem es auf die Grenzfläche trifft, unter ganz verschiedenen Winkeln gebrochen. Im Spiel läuft das Licht nur in vier Richtungen, deshalb kommen solche stufenlosen Winkel nicht vor.',
        'Diese Seite erklärt in Worten, in welche Richtung Licht abknickt und warum. Wie man genau berechnet, wie stark es abknickt (Brechungsgesetz von Snellius), wird nicht behandelt.',
      ],
    },

    'pt-BR': {
      title: 'A refração da luz',
      seoTitle: 'Refração da luz: por que uma moeda no copo parece subir | PRISM',
      subtitle: 'Experimento com um copo e uma moeda · conceito de ciências',
      desc: 'Por que a luz se desvia ao entrar na água? Com um experimento em que uma moeda escondida num copo parece subir e outro em que um lápis parece quebrado, observamos a refração da luz e explicamos de forma simples por que uma piscina parece mais rasa do que é.',
      definition: 'A refração da luz é o fenômeno em que a luz, ao passar de forma inclinada de um material para outro (por exemplo, do ar para a água), muda de direção na superfície de separação entre os dois materiais, porque a velocidade da luz é diferente em cada material.',
      level: '5º ano ao 9º ano do Ensino Fundamental',
      minutes: '15 minutos',
      materials: 'Um copo opaco de fundo plano (pode ser um copo de papel), uma moeda e fita adesiva, água, um copo transparente de plástico (ou de vidro), um lápis e um amigo ou uma amiga para ajudar.',
      curriculum: 'Relaciona-se com a BNCC: em Ciências, nos anos finais do Ensino Fundamental, estuda-se a luz, e a refração aparece junto com a reflexão.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Você vai fazer duas coisas. Primeiro, observe como uma moeda aparece antes e depois de colocar água; depois, olhe um lápis dentro da água, de cima e de forma inclinada.'],
        ['h3', '1. Uma moeda escondida volta a aparecer'],
        ['ol', [
          'Prenda uma moeda com fita adesiva no centro do fundo do copo opaco. Coloque o copo sobre a mesa.',
          'Afaste-se do copo abaixando a cabeça até encontrar o ponto em que a borda do copo acaba de esconder a moeda. A partir desse ponto, não mexa a cabeça.',
          'Seu amigo ou sua amiga coloca água no copo devagar. Tome cuidado para não encostar no copo: se o copo ou a sua cabeça se mexerem, o ponto inicial muda. Quando a água parar de balançar, olhe com um olho só e veja se a moeda volta a aparecer.',
        ]],
        ['h3', '2. Um lápis que parece quebrado na água'],
        ['ol', [
          'Encha o copo transparente com água até mais ou menos a metade e coloque o lápis inclinado dentro dele.',
          'Olhe o copo de cima, de forma inclinada, e observe como o lápis aparece perto da superfície da água.',
          'Veja também se a parte do lápis que está debaixo da água parece mais curta do que é. Visto de lado, o copo redondo funciona como uma lente e pode fazer o lápis parecer mais grosso, mas isso vem do formato do copo e é diferente da refração na superfície da água.',
        ]],
        ['note', '<strong>Segurança</strong>: coloque o copo de vidro, que quebra com facilidade, no meio da mesa, e se a água derramar, enxugue na hora para ninguém escorregar. Não faça o experimento perto de aparelhos elétricos.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'No primeiro experimento, antes de colocar água, a luz que vinha da moeda era barrada pela borda do copo e não chegava ao seu olho. A moeda apareceu depois que a água foi colocada porque a luz que vinha dela <strong>se desviou na superfície de separação entre a água e o ar</strong>, passou por cima da borda do copo e entrou no seu olho. Isso é a <strong>refração da luz</strong>.'],
        ['p', 'A luz se desvia porque sua velocidade é diferente em cada material. Na água, a luz fica mais lenta e avança a cerca de três quartos da sua velocidade no ar. Quando a luz chega de forma inclinada à superfície de separação entre dois materiais, sua velocidade muda primeiro de um lado, e sua direção se desvia. A luz que chega perpendicularmente à superfície de separação só muda de velocidade; sua direção não se desvia.'],
        ['p', 'Quando a luz passa do ar para a água, ela se desvia aproximando-se da linha perpendicular à superfície de separação (a reta normal); quando passa da água para o ar, desvia-se afastando-se da normal. Mas nossos olhos não sabem que a luz se desviou: vemos o objeto no prolongamento da direção de onde a luz chega, como se ela tivesse vindo em linha reta. Por isso a moeda parece estar mais alta do que realmente está, e o lápis dentro da água parece quebrado na superfície.'],
        ['h3', 'Por que uma piscina parece mais rasa'],
        ['p', 'Pelo mesmo motivo, o fundo da água parece mais raso do que é quando visto de cima. Olhando quase na vertical, ele parece estar a cerca de três quartos da profundidade real. Mesmo que a água pareça rasa, não se descuide, e não entre se não souber qual é a profundidade.'],

        ['h2', 'Onde a refração da luz é usada?'],
        ['ul', [
          '<strong>Óculos e lentes de câmera</strong>: aproveitam o desvio da luz nas superfícies curvas das lentes de vidro ou de plástico para concentrar ou espalhar a luz.',
          '<strong>Prismas e arco-íris</strong>: a luz se desvia uma quantidade um pouco diferente conforme a cor, então a luz branca se separa em muitas cores. Há mais detalhes na página sobre <a href="/pt-BR/learn/dispersion/">a dispersão da luz</a>.',
          '<strong>Ao pegar peixes na água</strong>: um peixe na água aparece num lugar diferente de onde realmente está, então os animais e as pessoas que pescam precisam levar em conta a diferença entre o lugar onde o peixe aparece e o lugar real.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'No quebra-cabeça de luz PRISM, da A Driven, nada calcula a refração. A luz avança em linha reta pelas casas e, quando encontra uma peça como um espelho ou um espelho semitransparente, muda de direção ou se divide em duas segundo uma regra fixa.'],
        ['p', 'O prisma separa por cores a luz branca que entra pelo lado da base, mas faz isso com uma regra definida pelo jogo, e não como resultado de um cálculo de refração. Basta saber que, num prisma de verdade, a causa da separação das cores é a refração. Saiba mais sobre o prisma na página sobre <a href="/pt-BR/learn/dispersion/">a dispersão da luz</a> e experimente também o <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a>.'],
      ],
      check: [
        {
          q: 'No experimento do copo, por que a moeda escondida apareceu quando a água foi colocada?',
          a: 'Porque a luz que vinha da moeda, ao passar da água para o ar, se desviou na superfície de separação, passou por cima da borda do copo e chegou ao olho. Esse desvio da luz na superfície de separação é a refração.',
        },
        {
          q: 'Por que a luz se desvia ao entrar na água?',
          a: 'Porque a velocidade da luz é diferente em cada material. Na água a luz é mais lenta do que no ar, e quando chega de forma inclinada à superfície de separação, sua velocidade muda e sua direção se desvia.',
        },
        {
          q: 'Se a luz chega perpendicularmente à superfície da água, ela se desvia?',
          a: 'Não. A luz que entra perpendicularmente só muda de velocidade; continua avançando na mesma direção.',
        },
      ],
      differs: [
        'No jogo não há refração. Ele não calcula como a luz muda de velocidade e se desvia ao atravessar a água ou o vidro.',
        'O prisma do jogo separa por cores a luz branca que entra pelo lado da base, mas não calcula grandezas físicas como o índice de refração: o jogo define as direções com sua própria regra.',
        'A luz real se desvia em muitos ângulos diferentes, conforme o ângulo com que chega à superfície de separação. No jogo a luz só avança em quatro direções, então esses ângulos contínuos não aparecem.',
        'Esta página explica com palavras para onde a luz se desvia e por quê. Não trata de como calcular exatamente quanto ela se desvia (a lei de Snell).',
      ],
    },

    vi: {
      title: 'Sự khúc xạ ánh sáng',
      seoTitle: 'Sự khúc xạ ánh sáng: vì sao đồng xu trong cốc nước trông như nổi lên | PRISM',
      subtitle: 'Thí nghiệm với cốc nước và đồng xu · kiến thức khoa học',
      desc: 'Vì sao ánh sáng bị gãy khúc khi đi vào nước? Với thí nghiệm đồng xu giấu trong cốc trông như nổi lên và thí nghiệm chiếc bút chì trông như bị gãy, ta quan sát sự khúc xạ ánh sáng và giải thích đơn giản vì sao bể bơi trông nông hơn thực tế.',
      definition: 'Sự khúc xạ ánh sáng là hiện tượng khi ánh sáng đi xiên từ môi trường này sang môi trường khác (chẳng hạn từ không khí vào nước), nó đổi hướng tại mặt phân cách giữa hai môi trường, vì tốc độ của ánh sáng khác nhau trong mỗi môi trường.',
      level: 'Lớp 5 đến lớp 9',
      minutes: '15 phút',
      materials: 'Một chiếc cốc không trong suốt có đáy phẳng (có thể là cốc giấy), một đồng xu và băng dính, nước, một chiếc cốc nhựa (hoặc thủy tinh) trong suốt, một cây bút chì và một người bạn giúp đỡ.',
      curriculum: 'Liên quan đến Chương trình giáo dục phổ thông 2018: ở THCS, môn Khoa học tự nhiên học về ánh sáng, và sự khúc xạ xuất hiện cùng với sự phản xạ.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Bạn sẽ làm hai việc. Trước tiên, quan sát đồng xu hiện ra thế nào trước và sau khi đổ nước; sau đó nhìn một cây bút chì trong nước, từ phía trên và nhìn xiên.'],
        ['h3', '1. Đồng xu bị giấu lại hiện ra'],
        ['ol', [
          'Dán một đồng xu bằng băng dính vào giữa đáy chiếc cốc không trong suốt. Đặt cốc lên bàn.',
          'Lùi ra xa cốc và cúi đầu xuống cho đến khi tìm được điểm mà mép cốc vừa vặn che mất đồng xu. Từ lúc đó, đừng cử động đầu.',
          'Bạn của bạn từ từ rót nước vào cốc. Cẩn thận đừng chạm vào cốc: nếu cốc hoặc đầu bạn nhúc nhích thì điểm ban đầu sẽ thay đổi. Khi nước hết gợn, hãy nhắm một mắt nhìn và xem đồng xu có hiện ra không.',
        ]],
        ['h3', '2. Chiếc bút chì trông như bị gãy trong nước'],
        ['ol', [
          'Đổ nước vào chiếc cốc trong suốt đến khoảng một nửa và đặt chiếc bút chì nghiêng vào trong.',
          'Nhìn vào cốc từ phía trên, nhìn xiên, và quan sát cây bút chì hiện ra thế nào gần mặt nước.',
          'Hãy xem thêm phần bút chì nằm dưới nước có trông ngắn hơn thực tế không. Nhìn từ bên cạnh, chiếc cốc tròn hoạt động như một thấu kính và có thể làm bút chì trông to hơn, nhưng điều đó đến từ hình dạng của cốc và khác với sự khúc xạ ở mặt nước.',
        ]],
        ['note', '<strong>An toàn</strong>: hãy đặt chiếc cốc thủy tinh, vốn dễ vỡ, vào giữa bàn, và nếu nước đổ ra thì lau ngay để không ai bị trượt. Không làm thí nghiệm gần các thiết bị điện.'],

        ['h2', 'Chuyện gì đã xảy ra?'],
        ['p', 'Ở thí nghiệm đầu tiên, trước khi đổ nước, ánh sáng từ đồng xu bị mép cốc chắn lại và không tới mắt bạn. Đồng xu hiện ra sau khi đổ nước vì ánh sáng từ nó <strong>bị lệch hướng tại mặt phân cách giữa nước và không khí</strong>, đi qua phía trên mép cốc và vào mắt bạn. Đó là <strong>sự khúc xạ ánh sáng</strong>.'],
        ['p', 'Ánh sáng bị lệch hướng vì tốc độ của nó khác nhau trong mỗi môi trường. Trong nước, ánh sáng chậm đi và truyền với tốc độ khoảng ba phần tư tốc độ của nó trong không khí. Khi ánh sáng tới mặt phân cách giữa hai môi trường theo hướng xiên, tốc độ của nó đổi trước ở một phía, và hướng đi bị lệch. Ánh sáng tới vuông góc với mặt phân cách chỉ đổi tốc độ; hướng đi của nó không bị lệch.'],
        ['p', 'Khi ánh sáng đi từ không khí vào nước, nó lệch về phía gần đường vuông góc với mặt phân cách (pháp tuyến); khi đi từ nước ra không khí, nó lệch ra xa pháp tuyến. Nhưng mắt ta không biết ánh sáng đã bị lệch: ta thấy vật nằm trên phần kéo dài của hướng ánh sáng tới, như thể nó đi thẳng tới. Vì vậy đồng xu trông cao hơn vị trí thật, và cây bút chì trong nước trông như bị gãy ở mặt nước.'],
        ['h3', 'Vì sao bể bơi trông nông hơn'],
        ['p', 'Vì cùng một lý do, đáy nước nhìn từ phía trên trông nông hơn thực tế. Khi nhìn gần như thẳng đứng, nó trông ở độ sâu khoảng ba phần tư độ sâu thật. Dù nước trông nông, cũng đừng chủ quan, và đừng xuống nước nếu bạn không biết độ sâu.'],

        ['h2', 'Sự khúc xạ ánh sáng được dùng ở đâu?'],
        ['ul', [
          '<strong>Kính mắt và ống kính máy ảnh</strong>: tận dụng sự lệch hướng của ánh sáng tại các mặt cong của thấu kính bằng thủy tinh hoặc nhựa để hội tụ hoặc làm tản ánh sáng.',
          '<strong>Lăng kính và cầu vồng</strong>: ánh sáng bị lệch một lượng hơi khác nhau tùy theo màu, nên ánh sáng trắng tách thành nhiều màu. Có thêm chi tiết ở trang về <a href="/vi/learn/dispersion/">sự tán sắc ánh sáng</a>.',
          '<strong>Khi bắt cá dưới nước</strong>: một con cá trong nước hiện ra ở chỗ khác với chỗ thật của nó, nên các loài vật và những người đi bắt cá phải tính đến sự chênh lệch giữa chỗ cá hiện ra và chỗ thật.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Trong trò chơi giải đố ánh sáng PRISM của A Driven, không có gì tính toán sự khúc xạ. Ánh sáng đi thẳng qua các ô và khi gặp một mảnh như gương hay gương bán mờ, nó đổi hướng hoặc chia làm hai theo một quy tắc cố định.'],
        ['p', 'Lăng kính tách ánh sáng trắng đi vào từ phía đáy thành các màu, nhưng nó làm vậy theo một quy tắc do trò chơi định ra, chứ không phải kết quả của một phép tính khúc xạ. Chỉ cần biết rằng ở một lăng kính thật, nguyên nhân khiến các màu tách ra là sự khúc xạ. Hãy tìm hiểu thêm về lăng kính ở trang về <a href="/vi/learn/dispersion/">sự tán sắc ánh sáng</a> và thử cả <a href="/vi/daily/">câu đố ánh sáng mỗi ngày</a>.'],
      ],
      check: [
        {
          q: 'Trong thí nghiệm với cái cốc, vì sao đồng xu bị giấu lại hiện ra khi đổ nước vào?',
          a: 'Vì ánh sáng từ đồng xu, khi đi từ nước ra không khí, bị lệch hướng tại mặt phân cách, đi qua phía trên mép cốc và tới mắt. Sự lệch hướng của ánh sáng tại mặt phân cách đó là sự khúc xạ.',
        },
        {
          q: 'Vì sao ánh sáng bị lệch hướng khi đi vào nước?',
          a: 'Vì tốc độ của ánh sáng khác nhau trong mỗi môi trường. Trong nước ánh sáng chậm hơn trong không khí, và khi tới mặt phân cách theo hướng xiên, tốc độ của nó đổi và hướng đi bị lệch.',
        },
        {
          q: 'Nếu ánh sáng tới vuông góc với mặt nước thì nó có bị lệch hướng không?',
          a: 'Không. Ánh sáng đi vào vuông góc chỉ đổi tốc độ; nó vẫn tiếp tục đi theo cùng một hướng.',
        },
      ],
      differs: [
        'Trong trò chơi không có khúc xạ. Nó không tính việc ánh sáng đổi tốc độ và bị lệch hướng thế nào khi đi qua nước hay thủy tinh.',
        'Lăng kính trong trò chơi tách ánh sáng trắng đi vào từ phía đáy thành các màu, nhưng không tính các đại lượng vật lí như chiết suất: trò chơi định ra các hướng bằng quy tắc riêng của nó.',
        'Ánh sáng thật bị lệch theo nhiều góc khác nhau, tùy theo góc tới mặt phân cách. Trong trò chơi ánh sáng chỉ đi theo bốn hướng, nên những góc liên tục ấy không xuất hiện.',
        'Trang này giải thích bằng lời ánh sáng lệch về phía nào và vì sao. Nó không nói về cách tính chính xác ánh sáng lệch bao nhiêu (định luật Snell).',
      ],
    },

    it: {
      title: 'La rifrazione della luce',
      seoTitle: 'Rifrazione della luce: perché una moneta nel bicchiere sembra salire | PRISM',
      subtitle: 'Esperimento con un bicchiere e una moneta · concetto di scienze',
      desc: 'Perché la luce devia quando entra nell’acqua? Con un esperimento in cui una moneta nascosta in un bicchiere sembra salire e un altro in cui una matita sembra spezzata, osserviamo la rifrazione della luce e spieghiamo in modo semplice perché una piscina sembra meno profonda di quanto è.',
      definition: 'La rifrazione della luce è il fenomeno per cui la luce, passando in modo obliquo da un materiale a un altro (per esempio dall’aria all’acqua), cambia direzione sulla superficie di separazione tra i due materiali, perché la velocità della luce è diversa in ciascun materiale.',
      level: 'Dalla classe quinta della primaria alla terza della secondaria di primo grado',
      minutes: '15 minuti',
      materials: 'Un bicchiere opaco a fondo piatto (va bene uno di carta), una moneta e del nastro adesivo, acqua, un bicchiere trasparente di plastica (o di vetro), una matita e un amico o un’amica che ti aiuti.',
      curriculum: 'Si collega alle Indicazioni nazionali: in scienze, nella scuola secondaria di primo grado, si studia la luce, e la rifrazione compare insieme alla riflessione.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Farai due cose. Prima osserva come appare una moneta prima e dopo aver versato l’acqua; poi guarda una matita nell’acqua, dall’alto e di sbieco.'],
        ['h3', '1. Una moneta nascosta riappare'],
        ['ol', [
          'Fissa una moneta con il nastro adesivo al centro del fondo del bicchiere opaco. Appoggia il bicchiere sul tavolo.',
          'Allontanati dal bicchiere abbassando la testa finché trovi il punto in cui il bordo del bicchiere ha appena nascosto la moneta. Da quel punto in poi non muovere la testa.',
          'Il tuo amico o la tua amica versa piano l’acqua nel bicchiere. Fai attenzione a non toccare il bicchiere: se il bicchiere o la tua testa si muovono, il punto iniziale cambia. Quando l’acqua smette di muoversi, guarda con un occhio solo e vedi se la moneta riappare.',
        ]],
        ['h3', '2. Una matita che sembra spezzata nell’acqua'],
        ['ol', [
          'Riempi il bicchiere trasparente d’acqua fino a circa metà e metti dentro la matita inclinata.',
          'Guarda il bicchiere dall’alto, di sbieco, e osserva come appare la matita vicino alla superficie dell’acqua.',
          'Guarda anche se la parte della matita che sta sott’acqua sembra più corta di quanto è. Visto di lato, il bicchiere tondo funziona come una lente e può far sembrare la matita più spessa, ma questo dipende dalla forma del bicchiere ed è diverso dalla rifrazione sulla superficie dell’acqua.',
        ]],
        ['note', '<strong>Sicurezza</strong>: metti il bicchiere di vetro, che si rompe facilmente, al centro del tavolo, e se l’acqua si rovescia asciugala subito perché nessuno scivoli. Non fare l’esperimento vicino ad apparecchi elettrici.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'Nel primo esperimento, prima di versare l’acqua, la luce che veniva dalla moneta era bloccata dal bordo del bicchiere e non arrivava al tuo occhio. La moneta è apparsa dopo aver versato l’acqua perché la luce che veniva da essa <strong>ha deviato sulla superficie di separazione tra l’acqua e l’aria</strong>, è passata sopra il bordo del bicchiere ed è entrata nel tuo occhio. Questa è la <strong>rifrazione della luce</strong>.'],
        ['p', 'La luce devia perché la sua velocità è diversa in ciascun materiale. Nell’acqua la luce rallenta e avanza a circa tre quarti della sua velocità nell’aria. Quando la luce arriva obliqua alla superficie di separazione tra due materiali, la sua velocità cambia prima da un lato, e la sua direzione devia. La luce che arriva perpendicolare alla superficie di separazione cambia solo velocità; la sua direzione non devia.'],
        ['p', 'Quando la luce passa dall’aria all’acqua, devia avvicinandosi alla perpendicolare alla superficie di separazione (la normale); quando passa dall’acqua all’aria, devia allontanandosi dalla normale. Ma i nostri occhi non sanno che la luce ha deviato: vediamo l’oggetto sul prolungamento della direzione da cui arriva la luce, come se fosse venuta in linea retta. Per questo la moneta sembra più in alto di dove è davvero, e la matita nell’acqua sembra spezzata sulla superficie.'],
        ['h3', 'Perché una piscina sembra meno profonda'],
        ['p', 'Per lo stesso motivo, il fondo dell’acqua visto dall’alto sembra meno profondo di quanto è. Guardando quasi in verticale, sembra trovarsi a circa tre quarti della profondità reale. Anche se l’acqua sembra poco profonda, non essere imprudente, e non entrare se non sai quanto è profonda.'],

        ['h2', 'Dove si usa la rifrazione della luce?'],
        ['ul', [
          '<strong>Occhiali e obiettivi fotografici</strong>: sfruttano la deviazione della luce sulle superfici curve delle lenti di vetro o di plastica per concentrare o disperdere la luce.',
          '<strong>Prismi e arcobaleni</strong>: la luce devia di una quantità leggermente diversa a seconda del colore, quindi la luce bianca si separa in molti colori. Ci sono più dettagli nella pagina sulla <a href="/it/learn/dispersion/">dispersione della luce</a>.',
          '<strong>Quando si pescano pesci nell’acqua</strong>: un pesce nell’acqua appare in un posto diverso da dove si trova davvero, quindi gli animali e le persone che pescano devono tenere conto della differenza tra il punto in cui il pesce appare e il punto reale.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'Nel puzzle di luce PRISM di A Driven, niente calcola la rifrazione. La luce avanza in linea retta attraverso le caselle e, quando incontra un pezzo come uno specchio o uno specchio semiriflettente, cambia direzione o si divide in due secondo una regola fissa.'],
        ['p', 'Il prisma separa in colori la luce bianca che entra dal lato della base, ma lo fa con una regola definita dal gioco, e non come risultato di un calcolo di rifrazione. Basta sapere che, in un prisma vero, la causa della separazione dei colori è la rifrazione. Scopri di più sul prisma nella pagina sulla <a href="/it/learn/dispersion/">dispersione della luce</a> e prova anche gli <a href="/it/daily/">enigmi del giorno</a>.'],
      ],
      check: [
        {
          q: 'Nell’esperimento del bicchiere, perché la moneta nascosta è apparsa quando è stata versata l’acqua?',
          a: 'Perché la luce che veniva dalla moneta, passando dall’acqua all’aria, ha deviato sulla superficie di separazione, è passata sopra il bordo del bicchiere ed è arrivata all’occhio. Questa deviazione della luce sulla superficie di separazione è la rifrazione.',
        },
        {
          q: 'Perché la luce devia quando entra nell’acqua?',
          a: 'Perché la velocità della luce è diversa in ciascun materiale. Nell’acqua la luce è più lenta che nell’aria, e quando arriva obliqua alla superficie di separazione la sua velocità cambia e la sua direzione devia.',
        },
        {
          q: 'Se la luce arriva perpendicolare alla superficie dell’acqua, devia?',
          a: 'No. La luce che entra perpendicolare cambia solo velocità; continua ad avanzare nella stessa direzione.',
        },
      ],
      differs: [
        'Nel gioco non c’è rifrazione. Non calcola come la luce cambia velocità e devia attraversando l’acqua o il vetro.',
        'Il prisma del gioco separa in colori la luce bianca che entra dal lato della base, ma non calcola grandezze fisiche come l’indice di rifrazione: il gioco definisce le direzioni con una sua regola.',
        'La luce reale devia con molti angoli diversi, a seconda dell’angolo con cui arriva alla superficie di separazione. Nel gioco la luce avanza solo in quattro direzioni, quindi questi angoli continui non compaiono.',
        'Questa pagina spiega a parole da che parte devia la luce e perché. Non tratta di come calcolare esattamente quanto devia (la legge di Snell).',
      ],
    },

    tr: {
      title: 'Işığın kırılması',
      seoTitle: 'Işığın kırılması: bardaktaki para neden yükselmiş gibi görünür | PRISM',
      subtitle: 'Bardak ve parayla deney · fen kavramı',
      desc: 'Işık suya girerken neden yön değiştirir? Bardakta saklı bir paranın yükselmiş gibi göründüğü ve bir kalemin kırık göründüğü iki deneyle ışığın kırılmasını gözlemliyor ve bir havuzun neden olduğundan sığ göründüğünü kolayca açıklıyoruz.',
      definition: 'Işığın kırılması, ışık bir maddeden başka bir maddeye (örneğin havadan suya) eğik girdiğinde, ışığın hızı her maddede farklı olduğu için iki maddenin sınırında yön değiştirmesi olayıdır.',
      level: '5–8. sınıf',
      minutes: '15 dakika',
      materials: 'Tabanı düz, saydam olmayan bir bardak (kâğıt bardak olabilir), bir madeni para ve bant, su, saydam plastik (ya da cam) bir bardak, bir kurşun kalem ve yardım edecek bir arkadaş.',
      curriculum: 'MEB Fen Bilimleri Dersi Öğretim Programı ile ilgilidir: ortaokulda Fen Bilimleri dersinde ışık işlenir ve kırılma, yansıma ile birlikte yer alır.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'İki şey yapacaksın. Önce paranın su koymadan önce ve sonra nasıl göründüğünü izle; sonra suyun içindeki bir kaleme yukarıdan ve eğik bakarak bak.'],
        ['h3', '1. Saklı bir para yeniden görünür'],
        ['ol', [
          'Bir madeni parayı bantla saydam olmayan bardağın tabanının ortasına yapıştır. Bardağı masaya koy.',
          'Bardaktan uzaklaşıp başını alçaltarak bardağın kenarının parayı tam olarak gizlediği noktayı bul. O noktadan sonra başını oynatma.',
          'Arkadaşın bardağa yavaşça su doldursun. Bardağa dokunmamaya dikkat et: bardak ya da başın kımıldarsa ilk nokta değişir. Su dalgalanmayı bırakınca tek gözünle bak ve paranın yeniden görünüp görünmediğine bak.',
        ]],
        ['h3', '2. Suda kırık görünen kalem'],
        ['ol', [
          'Saydam bardağı yaklaşık yarısına kadar suyla doldur ve kalemi eğik olarak içine koy.',
          'Bardağa yukarıdan, eğik olarak bak ve kalemin su yüzeyine yakın yerde nasıl göründüğünü izle.',
          'Kalemin su altında kalan kısmının olduğundan kısa görünüp görünmediğine de bak. Yandan bakıldığında yuvarlak bardak bir mercek gibi çalışır ve kalemi daha kalın gösterebilir; ama bu bardağın biçiminden gelir ve su yüzeyindeki kırılmadan farklıdır.',
        ]],
        ['note', '<strong>Güvenlik</strong>: kolay kırılan cam bardağı masanın ortasına koy; su dökülürse kimse kaymasın diye hemen sil. Deneyi elektrikli aletlerin yakınında yapma.'],

        ['h2', 'Ne oldu?'],
        ['p', 'İlk deneyde, su koymadan önce paradan gelen ışık bardağın kenarı tarafından engelleniyordu ve gözüne ulaşmıyordu. Su konduktan sonra para göründü, çünkü ondan gelen ışık <strong>su ile hava arasındaki sınırda yön değiştirdi</strong>, bardağın kenarının üstünden geçti ve gözüne girdi. Buna <strong>ışığın kırılması</strong> denir.'],
        ['p', 'Işık, hızı her maddede farklı olduğu için yön değiştirir. Suda ışık yavaşlar ve havadaki hızının yaklaşık dörtte üçüyle ilerler. Işık iki madde arasındaki sınıra eğik geldiğinde hızı önce bir tarafta değişir ve yönü sapar. Sınıra dik gelen ışık yalnızca hız değiştirir; yönü sapmaz.'],
        ['p', 'Işık havadan suya geçerken sınıra dik doğruya (normale) yaklaşacak şekilde sapar; sudan havaya geçerken normalden uzaklaşacak şekilde sapar. Ama gözlerimiz ışığın yön değiştirdiğini bilmez: cismi, ışığın geldiği yönün uzantısında, sanki ışık düz gelmiş gibi görürüz. Bu yüzden para gerçekte olduğundan daha yüksekte görünür ve suyun içindeki kalem su yüzeyinde kırılmış gibi görünür.'],
        ['h3', 'Havuz neden daha sığ görünür'],
        ['p', 'Aynı nedenle, suyun dibi yukarıdan bakıldığında olduğundan daha sığ görünür. Neredeyse dik bakıldığında gerçek derinliğin yaklaşık dörtte üçünde görünür. Su sığ görünse bile dikkatsiz olma ve derinliğini bilmiyorsan suya girme.'],

        ['h2', 'Işığın kırılması nerelerde kullanılır?'],
        ['ul', [
          '<strong>Gözlükler ve kamera mercekleri</strong>: cam ya da plastik merceklerin eğri yüzeylerinde ışığın yön değiştirmesinden yararlanarak ışığı toplar ya da dağıtır.',
          '<strong>Prizmalar ve gökkuşağı</strong>: ışık renge göre biraz farklı miktarda sapar, bu yüzden beyaz ışık birçok renge ayrılır. Daha fazla ayrıntı <a href="/tr/learn/dispersion/">ışığın dispersiyonu</a> sayfasında var.',
          '<strong>Suda balık avlarken</strong>: sudaki bir balık gerçekte olduğu yerden farklı bir yerde görünür; bu yüzden balık avlayan hayvanlar ve insanlar balığın göründüğü yer ile gerçek yeri arasındaki farkı hesaba katmak zorundadır.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'A Driven’ın ışık bulmacası PRISM’de hiçbir şey kırılmayı hesaplamaz. Işık karelerde düz ilerler ve ayna ya da yarı geçirgen ayna gibi bir parçayla karşılaştığında sabit bir kurala göre yön değiştirir ya da ikiye ayrılır.'],
        ['p', 'Prizma, taban tarafından giren beyaz ışığı renklerine ayırır; ama bunu bir kırılma hesabının sonucu olarak değil, oyunun belirlediği bir kuralla yapar. Gerçek bir prizmada renklerin ayrılma nedeninin kırılma olduğunu bilmek yeterlidir. Prizma hakkında daha fazlasını <a href="/tr/learn/dispersion/">ışığın dispersiyonu</a> sayfasında öğren ve <a href="/tr/daily/">günün bulmacasını</a> da dene.'],
      ],
      check: [
        {
          q: 'Bardak deneyinde su konduğunda saklı para neden göründü?',
          a: 'Çünkü paradan gelen ışık, sudan havaya geçerken sınırda yön değiştirdi, bardağın kenarının üstünden geçti ve gözüne ulaştı. Işığın sınırdaki bu yön değiştirmesi kırılmadır.',
        },
        {
          q: 'Işık suya girerken neden yön değiştirir?',
          a: 'Çünkü ışığın hızı her maddede farklıdır. Suda ışık havadakinden yavaştır ve sınıra eğik geldiğinde hızı değişir ve yönü sapar.',
        },
        {
          q: 'Işık su yüzeyine dik gelirse yön değiştirir mi?',
          a: 'Hayır. Dik giren ışık yalnızca hız değiştirir; aynı yönde ilerlemeye devam eder.',
        },
      ],
      differs: [
        'Oyunda kırılma yoktur. Işığın su ya da camdan geçerken hızını nasıl değiştirdiğini ve nasıl saptığını hesaplamaz.',
        'Oyundaki prizma taban tarafından giren beyaz ışığı renklerine ayırır; ama kırılma indisi gibi fiziksel nicelikleri hesaplamaz: oyun yönleri kendi kuralıyla belirler.',
        'Gerçek ışık, sınıra geliş açısına göre birçok farklı açıyla sapar. Oyunda ışık yalnızca dört yönde ilerler, bu yüzden bu sürekli açılar görünmez.',
        'Bu sayfa ışığın hangi yöne saptığını ve nedenini sözcüklerle açıklar. Ne kadar saptığının tam olarak nasıl hesaplanacağını (Snell yasası) ele almaz.',
      ],
    },

    'zh-Hant': {
      title: '光的折射',
      seoTitle: '光的折射：為什麼水杯裡的硬幣看起來浮起來了 | PRISM',
      subtitle: '水杯和硬幣實驗 · 課本概念',
      desc: '光進入水中時為什麼會偏折？透過水杯裡的硬幣「浮起來」的實驗和鉛筆看起來被折斷的實驗認識光的折射，並簡單說明游泳池為什麼看起來比實際淺。',
      definition: '光的折射是指光從一種物質斜射入另一種物質時（比如從空氣射入水中），由於光在不同物質中的行進速度不同，在兩種物質的交界面上行進方向發生偏折的現象。',
      level: '國小高年級 · 國中',
      minutes: '15 分鐘',
      materials: '一個不透明、杯底平的杯子（紙杯也可以），一枚硬幣和膠帶，水，一個透明的塑膠杯（或玻璃杯），一支鉛筆，一位幫忙的同學。',
      curriculum: '與 108 課綱自然科學領域有關。國中階段的「光的反射與折射」把折射和光的反射放在同一個單元學習。',
      body: [
        ['h2', '一個小實驗'],
        ['p', '做兩件事。先看看倒水前後硬幣看起來有什麼不同，再從斜上方看水中的鉛筆。'],
        ['h3', '1. 看不見的硬幣又出現了'],
        ['ol', [
          '用膠帶把硬幣黏在不透明杯子的杯底正中間，把杯子放在桌上。',
          '一邊後退一邊放低頭，找到硬幣剛好被杯口邊緣擋住、看不見的位置。在這個位置保持頭不動。',
          '請同學慢慢往杯裡倒水，小心不要碰到杯子。杯子或頭一動，原來的位置就變了。等水面平靜後用一隻眼睛看，確認硬幣是否又能看見。',
        ]],
        ['h3', '2. 在水中看起來被折斷的鉛筆'],
        ['ol', [
          '在透明杯子裡倒入約半杯水，把鉛筆斜著放進去。',
          '從杯子上方斜著往下看，觀察鉛筆在水面附近看起來是什麼樣子。',
          '再看看鉛筆在水中的部分是否看起來比實際短。從側面看時，圓形的杯子像透鏡一樣，可能使鉛筆看起來變粗，這是杯子形狀造成的，和水面的折射是兩回事。',
        ]],
        ['note', '<strong>安全</strong>：容易破的玻璃杯要放在桌子中間；水灑了要馬上擦乾，以免滑倒。不要在電器附近做實驗。'],

        ['h2', '發生了什麼事'],
        ['p', '在第一個實驗中，倒水之前，從硬幣射來的光被杯口邊緣擋住，到不了眼睛。倒水後能看見硬幣，是因為從硬幣射來的光<strong>在水和空氣的交界面上發生偏折</strong>，越過杯口邊緣進入了眼睛。這就是<strong>光的折射</strong>。'],
        ['p', '光會偏折，是因為光在不同物質中的行進速度不同。光在水中會變慢，速度約為在空氣中的四分之三。光斜射到兩種物質的交界面上時，一側先改變速度，行進方向就發生偏折。垂直射到交界面上的光只改變速度，方向不偏折。'],
        ['p', '光從空氣射入水中時，向交界面上所作的垂線（法線）偏折；從水中射入空氣時，向遠離法線的方向偏折。可是我們的眼睛並不知道光偏折了，會把物體看成在光直線射來的延長線上。所以硬幣看起來比實際位置高，水中的鉛筆在水面處看起來被折斷了。'],
        ['h3', '游泳池為什麼看起來淺'],
        ['p', '由於同樣的原因，從上往下看，水底看起來比實際淺。幾乎垂直往下看時，水底看起來大約在實際深度的四分之三處。水看起來淺也不能大意，不知道水有多深時不要下水。'],

        ['h2', '光的折射用在哪裡'],
        ['ul', [
          '<strong>眼鏡和相機鏡頭</strong>：利用光在玻璃或塑膠透鏡的彎曲表面上發生偏折，把光聚集或發散。',
          '<strong>稜鏡和彩虹</strong>：不同顏色的光偏折的程度略有不同，所以白光會分成多種顏色。詳細內容見<a href="/zh-Hant/learn/dispersion/">光的色散</a>頁面。',
          '<strong>捕捉水中的魚</strong>：水中的魚看起來和實際位置不同，所以捕魚的動物和人要考慮看到的位置和實際位置之間的差別。',
        ]],

        ['h2', '遊戲裡的樣子'],
        ['p', 'A Driven 開發的光線謎題遊戲 PRISM 裡沒有計算折射的裝置。光沿著格子直線前進，遇到鏡子或半透鏡這樣的零件時，按照固定的規則改變方向或分成兩束。'],
        ['p', '稜鏡在白光從底邊一側射入時，會按顏色把光分開射出，但這是遊戲規定的規則，不是計算折射得出的結果。只要知道真實稜鏡裡顏色分開的原因是折射就可以了。到<a href="/zh-Hant/learn/dispersion/">光的色散</a>頁面進一步了解稜鏡，也來解一解<a href="/zh-Hant/daily/">每日謎題</a>吧。'],
      ],
      check: [
        {
          q: '在水杯實驗中，倒水後原來看不見的硬幣為什麼能看見了？',
          a: '從硬幣射來的光從水中射入空氣時，在交界面上發生偏折，越過杯口邊緣進入了眼睛。光在交界面上這樣偏折，就是折射。',
        },
        {
          q: '光進入水中時為什麼會偏折？',
          a: '因為光在不同物質中的行進速度不同。光在水中比在空氣中慢，斜射到交界面上時速度改變，方向就發生偏折。',
        },
        {
          q: '光垂直射到水面上會偏折嗎？',
          a: '不會。垂直射入的光只改變速度，行進方向不變。',
        },
      ],
      differs: [
        '遊戲裡沒有折射。遊戲不計算光穿過水或玻璃時速度改變、方向偏折的過程。',
        '遊戲裡的稜鏡在白光從底邊一側射入時會按顏色分開射出，但不是用折射率這樣的物理量計算的，而是按遊戲規定的規則決定方向。',
        '真實的光會隨射到交界面的角度不同，偏折成各種角度。遊戲裡的光只沿四個方向前進，所以不會出現這種連續的角度。',
        '本頁用文字說明了光向哪邊偏折以及原因，沒有講怎樣精確計算偏折多少（司乃耳定律）。',
      ],
    },
    th: {
      title: 'การหักเหของแสง',
      seoTitle: 'การหักเหของแสง: ทำไมเหรียญในแก้วน้ำจึงดูเหมือนลอยขึ้น | PRISM',
      subtitle: 'การทดลองแก้วน้ำกับเหรียญ · แนวคิดวิทยาศาสตร์',
      desc: 'ทำไมแสงจึงหักเหเมื่อเข้าสู่น้ำ ทดลองเหรียญในแก้วน้ำที่ดูเหมือนลอยขึ้นและทดลองดินสอที่ดูเหมือนหักงอ เพื่อยืนยันการหักเหของแสง พร้อมอธิบายง่าย ๆ ว่าทำไมสระว่ายน้ำจึงดูตื้นกว่าความเป็นจริง',
      definition: 'การหักเหของแสงคือปรากฏการณ์ที่เมื่อแสงเข้าสู่วัตถุตัวกลางหนึ่งจากอีกตัวกลางหนึ่งอย่างเฉียง เช่นจากอากาศเข้าสู่น้ำ ทิศทางการเคลื่อนที่จะเปลี่ยนไปที่รอยต่อของตัวกลางทั้งสอง เพราะอัตราเร็วของแสงในแต่ละตัวกลางไม่เท่ากัน',
      level: 'ประถมศึกษาตอนปลาย · มัธยมศึกษาตอนต้น',
      minutes: '15 นาที',
      materials: 'แก้วทึบแสงที่ก้นเรียบ 1 ใบ (แก้วกระดาษก็ได้) เหรียญ 1 เหรียญและเทป น้ำ แก้วพลาสติกใส (หรือแก้วน้ำ) 1 ใบ ดินสอ 1 แท่ง และเพื่อนที่ช่วยได้ 1 คน',
      curriculum: 'เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง ในระดับมัธยมศึกษาตอนต้น การหักเหเรียนร่วมกับการสะท้อนของแสง',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ลองทำสองอย่าง อย่างแรกดูว่าเหรียญเมื่อมองก่อนและหลังเทน้ำเป็นอย่างไร อย่างที่สองมองดินสอในน้ำจากด้านบนอย่างเฉียง'],
        ['h3', '1. เหรียญที่ซ่อนอยู่กลับมองเห็นอีกครั้ง'],
        ['ol', [
          'ใช้เทปติดเหรียญไว้ตรงกลางก้นแก้วทึบแสง วางแก้วบนโต๊ะ',
          'ถอยห่างจากแก้วพร้อมกับก้มหัวลง หาตำแหน่งที่ขอบแก้วบังจนเหรียญเพิ่งมองไม่เห็นพอดี เมื่อได้ตำแหน่งนั้นแล้ว ห้ามขยับหัว',
          'เพื่อนค่อย ๆ เทน้ำลงในแก้ว ระวังอย่าให้ถูกแก้ว ถ้าแก้วหรือหัวขยับ ตำแหน่งเดิมจะเปลี่ยนไป เมื่อผิวน้ำนิ่งแล้ว ให้มองด้วยตาข้างเดียวแล้วดูว่าเห็นเหรียญอีกครั้งหรือไม่',
        ]],
        ['h3', '2. ดินสอที่ดูเหมือนหักงอในน้ำ'],
        ['ol', [
          'เติมน้ำในแก้วใสประมาณครึ่งแก้ว แล้วจุ่มดินสอลงไปอย่างเฉียง',
          'มองลงมาอย่างเฉียงจากด้านบนของแก้ว แล้วดูว่าดินสอใกล้ผิวน้ำดูเป็นอย่างไร',
          'ดูด้วยว่าส่วนของดินสอที่อยู่ในน้ำดูสั้นกว่าความเป็นจริงหรือไม่ เมื่อมองจากด้านข้าง แก้วทรงกลมทำหน้าที่เหมือนเลนส์ ทำให้ดินสอดูหนาขึ้นได้ นั่นเป็นผลของรูปทรงแก้ว เกิดขึ้นแยกจากการหักเหที่ผิวน้ำ',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: วางแก้วที่แตกง่ายไว้กลางโต๊ะ ถ้าน้ำหกให้เช็ดทันทีเพื่อไม่ให้ลื่น ไม่ควรทำใกล้เครื่องใช้ไฟฟ้า'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'ในการทดลองแรก ก่อนเทน้ำ แสงจากเหรียญถูกขอบแก้วบัง จึงมาไม่ถึงตา เมื่อเทน้ำแล้วเห็นเหรียญ เพราะแสงจากเหรียญ<strong>หักเหที่รอยต่อระหว่างน้ำกับอากาศ</strong> ข้ามพ้นขอบแก้วเข้าสู่ตา นี่คือ<strong>การหักเหของแสง</strong>'],
        ['p', 'แสงหักเหเพราะอัตราเร็วของแสงในแต่ละตัวกลางไม่เท่ากัน แสงเดินทางช้าลงในน้ำ ด้วยอัตราเร็วประมาณสามในสี่ของในอากาศ เมื่อแสงตกกระทบรอยต่อของตัวกลางสองชนิดอย่างเฉียง อัตราเร็วจะเปลี่ยนจากด้านหนึ่งก่อน ทิศทางจึงหักเห ส่วนแสงที่ตกตั้งฉากกับรอยต่อจะเปลี่ยนเพียงอัตราเร็ว ทิศทางไม่หักเห'],
        ['p', 'เมื่อแสงเข้าสู่น้ำจากอากาศ จะหักเหเข้าหาเส้นตั้งฉากที่ลากกับรอยต่อ (เส้นปกติ) และเมื่อออกจากน้ำสู่อากาศ จะหักเหออกห่างจากเส้นปกติ แต่ตาของเราไม่รู้ว่าแสงหักเห และเห็นวัตถุอยู่บนเส้นต่อของแสงที่เหมือนมาเป็นเส้นตรง เหรียญจึงดูสูงกว่าตำแหน่งจริง และดินสอในน้ำดูเหมือนหักงอที่ผิวน้ำ'],
        ['h3', 'ทำไมสระว่ายน้ำจึงดูตื้น'],
        ['p', 'ด้วยเหตุผลเดียวกัน เมื่อมองลงมาจากด้านบน พื้นใต้น้ำจะดูตื้นกว่าความเป็นจริง เมื่อมองเกือบตั้งฉาก พื้นดูเหมือนอยู่ที่ประมาณสามในสี่ของความลึกจริง แม้น้ำดูตื้นก็ห้ามประมาท หากไม่ทราบความลึกอย่าลงน้ำ'],

        ['h2', 'การหักเหของแสงใช้ที่ไหนบ้าง'],
        ['ul', [
          '<strong>แว่นตาและเลนส์กล้อง</strong>: ใช้การหักเหของแสงที่ผิวโค้งของเลนส์แก้วหรือพลาสติก เพื่อรวมแสงหรือกระจายแสง',
          '<strong>ปริซึมและรุ้ง</strong>: แสงแต่ละสีหักเหมากน้อยต่างกันเล็กน้อย แสงขาวจึงแยกเป็นหลายสี ดูรายละเอียดได้ในหน้า<a href="/th/learn/dispersion/">การกระจายแสง</a>',
          '<strong>การจับปลาในน้ำ</strong>: ปลาในน้ำดูอยู่คนละตำแหน่งกับที่อยู่จริง สัตว์หรือคนที่จับปลาจึงต้องคิดถึงความต่างระหว่างตำแหน่งที่เห็นกับตำแหน่งจริง',
        ]],

        ['h2', 'ในเกม'],
        ['p', 'ใน PRISM เกมปริศนาแสงของ A Driven ไม่มีกลไกที่คำนวณการหักเห แสงเคลื่อนที่ตรงไปตามช่อง และเมื่อพบชิ้นส่วนอย่างกระจกหรือกระจกกึ่งสะท้อน ก็เปลี่ยนทิศทางหรือแยกเป็นสองลำตามกติกาที่กำหนดไว้'],
        ['p', 'ปริซึมแยกแสงขาวที่เข้ามาทางฐานออกเป็นสีต่าง ๆ แต่เป็นการแยกตามกติกาที่เกมกำหนด ไม่ใช่ผลจากการคำนวณการหักเห เพียงรู้ไว้ว่าสาเหตุที่สีแยกกันในปริซึมจริงคือการหักเหก็พอ ศึกษาปริซึมเพิ่มเติมได้ในหน้า<a href="/th/learn/dispersion/">การกระจายแสง</a> และลองเล่น<a href="/th/daily/">ปริศนาแสงประจำวัน</a>ด้วย'],
      ],
      check: [
        {
          q: 'ในการทดลองแก้วน้ำ ทำไมเมื่อเทน้ำแล้วจึงมองเห็นเหรียญที่ซ่อนอยู่',
          a: 'เพราะแสงจากเหรียญเมื่อออกจากน้ำสู่อากาศจะหักเหที่รอยต่อ ข้ามพ้นขอบแก้วเข้าสู่ตา การที่แสงหักเหที่รอยต่อเช่นนี้คือการหักเห',
        },
        {
          q: 'ทำไมแสงจึงหักเหเมื่อเข้าสู่น้ำ',
          a: 'เพราะอัตราเร็วของแสงในแต่ละตัวกลางไม่เท่ากัน แสงเดินทางช้าลงในน้ำเมื่อเทียบกับในอากาศ และเมื่อเข้าสู่รอยต่ออย่างเฉียง อัตราเร็วเปลี่ยนไป ทิศทางจึงหักเห',
        },
        {
          q: 'ถ้าแสงตกกระทบผิวน้ำในแนวตั้งฉาก จะหักเหหรือไม่',
          a: 'ไม่หักเห แสงที่ตกตั้งฉากเปลี่ยนเพียงอัตราเร็ว ทิศทางการเคลื่อนที่ยังเหมือนเดิม',
        },
      ],
      differs: [
        'ในเกมไม่มีการหักเห เกมไม่คำนวณการที่อัตราเร็วของแสงเปลี่ยนและทิศทางหักเหเมื่อผ่านน้ำหรือแก้ว',
        'ปริซึมในเกมแยกแสงขาวที่เข้ามาทางฐานออกเป็นสี ๆ แต่ไม่ได้คำนวณด้วยปริมาณทางฟิสิกส์อย่างดัชนีหักเห เกมกำหนดทิศทางด้วยกติกาที่ตั้งไว้',
        'แสงจริงหักเหเป็นมุมต่าง ๆ ตามมุมที่ตกกระทบรอยต่อ แสงในเกมเคลื่อนที่เพียงสี่ทิศทาง จึงไม่มีมุมต่อเนื่องเช่นนี้',
        'หน้านี้อธิบายด้วยคำพูดว่าแสงหักเหไปทางไหนและเพราะอะไร ไม่ได้กล่าวถึงวิธีคำนวณอย่างแม่นยำว่าหักเหเท่าไร (กฎของสเนลล์)',
      ],
    },
    ru: {
      title: 'Преломление света',
      seoTitle: 'Преломление света: почему монета в стакане кажется поднявшейся | PRISM',
      subtitle: 'Опыт со стаканом и монетой · понятие из школьной программы',
      desc: 'Почему свет преломляется, когда входит в воду? Опыт со спрятанной в стакане монетой и опыт с «сломанным» карандашом показывают преломление света и объясняют, почему бассейн кажется мельче, чем он есть. Рассчитано на школьников 11–14 лет.',
      definition: 'Преломление света – это изменение направления света на границе двух сред: когда свет входит под углом из одной среды в другую, например из воздуха в воду, его скорость меняется и направление распространения изменяется.',
      level: '5–8 классы',
      minutes: '15 минут',
      materials: 'Один непрозрачный стакан с плоским дном (подойдёт бумажный), одна монета и скотч, вода, один прозрачный пластиковый (или стеклянный) стакан, один карандаш и друг, который поможет.',
      curriculum: 'Относится к ФГОС: в курсе физики основной школы (раздел «Световые явления») преломление изучают вместе с отражением света.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Нужно сделать две вещи. Сначала посмотреть, как выглядит монета до и после того, как налили воду, а потом посмотреть на карандаш в воде сверху под углом.'],
        ['h3', '1. Спрятанная монета снова видна'],
        ['ol', [
          'Приклейте монету скотчем в самом центре дна непрозрачного стакана. Поставьте стакан на стол.',
          'Отходите от стакана, опуская голову, пока не найдёте место, откуда край стакана как раз перестаёт пропускать вид на монету. В этом месте не двигайте головой.',
          'Друг медленно наливает в стакан воду. Старайтесь не задеть стакан. Если стакан или голова сдвинутся, первоначальное место изменится. Когда рябь успокоится, смотрите одним глазом и проверьте, видна ли снова монета.',
        ]],
        ['h3', '2. Карандаш, который в воде кажется сломанным'],
        ['ol', [
          'Налейте в прозрачный стакан воды примерно наполовину и поставьте в него карандаш наклонно.',
          'Смотрите сверху под углом вниз и посмотрите, как выглядит карандаш у поверхности воды.',
          'Посмотрите также, не кажется ли часть карандаша в воде короче, чем на самом деле. Если смотреть сбоку, круглый стакан действует как линза, и карандаш может казаться толще; это влияние формы стакана, оно возникает отдельно от преломления на поверхности воды.',
        ]],
        ['note', '<strong>Безопасность</strong>: хрупкий стеклянный стакан ставьте посередине стола, а если вода разольётся, сразу вытрите её, чтобы не поскользнуться. Не проводите опыт рядом с электроприборами.'],

        ['h2', 'Что произошло'],
        ['p', 'В первом опыте до того, как налили воду, свет от монеты упирался в край стакана и не доходил до глаза. Монета стала видна после того, как налили воду, потому что свет от монеты <strong>преломился на границе воды и воздуха</strong>, прошёл над краем стакана и попал в глаз. Это и есть <strong>преломление света</strong>.'],
        ['p', 'Свет преломляется потому, что в разных средах его скорость разная. В воде свет замедляется и идёт со скоростью примерно в три четверти от скорости в воздухе. Когда свет падает на границу двух сред под углом, скорость сначала меняется с одной стороны, и направление изменяется. Свет, падающий на границу перпендикулярно, меняет только скорость, а направление не меняется.'],
        ['p', 'Когда свет входит из воздуха в воду, он преломляется в сторону перпендикуляра к границе (нормали), а когда выходит из воды в воздух, преломляется в сторону от нормали. Но наш глаз не знает, что свет преломился, и видит предмет на продолжении прямой, по которой, как ему кажется, пришёл свет. Поэтому монета кажется выше, чем на самом деле, а карандаш в воде кажется надломленным у поверхности.'],
        ['h3', 'Почему бассейн кажется мельче'],
        ['p', 'По той же причине дно под водой, если смотреть сверху, кажется менее глубоким, чем на самом деле. При взгляде почти отвесно вниз дно кажется лежащим на глубине примерно в три четверти от настоящей. Даже если вода кажется мелкой, нельзя терять осторожность: если вы не знаете глубину, в воду не заходите.'],

        ['h2', 'Где используется преломление света'],
        ['ul', [
          '<strong>Очки и объективы фотоаппаратов</strong>: используют преломление света на изогнутых поверхностях стеклянных или пластиковых линз, чтобы собирать или рассеивать свет.',
          '<strong>Призмы и радуга</strong>: свет разных цветов преломляется в немного разной степени, поэтому белый свет разделяется на несколько цветов. Подробнее на странице <a href="/ru/learn/dispersion/">«Дисперсия света»</a>.',
          '<strong>Ловля рыбы в воде</strong>: рыба в воде кажется не там, где она на самом деле, поэтому животным и людям, которые её ловят, нужно учитывать разницу между видимым и настоящим положением.',
        ]],

        ['h2', 'В игре'],
        ['p', 'В световой головоломке PRISM от A Driven нет механизма, который рассчитывал бы преломление. Свет идёт по клеткам прямо, а встретив такой элемент, как зеркало или полупрозрачное зеркало, меняет направление или делится на два луча по заданным правилам.'],
        ['p', 'Призма разделяет по цветам белый свет, вошедший со стороны основания, но делает это по правилу, установленному игрой, а не по результату расчёта преломления. Достаточно знать, что в настоящей призме цвета расходятся из-за преломления. Подробнее о призме узнайте на странице <a href="/ru/learn/dispersion/">«Дисперсия света»</a> и попробуйте <a href="/ru/daily/">головоломку дня</a>.'],
      ],
      check: [
        {
          q: 'Почему в опыте со стаканом монета, которую не было видно, стала видна после того, как налили воду?',
          a: 'Свет от монеты, выходя из воды в воздух, преломляется на границе, проходит над краем стакана и попадает в глаз. Такое изменение направления света на границе и есть преломление.',
        },
        {
          q: 'Почему свет преломляется, когда входит в воду?',
          a: 'Потому что в разных средах скорость света разная. В воде свет идёт медленнее, чем в воздухе, и когда он падает на границу под углом, скорость меняется, а вместе с ней изменяется направление.',
        },
        {
          q: 'Преломится ли свет, если он падает на поверхность воды перпендикулярно?',
          a: 'Нет. Свет, падающий перпендикулярно, меняет только скорость, а направление распространения остаётся прежним.',
        },
      ],
      differs: [
        'В игре нет преломления. Игра не рассчитывает, как меняется скорость света и как изменяется его направление при прохождении через воду или стекло.',
        'Призма в игре разделяет по цветам белый свет, вошедший со стороны основания, но направление определяется не физическими величинами вроде показателя преломления, а правилом, заданным игрой.',
        'Настоящий свет преломляется под разными углами в зависимости от угла падения на границу. Свет в игре идёт только в четырёх направлениях, поэтому таких непрерывных углов там нет.',
        'На этой странице словами объяснено, в какую сторону преломляется свет и почему. Точный расчёт того, насколько он преломляется (закон Снеллиуса), здесь не рассматривается.',
      ],
    },
  },
};
