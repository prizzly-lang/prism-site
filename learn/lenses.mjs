/**
 * 개념 페이지 10 「볼록·오목 렌즈」(`/learn/lenses/`)의 한·영 문구. 게임에 챕터가 없는 교과 개념(OPTICS-SITE.md 3절
 * 「게임에 없지만 교과에 있는 개념」)의 셋째 페이지다. 틀은 다른 개념 페이지와 같고 `chapter: null`이다.
 *
 * ## 게임과 닿는 곳 (prism 저장소, `src/engine/beam.ts`에서 확인)
 * - 게임에는 렌즈 조각이 없다. 빛은 칸을 따라 네 방향으로만 곧게 나아가고, 조각을 만났을 때만 정해진 규칙으로 바뀐다.
 *   거울은 `REFLECT` 표대로 꺾고, 반투명 거울은 직진과 반사를 동시에 하며, 프리즘은 흰 빛이 밑면으로 들어올 때만
 *   빨강(직진)·초록(왼쪽)·파랑(오른쪽)으로 가른다. 빛을 한 점에 모으거나 퍼뜨리는 조각은 없다.
 *   이 페이지는 게임이 렌즈를 다룬다고 쓰지 않고 「게임 속 장면」과 「게임과 다른 점」에서 분명히 한다.
 * - 직접 해 보기는 엔진 대신 돋보기·물방울 실험이다(OPTICS-SITE.md 3절: 엔진을 고쳐야 하는 것은 넣지 않는다).
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 볼록렌즈는 가운데가 가장자리보다 두껍고, 렌즈 축에 나란히 들어온 빛을 한 점(초점)으로 모은다. 오목렌즈는 가운데가
 *   가장자리보다 얇고, 나란한 빛을 퍼뜨린다(퍼진 빛을 거꾸로 이으면 한 점에서 나온 것처럼 보인다). 둘 다 렌즈 겉면에서
 *   빛이 굴절하기 때문이다(`/learn/refraction/`).
 * - 햇빛은 아주 멀리서 오므로 거의 나란한 빛이다. 볼록렌즈로 종이 위에 가장 작고 밝은 점이 생기는 거리가 초점거리다.
 * - 물방울은 표면이 볼록해서 볼록렌즈처럼 글자를 크게 보이게 한다.
 * - 근시는 오목렌즈, 원시는 볼록렌즈 안경으로 교정한다. 카메라와 현미경은 볼록렌즈로 상을 만들고, 눈의 수정체도
 *   볼록렌즈 구실을 해서 망막에 상을 맺는다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표에 「거울·렌즈 이용 장치」 행(한국 초5~6, 같은 표의 NGSS·영국 칸)은 있으나 렌즈 개념(초점·
 *   볼록·오목) 자체의 행은 없다. 성취기준 번호는 쓰지 않았고 「초등 고학년에서 거울과 렌즈를 이용한 장치를 다룬다」는
 *   근거 있는 말만 썼다. 중학교 몇 학년·무슨 단원에서 렌즈를 다루는지는 확인하지 못해 쓰지 않았다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 렌즈를 다룬다는 말, 상의 위치·배율을 구하는 렌즈 공식, 실상·허상의 구분, 광선 작도.
 */
