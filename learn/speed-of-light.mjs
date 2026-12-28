/**
 * 개념 페이지 19 「빛의 속도」(`/learn/speed-of-light/`). 2026-12-29 작성.
 * ko·en을 쓰고 검수한 뒤 나머지 13개 언어를 더한다. 모든 언어의 블록 수와 순서는 같다.
 * 게임에 챕터가 없는 교과 개념이라 `chapter: null`이다.
 *
 * ## 물리와 계산
 * - 진공에서 빛의 속력 299,792,458m/s(1983년부터 미터의 정의로 고정된 값).
 * - 지구 둘레 40,075km → 1초에 7.48바퀴. 달 384,400km → 1.28초. 태양 1억 4960만 km → 499초(8분 19초).
 *   프록시마 켄타우리 4.25광년 → 약 40조 km. 1광년 = 9.46조 km.
 * - 물질 속 속력 = 진공 속력 ÷ 굴절률: 공기 1.0003, 물 1.33(22만 5천), 유리 1.5(20만), 다이아몬드 2.42(12만 4천 km/s).
 * - 소리 340m/s(15도 공기): 170m에 0.5초, 1km에 3초쯤.
 * - 전자레인지 2450MHz: 파장 12.2cm, 뜨거운 자리 사이 반 파장 6.1cm. 2 × 0.06 × 2,450,000,000 = 294,000,000m/s.
 * - 뢰머 1676년(이오의 식), 피조 1849년(톱니바퀴, 거울까지 약 8.6km, 약 31만 3000km/s).
 * - 정지 궤도 위성 고도 약 3만 6000km → 올라갔다 내려오는 데 약 0.24초. 유리 섬유 1만 km → 약 0.05초.
 * - 그림 `img/learn/speed-of-light-*.svg`(tools/learn-diagrams.mjs 14번). 크기와 거리는 실제 비율이 아니다.
 *
 * ## 2026-12-29 검수 반영
 * - 뢰머: 지구가 멀어지는 동안 보이는 것은 이오가 그림자에서 나오는 때다.
 * - 회전 접시 없이 쓰지 말라는 전자레인지가 많아 설명서를 먼저 보고, 도는 축은 엎은 그릇으로 덮는다(영국 왕립화학회 안내).
 *
 * ## 교육과정
 * - 우리나라 초·중 성취기준에서 근거를 찾아 적지 않고 「심화」로 둔다.
 * - 영국 KS3 Light waves: light waves travelling through a vacuum; speed of light. NGSS HS-PS4-1(진동수·파장·속력).
 *
 * ## 다른 페이지와 겹치지 않게
 * - 느려져서 꺾이는 까닭은 refraction, 광섬유의 원리는 total-internal-reflection에 있어 링크만 한다.
 */
