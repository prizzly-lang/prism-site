/**
 * 개념 페이지 12 「물체의 색」(`/learn/object-color/`). 15개 언어(ko·en을 쓰고 검수한 뒤 번역 에이전트 3개). 게임에 챕터가 없는 교과 개념의 다섯째 페이지다
 * (OPTICS-SITE.md 3절 「물체의 색」). 틀은 다른 개념 페이지와 같고 `chapter: null`이다. 2026-12-11 작성.
 *
 * ## 게임과 닿는 곳 (prism 저장소 `src/engine/beam.ts`)
 * - 게임에는 빛을 받아 색을 반사하는 「색 있는 표면」이 없다. 가장 가까운 것은 5챕터 「정제」의 필터(자기 색 성분만 남김,
 *   투명한 색 물체와 같은 발상)와, 합쳐진 색이 목표와 정확히 같을 때만 켜지는 결정이다(color-filters 페이지와 같은 내용).
 *   게임이 물체의 색(반사)을 다룬다고 쓰지 않는다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 불투명한 물체의 색은 받은 빛 가운데 어떤 빛을 반사하고 어떤 빛을 흡수하느냐로 정해진다. 투명한 색 물체는 통과시키는 빛으로.
 * - 흰 물체는 대부분의 빛을 고르게 반사, 검은 물체는 대부분 흡수(햇빛 아래 더 따뜻해진다).
 * - 비추는 빛에 그 색 성분이 없으면 물체는 어둡게 보인다. 실제 종이·잉크는 순수하지 않아 「거의 검게」, 「어둡게」로 쓴다.
 * - 노란 종이는 빨강과 초록을 함께 반사하는 경우가 많다(빛의 합성으로 노랑). 그래서 빨간 빛 아래서 빨갛게, 초록 빛 아래서
 *   초록으로, 파란 빛 아래서 어둡게 보인다. 종이마다 다르니 「대개」로 쓴다.
 * - 저압 나트륨등은 거의 한 색(노란 주황) 빛이라 그 아래서는 색 구별이 어렵다. 요즘은 LED로 바뀌는 곳이 많다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표에 「물체의 색」 행이 없다. 한국 2022 개정에서 따로 찾지 않았으므로 심화로 두고,
 *   이어 볼 단원으로 표에 있는 빛의 합성 [9과10-03]만 밝힌다. 영국 KS3은 표의 색 필터 행에 「흡수·반사에 따른 색」이 있어
 *   그 표현만 쓴다. NGSS는 쓰지 않는다.
 *
 * ## 다른 페이지와 겹치지 않게
 * - 색 필터 페이지에 「셀로판지를 눈앞에 대고 빨간 물건과 초록 물건 보기」 실험과 「물체의 색도 비슷한 발상일까」 단락이 있다.
 *   이 페이지의 실험은 색 빛(휴대폰 화면)으로 색 종이를 비추는 쪽이다. 「물감은 어두워지고」 문장은 쓰지 않는다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 물체의 색을 다룬다는 말, 파장 수치, 색 온도, 원뿔세포(따로 개념 페이지 예정).
 */
