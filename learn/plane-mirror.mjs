/**
 * 개념 페이지 11 「평면거울의 상」(`/learn/plane-mirror/`)의 한·영 문구. 게임에 챕터가 없는 교과 개념의 넷째 페이지다
 * (OPTICS-SITE.md 3절). 틀은 다른 개념 페이지와 같고 `chapter: null`이다. 2026-12-09 작성.
 *
 * ## 게임과 닿는 곳 (prism 저장소 `src/engine/beam.ts`, 반사 페이지와 같은 내용)
 * - 게임의 거울은 한 칸에 대각선(「/」 「\」)으로 놓이고, 빛은 네 방향으로만 나아가 언제나 90도 꺾인다. 거울 속의 상(허상)은
 *   게임에 없다. 게임은 빛의 길만 그린다. 거울은 양면 모두 반사한다(반사 페이지 differs).
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 평면거울의 상은 물체가 거울 앞에 있는 거리와 같은 거리만큼 거울 뒤에 있는 것처럼 보이고, 크기가 같으며 똑바로 서 있고
 *   (위아래는 그대로), 거울에 수직인 방향의 앞뒤가 바뀌어 보인다(흔히 좌우가 바뀐다고 말한다). 반사 광선을 거울 뒤로 거꾸로
 *   이으면 한 점에서 만난다. 그 점에서 빛이 실제로 나오지는 않으므로 허상이고, 스크린에 맺히지 않는다.
 * - 같은 거리 확인은 투명한 유리판(액자 유리, 아크릴)으로 한다: 앞쪽 동전 A의 상이 유리 뒤에 보이고, 뒤쪽에 놓은 같은 동전 B가
 *   그 상과 겹쳐 보이는 자리(머리를 옆으로 움직여도 같이 움직이는 자리)를 찾아 두 거리를 잰다. 유리판은 두께와 눈 위치 때문에
 *   오차가 있으니 「거의 같다」고 쓴다.
 * - 전신 거울은 키의 절반 길이면 전신이 보인다(알려진 결과, 위 끝은 눈과 정수리의 가운데 이상, 아래 끝은 눈과 발끝의 가운데 이하일 때). 정확한 위치는 쓰지 않았다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표: 한국 중 [9과10-01](반사 법칙) 다음에 「평면거울의 상은 [9과10-02]」. 이 페이지는 거기까지만 쓴다.
 *   NGSS·영국 칸은 평면거울의 상 행이 없어 쓰지 않았다(KS3 Light waves는 반사 법칙 행에 있다).
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 거울 속 상을 다룬다는 말, 오목·볼록 거울의 상, 실상·허상 계산, 광선 작도 공식.
 */
