/**
 * 개념 페이지 10 「볼록·오목 렌즈」(`/learn/lenses/`)의 한·영·일·중(간체)·스페인어·프랑스어 문구. 게임에 챕터가 없는 교과 개념(OPTICS-SITE.md 3절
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
 * - 2026-12-08: 사용자 요청(「빈 페이지 채워」)으로 ja·zh-Hans·es·fr을 한국어와 같은 구성으로 더했다(절·문단·확인 문제 네 개·
 *   「게임과 다른 점」 네 항목, 안전 문구 강도도 같게). 내부 링크는 언어 접두사를 붙였다(`/ja/learn/refraction/`, `/ja/daily/` 등).
 *   조각 이름은 reflection·dispersion을 따랐다(ハーフミラー/半透镜/espejo semitransparente/miroir semi-réfléchissant).
 *   교육과정은 일반적인 수준으로만 이었다. 일본 学習指導要領 中1「光と音」의 凸レンズの働き, 중국 课程标准 初中物理 八年级
 *   「透镜及其应用」, 스페인 LOMLOE ESO Física y Química(빛의 성질·굴절, 「se relaciona con」), 프랑스 cycle 4 physique-chimie
 *   「Des signaux pour observer et communiquer」(빛의 전파·광선 모형)와 seconde 「Ondes et signaux」(얇은 볼록렌즈·초점·초점거리,
 *   「en lien avec」). 성취기준 번호는 쓰지 않았다. 제목은 es는 모양 이름(convexas y cóncavas), fr는 교과서 용어
 *   (convergentes et divergentes)로 하고 본문에서 다른 이름을 괄호로 함께 적었다.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 안전 문구 강도는 한국어와 같다(렌즈로 태양을
 *   보지 않기, 모은 빛은 태운다, 어른과 함께). 제목은 id는 모양 이름(cembung dan cekung), de·pt-BR은 교과서 용어
 *   (Sammellinsen/Zerstreuungslinsen, convergentes e divergentes)로 하고 본문에서 konvex/konkav, convexa/côncava를 괄호로 적었다.
 *   교육과정은 id IPA SMP fase D(cahaya, lensa), de Physik Sek I Optik(Bundesland마다 다름), pt-BR BNCC Ciências anos finais(luz)로 일반 수준만.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 교육과정은 GDPT 2018·Indicazioni nazionali·MEB Fen Bilimleri에 일반적인 수준으로만 이었다. 렌즈: thấu kính hội tụ(lồi)/phân kì(lõm), lente convergente/divergente, yakınsak/ıraksak mercek.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 이 페이지에는 그림이 없다. 렌즈 제목은 러시아어에서 「собирающие и рассеивающие(볼록·오목)」로 적었다.
 */
