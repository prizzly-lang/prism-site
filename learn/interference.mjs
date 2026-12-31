/**
 * 개념 페이지 20 「빛의 간섭」(`/learn/interference/`). 2026-12-31 작성.
 * ko·en을 쓰고 검수한 뒤 나머지 13개 언어를 더한다. 모든 언어의 블록 수와 순서는 같다.
 * 게임에 없는 현상이라 `chapter: null`이고, 본문에서도 게임에는 간섭이 없다고 밝힌다.
 *
 * ## 물리와 계산
 * - 비누막(굴절률 1.33)을 수직에 가깝게 볼 때 반사된 빛의 세기는 sin²(2π·1.33·두께/파장)에 비례한다.
 *   공기 → 막 앞면의 반사에서만 마루와 골이 뒤바뀌므로, 두께가 0에 가까우면 모든 색이 약해져 어둡다.
 * - 처음 가장 밝은 두께 = 파장 ÷ (4 × 1.33): 파랑 450nm → 85nm, 초록 530nm → 100nm, 빨강 650nm → 122nm.
 *   그다음 어두운 두께 = 파장 ÷ (2 × 1.33): 169nm, 199nm, 244nm.
 * - 머리카락 굵기 약 0.07mm(7만 nm).
 * - 영: 1801년 강연에서 얇은 막의 색을 간섭으로 설명, 1803년 햇빛을 가는 종이로 나눈 실험.
 * - 그림 `img/learn/wave-interference-*.svg`, `soap-film-*.svg`(tools/learn-diagrams.mjs 15, 16번).
 *   비누막의 색 띠는 위 식과 CIE 등색 함수로 계산한 색이다.
 *
 * ## 교육과정
 * - 우리나라는 성취기준 번호를 확인하지 못해 「초·중학교 빛 단원을 넘어서는 심화」로만 적는다.
 * - 영국 KS3 Observed waves(물결의 중첩), NGSS HS-PS4-3(간섭을 예로 든 파동 모형).
 *
 * ## 2026-12-31 검수 반영
 * - 색이 보이는 막은 두께 100~800nm이므로 머리카락(7만 nm)보다 수십~수백 배 얇다.
 * - 그림의 두 반사광은 빛의 색으로 오해하지 않게 검정 실선과 점선으로 그린다.
 *
 * ## 다른 페이지와 겹치지 않게
 * - CD의 색(회절 격자)은 spectroscopy, 무지개는 rainbow, 간섭계는 beam-splitter에 있어 링크만 한다.
 */
