/**
 * 개념 페이지 15 「눈이 색을 보는 원리」(`/learn/color-vision/`). 2026-12-19 작성.
 * 15개 언어(ko·en을 쓰고 다른 에이전트 검수 뒤 번역 에이전트 3개). 게임에 챕터가 없는 교과 개념의 여덟째이자
 * OPTICS-SITE.md 3절 개념 목록의 마지막 페이지다. 틀은 다른 개념 페이지와 같고 `chapter: null`이다.
 *
 * ## 게임과 닿는 곳 (prism 저장소 v1.6 브랜치 `src/engine/types.ts`, `beam.ts`)
 * - 게임의 색은 빨강(1)·초록(2)·파랑(4) 세 성분이 있는지 없는지의 비트마스크다(`Color`, 0 = 빛 없음, 7 = 흰색).
 *   결정은 받은 색을 OR로 모아 목표 색과 정확히 같을 때만 켜진다(`crystalColor[pi] |= color`, `=== pieces[ci].color`).
 *   밝기·파장·눈·뇌는 없다. 게임이 눈이나 색각을 다룬다고 쓰지 않는다.
 * - 색각 시뮬레이션은 prism 저장소 `src/lab`(실험판 전용)에만 있고 게임에는 없다. 게임에 색각 이상 모드가 있다고 쓰지 않는다.
 *
 * ## 물리·생리 (교과서 수준에서 확인한 것만)
 * - 망막의 빛 감지 세포: 원뿔세포(밝은 곳, 색)와 막대세포(어두운 곳, 색 구별 못 함). 원뿔세포는 S·M·L 세 종류이고
 *   가장 잘 반응하는 빛이 대략 420·530·560nm. 반응 범위가 넓고 겹친다(M과 L은 특히 많이 겹친다). 그림의 곡선은 가우스 근사.
 * - 세포 하나는 얼마나 자극됐는지만 알리고 색은 세 신호를 견주어 뇌가 정한다(단일 변수 원리). 노란 빛과 빨강+초록 섞인 빛이
 *   같은 노랑으로 보이는 일은 빛의 합성 페이지에 있어 여기서는 한 문장만 쓴다.
 * - 잔상: 빨강을 오래 보면 그 자리의 L(일부 M) 원뿔세포 반응이 약해져 흰 바탕에서 청록 잔상. 초록→자홍빛, 파랑→노란빛.
 *   실제로는 뇌의 대립 처리도 함께 작용하므로 「간단히 말하면」으로 쓴다.
 * - 어두운 곳: 막대세포는 한 종류라 견줄 신호가 없어 색이 사라지고, 청록 쪽 빛에 가장 민감해 빨강이 먼저 어두워진다
 *   (푸르키네 현상, 본문에는 이름을 쓰지 않는다).
 * - 색각 이상: 흔히 남성 약 8%, 여성 약 0.5%로 알려져 있고(북유럽계 조사 기준) 집단에 따라 다르다. 적록 구별이 가장 흔하다.
 *   관련 유전자가 X 염색체에 있어 남성에게 흔하다. 개는 원뿔세포 두 종류, 꿀벌은 자외선을 본다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표에 이 행이 없다. 심화로 두고, 표에 있는 빛의 합성 [9과10-03]만 이어 볼 단원으로 밝힌다.
 *
 * ## 다른 페이지와 겹치지 않게
 * - 빛의 합성(light-mixing) 페이지에 원뿔세포 세 종류 한 단락, 「노란 빛은 정말 노란 빛일까」, 확대경으로 본 화면 점이 있다.
 *   이 페이지의 실험은 잔상과 어두운 곳의 색이고, 화면 점 실험은 쓰지 않는다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 눈·색각을 다룬다는 말, 색각 검사표 그림(진단처럼 쓰일 수 있음), 사인파·스펙트럼 식.
 */
