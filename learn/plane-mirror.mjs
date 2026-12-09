/**
 * 개념 페이지 11 「평면거울의 상」(`/learn/plane-mirror/`)의 한·영·일·중(간체)·스·프·id·de·pt-BR 문구. 게임에 챕터가 없는 교과 개념의 넷째 페이지다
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
 * - 2026-12-09: 사용자 지적(「언어 확장했으니 다국어로」)으로 ja·zh-Hans·es·fr·id·de·pt-BR을 같은 날 더했다(번역 에이전트 3개, 다른 에이전트 검수).
 *   교육과정은 모든 언어에서 한국 [9과10-02]임을 밝히고 각국 학년·단원은 쓰지 않았다. 구급차 글자는 「영어권」으로 한정했다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 거울 속 상을 다룬다는 말, 오목·볼록 거울의 상, 실상·허상 계산, 광선 작도 공식.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. (교육과정은 기존 언어처럼 한국 [9과10-02]만 밝히고 각국 학년·단원은 쓰지 않았다.)
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 교육과정은 이 파일의 기존 방식대로 한국 [9과10-02]만 밝히고 각국 학년·단원은 쓰지 않았다.
 */
export default {
  slug: 'plane-mirror',
  order: 11,
  chapter: null,
  date: '2026-12-09',
  updated: '2026-12-09',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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
        ['p', 'The writing looks reversed because a mirror flips the direction pointing into and out of the mirror. The side facing the mirror shows up in the mirror as a side facing you, as if the paper had been turned around, so the writing looks reversed left to right. Held this way, up and down stay the same. In English-speaking countries, the backwards “AMBULANCE” on the front of an ambulance is written so that a driver ahead can read it correctly in the rear-view mirror.'],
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

    "ja": {
      "title": "平面鏡の像",
      "seoTitle": "平面鏡の像：鏡にうつる姿はどこにあり、なぜ左右が逆に見えるの？ | PRISM",
      "subtitle": "透明なガラス板と文字の実験 · 教科の概念",
      "desc": "平面鏡にうつった姿は、鏡の向こうのどこにあるように見えるのでしょう？透明なガラス板と硬貨で像の位置をはかり、文字が鏡の中で逆に見えるわけや、救急車の前の裏返しの文字まで、わかりやすく説明します。",
      "definition": "平面鏡の像は、物体が鏡の前にある距離と同じ距離だけ鏡の向こうにあるように見える姿で、物体と同じ大きさで、まっすぐ立って見えます。鏡で反射した光が目に入るとき、その光が鏡の向こうの1点から来たように見えるために生じる像です。",
      "level": "中学生以上（小学校高学年も可）",
      "minutes": "25分",
      "materials": "透明なガラス板かアクリル板（小さな写真立てのガラスか透明なアクリル板。ふちはテープで包みます）1枚、同じ硬貨2枚、ものさし、紙、えんぴつ、手鏡、大きな文字を書いた紙、大人1人（ガラス板は大人があつかいます）。",
      "curriculum": "韓国の中学校の理科（「光と波」）では、光の反射の法則を学び、その法則で平面鏡に像ができるわけを説明します（[9과10-02]）。これは韓国の教育課程についての記述で、日本の学年や単元とは異なる場合があります。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "透明なガラス板は、鏡のように前にある物をうつしながら、向こう側も見せてくれます。この性質を使うと、鏡の中の姿がどこにあるように見えるかを、自分ではかることができます。"
        ],
        [
          "h3",
          "1. 鏡の中の硬貨の位置をはかる"
        ],
        [
          "ol",
          [
            "紙の真ん中にものさしで直線を1本ひき、その線の上にガラス板をまっすぐ縦に立てます。大人がたおれないように持つか、クリップやねんどで支えます。ふちをテープで包んだものを使います。",
            "ガラス板の手前（線の片側）に硬貨Aを置き、線から硬貨までの距離をはかります。たとえば6 cmです。",
            "硬貨Aのほうを明るく、ガラス板の向こう側を暗くします。ガラス板の前から硬貨Aを見ます。ガラスの中に硬貨の像が見え、像はガラスの向こう側にあるように見えます。",
            "ガラス板の向こう側に同じ硬貨Bを置きます。ガラスごしに、硬貨Bが硬貨Aの像とほぼ重なって見える位置をさがします。頭を左右に少し動かしても2つの硬貨が重なって見えれば、正しい位置です。",
            "線から硬貨Bまでの距離をはかります。6 cmにとても近い値になります。"
          ]
        ],
        [
          "note",
          "<strong>安全</strong>：ガラス板は割れたり、ふちがするどかったりすることがあります。大人があつかい、ふちをテープで包んだものを使います。アクリル板を使うとより安全です。割れたガラスにはさわらず、大人に知らせます。"
        ],
        [
          "h3",
          "2. 文字はなぜ逆に見えるのか"
        ],
        [
          "ol",
          [
            "紙に大きな文字で「AMBULANCE」か名前を書きます。",
            "壁や机に鏡を立てます。紙を頭のよこで、文字の面を鏡に向けて持ち、鏡の中を見ます。鏡の中の文字が裏返しに見えます。",
            "鏡の中の文字をよく見ます。こう持ったとき、文字が左右だけ入れかわっているのか、上下もひっくり返っているのかをたしかめます。上下はそのままです。"
          ]
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "鏡は<a href=\"/ja/learn/reflection/\">光の反射</a>の法則で光を返します。硬貨Aの1点から四方八方に出た光のうち、一部が鏡に当たり、それぞれ入射角と反射角が等しくなるように反射して目に入ります。目と脳は、光が来た方向をまっすぐ逆にたどって見るので、反射した光がすべて鏡の向こうの1点から来たように感じます。反射した光を鏡の向こうへ逆向きにのばしてみると、たしかに1点で交わり、その点が<strong>像</strong>の位置です。"
        ],
        [
          "p",
          "この点は、鏡の向こう側で、硬貨Aが鏡の前にある距離と同じだけはなれたところにあります。実験1で、硬貨Bが像と重なった位置が線から同じ距離だったのはこのためです。像は大きさも同じで、まっすぐ立っています。鏡の向こうから光が実際に出ているわけではないので、その位置に紙を置いても、像は紙にうつりません。このような像を<strong>虚像</strong>といいます。"
        ],
        [
          "p",
          "文字が逆に見えるのは、鏡が前後の向きを逆にするからです。鏡は、鏡に垂直な方向の前後だけを入れかえます。鏡に向けた文字の面は、鏡の中では自分のほうを向いた面として見えます。紙を前後にひっくり返して見るのと同じようになり、文字は左右が入れかわった形（鏡文字）になります。こう持った紙は、上下はそのままです。英語圏の救急車の前に左右を裏返して書かれている「AMBULANCE」は、前を走る車のバックミラーで見たときに、正しく読めるようにするためのものです。"
        ],
        [
          "h3",
          "よくある思いちがい"
        ],
        [
          "p",
          "鏡は左右を入れかえて上下は入れかえない、とよく言われますが、正確には、鏡に垂直な前後を入れかえます。右手を上げると、鏡の中の姿も自分と同じ側の手を上げます。ただ、鏡の中の姿はこちらを向いて立っている人のように見えるので、その人の右手ではなく左手を上げたように感じます。そのため、左右が入れかわったと言ってしまうのです。"
        ],
        [
          "h2",
          "身のまわりの例"
        ],
        [
          "ul",
          [
            "<strong>洗面所や洋服店の鏡</strong>：全身を見るには、鏡が身長の半分の長さであれば足ります。鏡に近づいても遠ざかっても、見える範囲は同じです。",
            "<strong>救急車の前の文字</strong>：前を走る車のバックミラーで正しく読めるよう、左右を裏返して書きます（英語圏のAMBULANCEなど）。",
            "<strong>車のバックミラー</strong>：後ろから来る車の光が鏡で反射して、目に入ります。",
            "<strong>潜望鏡</strong>：2枚の鏡で光を2回曲げて、じゃま物の向こうを見ます。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMの第1章「反射」には、鏡があります。鏡は1マスに斜めに置かれていて、タップすると「/」と「\\」の形が入れかわります。光は上・下・左・右にしか進まないので、鏡にはいつも45度で当たり、90度曲がります。ゲームは光が通る道すじだけをえがきます。鏡にうつった像や、鏡の向こう側の姿は出てきません。"
        ],
        [
          "p",
          "ゲームで鏡が光を曲げるようすは<a href=\"/ja/learn/reflection/\">光の反射</a>のページに、像ができるわけはこのページの「何が起きたのか」にあります。<a href=\"/ja/daily/\">今日のパズル</a>では、鏡を自分で回してみられます。"
        ]
      ],
      "check": [
        {
          "q": "平面鏡の前6 cmに物体があるとき、像はどこにあるように見えるでしょう？",
          "a": "鏡の向こう6 cmのところにあるように見えます。像は、物体と同じ距離だけ鏡の向こうにあり、大きさも同じです。"
        },
        {
          "q": "平面鏡の像はなぜ虚像というのでしょう？",
          "a": "像があるように見える鏡の向こうの1点から、光が実際に出ているわけではなく、反射した光を逆向きにのばしたときに交わる点だからです。そのため、その位置に紙やスクリーンを置いても、像はうつりません。"
        },
        {
          "q": "救急車の前の文字は、なぜ左右が裏返しに書かれているのでしょう？",
          "a": "前を走る車の運転手がバックミラーで見たとき、鏡がもう一度裏返して、文字が正しく読めるようにするためです。"
        },
        {
          "q": "全身がうつるには、鏡はどれだけの長さが必要でしょう？",
          "a": "身長の半分の長さがあれば足ります。ただし、鏡の上のはしは目と頭の上の真ん中以上、下のはしは目と足先の真ん中以下になるように取りつけます。"
        }
      ],
      "differs": [
        "ゲームには鏡の中の像は出てきません。ゲームは光が通る道すじだけをえがき、鏡の向こうにあるように見える姿はえがきません。",
        "ゲームの鏡は1マスに斜めに置かれ、光は4つの向きにだけ進むので、いつも90度曲がります。平面鏡では、どんな角度で来た光も、入射角と反射角が等しくなるように反射します。",
        "ゲームの鏡は、表と裏の両面で光を反射します。家で使う鏡は、ガラスの裏に金属をつけてあり、片側の面だけでうつします。",
        "このページでは平面鏡だけをあつかいます。凹面鏡や凸面鏡の像、像の大きさを求める計算はあつかいませんでした。"
      ]
    },

    "zh-Hans": {
      "title": "平面镜成像",
      "seoTitle": "平面镜成像：镜子里的像在哪里，为什么看起来左右相反 | PRISM",
      "subtitle": "透明玻璃板和文字实验 · 课本概念",
      "desc": "平面镜里的像看起来在镜子后面的什么位置？用透明玻璃板和硬币量一量像的位置，再弄明白为什么字在镜子里会反过来，以及救护车前面那些反着写的字，讲得简单易懂。",
      "definition": "平面镜成的像，看起来在镜子后面，与镜子的距离和物体到镜子的距离相等，大小与物体相同，是正立的。镜子反射的光进入眼睛时，这些光看起来像是从镜子后面的一点发出来的，于是形成了像。",
      "level": "初中生及以上（小学高年级也可以）",
      "minutes": "25 分钟",
      "materials": "透明玻璃板或亚克力板（小相框的玻璃或透明亚克力板，边缘用胶带包好）1 块、相同的硬币 2 枚、尺子、纸、铅笔、手持小镜子、写有大字的纸、1 位大人（玻璃板由大人来拿）。",
      "curriculum": "韩国初中科学（“光与波”）学习光的反射定律，并用它解释平面镜为什么成像（[9과10-02]）。这是韩国课程的说明，你所在国家的年级和单元可能不同。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "透明玻璃板既能像镜子一样映出前面的东西，又能让人看到它后面。利用这个特点，就可以亲手量出镜子里的像看起来在什么位置。"
        ],
        [
          "h3",
          "1. 量一量镜子里硬币的位置"
        ],
        [
          "ol",
          [
            "用尺子在纸的正中间画一条直线，把玻璃板竖直立在这条线上。让大人扶住玻璃板别倒，或者用夹子、橡皮泥撑住。要用边缘包了胶带的玻璃板。",
            "在玻璃板前面（线的一侧）放硬币 A，量出线到硬币的距离，比如 6 cm。",
            "把硬币 A 这一侧弄亮，把玻璃板后面弄暗。在玻璃板前面看硬币 A，玻璃里能看到硬币的像，像看起来在玻璃的后面。",
            "在玻璃板后面放相同的硬币 B。透过玻璃，找到硬币 B 和硬币 A 的像几乎重合的位置。头向左右稍微移动，两枚硬币仍然保持重合，就是找对位置了。",
            "量出线到硬币 B 的距离，结果会和 6 cm 非常接近。"
          ]
        ],
        [
          "note",
          "<strong>安全</strong>：玻璃板可能会碎，边缘也可能很锋利。要由大人来拿，并且要用边缘包了胶带的。用亚克力板会更安全。不要碰碎玻璃，要告诉大人。"
        ],
        [
          "h3",
          "2. 字为什么看起来是反的"
        ],
        [
          "ol",
          [
            "在纸上用大字写“AMBULANCE”或你的名字。",
            "把镜子立在墙边或桌上。把纸举在头的一侧，字的一面朝向镜子，看镜子里面。镜子里的字看起来是反的。",
            "仔细看镜子里的字，确认这样举着时，字只是左右互换，还是上下也颠倒了。上下是没有变的。"
          ]
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "镜子按照<a href=\"/zh-Hans/learn/reflection/\">光的反射</a>定律把光反射回来。硬币 A 上的一点向四面八方发出光，其中一部分射到镜子上，每一束都按入射角等于反射角的规律反射，进入眼睛。眼睛和大脑总是把光沿来的方向反过来笔直地延伸去看，所以觉得反射出来的光都是从镜子后面的一点发出的。把反射光反向延长到镜子后面，它们确实相交于一点，这一点就是<strong>像</strong>的位置。"
        ],
        [
          "p",
          "这一点在镜子后面，到镜子的距离和硬币 A 到镜子的距离相等。这就是为什么在实验 1 里，硬币 B 与像重合的位置，到线的距离也是一样的。像的大小也相同，并且是正立的。镜子后面并没有光真的发出来，所以把纸放在那个位置，纸上也不会出现像。这样的像叫做<strong>虚像</strong>。"
        ],
        [
          "p",
          "字看起来是反的，是因为镜子把前后方向颠倒了。镜子只把垂直于镜面方向上的前后互换。朝向镜子的那一面，在镜子里看起来是朝向我们的一面。这就像把纸前后翻转过来看，字变成左右互换的样子（镜像文字），而且这样举着的纸，上下是不变的。英语国家的救护车前面反着写的“AMBULANCE”，是为了让前面的司机从后视镜里看时，字能被正确读出来。"
        ],
        [
          "h3",
          "常见的误会"
        ],
        [
          "p",
          "人们常说镜子把左右互换而不换上下，准确地说，镜子换的是垂直于镜面的前后。举起右手时，镜子里的像举起的是和我们同一侧的手。只是镜中的像看起来像一个面对我们站着的人，所以我们会觉得他举的是左手，而不是右手。因此才会说左右换了。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>洗手间和服装店的镜子</strong>：要看到全身，镜子有身高的一半长就够了。离镜子近一点或远一点，看到的范围都一样。",
            "<strong>救护车前面的字</strong>：左右反着写，让前面的车从后视镜里看时能正确读出来（英语国家的 AMBULANCE 等）。",
            "<strong>汽车后视镜</strong>：后面来的车的光被镜子反射，进入眼睛。",
            "<strong>潜望镜</strong>：用两块镜子把光折两次，看到障碍物的另一边。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "A Driven 开发的光线解谜游戏 PRISM 第 1 章“反射”里有镜子。镜子斜着放在一个格子里，点一下就会在“/”和“\\”两种形状之间切换。光只朝上、下、左、右前进，所以总是以 45 度射到镜子上，并转过 90 度。游戏只画出光走过的路线，不会出现镜子里的像，也不会出现镜子后面的样子。"
        ],
        [
          "p",
          "游戏里镜子怎样使光转弯，可以在<a href=\"/zh-Hans/learn/reflection/\">光的反射</a>页面看到；像为什么会形成，在本页的“发生了什么”里。在<a href=\"/zh-Hans/daily/\">每日谜题</a>里，你可以亲手转动镜子试一试。"
        ]
      ],
      "check": [
        {
          "q": "物体在平面镜前 6 cm 处，它的像看起来在哪里？",
          "a": "看起来在镜子后面 6 cm 处。像到镜子的距离和物体到镜子的距离相等，大小也相同。"
        },
        {
          "q": "平面镜成的像为什么叫虚像？",
          "a": "因为像看起来所在的镜子后面那一点，并没有光真的发出来，它只是反射光反向延长后相交的点。所以把纸或光屏放在那个位置，也接不到像。"
        },
        {
          "q": "救护车前面的字为什么写成左右相反的？",
          "a": "前面车里的司机从后视镜里看时，镜子会再颠倒一次，这样字就能被正确读出来。"
        },
        {
          "q": "要照到全身，镜子至少要多长？",
          "a": "有身高的一半长就够了。但镜子的上端要在眼睛和头顶的中点或更高处，下端要在眼睛和脚尖的中点或更低处。"
        }
      ],
      "differs": [
        "游戏里不会出现镜子里的像。游戏只画出光走过的路线，不画镜子后面看起来有的样子。",
        "游戏里的镜子斜放在一个格子里，光只朝四个方向前进，所以总是转过 90 度。平面镜则不论光从什么角度射来，都按入射角等于反射角反射。",
        "游戏里的镜子正反两面都能反射光。家里用的镜子是在玻璃背面镀了金属，只有一面能成像。",
        "本页只讲平面镜，没有讲凹面镜和凸面镜成的像，也没有讲求像大小的计算。"
      ]
    },

    "es": {
      "title": "La imagen en un espejo plano",
      "seoTitle": "Imagen en un espejo plano: dónde está el reflejo y por qué se ve la escritura al revés | PRISM",
      "subtitle": "Experimento con una lámina de vidrio transparente y con letras · concepto de ciencias",
      "desc": "¿Dónde parece estar tu reflejo en un espejo plano? Con una lámina de vidrio transparente y dos monedas puedes medir dónde está la imagen, y descubrir por qué la escritura se ve invertida en el espejo y por qué en las ambulancias hay letras al revés. Explicado de forma sencilla.",
      "definition": "La imagen en un espejo plano parece estar detrás del espejo, a la misma distancia a la que el objeto está delante, y tiene el mismo tamaño que el objeto y está derecha. Se forma porque la luz reflejada en el espejo llega a tus ojos como si viniera de un único punto situado detrás del espejo.",
      "level": "Desde secundaria (los últimos cursos de primaria también pueden probarlo)",
      "minutes": "25 minutos",
      "materials": "Una lámina de vidrio o de acrílico transparente (el cristal de un marco pequeño o una lámina de acrílico transparente, con los bordes cubiertos con cinta adhesiva), dos monedas iguales, una regla, una hoja de papel, un lápiz, un espejo de mano, una hoja con letras grandes y una persona adulta (el vidrio lo maneja la persona adulta).",
      "curriculum": "El currículo de Corea del Sur, en la ciencia de secundaria («Luz y ondas»), enseña la ley de la reflexión y la usa para explicar por qué un espejo plano forma una imagen ([9과10-02]). Esto describe el currículo coreano; en tu país puede variar.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Una lámina de vidrio transparente refleja lo que tiene delante como un espejo, y además permite ver lo que hay al otro lado. Eso te permite medir dónde parece estar la imagen."
        ],
        [
          "h3",
          "1. Medir dónde está la imagen de la moneda"
        ],
        [
          "ol",
          [
            "Con la regla, traza una línea recta por el centro de la hoja y coloca la lámina de pie, bien vertical, sobre la línea. Una persona adulta la sujeta para que no se caiga, o la apoyas con clips o plastilina. Usa una lámina con los bordes cubiertos con cinta.",
            "Pon la moneda A delante de la lámina, en un lado de la línea, y mide la distancia de la línea a la moneda. Por ejemplo, 6 cm.",
            "Ilumina bien el lado de la moneda A y deja en penumbra la zona detrás de la lámina. Mira la moneda A desde delante. Verás la imagen de la moneda en el vidrio, y parece estar detrás del vidrio.",
            "Pon la moneda B, igual que la A, detrás de la lámina. Mira a través del vidrio y busca el lugar en el que la moneda B coincide con la imagen de la moneda A. Si mueves un poco la cabeza a izquierda y derecha y las dos monedas siguen coincidiendo, ese es el sitio correcto.",
            "Mide la distancia de la línea a la moneda B. Te saldrá muy cerca de 6 cm."
          ]
        ],
        [
          "note",
          "<strong>Seguridad</strong>: el vidrio puede romperse y sus bordes pueden cortar. Lo maneja una persona adulta y se usa una lámina con los bordes cubiertos con cinta. Una lámina de acrílico es más segura. No toques el vidrio roto: avisa a una persona adulta."
        ],
        [
          "h3",
          "2. ¿Por qué se ve la escritura al revés?"
        ],
        [
          "ol",
          [
            "Escribe con letras grandes «AMBULANCIA» o tu nombre en una hoja de papel. (Las ambulancias de los países de habla inglesa llevan «AMBULANCE»; en español se escribe «AMBULANCIA».)",
            "Coloca un espejo de pie sobre una pared o una mesa. Sostén la hoja junto a tu cabeza, con la escritura mirando al espejo, y mira en el espejo. La escritura se ve invertida.",
            "Fíjate bien en la escritura en el espejo. Comprueba si solo está cambiada de izquierda a derecha o si además está boca abajo. Sostenida de esta manera, arriba y abajo se quedan igual."
          ]
        ],
        [
          "h2",
          "Qué ha pasado"
        ],
        [
          "p",
          "Un espejo devuelve la luz según la ley de la <a href=\"/es/learn/reflection/\">reflexión de la luz</a>. La luz sale en todas direcciones de un punto de la moneda A, y una parte llega al espejo y se refleja con el ángulo de reflexión igual al ángulo de incidencia, y entra en tus ojos. Tus ojos y tu cerebro siguen la luz hacia atrás en línea recta, en la dirección de la que llega, así que toda la luz reflejada parece venir de un único punto detrás del espejo. Si prolongas hacia atrás los rayos reflejados, detrás del espejo, de verdad se cruzan en un punto, y ese punto es donde aparece la <strong>imagen</strong>."
        ],
        [
          "p",
          "Ese punto está detrás del espejo a la misma distancia a la que la moneda A está delante. Por eso, en el experimento 1, la moneda B coincidía con la imagen a la misma distancia de la línea. La imagen también tiene el mismo tamaño y está derecha. De detrás del espejo no sale luz de verdad, así que si pusieras una hoja de papel en ese punto, no se formaría ninguna imagen en ella. Una imagen así se llama <strong>imagen virtual</strong>."
        ],
        [
          "p",
          "La escritura se ve invertida porque un espejo invierte la dirección que apunta hacia el espejo y desde el espejo. El lado que mira al espejo aparece en el espejo como un lado que te mira a ti, como si hubieras dado la vuelta al papel, y por eso la escritura se ve cambiada de izquierda a derecha. Sostenido así, el papel conserva el arriba y el abajo. En los países de habla inglesa, el «AMBULANCE» escrito al revés en la parte delantera de una ambulancia está así para que el conductor que va delante lo lea bien en el retrovisor."
        ],
        [
          "h3",
          "Una confusión frecuente"
        ],
        [
          "p",
          "Se suele decir que un espejo cambia la izquierda por la derecha pero no lo de arriba por lo de abajo. Con más exactitud, cambia delante por detrás, en la dirección perpendicular al espejo. Si levantas la mano derecha, la imagen levanta la mano del mismo lado que la tuya. Pero la imagen parece una persona que está de frente a ti, y la interpretamos como su mano izquierda, no su derecha. Por eso decimos que izquierda y derecha están cambiadas."
        ],
        [
          "h2",
          "Dónde se ve"
        ],
        [
          "ul",
          [
            "<strong>Espejos del baño y de las tiendas de ropa</strong>: para verte de cuerpo entero basta un espejo de la mitad de tu altura. Acercarte o alejarte no cambia lo que puedes ver.",
            "<strong>Letras en las ambulancias</strong>: escritas al revés para que se lean bien en el retrovisor del coche de delante.",
            "<strong>Retrovisores de los coches</strong>: la luz de los coches que vienen detrás se refleja en el espejo y entra en tus ojos.",
            "<strong>Periscopios</strong>: dos espejos desvían la luz dos veces para que puedas ver por encima de un obstáculo."
          ]
        ],
        [
          "h2",
          "Una escena del juego"
        ],
        [
          "p",
          "PRISM, el puzle de luz de A Driven, tiene espejos en el capítulo 1, «Reflexión». Cada espejo está en diagonal dentro de una casilla, y al tocarlo cambia entre la forma «/» y la forma «\\». Los rayos solo avanzan hacia arriba, abajo, izquierda o derecha, así que siempre llegan a un espejo con un ángulo de 45 grados y giran un ángulo recto. El juego dibuja solo el camino de la luz. Nunca muestra una imagen dentro de un espejo ni nada que parezca estar detrás de él."
        ],
        [
          "p",
          "Cómo giran los espejos los rayos en el juego está en la página sobre <a href=\"/es/learn/reflection/\">la reflexión de la luz</a>, por qué se forma una imagen está en «Qué ha pasado» de esta página, y puedes girar los espejos tú mismo en el <a href=\"/es/daily/\">puzle de luz del día</a>."
        ]
      ],
      "check": [
        {
          "q": "Un objeto está a 6 cm delante de un espejo plano. ¿Dónde parece estar su imagen?",
          "a": "A unos 6 cm detrás del espejo. La imagen está detrás del espejo a la misma distancia a la que el objeto está delante, y tiene el mismo tamaño."
        },
        {
          "q": "¿Por qué se llama virtual a la imagen de un espejo plano?",
          "a": "Porque del punto situado detrás del espejo, donde parece estar la imagen, no sale luz de verdad. Es solo el punto donde se cruzan los rayos reflejados al prolongarlos hacia atrás. Por eso, si pones un papel o una pantalla allí, no aparece ninguna imagen."
        },
        {
          "q": "¿Por qué está escrita al revés la palabra de la parte delantera de una ambulancia?",
          "a": "Porque un espejo invierte delante y detrás, y en el retrovisor del coche de delante la escritura se lee en el sentido correcto."
        },
        {
          "q": "¿Qué longitud debe tener un espejo para mostrar todo tu cuerpo?",
          "a": "Basta con la mitad de tu altura, siempre que su borde superior esté a la altura del punto medio entre tus ojos y la parte alta de tu cabeza, o por encima, y su borde inferior a la altura del punto medio entre tus ojos y tus pies, o por debajo."
        }
      ],
      "differs": [
        "El juego nunca muestra una imagen dentro de un espejo. Dibuja solo el camino de la luz, no lo que parece estar detrás del espejo.",
        "Los espejos del juego están en diagonal dentro de una casilla y los rayos solo avanzan en cuatro direcciones, así que siempre giran exactamente 90 grados. Un espejo plano refleja la luz que llega con cualquier ángulo, con el ángulo de reflexión igual al ángulo de incidencia.",
        "Los espejos del juego reflejan la luz por las dos caras. Un espejo de casa es un vidrio con una capa de metal por detrás, así que solo una cara funciona como espejo.",
        "Esta página trata solo de los espejos planos. No trata las imágenes en espejos cóncavos o convexos ni el cálculo del tamaño de la imagen."
      ]
    },

    "fr": {
      "title": "L’image dans un miroir plan",
      "seoTitle": "Image dans un miroir plan : où est le reflet et pourquoi l’écriture paraît inversée | PRISM",
      "subtitle": "Expérience avec une vitre transparente et des lettres · notion de sciences",
      "desc": "Où semble se trouver votre reflet dans un miroir plan ? Avec une vitre transparente et deux pièces de monnaie, mesurez la position de l’image, puis découvrez pourquoi l’écriture paraît inversée dans un miroir et pourquoi les ambulances portent des lettres à l’envers. Expliqué simplement.",
      "definition": "L’image dans un miroir plan semble se trouver derrière le miroir, à la même distance que celle de l’objet devant le miroir ; elle a la même taille que l’objet et elle est droite. Elle se forme parce que la lumière réfléchie par le miroir arrive dans l’œil comme si elle venait d’un seul point situé derrière le miroir.",
      "level": "À partir du collège (la fin de l’école primaire peut essayer)",
      "minutes": "25 minutes",
      "materials": "Une plaque de verre ou d’acrylique transparent (la vitre d’un petit cadre ou une plaque d’acrylique transparente, dont les bords sont recouverts de ruban adhésif), deux pièces de monnaie identiques, une règle, une feuille de papier, un crayon, un miroir à main, une feuille avec de grandes lettres et un adulte (c’est l’adulte qui manipule le verre).",
      "curriculum": "Le programme de sciences du collège en Corée du Sud (« Lumière et ondes ») enseigne la loi de la réflexion et l’utilise pour expliquer pourquoi un miroir plan forme une image ([9과10-02]). Cela décrit le programme coréen ; dans votre pays, cela peut varier.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "Une vitre transparente reflète ce qui est devant elle comme un miroir, et on peut aussi voir à travers elle ce qui se trouve de l’autre côté. Cela permet de mesurer où l’image semble se trouver."
        ],
        [
          "h3",
          "1. Mesurer où est l’image de la pièce"
        ],
        [
          "ol",
          [
            "Avec la règle, tracez une ligne droite au milieu de la feuille et dressez la vitre bien droite sur cette ligne. Un adulte la tient pour qu’elle ne tombe pas, ou vous la calez avec des trombones ou de la pâte à modeler. Utilisez une vitre dont les bords sont recouverts de ruban adhésif.",
            "Posez la pièce A devant la vitre, d’un côté de la ligne, et mesurez la distance entre la ligne et la pièce. Par exemple, 6 cm.",
            "Éclairez bien le côté de la pièce A et laissez la zone derrière la vitre dans la pénombre. Regardez la pièce A de face. Vous voyez l’image de la pièce dans le verre, et elle semble se trouver derrière le verre.",
            "Posez la pièce B, identique à la pièce A, derrière la vitre. Regardez à travers le verre et cherchez l’endroit où la pièce B coïncide avec l’image de la pièce A. Si vous bougez un peu la tête à gauche et à droite et que les deux pièces restent alignées, c’est le bon endroit.",
            "Mesurez la distance entre la ligne et la pièce B. Vous trouvez une valeur très proche de 6 cm."
          ]
        ],
        [
          "note",
          "<strong>Sécurité</strong> : le verre peut se casser et ses bords peuvent être coupants. Un adulte le manipule, et on utilise une vitre dont les bords sont recouverts de ruban adhésif. Une plaque d’acrylique est plus sûre. Ne touchez pas le verre cassé : prévenez un adulte."
        ],
        [
          "h3",
          "2. Pourquoi l’écriture paraît-elle inversée ?"
        ],
        [
          "ol",
          [
            "Écrivez « AMBULANCE » ou votre prénom en grandes lettres sur une feuille de papier.",
            "Dressez un miroir contre un mur ou sur une table. Tenez la feuille à côté de votre tête, l’écriture tournée vers le miroir, et regardez dans le miroir. L’écriture paraît inversée.",
            "Observez bien l’écriture dans le miroir. Vérifiez si elle est seulement échangée de gauche à droite ou si elle est aussi à l’envers de haut en bas. Tenue ainsi, la feuille garde le haut et le bas."
          ]
        ],
        [
          "h2",
          "Ce qui s’est passé"
        ],
        [
          "p",
          "Un miroir renvoie la lumière selon la loi de la <a href=\"/fr/learn/reflection/\">réflexion de la lumière</a>. La lumière part dans toutes les directions d’un point de la pièce A ; une partie atteint le miroir et se réfléchit avec un angle de réflexion égal à l’angle d’incidence, puis entre dans votre œil. Votre œil et votre cerveau prolongent la lumière en ligne droite vers l’arrière, dans la direction d’où elle arrive, si bien que toute la lumière réfléchie semble venir d’un seul point derrière le miroir. Si vous prolongez les rayons réfléchis vers l’arrière, derrière le miroir, ils se croisent vraiment en un point, et c’est là qu’apparaît l’<strong>image</strong>."
        ],
        [
          "p",
          "Ce point est derrière le miroir à la même distance que celle de la pièce A devant le miroir. C’est pourquoi, dans l’expérience 1, la pièce B coïncidait avec l’image à la même distance de la ligne. L’image a aussi la même taille et elle est droite. Aucune lumière ne vient réellement de derrière le miroir : si vous teniez une feuille de papier à cet endroit, aucune image ne s’y formerait. Une telle image s’appelle une <strong>image virtuelle</strong>."
        ],
        [
          "p",
          "L’écriture paraît inversée parce qu’un miroir inverse la direction qui va vers le miroir et en vient. Le côté tourné vers le miroir apparaît dans le miroir comme un côté tourné vers vous, comme si on avait retourné la feuille, et l’écriture paraît donc échangée de gauche à droite. Tenue ainsi, la feuille garde le haut et le bas. Dans les pays anglophones, le mot « AMBULANCE » écrit à l’envers sur l’avant d’une ambulance l’est pour que le conducteur qui la précède puisse le lire à l’endroit dans son rétroviseur."
        ],
        [
          "h3",
          "Une confusion fréquente"
        ],
        [
          "p",
          "On dit souvent qu’un miroir échange la gauche et la droite mais pas le haut et le bas. Plus exactement, il échange l’avant et l’arrière, selon la direction perpendiculaire au miroir. Si vous levez la main droite, l’image lève la main du même côté que la vôtre. Mais l’image ressemble à une personne qui vous fait face, et nous y voyons sa main gauche, pas sa main droite. C’est pourquoi on dit que la gauche et la droite sont échangées."
        ],
        [
          "h2",
          "Où le voit-on ?"
        ],
        [
          "ul",
          [
            "<strong>Miroirs de salle de bains et de magasins de vêtements</strong> : pour vous voir en entier, un miroir de la moitié de votre taille suffit. Vous approcher ou vous éloigner ne change pas ce que vous pouvez voir.",
            "<strong>Lettres sur les ambulances</strong> : écrites à l’envers pour se lire à l’endroit dans le rétroviseur de la voiture qui précède.",
            "<strong>Rétroviseurs de voiture</strong> : la lumière des voitures qui arrivent derrière se réfléchit sur le miroir et entre dans vos yeux.",
            "<strong>Périscopes</strong> : deux miroirs dévient la lumière deux fois pour que vous puissiez voir par-dessus un obstacle."
          ]
        ],
        [
          "h2",
          "Une scène du jeu"
        ],
        [
          "p",
          "PRISM, le puzzle de lumière d’A Driven, a des miroirs dans le chapitre 1, « Réflexion ». Chaque miroir est placé en diagonale dans une case, et un appui le fait passer de la forme « / » à la forme « \\ ». Les faisceaux avancent seulement vers le haut, le bas, la gauche ou la droite : ils arrivent donc toujours sur un miroir avec un angle de 45 degrés et tournent d’un angle droit. Le jeu dessine seulement le chemin de la lumière. Il ne montre jamais d’image dans un miroir ni rien qui semble se trouver derrière."
        ],
        [
          "p",
          "La façon dont les miroirs font tourner les faisceaux dans le jeu est expliquée sur la page <a href=\"/fr/learn/reflection/\">la réflexion de la lumière</a>, pourquoi une image se forme est expliqué dans « Ce qui s’est passé » sur cette page, et vous pouvez faire tourner les miroirs vous-même dans le <a href=\"/fr/daily/\">puzzle de lumière du jour</a>."
        ]
      ],
      "check": [
        {
          "q": "Un objet est à 6 cm devant un miroir plan. Où semble se trouver son image ?",
          "a": "À environ 6 cm derrière le miroir. L’image est derrière le miroir à la même distance que celle de l’objet devant le miroir, et elle a la même taille."
        },
        {
          "q": "Pourquoi dit-on que l’image dans un miroir plan est virtuelle ?",
          "a": "Parce qu’aucune lumière ne vient réellement du point situé derrière le miroir où l’image semble se trouver. C’est seulement le point où les rayons réfléchis se croisent quand on les prolonge vers l’arrière. Si on place une feuille ou un écran à cet endroit, aucune image n’apparaît."
        },
        {
          "q": "Pourquoi le mot écrit sur l’avant d’une ambulance est-il écrit à l’envers ?",
          "a": "Parce qu’un miroir inverse l’avant et l’arrière : dans le rétroviseur de la voiture qui précède, l’écriture se lit dans le bon sens."
        },
        {
          "q": "Quelle longueur doit avoir un miroir pour montrer tout votre corps ?",
          "a": "La moitié de votre taille suffit, à condition que son bord supérieur soit au niveau du point milieu entre vos yeux et le haut de votre tête, ou plus haut, et son bord inférieur au niveau du point milieu entre vos yeux et vos pieds, ou plus bas."
        }
      ],
      "differs": [
        "Le jeu ne montre jamais d’image dans un miroir. Il dessine seulement le chemin de la lumière, pas ce qui semble se trouver derrière le miroir.",
        "Les miroirs du jeu sont en diagonale dans une case et les faisceaux n’avancent que dans quatre directions, si bien qu’ils tournent toujours d’exactement 90 degrés. Un miroir plan réfléchit la lumière arrivant sous n’importe quel angle, avec un angle de réflexion égal à l’angle d’incidence.",
        "Les miroirs du jeu réfléchissent la lumière des deux côtés. Un miroir domestique est une vitre avec une couche de métal derrière, si bien qu’un seul côté fait office de miroir.",
        "Cette page ne traite que des miroirs plans. Elle ne traite pas les images dans les miroirs concaves ou convexes, ni le calcul de la taille de l’image."
      ]
    },

    "id": {
      "title": "Bayangan pada cermin datar",
      "seoTitle": "Bayangan pada cermin datar: di mana letak bayangan dan mengapa tulisan terbalik | PRISM",
      "subtitle": "Percobaan kaca bening dan tulisan · konsep pelajaran sains",
      "desc": "Di mana bayangan kita tampak berada pada cermin datar? Dengan sekeping kaca bening dan dua koin, kita mengukur letak bayangan, lalu mencari tahu mengapa tulisan tampak terbalik di cermin dan mengapa huruf di depan ambulans ditulis terbalik. Dijelaskan dengan mudah.",
      "definition": "Bayangan pada cermin datar tampak berada di belakang cermin dengan jarak yang sama seperti jarak benda di depan cermin. Ukurannya sama dengan bendanya dan tegak. Bayangan ini terbentuk karena cahaya yang dipantulkan cermin masuk ke mata seolah-olah datang dari satu titik di belakang cermin.",
      "level": "SMP ke atas (siswa SD kelas atas juga bisa mencoba)",
      "minutes": "25 menit",
      "materials": "Sekeping kaca bening atau akrilik bening (kaca dari bingkai foto kecil atau lembaran akrilik bening, tepinya dibungkus selotip), dua koin yang sama, penggaris, selembar kertas, pensil, cermin tangan, selembar kertas bertulisan besar, dan 1 orang dewasa (kaca ditangani oleh orang dewasa).",
      "curriculum": "Dalam kurikulum sains SMP di Korea (“Cahaya dan gelombang”), siswa mempelajari hukum pemantulan dan memakainya untuk menjelaskan mengapa cermin datar membentuk bayangan ([9과10-02]).",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Kaca bening memantulkan benda di depannya seperti cermin, tetapi kita juga bisa melihat tembus ke sisi belakangnya. Dengan sifat ini, kita bisa mengukur sendiri di mana bayangan tampak berada."
        ],
        [
          "h3",
          "1. Mengukur letak bayangan koin"
        ],
        [
          "ol",
          [
            "Buat satu garis lurus di tengah kertas dengan penggaris, lalu berdirikan kaca tegak lurus di atas garis itu. Orang dewasa memegangi kaca agar tidak roboh, atau mengganjalnya dengan klip atau plastisin. Pakai kaca yang tepinya sudah dibungkus selotip.",
            "Letakkan koin A di depan kaca, di satu sisi garis, lalu ukur jarak dari garis ke koin. Misalnya 6 cm.",
            "Buat sisi koin A terang dan area di belakang kaca agak gelap. Lihat koin A dari depan. Di dalam kaca tampak bayangan koin, dan bayangan itu terlihat berada di belakang kaca.",
            "Letakkan koin B yang sama di belakang kaca. Lihat melalui kaca dan cari posisi saat koin B tampak berimpit dengan bayangan koin A. Jika kepalamu digeser sedikit ke kiri dan kanan dan kedua koin tetap tampak berimpit, posisi itu sudah tepat.",
            "Ukur jarak dari garis ke koin B. Hasilnya sangat dekat dengan 6 cm."
          ]
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: kaca bisa pecah dan tepinya bisa tajam. Orang dewasa yang menanganinya, dan pakailah kaca yang tepinya sudah dibungkus selotip. Lembaran akrilik lebih aman. Jangan sentuh pecahan kaca; beri tahu orang dewasa."
        ],
        [
          "h3",
          "2. Mengapa tulisan tampak terbalik?"
        ],
        [
          "ol",
          [
            "Tulis “AMBULANS” atau namamu dengan huruf besar di selembar kertas.",
            "Tegakkan cermin di dinding atau di atas meja. Pegang kertas di samping kepalamu dengan sisi tulisan menghadap cermin, lalu lihat ke cermin. Tulisan tampak terbalik.",
            "Perhatikan tulisan di cermin dengan saksama. Periksa apakah tulisan hanya bertukar kiri dan kanan, atau juga terbalik atas bawah. Dengan cara memegang seperti ini, atas dan bawah tetap sama."
          ]
        ],
        [
          "h2",
          "Apa yang terjadi?"
        ],
        [
          "p",
          "Cermin memantulkan cahaya menurut hukum <a href=\"/id/learn/reflection/\">pemantulan cahaya</a>. Dari satu titik pada koin A, cahaya menyebar ke segala arah. Sebagian mengenai cermin dan dipantulkan dengan sudut pantul yang sama dengan sudut datang, lalu masuk ke mata. Mata dan otak kita menelusuri cahaya secara lurus ke arah asalnya, sehingga semua cahaya pantul itu terasa datang dari satu titik di belakang cermin. Jika sinar pantul diperpanjang ke belakang cermin, sinar-sinar itu memang bertemu di satu titik, dan titik itulah letak <strong>bayangan</strong>."
        ],
        [
          "p",
          "Titik ini berada di belakang cermin, sejauh koin A berada di depan cermin. Itulah sebabnya pada percobaan 1, koin B yang berimpit dengan bayangan berada pada jarak yang sama dari garis. Bayangan juga berukuran sama dan tegak. Tidak ada cahaya yang benar-benar keluar dari balik cermin, jadi jika kertas diletakkan di titik itu, bayangan tidak terbentuk di kertas. Bayangan seperti ini disebut <strong>bayangan maya</strong>."
        ],
        [
          "p",
          "Tulisan tampak terbalik karena cermin membalik arah depan dan belakang, yaitu arah yang tegak lurus terhadap cermin. Sisi kertas yang menghadap cermin tampak di cermin sebagai sisi yang menghadap kita, seperti kertas yang dibalik, sehingga tulisan tampak bertukar kiri dan kanan (tulisan cermin). Dengan cara memegang seperti ini, atas dan bawah tetap sama. Di negara berbahasa Inggris, tulisan “AMBULANCE” di bagian depan ambulans ditulis terbalik kiri dan kanan agar bisa dibaca dengan benar lewat kaca spion kendaraan di depannya."
        ],
        [
          "h3",
          "Salah kaprah yang umum"
        ],
        [
          "p",
          "Orang sering mengatakan cermin menukar kiri dan kanan tetapi tidak menukar atas dan bawah. Lebih tepatnya, cermin menukar depan dan belakang, sepanjang garis yang tegak lurus terhadap cermin. Jika kamu mengangkat tangan kananmu, bayangan mengangkat tangan di sisi yang sama dengan sisimu. Hanya saja bayangan tampak seperti orang yang berdiri menghadap kita, dan kita menganggapnya mengangkat tangan kiri, bukan tangan kanannya. Karena itu kita bilang kiri dan kanan tertukar."
        ],
        [
          "h2",
          "Di mana kita melihatnya?"
        ],
        [
          "ul",
          [
            "<strong>Cermin kamar mandi dan toko pakaian</strong>: untuk melihat seluruh tubuh, cermin setinggi setengah tinggi badan sudah cukup. Berdiri lebih dekat atau lebih jauh tidak mengubah bagian yang bisa kita lihat.",
            "<strong>Tulisan di depan ambulans</strong>: ditulis terbalik agar terbaca benar di kaca spion kendaraan di depannya.",
            "<strong>Kaca spion mobil</strong>: cahaya dari kendaraan di belakang dipantulkan oleh cermin dan masuk ke mata kita.",
            "<strong>Periskop</strong>: dua cermin membelokkan cahaya dua kali sehingga kita bisa melihat ke balik penghalang."
          ]
        ],
        [
          "h2",
          "Adegan dalam game"
        ],
        [
          "p",
          "PRISM, puzzle cahaya dari A Driven, memiliki cermin di bab 1, “Reflect” (memantulkan). Setiap cermin diletakkan diagonal di dalam satu petak, dan jika diketuk, bentuknya berganti antara “/” dan “\\”. Cahaya hanya bergerak ke atas, bawah, kiri, atau kanan, sehingga selalu mengenai cermin dengan sudut 45 derajat dan berbelok 90 derajat. Game hanya menggambar jalur cahaya. Game tidak pernah menampilkan bayangan di dalam cermin atau sesuatu yang tampak berada di belakangnya."
        ],
        [
          "p",
          "Bagaimana cermin membelokkan cahaya dalam game ada di halaman <a href=\"/id/learn/reflection/\">pemantulan cahaya</a>, mengapa bayangan terbentuk ada di bagian “Apa yang terjadi?” pada halaman ini, dan kamu bisa memutar cermin sendiri di <a href=\"/id/daily/\">puzzle cahaya hari ini</a>."
        ]
      ],
      "check": [
        {
          "q": "Sebuah benda berada 6 cm di depan cermin datar. Di mana bayangannya tampak berada?",
          "a": "Sekitar 6 cm di belakang cermin. Bayangan berada di belakang cermin sejauh benda berada di depannya, dan ukurannya sama."
        },
        {
          "q": "Mengapa bayangan pada cermin datar disebut bayangan maya?",
          "a": "Karena tidak ada cahaya yang benar-benar keluar dari titik di belakang cermin tempat bayangan itu tampak berada. Titik itu hanyalah tempat bertemunya sinar pantul jika diperpanjang ke belakang. Jadi kertas atau layar yang diletakkan di sana tidak menampilkan bayangan."
        },
        {
          "q": "Mengapa tulisan di depan ambulans ditulis terbalik?",
          "a": "Cermin membalik depan dan belakang, jadi di kaca spion kendaraan di depannya, tulisan itu terbaca dengan benar."
        },
        {
          "q": "Berapa panjang cermin yang diperlukan agar seluruh tubuh terlihat?",
          "a": "Setengah tinggi badan sudah cukup, asalkan tepi atas cermin berada di titik tengah antara mata dan puncak kepala atau lebih tinggi, dan tepi bawahnya berada di titik tengah antara mata dan ujung kaki atau lebih rendah."
        }
      ],
      "differs": [
        "Dalam game tidak ada bayangan di dalam cermin. Game hanya menggambar jalur cahaya, bukan sesuatu yang tampak berada di balik cermin.",
        "Cermin dalam game diletakkan diagonal di satu petak dan cahaya hanya bergerak ke empat arah, jadi cahaya selalu berbelok tepat 90 derajat. Cermin datar memantulkan cahaya dari sudut mana pun dengan sudut pantul yang sama dengan sudut datang.",
        "Cermin dalam game memantulkan cahaya dari kedua sisi. Cermin di rumah adalah kaca dengan lapisan logam di belakangnya, sehingga hanya satu sisi yang berfungsi sebagai cermin.",
        "Halaman ini hanya membahas cermin datar. Bayangan pada cermin cekung atau cermin cembung dan perhitungan ukuran bayangan tidak dibahas."
      ]
    },

    "de": {
      "title": "Bilder im ebenen Spiegel",
      "seoTitle": "Bild im ebenen Spiegel: Wo ist das Spiegelbild und warum steht Schrift verkehrt? | PRISM",
      "subtitle": "Versuch mit einer Glasscheibe und Schrift · Schulstoff Naturwissenschaften",
      "desc": "Wo scheint dein Spiegelbild in einem ebenen Spiegel zu sein? Mit einer klaren Glasscheibe und zwei Münzen misst du, wo das Bild liegt, und erfährst, warum Schrift im Spiegel verkehrt aussieht und warum auf Rettungswagen Schrift spiegelverkehrt steht. Einfach erklärt.",
      "definition": "Das Bild in einem ebenen Spiegel scheint so weit hinter dem Spiegel zu liegen, wie der Gegenstand davor steht. Es ist genauso groß wie der Gegenstand und aufrecht. Es entsteht, weil das vom Spiegel zurückgeworfene Licht ins Auge fällt, als käme es aus einem einzigen Punkt hinter dem Spiegel.",
      "level": "Ab Sekundarstufe I (ältere Grundschulkinder können es auch probieren)",
      "minutes": "25 Minuten",
      "materials": "Eine klare Glasscheibe oder Acrylglasscheibe (das Glas aus einem kleinen Bilderrahmen oder eine klare Acrylplatte, die Kanten mit Klebeband umwickelt), zwei gleiche Münzen, ein Lineal, ein Blatt Papier, ein Bleistift, ein Handspiegel, ein Blatt mit großer Schrift und ein Erwachsener (der Erwachsene übernimmt die Glasscheibe).",
      "curriculum": "Im naturwissenschaftlichen Lehrplan der koreanischen Sekundarstufe I (Mittelstufe) („Licht und Wellen“) wird das Reflexionsgesetz behandelt und damit erklärt, warum ein ebener Spiegel ein Bild erzeugt ([9과10-02]). Das ist ein koreanischer Lehrplanbezug; wie das Thema in deinem Land geregelt ist, kann abweichen.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Eine klare Glasscheibe spiegelt Dinge davor wie ein Spiegel, und du kannst gleichzeitig hindurch auf die andere Seite sehen. Damit kannst du selbst messen, wo das Bild zu liegen scheint."
        ],
        [
          "h3",
          "1. Messen, wo das Bild der Münze liegt"
        ],
        [
          "ol",
          [
            "Zieh mit dem Lineal eine gerade Linie mitten über das Papier und stell die Scheibe senkrecht auf diese Linie. Ein Erwachsener hält sie fest oder stützt sie mit Klammern oder Knete, damit sie nicht umfällt. Nimm eine Scheibe, deren Kanten mit Klebeband umwickelt sind.",
            "Leg Münze A vor die Scheibe, auf eine Seite der Linie, und miss den Abstand von der Linie bis zur Münze. Zum Beispiel 6 cm.",
            "Mach die Seite mit Münze A hell und den Bereich hinter der Scheibe dunkler. Schau von vorn auf Münze A. Im Glas siehst du ein Bild der Münze, und es scheint hinter dem Glas zu liegen.",
            "Leg die gleiche Münze B hinter die Scheibe. Schau durch das Glas und such die Stelle, an der Münze B mit dem Bild von Münze A zusammenfällt. Wenn du den Kopf ein wenig nach links und rechts bewegst und die beiden Münzen weiterhin zusammenfallen, ist es die richtige Stelle.",
            "Miss den Abstand von der Linie bis zu Münze B. Er liegt sehr nahe bei 6 cm."
          ]
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Glas kann zerbrechen und die Kanten können scharf sein. Ein Erwachsener übernimmt die Scheibe, und du nimmst eine Scheibe, deren Kanten mit Klebeband umwickelt sind. Eine Acrylplatte ist sicherer. Fass zerbrochenes Glas nicht an; sag einem Erwachsenen Bescheid."
        ],
        [
          "h3",
          "2. Warum sieht Schrift verkehrt aus?"
        ],
        [
          "ol",
          [
            "Schreib „KRANKENWAGEN“ oder deinen Namen in großen Buchstaben auf ein Blatt Papier.",
            "Stell einen Spiegel an eine Wand oder auf einen Tisch. Halte das Papier neben deinen Kopf, die Schrift zum Spiegel gewandt, und schau in den Spiegel. Die Schrift sieht verkehrt aus.",
            "Sieh dir die Schrift im Spiegel genau an. Prüfe, ob sie nur links und rechts vertauscht ist oder auch auf dem Kopf steht. So gehalten, bleiben oben und unten gleich."
          ]
        ],
        [
          "h2",
          "Was ist passiert?"
        ],
        [
          "p",
          "Ein Spiegel wirft Licht nach dem Gesetz der <a href=\"/de/learn/reflection/\">Reflexion des Lichts</a> zurück. Von einem Punkt auf Münze A geht Licht in alle Richtungen aus. Ein Teil trifft den Spiegel und wird so zurückgeworfen, dass Reflexionswinkel und Einfallswinkel gleich sind, und fällt dann ins Auge. Augen und Gehirn verfolgen das Licht geradlinig in die Richtung zurück, aus der es kommt, deshalb scheint das ganze reflektierte Licht aus einem einzigen Punkt hinter dem Spiegel zu kommen. Verlängert man die reflektierten Strahlen hinter den Spiegel, treffen sie sich tatsächlich in einem Punkt, und dieser Punkt ist der Ort des <strong>Bildes</strong>."
        ],
        [
          "p",
          "Dieser Punkt liegt so weit hinter dem Spiegel, wie Münze A davor liegt. Deshalb lag im Versuch 1 Münze B, die mit dem Bild zusammenfiel, im gleichen Abstand von der Linie. Das Bild ist außerdem genauso groß und aufrecht. Hinter dem Spiegel kommt in Wirklichkeit kein Licht her. Hält man also ein Blatt Papier an diese Stelle, entsteht darauf kein Bild. Ein solches Bild heißt <strong>virtuelles Bild</strong>."
        ],
        [
          "p",
          "Die Schrift sieht verkehrt aus, weil ein Spiegel die Richtung vertauscht, die in den Spiegel hinein und aus ihm heraus zeigt, also vorn und hinten, senkrecht zum Spiegel. Die Seite, die zum Spiegel zeigt, erscheint im Spiegel als Seite, die zu dir zeigt, so als wäre das Papier umgedreht worden, und deshalb wirkt die Schrift links und rechts vertauscht (Spiegelschrift). So gehalten, bleiben oben und unten gleich. Auf englischsprachigen Rettungswagen steht „AMBULANCE“ vorn spiegelverkehrt: Die Schrift ist so geschrieben, dass der Fahrer davor sie im Rückspiegel richtig lesen kann."
        ],
        [
          "h3",
          "Ein verbreitetes Missverständnis"
        ],
        [
          "p",
          "Oft heißt es, ein Spiegel vertausche links und rechts, aber nicht oben und unten. Genauer gesagt vertauscht er vorn und hinten, entlang der Richtung senkrecht zum Spiegel. Wenn du die rechte Hand hebst, hebt das Spiegelbild die Hand auf derselben Seite wie du. Aber das Spiegelbild sieht aus wie eine Person, die dir gegenübersteht, und wir lesen es als deren linke Hand, nicht als deren rechte. Deshalb sagen wir, links und rechts seien vertauscht."
        ],
        [
          "h2",
          "Wo siehst du das?"
        ],
        [
          "ul",
          [
            "<strong>Spiegel im Bad und im Bekleidungsgeschäft</strong>: Um den ganzen Körper zu sehen, reicht ein Spiegel von halber Körpergröße. Ob du näher oder weiter weg stehst, ändert nichts daran, was du siehst.",
            "<strong>Schrift auf Rettungswagen</strong>: spiegelverkehrt geschrieben, damit sie im Rückspiegel des Autos davor richtig zu lesen ist.",
            "<strong>Rückspiegel am Auto</strong>: Licht von den Fahrzeugen hinter dir wird am Spiegel zurückgeworfen und fällt in dein Auge.",
            "<strong>Periskope</strong>: Zwei Spiegel lenken das Licht zweimal um, sodass man über ein Hindernis hinwegsehen kann."
          ]
        ],
        [
          "h2",
          "Eine Szene aus dem Spiel"
        ],
        [
          "p",
          "Das Lichtpuzzle PRISM von A Driven hat in Kapitel 1, „Reflect“ (reflektieren), Spiegel. Jeder Spiegel liegt diagonal in einem Feld, und mit einem Tippen wechselt er zwischen der Form „/“ und der Form „\\“. Lichtstrahlen laufen nur nach oben, unten, links oder rechts, treffen den Spiegel also immer unter 45 Grad und werden um 90 Grad umgelenkt. Das Spiel zeichnet nur den Weg des Lichts. Es zeigt nie ein Bild im Spiegel oder etwas, das scheinbar dahinter liegt."
        ],
        [
          "p",
          "Wie die Spiegel im Spiel Lichtstrahlen umlenken, steht auf der Seite <a href=\"/de/learn/reflection/\">Reflexion des Lichts</a>, warum ein Bild entsteht, unter „Was ist passiert?“ auf dieser Seite, und im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a> kannst du die Spiegel selbst drehen."
        ]
      ],
      "check": [
        {
          "q": "Ein Gegenstand steht 6 cm vor einem ebenen Spiegel. Wo scheint sein Bild zu liegen?",
          "a": "Etwa 6 cm hinter dem Spiegel. Das Bild liegt so weit hinter dem Spiegel, wie der Gegenstand davor steht, und ist genauso groß."
        },
        {
          "q": "Warum nennt man das Bild im ebenen Spiegel ein virtuelles Bild?",
          "a": "Weil von dem Punkt hinter dem Spiegel, an dem das Bild zu liegen scheint, in Wirklichkeit kein Licht ausgeht. Es ist nur der Punkt, an dem sich die reflektierten Strahlen treffen, wenn man sie nach hinten verlängert. Hält man dort Papier oder einen Schirm hin, zeigt sich kein Bild."
        },
        {
          "q": "Warum steht die Schrift vorn auf einem Rettungswagen spiegelverkehrt?",
          "a": "Ein Spiegel vertauscht vorn und hinten. Im Rückspiegel des Autos davor lässt sich die Schrift deshalb richtig lesen."
        },
        {
          "q": "Wie lang muss ein Spiegel sein, damit man sich ganz sieht?",
          "a": "Halbe Körpergröße reicht, solange seine Oberkante auf oder über der Mitte zwischen Augen und Scheitel liegt und seine Unterkante auf oder unter der Mitte zwischen Augen und Füßen."
        }
      ],
      "differs": [
        "Im Spiel gibt es kein Bild im Spiegel. Es zeichnet nur den Weg des Lichts, nicht das, was scheinbar hinter dem Spiegel liegt.",
        "Spiegel im Spiel liegen diagonal in einem Feld, und Lichtstrahlen laufen nur in vier Richtungen, sie werden also immer genau um 90 Grad umgelenkt. Ein ebener Spiegel wirft Licht aus jedem Winkel so zurück, dass Reflexionswinkel und Einfallswinkel gleich sind.",
        "Spiegel im Spiel werfen Licht von beiden Seiten zurück. Ein Spiegel zu Hause ist Glas mit einer Metallschicht auf der Rückseite, also spiegelt nur eine Seite.",
        "Diese Seite behandelt nur ebene Spiegel. Bilder in Hohlspiegeln und Wölbspiegeln und die Berechnung der Bildgröße werden nicht behandelt."
      ]
    },

    "pt-BR": {
      "title": "Imagens em um espelho plano",
      "seoTitle": "Imagem em espelho plano: onde está o reflexo e por que a escrita aparece invertida | PRISM",
      "subtitle": "Experimento com uma placa de vidro transparente e escrita · conceito de ciências",
      "desc": "Onde o seu reflexo parece estar em um espelho plano? Com uma placa de vidro transparente e duas moedas, meça onde fica a imagem e descubra por que a escrita aparece invertida no espelho e por que as ambulâncias têm letras ao contrário. Explicado de forma simples.",
      "definition": "A imagem em um espelho plano parece estar atrás do espelho, à mesma distância que o objeto está na frente dele. Ela tem o mesmo tamanho do objeto e é direita. Ela se forma porque a luz refletida no espelho entra no olho como se viesse de um único ponto atrás do espelho.",
      "level": "A partir dos anos finais do Ensino Fundamental (alunos mais velhos dos anos iniciais também podem tentar)",
      "minutes": "25 minutos",
      "materials": "Uma placa de vidro transparente ou de acrílico (o vidro de um porta-retrato pequeno ou uma placa de acrílico transparente, com as bordas envolvidas em fita adesiva), duas moedas iguais, uma régua, uma folha de papel, um lápis, um espelho de mão, uma folha com letras grandes e um adulto (o adulto manuseia o vidro).",
      "curriculum": "No currículo de ciências do ensino fundamental da Coreia (“Luz e ondas”), estuda-se a lei da reflexão e usa-se essa lei para explicar por que um espelho plano forma uma imagem ([9과10-02]). Esta é uma referência ao currículo coreano; a forma como o tema aparece no seu currículo pode ser diferente.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "Uma placa de vidro transparente reflete o que está na frente dela como um espelho, e ao mesmo tempo deixa você ver o outro lado. Com isso, você mesmo pode medir onde a imagem parece estar."
        ],
        [
          "h3",
          "1. Medir onde está a imagem da moeda"
        ],
        [
          "ol",
          [
            "Trace com a régua uma linha reta no meio da folha e coloque a placa em pé, na vertical, sobre essa linha. Um adulto a segura firme ou a apoia com clipes ou massinha para ela não cair. Use uma placa com as bordas envolvidas em fita adesiva.",
            "Coloque a moeda A na frente da placa, de um lado da linha, e meça a distância da linha até a moeda. Por exemplo, 6 cm.",
            "Deixe o lado da moeda A bem iluminado e a área atrás da placa mais escura. Olhe a moeda A de frente. Dentro do vidro aparece uma imagem da moeda, e ela parece estar atrás do vidro.",
            "Coloque a moeda B, igual à primeira, atrás da placa. Olhe através do vidro e procure o ponto em que a moeda B coincide com a imagem da moeda A. Se você mexer um pouco a cabeça para a esquerda e para a direita e as duas moedas continuarem coincidindo, esse é o ponto certo.",
            "Meça a distância da linha até a moeda B. O resultado fica muito perto de 6 cm."
          ]
        ],
        [
          "note",
          "<strong>Segurança</strong>: o vidro pode quebrar e as bordas podem ser afiadas. Um adulto o manuseia, e você usa uma placa com as bordas envolvidas em fita adesiva. Uma placa de acrílico é mais segura. Não toque em vidro quebrado; avise um adulto."
        ],
        [
          "h3",
          "2. Por que a escrita parece invertida?"
        ],
        [
          "ol",
          [
            "Escreva “AMBULÂNCIA” ou o seu nome com letras grandes numa folha de papel.",
            "Apoie um espelho na parede ou sobre a mesa. Segure o papel ao lado da cabeça, com a escrita virada para o espelho, e olhe no espelho. A escrita parece invertida.",
            "Observe com atenção a escrita no espelho. Verifique se ela só trocou de esquerda para direita ou se também ficou de cabeça para baixo. Segurando o papel assim, o em cima e o embaixo continuam iguais."
          ]
        ],
        [
          "h2",
          "O que aconteceu?"
        ],
        [
          "p",
          "Um espelho devolve a luz de acordo com a lei da <a href=\"/pt-BR/learn/reflection/\">reflexão da luz</a>. De um ponto da moeda A, a luz sai em todas as direções. Uma parte atinge o espelho e é refletida com o ângulo de reflexão igual ao ângulo de incidência, e então entra no olho. Nossos olhos e nosso cérebro seguem a luz em linha reta de volta para a direção de onde ela chega, por isso toda a luz refletida parece vir de um único ponto atrás do espelho. Se você prolongar os raios refletidos para trás do espelho, eles realmente se encontram num ponto, e esse ponto é onde aparece a <strong>imagem</strong>."
        ],
        [
          "p",
          "Esse ponto está atrás do espelho, à mesma distância que a moeda A está na frente dele. É por isso que, no experimento 1, a moeda B que coincidiu com a imagem ficou à mesma distância da linha. A imagem também tem o mesmo tamanho e é direita. Na verdade, não sai luz nenhuma de trás do espelho, então, se você puser uma folha de papel nesse ponto, nenhuma imagem se forma nela. Uma imagem assim se chama <strong>imagem virtual</strong>."
        ],
        [
          "p",
          "A escrita parece invertida porque o espelho troca o sentido que aponta para dentro e para fora dele, isto é, a frente e o fundo, na direção perpendicular ao espelho. O lado do papel virado para o espelho aparece no espelho como um lado virado para você, como se o papel tivesse sido girado, e por isso a escrita parece trocada entre esquerda e direita (escrita em espelho). Segurando o papel assim, o em cima e o embaixo continuam iguais. Em países de língua inglesa, a palavra “AMBULANCE” na frente de uma ambulância é escrita invertida. A escrita é feita assim para que o motorista do carro da frente consiga lê-la direito no retrovisor."
        ],
        [
          "h3",
          "Uma confusão comum"
        ],
        [
          "p",
          "Muita gente diz que o espelho troca a esquerda e a direita, mas não o em cima e o embaixo. Mais exatamente, ele troca a frente e o fundo, ao longo da direção perpendicular ao espelho. Se você levanta a mão direita, a imagem levanta a mão do mesmo lado que a sua. Só que a imagem parece uma pessoa de frente para você, e a gente a interpreta como se levantasse a mão esquerda dela, não a direita. É por isso que dizemos que esquerda e direita foram trocadas."
        ],
        [
          "h2",
          "Onde vemos isso?"
        ],
        [
          "ul",
          [
            "<strong>Espelhos de banheiro e de loja de roupas</strong>: para ver o corpo inteiro, basta um espelho com metade da sua altura. Ficar mais perto ou mais longe não muda o que você enxerga.",
            "<strong>Letras na frente das ambulâncias</strong>: escritas invertidas para serem lidas corretamente no retrovisor do carro da frente.",
            "<strong>Retrovisores de carro</strong>: a luz dos veículos que vêm atrás é refletida no espelho e entra nos seus olhos.",
            "<strong>Periscópios</strong>: dois espelhos desviam a luz duas vezes, e assim dá para ver por cima de um obstáculo."
          ]
        ],
        [
          "h2",
          "Uma cena do jogo"
        ],
        [
          "p",
          "O quebra-cabeça de luz PRISM, da A Driven, tem espelhos no capítulo 1, “Reflect” (refletir). Cada espelho fica na diagonal dentro de uma casa e, quando você toca nele, ele alterna entre a forma “/” e a forma “\\”. Os feixes de luz só andam para cima, para baixo, para a esquerda ou para a direita, então sempre atingem o espelho a 45 graus e viram 90 graus. O jogo desenha apenas o caminho da luz. Ele nunca mostra uma imagem dentro do espelho nem algo que pareça estar atrás dele."
        ],
        [
          "p",
          "Como os espelhos desviam os feixes no jogo está na página sobre <a href=\"/pt-BR/learn/reflection/\">a reflexão da luz</a>, por que uma imagem se forma está em “O que aconteceu?” nesta página, e você pode girar os espelhos você mesmo no <a href=\"/pt-BR/daily/\">quebra-cabeça de luz do dia</a>."
        ]
      ],
      "check": [
        {
          "q": "Um objeto está a 6 cm na frente de um espelho plano. Onde a imagem dele parece estar?",
          "a": "A cerca de 6 cm atrás do espelho. A imagem está atrás do espelho à mesma distância que o objeto está na frente, e tem o mesmo tamanho."
        },
        {
          "q": "Por que a imagem em um espelho plano é chamada de imagem virtual?",
          "a": "Porque nenhuma luz realmente sai do ponto atrás do espelho onde a imagem parece estar. Ele é apenas o ponto em que os raios refletidos se encontram quando prolongados para trás. Por isso, um papel ou um anteparo colocado ali não mostra imagem."
        },
        {
          "q": "Por que a palavra na frente de uma ambulância é escrita invertida?",
          "a": "O espelho troca a frente e o fundo, então, no retrovisor do carro da frente, a escrita pode ser lida do jeito certo."
        },
        {
          "q": "Qual deve ser o comprimento de um espelho para mostrar o corpo inteiro?",
          "a": "Metade da sua altura basta, desde que a borda de cima fique no ponto médio entre os olhos e o topo da cabeça ou acima dele, e a borda de baixo no ponto médio entre os olhos e os pés ou abaixo dele."
        }
      ],
      "differs": [
        "No jogo, não há imagem dentro do espelho. Ele desenha apenas o caminho da luz, não o que parece estar atrás do espelho.",
        "Os espelhos do jogo ficam na diagonal dentro de uma casa e os feixes só andam em quatro direções, então sempre viram exatamente 90 graus. Um espelho plano reflete a luz que chega de qualquer ângulo com o ângulo de reflexão igual ao ângulo de incidência.",
        "Os espelhos do jogo refletem a luz pelos dois lados. Um espelho de casa é um vidro com uma camada de metal atrás, então só um lado funciona como espelho.",
        "Esta página trata apenas de espelhos planos. Não tratamos das imagens em espelhos côncavos ou convexos nem do cálculo do tamanho da imagem."
      ]
    },

    vi: {
      title: 'Ảnh tạo bởi gương phẳng',
      seoTitle: 'Ảnh tạo bởi gương phẳng: ảnh ở đâu và vì sao chữ bị đảo ngược | PRISM',
      subtitle: 'Thí nghiệm tấm kính trong suốt và chữ viết · khái niệm trong môn học',
      desc: 'Hình phản chiếu trong gương phẳng có vẻ nằm ở đâu? Dùng một tấm kính trong suốt và hai đồng xu để đo vị trí của ảnh, rồi tìm hiểu vì sao chữ trông bị đảo ngược trong gương và vì sao xe cứu thương có chữ viết ngược. Giải thích cho bạn từ 12 tuổi trở lên.',
      definition: 'Ảnh tạo bởi gương phẳng có vẻ nằm sau gương một khoảng bằng khoảng cách từ vật đến gương ở phía trước, cùng kích thước với vật và thẳng đứng. Ảnh hình thành vì ánh sáng phản xạ từ gương đi vào mắt bạn như thể nó đến từ một điểm duy nhất phía sau gương.',
      level: 'từ THCS trở lên (học sinh tiểu học lớp trên có thể thử)',
      minutes: '25 phút',
      materials: 'Một tấm kính hoặc tấm acrylic trong suốt (kính của một khung ảnh nhỏ, hoặc một tấm acrylic trong suốt, các cạnh được dán băng dính), hai đồng xu giống hệt nhau, một cây thước, một tờ giấy, một cây bút chì, một chiếc gương cầm tay, một tờ giấy có viết chữ lớn và một người lớn (người lớn cầm tấm kính).',
      curriculum: 'Trong môn khoa học THCS của Hàn Quốc (“Ánh sáng và sóng”), học sinh học định luật phản xạ và dùng nó để giải thích vì sao gương phẳng tạo ra ảnh ([9과10-02]). Đây là tham chiếu đến chương trình của Hàn Quốc; cách chủ đề này xuất hiện trong chương trình của bạn có thể khác.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Một tấm kính trong suốt phản chiếu các vật phía trước như một chiếc gương, và bạn cũng nhìn xuyên qua nó sang phía bên kia. Điều đó cho phép bạn đo xem ảnh có vẻ nằm ở đâu.'],
        ['h3', '1. Đo vị trí ảnh của đồng xu'],
        ['ol', [
          'Dùng thước kẻ một đường thẳng ngang giữa tờ giấy và dựng tấm kính thẳng đứng trên đường đó. Người lớn giữ cho nó vững, hoặc đỡ nó bằng kẹp hay đất nặn. Hãy dùng tấm kính có các cạnh đã được dán băng dính.',
          'Đặt đồng xu A ở phía trước tấm kính, về một bên của đường kẻ, và đo khoảng cách từ đường kẻ đến đồng xu. Ví dụ, 6 cm.',
          'Làm cho phía đồng xu A sáng và vùng phía sau tấm kính mờ tối. Nhìn đồng xu A từ phía trước. Bạn thấy một ảnh của đồng xu trong kính, và ảnh có vẻ nằm sau tấm kính.',
          'Đặt đồng xu B giống hệt phía sau tấm kính. Nhìn qua kính và tìm chỗ mà đồng xu B thẳng hàng với ảnh của đồng xu A. Nếu bạn di chuyển đầu một chút sang trái và phải mà hai đồng xu vẫn thẳng hàng, đó là đúng chỗ.',
          'Đo khoảng cách từ đường kẻ đến đồng xu B. Kết quả rất gần 6 cm.',
        ]],
        ['note', '<strong>An toàn</strong>: Kính có thể vỡ và các cạnh có thể sắc. Người lớn cầm nó, và bạn dùng tấm kính có các cạnh được dán băng dính. Tấm acrylic an toàn hơn. Không chạm vào kính vỡ; hãy báo người lớn.'],
        ['h3', '2. Vì sao chữ trông bị đảo ngược?'],
        ['ol', [
          'Viết “AMBULANCE” hoặc tên của bạn bằng chữ lớn trên một tờ giấy.',
          'Dựng một chiếc gương lên tường hoặc bàn. Cầm tờ giấy cạnh đầu với mặt có chữ hướng về phía gương, rồi nhìn vào gương. Chữ trông bị đảo ngược.',
          'Nhìn kỹ chữ trong gương. Kiểm tra xem nó chỉ bị đổi trái sang phải, hay bị lộn ngược cả lên xuống. Khi cầm như vậy, trên và dưới vẫn giữ nguyên.',
        ]],

        ['h2', 'Điều gì đã xảy ra?'],
        ['p', 'Một chiếc gương gửi ánh sáng trở lại theo định luật <a href="/vi/learn/reflection/">phản xạ</a>. Ánh sáng rời một điểm trên đồng xu A theo mọi hướng, và một phần đập vào gương và bị phản xạ với góc phản xạ bằng góc tới, rồi đi vào mắt bạn. Mắt và não bạn lần ngược ánh sáng theo một đường thẳng từ hướng nó tới, nên tất cả ánh sáng phản xạ có vẻ đến từ một điểm duy nhất phía sau gương. Nếu bạn kéo dài các tia phản xạ về phía sau gương, chúng thật sự gặp nhau tại một điểm, và điểm đó là nơi <strong>ảnh</strong> xuất hiện.'],
        ['p', 'Điểm đó nằm sau gương một khoảng bằng khoảng cách từ đồng xu A đến gương ở phía trước. Đó là lý do trong thí nghiệm 1, đồng xu B thẳng hàng với ảnh ở cùng khoảng cách tính từ đường kẻ. Ảnh cũng cùng kích thước và thẳng đứng. Không có ánh sáng nào thật sự đến từ phía sau gương, nên nếu bạn đặt một tờ giấy ở chỗ đó, sẽ không có ảnh nào hiện trên nó. Một ảnh như vậy gọi là <strong>ảnh ảo</strong>.'],
        ['p', 'Chữ trông bị đảo ngược vì gương lật hướng đi vào và đi ra khỏi gương. Mặt hướng về phía gương hiện trong gương như một mặt hướng về phía bạn, như thể tờ giấy đã bị xoay lại, nên chữ trông bị đổi từ trái sang phải. Khi cầm như vậy, trên và dưới vẫn giữ nguyên. Ở các nước nói tiếng Anh, chữ “AMBULANCE” viết ngược ở phía trước xe cứu thương được viết sao cho người lái xe phía trước đọc đúng nó trong gương chiếu hậu.'],
        ['h3', 'Một nhầm lẫn thường gặp'],
        ['p', 'Mọi người thường nói gương đổi trái và phải nhưng không đổi trên và dưới. Chính xác hơn, nó đổi trước và sau, dọc theo đường vuông góc với gương. Nếu bạn giơ tay phải lên, ảnh giơ tay ở cùng phía với bạn. Nhưng ảnh trông như một người đang quay mặt về phía bạn, và ta đọc đó là tay trái của người ấy, không phải tay phải. Đó là lý do ta nói trái và phải bị đổi.'],

        ['h2', 'Bạn thấy nó ở đâu?'],
        ['ul', [
          '<strong>Gương trong nhà tắm và cửa hàng quần áo</strong>: để thấy cả người, một chiếc gương dài bằng nửa chiều cao của bạn là đủ. Đứng gần hơn hay xa hơn không làm khác đi những gì bạn thấy.',
          '<strong>Chữ trên xe cứu thương</strong>: viết ngược để đọc đúng trong gương chiếu hậu của xe phía trước.',
          '<strong>Gương chiếu hậu của ô tô</strong>: ánh sáng từ các xe phía sau phản xạ khỏi gương và đi vào mắt bạn.',
          '<strong>Kính tiềm vọng</strong>: hai chiếc gương bẻ ánh sáng hai lần để bạn nhìn qua một vật cản.',
        ]],

        ['h2', 'Trong trò chơi'],
        ['p', 'PRISM, một trò chơi giải đố ánh sáng của A Driven, có gương ở chương 1, “Reflect” (phản xạ). Mỗi chiếc gương nằm chéo trong một ô, và chạm vào nó sẽ đổi giữa hình “/” và hình “\\”. Các tia chỉ đi lên, xuống, trái hoặc phải, nên chúng luôn gặp gương ở góc 45 độ và rẽ một góc vuông. Trò chơi chỉ vẽ đường đi của ánh sáng. Nó không bao giờ cho thấy ảnh trong gương hay bất cứ thứ gì có vẻ nằm phía sau gương.'],
        ['p', 'Cách gương làm các tia rẽ trong trò chơi nằm ở trang <a href="/vi/learn/reflection/">Sự phản xạ ánh sáng</a>, vì sao ảnh hình thành nằm ở mục “Điều gì đã xảy ra?” trên trang này, và bạn có thể tự xoay gương trong <a href="/vi/daily/">câu đố mỗi ngày</a>.'],
      ],
      check: [
        {
          q: 'Một vật cách gương phẳng 6 cm ở phía trước. Ảnh của nó có vẻ nằm ở đâu?',
          a: 'Khoảng 6 cm sau gương. Ảnh nằm sau gương một khoảng bằng khoảng cách từ vật đến gương ở phía trước, và có cùng kích thước.',
        },
        {
          q: 'Vì sao ảnh tạo bởi gương phẳng được gọi là ảnh ảo?',
          a: 'Không có ánh sáng nào thật sự đến từ điểm phía sau gương nơi ảnh có vẻ nằm. Đó chỉ là điểm các tia phản xạ gặp nhau khi kéo dài ngược lại. Vì vậy đặt giấy hay màn chắn ở đó không hiện ảnh nào.',
        },
        {
          q: 'Vì sao chữ ở phía trước xe cứu thương được viết ngược?',
          a: 'Gương lật trước và sau, nên trong gương chiếu hậu của xe phía trước, chữ được đọc đúng chiều.',
        },
        {
          q: 'Gương phải dài bao nhiêu để thấy cả người bạn?',
          a: 'Nửa chiều cao của bạn là đủ, miễn là mép trên của nó ở ngang hoặc cao hơn điểm giữa từ mắt đến đỉnh đầu, và mép dưới ở ngang hoặc thấp hơn điểm giữa từ mắt đến bàn chân.',
        },
      ],
      differs: [
        'Trò chơi không bao giờ cho thấy ảnh trong gương. Nó chỉ vẽ đường đi của ánh sáng, không vẽ thứ có vẻ nằm phía sau gương.',
        'Gương trong trò chơi nằm chéo trong một ô và các tia chỉ đi theo bốn hướng, nên chúng luôn rẽ đúng 90 độ. Một gương phẳng phản xạ ánh sáng từ mọi góc với góc phản xạ bằng góc tới.',
        'Gương trong trò chơi phản xạ ánh sáng từ cả hai mặt. Một chiếc gương trong nhà là kính có lớp phủ kim loại ở mặt sau, nên chỉ một mặt hoạt động như gương.',
        'Trang này chỉ nói về gương phẳng. Nó không nói về ảnh trong gương cầu lõm hay lồi, hay cách tính kích thước ảnh.',
      ],
    },

    it: {
      title: 'Le immagini negli specchi piani',
      seoTitle: 'Immagini negli specchi piani: dov’è il riflesso e perché la scrittura risulta invertita | PRISM',
      subtitle: 'Esperimento con una lastra di vetro trasparente e della scrittura · concetto scolastico',
      desc: 'Dove sembra trovarsi il tuo riflesso in uno specchio piano? Usa una lastra di vetro trasparente e due monete per misurare dove si trova l’immagine, e scopri perché la scrittura sembra invertita nello specchio e perché le ambulanze hanno la scritta al contrario. Spiegato per chi ha almeno 12 anni.',
      definition: 'L’immagine in uno specchio piano appare dietro lo specchio a una distanza pari a quella a cui l’oggetto si trova davanti, ha le stesse dimensioni dell’oggetto ed è dritta. Si forma perché la luce riflessa dallo specchio entra nel tuo occhio come se provenisse da un unico punto dietro lo specchio.',
      level: 'scuola secondaria di primo grado e oltre (la primaria, classi alte, può provare)',
      minutes: '25 minuti',
      materials: 'Una lastra di vetro o di acrilico trasparente (il vetro di una piccola cornice, oppure un foglio di acrilico trasparente, con i bordi coperti di nastro), due monete uguali, un righello, un foglio di carta, una matita, uno specchietto a mano, un foglio con una scritta grande e un adulto (l’adulto maneggia il vetro).',
      curriculum: 'Nella scuola secondaria di primo grado coreana, in scienze (“Luce e onde”), si insegna la legge della riflessione e la si usa per spiegare perché uno specchio piano forma un’immagine ([9과10-02]). È un riferimento al curricolo coreano; il modo in cui l’argomento compare nel tuo curricolo può essere diverso.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Una lastra di vetro trasparente riflette le cose che ha davanti come uno specchio, e puoi anche vedere attraverso di essa dall’altra parte. Questo ti permette di misurare dove sembra trovarsi l’immagine.'],
        ['h3', '1. Misura dove si trova l’immagine della moneta'],
        ['ol', [
          'Traccia con il righello una linea retta in mezzo al foglio e metti la lastra in piedi sulla linea. Un adulto la tiene ferma, oppure la sostiene con delle mollette o della plastilina. Usa una lastra con i bordi coperti di nastro.',
          'Metti la moneta A davanti alla lastra, da un lato della linea, e misura la distanza dalla linea alla moneta. Per esempio, 6 cm.',
          'Illumina bene il lato della moneta A e lascia in penombra la zona dietro la lastra. Guarda la moneta A da davanti. Vedi un’immagine della moneta nel vetro, e sembra trovarsi dietro il vetro.',
          'Metti la moneta B, uguale, dietro la lastra. Guarda attraverso il vetro e trova il punto in cui la moneta B si allinea con l’immagine della moneta A. Se muovi un po’ la testa a sinistra e a destra e le due monete restano allineate, quello è il punto giusto.',
          'Misura la distanza dalla linea alla moneta B. Viene molto vicina a 6 cm.',
        ]],
        ['note', '<strong>Sicurezza</strong>: il vetro può rompersi e i suoi bordi possono essere affilati. Lo maneggia un adulto, e tu usi una lastra con i bordi coperti di nastro. Un foglio di acrilico è più sicuro. Non toccare il vetro rotto; avvisa un adulto.'],
        ['h3', '2. Perché la scrittura sembra invertita?'],
        ['ol', [
          'Scrivi “AMBULANCE” o il tuo nome a lettere grandi su un foglio di carta.',
          'Appoggia uno specchio a una parete o su un tavolo. Tieni il foglio accanto alla testa con la scritta rivolta verso lo specchio e guarda nello specchio. La scritta sembra invertita.',
          'Guarda bene la scritta nello specchio. Controlla se è scambiata solo da sinistra a destra, o anche capovolta. Tenuto così, l’alto e il basso restano uguali.',
        ]],

        ['h2', 'Che cosa è successo?'],
        ['p', 'Uno specchio rimanda indietro la luce secondo la legge della <a href="/it/learn/reflection/">riflessione</a>. La luce parte da un punto della moneta A in tutte le direzioni, e una parte colpisce lo specchio e viene riflessa con l’angolo di riflessione uguale all’angolo di incidenza, poi entra nel tuo occhio. I tuoi occhi e il tuo cervello ripercorrono la luce all’indietro lungo una retta a partire dalla direzione da cui arriva, quindi tutta la luce riflessa sembra provenire da un unico punto dietro lo specchio. Se prolunghi i raggi riflessi all’indietro dietro lo specchio, si incontrano davvero in un punto, e quel punto è dove compare l’<strong>immagine</strong>.'],
        ['p', 'Quel punto si trova dietro lo specchio alla stessa distanza a cui la moneta A si trova davanti. Per questo, nell’esperimento 1, la moneta B si allineava con l’immagine alla stessa distanza dalla linea. L’immagine ha anche le stesse dimensioni ed è dritta. Dalla parte posteriore dello specchio non arriva in realtà nessuna luce, quindi se tenessi un foglio di carta in quel punto, non vi si formerebbe nessuna immagine. Un’immagine di questo tipo si chiama <strong>immagine virtuale</strong>.'],
        ['p', 'La scrittura sembra invertita perché uno specchio inverte la direzione che entra ed esce dallo specchio. Il lato rivolto verso lo specchio appare nello specchio come un lato rivolto verso di te, come se il foglio fosse stato girato, quindi la scrittura sembra invertita da sinistra a destra. Tenuto così, l’alto e il basso restano uguali. Nei paesi anglofoni, la scritta “AMBULANCE” al contrario sul davanti di un’ambulanza è scritta in modo che chi guida davanti la legga correttamente nello specchietto retrovisore.'],
        ['h3', 'Una confusione comune'],
        ['p', 'Si dice spesso che uno specchio scambia destra e sinistra ma non l’alto e il basso. Più precisamente, scambia davanti e dietro, lungo la linea perpendicolare allo specchio. Se alzi la mano destra, l’immagine alza la mano dallo stesso lato della tua. Ma l’immagine sembra una persona rivolta verso di te, e la leggiamo come la sua mano sinistra, non la destra. Per questo diciamo che destra e sinistra sono scambiate.'],

        ['h2', 'Dove lo vedi'],
        ['ul', [
          '<strong>Specchi del bagno e dei negozi di abbigliamento</strong>: per vederti tutto intero basta uno specchio alto la metà di te. Stare più vicino o più lontano non cambia ciò che vedi.',
          '<strong>Le scritte sulle ambulanze</strong>: scritte al contrario per essere lette correttamente nello specchietto retrovisore dell’auto che sta davanti.',
          '<strong>Specchietti retrovisori delle auto</strong>: la luce delle auto che stanno dietro si riflette sullo specchio ed entra nei tuoi occhi.',
          '<strong>Periscopi</strong>: due specchi piegano la luce due volte così puoi vedere oltre un ostacolo.',
        ]],

        ['h2', 'Nel gioco'],
        ['p', 'PRISM, un gioco di puzzle di luce di A Driven, ha gli specchi nel capitolo 1, “Reflect” (riflettere). Ogni specchio sta in diagonale in una casella, e toccarlo alterna una forma “/” e una forma “\\”. I raggi viaggiano solo in alto, in basso, a sinistra o a destra, quindi incontrano sempre uno specchio a 45 gradi e girano di un angolo retto. Il gioco disegna solo il percorso della luce. Non mostra mai un’immagine in uno specchio o qualcosa che sembri trovarsi dietro.'],
        ['p', 'Come gli specchi girano i raggi nel gioco è nella pagina sulla <a href="/it/learn/reflection/">riflessione della luce</a>, perché si forma un’immagine è sotto “Che cosa è successo?” in questa pagina, e puoi girare tu stesso gli specchi nell’<a href="/it/daily/">enigma del giorno</a>.'],
      ],
      check: [
        {
          q: 'Un oggetto si trova a 6 cm davanti a uno specchio piano. Dove sembra trovarsi la sua immagine?',
          a: 'A circa 6 cm dietro lo specchio. L’immagine si trova dietro lo specchio alla stessa distanza a cui l’oggetto si trova davanti, e ha le stesse dimensioni.',
        },
        {
          q: 'Perché l’immagine in uno specchio piano si chiama immagine virtuale?',
          a: 'Dal punto dietro lo specchio in cui sembra trovarsi l’immagine non arriva in realtà nessuna luce. È solo il punto in cui i raggi riflessi si incontrano se prolungati all’indietro. Quindi tenere lì un foglio o uno schermo non mostra nessuna immagine.',
        },
        {
          q: 'Perché la parola sul davanti di un’ambulanza è scritta al contrario?',
          a: 'Uno specchio inverte davanti e dietro, quindi nello specchietto retrovisore dell’auto che sta davanti la scritta si legge nel verso giusto.',
        },
        {
          q: 'Quanto deve essere lungo uno specchio per mostrarti tutto intero?',
          a: 'Basta la metà della tua altezza, purché il suo bordo superiore sia alla pari o sopra il punto medio tra i tuoi occhi e la sommità della testa, e il suo bordo inferiore alla pari o sotto il punto medio tra i tuoi occhi e i piedi.',
        },
      ],
      differs: [
        'Il gioco non mostra mai un’immagine in uno specchio. Disegna solo il percorso della luce, non ciò che sembra trovarsi dietro lo specchio.',
        'Gli specchi del gioco stanno in diagonale in una casella e i raggi viaggiano solo in quattro direzioni, quindi girano sempre esattamente di 90 gradi. Uno specchio piano riflette la luce da qualsiasi angolo con l’angolo di riflessione uguale all’angolo di incidenza.',
        'Gli specchi del gioco riflettono la luce da entrambi i lati. Uno specchio di casa è un vetro con un rivestimento metallico sul retro, quindi funziona da specchio solo un lato.',
        'Questa pagina tratta solo gli specchi piani. Non tratta le immagini negli specchi concavi o convessi, né il calcolo delle dimensioni dell’immagine.',
      ],
    },

    tr: {
      title: 'Düz aynada görüntü',
      seoTitle: 'Düz ayna görüntüsü: yansıma nerede ve yazı neden ters görünür | PRISM',
      subtitle: 'Şeffaf bir cam levha ve yazı deneyi · ders konusu',
      desc: 'Düz bir aynada yansımanın nerede olduğu sanılır? Görüntünün yerini ölçmek için şeffaf bir cam levha ve iki bozuk para kullan; yazının aynada neden ters göründüğünü ve ambulansların neden ters yazı taşıdığını öğren. 12 yaş ve üzeri için anlatılmıştır.',
      definition: 'Düz aynadaki görüntü, nesnenin aynanın önünde olduğu kadar uzaklıkta aynanın arkasındaymış gibi görünür; nesneyle aynı boydadır ve dik durur. Aynadan yansıyan ışık gözüne, aynanın arkasındaki tek bir noktadan gelmiş gibi girdiği için oluşur.',
      level: 'ortaokul ve üzeri (ilkokul üst sınıflar da deneyebilir)',
      minutes: '25 dakika',
      materials: 'Şeffaf bir cam ya da akrilik levha (küçük bir çerçevenin camı ya da şeffaf bir akrilik levha; kenarları bantla sarılı), iki özdeş bozuk para, bir cetvel, bir tabaka kâğıt, bir kurşun kalem, bir el aynası, büyük harflerle yazılmış bir kâğıt ve bir yetişkin (camı yetişkin tutar).',
      curriculum: 'Güney Kore ortaokul fen dersinde (“Işık ve dalgalar”) yansıma yasası öğretilir ve düz aynanın neden görüntü oluşturduğunu açıklamak için kullanılır ([9과10-02]). Bu, Kore müfredatına bir göndermedir; konunun senin müfredatında nasıl yer aldığı farklı olabilir.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Şeffaf bir cam levha, önündeki şeyleri ayna gibi yansıtır ve içinden öbür tarafı da görebilirsin. Bu, görüntünün nerede olduğunu ölçmene izin verir.'],
        ['h3', '1. Madeni paranın görüntüsünün yerini ölç'],
        ['ol', [
          'Cetvelle kâğıdın ortasından düz bir çizgi çiz ve levhayı çizgi üzerine dik olarak dikey koy. Bir yetişkin onu sabit tutsun ya da kıskaç ya da oyun hamuruyla desteklesin. Kenarları bantla sarılı bir levha kullan.',
          'A parasını levhanın önüne, çizginin bir yanına koy ve çizgiden paraya olan uzaklığı ölç. Örneğin 6 cm.',
          'A parasının olduğu tarafı aydınlık, levhanın arkasını loş yap. A parasına önden bak. Camda paranın bir görüntüsünü görürsün ve görüntü camın arkasındaymış gibi görünür.',
          'Özdeş B parasını levhanın arkasına koy. Camdan bakıp B parasının A parasının görüntüsüyle aynı hizaya geldiği yeri bul. Başını biraz sola ve sağa oynattığında iki para aynı hizada kalıyorsa doğru yerdir.',
          'Çizgiden B parasına olan uzaklığı ölç. 6 cm’ye çok yakın çıkar.',
        ]],
        ['note', '<strong>Güvenlik</strong>: Cam kırılabilir ve kenarları keskin olabilir. Onu bir yetişkin tutsun ve sen kenarları bantla sarılı bir levha kullan. Akrilik levha daha güvenlidir. Kırık cama dokunma; bir yetişkine haber ver.'],
        ['h3', '2. Yazı neden ters görünür?'],
        ['ol', [
          'Bir kâğıda büyük harflerle “AMBULANCE” ya da adını yaz.',
          'Bir aynayı duvara ya da masaya dayayarak dik tut. Kâğıdı yazı aynaya bakacak şekilde başının yanında tut ve aynaya bak. Yazı ters görünür.',
          'Aynadaki yazıya dikkatle bak. Yalnızca soldan sağa mı değiştiğini, yoksa baş aşağı da mı olduğunu kontrol et. Bu şekilde tutunca yukarı ve aşağı aynı kalır.',
        ]],

        ['h2', 'Ne oldu?'],
        ['p', 'Ayna ışığı <a href="/tr/learn/reflection/">yansıma</a> yasasına göre geri gönderir. Işık A parasının bir noktasından her yöne çıkar; bir kısmı aynaya çarpar ve yansıma açısı gelme açısına eşit olacak şekilde yansır, sonra gözüne girer. Gözlerin ve beynin ışığı geldiği yönden düz bir çizgi boyunca geriye doğru izler; bu yüzden yansıyan ışığın hepsi aynanın arkasındaki tek bir noktadan geliyormuş gibi görünür. Yansıyan ışınları aynanın arkasına doğru uzatırsan gerçekten bir noktada kesişirler ve o nokta <strong>görüntünün</strong> göründüğü yerdir.'],
        ['p', 'O nokta, A parasının aynanın önünde olduğu kadar uzaklıkta aynanın arkasındadır. Bu yüzden 1. deneyde B parası, çizgiden aynı uzaklıkta görüntüyle aynı hizaya geldi. Görüntü ayrıca aynı boydadır ve diktir. Aynanın arkasından gerçekte hiç ışık gelmez; bu yüzden o noktaya bir kâğıt tutsan üzerinde görüntü oluşmaz. Böyle bir görüntüye <strong>sanal görüntü</strong> denir.'],
        ['p', 'Yazı ters görünür, çünkü ayna, aynanın içine ve dışına doğru olan yönü ters çevirir. Aynaya bakan yüz aynada sana bakan bir yüz olarak görünür; sanki kâğıt döndürülmüş gibi. Bu yüzden yazı soldan sağa ters görünür. Bu şekilde tutunca yukarı ve aşağı aynı kalır. İngilizce konuşulan ülkelerde bir ambulansın önündeki ters “AMBULANCE” yazısı, öndeki sürücünün onu dikiz aynasında doğru okuyabilmesi için böyle yazılır.'],
        ['h3', 'Sık yapılan bir karıştırma'],
        ['p', 'İnsanlar sık sık aynanın sağı ve solu değiştirdiğini ama yukarıyı ve aşağıyı değiştirmediğini söyler. Daha doğrusu ayna, aynaya dik doğru boyunca ön ile arkayı değiştirir. Sağ elini kaldırırsan görüntü seninle aynı taraftaki elini kaldırır. Ama görüntü sana dönük bir kişi gibi görünür ve biz onu o kişinin sağ eli değil sol eli olarak okuruz. Sağın ve solun değiştiğini söylememizin nedeni budur.'],

        ['h2', 'Nerede görürsün?'],
        ['ul', [
          '<strong>Banyo ve giysi mağazası aynaları</strong>: bütün vücudunu görmek için boyunun yarısı kadar bir ayna yeter. Daha yakın ya da daha uzak durmak görebildiklerini değiştirmez.',
          '<strong>Ambulanslardaki yazılar</strong>: öndeki aracın dikiz aynasında doğru okunsun diye ters yazılır.',
          '<strong>Arabaların dikiz aynaları</strong>: arkadaki arabalardan gelen ışık aynadan yansır ve gözlerine girer.',
          '<strong>Periskoplar</strong>: iki ayna ışığı iki kez kırarak bir engelin üstünden görmeni sağlar.',
        ]],

        ['h2', 'Oyunda'],
        ['p', 'A Driven’ın ışık bulmacası oyunu PRISM’de aynalar 1. bölüm “Reflect” (yansıt) bölümündedir. Her ayna bir karenin içinde çapraz durur ve dokunmak “/” şekli ile “\\” şekli arasında geçiş yapar. Işınlar yalnızca yukarı, aşağı, sola ya da sağa gider; bu yüzden aynaya her zaman 45 derecelik açıyla çarparlar ve dik açıyla dönerler. Oyun yalnızca ışığın yolunu çizer. Aynadaki bir görüntüyü ya da arkada gibi görünen herhangi bir şeyi asla göstermez.'],
        ['p', 'Oyunda aynaların ışınları nasıl çevirdiği <a href="/tr/learn/reflection/">Işığın yansıması</a> sayfasındadır, görüntünün neden oluştuğu bu sayfada “Ne oldu?” altındadır ve aynaları <a href="/tr/daily/">günün bulmacası</a>nda kendin çevirebilirsin.'],
      ],
      check: [
        {
          q: 'Bir nesne düz aynanın 6 cm önünde. Görüntüsü nerede gibi görünür?',
          a: 'Aynanın yaklaşık 6 cm arkasında. Görüntü, nesnenin aynanın önünde olduğu kadar uzaklıkta aynanın arkasındadır ve aynı boydadır.',
        },
        {
          q: 'Düz aynadaki görüntüye neden sanal görüntü denir?',
          a: 'Görüntünün olduğu sanılan, aynanın arkasındaki noktadan gerçekte hiç ışık gelmez. O, yansıyan ışınların geriye doğru uzatıldığında kesiştiği noktadır. Bu yüzden oraya kâğıt ya da perde tutmak hiçbir görüntü göstermez.',
        },
        {
          q: 'Bir ambulansın önündeki sözcük neden ters yazılır?',
          a: 'Ayna ön ile arkayı ters çevirir; bu yüzden öndeki aracın dikiz aynasında yazı doğru yönde okunur.',
        },
        {
          q: 'Bütün vücudunu göstermesi için bir aynanın ne kadar uzun olması gerekir?',
          a: 'Boyunun yarısı yeter; yeter ki üst kenarı gözlerin ile başının tepesi arasındaki orta noktanın hizasında ya da üstünde, alt kenarı da gözlerin ile ayaklarının arasındaki orta noktanın hizasında ya da altında olsun.',
        },
      ],
      differs: [
        'Oyun aynadaki bir görüntüyü asla göstermez. Yalnızca ışığın yolunu çizer; aynanın arkasında gibi görünen şeyi çizmez.',
        'Oyundaki aynalar bir karenin içinde çapraz durur ve ışınlar yalnızca dört yönde gider; bu yüzden her zaman tam 90 derece dönerler. Düz bir ayna ışığı her açıdan, yansıma açısı gelme açısına eşit olacak şekilde yansıtır.',
        'Oyundaki aynalar ışığı iki yüzden de yansıtır. Evdeki bir ayna, arkasında metal kaplama olan camdır; bu yüzden yalnızca bir yüzü ayna olarak çalışır.',
        'Bu sayfa yalnızca düz aynaları ele alır. İçbükey ya da dışbükey aynalardaki görüntüleri ya da görüntü boyunun hesaplanmasını ele almaz.',
      ],
    },

    'zh-Hant': {
      title: '平面鏡成像',
      seoTitle: '平面鏡成像：鏡子裡的像在哪裡，為什麼看起來左右相反 | PRISM',
      subtitle: '透明玻璃板和文字實驗 · 課本概念',
      desc: '平面鏡裡的像，看起來在鏡子後面的什麼位置？用透明玻璃板和硬幣量一量像的位置，再弄明白為什麼字在鏡子裡會反過來，以及為什麼英語系國家的救護車前面會寫著反過來的字。適合 12 歲以上的讀者。',
      definition: '平面鏡成的像，看起來在鏡子後面，與鏡子的距離和物體到鏡子的距離相等，大小和物體相同，而且是正立的。這是因為鏡子反射的光進入眼睛時，看起來像是從鏡子後面的一個點發出的，所以形成了像。',
      level: '國中生以上（國小高年級也可以嘗試）',
      minutes: '25 分鐘',
      materials: '透明玻璃板或壓克力板（小相框的玻璃或透明壓克力板，邊緣用膠帶包好）1 塊、相同的硬幣 2 枚、尺、紙、鉛筆、手持小鏡子、寫有大字的紙、大人 1 位（玻璃板由大人拿取）。',
      curriculum: '韓國國中科學（「光與波」）會學習光的反射定律，並用它來解釋平面鏡為什麼會成像（[9과10-02]）。這是在說明韓國的課程，這個主題在你所在地區的課程中怎麼安排，可能會不一樣。',
      body: [
        ['h2', '小實驗'],
        ['p', '透明的玻璃板像鏡子一樣能映出前面的東西，同時也能看到後面。利用這個性質，可以親自量出鏡子裡的像看起來在什麼位置。'],
        ['h3', '1. 量量鏡子裡硬幣的位置'],
        ['ol', [
          '在紙的正中間用尺畫一條直線，把玻璃板垂直地豎立在那條線上。請大人扶住玻璃板，不要讓它倒下，或用迴紋針或黏土支撐。要使用邊緣已用膠帶包好的玻璃板。',
          '在玻璃板前面（線的一側）放上硬幣 A，量出線到硬幣的距離。例如 6 cm。',
          '讓硬幣 A 這一側亮一點，玻璃板後面暗一點。從玻璃板前面看硬幣 A。玻璃裡會看到硬幣的像，而且像看起來在玻璃的後面。',
          '在玻璃板後面放上相同的硬幣 B。透過玻璃找出硬幣 B 和硬幣 A 的像幾乎重疊在一起的位置。就算頭稍微往左右移動，兩枚硬幣看起來仍然重疊，就是正確的位置。',
          '量出線到硬幣 B 的距離。結果會非常接近 6 cm。',
        ]],
        ['note', '<strong>安全</strong>：玻璃板可能會破，邊緣也可能很鋒利。請由大人拿取，並使用邊緣已用膠帶包好的。使用壓克力板會更安全。碰到破掉的玻璃，不要用手去摸，要告訴大人。'],
        ['h3', '2. 字為什麼看起來是反的'],
        ['ol', [
          '在紙上用大字寫下「AMBULANCE」或你的名字。',
          '把鏡子立在牆邊或桌上。把紙拿在頭的旁邊，讓有字的那一面朝向鏡子，然後看鏡子裡。鏡子裡的字看起來是翻轉過來的。',
          '仔細看鏡子裡的字。確認這樣拿的時候，字是只有左右對調，還是上下也顛倒了。上下是不變的。',
        ]],

        ['h2', '發生了什麼事'],
        ['p', '鏡子依照<a href="/zh-Hant/learn/reflection/">光的反射</a>定律把光反射回來。從硬幣 A 上某一點向四面八方發出的光，有一部分照到鏡子，各自以入射角等於反射角的方式反射，進入眼睛。我們的眼睛和大腦會把光沿著來的方向的反方向筆直地延伸去看，所以覺得反射的光好像全都來自鏡子後面的一個點。把反射的光在鏡子後面倒著延長，真的會交在一個點，那個點就是<strong>像</strong>的位置。'],
        ['p', '這個點在鏡子後面，和硬幣 A 在鏡子前面的距離一樣遠。這就是實驗 1 中，硬幣 B 和像重疊的位置到線的距離相同的原因。像的大小也相同，而且是正立的。光並不是真的從鏡子後面發出來，所以把紙放在那個位置，像也不會成在紙上。這樣的像稱為<strong>虛像</strong>。'],
        ['p', '字看起來是反的，是因為鏡子把前後的方向翻轉了。鏡子只會對換與鏡面垂直方向的前後。朝向鏡子的那一面字，在鏡子裡看起來是朝向我們的那一面。就像把紙前後翻過來看，字變成左右互換的樣子（鏡像文字），而這樣拿著的紙，上下維持不變。在英語系國家，救護車前面寫的左右反過來的「AMBULANCE」，是為了讓前車的駕駛從後視鏡看時能夠正確讀出來。'],
        ['h3', '常見的誤解'],
        ['p', '人們常說鏡子會對調左右、不會對調上下，但更準確地說，鏡子對調的是與鏡面垂直的前後。舉起右手時，鏡子裡的人也是舉起和我們同一側的手。只是鏡子裡的人看起來像是面對著我們站著的人，所以我們會覺得他舉起的不是右手而是左手。所以才會說左右對調了。'],

        ['h2', '生活中的例子'],
        ['ul', [
          '<strong>廁所、服飾店的鏡子</strong>：要看到全身，鏡子只要有身高一半的長度就夠了。靠近鏡子或遠離鏡子，看到的範圍都一樣。',
          '<strong>救護車前面的字</strong>：為了讓前車從後視鏡看時字能直接讀出來，字是左右反過來寫的。',
          '<strong>汽車的後視鏡</strong>：後方來車的光被鏡子反射後進入眼睛。',
          '<strong>潛望鏡</strong>：用兩面鏡子把光轉折兩次，看到障礙物的另一邊。',
        ]],

        ['h2', '遊戲裡的場景'],
        ['p', 'A Driven 的光線謎題 PRISM 的第 1 章「反射」裡有鏡子。鏡子斜放在一格之中，點一下就會在「/」和「\\」的形狀之間切換。光只會朝上、下、左、右前進，所以總是以 45 度碰到鏡子，並轉折 90 度。遊戲只畫出光走過的路徑，不會出現鏡子裡的像，也不會出現鏡子後面的樣子。'],
        ['p', '遊戲裡鏡子讓光轉折的樣子在<a href="/zh-Hant/learn/reflection/">光的反射</a>頁面，像為什麼會形成的原因在這一頁的「發生了什麼事」，在<a href="/zh-Hant/daily/">每日謎題</a>裡可以親手轉動鏡子。'],
      ],
      check: [
        {
          q: '平面鏡前 6 cm 處有一個物體，它的像看起來在哪裡？',
          a: '看起來在鏡子後面 6 cm 處。像和物體離鏡子一樣遠，大小也相同。',
        },
        {
          q: '平面鏡的像為什麼稱為虛像？',
          a: '因為看起來有像的鏡子後面那個點，並沒有真的發出光，它只是把反射的光倒著延長後交會的點。所以把紙或螢幕放在那個位置，也不會成像。',
        },
        {
          q: '救護車前面的字為什麼是左右反過來寫的？',
          a: '前車的駕駛從後視鏡看的時候，鏡子會再翻轉一次，讓字能夠正確地讀出來。',
        },
        {
          q: '要看到全身，鏡子要多長？',
          a: '身高的一半就夠了。不過鏡子的上緣要在眼睛和頭頂中間或更高，下緣要在眼睛和腳尖中間或更低。',
        },
      ],
      differs: [
        '遊戲裡不會出現鏡子裡的像。遊戲只畫出光走過的路徑，不會畫出看起來在鏡子後面的樣子。',
        '遊戲裡的鏡子斜放在一格之中，光只朝四個方向前進，所以總是轉折 90 度。平面鏡則是不管光以什麼角度射來，都以入射角等於反射角的方式反射。',
        '遊戲裡的鏡子，正反兩面都會反射光。家裡用的鏡子是在玻璃背面鍍上金屬，只有一面能照。',
        '這一頁只談平面鏡。凹面鏡或凸面鏡的像，以及求像大小的計算，這裡沒有談。',
      ],
    },

    th: {
      title: 'ภาพในกระจกเงาราบ',
      seoTitle: 'ภาพในกระจกเงาราบ: ภาพสะท้อนอยู่ที่ไหน และทำไมตัวอักษรจึงกลับด้าน | PRISM',
      subtitle: 'การทดลองด้วยแผ่นกระจกใสและตัวอักษร · แนวคิดในหนังสือเรียน',
      desc: 'ภาพที่เห็นในกระจกเงาราบดูเหมือนอยู่ที่ตำแหน่งใดหลังกระจก ใช้แผ่นกระจกใสกับเหรียญวัดตำแหน่งของภาพ แล้วทำความเข้าใจว่าทำไมตัวอักษรในกระจกจึงกลับด้าน และทำไมรถพยาบาลในประเทศที่ใช้ภาษาอังกฤษจึงมีตัวอักษรกลับด้านที่ด้านหน้า เหมาะสำหรับผู้อ่านอายุ 12 ปีขึ้นไป',
      definition: 'ภาพในกระจกเงาราบดูเหมือนอยู่หลังกระจกโดยห่างจากกระจกเท่ากับที่วัตถุอยู่ห่างจากกระจกด้านหน้า มีขนาดเท่าวัตถุและตั้งตรง ภาพเกิดขึ้นเพราะแสงที่สะท้อนจากกระจกเข้าตาเหมือนมาจากจุดจุดเดียวหลังกระจก',
      level: 'มัธยมศึกษาตอนต้นขึ้นไป (ชั้นประถมศึกษาตอนปลายก็ลองได้)',
      minutes: '25 นาที',
      materials: 'แผ่นกระจกใสหรือแผ่นอะคริลิกใส 1 แผ่น (กระจกจากกรอบรูปเล็ก หรือแผ่นอะคริลิกใส พันขอบด้วยเทป) เหรียญเหมือนกัน 2 เหรียญ ไม้บรรทัด กระดาษ ดินสอ กระจกมือถือ กระดาษที่เขียนตัวอักษรตัวใหญ่ และผู้ใหญ่ 1 คน (ผู้ใหญ่เป็นผู้จับแผ่นกระจก)',
      curriculum: 'ในวิทยาศาสตร์ระดับมัธยมศึกษาตอนต้นของเกาหลีใต้ (“แสงและคลื่น”) นักเรียนเรียนกฎการสะท้อนและใช้กฎนั้นอธิบายว่าทำไมกระจกเงาราบจึงเกิดภาพ ([9과10-02]) นี่เป็นการอ้างถึงหลักสูตรของเกาหลี เนื้อหานี้อาจอยู่ในหลักสูตรของผู้อ่านต่างออกไป',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'แผ่นกระจกใสสะท้อนสิ่งที่อยู่ด้านหน้าได้เหมือนกระจกเงา และยังมองทะลุไปเห็นด้านหลังได้ด้วย คุณสมบัตินี้ทำให้วัดเองได้ว่าภาพในกระจกดูเหมือนอยู่ที่ตำแหน่งใด'],
        ['h3', '1. วัดตำแหน่งของภาพเหรียญในกระจก'],
        ['ol', [
          'ขีดเส้นตรงหนึ่งเส้นตรงกลางกระดาษด้วยไม้บรรทัด แล้วตั้งแผ่นกระจกให้ตรงในแนวตั้งบนเส้นนั้น ให้ผู้ใหญ่จับแผ่นกระจกไม่ให้ล้ม หรือใช้คลิปหรือดินน้ำมันค้ำไว้ ใช้แผ่นกระจกที่พันขอบด้วยเทปแล้ว',
          'วางเหรียญ A ไว้ด้านหน้าแผ่นกระจก (ด้านใดด้านหนึ่งของเส้น) แล้ววัดระยะจากเส้นถึงเหรียญ เช่น 6 cm',
          'ทำให้ด้านเหรียญ A สว่าง และด้านหลังแผ่นกระจกมืด มองเหรียญ A จากด้านหน้าแผ่นกระจก จะเห็นภาพของเหรียญอยู่ในกระจก และภาพดูเหมือนอยู่ด้านหลังกระจก',
          'วางเหรียญ B ที่เหมือนกันไว้ด้านหลังแผ่นกระจก มองผ่านกระจกแล้วหาตำแหน่งที่เหรียญ B ดูซ้อนกับภาพของเหรียญ A เกือบพอดี ถ้าขยับศีรษะไปทางซ้ายขวาเล็กน้อยแล้วเหรียญทั้งสองยังดูซ้อนกันอยู่ ก็เป็นตำแหน่งที่ถูกต้อง',
          'วัดระยะจากเส้นถึงเหรียญ B จะได้ค่าใกล้เคียง 6 cm มาก',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: แผ่นกระจกอาจแตกและขอบอาจคม ให้ผู้ใหญ่เป็นผู้จับ และใช้แผ่นที่พันขอบด้วยเทปแล้ว การใช้แผ่นอะคริลิกจะปลอดภัยกว่า หากกระจกแตก อย่าจับ ให้แจ้งผู้ใหญ่'],
        ['h3', '2. ทำไมตัวอักษรจึงดูกลับด้าน'],
        ['ol', [
          'เขียนคำว่า “AMBULANCE” หรือชื่อของตนเองด้วยตัวอักษรตัวใหญ่ลงบนกระดาษ',
          'ตั้งกระจกไว้ที่ผนังหรือโต๊ะ ถือกระดาษไว้ข้างศีรษะโดยให้ด้านที่มีตัวอักษรหันเข้าหากระจก แล้วมองในกระจก ตัวอักษรในกระจกดูกลับด้าน',
          'ดูตัวอักษรในกระจกให้ละเอียด ตรวจดูว่าเมื่อถือแบบนี้ ตัวอักษรกลับซ้ายขวาเท่านั้น หรือกลับบนล่างด้วย บนล่างยังเหมือนเดิม',
        ]],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'กระจกสะท้อนแสงกลับตามกฎของ<a href="/th/learn/reflection/">การสะท้อน</a>ของแสง แสงจากจุดหนึ่งบนเหรียญ A ออกไปทุกทิศทาง แสงส่วนหนึ่งตกกระทบกระจก สะท้อนโดยมีมุมสะท้อนเท่ากับมุมตกกระทบ แล้วเข้าสู่ตา ตาและสมองของเรามองต่อเป็นเส้นตรงไปในทิศตรงข้ามกับทิศที่แสงมา จึงรู้สึกว่าแสงที่สะท้อนทั้งหมดมาจากจุดเดียวหลังกระจก ถ้าต่อแสงที่สะท้อนย้อนไปหลังกระจก จะพบกันที่จุดเดียวจริง ๆ และจุดนั้นคือตำแหน่งของ<strong>ภาพ</strong>'],
        ['p', 'จุดนี้อยู่หลังกระจกและห่างเท่ากับที่เหรียญ A อยู่ห่างจากกระจกด้านหน้า นี่คือเหตุที่ในการทดลอง 1 ตำแหน่งที่เหรียญ B ซ้อนกับภาพอยู่ห่างจากเส้นเท่ากัน ภาพยังมีขนาดเท่ากันและตั้งตรง ไม่มีแสงออกมาจากหลังกระจกจริง ๆ ดังนั้นถ้าวางกระดาษไว้ที่ตำแหน่งนั้น ภาพก็ไม่ปรากฏบนกระดาษ ภาพแบบนี้เรียกว่า<strong>ภาพเสมือน</strong>'],
        ['p', 'ตัวอักษรดูกลับด้านเพราะกระจกพลิกทิศทางหน้าหลัง กระจกสลับเฉพาะหน้าหลังในแนวที่ตั้งฉากกับกระจก ด้านของตัวอักษรที่หันเข้าหากระจกจะปรากฏในกระจกเป็นด้านที่หันมาทางเรา เหมือนพลิกกระดาษกลับหน้าหลัง ตัวอักษรจึงกลายเป็นรูปที่ซ้ายขวาสลับกัน (ตัวอักษรกระจก) และกระดาษที่ถืออยู่แบบนี้บนล่างยังเหมือนเดิม ในประเทศที่ใช้ภาษาอังกฤษ คำว่า “AMBULANCE” ที่เขียนกลับซ้ายขวาไว้ด้านหน้ารถพยาบาล เขียนไว้เช่นนั้นเพื่อให้คนขับรถคันหน้ามองกระจกมองหลังแล้วอ่านได้ถูกต้อง'],
        ['h3', 'ความเข้าใจผิดที่พบบ่อย'],
        ['p', 'คนมักพูดว่ากระจกสลับซ้ายขวาแต่ไม่สลับบนล่าง แต่ถ้าพูดให้ถูกต้องกว่าคือกระจกสลับหน้าหลังในแนวตั้งฉากกับกระจก เมื่อยกมือขวา ภาพในกระจกก็ยกมือข้างเดียวกับเรา เพียงแต่ภาพในกระจกดูเหมือนคนที่ยืนหันหน้าเข้าหาเรา เราจึงรู้สึกว่าเขายกมือซ้าย ไม่ใช่มือขวา จึงมีคนพูดว่าซ้ายขวาสลับกัน'],

        ['h2', 'ตัวอย่างในชีวิตประจำวัน'],
        ['ul', [
          '<strong>กระจกในห้องน้ำและร้านเสื้อผ้า</strong>: ถ้าจะเห็นทั้งตัว กระจกยาวเพียงครึ่งหนึ่งของความสูงก็พอ จะเข้าใกล้หรือถอยห่างจากกระจก ช่วงที่มองเห็นก็เท่าเดิม',
          '<strong>ตัวอักษรหน้ารถพยาบาล</strong>: เขียนกลับซ้ายขวาเพื่อให้อ่านได้ตรงเมื่อมองผ่านกระจกมองหลังของรถคันหน้า',
          '<strong>กระจกมองหลังของรถยนต์</strong>: แสงจากรถที่มาทางด้านหลังสะท้อนจากกระจกแล้วเข้าตา',
          '<strong>กล้องโพรงเปริสโคป</strong>: ใช้กระจกสองบานหักเหเส้นทางแสงสองครั้ง เพื่อมองข้ามสิ่งกีดขวางไปได้',
        ]],

        ['h2', 'ฉากในเกม'],
        ['p', 'ในบทที่ 1 “Reflect” (สะท้อน) ของเกมปริศนาแสง PRISM จาก A Driven มีกระจก กระจกวางเฉียงอยู่ในช่องหนึ่งช่อง เมื่อแตะจะสลับระหว่างรูป “/” กับ “\\” แสงเคลื่อนที่เฉพาะขึ้น ลง ซ้าย และขวา จึงตกกระทบกระจกที่ 45 องศาเสมอและเลี้ยว 90 องศา เกมวาดเฉพาะเส้นทางที่แสงผ่าน ไม่มีภาพที่เห็นในกระจก และไม่มีภาพของสิ่งที่อยู่หลังกระจก'],
        ['p', 'เรื่องที่กระจกในเกมเปลี่ยนทางของแสงอยู่ในหน้า<a href="/th/learn/reflection/">การสะท้อนของแสง</a> เหตุผลที่เกิดภาพอยู่ใน “เกิดอะไรขึ้น” ของหน้านี้ และสามารถลองหมุนกระจกด้วยตนเองได้ใน<a href="/th/daily/">ปริศนาประจำวัน</a>'],
      ],
      check: [
        {
          q: 'วัตถุอยู่หน้ากระจกเงาราบ 6 cm ภาพจะดูเหมือนอยู่ที่ไหน',
          a: 'ดูเหมือนอยู่หลังกระจก 6 cm ภาพอยู่หลังกระจกเท่ากับที่วัตถุอยู่ห่างจากกระจกด้านหน้า และมีขนาดเท่ากัน',
        },
        {
          q: 'ทำไมภาพในกระจกเงาราบจึงเรียกว่าภาพเสมือน',
          a: 'เพราะจุดหลังกระจกที่ดูเหมือนมีภาพอยู่นั้นไม่ได้มีแสงออกมาจริง เป็นเพียงจุดที่แสงสะท้อนมาพบกันเมื่อต่อย้อนกลับ ดังนั้นถ้าวางกระดาษหรือฉากไว้ที่ตำแหน่งนั้นก็ไม่เกิดภาพ',
        },
        {
          q: 'ทำไมตัวอักษรหน้ารถพยาบาลจึงเขียนกลับซ้ายขวา',
          a: 'เพราะเมื่อคนขับรถคันหน้ามองผ่านกระจกมองหลัง กระจกจะพลิกอีกครั้ง ทำให้อ่านตัวอักษรได้ถูกต้อง',
        },
        {
          q: 'ถ้าจะให้เห็นทั้งตัว กระจกต้องยาวเท่าไร',
          a: 'ครึ่งหนึ่งของความสูงก็พอ แต่ต้องติดกระจกให้ขอบบนอยู่ที่กึ่งกลางระหว่างตากับกระหม่อมหรือสูงกว่านั้น และขอบล่างอยู่ที่กึ่งกลางระหว่างตากับปลายเท้าหรือต่ำกว่านั้น',
        },
      ],
      differs: [
        'ในเกมไม่มีภาพที่เห็นในกระจก เกมวาดเฉพาะเส้นทางที่แสงผ่าน ไม่วาดสิ่งที่ดูเหมือนอยู่หลังกระจก',
        'กระจกในเกมวางเฉียงอยู่ในช่องหนึ่งช่อง และแสงเคลื่อนที่เพียงสี่ทิศทาง จึงเลี้ยว 90 องศาเสมอ กระจกเงาราบสะท้อนแสงที่มาด้วยมุมใดก็ได้โดยให้มุมตกกระทบเท่ากับมุมสะท้อน',
        'กระจกในเกมสะท้อนแสงทั้งสองด้าน กระจกที่ใช้ในบ้านเคลือบโลหะที่ด้านหลังของแก้ว จึงใช้ส่องได้ด้านเดียว',
        'หน้านี้กล่าวถึงเฉพาะกระจกเงาราบ ไม่ได้กล่าวถึงภาพในกระจกเว้าหรือกระจกนูน หรือการคำนวณขนาดของภาพ',
      ],
    },

    ru: {
      title: 'Изображение в плоском зеркале',
      seoTitle: 'Изображение в плоском зеркале: где отражение и почему буквы в нём перевёрнуты | PRISM',
      subtitle: 'Опыт с прозрачным стеклом и буквами · школьное понятие',
      desc: 'Где, как кажется, находится ваше отражение в плоском зеркале? С помощью прозрачного стекла и двух монет измерьте положение изображения и узнайте, почему буквы в зеркале выглядят перевёрнутыми и почему на машинах скорой помощи в англоязычных странах надпись написана задом наперёд. Объяснение для читателей от 12 лет.',
      definition: 'Изображение в плоском зеркале кажется находящимся за зеркалом на таком же расстоянии, на каком предмет находится перед зеркалом, оно такого же размера, как предмет, и прямое. Оно получается потому, что свет, отражённый зеркалом, попадает в глаз так, будто идёт из одной точки за зеркалом.',
      level: 'основная школа и старше (учащиеся старших классов начальной школы тоже могут попробовать)',
      minutes: '25 минут',
      materials: 'Одно прозрачное стекло или лист акрила (стекло от небольшой рамки для фотографии или прозрачный лист акрила, края обмотаны скотчем), две одинаковые монеты, линейка, лист бумаги, карандаш, ручное зеркало, лист бумаги с крупной надписью и один взрослый (стекло держит взрослый).',
      curriculum: 'В школьном курсе науки Южной Кореи («Свет и волны») изучают закон отражения и с его помощью объясняют, почему плоское зеркало даёт изображение ([9과10-02]). Это отсылка к корейской программе; то, как эта тема стоит в вашей программе, может отличаться.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Прозрачное стекло, как зеркало, отражает то, что перед ним, и при этом сквозь него видно то, что за ним. Это позволяет самим измерить, где, как кажется, находится изображение в зеркале.'],
        ['h3', '1. Измеряем положение изображения монеты'],
        ['ol', [
          'Проведите линейкой посередине листа бумаги прямую линию и поставьте стекло вертикально ровно по этой линии. Пусть взрослый придерживает стекло, чтобы оно не упало, или подопрёт его скрепкой или пластилином. Берите стекло, края которого обмотаны скотчем.',
          'Положите монету A перед стеклом (с одной стороны от линии) и измерьте расстояние от линии до монеты. Например, 6 см.',
          'Сделайте сторону монеты A светлой, а за стеклом – темнее. Посмотрите на монету A спереди. В стекле вы увидите изображение монеты, и оно будет казаться находящимся за стеклом.',
          'Положите за стеклом такую же монету B. Смотря сквозь стекло, найдите место, где монета B почти совпадает с изображением монеты A. Если при небольшом перемещении головы влево и вправо две монеты по-прежнему кажутся совпадающими, место найдено верно.',
          'Измерьте расстояние от линии до монеты B. Получится очень близко к 6 см.',
        ]],
        ['note', '<strong>Безопасность</strong>: стекло может разбиться, а его края могут быть острыми. Пусть стекло держит взрослый, и берите такое, края которого обмотаны скотчем. С листом акрила безопаснее. Разбитого стекла не касайтесь, сообщите взрослому.'],
        ['h3', '2. Почему буквы кажутся перевёрнутыми'],
        ['ol', [
          'Напишите на бумаге крупными буквами «AMBULANCE» или своё имя.',
          'Поставьте зеркало у стены или на стол. Держите бумагу рядом с головой так, чтобы сторона с буквами смотрела на зеркало, и посмотрите в зеркало. Буквы в зеркале кажутся перевёрнутыми.',
          'Внимательно рассмотрите буквы в зеркале. Проверьте, поменялись ли при таком положении только левая и правая стороны или буквы перевёрнуты и вверх ногами. Верх и низ остаются прежними.',
        ]],

        ['h2', 'Что произошло'],
        ['p', 'Зеркало возвращает свет по закону <a href="/ru/learn/reflection/">отражения света</a>. Свет из одной точки монеты A идёт во все стороны; часть его попадает на зеркало, отражается так, что угол отражения равен углу падения, и попадает в глаз. Наши глаза и мозг продолжают путь света по прямой в сторону, противоположную той, откуда он пришёл, поэтому нам кажется, что весь отражённый свет идёт из одной точки за зеркалом. Если отражённые лучи продолжить назад за зеркало, они действительно сойдутся в одной точке, и эта точка – положение <strong>изображения</strong>.'],
        ['p', 'Эта точка находится за зеркалом на таком же расстоянии, на каком монета A находится перед зеркалом. Поэтому в опыте 1 место, где монета B совпала с изображением, оказалось на том же расстоянии от линии. Изображение также такого же размера и прямое. Свет из-за зеркала на самом деле не идёт, поэтому, если поместить в эту точку лист бумаги, изображения на нём не появится. Такое изображение называют <strong>мнимым</strong>.'],
        ['p', 'Буквы кажутся перевёрнутыми потому, что зеркало меняет направление «вперёд – назад». Зеркало меняет местами только перед и зад в направлении, перпендикулярном зеркалу. Сторона с буквами, обращённая к зеркалу, в зеркале выглядит стороной, обращённой к нам. Получается так, как будто бумагу повернули лицом назад, и буквы приобретают вид с поменявшимися сторонами (зеркальное письмо), а бумага, которую держат так, остаётся с прежними верхом и низом. В англоязычных странах слово «AMBULANCE», написанное на передней части машины скорой помощи зеркально, написано так для того, чтобы водитель впереди мог правильно прочесть его в зеркале заднего вида.'],
        ['h3', 'Частое заблуждение'],
        ['p', 'Часто говорят, что зеркало меняет левое и правое, но не меняет верх и низ, однако точнее будет сказать, что зеркало меняет перед и зад в направлении, перпендикулярном зеркалу. Если поднять правую руку, человек в зеркале поднимает руку с той же стороны, что и мы. Просто изображение в зеркале выглядит как человек, стоящий лицом к нам, и нам кажется, что он поднял не правую, а левую руку. Поэтому и говорят, что левое и правое поменялись местами.'],

        ['h2', 'Примеры из жизни'],
        ['ul', [
          '<strong>Зеркала в туалетах и магазинах одежды</strong>: чтобы увидеть себя целиком, достаточно зеркала длиной в половину вашего роста. Приближаетесь вы к зеркалу или отдаляетесь, видимая область одна и та же.',
          '<strong>Надпись на машине скорой помощи</strong>: её пишут зеркально, чтобы в зеркале заднего вида машины впереди она читалась правильно.',
          '<strong>Зеркала заднего вида в автомобилях</strong>: свет от машин сзади отражается в зеркале и попадает в глаза.',
          '<strong>Перископ</strong>: два зеркала дважды преломляют ход света, чтобы можно было увидеть то, что находится за препятствием.',
        ]],

        ['h2', 'Сцена из игры'],
        ['p', 'В главе 1 «Reflect» («Отражение») головоломки со светом PRISM от A Driven есть зеркала. Зеркало стоит по диагонали в одной клетке, и при нажатии оно переключается между видами «/» и «\\». Свет идёт только вверх, вниз, влево и вправо, поэтому всегда падает на зеркало под углом 45 градусов и поворачивает на 90 градусов. Игра рисует только путь света. Изображения в зеркале и того, что находится за зеркалом, в ней нет.'],
        ['p', 'О том, как зеркала в игре поворачивают свет, рассказано на странице об <a href="/ru/learn/reflection/">отражении света</a>, о причине появления изображения – в разделе «Что произошло» на этой странице, а в <a href="/ru/daily/">головоломке дня</a> можно самим повернуть зеркала.'],
      ],
      check: [
        {
          q: 'Предмет находится в 6 см перед плоским зеркалом. Где кажется изображение?',
          a: 'Оно кажется находящимся в 6 см за зеркалом. Изображение находится за зеркалом на таком же расстоянии, на каком предмет находится перед зеркалом, и имеет тот же размер.',
        },
        {
          q: 'Почему изображение в плоском зеркале называют мнимым?',
          a: 'Потому что из точки за зеркалом, где кажется находящимся изображение, свет на самом деле не идёт: это точка, в которой сходятся отражённые лучи, если продолжить их назад. Поэтому, если поместить в это место лист бумаги или экран, изображения на них не будет.',
        },
        {
          q: 'Почему надпись на машине скорой помощи написана зеркально?',
          a: 'Потому что, когда водитель машины впереди смотрит в зеркало заднего вида, зеркало переворачивает надпись ещё раз, и она читается правильно.',
        },
        {
          q: 'Какой длины должно быть зеркало, чтобы в нём было видно себя целиком?',
          a: 'Достаточно половины вашего роста. Но зеркало нужно повесить так, чтобы его верхний край был на уровне середины между глазами и макушкой или выше, а нижний – на уровне середины между глазами и носками или ниже.',
        },
      ],
      differs: [
        'В игре нет изображения в зеркале. Игра рисует только путь света и не рисует то, что кажется находящимся за зеркалом.',
        'Зеркала в игре стоят по диагонали в одной клетке, а свет идёт только в четырёх направлениях, поэтому он всегда поворачивает на 90 градусов. Плоское зеркало отражает свет, пришедший под любым углом, так, что угол отражения равен углу падения.',
        'Зеркала в игре отражают свет с обеих сторон. Домашнее зеркало – это стекло с металлическим покрытием сзади, поэтому зеркалом работает только одна сторона.',
        'Эта страница рассказывает только о плоских зеркалах. Изображения в вогнутых и выпуклых зеркалах и расчёт размера изображения здесь не рассматриваются.',
      ],
    },
  },
};