export default {
  slug: 'interference',
  order: 20,
  chapter: null,
  date: '2026-12-31',
  updated: '2026-12-31',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant', 'th', 'es', 'fr', 'it', 'pt-BR', 'id', 'de', 'vi', 'tr', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 간섭',
      seoTitle: '빛의 간섭이란? 비눗방울이 알록달록한 까닭과 비누막 실험 | PRISM',
      subtitle: '컵과 비눗물로 하는 실험 · 심화',
      desc: '투명한 비눗물이 왜 알록달록하게 보일까요? 컵 입구에 비누막을 만들어 색 띠가 움직이는 모습을 보고, 빛이 겹쳐 밝아지거나 어두워지는 간섭을 알아봅니다. 기름막과 안경의 반사 방지 코팅도 살펴봅니다.',
      definition: '빛의 간섭은 둘 이상의 빛이 겹칠 때, 파동의 마루와 마루가 만나는 곳은 더 밝아지고 마루와 골이 만나는 곳은 어두워지는 현상입니다. 비눗방울의 색은 얇은 비누막의 앞면과 뒷면에서 반사된 빛이 간섭해서 생깁니다.',
      level: '초등 고학년부터 중학생(두께 계산은 중학생 이상)',
      minutes: '30분',
      materials: '입구 지름이 6~8cm인 컵(안쪽이 어두운 색이면 좋고, 밝은 컵이면 안에 검은 종이를 넣습니다), 컵 입구보다 넓고 오목한 접시, 물 한 컵, 주방 세제 2큰술, 설탕 1작은술, 흰 종이, 전등이나 밝은 창문, 빨강 셀로판지, 닦을 수건.',
      curriculum: '우리나라 초·중학교 빛 단원을 넘어서는 심화 활동입니다. 영국(잉글랜드)에서는 KS3 과학(만 11~14세)에서 물결이 겹쳐 커지거나 사라지는 것을 배우고, 미국 NGSS에서는 고등학교 HS-PS4-3이 빛의 파동 모형과 입자 모형을 견주면서 간섭을 예로 듭니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '비눗방울은 떠다니고 금방 터져서 자세히 보기 어렵습니다. 그래서 컵 입구에 납작한 비누막을 만들어 놓고 천천히 살펴봅니다.'],
        ['h3', '1. 비누막의 색 띠 보기'],
        ['ol', [
          '접시에 물 한 컵, 주방 세제 2큰술, 설탕 1작은술을 넣고 거품이 많이 나지 않게 살살 젓습니다. 설탕은 막이 조금 더 오래 가게 합니다.',
          '컵을 거꾸로 들어 입구를 비눗물에 담갔다가 천천히 들어 올립니다. 입구에 얇은 막이 생깁니다.',
          '컵을 옆으로 눕혀 막을 똑바로 세웁니다. 전등을 비춘 흰 종이나 밝은 창문이 막에 비치도록 각도를 맞춥니다.',
          '1분쯤 가만히 두고 봅니다. 색이 어떤 모양으로 늘어서는지, 어느 쪽으로 움직이는지, 터지기 직전 맨 위가 어떻게 보이는지 적습니다. 막이 일찍 터지면 다시 만듭니다.',
        ]],
        ['p', '처음에는 색이 소용돌이치다가 차츰 가로로 누운 색 띠가 됩니다. 비눗물이 아래로 흘러내려 막이 위쪽은 얇고 아래쪽은 두꺼워지기 때문입니다. 막이 점점 얇아지면서 색 띠는 아래로 내려갑니다. 오래 버틴 막에서는 맨 위가 색을 잃고 검게 보이는데, 이것은 구멍이 아니라 막이 아주 얇아진 곳입니다.'],
        ['h3', '2. 빨간 셀로판지로 보기'],
        ['ol', [
          '비누막을 새로 만들어 똑같이 세우고, 가로 색 띠가 생길 때까지 기다립니다.',
          '빨강 셀로판지를 두 겹으로 접어 눈앞에 대고 색 띠를 봅니다.',
          '셀로판지를 댔을 때와 뗐을 때 띠의 색과 수가 어떻게 다른지 견주어 봅니다.',
        ]],
        ['p', '셀로판지를 대면 여러 색이 사라지고 붉은 띠와 어두운 띠가 번갈아 나타납니다. 빨간빛만 골라 보면, 막의 두께에 따라 빛이 밝아졌다 어두워졌다 되풀이된다는 것이 드러납니다.'],
        ['note', '<strong>안전</strong>: 막에 비친 해나 셀로판지 너머의 해를 보지 않습니다. 비눗물이 눈에 들어가면 바로 물로 씻고, 마시지 않습니다. 바닥에 흘린 비눗물은 미끄러우니 곧바로 닦습니다. 유리컵보다 플라스틱 컵이 안전합니다.'],
        ['h2', '빛이 겹치면 무슨 일이 생길까'],
        ['p', '빛은 파동의 성질을 지닙니다. 물결처럼 높은 곳인 <strong>마루</strong>와 낮은 곳인 <strong>골</strong>이 되풀이되고, 마루에서 다음 마루까지의 거리를 <strong>파장</strong>이라고 합니다. 두 파동이 겹치면 높낮이가 더해집니다.'],
        ['img', { src: '/img/learn/wave-interference-ko.svg', alt: '그림: 왼쪽에서는 마루와 골의 자리가 같은 두 파동이 겹쳐 높이가 두 배인 파동이 되고 빛이 밝아진다. 오른쪽에서는 한 파동의 마루와 다른 파동의 골이 만나 높이가 0인 평평한 선이 되고 어두워진다.', w: 640, h: 400 }],
        ['p', '마루와 마루가 만나 빛이 세지는 것을 <strong>보강 간섭</strong>, 마루와 골이 만나 빛이 약해지는 것을 <strong>상쇄 간섭</strong>이라고 합니다.'],
        ['h3', '비누막에서는 두 빛이 겹친다'],
        ['p', '비누막에 닿은 빛은 일부가 막의 앞면에서 <a href="/learn/reflection/">반사</a>됩니다. 막 속으로 들어간 빛도 일부가 뒷면에서 반사되어 앞으로 나옵니다. 뒷면에서 온 빛은 막 속을 왕복한 만큼 더 먼 길을 옵니다. 이 차이가 두 빛의 마루가 만날지, 마루와 골이 만날지를 정합니다.'],
        ['img', { src: '/img/learn/soap-film-ko.svg', alt: '그림: 왼쪽은 위가 얇고 아래가 두꺼운 비누막을 옆에서 본 모습이다. 들어온 빛의 일부는 앞면에서 반사되고, 일부는 막 속으로 꺾여 들어가 뒷면에서 반사된 뒤 앞으로 나와 두 빛이 나란히 나아간다. 오른쪽은 막을 마주 본 색 띠다. 흰빛에서는 맨 위가 검고 아래로 갈수록 여러 색의 띠가 이어지며, 빨간빛만 볼 때는 어두운 띠와 빨간 띠가 번갈아 나타난다. 막의 두께는 크게 부풀려 그렸다.', w: 640, h: 420 }],
        ['p', '흰빛에는 여러 색이 섞여 있고 색마다 파장이 다릅니다. 그래서 어떤 두께에서는 파란빛이 세지고, 다른 두께에서는 빨간빛이 세집니다. 막의 두께가 자리마다 다르니 색도 자리마다 달라집니다. 비눗물에 물감이 든 것이 아닙니다.'],
        ['table', [
          ['빛의 색', '공기 속 파장', '처음으로 가장 밝은 막의 두께', '그다음 어두워지는 막의 두께'],
          ['파랑', '약 450nm', '약 85nm', '약 170nm'],
          ['초록', '약 530nm', '약 100nm', '약 200nm'],
          ['빨강', '약 650nm', '약 120nm', '약 245nm'],
        ]],
        ['p', '1nm(나노미터)는 1mm의 100만분의 1입니다. 머리카락의 굵기가 약 7만 nm이니, 색이 보이는 막은 머리카락보다 수십 배에서 수백 배 얇습니다. 표는 막을 똑바로 마주 볼 때의 값이고, 비스듬히 보면 같은 두께라도 색이 달라집니다.'],
        ['h3', '아주 얇은 막은 왜 검게 보일까'],
        ['p', '막이 아주 얇으면 왕복하는 거리가 거의 없으니 두 빛이 나란히 겹쳐 밝을 것 같습니다. 그런데 공기에서 비눗물을 만나 앞면에서 반사된 빛은 마루와 골이 뒤바뀌고, 뒷면에서 반사된 빛은 뒤바뀌지 않습니다. 그래서 아주 얇은 막에서는 모든 색의 마루와 골이 만나 반사광이 거의 사라집니다. 사라진 만큼의 빛은 없어지지 않고 막을 지나갑니다.'],
        ['h2', '무지개의 색과 무엇이 다를까'],
        ['p', '<a href="/learn/rainbow/">무지개</a>와 프리즘의 색은 빛이 꺾이는 정도가 색마다 달라 갈라진 것입니다(<a href="/learn/dispersion/">빛의 분산</a>). 비누막의 색은 겹친 빛 가운데 어떤 색은 세지고 어떤 색은 약해져 남은 색입니다. 그래서 비누막에는 무지개에 없는 자홍색도 나타납니다.'],
        ['h3', '손전등 두 개로는 왜 무늬가 안 보일까'],
        ['p', '손전등 두 개를 한곳에 비추면 그냥 더 밝아집니다. 서로 다른 전등에서 나온 빛은 마루와 골의 자리가 제멋대로 아주 빠르게 바뀌어, 밝고 어두운 무늬가 눈에 보일 만큼 머물지 않기 때문입니다. 비누막에서는 한 빛이 둘로 나뉘었다가 다시 만나므로 마루와 골의 자리가 일정하게 맞습니다. 색이 다른 손전등을 겹쳐 보는 실험은 <a href="/learn/light-mixing/">빛의 합성</a>에 있습니다.'],
        ['h2', '간섭을 어떻게 알아냈을까'],
        ['p', '뉴턴은 얇은 막의 색을 꼼꼼히 재어 두께와 색이 이어져 있음을 알아냈습니다. 1801년 영국의 토머스 영은 빛을 파동으로 보고, 얇은 막의 색을 두 면에서 반사된 빛의 간섭으로 설명했습니다. 영은 가는 햇빛 줄기를 둘로 나누었다가 겹쳐 밝고 어두운 줄무늬가 생기는 것도 보였습니다. 간섭은 빛이 파동의 성질을 지닌다는 중요한 증거가 되었습니다.'],
        ['h2', '생활 속의 간섭'],
        ['ul', [
          '<strong>젖은 길의 기름막</strong>: 물 위에 얇게 퍼진 기름의 윗면과 아랫면에서 반사된 빛이 간섭해 알록달록한 무늬가 보입니다.',
          '<strong>안경과 카메라 렌즈의 반사 방지 코팅</strong>: 얇은 막의 두 면에서 반사된 빛이 서로 약해지도록 두께를 맞춥니다. 모든 색을 똑같이 없애지는 못해서 렌즈에 초록빛이나 보랏빛이 옅게 남기도 합니다.',
          '<strong>모르포나비의 파란 날개</strong>: 날개 비늘에는 아주 작은 층이 겹겹이 있습니다. 층마다 반사된 빛 가운데 파란빛이 서로 세져 밝은 파랑으로 보입니다.',
          '<strong>간섭계</strong>: 빛을 둘로 나눴다가 합쳐 아주 작은 길이 차이를 잽니다. 빛을 나누는 데는 <a href="/learn/beam-splitter/">반투명 거울</a>을 씁니다.',
          '<strong>소음을 줄이는 헤드폰</strong>: 소리도 파동이라 간섭합니다. 바깥 소음과 마루와 골이 반대인 소리를 내어 소음을 약하게 만듭니다.',
        ]],
        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 간섭이 없습니다. 두 빛이 같은 칸에서 엇갈려도 서로 아무 영향을 주지 않고 가던 길을 갑니다. 실제 빛도 엇갈려 지나간 뒤에는 저마다 원래대로 나아갑니다. 간섭은 빛이 겹쳐 있는 자리에서만 나타납니다. <a href="/daily/">오늘의 빛 퍼즐</a>을 풀 때 빛이 엇갈리는 빈칸이 있으면, 지나간 뒤의 두 빛이 그대로인지 살펴보세요.'],
      ],
      check: [
        { q: '빛의 간섭이란 무엇일까요?', a: '둘 이상의 빛이 겹칠 때 마루와 마루가 만나는 곳은 더 밝아지고, 마루와 골이 만나는 곳은 어두워지는 현상입니다.' },
        { q: '투명한 비눗물로 만든 비눗방울이 왜 알록달록할까요?', a: '막의 앞면과 뒷면에서 반사된 빛이 겹쳐 간섭하기 때문입니다. 막의 두께와 보는 각도에 따라 세지는 색과 약해지는 색이 달라집니다.' },
        { q: '비누막의 맨 위가 터지기 전에 검게 보이는 까닭은 무엇일까요?', a: '막이 아주 얇아져, 앞면에서 마루와 골이 뒤바뀌어 반사된 빛과 뒷면에서 반사된 빛이 서로 약하게 만들기 때문입니다. 빛은 없어지지 않고 막을 지나갑니다.' },
        { q: '손전등 두 개를 겹쳐 비추면 왜 간섭 무늬가 보이지 않을까요?', a: '서로 다른 전등에서 나온 빛은 마루와 골의 자리가 아주 빠르게 제멋대로 바뀌어, 무늬가 한자리에 머물지 않기 때문입니다.' },
      ],
      differs: [
        '게임에서는 두 빛이 만나도 밝아지거나 어두워지지 않습니다. 색은 결정에 함께 닿은 빛끼리만 더해집니다.',
        '실제 간섭 무늬는 보통 아주 촘촘하거나 아주 얇은 막에서 생겨, 게임의 판만 한 크기에서 저절로 눈에 띄는 일은 드뭅니다.',
        '비누막 그림은 막의 두께와 두 면이 벌어진 정도를 아주 크게 부풀려 그렸고(실제 막의 두 면은 거의 나란합니다), 뒷면을 지나 밖으로 나간 빛은 그리지 않았습니다. 색 띠는 막을 똑바로 마주 볼 때의 색을 계산한 것이라 실제 막에서는 다르게 보일 수 있습니다.',
      ],
    },
    en: {
      title: 'Interference of light',
      seoTitle: 'Interference of Light: Why Soap Bubbles Are Colorful | PRISM',
      subtitle: 'An experiment with a cup and soapy water · going further',
      desc: 'Why does clear soapy water look so colorful in a bubble? Make a soap film on a cup, watch its bands of color move, and learn how overlapping light grows brighter or darker. Then find interference in oil films and lens coatings.',
      definition: 'Interference of light is what happens when two or more light waves overlap: where crest meets crest the light gets brighter, and where crest meets trough it gets darker. The colors of a soap bubble come from interference between light reflected from the front and the back of its thin film.',
      level: 'Upper elementary through middle school (film thickness suits middle school and up)',
      minutes: '30 minutes',
      materials: 'A cup with a mouth 6 to 8 cm (about 3 in) wide, dark inside if possible (or put black paper inside a light one), a shallow bowl or deep plate wider than the cup, a cup of water, 2 tablespoons of dish soap, 1 teaspoon of sugar, white paper, a lamp or a bright window, red cellophane and a towel for spills.',
      curriculum: 'In England, KS3 science (ages 11 to 14) covers how water waves add or cancel when they meet. In the United States, the high school standard NGSS HS-PS4-3 compares the wave and particle models of light and gives interference as one example. In Korea this page goes beyond the elementary and middle school units on light.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'Soap bubbles drift about and pop too soon for a close look. So make a flat soap film across the mouth of a cup and take your time.'],
        ['h3', '1. Watch the color bands in a soap film'],
        ['ol', [
          'Put a cup of water, 2 tablespoons of dish soap and 1 teaspoon of sugar in the bowl or deep plate and stir gently, without making much foam. The sugar helps the film last a little longer.',
          'Turn the cup upside down, dip its mouth into the soapy water and lift it slowly. A thin film forms across the mouth.',
          'Lay the cup on its side so that the film stands upright. Adjust the angle until you see a lamp-lit sheet of white paper or a bright window reflected in the film.',
          'Keep it still and watch for about a minute. Write down how the colors line up, which way they move, and what the very top looks like just before the film pops. If it pops early, make another one.',
        ]],
        ['p', 'At first the colors swirl, and then they settle into horizontal bands. Soapy water drains downward, so the film becomes thin at the top and thick at the bottom. As the film keeps getting thinner, the bands move down. In a film that lasts long enough, the very top loses its color and looks black. That is not a hole. It is where the film has become extremely thin.'],
        ['h3', '2. Look through red cellophane'],
        ['ol', [
          'Make a new soap film, stand it up the same way and wait for the horizontal bands.',
          'Fold the red cellophane double, hold it in front of your eyes and look at the bands.',
          'Compare the colors and the number of bands with and without the cellophane.',
        ]],
        ['p', 'Through the cellophane the many colors disappear, and red bands and dark bands take turns. Picking out only the red light shows that it gets brighter and darker again and again as the thickness of the film changes.'],
        ['note', '<strong>Safety</strong>: do not look at the Sun reflected in the film or through the cellophane. If soapy water gets in your eyes, rinse them with water right away, and do not drink it. Spilled soapy water is slippery, so wipe it up at once. A plastic cup is safer than a glass one.'],
        ['h2', 'What happens when light overlaps?'],
        ['p', 'Light behaves like a wave. As in ripples on water, high points called <strong>crests</strong> and low points called <strong>troughs</strong> repeat, and the distance from one crest to the next is the <strong>wavelength</strong>. When two waves overlap, their heights add together.'],
        ['img', { src: '/img/learn/wave-interference-en.svg', alt: 'Diagram: On the left, two waves whose crests and troughs line up overlap to make a wave twice as tall, and the light is bright. On the right, the crests of one wave meet the troughs of the other and make a flat line of zero height, which is darkness.', w: 640, h: 400 }],
        ['p', 'When crest meets crest and the light grows stronger, it is called <strong>constructive interference</strong>. When crest meets trough and the light grows weaker, it is called <strong>destructive interference</strong>.'],
        ['h3', 'Two beams overlap in a soap film'],
        ['p', 'Part of the light that reaches a soap film is <a href="/en/learn/reflection/">reflected</a> from its front surface. Part of the light that enters the film is reflected from the back surface and comes out at the front too. The light from the back has gone through the film and returned, so it has traveled farther. This difference decides whether the crests of the two beams meet, or a crest meets a trough.'],
        ['img', { src: '/img/learn/soap-film-en.svg', alt: 'Diagram: The left side shows a soap film from the side, thin at the top and thick at the bottom. Part of the incoming light reflects from the front surface. Part bends into the film, reflects from the back surface and comes out at the front, so the two beams travel side by side. The right side shows the color bands seen from the front. In white light the very top is black and bands of many colors follow below it. In red light only, dark bands and red bands take turns. The film thickness is greatly exaggerated.', w: 640, h: 420 }],
        ['p', 'White light is a mixture of many colors, and each color has its own wavelength. So blue light is strengthened at one thickness and red light at another. The film has a different thickness from place to place, so the color changes from place to place too. There is no dye in the soapy water.'],
        ['table', [
          ['Color of light', 'Wavelength in air', 'Thinnest film that looks brightest', 'Next thickness that looks dark'],
          ['Blue', 'about 450 nm', 'about 85 nm', 'about 170 nm'],
          ['Green', 'about 530 nm', 'about 100 nm', 'about 200 nm'],
          ['Red', 'about 650 nm', 'about 120 nm', 'about 245 nm'],
        ]],
        ['p', 'One nanometer (nm) is one millionth of a millimeter. A human hair is about 70,000 nm thick, so a film that shows colors is tens to hundreds of times thinner than a hair. The values in the table are for looking straight at the film. At a slant, the same thickness shows a different color.'],
        ['h3', 'Why does a very thin film look black?'],
        ['p', 'In an extremely thin film there is almost no extra distance to travel, so you might expect the two beams to line up and look bright. But when light in air reflects from the front of the soapy water, its crests and troughs are swapped, and when it reflects from the back surface they are not. So in a very thin film, crest meets trough for every color and almost no light is reflected. The missing light is not destroyed. It passes through the film.'],
        ['h2', 'How is this different from a rainbow?'],
        ['p', 'The colors of a <a href="/en/learn/rainbow/">rainbow</a> or a prism separate because each color bends by a different amount (<a href="/en/learn/dispersion/">dispersion</a>). The colors of a soap film are what is left when some colors in the overlapping light grow stronger and others grow weaker. That is why a soap film can show magenta, a color you will not find in a rainbow.'],
        ['h3', 'Why do two flashlights make no pattern?'],
        ['p', 'Shine two flashlights (torches) on the same spot and it simply gets brighter. In light from two separate lamps, the positions of the crests and troughs shift at random and extremely quickly, so no pattern of bright and dark stays long enough to see. In a soap film, one beam is divided in two and meets itself again, so the crests and troughs keep a steady relationship. For an experiment that overlaps flashlights of different colors, see <a href="/en/learn/light-mixing/">mixing colors of light</a>.'],
        ['h2', 'How was interference discovered?'],
        ['p', 'Isaac Newton carefully measured the colors of thin films and found that color is linked to thickness. In 1801 the English scientist Thomas Young treated light as a wave and explained these colors as interference between light reflected from the two surfaces. He also divided a narrow beam of sunlight in two, let the parts overlap and showed that bright and dark stripes appear. Interference became important evidence that light behaves like a wave.'],
        ['h2', 'Interference in daily life'],
        ['ul', [
          '<strong>Oil on a wet road</strong>: light reflected from the top and the bottom of a thin layer of oil on water interferes and makes colorful patterns.',
          '<strong>Anti-reflection coatings on glasses and camera lenses</strong>: the thickness of a thin layer is chosen so that light reflected from its two surfaces weakens itself. It cannot remove every color equally, so a faint green or purple tint often remains.',
          '<strong>The blue wings of morpho butterflies</strong>: the scales on the wings have many tiny layers. Among the light reflected from each layer, blue light is strengthened, so the wings look bright blue.',
          '<strong>Interferometers</strong>: these divide light in two and bring it together again to measure tiny differences in length. A <a href="/en/learn/beam-splitter/">beam splitter</a> divides the light.',
          '<strong>Noise-canceling headphones</strong>: sound is a wave too, so it also interferes. The headphones make a sound whose crests and troughs are opposite to those of the noise outside, which weakens the noise.',
        ]],
        ['h2', 'A scene in the game'],
        ['p', 'There is no interference in PRISM, the light puzzle by A Driven. Even when two beams cross in the same square, they do not affect each other and carry on along their paths. Real beams also carry on unchanged after they cross. Interference appears only where the light overlaps. If beams cross in an empty square of <a href="/en/daily/">today’s light puzzles</a>, check that both are unchanged on the other side.'],
      ],
      check: [
        { q: 'What is interference of light?', a: 'It is what happens when two or more light waves overlap. Where crest meets crest the light gets brighter, and where crest meets trough it gets darker.' },
        { q: 'Why is a soap bubble colorful when soapy water is clear?', a: 'Light reflected from the front and the back of the film overlaps and interferes. Which colors grow stronger or weaker depends on the thickness of the film and the angle you look from.' },
        { q: 'Why does the top of a soap film look black before it pops?', a: 'The film there is extremely thin. Light reflected from the front has its crests and troughs swapped, so it cancels the light reflected from the back. The light is not destroyed. It passes through the film.' },
        { q: 'Why do two flashlights not make an interference pattern?', a: 'In light from two separate lamps, the positions of the crests and troughs shift at random and extremely quickly, so the pattern never stays in one place.' },
      ],
      differs: [
        'In the game, light does not get brighter or darker where two beams meet. Colors add together only when beams reach the same crystal.',
        'Real interference patterns are usually very finely spaced or appear in very thin films, so you would rarely notice one by chance at the size of a game board.',
        'The soap film diagram greatly exaggerates the thickness of the film and the slant between its two surfaces, which are almost parallel in a real film. It also leaves out the light that passes out through the back. The color bands were calculated for looking straight at the film, so a real film can look different.',
      ],
    },
    'ja': {
      "title": "光の干渉",
      "seoTitle": "光の干渉とは？シャボン玉がカラフルに見えるわけとせっけん膜の実験 | PRISM",
      "subtitle": "コップとせっけん液の実験 · 発展",
      "desc": "透明なせっけん液が、シャボン玉になるとカラフルに見えるのはなぜでしょう。コップの口にせっけん膜を張って色の帯が動くようすを観察し、重なった光が明るくなったり暗くなったりするしくみを学びます。油の膜やレンズのコーティングで起こる干渉も紹介します。",
      "definition": "光の干渉とは、2つ以上の光の波が重なったとき、山と山が重なるところでは明るくなり、山と谷が重なるところでは暗くなる現象です。シャボン玉の色は、うすい膜の表の面と裏の面で反射した光が干渉して生まれます。",
      "level": "小学校高学年〜中学生（膜の厚さの話は中学生以上向け）",
      "minutes": "30分",
      "materials": "口の直径が6〜8cmのコップ（内側が暗い色のものがよく、明るい色なら中に黒い紙を入れます）、コップの口より広い浅めのボウルか深皿、水コップ1杯、台所用洗剤大さじ2、砂糖小さじ1、白い紙、電灯または明るい窓、赤いセロハン、こぼれたときにふくタオル。",
      "curriculum": "イギリス（イングランド）では、KS3（11〜14歳）の理科で、水の波が出会うと強め合ったり打ち消し合ったりすることを学びます。アメリカのNGSSでは、高校のHS-PS4-3で光の波のモデルと粒子のモデルをくらべ、その例の1つとして干渉をあげています。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "シャボン玉はふわふわ動き、すぐに割れてしまうので、じっくり見るのはむずかしいものです。そこで、コップの口に平らなせっけん膜を張って、ゆっくり観察します。"
        ],
        [
          "h3",
          "1. せっけん膜の色の帯を見る"
        ],
        [
          "ol",
          [
            "ボウルか深皿に水コップ1杯、台所用洗剤大さじ2、砂糖小さじ1を入れ、あまり泡立てないようにそっとまぜます。砂糖を入れると、膜が少し長もちします。",
            "コップをさかさまにして口をせっけん液につけ、ゆっくり持ち上げます。口にうすい膜が張ります。",
            "コップを横にたおして、膜がまっすぐ立つようにします。電灯で照らした白い紙や明るい窓が膜に映って見えるように、角度を調整します。",
            "動かさずに1分ほど観察します。色がどのように並ぶか、どちらへ動くか、割れる直前にいちばん上がどう見えるかを書きとめます。早く割れてしまったら、もう一度作ります。"
          ]
        ],
        [
          "p",
          "はじめは色がうずをまきますが、やがて横向きの帯に落ち着きます。せっけん液が下へ流れるので、膜は上がうすく、下が厚くなるからです。膜がどんどんうすくなるにつれて、帯は下へ動きます。長くもった膜では、いちばん上の色が消えて黒く見えます。これは穴ではなく、膜がきわめてうすくなったところです。"
        ],
        [
          "h3",
          "2. 赤いセロハンを通して見る"
        ],
        [
          "ol",
          [
            "新しいせっけん膜を作り、同じように立てて、横向きの帯ができるまで待ちます。",
            "赤いセロハンを二つ折りにして目の前に持ち、帯を見ます。",
            "セロハンがあるときとないときで、帯の色と数をくらべます。"
          ]
        ],
        [
          "p",
          "セロハンを通すと、いろいろな色が消えて、赤い帯と暗い帯が交互に並びます。赤い光だけを取り出して見ると、膜の厚さが変わるにつれて、光が明るくなったり暗くなったりをくり返していることがわかります。"
        ],
        [
          "note",
          "<strong>安全</strong>：膜に映った太陽を見てはいけません。セロハンを通して太陽を見てもいけません。せっけん液が目に入ったら、すぐに水で洗い流します。せっけん液を飲んではいけません。こぼれたせっけん液はすべりやすいので、すぐにふき取ります。ガラスのコップよりプラスチックのコップのほうが安全です。"
        ],
        [
          "h2",
          "光が重なると何が起こるのか"
        ],
        [
          "p",
          "光には波の性質があります。水面の波と同じように、高いところの<strong>山</strong>と低いところの<strong>谷</strong>がくり返され、山から次の山までの距離を<strong>波長</strong>といいます。2つの波が重なると、それぞれの高さが足し合わされます。"
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-ja.svg",
            "alt": "図：左側では、山と谷の位置がそろった2つの波が重なり、高さが2倍の波になって、光が明るくなります。右側では、一方の波の山ともう一方の波の谷が重なり、高さが0の平らな線になって、暗くなります。",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "山と山が重なって光が強くなることを<strong>強め合う干渉</strong>、山と谷が重なって光が弱くなることを<strong>弱め合う干渉</strong>といいます。"
        ],
        [
          "h3",
          "せっけん膜では2つの光が重なる"
        ],
        [
          "p",
          "せっけん膜に当たった光の一部は、表の面で<a href=\"/ja/learn/reflection/\">反射</a>します。膜の中に入った光も、一部が裏の面で反射して表側に出てきます。裏の面からもどってきた光は、膜の中を往復した分だけ長い道のりを進んでいます。この差によって、2つの光の山と山が重なるか、山と谷が重なるかが決まります。"
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-ja.svg",
            "alt": "図：左側は、上がうすく下が厚いせっけん膜を横から見たところです。入ってくる光の一部は表の面で反射します。一部は曲がって膜の中に入り、裏の面で反射して表側に出てくるので、2つの光は並んで進みます。右側は、正面から見た色の帯です。白い光では、いちばん上が黒く、その下にいろいろな色の帯が続きます。赤い光だけのときは、暗い帯と赤い帯が交互に並びます。膜の厚さは大きく誇張してかいています。",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "白い光にはいろいろな色の光がまざっていて、波長は色ごとにちがいます。そのため、ある厚さでは青い光が強くなり、別の厚さでは赤い光が強くなります。膜の厚さは場所によってちがうので、色も場所によって変わります。せっけん液に色がついているわけではありません。"
        ],
        [
          "table",
          [
            [
              "光の色",
              "空気中の波長",
              "いちばん明るく見える最もうすい膜の厚さ",
              "次に暗く見える膜の厚さ"
            ],
            [
              "青",
              "約450nm",
              "約85nm",
              "約170nm"
            ],
            [
              "緑",
              "約530nm",
              "約100nm",
              "約200nm"
            ],
            [
              "赤",
              "約650nm",
              "約120nm",
              "約245nm"
            ]
          ]
        ],
        [
          "p",
          "1nm（ナノメートル）は1mmの100万分の1です。かみの毛の太さは約7万nmなので、色が見える膜の厚さは、かみの毛の太さの数十分の1から数百分の1しかありません。表の値は、膜を正面から見たときのものです。ななめから見ると、同じ厚さでもちがう色に見えます。"
        ],
        [
          "h3",
          "とてもうすい膜が黒く見えるのはなぜか"
        ],
        [
          "p",
          "膜がきわめてうすければ、余分に進む距離はほとんどないので、2つの光の山がそろって明るく見えそうです。ところが、空気中の光がせっけん液の表の面で反射するときは山と谷が入れかわり、裏の面で反射するときは入れかわりません。そのため、とてもうすい膜では、どの色でも山と谷が重なり、反射する光がほとんどなくなります。その分の光は消えてしまったのではなく、膜を通りぬけています。"
        ],
        [
          "h2",
          "虹の色とは何がちがうのか"
        ],
        [
          "p",
          "<a href=\"/ja/learn/rainbow/\">虹</a>やプリズムの色は、光の曲がり方が色ごとにちがうために分かれたものです（<a href=\"/ja/learn/dispersion/\">光の分散</a>）。せっけん膜の色は、重なった光のうち、ある色が強くなり、別の色が弱くなって残ったものです。だから、せっけん膜には虹にはないマゼンタ（赤むらさき）も現れます。"
        ],
        [
          "h3",
          "懐中電灯2本では、なぜもようができないのか"
        ],
        [
          "p",
          "懐中電灯2本で同じ場所を照らすと、ただ明るくなるだけです。別々の電灯から出た光では、山と谷の位置がきわめて速く不規則に変わるため、明暗のもようは目に見えるほど長くはとどまりません。せっけん膜では、1つの光が2つに分かれてからまた出会うので、山と谷の位置の関係が一定に保たれます。色のちがう懐中電灯の光を重ねる実験は、<a href=\"/ja/learn/light-mixing/\">光の混色</a>にあります。"
        ],
        [
          "h2",
          "干渉はどうやって見つかったのか"
        ],
        [
          "p",
          "アイザック・ニュートンは、うすい膜の色をくわしく測定し、色が厚さと結びついていることを見つけました。1801年、イギリスの科学者トマス・ヤングは光を波と考え、この色を、2つの面で反射した光の干渉として説明しました。ヤングは、細い太陽光を2つに分けてから重ねると、明るいしまと暗いしまが現れることも示しました。干渉は、光が波の性質をもつことを示す重要な証拠になりました。"
        ],
        [
          "h2",
          "くらしの中の干渉"
        ],
        [
          "ul",
          [
            "<strong>ぬれた道路の油</strong>：水の上にうすく広がった油の上の面と下の面で反射した光が干渉し、カラフルなもようを作ります。",
            "<strong>メガネやカメラのレンズの反射防止コーティング</strong>：うすい膜の2つの面で反射した光が弱め合うように、膜の厚さを決めています。すべての色を同じように消すことはできないので、うっすらと緑やむらさきの色が残ることがよくあります。",
            "<strong>モルフォチョウの青い羽</strong>：羽の鱗粉には、とても小さな層がいくつも重なっています。それぞれの層で反射した光のうち、青い光が強め合うので、羽はあざやかな青に見えます。",
            "<strong>干渉計</strong>：光を2つに分けてからまた合わせ、ごくわずかな長さのちがいをはかる装置です。光を分けるのには<a href=\"/ja/learn/beam-splitter/\">ハーフミラー</a>を使います。",
            "<strong>ノイズキャンセリングヘッドホン</strong>：音も波なので干渉します。外の騒音と山と谷が逆になった音を出して、騒音を弱めます。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMには、干渉はありません。2本の光が同じマスで交差しても、たがいに影響せず、そのまま自分の道を進みます。本物の光も、交差したあとは変わらずに進みます。干渉が現れるのは、光が重なっているところだけです。<a href=\"/ja/daily/\">今日のパズル</a>で、何も置かれていないマスで光が交差していたら、通りぬけたあとの2本の光がどちらも変わっていないことをたしかめてみてください。"
        ]
      ],
      "check": [
        {
          "q": "光の干渉とは何でしょう？",
          "a": "2つ以上の光の波が重なったときに起こる現象です。山と山が重なるところでは明るくなり、山と谷が重なるところでは暗くなります。"
        },
        {
          "q": "せっけん液は透明なのに、シャボン玉がカラフルなのはなぜでしょう？",
          "a": "膜の表の面と裏の面で反射した光が重なって干渉するからです。どの色が強くなり、どの色が弱くなるかは、膜の厚さと見る角度によって変わります。"
        },
        {
          "q": "割れる前のせっけん膜の上のほうが黒く見えるのはなぜでしょう？",
          "a": "そこの膜がきわめてうすいからです。表の面で反射した光は山と谷が入れかわるので、裏の面で反射した光と打ち消し合います。光は消えてしまったのではなく、膜を通りぬけています。"
        },
        {
          "q": "懐中電灯2本では干渉のもようが見えないのはなぜでしょう？",
          "a": "別々の電灯から出た光では、山と谷の位置がきわめて速く不規則に変わるので、もようが1か所にとどまらないからです。"
        }
      ],
      "differs": [
        "ゲームでは、2本の光が出会ったところで明るくなったり暗くなったりしません。色が足し合わされるのは、光が同じ結晶にとどいたときだけです。",
        "本物の干渉のもようは、ふつう、とても細かいか、とてもうすい膜に現れます。ゲームの盤面くらいの大きさで、たまたま目にとまることはめったにありません。",
        "せっけん膜の図では、膜の厚さと、2つの面のかたむきを大きく誇張しています。本物の膜では、2つの面はほとんど平行です。裏の面から外へ通りぬける光も省いています。色の帯は、膜を正面から見たときの色を計算したものなので、本物の膜ではちがって見えることがあります。"
      ]
    },
    'zh-Hans': {
      "title": "光的干涉",
      "seoTitle": "光的干涉是什么：肥皂泡为什么五颜六色 | PRISM",
      "subtitle": "杯子和肥皂水实验 · 拓展内容",
      "desc": "透明的肥皂水吹成泡泡，为什么会五颜六色？在杯口做一层肥皂膜，观察彩色条纹怎样移动，了解光叠加后为什么会变亮或变暗，再看看油膜和镜片镀膜中的干涉。",
      "definition": "光的干涉是两列或多列光波叠加时发生的现象：波峰遇到波峰的地方，光变亮；波峰遇到波谷的地方，光变暗。肥皂泡的颜色，来自薄膜前后两个表面反射的光之间的干涉。",
      "level": "小学高年级 · 初中（膜的厚度部分适合初中及以上）",
      "minutes": "30 分钟",
      "materials": "一个杯口直径 6～8 cm 的杯子（内壁最好是深色的，浅色杯子可以在里面放一张黑纸），一个比杯口宽的浅碗或深盘，一杯水，2 汤匙洗洁精，1 茶匙糖，白纸，一盏灯或一扇明亮的窗户，红色玻璃纸，一条用来擦干洒出液体的毛巾。",
      "curriculum": "在英国（英格兰），KS3（11～14 岁）科学课会讲到水波相遇时怎样增强或抵消。美国 NGSS 的高中标准 HS-PS4-3 比较光的波动模型和粒子模型，并把干涉作为其中一个例子。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "肥皂泡飘来飘去，很快就破，很难看仔细。所以我们在杯口做一层平平的肥皂膜，慢慢观察。"
        ],
        [
          "h3",
          "1. 观察肥皂膜上的彩色条纹"
        ],
        [
          "ol",
          [
            "在浅碗或深盘里倒入一杯水、2 汤匙洗洁精和 1 茶匙糖，轻轻搅拌，不要弄出太多泡沫。糖能让膜保持得稍久一些。",
            "把杯子倒过来，让杯口浸入肥皂水，再慢慢提起。杯口会形成一层薄膜。",
            "把杯子横着放倒，让膜竖直立起来。调整角度，直到能在膜上看到被灯照亮的白纸或明亮窗户的倒影。",
            "保持不动，观察约一分钟。记下颜色怎样排列、往哪个方向移动，以及膜快要破的时候最上端是什么样子。如果膜很早就破了，就再做一个。"
          ]
        ],
        [
          "p",
          "起初颜色会打着旋，随后渐渐变成水平的条纹。肥皂水往下流，所以膜上薄下厚。随着膜越来越薄，条纹会向下移动。如果膜保持得够久，最上端会失去颜色，看起来是黑的。那不是破洞，而是膜变得极薄的地方。"
        ],
        [
          "h3",
          "2. 透过红色玻璃纸看"
        ],
        [
          "ol",
          [
            "重新做一层肥皂膜，用同样的方法让它竖直立起来，等水平条纹出现。",
            "把红色玻璃纸对折成两层，举在眼前，观察条纹。",
            "比较用玻璃纸和不用玻璃纸时，条纹的颜色和数量有什么不同。"
          ]
        ],
        [
          "p",
          "透过玻璃纸看，各种颜色都不见了，只剩红条纹和暗条纹交替出现。只挑出红光来看，就能发现随着膜的厚度变化，光会一次又一次地变亮、变暗。"
        ],
        [
          "note",
          "<strong>安全</strong>：不要看膜上映出的太阳，也不要透过玻璃纸看太阳。肥皂水进入眼睛时，要马上用清水冲洗；不要喝肥皂水。洒出的肥皂水很滑，要立刻擦干。塑料杯比玻璃杯更安全。"
        ],
        [
          "h2",
          "光叠加时会发生什么"
        ],
        [
          "p",
          "光具有波的性质。就像水面的波纹一样，高处的<strong>波峰</strong>和低处的<strong>波谷</strong>不断重复，从一个波峰到下一个波峰的距离叫做<strong>波长</strong>。两列波叠加时，它们的高低会相加。"
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-zh-Hans.svg",
            "alt": "图：左边，两列波的波峰和波谷位置一致，叠加成高度为两倍的波，光变亮。右边，一列波的波峰遇到另一列波的波谷，叠加成高度为零的平线，也就是黑暗。",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "波峰遇到波峰、光变强，叫做<strong>相长干涉</strong>；波峰遇到波谷、光变弱，叫做<strong>相消干涉</strong>。"
        ],
        [
          "h3",
          "肥皂膜中有两束光叠加"
        ],
        [
          "p",
          "照到肥皂膜上的光，有一部分在前表面<a href=\"/zh-Hans/learn/reflection/\">反射</a>。进入膜中的光，也有一部分在后表面反射，再从前面射出。从后表面回来的光在膜里走了一个来回，所以走的路更长。这个差别决定了两束光是波峰遇到波峰，还是波峰遇到波谷。"
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-zh-Hans.svg",
            "alt": "图：左边是从侧面看到的肥皂膜，上薄下厚。射来的光有一部分在前表面反射；另一部分偏折进入膜中，在后表面反射后又从前面射出，于是两束光并排前进。右边是从正面看到的彩色条纹。在白光下，最上端是黑色，往下依次是多种颜色的条纹。只看红光时，暗条纹和红条纹交替出现。图中膜的厚度经过大幅夸张。",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "白光由许多颜色的光混合而成，每种颜色都有自己的波长。所以在某个厚度，蓝光会增强；在另一个厚度，红光会增强。膜各处的厚度不同，颜色也就各处不同。肥皂水里并没有加颜料。"
        ],
        [
          "table",
          [
            [
              "光的颜色",
              "在空气中的波长",
              "看起来最亮的最小膜厚",
              "接着变暗的膜厚"
            ],
            [
              "蓝",
              "约 450 nm",
              "约 85 nm",
              "约 170 nm"
            ],
            [
              "绿",
              "约 530 nm",
              "约 100 nm",
              "约 200 nm"
            ],
            [
              "红",
              "约 650 nm",
              "约 120 nm",
              "约 245 nm"
            ]
          ]
        ],
        [
          "p",
          "1 nm（纳米）是 1 mm 的百万分之一。一根头发的粗细约为 7 万 nm，所以能显出颜色的膜，厚度只有头发的几十分之一到几百分之一。表中的数值是正对着膜看时的数值。斜着看时，同样的厚度会显出不同的颜色。"
        ],
        [
          "h3",
          "极薄的膜为什么看起来是黑的"
        ],
        [
          "p",
          "膜极薄时，多走的路程几乎为零，你也许会以为两束光的波峰对齐，看起来应该很亮。可是，空气中的光在肥皂水的前表面反射时，波峰和波谷会互换；在后表面反射时则不会。所以在极薄的膜上，每种颜色的光都是波峰遇到波谷，几乎没有光反射回来。少掉的那部分光并没有消失，而是穿过了膜。"
        ],
        [
          "h2",
          "这和彩虹有什么不同"
        ],
        [
          "p",
          "<a href=\"/zh-Hans/learn/rainbow/\">彩虹</a>和三棱镜的颜色会分开，是因为各种颜色的光偏折的程度不同（<a href=\"/zh-Hans/learn/dispersion/\">光的色散</a>）。肥皂膜的颜色，则是叠加的光中有些颜色增强、有些颜色减弱之后留下来的。所以肥皂膜上能看到彩虹里没有的品红色。"
        ],
        [
          "h3",
          "两个手电筒为什么照不出条纹"
        ],
        [
          "p",
          "用两个手电筒照同一个地方，那里只会变得更亮。两盏不同的灯发出的光，波峰和波谷的位置一直在极快地随机变化，所以明暗图案停留的时间太短，眼睛看不到。在肥皂膜上，是一束光分成两束后再次相遇，所以波峰和波谷保持着稳定的关系。想做不同颜色手电筒的叠加实验，请看<a href=\"/zh-Hans/learn/light-mixing/\">色光的混合</a>。"
        ],
        [
          "h2",
          "人们是怎样发现干涉的"
        ],
        [
          "p",
          "艾萨克·牛顿仔细测量了薄膜的颜色，发现颜色和厚度有关。1801 年，英国科学家托马斯·杨把光看作波，用两个表面反射的光之间的干涉解释了这些颜色。他还把一束很细的阳光分成两部分，再让它们叠加，展示了明暗相间的条纹。干涉成为光具有波动性的重要证据。"
        ],
        [
          "h2",
          "生活中的干涉"
        ],
        [
          "ul",
          [
            "<strong>湿路面上的油</strong>：水面上薄薄一层油，上下两个表面反射的光发生干涉，形成五颜六色的花纹。",
            "<strong>眼镜和相机镜头的减反射膜</strong>：选择合适的薄膜厚度，让两个表面反射的光互相减弱。它无法把每种颜色都同样消除，所以镜片上常常留有淡淡的绿色或紫色。",
            "<strong>大闪蝶的蓝色翅膀</strong>：翅膀的鳞片上有许多极小的层状结构。各层反射的光中，蓝光互相增强，所以翅膀看起来是明亮的蓝色。",
            "<strong>干涉仪</strong>：它把光分成两束再合到一起，用来测量极小的长度差别。分光用的是<a href=\"/zh-Hans/learn/beam-splitter/\">半透镜</a>。",
            "<strong>降噪耳机</strong>：声音也是波，所以也会干涉。耳机发出一种波峰和波谷与外界噪声相反的声音，使噪声减弱。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "在 A Driven 开发的光线解谜游戏 PRISM 里，没有干涉。即使两束光在同一个格子里交叉，也互不影响，各自沿原来的路径前进。真实的光束交叉之后，也会保持原样继续前进。只有在光互相重叠的地方，才会出现干涉。在<a href=\"/zh-Hans/daily/\">每日谜题</a>里，如果有光束在某个空格子里交叉，看看它们穿过之后是不是都没有改变。"
        ]
      ],
      "check": [
        {
          "q": "什么是光的干涉？",
          "a": "是两列或多列光波叠加时发生的现象。波峰遇到波峰的地方，光变亮；波峰遇到波谷的地方，光变暗。"
        },
        {
          "q": "肥皂水是透明的，肥皂泡为什么五颜六色？",
          "a": "因为膜的前后两个表面反射的光叠加并发生干涉。哪些颜色增强、哪些颜色减弱，取决于膜的厚度和观看的角度。"
        },
        {
          "q": "肥皂膜破裂之前，最上端为什么看起来是黑的？",
          "a": "因为那里的膜极薄。前表面反射的光波峰和波谷互换，所以和后表面反射的光互相抵消。光并没有消失，而是穿过了膜。"
        },
        {
          "q": "两个手电筒为什么照不出干涉条纹？",
          "a": "两盏不同的灯发出的光，波峰和波谷的位置一直在极快地随机变化，所以条纹不会停留在一个地方。"
        }
      ],
      "differs": [
        "在游戏里，两束光相遇的地方不会变亮或变暗。只有当光束到达同一个结晶时，颜色才会相加。",
        "真实的干涉条纹通常非常细密，或者出现在极薄的膜上，所以在游戏棋盘这样的大小上，很少会偶然看到。",
        "肥皂膜的图大幅夸张了膜的厚度和两个表面之间的倾斜，真实的膜两个表面几乎平行。图中也没有画出从后表面穿出去的光。彩色条纹是按正对着膜看时的情况计算出来的，所以真实的膜看起来可能不一样。"
      ]
    },
    'zh-Hant': {
      "title": "光的干涉",
      "seoTitle": "光的干涉是什麼：肥皂泡泡為什麼五顏六色 | PRISM",
      "subtitle": "杯子和肥皂水實驗 · 延伸學習",
      "desc": "透明的肥皂水吹成泡泡，為什麼會五顏六色？在杯口做一層肥皂膜，觀察彩色條紋怎麼移動，了解光重疊後為什麼會變亮或變暗，再看看油膜和鏡片鍍膜中的干涉。",
      "definition": "光的干涉是兩個或更多光波重疊時發生的現象：波峰遇到波峰的地方，光變亮；波峰遇到波谷的地方，光變暗。肥皂泡泡的顏色，來自薄膜前後兩個表面反射的光之間的干涉。",
      "level": "國小高年級 · 國中（膜的厚度部分適合國中以上）",
      "minutes": "30 分鐘",
      "materials": "一個杯口直徑 6～8 cm 的杯子（內側最好是深色的，淺色杯子可以在裡面放一張黑紙），一個比杯口寬的淺碗或深盤，一杯水，2 大匙洗碗精，1 小匙糖，白紙，一盞燈或一扇明亮的窗戶，紅色玻璃紙，一條用來擦乾濺出液體的毛巾。",
      "curriculum": "在英國（英格蘭），KS3（11～14 歲）科學課會談到水波相遇時如何增強或抵消。美國 NGSS 的高中標準 HS-PS4-3 比較光的波動模型和粒子模型，並把干涉列為其中一個例子。",
      "body": [
        [
          "h2",
          "一個小實驗"
        ],
        [
          "p",
          "肥皂泡泡飄來飄去，很快就破，很難看仔細。所以我們在杯口做一層平平的肥皂膜，慢慢觀察。"
        ],
        [
          "h3",
          "1. 觀察肥皂膜上的彩色條紋"
        ],
        [
          "ol",
          [
            "在淺碗或深盤裡倒入一杯水、2 大匙洗碗精和 1 小匙糖，輕輕攪拌，不要弄出太多泡沫。糖能讓膜維持得稍微久一點。",
            "把杯子倒過來，讓杯口浸入肥皂水，再慢慢提起。杯口會形成一層薄膜。",
            "把杯子橫著放倒，讓膜直立起來。調整角度，直到能在膜上看到被燈照亮的白紙或明亮窗戶的倒影。",
            "保持不動，觀察約一分鐘。記下顏色怎麼排列、往哪個方向移動，以及膜快要破的時候最上端是什麼樣子。如果膜很早就破了，就再做一個。"
          ]
        ],
        [
          "p",
          "一開始顏色會打轉，接著漸漸變成水平的條紋。肥皂水往下流，所以膜上薄下厚。隨著膜越來越薄，條紋會往下移動。如果膜維持得夠久，最上端會失去顏色，看起來是黑的。那不是破洞，而是膜變得極薄的地方。"
        ],
        [
          "h3",
          "2. 透過紅色玻璃紙看"
        ],
        [
          "ol",
          [
            "重新做一層肥皂膜，用同樣的方法讓它直立起來，等水平條紋出現。",
            "把紅色玻璃紙對摺成兩層，舉在眼前，觀察條紋。",
            "比較用玻璃紙和不用玻璃紙時，條紋的顏色和數量有什麼不同。"
          ]
        ],
        [
          "p",
          "透過玻璃紙看，各種顏色都不見了，只剩紅紋和暗紋交替出現。只挑出紅光來看，就能發現隨著膜的厚度變化，光會一次又一次地變亮、變暗。"
        ],
        [
          "note",
          "<strong>安全</strong>：不要看膜上映出的太陽，也不要透過玻璃紙看太陽。肥皂水跑進眼睛時，要馬上用清水沖洗；不要喝肥皂水。灑出來的肥皂水很滑，要立刻擦乾。塑膠杯比玻璃杯安全。"
        ],
        [
          "h2",
          "光重疊時會發生什麼事"
        ],
        [
          "p",
          "光具有波的性質。就像水面的波紋一樣，高處的<strong>波峰</strong>和低處的<strong>波谷</strong>不斷重複，從一個波峰到下一個波峰的距離叫做<strong>波長</strong>。兩個波重疊時，它們的高低會相加。"
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-zh-Hant.svg",
            "alt": "圖：左邊，兩個波的波峰和波谷位置一致，重疊成高度為兩倍的波，光變亮。右邊，一個波的波峰遇到另一個波的波谷，重疊成高度為零的平線，也就是黑暗。",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "波峰遇到波峰、光變強，叫做<strong>建設性干涉</strong>；波峰遇到波谷、光變弱，叫做<strong>破壞性干涉</strong>。"
        ],
        [
          "h3",
          "肥皂膜中有兩道光重疊"
        ],
        [
          "p",
          "照到肥皂膜上的光，有一部分在前表面<a href=\"/zh-Hant/learn/reflection/\">反射</a>。進入膜中的光，也有一部分在後表面反射，再從前面射出。從後表面回來的光在膜裡走了一趟來回，所以走的路比較長。這個差別決定了兩道光是波峰遇到波峰，還是波峰遇到波谷。"
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-zh-Hant.svg",
            "alt": "圖：左邊是從側面看到的肥皂膜，上薄下厚。射入的光有一部分在前表面反射；另一部分偏折進入膜中，在後表面反射後又從前面射出，於是兩道光並排前進。右邊是從正面看到的彩色條紋。在白光下，最上端是黑色，往下依序是多種顏色的條紋。只看紅光時，暗紋和紅紋交替出現。圖中膜的厚度經過大幅誇張。",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "白光由許多顏色的光混合而成，每種顏色都有自己的波長。所以在某個厚度，藍光會增強；在另一個厚度，紅光會增強。膜各處的厚度不同，顏色也就各處不同。肥皂水裡並沒有加顏料。"
        ],
        [
          "table",
          [
            [
              "光的顏色",
              "在空氣中的波長",
              "看起來最亮的最小膜厚",
              "接著變暗的膜厚"
            ],
            [
              "藍",
              "約 450 nm",
              "約 85 nm",
              "約 170 nm"
            ],
            [
              "綠",
              "約 530 nm",
              "約 100 nm",
              "約 200 nm"
            ],
            [
              "紅",
              "約 650 nm",
              "約 120 nm",
              "約 245 nm"
            ]
          ]
        ],
        [
          "p",
          "1 nm（奈米）是 1 mm 的百萬分之一。一根頭髮的粗細約為 7 萬 nm，所以能顯出顏色的膜，厚度只有頭髮的幾十分之一到幾百分之一。表中的數值是正對著膜看時的數值。斜著看時，同樣的厚度會顯出不同的顏色。"
        ],
        [
          "h3",
          "極薄的膜為什麼看起來是黑的"
        ],
        [
          "p",
          "膜極薄時，多走的路程幾乎為零，你也許會以為兩道光的波峰對齊，看起來應該很亮。可是，空氣中的光在肥皂水的前表面反射時，波峰和波谷會互換；在後表面反射時則不會。所以在極薄的膜上，每種顏色的光都是波峰遇到波谷，幾乎沒有光反射回來。少掉的那部分光並沒有消失，而是穿過了膜。"
        ],
        [
          "h2",
          "這和彩虹有什麼不同"
        ],
        [
          "p",
          "<a href=\"/zh-Hant/learn/rainbow/\">彩虹</a>和稜鏡的顏色會分開，是因為各種顏色的光偏折的程度不同（<a href=\"/zh-Hant/learn/dispersion/\">光的色散</a>）。肥皂膜的顏色，則是重疊的光中有些顏色增強、有些顏色減弱之後留下來的。所以肥皂膜上能看到彩虹裡沒有的洋紅色。"
        ],
        [
          "h3",
          "兩支手電筒為什麼照不出條紋"
        ],
        [
          "p",
          "用兩支手電筒照同一個地方，那裡只會變得更亮。兩盞不同的燈發出的光，波峰和波谷的位置一直在極快地隨機變化，所以明暗圖案停留的時間太短，眼睛看不到。在肥皂膜上，是一道光分成兩道後再次相遇，所以波峰和波谷保持著穩定的關係。想做不同顏色手電筒的重疊實驗，請看<a href=\"/zh-Hant/learn/light-mixing/\">色光的混合</a>。"
        ],
        [
          "h2",
          "人們是怎樣發現干涉的"
        ],
        [
          "p",
          "艾薩克·牛頓仔細測量了薄膜的顏色，發現顏色和厚度有關。1801 年，英國科學家湯瑪士·楊格把光看成波，用兩個表面反射的光之間的干涉解釋了這些顏色。他還把一道很細的陽光分成兩部分，再讓它們重疊，展示了明暗相間的條紋。干涉成為光具有波動性的重要證據。"
        ],
        [
          "h2",
          "生活中的干涉"
        ],
        [
          "ul",
          [
            "<strong>濕路面上的油</strong>：水面上薄薄一層油，上下兩個表面反射的光發生干涉，形成五顏六色的花紋。",
            "<strong>眼鏡和相機鏡頭的抗反射鍍膜</strong>：選擇適當的薄膜厚度，讓兩個表面反射的光互相減弱。它無法把每種顏色都同樣消除，所以鏡片上常常留有淡淡的綠色或紫色。",
            "<strong>摩爾福蝶的藍色翅膀</strong>：翅膀的鱗片上有許多極小的層狀結構。各層反射的光中，藍光互相增強，所以翅膀看起來是明亮的藍色。",
            "<strong>干涉儀</strong>：它把光分成兩道再合到一起，用來測量極小的長度差異。分光用的是<a href=\"/zh-Hant/learn/beam-splitter/\">半透鏡（分光鏡）</a>。",
            "<strong>降噪耳機</strong>：聲音也是波，所以也會干涉。耳機發出一種波峰和波谷與外界噪音相反的聲音，使噪音減弱。"
          ]
        ],
        [
          "h2",
          "遊戲裡的樣子"
        ],
        [
          "p",
          "在 A Driven 開發的光線謎題遊戲 PRISM 裡，沒有干涉。即使兩道光在同一個格子裡交叉，也互不影響，各自沿原來的路徑前進。真實的光束交叉之後，也會保持原樣繼續前進。只有在光互相重疊的地方，才會出現干涉。在<a href=\"/zh-Hant/daily/\">每日謎題</a>裡，如果有光束在某個空格子裡交叉，看看它們穿過之後是不是都沒有改變。"
        ]
      ],
      "check": [
        {
          "q": "什麼是光的干涉？",
          "a": "是兩個或更多光波重疊時發生的現象。波峰遇到波峰的地方，光變亮；波峰遇到波谷的地方，光變暗。"
        },
        {
          "q": "肥皂水是透明的，肥皂泡泡為什麼五顏六色？",
          "a": "因為膜的前後兩個表面反射的光重疊並發生干涉。哪些顏色增強、哪些顏色減弱，取決於膜的厚度和觀看的角度。"
        },
        {
          "q": "肥皂膜破掉之前，最上端為什麼看起來是黑的？",
          "a": "因為那裡的膜極薄。前表面反射的光波峰和波谷互換，所以和後表面反射的光互相抵消。光並沒有消失，而是穿過了膜。"
        },
        {
          "q": "兩支手電筒為什麼照不出干涉條紋？",
          "a": "兩盞不同的燈發出的光，波峰和波谷的位置一直在極快地隨機變化，所以條紋不會停留在一個地方。"
        }
      ],
      "differs": [
        "在遊戲裡，兩道光相遇的地方不會變亮或變暗。只有當光束到達同一顆水晶時，顏色才會相加。",
        "真實的干涉條紋通常非常細密，或者出現在極薄的膜上，所以在遊戲棋盤這樣的大小上，很少會偶然看到。",
        "肥皂膜的圖大幅誇張了膜的厚度和兩個表面之間的傾斜，真實的膜兩個表面幾乎平行。圖中也沒有畫出從後表面穿出去的光。彩色條紋是按正對著膜看時的情況計算出來的，所以真實的膜看起來可能不一樣。"
      ]
    },
    'th': {
      "title": "การแทรกสอดของแสง",
      "seoTitle": "การแทรกสอดของแสง: ทำไมฟองสบู่จึงมีหลากสี | PRISM",
      "subtitle": "การทดลองแก้วน้ำกับน้ำสบู่ · เนื้อหาเสริม",
      "desc": "น้ำสบู่ใส ๆ ทำไมพอเป็นฟองแล้วจึงมีหลากสี ลองทำฟิล์มสบู่ที่ปากแก้ว ดูแถบสีเคลื่อนที่ แล้วเรียนรู้ว่าแสงที่ซ้อนกันสว่างขึ้นหรือมืดลงได้อย่างไร จากนั้นมาดูการแทรกสอดในคราบน้ำมันและสารเคลือบเลนส์",
      "definition": "การแทรกสอดของแสงคือปรากฏการณ์ที่เกิดขึ้นเมื่อคลื่นแสงตั้งแต่สองขบวนขึ้นไปซ้อนกัน ตรงที่สันคลื่นพบสันคลื่น แสงจะสว่างขึ้น และตรงที่สันคลื่นพบท้องคลื่น แสงจะมืดลง สีของฟองสบู่เกิดจากการแทรกสอดระหว่างแสงที่สะท้อนจากผิวหน้าและผิวหลังของฟิล์มบาง ๆ",
      "level": "ประถมศึกษาตอนปลาย · มัธยมศึกษาตอนต้น (ส่วนความหนาของฟิล์มเหมาะกับมัธยมศึกษาตอนต้นขึ้นไป)",
      "minutes": "30 นาที",
      "materials": "แก้วน้ำที่ปากกว้าง 6 ถึง 8 cm ถ้าด้านในเป็นสีเข้มจะดี (ถ้าเป็นแก้วสีอ่อนให้ใส่กระดาษสีดำไว้ข้างใน) ชามตื้นหรือจานลึกที่กว้างกว่าปากแก้ว น้ำ 1 แก้ว น้ำยาล้างจาน 2 ช้อนโต๊ะ น้ำตาล 1 ช้อนชา กระดาษขาว โคมไฟหรือหน้าต่างที่สว่าง กระดาษแก้วสีแดง และผ้าสำหรับเช็ดน้ำที่หก",
      "curriculum": "ในอังกฤษ วิชาวิทยาศาสตร์ระดับ KS3 (อายุ 11 ถึง 14 ปี) สอนว่าคลื่นน้ำเสริมกันหรือหักล้างกันอย่างไรเมื่อมาพบกัน ส่วนมาตรฐาน NGSS ของสหรัฐอเมริกา ข้อ HS-PS4-3 ระดับมัธยมศึกษาตอนปลาย เปรียบเทียบแบบจำลองคลื่นกับแบบจำลองอนุภาคของแสง และยกการแทรกสอดเป็นตัวอย่างหนึ่ง",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "ฟองสบู่ลอยไปมาและแตกเร็วเกินกว่าจะดูได้ละเอียด เราจึงทำฟิล์มสบู่แบน ๆ ที่ปากแก้ว แล้วค่อย ๆ สังเกต"
        ],
        [
          "h3",
          "1. ดูแถบสีในฟิล์มสบู่"
        ],
        [
          "ol",
          [
            "ใส่น้ำ 1 แก้ว น้ำยาล้างจาน 2 ช้อนโต๊ะ และน้ำตาล 1 ช้อนชาลงในชามหรือจานลึก แล้วคนเบา ๆ อย่าให้เกิดฟองมาก น้ำตาลช่วยให้ฟิล์มอยู่ได้นานขึ้นเล็กน้อย",
            "คว่ำแก้วลง จุ่มปากแก้วในน้ำสบู่ แล้วค่อย ๆ ยกขึ้น จะมีฟิล์มบาง ๆ ขึงอยู่ที่ปากแก้ว",
            "วางแก้วตะแคงให้ฟิล์มตั้งตรง ปรับมุมจนเห็นเงาสะท้อนของกระดาษขาวที่ส่องด้วยโคมไฟหรือหน้าต่างที่สว่างในฟิล์ม",
            "วางไว้นิ่ง ๆ แล้วดูประมาณ 1 นาที จดไว้ว่าสีเรียงกันอย่างไร เคลื่อนไปทางไหน และส่วนบนสุดเป็นอย่างไรก่อนฟิล์มจะแตก ถ้าฟิล์มแตกเร็วเกินไปให้ทำใหม่"
          ]
        ],
        [
          "p",
          "ตอนแรกสีจะหมุนวน แล้วค่อย ๆ กลายเป็นแถบแนวนอน น้ำสบู่ไหลลงด้านล่าง ฟิล์มจึงบางที่ด้านบนและหนาที่ด้านล่าง เมื่อฟิล์มบางลงเรื่อย ๆ แถบสีก็เลื่อนลง ถ้าฟิล์มอยู่ได้นานพอ ส่วนบนสุดจะไม่มีสีและดูเป็นสีดำ ตรงนั้นไม่ใช่รู แต่เป็นบริเวณที่ฟิล์มบางมาก ๆ"
        ],
        [
          "h3",
          "2. มองผ่านกระดาษแก้วสีแดง"
        ],
        [
          "ol",
          [
            "ทำฟิล์มสบู่ใหม่ ตั้งให้ตรงแบบเดิม แล้วรอจนเกิดแถบแนวนอน",
            "พับกระดาษแก้วสีแดงเป็นสองชั้น ถือไว้หน้าดวงตา แล้วมองดูแถบ",
            "เปรียบเทียบสีและจำนวนของแถบเมื่อมองผ่านกระดาษแก้วกับเมื่อไม่ใช้กระดาษแก้ว"
          ]
        ],
        [
          "p",
          "เมื่อมองผ่านกระดาษแก้ว สีต่าง ๆ จะหายไป เหลือแถบสีแดงกับแถบมืดสลับกัน การเลือกดูเฉพาะแสงสีแดงทำให้เห็นว่า เมื่อความหนาของฟิล์มเปลี่ยนไป แสงจะสว่างขึ้นและมืดลงซ้ำไปซ้ำมา"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: ห้ามมองดวงอาทิตย์ที่สะท้อนในฟิล์ม และห้ามมองดวงอาทิตย์ผ่านกระดาษแก้ว ถ้าน้ำสบู่เข้าตา ให้ล้างด้วยน้ำสะอาดทันที และห้ามดื่มน้ำสบู่ น้ำสบู่ที่หกทำให้พื้นลื่น จึงต้องเช็ดทันที แก้วพลาสติกปลอดภัยกว่าแก้วที่เป็นแก้วจริง"
        ],
        [
          "h2",
          "เกิดอะไรขึ้นเมื่อแสงซ้อนกัน"
        ],
        [
          "p",
          "แสงมีสมบัติของคลื่น เช่นเดียวกับระลอกคลื่นบนผิวน้ำ จุดสูงที่เรียกว่า<strong>สันคลื่น</strong>และจุดต่ำที่เรียกว่า<strong>ท้องคลื่น</strong>จะเกิดซ้ำต่อเนื่องกันไป ระยะจากสันคลื่นหนึ่งถึงสันคลื่นถัดไปคือ<strong>ความยาวคลื่น</strong> เมื่อคลื่นสองขบวนซ้อนกัน ความสูงของคลื่นจะรวมกัน"
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-th.svg",
            "alt": "ภาพ: ด้านซ้าย คลื่นสองขบวนที่มีสันคลื่นและท้องคลื่นตรงกันซ้อนกันเป็นคลื่นที่สูงเป็นสองเท่า แสงจึงสว่าง ด้านขวา สันคลื่นของขบวนหนึ่งพบกับท้องคลื่นของอีกขบวนหนึ่ง รวมกันเป็นเส้นราบที่มีความสูงเป็นศูนย์ ซึ่งก็คือความมืด",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "เมื่อสันคลื่นพบสันคลื่นแล้วแสงเข้มขึ้น เรียกว่า<strong>การแทรกสอดแบบเสริม</strong> เมื่อสันคลื่นพบท้องคลื่นแล้วแสงอ่อนลง เรียกว่า<strong>การแทรกสอดแบบหักล้าง</strong>"
        ],
        [
          "h3",
          "แสงสองลำซ้อนกันในฟิล์มสบู่"
        ],
        [
          "p",
          "แสงที่มาถึงฟิล์มสบู่ส่วนหนึ่ง<a href=\"/th/learn/reflection/\">สะท้อน</a>ที่ผิวหน้า แสงที่เข้าไปในฟิล์มก็มีส่วนหนึ่งที่สะท้อนที่ผิวหลังแล้วออกมาทางด้านหน้าเช่นกัน แสงจากผิวหลังเดินทางเข้าไปในฟิล์มแล้วย้อนกลับมา จึงเดินทางไกลกว่า ความต่างนี้เป็นตัวกำหนดว่าสันคลื่นของแสงทั้งสองจะพบกัน หรือสันคลื่นจะพบกับท้องคลื่น"
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-th.svg",
            "alt": "ภาพ: ด้านซ้ายเป็นฟิล์มสบู่ที่มองจากด้านข้าง ด้านบนบางและด้านล่างหนา แสงที่เข้ามาส่วนหนึ่งสะท้อนที่ผิวหน้า อีกส่วนหนึ่งหักเหเข้าไปในฟิล์ม สะท้อนที่ผิวหลัง แล้วออกมาทางด้านหน้า แสงทั้งสองจึงเดินทางเคียงข้างกันไป ด้านขวาเป็นแถบสีที่มองจากด้านหน้า ในแสงขาว ส่วนบนสุดเป็นสีดำและมีแถบหลากสีเรียงต่อลงมา เมื่อดูเฉพาะแสงสีแดง แถบมืดและแถบสีแดงจะสลับกัน ความหนาของฟิล์มวาดเกินจริงไปมาก",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "แสงขาวประกอบด้วยแสงหลายสีผสมกัน และแต่ละสีมีความยาวคลื่นของตัวเอง ที่ความหนาหนึ่งแสงสีน้ำเงินจึงเข้มขึ้น ส่วนที่อีกความหนาหนึ่งแสงสีแดงเข้มขึ้น ฟิล์มแต่ละจุดหนาไม่เท่ากัน สีจึงต่างกันไปในแต่ละจุดด้วย ในน้ำสบู่ไม่ได้มีสีผสมอยู่"
        ],
        [
          "table",
          [
            [
              "สีของแสง",
              "ความยาวคลื่นในอากาศ",
              "ความหนาน้อยที่สุดที่ฟิล์มดูสว่างที่สุด",
              "ความหนาถัดไปที่ฟิล์มดูมืด"
            ],
            [
              "น้ำเงิน",
              "ประมาณ 450 nm",
              "ประมาณ 85 nm",
              "ประมาณ 170 nm"
            ],
            [
              "เขียว",
              "ประมาณ 530 nm",
              "ประมาณ 100 nm",
              "ประมาณ 200 nm"
            ],
            [
              "แดง",
              "ประมาณ 650 nm",
              "ประมาณ 120 nm",
              "ประมาณ 245 nm"
            ]
          ]
        ],
        [
          "p",
          "1 นาโนเมตร (nm) เท่ากับหนึ่งในล้านของ 1 mm เส้นผมหนาประมาณ 70,000 nm ฟิล์มที่มองเห็นสีจึงบางกว่าเส้นผมหลายสิบถึงหลายร้อยเท่า ค่าในตารางเป็นค่าเมื่อมองฟิล์มตรง ๆ ถ้ามองเฉียง ความหนาเท่าเดิมจะให้สีที่ต่างออกไป"
        ],
        [
          "h3",
          "ทำไมฟิล์มที่บางมากจึงดูเป็นสีดำ"
        ],
        [
          "p",
          "ในฟิล์มที่บางมาก ๆ แสงแทบไม่ต้องเดินทางไกลขึ้นเลย เราจึงอาจคิดว่าสันคลื่นของแสงทั้งสองน่าจะตรงกันและดูสว่าง แต่เมื่อแสงในอากาศสะท้อนที่ผิวหน้าของน้ำสบู่ สันคลื่นกับท้องคลื่นจะสลับกัน ส่วนเมื่อสะท้อนที่ผิวหลังจะไม่สลับ ดังนั้นในฟิล์มที่บางมาก สันคลื่นจึงพบท้องคลื่นสำหรับทุกสี และแทบไม่มีแสงสะท้อนกลับมา แสงส่วนที่หายไปไม่ได้ถูกทำลาย แต่ผ่านทะลุฟิล์มไป"
        ],
        [
          "h2",
          "ต่างจากรุ้งกินน้ำอย่างไร"
        ],
        [
          "p",
          "สีของ<a href=\"/th/learn/rainbow/\">รุ้งกินน้ำ</a>หรือปริซึมแยกออกจากกันเพราะแสงแต่ละสีหักเหไม่เท่ากัน (<a href=\"/th/learn/dispersion/\">การกระจายแสง</a>) ส่วนสีของฟิล์มสบู่คือสีที่เหลืออยู่เมื่อแสงที่ซ้อนกันมีบางสีเข้มขึ้นและบางสีอ่อนลง ฟิล์มสบู่จึงมีสีแมเจนตา (สีชมพูอมม่วง) ซึ่งไม่มีในรุ้งกินน้ำได้"
        ],
        [
          "h3",
          "ทำไมไฟฉายสองกระบอกจึงไม่เกิดลวดลาย"
        ],
        [
          "p",
          "ถ้าส่องไฟฉายสองกระบอกไปที่จุดเดียวกัน ตรงนั้นก็แค่สว่างขึ้น ในแสงจากหลอดไฟคนละดวง ตำแหน่งของสันคลื่นและท้องคลื่นเปลี่ยนไปแบบสุ่มและเร็วมาก ลวดลายสว่างและมืดจึงไม่คงอยู่นานพอให้มองเห็น แต่ในฟิล์มสบู่ แสงลำเดียวแยกเป็นสองแล้วกลับมาพบกันอีก สันคลื่นและท้องคลื่นจึงมีความสัมพันธ์ที่คงที่ ถ้าอยากทดลองซ้อนแสงไฟฉายต่างสี ดูได้ที่<a href=\"/th/learn/light-mixing/\">การผสมแสงสี</a>"
        ],
        [
          "h2",
          "มนุษย์ค้นพบการแทรกสอดได้อย่างไร"
        ],
        [
          "p",
          "ไอแซก นิวตัน วัดสีของฟิล์มบางอย่างละเอียด และพบว่าสีสัมพันธ์กับความหนา ใน ค.ศ. 1801 โทมัส ยัง นักวิทยาศาสตร์ชาวอังกฤษ มองว่าแสงเป็นคลื่น และอธิบายสีเหล่านี้ว่าเป็นการแทรกสอดระหว่างแสงที่สะท้อนจากผิวทั้งสอง เขายังแบ่งลำแสงอาทิตย์แคบ ๆ ออกเป็นสองส่วน ให้ทั้งสองส่วนซ้อนกัน และแสดงให้เห็นว่าเกิดแถบสว่างและแถบมืดขึ้น การแทรกสอดจึงกลายเป็นหลักฐานสำคัญว่าแสงมีสมบัติของคลื่น"
        ],
        [
          "h2",
          "การแทรกสอดในชีวิตประจำวัน"
        ],
        [
          "ul",
          [
            "<strong>น้ำมันบนถนนที่เปียก</strong>: แสงที่สะท้อนจากผิวบนและผิวล่างของน้ำมันชั้นบาง ๆ บนน้ำแทรกสอดกัน เกิดเป็นลวดลายหลากสี",
            "<strong>สารเคลือบกันแสงสะท้อนบนแว่นตาและเลนส์กล้อง</strong>: เลือกความหนาของชั้นบาง ๆ ให้แสงที่สะท้อนจากผิวทั้งสองหักล้างกันจนอ่อนลง แต่ลดทุกสีได้ไม่เท่ากัน จึงมักเหลือสีเขียวหรือสีม่วงจาง ๆ",
            "<strong>ปีกสีน้ำเงินของผีเสื้อมอร์โฟ</strong>: เกล็ดบนปีกมีชั้นเล็กมาก ๆ ซ้อนกันหลายชั้น ในบรรดาแสงที่สะท้อนจากแต่ละชั้น แสงสีน้ำเงินเสริมกัน ปีกจึงดูเป็นสีน้ำเงินสดใส",
            "<strong>อินเตอร์เฟอโรมิเตอร์</strong>: เครื่องมือที่แบ่งแสงเป็นสองส่วนแล้วนำกลับมารวมกัน เพื่อวัดความต่างของความยาวที่น้อยมาก ๆ โดยใช้<a href=\"/th/learn/beam-splitter/\">กระจกกึ่งสะท้อน</a>ในการแบ่งแสง",
            "<strong>หูฟังตัดเสียงรบกวน</strong>: เสียงก็เป็นคลื่น จึงแทรกสอดกันได้ หูฟังสร้างเสียงที่มีสันคลื่นและท้องคลื่นตรงข้ามกับเสียงรบกวนภายนอก ทำให้เสียงรบกวนเบาลง"
          ]
        ],
        [
          "h2",
          "ในเกม"
        ],
        [
          "p",
          "ใน PRISM เกมปริศนาแสงของ A Driven ไม่มีการแทรกสอด แม้แสงสองลำจะตัดกันในช่องเดียวกัน ก็ไม่ส่งผลต่อกันและเดินทางต่อไปตามเส้นทางเดิม ลำแสงจริงเมื่อตัดกันแล้วก็เดินทางต่อไปโดยไม่เปลี่ยนแปลงเช่นกัน การแทรกสอดปรากฏเฉพาะตรงที่แสงซ้อนกันเท่านั้น ถ้ามีลำแสงตัดกันในช่องว่างช่องใดของ<a href=\"/th/daily/\">ปริศนาแสงประจำวัน</a> ลองดูว่าเมื่อผ่านไปแล้วแสงทั้งสองลำยังเหมือนเดิมหรือไม่"
        ]
      ],
      "check": [
        {
          "q": "การแทรกสอดของแสงคืออะไร",
          "a": "คือปรากฏการณ์ที่เกิดขึ้นเมื่อคลื่นแสงตั้งแต่สองขบวนขึ้นไปซ้อนกัน ตรงที่สันคลื่นพบสันคลื่น แสงจะสว่างขึ้น และตรงที่สันคลื่นพบท้องคลื่น แสงจะมืดลง"
        },
        {
          "q": "น้ำสบู่ใส แต่ทำไมฟองสบู่จึงมีหลากสี",
          "a": "เพราะแสงที่สะท้อนจากผิวหน้าและผิวหลังของฟิล์มซ้อนกันและแทรกสอดกัน สีใดจะเข้มขึ้นหรืออ่อนลงขึ้นอยู่กับความหนาของฟิล์มและมุมที่มอง"
        },
        {
          "q": "ทำไมส่วนบนของฟิล์มสบู่จึงดูเป็นสีดำก่อนจะแตก",
          "a": "เพราะฟิล์มตรงนั้นบางมาก ๆ แสงที่สะท้อนจากผิวหน้ามีสันคลื่นกับท้องคลื่นสลับกัน จึงหักล้างกับแสงที่สะท้อนจากผิวหลัง แสงไม่ได้ถูกทำลาย แต่ผ่านทะลุฟิล์มไป"
        },
        {
          "q": "ทำไมไฟฉายสองกระบอกจึงไม่เกิดลวดลายการแทรกสอด",
          "a": "เพราะในแสงจากหลอดไฟคนละดวง ตำแหน่งของสันคลื่นและท้องคลื่นเปลี่ยนไปแบบสุ่มและเร็วมาก ลวดลายจึงไม่อยู่นิ่งที่เดิม"
        }
      ],
      "differs": [
        "ในเกม แสงไม่ได้สว่างขึ้นหรือมืดลงตรงที่แสงสองลำพบกัน สีจะรวมกันก็ต่อเมื่อลำแสงไปถึงคริสตัลอันเดียวกันเท่านั้น",
        "ลวดลายการแทรกสอดจริงมักละเอียดมากหรือเกิดในฟิล์มที่บางมาก จึงแทบไม่มีโอกาสสังเกตเห็นโดยบังเอิญในขนาดเท่ากระดานเกม",
        "ภาพฟิล์มสบู่วาดความหนาของฟิล์มและความเอียงระหว่างผิวทั้งสองเกินจริงไปมาก ในฟิล์มจริงผิวทั้งสองแทบจะขนานกัน และภาพไม่ได้วาดแสงที่ผ่านออกไปทางด้านหลัง แถบสีคำนวณจากกรณีที่มองฟิล์มตรง ๆ ฟิล์มจริงจึงอาจดูต่างออกไป"
      ]
    },
    'es': {
      "title": "La interferencia de la luz",
      "seoTitle": "Interferencia de la luz: por qué las pompas de jabón tienen colores | PRISM",
      "subtitle": "Un experimento con un vaso y agua con jabón · ampliación",
      "desc": "¿Por qué el agua con jabón, que es transparente, se ve de tantos colores en una pompa? Haz una película de jabón en la boca de un vaso, mira cómo se mueven sus bandas de color y aprende cómo la luz que se superpone se vuelve más brillante o más oscura. Después, busca la interferencia en las manchas de aceite y en los recubrimientos de las lentes.",
      "definition": "La interferencia de la luz es lo que ocurre cuando se superponen dos o más ondas de luz: donde una cresta coincide con otra cresta, la luz se hace más brillante, y donde una cresta coincide con un valle, se oscurece. Los colores de una pompa de jabón se deben a la interferencia entre la luz reflejada en la cara delantera y la reflejada en la cara trasera de su fina película.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria (el grosor de la película, a partir de secundaria)",
      "minutes": "30 minutos",
      "materials": "Un vaso con una boca de 6 a 8 cm de ancho, a ser posible oscuro por dentro (si es claro, pon papel negro en su interior), un bol poco profundo o un plato hondo más ancho que el vaso, un vaso de agua, 2 cucharadas de lavavajillas líquido, 1 cucharadita de azúcar, papel blanco, una lámpara o una ventana luminosa, papel celofán rojo y una toalla por si se derrama algo.",
      "curriculum": "En Inglaterra, las ciencias de la etapa KS3 (de 11 a 14 años) tratan cómo las ondas del agua se suman o se anulan cuando se encuentran. En Estados Unidos, el estándar NGSS HS-PS4-3, de la etapa de high school (de 14 a 18 años), compara el modelo ondulatorio y el modelo de partículas de la luz y pone la interferencia como uno de los ejemplos.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Las pompas de jabón flotan de un lado a otro y explotan demasiado pronto para mirarlas de cerca. Por eso, haz una película de jabón plana en la boca de un vaso y obsérvala con calma."
        ],
        [
          "h3",
          "1. Mira las bandas de color de una película de jabón"
        ],
        [
          "ol",
          [
            "Pon en el bol o plato hondo un vaso de agua, 2 cucharadas de lavavajillas y 1 cucharadita de azúcar, y remueve con suavidad, sin hacer mucha espuma. El azúcar ayuda a que la película dure un poco más.",
            "Pon el vaso boca abajo, moja su boca en el agua con jabón y levántalo despacio. En la boca se forma una película fina.",
            "Tumba el vaso de lado para que la película quede vertical. Ajusta el ángulo hasta que veas reflejada en la película una hoja de papel blanco iluminada por una lámpara o una ventana luminosa.",
            "No lo muevas y observa durante más o menos un minuto. Anota cómo se ordenan los colores, hacia dónde se mueven y qué aspecto tiene la parte más alta justo antes de que la película se rompa. Si se rompe pronto, haz otra."
          ]
        ],
        [
          "p",
          "Al principio los colores forman remolinos y luego se ordenan en bandas horizontales. El agua con jabón escurre hacia abajo, así que la película queda fina arriba y gruesa abajo. A medida que la película se hace más fina, las bandas bajan. En una película que dura lo suficiente, la parte más alta pierde el color y se ve negra. No es un agujero: es el lugar donde la película se ha vuelto finísima."
        ],
        [
          "h3",
          "2. Mira a través del celofán rojo"
        ],
        [
          "ol",
          [
            "Haz otra película de jabón, ponla vertical de la misma manera y espera a que aparezcan las bandas horizontales.",
            "Dobla el celofán rojo en dos capas, ponlo delante de los ojos y mira las bandas.",
            "Compara los colores y el número de bandas con el celofán y sin él."
          ]
        ],
        [
          "p",
          "A través del celofán desaparecen los muchos colores, y se alternan bandas rojas y bandas oscuras. Al quedarnos solo con la luz roja, se ve que se vuelve más brillante y más oscura una y otra vez según cambia el grosor de la película."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: no mires el Sol reflejado en la película ni a través del celofán. Si te entra agua con jabón en los ojos, enjuágalos enseguida con agua, y no bebas el agua con jabón. Si se derrama, resbala, así que sécala de inmediato. Un vaso de plástico es más seguro que uno de vidrio."
        ],
        [
          "h2",
          "¿Qué pasa cuando la luz se superpone?"
        ],
        [
          "p",
          "La luz se comporta como una onda. Igual que en las ondas del agua, se repiten puntos altos, llamados <strong>crestas</strong>, y puntos bajos, llamados <strong>valles</strong>, y la distancia de una cresta a la siguiente es la <strong>longitud de onda</strong>. Cuando dos ondas se superponen, sus alturas se suman."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-es.svg",
            "alt": "Figura: A la izquierda, dos ondas cuyas crestas y valles coinciden se superponen y forman una onda el doble de alta, y la luz es brillante. A la derecha, las crestas de una onda se encuentran con los valles de la otra y forman una línea plana de altura cero, que es oscuridad.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Cuando una cresta coincide con otra cresta y la luz se hace más intensa, se habla de <strong>interferencia constructiva</strong>. Cuando una cresta coincide con un valle y la luz se debilita, se habla de <strong>interferencia destructiva</strong>."
        ],
        [
          "h3",
          "En una película de jabón se superponen dos haces"
        ],
        [
          "p",
          "Una parte de la luz que llega a una película de jabón <a href=\"/es/learn/reflection/\">se refleja</a> en su cara delantera. De la luz que entra en la película, una parte se refleja en la cara trasera y sale también por delante. La luz que viene de atrás ha atravesado la película y ha vuelto, así que ha recorrido más distancia. Esa diferencia decide si las crestas de los dos haces coinciden entre sí o si una cresta coincide con un valle."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-es.svg",
            "alt": "Figura: El lado izquierdo muestra una película de jabón vista de lado, fina arriba y gruesa abajo. Una parte de la luz que llega se refleja en la cara delantera. Otra parte se desvía al entrar en la película, se refleja en la cara trasera y sale por delante, de modo que los dos haces avanzan uno al lado del otro. El lado derecho muestra las bandas de color vistas de frente. Con luz blanca, la parte más alta es negra y debajo siguen bandas de muchos colores. Con solo luz roja, se alternan bandas oscuras y bandas rojas. El grosor de la película está muy exagerado.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "La luz blanca es una mezcla de muchos colores, y cada color tiene su propia longitud de onda. Por eso, con un grosor se refuerza la luz azul y con otro, la luz roja. El grosor de la película cambia de un lugar a otro, así que el color también cambia. El agua con jabón no lleva ningún colorante."
        ],
        [
          "table",
          [
            [
              "Color de la luz",
              "Longitud de onda en el aire",
              "Película más fina que se ve más brillante",
              "Siguiente grosor que se ve oscuro"
            ],
            [
              "Azul",
              "unos 450 nm",
              "unos 85 nm",
              "unos 170 nm"
            ],
            [
              "Verde",
              "unos 530 nm",
              "unos 100 nm",
              "unos 200 nm"
            ],
            [
              "Rojo",
              "unos 650 nm",
              "unos 120 nm",
              "unos 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Un nanómetro (nm) es una millonésima de milímetro. Un cabello humano tiene un grosor de unos 70 000 nm, así que una película que muestra colores es entre decenas y cientos de veces más fina que un cabello. Los valores de la tabla son para cuando se mira la película de frente. Si se mira de forma inclinada, el mismo grosor muestra otro color."
        ],
        [
          "h3",
          "¿Por qué una película muy fina se ve negra?"
        ],
        [
          "p",
          "En una película finísima casi no hay distancia de más que recorrer, así que cabría esperar que los dos haces coincidieran y se vieran brillantes. Pero cuando la luz que va por el aire se refleja en la cara delantera del agua con jabón, sus crestas y valles se intercambian, y cuando se refleja en la cara trasera, no. Por eso, en una película muy fina las crestas coinciden con los valles en todos los colores y casi no se refleja luz. La luz que falta no se destruye: atraviesa la película."
        ],
        [
          "h2",
          "¿En qué se diferencia de un arcoíris?"
        ],
        [
          "p",
          "Los colores de un <a href=\"/es/learn/rainbow/\">arcoíris</a> o de un prisma se separan porque cada color se desvía de forma distinta (<a href=\"/es/learn/dispersion/\">dispersión</a>). Los colores de una película de jabón son lo que queda cuando, en la luz que se superpone, unos colores se refuerzan y otros se debilitan. Por eso una película de jabón puede mostrar magenta, un color que no encontrarás en un arcoíris."
        ],
        [
          "h3",
          "¿Por qué dos linternas no forman ningún dibujo?"
        ],
        [
          "p",
          "Si iluminas el mismo punto con dos linternas, simplemente se ve más brillante. En la luz de dos lámparas distintas, las posiciones de las crestas y los valles cambian al azar y a muchísima velocidad, así que ningún dibujo de zonas claras y oscuras dura lo suficiente para verlo. En una película de jabón, un solo haz se divide en dos y vuelve a encontrarse consigo mismo, y por eso las crestas y los valles mantienen una relación fija. Si quieres un experimento en el que se superponen linternas de distintos colores, consulta la <a href=\"/es/learn/light-mixing/\">mezcla de luces de colores</a>."
        ],
        [
          "h2",
          "¿Cómo se descubrió la interferencia?"
        ],
        [
          "p",
          "Isaac Newton midió con cuidado los colores de las películas finas y descubrió que el color está relacionado con el grosor. En 1801, el científico inglés Thomas Young trató la luz como una onda y explicó esos colores como interferencia entre la luz reflejada en las dos caras. También dividió en dos un haz estrecho de luz solar, hizo que las partes se superpusieran y mostró que aparecen franjas claras y oscuras. La interferencia se convirtió en una prueba importante de que la luz se comporta como una onda."
        ],
        [
          "h2",
          "La interferencia en la vida diaria"
        ],
        [
          "ul",
          [
            "<strong>Aceite en el suelo mojado</strong>: la luz reflejada en la parte de arriba y en la de abajo de una capa fina de aceite sobre el agua interfiere y forma dibujos de colores.",
            "<strong>Recubrimientos antirreflectantes de gafas y objetivos de cámara</strong>: el grosor de una capa fina se elige para que la luz reflejada en una cara y la reflejada en la otra se debiliten entre sí. No puede eliminar todos los colores por igual, así que a menudo queda un leve tono verde o morado.",
            "<strong>Las alas azules de las mariposas morfo</strong>: las escamas de las alas tienen muchas capas diminutas. En la luz que se refleja en todas esas capas se refuerza el azul, y por eso las alas se ven de un azul intenso.",
            "<strong>Interferómetros</strong>: dividen la luz en dos y la vuelven a juntar para medir diferencias de longitud diminutas. Un <a href=\"/es/learn/beam-splitter/\">espejo semitransparente</a> es lo que divide la luz.",
            "<strong>Auriculares con cancelación de ruido</strong>: el sonido también es una onda, así que también interfiere. Los auriculares producen un sonido con las crestas y los valles opuestos a los del ruido de fuera, y eso debilita el ruido."
          ]
        ],
        [
          "h2",
          "Una escena del juego"
        ],
        [
          "p",
          "En PRISM, el puzle de luz de A Driven, no hay interferencia. Aunque dos haces se crucen en la misma casilla, no se afectan entre sí y siguen su camino. Los haces de verdad también siguen igual que antes después de cruzarse. La interferencia solo aparece donde la luz se superpone. Si en los <a href=\"/es/daily/\">puzles de luz del día</a> hay haces que se cruzan en una casilla vacía, comprueba que los dos siguen igual al otro lado."
        ]
      ],
      "check": [
        {
          "q": "¿Qué es la interferencia de la luz?",
          "a": "Es lo que ocurre cuando se superponen dos o más ondas de luz. Donde una cresta coincide con otra cresta, la luz se hace más brillante, y donde una cresta coincide con un valle, se oscurece."
        },
        {
          "q": "¿Por qué una pompa de jabón tiene colores si el agua con jabón es transparente?",
          "a": "La luz reflejada en la cara delantera y la reflejada en la cara trasera de la película se superponen e interfieren. Qué colores se refuerzan o se debilitan depende del grosor de la película y del ángulo desde el que miras."
        },
        {
          "q": "¿Por qué la parte de arriba de una película de jabón se ve negra antes de romperse?",
          "a": "Allí la película es finísima. La luz reflejada en la cara delantera tiene las crestas y los valles intercambiados, así que se anula con la luz reflejada en la cara trasera. La luz no se destruye: atraviesa la película."
        },
        {
          "q": "¿Por qué dos linternas no forman un dibujo de interferencia?",
          "a": "En la luz de dos lámparas distintas, las posiciones de las crestas y los valles cambian al azar y a muchísima velocidad, así que el dibujo nunca se queda en un mismo sitio."
        }
      ],
      "differs": [
        "En el juego, la luz no se vuelve más brillante ni más oscura donde se encuentran dos haces. Los colores solo se suman cuando los haces llegan al mismo cristal.",
        "Los dibujos de interferencia reales suelen tener franjas muy juntas o aparecer en películas muy finas, así que rara vez verías uno por casualidad al tamaño de un tablero de juego.",
        "La figura de la película de jabón exagera mucho el grosor de la película y la inclinación entre sus dos caras, que en una película real son casi paralelas. Tampoco incluye la luz que sale por la cara trasera. Las bandas de color se calcularon para una película vista de frente, así que una película real puede verse distinta."
      ]
    },
    'fr': {
      "title": "Les interférences lumineuses",
      "seoTitle": "Interférences lumineuses : pourquoi les bulles de savon sont colorées | PRISM",
      "subtitle": "Une expérience avec un gobelet et de l’eau savonneuse · approfondissement",
      "desc": "Pourquoi l’eau savonneuse, qui est transparente, paraît-elle si colorée dans une bulle ? Formez un film de savon sur un gobelet, regardez ses bandes de couleur se déplacer et découvrez comment des lumières qui se superposent deviennent plus vives ou plus sombres. Retrouvez ensuite les interférences dans les films d’huile et les revêtements des lentilles.",
      "definition": "Les interférences lumineuses se produisent quand deux ondes lumineuses ou plus se superposent : là où une crête rencontre une crête, la lumière devient plus vive, et là où une crête rencontre un creux, elle s’assombrit. Les couleurs d’une bulle de savon viennent des interférences entre la lumière réfléchie par l’avant et celle réfléchie par l’arrière de son mince film.",
      "level": "De la fin de l’école primaire au collège (l’épaisseur du film convient à partir du collège)",
      "minutes": "30 minutes",
      "materials": "Un gobelet dont l’ouverture mesure de 6 à 8 cm, sombre à l’intérieur si possible (sinon, mettez du papier noir dans un gobelet clair), un bol peu profond ou une assiette creuse plus large que le gobelet, un gobelet d’eau, 2 cuillères à soupe de liquide vaisselle, 1 cuillère à café de sucre, du papier blanc, une lampe ou une fenêtre lumineuse, du papier cellophane rouge et une serviette pour essuyer.",
      "curriculum": "En Angleterre, les sciences au niveau KS3 (de 11 à 14 ans) abordent la façon dont les vagues à la surface de l’eau s’ajoutent ou s’annulent quand elles se rencontrent. Aux États-Unis, le standard NGSS HS-PS4-3, destiné à la high school (de 14 à 18 ans), compare le modèle ondulatoire et le modèle particulaire de la lumière et donne les interférences comme l’un des exemples.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "Les bulles de savon flottent çà et là et éclatent trop vite pour qu’on les regarde de près. Formez donc un film de savon plat sur l’ouverture d’un gobelet et prenez votre temps."
        ],
        [
          "h3",
          "1. Observez les bandes de couleur d’un film de savon"
        ],
        [
          "ol",
          [
            "Versez dans le bol ou l’assiette creuse un gobelet d’eau, 2 cuillères à soupe de liquide vaisselle et 1 cuillère à café de sucre, puis remuez doucement, sans faire beaucoup de mousse. Le sucre aide le film à durer un peu plus longtemps.",
            "Retournez le gobelet, trempez son ouverture dans l’eau savonneuse et soulevez-le lentement. Un mince film se forme sur l’ouverture.",
            "Couchez le gobelet sur le côté pour que le film soit à la verticale. Réglez l’angle jusqu’à voir dans le film le reflet d’une feuille de papier blanc éclairée par une lampe ou d’une fenêtre lumineuse.",
            "Ne bougez plus rien et observez pendant environ une minute. Notez comment les couleurs s’alignent, dans quel sens elles se déplacent et à quoi ressemble le bord supérieur juste avant que le film éclate. S’il éclate trop tôt, refaites-en un."
          ]
        ],
        [
          "p",
          "Au début, les couleurs tourbillonnent, puis elles s’organisent en bandes horizontales. L’eau savonneuse s’écoule vers le bas : le film devient mince en haut et épais en bas. À mesure que le film s’amincit, les bandes descendent. Dans un film qui dure assez longtemps, le bord supérieur perd sa couleur et paraît noir. Ce n’est pas un trou : c’est l’endroit où le film est devenu extrêmement mince."
        ],
        [
          "h3",
          "2. Regardez à travers du cellophane rouge"
        ],
        [
          "ol",
          [
            "Formez un nouveau film de savon, mettez-le à la verticale de la même façon et attendez les bandes horizontales.",
            "Pliez le cellophane rouge en deux, tenez-le devant vos yeux et regardez les bandes.",
            "Comparez les couleurs et le nombre de bandes avec et sans le cellophane."
          ]
        ],
        [
          "p",
          "À travers le cellophane, les nombreuses couleurs disparaissent, et des bandes rouges et des bandes sombres alternent. En ne gardant que la lumière rouge, on voit qu’elle devient tour à tour plus vive et plus sombre quand l’épaisseur du film change."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : ne regardez pas le reflet du Soleil dans le film, ni le Soleil à travers le cellophane. Si de l’eau savonneuse entre dans vos yeux, rincez-les aussitôt à l’eau, et ne buvez pas l’eau savonneuse. Renversée, elle est glissante : essuyez-la tout de suite. Un gobelet en plastique est plus sûr qu’un gobelet en verre."
        ],
        [
          "h2",
          "Que se passe-t-il quand des lumières se superposent ?"
        ],
        [
          "p",
          "La lumière se comporte comme une onde. Comme dans les rides à la surface de l’eau, des points hauts, appelés <strong>crêtes</strong>, et des points bas, appelés <strong>creux</strong>, se répètent, et la distance d’une crête à la suivante est la <strong>longueur d’onde</strong>. Quand deux ondes se superposent, leurs hauteurs s’additionnent."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-fr.svg",
            "alt": "Figure : À gauche, deux ondes dont les crêtes et les creux coïncident se superposent et forment une onde deux fois plus haute : la lumière est vive. À droite, les crêtes d’une onde rencontrent les creux de l’autre et forment une ligne plate de hauteur nulle : c’est l’obscurité.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Quand une crête rencontre une crête et que la lumière se renforce, on parle d’<strong>interférence constructive</strong>. Quand une crête rencontre un creux et que la lumière s’affaiblit, on parle d’<strong>interférence destructive</strong>."
        ],
        [
          "h3",
          "Deux faisceaux se superposent dans un film de savon"
        ],
        [
          "p",
          "Une partie de la lumière qui atteint un film de savon est <a href=\"/fr/learn/reflection/\">réfléchie</a> par sa face avant. Une partie de la lumière qui entre dans le film est réfléchie par la face arrière et ressort elle aussi à l’avant. La lumière venue de l’arrière a traversé le film puis est revenue : elle a donc parcouru plus de chemin. C’est cette différence qui décide si les crêtes des deux faisceaux se rencontrent, ou si une crête rencontre un creux."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-fr.svg",
            "alt": "Figure : La partie gauche montre un film de savon vu de côté, mince en haut et épais en bas. Une partie de la lumière qui arrive est réfléchie par la face avant. Une autre partie est déviée en entrant dans le film, est réfléchie par la face arrière et ressort à l’avant : les deux faisceaux avancent alors côte à côte. La partie droite montre les bandes de couleur vues de face. En lumière blanche, le bord supérieur est noir et des bandes de nombreuses couleurs se suivent en dessous. En lumière rouge seulement, des bandes sombres et des bandes rouges alternent. L’épaisseur du film est très exagérée.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "La lumière blanche est un mélange de nombreuses couleurs, et chaque couleur a sa propre longueur d’onde. La lumière bleue est donc renforcée pour une certaine épaisseur, et la lumière rouge pour une autre. L’épaisseur du film varie d’un endroit à l’autre, et la couleur aussi. Il n’y a aucun colorant dans l’eau savonneuse."
        ],
        [
          "table",
          [
            [
              "Couleur de la lumière",
              "Longueur d’onde dans l’air",
              "Film le plus mince qui paraît le plus vif",
              "Épaisseur suivante qui paraît sombre"
            ],
            [
              "Bleu",
              "environ 450 nm",
              "environ 85 nm",
              "environ 170 nm"
            ],
            [
              "Vert",
              "environ 530 nm",
              "environ 100 nm",
              "environ 200 nm"
            ],
            [
              "Rouge",
              "environ 650 nm",
              "environ 120 nm",
              "environ 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Un nanomètre (nm) est un millionième de millimètre. Un cheveu a une épaisseur d’environ 70 000 nm : un film qui montre des couleurs est donc des dizaines à des centaines de fois plus mince qu’un cheveu. Les valeurs du tableau sont valables quand on regarde le film bien en face. De biais, la même épaisseur montre une autre couleur."
        ],
        [
          "h3",
          "Pourquoi un film très mince paraît-il noir ?"
        ],
        [
          "p",
          "Dans un film extrêmement mince, il n’y a presque pas de chemin supplémentaire à parcourir ; on pourrait donc s’attendre à ce que les deux faisceaux coïncident et paraissent vifs. Mais quand la lumière qui se propage dans l’air est réfléchie par la face avant de l’eau savonneuse, ses crêtes et ses creux sont inversés, alors qu’ils ne le sont pas quand elle est réfléchie par la face arrière. Dans un film très mince, les crêtes rencontrent donc les creux pour toutes les couleurs, et presque aucune lumière n’est réfléchie. La lumière manquante n’est pas détruite : elle traverse le film."
        ],
        [
          "h2",
          "Quelle différence avec un arc-en-ciel ?"
        ],
        [
          "p",
          "Les couleurs d’un <a href=\"/fr/learn/rainbow/\">arc-en-ciel</a> ou d’un prisme se séparent parce que chaque couleur est déviée d’un angle différent (<a href=\"/fr/learn/dispersion/\">dispersion</a>). Les couleurs d’un film de savon sont ce qui reste quand, dans les lumières superposées, certaines couleurs se renforcent et d’autres s’affaiblissent. C’est pourquoi un film de savon peut montrer du magenta, une couleur que l’on ne trouve pas dans un arc-en-ciel."
        ],
        [
          "h3",
          "Pourquoi deux lampes de poche ne forment-elles aucun motif ?"
        ],
        [
          "p",
          "Éclairez le même endroit avec deux lampes de poche : il devient simplement plus lumineux. Dans la lumière de deux lampes distinctes, la position des crêtes et des creux change au hasard et extrêmement vite ; aucun motif clair et sombre ne reste donc assez longtemps pour être vu. Dans un film de savon, un seul faisceau est divisé en deux et se retrouve lui-même : les crêtes et les creux gardent un décalage constant. Pour une expérience où l’on superpose des lampes de couleurs différentes, voyez la <a href=\"/fr/learn/light-mixing/\">synthèse additive des couleurs</a>."
        ],
        [
          "h2",
          "Comment a-t-on découvert les interférences ?"
        ],
        [
          "p",
          "Isaac Newton a mesuré avec soin les couleurs des films minces et a constaté que la couleur est liée à l’épaisseur. En 1801, le scientifique anglais Thomas Young a considéré la lumière comme une onde et a expliqué ces couleurs par des interférences entre les lumières réfléchies par les deux faces. Il a aussi divisé en deux un mince faisceau de lumière du Soleil, a laissé les deux parties se superposer et a montré que des franges claires et sombres apparaissent. Les interférences sont devenues une preuve importante que la lumière se comporte comme une onde."
        ],
        [
          "h2",
          "Les interférences au quotidien"
        ],
        [
          "ul",
          [
            "<strong>De l’huile sur une route mouillée</strong> : les lumières réfléchies par le dessus et par le dessous d’une mince couche d’huile sur l’eau interfèrent et forment des motifs colorés.",
            "<strong>Les traitements antireflets des lunettes et des objectifs</strong> : on choisit l’épaisseur d’une mince couche pour que les lumières réfléchies par ses deux faces s’affaiblissent l’une l’autre. Elle ne peut pas supprimer toutes les couleurs de la même façon ; il reste donc souvent une légère teinte verte ou violette.",
            "<strong>Les ailes bleues des papillons morphos</strong> : les écailles des ailes comportent de nombreuses couches minuscules. Parmi les lumières réfléchies par chaque couche, le bleu se renforce, et les ailes paraissent d’un bleu éclatant.",
            "<strong>Les interféromètres</strong> : ils divisent la lumière en deux puis la réunissent pour mesurer de minuscules différences de longueur. C’est un <a href=\"/fr/learn/beam-splitter/\">miroir semi-réfléchissant</a> qui divise la lumière.",
            "<strong>Les casques à réduction de bruit</strong> : le son est aussi une onde, il interfère donc lui aussi. Le casque produit un son dont les crêtes et les creux sont opposés à ceux du bruit extérieur, ce qui affaiblit le bruit."
          ]
        ],
        [
          "h2",
          "Une scène du jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, il n’y a pas d’interférences. Même quand deux faisceaux se croisent dans la même case, ils n’agissent pas l’un sur l’autre et poursuivent leur chemin. Les vrais faisceaux continuent eux aussi sans changement après s’être croisés. Les interférences n’apparaissent que là où les lumières se superposent. Si des faisceaux se croisent dans une case vide des <a href=\"/fr/daily/\">puzzles de lumière du jour</a>, vérifiez que tous deux sont inchangés de l’autre côté."
        ]
      ],
      "check": [
        {
          "q": "Que sont les interférences lumineuses ?",
          "a": "C’est ce qui se produit quand deux ondes lumineuses ou plus se superposent. Là où une crête rencontre une crête, la lumière devient plus vive, et là où une crête rencontre un creux, elle s’assombrit."
        },
        {
          "q": "Pourquoi une bulle de savon est-elle colorée alors que l’eau savonneuse est transparente ?",
          "a": "Les lumières réfléchies par l’avant et par l’arrière du film se superposent et interfèrent. Les couleurs qui se renforcent ou s’affaiblissent dépendent de l’épaisseur du film et de l’angle sous lequel on regarde."
        },
        {
          "q": "Pourquoi le haut d’un film de savon paraît-il noir avant que le film éclate ?",
          "a": "À cet endroit, le film est extrêmement mince. La lumière réfléchie par l’avant a ses crêtes et ses creux inversés : elle s’annule donc avec la lumière réfléchie par l’arrière. La lumière n’est pas détruite : elle traverse le film."
        },
        {
          "q": "Pourquoi deux lampes de poche ne forment-elles pas de figure d’interférences ?",
          "a": "Dans la lumière de deux lampes distinctes, la position des crêtes et des creux change au hasard et extrêmement vite : la figure ne reste donc jamais au même endroit."
        }
      ],
      "differs": [
        "Dans le jeu, la lumière ne devient ni plus vive ni plus sombre là où deux faisceaux se rencontrent. Les couleurs ne s’additionnent que lorsque des faisceaux atteignent le même cristal.",
        "Les vraies figures d’interférences sont en général très resserrées ou apparaissent dans des films très minces : à l’échelle d’un plateau de jeu, on en remarque donc rarement une par hasard.",
        "La figure du film de savon exagère beaucoup l’épaisseur du film et l’inclinaison entre ses deux faces, qui sont presque parallèles dans un vrai film. Elle ne représente pas non plus la lumière qui sort par l’arrière. Les bandes de couleur ont été calculées pour un film regardé bien en face : un vrai film peut donc avoir un aspect différent."
      ]
    },
    'it': {
      "title": "L’interferenza della luce",
      "seoTitle": "Interferenza della luce: perché le bolle di sapone sono colorate | PRISM",
      "subtitle": "Un esperimento con un bicchiere e acqua saponata · approfondimento",
      "desc": "Perché l’acqua saponata, che è trasparente, appare così colorata in una bolla? Crea una pellicola di sapone su un bicchiere, guarda muoversi le sue bande di colore e scopri come la luce che si sovrappone diventa più intensa o più debole. Poi cerca l’interferenza nelle macchie d’olio e nei rivestimenti delle lenti.",
      "definition": "L’interferenza della luce è ciò che accade quando due o più onde luminose si sovrappongono: dove una cresta incontra una cresta la luce diventa più intensa, e dove una cresta incontra un ventre si fa più buio. I colori di una bolla di sapone nascono dall’interferenza tra la luce riflessa dalla faccia anteriore e quella riflessa dalla faccia posteriore della sua pellicola sottile.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado (lo spessore della pellicola è adatto dalla secondaria in su)",
      "minutes": "30 minuti",
      "materials": "Un bicchiere con l’apertura larga 6-8 cm, se possibile scuro all’interno (se è chiaro, mettici dentro della carta nera), una ciotola bassa o un piatto fondo più largo del bicchiere, un bicchiere d’acqua, 2 cucchiai di detersivo per piatti, 1 cucchiaino di zucchero, carta bianca, una lampada o una finestra luminosa, cellophane rosso e un asciugamano per asciugare eventuali schizzi.",
      "curriculum": "In Inghilterra le scienze del livello KS3 (dagli 11 ai 14 anni) trattano il modo in cui le onde dell’acqua si sommano o si annullano quando si incontrano. Negli Stati Uniti lo standard NGSS HS-PS4-3, per la high school (dai 14 ai 18 anni), confronta il modello ondulatorio e il modello a particelle della luce e porta l’interferenza come uno degli esempi.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "Le bolle di sapone volano qua e là e scoppiano troppo presto per guardarle da vicino. Crea allora una pellicola di sapone piatta sull’apertura di un bicchiere e osservala con calma."
        ],
        [
          "h3",
          "1. Guarda le bande di colore in una pellicola di sapone"
        ],
        [
          "ol",
          [
            "Metti nella ciotola o nel piatto fondo un bicchiere d’acqua, 2 cucchiai di detersivo per piatti e 1 cucchiaino di zucchero e mescola piano, senza fare molta schiuma. Lo zucchero aiuta la pellicola a durare un po’ di più.",
            "Capovolgi il bicchiere, immergi l’apertura nell’acqua saponata e sollevalo lentamente. Sull’apertura si forma una pellicola sottile.",
            "Appoggia il bicchiere su un fianco, in modo che la pellicola stia in verticale. Regola l’angolo finché vedi riflesso nella pellicola un foglio di carta bianca illuminato da una lampada oppure una finestra luminosa.",
            "Tienilo fermo e osserva per circa un minuto. Annota come si dispongono i colori, da che parte si muovono e che aspetto ha il punto più alto poco prima che la pellicola scoppi. Se scoppia presto, creane un’altra."
          ]
        ],
        [
          "p",
          "All’inizio i colori formano dei vortici, poi si dispongono in bande orizzontali. L’acqua saponata scola verso il basso, quindi la pellicola diventa sottile in alto e spessa in basso. Mentre la pellicola continua ad assottigliarsi, le bande scendono. In una pellicola che dura abbastanza a lungo, il punto più alto perde il colore e appare nero. Non è un buco: è il punto in cui la pellicola è diventata estremamente sottile."
        ],
        [
          "h3",
          "2. Guarda attraverso il cellophane rosso"
        ],
        [
          "ol",
          [
            "Crea una nuova pellicola di sapone, mettila in verticale allo stesso modo e aspetta le bande orizzontali.",
            "Piega in due il cellophane rosso, tienilo davanti agli occhi e guarda le bande.",
            "Confronta i colori e il numero di bande con e senza il cellophane."
          ]
        ],
        [
          "p",
          "Attraverso il cellophane i tanti colori spariscono, e si alternano bande rosse e bande scure. Scegliendo solo la luce rossa si vede che diventa più intensa e più debole, ancora e ancora, al variare dello spessore della pellicola."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: non guardare il Sole riflesso nella pellicola né attraverso il cellophane. Se l’acqua saponata ti entra negli occhi, sciacquali subito con acqua, e non bere l’acqua saponata. Se si versa è scivolosa, quindi asciugala subito. Un bicchiere di plastica è più sicuro di uno di vetro."
        ],
        [
          "h2",
          "Che cosa succede quando la luce si sovrappone?"
        ],
        [
          "p",
          "La luce si comporta come un’onda. Come nelle increspature dell’acqua, si ripetono punti alti, detti <strong>creste</strong>, e punti bassi, detti <strong>ventri</strong>, e la distanza tra una cresta e la successiva è la <strong>lunghezza d’onda</strong>. Quando due onde si sovrappongono, le loro altezze si sommano."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-it.svg",
            "alt": "Figura: A sinistra, due onde con le creste e i ventri allineati si sovrappongono e formano un’onda alta il doppio, e la luce è intensa. A destra, le creste di un’onda incontrano i ventri dell’altra e formano una linea piatta di altezza zero, cioè il buio.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Quando una cresta incontra una cresta e la luce si rafforza, si parla di <strong>interferenza costruttiva</strong>. Quando una cresta incontra un ventre e la luce si indebolisce, si parla di <strong>interferenza distruttiva</strong>."
        ],
        [
          "h3",
          "In una pellicola di sapone si sovrappongono due fasci"
        ],
        [
          "p",
          "Una parte della luce che arriva su una pellicola di sapone viene <a href=\"/it/learn/reflection/\">riflessa</a> dalla faccia anteriore. Una parte della luce che entra nella pellicola viene riflessa dalla faccia posteriore ed esce anch’essa davanti. La luce che viene da dietro ha attraversato la pellicola ed è tornata indietro, quindi ha percorso più strada. Questa differenza decide se si incontrano le creste dei due fasci o se una cresta incontra un ventre."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-it.svg",
            "alt": "Figura: La parte sinistra mostra una pellicola di sapone vista di lato, sottile in alto e spessa in basso. Una parte della luce in arrivo si riflette sulla faccia anteriore. Un’altra parte devia entrando nella pellicola, si riflette sulla faccia posteriore ed esce davanti, così i due fasci avanzano fianco a fianco. La parte destra mostra le bande di colore viste di fronte. Con la luce bianca il punto più alto è nero e sotto si susseguono bande di molti colori. Con la sola luce rossa si alternano bande scure e bande rosse. Lo spessore della pellicola è molto esagerato.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "La luce bianca è una mescolanza di molti colori, e ogni colore ha la sua lunghezza d’onda. Perciò a un certo spessore si rafforza la luce blu e a un altro quella rossa. Lo spessore della pellicola cambia da punto a punto, quindi cambia da punto a punto anche il colore. Nell’acqua saponata non c’è nessun colorante."
        ],
        [
          "table",
          [
            [
              "Colore della luce",
              "Lunghezza d’onda nell’aria",
              "Pellicola più sottile che appare più luminosa",
              "Spessore successivo che appare scuro"
            ],
            [
              "Blu",
              "circa 450 nm",
              "circa 85 nm",
              "circa 170 nm"
            ],
            [
              "Verde",
              "circa 530 nm",
              "circa 100 nm",
              "circa 200 nm"
            ],
            [
              "Rosso",
              "circa 650 nm",
              "circa 120 nm",
              "circa 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Un nanometro (nm) è un milionesimo di millimetro. Un capello umano è spesso circa 70.000 nm, quindi una pellicola che mostra dei colori è da decine a centinaia di volte più sottile di un capello. I valori della tabella valgono quando si guarda la pellicola di fronte. Guardando in obliquo, lo stesso spessore mostra un colore diverso."
        ],
        [
          "h3",
          "Perché una pellicola molto sottile appare nera?"
        ],
        [
          "p",
          "In una pellicola estremamente sottile non c’è quasi strada in più da percorrere, quindi ci si potrebbe aspettare che i due fasci siano allineati e appaiano luminosi. Ma quando la luce che viaggia nell’aria si riflette sulla faccia anteriore dell’acqua saponata, le sue creste e i suoi ventri si scambiano, mentre quando si riflette sulla faccia posteriore no. Perciò in una pellicola molto sottile le creste incontrano i ventri per tutti i colori e quasi nessuna luce viene riflessa. La luce che manca non viene distrutta: attraversa la pellicola."
        ],
        [
          "h2",
          "In che cosa è diverso da un arcobaleno?"
        ],
        [
          "p",
          "I colori di un <a href=\"/it/learn/rainbow/\">arcobaleno</a> o di un prisma si separano perché ogni colore devia in misura diversa (<a href=\"/it/learn/dispersion/\">dispersione</a>). I colori di una pellicola di sapone sono ciò che resta quando, nella luce che si sovrappone, alcuni colori si rafforzano e altri si indeboliscono. Ecco perché una pellicola di sapone può mostrare il magenta, un colore che in un arcobaleno non trovi."
        ],
        [
          "h3",
          "Perché due torce non creano nessuna figura?"
        ],
        [
          "p",
          "Se illumini lo stesso punto con due torce, diventa semplicemente più luminoso. Nella luce di due lampade separate le posizioni delle creste e dei ventri cambiano a caso e in modo estremamente rapido, quindi nessuna figura di chiari e scuri dura abbastanza da poterla vedere. In una pellicola di sapone un solo fascio si divide in due e incontra di nuovo sé stesso, perciò le creste e i ventri mantengono una relazione costante. Per un esperimento in cui si sovrappongono torce di colori diversi, vedi <a href=\"/it/learn/light-mixing/\">mescolare luci colorate</a>."
        ],
        [
          "h2",
          "Come si è scoperta l’interferenza?"
        ],
        [
          "p",
          "Isaac Newton misurò con cura i colori delle pellicole sottili e scoprì che il colore è legato allo spessore. Nel 1801 lo scienziato inglese Thomas Young trattò la luce come un’onda e spiegò questi colori come interferenza tra la luce riflessa dalle due facce. Inoltre divise in due un fascio stretto di luce solare, fece sovrapporre le due parti e mostrò che compaiono frange chiare e scure. L’interferenza diventò una prova importante del fatto che la luce si comporta come un’onda."
        ],
        [
          "h2",
          "L’interferenza nella vita quotidiana"
        ],
        [
          "ul",
          [
            "<strong>Olio sulla strada bagnata</strong>: la luce riflessa dalla parte superiore e quella riflessa dalla parte inferiore di uno strato sottile di olio sull’acqua interferiscono e creano figure colorate.",
            "<strong>Rivestimenti antiriflesso di occhiali e obiettivi fotografici</strong>: lo spessore di uno strato sottile è scelto in modo che le luci riflesse dalle sue due facce si indeboliscano a vicenda. Non può eliminare tutti i colori allo stesso modo, quindi spesso resta una leggera sfumatura verde o viola.",
            "<strong>Le ali blu delle farfalle morfo</strong>: le scaglie delle ali hanno molti strati minuscoli. Nella luce riflessa dai vari strati si rafforza il blu, quindi le ali appaiono di un blu brillante.",
            "<strong>Interferometri</strong>: dividono la luce in due e poi la riuniscono per misurare differenze di lunghezza minuscole. A dividere la luce è uno <a href=\"/it/learn/beam-splitter/\">specchio semiriflettente</a>.",
            "<strong>Cuffie con cancellazione del rumore</strong>: anche il suono è un’onda, quindi anche il suono interferisce. Le cuffie producono un suono con creste e ventri opposti a quelli del rumore esterno, e così il rumore si indebolisce."
          ]
        ],
        [
          "h2",
          "Una scena del gioco"
        ],
        [
          "p",
          "Nel puzzle di luce PRISM di A Driven l’interferenza non c’è. Anche quando due fasci si incrociano nella stessa casella, non si influenzano e proseguono per la loro strada. Anche i fasci veri proseguono immutati dopo essersi incrociati. L’interferenza compare solo dove la luce si sovrappone. Se negli <a href=\"/it/daily/\">enigmi del giorno</a> due fasci si incrociano in una casella vuota, controlla che dall’altra parte siano entrambi immutati."
        ]
      ],
      "check": [
        {
          "q": "Che cos’è l’interferenza della luce?",
          "a": "È ciò che accade quando due o più onde luminose si sovrappongono. Dove una cresta incontra una cresta la luce diventa più intensa, e dove una cresta incontra un ventre si fa più buio."
        },
        {
          "q": "Perché una bolla di sapone è colorata se l’acqua saponata è trasparente?",
          "a": "La luce riflessa dalla faccia anteriore e quella riflessa dalla faccia posteriore della pellicola si sovrappongono e interferiscono. Quali colori si rafforzano o si indeboliscono dipende dallo spessore della pellicola e dall’angolo da cui guardi."
        },
        {
          "q": "Perché la parte alta di una pellicola di sapone appare nera prima che scoppi?",
          "a": "Lì la pellicola è estremamente sottile. La luce riflessa dalla faccia anteriore ha le creste e i ventri scambiati, quindi si annulla con la luce riflessa dalla faccia posteriore. La luce non viene distrutta: attraversa la pellicola."
        },
        {
          "q": "Perché due torce non creano una figura di interferenza?",
          "a": "Nella luce di due lampade separate le posizioni delle creste e dei ventri cambiano a caso e in modo estremamente rapido, quindi la figura non resta mai ferma in un punto."
        }
      ],
      "differs": [
        "Nel gioco la luce non diventa più intensa né più debole dove due fasci si incontrano. I colori si sommano solo quando i fasci raggiungono lo stesso cristallo.",
        "Le vere figure di interferenza di solito sono molto fitte o compaiono in pellicole molto sottili, quindi alle dimensioni di un campo di gioco è raro notarne una per caso.",
        "La figura della pellicola di sapone esagera molto lo spessore della pellicola e l’inclinazione tra le sue due facce, che in una pellicola vera sono quasi parallele. Inoltre non riporta la luce che esce dalla faccia posteriore. Le bande di colore sono state calcolate per una pellicola guardata di fronte, quindi una pellicola vera può avere un aspetto diverso."
      ]
    },
    'pt-BR': {
      "title": "A interferência da luz",
      "seoTitle": "Interferência da luz: por que as bolhas de sabão são coloridas | PRISM",
      "subtitle": "Um experimento com um copo e água com sabão · aprofundamento",
      "desc": "Por que a água com sabão, que é transparente, fica tão colorida em uma bolha? Faça uma película de sabão em um copo, veja as faixas de cor se moverem e aprenda como a luz que se sobrepõe fica mais forte ou mais fraca. Depois, encontre a interferência em manchas de óleo e em revestimentos de lentes.",
      "definition": "A interferência da luz é o que acontece quando duas ou mais ondas de luz se sobrepõem: onde uma crista encontra outra crista, a luz fica mais forte, e onde uma crista encontra um vale, fica mais escuro. As cores de uma bolha de sabão vêm da interferência entre a luz refletida na face da frente e a refletida na face de trás da sua película fina.",
      "level": "Do fim dos anos iniciais aos anos finais do Ensino Fundamental (a espessura da película é para os anos finais em diante)",
      "minutes": "30 minutos",
      "materials": "Um copo com a boca de 6 a 8 cm de largura, escuro por dentro, se possível (se for claro, coloque papel preto dentro), uma tigela rasa ou um prato fundo mais largo que o copo, um copo de água, 2 colheres de sopa de detergente, 1 colher de chá de açúcar, papel branco, uma lâmpada ou uma janela clara, papel celofane vermelho e uma toalha para secar o que derramar.",
      "curriculum": "Na Inglaterra, as ciências da etapa KS3 (dos 11 aos 14 anos) tratam de como as ondas na água se somam ou se anulam quando se encontram. Nos Estados Unidos, o padrão NGSS HS-PS4-3, da etapa de high school (dos 14 aos 18 anos), compara o modelo ondulatório e o modelo de partículas da luz e traz a interferência como um dos exemplos.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "As bolhas de sabão flutuam de um lado para o outro e estouram cedo demais para serem vistas de perto. Por isso, faça uma película de sabão plana na boca de um copo e observe com calma."
        ],
        [
          "h3",
          "1. Veja as faixas de cor em uma película de sabão"
        ],
        [
          "ol",
          [
            "Coloque na tigela ou no prato fundo um copo de água, 2 colheres de sopa de detergente e 1 colher de chá de açúcar e mexa devagar, sem fazer muita espuma. O açúcar ajuda a película a durar um pouco mais.",
            "Vire o copo de boca para baixo, mergulhe a boca na água com sabão e levante-o devagar. Uma película fina se forma na boca do copo.",
            "Deite o copo de lado para que a película fique em pé. Ajuste o ângulo até ver refletida na película uma folha de papel branco iluminada por uma lâmpada ou uma janela clara.",
            "Deixe tudo parado e observe por cerca de um minuto. Anote como as cores se organizam, para que lado se movem e como fica a parte mais alta logo antes de a película estourar. Se ela estourar cedo, faça outra."
          ]
        ],
        [
          "p",
          "No começo as cores formam redemoinhos e depois se organizam em faixas horizontais. A água com sabão escorre para baixo, então a película fica fina em cima e grossa embaixo. Conforme a película vai ficando mais fina, as faixas descem. Em uma película que dura bastante, a parte mais alta perde a cor e parece preta. Isso não é um buraco. É o lugar onde a película ficou extremamente fina."
        ],
        [
          "h3",
          "2. Olhe através do celofane vermelho"
        ],
        [
          "ol",
          [
            "Faça uma nova película de sabão, coloque-a em pé do mesmo jeito e espere as faixas horizontais.",
            "Dobre o celofane vermelho ao meio, segure-o na frente dos olhos e olhe para as faixas.",
            "Compare as cores e o número de faixas com e sem o celofane."
          ]
        ],
        [
          "p",
          "Através do celofane, as muitas cores desaparecem, e faixas vermelhas e faixas escuras se alternam. Separando só a luz vermelha, dá para ver que ela fica mais forte e mais fraca várias vezes conforme a espessura da película muda."
        ],
        [
          "note",
          "<strong>Segurança</strong>: não olhe para o Sol refletido na película nem através do celofane. Se entrar água com sabão nos olhos, lave-os com água na mesma hora, e não beba a água com sabão. Quando derramada, ela é escorregadia, então seque-a logo. Um copo de plástico é mais seguro que um de vidro."
        ],
        [
          "h2",
          "O que acontece quando a luz se sobrepõe?"
        ],
        [
          "p",
          "A luz se comporta como uma onda. Como nas ondulações da água, pontos altos, chamados <strong>cristas</strong>, e pontos baixos, chamados <strong>vales</strong>, se repetem, e a distância de uma crista até a seguinte é o <strong>comprimento de onda</strong>. Quando duas ondas se sobrepõem, as alturas delas se somam."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-pt-BR.svg",
            "alt": "Figura: À esquerda, duas ondas com as cristas e os vales alinhados se sobrepõem e formam uma onda com o dobro da altura, e a luz é forte. À direita, as cristas de uma onda encontram os vales da outra e formam uma linha plana de altura zero, que é escuridão.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Quando uma crista encontra outra crista e a luz fica mais forte, isso se chama <strong>interferência construtiva</strong>. Quando uma crista encontra um vale e a luz fica mais fraca, isso se chama <strong>interferência destrutiva</strong>."
        ],
        [
          "h3",
          "Dois feixes se sobrepõem em uma película de sabão"
        ],
        [
          "p",
          "Parte da luz que chega a uma película de sabão é <a href=\"/pt-BR/learn/reflection/\">refletida</a> na face da frente. Parte da luz que entra na película é refletida na face de trás e também sai pela frente. A luz que vem de trás atravessou a película e voltou, então percorreu uma distância maior. Essa diferença decide se as cristas dos dois feixes se encontram ou se uma crista encontra um vale."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-pt-BR.svg",
            "alt": "Figura: O lado esquerdo mostra uma película de sabão vista de lado, fina em cima e grossa embaixo. Parte da luz que chega é refletida na face da frente. Outra parte se desvia ao entrar na película, é refletida na face de trás e sai pela frente, de modo que os dois feixes seguem lado a lado. O lado direito mostra as faixas de cor vistas de frente. Com luz branca, a parte mais alta é preta e abaixo dela vêm faixas de muitas cores. Só com luz vermelha, faixas escuras e faixas vermelhas se alternam. A espessura da película está muito exagerada.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "A luz branca é uma mistura de muitas cores, e cada cor tem seu próprio comprimento de onda. Por isso, a luz azul é reforçada em uma espessura e a luz vermelha em outra. A espessura da película muda de um lugar para outro, então a cor também muda. Não há nenhum corante na água com sabão."
        ],
        [
          "table",
          [
            [
              "Cor da luz",
              "Comprimento de onda no ar",
              "Película mais fina que parece mais clara",
              "Próxima espessura que parece escura"
            ],
            [
              "Azul",
              "cerca de 450 nm",
              "cerca de 85 nm",
              "cerca de 170 nm"
            ],
            [
              "Verde",
              "cerca de 530 nm",
              "cerca de 100 nm",
              "cerca de 200 nm"
            ],
            [
              "Vermelho",
              "cerca de 650 nm",
              "cerca de 120 nm",
              "cerca de 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Um nanômetro (nm) é um milionésimo de milímetro. Um fio de cabelo humano tem cerca de 70.000 nm de espessura, então uma película que mostra cores é de dezenas a centenas de vezes mais fina que um fio de cabelo. Os valores da tabela valem para quem olha a película bem de frente. Olhando inclinado, a mesma espessura mostra outra cor."
        ],
        [
          "h3",
          "Por que uma película muito fina parece preta?"
        ],
        [
          "p",
          "Em uma película extremamente fina quase não há distância a mais para percorrer, então seria de esperar que os dois feixes ficassem alinhados e parecessem claros. Mas, quando a luz que vem pelo ar é refletida na face da frente da água com sabão, suas cristas e seus vales se invertem, e quando é refletida na face de trás, não. Por isso, em uma película muito fina, as cristas encontram os vales em todas as cores e quase nenhuma luz é refletida. A luz que falta não é destruída. Ela atravessa a película."
        ],
        [
          "h2",
          "Qual é a diferença para um arco-íris?"
        ],
        [
          "p",
          "As cores de um <a href=\"/pt-BR/learn/rainbow/\">arco-íris</a> ou de um prisma se separam porque cada cor se desvia em uma medida diferente (<a href=\"/pt-BR/learn/dispersion/\">dispersão</a>). As cores de uma película de sabão são o que sobra quando, na luz que se sobrepõe, algumas cores ficam mais fortes e outras, mais fracas. É por isso que uma película de sabão pode mostrar magenta, uma cor que você não encontra em um arco-íris."
        ],
        [
          "h3",
          "Por que duas lanternas não formam nenhum padrão?"
        ],
        [
          "p",
          "Ilumine o mesmo ponto com duas lanternas e ele simplesmente fica mais claro. Na luz de duas lâmpadas separadas, as posições das cristas e dos vales mudam ao acaso e com extrema rapidez, então nenhum padrão de claro e escuro dura o bastante para ser visto. Em uma película de sabão, um único feixe se divide em dois e se encontra consigo mesmo de novo, por isso as cristas e os vales mantêm uma relação constante. Para um experimento que sobrepõe lanternas de cores diferentes, veja a <a href=\"/pt-BR/learn/light-mixing/\">mistura de luzes coloridas</a>."
        ],
        [
          "h2",
          "Como descobriram a interferência?"
        ],
        [
          "p",
          "Isaac Newton mediu com cuidado as cores de películas finas e descobriu que a cor está ligada à espessura. Em 1801, o cientista inglês Thomas Young tratou a luz como uma onda e explicou essas cores como interferência entre a luz refletida nas duas faces. Ele também dividiu em dois um feixe estreito de luz do Sol, deixou as partes se sobreporem e mostrou que aparecem franjas claras e escuras. A interferência se tornou uma evidência importante de que a luz se comporta como uma onda."
        ],
        [
          "h2",
          "A interferência no dia a dia"
        ],
        [
          "ul",
          [
            "<strong>Óleo no asfalto molhado</strong>: a luz refletida em cima e a refletida embaixo de uma camada fina de óleo sobre a água interferem e formam desenhos coloridos.",
            "<strong>Revestimentos antirreflexo de óculos e lentes de câmera</strong>: a espessura de uma camada fina é escolhida para que as luzes refletidas nas duas faces se enfraqueçam uma à outra. Ela não consegue eliminar todas as cores por igual, então muitas vezes sobra um leve tom verde ou roxo.",
            "<strong>As asas azuis das borboletas morfo</strong>: as escamas das asas têm muitas camadas minúsculas. Na luz refletida pelas várias camadas, o azul é reforçado, e por isso as asas parecem de um azul brilhante.",
            "<strong>Interferômetros</strong>: eles dividem a luz em duas partes e as juntam de novo para medir diferenças minúsculas de comprimento. Quem divide a luz é um <a href=\"/pt-BR/learn/beam-splitter/\">espelho semitransparente</a>.",
            "<strong>Fones com cancelamento de ruído</strong>: o som também é uma onda, então também interfere. Os fones produzem um som com cristas e vales opostos aos do ruído de fora, o que enfraquece o ruído."
          ]
        ],
        [
          "h2",
          "Uma cena do jogo"
        ],
        [
          "p",
          "No quebra-cabeça de luz PRISM, da A Driven, não há interferência. Mesmo quando dois feixes se cruzam na mesma casa, um não afeta o outro e os dois seguem seu caminho. Os feixes de verdade também seguem sem mudança depois de se cruzarem. A interferência só aparece onde a luz se sobrepõe. Se houver feixes que se cruzam em uma casa vazia dos <a href=\"/pt-BR/daily/\">quebra-cabeças de luz do dia</a>, confira se os dois continuam iguais do outro lado."
        ]
      ],
      "check": [
        {
          "q": "O que é a interferência da luz?",
          "a": "É o que acontece quando duas ou mais ondas de luz se sobrepõem. Onde uma crista encontra outra crista, a luz fica mais forte, e onde uma crista encontra um vale, fica mais escuro."
        },
        {
          "q": "Por que uma bolha de sabão é colorida se a água com sabão é transparente?",
          "a": "A luz refletida na face da frente e a refletida na face de trás da película se sobrepõem e interferem. Quais cores ficam mais fortes ou mais fracas depende da espessura da película e do ângulo de onde você olha."
        },
        {
          "q": "Por que o alto de uma película de sabão parece preto antes de ela estourar?",
          "a": "Ali a película é extremamente fina. A luz refletida na face da frente tem as cristas e os vales invertidos, então ela se anula com a luz refletida na face de trás. A luz não é destruída. Ela atravessa a película."
        },
        {
          "q": "Por que duas lanternas não formam um padrão de interferência?",
          "a": "Na luz de duas lâmpadas separadas, as posições das cristas e dos vales mudam ao acaso e com extrema rapidez, então o padrão nunca fica parado em um lugar."
        }
      ],
      "differs": [
        "No jogo, a luz não fica mais forte nem mais fraca onde dois feixes se encontram. As cores só se somam quando os feixes chegam ao mesmo cristal.",
        "Os padrões de interferência reais costumam ter franjas muito próximas ou aparecer em películas muito finas, então seria raro notar um por acaso no tamanho de um tabuleiro de jogo.",
        "A figura da película de sabão exagera muito a espessura da película e a inclinação entre as duas faces, que são quase paralelas em uma película de verdade. Ela também não mostra a luz que sai pela face de trás. As faixas de cor foram calculadas para uma película vista bem de frente, então uma película de verdade pode parecer diferente."
      ]
    },
    'id': {
      "title": "Interferensi cahaya",
      "seoTitle": "Interferensi cahaya: mengapa gelembung sabun berwarna-warni? | PRISM",
      "subtitle": "Percobaan dengan gelas dan air sabun · topik pengayaan",
      "desc": "Mengapa air sabun yang bening tampak berwarna-warni saat menjadi gelembung? Buat selaput sabun di mulut gelas, amati pita warnanya bergerak, dan pelajari bagaimana cahaya yang bertumpuk menjadi lebih terang atau lebih gelap. Lalu temukan interferensi pada lapisan minyak dan lapisan lensa.",
      "definition": "Interferensi cahaya adalah peristiwa yang terjadi ketika dua gelombang cahaya atau lebih bertumpuk: di tempat puncak bertemu puncak cahaya menjadi lebih terang, dan di tempat puncak bertemu lembah cahaya menjadi lebih gelap. Warna gelembung sabun berasal dari interferensi antara cahaya yang dipantulkan oleh permukaan depan dan permukaan belakang selaputnya yang tipis.",
      "level": "SD kelas atas sampai SMP (ketebalan selaput untuk SMP ke atas)",
      "minutes": "30 menit",
      "materials": "Gelas dengan mulut selebar 6 sampai 8 cm, sebaiknya yang bagian dalamnya gelap (kalau warnanya terang, masukkan kertas hitam ke dalamnya), mangkuk dangkal atau piring cekung yang lebih lebar daripada gelas, segelas air, 2 sendok makan sabun cuci piring cair, 1 sendok teh gula, kertas putih, lampu atau jendela yang terang, selofan merah, dan lap untuk tumpahan.",
      "curriculum": "Di Inggris (England), pelajaran sains KS3 (usia 11 sampai 14 tahun) membahas bagaimana gelombang air saling menguatkan atau saling menghapus ketika bertemu. Di Amerika Serikat, standar SMA NGSS HS-PS4-3 membandingkan model gelombang dan model partikel cahaya, dan menyebut interferensi sebagai salah satu contohnya.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Gelembung sabun melayang ke sana kemari dan terlalu cepat pecah untuk diamati dari dekat. Karena itu, buatlah selaput sabun yang datar di mulut gelas dan amati dengan santai."
        ],
        [
          "h3",
          "1. Mengamati pita warna pada selaput sabun"
        ],
        [
          "ol",
          [
            "Tuangkan segelas air, 2 sendok makan sabun cuci piring, dan 1 sendok teh gula ke dalam mangkuk atau piring cekung, lalu aduk pelan-pelan supaya tidak banyak berbusa. Gula membuat selaput bertahan sedikit lebih lama.",
            "Balikkan gelas, celupkan mulutnya ke air sabun, lalu angkat perlahan. Selaput tipis terbentuk di mulut gelas.",
            "Rebahkan gelas ke samping supaya selaputnya berdiri tegak. Atur sudutnya sampai kamu melihat pantulan kertas putih yang disinari lampu atau pantulan jendela yang terang pada selaput.",
            "Biarkan diam dan amati selama kira-kira satu menit. Catat bagaimana warna-warnanya berderet, ke arah mana warna itu bergerak, dan seperti apa bagian paling atas tepat sebelum selaput pecah. Kalau pecah terlalu cepat, buat lagi yang baru."
          ]
        ],
        [
          "p",
          "Awalnya warna-warna itu berputar-putar, lalu lama-lama menjadi pita mendatar. Air sabun mengalir ke bawah, sehingga selaput menjadi tipis di atas dan tebal di bawah. Selagi selaput makin tipis, pita-pita itu bergerak turun. Pada selaput yang bertahan cukup lama, bagian paling atas kehilangan warnanya dan tampak hitam. Itu bukan lubang, melainkan bagian selaput yang sudah menjadi sangat tipis."
        ],
        [
          "h3",
          "2. Melihat lewat selofan merah"
        ],
        [
          "ol",
          [
            "Buat selaput sabun baru, tegakkan dengan cara yang sama, dan tunggu sampai pita mendatarnya muncul.",
            "Lipat selofan merah menjadi dua lapis, pegang di depan matamu, lalu lihat pita-pitanya.",
            "Bandingkan warna dan banyaknya pita dengan selofan dan tanpa selofan."
          ]
        ],
        [
          "p",
          "Lewat selofan, warna yang bermacam-macam itu hilang, dan pita merah serta pita gelap muncul bergantian. Dengan memilih cahaya merah saja, terlihat bahwa cahaya itu berulang kali menjadi terang dan gelap mengikuti perubahan tebal selaput."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: jangan melihat Matahari, baik pantulannya pada selaput maupun lewat selofan. Kalau air sabun masuk ke mata, segera bilas dengan air, dan jangan meminum air sabun. Air sabun yang tumpah itu licin, jadi segera lap. Gelas plastik lebih aman daripada gelas kaca."
        ],
        [
          "h2",
          "Apa yang terjadi ketika cahaya bertumpuk?"
        ],
        [
          "p",
          "Cahaya bersifat seperti gelombang. Seperti pada riak air, titik tinggi yang disebut <strong>puncak</strong> dan titik rendah yang disebut <strong>lembah</strong> muncul berulang-ulang, dan jarak dari satu puncak ke puncak berikutnya disebut <strong>panjang gelombang</strong>. Ketika dua gelombang bertumpuk, ketinggiannya dijumlahkan."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-id.svg",
            "alt": "Gambar: Di sebelah kiri, dua gelombang yang puncak dan lembahnya sejajar bertumpuk menjadi gelombang yang dua kali lebih tinggi, dan cahayanya terang. Di sebelah kanan, puncak gelombang yang satu bertemu lembah gelombang yang lain dan menghasilkan garis datar dengan ketinggian nol, yaitu gelap.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Ketika puncak bertemu puncak dan cahaya menjadi lebih kuat, peristiwa itu disebut <strong>interferensi konstruktif</strong> (saling menguatkan). Ketika puncak bertemu lembah dan cahaya menjadi lebih lemah, peristiwa itu disebut <strong>interferensi destruktif</strong> (saling melemahkan)."
        ],
        [
          "h3",
          "Dua berkas cahaya bertumpuk pada selaput sabun"
        ],
        [
          "p",
          "Sebagian cahaya yang sampai ke selaput sabun <a href=\"/id/learn/reflection/\">dipantulkan</a> oleh permukaan depannya. Sebagian cahaya yang masuk ke dalam selaput dipantulkan oleh permukaan belakang dan ikut keluar lewat depan. Cahaya dari belakang sudah menembus selaput lalu kembali, jadi jarak yang ditempuhnya lebih jauh. Selisih inilah yang menentukan apakah puncak kedua cahaya itu bertemu, atau puncak bertemu lembah."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-id.svg",
            "alt": "Gambar: Bagian kiri menunjukkan selaput sabun dari samping, tipis di atas dan tebal di bawah. Sebagian cahaya yang datang dipantulkan oleh permukaan depan. Sebagian lagi berbelok masuk ke dalam selaput, dipantulkan oleh permukaan belakang, lalu keluar lewat depan, sehingga kedua berkas cahaya merambat berdampingan. Bagian kanan menunjukkan pita warna yang terlihat dari depan. Dalam cahaya putih, bagian paling atas hitam dan di bawahnya berderet pita dengan banyak warna. Dalam cahaya merah saja, pita gelap dan pita merah muncul bergantian. Tebal selaput sangat dibesar-besarkan.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "Cahaya putih adalah campuran banyak warna, dan setiap warna punya panjang gelombangnya sendiri. Jadi, pada ketebalan tertentu cahaya birulah yang menguat, dan pada ketebalan lain cahaya merah. Tebal selaput berbeda dari satu tempat ke tempat lain, sehingga warnanya pun berbeda-beda. Tidak ada pewarna di dalam air sabun itu."
        ],
        [
          "table",
          [
            [
              "Warna cahaya",
              "Panjang gelombang di udara",
              "Selaput paling tipis yang tampak paling terang",
              "Ketebalan berikutnya yang tampak gelap"
            ],
            [
              "Biru",
              "sekitar 450 nm",
              "sekitar 85 nm",
              "sekitar 170 nm"
            ],
            [
              "Hijau",
              "sekitar 530 nm",
              "sekitar 100 nm",
              "sekitar 200 nm"
            ],
            [
              "Merah",
              "sekitar 650 nm",
              "sekitar 120 nm",
              "sekitar 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Satu nanometer (nm) adalah sepersejuta milimeter. Tebal rambut manusia sekitar 70.000 nm, jadi selaput yang menampakkan warna puluhan sampai ratusan kali lebih tipis daripada rambut. Angka dalam tabel berlaku kalau selaput dilihat tegak lurus dari depan. Kalau dilihat miring, ketebalan yang sama menampakkan warna yang berbeda."
        ],
        [
          "h3",
          "Mengapa selaput yang sangat tipis tampak hitam?"
        ],
        [
          "p",
          "Pada selaput yang luar biasa tipis hampir tidak ada jarak tambahan yang harus ditempuh, jadi kamu mungkin mengira puncak kedua cahaya akan bertemu dan tampak terang. Namun, ketika cahaya di udara dipantulkan oleh permukaan depan air sabun, puncak dan lembahnya tertukar, sedangkan ketika dipantulkan oleh permukaan belakang tidak tertukar. Jadi, pada selaput yang sangat tipis, puncak bertemu lembah untuk semua warna dan hampir tidak ada cahaya yang dipantulkan. Cahaya yang tidak terpantul itu tidak musnah, melainkan menembus selaput."
        ],
        [
          "h2",
          "Apa bedanya dengan pelangi?"
        ],
        [
          "p",
          "Warna <a href=\"/id/learn/rainbow/\">pelangi</a> atau prisma terpisah karena setiap warna dibelokkan dengan besar yang berbeda (<a href=\"/id/learn/dispersion/\">dispersi</a>). Warna selaput sabun adalah warna yang tersisa ketika sebagian warna dalam cahaya yang bertumpuk menguat dan sebagian lagi melemah. Itulah sebabnya selaput sabun bisa menampakkan magenta, warna yang tidak ada pada pelangi."
        ],
        [
          "h3",
          "Mengapa dua senter tidak menghasilkan pola?"
        ],
        [
          "p",
          "Sorotkan dua senter ke tempat yang sama, dan tempat itu hanya menjadi lebih terang. Pada cahaya dari dua lampu yang berbeda, posisi puncak dan lembah berubah secara acak dan sangat cepat, sehingga tidak ada pola terang dan gelap yang bertahan cukup lama untuk dilihat. Pada selaput sabun, satu cahaya terbagi dua lalu bertemu lagi dengan dirinya sendiri, sehingga hubungan antara puncak dan lembahnya tetap. Percobaan menumpuk cahaya senter yang berbeda warna ada di halaman <a href=\"/id/learn/light-mixing/\">pencampuran cahaya berwarna</a>."
        ],
        [
          "h2",
          "Bagaimana interferensi ditemukan?"
        ],
        [
          "p",
          "Isaac Newton mengukur warna selaput tipis dengan teliti dan menemukan bahwa warna berkaitan dengan ketebalan. Pada tahun 1801, ilmuwan Inggris Thomas Young memandang cahaya sebagai gelombang dan menjelaskan warna-warna itu sebagai interferensi antara cahaya yang dipantulkan oleh kedua permukaan. Ia juga membagi seberkas sinar matahari yang sempit menjadi dua, membuat keduanya bertumpuk, dan menunjukkan bahwa muncul garis-garis terang dan gelap. Interferensi menjadi bukti penting bahwa cahaya bersifat seperti gelombang."
        ],
        [
          "h2",
          "Interferensi dalam kehidupan sehari-hari"
        ],
        [
          "ul",
          [
            "<strong>Minyak di jalan yang basah</strong>: cahaya yang dipantulkan oleh permukaan atas dan permukaan bawah lapisan minyak tipis di atas air berinterferensi dan membentuk pola berwarna-warni.",
            "<strong>Lapisan antipantul pada kacamata dan lensa kamera</strong>: tebal lapisan tipis ini dipilih supaya cahaya yang dipantulkan oleh kedua permukaannya saling melemahkan. Lapisan ini tidak bisa menghilangkan semua warna sama rata, jadi sering tersisa sedikit warna hijau atau ungu.",
            "<strong>Sayap biru kupu-kupu morpho</strong>: sisik pada sayapnya memiliki banyak lapisan yang sangat kecil. Di antara cahaya yang dipantulkan oleh tiap lapisan, cahaya biru saling menguatkan sehingga sayapnya tampak biru cerah.",
            "<strong>Interferometer</strong>: alat ini membagi cahaya menjadi dua lalu menyatukannya lagi untuk mengukur selisih panjang yang sangat kecil. Yang membagi cahayanya adalah <a href=\"/id/learn/beam-splitter/\">cermin setengah tembus</a>.",
            "<strong>Headphone peredam bising</strong>: bunyi juga gelombang, jadi bunyi pun berinterferensi. Headphone ini mengeluarkan bunyi yang puncak dan lembahnya berlawanan dengan kebisingan dari luar, sehingga kebisingan itu melemah."
          ]
        ],
        [
          "h2",
          "Adegan dalam game"
        ],
        [
          "p",
          "Di PRISM, puzzle cahaya buatan A Driven, tidak ada interferensi. Walaupun dua berkas cahaya bersilangan di petak yang sama, keduanya tidak saling memengaruhi dan terus melaju di jalurnya. Berkas cahaya sungguhan juga terus melaju tanpa berubah setelah bersilangan. Interferensi hanya muncul di tempat cahaya bertumpuk. Kalau ada cahaya yang bersilangan di petak kosong pada <a href=\"/id/daily/\">puzzle cahaya hari ini</a>, periksa apakah keduanya tetap sama setelah melewatinya."
        ]
      ],
      "check": [
        {
          "q": "Apa itu interferensi cahaya?",
          "a": "Peristiwa yang terjadi ketika dua gelombang cahaya atau lebih bertumpuk. Di tempat puncak bertemu puncak cahaya menjadi lebih terang, dan di tempat puncak bertemu lembah cahaya menjadi lebih gelap."
        },
        {
          "q": "Mengapa gelembung sabun berwarna-warni padahal air sabun bening?",
          "a": "Cahaya yang dipantulkan oleh permukaan depan dan belakang selaput bertumpuk dan berinterferensi. Warna mana yang menguat atau melemah bergantung pada tebal selaput dan sudut pandangmu."
        },
        {
          "q": "Mengapa bagian atas selaput sabun tampak hitam sebelum pecah?",
          "a": "Selaput di bagian itu sangat tipis. Puncak dan lembah cahaya yang dipantulkan oleh permukaan depan tertukar, sehingga cahaya itu dan cahaya yang dipantulkan oleh permukaan belakang saling menghapus. Cahayanya tidak musnah, melainkan menembus selaput."
        },
        {
          "q": "Mengapa dua senter tidak menghasilkan pola interferensi?",
          "a": "Pada cahaya dari dua lampu yang berbeda, posisi puncak dan lembah berubah secara acak dan sangat cepat, sehingga polanya tidak pernah menetap di satu tempat."
        }
      ],
      "differs": [
        "Dalam game, cahaya tidak menjadi lebih terang atau lebih gelap di tempat dua berkas bertemu. Warna hanya dijumlahkan kalau berkas-berkas itu sampai ke kristal yang sama.",
        "Pola interferensi yang sesungguhnya biasanya sangat rapat atau muncul pada selaput yang sangat tipis, jadi jarang terlihat secara kebetulan pada ukuran sebesar papan game.",
        "Gambar selaput sabun sangat membesar-besarkan tebal selaput dan kemiringan antara kedua permukaannya, padahal pada selaput sungguhan keduanya hampir sejajar. Gambar itu juga tidak menampilkan cahaya yang keluar lewat permukaan belakang. Pita warnanya dihitung untuk selaput yang dilihat tegak lurus dari depan, jadi selaput sungguhan bisa tampak berbeda."
      ]
    },
    'de': {
      "title": "Interferenz des Lichts",
      "seoTitle": "Interferenz des Lichts: Warum sind Seifenblasen bunt? | PRISM",
      "subtitle": "Versuch mit Becher und Seifenwasser · Vertiefung",
      "desc": "Warum sieht klares Seifenwasser in einer Seifenblase so bunt aus? Spanne eine Seifenhaut über einen Becher, beobachte, wie ihre Farbstreifen wandern, und erfahre, wie Licht heller oder dunkler wird, wenn es sich überlagert. Danach findest du Interferenz in Ölfilmen und auf beschichteten Linsen.",
      "definition": "Interferenz des Lichts entsteht, wenn sich zwei oder mehr Lichtwellen überlagern: Wo Wellenberg auf Wellenberg trifft, wird das Licht heller, und wo Wellenberg auf Wellental trifft, wird es dunkler. Die Farben einer Seifenblase entstehen durch Interferenz zwischen dem Licht, das an der Vorderseite, und dem Licht, das an der Rückseite ihrer dünnen Haut reflektiert wird.",
      "level": "Ab Ende der Grundschule bis Sekundarstufe I (die Dicke der Seifenhaut passt ab der Sekundarstufe I)",
      "minutes": "30 Minuten",
      "materials": "Ein Becher mit 6 bis 8 cm breiter Öffnung, innen möglichst dunkel (in einen hellen legst du schwarzes Papier), eine flache Schüssel oder ein tiefer Teller, breiter als der Becher, ein Becher Wasser, 2 Esslöffel Spülmittel, 1 Teelöffel Zucker, weißes Papier, eine Lampe oder ein helles Fenster, rote Transparentfolie (Cellophan) und ein Tuch zum Aufwischen.",
      "curriculum": "In England geht es im Fach Naturwissenschaften der KS3 (11 bis 14 Jahre) auch darum, wie sich Wasserwellen verstärken oder auslöschen, wenn sie aufeinandertreffen. In den USA vergleicht der Highschool-Standard NGSS HS-PS4-3 das Wellenmodell und das Teilchenmodell des Lichts und nennt Interferenz als ein Beispiel.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Seifenblasen schweben umher und platzen zu schnell, um sie genau anzusehen. Spann deshalb eine flache Seifenhaut über die Öffnung eines Bechers und nimm dir Zeit."
        ],
        [
          "h3",
          "1. Farbstreifen in einer Seifenhaut beobachten"
        ],
        [
          "ol",
          [
            "Gib einen Becher Wasser, 2 Esslöffel Spülmittel und 1 Teelöffel Zucker in die Schüssel oder den tiefen Teller und rühr vorsichtig um, sodass nicht viel Schaum entsteht. Durch den Zucker hält die Haut etwas länger.",
            "Dreh den Becher um, tauch die Öffnung ins Seifenwasser und heb ihn langsam wieder heraus. Über der Öffnung spannt sich eine dünne Haut.",
            "Leg den Becher auf die Seite, sodass die Haut senkrecht steht. Verändere den Winkel, bis sich ein von einer Lampe beleuchtetes weißes Blatt oder ein helles Fenster in der Haut spiegelt.",
            "Lass alles still liegen und beobachte etwa eine Minute lang. Schreib auf, wie sich die Farben anordnen, in welche Richtung sie wandern und wie der oberste Rand aussieht, kurz bevor die Haut platzt. Wenn sie zu früh platzt, mach eine neue."
          ]
        ],
        [
          "p",
          "Zuerst wirbeln die Farben durcheinander, dann ordnen sie sich zu waagerechten Streifen. Das Seifenwasser fließt nach unten, deshalb wird die Haut oben dünn und unten dick. Während sie immer dünner wird, wandern die Streifen nach unten. Hält die Haut lange genug, verliert der oberste Rand seine Farbe und sieht schwarz aus. Das ist kein Loch, sondern die Stelle, an der die Haut extrem dünn geworden ist."
        ],
        [
          "h3",
          "2. Durch rote Folie schauen"
        ],
        [
          "ol",
          [
            "Mach eine neue Seifenhaut, stell sie genauso senkrecht und warte auf die waagerechten Streifen.",
            "Falte die rote Folie doppelt, halte sie vor die Augen und sieh dir die Streifen an.",
            "Vergleiche Farben und Anzahl der Streifen mit und ohne Folie."
          ]
        ],
        [
          "p",
          "Durch die Folie verschwinden die vielen Farben, und rote und dunkle Streifen wechseln sich ab. Wenn man nur das rote Licht herausgreift, zeigt sich, dass es mit der Dicke der Haut immer wieder heller und dunkler wird."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Schau nicht in die Sonne, weder in ihr Spiegelbild in der Seifenhaut noch durch die Folie. Wenn Seifenwasser in die Augen kommt, spül sie sofort mit Wasser aus, und trink das Seifenwasser nicht. Verschüttetes Seifenwasser ist rutschig, wisch es deshalb gleich auf. Ein Plastikbecher ist sicherer als ein Glas."
        ],
        [
          "h2",
          "Was passiert, wenn sich Licht überlagert?"
        ],
        [
          "p",
          "Licht verhält sich wie eine Welle. Wie bei Wellen auf dem Wasser wiederholen sich hohe Stellen, die <strong>Wellenberge</strong>, und tiefe Stellen, die <strong>Wellentäler</strong>, und der Abstand von einem Wellenberg zum nächsten ist die <strong>Wellenlänge</strong>. Wenn sich zwei Wellen überlagern, addieren sich ihre Höhen."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-de.svg",
            "alt": "Abbildung: Links überlagern sich zwei Wellen, deren Berge und Täler an denselben Stellen liegen, zu einer doppelt so hohen Welle, und das Licht ist hell. Rechts treffen die Berge der einen Welle auf die Täler der anderen und ergeben eine flache Linie mit der Höhe null, also Dunkelheit.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Trifft Wellenberg auf Wellenberg und wird das Licht stärker, nennt man das <strong>konstruktive Interferenz</strong>. Trifft Wellenberg auf Wellental und wird das Licht schwächer, nennt man das <strong>destruktive Interferenz</strong>."
        ],
        [
          "h3",
          "In einer Seifenhaut überlagern sich zwei Strahlen"
        ],
        [
          "p",
          "Ein Teil des Lichts, das auf eine Seifenhaut trifft, wird an ihrer vorderen Oberfläche <a href=\"/de/learn/reflection/\">reflektiert</a>. Von dem Licht, das in die Haut eindringt, wird ein Teil an der hinteren Oberfläche reflektiert und kommt ebenfalls vorn heraus. Das Licht von hinten ist durch die Haut und wieder zurück gelaufen, sein Weg war also länger. Dieser Unterschied entscheidet, ob die Wellenberge der beiden Strahlen aufeinandertreffen oder ein Wellenberg auf ein Wellental."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-de.svg",
            "alt": "Abbildung: Links ist eine Seifenhaut von der Seite zu sehen, oben dünn und unten dick. Ein Teil des einfallenden Lichts wird an der vorderen Oberfläche reflektiert. Ein Teil wird in die Haut hinein gebrochen, an der hinteren Oberfläche reflektiert und tritt vorn wieder aus, sodass die beiden Strahlen nebeneinander weiterlaufen. Rechts sind die Farbstreifen von vorn zu sehen. In weißem Licht ist der oberste Rand schwarz, und darunter folgen Streifen in vielen Farben. Bei ausschließlich rotem Licht wechseln sich dunkle und rote Streifen ab. Die Dicke der Haut ist stark übertrieben.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "Weißes Licht ist eine Mischung aus vielen Farben, und jede Farbe hat ihre eigene Wellenlänge. Deshalb wird bei einer Dicke blaues Licht verstärkt und bei einer anderen rotes. Die Haut ist nicht überall gleich dick, also ist auch die Farbe von Stelle zu Stelle anders. Im Seifenwasser ist kein Farbstoff."
        ],
        [
          "table",
          [
            [
              "Farbe des Lichts",
              "Wellenlänge in Luft",
              "Dünnste Haut, die am hellsten aussieht",
              "Nächste Dicke, die dunkel aussieht"
            ],
            [
              "Blau",
              "etwa 450 nm",
              "etwa 85 nm",
              "etwa 170 nm"
            ],
            [
              "Grün",
              "etwa 530 nm",
              "etwa 100 nm",
              "etwa 200 nm"
            ],
            [
              "Rot",
              "etwa 650 nm",
              "etwa 120 nm",
              "etwa 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Ein Nanometer (nm) ist ein millionstel Millimeter. Ein menschliches Haar ist etwa 70.000 nm dick, eine Haut, die Farben zeigt, ist also Dutzende bis Hunderte Male dünner als ein Haar. Die Werte in der Tabelle gelten, wenn man gerade von vorn auf die Haut schaut. Schräg betrachtet zeigt dieselbe Dicke eine andere Farbe."
        ],
        [
          "h3",
          "Warum sieht eine sehr dünne Haut schwarz aus?"
        ],
        [
          "p",
          "In einer extrem dünnen Haut gibt es fast keinen zusätzlichen Weg, also könnte man erwarten, dass die Wellenberge der beiden Strahlen aufeinandertreffen und es hell aussieht. Wenn Licht aus der Luft aber an der Vorderseite des Seifenwassers reflektiert wird, vertauschen sich seine Wellenberge und Wellentäler, bei der Reflexion an der hinteren Oberfläche dagegen nicht. In einer sehr dünnen Haut trifft deshalb bei jeder Farbe Wellenberg auf Wellental, und es wird fast kein Licht reflektiert. Das fehlende Licht ist nicht vernichtet, es geht durch die Haut hindurch."
        ],
        [
          "h2",
          "Was ist anders als beim Regenbogen?"
        ],
        [
          "p",
          "Die Farben eines <a href=\"/de/learn/rainbow/\">Regenbogens</a> oder eines Prismas trennen sich, weil jede Farbe unterschiedlich stark gebrochen wird (<a href=\"/de/learn/dispersion/\">Dispersion</a>). Die Farben einer Seifenhaut sind das, was übrig bleibt, wenn im überlagerten Licht manche Farben stärker und andere schwächer werden. Deshalb kann eine Seifenhaut Magenta zeigen, eine Farbe, die im Regenbogen nicht vorkommt."
        ],
        [
          "h3",
          "Warum erzeugen zwei Taschenlampen kein Muster?"
        ],
        [
          "p",
          "Leuchte mit zwei Taschenlampen auf dieselbe Stelle, und es wird einfach heller. Im Licht zweier getrennter Lampen verschieben sich die Wellenberge und Wellentäler zufällig und extrem schnell, sodass kein Muster aus Hell und Dunkel lange genug bleibt, um es zu sehen. In einer Seifenhaut wird ein Strahl in zwei geteilt und trifft wieder auf sich selbst, deshalb bleiben Wellenberge und Wellentäler in einem festen Verhältnis zueinander. Einen Versuch, bei dem sich das Licht verschiedenfarbiger Taschenlampen überlagert, findest du unter <a href=\"/de/learn/light-mixing/\">Farbiges Licht mischen</a>."
        ],
        [
          "h2",
          "Wie hat man die Interferenz entdeckt?"
        ],
        [
          "p",
          "Isaac Newton vermaß sorgfältig die Farben dünner Schichten und fand heraus, dass Farbe und Dicke zusammenhängen. 1801 betrachtete der englische Wissenschaftler Thomas Young Licht als Welle und erklärte diese Farben als Interferenz des Lichts, das an den beiden Oberflächen reflektiert wird. Er teilte auch einen schmalen Sonnenstrahl in zwei Teile, ließ sie sich überlagern und zeigte, dass dabei helle und dunkle Streifen entstehen. Die Interferenz wurde zu einem wichtigen Beleg dafür, dass sich Licht wie eine Welle verhält."
        ],
        [
          "h2",
          "Interferenz im Alltag"
        ],
        [
          "ul",
          [
            "<strong>Öl auf nasser Straße</strong>: Licht, das an der Oberseite und an der Unterseite einer dünnen Ölschicht auf Wasser reflektiert wird, interferiert und bildet bunte Muster.",
            "<strong>Entspiegelung von Brillen und Kameraobjektiven</strong>: Die Dicke einer dünnen Schicht wird so gewählt, dass sich das an ihren beiden Oberflächen reflektierte Licht gegenseitig abschwächt. Nicht alle Farben lassen sich gleich gut beseitigen, deshalb bleibt oft ein schwacher grüner oder violetter Schimmer.",
            "<strong>Die blauen Flügel der Morphofalter</strong>: Die Schuppen auf den Flügeln haben viele winzige Schichten. Im Licht, das von den einzelnen Schichten reflektiert wird, verstärkt sich das blaue, deshalb leuchten die Flügel in kräftigem Blau.",
            "<strong>Interferometer</strong>: Sie teilen Licht in zwei Teile und führen es wieder zusammen, um winzige Längenunterschiede zu messen. Geteilt wird das Licht von einem <a href=\"/de/learn/beam-splitter/\">halbdurchlässigen Spiegel</a>.",
            "<strong>Kopfhörer mit Geräuschunterdrückung</strong>: Auch Schall ist eine Welle, also interferiert er ebenfalls. Die Kopfhörer erzeugen Schall, dessen Wellenberge und Wellentäler denen des Lärms von außen entgegengesetzt sind, und schwächen den Lärm dadurch ab."
          ]
        ],
        [
          "h2",
          "Eine Szene aus dem Spiel"
        ],
        [
          "p",
          "In PRISM, dem Lichtpuzzle von A Driven, gibt es keine Interferenz. Selbst wenn sich zwei Strahlen auf demselben Feld kreuzen, beeinflussen sie sich nicht und laufen auf ihrem Weg weiter. Auch echte Strahlen laufen nach dem Kreuzen unverändert weiter. Interferenz zeigt sich nur dort, wo sich das Licht überlagert. Wenn sich im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a> auf einem leeren Feld Strahlen kreuzen, prüf nach, ob beide dahinter unverändert sind."
        ]
      ],
      "check": [
        {
          "q": "Was ist Interferenz des Lichts?",
          "a": "Sie entsteht, wenn sich zwei oder mehr Lichtwellen überlagern. Wo Wellenberg auf Wellenberg trifft, wird das Licht heller, und wo Wellenberg auf Wellental trifft, wird es dunkler."
        },
        {
          "q": "Warum ist eine Seifenblase bunt, obwohl Seifenwasser klar ist?",
          "a": "Das an der Vorderseite und an der Rückseite der Haut reflektierte Licht überlagert sich und interferiert. Welche Farben stärker oder schwächer werden, hängt von der Dicke der Haut und vom Blickwinkel ab."
        },
        {
          "q": "Warum sieht der obere Rand einer Seifenhaut schwarz aus, bevor sie platzt?",
          "a": "Dort ist die Haut extrem dünn. Bei dem an der Vorderseite reflektierten Licht sind Wellenberge und Wellentäler vertauscht, deshalb löschen es und das an der Rückseite reflektierte Licht sich gegenseitig aus. Das Licht ist nicht vernichtet, es geht durch die Haut hindurch."
        },
        {
          "q": "Warum erzeugen zwei Taschenlampen kein Interferenzmuster?",
          "a": "Im Licht zweier getrennter Lampen verschieben sich die Wellenberge und Wellentäler zufällig und extrem schnell, deshalb bleibt das Muster nie an einer Stelle."
        }
      ],
      "differs": [
        "Im Spiel wird das Licht dort, wo sich zwei Strahlen treffen, weder heller noch dunkler. Farben addieren sich nur, wenn Strahlen denselben Kristall erreichen.",
        "Echte Interferenzmuster sind meist sehr fein oder entstehen in sehr dünnen Schichten. In der Größe eines Spielfelds würde man daher nur selten zufällig eines bemerken.",
        "Die Abbildung der Seifenhaut übertreibt die Dicke der Haut und die Neigung zwischen ihren beiden Oberflächen stark. In einer echten Haut sind sie fast parallel. Außerdem fehlt das Licht, das hinten austritt. Die Farbstreifen wurden für den Blick gerade von vorn berechnet, eine echte Haut kann also anders aussehen."
      ]
    },
    'vi': {
      "title": "Giao thoa ánh sáng",
      "seoTitle": "Giao thoa ánh sáng: vì sao bong bóng xà phòng có nhiều màu | PRISM",
      "subtitle": "Thí nghiệm với cốc và nước xà phòng · kiến thức mở rộng",
      "desc": "Vì sao nước xà phòng trong suốt lại có nhiều màu khi thành bong bóng? Hãy tạo một màng xà phòng trên miệng cốc, quan sát các dải màu di chuyển và tìm hiểu vì sao ánh sáng chồng lên nhau lại sáng hơn hoặc tối đi. Sau đó, hãy tìm giao thoa ở màng dầu và lớp phủ trên thấu kính.",
      "definition": "Giao thoa ánh sáng là hiện tượng xảy ra khi hai hay nhiều sóng ánh sáng chồng lên nhau: nơi đỉnh sóng gặp đỉnh sóng thì sáng hơn, còn nơi đỉnh sóng gặp hõm sóng thì tối đi. Màu sắc của bong bóng xà phòng sinh ra từ sự giao thoa giữa ánh sáng phản xạ ở mặt trước và mặt sau của lớp màng mỏng.",
      "level": "Từ các lớp cuối tiểu học đến THCS (phần độ dày của màng hợp với THCS trở lên)",
      "minutes": "30 phút",
      "materials": "Một chiếc cốc có miệng rộng 6 đến 8 cm, bên trong tối màu thì càng tốt (nếu cốc sáng màu, hãy đặt giấy đen vào trong), một chiếc bát nông hoặc đĩa sâu lòng rộng hơn miệng cốc, một cốc nước, 2 thìa canh nước rửa bát, 1 thìa cà phê đường, giấy trắng, một chiếc đèn hoặc một cửa sổ sáng, giấy bóng kính đỏ và một chiếc khăn để lau nước đổ.",
      "curriculum": "Ở Anh (England), môn khoa học KS3 (11 đến 14 tuổi) dạy về việc sóng nước tăng cường hoặc triệt tiêu nhau khi gặp nhau. Ở Mỹ, chuẩn NGSS HS-PS4-3 ở bậc trung học phổ thông so sánh mô hình sóng và mô hình hạt của ánh sáng, và nêu giao thoa làm một ví dụ.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Bong bóng xà phòng bay lơ lửng và vỡ quá nhanh nên khó quan sát kĩ. Vì vậy, hãy tạo một màng xà phòng phẳng trên miệng cốc rồi thong thả quan sát."
        ],
        [
          "h3",
          "1. Quan sát các dải màu trên màng xà phòng"
        ],
        [
          "ol",
          [
            "Cho một cốc nước, 2 thìa canh nước rửa bát và 1 thìa cà phê đường vào bát hoặc đĩa sâu lòng rồi khuấy nhẹ, tránh tạo nhiều bọt. Đường giúp màng giữ được lâu hơn một chút.",
            "Úp ngược cốc, nhúng miệng cốc vào nước xà phòng rồi từ từ nhấc lên. Một lớp màng mỏng sẽ căng ngang miệng cốc.",
            "Đặt cốc nằm ngang sao cho màng dựng thẳng đứng. Chỉnh góc cho đến khi bạn thấy hình phản chiếu của tờ giấy trắng được đèn chiếu sáng hoặc của cửa sổ sáng trên màng.",
            "Giữ yên và quan sát khoảng một phút. Ghi lại các màu xếp thế nào, di chuyển về phía nào và phần trên cùng trông ra sao ngay trước khi màng vỡ. Nếu màng vỡ sớm, hãy làm lại."
          ]
        ],
        [
          "p",
          "Lúc đầu các màu cuộn xoáy, rồi dần ổn định thành những dải nằm ngang. Nước xà phòng chảy xuống dưới nên màng mỏng ở trên và dày ở dưới. Khi màng tiếp tục mỏng đi, các dải màu dịch xuống. Nếu màng giữ được đủ lâu, phần trên cùng sẽ mất màu và trông đen. Đó không phải là lỗ thủng, mà là chỗ màng đã trở nên cực kỳ mỏng."
        ],
        [
          "h3",
          "2. Nhìn qua giấy bóng kính đỏ"
        ],
        [
          "ol",
          [
            "Tạo một màng xà phòng mới, dựng đứng như trước và chờ các dải nằm ngang xuất hiện.",
            "Gấp đôi tờ giấy bóng kính đỏ, giữ trước mắt và nhìn các dải.",
            "So sánh màu sắc và số lượng các dải khi có và khi không có giấy bóng kính."
          ]
        ],
        [
          "p",
          "Nhìn qua giấy bóng kính, các màu khác biến mất, chỉ còn dải đỏ và dải tối xen kẽ nhau. Khi chỉ tách riêng ánh sáng đỏ để xem, ta thấy nó sáng lên rồi tối đi lặp lại nhiều lần theo độ dày của màng."
        ],
        [
          "note",
          "<strong>An toàn</strong>: không nhìn Mặt Trời phản chiếu trên màng, và không nhìn Mặt Trời qua giấy bóng kính. Nếu nước xà phòng bắn vào mắt, hãy rửa ngay bằng nước sạch, và không được uống nước xà phòng. Nước xà phòng đổ ra rất trơn, nên hãy lau ngay. Cốc nhựa an toàn hơn cốc thủy tinh."
        ],
        [
          "h2",
          "Điều gì xảy ra khi ánh sáng chồng lên nhau?"
        ],
        [
          "p",
          "Ánh sáng có tính chất của sóng. Giống như những gợn sóng trên mặt nước, các điểm cao gọi là <strong>đỉnh sóng</strong> và các điểm thấp gọi là <strong>hõm sóng</strong> lặp đi lặp lại, và khoảng cách từ một đỉnh sóng đến đỉnh kế tiếp là <strong>bước sóng</strong>. Khi hai sóng chồng lên nhau, độ cao của chúng cộng lại với nhau."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-vi.svg",
            "alt": "Hình vẽ: Bên trái, hai sóng có đỉnh và hõm trùng vị trí chồng lên nhau thành một sóng cao gấp đôi, và ánh sáng mạnh lên. Bên phải, đỉnh của sóng này gặp hõm của sóng kia, tạo thành một đường phẳng có độ cao bằng không, tức là bóng tối.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Khi đỉnh sóng gặp đỉnh sóng và ánh sáng mạnh lên, ta gọi đó là <strong>giao thoa tăng cường</strong>. Khi đỉnh sóng gặp hõm sóng và ánh sáng yếu đi, ta gọi đó là <strong>giao thoa triệt tiêu</strong>."
        ],
        [
          "h3",
          "Hai tia sáng chồng lên nhau ở màng xà phòng"
        ],
        [
          "p",
          "Một phần ánh sáng tới màng xà phòng <a href=\"/vi/learn/reflection/\">phản xạ</a> ở mặt trước. Phần ánh sáng đi vào trong màng cũng có một phần phản xạ ở mặt sau rồi đi ra ở phía trước. Ánh sáng từ mặt sau đã đi vào màng rồi quay trở lại, nên nó đi quãng đường dài hơn. Sự chênh lệch này quyết định đỉnh sóng của hai tia gặp nhau, hay đỉnh sóng gặp hõm sóng."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-vi.svg",
            "alt": "Hình vẽ: Bên trái là màng xà phòng nhìn từ bên cạnh, mỏng ở trên và dày ở dưới. Một phần ánh sáng tới phản xạ ở mặt trước. Một phần khác bị khúc xạ vào trong màng, phản xạ ở mặt sau rồi đi ra ở phía trước, nên hai tia sáng truyền đi cạnh nhau. Bên phải là các dải màu nhìn từ phía trước. Dưới ánh sáng trắng, phần trên cùng có màu đen, bên dưới là các dải nhiều màu nối tiếp nhau. Khi chỉ có ánh sáng đỏ, dải tối và dải đỏ xen kẽ nhau. Độ dày của màng được phóng đại rất nhiều.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "Ánh sáng trắng là hỗn hợp của nhiều màu, và mỗi màu có bước sóng riêng. Vì vậy, ở độ dày này thì ánh sáng xanh dương mạnh lên, ở độ dày khác thì ánh sáng đỏ mạnh lên. Độ dày của màng khác nhau ở từng chỗ, nên màu sắc cũng khác nhau ở từng chỗ. Trong nước xà phòng không hề có phẩm màu."
        ],
        [
          "table",
          [
            [
              "Màu ánh sáng",
              "Bước sóng trong không khí",
              "Độ dày nhỏ nhất để màng trông sáng nhất",
              "Độ dày kế tiếp khiến màng trông tối"
            ],
            [
              "Xanh dương",
              "khoảng 450 nm",
              "khoảng 85 nm",
              "khoảng 170 nm"
            ],
            [
              "Xanh lá",
              "khoảng 530 nm",
              "khoảng 100 nm",
              "khoảng 200 nm"
            ],
            [
              "Đỏ",
              "khoảng 650 nm",
              "khoảng 120 nm",
              "khoảng 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Một nanômét (nm) bằng một phần triệu milimét. Sợi tóc dày khoảng 70.000 nm, nên lớp màng có màu mỏng hơn sợi tóc từ hàng chục đến hàng trăm lần. Các giá trị trong bảng ứng với khi nhìn thẳng vào màng. Khi nhìn xiên, cùng một độ dày sẽ cho màu khác."
        ],
        [
          "h3",
          "Vì sao màng rất mỏng trông đen?"
        ],
        [
          "p",
          "Ở màng cực kỳ mỏng, quãng đường đi thêm gần như bằng không, nên có thể bạn nghĩ rằng đỉnh sóng của hai tia sẽ trùng nhau và màng trông sáng. Nhưng khi ánh sáng trong không khí phản xạ ở mặt trước của lớp nước xà phòng, đỉnh sóng và hõm sóng của nó đổi chỗ cho nhau, còn khi phản xạ ở mặt sau thì không. Vì vậy, ở màng rất mỏng, với mọi màu, đỉnh sóng đều gặp hõm sóng và hầu như không có ánh sáng phản xạ. Phần ánh sáng thiếu đi đó không bị mất. Nó truyền qua màng."
        ],
        [
          "h2",
          "Hiện tượng này khác cầu vồng ở chỗ nào?"
        ],
        [
          "p",
          "Màu sắc của <a href=\"/vi/learn/rainbow/\">cầu vồng</a> hay lăng kính tách ra vì mỗi màu bị lệch hướng một mức khác nhau (<a href=\"/vi/learn/dispersion/\">tán sắc ánh sáng</a>). Màu sắc của màng xà phòng là phần còn lại khi trong ánh sáng chồng lên nhau, một số màu mạnh lên và một số màu yếu đi. Vì thế màng xà phòng có thể hiện ra màu đỏ tươi (magenta, một màu hồng pha tím), màu không có trong cầu vồng."
        ],
        [
          "h3",
          "Vì sao hai chiếc đèn pin không tạo ra vân?"
        ],
        [
          "p",
          "Khi chiếu hai chiếc đèn pin vào cùng một chỗ, chỗ đó chỉ đơn giản là sáng hơn. Trong ánh sáng từ hai chiếc đèn riêng biệt, vị trí của đỉnh sóng và hõm sóng thay đổi ngẫu nhiên và cực kỳ nhanh, nên không có vân sáng tối nào tồn tại đủ lâu để nhìn thấy. Ở màng xà phòng, một tia sáng tách làm hai rồi gặp lại chính nó, nên các đỉnh sóng và hõm sóng giữ được mối liên hệ ổn định. Để xem thí nghiệm chồng ánh sáng đèn pin khác màu, hãy đọc <a href=\"/vi/learn/light-mixing/\">trộn ánh sáng màu</a>."
        ],
        [
          "h2",
          "Người ta đã phát hiện ra giao thoa bằng cách nào?"
        ],
        [
          "p",
          "Isaac Newton đã đo cẩn thận màu sắc của các màng mỏng và nhận ra rằng màu sắc có liên quan đến độ dày. Năm 1801, nhà khoa học Anh Thomas Young coi ánh sáng là sóng và giải thích những màu này là do giao thoa giữa ánh sáng phản xạ từ hai mặt. Ông còn tách một chùm ánh sáng Mặt Trời hẹp làm hai, cho hai phần chồng lên nhau và cho thấy các vân sáng và vân tối xuất hiện. Giao thoa trở thành bằng chứng quan trọng cho thấy ánh sáng có tính chất sóng."
        ],
        [
          "h2",
          "Giao thoa trong đời sống"
        ],
        [
          "ul",
          [
            "<strong>Dầu trên mặt đường ướt</strong>: ánh sáng phản xạ ở mặt trên và mặt dưới của lớp dầu mỏng trên nước giao thoa với nhau và tạo ra những hoa văn nhiều màu.",
            "<strong>Lớp phủ chống phản xạ trên kính mắt và ống kính máy ảnh</strong>: độ dày của lớp phủ mỏng được chọn sao cho ánh sáng phản xạ từ hai mặt của nó làm yếu lẫn nhau. Lớp phủ không thể khử mọi màu như nhau, nên thường còn lại sắc xanh lá hoặc tím nhạt.",
            "<strong>Đôi cánh xanh dương của bướm Morpho</strong>: vảy trên cánh có nhiều lớp rất nhỏ. Trong ánh sáng phản xạ từ các lớp đó, ánh sáng xanh dương được tăng cường, nên đôi cánh trông xanh dương rực rỡ.",
            "<strong>Giao thoa kế</strong>: thiết bị này tách ánh sáng làm hai rồi hợp lại để đo những chênh lệch độ dài rất nhỏ. <a href=\"/vi/learn/beam-splitter/\">Gương bán mờ</a> làm nhiệm vụ tách ánh sáng.",
            "<strong>Tai nghe chống ồn</strong>: âm thanh cũng là sóng nên cũng giao thoa. Tai nghe phát ra âm thanh có đỉnh sóng và hõm sóng ngược với tiếng ồn bên ngoài, nhờ đó làm tiếng ồn yếu đi."
          ]
        ],
        [
          "h2",
          "Một cảnh trong trò chơi"
        ],
        [
          "p",
          "Trong PRISM, trò chơi giải đố ánh sáng của A Driven, không có giao thoa. Ngay cả khi hai tia sáng cắt nhau trong cùng một ô, chúng không ảnh hưởng đến nhau và tiếp tục đi theo đường của mình. Các tia sáng thật sau khi cắt nhau cũng đi tiếp mà không thay đổi. Giao thoa chỉ xuất hiện ở nơi ánh sáng chồng lên nhau. Nếu có các tia sáng cắt nhau trong một ô trống của <a href=\"/vi/daily/\">câu đố ánh sáng mỗi ngày</a>, hãy kiểm tra xem khi đi qua rồi, cả hai có còn nguyên như cũ không."
        ]
      ],
      "check": [
        {
          "q": "Giao thoa ánh sáng là gì?",
          "a": "Đó là hiện tượng xảy ra khi hai hay nhiều sóng ánh sáng chồng lên nhau. Nơi đỉnh sóng gặp đỉnh sóng thì sáng hơn, còn nơi đỉnh sóng gặp hõm sóng thì tối đi."
        },
        {
          "q": "Vì sao bong bóng xà phòng có nhiều màu trong khi nước xà phòng trong suốt?",
          "a": "Vì ánh sáng phản xạ ở mặt trước và mặt sau của màng chồng lên nhau và giao thoa. Màu nào mạnh lên hay yếu đi phụ thuộc vào độ dày của màng và góc nhìn."
        },
        {
          "q": "Vì sao phần trên của màng xà phòng trông đen trước khi vỡ?",
          "a": "Vì màng ở đó cực kỳ mỏng. Ánh sáng phản xạ ở mặt trước có đỉnh sóng và hõm sóng đổi chỗ cho nhau, nên nó và ánh sáng phản xạ ở mặt sau triệt tiêu nhau. Ánh sáng không bị mất. Nó truyền qua màng."
        },
        {
          "q": "Vì sao hai chiếc đèn pin không tạo ra vân giao thoa?",
          "a": "Trong ánh sáng từ hai chiếc đèn riêng biệt, vị trí của đỉnh sóng và hõm sóng thay đổi ngẫu nhiên và cực kỳ nhanh, nên vân không bao giờ đứng yên một chỗ."
        }
      ],
      "differs": [
        "Trong trò chơi, ánh sáng không sáng lên hay tối đi ở nơi hai tia gặp nhau. Các màu chỉ cộng lại khi các tia sáng tới cùng một tinh thể.",
        "Vân giao thoa thật thường rất khít nhau hoặc xuất hiện ở những màng rất mỏng, nên hiếm khi bạn tình cờ nhận ra chúng ở kích thước của một bàn chơi.",
        "Hình vẽ màng xà phòng phóng đại rất nhiều độ dày của màng và độ nghiêng giữa hai mặt, trong khi ở màng thật hai mặt gần như song song. Hình cũng không vẽ phần ánh sáng truyền ra ngoài qua mặt sau. Các dải màu được tính cho trường hợp nhìn thẳng vào màng, nên màng thật có thể trông khác."
      ]
    },
    'tr': {
      "title": "Işığın girişimi",
      "seoTitle": "Işığın girişimi: sabun köpüğü baloncukları neden renklidir? | PRISM",
      "subtitle": "Bardak ve sabunlu suyla deney · ek konu",
      "desc": "Saydam sabunlu su, baloncuk olunca neden rengârenk görünür? Bir bardağın ağzında sabun zarı oluştur, renk şeritlerinin hareketini izle ve üst üste binen ışığın nasıl parlaklaştığını ya da karardığını öğren. Sonra yağ tabakalarında ve mercek kaplamalarında girişimi keşfet.",
      "definition": "Işığın girişimi, iki ya da daha çok ışık dalgası üst üste bindiğinde ortaya çıkan olaydır: tepenin tepeyle buluştuğu yerde ışık parlaklaşır, tepenin çukurla buluştuğu yerde ise kararır. Sabun baloncuğunun renkleri, ince zarının ön ve arka yüzeyinden yansıyan ışıkların girişiminden doğar.",
      "level": "İlkokul üst sınıflardan ortaokula kadar (zar kalınlığı konusu ortaokul ve üstüne uygundur)",
      "minutes": "30 dakika",
      "materials": "Ağzı 6-8 cm genişliğinde, mümkünse içi koyu renkli bir bardak (açık renkliyse içine siyah kâğıt koy), bardaktan geniş, sığ bir kâse ya da çukur tabak, bir bardak su, 2 yemek kaşığı sıvı bulaşık deterjanı (elde yıkama için), 1 çay kaşığı şeker, beyaz kâğıt, bir lamba ya da aydınlık bir pencere, kırmızı selofan ve dökülenleri silmek için bir bez.",
      "curriculum": "İngiltere’de (England) KS3 fen dersi (11-14 yaş), su dalgalarının karşılaşınca birbirini nasıl güçlendirdiğini ya da yok ettiğini ele alır. ABD’de lise düzeyindeki NGSS HS-PS4-3 standardı, ışığın dalga ve parçacık modellerini karşılaştırır ve girişimi örneklerden biri olarak verir.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "Sabun baloncukları havada süzülür ve yakından incelenemeyecek kadar çabuk patlar. Bu yüzden bir bardağın ağzında düz bir sabun zarı oluştur ve onu acele etmeden incele."
        ],
        [
          "h3",
          "1. Sabun zarındaki renk şeritlerini izle"
        ],
        [
          "ol",
          [
            "Kâseye ya da çukur tabağa bir bardak su, 2 yemek kaşığı bulaşık deterjanı ve 1 çay kaşığı şeker koy ve fazla köpürtmeden yavaşça karıştır. Şeker, zarın biraz daha uzun dayanmasını sağlar.",
            "Bardağı ters çevir, ağzını sabunlu suya batır ve yavaşça kaldır. Bardağın ağzında ince bir zar oluşur.",
            "Zar dik duracak şekilde bardağı yan yatır. Lambayla aydınlatılmış beyaz bir kâğıdın ya da aydınlık bir pencerenin zardaki yansımasını görene kadar açıyı ayarla.",
            "Hiç oynatmadan yaklaşık bir dakika izle. Renklerin nasıl sıralandığını, hangi yöne hareket ettiğini ve zar patlamadan hemen önce en üst kısmın nasıl göründüğünü yaz. Erken patlarsa yenisini yap."
          ]
        ],
        [
          "p",
          "Renkler önce girdap gibi döner, sonra yatay şeritler hâline gelir. Sabunlu su aşağı doğru süzülür, bu yüzden zarın üstü ince, altı kalın olur. Zar inceldikçe şeritler aşağı iner. Yeterince uzun dayanan bir zarda en üst kısım rengini kaybeder ve siyah görünür. Bu bir delik değildir, zarın son derece inceldiği yerdir."
        ],
        [
          "h3",
          "2. Kırmızı selofandan bak"
        ],
        [
          "ol",
          [
            "Yeni bir sabun zarı yap, aynı şekilde dik tut ve yatay şeritlerin oluşmasını bekle.",
            "Kırmızı selofanı ikiye katla, gözlerinin önünde tut ve şeritlere bak.",
            "Selofanla ve selofansız gördüğün şeritlerin renklerini ve sayısını karşılaştır."
          ]
        ],
        [
          "p",
          "Selofandan bakınca çeşitli renkler kaybolur, kırmızı şeritlerle karanlık şeritler birbirini izler. Yalnızca kırmızı ışığı seçince, zarın kalınlığı değiştikçe bu ışığın tekrar tekrar parlaklaşıp karardığı ortaya çıkar."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: Güneş’in zardaki yansımasına bakma, selofanın arkasından da Güneş’e bakma. Gözüne sabunlu su kaçarsa hemen suyla yıka ve sabunlu suyu içme. Dökülen sabunlu su kaygandır, bu yüzden hemen sil. Plastik bardak cam bardaktan daha güvenlidir."
        ],
        [
          "h2",
          "Işık üst üste binince ne olur?"
        ],
        [
          "p",
          "Işık dalga gibi davranır. Sudaki dalgacıklarda olduğu gibi, <strong>tepe</strong> denen yüksek noktalar ile <strong>çukur</strong> denen alçak noktalar tekrarlanır ve bir tepeden sonraki tepeye olan uzaklığa <strong>dalga boyu</strong> denir. İki dalga üst üste bindiğinde yükseklikleri toplanır."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-tr.svg",
            "alt": "Çizim: Solda, tepeleri ve çukurları aynı hizada olan iki dalga üst üste binerek iki kat yüksek bir dalga oluşturuyor ve ışık parlak görünüyor. Sağda, bir dalganın tepeleri ötekinin çukurlarıyla buluşuyor ve yüksekliği sıfır olan düz bir çizgi, yani karanlık oluşuyor.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Tepenin tepeyle buluşup ışığın güçlenmesine <strong>yapıcı girişim</strong>, tepenin çukurla buluşup ışığın zayıflamasına <strong>yıkıcı girişim</strong> denir."
        ],
        [
          "h3",
          "Sabun zarında iki ışın üst üste biner"
        ],
        [
          "p",
          "Sabun zarına ulaşan ışığın bir kısmı zarın ön yüzeyinden <a href=\"/tr/learn/reflection/\">yansır</a>. Zarın içine giren ışığın bir kısmı da arka yüzeyden yansıyıp önden dışarı çıkar. Arkadan gelen ışık zarın içinden gidip geri döndüğü için daha uzun yol almıştır. İki ışının tepelerinin mi buluşacağını, yoksa tepenin çukurla mı buluşacağını bu fark belirler."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-tr.svg",
            "alt": "Çizim: Sol tarafta, üstü ince ve altı kalın bir sabun zarı yandan görülüyor. Gelen ışığın bir kısmı ön yüzeyden yansıyor. Bir kısmı kırılarak zarın içine giriyor, arka yüzeyden yansıyor ve önden çıkıyor; böylece iki ışın yan yana ilerliyor. Sağ tarafta, önden bakınca görülen renk şeritleri var. Beyaz ışıkta en üst kısım siyah, onun altında çok renkli şeritler sıralanıyor. Yalnızca kırmızı ışıkta karanlık şeritlerle kırmızı şeritler birbirini izliyor. Zarın kalınlığı çok abartılmıştır.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "Beyaz ışık birçok rengin karışımıdır ve her rengin kendi dalga boyu vardır. Bu yüzden bir kalınlıkta mavi ışık, başka bir kalınlıkta kırmızı ışık güçlenir. Zarın kalınlığı yerden yere farklı olduğu için rengi de yerden yere değişir. Sabunlu suda boya yoktur."
        ],
        [
          "table",
          [
            [
              "Işığın rengi",
              "Havadaki dalga boyu",
              "En parlak görünen en ince zar",
              "Karanlık görünen bir sonraki kalınlık"
            ],
            [
              "Mavi",
              "yaklaşık 450 nm",
              "yaklaşık 85 nm",
              "yaklaşık 170 nm"
            ],
            [
              "Yeşil",
              "yaklaşık 530 nm",
              "yaklaşık 100 nm",
              "yaklaşık 200 nm"
            ],
            [
              "Kırmızı",
              "yaklaşık 650 nm",
              "yaklaşık 120 nm",
              "yaklaşık 245 nm"
            ]
          ]
        ],
        [
          "p",
          "Bir nanometre (nm), milimetrenin milyonda biridir. İnsan saçının kalınlığı yaklaşık 70.000 nm’dir; yani renk gösteren bir zar, saç telinden onlarca kattan yüzlerce kata kadar daha incedir. Tablodaki değerler zara tam karşıdan bakıldığında geçerlidir. Eğik bakınca aynı kalınlık başka bir renk gösterir."
        ],
        [
          "h3",
          "Çok ince zar neden siyah görünür?"
        ],
        [
          "p",
          "Son derece ince bir zarda fazladan alınacak yol neredeyse yoktur; bu yüzden iki ışının tepelerinin buluşup parlak görünmesini bekleyebilirsin. Ama havadaki ışık sabunlu suyun ön yüzeyinden yansırken tepeleri ile çukurları yer değiştirir, arka yüzeyden yansırken ise değiştirmez. Bu nedenle çok ince bir zarda her renkte tepe çukurla buluşur ve neredeyse hiç ışık yansımaz. Eksilen ışık yok olmaz, zarın içinden geçip gider."
        ],
        [
          "h2",
          "Gökkuşağından farkı ne?"
        ],
        [
          "p",
          "<a href=\"/tr/learn/rainbow/\">Gökkuşağının</a> ya da prizmanın renkleri, her renk farklı miktarda kırıldığı için ayrılır (<a href=\"/tr/learn/dispersion/\">dispersiyon</a>). Sabun zarının renkleri ise üst üste binen ışıkta bazı renkler güçlenip bazıları zayıflayınca geriye kalan renklerdir. Bu yüzden sabun zarında, gökkuşağında bulunmayan magenta da görülebilir."
        ],
        [
          "h3",
          "İki el feneri neden desen oluşturmaz?"
        ],
        [
          "p",
          "İki el fenerini aynı noktaya tutarsan orası yalnızca daha parlak olur. İki ayrı lambadan gelen ışıkta tepelerin ve çukurların yeri rastgele ve son derece hızlı değişir, bu yüzden hiçbir aydınlık-karanlık deseni görülebilecek kadar uzun kalmaz. Sabun zarında ise tek bir ışın ikiye ayrılıp yeniden kendisiyle buluşur, bu yüzden tepeler ile çukurlar arasındaki ilişki sabit kalır. Farklı renkli el fenerlerinin ışığını üst üste getiren deney için <a href=\"/tr/learn/light-mixing/\">renkli ışıkları karıştırma</a> sayfasına bak."
        ],
        [
          "h2",
          "Girişim nasıl keşfedildi?"
        ],
        [
          "p",
          "Isaac Newton ince zarların renklerini dikkatle ölçtü ve rengin kalınlıkla bağlantılı olduğunu buldu. 1801’de İngiliz bilim insanı Thomas Young ışığı bir dalga olarak ele aldı ve bu renkleri iki yüzeyden yansıyan ışıkların girişimiyle açıkladı. Young ayrıca ince bir güneş ışığı demetini ikiye ayırıp parçaları üst üste getirdi ve aydınlık ve karanlık çizgilerin oluştuğunu gösterdi. Girişim, ışığın dalga gibi davrandığının önemli bir kanıtı oldu."
        ],
        [
          "h2",
          "Günlük yaşamda girişim"
        ],
        [
          "ul",
          [
            "<strong>Islak yoldaki yağ</strong>: suyun üzerindeki ince yağ tabakasının üst ve alt yüzeyinden yansıyan ışıklar girişim yapar ve rengârenk desenler oluşturur.",
            "<strong>Gözlük ve kamera merceklerindeki yansıma önleyici kaplamalar</strong>: ince bir tabakanın kalınlığı, iki yüzeyinden yansıyan ışıklar birbirini zayıflatacak şekilde seçilir. Bütün renkleri eşit ölçüde yok edemez, bu yüzden çoğu zaman hafif bir yeşil ya da mor ton kalır.",
            "<strong>Morfo kelebeğinin mavi kanatları</strong>: kanatlardaki pullarda çok sayıda minik katman vardır. Katmanların her birinden yansıyan ışıkta mavi güçlenir, bu yüzden kanatlar parlak mavi görünür.",
            "<strong>İnterferometreler</strong>: çok küçük uzunluk farklarını ölçmek için ışığı ikiye ayırıp yeniden birleştirir. Işığı <a href=\"/tr/learn/beam-splitter/\">yarı geçirgen ayna</a> böler.",
            "<strong>Gürültü önleyici kulaklıklar</strong>: ses de bir dalgadır, bu yüzden o da girişim yapar. Kulaklık, tepeleri ve çukurları dışarıdaki gürültününkilere ters olan bir ses üretir ve gürültüyü zayıflatır."
          ]
        ],
        [
          "h2",
          "Oyundan bir sahne"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’de girişim yoktur. İki ışın aynı karede kesişse bile birbirini etkilemez ve yoluna devam eder. Gerçek ışınlar da kesiştikten sonra değişmeden yoluna devam eder. Girişim yalnızca ışığın üst üste bindiği yerde görülür. <a href=\"/tr/daily/\">Günün bulmacasında</a> boş bir karede ışınlar kesişiyorsa, karenin öteki tarafında ikisinin de değişmediğini kontrol et."
        ]
      ],
      "check": [
        {
          "q": "Işığın girişimi nedir?",
          "a": "İki ya da daha çok ışık dalgası üst üste bindiğinde ortaya çıkan olaydır. Tepenin tepeyle buluştuğu yerde ışık parlaklaşır, tepenin çukurla buluştuğu yerde ise kararır."
        },
        {
          "q": "Sabunlu su saydamken sabun baloncuğu neden renklidir?",
          "a": "Zarın ön ve arka yüzeyinden yansıyan ışıklar üst üste biner ve girişim yapar. Hangi renklerin güçlenip hangilerinin zayıflayacağı, zarın kalınlığına ve bakış açına bağlıdır."
        },
        {
          "q": "Sabun zarının üst kısmı patlamadan önce neden siyah görünür?",
          "a": "Zar orada son derece incedir. Ön yüzeyden yansıyan ışığın tepeleri ile çukurları yer değiştirmiştir, bu yüzden bu ışık ile arka yüzeyden yansıyan ışık birbirini söndürür. Işık yok olmaz, zarın içinden geçip gider."
        },
        {
          "q": "İki el feneri neden girişim deseni oluşturmaz?",
          "a": "İki ayrı lambadan gelen ışıkta tepelerin ve çukurların yeri rastgele ve son derece hızlı değişir, bu yüzden desen hiçbir zaman aynı yerde kalmaz."
        }
      ],
      "differs": [
        "Oyunda iki ışının buluştuğu yerde ışık parlaklaşmaz ya da kararmaz. Renkler yalnızca ışınlar aynı kristale ulaştığında toplanır.",
        "Gerçek girişim desenleri genellikle çok sık aralıklıdır ya da çok ince zarlarda oluşur; bu yüzden oyun tahtası büyüklüğünde bir desene tesadüfen pek rastlamazsın.",
        "Sabun zarı çizimi, zarın kalınlığını ve iki yüzeyi arasındaki eğimi çok abartır; gerçek bir zarda bu yüzeyler neredeyse paraleldir. Çizimde arka yüzeyden dışarı çıkan ışık da gösterilmemiştir. Renk şeritleri zara tam karşıdan bakıldığı varsayılarak hesaplandı, bu yüzden gerçek bir zar farklı görünebilir."
      ]
    },
    'ru': {
      "title": "Интерференция света",
      "seoTitle": "Интерференция света: почему мыльные пузыри разноцветные | PRISM",
      "subtitle": "Опыт со стаканом и мыльной водой · дополнительная тема",
      "desc": "Почему прозрачная мыльная вода в пузыре выглядит такой разноцветной? Сделайте мыльную плёнку на стакане, понаблюдайте, как движутся её цветные полосы, и узнайте, как при наложении свет становится ярче или темнее. А потом найдите интерференцию в масляных плёнках и покрытиях линз.",
      "definition": "Интерференция света – это явление, которое возникает, когда две или несколько световых волн накладываются друг на друга: там, где гребень встречается с гребнем, свет становится ярче, а там, где гребень встречается со впадиной, – темнее. Цвета мыльного пузыря возникают из-за интерференции света, отражённого от передней и задней поверхностей его тонкой плёнки.",
      "level": "старшие классы начальной школы и основная школа (толщина плёнки – для основной школы и старше)",
      "minutes": "30 минут",
      "materials": "Стакан с отверстием шириной 6–8 см, по возможности тёмный внутри (в светлый вложите чёрную бумагу), неглубокая миска или глубокая тарелка шире стакана, стакан воды, 2 столовые ложки средства для мытья посуды, 1 чайная ложка сахара, белая бумага, лампа или светлое окно, красный целлофан и полотенце, чтобы вытереть пролитое.",
      "curriculum": "В Англии (England) в курсе естественных наук KS3 (11–14 лет) изучают, как волны на воде при встрече усиливают или гасят друг друга. В США стандарт для старшей школы NGSS HS-PS4-3 сравнивает волновую и корпускулярную модели света и приводит интерференцию как один из примеров.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Мыльные пузыри летают и лопаются слишком быстро, чтобы их хорошо рассмотреть. Поэтому сделайте плоскую мыльную плёнку на отверстии стакана и рассматривайте её не спеша."
        ],
        [
          "h3",
          "1. Наблюдаем цветные полосы в мыльной плёнке"
        ],
        [
          "ol",
          [
            "Налейте в миску или глубокую тарелку стакан воды, добавьте 2 столовые ложки средства для мытья посуды и 1 чайную ложку сахара и осторожно размешайте, чтобы не было много пены. Благодаря сахару плёнка держится немного дольше.",
            "Переверните стакан, опустите его край в мыльную воду и медленно поднимите. На отверстии образуется тонкая плёнка.",
            "Положите стакан набок, чтобы плёнка стояла вертикально. Меняйте угол, пока не увидите в плёнке отражение белого листа, освещённого лампой, или светлого окна.",
            "Не двигайте стакан и наблюдайте около минуты. Запишите, как располагаются цвета, в какую сторону они движутся и как выглядит самый верх перед тем, как плёнка лопнет. Если она лопнет слишком рано, сделайте новую."
          ]
        ],
        [
          "p",
          "Сначала цвета закручиваются, а потом выстраиваются в горизонтальные полосы. Мыльная вода стекает вниз, поэтому плёнка становится тонкой вверху и толстой внизу. Плёнка делается всё тоньше, и полосы сдвигаются вниз. Если плёнка держится достаточно долго, самый верх теряет цвет и выглядит чёрным. Это не дыра, а место, где плёнка стала чрезвычайно тонкой."
        ],
        [
          "h3",
          "2. Смотрим через красный целлофан"
        ],
        [
          "ol",
          [
            "Сделайте новую мыльную плёнку, поставьте её так же вертикально и дождитесь горизонтальных полос.",
            "Сложите красный целлофан вдвое, держите его перед глазами и посмотрите на полосы.",
            "Сравните цвета и число полос с целлофаном и без него."
          ]
        ],
        [
          "p",
          "Через целлофан разные цвета исчезают, и чередуются красные и тёмные полосы. Если выделить только красный свет, видно, что с изменением толщины плёнки он снова и снова становится то ярче, то темнее."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: не смотрите на отражение Солнца в плёнке и не смотрите на Солнце через целлофан. Если мыльная вода попала в глаза, сразу промойте их водой; не пейте мыльную воду. Пролитая мыльная вода скользкая, поэтому сразу вытирайте её. Пластиковый стакан безопаснее стеклянного."
        ],
        [
          "h2",
          "Что происходит, когда свет накладывается?"
        ],
        [
          "p",
          "Свет ведёт себя как волна. Как и в волнах на воде, в нём повторяются высокие места – <strong>гребни</strong> – и низкие места – <strong>впадины</strong>, а расстояние от одного гребня до следующего называется <strong>длиной волны</strong>. Когда две волны накладываются, их высоты складываются."
        ],
        [
          "img",
          {
            "src": "/img/learn/wave-interference-ru.svg",
            "alt": "Рисунок: Слева накладываются две волны, у которых гребни и впадины совпадают, и получается волна вдвое большей высоты, а свет становится ярким. Справа гребни одной волны встречаются со впадинами другой, и получается ровная линия нулевой высоты, то есть темнота.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Когда гребень встречается с гребнем и свет усиливается, это называют <strong>конструктивной интерференцией</strong>. Когда гребень встречается со впадиной и свет ослабевает, это называют <strong>деструктивной интерференцией</strong>."
        ],
        [
          "h3",
          "В мыльной плёнке накладываются два луча"
        ],
        [
          "p",
          "Часть света, попадающего на мыльную плёнку, <a href=\"/ru/learn/reflection/\">отражается</a> от её передней поверхности. Часть света, вошедшего в плёнку, отражается от задней поверхности и тоже выходит спереди. Свет от задней поверхности прошёл плёнку туда и обратно, поэтому его путь длиннее. От этой разницы зависит, встретятся ли гребни двух лучей или гребень встретится со впадиной."
        ],
        [
          "img",
          {
            "src": "/img/learn/soap-film-ru.svg",
            "alt": "Рисунок: Слева мыльная плёнка показана сбоку: вверху она тонкая, внизу толстая. Часть падающего света отражается от передней поверхности. Часть преломляется и входит в плёнку, отражается от задней поверхности и выходит спереди, так что оба луча идут рядом. Справа показаны цветные полосы, видимые спереди. В белом свете самый верх чёрный, а под ним идут полосы разных цветов. Если смотреть только в красном свете, тёмные и красные полосы чередуются. Толщина плёнки сильно преувеличена.",
            "w": 640,
            "h": 420
          }
        ],
        [
          "p",
          "Белый свет – это смесь многих цветов, и у каждого цвета своя длина волны. Поэтому при одной толщине усиливается синий свет, а при другой – красный. Толщина плёнки в разных местах разная, поэтому и цвет в разных местах разный. Краски в мыльной воде нет."
        ],
        [
          "table",
          [
            [
              "Цвет света",
              "Длина волны в воздухе",
              "Самая тонкая плёнка, которая выглядит ярче всего",
              "Следующая толщина, при которой темно"
            ],
            [
              "Синий",
              "около 450 нм",
              "около 85 нм",
              "около 170 нм"
            ],
            [
              "Зелёный",
              "около 530 нм",
              "около 100 нм",
              "около 200 нм"
            ],
            [
              "Красный",
              "около 650 нм",
              "около 120 нм",
              "около 245 нм"
            ]
          ]
        ],
        [
          "p",
          "Один нанометр (нм) – это одна миллионная доля миллиметра. Толщина человеческого волоса – около 70 000 нм, поэтому плёнка, на которой видны цвета, в десятки и сотни раз тоньше волоса. Значения в таблице верны, если смотреть на плёнку прямо. Если смотреть под углом, при той же толщине виден другой цвет."
        ],
        [
          "h3",
          "Почему очень тонкая плёнка выглядит чёрной?"
        ],
        [
          "p",
          "В чрезвычайно тонкой плёнке дополнительного пути почти нет, поэтому можно ожидать, что гребни двух лучей совпадут и плёнка будет яркой. Но когда свет, идущий в воздухе, отражается от передней поверхности мыльной воды, его гребни и впадины меняются местами, а при отражении от задней поверхности – не меняются. Поэтому в очень тонкой плёнке для каждого цвета гребень встречается со впадиной, и свет почти не отражается. Недостающий свет не исчезает: он проходит сквозь плёнку."
        ],
        [
          "h2",
          "Чем это отличается от радуги?"
        ],
        [
          "p",
          "Цвета <a href=\"/ru/learn/rainbow/\">радуги</a> или призмы разделяются потому, что каждый цвет преломляется по-своему (<a href=\"/ru/learn/dispersion/\">дисперсия</a>). Цвета мыльной плёнки – это то, что остаётся, когда в наложившемся свете одни цвета усиливаются, а другие ослабевают. Поэтому в мыльной плёнке можно увидеть пурпурный цвет (magenta), которого нет в радуге."
        ],
        [
          "h3",
          "Почему два фонарика не дают узора?"
        ],
        [
          "p",
          "Посветите двумя фонариками в одно место, и там просто станет светлее. В свете двух отдельных ламп положения гребней и впадин меняются беспорядочно и чрезвычайно быстро, поэтому никакой узор из светлых и тёмных мест не держится достаточно долго, чтобы его увидеть. В мыльной плёнке один луч делится на два и снова встречается сам с собой, поэтому гребни и впадины сохраняют постоянное соотношение. Опыт, в котором накладывается свет фонариков разных цветов, описан на странице <a href=\"/ru/learn/light-mixing/\">«Смешение цветного света»</a>."
        ],
        [
          "h2",
          "Как открыли интерференцию?"
        ],
        [
          "p",
          "Исаак Ньютон тщательно измерил цвета тонких плёнок и обнаружил, что цвет связан с толщиной. В 1801 году английский учёный Томас Юнг рассмотрел свет как волну и объяснил эти цвета интерференцией света, отражённого от двух поверхностей. Он также разделил узкий пучок солнечного света на две части, дал им наложиться друг на друга и показал, что появляются светлые и тёмные полосы. Интерференция стала важным доказательством того, что свет ведёт себя как волна."
        ],
        [
          "h2",
          "Интерференция в повседневной жизни"
        ],
        [
          "ul",
          [
            "<strong>Масло на мокрой дороге</strong>: свет, отражённый от верхней и нижней поверхностей тонкого слоя масла на воде, интерферирует и создаёт разноцветные узоры.",
            "<strong>Просветляющие (антибликовые) покрытия очков и объективов</strong>: толщину тонкого слоя подбирают так, чтобы световые волны, отражённые от двух его поверхностей, ослабляли друг друга. Убрать все цвета одинаково нельзя, поэтому часто остаётся слабый зелёный или фиолетовый оттенок.",
            "<strong>Синие крылья бабочек морфо</strong>: в чешуйках на крыльях много крошечных слоёв. В свете, отражённом от этих слоёв, усиливается синий, поэтому крылья выглядят ярко-синими.",
            "<strong>Интерферометры</strong>: они делят свет на две части и снова сводят их вместе, чтобы измерять крошечные разницы в длине. Свет делит <a href=\"/ru/learn/beam-splitter/\">полупрозрачное зеркало</a>.",
            "<strong>Наушники с шумоподавлением</strong>: звук тоже волна, поэтому и он интерферирует. Наушники создают звук, у которого гребни и впадины противоположны гребням и впадинам внешнего шума, и это ослабляет шум."
          ]
        ],
        [
          "h2",
          "Сцена из игры"
        ],
        [
          "p",
          "В световой головоломке PRISM от A Driven интерференции нет. Даже если два луча пересекаются на одной клетке, они не влияют друг на друга и идут дальше своим путём. Настоящие лучи после пересечения тоже идут дальше без изменений. Интерференция видна только там, где свет накладывается. Если в <a href=\"/ru/daily/\">головоломке дня</a> лучи пересекаются на пустой клетке, проверьте, что за ней оба остались прежними."
        ]
      ],
      "check": [
        {
          "q": "Что такое интерференция света?",
          "a": "Это явление, которое возникает, когда две или несколько световых волн накладываются друг на друга. Там, где гребень встречается с гребнем, свет становится ярче, а там, где гребень встречается со впадиной, – темнее."
        },
        {
          "q": "Почему мыльный пузырь разноцветный, если мыльная вода прозрачная?",
          "a": "Свет, отражённый от передней и задней поверхностей плёнки, накладывается и интерферирует. Какие цвета усилятся, а какие ослабеют, зависит от толщины плёнки и от угла, под которым вы смотрите."
        },
        {
          "q": "Почему верх мыльной плёнки выглядит чёрным, прежде чем она лопнет?",
          "a": "Плёнка там чрезвычайно тонкая. У света, отражённого от передней поверхности, гребни и впадины поменялись местами, поэтому он и свет, отражённый от задней поверхности, гасят друг друга. Свет не исчезает: он проходит сквозь плёнку."
        },
        {
          "q": "Почему два фонарика не дают интерференционной картины?",
          "a": "В свете двух отдельных ламп положения гребней и впадин меняются беспорядочно и чрезвычайно быстро, поэтому картина никогда не остаётся на одном месте."
        }
      ],
      "differs": [
        "В игре свет не становится ни ярче, ни темнее там, где встречаются два луча. Цвета складываются, только когда лучи попадают на один и тот же кристалл.",
        "Настоящие интерференционные картины обычно очень мелкие или возникают в очень тонких плёнках, поэтому в масштабе игрового поля их редко удаётся заметить случайно.",
        "На рисунке мыльной плёнки сильно преувеличены её толщина и наклон между двумя её поверхностями: в настоящей плёнке они почти параллельны. Кроме того, на нём не показан свет, который выходит через заднюю поверхность. Цветные полосы рассчитаны для взгляда прямо на плёнку, поэтому настоящая плёнка может выглядеть иначе."
      ]
    },
  },
};