export default {
  slug: 'color-vision',
  order: 15,
  chapter: null,
  date: '2026-12-19',
  updated: '2026-12-19',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '눈이 색을 보는 원리',
      seoTitle: '눈은 색을 어떻게 볼까: 원뿔세포와 막대세포, 잔상 실험 | PRISM',
      subtitle: '잔상과 어두운 방 실험 · 심화',
      desc: '사람의 눈은 어떻게 수많은 색을 구별할까요? 색종이 잔상 실험과 어두운 방 실험으로 원뿔세포 세 종류와 막대세포가 하는 일, 색각 이상까지 쉽게 설명합니다.',
      definition: '사람은 망막에 있는 세 종류의 원뿔세포가 빛에 반응한 세기를 뇌가 서로 견주어 색을 구별합니다. 세 종류는 각각 짧은 파장(파랑 쪽), 중간 파장(초록 쪽), 긴 파장(노랑에서 빨강 쪽)의 빛에 가장 잘 반응하고, 어두운 곳에서 일하는 막대세포는 한 종류뿐이라 색을 구별하지 못합니다.',
      level: '초등 고학년부터 중학생',
      minutes: '20분',
      materials: '빨강·초록·파랑 색종이 한 장씩(손바닥 반만 한 네모로 자릅니다), 실험 2에 섞을 노랑·흰색·회색 종이 네모 몇 장, 흰 종이 한 장, 검은 펜, 초시계(휴대폰), 저녁에 불을 끌 수 있는 방.',
      curriculum: '눈이 색을 보는 원리만 따로 다루는 성취기준은 찾지 못해 심화 활동으로 읽으면 됩니다. 한국 중학교 과학의 빛의 합성([9과10-03])을 배운 뒤 이어 보기 좋습니다.',
      body: [
        ['h2', '작은 실험'],
        ['h3', '1. 색이 거꾸로 남는 잔상'],
        ['ol', [
          '빨간 색종이 네모 가운데에 검은 펜으로 작은 점을 찍고, 밝은 곳에서 흰 종이 옆에 놓습니다.',
          '눈을 움직이지 말고 점만 30초 동안 바라봅니다.',
          '곧바로 흰 종이 위의 한 곳으로 눈을 옮겨 10초쯤 봅니다. 어떤 색의 네모가 떠오르는지 적습니다.',
          '눈을 잠시 쉰 뒤 초록 네모와 파란 네모로 되풀이합니다.',
        ]],
        ['p', '대개 이렇게 나옵니다. 빨강을 본 뒤에는 흰 종이 위에 청록빛 네모가, 초록 뒤에는 자홍빛(분홍빛 도는 보라) 네모가, 파랑 뒤에는 노르스름한 네모가 잠깐 떠올랐다가 사라집니다. 이렇게 본 것이 남는 모습을 <strong>잔상</strong>이라고 합니다.'],
        ['h3', '2. 어두운 곳에서 사라지는 색'],
        ['ol', [
          '저녁에 방의 불을 끄고, 문틈이나 창으로 들어오는 빛만 남겨 물건의 모양이 겨우 보일 만큼 어둡게 합니다. 색이 또렷이 보이면 빛을 더 줄입니다.',
          '10분쯤 기다려 눈이 어둠에 익숙해지게 합니다.',
          '빨강·초록·파랑에 노랑·흰색·회색 같은 다른 종이도 몇 장 섞어, 한 장씩 집어 무슨 색인지 맞혀 봅니다. 어느 종이가 가장 밝아 보이는지도 적습니다.',
          '불을 켜고 답을 확인합니다.',
        ]],
        ['p', '빛이 충분히 어두우면 종이의 모양은 보여도 색은 알아보기 어려워지고, 회색처럼 보이기도 합니다. 낮에는 빨간 종이가 밝아 보여도, 어둠 속에서는 빨강이 가장 어둡고 초록이나 파랑이 더 밝아 보이는 일이 많습니다.'],
        ['note', '<strong>안전</strong>: 해나 밝은 전등을 잔상 실험에 쓰지 않습니다. 강한 빛을 바라보면 눈이 다칠 수 있습니다. 어두운 방에서는 어른과 함께하고, 걸려 넘어지지 않도록 바닥의 물건을 먼저 치웁니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '눈 안쪽 벽인 <strong>망막</strong>에는 빛을 받아 신호를 만드는 세포가 두 가지 있습니다. 밝은 곳에서 일하는 <strong>원뿔세포</strong>와 어두운 곳에서 일하는 <strong>막대세포</strong>입니다. 색을 구별하는 것은 원뿔세포입니다.'],
        ['p', '원뿔세포는 세 종류입니다. 파장이 짧은 파랑 쪽 빛에 가장 잘 반응하는 S, 중간 파장인 초록 쪽에 잘 반응하는 M, 긴 파장인 노랑에서 빨강 쪽에 잘 반응하는 L입니다(S·M·L은 짧은·중간·긴 파장을 뜻하는 영어 머리글자). 세 종류 모두 한 가지 색에만 반응하는 것이 아니라 넓은 범위의 빛에 반응하고, 반응하는 파장 범위가 서로 넓게 포개집니다. 특히 M과 L은 많이 포개집니다.'],
        ['img', { src: '/img/learn/cone-sensitivity-ko.svg', alt: '그림: 세 종류 원뿔세포가 빛의 색(파장)에 따라 반응하는 세기. S는 파랑 쪽, M은 초록 쪽, L은 연두와 노랑 사이(약 560nm)에서 가장 크게 반응하고 L은 빨강 쪽까지 넓게 반응하며, 세 곡선은 서로 겹칩니다. 노란 빛에는 M과 L이 함께 반응합니다. 곡선은 각각 가장 큰 값을 같게 맞추어 대략 그렸습니다.', w: 640, h: 330 }],
        ['p', '원뿔세포 하나는 빛의 색을 알지 못합니다. 얼마나 세게 자극됐는지만 알릴 뿐입니다. 뇌는 세 종류의 신호를 견주어 색을 정합니다. 예를 들어 L이 가장 세고 M은 훨씬 약하며 S는 거의 반응하지 않으면 빨강이나 주황으로 느낍니다. 그래서 서로 다른 빛이라도 세 신호의 비율이 같으면 (밝기만 다를 뿐) 같은 색으로 보입니다. 빨강과 초록 빛을 섞으면 노랑으로 보이는 까닭이 이것입니다(<a href="/learn/light-mixing/">빛의 합성</a>).'],
        ['h3', '잔상은 왜 생길까'],
        ['p', '간단히 말하면, 빨강을 오래 보는 동안 그 자리의 L 원뿔세포가 지쳐 반응이 약해집니다. 그 상태로 흰 종이를 보면 흰빛이 세 종류를 모두 자극하는데도 L 신호만 약하게 나옵니다. 뇌는 M과 S 신호가 상대적으로 세다고 받아들여 청록으로 느낍니다. 초록을 본 뒤에는 M이 약해져 자홍빛이, 파랑을 본 뒤에는 S가 약해져 노란빛이 됩니다. 실제로는 뇌가 신호를 처리하는 방식도 함께 작용하지만, 큰 줄기는 이렇습니다.'],
        ['h3', '어두운 곳에서는 왜 색이 사라질까'],
        ['p', '빛이 아주 약하면 원뿔세포는 거의 반응하지 못하고 막대세포가 일합니다. 막대세포는 한 종류뿐이라 견줄 신호가 없으니, 밝고 어두운 차이만 알고 색은 구별하지 못합니다. 막대세포는 청록 쪽 빛에 가장 민감하고 빨간 빛에는 둔해서, 어둠 속에서는 빨간 종이가 가장 어둡게 보입니다. 해 질 녘에 빨간 꽃이 먼저 어두워 보이는 것도 이 때문입니다.'],
        ['h3', '색각 이상'],
        ['p', '원뿔세포 가운데 한 종류가 없거나 반응하는 범위가 조금 다르면, 다른 사람에게는 다르게 보이는 두 색이 비슷하게 보일 수 있습니다. 이를 색각 이상이라고 하며, 빨강과 초록 계열을 구별하기 어려운 경우가 가장 흔합니다. 빨강·초록 색각 이상에 관련된 유전자는 X 염색체에 있어 남성에게 더 많습니다. 유럽계 조사에서는 남성 약 12명 중 1명, 여성 약 200명 중 1명꼴이고, 한국을 포함한 동아시아 조사에서는 이보다 조금 낮게 나옵니다. 그래서 지도나 그래프, 안내판은 색만이 아니라 모양, 글자, 위치로도 구별되게 만드는 것이 좋습니다.'],
        ['h3', '자주 하는 오해'],
        ['p', '「눈은 빨강, 초록, 파랑 세 가지 색만 본다」고 생각하기 쉽지만, 원뿔세포 세 종류는 각각 넓은 범위의 빛에 반응합니다. 세 신호의 비율이 조금씩 달라지는 덕분에 우리는 아주 많은 색을 구별합니다. 또 색은 빛에 칠해져 있는 것이 아니라, 빛이 눈과 뇌에 일으키는 느낌입니다. 빛 쪽에서 재는 것은 파장과 세기이고, 그것을 「노랑」이라고 느끼는 것은 우리 눈과 뇌입니다.'],

        ['h2', '생활 속 예'],
        ['ul', [
          '<strong>화면의 색</strong>: 휴대폰과 텔레비전 화면은 빨강, 초록, 파랑 세 가지 빛의 세기만 바꾸어 수많은 색을 보여 줍니다. 원뿔세포가 세 종류여서 가능한 방법입니다.',
          '<strong>밤길의 자동차 색</strong>: 가로등이 없는 어두운 길에서는 주차된 차의 색을 알아보기 어렵습니다. 막대세포가 일하고 있기 때문입니다.',
          '<strong>신호등</strong>: 신호등은 색마다 켜지는 자리가 정해져 있습니다. 색을 구별하기 어려운 사람도 위치로 신호를 알 수 있습니다.',
          '<strong>동물의 눈</strong>: 개는 원뿔세포가 두 종류여서 사람보다 구별하는 색이 적고, 꿀벌은 사람이 보지 못하는 자외선을 봅니다. 같은 꽃도 동물마다 다르게 보입니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 눈이나 뇌가 나오지 않고, 게임이 색각을 다루지도 않습니다. 다만 게임 속 색을 정하는 방식이 이 페이지와 닮았습니다. 게임의 모든 빛은 빨강, 초록, 파랑 세 성분이 있는지 없는지로만 색이 정해지고, 결정은 자기에게 온 빨강·초록·파랑 성분의 조합이 목표와 하나도 다르지 않아야 불이 들어옵니다.'],
        ['p', '그래서 노랑 결정은 빨강 빛과 초록 빛을 함께 받으면 켜집니다. 세 성분으로 색을 나타내는 생각은 화면이 색을 만드는 방법, 그리고 원뿔세포 세 종류와 비슷한 발상입니다. 게임의 4챕터 「혼합」에서 이 규칙을 직접 써 볼 수 있고(<a href="/learn/light-mixing/">빛의 합성</a>), <a href="/daily/">오늘의 빛 퍼즐</a>에도 색을 합치는 판이 나올 때가 있습니다.'],
      ],
      check: [
        {
          q: '원뿔세포와 막대세포는 각각 언제 주로 일하고, 어느 쪽이 색을 구별할까요?',
          a: '원뿔세포는 밝은 곳에서, 막대세포는 어두운 곳에서 주로 일합니다. 색을 구별하는 것은 세 종류가 있는 원뿔세포이고, 한 종류뿐인 막대세포는 색을 구별하지 못합니다.',
        },
        {
          q: '빨간 색종이를 30초 동안 바라본 뒤 흰 종이를 보면 무슨 색 잔상이 보일까요? 그 까닭은 무엇일까요?',
          a: '청록빛 잔상이 보입니다. 빨강에 잘 반응하는 L 원뿔세포가 지쳐 반응이 약해진 상태에서 흰빛을 보면, 상대적으로 센 M과 S 신호를 뇌가 청록으로 느끼기 때문입니다.',
        },
        {
          q: '원뿔세포 하나는 빛의 색을 알 수 있을까요?',
          a: '알 수 없습니다. 원뿔세포 하나는 얼마나 세게 자극됐는지만 알립니다. 색은 뇌가 세 종류 원뿔세포의 신호를 견주어 정합니다.',
        },
        {
          q: '아주 어두운 곳에서 색종이의 색을 알아보기 어려운 까닭은 무엇일까요?',
          a: '어두운 곳에서는 원뿔세포가 거의 반응하지 못하고 막대세포가 일하는데, 막대세포는 한 종류뿐이라 견줄 신호가 없어 밝고 어두운 차이만 알기 때문입니다.',
        },
      ],
      differs: [
        '게임에는 눈도 뇌도 없습니다. 결정은 받은 빛의 성분을 그대로 견줄 뿐, 빛을 「느끼지」 않습니다.',
        '게임의 빛은 빨강, 초록, 파랑 성분이 있거나 없거나 둘 중 하나입니다. 실제 원뿔세포는 넓은 범위의 빛에 정도를 달리해 반응하고, 빛의 세기도 다양합니다.',
        '노란 결정을 켜려면 게임에서는 빨강과 초록 성분이 꼭 함께 와야 합니다. 사람의 눈에는 노란 파장 하나만 와도 M과 L이 함께 반응해 같은 노랑으로 보입니다.',
        '게임에는 어두운 곳이나 잔상이 없습니다. 이 페이지의 실험은 모두 게임 밖의 일입니다.',
      ],
    },

    en: {
      title: 'How the eye sees color',
      seoTitle: 'How Do We See Color? Cones, Rods and Afterimages | PRISM',
      subtitle: 'Afterimage and dark room experiments · going further',
      desc: 'How does the human eye tell so many colors apart? Try an afterimage experiment and a dark room experiment, and learn what the three kinds of cone cells and the rod cells do, and what color vision deficiency is.',
      definition: 'We see color because the brain compares how strongly three kinds of cone cells in the retina respond to light. The three kinds respond best to short (bluish), medium (greenish) and long (yellowish to reddish) wavelengths. Rod cells, which work in dim light, come in only one kind, so they cannot tell colors apart.',
      level: 'Upper elementary to lower secondary',
      minutes: '20 minutes',
      materials: 'One sheet each of red, green and blue paper (cut into squares about half the size of your palm), a few extra squares of yellow, white and gray paper to mix in for experiment 2, one sheet of white paper, a black pen, a timer (a phone), and a room you can darken in the evening.',
      curriculum: 'We did not find a standard just for how the eye sees color, so treat this as an extension activity. It follows on well from mixing colored light in Korean middle school science ([9과10-03]).',
      body: [
        ['h2', 'A small experiment'],
        ['h3', '1. An afterimage in the opposite color'],
        ['ol', [
          'Draw a small dot with the black pen in the middle of the red square, and put it next to the white paper in a well-lit place.',
          'Keep your eyes still and stare at the dot for 30 seconds.',
          'Straight away, move your eyes to one spot on the white paper and look for about 10 seconds. Write down the color of the square that appears.',
          'Rest your eyes for a moment, then repeat with the green and blue squares.',
        ]],
        ['p', 'You will usually see this. After red, a cyan (blue-green) square floats on the white paper for a moment and fades. After green it is magenta (pinkish purple), and after blue it is yellowish. A picture that stays after you look away like this is called an <strong>afterimage</strong>.'],
        ['h3', '2. Colors that disappear in the dark'],
        ['ol', [
          'In the evening, turn off the room light and leave only a little light from a door gap or a window, so that you can just make out the shapes of things. If you can still see colors clearly, make it darker.',
          'Wait about 10 minutes for your eyes to get used to the dark.',
          'Mix the red, green and blue sheets with a few other sheets, such as yellow, white and gray, then pick them up one at a time and guess each color. Also note which sheet looks brightest.',
          'Turn on the light and check your answers.',
        ]],
        ['p', 'If it is dark enough, you can see the shape of each sheet, but colors become hard to make out and may look grayish. Red paper looks bright in daylight, but in the dark red often looks the darkest, and green or blue look brighter.'],
        ['note', '<strong>Safety</strong>: never use the sun or a bright lamp for the afterimage experiment. Staring at strong light can hurt your eyes. Do the dark room experiment with an adult, and clear the floor first so nobody trips.'],

        ['h2', 'What happened'],
        ['p', 'The <strong>retina</strong>, the inner lining at the back of the eye, has two kinds of cells that turn light into signals: <strong>cone cells</strong>, which work in bright light, and <strong>rod cells</strong>, which work in dim light. The cones are the ones that tell colors apart.'],
        ['p', 'There are three kinds of cones. S cones respond best to short-wavelength light toward the blue end, M cones to medium wavelengths around green, and L cones to long wavelengths, from yellowish to reddish (S, M and L stand for short, medium and long). None of them responds to just one color. Each responds to a wide range of wavelengths, and the ranges spread well into each other, M and L in particular.'],
        ['img', { src: '/img/learn/cone-sensitivity-en.svg', alt: 'Diagram: how strongly each of the three kinds of cone cells responds to light of different colors (wavelengths). S responds most toward blue and M toward green, while L peaks between green and yellow (about 560 nm) and reaches well into the red, and the three curves overlap. Yellow light makes M and L respond together. The curves are drawn roughly, each scaled to the same peak height.', w: 640, h: 330 }],
        ['p', 'A single cone cannot tell what color the light is. All it reports is how strongly it was stimulated. The brain works out the color by comparing the signals from the three kinds. For example, if L is strongest, M much weaker and S barely responds, you see red or orange. So two different kinds of light look the same color (perhaps brighter or dimmer) if they give the same balance of the three signals. That is why red and green light mixed together look yellow (<a href="/en/learn/light-mixing/">mixing colored light</a>).'],
        ['h3', 'Why afterimages happen'],
        ['p', 'Put simply, while you stare at red, the L cones in that part of the retina tire and respond more weakly. When you then look at white paper, the white light stimulates all three kinds, but the L signal comes out weak. The brain gets relatively strong M and S signals and sees cyan. After green the M cones are tired, giving magenta, and after blue the S cones are tired, giving a yellowish afterimage. The way the brain processes the signals also plays a part, but that is the main idea.'],
        ['h3', 'Why colors disappear in the dark'],
        ['p', 'When light is very dim, the cones barely respond and the rods take over. There is only one kind of rod, so there are no signals to compare. Rods can tell light from dark but not one color from another. Rods are most sensitive to blue-green light and respond poorly to red, so in the dark the red paper looks darkest. This is also why red flowers seem to darken first at dusk.'],
        ['h3', 'Color vision deficiency'],
        ['p', 'If one kind of cone is missing or responds to a slightly different range, two colors that look different to other people can look alike. This is called color vision deficiency, often known as color blindness, and difficulty telling reds from greens is the most common kind. The genes for red-green deficiency are on the X chromosome, so it is more common in males. Studies of people of European descent find about 1 in 12 males and 1 in 200 females, and studies in East Asia find somewhat lower figures. That is why maps, charts and signs work best when things differ in shape, text or position, not only in color.'],
        ['h3', 'A common mix-up'],
        ['p', 'It is easy to think that “the eye sees only three colors: red, green and blue”, but each of the three kinds of cones responds to a wide range of light. Because the balance of the three signals can shift by small amounts, we can tell a huge number of colors apart. Also, color is not painted onto light. It is what light does to the eye and brain. What we can measure in light is its wavelength and brightness, and calling it “yellow” is the work of the eye and brain.'],

        ['h2', 'Where you see it'],
        ['ul', [
          '<strong>Screen colors</strong>: phone and TV screens show countless colors just by changing the brightness of red, green and blue light. This works because we have three kinds of cones.',
          '<strong>Car colors at night</strong>: on a dark road with no street lights, it is hard to tell the color of parked cars, because your rods are doing the work.',
          '<strong>Traffic lights</strong>: each color always lights in the same position, so people who find the colors hard to tell apart can read the signal by position.',
          '<strong>Animal eyes</strong>: dogs have two kinds of cones and tell fewer colors apart than people, and honeybees can see ultraviolet light, which people cannot. The same flower looks different to different animals.',
        ]],

        ['h2', 'In the game'],
        ['p', 'PRISM, a light puzzle game by A Driven, has no eyes or brains in it, and the game does not cover color vision. But the way it decides colors is similar to this page. Every beam in the game gets its color only from which of three parts, red, green and blue, it contains, and a crystal lights up only if the set of red, green and blue parts reaching it is exactly its target set.'],
        ['p', 'So a yellow crystal lights when it receives red light and green light together. Describing color with three parts is a similar idea to the way screens make color, and to our three kinds of cones. You can use this rule yourself in chapter 4 of the game, “Mixing” (see <a href="/en/learn/light-mixing/">mixing colored light</a>), and boards that mix colors sometimes appear in <a href="/en/daily/">today’s light puzzle</a>.'],
      ],
      check: [
        {
          q: 'When do cone cells and rod cells mainly work, and which of them tells colors apart?',
          a: 'Cones work mainly in bright light and rods in dim light. The cones, which come in three kinds, tell colors apart. The rods come in only one kind and cannot.',
        },
        {
          q: 'You stare at red paper for 30 seconds and then look at white paper. What color is the afterimage, and why?',
          a: 'A cyan (blue-green) afterimage. The L cones, which respond best to red, are tired and respond weakly, so when you look at white light the brain gets relatively strong M and S signals and sees cyan.',
        },
        {
          q: 'Can a single cone cell tell what color light is?',
          a: 'No. A single cone only reports how strongly it was stimulated. The brain decides the color by comparing the signals from the three kinds of cones.',
        },
        {
          q: 'Why is it hard to tell the color of paper in a very dark place?',
          a: 'In the dark the cones barely respond and the rods do the work. There is only one kind of rod, so there are no signals to compare and the rods can only tell light from dark.',
        },
      ],
      differs: [
        'The game has no eyes or brain. A crystal simply compares the parts of the light it receives; it does not “see” the light.',
        'In the game a beam either has or does not have a red, green or blue part. Real cones respond by different amounts across a wide range of light, and real light comes in many brightnesses.',
        'To light a yellow crystal, the game needs both a red and a green part. A real eye sees a single yellow wavelength as the same yellow, because it makes M and L respond together.',
        'The game has no darkness and no afterimages. All the experiments on this page happen outside the game.',
      ],
    },

    "ja": {
      "title": "目が色を見るしくみ",
      "seoTitle": "目はどうやって色を見る？錐体細胞と桿体細胞、残像の実験 | PRISM",
      "subtitle": "残像と暗い部屋の実験 · 発展",
      "desc": "人の目はどうやってたくさんの色を見分けているのでしょう？残像の実験と暗い部屋の実験をしながら、3種類の錐体細胞と桿体細胞のはたらき、そして色覚異常について学びます。",
      "definition": "私たちが色を見られるのは、網膜にある3種類の錐体細胞が光にどれくらい強く反応したかを、脳がくらべているからです。3種類はそれぞれ、短い波長（青っぽい光）、中くらいの波長（緑っぽい光）、長い波長（黄色っぽい光から赤っぽい光）にいちばんよく反応します。暗いところではたらく桿体細胞は1種類しかないので、色を見分けられません。",
      "level": "小学校高学年〜中学生",
      "minutes": "20分",
      "materials": "赤・緑・青の色紙を1枚ずつ（手のひらの半分くらいの正方形に切ります）、実験2でまぜる黄・白・灰色の紙の正方形を数枚、白い紙1枚、黒いペン、タイマー（スマートフォン）、夜に暗くできる部屋。",
      "curriculum": "目が色を見るしくみだけを扱う到達目標は見つからなかったので、発展的な活動として読んでください。韓国の中学校理科では光の合成（[9과10-03]）を学んだあとに続けて読むのに向いています。これは韓国の教育課程についての記述で、日本の学年や単元とは異なる場合があります。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "h3",
          "1. 反対の色の残像"
        ],
        [
          "ol",
          [
            "赤い正方形のまん中に黒いペンで小さな点をかき、明るい場所で白い紙のとなりに置きます。",
            "目を動かさずに、その点を30秒間見つめます。",
            "すぐに白い紙の1か所に目を移し、10秒ほど見ます。浮かんで見える正方形の色を書きとめます。",
            "少し目を休めてから、緑と青の正方形でもくり返します。"
          ]
        ],
        [
          "p",
          "ふつうは次のように見えます。赤のあとには、白い紙の上にシアン（青緑）の正方形がしばらく浮かんで、やがて消えます。緑のあとはマゼンタ（赤むらさき）、青のあとは黄色っぽい正方形です。このように、目をそらしたあとも残って見える像を<strong>残像</strong>といいます。"
        ],
        [
          "h3",
          "2. 暗いところで消える色"
        ],
        [
          "ol",
          [
            "夜に部屋の明かりを消し、ドアのすき間や窓から入る光だけを少し残して、物の形がやっと見えるくらいにします。まだ色がはっきり見えるなら、もっと暗くします。",
            "目が暗さに慣れるまで10分ほど待ちます。",
            "赤・緑・青の紙を、黄・白・灰色などほかの紙何枚かとまぜ、1枚ずつ手にとって色を当ててみます。どの紙がいちばん明るく見えるかも書きとめます。",
            "明かりをつけて答えを確かめます。"
          ]
        ],
        [
          "p",
          "十分に暗ければ、紙の形は見えても色は見分けにくくなり、灰色っぽく見えることがあります。赤い紙は昼間は明るく見えますが、暗いところでは赤がいちばん暗く見え、緑や青のほうが明るく見えることがよくあります。"
        ],
        [
          "note",
          "<strong>安全</strong>：残像の実験には、太陽や明るいライトをぜったいに使いません。強い光を見つめると目をいためることがあります。暗い部屋の実験は大人といっしょに行い、つまずかないように先に床の物を片づけます。"
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "目のおくの内側をおおう<strong>網膜</strong>には、光を信号に変える細胞が2種類あります。明るいところではたらく<strong>錐体細胞</strong>と、暗いところではたらく<strong>桿体細胞</strong>です。色を見分けるのは錐体細胞のほうです。"
        ],
        [
          "p",
          "錐体細胞には3種類あります。S錐体は青のはしに近い短い波長の光に、M錐体は緑あたりの中くらいの波長に、L錐体は黄色っぽい光から赤っぽい光までの長い波長に、いちばんよく反応します（S、M、Lは英語の短い、中くらい、長いの頭文字です）。どれも1つの色だけに反応するわけではありません。それぞれ広い範囲の波長に反応し、その範囲はおたがいに大きく重なっています。とくにMとLはよく重なります。"
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-ja.svg",
            "alt": "図：3種類の錐体細胞が、光の色（波長）ごとにどれくらい強く反応するか。Sは青のほう、Mは緑のほうでいちばん強く反応し、Lは緑と黄のあいだ（約560nm）で最大になって赤のほうまで広く反応します。3本の曲線はおたがいに重なっています。黄色い光にはMとLがいっしょに反応します。曲線はそれぞれいちばん大きな値をそろえて、おおまかにかいています。",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "錐体細胞1つだけでは、光が何色かはわかりません。伝えるのは、どれくらい強く刺激されたかだけです。色を決めるのは、3種類の信号をくらべる脳です。たとえば、Lがいちばん強く、Mはずっと弱く、Sはほとんど反応しないなら、赤やオレンジに見えます。ですから、ちがう種類の光でも、3つの信号の割合が同じなら同じ色に見えます（明るさはちがうかもしれません）。赤い光と緑の光をまぜると黄に見えるのはこのためです（<a href=\"/ja/learn/light-mixing/\">光の混色</a>）。"
        ],
        [
          "h3",
          "残像が見えるわけ"
        ],
        [
          "p",
          "かんたんにいうと、赤を見つめているあいだ、網膜のその部分のL錐体がつかれて反応が弱くなります。そのあと白い紙を見ると、白い光は3種類すべてを刺激しますが、Lの信号だけが弱く出ます。脳にはMとSの信号が比較的強く届くので、シアンに見えます。緑のあとはM錐体がつかれてマゼンタに、青のあとはS錐体がつかれて黄色っぽい残像になります。脳が信号を処理するしくみもかかわっていますが、大まかな考え方はこうです。"
        ],
        [
          "h3",
          "暗いところで色が消えるわけ"
        ],
        [
          "p",
          "光がとても弱いと、錐体細胞はほとんど反応せず、桿体細胞が代わりにはたらきます。桿体細胞は1種類しかないので、くらべる信号がありません。桿体細胞は明るいか暗いかはわかっても、色のちがいはわかりません。また、桿体細胞は青緑の光にいちばん敏感で、赤い光にはあまり反応しないので、暗いところでは赤い紙がいちばん暗く見えます。夕暮れに赤い花が先に暗く見えてくるのもこのためです。"
        ],
        [
          "h3",
          "色覚異常"
        ],
        [
          "p",
          "錐体細胞のうち1種類がなかったり、少しずれた範囲に反応したりすると、ほかの人にはちがって見える2つの色が似て見えることがあります。これを色覚異常といい、赤と緑のなかまの色を見分けにくい型がいちばん多く見られます。赤と緑の色覚異常にかかわる遺伝子はX染色体にあるので、男性に多く見られます。ヨーロッパ系の人々の調査では男性の約12人に1人、女性の約200人に1人とされ、東アジアの調査ではそれよりいくらか低い数字が出ています。地図やグラフ、案内表示では、色だけでなく、形や文字、位置でもちがいがわかるようにすると、だれにでも見やすくなります。"
        ],
        [
          "h3",
          "よくある思いちがい"
        ],
        [
          "p",
          "「目は赤、緑、青の3色しか見ていない」と考えがちですが、3種類の錐体細胞はそれぞれ広い範囲の光に反応します。3つの信号の割合が少しずつ変わることができるので、私たちはとても多くの色を見分けられます。また、色は光にぬられているものではありません。光が目と脳にはたらきかけて生まれるものです。光について測れるのは波長や明るさで、それを「黄」と呼ぶのは目と脳のはたらきです。"
        ],
        [
          "h2",
          "身のまわりの例"
        ],
        [
          "ul",
          [
            "<strong>画面の色</strong>：スマートフォンやテレビの画面は、赤、緑、青の光の明るさを変えるだけで数えきれないほどの色を見せます。これがうまくいくのは、私たちに3種類の錐体細胞があるからです。",
            "<strong>夜の車の色</strong>：街灯のない暗い道では、止まっている車の色がわかりにくくなります。はたらいているのが桿体細胞だからです。",
            "<strong>信号機</strong>：それぞれの色はいつも同じ位置で灯るので、色を見分けにくい人も位置で信号を読みとれます。",
            "<strong>動物の目</strong>：イヌは錐体細胞が2種類で、人より見分けられる色が少なく、ミツバチは人には見えない紫外線を見ることができます。同じ花でも、動物によってちがって見えています。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMには目も脳も出てこず、ゲームは色覚を扱いません。それでも、ゲームが色を決めるやり方はこのページの内容と似ています。ゲームの光はすべて、赤、緑、青の3つの成分のうちどれをふくんでいるかだけで色が決まり、結晶は届いた赤、緑、青の成分の組み合わせが目標の組み合わせとぴったり同じときだけ灯ります。"
        ],
        [
          "p",
          "ですから、黄の結晶は赤い光と緑の光がいっしょに届くと灯ります。3つの成分で色を表すのは、画面が色をつくるしくみや、私たちの3種類の錐体細胞と似た考え方です。このルールは、ゲームの第4章「混色」で実際に使えます（<a href=\"/ja/learn/light-mixing/\">光の混色</a>を見てください）。<a href=\"/ja/daily/\">今日のパズル</a>にも、色をまぜる盤面がときどき出てきます。"
        ]
      ],
      "check": [
        {
          "q": "錐体細胞と桿体細胞は、それぞれおもにどんなときにはたらきますか？色を見分けるのはどちらですか？",
          "a": "錐体細胞はおもに明るいところで、桿体細胞は暗いところではたらきます。色を見分けるのは3種類ある錐体細胞です。桿体細胞は1種類しかないので色を見分けられません。"
        },
        {
          "q": "赤い紙を30秒見つめてから白い紙を見ます。残像は何色で、それはなぜですか？",
          "a": "シアン（青緑）の残像です。赤にいちばんよく反応するL錐体がつかれて反応が弱くなっているので、白い光を見たとき脳にはMとSの信号が比較的強く届き、シアンに見えます。"
        },
        {
          "q": "錐体細胞1つだけで、光が何色かわかりますか？",
          "a": "わかりません。錐体細胞1つは、どれくらい強く刺激されたかを伝えるだけです。色は、3種類の錐体細胞の信号をくらべて脳が決めます。"
        },
        {
          "q": "とても暗いところで紙の色がわかりにくいのはなぜですか？",
          "a": "暗いところでは錐体細胞がほとんど反応せず、桿体細胞がはたらきます。桿体細胞は1種類しかないのでくらべる信号がなく、明るいか暗いかしかわかりません。"
        }
      ],
      "differs": [
        "ゲームには目も脳もありません。結晶は届いた光の成分をくらべるだけで、光を「見て」いるわけではありません。",
        "ゲームの光は、赤、緑、青の成分を「ふくむ」か「ふくまない」かのどちらかです。本物の錐体細胞は広い範囲の光にそれぞれちがう強さで反応し、本物の光の明るさもさまざまです。",
        "ゲームで黄の結晶を灯すには、赤と緑の成分が両方必要です。本物の目は、黄色の波長1つの光もMとLをいっしょに反応させるので、同じ黄に見えます。",
        "ゲームには暗さも残像もありません。このページの実験はすべてゲームの外で行います。"
      ]
    },

    "zh-Hans": {
      "title": "眼睛怎样看见颜色",
      "seoTitle": "我们怎样看见颜色？视锥细胞、视杆细胞和后像实验 | PRISM",
      "subtitle": "后像和暗房间实验 · 拓展",
      "desc": "人的眼睛是怎样分辨出那么多颜色的？做一个后像实验和一个暗房间实验，了解三种视锥细胞和视杆细胞各有什么作用，以及什么是色觉异常。",
      "definition": "我们能看见颜色，是因为大脑在比较视网膜上三种视锥细胞对光的反应有多强。这三种细胞分别对短波长（偏蓝）、中波长（偏绿）和长波长（偏黄到偏红）的光反应最强。在暗光下工作的视杆细胞只有一种，所以分辨不出颜色。",
      "level": "小学高年级 · 初中",
      "minutes": "20 分钟",
      "materials": "红、绿、蓝彩色纸各 1 张（剪成约半个手掌大小的正方形）、实验 2 中混进去的黄色、白色、灰色纸方块几张、白纸 1 张、黑色笔 1 支、计时器（手机）、一个晚上能调暗的房间。",
      "curriculum": "我们没有找到专门讲眼睛怎样看见颜色的成就标准，可作为拓展活动来读。在韩国初中科学中，适合在学完光的合成（[9과10-03]）之后接着看。这是韩国课程的说明，你所在国家的年级和单元可能不同。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "h3",
          "1. 相反颜色的后像"
        ],
        [
          "ol",
          [
            "用黑色笔在红色正方形的正中间画一个小点，放在光线充足的地方，旁边放上白纸。",
            "眼睛不要动，盯着这个点看 30 秒。",
            "马上把视线移到白纸上的某一点，看大约 10 秒。记下浮现出来的正方形是什么颜色。",
            "让眼睛休息一会儿，再用绿色和蓝色的正方形重复一遍。"
          ]
        ],
        [
          "p",
          "通常会看到这样的结果：看过红色之后，白纸上会短暂浮现一个青色（蓝绿色）的正方形，然后慢慢消失。看过绿色之后是品红色（紫红色），看过蓝色之后是偏黄的颜色。像这样移开视线后还留下来的影像，叫作<strong>后像</strong>（也叫残像）。"
        ],
        [
          "h3",
          "2. 在黑暗中消失的颜色"
        ],
        [
          "ol",
          [
            "晚上关掉房间的灯，只留下门缝或窗户透进来的一点光，暗到刚好能看出东西的轮廓。如果还能清楚地看出颜色，就再调暗一些。",
            "等大约 10 分钟，让眼睛适应黑暗。",
            "把红、绿、蓝三张纸和其他几张纸（例如黄、白、灰）混在一起，一张一张拿起来猜它的颜色。也记下哪张纸看起来最亮。",
            "打开灯，核对答案。"
          ]
        ],
        [
          "p",
          "如果够暗，你能看出每张纸的形状，但很难分辨颜色，纸可能看起来灰灰的。红纸在白天看起来很亮，可是在暗处，红色常常显得最暗，绿色或蓝色反而显得更亮。"
        ],
        [
          "note",
          "<strong>安全</strong>：做后像实验时，绝对不要用太阳或明亮的灯。盯着强光看可能会伤害眼睛。暗房间实验要有大人陪同，并先把地上的东西收好，以免绊倒。"
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "<strong>视网膜</strong>是眼球后部内侧的一层膜，上面有两类把光变成信号的细胞：在亮处工作的<strong>视锥细胞</strong>，和在暗处工作的<strong>视杆细胞</strong>。负责分辨颜色的是视锥细胞。"
        ],
        [
          "p",
          "视锥细胞有三种。S 视锥细胞对靠近蓝色一端的短波长光反应最强，M 视锥细胞对绿色附近的中波长光反应最强，L 视锥细胞对从偏黄到偏红的长波长光反应最强（S、M、L 是英文“短”“中”“长”的首字母）。它们都不只对一种颜色反应。每一种都对很宽的波长范围有反应，而且这些范围互相重叠得很多，M 和 L 尤其如此。"
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-zh-Hans.svg",
            "alt": "图：三种视锥细胞对不同颜色（波长）的光反应有多强。S 在蓝色一侧反应最强，M 在绿色一侧，L 的峰值在绿色和黄色之间（约 560 nm），并一直延伸到红色一侧；三条曲线互相重叠。黄光会让 M 和 L 一起反应。曲线是大致画出的，每条都把最高点调成同样的高度。",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "单个视锥细胞无法知道光是什么颜色，它只报告自己受到了多强的刺激。颜色是大脑比较三种细胞的信号之后得出的。例如，如果 L 最强、M 弱得多、S 几乎没有反应，你就会看到红色或橙色。所以，两种不同的光只要让三种信号的比例相同，看起来就是同一种颜色（亮度可能不同）。红光和绿光混在一起看起来是黄色，就是这个原因（<a href=\"/zh-Hans/learn/light-mixing/\">色光的混合</a>）。"
        ],
        [
          "h3",
          "为什么会出现后像"
        ],
        [
          "p",
          "简单地说，你盯着红色看的时候，视网膜上那一块地方的 L 视锥细胞会疲劳，反应变弱。接着看白纸时，白光会刺激全部三种细胞，但 L 的信号偏弱。大脑收到的 M 和 S 信号相对较强，于是看到青色。看过绿色之后，M 视锥细胞疲劳，出现品红色；看过蓝色之后，S 视锥细胞疲劳，出现偏黄的后像。大脑处理信号的方式也有影响，但大意就是这样。"
        ],
        [
          "h3",
          "为什么在暗处颜色会消失"
        ],
        [
          "p",
          "光非常弱的时候，视锥细胞几乎没有反应，改由视杆细胞来工作。视杆细胞只有一种，所以没有可以比较的信号。视杆细胞能分辨亮和暗，却分辨不出颜色。视杆细胞对蓝绿色的光最敏感，对红光反应很弱，所以在暗处红纸看起来最暗。黄昏时红色的花好像最先暗下来，也是这个原因。"
        ],
        [
          "h3",
          "色觉异常"
        ],
        [
          "p",
          "如果某一种视锥细胞缺失，或者它反应的范围稍有偏移，别人看来不同的两种颜色，在这个人眼里就可能很像。这叫作色觉异常（常说的色盲、色弱），其中最常见的是难以分辨红色系和绿色系。和红绿色觉异常有关的基因在 X 染色体上，所以男性比较常见。对欧洲裔人群的调查显示，大约每 12 名男性中有 1 人、每 200 名女性中有 1 人；东亚的调查数字稍低一些。所以地图、图表和标志最好不只靠颜色区分，还要用形状、文字或位置来区分。"
        ],
        [
          "h3",
          "常见的误解"
        ],
        [
          "p",
          "人们很容易以为“眼睛只看见红、绿、蓝三种颜色”，但三种视锥细胞各自都对很宽范围的光有反应。三种信号的比例可以一点一点地变化，所以我们能分辨出非常多的颜色。另外，颜色并不是涂在光上的东西，而是光作用于眼睛和大脑的结果。我们能测量的是光的波长和亮度，把它叫作“黄色”的是眼睛和大脑。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>屏幕的颜色</strong>：手机和电视屏幕只靠改变红、绿、蓝光的亮度，就能显示数不清的颜色。之所以行得通，是因为我们有三种视锥细胞。",
            "<strong>夜里汽车的颜色</strong>：在没有路灯的暗路上，很难看出停着的汽车是什么颜色，因为这时是视杆细胞在工作。",
            "<strong>红绿灯</strong>：每种颜色总在同一个位置亮起，所以不容易分辨这些颜色的人也能靠位置看懂信号。",
            "<strong>动物的眼睛</strong>：狗只有两种视锥细胞，能分辨的颜色比人少；蜜蜂能看见人看不见的紫外线。同一朵花，在不同动物眼里看起来并不一样。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "A Driven 开发的光线解谜游戏 PRISM 里没有眼睛也没有大脑，游戏也不涉及色觉。不过，游戏决定颜色的方式和本页的内容很像。游戏里每一束光的颜色，只取决于它含有红、绿、蓝三种成分中的哪几种；只有到达结晶的红、绿、蓝成分组合和目标组合完全相同时，结晶才会点亮。"
        ],
        [
          "p",
          "所以黄色结晶要同时收到红光和绿光才会点亮。用三种成分来描述颜色，和屏幕产生颜色的方式、和我们的三种视锥细胞，是相似的思路。你可以在游戏第 4 章“混色”里亲自用到这条规则（见<a href=\"/zh-Hans/learn/light-mixing/\">色光的混合</a>），<a href=\"/zh-Hans/daily/\">每日谜题</a>里有时也会出现需要混合颜色的关卡。"
        ]
      ],
      "check": [
        {
          "q": "视锥细胞和视杆细胞主要在什么时候工作？哪一种负责分辨颜色？",
          "a": "视锥细胞主要在亮处工作，视杆细胞主要在暗处工作。分辨颜色的是有三种的视锥细胞。视杆细胞只有一种，分辨不出颜色。"
        },
        {
          "q": "盯着红纸看 30 秒，然后看白纸。后像是什么颜色？为什么？",
          "a": "是青色（蓝绿色）的后像。对红光反应最强的 L 视锥细胞疲劳了，反应变弱，所以看白光时，大脑收到的 M 和 S 信号相对较强，于是看到青色。"
        },
        {
          "q": "单个视锥细胞能知道光是什么颜色吗？",
          "a": "不能。单个视锥细胞只报告自己受到了多强的刺激。颜色是大脑比较三种视锥细胞的信号后决定的。"
        },
        {
          "q": "为什么在很暗的地方很难看出纸的颜色？",
          "a": "在暗处视锥细胞几乎没有反应，由视杆细胞工作。视杆细胞只有一种，没有可以比较的信号，只能分辨亮和暗。"
        }
      ],
      "differs": [
        "游戏里没有眼睛和大脑。结晶只是比较收到的光有哪些成分，并不是在“看”光。",
        "游戏里的光束对红、绿、蓝每种成分来说只有“有”或“没有”两种情况。真实的视锥细胞对很宽范围的光有强弱不同的反应，真实的光也有各种亮度。",
        "要点亮黄色结晶，游戏需要红和绿两种成分都有。真实的眼睛看单一黄色波长的光，也会看到同样的黄色，因为它会让 M 和 L 一起反应。",
        "游戏里没有黑暗，也没有后像。本页所有实验都在游戏之外进行。"
      ]
    },

    "es": {
      "title": "Cómo ve el ojo los colores",
      "seoTitle": "¿Cómo vemos los colores? Conos, bastones e imágenes persistentes | PRISM",
      "subtitle": "Experimentos de imagen persistente y de habitación a oscuras · ampliación",
      "desc": "¿Cómo distingue el ojo humano tantos colores? Haz un experimento de imagen persistente y otro en una habitación a oscuras, y descubre qué hacen los tres tipos de conos y los bastones, y qué es el daltonismo.",
      "definition": "Vemos los colores porque el cerebro compara con qué intensidad responden a la luz tres tipos de conos de la retina. Los tres tipos responden mejor a las longitudes de onda cortas (azuladas), medias (verdosas) y largas (de amarillentas a rojizas). Los bastones, que funcionan con poca luz, son de un solo tipo, así que no pueden distinguir colores.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria",
      "minutes": "20 minutos",
      "materials": "Una hoja de papel rojo, una de verde y una de azul (cortadas en cuadrados de más o menos la mitad de la palma de la mano), unos cuantos cuadrados más de papel amarillo, blanco y gris para mezclar en el experimento 2, una hoja de papel blanco, un rotulador negro, un cronómetro (el del móvil) y una habitación que puedas dejar a oscuras por la tarde o por la noche.",
      "curriculum": "Esta referencia describe el currículo de Corea, y los cursos pueden no coincidir con los de tu país. No encontramos un estándar dedicado solo a cómo ve el ojo los colores, así que tómalo como actividad de ampliación. Encaja bien después de la mezcla de luces de colores en ciencias de secundaria en Corea ([9과10-03]).",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "h3",
          "1. Una imagen persistente del color opuesto"
        ],
        [
          "ol",
          [
            "Dibuja un punto pequeño con el rotulador negro en el centro del cuadrado rojo y colócalo junto al papel blanco en un lugar bien iluminado.",
            "Sin mover los ojos, mira fijamente el punto durante 30 segundos.",
            "Enseguida, pasa la mirada a un punto del papel blanco y mira unos 10 segundos. Anota el color del cuadrado que aparece.",
            "Descansa los ojos un momento y repite con los cuadrados verde y azul."
          ]
        ],
        [
          "p",
          "Normalmente verás esto. Después del rojo, un cuadrado cian (azul verdoso) flota un momento sobre el papel blanco y se desvanece. Después del verde es magenta (morado rosado), y después del azul es amarillento. Una imagen que queda después de apartar la vista, como esta, se llama <strong>imagen persistente</strong>."
        ],
        [
          "h3",
          "2. Colores que desaparecen en la oscuridad"
        ],
        [
          "ol",
          [
            "Por la tarde o por la noche, apaga la luz de la habitación y deja solo un poco de luz por la rendija de una puerta o por una ventana, de modo que apenas distingas la forma de las cosas. Si todavía ves bien los colores, oscurece más.",
            "Espera unos 10 minutos a que tus ojos se acostumbren a la oscuridad.",
            "Mezcla las hojas roja, verde y azul con algunas hojas más, por ejemplo amarilla, blanca y gris; luego tómalas de una en una e intenta adivinar el color de cada una. Fíjate también en qué hoja parece más clara.",
            "Enciende la luz y comprueba tus respuestas."
          ]
        ],
        [
          "p",
          "Si está lo bastante oscuro, verás la forma de cada hoja, pero los colores serán difíciles de distinguir y pueden parecer grisáceos. El papel rojo se ve claro de día, pero en la oscuridad el rojo suele parecer el más oscuro, y el verde o el azul parecen más claros."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: nunca uses el sol ni una lámpara intensa para el experimento de la imagen persistente. Mirar fijamente una luz fuerte puede dañar los ojos. Haz el experimento de la habitación a oscuras con un adulto, y despeja antes el suelo para que nadie tropiece."
        ],
        [
          "h2",
          "Qué ha pasado"
        ],
        [
          "p",
          "La <strong>retina</strong>, la capa interior del fondo del ojo, tiene dos tipos de células que convierten la luz en señales: los <strong>conos</strong>, que funcionan con luz intensa, y los <strong>bastones</strong>, que funcionan con poca luz. Los conos son los que distinguen los colores."
        ],
        [
          "p",
          "Hay tres tipos de conos. Los conos S responden mejor a la luz de longitud de onda corta, hacia el azul; los M, a las longitudes de onda medias, en torno al verde, y los L, a las longitudes de onda largas, de amarillentas a rojizas (S, M y L vienen de las palabras inglesas para corta, media y larga). Ninguno responde a un solo color. Cada uno responde a una amplia gama de longitudes de onda, y las gamas se solapan mucho, sobre todo las de M y L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-es.svg",
            "alt": "Figura: Con qué intensidad responde cada uno de los tres tipos de conos a la luz de distintos colores (longitudes de onda). S responde más hacia el azul y M hacia el verde, mientras que L tiene su máximo entre el verde y el amarillo (unos 560 nm) y llega bastante dentro del rojo; las tres curvas se solapan. La luz amarilla hace responder a la vez a M y L. Las curvas están dibujadas de forma aproximada, cada una ajustada a la misma altura máxima.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Un cono por sí solo no puede saber de qué color es la luz. Lo único que informa es con qué intensidad ha sido estimulado. El cerebro deduce el color comparando las señales de los tres tipos. Por ejemplo, si L es el más fuerte, M mucho más débil y S apenas responde, ves rojo o naranja. Así que dos luces diferentes se ven del mismo color (quizá más clara o más oscura) si dan el mismo equilibrio entre las tres señales. Por eso la luz roja y la verde mezcladas se ven amarillas (<a href=\"/es/learn/light-mixing/\">mezcla de luces de colores</a>)."
        ],
        [
          "h3",
          "Por qué aparecen las imágenes persistentes"
        ],
        [
          "p",
          "Dicho de forma sencilla, mientras miras fijamente el rojo, los conos L de esa parte de la retina se cansan y responden más débilmente. Cuando luego miras el papel blanco, la luz blanca estimula los tres tipos, pero la señal de L sale débil. El cerebro recibe señales de M y S relativamente fuertes y ve cian. Después del verde se cansan los conos M, lo que da magenta, y después del azul se cansan los conos S, lo que da una imagen persistente amarillenta. La forma en que el cerebro procesa las señales también influye, pero esa es la idea principal."
        ],
        [
          "h3",
          "Por qué desaparecen los colores en la oscuridad"
        ],
        [
          "p",
          "Cuando la luz es muy débil, los conos apenas responden y toman el relevo los bastones. Solo hay un tipo de bastón, así que no hay señales que comparar. Los bastones distinguen la luz de la oscuridad, pero no un color de otro. Los bastones son más sensibles a la luz azul verdosa y responden poco al rojo, por eso en la oscuridad el papel rojo parece el más oscuro. Por esto mismo las flores rojas parecen oscurecerse primero al atardecer."
        ],
        [
          "h3",
          "El daltonismo"
        ],
        [
          "p",
          "Si falta un tipo de cono o responde a una gama algo distinta, dos colores que otras personas ven diferentes pueden parecer iguales. Esto se llama deficiencia de la visión del color, conocida a menudo como daltonismo, y la dificultad para distinguir rojos y verdes es el tipo más frecuente. Los genes del daltonismo rojo-verde están en el cromosoma X, por eso es más frecuente en los hombres. Los estudios con personas de origen europeo encuentran alrededor de 1 de cada 12 hombres y 1 de cada 200 mujeres, y los estudios en Asia oriental encuentran cifras algo más bajas. Por eso los mapas, los gráficos y las señales funcionan mejor cuando las cosas se diferencian por la forma, el texto o la posición, y no solo por el color."
        ],
        [
          "h3",
          "Una confusión frecuente"
        ],
        [
          "p",
          "Es fácil pensar que «el ojo solo ve tres colores: rojo, verde y azul», pero cada uno de los tres tipos de conos responde a una amplia gama de luz. Como el equilibrio entre las tres señales puede variar en cantidades muy pequeñas, podemos distinguir una enorme cantidad de colores. Además, el color no está pintado sobre la luz. Es lo que la luz provoca en el ojo y el cerebro. Lo que podemos medir en la luz es su longitud de onda y su intensidad, y llamarla «amarilla» es trabajo del ojo y del cerebro."
        ],
        [
          "h2",
          "Dónde lo ves"
        ],
        [
          "ul",
          [
            "<strong>Los colores de las pantallas</strong>: las pantallas de móviles y televisores muestran innumerables colores solo cambiando la intensidad de la luz roja, verde y azul. Esto funciona porque tenemos tres tipos de conos.",
            "<strong>El color de los coches de noche</strong>: en una carretera oscura sin farolas cuesta distinguir el color de los coches aparcados, porque los que trabajan son tus bastones.",
            "<strong>Los semáforos</strong>: cada color se enciende siempre en la misma posición, así que las personas a las que les cuesta distinguir los colores pueden leer la señal por la posición.",
            "<strong>Los ojos de los animales</strong>: los perros tienen dos tipos de conos y distinguen menos colores que las personas, y las abejas pueden ver la luz ultravioleta, que las personas no ven. La misma flor se ve distinta para animales distintos."
          ]
        ],
        [
          "h2",
          "En el juego"
        ],
        [
          "p",
          "En PRISM, el puzle de luz de A Driven, no hay ojos ni cerebros, y el juego no trata la visión del color. Pero la forma en que decide los colores se parece a lo de esta página. Cada rayo del juego recibe su color solo según cuáles de tres componentes, rojo, verde y azul, contiene, y un cristal se enciende solo si el conjunto de componentes rojo, verde y azul que le llega es exactamente su conjunto objetivo."
        ],
        [
          "p",
          "Así, un cristal amarillo se enciende cuando recibe a la vez luz roja y luz verde. Describir el color con tres componentes es una idea parecida a la forma en que las pantallas forman los colores y a nuestros tres tipos de conos. Puedes usar esta regla tú mismo en el capítulo 4 del juego, «Mix» (mezclar) (consulta <a href=\"/es/learn/light-mixing/\">mezcla de luces de colores</a>), y en <a href=\"/es/daily/\">el puzle de luz del día</a> aparecen a veces tableros en los que se mezclan colores."
        ]
      ],
      "check": [
        {
          "q": "¿Cuándo funcionan principalmente los conos y los bastones, y cuáles distinguen los colores?",
          "a": "Los conos funcionan sobre todo con luz intensa y los bastones con poca luz. Los conos, que son de tres tipos, distinguen los colores. Los bastones son de un solo tipo y no pueden."
        },
        {
          "q": "Miras fijamente un papel rojo durante 30 segundos y luego miras un papel blanco. ¿De qué color es la imagen persistente y por qué?",
          "a": "Una imagen persistente cian (azul verdosa). Los conos L, que responden mejor al rojo, están cansados y responden débilmente, así que al mirar la luz blanca el cerebro recibe señales de M y S relativamente fuertes y ve cian."
        },
        {
          "q": "¿Puede un solo cono saber de qué color es la luz?",
          "a": "No. Un solo cono solo informa de con qué intensidad ha sido estimulado. El cerebro decide el color comparando las señales de los tres tipos de conos."
        },
        {
          "q": "¿Por qué cuesta distinguir el color de un papel en un lugar muy oscuro?",
          "a": "En la oscuridad los conos apenas responden y trabajan los bastones. Solo hay un tipo de bastón, así que no hay señales que comparar y los bastones solo distinguen la luz de la oscuridad."
        }
      ],
      "differs": [
        "El juego no tiene ojos ni cerebro. Un cristal simplemente compara los componentes de la luz que recibe; no «ve» la luz.",
        "En el juego, un rayo tiene o no tiene un componente rojo, verde o azul. Los conos reales responden en distinta medida a una amplia gama de luz, y la luz real tiene muchas intensidades.",
        "Para encender un cristal amarillo, el juego necesita a la vez un componente rojo y uno verde. Un ojo real ve una sola longitud de onda amarilla como el mismo amarillo, porque hace responder a la vez a M y L.",
        "En el juego no hay oscuridad ni imágenes persistentes. Todos los experimentos de esta página ocurren fuera del juego."
      ]
    },

    "fr": {
      "title": "Comment l’œil voit les couleurs",
      "seoTitle": "Comment voit-on les couleurs ? Cônes, bâtonnets et images rémanentes | PRISM",
      "subtitle": "Expériences d’image rémanente et de pièce sombre · approfondissement",
      "desc": "Comment l’œil humain distingue-t-il autant de couleurs ? Faites une expérience d’image rémanente et une expérience dans une pièce sombre, et découvrez le rôle des trois types de cônes et des bâtonnets, ainsi que ce qu’est le daltonisme.",
      "definition": "Nous voyons les couleurs parce que le cerveau compare l’intensité avec laquelle trois types de cônes de la rétine réagissent à la lumière. Les trois types réagissent le mieux aux longueurs d’onde courtes (bleutées), moyennes (verdâtres) et longues (du jaunâtre au rougeâtre). Les bâtonnets, qui fonctionnent sous une faible lumière, ne sont que d’un seul type : ils ne peuvent donc pas distinguer les couleurs.",
      "level": "De la fin de l’école primaire au début du collège",
      "minutes": "20 minutes",
      "materials": "Une feuille de papier rouge, une verte et une bleue (découpées en carrés d’environ la moitié de la paume de la main), quelques carrés de papier jaune, blanc et gris en plus à mélanger pour l’expérience 2, une feuille de papier blanc, un feutre noir, un minuteur (celui d’un téléphone) et une pièce que l’on peut plonger dans l’obscurité le soir.",
      "curriculum": "Cette référence décrit le programme de la Corée, et les niveaux peuvent différer de ceux de votre pays. Nous n’avons pas trouvé d’attendu consacré uniquement à la façon dont l’œil voit les couleurs : lisez cette page comme une activité d’approfondissement. Elle prolonge bien le mélange des lumières colorées en sciences au collège en Corée ([9과10-03]).",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "h3",
          "1. Une image rémanente de la couleur opposée"
        ],
        [
          "ol",
          [
            "Dessinez un petit point au feutre noir au milieu du carré rouge, et posez-le à côté de la feuille blanche dans un endroit bien éclairé.",
            "Sans bouger les yeux, fixez le point pendant 30 secondes.",
            "Tout de suite après, portez le regard sur un point de la feuille blanche et regardez pendant environ 10 secondes. Notez la couleur du carré qui apparaît.",
            "Reposez vos yeux un instant, puis recommencez avec les carrés vert et bleu."
          ]
        ],
        [
          "p",
          "Voici ce que l’on voit en général. Après le rouge, un carré cyan (bleu-vert) flotte un instant sur la feuille blanche puis s’efface. Après le vert il est magenta (violet rosé), et après le bleu il est jaunâtre. Une image qui reste ainsi après qu’on a détourné les yeux s’appelle une <strong>image rémanente</strong>."
        ],
        [
          "h3",
          "2. Des couleurs qui disparaissent dans le noir"
        ],
        [
          "ol",
          [
            "Le soir, éteignez la lumière de la pièce et ne laissez qu’un peu de lumière passer par l’entrebâillement d’une porte ou par une fenêtre, de façon à distinguer tout juste la forme des objets. Si vous voyez encore bien les couleurs, faites plus sombre.",
            "Attendez environ 10 minutes que vos yeux s’habituent à l’obscurité.",
            "Mélangez les feuilles rouge, verte et bleue avec quelques autres feuilles, par exemple jaune, blanche et grise, puis prenez-les une par une et devinez la couleur de chacune. Notez aussi quelle feuille paraît la plus claire.",
            "Allumez la lumière et vérifiez vos réponses."
          ]
        ],
        [
          "p",
          "S’il fait assez sombre, on voit la forme de chaque feuille, mais les couleurs deviennent difficiles à distinguer et peuvent paraître grisâtres. Le papier rouge paraît clair en plein jour, mais dans le noir le rouge semble souvent le plus sombre, et le vert ou le bleu paraissent plus clairs."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : n’utilisez jamais le soleil ni une lampe puissante pour l’expérience de l’image rémanente. Fixer une lumière forte peut abîmer les yeux. Faites l’expérience de la pièce sombre avec un adulte, et dégagez d’abord le sol pour que personne ne trébuche."
        ],
        [
          "h2",
          "Ce qui s’est passé"
        ],
        [
          "p",
          "La <strong>rétine</strong>, la couche qui tapisse le fond de l’œil, possède deux types de cellules qui transforment la lumière en signaux : les <strong>cônes</strong>, qui fonctionnent sous une lumière vive, et les <strong>bâtonnets</strong>, qui fonctionnent sous une faible lumière. Ce sont les cônes qui distinguent les couleurs."
        ],
        [
          "p",
          "Il existe trois types de cônes. Les cônes S réagissent le mieux aux lumières de courte longueur d’onde, du côté du bleu ; les M, aux longueurs d’onde moyennes, autour du vert ; et les L, aux grandes longueurs d’onde, du jaunâtre au rougeâtre (S, M et L viennent des mots anglais pour court, moyen et long). Aucun ne réagit à une seule couleur. Chacun réagit à une large gamme de longueurs d’onde, et ces gammes se chevauchent largement, en particulier celles de M et de L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-fr.svg",
            "alt": "Figure : Avec quelle intensité chacun des trois types de cônes réagit à la lumière de différentes couleurs (longueurs d’onde). S réagit surtout vers le bleu et M vers le vert, tandis que L atteint son maximum entre le vert et le jaune (environ 560 nm) et s’étend loin dans le rouge ; les trois courbes se chevauchent. La lumière jaune fait réagir M et L ensemble. Les courbes sont tracées de façon approximative, chacune ramenée à la même hauteur maximale.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Un cône seul ne peut pas savoir de quelle couleur est la lumière. Il indique seulement avec quelle intensité il a été stimulé. Le cerveau détermine la couleur en comparant les signaux des trois types. Par exemple, si L est le plus fort, M beaucoup plus faible et S réagit à peine, on voit du rouge ou de l’orange. Deux lumières différentes paraissent donc de la même couleur (peut-être plus claire ou plus sombre) si elles donnent le même équilibre entre les trois signaux. C’est pourquoi des lumières rouge et verte mélangées paraissent jaunes (<a href=\"/fr/learn/light-mixing/\">le mélange des lumières colorées</a>)."
        ],
        [
          "h3",
          "Pourquoi les images rémanentes apparaissent"
        ],
        [
          "p",
          "Pour faire simple, pendant que vous fixez le rouge, les cônes L de cette partie de la rétine se fatiguent et réagissent plus faiblement. Quand vous regardez ensuite la feuille blanche, la lumière blanche stimule les trois types, mais le signal de L est faible. Le cerveau reçoit des signaux M et S relativement forts et voit du cyan. Après le vert, ce sont les cônes M qui sont fatigués, ce qui donne du magenta, et après le bleu, ce sont les cônes S, ce qui donne une image rémanente jaunâtre. La façon dont le cerveau traite les signaux joue aussi un rôle, mais c’est l’idée principale."
        ],
        [
          "h3",
          "Pourquoi les couleurs disparaissent dans le noir"
        ],
        [
          "p",
          "Quand la lumière est très faible, les cônes réagissent à peine et les bâtonnets prennent le relais. Il n’existe qu’un seul type de bâtonnet : il n’y a donc pas de signaux à comparer. Les bâtonnets distinguent la lumière de l’obscurité, mais pas une couleur d’une autre. Ils sont surtout sensibles à la lumière bleu-vert et réagissent mal au rouge : c’est pourquoi, dans le noir, le papier rouge paraît le plus sombre. C’est aussi pour cela que les fleurs rouges semblent s’assombrir en premier au crépuscule."
        ],
        [
          "h3",
          "Le daltonisme"
        ],
        [
          "p",
          "Si un type de cône manque ou réagit à une gamme un peu différente, deux couleurs que d’autres personnes voient différentes peuvent se ressembler. On parle de déficience de la vision des couleurs, souvent appelée daltonisme, et la difficulté à distinguer les rouges des verts en est la forme la plus courante. Les gènes du daltonisme rouge-vert se trouvent sur le chromosome X, c’est pourquoi il est plus fréquent chez les garçons et les hommes. Les études menées auprès de personnes d’origine européenne trouvent environ 1 homme sur 12 et 1 femme sur 200, et les études en Asie de l’Est trouvent des chiffres un peu plus bas. C’est pourquoi les cartes, les graphiques et les panneaux fonctionnent mieux quand les éléments se distinguent par la forme, le texte ou la position, et pas seulement par la couleur."
        ],
        [
          "h3",
          "Une confusion fréquente"
        ],
        [
          "p",
          "On croit facilement que « l’œil ne voit que trois couleurs : rouge, vert et bleu », mais chacun des trois types de cônes réagit à une large gamme de lumières. Comme l’équilibre entre les trois signaux peut varier par petites quantités, nous pouvons distinguer un nombre immense de couleurs. De plus, la couleur n’est pas peinte sur la lumière. C’est ce que la lumière produit dans l’œil et le cerveau. Ce que l’on peut mesurer dans la lumière, c’est sa longueur d’onde et son intensité, et l’appeler « jaune » est le travail de l’œil et du cerveau."
        ],
        [
          "h2",
          "Où on le voit"
        ],
        [
          "ul",
          [
            "<strong>Les couleurs des écrans</strong> : les écrans de téléphone et de télévision affichent d’innombrables couleurs simplement en changeant l’intensité des lumières rouge, verte et bleue. Cela fonctionne parce que nous avons trois types de cônes.",
            "<strong>La couleur des voitures la nuit</strong> : sur une route sombre sans éclairage, il est difficile de dire de quelle couleur sont les voitures garées, car ce sont vos bâtonnets qui travaillent.",
            "<strong>Les feux de circulation</strong> : chaque couleur s’allume toujours au même endroit, si bien que les personnes qui distinguent mal les couleurs peuvent lire le feu d’après la position.",
            "<strong>Les yeux des animaux</strong> : les chiens ont deux types de cônes et distinguent moins de couleurs que les humains, et les abeilles voient la lumière ultraviolette, que les humains ne voient pas. Une même fleur paraît différente selon l’animal qui la regarde."
          ]
        ],
        [
          "h2",
          "Dans le jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, il n’y a ni yeux ni cerveau, et le jeu ne traite pas de la vision des couleurs. Mais sa façon de décider des couleurs ressemble à ce que décrit cette page. Chaque faisceau du jeu reçoit sa couleur uniquement selon celles des trois composantes, rouge, verte et bleue, qu’il contient, et un cristal ne s’allume que si l’ensemble des composantes rouge, verte et bleue qui l’atteignent correspond exactement à son ensemble cible."
        ],
        [
          "p",
          "Un cristal jaune s’allume donc quand il reçoit à la fois de la lumière rouge et de la lumière verte. Décrire la couleur avec trois composantes est une idée proche de la façon dont les écrans produisent les couleurs, et de nos trois types de cônes. Vous pouvez utiliser cette règle vous-même au chapitre 4 du jeu, « Mix » (mélanger) (voir <a href=\"/fr/learn/light-mixing/\">le mélange des lumières colorées</a>), et des plateaux où l’on mélange les couleurs apparaissent parfois dans <a href=\"/fr/daily/\">le puzzle de lumière du jour</a>."
        ]
      ],
      "check": [
        {
          "q": "Quand les cônes et les bâtonnets fonctionnent-ils principalement, et lesquels distinguent les couleurs ?",
          "a": "Les cônes fonctionnent surtout sous une lumière vive et les bâtonnets sous une faible lumière. Les cônes, qui sont de trois types, distinguent les couleurs. Les bâtonnets ne sont que d’un seul type et ne le peuvent pas."
        },
        {
          "q": "Vous fixez une feuille rouge pendant 30 secondes, puis vous regardez une feuille blanche. De quelle couleur est l’image rémanente, et pourquoi ?",
          "a": "Une image rémanente cyan (bleu-vert). Les cônes L, qui réagissent le mieux au rouge, sont fatigués et réagissent faiblement : en regardant la lumière blanche, le cerveau reçoit des signaux M et S relativement forts et voit du cyan."
        },
        {
          "q": "Un cône seul peut-il savoir de quelle couleur est la lumière ?",
          "a": "Non. Un cône seul indique uniquement avec quelle intensité il a été stimulé. Le cerveau décide de la couleur en comparant les signaux des trois types de cônes."
        },
        {
          "q": "Pourquoi est-il difficile de dire de quelle couleur est une feuille dans un endroit très sombre ?",
          "a": "Dans le noir, les cônes réagissent à peine et ce sont les bâtonnets qui travaillent. Il n’existe qu’un seul type de bâtonnet : il n’y a donc pas de signaux à comparer, et les bâtonnets ne distinguent que la lumière de l’obscurité."
        }
      ],
      "differs": [
        "Le jeu n’a ni yeux ni cerveau. Un cristal compare simplement les composantes de la lumière qu’il reçoit ; il ne « voit » pas la lumière.",
        "Dans le jeu, un faisceau a ou n’a pas de composante rouge, verte ou bleue. Les vrais cônes réagissent plus ou moins fort sur une large gamme de lumières, et la vraie lumière existe en de nombreuses intensités.",
        "Pour allumer un cristal jaune, le jeu a besoin à la fois d’une composante rouge et d’une composante verte. Un vrai œil voit une seule longueur d’onde jaune comme le même jaune, car elle fait réagir M et L ensemble.",
        "Le jeu n’a ni obscurité ni images rémanentes. Toutes les expériences de cette page se passent en dehors du jeu."
      ]
    },

    "id": {
      "title": "Cara mata melihat warna",
      "seoTitle": "Bagaimana kita melihat warna? Sel kerucut, sel batang, dan bayangan susulan | PRISM",
      "subtitle": "Percobaan bayangan susulan dan ruang gelap · pengayaan",
      "desc": "Bagaimana mata manusia bisa membedakan begitu banyak warna? Coba percobaan bayangan susulan dan percobaan ruang gelap, lalu pelajari peran tiga jenis sel kerucut dan sel batang, serta apa itu buta warna (defisiensi penglihatan warna).",
      "definition": "Kita melihat warna karena otak membandingkan seberapa kuat tiga jenis sel kerucut di retina bereaksi terhadap cahaya. Ketiga jenis itu paling kuat bereaksi terhadap panjang gelombang pendek (kebiruan), sedang (kehijauan), dan panjang (kekuningan sampai kemerahan). Sel batang, yang bekerja dalam cahaya redup, hanya ada satu jenis, sehingga tidak bisa membedakan warna.",
      "level": "Kelas 5–6 SD sampai SMP",
      "minutes": "20 menit",
      "materials": "Masing-masing satu lembar kertas merah, hijau, dan biru (dipotong menjadi persegi kira-kira setengah telapak tangan), beberapa persegi kertas kuning, putih, dan abu-abu tambahan untuk dicampur di percobaan 2, satu lembar kertas putih, satu pulpen hitam, pengatur waktu (ponsel), dan ruangan yang bisa digelapkan pada malam hari.",
      "curriculum": "Kami tidak menemukan capaian pembelajaran yang khusus membahas cara mata melihat warna, jadi gunakan halaman ini sebagai kegiatan pengayaan. Halaman ini cocok dipelajari setelah materi pencampuran cahaya berwarna di IPA SMP Korea Selatan ([9과10-03]). Keterangan ini merujuk pada kurikulum Korea, dan letak topik ini dalam kurikulummu bisa berbeda.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "h3",
          "1. Bayangan susulan berwarna kebalikan"
        ],
        [
          "ol",
          [
            "Buat titik kecil dengan pulpen hitam di tengah persegi merah, lalu letakkan di samping kertas putih di tempat yang terang.",
            "Jangan gerakkan matamu dan tatap titik itu selama 30 detik.",
            "Segera pindahkan pandanganmu ke satu titik di kertas putih dan lihat selama kira-kira 10 detik. Catat warna persegi yang muncul.",
            "Istirahatkan matamu sebentar, lalu ulangi dengan persegi hijau dan biru."
          ]
        ],
        [
          "p",
          "Biasanya kamu akan melihat ini. Setelah merah, persegi berwarna sian (biru kehijauan) melayang sebentar di kertas putih lalu memudar. Setelah hijau warnanya magenta (ungu kemerahmudaan), dan setelah biru warnanya kekuningan. Gambar yang tetap terlihat setelah kamu mengalihkan pandangan seperti ini disebut <strong>bayangan susulan</strong> (afterimage)."
        ],
        [
          "h3",
          "2. Warna yang hilang dalam gelap"
        ],
        [
          "ol",
          [
            "Pada malam hari, matikan lampu kamar dan sisakan sedikit cahaya dari celah pintu atau jendela, sampai kamu hanya bisa melihat bentuk benda-benda. Jika kamu masih bisa melihat warna dengan jelas, buat ruangan lebih gelap.",
            "Tunggu kira-kira 10 menit sampai matamu terbiasa dengan gelap.",
            "Campurkan kertas merah, hijau, dan biru dengan beberapa kertas lain, misalnya kuning, putih, dan abu-abu, lalu ambil satu per satu dan tebak warnanya. Catat juga kertas mana yang tampak paling terang.",
            "Nyalakan lampu dan periksa jawabanmu."
          ]
        ],
        [
          "p",
          "Jika ruangannya cukup gelap, kamu bisa melihat bentuk setiap kertas, tetapi warnanya sulit dikenali dan mungkin tampak keabu-abuan. Kertas merah tampak terang di siang hari, tetapi dalam gelap merah sering tampak paling gelap, sementara hijau atau biru tampak lebih terang."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: jangan pernah memakai matahari atau lampu yang terang untuk percobaan bayangan susulan. Menatap cahaya yang kuat bisa merusak mata. Lakukan percobaan ruang gelap bersama orang dewasa, dan bereskan lantai terlebih dahulu supaya tidak ada yang tersandung."
        ],
        [
          "h2",
          "Apa yang terjadi?"
        ],
        [
          "p",
          "<strong>Retina</strong>, lapisan di bagian dalam belakang mata, memiliki dua jenis sel yang mengubah cahaya menjadi sinyal: <strong>sel kerucut</strong>, yang bekerja dalam cahaya terang, dan <strong>sel batang</strong>, yang bekerja dalam cahaya redup. Sel kerucutlah yang membedakan warna."
        ],
        [
          "p",
          "Ada tiga jenis sel kerucut. Sel kerucut S paling kuat bereaksi terhadap cahaya bergelombang pendek di sisi biru, sel kerucut M terhadap panjang gelombang sedang di sekitar hijau, dan sel kerucut L terhadap panjang gelombang panjang, dari kekuningan sampai kemerahan (S, M, dan L berasal dari kata bahasa Inggris short, medium, dan long, yaitu pendek, sedang, dan panjang). Tidak ada yang hanya bereaksi terhadap satu warna. Masing-masing bereaksi terhadap rentang panjang gelombang yang lebar, dan rentang-rentang itu saling bertumpang tindih cukup jauh, terutama M dan L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-id.svg",
            "alt": "Gambar: Seberapa kuat masing-masing dari tiga jenis sel kerucut bereaksi terhadap cahaya dengan warna (panjang gelombang) yang berbeda. S paling kuat bereaksi ke arah biru dan M ke arah hijau, sedangkan L mencapai puncaknya di antara hijau dan kuning (sekitar 560 nm) dan masih bereaksi cukup jauh ke arah merah; ketiga kurva saling bertumpang tindih. Cahaya kuning membuat M dan L bereaksi bersama. Kurvanya digambar secara kasar, masing-masing disamakan tinggi puncaknya.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Satu sel kerucut tidak bisa mengetahui warna cahaya. Yang dilaporkannya hanyalah seberapa kuat ia dirangsang. Otaklah yang menentukan warna dengan membandingkan sinyal dari ketiga jenis sel kerucut. Misalnya, jika L paling kuat, M jauh lebih lemah, dan S hampir tidak bereaksi, kamu melihat merah atau oranye. Jadi, dua jenis cahaya yang berbeda tampak berwarna sama (mungkin lebih terang atau lebih redup) jika keduanya memberi perbandingan tiga sinyal yang sama. Itulah sebabnya cahaya merah dan hijau yang dicampur tampak kuning (<a href=\"/id/learn/light-mixing/\">pencampuran cahaya berwarna</a>)."
        ],
        [
          "h3",
          "Mengapa bayangan susulan terjadi"
        ],
        [
          "p",
          "Secara sederhana, selama kamu menatap merah, sel kerucut L di bagian retina itu menjadi lelah dan bereaksi lebih lemah. Ketika kemudian kamu melihat kertas putih, cahaya putih merangsang ketiga jenis sel kerucut, tetapi sinyal L keluar lemah. Otak menerima sinyal M dan S yang relatif kuat dan melihat sian. Setelah hijau, sel kerucut M yang lelah sehingga muncul magenta, dan setelah biru, sel kerucut S yang lelah sehingga muncul bayangan susulan kekuningan. Cara otak mengolah sinyal juga ikut berperan, tetapi itulah gagasan utamanya."
        ],
        [
          "h3",
          "Mengapa warna hilang dalam gelap"
        ],
        [
          "p",
          "Ketika cahaya sangat redup, sel kerucut hampir tidak bereaksi dan sel batang mengambil alih. Sel batang hanya ada satu jenis, jadi tidak ada sinyal yang bisa dibandingkan. Sel batang bisa membedakan terang dan gelap, tetapi tidak bisa membedakan satu warna dari warna lain. Sel batang paling peka terhadap cahaya biru kehijauan dan kurang bereaksi terhadap merah, sehingga dalam gelap kertas merah tampak paling gelap. Inilah juga sebabnya bunga merah seolah menjadi gelap lebih dulu saat senja."
        ],
        [
          "h3",
          "Buta warna"
        ],
        [
          "p",
          "Jika salah satu jenis sel kerucut tidak ada atau bereaksi terhadap rentang yang sedikit berbeda, dua warna yang tampak berbeda bagi orang lain bisa tampak mirip. Ini disebut defisiensi penglihatan warna, yang sering dikenal sebagai buta warna, dan kesulitan membedakan merah dan hijau adalah jenis yang paling umum. Gen untuk buta warna merah-hijau terletak pada kromosom X, sehingga lebih sering terjadi pada laki-laki. Penelitian pada orang keturunan Eropa menemukan sekitar 1 dari 12 laki-laki dan 1 dari 200 perempuan, dan penelitian di Asia Timur menemukan angka yang agak lebih rendah. Karena itu, peta, grafik, dan rambu paling mudah dipahami jika perbedaannya juga ditunjukkan lewat bentuk, tulisan, atau posisi, tidak hanya lewat warna."
        ],
        [
          "h3",
          "Salah paham yang sering terjadi"
        ],
        [
          "p",
          "Mudah sekali mengira bahwa “mata hanya melihat tiga warna: merah, hijau, dan biru”, padahal masing-masing dari tiga jenis sel kerucut bereaksi terhadap rentang cahaya yang lebar. Karena perbandingan ketiga sinyal bisa bergeser sedikit demi sedikit, kita bisa membedakan sangat banyak warna. Selain itu, warna bukanlah sesuatu yang dicat pada cahaya. Warna adalah apa yang dilakukan cahaya pada mata dan otak. Yang bisa kita ukur dari cahaya adalah panjang gelombang dan kecerahannya, sedangkan menyebutnya “kuning” adalah kerja mata dan otak."
        ],
        [
          "h2",
          "Di mana kamu melihatnya"
        ],
        [
          "ul",
          [
            "<strong>Warna layar</strong>: layar ponsel dan TV menampilkan warna yang tak terhitung banyaknya hanya dengan mengubah kecerahan cahaya merah, hijau, dan biru. Ini berhasil karena kita punya tiga jenis sel kerucut.",
            "<strong>Warna mobil di malam hari</strong>: di jalan gelap tanpa lampu jalan, sulit mengenali warna mobil yang diparkir, karena sel batangmu yang sedang bekerja.",
            "<strong>Lampu lalu lintas</strong>: setiap warna selalu menyala di posisi yang sama, jadi orang yang sulit membedakan warnanya tetap bisa membaca sinyal dari posisinya.",
            "<strong>Mata hewan</strong>: anjing punya dua jenis sel kerucut dan bisa membedakan lebih sedikit warna daripada manusia, sedangkan lebah madu bisa melihat cahaya ultraviolet yang tidak bisa dilihat manusia. Bunga yang sama tampak berbeda bagi hewan yang berbeda."
          ]
        ],
        [
          "h2",
          "Di dalam gim"
        ],
        [
          "p",
          "PRISM, gim teka-teki cahaya buatan A Driven, tidak memiliki mata atau otak, dan gim ini tidak membahas penglihatan warna. Namun, cara gim menentukan warna mirip dengan isi halaman ini. Setiap berkas cahaya dalam gim mendapat warnanya hanya dari bagian mana saja yang dikandungnya di antara tiga bagian, yaitu merah, hijau, dan biru, dan kristal hanya menyala jika kumpulan bagian merah, hijau, dan biru yang sampai padanya tepat sama dengan kumpulan targetnya."
        ],
        [
          "p",
          "Jadi, kristal kuning menyala ketika menerima cahaya merah dan cahaya hijau bersama-sama. Menggambarkan warna dengan tiga bagian adalah gagasan yang mirip dengan cara layar membuat warna, dan dengan tiga jenis sel kerucut kita. Kamu bisa memakai aturan ini sendiri di bab 4 gim, “Mix” (mencampur); lihat juga <a href=\"/id/learn/light-mixing/\">pencampuran cahaya berwarna</a>. Papan yang mencampur warna kadang muncul di <a href=\"/id/daily/\">puzzle cahaya hari ini</a>."
        ]
      ],
      "check": [
        {
          "q": "Kapan sel kerucut dan sel batang terutama bekerja, dan mana yang membedakan warna?",
          "a": "Sel kerucut terutama bekerja dalam cahaya terang dan sel batang dalam cahaya redup. Sel kerucut, yang ada tiga jenis, membedakan warna. Sel batang hanya ada satu jenis dan tidak bisa membedakan warna."
        },
        {
          "q": "Kamu menatap kertas merah selama 30 detik lalu melihat kertas putih. Apa warna bayangan susulannya, dan mengapa?",
          "a": "Bayangan susulan berwarna sian (biru kehijauan). Sel kerucut L, yang paling kuat bereaksi terhadap merah, lelah dan bereaksi lemah, jadi ketika kamu melihat cahaya putih, otak menerima sinyal M dan S yang relatif kuat dan melihat sian."
        },
        {
          "q": "Bisakah satu sel kerucut mengetahui warna cahaya?",
          "a": "Tidak. Satu sel kerucut hanya melaporkan seberapa kuat ia dirangsang. Otak menentukan warna dengan membandingkan sinyal dari ketiga jenis sel kerucut."
        },
        {
          "q": "Mengapa sulit mengenali warna kertas di tempat yang sangat gelap?",
          "a": "Dalam gelap, sel kerucut hampir tidak bereaksi dan sel batang yang bekerja. Sel batang hanya ada satu jenis, jadi tidak ada sinyal yang bisa dibandingkan, dan sel batang hanya bisa membedakan terang dan gelap."
        }
      ],
      "differs": [
        "Gim tidak memiliki mata atau otak. Kristal hanya membandingkan bagian-bagian cahaya yang diterimanya; kristal tidak “melihat” cahaya itu.",
        "Dalam gim, berkas cahaya hanya punya atau tidak punya bagian merah, hijau, atau biru. Sel kerucut sungguhan bereaksi dengan kekuatan berbeda-beda terhadap rentang cahaya yang lebar, dan cahaya sungguhan punya banyak tingkat kecerahan.",
        "Untuk menyalakan kristal kuning, gim membutuhkan bagian merah dan bagian hijau sekaligus. Mata sungguhan melihat satu panjang gelombang kuning sebagai kuning yang sama, karena panjang gelombang itu membuat M dan L bereaksi bersama.",
        "Gim tidak memiliki kegelapan maupun bayangan susulan. Semua percobaan di halaman ini dilakukan di luar gim."
      ]
    },

    "de": {
      "title": "Wie das Auge Farben sieht",
      "seoTitle": "Wie sehen wir Farben? Zapfen, Stäbchen und Nachbilder | PRISM",
      "subtitle": "Versuche mit Nachbildern und im dunklen Zimmer · Vertiefung",
      "desc": "Wie kann das menschliche Auge so viele Farben unterscheiden? Probiere einen Nachbild-Versuch und einen Versuch im dunklen Zimmer aus und erfahre, was die drei Zapfenarten und die Stäbchen tun und was eine Farbsehschwäche ist.",
      "definition": "Wir sehen Farben, weil das Gehirn vergleicht, wie stark drei Arten von Zapfen in der Netzhaut auf Licht reagieren. Die drei Arten reagieren am stärksten auf kurze (bläuliche), mittlere (grünliche) und lange (gelbliche bis rötliche) Wellenlängen. Die Stäbchen, die bei schwachem Licht arbeiten, gibt es nur in einer Art, deshalb können sie keine Farben unterscheiden.",
      "level": "Ende der Grundschule bis Anfang der Sekundarstufe I",
      "minutes": "20 Minuten",
      "materials": "Je ein Blatt rotes, grünes und blaues Papier (in Quadrate von etwa einer halben Handfläche geschnitten), ein paar zusätzliche Quadrate aus gelbem, weißem und grauem Papier zum Untermischen in Versuch 2, ein Blatt weißes Papier, ein schwarzer Stift, eine Stoppuhr (ein Handy) und ein Zimmer, das du am Abend abdunkeln kannst.",
      "curriculum": "Diese Angabe beschreibt den Lehrplan von Korea, bei dir kann das Thema an anderer Stelle vorkommen. Wir haben kein Lernziel nur dazu gefunden, wie das Auge Farben sieht, deshalb kannst du diese Seite als Vertiefung nutzen. Sie schließt gut an das Mischen von farbigem Licht im Naturwissenschaftsunterricht der koreanischen Mittelschule an ([9과10-03]).",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "h3",
          "1. Ein Nachbild in der Gegenfarbe"
        ],
        [
          "ol",
          [
            "Mal mit dem schwarzen Stift einen kleinen Punkt in die Mitte des roten Quadrats und leg es an einem hellen Ort neben das weiße Papier.",
            "Halte die Augen still und schau 30 Sekunden lang auf den Punkt.",
            "Schau sofort auf eine Stelle des weißen Papiers und bleib dort etwa 10 Sekunden. Schreib auf, welche Farbe das Quadrat hat, das erscheint.",
            "Lass deine Augen kurz ausruhen und wiederhole das mit dem grünen und dem blauen Quadrat."
          ]
        ],
        [
          "p",
          "Meist siehst du Folgendes. Nach Rot schwebt kurz ein cyanfarbenes (blaugrünes) Quadrat auf dem weißen Papier und verblasst dann. Nach Grün ist es magenta (rosaviolett), nach Blau gelblich. Ein Bild, das so bleibt, nachdem du weggeschaut hast, heißt <strong>Nachbild</strong>."
        ],
        [
          "h3",
          "2. Farben, die im Dunkeln verschwinden"
        ],
        [
          "ol",
          [
            "Schalte am Abend das Licht im Zimmer aus und lass nur etwas Licht durch einen Türspalt oder ein Fenster herein, sodass du die Umrisse der Dinge gerade noch erkennst. Wenn du die Farben noch deutlich siehst, mach es dunkler.",
            "Warte etwa 10 Minuten, bis sich deine Augen an die Dunkelheit gewöhnt haben.",
            "Misch das rote, grüne und blaue Blatt mit ein paar anderen Blättern, zum Beispiel gelb, weiß und grau, nimm sie dann einzeln in die Hand und rate jeweils die Farbe. Notiere auch, welches Blatt am hellsten aussieht.",
            "Schalte das Licht ein und überprüfe deine Antworten."
          ]
        ],
        [
          "p",
          "Wenn es dunkel genug ist, siehst du die Form jedes Blatts, aber die Farben sind schwer zu erkennen und wirken vielleicht gräulich. Rotes Papier sieht bei Tageslicht hell aus, doch im Dunkeln wirkt Rot oft am dunkelsten, und Grün oder Blau wirken heller."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Nimm für den Nachbild-Versuch niemals die Sonne oder eine helle Lampe. Wer in starkes Licht starrt, kann seine Augen schädigen. Mach den Versuch im dunklen Zimmer mit einem Erwachsenen und räum vorher den Boden frei, damit niemand stolpert."
        ],
        [
          "h2",
          "Was ist passiert?"
        ],
        [
          "p",
          "Die <strong>Netzhaut</strong>, die innere Schicht hinten im Auge, hat zwei Arten von Zellen, die Licht in Signale umwandeln: die <strong>Zapfen</strong>, die bei hellem Licht arbeiten, und die <strong>Stäbchen</strong>, die bei schwachem Licht arbeiten. Die Zapfen sind es, die Farben unterscheiden."
        ],
        [
          "p",
          "Es gibt drei Arten von Zapfen. S-Zapfen reagieren am stärksten auf kurzwelliges Licht am blauen Ende, M-Zapfen auf mittlere Wellenlängen um Grün und L-Zapfen auf lange Wellenlängen von gelblich bis rötlich (S, M und L stehen für die englischen Wörter short, medium und long, also kurz, mittel und lang). Keine Art reagiert nur auf eine einzige Farbe. Jede reagiert auf einen breiten Bereich von Wellenlängen, und die Bereiche reichen weit ineinander, besonders bei M und L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-de.svg",
            "alt": "Abbildung: Wie stark jede der drei Zapfenarten auf Licht verschiedener Farben (Wellenlängen) reagiert. S reagiert am stärksten Richtung Blau und M Richtung Grün, während L sein Maximum zwischen Grün und Gelb hat (etwa 560 nm) und weit in den roten Bereich reicht; die drei Kurven überlappen sich. Gelbes Licht bringt M und L zusammen zum Reagieren. Die Kurven sind grob gezeichnet und jeweils auf dieselbe Höhe des Maximums gebracht.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Ein einzelner Zapfen kann nicht erkennen, welche Farbe das Licht hat. Er meldet nur, wie stark er gereizt wurde. Das Gehirn bestimmt die Farbe, indem es die Signale der drei Arten vergleicht. Ist zum Beispiel L am stärksten, M deutlich schwächer und reagiert S kaum, siehst du Rot oder Orange. Zwei verschiedene Arten von Licht sehen also gleichfarbig aus (vielleicht heller oder dunkler), wenn sie dasselbe Verhältnis der drei Signale ergeben. Deshalb sieht eine Mischung aus rotem und grünem Licht gelb aus (<a href=\"/de/learn/light-mixing/\">die Mischung von farbigem Licht</a>)."
        ],
        [
          "h3",
          "Wie Nachbilder entstehen"
        ],
        [
          "p",
          "Vereinfacht gesagt: Während du auf Rot starrst, ermüden die L-Zapfen in diesem Teil der Netzhaut und reagieren schwächer. Schaust du danach auf weißes Papier, reizt das weiße Licht alle drei Arten, aber das L-Signal fällt schwach aus. Das Gehirn bekommt verhältnismäßig starke M- und S-Signale und sieht Cyan. Nach Grün sind die M-Zapfen ermüdet, daraus wird Magenta, und nach Blau sind die S-Zapfen ermüdet, daraus wird ein gelbliches Nachbild. Auch die Art, wie das Gehirn die Signale verarbeitet, spielt eine Rolle, aber das ist der Grundgedanke."
        ],
        [
          "h3",
          "Warum Farben im Dunkeln verschwinden"
        ],
        [
          "p",
          "Bei sehr schwachem Licht reagieren die Zapfen kaum noch, und die Stäbchen übernehmen. Es gibt nur eine Art von Stäbchen, also gibt es keine Signale, die man vergleichen könnte. Stäbchen können hell und dunkel unterscheiden, aber nicht eine Farbe von einer anderen. Stäbchen sind für blaugrünes Licht am empfindlichsten und reagieren schlecht auf Rot, deshalb wirkt das rote Papier im Dunkeln am dunkelsten. Aus demselben Grund scheinen rote Blumen in der Dämmerung als Erstes dunkel zu werden."
        ],
        [
          "h3",
          "Farbsehschwäche"
        ],
        [
          "p",
          "Fehlt eine Zapfenart oder reagiert sie auf einen etwas anderen Bereich, können zwei Farben, die für andere Menschen verschieden aussehen, gleich wirken. Das nennt man Farbsehschwäche, oft auch Farbenblindheit, und am häufigsten ist es schwer, Rot- und Grüntöne zu unterscheiden. Die Gene für die Rot-Grün-Schwäche liegen auf dem X-Chromosom, deshalb kommt sie bei Männern häufiger vor. Untersuchungen an Menschen europäischer Herkunft finden sie bei etwa 1 von 12 Männern und 1 von 200 Frauen, Untersuchungen in Ostasien finden etwas niedrigere Werte. Deshalb funktionieren Karten, Diagramme und Schilder am besten, wenn sich Dinge nicht nur in der Farbe, sondern auch in Form, Text oder Position unterscheiden."
        ],
        [
          "h3",
          "Ein häufiges Missverständnis"
        ],
        [
          "p",
          "Man denkt leicht: „Das Auge sieht nur drei Farben: Rot, Grün und Blau.“ Doch jede der drei Zapfenarten reagiert auf einen breiten Bereich von Licht. Weil sich das Verhältnis der drei Signale in kleinen Schritten verschieben kann, können wir riesig viele Farben unterscheiden. Außerdem ist Farbe nicht auf das Licht gemalt. Sie ist das, was Licht in Auge und Gehirn bewirkt. Messen können wir am Licht seine Wellenlänge und Helligkeit, und es „gelb“ zu nennen, ist die Arbeit von Auge und Gehirn."
        ],
        [
          "h2",
          "Wo du es siehst"
        ],
        [
          "ul",
          [
            "<strong>Bildschirmfarben</strong>: Handy- und Fernsehbildschirme zeigen unzählige Farben, indem sie nur die Helligkeit von rotem, grünem und blauem Licht ändern. Das funktioniert, weil wir drei Zapfenarten haben.",
            "<strong>Autofarben bei Nacht</strong>: Auf einer dunklen Straße ohne Laternen ist die Farbe geparkter Autos schwer zu erkennen, weil dann deine Stäbchen die Arbeit machen.",
            "<strong>Ampeln</strong>: Jede Farbe leuchtet immer an derselben Stelle, sodass Menschen, die die Farben schwer unterscheiden, das Signal an der Position ablesen können.",
            "<strong>Augen von Tieren</strong>: Hunde haben zwei Zapfenarten und unterscheiden weniger Farben als Menschen, und Honigbienen sehen ultraviolettes Licht, das Menschen nicht sehen. Dieselbe Blume sieht für verschiedene Tiere unterschiedlich aus."
          ]
        ],
        [
          "h2",
          "Im Spiel"
        ],
        [
          "p",
          "In PRISM, dem Lichträtsel von A Driven, gibt es weder Augen noch Gehirne, und das Spiel behandelt das Farbensehen nicht. Doch die Art, wie es Farben festlegt, ähnelt dieser Seite. Jeder Strahl im Spiel bekommt seine Farbe nur dadurch, welche von drei Anteilen, Rot, Grün und Blau, er enthält, und ein Kristall leuchtet nur, wenn die Rot-, Grün- und Blauanteile, die ihn erreichen, genau seiner Zielkombination entsprechen."
        ],
        [
          "p",
          "Ein gelber Kristall leuchtet also, wenn er rotes und grünes Licht zusammen bekommt. Farbe mit drei Anteilen zu beschreiben, ist eine ähnliche Idee wie die Art, wie Bildschirme Farben erzeugen, und wie unsere drei Zapfenarten. Du kannst diese Regel selbst in Kapitel 4 des Spiels, „Mix“ (mischen), anwenden (siehe <a href=\"/de/learn/light-mixing/\">die Mischung von farbigem Licht</a>), und Spielfelder, auf denen Farben gemischt werden, kommen manchmal im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a> vor."
        ]
      ],
      "check": [
        {
          "q": "Wann arbeiten Zapfen und Stäbchen hauptsächlich, und welche von ihnen unterscheiden Farben?",
          "a": "Die Zapfen arbeiten hauptsächlich bei hellem Licht, die Stäbchen bei schwachem Licht. Die Zapfen, von denen es drei Arten gibt, unterscheiden Farben. Die Stäbchen gibt es nur in einer Art, sie können das nicht."
        },
        {
          "q": "Du schaust 30 Sekunden auf rotes Papier und dann auf weißes Papier. Welche Farbe hat das Nachbild, und warum?",
          "a": "Ein cyanfarbenes (blaugrünes) Nachbild. Die L-Zapfen, die am stärksten auf Rot reagieren, sind ermüdet und reagieren schwach. Wenn du auf weißes Licht schaust, bekommt das Gehirn deshalb verhältnismäßig starke M- und S-Signale und sieht Cyan."
        },
        {
          "q": "Kann ein einzelner Zapfen erkennen, welche Farbe Licht hat?",
          "a": "Nein. Ein einzelner Zapfen meldet nur, wie stark er gereizt wurde. Das Gehirn bestimmt die Farbe, indem es die Signale der drei Zapfenarten vergleicht."
        },
        {
          "q": "Warum ist es an einem sehr dunklen Ort schwer, die Farbe von Papier zu erkennen?",
          "a": "Im Dunkeln reagieren die Zapfen kaum, und die Stäbchen machen die Arbeit. Es gibt nur eine Art von Stäbchen, also gibt es keine Signale zum Vergleichen, und die Stäbchen können nur hell und dunkel unterscheiden."
        }
      ],
      "differs": [
        "Das Spiel hat weder Augen noch Gehirn. Ein Kristall vergleicht nur die Anteile des Lichts, das er bekommt; er „sieht“ das Licht nicht.",
        "Im Spiel hat ein Strahl einen roten, grünen oder blauen Anteil oder eben nicht. Echte Zapfen reagieren unterschiedlich stark auf einen breiten Bereich von Licht, und echtes Licht gibt es in vielen Helligkeiten.",
        "Um einen gelben Kristall zum Leuchten zu bringen, braucht das Spiel einen roten und einen grünen Anteil. Ein echtes Auge sieht eine einzelne gelbe Wellenlänge als dasselbe Gelb, weil sie M und L zusammen zum Reagieren bringt.",
        "Im Spiel gibt es weder Dunkelheit noch Nachbilder. Alle Versuche auf dieser Seite finden außerhalb des Spiels statt."
      ]
    },

    "pt-BR": {
      "title": "Como o olho vê as cores",
      "seoTitle": "Como enxergamos as cores? Cones, bastonetes e pós-imagens | PRISM",
      "subtitle": "Experimentos de pós-imagem e de quarto escuro · aprofundamento",
      "desc": "Como o olho humano distingue tantas cores? Faça um experimento de pós-imagem e outro em um quarto escuro, e descubra o que fazem os três tipos de cones e os bastonetes, e o que é o daltonismo.",
      "definition": "Vemos as cores porque o cérebro compara com que intensidade três tipos de cones da retina respondem à luz. Os três tipos respondem melhor aos comprimentos de onda curtos (azulados), médios (esverdeados) e longos (de amarelados a avermelhados). Os bastonetes, que funcionam com pouca luz, são de um tipo só, então não conseguem distinguir cores.",
      "level": "Do fim dos anos iniciais ao começo dos anos finais do Ensino Fundamental",
      "minutes": "20 minutos",
      "materials": "Uma folha de papel vermelho, uma de verde e uma de azul (cortadas em quadrados de mais ou menos metade da palma da mão), alguns quadrados a mais de papel amarelo, branco e cinza para misturar no experimento 2, uma folha de papel branco, uma caneta preta, um cronômetro (o do celular) e um cômodo que você possa deixar escuro à noite.",
      "curriculum": "Esta referência descreve o currículo da Coreia, e os anos escolares podem não coincidir com os do Brasil. Não encontramos uma habilidade dedicada só a como o olho vê as cores, então use esta página como atividade de aprofundamento. Ela vem bem depois da mistura de luzes coloridas em Ciências nos anos finais do ensino fundamental na Coreia ([9과10-03]).",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "h3",
          "1. Uma pós-imagem da cor oposta"
        ],
        [
          "ol",
          [
            "Desenhe um pontinho com a caneta preta no meio do quadrado vermelho e coloque-o ao lado do papel branco em um lugar bem iluminado.",
            "Sem mexer os olhos, olhe fixamente para o ponto por 30 segundos.",
            "Logo em seguida, passe o olhar para um ponto do papel branco e olhe por uns 10 segundos. Anote a cor do quadrado que aparece.",
            "Descanse os olhos um pouco e repita com os quadrados verde e azul."
          ]
        ],
        [
          "p",
          "Normalmente você vai ver isto. Depois do vermelho, um quadrado ciano (azul-esverdeado) flutua por um instante sobre o papel branco e some. Depois do verde ele é magenta (roxo rosado), e depois do azul é amarelado. Uma imagem que fica assim depois que você desvia o olhar se chama <strong>pós-imagem</strong>."
        ],
        [
          "h3",
          "2. Cores que desaparecem no escuro"
        ],
        [
          "ol",
          [
            "À noite, apague a luz do cômodo e deixe só um pouco de luz entrar pela fresta de uma porta ou por uma janela, de modo que você mal consiga ver a forma das coisas. Se ainda enxergar bem as cores, deixe mais escuro.",
            "Espere uns 10 minutos para os olhos se acostumarem com o escuro.",
            "Misture as folhas vermelha, verde e azul com algumas outras folhas, por exemplo amarela, branca e cinza; depois pegue uma de cada vez e tente adivinhar a cor de cada uma. Anote também qual folha parece mais clara.",
            "Acenda a luz e confira suas respostas."
          ]
        ],
        [
          "p",
          "Se estiver escuro o suficiente, você vê a forma de cada folha, mas as cores ficam difíceis de distinguir e podem parecer acinzentadas. O papel vermelho parece claro à luz do dia, mas no escuro o vermelho muitas vezes parece o mais escuro, e o verde ou o azul parecem mais claros."
        ],
        [
          "note",
          "<strong>Segurança</strong>: nunca use o sol nem uma lâmpada forte no experimento da pós-imagem. Olhar fixamente para uma luz forte pode machucar os olhos. Faça o experimento do quarto escuro com um adulto e libere o chão antes, para ninguém tropeçar."
        ],
        [
          "h2",
          "O que aconteceu"
        ],
        [
          "p",
          "A <strong>retina</strong>, a camada interna no fundo do olho, tem dois tipos de células que transformam a luz em sinais: os <strong>cones</strong>, que funcionam com luz forte, e os <strong>bastonetes</strong>, que funcionam com pouca luz. São os cones que distinguem as cores."
        ],
        [
          "p",
          "Há três tipos de cones. Os cones S respondem melhor à luz de comprimento de onda curto, do lado do azul; os M, aos comprimentos de onda médios, em torno do verde; e os L, aos comprimentos de onda longos, de amarelados a avermelhados (S, M e L vêm das palavras em inglês para curto, médio e longo). Nenhum responde a uma cor só. Cada um responde a uma faixa ampla de comprimentos de onda, e essas faixas se sobrepõem bastante, principalmente as de M e L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-pt-BR.svg",
            "alt": "Figura: Com que intensidade cada um dos três tipos de cones responde à luz de cores (comprimentos de onda) diferentes. S responde mais perto do azul e M perto do verde, enquanto L tem o pico entre o verde e o amarelo (cerca de 560 nm) e vai bem longe no vermelho; as três curvas se sobrepõem. A luz amarela faz M e L responderem juntos. As curvas estão desenhadas de forma aproximada, cada uma ajustada à mesma altura máxima.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Um cone sozinho não consegue saber de que cor é a luz. Tudo o que ele informa é com que intensidade foi estimulado. O cérebro descobre a cor comparando os sinais dos três tipos. Por exemplo, se L é o mais forte, M bem mais fraco e S quase não responde, você vê vermelho ou laranja. Então duas luzes diferentes parecem da mesma cor (talvez mais clara ou mais escura) se derem o mesmo equilíbrio entre os três sinais. É por isso que luz vermelha e verde misturadas parecem amarelas (<a href=\"/pt-BR/learn/light-mixing/\">mistura de luzes coloridas</a>)."
        ],
        [
          "h3",
          "Por que as pós-imagens aparecem"
        ],
        [
          "p",
          "De forma simples, enquanto você olha fixamente para o vermelho, os cones L daquela parte da retina se cansam e respondem mais fraco. Quando você depois olha para o papel branco, a luz branca estimula os três tipos, mas o sinal de L sai fraco. O cérebro recebe sinais de M e S relativamente fortes e vê ciano. Depois do verde, os cones M ficam cansados, o que dá magenta, e depois do azul, os cones S ficam cansados, o que dá uma pós-imagem amarelada. O jeito como o cérebro processa os sinais também influi, mas essa é a ideia principal."
        ],
        [
          "h3",
          "Por que as cores desaparecem no escuro"
        ],
        [
          "p",
          "Quando a luz é muito fraca, os cones quase não respondem e os bastonetes assumem. Só existe um tipo de bastonete, então não há sinais para comparar. Os bastonetes distinguem a luz do escuro, mas não uma cor de outra. Eles são mais sensíveis à luz azul-esverdeada e respondem pouco ao vermelho, por isso no escuro o papel vermelho parece o mais escuro. É também por isso que as flores vermelhas parecem escurecer primeiro ao anoitecer."
        ],
        [
          "h3",
          "Daltonismo"
        ],
        [
          "p",
          "Se falta um tipo de cone ou se ele responde a uma faixa um pouco diferente, duas cores que outras pessoas veem diferentes podem parecer iguais. Isso se chama deficiência na visão de cores, muitas vezes conhecida como daltonismo, e a dificuldade de distinguir vermelhos e verdes é o tipo mais comum. Os genes do daltonismo vermelho-verde ficam no cromossomo X, por isso ele é mais comum no sexo masculino. Estudos com pessoas de ascendência europeia encontram cerca de 1 em cada 12 homens e 1 em cada 200 mulheres, e estudos no Leste Asiático encontram números um pouco menores. Por isso mapas, gráficos e placas funcionam melhor quando as coisas se diferenciam pela forma, pelo texto ou pela posição, e não só pela cor."
        ],
        [
          "h3",
          "Uma confusão comum"
        ],
        [
          "p",
          "É fácil pensar que “o olho só vê três cores: vermelho, verde e azul”, mas cada um dos três tipos de cones responde a uma faixa ampla de luz. Como o equilíbrio entre os três sinais pode mudar em quantidades pequeninas, conseguimos distinguir um número enorme de cores. Além disso, a cor não está pintada na luz. Ela é o que a luz provoca no olho e no cérebro. O que podemos medir na luz é seu comprimento de onda e sua intensidade, e chamá-la de “amarela” é trabalho do olho e do cérebro."
        ],
        [
          "h2",
          "Onde você vê isso"
        ],
        [
          "ul",
          [
            "<strong>As cores das telas</strong>: telas de celular e de TV mostram incontáveis cores só mudando a intensidade da luz vermelha, verde e azul. Isso funciona porque temos três tipos de cones.",
            "<strong>A cor dos carros à noite</strong>: em uma estrada escura sem iluminação, é difícil dizer a cor dos carros estacionados, porque quem está trabalhando são os seus bastonetes.",
            "<strong>Semáforos</strong>: cada cor sempre acende na mesma posição, então as pessoas que têm dificuldade de distinguir as cores podem ler o sinal pela posição.",
            "<strong>Os olhos dos animais</strong>: os cães têm dois tipos de cones e distinguem menos cores que as pessoas, e as abelhas enxergam a luz ultravioleta, que as pessoas não veem. A mesma flor parece diferente para animais diferentes."
          ]
        ],
        [
          "h2",
          "No jogo"
        ],
        [
          "p",
          "Em PRISM, o quebra-cabeça de luz da A Driven, não há olhos nem cérebros, e o jogo não trata da visão das cores. Mas o jeito como ele decide as cores se parece com o desta página. Cada feixe de luz do jogo recebe sua cor só de acordo com quais das três componentes, vermelha, verde e azul, ele contém, e um cristal só acende se o conjunto de componentes vermelha, verde e azul que chega a ele é exatamente o seu conjunto-alvo."
        ],
        [
          "p",
          "Assim, um cristal amarelo acende quando recebe ao mesmo tempo luz vermelha e luz verde. Descrever a cor com três componentes é uma ideia parecida com o jeito como as telas formam as cores, e com nossos três tipos de cones. Você mesmo pode usar essa regra no capítulo 4 do jogo, “Mix” (misturar) (veja <a href=\"/pt-BR/learn/light-mixing/\">mistura de luzes coloridas</a>), e às vezes aparecem tabuleiros em que as cores se misturam no <a href=\"/pt-BR/daily/\">quebra-cabeça de luz do dia</a>."
        ]
      ],
      "check": [
        {
          "q": "Quando os cones e os bastonetes funcionam principalmente, e quais deles distinguem as cores?",
          "a": "Os cones funcionam principalmente com luz forte e os bastonetes com pouca luz. Os cones, que são de três tipos, distinguem as cores. Os bastonetes são de um tipo só e não conseguem."
        },
        {
          "q": "Você olha fixamente para um papel vermelho por 30 segundos e depois olha para um papel branco. De que cor é a pós-imagem, e por quê?",
          "a": "Uma pós-imagem ciano (azul-esverdeada). Os cones L, que respondem melhor ao vermelho, estão cansados e respondem fraco, então, ao olhar para a luz branca, o cérebro recebe sinais de M e S relativamente fortes e vê ciano."
        },
        {
          "q": "Um único cone consegue saber de que cor é a luz?",
          "a": "Não. Um único cone só informa com que intensidade foi estimulado. O cérebro decide a cor comparando os sinais dos três tipos de cones."
        },
        {
          "q": "Por que é difícil dizer a cor de um papel em um lugar muito escuro?",
          "a": "No escuro os cones quase não respondem e quem trabalha são os bastonetes. Só existe um tipo de bastonete, então não há sinais para comparar e os bastonetes só distinguem a luz do escuro."
        }
      ],
      "differs": [
        "O jogo não tem olhos nem cérebro. Um cristal simplesmente compara as componentes da luz que recebe; ele não “vê” a luz.",
        "No jogo, um feixe tem ou não tem uma componente vermelha, verde ou azul. Os cones de verdade respondem em quantidades diferentes a uma faixa ampla de luz, e a luz de verdade tem muitas intensidades.",
        "Para acender um cristal amarelo, o jogo precisa de uma componente vermelha e de uma verde ao mesmo tempo. Um olho de verdade vê um único comprimento de onda amarelo como o mesmo amarelo, porque ele faz M e L responderem juntos.",
        "No jogo não há escuridão nem pós-imagens. Todos os experimentos desta página acontecem fora do jogo."
      ]
    },

    "vi": {
      "title": "Mắt nhìn thấy màu sắc như thế nào",
      "seoTitle": "Vì sao ta nhìn thấy màu? Tế bào nón, tế bào que và dư ảnh | PRISM",
      "subtitle": "Thí nghiệm dư ảnh và phòng tối · kiến thức mở rộng",
      "desc": "Vì sao mắt người phân biệt được nhiều màu đến vậy? Hãy thử thí nghiệm dư ảnh và thí nghiệm trong phòng tối, rồi tìm hiểu vai trò của ba loại tế bào nón và tế bào que, cùng rối loạn sắc giác (mù màu) là gì.",
      "definition": "Chúng ta nhìn thấy màu vì não so sánh mức độ phản ứng với ánh sáng của ba loại tế bào nón trong võng mạc. Ba loại này phản ứng mạnh nhất với bước sóng ngắn (hơi xanh dương), trung bình (hơi xanh lá) và dài (từ hơi vàng đến hơi đỏ). Tế bào que, loại làm việc khi ánh sáng yếu, chỉ có một loại nên không phân biệt được màu.",
      "level": "từ tiểu học lớp trên đến THCS",
      "minutes": "20 phút",
      "materials": "Mỗi màu đỏ, xanh lá, xanh dương một tờ giấy (cắt thành hình vuông cỡ nửa lòng bàn tay), thêm vài hình vuông giấy vàng, trắng và xám để trộn vào ở thí nghiệm 2, một tờ giấy trắng, một cây bút đen, đồng hồ bấm giờ (điện thoại) và một căn phòng có thể làm tối vào buổi tối.",
      "curriculum": "Chúng tôi không tìm thấy yêu cầu cần đạt nào dành riêng cho cách mắt nhìn thấy màu, nên có thể dùng trang này như một hoạt động mở rộng. Phần sau nói về chương trình của Hàn Quốc: trang này nối tiếp tốt nội dung trộn ánh sáng màu trong môn khoa học THCS của Hàn Quốc ([9과10-03]). Cách chủ đề này xuất hiện trong chương trình của bạn có thể khác.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "h3",
          "1. Dư ảnh có màu ngược lại"
        ],
        [
          "ol",
          [
            "Dùng bút đen chấm một chấm nhỏ ở giữa hình vuông màu đỏ, rồi đặt nó cạnh tờ giấy trắng ở chỗ sáng.",
            "Giữ mắt không động đậy và nhìn chăm chú vào chấm đó trong 30 giây.",
            "Ngay lập tức, chuyển mắt sang một điểm trên tờ giấy trắng và nhìn khoảng 10 giây. Ghi lại màu của hình vuông hiện ra.",
            "Cho mắt nghỉ một lát, rồi làm lại với hình vuông xanh lá và xanh dương."
          ]
        ],
        [
          "p",
          "Thường bạn sẽ thấy thế này. Sau màu đỏ, một hình vuông màu xanh lơ (xanh ngả lục) hiện lơ lửng trên giấy trắng một lúc rồi mờ dần. Sau màu xanh lá là màu đỏ tươi (tím hồng), và sau màu xanh dương là màu hơi vàng. Hình ảnh vẫn còn thấy sau khi bạn đã nhìn đi chỗ khác như vậy gọi là <strong>dư ảnh</strong>."
        ],
        [
          "h3",
          "2. Màu sắc biến mất trong bóng tối"
        ],
        [
          "ol",
          [
            "Vào buổi tối, tắt đèn trong phòng và chỉ để lại một chút ánh sáng từ khe cửa hoặc cửa sổ, sao cho bạn chỉ vừa nhận ra hình dạng đồ vật. Nếu bạn vẫn còn thấy rõ màu, hãy làm phòng tối hơn.",
            "Chờ khoảng 10 phút để mắt quen với bóng tối.",
            "Trộn các tờ giấy đỏ, xanh lá, xanh dương với vài tờ khác, chẳng hạn vàng, trắng và xám, rồi cầm từng tờ lên và đoán màu. Ghi lại cả tờ nào trông sáng nhất.",
            "Bật đèn lên và kiểm tra câu trả lời của bạn."
          ]
        ],
        [
          "p",
          "Nếu phòng đủ tối, bạn vẫn thấy hình dạng của từng tờ giấy, nhưng màu sắc trở nên khó nhận ra và có thể trông xam xám. Giấy đỏ trông sáng dưới ánh sáng ban ngày, nhưng trong bóng tối màu đỏ thường trông tối nhất, còn xanh lá hoặc xanh dương trông sáng hơn."
        ],
        [
          "note",
          "<strong>An toàn</strong>: không bao giờ dùng mặt trời hay đèn sáng cho thí nghiệm dư ảnh. Nhìn chằm chằm vào ánh sáng mạnh có thể làm hại mắt. Hãy làm thí nghiệm phòng tối cùng người lớn, và dọn sàn nhà trước để không ai bị vấp ngã."
        ],
        [
          "h2",
          "Điều gì đã xảy ra?"
        ],
        [
          "p",
          "<strong>Võng mạc</strong>, lớp lót bên trong ở phía sau mắt, có hai loại tế bào biến ánh sáng thành tín hiệu: <strong>tế bào nón</strong>, làm việc khi ánh sáng mạnh, và <strong>tế bào que</strong>, làm việc khi ánh sáng yếu. Chính tế bào nón là loại phân biệt màu sắc."
        ],
        [
          "p",
          "Có ba loại tế bào nón. Tế bào nón S phản ứng mạnh nhất với ánh sáng bước sóng ngắn ở phía xanh dương, tế bào nón M với bước sóng trung bình quanh màu xanh lá, và tế bào nón L với bước sóng dài, từ hơi vàng đến hơi đỏ (S, M và L là chữ đầu của các từ tiếng Anh short, medium và long, nghĩa là ngắn, trung bình và dài). Không loại nào chỉ phản ứng với một màu duy nhất. Mỗi loại phản ứng với một vùng bước sóng rộng, và các vùng này chồng lấn khá nhiều lên nhau, nhất là M và L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-vi.svg",
            "alt": "Hình vẽ: Mức độ phản ứng của từng loại trong ba loại tế bào nón với ánh sáng có màu (bước sóng) khác nhau. S phản ứng mạnh nhất ở phía xanh dương, M ở phía xanh lá, còn L đạt đỉnh ở giữa xanh lá và vàng (khoảng 560 nm) và vẫn phản ứng khá xa sang phía đỏ; ba đường cong chồng lấn lên nhau. Ánh sáng vàng làm M và L cùng phản ứng. Các đường cong được vẽ gần đúng, mỗi đường được chỉnh cho đỉnh cao bằng nhau.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Một tế bào nón đơn lẻ không thể biết ánh sáng có màu gì. Nó chỉ báo lại mình bị kích thích mạnh đến đâu. Não xác định màu bằng cách so sánh tín hiệu từ ba loại tế bào nón. Ví dụ, nếu L mạnh nhất, M yếu hơn nhiều và S gần như không phản ứng, bạn thấy màu đỏ hoặc cam. Vì vậy, hai loại ánh sáng khác nhau sẽ trông cùng một màu (có thể sáng hơn hoặc tối hơn) nếu chúng cho cùng một tỉ lệ giữa ba tín hiệu. Đó là lý do ánh sáng đỏ và xanh lá trộn với nhau trông có màu vàng (<a href=\"/vi/learn/light-mixing/\">trộn ánh sáng màu</a>)."
        ],
        [
          "h3",
          "Vì sao có dư ảnh"
        ],
        [
          "p",
          "Nói đơn giản, trong lúc bạn nhìn chăm chú vào màu đỏ, các tế bào nón L ở phần võng mạc đó mỏi đi và phản ứng yếu hơn. Khi sau đó bạn nhìn tờ giấy trắng, ánh sáng trắng kích thích cả ba loại, nhưng tín hiệu L lại yếu. Não nhận được tín hiệu M và S tương đối mạnh và thấy màu xanh lơ. Sau màu xanh lá, tế bào nón M bị mỏi nên thấy màu đỏ tươi, và sau màu xanh dương, tế bào nón S bị mỏi nên thấy dư ảnh hơi vàng. Cách não xử lý tín hiệu cũng góp phần, nhưng đó là ý chính."
        ],
        [
          "h3",
          "Vì sao màu biến mất trong bóng tối"
        ],
        [
          "p",
          "Khi ánh sáng rất yếu, tế bào nón gần như không phản ứng và tế bào que thay thế. Tế bào que chỉ có một loại nên không có tín hiệu nào để so sánh. Tế bào que phân biệt được sáng và tối nhưng không phân biệt được màu này với màu khác. Tế bào que nhạy nhất với ánh sáng xanh lục lam và phản ứng kém với màu đỏ, nên trong bóng tối tờ giấy đỏ trông tối nhất. Đây cũng là lý do hoa màu đỏ dường như tối đi trước tiên lúc chạng vạng."
        ],
        [
          "h3",
          "Rối loạn sắc giác"
        ],
        [
          "p",
          "Nếu thiếu một loại tế bào nón, hoặc một loại phản ứng với vùng ánh sáng hơi khác, hai màu mà người khác thấy khác nhau có thể trông giống nhau. Điều này gọi là rối loạn sắc giác, thường được gọi là mù màu, và khó phân biệt các màu đỏ với các màu xanh lá là dạng phổ biến nhất. Các gen liên quan đến mù màu đỏ - xanh lá nằm trên nhiễm sắc thể X, nên tình trạng này phổ biến hơn ở nam giới. Các nghiên cứu ở người gốc châu Âu cho thấy khoảng 1 trên 12 nam giới và 1 trên 200 nữ giới, còn các nghiên cứu ở Đông Á cho con số thấp hơn một chút. Vì thế, bản đồ, biểu đồ và biển báo dễ hiểu nhất khi các thứ khác nhau cả về hình dạng, chữ hoặc vị trí, chứ không chỉ về màu sắc."
        ],
        [
          "h3",
          "Một hiểu lầm thường gặp"
        ],
        [
          "p",
          "Ta dễ nghĩ rằng “mắt chỉ nhìn thấy ba màu: đỏ, xanh lá và xanh dương”, nhưng mỗi loại trong ba loại tế bào nón đều phản ứng với một vùng ánh sáng rộng. Vì tỉ lệ giữa ba tín hiệu có thể thay đổi từng chút một, chúng ta phân biệt được vô số màu. Ngoài ra, màu sắc không phải thứ được sơn lên ánh sáng. Màu là điều ánh sáng tạo ra ở mắt và não. Thứ ta đo được ở ánh sáng là bước sóng và độ sáng của nó, còn việc gọi nó là “màu vàng” là công việc của mắt và não."
        ],
        [
          "h2",
          "Bạn gặp ở đâu"
        ],
        [
          "ul",
          [
            "<strong>Màu trên màn hình</strong>: màn hình điện thoại và TV hiển thị vô số màu chỉ bằng cách thay đổi độ sáng của ánh sáng đỏ, xanh lá và xanh dương. Điều này làm được vì chúng ta có ba loại tế bào nón.",
            "<strong>Màu xe vào ban đêm</strong>: trên con đường tối không có đèn đường, khó nhận ra màu của những chiếc xe đang đỗ, vì lúc đó tế bào que của bạn đang làm việc.",
            "<strong>Đèn giao thông</strong>: mỗi màu luôn sáng ở cùng một vị trí, nên người khó phân biệt các màu vẫn đọc được tín hiệu nhờ vị trí.",
            "<strong>Mắt của động vật</strong>: chó có hai loại tế bào nón và phân biệt được ít màu hơn người, còn ong mật nhìn thấy ánh sáng tử ngoại mà người không thấy. Cùng một bông hoa trông khác nhau với những loài vật khác nhau."
          ]
        ],
        [
          "h2",
          "Trong trò chơi"
        ],
        [
          "p",
          "Trò chơi giải đố ánh sáng PRISM của A Driven không có mắt hay não, và trò chơi không nói về khả năng nhìn màu. Nhưng cách trò chơi xác định màu thì giống với trang này. Mỗi tia sáng trong trò chơi có màu chỉ dựa vào việc nó chứa những phần nào trong ba phần đỏ, xanh lá và xanh dương, và một tinh thể chỉ sáng lên khi tập hợp các phần đỏ, xanh lá, xanh dương tới được nó đúng bằng tập hợp mục tiêu của nó."
        ],
        [
          "p",
          "Vì vậy, tinh thể vàng sáng lên khi nhận được ánh sáng đỏ và ánh sáng xanh lá cùng lúc. Mô tả màu bằng ba phần là một ý tưởng giống với cách màn hình tạo ra màu, và giống với ba loại tế bào nón của chúng ta. Bạn có thể tự dùng quy tắc này ở chương 4 của trò chơi, “Mix” (trộn màu); xem thêm <a href=\"/vi/learn/light-mixing/\">trộn ánh sáng màu</a>. Các bàn chơi có trộn màu đôi khi cũng xuất hiện trong <a href=\"/vi/daily/\">câu đố mỗi ngày</a>."
        ]
      ],
      "check": [
        {
          "q": "Tế bào nón và tế bào que chủ yếu làm việc khi nào, và loại nào phân biệt màu?",
          "a": "Tế bào nón chủ yếu làm việc khi ánh sáng mạnh, còn tế bào que khi ánh sáng yếu. Tế bào nón, có ba loại, phân biệt được màu. Tế bào que chỉ có một loại nên không phân biệt được."
        },
        {
          "q": "Bạn nhìn chăm chú vào giấy đỏ trong 30 giây rồi nhìn sang giấy trắng. Dư ảnh có màu gì, và vì sao?",
          "a": "Dư ảnh màu xanh lơ (xanh ngả lục). Tế bào nón L, loại phản ứng mạnh nhất với màu đỏ, bị mỏi và phản ứng yếu, nên khi bạn nhìn ánh sáng trắng, não nhận được tín hiệu M và S tương đối mạnh và thấy màu xanh lơ."
        },
        {
          "q": "Một tế bào nón đơn lẻ có biết ánh sáng có màu gì không?",
          "a": "Không. Một tế bào nón đơn lẻ chỉ báo lại mình bị kích thích mạnh đến đâu. Não xác định màu bằng cách so sánh tín hiệu từ ba loại tế bào nón."
        },
        {
          "q": "Vì sao ở nơi rất tối lại khó nhận ra màu của tờ giấy?",
          "a": "Trong bóng tối, tế bào nón gần như không phản ứng và tế bào que làm việc. Tế bào que chỉ có một loại nên không có tín hiệu nào để so sánh, và tế bào que chỉ phân biệt được sáng với tối."
        }
      ],
      "differs": [
        "Trò chơi không có mắt hay não. Tinh thể chỉ so sánh các phần của ánh sáng mà nó nhận được; nó không “nhìn thấy” ánh sáng.",
        "Trong trò chơi, một tia sáng chỉ có hoặc không có phần đỏ, xanh lá hay xanh dương. Tế bào nón thật phản ứng mạnh yếu khác nhau với một vùng ánh sáng rộng, và ánh sáng thật có nhiều mức độ sáng.",
        "Để thắp sáng tinh thể vàng, trò chơi cần cả phần đỏ lẫn phần xanh lá. Mắt thật thấy một bước sóng vàng duy nhất là cùng màu vàng đó, vì nó làm M và L cùng phản ứng.",
        "Trò chơi không có bóng tối và không có dư ảnh. Mọi thí nghiệm trên trang này đều diễn ra bên ngoài trò chơi."
      ]
    },

    "it": {
      "title": "Come l’occhio vede i colori",
      "seoTitle": "Come vediamo i colori? Coni, bastoncelli e immagini residue | PRISM",
      "subtitle": "Esperimenti sull’immagine residua e nella stanza buia · approfondimento",
      "desc": "Come fa l’occhio umano a distinguere così tanti colori? Prova un esperimento sull’immagine residua e uno nella stanza buia, e scopri che cosa fanno i tre tipi di coni e i bastoncelli, e che cos’è il daltonismo.",
      "definition": "Vediamo i colori perché il cervello confronta con quale intensità tre tipi di coni della retina rispondono alla luce. I tre tipi rispondono meglio alle lunghezze d’onda corte (bluastre), medie (verdastre) e lunghe (da giallastre a rossastre). I bastoncelli, che funzionano con poca luce, sono di un solo tipo, quindi non possono distinguere i colori.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado",
      "minutes": "20 minuti",
      "materials": "Un foglio di carta rossa, uno di carta verde e uno di carta blu (tagliati in quadrati grandi più o meno metà del palmo della mano), qualche quadrato in più di carta gialla, bianca e grigia da mescolare nell’esperimento 2, un foglio di carta bianca, un pennarello nero, un timer (quello del telefono) e una stanza che si possa rendere buia la sera.",
      "curriculum": "Questo riferimento descrive il programma della Corea, e le classi possono non coincidere con quelle del tuo paese. Non abbiamo trovato un obiettivo dedicato solo al modo in cui l’occhio vede i colori, quindi usa questa pagina come attività di approfondimento. Si collega bene alla miscela delle luci colorate nelle scienze della scuola media in Corea ([9과10-03]).",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "h3",
          "1. Un’immagine residua del colore opposto"
        ],
        [
          "ol",
          [
            "Disegna un puntino con il pennarello nero al centro del quadrato rosso, e mettilo accanto al foglio bianco in un posto ben illuminato.",
            "Senza muovere gli occhi, fissa il puntino per 30 secondi.",
            "Subito dopo, sposta lo sguardo su un punto del foglio bianco e guarda per circa 10 secondi. Annota il colore del quadrato che compare.",
            "Fai riposare gli occhi per un momento, poi ripeti con i quadrati verde e blu."
          ]
        ],
        [
          "p",
          "Di solito vedrai questo. Dopo il rosso, un quadrato ciano (blu-verde) galleggia per un momento sul foglio bianco e poi svanisce. Dopo il verde è magenta (viola rosato), e dopo il blu è giallastro. Un’immagine che resta così dopo che hai distolto lo sguardo si chiama <strong>immagine residua</strong>."
        ],
        [
          "h3",
          "2. Colori che spariscono al buio"
        ],
        [
          "ol",
          [
            "La sera, spegni la luce della stanza e lascia entrare solo un po’ di luce dallo spiraglio di una porta o da una finestra, in modo da distinguere appena la forma delle cose. Se vedi ancora bene i colori, fai più buio.",
            "Aspetta circa 10 minuti perché gli occhi si abituino al buio.",
            "Mescola i fogli rosso, verde e blu con qualche altro foglio, per esempio giallo, bianco e grigio, poi prendili uno alla volta e prova a indovinare il colore di ciascuno. Annota anche quale foglio sembra più chiaro.",
            "Accendi la luce e controlla le tue risposte."
          ]
        ],
        [
          "p",
          "Se è abbastanza buio, vedi la forma di ogni foglio, ma i colori diventano difficili da riconoscere e possono sembrare grigiastri. La carta rossa alla luce del giorno sembra chiara, ma al buio spesso il rosso sembra il più scuro, mentre il verde o il blu sembrano più chiari."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: non usare mai il sole o una lampada intensa per l’esperimento dell’immagine residua. Fissare una luce forte può danneggiare gli occhi. Fai l’esperimento della stanza buia insieme a un adulto, e prima libera il pavimento perché nessuno inciampi."
        ],
        [
          "h2",
          "Che cosa è successo"
        ],
        [
          "p",
          "La <strong>retina</strong>, lo strato interno sul fondo dell’occhio, ha due tipi di cellule che trasformano la luce in segnali: i <strong>coni</strong>, che funzionano con luce intensa, e i <strong>bastoncelli</strong>, che funzionano con poca luce. Sono i coni a distinguere i colori."
        ],
        [
          "p",
          "Esistono tre tipi di coni. I coni S rispondono meglio alla luce di lunghezza d’onda corta, verso il blu; i coni M alle lunghezze d’onda medie, intorno al verde; e i coni L alle lunghezze d’onda lunghe, da giallastre a rossastre (S, M e L vengono dalle parole inglesi per corta, media e lunga). Nessuno risponde a un solo colore. Ciascuno risponde a un’ampia gamma di lunghezze d’onda, e queste gamme si sovrappongono molto, soprattutto quelle di M e L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-it.svg",
            "alt": "Figura: Con quale intensità ciascuno dei tre tipi di coni risponde alla luce di colori (lunghezze d’onda) diversi. S risponde di più verso il blu e M verso il verde, mentre L ha il massimo tra il verde e il giallo (circa 560 nm) e arriva ben dentro il rosso; le tre curve si sovrappongono. La luce gialla fa rispondere insieme M e L. Le curve sono disegnate in modo approssimativo, ciascuna portata alla stessa altezza massima.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Un cono da solo non può sapere di che colore è la luce. Tutto ciò che comunica è quanto è stato stimolato. Il cervello ricava il colore confrontando i segnali dei tre tipi. Per esempio, se L è il più forte, M molto più debole e S risponde appena, vedi rosso o arancione. Quindi due luci diverse appaiono dello stesso colore (magari più chiaro o più scuro) se danno lo stesso equilibrio tra i tre segnali. Per questo la luce rossa e quella verde mescolate appaiono gialle (<a href=\"/it/learn/light-mixing/\">la miscela delle luci colorate</a>)."
        ],
        [
          "h3",
          "Perché compaiono le immagini residue"
        ],
        [
          "p",
          "In parole semplici, mentre fissi il rosso, i coni L di quella parte della retina si stancano e rispondono più debolmente. Quando poi guardi il foglio bianco, la luce bianca stimola tutti e tre i tipi, ma il segnale di L esce debole. Il cervello riceve segnali M e S relativamente forti e vede ciano. Dopo il verde sono stanchi i coni M, e ne risulta il magenta; dopo il blu sono stanchi i coni S, e ne risulta un’immagine residua giallastra. Conta anche il modo in cui il cervello elabora i segnali, ma l’idea principale è questa."
        ],
        [
          "h3",
          "Perché i colori spariscono al buio"
        ],
        [
          "p",
          "Quando la luce è molto debole, i coni rispondono appena e subentrano i bastoncelli. Esiste un solo tipo di bastoncello, quindi non ci sono segnali da confrontare. I bastoncelli distinguono la luce dal buio, ma non un colore dall’altro. Sono più sensibili alla luce blu-verde e rispondono poco al rosso, per questo al buio la carta rossa sembra la più scura. È anche il motivo per cui al tramonto i fiori rossi sembrano scurirsi per primi."
        ],
        [
          "h3",
          "Il daltonismo"
        ],
        [
          "p",
          "Se un tipo di cono manca o risponde a una gamma un po’ diversa, due colori che le altre persone vedono diversi possono sembrare uguali. Si parla di deficit della visione dei colori, spesso chiamato daltonismo, e la difficoltà a distinguere i rossi dai verdi è la forma più comune. I geni del daltonismo rosso-verde si trovano sul cromosoma X, per questo è più frequente nei maschi. Gli studi su persone di origine europea trovano circa 1 maschio su 12 e 1 femmina su 200, e gli studi in Asia orientale trovano valori un po’ più bassi. Per questo mappe, grafici e cartelli funzionano meglio quando gli elementi si distinguono per forma, testo o posizione, e non solo per colore."
        ],
        [
          "h3",
          "Un equivoco frequente"
        ],
        [
          "p",
          "È facile pensare che “l’occhio veda solo tre colori: rosso, verde e blu”, ma ciascuno dei tre tipi di coni risponde a un’ampia gamma di luce. Poiché l’equilibrio tra i tre segnali può cambiare di quantità piccolissime, riusciamo a distinguere un numero enorme di colori. Inoltre il colore non è dipinto sulla luce. È l’effetto che la luce ha sull’occhio e sul cervello. Ciò che possiamo misurare nella luce è la sua lunghezza d’onda e la sua intensità, e chiamarla “gialla” è il lavoro dell’occhio e del cervello."
        ],
        [
          "h2",
          "Dove lo vedi"
        ],
        [
          "ul",
          [
            "<strong>I colori degli schermi</strong>: gli schermi di telefoni e televisori mostrano innumerevoli colori solo cambiando l’intensità della luce rossa, verde e blu. Funziona perché abbiamo tre tipi di coni.",
            "<strong>Il colore delle auto di notte</strong>: su una strada buia senza lampioni è difficile capire di che colore sono le auto parcheggiate, perché a lavorare sono i bastoncelli.",
            "<strong>I semafori</strong>: ogni colore si accende sempre nella stessa posizione, così chi fa fatica a distinguere i colori può leggere il segnale dalla posizione.",
            "<strong>Gli occhi degli animali</strong>: i cani hanno due tipi di coni e distinguono meno colori delle persone, e le api vedono la luce ultravioletta, che le persone non vedono. Lo stesso fiore appare diverso ad animali diversi."
          ]
        ],
        [
          "h2",
          "Nel gioco"
        ],
        [
          "p",
          "In PRISM, il puzzle di luce di A Driven, non ci sono occhi né cervelli, e il gioco non tratta la visione dei colori. Ma il modo in cui decide i colori somiglia a quello di questa pagina. Ogni raggio del gioco riceve il suo colore solo in base a quali delle tre componenti, rossa, verde e blu, contiene, e un cristallo si accende solo se l’insieme delle componenti rossa, verde e blu che lo raggiungono è esattamente il suo insieme obiettivo."
        ],
        [
          "p",
          "Così un cristallo giallo si accende quando riceve insieme luce rossa e luce verde. Descrivere il colore con tre componenti è un’idea simile al modo in cui gli schermi creano i colori, e ai nostri tre tipi di coni. Puoi usare tu stesso questa regola nel capitolo 4 del gioco, “Mix” (miscelare) (vedi <a href=\"/it/learn/light-mixing/\">la miscela delle luci colorate</a>), e nell’<a href=\"/it/daily/\">enigma del giorno</a> compaiono a volte campi di gioco in cui si mescolano i colori."
        ]
      ],
      "check": [
        {
          "q": "Quando funzionano soprattutto i coni e i bastoncelli, e quali dei due distinguono i colori?",
          "a": "I coni funzionano soprattutto con luce intensa e i bastoncelli con poca luce. I coni, che sono di tre tipi, distinguono i colori. I bastoncelli sono di un solo tipo e non possono farlo."
        },
        {
          "q": "Fissi un foglio rosso per 30 secondi e poi guardi un foglio bianco. Di che colore è l’immagine residua, e perché?",
          "a": "Un’immagine residua ciano (blu-verde). I coni L, che rispondono meglio al rosso, sono stanchi e rispondono debolmente, così quando guardi la luce bianca il cervello riceve segnali M e S relativamente forti e vede ciano."
        },
        {
          "q": "Un singolo cono può sapere di che colore è la luce?",
          "a": "No. Un singolo cono comunica solo quanto è stato stimolato. Il cervello decide il colore confrontando i segnali dei tre tipi di coni."
        },
        {
          "q": "Perché in un posto molto buio è difficile capire il colore di un foglio?",
          "a": "Al buio i coni rispondono appena e lavorano i bastoncelli. Esiste un solo tipo di bastoncello, quindi non ci sono segnali da confrontare e i bastoncelli distinguono solo la luce dal buio."
        }
      ],
      "differs": [
        "Il gioco non ha occhi né cervello. Un cristallo confronta semplicemente le componenti della luce che riceve; non “vede” la luce.",
        "Nel gioco un raggio ha oppure non ha una componente rossa, verde o blu. I coni veri rispondono in misura diversa su un’ampia gamma di luce, e la luce vera ha moltissime intensità.",
        "Per accendere un cristallo giallo, il gioco ha bisogno sia di una componente rossa sia di una verde. Un occhio vero vede una sola lunghezza d’onda gialla come lo stesso giallo, perché fa rispondere insieme M e L.",
        "Nel gioco non ci sono buio né immagini residue. Tutti gli esperimenti di questa pagina avvengono fuori dal gioco."
      ]
    },

    "tr": {
      "title": "Göz renkleri nasıl görür",
      "seoTitle": "Renkleri nasıl görürüz? Koni hücreleri, çubuk hücreleri ve ardıl görüntü | PRISM",
      "subtitle": "Ardıl görüntü ve karanlık oda deneyleri · ek konu",
      "desc": "İnsan gözü bu kadar çok rengi nasıl ayırt eder? Bir ardıl görüntü deneyi ve bir karanlık oda deneyi yap; üç çeşit koni hücresinin ve çubuk hücrelerinin ne işe yaradığını ve renk görme eksikliğinin ne olduğunu öğren.",
      "definition": "Renkleri görürüz, çünkü beyin ağ tabakadaki (retina) üç çeşit koni hücresinin ışığa ne kadar güçlü yanıt verdiğini karşılaştırır. Bu üç çeşit en çok kısa (mavimsi), orta (yeşilimsi) ve uzun (sarımsıdan kırmızımsıya) dalga boylarına yanıt verir. Loş ışıkta çalışan çubuk hücreleri ise yalnızca tek çeşittir, bu yüzden renkleri ayırt edemez.",
      "level": "ilkokul üst sınıflardan ortaokula",
      "minutes": "20 dakika",
      "materials": "Kırmızı, yeşil ve mavi kâğıttan birer tane (avucunun yarısı kadar karelere kesilmiş), 2. deneyde karıştırmak için birkaç sarı, beyaz ve gri kâğıt karesi daha, bir beyaz kâğıt, siyah bir kalem, bir zamanlayıcı (telefon) ve akşam karartabileceğin bir oda.",
      "curriculum": "Yalnızca gözün renkleri nasıl gördüğüne ayrılmış bir kazanım bulamadık; bu yüzden bu sayfayı ek bir etkinlik olarak kullanabilirsin. Aşağıdaki Kore müfredatına göndermedir: sayfa, Güney Kore ortaokul fen dersindeki renkli ışıkların karışımı konusunun ([9과10-03]) ardından iyi gider. Konunun senin müfredatında nasıl yer aldığı farklı olabilir.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "h3",
          "1. Karşıt renkte bir ardıl görüntü"
        ],
        [
          "ol",
          [
            "Siyah kalemle kırmızı karenin ortasına küçük bir nokta çiz ve kareyi aydınlık bir yerde beyaz kâğıdın yanına koy.",
            "Gözlerini kıpırdatmadan 30 saniye boyunca noktaya bak.",
            "Hemen gözlerini beyaz kâğıttaki bir noktaya çevir ve yaklaşık 10 saniye bak. Beliren karenin rengini yaz.",
            "Gözlerini biraz dinlendir, sonra aynısını yeşil ve mavi karelerle tekrarla."
          ]
        ],
        [
          "p",
          "Genellikle şunu görürsün. Kırmızıdan sonra beyaz kâğıdın üzerinde bir an camgöbeği (mavi yeşil) bir kare belirir ve solar. Yeşilden sonra magenta (pembemsi mor), maviden sonra sarımsı bir kare görünür. Başka yere baktıktan sonra da bu şekilde kalan görüntüye <strong>ardıl görüntü</strong> denir."
        ],
        [
          "h3",
          "2. Karanlıkta kaybolan renkler"
        ],
        [
          "ol",
          [
            "Akşam odanın ışığını kapat ve yalnızca kapı aralığından ya da pencereden gelen biraz ışık bırak; eşyaların şekillerini ancak seçebilecek kadar. Renkleri hâlâ açıkça görebiliyorsan odayı daha da karart.",
            "Gözlerinin karanlığa alışması için yaklaşık 10 dakika bekle.",
            "Kırmızı, yeşil ve mavi kâğıtları sarı, beyaz ve gri gibi birkaç başka kâğıtla karıştır, sonra her birini tek tek eline al ve rengini tahmin et. Hangi kâğıdın en parlak göründüğünü de not et.",
            "Işığı aç ve cevaplarını kontrol et."
          ]
        ],
        [
          "p",
          "Oda yeterince karanlıksa her kâğıdın şeklini görebilirsin ama renkleri seçmek zorlaşır ve grimsi görünebilirler. Kırmızı kâğıt gün ışığında parlak görünür, ama karanlıkta kırmızı çoğu zaman en koyu görünür; yeşil ya da mavi ise daha parlak görünür."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: ardıl görüntü deneyi için asla güneşi ya da parlak bir lambayı kullanma. Güçlü ışığa uzun süre bakmak gözlerine zarar verebilir. Karanlık oda deneyini bir yetişkinle yap ve kimse takılıp düşmesin diye önce yeri topla."
        ],
        [
          "h2",
          "Ne oldu?"
        ],
        [
          "p",
          "Gözün arka kısmındaki iç katman olan <strong>ağ tabaka</strong> (retina), ışığı sinyale çeviren iki çeşit hücreye sahiptir: parlak ışıkta çalışan <strong>koni hücreleri</strong> ve loş ışıkta çalışan <strong>çubuk hücreleri</strong>. Renkleri ayırt eden koni hücreleridir."
        ],
        [
          "p",
          "Üç çeşit koni hücresi vardır. S konileri en çok mavi uçtaki kısa dalga boylu ışığa, M konileri yeşil civarındaki orta dalga boylarına, L konileri ise sarımsıdan kırmızımsıya uzanan uzun dalga boylarına yanıt verir (S, M ve L, İngilizcedeki short, medium ve long, yani kısa, orta ve uzun sözcüklerinden gelir). Hiçbiri yalnızca tek bir renge yanıt vermez. Her biri geniş bir dalga boyu aralığına yanıt verir ve bu aralıklar, özellikle M ile L’ninkiler, birbirine epey biner."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-tr.svg",
            "alt": "Çizim: Üç çeşit koni hücresinin her birinin farklı renkteki (dalga boyundaki) ışığa ne kadar güçlü yanıt verdiği. S en çok maviye doğru, M yeşile doğru yanıt verir; L ise yeşil ile sarı arasında (yaklaşık 560 nm) en yüksek değerine ulaşır ve kırmızının epey içine kadar uzanır. Üç eğri birbirine biner. Sarı ışık M ile L’nin birlikte yanıt vermesini sağlar. Eğriler kabaca çizilmiş ve her birinin tepe yüksekliği eşitlenmiştir.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Tek bir koni hücresi ışığın rengini bilemez. Bildirdiği tek şey ne kadar güçlü uyarıldığıdır. Rengi, üç çeşidin sinyallerini karşılaştırarak beyin belirler. Örneğin L en güçlü, M çok daha zayıf ve S neredeyse hiç yanıt vermiyorsa kırmızı ya da turuncu görürsün. Bu yüzden iki farklı ışık, üç sinyal arasında aynı dengeyi oluşturuyorsa aynı renkte (belki daha parlak ya da daha soluk) görünür. Kırmızı ve yeşil ışığın karışımının sarı görünmesinin nedeni budur (<a href=\"/tr/learn/light-mixing/\">renkli ışıkları karıştırmak</a>)."
        ],
        [
          "h3",
          "Ardıl görüntü neden oluşur"
        ],
        [
          "p",
          "Basitçe söylemek gerekirse, sen kırmızıya bakarken ağ tabakanın o bölümündeki L konileri yorulur ve daha zayıf yanıt verir. Ardından beyaz kâğıda baktığında beyaz ışık üç çeşidi de uyarır, ama L sinyali zayıf kalır. Beyin görece güçlü M ve S sinyalleri alır ve camgöbeği görür. Yeşilden sonra M konileri yorgun olduğu için magenta, maviden sonra S konileri yorgun olduğu için sarımsı bir ardıl görüntü oluşur. Beynin sinyalleri işleme biçimi de işin içindedir, ama ana fikir budur."
        ],
        [
          "h3",
          "Renkler karanlıkta neden kaybolur"
        ],
        [
          "p",
          "Işık çok loş olduğunda koniler neredeyse hiç yanıt vermez ve işi çubuklar devralır. Çubuk hücresinin yalnızca tek çeşidi olduğundan karşılaştırılacak sinyal yoktur. Çubuklar aydınlığı karanlıktan ayırabilir, ama bir rengi başka bir renkten ayıramaz. Çubuklar en çok mavi yeşil ışığa duyarlıdır ve kırmızıya zayıf yanıt verir, bu yüzden karanlıkta kırmızı kâğıt en koyu görünür. Alacakaranlıkta kırmızı çiçeklerin ilk önce kararıyor gibi görünmesinin nedeni de budur."
        ],
        [
          "h3",
          "Renk görme eksikliği"
        ],
        [
          "p",
          "Koni çeşitlerinden biri yoksa ya da biraz farklı bir aralığa yanıt veriyorsa, başkalarına farklı görünen iki renk benzer görünebilir. Buna renk görme eksikliği denir, halk arasında renk körlüğü olarak da bilinir ve kırmızı tonlarıyla yeşil tonlarını ayırt etmekte zorlanmak en yaygın türüdür. Kırmızı yeşil renk körlüğüyle ilgili genler X kromozomunda bulunur, bu yüzden erkeklerde daha yaygındır. Avrupa kökenli insanlar üzerindeki araştırmalar erkeklerde yaklaşık 12’de 1, kadınlarda 200’de 1 oranında bulur; Doğu Asya’daki araştırmalar ise biraz daha düşük oranlar bulur. Bu yüzden haritalar, grafikler ve tabelalar, şeyler yalnızca renkle değil şekil, yazı ya da konumla da ayrıldığında en iyi işe yarar."
        ],
        [
          "h3",
          "Sık yapılan bir karışıklık"
        ],
        [
          "p",
          "“Göz yalnızca üç renk görür: kırmızı, yeşil ve mavi” diye düşünmek kolaydır, ama üç çeşit koninin her biri geniş bir ışık aralığına yanıt verir. Üç sinyalin dengesi küçük adımlarla değişebildiği için çok sayıda rengi ayırt edebiliriz. Ayrıca renk, ışığın üzerine boyanmış bir şey değildir. Işığın göze ve beyne yaptığı etkidir. Işıkta ölçebildiğimiz şey dalga boyu ve parlaklığıdır; ona “sarı” demek gözün ve beynin işidir."
        ],
        [
          "h2",
          "Nerede görürsün"
        ],
        [
          "ul",
          [
            "<strong>Ekran renkleri</strong>: telefon ve televizyon ekranları yalnızca kırmızı, yeşil ve mavi ışığın parlaklığını değiştirerek sayısız renk gösterir. Bu, üç çeşit koni hücremiz olduğu için işe yarar.",
            "<strong>Gece araba renkleri</strong>: sokak lambası olmayan karanlık bir yolda park etmiş arabaların rengini seçmek zordur, çünkü işi çubuk hücrelerin yapmaktadır.",
            "<strong>Trafik ışıkları</strong>: her renk hep aynı konumda yanar, bu yüzden renkleri ayırt etmekte zorlanan insanlar işareti konumundan okuyabilir.",
            "<strong>Hayvanların gözleri</strong>: köpeklerin iki çeşit konisi vardır ve insanlardan daha az renk ayırt ederler; bal arıları ise insanların göremediği morötesi ışığı görebilir. Aynı çiçek farklı hayvanlara farklı görünür."
          ]
        ],
        [
          "h2",
          "Oyunda"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’de göz ya da beyin yoktur ve oyun renk görmeyi ele almaz. Ama oyunun renkleri belirleme biçimi bu sayfaya benzer. Oyundaki her ışın rengini yalnızca kırmızı, yeşil ve mavi olmak üzere üç parçadan hangilerini içerdiğine göre alır ve bir kristal, ona ulaşan kırmızı, yeşil ve mavi parçaların kümesi hedef kümesiyle tam olarak aynıysa yanar."
        ],
        [
          "p",
          "Yani sarı bir kristal, kırmızı ışığı ve yeşil ışığı birlikte aldığında yanar. Rengi üç parçayla anlatmak, ekranların renk oluşturma biçimine ve bizim üç çeşit koni hücremize benzer bir fikirdir. Bu kuralı oyunun 4. bölümü “Mix” (karıştır) içinde kendin kullanabilirsin (bkz. <a href=\"/tr/learn/light-mixing/\">renkli ışıkları karıştırmak</a>); renk karıştırılan tahtalar zaman zaman <a href=\"/tr/daily/\">günün bulmacası</a>nda da çıkar."
        ]
      ],
      "check": [
        {
          "q": "Koni hücreleri ve çubuk hücreleri esas olarak ne zaman çalışır ve renkleri hangisi ayırt eder?",
          "a": "Koniler esas olarak parlak ışıkta, çubuklar loş ışıkta çalışır. Renkleri, üç çeşidi olan koniler ayırt eder. Çubukların yalnızca tek çeşidi vardır ve renkleri ayırt edemezler."
        },
        {
          "q": "30 saniye boyunca kırmızı kâğıda bakıp sonra beyaz kâğıda bakıyorsun. Ardıl görüntü ne renktir ve neden?",
          "a": "Camgöbeği (mavi yeşil) bir ardıl görüntü. Kırmızıya en çok yanıt veren L konileri yorulmuş ve zayıf yanıt veriyordur; bu yüzden beyaz ışığa baktığında beyin görece güçlü M ve S sinyalleri alır ve camgöbeği görür."
        },
        {
          "q": "Tek bir koni hücresi ışığın rengini bilebilir mi?",
          "a": "Hayır. Tek bir koni yalnızca ne kadar güçlü uyarıldığını bildirir. Rengi, üç çeşit koninin sinyallerini karşılaştırarak beyin belirler."
        },
        {
          "q": "Çok karanlık bir yerde kâğıdın rengini seçmek neden zordur?",
          "a": "Karanlıkta koniler neredeyse hiç yanıt vermez ve işi çubuklar yapar. Çubuğun yalnızca tek çeşidi olduğundan karşılaştırılacak sinyal yoktur ve çubuklar yalnızca aydınlığı karanlıktan ayırabilir."
        }
      ],
      "differs": [
        "Oyunda göz ya da beyin yoktur. Kristal yalnızca aldığı ışığın parçalarını karşılaştırır; ışığı “görmez”.",
        "Oyunda bir ışının kırmızı, yeşil ya da mavi parçası ya vardır ya yoktur. Gerçek koniler geniş bir ışık aralığına farklı güçlerde yanıt verir ve gerçek ışığın pek çok parlaklık düzeyi vardır.",
        "Oyunda sarı bir kristali yakmak için hem kırmızı hem yeşil parça gerekir. Gerçek bir göz ise tek bir sarı dalga boyunu aynı sarı olarak görür, çünkü bu dalga boyu M ile L’yi birlikte yanıt vermeye yöneltir.",
        "Oyunda karanlık da ardıl görüntü de yoktur. Bu sayfadaki bütün deneyler oyunun dışında yapılır."
      ]
    },

    "zh-Hant": {
      "title": "眼睛怎麼看見顏色",
      "seoTitle": "我們怎麼看見顏色？視錐細胞、視桿細胞和後像實驗 | PRISM",
      "subtitle": "後像和暗房間實驗 · 延伸",
      "desc": "人的眼睛是怎麼分辨出那麼多顏色的？做一個後像實驗和一個暗房間實驗，認識三種視錐細胞和視桿細胞各有什麼作用，以及什麼是色覺異常。",
      "definition": "我們能看見顏色，是因為大腦在比較視網膜上三種視錐細胞對光的反應有多強。這三種細胞分別對短波長（偏藍）、中波長（偏綠）和長波長（偏黃到偏紅）的光反應最強。在昏暗光線下工作的視桿細胞只有一種，所以分辨不出顏色。",
      "level": "國小高年級到國中",
      "minutes": "20 分鐘",
      "materials": "紅、綠、藍色紙各 1 張（剪成大約半個手掌大的正方形）、實驗 2 中混進去的黃色、白色、灰色紙方塊幾張、白紙 1 張、黑筆 1 支、計時器（手機）、一個晚上可以調暗的房間。",
      "curriculum": "我們沒有找到專門談眼睛怎麼看見顏色的成就標準，可以當作延伸活動。在韓國國中科學裡，適合在學過光的合成（[9과10-03]）之後接著看。這是在說明韓國的課程，這個主題在你所在地區的課程中怎麼安排，可能會不一樣。",
      "body": [
        [
          "h2",
          "小實驗"
        ],
        [
          "h3",
          "1. 相反顏色的後像"
        ],
        [
          "ol",
          [
            "用黑筆在紅色正方形的正中央畫一個小點，放在光線充足的地方，旁邊放白紙。",
            "眼睛不要動，盯著這個點看 30 秒。",
            "馬上把視線移到白紙上的某一點，看大約 10 秒。記下浮現出來的正方形是什麼顏色。",
            "讓眼睛休息一下，再用綠色和藍色的正方形重複一次。"
          ]
        ],
        [
          "p",
          "通常會看到這樣的結果：看過紅色之後，白紙上會短暫浮現一個青色（偏綠的藍色）的正方形，然後慢慢消失。看過綠色之後是洋紅色（偏紫的粉紅色），看過藍色之後是偏黃的顏色。像這樣移開視線後還留下來的影像，稱為<strong>後像</strong>（也叫殘像）。"
        ],
        [
          "h3",
          "2. 在黑暗中消失的顏色"
        ],
        [
          "ol",
          [
            "晚上關掉房間的燈，只留下門縫或窗戶透進來的一點光，暗到勉強看得出東西的輪廓。如果還能清楚看出顏色，就再調暗一點。",
            "等大約 10 分鐘，讓眼睛適應黑暗。",
            "把紅、綠、藍三張紙和其他幾張紙（例如黃、白、灰）混在一起，一張一張拿起來猜它的顏色。也記下哪張紙看起來最亮。",
            "打開燈，對照答案。"
          ]
        ],
        [
          "p",
          "如果夠暗，你看得出每張紙的形狀，但很難分辨顏色，紙可能看起來灰灰的。紅紙在白天看起來很亮，可是在暗處，紅色常常顯得最暗，綠色或藍色反而顯得比較亮。"
        ],
        [
          "note",
          "<strong>安全</strong>：做後像實驗時，絕對不要用太陽或明亮的燈。盯著強光看可能會傷害眼睛。暗房間實驗要有大人陪同，並且先把地上的東西收好，以免絆倒。"
        ],
        [
          "h2",
          "發生了什麼事"
        ],
        [
          "p",
          "<strong>視網膜</strong>是眼球後方內側的一層膜，上面有兩類把光變成訊號的細胞：在亮處工作的<strong>視錐細胞</strong>，和在暗處工作的<strong>視桿細胞</strong>。負責分辨顏色的是視錐細胞。"
        ],
        [
          "p",
          "視錐細胞有三種。S 視錐細胞對靠近藍色那一端的短波長光反應最強，M 視錐細胞對綠色附近的中波長光反應最強，L 視錐細胞對從偏黃到偏紅的長波長光反應最強（S、M、L 是英文「短」「中」「長」的第一個字母）。它們都不只對一種顏色反應。每一種都對很寬的波長範圍有反應，而且這些範圍互相重疊得很多，M 和 L 尤其如此。"
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-zh-Hant.svg",
            "alt": "圖：三種視錐細胞對不同顏色（波長）的光反應有多強。S 在藍色那一側反應最強，M 在綠色那一側，L 的峰值在綠色和黃色之間（約 560 nm），而且一直延伸到紅色那一側；三條曲線互相重疊。黃光會讓 M 和 L 一起反應。曲線是大致畫出來的，每條都把最高點調成一樣的高度。",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "單一個視錐細胞沒辦法知道光是什麼顏色，它只會回報自己受到多強的刺激。顏色是大腦比較三種細胞的訊號之後得出的。例如，如果 L 最強、M 弱很多、S 幾乎沒有反應，你就會看到紅色或橙色。所以，兩種不同的光只要讓三種訊號的比例相同，看起來就是同一種顏色（亮度可能不同）。紅光和綠光混在一起看起來是黃色，就是這個原因（<a href=\"/zh-Hant/learn/light-mixing/\">光的混合</a>）。"
        ],
        [
          "h3",
          "為什麼會出現後像"
        ],
        [
          "p",
          "簡單來說，你盯著紅色看的時候，視網膜上那一塊的 L 視錐細胞會疲勞，反應變弱。接著看白紙時，白光會刺激全部三種細胞，但 L 的訊號偏弱。大腦收到的 M 和 S 訊號相對比較強，於是看到青色。看過綠色之後，M 視錐細胞疲勞，出現洋紅色；看過藍色之後，S 視錐細胞疲勞，出現偏黃的後像。大腦處理訊號的方式也有影響，但大意就是這樣。"
        ],
        [
          "h3",
          "為什麼在暗處顏色會消失"
        ],
        [
          "p",
          "光非常弱的時候，視錐細胞幾乎沒有反應，改由視桿細胞工作。視桿細胞只有一種，所以沒有可以比較的訊號。視桿細胞分辨得出亮和暗，卻分辨不出顏色。視桿細胞對藍綠色的光最敏感，對紅光反應很弱，所以在暗處紅紙看起來最暗。黃昏時紅色的花好像最先暗下來，也是這個原因。"
        ],
        [
          "h3",
          "色覺異常"
        ],
        [
          "p",
          "如果某一種視錐細胞缺少了，或是它反應的範圍稍微偏移，別人看來不同的兩種顏色，在這個人眼中就可能很像。這稱為色覺異常（常說的色盲、色弱），其中最常見的是不容易分辨紅色系和綠色系。和紅綠色覺異常有關的基因在 X 染色體上，所以男性比較常見。對歐洲裔族群的調查顯示，大約每 12 名男性中有 1 人、每 200 名女性中有 1 人；東亞的調查數字稍微低一些。所以地圖、圖表和標誌最好不要只靠顏色區分，也用形狀、文字或位置來區分。"
        ],
        [
          "h3",
          "常見的誤解"
        ],
        [
          "p",
          "人們很容易以為「眼睛只看得到紅、綠、藍三種顏色」，但三種視錐細胞各自都對很寬範圍的光有反應。三種訊號的比例可以一點一點地改變，所以我們能分辨出非常多的顏色。另外，顏色並不是塗在光上的東西，而是光作用在眼睛和大腦上的結果。我們能測量的是光的波長和亮度，把它叫作「黃色」的是眼睛和大腦。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>螢幕的顏色</strong>：手機和電視螢幕只靠改變紅、綠、藍光的亮度，就能顯示數不清的顏色。之所以做得到，是因為我們有三種視錐細胞。",
            "<strong>夜裡汽車的顏色</strong>：在沒有路燈的暗路上，很難看出停著的汽車是什麼顏色，因為這時是視桿細胞在工作。",
            "<strong>紅綠燈</strong>：每種顏色總是在同一個位置亮起，所以不容易分辨這些顏色的人也能靠位置看懂號誌。",
            "<strong>動物的眼睛</strong>：狗只有兩種視錐細胞，能分辨的顏色比人少；蜜蜂看得見人看不見的紫外線。同一朵花，在不同動物眼中看起來並不一樣。"
          ]
        ],
        [
          "h2",
          "遊戲裡的場景"
        ],
        [
          "p",
          "A Driven 開發的光線謎題遊戲 PRISM 裡沒有眼睛也沒有大腦，遊戲也不涉及色覺。不過，遊戲決定顏色的方式和這一頁的內容很像。遊戲裡每一束光的顏色，只取決於它含有紅、綠、藍三種成分中的哪幾種；只有照到水晶的紅、綠、藍成分組合和目標組合完全相同時，水晶才會亮。"
        ],
        [
          "p",
          "所以黃色水晶要同時收到紅光和綠光才會亮。用三種成分來描述顏色，和螢幕產生顏色的方式、和我們的三種視錐細胞，是相似的想法。你可以在遊戲第 4 章「混合」裡親自用到這條規則（請看<a href=\"/zh-Hant/learn/light-mixing/\">光的混合</a>），<a href=\"/zh-Hant/daily/\">每日謎題</a>裡有時也會出現需要混合顏色的關卡。"
        ]
      ],
      "check": [
        {
          "q": "視錐細胞和視桿細胞主要在什麼時候工作？哪一種負責分辨顏色？",
          "a": "視錐細胞主要在亮處工作，視桿細胞主要在暗處工作。分辨顏色的是有三種的視錐細胞。視桿細胞只有一種，分辨不出顏色。"
        },
        {
          "q": "盯著紅紙看 30 秒，然後看白紙。後像是什麼顏色？為什麼？",
          "a": "是青色（偏綠的藍色）的後像。對紅光反應最強的 L 視錐細胞疲勞了，反應變弱，所以看白光時，大腦收到的 M 和 S 訊號相對比較強，於是看到青色。"
        },
        {
          "q": "單一個視錐細胞能知道光是什麼顏色嗎？",
          "a": "不能。單一個視錐細胞只會回報自己受到多強的刺激。顏色是大腦比較三種視錐細胞的訊號後決定的。"
        },
        {
          "q": "為什麼在很暗的地方很難看出紙的顏色？",
          "a": "在暗處視錐細胞幾乎沒有反應，由視桿細胞工作。視桿細胞只有一種，沒有可以比較的訊號，只分辨得出亮和暗。"
        }
      ],
      "differs": [
        "遊戲裡沒有眼睛和大腦。水晶只是比較收到的光有哪些成分，並不是在「看」光。",
        "遊戲裡的光束，紅、綠、藍每種成分都只有「有」或「沒有」兩種情況。真實的視錐細胞對很寬範圍的光有強弱不同的反應，真實的光也有各種亮度。",
        "要點亮黃色水晶，遊戲需要紅和綠兩種成分都有。真實的眼睛看單一黃色波長的光，也會看到同樣的黃色，因為它會讓 M 和 L 一起反應。",
        "遊戲裡沒有黑暗，也沒有後像。這一頁所有的實驗都在遊戲之外進行。"
      ]
    },

    "th": {
      "title": "ดวงตามองเห็นสีได้อย่างไร",
      "seoTitle": "เรามองเห็นสีได้อย่างไร: เซลล์รูปกรวย เซลล์รูปแท่ง และภาพติดตา | PRISM",
      "subtitle": "ทดลองภาพติดตาและห้องมืด · เนื้อหาต่อยอด",
      "desc": "ดวงตามนุษย์แยกสีได้มากมายอย่างไร ลองทำการทดลองภาพติดตาและการทดลองในห้องมืด แล้วเรียนรู้ว่าเซลล์รูปกรวย 3 ชนิดและเซลล์รูปแท่งทำหน้าที่อะไร และภาวะบกพร่องในการมองเห็นสีคืออะไร",
      "definition": "เรามองเห็นสีได้เพราะสมองเปรียบเทียบว่าเซลล์รูปกรวย 3 ชนิดในจอตาตอบสนองต่อแสงแรงแค่ไหน ทั้งสามชนิดตอบสนองได้ดีที่สุดต่อความยาวคลื่นสั้น (ออกฟ้า) ความยาวคลื่นปานกลาง (ออกเขียว) และความยาวคลื่นยาว (ออกเหลืองถึงออกแดง) ส่วนเซลล์รูปแท่งซึ่งทำงานในที่แสงน้อยมีเพียงชนิดเดียว จึงแยกสีไม่ได้",
      "level": "ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น",
      "minutes": "20 นาที",
      "materials": "กระดาษสีแดง เขียว และน้ำเงิน อย่างละ 1 แผ่น (ตัดเป็นสี่เหลี่ยมจัตุรัสขนาดประมาณครึ่งฝ่ามือ) กระดาษสีเหลือง ขาว และเทาตัดเป็นสี่เหลี่ยมเพิ่มอีกสองสามแผ่นไว้ผสมในการทดลองที่ 2 กระดาษขาว 1 แผ่น ปากกาสีดำ ตัวจับเวลา (โทรศัพท์) และห้องที่ทำให้มืดได้ในตอนเย็น",
      "curriculum": "เราไม่พบตัวชี้วัดที่ว่าด้วยการมองเห็นสีของดวงตาโดยเฉพาะ จึงใช้หน้านี้เป็นกิจกรรมต่อยอดได้ ข้อมูลต่อไปนี้อ้างถึงหลักสูตรของเกาหลีใต้ หน้านี้เรียนต่อได้ดีหลังเรื่องการผสมแสงสีในวิทยาศาสตร์ระดับมัธยมศึกษาตอนต้นของเกาหลีใต้ ([9과10-03]) เนื้อหานี้อาจอยู่ในหลักสูตรของผู้อ่านต่างออกไป",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "h3",
          "1. ภาพติดตาสีตรงข้าม"
        ],
        [
          "ol",
          [
            "ใช้ปากกาสีดำจุดเล็ก ๆ ตรงกลางสี่เหลี่ยมสีแดง แล้ววางไว้ข้างกระดาษขาวในที่ที่มีแสงสว่างพอ",
            "อย่าขยับตา จ้องจุดนั้นนาน 30 วินาที",
            "จากนั้นเลื่อนสายตาไปที่จุดหนึ่งบนกระดาษขาวทันที แล้วมองประมาณ 10 วินาที จดสีของสี่เหลี่ยมที่ปรากฏขึ้น",
            "พักสายตาสักครู่ แล้วทำซ้ำกับสี่เหลี่ยมสีเขียวและสีน้ำเงิน"
          ]
        ],
        [
          "p",
          "โดยทั่วไปจะเห็นแบบนี้ หลังจากจ้องสีแดง จะมีสี่เหลี่ยมสีฟ้าไซแอน (ฟ้าอมเขียว) ลอยอยู่บนกระดาษขาวครู่หนึ่งแล้วค่อย ๆ จางไป หลังสีเขียวจะเป็นสีแมเจนตา (ชมพูอมม่วง) และหลังสีน้ำเงินจะเป็นสีออกเหลือง ภาพที่ยังเห็นค้างอยู่หลังจากละสายตาไปแล้วเช่นนี้เรียกว่า<strong>ภาพติดตา</strong>"
        ],
        [
          "h3",
          "2. สีที่หายไปในที่มืด"
        ],
        [
          "ol",
          [
            "ตอนเย็นให้ปิดไฟในห้อง เหลือแสงเพียงเล็กน้อยจากช่องประตูหรือหน้าต่าง ให้พอมองเห็นรูปร่างของสิ่งของได้แค่ลาง ๆ ถ้ายังเห็นสีชัดอยู่ ให้ทำห้องให้มืดลงอีก",
            "รอประมาณ 10 นาทีให้ตาปรับตัวกับความมืด",
            "นำกระดาษสีแดง เขียว และน้ำเงิน มาปนกับกระดาษแผ่นอื่นอีกสองสามแผ่น เช่น สีเหลือง ขาว และเทา แล้วหยิบขึ้นมาทีละแผ่นเพื่อทายสี จดไว้ด้วยว่าแผ่นไหนดูสว่างที่สุด",
            "เปิดไฟแล้วตรวจคำตอบ"
          ]
        ],
        [
          "p",
          "ถ้ามืดพอ จะเห็นรูปร่างของกระดาษแต่ละแผ่น แต่แยกสีได้ยาก และอาจดูเป็นสีเทา ๆ กระดาษสีแดงดูสว่างในตอนกลางวัน แต่ในที่มืด สีแดงมักดูมืดที่สุด ส่วนสีเขียวหรือสีน้ำเงินกลับดูสว่างกว่า"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: ห้ามใช้ดวงอาทิตย์หรือโคมไฟที่สว่างจ้าในการทดลองภาพติดตาเด็ดขาด การจ้องแสงแรงอาจทำให้ตาบาดเจ็บได้ ทำการทดลองในห้องมืดร่วมกับผู้ใหญ่ และเก็บของบนพื้นก่อนเพื่อไม่ให้ใครสะดุดล้ม"
        ],
        [
          "h2",
          "เกิดอะไรขึ้น"
        ],
        [
          "p",
          "<strong>จอตา</strong> (เรตินา) ซึ่งเป็นเยื่อบุด้านในที่ด้านหลังของลูกตา มีเซลล์ที่เปลี่ยนแสงเป็นสัญญาณอยู่ 2 แบบ คือ<strong>เซลล์รูปกรวย</strong>ซึ่งทำงานในที่สว่าง และ<strong>เซลล์รูปแท่ง</strong>ซึ่งทำงานในที่แสงน้อย เซลล์ที่แยกสีได้คือเซลล์รูปกรวย"
        ],
        [
          "p",
          "เซลล์รูปกรวยมี 3 ชนิด เซลล์รูปกรวย S ตอบสนองได้ดีที่สุดต่อแสงความยาวคลื่นสั้นทางด้านสีน้ำเงิน เซลล์รูปกรวย M ต่อความยาวคลื่นปานกลางแถวสีเขียว และเซลล์รูปกรวย L ต่อความยาวคลื่นยาวตั้งแต่ออกเหลืองถึงออกแดง (S, M และ L ย่อมาจากคำภาษาอังกฤษที่แปลว่า สั้น ปานกลาง และยาว) ไม่มีชนิดไหนตอบสนองต่อสีเดียว แต่ละชนิดตอบสนองต่อความยาวคลื่นช่วงกว้าง และช่วงเหล่านี้ซ้อนทับกันมาก โดยเฉพาะ M กับ L"
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-th.svg",
            "alt": "ภาพ: เซลล์รูปกรวยแต่ละชนิดจาก 3 ชนิดตอบสนองต่อแสงสีต่าง ๆ (ความยาวคลื่นต่าง ๆ) แรงแค่ไหน S ตอบสนองมากที่สุดทางด้านสีน้ำเงิน M ทางด้านสีเขียว ส่วน L ตอบสนองสูงสุดระหว่างสีเขียวกับสีเหลือง (ประมาณ 560 nm) และยังตอบสนองไปไกลถึงด้านสีแดง เส้นโค้งทั้งสามซ้อนทับกัน แสงสีเหลืองทำให้ M และ L ตอบสนองพร้อมกัน เส้นโค้งวาดแบบคร่าว ๆ โดยปรับให้จุดสูงสุดของแต่ละเส้นสูงเท่ากัน",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "เซลล์รูปกรวยเพียงเซลล์เดียวบอกไม่ได้ว่าแสงเป็นสีอะไร สิ่งเดียวที่มันส่งต่อคือมันถูกกระตุ้นแรงแค่ไหน สมองเป็นผู้ตัดสินสีโดยเปรียบเทียบสัญญาณจากทั้ง 3 ชนิด เช่น ถ้า L แรงที่สุด M อ่อนกว่ามาก และ S แทบไม่ตอบสนอง เราจะเห็นเป็นสีแดงหรือสีส้ม ดังนั้นแสงสองแบบที่ต่างกันจะดูเป็นสีเดียวกัน (อาจสว่างหรือมืดกว่า) ถ้าทำให้สัญญาณทั้งสามมีสัดส่วนเท่ากัน นี่คือเหตุผลที่แสงสีแดงกับสีเขียวผสมกันแล้วดูเป็นสีเหลือง (<a href=\"/th/learn/light-mixing/\">การผสมแสงสี</a>)"
        ],
        [
          "h3",
          "ทำไมจึงเกิดภาพติดตา"
        ],
        [
          "p",
          "พูดง่าย ๆ คือ ขณะที่จ้องสีแดง เซลล์รูปกรวย L ในบริเวณนั้นของจอตาจะล้าและตอบสนองอ่อนลง เมื่อหันไปมองกระดาษขาว แสงขาวกระตุ้นเซลล์ทั้ง 3 ชนิด แต่สัญญาณจาก L ออกมาอ่อน สมองได้รับสัญญาณ M และ S ที่แรงกว่าโดยเปรียบเทียบ จึงเห็นเป็นสีฟ้าไซแอน หลังสีเขียว เซลล์รูปกรวย M จะล้าจึงเห็นสีแมเจนตา และหลังสีน้ำเงิน เซลล์รูปกรวย S จะล้าจึงเห็นภาพติดตาสีออกเหลือง วิธีที่สมองประมวลสัญญาณก็มีส่วนด้วย แต่หลักใหญ่เป็นเช่นนี้"
        ],
        [
          "h3",
          "ทำไมสีจึงหายไปในที่มืด"
        ],
        [
          "p",
          "เมื่อแสงน้อยมาก เซลล์รูปกรวยแทบไม่ตอบสนอง และเซลล์รูปแท่งจะทำงานแทน เซลล์รูปแท่งมีเพียงชนิดเดียว จึงไม่มีสัญญาณให้เปรียบเทียบ เซลล์รูปแท่งบอกได้ว่าสว่างหรือมืด แต่บอกไม่ได้ว่าสีหนึ่งต่างจากอีกสีอย่างไร เซลล์รูปแท่งไวต่อแสงสีฟ้าอมเขียวมากที่สุดและตอบสนองต่อแสงสีแดงได้น้อย ในที่มืดกระดาษสีแดงจึงดูมืดที่สุด นี่เป็นเหตุผลที่ดอกไม้สีแดงดูมืดลงก่อนในตอนพลบค่ำด้วย"
        ],
        [
          "h3",
          "ภาวะบกพร่องในการมองเห็นสี"
        ],
        [
          "p",
          "ถ้าเซลล์รูปกรวยชนิดหนึ่งขาดไป หรือตอบสนองต่อช่วงแสงที่เลื่อนไปเล็กน้อย สองสีที่คนอื่นเห็นว่าต่างกันอาจดูคล้ายกัน เรียกว่าภาวะบกพร่องในการมองเห็นสี หรือที่มักเรียกว่าตาบอดสี แบบที่พบบ่อยที่สุดคือแยกสีกลุ่มแดงกับกลุ่มเขียวได้ยาก ยีนที่เกี่ยวกับภาวะบกพร่องในการมองเห็นสีแดงเขียวอยู่บนโครโมโซม X จึงพบในเพศชายมากกว่า การศึกษาในคนเชื้อสายยุโรปพบประมาณ 1 ใน 12 ของเพศชาย และ 1 ใน 200 ของเพศหญิง ส่วนการศึกษาในเอเชียตะวันออกพบตัวเลขต่ำกว่านั้นเล็กน้อย ด้วยเหตุนี้ แผนที่ แผนภูมิ และป้ายจึงใช้งานได้ดีที่สุดเมื่อแยกสิ่งต่าง ๆ ด้วยรูปร่าง ข้อความ หรือตำแหน่ง ไม่ใช่ด้วยสีอย่างเดียว"
        ],
        [
          "h3",
          "ความเข้าใจผิดที่พบบ่อย"
        ],
        [
          "p",
          "หลายคนคิดว่า “ตามองเห็นแค่สามสี คือ แดง เขียว และน้ำเงิน” แต่เซลล์รูปกรวยแต่ละชนิดตอบสนองต่อแสงช่วงกว้าง และเพราะสัดส่วนของสัญญาณทั้งสามเปลี่ยนไปได้ทีละเล็กละน้อย เราจึงแยกสีได้มากมายมหาศาล อีกเรื่องหนึ่งคือ สีไม่ได้ถูกระบายไว้บนแสง สีคือสิ่งที่แสงทำต่อดวงตาและสมอง สิ่งที่เราวัดได้จากแสงคือความยาวคลื่นและความสว่าง การเรียกมันว่า “สีเหลือง” เป็นงานของดวงตาและสมอง"
        ],
        [
          "h2",
          "ตัวอย่างในชีวิตประจำวัน"
        ],
        [
          "ul",
          [
            "<strong>สีบนหน้าจอ</strong>: หน้าจอโทรศัพท์และโทรทัศน์แสดงสีได้นับไม่ถ้วนเพียงแค่เปลี่ยนความสว่างของแสงสีแดง เขียว และน้ำเงิน วิธีนี้ได้ผลเพราะเรามีเซลล์รูปกรวย 3 ชนิด",
            "<strong>สีรถยนต์ตอนกลางคืน</strong>: บนถนนมืดที่ไม่มีไฟถนน จะบอกสีของรถที่จอดอยู่ได้ยาก เพราะเซลล์รูปแท่งกำลังทำงานอยู่",
            "<strong>สัญญาณไฟจราจร</strong>: ไฟแต่ละสีติดในตำแหน่งเดิมเสมอ คนที่แยกสีเหล่านี้ได้ยากจึงอ่านสัญญาณได้จากตำแหน่ง",
            "<strong>ดวงตาของสัตว์</strong>: สุนัขมีเซลล์รูปกรวย 2 ชนิดและแยกสีได้น้อยกว่าคน ส่วนผึ้งมองเห็นแสงอัลตราไวโอเลตซึ่งคนมองไม่เห็น ดอกไม้ดอกเดียวกันจึงดูต่างกันในสายตาของสัตว์แต่ละชนิด"
          ]
        ],
        [
          "h2",
          "ในเกม"
        ],
        [
          "p",
          "PRISM เกมปริศนาแสงของ A Driven ไม่มีดวงตาหรือสมองอยู่ในเกม และเกมไม่ได้พูดถึงการมองเห็นสี แต่วิธีที่เกมตัดสินสีก็คล้ายกับเนื้อหาในหน้านี้ ลำแสงทุกเส้นในเกมได้สีมาจากว่ามันมีส่วนประกอบใดบ้างในสามส่วน คือ แดง เขียว และน้ำเงิน เท่านั้น และคริสตัลจะติดก็ต่อเมื่อชุดของส่วนประกอบแดง เขียว และน้ำเงินที่มาถึงตรงกับชุดเป้าหมายพอดี"
        ],
        [
          "p",
          "ดังนั้นคริสตัลสีเหลืองจะติดเมื่อได้รับแสงสีแดงและแสงสีเขียวพร้อมกัน การอธิบายสีด้วยส่วนประกอบสามส่วนเป็นแนวคิดที่คล้ายกับวิธีที่หน้าจอสร้างสี และคล้ายกับเซลล์รูปกรวย 3 ชนิดของเรา คุณใช้กติกานี้ได้เองในบทที่ 4 “Mixing” (ผสมสี) ของเกม (ดู<a href=\"/th/learn/light-mixing/\">การผสมแสงสี</a>) และบางครั้ง<a href=\"/th/daily/\">ปริศนาประจำวัน</a>ก็มีกระดานที่ต้องผสมสีด้วย"
        ]
      ],
      "check": [
        {
          "q": "เซลล์รูปกรวยและเซลล์รูปแท่งทำงานเป็นหลักเมื่อไร และชนิดไหนที่แยกสีได้",
          "a": "เซลล์รูปกรวยทำงานเป็นหลักในที่สว่าง และเซลล์รูปแท่งทำงานในที่แสงน้อย เซลล์รูปกรวยซึ่งมี 3 ชนิดเป็นผู้แยกสี เซลล์รูปแท่งมีเพียงชนิดเดียวจึงแยกสีไม่ได้"
        },
        {
          "q": "ถ้าจ้องกระดาษสีแดง 30 วินาทีแล้วมองกระดาษขาว ภาพติดตาเป็นสีอะไร และเพราะอะไร",
          "a": "ภาพติดตาสีฟ้าไซแอน (ฟ้าอมเขียว) เพราะเซลล์รูปกรวย L ซึ่งตอบสนองต่อสีแดงได้ดีที่สุดล้าและตอบสนองอ่อนลง เมื่อมองแสงขาว สมองจึงได้รับสัญญาณ M และ S ที่แรงกว่าโดยเปรียบเทียบ และเห็นเป็นสีฟ้าไซแอน"
        },
        {
          "q": "เซลล์รูปกรวยเพียงเซลล์เดียวบอกได้ไหมว่าแสงเป็นสีอะไร",
          "a": "ไม่ได้ เซลล์รูปกรวยเซลล์เดียวบอกได้แค่ว่ามันถูกกระตุ้นแรงแค่ไหน สมองเป็นผู้ตัดสินสีโดยเปรียบเทียบสัญญาณจากเซลล์รูปกรวยทั้ง 3 ชนิด"
        },
        {
          "q": "ทำไมจึงบอกสีของกระดาษในที่มืดมากได้ยาก",
          "a": "ในที่มืด เซลล์รูปกรวยแทบไม่ตอบสนอง และเซลล์รูปแท่งทำงานแทน เซลล์รูปแท่งมีเพียงชนิดเดียว จึงไม่มีสัญญาณให้เปรียบเทียบ และบอกได้เพียงว่าสว่างหรือมืด"
        }
      ],
      "differs": [
        "ในเกมไม่มีดวงตาหรือสมอง คริสตัลเพียงเปรียบเทียบส่วนประกอบของแสงที่ได้รับ ไม่ได้ “มองเห็น” แสง",
        "ในเกม ลำแสงมีหรือไม่มีส่วนประกอบสีแดง เขียว หรือน้ำเงิน เท่านั้น เซลล์รูปกรวยจริงตอบสนองแรงไม่เท่ากันต่อแสงช่วงกว้าง และแสงจริงก็มีความสว่างได้หลายระดับ",
        "การทำให้คริสตัลสีเหลืองติดในเกมต้องมีทั้งส่วนประกอบสีแดงและสีเขียว ดวงตาจริงเห็นแสงความยาวคลื่นสีเหลืองเพียงอย่างเดียวเป็นสีเหลืองเดียวกัน เพราะแสงนั้นทำให้ M และ L ตอบสนองพร้อมกัน",
        "ในเกมไม่มีความมืดและไม่มีภาพติดตา การทดลองทั้งหมดในหน้านี้เกิดขึ้นนอกเกม"
      ]
    },

    "ru": {
      "title": "Как глаз видит цвет",
      "seoTitle": "Как мы видим цвет? Колбочки, палочки и послеобразы | PRISM",
      "subtitle": "Опыты с послеобразом и тёмной комнатой · дополнительный материал",
      "desc": "Как человеческий глаз различает так много цветов? Проведите опыт с послеобразом и опыт в тёмной комнате и узнайте, что делают три вида колбочек и палочки и что такое нарушение цветового зрения.",
      "definition": "Мы видим цвет, потому что мозг сравнивает, насколько сильно три вида колбочек в сетчатке реагируют на свет. Эти три вида лучше всего реагируют на короткие (синеватые), средние (зеленоватые) и длинные (от желтоватых до красноватых) волны. Палочки, которые работают при слабом свете, бывают только одного вида, поэтому не различают цвета.",
      "level": "от старших классов начальной школы до основной школы",
      "minutes": "20 минут",
      "materials": "По одному листу красной, зелёной и синей бумаги (нарежьте квадраты размером примерно в половину ладони), ещё несколько квадратиков жёлтой, белой и серой бумаги, чтобы подмешать их в опыте 2, один лист белой бумаги, чёрная ручка, таймер (телефон) и комната, которую вечером можно затемнить.",
      "curriculum": "Мы не нашли требований, посвящённых именно тому, как глаз видит цвет, поэтому материал можно использовать как дополнительное задание. Дальше речь о программе Южной Кореи: страница хорошо продолжает тему смешения цветного света в школьном курсе науки средней школы Южной Кореи ([9과10-03]). То, как эта тема стоит в вашей программе, может отличаться.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "h3",
          "1. Послеобраз противоположного цвета"
        ],
        [
          "ol",
          [
            "Нарисуйте чёрной ручкой маленькую точку в центре красного квадрата и положите его рядом с белым листом в хорошо освещённом месте.",
            "Не двигая глазами, смотрите на точку 30 секунд.",
            "Сразу переведите взгляд на одно место на белом листе и смотрите туда около 10 секунд. Запишите, какого цвета квадрат появился.",
            "Дайте глазам немного отдохнуть и повторите опыт с зелёным и синим квадратами."
          ]
        ],
        [
          "p",
          "Обычно получается так. После красного на белом листе ненадолго появляется голубой (cyan, зеленовато-синий) квадрат и постепенно исчезает. После зелёного он пурпурный (magenta, розово-фиолетовый), а после синего желтоватый. Изображение, которое остаётся видно после того, как вы отвели взгляд, называют <strong>послеобразом</strong>."
        ],
        [
          "h3",
          "2. Цвета, которые исчезают в темноте"
        ],
        [
          "ol",
          [
            "Вечером выключите свет в комнате и оставьте лишь немного света из щели под дверью или из окна, чтобы едва можно было различить очертания предметов. Если цвета всё ещё хорошо видны, сделайте темнее.",
            "Подождите около 10 минут, чтобы глаза привыкли к темноте.",
            "Перемешайте красный, зелёный и синий листы с несколькими другими, например жёлтым, белым и серым, затем берите их по одному и угадывайте цвет. Отметьте также, какой лист кажется самым светлым.",
            "Включите свет и проверьте ответы."
          ]
        ],
        [
          "p",
          "Если достаточно темно, форму каждого листа видно, но цвета различить трудно, и листы могут казаться сероватыми. Днём красная бумага выглядит яркой, но в темноте красный часто кажется самым тёмным, а зелёный или синий светлее."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: никогда не используйте солнце или яркую лампу для опыта с послеобразом. Если смотреть на сильный свет, можно повредить глаза. Опыт в тёмной комнате проводите вместе со взрослым и заранее уберите вещи с пола, чтобы никто не споткнулся."
        ],
        [
          "h2",
          "Что произошло"
        ],
        [
          "p",
          "В <strong>сетчатке</strong>, внутренней оболочке задней части глаза, есть два типа клеток, которые превращают свет в сигналы: <strong>колбочки</strong>, работающие при ярком свете, и <strong>палочки</strong>, работающие при слабом. Цвета различают именно колбочки."
        ],
        [
          "p",
          "Колбочки бывают трёх видов. S-колбочки лучше всего реагируют на коротковолновый свет ближе к синему краю, M-колбочки на средние длины волн около зелёного, а L-колбочки на длинные волны, от желтоватых до красноватых (S, M и L означают по-английски «короткий», «средний» и «длинный»). Ни одна из них не реагирует только на один цвет. Каждая реагирует на широкий диапазон длин волн, и эти диапазоны сильно перекрываются, особенно у M и L."
        ],
        [
          "img",
          {
            "src": "/img/learn/cone-sensitivity-ru.svg",
            "alt": "Рисунок: как сильно каждый из трёх видов колбочек реагирует на свет разных цветов (длин волн). S сильнее всего реагирует ближе к синему, M ближе к зелёному, а у L максимум между зелёным и жёлтым (около 560 нм), и L реагирует далеко в красную область; три кривые перекрываются. Жёлтый свет заставляет M и L реагировать вместе. Кривые нарисованы приблизительно, у каждой высота максимума одинаковая.",
            "w": 640,
            "h": 330
          }
        ],
        [
          "p",
          "Одна колбочка не может определить, какого цвета свет. Она сообщает только, насколько сильно её возбудили. Цвет определяет мозг, сравнивая сигналы от трёх видов. Например, если сигнал L самый сильный, M гораздо слабее, а S почти не реагирует, вы видите красный или оранжевый. Поэтому два разных вида света выглядят одного цвета (может быть, ярче или тусклее), если дают одинаковое соотношение трёх сигналов. Вот почему смесь красного и зелёного света выглядит жёлтой (<a href=\"/ru/learn/light-mixing/\">смешение цветного света</a>)."
        ],
        [
          "h3",
          "Почему возникают послеобразы"
        ],
        [
          "p",
          "Проще говоря, пока вы смотрите на красное, L-колбочки в этом месте сетчатки устают и реагируют слабее. Когда вы затем смотрите на белый лист, белый свет возбуждает все три вида, но сигнал L получается слабым. Мозг получает сравнительно сильные сигналы M и S и видит голубой. После зелёного устают M-колбочки, и появляется пурпурный, а после синего устают S-колбочки, и послеобраз получается желтоватым. Свою роль играет и то, как мозг обрабатывает сигналы, но главная идея такова."
        ],
        [
          "h3",
          "Почему в темноте исчезают цвета"
        ],
        [
          "p",
          "Когда свет очень слабый, колбочки почти не реагируют, и работу берут на себя палочки. Палочки бывают только одного вида, поэтому сравнивать нечего. Палочки отличают светлое от тёмного, но не один цвет от другого. Палочки сильнее всего чувствительны к сине-зелёному свету и плохо реагируют на красный, поэтому в темноте красная бумага кажется самой тёмной. По той же причине в сумерках красные цветы как будто темнеют первыми."
        ],
        [
          "h3",
          "Нарушение цветового зрения"
        ],
        [
          "p",
          "Если одного вида колбочек нет или он реагирует на немного сдвинутый диапазон, два цвета, которые другим людям кажутся разными, могут выглядеть похоже. Это называют нарушением цветового зрения, или дальтонизмом, и чаще всего встречается трудность с различением красных и зелёных оттенков. Гены, связанные с красно-зелёным нарушением, находятся в X-хромосоме, поэтому у мужчин оно встречается чаще. Исследования людей европейского происхождения дают примерно 1 из 12 мужчин и 1 из 200 женщин, а исследования в Восточной Азии дают несколько меньшие цифры. Поэтому карты, графики и знаки лучше всего работают, когда предметы различаются не только цветом, но и формой, надписью или положением."
        ],
        [
          "h3",
          "Частое заблуждение"
        ],
        [
          "p",
          "Легко подумать, что «глаз видит только три цвета: красный, зелёный и синий», но каждый из трёх видов колбочек реагирует на широкий диапазон света. Соотношение трёх сигналов может меняться понемногу, поэтому мы различаем огромное количество цветов. Кроме того, цвет не нарисован на свете. Это то, что свет делает с глазом и мозгом. Измерить в свете можно длину волны и яркость, а «жёлтым» его называют глаз и мозг."
        ],
        [
          "h2",
          "Примеры из жизни"
        ],
        [
          "ul",
          [
            "<strong>Цвета на экране</strong>: экраны телефонов и телевизоров показывают бесчисленные цвета, просто меняя яркость красного, зелёного и синего света. Это работает, потому что у нас три вида колбочек.",
            "<strong>Цвет машин ночью</strong>: на тёмной дороге без фонарей трудно понять, какого цвета припаркованные машины, потому что работают палочки.",
            "<strong>Светофор</strong>: каждый цвет всегда загорается на одном и том же месте, поэтому люди, которым трудно различать эти цвета, могут понять сигнал по положению.",
            "<strong>Глаза животных</strong>: у собак два вида колбочек, и они различают меньше цветов, чем люди, а пчёлы видят ультрафиолет, которого люди не видят. Один и тот же цветок выглядит по-разному для разных животных."
          ]
        ],
        [
          "h2",
          "В игре"
        ],
        [
          "p",
          "В световой головоломке PRISM от A Driven нет ни глаз, ни мозга, и игра не рассказывает о цветовом зрении. Но то, как она определяет цвета, похоже на содержание этой страницы. Каждый луч в игре получает цвет только от того, какие из трёх составляющих, красной, зелёной и синей, он содержит, а кристалл загорается, только если набор красной, зелёной и синей составляющих, дошедших до него, в точности совпадает с целевым набором."
        ],
        [
          "p",
          "Поэтому жёлтый кристалл загорается, когда получает красный и зелёный свет вместе. Описывать цвет тремя составляющими похоже на то, как цвет создают экраны, и на наши три вида колбочек. Это правило можно применить самому в главе 4 игры «Mixing» («Смешение») (см. <a href=\"/ru/learn/light-mixing/\">смешение цветного света</a>), а поля со смешением цветов иногда встречаются и в <a href=\"/ru/daily/\">головоломке дня</a>."
        ]
      ],
      "check": [
        {
          "q": "Когда в основном работают колбочки и палочки и какие из них различают цвета?",
          "a": "Колбочки работают в основном при ярком свете, а палочки при слабом. Цвета различают колбочки, которых три вида. Палочки бывают только одного вида и различать цвета не могут."
        },
        {
          "q": "Вы 30 секунд смотрите на красную бумагу, а потом на белую. Какого цвета будет послеобраз и почему?",
          "a": "Голубой (зеленовато-синий) послеобраз. L-колбочки, которые лучше всего реагируют на красный, устали и реагируют слабо, поэтому при взгляде на белый свет мозг получает сравнительно сильные сигналы M и S и видит голубой."
        },
        {
          "q": "Может ли одна колбочка определить, какого цвета свет?",
          "a": "Нет. Одна колбочка сообщает только, насколько сильно её возбудили. Цвет определяет мозг, сравнивая сигналы от трёх видов колбочек."
        },
        {
          "q": "Почему в очень тёмном месте трудно понять цвет бумаги?",
          "a": "В темноте колбочки почти не реагируют, и работают палочки. Палочки бывают только одного вида, поэтому сравнивать нечего, и они отличают только светлое от тёмного."
        }
      ],
      "differs": [
        "В игре нет глаз и мозга. Кристалл просто сравнивает составляющие полученного света и не «видит» его.",
        "В игре у луча красная, зелёная или синяя составляющая либо есть, либо нет. Настоящие колбочки реагируют с разной силой на широкий диапазон света, а настоящий свет бывает самой разной яркости.",
        "Чтобы зажечь жёлтый кристалл, игре нужны и красная, и зелёная составляющие. Настоящий глаз видит свет одной жёлтой длины волны тем же жёлтым, потому что такой свет заставляет M и L реагировать вместе.",
        "В игре нет темноты и послеобразов. Все опыты на этой странице проходят вне игры."
      ]
    },
  },
};
