/**
 * 개념 페이지 3/7 「빛의 분산」(`/learn/dispersion/`)의 한·영 문구. 틀은 prism 저장소
 * `docs/OPTICS-SITE.md` 3절, 순서는 `site.mjs`의 CONCEPTS. 확인 문제(`check`)와 게임과
 * 다른 점(`differs`)은 템플릿이 본문 뒤에 그리므로 `body`에 되풀이하지 않는다.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - `src/engine/beam.ts`의 `case 'prism'`: 흰 빛이 밑면 쪽(꼭짓점 방향과 같은 진행 방향)으로
 *   들어올 때만 빨강은 그대로, 초록은 왼쪽으로, 파랑은 오른쪽으로 갈라진다. 이미 색이 있는
 *   빛과 다른 면으로 들어온 빛은 갈라지지 않고 한 줄기로 나간다.
 * - 3챕터 이름은 `src/engine/levels.ts`의 CHAPTER_NAMES에서 「분산」.
 * - 원리 그림은 `src/game/optics.ts`의 PRISM, CMP_PRISM. (CMP_PRISM의 「탭 전」 그림은 옆면으로
 *   들어온 흰 빛을 세 갈래로 그리는데, 게임 규칙과 다르다. 게임 쪽에서 고쳐야 한다. 보고 참고.)
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 유리의 굴절률은 파장에 따라 다르다. 파장이 짧은 쪽(보라, 파랑)일수록 굴절률이 크다. 그래서
 *   같은 각도로 들어온 빛도 보라와 파랑이 더 많이 꺾인다(정상 분산).
 * - 빗방울 속 무지개도 같은 원리다. 비가 내리거나 막 그친 뒤, 햇빛을 등지고 빗방울을 볼 때 보인다.
 * - 뉴턴은 1660년대 후반 프리즘 실험으로 흰 빛이 여러 색의 혼합이라는 것을 보였다. 결과는
 *   『광학』(Opticks, 1704)에 정리되었다.
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 한국 2022 개정 과학과에 분산이라는 낱말은 없다. 프리즘과 흰 빛은 고1 탐구 활동 정도에서만
 *   다루므로, 이 페이지는 심화 내용이다.
 * - 바탕이 되는 빛의 직진·반사는 초등 「빛의 성질」([6과02-02])에서, 반사 법칙과 빛의 굴절은
 *   중학교 「빛과 파동」([9과10-01])에서 배운다.
 * - 영국 KS3 Light waves 단원에는 白光과 프리즘이 나오지만 분산이라는 낱말은 없다. NGSS MS-PS4-2는
 *   반사·흡수·투과를 다룬다. 그래서 「extension topic」으로 쓴다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지. 무지개의 각도 숫자(약 42도 등). 「계정」(회원가입만 쓴다).
 *
 * ## 12/3 영어 손질 (Search Console: 노출 131, 평균 순위 35, 클릭 0)
 * - 「dispersion of light」「dispersive prism」「white light dispersion」 질문에 첫 화면에서 답하도록
 *   그림(`/img/learn/dispersion-prism-en.svg`)과 「How a prism splits white light」 절을 맨 앞에 두고, 제목은 `seoTitle`로 바꿨다.
 * - 굴절률 1.51(빨강)·1.53(보라)은 흔한 크라운 유리(BK7 등)의 대략값이다.
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 줄이지 않고 ko 구조(그림은 「무슨 일이」 둘째 문단 뒤)와
 *   절·문단·문항을 하나씩 맞췄다. 일본은 中1「光の反射・屈折」의 발전, 중국은 八年级「光现象」光的色散에
 *   바로 대응하므로 zh-Hans level에는 「拓展」을 붙이지 않았다. 이름은 CONCEPTS(光の分散/光的色散).
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 구조는 ko를 따랐다(그림은 「무슨 일이 일어났나」 절 안,
 *   `dispersion-prism-es/fr.svg`). 교육과정은 스페인 LOMLOE(초등 5~6학년 Conocimiento del Medio,
 *   ESO Física y Química)와 프랑스(cycle 3·4, 분산은 seconde 「Ondes et signaux」)에 이어 심화로 썼다.
 *   게임은 영어로 뜨므로 챕터 이름은 화면 이름 「Disperse」에 뜻을 붙였다.
 */