export default {
  slug: 'lenses',
  order: 10,
  chapter: null,
  date: '2026-12-07',
  updated: '2026-12-08',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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

    ja: {
      title: '凸レンズと凹レンズ',
      seoTitle: '凸レンズと凹レンズ：虫眼鏡で日光を集められるのはなぜ？ | PRISM',
      subtitle: '虫眼鏡と水滴の実験 · 教科の概念',
      desc: '凸レンズと凹レンズは何がちがうのでしょう？虫眼鏡で日光を1点に集める実験と、水滴で文字を大きく見る実験からレンズのしくみを調べ、めがねやカメラでの使われ方までわかりやすく説明します。',
      definition: '凸レンズは中央がふちより厚く、平行に入ってきた光を1点（焦点）に集めます。凹レンズは中央がふちより薄く、光を広げます。どちらも、レンズの曲がった面で光が屈折するためです。',
      level: '小学校高学年以上',
      minutes: '20分',
      materials: '虫眼鏡（凸レンズ）1個、白い紙1枚、ものさし、日光の当たる晴れた日（くもりの日や冬は明るい点がぼやけることがあります）、サングラスかつばのある帽子、透明なビニールかラップ1枚、水とスポイト（なければスプーンの先）、文字が書いてある紙、大人1人。',
      curriculum: '中学校学習指導要領の第1学年「光と音」で、凸レンズの働きを学びます。このページは、凸レンズと凹レンズが光を集めたり広げたりするわけを、その入り口として説明します。',
      body: [
        ['h2', '小さな実験'],
        ['p', '2つのことをやってみます。まず虫眼鏡で日光を紙の上の1点に集め、次に水1滴で文字が大きく見えるようすを見ます。'],
        ['h3', '1. 虫眼鏡で紙の上に明るい点をつくる'],
        ['ol', [
          '大人といっしょに、日光の当たる屋外のコンクリートや土の地面のような燃えない場所に白い紙を置きます。かれた草や落ち葉を取りのぞき、燃えやすいものがないか先にたしかめます。サングラスをかけるか、帽子をかぶります。',
          '虫眼鏡を紙の上に持ち、日光がレンズを通るようにします。虫眼鏡をゆっくり上下に動かすと、紙の上の明るい円が大きくなったり小さくなったりします。',
          '明るい円がいちばん小さくなる高さを見つけたら、虫眼鏡をその高さに持ったまま、大人がものさしでレンズと紙のあいだをはかります。この距離が、この虫眼鏡の焦点距離です。はかったら、すぐに虫眼鏡を横にどけるか、おおいます。',
        ]],
        ['note', '<strong>安全</strong>：虫眼鏡で太陽を直接見てはいけません。目に大きなけがをすることがあります。集めた日光は紙や布を燃やすことがあり、皮膚もやけどします。白い紙は燃えにくいですが、黒い紙や布は燃えることがあります。集めた光を手や服、人、動物、燃えやすい物に当てないでください。使わないときはレンズにおおいをするか、日光の当たらない場所に置きます。水滴も日光の下では火事の原因になることがあるので、下の実験2は日かげで行い、水滴を日光の当たる場所に置きません。かならず大人といっしょに行います。'],
        ['h3', '2. 水滴で文字を大きく見る'],
        ['ol', [
          '文字が書いてある紙の上に、透明なビニールかラップを平らにのせます。',
          'スポイトかスプーンの先で、ビニールの上に水を1滴落とします。水滴が丸く盛り上がっている必要があります。',
          '日かげで水滴の上から顔を近づけ、水滴の下の文字を見ます。水滴の外の文字と大きさをくらべてみます。水滴を小さくしたり大きくしたりして、文字の見え方が変わるかもたしかめます。小さくてより丸く盛り上がった水滴のほうが、文字を大きく見せます。',
        ]],

        ['h2', '何が起きたのか'],
        ['p', '虫眼鏡は<strong>凸レンズ</strong>です。中央がふちより厚くなっています。とても遠くにある太陽から来る日光はほぼ平行な光で、この光が凸レンズを通ると内側に曲がって1点に集まります。この点が<strong>焦点</strong>です。紙の上の明るい点がいちばん小さいとき、紙は焦点の位置にあり、その点に日光が集まっているので明るく熱くなります。'],
        ['p', '光が曲がるわけは<a href="/ja/learn/refraction/">光の屈折</a>です。レンズの曲がった表面で、光が空気からガラス（またはプラスチック）に入るときと、ふたたび出るときに向きが曲がります。凸レンズは中央が厚いので、レンズを通る平行な光はどれも内側（レンズの軸のほう）に曲がります。'],
        ['p', '<strong>凹レンズ</strong>は反対に、中央がふちより薄くなっています。平行に入ってきた光はレンズを通ると外側に広がっていくので、光を1点に集めることができません。広がった光を逆向きにたどると、1点から出てきたように見えます。そのため、凹レンズでは紙の上に明るい点をつくることができません。'],
        ['p', '2つ目の実験では、水滴は上がわが丸く盛り上がっているので、小さな凸レンズのように働きます。そのため、水滴の下の文字が大きく見えます。虫眼鏡で文字を見るときにも、同じことが起きています。'],
        ['h3', 'このページであつかわないこと'],
        ['p', '物体がレンズからどれだけはなれているときに像がどこにできるか、像が何倍に大きくなるかを計算するレンズの公式はあつかいませんでした。ここでは、どのレンズが光を集め、どのレンズが広げるのか、そしてそのわけだけを説明します。'],

        ['h2', 'レンズはどこで使われているか'],
        ['ul', [
          '<strong>めがね</strong>：遠くのものがぼやけて見える近視は凹レンズのめがねで、近くのものがぼやけて見える遠視は凸レンズのめがねで矯正します。',
          '<strong>カメラ</strong>：凸レンズが物体から来た光を集めて、カメラの内部に像をつくります。',
          '<strong>顕微鏡</strong>：凸レンズで、とても小さいものを大きく見せます。',
          '<strong>目の水晶体</strong>：目の中の水晶体がレンズの役目をして、入ってきた光を集め、目のおくの網膜に像を結びます。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMには、レンズはありません。光はマスにそってまっすぐ進み、鏡、ハーフミラー、プリズムのようなピースに出会ったときに、決まったきまりにしたがって向きを変えたり、2本に分かれたり、色に分かれたりします。'],
        ['p', 'ゲームの光は1点に集まることも、広がることもありません。光を集めたり広げたりするのは、このページで調べた現実のレンズだけです。ゲームで光が曲がるようすは<a href="/ja/learn/reflection/">光の反射</a>のページで、プリズムのピースは<a href="/ja/learn/dispersion/">光の分散</a>のページで見られます。<a href="/ja/daily/">今日のパズル</a>も解いてみてください。'],
      ],
      check: [
        {
          q: '凸レンズと凹レンズは、形と光へのはたらき方がどうちがうでしょう？',
          a: '凸レンズは中央がふちより厚く、平行に入ってきた光を1点（焦点）に集めます。凹レンズは中央がふちより薄く、光を広げます。',
        },
        {
          q: 'レンズが光を集めたり広げたりできるのはなぜでしょう？',
          a: 'レンズの曲がった表面で光が屈折するからです。光が空気からレンズに入るときと出るときに向きが曲がり、レンズの形によって集まったり広がったりします。',
        },
        {
          q: '虫眼鏡で日光を紙に当てるとき、なぜ安全に気をつけなければならないのでしょう？',
          a: '凸レンズが日光を1点に集めると、その点はとても明るく熱くなり、紙や布を燃やすことがあり、皮膚もやけどします。虫眼鏡で太陽を直接見ると目に大きなけがをすることもあるので、大人といっしょに行い、レンズで太陽を見てはいけません。',
        },
        {
          q: '近視の人と遠視の人は、それぞれどんなレンズのめがねをかけるでしょう？',
          a: '近視の人は凹レンズのめがねを、遠視の人は凸レンズのめがねをかけます。',
        },
      ],
      differs: [
        'ゲームにはレンズのピースはありません。光を1点に集めたり広げたりすることは、ゲームでは起きません。',
        'ゲームの光はマスにそって4つの向きにだけまっすぐ進みます。鏡、ハーフミラー、プリズムのようなピースでだけ決まったきまりで向きが変わり、レンズのように光がなめらかに曲がって集まるようすは出てきません。',
        'ゲームの光はマスとマスを結ぶ線としてだけ進み、広く広がった光の束を1点に集める計算はありません。',
        'このページでは、レンズが光を集めたり広げたりするわけをことばで説明しました。像の位置や倍率を求めるレンズの公式はあつかいませんでした。',
      ],
    },

    'zh-Hans': {
      title: '凸透镜和凹透镜',
      seoTitle: '凸透镜和凹透镜：放大镜为什么能会聚阳光 | PRISM',
      subtitle: '放大镜和水滴实验 · 课本概念',
      desc: '凸透镜和凹透镜有什么不同？通过用放大镜把阳光会聚到一点的实验和用水滴把字放大的实验，了解透镜的原理，再看看眼镜和相机里怎样用到透镜，讲得简单易懂。',
      definition: '凸透镜中间比边缘厚，能把平行射入的光会聚到一点（焦点）；凹透镜中间比边缘薄，会使光发散。两者都是因为光在透镜弯曲的表面发生折射。',
      level: '小学高年级及以上',
      minutes: '20 分钟',
      materials: '放大镜（凸透镜）1 个、白纸 1 张、尺子、有阳光的晴天（阴天或冬天，亮点可能比较模糊）、太阳镜或有帽檐的帽子、一小块透明塑料膜或保鲜膜、水和滴管（没有的话用勺子尖）、印有文字的纸、1 位大人。',
      curriculum: '对应初中物理八年级“透镜及其应用”一章中认识凸透镜和凹透镜、焦点以及生活中的透镜等内容。',
      body: [
        ['h2', '一个小实验'],
        ['p', '我们做两个实验。先用放大镜把阳光会聚到白纸上的一点，再看看一滴水怎样让字看起来变大。'],
        ['h3', '1. 用放大镜在纸上照出亮点'],
        ['ol', [
          '和大人一起，把白纸放在室外有阳光、不会烧着的地方，比如水泥地或泥土地。先清走干草和落叶，检查周围有没有容易烧着的东西。戴上太阳镜或帽子。',
          '把放大镜拿在白纸上方，让阳光穿过透镜。慢慢上下移动放大镜，纸上的亮圈会变大又变小。',
          '找到亮圈最小的高度后，把放大镜保持在这个高度，请大人用尺子量出透镜到白纸的距离。这个距离就是这个放大镜的焦距。量完后，马上把放大镜移开或遮住。',
        ]],
        ['note', '<strong>安全</strong>：不能用放大镜直接看太阳，否则眼睛可能严重受伤。会聚的阳光能把纸或布点着，也会烫伤皮肤。白纸不容易烧着，但黑纸和布可能会烧着。不要把会聚的光照在手、衣服、人、动物或容易烧着的东西上；不用时要把透镜盖住，或放在晒不到阳光的地方。水滴在阳光下也可能引起火灾，所以下面的实验 2 要在阴凉处做，不要把水滴放在阳光照得到的地方。一定要和大人一起做。'],
        ['h3', '2. 用水滴把字放大'],
        ['ol', [
          '在印有文字的纸上平铺一块透明塑料膜或保鲜膜。',
          '用滴管或勺子尖在膜上滴一滴水。水滴要圆圆地鼓起来。',
          '在阴凉处，从水滴上方低头看水滴下面的字，和水滴外面的字比一比大小。再把水滴做得小一些或大一些，看看字的样子有没有变化。又小又更鼓的水滴，会让字看起来更大。',
        ]],

        ['h2', '发生了什么'],
        ['p', '放大镜是<strong>凸透镜</strong>，中间比边缘厚。从非常遥远的太阳射来的阳光几乎是平行光，这些光穿过凸透镜时向内偏折，会聚到一点。这一点就是<strong>焦点</strong>。纸上的亮点最小时，白纸正好在焦点上；阳光会聚在这一点，所以又亮又热。'],
        ['p', '光会偏折，是因为<a href="/zh-Hans/learn/refraction/">光的折射</a>。在透镜弯曲的表面，光从空气进入玻璃（或塑料）时，以及再射出来时，方向都会偏折。凸透镜中间厚，所以穿过透镜的平行光都向内（朝透镜的主光轴）偏折。'],
        ['p', '<strong>凹透镜</strong>正好相反，中间比边缘薄。平行射入的光穿过透镜后向外散开，不能会聚到一点。把散开的光反向延长，看起来就像是从一点发出来的。所以用凹透镜不能在纸上照出亮点。'],
        ['p', '在第二个实验里，水滴上面圆圆地鼓起，就像一个小凸透镜，所以水滴下面的字看起来更大。用放大镜看字时，也是同样的道理。'],
        ['h3', '本页没有讲的内容'],
        ['p', '本页没有讲透镜公式，也就是计算物体离透镜多远时像成在哪里、像放大几倍的公式。这里只说明哪种透镜会聚光、哪种透镜发散光，以及其中的原因。'],

        ['h2', '透镜用在哪里'],
        ['ul', [
          '<strong>眼镜</strong>：看远处模糊的近视眼用凹透镜眼镜矫正，看近处模糊的远视眼用凸透镜眼镜矫正。',
          '<strong>相机</strong>：凸透镜把物体射来的光会聚起来，在相机内部成像。',
          '<strong>显微镜</strong>：用凸透镜把很小的东西放大来看。',
          '<strong>眼睛的晶状体</strong>：眼睛里的晶状体起到透镜的作用，把进入眼睛的光会聚起来，在眼睛后部的视网膜上成像。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 里没有透镜。光沿着格子直线前进，遇到镜子、半透镜、三棱镜这样的零件时，按固定的规则改变方向、分成两束或分成几种颜色。'],
        ['p', '游戏里的光既不会会聚到一点，也不会散开。会聚光和发散光，只有本页介绍的现实中的透镜才做得到。游戏里光怎样偏折，可以在<a href="/zh-Hans/learn/reflection/">光的反射</a>页面看到；三棱镜零件可以在<a href="/zh-Hans/learn/dispersion/">光的色散</a>页面看到。也来试试<a href="/zh-Hans/daily/">每日谜题</a>吧。'],
      ],
      check: [
        {
          q: '凸透镜和凹透镜在形状上和对光的作用上有什么不同？',
          a: '凸透镜中间比边缘厚，能把平行射入的光会聚到一点（焦点）。凹透镜中间比边缘薄，会使光发散。',
        },
        {
          q: '透镜为什么能会聚光或发散光？',
          a: '因为光在透镜弯曲的表面发生折射。光从空气进入透镜时和射出透镜时方向都会偏折，透镜的形状决定光是会聚还是散开。',
        },
        {
          q: '用放大镜把阳光照到纸上时，为什么要注意安全？',
          a: '凸透镜把阳光会聚到一点时，这一点会非常亮、非常热，能把纸或布点着，也会烫伤皮肤。用放大镜直接看太阳，眼睛也可能严重受伤，所以要和大人一起做，不能用透镜看太阳。',
        },
        {
          q: '近视的人和远视的人分别戴什么透镜的眼镜？',
          a: '近视的人戴凹透镜眼镜，远视的人戴凸透镜眼镜。',
        },
      ],
      differs: [
        '游戏里没有透镜零件。把光会聚到一点或使光散开，在游戏里不会发生。',
        '游戏里的光只沿着格子朝四个方向直线前进。只有在镜子、半透镜、三棱镜这样的零件上，才按固定的规则改变方向；不会出现像透镜那样光平滑地弯折并会聚的样子。',
        '游戏里的光只沿着连接格子的线前进，没有把一大束散开的光会聚到一点的计算。',
        '本页用文字说明了透镜会聚光和发散光的原因，没有讲求像的位置和放大率的透镜公式。',
      ],
    },

    es: {
      title: 'Las lentes convexas y cóncavas',
      seoTitle: 'Lentes convexas y cóncavas: por qué una lupa concentra la luz del sol | PRISM',
      subtitle: 'Experimento con una lupa y una gota de agua · concepto de ciencias',
      desc: '¿En qué se diferencian una lente convexa y una lente cóncava? Con un experimento en el que una lupa concentra la luz del sol en un punto y otro en el que una gota de agua agranda las letras, descubre cómo funcionan las lentes y cómo se usan en las gafas y las cámaras, explicado de forma sencilla.',
      definition: 'Una lente convexa (convergente) es más gruesa en el centro que en los bordes y reúne en un punto, el foco, la luz que le llega en rayos paralelos; una lente cóncava (divergente) es más delgada en el centro que en los bordes y esparce la luz. Las dos funcionan así porque la luz se refracta en las superficies curvas de la lente.',
      level: 'A partir de 5.º de primaria',
      minutes: '20 minutos',
      materials: 'Una lupa (lente convexa), una hoja de papel blanco, una regla, un día despejado con sol (en un día nublado o en invierno el punto brillante puede verse débil), gafas de sol o una gorra con visera, un trozo de plástico transparente o de film transparente, agua y un cuentagotas (o la punta de una cuchara), una hoja con texto impreso y una persona adulta.',
      curriculum: 'Se relaciona con el currículo de la LOMLOE: en Física y Química de la ESO se estudian la luz y sus propiedades, entre ellas la refracción, que explica cómo funcionan las lentes.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Vamos a hacer dos cosas. Primero concentraremos la luz del sol en un punto de una hoja de papel con una lupa, y después veremos cómo una gota de agua hace que las letras parezcan más grandes.'],
        ['h3', '1. Hacer un punto brillante en el papel con una lupa'],
        ['ol', [
          'Con una persona adulta, coloca la hoja blanca al sol, al aire libre, en un lugar que no pueda arder, como un suelo de cemento o de tierra. Retira la hierba seca y las hojas caídas, y comprueba antes que no haya cerca nada que arda con facilidad. Ponte gafas de sol o una gorra.',
          'Sostén la lupa sobre el papel de modo que la luz del sol atraviese la lente. Si subes y bajas la lupa despacio, el círculo brillante del papel se hace más grande y más pequeño.',
          'Cuando encuentres la altura a la que el círculo brillante es más pequeño, mantén la lupa a esa altura mientras la persona adulta mide con la regla la distancia entre la lente y el papel. Esa distancia es la distancia focal de esta lupa. Después de medir, aparta o tapa la lupa enseguida.',
        ]],
        ['note', '<strong>Seguridad</strong>: no mires nunca el Sol directamente con una lupa. Puedes dañarte gravemente los ojos. La luz del sol concentrada puede quemar papel o tela y también causar quemaduras en la piel. El papel blanco no arde con facilidad, pero el papel negro y la tela sí pueden arder. No dirijas la luz concentrada a tus manos ni a tu ropa, a personas o animales, ni a nada que arda con facilidad, y cuando no uses la lente, tápala o guárdala donde no le dé el sol. Una gota de agua también puede provocar un incendio bajo el sol, así que haz el experimento 2 a la sombra y no dejes la gota en un lugar donde le dé el sol. Hazlo siempre con una persona adulta.'],
        ['h3', '2. Ver las letras más grandes con una gota de agua'],
        ['ol', [
          'Coloca bien plano un trozo de plástico transparente o de film sobre una hoja con texto.',
          'Con el cuentagotas o la punta de una cuchara, deja caer una gota de agua sobre el plástico. La gota debe quedar redondeada, abombada hacia arriba.',
          'A la sombra, inclínate sobre la gota y mira las letras que hay debajo. Compara su tamaño con el de las letras que quedan fuera de la gota. Prueba también con una gota más pequeña o más grande y comprueba si las letras se ven distintas. Una gota pequeña y más abombada hace que las letras se vean más grandes.',
        ]],

        ['h2', 'Qué ha pasado'],
        ['p', 'Una lupa es una <strong>lente convexa</strong>, también llamada convergente. Es más gruesa en el centro que en los bordes. La luz del Sol, que está muy lejos, llega en rayos casi paralelos, y al atravesar una lente convexa se desvía hacia dentro y se reúne en un punto. Ese punto es el <strong>foco</strong>. Cuando el punto brillante del papel es más pequeño, el papel está en el foco, y como la luz del sol se concentra allí, el punto está brillante y caliente.'],
        ['p', 'La luz se desvía por la <a href="/es/learn/refraction/">refracción de la luz</a>. En la superficie curva de la lente, la luz cambia de dirección al pasar del aire al vidrio (o al plástico), y otra vez al salir. Como la lente convexa es gruesa en el centro, toda la luz paralela que la atraviesa se desvía hacia dentro, hacia el eje de la lente.'],
        ['p', 'Una <strong>lente cóncava</strong>, o divergente, es lo contrario: es más delgada en el centro que en los bordes. La luz que le llega en rayos paralelos se esparce hacia fuera al atravesarla, así que no puede reunirse en un punto. Si prolongas hacia atrás los rayos que se esparcen, parece que salen de un mismo punto. Por eso con una lente cóncava no se puede hacer un punto brillante en el papel.'],
        ['p', 'En el segundo experimento, la gota de agua está abombada por arriba, así que funciona como una pequeña lente convexa. Por eso las letras que hay debajo se ven más grandes. Lo mismo ocurre cuando miras letras con una lupa.'],
        ['h3', 'Lo que no trata esta página'],
        ['p', 'No hemos tratado la ecuación de las lentes, que sirve para calcular dónde se forma la imagen y cuántas veces se agranda según a qué distancia de la lente esté el objeto. Aquí solo explicamos qué lente reúne la luz y cuál la esparce, y por qué.'],

        ['h2', '¿Dónde se usan las lentes?'],
        ['ul', [
          '<strong>Gafas</strong>: la miopía, en la que las cosas lejanas se ven borrosas, se corrige con gafas de lentes cóncavas, y la hipermetropía, en la que las cosas cercanas se ven borrosas, con gafas de lentes convexas.',
          '<strong>Cámaras</strong>: una lente convexa reúne la luz que llega de un objeto y forma una imagen dentro de la cámara.',
          '<strong>Microscopios</strong>: con lentes convexas, las cosas muy pequeñas se ven grandes.',
          '<strong>El cristalino del ojo</strong>: el cristalino, dentro del ojo, hace de lente: reúne la luz que entra y forma una imagen en la retina, al fondo del ojo.',
        ]],

        ['h2', 'Una escena del juego'],
        ['p', 'El puzle de luz PRISM, de A Driven, no tiene lentes. El rayo avanza en línea recta por las casillas, y cuando encuentra una pieza como un espejo, un espejo semitransparente o un prisma, cambia de dirección, se divide en dos o se separa en colores según una regla fija.'],
        ['p', 'En el juego, el rayo ni se reúne en un punto ni se esparce. Reunir y esparcir la luz solo lo hacen las lentes reales que hemos visto en esta página. Puedes ver cómo se desvía un rayo en el juego en la página sobre <a href="/es/learn/reflection/">la reflexión de la luz</a>, y la pieza del prisma en la página sobre <a href="/es/learn/dispersion/">la dispersión de la luz</a>. Prueba también el <a href="/es/daily/">puzle de luz del día</a>.'],
      ],
      check: [
        {
          q: '¿En qué se diferencian las lentes convexas y las cóncavas por su forma y por lo que hacen con la luz?',
          a: 'La lente convexa es más gruesa en el centro que en los bordes y reúne en un punto, el foco, la luz que le llega en rayos paralelos. La lente cóncava es más delgada en el centro que en los bordes y esparce la luz.',
        },
        {
          q: '¿Por qué una lente puede reunir o esparcir la luz?',
          a: 'Porque la luz se refracta en las superficies curvas de la lente. La luz cambia de dirección al entrar en la lente desde el aire y otra vez al salir, y según la forma de la lente se reúne o se esparce.',
        },
        {
          q: '¿Por qué hay que tener cuidado con la seguridad al concentrar la luz del sol en un papel con una lupa?',
          a: 'Cuando una lente convexa concentra la luz del sol en un punto, ese punto se pone muy brillante y muy caliente, y puede quemar papel o tela y también causar quemaduras en la piel. Mirar el Sol directamente con una lupa también puede dañar gravemente los ojos, así que hay que hacerlo con una persona adulta y no mirar nunca el Sol a través de la lente.',
        },
        {
          q: '¿Qué tipo de lentes llevan en las gafas las personas con miopía y las personas con hipermetropía?',
          a: 'Las personas con miopía llevan gafas de lentes cóncavas, y las personas con hipermetropía, gafas de lentes convexas.',
        },
      ],
      differs: [
        'El juego no tiene ninguna pieza de lente. En el juego nunca ocurre que la luz se reúna en un punto o se esparza.',
        'En el juego, el rayo avanza en línea recta por las casillas y solo en cuatro direcciones. Solo cambia de dirección, según una regla fija, en piezas como un espejo, un espejo semitransparente o un prisma, y nunca se curva suavemente para reunirse como hace la luz en una lente.',
        'En el juego, el rayo solo avanza como una línea que une casillas, y no hay ningún cálculo que reúna en un punto un haz de luz ancho y esparcido.',
        'Esta página explica con palabras por qué las lentes reúnen y esparcen la luz. No trata la ecuación de las lentes para calcular la posición y el aumento de la imagen.',
      ],
    },

    fr: {
      title: 'Les lentilles convergentes et divergentes',
      seoTitle: 'Lentilles convergentes et divergentes : pourquoi une loupe concentre la lumière du soleil | PRISM',
      subtitle: 'Expérience avec une loupe et une goutte d’eau · notion de sciences',
      desc: 'Quelle différence entre une lentille convergente et une lentille divergente ? Une expérience où une loupe concentre la lumière du soleil en un point et une autre où une goutte d’eau grossit les lettres montrent simplement comment fonctionnent les lentilles, et comment on les utilise dans les lunettes et les appareils photo.',
      definition: 'Une lentille convergente (convexe) est plus épaisse au centre qu’au bord et concentre en un point, le foyer, la lumière qui arrive en rayons parallèles ; une lentille divergente (concave) est plus mince au centre qu’au bord et écarte la lumière. Dans les deux cas, c’est parce que la lumière est réfractée sur les faces courbes de la lentille.',
      level: 'À partir du CM2',
      minutes: '20 minutes',
      materials: 'Une loupe (lentille convergente), une feuille de papier blanc, une règle, une journée ensoleillée et dégagée (par temps couvert ou en hiver, le point lumineux peut être peu visible), des lunettes de soleil ou une casquette, un morceau de film plastique transparent, de l’eau et un compte-gouttes (ou le bout d’une cuillère), une feuille avec du texte imprimé et un adulte.',
      curriculum: 'En lien avec les programmes de l’Éducation nationale : au cycle 4, en physique-chimie, le thème « Des signaux pour observer et communiquer » aborde la propagation de la lumière et le modèle du rayon lumineux. Les lentilles minces convergentes, le foyer et la distance focale sont étudiés en seconde, dans le thème « Ondes et signaux ».',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Il y a deux parties. D’abord, on concentre la lumière du soleil en un point d’une feuille avec une loupe ; ensuite, on regarde comment une seule goutte d’eau fait paraître les lettres plus grandes.'],
        ['h3', '1. Faire un point lumineux sur le papier avec une loupe'],
        ['ol', [
          'Avec un adulte, posez la feuille blanche au soleil, dehors, sur un sol qui ne brûle pas, comme du béton ou de la terre nue. Enlevez l’herbe sèche et les feuilles mortes, et vérifiez d’abord qu’il n’y a rien de facilement inflammable autour. Mettez des lunettes de soleil ou une casquette.',
          'Tenez la loupe au-dessus du papier pour que la lumière du soleil traverse la lentille. Si vous montez et descendez lentement la loupe, le cercle lumineux sur le papier grandit et rétrécit.',
          'Quand vous avez trouvé la hauteur où le cercle lumineux est le plus petit, gardez la loupe à cette hauteur pendant que l’adulte mesure avec la règle la distance entre la lentille et le papier. Cette distance est la distance focale de cette loupe. Après la mesure, écartez ou couvrez aussitôt la loupe.',
        ]],
        ['note', '<strong>Sécurité</strong> : ne regardez jamais le Soleil directement à travers une loupe. Vous pourriez vous blesser gravement les yeux. La lumière du soleil concentrée peut brûler le papier ou le tissu, et brûler la peau. Le papier blanc brûle difficilement, mais le papier noir et le tissu peuvent brûler. Ne dirigez pas la lumière concentrée vers vos mains ou vos vêtements, vers des personnes ou des animaux, ni vers un objet facilement inflammable, et quand vous n’utilisez pas la lentille, couvrez-la ou rangez-la à l’abri du soleil. Une goutte d’eau peut elle aussi provoquer un incendie au soleil : faites donc l’expérience 2 à l’ombre et ne laissez pas la goutte là où le soleil l’atteint. Faites-le toujours avec un adulte.'],
        ['h3', '2. Voir les lettres plus grandes à travers une goutte d’eau'],
        ['ol', [
          'Posez bien à plat un morceau de film plastique transparent sur une feuille avec du texte.',
          'Avec un compte-gouttes ou le bout d’une cuillère, déposez une goutte d’eau sur le film. La goutte doit être bien ronde, bombée vers le haut.',
          'À l’ombre, penchez-vous au-dessus de la goutte et regardez les lettres en dessous. Comparez leur taille à celle des lettres hors de la goutte. Essayez aussi une goutte plus petite ou plus grosse et regardez si les lettres paraissent différentes. Une petite goutte plus bombée fait paraître les lettres plus grandes.',
        ]],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'Une loupe est une <strong>lentille convergente</strong> : elle est plus épaisse au centre qu’au bord (on dit aussi convexe). La lumière du Soleil, qui est très loin, arrive en rayons presque parallèles ; en traversant une lentille convergente, elle est déviée vers l’intérieur et se concentre en un point. Ce point est le <strong>foyer</strong>. Quand le point lumineux sur le papier est le plus petit, le papier se trouve au foyer, et comme la lumière du soleil y est concentrée, le point est lumineux et chaud.'],
        ['p', 'La lumière est déviée à cause de la <a href="/fr/learn/refraction/">réfraction de la lumière</a>. Sur la face courbe de la lentille, la lumière change de direction quand elle passe de l’air au verre (ou au plastique), puis de nouveau quand elle en ressort. Une lentille convergente est épaisse au centre, donc toute la lumière parallèle qui la traverse est déviée vers l’intérieur, vers l’axe de la lentille.'],
        ['p', 'Une <strong>lentille divergente</strong> est l’inverse : elle est plus mince au centre qu’au bord (on dit aussi concave). La lumière qui arrive en rayons parallèles s’écarte vers l’extérieur en la traversant, et ne peut donc pas se concentrer en un point. Si l’on prolonge vers l’arrière les rayons qui s’écartent, ils semblent venir d’un même point. C’est pourquoi une lentille divergente ne peut pas faire de point lumineux sur le papier.'],
        ['p', 'Dans la deuxième expérience, la goutte d’eau est bombée vers le haut, donc elle agit comme une petite lentille convergente. C’est pourquoi les lettres sous la goutte paraissent plus grandes. La même chose se produit quand on lit à travers une loupe.'],
        ['h3', 'Ce que cette page ne traite pas'],
        ['p', 'Cette page ne traite pas de la formule des lentilles, qui permet de calculer où se forme l’image et combien de fois elle est agrandie selon la distance entre l’objet et la lentille. Ici, on explique seulement quelle lentille concentre la lumière et laquelle l’écarte, et pourquoi.'],

        ['h2', 'Où trouve-t-on des lentilles ?'],
        ['ul', [
          '<strong>Lunettes</strong> : la myopie, où les objets éloignés paraissent flous, se corrige avec des lunettes à lentilles divergentes, et l’hypermétropie, où les objets proches paraissent flous, avec des lunettes à lentilles convergentes.',
          '<strong>Appareils photo</strong> : une lentille convergente concentre la lumière venue d’un objet pour former une image à l’intérieur de l’appareil.',
          '<strong>Microscopes</strong> : des lentilles convergentes font paraître grands des objets minuscules.',
          '<strong>Le cristallin de l’œil</strong> : le cristallin, à l’intérieur de l’œil, joue le rôle d’une lentille : il concentre la lumière qui entre et forme une image sur la rétine, au fond de l’œil.',
        ]],

        ['h2', 'Une scène du jeu'],
        ['p', 'Le puzzle de lumière PRISM, d’A Driven, n’a pas de lentilles. Le faisceau avance en ligne droite le long des cases, et quand il rencontre une pièce comme un miroir, un miroir semi-réfléchissant ou un prisme, il change de direction, se divise en deux ou se sépare en couleurs selon une règle fixe.'],
        ['p', 'Dans le jeu, le faisceau ne se concentre jamais en un point et ne s’écarte jamais. Concentrer et écarter la lumière, seules les vraies lentilles vues sur cette page le font. Vous pouvez voir comment le jeu dévie un faisceau sur la page <a href="/fr/learn/reflection/">la réflexion de la lumière</a>, et découvrir la pièce prisme sur la page <a href="/fr/learn/dispersion/">la dispersion de la lumière</a>. Essayez aussi le <a href="/fr/daily/">puzzle de lumière du jour</a>.'],
      ],
      check: [
        {
          q: 'En quoi les lentilles convergentes et divergentes diffèrent-elles par leur forme et par leur effet sur la lumière ?',
          a: 'Une lentille convergente est plus épaisse au centre qu’au bord et concentre en un point, le foyer, la lumière qui arrive en rayons parallèles. Une lentille divergente est plus mince au centre qu’au bord et écarte la lumière.',
        },
        {
          q: 'Pourquoi une lentille peut-elle concentrer ou écarter la lumière ?',
          a: 'Parce que la lumière est réfractée sur les faces courbes de la lentille. La lumière change de direction quand elle entre dans la lentille depuis l’air et de nouveau quand elle en sort, et la forme de la lentille décide si elle se concentre ou s’écarte.',
        },
        {
          q: 'Pourquoi faut-il faire attention à la sécurité quand on concentre la lumière du soleil sur du papier avec une loupe ?',
          a: 'Quand une lentille convergente concentre la lumière du soleil en un point, ce point devient très lumineux et très chaud : il peut brûler le papier ou le tissu, et brûler la peau. Regarder le Soleil directement à travers une loupe peut aussi blesser gravement les yeux : il faut donc le faire avec un adulte et ne jamais regarder le Soleil à travers la lentille.',
        },
        {
          q: 'Quelles lentilles portent dans leurs lunettes les personnes myopes et les personnes hypermétropes ?',
          a: 'Les personnes myopes portent des lunettes à lentilles divergentes, et les personnes hypermétropes des lunettes à lentilles convergentes.',
        },
      ],
      differs: [
        'Le jeu n’a aucune pièce lentille. Concentrer la lumière en un point ou l’écarter n’arrive jamais dans le jeu.',
        'Dans le jeu, le faisceau avance en ligne droite le long des cases, dans quatre directions seulement. Il ne change de direction, selon une règle fixe, qu’au niveau de pièces comme un miroir, un miroir semi-réfléchissant ou un prisme, et il ne se courbe jamais doucement pour se concentrer comme la lumière dans une lentille.',
        'Dans le jeu, le faisceau n’avance que comme une ligne qui relie des cases, et aucun calcul ne concentre en un point un large faisceau de lumière étalé.',
        'Cette page explique avec des mots pourquoi les lentilles concentrent et écartent la lumière. Elle ne traite pas de la formule des lentilles qui donne la position et le grandissement de l’image.',
      ],
    },

    id: {
      title: 'Lensa cembung dan cekung',
      seoTitle: 'Lensa cembung dan cekung: mengapa kaca pembesar mengumpulkan cahaya matahari | PRISM',
      subtitle: 'Percobaan kaca pembesar dan tetes air · konsep pelajaran sains',
      desc: 'Apa bedanya lensa cembung dan lensa cekung? Dengan percobaan mengumpulkan cahaya matahari di satu titik memakai kaca pembesar dan percobaan memperbesar huruf dengan setetes air, kita mempelajari cara kerja lensa dan penggunaannya pada kacamata dan kamera, dijelaskan dengan mudah.',
      definition: 'Lensa cembung bagian tengahnya lebih tebal daripada tepinya dan mengumpulkan cahaya sejajar yang datang ke satu titik (titik fokus); lensa cekung bagian tengahnya lebih tipis daripada tepinya dan menyebarkan cahaya. Keduanya bekerja begitu karena cahaya dibiaskan di permukaan lengkung lensa.',
      level: 'Kelas 5 SD ke atas',
      minutes: '20 menit',
      materials: '1 kaca pembesar (lensa cembung), 1 lembar kertas putih, penggaris, hari cerah yang bermatahari (saat mendung atau pada musim dingin titik terangnya bisa redup), kacamata hitam atau topi bertepi, sepotong plastik bening atau plastik pembungkus makanan, air dan pipet tetes (kalau tidak ada, ujung sendok), kertas bertulisan, dan 1 orang dewasa.',
      curriculum: 'Berkaitan dengan Kurikulum Merdeka: dalam IPA SMP (fase D), materi cahaya membahas pembiasan dan lensa.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Kita akan melakukan dua hal. Pertama, kita kumpulkan cahaya matahari di satu titik pada kertas dengan kaca pembesar. Kemudian, kita lihat bagaimana setetes air membuat huruf tampak lebih besar.'],
        ['h3', '1. Membuat titik terang di kertas dengan kaca pembesar'],
        ['ol', [
          'Bersama orang dewasa, letakkan kertas putih di luar ruangan yang terkena sinar matahari, di tempat yang tidak bisa terbakar seperti lantai semen atau tanah. Singkirkan rumput kering dan daun gugur, dan periksa dulu bahwa tidak ada benda yang mudah terbakar di sekitarnya. Pakai kacamata hitam atau topi.',
          'Pegang kaca pembesar di atas kertas sehingga cahaya matahari melewati lensa. Jika kaca pembesar digerakkan naik turun pelan-pelan, lingkaran terang di kertas membesar dan mengecil.',
          'Setelah menemukan ketinggian saat lingkaran terang paling kecil, tahan kaca pembesar pada ketinggian itu sementara orang dewasa mengukur jarak antara lensa dan kertas dengan penggaris. Jarak ini adalah jarak fokus kaca pembesar itu. Setelah mengukur, segera singkirkan atau tutup kaca pembesar.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan pernah melihat Matahari secara langsung melalui kaca pembesar. Matamu bisa rusak parah. Cahaya matahari yang dikumpulkan bisa membakar kertas atau kain dan juga melukai kulit. Kertas putih tidak mudah terbakar, tetapi kertas hitam dan kain bisa terbakar. Jangan arahkan cahaya yang dikumpulkan ke tangan atau pakaian, ke orang, hewan, atau benda yang mudah terbakar, dan saat tidak dipakai, tutup lensa atau simpan di tempat yang tidak terkena sinar matahari. Tetes air pun bisa menimbulkan api di bawah sinar matahari, jadi lakukan percobaan 2 di bawah ini di tempat teduh dan jangan biarkan tetes air berada di tempat yang terkena sinar matahari. Selalu lakukan bersama orang dewasa.'],
        ['h3', '2. Melihat huruf lebih besar dengan setetes air'],
        ['ol', [
          'Letakkan plastik bening atau plastik pembungkus makanan dengan rata di atas kertas bertulisan.',
          'Dengan pipet tetes atau ujung sendok, teteskan setetes air di atas plastik. Tetes air harus membulat dan menggembung ke atas.',
          'Di tempat teduh, tundukkan kepala di atas tetes air dan lihat huruf di bawahnya. Bandingkan ukurannya dengan huruf di luar tetes air. Coba juga buat tetes air yang lebih kecil atau lebih besar, lalu periksa apakah huruf tampak berbeda. Tetes air yang kecil dan lebih menggembung membuat huruf tampak lebih besar.',
        ]],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Kaca pembesar adalah <strong>lensa cembung</strong>. Bagian tengahnya lebih tebal daripada tepinya. Cahaya matahari yang datang dari Matahari yang sangat jauh hampir sejajar, dan saat melewati lensa cembung, cahaya itu berbelok ke dalam dan berkumpul di satu titik. Titik ini adalah <strong>titik fokus</strong>. Saat titik terang di kertas paling kecil, kertas berada di titik fokus, dan karena cahaya matahari berkumpul di sana, titik itu terang dan panas.'],
        ['p', 'Cahaya berbelok karena <a href="/id/learn/refraction/">pembiasan cahaya</a>. Di permukaan lensa yang melengkung, cahaya berubah arah saat masuk dari udara ke kaca (atau plastik), dan sekali lagi saat keluar. Lensa cembung tebal di bagian tengah, sehingga semua cahaya sejajar yang melewatinya berbelok ke dalam (ke arah sumbu lensa).'],
        ['p', 'Sebaliknya, <strong>lensa cekung</strong> bagian tengahnya lebih tipis daripada tepinya. Cahaya sejajar yang masuk menyebar ke luar saat melewati lensa, sehingga tidak bisa berkumpul di satu titik. Jika cahaya yang menyebar itu diperpanjang ke belakang, cahaya tampak seperti keluar dari satu titik. Karena itu, lensa cekung tidak bisa membuat titik terang di kertas.'],
        ['p', 'Pada percobaan kedua, bagian atas tetes air menggembung bulat sehingga bekerja seperti lensa cembung kecil. Karena itu, huruf di bawah tetes air tampak lebih besar. Hal yang sama terjadi saat kamu melihat huruf dengan kaca pembesar.'],
        ['h3', 'Yang tidak dibahas di halaman ini'],
        ['p', 'Kami tidak membahas rumus lensa, yang dipakai untuk menghitung di mana bayangan terbentuk dan berapa kali bayangan diperbesar menurut jarak benda dari lensa. Di sini kami hanya menjelaskan lensa mana yang mengumpulkan cahaya dan mana yang menyebarkannya, serta alasannya.'],

        ['h2', 'Di mana lensa digunakan?'],
        ['ul', [
          '<strong>Kacamata</strong>: rabun jauh (miopi), yaitu benda jauh tampak kabur, dikoreksi dengan kacamata lensa cekung, dan rabun dekat (hipermetropi), yaitu benda dekat tampak kabur, dikoreksi dengan kacamata lensa cembung.',
          '<strong>Kamera</strong>: lensa cembung mengumpulkan cahaya dari benda dan membentuk bayangan di dalam kamera.',
          '<strong>Mikroskop</strong>: dengan lensa cembung, benda yang sangat kecil dapat dilihat besar.',
          '<strong>Lensa mata</strong>: lensa di dalam mata bekerja sebagai lensa, mengumpulkan cahaya yang masuk dan membentuk bayangan di retina, di bagian dalam mata.',
        ]],

        ['h2', 'Adegan dalam game'],
        ['p', 'PRISM, puzzle cahaya dari A Driven, tidak memiliki lensa. Cahaya bergerak lurus mengikuti petak, dan ketika bertemu kepingan seperti cermin, cermin setengah tembus, atau prisma, cahaya berubah arah, terbagi dua, atau terurai menjadi warna-warna menurut aturan yang sudah ditetapkan.'],
        ['p', 'Dalam game, cahaya tidak berkumpul di satu titik dan juga tidak menyebar. Mengumpulkan dan menyebarkan cahaya hanya dilakukan oleh lensa sungguhan yang kita pelajari di halaman ini. Kamu bisa melihat bagaimana cahaya berbelok dalam game di halaman <a href="/id/learn/reflection/">pemantulan cahaya</a>, dan kepingan prisma di halaman <a href="/id/learn/dispersion/">dispersi cahaya</a>. Coba juga <a href="/id/daily/">puzzle cahaya hari ini</a>.'],
      ],
      check: [
        {
          q: 'Apa bedanya lensa cembung dan lensa cekung dari segi bentuk dan perlakuannya terhadap cahaya?',
          a: 'Lensa cembung bagian tengahnya lebih tebal daripada tepinya dan mengumpulkan cahaya sejajar yang datang ke satu titik (titik fokus). Lensa cekung bagian tengahnya lebih tipis daripada tepinya dan menyebarkan cahaya.',
        },
        {
          q: 'Mengapa lensa bisa mengumpulkan atau menyebarkan cahaya?',
          a: 'Karena cahaya dibiaskan di permukaan lengkung lensa. Cahaya berubah arah saat masuk dari udara ke lensa dan saat keluar, lalu berkumpul atau menyebar tergantung bentuk lensa.',
        },
        {
          q: 'Mengapa kita harus memperhatikan keselamatan saat mengumpulkan cahaya matahari di kertas dengan kaca pembesar?',
          a: 'Saat lensa cembung mengumpulkan cahaya matahari di satu titik, titik itu menjadi sangat terang dan panas sehingga bisa membakar kertas atau kain dan juga melukai kulit. Melihat Matahari secara langsung melalui kaca pembesar juga bisa merusak mata dengan parah, jadi percobaan harus dilakukan bersama orang dewasa dan jangan pernah melihat Matahari melalui lensa.',
        },
        {
          q: 'Lensa apa yang dipakai pada kacamata orang yang rabun jauh dan orang yang rabun dekat?',
          a: 'Orang yang rabun jauh memakai kacamata lensa cekung, dan orang yang rabun dekat memakai kacamata lensa cembung.',
        },
      ],
      differs: [
        'Dalam game tidak ada kepingan lensa. Cahaya tidak pernah berkumpul di satu titik atau menyebar dalam game.',
        'Dalam game, cahaya bergerak lurus mengikuti petak dan hanya ke empat arah. Cahaya hanya berubah arah, menurut aturan yang sudah ditetapkan, pada kepingan seperti cermin, cermin setengah tembus, atau prisma, dan tidak pernah melengkung dengan halus lalu berkumpul seperti cahaya pada lensa.',
        'Dalam game, cahaya hanya bergerak sebagai garis yang menghubungkan petak, dan tidak ada perhitungan yang mengumpulkan berkas cahaya yang lebar dan menyebar ke satu titik.',
        'Halaman ini menjelaskan dengan kata-kata mengapa lensa mengumpulkan dan menyebarkan cahaya. Rumus lensa untuk menghitung letak dan perbesaran bayangan tidak dibahas.',
      ],
    },

    de: {
      title: 'Sammellinsen und Zerstreuungslinsen',
      seoTitle: 'Sammellinse und Zerstreuungslinse: Warum eine Lupe Sonnenlicht bündelt | PRISM',
      subtitle: 'Versuch mit Lupe und Wassertropfen · Schulstoff Naturwissenschaften',
      desc: 'Was unterscheidet eine Sammellinse von einer Zerstreuungslinse? Mit einem Versuch, bei dem eine Lupe Sonnenlicht in einem Punkt bündelt, und einem, bei dem ein Wassertropfen Buchstaben vergrößert, lernst du, wie Linsen funktionieren und wie sie in Brillen und Kameras eingesetzt werden, einfach erklärt.',
      definition: 'Eine Sammellinse (konvexe Linse) ist in der Mitte dicker als am Rand und vereinigt parallel einfallendes Licht in einem Punkt, dem Brennpunkt; eine Zerstreuungslinse (konkave Linse) ist in der Mitte dünner als am Rand und streut das Licht auseinander. Beides liegt daran, dass Licht an den gewölbten Flächen der Linse gebrochen wird.',
      level: 'Ab Klasse 5',
      minutes: '20 Minuten',
      materials: 'Eine Lupe (Sammellinse), ein Blatt weißes Papier, ein Lineal, ein klarer, sonniger Tag (bei bewölktem Himmel oder im Winter kann der helle Punkt schwach sein), eine Sonnenbrille oder eine Kappe mit Schirm, ein Stück durchsichtige Folie oder Frischhaltefolie, Wasser und eine Pipette (sonst die Spitze eines Löffels), ein Blatt mit gedrucktem Text und ein Erwachsener.',
      curriculum: 'Passt zum Physikunterricht der Sekundarstufe I: Im Themenbereich Optik werden die Brechung des Lichts und Linsen behandelt. Wann genau, ist je nach Bundesland unterschiedlich geregelt.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Wir machen zwei Dinge. Zuerst bündeln wir mit einer Lupe Sonnenlicht in einem Punkt auf einem Blatt Papier, danach sehen wir, wie ein einziger Wassertropfen Buchstaben größer aussehen lässt.'],
        ['h3', '1. Mit der Lupe einen hellen Punkt auf dem Papier erzeugen'],
        ['ol', [
          'Lege zusammen mit einem Erwachsenen das weiße Blatt draußen in die Sonne, an einen Ort, der nicht brennen kann, etwa auf Beton oder blanke Erde. Räume trockenes Gras und Laub weg und prüfe vorher, dass nichts leicht Brennbares in der Nähe ist. Setz eine Sonnenbrille oder eine Kappe auf.',
          'Halte die Lupe über das Papier, sodass das Sonnenlicht durch die Linse fällt. Wenn du die Lupe langsam auf und ab bewegst, wird der helle Kreis auf dem Papier größer und kleiner.',
          'Wenn du die Höhe gefunden hast, in der der helle Kreis am kleinsten ist, halte die Lupe in dieser Höhe, während der Erwachsene mit dem Lineal den Abstand zwischen Linse und Papier misst. Dieser Abstand ist die Brennweite dieser Lupe. Nach dem Messen nimm die Lupe sofort zur Seite oder decke sie ab.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Schau niemals mit einer Lupe direkt in die Sonne. Deine Augen können schwer verletzt werden. Gebündeltes Sonnenlicht kann Papier oder Stoff entzünden und auch die Haut verbrennen. Weißes Papier brennt nicht so leicht, aber schwarzes Papier und Stoff können brennen. Richte das gebündelte Licht nicht auf deine Hände oder deine Kleidung, auf Menschen oder Tiere oder auf leicht brennbare Dinge, und decke die Linse ab oder bewahre sie an einem Ort ohne Sonnenlicht auf, wenn du sie nicht benutzt. Auch ein Wassertropfen kann in der Sonne ein Feuer auslösen. Mach Versuch 2 unten deshalb im Schatten und lass den Tropfen nicht dort liegen, wo die Sonne hinscheint. Mach den Versuch immer zusammen mit einem Erwachsenen.'],
        ['h3', '2. Buchstaben durch einen Wassertropfen größer sehen'],
        ['ol', [
          'Lege ein Stück durchsichtige Folie oder Frischhaltefolie glatt auf ein Blatt mit Text.',
          'Gib mit der Pipette oder der Löffelspitze einen Wassertropfen auf die Folie. Der Tropfen soll rund nach oben gewölbt sein.',
          'Beuge dich im Schatten über den Tropfen und betrachte die Buchstaben darunter. Vergleiche ihre Größe mit den Buchstaben außerhalb des Tropfens. Probiere auch einen kleineren oder größeren Tropfen und prüfe, ob die Buchstaben anders aussehen. Ein kleiner, stärker gewölbter Tropfen lässt die Buchstaben größer aussehen.',
        ]],

        ['h2', 'Was ist passiert?'],
        ['p', 'Eine Lupe ist eine <strong>Sammellinse</strong> (konvexe Linse). Sie ist in der Mitte dicker als am Rand. Das Licht der sehr weit entfernten Sonne kommt fast parallel an; beim Durchgang durch eine Sammellinse wird es nach innen abgelenkt und in einem Punkt vereinigt. Dieser Punkt ist der <strong>Brennpunkt</strong>. Wenn der helle Punkt auf dem Papier am kleinsten ist, liegt das Papier im Brennpunkt, und weil sich dort das Sonnenlicht sammelt, ist der Punkt hell und heiß.'],
        ['p', 'Dass das Licht abgelenkt wird, liegt an der <a href="/de/learn/refraction/">Brechung des Lichts</a>. An der gewölbten Oberfläche der Linse ändert das Licht seine Richtung, wenn es von Luft in Glas (oder Kunststoff) übergeht, und noch einmal, wenn es wieder austritt. Weil eine Sammellinse in der Mitte dick ist, wird alles parallele Licht, das hindurchgeht, nach innen (zur Linsenachse hin) abgelenkt.'],
        ['p', 'Eine <strong>Zerstreuungslinse</strong> (konkave Linse) ist umgekehrt in der Mitte dünner als am Rand. Parallel einfallendes Licht läuft beim Durchgang nach außen auseinander und kann deshalb nicht in einem Punkt vereinigt werden. Verlängert man die auseinanderlaufenden Strahlen nach hinten, scheinen sie aus einem Punkt zu kommen. Darum kann man mit einer Zerstreuungslinse keinen hellen Punkt auf dem Papier erzeugen.'],
        ['p', 'Im zweiten Versuch ist der Wassertropfen oben rund gewölbt und wirkt deshalb wie eine kleine Sammellinse. Darum sehen die Buchstaben unter dem Tropfen größer aus. Dasselbe passiert, wenn du Buchstaben durch eine Lupe betrachtest.'],
        ['h3', 'Was diese Seite nicht behandelt'],
        ['p', 'Die Linsengleichung, mit der man berechnet, wo das Bild entsteht und wie stark es vergrößert wird, je nachdem wie weit der Gegenstand von der Linse entfernt ist, haben wir nicht behandelt. Hier erklären wir nur, welche Linse Licht sammelt und welche es zerstreut, und warum.'],

        ['h2', 'Wo werden Linsen verwendet?'],
        ['ul', [
          '<strong>Brillen</strong>: Kurzsichtigkeit, bei der weit entfernte Dinge unscharf aussehen, wird mit einer Brille mit Zerstreuungslinsen korrigiert, Weitsichtigkeit, bei der nahe Dinge unscharf aussehen, mit einer Brille mit Sammellinsen.',
          '<strong>Kameras</strong>: Eine Sammellinse vereinigt das Licht, das von einem Gegenstand kommt, und erzeugt im Inneren der Kamera ein Bild.',
          '<strong>Mikroskope</strong>: Mit Sammellinsen sieht man winzige Dinge groß.',
          '<strong>Die Augenlinse</strong>: Die Linse im Auge wirkt als Linse: Sie bündelt das einfallende Licht und erzeugt ein Bild auf der Netzhaut im Augeninneren.',
        ]],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'Das Lichtpuzzle PRISM von A Driven hat keine Linsen. Der Lichtstrahl läuft geradeaus an den Feldern entlang, und wenn er auf ein Teil wie einen Spiegel, einen halbdurchlässigen Spiegel oder ein Prisma trifft, ändert er nach einer festen Regel die Richtung, teilt sich in zwei oder wird in Farben zerlegt.'],
        ['p', 'Im Spiel wird der Lichtstrahl weder in einem Punkt gesammelt noch zerstreut. Licht sammeln und zerstreuen können nur die echten Linsen, die wir auf dieser Seite kennengelernt haben. Wie das Spiel einen Lichtstrahl umlenkt, siehst du auf der Seite <a href="/de/learn/reflection/">Reflexion des Lichts</a>, das Prisma auf der Seite <a href="/de/learn/dispersion/">Dispersion des Lichts</a>. Probier auch das <a href="/de/daily/">Lichtpuzzle des Tages</a>.'],
      ],
      check: [
        {
          q: 'Wie unterscheiden sich Sammellinsen und Zerstreuungslinsen in ihrer Form und in dem, was sie mit Licht machen?',
          a: 'Eine Sammellinse ist in der Mitte dicker als am Rand und vereinigt parallel einfallendes Licht in einem Punkt, dem Brennpunkt. Eine Zerstreuungslinse ist in der Mitte dünner als am Rand und streut das Licht auseinander.',
        },
        {
          q: 'Warum kann eine Linse Licht sammeln oder zerstreuen?',
          a: 'Weil das Licht an den gewölbten Flächen der Linse gebrochen wird. Das Licht ändert seine Richtung, wenn es aus der Luft in die Linse eintritt und wenn es wieder austritt, und je nach Form der Linse wird es gesammelt oder zerstreut.',
        },
        {
          q: 'Warum muss man auf Sicherheit achten, wenn man mit einer Lupe Sonnenlicht auf Papier bündelt?',
          a: 'Wenn eine Sammellinse Sonnenlicht in einem Punkt bündelt, wird dieser Punkt sehr hell und heiß und kann Papier oder Stoff entzünden und auch die Haut verbrennen. Wer mit einer Lupe direkt in die Sonne schaut, kann sich außerdem die Augen schwer verletzen. Deshalb macht man den Versuch zusammen mit einem Erwachsenen und schaut niemals durch die Linse in die Sonne.',
        },
        {
          q: 'Welche Linsen tragen kurzsichtige und weitsichtige Menschen in ihrer Brille?',
          a: 'Kurzsichtige Menschen tragen eine Brille mit Zerstreuungslinsen, weitsichtige Menschen eine Brille mit Sammellinsen.',
        },
      ],
      differs: [
        'Im Spiel gibt es kein Linsenteil. Dass Licht in einem Punkt gesammelt oder zerstreut wird, kommt im Spiel nicht vor.',
        'Im Spiel läuft der Lichtstrahl geradeaus an den Feldern entlang und nur in vier Richtungen. Er ändert seine Richtung nur an Teilen wie einem Spiegel, einem halbdurchlässigen Spiegel oder einem Prisma nach einer festen Regel und biegt sich nie sanft, um sich zu sammeln, wie Licht in einer Linse.',
        'Im Spiel läuft der Lichtstrahl nur als Linie, die Felder verbindet, und es gibt keine Rechnung, die ein breites, auseinanderlaufendes Lichtbündel in einem Punkt vereinigt.',
        'Diese Seite erklärt in Worten, warum Linsen Licht sammeln und zerstreuen. Die Linsengleichung zur Berechnung von Bildort und Vergrößerung wird nicht behandelt.',
      ],
    },

    'pt-BR': {
      title: 'Lentes convergentes e divergentes',
      seoTitle: 'Lentes convergentes e divergentes: por que uma lupa concentra a luz do sol | PRISM',
      subtitle: 'Experimento com uma lupa e uma gota de água · conceito de ciências',
      desc: 'Qual é a diferença entre uma lente convergente e uma lente divergente? Com um experimento em que uma lupa concentra a luz do sol num ponto e outro em que uma gota de água aumenta as letras, descubra como as lentes funcionam e como são usadas em óculos e câmeras, explicado de forma simples.',
      definition: 'Uma lente convergente (convexa) é mais grossa no centro do que nas bordas e reúne num ponto, o foco, a luz que chega em raios paralelos; uma lente divergente (côncava) é mais fina no centro do que nas bordas e espalha a luz. As duas funcionam assim porque a luz se refrata nas superfícies curvas da lente.',
      level: 'A partir do 5º ano',
      minutes: '20 minutos',
      materials: 'Uma lupa (lente convergente), uma folha de papel branco, uma régua, um dia limpo e ensolarado (em dia nublado ou no inverno o ponto brilhante pode ficar fraco), óculos de sol ou um boné com aba, um pedaço de plástico transparente ou de filme plástico, água e um conta-gotas (ou a ponta de uma colher), uma folha com texto impresso e um adulto.',
      curriculum: 'Relaciona-se com a BNCC: em Ciências, nos anos finais do Ensino Fundamental, estuda-se a luz e seus fenômenos, entre eles a refração, que explica como as lentes funcionam.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Vamos fazer duas coisas. Primeiro, vamos concentrar a luz do sol num ponto de uma folha de papel com uma lupa; depois, vamos ver como uma gota de água faz as letras parecerem maiores.'],
        ['h3', '1. Fazer um ponto brilhante no papel com uma lupa'],
        ['ol', [
          'Com um adulto, coloque a folha branca ao sol, ao ar livre, num lugar que não pegue fogo, como um chão de cimento ou de terra. Tire a grama seca e as folhas caídas, e confira antes que não há nada fácil de pegar fogo por perto. Use óculos de sol ou um boné.',
          'Segure a lupa sobre o papel de modo que a luz do sol atravesse a lente. Se você subir e descer a lupa devagar, o círculo brilhante no papel fica maior e menor.',
          'Quando encontrar a altura em que o círculo brilhante fica menor, mantenha a lupa nessa altura enquanto o adulto mede com a régua a distância entre a lente e o papel. Essa distância é a distância focal dessa lupa. Depois de medir, afaste ou cubra a lupa imediatamente.',
        ]],
        ['note', '<strong>Segurança</strong>: nunca olhe diretamente para o Sol através de uma lupa. Seus olhos podem sofrer lesões graves. A luz do sol concentrada pode queimar papel ou tecido e também queimar a pele. O papel branco não queima com facilidade, mas papel preto e tecido podem pegar fogo. Não aponte a luz concentrada para suas mãos ou sua roupa, para pessoas ou animais, nem para nada que pegue fogo com facilidade, e quando não estiver usando a lente, cubra-a ou guarde-a num lugar sem sol. Uma gota de água também pode provocar fogo sob o sol, então faça o experimento 2, abaixo, na sombra e não deixe a gota num lugar onde bata sol. Faça sempre com um adulto.'],
        ['h3', '2. Ver as letras maiores com uma gota de água'],
        ['ol', [
          'Coloque bem esticado um pedaço de plástico transparente ou de filme plástico sobre uma folha com texto.',
          'Com o conta-gotas ou a ponta de uma colher, pingue uma gota de água sobre o plástico. A gota deve ficar arredondada, abaulada para cima.',
          'Na sombra, incline-se sobre a gota e olhe as letras que estão debaixo dela. Compare o tamanho com o das letras fora da gota. Experimente também uma gota menor ou maior e veja se as letras parecem diferentes. Uma gota pequena e mais abaulada faz as letras parecerem maiores.',
        ]],

        ['h2', 'O que aconteceu?'],
        ['p', 'Uma lupa é uma <strong>lente convergente</strong> (convexa). Ela é mais grossa no centro do que nas bordas. A luz do Sol, que está muito longe, chega em raios quase paralelos; ao atravessar uma lente convergente, ela se desvia para dentro e se reúne num ponto. Esse ponto é o <strong>foco</strong>. Quando o ponto brilhante no papel está menor, o papel está no foco, e como a luz do sol se concentra ali, o ponto fica brilhante e quente.'],
        ['p', 'A luz se desvia por causa da <a href="/pt-BR/learn/refraction/">refração da luz</a>. Na superfície curva da lente, a luz muda de direção ao passar do ar para o vidro (ou o plástico), e outra vez ao sair. Como a lente convergente é grossa no centro, toda a luz paralela que a atravessa se desvia para dentro, em direção ao eixo da lente.'],
        ['p', 'Uma <strong>lente divergente</strong> (côncava) é o contrário: é mais fina no centro do que nas bordas. A luz que chega em raios paralelos se espalha para fora ao atravessá-la, por isso não consegue se reunir num ponto. Se você prolongar para trás os raios que se espalham, parece que eles saem de um mesmo ponto. Por isso não é possível fazer um ponto brilhante no papel com uma lente divergente.'],
        ['p', 'No segundo experimento, a gota de água é abaulada em cima, então funciona como uma pequena lente convergente. Por isso as letras debaixo dela parecem maiores. A mesma coisa acontece quando você olha letras com uma lupa.'],
        ['h3', 'O que esta página não trata'],
        ['p', 'Não tratamos da equação das lentes, que serve para calcular onde a imagem se forma e quantas vezes ela é ampliada conforme a distância entre o objeto e a lente. Aqui explicamos apenas qual lente reúne a luz e qual a espalha, e por quê.'],

        ['h2', 'Onde as lentes são usadas?'],
        ['ul', [
          '<strong>Óculos</strong>: a miopia, em que as coisas distantes parecem borradas, é corrigida com óculos de lentes divergentes, e a hipermetropia, em que as coisas próximas parecem borradas, com óculos de lentes convergentes.',
          '<strong>Câmeras</strong>: uma lente convergente reúne a luz que vem de um objeto e forma uma imagem dentro da câmera.',
          '<strong>Microscópios</strong>: com lentes convergentes, coisas muito pequenas são vistas grandes.',
          '<strong>O cristalino do olho</strong>: o cristalino, dentro do olho, funciona como uma lente: reúne a luz que entra e forma uma imagem na retina, no fundo do olho.',
        ]],

        ['h2', 'Uma cena do jogo'],
        ['p', 'O quebra-cabeça de luz PRISM, da A Driven, não tem lentes. O feixe de luz avança em linha reta pelas casas e, quando encontra uma peça como um espelho, um espelho semitransparente ou um prisma, muda de direção, se divide em dois ou se separa em cores segundo uma regra fixa.'],
        ['p', 'No jogo, o feixe de luz não se reúne num ponto nem se espalha. Reunir e espalhar a luz é algo que só as lentes reais que vimos nesta página fazem. Você pode ver como o jogo desvia um feixe de luz na página sobre <a href="/pt-BR/learn/reflection/">a reflexão da luz</a>, e a peça do prisma na página sobre <a href="/pt-BR/learn/dispersion/">a dispersão da luz</a>. Experimente também o <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a>.'],
      ],
      check: [
        {
          q: 'Como as lentes convergentes e divergentes se diferenciam pela forma e pelo que fazem com a luz?',
          a: 'A lente convergente é mais grossa no centro do que nas bordas e reúne num ponto, o foco, a luz que chega em raios paralelos. A lente divergente é mais fina no centro do que nas bordas e espalha a luz.',
        },
        {
          q: 'Por que uma lente consegue reunir ou espalhar a luz?',
          a: 'Porque a luz se refrata nas superfícies curvas da lente. A luz muda de direção ao entrar na lente vinda do ar e outra vez ao sair, e conforme o formato da lente ela se reúne ou se espalha.',
        },
        {
          q: 'Por que é preciso tomar cuidado com a segurança ao concentrar a luz do sol num papel com uma lupa?',
          a: 'Quando uma lente convergente concentra a luz do sol num ponto, esse ponto fica muito brilhante e muito quente e pode queimar papel ou tecido e também queimar a pele. Olhar diretamente para o Sol através de uma lupa também pode causar lesões graves nos olhos, por isso é preciso fazer o experimento com um adulto e nunca olhar para o Sol através da lente.',
        },
        {
          q: 'Que tipo de lente usam nos óculos as pessoas com miopia e as pessoas com hipermetropia?',
          a: 'As pessoas com miopia usam óculos de lentes divergentes, e as pessoas com hipermetropia, óculos de lentes convergentes.',
        },
      ],
      differs: [
        'O jogo não tem nenhuma peça de lente. No jogo, a luz nunca se reúne num ponto nem se espalha.',
        'No jogo, o feixe de luz avança em linha reta pelas casas e só em quatro direções. Ele só muda de direção, segundo uma regra fixa, em peças como um espelho, um espelho semitransparente ou um prisma, e nunca se curva suavemente para se reunir como a luz numa lente.',
        'No jogo, o feixe de luz só avança como uma linha que liga casas, e não há nenhum cálculo que reúna num ponto um feixe de luz largo e espalhado.',
        'Esta página explica com palavras por que as lentes reúnem e espalham a luz. Não trata da equação das lentes para calcular a posição e o aumento da imagem.',
      ],
    },

    vi: {
      title: 'Thấu kính hội tụ và thấu kính phân kì',
      seoTitle: 'Thấu kính hội tụ và thấu kính phân kì: vì sao kính lúp gom ánh sáng Mặt Trời | PRISM',
      subtitle: 'Thí nghiệm với kính lúp và giọt nước · kiến thức khoa học',
      desc: 'Thấu kính hội tụ và thấu kính phân kì khác nhau thế nào? Qua thí nghiệm dùng kính lúp gom ánh sáng Mặt Trời về một điểm và thí nghiệm dùng giọt nước phóng to chữ, hãy tìm hiểu cách thấu kính hoạt động và cách chúng được dùng trong kính mắt và máy ảnh, giải thích một cách đơn giản.',
      definition: 'Thấu kính hội tụ (lồi) dày ở giữa hơn ở rìa và gom chùm sáng tới song song về một điểm, gọi là tiêu điểm; thấu kính phân kì (lõm) mỏng ở giữa hơn ở rìa và làm ánh sáng tỏa ra. Cả hai hoạt động như vậy vì ánh sáng bị khúc xạ tại các mặt cong của thấu kính.',
      level: 'Từ lớp 5 trở lên',
      minutes: '20 phút',
      materials: 'Một chiếc kính lúp (thấu kính hội tụ), một tờ giấy trắng, một cây thước, một ngày nắng đẹp trời quang (khi trời nhiều mây hoặc vào mùa đông, vệt sáng có thể mờ), kính râm hoặc một chiếc mũ có vành, một mảnh nhựa trong suốt hoặc màng bọc thực phẩm, nước và một ống nhỏ giọt (hoặc đầu một chiếc thìa), một tờ giấy có in chữ và một người lớn.',
      curriculum: 'Liên quan đến Chương trình giáo dục phổ thông 2018: ở THCS, môn Khoa học tự nhiên học về ánh sáng và các hiện tượng của nó, trong đó có khúc xạ, giải thích cách thấu kính hoạt động.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Chúng ta sẽ làm hai việc. Trước tiên, dùng kính lúp gom ánh sáng Mặt Trời về một điểm trên tờ giấy; sau đó xem một giọt nước làm chữ trông to hơn như thế nào.'],
        ['h3', '1. Tạo một vệt sáng chói trên giấy bằng kính lúp'],
        ['ol', [
          'Cùng một người lớn, đặt tờ giấy trắng dưới nắng, ngoài trời, ở nơi không bắt lửa được, như nền xi măng hoặc nền đất. Dọn cỏ khô và lá rụng, và kiểm tra trước rằng gần đó không có gì dễ cháy. Đeo kính râm hoặc đội mũ.',
          'Cầm kính lúp phía trên tờ giấy sao cho ánh sáng Mặt Trời xuyên qua thấu kính. Nếu bạn từ từ nâng lên hạ xuống kính lúp, vòng sáng trên giấy sẽ to ra và nhỏ lại.',
          'Khi tìm được độ cao mà vòng sáng nhỏ nhất, hãy giữ kính lúp ở độ cao đó trong lúc người lớn dùng thước đo khoảng cách từ thấu kính đến tờ giấy. Khoảng cách đó là tiêu cự của chiếc kính lúp này. Đo xong, hãy lập tức đưa kính lúp ra xa hoặc che nó lại.',
        ]],
        ['note', '<strong>An toàn</strong>: không bao giờ nhìn thẳng vào Mặt Trời qua kính lúp. Mắt bạn có thể bị tổn thương nghiêm trọng. Ánh sáng Mặt Trời được gom lại có thể làm cháy giấy hoặc vải và cũng làm bỏng da. Giấy trắng không dễ cháy, nhưng giấy đen và vải có thể bốc cháy. Không rọi ánh sáng đã gom vào tay hay quần áo của bạn, vào người hay động vật, hoặc vào bất cứ thứ gì dễ cháy, và khi không dùng thấu kính thì hãy che nó lại hoặc cất ở nơi không có nắng. Một giọt nước cũng có thể gây cháy dưới nắng, nên hãy làm thí nghiệm 2 dưới đây ở chỗ râm và đừng để giọt nước ở nơi có nắng chiếu vào. Luôn làm cùng một người lớn.'],
        ['h3', '2. Nhìn chữ to hơn bằng một giọt nước'],
        ['ol', [
          'Căng thật phẳng một mảnh nhựa trong suốt hoặc màng bọc thực phẩm lên một tờ giấy có chữ.',
          'Dùng ống nhỏ giọt hoặc đầu thìa, nhỏ một giọt nước lên tấm nhựa. Giọt nước phải tròn, phồng lên phía trên.',
          'Ở chỗ râm, cúi xuống phía giọt nước và nhìn những chữ nằm dưới nó. So sánh kích thước với những chữ nằm ngoài giọt. Hãy thử cả giọt nhỏ hơn hoặc to hơn và xem chữ có trông khác đi không. Một giọt nhỏ và phồng hơn làm chữ trông to hơn.',
        ]],

        ['h2', 'Chuyện gì đã xảy ra?'],
        ['p', 'Kính lúp là một <strong>thấu kính hội tụ</strong> (lồi). Nó dày ở giữa hơn ở rìa. Ánh sáng Mặt Trời, vì ở rất xa, tới gần như song song; khi đi qua thấu kính hội tụ, nó bị lệch vào trong và gặp nhau tại một điểm. Điểm đó là <strong>tiêu điểm</strong>. Khi vệt sáng trên giấy nhỏ nhất, tờ giấy đang ở tiêu điểm, và vì ánh sáng Mặt Trời được gom lại ở đó nên vệt sáng vừa chói vừa nóng.'],
        ['p', 'Ánh sáng bị lệch là do <a href="/vi/learn/refraction/">sự khúc xạ ánh sáng</a>. Tại mặt cong của thấu kính, ánh sáng đổi hướng khi đi từ không khí vào thủy tinh (hoặc nhựa), và lại đổi hướng khi đi ra. Vì thấu kính hội tụ dày ở giữa, mọi ánh sáng song song đi qua nó đều bị lệch vào trong, về phía trục của thấu kính.'],
        ['p', '<strong>Thấu kính phân kì</strong> (lõm) thì ngược lại: nó mỏng ở giữa hơn ở rìa. Ánh sáng tới song song tỏa ra ngoài khi đi qua nó, nên không gặp nhau tại một điểm được. Nếu bạn kéo dài ngược các tia tỏa ra, có vẻ như chúng xuất phát từ cùng một điểm. Vì vậy không thể tạo ra vệt sáng chói trên giấy bằng thấu kính phân kì.'],
        ['p', 'Ở thí nghiệm thứ hai, giọt nước phồng lên ở phía trên, nên nó hoạt động như một thấu kính hội tụ nhỏ. Vì vậy những chữ nằm dưới nó trông to hơn. Điều tương tự xảy ra khi bạn nhìn chữ qua kính lúp.'],
        ['h3', 'Trang này không nói về điều gì'],
        ['p', 'Chúng tôi không nói về công thức thấu kính, dùng để tính ảnh hiện ra ở đâu và được phóng đại bao nhiêu lần tùy theo khoảng cách giữa vật và thấu kính. Ở đây chúng tôi chỉ giải thích thấu kính nào gom ánh sáng và thấu kính nào làm nó tỏa ra, và vì sao.'],

        ['h2', 'Thấu kính được dùng ở đâu?'],
        ['ul', [
          '<strong>Kính mắt</strong>: cận thị, khi vật ở xa trông nhòe, được chỉnh bằng kính có thấu kính phân kì, còn viễn thị, khi vật ở gần trông nhòe, bằng kính có thấu kính hội tụ.',
          '<strong>Máy ảnh</strong>: một thấu kính hội tụ gom ánh sáng từ một vật và tạo ra ảnh bên trong máy ảnh.',
          '<strong>Kính hiển vi</strong>: nhờ các thấu kính hội tụ, những vật rất nhỏ trông to ra.',
          '<strong>Thể thủy tinh của mắt</strong>: thể thủy tinh, bên trong mắt, hoạt động như một thấu kính: nó gom ánh sáng đi vào và tạo ra ảnh trên võng mạc, ở đáy mắt.',
        ]],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Trò chơi giải đố ánh sáng PRISM của A Driven không có thấu kính. Tia sáng đi thẳng qua các ô và khi gặp một mảnh như gương, gương bán mờ hay lăng kính, nó đổi hướng, chia làm hai hoặc tách thành các màu theo một quy tắc cố định.'],
        ['p', 'Trong trò chơi, tia sáng không hội tụ về một điểm cũng không tỏa ra. Việc gom và làm tỏa ánh sáng chỉ do các thấu kính thật mà ta đã thấy ở trang này làm được. Bạn có thể xem trò chơi làm lệch một tia sáng thế nào ở trang về <a href="/vi/learn/reflection/">sự phản xạ ánh sáng</a>, và mảnh lăng kính ở trang về <a href="/vi/learn/dispersion/">sự tán sắc ánh sáng</a>. Hãy thử cả <a href="/vi/daily/">câu đố ánh sáng mỗi ngày</a>.'],
      ],
      check: [
        {
          q: 'Thấu kính hội tụ và thấu kính phân kì khác nhau thế nào về hình dạng và về tác dụng với ánh sáng?',
          a: 'Thấu kính hội tụ dày ở giữa hơn ở rìa và gom chùm sáng tới song song về một điểm, gọi là tiêu điểm. Thấu kính phân kì mỏng ở giữa hơn ở rìa và làm ánh sáng tỏa ra.',
        },
        {
          q: 'Vì sao một thấu kính có thể gom hoặc làm tỏa ánh sáng?',
          a: 'Vì ánh sáng bị khúc xạ tại các mặt cong của thấu kính. Ánh sáng đổi hướng khi đi từ không khí vào thấu kính và lại đổi hướng khi đi ra, và tùy hình dạng của thấu kính mà nó hội tụ hoặc tỏa ra.',
        },
        {
          q: 'Vì sao cần chú ý an toàn khi dùng kính lúp gom ánh sáng Mặt Trời lên một tờ giấy?',
          a: 'Khi một thấu kính hội tụ gom ánh sáng Mặt Trời về một điểm, điểm đó rất chói và rất nóng, có thể làm cháy giấy hoặc vải và cũng làm bỏng da. Nhìn thẳng vào Mặt Trời qua kính lúp cũng có thể gây tổn thương nghiêm trọng cho mắt, vì vậy phải làm thí nghiệm cùng một người lớn và không bao giờ nhìn Mặt Trời qua thấu kính.',
        },
        {
          q: 'Người bị cận thị và người bị viễn thị dùng loại thấu kính nào trong kính mắt?',
          a: 'Người cận thị dùng kính có thấu kính phân kì, còn người viễn thị dùng kính có thấu kính hội tụ.',
        },
      ],
      differs: [
        'Trò chơi không có mảnh thấu kính nào. Trong trò chơi, ánh sáng không bao giờ hội tụ về một điểm hay tỏa ra.',
        'Trong trò chơi, tia sáng đi thẳng qua các ô và chỉ theo bốn hướng. Nó chỉ đổi hướng, theo một quy tắc cố định, ở các mảnh như gương, gương bán mờ hay lăng kính, và không bao giờ cong dần để hội tụ như ánh sáng trong một thấu kính.',
        'Trong trò chơi, tia sáng chỉ đi như một đường nối các ô, và không có phép tính nào gom một chùm sáng rộng, tỏa ra về một điểm.',
        'Trang này giải thích bằng lời vì sao thấu kính gom và làm tỏa ánh sáng. Nó không nói về công thức thấu kính để tính vị trí và độ phóng đại của ảnh.',
      ],
    },

    it: {
      title: 'Lenti convergenti e divergenti',
      seoTitle: 'Lenti convergenti e divergenti: perché una lente d’ingrandimento concentra la luce del sole | PRISM',
      subtitle: 'Esperimento con una lente d’ingrandimento e una goccia d’acqua · concetto di scienze',
      desc: 'Qual è la differenza tra una lente convergente e una lente divergente? Con un esperimento in cui una lente d’ingrandimento concentra la luce del sole in un punto e un altro in cui una goccia d’acqua ingrandisce le lettere, scopri come funzionano le lenti e come si usano negli occhiali e nelle fotocamere, spiegato in modo semplice.',
      definition: 'Una lente convergente (convessa) è più spessa al centro che ai bordi e riunisce in un punto, il fuoco, la luce che arriva in raggi paralleli; una lente divergente (concava) è più sottile al centro che ai bordi e disperde la luce. Entrambe funzionano così perché la luce si rifrange sulle superfici curve della lente.',
      level: 'Dalla classe quinta della primaria in su',
      minutes: '20 minuti',
      materials: 'Una lente d’ingrandimento (lente convergente), un foglio di carta bianca, un righello, una giornata limpida e di sole (con il cielo nuvoloso o d’inverno il punto luminoso può essere debole), occhiali da sole o un cappello con la visiera, un pezzo di plastica trasparente o di pellicola trasparente, acqua e un contagocce (o la punta di un cucchiaio), un foglio con del testo stampato e un adulto.',
      curriculum: 'Si collega alle Indicazioni nazionali: in scienze, nella scuola secondaria di primo grado, si studiano la luce e i suoi fenomeni, tra cui la rifrazione, che spiega come funzionano le lenti.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Faremo due cose. Prima concentreremo la luce del sole in un punto di un foglio di carta con una lente d’ingrandimento; poi vedremo come una goccia d’acqua fa sembrare le lettere più grandi.'],
        ['h3', '1. Fare un punto luminoso sulla carta con una lente d’ingrandimento'],
        ['ol', [
          'Insieme a un adulto, metti il foglio bianco al sole, all’aperto, in un posto dove non può prendere fuoco, come un pavimento di cemento o di terra. Togli l’erba secca e le foglie cadute, e controlla prima che nei dintorni non ci sia niente di facilmente infiammabile. Usa occhiali da sole o un cappello.',
          'Tieni la lente d’ingrandimento sopra la carta in modo che la luce del sole attraversi la lente. Se alzi e abbassi lentamente la lente, il cerchio luminoso sulla carta diventa più grande e più piccolo.',
          'Quando trovi l’altezza alla quale il cerchio luminoso è più piccolo, mantieni la lente a quell’altezza mentre l’adulto misura con il righello la distanza tra la lente e la carta. Quella distanza è la distanza focale di questa lente. Dopo aver misurato, allontana o copri subito la lente.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non guardare mai direttamente il Sole attraverso una lente d’ingrandimento. I tuoi occhi possono riportare gravi lesioni. La luce del sole concentrata può bruciare carta o stoffa e anche ustionare la pelle. La carta bianca non brucia facilmente, ma la carta nera e la stoffa possono prendere fuoco. Non puntare la luce concentrata sulle tue mani o sui tuoi vestiti, su persone o animali, né su niente che prenda fuoco facilmente, e quando non usi la lente copri la lente o riponila in un posto senza sole. Anche una goccia d’acqua può provocare un incendio sotto il sole, quindi fai l’esperimento 2, qui sotto, all’ombra e non lasciare la goccia in un posto dove batte il sole. Fallo sempre con un adulto.'],
        ['h3', '2. Vedere le lettere più grandi con una goccia d’acqua'],
        ['ol', [
          'Appoggia ben teso un pezzo di plastica trasparente o di pellicola trasparente su un foglio con del testo.',
          'Con il contagocce o con la punta di un cucchiaio, fai cadere una goccia d’acqua sulla plastica. La goccia deve restare tonda, bombata verso l’alto.',
          'All’ombra, chinati sulla goccia e guarda le lettere che stanno sotto. Confronta la dimensione con quella delle lettere fuori dalla goccia. Prova anche con una goccia più piccola o più grande e vedi se le lettere sembrano diverse. Una goccia piccola e più bombata fa sembrare le lettere più grandi.',
        ]],

        ['h2', 'Che cosa è successo?'],
        ['p', 'Una lente d’ingrandimento è una <strong>lente convergente</strong> (convessa). È più spessa al centro che ai bordi. La luce del Sole, che è lontanissimo, arriva in raggi quasi paralleli; attraversando una lente convergente, devia verso l’interno e si riunisce in un punto. Quel punto è il <strong>fuoco</strong>. Quando il punto luminoso sulla carta è più piccolo, la carta si trova nel fuoco, e poiché lì la luce del sole è concentrata, il punto è luminoso e caldo.'],
        ['p', 'La luce devia a causa della <a href="/it/learn/refraction/">rifrazione della luce</a>. Sulla superficie curva della lente la luce cambia direzione passando dall’aria al vetro (o alla plastica), e di nuovo quando esce. Poiché la lente convergente è spessa al centro, tutta la luce parallela che la attraversa devia verso l’interno, in direzione dell’asse della lente.'],
        ['p', 'Una <strong>lente divergente</strong> (concava) è il contrario: è più sottile al centro che ai bordi. La luce che arriva in raggi paralleli si disperde verso l’esterno attraversandola, perciò non riesce a riunirsi in un punto. Se prolunghi all’indietro i raggi che si disperdono, sembra che escano da uno stesso punto. Per questo con una lente divergente non è possibile fare un punto luminoso sulla carta.'],
        ['p', 'Nel secondo esperimento la goccia d’acqua è bombata sopra, quindi funziona come una piccola lente convergente. Per questo le lettere sotto di essa sembrano più grandi. La stessa cosa succede quando guardi delle lettere con una lente d’ingrandimento.'],
        ['h3', 'Di che cosa non tratta questa pagina'],
        ['p', 'Non trattiamo l’equazione delle lenti, che serve a calcolare dove si forma l’immagine e quante volte è ingrandita a seconda della distanza tra l’oggetto e la lente. Qui spieghiamo soltanto quale lente riunisce la luce e quale la disperde, e perché.'],

        ['h2', 'Dove si usano le lenti?'],
        ['ul', [
          '<strong>Occhiali</strong>: la miopia, in cui le cose lontane appaiono sfocate, si corregge con occhiali a lenti divergenti, e l’ipermetropia, in cui le cose vicine appaiono sfocate, con occhiali a lenti convergenti.',
          '<strong>Fotocamere</strong>: una lente convergente riunisce la luce che viene da un oggetto e forma un’immagine dentro la fotocamera.',
          '<strong>Microscopi</strong>: con lenti convergenti, le cose molto piccole si vedono grandi.',
          '<strong>Il cristallino dell’occhio</strong>: il cristallino, dentro l’occhio, funziona come una lente: riunisce la luce che entra e forma un’immagine sulla retina, in fondo all’occhio.',
        ]],

        ['h2', 'Una scena del gioco'],
        ['p', 'Il puzzle di luce PRISM di A Driven non ha lenti. Il raggio di luce avanza in linea retta attraverso le caselle e, quando incontra un pezzo come uno specchio, uno specchio semiriflettente o un prisma, cambia direzione, si divide in due o si separa nei colori secondo una regola fissa.'],
        ['p', 'Nel gioco il raggio di luce non si riunisce in un punto né si disperde. Riunire e disperdere la luce è qualcosa che fanno solo le lenti vere che abbiamo visto in questa pagina. Puoi vedere come il gioco devia un raggio di luce nella pagina sulla <a href="/it/learn/reflection/">riflessione della luce</a>, e il pezzo del prisma nella pagina sulla <a href="/it/learn/dispersion/">dispersione della luce</a>. Prova anche gli <a href="/it/daily/">enigmi del giorno</a>.'],
      ],
      check: [
        {
          q: 'In che cosa si distinguono le lenti convergenti e divergenti per la forma e per quello che fanno alla luce?',
          a: 'La lente convergente è più spessa al centro che ai bordi e riunisce in un punto, il fuoco, la luce che arriva in raggi paralleli. La lente divergente è più sottile al centro che ai bordi e disperde la luce.',
        },
        {
          q: 'Perché una lente riesce a riunire o a disperdere la luce?',
          a: 'Perché la luce si rifrange sulle superfici curve della lente. La luce cambia direzione entrando nella lente dall’aria e di nuovo uscendone, e a seconda della forma della lente si riunisce o si disperde.',
        },
        {
          q: 'Perché bisogna fare attenzione alla sicurezza quando si concentra la luce del sole su un foglio con una lente d’ingrandimento?',
          a: 'Quando una lente convergente concentra la luce del sole in un punto, quel punto diventa molto luminoso e molto caldo e può bruciare carta o stoffa e anche ustionare la pelle. Guardare direttamente il Sole attraverso una lente d’ingrandimento può inoltre causare gravi lesioni agli occhi, perciò bisogna fare l’esperimento con un adulto e non guardare mai il Sole attraverso la lente.',
        },
        {
          q: 'Che tipo di lenti usano negli occhiali le persone miopi e le persone ipermetropi?',
          a: 'Le persone miopi usano occhiali a lenti divergenti, e le persone ipermetropi occhiali a lenti convergenti.',
        },
      ],
      differs: [
        'Il gioco non ha nessun pezzo lente. Nel gioco la luce non si riunisce mai in un punto né si disperde.',
        'Nel gioco il raggio di luce avanza in linea retta attraverso le caselle e solo in quattro direzioni. Cambia direzione, secondo una regola fissa, solo in pezzi come uno specchio, uno specchio semiriflettente o un prisma, e non si curva mai dolcemente per riunirsi come la luce in una lente.',
        'Nel gioco il raggio di luce avanza soltanto come una linea che collega le caselle, e non c’è nessun calcolo che riunisca in un punto un fascio di luce largo e disperso.',
        'Questa pagina spiega a parole perché le lenti riuniscono e disperdono la luce. Non tratta l’equazione delle lenti per calcolare la posizione e l’ingrandimento dell’immagine.',
      ],
    },

    tr: {
      title: 'Yakınsak ve ıraksak mercekler',
      seoTitle: 'Yakınsak ve ıraksak mercekler: büyüteç güneş ışığını neden toplar | PRISM',
      subtitle: 'Büyüteç ve su damlasıyla deney · fen kavramı',
      desc: 'Yakınsak mercek ile ıraksak mercek arasındaki fark nedir? Büyüteçle güneş ışığını bir noktada toplama ve su damlasıyla harfleri büyütme deneyleriyle merceklerin nasıl çalıştığını ve gözlüklerde ve kameralarda nasıl kullanıldığını basitçe öğren.',
      definition: 'Yakınsak (tümsek) mercek ortada kenarlarından daha kalındır ve paralel gelen ışığı bir noktada, odak noktasında toplar; ıraksak (çukur) mercek ortada kenarlarından daha incedir ve ışığı dağıtır. İkisi de böyle çalışır, çünkü ışık merceğin eğri yüzeylerinde kırılır.',
      level: '5. sınıf ve üzeri',
      minutes: '20 dakika',
      materials: 'Bir büyüteç (yakınsak mercek), bir beyaz kâğıt, bir cetvel, güneşli ve açık bir gün (bulutlu havada ya da kışın parlak nokta soluk olabilir), güneş gözlüğü ya da siperli bir şapka, bir parça şeffaf plastik ya da streç film, su ve bir damlalık (ya da bir kaşığın ucu), üzerinde yazı olan bir kâğıt ve bir yetişkin.',
      curriculum: 'MEB Fen Bilimleri Dersi Öğretim Programı ile ilgilidir: ortaokulda Fen Bilimleri dersinde ışık ve olayları işlenir; bunların arasında merceklerin nasıl çalıştığını açıklayan kırılma da vardır.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'İki şey yapacağız. Önce bir büyüteçle güneş ışığını bir kâğıdın üzerindeki bir noktada toplayacağız; sonra bir su damlasının harfleri nasıl büyük gösterdiğine bakacağız.'],
        ['h3', '1. Büyüteçle kâğıtta parlak bir nokta oluşturmak'],
        ['ol', [
          'Bir yetişkinle birlikte beyaz kâğıdı güneşte, açık havada, yangın çıkmayacak bir yere, örneğin beton ya da toprak bir zemine koy. Kuru otları ve dökülmüş yaprakları kaldır ve çevrede kolay tutuşan bir şey olmadığını önceden kontrol et. Güneş gözlüğü tak ya da şapka giy.',
          'Büyüteci kâğıdın üzerinde, güneş ışığı merceğin içinden geçecek şekilde tut. Büyüteci yavaşça yukarı aşağı oynatırsan kâğıttaki parlak daire büyür ve küçülür.',
          'Parlak dairenin en küçük olduğu yüksekliği bulduğunda yetişkin cetvelle mercekle kâğıt arasındaki uzaklığı ölçerken büyüteci o yükseklikte tut. Bu uzaklık bu büyütecin odak uzaklığıdır. Ölçtükten sonra büyüteci hemen uzaklaştır ya da kapat.',
        ]],
        ['note', '<strong>Güvenlik</strong>: Güneş’e hiçbir zaman büyüteçle doğrudan bakma. Gözlerin ciddi şekilde zarar görebilir. Toplanmış güneş ışığı kâğıdı ya da kumaşı yakabilir ve cildi de yakar. Beyaz kâğıt kolay yanmaz, ama siyah kâğıt ve kumaş alev alabilir. Toplanmış ışığı ellerine ya da giysilerine, insanlara ya da hayvanlara, ya da kolay yanan hiçbir şeye tutma ve mercek kullanmadığında onu kapat ya da güneş almayan bir yere koy. Bir su damlası da güneşte yangına neden olabilir; bu yüzden aşağıdaki 2. deneyi gölgede yap ve damlayı güneş gören bir yerde bırakma. Her zaman bir yetişkinle yap.'],
        ['h3', '2. Su damlasıyla harfleri büyük görmek'],
        ['ol', [
          'Şeffaf bir plastik ya da streç film parçasını yazılı bir kâğıdın üzerine gergin şekilde koy.',
          'Damlalıkla ya da bir kaşığın ucuyla plastiğin üzerine bir damla su damlat. Damla yuvarlak, yukarıya doğru bombeli kalmalı.',
          'Gölgede damlanın üzerine eğil ve altındaki harflere bak. Boyutu damlanın dışındaki harflerle karşılaştır. Daha küçük ya da daha büyük bir damla da dene ve harflerin farklı görünüp görünmediğine bak. Küçük ve daha bombeli bir damla harfleri daha büyük gösterir.',
        ]],

        ['h2', 'Ne oldu?'],
        ['p', 'Büyüteç bir <strong>yakınsak mercek</strong>tir (tümsek). Ortada kenarlarından daha kalındır. Çok uzaktaki Güneş’in ışığı neredeyse paralel gelir; yakınsak bir merceğin içinden geçerken içeri doğru sapar ve bir noktada toplanır. Bu nokta <strong>odak noktasıdır</strong>. Kâğıttaki parlak nokta en küçük olduğunda kâğıt odak noktasındadır ve güneş ışığı orada toplandığı için nokta hem parlak hem sıcaktır.'],
        ['p', 'Işık, <a href="/tr/learn/refraction/">ışığın kırılması</a> nedeniyle sapar. Merceğin eğri yüzeyinde ışık havadan cama (ya da plastiğe) geçerken yön değiştirir, çıkarken de yine yön değiştirir. Yakınsak mercek ortada kalın olduğu için içinden geçen bütün paralel ışık içeri, merceğin eksenine doğru sapar.'],
        ['p', '<strong>Iraksak mercek</strong> (çukur) bunun tersidir: ortada kenarlarından daha incedir. Paralel gelen ışık içinden geçerken dışarı doğru dağılır, bu yüzden bir noktada toplanamaz. Dağılan ışınları geriye doğru uzatırsan hepsi aynı noktadan çıkıyormuş gibi görünür. Bu yüzden ıraksak bir mercekle kâğıtta parlak bir nokta oluşturmak mümkün değildir.'],
        ['p', 'İkinci deneyde su damlasının üstü bombelidir, bu yüzden küçük bir yakınsak mercek gibi çalışır. Altındaki harflerin daha büyük görünmesinin nedeni budur. Harflere büyüteçle baktığında da aynı şey olur.'],
        ['h3', 'Bu sayfanın ele almadığı şey'],
        ['p', 'Cisimle mercek arasındaki uzaklığa göre görüntünün nerede oluştuğunu ve kaç kat büyüdüğünü hesaplamaya yarayan mercek denklemini ele almıyoruz. Burada yalnızca hangi merceğin ışığı topladığını, hangisinin dağıttığını ve nedenini açıklıyoruz.'],

        ['h2', 'Mercekler nerelerde kullanılır?'],
        ['ul', [
          '<strong>Gözlükler</strong>: uzaktaki şeylerin bulanık göründüğü miyopi ıraksak mercekli gözlüklerle, yakındaki şeylerin bulanık göründüğü hipermetropi ise yakınsak mercekli gözlüklerle düzeltilir.',
          '<strong>Kameralar</strong>: yakınsak bir mercek bir cisimden gelen ışığı toplar ve kameranın içinde bir görüntü oluşturur.',
          '<strong>Mikroskoplar</strong>: yakınsak mercekler sayesinde çok küçük şeyler büyük görünür.',
          '<strong>Gözün merceği</strong>: gözün içindeki mercek bir mercek gibi çalışır: giren ışığı toplar ve gözün dibindeki ağ tabaka (retina) üzerinde bir görüntü oluşturur.',
        ]],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'A Driven’ın ışık bulmacası PRISM’de mercek yoktur. Işık ışını karelerde düz ilerler ve ayna, yarı geçirgen ayna ya da prizma gibi bir parçayla karşılaştığında sabit bir kurala göre yön değiştirir, ikiye ayrılır ya da renklerine ayrılır.'],
        ['p', 'Oyunda ışık ışını ne bir noktada toplanır ne de dağılır. Işığı toplamak ve dağıtmak yalnızca bu sayfada gördüğümüz gerçek merceklerin yaptığı bir şeydir. Oyunun bir ışık ışınını nasıl saptırdığını <a href="/tr/learn/reflection/">ışığın yansıması</a> sayfasında, prizma parçasını ise <a href="/tr/learn/dispersion/">ışığın dispersiyonu</a> sayfasında görebilirsin. <a href="/tr/daily/">Günün bulmacasını</a> da dene.'],
      ],
      check: [
        {
          q: 'Yakınsak ve ıraksak mercekler biçim ve ışığa yaptıkları etki bakımından nasıl ayrılır?',
          a: 'Yakınsak mercek ortada kenarlarından daha kalındır ve paralel gelen ışığı bir noktada, odak noktasında toplar. Iraksak mercek ortada kenarlarından daha incedir ve ışığı dağıtır.',
        },
        {
          q: 'Bir mercek ışığı neden toplayabilir ya da dağıtabilir?',
          a: 'Çünkü ışık merceğin eğri yüzeylerinde kırılır. Işık havadan merceğe girerken yön değiştirir, çıkarken de yine yön değiştirir; merceğin biçimine göre toplanır ya da dağılır.',
        },
        {
          q: 'Büyüteçle güneş ışığını bir kâğıtta toplarken güvenliğe neden dikkat etmek gerekir?',
          a: 'Yakınsak bir mercek güneş ışığını bir noktada topladığında o nokta çok parlak ve çok sıcak olur; kâğıdı ya da kumaşı yakabilir ve cildi de yakar. Güneş’e büyüteçle doğrudan bakmak da gözlerde ciddi hasara yol açabilir; bu yüzden deney bir yetişkinle yapılmalı ve Güneş’e hiçbir zaman mercekten bakılmamalıdır.',
        },
        {
          q: 'Miyop olanlar ve hipermetrop olanlar gözlüklerinde hangi tür mercek kullanır?',
          a: 'Miyop olanlar ıraksak mercekli, hipermetrop olanlar yakınsak mercekli gözlük kullanır.',
        },
      ],
      differs: [
        'Oyunda hiç mercek parçası yoktur. Oyunda ışık hiçbir zaman bir noktada toplanmaz ya da dağılmaz.',
        'Oyunda ışık ışını karelerde düz ve yalnızca dört yönde ilerler. Yalnızca ayna, yarı geçirgen ayna ya da prizma gibi parçalarda sabit bir kurala göre yön değiştirir ve bir mercekteki ışık gibi toplanmak için hiçbir zaman yumuşakça kıvrılmaz.',
        'Oyunda ışık ışını yalnızca kareleri birbirine bağlayan bir çizgi olarak ilerler ve geniş, dağınık bir ışık demetini bir noktada toplayan hiçbir hesap yoktur.',
        'Bu sayfa merceklerin ışığı neden topladığını ve dağıttığını sözcüklerle açıklar. Görüntünün konumunu ve büyütmesini hesaplamak için mercek denklemini ele almaz.',
      ],
    },

    'zh-Hant': {
      title: '凸透鏡和凹透鏡',
      seoTitle: '凸透鏡和凹透鏡：放大鏡為什麼能聚集陽光 | PRISM',
      subtitle: '放大鏡和水滴實驗 · 課本概念',
      desc: '凸透鏡和凹透鏡有什麼不同？透過用放大鏡把陽光聚集到一點的實驗和用水滴把字放大的實驗，了解透鏡的原理，再看看眼鏡和相機裡怎麼用到透鏡，講得簡單易懂。',
      definition: '凸透鏡中間比邊緣厚，能把平行射入的光聚集到一點（焦點）；凹透鏡中間比邊緣薄，會使光發散。兩者都是因為光在透鏡彎曲的表面發生折射。',
      level: '國小高年級及以上',
      minutes: '20 分鐘',
      materials: '放大鏡（凸透鏡）1 個、白紙 1 張、尺、有陽光的晴天（陰天或冬天，亮點可能比較模糊）、太陽眼鏡或有帽簷的帽子、一小片透明塑膠膜或保鮮膜、水和滴管（沒有的話用湯匙尖）、印有文字的紙、1 位大人。',
      curriculum: '與 108 課綱自然科學領域有關。國中階段的「光的反射與折射」包含認識凸透鏡和凹透鏡、焦點以及生活中的透鏡等內容。',
      body: [
        ['h2', '一個小實驗'],
        ['p', '我們做兩個實驗。先用放大鏡把陽光聚集到白紙上的一點，再看看一滴水怎麼讓字看起來變大。'],
        ['h3', '1. 用放大鏡在紙上照出亮點'],
        ['ol', [
          '和大人一起，把白紙放在室外有陽光、不會燒起來的地方，比如水泥地或泥土地。先清走乾草和落葉，檢查周圍有沒有容易燃燒的東西。戴上太陽眼鏡或帽子。',
          '把放大鏡拿在白紙上方，讓陽光穿過透鏡。慢慢上下移動放大鏡，紙上的亮圈會變大又變小。',
          '找到亮圈最小的高度後，把放大鏡保持在這個高度，請大人用尺量出透鏡到白紙的距離。這個距離就是這個放大鏡的焦距。量完後，馬上把放大鏡移開或遮住。',
        ]],
        ['note', '<strong>安全</strong>：不能用放大鏡直接看太陽，否則眼睛可能嚴重受傷。聚集的陽光能把紙或布點燃，也會燙傷皮膚。白紙不容易燒起來，但黑紙和布可能會燒起來。不要把聚集的光照在手、衣服、人、動物或容易燃燒的東西上；不用時要把透鏡蓋住，或放在曬不到陽光的地方。水滴在陽光下也可能引起火災，所以下面的實驗 2 要在陰涼處做，不要把水滴放在陽光照得到的地方。一定要和大人一起做。'],
        ['h3', '2. 用水滴把字放大'],
        ['ol', [
          '在印有文字的紙上平鋪一片透明塑膠膜或保鮮膜。',
          '用滴管或湯匙尖在膜上滴一滴水。水滴要圓圓地鼓起來。',
          '在陰涼處，從水滴上方低頭看水滴下面的字，和水滴外面的字比一比大小。再把水滴做得小一些或大一些，看看字的樣子有沒有變化。又小又更鼓的水滴，會讓字看起來更大。',
        ]],

        ['h2', '發生了什麼事'],
        ['p', '放大鏡是<strong>凸透鏡</strong>，中間比邊緣厚。從非常遙遠的太陽射來的陽光幾乎是平行光，這些光穿過凸透鏡時向內偏折，聚集到一點。這一點就是<strong>焦點</strong>。紙上的亮點最小時，白紙正好在焦點上；陽光聚集在這一點，所以又亮又熱。'],
        ['p', '光會偏折，是因為<a href="/zh-Hant/learn/refraction/">光的折射</a>。在透鏡彎曲的表面，光從空氣進入玻璃（或塑膠）時，以及再射出來時，方向都會偏折。凸透鏡中間厚，所以穿過透鏡的平行光都向內（朝透鏡的主光軸）偏折。'],
        ['p', '<strong>凹透鏡</strong>正好相反，中間比邊緣薄。平行射入的光穿過透鏡後向外散開，不能聚集到一點。把散開的光反向延長，看起來就像是從一點發出來的。所以用凹透鏡不能在紙上照出亮點。'],
        ['p', '在第二個實驗裡，水滴上面圓圓地鼓起，就像一個小凸透鏡，所以水滴下面的字看起來更大。用放大鏡看字時，也是同樣的道理。'],
        ['h3', '本頁沒有講的內容'],
        ['p', '本頁沒有講透鏡公式，也就是計算物體離透鏡多遠時像成在哪裡、像放大幾倍的公式。這裡只說明哪種透鏡聚集光、哪種透鏡發散光，以及其中的原因。'],

        ['h2', '透鏡用在哪裡'],
        ['ul', [
          '<strong>眼鏡</strong>：看遠處模糊的近視眼用凹透鏡眼鏡矯正，看近處模糊的遠視眼用凸透鏡眼鏡矯正。',
          '<strong>相機</strong>：凸透鏡把物體射來的光聚集起來，在相機內部成像。',
          '<strong>顯微鏡</strong>：用凸透鏡把很小的東西放大來看。',
          '<strong>眼睛的水晶體</strong>：眼睛裡的水晶體發揮透鏡的作用，把進入眼睛的光聚集起來，在眼睛後部的視網膜上成像。',
        ]],

        ['h2', '遊戲裡的樣子'],
        ['p', 'A Driven 開發的光線謎題遊戲 PRISM 裡沒有透鏡。光沿著格子直線前進，遇到鏡子、半透鏡、稜鏡這樣的零件時，按固定的規則改變方向、分成兩束或分成幾種顏色。'],
        ['p', '遊戲裡的光既不會聚集到一點，也不會散開。聚集光和發散光，只有本頁介紹的現實中的透鏡才做得到。遊戲裡光怎麼偏折，可以在<a href="/zh-Hant/learn/reflection/">光的反射</a>頁面看到；稜鏡零件可以在<a href="/zh-Hant/learn/dispersion/">光的色散</a>頁面看到。也來試試<a href="/zh-Hant/daily/">每日謎題</a>吧。'],
      ],
      check: [
        {
          q: '凸透鏡和凹透鏡在形狀上和對光的作用上有什麼不同？',
          a: '凸透鏡中間比邊緣厚，能把平行射入的光聚集到一點（焦點）。凹透鏡中間比邊緣薄，會使光發散。',
        },
        {
          q: '透鏡為什麼能聚集光或發散光？',
          a: '因為光在透鏡彎曲的表面發生折射。光從空氣進入透鏡時和射出透鏡時方向都會偏折，透鏡的形狀決定光是聚集還是散開。',
        },
        {
          q: '用放大鏡把陽光照到紙上時，為什麼要注意安全？',
          a: '凸透鏡把陽光聚集到一點時，這一點會非常亮、非常熱，能把紙或布點燃，也會燙傷皮膚。用放大鏡直接看太陽，眼睛也可能嚴重受傷，所以要和大人一起做，不能用透鏡看太陽。',
        },
        {
          q: '近視的人和遠視的人分別戴什麼透鏡的眼鏡？',
          a: '近視的人戴凹透鏡眼鏡，遠視的人戴凸透鏡眼鏡。',
        },
      ],
      differs: [
        '遊戲裡沒有透鏡零件。把光聚集到一點或使光散開，在遊戲裡不會發生。',
        '遊戲裡的光只沿著格子朝四個方向直線前進。只有在鏡子、半透鏡、稜鏡這樣的零件上，才按固定的規則改變方向；不會出現像透鏡那樣光平滑地彎折並聚集的樣子。',
        '遊戲裡的光只沿著連接格子的線前進，沒有把一大束散開的光聚集到一點的計算。',
        '本頁用文字說明了透鏡聚集光和發散光的原因，沒有講求像的位置和放大率的透鏡公式。',
      ],
    },
    th: {
      title: 'เลนส์นูนและเลนส์เว้า',
      seoTitle: 'เลนส์นูนและเลนส์เว้า: ทำไมแว่นขยายจึงรวมแสงอาทิตย์ได้ | PRISM',
      subtitle: 'การทดลองแว่นขยายกับหยดน้ำ · แนวคิดวิทยาศาสตร์',
      desc: 'เลนส์นูนกับเลนส์เว้าต่างกันอย่างไร ทำความเข้าใจหลักการของเลนส์ผ่านการทดลองใช้แว่นขยายรวมแสงอาทิตย์เป็นจุดเดียวและการทดลองมองตัวอักษรขยายใหญ่ด้วยหยดน้ำ พร้อมอธิบายง่าย ๆ ว่าใช้ในแว่นตาและกล้องถ่ายภาพอย่างไร',
      definition: 'เลนส์นูนหนาตรงกลางมากกว่าขอบ จึงรวมแสงที่เข้ามาขนานกันให้ไปรวมที่จุดเดียว (จุดโฟกัส) ส่วนเลนส์เว้าบางตรงกลางกว่าขอบ จึงทำให้แสงกระจายออก ทั้งสองชนิดเป็นเช่นนี้เพราะแสงหักเหที่ผิวโค้งของเลนส์',
      level: 'ประถมศึกษาตอนปลายขึ้นไป',
      minutes: '20 นาที',
      materials: 'แว่นขยาย (เลนส์นูน) 1 อัน กระดาษขาว 1 แผ่น ไม้บรรทัด วันที่แดดดีท้องฟ้าแจ่มใส (ถ้าเมฆมากหรือเป็นหน้าหนาว จุดสว่างอาจเลือนราง) แว่นกันแดดหรือหมวกมีปีก พลาสติกใสหรือฟิล์มห่ออาหาร 1 ชิ้นเล็ก น้ำและหลอดหยด (ถ้าไม่มีใช้ปลายช้อน) กระดาษที่มีตัวอักษร และผู้ใหญ่ 1 คน',
      curriculum: 'เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง ในระดับมัธยมศึกษาตอนต้น มีการเรียนเรื่องแสงและปรากฏการณ์ต่าง ๆ ซึ่งรวมถึงการหักเหที่อธิบายการทำงานของเลนส์',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ลองทำสองอย่าง อย่างแรกใช้แว่นขยายรวมแสงอาทิตย์ให้เป็นจุดเดียวบนกระดาษ อย่างที่สองดูตัวอักษรที่ดูใหญ่ขึ้นด้วยหยดน้ำหนึ่งหยด'],
        ['h3', '1. ทำจุดสว่างบนกระดาษด้วยแว่นขยาย'],
        ['ol', [
          'ทำร่วมกับผู้ใหญ่ วางกระดาษขาวไว้ในที่โล่งนอกอาคารซึ่งมีแดดและไม่ติดไฟ เช่น พื้นคอนกรีตหรือพื้นดิน เก็บหญ้าแห้งและใบไม้แห้งออก และตรวจดูก่อนว่ารอบ ๆ ไม่มีสิ่งที่ติดไฟง่าย สวมแว่นกันแดดหรือสวมหมวก',
          'ถือแว่นขยายเหนือกระดาษให้แสงอาทิตย์ผ่านเลนส์ ค่อย ๆ ขยับแว่นขยายขึ้นลง วงกลมสว่างบนกระดาษจะใหญ่ขึ้นแล้วเล็กลง',
          'เมื่อพบความสูงที่วงสว่างเล็กที่สุด ให้ถือแว่นขยายไว้ที่ความสูงนั้น แล้วให้ผู้ใหญ่ใช้ไม้บรรทัดวัดระยะระหว่างเลนส์กับกระดาษ ระยะนี้คือความยาวโฟกัสของแว่นขยายอันนี้ วัดเสร็จแล้วให้เก็บแว่นขยายไปไว้ด้านข้างหรือปิดบังทันที',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามมองดวงอาทิตย์โดยตรงผ่านแว่นขยาย ดวงตาอาจบาดเจ็บรุนแรง แสงอาทิตย์ที่รวมกันอาจทำให้กระดาษหรือผ้าไหม้และทำให้ผิวหนังพอง กระดาษขาวไหม้ยาก แต่กระดาษดำและผ้าอาจไหม้ได้ ห้ามส่องแสงที่รวมแล้วไปที่มือ เสื้อผ้า คน สัตว์ หรือสิ่งของที่ติดไฟง่าย และเมื่อไม่ใช้ให้ปิดเลนส์ไว้หรือเก็บไว้ในที่แสงแดดส่องไม่ถึง หยดน้ำก็ทำให้เกิดไฟได้ใต้แสงแดด จึงให้ทำการทดลองที่ 2 ด้านล่างในที่ร่ม และไม่วางหยดน้ำไว้ในที่ที่แสงแดดส่องถึง ต้องทำร่วมกับผู้ใหญ่เสมอ'],
        ['h3', '2. ดูตัวอักษรขยายใหญ่ด้วยหยดน้ำ'],
        ['ol', [
          'วางพลาสติกใสหรือฟิล์มห่ออาหารให้เรียบบนกระดาษที่มีตัวอักษร',
          'ใช้หลอดหยดหรือปลายช้อนหยดน้ำ 1 หยดบนพลาสติก หยดน้ำต้องนูนกลมขึ้นมา',
          'ในที่ร่ม ก้มหน้าเหนือหยดน้ำแล้วมองตัวอักษรใต้หยด เปรียบเทียบขนาดกับตัวอักษรนอกหยดน้ำ ลองทำหยดน้ำให้เล็กลงหรือใหญ่ขึ้นแล้วดูว่าตัวอักษรเปลี่ยนไปหรือไม่ หยดที่เล็กและนูนกว่าทำให้ตัวอักษรดูใหญ่กว่า',
        ]],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แว่นขยายคือ<strong>เลนส์นูน</strong> ซึ่งหนาตรงกลางมากกว่าขอบ แสงอาทิตย์ที่มาจากดวงอาทิตย์ซึ่งอยู่ไกลมากเป็นแสงที่เกือบขนานกัน เมื่อผ่านเลนส์นูนจะหักเหเข้าด้านใน แล้วรวมเป็นจุดเดียว จุดนี้คือ<strong>จุดโฟกัส</strong> เมื่อจุดสว่างบนกระดาษเล็กที่สุด แสดงว่ากระดาษอยู่ที่จุดโฟกัส แสงอาทิตย์รวมอยู่ที่จุดนั้น จึงสว่างและร้อน'],
        ['p', 'แสงหักเหเพราะ<a href="/th/learn/refraction/">การหักเหของแสง</a> ที่ผิวโค้งของเลนส์ เมื่อแสงจากอากาศเข้าสู่แก้ว (หรือพลาสติก) และเมื่อออกมาอีกครั้ง ทิศทางจะหักเห เลนส์นูนหนาตรงกลาง แสงขนานที่ผ่านเลนส์จึงหักเหเข้าด้านใน (เข้าหาแกนของเลนส์) ทั้งหมด'],
        ['p', '<strong>เลนส์เว้า</strong>ตรงกันข้าม คือบางตรงกลางกว่าขอบ แสงขนานที่เข้ามาเมื่อผ่านเลนส์จะกระจายออกด้านนอก รวมแสงเป็นจุดเดียวไม่ได้ ถ้าต่อแสงที่กระจายออกย้อนกลับ จะดูเหมือนออกมาจากจุดเดียว ดังนั้นเลนส์เว้าจึงทำจุดสว่างบนกระดาษไม่ได้'],
        ['p', 'ในการทดลองที่สอง หยดน้ำนูนกลมด้านบนจึงทำหน้าที่เหมือนเลนส์นูนขนาดเล็ก ตัวอักษรใต้หยดน้ำจึงดูใหญ่ขึ้น เมื่อดูตัวอักษรด้วยแว่นขยายก็เกิดสิ่งเดียวกัน'],
        ['h3', 'สิ่งที่หน้านี้ไม่ได้กล่าวถึง'],
        ['p', 'หน้านี้ไม่ได้กล่าวถึงสูตรเลนส์ ซึ่งใช้คำนวณว่าเมื่อวัตถุอยู่ห่างจากเลนส์เท่าใด ภาพเกิดที่ไหนและขยายกี่เท่า ที่นี่อธิบายเพียงว่าเลนส์ชนิดใดรวมแสงและชนิดใดกระจายแสง กับเหตุผล'],

        ['h2', 'เลนส์ใช้ที่ไหนบ้าง'],
        ['ul', [
          '<strong>แว่นตา</strong>: สายตาสั้นซึ่งมองของที่อยู่ไกลไม่ชัดแก้ด้วยแว่นเลนส์เว้า สายตายาวซึ่งมองของที่อยู่ใกล้ไม่ชัดแก้ด้วยแว่นเลนส์นูน',
          '<strong>กล้องถ่ายภาพ</strong>: เลนส์นูนรวมแสงจากวัตถุให้เกิดภาพภายในกล้อง',
          '<strong>กล้องจุลทรรศน์</strong>: ใช้เลนส์นูนทำให้เห็นของที่เล็กมากขยายใหญ่',
          '<strong>เลนส์ตา</strong>: เลนส์ตาในดวงตาทำหน้าที่เป็นเลนส์ รวมแสงที่เข้ามาให้เกิดภาพบนจอตาด้านในดวงตา',
        ]],

        ['h2', 'ในเกม'],
        ['p', 'PRISM เกมปริศนาแสงของ A Driven ไม่มีเลนส์ แสงเคลื่อนที่ตรงไปตามช่อง และเมื่อพบชิ้นส่วนอย่างกระจก กระจกกึ่งสะท้อน หรือปริซึม ก็เปลี่ยนทิศทาง แยกเป็นสองลำ หรือแยกเป็นสีต่าง ๆ ตามกติกาที่กำหนดไว้'],
        ['p', 'แสงในเกมไม่รวมเป็นจุดเดียวและไม่กระจายออก การรวมแสงและกระจายแสงเป็นหน้าที่ของเลนส์จริงที่หน้านี้กล่าวถึงเท่านั้น ดูว่าเกมทำให้แสงเลี้ยวอย่างไรได้ที่หน้า<a href="/th/learn/reflection/">การสะท้อนของแสง</a> และดูชิ้นส่วนปริซึมได้ที่หน้า<a href="/th/learn/dispersion/">การกระจายแสง</a> และลองเล่น<a href="/th/daily/">ปริศนาแสงประจำวัน</a>ด้วย'],
      ],
      check: [
        {
          q: 'เลนส์นูนกับเลนส์เว้าต่างกันอย่างไรในด้านรูปร่างและการจัดการกับแสง',
          a: 'เลนส์นูนหนาตรงกลางมากกว่าขอบ จึงรวมแสงที่เข้ามาขนานกันให้ไปรวมที่จุดเดียว (จุดโฟกัส) เลนส์เว้าบางตรงกลางกว่าขอบ จึงทำให้แสงกระจายออก',
        },
        {
          q: 'เหตุใดเลนส์จึงรวมแสงหรือกระจายแสงได้',
          a: 'เพราะแสงหักเหที่ผิวโค้งของเลนส์ ทิศทางของแสงหักเหทั้งตอนเข้าสู่เลนส์จากอากาศและตอนออกจากเลนส์ และรูปร่างของเลนส์เป็นตัวกำหนดว่าแสงจะรวมหรือกระจาย',
        },
        {
          q: 'เมื่อใช้แว่นขยายส่องแสงอาทิตย์ลงบนกระดาษ ทำไมต้องระวังเรื่องความปลอดภัย',
          a: 'เมื่อเลนส์นูนรวมแสงอาทิตย์ให้เป็นจุดเดียว จุดนั้นจะสว่างและร้อนมาก อาจทำให้กระดาษหรือผ้าไหม้และทำให้ผิวหนังพอง การมองดวงอาทิตย์โดยตรงผ่านแว่นขยายก็ทำให้ดวงตาบาดเจ็บรุนแรงได้ จึงต้องทำร่วมกับผู้ใหญ่และห้ามใช้เลนส์มองดวงอาทิตย์',
        },
        {
          q: 'คนสายตาสั้นและคนสายตายาวใช้แว่นเลนส์ชนิดใด',
          a: 'สายตาสั้นใช้แว่นเลนส์เว้า สายตายาวใช้แว่นเลนส์นูน',
        },
      ],
      differs: [
        'ในเกมไม่มีชิ้นส่วนเลนส์ การรวมแสงเป็นจุดเดียวหรือกระจายแสงจึงไม่เกิดขึ้นในเกม',
        'แสงในเกมเคลื่อนที่ตรงไปตามช่องเพียงสี่ทิศทาง ทิศทางเปลี่ยนด้วยกติกาที่กำหนดเฉพาะที่ชิ้นส่วนอย่างกระจก กระจกกึ่งสะท้อน และปริซึมเท่านั้น ไม่มีภาพที่แสงโค้งอย่างนุ่มนวลแล้วรวมกันอย่างในเลนส์',
        'แสงในเกมเคลื่อนที่เฉพาะตามเส้นที่เชื่อมระหว่างช่อง ไม่มีการคำนวณที่รวมลำแสงกว้างที่กระจายอยู่ให้เป็นจุดเดียว',
        'หน้านี้อธิบายด้วยคำพูดถึงสาเหตุที่เลนส์รวมแสงและกระจายแสง ไม่ได้กล่าวถึงสูตรเลนส์ที่หาตำแหน่งและกำลังขยายของภาพ',
      ],
    },
    ru: {
      title: 'Собирающие и рассеивающие линзы (выпуклые и вогнутые)',
      seoTitle: 'Собирающие и рассеивающие линзы: почему лупа собирает солнечный свет | PRISM',
      subtitle: 'Опыт с лупой и каплей воды · понятие из школьной программы',
      desc: 'Чем отличаются собирающая и рассеивающая линзы? Опыт, в котором лупа собирает солнечный свет в одну точку, и опыт, в котором капля воды увеличивает буквы, показывают, как работают линзы, а потом объясняется, как их используют в очках и фотоаппаратах. Рассчитано на школьников 11–14 лет.',
      definition: 'Собирающая (выпуклая) линза в середине толще, чем по краям, и собирает падающий параллельно свет в одну точку, фокус; рассеивающая (вогнутая) линза в середине тоньше, чем по краям, и рассеивает свет. Обе линзы работают так потому, что свет преломляется на их изогнутых поверхностях.',
      level: 'старшие классы начальной школы и выше',
      minutes: '20 минут',
      materials: 'Одна лупа (собирающая линза), один лист белой бумаги, линейка, ясный солнечный день (в пасмурную погоду или зимой яркое пятно может быть тусклым), солнцезащитные очки или шляпа с полями, кусок прозрачной плёнки (пищевой), вода и пипетка (если её нет, кончик ложки), лист бумаги с текстом и один взрослый.',
      curriculum: 'Относится к ФГОС: в курсе физики основной школы (раздел «Световые явления») изучают линзы и преломление света, которым объясняется их работа.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Нужно сделать две вещи. Сначала собрать лупой солнечный свет в одну точку на бумаге, а потом посмотреть, как одна капля воды увеличивает буквы.'],
        ['h3', '1. Яркое пятно на бумаге с помощью лупы'],
        ['ol', [
          'Вместе со взрослым положите лист белой бумаги на улице в солнечном месте, где ничего не загорится, например на бетон или голую землю. Уберите сухую траву и листья и сначала проверьте, нет ли поблизости чего-нибудь легко воспламеняющегося. Наденьте солнцезащитные очки или шляпу.',
          'Держите лупу над бумагой так, чтобы солнечный свет проходил сквозь линзу. Медленно двигайте лупу вверх и вниз: яркий круг на бумаге то увеличивается, то уменьшается.',
          'Найдя высоту, на которой яркий круг наименьший, держите лупу на этой высоте, а взрослый пусть измерит линейкой расстояние от линзы до бумаги. Это расстояние – фокусное расстояние этой лупы. Измерив, сразу уберите лупу в сторону или закройте её.',
        ]],
        ['note', '<strong>Безопасность</strong>: нельзя смотреть на Солнце через лупу, глаза могут сильно пострадать. Собранный солнечный свет может поджечь бумагу или ткань и обжечь кожу. Белая бумага горит плохо, а чёрная бумага и ткань могут загореться. Не направляйте собранный свет на руки, одежду, людей, животных или легко воспламеняющиеся предметы, а когда лупа не нужна, закрывайте линзу или держите её там, куда не попадает солнечный свет. Капли воды на солнце тоже могут вызвать пожар, поэтому опыт 2 ниже проводите в тени и не оставляйте каплю там, куда падает солнечный свет. Обязательно работайте вместе со взрослым.'],
        ['h3', '2. Увеличение букв каплей воды'],
        ['ol', [
          'Расстелите ровно кусок прозрачной плёнки на листе бумаги с текстом.',
          'Пипеткой или кончиком ложки капните на плёнку одну каплю воды. Капля должна выпукло возвышаться.',
          'В тени наклонитесь над каплей и посмотрите на буквы под ней. Сравните их размер с размером букв вне капли. Сделайте каплю меньше или больше и проверьте, как меняются буквы. Маленькая и более выпуклая капля увеличивает буквы сильнее.',
        ]],

        ['h2', 'Что произошло'],
        ['p', 'Лупа – это <strong>собирающая (выпуклая) линза</strong>. В середине она толще, чем по краям. Солнечный свет от очень далёкого Солнца идёт почти параллельным пучком, и, проходя через собирающую линзу, он преломляется внутрь и собирается в одну точку. Эта точка называется <strong>фокусом</strong>. Когда яркое пятно на бумаге наименьшее, бумага находится в фокусе, и свет собран в этой точке, поэтому она яркая и горячая.'],
        ['p', 'Свет отклоняется из-за <a href="/ru/learn/refraction/">преломления света</a>. На изогнутой поверхности линзы свет меняет направление, когда входит из воздуха в стекло (или пластик), и снова, когда выходит. Собирающая линза в середине толстая, поэтому весь параллельный свет, проходящий через неё, отклоняется внутрь, к оси линзы.'],
        ['p', '<strong>Рассеивающая (вогнутая) линза</strong>, наоборот, в середине тоньше, чем по краям. Падающий параллельно свет, пройдя линзу, расходится в стороны, и собрать его в одну точку она не может. Если продолжить расходящиеся лучи в обратную сторону, они будут казаться исходящими из одной точки. Поэтому с рассеивающей линзой яркое пятно на бумаге получить нельзя.'],
        ['p', 'Во втором опыте капля воды выпукло возвышается сверху и действует как маленькая собирающая линза. Поэтому буквы под каплей кажутся крупнее. То же самое происходит, когда вы рассматриваете буквы через лупу.'],
        ['h3', 'Чего на этой странице нет'],
        ['p', 'Формула линзы, по которой считают, где получается изображение при заданном расстоянии предмета от линзы и во сколько раз оно увеличено, здесь не рассматривается. Тут объясняется только, какая линза собирает свет, какая рассеивает, и почему.'],

        ['h2', 'Где используются линзы'],
        ['ul', [
          '<strong>Очки</strong>: близорукость, при которой нечётко видно далёкое, исправляют очками с рассеивающими линзами, а дальнозоркость, при которой нечётко видно близкое, – очками с собирающими линзами.',
          '<strong>Фотоаппарат</strong>: собирающая линза собирает свет от предмета и создаёт изображение внутри камеры.',
          '<strong>Микроскоп</strong>: собирающие линзы позволяют рассматривать очень маленькие предметы в увеличенном виде.',
          '<strong>Хрусталик глаза</strong>: хрусталик в глазу работает как линза, собирая вошедший свет и создавая изображение на сетчатке в глубине глаза.',
        ]],

        ['h2', 'В игре'],
        ['p', 'В световой головоломке PRISM от A Driven линз нет. Свет идёт по клеткам прямо, а встретив такой элемент, как зеркало, полупрозрачное зеркало или призма, меняет направление, делится на два луча или разделяется на цвета по заданным правилам.'],
        ['p', 'Свет в игре не собирается в одну точку и не расходится. Собирать и рассеивать свет умеют только настоящие линзы, о которых рассказано на этой странице. Как в игре поворачивает свет, видно на странице <a href="/ru/learn/reflection/">«Отражение света»</a>, а элемент-призму можно увидеть на странице <a href="/ru/learn/dispersion/">«Дисперсия света»</a>. Попробуйте также <a href="/ru/daily/">головоломку дня</a>.'],
      ],
      check: [
        {
          q: 'Чем отличаются собирающая и рассеивающая линзы по форме и по действию на свет?',
          a: 'Собирающая линза в середине толще, чем по краям, и собирает падающий параллельно свет в одну точку (фокус). Рассеивающая линза в середине тоньше, чем по краям, и рассеивает свет.',
        },
        {
          q: 'Почему линза может собирать или рассеивать свет?',
          a: 'Потому что свет преломляется на изогнутых поверхностях линзы. Направление света меняется и когда он входит из воздуха в линзу, и когда выходит из неё, а форма линзы определяет, соберётся свет или разойдётся.',
        },
        {
          q: 'Почему нужно соблюдать осторожность, когда лупой направляют солнечный свет на бумагу?',
          a: 'Когда собирающая линза собирает солнечный свет в одну точку, эта точка становится очень яркой и горячей, может поджечь бумагу или ткань и обжечь кожу. Если смотреть на Солнце прямо через лупу, глаза тоже могут сильно пострадать, поэтому нужно работать вместе со взрослым и никогда не смотреть на Солнце через линзу.',
        },
        {
          q: 'Очки с какими линзами носят близорукие и дальнозоркие люди?',
          a: 'Близорукие носят очки с рассеивающими линзами, а дальнозоркие – с собирающими.',
        },
      ],
      differs: [
        'В игре нет элемента-линзы. Собирать свет в одну точку или рассеивать его в игре нельзя.',
        'Свет в игре идёт по клеткам прямо, только в четырёх направлениях. Направление меняется по заданным правилам лишь на таких элементах, как зеркало, полупрозрачное зеркало и призма; плавного искривления и сбора света, как в линзе, нет.',
        'Свет в игре идёт только по линиям, соединяющим клетки; расчёта, который собирал бы в одну точку широкий расходящийся пучок, нет.',
        'На этой странице словами объяснено, почему линзы собирают и рассеивают свет. Формула линзы, определяющая положение и увеличение изображения, здесь не рассматривается.',
      ],
    },
  },
};