export default {
  slug: 'speed-of-light',
  order: 19,
  chapter: null,
  date: '2026-12-29',
  updated: '2026-12-29',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant', 'th', 'es', 'fr', 'it', 'pt-BR', 'id', 'de', 'vi', 'tr', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 속도',
      seoTitle: '빛의 속도는 얼마나 빠를까: 초속 30만 km를 초콜릿으로 재기 | PRISM',
      subtitle: '냄비 뚜껑과 초콜릿으로 하는 실험 · 교과 개념',
      desc: '빛은 진공에서 1초에 약 30만 km를 갑니다. 소리와 견주어 보고 전자레인지와 초콜릿으로 직접 어림해 봅니다. 달빛과 햇빛이 오는 데 걸리는 시간, 광년의 뜻, 물속에서 느려지는 빛도 알아봅니다.',
      definition: '빛의 속도는 빛이 1초 동안 나아가는 거리로, 진공에서는 초속 약 30만 km(정확히 299,792,458m)입니다. 진공에서는 빛의 색과 관계없이 같고, 물이나 유리 같은 물질 속에서는 이보다 느려집니다.',
      level: '초등 고학년부터 중학생(계산은 중학생)',
      minutes: '30분',
      materials: '첫 번째 실험: 냄비 뚜껑 2개, 170m쯤 트인 안전한 곳, 거리를 잴 지도 앱, 함께할 친구. 두 번째 실험: 전자레인지, 넓적한 판 초콜릿, 전자레인지에 써도 되는 평평한 접시와 넓은 그릇, 자, 도와줄 어른.',
      curriculum: '우리나라 초·중학교 과학에서는 빛 단원을 넓히는 심화 내용입니다. 영국에서는 KS3(만 11~14세) 과학의 「빛의 파동」에 빛의 속력이 나오고, 미국 NGSS에서는 고등학교 HS-PS4-1이 파동의 진동수, 파장, 속력의 관계를 다룹니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '빛은 너무 빨라서 스톱워치로는 잴 수 없습니다. 그래서 첫 번째 실험에서는 소리와 견주어 얼마나 빠른지 느껴 보고, 두 번째 실험에서는 부엌에서 빛의 속도를 어림해 봅니다.'],
        ['h3', '1. 먼저 보이고 나중에 들린다'],
        ['ol', [
          '차가 다니지 않는 트인 곳에서 지도 앱으로 170m쯤 떨어진 두 자리를 고릅니다. 긴 운동장이나 공원 산책로가 좋습니다.',
          '친구가 한쪽 끝에서 팔을 크게 벌렸다가 냄비 뚜껑 두 개를 맞부딪칩니다. 몇 초 쉬었다가 여러 번 되풀이합니다.',
          '반대쪽 끝에서 뚜껑이 부딪치는 모습과 소리를 견주어 봅니다. 휴대폰으로 찍어 천천히 되돌려 보면 더 잘 보입니다.',
        ]],
        ['p', '뚜껑이 부딪치는 모습이 먼저 보이고, 소리는 0.5초쯤 뒤에 들립니다. 소리는 공기 속에서 1초에 약 340m를 가므로 170m를 오는 데 0.5초가 걸립니다. 빛은 같은 거리를 100만분의 1초도 안 되어 지나옵니다.'],
        ['h3', '2. 초콜릿으로 빛의 속도 어림하기'],
        ['ol', [
          '어른이 먼저 전자레인지 설명서를 봅니다. 회전 접시 없이 쓰지 말라고 되어 있으면 데우는 실험은 하지 않고, 아래의 6cm로 계산만 해 봅니다.',
          '써도 된다면 어른이 회전 접시와 돌림 고리를 빼고, 바닥 가운데의 도는 축에 닿지 않게 전자레인지에 써도 되는 넓은 그릇을 엎어 덮은 뒤 그 위에 평평한 접시를 놓습니다. 접시가 돌면 자국이 고르게 퍼져 실험이 되지 않습니다.',
          '판 초콜릿의 평평한 면이 위로 오게 접시에 놓습니다. 중간 세기로 10~15초 데운 뒤 살펴보고, 그다음부터는 5~10초씩 더 데웁니다. 두세 군데가 물러지기 시작하면 바로 멈춥니다.',
          '물러진 자리 가운데 이웃한 두 곳을 골라 한가운데에서 한가운데까지의 거리를 잽니다. 6cm쯤 되는 일이 많습니다.',
          '전자레인지에 붙은 표에서 진동수를 찾습니다. 대개 2450MHz, 곧 1초에 24억 5천만 번입니다.',
          '「잰 거리 × 2 × 진동수」를 셈합니다. 6cm라면 0.06m × 2 × 2,450,000,000 = 294,000,000이므로 초속 약 29만 4천 km입니다.',
        ]],
        ['p', '전자레인지의 전자기파인 마이크로파는 눈에 보이지 않지만 빛과 같은 무리의 파동이고, 같은 속도로 나아갑니다. 전자레인지 안에서는 되돌아온 파동끼리 겹쳐 세게 데워지는 곳과 거의 데워지지 않는 곳이 생깁니다. 세게 데워지는 이웃한 두 곳의 거리는 파장의 절반쯤이라, 2를 곱하면 파장이 됩니다. 파장에 1초 동안의 진동 횟수를 곱하면 1초에 나아간 거리, 곧 속도가 나옵니다.'],
        ['p', '자국은 벽에서 여러 방향으로 되돌아온 파동이 함께 만들기 때문에 모양이 비뚤거나 간격이 다르게 나올 수 있습니다. 접시를 돌리는 대신 안에서 전파를 휘젓는 전자레인지에서는 자국이 잘 생기지 않습니다. 이 실험은 정확히 재는 방법이 아니라 어림하는 방법입니다.'],
        ['note', '<strong>안전</strong>: 두 번째 실험은 꼭 어른과 함께 합니다. 설명서에서 회전 접시를 빼지 말라고 하면 따릅니다. 전자레인지를 비운 채로 돌리지 않고, 금속이나 은박지를 넣지 않고, 겉을 뜯지 않습니다. 접시와 녹은 초콜릿은 뜨거울 수 있으니, 식을 때까지 손가락으로 만지지 않습니다. 끝나면 돌림 고리와 회전 접시를 제자리에 돌려놓습니다. 첫 번째 실험에서는 뚜껑을 귀 가까이에서 치지 않고, 천둥 번개가 칠 때는 밖에서 실험하지 않습니다.'],
        ['h2', '빛은 얼마나 빠를까'],
        ['p', '초속 30만 km면 1초에 지구 둘레를 약 7바퀴 반 도는 거리를 갑니다. 방 안에서는 불을 켜는 순간 온 방이 한꺼번에 밝아지는 것처럼 보입니다. 하지만 우주에서는 이렇게 빠른 빛도 오는 데 시간이 걸립니다.'],
        ['img', { src: '/img/learn/speed-of-light-ko.svg', alt: '그림: 빛이 지구까지 오는 데 걸리는 시간을 세 줄로 견줍니다. 첫째 줄은 달에서 지구까지 약 38만 km, 1.3초쯤입니다. 둘째 줄은 태양에서 지구까지 약 1억 5000만 km, 8분 20초쯤입니다. 셋째 줄은 태양 다음으로 가까운 별 프록시마 켄타우리에서 지구까지 약 40조 km, 4.2년쯤입니다. 크기와 거리는 실제 비율이 아닙니다.', w: 640, h: 400 }],
        ['p', '그래서 우리가 보는 해는 8분 20초쯤 전의 해이고, 별빛은 몇 년, 몇백 년, 때로는 훨씬 더 오래전에 별을 떠난 빛입니다. 먼 하늘을 본다는 것은 옛날을 보는 일이기도 합니다.'],
        ['h3', '광년은 시간이 아니라 거리'],
        ['p', '<strong>광년</strong>은 빛이 진공에서 1년 동안 나아가는 거리로, 약 9조 4600억 km입니다. 「년」이라는 글자가 들어 있지만 시간의 단위가 아닙니다. 별까지의 거리를 km로 쓰면 숫자가 너무 길어져서 광년을 씁니다.'],
        ['h3', '물질 속에서는 느려진다'],
        ['p', '빛은 물이나 유리 속에서 느려졌다가, 다시 공기로 나오면 도로 빨라집니다. 이렇게 속력이 달라지기 때문에 경계에 비스듬히 닿은 빛이 <a href="/learn/refraction/">꺾입니다</a>.'],
        ['table', [
          ['빛이 지나는 곳', '1초에 가는 거리', '진공과 견주면'],
          ['진공', '약 30만 km', '가장 빠름'],
          ['공기', '약 30만 km', '0.03%쯤 느림'],
          ['물', '약 22만 5천 km', '약 4분의 3'],
          ['유리', '약 20만 km', '약 3분의 2'],
          ['다이아몬드', '약 12만 4천 km', '약 5분의 2'],
        ]],
        ['p', '진공에서는 빨간빛도 파란빛도 똑같이 빠릅니다. 유리 속에서는 대개 파란빛이 빨간빛보다 조금 더 느려지고, 그래서 프리즘을 지난 흰빛이 <a href="/learn/dispersion/">여러 색으로 갈라집니다</a>.'],
        ['h2', '빛의 속도를 어떻게 알아냈을까'],
        ['ul', [
          '<strong>1676년, 뢰머</strong>: 덴마크 천문학자 뢰머는 목성의 위성 이오가 목성 그림자에 숨었다가 다시 나오는 때를 오래 살폈습니다. 지구가 목성에서 멀어지는 동안에는 이오가 그림자에서 나오는 때가 예상보다 점점 늦어지는 것을 보고, 빛이 오는 데 시간이 걸린다고 설명했습니다.',
          '<strong>1849년, 피조</strong>: 프랑스 과학자 피조는 빠르게 도는 톱니바퀴 틈으로 빛을 내보내고, 8km 넘게 떨어진 거울에서 되돌아온 빛이 옆의 톱니에 가려지는 빠르기를 찾아 속도를 셈했습니다. 오늘날의 값보다 4~5%쯤 큰 값이었습니다.',
          '<strong>1983년, 미터의 약속</strong>: 재는 방법이 매우 정밀해지자, 빛의 속도를 초속 299,792,458m로 정해 두고 거꾸로 1m를 빛이 299,792,458분의 1초 동안 진공에서 나아가는 거리로 정했습니다.',
        ]],
        ['h2', '생활 속의 빛의 속도'],
        ['ul', [
          '<strong>번개와 천둥</strong>: 번개는 거의 곧바로 보이지만 소리는 1km를 오는 데 3초쯤 걸립니다. 번개를 보고 천둥을 들을 때까지의 초를 3으로 나누면 몇 km 떨어져 있는지 어림할 수 있습니다. 천둥이 들리면 이미 위험한 거리이니 바로 건물 안으로 들어갑니다.',
          '<strong>위성 위치 확인</strong>: 휴대폰은 여러 위성에서 온 전파가 얼마나 걸려 도착했는지로 자기 자리를 찾습니다. 전파도 빛의 속도로 나아가므로, 시간이 100만분의 1초만 틀려도 거리는 300m쯤 어긋납니다.',
          '<strong>먼 나라와의 통화</strong>: <a href="/learn/total-internal-reflection/">유리로 만든 광섬유</a> 속의 빛은 1만 km를 가는 데 0.05초쯤 걸립니다. 높이 약 3만 6천 km의 위성을 거치면 한 번 올라갔다 내려오는 데만 0.24초쯤 걸립니다.',
        ]],
        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에서는 조각을 돌리면 빛의 길이 곧바로 새로 그려집니다. 게임은 빛이 나아가는 데 걸리는 시간을 계산하지 않습니다. 실제 빛도 10cm쯤 되는 판을 가로지르는 데 약 30억분의 1초밖에 걸리지 않으니, 눈으로 보아서는 실제와 다를 것이 없습니다. <a href="/daily/">오늘의 빛 퍼즐</a>에서 조각을 하나 돌려 보고, 먼 칸의 빛까지 한꺼번에 바뀌는 것을 살펴보세요.'],
      ],
      check: [
        { q: '빛은 1초에 얼마나 갈까요?', a: '진공에서 약 30만 km, 정확히는 299,792,458m를 갑니다. 지구 둘레를 약 7바퀴 반 도는 거리입니다.' },
        { q: '햇빛이 지구까지 오는 데 얼마나 걸릴까요?', a: '약 8분 20초 걸립니다. 태양까지의 거리가 약 1억 5000만 km이기 때문입니다. 그래서 우리가 보는 해는 8분 20초쯤 전의 모습입니다.' },
        { q: '1광년은 시간일까요, 거리일까요?', a: '거리입니다. 빛이 진공에서 1년 동안 나아가는 거리로, 약 9조 4600억 km입니다.' },
        { q: '빛의 속도는 어디에서나 같을까요?', a: '진공에서는 언제나 같지만 물질 속에서는 느려집니다. 물속에서는 진공에서의 약 4분의 3, 유리 속에서는 약 3분의 2입니다.' },
      ],
      differs: [
        '게임에서는 판에 있는 모든 빛의 길이 한꺼번에 나타납니다. 실제 빛은 아주 짧지만 시간이 걸려 차례로 닿습니다.',
        '게임의 빛은 어떤 조각을 지나도 빠르기가 달라지지 않습니다. 실제 빛은 프리즘이나 색 필터의 유리 속에서 느려집니다.',
        '이 페이지의 그림은 크기와 거리를 실제 비율대로 그리지 않았습니다. 지구와 달 사이를 1cm로 그린다면 태양은 약 4m, 프록시마 켄타우리는 약 1000km 떨어진 곳에 그려야 합니다.',
        '속력은 빠르기만, 속도는 빠르기와 방향을 함께 나타내는 말입니다. 여기서는 널리 쓰는 대로 「빛의 속도」라고 썼지만 숫자는 모두 속력입니다.',
      ],
    },
    en: {
      title: 'The speed of light',
      seoTitle: 'Speed of Light: How Fast Is It, and How to Measure It with Chocolate | PRISM',
      subtitle: 'Experiments with pan lids and chocolate · science concept',
      desc: 'Light travels about 300,000 km every second in a vacuum. Compare it with sound, estimate it with a microwave oven and chocolate, and learn how long moonlight and sunlight take to reach us, what a light-year is and why light slows down in water.',
      definition: 'The speed of light is the distance light travels in one second: about 300,000 km (186,000 miles) in a vacuum, or exactly 299,792,458 meters. In a vacuum it is the same for every color, and in materials such as water and glass light travels more slowly.',
      level: 'Upper elementary through middle school (the calculation suits middle school)',
      minutes: '30 minutes',
      materials: 'First experiment: two pan lids, a safe open space about 170 m (560 ft) long, a map app to measure the distance, and a friend. Second experiment: a microwave oven, a wide flat chocolate bar, a flat plate and a wide bowl that are both microwave-safe, a ruler and an adult to help.',
      curriculum: 'In England, the speed of light is part of the KS3 science topic on light waves (ages 11 to 14). In the United States, NGSS HS-PS4-1 covers how the frequency, wavelength and speed of waves are related. In Korea this page goes beyond the elementary and middle school units on light.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'Light is far too fast for a stopwatch. So the first experiment compares it with sound to give you a feel for how fast it is, and the second estimates the speed of light in a kitchen.'],
        ['h3', '1. See it first, hear it later'],
        ['ol', [
          'In an open place with no traffic, use a map app to pick two spots about 170 m (560 ft) apart. A long sports field or a park path works well.',
          'At one end, a friend opens both arms wide and claps two pan lids together, waits a few seconds and does it again several times.',
          'From the other end, compare the moment you see the lids meet with the moment you hear them. It is easier to notice if you film it on a phone and play it back slowly.',
        ]],
        ['p', 'You see the lids meet first, and the sound arrives about half a second later. Sound travels about 340 m (1,100 ft) per second in air, so it needs half a second for 170 m. Light covers the same distance in less than one millionth of a second.'],
        ['h3', '2. Estimate the speed of light with chocolate'],
        ['ol', [
          'First, an adult checks the manual of the microwave oven. If it says not to run the oven without the turntable, skip the heating and just do the calculation with the 6 cm below.',
          'If it is allowed, the adult takes out the turntable and its rotating ring, covers the turning shaft in the middle of the floor with a wide microwave-safe bowl placed upside down so that it does not touch the shaft, and sets the flat plate on top. If the plate turns, the marks spread out evenly and the experiment does not work.',
          'Lay the chocolate bar on the plate with its flat side up. Heat it on medium power for 10 to 15 seconds and check it, then add 5 to 10 seconds at a time. Stop as soon as two or three spots begin to soften.',
          'Pick two soft spots next to each other and measure from the center of one to the center of the other. It is often about 6 cm (2.4 in).',
          'Find the frequency on the label of the oven. It is usually 2450 MHz, which means 2,450,000,000 times per second.',
          'Work out “distance × 2 × frequency”. For 6 cm that is 0.06 m × 2 × 2,450,000,000 = 294,000,000, or about 294,000 km per second.',
        ]],
        ['p', 'The microwaves in the oven are invisible, but they belong to the same family of waves as light and travel at the same speed. Inside the oven, waves that bounce back overlap, so some places heat strongly and others hardly at all. Two neighboring hot places are about half a wavelength apart, so doubling the distance gives the wavelength. Multiply the wavelength by the number of vibrations in one second and you get the distance traveled in one second, which is the speed.'],
        ['p', 'Waves bouncing off the walls in many directions make the marks together, so they can be uneven or differently spaced. Some ovens stir the waves inside instead of turning the plate, and in those the marks do not show well. This is a way to estimate the speed, not to measure it precisely.'],
        ['note', '<strong>Safety</strong>: always do the second experiment with an adult, and follow the manual if it says not to remove the turntable. Never run the oven empty, never put metal or foil in it, and never open its casing. The plate and the melted chocolate can be hot, so do not touch them with your fingers until they have cooled. Put the ring and turntable back when you finish. In the first experiment, do not clap the lids close to anyone’s ears, and do not go outside for it when there is thunder or lightning.'],
        ['h2', 'How fast is light?'],
        ['p', 'At 300,000 km per second, light covers a distance equal to about seven and a half trips around Earth in one second. When you switch on a lamp, the whole room seems to light up at once. In space, though, even something this fast takes time to arrive.'],
        ['img', { src: '/img/learn/speed-of-light-en.svg', alt: 'Diagram: three rows compare how long light takes to reach Earth. In the first row, from the Moon to Earth, about 380,000 km, it takes about 1.3 seconds. In the second row, from the Sun to Earth, about 150 million km, it takes about 8 minutes 20 seconds. In the third row, from Proxima Centauri, the nearest star after the Sun, to Earth, about 40 trillion km, it takes about 4.2 years. Sizes and distances are not to scale.', w: 640, h: 400 }],
        ['p', 'So the Sun we see is the Sun of about 8 minutes 20 seconds ago, and starlight left its star years, centuries or sometimes far longer ago. To look far into the sky is also to look into the past.'],
        ['h3', 'A light-year is a distance, not a time'],
        ['p', 'A <strong>light-year</strong> is the distance light travels in a vacuum in one year, about 9.46 trillion km (5.88 trillion miles). It has the word “year” in it, but it is not a unit of time. We use it because distances to stars in kilometers are very long numbers.'],
        ['h3', 'Light slows down in materials'],
        ['p', 'Light slows down in water or glass, and speeds up again when it comes back out into air. Because its speed changes, light that meets the boundary at a slant <a href="/en/learn/refraction/">bends</a>.'],
        ['table', [
          ['Where the light is', 'Distance in one second', 'Compared with a vacuum'],
          ['Vacuum', 'about 300,000 km', 'the fastest'],
          ['Air', 'about 300,000 km', 'about 0.03% slower'],
          ['Water', 'about 225,000 km', 'about three quarters'],
          ['Glass', 'about 200,000 km', 'about two thirds'],
          ['Diamond', 'about 124,000 km', 'about two fifths'],
        ]],
        ['p', 'In a vacuum, red light and blue light are equally fast. In glass, blue light usually slows down a little more than red light, and that is why white light passing through a prism <a href="/en/learn/dispersion/">splits into colors</a>.'],
        ['h2', 'How did people find the speed of light?'],
        ['ul', [
          '<strong>1676, Rømer</strong>: the Danish astronomer Ole Rømer kept track of the times when Io, a moon of Jupiter, went into Jupiter’s shadow and came out again. While Earth was moving away from Jupiter, Io came out of the shadow later and later than expected. He explained that light needs time to reach us.',
          '<strong>1849, Fizeau</strong>: the French scientist Hippolyte Fizeau sent light through the gaps of a fast-spinning toothed wheel to a mirror more than 8 km (5 miles) away. He found how fast the wheel had to turn for the returning light to be blocked by the next tooth, and worked out the speed. His value was about 4 to 5% higher than today’s.',
          '<strong>1983, a new meter</strong>: once measurements had become extremely precise, the speed of light was fixed at 299,792,458 meters per second. One meter is now defined as the distance light travels in a vacuum in 1/299,792,458 of a second.',
        ]],
        ['h2', 'The speed of light in daily life'],
        ['ul', [
          '<strong>Lightning and thunder</strong>: you see lightning almost at once, but its sound needs about 3 seconds for each kilometer (5 seconds for each mile). Count the seconds between the flash and the thunder and divide by 3 to estimate the distance in kilometers. If you can hear thunder, you are already close enough to be in danger, so go indoors right away.',
          '<strong>Satellite navigation</strong>: a phone finds its position from how long radio signals from several satellites took to arrive. Radio waves also travel at the speed of light, so a timing error of just one millionth of a second puts the distance off by about 300 m (1,000 ft).',
          '<strong>Calls to faraway countries</strong>: light in <a href="/en/learn/total-internal-reflection/">optical fibers made of glass</a> takes about 0.05 seconds to travel 10,000 km. A signal sent through a satellite about 36,000 km up takes about 0.24 seconds just to go up and come down once.',
        ]],
        ['h2', 'A scene in the game'],
        ['p', 'In the light puzzle PRISM by A Driven, the path of the light is redrawn immediately when you turn a piece. The game does not work out how long the light takes to travel. Real light would cross a board about 10 cm wide in roughly one three-billionth of a second, so to your eyes there is no difference. Turn one piece in <a href="/en/daily/">today’s light puzzles</a> and watch how even the light in faraway squares changes at the same moment.'],
      ],
      check: [
        { q: 'How far does light travel in one second?', a: 'About 300,000 km (186,000 miles) in a vacuum, or exactly 299,792,458 meters. That equals about seven and a half trips around Earth.' },
        { q: 'How long does sunlight take to reach Earth?', a: 'About 8 minutes 20 seconds, because the Sun is about 150 million km (93 million miles) away. The Sun we see is the Sun of about 8 minutes 20 seconds ago.' },
        { q: 'Is a light-year a time or a distance?', a: 'A distance. It is how far light travels in a vacuum in one year, about 9.46 trillion km (5.88 trillion miles).' },
        { q: 'Is the speed of light the same everywhere?', a: 'It is always the same in a vacuum, but light is slower in materials. In water it travels at about three quarters of its speed in a vacuum, and in glass at about two thirds.' },
      ],
      differs: [
        'In the game, every light path on the board appears at once. Real light reaches one place after another, although the time it takes is extremely short.',
        'Light in the game never changes speed, whatever piece it passes through. Real light slows down in the glass of a prism or a color filter.',
        'The diagram on this page does not keep the real sizes and distances. If the distance from Earth to the Moon were drawn as 1 cm (0.4 in), the Sun would have to be about 4 m (13 ft) away and Proxima Centauri about 1,000 km (600 miles) away.',
        'In physics, speed tells you only how fast something moves, while velocity also includes the direction. The numbers on this page are all speeds.',
      ],
    },
    'ja': {
      "title": "光の速さ",
      "seoTitle": "光の速さはどのくらい？秒速30万kmをチョコレートではかる実験 | PRISM",
      "subtitle": "なべのふたとチョコレートの実験 · 教科の概念",
      "desc": "光は真空中を1秒間に約30万km進みます。音とくらべたり、電子レンジとチョコレートで見積もったりして、光の速さをたしかめます。月や太陽の光がとどくまでの時間、光年の意味、水の中で光がおそくなるわけもわかります。",
      "definition": "光の速さとは、光が1秒間に進む距離のことで、真空中では約30万km、正確には299,792,458mです。真空中ではどの色の光も同じ速さですが、水やガラスなどの物質の中ではこれよりおそくなります。",
      "level": "小学校高学年〜中学生（計算は中学生向け）",
      "minutes": "30分",
      "materials": "1つ目の実験：なべのふた2枚、170mくらいの見通しがよく安全な場所、距離をはかる地図アプリ、いっしょにやる友だち。2つ目の実験：電子レンジ、平たくて大きめの板チョコレート、電子レンジで使える平らな皿と大きめのボウル、ものさし、手伝ってくれる大人。",
      "curriculum": "イギリス（イングランド）では、KS3（11〜14歳）の理科の「光の波」で光の速さを学びます。アメリカのNGSSでは、高校のHS-PS4-1で、波の振動数、波長、速さの関係を扱います。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "光はとても速いので、ストップウォッチでははかれません。そこで1つ目の実験では、音とくらべて光がどれほど速いかを感じてみます。2つ目の実験では、台所で光の速さを見積もります。"
        ],
        [
          "h3",
          "1. 先に見えて、あとから聞こえる"
        ],
        [
          "ol",
          [
            "車の通らない開けた場所で、地図アプリを使って170mくらいはなれた2つの地点を選びます。長い運動場や公園の散歩道が向いています。",
            "友だちが片方のはしで両腕を大きく広げ、なべのふた2枚を打ち合わせます。数秒待って、これを何回かくり返します。",
            "反対のはしから、ふたがぶつかるのが見えた瞬間と、音が聞こえた瞬間をくらべます。スマートフォンで動画をとってゆっくり再生すると、ちがいがわかりやすくなります。"
          ]
        ],
        [
          "p",
          "先にふたのぶつかるようすが見え、音は約0.5秒おくれて聞こえます。音は空気中を1秒間に約340m進むので、170m進むのに0.5秒かかります。光は同じ距離を100万分の1秒もかからずに進みます。"
        ],
        [
          "h3",
          "2. チョコレートで光の速さを見積もる"
        ],
        [
          "ol",
          [
            "まず、大人が電子レンジの説明書を確認します。ターンテーブル（回転皿）なしで動かしてはいけないと書いてあれば、温める手順はとばして、下の6cmという値で計算だけをします。",
            "外してもよい場合は、大人がターンテーブルとその下の回転リングを取り出します。電子レンジで使える大きめのボウルをふせて、底のまん中にある回転軸にふれないようにかぶせ、その上に平らな皿を置きます。皿が回ると、あとが全体に広がってしまい、実験になりません。",
            "板チョコレートの平らな面を上にして皿にのせます。中くらいの出力で10〜15秒温めてようすを見て、そのあとは5〜10秒ずつ温めます。2、3か所がやわらかくなり始めたらすぐに止めます。",
            "やわらかくなったところのうち、となり合う2か所を選び、中心から中心までの距離をはかります。6cmくらいになることが多いです。",
            "電子レンジの表示ラベルで周波数（振動数）を探します。ふつうは2450MHz、つまり1秒間に2,450,000,000回です。",
            "「はかった距離 × 2 × 振動数」を計算します。6cmなら0.06m × 2 × 2,450,000,000 = 294,000,000なので、秒速約29万4000kmです。"
          ]
        ],
        [
          "p",
          "電子レンジのマイクロ波は目に見えませんが、光と同じ仲間の波で、光と同じ速さで進みます。電子レンジの中では、はね返ってきた波どうしが重なり、強く温まるところとほとんど温まらないところができます。強く温まるとなり合う2か所の距離は波長の約半分なので、2倍すると波長になります。波長に1秒間の振動の回数をかけると、1秒間に進む距離、つまり速さが求められます。"
        ],
        [
          "p",
          "あとは、かべでいろいろな向きにはね返った波がいっしょに作るので、形がいびつになったり、間隔がちがったりすることがあります。皿を回すかわりに中で電波をかき混ぜる電子レンジでは、あとがはっきり出ません。この実験は正確にはかる方法ではなく、見積もる方法です。"
        ],
        [
          "note",
          "<strong>安全</strong>：2つ目の実験は、かならず大人といっしょに行い、説明書にターンテーブルを外さないように書いてあれば、それにしたがいます。電子レンジを空のまま動かしたり、金属やアルミホイルを入れたり、外側のカバーを開けたりしてはいけません。皿ととけたチョコレートは熱いことがあるので、冷めるまで指でさわりません。終わったら、回転リングとターンテーブルを元にもどします。1つ目の実験では、耳の近くでふたを打ち合わせません。かみなりが鳴ったり光ったりしているときは、外で実験をしません。"
        ],
        [
          "h2",
          "光はどのくらい速いのか"
        ],
        [
          "p",
          "秒速30万kmとは、1秒間に地球を約7周半する距離を進む速さです。部屋の明かりをつけると、部屋全体が一度に明るくなるように見えます。けれども宇宙では、これほど速い光でもとどくまでに時間がかかります。"
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-ja.svg",
            "alt": "図：光が地球にとどくまでの時間を3段でくらべます。1段目は月から地球まで約38万kmで、約1.3秒です。2段目は太陽から地球まで約1億5000万kmで、約8分20秒です。3段目は、太陽の次に近い恒星プロキシマ・ケンタウリから地球まで約40兆kmで、約4.2年です。大きさと距離は実際の比率どおりではありません。",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "ですから、わたしたちが見ている太陽は約8分20秒前の太陽です。星の光は、何年も前、何百年も前、ときにはそれよりはるか昔に星を出た光です。遠くの空を見ることは、昔を見ることでもあります。"
        ],
        [
          "h3",
          "光年は時間ではなく距離"
        ],
        [
          "p",
          "<strong>光年</strong>は、光が真空中を1年間に進む距離で、約9兆4600億kmです。「年」という字が入っていますが、時間の単位ではありません。星までの距離をkmで表すと数字がとても長くなるので、光年を使います。"
        ],
        [
          "h3",
          "物質の中ではおそくなる"
        ],
        [
          "p",
          "光は水やガラスの中ではおそくなり、空気中に出るとまた速くなります。このように速さが変わるので、境界面にななめに当たった光は<a href=\"/ja/learn/refraction/\">曲がります</a>。"
        ],
        [
          "table",
          [
            [
              "光が進むところ",
              "1秒間に進む距離",
              "真空中とくらべると"
            ],
            [
              "真空",
              "約30万km",
              "いちばん速い"
            ],
            [
              "空気",
              "約30万km",
              "約0.03%おそい"
            ],
            [
              "水",
              "約22万5000km",
              "約4分の3"
            ],
            [
              "ガラス",
              "約20万km",
              "約3分の2"
            ],
            [
              "ダイヤモンド",
              "約12万4000km",
              "約5分の2"
            ]
          ]
        ],
        [
          "p",
          "真空中では、赤い光も青い光も同じ速さです。ガラスの中では、ふつう青い光のほうが赤い光より少しだけおそくなります。プリズムを通った白い光が<a href=\"/ja/learn/dispersion/\">いろいろな色に分かれる</a>のはそのためです。"
        ],
        [
          "h2",
          "光の速さはどうやってわかったのか"
        ],
        [
          "ul",
          [
            "<strong>1676年、レーマー</strong>：デンマークの天文学者オーレ・レーマーは、木星の衛星イオが木星のかげに入る時刻と、かげから出てくる時刻を記録し続けました。地球が木星から遠ざかっているあいだ、イオがかげから出てくる時刻は、予想よりだんだんおくれていきました。レーマーは、光がとどくのに時間がかかるからだと説明しました。",
            "<strong>1849年、フィゾー</strong>：フランスの科学者イッポリート・フィゾーは、高速で回る歯車のすき間から、8km以上はなれた鏡へ光を送りました。もどってきた光がとなりの歯にさえぎられるときの歯車の回る速さを調べ、そこから光の速さを計算しました。今の値より約4〜5%大きい値でした。",
            "<strong>1983年、新しいメートルの決まり</strong>：とても精密にはかれるようになったので、光の速さを秒速299,792,458mと定めました。今では、光が真空中を299,792,458分の1秒間に進む距離が1mと決められています。"
          ]
        ],
        [
          "h2",
          "くらしの中の光の速さ"
        ],
        [
          "ul",
          [
            "<strong>いなずまとかみなりの音</strong>：いなずまは光るとほぼ同時に見えますが、音は1km進むのに約3秒かかります。光ってから音が聞こえるまでの秒数を3でわると、何kmはなれているかを見積もれます。かみなりの音が聞こえたら、もう危険な距離にいるので、すぐに建物の中に入ってください。",
            "<strong>衛星を使った位置の測定</strong>：スマートフォンは、いくつかの衛星から電波がとどくまでにかかった時間をもとに、自分の位置を求めます。電波も光の速さで進むので、時間が100万分の1秒ずれるだけで、距離は約300mずれます。",
            "<strong>遠い国との通話</strong>：<a href=\"/ja/learn/total-internal-reflection/\">ガラスでできた光ファイバー</a>の中の光は、1万km進むのに約0.05秒かかります。高さ約3万6000kmの衛星を通すと、信号が1回上がって下りてくるだけで約0.24秒かかります。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMでは、ピースを回すと、光の道すじがすぐにかき直されます。ゲームは、光が進むのにかかる時間を計算していません。本物の光も、幅10cmくらいの盤面を横切るのに約30億分の1秒しかかからないので、目で見るかぎりちがいはありません。<a href=\"/ja/daily/\">今日のパズル</a>でピースを1つ回して、遠くのマスの光まで同時に変わるようすを見てみてください。"
        ]
      ],
      "check": [
        {
          "q": "光は1秒間にどのくらい進むでしょう？",
          "a": "真空中で約30万km、正確には299,792,458m進みます。地球を約7周半する距離です。"
        },
        {
          "q": "太陽の光が地球にとどくまで、どのくらいかかるでしょう？",
          "a": "約8分20秒です。太陽までの距離が約1億5000万kmあるからです。わたしたちが見ている太陽は、約8分20秒前の太陽です。"
        },
        {
          "q": "1光年は時間でしょうか、距離でしょうか？",
          "a": "距離です。光が真空中を1年間に進む距離で、約9兆4600億kmです。"
        },
        {
          "q": "光の速さはどこでも同じでしょうか？",
          "a": "真空中ではいつも同じですが、物質の中ではおそくなります。水の中では真空中の約4分の3、ガラスの中では約3分の2の速さです。"
        }
      ],
      "differs": [
        "ゲームでは、盤面のすべての光の道すじが一度に現れます。本物の光は、ごく短い時間ですが、時間をかけて順番にとどきます。",
        "ゲームの光は、どのピースを通っても速さが変わりません。本物の光は、プリズムや色フィルターのガラスの中でおそくなります。",
        "このページの図は、実際の大きさと距離の比率どおりではありません。地球から月までを1cmでかくとすると、太陽は約4m、プロキシマ・ケンタウリは約1000kmはなれたところにかくことになります。",
        "理科では、「速さ」はどれだけ速く動くかだけを表し、「速度」は動く向きもふくめて表します。このページの数値は、すべて速さです。"
      ]
    },
    'zh-Hans': {
      "title": "光速",
      "seoTitle": "光速有多快：用巧克力估算每秒 30 万 km 的光速 | PRISM",
      "subtitle": "锅盖和巧克力实验 · 课本概念",
      "desc": "光在真空中每秒约走 30 万 km。把光和声音比一比，再用微波炉和巧克力估算光速，并了解月光和阳光要多久才能到达地球、光年是什么意思，以及光在水中为什么会变慢。",
      "definition": "光速是光在 1 秒内传播的距离：在真空中约为 30 万 km，精确值是 299,792,458 m。在真空中，各种颜色的光速度都相同；在水、玻璃等物质中，光传播得比在真空中慢。",
      "level": "小学高年级 · 初中（计算部分适合初中）",
      "minutes": "30 分钟",
      "materials": "第一个实验：两个锅盖，一处长约 170 m 的安全开阔场地，用来测距离的地图应用，一位一起做的同学。第二个实验：微波炉，一块又宽又平的板状巧克力，一个平盘子和一个大碗（都要能用于微波炉），一把尺子，一位帮忙的大人。",
      "curriculum": "在英国（英格兰），光速属于 KS3（11～14 岁）科学课“光波”部分的内容。美国 NGSS 的高中标准 HS-PS4-1 讲到波的频率、波长和波速之间的关系。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "光实在太快了，用秒表测不出来。所以第一个实验把光和声音作比较，感受一下光有多快；第二个实验在厨房里估算光速。"
        ],
        [
          "h3",
          "1. 先看见，后听见"
        ],
        [
          "ol",
          [
            "在没有车辆来往的开阔地方，用地图应用选出相距约 170 m 的两个位置。长长的操场或公园步道都很合适。",
            "请同学站在一端，先张开双臂，再把两个锅盖对着拍响。停几秒后再拍，这样重复几次。",
            "你站在另一端，比较看见锅盖相碰的时刻和听到声音的时刻。用手机拍下来再慢放，会更容易看出差别。"
          ]
        ],
        [
          "p",
          "你会先看见锅盖相碰，大约半秒后才听到声音。声音在空气中每秒约传播 340 m，所以传播 170 m 需要半秒。光走完同样的距离，用不了百万分之一秒。"
        ],
        [
          "h3",
          "2. 用巧克力估算光速"
        ],
        [
          "ol",
          [
            "先请大人查看微波炉的说明书。如果上面写着不能在没有转盘的情况下使用，就跳过加热步骤，只用下面的 6 cm 来计算。",
            "如果允许，请大人取出转盘和下面的转环，把一个可用于微波炉的大碗倒扣过来，罩住炉底中央的转轴，注意碗不要碰到转轴，再把平盘子放在碗上。如果盘子转动，加热的痕迹就会均匀散开，实验就做不成了。",
            "把巧克力平的一面朝上放在盘子上。用中火加热 10～15 秒后看一看，之后每次再加热 5～10 秒。一看到有两三处开始变软就立刻停下。",
            "选两处相邻的变软的地方，量出从一处中心到另一处中心的距离。这个距离常常是 6 cm 左右。",
            "在微波炉的铭牌上找到频率。通常是 2450 MHz，也就是每秒振动 2,450,000,000 次。",
            "计算“量出的距离 × 2 × 频率”。如果是 6 cm，就是 0.06 m × 2 × 2,450,000,000 = 294,000,000，即每秒约 29.4 万 km。"
          ]
        ],
        [
          "p",
          "微波炉里的微波看不见，但它和光属于同一类波，传播速度也相同。在微波炉里，反射回来的波互相叠加，有些地方加热得很厉害，有些地方几乎不加热。两个相邻的热点大约相距半个波长，所以把距离乘以 2 就得到波长。再用波长乘以 1 秒内振动的次数，就得到 1 秒内传播的距离，也就是速度。"
        ],
        [
          "p",
          "这些痕迹是从炉壁向许多方向反射的波共同形成的，所以形状可能不规则，间隔也可能不一样。有些微波炉不转动盘子，而是在内部搅动微波，这时痕迹就不明显。这个实验只能估算光速，不能精确测量。"
        ],
        [
          "note",
          "<strong>安全</strong>：第二个实验一定要和大人一起做；如果说明书写着不能取下转盘，就要遵守。不要让微波炉空转，不要放入金属或铝箔，也不要拆开外壳。盘子和熔化的巧克力可能很烫，冷却之前不要用手指去碰。做完后把转环和转盘放回原处。做第一个实验时，不要在耳朵旁边拍锅盖；打雷或有闪电时，不要到户外做实验。"
        ],
        [
          "h2",
          "光有多快"
        ],
        [
          "p",
          "以每秒 30 万 km 的速度，光 1 秒内走过的距离约等于绕地球七圈半。在房间里打开灯，整个房间好像一下子就亮了。可是在太空中，就连这么快的光也要花时间才能到达。"
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-zh-Hans.svg",
            "alt": "图：用三行比较光到达地球需要的时间。第一行从月球到地球，约 38 万 km，约需 1.3 秒。第二行从太阳到地球，约 1.5 亿 km，约需 8 分 20 秒。第三行从除太阳外离我们最近的恒星比邻星到地球，约 40 万亿 km，约需 4.2 年。大小和距离没有按实际比例画。",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "所以，我们看到的太阳是大约 8 分 20 秒前的太阳；星光则是在几年前、几百年前，有时甚至是更久以前离开恒星的。看向遥远的天空，也就是在看过去。"
        ],
        [
          "h3",
          "光年是距离，不是时间"
        ],
        [
          "p",
          "<strong>光年</strong>是光在真空中一年内传播的距离，约为 9.46 万亿 km。它的名字里有“年”字，但它不是时间单位。用 km 表示恒星的距离，数字会非常长，所以我们使用光年。"
        ],
        [
          "h3",
          "光在物质中会变慢"
        ],
        [
          "p",
          "光进入水或玻璃后会变慢，回到空气中又会变快。正因为速度改变，斜射到分界面上的光会<a href=\"/zh-Hans/learn/refraction/\">发生偏折</a>。"
        ],
        [
          "table",
          [
            [
              "光在哪里传播",
              "1 秒内传播的距离",
              "和真空相比"
            ],
            [
              "真空",
              "约 30 万 km",
              "最快"
            ],
            [
              "空气",
              "约 30 万 km",
              "约慢 0.03%"
            ],
            [
              "水",
              "约 22.5 万 km",
              "约四分之三"
            ],
            [
              "玻璃",
              "约 20 万 km",
              "约三分之二"
            ],
            [
              "钻石",
              "约 12.4 万 km",
              "约五分之二"
            ]
          ]
        ],
        [
          "p",
          "在真空中，红光和蓝光一样快。在玻璃中，蓝光通常比红光稍慢一些，所以白光穿过三棱镜时会<a href=\"/zh-Hans/learn/dispersion/\">分成多种颜色</a>。"
        ],
        [
          "h2",
          "人们是怎样知道光速的"
        ],
        [
          "ul",
          [
            "<strong>1676 年，罗默</strong>：丹麦天文学家奥勒·罗默长期记录木星的卫星木卫一进入木星影子和从影子里出来的时刻。他发现，在地球远离木星的那段时间里，木卫一从影子里出来的时刻比预计的越来越晚。他解释说，这是因为光传到我们这里需要时间。",
            "<strong>1849 年，斐索</strong>：法国科学家伊波利特·斐索让光穿过高速旋转的齿轮的齿缝，射向超过 8 km 外的镜子。他找出齿轮转到多快时，返回的光正好被相邻的齿挡住，由此算出了光速。他得到的数值比今天的数值约大 4%～5%。",
            "<strong>1983 年，重新定义米</strong>：测量变得极其精密之后，光速被定为每秒 299,792,458 m。现在，1 m 的定义就是光在真空中 1/299,792,458 秒内传播的距离。"
          ]
        ],
        [
          "h2",
          "生活中的光速"
        ],
        [
          "ul",
          [
            "<strong>闪电和雷声</strong>：闪电几乎立刻就能看见，雷声每传播 1 km 却需要约 3 秒。数一数从看见闪电到听见雷声隔了几秒，再除以 3，就能估算出闪电离你有多少 km。只要能听到雷声，你就已经处在危险的距离之内，要马上进入室内。",
            "<strong>卫星定位</strong>：手机根据几颗卫星发来的无线电信号各用了多长时间到达，算出自己的位置。无线电波也以光速传播，所以时间只要差百万分之一秒，距离就会差约 300 m。",
            "<strong>和遥远的国家通话</strong>：光在<a href=\"/zh-Hans/learn/total-internal-reflection/\">玻璃制成的光纤</a>中传播 1 万 km，约需 0.05 秒。如果信号经过约 3.6 万 km 高的卫星，光是上去再下来一次就约需 0.24 秒。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "在 A Driven 开发的光线解谜游戏 PRISM 里，转动一个零件，光的路径就会立刻重新画出来。游戏不计算光传播所需的时间。真实的光穿过约 10 cm 宽的棋盘，也只需要约三十亿分之一秒，所以用眼睛看不出差别。在<a href=\"/zh-Hans/daily/\">每日谜题</a>里转动一个零件，看看远处格子里的光是不是也同时改变了。"
        ]
      ],
      "check": [
        {
          "q": "光 1 秒能走多远？",
          "a": "在真空中约 30 万 km，精确值是 299,792,458 m，约等于绕地球七圈半的距离。"
        },
        {
          "q": "阳光到达地球需要多长时间？",
          "a": "约 8 分 20 秒，因为太阳离我们约 1.5 亿 km。我们看到的太阳，是大约 8 分 20 秒前的太阳。"
        },
        {
          "q": "光年是时间还是距离？",
          "a": "是距离。它是光在真空中一年内传播的距离，约为 9.46 万亿 km。"
        },
        {
          "q": "光速在哪里都一样吗？",
          "a": "在真空中始终一样，但在物质中光会变慢。光在水中的速度约为真空中的四分之三，在玻璃中约为三分之二。"
        }
      ],
      "differs": [
        "在游戏里，棋盘上所有光的路径会同时出现。真实的光是先后到达各处的，只是所用的时间极短。",
        "游戏里的光无论穿过什么零件，速度都不变。真实的光在三棱镜或滤色片的玻璃中会变慢。",
        "本页的图没有按照真实的大小和距离比例。如果把地球到月球的距离画成 1 cm，太阳就要画在约 4 m 之外，比邻星要画在约 1000 km 之外。",
        "在物理学中，“速率”只表示运动得有多快，“速度”还包括运动的方向。本页按照习惯使用“光速”和“速度”这些说法，但给出的数值都是速率。"
      ]
    },
    'zh-Hant': {
      "title": "光速",
      "seoTitle": "光速有多快：用巧克力估算每秒 30 萬 km 的光速 | PRISM",
      "subtitle": "鍋蓋和巧克力實驗 · 課本概念",
      "desc": "光在真空中每秒約走 30 萬 km。把光和聲音比一比，再用微波爐和巧克力估算光速，並了解月光和陽光要多久才能到達地球、光年是什麼意思，以及光在水中為什麼會變慢。",
      "definition": "光速是光在 1 秒內行進的距離：在真空中約為 30 萬 km，精確值是 299,792,458 m。在真空中，各種顏色的光速度都相同；在水、玻璃等物質中，光行進得比在真空中慢。",
      "level": "國小高年級 · 國中（計算部分適合國中）",
      "minutes": "30 分鐘",
      "materials": "第一個實驗：兩個鍋蓋，一處長約 170 m 的安全開闊場地，用來測距離的地圖 App，一位一起做的同學。第二個實驗：微波爐，一塊又寬又平的片狀巧克力，一個平盤子和一個大碗（都要能用於微波爐），一把尺，一位幫忙的大人。",
      "curriculum": "在英國（英格蘭），光速屬於 KS3（11～14 歲）科學課「光波」部分的內容。美國 NGSS 的高中標準 HS-PS4-1 談到波的頻率、波長和波速之間的關係。",
      "body": [
        [
          "h2",
          "一個小實驗"
        ],
        [
          "p",
          "光實在太快了，用碼錶測不出來。所以第一個實驗把光和聲音作比較，感受一下光有多快；第二個實驗在廚房裡估算光速。"
        ],
        [
          "h3",
          "1. 先看見，後聽見"
        ],
        [
          "ol",
          [
            "在沒有車輛來往的開闊地方，用地圖 App 選出相距約 170 m 的兩個位置。長長的操場或公園步道都很合適。",
            "請同學站在一端，先張開雙臂，再把兩個鍋蓋互相拍響。停幾秒後再拍，這樣重複幾次。",
            "你站在另一端，比較看見鍋蓋相碰的時刻和聽到聲音的時刻。用手機錄影再慢速播放，會更容易看出差別。"
          ]
        ],
        [
          "p",
          "你會先看見鍋蓋相碰，大約半秒後才聽到聲音。聲音在空氣中每秒約行進 340 m，所以行進 170 m 需要半秒。光走完同樣的距離，用不到百萬分之一秒。"
        ],
        [
          "h3",
          "2. 用巧克力估算光速"
        ],
        [
          "ol",
          [
            "先請大人查看微波爐的說明書。如果上面寫著不能在沒有轉盤的情況下使用，就跳過加熱步驟，只用下面的 6 cm 來計算。",
            "如果允許，請大人取出轉盤和下面的轉環，把一個可用於微波爐的大碗倒扣過來，罩住爐底中央的轉軸，注意碗不要碰到轉軸，再把平盤子放在碗上。如果盤子轉動，加熱的痕跡就會均勻散開，實驗就做不成了。",
            "把巧克力平的一面朝上放在盤子上。用中火力加熱 10～15 秒後看一看，之後每次再加熱 5～10 秒。一看到有兩三處開始變軟就立刻停下。",
            "選兩處相鄰的變軟的地方，量出從一處中心到另一處中心的距離。這個距離常常是 6 cm 左右。",
            "在微波爐的標示牌上找到頻率。通常是 2450 MHz，也就是每秒振動 2,450,000,000 次。",
            "計算「量出的距離 × 2 × 頻率」。如果是 6 cm，就是 0.06 m × 2 × 2,450,000,000 = 294,000,000，即每秒約 29.4 萬 km。"
          ]
        ],
        [
          "p",
          "微波爐裡的微波看不見，但它和光屬於同一類波，行進速度也相同。在微波爐裡，反射回來的波互相重疊，有些地方加熱得很強，有些地方幾乎不加熱。兩個相鄰的熱點大約相距半個波長，所以把距離乘以 2 就得到波長。再用波長乘以 1 秒內振動的次數，就得到 1 秒內行進的距離，也就是速度。"
        ],
        [
          "p",
          "這些痕跡是從爐壁向許多方向反射的波共同形成的，所以形狀可能不規則，間隔也可能不一樣。有些微波爐不轉動盤子，而是在內部攪動微波，這時痕跡就不明顯。這個實驗只能估算光速，不能精確測量。"
        ],
        [
          "note",
          "<strong>安全</strong>：第二個實驗一定要和大人一起做；如果說明書寫著不能取下轉盤，就要遵守。不要讓微波爐空轉，不要放入金屬或鋁箔，也不要拆開外殼。盤子和融化的巧克力可能很燙，冷卻之前不要用手指去碰。做完後把轉環和轉盤放回原處。做第一個實驗時，不要在耳朵旁邊拍鍋蓋；打雷或有閃電時，不要到戶外做實驗。"
        ],
        [
          "h2",
          "光有多快"
        ],
        [
          "p",
          "以每秒 30 萬 km 的速度，光 1 秒內走過的距離約等於繞地球七圈半。在房間裡打開燈，整個房間好像一下子就亮了。可是在太空中，就連這麼快的光也要花時間才能到達。"
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-zh-Hant.svg",
            "alt": "圖：用三列比較光到達地球需要的時間。第一列從月球到地球，約 38 萬 km，約需 1.3 秒。第二列從太陽到地球，約 1.5 億 km，約需 8 分 20 秒。第三列從除了太陽以外離我們最近的恆星比鄰星到地球，約 40 兆 km，約需 4.2 年。大小和距離沒有按實際比例畫。",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "所以，我們看到的太陽是大約 8 分 20 秒前的太陽；星光則是在幾年前、幾百年前，有時甚至是更久以前離開恆星的。看向遙遠的天空，也就是在看過去。"
        ],
        [
          "h3",
          "光年是距離，不是時間"
        ],
        [
          "p",
          "<strong>光年</strong>是光在真空中一年內行進的距離，約為 9.46 兆 km。它的名字裡有「年」字，但它不是時間單位。用 km 表示恆星的距離，數字會非常長，所以我們使用光年。"
        ],
        [
          "h3",
          "光在物質中會變慢"
        ],
        [
          "p",
          "光進入水或玻璃後會變慢，回到空氣中又會變快。正因為速度改變，斜射到交界面上的光會<a href=\"/zh-Hant/learn/refraction/\">發生偏折</a>。"
        ],
        [
          "table",
          [
            [
              "光在哪裡行進",
              "1 秒內行進的距離",
              "和真空相比"
            ],
            [
              "真空",
              "約 30 萬 km",
              "最快"
            ],
            [
              "空氣",
              "約 30 萬 km",
              "約慢 0.03%"
            ],
            [
              "水",
              "約 22.5 萬 km",
              "約四分之三"
            ],
            [
              "玻璃",
              "約 20 萬 km",
              "約三分之二"
            ],
            [
              "鑽石",
              "約 12.4 萬 km",
              "約五分之二"
            ]
          ]
        ],
        [
          "p",
          "在真空中，紅光和藍光一樣快。在玻璃中，藍光通常比紅光稍慢一些，所以白光穿過稜鏡時會<a href=\"/zh-Hant/learn/dispersion/\">分成多種顏色</a>。"
        ],
        [
          "h2",
          "人們是怎樣知道光速的"
        ],
        [
          "ul",
          [
            "<strong>1676 年，羅默</strong>：丹麥天文學家奧勒·羅默長期記錄木星的衛星木衛一進入木星影子和從影子裡出來的時刻。他發現，在地球遠離木星的那段時間裡，木衛一從影子裡出來的時刻比預期的越來越晚。他解釋說，這是因為光傳到我們這裡需要時間。",
            "<strong>1849 年，斐索</strong>：法國科學家伊波利特·斐索讓光穿過高速旋轉的齒輪的齒縫，射向超過 8 km 外的鏡子。他找出齒輪轉到多快時，返回的光正好被相鄰的齒擋住，由此算出了光速。他得到的數值比今天的數值約大 4%～5%。",
            "<strong>1983 年，重新定義公尺</strong>：測量變得極其精密之後，光速被定為每秒 299,792,458 m。現在，1 m 的定義就是光在真空中 1/299,792,458 秒內行進的距離。"
          ]
        ],
        [
          "h2",
          "生活中的光速"
        ],
        [
          "ul",
          [
            "<strong>閃電和雷聲</strong>：閃電幾乎立刻就能看見，雷聲每行進 1 km 卻需要約 3 秒。數一數從看見閃電到聽見雷聲隔了幾秒，再除以 3，就能估算出閃電離你有多少 km。只要能聽到雷聲，你就已經處在危險的距離之內，要馬上進入室內。",
            "<strong>衛星定位</strong>：手機根據幾顆衛星發來的無線電訊號各用了多長時間到達，算出自己的位置。無線電波也以光速行進，所以時間只要差百萬分之一秒，距離就會差約 300 m。",
            "<strong>和遙遠的國家通話</strong>：光在<a href=\"/zh-Hant/learn/total-internal-reflection/\">玻璃製成的光纖</a>中行進 1 萬 km，約需 0.05 秒。如果訊號經過約 3.6 萬 km 高的衛星，光是上去再下來一次就約需 0.24 秒。"
          ]
        ],
        [
          "h2",
          "遊戲裡的樣子"
        ],
        [
          "p",
          "在 A Driven 開發的光線謎題遊戲 PRISM 裡，轉動一個零件，光的路徑就會立刻重新畫出來。遊戲不計算光行進所需的時間。真實的光穿過約 10 cm 寬的棋盤，也只需要約三十億分之一秒，所以用眼睛看不出差別。在<a href=\"/zh-Hant/daily/\">每日謎題</a>裡轉動一個零件，看看遠處格子裡的光是不是也同時改變了。"
        ]
      ],
      "check": [
        {
          "q": "光 1 秒能走多遠？",
          "a": "在真空中約 30 萬 km，精確值是 299,792,458 m，約等於繞地球七圈半的距離。"
        },
        {
          "q": "陽光到達地球需要多長時間？",
          "a": "約 8 分 20 秒，因為太陽離我們約 1.5 億 km。我們看到的太陽，是大約 8 分 20 秒前的太陽。"
        },
        {
          "q": "光年是時間還是距離？",
          "a": "是距離。它是光在真空中一年內行進的距離，約為 9.46 兆 km。"
        },
        {
          "q": "光速在哪裡都一樣嗎？",
          "a": "在真空中始終一樣，但在物質中光會變慢。光在水中的速度約為真空中的四分之三，在玻璃中約為三分之二。"
        }
      ],
      "differs": [
        "在遊戲裡，棋盤上所有光的路徑會同時出現。真實的光是先後到達各處的，只是所用的時間極短。",
        "遊戲裡的光無論穿過什麼零件，速度都不變。真實的光在稜鏡或濾色鏡的玻璃中會變慢。",
        "本頁的圖沒有按照真實的大小和距離比例。如果把地球到月球的距離畫成 1 cm，太陽就要畫在約 4 m 之外，比鄰星要畫在約 1000 km 之外。",
        "在物理學中，「速率」只表示運動得有多快，「速度」還包括運動的方向。本頁按照習慣使用「光速」和「速度」這些說法，但給出的數值都是速率。"
      ]
    },
    'th': {
      "title": "ความเร็วแสง",
      "seoTitle": "ความเร็วแสง: แสงเร็วแค่ไหน และวิธีประมาณด้วยช็อกโกแลต | PRISM",
      "subtitle": "การทดลองฝาหม้อกับช็อกโกแลต · แนวคิดวิทยาศาสตร์",
      "desc": "แสงเดินทางในสุญญากาศได้ประมาณ 300,000 km ทุกวินาที ลองเทียบกับเสียง ประมาณความเร็วแสงด้วยเตาไมโครเวฟกับช็อกโกแลต แล้วมาดูว่าแสงจันทร์และแสงอาทิตย์ใช้เวลาเท่าไรกว่าจะมาถึงเรา ปีแสงคืออะไร และทำไมแสงจึงช้าลงในน้ำ",
      "definition": "ความเร็วแสงคือระยะทางที่แสงเดินทางได้ใน 1 วินาที ในสุญญากาศมีค่าประมาณ 300,000 km หรือค่าที่แน่นอนคือ 299,792,458 m ในสุญญากาศ แสงทุกสีเร็วเท่ากัน ส่วนในตัวกลางอย่างน้ำหรือแก้ว แสงเดินทางช้ากว่านี้",
      "level": "ประถมศึกษาตอนปลาย · มัธยมศึกษาตอนต้น (ส่วนการคำนวณเหมาะกับมัธยมศึกษาตอนต้น)",
      "minutes": "30 นาที",
      "materials": "การทดลองแรก: ฝาหม้อ 2 ฝา ที่โล่งและปลอดภัยยาวประมาณ 170 m แอปแผนที่สำหรับวัดระยะทาง และเพื่อน 1 คน การทดลองที่สอง: เตาไมโครเวฟ ช็อกโกแลตแท่งแบนแผ่นกว้าง จานแบนและชามใบกว้างที่ใช้กับไมโครเวฟได้ทั้งคู่ ไม้บรรทัด และผู้ใหญ่ที่ช่วยได้",
      "curriculum": "ในอังกฤษ ความเร็วแสงเป็นส่วนหนึ่งของเรื่องคลื่นแสงในวิชาวิทยาศาสตร์ระดับ KS3 (อายุ 11 ถึง 14 ปี) ส่วนมาตรฐาน NGSS ของสหรัฐอเมริกา ข้อ HS-PS4-1 ระดับมัธยมศึกษาตอนปลาย กล่าวถึงความสัมพันธ์ระหว่างความถี่ ความยาวคลื่น และอัตราเร็วของคลื่น",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "แสงเร็วเกินกว่าจะวัดด้วยนาฬิกาจับเวลาได้ การทดลองแรกจึงเทียบแสงกับเสียง เพื่อให้รู้สึกได้ว่าแสงเร็วแค่ไหน ส่วนการทดลองที่สองจะประมาณความเร็วแสงในห้องครัว"
        ],
        [
          "h3",
          "1. เห็นก่อน ได้ยินทีหลัง"
        ],
        [
          "ol",
          [
            "ในที่โล่งที่ไม่มีรถวิ่ง ใช้แอปแผนที่เลือกจุดสองจุดที่ห่างกันประมาณ 170 m สนามกีฬายาว ๆ หรือทางเดินในสวนสาธารณะก็เหมาะ",
            "ให้เพื่อนยืนที่ปลายด้านหนึ่ง กางแขนออกกว้าง ๆ แล้วตีฝาหม้อสองฝาเข้าหากัน รอสองสามวินาทีแล้วทำซ้ำอีกหลาย ๆ ครั้ง",
            "ยืนที่ปลายอีกด้าน แล้วเทียบจังหวะที่เห็นฝาหม้อกระทบกันกับจังหวะที่ได้ยินเสียง ถ้าถ่ายวิดีโอด้วยโทรศัพท์แล้วเปิดดูช้า ๆ จะสังเกตได้ง่ายขึ้น"
          ]
        ],
        [
          "p",
          "เราจะเห็นฝาหม้อกระทบกันก่อน แล้วเสียงจึงมาถึงหลังจากนั้นประมาณครึ่งวินาที เสียงเดินทางในอากาศได้ประมาณ 340 m ต่อวินาที ระยะ 170 m จึงใช้เวลาครึ่งวินาที ส่วนแสงผ่านระยะทางเดียวกันนี้โดยใช้เวลาไม่ถึงหนึ่งในล้านของวินาที"
        ],
        [
          "h3",
          "2. ประมาณความเร็วแสงด้วยช็อกโกแลต"
        ],
        [
          "ol",
          [
            "ก่อนอื่น ให้ผู้ใหญ่ตรวจดูคู่มือของเตาไมโครเวฟ ถ้าคู่มือบอกว่าห้ามใช้เตาโดยไม่มีจานหมุน ให้ข้ามขั้นตอนการอุ่น แล้วคำนวณอย่างเดียวโดยใช้ค่า 6 cm ด้านล่าง",
            "ถ้าทำได้ ให้ผู้ใหญ่นำจานหมุนและวงแหวนรองหมุนออก คว่ำชามใบกว้างที่ใช้กับไมโครเวฟได้ครอบแกนหมุนตรงกลางพื้นเตาโดยไม่ให้ชามแตะแกน แล้ววางจานแบนไว้ด้านบน ถ้าจานหมุน รอยจะกระจายสม่ำเสมอไปทั่วและการทดลองจะไม่ได้ผล",
            "วางช็อกโกแลตบนจานโดยหงายด้านเรียบขึ้น ใช้ไฟปานกลางอุ่น 10 ถึง 15 วินาทีแล้วตรวจดู จากนั้นอุ่นเพิ่มครั้งละ 5 ถึง 10 วินาที หยุดทันทีเมื่อมีสองหรือสามจุดเริ่มนิ่ม",
            "เลือกจุดที่นิ่มสองจุดที่อยู่ติดกัน แล้ววัดระยะจากกลางจุดหนึ่งถึงกลางอีกจุดหนึ่ง มักได้ประมาณ 6 cm",
            "หาค่าความถี่บนฉลากของเตา ปกติคือ 2450 MHz หมายถึงสั่น 2,450,000,000 ครั้งต่อวินาที",
            "คำนวณ “ระยะที่วัดได้ × 2 × ความถี่” ถ้าวัดได้ 6 cm จะเป็น 0.06 m × 2 × 2,450,000,000 = 294,000,000 หรือประมาณ 294,000 km ต่อวินาที"
          ]
        ],
        [
          "p",
          "คลื่นไมโครเวฟในเตามองไม่เห็นด้วยตา แต่เป็นคลื่นตระกูลเดียวกับแสงและเดินทางเร็วเท่ากับแสง ภายในเตา คลื่นที่สะท้อนกลับมาจะซ้อนทับกัน บางจุดจึงร้อนมาก บางจุดแทบไม่ร้อนเลย จุดร้อนสองจุดที่อยู่ติดกันห่างกันประมาณครึ่งหนึ่งของความยาวคลื่น เมื่อนำระยะนี้คูณ 2 จึงได้ความยาวคลื่น และเมื่อนำความยาวคลื่นคูณกับจำนวนครั้งที่สั่นใน 1 วินาที ก็จะได้ระยะทางที่เดินทางใน 1 วินาที ซึ่งก็คืออัตราเร็ว"
        ],
        [
          "p",
          "รอยเหล่านี้เกิดจากคลื่นที่สะท้อนผนังเตาในหลายทิศทางร่วมกัน จึงอาจมีรูปร่างไม่สม่ำเสมอหรือห่างกันไม่เท่ากัน เตาบางรุ่นใช้วิธีกวนคลื่นภายในเตาแทนการหมุนจาน รอยจึงเห็นไม่ชัด วิธีนี้ใช้ประมาณความเร็วแสง ไม่ใช่วิธีวัดอย่างแม่นยำ"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: ต้องทำการทดลองที่สองร่วมกับผู้ใหญ่เสมอ และถ้าคู่มือบอกว่าห้ามถอดจานหมุน ให้ทำตามคู่มือ ห้ามเปิดเตาไมโครเวฟโดยไม่มีอะไรอยู่ข้างใน ห้ามใส่โลหะหรือแผ่นฟอยล์ และห้ามแกะตัวเครื่อง จานและช็อกโกแลตที่ละลายอาจร้อน จึงอย่าใช้นิ้วแตะจนกว่าจะเย็นลง เมื่อเสร็จแล้วให้ใส่วงแหวนและจานหมุนกลับเข้าที่ ในการทดลองแรก อย่าตีฝาหม้อใกล้หูใคร และอย่าออกไปทดลองกลางแจ้งเมื่อมีฟ้าร้องหรือฟ้าแลบ"
        ],
        [
          "h2",
          "แสงเร็วแค่ไหน"
        ],
        [
          "p",
          "ด้วยอัตราเร็ว 300,000 km ต่อวินาที ใน 1 วินาทีแสงเดินทางได้ไกลเท่ากับการวนรอบโลกประมาณเจ็ดรอบครึ่ง เมื่อเปิดไฟ ทั้งห้องจึงดูเหมือนสว่างขึ้นพร้อมกัน แต่ในอวกาศ แม้แต่แสงที่เร็วขนาดนี้ก็ยังต้องใช้เวลากว่าจะมาถึง"
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-th.svg",
            "alt": "ภาพ: สามแถวเปรียบเทียบเวลาที่แสงใช้เดินทางมาถึงโลก แถวแรก จากดวงจันทร์ถึงโลก ระยะทางประมาณ 380,000 km ใช้เวลาประมาณ 1.3 วินาที แถวที่สอง จากดวงอาทิตย์ถึงโลก ระยะทางประมาณ 150 ล้าน km ใช้เวลาประมาณ 8 นาที 20 วินาที แถวที่สาม จากพร็อกซิมาเซนทอรี ดาวฤกษ์ที่ใกล้ที่สุดรองจากดวงอาทิตย์ ถึงโลก ระยะทางประมาณ 40 ล้านล้าน km ใช้เวลาประมาณ 4.2 ปี ขนาดและระยะทางไม่เป็นไปตามสัดส่วนจริง",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "ดวงอาทิตย์ที่เราเห็นจึงเป็นดวงอาทิตย์เมื่อประมาณ 8 นาที 20 วินาทีก่อน ส่วนแสงดาวออกจากดาวมาแล้วหลายปี หลายร้อยปี หรือบางครั้งนานกว่านั้นมาก การมองท้องฟ้าไกล ๆ จึงเป็นการมองอดีตด้วย"
        ],
        [
          "h3",
          "ปีแสงคือระยะทาง ไม่ใช่เวลา"
        ],
        [
          "p",
          "<strong>ปีแสง</strong>คือระยะทางที่แสงเดินทางในสุญญากาศได้ใน 1 ปี ประมาณ 9.46 ล้านล้าน km แม้จะมีคำว่า “ปี” อยู่ในชื่อ แต่ไม่ใช่หน่วยของเวลา เราใช้ปีแสงเพราะถ้าบอกระยะทางถึงดาวเป็น km ตัวเลขจะยาวมาก"
        ],
        [
          "h3",
          "แสงช้าลงในตัวกลาง"
        ],
        [
          "p",
          "แสงช้าลงเมื่ออยู่ในน้ำหรือแก้ว และกลับเร็วขึ้นอีกเมื่อออกมาสู่อากาศ เพราะอัตราเร็วเปลี่ยนไปเช่นนี้ แสงที่ตกกระทบรอยต่ออย่างเฉียงจึง<a href=\"/th/learn/refraction/\">หักเห</a>"
        ],
        [
          "table",
          [
            [
              "แสงอยู่ที่ไหน",
              "ระยะทางใน 1 วินาที",
              "เทียบกับในสุญญากาศ"
            ],
            [
              "สุญญากาศ",
              "ประมาณ 300,000 km",
              "เร็วที่สุด"
            ],
            [
              "อากาศ",
              "ประมาณ 300,000 km",
              "ช้ากว่าประมาณ 0.03%"
            ],
            [
              "น้ำ",
              "ประมาณ 225,000 km",
              "ประมาณสามในสี่"
            ],
            [
              "แก้ว",
              "ประมาณ 200,000 km",
              "ประมาณสองในสาม"
            ],
            [
              "เพชร",
              "ประมาณ 124,000 km",
              "ประมาณสองในห้า"
            ]
          ]
        ],
        [
          "p",
          "ในสุญญากาศ แสงสีแดงและแสงสีน้ำเงินเร็วเท่ากัน แต่ในแก้ว แสงสีน้ำเงินมักช้าลงมากกว่าแสงสีแดงเล็กน้อย แสงขาวที่ผ่านปริซึมจึง<a href=\"/th/learn/dispersion/\">แยกออกเป็นสีต่าง ๆ</a>"
        ],
        [
          "h2",
          "มนุษย์รู้ความเร็วแสงได้อย่างไร"
        ],
        [
          "ul",
          [
            "<strong>ค.ศ. 1676 เรอเมอร์</strong>: โอเลอ เรอเมอร์ นักดาราศาสตร์ชาวเดนมาร์ก คอยบันทึกเวลาที่ไอโอ ดวงจันทร์ดวงหนึ่งของดาวพฤหัสบดี เข้าไปในเงาของดาวพฤหัสบดีและเวลาที่ออกมาจากเงา ในช่วงที่โลกเคลื่อนห่างจากดาวพฤหัสบดี ไอโอออกมาจากเงาช้ากว่าที่คาดไว้มากขึ้นเรื่อย ๆ เขาอธิบายว่าเป็นเพราะแสงต้องใช้เวลากว่าจะมาถึงเรา",
            "<strong>ค.ศ. 1849 ฟิโซ</strong>: อีปอลิต ฟิโซ นักวิทยาศาสตร์ชาวฝรั่งเศส ส่องแสงผ่านช่องระหว่างซี่ของล้อฟันเฟืองที่หมุนเร็ว ไปยังกระจกที่อยู่ไกลกว่า 8 km เขาหาว่าล้อต้องหมุนเร็วเท่าไร แสงที่สะท้อนกลับมาจึงจะถูกซี่ถัดไปบังพอดี แล้วคำนวณความเร็วแสงจากค่านั้น ค่าที่ได้สูงกว่าค่าปัจจุบันประมาณ 4 ถึง 5%",
            "<strong>ค.ศ. 1983 นิยามใหม่ของเมตร</strong>: เมื่อการวัดแม่นยำมากแล้ว จึงมีการกำหนดความเร็วแสงให้เท่ากับ 299,792,458 m ต่อวินาทีพอดี ปัจจุบัน 1 m นิยามว่าเป็นระยะทางที่แสงเดินทางในสุญญากาศในเวลา 1/299,792,458 วินาที"
          ]
        ],
        [
          "h2",
          "ความเร็วแสงในชีวิตประจำวัน"
        ],
        [
          "ul",
          [
            "<strong>ฟ้าแลบและฟ้าร้อง</strong>: เราเห็นฟ้าแลบแทบจะทันที แต่เสียงใช้เวลาประมาณ 3 วินาทีต่อระยะทาง 1 km ลองนับวินาทีตั้งแต่เห็นแสงจนได้ยินเสียงฟ้าร้อง แล้วหารด้วย 3 จะประมาณระยะทางเป็น km ได้ ถ้าได้ยินเสียงฟ้าร้อง แปลว่าเราอยู่ใกล้พอที่จะเป็นอันตรายแล้ว ให้รีบเข้าไปในอาคารทันที",
            "<strong>การระบุตำแหน่งด้วยดาวเทียม</strong>: โทรศัพท์หาตำแหน่งของตัวเองจากเวลาที่สัญญาณวิทยุจากดาวเทียมหลายดวงใช้เดินทางมาถึง คลื่นวิทยุก็เดินทางด้วยความเร็วแสงเช่นกัน ถ้าเวลาคลาดเคลื่อนเพียงหนึ่งในล้านของวินาที ระยะทางจะผิดไปประมาณ 300 m",
            "<strong>การโทรไปประเทศที่อยู่ไกล</strong>: แสงใน<a href=\"/th/learn/total-internal-reflection/\">เส้นใยนำแสงที่ทำจากแก้ว</a>ใช้เวลาประมาณ 0.05 วินาทีในการเดินทาง 10,000 km ส่วนสัญญาณที่ส่งผ่านดาวเทียมซึ่งอยู่สูงประมาณ 36,000 km ใช้เวลาประมาณ 0.24 วินาทีเพียงแค่ขึ้นไปและลงมาหนึ่งครั้ง"
          ]
        ],
        [
          "h2",
          "ในเกม"
        ],
        [
          "p",
          "ใน PRISM เกมปริศนาแสงของ A Driven เมื่อหมุนชิ้นส่วน เส้นทางของแสงจะถูกวาดใหม่ทันที เกมไม่ได้คำนวณเวลาที่แสงใช้เดินทาง แสงจริงข้ามกระดานกว้างประมาณ 10 cm ได้ในเวลาราวหนึ่งในสามพันล้านของวินาที เมื่อมองด้วยตาจึงไม่เห็นความแตกต่าง ลองหมุนชิ้นส่วนหนึ่งชิ้นใน<a href=\"/th/daily/\">ปริศนาแสงประจำวัน</a> แล้วสังเกตว่าแม้แต่แสงในช่องที่อยู่ไกลก็เปลี่ยนไปพร้อมกัน"
        ]
      ],
      "check": [
        {
          "q": "แสงเดินทางได้ไกลเท่าไรใน 1 วินาที",
          "a": "ประมาณ 300,000 km ในสุญญากาศ หรือค่าที่แน่นอนคือ 299,792,458 m เท่ากับการวนรอบโลกประมาณเจ็ดรอบครึ่ง"
        },
        {
          "q": "แสงอาทิตย์ใช้เวลาเท่าไรกว่าจะมาถึงโลก",
          "a": "ประมาณ 8 นาที 20 วินาที เพราะดวงอาทิตย์อยู่ห่างออกไปประมาณ 150 ล้าน km ดวงอาทิตย์ที่เราเห็นจึงเป็นดวงอาทิตย์เมื่อประมาณ 8 นาที 20 วินาทีก่อน"
        },
        {
          "q": "ปีแสงเป็นเวลาหรือระยะทาง",
          "a": "เป็นระยะทาง คือระยะทางที่แสงเดินทางในสุญญากาศได้ใน 1 ปี ประมาณ 9.46 ล้านล้าน km"
        },
        {
          "q": "ความเร็วแสงเท่ากันทุกที่หรือไม่",
          "a": "ในสุญญากาศเท่ากันเสมอ แต่ในตัวกลางแสงจะช้าลง ในน้ำแสงเร็วประมาณสามในสี่ของในสุญญากาศ และในแก้วประมาณสองในสาม"
        }
      ],
      "differs": [
        "ในเกม เส้นทางแสงทั้งหมดบนกระดานปรากฏขึ้นพร้อมกัน แสงจริงไปถึงแต่ละที่ตามลำดับก่อนหลัง แม้จะใช้เวลาสั้นมากก็ตาม",
        "แสงในเกมไม่เปลี่ยนอัตราเร็วไม่ว่าจะผ่านชิ้นส่วนใด แต่แสงจริงช้าลงในแก้วของปริซึมหรือฟิลเตอร์สี",
        "ภาพในหน้านี้ไม่ได้ใช้สัดส่วนขนาดและระยะทางจริง ถ้าวาดระยะจากโลกถึงดวงจันทร์เป็น 1 cm ดวงอาทิตย์จะต้องอยู่ห่างออกไปประมาณ 4 m และพร็อกซิมาเซนทอรีประมาณ 1,000 km",
        "ในวิชาฟิสิกส์ “อัตราเร็ว” บอกเพียงว่าเคลื่อนที่เร็วเท่าไร ส่วน “ความเร็ว” รวมทิศทางด้วย หน้านี้ใช้คำว่า “ความเร็วแสง” ตามที่นิยมเรียกกัน แต่ตัวเลขทั้งหมดเป็นอัตราเร็ว"
      ]
    },
    'es': {
      "title": "La velocidad de la luz",
      "seoTitle": "Velocidad de la luz: cuánto es y cómo medirla con chocolate | PRISM",
      "subtitle": "Experimentos con tapas de olla y chocolate · concepto de ciencias",
      "desc": "La luz recorre unos 300 000 km cada segundo en el vacío. Compárala con el sonido, estima su velocidad con un microondas y chocolate, y descubre cuánto tardan en llegar la luz de la Luna y la del Sol, qué es un año luz y por qué la luz va más despacio en el agua.",
      "definition": "La velocidad de la luz es la distancia que recorre la luz en un segundo: unos 300 000 km en el vacío o, con exactitud, 299 792 458 metros. En el vacío es la misma para todos los colores, y en materiales como el agua o el vidrio la luz va más despacio.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria (el cálculo es para secundaria)",
      "minutes": "30 minutos",
      "materials": "Primer experimento: dos tapas de olla, un lugar abierto y seguro de unos 170 m de largo, una aplicación de mapas para medir la distancia y un amigo o una amiga. Segundo experimento: un horno microondas, una tableta de chocolate ancha y plana, un plato llano y un bol ancho, los dos aptos para microondas, una regla y una persona adulta que ayude.",
      "curriculum": "En Inglaterra, la velocidad de la luz forma parte del tema de ciencias sobre las ondas de luz de la etapa KS3 (de 11 a 14 años). En Estados Unidos, el estándar NGSS HS-PS4-1 trata la relación entre la frecuencia, la longitud de onda y la velocidad de las ondas.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "La luz es demasiado rápida para medirla con un cronómetro. Por eso, el primer experimento la compara con el sonido para que te hagas una idea de lo rápida que es, y el segundo estima la velocidad de la luz en una cocina."
        ],
        [
          "h3",
          "1. Primero se ve, después se oye"
        ],
        [
          "ol",
          [
            "En un lugar abierto y sin tráfico, usa una aplicación de mapas para elegir dos puntos separados unos 170 m. Un campo de deportes largo o el paseo de un parque van bien.",
            "En un extremo, tu amigo o amiga abre mucho los brazos y hace chocar las dos tapas. Espera unos segundos y lo repite varias veces.",
            "Desde el otro extremo, compara el momento en que ves chocar las tapas con el momento en que las oyes. Se nota mejor si lo grabas con un móvil y lo reproduces a cámara lenta."
          ]
        ],
        [
          "p",
          "Primero ves chocar las tapas, y el sonido llega más o menos medio segundo después. El sonido recorre unos 340 m por segundo en el aire, así que necesita medio segundo para 170 m. La luz recorre esa misma distancia en menos de una millonésima de segundo."
        ],
        [
          "h3",
          "2. Estima la velocidad de la luz con chocolate"
        ],
        [
          "ol",
          [
            "Primero, una persona adulta consulta el manual del microondas. Si dice que no se use sin el plato giratorio, no calientes nada y haz solo el cálculo con los 6 cm de más abajo.",
            "Si está permitido, la persona adulta saca el plato giratorio y el aro que lo hace girar, cubre el eje que gira en el centro del suelo con un bol ancho apto para microondas, puesto boca abajo de modo que no toque el eje, y coloca encima el plato llano. Si el plato gira, las marcas se reparten por igual y el experimento no funciona.",
            "Pon la tableta de chocolate en el plato con la cara lisa hacia arriba. Caliéntala a potencia media de 10 a 15 segundos y mira cómo está; después, añade de 5 a 10 segundos cada vez. Para en cuanto dos o tres puntos empiecen a ablandarse.",
            "Elige dos puntos blandos vecinos y mide desde el centro de uno hasta el centro del otro. Muchas veces son unos 6 cm.",
            "Busca la frecuencia en la etiqueta del microondas. Suele ser de 2450 MHz, es decir, 2 450 000 000 de veces por segundo.",
            "Calcula «distancia × 2 × frecuencia». Con 6 cm sale 0,06 m × 2 × 2 450 000 000 = 294 000 000, o sea, unos 294 000 km por segundo."
          ]
        ],
        [
          "p",
          "Las microondas del horno son invisibles, pero pertenecen a la misma familia de ondas que la luz y viajan a la misma velocidad. Dentro del horno, las ondas que rebotan se superponen, y por eso unos lugares se calientan mucho y otros casi nada. Entre dos puntos calientes vecinos hay más o menos media longitud de onda, así que al multiplicar la distancia por dos se obtiene la longitud de onda. Si multiplicas la longitud de onda por el número de vibraciones en un segundo, obtienes la distancia recorrida en un segundo, que es la velocidad."
        ],
        [
          "p",
          "Las marcas se forman por la suma de ondas que rebotan en las paredes en muchas direcciones, así que pueden salir irregulares o con separaciones distintas. Algunos microondas agitan las ondas por dentro en lugar de girar el plato, y en ellos las marcas no se ven bien. Este es un modo de estimar la velocidad, no de medirla con precisión."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: haz siempre el segundo experimento con una persona adulta y, si el manual dice que no se quite el plato giratorio, hazle caso. No pongas nunca en marcha el microondas vacío, no metas metal ni papel de aluminio y no abras su carcasa. El plato y el chocolate fundido pueden quemar, así que no los toques con los dedos hasta que se enfríen. Al terminar, vuelve a colocar el aro y el plato giratorio. En el primer experimento, no hagas chocar las tapas cerca de los oídos de nadie, y no salgas a hacerlo si hay truenos o relámpagos."
        ],
        [
          "h2",
          "¿Qué velocidad tiene la luz?"
        ],
        [
          "p",
          "A 300 000 km por segundo, la luz recorre en un segundo una distancia igual a unas siete vueltas y media a la Tierra. Cuando enciendes una lámpara, parece que toda la habitación se ilumina de golpe. En el espacio, en cambio, incluso algo tan rápido tarda en llegar."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-es.svg",
            "alt": "Figura: tres filas comparan cuánto tarda la luz en llegar a la Tierra. En la primera fila, de la Luna a la Tierra, unos 380 000 km, tarda alrededor de 1,3 segundos. En la segunda fila, del Sol a la Tierra, unos 150 millones de km, tarda unos 8 minutos y 20 segundos. En la tercera fila, desde Próxima Centauri, la estrella más cercana después del Sol, hasta la Tierra, unos 40 billones de km, tarda unos 4,2 años. Los tamaños y las distancias no están a escala.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Por eso, el Sol que vemos es el de hace unos 8 minutos y 20 segundos, y la luz de las estrellas salió de ellas hace años, siglos o, a veces, muchísimo más tiempo. Mirar lejos en el cielo es también mirar al pasado."
        ],
        [
          "h3",
          "Un año luz es una distancia, no un tiempo"
        ],
        [
          "p",
          "Un <strong>año luz</strong> es la distancia que recorre la luz en el vacío en un año: unos 9,46 billones de km. Lleva la palabra «año», pero no es una unidad de tiempo. La usamos porque las distancias a las estrellas, escritas en kilómetros, son números larguísimos."
        ],
        [
          "h3",
          "La luz va más despacio en los materiales"
        ],
        [
          "p",
          "La luz se frena en el agua o en el vidrio, y vuelve a ir más rápido cuando sale de nuevo al aire. Como su velocidad cambia, la luz que llega inclinada a la superficie de separación <a href=\"/es/learn/refraction/\">se desvía</a>."
        ],
        [
          "table",
          [
            [
              "Por dónde va la luz",
              "Distancia en un segundo",
              "Comparada con el vacío"
            ],
            [
              "Vacío",
              "unos 300 000 km",
              "la más rápida"
            ],
            [
              "Aire",
              "unos 300 000 km",
              "cerca de un 0,03 % más lenta"
            ],
            [
              "Agua",
              "unos 225 000 km",
              "unas tres cuartas partes"
            ],
            [
              "Vidrio",
              "unos 200 000 km",
              "unos dos tercios"
            ],
            [
              "Diamante",
              "unos 124 000 km",
              "unas dos quintas partes"
            ]
          ]
        ],
        [
          "p",
          "En el vacío, la luz roja y la luz azul son igual de rápidas. En el vidrio, la luz azul suele frenarse un poco más que la roja, y por eso la luz blanca que atraviesa un prisma <a href=\"/es/learn/dispersion/\">se separa en colores</a>."
        ],
        [
          "h2",
          "¿Cómo se descubrió la velocidad de la luz?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: el astrónomo danés Ole Rømer anotó durante mucho tiempo los momentos en que Ío, una luna de Júpiter, entraba en la sombra del planeta y volvía a salir de ella. Mientras la Tierra se alejaba de Júpiter, Ío salía de la sombra cada vez más tarde de lo previsto. Rømer explicó que la luz necesita tiempo para llegar hasta nosotros.",
            "<strong>1849, Fizeau</strong>: el científico francés Hippolyte Fizeau envió luz por los huecos de una rueda dentada que giraba muy deprisa hacia un espejo situado a más de 8 km. Buscó a qué velocidad tenía que girar la rueda para que el diente siguiente tapara la luz que volvía, y con eso calculó la velocidad. Su valor era entre un 4 y un 5 % mayor que el actual.",
            "<strong>1983, un nuevo metro</strong>: cuando las mediciones llegaron a ser extremadamente precisas, la velocidad de la luz se fijó en 299 792 458 metros por segundo. Desde entonces, un metro se define como la distancia que recorre la luz en el vacío en 1/299 792 458 de segundo."
          ]
        ],
        [
          "h2",
          "La velocidad de la luz en la vida diaria"
        ],
        [
          "ul",
          [
            "<strong>Relámpagos y truenos</strong>: el relámpago se ve casi al instante, pero su sonido tarda unos 3 segundos por cada kilómetro. Cuenta los segundos entre el relámpago y el trueno y divídelos entre 3 para estimar la distancia en kilómetros. Si oyes el trueno, ya estás lo bastante cerca como para correr peligro, así que entra enseguida en un edificio.",
            "<strong>Navegación por satélite</strong>: un móvil calcula su posición a partir de lo que han tardado en llegar las señales de radio de varios satélites. Las ondas de radio también viajan a la velocidad de la luz, así que un error de solo una millonésima de segundo desvía la distancia unos 300 m.",
            "<strong>Llamadas a países lejanos</strong>: la luz tarda unos 0,05 segundos en recorrer 10 000 km por una <a href=\"/es/learn/total-internal-reflection/\">fibra óptica de vidrio</a>. Una señal que pasa por un satélite situado a unos 36 000 km de altura tarda unos 0,24 segundos solo en subir y bajar una vez."
          ]
        ],
        [
          "h2",
          "Una escena del juego"
        ],
        [
          "p",
          "En PRISM, el puzle de luz de A Driven, el camino de la luz se vuelve a dibujar al instante cuando giras una pieza. El juego no calcula cuánto tarda la luz en avanzar. La luz de verdad cruzaría un tablero de unos 10 cm de ancho en más o menos un tercio de una milmillonésima de segundo, así que a simple vista no hay diferencia. Gira una pieza en los <a href=\"/es/daily/\">puzles de luz del día</a> y observa cómo hasta la luz de las casillas lejanas cambia en el mismo momento."
        ]
      ],
      "check": [
        {
          "q": "¿Qué distancia recorre la luz en un segundo?",
          "a": "Unos 300 000 km en el vacío o, con exactitud, 299 792 458 metros. Equivale a unas siete vueltas y media a la Tierra."
        },
        {
          "q": "¿Cuánto tarda la luz del Sol en llegar a la Tierra?",
          "a": "Unos 8 minutos y 20 segundos, porque el Sol está a unos 150 millones de km. El Sol que vemos es el de hace unos 8 minutos y 20 segundos."
        },
        {
          "q": "¿Un año luz es un tiempo o una distancia?",
          "a": "Una distancia. Es lo que recorre la luz en el vacío en un año: unos 9,46 billones de km."
        },
        {
          "q": "¿La velocidad de la luz es igual en todas partes?",
          "a": "En el vacío es siempre la misma, pero en los materiales la luz va más despacio. En el agua viaja a unas tres cuartas partes de su velocidad en el vacío, y en el vidrio, a unos dos tercios."
        }
      ],
      "differs": [
        "En el juego, todos los caminos de la luz aparecen a la vez en el tablero. La luz de verdad llega a un lugar después de otro, aunque el tiempo que tarda es cortísimo.",
        "La luz del juego nunca cambia de velocidad, pase por la pieza que pase. La luz de verdad se frena en el vidrio de un prisma o de un filtro de color.",
        "La figura de esta página no respeta los tamaños ni las distancias reales. Si la distancia de la Tierra a la Luna se dibujara de 1 cm, el Sol tendría que estar a unos 4 m y Próxima Centauri, a unos 1000 km.",
        "En física, la rapidez dice solo lo deprisa que se mueve algo, mientras que la velocidad incluye también la dirección. Aquí decimos «velocidad de la luz» porque es la expresión habitual, pero todos los números de esta página son rapideces."
      ]
    },
    'fr': {
      "title": "La vitesse de la lumière",
      "seoTitle": "Vitesse de la lumière : sa valeur et comment l’estimer avec du chocolat | PRISM",
      "subtitle": "Expériences avec des couvercles et du chocolat · notion de sciences",
      "desc": "La lumière parcourt environ 300 000 km par seconde dans le vide. Comparez-la au son, estimez sa vitesse avec un four à micro-ondes et du chocolat, et découvrez combien de temps mettent la lumière de la Lune et celle du Soleil pour nous parvenir, ce qu’est une année-lumière et pourquoi la lumière ralentit dans l’eau.",
      "definition": "La vitesse de la lumière est la distance que la lumière parcourt en une seconde : environ 300 000 km dans le vide, ou exactement 299 792 458 mètres. Dans le vide, elle est la même pour toutes les couleurs ; dans des matières comme l’eau et le verre, la lumière va moins vite.",
      "level": "De la fin de l’école primaire au collège (le calcul convient au collège)",
      "minutes": "30 minutes",
      "materials": "Première expérience : deux couvercles de casserole, un endroit dégagé et sûr d’environ 170 m de long, une application de cartes pour mesurer la distance et un ami ou une amie. Deuxième expérience : un four à micro-ondes, une tablette de chocolat large et plate, une assiette plate et un bol large qui vont tous deux au micro-ondes, une règle et un adulte pour vous aider.",
      "curriculum": "En Angleterre, la vitesse de la lumière fait partie du thème de sciences sur les ondes lumineuses au niveau KS3 (de 11 à 14 ans). Aux États-Unis, le standard NGSS HS-PS4-1 porte sur la relation entre la fréquence, la longueur d’onde et la vitesse des ondes.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "La lumière est bien trop rapide pour un chronomètre. La première expérience la compare donc au son, pour vous faire sentir à quel point elle est rapide, et la deuxième estime la vitesse de la lumière dans une cuisine."
        ],
        [
          "h3",
          "1. On voit d’abord, on entend ensuite"
        ],
        [
          "ol",
          [
            "Dans un endroit dégagé et sans circulation, choisissez avec une application de cartes deux points distants d’environ 170 m. Un long terrain de sport ou une allée de parc conviennent bien.",
            "À un bout, votre ami ou amie ouvre grand les bras, puis frappe les deux couvercles l’un contre l’autre, attend quelques secondes et recommence plusieurs fois.",
            "À l’autre bout, comparez le moment où vous voyez les couvercles se toucher et le moment où vous les entendez. On le remarque mieux en filmant avec un téléphone et en repassant la vidéo au ralenti."
          ]
        ],
        [
          "p",
          "On voit d’abord les couvercles se toucher, et le son arrive environ une demi-seconde plus tard. Dans l’air, le son parcourt environ 340 m par seconde : il lui faut donc une demi-seconde pour 170 m. La lumière franchit la même distance en moins d’un millionième de seconde."
        ],
        [
          "h3",
          "2. Estimez la vitesse de la lumière avec du chocolat"
        ],
        [
          "ol",
          [
            "D’abord, un adulte consulte la notice du four à micro-ondes. Si elle indique de ne pas l’utiliser sans le plateau tournant, ne chauffez rien et faites seulement le calcul avec les 6 cm donnés plus bas.",
            "Si c’est autorisé, l’adulte retire le plateau tournant et l’anneau qui le fait tourner, recouvre l’axe qui tourne au centre du four avec un bol large allant au micro-ondes, posé à l’envers sans toucher l’axe, puis place l’assiette plate dessus. Si l’assiette tourne, les marques s’étalent partout et l’expérience ne marche pas.",
            "Posez la tablette de chocolat sur l’assiette, face lisse vers le haut. Chauffez-la à puissance moyenne pendant 10 à 15 secondes et regardez où elle en est, puis ajoutez 5 à 10 secondes à la fois. Arrêtez dès que deux ou trois endroits commencent à ramollir.",
            "Choisissez deux endroits ramollis voisins et mesurez la distance du centre de l’un au centre de l’autre. Elle est souvent d’environ 6 cm.",
            "Cherchez la fréquence sur l’étiquette du four. C’est en général 2450 MHz, soit 2 450 000 000 fois par seconde.",
            "Calculez « distance × 2 × fréquence ». Pour 6 cm, cela donne 0,06 m × 2 × 2 450 000 000 = 294 000 000, soit environ 294 000 km par seconde."
          ]
        ],
        [
          "p",
          "Les micro-ondes du four sont invisibles, mais elles appartiennent à la même famille d’ondes que la lumière et vont à la même vitesse. Dans le four, les ondes qui rebondissent se superposent : certains endroits chauffent fort et d’autres presque pas. Deux endroits chauds voisins sont séparés d’environ une demi-longueur d’onde, donc en doublant la distance on obtient la longueur d’onde. Multipliez la longueur d’onde par le nombre de vibrations en une seconde : vous obtenez la distance parcourue en une seconde, c’est-à-dire la vitesse."
        ],
        [
          "p",
          "Les marques sont formées par des ondes qui rebondissent sur les parois dans de nombreuses directions ; elles peuvent donc être irrégulières ou espacées différemment. Certains fours brassent les ondes à l’intérieur au lieu de faire tourner le plateau, et les marques s’y voient mal. Cette méthode sert à estimer la vitesse, pas à la mesurer avec précision."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : faites toujours la deuxième expérience avec un adulte, et respectez la notice si elle indique de ne pas retirer le plateau tournant. Ne faites jamais fonctionner le four à vide, n’y mettez jamais de métal ni de papier d’aluminium et n’ouvrez jamais son boîtier. L’assiette et le chocolat fondu peuvent être brûlants : ne les touchez pas avec les doigts avant qu’ils aient refroidi. Remettez l’anneau et le plateau tournant à leur place à la fin. Pour la première expérience, ne frappez pas les couvercles près des oreilles de quelqu’un, et ne la faites pas dehors s’il y a du tonnerre ou des éclairs."
        ],
        [
          "h2",
          "À quelle vitesse va la lumière ?"
        ],
        [
          "p",
          "À 300 000 km par seconde, la lumière parcourt en une seconde une distance égale à environ sept tours et demi de la Terre. Quand vous allumez une lampe, toute la pièce semble s’éclairer d’un coup. Dans l’espace, pourtant, même quelque chose d’aussi rapide met du temps à arriver."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-fr.svg",
            "alt": "Figure : trois lignes comparent le temps que met la lumière pour atteindre la Terre. Sur la première ligne, de la Lune à la Terre, environ 380 000 km, elle met environ 1,3 seconde. Sur la deuxième ligne, du Soleil à la Terre, environ 150 millions de km, elle met environ 8 minutes et 20 secondes. Sur la troisième ligne, de Proxima Centauri, l’étoile la plus proche après le Soleil, à la Terre, environ 40 000 milliards de km, elle met environ 4,2 ans. Les tailles et les distances ne sont pas à l’échelle.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Le Soleil que nous voyons est donc celui d’il y a environ 8 minutes et 20 secondes, et la lumière des étoiles les a quittées il y a des années, des siècles ou parfois bien plus longtemps encore. Regarder loin dans le ciel, c’est aussi regarder dans le passé."
        ],
        [
          "h3",
          "Une année-lumière est une distance, pas une durée"
        ],
        [
          "p",
          "Une <strong>année-lumière</strong> est la distance que la lumière parcourt dans le vide en un an, soit environ 9 460 milliards de km. Le mot « année » y figure, mais ce n’est pas une unité de temps. On l’utilise parce que les distances des étoiles en kilomètres sont des nombres très longs."
        ],
        [
          "h3",
          "La lumière ralentit dans la matière"
        ],
        [
          "p",
          "La lumière ralentit dans l’eau ou dans le verre, et accélère de nouveau quand elle ressort dans l’air. Comme sa vitesse change, la lumière qui arrive en biais sur la surface de séparation <a href=\"/fr/learn/refraction/\">est déviée</a>."
        ],
        [
          "table",
          [
            [
              "Où se trouve la lumière",
              "Distance en une seconde",
              "Par rapport au vide"
            ],
            [
              "Vide",
              "environ 300 000 km",
              "la plus rapide"
            ],
            [
              "Air",
              "environ 300 000 km",
              "environ 0,03 % plus lente"
            ],
            [
              "Eau",
              "environ 225 000 km",
              "environ trois quarts"
            ],
            [
              "Verre",
              "environ 200 000 km",
              "environ deux tiers"
            ],
            [
              "Diamant",
              "environ 124 000 km",
              "environ deux cinquièmes"
            ]
          ]
        ],
        [
          "p",
          "Dans le vide, la lumière rouge et la lumière bleue sont aussi rapides l’une que l’autre. Dans le verre, la lumière bleue ralentit en général un peu plus que la rouge, et c’est pourquoi la lumière blanche qui traverse un prisme <a href=\"/fr/learn/dispersion/\">se sépare en couleurs</a>."
        ],
        [
          "h2",
          "Comment a-t-on trouvé la vitesse de la lumière ?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong> : l’astronome danois Ole Rømer a longtemps noté les moments où Io, une lune de Jupiter, entrait dans l’ombre de la planète et en ressortait. Pendant que la Terre s’éloignait de Jupiter, Io sortait de l’ombre de plus en plus tard par rapport à ce qui était prévu. Il a expliqué que la lumière met du temps à nous parvenir.",
            "<strong>1849, Fizeau</strong> : le scientifique français Hippolyte Fizeau a envoyé de la lumière à travers les creux d’une roue dentée tournant très vite, vers un miroir situé à plus de 8 km. Il a cherché à quelle vitesse la roue devait tourner pour que la dent suivante bloque la lumière de retour, et en a déduit la vitesse de la lumière. Sa valeur dépassait d’environ 4 à 5 % celle d’aujourd’hui.",
            "<strong>1983, un nouveau mètre</strong> : une fois les mesures devenues extrêmement précises, la vitesse de la lumière a été fixée à 299 792 458 mètres par seconde. Depuis, un mètre est défini comme la distance que la lumière parcourt dans le vide en 1/299 792 458 de seconde."
          ]
        ],
        [
          "h2",
          "La vitesse de la lumière au quotidien"
        ],
        [
          "ul",
          [
            "<strong>Éclair et tonnerre</strong> : on voit l’éclair presque aussitôt, mais le son met environ 3 secondes par kilomètre. Comptez les secondes entre l’éclair et le tonnerre, puis divisez par 3 pour estimer la distance en kilomètres. Si vous entendez le tonnerre, vous êtes déjà assez près pour être en danger : rentrez tout de suite dans un bâtiment.",
            "<strong>Navigation par satellite</strong> : un téléphone trouve sa position d’après le temps qu’ont mis les signaux radio de plusieurs satellites à arriver. Les ondes radio vont elles aussi à la vitesse de la lumière : une erreur d’un seul millionième de seconde fausse donc la distance d’environ 300 m.",
            "<strong>Appels vers des pays lointains</strong> : dans une <a href=\"/fr/learn/total-internal-reflection/\">fibre optique en verre</a>, la lumière met environ 0,05 seconde pour parcourir 10 000 km. Un signal qui passe par un satellite à environ 36 000 km d’altitude met environ 0,24 seconde rien que pour monter et redescendre une fois."
          ]
        ],
        [
          "h2",
          "Une scène du jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, le trajet de la lumière est redessiné immédiatement quand vous tournez une pièce. Le jeu ne calcule pas le temps que met la lumière pour avancer. La vraie lumière traverserait un plateau d’environ 10 cm de large en à peu près un tiers de milliardième de seconde : à l’œil, il n’y a donc aucune différence. Tournez une pièce dans les <a href=\"/fr/daily/\">puzzles de lumière du jour</a> et regardez comment même la lumière des cases éloignées change au même instant."
        ]
      ],
      "check": [
        {
          "q": "Quelle distance la lumière parcourt-elle en une seconde ?",
          "a": "Environ 300 000 km dans le vide, ou exactement 299 792 458 mètres. Cela équivaut à environ sept tours et demi de la Terre."
        },
        {
          "q": "Combien de temps la lumière du Soleil met-elle pour atteindre la Terre ?",
          "a": "Environ 8 minutes et 20 secondes, car le Soleil est à environ 150 millions de km. Le Soleil que nous voyons est celui d’il y a environ 8 minutes et 20 secondes."
        },
        {
          "q": "Une année-lumière est-elle une durée ou une distance ?",
          "a": "Une distance. C’est celle que la lumière parcourt dans le vide en un an, soit environ 9 460 milliards de km."
        },
        {
          "q": "La vitesse de la lumière est-elle la même partout ?",
          "a": "Elle est toujours la même dans le vide, mais la lumière va moins vite dans la matière. Dans l’eau, elle avance à environ trois quarts de sa vitesse dans le vide, et dans le verre à environ deux tiers."
        }
      ],
      "differs": [
        "Dans le jeu, tous les trajets de la lumière apparaissent en même temps sur le plateau. La vraie lumière atteint un endroit après l’autre, même si le temps qu’elle met est extrêmement court.",
        "La lumière du jeu ne change jamais de vitesse, quelle que soit la pièce traversée. La vraie lumière ralentit dans le verre d’un prisme ou d’un filtre de couleur.",
        "La figure de cette page ne respecte pas les tailles ni les distances réelles. Si la distance de la Terre à la Lune était dessinée sur 1 cm, le Soleil devrait se trouver à environ 4 m et Proxima Centauri à environ 1 000 km.",
        "En physique, la valeur de la vitesse dit seulement à quelle allure un objet se déplace, tandis que le vecteur vitesse indique aussi la direction et le sens. Les nombres de cette page sont tous des valeurs de vitesse, sans direction."
      ]
    },
    'it': {
      "title": "La velocità della luce",
      "seoTitle": "Velocità della luce: quanto vale e come stimarla con il cioccolato | PRISM",
      "subtitle": "Esperimenti con coperchi e cioccolato · concetto di scienze",
      "desc": "Nel vuoto la luce percorre circa 300.000 km ogni secondo. Confrontala con il suono, stima la sua velocità con un forno a microonde e del cioccolato, e scopri quanto impiegano la luce della Luna e quella del Sole a raggiungerci, che cos’è un anno luce e perché la luce rallenta nell’acqua.",
      "definition": "La velocità della luce è la distanza che la luce percorre in un secondo: circa 300.000 km nel vuoto, o esattamente 299.792.458 metri. Nel vuoto è la stessa per tutti i colori, mentre in materiali come l’acqua e il vetro la luce va più piano.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado (il calcolo è adatto alla secondaria)",
      "minutes": "30 minuti",
      "materials": "Primo esperimento: due coperchi di pentola, un luogo aperto e sicuro lungo circa 170 m, un’app di mappe per misurare la distanza e un amico o un’amica. Secondo esperimento: un forno a microonde, una tavoletta di cioccolato larga e piatta, un piatto piano e una ciotola larga, entrambi adatti al microonde, un righello e un adulto che ti aiuti.",
      "curriculum": "In Inghilterra la velocità della luce fa parte dell’argomento di scienze sulle onde luminose del livello KS3 (dagli 11 ai 14 anni). Negli Stati Uniti, lo standard NGSS HS-PS4-1 tratta la relazione tra frequenza, lunghezza d’onda e velocità delle onde.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "La luce è troppo veloce per un cronometro. Per questo il primo esperimento la confronta con il suono, per darti un’idea di quanto è veloce, e il secondo stima la velocità della luce in una cucina."
        ],
        [
          "h3",
          "1. Prima si vede, poi si sente"
        ],
        [
          "ol",
          [
            "In un luogo aperto e senza traffico, usa un’app di mappe per scegliere due punti distanti circa 170 m. Vanno bene un lungo campo sportivo o un viale del parco.",
            "A un’estremità, il tuo amico o la tua amica allarga bene le braccia e poi batte i due coperchi uno contro l’altro, aspetta qualche secondo e lo rifà più volte.",
            "Dall’altra estremità, confronta il momento in cui vedi i coperchi toccarsi con il momento in cui li senti. Si nota meglio se li riprendi con un telefono e riguardi il video al rallentatore."
          ]
        ],
        [
          "p",
          "Prima vedi i coperchi toccarsi, e il suono arriva circa mezzo secondo dopo. Nell’aria il suono percorre circa 340 m al secondo, quindi per 170 m gli serve mezzo secondo. La luce copre la stessa distanza in meno di un milionesimo di secondo."
        ],
        [
          "h3",
          "2. Stima la velocità della luce con il cioccolato"
        ],
        [
          "ol",
          [
            "Per prima cosa un adulto controlla il manuale del forno a microonde. Se dice di non usarlo senza il piatto girevole, non scaldare nulla e fai solo il calcolo con i 6 cm indicati più sotto.",
            "Se è permesso, l’adulto toglie il piatto girevole e l’anello che lo fa ruotare, copre il perno che gira al centro del fondo con una ciotola larga adatta al microonde, capovolta in modo che non tocchi il perno, e ci appoggia sopra il piatto piano. Se il piatto gira, i segni si distribuiscono in modo uniforme e l’esperimento non riesce.",
            "Appoggia la tavoletta di cioccolato sul piatto con il lato liscio verso l’alto. Scaldala a media potenza per 10-15 secondi e controllala, poi aggiungi 5-10 secondi alla volta. Fermati appena due o tre punti cominciano ad ammorbidirsi.",
            "Scegli due punti morbidi vicini e misura dal centro di uno al centro dell’altro. Spesso sono circa 6 cm.",
            "Cerca la frequenza sull’etichetta del forno. Di solito è 2450 MHz, cioè 2.450.000.000 di volte al secondo.",
            "Calcola «distanza × 2 × frequenza». Con 6 cm si ha 0,06 m × 2 × 2.450.000.000 = 294.000.000, cioè circa 294.000 km al secondo."
          ]
        ],
        [
          "p",
          "Le microonde del forno sono invisibili, ma appartengono alla stessa famiglia di onde della luce e viaggiano alla stessa velocità. Dentro il forno le onde che rimbalzano si sovrappongono, quindi alcuni punti si scaldano molto e altri quasi per niente. Due punti caldi vicini distano circa mezza lunghezza d’onda, perciò raddoppiando la distanza si ottiene la lunghezza d’onda. Se moltiplichi la lunghezza d’onda per il numero di vibrazioni in un secondo, ottieni la distanza percorsa in un secondo, cioè la velocità."
        ],
        [
          "p",
          "I segni sono creati insieme da onde che rimbalzano sulle pareti in molte direzioni, quindi possono essere irregolari o a distanze diverse. Alcuni forni rimescolano le onde all’interno invece di far girare il piatto, e lì i segni non si vedono bene. Questo è un modo per stimare la velocità, non per misurarla con precisione."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: fai sempre il secondo esperimento insieme a un adulto e, se il manuale dice di non togliere il piatto girevole, rispettalo. Non accendere mai il forno vuoto, non metterci mai metallo o carta stagnola e non aprire mai il suo involucro. Il piatto e il cioccolato fuso possono scottare, quindi non toccarli con le dita finché non si sono raffreddati. Alla fine rimetti a posto l’anello e il piatto girevole. Nel primo esperimento, non battere i coperchi vicino alle orecchie di qualcuno e non uscire a farlo se ci sono tuoni o fulmini."
        ],
        [
          "h2",
          "Quanto è veloce la luce?"
        ],
        [
          "p",
          "A 300.000 km al secondo, in un secondo la luce percorre una distanza pari a circa sette giri e mezzo intorno alla Terra. Quando accendi una lampada, tutta la stanza sembra illuminarsi di colpo. Nello spazio, però, anche qualcosa di così veloce impiega del tempo ad arrivare."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-it.svg",
            "alt": "Figura: tre righe confrontano quanto tempo impiega la luce a raggiungere la Terra. Nella prima riga, dalla Luna alla Terra, circa 380.000 km, impiega circa 1,3 secondi. Nella seconda riga, dal Sole alla Terra, circa 150 milioni di km, impiega circa 8 minuti e 20 secondi. Nella terza riga, da Proxima Centauri, la stella più vicina dopo il Sole, alla Terra, circa 40.000 miliardi di km, impiega circa 4,2 anni. Le dimensioni e le distanze non sono in scala.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Quindi il Sole che vediamo è quello di circa 8 minuti e 20 secondi fa, e la luce delle stelle è partita anni, secoli o a volte molto più tempo fa. Guardare lontano nel cielo è anche guardare nel passato."
        ],
        [
          "h3",
          "Un anno luce è una distanza, non un tempo"
        ],
        [
          "p",
          "Un <strong>anno luce</strong> è la distanza che la luce percorre nel vuoto in un anno, circa 9460 miliardi di km. Contiene la parola «anno», ma non è un’unità di tempo. Lo usiamo perché le distanze delle stelle in chilometri sono numeri lunghissimi."
        ],
        [
          "h3",
          "La luce rallenta nei materiali"
        ],
        [
          "p",
          "La luce rallenta nell’acqua o nel vetro, e torna più veloce quando esce di nuovo nell’aria. Poiché la sua velocità cambia, la luce che arriva obliqua alla superficie di separazione <a href=\"/it/learn/refraction/\">devia</a>."
        ],
        [
          "table",
          [
            [
              "Dove si trova la luce",
              "Distanza in un secondo",
              "Rispetto al vuoto"
            ],
            [
              "Vuoto",
              "circa 300.000 km",
              "la più veloce"
            ],
            [
              "Aria",
              "circa 300.000 km",
              "circa lo 0,03% più lenta"
            ],
            [
              "Acqua",
              "circa 225.000 km",
              "circa tre quarti"
            ],
            [
              "Vetro",
              "circa 200.000 km",
              "circa due terzi"
            ],
            [
              "Diamante",
              "circa 124.000 km",
              "circa due quinti"
            ]
          ]
        ],
        [
          "p",
          "Nel vuoto la luce rossa e la luce blu sono ugualmente veloci. Nel vetro la luce blu di solito rallenta un po’ più di quella rossa, ed è per questo che la luce bianca che attraversa un prisma <a href=\"/it/learn/dispersion/\">si separa nei colori</a>."
        ],
        [
          "h2",
          "Come si è scoperta la velocità della luce?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: l’astronomo danese Ole Rømer annotò a lungo i momenti in cui Io, una luna di Giove, entrava nell’ombra del pianeta e ne usciva. Mentre la Terra si allontanava da Giove, Io usciva dall’ombra sempre più tardi del previsto. Rømer spiegò che la luce ha bisogno di tempo per raggiungerci.",
            "<strong>1849, Fizeau</strong>: lo scienziato francese Hippolyte Fizeau mandò la luce attraverso gli spazi di una ruota dentata che girava molto in fretta, verso uno specchio a più di 8 km di distanza. Trovò a quale velocità doveva girare la ruota perché il dente successivo bloccasse la luce di ritorno, e da lì calcolò la velocità della luce. Il suo valore era circa il 4-5% più alto di quello di oggi.",
            "<strong>1983, un nuovo metro</strong>: quando le misure diventarono estremamente precise, la velocità della luce fu fissata a 299.792.458 metri al secondo. Da allora un metro è definito come la distanza che la luce percorre nel vuoto in 1/299.792.458 di secondo."
          ]
        ],
        [
          "h2",
          "La velocità della luce nella vita quotidiana"
        ],
        [
          "ul",
          [
            "<strong>Lampi e tuoni</strong>: il lampo si vede quasi subito, ma il suo suono impiega circa 3 secondi per ogni chilometro. Conta i secondi tra il lampo e il tuono e dividili per 3 per stimare la distanza in chilometri. Se senti il tuono, sei già abbastanza vicino da essere in pericolo, quindi entra subito in un edificio.",
            "<strong>Navigazione satellitare</strong>: un telefono trova la sua posizione in base al tempo che i segnali radio di più satelliti hanno impiegato ad arrivare. Anche le onde radio viaggiano alla velocità della luce, quindi un errore di appena un milionesimo di secondo sposta la distanza di circa 300 m.",
            "<strong>Chiamate verso paesi lontani</strong>: in una <a href=\"/it/learn/total-internal-reflection/\">fibra ottica di vetro</a> la luce impiega circa 0,05 secondi a percorrere 10.000 km. Un segnale che passa per un satellite a circa 36.000 km di altezza impiega circa 0,24 secondi solo per salire e scendere una volta."
          ]
        ],
        [
          "h2",
          "Una scena del gioco"
        ],
        [
          "p",
          "Nel puzzle di luce PRISM di A Driven, il percorso della luce viene ridisegnato subito quando ruoti un pezzo. Il gioco non calcola quanto tempo impiega la luce a viaggiare. La luce vera attraverserebbe un campo di gioco largo circa 10 cm in più o meno un terzo di miliardesimo di secondo, quindi a occhio non c’è differenza. Ruota un pezzo negli <a href=\"/it/daily/\">enigmi del giorno</a> e osserva come anche la luce nelle caselle lontane cambia nello stesso momento."
        ]
      ],
      "check": [
        {
          "q": "Quanta strada fa la luce in un secondo?",
          "a": "Circa 300.000 km nel vuoto, o esattamente 299.792.458 metri. Equivale a circa sette giri e mezzo intorno alla Terra."
        },
        {
          "q": "Quanto impiega la luce del Sole a raggiungere la Terra?",
          "a": "Circa 8 minuti e 20 secondi, perché il Sole è a circa 150 milioni di km. Il Sole che vediamo è quello di circa 8 minuti e 20 secondi fa."
        },
        {
          "q": "Un anno luce è un tempo o una distanza?",
          "a": "Una distanza. È quella che la luce percorre nel vuoto in un anno, circa 9460 miliardi di km."
        },
        {
          "q": "La velocità della luce è uguale dappertutto?",
          "a": "Nel vuoto è sempre la stessa, ma nei materiali la luce è più lenta. Nell’acqua viaggia a circa tre quarti della sua velocità nel vuoto, e nel vetro a circa due terzi."
        }
      ],
      "differs": [
        "Nel gioco tutti i percorsi della luce compaiono insieme. La luce vera raggiunge un punto dopo l’altro, anche se il tempo che impiega è brevissimo.",
        "La luce del gioco non cambia mai velocità, qualunque pezzo attraversi. La luce vera rallenta nel vetro di un prisma o di un filtro colorato.",
        "La figura di questa pagina non rispetta le dimensioni e le distanze reali. Se la distanza dalla Terra alla Luna fosse disegnata lunga 1 cm, il Sole dovrebbe trovarsi a circa 4 m e Proxima Centauri a circa 1000 km.",
        "In fisica la velocità scalare dice solo quanto va veloce qualcosa, mentre la velocità vettoriale comprende anche la direzione e il verso. I numeri di questa pagina sono tutti velocità scalari."
      ]
    },
    'pt-BR': {
      "title": "A velocidade da luz",
      "seoTitle": "Velocidade da luz: qual é e como estimar com chocolate | PRISM",
      "subtitle": "Experimentos com tampas de panela e chocolate · conceito de ciências",
      "desc": "A luz percorre cerca de 300.000 km por segundo no vácuo. Compare-a com o som, estime a velocidade dela com um micro-ondas e chocolate e descubra quanto tempo a luz da Lua e a do Sol levam para chegar até nós, o que é um ano-luz e por que a luz fica mais lenta na água.",
      "definition": "A velocidade da luz é a distância que a luz percorre em um segundo: cerca de 300.000 km no vácuo, ou exatamente 299.792.458 metros. No vácuo ela é a mesma para todas as cores, e em materiais como a água e o vidro a luz anda mais devagar.",
      "level": "Do fim dos anos iniciais aos anos finais do Ensino Fundamental (o cálculo é para os anos finais)",
      "minutes": "30 minutos",
      "materials": "Primeiro experimento: duas tampas de panela, um lugar aberto e seguro com uns 170 m de comprimento, um aplicativo de mapas para medir a distância e um amigo ou uma amiga. Segundo experimento: um forno de micro-ondas, uma barra de chocolate larga e plana, um prato raso e uma tigela larga, os dois próprios para micro-ondas, uma régua e um adulto para ajudar.",
      "curriculum": "Na Inglaterra, a velocidade da luz faz parte do tema de ciências sobre ondas de luz da etapa KS3 (dos 11 aos 14 anos). Nos Estados Unidos, o padrão NGSS HS-PS4-1 trata da relação entre a frequência, o comprimento de onda e a velocidade das ondas.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "A luz é rápida demais para um cronômetro. Por isso, o primeiro experimento a compara com o som, para você sentir como ela é rápida, e o segundo estima a velocidade da luz em uma cozinha."
        ],
        [
          "h3",
          "1. Primeiro você vê, depois você ouve"
        ],
        [
          "ol",
          [
            "Em um lugar aberto e sem trânsito, use um aplicativo de mapas para escolher dois pontos a uns 170 m um do outro. Um campo de esportes comprido ou um caminho de parque funcionam bem.",
            "Em uma ponta, seu amigo ou sua amiga abre bem os braços e bate as duas tampas uma na outra, espera alguns segundos e repete várias vezes.",
            "Na outra ponta, compare o momento em que você vê as tampas se encontrarem com o momento em que ouve a batida. Fica mais fácil de notar se você filmar com um celular e assistir em câmera lenta."
          ]
        ],
        [
          "p",
          "Primeiro você vê as tampas se encontrarem, e o som chega cerca de meio segundo depois. No ar, o som percorre cerca de 340 m por segundo, então precisa de meio segundo para 170 m. A luz percorre a mesma distância em menos de um milionésimo de segundo."
        ],
        [
          "h3",
          "2. Estime a velocidade da luz com chocolate"
        ],
        [
          "ol",
          [
            "Primeiro, um adulto consulta o manual do micro-ondas. Se ele disser para não usar o forno sem o prato giratório, não aqueça nada e faça só o cálculo com os 6 cm que aparecem abaixo.",
            "Se for permitido, o adulto tira o prato giratório e o anel que o faz girar, cobre o eixo que gira no centro do piso do forno com uma tigela larga própria para micro-ondas, virada de boca para baixo sem encostar no eixo, e coloca o prato raso em cima. Se o prato girar, as marcas se espalham por igual e o experimento não funciona.",
            "Coloque a barra de chocolate no prato com o lado liso para cima. Aqueça em potência média por 10 a 15 segundos e veja como está; depois, acrescente de 5 a 10 segundos de cada vez. Pare assim que dois ou três pontos começarem a amolecer.",
            "Escolha dois pontos moles vizinhos e meça do centro de um até o centro do outro. Muitas vezes dá uns 6 cm.",
            "Procure a frequência na etiqueta do micro-ondas. Em geral é 2450 MHz, ou seja, 2.450.000.000 de vezes por segundo.",
            "Calcule “distância × 2 × frequência”. Com 6 cm, dá 0,06 m × 2 × 2.450.000.000 = 294.000.000, ou seja, cerca de 294.000 km por segundo."
          ]
        ],
        [
          "p",
          "As micro-ondas do forno são invisíveis, mas pertencem à mesma família de ondas da luz e viajam à mesma velocidade. Dentro do forno, as ondas que rebatem se sobrepõem, então alguns lugares esquentam muito e outros quase nada. Dois pontos quentes vizinhos ficam a cerca de meio comprimento de onda um do outro, por isso dobrar a distância dá o comprimento de onda. Multiplicando o comprimento de onda pelo número de vibrações em um segundo, você obtém a distância percorrida em um segundo, que é a velocidade."
        ],
        [
          "p",
          "As marcas são formadas em conjunto por ondas que rebatem nas paredes em muitas direções, então podem ficar irregulares ou com distâncias diferentes. Alguns fornos agitam as ondas lá dentro em vez de girar o prato, e neles as marcas não aparecem bem. Este é um jeito de estimar a velocidade, não de medi-la com precisão."
        ],
        [
          "note",
          "<strong>Segurança</strong>: faça sempre o segundo experimento com um adulto e, se o manual disser para não tirar o prato giratório, siga o manual. Nunca ligue o micro-ondas vazio, nunca coloque metal ou papel-alumínio nele e nunca abra a carcaça. O prato e o chocolate derretido podem estar quentes, então não toque neles com os dedos até esfriarem. Ao terminar, coloque o anel e o prato giratório de volta. No primeiro experimento, não bata as tampas perto dos ouvidos de ninguém e não saia para fazê-lo quando houver trovões ou relâmpagos."
        ],
        [
          "h2",
          "Qual é a velocidade da luz?"
        ],
        [
          "p",
          "A 300.000 km por segundo, a luz percorre em um segundo uma distância igual a cerca de sete voltas e meia na Terra. Quando você acende uma lâmpada, o cômodo inteiro parece se iluminar de uma vez. No espaço, porém, até algo tão rápido leva tempo para chegar."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-pt-BR.svg",
            "alt": "Figura: três linhas comparam quanto tempo a luz leva para chegar à Terra. Na primeira linha, da Lua à Terra, cerca de 380.000 km, ela leva cerca de 1,3 segundo. Na segunda linha, do Sol à Terra, cerca de 150 milhões de km, ela leva cerca de 8 minutos e 20 segundos. Na terceira linha, de Proxima Centauri, a estrela mais próxima depois do Sol, à Terra, cerca de 40 trilhões de km, ela leva cerca de 4,2 anos. Os tamanhos e as distâncias não estão em escala.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Por isso, o Sol que vemos é o de cerca de 8 minutos e 20 segundos atrás, e a luz das estrelas saiu delas há anos, séculos ou, às vezes, há muito mais tempo. Olhar para longe no céu é também olhar para o passado."
        ],
        [
          "h3",
          "Um ano-luz é uma distância, não um tempo"
        ],
        [
          "p",
          "Um <strong>ano-luz</strong> é a distância que a luz percorre no vácuo em um ano, cerca de 9,46 trilhões de km. Ele tem a palavra “ano” no nome, mas não é uma unidade de tempo. Usamos o ano-luz porque as distâncias até as estrelas em quilômetros são números muito compridos."
        ],
        [
          "h3",
          "A luz fica mais lenta nos materiais"
        ],
        [
          "p",
          "A luz fica mais lenta na água ou no vidro e volta a ficar mais rápida quando sai de novo para o ar. Como a velocidade muda, a luz que chega inclinada à superfície de separação <a href=\"/pt-BR/learn/refraction/\">se desvia</a>."
        ],
        [
          "table",
          [
            [
              "Onde a luz está",
              "Distância em um segundo",
              "Em comparação com o vácuo"
            ],
            [
              "Vácuo",
              "cerca de 300.000 km",
              "a mais rápida"
            ],
            [
              "Ar",
              "cerca de 300.000 km",
              "cerca de 0,03% mais lenta"
            ],
            [
              "Água",
              "cerca de 225.000 km",
              "cerca de três quartos"
            ],
            [
              "Vidro",
              "cerca de 200.000 km",
              "cerca de dois terços"
            ],
            [
              "Diamante",
              "cerca de 124.000 km",
              "cerca de dois quintos"
            ]
          ]
        ],
        [
          "p",
          "No vácuo, a luz vermelha e a luz azul são igualmente rápidas. No vidro, a luz azul costuma ficar um pouco mais lenta que a vermelha, e é por isso que a luz branca que passa por um prisma <a href=\"/pt-BR/learn/dispersion/\">se separa em cores</a>."
        ],
        [
          "h2",
          "Como descobriram a velocidade da luz?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: o astrônomo dinamarquês Ole Rømer anotou por muito tempo os momentos em que Io, uma lua de Júpiter, entrava na sombra do planeta e saía dela. Enquanto a Terra se afastava de Júpiter, Io saía da sombra cada vez mais tarde do que o previsto. Ele explicou que a luz precisa de tempo para chegar até nós.",
            "<strong>1849, Fizeau</strong>: o cientista francês Hippolyte Fizeau enviou luz pelos vãos de uma roda dentada que girava bem rápido até um espelho a mais de 8 km de distância. Ele descobriu a que velocidade a roda tinha de girar para que o dente seguinte bloqueasse a luz que voltava, e com isso calculou a velocidade da luz. O valor dele era cerca de 4% a 5% maior que o de hoje.",
            "<strong>1983, um novo metro</strong>: quando as medições ficaram extremamente precisas, a velocidade da luz foi fixada em 299.792.458 metros por segundo. Desde então, um metro é definido como a distância que a luz percorre no vácuo em 1/299.792.458 de segundo."
          ]
        ],
        [
          "h2",
          "A velocidade da luz no dia a dia"
        ],
        [
          "ul",
          [
            "<strong>Relâmpago e trovão</strong>: você vê o relâmpago quase na hora, mas o som dele leva cerca de 3 segundos para cada quilômetro. Conte os segundos entre o relâmpago e o trovão e divida por 3 para estimar a distância em quilômetros. Se você ouve o trovão, já está perto o bastante para correr perigo, então entre logo em um prédio ou em uma casa.",
            "<strong>Navegação por satélite</strong>: um celular descobre onde está pelo tempo que os sinais de rádio de vários satélites levaram para chegar. As ondas de rádio também viajam à velocidade da luz, então um erro de apenas um milionésimo de segundo desloca a distância em cerca de 300 m.",
            "<strong>Ligações para países distantes</strong>: em uma <a href=\"/pt-BR/learn/total-internal-reflection/\">fibra óptica de vidro</a>, a luz leva cerca de 0,05 segundo para percorrer 10.000 km. Um sinal que passa por um satélite a cerca de 36.000 km de altura leva cerca de 0,24 segundo só para subir e descer uma vez."
          ]
        ],
        [
          "h2",
          "Uma cena do jogo"
        ],
        [
          "p",
          "No quebra-cabeça de luz PRISM, da A Driven, o caminho da luz é redesenhado na hora quando você gira uma peça. O jogo não calcula quanto tempo a luz leva para avançar. A luz de verdade atravessaria um tabuleiro de uns 10 cm de largura em mais ou menos um terço de bilionésimo de segundo, então, a olho nu, não há diferença. Gire uma peça nos <a href=\"/pt-BR/daily/\">quebra-cabeças de luz do dia</a> e observe como até a luz das casas distantes muda no mesmo instante."
        ]
      ],
      "check": [
        {
          "q": "Que distância a luz percorre em um segundo?",
          "a": "Cerca de 300.000 km no vácuo, ou exatamente 299.792.458 metros. Isso equivale a cerca de sete voltas e meia na Terra."
        },
        {
          "q": "Quanto tempo a luz do Sol leva para chegar à Terra?",
          "a": "Cerca de 8 minutos e 20 segundos, porque o Sol está a cerca de 150 milhões de km. O Sol que vemos é o de cerca de 8 minutos e 20 segundos atrás."
        },
        {
          "q": "Um ano-luz é um tempo ou uma distância?",
          "a": "Uma distância. É o quanto a luz percorre no vácuo em um ano, cerca de 9,46 trilhões de km."
        },
        {
          "q": "A velocidade da luz é a mesma em todo lugar?",
          "a": "No vácuo ela é sempre a mesma, mas nos materiais a luz é mais lenta. Na água, ela viaja a cerca de três quartos da velocidade que tem no vácuo, e no vidro, a cerca de dois terços."
        }
      ],
      "differs": [
        "No jogo, todos os caminhos da luz aparecem de uma vez no tabuleiro. A luz de verdade chega a um lugar depois do outro, embora o tempo que ela leva seja curtíssimo.",
        "A luz do jogo nunca muda de velocidade, seja qual for a peça por onde passe. A luz de verdade fica mais lenta no vidro de um prisma ou de um filtro de cor.",
        "A figura desta página não respeita os tamanhos e as distâncias reais. Se a distância da Terra à Lua fosse desenhada com 1 cm, o Sol teria de ficar a uns 4 m e Proxima Centauri, a uns 1.000 km.",
        "Na física, a velocidade escalar diz apenas a rapidez com que algo se move, enquanto a velocidade vetorial inclui também a direção e o sentido. Os números desta página são todos velocidades escalares."
      ]
    },
    'id': {
      "title": "Kecepatan cahaya",
      "seoTitle": "Kecepatan cahaya: seberapa cepat, dan cara memperkirakannya dengan cokelat | PRISM",
      "subtitle": "Percobaan tutup panci dan cokelat · konsep pelajaran sains",
      "desc": "Di ruang hampa, cahaya menempuh sekitar 300.000 km setiap detik. Bandingkan dengan bunyi, perkirakan sendiri dengan microwave dan cokelat, lalu cari tahu berapa lama cahaya Bulan dan Matahari sampai ke Bumi, apa itu tahun cahaya, dan mengapa cahaya melambat di dalam air.",
      "definition": "Kecepatan cahaya adalah jarak yang ditempuh cahaya dalam satu detik: sekitar 300.000 km di ruang hampa, atau tepatnya 299.792.458 meter. Di ruang hampa, nilainya sama untuk semua warna, sedangkan di dalam zat seperti air dan kaca, cahaya bergerak lebih lambat.",
      "level": "SD kelas atas sampai SMP (perhitungannya untuk SMP)",
      "minutes": "30 menit",
      "materials": "Percobaan pertama: dua tutup panci, tempat terbuka yang aman sepanjang sekitar 170 m, aplikasi peta untuk mengukur jarak, dan seorang teman. Percobaan kedua: microwave, sebatang cokelat yang lebar dan pipih, piring datar dan mangkuk lebar yang keduanya aman untuk microwave, penggaris, dan orang dewasa yang membantu.",
      "curriculum": "Di Inggris (England), kecepatan cahaya termasuk dalam materi gelombang cahaya pada pelajaran sains KS3 (usia 11 sampai 14 tahun). Di Amerika Serikat, standar NGSS HS-PS4-1 membahas hubungan antara frekuensi, panjang gelombang, dan kecepatan gelombang.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Cahaya terlalu cepat untuk diukur dengan stopwatch. Karena itu, percobaan pertama membandingkannya dengan bunyi supaya kamu bisa merasakan betapa cepatnya cahaya, dan percobaan kedua memperkirakan kecepatan cahaya di dapur."
        ],
        [
          "h3",
          "1. Terlihat dulu, terdengar kemudian"
        ],
        [
          "ol",
          [
            "Di tempat terbuka yang tidak dilalui kendaraan, gunakan aplikasi peta untuk memilih dua titik yang berjarak sekitar 170 m. Lapangan olahraga yang panjang atau jalan setapak di taman cocok untuk ini.",
            "Di satu ujung, temanmu merentangkan kedua tangan lebar-lebar lalu membenturkan dua tutup panci, menunggu beberapa detik, dan mengulanginya beberapa kali.",
            "Dari ujung yang lain, bandingkan saat kamu melihat kedua tutup berbenturan dengan saat kamu mendengar bunyinya. Perbedaannya lebih mudah terlihat kalau kamu merekamnya dengan ponsel lalu memutarnya pelan-pelan."
          ]
        ],
        [
          "p",
          "Kamu melihat kedua tutup berbenturan lebih dulu, lalu bunyinya tiba sekitar setengah detik kemudian. Di udara, bunyi menempuh sekitar 340 m per detik, jadi untuk 170 m diperlukan setengah detik. Cahaya menempuh jarak yang sama dalam waktu kurang dari sepersejuta detik."
        ],
        [
          "h3",
          "2. Memperkirakan kecepatan cahaya dengan cokelat"
        ],
        [
          "ol",
          [
            "Pertama, orang dewasa memeriksa buku petunjuk microwave. Kalau di situ tertulis bahwa microwave tidak boleh dinyalakan tanpa piring putar, lewati pemanasannya dan kerjakan perhitungannya saja dengan 6 cm di bawah ini.",
            "Kalau diperbolehkan, orang dewasa mengeluarkan piring putar dan cincin pemutarnya, menutupi poros yang berputar di tengah lantai microwave dengan mangkuk lebar yang aman untuk microwave dalam posisi terbalik tanpa menyentuh poros itu, lalu meletakkan piring datar di atasnya. Kalau piringnya berputar, bekas panasnya menyebar rata dan percobaan ini tidak berhasil.",
            "Letakkan cokelat di atas piring dengan sisi yang rata menghadap ke atas. Panaskan dengan daya sedang selama 10 sampai 15 detik lalu periksa, kemudian tambahkan 5 sampai 10 detik setiap kali. Segera hentikan begitu dua atau tiga titik mulai melunak.",
            "Pilih dua titik lunak yang bersebelahan, lalu ukur jarak dari tengah titik yang satu ke tengah titik yang lain. Hasilnya sering kali sekitar 6 cm.",
            "Cari frekuensi pada label microwave. Biasanya 2450 MHz, artinya 2.450.000.000 kali per detik.",
            "Hitung “jarak × 2 × frekuensi”. Untuk 6 cm, hasilnya 0,06 m × 2 × 2.450.000.000 = 294.000.000, atau sekitar 294.000 km per detik."
          ]
        ],
        [
          "p",
          "Gelombang mikro di dalam microwave tidak terlihat, tetapi termasuk keluarga gelombang yang sama dengan cahaya dan merambat dengan kecepatan yang sama. Di dalam microwave, gelombang yang memantul saling bertumpuk sehingga ada tempat yang menjadi sangat panas dan ada yang hampir tidak panas. Jarak dua tempat panas yang bersebelahan kira-kira setengah panjang gelombang, jadi kalau dikalikan 2 kita mendapat panjang gelombangnya. Kalikan panjang gelombang dengan banyaknya getaran dalam satu detik, dan hasilnya adalah jarak yang ditempuh dalam satu detik, yaitu kecepatannya."
        ],
        [
          "p",
          "Bekas panas itu dibentuk bersama-sama oleh gelombang yang memantul dari dinding ke berbagai arah, jadi bentuknya bisa tidak rapi atau jaraknya berbeda-beda. Ada microwave yang mengaduk gelombang di dalamnya dan tidak memutar piring; pada jenis ini bekasnya tidak tampak jelas. Ini cara untuk memperkirakan kecepatan cahaya, bukan untuk mengukurnya dengan tepat."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: selalu lakukan percobaan kedua bersama orang dewasa, dan patuhi buku petunjuk kalau di situ tertulis bahwa piring putar tidak boleh dilepas. Jangan menyalakan microwave dalam keadaan kosong, jangan memasukkan logam atau aluminium foil, dan jangan membuka badan alatnya. Piring dan cokelat yang meleleh bisa panas, jadi jangan menyentuhnya dengan jari sebelum dingin. Setelah selesai, pasang kembali cincin pemutar dan piring putarnya. Pada percobaan pertama, jangan membenturkan tutup panci di dekat telinga siapa pun, dan jangan melakukannya di luar ruangan saat ada guntur atau petir."
        ],
        [
          "h2",
          "Seberapa cepat cahaya?"
        ],
        [
          "p",
          "Dengan 300.000 km per detik, dalam satu detik cahaya menempuh jarak yang sama dengan sekitar tujuh setengah kali keliling Bumi. Saat lampu dinyalakan, seluruh ruangan seolah-olah terang sekaligus. Namun di luar angkasa, sesuatu yang secepat ini pun perlu waktu untuk sampai."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-id.svg",
            "alt": "Gambar: Tiga baris membandingkan berapa lama cahaya sampai ke Bumi. Pada baris pertama, dari Bulan ke Bumi, sekitar 380.000 km, cahaya memerlukan sekitar 1,3 detik. Pada baris kedua, dari Matahari ke Bumi, sekitar 150 juta km, cahaya memerlukan sekitar 8 menit 20 detik. Pada baris ketiga, dari Proxima Centauri, bintang terdekat setelah Matahari, ke Bumi, sekitar 40 triliun km, cahaya memerlukan sekitar 4,2 tahun. Ukuran dan jarak tidak sesuai skala sebenarnya.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Jadi, Matahari yang kita lihat adalah Matahari sekitar 8 menit 20 detik yang lalu, dan cahaya bintang meninggalkan bintangnya bertahun-tahun, berabad-abad, atau kadang jauh lebih lama lagi sebelumnya. Memandang jauh ke langit berarti juga memandang ke masa lalu."
        ],
        [
          "h3",
          "Tahun cahaya adalah jarak, bukan waktu"
        ],
        [
          "p",
          "<strong>Tahun cahaya</strong> adalah jarak yang ditempuh cahaya di ruang hampa dalam satu tahun, yaitu sekitar 9,46 triliun km. Ada kata “tahun” di dalamnya, tetapi ini bukan satuan waktu. Satuan ini dipakai karena jarak ke bintang dalam kilometer berupa angka yang sangat panjang."
        ],
        [
          "h3",
          "Cahaya melambat di dalam zat"
        ],
        [
          "p",
          "Cahaya melambat di dalam air atau kaca, lalu menjadi cepat lagi ketika keluar ke udara. Karena kecepatannya berubah, cahaya yang mengenai bidang batas secara miring <a href=\"/id/learn/refraction/\">berbelok</a>."
        ],
        [
          "table",
          [
            [
              "Tempat cahaya merambat",
              "Jarak dalam satu detik",
              "Dibandingkan dengan ruang hampa"
            ],
            [
              "Ruang hampa",
              "sekitar 300.000 km",
              "paling cepat"
            ],
            [
              "Udara",
              "sekitar 300.000 km",
              "sekitar 0,03% lebih lambat"
            ],
            [
              "Air",
              "sekitar 225.000 km",
              "sekitar tiga perempat"
            ],
            [
              "Kaca",
              "sekitar 200.000 km",
              "sekitar dua pertiga"
            ],
            [
              "Intan",
              "sekitar 124.000 km",
              "sekitar dua perlima"
            ]
          ]
        ],
        [
          "p",
          "Di ruang hampa, cahaya merah dan cahaya biru sama cepatnya. Di dalam kaca, cahaya biru biasanya melambat sedikit lebih banyak daripada cahaya merah, dan karena itulah cahaya putih yang melewati prisma <a href=\"/id/learn/dispersion/\">terurai menjadi banyak warna</a>."
        ],
        [
          "h2",
          "Bagaimana kecepatan cahaya ditemukan?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: astronom Denmark Ole Rømer mencatat waktu-waktu ketika Io, salah satu bulan Jupiter, masuk ke bayangan Jupiter dan keluar lagi. Selama Bumi bergerak menjauhi Jupiter, Io keluar dari bayangan itu makin lama makin terlambat daripada yang diperkirakan. Ia menjelaskan bahwa cahaya memerlukan waktu untuk sampai kepada kita.",
            "<strong>1849, Fizeau</strong>: ilmuwan Prancis Hippolyte Fizeau mengirim cahaya melalui celah-celah roda gigi yang berputar cepat ke cermin yang jauhnya lebih dari 8 km. Ia mencari seberapa cepat roda harus berputar agar cahaya yang kembali terhalang oleh gigi berikutnya, lalu menghitung kecepatan cahaya. Hasilnya sekitar 4 sampai 5% lebih besar daripada nilai sekarang.",
            "<strong>1983, definisi baru meter</strong>: setelah pengukuran menjadi sangat teliti, kecepatan cahaya ditetapkan sebesar 299.792.458 meter per detik. Sejak itu, satu meter didefinisikan sebagai jarak yang ditempuh cahaya di ruang hampa dalam 1/299.792.458 detik."
          ]
        ],
        [
          "h2",
          "Kecepatan cahaya dalam kehidupan sehari-hari"
        ],
        [
          "ul",
          [
            "<strong>Kilat dan guntur</strong>: kilat terlihat hampir seketika, tetapi bunyinya memerlukan sekitar 3 detik untuk setiap kilometer. Hitung berapa detik antara kilat dan guntur, lalu bagi dengan 3 untuk memperkirakan jaraknya dalam kilometer. Kalau kamu bisa mendengar guntur, kamu sudah cukup dekat untuk berada dalam bahaya, jadi segera masuk ke dalam bangunan.",
            "<strong>Navigasi satelit</strong>: ponsel menemukan posisinya dari lamanya sinyal radio dari beberapa satelit sampai kepadanya. Gelombang radio juga merambat dengan kecepatan cahaya, jadi kesalahan waktu sepersejuta detik saja membuat jaraknya meleset sekitar 300 m.",
            "<strong>Menelepon ke negara yang jauh</strong>: cahaya di dalam <a href=\"/id/learn/total-internal-reflection/\">serat optik dari kaca</a> memerlukan sekitar 0,05 detik untuk menempuh 10.000 km. Sinyal yang dikirim lewat satelit pada ketinggian sekitar 36.000 km memerlukan sekitar 0,24 detik hanya untuk sekali naik dan turun."
          ]
        ],
        [
          "h2",
          "Adegan dalam game"
        ],
        [
          "p",
          "Di PRISM, puzzle cahaya buatan A Driven, jalur cahaya langsung digambar ulang ketika kamu memutar sebuah kepingan. Game tidak menghitung berapa lama cahaya merambat. Cahaya sungguhan melintasi papan selebar kira-kira 10 cm dalam waktu sekitar satu per tiga miliar detik, jadi bagi matamu tidak ada bedanya. Putar satu kepingan di <a href=\"/id/daily/\">puzzle cahaya hari ini</a> dan perhatikan bagaimana cahaya di petak yang jauh pun berubah pada saat yang sama."
        ]
      ],
      "check": [
        {
          "q": "Seberapa jauh cahaya bergerak dalam satu detik?",
          "a": "Sekitar 300.000 km di ruang hampa, atau tepatnya 299.792.458 meter. Itu sama dengan sekitar tujuh setengah kali keliling Bumi."
        },
        {
          "q": "Berapa lama cahaya Matahari sampai ke Bumi?",
          "a": "Sekitar 8 menit 20 detik, karena jarak Matahari sekitar 150 juta km. Matahari yang kita lihat adalah Matahari sekitar 8 menit 20 detik yang lalu."
        },
        {
          "q": "Apakah tahun cahaya itu waktu atau jarak?",
          "a": "Jarak. Tahun cahaya adalah jarak yang ditempuh cahaya di ruang hampa dalam satu tahun, sekitar 9,46 triliun km."
        },
        {
          "q": "Apakah kecepatan cahaya sama di mana-mana?",
          "a": "Di ruang hampa selalu sama, tetapi di dalam zat cahaya lebih lambat. Di dalam air kecepatannya sekitar tiga perempat kecepatannya di ruang hampa, dan di dalam kaca sekitar dua pertiga."
        }
      ],
      "differs": [
        "Dalam game, semua jalur cahaya di papan muncul sekaligus. Cahaya sungguhan sampai ke satu tempat demi satu tempat, walaupun waktunya sangat singkat.",
        "Cahaya dalam game tidak pernah berubah kecepatan, kepingan apa pun yang dilewatinya. Cahaya sungguhan melambat di dalam kaca prisma atau filter warna.",
        "Gambar di halaman ini tidak mengikuti ukuran dan jarak yang sebenarnya. Kalau jarak Bumi ke Bulan digambar 1 cm, Matahari harus digambar sekitar 4 m jauhnya dan Proxima Centauri sekitar 1.000 km jauhnya.",
        "Dalam fisika, kelajuan hanya menyatakan seberapa cepat sesuatu bergerak, sedangkan kecepatan juga mencakup arahnya. Halaman ini memakai istilah umum “kecepatan cahaya”, tetapi semua angkanya adalah kelajuan."
      ]
    },
    'de': {
      "title": "Die Lichtgeschwindigkeit",
      "seoTitle": "Lichtgeschwindigkeit: Wie schnell ist Licht, und wie schätzt man sie mit Schokolade? | PRISM",
      "subtitle": "Versuche mit Topfdeckeln und Schokolade · Schulstoff Naturwissenschaften",
      "desc": "Licht legt im Vakuum jede Sekunde etwa 300.000 km zurück. Vergleiche es mit dem Schall, schätze seine Geschwindigkeit mit Mikrowelle und Schokolade und erfahre, wie lange Mondlicht und Sonnenlicht zu uns brauchen, was ein Lichtjahr ist und warum Licht im Wasser langsamer wird.",
      "definition": "Die Lichtgeschwindigkeit gibt an, welche Strecke Licht in einer Sekunde zurücklegt: im Vakuum etwa 300.000 km, genau 299.792.458 Meter. Im Vakuum ist sie für alle Farben gleich, in Stoffen wie Wasser und Glas ist Licht langsamer.",
      "level": "Ab Ende der Grundschule bis Sekundarstufe I (die Rechnung passt zur Sekundarstufe I)",
      "minutes": "30 Minuten",
      "materials": "Erster Versuch: zwei Topfdeckel, ein sicherer, freier Platz von etwa 170 m Länge, eine Karten-App zum Messen der Entfernung und ein Freund oder eine Freundin. Zweiter Versuch: eine Mikrowelle, eine breite, flache Tafel Schokolade, ein flacher Teller und eine breite Schüssel, beide mikrowellengeeignet, ein Lineal und eine erwachsene Person, die hilft.",
      "curriculum": "In England gehört die Lichtgeschwindigkeit im Fach Naturwissenschaften der KS3 (11 bis 14 Jahre) zum Thema Lichtwellen. In den USA behandelt der Standard NGSS HS-PS4-1, wie Frequenz, Wellenlänge und Geschwindigkeit von Wellen zusammenhängen.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Licht ist viel zu schnell für eine Stoppuhr. Deshalb vergleicht der erste Versuch es mit dem Schall, damit du ein Gefühl für sein Tempo bekommst, und im zweiten schätzt du die Lichtgeschwindigkeit in der Küche."
        ],
        [
          "h3",
          "1. Erst sehen, dann hören"
        ],
        [
          "ol",
          [
            "Such dir auf einem freien Platz ohne Verkehr mit einer Karten-App zwei Stellen, die etwa 170 m voneinander entfernt sind. Gut geeignet sind ein langer Sportplatz oder ein Weg im Park.",
            "An einem Ende breitet dein Freund oder deine Freundin die Arme weit aus, schlägt zwei Topfdeckel zusammen, wartet ein paar Sekunden und wiederholt das mehrmals.",
            "Vergleiche am anderen Ende den Moment, in dem du die Deckel zusammenstoßen siehst, mit dem Moment, in dem du sie hörst. Leichter zu erkennen ist es, wenn du es mit dem Handy filmst und langsam abspielst."
          ]
        ],
        [
          "p",
          "Zuerst siehst du die Deckel zusammenstoßen, und etwa eine halbe Sekunde später kommt der Schall an. Schall legt in Luft etwa 340 m pro Sekunde zurück, für 170 m braucht er also eine halbe Sekunde. Licht schafft dieselbe Strecke in weniger als einer millionstel Sekunde."
        ],
        [
          "h3",
          "2. Die Lichtgeschwindigkeit mit Schokolade schätzen"
        ],
        [
          "ol",
          [
            "Zuerst schaut eine erwachsene Person in der Bedienungsanleitung der Mikrowelle nach. Steht dort, dass das Gerät nicht ohne Drehteller laufen darf, lasst das Erwärmen weg und macht nur die Rechnung mit den 6 cm von unten.",
            "Ist es erlaubt, nimmt die erwachsene Person den Drehteller und den Rollenring heraus, stülpt eine breite mikrowellengeeignete Schüssel umgedreht über die drehende Achse in der Mitte des Bodens, sodass sie die Achse nicht berührt, und stellt den flachen Teller darauf. Wenn sich der Teller dreht, verteilen sich die Spuren gleichmäßig, und der Versuch klappt nicht.",
            "Leg die Schokolade mit der glatten Seite nach oben auf den Teller. Erwärme sie bei mittlerer Leistung 10 bis 15 Sekunden lang und sieh nach, dann immer 5 bis 10 Sekunden länger. Hör sofort auf, wenn zwei oder drei Stellen weich werden.",
            "Such dir zwei weiche Stellen aus, die nebeneinanderliegen, und miss von der Mitte der einen bis zur Mitte der anderen. Oft sind es etwa 6 cm.",
            "Such auf dem Typenschild der Mikrowelle die Frequenz. Meist sind es 2450 MHz, das heißt 2.450.000.000 Schwingungen pro Sekunde.",
            "Rechne „Abstand × 2 × Frequenz“. Bei 6 cm sind das 0,06 m × 2 × 2.450.000.000 = 294.000.000, also etwa 294.000 km pro Sekunde."
          ]
        ],
        [
          "p",
          "Die Mikrowellen im Gerät sind unsichtbar, gehören aber zur selben Familie von Wellen wie Licht und sind genauso schnell. Im Gerät überlagern sich die zurückgeworfenen Wellen, deshalb werden manche Stellen stark erhitzt und andere kaum. Zwei benachbarte heiße Stellen liegen etwa eine halbe Wellenlänge auseinander, der doppelte Abstand ergibt also die Wellenlänge. Multiplizierst du die Wellenlänge mit der Zahl der Schwingungen in einer Sekunde, erhältst du die Strecke, die in einer Sekunde zurückgelegt wird, und das ist die Geschwindigkeit."
        ],
        [
          "p",
          "Die Spuren entstehen durch Wellen, die von den Wänden in viele Richtungen zurückgeworfen werden. Deshalb können sie ungleichmäßig aussehen oder verschieden weit auseinanderliegen. Manche Geräte verwirbeln die Wellen im Inneren, statt den Teller zu drehen; bei ihnen sind die Spuren schlecht zu sehen. So kann man die Geschwindigkeit schätzen, aber nicht genau messen."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Mach den zweiten Versuch immer mit einer erwachsenen Person, und haltet euch an die Bedienungsanleitung, wenn der Drehteller laut ihr nicht herausgenommen werden darf. Schalte die Mikrowelle nie leer ein, stell nie Metall oder Alufolie hinein und öffne nie das Gehäuse. Der Teller und die geschmolzene Schokolade können heiß sein, fass sie deshalb nicht mit den Fingern an, bevor sie abgekühlt sind. Setz am Ende Rollenring und Drehteller wieder ein. Schlag beim ersten Versuch die Deckel nicht in der Nähe von Ohren zusammen, und geh dafür nicht nach draußen, wenn es blitzt oder donnert."
        ],
        [
          "h2",
          "Wie schnell ist Licht?"
        ],
        [
          "p",
          "Mit 300.000 km pro Sekunde legt Licht in einer Sekunde eine Strecke zurück, die etwa siebeneinhalb Runden um die Erde entspricht. Wenn du eine Lampe einschaltest, scheint das ganze Zimmer auf einmal hell zu werden. Im Weltall braucht aber selbst etwas so Schnelles Zeit, bis es ankommt."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-de.svg",
            "alt": "Abbildung: Drei Zeilen vergleichen, wie lange Licht bis zur Erde braucht. In der ersten Zeile, vom Mond zur Erde, etwa 380.000 km, braucht es etwa 1,3 Sekunden. In der zweiten Zeile, von der Sonne zur Erde, etwa 150 Millionen km, braucht es etwa 8 Minuten 20 Sekunden. In der dritten Zeile, von Proxima Centauri, dem nächsten Stern nach der Sonne, zur Erde, etwa 40 Billionen km, braucht es etwa 4,2 Jahre. Größen und Abstände sind nicht maßstabsgetreu.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Die Sonne, die wir sehen, ist also die Sonne von vor etwa 8 Minuten 20 Sekunden, und das Licht der Sterne hat seinen Stern vor Jahren, vor Jahrhunderten oder manchmal vor noch viel längerer Zeit verlassen. Wer weit in den Himmel schaut, schaut auch in die Vergangenheit."
        ],
        [
          "h3",
          "Ein Lichtjahr ist eine Entfernung, keine Zeit"
        ],
        [
          "p",
          "Ein <strong>Lichtjahr</strong> ist die Strecke, die Licht im Vakuum in einem Jahr zurücklegt, etwa 9,46 Billionen km. Das Wort „Jahr“ steckt zwar darin, aber es ist keine Zeiteinheit. Man benutzt es, weil Entfernungen zu Sternen in Kilometern sehr lange Zahlen ergeben."
        ],
        [
          "h3",
          "In Stoffen wird Licht langsamer"
        ],
        [
          "p",
          "In Wasser oder Glas wird Licht langsamer, und wenn es wieder in die Luft austritt, wird es wieder schneller. Weil sich seine Geschwindigkeit ändert, wird Licht, das schräg auf die Grenzfläche trifft, <a href=\"/de/learn/refraction/\">gebrochen</a>."
        ],
        [
          "table",
          [
            [
              "Wo das Licht läuft",
              "Strecke in einer Sekunde",
              "Im Vergleich zum Vakuum"
            ],
            [
              "Vakuum",
              "etwa 300.000 km",
              "am schnellsten"
            ],
            [
              "Luft",
              "etwa 300.000 km",
              "etwa 0,03 % langsamer"
            ],
            [
              "Wasser",
              "etwa 225.000 km",
              "etwa drei Viertel"
            ],
            [
              "Glas",
              "etwa 200.000 km",
              "etwa zwei Drittel"
            ],
            [
              "Diamant",
              "etwa 124.000 km",
              "etwa zwei Fünftel"
            ]
          ]
        ],
        [
          "p",
          "Im Vakuum sind rotes und blaues Licht gleich schnell. In Glas wird blaues Licht meist etwas stärker abgebremst als rotes, und deshalb wird weißes Licht, das durch ein Prisma geht, <a href=\"/de/learn/dispersion/\">in Farben zerlegt</a>."
        ],
        [
          "h2",
          "Wie hat man die Lichtgeschwindigkeit herausgefunden?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: Der dänische Astronom Ole Rømer hielt fest, wann Io, ein Mond des Jupiters, in den Schatten des Jupiters eintrat und wieder herauskam. Während sich die Erde vom Jupiter entfernte, kam Io immer später aus dem Schatten heraus als erwartet. Er erklärte das damit, dass Licht Zeit braucht, um zu uns zu kommen.",
            "<strong>1849, Fizeau</strong>: Der französische Wissenschaftler Hippolyte Fizeau schickte Licht durch die Lücken eines schnell rotierenden Zahnrads zu einem mehr als 8 km entfernten Spiegel. Er fand heraus, wie schnell sich das Rad drehen musste, damit der nächste Zahn das zurückkehrende Licht verdeckte, und berechnete daraus die Geschwindigkeit. Sein Wert war etwa 4 bis 5 % höher als der heutige.",
            "<strong>1983, ein neuer Meter</strong>: Als die Messungen äußerst genau geworden waren, legte man die Lichtgeschwindigkeit auf 299.792.458 Meter pro Sekunde fest. Seitdem ist ein Meter als die Strecke definiert, die Licht im Vakuum in 1/299.792.458 Sekunde zurücklegt."
          ]
        ],
        [
          "h2",
          "Die Lichtgeschwindigkeit im Alltag"
        ],
        [
          "ul",
          [
            "<strong>Blitz und Donner</strong>: Den Blitz siehst du fast sofort, aber der Schall braucht für jeden Kilometer etwa 3 Sekunden. Zähl die Sekunden zwischen Blitz und Donner und teile sie durch 3, dann kannst du die Entfernung in Kilometern schätzen. Wenn du den Donner hören kannst, bist du schon so nah, dass es gefährlich ist. Geh also sofort in ein Gebäude.",
            "<strong>Satellitennavigation</strong>: Ein Handy bestimmt seine Position daraus, wie lange die Funksignale mehrerer Satelliten bis zu ihm gebraucht haben. Auch Funkwellen sind mit Lichtgeschwindigkeit unterwegs, deshalb verschiebt schon ein Zeitfehler von einer millionstel Sekunde die Entfernung um etwa 300 m.",
            "<strong>Anrufe in ferne Länder</strong>: Licht in <a href=\"/de/learn/total-internal-reflection/\">Glasfasern</a> braucht für 10.000 km etwa 0,05 Sekunden. Ein Signal über einen Satelliten in etwa 36.000 km Höhe braucht allein für einmal hinauf und wieder hinunter etwa 0,24 Sekunden."
          ]
        ],
        [
          "h2",
          "Eine Szene aus dem Spiel"
        ],
        [
          "p",
          "In PRISM, dem Lichtpuzzle von A Driven, wird der Weg des Lichts sofort neu gezeichnet, wenn du ein Teil drehst. Das Spiel berechnet nicht, wie lange das Licht unterwegs ist. Echtes Licht würde ein etwa 10 cm breites Spielfeld in ungefähr einer dreimilliardstel Sekunde durchqueren, für deine Augen gibt es also keinen Unterschied. Dreh im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a> ein Teil und beobachte, wie sich auch das Licht auf weit entfernten Feldern im selben Moment ändert."
        ]
      ],
      "check": [
        {
          "q": "Wie weit kommt Licht in einer Sekunde?",
          "a": "Im Vakuum etwa 300.000 km, genau 299.792.458 Meter. Das entspricht etwa siebeneinhalb Runden um die Erde."
        },
        {
          "q": "Wie lange braucht das Sonnenlicht bis zur Erde?",
          "a": "Etwa 8 Minuten 20 Sekunden, weil die Sonne etwa 150 Millionen km entfernt ist. Die Sonne, die wir sehen, ist die Sonne von vor etwa 8 Minuten 20 Sekunden."
        },
        {
          "q": "Ist ein Lichtjahr eine Zeit oder eine Entfernung?",
          "a": "Eine Entfernung. Es ist die Strecke, die Licht im Vakuum in einem Jahr zurücklegt, etwa 9,46 Billionen km."
        },
        {
          "q": "Ist die Lichtgeschwindigkeit überall gleich?",
          "a": "Im Vakuum ist sie immer gleich, aber in Stoffen ist Licht langsamer. In Wasser hat es etwa drei Viertel seiner Geschwindigkeit im Vakuum, in Glas etwa zwei Drittel."
        }
      ],
      "differs": [
        "Im Spiel erscheinen alle Lichtwege auf dem Spielfeld auf einmal. Echtes Licht erreicht einen Ort nach dem anderen, auch wenn die Zeit dafür extrem kurz ist.",
        "Das Licht im Spiel ändert nie seine Geschwindigkeit, egal durch welches Teil es geht. Echtes Licht wird im Glas eines Prismas oder Farbfilters langsamer.",
        "Die Abbildung auf dieser Seite gibt die echten Größen und Abstände nicht wieder. Wäre der Abstand von der Erde zum Mond 1 cm lang gezeichnet, müsste die Sonne etwa 4 m und Proxima Centauri etwa 1.000 km entfernt sein.",
        "In der Physik gehört zur Geschwindigkeit eigentlich auch die Richtung. Die Zahlen auf dieser Seite sagen nur, wie schnell das Licht ist, nicht, in welche Richtung es läuft."
      ]
    },
    'vi': {
      "title": "Tốc độ ánh sáng",
      "seoTitle": "Tốc độ ánh sáng: nhanh đến mức nào và cách ước lượng bằng sô cô la | PRISM",
      "subtitle": "Thí nghiệm với nắp nồi và sô cô la · kiến thức khoa học",
      "desc": "Trong chân không, mỗi giây ánh sáng đi được khoảng 300.000 km. Hãy so sánh với âm thanh, tự ước lượng bằng lò vi sóng và sô cô la, rồi tìm hiểu ánh sáng từ Mặt Trăng và Mặt Trời mất bao lâu để tới Trái Đất, năm ánh sáng là gì và vì sao ánh sáng chậm lại trong nước.",
      "definition": "Tốc độ ánh sáng là quãng đường ánh sáng đi được trong một giây: khoảng 300.000 km trong chân không, chính xác là 299.792.458 mét. Trong chân không, tốc độ này như nhau với mọi màu, còn trong các chất như nước và thủy tinh, ánh sáng đi chậm hơn.",
      "level": "Từ các lớp cuối tiểu học đến THCS (phần tính toán hợp với THCS)",
      "minutes": "30 phút",
      "materials": "Thí nghiệm thứ nhất: hai chiếc nắp nồi, một chỗ trống an toàn dài khoảng 170 m, ứng dụng bản đồ để đo khoảng cách và một người bạn. Thí nghiệm thứ hai: lò vi sóng, một thanh sô cô la to và dẹt, một chiếc đĩa phẳng và một chiếc bát rộng đều dùng được trong lò vi sóng, thước kẻ và một người lớn giúp đỡ.",
      "curriculum": "Ở Anh (England), tốc độ ánh sáng thuộc chủ đề sóng ánh sáng trong môn khoa học KS3 (11 đến 14 tuổi). Ở Mỹ, chuẩn NGSS HS-PS4-1 nói về mối liên hệ giữa tần số, bước sóng và tốc độ của sóng.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Ánh sáng quá nhanh nên không thể đo bằng đồng hồ bấm giây. Vì vậy, thí nghiệm thứ nhất so sánh ánh sáng với âm thanh để bạn cảm nhận được nó nhanh đến mức nào, còn thí nghiệm thứ hai ước lượng tốc độ ánh sáng ngay trong bếp."
        ],
        [
          "h3",
          "1. Thấy trước, nghe sau"
        ],
        [
          "ol",
          [
            "Ở một chỗ trống không có xe cộ, dùng ứng dụng bản đồ chọn hai điểm cách nhau khoảng 170 m. Một sân thể thao dài hoặc lối đi trong công viên là phù hợp.",
            "Ở một đầu, bạn của bạn dang rộng hai tay rồi đập hai chiếc nắp nồi vào nhau, chờ vài giây và làm lại nhiều lần.",
            "Từ đầu bên kia, hãy so sánh lúc bạn thấy hai chiếc nắp chạm nhau với lúc bạn nghe thấy tiếng. Nếu quay bằng điện thoại rồi phát lại thật chậm thì sẽ dễ nhận ra hơn."
          ]
        ],
        [
          "p",
          "Bạn thấy hai chiếc nắp chạm nhau trước, rồi khoảng nửa giây sau âm thanh mới tới. Trong không khí, âm thanh đi được khoảng 340 m mỗi giây, nên cần nửa giây để đi 170 m. Ánh sáng đi hết quãng đường đó trong chưa đến một phần triệu giây."
        ],
        [
          "h3",
          "2. Ước lượng tốc độ ánh sáng bằng sô cô la"
        ],
        [
          "ol",
          [
            "Trước hết, người lớn xem sách hướng dẫn của lò vi sóng. Nếu sách ghi không được chạy lò khi thiếu đĩa xoay, hãy bỏ qua phần làm nóng và chỉ làm phép tính với 6 cm ở bên dưới.",
            "Nếu được phép, người lớn lấy đĩa xoay và vòng xoay bên dưới ra, úp ngược một chiếc bát rộng dùng được trong lò vi sóng lên trục quay ở giữa đáy lò sao cho bát không chạm vào trục, rồi đặt chiếc đĩa phẳng lên trên. Nếu đĩa quay, các vết nóng sẽ trải đều ra và thí nghiệm không thành công.",
            "Đặt thanh sô cô la lên đĩa, mặt phẳng hướng lên trên. Làm nóng ở mức công suất trung bình trong 10 đến 15 giây rồi kiểm tra, sau đó mỗi lần thêm 5 đến 10 giây. Dừng ngay khi có hai hoặc ba chỗ bắt đầu mềm.",
            "Chọn hai chỗ mềm nằm cạnh nhau và đo từ tâm chỗ này đến tâm chỗ kia. Kết quả thường là khoảng 6 cm.",
            "Tìm tần số ghi trên nhãn của lò. Thường là 2450 MHz, nghĩa là 2.450.000.000 lần mỗi giây.",
            "Tính “khoảng cách × 2 × tần số”. Với 6 cm, ta có 0,06 m × 2 × 2.450.000.000 = 294.000.000, tức là khoảng 294.000 km mỗi giây."
          ]
        ],
        [
          "p",
          "Vi sóng trong lò không nhìn thấy được, nhưng chúng cùng một họ sóng với ánh sáng và truyền đi với cùng tốc độ. Bên trong lò, các sóng dội lại chồng lên nhau, nên có chỗ nóng lên rất mạnh và có chỗ hầu như không nóng. Hai chỗ nóng cạnh nhau cách nhau khoảng nửa bước sóng, nên nhân khoảng cách với 2 thì được bước sóng. Nhân bước sóng với số lần dao động trong một giây, ta được quãng đường đi trong một giây, và đó chính là tốc độ."
        ],
        [
          "p",
          "Các vết nóng do những sóng dội từ thành lò theo nhiều hướng cùng tạo ra, nên chúng có thể méo mó hoặc cách nhau không đều. Một số lò khuấy sóng ở bên trong chứ không quay đĩa, và với loại lò này các vết khó hiện rõ. Đây là cách để ước lượng tốc độ, không phải để đo chính xác."
        ],
        [
          "note",
          "<strong>An toàn</strong>: luôn làm thí nghiệm thứ hai cùng với người lớn, và làm theo sách hướng dẫn nếu sách ghi không được tháo đĩa xoay. Không bao giờ bật lò khi bên trong trống, không cho kim loại hay giấy bạc vào lò và không tháo vỏ lò. Đĩa và sô cô la đã chảy có thể nóng, nên đừng chạm tay vào cho đến khi chúng nguội. Làm xong, hãy lắp vòng xoay và đĩa xoay lại như cũ. Ở thí nghiệm thứ nhất, không đập nắp nồi gần tai của bất kỳ ai, và không ra ngoài làm thí nghiệm khi có sấm sét."
        ],
        [
          "h2",
          "Ánh sáng nhanh đến mức nào?"
        ],
        [
          "p",
          "Với 300.000 km mỗi giây, trong một giây ánh sáng đi được quãng đường bằng khoảng bảy vòng rưỡi quanh Trái Đất. Khi bạn bật đèn, cả căn phòng dường như sáng lên cùng một lúc. Thế nhưng trong vũ trụ, ngay cả thứ nhanh như vậy cũng cần thời gian để tới nơi."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-vi.svg",
            "alt": "Hình vẽ: Ba hàng so sánh thời gian ánh sáng đi tới Trái Đất. Ở hàng thứ nhất, từ Mặt Trăng đến Trái Đất, khoảng 380.000 km, ánh sáng mất khoảng 1,3 giây. Ở hàng thứ hai, từ Mặt Trời đến Trái Đất, khoảng 150 triệu km, ánh sáng mất khoảng 8 phút 20 giây. Ở hàng thứ ba, từ Proxima Centauri, ngôi sao gần nhất sau Mặt Trời, đến Trái Đất, khoảng 40 nghìn tỉ km, ánh sáng mất khoảng 4,2 năm. Kích thước và khoảng cách không đúng tỉ lệ thật.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Vì vậy, Mặt Trời mà ta nhìn thấy là Mặt Trời của khoảng 8 phút 20 giây trước, còn ánh sao đã rời ngôi sao của nó từ nhiều năm, nhiều thế kỷ hoặc đôi khi còn lâu hơn thế rất nhiều. Nhìn xa vào bầu trời cũng là nhìn về quá khứ."
        ],
        [
          "h3",
          "Năm ánh sáng là khoảng cách, không phải thời gian"
        ],
        [
          "p",
          "<strong>Năm ánh sáng</strong> là quãng đường ánh sáng đi được trong chân không trong một năm, khoảng 9,46 nghìn tỉ km. Tên gọi có chữ “năm”, nhưng đây không phải là đơn vị thời gian. Ta dùng đơn vị này vì khoảng cách đến các ngôi sao tính bằng kilômét là những con số rất dài."
        ],
        [
          "h3",
          "Ánh sáng chậm lại trong các chất"
        ],
        [
          "p",
          "Ánh sáng chậm lại trong nước hoặc thủy tinh, rồi nhanh trở lại khi ra ngoài không khí. Vì tốc độ thay đổi nên ánh sáng tới mặt phân cách theo hướng xiên sẽ <a href=\"/vi/learn/refraction/\">bị lệch hướng</a>."
        ],
        [
          "table",
          [
            [
              "Nơi ánh sáng đi qua",
              "Quãng đường trong một giây",
              "So với chân không"
            ],
            [
              "Chân không",
              "khoảng 300.000 km",
              "nhanh nhất"
            ],
            [
              "Không khí",
              "khoảng 300.000 km",
              "chậm hơn khoảng 0,03%"
            ],
            [
              "Nước",
              "khoảng 225.000 km",
              "khoảng ba phần tư"
            ],
            [
              "Thủy tinh",
              "khoảng 200.000 km",
              "khoảng hai phần ba"
            ],
            [
              "Kim cương",
              "khoảng 124.000 km",
              "khoảng hai phần năm"
            ]
          ]
        ],
        [
          "p",
          "Trong chân không, ánh sáng đỏ và ánh sáng xanh lam nhanh như nhau. Trong thủy tinh, ánh sáng xanh lam thường chậm lại nhiều hơn ánh sáng đỏ một chút, và vì thế ánh sáng trắng đi qua lăng kính <a href=\"/vi/learn/dispersion/\">tách thành nhiều màu</a>."
        ],
        [
          "h2",
          "Người ta đã tìm ra tốc độ ánh sáng bằng cách nào?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: nhà thiên văn học Đan Mạch Ole Rømer theo dõi những thời điểm Io, một vệ tinh của Sao Mộc, đi vào bóng của Sao Mộc rồi lại ra khỏi đó. Trong khi Trái Đất đi ra xa Sao Mộc, Io ra khỏi bóng ngày càng muộn hơn so với dự tính. Ông giải thích rằng ánh sáng cần thời gian để tới chỗ chúng ta.",
            "<strong>1849, Fizeau</strong>: nhà khoa học Pháp Hippolyte Fizeau chiếu ánh sáng qua các khe của một bánh răng quay nhanh tới một chiếc gương ở cách hơn 8 km. Ông tìm xem bánh răng phải quay nhanh đến mức nào để ánh sáng quay về bị chiếc răng kế tiếp chặn lại, rồi từ đó tính ra tốc độ. Kết quả của ông cao hơn giá trị ngày nay khoảng 4 đến 5%.",
            "<strong>1983, định nghĩa mới của mét</strong>: khi các phép đo đã trở nên cực kỳ chính xác, tốc độ ánh sáng được ấn định là 299.792.458 mét mỗi giây. Từ đó, một mét được định nghĩa là quãng đường ánh sáng đi được trong chân không trong 1/299.792.458 giây."
          ]
        ],
        [
          "h2",
          "Tốc độ ánh sáng trong đời sống"
        ],
        [
          "ul",
          [
            "<strong>Chớp và sấm</strong>: bạn thấy tia chớp gần như ngay lập tức, nhưng tiếng sấm cần khoảng 3 giây cho mỗi kilômét. Hãy đếm số giây từ lúc thấy chớp đến lúc nghe tiếng sấm rồi chia cho 3 để ước lượng khoảng cách tính bằng kilômét. Nếu nghe được tiếng sấm thì bạn đã ở đủ gần để gặp nguy hiểm, vì vậy hãy vào trong nhà ngay.",
            "<strong>Định vị vệ tinh</strong>: điện thoại tìm ra vị trí của mình dựa vào thời gian tín hiệu vô tuyến từ nhiều vệ tinh đi tới nó. Sóng vô tuyến cũng truyền với tốc độ ánh sáng, nên chỉ cần sai một phần triệu giây là khoảng cách đã lệch khoảng 300 m.",
            "<strong>Gọi điện đến những nước xa xôi</strong>: ánh sáng trong <a href=\"/vi/learn/total-internal-reflection/\">sợi quang làm bằng thủy tinh</a> mất khoảng 0,05 giây để đi 10.000 km. Tín hiệu truyền qua một vệ tinh ở độ cao khoảng 36.000 km mất khoảng 0,24 giây chỉ để đi lên rồi đi xuống một lần."
          ]
        ],
        [
          "h2",
          "Một cảnh trong trò chơi"
        ],
        [
          "p",
          "Trong PRISM, trò chơi giải đố ánh sáng của A Driven, đường đi của ánh sáng được vẽ lại ngay khi bạn xoay một mảnh. Trò chơi không tính ánh sáng mất bao lâu để truyền đi. Ánh sáng thật đi ngang một bàn chơi rộng khoảng 10 cm chỉ mất chừng 1 giây chia cho 3 tỉ, nên mắt bạn không thấy khác biệt gì. Hãy xoay một mảnh trong <a href=\"/vi/daily/\">câu đố ánh sáng mỗi ngày</a> và quan sát xem ánh sáng ở cả những ô phía xa cũng thay đổi cùng lúc như thế nào."
        ]
      ],
      "check": [
        {
          "q": "Trong một giây ánh sáng đi được bao xa?",
          "a": "Khoảng 300.000 km trong chân không, chính xác là 299.792.458 mét. Quãng đường đó bằng khoảng bảy vòng rưỡi quanh Trái Đất."
        },
        {
          "q": "Ánh sáng Mặt Trời mất bao lâu để tới Trái Đất?",
          "a": "Khoảng 8 phút 20 giây, vì Mặt Trời ở cách chúng ta khoảng 150 triệu km. Mặt Trời mà ta nhìn thấy là Mặt Trời của khoảng 8 phút 20 giây trước."
        },
        {
          "q": "Năm ánh sáng là thời gian hay khoảng cách?",
          "a": "Là khoảng cách. Đó là quãng đường ánh sáng đi được trong chân không trong một năm, khoảng 9,46 nghìn tỉ km."
        },
        {
          "q": "Tốc độ ánh sáng có như nhau ở mọi nơi không?",
          "a": "Trong chân không thì luôn như nhau, nhưng trong các chất, ánh sáng đi chậm hơn. Trong nước, tốc độ của nó bằng khoảng ba phần tư tốc độ trong chân không, còn trong thủy tinh thì khoảng hai phần ba."
        }
      ],
      "differs": [
        "Trong trò chơi, mọi đường đi của ánh sáng trên bàn chơi hiện ra cùng một lúc. Ánh sáng thật tới lần lượt từng nơi, dù thời gian ấy cực kỳ ngắn.",
        "Ánh sáng trong trò chơi không bao giờ đổi tốc độ, dù đi qua mảnh nào. Ánh sáng thật chậm lại trong thủy tinh của lăng kính hoặc kính lọc màu.",
        "Hình vẽ trong trang này không theo đúng kích thước và khoảng cách thật. Nếu khoảng cách từ Trái Đất đến Mặt Trăng được vẽ là 1 cm thì Mặt Trời phải ở cách khoảng 4 m và Proxima Centauri phải ở cách khoảng 1.000 km.",
        "Trong vật lí, tốc độ chỉ cho biết một vật chuyển động nhanh đến mức nào, còn vận tốc bao gồm cả hướng. Các con số trong trang này đều là tốc độ."
      ]
    },
    'tr': {
      "title": "Işık hızı",
      "seoTitle": "Işık hızı: ışık ne kadar hızlıdır ve çikolatayla nasıl tahmin edilir? | PRISM",
      "subtitle": "Tencere kapağı ve çikolatayla deneyler · fen kavramı",
      "desc": "Işık boşlukta her saniye yaklaşık 300.000 km yol alır. Onu sesle karşılaştır, mikrodalga fırın ve çikolatayla hızını tahmin et; Ay ve Güneş ışığının bize ne kadar sürede ulaştığını, ışık yılının ne olduğunu ve ışığın suda neden yavaşladığını öğren.",
      "definition": "Işık hızı, ışığın bir saniyede aldığı yoldur: boşlukta yaklaşık 300.000 km, tam olarak 299.792.458 metre. Boşlukta bütün renkler için aynıdır; su ve cam gibi maddelerin içinde ise ışık daha yavaş ilerler.",
      "level": "İlkokul üst sınıflardan ortaokula kadar (hesaplama ortaokula uygundur)",
      "minutes": "30 dakika",
      "materials": "Birinci deney: iki tencere kapağı, yaklaşık 170 m uzunluğunda güvenli ve açık bir alan, uzaklığı ölçmek için bir harita uygulaması ve bir arkadaş. İkinci deney: mikrodalga fırın, geniş ve yassı bir tablet çikolata, ikisi de mikrodalgaya uygun düz bir tabak ve geniş bir kâse, cetvel ve yardım edecek bir yetişkin.",
      "curriculum": "İngiltere’de (England) ışık hızı, KS3 fen dersinin (11-14 yaş) ışık dalgaları konusunda yer alır. ABD’de NGSS HS-PS4-1 standardı, dalgaların frekansı, dalga boyu ve hızı arasındaki ilişkiyi ele alır.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "Işık, kronometreyle ölçülemeyecek kadar hızlıdır. Bu yüzden birinci deneyde ışığı sesle karşılaştırıp ne kadar hızlı olduğunu hissedecek, ikinci deneyde ise ışık hızını mutfakta tahmin edeceksin."
        ],
        [
          "h3",
          "1. Önce gör, sonra duy"
        ],
        [
          "ol",
          [
            "Araç geçmeyen açık bir yerde, harita uygulamasıyla aralarında yaklaşık 170 m olan iki nokta seç. Uzun bir spor sahası ya da parktaki bir yürüyüş yolu uygundur.",
            "Bir uçta arkadaşın kollarını iki yana iyice açıp iki tencere kapağını birbirine vursun, birkaç saniye beklesin ve bunu birkaç kez tekrarlasın.",
            "Öteki uçtan, kapakların çarpıştığını gördüğün an ile sesini duyduğun anı karşılaştır. Telefonla çekip ağır çekimde izlersen farkı daha kolay görürsün."
          ]
        ],
        [
          "p",
          "Önce kapakların çarpıştığını görürsün, ses ise yaklaşık yarım saniye sonra gelir. Ses havada saniyede yaklaşık 340 m yol alır, yani 170 m için yarım saniye gerekir. Işık aynı yolu saniyenin milyonda birinden daha kısa sürede alır."
        ],
        [
          "h3",
          "2. Işık hızını çikolatayla tahmin et"
        ],
        [
          "ol",
          [
            "Önce bir yetişkin mikrodalga fırının kullanım kılavuzuna baksın. Kılavuzda fırının döner tabla olmadan çalıştırılmaması gerektiği yazıyorsa ısıtmayı atla ve yalnızca aşağıdaki 6 cm ile hesabı yap.",
            "İzin veriliyorsa yetişkin, döner tablayı ve altındaki döner halkayı çıkarsın, mikrodalgaya uygun geniş bir kâseyi tabanın ortasındaki dönen milin üstüne, mile değmeyecek şekilde ters kapatsın ve düz tabağı onun üzerine koysun. Tabak dönerse izler her yere eşit dağılır ve deney işe yaramaz.",
            "Çikolatayı düz yüzü yukarı gelecek şekilde tabağa koy. Orta güçte 10-15 saniye ısıtıp kontrol et, sonra her seferinde 5-10 saniye daha ekle. İki ya da üç nokta yumuşamaya başlar başlamaz dur.",
            "Yan yana iki yumuşak nokta seç ve birinin ortasından ötekinin ortasına kadar olan uzaklığı ölç. Çoğu zaman yaklaşık 6 cm çıkar.",
            "Fırının etiketinde frekansı bul. Genellikle 2450 MHz’dir; bu, saniyede 2.450.000.000 kez demektir.",
            "“Uzaklık × 2 × frekans” işlemini yap. 6 cm için 0,06 m × 2 × 2.450.000.000 = 294.000.000, yani saniyede yaklaşık 294.000 km bulunur."
          ]
        ],
        [
          "p",
          "Fırındaki mikrodalgalar gözle görülmez, ama ışıkla aynı dalga ailesindendir ve aynı hızla ilerler. Fırının içinde geri yansıyan dalgalar üst üste biner; bu yüzden bazı yerler çok ısınır, bazıları ise neredeyse hiç ısınmaz. Yan yana iki sıcak nokta arasında yaklaşık yarım dalga boyu vardır, bu yüzden uzaklığın iki katı dalga boyunu verir. Dalga boyunu bir saniyedeki titreşim sayısıyla çarparsan bir saniyede alınan yolu, yani hızı bulursun."
        ],
        [
          "p",
          "İzleri, duvarlardan birçok yöne yansıyan dalgalar birlikte oluşturur; bu yüzden izler düzensiz olabilir ya da aralıkları farklı çıkabilir. Bazı fırınlar tabağı döndürmek yerine içerideki dalgaları karıştırır ve bunlarda izler pek belli olmaz. Bu, hızı tam olarak ölçmenin değil, tahmin etmenin bir yoludur."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: ikinci deneyi her zaman bir yetişkinle birlikte yap ve kılavuzda döner tablanın çıkarılmaması gerektiği yazıyorsa buna uy. Fırını asla boş çalıştırma, içine asla metal ya da folyo koyma ve dış kasasını asla açma. Tabak ve erimiş çikolata sıcak olabilir, bu yüzden soğuyana kadar onlara parmaklarınla dokunma. İşin bitince döner halkayı ve döner tablayı yerine tak. Birinci deneyde kapakları kimsenin kulağının yakınında birbirine vurma ve gök gürlerken ya da şimşek çakarken bu deney için dışarı çıkma."
        ],
        [
          "h2",
          "Işık ne kadar hızlı?"
        ],
        [
          "p",
          "Saniyede 300.000 km hızla ilerleyen ışık, bir saniyede Dünya’nın çevresinde yaklaşık yedi buçuk tura eşit bir yol alır. Lambayı açtığında bütün oda bir anda aydınlanıyor gibi görünür. Ama uzayda bu kadar hızlı bir şeyin bile ulaşması zaman alır."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-tr.svg",
            "alt": "Çizim: Üç satır, ışığın Dünya’ya ne kadar sürede ulaştığını karşılaştırıyor. Birinci satırda, Ay’dan Dünya’ya yaklaşık 380.000 km’lik yol yaklaşık 1,3 saniye sürüyor. İkinci satırda, Güneş’ten Dünya’ya yaklaşık 150 milyon km’lik yol yaklaşık 8 dakika 20 saniye sürüyor. Üçüncü satırda, Güneş’ten sonraki en yakın yıldız olan Proxima Centauri’den Dünya’ya yaklaşık 40 trilyon km’lik yol yaklaşık 4,2 yıl sürüyor. Büyüklükler ve uzaklıklar gerçek ölçekte değildir.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Yani gördüğümüz Güneş, yaklaşık 8 dakika 20 saniye önceki Güneş’tir; yıldızların ışığı ise yıldızından yıllar, yüzyıllar, bazen de çok daha uzun zaman önce ayrılmıştır. Gökyüzünde uzağa bakmak, aynı zamanda geçmişe bakmaktır."
        ],
        [
          "h3",
          "Işık yılı zaman değil, uzaklıktır"
        ],
        [
          "p",
          "<strong>Işık yılı</strong>, ışığın boşlukta bir yılda aldığı yoldur ve yaklaşık 9,46 trilyon km’dir. Adında “yıl” sözcüğü geçer, ama bir zaman birimi değildir. Yıldızlara olan uzaklıklar kilometreyle yazılınca çok uzun sayılar çıktığı için bu birim kullanılır."
        ],
        [
          "h3",
          "Işık maddelerin içinde yavaşlar"
        ],
        [
          "p",
          "Işık suda ya da camda yavaşlar, yeniden havaya çıkınca tekrar hızlanır. Hızı değiştiği için sınıra eğik gelen ışık <a href=\"/tr/learn/refraction/\">kırılır</a>."
        ],
        [
          "table",
          [
            [
              "Işığın ilerlediği yer",
              "Bir saniyede aldığı yol",
              "Boşlukla karşılaştırınca"
            ],
            [
              "Boşluk",
              "yaklaşık 300.000 km",
              "en hızlısı"
            ],
            [
              "Hava",
              "yaklaşık 300.000 km",
              "yaklaşık %0,03 daha yavaş"
            ],
            [
              "Su",
              "yaklaşık 225.000 km",
              "yaklaşık dörtte üçü"
            ],
            [
              "Cam",
              "yaklaşık 200.000 km",
              "yaklaşık üçte ikisi"
            ],
            [
              "Elmas",
              "yaklaşık 124.000 km",
              "yaklaşık beşte ikisi"
            ]
          ]
        ],
        [
          "p",
          "Boşlukta kırmızı ışık da mavi ışık da aynı hızdadır. Camda mavi ışık genellikle kırmızı ışıktan biraz daha fazla yavaşlar; prizmadan geçen beyaz ışığın <a href=\"/tr/learn/dispersion/\">renklere ayrılması</a> da bundandır."
        ],
        [
          "h2",
          "Işık hızı nasıl bulundu?"
        ],
        [
          "ul",
          [
            "<strong>1676, Rømer</strong>: Danimarkalı gök bilimci Ole Rømer, Jüpiter’in uydusu Io’nun Jüpiter’in gölgesine girdiği ve gölgeden çıktığı anları izledi. Dünya Jüpiter’den uzaklaşırken Io gölgeden beklenenden gitgide daha geç çıkıyordu. Rømer bunu, ışığın bize ulaşmasının zaman almasıyla açıkladı.",
            "<strong>1849, Fizeau</strong>: Fransız bilim insanı Hippolyte Fizeau, hızla dönen bir dişli çarkın aralıklarından geçirdiği ışığı 8 km’den daha uzaktaki bir aynaya gönderdi. Geri dönen ışığın bir sonraki dişe takılması için çarkın ne kadar hızlı dönmesi gerektiğini buldu ve ışığın hızını hesapladı. Bulduğu değer bugünkünden yaklaşık %4-5 daha büyüktü.",
            "<strong>1983, metrenin yeni tanımı</strong>: ölçümler son derece kesinleşince ışık hızı saniyede 299.792.458 metre olarak sabitlendi. O zamandan beri bir metre, ışığın boşlukta saniyenin 1/299.792.458’i kadar sürede aldığı yol olarak tanımlanır."
          ]
        ],
        [
          "h2",
          "Günlük yaşamda ışık hızı"
        ],
        [
          "ul",
          [
            "<strong>Şimşek ve gök gürültüsü</strong>: şimşeği neredeyse anında görürsün, ama sesinin her kilometreyi aşması yaklaşık 3 saniye sürer. Şimşek ile gök gürültüsü arasındaki saniyeleri say ve 3’e böl; böylece uzaklığı kilometre olarak tahmin edebilirsin. Gök gürültüsünü duyabiliyorsan tehlikede olacak kadar yakınsın demektir, bu yüzden hemen bir binaya gir.",
            "<strong>Uydu navigasyonu</strong>: telefon, birkaç uydudan gelen radyo sinyallerinin ne kadar sürede ulaştığına bakarak yerini bulur. Radyo dalgaları da ışık hızıyla ilerler; bu yüzden saniyenin yalnızca milyonda biri kadar bir zaman hatası, uzaklığı yaklaşık 300 m şaşırtır.",
            "<strong>Uzak ülkelerle telefon görüşmesi</strong>: <a href=\"/tr/learn/total-internal-reflection/\">camdan yapılmış optik liflerin</a> içindeki ışık 10.000 km’yi yaklaşık 0,05 saniyede alır. Yaklaşık 36.000 km yükseklikteki bir uydu üzerinden giden sinyalin yalnızca bir kez çıkıp inmesi yaklaşık 0,24 saniye sürer."
          ]
        ],
        [
          "h2",
          "Oyundan bir sahne"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’de bir parçayı döndürdüğünde ışığın yolu hemen yeniden çizilir. Oyun, ışığın ne kadar sürede ilerlediğini hesaplamaz. Gerçek ışık, yaklaşık 10 cm genişliğindeki bir tahtayı saniyenin yaklaşık üç milyarda biri kadar sürede geçer; yani gözlerin için hiçbir fark yoktur. <a href=\"/tr/daily/\">Günün bulmacasında</a> bir parçayı döndür ve uzaktaki karelerde bile ışığın aynı anda nasıl değiştiğini izle."
        ]
      ],
      "check": [
        {
          "q": "Işık bir saniyede ne kadar yol alır?",
          "a": "Boşlukta yaklaşık 300.000 km, tam olarak 299.792.458 metre. Bu, Dünya’nın çevresinde yaklaşık yedi buçuk tura eşittir."
        },
        {
          "q": "Güneş ışığı Dünya’ya ne kadar sürede ulaşır?",
          "a": "Yaklaşık 8 dakika 20 saniyede, çünkü Güneş yaklaşık 150 milyon km uzaktadır. Gördüğümüz Güneş, yaklaşık 8 dakika 20 saniye önceki Güneş’tir."
        },
        {
          "q": "Işık yılı zaman mıdır, uzaklık mı?",
          "a": "Uzaklıktır. Işığın boşlukta bir yılda aldığı yoldur ve yaklaşık 9,46 trilyon km’dir."
        },
        {
          "q": "Işık hızı her yerde aynı mıdır?",
          "a": "Boşlukta her zaman aynıdır, ama maddelerin içinde ışık daha yavaştır. Suda, boşluktaki hızının yaklaşık dörtte üçüyle, camda ise yaklaşık üçte ikisiyle ilerler."
        }
      ],
      "differs": [
        "Oyunda tahtadaki bütün ışık yolları aynı anda görünür. Gerçek ışık, çok kısa sürse de yerlere sırayla ulaşır.",
        "Oyundaki ışık, hangi parçadan geçerse geçsin hızını hiç değiştirmez. Gerçek ışık, bir prizmanın ya da renk filtresinin camında yavaşlar.",
        "Bu sayfadaki çizim gerçek büyüklükleri ve uzaklıkları yansıtmaz. Dünya ile Ay arasındaki uzaklık 1 cm çizilseydi Güneş’in yaklaşık 4 m, Proxima Centauri’nin ise yaklaşık 1.000 km uzakta olması gerekirdi.",
        "Fizikte sürat yalnızca bir şeyin ne kadar hızlı hareket ettiğini söyler, hız ise yönü de içerir. Yaygın kullanıma uyarak “ışık hızı” dedik, ama bu sayfadaki sayıların hepsi sürattir."
      ]
    },
    'ru': {
      "title": "Скорость света",
      "seoTitle": "Скорость света: насколько он быстрый и как оценить её с помощью шоколада | PRISM",
      "subtitle": "Опыты с крышками от кастрюль и шоколадом · понятие из школьной программы",
      "desc": "В вакууме свет проходит около 300 000 км за секунду. Сравните его со звуком, оцените его скорость с помощью микроволновки и шоколада и узнайте, сколько времени идёт к нам свет Луны и Солнца, что такое световой год и почему в воде свет замедляется.",
      "definition": "Скорость света – это расстояние, которое свет проходит за одну секунду: в вакууме около 300 000 км, а точно 299 792 458 метров. В вакууме она одинакова для всех цветов, а в веществах, таких как вода и стекло, свет идёт медленнее.",
      "level": "старшие классы начальной школы и основная школа (расчёт – для основной школы)",
      "minutes": "30 минут",
      "materials": "Первый опыт: две крышки от кастрюль, безопасное открытое место длиной около 170 м, приложение с картой, чтобы измерить расстояние, и друг. Второй опыт: микроволновая печь, широкая плоская плитка шоколада, плоская тарелка и широкая миска, обе пригодные для микроволновки, линейка и взрослый, который поможет.",
      "curriculum": "В Англии (England) скорость света входит в тему о световых волнах в курсе естественных наук KS3 (11–14 лет). В США стандарт NGSS HS-PS4-1 рассматривает, как связаны частота, длина волны и скорость волн.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Свет слишком быстрый, чтобы измерить его скорость секундомером. Поэтому в первом опыте мы сравним его со звуком и почувствуем, насколько он быстрый, а во втором оценим скорость света прямо на кухне."
        ],
        [
          "h3",
          "1. Сначала видно, потом слышно"
        ],
        [
          "ol",
          [
            "На открытом месте, где не ездят машины, с помощью приложения с картой выберите две точки на расстоянии около 170 м друг от друга. Подойдёт длинная спортивная площадка или дорожка в парке.",
            "На одном конце друг широко разводит руки и ударяет крышками друг о друга, ждёт несколько секунд и повторяет это несколько раз.",
            "На другом конце сравните момент, когда вы видите удар крышек, с моментом, когда вы его слышите. Заметить разницу легче, если снять опыт на телефон и посмотреть запись в замедленном виде."
          ]
        ],
        [
          "p",
          "Сначала вы видите, как крышки ударяются, а звук приходит примерно через полсекунды. В воздухе звук проходит около 340 м за секунду, поэтому на 170 м ему нужно полсекунды. Свет проходит то же расстояние меньше чем за одну миллионную долю секунды."
        ],
        [
          "h3",
          "2. Оцениваем скорость света с помощью шоколада"
        ],
        [
          "ol",
          [
            "Сначала взрослый проверяет инструкцию к микроволновой печи. Если в ней сказано, что печь нельзя включать без вращающейся тарелки, пропустите нагревание и сделайте только расчёт с 6 см, приведёнными ниже.",
            "Если это разрешено, взрослый вынимает вращающуюся тарелку и кольцо с роликами, накрывает вращающийся вал в середине дна перевёрнутой широкой миской, пригодной для микроволновки, так, чтобы она не касалась вала, и ставит сверху плоскую тарелку. Если тарелка вращается, следы распределяются равномерно и опыт не получается.",
            "Положите шоколад на тарелку гладкой стороной вверх. Нагревайте на средней мощности 10–15 секунд и проверьте, затем добавляйте по 5–10 секунд. Остановитесь сразу, как только два-три места начнут размягчаться.",
            "Выберите два соседних размягчённых места и измерьте расстояние от середины одного до середины другого. Часто получается около 6 см.",
            "Найдите частоту на этикетке печи. Обычно это 2450 МГц, то есть 2 450 000 000 колебаний в секунду.",
            "Вычислите «расстояние × 2 × частота». Для 6 см получится 0,06 м × 2 × 2 450 000 000 = 294 000 000, то есть около 294 000 км в секунду."
          ]
        ],
        [
          "p",
          "Микроволны в печи невидимы, но они относятся к тому же семейству волн, что и свет, и распространяются с той же скоростью. Внутри печи отражённые волны накладываются друг на друга, поэтому одни места нагреваются сильно, а другие почти не нагреваются. Расстояние между двумя соседними горячими местами равно примерно половине длины волны, поэтому, умножив его на 2, мы получаем длину волны. Если умножить длину волны на число колебаний за секунду, получится расстояние, пройденное за секунду, а это и есть скорость."
        ],
        [
          "p",
          "Следы создают вместе волны, которые отражаются от стенок в разные стороны, поэтому следы могут быть неровными, а расстояния между ними – разными. Некоторые печи не вращают тарелку, а перемешивают волны внутри, и в них следы видны плохо. Так можно оценить скорость, но не измерить её точно."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: второй опыт всегда проводите вместе со взрослым и следуйте инструкции, если в ней сказано не снимать вращающуюся тарелку. Никогда не включайте пустую печь, не кладите в неё металл или фольгу и не вскрывайте её корпус. Тарелка и растаявший шоколад могут быть горячими, поэтому не трогайте их пальцами, пока они не остынут. Закончив, верните на место кольцо и вращающуюся тарелку. В первом опыте не ударяйте крышками рядом с чьими-либо ушами и не выходите ради него на улицу во время грозы."
        ],
        [
          "h2",
          "Насколько быстрый свет?"
        ],
        [
          "p",
          "При скорости 300 000 км в секунду свет за одну секунду проходит расстояние, равное примерно семи с половиной оборотам вокруг Земли. Когда вы включаете лампу, кажется, что вся комната освещается сразу. Но в космосе даже такому быстрому свету нужно время, чтобы дойти."
        ],
        [
          "img",
          {
            "src": "/img/learn/speed-of-light-ru.svg",
            "alt": "Рисунок: три строки сравнивают, сколько времени свет идёт до Земли. В первой строке, от Луны до Земли, около 380 000 км, свет идёт около 1,3 секунды. Во второй строке, от Солнца до Земли, около 150 млн км, свет идёт около 8 минут 20 секунд. В третьей строке, от Проксимы Центавра, ближайшей после Солнца звезды, до Земли, около 40 трлн км, свет идёт около 4,2 года. Размеры и расстояния показаны не в масштабе.",
            "w": 640,
            "h": 400
          }
        ],
        [
          "p",
          "Поэтому Солнце, которое мы видим, – это Солнце, каким оно было около 8 минут 20 секунд назад, а свет звёзд покинул их годы, века, а иногда и гораздо больше времени назад. Смотреть далеко в небо – значит смотреть и в прошлое."
        ],
        [
          "h3",
          "Световой год – это расстояние, а не время"
        ],
        [
          "p",
          "<strong>Световой год</strong> – это расстояние, которое свет проходит в вакууме за один год, около 9,46 трлн км (триллиона километров). В названии есть слово «год», но это не единица времени. Им пользуются потому, что расстояния до звёзд в километрах выражаются очень длинными числами."
        ],
        [
          "h3",
          "В веществе свет замедляется"
        ],
        [
          "p",
          "В воде или стекле свет замедляется, а выходя обратно в воздух, снова ускоряется. Из-за того что скорость меняется, свет, падающий на границу под углом, <a href=\"/ru/learn/refraction/\">преломляется</a>."
        ],
        [
          "table",
          [
            [
              "Где идёт свет",
              "Расстояние за одну секунду",
              "По сравнению с вакуумом"
            ],
            [
              "Вакуум",
              "около 300 000 км",
              "быстрее всего"
            ],
            [
              "Воздух",
              "около 300 000 км",
              "примерно на 0,03 % медленнее"
            ],
            [
              "Вода",
              "около 225 000 км",
              "около трёх четвертей"
            ],
            [
              "Стекло",
              "около 200 000 км",
              "около двух третей"
            ],
            [
              "Алмаз",
              "около 124 000 км",
              "около двух пятых"
            ]
          ]
        ],
        [
          "p",
          "В вакууме красный и синий свет одинаково быстры. В стекле синий свет обычно замедляется чуть сильнее, чем красный, и поэтому белый свет, проходя через призму, <a href=\"/ru/learn/dispersion/\">разделяется на цвета</a>."
        ],
        [
          "h2",
          "Как узнали скорость света?"
        ],
        [
          "ul",
          [
            "<strong>1676 год, Рёмер</strong>: датский астроном Оле Рёмер записывал моменты, когда Ио, спутник Юпитера, входил в тень Юпитера и выходил из неё. Пока Земля удалялась от Юпитера, Ио выходил из тени всё позже, чем ожидалось. Рёмер объяснил это тем, что свету нужно время, чтобы дойти до нас.",
            "<strong>1849 год, Физо</strong>: французский учёный Ипполит Физо направлял свет через промежутки между зубцами быстро вращающегося колеса к зеркалу на расстоянии более 8 км. Он нашёл, как быстро должно вращаться колесо, чтобы следующий зубец закрывал вернувшийся свет, и вычислил скорость. Его результат был примерно на 4–5 % больше современного значения.",
            "<strong>1983 год, новое определение метра</strong>: когда измерения стали чрезвычайно точными, скорость света приняли равной ровно 299 792 458 метрам в секунду. С тех пор метр определяют как расстояние, которое свет проходит в вакууме за 1/299 792 458 секунды."
          ]
        ],
        [
          "h2",
          "Скорость света в повседневной жизни"
        ],
        [
          "ul",
          [
            "<strong>Молния и гром</strong>: молнию видно почти сразу, а звуку нужно около 3 секунд на каждый километр. Сосчитайте секунды между вспышкой и громом и разделите на 3, чтобы оценить расстояние в километрах. Если вы слышите гром, вы уже достаточно близко, чтобы быть в опасности, поэтому сразу идите в помещение.",
            "<strong>Спутниковая навигация</strong>: телефон определяет своё положение по тому, сколько времени шли радиосигналы от нескольких спутников. Радиоволны тоже распространяются со скоростью света, поэтому ошибка во времени всего на одну миллионную долю секунды сдвигает расстояние примерно на 300 м.",
            "<strong>Звонки в далёкие страны</strong>: свет в <a href=\"/ru/learn/total-internal-reflection/\">оптических волокнах из стекла</a> проходит 10 000 км примерно за 0,05 секунды. Сигналу, идущему через спутник на высоте около 36 000 км, нужно около 0,24 секунды только на то, чтобы один раз подняться и спуститься."
          ]
        ],
        [
          "h2",
          "Сцена из игры"
        ],
        [
          "p",
          "В световой головоломке PRISM от A Driven путь света перерисовывается сразу, как только вы поворачиваете элемент. Игра не рассчитывает, сколько времени идёт свет. Настоящий свет пересёк бы поле шириной около 10 см примерно за одну трёхмиллиардную долю секунды, так что на глаз разницы нет. Поверните один элемент в <a href=\"/ru/daily/\">головоломке дня</a> и посмотрите, как даже на дальних клетках свет меняется в тот же момент."
        ]
      ],
      "check": [
        {
          "q": "Какое расстояние свет проходит за одну секунду?",
          "a": "Около 300 000 км в вакууме, а точно 299 792 458 метров. Это примерно семь с половиной оборотов вокруг Земли."
        },
        {
          "q": "Сколько времени солнечный свет идёт до Земли?",
          "a": "Около 8 минут 20 секунд, потому что до Солнца около 150 млн км. Мы видим Солнце таким, каким оно было около 8 минут 20 секунд назад."
        },
        {
          "q": "Световой год – это время или расстояние?",
          "a": "Расстояние. Это путь, который свет проходит в вакууме за один год, около 9,46 трлн км."
        },
        {
          "q": "Везде ли скорость света одинакова?",
          "a": "В вакууме она всегда одинакова, но в веществе свет идёт медленнее. В воде его скорость составляет около трёх четвертей скорости в вакууме, а в стекле – около двух третей."
        }
      ],
      "differs": [
        "В игре все пути света на поле появляются сразу. Настоящий свет доходит до разных мест по очереди, хотя времени на это уходит чрезвычайно мало.",
        "Свет в игре никогда не меняет скорость, через какой бы элемент он ни проходил. Настоящий свет замедляется в стекле призмы или светофильтра.",
        "Рисунок на этой странице не передаёт настоящих размеров и расстояний. Если бы расстояние от Земли до Луны было нарисовано длиной 1 см, Солнце пришлось бы поместить примерно в 4 м, а Проксиму Центавра – примерно в 1000 км.",
        "В физике скорость – это вектор: у неё есть и величина, и направление. Все числа на этой странице показывают только величину скорости, то есть насколько быстро идёт свет."
      ]
    },
  },
};