export default {
  slug: 'lenses',
  order: 10,
  chapter: null,
  date: '2026-12-07',
  updated: '2026-12-07',
  langs: ['ko', 'en'],
  worksheet: null,
  text: {
    ko: {
      title: '볼록·오목 렌즈',
      seoTitle: '볼록렌즈와 오목렌즈: 돋보기로 햇빛을 모으는 까닭 | PRISM',
      subtitle: '돋보기와 물방울 실험 · 교과 개념',
      desc: '볼록렌즈와 오목렌즈는 무엇이 다를까요? 돋보기로 햇빛을 한 점에 모으는 실험과 물방울로 글자를 크게 보는 실험으로 렌즈의 원리를 알아보고, 안경과 카메라에 쓰이는 모습까지 쉽게 설명합니다.',
      definition: '볼록렌즈는 가운데가 가장자리보다 두꺼워 나란히 들어온 빛을 한 점(초점)으로 모으고, 오목렌즈는 가운데가 가장자리보다 얇아 빛을 퍼뜨립니다. 둘 다 렌즈의 휘어진 면에서 빛이 굴절하기 때문입니다.',
      level: '초등 고학년 이상',
      minutes: '20분',
      materials: '돋보기(볼록렌즈) 1개, 흰 종이 1장, 자, 햇빛이 드는 맑은 날(흐리거나 겨울에는 밝은 점이 흐릴 수 있습니다), 선글라스나 챙 있는 모자, 투명한 비닐이나 랩 한 조각, 물과 점적기(없으면 숟가락 끝), 글자가 있는 종이, 어른 1명.',
      curriculum: '한국 초등학교 고학년 과학에서 거울과 렌즈를 이용한 장치를 다룹니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '두 가지를 해 봅니다. 먼저 돋보기로 햇빛을 종이 위 한 점에 모아 보고, 다음에 물 한 방울로 글자가 커 보이는 모습을 봅니다.'],
        ['h3', '1. 돋보기로 종이 위에 밝은 점 만들기'],
        ['ol', [
          '어른과 함께, 햇빛이 드는 바깥의 콘크리트나 흙바닥처럼 불에 타지 않는 자리에 흰 종이를 놓습니다. 마른 풀과 낙엽을 치우고, 불에 타기 쉬운 것이 없는지 먼저 살핍니다. 선글라스를 쓰거나 모자를 씁니다.',
          '돋보기를 종이 위에 들고 햇빛이 렌즈를 지나가게 합니다. 돋보기를 천천히 위아래로 움직이면 종이 위의 밝은 원이 커졌다 작아졌다 합니다.',
          '밝은 원이 가장 작아지는 높이를 찾으면 돋보기를 그 높이로 든 채 어른이 자로 렌즈와 종이 사이를 잽니다. 이 거리가 이 돋보기의 초점거리입니다. 잰 뒤에는 곧 돋보기를 옆으로 치우거나 가립니다.',
        ]],
        ['note', '<strong>안전</strong>: 돋보기로 태양을 직접 보면 안 됩니다. 눈이 크게 다칠 수 있습니다. 모은 햇빛은 종이나 천을 태울 수 있고 피부도 데게 합니다. 흰 종이는 잘 타지 않지만 검은 종이와 천은 탈 수 있습니다. 모은 빛을 손이나 옷, 사람, 동물, 불에 타기 쉬운 물건에 대지 말고, 쓰지 않을 때는 렌즈를 덮어 두거나 햇빛이 닿지 않는 곳에 둡니다. 물방울도 햇빛 아래에서는 불을 낼 수 있으니, 아래 실험 2는 그늘에서 하고 물방울을 햇빛이 닿는 곳에 두지 않습니다. 반드시 어른과 함께 합니다.'],
        ['h3', '2. 물방울로 글자 크게 보기'],
        ['ol', [
          '글자가 있는 종이 위에 투명한 비닐이나 랩을 평평하게 올립니다.',
          '점적기나 숟가락 끝으로 비닐 위에 물을 한 방울 떨어뜨립니다. 방울이 둥글게 솟아 있어야 합니다.',
          '그늘에서 물방울 위로 고개를 숙여 방울 아래의 글자를 봅니다. 방울 바깥의 글자와 크기를 견주어 봅니다. 물방울을 작게 또는 크게 만들어 글자가 달라 보이는지도 확인합니다. 작고 더 볼록한 방울이 글자를 더 크게 보이게 합니다.',
        ]],

        ['h2', '무슨 일이 일어났나'],
        ['p', '돋보기는 <strong>볼록렌즈</strong>입니다. 가운데가 가장자리보다 두껍습니다. 아주 먼 태양에서 오는 햇빛은 거의 나란한 빛이고, 이 빛이 볼록렌즈를 지나면서 안쪽으로 꺾여 한 점으로 모입니다. 이 점이 <strong>초점</strong>입니다. 종이 위의 밝은 점이 가장 작을 때 종이가 초점에 있는 것이고, 그 점에 햇빛이 모여 있어서 밝고 뜨겁습니다.'],
        ['p', '빛이 꺾이는 까닭은 <a href="/learn/refraction/">빛의 굴절</a>입니다. 렌즈의 휘어진 겉면에서 빛이 공기에서 유리(또는 플라스틱)로 들어갈 때, 그리고 다시 나올 때 방향이 꺾입니다. 볼록렌즈는 가운데가 두꺼워서 렌즈를 지나는 나란한 빛이 모두 안쪽(렌즈 축 쪽)으로 꺾입니다.'],
        ['p', '<strong>오목렌즈</strong>는 반대로 가운데가 가장자리보다 얇습니다. 나란히 들어온 빛이 렌즈를 지나면서 바깥쪽으로 퍼져 나가서, 빛을 한 점에 모으지 못합니다. 퍼진 빛을 거꾸로 이어 보면 한 점에서 나온 것처럼 보입니다. 그래서 오목렌즈로는 종이 위에 밝은 점을 만들 수 없습니다.'],
        ['p', '두 번째 실험에서 물방울은 위쪽이 둥글게 솟아 있어서 작은 볼록렌즈처럼 작용합니다. 그래서 방울 아래의 글자가 더 크게 보입니다. 돋보기로 글자를 볼 때도 같은 일이 일어납니다.'],
        ['h3', '이 페이지에서 다루지 않는 것'],
        ['p', '물체가 렌즈에서 얼마나 떨어져 있을 때 상이 어디에 생기는지, 상이 몇 배로 커지는지를 계산하는 렌즈 공식은 다루지 않았습니다. 여기서는 어떤 렌즈가 빛을 모으고 퍼뜨리는지와 그 까닭만 설명합니다.'],

        ['h2', '렌즈는 어디에 쓰일까'],
        ['ul', [
          '<strong>안경</strong>: 멀리 있는 것이 흐릿하게 보이는 근시는 오목렌즈 안경으로, 가까이 있는 것이 흐릿하게 보이는 원시는 볼록렌즈 안경으로 고칩니다.',
          '<strong>카메라</strong>: 볼록렌즈가 물체에서 온 빛을 모아 카메라 안쪽에 상을 만듭니다.',
          '<strong>현미경</strong>: 볼록렌즈로 아주 작은 것을 크게 보게 합니다.',
          '<strong>눈의 수정체</strong>: 눈 속의 수정체가 렌즈 구실을 해서, 들어온 빛을 모아 눈 안쪽의 망막에 상을 맺습니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 렌즈가 없습니다. 빛은 칸을 따라 곧게 나아가고, 거울, 반투명 거울, 프리즘 같은 조각을 만났을 때 정해진 규칙에 따라 방향을 바꾸거나 둘로 나뉘거나 색으로 갈라집니다.'],
        ['p', '게임의 빛은 한 점으로 모이지도 않고 퍼지지도 않습니다. 빛을 모으고 퍼뜨리는 일은 이 페이지에서 알아본 현실의 렌즈만 합니다. 게임에서 빛이 꺾이는 모습은 <a href="/learn/reflection/">빛의 반사</a> 페이지에서, 프리즘 조각은 <a href="/learn/dispersion/">빛의 분산</a> 페이지에서 볼 수 있고, <a href="/daily/">오늘의 빛 퍼즐</a>도 풀어 보세요.'],
      ],
      check: [
        {
          q: '볼록렌즈와 오목렌즈는 모양과 빛을 대하는 방식이 어떻게 다를까요?',
          a: '볼록렌즈는 가운데가 가장자리보다 두꺼워서 나란히 들어온 빛을 한 점(초점)으로 모읍니다. 오목렌즈는 가운데가 가장자리보다 얇아서 빛을 퍼뜨립니다.',
        },
        {
          q: '렌즈가 빛을 모으거나 퍼뜨릴 수 있는 까닭은 무엇일까요?',
          a: '렌즈의 휘어진 겉면에서 빛이 굴절하기 때문입니다. 빛이 공기에서 렌즈로 들어갈 때와 나올 때 방향이 꺾이고, 렌즈 모양에 따라 모이거나 퍼집니다.',
        },
        {
          q: '돋보기로 햇빛을 종이에 비출 때 왜 안전에 신경 써야 할까요?',
          a: '볼록렌즈가 햇빛을 한 점에 모으면 그 점이 매우 밝고 뜨거워져 종이나 천을 태울 수 있고 피부도 데게 합니다. 돋보기로 태양을 직접 보면 눈도 크게 다칠 수 있어서, 어른과 함께 하고 렌즈로 태양을 보지 않아야 합니다.',
        },
        {
          q: '근시인 사람과 원시인 사람은 각각 어떤 렌즈의 안경을 쓸까요?',
          a: '근시는 오목렌즈 안경을, 원시는 볼록렌즈 안경을 씁니다.',
        },
      ],
      differs: [
        '게임에는 렌즈 조각이 없습니다. 빛을 한 점에 모으거나 퍼뜨리는 일은 게임에서 일어나지 않습니다.',
        '게임의 빛은 칸을 따라 네 방향으로만 곧게 나아갑니다. 거울, 반투명 거울, 프리즘 같은 조각에서만 정해진 규칙으로 방향이 바뀌고, 렌즈에서처럼 빛이 부드럽게 휘어 모이는 모습은 나오지 않습니다.',
        '게임의 빛은 칸 사이를 잇는 선으로만 나아가며, 넓게 퍼진 다발을 한 점으로 모으는 계산은 없습니다.',
        '이 페이지는 렌즈가 빛을 모으고 퍼뜨리는 까닭을 말로 설명했습니다. 상의 위치와 배율을 구하는 렌즈 공식은 다루지 않았습니다.',
      ],
    },

    en: {
      title: 'Convex and concave lenses',
      seoTitle: 'Convex and Concave Lenses: Why a Magnifier Focuses Sunlight | PRISM',
      subtitle: 'A magnifier and water drop experiment · science concept',
      desc: 'What is the difference between a convex lens and a concave lens? A magnifying glass that gathers sunlight into a bright spot and a water drop that enlarges letters show how lenses work, and where glasses and cameras use them. Explained for ages 11 to 14.',
      definition: 'A convex lens is thicker in the middle than at the edges and gathers parallel light to one point, the focus, while a concave lens is thinner in the middle than at the edges and spreads light out. Both work because light is refracted at the lens’s curved surfaces.',
      level: 'Upper elementary and up',
      minutes: '20 minutes',
      materials: 'One magnifying glass (convex lens), one sheet of white paper, a ruler, a clear sunny day (on a cloudy day or in winter the bright spot may look faint), sunglasses or a brimmed hat, a piece of clear plastic wrap, water and a dropper (or the tip of a spoon), a printed page with writing, and an adult.',
      curriculum: 'Korean upper elementary science covers devices that use mirrors and lenses.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'There are two parts. First gather sunlight into one spot on paper with a magnifying glass, then see how a single drop of water makes writing look bigger.'],
        ['h3', '1. Make a bright spot on paper with a magnifier'],
        ['ol', [
          'With an adult, put the sheet of white paper in the sun on ground that will not burn, such as concrete or bare soil. Clear away dry grass and leaves, and check that nothing that burns easily is nearby. Put on sunglasses or a hat.',
          'Hold the magnifier above the paper so that sunlight passes through the lens. Move it slowly up and down, and the bright circle on the paper gets bigger and smaller.',
          'Find the height where the bright circle is smallest. Keep the magnifier at that height while an adult measures the distance between the lens and the paper with a ruler. That distance is the focal length of this magnifier. After measuring, move the magnifier aside or cover it right away.',
        ]],
        ['note', '<strong>Safety</strong>: never look at the Sun, and never look at it through a magnifier. It can badly injure your eyes. Focused sunlight can burn paper and cloth and can burn skin. White paper does not burn easily, but black paper and cloth can. Do not put the focused light on your hands or clothes, on people or animals, or on anything that burns easily, and when you are not using the lens, cover it or keep it out of the sun. A water drop can also start a fire in sunlight, so do experiment 2 in the shade and never leave a drop where the sun reaches it. Always do this with an adult.'],
        ['h3', '2. See writing bigger through a water drop'],
        ['ol', [
          'Lay a piece of clear plastic wrap flat on a page with writing.',
          'Use a dropper or the tip of a spoon to put one drop of water on the wrap. The drop should sit rounded, bulging upward.',
          'In the shade, lean over the drop and look at the writing beneath it. Compare its size with the writing outside the drop. Try a smaller and a bigger drop and see whether the writing looks different. A small, more rounded drop makes the writing look bigger.',
        ]],

        ['h2', 'What happened'],
        ['p', 'A magnifying glass is a <strong>convex lens</strong>. It is thicker in the middle than at the edges. Sunlight from the very distant Sun is almost parallel light, and as it passes through a convex lens it bends inward and comes together at one point. That point is the <strong>focus</strong>. When the bright spot on the paper is smallest, the paper is at the focus, and the sunlight gathered there makes the spot bright and hot.'],
        ['p', 'The light bends because of <a href="/en/learn/refraction/">refraction</a>. At the curved surface of a lens, light changes direction as it goes from air into the glass (or plastic), and again as it comes back out. A convex lens is thick in the middle, so all the parallel light passing through it bends inward, toward the axis of the lens.'],
        ['p', 'A <strong>concave lens</strong> is the opposite: it is thinner in the middle than at the edges. Parallel light that passes through it spreads outward. If you trace the spread-out light backward, it seems to come from one point. So it cannot gather light into one point. That is why a concave lens cannot make a bright spot on paper.'],
        ['p', 'In the second experiment the water drop bulges upward, so it works like a small convex lens, and the writing under the drop looks bigger. The same thing happens when you read writing through a magnifying glass.'],
        ['h3', 'What this page does not cover'],
        ['p', 'This page does not cover the lens formula, which works out where an image forms and how many times larger it is for an object at a given distance from the lens. Here we only explain which lens gathers light and which spreads it, and why.'],

        ['h2', 'Where lenses show up'],
        ['ul', [
          '<strong>Glasses</strong>: nearsightedness, where distant things look blurry, is corrected with concave lenses, and farsightedness, where near things look blurry, with convex lenses.',
          '<strong>Cameras</strong>: a convex lens gathers the light from an object to form an image inside the camera.',
          '<strong>Microscopes</strong>: convex lenses make very small things look big.',
          '<strong>The lens of the eye</strong>: the lens inside your eye gathers the light that comes in and forms an image on the retina at the back of the eye.',
        ]],

        ['h2', 'A scene in the game'],
        ['p', 'The light puzzle PRISM by A Driven has no lenses. A beam goes straight along the cells, and when it meets a piece such as a mirror, a beam splitter or a prism, it changes direction, splits in two or splits into colors by a fixed rule.'],
        ['p', 'A beam in the game neither comes together at a point nor spreads out. Gathering and spreading light is done only by the real lenses on this page. You can see how the game bends a beam on the <a href="/en/learn/reflection/">reflection of light</a> page and learn about the prism piece on the <a href="/en/learn/dispersion/">dispersion of light</a> page, and try <a href="/en/daily/">today’s light puzzles</a>.'],
      ],
      check: [
        {
          q: 'How do convex and concave lenses differ in shape and in what they do to light?',
          a: 'A convex lens is thicker in the middle than at the edges and gathers parallel light to one point, the focus. A concave lens is thinner in the middle than at the edges and spreads light out.',
        },
        {
          q: 'Why can a lens gather or spread light?',
          a: 'Because light is refracted at the lens’s curved surfaces. Light changes direction as it enters the lens from air and again as it leaves, and the shape of the lens decides whether it comes together or spreads out.',
        },
        {
          q: 'Why does safety matter when you focus sunlight on paper with a magnifier?',
          a: 'A convex lens gathers sunlight into one very bright, hot spot that can burn paper and cloth and can burn skin. Looking at the Sun through a magnifier can also badly injure your eyes, so do this with an adult and never look at the Sun through the lens.',
        },
        {
          q: 'Which kind of lens do people with nearsightedness and people with farsightedness wear in glasses?',
          a: 'Nearsighted people wear glasses with concave lenses, and farsighted people wear glasses with convex lenses.',
        },
      ],
      differs: [
        'The game has no lens piece. Gathering light to a point or spreading it out never happens in the game.',
        'A beam in the game goes straight along the cells in only four directions. It changes direction by a fixed rule only at pieces such as a mirror, a beam splitter or a prism, and it never curves smoothly and comes together the way light does at a lens.',
        'A beam in the game travels only as a line joining cells, and there is no calculation that gathers a wide, spread-out bundle of light into one point.',
        'This page explains in words why lenses gather and spread light. It does not cover the lens formula for the position and magnification of an image.',
      ],
    },
  },
};
