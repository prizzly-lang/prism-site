/**
 * 개념 페이지 18 「일식과 월식」(`/learn/eclipses/`). 2026-12-25 작성.
 * ko·en을 쓰고 검수한 뒤 나머지 13개 언어를 더한다. 모든 언어의 블록 수와 순서는 같다.
 * 게임에 챕터가 없는 교과 개념이라 `chapter: null`이다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 태양 지름은 달의 약 400배, 거리도 약 400배라 하늘에서 크기가 비슷하다(둘 다 약 0.5도). 달이 멀면 금환일식.
 * - 달의 공전 궤도면은 지구 공전 궤도면에 약 5도 기울어 있어 신월·보름마다 식이 일어나지 않는다(NASA).
 * - 개기일식은 한곳에서 길어야 7분 30초쯤, 개기월식의 개기 부분은 길면 1시간 45분쯤.
 * - 개기월식의 붉은빛: 지구 대기를 스친 햇빛에서 파란빛은 흩어지고 남은 붉은빛이 대기에서 굴절해 본그림자 안으로 든다.
 * - 태양 관측용 안경 국제 규격은 ISO 12312-2.
 * - 그림 `img/learn/eclipses-*.svg`(tools/learn-diagrams.mjs 13번): 태양과 천체의 공통접선을 계산해 본그림자·반그림자를 그린다.
 *   크기와 거리는 실제 비율이 아니다.
 *
 * ## 교육과정 (교육부 고시 제2022-33호 별책 9 원문에서 2026-12-25 확인)
 * - [9과07-04] 달을 관측하여 달의 위상변화 원리를 이해하고, 일식과 월식을 설명할 수 있다. (중 「태양계」)
 * - NGSS MS-ESS1-1 (Earth-sun-moon system: lunar phases, eclipses, seasons)
 *
 * ## 다른 페이지와 겹치지 않게
 * - 그림자가 생기는 까닭과 손 그림자 실험은 straight-light에 있어 링크만 한다. 여기서는 동전으로 접시 가리기(겉보기 크기)와
 *   전등·공·내 머리 모형(식이 일어나는 자리와 매달 일어나지 않는 까닭)을 쓴다.
 *
 * ## 2026-12-25 검수 반영
 * - 개기월식의 개기 부분은 최대 약 107분이라 「1시간 45분쯤」. 맨눈 예외(개기일식의 완전히 가려진 동안)를 안전 문장과 표에 밝혔다.
 * - 오늘의 퍼즐에는 벽이 없는 날이 많아 「빛의 길 위에 무엇이 놓여 있는지」로 바꿨다. 도는 조각은 거울 등 일부뿐이다.
 */