export default {
  slug: 'dispersion',
  order: 3,
  chapter: 3,
  date: '2026-11-21',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 분산',
      seoTitle: '빛의 분산: 프리즘이 흰빛을 무지개색으로 나누는 원리 | PRISM',
      subtitle: 'PRISM 3챕터 「분산」',
      desc: '빛이 프리즘을 지나면 색이 갈라지는 까닭을 손전등과 유리 프리즘 실험, 무지개, 뉴턴의 프리즘 실험, 빛 퍼즐 PRISM 3챕터로 알아봅니다.',
      definition: '빛의 분산은 파장(색)에 따라 물질 속에서 빛의 굴절 정도가 달라서, 흰 빛이 프리즘 같은 물체를 지나며 여러 색으로 갈라지는 현상입니다.',
      level: '초등 5~6학년 · 중학교 (교과 밖 심화)',
      minutes: '10분',
      materials: '손전등, 꼭짓점이 있는 유리 프리즘(없으면 물을 채운 삼각형 투명 용기), 흰 종이 한 장, 어두운 방.',
      curriculum: '2022 개정 과학과 교육과정에는 분산이라는 낱말이 없습니다. 프리즘과 흰 빛은 고1 탐구 활동 정도에서 다루므로, 이 페이지는 심화 내용입니다. 바탕이 되는 빛의 직진·반사는 초등 「빛의 성질」([6과02-02])에서, 반사 법칙과 빛의 굴절은 중학교 「빛과 파동」([9과10-01])에서 배웁니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '어두운 방에서 손전등 빛을 흰 종이에 비춥니다. 빛은 흰색으로 보입니다. 이제 꼭짓점이 있는 유리 프리즘을 빛 길에 세웁니다(없으면 물을 채운 삼각형 투명 용기도 됩니다). 종이 위의 빛이 어떻게 바뀌는지 봅니다.'],
        ['ol', [
          '손전등을 책상에 눕혀 놓고, 빛이 흰 종이에 비치도록 합니다. 흰 빛 한 줄기를 확인합니다.',
          '빛 길 한가운데에 프리즘을 세웁니다. 빛이 프리즘의 한 면으로 비스듬히 들어가도록 합니다.',
          '프리즘을 천천히 돌려 봅니다. 종이 위에 생기는 빛 띠의 색 순서를 봅니다. 색이 옅어서 잘 안 보이면 방을 더 어둡게 합니다.',
        ]],
        ['note', '<strong>안전</strong>: 유리 모서리는 날카로우니 손을 베지 않게 조심합니다. 빛이나 유리에 비친 빛을 사람의 눈에 직접 비추지 않습니다. 레이저 포인터는 쓰지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '흰 빛은 사실 여러 색의 빛이 섞여 있는 빛입니다. 빨강에서 보라까지 여러 파장이 한데 모여 흰색으로 보이는 것입니다. 유리 속에서는 빛의 속도가 공기보다 느려지며 방향이 꺾이는데, 색마다 꺾이는 정도가 조금씩 다릅니다. 그래서 같은 각도로 들어온 빛도 색마다 나가는 방향이 달라지고, 종이 위에 색 띠가 생깁니다.'],
        ['p', '유리는 보라와 파랑 쪽 빛을 빨강 쪽보다 더 많이 꺾습니다. 그래서 색 띠에서 보라와 파랑은 많이 꺾여 나가고 빨강은 가장 적게 꺾여 나갑니다. 색 띠의 순서는 빨강, 주황, 노랑, 초록, 파랑, 남색, 보라입니다.'],
        ['img', {
          src: '/img/learn/dispersion-prism-ko.svg',
          alt: '그림: 흰빛 한 줄기가 삼각기둥 유리 프리즘의 왼쪽 면으로 들어가 유리 안에서 꺾이고, 오른쪽 면으로 나오면서 여러 색의 띠로 퍼집니다. 빨강은 가장 덜 꺾여 가장 위로, 보라는 가장 많이 꺾여 프리즘 밑면 쪽 가장 아래로 나옵니다.',
          w: 640,
          h: 340,
        }],
        ['h3', '물방울의 무지개'],
        ['p', '비가 내리거나 막 그친 뒤, 햇빛을 등지고 공중의 물방울을 바라보면 무지개가 보입니다. 물방울 하나하나가 작은 프리즘처럼 빛을 굴절시키고 반사하면서 색을 나눕니다. 수많은 물방울이 함께 그 일을 하는 것입니다.'],

        ['h2', '뉴턴의 프리즘 실험'],
        ['p', '17세기 후반 아이작 뉴턴은 햇빛을 어두운 방의 좁은 구멍으로 들여보내, 프리즘에 통과시켰습니다. 색 띠가 벽에 나타났습니다. 이어서 그는 색 띠 가운데 한 색만 골라 두 번째 프리즘에 통과시켰습니다. 그 색은 더 갈라지지 않았습니다. 마지막으로 색 띠를 한 점에 다시 모아 흰빛을 되돌렸습니다.'],
        ['p', '이 실험은 흰 빛이 여러 색의 합이라는 것을 보여 줍니다. 그전까지는 프리즘이 색을 「만들어 낸다」고 생각하는 사람이 많았습니다. 뉴턴의 결과는 1704년에 낸 『광학』에 정리되었습니다.'],

        ['h2', '분산은 어디에 쓰일까'],
        ['ul', [
          '<strong>분광기</strong>: 빛을 색별로 펼쳐 어떤 빛이 들었는지 알아냅니다. 천문학자는 별빛을 같은 방식으로 펼쳐, 빠진 색을 찾아 별의 성분을 알아냅니다.',
          '<strong>카메라 렌즈</strong>: 색마다 초점이 조금씩 달라서 사진 가장자리에 색 번짐이 생기기도 합니다. 좋은 렌즈는 여러 유리를 겹쳐 이 차이를 줄입니다.',
          '<strong>광섬유 통신</strong>: 색(파장)마다 전달 속도가 조금씩 달라 신호가 퍼지는 원인이 됩니다. 설계할 때 이 차이를 고려합니다.',
        ]],
        ['p', '<a href="/learn/reflection/">빛의 반사</a>와 <a href="/learn/beam-splitter/">반투명 거울</a>에서는 빛의 방향만 다뤘습니다. 분산은 같은 빛이라도 색에 따라 방향이 달라진다는 점을 더합니다.'],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM은 3챕터 「분산」에서 프리즘을 내놓습니다. 프리즘은 삼각형 모양이고, 꼭짓점이 향하는 방향이 판마다 정해져 있습니다. 탭하면 꼭짓점이 네 방향 가운데 하나로 돌아갑니다.'],
        ['p', '흰 빛이 프리즘의 <strong>밑면 쪽에서</strong> 들어오면 세 줄기로 갈라집니다. 빨강은 오던 방향으로 그대로, 초록은 왼쪽으로, 파랑은 오른쪽으로 나갑니다. 프리즘의 다른 면으로 들어온 흰 빛은 갈라지지 않고 한 줄기로 나갑니다. 이미 색이 있는 빛, 예를 들어 빨강만 있는 빛도 갈라지지 않고 한 줄기로 나갑니다.'],
        ['p', '3챕터의 판은 프리즘을 알맞게 돌리고, 빛이 들어가는 면을 골라서 세 색이 모두 목표 결정에 닿게 하는 문제입니다. 세 색이 서로 다른 결정을 켜야 하면 흰 빛을 어느 면으로 어떻게 들여보낼지가 관건입니다. <a href="/daily/">오늘의 빛 퍼즐</a>에도 프리즘이 든 판이 자주 나옵니다. 수업에서는 판을 풀기 전에 「이 흰 빛은 세 갈래 가운데 어디에 닿을까?」를 먼저 그리게 해 보세요.'],
      ],
      check: [
        {
          q: '흰 빛이 프리즘을 지날 때 가장 많이 꺾여 나가는 색과 가장 적게 꺾이는 색은 무엇일까요?',
          a: '보라와 파랑 쪽이 가장 많이 꺾이고, 빨강이 가장 적게 꺾입니다. 유리는 파장이 짧은 빛일수록 굴절률을 조금 더 크게 가지기 때문입니다.',
        },
        {
          q: '빨강만 나오는 빛을 프리즘에 비추면 어떻게 될까요?',
          a: '색 띠로 갈라지지 않고 한 줄기로 나갑니다. 유리에서 조금 꺾이기는 합니다. 분산은 여러 색이 섞인 흰 빛에서 색 띠를 만듭니다. PRISM에서도 이미 색이 있는 빛은 갈라지지 않습니다.',
        },
        {
          q: '무지개는 어떻게 생길까요? 프리즘 실험과 같은 원리가 어디에 있나요?',
          a: '비가 내리거나 막 그친 뒤, 햇빛이 공중의 물방울 속에서 굴절되고 반사되면서 색마다 나가는 방향이 달라져 색 띠로 보입니다. 물방울 하나하나가 작은 프리즘처럼 색을 나눕니다.',
        },
      ],
      differs: [
        '실제 유리의 분산은 완만하고 연속적입니다. 빨강에서 보라까지 모든 파장이 조금씩 다르게 꺾입니다. 게임의 프리즘은 빨강·초록·파랑 세 줄기로만 가릅니다.',
        '게임에서는 흰 빛이 밑면 쪽에서 들어올 때만 갈라집니다. 실제 프리즘은 어느 면으로 들어와도 색이 갈라지고, 들어오는 각도가 달라지면 갈라진 색의 각도도 달라집니다.',
        '게임의 갈라진 빛은 정해진 방향(직진, 왼쪽, 오른쪽)으로만 나갑니다. 실제로는 아무 각도로나 나갑니다.',
        '실제 프리즘에서는 색 띠가 한 점에서 시작하지 않고 조금씩 어긋나며, 밝기도 색마다 다릅니다. 게임은 밝기를 따지지 않습니다.',
      ],
    },

    en: {
      title: 'Dispersion of light',
      subtitle: 'PRISM chapter 3 “Dispersion”',
      seoTitle: 'Dispersion of Light: How a Prism Splits White Light | PRISM',
      desc: 'Dispersion of light: a prism splits white light into a spectrum because glass bends each color differently. With a diagram, the color order and an easy experiment.',
      definition: 'Dispersion of light is the spreading of white light into its colors, because the amount that a material bends light depends on the wavelength (color), so a prism or a drop of water separates the colors.',
      level: 'Ages 10 to 14 (extension topic)',
      minutes: '10 minutes',
      materials: 'A flashlight (torch), a glass prism with a pointed edge (or a triangular clear container filled with water), a sheet of white paper, and a dark room.',
      curriculum: 'An extension topic: England’s KS3 Light waves unit includes white light and prisms, but it does not name dispersion. NGSS MS-PS4-2 covers reflection, absorption and transmission. The page builds on reflection and refraction.',
      body: [
        ['h2', 'How a prism splits white light'],
        ['img', {
          src: '/img/learn/dispersion-prism-en.svg',
          alt: 'Diagram: a ray of white light enters the left face of a triangular glass prism, bends inside the glass and leaves the right face spread into a band of colors. Red is bent the least and leaves highest; violet is bent the most and leaves lowest, toward the base of the prism.',
          w: 640,
          h: 340,
        }],
        ['p', 'Light slows down when it passes from air into glass, and it bends at the surface. This bending is called refraction. How much the glass slows the light is measured by its <strong>refractive index</strong>, and in glass the refractive index is slightly different for each color: for common glass it is about 1.51 for red light and about 1.53 for violet light.'],
        ['p', 'A prism bends light twice, once as it enters and again as it leaves, and both bends turn the light toward the prism’s base. Because violet light has the larger refractive index, it is bent the most; red is bent the least. White light that went in as one ray comes out as a fan of colors called a <strong>spectrum</strong>. This spreading of light by color is <strong>dispersion</strong>.'],
        ['h3', 'What is a dispersive prism?'],
        ['p', 'A dispersive prism is a prism used to separate light into its colors, like the triangular glass prism in the diagram. Other prisms are used only to change the direction of light by reflecting it, for example in binoculars and periscopes. Those are called reflecting prisms, and they are designed so that the colors do not separate.'],
        ['h3', 'Order of the colors'],
        ['p', 'From the least bent to the most bent: red, orange, yellow, green, blue, indigo and violet. Red light has the longest wavelength and violet the shortest, so in glass, the shorter the wavelength, the more the light is bent.'],

        ['h2', 'A small experiment'],
        ['p', 'In a dark room, shine a flashlight onto a sheet of white paper. The light looks white. Now stand a glass prism in the path of the light (a triangular clear container of water also works). Watch how the light on the paper changes.'],
        ['ol', [
          'Lay the flashlight on its side on a table so that its beam hits the white paper. Check that you have one white spot.',
          'Put the prism in the middle of the beam, so the light enters one face at an angle.',
          'Turn the prism slowly. Look at the order of the colored band that appears on the paper. If the colors are faint, make the room darker.',
        ]],
        ['note', '<strong>Safety</strong>: glass edges can be sharp, so handle with care. Do not shine the light, or light reflected from glass, into anyone’s eyes. Do not use a laser pointer.'],

        ['h2', 'What happened'],
        ['p', 'White light is really a mixture of many colors. Wavelengths from red to violet mix together, and the result looks white. In glass, light slows down and bends, and each color bends by a slightly different amount. So light entering at the same angle leaves in a different direction for each color, and a band of colors appears on the paper.'],
        ['p', 'As in the diagram above, violet and blue are bent the most and red the least, so red appears at one end of the band and violet at the other.'],
        ['h3', 'Rainbows in raindrops'],
        ['p', 'During or just after rain, stand with the sun behind you and look at the droplets in the air, and you can see a rainbow. Each droplet acts like a small prism, bending and reflecting light and separating its colors. Countless droplets do this together.'],

        ['h2', 'Newton’s prism experiment'],
        ['p', 'In the late 1600s, Isaac Newton let sunlight enter a dark room through a small hole and passed it through a prism. A band of colors appeared on the wall. He then chose one color from the band and passed it through a second prism. That color did not split any further. Finally he gathered the colors back into one spot to make white light again.'],
        ['p', 'The experiment showed that white light is a mixture of colors. Before this, many people believed that the prism was creating the colors. Newton’s results were collected in his book Opticks, published in 1704.'],

        ['h2', 'Where dispersion is used'],
        ['ul', [
          '<strong>Spectrometers</strong>: spread light by color to find out what it contains. Astronomers spread starlight in the same way and find which colors are missing, which tells them what the star is made of.',
          '<strong>Camera lenses</strong>: each color focuses at a slightly different point, so photos can show colored fringes at the edges. Good lenses combine several kinds of glass to reduce this.',
          '<strong>Optical fiber communication</strong>: different colors (wavelengths) travel at slightly different speeds, which can spread a signal out. Designers take this into account.',
        ]],
        ['p', 'The pages on <a href="/learn/reflection/">reflection of light</a> and <a href="/learn/beam-splitter/">beam splitters</a> covered only the direction of light. Dispersion adds that the direction can depend on the color of the same light.'],

        ['h2', 'A scene in the game'],
        ['p', 'In the light puzzle PRISM, chapter 3 “Dispersion” introduces the prism. A prism is triangular, and the direction of its tip is set by each puzzle. Tapping it turns the prism to one of four directions.'],
        ['p', 'When white light enters through the <strong>base side</strong> of the prism, it splits into three beams. Red goes straight on, green turns left, and blue turns right. White light that enters through any other face leaves as one beam without splitting. Light that already has a color, for example red-only light, also leaves as one beam.'],
        ['p', 'In chapter 3, the puzzle asks you to turn the prism and choose which face the light enters, so that all three colors reach their target crystals. When the three colors must light different crystals, the question is which face the white light should enter, and from which direction. <a href="/daily/">Today’s light puzzles</a> often include a prism. In class, ask students to draw where the three beams will go before they solve the board.'],
      ],
      check: [
        {
          q: 'When white light passes through a prism, which colors bend the most and which bends the least?',
          a: 'Violet and blue bend the most, and red bends the least. Glass has a slightly larger refractive index for shorter wavelengths.',
        },
        {
          q: 'What happens if you shine red-only light into a prism?',
          a: 'It does not spread into a band. It leaves as one beam, although the glass still bends it a little. Dispersion makes a band of colors from a mixture such as white light. In PRISM, light that already has a color also leaves as one beam.',
        },
        {
          q: 'How does a rainbow form, and where is the same principle at work?',
          a: 'During or just after rain, sunlight bends and reflects inside the droplets in the air, and each color leaves in a slightly different direction, so it appears as a band of colors. Each droplet separates the colors like a small prism.',
        },
      ],
      differs: [
        'In real glass, dispersion is gradual and continuous: every wavelength from red to violet bends by a slightly different amount. The prism in the game splits light into only three beams: red, green and blue.',
        'In the game, white light splits only when it enters through the base side. A real prism splits light through any face, and a change in the angle of entry changes the angles of the colors.',
        'In the game, the split beams leave only in fixed directions (straight, left, or right), in 90-degree steps. In reality, they leave at any angle.',
        'In a real prism, the colored band does not start from one point, and its brightness varies from color to color. The game does not model brightness.',
      ],
    },

    ja: {
      title: '光の分散',
      seoTitle: '光の分散とは？プリズムで虹ができるしくみを図でわかりやすく | PRISM',
      subtitle: 'PRISM 第3章「分散」',
      desc: 'プリズムを通った光が色に分かれるわけを、懐中電灯とガラスのプリズムの実験、虹、ニュートンのプリズムの実験、光のパズルPRISM第3章で説明します。',
      definition: '光の分散とは、物質の中での光の曲がり方（屈折のしかた）が波長（色）によってちがうために、白い光がプリズムなどを通るといろいろな色に分かれる現象です。',
      level: '小学校高学年〜中学生（発展）',
      minutes: '10分',
      materials: '懐中電灯、角のあるガラスのプリズム（なければ水を入れた三角形の透明な容器）、白い紙1枚、暗い部屋。',
      curriculum: '学習指導要領に「分散」ということばは出てきません。プリズムで白い光が色に分かれることは、中学校1年「光の反射・屈折」の光の屈折を一歩進めた発展的な内容です。もとになる光の直進・反射は小学校3年「光と音の性質」で、反射の法則と光の屈折は中学校1年「光の反射・屈折」で学びます。',
      body: [
        ['h2', '小さな実験'],
        ['p', '暗い部屋で懐中電灯の光を白い紙に当てます。光は白く見えます。次に、角のあるガラスのプリズムを光の通り道に立てます（なければ水を入れた三角形の透明な容器でもかまいません）。紙の上の光がどう変わるか見ます。'],
        ['ol', [
          '懐中電灯を机に横向きに置き、光が白い紙に当たるようにします。白い光が1本あることをたしかめます。',
          '光の通り道のまん中にプリズムを立てます。光がプリズムの1つの面にななめに入るようにします。',
          'プリズムをゆっくり回してみます。紙の上にできる光の帯の色の順番を見ます。色がうすくて見えにくいときは、部屋をもっと暗くします。',
        ]],
        ['note', '<strong>安全</strong>：ガラスの角はするどいので、手を切らないように気をつけます。懐中電灯の光やガラスで反射した光を、人の目に直接向けません。レーザーポインターは使いません。'],

        ['h2', '何が起きたのか'],
        ['p', '白い光は、じつはいろいろな色の光がまざった光です。赤から紫までのさまざまな波長が集まって、白く見えているのです。ガラスの中では光は空気中よりおそく進み、向きが曲がります。この曲がり方が色ごとに少しずつちがいます。そのため、同じ角度で入った光でも色によって出ていく向きが変わり、紙の上に色の帯ができます。'],
        ['p', 'ガラスは、紫や青の光を赤の光より大きく曲げます。そのため色の帯では、紫や青は大きく曲がって出ていき、赤はいちばん小さく曲がって出ていきます。色の帯の順番は、赤、だいだい、黄、緑、青、藍、紫です。'],
        ['img', {
          src: '/img/learn/dispersion-prism-ja.svg',
          alt: '図：白い光が三角柱のガラスのプリズムの左の面から入ってガラスの中で曲がり、右の面から出るときにいろいろな色の帯に広がります。赤はいちばん曲がりにくくいちばん上に、紫はいちばん大きく曲がってプリズムの底がわのいちばん下に出ます。',
          w: 640,
          h: 340,
        }],
        ['h3', '水滴の虹'],
        ['p', '雨が降っているときや降りやんだ直後に、太陽を背にして空中の水滴を見ると虹が見えます。水滴の1つ1つが小さなプリズムのように光を屈折・反射させて、色を分けます。数えきれない水滴が、いっしょにそれをしているのです。'],

        ['h2', 'ニュートンのプリズムの実験'],
        ['p', '17世紀の後半、アイザック・ニュートンは、暗くした部屋の小さな穴から日光を入れ、プリズムに通しました。壁に色の帯があらわれました。次に、色の帯から1つの色だけを選んで2つ目のプリズムに通しました。その色はそれ以上分かれませんでした。最後に、色の帯をもう一度1か所に集めて、白い光にもどしました。'],
        ['p', 'この実験は、白い光がいろいろな色の光の集まりであることを示しています。それまでは、プリズムが色を「つくり出す」と考える人が多くいました。ニュートンの結果は、1704年に出した『光学』にまとめられています。'],

        ['h2', '分散はどこで使われているか'],
        ['ul', [
          '<strong>分光器</strong>：光を色ごとに広げて、どんな光がふくまれているかを調べます。天文学者は星の光を同じように広げ、欠けている色を見つけて、星が何でできているかを調べます。',
          '<strong>カメラのレンズ</strong>：色ごとにピントの位置が少しずつちがうので、写真のふちに色のにじみが出ることがあります。よいレンズは何種類かのガラスを組み合わせて、このずれを小さくしています。',
          '<strong>光ファイバー通信</strong>：色（波長）ごとに伝わる速さが少しずつちがうので、信号が広がる原因になります。設計するときは、このちがいを考えに入れます。',
        ]],
        ['p', '<a href="/ja/learn/reflection/">光の反射</a>と<a href="/ja/learn/beam-splitter/">ハーフミラー</a>では、光の向きだけをあつかいました。分散では、同じ光でも色によって向きが変わることが加わります。'],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMは、第3章「分散」でプリズムを登場させます。プリズムは三角形で、とがった頂点の向きが面ごとに決まっています。タップすると、頂点が4つの向きのうちの次の向きへ回ります。'],
        ['p', '白い光がプリズムの<strong>底面のほうから</strong>入ると、3本に分かれます。赤は来た向きのまま進み、緑は左へ、青は右へ出ていきます。プリズムのほかの面から入った白い光は、分かれずに1本のまま出ていきます。すでに色のついた光、たとえば赤だけの光も、分かれずに1本のまま出ていきます。'],
        ['p', '第3章の盤面は、プリズムの向きを合わせ、光を入れる面を選んで、3つの色をすべて目当ての結晶に届ける問題です。3つの色がそれぞれちがう結晶を灯さなければならないときは、白い光をどの面からどう入れるかがかぎになります。<a href="/ja/daily/">今日のパズル</a>にもプリズムの入った盤面がよく出てきます。授業では、盤面を解く前に「この白い光は3本のうち、どれがどこに届くかな？」をまず図にかかせてみてください。'],
      ],
      check: [
        {
          q: '白い光がプリズムを通るとき、いちばん大きく曲がって出ていく色と、いちばん小さく曲がる色は何でしょう？',
          a: '紫や青のほうがいちばん大きく曲がり、赤がいちばん小さく曲がります。ガラスは、波長の短い光ほど屈折率が少し大きいからです。',
        },
        {
          q: '赤だけの光をプリズムに当てると、どうなるでしょう？',
          a: '色の帯には分かれず、1本のまま出ていきます。ガラスで少し曲がりはします。分散で色の帯ができるのは、いろいろな色がまざった白い光のときです。PRISMでも、すでに色のついた光は分かれません。',
        },
        {
          q: '虹はどうやってできるのでしょう？プリズムの実験と同じしくみはどこにありますか？',
          a: '雨が降っているときや降りやんだ直後、日光が空中の水滴の中で屈折・反射し、色ごとに出ていく向きが変わるので、色の帯に見えます。水滴の1つ1つが小さなプリズムのように色を分けています。',
        },
      ],
      differs: [
        '本物のガラスの分散はなめらかで連続的です。赤から紫まで、すべての波長が少しずつちがう角度で曲がります。ゲームのプリズムは、赤・緑・青の3本にだけ分けます。',
        'ゲームでは、白い光が底面のほうから入ったときだけ分かれます。本物のプリズムはどの面から入っても色が分かれ、入る角度が変わると、分かれた色の角度も変わります。',
        'ゲームの分かれた光は、決まった向き（まっすぐ、左、右）にしか出ていきません。本物の光はどんな角度にも出ていきます。',
        '本物のプリズムでは、色の帯は1つの点から始まらず少しずつずれていて、明るさも色ごとにちがいます。ゲームは明るさをあつかいません。',
      ],
    },

    'zh-Hans': {
      title: '光的色散',
      seoTitle: '光的色散：三棱镜把白光分解成七色光的原理图解 | PRISM',
      subtitle: 'PRISM 第 3 章“色散”',
      desc: '通过手电筒和玻璃三棱镜的实验、彩虹、牛顿的棱镜实验，以及光线解谜游戏 PRISM 第 3 章，了解光通过三棱镜后为什么会分成各种颜色。',
      definition: '光的色散是指同一种物质对不同波长（颜色）的光折射程度不同，使白光经过三棱镜等物体后分解成多种色光的现象。',
      level: '小学高年级 · 初中',
      minutes: '10 分钟',
      materials: '手电筒、一个有棱角的玻璃三棱镜（没有的话，用装满水的三角形透明容器）、一张白纸、一个暗的房间。',
      curriculum: '对应初中物理八年级“光现象”中“光的色散”的内容：白光经过三棱镜后分解成各种色光。作为基础的光沿直线传播和光的反射，对应小学科学“光”的内容；光的反射定律和光的折射，在初中物理八年级“光现象”的同一单元学习。',
      body: [
        ['h2', '一个小实验'],
        ['p', '在暗的房间里，用手电筒照白纸，光看起来是白色的。现在把有棱角的玻璃三棱镜立在光路上（没有的话，用装满水的三角形透明容器也可以），看看白纸上的光有什么变化。'],
        ['ol', [
          '把手电筒平放在桌上，让光照到白纸上，确认有一束白光。',
          '把三棱镜立在光路中间，让光斜着射入三棱镜的一个面。',
          '慢慢转动三棱镜，观察白纸上出现的彩色光带的颜色顺序。颜色太淡看不清时，把房间调得更暗。',
        ]],
        ['note', '<strong>安全</strong>：玻璃的棱角很锋利，小心不要划伤手。不要把手电筒的光或玻璃反射的光直接照向别人的眼睛。不要使用激光笔。'],

        ['h2', '发生了什么'],
        ['p', '白光其实是由多种颜色的光混合而成的。从红到紫的各种波长聚在一起，看起来就是白色。光在玻璃里传播得比在空气中慢，方向会发生偏折，而且不同颜色偏折的程度略有不同。所以即使以同样的角度射入，不同颜色的光射出的方向也不同，白纸上就出现了彩色光带。'],
        ['p', '玻璃使紫光和蓝光偏折得比红光多。所以在彩色光带中，紫光和蓝光偏折最多，红光偏折最少。光带的颜色顺序是红、橙、黄、绿、蓝、靛、紫。'],
        ['img', {
          src: '/img/learn/dispersion-prism-zh-Hans.svg',
          alt: '图：一束白光从玻璃三棱镜左边的面射入，在玻璃里发生偏折，从右边的面射出时散开成一条彩色的光带。红光偏折最小，在最上面；紫光偏折最大，在最下面，靠近棱镜底面一侧。',
          w: 640,
          h: 340,
        }],
        ['h3', '水滴里的彩虹'],
        ['p', '下雨时或雨刚停后，背对太阳看空中的水滴，就能看到彩虹。每一颗水滴都像一个小三棱镜，使光发生折射和反射，把颜色分开。无数水滴一起做这件事，就形成了彩虹。'],

        ['h2', '牛顿的棱镜实验'],
        ['p', '17 世纪后期，艾萨克·牛顿让阳光从暗室的小孔照进来，穿过三棱镜，墙上出现了彩色光带。接着，他从光带中只挑出一种颜色，让它穿过第二个三棱镜，这种颜色没有再分开。最后，他把彩色光带重新会聚到一点，又得到了白光。'],
        ['p', '这个实验说明，白光是由多种色光组成的。在此之前，很多人认为颜色是三棱镜“制造”出来的。牛顿的成果收录在 1704 年出版的《光学》一书中。'],

        ['h2', '色散用在哪里'],
        ['ul', [
          '<strong>光谱仪</strong>：把光按颜色展开，查出里面含有哪些光。天文学家用同样的方法展开星光，找出缺少的颜色，从而知道恒星由什么组成。',
          '<strong>相机镜头</strong>：不同颜色的焦点位置略有不同，照片边缘有时会出现彩色的边。好的镜头把几种玻璃组合起来，减小这种差别。',
          '<strong>光纤通信</strong>：不同颜色（波长）的光传播速度略有不同，会使信号展宽。设计时要考虑这种差别。',
        ]],
        ['p', '<a href="/zh-Hans/learn/reflection/">光的反射</a>和<a href="/zh-Hans/learn/beam-splitter/">半透镜</a>只讲了光的方向。色散又加上了一点：同一束光，颜色不同，方向也会不同。'],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 在第 3 章“色散”里出现三棱镜。三棱镜是三角形的，尖角朝向哪边由每一关决定。点击一下，尖角就转到四个方向中的下一个方向。'],
        ['p', '白光从三棱镜<strong>底边一侧</strong>射入时，会分成三束：红光沿原方向直行，绿光向左，蓝光向右。从三棱镜其他面射入的白光不会分开，仍是一束射出。已经有颜色的光，比如只有红色的光，也不会分开，仍是一束射出。'],
        ['p', '第 3 章的关卡要你转好三棱镜、选好光射入的面，让三种颜色都照到目标结晶。三种颜色要分别点亮不同的结晶时，关键是让白光从哪个面、怎样射入。<a href="/zh-Hans/daily/">每日谜题</a>里也常有带三棱镜的关卡。上课时，可以让学生在解题前先画一画：“这束白光分成三束后，各自照到哪里？”'],
      ],
      check: [
        {
          q: '白光通过三棱镜时，哪种颜色偏折最多？哪种偏折最少？',
          a: '紫光和蓝光偏折最多，红光偏折最少。因为玻璃对波长越短的光，折射率稍大一些。',
        },
        {
          q: '用只有红色的光照三棱镜，会怎样？',
          a: '不会分成彩色光带，仍是一束射出，只是在玻璃里会偏折一点。色散只有在白光这样由多种颜色混合的光里才会产生彩色光带。在 PRISM 里，已经有颜色的光也不会分开。',
        },
        {
          q: '彩虹是怎样形成的？和棱镜实验相同的原理在哪里？',
          a: '下雨时或雨刚停后，阳光在空中的水滴里发生折射和反射，不同颜色射出的方向不同，看起来就是一条彩色光带。每一颗水滴都像小三棱镜一样把颜色分开。',
        },
      ],
      differs: [
        '真实玻璃的色散是平缓、连续的：从红到紫，每种波长偏折的程度都略有不同。游戏里的三棱镜只把光分成红、绿、蓝三束。',
        '游戏里只有白光从底边一侧射入时才会分开。真实的三棱镜无论从哪个面射入都会色散，入射角度一变，分开的各色光的角度也会变。',
        '游戏里分开的光只沿固定方向（直行、向左、向右）射出。真实的光可以沿任何角度射出。',
        '真实的三棱镜里，彩色光带不是从一点开始的，而是逐渐错开，各种颜色的亮度也不同。游戏不计算亮度。',
      ],
    },
    es: {
      title: 'La dispersión de la luz',
      seoTitle: 'Dispersión de la luz: cómo un prisma descompone la luz blanca en colores | PRISM',
      subtitle: 'PRISM, capítulo 3 «Disperse» (dispersar)',
      desc: 'Por qué la luz se separa en colores al atravesar un prisma: un experimento con linterna y prisma de vidrio, el arcoíris, el experimento del prisma de Newton y el capítulo 3 del puzle de luz PRISM.',
      definition: 'La dispersión de la luz es el fenómeno por el que la luz blanca se separa en varios colores al atravesar un objeto como un prisma, porque dentro de un material la luz se desvía (se refracta) más o menos según su longitud de onda (su color).',
      level: '5.º y 6.º de primaria · ESO (ampliación)',
      minutes: '10 minutos',
      materials: 'Una linterna, un prisma de vidrio con una arista en punta (o, si no tienes, un recipiente transparente triangular lleno de agua), una hoja de papel blanco y una habitación oscura.',
      curriculum: 'En el currículo de España (LOMLOE), la luz aparece en 5.º y 6.º de primaria, en «Conocimiento del Medio Natural, Social y Cultural» (la luz y sus propiedades: propagación, reflexión, refracción y descomposición de la luz blanca), y en «Física y Química» de 2.º y 3.º de ESO (la luz, la reflexión y la refracción, las ondas). Esta página se relaciona con la descomposición de la luz blanca y va un poco más allá: explica por qué cada color se desvía de forma distinta. La base, la propagación de la luz y la reflexión, se trabaja antes; la refracción, en ESO.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'En una habitación oscura, ilumina una hoja de papel blanco con una linterna. La luz se ve blanca. Ahora coloca de pie un prisma de vidrio con una arista en punta en el camino de la luz (si no tienes, también sirve un recipiente transparente triangular lleno de agua). Observa cómo cambia la luz sobre el papel.'],
        ['ol', [
          'Tumba la linterna sobre la mesa de modo que su luz llegue al papel blanco. Comprueba que ves una sola mancha de luz blanca.',
          'Coloca el prisma de pie en mitad del haz. Haz que la luz entre de forma inclinada por una de sus caras.',
          'Gira el prisma despacio. Fíjate en el orden de los colores de la franja de luz que aparece en el papel. Si los colores son tan pálidos que apenas se ven, oscurece más la habitación.',
        ]],
        ['note', '<strong>Seguridad</strong>: las aristas del vidrio son afiladas, así que ten cuidado de no cortarte. No dirijas la luz, ni la luz reflejada en el vidrio, directamente a los ojos de nadie. No uses un puntero láser.'],

        ['h2', 'Qué ha pasado'],
        ['p', 'La luz blanca es en realidad una mezcla de luces de muchos colores. Muchas longitudes de onda, del rojo al violeta, se juntan y se ven blancas. Dentro del vidrio, la luz va más despacio que en el aire y cambia de dirección, pero cada color se desvía una cantidad un poco distinta. Por eso, aunque la luz entre con el mismo ángulo, cada color sale en una dirección diferente y en el papel aparece una franja de colores.'],
        ['p', 'El vidrio desvía la luz violeta y azul más que la roja. Por eso, en la franja, el violeta y el azul salen muy desviados y el rojo es el que menos se desvía. El orden de los colores es: rojo, naranja, amarillo, verde, azul, añil y violeta.'],
        ['img', {
          src: '/img/learn/dispersion-prism-es.svg',
          alt: 'Figura: Un rayo de luz blanca entra por la cara izquierda de un prisma triangular de vidrio, se desvía dentro del vidrio y, al salir por la cara derecha, se abre en una banda de colores. El rojo es el que menos se desvía y sale más arriba; el violeta es el que más se desvía y sale más abajo, hacia la base del prisma.',
          w: 640,
          h: 340,
        }],
        ['h3', 'El arcoíris de las gotas de agua'],
        ['p', 'Mientras llueve o justo después de la lluvia, si te pones de espaldas al sol y miras las gotas de agua que hay en el aire, puedes ver un arcoíris. Cada gota actúa como un pequeño prisma: refracta y refleja la luz y separa sus colores. Lo que ves es el trabajo de muchísimas gotas a la vez.'],

        ['h2', 'El experimento del prisma de Newton'],
        ['p', 'A finales del siglo XVII, Isaac Newton dejó entrar la luz del sol en una habitación oscura por un agujero pequeño y la hizo pasar por un prisma. En la pared apareció una franja de colores. Después eligió un solo color de la franja y lo hizo pasar por un segundo prisma. Ese color ya no se separó más. Por último, volvió a reunir la franja de colores en un punto y obtuvo de nuevo luz blanca.'],
        ['p', 'Este experimento muestra que la luz blanca es la suma de muchos colores. Antes, mucha gente pensaba que el prisma «fabricaba» los colores. Los resultados de Newton se recogieron en su libro <em>Opticks</em> (Óptica), publicado en 1704.'],

        ['h2', '¿Para qué sirve la dispersión?'],
        ['ul', [
          '<strong>Espectroscopios</strong>: abren la luz por colores para averiguar qué luz contiene. Los astrónomos abren así la luz de las estrellas, buscan los colores que faltan y descubren de qué están hechas.',
          '<strong>Objetivos de cámara</strong>: cada color se enfoca en un punto un poco distinto, y a veces aparecen bordes de color en los extremos de la foto. Los buenos objetivos combinan varios vidrios para reducir esa diferencia.',
          '<strong>Comunicaciones por fibra óptica</strong>: cada color (longitud de onda) viaja a una velocidad un poco distinta, y eso hace que la señal se ensanche. Quienes las diseñan tienen presente esta diferencia.',
        ]],
        ['p', 'En las páginas sobre <a href="/es/learn/reflection/">la reflexión de la luz</a> y <a href="/es/learn/beam-splitter/">el espejo semitransparente</a> solo vimos la dirección de la luz. La dispersión añade algo más: una misma luz puede cambiar de dirección según su color.'],

        ['h2', 'Una escena del juego'],
        ['p', 'El puzle de luz PRISM, de A Driven, presenta el prisma en el capítulo 3, «Disperse» (dispersar). El prisma tiene forma de triángulo, y la dirección hacia la que apunta su vértice viene fijada en cada nivel. Al tocarlo, el vértice gira hacia una de cuatro direcciones.'],
        ['p', 'Si la luz blanca entra en el prisma <strong>por el lado de la base</strong>, se separa en tres rayos. El rojo sigue recto en la misma dirección, el verde gira a la izquierda y el azul gira a la derecha. La luz blanca que entra por otra cara del prisma no se separa y sale como un solo rayo. La luz que ya tiene color, por ejemplo una luz solo roja, tampoco se separa y sale como un solo rayo.'],
        ['p', 'En los niveles del capítulo 3 tienes que girar bien el prisma y elegir la cara por la que entra la luz para que los tres colores lleguen a sus cristales. Cuando cada color tiene que encender un cristal distinto, la clave está en por qué cara y desde qué dirección haces entrar la luz blanca. En el <a href="/es/daily/">puzle de luz del día</a> aparecen a menudo niveles con prismas. En clase, antes de resolver el nivel, pide a los alumnos que dibujen primero «¿a dónde llegará cada uno de los tres rayos de esta luz blanca?».'],
      ],
      check: [
        {
          q: 'Cuando la luz blanca atraviesa un prisma, ¿qué color sale más desviado y cuál sale menos desviado?',
          a: 'El violeta y el azul son los que más se desvían, y el rojo es el que menos. Esto ocurre porque el índice de refracción del vidrio es un poco mayor cuanto más corta es la longitud de onda de la luz.',
        },
        {
          q: '¿Qué pasa si iluminas un prisma con una luz que solo es roja?',
          a: 'No se abre en una franja de colores: sale como un solo rayo, aunque el vidrio la desvía un poco. La dispersión forma una franja de colores a partir de la luz blanca, que es una mezcla de muchos colores. En PRISM, la luz que ya tiene color tampoco se separa.',
        },
        {
          q: '¿Cómo se forma un arcoíris? ¿Dónde está el mismo principio que en el experimento del prisma?',
          a: 'Mientras llueve o justo después, la luz del sol se refracta y se refleja dentro de las gotas de agua del aire, y cada color sale en una dirección distinta, así que lo vemos como una franja de colores. Cada gota separa los colores como un pequeño prisma.',
        },
      ],
      differs: [
        'En el vidrio real, la dispersión es suave y continua: todas las longitudes de onda, del rojo al violeta, se desvían de forma un poco distinta. El prisma del juego separa la luz solo en tres rayos: rojo, verde y azul.',
        'En el juego, la luz blanca solo se separa cuando entra por el lado de la base. Un prisma real separa los colores entre por la cara que entre, y si cambia el ángulo de entrada, también cambia el ángulo de los colores.',
        'En el juego, los rayos separados solo salen en direcciones fijas (recto, a la izquierda o a la derecha). En la realidad pueden salir con cualquier ángulo.',
        'En un prisma real, la franja de colores no empieza en un solo punto, sino que los colores están un poco desplazados, y el brillo también cambia de un color a otro. El juego no representa el brillo.',
      ],
    },

    fr: {
      title: 'La dispersion de la lumière',
      seoTitle: 'Dispersion de la lumière : comment un prisme décompose la lumière blanche | PRISM',
      subtitle: 'PRISM, chapitre 3 « Disperse » (disperser)',
      desc: 'Pourquoi la lumière se sépare en couleurs en traversant un prisme : une expérience avec une lampe de poche et un prisme en verre, l’arc-en-ciel, l’expérience du prisme de Newton et le chapitre 3 du puzzle de lumière PRISM.',
      definition: 'La dispersion de la lumière est le phénomène par lequel la lumière blanche se sépare en plusieurs couleurs en traversant un objet comme un prisme, parce que, dans un matériau, la lumière est plus ou moins déviée (réfractée) selon sa longueur d’onde (sa couleur).',
      level: 'CM2, 6e · collège (approfondissement)',
      minutes: '10 minutes',
      materials: 'Une lampe de poche, un prisme en verre avec une arête pointue (à défaut, un récipient transparent triangulaire rempli d’eau), une feuille de papier blanc et une pièce sombre.',
      curriculum: 'En France, la lumière est abordée au cycle 3 (CM1, CM2, 6e) en « Sciences et technologie » (sources de lumière, propagation rectiligne, ombres), puis au cycle 4 (5e à 3e) en physique-chimie, dans le thème « Des signaux pour observer et communiquer » (propagation, vitesse de la lumière, modèle du rayon lumineux, couleurs). La réfraction, les lois de Snell-Descartes et la dispersion de la lumière blanche par un prisme sont étudiées formellement en seconde, dans « Ondes et signaux ». Pour un élève de collège, cette page est donc un approfondissement, en lien avec la propagation de la lumière et la lumière blanche.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Dans une pièce sombre, éclairez une feuille de papier blanc avec une lampe de poche. La lumière paraît blanche. Placez maintenant un prisme en verre à arête pointue, debout, sur le trajet de la lumière (à défaut, un récipient transparent triangulaire rempli d’eau convient aussi). Observez comment la lumière change sur le papier.'],
        ['ol', [
          'Couchez la lampe de poche sur la table pour que sa lumière éclaire le papier blanc. Vérifiez que vous voyez une seule tache de lumière blanche.',
          'Placez le prisme debout au milieu du faisceau. Faites entrer la lumière en biais par l’une de ses faces.',
          'Tournez lentement le prisme. Regardez l’ordre des couleurs de la bande de lumière qui apparaît sur le papier. Si les couleurs sont trop pâles, assombrissez davantage la pièce.',
        ]],
        ['note', '<strong>Sécurité</strong> : les arêtes du verre sont coupantes, faites attention à ne pas vous couper. Ne dirigez jamais la lumière, ni la lumière réfléchie par le verre, directement vers les yeux de quelqu’un. N’utilisez pas de pointeur laser.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'La lumière blanche est en réalité un mélange de lumières de nombreuses couleurs. De nombreuses longueurs d’onde, du rouge au violet, se superposent et paraissent blanches. Dans le verre, la lumière va moins vite que dans l’air et change de direction, mais chaque couleur est déviée d’une quantité légèrement différente. Ainsi, même si la lumière entre sous le même angle, chaque couleur ressort dans une direction différente, et une bande de couleurs apparaît sur le papier.'],
        ['p', 'Le verre dévie davantage la lumière violette et bleue que la lumière rouge. Dans la bande, le violet et le bleu ressortent donc très déviés, et le rouge est le moins dévié. L’ordre des couleurs est : rouge, orange, jaune, vert, bleu, indigo et violet.'],
        ['img', {
          src: '/img/learn/dispersion-prism-fr.svg',
          alt: 'Figure : Un rayon de lumière blanche entre par la face gauche d’un prisme triangulaire en verre, est dévié dans le verre puis, en sortant par la face droite, s’étale en une bande de couleurs. Le rouge est le moins dévié et sort le plus haut ; le violet est le plus dévié et sort le plus bas, du côté de la base du prisme.',
          w: 640,
          h: 340,
        }],
        ['h3', 'L’arc-en-ciel des gouttes d’eau'],
        ['p', 'Pendant la pluie ou juste après, si vous tournez le dos au soleil et regardez les gouttes d’eau en suspension dans l’air, vous pouvez voir un arc-en-ciel. Chaque goutte agit comme un petit prisme : elle réfracte et réfléchit la lumière et en sépare les couleurs. D’innombrables gouttes font ce travail ensemble.'],

        ['h2', 'L’expérience du prisme de Newton'],
        ['p', 'À la fin du XVIIe siècle, Isaac Newton fit entrer la lumière du soleil dans une pièce sombre par un petit trou et la fit passer à travers un prisme. Une bande de couleurs apparut sur le mur. Il choisit ensuite une seule couleur de cette bande et la fit passer à travers un second prisme. Cette couleur ne se sépara pas davantage. Enfin, il rassembla la bande de couleurs en un point et retrouva de la lumière blanche.'],
        ['p', 'Cette expérience montre que la lumière blanche est la somme de plusieurs couleurs. Auparavant, beaucoup pensaient que le prisme « fabriquait » les couleurs. Les résultats de Newton ont été réunis dans son livre <em>Opticks</em> (Optique), publié en 1704.'],

        ['h2', 'À quoi sert la dispersion ?'],
        ['ul', [
          '<strong>Spectroscopes</strong> : ils étalent la lumière couleur par couleur pour savoir quelles lumières elle contient. Les astronomes étalent de la même façon la lumière des étoiles, cherchent les couleurs manquantes et en déduisent la composition des étoiles.',
          '<strong>Objectifs d’appareil photo</strong> : chaque couleur fait sa mise au point en un point légèrement différent, si bien que des franges colorées apparaissent parfois sur les bords des photos. Les bons objectifs associent plusieurs verres pour réduire cet écart.',
          '<strong>Communications par fibre optique</strong> : chaque couleur (longueur d’onde) se propage à une vitesse légèrement différente, ce qui étale le signal. Les ingénieurs prennent cet écart en considération lors de la conception.',
        ]],
        ['p', 'Les pages sur <a href="/fr/learn/reflection/">la réflexion de la lumière</a> et <a href="/fr/learn/beam-splitter/">le miroir semi-réfléchissant</a> ne traitaient que de la direction de la lumière. La dispersion ajoute qu’une même lumière peut changer de direction selon sa couleur.'],

        ['h2', 'Une scène du jeu'],
        ['p', 'Le puzzle de lumière PRISM, d’A Driven, introduit le prisme au chapitre 3, « Disperse » (disperser). Le prisme est triangulaire, et la direction vers laquelle pointe son sommet est fixée dans chaque niveau. En le touchant, on fait tourner le sommet vers l’une des quatre directions.'],
        ['p', 'Quand la lumière blanche entre dans le prisme <strong>du côté de la base</strong>, elle se sépare en trois faisceaux. Le rouge continue tout droit, le vert tourne à gauche et le bleu tourne à droite. La lumière blanche qui entre par une autre face du prisme ne se sépare pas et ressort en un seul faisceau. Une lumière déjà colorée, par exemple une lumière uniquement rouge, ne se sépare pas non plus et ressort en un seul faisceau.'],
        ['p', 'Dans les niveaux du chapitre 3, il faut bien orienter le prisme et choisir la face par laquelle entre la lumière pour que les trois couleurs atteignent leurs cristaux cibles. Quand les trois couleurs doivent allumer des cristaux différents, tout l’enjeu est de savoir par quelle face, et depuis quelle direction, faire entrer la lumière blanche. Le <a href="/fr/daily/">puzzle de lumière du jour</a> propose souvent des niveaux avec un prisme. En classe, avant de résoudre le niveau, demandez d’abord aux élèves de dessiner « où arrivera chacun des trois faisceaux de cette lumière blanche ? ».'],
      ],
      check: [
        {
          q: 'Quand la lumière blanche traverse un prisme, quelle couleur ressort la plus déviée, et laquelle la moins déviée ?',
          a: 'Le violet et le bleu sont les plus déviés, et le rouge le moins dévié. En effet, l’indice de réfraction du verre est un peu plus grand pour les lumières de plus courte longueur d’onde.',
        },
        {
          q: 'Que se passe-t-il si l’on éclaire un prisme avec une lumière uniquement rouge ?',
          a: 'Elle ne s’étale pas en bande de couleurs : elle ressort en un seul faisceau, même si le verre la dévie un peu. La dispersion forme une bande de couleurs à partir de la lumière blanche, qui est un mélange de plusieurs couleurs. Dans PRISM aussi, une lumière déjà colorée ne se sépare pas.',
        },
        {
          q: 'Comment se forme un arc-en-ciel ? Où retrouve-t-on le même principe que dans l’expérience du prisme ?',
          a: 'Pendant la pluie ou juste après, la lumière du soleil est réfractée et réfléchie dans les gouttes d’eau de l’air, et chaque couleur ressort dans une direction différente : on la voit alors comme une bande de couleurs. Chaque goutte sépare les couleurs comme un petit prisme.',
        },
      ],
      differs: [
        'Dans le verre réel, la dispersion est progressive et continue : toutes les longueurs d’onde, du rouge au violet, sont déviées de façon légèrement différente. Le prisme du jeu ne sépare la lumière qu’en trois faisceaux : rouge, vert et bleu.',
        'Dans le jeu, la lumière blanche ne se sépare que lorsqu’elle entre du côté de la base. Un prisme réel sépare les couleurs quelle que soit la face d’entrée, et si l’angle d’entrée change, l’angle des couleurs change aussi.',
        'Dans le jeu, les faisceaux séparés ne sortent que dans des directions fixes (tout droit, à gauche ou à droite). En réalité, ils peuvent sortir sous n’importe quel angle.',
        'Dans un prisme réel, la bande de couleurs ne part pas d’un seul point : les couleurs sont légèrement décalées, et leur luminosité varie d’une couleur à l’autre. Le jeu ne représente pas la luminosité.',
      ],
    },
  },
};