export default {
  slug: 'plane-mirror',
  order: 11,
  chapter: null,
  date: '2026-12-09',
  updated: '2026-12-09',
  langs: ['ko', 'en'],
  worksheet: null,
  text: {
    ko: {
      title: '평면거울의 상',
      seoTitle: '평면거울의 상: 거울 속 모습은 어디에 있고 왜 좌우가 바뀔까 | PRISM',
      subtitle: '투명한 유리판과 글자 실험 · 교과 개념',
      desc: '평면거울에 비친 모습은 거울 뒤 어디에 있는 것처럼 보일까요? 투명한 유리판과 동전으로 상의 위치를 재어 보고, 글자가 거울 속에서 뒤집혀 보이는 까닭과 구급차 앞의 거꾸로 된 글자까지 쉽게 설명합니다.',
      definition: '평면거울의 상은 물체가 거울 앞에 있는 거리와 같은 거리만큼 거울 뒤에 있는 것처럼 보이는 모습으로, 물체와 크기가 같고 똑바로 서 있습니다. 거울에 반사된 빛이 눈에 들어올 때, 그 빛이 거울 뒤의 한 점에서 오는 것처럼 보이기 때문에 생기는 상입니다.',
      level: '중학생 이상 (초등 고학년도 가능)',
      minutes: '25분',
      materials: '투명한 유리판이나 아크릴판(작은 액자의 유리 또는 투명 아크릴 판. 가장자리는 테이프로 감쌉니다) 1장, 같은 동전 2개, 자, 종이, 연필, 손거울, 글자가 크게 쓰인 종이, 어른 1명(유리판은 어른이 다룹니다).',
      curriculum: '한국 중학교 과학 「빛과 파동」에서 반사 법칙을 배우고 그 법칙으로 평면거울에 상이 생기는 까닭을 설명합니다([9과10-02]).',
      body: [
        ['h2', '작은 실험'],
        ['p', '투명한 유리판은 거울처럼 앞의 물건을 비추면서 뒤쪽도 보여 줍니다. 이 성질로, 거울 속 모습이 어디에 있는 것처럼 보이는지 직접 잴 수 있습니다.'],
        ['h3', '1. 거울 속 동전의 자리 재기'],
        ['ol', [
          '종이 한가운데에 자로 직선 하나를 긋고, 그 선에 유리판을 세로로 똑바로 세웁니다. 어른이 유리판이 쓰러지지 않게 잡거나 클립이나 점토로 받칩니다. 가장자리는 테이프로 감싼 것을 씁니다.',
          '유리판 앞쪽(선의 한쪽)에 동전 A를 놓고, 선에서 동전까지의 거리를 잽니다. 예를 들어 6 cm입니다.',
          '동전 A 쪽은 밝게, 유리판 뒤쪽은 어둡게 합니다. 유리판 앞에서 동전 A를 봅니다. 유리 속에 동전의 상이 보이고, 상은 유리 뒤쪽에 있는 것처럼 보입니다.',
          '유리판 뒤쪽에 같은 동전 B를 놓습니다. 유리를 통해 동전 B가 동전 A의 상과 거의 겹쳐 보이는 자리를 찾습니다. 머리를 좌우로 조금 움직여도 두 동전이 계속 겹쳐 보이면 맞는 자리입니다.',
          '선에서 동전 B까지의 거리를 잽니다. 6 cm에 아주 가깝게 나옵니다.',
        ]],
        ['note', '<strong>안전</strong>: 유리판은 깨지거나 가장자리가 날카로울 수 있습니다. 어른이 다루고, 가장자리를 테이프로 감싼 것을 씁니다. 아크릴판을 쓰면 더 안전합니다. 깨진 유리는 만지지 말고 어른에게 알립니다.'],
        ['h3', '2. 글자는 왜 거꾸로 보일까'],
        ['ol', [
          '종이에 큰 글자로 「AMBULANCE」나 이름을 씁니다.',
          '벽이나 책상에 거울을 세웁니다. 종이를 머리 옆에서 글자 쪽이 거울을 향하게 들고 거울 속을 봅니다. 거울 속 글자가 뒤집혀 보입니다.',
          '거울 속 글자를 자세히 봅니다. 이렇게 들었을 때 글자가 좌우만 바뀌었는지, 위아래도 뒤집혔는지 확인합니다. 위아래는 그대로입니다.',
        ]],

        ['h2', '무슨 일이 일어났나'],
        ['p', '거울은 <a href="/learn/reflection/">빛의 반사</a>의 법칙으로 빛을 되돌립니다. 동전 A의 한 점에서 사방으로 나간 빛 가운데 일부가 거울에 닿고, 각각 입사각과 반사각이 같게 반사되어 눈에 들어옵니다. 우리 눈과 뇌는 빛이 온 방향의 반대로 곧게 이어서 보기 때문에, 반사된 빛들이 모두 거울 뒤의 한 점에서 온 것처럼 느낍니다. 반사된 빛을 거울 뒤로 거꾸로 이어 보면 정말 한 점에서 만나고, 그 점이 <strong>상</strong>의 위치입니다.'],
        ['p', '이 점은 거울 뒤쪽에서, 동전 A가 거울 앞에 있는 만큼 떨어진 곳에 있습니다. 실험 1에서 동전 B가 상과 겹친 자리가 선에서 같은 거리였던 까닭입니다. 상은 크기도 같고 똑바로 서 있습니다. 거울 뒤에서 빛이 실제로 나오는 것은 아니므로, 종이를 그 자리에 대도 상은 종이에 맺히지 않습니다. 이런 상을 <strong>허상</strong>이라고 합니다.'],
        ['p', '글자가 뒤집혀 보이는 것은 거울이 앞뒤 방향을 뒤집기 때문입니다. 거울은 거울에 수직인 방향의 앞뒤만 바꿉니다. 거울을 향한 글자 면은 거울 속에서는 우리 쪽을 향한 면으로 보입니다. 종이를 앞뒤로 돌려서 보듯이 되어 글자는 좌우가 서로 바뀐 모양(거울 문자)이 되고, 이렇게 든 종이는 위아래가 그대로입니다. 구급차 앞에 좌우가 뒤집혀 쓰인 「AMBULANCE」는 앞차의 백미러로 볼 때 똑바로 읽히게 하려는 것입니다.'],
        ['h3', '자주 하는 오해'],
        ['p', '거울은 좌우를 바꾸고 위아래는 바꾸지 않는다고 말하곤 하지만, 정확히는 거울에 수직인 앞뒤를 바꿉니다. 오른손을 들면 거울 속 모습도 우리와 같은 쪽의 손을 듭니다. 다만 거울 속 모습은 우리를 마주 보고 선 사람처럼 보여서, 그 사람의 오른손이 아니라 왼손을 든 것으로 느끼게 됩니다. 그래서 좌우가 바뀌었다고 말하게 됩니다.'],

        ['h2', '생활 속 예'],
        ['ul', [
          '<strong>화장실·옷가게 거울</strong>: 전신을 보려면 거울이 키의 절반 길이면 충분합니다. 거울에 가까이 가도 멀어져도 보이는 범위는 같습니다.',
          '<strong>구급차 앞 글자</strong>: 앞차의 백미러로 보면 글자가 바로 읽히도록 좌우를 뒤집어 씁니다.',
          '<strong>자동차 백미러</strong>: 뒤에서 오는 차의 빛이 거울에서 반사되어 눈으로 들어옵니다.',
          '<strong>잠망경</strong>: 거울 두 개로 빛을 두 번 꺾어, 장애물 너머를 봅니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM의 1챕터 「반사」에는 거울이 있습니다. 거울은 한 칸에 대각선으로 놓여 있고, 탭하면 「/」와 「\\」 모양이 바뀝니다. 빛은 위·아래·왼쪽·오른쪽으로만 나아가서 거울에 언제나 45도로 닿고 90도 꺾입니다. 게임은 빛이 지나는 길만 그립니다. 거울 속에 비친 상이나 거울 뒤쪽의 모습은 나오지 않습니다.'],
        ['p', '게임에서 거울이 빛을 꺾는 모습은 <a href="/learn/reflection/">빛의 반사</a> 페이지에, 상이 생기는 까닭은 이 페이지의 「무슨 일이 일어났나」에 있고, <a href="/daily/">오늘의 빛 퍼즐</a>에서 거울을 직접 돌려 볼 수 있습니다.'],
      ],
      check: [
        {
          q: '평면거울 앞 6 cm에 물체가 있으면 상은 어디에 있는 것처럼 보일까요?',
          a: '거울 뒤 6 cm에 있는 것처럼 보입니다. 상은 물체와 같은 거리만큼 거울 뒤에 있고, 크기도 같습니다.',
        },
        {
          q: '평면거울의 상은 왜 허상이라고 할까요?',
          a: '상이 있는 것처럼 보이는 거울 뒤의 한 점에서 빛이 실제로 나오지 않고, 반사된 빛을 거꾸로 이었을 때 만나는 점이기 때문입니다. 그래서 종이나 스크린을 그 자리에 대도 상이 맺히지 않습니다.',
        },
        {
          q: '구급차 앞의 글자는 왜 좌우가 뒤집혀 쓰여 있을까요?',
          a: '앞차 운전자가 백미러로 볼 때 거울이 한 번 더 뒤집어, 글자가 똑바로 읽히게 하기 위해서입니다.',
        },
        {
          q: '전신이 다 보이려면 거울이 얼마나 길어야 할까요?',
          a: '키의 절반 길이면 됩니다. 단 거울의 위 끝은 눈과 정수리의 가운데 이상, 아래 끝은 눈과 발끝의 가운데 이하가 되도록 달아야 합니다.',
        },
      ],
      differs: [
        '게임에는 거울 속의 상이 나오지 않습니다. 게임은 빛이 지나는 길만 그리고, 거울 뒤에 있는 것처럼 보이는 모습은 그리지 않습니다.',
        '게임의 거울은 한 칸에 대각선으로 놓이고 빛은 네 방향으로만 나아가서, 언제나 90도 꺾입니다. 평면거울에는 어떤 각도로 오는 빛이든 입사각과 반사각이 같게 반사됩니다.',
        '게임의 거울은 앞뒤 양면이 모두 빛을 반사합니다. 집에서 쓰는 거울은 유리 뒷면에 금속을 입혀 한쪽 면에서만 비춥니다.',
        '이 페이지는 평면거울만 다룹니다. 오목거울이나 볼록거울의 상, 상의 크기를 구하는 계산은 다루지 않았습니다.',
      ],
    },

    en: {
      title: 'Images in a plane mirror',
      seoTitle: 'Plane Mirror Images: Where Is the Reflection, and Why Is Writing Reversed? | PRISM',
      subtitle: 'A clear glass pane and writing experiment · science concept',
      desc: 'Where does your reflection seem to be in a flat mirror? Use a clear pane of glass and two coins to measure where the image is, and find out why writing looks reversed in a mirror and why ambulances have backwards lettering. Explained for ages 12 and up.',
      definition: 'The image in a plane (flat) mirror appears as far behind the mirror as the object is in front of it, and it is the same size as the object and upright. It forms because light reflected from the mirror enters your eye as if it came from a single point behind the mirror.',
      level: 'Lower secondary and up (upper elementary can try it)',
      minutes: '25 minutes',
      materials: 'One clear pane of glass or acrylic (the glass from a small picture frame, or a clear acrylic sheet, with the edges wrapped in tape), two identical coins, a ruler, a sheet of paper, a pencil, a hand mirror, a sheet of paper with large writing, and an adult (the adult handles the glass).',
      curriculum: 'Korean middle school science (“Light and waves”) teaches the law of reflection and uses it to explain why a plane mirror forms an image ([9과10-02]).',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'A clear pane of glass reflects things in front of it like a mirror, and you can also see through it to the other side. That lets you measure where the image seems to be.'],
        ['h3', '1. Measure where the coin’s image is'],
        ['ol', [
          'Draw a straight line across the middle of the paper with the ruler and stand the pane upright on the line. An adult holds it steady, or supports it with clips or modeling clay. Use a pane with its edges wrapped in tape.',
          'Put coin A in front of the pane, on one side of the line, and measure the distance from the line to the coin. For example, 6 cm.',
          'Make the coin A side bright and the area behind the pane dim. Look at coin A from the front. You see an image of the coin in the glass, and it seems to be behind the glass.',
          'Put the identical coin B behind the pane. Look through the glass and find the spot where coin B lines up with the image of coin A. If you move your head a little left and right and the two coins stay lined up, that is the right spot.',
          'Measure the distance from the line to coin B. It comes out very close to 6 cm.',
        ]],
        ['note', '<strong>Safety</strong>: Glass can break and its edges can be sharp. An adult handles it, and you use a pane with the edges wrapped in tape. An acrylic sheet is safer. Do not touch broken glass; tell an adult.'],
        ['h3', '2. Why does writing look reversed?'],
        ['ol', [
          'Write “AMBULANCE” or your name in large letters on a sheet of paper.',
          'Stand a mirror on a wall or table. Hold the paper beside your head with the writing facing the mirror, and look in the mirror. The writing looks reversed.',
          'Look closely at the writing in the mirror. Check whether it is swapped only left to right, or upside down as well. Held this way, up and down stay the same.',
        ]],

        ['h2', 'What happened'],
        ['p', 'A mirror sends light back by the law of <a href="/learn/reflection/">reflection</a>. Light leaves a point on coin A in all directions, and some of it hits the mirror and is reflected with the angle of reflection equal to the angle of incidence, then enters your eye. Your eyes and brain trace light back along a straight line from the direction it arrives, so the reflected light all seems to come from a single point behind the mirror. If you extend the reflected rays backwards behind the mirror, they really do meet at one point, and that point is where the <strong>image</strong> appears.'],
        ['p', 'That point is as far behind the mirror as coin A is in front of it. That is why, in experiment 1, coin B lined up with the image at the same distance from the line. The image is also the same size and upright. No light actually comes from behind the mirror, so if you held a sheet of paper at that spot, no image would form on it. An image like this is called a <strong>virtual image</strong>.'],
        ['p', 'The writing looks reversed because a mirror flips the direction pointing into and out of the mirror. The side facing the mirror shows up in the mirror as a side facing you, as if the paper had been turned around, so the writing looks reversed left to right. Held this way, up and down stay the same. The backwards “AMBULANCE” on the front of an ambulance is written so that a driver ahead can read it correctly in the rear-view mirror.'],
        ['h3', 'A common mix-up'],
        ['p', 'People often say a mirror swaps left and right but not up and down. More exactly, it swaps front and back, along the line perpendicular to the mirror. If you raise your right hand, the image raises the hand on the same side as yours. But the image looks like a person facing you, and we read it as that person’s left hand, not their right. That is why we say left and right are swapped.'],

        ['h2', 'Where you see it'],
        ['ul', [
          '<strong>Bathroom and clothes shop mirrors</strong>: to see your whole body, a mirror half your height is enough. Standing nearer or farther makes no difference to what you can see.',
          '<strong>Lettering on ambulances</strong>: written reversed so it reads correctly in the rear-view mirror of the car ahead.',
          '<strong>Car rear-view mirrors</strong>: light from the cars behind reflects off the mirror and into your eyes.',
          '<strong>Periscopes</strong>: two mirrors bend light twice so you can see over an obstacle.',
        ]],

        ['h2', 'In the game'],
        ['p', 'PRISM, a light puzzle game by A Driven, has mirrors in chapter 1, “Reflect”. Each mirror sits diagonally in one square, and tapping it swaps between a “/” shape and a “\\” shape. Beams only travel up, down, left or right, so they always meet a mirror at 45 degrees and turn through a right angle. The game draws only the path of the light. It never shows an image in a mirror or anything seemingly behind it.'],
        ['p', 'How mirrors turn beams in the game is on the <a href="/learn/reflection/">Reflection of light</a> page, why an image forms is under “What happened” on this page, and you can turn mirrors yourself in <a href="/daily/">today’s light puzzle</a>.'],
      ],
      check: [
        {
          q: 'An object is 6 cm in front of a plane mirror. Where does its image seem to be?',
          a: 'About 6 cm behind the mirror. The image is as far behind the mirror as the object is in front, and it is the same size.',
        },
        {
          q: 'Why is the image in a plane mirror called a virtual image?',
          a: 'No light actually comes from the point behind the mirror where the image seems to be. It is just the point where the reflected rays meet when extended backwards. So holding paper or a screen there shows no image.',
        },
        {
          q: 'Why is the word on the front of an ambulance written backwards?',
          a: 'A mirror flips front and back, so in the rear-view mirror of the car ahead the writing reads the right way round.',
        },
        {
          q: 'How long must a mirror be to show your whole body?',
          a: 'Half your height is enough, as long as its top edge is at or above the midpoint between your eyes and the top of your head, and its bottom edge at or below the midpoint between your eyes and your feet.',
        },
      ],
      differs: [
        'The game never shows an image in a mirror. It draws only the path of the light, not what seems to be behind the mirror.',
        'Mirrors in the game sit diagonally in one square and beams only travel in four directions, so they always turn through exactly 90 degrees. A plane mirror reflects light from any angle with the angle of reflection equal to the angle of incidence.',
        'Mirrors in the game reflect light from both sides. A household mirror is glass with a metal coating on the back, so only one side works as a mirror.',
        'This page covers plane mirrors only. It does not cover images in concave or convex mirrors, or the calculation of image size.',
      ],
    },
  },
};