export default {
  slug: 'eclipses',
  order: 18,
  chapter: null,
  date: '2026-12-25',
  updated: '2026-12-25',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant', 'th', 'es', 'fr', 'it', 'pt-BR', 'id', 'de', 'vi', 'tr', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '일식과 월식',
      seoTitle: '일식과 월식의 차이: 왜 생기고 왜 매달 일어나지 않을까 | PRISM',
      subtitle: '동전과 공으로 하는 모형 실험 · 교과 개념',
      desc: '일식은 달이 해를 가리는 일, 월식은 달이 지구 그림자에 들어가는 일입니다. 동전과 접시, 전등과 공으로 직접 만들어 보며 둘의 차이와 매달 일어나지 않는 까닭, 달이 붉어지는 까닭을 알아봅니다.',
      definition: '일식은 달이 태양과 지구 사이에 들어와 태양을 가리는 현상이고, 월식은 달이 지구의 그림자 속으로 들어가 어두워지는 현상입니다. 일식은 태양, 달, 지구의 차례로, 월식은 태양, 지구, 달의 차례로 거의 한 줄에 놓일 때 일어납니다.',
      level: '초등 고학년부터 중학생',
      minutes: '25분',
      materials: '동전 1개, 동전보다 지름이 10배쯤 큰 둥근 접시(동전이 2.4cm면 24cm쯤), 줄자, 접시를 세울 받침. 두 번째 실험에는 갓을 씌운 전등 1개, 지름 5~8cm의 흰 공(스타이로폼 공 따위) 1개, 공을 꽂거나 붙일 연필, 어두운 방.',
      curriculum: '중학교 과학 「태양계」에서 달의 위상 변화 원리와 일식, 월식을 배웁니다([9과07-04]). 미국 NGSS에서는 중학교 MS-ESS1-1이 태양, 지구, 달의 모형으로 달의 모양 변화와 식을 설명하게 합니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '첫 번째 실험에서는 작은 달이 어떻게 커다란 태양을 가릴 수 있는지, 두 번째 실험에서는 언제 일식이 되고 언제 월식이 되는지 알아봅니다. 두 실험 모두 진짜 태양은 쓰지 않습니다.'],
        ['h3', '1. 동전으로 접시 가리기'],
        ['ol', [
          '접시를 눈높이에 세우고 5m쯤 떨어져 섭니다. 접시가 태양, 동전이 달입니다.',
          '한쪽 눈을 감고, 동전을 뜬 눈에서 50cm쯤 앞에 들어 접시 앞에 겹쳐 봅니다. 접시가 얼마나 가려지는지 적습니다.',
          '동전을 눈 쪽으로 조금 당겨 보고, 이번에는 팔을 뻗어 조금 멀리 보내 봅니다. 접시의 가장자리가 어떻게 달라지는지 봅니다. 팔이 짧으면 동전은 그대로 두고 접시 쪽으로 한 걸음 다가섭니다.',
        ]],
        ['p', '50cm쯤에서 동전은 접시를 거의 꼭 맞게 가립니다. 접시는 동전보다 10배 크지만 10배 멀리 있어서 같은 크기로 보이기 때문입니다. 동전을 당기면 접시가 모두 숨고, 멀리 보내면 동전 둘레로 접시가 고리처럼 드러납니다.'],
        ['h3', '2. 전등과 공으로 일식과 월식 만들기'],
        ['ol', [
          '방을 어둡게 하고 전등을 눈높이에 켭니다. 2m쯤 떨어져 섭니다. 전등은 태양, 연필에 꽂은 공은 달, 내 머리는 지구입니다.',
          '전등 쪽을 보고 팔을 뻗어 공을 듭니다. 한쪽 눈을 감고 공으로 전등을 가려 봅니다. 전등이 다 가려지지 않으면 공을 눈 쪽으로 조금 당깁니다. 이것이 일식입니다.',
          '전등을 등지고 돌아서서, 공을 내 머리 그림자 속에 넣습니다. 공이 어두워집니다. 이것이 월식입니다.',
          '그 자리에서 공을 머리 그림자 위로 들어 올립니다. 공의 앞면이 다시 환해지는지 봅니다. 전등 쪽을 볼 때도 공을 전등보다 조금 높게 들어 전등이 가려지지 않는 자리를 찾아봅니다.',
        ]],
        ['p', '마지막 단계가 중요합니다. 공이 전등과 같은 쪽이나 반대쪽에 있어도, 조금만 높거나 낮으면 아무것도 가려지지 않습니다. 실제 달도 대개 이렇게 비켜 갑니다.'],
        ['note', '<strong>안전</strong>: 태양은 부분일식이나 금환일식 때에도 맨눈으로 보지 않습니다. 맨눈으로 볼 수 있는 때는 개기일식에서 태양이 완전히 가려진 짧은 동안뿐이고, 밝은 빛이 조금이라도 다시 나오기 전에 안경을 써야 하므로 반드시 잘 아는 어른과 함께 봅니다. 선글라스, 필름, 그을린 유리로는 눈을 지킬 수 없습니다. 국제 규격 ISO 12312-2에 맞는 태양 관측용 안경을 쓰고, 그 안경을 쓴 채로 망원경이나 쌍안경, 카메라를 들여다보지도 않습니다. 월식은 맨눈으로 보아도 안전합니다. 실험에서는 밝은 전구를 오래 바라보지 말고, 뜨거워진 전등을 만지지 않습니다.'],
        ['h2', '무슨 일이 일어났나'],
        ['p', '일식도 월식도 <a href="/learn/straight-light/">빛이 곧게 나아가서 생기는 그림자</a>입니다. 태양은 점이 아니라 커다란 광원이라, 달과 지구의 그림자에는 두 부분이 있습니다. 태양이 모두 가려지는 가운데의 짙은 부분이 <strong>본그림자</strong>, 태양의 일부만 가려지는 둘레의 옅은 부분이 <strong>반그림자</strong>입니다.'],
        ['img', { src: '/img/learn/eclipses-ko.svg', alt: '그림: 위쪽은 일식입니다. 왼쪽부터 태양, 달, 지구가 한 줄로 있습니다. 달의 짙은 본그림자는 점점 좁아져 지구의 아주 작은 곳에 닿고, 옅은 반그림자는 그 둘레의 더 넓은 곳에 닿습니다. 아래쪽은 월식입니다. 왼쪽부터 태양, 지구, 달이 한 줄로 있습니다. 지구 뒤로 뻗은 넓은 본그림자 속에 붉게 보이는 달이 통째로 들어가 있습니다. 크기와 거리는 실제 비율이 아닙니다.', w: 640, h: 430 }],
        ['h3', '작은 달이 어떻게 태양을 가릴까'],
        ['p', '태양의 지름은 달의 약 400배입니다. 그런데 지구에서 태양까지의 거리도 달까지의 거리의 약 400배입니다. 그래서 하늘에서 둘은 거의 같은 크기로 보입니다. 동전과 접시에서는 10배였던 것이 하늘에서는 400배인 셈입니다.'],
        ['p', '달과 지구 사이의 거리는 조금씩 달라집니다. 달이 가까울 때 태양을 다 가리면 <strong>개기일식</strong>, 달이 멀어 태양을 다 덮지 못하고 둘레가 고리처럼 남으면 <strong>금환일식</strong>입니다. 달이 태양의 한쪽만 가리면 <strong>부분일식</strong>입니다.'],
        ['h3', '왜 매달 일어나지 않을까'],
        ['p', '달은 한 달에 한 번쯤 태양 쪽(삭)과 그 반대쪽(보름)을 지납니다. 그런데 달이 지구를 도는 길은 지구가 태양을 도는 길에 견주어 약 5도 기울어 있습니다. 그래서 대개는 달이 태양의 위나 아래를 지나고, 보름달도 지구 그림자의 위나 아래로 비켜 갑니다. 두 길이 만나는 곳 가까이에서 삭이나 보름이 될 때만 식이 일어납니다.'],
        ['h3', '월식 때 달은 왜 붉을까'],
        ['p', '지구의 본그림자에 다 들어간 달은 사라지지 않고 어두운 붉은색으로 보일 때가 많습니다. 지구 둘레의 공기를 스쳐 지나는 햇빛에서 파란빛은 <a href="/learn/scattering/">흩어져</a> 빠지고, 남은 붉은빛이 공기에서 조금 <a href="/learn/refraction/">꺾여</a> 그림자 안쪽의 달까지 닿습니다. 그때 달에서 지구를 본다면 검은 지구 둘레에 노을빛 고리가 보일 것입니다.'],
        ['h3', '한눈에 견주기'],
        ['table', [
          ['견줄 것', '일식', '월식'],
          ['늘어선 차례', '태양, 달, 지구', '태양, 지구, 달'],
          ['달의 위치', '삭(달이 태양 쪽)', '보름(달이 태양 반대쪽)'],
          ['볼 수 있는 곳', '달 그림자가 지나는 곳. 개기일식은 좁은 띠에서만', '그때 달이 떠 있는 곳이면 어디서나'],
          ['다 가려지는 시간', '한곳에서 길어야 7분 30초쯤', '길면 1시간 45분쯤'],
          ['눈 보호', '태양 관측용 안경이 필요(완전히 가려진 동안만 예외)', '맨눈으로 보아도 안전'],
        ]],
        ['h3', '자주 하는 오해'],
        ['p', '「초승달이나 반달은 지구 그림자가 달을 가린 모습이다」라는 말은 맞지 않습니다. 달은 늘 태양을 향한 반쪽이 환하고, 그 환한 반쪽을 우리가 어느 쪽에서 보느냐에 따라 모양이 달라집니다. 지구 그림자가 달에 닿는 것은 월식 때뿐이고, 월식은 보름달일 때만 일어납니다.'],
        ['h2', '식에서 볼 수 있는 것들'],
        ['ul', [
          '<strong>나무 아래의 초승달 무늬</strong>: 부분일식 때는 나뭇잎 사이 작은 틈이 바늘구멍처럼 이지러진 태양의 모습을 땅에 비춥니다. 태양을 등지고 땅을 보면 되니 안전합니다.',
          '<strong>코로나</strong>: 개기일식으로 태양의 밝은 면이 다 가려지면, 평소에는 눈부셔서 못 보던 태양의 바깥 대기가 하얗게 드러납니다.',
          '<strong>둥근 지구의 증거</strong>: 월식 때 달에 드리운 지구 그림자의 가장자리는 언제나 둥급니다. 고대 그리스의 아리스토텔레스는 이것을 지구가 둥글다는 근거로 들었습니다.',
        ]],
        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 태양도 달도 없고, 일식이나 월식이 나오는 판도 없습니다. 다만 「무엇이 빛의 길 위에 있는가」를 따진다는 점은 닮았습니다. 게임의 벽은 빛의 길 위에 있을 때만 빛을 막습니다. 벽이 한 칸만 비켜나 있어도 빛은 그대로 지나갑니다. 달이 조금 비켜 지나가면 일식이 일어나지 않는 것과 같습니다. <a href="/daily/">오늘의 빛 퍼즐</a>에서 빛의 길 위에 무엇이 놓여 있는지 살펴보세요. 벽이 없는 날도 있습니다.'],
      ],
      check: [
        { q: '일식과 월식은 무엇이 다를까요?', a: '일식은 달이 태양과 지구 사이에 들어와 태양을 가리는 것이고, 월식은 지구가 태양과 달 사이에 있어 달이 지구 그림자에 들어가는 것입니다. 일식은 삭에, 월식은 보름에 일어납니다.' },
        { q: '달은 태양보다 훨씬 작은데 어떻게 태양을 다 가릴 수 있을까요?', a: '태양은 달보다 지름이 약 400배 크지만 약 400배 멀리 있어서, 하늘에서 거의 같은 크기로 보이기 때문입니다. 달이 조금 멀 때는 다 가리지 못해 고리가 남는 금환일식이 됩니다.' },
        { q: '일식과 월식은 왜 매달 일어나지 않을까요?', a: '달이 지구를 도는 길이 지구가 태양을 도는 길에 견주어 약 5도 기울어 있기 때문입니다. 대개는 달이 태양이나 지구 그림자의 위나 아래로 비켜 갑니다.' },
        { q: '개기월식 때 달은 왜 붉게 보일까요?', a: '지구 둘레의 공기를 지나는 햇빛에서 파란빛은 흩어지고, 남은 붉은빛이 공기에서 꺾여 지구 그림자 안의 달을 비추기 때문입니다.' },
      ],
      differs: [
        '게임의 광원은 굵기가 없는 빛 한 줄기를 내보내므로 본그림자와 반그림자의 구분이 없습니다. 실제 태양은 넓은 광원이라 일부만 가려지는 곳이 생깁니다.',
        '게임에서 벽에 막힌 빛은 거기서 완전히 끝납니다. 실제 월식에서는 공기를 지나며 꺾인 붉은빛이 그림자 안까지 조금 들어갑니다.',
        '게임의 조각은 자리를 옮기지 않습니다. 거울 같은 몇 가지만 제자리에서 돕니다. 실제 식은 달과 지구가 움직여 자리가 바뀌면서 시작되고 끝납니다.',
        '이 페이지의 그림과 실험은 크기와 거리를 실제 비율대로 하지 않았습니다. 지구가 지름 24cm 공이라면 달은 지름 6.5cm쯤이고 7m쯤 떨어져 있어야 합니다.',
      ],
    },
    en: {
      title: 'Solar and lunar eclipses',
      seoTitle: 'Solar vs Lunar Eclipse: What Causes Them and Why Not Every Month | PRISM',
      subtitle: 'Model eclipses with a coin and a ball · science concept',
      desc: 'In a solar eclipse the Moon covers the Sun; in a lunar eclipse the Moon enters Earth’s shadow. Model both with a coin, a plate, a lamp and a ball, and see why they do not happen every month and why the Moon turns red.',
      definition: 'A solar eclipse happens when the Moon passes between the Sun and Earth and covers the Sun, and a lunar eclipse happens when the Moon passes into Earth’s shadow and darkens. In a solar eclipse the order is Sun, Moon, Earth; in a lunar eclipse it is Sun, Earth, Moon, each time almost in a straight line.',
      level: 'Upper elementary through middle school',
      minutes: '25 minutes',
      materials: 'One coin, a round plate about 10 times as wide as the coin (for a 2.4 cm coin such as a US quarter, a plate about 24 cm or 9.5 in across), a tape measure and something to prop the plate up. For the second experiment: a lamp with a shade, a white ball 5 to 8 cm (2 to 3 in) across, such as a foam ball, a pencil to mount it on, and a dark room.',
      curriculum: 'NGSS MS-ESS1-1 asks middle school students to use a model of the Earth-Sun-Moon system to describe lunar phases, eclipses and seasons. In the Korean curriculum, eclipses are part of the middle school unit on the solar system.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'The first experiment shows how the little Moon can cover the huge Sun. The second shows when you get a solar eclipse and when you get a lunar one. Neither uses the real Sun.'],
        ['h3', '1. Cover a plate with a coin'],
        ['ol', [
          'Prop the plate up at eye level and stand about 5 m (16 ft) away. The plate is the Sun and the coin is the Moon.',
          'Close one eye. Hold the coin about 50 cm (20 in) in front of your open eye and line it up with the plate. Write down how much of the plate is hidden.',
          'Bring the coin a little closer to your eye, then stretch out your arm to move it a little farther away. Watch what happens at the edge of the plate. If your arm is too short, keep the coin where it is and take a step toward the plate.',
        ]],
        ['p', 'At about 50 cm the coin covers the plate almost exactly. The plate is 10 times as wide as the coin, but it is also 10 times as far away, so the two look the same size. Bring the coin closer and the whole plate hides; move it away and the plate shows as a ring around the coin.'],
        ['h3', '2. Make both eclipses with a lamp and a ball'],
        ['ol', [
          'Darken the room and switch on the lamp at eye level. Stand about 2 m (6 ft) away. The lamp is the Sun, the ball on the pencil is the Moon, and your head is Earth.',
          'Face the lamp and hold the ball out at arm’s length. Close one eye and cover the lamp with the ball. If the lamp is not fully covered, bring the ball a little closer to your eye. This is a solar eclipse.',
          'Turn your back to the lamp and put the ball into the shadow of your head. The ball goes dark. This is a lunar eclipse.',
          'Stay there and lift the ball above the shadow of your head. See whether the side facing you lights up again. Then face the lamp once more, hold the ball a little higher than the lamp and find a position where the lamp is not covered.',
        ]],
        ['p', 'The last step is the important one. Even when the ball is on the lamp’s side or directly opposite, being a little too high or too low means that nothing is covered. The real Moon usually passes by in just this way.'],
        ['note', '<strong>Safety</strong>: never look at the Sun with bare eyes, not even during a partial or annular eclipse. The only exception is the short time in a total eclipse when the Sun is completely covered. Your glasses must be back on before any bright sunlight returns, so watch only with an adult who knows when it is safe. Sunglasses, film and smoked glass do not protect your eyes. Use solar viewing glasses that meet the international standard ISO 12312-2, and never look through a telescope, binoculars or a camera while wearing them. A lunar eclipse is safe to watch with bare eyes. In the experiment, do not stare at a bright bulb or touch a hot lamp.'],
        ['h2', 'What happened'],
        ['p', 'Both kinds of eclipse are <a href="/en/learn/straight-light/">shadows, made because light travels in straight lines</a>. The Sun is not a point but a large light source, so the shadows of the Moon and Earth have two parts. The dark middle, where the whole Sun is hidden, is the <strong>umbra</strong>. The paler part around it, where only some of the Sun is hidden, is the <strong>penumbra</strong>.'],
        ['img', { src: '/img/learn/eclipses-en.svg', alt: 'Diagram: at the top, a solar eclipse. From left to right, the Sun, the Moon and Earth are in a line. The Moon’s dark umbra narrows until it touches a very small part of Earth, and the paler penumbra falls on a wider area around it. At the bottom, a lunar eclipse. From left to right, the Sun, Earth and the Moon are in a line. The Moon, which looks red, is completely inside the wide umbra that stretches out behind Earth. Sizes and distances are not to scale.', w: 640, h: 430 }],
        ['h3', 'How can the small Moon cover the Sun?'],
        ['p', 'The Sun is about 400 times as wide as the Moon, but it is also about 400 times as far from us. In the sky the two look almost the same size. What was 10 times for the coin and the plate is 400 times for the Moon and the Sun.'],
        ['p', 'The distance between the Moon and Earth changes a little. When the Moon is near enough to hide the whole Sun, we see a <strong>total solar eclipse</strong>. When it is too far away to cover the Sun and a bright ring is left around it, the eclipse is <strong>annular</strong>. When the Moon covers only one side of the Sun, the eclipse is <strong>partial</strong>.'],
        ['h3', 'Why is there no eclipse every month?'],
        ['p', 'About once a month the Moon passes the Sun’s side of the sky (new moon), and about once a month it passes the opposite side (full moon). But the Moon’s path around Earth is tilted by about 5 degrees compared with Earth’s path around the Sun. In most months the new moon passes above or below the Sun, and the full moon passes above or below Earth’s shadow. An eclipse happens only when a new or full moon comes close to where the two paths cross.'],
        ['h3', 'Why does the Moon turn red in a lunar eclipse?'],
        ['p', 'A Moon that is completely inside Earth’s umbra often does not vanish but glows a dim red. As sunlight skims through the air around the edge of Earth, blue light is <a href="/en/learn/scattering/">scattered</a> away. The red light that is left is <a href="/en/learn/refraction/">bent</a> slightly by the air and reaches the Moon inside the shadow. If you stood on the Moon at that moment, you would see a sunset-colored ring around a black Earth.'],
        ['h3', 'Side by side'],
        ['table', [
          ['Compare', 'Solar eclipse', 'Lunar eclipse'],
          ['Order in line', 'Sun, Moon, Earth', 'Sun, Earth, Moon'],
          ['Position of the Moon', 'New moon (on the Sun’s side)', 'Full moon (opposite the Sun)'],
          ['Where you can see it', 'Where the Moon’s shadow passes; a total eclipse only in a narrow strip', 'Anywhere the Moon is up at the time'],
          ['How long it is total', 'About 7.5 minutes at most in one place', 'Up to about 1 hour 45 minutes'],
          ['Eye protection', 'Solar viewing glasses needed, except while the Sun is completely covered', 'Safe with bare eyes'],
        ]],
        ['h3', 'A common mix-up'],
        ['p', 'It is not true that a crescent or half moon is Earth’s shadow covering part of the Moon. The half of the Moon that faces the Sun is always lit, and the shape we see depends on the side from which we view that lit half. Earth’s shadow falls on the Moon only during a lunar eclipse, and that happens only at full moon.'],
        ['h2', 'What an eclipse can show you'],
        ['ul', [
          '<strong>Crescents under a tree</strong>: during a partial solar eclipse, small gaps between leaves act like pinholes and cast pictures of the bitten Sun on the ground. You look at the ground with the Sun behind you, so it is safe.',
          '<strong>The corona</strong>: when a total eclipse hides the bright face of the Sun, its outer atmosphere, normally lost in the glare, shows as a white glow.',
          '<strong>Evidence of a round Earth</strong>: the edge of Earth’s shadow on the Moon is always curved. In ancient Greece, Aristotle gave this as a reason to think that Earth is round.',
        ]],
        ['h2', 'A scene in the game'],
        ['p', 'The light puzzle PRISM by A Driven has no Sun or Moon, and no board with an eclipse. What it shares is the question of what lies in the path of the light. A wall in the game stops a beam only when it is on that beam’s path. If the wall is just one square to the side, the light goes straight past, much as there is no solar eclipse when the Moon passes a little to one side of the Sun. In <a href="/en/daily/">today’s light puzzles</a>, look for what lies in the path of each beam. Some days have no walls.'],
      ],
      check: [
        { q: 'What is the difference between a solar and a lunar eclipse?', a: 'In a solar eclipse the Moon is between the Sun and Earth and covers the Sun. In a lunar eclipse Earth is between the Sun and the Moon, and the Moon enters Earth’s shadow. A solar eclipse happens at new moon and a lunar eclipse at full moon.' },
        { q: 'The Moon is much smaller than the Sun. How can it cover the whole Sun?', a: 'The Sun is about 400 times as wide as the Moon but also about 400 times as far away, so they look almost the same size in the sky. When the Moon is a little farther from us, it cannot cover the whole Sun and a ring is left: an annular eclipse.' },
        { q: 'Why do eclipses not happen every month?', a: 'The Moon’s path around Earth is tilted by about 5 degrees compared with Earth’s path around the Sun. In most months the Moon passes above or below the Sun, or above or below Earth’s shadow.' },
        { q: 'Why does the Moon look red during a total lunar eclipse?', a: 'As sunlight passes through the air around Earth, blue light is scattered away. The red light that is left is bent by the air into Earth’s shadow and lights the Moon.' },
      ],
      differs: [
        'A light source in the game sends out a single line of light with no width, so there is no umbra or penumbra. The real Sun is a wide light source, so there are places where only part of it is hidden.',
        'In the game, light that meets a wall ends there completely. In a real lunar eclipse, some red light bent by the air gets into the shadow.',
        'Pieces in the game never change squares; only some, such as mirrors, turn in place. A real eclipse begins and ends because the Moon and Earth move.',
        'The diagram and experiments on this page do not keep the real sizes and distances. If Earth were a ball 24 cm (9.5 in) across, the Moon would be about 6.5 cm (2.6 in) across and about 7 m (23 ft) away.',
      ],
    },
    'ja': {
      "title": "日食と月食",
      "seoTitle": "日食と月食のちがい：なぜ起こり、なぜ毎月は起こらないの？ | PRISM",
      "subtitle": "硬貨とボールで作る日食と月食 · 教科の概念",
      "desc": "日食は月が太陽をかくす現象、月食は月が地球のかげに入る現象です。硬貨と皿、電灯とボールで両方を再現し、毎月は起こらないわけと、月が赤くなるわけをたしかめます。",
      "definition": "日食は、月が太陽と地球のあいだに入って太陽をかくす現象で、月食は、月が地球のかげの中に入って暗くなる現象です。日食では太陽、月、地球の順に、月食では太陽、地球、月の順に、ほぼ一直線にならびます。",
      "level": "小学校高学年〜中学生",
      "minutes": "25分",
      "materials": "硬貨1枚、直径が硬貨の10倍くらいの丸い皿（10円玉のように直径2.4cmくらいの硬貨なら、24cmくらいの皿）、巻き尺、皿を立てる支え。2つ目の実験には、かさのついた電灯1つ、直径5〜8cmの白いボール（発泡スチロールの球など）1個、ボールをさすえんぴつ、暗くできる部屋。",
      "curriculum": "アメリカのNGSSでは、中学校のMS-ESS1-1で、地球・太陽・月のモデルを使って月の満ち欠け、日食と月食、季節を説明します。韓国の教育課程では、中学校の太陽系の単元で日食と月食を学びます。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "1つ目の実験では、小さな月がどうして大きな太陽をかくせるのかを調べます。2つ目の実験では、どんなときに日食になり、どんなときに月食になるのかを調べます。どちらの実験でも、本物の太陽は使いません。"
        ],
        [
          "h3",
          "1. 硬貨で皿をかくす"
        ],
        [
          "ol",
          [
            "皿を目の高さに立て、5mくらいはなれて立ちます。皿が太陽、硬貨が月です。",
            "片目を閉じます。開いている目の前50cmくらいのところに硬貨を持ち、皿に重ねます。皿がどのくらいかくれるかを書きとめます。",
            "硬貨を少し目に近づけ、次に腕をのばして少し遠ざけます。皿のふちの見え方がどう変わるかを見ます。腕の長さが足りないときは、硬貨の位置はそのままで、皿のほうへ1歩近づきます。"
          ]
        ],
        [
          "p",
          "50cmくらいのところで、硬貨は皿をほぼぴったりかくします。皿の直径は硬貨の10倍ですが、距離も10倍遠いので、同じ大きさに見えるのです。硬貨を近づけると皿は全部かくれ、遠ざけると硬貨のまわりに皿が輪のように見えます。"
        ],
        [
          "h3",
          "2. 電灯とボールで日食と月食を作る"
        ],
        [
          "ol",
          [
            "部屋を暗くして、目の高さに置いた電灯をつけます。2mくらいはなれて立ちます。電灯が太陽、えんぴつにさしたボールが月、自分の頭が地球です。",
            "電灯のほうを向き、腕をのばしてボールを持ちます。片目を閉じて、ボールで電灯をかくします。電灯が全部かくれないときは、ボールを少し目に近づけます。これが日食です。",
            "電灯に背を向けて、ボールを自分の頭のかげの中に入れます。ボールが暗くなります。これが月食です。",
            "そのままの場所で、ボールを頭のかげより上に持ち上げます。自分のほうを向いた面がまた明るくなるかを見ます。次にもう一度電灯のほうを向き、ボールを電灯より少し高く持って、電灯がかくれない位置をさがします。"
          ]
        ],
        [
          "p",
          "大事なのは最後の手順です。ボールが電灯と同じ側や正反対の側にあっても、少し高すぎたり低すぎたりすると、何もかくれません。本物の月も、たいていはこのように少しずれて通りすぎます。"
        ],
        [
          "note",
          "<strong>安全</strong>：太陽をぜったいに肉眼で見てはいけません。部分日食や金環日食のあいだも同じです。ただ1つの例外は、皆既日食で太陽が完全にかくれている短い時間だけです。まぶしい太陽の光がもどる前に、かならずめがねをかけ直していなければならないので、いつなら安全かを知っている大人といっしょのときだけ観察してください。サングラス、フィルム、すすをつけたガラスでは目を守れません。国際規格ISO 12312-2に合った太陽観察用のめがね（日食グラス）を使い、それをかけたまま望遠鏡や双眼鏡、カメラをのぞくこともぜったいにしないでください。月食は肉眼で見ても安全です。実験では、明るい電球を見つめたり、熱くなった電灯にさわったりしません。"
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "日食も月食も、<a href=\"/ja/learn/straight-light/\">光がまっすぐ進むためにできるかげ</a>です。太陽は点ではなく大きな光源なので、月や地球のかげには2つの部分があります。太陽が全部かくれる、まん中のこいかげが<strong>本影</strong>です。太陽の一部だけがかくれる、そのまわりのうすいかげが<strong>半影</strong>です。"
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-ja.svg",
            "alt": "図：上は日食です。左から太陽、月、地球が一列にならんでいます。月のこい本影はしだいに細くなって地球のごくせまい部分にとどき、うすい半影はそのまわりのもっと広い部分に落ちています。下は月食です。左から太陽、地球、月が一列にならんでいます。地球の後ろにのびる広い本影の中に、赤く見える月がすっぽり入っています。大きさと距離は実際の比率ではありません。",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "小さな月がどうして太陽をかくせるの？"
        ],
        [
          "p",
          "太陽の直径は月の約400倍ですが、地球からの距離も月の約400倍です。そのため、空ではどちらもほとんど同じ大きさに見えます。硬貨と皿では10倍だったものが、月と太陽では400倍になっているのです。"
        ],
        [
          "p",
          "月と地球の距離は少しずつ変わります。月が近くて太陽を全部かくすと<strong>皆既日食</strong>になります。月が遠くて太陽をかくしきれず、まわりに明るい輪が残ると<strong>金環日食</strong>です。月が太陽の片側だけをかくすと<strong>部分日食</strong>です。"
        ],
        [
          "h3",
          "どうして毎月は起こらないの？"
        ],
        [
          "p",
          "月は、およそ1か月に1回太陽と同じ側を通り（新月）、およそ1か月に1回その反対側を通ります（満月）。ところが、月が地球を回る道すじは、地球が太陽を回る道すじに対して約5度かたむいています。そのため、ほとんどの場合、新月は太陽の上か下を、満月は地球のかげの上か下を通りすぎます。2つの道すじが交わるところの近くで新月や満月になったときだけ、日食や月食が起こります。"
        ],
        [
          "h3",
          "月食のとき、月はなぜ赤くなるの？"
        ],
        [
          "p",
          "地球の本影にすっかり入った月は、見えなくなるのではなく、暗い赤色に見えることがよくあります。太陽の光が地球のふちの空気をかすめて通るとき、青い光は<a href=\"/ja/learn/scattering/\">散乱</a>されてぬけていきます。残った赤い光は空気で少し<a href=\"/ja/learn/refraction/\">屈折</a>し、かげの中の月までとどきます。そのとき月に立って地球を見たら、黒い地球のまわりに夕焼け色の輪が見えるでしょう。"
        ],
        [
          "h3",
          "ならべてくらべる"
        ],
        [
          "table",
          [
            [
              "くらべること",
              "日食",
              "月食"
            ],
            [
              "ならぶ順",
              "太陽、月、地球",
              "太陽、地球、月"
            ],
            [
              "月の位置",
              "新月（太陽と同じ側）",
              "満月（太陽の反対側）"
            ],
            [
              "見える場所",
              "月のかげが通るところ。皆既日食はせまい帯の中だけ",
              "そのとき月が空に出ているところならどこでも"
            ],
            [
              "全部かくれている時間",
              "1つの場所で長くても約7分30秒",
              "長いときで約1時間45分"
            ],
            [
              "目の保護",
              "太陽観察用のめがねが必要（太陽が完全にかくれているあいだをのぞく）",
              "肉眼で見ても安全"
            ]
          ]
        ],
        [
          "h3",
          "よくあるかんちがい"
        ],
        [
          "p",
          "三日月や半月は地球のかげが月の一部をかくしたもの、というのは正しくありません。月はいつも太陽のほうを向いた半分が明るく、その明るい半分を私たちがどの方向から見るかで、見える形が変わります。地球のかげが月に落ちるのは月食のときだけで、月食は満月のときにしか起こりません。"
        ],
        [
          "h2",
          "日食や月食で見られるもの"
        ],
        [
          "ul",
          [
            "<strong>木の下の三日月もよう</strong>：部分日食のあいだ、木の葉のあいだの小さなすきまがピンホールのはたらきをして、欠けた太陽の形を地面にうつします。太陽に背を向けて地面を見るので安全です。",
            "<strong>コロナ</strong>：皆既日食で太陽の明るい面がかくれると、ふだんはまぶしさにまぎれて見えない太陽の外側の大気が、白くかがやいて見えます。",
            "<strong>地球が丸い証拠</strong>：月にうつる地球のかげのふちは、いつも丸くカーブしています。古代ギリシャのアリストテレスは、これを地球が丸いと考える理由の1つにあげました。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMには、太陽も月も、日食や月食が出てくる盤面もありません。似ているのは、「光の通り道に何があるか」を考えるところです。ゲームのかべは、光の通り道の上にあるときだけ光を止めます。かべが1マス横にずれているだけで、光はそのまま通りすぎます。月が太陽から少しずれて通ると日食にならないのと似ています。<a href=\"/ja/daily/\">今日の光のパズル</a>で、それぞれの光の通り道に何があるか探してみてください。かべが出てこない日もあります。"
        ]
      ],
      "check": [
        {
          "q": "日食と月食は何がちがうのでしょう？",
          "a": "日食は、月が太陽と地球のあいだに入って太陽をかくす現象です。月食は、地球が太陽と月のあいだにあり、月が地球のかげに入る現象です。日食は新月のとき、月食は満月のときに起こります。"
        },
        {
          "q": "月は太陽よりずっと小さいのに、どうして太陽を全部かくせるのでしょう？",
          "a": "太陽の直径は月の約400倍ですが、距離も約400倍遠いので、空ではほとんど同じ大きさに見えるからです。月が少し遠いときは太陽をかくしきれず、輪が残る金環日食になります。"
        },
        {
          "q": "日食や月食は、なぜ毎月起こらないのでしょう？",
          "a": "月が地球を回る道すじが、地球が太陽を回る道すじに対して約5度かたむいているからです。ほとんどの場合、月は太陽の上か下、または地球のかげの上か下を通りすぎます。"
        },
        {
          "q": "皆既月食のとき、月はなぜ赤く見えるのでしょう？",
          "a": "太陽の光が地球のまわりの空気を通るとき、青い光は散乱されてぬけていきます。残った赤い光が空気で屈折して地球のかげの中に入り、月を照らすからです。"
        }
      ],
      "differs": [
        "ゲームの光源は太さのない1本の光を出すので、本影と半影の区別がありません。本物の太陽は広がりのある光源なので、太陽の一部だけがかくれて見える場所ができます。",
        "ゲームでは、かべに当たった光はそこで完全に終わります。本物の月食では、空気で屈折した赤い光が少しかげの中に入ります。",
        "ゲームのピースはマスを移動しません。鏡など一部のピースが、その場で回るだけです。本物の日食や月食は、月と地球が動くことで始まり、終わります。",
        "このページの図と実験は、実際の大きさと距離の比率どおりではありません。地球を直径24cmのボールとすると、月は直径約6.5cmで、約7mはなれたところにあることになります。"
      ]
    },
    'zh-Hans': {
      "title": "日食和月食",
      "seoTitle": "日食和月食的区别：它们怎样形成，为什么不是每个月都有 | PRISM",
      "subtitle": "硬币和小球模拟实验 · 课本概念",
      "desc": "日食是月球挡住太阳，月食是月球进入地球的影子。用硬币和盘子、台灯和小球亲手模拟，弄清两者的区别、为什么不是每个月都发生，以及月亮为什么会变红。",
      "definition": "日食是月球运行到太阳和地球之间、挡住太阳的现象；月食是月球进入地球的影子而变暗的现象。发生日食时，三者的顺序是太阳、月球、地球；发生月食时，顺序是太阳、地球、月球。两种情况下，三者都几乎排成一条直线。",
      "level": "小学高年级到初中",
      "minutes": "25 分钟",
      "materials": "硬币 1 枚，直径约为硬币 10 倍的圆盘子 1 个（硬币直径 2.4 cm 左右时，盘子直径约 24 cm），卷尺，能把盘子立起来的支架。第二个实验需要：带灯罩的台灯 1 盏，直径 5 到 8 cm 的白色小球 1 个（如泡沫球），用来插住小球的铅笔，一个能变暗的房间。",
      "curriculum": "美国 NGSS 的初中标准 MS-ESS1-1 要求学生用地球、太阳和月球的模型说明月相、日食和月食以及四季。在韩国的课程中，日食和月食属于初中的太阳系单元。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "第一个实验看小小的月球怎么能挡住巨大的太阳，第二个实验看什么时候发生日食、什么时候发生月食。两个实验都不用真正的太阳。"
        ],
        [
          "h3",
          "1. 用硬币挡住盘子"
        ],
        [
          "ol",
          [
            "把盘子立在和眼睛一样高的地方，站到约 5 m 远处。盘子是太阳，硬币是月球。",
            "闭上一只眼睛，把硬币举到睁着的那只眼睛前方约 50 cm 处，和盘子对齐。记下盘子被挡住了多少。",
            "把硬币向眼睛移近一点，再伸直手臂把它移远一点。看盘子的边缘有什么变化。如果手臂不够长，就让硬币留在原处，自己朝盘子走近一步。"
          ]
        ],
        [
          "p",
          "在约 50 cm 处，硬币差不多正好把盘子挡住。盘子的直径是硬币的 10 倍，但距离也是硬币的 10 倍，所以两者看起来一样大。把硬币移近，整个盘子都被挡住；把硬币移远，盘子就在硬币周围露出一圈。"
        ],
        [
          "h3",
          "2. 用台灯和小球模拟日食和月食"
        ],
        [
          "ol",
          [
            "把房间调暗，打开放在和眼睛一样高处的台灯，站到约 2 m 远处。台灯是太阳，插在铅笔上的小球是月球，你的头是地球。",
            "面向台灯，伸直手臂举起小球。闭上一只眼睛，用小球挡住台灯。如果台灯没有被完全挡住，就把小球向眼睛移近一点。这就是日食。",
            "转过身背对台灯，把小球放进自己头部的影子里。小球变暗了。这就是月食。",
            "站在原地，把小球举到头部影子的上方，看小球朝着你的一面是不是又亮了。然后再次面向台灯，把小球举得比台灯稍高一点，找到台灯不会被挡住的位置。"
          ]
        ],
        [
          "p",
          "最后一步很关键。即使小球在台灯那一侧，或者在正对面的一侧，只要稍微偏高或偏低，就什么也挡不住。真正的月球通常也是这样错开过去的。"
        ],
        [
          "note",
          "<strong>安全</strong>：绝对不要用肉眼直视太阳，日偏食和日环食时也不行。唯一的例外，是日全食中太阳被完全挡住的那一小段时间。在刺眼的阳光重新出现之前，必须已经重新戴好眼镜，所以只能和知道什么时候安全的大人一起观看。太阳镜、胶片和熏黑的玻璃都不能保护眼睛。要使用符合国际标准 ISO 12312-2 的太阳观测眼镜，而且绝对不要戴着它用望远镜、双筒望远镜或相机去看太阳。月食用肉眼看是安全的。做实验时，不要盯着明亮的灯泡看，也不要触摸发烫的台灯。"
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "日食和月食都是<a href=\"/zh-Hans/learn/straight-light/\">光沿直线传播而形成的影子</a>。太阳不是一个点，而是一个很大的光源，所以月球和地球的影子都有两部分。中间较暗、太阳被完全挡住的部分是<strong>本影</strong>；周围较淡、太阳只被挡住一部分的部分是<strong>半影</strong>。"
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-zh-Hans.svg",
            "alt": "图：上方是日食。从左到右，太阳、月球、地球排成一条直线。月球浓黑的本影越来越窄，落在地球上很小的一块地方；较淡的半影落在它周围更大的范围。下方是月食。从左到右，太阳、地球、月球排成一条直线。看起来发红的月球，整个处在地球背后宽大的本影里。大小和距离不是实际比例。",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "小小的月球怎么能挡住太阳？"
        ],
        [
          "p",
          "太阳的直径约是月球的 400 倍，但它到我们的距离也约是月球的 400 倍，所以在天空中两者看起来几乎一样大。硬币和盘子相差 10 倍，月球和太阳相差 400 倍，道理是一样的。"
        ],
        [
          "p",
          "月球和地球之间的距离会有一些变化。月球离得够近、把太阳全部挡住时，我们看到<strong>日全食</strong>。月球离得较远、挡不住整个太阳，周围留下一圈亮环时，就是<strong>日环食</strong>。月球只挡住太阳的一侧时，就是<strong>日偏食</strong>。"
        ],
        [
          "h3",
          "为什么不是每个月都有？"
        ],
        [
          "p",
          "月球大约每个月一次经过太阳所在的一侧（新月），也大约每个月一次经过相反的一侧（满月）。但是，月球绕地球的轨道相对于地球绕太阳的轨道倾斜了约 5 度。在大多数月份，新月时月球从太阳的上方或下方经过，满月时月球从地球影子的上方或下方经过。只有新月或满月出现在两条轨道相交处附近时，才会发生日食或月食。"
        ],
        [
          "h3",
          "月食时月亮为什么会变红？"
        ],
        [
          "p",
          "完全进入地球本影的月球往往不会消失，而是呈现暗红色。阳光擦过地球边缘的大气时，蓝光被<a href=\"/zh-Hans/learn/scattering/\">散射</a>掉了。剩下的红光在大气中稍稍<a href=\"/zh-Hans/learn/refraction/\">折射</a>，照到影子里的月球上。如果这时你站在月球上，会看到黑色的地球周围有一圈晚霞颜色的光环。"
        ],
        [
          "h3",
          "放在一起比较"
        ],
        [
          "table",
          [
            [
              "比较项目",
              "日食",
              "月食"
            ],
            [
              "排列顺序",
              "太阳、月球、地球",
              "太阳、地球、月球"
            ],
            [
              "月球的位置",
              "新月（在太阳一侧）",
              "满月（在太阳的相反一侧）"
            ],
            [
              "能看到的地方",
              "月球影子经过的地方；日全食只在一条狭窄的地带能看到",
              "当时月亮在天上的任何地方"
            ],
            [
              "全食持续时间",
              "同一地点最长约 7 分 30 秒",
              "最长约 1 小时 45 分钟"
            ],
            [
              "眼睛保护",
              "需要太阳观测眼镜，只有太阳被完全挡住的时候除外",
              "肉眼观看也安全"
            ]
          ]
        ],
        [
          "h3",
          "常见的误解"
        ],
        [
          "p",
          "有人以为月牙或半月是地球的影子遮住了月球的一部分，这是不对的。月球朝向太阳的那一半总是亮的，我们从哪个方向看这亮的一半，决定了看到的形状。只有月食时地球的影子才会落在月球上，而月食只发生在满月的时候。"
        ],
        [
          "h2",
          "日食和月食能让我们看到什么"
        ],
        [
          "ul",
          [
            "<strong>树下的月牙形光斑</strong>：日偏食时，树叶间的小缝隙像小孔一样，把缺了一块的太阳的像投在地面上。你是背对太阳看地面，所以很安全。",
            "<strong>日冕</strong>：日全食挡住太阳明亮的表面后，平时淹没在强光里的太阳外层大气就会显露出来，发出白色的光。",
            "<strong>地球是圆的证据</strong>：月食时，地球影子落在月球上的边缘总是弧形的。古希腊的亚里士多德把这一点当作地球是圆的理由之一。"
          ]
        ],
        [
          "h2",
          "游戏里的场景"
        ],
        [
          "p",
          "A Driven 的光线解谜游戏 PRISM 里没有太阳和月球，也没有出现日食或月食的关卡。相同的地方在于，都要看光的路线上有什么。游戏里的墙只有在光束的路线上时，才会挡住这束光。墙只要往旁边错开一格，光就会笔直地过去，就像月球从太阳旁边稍稍错开时不会发生日食一样。到<a href=\"/zh-Hans/daily/\">今日光线谜题</a>里找一找，每束光的路线上都有什么。有些日子的谜题里没有墙。"
        ]
      ],
      "check": [
        {
          "q": "日食和月食有什么区别？",
          "a": "日食时，月球在太阳和地球之间，挡住了太阳。月食时，地球在太阳和月球之间，月球进入地球的影子。日食发生在新月，月食发生在满月。"
        },
        {
          "q": "月球比太阳小得多，怎么能把整个太阳挡住？",
          "a": "太阳的直径约是月球的 400 倍，但距离也约是月球的 400 倍，所以在天空中两者看起来几乎一样大。月球离我们稍远时，挡不住整个太阳，会留下一圈亮环，这就是日环食。"
        },
        {
          "q": "日食和月食为什么不是每个月都发生？",
          "a": "因为月球绕地球的轨道相对于地球绕太阳的轨道倾斜了约 5 度。在大多数月份，月球从太阳的上方或下方，或者从地球影子的上方或下方经过。"
        },
        {
          "q": "月全食时，月亮为什么看起来是红色的？",
          "a": "阳光穿过地球周围的大气时，蓝光被散射掉了。剩下的红光在大气中折射，进入地球的影子，照亮了月球。"
        }
      ],
      "differs": [
        "游戏里的光源发出的是一条没有粗细的光线，所以没有本影和半影之分。真实的太阳是很大的光源，因此会有太阳只被挡住一部分的地方。",
        "在游戏里，光碰到墙就完全结束。在真实的月食中，有一些红光经过大气折射后会进入影子。",
        "游戏里的零件从不换格子，只有镜子等一部分零件会在原地转动。真实的日食和月食，是因为月球和地球在运动才开始和结束的。",
        "本页的图和实验没有按照真实的大小和距离比例。如果地球是直径 24 cm 的球，月球的直径就约是 6.5 cm，并且在约 7 m 之外。"
      ]
    },
    'zh-Hant': {
      "title": "日食和月食",
      "seoTitle": "日食和月食的差別：它們怎麼形成，為什麼不是每個月都有 | PRISM",
      "subtitle": "硬幣和小球模擬實驗 · 課本概念",
      "desc": "日食是月球擋住太陽，月食是月球進入地球的影子。用硬幣和盤子、檯燈和小球親手模擬，弄懂兩者的差別、為什麼不是每個月都發生，以及月亮為什麼會變紅。",
      "definition": "日食是月球運行到太陽和地球之間、擋住太陽的現象；月食是月球進入地球的影子而變暗的現象。發生日食時，三者的順序是太陽、月球、地球；發生月食時，順序是太陽、地球、月球。兩種情況下，三者都幾乎排成一直線。",
      "level": "國小高年級到國中",
      "minutes": "25 分鐘",
      "materials": "硬幣 1 枚，直徑約為硬幣 10 倍的圓盤子 1 個（硬幣直徑 2.4 cm 左右時，盤子直徑約 24 cm），捲尺，能把盤子立起來的支架。第二個實驗需要：有燈罩的檯燈 1 盞，直徑 5 到 8 cm 的白色小球 1 個（例如保麗龍球），用來插住小球的鉛筆，一間能變暗的房間。",
      "curriculum": "美國 NGSS 的國中標準 MS-ESS1-1 要求學生用地球、太陽和月球的模型說明月相、日食和月食以及四季。在韓國的課程中，日食和月食屬於國中的太陽系單元。",
      "body": [
        [
          "h2",
          "一個小實驗"
        ],
        [
          "p",
          "第一個實驗看小小的月球怎麼能擋住巨大的太陽，第二個實驗看什麼時候發生日食、什麼時候發生月食。兩個實驗都不用真正的太陽。"
        ],
        [
          "h3",
          "1. 用硬幣擋住盤子"
        ],
        [
          "ol",
          [
            "把盤子立在和眼睛一樣高的地方，站到約 5 m 遠處。盤子是太陽，硬幣是月球。",
            "閉上一隻眼睛，把硬幣舉到張開的那隻眼睛前方約 50 cm 處，和盤子對齊。記下盤子被擋住了多少。",
            "把硬幣往眼睛移近一點，再伸直手臂把它移遠一點。看盤子的邊緣有什麼變化。如果手臂不夠長，就讓硬幣留在原處，自己朝盤子走近一步。"
          ]
        ],
        [
          "p",
          "在約 50 cm 處，硬幣差不多剛好把盤子擋住。盤子的直徑是硬幣的 10 倍，但距離也是硬幣的 10 倍，所以兩者看起來一樣大。把硬幣移近，整個盤子都被擋住；把硬幣移遠，盤子就在硬幣周圍露出一圈。"
        ],
        [
          "h3",
          "2. 用檯燈和小球模擬日食和月食"
        ],
        [
          "ol",
          [
            "把房間調暗，打開放在和眼睛一樣高處的檯燈，站到約 2 m 遠處。檯燈是太陽，插在鉛筆上的小球是月球，你的頭是地球。",
            "面向檯燈，伸直手臂舉起小球。閉上一隻眼睛，用小球擋住檯燈。如果檯燈沒有被完全擋住，就把小球往眼睛移近一點。這就是日食。",
            "轉過身背對檯燈，把小球放進自己頭部的影子裡。小球變暗了。這就是月食。",
            "站在原地，把小球舉到頭部影子的上方，看小球朝著你的那一面是不是又亮了。然後再次面向檯燈，把小球舉得比檯燈稍高一點，找到檯燈不會被擋住的位置。"
          ]
        ],
        [
          "p",
          "最後一步很重要。即使小球在檯燈那一側，或者在正對面的一側，只要稍微偏高或偏低，就什麼也擋不住。真正的月球通常也是這樣錯開過去的。"
        ],
        [
          "note",
          "<strong>安全</strong>：絕對不要用肉眼直視太陽，日偏食和日環食時也不行。唯一的例外，是日全食中太陽被完全擋住的那一小段時間。在刺眼的陽光重新出現之前，必須已經重新戴好眼鏡，所以只能和知道什麼時候安全的大人一起觀看。太陽眼鏡、底片和燻黑的玻璃都不能保護眼睛。要使用符合國際標準 ISO 12312-2 的太陽觀測眼鏡，而且絕對不要戴著它用望遠鏡、雙筒望遠鏡或相機去看太陽。月食用肉眼看是安全的。做實驗時，不要盯著明亮的燈泡看，也不要觸摸發燙的檯燈。"
        ],
        [
          "h2",
          "發生了什麼事"
        ],
        [
          "p",
          "日食和月食都是<a href=\"/zh-Hant/learn/straight-light/\">光沿直線前進而形成的影子</a>。太陽不是一個點，而是一個很大的光源，所以月球和地球的影子都有兩部分。中間較暗、太陽被完全擋住的部分是<strong>本影</strong>；周圍較淡、太陽只被擋住一部分的部分是<strong>半影</strong>。"
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-zh-Hant.svg",
            "alt": "圖：上方是日食。從左到右，太陽、月球、地球排成一直線。月球濃黑的本影越來越窄，落在地球上很小的一塊地方；較淡的半影落在它周圍更大的範圍。下方是月食。從左到右，太陽、地球、月球排成一直線。看起來發紅的月球，整個位在地球背後寬大的本影裡。大小和距離不是實際比例。",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "小小的月球怎麼能擋住太陽？"
        ],
        [
          "p",
          "太陽的直徑約是月球的 400 倍，但它到我們的距離也約是月球的 400 倍，所以在天空中兩者看起來幾乎一樣大。硬幣和盤子相差 10 倍，月球和太陽相差 400 倍，道理是一樣的。"
        ],
        [
          "p",
          "月球和地球之間的距離會有一些變化。月球離得夠近、把太陽全部擋住時，我們看到<strong>日全食</strong>。月球離得較遠、擋不住整個太陽，周圍留下一圈亮環時，就是<strong>日環食</strong>。月球只擋住太陽的一側時，就是<strong>日偏食</strong>。"
        ],
        [
          "h3",
          "為什麼不是每個月都有？"
        ],
        [
          "p",
          "月球大約每個月一次經過太陽所在的一側（新月），也大約每個月一次經過相反的一側（滿月）。但是，月球繞地球的軌道相對於地球繞太陽的軌道傾斜了約 5 度。在大多數月份，新月時月球從太陽的上方或下方經過，滿月時月球從地球影子的上方或下方經過。只有新月或滿月出現在兩條軌道相交處附近時，才會發生日食或月食。"
        ],
        [
          "h3",
          "月食時月亮為什麼會變紅？"
        ],
        [
          "p",
          "完全進入地球本影的月球往往不會消失，而是呈現暗紅色。陽光擦過地球邊緣的大氣時，藍光被<a href=\"/zh-Hant/learn/scattering/\">散射</a>掉了。剩下的紅光在大氣中稍稍<a href=\"/zh-Hant/learn/refraction/\">折射</a>，照到影子裡的月球上。如果這時你站在月球上，會看到黑色的地球周圍有一圈晚霞顏色的光環。"
        ],
        [
          "h3",
          "放在一起比較"
        ],
        [
          "table",
          [
            [
              "比較項目",
              "日食",
              "月食"
            ],
            [
              "排列順序",
              "太陽、月球、地球",
              "太陽、地球、月球"
            ],
            [
              "月球的位置",
              "新月（在太陽這一側）",
              "滿月（在太陽的相反側）"
            ],
            [
              "看得到的地方",
              "月球影子經過的地方；日全食只有在一條狹窄的地帶才看得到",
              "當時月亮在天上的任何地方"
            ],
            [
              "全食持續時間",
              "同一地點最長約 7 分 30 秒",
              "最長約 1 小時 45 分鐘"
            ],
            [
              "眼睛保護",
              "需要太陽觀測眼鏡，只有太陽被完全擋住的時候除外",
              "肉眼觀看也安全"
            ]
          ]
        ],
        [
          "h3",
          "常見的誤解"
        ],
        [
          "p",
          "有人以為眉月或半月是地球的影子遮住了月球的一部分，這是不對的。月球朝向太陽的那一半總是亮的，我們從哪個方向看這亮的一半，決定了看到的形狀。只有月食時地球的影子才會落在月球上，而月食只發生在滿月的時候。"
        ],
        [
          "h2",
          "日食和月食能讓我們看到什麼"
        ],
        [
          "ul",
          [
            "<strong>樹下的彎月形光斑</strong>：日偏食時，樹葉間的小縫隙像針孔一樣，把缺了一塊的太陽的像投在地面上。你是背對太陽看地面，所以很安全。",
            "<strong>日冕</strong>：日全食擋住太陽明亮的表面後，平時淹沒在強光裡的太陽外層大氣就會顯露出來，發出白色的光。",
            "<strong>地球是圓的證據</strong>：月食時，地球影子落在月球上的邊緣總是弧形的。古希臘的亞里斯多德把這一點當作地球是圓的理由之一。"
          ]
        ],
        [
          "h2",
          "遊戲裡的場景"
        ],
        [
          "p",
          "A Driven 的光線謎題遊戲 PRISM 裡沒有太陽和月球，也沒有出現日食或月食的關卡。相同的地方在於，都要看光的路線上有什麼。遊戲裡的牆只有在光束的路線上時，才會擋住這束光。牆只要往旁邊錯開一格，光就會筆直地過去，就像月球從太陽旁邊稍稍錯開時不會發生日食一樣。到<a href=\"/zh-Hant/daily/\">今日光線謎題</a>裡找找看，每束光的路線上都有什麼。有些日子的謎題裡沒有牆。"
        ]
      ],
      "check": [
        {
          "q": "日食和月食有什麼差別？",
          "a": "日食時，月球在太陽和地球之間，擋住了太陽。月食時，地球在太陽和月球之間，月球進入地球的影子。日食發生在新月，月食發生在滿月。"
        },
        {
          "q": "月球比太陽小得多，怎麼能把整個太陽擋住？",
          "a": "太陽的直徑約是月球的 400 倍，但距離也約是月球的 400 倍，所以在天空中兩者看起來幾乎一樣大。月球離我們稍遠時，擋不住整個太陽，會留下一圈亮環，這就是日環食。"
        },
        {
          "q": "日食和月食為什麼不是每個月都發生？",
          "a": "因為月球繞地球的軌道相對於地球繞太陽的軌道傾斜了約 5 度。在大多數月份，月球從太陽的上方或下方，或者從地球影子的上方或下方經過。"
        },
        {
          "q": "月全食時，月亮為什麼看起來是紅色的？",
          "a": "陽光穿過地球周圍的大氣時，藍光被散射掉了。剩下的紅光在大氣中折射，進入地球的影子，照亮了月球。"
        }
      ],
      "differs": [
        "遊戲裡的光源發出的是一條沒有粗細的光線，所以沒有本影和半影之分。真實的太陽是很大的光源，因此會有太陽只被擋住一部分的地方。",
        "在遊戲裡，光碰到牆就完全結束。在真實的月食中，有一些紅光經過大氣折射後會進入影子。",
        "遊戲裡的零件從不換格子，只有鏡子等一部分零件會在原地轉動。真實的日食和月食，是因為月球和地球在運動才開始和結束的。",
        "本頁的圖和實驗沒有按照真實的大小和距離比例。如果地球是直徑 24 cm 的球，月球的直徑就約是 6.5 cm，而且在約 7 m 之外。"
      ]
    },
    'th': {
      "title": "สุริยุปราคาและจันทรุปราคา",
      "seoTitle": "สุริยุปราคากับจันทรุปราคาต่างกันอย่างไร: เกิดจากอะไร และทำไมไม่เกิดทุกเดือน | PRISM",
      "subtitle": "จำลองอุปราคาด้วยเหรียญและลูกบอล · แนวคิดวิทยาศาสตร์",
      "desc": "สุริยุปราคาคือดวงจันทร์บังดวงอาทิตย์ จันทรุปราคาคือดวงจันทร์เข้าไปในเงาของโลก ลองจำลองทั้งสองแบบด้วยเหรียญ จาน โคมไฟ และลูกบอล แล้วดูว่าทำไมไม่เกิดทุกเดือน และทำไมดวงจันทร์จึงเป็นสีแดง",
      "definition": "สุริยุปราคา (สุริยคราส) เกิดเมื่อดวงจันทร์ผ่านเข้ามาอยู่ระหว่างดวงอาทิตย์กับโลกและบังดวงอาทิตย์ ส่วนจันทรุปราคา (จันทรคราส) เกิดเมื่อดวงจันทร์เคลื่อนเข้าไปในเงาของโลกแล้วมืดลง สุริยุปราคาเรียงลำดับเป็นดวงอาทิตย์ ดวงจันทร์ โลก ส่วนจันทรุปราคาเรียงเป็นดวงอาทิตย์ โลก ดวงจันทร์ โดยทั้งสองแบบเรียงกันเกือบเป็นเส้นตรง",
      "level": "ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น",
      "minutes": "25 นาที",
      "materials": "เหรียญ 1 เหรียญ จานกลมที่กว้างประมาณ 10 เท่าของเหรียญ (ถ้าเหรียญกว้าง 2.4 cm เช่น เหรียญ 5 บาท ให้ใช้จานกว้างประมาณ 24 cm) ตลับเมตร และของสำหรับตั้งจานให้ตรง การทดลองที่ 2 ใช้โคมไฟที่มีโป๊ะ 1 ดวง ลูกบอลสีขาวกว้าง 5 ถึง 8 cm 1 ลูก เช่น ลูกโฟม ดินสอสำหรับเสียบลูกบอล และห้องมืด",
      "curriculum": "มาตรฐาน NGSS ของสหรัฐอเมริกา ข้อ MS-ESS1-1 ให้นักเรียนมัธยมศึกษาตอนต้นใช้แบบจำลองของโลก ดวงอาทิตย์ และดวงจันทร์ อธิบายข้างขึ้นข้างแรม อุปราคา และฤดูกาล ส่วนในหลักสูตรของเกาหลีใต้ อุปราคาอยู่ในหน่วยเรื่องระบบสุริยะของชั้นมัธยมศึกษาตอนต้น",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "การทดลองแรกแสดงให้เห็นว่าดวงจันทร์ดวงเล็กบังดวงอาทิตย์ดวงใหญ่มากได้อย่างไร การทดลองที่สองแสดงให้เห็นว่าเมื่อไรเกิดสุริยุปราคาและเมื่อไรเกิดจันทรุปราคา ทั้งสองการทดลองไม่ใช้ดวงอาทิตย์จริง"
        ],
        [
          "h3",
          "1. ใช้เหรียญบังจาน"
        ],
        [
          "ol",
          [
            "ตั้งจานไว้ที่ระดับสายตา แล้วยืนห่างออกไปประมาณ 5 m จานคือดวงอาทิตย์ เหรียญคือดวงจันทร์",
            "หลับตาข้างหนึ่ง ถือเหรียญไว้หน้าตาข้างที่ลืมอยู่ ห่างประมาณ 50 cm ให้ซ้อนตรงกับจาน แล้วจดไว้ว่าจานถูกบังไปมากแค่ไหน",
            "เลื่อนเหรียญเข้าใกล้ตาอีกเล็กน้อย จากนั้นเหยียดแขนให้เหรียญห่างออกไปอีกเล็กน้อย สังเกตว่าขอบจานเปลี่ยนไปอย่างไร ถ้าแขนยาวไม่พอ ให้ถือเหรียญไว้ที่ระยะเดิมแล้วก้าวเข้าหาจานหนึ่งก้าว"
          ]
        ],
        [
          "p",
          "ที่ระยะประมาณ 50 cm เหรียญบังจานได้เกือบพอดี จานกว้างเป็น 10 เท่าของเหรียญ แต่ก็อยู่ไกลเป็น 10 เท่าด้วย ทั้งสองอย่างจึงดูมีขนาดเท่ากัน เมื่อเลื่อนเหรียญเข้ามาใกล้ จานจะถูกบังจนหมด เมื่อเลื่อนออกไป จะเห็นจานเป็นวงแหวนรอบเหรียญ"
        ],
        [
          "h3",
          "2. สร้างอุปราคาทั้งสองแบบด้วยโคมไฟและลูกบอล"
        ],
        [
          "ol",
          [
            "ทำให้ห้องมืด แล้วเปิดโคมไฟที่ตั้งไว้ระดับสายตา ยืนห่างออกไปประมาณ 2 m โคมไฟคือดวงอาทิตย์ ลูกบอลที่เสียบบนดินสอคือดวงจันทร์ และศีรษะของเราคือโลก",
            "หันหน้าเข้าหาโคมไฟ เหยียดแขนถือลูกบอลไว้ หลับตาข้างหนึ่งแล้วใช้ลูกบอลบังโคมไฟ ถ้าบังโคมไฟไม่มิด ให้เลื่อนลูกบอลเข้าใกล้ตาอีกเล็กน้อย นี่คือสุริยุปราคา",
            "หันหลังให้โคมไฟ แล้วเลื่อนลูกบอลเข้าไปในเงาศีรษะของตนเอง ลูกบอลจะมืดลง นี่คือจันทรุปราคา",
            "ยืนอยู่ที่เดิมแล้วยกลูกบอลขึ้นให้พ้นเงาศีรษะ ดูว่าด้านที่หันมาทางเราสว่างขึ้นอีกครั้งหรือไม่ จากนั้นหันกลับไปหาโคมไฟ ถือลูกบอลให้สูงกว่าโคมไฟเล็กน้อย แล้วหาตำแหน่งที่ลูกบอลไม่บังโคมไฟ"
          ]
        ],
        [
          "p",
          "ขั้นสุดท้ายคือขั้นที่สำคัญ แม้ลูกบอลจะอยู่ด้านเดียวกับโคมไฟหรืออยู่ด้านตรงข้ามพอดี แต่ถ้าสูงหรือต่ำเกินไปเพียงเล็กน้อยก็ไม่มีอะไรถูกบัง ดวงจันทร์จริงก็มักผ่านเลยไปในลักษณะนี้"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: ห้ามมองดวงอาทิตย์ด้วยตาเปล่าเด็ดขาด แม้ในช่วงสุริยุปราคาบางส่วนหรือสุริยุปราคาวงแหวน ข้อยกเว้นเดียวคือช่วงสั้น ๆ ของสุริยุปราคาเต็มดวงที่ดวงอาทิตย์ถูกบังมิดทั้งดวง และต้องสวมแว่นกลับให้เรียบร้อยก่อนที่แสงจ้าของดวงอาทิตย์จะกลับมา จึงให้ดูเฉพาะเมื่ออยู่กับผู้ใหญ่ที่รู้ว่าช่วงไหนปลอดภัย แว่นกันแดด แผ่นฟิล์ม และกระจกรมควันป้องกันดวงตาไม่ได้ ให้ใช้แว่นดูดวงอาทิตย์ที่ได้มาตรฐานสากล ISO 12312-2 และห้ามมองผ่านกล้องโทรทรรศน์ กล้องสองตา หรือกล้องถ่ายรูปขณะสวมแว่นนี้เด็ดขาด ส่วนจันทรุปราคาดูด้วยตาเปล่าได้อย่างปลอดภัย ในการทดลอง อย่าจ้องหลอดไฟที่สว่างจ้าและอย่าแตะโคมไฟที่ร้อน"
        ],
        [
          "h2",
          "เกิดอะไรขึ้น"
        ],
        [
          "p",
          "อุปราคาทั้งสองแบบคือ<a href=\"/th/learn/straight-light/\">เงาที่เกิดขึ้นเพราะแสงเคลื่อนที่เป็นเส้นตรง</a> ดวงอาทิตย์ไม่ใช่จุด แต่เป็นแหล่งกำเนิดแสงขนาดใหญ่ เงาของดวงจันทร์และโลกจึงมีสองส่วน ส่วนกลางที่มืด ซึ่งดวงอาทิตย์ถูกบังทั้งดวง คือ<strong>เงามืด</strong> ส่วนรอบ ๆ ที่จางกว่า ซึ่งดวงอาทิตย์ถูกบังเพียงบางส่วน คือ<strong>เงามัว</strong>"
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-th.svg",
            "alt": "ภาพ: ด้านบนคือสุริยุปราคา จากซ้ายไปขวา ดวงอาทิตย์ ดวงจันทร์ และโลกเรียงกันเป็นแนวเดียว เงามืดของดวงจันทร์ค่อย ๆ แคบลงจนตกบนบริเวณเล็กมากของโลก ส่วนเงามัวที่จางกว่าตกบนบริเวณที่กว้างกว่ารอบ ๆ ด้านล่างคือจันทรุปราคา จากซ้ายไปขวา ดวงอาทิตย์ โลก และดวงจันทร์เรียงกันเป็นแนวเดียว ดวงจันทร์ที่ดูเป็นสีแดงเข้าไปอยู่ทั้งดวงในเงามืดกว้างที่ทอดออกไปด้านหลังโลก ขนาดและระยะทางไม่เป็นไปตามสัดส่วนจริง",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "ดวงจันทร์ดวงเล็กบังดวงอาทิตย์ได้อย่างไร"
        ],
        [
          "p",
          "ดวงอาทิตย์กว้างประมาณ 400 เท่าของดวงจันทร์ แต่ก็อยู่ไกลจากเราประมาณ 400 เท่าของระยะถึงดวงจันทร์ด้วย บนท้องฟ้าทั้งสองดวงจึงดูมีขนาดเกือบเท่ากัน ตัวเลข 10 เท่าของเหรียญกับจาน ก็คือ 400 เท่าของดวงจันทร์กับดวงอาทิตย์นั่นเอง"
        ],
        [
          "p",
          "ระยะห่างระหว่างดวงจันทร์กับโลกเปลี่ยนไปเล็กน้อยอยู่เสมอ เมื่อดวงจันทร์อยู่ใกล้พอที่จะบังดวงอาทิตย์ได้ทั้งดวง เราจะเห็น<strong>สุริยุปราคาเต็มดวง</strong> เมื่อดวงจันทร์อยู่ไกลจนบังดวงอาทิตย์ไม่มิดและเหลือวงแหวนสว่างอยู่รอบ ๆ เรียกว่า<strong>สุริยุปราคาวงแหวน</strong> เมื่อดวงจันทร์บังดวงอาทิตย์เพียงด้านเดียว เรียกว่า<strong>สุริยุปราคาบางส่วน</strong>"
        ],
        [
          "h3",
          "ทำไมอุปราคาจึงไม่เกิดทุกเดือน"
        ],
        [
          "p",
          "ประมาณเดือนละครั้ง ดวงจันทร์ผ่านฟากฟ้าด้านเดียวกับดวงอาทิตย์ (จันทร์ดับ) และประมาณเดือนละครั้งก็ผ่านด้านตรงข้าม (จันทร์เพ็ญ) แต่เส้นทางที่ดวงจันทร์โคจรรอบโลกเอียงประมาณ 5 องศาเมื่อเทียบกับเส้นทางที่โลกโคจรรอบดวงอาทิตย์ ในเดือนส่วนใหญ่ ดวงจันทร์ช่วงจันทร์ดับจึงผ่านเหนือหรือใต้ดวงอาทิตย์ และดวงจันทร์ช่วงจันทร์เพ็ญก็ผ่านเหนือหรือใต้เงาของโลก อุปราคาจะเกิดเฉพาะเมื่อจันทร์ดับหรือจันทร์เพ็ญเกิดขึ้นใกล้จุดที่เส้นทางทั้งสองตัดกัน"
        ],
        [
          "h3",
          "ทำไมดวงจันทร์จึงเป็นสีแดงเมื่อเกิดจันทรุปราคา"
        ],
        [
          "p",
          "ดวงจันทร์ที่เข้าไปอยู่ทั้งดวงในเงามืดของโลกมักไม่ได้หายไป แต่เห็นเป็นสีแดงคล้ำ เมื่อแสงอาทิตย์เฉียดผ่านอากาศรอบขอบโลก แสงสีน้ำเงินจะ<a href=\"/th/learn/scattering/\">กระเจิง</a>ออกไป แสงสีแดงที่เหลือ<a href=\"/th/learn/refraction/\">หักเห</a>เล็กน้อยในอากาศ แล้วไปถึงดวงจันทร์ที่อยู่ในเงา ถ้าเรายืนอยู่บนดวงจันทร์ในตอนนั้น จะเห็นวงแหวนสีเหมือนแสงยามเย็นล้อมรอบโลกที่ดำมืด"
        ],
        [
          "h3",
          "เปรียบเทียบกัน"
        ],
        [
          "table",
          [
            [
              "สิ่งที่เปรียบเทียบ",
              "สุริยุปราคา",
              "จันทรุปราคา"
            ],
            [
              "ลำดับการเรียงตัว",
              "ดวงอาทิตย์ ดวงจันทร์ โลก",
              "ดวงอาทิตย์ โลก ดวงจันทร์"
            ],
            [
              "ตำแหน่งของดวงจันทร์",
              "จันทร์ดับ (ด้านเดียวกับดวงอาทิตย์)",
              "จันทร์เพ็ญ (ด้านตรงข้ามดวงอาทิตย์)"
            ],
            [
              "บริเวณที่มองเห็น",
              "ที่ที่เงาของดวงจันทร์พาดผ่าน ส่วนแบบเต็มดวงเห็นได้เฉพาะในแถบแคบ ๆ",
              "ทุกแห่งที่ดวงจันทร์อยู่บนท้องฟ้าในเวลานั้น"
            ],
            [
              "ช่วงที่ถูกบังเต็มดวง",
              "นานที่สุดประมาณ 7 นาทีครึ่งในที่หนึ่ง ๆ",
              "นานที่สุดประมาณ 1 ชั่วโมง 45 นาที"
            ],
            [
              "การป้องกันดวงตา",
              "ต้องใช้แว่นดูดวงอาทิตย์ ยกเว้นช่วงที่ดวงอาทิตย์ถูกบังมิดทั้งดวง",
              "ดูด้วยตาเปล่าได้อย่างปลอดภัย"
            ]
          ]
        ],
        [
          "h3",
          "เรื่องที่มักเข้าใจผิด"
        ],
        [
          "p",
          "ที่ว่าจันทร์เสี้ยวหรือจันทร์ครึ่งดวงเกิดจากเงาของโลกบังดวงจันทร์บางส่วนนั้นไม่ถูกต้อง ครึ่งดวงที่หันเข้าหาดวงอาทิตย์สว่างอยู่เสมอ รูปร่างที่เราเห็นขึ้นอยู่กับว่าเรามองครึ่งที่สว่างนั้นจากด้านไหน เงาของโลกตกบนดวงจันทร์เฉพาะตอนเกิดจันทรุปราคา ซึ่งเกิดได้เฉพาะช่วงจันทร์เพ็ญเท่านั้น"
        ],
        [
          "h2",
          "อุปราคาทำให้เราเห็นอะไรบ้าง"
        ],
        [
          "ul",
          [
            "<strong>รูปเสี้ยวใต้ต้นไม้</strong>: ระหว่างสุริยุปราคาบางส่วน ช่องเล็ก ๆ ระหว่างใบไม้ทำหน้าที่เหมือนรูเข็ม ฉายภาพดวงอาทิตย์ที่แหว่งลงบนพื้น เรามองพื้นโดยหันหลังให้ดวงอาทิตย์ จึงปลอดภัย",
            "<strong>คอโรนา</strong>: เมื่อสุริยุปราคาเต็มดวงบังผิวสว่างของดวงอาทิตย์จนมิด บรรยากาศชั้นนอกของดวงอาทิตย์ ซึ่งปกติถูกแสงจ้ากลบไว้ จะปรากฏเป็นแสงเรืองสีขาว",
            "<strong>หลักฐานว่าโลกกลม</strong>: ขอบเงาของโลกบนดวงจันทร์โค้งเสมอ อริสโตเติลในสมัยกรีกโบราณยกเรื่องนี้เป็นเหตุผลข้อหนึ่งที่ทำให้คิดว่าโลกกลม"
          ]
        ],
        [
          "h2",
          "ในเกม"
        ],
        [
          "p",
          "PRISM เกมปริศนาแสงของ A Driven ไม่มีดวงอาทิตย์หรือดวงจันทร์ และไม่มีกระดานที่มีอุปราคา สิ่งที่เหมือนกันคือคำถามว่ามีอะไรอยู่บนเส้นทางของแสง กำแพงในเกมหยุดลำแสงได้ก็ต่อเมื่ออยู่บนเส้นทางของลำแสงนั้น ถ้ากำแพงเยื้องไปด้านข้างเพียงช่องเดียว แสงก็ตรงผ่านไปได้ คล้ายกับที่ไม่เกิดสุริยุปราคาเมื่อดวงจันทร์ผ่านเยื้องดวงอาทิตย์ไปเล็กน้อย ลองเล่น<a href=\"/th/daily/\">ปริศนาแสงประจำวัน</a>แล้วหาดูว่ามีอะไรอยู่บนเส้นทางของลำแสงแต่ละลำ บางวันอาจไม่มีกำแพงเลย"
        ]
      ],
      "check": [
        {
          "q": "สุริยุปราคากับจันทรุปราคาต่างกันอย่างไร",
          "a": "สุริยุปราคาเกิดเมื่อดวงจันทร์อยู่ระหว่างดวงอาทิตย์กับโลกและบังดวงอาทิตย์ จันทรุปราคาเกิดเมื่อโลกอยู่ระหว่างดวงอาทิตย์กับดวงจันทร์ และดวงจันทร์เข้าไปในเงาของโลก สุริยุปราคาเกิดช่วงจันทร์ดับ ส่วนจันทรุปราคาเกิดช่วงจันทร์เพ็ญ"
        },
        {
          "q": "ดวงจันทร์เล็กกว่าดวงอาทิตย์มาก แล้วบังดวงอาทิตย์ได้ทั้งดวงอย่างไร",
          "a": "ดวงอาทิตย์กว้างประมาณ 400 เท่าของดวงจันทร์ แต่ก็อยู่ไกลประมาณ 400 เท่าด้วย ทั้งสองจึงดูมีขนาดเกือบเท่ากันบนท้องฟ้า เมื่อดวงจันทร์อยู่ไกลจากเราขึ้นเล็กน้อย จะบังดวงอาทิตย์ไม่มิดและเหลือเป็นวงแหวน เรียกว่าสุริยุปราคาวงแหวน"
        },
        {
          "q": "ทำไมอุปราคาจึงไม่เกิดทุกเดือน",
          "a": "เพราะเส้นทางที่ดวงจันทร์โคจรรอบโลกเอียงประมาณ 5 องศาเมื่อเทียบกับเส้นทางที่โลกโคจรรอบดวงอาทิตย์ ในเดือนส่วนใหญ่ ดวงจันทร์จึงผ่านเหนือหรือใต้ดวงอาทิตย์ หรือผ่านเหนือหรือใต้เงาของโลก"
        },
        {
          "q": "ทำไมดวงจันทร์จึงดูเป็นสีแดงระหว่างจันทรุปราคาเต็มดวง",
          "a": "เมื่อแสงอาทิตย์ผ่านอากาศรอบโลก แสงสีน้ำเงินจะกระเจิงออกไป แสงสีแดงที่เหลือหักเหในอากาศเข้าไปในเงาของโลกและส่องดวงจันทร์"
        }
      ],
      "differs": [
        "แหล่งกำเนิดแสงในเกมปล่อยแสงออกมาเป็นเส้นเดียวที่ไม่มีความกว้าง จึงไม่มีเงามืดและเงามัว ดวงอาทิตย์จริงเป็นแหล่งกำเนิดแสงที่กว้าง จึงมีบริเวณที่ดวงอาทิตย์ถูกบังเพียงบางส่วน",
        "ในเกม แสงที่ชนกำแพงจบลงตรงนั้นทั้งหมด แต่ในจันทรุปราคาจริง แสงสีแดงบางส่วนที่หักเหในอากาศเข้าไปในเงาได้",
        "ชิ้นส่วนในเกมไม่เคยย้ายช่อง มีเพียงบางชิ้น เช่น กระจก ที่หมุนอยู่กับที่ ส่วนอุปราคาจริงเริ่มและจบลงเพราะดวงจันทร์และโลกเคลื่อนที่",
        "ภาพและการทดลองในหน้านี้ไม่ได้ใช้สัดส่วนขนาดและระยะทางจริง ถ้าโลกเป็นลูกบอลกว้าง 24 cm ดวงจันทร์จะกว้างประมาณ 6.5 cm และอยู่ห่างออกไปประมาณ 7 m"
      ]
    },
    'es': {
      "title": "Eclipses solares y lunares",
      "seoTitle": "Eclipse solar y lunar: diferencias, causas y por qué no hay uno cada mes | PRISM",
      "subtitle": "Eclipses en miniatura con una moneda y una pelota · concepto de ciencias",
      "desc": "En un eclipse solar, la Luna tapa el Sol; en uno lunar, la Luna entra en la sombra de la Tierra. Reproduce los dos con una moneda, un plato, una lámpara y una pelota, y descubre por qué no ocurren cada mes y por qué la Luna se pone roja.",
      "definition": "Un eclipse solar ocurre cuando la Luna pasa entre el Sol y la Tierra y tapa el Sol, y un eclipse lunar ocurre cuando la Luna entra en la sombra de la Tierra y se oscurece. En el eclipse solar el orden es Sol, Luna, Tierra; en el lunar es Sol, Tierra, Luna, y en los dos casos están casi en línea recta.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria",
      "minutes": "25 minutos",
      "materials": "Una moneda, un plato redondo unas 10 veces más ancho que la moneda (para una de 1 euro, que mide unos 2,3 cm, un plato de unos 23 cm), una cinta métrica y algo para sostener el plato de pie. Para el segundo experimento: una lámpara con pantalla, una pelota blanca de 5 a 8 cm de diámetro, por ejemplo de poliestireno, un lápiz para sujetarla en la punta y una habitación a oscuras.",
      "curriculum": "En Estados Unidos, el estándar NGSS MS-ESS1-1 pide que los estudiantes de los primeros cursos de secundaria (middle school) usen un modelo del sistema Tierra-Sol-Luna para describir las fases de la Luna, los eclipses y las estaciones. En el currículo de Corea del Sur, los eclipses forman parte de la unidad de secundaria sobre el sistema solar.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Con el primer experimento verás cómo la pequeña Luna puede tapar el enorme Sol. Con el segundo, cuándo se produce un eclipse solar y cuándo uno lunar. En ninguno de los dos se usa el Sol de verdad."
        ],
        [
          "h3",
          "1. Tapa un plato con una moneda"
        ],
        [
          "ol",
          [
            "Coloca el plato de pie a la altura de los ojos y ponte a unos 5 m de distancia. El plato es el Sol y la moneda es la Luna.",
            "Cierra un ojo. Sostén la moneda a unos 50 cm del ojo abierto y alinéala con el plato. Anota qué parte del plato queda tapada.",
            "Acerca un poco la moneda al ojo y luego estira el brazo para alejarla un poco. Fíjate en lo que pasa en el borde del plato. Si no te alcanza el brazo, deja la moneda donde está y da un paso hacia el plato."
          ]
        ],
        [
          "p",
          "A unos 50 cm, la moneda tapa el plato casi exactamente. El plato es 10 veces más ancho que la moneda, pero también está 10 veces más lejos, así que los dos se ven del mismo tamaño. Si acercas la moneda, el plato desaparece entero; si la alejas, el plato asoma como un anillo alrededor de la moneda."
        ],
        [
          "h3",
          "2. Haz los dos eclipses con una lámpara y una pelota"
        ],
        [
          "ol",
          [
            "Oscurece la habitación y enciende la lámpara a la altura de los ojos. Ponte a unos 2 m. La lámpara es el Sol, la pelota del lápiz es la Luna y tu cabeza es la Tierra.",
            "Mira hacia la lámpara y sostén la pelota con el brazo estirado. Cierra un ojo y tapa la lámpara con la pelota. Si la lámpara no queda tapada del todo, acerca un poco la pelota al ojo. Eso es un eclipse solar.",
            "Ponte de espaldas a la lámpara y mete la pelota en la sombra de tu cabeza. La pelota se oscurece. Eso es un eclipse lunar.",
            "Sin moverte del sitio, levanta la pelota por encima de la sombra de tu cabeza. Mira si la cara que ves vuelve a iluminarse. Después ponte otra vez de cara a la lámpara, sostén la pelota un poco más alta que ella y busca una posición en la que no la tape."
          ]
        ],
        [
          "p",
          "El último paso es el importante. Aunque la pelota esté del lado de la lámpara o justo en el lado contrario, basta con que quede un poco alta o un poco baja para que no se tape nada. La Luna de verdad suele pasar de largo justo así."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: no mires nunca al Sol a simple vista, ni siquiera durante un eclipse parcial o anular. La única excepción es el breve momento de un eclipse total en que el Sol está tapado por completo. Tienes que volver a ponerte las gafas antes de que reaparezca la luz brillante del Sol, así que obsérvalo solo con una persona adulta que sepa cuándo es seguro. Las gafas de sol, los negativos de fotos y los cristales ahumados no te protegen los ojos. Usa gafas para observar el Sol que cumplan la norma internacional ISO 12312-2, y nunca mires por un telescopio, unos prismáticos o una cámara con ellas puestas. Un eclipse lunar se puede ver a simple vista sin peligro. En el experimento, no mires fijamente una bombilla brillante ni toques una lámpara caliente."
        ],
        [
          "h2",
          "¿Qué ha pasado?"
        ],
        [
          "p",
          "Los dos tipos de eclipse son <a href=\"/es/learn/straight-light/\">sombras, que se forman porque la luz viaja en línea recta</a>. El Sol no es un punto, sino una fuente de luz grande, y por eso las sombras de la Luna y de la Tierra tienen dos partes. La parte central y oscura, donde el Sol queda tapado por completo, es la <strong>umbra</strong>. La parte más clara que la rodea, donde solo se tapa un trozo del Sol, es la <strong>penumbra</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-es.svg",
            "alt": "Figura: arriba, un eclipse solar. De izquierda a derecha, el Sol, la Luna y la Tierra están en línea. La umbra de la Luna, oscura, se va estrechando hasta tocar una parte muy pequeña de la Tierra, y la penumbra, más clara, cae sobre una zona más amplia a su alrededor. Abajo, un eclipse lunar. De izquierda a derecha, el Sol, la Tierra y la Luna están en línea. La Luna, que se ve roja, está por completo dentro de la ancha umbra que se extiende detrás de la Tierra. Los tamaños y las distancias no están a escala.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "¿Cómo puede la pequeña Luna tapar el Sol?"
        ],
        [
          "p",
          "El Sol es unas 400 veces más ancho que la Luna, pero también está unas 400 veces más lejos de nosotros. En el cielo, los dos se ven casi del mismo tamaño. Lo que con la moneda y el plato era 10 veces, con la Luna y el Sol es 400 veces."
        ],
        [
          "p",
          "La distancia entre la Luna y la Tierra cambia un poco. Cuando la Luna está lo bastante cerca para tapar todo el Sol, vemos un <strong>eclipse solar total</strong>. Cuando está demasiado lejos para cubrirlo y queda un anillo brillante alrededor, el eclipse es <strong>anular</strong>. Cuando la Luna tapa solo un lado del Sol, el eclipse es <strong>parcial</strong>."
        ],
        [
          "h3",
          "¿Por qué no hay un eclipse cada mes?"
        ],
        [
          "p",
          "Más o menos una vez al mes, la Luna pasa por el lado del cielo donde está el Sol (luna nueva) y, también una vez al mes, por el lado contrario (luna llena). Pero el camino de la Luna alrededor de la Tierra está inclinado unos 5 grados respecto al camino de la Tierra alrededor del Sol. Por eso, la mayoría de los meses la luna nueva pasa por encima o por debajo del Sol, y la luna llena, por encima o por debajo de la sombra de la Tierra. Solo hay eclipse cuando la luna nueva o la luna llena ocurre cerca de donde se cruzan los dos caminos."
        ],
        [
          "h3",
          "¿Por qué la Luna se pone roja en un eclipse lunar?"
        ],
        [
          "p",
          "Cuando la Luna está por completo dentro de la umbra de la Tierra, muchas veces no desaparece, sino que se ve de un rojo apagado. Cuando la luz del Sol pasa rozando la Tierra a través del aire que la rodea, la luz azul <a href=\"/es/learn/scattering/\">se difunde</a> y se pierde por el camino. La luz roja que queda <a href=\"/es/learn/refraction/\">se desvía</a> un poco en el aire y llega hasta la Luna, dentro de la sombra. Si en ese momento estuvieras en la Luna, verías un anillo del color del atardecer alrededor de una Tierra negra."
        ],
        [
          "h3",
          "Los dos, frente a frente"
        ],
        [
          "table",
          [
            [
              "Qué comparamos",
              "Eclipse solar",
              "Eclipse lunar"
            ],
            [
              "Orden en la línea",
              "Sol, Luna, Tierra",
              "Sol, Tierra, Luna"
            ],
            [
              "Posición de la Luna",
              "Luna nueva (del lado del Sol)",
              "Luna llena (en el lado opuesto al Sol)"
            ],
            [
              "Dónde se puede ver",
              "Donde pasa la sombra de la Luna; el total, solo en una franja estrecha",
              "En cualquier lugar donde la Luna esté en el cielo en ese momento"
            ],
            [
              "Cuánto dura la fase total",
              "Unos 7 minutos y medio como máximo en un mismo lugar",
              "Hasta 1 hora y 45 minutos, más o menos"
            ],
            [
              "Protección para los ojos",
              "Hacen falta gafas para observar el Sol, salvo mientras está tapado por completo",
              "Se puede ver a simple vista sin peligro"
            ]
          ]
        ],
        [
          "h3",
          "Una confusión frecuente"
        ],
        [
          "p",
          "No es cierto que la luna creciente o la media luna se deban a que la sombra de la Tierra tapa una parte de la Luna. La mitad de la Luna que mira al Sol siempre está iluminada, y la forma que vemos depende del lado desde el que miramos esa mitad iluminada. La sombra de la Tierra cae sobre la Luna solo durante un eclipse lunar, y eso ocurre únicamente con luna llena."
        ],
        [
          "h2",
          "Lo que un eclipse te deja ver"
        ],
        [
          "ul",
          [
            "<strong>Medias lunas bajo un árbol</strong>: durante un eclipse solar parcial, los pequeños huecos entre las hojas funcionan como agujeritos y proyectan en el suelo imágenes del Sol «mordido». Miras al suelo, de espaldas al Sol, así que no hay peligro.",
            "<strong>La corona</strong>: cuando un eclipse total oculta la cara brillante del Sol, su atmósfera exterior, que normalmente no vemos por el resplandor, aparece como un brillo blanco.",
            "<strong>Una prueba de que la Tierra es redonda</strong>: el borde de la sombra de la Tierra sobre la Luna siempre es curvo. En la antigua Grecia, Aristóteles lo dio como una razón para pensar que la Tierra es redonda."
          ]
        ],
        [
          "h2",
          "Una escena del juego"
        ],
        [
          "p",
          "En PRISM, el puzle de luz de A Driven, no hay Sol ni Luna, ni ningún tablero con un eclipse. Lo que tienen en común es la pregunta de qué hay en el camino de la luz. En el juego, una pared detiene un rayo solo si está en su camino. Si la pared está una sola casilla hacia un lado, la luz pasa de largo, igual que no hay eclipse solar cuando la Luna pasa un poco a un lado del Sol. En los <a href=\"/es/daily/\">puzles de luz del día</a>, busca qué hay en el camino de cada rayo. Algunos días no hay paredes."
        ]
      ],
      "check": [
        {
          "q": "¿En qué se diferencian un eclipse solar y uno lunar?",
          "a": "En un eclipse solar, la Luna está entre el Sol y la Tierra y tapa el Sol. En un eclipse lunar, la Tierra está entre el Sol y la Luna, y la Luna entra en la sombra de la Tierra. El eclipse solar ocurre con luna nueva y el lunar, con luna llena."
        },
        {
          "q": "La Luna es mucho más pequeña que el Sol. ¿Cómo puede taparlo entero?",
          "a": "El Sol es unas 400 veces más ancho que la Luna, pero también está unas 400 veces más lejos, así que en el cielo se ven casi del mismo tamaño. Cuando la Luna está un poco más lejos de nosotros, no llega a tapar todo el Sol y queda un anillo: es un eclipse anular."
        },
        {
          "q": "¿Por qué no hay eclipses todos los meses?",
          "a": "El camino de la Luna alrededor de la Tierra está inclinado unos 5 grados respecto al camino de la Tierra alrededor del Sol. La mayoría de los meses, la Luna pasa por encima o por debajo del Sol, o por encima o por debajo de la sombra de la Tierra."
        },
        {
          "q": "¿Por qué la Luna se ve roja durante un eclipse lunar total?",
          "a": "Cuando la luz del Sol atraviesa el aire que rodea la Tierra, la luz azul se difunde y se pierde por el camino. La luz roja que queda se desvía en el aire hacia la sombra de la Tierra e ilumina la Luna."
        }
      ],
      "differs": [
        "En el juego, una fuente de luz emite una sola línea de luz sin anchura, así que no hay umbra ni penumbra. El Sol de verdad es una fuente de luz ancha, y por eso hay lugares donde solo se tapa una parte de él.",
        "En el juego, la luz que llega a una pared termina ahí por completo. En un eclipse lunar de verdad, algo de luz roja desviada por el aire entra en la sombra.",
        "Las piezas del juego nunca cambian de casilla; solo algunas, como los espejos, giran en su sitio. Un eclipse de verdad empieza y termina porque la Luna y la Tierra se mueven.",
        "La figura y los experimentos de esta página no respetan los tamaños ni las distancias reales. Si la Tierra fuera una pelota de 24 cm de diámetro, la Luna mediría unos 6,5 cm y estaría a unos 7 m."
      ]
    },
    'fr': {
      "title": "Éclipses de Soleil et de Lune",
      "seoTitle": "Éclipse solaire ou lunaire : différences, causes et pourquoi pas chaque mois | PRISM",
      "subtitle": "Des éclipses en modèle réduit avec une pièce et une balle · notion de sciences",
      "desc": "Lors d’une éclipse de Soleil, la Lune cache le Soleil ; lors d’une éclipse de Lune, elle entre dans l’ombre de la Terre. Recréez-les avec une pièce, une assiette, une lampe et une balle, et voyez pourquoi il n’y en a pas chaque mois et pourquoi la Lune rougit.",
      "definition": "Une éclipse de Soleil se produit quand la Lune passe entre le Soleil et la Terre et cache le Soleil ; une éclipse de Lune se produit quand la Lune entre dans l’ombre de la Terre et s’assombrit. Dans une éclipse de Soleil, l’ordre est Soleil, Lune, Terre ; dans une éclipse de Lune, c’est Soleil, Terre, Lune, et chaque fois les trois astres sont presque en ligne droite.",
      "level": "De la fin de l’école primaire au collège",
      "minutes": "25 minutes",
      "materials": "Une pièce de monnaie, une assiette ronde environ 10 fois plus large que la pièce (pour une pièce de 1 euro, qui mesure environ 2,3 cm, une assiette d’environ 23 cm), un mètre ruban et de quoi faire tenir l’assiette debout. Pour la deuxième expérience : une lampe avec un abat-jour, une balle blanche de 5 à 8 cm de diamètre, par exemple en polystyrène, un crayon pour la fixer au bout et une salle sombre.",
      "curriculum": "Aux États-Unis, le standard NGSS MS-ESS1-1 demande aux élèves de l’équivalent du collège d’utiliser un modèle du système Terre-Soleil-Lune pour décrire les phases de la Lune, les éclipses et les saisons. Dans le programme de la Corée du Sud, les éclipses font partie du chapitre sur le Système solaire, au collège.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "La première expérience montre comment la petite Lune peut cacher l’immense Soleil. La deuxième montre quand se produit une éclipse de Soleil et quand se produit une éclipse de Lune. Aucune des deux n’utilise le vrai Soleil."
        ],
        [
          "h3",
          "1. Cachez une assiette avec une pièce"
        ],
        [
          "ol",
          [
            "Faites tenir l’assiette debout à hauteur des yeux et placez-vous à environ 5 m. L’assiette est le Soleil et la pièce est la Lune.",
            "Fermez un œil. Tenez la pièce à environ 50 cm de l’œil ouvert et alignez-la avec l’assiette. Notez quelle part de l’assiette est cachée.",
            "Rapprochez un peu la pièce de votre œil, puis tendez le bras pour l’éloigner un peu. Observez ce qui se passe au bord de l’assiette. Si votre bras est trop court, laissez la pièce où elle est et faites un pas vers l’assiette."
          ]
        ],
        [
          "p",
          "À environ 50 cm, la pièce cache l’assiette presque exactement. L’assiette est 10 fois plus large que la pièce, mais elle est aussi 10 fois plus loin : les deux paraissent donc de la même taille. Si vous rapprochez la pièce, l’assiette disparaît entièrement ; si vous l’éloignez, l’assiette dépasse comme un anneau autour de la pièce."
        ],
        [
          "h3",
          "2. Créez les deux éclipses avec une lampe et une balle"
        ],
        [
          "ol",
          [
            "Faites l’obscurité dans la salle et allumez la lampe à hauteur des yeux. Placez-vous à environ 2 m. La lampe est le Soleil, la balle au bout du crayon est la Lune et votre tête est la Terre.",
            "Tournez-vous vers la lampe et tenez la balle à bout de bras. Fermez un œil et cachez la lampe avec la balle. Si la lampe n’est pas entièrement cachée, rapprochez un peu la balle de votre œil. C’est une éclipse de Soleil.",
            "Tournez le dos à la lampe et placez la balle dans l’ombre de votre tête. La balle s’assombrit. C’est une éclipse de Lune.",
            "Restez là et levez la balle au-dessus de l’ombre de votre tête. Regardez si le côté tourné vers vous s’éclaire de nouveau. Puis remettez-vous face à la lampe, tenez la balle un peu plus haut qu’elle et trouvez une position où la lampe n’est pas cachée."
          ]
        ],
        [
          "p",
          "C’est la dernière étape qui compte le plus. Même quand la balle est du côté de la lampe ou juste à l’opposé, il suffit qu’elle soit un peu trop haut ou un peu trop bas pour que rien ne soit caché. C’est exactement ainsi que la vraie Lune passe à côté, la plupart du temps."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : ne regardez jamais le Soleil à l’œil nu, même pendant une éclipse partielle ou annulaire. La seule exception est le court moment d’une éclipse totale où le Soleil est entièrement caché. Vous devez avoir remis vos lunettes avant le retour de la lumière vive du Soleil : n’observez donc qu’avec un adulte qui sait à quel moment c’est sans danger. Les lunettes de soleil, les pellicules photo et le verre fumé ne protègent pas les yeux. Utilisez des lunettes d’observation du Soleil conformes à la norme internationale ISO 12312-2, et ne regardez jamais dans un télescope, des jumelles ou un appareil photo en les portant. Une éclipse de Lune s’observe à l’œil nu sans danger. Pendant l’expérience, ne fixez pas une ampoule vive et ne touchez pas une lampe chaude."
        ],
        [
          "h2",
          "Que s’est-il passé ?"
        ],
        [
          "p",
          "Les deux sortes d’éclipses sont des <a href=\"/fr/learn/straight-light/\">ombres, qui se forment parce que la lumière va en ligne droite</a>. Le Soleil n’est pas un point mais une grande source de lumière : les ombres de la Lune et de la Terre ont donc deux parties. La partie centrale, foncée, où le Soleil est entièrement caché, est le <strong>cône d’ombre</strong>. La partie plus claire qui l’entoure, où seul un morceau du Soleil est caché, est la <strong>pénombre</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-fr.svg",
            "alt": "Figure : en haut, une éclipse de Soleil. De gauche à droite, le Soleil, la Lune et la Terre sont alignés. Le cône d’ombre de la Lune, foncé, se rétrécit jusqu’à toucher une toute petite partie de la Terre, et la pénombre, plus claire, tombe sur une zone plus large tout autour. En bas, une éclipse de Lune. De gauche à droite, le Soleil, la Terre et la Lune sont alignés. La Lune, qui paraît rouge, se trouve entièrement dans le large cône d’ombre qui s’étend derrière la Terre. Les tailles et les distances ne sont pas à l’échelle.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Comment la petite Lune peut-elle cacher le Soleil ?"
        ],
        [
          "p",
          "Le Soleil est environ 400 fois plus large que la Lune, mais il est aussi environ 400 fois plus loin de nous. Dans le ciel, les deux paraissent presque de la même taille. Ce qui était 10 fois pour la pièce et l’assiette devient 400 fois pour la Lune et le Soleil."
        ],
        [
          "p",
          "La distance entre la Lune et la Terre varie un peu. Quand la Lune est assez proche pour cacher tout le Soleil, on voit une <strong>éclipse totale de Soleil</strong>. Quand elle est trop loin pour le couvrir et qu’il reste un anneau brillant autour d’elle, l’éclipse est <strong>annulaire</strong>. Quand la Lune ne cache qu’un côté du Soleil, l’éclipse est <strong>partielle</strong>."
        ],
        [
          "h3",
          "Pourquoi n’y a-t-il pas d’éclipse chaque mois ?"
        ],
        [
          "p",
          "Environ une fois par mois, la Lune passe du côté du Soleil dans le ciel (nouvelle lune) et, environ une fois par mois aussi, du côté opposé (pleine lune). Mais la trajectoire de la Lune autour de la Terre est inclinée d’environ 5 degrés par rapport à celle de la Terre autour du Soleil. La plupart des mois, la nouvelle lune passe donc au-dessus ou au-dessous du Soleil, et la pleine lune au-dessus ou au-dessous de l’ombre de la Terre. Une éclipse n’a lieu que si la nouvelle lune ou la pleine lune se produit près de l’endroit où les deux trajectoires se croisent."
        ],
        [
          "h3",
          "Pourquoi la Lune devient-elle rouge pendant une éclipse de Lune ?"
        ],
        [
          "p",
          "Quand la Lune est entièrement dans le cône d’ombre de la Terre, souvent elle ne disparaît pas : elle luit d’un rouge sombre. Lorsque la lumière du Soleil traverse, en rasant la Terre, l’air qui l’entoure, la lumière bleue est <a href=\"/fr/learn/scattering/\">diffusée</a> et se perd en route. La lumière rouge qui reste est légèrement <a href=\"/fr/learn/refraction/\">déviée</a> par l’air et atteint la Lune à l’intérieur de l’ombre. Si vous étiez sur la Lune à ce moment-là, vous verriez un anneau couleur de coucher de soleil autour d’une Terre noire."
        ],
        [
          "h3",
          "Les deux côte à côte"
        ],
        [
          "table",
          [
            [
              "À comparer",
              "Éclipse de Soleil",
              "Éclipse de Lune"
            ],
            [
              "Ordre d’alignement",
              "Soleil, Lune, Terre",
              "Soleil, Terre, Lune"
            ],
            [
              "Position de la Lune",
              "Nouvelle lune (du côté du Soleil)",
              "Pleine lune (à l’opposé du Soleil)"
            ],
            [
              "Où peut-on la voir ?",
              "Là où passe l’ombre de la Lune ; une éclipse totale, seulement dans une bande étroite",
              "Partout où la Lune est levée à ce moment-là"
            ],
            [
              "Durée de la phase totale",
              "Environ 7 minutes et demie au plus en un même lieu",
              "Jusqu’à environ 1 heure 45 minutes"
            ],
            [
              "Protection des yeux",
              "Lunettes d’observation du Soleil nécessaires, sauf pendant que le Soleil est entièrement caché",
              "Sans danger à l’œil nu"
            ]
          ]
        ],
        [
          "h3",
          "Une confusion fréquente"
        ],
        [
          "p",
          "Il est faux de dire qu’un croissant de lune ou une demi-lune, c’est l’ombre de la Terre qui cache une partie de la Lune. La moitié de la Lune tournée vers le Soleil est toujours éclairée, et la forme que nous voyons dépend du côté d’où nous regardons cette moitié éclairée. L’ombre de la Terre ne tombe sur la Lune que pendant une éclipse de Lune, et cela n’arrive qu’à la pleine lune."
        ],
        [
          "h2",
          "Ce qu’une éclipse permet de voir"
        ],
        [
          "ul",
          [
            "<strong>Des croissants sous un arbre</strong> : pendant une éclipse partielle de Soleil, les petits espaces entre les feuilles agissent comme des trous d’épingle et projettent sur le sol des images du Soleil « croqué ». On regarde le sol, dos au Soleil : c’est donc sans danger.",
            "<strong>La couronne</strong> : quand une éclipse totale cache la face brillante du Soleil, son atmosphère extérieure, d’habitude noyée dans l’éblouissement, apparaît comme une lueur blanche.",
            "<strong>Un indice que la Terre est ronde</strong> : le bord de l’ombre de la Terre sur la Lune est toujours courbe. Dans la Grèce antique, Aristote y voyait une raison de penser que la Terre est ronde."
          ]
        ],
        [
          "h2",
          "Une scène du jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, il n’y a ni Soleil ni Lune, et aucun plateau ne montre une éclipse. Le point commun, c’est la question de savoir ce qui se trouve sur le trajet de la lumière. Dans le jeu, un mur n’arrête un faisceau que s’il est sur son trajet. Si le mur est décalé d’une seule case, la lumière continue tout droit, un peu comme il n’y a pas d’éclipse de Soleil quand la Lune passe légèrement à côté du Soleil. Dans les <a href=\"/fr/daily/\">puzzles de lumière du jour</a>, cherchez ce qui se trouve sur le trajet de chaque faisceau. Certains jours, il n’y a pas de mur."
        ]
      ],
      "check": [
        {
          "q": "Quelle est la différence entre une éclipse de Soleil et une éclipse de Lune ?",
          "a": "Dans une éclipse de Soleil, la Lune est entre le Soleil et la Terre et cache le Soleil. Dans une éclipse de Lune, la Terre est entre le Soleil et la Lune, et la Lune entre dans l’ombre de la Terre. L’éclipse de Soleil a lieu à la nouvelle lune, l’éclipse de Lune à la pleine lune."
        },
        {
          "q": "La Lune est bien plus petite que le Soleil. Comment peut-elle le cacher en entier ?",
          "a": "Le Soleil est environ 400 fois plus large que la Lune, mais aussi environ 400 fois plus loin : dans le ciel, ils paraissent donc presque de la même taille. Quand la Lune est un peu plus loin de nous, elle ne peut pas cacher tout le Soleil et il reste un anneau : c’est une éclipse annulaire."
        },
        {
          "q": "Pourquoi n’y a-t-il pas d’éclipse tous les mois ?",
          "a": "La trajectoire de la Lune autour de la Terre est inclinée d’environ 5 degrés par rapport à celle de la Terre autour du Soleil. La plupart des mois, la Lune passe au-dessus ou au-dessous du Soleil, ou bien au-dessus ou au-dessous de l’ombre de la Terre."
        },
        {
          "q": "Pourquoi la Lune paraît-elle rouge pendant une éclipse totale de Lune ?",
          "a": "Quand la lumière du Soleil traverse l’air qui entoure la Terre, la lumière bleue est diffusée et se perd en route. La lumière rouge qui reste est déviée par l’air vers l’ombre de la Terre et éclaire la Lune."
        }
      ],
      "differs": [
        "Dans le jeu, une source de lumière envoie une seule ligne de lumière, sans largeur : il n’y a donc ni cône d’ombre ni pénombre. Le vrai Soleil est une source de lumière étendue : il y a donc des endroits où seule une partie du Soleil est cachée.",
        "Dans le jeu, la lumière qui rencontre un mur s’arrête là complètement. Dans une vraie éclipse de Lune, un peu de lumière rouge déviée par l’air pénètre dans l’ombre.",
        "Les pièces du jeu ne changent jamais de case ; seules certaines, comme les miroirs, tournent sur place. Une vraie éclipse commence et se termine parce que la Lune et la Terre se déplacent.",
        "La figure et les expériences de cette page ne respectent pas les tailles ni les distances réelles. Si la Terre était une balle de 24 cm de diamètre, la Lune mesurerait environ 6,5 cm et se trouverait à environ 7 m."
      ]
    },
    'it': {
      "title": "Eclissi di Sole e di Luna",
      "seoTitle": "Eclissi solare e lunare: differenze, cause e perché non avvengono ogni mese | PRISM",
      "subtitle": "Eclissi in miniatura con una moneta e una pallina · concetto di scienze",
      "desc": "Nell’eclissi di Sole la Luna copre il Sole; in quella di Luna, la Luna entra nell’ombra della Terra. Riproducile con una moneta, un piatto, una lampada e una pallina, e scopri perché non avvengono ogni mese e perché la Luna diventa rossa.",
      "definition": "Un’eclissi di Sole avviene quando la Luna passa tra il Sole e la Terra e copre il Sole; un’eclissi di Luna avviene quando la Luna entra nell’ombra della Terra e si oscura. Nell’eclissi di Sole l’ordine è Sole, Luna, Terra; in quella di Luna è Sole, Terra, Luna, e ogni volta i tre sono quasi in linea retta.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado",
      "minutes": "25 minuti",
      "materials": "Una moneta, un piatto rotondo largo circa 10 volte la moneta (per una moneta da 1 euro, che misura circa 2,3 cm, un piatto di circa 23 cm), un metro a nastro e qualcosa per tenere il piatto in piedi. Per il secondo esperimento: una lampada con il paralume, una pallina bianca di 5-8 cm di diametro, per esempio di polistirolo, una matita su cui fissarla e una stanza buia.",
      "curriculum": "Negli Stati Uniti, lo standard NGSS MS-ESS1-1 chiede agli studenti della scuola media di usare un modello del sistema Terra-Sole-Luna per descrivere le fasi lunari, le eclissi e le stagioni. Nel programma della Corea del Sud, le eclissi fanno parte dell’unità della scuola media sul sistema solare.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "Il primo esperimento mostra come la piccola Luna può coprire l’enorme Sole. Il secondo mostra quando si ha un’eclissi di Sole e quando una di Luna. In nessuno dei due si usa il Sole vero."
        ],
        [
          "h3",
          "1. Copri un piatto con una moneta"
        ],
        [
          "ol",
          [
            "Metti il piatto in piedi all’altezza degli occhi e allontanati di circa 5 m. Il piatto è il Sole e la moneta è la Luna.",
            "Chiudi un occhio. Tieni la moneta a circa 50 cm dall’occhio aperto e allineala con il piatto. Annota quanta parte del piatto è nascosta.",
            "Avvicina un po’ la moneta all’occhio, poi stendi il braccio per allontanarla un po’. Osserva che cosa succede al bordo del piatto. Se il tuo braccio è troppo corto, lascia la moneta dov’è e fai un passo verso il piatto."
          ]
        ],
        [
          "p",
          "A circa 50 cm la moneta copre il piatto quasi esattamente. Il piatto è 10 volte più largo della moneta, ma è anche 10 volte più lontano, quindi i due sembrano della stessa grandezza. Se avvicini la moneta, il piatto sparisce del tutto; se la allontani, il piatto spunta come un anello intorno alla moneta."
        ],
        [
          "h3",
          "2. Crea le due eclissi con una lampada e una pallina"
        ],
        [
          "ol",
          [
            "Oscura la stanza e accendi la lampada all’altezza degli occhi. Mettiti a circa 2 m. La lampada è il Sole, la pallina sulla matita è la Luna e la tua testa è la Terra.",
            "Girati verso la lampada e tieni la pallina con il braccio teso. Chiudi un occhio e copri la lampada con la pallina. Se la lampada non è coperta del tutto, avvicina un po’ la pallina all’occhio. Questa è un’eclissi di Sole.",
            "Volta le spalle alla lampada e metti la pallina nell’ombra della tua testa. La pallina si oscura. Questa è un’eclissi di Luna.",
            "Resta lì e solleva la pallina sopra l’ombra della tua testa. Guarda se il lato rivolto verso di te si illumina di nuovo. Poi girati ancora verso la lampada, tieni la pallina un po’ più in alto della lampada e trova una posizione in cui non la copre."
          ]
        ],
        [
          "p",
          "L’ultimo passaggio è quello importante. Anche quando la pallina è dalla parte della lampada o proprio dalla parte opposta, basta che sia un po’ troppo in alto o in basso perché non venga coperto nulla. Di solito la Luna vera passa oltre proprio così."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: non guardare mai il Sole a occhio nudo, nemmeno durante un’eclissi parziale o anulare. L’unica eccezione è il breve momento di un’eclissi totale in cui il Sole è completamente coperto. Devi esserti rimesso gli occhiali prima che torni la luce intensa del Sole, quindi osserva solo insieme a un adulto che sappia quando è sicuro farlo. Gli occhiali da sole, le pellicole fotografiche e il vetro affumicato non proteggono gli occhi. Usa occhiali per l’osservazione del Sole conformi alla norma internazionale ISO 12312-2, e non guardare mai in un telescopio, un binocolo o una fotocamera mentre li indossi. Un’eclissi di Luna si può guardare a occhio nudo senza pericolo. Durante l’esperimento, non fissare una lampadina molto luminosa e non toccare una lampada calda."
        ],
        [
          "h2",
          "Che cosa è successo?"
        ],
        [
          "p",
          "Entrambi i tipi di eclissi sono <a href=\"/it/learn/straight-light/\">ombre, che si formano perché la luce va in linea retta</a>. Il Sole non è un punto, ma una grande sorgente di luce, perciò le ombre della Luna e della Terra hanno due parti. La parte centrale scura, dove il Sole è nascosto del tutto, è il <strong>cono d’ombra</strong>. La parte più chiara intorno, dove è nascosto solo un pezzo del Sole, è la <strong>penombra</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-it.svg",
            "alt": "Figura: in alto, un’eclissi di Sole. Da sinistra a destra, il Sole, la Luna e la Terra sono allineati. Il cono d’ombra della Luna, scuro, si restringe fino a toccare una parte piccolissima della Terra, e la penombra, più chiara, cade su una zona più ampia tutto intorno. In basso, un’eclissi di Luna. Da sinistra a destra, il Sole, la Terra e la Luna sono allineati. La Luna, che appare rossa, è completamente dentro l’ampio cono d’ombra che si estende dietro la Terra. Le dimensioni e le distanze non sono in scala.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Come fa la piccola Luna a coprire il Sole?"
        ],
        [
          "p",
          "Il Sole è circa 400 volte più largo della Luna, ma è anche circa 400 volte più lontano da noi. Nel cielo i due sembrano quasi della stessa grandezza. Quello che per la moneta e il piatto era 10 volte, per la Luna e il Sole è 400 volte."
        ],
        [
          "p",
          "La distanza tra la Luna e la Terra cambia un po’. Quando la Luna è abbastanza vicina da nascondere tutto il Sole, vediamo un’<strong>eclissi totale di Sole</strong>. Quando è troppo lontana per coprirlo e intorno resta un anello luminoso, l’eclissi è <strong>anulare</strong>. Quando la Luna copre solo un lato del Sole, l’eclissi è <strong>parziale</strong>."
        ],
        [
          "h3",
          "Perché non c’è un’eclissi ogni mese?"
        ],
        [
          "p",
          "Circa una volta al mese la Luna passa dalla parte del cielo in cui si trova il Sole (luna nuova) e, sempre circa una volta al mese, dalla parte opposta (luna piena). Ma il percorso della Luna intorno alla Terra è inclinato di circa 5 gradi rispetto a quello della Terra intorno al Sole. Nella maggior parte dei mesi la luna nuova passa sopra o sotto il Sole, e la luna piena passa sopra o sotto l’ombra della Terra. Un’eclissi avviene solo quando la luna nuova o la luna piena cade vicino al punto in cui i due percorsi si incrociano."
        ],
        [
          "h3",
          "Perché la Luna diventa rossa in un’eclissi di Luna?"
        ],
        [
          "p",
          "Quando è completamente dentro il cono d’ombra della Terra, spesso la Luna non sparisce, ma appare di un rosso cupo. Quando la luce del Sole attraversa l’aria sfiorando il bordo della Terra, la luce blu viene <a href=\"/it/learn/scattering/\">diffusa</a> e si perde per strada. La luce rossa che resta viene leggermente <a href=\"/it/learn/refraction/\">deviata</a> dall’aria e raggiunge la Luna dentro l’ombra. Se in quel momento tu fossi sulla Luna, vedresti un anello color tramonto intorno a una Terra nera."
        ],
        [
          "h3",
          "Le due eclissi a confronto"
        ],
        [
          "table",
          [
            [
              "Che cosa confrontiamo",
              "Eclissi di Sole",
              "Eclissi di Luna"
            ],
            [
              "Ordine di allineamento",
              "Sole, Luna, Terra",
              "Sole, Terra, Luna"
            ],
            [
              "Posizione della Luna",
              "Luna nuova (dalla parte del Sole)",
              "Luna piena (dalla parte opposta al Sole)"
            ],
            [
              "Dove si può vedere",
              "Dove passa l’ombra della Luna; quella totale solo in una fascia stretta",
              "Ovunque la Luna sia sopra l’orizzonte in quel momento"
            ],
            [
              "Quanto dura la fase totale",
              "Al massimo circa 7 minuti e mezzo in uno stesso luogo",
              "Fino a circa 1 ora e 45 minuti"
            ],
            [
              "Protezione per gli occhi",
              "Servono occhiali per l’osservazione del Sole, tranne mentre il Sole è completamente coperto",
              "Si può guardare a occhio nudo senza pericolo"
            ]
          ]
        ],
        [
          "h3",
          "Un errore comune"
        ],
        [
          "p",
          "Non è vero che la falce di luna o la mezzaluna sono l’ombra della Terra che copre una parte della Luna. La metà della Luna rivolta verso il Sole è sempre illuminata, e la forma che vediamo dipende dal lato da cui guardiamo quella metà illuminata. L’ombra della Terra cade sulla Luna solo durante un’eclissi di Luna, e questo succede soltanto con la luna piena."
        ],
        [
          "h2",
          "Che cosa ti fa vedere un’eclissi"
        ],
        [
          "ul",
          [
            "<strong>Falci di luce sotto un albero</strong>: durante un’eclissi parziale di Sole, i piccoli spazi tra le foglie funzionano come forellini e proiettano a terra immagini del Sole «morsicato». Guardi per terra dando le spalle al Sole, quindi non c’è pericolo.",
            "<strong>La corona</strong>: quando un’eclissi totale nasconde la faccia luminosa del Sole, la sua atmosfera esterna, che di solito si perde nel bagliore, appare come un chiarore bianco.",
            "<strong>Una prova che la Terra è rotonda</strong>: il bordo dell’ombra della Terra sulla Luna è sempre curvo. Nell’antica Grecia, Aristotele lo indicò come una ragione per pensare che la Terra sia rotonda."
          ]
        ],
        [
          "h2",
          "Una scena del gioco"
        ],
        [
          "p",
          "Nel puzzle di luce PRISM di A Driven non ci sono né il Sole né la Luna, e nessun campo di gioco mostra un’eclissi. In comune c’è la domanda su che cosa si trova lungo il percorso della luce. Nel gioco una parete ferma un raggio solo quando è sul suo percorso. Se la parete è spostata anche di una sola casella, la luce tira dritto, un po’ come non c’è eclissi di Sole quando la Luna passa leggermente di lato rispetto al Sole. Negli <a href=\"/it/daily/\">enigmi del giorno</a>, cerca che cosa si trova sul percorso di ogni raggio. In alcuni giorni non ci sono pareti."
        ]
      ],
      "check": [
        {
          "q": "Che differenza c’è tra un’eclissi di Sole e una di Luna?",
          "a": "In un’eclissi di Sole la Luna è tra il Sole e la Terra e copre il Sole. In un’eclissi di Luna la Terra è tra il Sole e la Luna, e la Luna entra nell’ombra della Terra. L’eclissi di Sole avviene con la luna nuova, quella di Luna con la luna piena."
        },
        {
          "q": "La Luna è molto più piccola del Sole. Come fa a coprirlo tutto?",
          "a": "Il Sole è circa 400 volte più largo della Luna, ma è anche circa 400 volte più lontano, quindi nel cielo sembrano quasi della stessa grandezza. Quando la Luna è un po’ più lontana da noi, non riesce a coprire tutto il Sole e resta un anello: è un’eclissi anulare."
        },
        {
          "q": "Perché le eclissi non avvengono ogni mese?",
          "a": "Il percorso della Luna intorno alla Terra è inclinato di circa 5 gradi rispetto a quello della Terra intorno al Sole. Nella maggior parte dei mesi la Luna passa sopra o sotto il Sole, oppure sopra o sotto l’ombra della Terra."
        },
        {
          "q": "Perché la Luna appare rossa durante un’eclissi totale di Luna?",
          "a": "Quando la luce del Sole attraversa l’aria intorno alla Terra, la luce blu viene diffusa e si perde per strada. La luce rossa che resta viene deviata dall’aria dentro l’ombra della Terra e illumina la Luna."
        }
      ],
      "differs": [
        "Nel gioco una sorgente di luce emette una sola linea di luce senza larghezza, quindi non ci sono né cono d’ombra né penombra. Il Sole vero è una sorgente di luce estesa, quindi ci sono luoghi in cui ne è nascosta solo una parte.",
        "Nel gioco la luce che incontra una parete finisce lì del tutto. In una vera eclissi di Luna, un po’ di luce rossa deviata dall’aria entra nell’ombra.",
        "I pezzi del gioco non cambiano mai casella; solo alcuni, come gli specchi, ruotano sul posto. Una vera eclissi comincia e finisce perché la Luna e la Terra si muovono.",
        "La figura e gli esperimenti di questa pagina non rispettano le dimensioni e le distanze reali. Se la Terra fosse una palla di 24 cm di diametro, la Luna misurerebbe circa 6,5 cm e si troverebbe a circa 7 m."
      ]
    },
    'pt-BR': {
      "title": "Eclipses solares e lunares",
      "seoTitle": "Eclipse solar e lunar: diferenças, causas e por que não há um todo mês | PRISM",
      "subtitle": "Eclipses em miniatura com uma moeda e uma bola · conceito de ciências",
      "desc": "No eclipse solar, a Lua cobre o Sol; no lunar, a Lua entra na sombra da Terra. Reproduza os dois com uma moeda, um prato, uma luminária e uma bola, e descubra por que eles não acontecem todo mês e por que a Lua fica vermelha.",
      "definition": "Um eclipse solar acontece quando a Lua passa entre o Sol e a Terra e cobre o Sol, e um eclipse lunar acontece quando a Lua entra na sombra da Terra e escurece. No eclipse solar, a ordem é Sol, Lua, Terra; no lunar, é Sol, Terra, Lua, e nos dois casos eles ficam quase em linha reta.",
      "level": "Do fim dos anos iniciais aos anos finais do Ensino Fundamental",
      "minutes": "25 minutos",
      "materials": "Uma moeda, um prato redondo cerca de 10 vezes mais largo que a moeda (para uma moeda de 50 centavos, que tem 2,3 cm, um prato de uns 23 cm), uma fita métrica e algo para apoiar o prato em pé. Para o segundo experimento: uma luminária com cúpula, uma bola branca de 5 a 8 cm de diâmetro, por exemplo de isopor, um lápis para prendê-la na ponta e um cômodo escuro.",
      "curriculum": "Nos Estados Unidos, o padrão NGSS MS-ESS1-1 pede que os estudantes do equivalente aos anos finais do Ensino Fundamental usem um modelo do sistema Terra-Sol-Lua para descrever as fases da Lua, os eclipses e as estações do ano. No currículo da Coreia do Sul, os eclipses fazem parte da unidade sobre o Sistema Solar, do 7º ao 9º ano.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "O primeiro experimento mostra como a pequena Lua consegue cobrir o enorme Sol. O segundo mostra quando acontece um eclipse solar e quando acontece um lunar. Nenhum dos dois usa o Sol de verdade."
        ],
        [
          "h3",
          "1. Cubra um prato com uma moeda"
        ],
        [
          "ol",
          [
            "Apoie o prato em pé na altura dos olhos e fique a uns 5 m de distância. O prato é o Sol e a moeda é a Lua.",
            "Feche um olho. Segure a moeda a uns 50 cm do olho aberto e alinhe-a com o prato. Anote quanto do prato fica escondido.",
            "Aproxime um pouco a moeda do olho e depois estique o braço para afastá-la um pouco. Observe o que acontece na borda do prato. Se o seu braço for curto demais, deixe a moeda onde está e dê um passo na direção do prato."
          ]
        ],
        [
          "p",
          "A uns 50 cm, a moeda cobre o prato quase exatamente. O prato é 10 vezes mais largo que a moeda, mas também está 10 vezes mais longe, então os dois parecem ter o mesmo tamanho. Se você aproxima a moeda, o prato some inteiro; se afasta, o prato aparece como um anel em volta da moeda."
        ],
        [
          "h3",
          "2. Faça os dois eclipses com uma luminária e uma bola"
        ],
        [
          "ol",
          [
            "Escureça o cômodo e acenda a luminária na altura dos olhos. Fique a uns 2 m dela. A luminária é o Sol, a bola no lápis é a Lua e a sua cabeça é a Terra.",
            "Fique de frente para a luminária e segure a bola com o braço esticado. Feche um olho e cubra a luminária com a bola. Se a luminária não ficar toda coberta, aproxime um pouco a bola do olho. Isso é um eclipse solar.",
            "Vire-se de costas para a luminária e coloque a bola na sombra da sua cabeça. A bola escurece. Isso é um eclipse lunar.",
            "Continue ali e levante a bola acima da sombra da sua cabeça. Veja se o lado virado para você volta a ficar iluminado. Depois, fique de novo de frente para a luminária, segure a bola um pouco mais alto que ela e encontre uma posição em que a luminária não fique coberta."
          ]
        ],
        [
          "p",
          "O último passo é o mais importante. Mesmo quando a bola está do lado da luminária ou bem do lado oposto, basta ela ficar um pouco alta ou um pouco baixa demais para nada ser coberto. É assim que a Lua de verdade costuma passar."
        ],
        [
          "note",
          "<strong>Segurança</strong>: nunca olhe para o Sol a olho nu, nem mesmo durante um eclipse parcial ou anular. A única exceção é o curto momento de um eclipse total em que o Sol está totalmente coberto. Você precisa estar de novo com os óculos antes que a luz forte do Sol volte, por isso só observe com um adulto que saiba quando é seguro. Óculos escuros, filme fotográfico e vidro esfumaçado não protegem os olhos. Use óculos próprios para observar o Sol que sigam a norma internacional ISO 12312-2, e nunca olhe por um telescópio, um binóculo ou uma câmera enquanto estiver com eles. Um eclipse lunar pode ser visto a olho nu sem perigo. No experimento, não fique olhando fixamente para uma lâmpada forte nem toque em uma luminária quente."
        ],
        [
          "h2",
          "O que aconteceu?"
        ],
        [
          "p",
          "Os dois tipos de eclipse são <a href=\"/pt-BR/learn/straight-light/\">sombras, que se formam porque a luz anda em linha reta</a>. O Sol não é um ponto, e sim uma fonte de luz grande, por isso as sombras da Lua e da Terra têm duas partes. A parte escura do meio, onde o Sol fica todo escondido, é a <strong>umbra</strong>. A parte mais clara em volta, onde só um pedaço do Sol fica escondido, é a <strong>penumbra</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-pt-BR.svg",
            "alt": "Figura: em cima, um eclipse solar. Da esquerda para a direita, o Sol, a Lua e a Terra estão alinhados. A umbra da Lua, escura, vai se estreitando até tocar uma parte muito pequena da Terra, e a penumbra, mais clara, cai sobre uma área maior em volta. Embaixo, um eclipse lunar. Da esquerda para a direita, o Sol, a Terra e a Lua estão alinhados. A Lua, que aparece vermelha, está totalmente dentro da umbra larga que se estende atrás da Terra. Os tamanhos e as distâncias não estão em escala.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Como a pequena Lua consegue cobrir o Sol?"
        ],
        [
          "p",
          "O Sol é cerca de 400 vezes mais largo que a Lua, mas também está cerca de 400 vezes mais longe de nós. No céu, os dois parecem ter quase o mesmo tamanho. O que era 10 vezes para a moeda e o prato é 400 vezes para a Lua e o Sol."
        ],
        [
          "p",
          "A distância entre a Lua e a Terra muda um pouco. Quando a Lua está perto o bastante para esconder o Sol inteiro, vemos um <strong>eclipse solar total</strong>. Quando está longe demais para cobri-lo e sobra um anel brilhante em volta, o eclipse é <strong>anular</strong>. Quando a Lua cobre só um lado do Sol, o eclipse é <strong>parcial</strong>."
        ],
        [
          "h3",
          "Por que não há um eclipse todo mês?"
        ],
        [
          "p",
          "Mais ou menos uma vez por mês, a Lua passa pelo lado do céu em que está o Sol (lua nova) e, também uma vez por mês, pelo lado oposto (lua cheia). Mas o caminho da Lua em volta da Terra é inclinado cerca de 5 graus em relação ao caminho da Terra em volta do Sol. Na maioria dos meses, a lua nova passa acima ou abaixo do Sol, e a lua cheia passa acima ou abaixo da sombra da Terra. Só há eclipse quando a lua nova ou a lua cheia acontece perto de onde os dois caminhos se cruzam."
        ],
        [
          "h3",
          "Por que a Lua fica vermelha no eclipse lunar?"
        ],
        [
          "p",
          "Quando está totalmente dentro da umbra da Terra, muitas vezes a Lua não some: ela aparece em um vermelho apagado. Quando a luz do Sol passa de raspão pelo ar em volta da Terra, a luz azul é <a href=\"/pt-BR/learn/scattering/\">espalhada</a> e se perde no caminho. A luz vermelha que sobra é levemente <a href=\"/pt-BR/learn/refraction/\">desviada</a> pelo ar e chega à Lua dentro da sombra. Se você estivesse na Lua nesse momento, veria um anel cor de pôr do sol em volta de uma Terra preta."
        ],
        [
          "h3",
          "Os dois lado a lado"
        ],
        [
          "table",
          [
            [
              "O que comparar",
              "Eclipse solar",
              "Eclipse lunar"
            ],
            [
              "Ordem na linha",
              "Sol, Lua, Terra",
              "Sol, Terra, Lua"
            ],
            [
              "Posição da Lua",
              "Lua nova (do lado do Sol)",
              "Lua cheia (do lado oposto ao Sol)"
            ],
            [
              "Onde dá para ver",
              "Onde a sombra da Lua passa; o total, só em uma faixa estreita",
              "Em qualquer lugar onde a Lua esteja no céu na hora"
            ],
            [
              "Quanto dura a fase total",
              "No máximo uns 7 minutos e meio em um mesmo lugar",
              "Até cerca de 1 hora e 45 minutos"
            ],
            [
              "Proteção para os olhos",
              "Precisa de óculos próprios para observar o Sol, exceto enquanto ele está totalmente coberto",
              "Pode ser visto a olho nu sem perigo"
            ]
          ]
        ],
        [
          "h3",
          "Uma confusão comum"
        ],
        [
          "p",
          "Não é verdade que a lua crescente ou a meia-lua sejam a sombra da Terra cobrindo parte da Lua. A metade da Lua virada para o Sol está sempre iluminada, e a forma que vemos depende do lado de onde olhamos essa metade iluminada. A sombra da Terra só cai sobre a Lua durante um eclipse lunar, e isso só acontece na lua cheia."
        ],
        [
          "h2",
          "O que um eclipse mostra para você"
        ],
        [
          "ul",
          [
            "<strong>Meias-luas debaixo de uma árvore</strong>: durante um eclipse solar parcial, os pequenos vãos entre as folhas funcionam como furinhos e projetam no chão imagens do Sol “mordido”. Você olha para o chão, de costas para o Sol, então não há perigo.",
            "<strong>A coroa</strong>: quando um eclipse total esconde a face brilhante do Sol, a atmosfera externa dele, que normalmente some no clarão, aparece como um brilho branco.",
            "<strong>Uma evidência de que a Terra é redonda</strong>: a borda da sombra da Terra na Lua é sempre curva. Na Grécia Antiga, Aristóteles apontou isso como um motivo para pensar que a Terra é redonda."
          ]
        ],
        [
          "h2",
          "Uma cena do jogo"
        ],
        [
          "p",
          "O quebra-cabeça de luz PRISM, da A Driven, não tem Sol nem Lua, nem um tabuleiro com eclipse. O que há em comum é a pergunta sobre o que está no caminho da luz. No jogo, uma parede só bloqueia um feixe quando está no caminho dele. Se a parede estiver uma única casa para o lado, a luz passa direto, assim como não há eclipse solar quando a Lua passa um pouco ao lado do Sol. Nos <a href=\"/pt-BR/daily/\">quebra-cabeças de luz do dia</a>, procure o que está no caminho de cada feixe. Em alguns dias não há paredes."
        ]
      ],
      "check": [
        {
          "q": "Qual é a diferença entre um eclipse solar e um lunar?",
          "a": "No eclipse solar, a Lua está entre o Sol e a Terra e cobre o Sol. No eclipse lunar, a Terra está entre o Sol e a Lua, e a Lua entra na sombra da Terra. O eclipse solar acontece na lua nova, e o lunar, na lua cheia."
        },
        {
          "q": "A Lua é muito menor que o Sol. Como ela consegue cobrir o Sol inteiro?",
          "a": "O Sol é cerca de 400 vezes mais largo que a Lua, mas também está cerca de 400 vezes mais longe, então os dois parecem ter quase o mesmo tamanho no céu. Quando a Lua está um pouco mais longe de nós, ela não consegue cobrir o Sol inteiro e sobra um anel: é um eclipse anular."
        },
        {
          "q": "Por que não acontecem eclipses todo mês?",
          "a": "O caminho da Lua em volta da Terra é inclinado cerca de 5 graus em relação ao caminho da Terra em volta do Sol. Na maioria dos meses, a Lua passa acima ou abaixo do Sol, ou acima ou abaixo da sombra da Terra."
        },
        {
          "q": "Por que a Lua parece vermelha durante um eclipse lunar total?",
          "a": "Quando a luz do Sol atravessa o ar em volta da Terra, a luz azul é espalhada e se perde no caminho. A luz vermelha que sobra é desviada pelo ar para dentro da sombra da Terra e ilumina a Lua."
        }
      ],
      "differs": [
        "No jogo, uma fonte de luz emite uma única linha de luz sem largura, por isso não há umbra nem penumbra. O Sol de verdade é uma fonte de luz larga, então há lugares onde só uma parte dele fica escondida.",
        "No jogo, a luz que encontra uma parede termina ali por completo. Em um eclipse lunar de verdade, um pouco de luz vermelha desviada pelo ar entra na sombra.",
        "As peças do jogo nunca mudam de casa; só algumas, como os espelhos, giram no lugar. Um eclipse de verdade começa e termina porque a Lua e a Terra se movem.",
        "A figura e os experimentos desta página não respeitam os tamanhos e as distâncias reais. Se a Terra fosse uma bola de 24 cm de diâmetro, a Lua teria uns 6,5 cm e estaria a uns 7 m de distância."
      ]
    },
    'id': {
      "title": "Gerhana matahari dan gerhana bulan",
      "seoTitle": "Gerhana matahari dan gerhana bulan: penyebab dan mengapa tidak tiap bulan | PRISM",
      "subtitle": "Percobaan model dengan koin dan bola · konsep pelajaran sains",
      "desc": "Pada gerhana matahari, Bulan menutupi Matahari; pada gerhana bulan, Bulan masuk ke bayangan Bumi. Tirukan keduanya dengan koin, piring, lampu, dan bola, lalu cari tahu mengapa gerhana tidak terjadi tiap bulan dan mengapa Bulan memerah.",
      "definition": "Gerhana matahari adalah peristiwa ketika Bulan lewat di antara Matahari dan Bumi sehingga menutupi Matahari, sedangkan gerhana bulan adalah peristiwa ketika Bulan masuk ke dalam bayangan Bumi sehingga menjadi gelap. Urutannya pada gerhana matahari adalah Matahari, Bulan, Bumi, dan pada gerhana bulan Matahari, Bumi, Bulan, masing-masing hampir dalam satu garis lurus.",
      "level": "SD kelas atas sampai SMP",
      "minutes": "25 menit",
      "materials": "Satu koin, satu piring bundar yang diameternya sekitar 10 kali diameter koin (untuk koin berdiameter 2,4 cm, piring sekitar 24 cm), pita ukur, dan penyangga supaya piring bisa berdiri. Untuk percobaan kedua: satu lampu bertudung, satu bola putih berdiameter 5–8 cm, misalnya bola styrofoam, pensil untuk menancapkan bola itu, dan ruangan yang gelap.",
      "curriculum": "Standar NGSS Amerika Serikat MS-ESS1-1 meminta siswa SMP memakai model sistem Bumi, Matahari, dan Bulan untuk menjelaskan fase Bulan, gerhana, dan musim. Dalam kurikulum Korea, gerhana dipelajari di SMP pada bab tata surya.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Percobaan pertama menunjukkan bagaimana Bulan yang kecil bisa menutupi Matahari yang sangat besar. Percobaan kedua menunjukkan kapan terjadi gerhana matahari dan kapan terjadi gerhana bulan. Keduanya tidak memakai Matahari yang sebenarnya."
        ],
        [
          "h3",
          "1. Menutupi piring dengan koin"
        ],
        [
          "ol",
          [
            "Dirikan piring setinggi mata, lalu berdirilah sekitar 5 m dari piring itu. Piring adalah Matahari dan koin adalah Bulan.",
            "Tutup satu mata. Pegang koin sekitar 50 cm di depan mata yang terbuka dan sejajarkan dengan piring. Catat seberapa banyak bagian piring yang tertutup.",
            "Dekatkan koin sedikit ke mata, lalu rentangkan lengan supaya koin sedikit lebih jauh. Perhatikan apa yang terjadi pada tepi piring. Jika lenganmu kurang panjang, biarkan koin di tempatnya dan majulah satu langkah ke arah piring."
          ]
        ],
        [
          "p",
          "Pada jarak sekitar 50 cm, koin menutupi piring hampir pas. Piring itu 10 kali lebih lebar daripada koin, tetapi juga 10 kali lebih jauh, jadi keduanya tampak sama besar. Jika koin didekatkan, seluruh piring tersembunyi; jika dijauhkan, piring terlihat seperti cincin di sekeliling koin."
        ],
        [
          "h3",
          "2. Membuat kedua gerhana dengan lampu dan bola"
        ],
        [
          "ol",
          [
            "Gelapkan ruangan dan nyalakan lampu setinggi mata. Berdirilah sekitar 2 m dari lampu. Lampu adalah Matahari, bola di ujung pensil adalah Bulan, dan kepalamu adalah Bumi.",
            "Menghadaplah ke lampu dan pegang bola dengan lengan terentang. Tutup satu mata, lalu tutupi lampu dengan bola. Jika lampu belum tertutup seluruhnya, dekatkan bola sedikit ke matamu. Inilah gerhana matahari.",
            "Berbaliklah membelakangi lampu dan masukkan bola ke dalam bayangan kepalamu. Bola menjadi gelap. Inilah gerhana bulan.",
            "Tetap di tempat itu, angkat bola sampai berada di atas bayangan kepalamu. Lihat apakah sisi yang menghadapmu terang kembali. Setelah itu, menghadaplah ke lampu lagi, pegang bola sedikit lebih tinggi daripada lampu, dan cari posisi yang membuat lampu tidak tertutup."
          ]
        ],
        [
          "p",
          "Langkah terakhir inilah yang penting. Walaupun bola berada di sisi yang sama dengan lampu atau tepat di sisi seberangnya, jika letaknya sedikit saja terlalu tinggi atau terlalu rendah, tidak ada yang tertutup. Bulan yang sebenarnya pun biasanya lewat seperti ini."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: jangan pernah melihat Matahari dengan mata telanjang, termasuk saat gerhana sebagian atau gerhana cincin. Satu-satunya pengecualian adalah waktu singkat pada gerhana total ketika Matahari tertutup sepenuhnya. Kacamata harus sudah kamu pakai lagi sebelum cahaya Matahari yang terang muncul kembali, jadi amatilah hanya bersama orang dewasa yang tahu kapan saatnya aman. Kacamata hitam, film foto, dan kaca yang dihitamkan dengan jelaga tidak melindungi matamu. Pakailah kacamata khusus pengamatan Matahari yang memenuhi standar internasional ISO 12312-2, dan jangan pernah melihat lewat teleskop, binokular, atau kamera sambil memakai kacamata itu. Gerhana bulan aman dilihat dengan mata telanjang. Dalam percobaan, jangan menatap bohlam yang terang terlalu lama dan jangan menyentuh lampu yang panas."
        ],
        [
          "h2",
          "Apa yang terjadi?"
        ],
        [
          "p",
          "Kedua jenis gerhana adalah <a href=\"/id/learn/straight-light/\">bayangan yang terbentuk karena cahaya merambat lurus</a>. Matahari bukan sebuah titik, melainkan sumber cahaya yang besar, sehingga bayangan Bulan dan Bumi memiliki dua bagian. Bagian tengah yang gelap, tempat seluruh Matahari tertutup, disebut <strong>umbra</strong>. Bagian yang lebih terang di sekelilingnya, tempat hanya sebagian Matahari yang tertutup, disebut <strong>penumbra</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-id.svg",
            "alt": "Gambar: Di bagian atas ada gerhana matahari. Dari kiri ke kanan, Matahari, Bulan, dan Bumi berada dalam satu garis. Umbra Bulan yang gelap makin menyempit sampai menyentuh bagian Bumi yang sangat kecil, sedangkan penumbra yang lebih terang jatuh di daerah yang lebih luas di sekelilingnya. Di bagian bawah ada gerhana bulan. Dari kiri ke kanan, Matahari, Bumi, dan Bulan berada dalam satu garis. Bulan yang tampak merah berada sepenuhnya di dalam umbra lebar yang memanjang di belakang Bumi. Ukuran dan jarak tidak sesuai skala sebenarnya.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Bagaimana Bulan yang kecil bisa menutupi Matahari?"
        ],
        [
          "p",
          "Diameter Matahari sekitar 400 kali diameter Bulan, tetapi jaraknya dari kita juga sekitar 400 kali lebih jauh. Di langit, keduanya tampak hampir sama besar. Angka 10 kali pada koin dan piring menjadi 400 kali pada Bulan dan Matahari."
        ],
        [
          "p",
          "Jarak antara Bulan dan Bumi sedikit berubah-ubah. Jika Bulan cukup dekat untuk menutupi seluruh Matahari, kita melihat <strong>gerhana matahari total</strong>. Jika Bulan terlalu jauh untuk menutupi seluruh Matahari sehingga tersisa cincin terang di sekelilingnya, terjadilah <strong>gerhana matahari cincin</strong>. Jika Bulan hanya menutupi salah satu sisi Matahari, namanya <strong>gerhana matahari sebagian</strong>."
        ],
        [
          "h3",
          "Mengapa gerhana tidak terjadi setiap bulan?"
        ],
        [
          "p",
          "Kira-kira sebulan sekali Bulan melewati sisi langit tempat Matahari berada (bulan baru), dan kira-kira sebulan sekali pula ia melewati sisi yang berlawanan (bulan purnama). Namun, lintasan Bulan mengelilingi Bumi miring sekitar 5 derajat terhadap lintasan Bumi mengelilingi Matahari. Karena itu, biasanya Bulan pada fase bulan baru lewat di atas atau di bawah Matahari, dan bulan purnama lewat di atas atau di bawah bayangan Bumi. Gerhana hanya terjadi jika bulan baru atau purnama berlangsung di dekat titik perpotongan kedua lintasan itu."
        ],
        [
          "h3",
          "Mengapa Bulan menjadi merah saat gerhana bulan?"
        ],
        [
          "p",
          "Bulan yang seluruhnya berada di dalam umbra Bumi sering kali tidak lenyap, tetapi tampak merah redup. Ketika sinar matahari menembus lapisan udara di tepi Bumi, cahaya biru <a href=\"/id/learn/scattering/\">dihamburkan</a>. Cahaya merah yang tersisa sedikit <a href=\"/id/learn/refraction/\">dibelokkan</a> oleh udara dan mencapai Bulan di dalam bayangan. Seandainya saat itu kamu berdiri di Bulan, kamu akan melihat cincin berwarna senja di sekeliling Bumi yang hitam."
        ],
        [
          "h3",
          "Perbandingan singkat"
        ],
        [
          "table",
          [
            [
              "Yang dibandingkan",
              "Gerhana matahari",
              "Gerhana bulan"
            ],
            [
              "Urutan dalam garis",
              "Matahari, Bulan, Bumi",
              "Matahari, Bumi, Bulan"
            ],
            [
              "Posisi Bulan",
              "Bulan baru (di sisi Matahari)",
              "Bulan purnama (berlawanan dengan Matahari)"
            ],
            [
              "Tempat terlihat",
              "Di daerah yang dilewati bayangan Bulan; gerhana total hanya di jalur yang sempit",
              "Di mana pun Bulan sedang berada di atas cakrawala"
            ],
            [
              "Lama fase total",
              "Paling lama sekitar 7 menit 30 detik di satu tempat",
              "Paling lama sekitar 1 jam 45 menit"
            ],
            [
              "Pelindung mata",
              "Perlu kacamata khusus pengamatan Matahari, kecuali selama Matahari tertutup sepenuhnya",
              "Aman dengan mata telanjang"
            ]
          ]
        ],
        [
          "h3",
          "Salah kaprah yang umum"
        ],
        [
          "p",
          "Tidak benar bahwa bulan sabit atau bulan separuh terjadi karena bayangan Bumi menutupi sebagian Bulan. Separuh Bulan yang menghadap Matahari selalu terang, dan bentuk yang kita lihat bergantung pada sisi mana kita memandang separuh yang terang itu. Bayangan Bumi hanya jatuh di Bulan saat gerhana bulan, dan gerhana bulan hanya terjadi saat purnama."
        ],
        [
          "h2",
          "Yang bisa kamu lihat saat gerhana"
        ],
        [
          "ul",
          [
            "<strong>Bentuk sabit di bawah pohon</strong>: saat gerhana matahari sebagian, celah-celah kecil di antara daun bekerja seperti lubang jarum dan memproyeksikan gambar Matahari yang tampak tergigit ke tanah. Kamu melihat ke tanah sambil membelakangi Matahari, jadi ini aman.",
            "<strong>Korona</strong>: ketika gerhana total menutupi permukaan Matahari yang terang, atmosfer luarnya, yang biasanya kalah oleh silaunya, tampak sebagai pendar putih.",
            "<strong>Bukti bahwa Bumi bulat</strong>: tepi bayangan Bumi di permukaan Bulan selalu melengkung. Di Yunani kuno, Aristoteles menyebut hal ini sebagai salah satu alasan untuk berpendapat bahwa Bumi bulat."
          ]
        ],
        [
          "h2",
          "Adegan dalam game"
        ],
        [
          "p",
          "Di PRISM, puzzle cahaya buatan A Driven, tidak ada Matahari atau Bulan, dan tidak ada papan bertema gerhana. Yang sama adalah pertanyaannya: apa yang berada di jalur cahaya? Dinding dalam game hanya menghentikan berkas cahaya jika berada di jalurnya. Jika dinding itu bergeser satu petak saja ke samping, cahaya lewat begitu saja, mirip seperti gerhana matahari yang tidak terjadi ketika Bulan lewat sedikit di samping Matahari. Di <a href=\"/id/daily/\">puzzle cahaya hari ini</a>, perhatikan apa yang berada di jalur setiap berkas cahaya. Pada hari tertentu tidak ada dinding sama sekali."
        ]
      ],
      "check": [
        {
          "q": "Apa perbedaan gerhana matahari dan gerhana bulan?",
          "a": "Pada gerhana matahari, Bulan berada di antara Matahari dan Bumi lalu menutupi Matahari. Pada gerhana bulan, Bumi berada di antara Matahari dan Bulan, dan Bulan masuk ke bayangan Bumi. Gerhana matahari terjadi saat bulan baru, sedangkan gerhana bulan terjadi saat purnama."
        },
        {
          "q": "Bulan jauh lebih kecil daripada Matahari. Bagaimana Bulan bisa menutupi seluruh Matahari?",
          "a": "Diameter Matahari sekitar 400 kali diameter Bulan, tetapi jaraknya juga sekitar 400 kali lebih jauh, sehingga keduanya tampak hampir sama besar di langit. Ketika Bulan sedikit lebih jauh dari kita, Bulan tidak bisa menutupi seluruh Matahari dan tersisa sebuah cincin: gerhana matahari cincin."
        },
        {
          "q": "Mengapa gerhana tidak terjadi setiap bulan?",
          "a": "Lintasan Bulan mengelilingi Bumi miring sekitar 5 derajat terhadap lintasan Bumi mengelilingi Matahari. Karena itu, biasanya Bulan lewat di atas atau di bawah Matahari, atau di atas atau di bawah bayangan Bumi."
        },
        {
          "q": "Mengapa Bulan tampak merah saat gerhana bulan total?",
          "a": "Ketika sinar matahari melewati udara di sekeliling Bumi, cahaya biru dihamburkan. Cahaya merah yang tersisa dibelokkan oleh udara ke dalam bayangan Bumi dan menerangi Bulan."
        }
      ],
      "differs": [
        "Sumber cahaya dalam game memancarkan satu garis cahaya tanpa lebar, jadi tidak ada umbra atau penumbra. Matahari yang sebenarnya adalah sumber cahaya yang lebar, sehingga ada tempat-tempat di mana hanya sebagian Matahari yang tertutup.",
        "Dalam game, cahaya yang mengenai dinding berakhir sepenuhnya di situ. Pada gerhana bulan yang sebenarnya, sebagian cahaya merah yang dibelokkan udara masuk ke dalam bayangan.",
        "Kepingan dalam game tidak pernah berpindah petak; hanya beberapa, seperti cermin, yang berputar di tempat. Gerhana yang sebenarnya dimulai dan berakhir karena Bulan dan Bumi bergerak.",
        "Gambar dan percobaan di halaman ini tidak mengikuti ukuran dan jarak yang sebenarnya. Seandainya Bumi adalah bola berdiameter 24 cm, Bulan akan berdiameter sekitar 6,5 cm dan berjarak sekitar 7 m."
      ]
    },
    'de': {
      "title": "Sonnenfinsternis und Mondfinsternis",
      "seoTitle": "Sonnenfinsternis und Mondfinsternis: Wie sie entstehen und warum nicht jeden Monat | PRISM",
      "subtitle": "Modellversuche mit Münze und Ball · Schulstoff Naturwissenschaften",
      "desc": "Bei einer Sonnenfinsternis verdeckt der Mond die Sonne, bei einer Mondfinsternis taucht er in den Erdschatten ein. Stell beides mit Münze, Teller, Lampe und Ball nach und finde heraus, warum das nicht jeden Monat passiert und warum der Mond rot wird.",
      "definition": "Eine Sonnenfinsternis entsteht, wenn der Mond zwischen Sonne und Erde hindurchzieht und die Sonne verdeckt; eine Mondfinsternis entsteht, wenn der Mond in den Schatten der Erde gerät und dunkel wird. Bei der Sonnenfinsternis ist die Reihenfolge Sonne, Mond, Erde, bei der Mondfinsternis Sonne, Erde, Mond, jeweils fast in einer geraden Linie.",
      "level": "Ab Ende der Grundschule bis Sekundarstufe I",
      "minutes": "25 Minuten",
      "materials": "Eine Münze, ein runder Teller mit etwa dem 10-fachen Durchmesser der Münze (bei einer 1-Euro-Münze mit gut 2,3 cm also etwa 23 bis 24 cm), ein Maßband und etwas, womit du den Teller aufrecht hinstellen kannst. Für den zweiten Versuch: eine Lampe mit Schirm, ein weißer Ball mit 5 bis 8 cm Durchmesser, zum Beispiel eine Styroporkugel, ein Bleistift, auf den du ihn steckst, und ein dunkler Raum.",
      "curriculum": "Der US-amerikanische Standard NGSS MS-ESS1-1 verlangt, dass Schülerinnen und Schüler der Mittelstufe mit einem Modell von Erde, Sonne und Mond die Mondphasen, Finsternisse und Jahreszeiten beschreiben. Im koreanischen Lehrplan gehören Finsternisse in der Mittelschule zum Thema Sonnensystem.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Der erste Versuch zeigt, wie der kleine Mond die riesige Sonne verdecken kann. Der zweite zeigt, wann es zu einer Sonnenfinsternis und wann es zu einer Mondfinsternis kommt. Die echte Sonne brauchst du für keinen der beiden."
        ],
        [
          "h3",
          "1. Einen Teller mit einer Münze verdecken"
        ],
        [
          "ol",
          [
            "Stell den Teller auf Augenhöhe auf und geh etwa 5 m weit weg. Der Teller ist die Sonne, die Münze ist der Mond.",
            "Schließ ein Auge. Halte die Münze etwa 50 cm vor das offene Auge, genau vor den Teller. Schreib auf, wie viel vom Teller verdeckt ist.",
            "Hol die Münze etwas näher ans Auge und streck dann den Arm aus, sodass sie etwas weiter weg ist. Achte darauf, was am Rand des Tellers passiert. Ist dein Arm zu kurz, lass die Münze, wo sie ist, und geh einen Schritt auf den Teller zu."
          ]
        ],
        [
          "p",
          "Bei etwa 50 cm verdeckt die Münze den Teller fast genau. Der Teller ist 10-mal so breit wie die Münze, aber auch 10-mal so weit entfernt. Deshalb sehen beide gleich groß aus. Holst du die Münze näher heran, verschwindet der ganze Teller; hältst du sie weiter weg, erscheint der Teller als Ring um die Münze."
        ],
        [
          "h3",
          "2. Beide Finsternisse mit Lampe und Ball nachstellen"
        ],
        [
          "ol",
          [
            "Mach den Raum dunkel und schalte die Lampe auf Augenhöhe ein. Stell dich etwa 2 m entfernt hin. Die Lampe ist die Sonne, der Ball auf dem Bleistift ist der Mond und dein Kopf ist die Erde.",
            "Schau zur Lampe und halte den Ball mit ausgestrecktem Arm vor dich. Schließ ein Auge und verdecke die Lampe mit dem Ball. Ist die Lampe nicht ganz verdeckt, hol den Ball etwas näher ans Auge. Das ist eine Sonnenfinsternis.",
            "Dreh der Lampe den Rücken zu und halte den Ball in den Schatten deines Kopfes. Der Ball wird dunkel. Das ist eine Mondfinsternis.",
            "Bleib so stehen und heb den Ball über den Schatten deines Kopfes. Schau, ob die Seite, die zu dir zeigt, wieder hell wird. Dreh dich dann noch einmal zur Lampe, halte den Ball etwas höher als die Lampe und such eine Stelle, an der die Lampe nicht verdeckt ist."
          ]
        ],
        [
          "p",
          "Der letzte Schritt ist der wichtigste. Auch wenn der Ball auf der Seite der Lampe oder genau gegenüber ist: Ist er nur ein wenig zu hoch oder zu tief, wird nichts verdeckt. Genau so zieht der echte Mond meistens vorbei."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Schau niemals mit bloßem Auge in die Sonne, auch nicht während einer partiellen oder ringförmigen Sonnenfinsternis. Die einzige Ausnahme ist die kurze Zeit bei einer totalen Sonnenfinsternis, in der die Sonne vollständig verdeckt ist. Du musst die Brille wieder aufhaben, bevor das helle Sonnenlicht zurückkommt. Beobachte deshalb nur zusammen mit einem Erwachsenen, der weiß, wann es ungefährlich ist. Sonnenbrillen, Filmstreifen und rußgeschwärztes Glas schützen deine Augen nicht. Benutze eine Sonnenfinsternisbrille, die der internationalen Norm ISO 12312-2 entspricht, und schau mit dieser Brille niemals durch ein Teleskop, ein Fernglas oder eine Kamera. Eine Mondfinsternis kannst du gefahrlos mit bloßem Auge beobachten. Starre beim Versuch nicht in eine helle Glühbirne und fass die heiße Lampe nicht an."
        ],
        [
          "h2",
          "Was ist passiert?"
        ],
        [
          "p",
          "Beide Arten von Finsternissen sind <a href=\"/de/learn/straight-light/\">Schatten, die entstehen, weil sich Licht geradlinig ausbreitet</a>. Die Sonne ist kein Punkt, sondern eine große Lichtquelle. Deshalb haben die Schatten von Mond und Erde zwei Teile. Der dunkle Bereich in der Mitte, in dem die ganze Sonne verdeckt ist, heißt <strong>Kernschatten</strong>. Der hellere Bereich ringsherum, in dem nur ein Teil der Sonne verdeckt ist, heißt <strong>Halbschatten</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-de.svg",
            "alt": "Abbildung: Oben eine Sonnenfinsternis. Von links nach rechts stehen Sonne, Mond und Erde in einer Linie. Der dunkle Kernschatten des Mondes wird immer schmaler, bis er eine sehr kleine Stelle der Erde trifft, und der hellere Halbschatten fällt auf ein größeres Gebiet ringsherum. Unten eine Mondfinsternis. Von links nach rechts stehen Sonne, Erde und Mond in einer Linie. Der rötlich aussehende Mond liegt vollständig in dem breiten Kernschatten, der sich hinter der Erde erstreckt. Größen und Abstände sind nicht maßstabsgetreu.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Wie kann der kleine Mond die Sonne verdecken?"
        ],
        [
          "p",
          "Der Durchmesser der Sonne ist etwa 400-mal so groß wie der des Mondes, aber sie ist auch etwa 400-mal so weit von uns entfernt. Am Himmel sehen beide fast gleich groß aus. Was bei Münze und Teller das 10-Fache war, ist bei Mond und Sonne das 400-Fache."
        ],
        [
          "p",
          "Der Abstand zwischen Mond und Erde ändert sich ein wenig. Ist der Mond nah genug, um die ganze Sonne zu verdecken, sehen wir eine <strong>totale Sonnenfinsternis</strong>. Ist er dafür zu weit weg und bleibt um ihn herum ein heller Ring übrig, ist es eine <strong>ringförmige Sonnenfinsternis</strong>. Verdeckt der Mond nur eine Seite der Sonne, ist es eine <strong>partielle Sonnenfinsternis</strong>."
        ],
        [
          "h3",
          "Warum gibt es nicht jeden Monat eine Finsternis?"
        ],
        [
          "p",
          "Etwa einmal im Monat steht der Mond am Himmel auf der Seite der Sonne (Neumond) und etwa einmal im Monat auf der gegenüberliegenden Seite (Vollmond). Die Bahn des Mondes um die Erde ist aber um etwa 5 Grad gegen die Bahn der Erde um die Sonne geneigt. In den meisten Monaten zieht der Neumond deshalb über oder unter der Sonne vorbei und der Vollmond über oder unter dem Schatten der Erde. Zu einer Finsternis kommt es nur, wenn Neumond oder Vollmond in der Nähe der Stellen eintritt, an denen sich die beiden Bahnen kreuzen."
        ],
        [
          "h3",
          "Warum wird der Mond bei einer Mondfinsternis rot?"
        ],
        [
          "p",
          "Liegt der Mond ganz im Kernschatten der Erde, verschwindet er oft nicht, sondern leuchtet dunkelrot. Wenn Sonnenlicht am Rand der Erde durch die Luft streift, wird das blaue Licht zur Seite <a href=\"/de/learn/scattering/\">gestreut</a>. Das übrige rote Licht wird von der Luft ein wenig <a href=\"/de/learn/refraction/\">gebrochen</a> und erreicht den Mond im Schatten. Würdest du in diesem Moment auf dem Mond stehen, sähest du um die schwarze Erde einen Ring in den Farben des Abendrots."
        ],
        [
          "h3",
          "Alles im Vergleich"
        ],
        [
          "table",
          [
            [
              "Vergleich",
              "Sonnenfinsternis",
              "Mondfinsternis"
            ],
            [
              "Reihenfolge",
              "Sonne, Mond, Erde",
              "Sonne, Erde, Mond"
            ],
            [
              "Stellung des Mondes",
              "Neumond (auf der Seite der Sonne)",
              "Vollmond (der Sonne gegenüber)"
            ],
            [
              "Wo man sie sieht",
              "Wo der Schatten des Mondes vorbeizieht; total nur in einem schmalen Streifen",
              "Überall, wo der Mond gerade am Himmel steht"
            ],
            [
              "Dauer der Totalität",
              "An einem Ort höchstens etwa 7 Minuten 30 Sekunden",
              "Höchstens etwa 1 Stunde 45 Minuten"
            ],
            [
              "Augenschutz",
              "Sonnenfinsternisbrille nötig, außer solange die Sonne vollständig verdeckt ist",
              "Mit bloßem Auge ungefährlich"
            ]
          ]
        ],
        [
          "h3",
          "Ein verbreitetes Missverständnis"
        ],
        [
          "p",
          "Es stimmt nicht, dass bei einer Mondsichel oder einem Halbmond der Schatten der Erde einen Teil des Mondes verdeckt. Die Hälfte des Mondes, die zur Sonne zeigt, ist immer beleuchtet, und welche Form wir sehen, hängt davon ab, von welcher Seite wir auf diese helle Hälfte schauen. Der Schatten der Erde fällt nur bei einer Mondfinsternis auf den Mond, und die gibt es nur bei Vollmond."
        ],
        [
          "h2",
          "Was du bei einer Finsternis entdecken kannst"
        ],
        [
          "ul",
          [
            "<strong>Sicheln unter einem Baum</strong>: Bei einer partiellen Sonnenfinsternis wirken kleine Lücken zwischen den Blättern wie Lochkameras und werfen Bilder der angeknabberten Sonne auf den Boden. Du schaust dabei auf den Boden und hast die Sonne im Rücken, deshalb ist das ungefährlich.",
            "<strong>Die Korona</strong>: Wenn bei einer totalen Sonnenfinsternis die helle Sonnenscheibe verdeckt ist, wird die äußere Atmosphäre der Sonne als weißer Schein sichtbar. Sonst wird sie vom grellen Licht überstrahlt.",
            "<strong>Ein Beleg für die runde Erde</strong>: Der Rand des Erdschattens auf dem Mond ist immer gekrümmt. Im alten Griechenland nannte Aristoteles das als einen Grund dafür, dass die Erde rund ist."
          ]
        ],
        [
          "h2",
          "Eine Szene aus dem Spiel"
        ],
        [
          "p",
          "In PRISM, dem Lichtpuzzle von A Driven, gibt es weder Sonne noch Mond und auch kein Spielfeld mit einer Finsternis. Gemeinsam ist beiden die Frage, was auf dem Weg des Lichts liegt. Eine Wand im Spiel hält einen Strahl nur auf, wenn sie auf seinem Weg steht. Steht sie nur ein Feld daneben, geht das Licht einfach vorbei, so wie es keine Sonnenfinsternis gibt, wenn der Mond knapp neben der Sonne vorbeizieht. Achte im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a> darauf, was auf dem Weg jedes Strahls liegt. An manchen Tagen gibt es keine Wände."
        ]
      ],
      "check": [
        {
          "q": "Was ist der Unterschied zwischen einer Sonnenfinsternis und einer Mondfinsternis?",
          "a": "Bei einer Sonnenfinsternis steht der Mond zwischen Sonne und Erde und verdeckt die Sonne. Bei einer Mondfinsternis steht die Erde zwischen Sonne und Mond, und der Mond gerät in den Schatten der Erde. Eine Sonnenfinsternis gibt es bei Neumond, eine Mondfinsternis bei Vollmond."
        },
        {
          "q": "Der Mond ist viel kleiner als die Sonne. Wie kann er sie ganz verdecken?",
          "a": "Der Durchmesser der Sonne ist etwa 400-mal so groß wie der des Mondes, aber sie ist auch etwa 400-mal so weit entfernt. Deshalb sehen beide am Himmel fast gleich groß aus. Ist der Mond etwas weiter von uns weg, kann er die Sonne nicht ganz verdecken und ein Ring bleibt übrig: eine ringförmige Sonnenfinsternis."
        },
        {
          "q": "Warum gibt es nicht jeden Monat eine Finsternis?",
          "a": "Die Bahn des Mondes um die Erde ist um etwa 5 Grad gegen die Bahn der Erde um die Sonne geneigt. In den meisten Monaten zieht der Mond über oder unter der Sonne oder über oder unter dem Schatten der Erde vorbei."
        },
        {
          "q": "Warum sieht der Mond bei einer totalen Mondfinsternis rot aus?",
          "a": "Wenn Sonnenlicht durch die Luft rund um die Erde geht, wird das blaue Licht zur Seite gestreut. Das übrige rote Licht wird von der Luft in den Schatten der Erde gebrochen und beleuchtet den Mond."
        }
      ],
      "differs": [
        "Eine Lichtquelle im Spiel sendet eine einzige Lichtlinie ohne Breite aus, deshalb gibt es weder Kernschatten noch Halbschatten. Die echte Sonne ist eine ausgedehnte Lichtquelle, deshalb gibt es Orte, an denen nur ein Teil von ihr verdeckt ist.",
        "Im Spiel endet Licht, das auf eine Wand trifft, dort vollständig. Bei einer echten Mondfinsternis gelangt etwas rotes Licht, das die Luft gebrochen hat, in den Schatten.",
        "Die Teile im Spiel wechseln nie das Feld; nur manche, zum Beispiel Spiegel, drehen sich auf der Stelle. Eine echte Finsternis beginnt und endet, weil sich Mond und Erde bewegen.",
        "Die Abbildung und die Versuche auf dieser Seite geben die echten Größen und Abstände nicht wieder. Wäre die Erde ein Ball mit 24 cm Durchmesser, hätte der Mond etwa 6,5 cm Durchmesser und wäre etwa 7 m entfernt."
      ]
    },
    'vi': {
      "title": "Nhật thực và nguyệt thực",
      "seoTitle": "Nhật thực và nguyệt thực: vì sao xảy ra và vì sao không phải tháng nào cũng có | PRISM",
      "subtitle": "Thí nghiệm mô hình với đồng xu và quả bóng · khái niệm trong môn học",
      "desc": "Nhật thực là khi Mặt Trăng che Mặt Trời, nguyệt thực là khi Mặt Trăng đi vào bóng của Trái Đất. Hãy tự tạo cả hai bằng đồng xu, chiếc đĩa, đèn và quả bóng, rồi tìm hiểu vì sao không phải tháng nào cũng có và vì sao Mặt Trăng hóa đỏ.",
      "definition": "Nhật thực là hiện tượng Mặt Trăng đi vào giữa Mặt Trời và Trái Đất và che Mặt Trời; nguyệt thực là hiện tượng Mặt Trăng đi vào bóng của Trái Đất và tối đi. Khi có nhật thực, thứ tự là Mặt Trời, Mặt Trăng, Trái Đất; khi có nguyệt thực, thứ tự là Mặt Trời, Trái Đất, Mặt Trăng, và cả hai lần chúng đều gần như thẳng hàng.",
      "level": "Từ các lớp cuối tiểu học đến THCS",
      "minutes": "25 phút",
      "materials": "Một đồng xu (hoặc một miếng bìa tròn cùng cỡ), một chiếc đĩa tròn có đường kính gấp khoảng 10 lần đồng xu (đồng xu 2,4 cm thì đĩa khoảng 24 cm), thước dây và một vật để dựng đứng chiếc đĩa. Cho thí nghiệm thứ hai: một chiếc đèn có chụp, một quả bóng trắng đường kính 5–8 cm, chẳng hạn bóng xốp, một cây bút chì để cắm quả bóng và một căn phòng tối.",
      "curriculum": "Chuẩn NGSS MS-ESS1-1 của Mỹ yêu cầu học sinh THCS dùng mô hình hệ Trái Đất, Mặt Trời và Mặt Trăng để mô tả các pha của Mặt Trăng, nhật thực, nguyệt thực và các mùa. Trong chương trình của Hàn Quốc, nhật thực và nguyệt thực thuộc phần Hệ Mặt Trời ở bậc THCS.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Thí nghiệm thứ nhất cho thấy Mặt Trăng nhỏ bé che được Mặt Trời khổng lồ bằng cách nào. Thí nghiệm thứ hai cho thấy khi nào có nhật thực và khi nào có nguyệt thực. Cả hai đều không dùng Mặt Trời thật."
        ],
        [
          "h3",
          "1. Dùng đồng xu che chiếc đĩa"
        ],
        [
          "ol",
          [
            "Dựng đĩa ngang tầm mắt rồi đứng cách khoảng 5 m. Chiếc đĩa là Mặt Trời, đồng xu là Mặt Trăng.",
            "Nhắm một mắt. Giơ đồng xu cách mắt đang mở khoảng 50 cm, sao cho nó nằm ngay trước chiếc đĩa. Ghi lại xem đĩa bị che bao nhiêu.",
            "Đưa đồng xu lại gần mắt một chút, rồi duỗi thẳng tay để đưa nó ra xa hơn một chút. Quan sát xem mép đĩa thay đổi thế nào. Nếu tay bạn không đủ dài, hãy giữ nguyên đồng xu và bước một bước về phía chiếc đĩa."
          ]
        ],
        [
          "p",
          "Ở khoảng 50 cm, đồng xu che chiếc đĩa gần như vừa khít. Đĩa rộng gấp 10 lần đồng xu nhưng cũng ở xa gấp 10 lần, nên hai vật trông to bằng nhau. Đưa đồng xu lại gần thì cả chiếc đĩa bị che khuất; đưa ra xa thì đĩa hiện ra như một chiếc vòng quanh đồng xu."
        ],
        [
          "h3",
          "2. Tạo nhật thực và nguyệt thực bằng đèn và quả bóng"
        ],
        [
          "ol",
          [
            "Làm tối căn phòng và bật đèn ở ngang tầm mắt. Đứng cách đèn khoảng 2 m. Đèn là Mặt Trời, quả bóng cắm trên bút chì là Mặt Trăng, còn đầu bạn là Trái Đất.",
            "Quay mặt về phía đèn và duỗi tay giơ quả bóng ra. Nhắm một mắt rồi lấy quả bóng che đèn. Nếu đèn chưa bị che hết, hãy đưa quả bóng lại gần mắt một chút. Đây là nhật thực.",
            "Quay lưng về phía đèn và đưa quả bóng vào bóng của đầu bạn. Quả bóng tối đi. Đây là nguyệt thực.",
            "Vẫn đứng ở đó, nâng quả bóng lên cao hơn bóng của đầu bạn. Xem mặt quả bóng hướng về phía bạn có sáng trở lại không. Sau đó quay mặt về phía đèn lần nữa, giơ quả bóng cao hơn đèn một chút và tìm vị trí mà đèn không bị che."
          ]
        ],
        [
          "p",
          "Bước cuối cùng mới là bước quan trọng. Dù quả bóng ở cùng phía với đèn hay ở phía đối diện, chỉ cần hơi cao quá hoặc hơi thấp quá là không có gì bị che cả. Mặt Trăng thật cũng thường đi lệch qua như vậy."
        ],
        [
          "note",
          "<strong>An toàn</strong>: không bao giờ nhìn Mặt Trời bằng mắt thường, kể cả khi đang có nhật thực một phần hay nhật thực hình khuyên. Ngoại lệ duy nhất là khoảng thời gian ngắn trong nhật thực toàn phần khi Mặt Trời bị che hoàn toàn. Bạn phải đeo kính trở lại trước khi ánh nắng chói ló ra, vì vậy chỉ quan sát cùng một người lớn biết rõ lúc nào là an toàn. Kính râm, phim ảnh và kính hun khói không bảo vệ được mắt bạn. Hãy dùng kính chuyên dụng để quan sát Mặt Trời đạt tiêu chuẩn quốc tế ISO 12312-2, và không bao giờ nhìn qua kính thiên văn, ống nhòm hay máy ảnh khi đang đeo kính đó. Nguyệt thực thì có thể ngắm an toàn bằng mắt thường. Khi làm thí nghiệm, đừng nhìn chằm chằm vào bóng đèn sáng và đừng chạm vào đèn đang nóng."
        ],
        [
          "h2",
          "Điều gì đã xảy ra?"
        ],
        [
          "p",
          "Cả nhật thực lẫn nguyệt thực đều là <a href=\"/vi/learn/straight-light/\">bóng được tạo ra do ánh sáng truyền theo đường thẳng</a>. Mặt Trời không phải là một điểm mà là một nguồn sáng lớn, nên bóng của Mặt Trăng và của Trái Đất có hai phần. Phần tối ở giữa, nơi toàn bộ Mặt Trời bị che, là <strong>vùng tối</strong>. Phần nhạt hơn bao quanh, nơi chỉ một phần Mặt Trời bị che, là <strong>vùng nửa tối</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-vi.svg",
            "alt": "Hình vẽ: Phía trên là nhật thực. Từ trái sang phải, Mặt Trời, Mặt Trăng và Trái Đất nằm trên một đường thẳng. Vùng tối của Mặt Trăng hẹp dần cho đến khi chạm vào một phần rất nhỏ của Trái Đất, còn vùng nửa tối nhạt hơn phủ lên một khu vực rộng hơn xung quanh. Phía dưới là nguyệt thực. Từ trái sang phải, Mặt Trời, Trái Đất và Mặt Trăng nằm trên một đường thẳng. Mặt Trăng trông có màu đỏ và nằm trọn trong vùng tối rộng kéo dài phía sau Trái Đất. Kích thước và khoảng cách không đúng tỉ lệ thật.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Vì sao Mặt Trăng nhỏ bé che được Mặt Trời?"
        ],
        [
          "p",
          "Đường kính Mặt Trời gấp khoảng 400 lần Mặt Trăng, nhưng Mặt Trời cũng ở xa chúng ta gấp khoảng 400 lần. Vì thế trên bầu trời, hai thiên thể trông gần như to bằng nhau. Con số 10 lần ở đồng xu và chiếc đĩa trở thành 400 lần ở Mặt Trăng và Mặt Trời."
        ],
        [
          "p",
          "Khoảng cách giữa Mặt Trăng và Trái Đất thay đổi đôi chút. Khi Mặt Trăng đủ gần để che hết Mặt Trời, ta thấy <strong>nhật thực toàn phần</strong>. Khi Mặt Trăng ở quá xa nên không che hết và còn lại một vòng sáng xung quanh, đó là <strong>nhật thực hình khuyên</strong>. Khi Mặt Trăng chỉ che một phía của Mặt Trời, đó là <strong>nhật thực một phần</strong>."
        ],
        [
          "h3",
          "Vì sao không phải tháng nào cũng có?"
        ],
        [
          "p",
          "Mỗi tháng khoảng một lần, Mặt Trăng đi qua phía bầu trời có Mặt Trời (kỳ không trăng), và cũng khoảng một lần đi qua phía đối diện (kỳ trăng tròn). Nhưng đường đi của Mặt Trăng quanh Trái Đất nghiêng khoảng 5 độ so với đường đi của Trái Đất quanh Mặt Trời. Vì vậy, trong hầu hết các tháng, vào kỳ không trăng Mặt Trăng đi qua phía trên hoặc phía dưới Mặt Trời, còn vào kỳ trăng tròn nó đi qua phía trên hoặc phía dưới bóng của Trái Đất. Nhật thực hay nguyệt thực chỉ xảy ra khi kỳ không trăng hoặc trăng tròn rơi vào lúc Mặt Trăng ở gần nơi hai đường đi cắt nhau."
        ],
        [
          "h3",
          "Vì sao Mặt Trăng có màu đỏ khi nguyệt thực?"
        ],
        [
          "p",
          "Khi nằm trọn trong vùng tối của Trái Đất, Mặt Trăng thường không biến mất mà hiện lên với màu đỏ sẫm. Khi ánh sáng mặt trời lướt qua lớp không khí quanh rìa Trái Đất, ánh sáng xanh dương bị <a href=\"/vi/learn/scattering/\">tán xạ</a> đi mất. Ánh sáng đỏ còn lại bị không khí làm <a href=\"/vi/learn/refraction/\">khúc xạ</a> nhẹ và tới được Mặt Trăng ở trong bóng. Nếu lúc đó bạn đứng trên Mặt Trăng, bạn sẽ thấy một vòng sáng màu hoàng hôn bao quanh Trái Đất đen thẫm."
        ],
        [
          "h3",
          "So sánh nhanh"
        ],
        [
          "table",
          [
            [
              "So sánh",
              "Nhật thực",
              "Nguyệt thực"
            ],
            [
              "Thứ tự thẳng hàng",
              "Mặt Trời, Mặt Trăng, Trái Đất",
              "Mặt Trời, Trái Đất, Mặt Trăng"
            ],
            [
              "Vị trí của Mặt Trăng",
              "Kỳ không trăng (cùng phía với Mặt Trời)",
              "Kỳ trăng tròn (đối diện với Mặt Trời)"
            ],
            [
              "Nơi quan sát được",
              "Nơi bóng của Mặt Trăng đi qua; nhật thực toàn phần chỉ thấy trong một dải hẹp",
              "Bất cứ nơi nào Mặt Trăng đang ở trên bầu trời"
            ],
            [
              "Thời gian bị che hoàn toàn",
              "Lâu nhất khoảng 7 phút 30 giây tại một nơi",
              "Lâu nhất khoảng 1 giờ 45 phút"
            ],
            [
              "Bảo vệ mắt",
              "Cần kính chuyên dụng để quan sát Mặt Trời, trừ lúc Mặt Trời bị che hoàn toàn",
              "An toàn khi nhìn bằng mắt thường"
            ]
          ]
        ],
        [
          "h3",
          "Một nhầm lẫn thường gặp"
        ],
        [
          "p",
          "Nói rằng trăng lưỡi liềm hay trăng bán nguyệt là do bóng của Trái Đất che một phần Mặt Trăng là không đúng. Nửa Mặt Trăng hướng về Mặt Trời luôn được chiếu sáng, và hình dạng ta thấy tùy thuộc vào việc ta nhìn nửa sáng đó từ phía nào. Bóng của Trái Đất chỉ phủ lên Mặt Trăng khi có nguyệt thực, và nguyệt thực chỉ xảy ra vào kỳ trăng tròn."
        ],
        [
          "h2",
          "Những điều bạn có thể thấy khi có nhật thực, nguyệt thực"
        ],
        [
          "ul",
          [
            "<strong>Những hình lưỡi liềm dưới tán cây</strong>: khi có nhật thực một phần, các khe nhỏ giữa những chiếc lá hoạt động như lỗ kim và chiếu hình Mặt Trời bị khuyết xuống mặt đất. Bạn nhìn xuống đất và quay lưng về phía Mặt Trời nên việc này an toàn.",
            "<strong>Nhật hoa</strong>: khi nhật thực toàn phần che hết bề mặt sáng chói của Mặt Trời, lớp khí quyển bên ngoài của nó, bình thường bị ánh chói lấn át, hiện ra thành một quầng sáng trắng.",
            "<strong>Bằng chứng Trái Đất hình cầu</strong>: mép bóng của Trái Đất trên Mặt Trăng luôn cong. Ở Hy Lạp cổ đại, Aristotle đã nêu điều này như một lý do để cho rằng Trái Đất hình cầu."
          ]
        ],
        [
          "h2",
          "Một cảnh trong trò chơi"
        ],
        [
          "p",
          "Trong PRISM, trò chơi giải đố ánh sáng của A Driven, không có Mặt Trời hay Mặt Trăng, cũng không có bàn chơi nào về nhật thực hay nguyệt thực. Điểm giống nhau là câu hỏi: có gì nằm trên đường đi của ánh sáng? Một bức tường trong trò chơi chỉ chặn tia sáng khi nằm đúng trên đường đi của tia đó. Nếu bức tường lệch sang bên dù chỉ một ô, ánh sáng vẫn đi thẳng qua, cũng như không có nhật thực khi Mặt Trăng đi hơi lệch sang một bên Mặt Trời. Trong <a href=\"/vi/daily/\">câu đố ánh sáng mỗi ngày</a>, hãy tìm xem có gì nằm trên đường đi của mỗi tia sáng. Có những ngày không có bức tường nào."
        ]
      ],
      "check": [
        {
          "q": "Nhật thực và nguyệt thực khác nhau thế nào?",
          "a": "Khi có nhật thực, Mặt Trăng ở giữa Mặt Trời và Trái Đất và che Mặt Trời. Khi có nguyệt thực, Trái Đất ở giữa Mặt Trời và Mặt Trăng, và Mặt Trăng đi vào bóng của Trái Đất. Nhật thực xảy ra vào kỳ không trăng, còn nguyệt thực xảy ra vào kỳ trăng tròn."
        },
        {
          "q": "Mặt Trăng nhỏ hơn Mặt Trời rất nhiều. Vì sao nó che được cả Mặt Trời?",
          "a": "Đường kính Mặt Trời gấp khoảng 400 lần Mặt Trăng nhưng Mặt Trời cũng ở xa gấp khoảng 400 lần, nên trên bầu trời hai thiên thể trông gần như to bằng nhau. Khi Mặt Trăng ở xa chúng ta hơn một chút, nó không che hết được Mặt Trời và còn lại một vòng sáng: đó là nhật thực hình khuyên."
        },
        {
          "q": "Vì sao không phải tháng nào cũng có nhật thực, nguyệt thực?",
          "a": "Đường đi của Mặt Trăng quanh Trái Đất nghiêng khoảng 5 độ so với đường đi của Trái Đất quanh Mặt Trời. Trong hầu hết các tháng, Mặt Trăng đi qua phía trên hoặc phía dưới Mặt Trời, hay phía trên hoặc phía dưới bóng của Trái Đất."
        },
        {
          "q": "Vì sao Mặt Trăng trông có màu đỏ khi nguyệt thực toàn phần?",
          "a": "Khi ánh sáng mặt trời đi qua lớp không khí quanh Trái Đất, ánh sáng xanh dương bị tán xạ đi mất. Ánh sáng đỏ còn lại bị không khí khúc xạ vào trong bóng của Trái Đất và chiếu lên Mặt Trăng."
        }
      ],
      "differs": [
        "Nguồn sáng trong trò chơi phát ra một đường sáng không có bề rộng, nên không có vùng tối và vùng nửa tối. Mặt Trời thật là một nguồn sáng rộng, nên có những nơi chỉ một phần Mặt Trời bị che.",
        "Trong trò chơi, ánh sáng gặp bức tường thì kết thúc hoàn toàn ở đó. Trong nguyệt thực thật, một phần ánh sáng đỏ bị không khí khúc xạ vẫn lọt vào trong bóng.",
        "Các mảnh trong trò chơi không bao giờ đổi ô; chỉ một số mảnh, như gương, xoay tại chỗ. Nhật thực và nguyệt thực thật bắt đầu và kết thúc vì Mặt Trăng và Trái Đất chuyển động.",
        "Hình vẽ và các thí nghiệm trong trang này không theo đúng tỉ lệ kích thước và khoảng cách thật. Nếu Trái Đất là một quả bóng đường kính 24 cm thì Mặt Trăng có đường kính khoảng 6,5 cm và ở cách khoảng 7 m."
      ]
    },
    'tr': {
      "title": "Güneş ve Ay tutulması",
      "seoTitle": "Güneş ve Ay tutulması: nasıl oluşur, neden her ay olmaz? | PRISM",
      "subtitle": "Madeni para ve topla model deneyi · fen kavramı",
      "desc": "Güneş tutulmasında Ay Güneş’i örter, Ay tutulmasında Ay Dünya’nın gölgesine girer. İkisini de madeni para, tabak, lamba ve topla canlandır; tutulmaların neden her ay olmadığını ve Ay’ın neden kızardığını öğren.",
      "definition": "Güneş tutulması, Ay’ın Güneş ile Dünya arasından geçerken Güneş’i örtmesidir; Ay tutulması ise Ay’ın Dünya’nın gölgesine girip kararmasıdır. Sıralama Güneş tutulmasında Güneş, Ay, Dünya; Ay tutulmasında Güneş, Dünya, Ay şeklindedir ve her ikisinde de üçü neredeyse düz bir çizgi üzerindedir.",
      "level": "İlkokul üst sınıflardan ortaokula kadar",
      "minutes": "25 dakika",
      "materials": "Bir madeni para, çapı paranın yaklaşık 10 katı olan yuvarlak bir tabak (yaklaşık 2,4 cm çapındaki bir para, örneğin 50 kuruş için 24 cm kadar), bir şerit metre ve tabağı dik tutacak bir destek. İkinci deney için: abajurlu bir lamba, 5–8 cm çapında beyaz bir top (örneğin strafor top), topu takmak için bir kurşun kalem ve karanlık bir oda.",
      "curriculum": "ABD’deki NGSS MS-ESS1-1 standardı, ortaokul öğrencilerinden Dünya, Güneş ve Ay modelini kullanarak Ay’ın evrelerini, tutulmaları ve mevsimleri açıklamalarını ister. Kore müfredatında tutulmalar ortaokuldaki Güneş sistemi ünitesinde yer alır.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "İlk deney, küçücük Ay’ın kocaman Güneş’i nasıl örtebildiğini gösterir. İkincisi, ne zaman Güneş tutulması, ne zaman Ay tutulması olduğunu gösterir. İkisinde de gerçek Güneş kullanılmaz."
        ],
        [
          "h3",
          "1. Tabağı madeni parayla ört"
        ],
        [
          "ol",
          [
            "Tabağı göz hizasında dik duracak şekilde yerleştir ve yaklaşık 5 m uzağında dur. Tabak Güneş, madeni para Ay olsun.",
            "Bir gözünü kapat. Parayı açık olan gözünün yaklaşık 50 cm önünde tut ve tabakla aynı hizaya getir. Tabağın ne kadarının örtüldüğünü yaz.",
            "Parayı gözüne biraz yaklaştır, sonra kolunu uzatıp biraz uzaklaştır. Tabağın kenarında ne olduğuna bak. Kolun yeterince uzun değilse parayı olduğu yerde tut ve tabağa doğru bir adım at."
          ]
        ],
        [
          "p",
          "Para gözünden yaklaşık 50 cm uzaktayken tabağı neredeyse tam olarak örter. Tabağın çapı paranınkinin 10 katıdır ama tabak 10 kat da uzaktadır, bu yüzden ikisi aynı büyüklükte görünür. Parayı yaklaştırırsan tabağın tamamı gizlenir; uzaklaştırırsan tabak paranın çevresinde bir halka gibi görünür."
        ],
        [
          "h3",
          "2. Lamba ve topla iki tutulmayı da yap"
        ],
        [
          "ol",
          [
            "Odayı karart ve göz hizasındaki lambayı yak. Yaklaşık 2 m uzağında dur. Lamba Güneş, kaleme takılı top Ay, başın da Dünya olsun.",
            "Lambaya dön ve topu kolunu uzatarak tut. Bir gözünü kapat ve lambayı topla ört. Lamba tamamen örtülmüyorsa topu gözüne biraz yaklaştır. Bu bir Güneş tutulmasıdır.",
            "Lambaya sırtını dön ve topu başının gölgesine sok. Top kararır. Bu bir Ay tutulmasıdır.",
            "Yerinden ayrılmadan topu başının gölgesinin üstüne kaldır. Sana bakan yüzünün yeniden aydınlanıp aydınlanmadığına bak. Sonra tekrar lambaya dön, topu lambadan biraz daha yüksekte tut ve lambanın örtülmediği bir konum bul."
          ]
        ],
        [
          "p",
          "Önemli olan son adımdır. Top lambayla aynı tarafta ya da tam karşı tarafta olsa bile, biraz fazla yukarıda veya aşağıdaysa hiçbir şey örtülmez. Gerçek Ay da çoğu zaman işte böyle geçip gider."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: Güneş’e asla çıplak gözle bakma, parçalı ya da halkalı tutulma sırasında bile. Tek istisna, tam tutulmada Güneş’in tamamen örtüldüğü kısa süredir. Parlak Güneş ışığı yeniden görünmeden önce gözlüğünü tekrar takmış olmalısın; bu yüzden tutulmayı yalnızca ne zaman güvenli olduğunu bilen bir yetişkinle birlikte izle. Güneş gözlüğü, film ve isli cam gözlerini korumaz. Uluslararası ISO 12312-2 standardına uygun, Güneş gözlemi için üretilmiş özel gözlük kullan ve bu gözlük gözündeyken asla teleskopla, dürbünle ya da kamerayla bakma. Ay tutulmasını çıplak gözle izlemek güvenlidir. Deneyde parlak ampule uzun süre bakma ve sıcak lambaya dokunma."
        ],
        [
          "h2",
          "Ne oldu?"
        ],
        [
          "p",
          "Her iki tutulma da <a href=\"/tr/learn/straight-light/\">ışık düz bir çizgide ilerlediği için oluşan bir gölgedir</a>. Güneş bir nokta değil, büyük bir ışık kaynağıdır; bu yüzden Ay’ın ve Dünya’nın gölgesi iki bölümden oluşur. Güneş’in tamamının örtüldüğü ortadaki koyu bölüme <strong>tam gölge</strong>, Güneş’in yalnızca bir kısmının örtüldüğü çevredeki daha açık bölüme <strong>yarı gölge</strong> denir."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-tr.svg",
            "alt": "Çizim: Üstte bir Güneş tutulması var. Soldan sağa Güneş, Ay ve Dünya bir çizgi üzerinde duruyor. Ay’ın koyu tam gölgesi gitgide daralıp Dünya’nın çok küçük bir yerine değiyor, daha açık renkli yarı gölge ise onun çevresinde daha geniş bir alana düşüyor. Altta bir Ay tutulması var. Soldan sağa Güneş, Dünya ve Ay bir çizgi üzerinde duruyor. Kırmızı görünen Ay, Dünya’nın arkasına uzanan geniş tam gölgenin tümüyle içinde. Büyüklükler ve uzaklıklar gerçek ölçekte değildir.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Küçük Ay Güneş’i nasıl örtebilir?"
        ],
        [
          "p",
          "Güneş’in çapı Ay’ın çapının yaklaşık 400 katıdır, ama Güneş bize yaklaşık 400 kat daha uzaktır. Bu yüzden gökyüzünde ikisi neredeyse aynı büyüklükte görünür. Para ile tabakta 10 kat olan şey, Ay ile Güneş’te 400 kattır."
        ],
        [
          "p",
          "Ay ile Dünya arasındaki uzaklık biraz değişir. Ay, Güneş’in tamamını gizleyecek kadar yakınsa <strong>tam Güneş tutulması</strong> görürüz. Güneş’i bütünüyle örtemeyecek kadar uzaktaysa ve çevresinde parlak bir halka kalıyorsa buna <strong>halkalı Güneş tutulması</strong> denir. Ay, Güneş’in yalnızca bir yanını örtüyorsa buna <strong>parçalı Güneş tutulması</strong> denir."
        ],
        [
          "h3",
          "Neden her ay tutulma olmaz?"
        ],
        [
          "p",
          "Ay, yaklaşık ayda bir kez gökyüzünde Güneş’in bulunduğu taraftan (yeni ay), yaklaşık ayda bir kez de karşı taraftan (dolunay) geçer. Ama Ay’ın Dünya çevresindeki yolu, Dünya’nın Güneş çevresindeki yoluna göre yaklaşık 5 derece eğiktir. Bu yüzden çoğu zaman yeni ay evresindeki Ay Güneş’in üstünden ya da altından, dolunay da Dünya’nın gölgesinin üstünden ya da altından geçer. Tutulma yalnızca yeni ay ya da dolunay, bu iki yolun kesiştiği yerlerin yakınına denk geldiğinde olur."
        ],
        [
          "h3",
          "Ay tutulmasında Ay neden kızarır?"
        ],
        [
          "p",
          "Tümüyle Dünya’nın tam gölgesine giren Ay çoğu zaman gözden kaybolmaz, donuk bir kırmızı renkte görünür. Güneş ışığı Dünya’nın kenarındaki havayı sıyırıp geçerken mavi ışık <a href=\"/tr/learn/scattering/\">saçılarak</a> ayrılır. Geriye kalan kırmızı ışık havada hafifçe <a href=\"/tr/learn/refraction/\">kırılır</a> ve gölgenin içindeki Ay’a ulaşır. O anda Ay’da duruyor olsaydın, kapkara Dünya’nın çevresinde gün batımı renginde bir halka görürdün."
        ],
        [
          "h3",
          "Yan yana karşılaştırma"
        ],
        [
          "table",
          [
            [
              "Karşılaştır",
              "Güneş tutulması",
              "Ay tutulması"
            ],
            [
              "Sıralanış",
              "Güneş, Ay, Dünya",
              "Güneş, Dünya, Ay"
            ],
            [
              "Ay’ın konumu",
              "Yeni ay (Güneş’le aynı tarafta)",
              "Dolunay (Güneş’in karşısında)"
            ],
            [
              "Nereden görülür",
              "Ay’ın gölgesinin geçtiği yerlerden; tam tutulma yalnızca dar bir şeritten",
              "O sırada Ay’ın gökyüzünde olduğu her yerden"
            ],
            [
              "Tam tutulma süresi",
              "Bir yerde en fazla yaklaşık 7 dakika 30 saniye",
              "En fazla yaklaşık 1 saat 45 dakika"
            ],
            [
              "Göz koruması",
              "Güneş’in tamamen örtüldüğü süre dışında özel Güneş gözlem gözlüğü gerekir",
              "Çıplak gözle güvenli"
            ]
          ]
        ],
        [
          "h3",
          "Sık yapılan bir karıştırma"
        ],
        [
          "p",
          "Hilalin ya da yarım ayın, Dünya’nın gölgesinin Ay’ın bir kısmını örtmesiyle oluştuğu doğru değildir. Ay’ın Güneş’e bakan yarısı her zaman aydınlıktır; gördüğümüz biçim, bu aydınlık yarıya hangi yandan baktığımıza bağlıdır. Dünya’nın gölgesi Ay’a yalnızca Ay tutulmasında düşer, bu da yalnızca dolunayda olur."
        ],
        [
          "h2",
          "Tutulmada neler görebilirsin?"
        ],
        [
          "ul",
          [
            "<strong>Ağaç altındaki hilaller</strong>: parçalı Güneş tutulmasında yaprakların arasındaki küçük boşluklar iğne deliği gibi davranır ve bir yanı ısırılmış gibi duran Güneş’in görüntülerini yere düşürür. Güneş’i arkana alıp yere baktığın için bu güvenlidir.",
            "<strong>Korona (Güneş tacı)</strong>: tam tutulma Güneş’in parlak yüzünü gizlediğinde, normalde göz kamaştıran ışıkta kaybolan dış atmosferi beyaz bir parıltı olarak ortaya çıkar.",
            "<strong>Dünya’nın yuvarlak olduğunun kanıtı</strong>: Dünya’nın Ay’a düşen gölgesinin kenarı her zaman eğridir. Antik Yunan’da Aristoteles bunu, Dünya’nın yuvarlak olduğunu düşünmek için bir neden olarak göstermişti."
          ]
        ],
        [
          "h2",
          "Oyundan bir sahne"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’de Güneş ya da Ay yoktur, tutulmalı bir tahta da yoktur. Ortak olan şey şu sorudur: ışığın yolunda ne var? Oyundaki bir duvar, ışını yalnızca o ışının yolu üzerindeyse durdurur. Duvar yalnızca bir kare yanda olsa bile ışık düz geçip gider; tıpkı Ay Güneş’in biraz yanından geçtiğinde Güneş tutulması olmaması gibi. <a href=\"/tr/daily/\">Günün bulmacasında</a> her ışının yolunda ne olduğuna bak. Bazı günler hiç duvar yoktur."
        ]
      ],
      "check": [
        {
          "q": "Güneş tutulması ile Ay tutulması arasındaki fark nedir?",
          "a": "Güneş tutulmasında Ay, Güneş ile Dünya’nın arasındadır ve Güneş’i örter. Ay tutulmasında Dünya, Güneş ile Ay’ın arasındadır ve Ay Dünya’nın gölgesine girer. Güneş tutulması yeni ayda, Ay tutulması dolunayda olur."
        },
        {
          "q": "Ay Güneş’ten çok daha küçük. Güneş’in tamamını nasıl örtebilir?",
          "a": "Güneş’in çapı Ay’ın çapının yaklaşık 400 katıdır ama Güneş yaklaşık 400 kat da uzaktadır, bu yüzden gökyüzünde neredeyse aynı büyüklükte görünürler. Ay bizden biraz daha uzaktayken Güneş’in tamamını örtemez ve geriye bir halka kalır: halkalı Güneş tutulması."
        },
        {
          "q": "Tutulmalar neden her ay olmaz?",
          "a": "Ay’ın Dünya çevresindeki yolu, Dünya’nın Güneş çevresindeki yoluna göre yaklaşık 5 derece eğiktir. Bu yüzden Ay çoğu zaman Güneş’in ya da Dünya’nın gölgesinin üstünden veya altından geçer."
        },
        {
          "q": "Tam Ay tutulmasında Ay neden kırmızı görünür?",
          "a": "Güneş ışığı Dünya’nın çevresindeki havadan geçerken mavi ışık saçılarak ayrılır. Geriye kalan kırmızı ışık havada kırılıp Dünya’nın gölgesinin içine girer ve Ay’ı aydınlatır."
        }
      ],
      "differs": [
        "Oyundaki ışık kaynağı, genişliği olmayan tek bir ışık çizgisi gönderir; bu yüzden tam gölge ve yarı gölge yoktur. Gerçek Güneş geniş bir ışık kaynağıdır, bu yüzden yalnızca bir kısmının örtüldüğü yerler oluşur.",
        "Oyunda duvara gelen ışık orada tümüyle biter. Gerçek bir Ay tutulmasında, havada kırılan kırmızı ışığın bir kısmı gölgenin içine girer.",
        "Oyundaki parçalar hiçbir zaman kare değiştirmez; yalnızca aynalar gibi bazıları olduğu yerde döner. Gerçek bir tutulma, Ay ve Dünya hareket ettiği için başlar ve biter.",
        "Bu sayfadaki çizim ve deneyler gerçek büyüklükleri ve uzaklıkları yansıtmaz. Dünya 24 cm çapında bir top olsaydı Ay yaklaşık 6,5 cm çapında olur ve yaklaşık 7 m uzakta dururdu."
      ]
    },
    'ru': {
      "title": "Солнечные и лунные затмения",
      "seoTitle": "Солнечное и лунное затмение: почему они бывают и почему не каждый месяц | PRISM",
      "subtitle": "Опыты-модели с монетой и шариком · понятие из школьной программы",
      "desc": "При солнечном затмении Луна закрывает Солнце, при лунном Луна входит в тень Земли. Смоделируйте оба с помощью монеты, тарелки, лампы и шарика и узнайте, почему затмения бывают не каждый месяц и почему Луна краснеет.",
      "definition": "Солнечное затмение происходит, когда Луна проходит между Солнцем и Землёй и закрывает Солнце, а лунное затмение – когда Луна входит в тень Земли и темнеет. При солнечном затмении порядок такой: Солнце, Луна, Земля; при лунном: Солнце, Земля, Луна. Оба раза они стоят почти на одной прямой.",
      "level": "старшие классы начальной школы и основная школа",
      "minutes": "25 минут",
      "materials": "Одна монета, круглая тарелка примерно в 10 раз шире монеты (для монеты диаметром 2,4 см – тарелка около 24 см), рулетка и подставка, чтобы поставить тарелку вертикально. Для второго опыта: лампа с абажуром, белый шарик диаметром 5–8 см, например пенопластовый, карандаш, на который его можно насадить, и тёмная комната.",
      "curriculum": "Американский стандарт NGSS MS-ESS1-1 предлагает ученикам средней школы с помощью модели системы Земля – Солнце – Луна описать фазы Луны, затмения и смену времён года. В корейской программе затмения изучают в средней школе в разделе о Солнечной системе.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Первый опыт показывает, как маленькая Луна может закрыть огромное Солнце. Второй показывает, когда получается солнечное затмение, а когда лунное. Настоящее Солнце ни в одном из них не нужно."
        ],
        [
          "h3",
          "1. Закройте тарелку монетой"
        ],
        [
          "ol",
          [
            "Поставьте тарелку вертикально на уровне глаз и отойдите примерно на 5 м. Тарелка – это Солнце, а монета – Луна.",
            "Закройте один глаз. Держите монету примерно в 50 см от открытого глаза так, чтобы она оказалась прямо перед тарелкой. Запишите, какая часть тарелки закрыта.",
            "Поднесите монету чуть ближе к глазу, а потом вытяните руку, чтобы немного её отдалить. Посмотрите, что происходит с краем тарелки. Если длины руки не хватает, оставьте монету на месте и сделайте шаг к тарелке."
          ]
        ],
        [
          "p",
          "Примерно в 50 см от глаза монета закрывает тарелку почти точно. Тарелка в 10 раз шире монеты, но и находится в 10 раз дальше, поэтому они кажутся одинаковыми. Если поднести монету ближе, тарелка скроется целиком, а если отодвинуть, тарелка будет видна как кольцо вокруг монеты."
        ],
        [
          "h3",
          "2. Устройте оба затмения с лампой и шариком"
        ],
        [
          "ol",
          [
            "Затемните комнату и включите лампу на уровне глаз. Встаньте примерно в 2 м от неё. Лампа – это Солнце, шарик на карандаше – Луна, а ваша голова – Земля.",
            "Повернитесь лицом к лампе и держите шарик на вытянутой руке. Закройте один глаз и заслоните лампу шариком. Если лампа закрыта не полностью, поднесите шарик чуть ближе к глазу. Это солнечное затмение.",
            "Повернитесь к лампе спиной и поместите шарик в тень от своей головы. Шарик потемнеет. Это лунное затмение.",
            "Не сходя с места, поднимите шарик выше тени от головы. Посмотрите, станет ли снова светлой обращённая к вам сторона. Затем ещё раз повернитесь к лампе, поднимите шарик чуть выше неё и найдите положение, при котором лампа не закрыта."
          ]
        ],
        [
          "p",
          "Последний шаг – самый важный. Даже если шарик находится с той же стороны, что и лампа, или точно с противоположной, стоит ему оказаться чуть выше или чуть ниже, и ничего не будет закрыто. Настоящая Луна чаще всего именно так и проходит мимо."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: никогда не смотрите на Солнце невооружённым глазом, даже во время частного или кольцеобразного затмения. Единственное исключение – короткое время при полном затмении, когда Солнце закрыто целиком. Очки нужно снова надеть до того, как появится яркий солнечный свет, поэтому наблюдайте только вместе со взрослым, который знает, когда это безопасно. Тёмные очки, фотоплёнка и закопчённое стекло не защищают глаза. Пользуйтесь специальными очками для наблюдения Солнца, которые соответствуют международному стандарту ISO 12312-2, и никогда не смотрите в этих очках в телескоп, бинокль или камеру. Лунное затмение можно безопасно наблюдать невооружённым глазом. Во время опыта не смотрите долго на яркую лампочку и не трогайте горячую лампу."
        ],
        [
          "h2",
          "Что произошло"
        ],
        [
          "p",
          "Оба вида затмений – это <a href=\"/ru/learn/straight-light/\">тени, которые возникают потому, что свет идёт по прямой</a>. Солнце – не точка, а большой источник света, поэтому тени Луны и Земли состоят из двух частей. Тёмная середина, где Солнце закрыто целиком, называется <strong>полной тенью</strong>. Более светлая область вокруг неё, где закрыта только часть Солнца, называется <strong>полутенью</strong>."
        ],
        [
          "img",
          {
            "src": "/img/learn/eclipses-ru.svg",
            "alt": "Рисунок: вверху солнечное затмение. Слева направо на одной линии находятся Солнце, Луна и Земля. Тёмная полная тень Луны сужается и касается очень маленького участка Земли, а более светлая полутень падает на более широкую область вокруг него. Внизу лунное затмение. Слева направо на одной линии находятся Солнце, Земля и Луна. Луна, которая выглядит красной, целиком находится в широкой полной тени, протянувшейся за Землёй. Размеры и расстояния показаны не в масштабе.",
            "w": 640,
            "h": 430
          }
        ],
        [
          "h3",
          "Как маленькая Луна закрывает Солнце"
        ],
        [
          "p",
          "Диаметр Солнца примерно в 400 раз больше диаметра Луны, но и находится оно примерно в 400 раз дальше от нас. На небе они кажутся почти одинаковыми. У монеты и тарелки разница была в 10 раз, а у Луны и Солнца – в 400 раз."
        ],
        [
          "p",
          "Расстояние между Луной и Землёй немного меняется. Когда Луна достаточно близко, чтобы закрыть всё Солнце, мы видим <strong>полное солнечное затмение</strong>. Когда она слишком далеко, не закрывает Солнце целиком и вокруг неё остаётся яркое кольцо, затмение называется <strong>кольцеобразным</strong>. Когда Луна закрывает только один край Солнца, затмение называется <strong>частным</strong>."
        ],
        [
          "h3",
          "Почему затмения бывают не каждый месяц"
        ],
        [
          "p",
          "Примерно раз в месяц Луна проходит на небе с той стороны, где Солнце (новолуние), и примерно раз в месяц – с противоположной (полнолуние). Но путь Луны вокруг Земли наклонён примерно на 5 градусов к пути Земли вокруг Солнца. Поэтому чаще всего Луна в новолуние проходит выше или ниже Солнца, а в полнолуние – выше или ниже тени Земли. Затмение случается, только если новолуние или полнолуние наступает вблизи тех мест, где эти два пути пересекаются."
        ],
        [
          "h3",
          "Почему во время лунного затмения Луна краснеет"
        ],
        [
          "p",
          "Когда Луна целиком находится в полной тени Земли, она часто не исчезает, а светится тусклым красным светом. Солнечный свет проходит сквозь воздух у края Земли, и синий свет <a href=\"/ru/learn/scattering/\">рассеивается</a> в стороны. Оставшийся красный свет слегка <a href=\"/ru/learn/refraction/\">преломляется</a> в воздухе и доходит до Луны внутри тени. Если бы в этот момент вы стояли на Луне, вы увидели бы вокруг чёрной Земли кольцо цвета заката."
        ],
        [
          "h3",
          "Сравним"
        ],
        [
          "table",
          [
            [
              "Что сравниваем",
              "Солнечное затмение",
              "Лунное затмение"
            ],
            [
              "Порядок на линии",
              "Солнце, Луна, Земля",
              "Солнце, Земля, Луна"
            ],
            [
              "Положение Луны",
              "Новолуние (с той же стороны, что и Солнце)",
              "Полнолуние (напротив Солнца)"
            ],
            [
              "Где видно",
              "Там, где проходит тень Луны; полное – только в узкой полосе",
              "Везде, где Луна в это время над горизонтом"
            ],
            [
              "Сколько длится полная фаза",
              "В одном месте не дольше примерно 7 минут 30 секунд",
              "Не дольше примерно 1 часа 45 минут"
            ],
            [
              "Защита глаз",
              "Нужны специальные очки для наблюдения Солнца, кроме времени, когда Солнце закрыто целиком",
              "Можно безопасно смотреть невооружённым глазом"
            ]
          ]
        ],
        [
          "h3",
          "Частое заблуждение"
        ],
        [
          "p",
          "Неверно, что серп или половинка Луны получаются оттого, что часть Луны закрыта тенью Земли. Обращённая к Солнцу половина Луны освещена всегда, а форма, которую мы видим, зависит от того, с какой стороны мы смотрим на эту освещённую половину. Тень Земли падает на Луну только во время лунного затмения, а оно бывает только в полнолуние."
        ],
        [
          "h2",
          "Что можно увидеть во время затмения"
        ],
        [
          "ul",
          [
            "<strong>Серпы под деревом</strong>: во время частного солнечного затмения маленькие просветы между листьями работают как отверстия камеры-обскуры и отбрасывают на землю изображения «надкушенного» Солнца. Вы смотрите на землю, а Солнце у вас за спиной, поэтому это безопасно.",
            "<strong>Корона</strong>: когда полное затмение скрывает яркий диск Солнца, становится видна его внешняя атмосфера – белое сияние, которое обычно теряется в слепящем свете.",
            "<strong>Доказательство того, что Земля круглая</strong>: край земной тени на Луне всегда изогнут. В Древней Греции Аристотель приводил это как довод в пользу того, что Земля круглая."
          ]
        ],
        [
          "h2",
          "Сцена из игры"
        ],
        [
          "p",
          "В световой головоломке PRISM от A Driven нет ни Солнца, ни Луны, ни поля с затмением. Общее у них – вопрос о том, что стоит на пути света. Стена в игре останавливает луч, только если находится на его пути. Если стена всего на одну клетку в стороне, свет проходит мимо, так же как не бывает солнечного затмения, когда Луна проходит чуть в стороне от Солнца. В <a href=\"/ru/daily/\">головоломке дня</a> посмотрите, что стоит на пути каждого луча. В некоторые дни стен нет совсем."
        ]
      ],
      "check": [
        {
          "q": "Чем солнечное затмение отличается от лунного?",
          "a": "При солнечном затмении Луна находится между Солнцем и Землёй и закрывает Солнце. При лунном затмении Земля находится между Солнцем и Луной, и Луна входит в тень Земли. Солнечное затмение бывает в новолуние, а лунное – в полнолуние."
        },
        {
          "q": "Луна намного меньше Солнца. Как она может закрыть его целиком?",
          "a": "Диаметр Солнца примерно в 400 раз больше диаметра Луны, но и находится оно примерно в 400 раз дальше, поэтому на небе они кажутся почти одинаковыми. Когда Луна чуть дальше от нас, она не может закрыть всё Солнце и остаётся кольцо: это кольцеобразное затмение."
        },
        {
          "q": "Почему затмения бывают не каждый месяц?",
          "a": "Путь Луны вокруг Земли наклонён примерно на 5 градусов к пути Земли вокруг Солнца. Чаще всего Луна проходит выше или ниже Солнца либо выше или ниже тени Земли."
        },
        {
          "q": "Почему во время полного лунного затмения Луна выглядит красной?",
          "a": "Когда солнечный свет проходит сквозь воздух вокруг Земли, синий свет рассеивается в стороны. Оставшийся красный свет преломляется в воздухе, попадает в тень Земли и освещает Луну."
        }
      ],
      "differs": [
        "Источник света в игре испускает одну линию света без ширины, поэтому в ней нет ни полной тени, ни полутени. Настоящее Солнце – широкий источник света, поэтому есть места, где закрыта только его часть.",
        "В игре свет, дошедший до стены, полностью на ней заканчивается. При настоящем лунном затмении немного красного света, преломлённого воздухом, попадает внутрь тени.",
        "Элементы в игре никогда не переходят на другую клетку; только некоторые, например зеркала, поворачиваются на месте. Настоящее затмение начинается и заканчивается потому, что Луна и Земля движутся.",
        "Рисунок и опыты на этой странице не передают настоящих размеров и расстояний. Если бы Земля была шаром диаметром 24 см, Луна была бы диаметром около 6,5 см и находилась бы примерно в 7 м от неё."
      ]
    },
  },
};
