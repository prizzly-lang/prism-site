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
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 구조·그림 위치는 es/fr과 같고(`dispersion-prism-<lang>.svg`,
 *   alt = learn-diagrams.mjs의 desc), 교육과정은 Kurikulum Merdeka(IPA SD fase C·SMP fase D), 독일은 주마다 다르다고 밝힌
 *   Sachunterricht·Physik Sek. I Optik, 브라질은 BNCC Ciências(anos iniciais/finais)에 「이어진다」 수준으로만 썼다(BNCC 코드는 넣지 않음).
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다.
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. dispersion은 ko 구조(본문 20항)를 따랐다. en에만 있는 절(「프리즘이 흰 빛을 가르는 방식」: 프리즘 그림, 분산 프리즘이란?, 색의 순서)은 옮기지 않았다.
 */
export default {
  slug: 'dispersion',
  order: 3,
  chapter: 3,
  date: '2026-11-21',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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
        ['h3', 'What is dispersion of light?'],
        ['p', 'Dispersion of light is the splitting of white light into its colors (British spelling: colours). People also call it light splitting or colour splitting. It happens because glass or water bends each color by a slightly different amount, so the colors leave in different directions and form a spectrum.'],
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

    id: {
      title: 'Dispersi cahaya',
      seoTitle: 'Dispersi cahaya: bagaimana prisma menguraikan cahaya putih menjadi warna-warni | PRISM',
      subtitle: 'PRISM, bab 3 “Disperse” (menyebar)',
      desc: 'Mengapa cahaya terurai menjadi warna-warna saat melewati prisma: percobaan dengan senter dan prisma kaca, pelangi, percobaan prisma Newton, dan bab 3 puzzle cahaya PRISM.',
      definition: 'Dispersi cahaya adalah peristiwa terurainya cahaya putih menjadi beberapa warna saat melewati benda seperti prisma, karena di dalam suatu bahan besar pembelokan (pembiasan) cahaya berbeda-beda menurut panjang gelombangnya (warnanya).',
      level: 'SD kelas 5–6 · SMP (pengayaan)',
      minutes: '10 menit',
      materials: 'Senter, prisma kaca yang bersudut runcing (kalau tidak ada, wadah bening berbentuk segitiga yang diisi air), selembar kertas putih, dan ruangan gelap.',
      curriculum: 'Dalam Kurikulum Merdeka di Indonesia, cahaya dipelajari dalam IPA (IPAS) SD fase C (kelas 5–6) dan IPA SMP fase D (kelas 7–9), termasuk sifat-sifat cahaya seperti merambat lurus, dipantulkan, dan dibiaskan. Halaman ini berkaitan dengan materi cahaya tersebut dan sedikit melampauinya sebagai pengayaan: halaman ini menjelaskan mengapa setiap warna dibelokkan dengan besar yang berbeda. Dasarnya, perambatan dan pemantulan cahaya, dipelajari lebih dulu; pembiasan dipelajari di SMP.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Di ruangan gelap, sorotkan cahaya senter ke selembar kertas putih. Cahayanya tampak putih. Sekarang berdirikan prisma kaca yang bersudut runcing di jalur cahaya (kalau tidak ada, wadah bening berbentuk segitiga yang diisi air juga bisa). Perhatikan bagaimana cahaya di kertas berubah.'],
        ['ol', [
          'Baringkan senter di atas meja sehingga cahayanya mengenai kertas putih. Pastikan kamu melihat satu berkas cahaya putih.',
          'Berdirikan prisma di tengah jalur cahaya. Atur agar cahaya masuk secara miring melalui salah satu sisi prisma.',
          'Putar prisma perlahan-lahan. Perhatikan urutan warna pada pita cahaya yang muncul di kertas. Kalau warnanya pucat dan sulit terlihat, buat ruangan lebih gelap.',
        ]],
        ['note', '<strong>Keselamatan</strong>: tepi kaca tajam, jadi hati-hati agar tanganmu tidak tergores. Jangan arahkan cahaya, atau cahaya yang dipantulkan kaca, langsung ke mata orang. Jangan gunakan laser pointer.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Cahaya putih sebenarnya adalah campuran cahaya dari banyak warna. Banyak panjang gelombang, dari merah sampai ungu, berkumpul dan tampak putih. Di dalam kaca, cahaya merambat lebih lambat daripada di udara dan arahnya berbelok, tetapi besar pembelokan setiap warna sedikit berbeda. Karena itu, walaupun cahaya masuk dengan sudut yang sama, setiap warna keluar ke arah yang berbeda, dan muncul pita warna di kertas.'],
        ['p', 'Kaca membelokkan cahaya ungu dan biru lebih banyak daripada cahaya merah. Karena itu, pada pita warna, ungu dan biru keluar dengan pembelokan besar, dan merah paling sedikit dibelokkan. Urutan warnanya adalah merah, jingga, kuning, hijau, biru, nila, dan ungu.'],
        ['img', {
          src: '/img/learn/dispersion-prism-id.svg',
          alt: 'Gambar: Seberkas cahaya putih masuk melalui sisi kiri prisma kaca berbentuk segitiga, dibiaskan di dalam kaca, lalu saat keluar melalui sisi kanan menyebar menjadi pita berbagai warna. Merah paling sedikit dibiaskan dan keluar paling atas; ungu paling banyak dibiaskan dan keluar paling bawah, ke arah alas prisma.',
          w: 640,
          h: 340,
        }],
        ['h3', 'Pelangi dari tetes air'],
        ['p', 'Saat hujan turun atau baru saja reda, jika kamu membelakangi matahari dan memandang tetes-tetes air di udara, kamu bisa melihat pelangi. Setiap tetes air membiaskan dan memantulkan cahaya seperti prisma kecil sehingga warnanya terurai. Tetes air yang tak terhitung jumlahnya melakukan hal itu bersama-sama.'],

        ['h2', 'Percobaan prisma Newton'],
        ['p', 'Pada akhir abad ke-17, Isaac Newton memasukkan cahaya matahari ke ruangan gelap melalui lubang kecil dan melewatkannya melalui prisma. Pita warna muncul di dinding. Lalu ia memilih satu warna saja dari pita itu dan melewatkannya melalui prisma kedua. Warna itu tidak terurai lagi. Terakhir, ia mengumpulkan kembali pita warna itu ke satu titik dan mendapatkan cahaya putih lagi.'],
        ['p', 'Percobaan ini menunjukkan bahwa cahaya putih adalah gabungan dari banyak warna. Sebelumnya, banyak orang mengira prisma “membuat” warna. Hasil Newton dihimpun dalam bukunya <em>Opticks</em> (Optika) yang terbit pada tahun 1704.'],

        ['h2', 'Untuk apa dispersi digunakan?'],
        ['ul', [
          '<strong>Spektroskop</strong>: menguraikan cahaya menurut warnanya untuk mengetahui cahaya apa saja yang terkandung di dalamnya. Para astronom menguraikan cahaya bintang dengan cara yang sama, mencari warna yang hilang, lalu mengetahui bahan penyusun bintang.',
          '<strong>Lensa kamera</strong>: titik fokus setiap warna sedikit berbeda, sehingga kadang muncul pinggiran berwarna di tepi foto. Lensa yang baik menggabungkan beberapa jenis kaca untuk mengurangi perbedaan itu.',
          '<strong>Komunikasi serat optik</strong>: setiap warna (panjang gelombang) merambat dengan kecepatan yang sedikit berbeda, dan ini membuat sinyal melebar. Perbedaan ini diperhitungkan saat merancangnya.',
        ]],
        ['p', 'Di halaman <a href="/id/learn/reflection/">pemantulan cahaya</a> dan <a href="/id/learn/beam-splitter/">cermin setengah tembus</a>, kita hanya membahas arah cahaya. Dispersi menambahkan satu hal: cahaya yang sama pun bisa berubah arah menurut warnanya.'],

        ['h2', 'Adegan dalam game'],
        ['p', 'Puzzle cahaya PRISM buatan A Driven memperkenalkan prisma di bab 3, “Disperse” (menyebar). Prisma berbentuk segitiga, dan arah yang ditunjuk puncaknya sudah ditentukan di setiap level. Jika diketuk, puncaknya berputar ke salah satu dari empat arah.'],
        ['p', 'Jika cahaya putih masuk ke prisma <strong>dari sisi alasnya</strong>, cahaya itu terurai menjadi tiga berkas. Merah terus lurus ke arah semula, hijau berbelok ke kiri, dan biru berbelok ke kanan. Cahaya putih yang masuk melalui sisi lain prisma tidak terurai dan keluar sebagai satu berkas. Cahaya yang sudah berwarna, misalnya cahaya merah saja, juga tidak terurai dan keluar sebagai satu berkas.'],
        ['p', 'Di level-level bab 3, kamu harus memutar prisma dengan tepat dan memilih sisi tempat cahaya masuk agar ketiga warna sampai ke kristal tujuannya. Kalau setiap warna harus menyalakan kristal yang berbeda, kuncinya adalah melalui sisi mana dan dari arah mana cahaya putih dimasukkan. Di <a href="/id/daily/">puzzle cahaya hari ini</a> juga sering muncul level dengan prisma. Di kelas, sebelum menyelesaikan level, minta siswa menggambar dulu “ke mana masing-masing dari tiga berkas cahaya putih ini akan sampai?”.'],
      ],
      check: [
        {
          q: 'Saat cahaya putih melewati prisma, warna apa yang paling banyak dibelokkan dan warna apa yang paling sedikit dibelokkan?',
          a: 'Ungu dan biru paling banyak dibelokkan, dan merah paling sedikit. Ini karena indeks bias kaca sedikit lebih besar untuk cahaya dengan panjang gelombang yang lebih pendek.',
        },
        {
          q: 'Apa yang terjadi jika prisma disinari cahaya yang hanya berwarna merah?',
          a: 'Cahaya itu tidak terurai menjadi pita warna, tetapi keluar sebagai satu berkas, walaupun kaca sedikit membelokkannya. Dispersi membentuk pita warna dari cahaya putih yang merupakan campuran banyak warna. Di PRISM pun, cahaya yang sudah berwarna tidak terurai.',
        },
        {
          q: 'Bagaimana pelangi terbentuk? Di mana prinsip yang sama dengan percobaan prisma?',
          a: 'Saat hujan turun atau baru saja reda, cahaya matahari dibiaskan dan dipantulkan di dalam tetes-tetes air di udara, dan setiap warna keluar ke arah yang berbeda sehingga terlihat sebagai pita warna. Setiap tetes air menguraikan warna seperti prisma kecil.',
        },
      ],
      differs: [
        'Pada kaca sungguhan, dispersi berlangsung halus dan bersambung: semua panjang gelombang, dari merah sampai ungu, dibelokkan sedikit berbeda. Prisma dalam game hanya menguraikan cahaya menjadi tiga berkas: merah, hijau, dan biru.',
        'Dalam game, cahaya putih hanya terurai jika masuk dari sisi alas. Prisma sungguhan menguraikan warna dari sisi mana pun cahaya masuk, dan jika sudut masuknya berubah, sudut warna-warna yang terurai juga berubah.',
        'Dalam game, berkas yang terurai hanya keluar ke arah yang sudah ditentukan (lurus, kiri, atau kanan). Dalam kenyataan, berkas itu bisa keluar dengan sudut berapa pun.',
        'Pada prisma sungguhan, pita warna tidak berawal dari satu titik, melainkan warnanya sedikit bergeser satu sama lain, dan kecerahannya juga berbeda-beda untuk setiap warna. Game tidak memperhitungkan kecerahan.',
      ],
    },

    de: {
      title: 'Die Dispersion des Lichts',
      seoTitle: 'Dispersion des Lichts: Wie ein Prisma weißes Licht in Farben zerlegt | PRISM',
      subtitle: 'PRISM, Kapitel 3 „Disperse“ (zerstreuen)',
      desc: 'Warum sich Licht in Farben aufspaltet, wenn es durch ein Prisma geht: ein Versuch mit Taschenlampe und Glasprisma, der Regenbogen, Newtons Prismenversuch und Kapitel 3 des Lichtpuzzles PRISM.',
      definition: 'Die Dispersion des Lichts ist die Erscheinung, dass weißes Licht beim Durchgang durch einen Körper wie ein Prisma in mehrere Farben zerlegt wird, weil Licht in einem Stoff je nach Wellenlänge (Farbe) unterschiedlich stark abgelenkt (gebrochen) wird.',
      level: 'Klasse 5 bis 6 · Sekundarstufe I (Vertiefung)',
      minutes: '10 Minuten',
      materials: 'Eine Taschenlampe, ein Glasprisma mit spitzer Kante (wenn du keins hast, ein dreieckiger durchsichtiger Behälter mit Wasser), ein Blatt weißes Papier und ein dunkler Raum.',
      curriculum: 'In Deutschland regelt jedes Bundesland seine Lehrpläne selbst, die Inhalte unterscheiden sich daher. In der Grundschule kommt Licht meist im Sachunterricht vor (Lichtquellen, Licht und Schatten), in der Sekundarstufe I dann im Physikunterricht im Bereich Optik (Ausbreitung des Lichts, Reflexion, Brechung, Farben). Diese Seite steht in Verbindung mit diesen Optik-Inhalten und geht als Vertiefung etwas darüber hinaus: Sie erklärt, warum jede Farbe unterschiedlich stark abgelenkt wird. Die Grundlagen, Ausbreitung und Reflexion des Lichts, kommen vorher; die Brechung in der Sekundarstufe I.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Leuchte in einem dunklen Raum mit einer Taschenlampe auf ein Blatt weißes Papier. Das Licht sieht weiß aus. Stelle jetzt ein Glasprisma mit spitzer Kante aufrecht in den Lichtweg (wenn du keins hast, geht auch ein dreieckiger durchsichtiger Behälter mit Wasser). Beobachte, wie sich das Licht auf dem Papier verändert.'],
        ['ol', [
          'Lege die Taschenlampe so auf den Tisch, dass ihr Licht auf das weiße Papier fällt. Prüfe, dass du einen einzigen weißen Lichtfleck siehst.',
          'Stelle das Prisma aufrecht mitten in den Lichtstrahl. Lass das Licht schräg durch eine seiner Flächen eintreten.',
          'Drehe das Prisma langsam. Achte auf die Reihenfolge der Farben in dem Lichtband, das auf dem Papier entsteht. Wenn die Farben so blass sind, dass man sie kaum sieht, mach den Raum noch dunkler.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Die Kanten des Glases sind scharf, pass auf, dass du dich nicht schneidest. Leuchte niemandem direkt in die Augen, auch nicht mit dem Licht, das vom Glas zurückgeworfen wird. Benutze keinen Laserpointer.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Weißes Licht ist in Wirklichkeit eine Mischung aus Licht vieler Farben. Viele Wellenlängen von Rot bis Violett kommen zusammen und sehen weiß aus. Im Glas ist das Licht langsamer als in Luft und ändert seine Richtung, aber jede Farbe wird ein bisschen unterschiedlich stark abgelenkt. Deshalb verlässt jede Farbe das Prisma in einer anderen Richtung, auch wenn das Licht unter demselben Winkel eintritt, und auf dem Papier entsteht ein Farbband.'],
        ['p', 'Glas lenkt violettes und blaues Licht stärker ab als rotes. Im Farbband werden Violett und Blau daher stark abgelenkt, Rot am wenigsten. Die Reihenfolge der Farben ist: Rot, Orange, Gelb, Grün, Blau, Indigo und Violett.'],
        ['img', {
          src: '/img/learn/dispersion-prism-de.svg',
          alt: 'Abbildung: Ein Strahl weißen Lichts tritt durch die linke Fläche eines dreieckigen Glasprismas ein, wird im Glas gebrochen und fächert sich beim Austritt aus der rechten Fläche zu einem Farbband auf. Rot wird am wenigsten gebrochen und tritt am weitesten oben aus; Violett wird am stärksten gebrochen und tritt am weitesten unten aus, zur Grundseite des Prismas hin.',
          w: 640,
          h: 340,
        }],
        ['h3', 'Der Regenbogen der Wassertropfen'],
        ['p', 'Wenn es regnet oder gerade aufgehört hat zu regnen und du mit dem Rücken zur Sonne auf die Wassertropfen in der Luft schaust, kannst du einen Regenbogen sehen. Jeder Tropfen bricht und reflektiert das Licht wie ein kleines Prisma und zerlegt es in Farben. Unzählige Tropfen tun das gemeinsam.'],

        ['h2', 'Newtons Prismenversuch'],
        ['p', 'Im späten 17. Jahrhundert ließ Isaac Newton Sonnenlicht durch ein kleines Loch in einen dunklen Raum fallen und schickte es durch ein Prisma. An der Wand erschien ein Farbband. Danach wählte er eine einzige Farbe aus dem Band aus und schickte sie durch ein zweites Prisma. Diese Farbe spaltete sich nicht weiter auf. Zum Schluss vereinigte er das Farbband wieder in einem Punkt und erhielt erneut weißes Licht.'],
        ['p', 'Dieser Versuch zeigt, dass weißes Licht die Summe vieler Farben ist. Vorher glaubten viele, das Prisma „erzeuge“ die Farben. Newtons Ergebnisse sind in seinem Buch <em>Opticks</em> (Optik) zusammengefasst, das 1704 erschien.'],

        ['h2', 'Wofür wird Dispersion genutzt?'],
        ['ul', [
          '<strong>Spektroskope</strong>: Sie fächern Licht nach Farben auf, um herauszufinden, welches Licht darin enthalten ist. Astronominnen und Astronomen fächern so das Licht von Sternen auf, suchen nach fehlenden Farben und erfahren daraus, woraus die Sterne bestehen.',
          '<strong>Kameraobjektive</strong>: Jede Farbe hat einen etwas anderen Brennpunkt, deshalb entstehen am Bildrand manchmal farbige Säume. Gute Objektive kombinieren mehrere Glassorten, um diesen Unterschied zu verringern.',
          '<strong>Glasfaser-Kommunikation</strong>: Jede Farbe (Wellenlänge) ist ein wenig unterschiedlich schnell, und das lässt das Signal auseinanderlaufen. Beim Entwurf wird dieser Unterschied berücksichtigt.',
        ]],
        ['p', 'Auf den Seiten über <a href="/de/learn/reflection/">die Reflexion des Lichts</a> und <a href="/de/learn/beam-splitter/">den halbdurchlässigen Spiegel</a> ging es nur um die Richtung des Lichts. Die Dispersion fügt hinzu, dass dasselbe Licht je nach Farbe seine Richtung unterschiedlich ändern kann.'],

        ['h2', 'Eine Szene aus dem Spiel'],
        ['p', 'Das Lichtpuzzle PRISM von A Driven führt das Prisma in Kapitel 3, „Disperse“ (zerstreuen), ein. Das Prisma ist dreieckig, und die Richtung, in die seine Spitze zeigt, ist in jedem Level vorgegeben. Tippst du darauf, dreht sich die Spitze in eine von vier Richtungen.'],
        ['p', 'Tritt weißes Licht <strong>von der Grundseite her</strong> in das Prisma ein, teilt es sich in drei Strahlen. Rot geht geradeaus weiter in die alte Richtung, Grün biegt nach links ab und Blau nach rechts. Weißes Licht, das durch eine andere Fläche des Prismas eintritt, teilt sich nicht und kommt als ein einziger Strahl heraus. Licht, das schon eine Farbe hat, zum Beispiel nur rotes Licht, teilt sich ebenfalls nicht und kommt als ein einziger Strahl heraus.'],
        ['p', 'In den Levels von Kapitel 3 musst du das Prisma richtig drehen und die Fläche wählen, durch die das Licht eintritt, damit alle drei Farben ihre Zielkristalle erreichen. Wenn jede Farbe einen anderen Kristall einschalten muss, kommt es darauf an, durch welche Fläche und aus welcher Richtung du das weiße Licht hineinschickst. Im <a href="/de/daily/">Lichtpuzzle des Tages</a> gibt es oft Levels mit Prismen. Lass im Unterricht vor dem Lösen zuerst zeichnen: „Wo kommt jeder der drei Strahlen dieses weißen Lichts an?“'],
      ],
      check: [
        {
          q: 'Welche Farbe wird beim Durchgang von weißem Licht durch ein Prisma am stärksten abgelenkt und welche am schwächsten?',
          a: 'Violett und Blau werden am stärksten abgelenkt, Rot am schwächsten. Das liegt daran, dass die Brechzahl von Glas für Licht mit kürzerer Wellenlänge etwas größer ist.',
        },
        {
          q: 'Was passiert, wenn du ein Prisma mit Licht beleuchtest, das nur rot ist?',
          a: 'Es fächert sich nicht zu einem Farbband auf, sondern kommt als ein einziger Strahl heraus, auch wenn das Glas es etwas ablenkt. Die Dispersion erzeugt ein Farbband aus weißem Licht, das eine Mischung vieler Farben ist. Auch in PRISM teilt sich Licht, das schon eine Farbe hat, nicht.',
        },
        {
          q: 'Wie entsteht ein Regenbogen? Wo steckt darin dasselbe Prinzip wie beim Prismenversuch?',
          a: 'Wenn es regnet oder gerade aufgehört hat, wird das Sonnenlicht in den Wassertropfen in der Luft gebrochen und reflektiert, und jede Farbe verlässt den Tropfen in einer anderen Richtung, sodass wir ein Farbband sehen. Jeder Tropfen zerlegt die Farben wie ein kleines Prisma.',
        },
      ],
      differs: [
        'In echtem Glas ist die Dispersion sanft und lückenlos: Alle Wellenlängen von Rot bis Violett werden ein wenig unterschiedlich abgelenkt. Das Prisma im Spiel teilt das Licht nur in drei Strahlen: Rot, Grün und Blau.',
        'Im Spiel teilt sich weißes Licht nur, wenn es von der Grundseite her eintritt. Ein echtes Prisma zerlegt die Farben, egal durch welche Fläche das Licht eintritt, und wenn sich der Eintrittswinkel ändert, ändern sich auch die Winkel der Farben.',
        'Im Spiel kommen die geteilten Strahlen nur in festen Richtungen heraus (geradeaus, links oder rechts). In Wirklichkeit können sie unter jedem beliebigen Winkel austreten.',
        'Bei einem echten Prisma beginnt das Farbband nicht in einem einzigen Punkt, sondern die Farben sind etwas gegeneinander verschoben, und auch die Helligkeit ist von Farbe zu Farbe verschieden. Das Spiel berücksichtigt keine Helligkeit.',
      ],
    },

    'pt-BR': {
      title: 'A dispersão da luz',
      seoTitle: 'Dispersão da luz: como um prisma decompõe a luz branca em cores | PRISM',
      subtitle: 'PRISM, capítulo 3 “Disperse” (dispersar)',
      desc: 'Por que a luz se separa em cores ao atravessar um prisma: um experimento com lanterna e prisma de vidro, o arco-íris, o experimento do prisma de Newton e o capítulo 3 do quebra-cabeça de luz PRISM.',
      definition: 'A dispersão da luz é o fenômeno em que a luz branca se separa em várias cores ao atravessar um objeto como um prisma, porque, dentro de um material, a luz é desviada (refratada) mais ou menos conforme seu comprimento de onda (sua cor).',
      level: '5º ano · anos finais do Ensino Fundamental (aprofundamento)',
      minutes: '10 minutos',
      materials: 'Uma lanterna, um prisma de vidro com uma aresta pontuda (se não tiver, um recipiente transparente triangular cheio de água), uma folha de papel branco e um cômodo escuro.',
      curriculum: 'No Brasil, a Base Nacional Comum Curricular (BNCC) trata da luz em Ciências do Ensino Fundamental: nos anos iniciais, com a propagação da luz e a interação da luz com os materiais, e nos anos finais, com a luz, as cores e os fenômenos ópticos. Esta página se relaciona com esses conteúdos sobre a luz e vai um pouco além, como aprofundamento: explica por que cada cor é desviada de um jeito diferente. A base, a propagação e a reflexão da luz, vem antes; a refração, nos anos finais.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Em um cômodo escuro, ilumine uma folha de papel branco com uma lanterna. A luz parece branca. Agora coloque em pé um prisma de vidro com uma aresta pontuda no caminho da luz (se não tiver, um recipiente transparente triangular cheio de água também serve). Observe como a luz muda no papel.'],
        ['ol', [
          'Deite a lanterna sobre a mesa de modo que a luz chegue ao papel branco. Confira que você vê uma única mancha de luz branca.',
          'Coloque o prisma em pé no meio do feixe. Faça a luz entrar inclinada por uma das faces.',
          'Gire o prisma devagar. Observe a ordem das cores da faixa de luz que aparece no papel. Se as cores estiverem tão fracas que quase não dá para ver, deixe o cômodo mais escuro.',
        ]],
        ['note', '<strong>Segurança</strong>: as arestas do vidro são afiadas, então tome cuidado para não se cortar. Não aponte a luz, nem a luz refletida pelo vidro, diretamente para os olhos de ninguém. Não use apontador laser.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'A luz branca é, na verdade, uma mistura de luzes de muitas cores. Muitos comprimentos de onda, do vermelho ao violeta, se juntam e parecem brancos. Dentro do vidro, a luz fica mais lenta do que no ar e muda de direção, mas cada cor é desviada numa quantidade um pouco diferente. Por isso, mesmo que a luz entre com o mesmo ângulo, cada cor sai numa direção diferente, e aparece uma faixa de cores no papel.'],
        ['p', 'O vidro desvia a luz violeta e azul mais do que a vermelha. Por isso, na faixa, o violeta e o azul saem muito desviados e o vermelho é o que menos se desvia. A ordem das cores é: vermelho, laranja, amarelo, verde, azul, anil e violeta.'],
        ['img', {
          src: '/img/learn/dispersion-prism-pt-BR.svg',
          alt: 'Figura: Um raio de luz branca entra pela face esquerda de um prisma triangular de vidro, é desviado dentro do vidro e, ao sair pela face direita, se abre em uma faixa de cores. O vermelho é o que menos se desvia e sai mais acima; o violeta é o que mais se desvia e sai mais abaixo, em direção à base do prisma.',
          w: 640,
          h: 340,
        }],
        ['h3', 'O arco-íris das gotas de água'],
        ['p', 'Enquanto chove ou logo depois da chuva, se você ficar de costas para o sol e olhar para as gotas de água no ar, poderá ver um arco-íris. Cada gota funciona como um pequeno prisma: refrata e reflete a luz e separa suas cores. Incontáveis gotas fazem isso ao mesmo tempo.'],

        ['h2', 'O experimento do prisma de Newton'],
        ['p', 'No final do século XVII, Isaac Newton deixou a luz do sol entrar em um quarto escuro por um pequeno furo e a fez passar por um prisma. Uma faixa de cores apareceu na parede. Depois, ele escolheu uma única cor da faixa e a fez passar por um segundo prisma. Essa cor não se separou mais. Por fim, ele reuniu de novo a faixa de cores em um ponto e obteve outra vez luz branca.'],
        ['p', 'Esse experimento mostra que a luz branca é a soma de muitas cores. Antes, muita gente achava que o prisma “fabricava” as cores. Os resultados de Newton foram reunidos em seu livro <em>Opticks</em> (Óptica), publicado em 1704.'],

        ['h2', 'Para que serve a dispersão?'],
        ['ul', [
          '<strong>Espectroscópios</strong>: abrem a luz por cores para descobrir que luzes ela contém. Os astrônomos abrem do mesmo jeito a luz das estrelas, procuram as cores que faltam e descobrem do que as estrelas são feitas.',
          '<strong>Lentes de câmera</strong>: cada cor tem um foco um pouco diferente, e às vezes aparecem bordas coloridas nas extremidades da foto. Boas lentes combinam vários tipos de vidro para reduzir essa diferença.',
          '<strong>Comunicação por fibra óptica</strong>: cada cor (comprimento de onda) viaja a uma velocidade um pouco diferente, e isso faz o sinal se espalhar. Quem projeta esses sistemas leva essa diferença em conta.',
        ]],
        ['p', 'Nas páginas sobre <a href="/pt-BR/learn/reflection/">a reflexão da luz</a> e <a href="/pt-BR/learn/beam-splitter/">o espelho semitransparente</a>, tratamos só da direção da luz. A dispersão acrescenta algo: a mesma luz pode mudar de direção conforme a cor.'],

        ['h2', 'Uma cena do jogo'],
        ['p', 'O quebra-cabeça de luz PRISM, da A Driven, apresenta o prisma no capítulo 3, “Disperse” (dispersar). O prisma tem forma de triângulo, e a direção para onde aponta seu vértice é definida em cada fase. Ao tocar nele, o vértice gira para uma de quatro direções.'],
        ['p', 'Se a luz branca entra no prisma <strong>pelo lado da base</strong>, ela se separa em três feixes. O vermelho segue reto na mesma direção, o verde vira à esquerda e o azul vira à direita. A luz branca que entra por outra face do prisma não se separa e sai como um único feixe. A luz que já tem cor, por exemplo uma luz só vermelha, também não se separa e sai como um único feixe.'],
        ['p', 'Nas fases do capítulo 3, você precisa girar bem o prisma e escolher a face por onde a luz entra para que as três cores cheguem aos seus cristais. Quando cada cor precisa acender um cristal diferente, o segredo está em por qual face e de qual direção você faz a luz branca entrar. No <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a> aparecem muitas vezes fases com prismas. Em sala de aula, antes de resolver a fase, peça aos alunos que desenhem primeiro “aonde vai chegar cada um dos três feixes desta luz branca?”.'],
      ],
      check: [
        {
          q: 'Quando a luz branca atravessa um prisma, qual cor sai mais desviada e qual sai menos desviada?',
          a: 'O violeta e o azul são os que mais se desviam, e o vermelho é o que menos se desvia. Isso acontece porque o índice de refração do vidro é um pouco maior quanto mais curto é o comprimento de onda da luz.',
        },
        {
          q: 'O que acontece se você iluminar um prisma com uma luz que é só vermelha?',
          a: 'Ela não se abre em uma faixa de cores: sai como um único feixe, embora o vidro a desvie um pouco. A dispersão forma uma faixa de cores a partir da luz branca, que é uma mistura de muitas cores. No PRISM, a luz que já tem cor também não se separa.',
        },
        {
          q: 'Como se forma um arco-íris? Onde está o mesmo princípio do experimento com o prisma?',
          a: 'Enquanto chove ou logo depois, a luz do sol é refratada e refletida dentro das gotas de água no ar, e cada cor sai numa direção diferente, por isso a vemos como uma faixa de cores. Cada gota separa as cores como um pequeno prisma.',
        },
      ],
      differs: [
        'No vidro real, a dispersão é suave e contínua: todos os comprimentos de onda, do vermelho ao violeta, são desviados de um jeito um pouco diferente. O prisma do jogo separa a luz só em três feixes: vermelho, verde e azul.',
        'No jogo, a luz branca só se separa quando entra pelo lado da base. Um prisma real separa as cores seja qual for a face de entrada, e, se o ângulo de entrada muda, o ângulo das cores também muda.',
        'No jogo, os feixes separados só saem em direções fixas (reto, à esquerda ou à direita). Na realidade, podem sair com qualquer ângulo.',
        'Em um prisma real, a faixa de cores não começa em um único ponto: as cores ficam um pouco deslocadas, e o brilho também muda de uma cor para outra. O jogo não representa o brilho.',
      ],
    },

    vi: {
      title: 'Sự tán sắc ánh sáng',
      subtitle: 'PRISM, chương 3 “Dispersion” (tán sắc)',
      seoTitle: 'Sự tán sắc ánh sáng: lăng kính tách ánh sáng trắng như thế nào | PRISM',
      desc: 'Sự tán sắc ánh sáng: lăng kính tách ánh sáng trắng thành quang phổ vì thủy tinh làm mỗi màu khúc xạ khác nhau. Có hình minh họa, thứ tự các màu và một thí nghiệm dễ làm.',
      definition: 'Tán sắc ánh sáng là sự trải rộng của ánh sáng trắng thành các màu của nó, vì mức độ một vật liệu làm lệch ánh sáng phụ thuộc vào bước sóng (màu), nên một lăng kính hay một giọt nước tách các màu ra.',
      level: 'từ tiểu học lớp trên đến THCS (chủ đề mở rộng)',
      minutes: '10 phút',
      materials: 'Một chiếc đèn pin, một lăng kính thủy tinh có cạnh nhọn (hoặc một hộp trong suốt hình tam giác đựng đầy nước), một tờ giấy trắng và một căn phòng tối.',
      curriculum: 'Đây là chủ đề mở rộng, liên quan đến nội dung về ánh sáng trong Chương trình Giáo dục phổ thông 2018 của Việt Nam (môn Khoa học ở tiểu học; môn Khoa học tự nhiên ở THCS, chủ đề ánh sáng), chủ yếu là sự phản xạ và khúc xạ ánh sáng. Trang này không bám sát một yêu cầu cần đạt nào và xây dựng trên các trang về phản xạ và khúc xạ.',
      body: [
        ['h2', 'Lăng kính tách ánh sáng trắng như thế nào'],
        ['img', {
          src: '/img/learn/dispersion-prism-vi.svg',
          alt: 'Hình minh họa: một tia sáng trắng đi vào mặt trái của một lăng kính thủy tinh hình tam giác, bị lệch bên trong thủy tinh và đi ra khỏi mặt phải, trải thành một dải màu. Màu đỏ bị lệch ít nhất và đi ra cao nhất; màu tím bị lệch nhiều nhất và đi ra thấp nhất, về phía đáy của lăng kính.',
          w: 640,
          h: 340,
        }],
        ['p', 'Ánh sáng chậm lại khi đi từ không khí vào thủy tinh, và nó bị lệch ở bề mặt. Sự lệch này gọi là khúc xạ. Mức độ thủy tinh làm chậm ánh sáng được đo bằng <strong>chiết suất</strong>, và trong thủy tinh chiết suất hơi khác nhau với mỗi màu: với thủy tinh thông thường, nó khoảng 1,51 với ánh sáng đỏ và khoảng 1,53 với ánh sáng tím.'],
        ['p', 'Một lăng kính làm lệch ánh sáng hai lần, một lần khi vào và một lần khi ra, và cả hai lần lệch đều bẻ ánh sáng về phía đáy của lăng kính. Vì ánh sáng tím có chiết suất lớn hơn nên nó bị lệch nhiều nhất; ánh sáng đỏ bị lệch ít nhất. Ánh sáng trắng đi vào như một tia sẽ đi ra thành một chùm màu hình quạt gọi là <strong>quang phổ</strong>. Sự trải ánh sáng theo màu này là <strong>sự tán sắc</strong>.'],
        ['h3', 'Lăng kính tán sắc là gì?'],
        ['p', 'Lăng kính tán sắc là lăng kính dùng để tách ánh sáng thành các màu, như lăng kính thủy tinh hình tam giác trong hình minh họa. Các lăng kính khác chỉ dùng để đổi hướng ánh sáng bằng cách phản xạ nó, ví dụ trong ống nhòm và kính tiềm vọng. Chúng được gọi là lăng kính phản xạ, và được thiết kế để các màu không bị tách ra.'],
        ['h3', 'Thứ tự các màu'],
        ['p', 'Từ bị lệch ít nhất đến bị lệch nhiều nhất: đỏ, cam, vàng, xanh lá, xanh dương, chàm và tím. Ánh sáng đỏ có bước sóng dài nhất và ánh sáng tím ngắn nhất, nên trong thủy tinh, bước sóng càng ngắn thì ánh sáng càng bị lệch nhiều.'],

        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Trong phòng tối, chiếu đèn pin vào một tờ giấy trắng. Ánh sáng trông có màu trắng. Bây giờ đặt một lăng kính thủy tinh đứng trên đường đi của ánh sáng (một hộp trong suốt hình tam giác đựng nước cũng được). Quan sát ánh sáng trên tờ giấy thay đổi thế nào.'],
        ['ol', [
          'Đặt đèn pin nằm nghiêng trên bàn sao cho chùm sáng chiếu vào tờ giấy trắng. Kiểm tra là bạn có một vệt sáng trắng.',
          'Đặt lăng kính vào giữa chùm sáng, sao cho ánh sáng đi vào một mặt theo một góc nghiêng.',
          'Từ từ xoay lăng kính. Nhìn thứ tự của dải màu xuất hiện trên tờ giấy. Nếu các màu mờ, hãy làm căn phòng tối hơn.',
        ]],
        ['note', '<strong>An toàn</strong>: cạnh thủy tinh có thể sắc, nên hãy cầm cẩn thận. Không chiếu ánh sáng, hoặc ánh sáng phản xạ từ thủy tinh, vào mắt ai. Không dùng bút laser.'],

        ['h2', 'Điều gì đã xảy ra?'],
        ['p', 'Ánh sáng trắng thật ra là hỗn hợp của nhiều màu. Các bước sóng từ đỏ đến tím trộn với nhau, và kết quả trông có màu trắng. Trong thủy tinh, ánh sáng chậm lại và bị lệch, và mỗi màu lệch một lượng hơi khác nhau. Vì vậy ánh sáng đi vào cùng một góc sẽ đi ra theo một hướng khác nhau với mỗi màu, và một dải màu xuất hiện trên tờ giấy.'],
        ['p', 'Như trong hình minh họa ở trên, màu tím và xanh dương bị lệch nhiều nhất còn màu đỏ ít nhất, nên màu đỏ xuất hiện ở một đầu của dải còn màu tím ở đầu kia.'],
        ['h3', 'Cầu vồng trong giọt mưa'],
        ['p', 'Trong lúc mưa hoặc ngay sau khi mưa, hãy đứng quay lưng về phía Mặt Trời và nhìn những giọt nước trong không khí, bạn có thể thấy một cầu vồng. Mỗi giọt nước hoạt động như một lăng kính nhỏ, làm lệch và phản xạ ánh sáng và tách các màu của nó. Vô số giọt nước làm điều này cùng nhau.'],

        ['h2', 'Thí nghiệm lăng kính của Newton'],
        ['p', 'Vào cuối những năm 1600, Isaac Newton cho ánh sáng Mặt Trời đi vào một căn phòng tối qua một lỗ nhỏ và cho nó đi qua một lăng kính. Một dải màu xuất hiện trên tường. Sau đó ông chọn một màu trong dải và cho nó đi qua một lăng kính thứ hai. Màu đó không tách thêm nữa. Cuối cùng ông gom các màu lại về một chỗ để tạo lại ánh sáng trắng.'],
        ['p', 'Thí nghiệm cho thấy ánh sáng trắng là hỗn hợp của các màu. Trước đó, nhiều người tin rằng lăng kính tạo ra các màu. Các kết quả của Newton được tập hợp trong cuốn sách Opticks của ông, xuất bản năm 1704.'],

        ['h2', 'Sự tán sắc được dùng ở đâu?'],
        ['ul', [
          '<strong>Máy quang phổ</strong>: trải ánh sáng theo màu để biết nó chứa gì. Các nhà thiên văn trải ánh sáng của các ngôi sao theo cách tương tự và tìm xem những màu nào bị thiếu, điều này cho họ biết ngôi sao được tạo thành từ gì.',
          '<strong>Ống kính máy ảnh</strong>: mỗi màu hội tụ ở một điểm hơi khác nhau, nên ảnh có thể có viền màu ở mép. Những ống kính tốt kết hợp nhiều loại thủy tinh để giảm điều này.',
          '<strong>Truyền thông bằng cáp quang</strong>: các màu (bước sóng) khác nhau truyền với tốc độ hơi khác nhau, có thể làm tín hiệu bị loe ra. Người thiết kế tính đến điều này.',
        ]],
        ['p', 'Các trang về <a href="/vi/learn/reflection/">sự phản xạ ánh sáng</a> và <a href="/vi/learn/beam-splitter/">gương bán mờ (bộ tách tia)</a> chỉ nói về hướng của ánh sáng. Sự tán sắc thêm vào rằng hướng đó có thể phụ thuộc vào màu của chính ánh sáng ấy.'],

        ['h2', 'Một cảnh trong trò chơi'],
        ['p', 'Trong trò chơi giải đố ánh sáng PRISM, chương 3 “Dispersion” (tán sắc) giới thiệu lăng kính. Lăng kính có hình tam giác, và hướng của đỉnh được đặt theo từng câu đố. Chạm vào nó sẽ xoay lăng kính sang một trong bốn hướng.'],
        ['p', 'Khi ánh sáng trắng đi vào qua <strong>mặt đáy</strong> của lăng kính, nó tách thành ba tia. Đỏ đi thẳng, xanh lá rẽ trái và xanh dương rẽ phải. Ánh sáng trắng đi vào qua bất kỳ mặt nào khác thì đi ra thành một tia mà không tách. Ánh sáng đã có màu, ví dụ ánh sáng chỉ có màu đỏ, cũng đi ra thành một tia.'],
        ['p', 'Ở chương 3, câu đố yêu cầu bạn xoay lăng kính và chọn mặt mà ánh sáng đi vào, để cả ba màu tới được các tinh thể mục tiêu của chúng. Khi ba màu phải thắp sáng các tinh thể khác nhau, câu hỏi là ánh sáng trắng nên đi vào mặt nào và từ hướng nào. <a href="/vi/daily/">Câu đố mỗi ngày</a> thường có một lăng kính. Trên lớp, hãy yêu cầu học sinh vẽ ba tia sẽ đi đâu trước khi giải bàn chơi.'],
      ],
      check: [
        {
          q: 'Khi ánh sáng trắng đi qua một lăng kính, màu nào bị lệch nhiều nhất và màu nào bị lệch ít nhất?',
          a: 'Tím và xanh dương bị lệch nhiều nhất, và đỏ bị lệch ít nhất. Thủy tinh có chiết suất hơi lớn hơn với các bước sóng ngắn hơn.',
        },
        {
          q: 'Điều gì xảy ra nếu chiếu ánh sáng chỉ có màu đỏ vào một lăng kính?',
          a: 'Nó không trải thành một dải. Nó đi ra thành một tia, dù thủy tinh vẫn làm nó lệch một chút. Sự tán sắc tạo ra một dải màu từ một hỗn hợp như ánh sáng trắng. Trong PRISM, ánh sáng đã có màu cũng đi ra thành một tia.',
        },
        {
          q: 'Cầu vồng hình thành như thế nào, và nguyên lý đó hoạt động ở đâu nữa?',
          a: 'Trong lúc mưa hoặc ngay sau khi mưa, ánh sáng Mặt Trời bị lệch và phản xạ bên trong các giọt nước trong không khí, và mỗi màu đi ra theo một hướng hơi khác nhau, nên nó hiện ra thành một dải màu. Mỗi giọt nước tách các màu như một lăng kính nhỏ.',
        },
      ],
      differs: [
        'Trong thủy tinh thật, sự tán sắc diễn ra từ từ và liên tục: mọi bước sóng từ đỏ đến tím đều lệch một lượng hơi khác nhau. Lăng kính trong trò chơi chỉ tách ánh sáng thành ba tia: đỏ, xanh lá và xanh dương.',
        'Trong trò chơi, ánh sáng trắng chỉ tách khi đi vào qua mặt đáy. Một lăng kính thật tách ánh sáng qua mặt nào cũng được, và đổi góc đi vào sẽ đổi góc của các màu.',
        'Trong trò chơi, các tia sau khi tách chỉ đi ra theo những hướng cố định (thẳng, trái hoặc phải), theo từng bước 90 độ. Ngoài đời, chúng đi ra theo bất kỳ góc nào.',
        'Trong một lăng kính thật, dải màu không bắt đầu từ một điểm, và độ sáng của nó thay đổi từ màu này sang màu khác. Trò chơi không mô phỏng độ sáng.',
      ],
    },

    it: {
      title: 'La dispersione della luce',
      subtitle: 'PRISM, capitolo 3 “Dispersion” (dispersione)',
      seoTitle: 'Dispersione della luce: come un prisma separa la luce bianca | PRISM',
      desc: 'La dispersione della luce: un prisma separa la luce bianca in uno spettro perché il vetro devia ogni colore in modo diverso. Con uno schema, l’ordine dei colori e un esperimento facile.',
      definition: 'La dispersione della luce è l’allargarsi della luce bianca nei suoi colori, perché la quantità di cui un materiale devia la luce dipende dalla lunghezza d’onda (colore), quindi un prisma o una goccia d’acqua separa i colori.',
      level: 'dalla scuola primaria (classi alte) alla secondaria di primo grado (argomento di approfondimento)',
      minutes: '10 minuti',
      materials: 'Una torcia, un prisma di vetro con uno spigolo (oppure un contenitore trasparente triangolare pieno d’acqua), un foglio di carta bianco e una stanza buia.',
      curriculum: 'È un argomento di approfondimento che si collega ai contenuti sulla luce delle Indicazioni nazionali per le scienze (scuola primaria e scuola secondaria di primo grado), soprattutto riflessione e rifrazione della luce. La pagina non segue un obiettivo preciso e si basa sulle pagine sulla riflessione e sulla rifrazione.',
      body: [
        ['h2', 'Come un prisma separa la luce bianca'],
        ['img', {
          src: '/img/learn/dispersion-prism-it.svg',
          alt: 'Figura: un raggio di luce bianca entra nella faccia sinistra di un prisma di vetro triangolare, si piega dentro il vetro ed esce dalla faccia destra aperto in una banda di colori. Il rosso è deviato di meno ed esce più in alto; il violetto è deviato di più ed esce più in basso, verso la base del prisma.',
          w: 640,
          h: 340,
        }],
        ['p', 'La luce rallenta quando passa dall’aria al vetro, e si piega sulla superficie. Questa deviazione si chiama rifrazione. Di quanto il vetro rallenta la luce si misura con l’<strong>indice di rifrazione</strong>, e nel vetro l’indice di rifrazione è leggermente diverso per ogni colore: per il vetro comune è circa 1,51 per la luce rossa e circa 1,53 per la luce violetta.'],
        ['p', 'Un prisma devia la luce due volte, una quando entra e un’altra quando esce, ed entrambe le deviazioni piegano la luce verso la base del prisma. Poiché la luce violetta ha l’indice di rifrazione maggiore, è deviata di più; il rosso è deviato di meno. La luce bianca che è entrata come un solo raggio esce come un ventaglio di colori chiamato <strong>spettro</strong>. Questo allargarsi della luce per colori è la <strong>dispersione</strong>.'],
        ['h3', 'Che cos’è un prisma dispersivo?'],
        ['p', 'Un prisma dispersivo è un prisma usato per separare la luce nei suoi colori, come il prisma di vetro triangolare nello schema. Altri prismi servono solo a cambiare la direzione della luce riflettendola, per esempio nei binocoli e nei periscopi. Si chiamano prismi riflettenti, e sono progettati in modo che i colori non si separino.'],
        ['h3', 'L’ordine dei colori'],
        ['p', 'Dal meno deviato al più deviato: rosso, arancione, giallo, verde, blu, indaco e violetto. La luce rossa ha la lunghezza d’onda più lunga e quella violetta la più corta, quindi nel vetro, quanto più corta è la lunghezza d’onda, tanto più la luce viene deviata.'],

        ['h2', 'Un piccolo esperimento'],
        ['p', 'In una stanza buia, punta una torcia su un foglio di carta bianco. La luce appare bianca. Ora metti un prisma di vetro in piedi sul percorso della luce (va bene anche un contenitore trasparente triangolare pieno d’acqua). Osserva come cambia la luce sul foglio.'],
        ['ol', [
          'Appoggia la torcia di lato su un tavolo in modo che il fascio colpisca il foglio bianco. Controlla di avere una sola macchia bianca.',
          'Metti il prisma in mezzo al fascio, in modo che la luce entri in una faccia con un certo angolo.',
          'Gira lentamente il prisma. Guarda l’ordine della banda colorata che compare sul foglio. Se i colori sono deboli, rendi la stanza più buia.',
        ]],
        ['note', '<strong>Sicurezza</strong>: i bordi del vetro possono essere affilati, quindi maneggialo con cura. Non puntare la luce, né la luce riflessa dal vetro, negli occhi di nessuno. Non usare puntatori laser.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'La luce bianca è in realtà una miscela di molti colori. Le lunghezze d’onda dal rosso al violetto si mescolano, e il risultato appare bianco. Nel vetro la luce rallenta e si piega, e ogni colore si piega di una quantità leggermente diversa. Così la luce che entra con lo stesso angolo esce in una direzione diversa per ogni colore, e sul foglio compare una banda di colori.'],
        ['p', 'Come nello schema qui sopra, il violetto e il blu sono deviati di più e il rosso di meno, quindi il rosso compare a un’estremità della banda e il violetto all’altra.'],
        ['h3', 'Arcobaleni nelle gocce di pioggia'],
        ['p', 'Durante la pioggia o subito dopo, mettiti con il Sole alle spalle e guarda le goccioline nell’aria: puoi vedere un arcobaleno. Ogni gocciolina agisce come un piccolo prisma, piegando e riflettendo la luce e separandone i colori. Innumerevoli goccioline lo fanno insieme.'],

        ['h2', 'L’esperimento di Newton con il prisma'],
        ['p', 'Alla fine del Seicento, Isaac Newton fece entrare la luce del Sole in una stanza buia attraverso un piccolo foro e la fece passare attraverso un prisma. Sulla parete comparve una banda di colori. Poi scelse un colore della banda e lo fece passare attraverso un secondo prisma. Quel colore non si separò ulteriormente. Infine riunì i colori in un solo punto per formare di nuovo luce bianca.'],
        ['p', 'L’esperimento mostrò che la luce bianca è una miscela di colori. Prima di allora molti credevano che fosse il prisma a creare i colori. I risultati di Newton furono raccolti nel suo libro Opticks, pubblicato nel 1704.'],

        ['h2', 'Dove si usa la dispersione?'],
        ['ul', [
          '<strong>Spettrometri</strong>: distribuiscono la luce per colori per scoprire cosa contiene. Gli astronomi distribuiscono la luce delle stelle allo stesso modo e trovano quali colori mancano, cosa che dice di cosa è fatta la stella.',
          '<strong>Obiettivi delle fotocamere</strong>: ogni colore mette a fuoco in un punto leggermente diverso, quindi le foto possono mostrare frange colorate ai bordi. I buoni obiettivi combinano più tipi di vetro per ridurre questo effetto.',
          '<strong>Comunicazioni in fibra ottica</strong>: colori (lunghezze d’onda) diversi viaggiano a velocità leggermente diverse, il che può allargare un segnale. I progettisti ne tengono conto.',
        ]],
        ['p', 'Le pagine sulla <a href="/it/learn/reflection/">riflessione della luce</a> e sugli <a href="/it/learn/beam-splitter/">specchi semiriflettenti (divisori di fascio)</a> trattavano solo la direzione della luce. La dispersione aggiunge che la direzione può dipendere dal colore della stessa luce.'],

        ['h2', 'Una scena del gioco'],
        ['p', 'Nel puzzle di luce PRISM, il capitolo 3 “Dispersion” (dispersione) introduce il prisma. Un prisma è triangolare, e la direzione della sua punta è stabilita da ogni puzzle. Toccarlo lo gira in una delle quattro direzioni.'],
        ['p', 'Quando la luce bianca entra dal <strong>lato della base</strong> del prisma, si separa in tre raggi. Il rosso va dritto, il verde gira a sinistra e il blu gira a destra. La luce bianca che entra da qualsiasi altra faccia esce come un solo raggio senza separarsi. Anche la luce che ha già un colore, per esempio luce solo rossa, esce come un solo raggio.'],
        ['p', 'Nel capitolo 3, il puzzle ti chiede di girare il prisma e scegliere da quale faccia entra la luce, in modo che tutti e tre i colori raggiungano i loro cristalli obiettivo. Quando i tre colori devono accendere cristalli diversi, la domanda è da quale faccia deve entrare la luce bianca e da quale direzione. L’<a href="/it/daily/">enigma del giorno</a> include spesso un prisma. In classe, chiedi agli alunni di disegnare dove andranno i tre raggi prima di risolvere il campo di gioco.'],
      ],
      check: [
        {
          q: 'Quando la luce bianca attraversa un prisma, quali colori si deviano di più e quale di meno?',
          a: 'Il violetto e il blu si deviano di più, e il rosso si devia di meno. Il vetro ha un indice di rifrazione leggermente maggiore per le lunghezze d’onda più corte.',
        },
        {
          q: 'Che cosa succede se mandi luce solo rossa in un prisma?',
          a: 'Non si allarga in una banda. Esce come un solo raggio, anche se il vetro la devia comunque un po’. La dispersione crea una banda di colori da una miscela come la luce bianca. In PRISM, anche la luce che ha già un colore esce come un solo raggio.',
        },
        {
          q: 'Come si forma un arcobaleno, e dove agisce lo stesso principio?',
          a: 'Durante la pioggia o subito dopo, la luce del Sole si piega e si riflette dentro le goccioline nell’aria, e ogni colore esce in una direzione leggermente diversa, quindi appare come una banda di colori. Ogni gocciolina separa i colori come un piccolo prisma.',
        },
      ],
      differs: [
        'Nel vetro reale la dispersione è graduale e continua: ogni lunghezza d’onda dal rosso al violetto si devia di una quantità leggermente diversa. Il prisma del gioco separa la luce in soli tre raggi: rosso, verde e blu.',
        'Nel gioco la luce bianca si separa solo quando entra dal lato della base. Un prisma reale separa la luce da qualsiasi faccia, e un cambio dell’angolo di ingresso cambia gli angoli dei colori.',
        'Nel gioco i raggi separati escono solo in direzioni fisse (dritto, a sinistra o a destra), a scatti di 90 gradi. Nella realtà escono con qualsiasi angolo.',
        'In un prisma reale la banda colorata non parte da un punto, e la sua luminosità varia da colore a colore. Il gioco non modella la luminosità.',
      ],
    },

    tr: {
      title: 'Işığın dispersiyonu',
      subtitle: 'PRISM, 3. bölüm “Dispersion” (dispersiyon)',
      seoTitle: 'Işığın dispersiyonu: bir prizma beyaz ışığı nasıl ayırır | PRISM',
      desc: 'Işığın dispersiyonu: cam her rengi farklı kırdığı için bir prizma beyaz ışığı tayfa ayırır. Bir şekil, renklerin sırası ve kolay bir deneyle.',
      definition: 'Işığın dispersiyonu, beyaz ışığın renklerine yayılmasıdır; çünkü bir malzemenin ışığı ne kadar kıracağı dalga boyuna (renge) bağlıdır ve bu yüzden bir prizma ya da bir su damlası renkleri ayırır.',
      level: 'ilkokul üst sınıflardan ortaokula (ek konu)',
      minutes: '10 dakika',
      materials: 'Bir el feneri, kenarı sivri bir cam prizma (ya da suyla doldurulmuş üçgen şeffaf bir kap), bir tabaka beyaz kâğıt ve karanlık bir oda.',
      curriculum: 'Bu, Türkiye’de MEB Fen Bilimleri Dersi Öğretim Programı’ndaki ışık içerikleriyle (ilkokul ve ortaokul fen bilimleri), özellikle ışığın yansıması ve kırılmasıyla ilgili bir ek konudur. Sayfa belirli bir kazanıma tam oturmaz ve yansıma ile kırılma sayfalarının üstüne kurulur.',
      body: [
        ['h2', 'Bir prizma beyaz ışığı nasıl ayırır'],
        ['img', {
          src: '/img/learn/dispersion-prism-tr.svg',
          alt: 'Şekil: bir beyaz ışık ışını üçgen bir cam prizmanın sol yüzüne giriyor, camın içinde kırılıyor ve sağ yüzden bir renk şeridi halinde yayılarak çıkıyor. Kırmızı en az kırılır ve en yukarıdan çıkar; mor en çok kırılır ve prizmanın tabanına doğru en aşağıdan çıkar.',
          w: 640,
          h: 340,
        }],
        ['p', 'Işık havadan cama geçerken yavaşlar ve yüzeyde kırılır. Bu bükülmeye kırılma denir. Camın ışığı ne kadar yavaşlattığı <strong>kırılma indisi</strong> ile ölçülür ve camda kırılma indisi her renk için biraz farklıdır: sıradan cam için kırmızı ışıkta yaklaşık 1,51, mor ışıkta yaklaşık 1,53’tür.'],
        ['p', 'Bir prizma ışığı iki kez kırar, biri girerken, diğeri çıkarken; ve her iki kırılma da ışığı prizmanın tabanına doğru çevirir. Mor ışığın kırılma indisi daha büyük olduğu için en çok kırılır; kırmızı en az kırılır. Tek bir ışın olarak giren beyaz ışık, <strong>tayf</strong> (spektrum) denen yelpaze biçimli bir renk demeti olarak çıkar. Işığın renklerine göre bu şekilde yayılması <strong>dispersiyondur</strong>.'],
        ['h3', 'Dispersif prizma nedir?'],
        ['p', 'Dispersif prizma, şekildeki üçgen cam prizma gibi, ışığı renklerine ayırmak için kullanılan prizmadır. Diğer prizmalar, örneğin dürbünlerde ve periskoplarda, ışığı yansıtarak yalnızca yönünü değiştirmek için kullanılır. Bunlara yansıtıcı prizmalar denir ve renkler ayrılmayacak şekilde tasarlanır.'],
        ['h3', 'Renklerin sırası'],
        ['p', 'En az kırılandan en çok kırılana: kırmızı, turuncu, sarı, yeşil, mavi, çivit ve mor. Kırmızı ışığın dalga boyu en uzun, morunki en kısadır; bu yüzden camda dalga boyu ne kadar kısaysa ışık o kadar çok kırılır.'],

        ['h2', 'Küçük bir deney'],
        ['p', 'Karanlık bir odada el fenerini bir tabaka beyaz kâğıda tut. Işık beyaz görünür. Şimdi ışığın yoluna bir cam prizmayı dik koy (suyla dolu üçgen şeffaf bir kap da olur). Kâğıttaki ışığın nasıl değiştiğini izle.'],
        ['ol', [
          'El fenerini masaya yan yatır; ışığı beyaz kâğıda düşsün. Tek bir beyaz leke olduğundan emin ol.',
          'Prizmayı ışığın ortasına koy; ışık bir yüze eğik bir açıyla girsin.',
          'Prizmayı yavaşça çevir. Kâğıtta beliren renkli şeridin sırasına bak. Renkler soluksa odayı daha karanlık yap.',
        ]],
        ['note', '<strong>Güvenlik</strong>: camın kenarları keskin olabilir, dikkatli tut. Işığı ya da camdan yansıyan ışığı kimsenin gözüne tutma. Lazer işaretleyici kullanma.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Beyaz ışık aslında birçok rengin karışımıdır. Kırmızıdan mora kadar dalga boyları birbirine karışır ve sonuç beyaz görünür. Camda ışık yavaşlar ve kırılır; her renk biraz farklı miktarda kırılır. Böylece aynı açıyla giren ışık her renk için farklı bir yönde çıkar ve kâğıtta bir renk şeridi belirir.'],
        ['p', 'Yukarıdaki şekilde olduğu gibi mor ve mavi en çok, kırmızı en az kırılır; bu yüzden kırmızı şeridin bir ucunda, mor diğer ucunda görünür.'],
        ['h3', 'Yağmur damlalarında gökkuşağı'],
        ['p', 'Yağmur sırasında ya da hemen sonrasında Güneş arkanda dururken havadaki damlacıklara bak; bir gökkuşağı görebilirsin. Her damlacık küçük bir prizma gibi davranır; ışığı kırar, yansıtır ve renklerini ayırır. Sayısız damlacık bunu birlikte yapar.'],

        ['h2', 'Newton’un prizma deneyi'],
        ['p', '1600’lerin sonunda Isaac Newton, Güneş ışığını küçük bir delikten karanlık bir odaya aldı ve bir prizmadan geçirdi. Duvarda bir renk şeridi belirdi. Sonra şeritten bir renk seçip ikinci bir prizmadan geçirdi. O renk daha fazla ayrılmadı. Son olarak renkleri tek bir noktada toplayıp yeniden beyaz ışık elde etti.'],
        ['p', 'Deney, beyaz ışığın renklerin karışımı olduğunu gösterdi. Bundan önce birçok kişi renkleri prizmanın yarattığına inanıyordu. Newton’un sonuçları, 1704’te yayımlanan Opticks adlı kitabında toplandı.'],

        ['h2', 'Dispersiyon nerelerde kullanılır?'],
        ['ul', [
          '<strong>Spektrometreler</strong>: ışığı neler içerdiğini bulmak için renklerine göre yayar. Astronomlar yıldız ışığını aynı şekilde yayar ve hangi renklerin eksik olduğunu bulur; bu da yıldızın neden yapıldığını söyler.',
          '<strong>Kamera merceği</strong>: her renk biraz farklı bir noktada odaklanır; bu yüzden fotoğraflarda kenarlarda renkli saçaklar görülebilir. İyi mercekler bunu azaltmak için birkaç çeşit camı birleştirir.',
          '<strong>Optik fiber haberleşme</strong>: farklı renkler (dalga boyları) biraz farklı hızlarla ilerler ve bu bir sinyali yayabilir. Tasarımcılar bunu hesaba katar.',
        ]],
        ['p', '<a href="/tr/learn/reflection/">Işığın yansıması</a> ve <a href="/tr/learn/beam-splitter/">yarı geçirgen aynalar (ışın bölücüler)</a> sayfaları yalnızca ışığın yönünü ele almıştı. Dispersiyon, yönün aynı ışığın rengine bağlı olabileceğini ekler.'],

        ['h2', 'Oyundan bir sahne'],
        ['p', 'PRISM ışık bulmacasında 3. bölüm “Dispersion” (dispersiyon) prizmayı tanıtır. Prizma üçgendir ve ucunun yönü her bulmacada belirlenir. Dokunmak prizmayı dört yönden birine çevirir.'],
        ['p', 'Beyaz ışık prizmanın <strong>taban tarafından</strong> girdiğinde üç ışına ayrılır. Kırmızı düz gider, yeşil sola, mavi sağa döner. Başka herhangi bir yüzden giren beyaz ışık ayrılmadan tek ışın olarak çıkar. Zaten rengi olan ışık, örneğin yalnızca kırmızı ışık, da tek ışın olarak çıkar.'],
        ['p', '3. bölümde bulmaca senden prizmayı çevirmeni ve ışığın hangi yüzden gireceğini seçmeni ister; böylece üç renk de hedef kristallerine ulaşır. Üç renk farklı kristalleri yakacaksa soru, beyaz ışığın hangi yüzden ve hangi yönden girmesi gerektiğidir. <a href="/tr/daily/">Günün bulmacası</a>nda sık sık bir prizma bulunur. Sınıfta, öğrencilerden tahtayı çözmeden önce üç ışının nereye gideceğini çizmelerini iste.'],
      ],
      check: [
        {
          q: 'Beyaz ışık bir prizmadan geçerken hangi renkler en çok, hangisi en az kırılır?',
          a: 'Mor ve mavi en çok, kırmızı en az kırılır. Cam, daha kısa dalga boyları için biraz daha büyük bir kırılma indisine sahiptir.',
        },
        {
          q: 'Bir prizmaya yalnızca kırmızı ışık tutarsan ne olur?',
          a: 'Bir şerit halinde yayılmaz. Cam onu yine de biraz kırsa da tek ışın olarak çıkar. Dispersiyon, beyaz ışık gibi bir karışımdan renk şeridi oluşturur. PRISM’de zaten rengi olan ışık da tek ışın olarak çıkar.',
        },
        {
          q: 'Gökkuşağı nasıl oluşur ve aynı ilke başka nerede iş başındadır?',
          a: 'Yağmur sırasında ya da hemen sonrasında Güneş ışığı havadaki damlacıkların içinde kırılır ve yansır; her renk biraz farklı bir yönde çıkar ve böylece bir renk şeridi olarak görünür. Her damlacık renkleri küçük bir prizma gibi ayırır.',
        },
      ],
      differs: [
        'Gerçek camda dispersiyon yavaş yavaş ve süreklidir: kırmızıdan mora her dalga boyu biraz farklı miktarda kırılır. Oyundaki prizma ışığı yalnızca üç ışına ayırır: kırmızı, yeşil ve mavi.',
        'Oyunda beyaz ışık yalnızca taban tarafından girdiğinde ayrılır. Gerçek bir prizma ışığı herhangi bir yüzden ayırır ve giriş açısını değiştirmek renklerin açılarını değiştirir.',
        'Oyunda ayrılan ışınlar yalnızca sabit yönlerde (düz, sola ya da sağa), 90 derecelik adımlarla çıkar. Gerçekte herhangi bir açıyla çıkarlar.',
        'Gerçek bir prizmada renkli şerit tek bir noktadan başlamaz ve parlaklığı renkten renge değişir. Oyun parlaklığı modellemez.',
      ],
    },

    'zh-Hant': {
      title: '光的色散',
      seoTitle: '光的色散：稜鏡為什麼能把白光分成彩虹的顏色 | PRISM',
      subtitle: 'PRISM 第 3 章「色散」',
      desc: '光通過稜鏡時為什麼會分成各種顏色？透過手電筒和玻璃稜鏡的實驗、彩虹、牛頓的稜鏡實驗，以及光線謎題 PRISM 第 3 章來了解。',
      definition: '光的色散是指光在物質中的折射程度會隨波長（顏色）而不同，所以白光通過稜鏡之類的物體時，會分成許多種顏色的現象。',
      level: '國小高年級・國中（課程之外的延伸內容）',
      minutes: '10 分鐘',
      materials: '手電筒、有稜角的玻璃稜鏡（沒有的話，可用裝滿水的三角形透明容器）、白紙一張、昏暗的房間。',
      curriculum: '這一頁和臺灣 108 課綱自然科學領域（國小・國中）的「光與影像」、「光的反射與折射」等主題相關，不過色散本身不是獨立的學習內容，所以這一頁屬於延伸內容。作為基礎的光的直進和反射、折射，可以先參考前面的內容。',
      body: [
        ['h2', '小實驗'],
        ['p', '在昏暗的房間裡，把手電筒的光照在白紙上。光看起來是白色的。接著把有稜角的玻璃稜鏡立在光的路徑上（沒有的話，裝滿水的三角形透明容器也可以），看看紙上的光怎麼改變。'],
        ['ol', [
          '把手電筒平放在桌上，讓光照在白紙上。確認那是一道白色的光。',
          '把稜鏡立在光路的正中間，讓光斜斜地從稜鏡的一個面射入。',
          '慢慢轉動稜鏡，觀察紙上出現的光帶的顏色順序。如果顏色太淡看不清楚，就把房間弄得更暗。',
        ]],
        ['note', '<strong>安全</strong>：玻璃的邊緣很鋒利，小心不要割到手。不要把光，或是玻璃反射的光，直接照向別人的眼睛。不要使用雷射筆。'],

        ['h2', '發生了什麼事'],
        ['p', '白光其實是許多種顏色的光混合在一起的光。從紅到紫的各種波長聚在一起，看起來就是白色。光在玻璃中的速度比在空氣中慢，行進方向會偏折，而每種顏色偏折的程度略有不同。所以即使以相同的角度射入，不同顏色射出的方向也不一樣，紙上就出現了色帶。'],
        ['p', '玻璃對紫光和藍光的偏折比對紅光更多。所以在色帶上，紫和藍偏折得多，紅偏折得最少。色帶的順序是紅、橙、黃、綠、藍、靛、紫。'],
        ['img', {
          src: '/img/learn/dispersion-prism-zh-Hant.svg',
          alt: '圖：一束白光從玻璃稜鏡左邊的面射入，在玻璃裡發生偏折，從右邊的面射出時散開成一條彩色的光帶。紅光偏折最小，在最上面；紫光偏折最大，在最下面，靠近稜鏡底面一側。',
          w: 640,
          h: 340,
        }],
        ['h3', '水滴裡的彩虹'],
        ['p', '下雨時或剛雨停之後，背對太陽，看向空中的水滴，就能看到彩虹。每一顆水滴都像一個小稜鏡，讓光折射、反射，把顏色分開。是許許多多的水滴一起做到這件事。'],

        ['h2', '牛頓的稜鏡實驗'],
        ['p', '17 世紀後半，艾薩克・牛頓讓陽光從昏暗房間的一個小孔射入，通過稜鏡，牆上出現了色帶。接著他從色帶中只挑出一種顏色，讓它通過第二個稜鏡。那種顏色沒有再分開。最後，他把色帶重新聚到一點，白光又回來了。'],
        ['p', '這個實驗顯示白光是許多顏色的總和。在那之前，許多人認為是稜鏡「製造」了顏色。牛頓的結果整理在 1704 年出版的《光學》中。'],

        ['h2', '色散用在哪裡'],
        ['ul', [
          '<strong>光譜儀</strong>：把光依顏色展開，找出裡面有哪些光。天文學家用同樣的方式展開星光，找出缺少的顏色，來得知星星的成分。',
          '<strong>相機鏡頭</strong>：不同顏色的焦點略有不同，所以照片邊緣有時會出現色邊。好的鏡頭會疊合多片玻璃來減少這種差異。',
          '<strong>光纖通訊</strong>：不同顏色（波長）的傳遞速度略有不同，會造成訊號擴散。設計時要把這個差異考慮進去。',
        ]],
        ['p', '在<a href="/zh-Hant/learn/reflection/">光的反射</a>和<a href="/zh-Hant/learn/beam-splitter/">半透鏡（分光鏡）</a>中，談的只有光的方向。色散則再加上一點：即使是同一道光，方向也會隨顏色而不同。'],

        ['h2', '遊戲裡的場景'],
        ['p', 'A Driven 的光線謎題 PRISM，在第 3 章「色散」推出稜鏡。稜鏡是三角形，每一關都固定了稜角朝向的方向。點一下，稜角就會轉到四個方向中的一個。'],
        ['p', '白光從稜鏡的<strong>底面這一側</strong>射入，會分成三道光。紅光維持原來的方向直走，綠光往左，藍光往右射出。白光如果從稜鏡的其他面射入，就不會分開，而是以一道光射出。已經有顏色的光，例如只有紅色的光，也不會分開，而是以一道光射出。'],
        ['p', '第 3 章的關卡，是要把稜鏡轉到合適的方向，選好光射入的面，讓三種顏色都照到目標水晶。如果三種顏色要點亮不同的水晶，關鍵就在於白光要從哪一面、怎麼射入。<a href="/zh-Hant/daily/">每日謎題</a>也常出現有稜鏡的關卡。上課時，請學生在解題之前，先畫出「這道白光會照到三道分支中的哪一道？」'],
      ],
      check: [
        {
          q: '白光通過稜鏡時，偏折最多的顏色和偏折最少的顏色分別是什麼？',
          a: '紫和藍這一側偏折最多，紅偏折最少。因為波長越短的光，玻璃對它的折射率稍微越大。',
        },
        {
          q: '如果用只有紅色的光照向稜鏡，會怎麼樣？',
          a: '不會分成色帶，而是以一道光射出。光在玻璃中還是會稍微偏折。色散是從混合了多種顏色的白光中製造出色帶。在 PRISM 裡，已經有顏色的光也不會分開。',
        },
        {
          q: '彩虹是怎麼形成的？和稜鏡實驗的原理一樣的地方在哪裡？',
          a: '下雨時或剛雨停之後，陽光在空中的水滴裡折射、反射，不同顏色射出的方向不同，就成了色帶。每一顆水滴都像一個小稜鏡，把顏色分開。',
        },
      ],
      differs: [
        '真實玻璃的色散是平緩而連續的。從紅到紫的所有波長，偏折都有一點點不同。遊戲裡的稜鏡只分成紅、綠、藍三道光。',
        '遊戲裡，白光只有從底面這一側射入才會分開。真實的稜鏡不管從哪個面射入，顏色都會分開，而且射入的角度不同，分開的顏色的角度也會不同。',
        '遊戲裡分開的光，只會朝固定的方向（直走、向左、向右）射出。實際上會以任意的角度射出。',
        '真實的稜鏡中，色帶不是從一個點開始，而是會一點一點錯開，而且每種顏色的亮度也不同。遊戲不考慮亮度。',
      ],
    },

    th: {
      title: 'การกระจายแสง',
      seoTitle: 'การกระจายแสง: หลักการที่ปริซึมแยกแสงขาวเป็นสีรุ้ง | PRISM',
      subtitle: 'PRISM บทที่ 3 “Dispersion” (การกระจายแสง)',
      desc: 'ทำความเข้าใจว่าทำไมแสงจึงแยกเป็นสีต่าง ๆ เมื่อผ่านปริซึม ผ่านการทดลองด้วยไฟฉายและปริซึมแก้ว รุ้งกินน้ำ การทดลองปริซึมของนิวตัน และบทที่ 3 ของเกมปริศนาแสง PRISM',
      definition: 'การกระจายแสงคือปรากฏการณ์ที่ระดับการหักเหของแสงในสสารแตกต่างกันตามความยาวคลื่น (สี) ทำให้แสงขาวแยกออกเป็นหลายสีเมื่อผ่านวัตถุอย่างปริซึม',
      level: 'ประถมศึกษาตอนปลายและมัธยมศึกษาตอนต้น (เนื้อหาต่อยอดนอกหลักสูตร)',
      minutes: '10 นาที',
      materials: 'ไฟฉาย ปริซึมแก้วที่มีมุมแหลม (ถ้าไม่มีใช้ภาชนะใสทรงสามเหลี่ยมที่เติมน้ำจนเต็มแทนได้) กระดาษขาวหนึ่งแผ่น และห้องมืด',
      curriculum: 'หน้านี้เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง เรื่องการสะท้อนและการหักเหของแสง แต่การกระจายแสงเองไม่ได้เป็นหัวข้อแยกต่างหาก จึงเป็นเนื้อหาต่อยอด พื้นฐานเรื่องแสงเคลื่อนที่เป็นเส้นตรง การสะท้อน และการหักเห ควรดูมาก่อน',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ในห้องมืด ส่องแสงไฟฉายไปที่กระดาษขาว แสงดูเป็นสีขาว จากนั้นตั้งปริซึมแก้วที่มีมุมแหลมไว้ในทางเดินของแสง (ถ้าไม่มีใช้ภาชนะใสทรงสามเหลี่ยมที่เติมน้ำจนเต็มก็ได้) แล้วดูว่าแสงบนกระดาษเปลี่ยนไปอย่างไร'],
        ['ol', [
          'วางไฟฉายนอนบนโต๊ะแล้วให้แสงส่องไปที่กระดาษขาว สังเกตว่าเป็นลำแสงสีขาวหนึ่งเส้น',
          'ตั้งปริซึมไว้กลางทางเดินของแสง ให้แสงเข้าด้านหนึ่งของปริซึมในแนวเฉียง',
          'ค่อย ๆ หมุนปริซึม แล้วดูลำดับสีของแถบแสงที่เกิดบนกระดาษ ถ้าสีจางจนมองไม่ชัดให้ทำให้ห้องมืดลงอีก',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ขอบแก้วคม ระวังอย่าให้บาดมือ ห้ามส่องแสงหรือแสงที่สะท้อนจากแก้วเข้าดวงตาของผู้อื่นโดยตรง ห้ามใช้เลเซอร์พอยน์เตอร์'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แสงขาวที่จริงแล้วคือแสงที่มีแสงหลายสีผสมกันอยู่ ความยาวคลื่นหลายค่าตั้งแต่สีแดงถึงสีม่วงมารวมกันจึงเห็นเป็นสีขาว ในแก้ว ความเร็วของแสงช้ากว่าในอากาศและทิศทางจะหักเห แต่แสงแต่ละสีหักเหมากน้อยต่างกันเล็กน้อย ดังนั้นแม้แสงจะเข้ามาด้วยมุมเดียวกัน แสงแต่ละสีก็ออกไปคนละทิศทาง และเกิดแถบสีบนกระดาษ'],
        ['p', 'แก้วหักเหแสงสีม่วงและสีน้ำเงินมากกว่าสีแดง ดังนั้นในแถบสี สีม่วงและน้ำเงินหักเหออกไปมาก ส่วนสีแดงหักเหออกไปน้อยที่สุด ลำดับของแถบสีคือ แดง ส้ม เหลือง เขียว น้ำเงิน คราม ม่วง'],
        ['img', {
          src: '/img/learn/dispersion-prism-th.svg',
          alt: 'ภาพ: แสงขาวลำหนึ่งเข้าทางด้านซ้ายของปริซึมแก้วรูปสามเหลี่ยม หักเหอยู่ภายในแก้ว และเมื่อออกทางด้านขวาก็กระจายเป็นแถบสีต่าง ๆ แสงสีแดงหักเหน้อยที่สุดจึงอยู่บนสุด แสงสีม่วงหักเหมากที่สุดจึงอยู่ล่างสุด ใกล้ด้านฐานของปริซึม',
          w: 640,
          h: 340,
        }],
        ['h3', 'รุ้งในหยดน้ำ'],
        ['p', 'ขณะฝนตกหรือหลังฝนหยุดใหม่ ๆ ถ้าหันหลังให้ดวงอาทิตย์แล้วมองหยดน้ำในอากาศ จะเห็นรุ้งกินน้ำ หยดน้ำแต่ละหยดเหมือนปริซึมเล็ก ๆ ที่ทำให้แสงหักเหและสะท้อนจนแยกสีออก หยดน้ำนับไม่ถ้วนช่วยกันทำเช่นนั้น'],

        ['h2', 'การทดลองปริซึมของนิวตัน'],
        ['p', 'ในช่วงปลายศตวรรษที่ 17 ไอแซก นิวตันให้แสงอาทิตย์เข้าห้องมืดผ่านรูเล็ก ๆ แล้วผ่านปริซึม แถบสีปรากฏบนผนัง จากนั้นเขาเลือกแสงเพียงสีเดียวจากแถบสีให้ผ่านปริซึมอันที่สอง สีนั้นไม่แยกออกอีก สุดท้ายเขาเก็บแถบสีกลับมารวมที่จุดเดียว แสงขาวก็กลับคืนมา'],
        ['p', 'การทดลองนี้แสดงว่าแสงขาวคือผลรวมของหลายสี ก่อนหน้านั้นหลายคนเชื่อว่าปริซึม “สร้าง” สีขึ้นมา ผลการทดลองของนิวตันถูกสรุปไว้ในหนังสือ “Opticks” ที่ตีพิมพ์ในปี 1704'],

        ['h2', 'การกระจายแสงนำไปใช้ที่ไหน'],
        ['ul', [
          '<strong>สเปกโทรสโกป</strong>: แผ่แสงออกเป็นสีต่าง ๆ เพื่อหาว่าในแสงมีอะไรบ้าง นักดาราศาสตร์แผ่แสงดาวด้วยวิธีเดียวกัน แล้วหาสีที่หายไปเพื่อรู้องค์ประกอบของดาว',
          '<strong>เลนส์กล้องถ่ายรูป</strong>: แสงแต่ละสีมีจุดโฟกัสต่างกันเล็กน้อย จึงบางครั้งเกิดขอบสีเลอะที่ขอบภาพ เลนส์ดีจะซ้อนแก้วหลายชิ้นเพื่อลดความแตกต่างนี้',
          '<strong>การสื่อสารด้วยเส้นใยแก้วนำแสง</strong>: แสงแต่ละสี (ความยาวคลื่น) เดินทางด้วยความเร็วต่างกันเล็กน้อย ทำให้สัญญาณแผ่กว้างออก ในการออกแบบต้องคำนึงถึงความแตกต่างนี้',
        ]],
        ['p', 'ในหน้า<a href="/th/learn/reflection/">การสะท้อนของแสง</a>และ<a href="/th/learn/beam-splitter/">กระจกกึ่งสะท้อน (ตัวแยกลำแสง)</a> กล่าวถึงเฉพาะทิศทางของแสง การกระจายแสงเพิ่มเรื่องที่ว่าแม้เป็นแสงเดียวกัน ทิศทางก็ต่างกันตามสี'],

        ['h2', 'ฉากในเกม'],
        ['p', 'เกมปริศนาแสง PRISM จาก A Driven นำปริซึมมาเปิดตัวในบทที่ 3 “Dispersion” (การกระจายแสง) ปริซึมเป็นรูปสามเหลี่ยม และทิศทางที่มุมแหลมชี้ถูกกำหนดไว้ในแต่ละกระดาน เมื่อแตะ มุมแหลมจะหมุนไปยังหนึ่งในสี่ทิศทาง'],
        ['p', 'เมื่อแสงขาวเข้ามาทาง<strong>ด้านฐาน</strong>ของปริซึมจะแยกเป็นสามลำ แสงสีแดงไปทางเดิมตรง ๆ แสงสีเขียวไปทางซ้าย และแสงสีน้ำเงินไปทางขวา แสงขาวที่เข้าทางด้านอื่นของปริซึมจะไม่แยก แต่ออกมาเป็นลำเดียว แสงที่มีสีอยู่แล้ว เช่น แสงที่มีแต่สีแดง ก็ไม่แยกเช่นกันและออกมาเป็นลำเดียว'],
        ['p', 'กระดานของบทที่ 3 คือปัญหาที่ต้องหมุนปริซึมให้เหมาะและเลือกด้านที่แสงเข้า เพื่อให้ทั้งสามสีไปถึงคริสตัลเป้าหมาย ถ้าสามสีต้องทำให้คริสตัลคนละอันติด สิ่งสำคัญคือแสงขาวจะเข้าทางด้านไหนและอย่างไร <a href="/th/daily/">ปริศนาประจำวัน</a>ก็มักมีกระดานที่มีปริซึม ในห้องเรียน ลองให้นักเรียนวาดก่อนแก้กระดานว่า “แสงขาวนี้จะไปถึงลำไหนในสามลำ”'],
      ],
      check: [
        {
          q: 'เมื่อแสงขาวผ่านปริซึม สีที่หักเหออกไปมากที่สุดและสีที่หักเหน้อยที่สุดคือสีอะไร',
          a: 'ฝั่งสีม่วงและน้ำเงินหักเหมากที่สุด และสีแดงหักเหน้อยที่สุด เพราะแก้วมีดัชนีหักเหมากขึ้นเล็กน้อยสำหรับแสงที่มีความยาวคลื่นสั้นกว่า',
        },
        {
          q: 'ถ้าส่องแสงที่มีแต่สีแดงเข้าปริซึมจะเกิดอะไรขึ้น',
          a: 'ไม่แยกเป็นแถบสี แต่ออกมาเป็นลำเดียว แสงยังหักเหในแก้วเล็กน้อย การกระจายแสงสร้างแถบสีจากแสงขาวที่ผสมหลายสี ใน PRISM แสงที่มีสีอยู่แล้วก็ไม่แยกเช่นกัน',
        },
        {
          q: 'รุ้งกินน้ำเกิดขึ้นได้อย่างไร และหลักการเดียวกับการทดลองปริซึมอยู่ตรงไหน',
          a: 'ขณะฝนตกหรือหลังฝนหยุดใหม่ ๆ แสงอาทิตย์หักเหและสะท้อนในหยดน้ำในอากาศ แสงแต่ละสีออกไปคนละทิศทางจึงเห็นเป็นแถบสี หยดน้ำแต่ละหยดแยกสีได้เหมือนปริซึมเล็ก ๆ',
        },
      ],
      differs: [
        'การกระจายแสงของแก้วจริงเป็นไปอย่างราบเรียบและต่อเนื่อง ความยาวคลื่นทุกค่าตั้งแต่สีแดงถึงสีม่วงหักเหต่างกันเล็กน้อย ปริซึมในเกมแยกเป็นเพียงสามลำคือสีแดง เขียว และน้ำเงิน',
        'ในเกม แสงขาวแยกเฉพาะเมื่อเข้าทางด้านฐาน ปริซึมจริงแยกสีไม่ว่าแสงจะเข้าทางด้านใด และถ้ามุมที่แสงเข้าเปลี่ยนไป มุมของสีที่แยกออกมาก็เปลี่ยนด้วย',
        'แสงที่แยกในเกมออกไปเฉพาะทิศทางที่กำหนด (ตรง ซ้าย ขวา) ในความเป็นจริงออกไปได้ทุกมุม',
        'ในปริซึมจริง แถบสีไม่ได้เริ่มจากจุดเดียว แต่เหลื่อมกันเล็กน้อย และความสว่างก็ต่างกันตามสี เกมไม่คำนึงถึงความสว่าง',
      ],
    },

    ru: {
      title: 'Дисперсия света',
      seoTitle: 'Дисперсия света: почему призма разделяет белый свет на цвета радуги | PRISM',
      subtitle: 'PRISM, глава 3 «Dispersion» («Дисперсия»)',
      desc: 'Почему свет разделяется на цвета, проходя через призму? Разберитесь на опыте с фонариком и стеклянной призмой, на примере радуги, опыта Ньютона с призмой и главы 3 головоломки со светом PRISM.',
      definition: 'Дисперсия света – это явление, при котором степень преломления света в веществе зависит от длины волны (цвета), поэтому белый свет, проходя через призму или подобный предмет, разделяется на несколько цветов.',
      level: 'от 5–6 классов начальной школы до основной школы (дополнительная тема сверх программы)',
      minutes: '10 минут',
      materials: 'Фонарик, стеклянная призма с гранями (если нет – треугольный прозрачный сосуд, полный воды), лист белой бумаги, затемнённая комната.',
      curriculum: 'Страница связана с ФГОС: окружающий мир в начальной школе, физика в 8 классе – раздел «Световые явления» (прямолинейное распространение света, отражение и преломление). Сама дисперсия отдельной темой не названа, поэтому материал дополнительный. Основу – прямолинейное распространение, отражение и преломление света – полезно посмотреть раньше.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'В тёмной комнате направьте свет фонарика на лист белой бумаги. Свет кажется белым. Теперь поставьте на пути света стеклянную призму с гранями (если её нет, подойдёт и треугольный прозрачный сосуд, полный воды). Посмотрите, как изменится свет на бумаге.'],
        ['ol', [
          'Положите фонарик на стол так, чтобы свет падал на белую бумагу. Убедитесь, что это один белый луч.',
          'Поставьте призму прямо на пути света. Пусть свет входит в одну из граней призмы наискосок.',
          'Медленно поворачивайте призму. Посмотрите, в каком порядке расположены цвета полосы света на бумаге. Если цвета слишком бледные, сделайте комнату ещё темнее.',
        ]],
        ['note', '<strong>Безопасность</strong>: края стекла острые, будьте осторожны, чтобы не порезаться. Не направляйте свет или свет, отражённый от стекла, людям прямо в глаза. Не используйте лазерную указку.'],

        ['h2', 'Что произошло'],
        ['p', 'Белый свет на самом деле – это свет, в котором смешаны лучи многих цветов. Разные длины волн от красного до фиолетового собираются вместе и выглядят белыми. В стекле скорость света меньше, чем в воздухе, и свет меняет направление, причём каждый цвет преломляется немного по-своему. Поэтому даже свет, падающий под одним и тем же углом, выходит для каждого цвета в своём направлении, и на бумаге появляется цветная полоса.'],
        ['p', 'Стекло преломляет фиолетовый и синий свет сильнее, чем красный. Поэтому в цветной полосе фиолетовый и синий отклоняются сильно, а красный – меньше всего. Порядок цветов в полосе: красный, оранжевый, жёлтый, зелёный, голубой, синий, фиолетовый.'],
        ['img', {
          src: '/img/learn/dispersion-prism-ru.svg',
          alt: 'Рисунок: Луч белого света входит в левую грань треугольной стеклянной призмы, преломляется внутри стекла и, выходя через правую грань, расходится в цветную полосу. Красный свет преломляется меньше всего и оказывается сверху; фиолетовый преломляется больше всего и оказывается снизу, ближе к основанию призмы.',
          w: 640,
          h: 340,
        }],
        ['h3', 'Радуга в каплях воды'],
        ['p', 'Во время дождя или сразу после него, если встать спиной к Солнцу и смотреть на капли воды в воздухе, видна радуга. Каждая капля, как маленькая призма, преломляет и отражает свет и разделяет цвета. Это делают вместе бесчисленные капли.'],

        ['h2', 'Опыт Ньютона с призмой'],
        ['p', 'Во второй половине XVII века Исаак Ньютон пропустил солнечный свет через маленькое отверстие в тёмную комнату и затем через призму. На стене появилась цветная полоса. Затем он выбрал из полосы только один цвет и пропустил его через вторую призму. Этот цвет больше не разделился. Наконец, он снова собрал цветную полосу в одну точку, и белый свет вернулся.'],
        ['p', 'Этот опыт показывает, что белый свет – это сумма многих цветов. До этого многие считали, что призма «создаёт» цвета. Результаты Ньютона были подытожены в его книге «Оптика», вышедшей в 1704 году.'],

        ['h2', 'Где применяется дисперсия'],
        ['ul', [
          '<strong>Спектроскоп</strong>: разворачивает свет по цветам, чтобы узнать, какой свет в нём есть. Астрономы таким же образом разворачивают свет звёзд и по недостающим цветам узнают состав звёзд.',
          '<strong>Объективы фотоаппаратов</strong>: у разных цветов фокус немного различается, поэтому на краях снимка иногда появляются цветные каймы. Хороший объектив собирают из нескольких стёкол, чтобы уменьшить эту разницу.',
          '<strong>Волоконно-оптическая связь</strong>: свет разных цветов (длин волн) распространяется с немного разной скоростью, из-за чего сигнал расплывается. При проектировании эту разницу учитывают.',
        ]],
        ['p', 'На страницах об <a href="/ru/learn/reflection/">отражении света</a> и о <a href="/ru/learn/beam-splitter/">полупрозрачном зеркале (светоделителе)</a> речь шла только о направлении света. Дисперсия добавляет, что даже у одного и того же света направление зависит от цвета.'],

        ['h2', 'Сцена из игры'],
        ['p', 'Головоломка со светом PRISM от A Driven вводит призму в главе 3 «Dispersion» («Дисперсия»). Призма имеет форму треугольника, и направление, куда смотрит её вершина, на каждом поле задано заранее. При нажатии вершина поворачивается к одному из четырёх направлений.'],
        ['p', 'Если белый свет входит со стороны <strong>основания</strong> призмы, он разделяется на три луча. Красный идёт дальше в прежнем направлении, зелёный – налево, синий – направо. Белый свет, вошедший с других сторон призмы, не разделяется и выходит одним лучом. Свет, который уже имеет цвет, например только красный, тоже не разделяется и выходит одним лучом.'],
        ['p', 'Поля главы 3 – это задача: нужно правильно повернуть призму и выбрать грань, через которую входит свет, чтобы все три цвета попали на целевые кристаллы. Если три цвета должны зажечь разные кристаллы, главное – с какой стороны и как направить белый свет. Призмы часто встречаются и в <a href="/ru/daily/">головоломке дня</a>. На уроке попросите учеников, прежде чем решать поле, нарисовать: «В какой из трёх лучей попадёт этот белый свет?»'],
      ],
      check: [
        {
          q: 'Какой цвет сильнее всего отклоняется, а какой слабее всего, когда белый свет проходит через призму?',
          a: 'Сильнее всего отклоняются фиолетовый и синий цвета, а слабее всего – красный. Это потому, что у стекла показатель преломления для света с более короткой длиной волны немного больше.',
        },
        {
          q: 'Что будет, если направить на призму свет, в котором есть только красный?',
          a: 'Он не разделится на цветную полосу, а выйдет одним лучом. В стекле он всё же немного преломится. Дисперсия создаёт цветную полосу из белого света, в котором смешано много цветов. В PRISM свет, уже имеющий цвет, тоже не разделяется.',
        },
        {
          q: 'Как образуется радуга? Где здесь тот же принцип, что и в опыте с призмой?',
          a: 'Во время дождя или сразу после него солнечный свет преломляется и отражается в каплях воды в воздухе, каждый цвет выходит в своём направлении, и получается цветная полоса. Каждая капля, как маленькая призма, разделяет цвета.',
        },
      ],
      differs: [
        'Дисперсия в настоящем стекле плавная и непрерывная. Все длины волн от красного до фиолетового преломляются чуть по-разному. Призма в игре делит свет только на три луча – красный, зелёный и синий.',
        'В игре белый свет разделяется, только если входит со стороны основания. Настоящая призма разделяет цвета, с какой бы стороны свет ни вошёл, и если угол входа меняется, меняются и углы разделившихся цветов.',
        'Разделившийся свет в игре уходит только в заданных направлениях (прямо, налево, направо). В реальности – под любым углом.',
        'В настоящей призме цветная полоса начинается не с одной точки, а слегка смещается, и яркость у разных цветов тоже разная. Игра яркость не учитывает.',
      ],
    },
  },
};