export default {
  slug: 'object-color',
  order: 12,
  chapter: null,
  date: '2026-12-11',
  updated: '2026-12-11',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '물체의 색',
      seoTitle: '물체의 색은 왜 그렇게 보일까: 반사와 흡수로 정해지는 색 | PRISM',
      subtitle: '색 빛으로 색종이 비추기 · 교과 개념',
      desc: '빨간 사과는 왜 빨갛게 보이고, 초록 빛 아래서는 왜 거의 검게 보일까요? 휴대폰 화면의 색 빛으로 색종이를 비추는 실험으로, 물체의 색이 빛의 반사와 흡수로 정해지는 원리를 쉽게 설명합니다.',
      definition: '물체의 색은 물체가 받은 빛 가운데 어떤 색의 빛을 반사하고 어떤 색의 빛을 흡수하는지에 따라 정해집니다. 흰빛 아래에서 빨간 사과는 빨간 빛을 주로 반사하고 다른 색 빛은 대부분 흡수하므로, 눈에 빨간 빛이 들어와 빨갛게 보입니다.',
      level: '초등 고학년부터 중학생',
      minutes: '15분',
      materials: '휴대폰 1대(화면을 빨강, 초록, 파랑 한 가지 색으로 가득 채운 그림을 띄웁니다), 빨강·초록·파랑·노랑·흰색·검은색 색종이 한 장씩, 어두운 방.',
      curriculum: '물체의 색만 따로 다루는 성취기준은 찾지 못해 심화 활동으로 읽으면 됩니다. 한국 중학교 과학의 빛의 합성([9과10-03])을 배운 뒤 이어 보기 좋고, 영국(잉글랜드) KS3 빛 단원은 빛의 흡수와 반사에 따른 색을 다룹니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '방을 어둡게 하고, 휴대폰 화면을 한 가지 색으로 가득 채워 손전등처럼 씁니다. 화면 밝기는 가장 밝게 하고, 야간 모드나 블루라이트 줄이기 기능은 끕니다(켜 두면 파란 화면이 어둡고 누렇게 나옵니다). 색종이 여섯 장을 책상에 나란히 놓고, 화면을 색종이에 가까이 대어 비춥니다.'],
        ['ol', [
          '먼저 방의 불을 켜고 색종이 여섯 장의 색을 확인합니다.',
          '불을 끄고 빨간 화면으로 여섯 장을 비춥니다. 빨간 종이, 흰 종이, 노란 종이가 어떻게 보이는지, 초록 종이와 파란 종이는 어떻게 보이는지 적습니다.',
          '초록 화면으로 바꾸어 같은 순서로 봅니다. 빨간 종이가 어떻게 달라졌는지 봅니다.',
          '파란 화면으로 바꾸어 봅니다. 노란 종이가 빨간 화면 아래와 어떻게 다른지 봅니다.',
          '표로 정리합니다. 줄은 종이 색, 칸은 비춘 빛의 색으로 하고 「밝음」 「어두움」과 보인 색을 씁니다.',
        ]],
        ['p', '대개 이렇게 나옵니다. 빨간 빛 아래에서 빨간 종이는 밝게, 초록 종이와 파란 종이는 어둡게(거의 검게) 보입니다. 흰 종이는 비춘 빛의 색을 그대로 띠고, 검은 종이는 어느 빛에서나 어둡습니다. 노란 종이는 빨간 빛 아래에서 빨갛게, 초록 빛 아래에서 초록으로 보이고, 파란 빛 아래에서는 어둡습니다. 색종이와 화면은 순수한 한 가지 색이 아니어서 완전히 검게 되지 않을 수 있지만, 밝고 어두운 차이는 눈에 띕니다.'],
        ['note', '<strong>안전</strong>: 어두운 방에서는 어른과 함께 하고, 바닥에 걸려 넘어지지 않도록 물건을 치우고 합니다. 밝은 화면을 눈 가까이 오래 들여다보지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '흰빛에는 여러 색의 빛이 섞여 있습니다(<a href="/learn/dispersion/">빛의 분산</a>에서 프리즘이 이 색들을 갈라 보여 줍니다). 빛이 종이에 닿으면 종이는 그 가운데 일부 색을 <strong>흡수</strong>하고 나머지를 사방으로 <strong>반사</strong>합니다. 우리 눈에 들어오는 것은 반사된 빛뿐이어서, 반사된 빛의 색이 곧 우리가 보는 종이의 색입니다.'],
        ['p', '빨간 종이는 빨간 빛을 잘 반사하고 초록과 파랑은 대부분 흡수합니다. 흰빛 아래에서는 빨간 빛만 돌아와 빨갛게 보입니다. 그런데 초록 빛만 비추면 빨간 종이가 반사할 빨간 빛이 처음부터 없습니다. 초록 빛은 흡수되고 돌아오는 빛이 거의 없으니 어둡게 보입니다. 물체의 색은 물체 혼자 정하는 것이 아니라, <strong>비추는 빛과 물체가 함께</strong> 정합니다.'],
        ['p', '흰 종이는 대부분의 색을 고르게 반사해서, 비추는 빛의 색이 그대로 보입니다. 검은 종이는 대부분의 빛을 흡수해서 어느 빛 아래에서나 어둡습니다. 노란 종이는 대개 빨강과 초록을 함께 반사합니다. 흰빛 아래에서 빨강과 초록이 함께 눈에 들어오면 우리는 노랑으로 느낍니다(<a href="/learn/light-mixing/">빛의 합성</a>). 그래서 노란 종이는 빨간 빛 아래에서는 빨갛게, 초록 빛 아래에서는 초록으로 보이고, 둘 다 없는 파란 빛 아래에서는 어둡습니다.'],
        ['h3', '투명한 물체의 색'],
        ['p', '색유리나 색 셀로판지처럼 빛이 지나가는 물체는 <strong>통과시키는 빛</strong>의 색으로 보입니다. 빨간 셀로판지는 빨간 빛을 통과시키고 다른 색은 대부분 흡수합니다. 이 내용은 <a href="/learn/color-filters/">색 필터</a> 페이지에 실험과 함께 있습니다.'],
        ['h3', '자주 하는 오해'],
        ['p', '「빨간 사과는 빨간색을 가지고 있다」고 생각하기 쉽지만, 사과가 빨간 빛을 만들어 내는 것은 아닙니다. 사과는 받은 빛 가운데 빨간 빛을 많이 돌려보낼 뿐이고, 어떤 빛을 흡수할지는 껍질 속 색소가 정합니다. 그래서 같은 사과도 비추는 빛이 바뀌면 다르게 보이고, 빛이 전혀 없는 곳에서는 색이 보이지 않습니다.'],

        ['h2', '생활 속 예'],
        ['ul', [
          '<strong>가게 조명과 옷 색</strong>: 가게 안 조명 아래에서 고른 옷이 햇빛 아래에서 조금 다른 색으로 보일 때가 있습니다. 비추는 빛에 들어 있는 색의 비율이 달라서입니다.',
          '<strong>주황빛 가로등</strong>: 일부 오래된 가로등(저압 나트륨등)은 거의 한 가지 색의 노란 주황 빛만 냅니다. 그 아래에서는 빨간 차와 파란 차가 둘 다 어둡게 보여 색을 구별하기 어렵습니다.',
          '<strong>햇빛 아래 흰 옷과 검은 옷</strong>: 검은 옷은 햇빛을 대부분 흡수해서 더 따뜻해지고, 흰 옷은 많이 반사해서 덜 뜨거워집니다.',
          '<strong>나뭇잎의 초록</strong>: 잎은 빨강과 파랑 빛을 많이 흡수해 광합성에 쓰고, 초록 빛은 상대적으로 많이 반사해서 초록으로 보입니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 빛을 받아 색을 반사하는 색 있는 물체가 나오지 않습니다. 게임의 빛은 거울과 반투명 거울에서 꺾이거나 갈라지고, 프리즘에서 색으로 나뉘고, 결정에 닿은 색이 목표 색과 맞으면 결정이 켜집니다.'],
        ['p', '이 페이지와 가장 가까운 조각은 5챕터 「정제」의 <a href="/learn/color-filters/">필터</a>입니다. 필터는 자기 색 성분만 남기고 나머지 색을 없애서, 투명한 색 물체가 빛을 거르는 모습과 같은 발상입니다. 결정은 받은 색이 목표 색과 정확히 같을 때만 켜지므로, 흰빛 대신 필요한 색만 보내야 합니다. <a href="/daily/">오늘의 빛 퍼즐</a>에서 필터가 나오는 판을 만날 수 있습니다.'],
      ],
      check: [
        {
          q: '흰빛 아래에서 빨갛게 보이는 종이에 초록 빛만 비추면 어떻게 보일까요? 그 까닭은 무엇일까요?',
          a: '어둡게(거의 검게) 보입니다. 빨간 종이는 빨간 빛을 반사하고 초록 빛은 대부분 흡수하는데, 비추는 빛에 빨간 빛이 없으므로 돌아오는 빛이 거의 없기 때문입니다.',
        },
        {
          q: '흰 종이와 검은 종이는 빛을 각각 어떻게 할까요?',
          a: '흰 종이는 대부분의 색 빛을 고르게 반사하고, 검은 종이는 대부분의 빛을 흡수합니다. 그래서 흰 종이는 비추는 빛의 색으로 보이고, 검은 종이는 어느 빛에서나 어둡습니다.',
        },
        {
          q: '빨강과 초록을 함께 반사하는 노란 종이를 파란 빛으로 비추면 어떻게 보일까요?',
          a: '어둡게 보입니다. 파란 빛에는 노란 종이가 반사하는 빨강과 초록이 없고, 파랑은 대부분 흡수되기 때문입니다.',
        },
        {
          q: '빨간 셀로판지 같은 투명한 물체의 색은 무엇으로 정해질까요?',
          a: '통과시키는 빛의 색으로 정해집니다. 빨간 셀로판지는 빨간 빛을 통과시키고 다른 색은 대부분 흡수합니다.',
        },
      ],
      differs: [
        '게임에는 빛을 받아 색을 반사하는 표면이 없습니다. 이 페이지의 반사와 흡수는 게임 밖의 일입니다.',
        '게임 속 조각은 어떤 색을 반만 반사하는 일이 없습니다. 실제 색종이는 여러 색을 조금씩 섞어 반사하고, 흡수도 대개 완전하지 않습니다.',
        '실제로는 같은 빛 아래에서도 종이가 반사하는 빛의 양에 따라 밝기가 다르게 보입니다. 게임에는 이런 밝기 차이가 없습니다.',
        '이 페이지는 눈이 색을 느끼는 원리(눈 속 세포)는 다루지 않았습니다.',
      ],
    },

    en: {
      title: 'Color of objects',
      seoTitle: 'Why Do Objects Have Color? Reflection and Absorption of Light | PRISM',
      subtitle: 'Shining colored light on colored paper · science concept',
      desc: 'Why does a red apple look red, and why does it look almost black under green light? Shine colored light from a phone screen on colored paper and see how the color of an object comes from which light it reflects and which it absorbs.',
      definition: 'The color of an object depends on which colors of light it reflects and which it absorbs from the light falling on it. In white light, a red apple reflects mostly red light and absorbs most of the other colors, so red light reaches your eye and the apple looks red.',
      level: 'Upper elementary to lower secondary',
      minutes: '15 minutes',
      materials: 'One phone (show a picture that fills the screen with a single color: red, green or blue), one sheet each of red, green, blue, yellow, white and black paper, and a dark room.',
      curriculum: 'We did not find a standard just for the color of objects, so treat this as an extension activity. It follows on well from mixing colored light in Korean middle school science ([9과10-03]), and England’s KS3 light unit covers color caused by the absorption and reflection of light.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'Darken the room and fill your phone screen with a single color so you can use it like a flashlight. Turn the screen brightness all the way up, and turn off night mode or any blue-light filter, or the blue screen will look dim and yellowish. Lay the six sheets of paper side by side on a table and hold the screen close to them.'],
        ['ol', [
          'With the room light on, check the color of all six sheets.',
          'Turn the light off and shine the red screen on all six. Write down how the red, white and yellow sheets look, and how the green and blue sheets look.',
          'Switch to a green screen and look in the same order. See how the red sheet has changed.',
          'Switch to a blue screen. Compare how the yellow sheet looks now with how it looked under the red screen.',
          'Make a table with paper colors in the rows and light colors in the columns, and write “bright” or “dark” and the color you saw.',
        ]],
        ['p', 'You will usually see this. Under red light, the red sheet looks bright and the green and blue sheets look dark (almost black). The white sheet takes on the color of the light, and the black sheet stays dark under every light. The yellow sheet looks red under red light and green under green light, and dark under blue light. Colored paper and phone screens are not perfectly pure colors, so things may not go fully black, but the difference between bright and dark is easy to see.'],
        ['note', '<strong>Safety</strong>: Do it with an adult, and clear the floor first so nobody trips in the dark room. Do not stare at a bright screen close to your eyes for a long time.'],

        ['h2', 'What happened'],
        ['p', 'White light is a mixture of many colors (a prism spreads them out, as shown on the <a href="/en/learn/dispersion/">dispersion of light</a> page). When light hits the paper, the paper <strong>absorbs</strong> some of those colors and <strong>reflects</strong> the rest in all directions. Only the reflected light reaches your eye, so the color of the reflected light is the color you see.'],
        ['p', 'Red paper reflects red light well and absorbs most of the green and blue. In white light only the red comes back, so it looks red. But if you shine only green light on it, there is no red light for the paper to reflect in the first place. The green light is absorbed, almost nothing comes back, and the paper looks dark. The color of an object is not set by the object alone. It is set by <strong>the light shining on it and the object together</strong>.'],
        ['p', 'White paper reflects most colors about equally, so it shows the color of whatever light is shining on it. Black paper absorbs most light, so it looks dark under any light. Yellow paper usually reflects both red and green. When red and green reach your eye together, you see yellow (<a href="/en/learn/light-mixing/">mixing colored light</a>). So yellow paper looks red under red light and green under green light, and dark under blue light, which has neither.'],
        ['h3', 'Color of transparent objects'],
        ['p', 'Objects that let light through, such as colored glass or colored cellophane, look the color of the <strong>light they let through</strong>. Red cellophane lets red light through and absorbs most other colors. The <a href="/en/learn/color-filters/">color filters</a> page covers this with its own experiment.'],
        ['h3', 'A common mix-up'],
        ['p', 'It is easy to think that a red apple “has” red in it, but the apple does not make red light. It just sends back a lot of the red in the light that falls on it; the pigment in its skin decides which light is absorbed. That is why the same apple looks different when the light changes, and why you see no color at all where there is no light.'],

        ['h2', 'Where you see it'],
        ['ul', [
          '<strong>Shop lighting and clothes</strong>: clothes chosen under shop lights can look a slightly different color in daylight, because the mix of colors in the two kinds of light is different.',
          '<strong>Orange street lamps</strong>: some older street lamps (low-pressure sodium lamps) give out light of almost a single orange-yellow color. Under them a red car and a blue car both look dark, so it is hard to tell them apart.',
          '<strong>Black and white clothes in the sun</strong>: black clothes absorb most of the sunlight and get warmer, while white clothes reflect much of it and stay cooler.',
          '<strong>Green leaves</strong>: leaves absorb a lot of red and blue light for photosynthesis and reflect relatively more green, so they look green.',
        ]],

        ['h2', 'In the game'],
        ['p', 'PRISM, a light puzzle game by A Driven, has no colored objects that reflect light. In the game, beams turn or split at mirrors and beam splitters, split into colors at prisms, and light up a crystal when the color reaching it matches the crystal’s target.'],
        ['p', 'The closest piece to this page is the <a href="/en/learn/color-filters/">filter</a> in chapter 5, “Filtering”. A filter keeps only its own color and removes the rest, the same idea as a transparent colored object filtering light. A crystal only lights when the color it receives exactly matches its target, so you have to send it just the color it needs rather than white light. You can meet filters in <a href="/en/daily/">today’s light puzzle</a>.'],
      ],
      check: [
        {
          q: 'A sheet of paper looks red in white light. How does it look under green light only, and why?',
          a: 'Dark (almost black). Red paper reflects red light and absorbs most green light, and there is no red in the light shining on it, so almost no light comes back.',
        },
        {
          q: 'What do white paper and black paper each do with light?',
          a: 'White paper reflects most colors of light about equally, and black paper absorbs most light. So white paper looks the color of the light shining on it, and black paper looks dark under any light.',
        },
        {
          q: 'Yellow paper reflects both red and green. How does it look under blue light?',
          a: 'Dark. Blue light contains none of the red or green that yellow paper reflects, and the blue is mostly absorbed.',
        },
        {
          q: 'What sets the color of a transparent object such as red cellophane?',
          a: 'The color of the light it lets through. Red cellophane lets red light through and absorbs most other colors.',
        },
      ],
      differs: [
        'The game has no surfaces that reflect colored light. The reflection and absorption on this page happen outside the game.',
        'Nothing in the game reflects part of a color. Real colored paper reflects a little of many colors, and usually does not absorb completely.',
        'In real life, papers under the same light look brighter or darker depending on how much light they reflect. The game has no such differences in brightness.',
        'This page does not cover how the eye senses color (the cells inside the eye).',
      ],
    },

    "ja": {
      "title": "物の色",
      "seoTitle": "物の色はなぜその色に見える？光の反射と吸収で決まる色 | PRISM",
      "subtitle": "色の光で色紙を照らす実験 · 教科の概念",
      "desc": "赤いリンゴはなぜ赤く見え、緑の光の下ではなぜほとんど黒く見えるのでしょう？スマートフォンの画面の色の光で色紙を照らす実験で、物の色が光の反射と吸収で決まるしくみをわかりやすく説明します。",
      "definition": "物の色は、物に当たった光のうち、どの色の光を反射し、どの色の光を吸収するかで決まります。白い光の下で赤いリンゴは主に赤い光を反射し、ほかの色の光の多くを吸収するので、目に赤い光が届いて赤く見えます。",
      "level": "小学校高学年〜中学生",
      "minutes": "15分",
      "materials": "スマートフォン1台（画面全体を赤、緑、青のどれか1色でうめた画像を表示します）、赤・緑・青・黄・白・黒の色紙を1枚ずつ、暗い部屋。",
      "curriculum": "物の色だけを扱う到達目標は見つからなかったので、発展的な活動として読んでください。韓国の中学校理科では光の合成（[9과10-03]）を学んだあとに続けて読むのに向いており、イギリス（イングランド）のKS3の光の単元では、光の吸収と反射による色を扱います。これは韓国とイングランドの教育課程についての記述で、日本の学年や単元とは異なる場合があります。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "部屋を暗くし、スマートフォンの画面を1色でうめて懐中電灯のように使います。画面の明るさはいちばん明るくし、ナイトモードやブルーライトカットの機能は切っておきます（入れたままだと青い画面が暗く黄色っぽくなります）。6枚の色紙を机に並べ、画面を色紙に近づけて照らします。"
        ],
        [
          "ol",
          [
            "まず部屋の明かりをつけて、6枚の色紙の色を確かめます。",
            "明かりを消し、赤い画面で6枚を照らします。赤い紙、白い紙、黄色い紙がどう見えるか、緑の紙と青い紙がどう見えるかを書きとめます。",
            "緑の画面に変えて、同じ順に見ていきます。赤い紙がどう変わったかを見ます。",
            "青い画面に変えて見ます。黄色い紙が赤い画面のときとどうちがうかを見ます。",
            "表にまとめます。行を紙の色、列を照らした光の色にして、「明るい」「暗い」と見えた色を書きます。"
          ]
        ],
        [
          "p",
          "たいていは次のようになります。赤い光の下では、赤い紙は明るく、緑の紙と青い紙は暗く（ほとんど黒く）見えます。白い紙は照らした光の色そのままに見え、黒い紙はどの光でも暗いままです。黄色い紙は赤い光の下では赤く、緑の光の下では緑に見え、青い光の下では暗くなります。色紙も画面も純粋な1色ではないので真っ黒にはならないこともありますが、明るさのちがいははっきりわかります。"
        ],
        [
          "note",
          "<strong>安全</strong>：暗い部屋では大人といっしょに行い、つまずかないように床の物を片づけてから始めます。明るい画面を目の近くで長く見つめないようにします。"
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "白い光にはいろいろな色の光がまざっています（<a href=\"/ja/learn/dispersion/\">光の分散</a>では、プリズムがこの色を分けて見せてくれます）。光が紙に当たると、紙はその中の一部の色を<strong>吸収</strong>し、残りをあらゆる方向に<strong>反射</strong>します。目に入ってくるのは反射した光だけなので、反射した光の色が、私たちに見える紙の色になります。"
        ],
        [
          "p",
          "赤い紙は赤い光をよく反射し、緑と青の多くを吸収します。白い光の下では赤い光だけがもどってくるので赤く見えます。ところが緑の光だけを当てると、赤い紙が反射するはずの赤い光がはじめからありません。緑の光は吸収され、もどってくる光がほとんどないので暗く見えます。物の色は物だけで決まるのではなく、<strong>照らす光と物がいっしょに</strong>決めているのです。"
        ],
        [
          "p",
          "白い紙はほとんどの色を同じくらい反射するので、照らす光の色がそのまま見えます。黒い紙はほとんどの光を吸収するので、どの光の下でも暗く見えます。黄色い紙はたいてい赤と緑をいっしょに反射します。赤と緑がいっしょに目に入ると、私たちは黄色と感じます（<a href=\"/ja/learn/light-mixing/\">光の混色</a>）。だから黄色い紙は、赤い光の下では赤く、緑の光の下では緑に見え、赤も緑もふくまない青い光の下では暗くなります。"
        ],
        [
          "h3",
          "透明な物の色"
        ],
        [
          "p",
          "色ガラスや色セロハンのように光が通りぬける物は、<strong>通す光</strong>の色に見えます。赤いセロハンは赤い光を通し、ほかの色の多くを吸収します。このことは<a href=\"/ja/learn/color-filters/\">色フィルター</a>のページで実験といっしょに説明しています。"
        ],
        [
          "h3",
          "よくある思いちがい"
        ],
        [
          "p",
          "「赤いリンゴは赤い色を持っている」と考えがちですが、リンゴが赤い光を作り出しているわけではありません。リンゴは当たった光のうち赤い光を多くはね返しているだけで、どの光を吸収するかは皮の中の色素が決めています。だから同じリンゴでも照らす光が変われば見え方が変わり、光がまったくない所では色は見えません。"
        ],
        [
          "h2",
          "身のまわりの例"
        ],
        [
          "ul",
          [
            "<strong>お店の照明と服の色</strong>：お店の照明の下で選んだ服が、日光の下では少しちがう色に見えることがあります。照らす光にふくまれる色の割合がちがうからです。",
            "<strong>オレンジ色の街灯</strong>：一部の古い街灯（低圧ナトリウムランプ）は、ほぼ1色の黄色っぽいオレンジの光だけを出します。その下では赤い車も青い車もどちらも暗く見え、色を見分けにくくなります。",
            "<strong>日なたの白い服と黒い服</strong>：黒い服は日光の多くを吸収してあたたかくなり、白い服は多くを反射するのであまり熱くなりません。",
            "<strong>葉の緑</strong>：葉は赤と青の光を多く吸収して光合成に使い、緑の光は比較的多く反射するので緑に見えます。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMには、光を受けて色を反射する色のついた物は出てきません。ゲームの光は鏡やハーフミラーで曲がったり分かれたりし、プリズムで色に分かれ、結晶に届いた色が目標の色と合うと結晶が灯ります。"
        ],
        [
          "p",
          "このページにいちばん近いピースは、第5章「フィルター」の<a href=\"/ja/learn/color-filters/\">フィルター</a>です。フィルターは自分の色の成分だけを残してほかの色を消すので、透明な色の物が光をこし取るようすと同じ発想です。結晶は届いた色が目標の色とぴったり同じときだけ灯るので、白い光ではなく必要な色だけを送らなければなりません。<a href=\"/ja/daily/\">今日のパズル</a>でも、フィルターが出てくる盤面に出会えます。"
        ]
      ],
      "check": [
        {
          "q": "白い光の下で赤く見える紙に、緑の光だけを当てるとどう見えるでしょう？そのわけは？",
          "a": "暗く（ほとんど黒く）見えます。赤い紙は赤い光を反射し、緑の光の多くを吸収しますが、照らす光に赤い光がないので、もどってくる光がほとんどないからです。"
        },
        {
          "q": "白い紙と黒い紙は、それぞれ光をどうしているでしょう？",
          "a": "白い紙はほとんどの色の光を同じくらい反射し、黒い紙はほとんどの光を吸収します。だから白い紙は照らす光の色に見え、黒い紙はどの光の下でも暗く見えます。"
        },
        {
          "q": "赤と緑をいっしょに反射する黄色い紙を青い光で照らすと、どう見えるでしょう？",
          "a": "暗く見えます。青い光には黄色い紙が反射する赤も緑もふくまれておらず、青は多くが吸収されるからです。"
        },
        {
          "q": "赤いセロハンのような透明な物の色は、何で決まるでしょう？",
          "a": "通す光の色で決まります。赤いセロハンは赤い光を通し、ほかの色の多くを吸収します。"
        }
      ],
      "differs": [
        "ゲームには、光を受けて色を反射する面はありません。このページの反射と吸収は、ゲームの外のできごとです。",
        "ゲームのピースは、ある色を半分だけ反射することはありません。実際の色紙はいろいろな色を少しずつ反射し、吸収もたいてい完全ではありません。",
        "実際には同じ光の下でも、紙が反射する光の量によって明るさがちがって見えます。ゲームにはこうした明るさのちがいはありません。",
        "このページでは、目が色を感じるしくみ（目の中の細胞）は扱っていません。"
      ]
    },

    "zh-Hans": {
      "title": "物体的颜色",
      "seoTitle": "物体为什么呈现那种颜色？由光的反射和吸收决定的颜色 | PRISM",
      "subtitle": "用色光照彩色纸 · 课本概念",
      "desc": "红苹果为什么看起来是红的，在绿光下又为什么几乎是黑的？用手机屏幕发出的色光照彩色纸，通过这个实验，浅显地讲解物体的颜色怎样由光的反射和吸收决定。",
      "definition": "物体的颜色取决于它在照到身上的光中反射哪些颜色的光、吸收哪些颜色的光。在白光下，红苹果主要反射红光，其他颜色的光大部分被吸收，进入眼睛的是红光，所以苹果看起来是红的。",
      "level": "小学高年级 · 初中",
      "minutes": "15 分钟",
      "materials": "手机 1 部（显示一张整屏只有红、绿、蓝中一种颜色的图片）、红、绿、蓝、黄、白、黑彩色纸各 1 张、一个暗的房间。",
      "curriculum": "我们没有找到专门讲物体颜色的成就标准，可作为拓展活动来读。在韩国初中科学中，适合在学完光的合成（[9과10-03]）之后接着看；英国（英格兰）KS3 的光单元讲到由光的吸收和反射决定的颜色。这是韩国和英格兰课程的说明，你所在国家的年级和单元可能不同。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "把房间弄暗，让手机屏幕整屏显示一种颜色，当手电筒用。屏幕亮度调到最高，关掉夜间模式或护眼（防蓝光）功能（开着的话，蓝色屏幕会显得又暗又发黄）。把 6 张彩色纸在桌上排成一排，把屏幕贴近纸面照。"
        ],
        [
          "ol",
          [
            "先打开房间的灯，确认 6 张彩色纸的颜色。",
            "关灯，用红色屏幕照 6 张纸。记下红纸、白纸、黄纸看起来怎样，绿纸和蓝纸看起来怎样。",
            "换成绿色屏幕，按同样的顺序看。看看红纸有什么变化。",
            "换成蓝色屏幕再看。比较黄纸和在红色屏幕下有什么不同。",
            "整理成表格：行是纸的颜色，列是照射光的颜色，写下“亮”或“暗”以及看到的颜色。"
          ]
        ],
        [
          "p",
          "结果通常是这样的：在红光下，红纸看起来很亮，绿纸和蓝纸看起来很暗（几乎是黑的）。白纸呈现照射光的颜色，黑纸在任何光下都很暗。黄纸在红光下是红的，在绿光下是绿的，在蓝光下则很暗。彩色纸和屏幕都不是纯粹的单一颜色，所以可能不会完全变黑，但亮和暗的差别很明显。"
        ],
        [
          "note",
          "<strong>安全</strong>：在暗房间里做实验要有大人陪同，先把地上的东西收好，以免绊倒。不要把明亮的屏幕放在眼前长时间盯着看。"
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "白光里混有多种颜色的光（在<a href=\"/zh-Hans/learn/dispersion/\">光的色散</a>里，三棱镜能把这些颜色分开给你看）。光照到纸上时，纸会<strong>吸收</strong>其中一部分颜色，把其余的向四面八方<strong>反射</strong>出去。进入我们眼睛的只有反射光，所以反射光的颜色就是我们看到的纸的颜色。"
        ],
        [
          "p",
          "红纸能很好地反射红光，绿光和蓝光大部分被吸收。在白光下，只有红光反射回来，所以看起来是红的。但如果只用绿光照，红纸本来要反射的红光从一开始就不存在。绿光被吸收，几乎没有光反射回来，所以看起来很暗。物体的颜色不是由物体单独决定的，而是由<strong>照射的光和物体共同</strong>决定的。"
        ],
        [
          "p",
          "白纸对大多数颜色的光反射得差不多一样多，所以照射光是什么颜色，它看起来就是什么颜色。黑纸吸收大部分的光，所以在任何光下都很暗。黄纸通常同时反射红光和绿光。红光和绿光一起进入眼睛时，我们感觉到的是黄色（<a href=\"/zh-Hans/learn/light-mixing/\">色光的混合</a>）。所以黄纸在红光下是红的，在绿光下是绿的，而在两种光都没有的蓝光下就很暗。"
        ],
        [
          "h3",
          "透明物体的颜色"
        ],
        [
          "p",
          "彩色玻璃、彩色玻璃纸这类能让光透过的物体，呈现的是<strong>它透过的光</strong>的颜色。红色玻璃纸让红光透过，其他颜色大部分被吸收。这部分内容在<a href=\"/zh-Hans/learn/color-filters/\">滤色片</a>页面里有，还配有实验。"
        ],
        [
          "h3",
          "常见的误解"
        ],
        [
          "p",
          "人们很容易以为“红苹果本身带着红色”，但苹果并不会自己发出红光。它只是把照到身上的光中的红光大量反射回来，吸收哪些光则由果皮里的色素决定。所以同一个苹果，换了照射的光看起来就不一样；在完全没有光的地方，就看不到任何颜色。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>商店灯光和衣服颜色</strong>：在商店灯光下挑的衣服，到了阳光下有时颜色看起来会稍有不同。这是因为两种光里各种颜色所占的比例不一样。",
            "<strong>橙黄色的路灯</strong>：一些老式路灯（低压钠灯）几乎只发出一种橙黄色的光。在这种灯下，红色汽车和蓝色汽车都显得很暗，很难分辨颜色。",
            "<strong>阳光下的白衣服和黑衣服</strong>：黑衣服吸收大部分阳光，会变得更热；白衣服反射掉很多阳光，不那么热。",
            "<strong>树叶的绿色</strong>：叶子大量吸收红光和蓝光用于光合作用，绿光反射得相对较多，所以看起来是绿的。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "A Driven 开发的光线解谜游戏 PRISM 里，没有会接收光并反射颜色的有色物体。游戏里的光遇到镜子和半透镜会转向或分成两束，遇到三棱镜会分成几种颜色；到达结晶的颜色与目标颜色相符时，结晶就会点亮。"
        ],
        [
          "p",
          "和本页最接近的零件是第 5 章“滤光”里的<a href=\"/zh-Hans/learn/color-filters/\">滤色片</a>。滤色片只留下自己颜色的成分，去掉其他颜色，这和透明的有色物体过滤光是同一个思路。结晶只有在收到的颜色与目标完全相同时才会点亮，所以不能送白光，只能送它需要的颜色。在<a href=\"/zh-Hans/daily/\">每日谜题</a>里也能遇到有滤色片的关卡。"
        ]
      ],
      "check": [
        {
          "q": "一张在白光下看起来是红色的纸，只用绿光照时会是什么样子？为什么？",
          "a": "看起来很暗（几乎是黑的）。红纸反射红光、吸收大部分绿光，而照射的光里没有红光，所以几乎没有光反射回来。"
        },
        {
          "q": "白纸和黑纸分别怎样对待光？",
          "a": "白纸对大多数颜色的光反射得差不多一样多，黑纸吸收大部分的光。所以白纸呈现照射光的颜色，黑纸在任何光下都很暗。"
        },
        {
          "q": "同时反射红光和绿光的黄纸，用蓝光照会是什么样子？",
          "a": "看起来很暗。蓝光里没有黄纸能反射的红光和绿光，而蓝光大部分被吸收了。"
        },
        {
          "q": "红色玻璃纸这类透明物体的颜色由什么决定？",
          "a": "由它透过的光的颜色决定。红色玻璃纸让红光透过，其他颜色大部分被吸收。"
        }
      ],
      "differs": [
        "游戏里没有会接收光并反射颜色的表面。本页讲的反射和吸收都发生在游戏之外。",
        "游戏里的零件不会只反射某种颜色的一半。真实的彩色纸会把多种颜色各反射一点，吸收通常也不完全。",
        "现实中，即使在同一种光下，纸张反射的光多少不同，看起来的亮度也不同。游戏里没有这种亮度差别。",
        "本页没有讲眼睛怎样感觉颜色（眼睛里的细胞）。"
      ]
    },

    "es": {
      "title": "El color de los objetos",
      "seoTitle": "¿Por qué los objetos tienen color? Reflexión y absorción de la luz | PRISM",
      "subtitle": "Luz de colores sobre papel de colores · concepto de ciencias",
      "desc": "¿Por qué una manzana roja se ve roja y por qué parece casi negra bajo luz verde? Ilumina papeles de colores con la pantalla de un móvil y descubre que el color de un objeto depende de qué luz refleja y qué luz absorbe.",
      "definition": "El color de un objeto depende de qué colores de la luz que le llega refleja y cuáles absorbe. Con luz blanca, una manzana roja refleja sobre todo la luz roja y absorbe la mayor parte de los demás colores, así que a tu ojo llega luz roja y la manzana se ve roja.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria",
      "minutes": "15 minutos",
      "materials": "Un móvil (con una imagen que llene la pantalla de un solo color: rojo, verde o azul), una hoja de papel rojo, verde, azul, amarillo, blanco y negro, y una habitación oscura.",
      "curriculum": "Esta referencia describe los currículos de Corea e Inglaterra, y los cursos pueden no coincidir con los de tu país. No encontramos un estándar dedicado solo al color de los objetos, así que tómalo como actividad de ampliación. Encaja bien después de la mezcla de luces de colores en ciencias de secundaria en Corea ([9과10-03]), y la unidad de luz de KS3 en Inglaterra trata el color que se debe a la absorción y la reflexión de la luz.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Oscurece la habitación y llena la pantalla del móvil de un solo color para usarla como linterna. Sube el brillo al máximo y desactiva el modo nocturno o cualquier filtro de luz azul; si no, la pantalla azul se verá tenue y amarillenta. Coloca las seis hojas una al lado de otra sobre una mesa y acerca la pantalla."
        ],
        [
          "ol",
          [
            "Con la luz de la habitación encendida, comprueba el color de las seis hojas.",
            "Apaga la luz e ilumina las seis con la pantalla roja. Anota cómo se ven las hojas roja, blanca y amarilla, y cómo se ven la verde y la azul.",
            "Cambia a una pantalla verde y mira en el mismo orden. Fíjate en cómo ha cambiado la hoja roja.",
            "Cambia a una pantalla azul. Compara cómo se ve ahora la hoja amarilla con cómo se veía bajo la pantalla roja.",
            "Haz una tabla con los colores del papel en las filas y los colores de la luz en las columnas, y escribe «clara» u «oscura» y el color que viste."
          ]
        ],
        [
          "p",
          "Normalmente verás esto. Bajo luz roja, la hoja roja se ve clara y las hojas verde y azul se ven oscuras (casi negras). La hoja blanca toma el color de la luz, y la negra sigue oscura con cualquier luz. La hoja amarilla se ve roja bajo luz roja, verde bajo luz verde y oscura bajo luz azul. El papel de colores y las pantallas de móvil no dan colores perfectamente puros, así que puede que nada llegue a verse negro del todo, pero la diferencia entre claro y oscuro se nota con facilidad."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: hazlo con un adulto y despeja antes el suelo para que nadie tropiece en la habitación a oscuras. No mires durante mucho rato una pantalla brillante muy cerca de los ojos."
        ],
        [
          "h2",
          "Qué ha pasado"
        ],
        [
          "p",
          "La luz blanca es una mezcla de muchos colores (un prisma los separa, como se ve en la página sobre <a href=\"/es/learn/dispersion/\">la dispersión de la luz</a>). Cuando la luz llega al papel, el papel <strong>absorbe</strong> algunos de esos colores y <strong>refleja</strong> el resto en todas direcciones. Solo la luz reflejada llega a tu ojo, así que el color de esa luz reflejada es el color que ves."
        ],
        [
          "p",
          "El papel rojo refleja bien la luz roja y absorbe la mayor parte de la verde y la azul. Con luz blanca solo vuelve el rojo, así que se ve rojo. Pero si lo iluminas solo con luz verde, no hay luz roja que el papel pueda reflejar. La luz verde se absorbe, casi nada vuelve y el papel se ve oscuro. El color de un objeto no lo decide solo el objeto. Lo deciden <strong>la luz que lo ilumina y el objeto juntos</strong>."
        ],
        [
          "p",
          "El papel blanco refleja casi todos los colores más o menos por igual, así que muestra el color de la luz que le llegue. El papel negro absorbe la mayor parte de la luz, así que se ve oscuro con cualquier luz. El papel amarillo suele reflejar tanto el rojo como el verde. Cuando el rojo y el verde llegan juntos a tu ojo, ves amarillo (<a href=\"/es/learn/light-mixing/\">mezcla de luces de colores</a>). Por eso el papel amarillo se ve rojo bajo luz roja, verde bajo luz verde y oscuro bajo luz azul, que no tiene ninguno de los dos."
        ],
        [
          "h3",
          "El color de los objetos transparentes"
        ],
        [
          "p",
          "Los objetos que dejan pasar la luz, como el vidrio de color o el papel celofán de color, se ven del color de la <strong>luz que dejan pasar</strong>. El celofán rojo deja pasar la luz roja y absorbe la mayor parte de los demás colores. La página sobre <a href=\"/es/learn/color-filters/\">los filtros de color</a> lo trata con su propio experimento."
        ],
        [
          "h3",
          "Una confusión frecuente"
        ],
        [
          "p",
          "Es fácil pensar que una manzana roja «tiene» el rojo dentro, pero la manzana no produce luz roja. Solo devuelve gran parte del rojo de la luz que le llega; el pigmento de su piel decide qué luz se absorbe. Por eso la misma manzana se ve distinta cuando cambia la luz, y por eso donde no hay luz no ves ningún color."
        ],
        [
          "h2",
          "Dónde lo ves"
        ],
        [
          "ul",
          [
            "<strong>La iluminación de las tiendas y la ropa</strong>: una prenda elegida bajo las luces de una tienda puede verse de un color algo distinto a la luz del día, porque la mezcla de colores de los dos tipos de luz es diferente.",
            "<strong>Las farolas naranjas</strong>: algunas farolas antiguas (lámparas de vapor de sodio de baja presión) dan una luz casi de un único color amarillo anaranjado. Bajo ellas, un coche rojo y uno azul se ven oscuros, así que cuesta distinguirlos.",
            "<strong>La ropa negra y blanca al sol</strong>: la ropa negra absorbe la mayor parte de la luz del sol y se calienta más, mientras que la blanca refleja gran parte de ella y se mantiene más fresca.",
            "<strong>Las hojas verdes</strong>: las hojas absorben mucha luz roja y azul para la fotosíntesis y reflejan relativamente más verde, así que se ven verdes."
          ]
        ],
        [
          "h2",
          "En el juego"
        ],
        [
          "p",
          "En PRISM, el puzle de luz de A Driven, no hay objetos de colores que reflejen la luz. En el juego, los rayos giran o se dividen en espejos y espejos semitransparentes, se separan en colores en los prismas y encienden un cristal cuando el color que le llega coincide con su objetivo."
        ],
        [
          "p",
          "La pieza más cercana a esta página es el <a href=\"/es/learn/color-filters/\">filtro</a> del capítulo 5, «Filtering» (filtrar). Un filtro conserva solo su propio color y elimina el resto, la misma idea que un objeto transparente de color que filtra la luz. Un cristal solo se enciende cuando el color que recibe coincide exactamente con su objetivo, así que tienes que enviarle justo el color que necesita y no luz blanca. Puedes encontrar filtros en <a href=\"/es/daily/\">el puzle de luz del día</a>."
        ]
      ],
      "check": [
        {
          "q": "Una hoja de papel se ve roja con luz blanca. ¿Cómo se ve solo con luz verde, y por qué?",
          "a": "Oscura (casi negra). El papel rojo refleja la luz roja y absorbe la mayor parte de la luz verde, y en la luz que lo ilumina no hay rojo, así que casi no vuelve luz."
        },
        {
          "q": "¿Qué hacen con la luz el papel blanco y el papel negro?",
          "a": "El papel blanco refleja casi todos los colores de la luz más o menos por igual, y el negro absorbe la mayor parte de la luz. Por eso el papel blanco se ve del color de la luz que lo ilumina, y el negro se ve oscuro con cualquier luz."
        },
        {
          "q": "El papel amarillo refleja el rojo y el verde. ¿Cómo se ve bajo luz azul?",
          "a": "Oscuro. La luz azul no contiene nada del rojo ni del verde que refleja el papel amarillo, y el azul se absorbe casi todo."
        },
        {
          "q": "¿Qué decide el color de un objeto transparente, como el celofán rojo?",
          "a": "El color de la luz que deja pasar. El celofán rojo deja pasar la luz roja y absorbe la mayor parte de los demás colores."
        }
      ],
      "differs": [
        "En el juego no hay superficies que reflejen luz de colores. La reflexión y la absorción de esta página ocurren fuera del juego.",
        "En el juego nada refleja solo una parte de un color. El papel de colores real refleja un poco de muchos colores y normalmente no absorbe del todo.",
        "En la realidad, bajo la misma luz los papeles se ven más claros o más oscuros según cuánta luz reflejan. En el juego no hay esas diferencias de brillo.",
        "Esta página no trata cómo percibe el ojo los colores (las células del interior del ojo)."
      ]
    },

    "fr": {
      "title": "La couleur des objets",
      "seoTitle": "Pourquoi les objets ont-ils une couleur ? Réflexion et absorption de la lumière | PRISM",
      "subtitle": "De la lumière colorée sur du papier coloré · notion de sciences",
      "desc": "Pourquoi une pomme rouge paraît-elle rouge, et presque noire sous une lumière verte ? Éclairez des papiers de couleur avec l’écran d’un téléphone et découvrez que la couleur d’un objet dépend de la lumière qu’il renvoie et de celle qu’il absorbe.",
      "definition": "La couleur d’un objet dépend des couleurs de la lumière reçue qu’il renvoie et de celles qu’il absorbe. En lumière blanche, une pomme rouge renvoie surtout la lumière rouge et absorbe la plupart des autres couleurs : c’est de la lumière rouge qui arrive à l’œil, et la pomme paraît rouge.",
      "level": "De la fin de l’école primaire au début du collège",
      "minutes": "15 minutes",
      "materials": "Un téléphone (avec une image qui remplit l’écran d’une seule couleur : rouge, vert ou bleu), une feuille de papier rouge, verte, bleue, jaune, blanche et noire, et une pièce sombre.",
      "curriculum": "Cette référence décrit les programmes de la Corée et de l’Angleterre, et les niveaux peuvent différer de ceux de votre pays. Nous n’avons pas trouvé d’attendu consacré uniquement à la couleur des objets : lisez cette page comme une activité d’approfondissement. Elle prolonge bien le mélange des lumières colorées en sciences au collège en Corée ([9과10-03]), et l’unité sur la lumière du KS3 en Angleterre traite de la couleur due à l’absorption et à la réflexion de la lumière.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "Faites l’obscurité dans la pièce et remplissez l’écran du téléphone d’une seule couleur pour vous en servir comme d’une lampe. Mettez la luminosité au maximum et désactivez le mode nuit ou tout filtre de lumière bleue, sinon l’écran bleu paraîtra faible et jaunâtre. Posez les six feuilles côte à côte sur une table et approchez l’écran."
        ],
        [
          "ol",
          [
            "Lumière de la pièce allumée, vérifiez la couleur des six feuilles.",
            "Éteignez la lumière et éclairez les six feuilles avec l’écran rouge. Notez l’aspect des feuilles rouge, blanche et jaune, puis celui des feuilles verte et bleue.",
            "Passez à un écran vert et regardez dans le même ordre. Observez comment la feuille rouge a changé.",
            "Passez à un écran bleu. Comparez l’aspect de la feuille jaune maintenant avec son aspect sous l’écran rouge.",
            "Faites un tableau avec les couleurs du papier en lignes et les couleurs de la lumière en colonnes, et écrivez « clair » ou « sombre » et la couleur observée."
          ]
        ],
        [
          "p",
          "Voici ce que l’on observe en général. Sous la lumière rouge, la feuille rouge paraît claire, et les feuilles verte et bleue paraissent sombres (presque noires). La feuille blanche prend la couleur de la lumière, et la feuille noire reste sombre sous toutes les lumières. La feuille jaune paraît rouge sous la lumière rouge, verte sous la lumière verte et sombre sous la lumière bleue. Le papier coloré et les écrans de téléphone ne donnent pas des couleurs parfaitement pures, donc rien ne devient forcément tout noir, mais la différence entre clair et sombre se voit facilement."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : faites-le avec un adulte, et dégagez d’abord le sol pour que personne ne trébuche dans la pièce sombre. Ne fixez pas longtemps un écran lumineux tout près des yeux."
        ],
        [
          "h2",
          "Ce qui s’est passé"
        ],
        [
          "p",
          "La lumière blanche est un mélange de nombreuses couleurs (un prisme les étale, comme le montre la page <a href=\"/fr/learn/dispersion/\">la dispersion de la lumière</a>). Quand la lumière atteint le papier, celui-ci <strong>absorbe</strong> certaines de ces couleurs et <strong>renvoie</strong> le reste dans toutes les directions. Seule la lumière renvoyée arrive à l’œil : la couleur de cette lumière renvoyée est la couleur que l’on voit."
        ],
        [
          "p",
          "Le papier rouge renvoie bien la lumière rouge et absorbe la plus grande partie du vert et du bleu. En lumière blanche, seul le rouge revient, donc il paraît rouge. Mais si on l’éclaire uniquement en lumière verte, il n’y a aucune lumière rouge à renvoyer. La lumière verte est absorbée, presque rien ne revient et le papier paraît sombre. La couleur d’un objet ne dépend pas de l’objet seul. Elle dépend de <strong>la lumière qui l’éclaire et de l’objet, ensemble</strong>."
        ],
        [
          "p",
          "Le papier blanc renvoie presque toutes les couleurs à peu près autant, il montre donc la couleur de la lumière qui l’éclaire. Le papier noir absorbe la plus grande partie de la lumière, il paraît donc sombre sous n’importe quelle lumière. Le papier jaune renvoie en général à la fois le rouge et le vert. Quand le rouge et le vert arrivent ensemble à l’œil, on voit du jaune (<a href=\"/fr/learn/light-mixing/\">le mélange des lumières colorées</a>). C’est pourquoi le papier jaune paraît rouge sous la lumière rouge, vert sous la lumière verte, et sombre sous la lumière bleue, qui ne contient ni l’un ni l’autre."
        ],
        [
          "h3",
          "La couleur des objets transparents"
        ],
        [
          "p",
          "Les objets qui laissent passer la lumière, comme le verre coloré ou le papier cellophane coloré, ont la couleur de la <strong>lumière qu’ils laissent passer</strong>. Le cellophane rouge laisse passer la lumière rouge et absorbe la plupart des autres couleurs. La page <a href=\"/fr/learn/color-filters/\">les filtres colorés</a> traite ce sujet avec sa propre expérience."
        ],
        [
          "h3",
          "Une confusion fréquente"
        ],
        [
          "p",
          "On pense facilement qu’une pomme rouge « contient » du rouge, mais la pomme ne produit pas de lumière rouge. Elle renvoie simplement une grande partie du rouge de la lumière qui l’éclaire ; c’est le pigment de sa peau qui décide quelle lumière est absorbée. C’est pourquoi la même pomme change d’aspect quand la lumière change, et pourquoi on ne voit aucune couleur là où il n’y a pas de lumière."
        ],
        [
          "h2",
          "Où on le voit"
        ],
        [
          "ul",
          [
            "<strong>L’éclairage des magasins et les vêtements</strong> : un vêtement choisi sous les lampes d’un magasin peut paraître d’une couleur un peu différente à la lumière du jour, car le mélange de couleurs des deux lumières n’est pas le même.",
            "<strong>Les lampadaires orange</strong> : certains anciens lampadaires (lampes à vapeur de sodium basse pression) émettent une lumière presque d’une seule couleur jaune orangé. Sous ces lampes, une voiture rouge et une voiture bleue paraissent toutes deux sombres, et on a du mal à les distinguer.",
            "<strong>Les vêtements noirs et blancs au soleil</strong> : les vêtements noirs absorbent la plus grande partie de la lumière du soleil et chauffent davantage, tandis que les vêtements blancs en renvoient une grande partie et restent plus frais.",
            "<strong>Les feuilles vertes</strong> : les feuilles absorbent beaucoup de lumière rouge et bleue pour la photosynthèse et renvoient relativement plus de vert, c’est pourquoi elles paraissent vertes."
          ]
        ],
        [
          "h2",
          "Dans le jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, il n’y a pas d’objets colorés qui renvoient la lumière. Dans le jeu, les faisceaux tournent ou se divisent sur les miroirs et les miroirs semi-réfléchissants, se séparent en couleurs dans les prismes, et allument un cristal quand la couleur qui l’atteint correspond à sa couleur cible."
        ],
        [
          "p",
          "La pièce la plus proche de cette page est le <a href=\"/fr/learn/color-filters/\">filtre</a> du chapitre 5, « Filtering » (filtrer). Un filtre ne garde que sa propre couleur et supprime le reste, la même idée qu’un objet transparent coloré qui filtre la lumière. Un cristal ne s’allume que si la couleur reçue correspond exactement à sa couleur cible : il faut donc lui envoyer juste la couleur dont il a besoin, et non de la lumière blanche. Vous trouverez des filtres dans <a href=\"/fr/daily/\">le puzzle de lumière du jour</a>."
        ]
      ],
      "check": [
        {
          "q": "Une feuille de papier paraît rouge en lumière blanche. Comment paraît-elle sous une lumière uniquement verte, et pourquoi ?",
          "a": "Sombre (presque noire). Le papier rouge renvoie la lumière rouge et absorbe la plus grande partie de la lumière verte, et la lumière qui l’éclaire ne contient pas de rouge : presque aucune lumière ne revient."
        },
        {
          "q": "Que font respectivement le papier blanc et le papier noir avec la lumière ?",
          "a": "Le papier blanc renvoie presque toutes les couleurs de la lumière à peu près autant, et le papier noir absorbe la plus grande partie de la lumière. Le papier blanc prend donc la couleur de la lumière qui l’éclaire, et le papier noir paraît sombre sous n’importe quelle lumière."
        },
        {
          "q": "Le papier jaune renvoie le rouge et le vert. Comment paraît-il sous une lumière bleue ?",
          "a": "Sombre. La lumière bleue ne contient ni le rouge ni le vert que renvoie le papier jaune, et le bleu est en grande partie absorbé."
        },
        {
          "q": "Qu’est-ce qui détermine la couleur d’un objet transparent comme le cellophane rouge ?",
          "a": "La couleur de la lumière qu’il laisse passer. Le cellophane rouge laisse passer la lumière rouge et absorbe la plupart des autres couleurs."
        }
      ],
      "differs": [
        "Le jeu n’a pas de surfaces qui renvoient de la lumière colorée. La réflexion et l’absorption de cette page se passent en dehors du jeu.",
        "Dans le jeu, rien ne renvoie seulement une partie d’une couleur. Un vrai papier coloré renvoie un peu de nombreuses couleurs et, en général, n’absorbe pas complètement.",
        "Dans la réalité, sous une même lumière, les papiers paraissent plus clairs ou plus sombres selon la quantité de lumière qu’ils renvoient. Le jeu n’a pas ces différences de luminosité.",
        "Cette page ne traite pas de la façon dont l’œil perçoit les couleurs (les cellules à l’intérieur de l’œil)."
      ]
    },

    "id": {
      "title": "Warna benda",
      "seoTitle": "Mengapa benda berwarna? Pemantulan dan penyerapan cahaya | PRISM",
      "subtitle": "Menyinari kertas warna dengan cahaya berwarna · konsep pelajaran sains",
      "desc": "Mengapa apel merah terlihat merah, dan mengapa di bawah cahaya hijau ia tampak hampir hitam? Sinari kertas warna dengan cahaya berwarna dari layar ponsel, lalu lihat bagaimana warna sebuah benda ditentukan oleh cahaya yang dipantulkan dan diserapnya.",
      "definition": "Warna sebuah benda ditentukan oleh warna cahaya mana yang dipantulkannya dan mana yang diserapnya dari cahaya yang mengenainya. Di bawah cahaya putih, apel merah terutama memantulkan cahaya merah dan menyerap sebagian besar warna lain, sehingga cahaya merah sampai ke mata dan apel terlihat merah.",
      "level": "Kelas 5–6 SD sampai SMP",
      "minutes": "15 menit",
      "materials": "1 ponsel (tampilkan gambar yang memenuhi layar dengan satu warna: merah, hijau, atau biru), masing-masing 1 lembar kertas merah, hijau, biru, kuning, putih, dan hitam, serta ruangan yang gelap.",
      "curriculum": "Kami tidak menemukan capaian pembelajaran yang khusus membahas warna benda, jadi gunakan halaman ini sebagai kegiatan pengayaan. Keterangan berikut merujuk pada kurikulum Korea Selatan dan Inggris: halaman ini cocok dipelajari setelah materi pencampuran cahaya berwarna di IPA SMP Korea ([9과10-03]), dan unit cahaya KS3 di Inggris (England) membahas warna yang timbul dari penyerapan dan pemantulan cahaya. Letak topik ini dalam kurikulummu bisa berbeda.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Gelapkan ruangan dan penuhi layar ponselmu dengan satu warna supaya bisa dipakai seperti senter. Atur kecerahan layar paling tinggi, dan matikan mode malam atau filter cahaya biru (kalau menyala, layar biru akan tampak redup dan kekuningan). Letakkan enam lembar kertas berjajar di meja, lalu dekatkan layar ke kertas untuk menyinarinya."
        ],
        [
          "ol",
          [
            "Nyalakan lampu ruangan dan periksa warna keenam lembar kertas.",
            "Matikan lampu dan sinari keenam kertas dengan layar merah. Catat bagaimana kertas merah, putih, dan kuning terlihat, dan bagaimana kertas hijau dan biru terlihat.",
            "Ganti dengan layar hijau dan amati dengan urutan yang sama. Perhatikan bagaimana kertas merah berubah.",
            "Ganti dengan layar biru. Bandingkan tampilan kertas kuning sekarang dengan saat disinari layar merah.",
            "Buat tabel dengan warna kertas di baris dan warna cahaya di kolom, lalu tulis “terang” atau “gelap” dan warna yang terlihat."
          ]
        ],
        [
          "p",
          "Biasanya hasilnya seperti ini. Di bawah cahaya merah, kertas merah terlihat terang, sedangkan kertas hijau dan biru terlihat gelap (hampir hitam). Kertas putih mengikuti warna cahaya yang menyinarinya, dan kertas hitam tetap gelap di bawah cahaya apa pun. Kertas kuning terlihat merah di bawah cahaya merah, hijau di bawah cahaya hijau, dan gelap di bawah cahaya biru. Kertas warna dan layar ponsel bukan warna yang benar-benar murni, jadi kertas mungkin tidak menjadi hitam sepenuhnya, tetapi perbedaan terang dan gelap mudah terlihat."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: lakukan bersama orang dewasa, dan rapikan lantai lebih dulu supaya tidak ada yang tersandung di ruangan gelap. Jangan menatap layar yang terang dari dekat dalam waktu lama."
        ],
        [
          "h2",
          "Apa yang terjadi?"
        ],
        [
          "p",
          "Cahaya putih adalah campuran cahaya berbagai warna (prisma memisahkan warna-warna itu, seperti di halaman <a href=\"/id/learn/dispersion/\">dispersi cahaya</a>). Saat cahaya mengenai kertas, kertas <strong>menyerap</strong> sebagian warna itu dan <strong>memantulkan</strong> sisanya ke segala arah. Yang masuk ke mata kita hanya cahaya yang dipantulkan, jadi warna cahaya pantulan itulah warna kertas yang kita lihat."
        ],
        [
          "p",
          "Kertas merah memantulkan cahaya merah dengan baik dan menyerap sebagian besar cahaya hijau dan biru. Di bawah cahaya putih, hanya merah yang kembali, jadi kertas terlihat merah. Namun jika hanya disinari cahaya hijau, sejak awal tidak ada cahaya merah yang bisa dipantulkan. Cahaya hijau diserap, hampir tidak ada cahaya yang kembali, dan kertas terlihat gelap. Warna benda tidak ditentukan oleh benda itu sendiri, tetapi oleh <strong>cahaya yang menyinarinya dan benda itu bersama-sama</strong>."
        ],
        [
          "p",
          "Kertas putih memantulkan sebagian besar warna dengan merata, jadi ia menampilkan warna cahaya yang menyinarinya. Kertas hitam menyerap sebagian besar cahaya, jadi tampak gelap di bawah cahaya apa pun. Kertas kuning biasanya memantulkan merah dan hijau sekaligus. Saat merah dan hijau masuk ke mata bersama-sama, kita melihat kuning (<a href=\"/id/learn/light-mixing/\">pencampuran cahaya</a>). Karena itu kertas kuning terlihat merah di bawah cahaya merah, hijau di bawah cahaya hijau, dan gelap di bawah cahaya biru yang tidak mengandung keduanya."
        ],
        [
          "h3",
          "Warna benda bening"
        ],
        [
          "p",
          "Benda yang dilewati cahaya, seperti kaca berwarna atau kertas mika berwarna, terlihat sewarna dengan <strong>cahaya yang diloloskannya</strong>. Kertas mika merah meloloskan cahaya merah dan menyerap sebagian besar warna lain. Halaman <a href=\"/id/learn/color-filters/\">filter warna</a> membahas hal ini lengkap dengan percobaannya."
        ],
        [
          "h3",
          "Salah paham yang sering terjadi"
        ],
        [
          "p",
          "Orang mudah mengira apel merah “memiliki” warna merah, padahal apel tidak membuat cahaya merah. Apel hanya memantulkan kembali banyak cahaya merah dari cahaya yang mengenainya; pigmen di kulitnya menentukan cahaya mana yang diserap. Itulah sebabnya apel yang sama terlihat berbeda saat cahayanya berganti, dan di tempat tanpa cahaya sama sekali kita tidak melihat warna apa pun."
        ],
        [
          "h2",
          "Contoh dalam kehidupan sehari-hari"
        ],
        [
          "ul",
          [
            "<strong>Lampu toko dan warna pakaian</strong>: pakaian yang dipilih di bawah lampu toko kadang terlihat sedikit berbeda warnanya di bawah sinar matahari, karena campuran warna dalam kedua cahaya itu berbeda.",
            "<strong>Lampu jalan oranye</strong>: sebagian lampu jalan lama (lampu natrium tekanan rendah) memancarkan cahaya kuning oranye yang hampir satu warna saja. Di bawahnya, mobil merah dan mobil biru sama-sama tampak gelap sehingga sulit dibedakan.",
            "<strong>Baju hitam dan putih di bawah matahari</strong>: baju hitam menyerap sebagian besar sinar matahari sehingga lebih hangat, sedangkan baju putih memantulkan banyak cahaya sehingga tetap lebih sejuk.",
            "<strong>Hijaunya daun</strong>: daun banyak menyerap cahaya merah dan biru untuk fotosintesis dan memantulkan relatif lebih banyak cahaya hijau, sehingga daun terlihat hijau."
          ]
        ],
        [
          "h2",
          "Satu adegan dalam gim"
        ],
        [
          "p",
          "PRISM, gim teka-teki cahaya buatan A Driven, tidak memiliki benda berwarna yang memantulkan cahaya. Dalam gim, berkas cahaya berbelok atau terbagi di cermin dan cermin setengah tembus, terurai menjadi warna-warna di prisma, dan menyalakan kristal ketika warna yang sampai padanya cocok dengan warna target kristal itu."
        ],
        [
          "p",
          "Kepingan yang paling dekat dengan halaman ini adalah <a href=\"/id/learn/color-filters/\">filter</a> di bab 5, “Filtering” (menyaring). Filter hanya menyisakan warnanya sendiri dan menghilangkan warna lainnya, sama seperti benda bening berwarna yang menyaring cahaya. Kristal hanya menyala jika warna yang diterimanya tepat sama dengan warna targetnya, jadi kamu harus mengirim hanya warna yang dibutuhkan, bukan cahaya putih. Kamu bisa menemui filter di <a href=\"/id/daily/\">teka-teki cahaya hari ini</a>."
        ]
      ],
      "check": [
        {
          "q": "Selembar kertas terlihat merah di bawah cahaya putih. Bagaimana tampaknya jika hanya disinari cahaya hijau, dan mengapa?",
          "a": "Gelap (hampir hitam). Kertas merah memantulkan cahaya merah dan menyerap sebagian besar cahaya hijau, sedangkan cahaya yang menyinarinya tidak mengandung merah, jadi hampir tidak ada cahaya yang kembali."
        },
        {
          "q": "Apa yang dilakukan kertas putih dan kertas hitam terhadap cahaya?",
          "a": "Kertas putih memantulkan sebagian besar warna cahaya dengan merata, sedangkan kertas hitam menyerap sebagian besar cahaya. Karena itu kertas putih terlihat sewarna dengan cahaya yang menyinarinya, dan kertas hitam terlihat gelap di bawah cahaya apa pun."
        },
        {
          "q": "Kertas kuning memantulkan merah dan hijau sekaligus. Bagaimana tampaknya di bawah cahaya biru?",
          "a": "Gelap. Cahaya biru tidak mengandung merah atau hijau yang dipantulkan kertas kuning, dan cahaya biru sebagian besar diserap."
        },
        {
          "q": "Apa yang menentukan warna benda bening seperti kertas mika merah?",
          "a": "Warna cahaya yang diloloskannya. Kertas mika merah meloloskan cahaya merah dan menyerap sebagian besar warna lain."
        }
      ],
      "differs": [
        "Dalam gim tidak ada permukaan yang memantulkan cahaya berwarna. Pemantulan dan penyerapan di halaman ini terjadi di luar gim.",
        "Tidak ada kepingan dalam gim yang memantulkan sebagian dari suatu warna. Kertas warna sungguhan memantulkan sedikit dari banyak warna, dan biasanya tidak menyerap sepenuhnya.",
        "Di dunia nyata, kertas di bawah cahaya yang sama bisa terlihat lebih terang atau lebih gelap tergantung banyaknya cahaya yang dipantulkan. Gim tidak memiliki perbedaan kecerahan seperti itu.",
        "Halaman ini tidak membahas cara mata merasakan warna (sel-sel di dalam mata)."
      ]
    },

    "de": {
      "title": "Die Farbe von Gegenständen",
      "seoTitle": "Warum haben Gegenstände eine Farbe? Reflexion und Absorption von Licht | PRISM",
      "subtitle": "Farbiges Licht auf farbigem Papier · Schulstoff Naturwissenschaften",
      "desc": "Warum sieht ein roter Apfel rot aus, und warum wirkt er unter grünem Licht fast schwarz? Beleuchte farbiges Papier mit dem Bildschirm eines Handys und finde heraus, dass die Farbe eines Gegenstands davon abhängt, welches Licht er zurückwirft und welches er absorbiert.",
      "definition": "Die Farbe eines Gegenstands hängt davon ab, welche Farben des auftreffenden Lichts er zurückwirft und welche er absorbiert. In weißem Licht wirft ein roter Apfel vor allem rotes Licht zurück und absorbiert die meisten anderen Farben, deshalb gelangt rotes Licht in dein Auge und der Apfel sieht rot aus.",
      "level": "Ende der Grundschule bis Anfang der Sekundarstufe I",
      "minutes": "15 Minuten",
      "materials": "Ein Handy (mit einem Bild, das den Bildschirm ganz in einer Farbe füllt: Rot, Grün oder Blau), je ein Blatt rotes, grünes, blaues, gelbes, weißes und schwarzes Papier und ein dunkler Raum.",
      "curriculum": "Diese Angabe beschreibt die Lehrpläne von Korea und England, die Klassenstufen können von denen bei dir abweichen. Wir haben kein Lernziel nur zur Farbe von Gegenständen gefunden, deshalb kannst du diese Seite als Vertiefung nutzen. Sie schließt gut an das Mischen von farbigem Licht im Naturwissenschaftsunterricht der koreanischen Mittelschule an ([9과10-03]), und die Lichteinheit von KS3 in England behandelt Farben, die durch Absorption und Reflexion von Licht entstehen.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Dunkle den Raum ab und füll den Handybildschirm ganz mit einer Farbe, damit du ihn wie eine Taschenlampe benutzen kannst. Stell die Helligkeit ganz hoch und schalte den Nachtmodus oder jeden Blaulichtfilter aus, sonst wirkt der blaue Bildschirm schwach und gelblich. Leg die sechs Blätter nebeneinander auf einen Tisch und halte den Bildschirm nah daran."
        ],
        [
          "ol",
          [
            "Prüfe bei eingeschaltetem Raumlicht die Farbe aller sechs Blätter.",
            "Schalte das Licht aus und beleuchte alle sechs mit dem roten Bildschirm. Schreib auf, wie das rote, das weiße und das gelbe Blatt aussehen und wie das grüne und das blaue aussehen.",
            "Wechsle zu einem grünen Bildschirm und schau in derselben Reihenfolge. Achte darauf, wie sich das rote Blatt verändert hat.",
            "Wechsle zu einem blauen Bildschirm. Vergleiche, wie das gelbe Blatt jetzt aussieht und wie es unter dem roten Bildschirm aussah.",
            "Leg eine Tabelle an, mit den Papierfarben in den Zeilen und den Lichtfarben in den Spalten, und trag „hell“ oder „dunkel“ und die Farbe ein, die du gesehen hast."
          ]
        ],
        [
          "p",
          "Meistens siehst du Folgendes. Unter rotem Licht wirkt das rote Blatt hell, das grüne und das blaue Blatt wirken dunkel (fast schwarz). Das weiße Blatt nimmt die Farbe des Lichts an, und das schwarze bleibt bei jedem Licht dunkel. Das gelbe Blatt sieht unter rotem Licht rot, unter grünem Licht grün und unter blauem Licht dunkel aus. Farbiges Papier und Handybildschirme haben keine ganz reinen Farben, deshalb wird vielleicht nichts völlig schwarz, aber der Unterschied zwischen hell und dunkel ist leicht zu erkennen."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Mach den Versuch mit einem Erwachsenen und räum vorher den Boden frei, damit im dunklen Raum niemand stolpert. Schau nicht lange aus der Nähe in einen hellen Bildschirm."
        ],
        [
          "h2",
          "Was passiert ist"
        ],
        [
          "p",
          "Weißes Licht ist eine Mischung aus vielen Farben (ein Prisma fächert sie auf, wie auf der Seite <a href=\"/de/learn/dispersion/\">Dispersion des Lichts</a> gezeigt). Wenn Licht auf das Papier trifft, <strong>absorbiert</strong> das Papier einige dieser Farben und <strong>reflektiert</strong> den Rest, also wirft ihn in alle Richtungen zurück. Nur das zurückgeworfene Licht gelangt in dein Auge, also ist die Farbe dieses Lichts die Farbe, die du siehst."
        ],
        [
          "p",
          "Rotes Papier wirft rotes Licht gut zurück und absorbiert den größten Teil von Grün und Blau. In weißem Licht kommt nur das Rot zurück, deshalb sieht es rot aus. Beleuchtest du es aber nur mit grünem Licht, gibt es gar kein rotes Licht, das das Papier zurückwerfen könnte. Das grüne Licht wird absorbiert, fast nichts kommt zurück, und das Papier wirkt dunkel. Die Farbe eines Gegenstands wird nicht vom Gegenstand allein bestimmt. Sie wird vom <strong>Licht, das auf ihn fällt, und vom Gegenstand gemeinsam</strong> bestimmt."
        ],
        [
          "p",
          "Weißes Papier wirft fast alle Farben etwa gleich stark zurück, deshalb zeigt es die Farbe des Lichts, das gerade darauf fällt. Schwarzes Papier absorbiert das meiste Licht, deshalb wirkt es bei jedem Licht dunkel. Gelbes Papier wirft meist sowohl Rot als auch Grün zurück. Wenn Rot und Grün zusammen in dein Auge gelangen, siehst du Gelb (<a href=\"/de/learn/light-mixing/\">Mischen von farbigem Licht</a>). Deshalb sieht gelbes Papier unter rotem Licht rot aus, unter grünem Licht grün und unter blauem Licht dunkel, denn darin ist keins von beiden enthalten."
        ],
        [
          "h3",
          "Die Farbe durchsichtiger Gegenstände"
        ],
        [
          "p",
          "Gegenstände, die Licht durchlassen, etwa farbiges Glas oder farbige Folie, haben die Farbe des <strong>Lichts, das sie durchlassen</strong>. Rote Folie lässt rotes Licht durch und absorbiert die meisten anderen Farben. Die Seite <a href=\"/de/learn/color-filters/\">Farbfilter</a> behandelt das mit einem eigenen Versuch."
        ],
        [
          "h3",
          "Eine häufige Verwechslung"
        ],
        [
          "p",
          "Man denkt leicht, ein roter Apfel „habe“ das Rot in sich, aber der Apfel erzeugt kein rotes Licht. Er wirft nur einen großen Teil des Rots aus dem Licht zurück, das auf ihn fällt; der Farbstoff in seiner Schale bestimmt, welches Licht absorbiert wird. Deshalb sieht derselbe Apfel anders aus, wenn sich das Licht ändert, und deshalb siehst du dort, wo kein Licht ist, überhaupt keine Farbe."
        ],
        [
          "h2",
          "Wo du das siehst"
        ],
        [
          "ul",
          [
            "<strong>Ladenbeleuchtung und Kleidung</strong>: Kleidung, die man unter dem Licht im Laden aussucht, kann bei Tageslicht etwas anders gefärbt wirken, weil die Farbmischung der beiden Lichtarten unterschiedlich ist.",
            "<strong>Orangefarbene Straßenlampen</strong>: Manche älteren Straßenlampen (Natriumdampf-Niederdrucklampen) geben Licht in fast nur einer orangegelben Farbe ab. Darunter sehen ein rotes und ein blaues Auto beide dunkel aus, sodass man sie kaum auseinanderhalten kann.",
            "<strong>Schwarze und weiße Kleidung in der Sonne</strong>: Schwarze Kleidung absorbiert den größten Teil des Sonnenlichts und wird wärmer, weiße Kleidung wirft viel davon zurück und bleibt kühler.",
            "<strong>Grüne Blätter</strong>: Blätter absorbieren für die Fotosynthese viel rotes und blaues Licht und werfen vergleichsweise mehr Grün zurück, deshalb sehen sie grün aus."
          ]
        ],
        [
          "h2",
          "Im Spiel"
        ],
        [
          "p",
          "In PRISM, dem Lichträtsel von A Driven, gibt es keine farbigen Gegenstände, die Licht zurückwerfen. Im Spiel werden Strahlen an Spiegeln und halbdurchlässigen Spiegeln umgelenkt oder geteilt, an Prismen in Farben zerlegt und bringen einen Kristall zum Leuchten, wenn die Farbe, die ihn erreicht, seiner Zielfarbe entspricht."
        ],
        [
          "p",
          "Das Teil, das dieser Seite am nächsten kommt, ist der <a href=\"/de/learn/color-filters/\">Filter</a> in Kapitel 5 „Filtering“ (Filtern). Ein Filter behält nur seine eigene Farbe und entfernt den Rest, dieselbe Idee wie bei einem durchsichtigen farbigen Gegenstand, der Licht filtert. Ein Kristall leuchtet nur, wenn die Farbe, die er bekommt, genau seiner Zielfarbe entspricht, deshalb musst du ihm genau die Farbe schicken, die er braucht, und kein weißes Licht. Filter findest du im <a href=\"/de/daily/\">Lichträtsel des Tages</a>."
        ]
      ],
      "check": [
        {
          "q": "Ein Blatt Papier sieht in weißem Licht rot aus. Wie sieht es nur unter grünem Licht aus, und warum?",
          "a": "Dunkel (fast schwarz). Rotes Papier wirft rotes Licht zurück und absorbiert das meiste grüne Licht, und im Licht, das darauf fällt, ist kein Rot enthalten, also kommt fast kein Licht zurück."
        },
        {
          "q": "Was machen weißes und schwarzes Papier jeweils mit Licht?",
          "a": "Weißes Papier wirft fast alle Farben des Lichts etwa gleich stark zurück, und schwarzes Papier absorbiert das meiste Licht. Deshalb hat weißes Papier die Farbe des Lichts, das darauf fällt, und schwarzes Papier wirkt bei jedem Licht dunkel."
        },
        {
          "q": "Gelbes Papier wirft Rot und Grün zurück. Wie sieht es unter blauem Licht aus?",
          "a": "Dunkel. Blaues Licht enthält weder das Rot noch das Grün, das gelbes Papier zurückwirft, und das Blau wird größtenteils absorbiert."
        },
        {
          "q": "Was bestimmt die Farbe eines durchsichtigen Gegenstands wie roter Folie?",
          "a": "Die Farbe des Lichts, das er durchlässt. Rote Folie lässt rotes Licht durch und absorbiert die meisten anderen Farben."
        }
      ],
      "differs": [
        "Im Spiel gibt es keine Oberflächen, die farbiges Licht zurückwerfen. Die Reflexion und Absorption auf dieser Seite finden außerhalb des Spiels statt.",
        "Im Spiel wirft nichts nur einen Teil einer Farbe zurück. Echtes farbiges Papier wirft ein wenig von vielen Farben zurück und absorbiert meist nicht vollständig.",
        "In Wirklichkeit wirken Papiere unter demselben Licht heller oder dunkler, je nachdem, wie viel Licht sie zurückwerfen. Im Spiel gibt es solche Helligkeitsunterschiede nicht.",
        "Diese Seite behandelt nicht, wie das Auge Farben wahrnimmt (die Zellen im Inneren des Auges)."
      ]
    },

    "pt-BR": {
      "title": "A cor dos objetos",
      "seoTitle": "Por que os objetos têm cor? Reflexão e absorção da luz | PRISM",
      "subtitle": "Luz colorida sobre papel colorido · conceito de ciências",
      "desc": "Por que uma maçã vermelha parece vermelha, e quase preta sob luz verde? Ilumine papéis coloridos com a tela de um celular e descubra que a cor de um objeto depende de qual luz ele reflete e qual luz ele absorve.",
      "definition": "A cor de um objeto depende de quais cores da luz que incide sobre ele são refletidas e quais são absorvidas. Sob luz branca, uma maçã vermelha reflete principalmente a luz vermelha e absorve a maior parte das outras cores, então é luz vermelha que chega ao seu olho e a maçã parece vermelha.",
      "level": "Do fim dos anos iniciais ao começo dos anos finais do Ensino Fundamental",
      "minutes": "15 minutos",
      "materials": "Um celular (com uma imagem que preencha a tela com uma só cor: vermelho, verde ou azul), uma folha de papel vermelho, verde, azul, amarelo, branco e preto, e um cômodo escuro.",
      "curriculum": "Esta referência descreve os currículos da Coreia e da Inglaterra, e os anos escolares podem não coincidir com os do Brasil. Não encontramos uma habilidade dedicada só à cor dos objetos, então use esta página como atividade de aprofundamento. Ela vem bem depois da mistura de luzes coloridas em Ciências nos anos finais do ensino fundamental na Coreia ([9과10-03]), e a unidade sobre luz do KS3 na Inglaterra trata da cor causada pela absorção e pela reflexão da luz.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "Escureça o cômodo e preencha a tela do celular com uma só cor para usá-la como lanterna. Aumente o brilho ao máximo e desligue o modo noturno ou qualquer filtro de luz azul; senão, a tela azul vai parecer fraca e amarelada. Coloque as seis folhas lado a lado sobre uma mesa e aproxime a tela delas."
        ],
        [
          "ol",
          [
            "Com a luz do cômodo acesa, confira a cor das seis folhas.",
            "Apague a luz e ilumine as seis com a tela vermelha. Anote como ficam as folhas vermelha, branca e amarela, e como ficam a verde e a azul.",
            "Mude para uma tela verde e olhe na mesma ordem. Veja como a folha vermelha mudou.",
            "Mude para uma tela azul. Compare como a folha amarela aparece agora com como ela aparecia sob a tela vermelha.",
            "Faça uma tabela com as cores do papel nas linhas e as cores da luz nas colunas, e escreva “clara” ou “escura” e a cor que você viu."
          ]
        ],
        [
          "p",
          "Normalmente você vai ver isto. Sob luz vermelha, a folha vermelha parece clara e as folhas verde e azul parecem escuras (quase pretas). A folha branca fica com a cor da luz, e a preta continua escura com qualquer luz. A folha amarela parece vermelha sob luz vermelha, verde sob luz verde e escura sob luz azul. O papel colorido e as telas de celular não têm cores perfeitamente puras, então talvez nada fique totalmente preto, mas a diferença entre claro e escuro é fácil de ver."
        ],
        [
          "note",
          "<strong>Segurança</strong>: faça com um adulto e libere o chão antes, para ninguém tropeçar no cômodo escuro. Não fique olhando por muito tempo para uma tela brilhante perto dos olhos."
        ],
        [
          "h2",
          "O que aconteceu"
        ],
        [
          "p",
          "A luz branca é uma mistura de muitas cores (um prisma as separa, como mostra a página sobre <a href=\"/pt-BR/learn/dispersion/\">a dispersão da luz</a>). Quando a luz atinge o papel, ele <strong>absorve</strong> algumas dessas cores e <strong>reflete</strong> o resto em todas as direções. Só a luz refletida chega ao seu olho, então a cor da luz refletida é a cor que você vê."
        ],
        [
          "p",
          "O papel vermelho reflete bem a luz vermelha e absorve a maior parte do verde e do azul. Sob luz branca, só o vermelho volta, então ele parece vermelho. Mas se você o iluminar só com luz verde, não há luz vermelha para o papel refletir. A luz verde é absorvida, quase nada volta e o papel parece escuro. A cor de um objeto não é definida só pelo objeto. Ela é definida pela <strong>luz que o ilumina e pelo objeto, juntos</strong>."
        ],
        [
          "p",
          "O papel branco reflete quase todas as cores mais ou menos por igual, então mostra a cor de qualquer luz que o ilumine. O papel preto absorve a maior parte da luz, então parece escuro com qualquer luz. O papel amarelo geralmente reflete tanto o vermelho quanto o verde. Quando o vermelho e o verde chegam juntos ao seu olho, você vê amarelo (<a href=\"/pt-BR/learn/light-mixing/\">mistura de luzes coloridas</a>). Por isso o papel amarelo parece vermelho sob luz vermelha, verde sob luz verde e escuro sob luz azul, que não tem nenhum dos dois."
        ],
        [
          "h3",
          "A cor dos objetos transparentes"
        ],
        [
          "p",
          "Os objetos que deixam a luz passar, como o vidro colorido ou o papel celofane colorido, têm a cor da <strong>luz que deixam passar</strong>. O celofane vermelho deixa passar a luz vermelha e absorve a maior parte das outras cores. A página sobre <a href=\"/pt-BR/learn/color-filters/\">filtros de cor</a> trata disso com um experimento próprio."
        ],
        [
          "h3",
          "Uma confusão comum"
        ],
        [
          "p",
          "É fácil pensar que uma maçã vermelha “tem” vermelho dentro dela, mas a maçã não produz luz vermelha. Ela só devolve grande parte do vermelho da luz que a ilumina; é o pigmento da casca que decide qual luz é absorvida. Por isso a mesma maçã parece diferente quando a luz muda, e por isso onde não há luz você não vê cor nenhuma."
        ],
        [
          "h2",
          "Onde você vê isso"
        ],
        [
          "ul",
          [
            "<strong>A iluminação das lojas e as roupas</strong>: uma roupa escolhida sob as luzes de uma loja pode parecer de uma cor um pouco diferente à luz do dia, porque a mistura de cores dos dois tipos de luz é diferente.",
            "<strong>Os postes de luz alaranjada</strong>: alguns postes antigos (lâmpadas de vapor de sódio de baixa pressão) emitem uma luz quase de uma única cor amarelo-alaranjada. Sob essa luz, um carro vermelho e um carro azul parecem escuros, então é difícil diferenciá-los.",
            "<strong>Roupas pretas e brancas ao sol</strong>: as roupas pretas absorvem a maior parte da luz do sol e esquentam mais, enquanto as brancas refletem grande parte dela e ficam mais frescas.",
            "<strong>As folhas verdes</strong>: as folhas absorvem muita luz vermelha e azul para a fotossíntese e refletem relativamente mais verde, por isso parecem verdes."
          ]
        ],
        [
          "h2",
          "No jogo"
        ],
        [
          "p",
          "Em PRISM, o quebra-cabeça de luz da A Driven, não há objetos coloridos que reflitam a luz. No jogo, os feixes de luz mudam de direção ou se dividem em espelhos e espelhos semitransparentes, se separam em cores nos prismas e acendem um cristal quando a cor que chega a ele corresponde ao seu alvo."
        ],
        [
          "p",
          "A peça mais próxima desta página é o <a href=\"/pt-BR/learn/color-filters/\">filtro</a> do capítulo 5, “Filtering” (filtragem). Um filtro mantém só a própria cor e elimina o resto, a mesma ideia de um objeto transparente colorido que filtra a luz. Um cristal só acende quando a cor que recebe corresponde exatamente ao seu alvo, então você precisa mandar para ele exatamente a cor de que ele precisa, e não luz branca. Você encontra filtros no <a href=\"/pt-BR/daily/\">quebra-cabeça de luz do dia</a>."
        ]
      ],
      "check": [
        {
          "q": "Uma folha de papel parece vermelha sob luz branca. Como ela fica só sob luz verde, e por quê?",
          "a": "Escura (quase preta). O papel vermelho reflete a luz vermelha e absorve a maior parte da luz verde, e na luz que o ilumina não há vermelho, então quase nenhuma luz volta."
        },
        {
          "q": "O que o papel branco e o papel preto fazem, cada um, com a luz?",
          "a": "O papel branco reflete quase todas as cores da luz mais ou menos por igual, e o papel preto absorve a maior parte da luz. Por isso o papel branco fica com a cor da luz que o ilumina, e o papel preto parece escuro com qualquer luz."
        },
        {
          "q": "O papel amarelo reflete o vermelho e o verde. Como ele fica sob luz azul?",
          "a": "Escuro. A luz azul não contém nada do vermelho nem do verde que o papel amarelo reflete, e o azul é quase todo absorvido."
        },
        {
          "q": "O que define a cor de um objeto transparente como o celofane vermelho?",
          "a": "A cor da luz que ele deixa passar. O celofane vermelho deixa passar a luz vermelha e absorve a maior parte das outras cores."
        }
      ],
      "differs": [
        "No jogo não há superfícies que reflitam luz colorida. A reflexão e a absorção desta página acontecem fora do jogo.",
        "No jogo nada reflete só uma parte de uma cor. O papel colorido de verdade reflete um pouco de muitas cores e normalmente não absorve completamente.",
        "Na vida real, sob a mesma luz, os papéis parecem mais claros ou mais escuros dependendo de quanta luz refletem. O jogo não tem essas diferenças de brilho.",
        "Esta página não trata de como o olho percebe as cores (as células dentro do olho)."
      ]
    },

    "vi": {
      "title": "Màu sắc của vật",
      "seoTitle": "Vì sao vật có màu? Sự phản xạ và hấp thụ ánh sáng | PRISM",
      "subtitle": "Chiếu ánh sáng màu lên giấy màu · kiến thức khoa học",
      "desc": "Vì sao quả táo đỏ trông màu đỏ, và vì sao dưới ánh sáng xanh lá nó lại gần như đen? Chiếu ánh sáng màu từ màn hình điện thoại lên giấy màu để thấy màu của một vật được quyết định bởi ánh sáng mà nó phản xạ và hấp thụ.",
      "definition": "Màu của một vật phụ thuộc vào việc nó phản xạ những màu nào và hấp thụ những màu nào trong ánh sáng chiếu tới nó. Dưới ánh sáng trắng, quả táo đỏ chủ yếu phản xạ ánh sáng đỏ và hấp thụ phần lớn các màu khác, nên ánh sáng đỏ đi vào mắt và ta thấy quả táo màu đỏ.",
      "level": "từ tiểu học lớp trên đến THCS",
      "minutes": "15 phút",
      "materials": "Một chiếc điện thoại (mở một bức ảnh phủ kín màn hình bằng một màu: đỏ, xanh lá hoặc xanh dương), mỗi màu một tờ giấy đỏ, xanh lá, xanh dương, vàng, trắng và đen, và một căn phòng tối.",
      "curriculum": "Chúng tôi không tìm thấy yêu cầu cần đạt nào dành riêng cho màu sắc của vật, nên có thể dùng trang này như một hoạt động mở rộng. Phần sau nói về chương trình của Hàn Quốc và Anh: trang này nối tiếp tốt nội dung trộn ánh sáng màu trong môn khoa học THCS của Hàn Quốc ([9과10-03]), và chủ đề ánh sáng KS3 ở Anh (England) nói về màu sắc do sự hấp thụ và phản xạ ánh sáng. Cách chủ đề này xuất hiện trong chương trình của bạn có thể khác.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Làm tối căn phòng và cho màn hình điện thoại hiện kín một màu để dùng như đèn pin. Tăng độ sáng màn hình lên mức cao nhất, và tắt chế độ ban đêm hay bộ lọc ánh sáng xanh (nếu bật, màn hình xanh dương sẽ tối và ngả vàng). Đặt sáu tờ giấy cạnh nhau trên bàn rồi đưa màn hình lại gần để chiếu sáng chúng."
        ],
        [
          "ol",
          [
            "Bật đèn phòng và xem màu của cả sáu tờ giấy.",
            "Tắt đèn và chiếu màn hình đỏ lên cả sáu tờ. Ghi lại giấy đỏ, giấy trắng và giấy vàng trông thế nào, giấy xanh lá và giấy xanh dương trông thế nào.",
            "Đổi sang màn hình xanh lá và quan sát theo cùng thứ tự. Xem giấy đỏ đã thay đổi ra sao.",
            "Đổi sang màn hình xanh dương. So sánh giấy vàng lúc này với lúc ở dưới màn hình đỏ.",
            "Lập bảng với màu giấy ở các hàng và màu ánh sáng ở các cột, rồi ghi “sáng” hoặc “tối” và màu bạn nhìn thấy."
          ]
        ],
        [
          "p",
          "Thường thì kết quả sẽ như sau. Dưới ánh sáng đỏ, giấy đỏ trông sáng, còn giấy xanh lá và giấy xanh dương trông tối (gần như đen). Giấy trắng mang màu của ánh sáng chiếu vào, còn giấy đen thì tối dưới mọi ánh sáng. Giấy vàng trông đỏ dưới ánh sáng đỏ, xanh lá dưới ánh sáng xanh lá và tối dưới ánh sáng xanh dương. Giấy màu và màn hình điện thoại không cho màu thuần khiết hoàn toàn, nên giấy có thể không đen hẳn, nhưng sự khác biệt giữa sáng và tối vẫn dễ nhận ra."
        ],
        [
          "note",
          "<strong>An toàn</strong>: hãy làm cùng một người lớn, và dọn sàn trước để không ai bị vấp ngã trong phòng tối. Không nhìn chằm chằm vào màn hình sáng ở gần mắt trong thời gian dài."
        ],
        [
          "h2",
          "Điều gì đã xảy ra?"
        ],
        [
          "p",
          "Ánh sáng trắng là hỗn hợp của ánh sáng nhiều màu (lăng kính tách các màu ấy ra, như ở trang <a href=\"/vi/learn/dispersion/\">sự tán sắc ánh sáng</a>). Khi ánh sáng chiếu tới tờ giấy, giấy <strong>hấp thụ</strong> một số màu và <strong>phản xạ</strong> phần còn lại theo mọi hướng. Chỉ có ánh sáng phản xạ đi vào mắt ta, nên màu của ánh sáng phản xạ chính là màu giấy mà ta nhìn thấy."
        ],
        [
          "p",
          "Giấy đỏ phản xạ tốt ánh sáng đỏ và hấp thụ phần lớn ánh sáng xanh lá và xanh dương. Dưới ánh sáng trắng, chỉ có màu đỏ quay trở lại, nên giấy trông màu đỏ. Nhưng nếu chỉ chiếu ánh sáng xanh lá thì ngay từ đầu đã không có ánh sáng đỏ nào để giấy phản xạ. Ánh sáng xanh lá bị hấp thụ, gần như không có gì quay lại, và giấy trông tối. Màu của một vật không do riêng vật đó quyết định, mà do <strong>ánh sáng chiếu vào và chính vật đó cùng nhau</strong> quyết định."
        ],
        [
          "p",
          "Giấy trắng phản xạ phần lớn các màu gần như đều nhau, nên nó hiện màu của ánh sáng đang chiếu vào. Giấy đen hấp thụ phần lớn ánh sáng, nên trông tối dưới mọi ánh sáng. Giấy vàng thường phản xạ cả đỏ lẫn xanh lá. Khi đỏ và xanh lá cùng đi vào mắt, ta thấy màu vàng (<a href=\"/vi/learn/light-mixing/\">trộn ánh sáng màu</a>). Vì vậy giấy vàng trông đỏ dưới ánh sáng đỏ, xanh lá dưới ánh sáng xanh lá, và tối dưới ánh sáng xanh dương, loại ánh sáng không có cả hai màu ấy."
        ],
        [
          "h3",
          "Màu của vật trong suốt"
        ],
        [
          "p",
          "Những vật cho ánh sáng đi qua, như thủy tinh màu hay giấy bóng kính màu, có màu của <strong>ánh sáng mà chúng cho đi qua</strong>. Giấy bóng kính đỏ cho ánh sáng đỏ đi qua và hấp thụ phần lớn các màu khác. Trang <a href=\"/vi/learn/color-filters/\">kính lọc màu</a> nói về điều này kèm theo một thí nghiệm riêng."
        ],
        [
          "h3",
          "Một hiểu lầm thường gặp"
        ],
        [
          "p",
          "Ta dễ nghĩ quả táo đỏ “có” màu đỏ bên trong, nhưng quả táo không tạo ra ánh sáng đỏ. Nó chỉ hắt trở lại nhiều ánh sáng đỏ trong ánh sáng chiếu tới; sắc tố trong vỏ quyết định ánh sáng nào bị hấp thụ. Vì thế cùng một quả táo trông khác đi khi ánh sáng thay đổi, và ở nơi hoàn toàn không có ánh sáng thì ta không thấy màu nào cả."
        ],
        [
          "h2",
          "Ví dụ trong đời sống"
        ],
        [
          "ul",
          [
            "<strong>Đèn cửa hàng và màu quần áo</strong>: quần áo chọn dưới đèn trong cửa hàng đôi khi trông hơi khác màu dưới ánh nắng, vì tỉ lệ các màu trong hai loại ánh sáng ấy khác nhau.",
            "<strong>Đèn đường màu cam</strong>: một số đèn đường cũ (đèn natri áp suất thấp) chỉ phát ra ánh sáng vàng cam gần như một màu. Dưới loại đèn này, xe màu đỏ và xe màu xanh dương đều trông tối, nên khó phân biệt.",
            "<strong>Áo đen và áo trắng dưới nắng</strong>: áo đen hấp thụ phần lớn ánh nắng nên nóng hơn, còn áo trắng phản xạ nhiều nên mát hơn.",
            "<strong>Màu xanh của lá cây</strong>: lá hấp thụ nhiều ánh sáng đỏ và xanh dương để quang hợp và phản xạ tương đối nhiều ánh sáng xanh lá hơn, nên lá trông màu xanh lá."
          ]
        ],
        [
          "h2",
          "Một cảnh trong trò chơi"
        ],
        [
          "p",
          "Trò chơi giải đố ánh sáng PRISM của A Driven không có vật có màu nào phản xạ ánh sáng. Trong trò chơi, tia sáng đổi hướng hoặc chia đôi ở gương và gương bán mờ, tách thành các màu ở lăng kính, và làm tinh thể sáng lên khi màu tới được nó trùng với màu mục tiêu của tinh thể."
        ],
        [
          "p",
          "Mảnh gần nhất với trang này là <a href=\"/vi/learn/color-filters/\">kính lọc</a> ở chương 5 “Filtering” (lọc màu). Kính lọc chỉ giữ lại màu của chính nó và loại bỏ các màu khác, cùng ý tưởng với một vật trong suốt có màu lọc ánh sáng. Tinh thể chỉ sáng khi màu nó nhận được đúng bằng màu mục tiêu, nên bạn phải gửi tới đúng màu nó cần chứ không phải ánh sáng trắng. Bạn có thể gặp kính lọc trong <a href=\"/vi/daily/\">câu đố mỗi ngày</a>."
        ]
      ],
      "check": [
        {
          "q": "Một tờ giấy trông màu đỏ dưới ánh sáng trắng. Nếu chỉ chiếu ánh sáng xanh lá thì nó trông thế nào, và vì sao?",
          "a": "Tối (gần như đen). Giấy đỏ phản xạ ánh sáng đỏ và hấp thụ phần lớn ánh sáng xanh lá, mà ánh sáng chiếu vào lại không có màu đỏ, nên gần như không có ánh sáng nào quay lại."
        },
        {
          "q": "Giấy trắng và giấy đen làm gì với ánh sáng?",
          "a": "Giấy trắng phản xạ phần lớn các màu ánh sáng gần như đều nhau, còn giấy đen hấp thụ phần lớn ánh sáng. Vì vậy giấy trắng mang màu của ánh sáng chiếu vào, còn giấy đen trông tối dưới mọi ánh sáng."
        },
        {
          "q": "Giấy vàng phản xạ cả đỏ lẫn xanh lá. Dưới ánh sáng xanh dương, nó trông thế nào?",
          "a": "Tối. Ánh sáng xanh dương không có màu đỏ hay xanh lá mà giấy vàng phản xạ, và màu xanh dương phần lớn bị hấp thụ."
        },
        {
          "q": "Màu của một vật trong suốt như giấy bóng kính đỏ được quyết định bởi điều gì?",
          "a": "Bởi màu của ánh sáng mà nó cho đi qua. Giấy bóng kính đỏ cho ánh sáng đỏ đi qua và hấp thụ phần lớn các màu khác."
        }
      ],
      "differs": [
        "Trò chơi không có bề mặt nào phản xạ ánh sáng màu. Sự phản xạ và hấp thụ trong trang này diễn ra bên ngoài trò chơi.",
        "Không có mảnh nào trong trò chơi phản xạ một phần của một màu. Giấy màu thật phản xạ một ít của nhiều màu, và thường không hấp thụ hoàn toàn.",
        "Trong thực tế, các tờ giấy dưới cùng một ánh sáng trông sáng hơn hoặc tối hơn tùy lượng ánh sáng chúng phản xạ. Trò chơi không có sự khác biệt về độ sáng như vậy.",
        "Trang này không nói về cách mắt cảm nhận màu sắc (các tế bào bên trong mắt)."
      ]
    },

    "it": {
      "title": "Il colore degli oggetti",
      "seoTitle": "Perché gli oggetti hanno un colore? Riflessione e assorbimento della luce | PRISM",
      "subtitle": "Luce colorata su carta colorata · concetto di scienze",
      "desc": "Perché una mela rossa appare rossa, e quasi nera sotto una luce verde? Illumina dei fogli colorati con lo schermo di un telefono e scopri che il colore di un oggetto dipende da quale luce riflette e quale assorbe.",
      "definition": "Il colore di un oggetto dipende da quali colori della luce che lo colpisce riflette e quali assorbe. Alla luce bianca una mela rossa riflette soprattutto la luce rossa e assorbe gran parte degli altri colori, quindi al tuo occhio arriva luce rossa e la mela appare rossa.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado",
      "minutes": "15 minuti",
      "materials": "Un telefono (con un’immagine che riempia lo schermo di un solo colore: rosso, verde o blu), un foglio di carta rosso, verde, blu, giallo, bianco e nero, e una stanza buia.",
      "curriculum": "Questo riferimento descrive i programmi della Corea e dell’Inghilterra, e le classi possono non coincidere con quelle del tuo paese. Non abbiamo trovato un obiettivo dedicato solo al colore degli oggetti, quindi usa questa pagina come attività di approfondimento. Si collega bene alla somma delle luci colorate nelle scienze della scuola media in Corea ([9과10-03]), e l’unità sulla luce del KS3 in Inghilterra tratta il colore dovuto all’assorbimento e alla riflessione della luce.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "Oscura la stanza e riempi lo schermo del telefono di un solo colore, così da usarlo come una torcia. Alza la luminosità al massimo e disattiva la modalità notte o qualsiasi filtro per la luce blu, altrimenti lo schermo blu sembrerà debole e giallognolo. Metti i sei fogli uno accanto all’altro su un tavolo e avvicina lo schermo."
        ],
        [
          "ol",
          [
            "Con la luce della stanza accesa, controlla il colore dei sei fogli.",
            "Spegni la luce e illumina tutti e sei i fogli con lo schermo rosso. Annota come appaiono i fogli rosso, bianco e giallo, e come appaiono quelli verde e blu.",
            "Passa a uno schermo verde e guarda nello stesso ordine. Osserva come è cambiato il foglio rosso.",
            "Passa a uno schermo blu. Confronta come appare ora il foglio giallo con come appariva sotto lo schermo rosso.",
            "Fai una tabella con i colori della carta nelle righe e i colori della luce nelle colonne, e scrivi “chiaro” o “scuro” e il colore che hai visto."
          ]
        ],
        [
          "p",
          "Di solito vedrai questo. Sotto la luce rossa il foglio rosso appare chiaro, mentre quelli verde e blu appaiono scuri (quasi neri). Il foglio bianco prende il colore della luce, e quello nero resta scuro con qualsiasi luce. Il foglio giallo appare rosso sotto la luce rossa, verde sotto la luce verde e scuro sotto la luce blu. La carta colorata e gli schermi dei telefoni non danno colori perfettamente puri, quindi magari nulla diventa del tutto nero, ma la differenza tra chiaro e scuro si vede facilmente."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: fallo insieme a un adulto, e prima libera il pavimento perché nessuno inciampi nella stanza buia. Non fissare a lungo uno schermo luminoso vicino agli occhi."
        ],
        [
          "h2",
          "Che cosa è successo"
        ],
        [
          "p",
          "La luce bianca è una miscela di molti colori (un prisma li separa, come si vede nella pagina sulla <a href=\"/it/learn/dispersion/\">dispersione della luce</a>). Quando la luce colpisce la carta, la carta <strong>assorbe</strong> alcuni di quei colori e <strong>riflette</strong> il resto in tutte le direzioni. Solo la luce riflessa arriva al tuo occhio, quindi il colore della luce riflessa è il colore che vedi."
        ],
        [
          "p",
          "La carta rossa riflette bene la luce rossa e assorbe gran parte del verde e del blu. Alla luce bianca torna indietro solo il rosso, quindi appare rossa. Ma se la illumini solo con luce verde, non c’è proprio luce rossa da riflettere. La luce verde viene assorbita, quasi niente torna indietro e la carta appare scura. Il colore di un oggetto non dipende solo dall’oggetto. Dipende dalla <strong>luce che lo illumina e dall’oggetto insieme</strong>."
        ],
        [
          "p",
          "La carta bianca riflette quasi tutti i colori più o meno allo stesso modo, quindi mostra il colore della luce che la illumina. La carta nera assorbe gran parte della luce, quindi appare scura con qualsiasi luce. La carta gialla di solito riflette sia il rosso sia il verde. Quando rosso e verde arrivano insieme al tuo occhio, vedi il giallo (<a href=\"/it/learn/light-mixing/\">la somma delle luci colorate</a>). Per questo la carta gialla appare rossa sotto la luce rossa, verde sotto la luce verde e scura sotto la luce blu, che non contiene né l’uno né l’altro."
        ],
        [
          "h3",
          "Il colore degli oggetti trasparenti"
        ],
        [
          "p",
          "Gli oggetti che lasciano passare la luce, come il vetro colorato o il cellophane colorato, appaiono del colore della <strong>luce che lasciano passare</strong>. Il cellophane rosso lascia passare la luce rossa e assorbe gran parte degli altri colori. La pagina sui <a href=\"/it/learn/color-filters/\">filtri colorati</a> ne parla con un suo esperimento."
        ],
        [
          "h3",
          "Un equivoco frequente"
        ],
        [
          "p",
          "È facile pensare che una mela rossa “abbia” il rosso dentro di sé, ma la mela non produce luce rossa. Rimanda indietro gran parte del rosso contenuto nella luce che la colpisce; è il pigmento della buccia a decidere quale luce viene assorbita. Per questo la stessa mela appare diversa quando cambia la luce, e per questo dove non c’è luce non vedi nessun colore."
        ],
        [
          "h2",
          "Dove lo vedi"
        ],
        [
          "ul",
          [
            "<strong>Le luci dei negozi e i vestiti</strong>: un vestito scelto sotto le luci di un negozio può sembrare di un colore un po’ diverso alla luce del giorno, perché la miscela di colori dei due tipi di luce è diversa.",
            "<strong>I lampioni arancioni</strong>: alcuni vecchi lampioni (lampade al sodio a bassa pressione) emettono una luce quasi di un unico colore giallo arancio. Sotto di loro un’auto rossa e un’auto blu appaiono entrambe scure, quindi è difficile distinguerle.",
            "<strong>Vestiti neri e bianchi al sole</strong>: i vestiti neri assorbono gran parte della luce del sole e si scaldano di più, mentre quelli bianchi ne riflettono molta e restano più freschi.",
            "<strong>Le foglie verdi</strong>: le foglie assorbono molta luce rossa e blu per la fotosintesi e riflettono relativamente più verde, per questo appaiono verdi."
          ]
        ],
        [
          "h2",
          "Nel gioco"
        ],
        [
          "p",
          "In PRISM, il puzzle di luce di A Driven, non ci sono oggetti colorati che riflettono la luce. Nel gioco i raggi girano o si dividono sugli specchi e sugli specchi semiriflettenti, si separano nei colori nei prismi e accendono un cristallo quando il colore che lo raggiunge corrisponde al suo colore obiettivo."
        ],
        [
          "p",
          "Il pezzo più vicino a questa pagina è il <a href=\"/it/learn/color-filters/\">filtro</a> del capitolo 5, “Filtering” (filtrare). Un filtro tiene solo il proprio colore ed elimina il resto, la stessa idea di un oggetto trasparente colorato che filtra la luce. Un cristallo si accende solo quando il colore che riceve corrisponde esattamente al suo obiettivo, quindi devi mandargli proprio il colore che gli serve e non luce bianca. Puoi trovare i filtri negli <a href=\"/it/daily/\">enigmi del giorno</a>."
        ]
      ],
      "check": [
        {
          "q": "Un foglio di carta appare rosso alla luce bianca. Come appare sotto una luce solo verde, e perché?",
          "a": "Scuro (quasi nero). La carta rossa riflette la luce rossa e assorbe gran parte della luce verde, e nella luce che la illumina non c’è rosso, quindi non torna indietro quasi nessuna luce."
        },
        {
          "q": "Che cosa fanno con la luce la carta bianca e la carta nera?",
          "a": "La carta bianca riflette quasi tutti i colori della luce più o meno allo stesso modo, e la carta nera assorbe gran parte della luce. Per questo la carta bianca appare del colore della luce che la illumina, e la carta nera appare scura con qualsiasi luce."
        },
        {
          "q": "La carta gialla riflette sia il rosso sia il verde. Come appare sotto una luce blu?",
          "a": "Scura. La luce blu non contiene né il rosso né il verde che la carta gialla riflette, e il blu viene in gran parte assorbito."
        },
        {
          "q": "Che cosa determina il colore di un oggetto trasparente come il cellophane rosso?",
          "a": "Il colore della luce che lascia passare. Il cellophane rosso lascia passare la luce rossa e assorbe gran parte degli altri colori."
        }
      ],
      "differs": [
        "Nel gioco non ci sono superfici che riflettono luce colorata. La riflessione e l’assorbimento di questa pagina avvengono fuori dal gioco.",
        "Nel gioco niente riflette solo una parte di un colore. La vera carta colorata riflette un po’ di molti colori e di solito non assorbe del tutto.",
        "Nella realtà, sotto la stessa luce, i fogli appaiono più chiari o più scuri a seconda di quanta luce riflettono. Nel gioco non ci sono queste differenze di luminosità.",
        "Questa pagina non tratta il modo in cui l’occhio percepisce i colori (le cellule all’interno dell’occhio)."
      ]
    },

    "tr": {
      "title": "Cisimlerin rengi",
      "seoTitle": "Cisimler neden renkli görünür? Işığın yansıması ve soğurulması | PRISM",
      "subtitle": "Renkli kâğıtlara renkli ışık tutmak · fen kavramı",
      "desc": "Kırmızı elma neden kırmızı görünür ve yeşil ışık altında neden neredeyse siyah görünür? Telefon ekranının renkli ışığını renkli kâğıtlara tut ve bir cismin renginin hangi ışığı yansıtıp hangisini soğurduğuna nasıl bağlı olduğunu gör.",
      "definition": "Bir cismin rengi, üzerine düşen ışıktaki hangi renkleri yansıttığına ve hangilerini soğurduğuna bağlıdır. Beyaz ışıkta kırmızı bir elma çoğunlukla kırmızı ışığı yansıtır ve diğer renklerin çoğunu soğurur; bu yüzden göze kırmızı ışık ulaşır ve elma kırmızı görünür.",
      "level": "ilkokul üst sınıflardan ortaokula",
      "minutes": "15 dakika",
      "materials": "Bir telefon (ekranı tek bir renkle, kırmızı, yeşil ya da mavi ile dolduran bir resim aç), kırmızı, yeşil, mavi, sarı, beyaz ve siyah kâğıttan birer tane ve karanlık bir oda.",
      "curriculum": "Yalnızca cisimlerin rengine ayrılmış bir kazanım bulamadık; bu yüzden bu sayfayı ek bir etkinlik olarak kullanabilirsin. Aşağıdakiler Kore ve İngiltere müfredatına göndermedir: sayfa, Güney Kore ortaokul fen dersindeki renkli ışıkların karışımı konusunun ([9과10-03]) ardından iyi gider; İngiltere’nin (England) KS3 ışık ünitesi de ışığın soğurulması ve yansımasından kaynaklanan rengi ele alır. Konunun senin müfredatında nasıl yer aldığı farklı olabilir.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "Odayı karart ve telefon ekranını tek bir renkle doldurarak el feneri gibi kullan. Ekran parlaklığını en yükseğe getir, gece modunu ya da mavi ışık filtresini kapat (açık kalırsa mavi ekran soluk ve sarımsı görünür). Altı kâğıdı masaya yan yana diz ve ekranı onlara yaklaştırarak aydınlat."
        ],
        [
          "ol",
          [
            "Oda ışığı açıkken altı kâğıdın da rengine bak.",
            "Işığı kapat ve kırmızı ekranı altı kâğıda da tut. Kırmızı, beyaz ve sarı kâğıtların nasıl göründüğünü, yeşil ve mavi kâğıtların nasıl göründüğünü yaz.",
            "Yeşil ekrana geç ve aynı sırayla bak. Kırmızı kâğıdın nasıl değiştiğini gör.",
            "Mavi ekrana geç. Sarı kâğıdın şimdiki görünüşünü kırmızı ekran altındaki görünüşüyle karşılaştır.",
            "Satırlarda kâğıt renkleri, sütunlarda ışık renkleri olan bir tablo yap ve “parlak” ya da “karanlık” ile gördüğün rengi yaz."
          ]
        ],
        [
          "p",
          "Genellikle şunu görürsün. Kırmızı ışık altında kırmızı kâğıt parlak, yeşil ve mavi kâğıtlar ise karanlık (neredeyse siyah) görünür. Beyaz kâğıt ışığın rengini alır, siyah kâğıt ise her ışıkta karanlık kalır. Sarı kâğıt kırmızı ışıkta kırmızı, yeşil ışıkta yeşil, mavi ışıkta karanlık görünür. Renkli kâğıtlar ve telefon ekranları tamamen saf renkler değildir; bu yüzden kâğıt tam siyaha dönmeyebilir, ama parlak ile karanlık arasındaki fark kolayca görülür."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: Deneyi bir yetişkinle yap ve karanlık odada kimse takılıp düşmesin diye önce yerdeki eşyaları kaldır. Parlak bir ekrana gözüne yakın tutarak uzun süre bakma."
        ],
        [
          "h2",
          "Ne oldu?"
        ],
        [
          "p",
          "Beyaz ışık birçok renkteki ışığın karışımıdır (<a href=\"/tr/learn/dispersion/\">ışığın dispersiyonu</a> sayfasında görüldüğü gibi bir prizma bu renkleri ayırır). Işık kâğıda çarptığında kâğıt bu renklerin bir kısmını <strong>soğurur</strong>, geri kalanını her yöne <strong>yansıtır</strong>. Gözümüze yalnızca yansıyan ışık ulaşır; bu yüzden yansıyan ışığın rengi, gördüğümüz kâğıt rengidir."
        ],
        [
          "p",
          "Kırmızı kâğıt kırmızı ışığı iyi yansıtır, yeşil ve mavinin çoğunu soğurur. Beyaz ışıkta yalnızca kırmızı geri döner, bu yüzden kâğıt kırmızı görünür. Ama kâğıda yalnızca yeşil ışık tutarsan, kâğıdın yansıtacağı kırmızı ışık baştan yoktur. Yeşil ışık soğurulur, neredeyse hiçbir şey geri dönmez ve kâğıt karanlık görünür. Bir cismin rengini cisim tek başına belirlemez; <strong>üzerine düşen ışık ve cisim birlikte</strong> belirler."
        ],
        [
          "p",
          "Beyaz kâğıt renklerin çoğunu aşağı yukarı eşit yansıtır, bu yüzden üzerine hangi ışık düşerse o rengi gösterir. Siyah kâğıt ışığın çoğunu soğurur, bu yüzden her ışıkta karanlık görünür. Sarı kâğıt genellikle hem kırmızıyı hem yeşili yansıtır. Kırmızı ve yeşil göze birlikte ulaştığında sarı görürüz (<a href=\"/tr/learn/light-mixing/\">renkli ışıkları karıştırma</a>). Bu yüzden sarı kâğıt kırmızı ışıkta kırmızı, yeşil ışıkta yeşil, ikisini de içermeyen mavi ışıkta ise karanlık görünür."
        ],
        [
          "h3",
          "Saydam cisimlerin rengi"
        ],
        [
          "p",
          "Renkli cam ya da renkli selofan gibi ışığı geçiren cisimler, <strong>geçirdikleri ışığın</strong> renginde görünür. Kırmızı selofan kırmızı ışığı geçirir ve diğer renklerin çoğunu soğurur. <a href=\"/tr/learn/color-filters/\">Renk filtreleri</a> sayfası bunu kendi deneyiyle anlatıyor."
        ],
        [
          "h3",
          "Sık yapılan bir yanılgı"
        ],
        [
          "p",
          "Kırmızı elmanın içinde kırmızı renk “olduğunu” düşünmek kolaydır, ama elma kırmızı ışık üretmez. Yalnızca üzerine düşen ışıktaki kırmızının çoğunu geri gönderir; hangi ışığın soğurulacağını kabuğundaki pigment belirler. Bu yüzden aynı elma ışık değişince farklı görünür ve hiç ışık olmayan yerde hiçbir renk görülmez."
        ],
        [
          "h2",
          "Günlük hayattan örnekler"
        ],
        [
          "ul",
          [
            "<strong>Mağaza ışıkları ve giysi renkleri</strong>: mağaza ışığı altında seçilen bir giysi gün ışığında biraz farklı renkte görünebilir; çünkü iki ışıktaki renklerin karışımı farklıdır.",
            "<strong>Turuncu sokak lambaları</strong>: bazı eski sokak lambaları (alçak basınçlı sodyum lambalar) neredeyse tek renkli, sarı turuncu bir ışık verir. Bu ışık altında kırmızı bir araba da mavi bir araba da karanlık görünür, bu yüzden onları ayırt etmek zordur.",
            "<strong>Güneşte siyah ve beyaz giysiler</strong>: siyah giysiler güneş ışığının çoğunu soğurup daha çok ısınır, beyaz giysiler ise ışığın çoğunu yansıtıp daha serin kalır.",
            "<strong>Yaprakların yeşili</strong>: yapraklar fotosentez için kırmızı ve mavi ışığın çoğunu soğurur, yeşili görece daha çok yansıtır; bu yüzden yeşil görünür."
          ]
        ],
        [
          "h2",
          "Oyundan bir sahne"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’de ışığı yansıtan renkli cisimler yoktur. Oyunda ışınlar aynalarda ve yarı geçirgen aynalarda yön değiştirir ya da ikiye ayrılır, prizmalarda renklerine ayrılır ve bir kristale ulaşan renk kristalin hedef rengiyle eşleşince kristal yanar."
        ],
        [
          "p",
          "Bu sayfaya en yakın parça, 5. bölüm “Filtering” (süzmek) bölümündeki <a href=\"/tr/learn/color-filters/\">filtre</a>dir. Filtre yalnızca kendi rengini tutar ve diğer renkleri yok eder; bu, renkli saydam bir cismin ışığı süzmesiyle aynı fikirdir. Kristal yalnızca aldığı renk hedef rengiyle tam olarak aynıysa yanar; bu yüzden ona beyaz ışık yerine yalnızca ihtiyaç duyduğu rengi göndermelisin. Filtrelerle <a href=\"/tr/daily/\">günün bulmacası</a>nda karşılaşabilirsin."
        ]
      ],
      "check": [
        {
          "q": "Bir kâğıt beyaz ışıkta kırmızı görünüyor. Yalnızca yeşil ışık altında nasıl görünür, neden?",
          "a": "Karanlık (neredeyse siyah). Kırmızı kâğıt kırmızı ışığı yansıtır ve yeşil ışığın çoğunu soğurur; üzerine düşen ışıkta kırmızı olmadığı için neredeyse hiç ışık geri dönmez."
        },
        {
          "q": "Beyaz kâğıt ve siyah kâğıt ışığa ne yapar?",
          "a": "Beyaz kâğıt ışığın renklerinin çoğunu aşağı yukarı eşit yansıtır, siyah kâğıt ise ışığın çoğunu soğurur. Bu yüzden beyaz kâğıt üzerine düşen ışığın renginde görünür, siyah kâğıt ise her ışıkta karanlık görünür."
        },
        {
          "q": "Sarı kâğıt hem kırmızıyı hem yeşili yansıtır. Mavi ışık altında nasıl görünür?",
          "a": "Karanlık. Mavi ışıkta sarı kâğıdın yansıttığı kırmızı ya da yeşil yoktur ve mavi büyük ölçüde soğurulur."
        },
        {
          "q": "Kırmızı selofan gibi saydam bir cismin rengini ne belirler?",
          "a": "Geçirdiği ışığın rengi. Kırmızı selofan kırmızı ışığı geçirir ve diğer renklerin çoğunu soğurur."
        }
      ],
      "differs": [
        "Oyunda renkli ışığı yansıtan yüzeyler yoktur. Bu sayfadaki yansıma ve soğurma oyunun dışında olur.",
        "Oyunda hiçbir parça bir rengin yalnızca bir kısmını yansıtmaz. Gerçek renkli kâğıt birçok renkten biraz yansıtır ve genellikle tamamen soğurmaz.",
        "Gerçekte aynı ışık altındaki kâğıtlar, ne kadar ışık yansıttıklarına göre daha parlak ya da daha koyu görünür. Oyunda böyle parlaklık farkları yoktur.",
        "Bu sayfa gözün rengi nasıl algıladığını (gözün içindeki hücreler) ele almıyor."
      ]
    },

    "zh-Hant": {
      "title": "物體的顏色",
      "seoTitle": "物體為什麼呈現那種顏色？由光的反射和吸收決定的顏色 | PRISM",
      "subtitle": "用色光照色紙 · 課本概念",
      "desc": "紅蘋果為什麼看起來是紅的，在綠光下又為什麼幾乎是黑的？用手機螢幕發出的色光照色紙，透過這個實驗，淺顯地說明物體的顏色如何由光的反射和吸收決定。",
      "definition": "物體的顏色取決於它在照到身上的光中反射哪些顏色的光、吸收哪些顏色的光。在白光下，紅蘋果主要反射紅光，其他顏色的光大多被吸收，進入眼睛的是紅光，所以蘋果看起來是紅的。",
      "level": "國小高年級到國中",
      "minutes": "15 分鐘",
      "materials": "手機 1 支（顯示一張整個螢幕只有紅、綠、藍其中一種顏色的圖片）、紅、綠、藍、黃、白、黑色紙各 1 張、一個暗的房間。",
      "curriculum": "我們沒有找到專門談物體顏色的成就標準，可以當作延伸活動。在韓國國中科學裡，適合在學過光的合成（[9과10-03]）之後接著看；英國（英格蘭）KS3 的光單元談到由光的吸收和反射決定的顏色。這是在說明韓國和英格蘭的課程，這個主題在你所在地區的課程中怎麼安排，可能會不一樣。",
      "body": [
        [
          "h2",
          "小實驗"
        ],
        [
          "p",
          "把房間弄暗，讓手機螢幕整個顯示一種顏色，當成手電筒使用。螢幕亮度調到最亮，關掉夜間模式或濾藍光功能（開著的話，藍色螢幕會顯得又暗又偏黃）。把 6 張色紙在桌上排成一排，把螢幕靠近紙面照。"
        ],
        [
          "ol",
          [
            "先打開房間的燈，確認 6 張色紙的顏色。",
            "關燈，用紅色螢幕照 6 張紙。記下紅紙、白紙、黃紙看起來怎樣，綠紙和藍紙看起來怎樣。",
            "換成綠色螢幕，按照同樣的順序看。看看紅紙有什麼變化。",
            "換成藍色螢幕再看。比較黃紙和在紅色螢幕下有什麼不同。",
            "整理成表格：橫列是紙的顏色，直欄是照射光的顏色，寫下「亮」或「暗」以及看到的顏色。"
          ]
        ],
        [
          "p",
          "結果通常是這樣：在紅光下，紅紙看起來很亮，綠紙和藍紙看起來很暗（幾乎是黑的）。白紙會呈現照射光的顏色，黑紙在任何光下都很暗。黃紙在紅光下是紅的，在綠光下是綠的，在藍光下則很暗。色紙和螢幕都不是純粹的單一顏色，所以可能不會完全變黑，但亮和暗的差別很明顯。"
        ],
        [
          "note",
          "<strong>安全</strong>：在暗房間裡做實驗要有大人陪同，先把地上的東西收好，以免絆倒。不要把明亮的螢幕放在眼前長時間盯著看。"
        ],
        [
          "h2",
          "發生了什麼事"
        ],
        [
          "p",
          "白光裡混合了許多顏色的光（在<a href=\"/zh-Hant/learn/dispersion/\">光的色散</a>中，稜鏡能把這些顏色分開給你看）。光照到紙上時，紙會<strong>吸收</strong>其中一部分顏色，把其餘的向四面八方<strong>反射</strong>出去。進入我們眼睛的只有反射光，所以反射光的顏色，就是我們看到的紙的顏色。"
        ],
        [
          "p",
          "紅紙能很好地反射紅光，綠光和藍光大多被吸收。在白光下，只有紅光反射回來，所以看起來是紅的。可是如果只用綠光照，紅紙要反射的紅光從一開始就不存在。綠光被吸收，幾乎沒有光反射回來，所以看起來很暗。物體的顏色不是由物體單獨決定的，而是由<strong>照射的光和物體一起</strong>決定的。"
        ],
        [
          "p",
          "白紙對大多數顏色的光反射得差不多一樣多，所以照射光是什麼顏色，它看起來就是什麼顏色。黑紙吸收大部分的光，所以在任何光下都很暗。黃紙通常會同時反射紅光和綠光。紅光和綠光一起進入眼睛時，我們感覺到的是黃色（<a href=\"/zh-Hant/learn/light-mixing/\">光的混合</a>）。所以黃紙在紅光下是紅的，在綠光下是綠的，而在兩種光都沒有的藍光下就很暗。"
        ],
        [
          "h3",
          "透明物體的顏色"
        ],
        [
          "p",
          "彩色玻璃、彩色玻璃紙這類能讓光通過的物體，呈現的是<strong>它讓通過的光</strong>的顏色。紅色玻璃紙讓紅光通過，其他顏色大多被吸收。這部分內容在<a href=\"/zh-Hant/learn/color-filters/\">濾色鏡</a>頁面裡有，還附有實驗。"
        ],
        [
          "h3",
          "常見的誤解"
        ],
        [
          "p",
          "人們很容易以為「紅蘋果本身帶有紅色」，但蘋果並不會自己發出紅光。它只是把照到身上的光中的紅光大量反射回來，吸收哪些光則由果皮裡的色素決定。所以同一顆蘋果，換了照射的光看起來就不一樣；在完全沒有光的地方，就看不到任何顏色。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>商店燈光和衣服顏色</strong>：在商店燈光下挑的衣服，到了陽光下有時顏色看起來會有點不同。這是因為兩種光裡各種顏色所占的比例不一樣。",
            "<strong>橘黃色的路燈</strong>：一些舊式路燈（低壓鈉燈）幾乎只發出一種橘黃色的光。在這種燈下，紅色汽車和藍色汽車都顯得很暗，很難分辨顏色。",
            "<strong>陽光下的白衣服和黑衣服</strong>：黑衣服吸收大部分陽光，會變得比較熱；白衣服反射掉很多陽光，比較不熱。",
            "<strong>樹葉的綠色</strong>：葉子大量吸收紅光和藍光用來行光合作用，綠光反射得相對較多，所以看起來是綠的。"
          ]
        ],
        [
          "h2",
          "遊戲裡的場景"
        ],
        [
          "p",
          "A Driven 開發的光線謎題遊戲 PRISM 裡，沒有會接收光並反射顏色的有色物體。遊戲裡的光遇到鏡子和半透鏡會轉向或分成兩束，遇到稜鏡會分成幾種顏色；到達水晶的顏色和目標顏色相符時，水晶就會亮起來。"
        ],
        [
          "p",
          "和這一頁最接近的零件，是第 5 章「過濾」裡的<a href=\"/zh-Hant/learn/color-filters/\">濾色鏡</a>。濾色鏡只留下自己那個顏色的成分，把其他顏色去掉，這和透明的有色物體過濾光是同一個想法。水晶只有在收到的顏色和目標完全相同時才會亮，所以不能送白光，只能送它需要的顏色。在<a href=\"/zh-Hant/daily/\">每日謎題</a>裡也能遇到有濾色鏡的關卡。"
        ]
      ],
      "check": [
        {
          "q": "一張在白光下看起來是紅色的紙，只用綠光照時會是什麼樣子？為什麼？",
          "a": "看起來很暗（幾乎是黑的）。紅紙反射紅光、吸收大部分綠光，而照射的光裡沒有紅光，所以幾乎沒有光反射回來。"
        },
        {
          "q": "白紙和黑紙分別怎麼對待光？",
          "a": "白紙對大多數顏色的光反射得差不多一樣多，黑紙吸收大部分的光。所以白紙會呈現照射光的顏色，黑紙在任何光下都很暗。"
        },
        {
          "q": "同時反射紅光和綠光的黃紙，用藍光照會是什麼樣子？",
          "a": "看起來很暗。藍光裡沒有黃紙能反射的紅光和綠光，而藍光大多被吸收了。"
        },
        {
          "q": "紅色玻璃紙這類透明物體的顏色由什麼決定？",
          "a": "由它讓通過的光的顏色決定。紅色玻璃紙讓紅光通過，其他顏色大多被吸收。"
        }
      ],
      "differs": [
        "遊戲裡沒有會接收光並反射顏色的表面。這一頁談的反射和吸收，都發生在遊戲之外。",
        "遊戲裡的零件不會只反射某種顏色的一半。真實的色紙會把多種顏色各反射一點，吸收通常也不完全。",
        "現實中，即使在同一種光下，紙反射的光多寡不同，看起來的亮度也不同。遊戲裡沒有這種亮度差別。",
        "這一頁沒有談眼睛怎麼感覺顏色（眼睛裡的細胞）。"
      ]
    },

    "th": {
      "title": "สีของวัตถุ",
      "seoTitle": "ทำไมวัตถุจึงมีสี: การสะท้อนและการดูดกลืนแสง | PRISM",
      "subtitle": "ส่องแสงสีลงบนกระดาษสี · แนวคิดวิทยาศาสตร์",
      "desc": "ทำไมแอปเปิลสีแดงจึงดูเป็นสีแดง และทำไมใต้แสงสีเขียวจึงดูเกือบดำ ลองใช้แสงสีจากหน้าจอโทรศัพท์ส่องกระดาษสี แล้วดูว่าสีของวัตถุขึ้นอยู่กับแสงที่วัตถุสะท้อนและดูดกลืนอย่างไร",
      "definition": "สีของวัตถุขึ้นอยู่กับว่าวัตถุสะท้อนแสงสีใดและดูดกลืนแสงสีใดจากแสงที่ตกกระทบ ใต้แสงขาว แอปเปิลสีแดงสะท้อนแสงสีแดงเป็นส่วนใหญ่และดูดกลืนแสงสีอื่นเกือบทั้งหมด แสงสีแดงจึงเข้าสู่ตาและเราเห็นแอปเปิลเป็นสีแดง",
      "level": "ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น",
      "minutes": "15 นาที",
      "materials": "โทรศัพท์ 1 เครื่อง (เปิดภาพที่เต็มหน้าจอด้วยสีเดียว คือ แดง เขียว หรือน้ำเงิน) กระดาษสีแดง เขียว น้ำเงิน เหลือง ขาว และดำ อย่างละ 1 แผ่น และห้องที่มืด",
      "curriculum": "เราไม่พบตัวชี้วัดที่ว่าด้วยสีของวัตถุโดยเฉพาะ จึงใช้หน้านี้เป็นกิจกรรมต่อยอดได้ ข้อมูลต่อไปนี้อ้างถึงหลักสูตรของเกาหลีใต้และอังกฤษ หน้านี้เรียนต่อได้ดีหลังเรื่องการผสมแสงสีในวิทยาศาสตร์ระดับมัธยมศึกษาตอนต้นของเกาหลีใต้ ([9과10-03]) และหน่วยเรื่องแสงระดับ KS3 ของอังกฤษ (England) กล่าวถึงสีที่เกิดจากการดูดกลืนและการสะท้อนแสง เนื้อหานี้อาจอยู่ในหลักสูตรของผู้อ่านต่างออกไป",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "ทำห้องให้มืด แล้วให้หน้าจอโทรศัพท์แสดงสีเดียวเต็มจอเพื่อใช้เหมือนไฟฉาย ปรับความสว่างหน้าจอให้สูงสุด และปิดโหมดกลางคืนหรือตัวกรองแสงสีฟ้า (ถ้าเปิดไว้ หน้าจอสีน้ำเงินจะมืดและออกเหลือง) วางกระดาษทั้งหกแผ่นเรียงกันบนโต๊ะ แล้วนำหน้าจอเข้าไปส่องใกล้ ๆ"
        ],
        [
          "ol",
          [
            "เปิดไฟในห้องและดูสีของกระดาษทั้งหกแผ่นก่อน",
            "ปิดไฟ แล้วส่องกระดาษทั้งหกแผ่นด้วยหน้าจอสีแดง จดว่ากระดาษสีแดง สีขาว และสีเหลืองดูเป็นอย่างไร และกระดาษสีเขียวกับสีน้ำเงินดูเป็นอย่างไร",
            "เปลี่ยนเป็นหน้าจอสีเขียวแล้วดูตามลำดับเดิม สังเกตว่ากระดาษสีแดงเปลี่ยนไปอย่างไร",
            "เปลี่ยนเป็นหน้าจอสีน้ำเงิน เปรียบเทียบกระดาษสีเหลืองตอนนี้กับตอนที่อยู่ใต้หน้าจอสีแดง",
            "ทำตาราง ให้แถวเป็นสีของกระดาษ คอลัมน์เป็นสีของแสงที่ส่อง แล้วเขียนว่า “สว่าง” หรือ “มืด” พร้อมสีที่เห็น"
          ]
        ],
        [
          "p",
          "ผลที่ได้มักเป็นแบบนี้ ใต้แสงสีแดง กระดาษสีแดงดูสว่าง ส่วนกระดาษสีเขียวและสีน้ำเงินดูมืด (เกือบดำ) กระดาษสีขาวเป็นสีเดียวกับแสงที่ส่อง และกระดาษสีดำมืดใต้แสงทุกสี กระดาษสีเหลืองดูเป็นสีแดงใต้แสงสีแดง เป็นสีเขียวใต้แสงสีเขียว และมืดใต้แสงสีน้ำเงิน กระดาษสีและหน้าจอโทรศัพท์ไม่ใช่สีบริสุทธิ์จริง ๆ กระดาษจึงอาจไม่ดำสนิท แต่ความต่างระหว่างสว่างกับมืดก็เห็นได้ชัด"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: ทำร่วมกับผู้ใหญ่ และเก็บของบนพื้นก่อนเพื่อไม่ให้ใครสะดุดล้มในห้องมืด อย่าจ้องหน้าจอที่สว่างใกล้ตาเป็นเวลานาน"
        ],
        [
          "h2",
          "เกิดอะไรขึ้น"
        ],
        [
          "p",
          "แสงขาวมีแสงหลายสีผสมอยู่ (ปริซึมแยกสีเหล่านี้ออกจากกัน ดังที่เห็นในหน้า<a href=\"/th/learn/dispersion/\">การกระจายแสง</a>) เมื่อแสงตกกระทบกระดาษ กระดาษจะ<strong>ดูดกลืน</strong>แสงบางสีไว้ และ<strong>สะท้อน</strong>สีที่เหลือออกไปทุกทิศทาง แสงที่เข้าสู่ตาเรามีเพียงแสงที่สะท้อนออกมา สีของแสงที่สะท้อนจึงเป็นสีของกระดาษที่เราเห็น"
        ],
        [
          "p",
          "กระดาษสีแดงสะท้อนแสงสีแดงได้ดีและดูดกลืนแสงสีเขียวและสีน้ำเงินเกือบทั้งหมด ใต้แสงขาวมีเพียงแสงสีแดงที่สะท้อนกลับมา กระดาษจึงดูเป็นสีแดง แต่ถ้าส่องด้วยแสงสีเขียวอย่างเดียว ก็ไม่มีแสงสีแดงให้กระดาษสะท้อนตั้งแต่แรก แสงสีเขียวถูกดูดกลืน แทบไม่มีแสงสะท้อนกลับมา กระดาษจึงดูมืด สีของวัตถุไม่ได้ถูกกำหนดโดยตัววัตถุเพียงอย่างเดียว แต่ถูกกำหนดโดย<strong>แสงที่ส่องและตัววัตถุร่วมกัน</strong>"
        ],
        [
          "p",
          "กระดาษสีขาวสะท้อนแสงเกือบทุกสีพอ ๆ กัน จึงแสดงสีของแสงที่ส่องมา กระดาษสีดำดูดกลืนแสงเกือบทั้งหมด จึงดูมืดใต้แสงทุกสี กระดาษสีเหลืองมักสะท้อนทั้งแสงสีแดงและสีเขียว เมื่อแสงสีแดงและสีเขียวเข้าตาพร้อมกัน เราจะเห็นเป็นสีเหลือง (<a href=\"/th/learn/light-mixing/\">การผสมแสงสี</a>) กระดาษสีเหลืองจึงดูเป็นสีแดงใต้แสงสีแดง เป็นสีเขียวใต้แสงสีเขียว และมืดใต้แสงสีน้ำเงินซึ่งไม่มีทั้งสองสี"
        ],
        [
          "h3",
          "สีของวัตถุโปร่งใส"
        ],
        [
          "p",
          "วัตถุที่แสงผ่านได้ เช่น กระจกสีหรือกระดาษแก้วสี จะดูเป็นสีของ<strong>แสงที่วัตถุยอมให้ผ่าน</strong> กระดาษแก้วสีแดงยอมให้แสงสีแดงผ่านและดูดกลืนสีอื่นเกือบทั้งหมด เรื่องนี้มีอยู่ในหน้า<a href=\"/th/learn/color-filters/\">ฟิลเตอร์สี</a> พร้อมการทดลอง"
        ],
        [
          "h3",
          "ความเข้าใจผิดที่พบบ่อย"
        ],
        [
          "p",
          "เรามักคิดว่าแอปเปิลสีแดง “มี” สีแดงอยู่ในตัว แต่แอปเปิลไม่ได้สร้างแสงสีแดงขึ้นมา แอปเปิลเพียงส่งแสงสีแดงจำนวนมากในแสงที่ตกกระทบกลับออกมา ส่วนรงควัตถุในเปลือกเป็นตัวกำหนดว่าแสงใดถูกดูดกลืน แอปเปิลลูกเดียวกันจึงดูต่างไปเมื่อแสงเปลี่ยน และในที่ที่ไม่มีแสงเลยเราจะไม่เห็นสีใด ๆ"
        ],
        [
          "h2",
          "ตัวอย่างในชีวิตประจำวัน"
        ],
        [
          "ul",
          [
            "<strong>ไฟในร้านกับสีเสื้อผ้า</strong>: เสื้อผ้าที่เลือกใต้ไฟในร้านบางครั้งดูสีต่างไปเล็กน้อยเมื่ออยู่กลางแดด เพราะสัดส่วนของสีในแสงทั้งสองแบบไม่เหมือนกัน",
            "<strong>ไฟถนนสีส้ม</strong>: ไฟถนนรุ่นเก่าบางแบบ (หลอดโซเดียมความดันต่ำ) ให้แสงสีเหลืองส้มเกือบสีเดียว ใต้แสงนี้รถสีแดงและรถสีน้ำเงินดูมืดทั้งคู่ จึงแยกสีได้ยาก",
            "<strong>เสื้อสีดำและสีขาวกลางแดด</strong>: เสื้อสีดำดูดกลืนแสงอาทิตย์เกือบทั้งหมดจึงร้อนกว่า ส่วนเสื้อสีขาวสะท้อนแสงไว้มากจึงร้อนน้อยกว่า",
            "<strong>สีเขียวของใบไม้</strong>: ใบไม้ดูดกลืนแสงสีแดงและสีน้ำเงินไว้มากเพื่อใช้สังเคราะห์ด้วยแสง และสะท้อนแสงสีเขียวออกมาค่อนข้างมาก ใบไม้จึงดูเป็นสีเขียว"
          ]
        ],
        [
          "h2",
          "ในเกม"
        ],
        [
          "p",
          "PRISM เกมปริศนาแสงของ A Driven ไม่มีวัตถุมีสีที่สะท้อนแสง ในเกม ลำแสงเปลี่ยนทิศหรือแยกออกที่กระจกและกระจกกึ่งสะท้อน แยกเป็นสีต่าง ๆ ที่ปริซึม และทำให้คริสตัลติดเมื่อสีที่ไปถึงตรงกับสีเป้าหมายของคริสตัล"
        ],
        [
          "p",
          "ชิ้นส่วนที่ใกล้กับหน้านี้มากที่สุดคือ<a href=\"/th/learn/color-filters/\">ฟิลเตอร์</a>ในบทที่ 5 “Filtering” (กรองแสง) ฟิลเตอร์เหลือไว้เพียงสีของตัวเองและกำจัดสีอื่นออก ซึ่งเป็นแนวคิดเดียวกับวัตถุโปร่งใสมีสีที่กรองแสง คริสตัลจะติดก็ต่อเมื่อสีที่ได้รับตรงกับสีเป้าหมายพอดี จึงต้องส่งเฉพาะสีที่ต้องการไปแทนแสงขาว คุณพบฟิลเตอร์ได้ใน<a href=\"/th/daily/\">ปริศนาประจำวัน</a>"
        ]
      ],
      "check": [
        {
          "q": "กระดาษแผ่นหนึ่งดูเป็นสีแดงใต้แสงขาว ถ้าส่องด้วยแสงสีเขียวอย่างเดียวจะดูเป็นอย่างไร เพราะอะไร",
          "a": "ดูมืด (เกือบดำ) เพราะกระดาษสีแดงสะท้อนแสงสีแดงและดูดกลืนแสงสีเขียวเกือบทั้งหมด แต่แสงที่ส่องไม่มีสีแดงเลย จึงแทบไม่มีแสงสะท้อนกลับมา"
        },
        {
          "q": "กระดาษสีขาวและกระดาษสีดำทำอะไรกับแสง",
          "a": "กระดาษสีขาวสะท้อนแสงเกือบทุกสีพอ ๆ กัน ส่วนกระดาษสีดำดูดกลืนแสงเกือบทั้งหมด กระดาษสีขาวจึงดูเป็นสีของแสงที่ส่อง และกระดาษสีดำดูมืดใต้แสงทุกสี"
        },
        {
          "q": "กระดาษสีเหลืองสะท้อนทั้งแสงสีแดงและสีเขียว ถ้าส่องด้วยแสงสีน้ำเงินจะดูเป็นอย่างไร",
          "a": "ดูมืด เพราะแสงสีน้ำเงินไม่มีสีแดงหรือสีเขียวที่กระดาษสีเหลืองสะท้อน และแสงสีน้ำเงินส่วนใหญ่ถูกดูดกลืน"
        },
        {
          "q": "สีของวัตถุโปร่งใส เช่น กระดาษแก้วสีแดง ถูกกำหนดด้วยอะไร",
          "a": "ถูกกำหนดด้วยสีของแสงที่วัตถุยอมให้ผ่าน กระดาษแก้วสีแดงยอมให้แสงสีแดงผ่านและดูดกลืนสีอื่นเกือบทั้งหมด"
        }
      ],
      "differs": [
        "ในเกมไม่มีพื้นผิวที่สะท้อนแสงสี การสะท้อนและการดูดกลืนในหน้านี้เกิดขึ้นนอกเกม",
        "ไม่มีชิ้นส่วนใดในเกมที่สะท้อนสีใดสีหนึ่งเพียงบางส่วน กระดาษสีจริงสะท้อนแสงหลายสีปนกันเล็กน้อย และมักดูดกลืนได้ไม่หมด",
        "ในชีวิตจริง กระดาษใต้แสงเดียวกันอาจดูสว่างหรือมืดต่างกันตามปริมาณแสงที่สะท้อน ในเกมไม่มีความต่างของความสว่างแบบนี้",
        "หน้านี้ไม่ได้กล่าวถึงวิธีที่ตารับรู้สี (เซลล์ภายในดวงตา)"
      ]
    },

    "ru": {
      "title": "Цвет предметов",
      "seoTitle": "Почему предметы цветные: отражение и поглощение света | PRISM",
      "subtitle": "Цветной свет на цветной бумаге · понятие из школьной программы",
      "desc": "Почему красное яблоко выглядит красным, а в зелёном свете кажется почти чёрным? Посветите цветным светом экрана телефона на цветную бумагу и узнайте, как цвет предмета зависит от того, какой свет он отражает, а какой поглощает.",
      "definition": "Цвет предмета зависит от того, какие цвета падающего на него света он отражает, а какие поглощает. В белом свете красное яблоко отражает в основном красный свет и поглощает большую часть остальных цветов, поэтому в глаз попадает красный свет и яблоко выглядит красным.",
      "level": "от старших классов начальной школы до основной школы",
      "minutes": "15 минут",
      "materials": "Один телефон (откройте картинку, которая заливает весь экран одним цветом: красным, зелёным или синим), по одному листу красной, зелёной, синей, жёлтой, белой и чёрной бумаги и тёмная комната.",
      "curriculum": "Мы не нашли требований, посвящённых именно цвету предметов, поэтому материал можно использовать как дополнительное задание. Дальше речь о программах Южной Кореи и Англии: страница хорошо продолжает тему смешения цветного света в школьном курсе науки средней школы Южной Кореи ([9과10-03]), а раздел о свете KS3 в Англии (England) рассматривает цвет, который возникает из-за поглощения и отражения света. То, как эта тема стоит в вашей программе, может отличаться.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Затемните комнату и залейте экран телефона одним цветом, чтобы пользоваться им как фонариком. Выставьте максимальную яркость экрана и выключите ночной режим или фильтр синего света (иначе синий экран будет тусклым и желтоватым). Разложите шесть листов бумаги рядом на столе и светите на них, поднеся экран поближе."
        ],
        [
          "ol",
          [
            "При включённом свете в комнате посмотрите, какого цвета все шесть листов.",
            "Выключите свет и посветите красным экраном на все шесть листов. Запишите, как выглядят красный, белый и жёлтый листы и как выглядят зелёный и синий.",
            "Переключитесь на зелёный экран и посмотрите в том же порядке. Обратите внимание, как изменился красный лист.",
            "Переключитесь на синий экран. Сравните, как жёлтый лист выглядит сейчас и как он выглядел при красном экране.",
            "Составьте таблицу: в строках цвета бумаги, в столбцах цвета света. Запишите «светлый» или «тёмный» и цвет, который вы увидели."
          ]
        ],
        [
          "p",
          "Обычно получается так. В красном свете красный лист выглядит светлым, а зелёный и синий тёмными (почти чёрными). Белый лист принимает цвет света, а чёрный остаётся тёмным при любом свете. Жёлтый лист в красном свете выглядит красным, в зелёном зелёным, а в синем тёмным. Цветная бумага и экран телефона не дают совершенно чистых цветов, поэтому лист может не стать полностью чёрным, но разницу между светлым и тёмным легко заметить."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: проводите опыт вместе со взрослым и заранее уберите вещи с пола, чтобы никто не споткнулся в тёмной комнате. Не смотрите долго на яркий экран вблизи глаз."
        ],
        [
          "h2",
          "Что произошло"
        ],
        [
          "p",
          "Белый свет представляет собой смесь лучей многих цветов (призма разделяет эти цвета, как показано на странице о <a href=\"/ru/learn/dispersion/\">дисперсии света</a>). Когда свет падает на бумагу, бумага <strong>поглощает</strong> часть этих цветов и <strong>отражает</strong> остальные во все стороны. В глаз попадает только отражённый свет, поэтому цвет отражённого света и есть тот цвет бумаги, который мы видим."
        ],
        [
          "p",
          "Красная бумага хорошо отражает красный свет и поглощает большую часть зелёного и синего. В белом свете обратно возвращается только красный, и бумага выглядит красной. Но если светить на неё только зелёным светом, красного света, который она могла бы отразить, нет с самого начала. Зелёный свет поглощается, почти ничего не возвращается, и бумага выглядит тёмной. Цвет предмета определяет не сам предмет, а <strong>падающий на него свет и предмет вместе</strong>."
        ],
        [
          "p",
          "Белая бумага примерно одинаково отражает большинство цветов, поэтому показывает цвет того света, которым её освещают. Чёрная бумага поглощает большую часть света и выглядит тёмной при любом освещении. Жёлтая бумага обычно отражает и красный, и зелёный. Когда красный и зелёный попадают в глаз вместе, мы видим жёлтый (<a href=\"/ru/learn/light-mixing/\">смешение цветного света</a>). Поэтому жёлтая бумага в красном свете выглядит красной, в зелёном зелёной, а в синем свете, где нет ни того ни другого, тёмной."
        ],
        [
          "h3",
          "Цвет прозрачных предметов"
        ],
        [
          "p",
          "Предметы, которые пропускают свет, например цветное стекло или цветной целлофан, имеют цвет <strong>пропускаемого ими света</strong>. Красный целлофан пропускает красный свет и поглощает большую часть остальных цветов. Об этом с отдельным опытом рассказано на странице о <a href=\"/ru/learn/color-filters/\">цветных светофильтрах</a>."
        ],
        [
          "h3",
          "Частое заблуждение"
        ],
        [
          "p",
          "Легко подумать, что в красном яблоке «есть» красный цвет, но яблоко не создаёт красный свет. Оно лишь возвращает много красного из падающего на него света, а какой свет поглотится, решает пигмент в кожуре. Поэтому одно и то же яблоко выглядит по-разному при разном освещении, а там, где света нет совсем, никакого цвета не видно."
        ],
        [
          "h2",
          "Примеры из жизни"
        ],
        [
          "ul",
          [
            "<strong>Освещение в магазине и цвет одежды</strong>: одежда, выбранная при свете ламп в магазине, при дневном свете иногда кажется немного другого цвета, потому что смесь цветов в этих двух видах света разная.",
            "<strong>Оранжевые уличные фонари</strong>: некоторые старые фонари (натриевые лампы низкого давления) дают свет почти одного жёлто-оранжевого цвета. В таком свете и красная, и синяя машины выглядят тёмными, и различить их по цвету трудно.",
            "<strong>Чёрная и белая одежда на солнце</strong>: чёрная одежда поглощает большую часть солнечного света и сильнее нагревается, а белая много отражает и остаётся прохладнее.",
            "<strong>Зелёные листья</strong>: листья поглощают много красного и синего света для фотосинтеза и отражают сравнительно больше зелёного, поэтому выглядят зелёными."
          ]
        ],
        [
          "h2",
          "В игре"
        ],
        [
          "p",
          "В световой головоломке PRISM от A Driven нет цветных предметов, отражающих свет. В игре лучи поворачивают или делятся на зеркалах и полупрозрачных зеркалах, разделяются на цвета в призмах и зажигают кристалл, когда дошедший до него цвет совпадает с целевым цветом кристалла."
        ],
        [
          "p",
          "Ближе всего к этой странице <a href=\"/ru/learn/color-filters/\">фильтр</a> из главы 5 «Filtering» («Фильтрация»). Фильтр оставляет только свой цвет и убирает остальные, так же как прозрачный цветной предмет фильтрует свет. Кристалл загорается, только если полученный цвет в точности совпадает с целевым, поэтому вместо белого света нужно послать ему именно тот цвет, который нужен. Фильтры встречаются и в <a href=\"/ru/daily/\">головоломке дня</a>."
        ]
      ],
      "check": [
        {
          "q": "Лист бумаги в белом свете выглядит красным. Как он будет выглядеть, если светить на него только зелёным светом, и почему?",
          "a": "Тёмным (почти чёрным). Красная бумага отражает красный свет и поглощает большую часть зелёного, а в падающем свете нет красного, поэтому почти ничего не возвращается."
        },
        {
          "q": "Что делают со светом белая и чёрная бумага?",
          "a": "Белая бумага примерно одинаково отражает большинство цветов света, а чёрная поглощает большую часть света. Поэтому белая бумага принимает цвет падающего на неё света, а чёрная кажется тёмной при любом свете."
        },
        {
          "q": "Жёлтая бумага отражает и красный, и зелёный. Как она выглядит в синем свете?",
          "a": "Тёмной. В синем свете нет ни красного, ни зелёного, которые отражает жёлтая бумага, а синий в основном поглощается."
        },
        {
          "q": "Чем определяется цвет прозрачного предмета, например красного целлофана?",
          "a": "Цветом света, который он пропускает. Красный целлофан пропускает красный свет и поглощает большую часть остальных цветов."
        }
      ],
      "differs": [
        "В игре нет поверхностей, отражающих цветной свет. Отражение и поглощение, о которых говорится на этой странице, происходят за пределами игры.",
        "Ни один элемент игры не отражает лишь часть какого-либо цвета. Настоящая цветная бумага понемногу отражает многие цвета и обычно поглощает их не полностью.",
        "В жизни листы бумаги при одном и том же свете выглядят светлее или темнее в зависимости от того, сколько света они отражают. В игре таких различий в яркости нет.",
        "На этой странице не рассказывается, как глаз воспринимает цвет (клетки внутри глаза)."
      ]
    },
  },
};
