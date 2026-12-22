/**
 * 개념 페이지 17 「오목거울과 볼록거울」(`/learn/curved-mirrors/`). 2026-12-23 작성.
 * ko·en을 쓰고 검수한 뒤 나머지 13개 언어를 더한다. 모든 언어의 블록 수와 순서는 같다.
 * 게임에 챕터가 없는 교과 개념이라 `chapter: null`이다.
 *
 * ## 게임과 닿는 곳 (prism 저장소 v1.6 브랜치 `src/engine/beam.ts`)
 * - 게임의 거울은 칸에 대각선으로 놓인 평평한 거울뿐이고 빛은 언제나 90도 꺾인다. 굽은 거울, 초점, 상이 없다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 굽은 거울도 닿은 점마다 반사 법칙을 따른다. 법선이 점마다 달라서 빛이 모이거나 퍼진다.
 * - 오목거울의 초점은 구의 반지름의 절반 거리(축 가까운 빛). 물체가 초점 안쪽이면 바로 선 큰 허상, 초점과 초점거리 두 배 사이면
 *   거꾸로 선 큰 실상, 두 배보다 멀면 거꾸로 선 작은 실상. 볼록거울은 언제나 바로 선 작은 허상.
 * - 숟가락 안쪽의 곡률 반지름은 3~5cm쯤이라 초점거리는 1.5~2.5cm쯤. 그래서 얼굴은 언제나 두 배보다 멀어 거꾸로 작게 보인다.
 * - 그림 `img/learn/curved-mirrors-*.svg`(tools/learn-diagrams.mjs 12번): 포물면으로 계산해 나란한 빛이 정확히 초점을 지난다.
 *
 * ## 교육과정 (`WORKSHEETS.md` 4절 표에 있는 것만)
 * - 거울·렌즈 이용 장치 [6과02-03], 반사 법칙 [9과10-01], 평면거울의 상 [9과10-02]. 굽은 거울의 상만 다루는 성취기준은
 *   표에 없어 「심화」로 쓴다.
 *
 * ## 다른 페이지와 겹치지 않게
 * - 실험: reflection(손거울과 손전등), plane-mirror(유리판과 동전), lenses(돋보기로 햇빛 모으기)와 다르게 숟가락 앞뒷면과
 *   확대 거울로 창밖 풍경 비추기를 쓴다. 확대 거울은 햇빛을 모아 불을 낼 수 있어 햇빛이 들지 않는 창에서만 한다.
 *
 * ## 2026-12-23 검수 반영
 * - 거울로 자기 얼굴을 볼 때는 눈도 얼굴과 같은 거리에 있어, 초점이 아니라 초점거리의 2배를 넘어야 거꾸로 보인다(그 사이는 번짐).
 *   표의 열 이름을 「생기는 상」으로 바꾸고 표 아래 문단을 더했다.
 * - 게임에는 반투명 거울도 있으므로 「거울은 한 가지」라고 쓰지 않는다.
 */
export default {
  slug: 'curved-mirrors',
  order: 17,
  chapter: null,
  date: '2026-12-23',
  updated: '2026-12-23',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant', 'th', 'es', 'fr', 'it', 'pt-BR', 'id', 'de', 'vi', 'tr', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '오목거울과 볼록거울',
      seoTitle: '오목거울과 볼록거울의 차이: 숟가락 속 얼굴은 왜 거꾸로일까 | PRISM',
      subtitle: '숟가락과 확대 거울 실험 · 교과 개념',
      desc: '숟가락 안쪽에 비친 얼굴은 왜 거꾸로이고, 뒷면에서는 왜 바로 보일까요? 숟가락 하나로 오목거울과 볼록거울의 차이를 알아보고, 손전등과 자동차 옆 거울, 굽은 길의 안전 거울에 쓰이는 까닭까지 쉽게 설명합니다.',
      definition: '오목거울은 반사하는 면이 안쪽으로 움푹 들어간 거울로 나란히 들어온 빛을 반사해 한 점(초점)에 모으고, 볼록거울은 반사하는 면이 바깥쪽으로 볼록 나온 거울로 나란히 들어온 빛을 반사해 퍼뜨립니다. 그래서 오목거울은 물체를 가까이 두면 크게, 멀리 두면 거꾸로 보여 주고, 볼록거울은 언제나 실제보다 작고 똑바로 보여 주는 대신 넓은 곳을 비춥니다.',
      level: '초등 고학년부터 중학생',
      minutes: '20분',
      materials: '반짝이는 금속 숟가락(클수록 좋고 국자도 됩니다) 1개, 지우개 달린 연필 1자루. 두 번째 실험을 하려면 얼굴이 크게 보이는 확대 거울(한쪽 면이 확대인 화장 거울) 1개, 명함 크기의 흰 종이, 햇빛이 바로 들지 않는 창문, 어른 1명.',
      curriculum: '초등학교 5~6학년 과학에서 거울과 렌즈를 이용한 장치를 다루고([6과02-03]), 중학교 「빛과 파동」에서 반사 법칙([9과10-01])과 평면거울의 상([9과10-02])을 배웁니다. 굽은 거울에 생기는 상을 자세히 견주는 부분은 심화로 읽으면 됩니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '숟가락은 거울 두 개를 붙여 놓은 것과 같습니다. 음식을 담는 움푹한 안쪽은 오목거울, 볼록한 뒷면은 볼록거울 노릇을 합니다.'],
        ['h3', '1. 숟가락 앞뒤로 얼굴 보기'],
        ['ol', [
          '숟가락의 움푹한 안쪽을 얼굴에서 한 뼘 넘게 떼어 들고 들여다봅니다. 얼굴이 똑바로인지 거꾸로인지, 큰지 작은지 적습니다.',
          '숟가락을 뒤집어 볼록한 뒷면을 봅니다. 얼굴이 어떻게 보이는지, 내 뒤의 방은 얼마나 넓게 보이는지 적습니다. 가까이 또는 멀리 옮겨도 똑바로인지 봅니다.',
          '다시 안쪽이 보이게 들고, 이번에는 연필의 지우개 끝을 움푹한 바닥에 닿을 듯이 가까이 댑니다. 연필은 아래쪽에서 비스듬히 들어 연필대가 함께 비치게 합니다. 비친 지우개를 보면서 연필을 천천히 떼어 냅니다. 비친 연필대가 아래가 아니라 위에서 내려오는 것처럼 보이면 뒤집힌 것입니다. 어디쯤에서 뒤집히는지 찾습니다.',
        ]],
        ['p', '대개 이렇게 나옵니다. 안쪽에 비친 얼굴은 작고 거꾸로이고, 뒷면에 비친 얼굴은 작지만 똑바로입니다. 뒷면은 멀리 옮겨도 뒤집히지 않습니다. 안쪽에 바싹 댄 지우개는 똑바로 크게 보이다가, 바닥에서 몇 센티미터쯤 떨어지는 동안 크게 번져 흐려졌다가 거꾸로 뒤집힙니다. 숟가락은 둥근 정도가 고르지 않아서 모습이 길쭉하게 일그러져 보이기도 합니다.'],
        ['h3', '2. 확대 거울로 창밖 풍경 비추기'],
        ['ol', [
          '낮에 방의 불을 끄고, 햇빛이 바로 들지 않는 창문을 고릅니다. 창밖은 밝고 방 안은 어두울수록 잘 됩니다.',
          '창문에서 몇 걸음 떨어져 확대 거울의 확대되는 면을 창 쪽으로 향합니다.',
          '흰 종이를 거울과 창문 사이에 들고, 거울을 살짝 돌려 반사된 빛이 종이에 오게 합니다. 종이를 거울에서 천천히 멀리 또는 가까이 옮기며 가장 또렷한 자리를 찾습니다. 거울에 따라 수십 센티미터쯤 떨어진 곳이고, 조금만 확대되는 거울은 1미터가 넘기도 합니다.',
          '종이에 비친 창밖 풍경이 똑바로인지 거꾸로인지 봅니다. 거울에 평평한 면도 있으면 그 면으로도 해 봅니다.',
        ]],
        ['p', '자리를 잘 맞추면 종이 위에 작은 창밖 풍경이 거꾸로 나타납니다. 종이가 작아 풍경의 일부만 담길 수 있고, 창틀과 먼 풍경은 또렷해지는 자리가 조금 다릅니다. 평평한 면으로는 종이가 조금 밝아질 뿐 풍경이 맺히지 않습니다.'],
        ['note', '<strong>안전</strong>: 확대 거울 같은 오목거울은 햇빛을 한 점에 모아 불을 내거나 피부를 데게 할 수 있습니다. 실험 2는 어른과 함께 햇빛이 바로 들지 않는 창문에서만 하고, 거울로 해를 비추거나 보지 않습니다. 끝나면 거울을 덮거나 햇빛이 닿지 않는 곳에 둡니다. 숟가락도 햇빛 아래에서는 들여다보지 않습니다. 깨지거나 금이 간 거울은 쓰지 않습니다.'],
        ['h2', '무슨 일이 일어났나'],
        ['p', '굽은 거울도 <a href="/learn/reflection/">반사 법칙</a>을 그대로 따릅니다. 굽은 거울은 아주 작은 평평한 거울을 조금씩 기울여 이어 붙인 것으로 생각할 수 있습니다. 닿은 자리마다 거울이 기운 방향이 다르니, 나란히 들어온 빛도 자리마다 다른 쪽으로 반사됩니다.'],
        ['img', {
          src: '/img/learn/curved-mirrors-ko.svg',
          alt: '그림: 왼쪽은 오목거울입니다. 나란히 들어온 빛 네 줄기가 움푹한 면에서 반사되어 거울 앞의 한 점, 초점에 모였다가 지나갑니다. 오른쪽은 볼록거울입니다. 나란히 들어온 빛 네 줄기가 볼록한 면에서 반사되어 바깥쪽으로 퍼집니다. 퍼진 빛을 거울 뒤로 거꾸로 이은 점선은 거울 뒤의 한 점, 초점에서 만납니다.',
          w: 640, h: 340,
        }],
        ['p', '오목거울에서는 가장자리에 닿은 빛일수록 안쪽으로 많이 꺾여서, 나란한 빛이 거울 앞의 한 점에 모입니다. 이 점이 <strong>초점</strong>이고, 거울에서 초점까지의 거리를 <strong>초점거리</strong>라고 합니다. 볼록거울에서는 반대로 빛이 바깥쪽으로 벌어집니다. 벌어진 빛을 거꾸로 이어 보면 거울 뒤의 한 점에서 나온 것처럼 보이는데, 이 점이 볼록거울의 초점입니다.'],
        ['h3', '숟가락 안쪽 얼굴은 왜 거꾸로일까'],
        ['p', '숟가락 안쪽의 초점은 바닥에서 고작 몇 센티미터 앞에 있습니다. 얼굴은 그보다 훨씬 멀리 있지요. 이마에서 나온 빛은 숟가락에서 반사되어 숟가락 바로 앞의 한 점에 모이는데, 그 점은 턱에서 나온 빛이 모이는 점보다 아래에 있습니다. 위와 아래가 서로 바뀐 것입니다. 왼쪽과 오른쪽도 같은 까닭으로 자리를 바꿉니다. 이렇게 빛이 실제로 모여서 생긴 상을 <strong>실상</strong>이라고 합니다. 실험 2에서 종이에 풍경이 맺힌 것도 실상이기 때문입니다.'],
        ['p', '지우개를 초점보다 가까이 두면, 반사된 빛이 거울 앞에서 모이지 못하고 벌어진 채 나옵니다. 우리 눈에는 그 빛이 거울 뒤의 더 큰 지우개에서 오는 것처럼 보입니다. 빛이 실제로 모이지 않은 이런 상이 <strong>허상</strong>이고, <a href="/learn/plane-mirror/">평면거울의 상</a>도 허상입니다. 확대 거울로 얼굴을 볼 때는 이렇게 초점보다 가까이에서 봅니다.'],
        ['h3', '한눈에 견주기'],
        ['table', [
          ['거울', '물체가 있는 곳', '생기는 상'],
          ['오목거울', '초점보다 가까운 곳', '똑바로, 실제보다 크게'],
          ['오목거울', '초점거리의 1배와 2배 사이', '거꾸로, 실제보다 크게'],
          ['오목거울', '초점거리의 2배보다 먼 곳', '거꾸로, 실제보다 작게'],
          ['볼록거울', '거울 앞 어디든', '똑바로, 실제보다 작게'],
        ]],
        ['p', '표의 둘째 줄에서 생기는 상은 물체보다 먼 곳에 맺힙니다. 그래서 그 자리에서 거울에 비친 내 얼굴을 보면 거꾸로 보이지 않고 흐릿하게 번져 보입니다. 거꾸로 선 얼굴은 초점거리의 2배보다 멀리 물러나야 보입니다.'],
        ['h3', '볼록거울은 왜 넓게 보일까'],
        ['p', '볼록거울은 옆쪽 멀리서 온 빛까지 우리 눈으로 보내 줍니다. 같은 크기의 평면거울보다 훨씬 넓은 곳이 거울 안에 들어오고, 그만큼 하나하나는 작게 보입니다. 작게 보이면 우리는 그 물체가 더 멀리 있다고 느끼기 쉽습니다. 볼록거울로 된 자동차 옆 거울에 「사물이 거울에 보이는 것보다 가까이 있음」이라고 적혀 있는 까닭입니다.'],
        ['h3', '자주 하는 오해'],
        ['p', '「오목거울은 언제나 크게 보인다」는 말은 맞지 않습니다. 물체가 초점보다 가까울 때는 크고 똑바로 보이지만, 멀어지면 거꾸로 뒤집히고 더 멀어지면 작아집니다. 또 이름이 비슷한 렌즈와 헷갈리기 쉽습니다. 나란한 빛을 모으는 것은 거울에서는 오목한 쪽, <a href="/learn/lenses/">렌즈</a>에서는 볼록한 쪽입니다. 거울은 빛을 반사하고 렌즈는 빛을 지나가게 하면서 꺾기 때문입니다.'],
        ['h2', '생활 속 예'],
        ['ul', [
          '<strong>손전등과 일부 자동차 전조등</strong>: 오목거울의 초점 가까이에 전구를 두면, 사방으로 퍼지던 빛이 거의 나란한 빛이 되어 멀리까지 갑니다. 빛을 모으는 길을 거꾸로 쓰는 셈입니다.',
          '<strong>반사 망원경</strong>: 큰 오목거울로 별에서 온 희미한 빛을 모읍니다.',
          '<strong>올림픽 성화</strong>: 그리스 올림피아에서 오목거울로 햇빛을 모아 불을 붙입니다.',
          '<strong>위성방송 접시 안테나</strong>: 눈에 보이지 않는 전파를 오목한 접시로 반사해 한곳에 모읍니다.',
          '<strong>굽은 길의 안전 거울과 가게 천장 거울</strong>: 볼록거울이라 모퉁이 너머와 가게 안을 넓게 비춥니다.',
        ]],
        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에 나오는 거울은 모두 평평합니다. 보통 거울은 빛 한 줄기의 방향을 90도 바꾸고, <a href="/learn/beam-splitter/">반투명 거울</a>은 빛을 곧장 가는 빛과 90도 꺾이는 빛으로 나눕니다. 오목거울이나 볼록거울 조각은 없습니다.'],
        ['p', '그래도 여러 곳의 빛을 한 곳으로 보내는 일은 해 볼 수 있습니다. 평평한 거울 여러 장을 저마다 알맞은 쪽으로 돌려 빛을 결정에 보내는 것은, 작은 거울을 이어 붙인 것으로 오목거울을 생각한 위의 설명과 닮았습니다. <a href="/daily/">오늘의 빛 퍼즐</a>에서 직접 돌려 보세요.'],
      ],
      check: [
        { q: '오목거울과 볼록거울은 나란히 들어온 빛을 각각 어떻게 할까요?', a: '오목거울은 빛을 반사해 거울 앞의 한 점(초점)에 모으고, 볼록거울은 반사한 빛을 바깥쪽으로 퍼뜨립니다. 볼록거울에서 퍼진 빛은 거울 뒤의 초점에서 나온 것처럼 보입니다.' },
        { q: '숟가락 안쪽에 비친 얼굴은 왜 거꾸로 보일까요?', a: '숟가락 안쪽은 초점이 몇 센티미터 앞에 있는 오목거울이고, 얼굴은 초점보다 훨씬 멀리 있기 때문입니다. 얼굴 위쪽과 아래쪽에서 온 빛이 반사된 뒤 서로 위아래가 바뀐 자리에 모여 거꾸로 선 실상을 만듭니다.' },
        { q: '확대 거울로 얼굴을 크게 보려면 얼굴을 어디에 두어야 할까요?', a: '오목거울의 초점보다 가까운 곳입니다. 그때 똑바로 선 큰 허상이 보입니다. 초점보다 멀어지면 얼굴이 크게 번져 흐려지고, 초점거리의 2배보다 더 멀어지면 거꾸로 보입니다.' },
        { q: '굽은 길의 안전 거울은 왜 볼록거울일까요?', a: '볼록거울은 같은 크기의 평면거울보다 넓은 곳을 비추고, 물체가 어디 있든 똑바로 보여 주기 때문입니다. 대신 실제보다 작게 보여서 더 멀리 있는 것처럼 느껴질 수 있습니다.' },
      ],
      differs: [
        '게임의 거울은 보통 거울도 반투명 거울도 모두 평평합니다. 거울이 휜 정도나 초점거리라는 값이 없습니다.',
        '게임의 빛은 굵기가 없는 한 줄기라 거울의 가운데에만 닿습니다. 실제 오목거울은 넓은 면 곳곳에 닿은 빛을 저마다 다른 각도로 반사해 한 점에 모읍니다.',
        '게임에서 결정에 빛이 여러 줄기 모이면 색이 합쳐질 뿐 더 뜨거워지거나 밝아지지 않습니다. 실제 오목거울이 햇빛을 모은 점은 불을 낼 만큼 밝고 뜨겁습니다.',
        '이 페이지는 상의 위치와 크기를 구하는 거울 공식을 다루지 않았습니다. 초점 이야기도 거울 가운데 가까이에 닿은 빛에 맞춘 것이고, 공의 일부처럼 둥근 거울의 가장자리에 닿은 빛은 초점에서 조금 벗어납니다.',
      ],
    },
    en: {
      title: 'Concave and convex mirrors',
      seoTitle: 'Concave vs Convex Mirrors: Why Your Face Is Upside Down in a Spoon | PRISM',
      subtitle: 'A spoon and magnifying mirror experiment · science concept',
      desc: 'Why is your face upside down in the bowl of a spoon but upright on the back? One spoon shows the difference between concave and convex mirrors, and why flashlights, car side mirrors and road safety mirrors use them. Explained for ages 10 to 14.',
      definition: 'A concave mirror has a reflecting surface that curves inward and reflects parallel light so that it meets at one point, the focus, while a convex mirror has a reflecting surface that bulges outward and reflects parallel light so that it spreads out. That is why a concave mirror shows a nearby object enlarged and a distant one upside down, and a convex mirror always shows things upright and smaller than life but takes in a wide view.',
      level: 'Upper elementary through middle school',
      minutes: '20 minutes',
      materials: 'One shiny metal spoon (the bigger the better; a ladle works too) and a pencil with an eraser. For the second experiment: a magnifying mirror (a makeup mirror with one magnifying side), a piece of white paper the size of a business card, a window with no direct sunlight coming in, and an adult.',
      curriculum: 'In the Korean curriculum, grades 5 and 6 cover devices that use mirrors and lenses, and middle school covers the law of reflection and images in a plane mirror. Read the detailed comparison of images in curved mirrors as an extension.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'A spoon is like two mirrors stuck back to back. The hollow side that holds the food acts as a concave mirror, and the bulging back acts as a convex mirror.'],
        ['h3', '1. Look at your face in both sides of a spoon'],
        ['ol', [
          'Hold the hollow side of the spoon about 20 cm (8 in) or more from your face and look into it. Write down whether your face is upright or upside down, and large or small.',
          'Turn the spoon over and look at the bulging back. Write down how your face looks and how much of the room behind you fits in. Move the spoon closer and farther and check whether your face stays upright.',
          'Turn the hollow side toward you again. This time hold the eraser end of the pencil so close that it almost touches the bottom of the bowl. Hold the pencil at a slant from below so that its shaft is reflected too. Watch the reflected eraser and slowly draw the pencil away. When the reflected shaft seems to come from above instead of below, the picture has flipped. Find roughly where that happens.',
        ]],
        ['p', 'This is what usually happens. In the hollow side your face is small and upside down; on the back it is small but upright, and it does not flip however far you move it. The eraser held close to the hollow side looks upright and enlarged. As it moves a few centimeters (an inch or so) away from the bottom of the bowl, it swells into a blur and then turns upside down. A spoon is not evenly round, so the picture may also look stretched.'],
        ['h3', '2. Cast the view from a window with a magnifying mirror'],
        ['ol', [
          'In the daytime, turn off the room lights and choose a window with no direct sunlight coming in. The brighter it is outside and the darker inside, the better this works.',
          'Stand a few steps from the window and point the magnifying side of the mirror at it.',
          'Hold the white paper between the mirror and the window, and turn the mirror slightly so that the reflected light lands on the paper. Move the paper slowly away from the mirror and back to find the sharpest spot. Depending on the mirror, it is some tens of centimeters (roughly one to three feet) away, and it can be more than a meter for a mirror that magnifies only a little.',
          'See whether the view on the paper is upright or upside down. If the mirror also has a flat side, try that side too.',
        ]],
        ['p', 'With the paper in the right place, a small upside-down view from the window appears on it. The paper is small, so it may catch only part of the view, and the window frame and the distant view are sharpest at slightly different spots. The flat side only makes the paper a little brighter, and no view forms.'],
        ['note', '<strong>Safety</strong>: a concave mirror, such as a magnifying mirror, can gather sunlight to one point and start a fire or burn skin. Do experiment 2 with an adult and only at a window with no direct sunlight, and never point the mirror at the Sun or look at the Sun in it. When you finish, cover the mirror or put it where sunlight cannot reach it. Do not look into the spoon in direct sunlight either. Do not use a broken or cracked mirror.'],
        ['h2', 'What happened'],
        ['p', 'A curved mirror follows the same <a href="/en/learn/reflection/">law of reflection</a> as a flat one. You can think of it as many tiny flat mirrors joined together, each tilted a little more than the last. Because the mirror faces a different way at each spot, even parallel light is reflected in a different direction at each spot.'],
        ['img', {
          src: '/img/learn/curved-mirrors-en.svg',
          alt: 'Diagram: on the left, a concave mirror. Four parallel rays reflect from the hollow surface, meet at one point in front of the mirror, the focus, and pass on. On the right, a convex mirror. Four parallel rays reflect from the bulging surface and spread outward. Dashed lines that trace the spreading rays back behind the mirror meet at one point there, the focus.',
          w: 640, h: 340,
        }],
        ['p', 'In a concave mirror, light that lands nearer the edge is turned inward more, so parallel light comes together at one point in front of the mirror. That point is the <strong>focus</strong>, and its distance from the mirror is the <strong>focal length</strong>. In a convex mirror the light fans outward instead. Trace the fanned-out light backward and it seems to come from one point behind the mirror. That point is the focus of the convex mirror.'],
        ['h3', 'Why is your face upside down in the hollow of a spoon?'],
        ['p', 'The focus of the hollow side is only a few centimeters in front of the bottom of the bowl, and your face is much farther away than that. Light from your forehead reflects from the spoon and gathers at a point just in front of it, and that point is lower than the one where light from your chin gathers. Top and bottom have traded places. Left and right trade places for the same reason. An image made where light really comes together is called a <strong>real image</strong>. The view in experiment 2 could form on paper because it is a real image.'],
        ['p', 'When the eraser is closer than the focus, the reflected light cannot come together in front of the mirror and leaves still spreading. To your eyes that light seems to come from a larger eraser behind the mirror. An image like this, where the light does not really meet, is a <strong>virtual image</strong>, and so is <a href="/en/learn/plane-mirror/">the image in a plane mirror</a>. When you use a magnifying mirror to see your face, you are closer than its focus in just this way.'],
        ['h3', 'Side by side'],
        ['table', [
          ['Mirror', 'Where the object is', 'The image it makes'],
          ['Concave', 'Closer than the focus', 'Upright, larger than life'],
          ['Concave', 'Between 1 and 2 focal lengths away', 'Upside down, larger than life'],
          ['Concave', 'More than 2 focal lengths away', 'Upside down, smaller than life'],
          ['Convex', 'Anywhere in front of the mirror', 'Upright, smaller than life'],
        ]],
        ['p', 'In the second row the image forms farther from the mirror than the object. So if you look at your own face from there, it does not look upside down but swells into a blur. You have to back away beyond 2 focal lengths to see your face upside down.'],
        ['h3', 'Why does a convex mirror show so much?'],
        ['p', 'A convex mirror sends even light from far off to the side into your eyes. Much more fits into it than into a flat mirror of the same size, and so each thing looks smaller. When something looks small, we tend to feel that it is farther away. That is why convex car side mirrors carry the warning “Objects in mirror are closer than they appear.”'],
        ['h3', 'A common mix-up'],
        ['p', 'It is not true that a concave mirror always makes things look bigger. An object closer than the focus looks large and upright, but farther away it flips upside down, and farther still it shrinks. Mirrors are also easy to confuse with lenses. Among mirrors it is the concave kind that gathers parallel light; among <a href="/en/learn/lenses/">lenses</a> it is the convex kind. A mirror reflects light, while a lens lets light through and bends it on the way.'],
        ['h2', 'Where you see them'],
        ['ul', [
          '<strong>Flashlights and some car headlights</strong>: with the bulb near the focus of a concave mirror, light that was going every way leaves as a nearly parallel beam and reaches far. It is the light-gathering path run in reverse.',
          '<strong>Reflecting telescopes</strong>: a large concave mirror gathers the faint light of stars.',
          '<strong>The Olympic flame</strong>: at Olympia in Greece, a concave mirror gathers sunlight to light the torch.',
          '<strong>Satellite dishes</strong>: a hollow dish reflects radio waves, which we cannot see, and gathers them in one place.',
          '<strong>Safety mirrors on bends and in shops</strong>: these are convex, so they show a wide view around the corner or across the shop.',
        ]],
        ['h2', 'A scene in the game'],
        ['p', 'Every mirror in the light puzzle PRISM by A Driven is flat. An ordinary mirror turns a beam by 90 degrees, and a <a href="/en/learn/beam-splitter/">beam splitter</a>, a half-silvered mirror, splits it into one beam that goes straight on and one that turns 90 degrees. There is no concave or convex mirror piece.'],
        ['p', 'You can still send light from several places to one spot. Turning several flat mirrors, each the right way, to bring light to a crystal is a little like the picture above, where a concave mirror was many small mirrors joined together. Try turning them yourself in <a href="/en/daily/">today’s light puzzles</a>.'],
      ],
      check: [
        { q: 'What do concave and convex mirrors each do to parallel light?', a: 'A concave mirror reflects it to one point in front of the mirror, the focus. A convex mirror reflects it so that it spreads outward, and the spreading light seems to come from a focus behind the mirror.' },
        { q: 'Why does your face look upside down in the hollow side of a spoon?', a: 'The hollow side is a concave mirror whose focus is only a few centimeters in front of it, and your face is much farther away than the focus. Light from the top and bottom of your face gathers in swapped positions after reflecting and makes an upside-down real image.' },
        { q: 'Where should your face be to look enlarged in a magnifying mirror?', a: 'Closer than the focus of the concave mirror. There you see an upright, enlarged virtual image. Move beyond the focus and your face swells into a blur; move beyond twice the focal length and it appears upside down.' },
        { q: 'Why are safety mirrors on bends in the road convex?', a: 'A convex mirror shows a wider view than a flat mirror of the same size and keeps everything upright wherever it is. In return, things look smaller than life, so they can seem farther away than they are.' },
      ],
      differs: [
        'Every mirror in the game, ordinary or half-silvered, is flat. There is no such thing as how curved a mirror is or what its focal length is.',
        'A beam in the game is a single line with no width, so it meets a mirror only at its center. A real concave mirror takes light that lands all over its wide surface and reflects it at many different angles to one point.',
        'When several beams reach a crystal in the game, their colors combine, but nothing gets hotter or brighter. The point where a real concave mirror gathers sunlight is bright and hot enough to start a fire.',
        'This page does not cover the mirror formula for the position and size of an image. What it says about the focus is also for light that lands near the middle of the mirror. In a mirror shaped like part of a ball, light that lands near the edge misses the focus slightly.',
      ],
    },
    'ja': {
      "title": "凹面鏡と凸面鏡",
      "seoTitle": "凹面鏡と凸面鏡のちがい：スプーンにうつる顔はなぜ逆さま？ | PRISM",
      "subtitle": "スプーンと拡大ミラーの実験 · 教科の概念",
      "desc": "スプーンの内側にうつる顔は逆さまなのに、裏側ではまっすぐに見えるのはなぜでしょう？スプーン1本で凹面鏡と凸面鏡のちがいを調べ、懐中電灯や車のサイドミラー、カーブミラーに使われるわけまで、10〜14歳向けにわかりやすく説明します。",
      "definition": "凹面鏡は、反射する面が内側にへこんだ鏡で、平行に入ってきた光を反射して1点（焦点）に集めます。凸面鏡は、反射する面が外側にふくらんだ鏡で、平行に入ってきた光を反射して広げます。そのため凹面鏡では、近くの物は大きく、遠くの物は逆さまに見えます。凸面鏡では、物はいつも実物より小さくまっすぐに見えますが、そのかわり広い範囲がうつります。",
      "level": "小学校高学年〜中学生",
      "minutes": "20分",
      "materials": "ぴかぴかした金属のスプーン1本（大きいほどよく、おたまでもできます）、消しゴムつきのえんぴつ1本。2つ目の実験には、拡大ミラー（片面が拡大鏡になっている化粧用の鏡）1個、名刺くらいの大きさの白い紙、日光が直接入らない窓、大人1人。",
      "curriculum": "韓国の教育課程では、小学校5〜6年で鏡やレンズを使った道具をあつかい、中学校で反射の法則と平面鏡の像を学びます。曲がった鏡にできる像をくわしくくらべる部分は、発展的な内容として読んでください。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "スプーンは、2枚の鏡を背中合わせにはりつけたようなものです。食べ物をのせるへこんだ内側は凹面鏡、ふくらんだ裏側は凸面鏡の役目をします。"
        ],
        [
          "h3",
          "1. スプーンの表と裏で顔を見る"
        ],
        [
          "ol",
          [
            "スプーンのへこんだ内側を、顔から20 cm以上はなして持ち、のぞきこみます。顔がまっすぐか逆さまか、大きいか小さいかを書きとめます。",
            "スプーンを裏返して、ふくらんだ裏側を見ます。顔がどう見えるか、自分の後ろの部屋がどのくらい広くうつるかを書きとめます。近づけたり遠ざけたりしても、顔がまっすぐのままかをたしかめます。",
            "もう一度、内側を自分に向けます。今度は、えんぴつの消しゴムの先を、へこんだ底にふれそうなくらい近づけます。えんぴつは下からななめに持ち、えんぴつの軸もうつるようにします。うつった消しゴムを見ながら、えんぴつをゆっくりはなしていきます。うつった軸が、下からではなく上からのびているように見えたら、姿がひっくり返ったしるしです。それがどのあたりで起きるかをさがします。"
          ]
        ],
        [
          "p",
          "たいていは次のようになります。内側にうつる顔は小さくて逆さま、裏側にうつる顔は小さいけれどまっすぐで、どんなに遠ざけてもひっくり返りません。内側に近づけた消しゴムは、まっすぐ大きく見えます。底から数cmはなれるあいだに、大きくにじんでぼやけ、それから逆さまになります。スプーンは丸みが均一ではないので、姿が細長くゆがんで見えることもあります。"
        ],
        [
          "h3",
          "2. 拡大ミラーで窓の外の景色をうつす"
        ],
        [
          "ol",
          [
            "昼間に部屋の明かりを消し、日光が直接入らない窓を選びます。外が明るく、部屋の中が暗いほどうまくいきます。",
            "窓から数歩はなれて立ち、拡大ミラーの大きく見える面を窓に向けます。",
            "白い紙を鏡と窓のあいだに持ち、鏡を少しだけ動かして、反射した光が紙に当たるようにします。紙を鏡からゆっくり遠ざけたり近づけたりして、いちばんはっきりする場所をさがします。鏡によってちがいますが、数十cmはなれたあたりです。少ししか拡大しない鏡では、100 cmより遠くなることもあります。",
            "紙にうつった景色がまっすぐか逆さまかを見ます。鏡に平らな面もあれば、その面でもためしてみます。"
          ]
        ],
        [
          "p",
          "紙の位置がぴったり合うと、窓の外の景色が小さく逆さまにうつります。紙が小さいので景色の一部しかうつらないことがあり、窓わくと遠くの景色とでは、いちばんはっきりする位置が少しちがいます。平らな面では紙が少し明るくなるだけで、景色はうつりません。"
        ],
        [
          "note",
          "<strong>安全</strong>：拡大ミラーのような凹面鏡は、日光を1点に集めて火事ややけどを起こすことがあります。実験2は大人といっしょに、日光が直接入らない窓だけで行い、鏡を太陽に向けたり、鏡で太陽を見たりしてはいけません。終わったら鏡におおいをするか、日光の当たらない場所に置きます。スプーンも、日光が直接当たるところではのぞきこみません。割れた鏡やひびの入った鏡は使いません。"
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "曲がった鏡も、平らな鏡と同じ<a href=\"/ja/learn/reflection/\">反射の法則</a>にしたがいます。曲がった鏡は、とても小さな平らな鏡を、少しずつかたむけながらたくさんつなげたものと考えることができます。場所ごとに鏡の向きがちがうので、平行に入ってきた光も、当たった場所ごとにちがう向きへ反射します。"
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-ja.svg",
            "alt": "図：左は凹面鏡です。平行に入ってきた4本の光が、へこんだ面で反射して鏡の前の1点、焦点に集まり、そこを通りすぎていきます。右は凸面鏡です。平行に入ってきた4本の光が、ふくらんだ面で反射して外側に広がります。広がった光を鏡の後ろへ逆向きにのばした点線は、鏡の後ろの1点、焦点で交わります。",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "凹面鏡では、ふちに近いところに当たった光ほど内側に大きく向きを変えるので、平行な光が鏡の前の1点に集まります。この点が<strong>焦点</strong>で、鏡から焦点までの距離を<strong>焦点距離</strong>といいます。凸面鏡では反対に、光が外側に広がります。広がった光を逆向きにたどると、鏡の後ろの1点から出てきたように見えます。この点が凸面鏡の焦点です。"
        ],
        [
          "h3",
          "スプーンの内側の顔はなぜ逆さまなの？"
        ],
        [
          "p",
          "スプーンの内側の焦点は、底からほんの数cm前にあります。顔はそれよりずっと遠くにあります。おでこから来た光は、スプーンで反射してスプーンのすぐ前の1点に集まりますが、その点は、あごから来た光が集まる点より下にあります。上と下が入れかわったのです。左と右も同じわけで入れかわります。このように、光が実際に集まってできる像を<strong>実像</strong>といいます。実験2で紙に景色がうつったのも、実像だからです。"
        ],
        [
          "p",
          "消しゴムを焦点より近くに置くと、反射した光は鏡の前で集まることができず、広がったまま出ていきます。目には、その光が鏡の後ろにあるもっと大きな消しゴムから来たように見えます。このように、光が実際に集まってはいない像が<strong>虚像</strong>で、<a href=\"/ja/learn/plane-mirror/\">平面鏡の像</a>も虚像です。拡大ミラーで顔を見るときは、このように焦点より近いところから見ています。"
        ],
        [
          "h3",
          "ならべてくらべる"
        ],
        [
          "table",
          [
            [
              "鏡",
              "物体のある場所",
              "鏡がつくる像"
            ],
            [
              "凹面鏡",
              "焦点より近いところ",
              "まっすぐで、実物より大きい"
            ],
            [
              "凹面鏡",
              "焦点距離の1倍と2倍のあいだ",
              "逆さまで、実物より大きい"
            ],
            [
              "凹面鏡",
              "焦点距離の2倍より遠いところ",
              "逆さまで、実物より小さい"
            ],
            [
              "凸面鏡",
              "鏡の前ならどこでも",
              "まっすぐで、実物より小さい"
            ]
          ]
        ],
        [
          "p",
          "表の2番目の凹面鏡の場合、像は物体よりも鏡から遠いところにできます。そのため、その場所から自分の顔を見ると、逆さまには見えず、大きくにじんでぼやけます。逆さまの顔を見るには、焦点距離の2倍より遠くまで下がる必要があります。"
        ],
        [
          "h3",
          "凸面鏡にはなぜ広い範囲がうつるの？"
        ],
        [
          "p",
          "凸面鏡は、横のほうの遠くから来た光まで目に届けてくれます。同じ大きさの平面鏡よりずっと広い範囲がうつり、そのぶん一つひとつの物は小さく見えます。小さく見えると、わたしたちはその物がもっと遠くにあると感じがちです。凸面鏡を使った車のサイドミラーに、うつっている物は見た目より近くにあるという注意書きがあるのは、このためです。"
        ],
        [
          "h3",
          "よくある思いちがい"
        ],
        [
          "p",
          "「凹面鏡ではいつも物が大きく見える」というのは正しくありません。焦点より近い物は大きくまっすぐに見えますが、遠ざかると逆さまになり、もっと遠ざかると小さくなります。また、鏡はレンズとまちがえやすいものです。平行な光を集めるのは、鏡ではへこんだほう（凹面鏡）、<a href=\"/ja/learn/lenses/\">レンズ</a>ではふくらんだほう（凸レンズ）です。鏡は光を反射し、レンズは光を通しながら曲げるからです。"
        ],
        [
          "h2",
          "身のまわりの例"
        ],
        [
          "ul",
          [
            "<strong>懐中電灯と一部の車のヘッドライト</strong>：凹面鏡の焦点の近くに電球を置くと、四方八方に広がっていた光がほぼ平行な光になって、遠くまで届きます。光を集める道すじを逆向きに使っているのです。",
            "<strong>反射望遠鏡</strong>：大きな凹面鏡で、星から来るかすかな光を集めます。",
            "<strong>オリンピックの聖火</strong>：ギリシャのオリンピアで、凹面鏡で日光を集めて火をつけます。",
            "<strong>衛星放送のパラボラアンテナ</strong>：目に見えない電波を、へこんだ皿で反射して1か所に集めます。",
            "<strong>カーブミラーと店の防犯ミラー</strong>：凸面鏡なので、曲がり角の先や店の中を広くうつします。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMに出てくる鏡は、すべて平らです。ふつうの鏡は光の向きを90度変え、<a href=\"/ja/learn/beam-splitter/\">ハーフミラー（ビームスプリッター）</a>は1本の光を、まっすぐ進む光と90度曲がる光の2本に分けます。凹面鏡や凸面鏡のピースはありません。"
        ],
        [
          "p",
          "それでも、いくつかの場所から来る光を1か所に送ることはできます。何枚もの平らな鏡をそれぞれちょうどよい向きに回して、光を結晶に届けるのは、小さな鏡をたくさんつなげたものとして凹面鏡を考えた、上の説明に少し似ています。<a href=\"/ja/daily/\">今日のパズル</a>で、自分で回してみてください。"
        ]
      ],
      "check": [
        {
          "q": "凹面鏡と凸面鏡は、平行に入ってきた光をそれぞれどうするでしょう？",
          "a": "凹面鏡は光を反射して、鏡の前の1点（焦点）に集めます。凸面鏡は反射した光を外側に広げ、広がった光は鏡の後ろの焦点から出てきたように見えます。"
        },
        {
          "q": "スプーンの内側にうつる顔は、なぜ逆さまに見えるのでしょう？",
          "a": "スプーンの内側は、焦点がほんの数cm前にある凹面鏡で、顔は焦点よりずっと遠くにあるからです。顔の上のほうと下のほうから来た光が、反射したあと上下の入れかわった位置に集まり、逆さまの実像をつくります。"
        },
        {
          "q": "拡大ミラーで顔を大きく見るには、顔をどこに置けばよいでしょう？",
          "a": "凹面鏡の焦点より近いところです。そこでは、まっすぐで大きな虚像が見えます。焦点より遠ざかると、顔は大きくにじんでぼやけ、焦点距離の2倍より遠ざかると逆さまに見えます。"
        },
        {
          "q": "曲がり角のカーブミラーは、なぜ凸面鏡なのでしょう？",
          "a": "凸面鏡は、同じ大きさの平面鏡より広い範囲をうつし、物がどこにあってもまっすぐに見せるからです。そのかわり実物より小さく見えるので、実際より遠くにあるように感じることがあります。"
        }
      ],
      "differs": [
        "ゲームの鏡は、ふつうの鏡もハーフミラーも、すべて平らです。鏡の曲がりぐあいや焦点距離というものはありません。",
        "ゲームの光は太さのない1本の線なので、鏡の真ん中にだけ当たります。現実の凹面鏡は、広い面のあちこちに当たった光を、それぞれちがう角度で反射して1点に集めます。",
        "ゲームでは、結晶に何本かの光が集まると色がまざるだけで、熱くなったり明るくなったりはしません。現実の凹面鏡が日光を集めた点は、火がつくほど明るく熱くなります。",
        "このページでは、像の位置と大きさを求める鏡の公式はあつかいませんでした。焦点の説明も、鏡の真ん中近くに当たった光についてのものです。ボールの一部のような丸い鏡では、ふちの近くに当たった光は焦点から少しずれます。"
      ]
    },
    'zh-Hans': {
      "title": "凹面镜与凸面镜",
      "seoTitle": "凹面镜与凸面镜的区别：勺子里的脸为什么是倒着的 | PRISM",
      "subtitle": "勺子和放大化妆镜实验 · 课本概念",
      "desc": "为什么脸照在勺子里面是倒着的，照在勺子背面却是正的？用一把勺子弄清凹面镜和凸面镜的区别，再看看手电筒、汽车后视镜和弯道上的安全镜为什么要用它们。适合 10 到 14 岁的读者。",
      "definition": "凹面镜的反射面向内凹，能把平行射入的光反射后会聚到一点（焦点）；凸面镜的反射面向外凸，会使平行射入的光反射后散开。所以凹面镜里，近处的物体看起来是放大的，远处的物体看起来是倒着的；凸面镜里，物体看起来总是正立的，比实物小，但能照到很宽的范围。",
      "level": "小学高年级到初中",
      "minutes": "20 分钟",
      "materials": "闪亮的金属勺子 1 把（越大越好，汤勺也可以）、带橡皮头的铅笔 1 支。做第二个实验还需要：放大化妆镜（有一面能把脸放大的镜子）1 面、名片大小的白纸 1 张、没有阳光直射进来的窗户、1 位大人。",
      "curriculum": "在韩国的课程中，小学五、六年级会学习利用镜子和透镜的装置，初中会学习光的反射定律和平面镜成的像。本页详细比较曲面镜成像的部分，可以当作拓展内容来读。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "一把勺子就像两面背靠背贴在一起的镜子。盛食物的凹进去的里面相当于凹面镜，鼓起来的背面相当于凸面镜。"
        ],
        [
          "h3",
          "1. 用勺子的两面照照脸"
        ],
        [
          "ol",
          [
            "把勺子凹进去的里面对着脸，离脸 20 cm 以上，往里看。记下脸是正的还是倒的，是大还是小。",
            "把勺子翻过来，看鼓起来的背面。记下脸是什么样子，身后的房间能照进多少。再把勺子移近、移远，看看脸是不是一直是正的。",
            "再把里面转向自己。这次把铅笔的橡皮头凑到勺底，近得几乎要碰到。铅笔从下方斜着拿，让笔杆也照进勺子里。一边看勺子里的橡皮，一边慢慢把铅笔拿远。如果勺子里的笔杆看起来不再是从下面伸过来，而是从上面伸过来，就说明样子翻过来了。找找这大约发生在什么位置。"
          ]
        ],
        [
          "p",
          "通常会看到这样的结果：里面照出的脸又小又倒；背面照出的脸虽然小，却是正的，拿得再远也不会翻过来。紧挨着勺子里面的橡皮看起来是正的，而且变大了；离开勺底几厘米的过程中，它越来越大，变得模糊，然后倒了过来。勺子各处弯曲的程度不一样，所以样子也可能被拉长变形。"
        ],
        [
          "h3",
          "2. 用放大化妆镜映出窗外的景色"
        ],
        [
          "ol",
          [
            "白天关掉房间里的灯，选一扇没有阳光直射进来的窗户。窗外越亮、屋里越暗，效果越好。",
            "站在离窗户几步远的地方，把化妆镜放大的那一面对着窗户。",
            "把白纸拿在镜子和窗户之间，稍稍转动镜子，让反射光落在纸上。把纸慢慢移远、再移近，找到最清楚的位置。镜子不同，位置也不同，大约离镜子几十厘米；如果镜子放大得不多，可能要超过 100 厘米。",
            "看看纸上的景色是正的还是倒的。如果镜子还有一面是平的，也用那一面试试。"
          ]
        ],
        [
          "p",
          "纸的位置合适时，纸上会出现小小的、倒着的窗外景色。纸比较小，可能只接到景色的一部分；窗框和远处的景色，最清楚的位置也稍有不同。用平的那一面，纸只会稍微亮一点，不会出现景色。"
        ],
        [
          "note",
          "<strong>安全</strong>：放大化妆镜这样的凹面镜能把阳光会聚到一点，可能引起火灾或烫伤皮肤。实验 2 要和大人一起做，只能选没有阳光直射的窗户，绝不能把镜子对着太阳，也不能从镜子里看太阳。做完后把镜子盖住，或放在晒不到阳光的地方。在阳光直射的地方，也不要往勺子里看。不要使用破碎或有裂纹的镜子。"
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "曲面镜和平面镜一样，遵守<a href=\"/zh-Hans/learn/reflection/\">光的反射定律</a>。可以把曲面镜想象成许多很小的平面镜，一块比一块多倾斜一点，连接在一起。每个位置上镜面的朝向都不同，所以就算是平行光，在不同的位置也会反射到不同的方向。"
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-zh-Hans.svg",
            "alt": "图：左边是凹面镜。四束平行光射到凹进去的镜面上，反射后会聚到镜子前面的一点，也就是焦点，然后继续前进。右边是凸面镜。四束平行光射到鼓起来的镜面上，反射后向外散开。把散开的光向镜子后面反向延长，画成的虚线相交于镜子后面的一点，也就是焦点。",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "在凹面镜上，越靠近边缘的光向内偏转得越多，所以平行光会会聚到镜子前面的一点。这一点就是<strong>焦点</strong>，焦点到镜子的距离叫做<strong>焦距</strong>。凸面镜正好相反，光会向外散开。把散开的光反向延长，看起来就像是从镜子后面的一点发出来的，这一点就是凸面镜的焦点。"
        ],
        [
          "h3",
          "勺子里面的脸为什么是倒着的？"
        ],
        [
          "p",
          "勺子里面的焦点就在勺底前方几厘米处，而脸离得比这远得多。从额头射来的光被勺子反射后，会聚到勺子前面不远处的一点，这一点比下巴射来的光会聚的那一点更低。上和下就这样交换了位置，左和右也因为同样的道理交换了位置。这种由光真正会聚而成的像叫做<strong>实像</strong>。实验 2 里纸上能出现景色，就是因为它是实像。"
        ],
        [
          "p",
          "橡皮比焦点更近时，反射光在镜子前面会聚不起来，而是散开着射出去。在我们的眼睛看来，这些光就像是从镜子后面一块更大的橡皮发出来的。这种光并没有真正会聚的像就是<strong>虚像</strong>，<a href=\"/zh-Hans/learn/plane-mirror/\">平面镜成的像</a>也是虚像。用放大化妆镜照脸时，脸就是这样处在比焦点更近的地方。"
        ],
        [
          "h3",
          "放在一起比一比"
        ],
        [
          "table",
          [
            [
              "镜子",
              "物体的位置",
              "所成的像"
            ],
            [
              "凹面镜",
              "比焦点近",
              "正立，比实物大"
            ],
            [
              "凹面镜",
              "1 倍焦距和 2 倍焦距之间",
              "倒立，比实物大"
            ],
            [
              "凹面镜",
              "比 2 倍焦距远",
              "倒立，比实物小"
            ],
            [
              "凸面镜",
              "镜子前面任何位置",
              "正立，比实物小"
            ]
          ]
        ],
        [
          "p",
          "在表中凹面镜的第二种情况里，像成在比物体离镜子更远的地方。所以从那个位置看自己的脸，看到的不是倒着的脸，而是一张变得很大、模糊不清的脸。要退到 2 倍焦距以外，才能看到倒着的脸。"
        ],
        [
          "h3",
          "凸面镜为什么能照到那么宽的范围？"
        ],
        [
          "p",
          "凸面镜连侧面很远处射来的光也能反射到我们眼睛里。和同样大小的平面镜相比，它能照进宽得多的范围，每样东西看起来也就小一些。东西看起来小，我们就容易觉得它离得更远。所以用凸面镜做的汽车外后视镜上，会有警示提醒人们：镜子里的东西，实际上比看起来更近。"
        ],
        [
          "h3",
          "常见的误会"
        ],
        [
          "p",
          "“凹面镜总是把东西放大”，这种说法不对。物体比焦点近时，看起来又大又正；离远一些就会倒过来，再远一些还会变小。镜子也容易和透镜弄混。能会聚平行光的，在镜子里是凹面镜，在<a href=\"/zh-Hans/learn/lenses/\">透镜</a>里却是凸透镜。这是因为镜子反射光，而透镜让光穿过去，并在途中使光偏折。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>手电筒和部分汽车前灯</strong>：把灯泡放在凹面镜的焦点附近，原本射向四面八方的光会变成几乎平行的光束，照得很远。这就是把会聚光的路线反过来用。",
            "<strong>反射望远镜</strong>：用大凹面镜会聚星星射来的微弱的光。",
            "<strong>奥运圣火</strong>：在希腊的奥林匹亚，人们用凹面镜会聚阳光来点燃火炬。",
            "<strong>卫星电视天线</strong>：凹形的“大锅”把我们看不见的无线电波反射后会聚到一处。",
            "<strong>弯道和商店里的安全镜</strong>：它们是凸面镜，能照到弯道另一边或整个店里的宽阔范围。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "A Driven 开发的光线解谜游戏 PRISM 里，镜子全都是平的。普通镜子让一束光转过 90 度；<a href=\"/zh-Hans/learn/beam-splitter/\">半透镜（分束镜）</a>把一束光分成两束，一束继续直行，另一束转过 90 度。游戏里没有凹面镜或凸面镜这样的零件。"
        ],
        [
          "p",
          "不过，你仍然可以把几个地方的光送到同一处。把几面平面镜分别转到合适的方向，让光到达结晶，这和上面把凹面镜看成许多小镜子连在一起的说法有点像。来<a href=\"/zh-Hans/daily/\">每日谜题</a>里亲手转一转吧。"
        ]
      ],
      "check": [
        {
          "q": "凹面镜和凸面镜分别会让平行光怎么样？",
          "a": "凹面镜把平行光反射后会聚到镜子前面的一点，也就是焦点。凸面镜使平行光反射后向外散开，散开的光看起来像是从镜子后面的焦点发出来的。"
        },
        {
          "q": "勺子里面照出的脸为什么是倒着的？",
          "a": "勺子里面是凹面镜，焦点就在它前方几厘米处，而脸离得比焦点远得多。从脸的上部和下部射来的光，反射后会聚的位置上下互换，形成倒立的实像。"
        },
        {
          "q": "想在放大化妆镜里看到放大的脸，脸应该放在哪里？",
          "a": "放在比凹面镜的焦点更近的地方，这时能看到正立、放大的虚像。退到焦点以外，脸会变得很大、模糊不清；退到 2 倍焦距以外，脸看起来就是倒着的。"
        },
        {
          "q": "弯道上的安全镜为什么用凸面镜？",
          "a": "因为凸面镜比同样大小的平面镜照到的范围更宽，而且不管物体在哪里，看起来都是正立的。不过东西看起来比实物小，所以可能让人觉得比实际距离更远。"
        }
      ],
      "differs": [
        "游戏里的镜子，不管是普通镜子还是半透镜，全都是平的，没有镜面弯曲程度或焦距这样的数值。",
        "游戏里的光是一条没有粗细的线，只会射到镜子的正中间。真实的凹面镜会把落在宽阔镜面各处的光，以各不相同的角度反射，会聚到一点。",
        "游戏里几束光到达同一个结晶时，只是颜色混合，不会变得更热或更亮。真实的凹面镜会聚阳光的那一点又亮又热，足以引起火灾。",
        "本页没有讲计算像的位置和大小的面镜公式。关于焦点的说明，也只适用于射到镜子中间附近的光。如果镜子的形状像球面的一部分，射到边缘附近的光会稍微偏离焦点。"
      ]
    },
    'zh-Hant': {
      "title": "凹面鏡與凸面鏡",
      "seoTitle": "凹面鏡與凸面鏡的差別：湯匙裡的臉為什麼上下顛倒 | PRISM",
      "subtitle": "湯匙和放大化妝鏡實驗 · 課本概念",
      "desc": "為什麼臉照在湯匙裡面是顛倒的，照在湯匙背面卻是正的？用一支湯匙弄懂凹面鏡和凸面鏡的差別，再看看手電筒、汽車後照鏡和彎道反射鏡為什麼要用它們。適合 10 到 14 歲的讀者。",
      "definition": "凹面鏡的反射面向內凹，能把平行射入的光反射後聚集到一點（焦點）；凸面鏡的反射面向外凸，會使平行射入的光反射後散開。所以在凹面鏡裡，近處的物體看起來是放大的，遠處的物體看起來是上下顛倒的；在凸面鏡裡，物體看起來總是正立的，比實物小，但能照到很寬廣的範圍。",
      "level": "國小高年級到國中",
      "minutes": "20 分鐘",
      "materials": "亮晶晶的金屬湯匙 1 支（越大越好，湯勺也可以）、附橡皮擦的鉛筆 1 支。做第二個實驗還需要：放大化妝鏡（有一面能把臉放大的鏡子）1 面、名片大小的白紙 1 張、沒有陽光直接照進來的窗戶、1 位大人。",
      "curriculum": "在韓國的課程中，國小五、六年級會學到利用鏡子和透鏡的裝置，國中會學到光的反射定律和平面鏡的像。這一頁詳細比較曲面鏡成像的部分，可以當作延伸內容來讀。",
      "body": [
        [
          "h2",
          "一個小實驗"
        ],
        [
          "p",
          "一支湯匙就像兩面背對背貼在一起的鏡子。盛食物的凹進去的裡面相當於凹面鏡，鼓起來的背面相當於凸面鏡。"
        ],
        [
          "h3",
          "1. 用湯匙的兩面照照臉"
        ],
        [
          "ol",
          [
            "把湯匙凹進去的裡面對著臉，離臉 20 cm 以上，往裡面看。記下臉是正的還是顛倒的，是大還是小。",
            "把湯匙翻過來，看鼓起來的背面。記下臉是什麼樣子，身後的房間能照進多少。再把湯匙移近、移遠，看看臉是不是一直都是正的。",
            "再把裡面轉向自己。這次把鉛筆的橡皮擦那一端湊近湯匙底部，近到幾乎要碰到。鉛筆從下方斜著拿，讓筆桿也照進湯匙裡。一邊看湯匙裡的橡皮擦，一邊慢慢把鉛筆拿遠。如果湯匙裡的筆桿看起來不再是從下面伸過來，而是從上面伸過來，就表示樣子翻過來了。找找看這大約發生在什麼位置。"
          ]
        ],
        [
          "p",
          "通常會看到這樣的結果：裡面照出的臉又小又上下顛倒；背面照出的臉雖然小，卻是正的，拿得再遠也不會翻過來。緊靠著湯匙裡面的橡皮擦看起來是正的，而且變大了；離開湯匙底部幾公分的過程中，它越來越大，變得模糊，然後就顛倒過來。湯匙各處彎曲的程度不一樣，所以樣子也可能被拉長變形。"
        ],
        [
          "h3",
          "2. 用放大化妝鏡映出窗外的景色"
        ],
        [
          "ol",
          [
            "白天關掉房間裡的燈，選一扇沒有陽光直接照進來的窗戶。窗外越亮、房間裡越暗，效果越好。",
            "站在離窗戶幾步遠的地方，把化妝鏡放大的那一面對著窗戶。",
            "把白紙拿在鏡子和窗戶之間，稍微轉動鏡子，讓反射光落在紙上。把紙慢慢移遠、再移近，找出最清楚的位置。鏡子不同，位置也不同，大約離鏡子幾十公分；如果鏡子放大得不多，可能要超過 100 公分。",
            "看看紙上的景色是正的還是顛倒的。如果鏡子還有一面是平的，也用那一面試試看。"
          ]
        ],
        [
          "p",
          "紙的位置剛好時，紙上會出現小小的、上下顛倒的窗外景色。紙比較小，可能只接到景色的一部分；窗框和遠處的景色，最清楚的位置也稍有不同。用平的那一面，紙只會稍微亮一點，不會出現景色。"
        ],
        [
          "note",
          "<strong>安全</strong>：放大化妝鏡這類凹面鏡能把陽光聚集到一點，可能引起火災或燙傷皮膚。實驗 2 要和大人一起做，只能選沒有陽光直接照進來的窗戶，絕對不要把鏡子對著太陽，也不要從鏡子裡看太陽。做完後把鏡子蓋住，或放在曬不到陽光的地方。在陽光直射的地方，也不要往湯匙裡看。不要使用破掉或有裂痕的鏡子。"
        ],
        [
          "h2",
          "發生了什麼事"
        ],
        [
          "p",
          "曲面鏡和平面鏡一樣，遵守<a href=\"/zh-Hant/learn/reflection/\">光的反射定律</a>。可以把曲面鏡想像成許多很小的平面鏡，一塊比一塊多傾斜一點，連接在一起。每個位置的鏡面朝向都不同，所以就算是平行光，在不同的位置也會反射到不同的方向。"
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-zh-Hant.svg",
            "alt": "圖：左邊是凹面鏡。四束平行光照到凹進去的鏡面上，反射後聚集到鏡子前面的一點，也就是焦點，然後繼續前進。右邊是凸面鏡。四束平行光照到鼓起來的鏡面上，反射後向外散開。把散開的光往鏡子後面反向延長，畫成的虛線會交在鏡子後面的一點，也就是焦點。",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "在凹面鏡上，越靠近邊緣的光向內偏轉得越多，所以平行光會聚集到鏡子前面的一點。這一點就是<strong>焦點</strong>，焦點到鏡子的距離稱為<strong>焦距</strong>。凸面鏡正好相反，光會向外散開。把散開的光反向延長，看起來就像是從鏡子後面的一點發出來的，這一點就是凸面鏡的焦點。"
        ],
        [
          "h3",
          "湯匙裡面的臉為什麼上下顛倒？"
        ],
        [
          "p",
          "湯匙裡面的焦點就在底部前方幾公分處，而臉離得比這遠得多。從額頭射來的光被湯匙反射後，聚集到湯匙前面不遠處的一點，這一點比下巴射來的光聚集的那一點更低。上和下就這樣交換了位置，左和右也因為同樣的道理交換了位置。這種由光真正聚集而成的像稱為<strong>實像</strong>。實驗 2 裡紙上能出現景色，就是因為它是實像。"
        ],
        [
          "p",
          "橡皮擦比焦點更近時，反射光在鏡子前面聚集不起來，而是散開著射出去。在我們的眼睛看來，這些光就像是從鏡子後面一塊更大的橡皮擦發出來的。這種光並沒有真正聚集的像就是<strong>虛像</strong>，<a href=\"/zh-Hant/learn/plane-mirror/\">平面鏡的像</a>也是虛像。用放大化妝鏡照臉時，臉就是這樣位在比焦點更近的地方。"
        ],
        [
          "h3",
          "放在一起比一比"
        ],
        [
          "table",
          [
            [
              "鏡子",
              "物體的位置",
              "所成的像"
            ],
            [
              "凹面鏡",
              "比焦點近",
              "正立，比實物大"
            ],
            [
              "凹面鏡",
              "1 倍焦距和 2 倍焦距之間",
              "倒立，比實物大"
            ],
            [
              "凹面鏡",
              "比 2 倍焦距遠",
              "倒立，比實物小"
            ],
            [
              "凸面鏡",
              "鏡子前面任何位置",
              "正立，比實物小"
            ]
          ]
        ],
        [
          "p",
          "在表中凹面鏡的第二種情況裡，像成在比物體離鏡子更遠的地方。所以從那個位置看自己的臉，看到的不是上下顛倒的臉，而是一張變得很大、模糊不清的臉。要退到 2 倍焦距以外，才能看到上下顛倒的臉。"
        ],
        [
          "h3",
          "凸面鏡為什麼能照到那麼寬廣的範圍？"
        ],
        [
          "p",
          "凸面鏡連側面很遠處射來的光也能反射到我們眼睛裡。和同樣大小的平面鏡相比，它能照進寬廣得多的範圍，每樣東西看起來也就小一些。東西看起來小，我們就容易覺得它離得更遠。所以用凸面鏡做的汽車車側後照鏡上，會有警語提醒人們：鏡子裡的東西，實際上比看起來更近。"
        ],
        [
          "h3",
          "常見的誤解"
        ],
        [
          "p",
          "「凹面鏡總是把東西放大」，這種說法不對。物體比焦點近時，看起來又大又正；離遠一些就會顛倒過來，再遠一些還會變小。鏡子也容易和透鏡搞混。能聚集平行光的，在鏡子裡是凹面鏡，在<a href=\"/zh-Hant/learn/lenses/\">透鏡</a>裡卻是凸透鏡。這是因為鏡子反射光，而透鏡讓光穿過去，並在途中使光偏折。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>手電筒和部分汽車頭燈</strong>：把燈泡放在凹面鏡的焦點附近，原本射向四面八方的光會變成幾乎平行的光束，照得很遠。這就是把聚集光的路徑反過來用。",
            "<strong>反射望遠鏡</strong>：用大型凹面鏡聚集星星射來的微弱的光。",
            "<strong>奧運聖火</strong>：在希臘的奧林匹亞，人們用凹面鏡聚集陽光來點燃火炬。",
            "<strong>衛星電視的碟形天線</strong>：凹進去的碟面把我們看不見的無線電波反射後聚集到一處。",
            "<strong>彎道反射鏡和商店裡的防盜鏡</strong>：它們是凸面鏡，能照到彎道另一邊或整個店裡的寬廣範圍。"
          ]
        ],
        [
          "h2",
          "遊戲裡的場景"
        ],
        [
          "p",
          "A Driven 開發的光線謎題遊戲 PRISM 裡，鏡子全都是平的。普通鏡子讓一束光轉 90 度；<a href=\"/zh-Hant/learn/beam-splitter/\">半透鏡（分光鏡）</a>把一束光分成兩束，一束繼續直行，另一束轉 90 度。遊戲裡沒有凹面鏡或凸面鏡這樣的零件。"
        ],
        [
          "p",
          "不過，你還是可以把好幾個地方的光送到同一處。把幾面平面鏡分別轉到合適的方向，讓光到達水晶，這和上面把凹面鏡看成許多小鏡子連在一起的說法有點像。到<a href=\"/zh-Hant/daily/\">每日謎題</a>裡親手轉轉看吧。"
        ]
      ],
      "check": [
        {
          "q": "凹面鏡和凸面鏡分別會讓平行光怎麼樣？",
          "a": "凹面鏡把平行光反射後聚集到鏡子前面的一點，也就是焦點。凸面鏡使平行光反射後向外散開，散開的光看起來像是從鏡子後面的焦點發出來的。"
        },
        {
          "q": "湯匙裡面照出的臉為什麼上下顛倒？",
          "a": "湯匙裡面是凹面鏡，焦點就在它前方幾公分處，而臉離得比焦點遠得多。從臉的上部和下部射來的光，反射後聚集的位置上下互換，形成倒立的實像。"
        },
        {
          "q": "想在放大化妝鏡裡看到放大的臉，臉應該放在哪裡？",
          "a": "放在比凹面鏡的焦點更近的地方，這時能看到正立、放大的虛像。退到焦點以外，臉會變得很大、模糊不清；退到 2 倍焦距以外，臉看起來就是上下顛倒的。"
        },
        {
          "q": "彎道反射鏡為什麼用凸面鏡？",
          "a": "因為凸面鏡比同樣大小的平面鏡照到的範圍更寬廣，而且不管物體在哪裡，看起來都是正立的。不過東西看起來比實物小，所以可能讓人覺得比實際距離更遠。"
        }
      ],
      "differs": [
        "遊戲裡的鏡子，不管是普通鏡子還是半透鏡，全都是平的，沒有鏡面彎曲程度或焦距這樣的數值。",
        "遊戲裡的光是一條沒有粗細的線，只會照到鏡子的正中間。真實的凹面鏡會把落在寬廣鏡面各處的光，以各不相同的角度反射，聚集到一點。",
        "遊戲裡幾束光到達同一個水晶時，只是顏色混合，不會變得更熱或更亮。真實的凹面鏡聚集陽光的那一點又亮又熱，足以引起火災。",
        "這一頁沒有談計算像的位置和大小的面鏡公式。關於焦點的說明，也只適用於照到鏡子中間附近的光。如果鏡子的形狀像球面的一部分，照到邊緣附近的光會稍微偏離焦點。"
      ]
    },
    'th': {
      "title": "กระจกเว้าและกระจกนูน",
      "seoTitle": "กระจกเว้าและกระจกนูนต่างกันอย่างไร: ทำไมหน้าในช้อนจึงกลับหัว | PRISM",
      "subtitle": "การทดลองช้อนกับกระจกขยาย · แนวคิดวิทยาศาสตร์",
      "desc": "ทำไมหน้าของเราในช้อนด้านที่เว้าจึงกลับหัว แต่ด้านหลังช้อนกลับตั้งตรง ใช้ช้อนคันเดียวดูความแตกต่างของกระจกเว้ากับกระจกนูน พร้อมเหตุผลที่ไฟฉาย กระจกมองข้างรถยนต์ และกระจกโค้งตามทางโค้งใช้กระจกเหล่านี้ อธิบายสำหรับผู้อ่านอายุ 10 ถึง 14 ปี",
      "definition": "กระจกเว้ามีผิวสะท้อนที่เว้าเข้าด้านใน จึงสะท้อนแสงที่เข้ามาขนานกันให้ไปรวมที่จุดเดียว (จุดโฟกัส) ส่วนกระจกนูนมีผิวสะท้อนที่นูนออกด้านนอก จึงสะท้อนแสงที่เข้ามาขนานกันให้กระจายออก ด้วยเหตุนี้กระจกเว้าจึงทำให้ของที่อยู่ใกล้ดูใหญ่ขึ้น และของที่อยู่ไกลดูกลับหัว ส่วนกระจกนูนทำให้เห็นของตั้งตรงและเล็กกว่าของจริงเสมอ แต่เห็นได้เป็นบริเวณกว้าง",
      "level": "ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น",
      "minutes": "20 นาที",
      "materials": "ช้อนโลหะเงา ๆ 1 คัน (ยิ่งใหญ่ยิ่งดี ใช้ทัพพีหรือกระบวยก็ได้) และดินสอที่มียางลบติดปลาย 1 แท่ง สำหรับการทดลองที่สอง: กระจกขยาย (กระจกแต่งหน้าที่มีด้านหนึ่งเป็นด้านขยาย) 1 บาน กระดาษขาวขนาดเท่านามบัตร 1 แผ่น หน้าต่างที่ไม่มีแดดส่องเข้ามาโดยตรง และผู้ใหญ่ 1 คน",
      "curriculum": "ในหลักสูตรของเกาหลีใต้ ชั้นประถมศึกษาปีที่ 5 และ 6 เรียนเรื่องอุปกรณ์ที่ใช้กระจกและเลนส์ ส่วนมัธยมศึกษาตอนต้นเรียนกฎการสะท้อนและภาพในกระจกเงาราบ ส่วนที่เปรียบเทียบภาพในกระจกโค้งอย่างละเอียดให้อ่านเป็นเนื้อหาเสริม",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "ช้อนหนึ่งคันเหมือนกระจกสองบานที่ติดหลังชนกัน ด้านที่เว้าสำหรับตักอาหารทำหน้าที่เป็นกระจกเว้า ส่วนด้านหลังที่นูนทำหน้าที่เป็นกระจกนูน"
        ],
        [
          "h3",
          "1. ส่องหน้ากับช้อนทั้งสองด้าน"
        ],
        [
          "ol",
          [
            "ถือช้อนให้ด้านที่เว้าหันเข้าหาหน้า ห่างจากหน้าประมาณ 20 cm ขึ้นไป แล้วมองเข้าไป จดไว้ว่าหน้าตั้งตรงหรือกลับหัว ใหญ่หรือเล็ก",
            "พลิกช้อนแล้วมองด้านหลังที่นูน จดไว้ว่าหน้าดูเป็นอย่างไร และเห็นห้องด้านหลังเราได้กว้างแค่ไหน ลองขยับช้อนเข้าใกล้และออกห่าง แล้วดูว่าหน้ายังตั้งตรงอยู่หรือไม่",
            "หันด้านที่เว้าเข้าหาตัวอีกครั้ง คราวนี้ถือปลายยางลบของดินสอให้ใกล้จนเกือบแตะก้นช้อน ถือดินสอเฉียงขึ้นมาจากด้านล่างเพื่อให้เห็นด้ามดินสอสะท้อนในช้อนด้วย มองยางลบที่สะท้อนอยู่ในช้อนแล้วค่อย ๆ เลื่อนดินสอออกห่าง เมื่อด้ามดินสอในช้อนดูเหมือนยื่นมาจากด้านบนแทนที่จะมาจากด้านล่าง แสดงว่าภาพพลิกกลับแล้ว หาว่าเกิดขึ้นที่ประมาณตรงไหน"
          ]
        ],
        [
          "p",
          "ผลที่ได้มักเป็นแบบนี้ หน้าในด้านที่เว้าดูเล็กและกลับหัว ส่วนหน้าในด้านหลังดูเล็กแต่ตั้งตรง และไม่พลิกกลับไม่ว่าจะเลื่อนออกไปไกลแค่ไหน ยางลบที่อยู่ชิดด้านที่เว้าดูตั้งตรงและใหญ่ขึ้น เมื่อเลื่อนห่างจากก้นช้อนไปไม่กี่เซนติเมตร ภาพจะขยายใหญ่จนเบลอ แล้วกลับหัว ช้อนโค้งไม่เท่ากันทุกส่วน ภาพจึงอาจดูยืดผิดรูปไปบ้าง"
        ],
        [
          "h3",
          "2. ฉายวิวนอกหน้าต่างด้วยกระจกขยาย"
        ],
        [
          "ol",
          [
            "ในเวลากลางวัน ปิดไฟในห้องและเลือกหน้าต่างที่ไม่มีแดดส่องเข้ามาโดยตรง ยิ่งข้างนอกสว่างและในห้องมืด ก็ยิ่งเห็นผลชัด",
            "ยืนห่างจากหน้าต่างสองสามก้าว แล้วหันด้านขยายของกระจกไปทางหน้าต่าง",
            "ถือกระดาษขาวไว้ระหว่างกระจกกับหน้าต่าง แล้วหมุนกระจกเล็กน้อยให้แสงสะท้อนตกบนกระดาษ ค่อย ๆ เลื่อนกระดาษออกห่างจากกระจกและเลื่อนกลับเข้ามา เพื่อหาตำแหน่งที่คมชัดที่สุด ระยะนี้ต่างกันไปตามกระจก โดยอยู่ห่างออกไปหลายสิบเซนติเมตร และอาจเกิน 100 เซนติเมตรถ้าเป็นกระจกที่ขยายเพียงเล็กน้อย",
            "ดูว่าวิวบนกระดาษตั้งตรงหรือกลับหัว ถ้ากระจกมีด้านเรียบด้วย ให้ลองใช้ด้านนั้นดู"
          ]
        ],
        [
          "p",
          "เมื่อกระดาษอยู่ในตำแหน่งที่พอดี จะมีวิวนอกหน้าต่างขนาดเล็กที่กลับหัวปรากฏบนกระดาษ กระดาษมีขนาดเล็กจึงอาจรับภาพได้เพียงบางส่วนของวิว และตำแหน่งที่กรอบหน้าต่างคมชัดที่สุดกับตำแหน่งที่วิวไกล ๆ คมชัดที่สุดจะต่างกันเล็กน้อย ส่วนด้านเรียบเพียงทำให้กระดาษสว่างขึ้นเล็กน้อย ไม่เกิดภาพวิว"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: กระจกเว้าอย่างกระจกขยายรวมแสงอาทิตย์ให้เป็นจุดเดียวได้ จึงอาจทำให้เกิดไฟไหม้หรือผิวหนังไหม้ ให้ทำการทดลองที่ 2 ร่วมกับผู้ใหญ่และทำเฉพาะที่หน้าต่างซึ่งไม่มีแดดส่องเข้ามาโดยตรง ห้ามหันกระจกไปทางดวงอาทิตย์หรือมองดวงอาทิตย์ในกระจก เมื่อทำเสร็จแล้วให้คลุมกระจกหรือเก็บไว้ในที่แสงแดดส่องไม่ถึง และอย่ามองเข้าไปในช้อนกลางแดดเช่นกัน ห้ามใช้กระจกที่แตกหรือร้าว"
        ],
        [
          "h2",
          "เกิดอะไรขึ้น"
        ],
        [
          "p",
          "กระจกโค้งเป็นไปตาม<a href=\"/th/learn/reflection/\">กฎการสะท้อน</a>เช่นเดียวกับกระจกเรียบ เราอาจคิดว่ากระจกโค้งคือกระจกเรียบบานเล็กมาก ๆ จำนวนมากที่ต่อกัน โดยแต่ละบานเอียงมากกว่าบานก่อนหน้าทีละนิด กระจกหันไปคนละทางในแต่ละตำแหน่ง แม้แต่แสงที่ขนานกันจึงสะท้อนไปคนละทิศทางในแต่ละตำแหน่ง"
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-th.svg",
            "alt": "ภาพ: ด้านซ้ายคือกระจกเว้า แสงขนานสี่ลำสะท้อนจากผิวที่เว้าเข้าไป มารวมกันที่จุดเดียวหน้ากระจกคือจุดโฟกัส แล้วเดินทางต่อไป ด้านขวาคือกระจกนูน แสงขนานสี่ลำสะท้อนจากผิวที่นูนออกมาแล้วกระจายออกด้านนอก เส้นประที่ต่อแสงซึ่งกระจายออกย้อนกลับไปหลังกระจกมาพบกันที่จุดเดียวหลังกระจกคือจุดโฟกัส",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "ในกระจกเว้า แสงที่ตกใกล้ขอบจะเบนเข้าด้านในมากกว่า แสงที่ขนานกันจึงมารวมกันที่จุดเดียวหน้ากระจก จุดนี้คือ<strong>จุดโฟกัส</strong> และระยะจากกระจกถึงจุดนี้คือ<strong>ความยาวโฟกัส</strong> ส่วนในกระจกนูน แสงจะกระจายออกด้านนอกแทน ถ้าต่อแสงที่กระจายออกย้อนกลับ จะดูเหมือนออกมาจากจุดเดียวหลังกระจก จุดนั้นคือจุดโฟกัสของกระจกนูน"
        ],
        [
          "h3",
          "ทำไมหน้าในด้านเว้าของช้อนจึงกลับหัว"
        ],
        [
          "p",
          "จุดโฟกัสของด้านที่เว้าอยู่หน้าก้นช้อนเพียงไม่กี่เซนติเมตร แต่หน้าของเราอยู่ไกลกว่านั้นมาก แสงจากหน้าผากสะท้อนจากช้อนแล้วไปรวมที่จุดหนึ่งหน้าช้อนไม่ไกล จุดนั้นอยู่ต่ำกว่าจุดที่แสงจากคางไปรวมกัน บนกับล่างจึงสลับที่กัน ซ้ายกับขวาก็สลับที่กันด้วยเหตุผลเดียวกัน ภาพที่เกิดจากแสงมารวมกันจริง ๆ เรียกว่า<strong>ภาพจริง</strong> วิวในการทดลองที่ 2 ปรากฏบนกระดาษได้ก็เพราะเป็นภาพจริง"
        ],
        [
          "p",
          "เมื่อยางลบอยู่ใกล้กว่าจุดโฟกัส แสงสะท้อนจะรวมกันหน้ากระจกไม่ได้และยังคงกระจายออกไป ตาของเราจึงเห็นเหมือนแสงนั้นมาจากยางลบที่ใหญ่กว่าซึ่งอยู่หลังกระจก ภาพแบบนี้ที่แสงไม่ได้มาพบกันจริงคือ<strong>ภาพเสมือน</strong> และ<a href=\"/th/learn/plane-mirror/\">ภาพในกระจกเงาราบ</a>ก็เป็นภาพเสมือนเช่นกัน เวลาใช้กระจกขยายส่องหน้า หน้าของเราก็อยู่ใกล้กว่าจุดโฟกัสแบบนี้เอง"
        ],
        [
          "h3",
          "เปรียบเทียบกัน"
        ],
        [
          "table",
          [
            [
              "กระจก",
              "ตำแหน่งของวัตถุ",
              "ภาพที่เกิดขึ้น"
            ],
            [
              "กระจกเว้า",
              "ใกล้กว่าจุดโฟกัส",
              "ตั้งตรง ใหญ่กว่าของจริง"
            ],
            [
              "กระจกเว้า",
              "ระหว่าง 1 ถึง 2 เท่าของความยาวโฟกัส",
              "กลับหัว ใหญ่กว่าของจริง"
            ],
            [
              "กระจกเว้า",
              "ไกลกว่า 2 เท่าของความยาวโฟกัส",
              "กลับหัว เล็กกว่าของจริง"
            ],
            [
              "กระจกนูน",
              "ที่ใดก็ได้หน้ากระจก",
              "ตั้งตรง เล็กกว่าของจริง"
            ]
          ]
        ],
        [
          "p",
          "ในกรณีที่สองของกระจกเว้าในตาราง ภาพเกิดห่างจากกระจกมากกว่าวัตถุ ดังนั้นถ้ามองหน้าตัวเองจากตรงนั้น หน้าจะไม่ดูกลับหัว แต่จะขยายใหญ่จนเบลอ ต้องถอยออกไปไกลกว่า 2 เท่าของความยาวโฟกัสจึงจะเห็นหน้าตัวเองกลับหัว"
        ],
        [
          "h3",
          "ทำไมกระจกนูนจึงเห็นได้กว้าง"
        ],
        [
          "p",
          "กระจกนูนส่งแม้แต่แสงที่มาจากด้านข้างไกล ๆ เข้าสู่ตาของเรา จึงเห็นบริเวณกว้างกว่ากระจกเรียบขนาดเท่ากันมาก และของแต่ละอย่างก็ดูเล็กลงตามไปด้วย เมื่อของดูเล็ก เรามักรู้สึกว่ามันอยู่ไกลกว่าความจริง กระจกมองข้างรถยนต์ที่เป็นกระจกนูนจึงมีคำเตือนว่าสิ่งที่เห็นในกระจกอยู่ใกล้กว่าที่ตาเห็น"
        ],
        [
          "h3",
          "ความเข้าใจผิดที่พบบ่อย"
        ],
        [
          "p",
          "ที่ว่ากระจกเว้าทำให้ของดูใหญ่ขึ้นเสมอนั้นไม่จริง ของที่อยู่ใกล้กว่าจุดโฟกัสดูใหญ่และตั้งตรง แต่เมื่ออยู่ไกลออกไปจะกลับหัว และเมื่อไกลกว่านั้นอีกก็จะเล็กลง นอกจากนี้ กระจกยังสับสนกับเลนส์ได้ง่าย ถ้าเป็นกระจก ชนิดที่รวมแสงขนานคือชนิดเว้า แต่ถ้าเป็น<a href=\"/th/learn/lenses/\">เลนส์</a> จะเป็นชนิดนูน เพราะกระจกสะท้อนแสง ส่วนเลนส์ให้แสงผ่านไปและหักเหแสงระหว่างทาง"
        ],
        [
          "h2",
          "ตัวอย่างในชีวิตประจำวัน"
        ],
        [
          "ul",
          [
            "<strong>ไฟฉายและไฟหน้ารถยนต์บางรุ่น</strong>: เมื่อวางหลอดไฟไว้ใกล้จุดโฟกัสของกระจกเว้า แสงที่เคยกระจายไปทุกทิศจะออกไปเป็นลำแสงที่เกือบขนานกันและส่องไปได้ไกล เป็นการใช้เส้นทางรวมแสงแบบย้อนกลับ",
            "<strong>กล้องโทรทรรศน์แบบสะท้อนแสง</strong>: ใช้กระจกเว้าขนาดใหญ่รวมแสงริบหรี่จากดวงดาว",
            "<strong>ไฟโอลิมปิก</strong>: ที่เมืองโอลิมเปียในประเทศกรีซ มีการใช้กระจกเว้ารวมแสงอาทิตย์เพื่อจุดคบเพลิง",
            "<strong>จานดาวเทียม</strong>: จานที่เว้าสะท้อนคลื่นวิทยุซึ่งเรามองไม่เห็น แล้วรวมไว้ที่จุดเดียว",
            "<strong>กระจกโค้งตามทางโค้งและในร้านค้า</strong>: เป็นกระจกนูน จึงเห็นบริเวณกว้างหลังทางโค้งหรือทั่วทั้งร้าน"
          ]
        ],
        [
          "h2",
          "ฉากในเกม"
        ],
        [
          "p",
          "กระจกทุกบานใน PRISM เกมปริศนาแสงของ A Driven เป็นกระจกเรียบ กระจกธรรมดาทำให้แสงเลี้ยว 90 องศา ส่วน<a href=\"/th/learn/beam-splitter/\">กระจกกึ่งสะท้อน (ตัวแยกลำแสง)</a>แยกแสงหนึ่งลำออกเป็นลำที่ตรงต่อไปกับลำที่เลี้ยว 90 องศา ไม่มีชิ้นส่วนที่เป็นกระจกเว้าหรือกระจกนูน"
        ],
        [
          "p",
          "ถึงอย่างนั้น เราก็ยังส่งแสงจากหลายแห่งไปที่เดียวกันได้ การหมุนกระจกเรียบหลายบานให้หันไปในทิศที่เหมาะสมเพื่อส่งแสงไปยังคริสตัล คล้ายกับคำอธิบายข้างต้นที่มองกระจกเว้าเป็นกระจกบานเล็กจำนวนมากต่อกัน ลองหมุนด้วยตนเองได้ใน<a href=\"/th/daily/\">ปริศนาแสงประจำวัน</a>"
        ]
      ],
      "check": [
        {
          "q": "กระจกเว้าและกระจกนูนทำอย่างไรกับแสงที่ขนานกัน",
          "a": "กระจกเว้าสะท้อนแสงไปรวมที่จุดเดียวหน้ากระจก คือจุดโฟกัส ส่วนกระจกนูนสะท้อนแสงให้กระจายออกด้านนอก และแสงที่กระจายออกดูเหมือนมาจากจุดโฟกัสหลังกระจก"
        },
        {
          "q": "ทำไมหน้าของเราในด้านที่เว้าของช้อนจึงดูกลับหัว",
          "a": "ด้านที่เว้าเป็นกระจกเว้าซึ่งมีจุดโฟกัสอยู่ข้างหน้าเพียงไม่กี่เซนติเมตร และหน้าของเราอยู่ไกลกว่าจุดโฟกัสมาก แสงจากส่วนบนและส่วนล่างของหน้าสะท้อนแล้วไปรวมกันในตำแหน่งที่สลับบนล่าง จึงเกิดเป็นภาพจริงที่กลับหัว"
        },
        {
          "q": "ถ้าอยากเห็นหน้าใหญ่ขึ้นในกระจกขยาย หน้าต้องอยู่ตรงไหน",
          "a": "ต้องอยู่ใกล้กว่าจุดโฟกัสของกระจกเว้า ตรงนั้นจะเห็นภาพเสมือนที่ตั้งตรงและใหญ่ขึ้น ถ้าถอยเลยจุดโฟกัสออกไป หน้าจะขยายใหญ่จนเบลอ และถ้าถอยไกลกว่า 2 เท่าของความยาวโฟกัส หน้าจะดูกลับหัว"
        },
        {
          "q": "ทำไมกระจกโค้งตามทางโค้งของถนนจึงเป็นกระจกนูน",
          "a": "เพราะกระจกนูนเห็นได้กว้างกว่ากระจกเรียบขนาดเท่ากัน และทำให้เห็นทุกอย่างตั้งตรงไม่ว่าจะอยู่ที่ใด แต่ของจะดูเล็กกว่าของจริง จึงอาจรู้สึกว่าอยู่ไกลกว่าความเป็นจริง"
        }
      ],
      "differs": [
        "กระจกทุกบานในเกม ทั้งกระจกธรรมดาและกระจกกึ่งสะท้อน เป็นกระจกเรียบ ไม่มีค่าความโค้งของกระจกหรือความยาวโฟกัส",
        "แสงในเกมเป็นเส้นเดียวที่ไม่มีความกว้าง จึงตกกระทบกระจกเฉพาะตรงกลาง กระจกเว้าจริงรับแสงที่ตกทั่วผิวกว้าง แล้วสะท้อนด้วยมุมต่าง ๆ กันไปรวมที่จุดเดียว",
        "เมื่อแสงหลายลำไปถึงคริสตัลในเกม สีของแสงจะผสมกันเท่านั้น ไม่ได้ร้อนขึ้นหรือสว่างขึ้น ส่วนจุดที่กระจกเว้าจริงรวมแสงอาทิตย์นั้นสว่างและร้อนพอที่จะทำให้เกิดไฟไหม้ได้",
        "หน้านี้ไม่ได้กล่าวถึงสูตรกระจกที่ใช้หาตำแหน่งและขนาดของภาพ เรื่องจุดโฟกัสที่อธิบายไว้ก็ใช้กับแสงที่ตกใกล้กลางกระจกเท่านั้น ในกระจกที่โค้งเหมือนส่วนหนึ่งของลูกบอล แสงที่ตกใกล้ขอบจะพลาดจุดโฟกัสไปเล็กน้อย"
      ]
    },
    'es': {
      "title": "Espejos cóncavos y convexos",
      "seoTitle": "Espejos cóncavos y convexos: por qué tu cara sale boca abajo en una cuchara | PRISM",
      "subtitle": "Experimento con una cuchara y un espejo de aumento · concepto de ciencias",
      "desc": "¿Por qué tu cara se ve boca abajo en el hueco de una cuchara y derecha en el dorso? Con una sola cuchara descubrirás en qué se diferencian los espejos cóncavos y los convexos, y por qué se usan en las linternas, los retrovisores laterales de los coches y los espejos de seguridad de las curvas. Explicado de forma sencilla.",
      "definition": "Un espejo cóncavo tiene la superficie reflectante hundida hacia dentro y refleja la luz que le llega en rayos paralelos de modo que se reúne en un punto, el foco; un espejo convexo tiene la superficie reflectante abombada hacia fuera y refleja esa luz de modo que se esparce. Por eso un espejo cóncavo muestra aumentado un objeto cercano y boca abajo uno lejano, mientras que un espejo convexo lo muestra todo siempre derecho y más pequeño que en la realidad, pero abarca una zona amplia.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria",
      "minutes": "20 minutos",
      "materials": "Una cuchara de metal brillante (cuanto más grande, mejor; también sirve un cucharón) y un lápiz con goma de borrar en el extremo. Para el segundo experimento: un espejo de aumento (un espejo de maquillaje con una cara que aumenta), un trozo de papel blanco del tamaño de una tarjeta de visita, una ventana por la que no entre el sol directo y una persona adulta.",
      "curriculum": "En el currículo de Corea del Sur, en 5.º y 6.º de primaria se estudian los aparatos que usan espejos y lentes, y en secundaria, la ley de la reflexión y la imagen en un espejo plano. La comparación detallada de las imágenes en los espejos curvos puedes leerla como ampliación.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Una cuchara es como dos espejos pegados por detrás. El lado hundido, donde va la comida, funciona como un espejo cóncavo, y el dorso abombado, como un espejo convexo."
        ],
        [
          "h3",
          "1. Mirarte la cara en los dos lados de una cuchara"
        ],
        [
          "ol",
          [
            "Sostén la cuchara con el lado hundido hacia ti, a unos 20 cm o más de la cara, y mírate en ella. Anota si tu cara se ve derecha o boca abajo, y si se ve grande o pequeña.",
            "Dale la vuelta a la cuchara y mira el dorso abombado. Anota cómo se ve tu cara y cuánto se ve de la habitación que tienes detrás. Acerca y aleja la cuchara y comprueba si tu cara sigue derecha.",
            "Vuelve a poner el lado hundido hacia ti. Esta vez acerca el extremo del lápiz con la goma hasta que casi toque el fondo de la cuchara. Sujeta el lápiz inclinado, desde abajo, para que también se refleje el cuerpo del lápiz. Mira el reflejo de la goma y aleja el lápiz despacio. Cuando el lápiz reflejado parezca venir de arriba y no de abajo, la imagen se ha dado la vuelta. Busca más o menos dónde ocurre."
          ]
        ],
        [
          "p",
          "Esto es lo que suele pasar. En el lado hundido, tu cara se ve pequeña y boca abajo; en el dorso se ve pequeña pero derecha, y no se da la vuelta por mucho que alejes la cuchara. La goma, muy cerca del lado hundido, se ve derecha y aumentada. Al alejarse unos centímetros del fondo de la cuchara, se agranda hasta volverse una mancha borrosa y después aparece boca abajo. La curva de una cuchara no es igual por todas partes, así que la imagen también puede verse alargada."
        ],
        [
          "h3",
          "2. Proyectar el paisaje de una ventana con un espejo de aumento"
        ],
        [
          "ol",
          [
            "De día, apaga las luces de la habitación y elige una ventana por la que no entre el sol directo. Cuanto más claro esté fuera y más oscuro dentro, mejor sale.",
            "Ponte a unos pasos de la ventana y dirige hacia ella la cara de aumento del espejo.",
            "Sostén el papel blanco entre el espejo y la ventana, y gira un poco el espejo para que la luz reflejada llegue al papel. Aleja y acerca despacio el papel al espejo hasta encontrar el lugar donde se ve más nítido. Según el espejo, estará a unas decenas de centímetros, y puede estar a más de 100 cm si el espejo aumenta poco.",
            "Fíjate en si el paisaje del papel está derecho o boca abajo. Si el espejo tiene también una cara plana, prueba con ella."
          ]
        ],
        [
          "p",
          "Con el papel en el lugar adecuado, aparece en él un pequeño paisaje de la ventana, boca abajo. Como el papel es pequeño, puede que solo recoja una parte del paisaje, y el marco de la ventana y el paisaje lejano se ven más nítidos en lugares un poco distintos. Con la cara plana, el papel solo se ilumina un poco más y no se forma ningún paisaje."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: un espejo cóncavo, como el de aumento, puede reunir la luz del sol en un punto y provocar un incendio o quemaduras en la piel. Haz el experimento 2 con una persona adulta y solo en una ventana por la que no entre el sol directo, y nunca dirijas el espejo hacia el Sol ni mires el Sol en él. Al terminar, tapa el espejo o guárdalo donde no le dé el sol. Tampoco te mires en la cuchara a pleno sol. No uses un espejo roto o agrietado."
        ],
        [
          "h2",
          "Qué ha pasado"
        ],
        [
          "p",
          "Un espejo curvo cumple la misma <a href=\"/es/learn/reflection/\">ley de la reflexión</a> que uno plano. Puedes imaginarlo como muchos espejos planos diminutos unidos entre sí, cada uno un poco más inclinado que el anterior. Como en cada punto el espejo está orientado de otra manera, incluso la luz que llega en rayos paralelos se refleja en cada punto en una dirección distinta."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-es.svg",
            "alt": "Figura: a la izquierda, un espejo cóncavo. Cuatro rayos paralelos se reflejan en la superficie hundida, se reúnen en un punto delante del espejo, el foco, y siguen su camino. A la derecha, un espejo convexo. Cuatro rayos paralelos se reflejan en la superficie abombada y se esparcen hacia fuera. Las líneas discontinuas que prolongan hacia atrás los rayos esparcidos se cruzan en un punto detrás del espejo, el foco.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "En un espejo cóncavo, cuanto más cerca del borde llega la luz, más se desvía hacia dentro, y así los rayos paralelos se reúnen en un punto delante del espejo. Ese punto es el <strong>foco</strong>, y su distancia al espejo es la <strong>distancia focal</strong>. En un espejo convexo, en cambio, la luz se abre hacia fuera. Si prolongas hacia atrás esa luz, parece salir de un punto situado detrás del espejo. Ese punto es el foco del espejo convexo."
        ],
        [
          "h3",
          "¿Por qué tu cara se ve boca abajo en el hueco de la cuchara?"
        ],
        [
          "p",
          "El foco del lado hundido está a solo unos centímetros del fondo de la cuchara, y tu cara está mucho más lejos. La luz que sale de tu frente se refleja en la cuchara y se reúne en un punto justo delante de ella, y ese punto queda más abajo que el punto donde se reúne la luz que sale de tu barbilla. Lo de arriba y lo de abajo han cambiado de sitio. La izquierda y la derecha se cambian por la misma razón. La imagen que se forma donde la luz se reúne de verdad se llama <strong>imagen real</strong>. El paisaje del experimento 2 pudo formarse en el papel porque es una imagen real."
        ],
        [
          "p",
          "Cuando la goma está más cerca que el foco, la luz reflejada no llega a reunirse delante del espejo y sale abriéndose. A tus ojos les parece que esa luz viene de una goma más grande situada detrás del espejo. Una imagen así, en la que la luz no se reúne de verdad, es una <strong>imagen virtual</strong>, y también lo es <a href=\"/es/learn/plane-mirror/\">la imagen en un espejo plano</a>. Cuando te miras la cara en un espejo de aumento, estás justo así: más cerca que su foco."
        ],
        [
          "h3",
          "Comparación de un vistazo"
        ],
        [
          "table",
          [
            [
              "Espejo",
              "Dónde está el objeto",
              "La imagen que forma"
            ],
            [
              "Cóncavo",
              "Más cerca que el foco",
              "Derecha, más grande que en la realidad"
            ],
            [
              "Cóncavo",
              "Entre 1 y 2 distancias focales",
              "Boca abajo, más grande que en la realidad"
            ],
            [
              "Cóncavo",
              "A más de 2 distancias focales",
              "Boca abajo, más pequeña que en la realidad"
            ],
            [
              "Convexo",
              "En cualquier lugar delante del espejo",
              "Derecha, más pequeña que en la realidad"
            ]
          ]
        ],
        [
          "p",
          "En el segundo caso de la tabla, la imagen se forma más lejos del espejo que el objeto. Por eso, si te miras la cara desde ahí, no la ves boca abajo, sino agrandada hasta volverse una mancha borrosa. Para verte la cara boca abajo tienes que alejarte a más de 2 distancias focales."
        ],
        [
          "h3",
          "¿Por qué se ve tanto en un espejo convexo?"
        ],
        [
          "p",
          "Un espejo convexo envía a tus ojos incluso la luz que llega de muy a los lados. En él cabe mucho más que en un espejo plano del mismo tamaño, y por eso cada cosa se ve más pequeña. Cuando algo se ve pequeño, solemos sentir que está más lejos. Por eso, en algunos países, los retrovisores laterales convexos llevan un aviso de que los objetos están más cerca de lo que parece en el espejo."
        ],
        [
          "h3",
          "Una confusión frecuente"
        ],
        [
          "p",
          "No es cierto que un espejo cóncavo siempre haga que las cosas se vean más grandes. Un objeto más cercano que el foco se ve grande y derecho, pero si se aleja aparece boca abajo, y si se aleja aún más se ve pequeño. También es fácil confundir los espejos con las lentes. Entre los espejos, el que reúne la luz paralela es el cóncavo; entre las <a href=\"/es/learn/lenses/\">lentes</a>, es la convexa. Un espejo refleja la luz, mientras que una lente la deja pasar y la desvía por el camino."
        ],
        [
          "h2",
          "Dónde se ven"
        ],
        [
          "ul",
          [
            "<strong>Linternas y algunos faros de coche</strong>: con la bombilla cerca del foco de un espejo cóncavo, la luz que iba en todas direcciones sale en rayos casi paralelos y llega lejos. Es el camino de reunir la luz, recorrido al revés.",
            "<strong>Telescopios reflectores</strong>: un gran espejo cóncavo reúne la luz débil de las estrellas.",
            "<strong>La llama olímpica</strong>: en Olimpia, en Grecia, un espejo cóncavo reúne la luz del sol para encender la antorcha.",
            "<strong>Antenas parabólicas</strong>: un plato hundido refleja las ondas de radio, que no podemos ver, y las reúne en un mismo lugar.",
            "<strong>Espejos de seguridad en curvas y tiendas</strong>: son convexos, así que muestran una zona amplia al otro lado de la curva o por toda la tienda."
          ]
        ],
        [
          "h2",
          "Una escena del juego"
        ],
        [
          "p",
          "Todos los espejos de PRISM, el puzle de luz de A Driven, son planos. Un espejo normal gira un rayo 90 grados, y un <a href=\"/es/learn/beam-splitter/\">espejo semitransparente</a> (divisor de haz) lo divide en dos: uno que sigue recto y otro que gira 90 grados. No hay ninguna pieza de espejo cóncavo ni convexo."
        ],
        [
          "p",
          "Aun así, puedes enviar luz desde varios sitios a un mismo lugar. Girar varios espejos planos, cada uno hacia el lado adecuado, para llevar la luz a un cristal se parece un poco a la idea de antes, en la que un espejo cóncavo eran muchos espejos pequeños unidos. Prueba a girarlos en los <a href=\"/es/daily/\">puzles de luz del día</a>."
        ]
      ],
      "check": [
        {
          "q": "¿Qué hacen los espejos cóncavos y los convexos con la luz que llega en rayos paralelos?",
          "a": "El espejo cóncavo la refleja hacia un punto delante del espejo, el foco. El espejo convexo la refleja de modo que se esparce hacia fuera, y esa luz parece salir de un foco situado detrás del espejo."
        },
        {
          "q": "¿Por qué tu cara se ve boca abajo en el lado hundido de una cuchara?",
          "a": "El lado hundido es un espejo cóncavo cuyo foco está a solo unos centímetros, y tu cara está mucho más lejos que el foco. La luz de la parte de arriba y la de la parte de abajo de tu cara se reúnen, después de reflejarse, en posiciones intercambiadas y forman una imagen real boca abajo."
        },
        {
          "q": "¿Dónde debe estar tu cara para verse aumentada en un espejo de aumento?",
          "a": "Más cerca que el foco del espejo cóncavo. Ahí ves una imagen virtual derecha y aumentada. Si pasas del foco, tu cara se agranda hasta volverse una mancha borrosa; si te alejas a más del doble de la distancia focal, aparece boca abajo."
        },
        {
          "q": "¿Por qué son convexos los espejos de seguridad de las curvas de la carretera?",
          "a": "Porque un espejo convexo muestra una zona más amplia que un espejo plano del mismo tamaño y todo se ve derecho, esté donde esté. A cambio, las cosas se ven más pequeñas que en la realidad, así que pueden parecer más lejanas de lo que están."
        }
      ],
      "differs": [
        "Todos los espejos del juego, normales o semitransparentes, son planos. No existe nada como cuánto se curva un espejo o cuál es su distancia focal.",
        "En el juego, el rayo es una sola línea sin grosor, así que llega al espejo solo en su centro. Un espejo cóncavo real recibe luz por toda su amplia superficie y la refleja con muchos ángulos distintos hacia un punto.",
        "Cuando varios rayos llegan a un cristal en el juego, sus colores se combinan, pero nada se calienta ni brilla más. El punto donde un espejo cóncavo real reúne la luz del sol es tan brillante y caliente que puede provocar un incendio.",
        "Esta página no trata la ecuación de los espejos, que da la posición y el tamaño de la imagen. Además, lo que dice sobre el foco vale para la luz que llega cerca del centro del espejo. En un espejo con forma de trozo de esfera, la luz que llega cerca del borde no pasa exactamente por el foco."
      ]
    },
    'fr': {
      "title": "Miroirs concaves et convexes",
      "seoTitle": "Miroirs concaves et convexes : pourquoi votre visage est renversé dans une cuillère | PRISM",
      "subtitle": "Expérience avec une cuillère et un miroir grossissant · notion de sciences",
      "desc": "Pourquoi votre visage est-il renversé dans le creux d’une cuillère, mais droit sur le dos ? Une simple cuillère montre la différence entre un miroir concave et un miroir convexe, et pourquoi on en trouve dans les lampes de poche, les rétroviseurs extérieurs des voitures et les miroirs de sécurité des virages. Expliqué simplement.",
      "definition": "Un miroir concave a une surface réfléchissante creusée vers l’intérieur : il réfléchit la lumière qui arrive en rayons parallèles et la concentre en un point, le foyer. Un miroir convexe a une surface réfléchissante bombée vers l’extérieur : il réfléchit cette lumière en l’écartant. C’est pourquoi un miroir concave montre un objet proche agrandi et un objet éloigné renversé, tandis qu’un miroir convexe montre toujours les choses droites et plus petites qu’en réalité, mais sur un champ très large.",
      "level": "De la fin de l’école primaire au collège",
      "minutes": "20 minutes",
      "materials": "Une cuillère en métal brillant (plus elle est grande, mieux c’est ; une louche convient aussi) et un crayon avec une gomme au bout. Pour la deuxième expérience : un miroir grossissant (un miroir de maquillage dont une face grossit), un morceau de papier blanc de la taille d’une carte de visite, une fenêtre où le soleil n’entre pas directement et un adulte.",
      "curriculum": "Dans le programme de la Corée du Sud, les deux dernières années de l’école primaire abordent les appareils qui utilisent des miroirs et des lentilles, et le collège, la loi de la réflexion et l’image dans un miroir plan. La comparaison détaillée des images dans les miroirs courbes est à lire comme un approfondissement.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "Une cuillère, c’est comme deux miroirs collés dos à dos. Le côté creux, celui qui contient la nourriture, joue le rôle d’un miroir concave, et le dos bombé, celui d’un miroir convexe."
        ],
        [
          "h3",
          "1. Regarder son visage des deux côtés d’une cuillère"
        ],
        [
          "ol",
          [
            "Tenez le côté creux de la cuillère à 20 cm ou plus de votre visage et regardez-vous dedans. Notez si votre visage est droit ou renversé (la tête en bas), et s’il est grand ou petit.",
            "Retournez la cuillère et regardez le dos bombé. Notez comment apparaît votre visage et quelle partie de la pièce on voit derrière vous. Approchez et éloignez la cuillère, et vérifiez si votre visage reste droit.",
            "Tournez de nouveau le côté creux vers vous. Cette fois, approchez le bout du crayon où se trouve la gomme jusqu’à presque toucher le fond de la cuillère. Tenez le crayon en biais, par en dessous, pour que son corps se reflète aussi. Regardez le reflet de la gomme et éloignez lentement le crayon. Quand le crayon reflété semble venir d’en haut et non plus d’en bas, l’image s’est renversée. Cherchez à peu près à quel endroit cela se produit."
          ]
        ],
        [
          "p",
          "Voici ce qui se passe en général. Dans le creux, votre visage est petit et renversé ; sur le dos, il est petit mais droit, et il ne se renverse pas, même si vous éloignez beaucoup la cuillère. La gomme, tout près du creux, paraît droite et agrandie. Quand elle s’éloigne de quelques centimètres du fond de la cuillère, elle grossit jusqu’à devenir floue, puis se renverse. La courbure d’une cuillère n’est pas régulière : l’image peut donc aussi paraître étirée."
        ],
        [
          "h3",
          "2. Projeter la vue d’une fenêtre avec un miroir grossissant"
        ],
        [
          "ol",
          [
            "En plein jour, éteignez les lumières de la pièce et choisissez une fenêtre où le soleil n’entre pas directement. Plus il fait clair dehors et sombre dedans, mieux ça marche.",
            "Placez-vous à quelques pas de la fenêtre et tournez vers elle la face grossissante du miroir.",
            "Tenez le papier blanc entre le miroir et la fenêtre, et tournez légèrement le miroir pour que la lumière réfléchie arrive sur le papier. Éloignez puis rapprochez lentement le papier du miroir pour trouver l’endroit où l’image est la plus nette. Selon le miroir, c’est à quelques dizaines de centimètres, et parfois à plus de 100 cm si le miroir grossit peu.",
            "Regardez si la vue sur le papier est droite ou renversée. Si le miroir a aussi une face plane, essayez avec cette face."
          ]
        ],
        [
          "p",
          "Quand le papier est au bon endroit, une petite vue de la fenêtre y apparaît, renversée. Comme le papier est petit, il ne reçoit parfois qu’une partie de la vue, et le cadre de la fenêtre et le paysage lointain sont les plus nets à des endroits un peu différents. Avec la face plane, le papier devient seulement un peu plus clair et aucune vue ne se forme."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : un miroir concave, comme un miroir grossissant, peut concentrer la lumière du soleil en un point et provoquer un incendie ou brûler la peau. Faites l’expérience 2 avec un adulte et seulement devant une fenêtre où le soleil n’entre pas directement ; ne tournez jamais le miroir vers le Soleil et n’y regardez jamais le Soleil. Quand vous avez fini, couvrez le miroir ou rangez-le à l’abri du soleil. Ne regardez pas non plus dans la cuillère en plein soleil. N’utilisez pas de miroir cassé ou fêlé."
        ],
        [
          "h2",
          "Que s’est-il passé ?"
        ],
        [
          "p",
          "Un miroir courbe suit la même <a href=\"/fr/learn/reflection/\">loi de la réflexion</a> qu’un miroir plan. On peut l’imaginer comme une multitude de minuscules miroirs plans assemblés, chacun un peu plus incliné que le précédent. Comme le miroir est orienté différemment en chaque point, même des rayons parallèles y sont réfléchis dans des directions différentes."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-fr.svg",
            "alt": "Figure : à gauche, un miroir concave. Quatre rayons parallèles se réfléchissent sur la surface creuse, se rejoignent en un point devant le miroir, le foyer, puis continuent leur chemin. À droite, un miroir convexe. Quatre rayons parallèles se réfléchissent sur la surface bombée et s’écartent vers l’extérieur. Les lignes en pointillés qui prolongent ces rayons vers l’arrière se rejoignent en un point derrière le miroir, le foyer.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Dans un miroir concave, plus la lumière arrive près du bord, plus elle est renvoyée vers l’intérieur : les rayons parallèles se rejoignent donc en un point devant le miroir. Ce point est le <strong>foyer</strong>, et sa distance au miroir est la <strong>distance focale</strong>. Dans un miroir convexe, au contraire, la lumière s’écarte vers l’extérieur. Si l’on prolonge ces rayons vers l’arrière, ils semblent venir d’un point situé derrière le miroir. Ce point est le foyer du miroir convexe."
        ],
        [
          "h3",
          "Pourquoi votre visage est-il renversé dans le creux d’une cuillère ?"
        ],
        [
          "p",
          "Le foyer du côté creux se trouve à quelques centimètres seulement du fond de la cuillère, et votre visage est beaucoup plus loin. La lumière qui vient de votre front se réfléchit sur la cuillère et se concentre en un point juste devant elle ; ce point est plus bas que celui où se concentre la lumière venue de votre menton. Le haut et le bas ont échangé leurs places. La gauche et la droite s’échangent pour la même raison. Une image qui se forme là où la lumière se rejoint vraiment s’appelle une <strong>image réelle</strong>. Si la vue de l’expérience 2 a pu se former sur le papier, c’est parce que c’est une image réelle."
        ],
        [
          "p",
          "Quand la gomme est plus près que le foyer, la lumière réfléchie ne peut pas se rejoindre devant le miroir et repart en s’écartant. Pour vos yeux, cette lumière semble venir d’une gomme plus grande située derrière le miroir. Une telle image, où la lumière ne se rejoint pas vraiment, est une <strong>image virtuelle</strong>, tout comme <a href=\"/fr/learn/plane-mirror/\">l’image dans un miroir plan</a>. Quand vous regardez votre visage dans un miroir grossissant, vous êtes justement plus près que son foyer."
        ],
        [
          "h3",
          "Comparer d’un coup d’œil"
        ],
        [
          "table",
          [
            [
              "Miroir",
              "Où se trouve l’objet",
              "L’image qu’il forme"
            ],
            [
              "Concave",
              "Plus près que le foyer",
              "Droite, plus grande qu’en réalité"
            ],
            [
              "Concave",
              "Entre 1 et 2 distances focales",
              "Renversée, plus grande qu’en réalité"
            ],
            [
              "Concave",
              "À plus de 2 distances focales",
              "Renversée, plus petite qu’en réalité"
            ],
            [
              "Convexe",
              "N’importe où devant le miroir",
              "Droite, plus petite qu’en réalité"
            ]
          ]
        ],
        [
          "p",
          "Dans le deuxième cas du tableau, l’image se forme plus loin du miroir que l’objet. Si vous regardez votre propre visage depuis cet endroit, il ne paraît donc pas renversé : il grossit jusqu’à devenir flou. Il faut reculer à plus de 2 distances focales pour voir son visage renversé."
        ],
        [
          "h3",
          "Pourquoi voit-on si large dans un miroir convexe ?"
        ],
        [
          "p",
          "Un miroir convexe envoie dans vos yeux même la lumière venue de loin sur les côtés. On y voit bien plus de choses que dans un miroir plan de même taille, et chacune paraît donc plus petite. Quand une chose paraît petite, on a tendance à la croire plus loin. C’est pourquoi, dans certains pays, les rétroviseurs extérieurs convexes portent un avertissement : les objets sont plus proches qu’ils n’en ont l’air dans le miroir."
        ],
        [
          "h3",
          "Une confusion fréquente"
        ],
        [
          "p",
          "Il est faux de dire qu’un miroir concave agrandit toujours les choses. Un objet plus proche que le foyer paraît grand et droit, mais plus loin il se renverse, et plus loin encore il rapetisse. On confond aussi facilement les miroirs et les lentilles. Parmi les miroirs, c’est le concave qui concentre les rayons parallèles ; parmi les <a href=\"/fr/learn/lenses/\">lentilles</a>, c’est la convexe. Un miroir réfléchit la lumière, alors qu’une lentille la laisse passer en la déviant."
        ],
        [
          "h2",
          "Où les voit-on ?"
        ],
        [
          "ul",
          [
            "<strong>Lampes de poche et certains phares de voiture</strong> : avec l’ampoule près du foyer d’un miroir concave, la lumière qui partait dans tous les sens ressort en rayons presque parallèles et porte loin. C’est le trajet de la lumière concentrée, parcouru à l’envers.",
            "<strong>Télescopes à miroir</strong> : un grand miroir concave recueille la faible lumière des étoiles.",
            "<strong>La flamme olympique</strong> : à Olympie, en Grèce, un miroir concave concentre la lumière du soleil pour allumer la torche.",
            "<strong>Antennes paraboliques</strong> : une coupole creuse réfléchit les ondes radio, invisibles pour nous, et les concentre au même endroit.",
            "<strong>Miroirs de sécurité des virages et des magasins</strong> : ils sont convexes et montrent donc une large zone au-delà du virage ou dans tout le magasin."
          ]
        ],
        [
          "h2",
          "Une scène du jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, tous les miroirs sont plans. Un miroir ordinaire fait tourner un faisceau de 90 degrés, et un <a href=\"/fr/learn/beam-splitter/\">miroir semi-réfléchissant</a> (lame séparatrice) le divise en deux : l’un continue tout droit, l’autre tourne de 90 degrés. Il n’existe aucune pièce de miroir concave ou convexe."
        ],
        [
          "p",
          "Vous pouvez tout de même envoyer la lumière de plusieurs endroits vers un seul. Tourner plusieurs miroirs plans, chacun dans le bon sens, pour amener la lumière à un cristal ressemble un peu à l’idée vue plus haut, où un miroir concave était fait de nombreux petits miroirs assemblés. Essayez de les tourner vous-même dans les <a href=\"/fr/daily/\">puzzles de lumière du jour</a>."
        ]
      ],
      "check": [
        {
          "q": "Que font un miroir concave et un miroir convexe à la lumière qui arrive en rayons parallèles ?",
          "a": "Le miroir concave la réfléchit vers un point devant le miroir, le foyer. Le miroir convexe la réfléchit en l’écartant vers l’extérieur, et cette lumière semble venir d’un foyer situé derrière le miroir."
        },
        {
          "q": "Pourquoi votre visage paraît-il renversé dans le creux d’une cuillère ?",
          "a": "Le côté creux est un miroir concave dont le foyer n’est qu’à quelques centimètres, et votre visage est beaucoup plus loin que le foyer. Après réflexion, la lumière du haut et celle du bas de votre visage se concentrent à des places échangées et forment une image réelle renversée."
        },
        {
          "q": "Où faut-il placer son visage pour le voir agrandi dans un miroir grossissant ?",
          "a": "Plus près que le foyer du miroir concave. On voit alors une image virtuelle droite et agrandie. Au-delà du foyer, le visage grossit jusqu’à devenir flou ; au-delà du double de la distance focale, il apparaît renversé."
        },
        {
          "q": "Pourquoi les miroirs de sécurité des virages sont-ils convexes ?",
          "a": "Parce qu’un miroir convexe montre une zone plus large qu’un miroir plan de même taille et que tout y reste droit, quelle que soit la distance. En contrepartie, les choses paraissent plus petites qu’en réalité et peuvent donc sembler plus éloignées qu’elles ne le sont."
        }
      ],
      "differs": [
        "Tous les miroirs du jeu, ordinaires ou semi-réfléchissants, sont plans. La courbure d’un miroir et la distance focale n’y existent pas.",
        "Dans le jeu, le faisceau est une simple ligne sans épaisseur, qui ne touche le miroir qu’en son centre. Un vrai miroir concave reçoit la lumière sur toute sa large surface et la réfléchit sous de nombreux angles différents vers un seul point.",
        "Quand plusieurs faisceaux atteignent un cristal dans le jeu, leurs couleurs se combinent, mais rien ne devient plus chaud ni plus lumineux. Le point où un vrai miroir concave concentre la lumière du soleil est assez lumineux et chaud pour allumer un feu.",
        "Cette page ne traite pas de la formule des miroirs, qui donne la position et la taille de l’image. De plus, ce qu’elle dit du foyer vaut pour la lumière qui arrive près du centre du miroir. Dans un miroir en forme de morceau de sphère, la lumière qui arrive près du bord passe un peu à côté du foyer."
      ]
    },
    'it': {
      "title": "Specchi concavi e convessi",
      "seoTitle": "Specchi concavi e convessi: perché in un cucchiaio il tuo viso è capovolto | PRISM",
      "subtitle": "Esperimento con un cucchiaio e uno specchio ingranditore · concetto di scienze",
      "desc": "Perché il tuo viso è capovolto nell’incavo di un cucchiaio ma dritto sul dorso? Basta un cucchiaio per scoprire la differenza tra specchi concavi e convessi, e perché si usano nelle torce, negli specchietti laterali delle auto e negli specchi di sicurezza delle curve. Spiegato in modo semplice.",
      "definition": "Uno specchio concavo ha la superficie riflettente incavata verso l’interno e riflette la luce che arriva in raggi paralleli riunendola in un punto, il fuoco; uno specchio convesso ha la superficie riflettente bombata verso l’esterno e riflette quella luce disperdendola. Per questo uno specchio concavo mostra ingrandito un oggetto vicino e capovolto uno lontano, mentre uno specchio convesso mostra le cose sempre dritte e più piccole del vero, ma inquadra una zona ampia.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado",
      "minutes": "20 minuti",
      "materials": "Un cucchiaio di metallo lucido (più è grande, meglio è; va bene anche un mestolo) e una matita con la gomma in cima. Per il secondo esperimento: uno specchio ingranditore (uno specchio da trucco con un lato che ingrandisce), un pezzo di carta bianca grande come un biglietto da visita, una finestra da cui non entri il sole diretto e un adulto.",
      "curriculum": "Nel programma della Corea del Sud, negli ultimi due anni della primaria si studiano gli strumenti che usano specchi e lenti, e nella scuola media la legge della riflessione e l’immagine in uno specchio piano. Il confronto dettagliato delle immagini negli specchi curvi si può leggere come approfondimento.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "Un cucchiaio è come due specchi attaccati schiena contro schiena. Il lato incavato, quello che contiene il cibo, funziona da specchio concavo, e il dorso bombato da specchio convesso."
        ],
        [
          "h3",
          "1. Guardarti il viso nei due lati di un cucchiaio"
        ],
        [
          "ol",
          [
            "Tieni il lato incavato del cucchiaio ad almeno 20 cm dal viso e guardaci dentro. Annota se il tuo viso è dritto o capovolto, e se è grande o piccolo.",
            "Gira il cucchiaio e guarda il dorso bombato. Annota come appare il tuo viso e quanta parte della stanza alle tue spalle si vede. Avvicina e allontana il cucchiaio e controlla se il viso resta dritto.",
            "Gira di nuovo il lato incavato verso di te. Questa volta avvicina la gomma della matita fino a sfiorare il fondo del cucchiaio. Tieni la matita inclinata, dal basso, in modo che si rifletta anche il suo fusto. Guarda il riflesso della gomma e allontana lentamente la matita. Quando la matita riflessa sembra arrivare dall’alto e non più dal basso, l’immagine si è capovolta. Trova più o meno il punto in cui succede."
          ]
        ],
        [
          "p",
          "Ecco che cosa succede di solito. Nel lato incavato il tuo viso è piccolo e capovolto; sul dorso è piccolo ma dritto, e non si capovolge per quanto tu allontani il cucchiaio. La gomma, vicinissima al lato incavato, appare dritta e ingrandita. Quando si allontana di qualche centimetro dal fondo del cucchiaio, si allarga fino a diventare una macchia sfocata e poi si capovolge. Un cucchiaio non è curvo in modo regolare, quindi l’immagine può anche sembrare allungata."
        ],
        [
          "h3",
          "2. Proiettare il panorama di una finestra con uno specchio ingranditore"
        ],
        [
          "ol",
          [
            "Di giorno, spegni le luci della stanza e scegli una finestra da cui non entri il sole diretto. Più è chiaro fuori e buio dentro, meglio riesce.",
            "Mettiti a qualche passo dalla finestra e rivolgi verso di essa il lato dello specchio che ingrandisce.",
            "Tieni il foglietto bianco tra lo specchio e la finestra, e gira leggermente lo specchio in modo che la luce riflessa arrivi sulla carta. Allontana e avvicina lentamente la carta allo specchio per trovare il punto in cui l’immagine è più nitida. A seconda dello specchio, si trova a qualche decina di centimetri, e può essere a più di 100 cm se lo specchio ingrandisce poco.",
            "Guarda se il panorama sulla carta è dritto o capovolto. Se lo specchio ha anche un lato piano, prova anche con quello."
          ]
        ],
        [
          "p",
          "Quando la carta è nel posto giusto, vi compare un piccolo panorama della finestra, capovolto. La carta è piccola, quindi può raccogliere solo una parte del panorama, e la cornice della finestra e il paesaggio lontano sono più nitidi in punti leggermente diversi. Con il lato piano la carta diventa solo un po’ più chiara e non si forma nessun panorama."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: uno specchio concavo, come quello ingranditore, può riunire la luce del sole in un punto e provocare un incendio o ustionare la pelle. Fai l’esperimento 2 con un adulto e solo a una finestra da cui non entri il sole diretto, e non puntare mai lo specchio verso il Sole né guardare il Sole nello specchio. Quando hai finito, copri lo specchio o mettilo dove il sole non arriva. Non guardare nemmeno nel cucchiaio in pieno sole. Non usare uno specchio rotto o crepato."
        ],
        [
          "h2",
          "Che cosa è successo?"
        ],
        [
          "p",
          "Uno specchio curvo segue la stessa <a href=\"/it/learn/reflection/\">legge della riflessione</a> di uno piano. Puoi immaginarlo come tanti minuscoli specchi piani uniti tra loro, ciascuno un po’ più inclinato del precedente. Poiché in ogni punto lo specchio è orientato in modo diverso, anche i raggi paralleli vengono riflessi in ogni punto in una direzione diversa."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-it.svg",
            "alt": "Figura: a sinistra, uno specchio concavo. Quattro raggi paralleli si riflettono sulla superficie incavata, si incontrano in un punto davanti allo specchio, il fuoco, e proseguono. A destra, uno specchio convesso. Quattro raggi paralleli si riflettono sulla superficie bombata e si disperdono verso l’esterno. Le linee tratteggiate che prolungano all’indietro questi raggi si incontrano in un punto dietro lo specchio, il fuoco.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "In uno specchio concavo, più la luce arriva vicino al bordo, più viene deviata verso l’interno, e così i raggi paralleli si riuniscono in un punto davanti allo specchio. Quel punto è il <strong>fuoco</strong>, e la sua distanza dallo specchio è la <strong>distanza focale</strong>. In uno specchio convesso, invece, la luce si apre verso l’esterno. Se prolunghi all’indietro questa luce, sembra uscire da un punto dietro lo specchio. Quel punto è il fuoco dello specchio convesso."
        ],
        [
          "h3",
          "Perché il tuo viso è capovolto nell’incavo di un cucchiaio?"
        ],
        [
          "p",
          "Il fuoco del lato incavato è a pochi centimetri dal fondo del cucchiaio, e il tuo viso è molto più lontano. La luce che parte dalla fronte si riflette sul cucchiaio e si riunisce in un punto appena davanti a esso, e quel punto è più in basso di quello in cui si riunisce la luce che parte dal mento. L’alto e il basso si sono scambiati di posto. Destra e sinistra si scambiano per lo stesso motivo. Un’immagine che si forma dove la luce si riunisce davvero si chiama <strong>immagine reale</strong>. Il panorama dell’esperimento 2 si è potuto formare sulla carta proprio perché è un’immagine reale."
        ],
        [
          "p",
          "Quando la gomma è più vicina del fuoco, la luce riflessa non riesce a riunirsi davanti allo specchio e continua ad aprirsi. Ai tuoi occhi quella luce sembra venire da una gomma più grande dietro lo specchio. Un’immagine così, in cui la luce non si incontra davvero, è un’<strong>immagine virtuale</strong>, e lo è anche <a href=\"/it/learn/plane-mirror/\">l’immagine in uno specchio piano</a>. Quando ti guardi il viso in uno specchio ingranditore, sei proprio così: più vicino del suo fuoco."
        ],
        [
          "h3",
          "Il confronto in breve"
        ],
        [
          "table",
          [
            [
              "Specchio",
              "Dove si trova l’oggetto",
              "L’immagine che forma"
            ],
            [
              "Concavo",
              "Più vicino del fuoco",
              "Dritta, più grande del vero"
            ],
            [
              "Concavo",
              "Tra 1 e 2 distanze focali",
              "Capovolta, più grande del vero"
            ],
            [
              "Concavo",
              "Oltre 2 distanze focali",
              "Capovolta, più piccola del vero"
            ],
            [
              "Convesso",
              "Ovunque davanti allo specchio",
              "Dritta, più piccola del vero"
            ]
          ]
        ],
        [
          "p",
          "Nel secondo caso della tabella l’immagine si forma più lontano dallo specchio rispetto all’oggetto. Perciò, se da lì guardi il tuo viso, non lo vedi capovolto: si allarga fino a diventare una macchia sfocata. Per vederlo capovolto devi allontanarti oltre 2 distanze focali."
        ],
        [
          "h3",
          "Perché in uno specchio convesso si vede così tanto?"
        ],
        [
          "p",
          "Uno specchio convesso manda nei tuoi occhi anche la luce che arriva da molto lontano di lato. Ci sta molto di più che in uno specchio piano della stessa grandezza, e perciò ogni cosa appare più piccola. Quando una cosa appare piccola, tendiamo a sentirla più lontana. Per questo, in alcuni paesi, gli specchietti laterali convessi delle auto portano un avviso: gli oggetti sono più vicini di quanto sembrino nello specchio."
        ],
        [
          "h3",
          "Una confusione comune"
        ],
        [
          "p",
          "Non è vero che uno specchio concavo fa sempre sembrare le cose più grandi. Un oggetto più vicino del fuoco appare grande e dritto, ma più lontano si capovolge, e ancora più lontano rimpicciolisce. È facile anche confondere gli specchi con le lenti. Tra gli specchi, a riunire i raggi paralleli è quello concavo; tra le <a href=\"/it/learn/lenses/\">lenti</a>, è quella convessa. Uno specchio riflette la luce, mentre una lente la lascia passare e la devia lungo il percorso."
        ],
        [
          "h2",
          "Dove li vedi"
        ],
        [
          "ul",
          [
            "<strong>Torce e alcuni fari delle auto</strong>: con la lampadina vicino al fuoco di uno specchio concavo, la luce che andava in tutte le direzioni esce in raggi quasi paralleli e arriva lontano. È il percorso della luce che si riunisce, fatto al contrario.",
            "<strong>Telescopi riflettori</strong>: un grande specchio concavo raccoglie la debole luce delle stelle.",
            "<strong>La fiamma olimpica</strong>: a Olimpia, in Grecia, uno specchio concavo riunisce la luce del sole per accendere la torcia.",
            "<strong>Antenne paraboliche</strong>: un piatto incavato riflette le onde radio, che non possiamo vedere, e le riunisce in un solo posto.",
            "<strong>Specchi di sicurezza nelle curve e nei negozi</strong>: sono convessi, quindi mostrano una zona ampia oltre la curva o in tutto il negozio."
          ]
        ],
        [
          "h2",
          "Una scena del gioco"
        ],
        [
          "p",
          "Nel puzzle di luce PRISM di A Driven tutti gli specchi sono piani. Uno specchio normale fa girare un raggio di 90 gradi, e uno <a href=\"/it/learn/beam-splitter/\">specchio semiriflettente</a> (divisore di fascio) lo divide in due: uno prosegue dritto e l’altro gira di 90 gradi. Non c’è nessun pezzo che sia uno specchio concavo o convesso."
        ],
        [
          "p",
          "Puoi comunque mandare la luce da più punti verso un unico posto. Girare diversi specchi piani, ciascuno dalla parte giusta, per portare la luce a un cristallo assomiglia un po’ all’idea di prima, in cui uno specchio concavo era fatto di tanti piccoli specchi uniti. Prova a girarli tu negli <a href=\"/it/daily/\">enigmi del giorno</a>."
        ]
      ],
      "check": [
        {
          "q": "Che cosa fanno gli specchi concavi e quelli convessi alla luce che arriva in raggi paralleli?",
          "a": "Lo specchio concavo la riflette verso un punto davanti allo specchio, il fuoco. Lo specchio convesso la riflette disperdendola verso l’esterno, e quella luce sembra uscire da un fuoco dietro lo specchio."
        },
        {
          "q": "Perché il tuo viso appare capovolto nel lato incavato di un cucchiaio?",
          "a": "Il lato incavato è uno specchio concavo con il fuoco a pochi centimetri, e il tuo viso è molto più lontano del fuoco. Dopo la riflessione, la luce della parte alta e quella della parte bassa del viso si riuniscono in posizioni scambiate e formano un’immagine reale capovolta."
        },
        {
          "q": "Dove deve stare il tuo viso per vederlo ingrandito in uno specchio ingranditore?",
          "a": "Più vicino del fuoco dello specchio concavo. Lì vedi un’immagine virtuale dritta e ingrandita. Oltre il fuoco, il viso si allarga fino a diventare una macchia sfocata; oltre il doppio della distanza focale, appare capovolto."
        },
        {
          "q": "Perché gli specchi di sicurezza nelle curve della strada sono convessi?",
          "a": "Perché uno specchio convesso mostra una zona più ampia di uno specchio piano della stessa grandezza e fa vedere tutto dritto, ovunque si trovi. In cambio, le cose appaiono più piccole del vero, quindi possono sembrare più lontane di quanto siano."
        }
      ],
      "differs": [
        "Tutti gli specchi del gioco, normali o semiriflettenti, sono piani. Non esistono valori come quanto è curvo uno specchio o qual è la sua distanza focale.",
        "Nel gioco un raggio è una sola linea senza spessore, quindi incontra lo specchio soltanto al centro. Un vero specchio concavo riceve la luce su tutta la sua ampia superficie e la riflette con tanti angoli diversi verso un solo punto.",
        "Quando più raggi raggiungono un cristallo nel gioco, i loro colori si combinano, ma niente diventa più caldo o più luminoso. Il punto in cui un vero specchio concavo riunisce la luce del sole è abbastanza luminoso e caldo da provocare un incendio.",
        "Questa pagina non tratta l’equazione degli specchi, che dà la posizione e le dimensioni dell’immagine. Inoltre, quello che dice sul fuoco vale per la luce che arriva vicino al centro dello specchio. In uno specchio a forma di pezzo di sfera, la luce che arriva vicino al bordo manca di poco il fuoco."
      ]
    },
    'pt-BR': {
      "title": "Espelhos côncavos e convexos",
      "seoTitle": "Espelhos côncavos e convexos: por que seu rosto fica de cabeça para baixo na colher | PRISM",
      "subtitle": "Experimento com uma colher e um espelho de aumento · conceito de ciências",
      "desc": "Por que seu rosto aparece de cabeça para baixo na parte funda de uma colher, mas direito nas costas dela? Com uma única colher, descubra a diferença entre espelhos côncavos e convexos e por que eles são usados em lanternas, nos retrovisores laterais dos carros e nos espelhos de segurança das curvas. Explicado de forma simples.",
      "definition": "Um espelho côncavo tem a superfície refletora curvada para dentro e reflete a luz que chega em raios paralelos de modo que ela se reúne num ponto, o foco; um espelho convexo tem a superfície refletora abaulada para fora e reflete essa luz de modo que ela se espalha. Por isso, um espelho côncavo mostra ampliado um objeto próximo e de cabeça para baixo um objeto distante, enquanto um espelho convexo mostra tudo sempre direito e menor do que na realidade, mas abrange uma área ampla.",
      "level": "Do fim dos anos iniciais aos anos finais do Ensino Fundamental",
      "minutes": "20 minutos",
      "materials": "Uma colher de metal brilhante (quanto maior, melhor; uma concha também serve) e um lápis com borracha na ponta. Para o segundo experimento: um espelho de aumento (um espelho de maquiagem com um lado que amplia), um pedaço de papel branco do tamanho de um cartão de visita, uma janela por onde não entre sol direto e um adulto.",
      "curriculum": "No currículo da Coreia do Sul, o 5º e o 6º ano tratam de aparelhos que usam espelhos e lentes, e do 7º ao 9º ano estudam-se a lei da reflexão e a imagem em um espelho plano. A comparação detalhada das imagens em espelhos curvos pode ser lida como aprofundamento.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "Uma colher é como dois espelhos colados um de costas para o outro. O lado fundo, onde vai a comida, funciona como um espelho côncavo, e as costas abauladas, como um espelho convexo."
        ],
        [
          "h3",
          "1. Ver seu rosto nos dois lados de uma colher"
        ],
        [
          "ol",
          [
            "Segure a colher com o lado fundo virado para você, a uns 20 cm ou mais do rosto, e olhe para ela. Anote se o seu rosto aparece direito ou de cabeça para baixo, e se aparece grande ou pequeno.",
            "Vire a colher e olhe as costas abauladas. Anote como seu rosto aparece e quanto dá para ver do cômodo atrás de você. Aproxime e afaste a colher e confira se o rosto continua direito.",
            "Vire de novo o lado fundo para você. Desta vez, aproxime a ponta do lápis com a borracha até quase encostar no fundo da colher. Segure o lápis inclinado, vindo de baixo, para que o corpo dele também apareça refletido. Observe o reflexo da borracha e afaste o lápis devagar. Quando o lápis refletido parecer vir de cima, e não de baixo, a imagem virou. Descubra mais ou menos onde isso acontece."
          ]
        ],
        [
          "p",
          "É isto que costuma acontecer. No lado fundo, seu rosto aparece pequeno e de cabeça para baixo; nas costas da colher, aparece pequeno, mas direito, e não vira por mais que você afaste a colher. A borracha, bem perto do lado fundo, aparece direita e ampliada. Quando ela se afasta alguns centímetros do fundo da colher, cresce até virar um borrão e depois aparece de cabeça para baixo. A curva de uma colher não é igual em toda parte, então a imagem também pode parecer esticada."
        ],
        [
          "h3",
          "2. Projetar a vista de uma janela com um espelho de aumento"
        ],
        [
          "ol",
          [
            "De dia, apague as luzes do cômodo e escolha uma janela por onde não entre sol direto. Quanto mais claro lá fora e mais escuro dentro, melhor funciona.",
            "Fique a alguns passos da janela e aponte para ela o lado do espelho que amplia.",
            "Segure o papel branco entre o espelho e a janela e gire um pouco o espelho para que a luz refletida chegue ao papel. Afaste e aproxime devagar o papel do espelho até achar o lugar em que a imagem fica mais nítida. Dependendo do espelho, isso acontece a algumas dezenas de centímetros, e pode ser a mais de 100 cm se o espelho ampliar pouco.",
            "Veja se a vista no papel está direita ou de cabeça para baixo. Se o espelho também tiver um lado plano, experimente com ele."
          ]
        ],
        [
          "p",
          "Com o papel no lugar certo, aparece nele uma pequena vista da janela, de cabeça para baixo. Como o papel é pequeno, talvez ele pegue só uma parte da vista, e a moldura da janela e a paisagem distante ficam mais nítidas em lugares um pouco diferentes. Com o lado plano, o papel só fica um pouco mais claro e nenhuma vista se forma."
        ],
        [
          "note",
          "<strong>Segurança</strong>: um espelho côncavo, como o espelho de aumento, pode reunir a luz do sol num ponto e provocar fogo ou queimar a pele. Faça o experimento 2 com um adulto e só numa janela por onde não entre sol direto, e nunca aponte o espelho para o Sol nem olhe para o Sol nele. Quando terminar, cubra o espelho ou guarde-o num lugar onde não bata sol. Também não olhe para a colher sob sol direto. Não use um espelho quebrado ou trincado."
        ],
        [
          "h2",
          "O que aconteceu?"
        ],
        [
          "p",
          "Um espelho curvo segue a mesma <a href=\"/pt-BR/learn/reflection/\">lei da reflexão</a> que um espelho plano. Você pode imaginá-lo como muitos espelhos planos minúsculos unidos, cada um deles um pouco mais inclinado que o anterior. Como em cada ponto o espelho está virado para um lado diferente, até os raios paralelos são refletidos numa direção diferente em cada ponto."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-pt-BR.svg",
            "alt": "Figura: à esquerda, um espelho côncavo. Quatro raios paralelos são refletidos na superfície funda, encontram-se num ponto na frente do espelho, o foco, e seguem adiante. À direita, um espelho convexo. Quatro raios paralelos são refletidos na superfície abaulada e se espalham para fora. As linhas tracejadas que prolongam esses raios para trás se encontram num ponto atrás do espelho, o foco.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Num espelho côncavo, quanto mais perto da borda a luz chega, mais ela é desviada para dentro, e assim os raios paralelos se reúnem num ponto na frente do espelho. Esse ponto é o <strong>foco</strong>, e a distância dele até o espelho é a <strong>distância focal</strong>. Num espelho convexo, ao contrário, a luz se abre para fora. Se você prolongar essa luz para trás, ela parece sair de um ponto atrás do espelho. Esse ponto é o foco do espelho convexo."
        ],
        [
          "h3",
          "Por que seu rosto fica de cabeça para baixo no lado fundo da colher?"
        ],
        [
          "p",
          "O foco do lado fundo está a apenas alguns centímetros do fundo da colher, e seu rosto está muito mais longe do que isso. A luz que sai da sua testa é refletida na colher e se reúne num ponto logo à frente dela, e esse ponto fica mais baixo do que aquele em que se reúne a luz que sai do seu queixo. O em cima e o embaixo trocaram de lugar. A esquerda e a direita trocam de lugar pelo mesmo motivo. Uma imagem formada onde a luz realmente se reúne se chama <strong>imagem real</strong>. A vista do experimento 2 pôde se formar no papel porque é uma imagem real."
        ],
        [
          "p",
          "Quando a borracha está mais perto do que o foco, a luz refletida não consegue se reunir na frente do espelho e sai se abrindo. Para os seus olhos, essa luz parece vir de uma borracha maior atrás do espelho. Uma imagem assim, em que a luz não se encontra de verdade, é uma <strong>imagem virtual</strong>, e <a href=\"/pt-BR/learn/plane-mirror/\">a imagem em um espelho plano</a> também é. Quando você olha o rosto num espelho de aumento, está exatamente assim: mais perto do que o foco dele."
        ],
        [
          "h3",
          "Comparando lado a lado"
        ],
        [
          "table",
          [
            [
              "Espelho",
              "Onde está o objeto",
              "A imagem que ele forma"
            ],
            [
              "Côncavo",
              "Mais perto do que o foco",
              "Direita, maior do que na realidade"
            ],
            [
              "Côncavo",
              "Entre 1 e 2 distâncias focais",
              "De cabeça para baixo, maior do que na realidade"
            ],
            [
              "Côncavo",
              "A mais de 2 distâncias focais",
              "De cabeça para baixo, menor do que na realidade"
            ],
            [
              "Convexo",
              "Em qualquer lugar na frente do espelho",
              "Direita, menor do que na realidade"
            ]
          ]
        ],
        [
          "p",
          "No segundo caso da tabela, a imagem se forma mais longe do espelho do que o objeto. Por isso, se você olhar o próprio rosto dali, ele não aparece de cabeça para baixo, mas cresce até virar um borrão. Para ver o rosto de cabeça para baixo, é preciso se afastar a mais de 2 distâncias focais."
        ],
        [
          "h3",
          "Por que um espelho convexo mostra tanta coisa?"
        ],
        [
          "p",
          "Um espelho convexo manda para os seus olhos até a luz que vem de longe, dos lados. Cabe nele muito mais do que num espelho plano do mesmo tamanho, e por isso cada coisa parece menor. Quando algo parece pequeno, costumamos sentir que está mais longe. É por isso que, em alguns países, os retrovisores laterais convexos trazem um aviso de que os objetos estão mais perto do que parecem no espelho."
        ],
        [
          "h3",
          "Uma confusão comum"
        ],
        [
          "p",
          "Não é verdade que um espelho côncavo sempre faz as coisas parecerem maiores. Um objeto mais perto do que o foco aparece grande e direito, mas, mais longe, ele fica de cabeça para baixo e, mais longe ainda, encolhe. Também é fácil confundir espelhos com lentes. Entre os espelhos, é o côncavo que reúne os raios paralelos; entre as <a href=\"/pt-BR/learn/lenses/\">lentes</a>, é a convexa. Um espelho reflete a luz, enquanto uma lente deixa a luz passar e a desvia no caminho."
        ],
        [
          "h2",
          "Onde vemos isso?"
        ],
        [
          "ul",
          [
            "<strong>Lanternas e alguns faróis de carro</strong>: com a lâmpada perto do foco de um espelho côncavo, a luz que ia para todos os lados sai em raios quase paralelos e chega longe. É o caminho de reunir a luz, percorrido ao contrário.",
            "<strong>Telescópios refletores</strong>: um grande espelho côncavo reúne a luz fraca das estrelas.",
            "<strong>A chama olímpica</strong>: em Olímpia, na Grécia, um espelho côncavo reúne a luz do sol para acender a tocha.",
            "<strong>Antenas parabólicas</strong>: um prato fundo reflete as ondas de rádio, que não conseguimos ver, e as reúne num só lugar.",
            "<strong>Espelhos de segurança em curvas e lojas</strong>: são convexos, por isso mostram uma área ampla depois da curva ou por toda a loja."
          ]
        ],
        [
          "h2",
          "Uma cena do jogo"
        ],
        [
          "p",
          "Todos os espelhos do quebra-cabeça de luz PRISM, da A Driven, são planos. Um espelho comum vira um feixe em 90 graus, e um <a href=\"/pt-BR/learn/beam-splitter/\">espelho semitransparente</a> (divisor de feixe) o divide em dois: um segue reto e o outro vira 90 graus. Não há nenhuma peça de espelho côncavo ou convexo."
        ],
        [
          "p",
          "Mesmo assim, dá para mandar luz de vários lugares para um só. Girar vários espelhos planos, cada um para o lado certo, para levar a luz até um cristal lembra um pouco a ideia lá de cima, em que um espelho côncavo era feito de muitos espelhos pequenos unidos. Experimente girá-los nos <a href=\"/pt-BR/daily/\">quebra-cabeças de luz do dia</a>."
        ]
      ],
      "check": [
        {
          "q": "O que os espelhos côncavos e os convexos fazem com a luz que chega em raios paralelos?",
          "a": "O espelho côncavo a reflete para um ponto na frente do espelho, o foco. O espelho convexo a reflete de modo que ela se espalha para fora, e essa luz parece sair de um foco atrás do espelho."
        },
        {
          "q": "Por que seu rosto aparece de cabeça para baixo no lado fundo de uma colher?",
          "a": "O lado fundo é um espelho côncavo cujo foco está a apenas alguns centímetros, e seu rosto está muito mais longe do que o foco. Depois de refletidas, a luz da parte de cima e a da parte de baixo do rosto se reúnem em posições trocadas e formam uma imagem real de cabeça para baixo."
        },
        {
          "q": "Onde seu rosto deve estar para aparecer ampliado num espelho de aumento?",
          "a": "Mais perto do que o foco do espelho côncavo. Ali você vê uma imagem virtual direita e ampliada. Depois do foco, o rosto cresce até virar um borrão; a mais do dobro da distância focal, ele aparece de cabeça para baixo."
        },
        {
          "q": "Por que os espelhos de segurança nas curvas das ruas e estradas são convexos?",
          "a": "Porque um espelho convexo mostra uma área mais ampla do que um espelho plano do mesmo tamanho e mantém tudo direito, onde quer que esteja. Em troca, as coisas parecem menores do que na realidade, então podem dar a impressão de estar mais longe do que estão."
        }
      ],
      "differs": [
        "Todos os espelhos do jogo, comuns ou semitransparentes, são planos. Não existe nada como o quanto um espelho é curvo ou qual é a sua distância focal.",
        "No jogo, um feixe é uma única linha sem espessura, então só atinge o espelho no centro. Um espelho côncavo de verdade recebe luz em toda a sua superfície larga e a reflete em muitos ângulos diferentes para um só ponto.",
        "Quando vários feixes chegam a um cristal no jogo, as cores se combinam, mas nada fica mais quente nem mais brilhante. O ponto onde um espelho côncavo de verdade reúne a luz do sol é brilhante e quente o bastante para provocar fogo.",
        "Esta página não trata da equação dos espelhos, que dá a posição e o tamanho da imagem. Além disso, o que ela diz sobre o foco vale para a luz que chega perto do centro do espelho. Num espelho com formato de pedaço de esfera, a luz que chega perto da borda passa um pouco fora do foco."
      ]
    },
    'id': {
      "title": "Cermin cekung dan cembung",
      "seoTitle": "Cermin cekung dan cembung: mengapa wajah terbalik di sendok | PRISM",
      "subtitle": "Percobaan sendok dan cermin pembesar · konsep pelajaran sains",
      "desc": "Mengapa wajahmu terbalik di bagian dalam sendok, tetapi tegak di bagian belakangnya? Dengan satu sendok saja, kita mempelajari perbedaan cermin cekung dan cermin cembung, serta alasan keduanya dipakai pada senter, spion mobil, dan cermin tikungan. Dijelaskan dengan mudah untuk usia 10 sampai 14 tahun.",
      "definition": "Cermin cekung memiliki permukaan pantul yang melengkung ke dalam dan memantulkan cahaya sejajar sehingga berkumpul di satu titik (titik fokus), sedangkan cermin cembung memiliki permukaan pantul yang menggembung ke luar dan memantulkan cahaya sejajar sehingga menyebar. Karena itu, cermin cekung memperlihatkan benda yang dekat tampak lebih besar dan benda yang jauh tampak terbalik, sedangkan cermin cembung selalu memperlihatkan benda tegak dan lebih kecil daripada aslinya, tetapi dengan pandangan yang luas.",
      "level": "SD kelas atas sampai SMP",
      "minutes": "20 menit",
      "materials": "1 sendok logam yang mengilap (makin besar makin baik; sendok sayur juga bisa) dan 1 pensil yang ujungnya berpenghapus. Untuk percobaan kedua: 1 cermin pembesar (cermin rias yang salah satu sisinya memperbesar), selembar kertas putih seukuran kartu nama, jendela yang tidak terkena sinar matahari langsung, dan 1 orang dewasa.",
      "curriculum": "Dalam kurikulum Korea, siswa kelas 5 dan 6 mempelajari alat yang memakai cermin dan lensa, lalu di SMP mereka mempelajari hukum pemantulan dan bayangan pada cermin datar. Bagian yang membandingkan bayangan pada cermin lengkung secara terperinci bisa dibaca sebagai pengayaan.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Sendok itu seperti dua cermin yang ditempelkan saling membelakangi. Bagian dalam yang melengkung, tempat makanan, bekerja sebagai cermin cekung, dan bagian belakang yang menggembung bekerja sebagai cermin cembung."
        ],
        [
          "h3",
          "1. Melihat wajah di kedua sisi sendok"
        ],
        [
          "ol",
          [
            "Pegang sendok dengan bagian dalamnya menghadap wajahmu, sejauh sekitar 20 cm atau lebih, lalu lihat ke dalamnya. Catat apakah wajahmu tegak atau terbalik, dan besar atau kecil.",
            "Balikkan sendok dan lihat bagian belakangnya yang menggembung. Catat seperti apa wajahmu dan seberapa banyak bagian ruangan di belakangmu yang terlihat. Dekatkan dan jauhkan sendok, lalu periksa apakah wajahmu tetap tegak.",
            "Hadapkan lagi bagian dalam sendok ke arahmu. Kali ini, dekatkan ujung penghapus pensil sampai hampir menyentuh dasar sendok. Pegang pensil miring dari bawah supaya batangnya juga ikut terpantul. Sambil memperhatikan pantulan penghapus, jauhkan pensil pelan-pelan. Kalau batang pensil di pantulan tampak datang dari atas, bukan dari bawah, berarti gambarnya sudah terbalik. Cari kira-kira di mana hal itu terjadi."
          ]
        ],
        [
          "p",
          "Biasanya hasilnya seperti ini. Di bagian dalam sendok, wajahmu kecil dan terbalik; di bagian belakang, wajahmu kecil tetapi tegak, dan tidak menjadi terbalik sejauh apa pun sendok digeser. Penghapus yang didekatkan ke bagian dalam tampak tegak dan besar. Saat dijauhkan beberapa sentimeter dari dasar sendok, gambarnya membesar sampai kabur, lalu menjadi terbalik. Lengkungan sendok tidak merata, jadi gambarnya bisa juga tampak memanjang."
        ],
        [
          "h3",
          "2. Menangkap pemandangan luar jendela dengan cermin pembesar"
        ],
        [
          "ol",
          [
            "Pada siang hari, matikan lampu ruangan dan pilih jendela yang tidak terkena sinar matahari langsung. Makin terang di luar dan makin gelap di dalam, makin baik hasilnya.",
            "Berdirilah beberapa langkah dari jendela dan arahkan sisi pembesar cermin ke jendela.",
            "Pegang kertas putih di antara cermin dan jendela, lalu putar cermin sedikit agar cahaya pantulnya jatuh di kertas. Jauhkan dan dekatkan kertas dari cermin pelan-pelan untuk mencari posisi yang paling jelas. Jaraknya puluhan sentimeter, tergantung cerminnya, dan bisa lebih dari satu meter untuk cermin yang hanya sedikit memperbesar.",
            "Lihat apakah pemandangan di kertas tegak atau terbalik. Kalau cerminmu juga punya sisi datar, coba juga dengan sisi itu."
          ]
        ],
        [
          "p",
          "Kalau posisi kertasnya tepat, pemandangan luar jendela muncul di kertas dalam ukuran kecil dan terbalik. Karena kertasnya kecil, mungkin hanya sebagian pemandangan yang tertangkap, dan bingkai jendela serta pemandangan yang jauh paling jelas di posisi yang sedikit berbeda. Sisi datar hanya membuat kertas sedikit lebih terang, dan tidak ada pemandangan yang terbentuk."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: cermin cekung, seperti cermin pembesar, bisa mengumpulkan cahaya matahari di satu titik sehingga menimbulkan api atau melukai kulit. Lakukan percobaan 2 bersama orang dewasa dan hanya di jendela yang tidak terkena sinar matahari langsung. Jangan pernah mengarahkan cermin ke Matahari atau melihat Matahari di dalamnya. Setelah selesai, tutup cermin atau simpan di tempat yang tidak terkena sinar matahari. Jangan pula melihat ke dalam sendok di bawah sinar matahari langsung. Jangan memakai cermin yang pecah atau retak."
        ],
        [
          "h2",
          "Apa yang terjadi?"
        ],
        [
          "p",
          "Cermin lengkung juga mengikuti <a href=\"/id/learn/reflection/\">hukum pemantulan</a>, sama seperti cermin datar. Bayangkan cermin lengkung sebagai banyak cermin datar kecil yang disambung, masing-masing sedikit lebih miring daripada yang sebelumnya. Karena arah hadap cermin berbeda di setiap titik, cahaya yang datang sejajar pun dipantulkan ke arah yang berbeda di setiap titik."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-id.svg",
            "alt": "Gambar: Di sebelah kiri ada cermin cekung. Empat sinar sejajar dipantulkan oleh permukaan yang melengkung ke dalam, bertemu di satu titik di depan cermin, yaitu titik fokus, lalu terus merambat. Di sebelah kanan ada cermin cembung. Empat sinar sejajar dipantulkan oleh permukaan yang menggembung dan menyebar ke luar. Garis putus-putus yang memperpanjang sinar yang menyebar itu ke belakang cermin bertemu di satu titik di sana, yaitu titik fokus.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Pada cermin cekung, cahaya yang mengenai bagian lebih dekat ke tepi dibelokkan lebih banyak ke dalam, sehingga cahaya sejajar berkumpul di satu titik di depan cermin. Titik itu adalah <strong>titik fokus</strong>, dan jaraknya dari cermin disebut <strong>jarak fokus</strong>. Pada cermin cembung, cahaya justru menyebar ke luar. Jika cahaya yang menyebar itu diperpanjang ke belakang, cahaya tampak seperti datang dari satu titik di belakang cermin. Titik itulah titik fokus cermin cembung."
        ],
        [
          "h3",
          "Mengapa wajah terbalik di bagian dalam sendok?"
        ],
        [
          "p",
          "Titik fokus bagian dalam sendok hanya beberapa sentimeter di depan dasarnya, sedangkan wajahmu berada jauh di luar jarak itu. Cahaya dari dahimu dipantulkan sendok dan berkumpul di satu titik tepat di depannya, dan titik itu lebih rendah daripada titik berkumpulnya cahaya dari dagumu. Atas dan bawah pun bertukar tempat. Kiri dan kanan bertukar tempat karena alasan yang sama. Bayangan yang terbentuk di tempat cahaya benar-benar berkumpul disebut <strong>bayangan nyata</strong>. Pemandangan pada percobaan 2 bisa terbentuk di kertas karena merupakan bayangan nyata."
        ],
        [
          "p",
          "Kalau penghapus lebih dekat daripada titik fokus, cahaya pantulnya tidak bisa berkumpul di depan cermin dan tetap menyebar. Bagi mata kita, cahaya itu seolah-olah datang dari penghapus yang lebih besar di belakang cermin. Bayangan seperti ini, yang cahayanya tidak benar-benar bertemu, disebut <strong>bayangan maya</strong>, begitu pula <a href=\"/id/learn/plane-mirror/\">bayangan pada cermin datar</a>. Saat bercermin di cermin pembesar, wajahmu juga berada lebih dekat daripada titik fokusnya."
        ],
        [
          "h3",
          "Perbandingan singkat"
        ],
        [
          "table",
          [
            [
              "Cermin",
              "Letak benda",
              "Bayangan yang terbentuk"
            ],
            [
              "Cekung",
              "Lebih dekat daripada titik fokus",
              "Tegak, lebih besar daripada aslinya"
            ],
            [
              "Cekung",
              "Antara 1 dan 2 kali jarak fokus",
              "Terbalik, lebih besar daripada aslinya"
            ],
            [
              "Cekung",
              "Lebih jauh dari 2 kali jarak fokus",
              "Terbalik, lebih kecil daripada aslinya"
            ],
            [
              "Cembung",
              "Di mana saja di depan cermin",
              "Tegak, lebih kecil daripada aslinya"
            ]
          ]
        ],
        [
          "p",
          "Pada baris kedua, bayangan terbentuk lebih jauh dari cermin daripada bendanya. Jadi, kalau kamu melihat wajahmu sendiri dari posisi itu, wajahmu tidak tampak terbalik, melainkan membesar dan kabur. Untuk melihat wajahmu terbalik, kamu harus mundur sampai lebih jauh dari 2 kali jarak fokus."
        ],
        [
          "h3",
          "Mengapa cermin cembung memperlihatkan daerah yang luas?"
        ],
        [
          "p",
          "Cermin cembung mengirim ke mata kita bahkan cahaya yang datang dari jauh di samping. Daerah yang masuk ke dalamnya jauh lebih luas daripada pada cermin datar berukuran sama, sehingga setiap benda tampak lebih kecil. Kalau sesuatu tampak kecil, kita cenderung merasa benda itu lebih jauh. Itulah sebabnya pada spion samping mobil yang cembung bisa ada peringatan bahwa benda sebenarnya lebih dekat daripada yang terlihat di cermin."
        ],
        [
          "h3",
          "Salah kaprah yang umum"
        ],
        [
          "p",
          "Tidak benar bahwa cermin cekung selalu membuat benda tampak lebih besar. Benda yang lebih dekat daripada titik fokus memang tampak besar dan tegak, tetapi kalau dijauhkan, bayangannya terbalik, dan kalau lebih jauh lagi, bayangannya mengecil. Cermin juga mudah tertukar dengan lensa. Pada cermin, yang mengumpulkan cahaya sejajar adalah yang cekung; pada <a href=\"/id/learn/lenses/\">lensa</a>, yang cembung. Sebabnya, cermin memantulkan cahaya, sedangkan lensa meneruskan cahaya sambil membelokkannya."
        ],
        [
          "h2",
          "Di mana kita melihatnya?"
        ],
        [
          "ul",
          [
            "<strong>Senter dan sebagian lampu depan mobil</strong>: kalau bohlam diletakkan di dekat titik fokus cermin cekung, cahaya yang tadinya menyebar ke segala arah keluar hampir sejajar dan mencapai tempat yang jauh. Ini seperti jalur pengumpulan cahaya yang dijalankan terbalik.",
            "<strong>Teleskop pemantul</strong>: cermin cekung besar mengumpulkan cahaya bintang yang redup.",
            "<strong>Api Olimpiade</strong>: di Olympia, Yunani, cermin cekung mengumpulkan cahaya matahari untuk menyalakan obor.",
            "<strong>Antena parabola</strong>: piringan cekung memantulkan gelombang radio yang tidak terlihat oleh mata dan mengumpulkannya di satu tempat.",
            "<strong>Cermin tikungan dan cermin pengawas di toko</strong>: cermin ini cembung, sehingga memperlihatkan daerah yang luas di balik tikungan atau di seluruh toko."
          ]
        ],
        [
          "h2",
          "Adegan dalam game"
        ],
        [
          "p",
          "Semua cermin dalam PRISM, puzzle cahaya dari A Driven, adalah cermin datar. Cermin biasa membelokkan berkas cahaya 90 derajat, sedangkan <a href=\"/id/learn/beam-splitter/\">cermin setengah tembus</a> (pemecah berkas) membaginya menjadi satu berkas yang terus lurus dan satu berkas yang berbelok 90 derajat. Tidak ada kepingan cermin cekung atau cembung."
        ],
        [
          "p",
          "Meski begitu, kamu tetap bisa mengirim cahaya dari beberapa tempat ke satu tempat. Memutar beberapa cermin datar ke arah yang tepat untuk membawa cahaya ke kristal agak mirip dengan gambaran di atas, yaitu cermin cekung sebagai banyak cermin kecil yang disambung. Coba putar sendiri di <a href=\"/id/daily/\">puzzle cahaya hari ini</a>."
        ]
      ],
      "check": [
        {
          "q": "Apa yang dilakukan cermin cekung dan cermin cembung terhadap cahaya sejajar?",
          "a": "Cermin cekung memantulkannya ke satu titik di depan cermin, yaitu titik fokus. Cermin cembung memantulkannya sehingga menyebar ke luar, dan cahaya yang menyebar itu tampak seperti datang dari titik fokus di belakang cermin."
        },
        {
          "q": "Mengapa wajahmu tampak terbalik di bagian dalam sendok?",
          "a": "Bagian dalam sendok adalah cermin cekung yang titik fokusnya hanya beberapa sentimeter di depannya, dan wajahmu berada jauh di luar titik fokus itu. Setelah dipantulkan, cahaya dari bagian atas dan bawah wajahmu berkumpul di tempat yang saling bertukar dan membentuk bayangan nyata yang terbalik."
        },
        {
          "q": "Di mana wajahmu harus berada agar tampak besar di cermin pembesar?",
          "a": "Lebih dekat daripada titik fokus cermin cekung itu. Di sana kamu melihat bayangan maya yang tegak dan diperbesar. Kalau melewati titik fokus, wajahmu membesar dan kabur; kalau lebih jauh dari dua kali jarak fokus, wajahmu tampak terbalik."
        },
        {
          "q": "Mengapa cermin tikungan di jalan berbentuk cembung?",
          "a": "Cermin cembung memperlihatkan daerah yang lebih luas daripada cermin datar berukuran sama, dan semua benda tampak tegak di mana pun letaknya. Sebaliknya, benda tampak lebih kecil daripada aslinya, sehingga bisa terasa lebih jauh daripada yang sebenarnya."
        }
      ],
      "differs": [
        "Semua cermin dalam game, baik cermin biasa maupun cermin setengah tembus, adalah cermin datar. Tidak ada ukuran seberapa lengkung cermin itu atau berapa jarak fokusnya.",
        "Berkas cahaya dalam game adalah satu garis tanpa lebar, jadi hanya mengenai bagian tengah cermin. Cermin cekung sungguhan menerima cahaya di seluruh permukaannya yang lebar dan memantulkannya dengan sudut yang berbeda-beda ke satu titik.",
        "Kalau beberapa berkas cahaya sampai di satu kristal dalam game, warnanya bergabung, tetapi tidak ada yang menjadi lebih panas atau lebih terang. Titik tempat cermin cekung sungguhan mengumpulkan cahaya matahari cukup terang dan panas untuk menimbulkan api.",
        "Halaman ini tidak membahas rumus cermin untuk menghitung letak dan ukuran bayangan. Penjelasan tentang titik fokus juga hanya untuk cahaya yang mengenai bagian dekat tengah cermin. Pada cermin yang berbentuk seperti bagian dari bola, cahaya yang mengenai bagian dekat tepi sedikit meleset dari titik fokus."
      ]
    },
    'de': {
      "title": "Hohlspiegel und Wölbspiegel",
      "seoTitle": "Hohlspiegel und Wölbspiegel: Warum steht dein Gesicht im Löffel auf dem Kopf? | PRISM",
      "subtitle": "Versuch mit Löffel und Vergrößerungsspiegel · Schulstoff Naturwissenschaften",
      "desc": "Warum steht dein Gesicht in der Innenseite eines Löffels auf dem Kopf, auf der Rückseite aber aufrecht? Ein einziger Löffel zeigt den Unterschied zwischen Hohlspiegel und Wölbspiegel und warum man sie in Taschenlampen, Außenspiegeln und Verkehrsspiegeln verwendet. Einfach erklärt für 10- bis 14-Jährige.",
      "definition": "Ein Hohlspiegel (Konkavspiegel) hat eine nach innen gewölbte spiegelnde Fläche und reflektiert paralleles Licht so, dass es sich in einem Punkt trifft, dem Brennpunkt; ein Wölbspiegel (Konvexspiegel) hat eine nach außen gewölbte spiegelnde Fläche und reflektiert paralleles Licht so, dass es auseinanderläuft. Deshalb zeigt ein Hohlspiegel nahe Gegenstände vergrößert und weit entfernte auf dem Kopf, während ein Wölbspiegel alles immer aufrecht und verkleinert zeigt, dafür aber einen großen Bereich erfasst.",
      "level": "Ab Ende der Grundschule bis Sekundarstufe I",
      "minutes": "20 Minuten",
      "materials": "Ein glänzender Metalllöffel (je größer, desto besser; eine Schöpfkelle geht auch) und ein Bleistift mit Radiergummi am Ende. Für den zweiten Versuch: ein Vergrößerungsspiegel (ein Kosmetikspiegel mit einer vergrößernden Seite), ein Stück weißes Papier in der Größe einer Visitenkarte, ein Fenster, durch das keine direkte Sonne scheint, und ein Erwachsener.",
      "curriculum": "Im koreanischen Lehrplan geht es in Klasse 5 und 6 um Geräte, die Spiegel und Linsen nutzen, und in der Mittelstufe um das Reflexionsgesetz und Bilder im ebenen Spiegel. Den genauen Vergleich der Bilder in gewölbten Spiegeln kannst du als Vertiefung lesen.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Ein Löffel ist wie zwei Spiegel, die Rücken an Rücken kleben. Die hohle Innenseite, in der das Essen liegt, wirkt als Hohlspiegel, die gewölbte Rückseite als Wölbspiegel."
        ],
        [
          "h3",
          "1. Dein Gesicht auf beiden Seiten des Löffels"
        ],
        [
          "ol",
          [
            "Halte den Löffel mit der hohlen Innenseite zu dir, mindestens etwa 20 cm von deinem Gesicht entfernt, und schau hinein. Schreib auf, ob dein Gesicht aufrecht ist oder auf dem Kopf steht und ob es groß oder klein ist.",
            "Dreh den Löffel um und schau auf die gewölbte Rückseite. Schreib auf, wie dein Gesicht aussieht und wie viel vom Raum hinter dir zu sehen ist. Bewege den Löffel näher heran und weiter weg und prüfe, ob dein Gesicht aufrecht bleibt.",
            "Dreh die hohle Innenseite wieder zu dir. Halte diesmal das Ende mit dem Radiergummi so nah heran, dass es den Boden der Löffelmulde fast berührt. Halte den Bleistift dabei schräg von unten, damit sich auch sein Schaft spiegelt. Beobachte das Spiegelbild des Radiergummis und zieh den Bleistift langsam weg. Wenn der gespiegelte Schaft nicht mehr von unten, sondern von oben zu kommen scheint, hat sich das Bild umgedreht. Finde heraus, wo ungefähr das passiert."
          ]
        ],
        [
          "p",
          "Meistens kommt das heraus: In der Innenseite ist dein Gesicht klein und steht auf dem Kopf. Auf der Rückseite ist es klein, aber aufrecht, und es dreht sich nicht um, egal wie weit du den Löffel bewegst. Der Radiergummi dicht an der Innenseite erscheint aufrecht und vergrößert. Entfernt er sich ein paar Zentimeter vom Boden der Mulde, wird sein Bild immer größer, verschwimmt und steht dann auf dem Kopf. Ein Löffel ist nicht gleichmäßig rund, deshalb kann das Bild auch in die Länge gezogen aussehen."
        ],
        [
          "h3",
          "2. Die Aussicht aus dem Fenster mit einem Vergrößerungsspiegel auffangen"
        ],
        [
          "ol",
          [
            "Schalte tagsüber das Licht im Zimmer aus und such ein Fenster, durch das keine direkte Sonne scheint. Je heller es draußen und je dunkler es drinnen ist, desto besser klappt es.",
            "Stell dich ein paar Schritte vom Fenster entfernt hin und richte die vergrößernde Seite des Spiegels darauf.",
            "Halte das weiße Papier zwischen Spiegel und Fenster und dreh den Spiegel ein wenig, sodass das reflektierte Licht auf das Papier fällt. Bewege das Papier langsam vom Spiegel weg und wieder heran, bis du die schärfste Stelle findest. Je nach Spiegel ist sie einige zehn Zentimeter entfernt, bei einem nur schwach vergrößernden Spiegel kann es auch mehr als ein Meter sein.",
            "Schau, ob die Aussicht auf dem Papier aufrecht ist oder auf dem Kopf steht. Wenn der Spiegel auch eine flache Seite hat, probiere es auch damit."
          ]
        ],
        [
          "p",
          "Ist das Papier an der richtigen Stelle, erscheint darauf klein und auf dem Kopf stehend die Aussicht aus dem Fenster. Weil das Papier klein ist, fängt es vielleicht nur einen Teil der Aussicht auf, und der Fensterrahmen und die weit entfernte Landschaft sind an etwas verschiedenen Stellen am schärfsten. Die flache Seite macht das Papier nur ein wenig heller, und es entsteht kein Bild."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Ein Hohlspiegel wie der Vergrößerungsspiegel kann Sonnenlicht in einem Punkt bündeln und so ein Feuer auslösen oder die Haut verbrennen. Mach Versuch 2 nur mit einem Erwachsenen und nur an einem Fenster ohne direkte Sonne. Richte den Spiegel niemals auf die Sonne und schau dir die Sonne niemals darin an. Decke den Spiegel danach ab oder leg ihn an einen Ort, an den kein Sonnenlicht kommt. Schau auch nicht in den Löffel, wenn die Sonne direkt darauf scheint. Benutze keinen zerbrochenen oder gesprungenen Spiegel."
        ],
        [
          "h2",
          "Was ist passiert?"
        ],
        [
          "p",
          "Ein gewölbter Spiegel folgt demselben <a href=\"/de/learn/reflection/\">Reflexionsgesetz</a> wie ein ebener. Du kannst ihn dir als viele winzige ebene Spiegel vorstellen, die aneinandergesetzt sind, jeder ein wenig stärker geneigt als der vorige. Weil der Spiegel an jeder Stelle in eine andere Richtung zeigt, wird auch paralleles Licht an jeder Stelle in eine andere Richtung reflektiert."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-de.svg",
            "alt": "Abbildung: Links ein Hohlspiegel. Vier parallele Strahlen werden an der nach innen gewölbten Fläche reflektiert, treffen sich in einem Punkt vor dem Spiegel, dem Brennpunkt, und laufen weiter. Rechts ein Wölbspiegel. Vier parallele Strahlen werden an der nach außen gewölbten Fläche reflektiert und laufen nach außen auseinander. Gestrichelte Linien, die die auseinanderlaufenden Strahlen hinter den Spiegel verlängern, treffen sich dort in einem Punkt, dem Brennpunkt.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Beim Hohlspiegel wird Licht umso stärker nach innen gelenkt, je näher am Rand es auftrifft. Deshalb trifft sich paralleles Licht in einem Punkt vor dem Spiegel. Dieser Punkt ist der <strong>Brennpunkt</strong>, und sein Abstand vom Spiegel ist die <strong>Brennweite</strong>. Beim Wölbspiegel läuft das Licht dagegen nach außen auseinander. Verlängert man es nach hinten, scheint es aus einem Punkt hinter dem Spiegel zu kommen. Dieser Punkt ist der Brennpunkt des Wölbspiegels."
        ],
        [
          "h3",
          "Warum steht dein Gesicht im Löffel auf dem Kopf?"
        ],
        [
          "p",
          "Der Brennpunkt der Innenseite liegt nur wenige Zentimeter vor dem Boden der Mulde, und dein Gesicht ist viel weiter weg. Licht von deiner Stirn wird am Löffel reflektiert und sammelt sich in einem Punkt dicht davor. Dieser Punkt liegt tiefer als der, in dem sich das Licht von deinem Kinn sammelt. Oben und unten haben also die Plätze getauscht. Links und rechts tauschen aus demselben Grund. Ein Bild, das dort entsteht, wo Licht wirklich zusammenkommt, heißt <strong>reelles Bild</strong>. Die Aussicht in Versuch 2 konnte auf dem Papier erscheinen, weil sie ein reelles Bild ist."
        ],
        [
          "p",
          "Ist der Radiergummi näher am Spiegel als der Brennpunkt, kann sich das reflektierte Licht vor dem Spiegel nicht treffen und läuft weiter auseinander. Für deine Augen scheint es von einem größeren Radiergummi hinter dem Spiegel zu kommen. Ein solches Bild, bei dem sich das Licht nicht wirklich trifft, ist ein <strong>virtuelles Bild</strong>, genau wie <a href=\"/de/learn/plane-mirror/\">das Bild im ebenen Spiegel</a>. Auch wenn du dein Gesicht in einem Vergrößerungsspiegel betrachtest, bist du näher am Spiegel als sein Brennpunkt."
        ],
        [
          "h3",
          "Alles im Vergleich"
        ],
        [
          "table",
          [
            [
              "Spiegel",
              "Wo der Gegenstand ist",
              "Welches Bild entsteht"
            ],
            [
              "Hohlspiegel",
              "Näher als der Brennpunkt",
              "Aufrecht, vergrößert"
            ],
            [
              "Hohlspiegel",
              "Zwischen einfacher und doppelter Brennweite",
              "Auf dem Kopf, vergrößert"
            ],
            [
              "Hohlspiegel",
              "Weiter weg als die doppelte Brennweite",
              "Auf dem Kopf, verkleinert"
            ],
            [
              "Wölbspiegel",
              "Irgendwo vor dem Spiegel",
              "Aufrecht, verkleinert"
            ]
          ]
        ],
        [
          "p",
          "In der zweiten Zeile entsteht das Bild weiter vom Spiegel entfernt als der Gegenstand. Wenn du von dort dein eigenes Gesicht anschaust, steht es deshalb nicht auf dem Kopf, sondern wird riesig und verschwimmt. Erst wenn du weiter als die doppelte Brennweite zurückgehst, siehst du dein Gesicht auf dem Kopf."
        ],
        [
          "h3",
          "Warum zeigt ein Wölbspiegel so viel?"
        ],
        [
          "p",
          "Ein Wölbspiegel lenkt sogar Licht in deine Augen, das von weit außen an der Seite kommt. Es passt viel mehr hinein als in einen ebenen Spiegel gleicher Größe, und deshalb sieht jedes einzelne Ding kleiner aus. Was klein aussieht, halten wir leicht für weiter entfernt. Deshalb steht auf gewölbten Außenspiegeln von Autos in manchen Ländern eine Warnung, dass die Dinge näher sind, als sie im Spiegel aussehen."
        ],
        [
          "h3",
          "Ein verbreitetes Missverständnis"
        ],
        [
          "p",
          "Es stimmt nicht, dass ein Hohlspiegel immer alles vergrößert. Ein Gegenstand, der näher ist als der Brennpunkt, erscheint groß und aufrecht. Weiter weg steht sein Bild auf dem Kopf, und noch weiter weg wird es klein. Außerdem verwechselt man Spiegel leicht mit Linsen. Bei den Spiegeln sammelt der nach innen gewölbte paralleles Licht, bei den <a href=\"/de/learn/lenses/\">Linsen</a> die nach außen gewölbte. Denn ein Spiegel wirft Licht zurück, während eine Linse es hindurchlässt und dabei ablenkt."
        ],
        [
          "h2",
          "Wo siehst du das?"
        ],
        [
          "ul",
          [
            "<strong>Taschenlampen und manche Autoscheinwerfer</strong>: Sitzt die Lampe nahe am Brennpunkt eines Hohlspiegels, verlässt das Licht, das vorher in alle Richtungen ging, den Spiegel fast parallel und reicht weit. Das ist der Weg beim Lichtsammeln, nur umgekehrt.",
            "<strong>Spiegelteleskope</strong>: Ein großer Hohlspiegel sammelt das schwache Licht der Sterne.",
            "<strong>Das olympische Feuer</strong>: In Olympia in Griechenland bündelt ein Hohlspiegel Sonnenlicht, um die Fackel zu entzünden.",
            "<strong>Satellitenschüsseln</strong>: Eine hohle Schüssel reflektiert Funkwellen, die wir nicht sehen können, und sammelt sie an einer Stelle.",
            "<strong>Verkehrsspiegel an Kurven und Spiegel in Geschäften</strong>: Das sind Wölbspiegel, deshalb zeigen sie einen großen Bereich hinter der Kurve oder im Laden."
          ]
        ],
        [
          "h2",
          "Eine Szene aus dem Spiel"
        ],
        [
          "p",
          "Im Lichtpuzzle PRISM von A Driven sind alle Spiegel eben. Ein gewöhnlicher Spiegel lenkt einen Lichtstrahl um 90 Grad um, und ein <a href=\"/de/learn/beam-splitter/\">halbdurchlässiger Spiegel</a> (Strahlteiler) teilt ihn in einen Strahl, der geradeaus weiterläuft, und einen, der um 90 Grad abbiegt. Hohlspiegel oder Wölbspiegel gibt es unter den Teilen nicht."
        ],
        [
          "p",
          "Trotzdem kannst du Licht von mehreren Stellen an einen Ort schicken. Wenn du mehrere ebene Spiegel jeweils richtig drehst, um Licht zu einem Kristall zu lenken, ähnelt das ein wenig der Vorstellung von oben, nach der ein Hohlspiegel aus vielen kleinen Spiegeln besteht. Dreh sie selbst im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a>."
        ]
      ],
      "check": [
        {
          "q": "Was machen Hohlspiegel und Wölbspiegel jeweils mit parallelem Licht?",
          "a": "Ein Hohlspiegel reflektiert es in einen Punkt vor dem Spiegel, den Brennpunkt. Ein Wölbspiegel reflektiert es so, dass es nach außen auseinanderläuft, und dieses Licht scheint aus einem Brennpunkt hinter dem Spiegel zu kommen."
        },
        {
          "q": "Warum steht dein Gesicht in der Innenseite eines Löffels auf dem Kopf?",
          "a": "Die Innenseite ist ein Hohlspiegel, dessen Brennpunkt nur wenige Zentimeter davor liegt, und dein Gesicht ist viel weiter weg als der Brennpunkt. Das Licht vom oberen und vom unteren Teil deines Gesichts sammelt sich nach der Reflexion an vertauschten Stellen und erzeugt ein reelles Bild, das auf dem Kopf steht."
        },
        {
          "q": "Wo muss dein Gesicht sein, damit es im Vergrößerungsspiegel groß erscheint?",
          "a": "Näher am Spiegel als der Brennpunkt des Hohlspiegels. Dort siehst du ein aufrechtes, vergrößertes virtuelles Bild. Gehst du über den Brennpunkt hinaus, wird dein Gesicht riesig und verschwimmt; gehst du über die doppelte Brennweite hinaus, steht es auf dem Kopf."
        },
        {
          "q": "Warum sind Verkehrsspiegel an Kurven nach außen gewölbt?",
          "a": "Ein Wölbspiegel zeigt einen größeren Bereich als ein ebener Spiegel gleicher Größe, und alles erscheint aufrecht, egal wo es ist. Dafür sehen die Dinge kleiner aus als in Wirklichkeit und können deshalb weiter weg wirken, als sie sind."
        }
      ],
      "differs": [
        "Alle Spiegel im Spiel, gewöhnliche wie halbdurchlässige, sind eben. Wie stark ein Spiegel gewölbt ist oder welche Brennweite er hat, kommt nicht vor.",
        "Ein Lichtstrahl im Spiel ist eine einzelne Linie ohne Breite und trifft einen Spiegel deshalb nur in der Mitte. Ein echter Hohlspiegel fängt Licht auf seiner ganzen breiten Fläche auf und reflektiert es unter vielen verschiedenen Winkeln in einen Punkt.",
        "Wenn im Spiel mehrere Lichtstrahlen einen Kristall erreichen, mischen sich ihre Farben, aber nichts wird heißer oder heller. Der Punkt, in dem ein echter Hohlspiegel Sonnenlicht bündelt, ist so hell und heiß, dass er ein Feuer auslösen kann.",
        "Diese Seite behandelt nicht die Spiegelgleichung, mit der man Ort und Größe des Bildes berechnet. Was hier über den Brennpunkt steht, gilt außerdem für Licht, das nahe der Mitte des Spiegels auftrifft. Bei einem Spiegel, der wie ein Teil einer Kugel geformt ist, geht Licht, das nahe am Rand auftrifft, etwas am Brennpunkt vorbei."
      ]
    },
    'vi': {
      "title": "Gương cầu lõm và gương cầu lồi",
      "seoTitle": "Gương cầu lõm và gương cầu lồi: vì sao mặt bạn lộn ngược trong chiếc thìa | PRISM",
      "subtitle": "Thí nghiệm với thìa và gương phóng đại · khái niệm trong môn học",
      "desc": "Vì sao khuôn mặt bạn lộn ngược trong lòng thìa nhưng lại đúng chiều ở mặt lưng thìa? Chỉ với một chiếc thìa, hãy tìm hiểu gương cầu lõm và gương cầu lồi khác nhau thế nào, và vì sao chúng được dùng trong đèn pin, gương bên của ô tô và gương ở khúc cua. Giải thích dễ hiểu cho bạn từ 10 đến 14 tuổi.",
      "definition": "Gương cầu lõm có mặt phản xạ lõm vào trong và phản xạ chùm sáng song song về một điểm, gọi là tiêu điểm; gương cầu lồi có mặt phản xạ lồi ra ngoài và phản xạ chùm sáng song song thành chùm tỏa ra. Vì vậy, gương cầu lõm cho thấy vật ở gần to hơn và vật ở xa bị lộn ngược, còn gương cầu lồi luôn cho thấy mọi vật đúng chiều và nhỏ hơn thật, nhưng bao quát được một vùng rộng.",
      "level": "Từ các lớp cuối tiểu học đến THCS",
      "minutes": "20 phút",
      "materials": "Một chiếc thìa kim loại sáng bóng (càng to càng tốt; dùng muôi múc canh cũng được) và một cây bút chì có gắn tẩy. Cho thí nghiệm thứ hai: một chiếc gương phóng đại (gương trang điểm có một mặt phóng to), một mảnh giấy trắng cỡ tấm danh thiếp, một cửa sổ không có nắng chiếu thẳng vào và một người lớn.",
      "curriculum": "Trong chương trình của Hàn Quốc, lớp 5 và lớp 6 học về các dụng cụ dùng gương và thấu kính, còn THCS học định luật phản xạ và ảnh tạo bởi gương phẳng. Phần so sánh chi tiết ảnh trong các gương cong có thể đọc như nội dung mở rộng.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Một chiếc thìa giống như hai chiếc gương dán lưng vào nhau. Lòng thìa, chỗ đựng thức ăn, đóng vai trò gương cầu lõm, còn mặt lưng phồng ra đóng vai trò gương cầu lồi."
        ],
        [
          "h3",
          "1. Soi mặt vào hai phía của chiếc thìa"
        ],
        [
          "ol",
          [
            "Cầm thìa cách mặt khoảng 20 cm trở lên, quay lòng thìa về phía bạn rồi nhìn vào. Ghi lại xem khuôn mặt đúng chiều hay lộn ngược, to hay nhỏ.",
            "Lật thìa lại và nhìn vào mặt lưng phồng ra. Ghi lại khuôn mặt trông thế nào và thấy được bao nhiêu phần căn phòng phía sau bạn. Đưa thìa lại gần rồi ra xa và kiểm tra xem khuôn mặt có luôn đúng chiều không.",
            "Quay lòng thìa về phía bạn lần nữa. Lần này, đưa đầu tẩy của bút chì lại thật gần, gần như chạm vào đáy lòng thìa. Cầm bút chì chếch từ dưới lên để thân bút cũng hiện trong thìa. Vừa nhìn hình cục tẩy trong thìa vừa từ từ kéo bút chì ra xa. Khi thân bút trong thìa trông như đi từ trên xuống chứ không phải từ dưới lên, hình đã bị lộn ngược. Tìm xem điều đó xảy ra ở khoảng nào."
          ]
        ],
        [
          "p",
          "Kết quả thường như sau. Trong lòng thìa, khuôn mặt nhỏ và lộn ngược; ở mặt lưng, khuôn mặt nhỏ nhưng đúng chiều, và dù đưa ra xa đến đâu cũng không bị lộn ngược. Cục tẩy đặt sát lòng thìa trông đúng chiều và to ra. Khi nó rời đáy thìa vài xentimét, hình phình to và nhòe đi, rồi lộn ngược. Thìa không cong đều nên hình cũng có thể trông bị kéo dài."
        ],
        [
          "h3",
          "2. Hứng cảnh ngoài cửa sổ bằng gương phóng đại"
        ],
        [
          "ol",
          [
            "Vào ban ngày, tắt đèn trong phòng và chọn một cửa sổ không có nắng chiếu thẳng vào. Bên ngoài càng sáng và trong phòng càng tối thì càng dễ thành công.",
            "Đứng cách cửa sổ vài bước và hướng mặt phóng đại của gương về phía cửa sổ.",
            "Cầm mảnh giấy trắng ở giữa gương và cửa sổ, rồi xoay gương một chút để ánh sáng phản xạ rơi vào giấy. Từ từ đưa giấy ra xa rồi lại gần gương để tìm chỗ hình rõ nét nhất. Tùy từng chiếc gương, chỗ đó cách gương khoảng vài chục xentimét, và có thể hơn một mét nếu gương chỉ phóng đại ít.",
            "Xem cảnh trên giấy đúng chiều hay lộn ngược. Nếu gương có cả mặt phẳng, hãy thử với mặt đó nữa."
          ]
        ],
        [
          "p",
          "Khi giấy ở đúng chỗ, cảnh ngoài cửa sổ hiện lên trên giấy, nhỏ và lộn ngược. Vì mảnh giấy nhỏ nên có thể chỉ hứng được một phần cảnh, và khung cửa sổ với cảnh ở xa rõ nét nhất ở hai vị trí hơi khác nhau. Mặt phẳng của gương chỉ làm tờ giấy sáng hơn một chút, không có cảnh nào hiện ra."
        ],
        [
          "note",
          "<strong>An toàn</strong>: gương cầu lõm, như gương phóng đại, có thể gom ánh sáng Mặt Trời về một điểm, gây cháy hoặc làm bỏng da. Chỉ làm thí nghiệm 2 cùng một người lớn và ở cửa sổ không có nắng chiếu thẳng vào. Không bao giờ hướng gương về phía Mặt Trời hay nhìn Mặt Trời trong gương. Làm xong, hãy che gương lại hoặc cất ở nơi nắng không chiếu tới. Cũng đừng nhìn vào thìa khi có nắng chiếu thẳng. Không dùng gương bị vỡ hoặc nứt."
        ],
        [
          "h2",
          "Điều gì đã xảy ra?"
        ],
        [
          "p",
          "Gương cong cũng tuân theo <a href=\"/vi/learn/reflection/\">định luật phản xạ</a> giống như gương phẳng. Bạn có thể hình dung nó là rất nhiều gương phẳng tí hon ghép lại, mỗi chiếc nghiêng hơn chiếc trước một chút. Vì ở mỗi chỗ gương quay về một hướng khác nhau, nên ngay cả ánh sáng song song cũng bị phản xạ theo hướng khác nhau ở mỗi chỗ."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-vi.svg",
            "alt": "Hình vẽ: Bên trái là gương cầu lõm. Bốn tia sáng song song phản xạ trên mặt lõm, gặp nhau tại một điểm phía trước gương, gọi là tiêu điểm, rồi đi tiếp. Bên phải là gương cầu lồi. Bốn tia sáng song song phản xạ trên mặt lồi và tỏa ra ngoài. Các đường nét đứt kéo dài ngược những tia tỏa ra về phía sau gương gặp nhau tại một điểm ở đó, chính là tiêu điểm.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Với gương cầu lõm, ánh sáng đập vào càng gần rìa thì càng bị hắt mạnh vào trong, nên ánh sáng song song gặp nhau tại một điểm phía trước gương. Điểm đó là <strong>tiêu điểm</strong>, và khoảng cách từ gương đến tiêu điểm là <strong>tiêu cự</strong>. Với gương cầu lồi thì ngược lại, ánh sáng tỏa ra ngoài. Nếu kéo dài ngược ánh sáng tỏa ra, có vẻ như nó xuất phát từ một điểm phía sau gương. Điểm đó là tiêu điểm của gương cầu lồi."
        ],
        [
          "h3",
          "Vì sao khuôn mặt lộn ngược trong lòng thìa?"
        ],
        [
          "p",
          "Tiêu điểm của lòng thìa chỉ cách đáy thìa vài xentimét về phía trước, còn khuôn mặt bạn ở xa hơn thế nhiều. Ánh sáng từ trán phản xạ trên thìa và hội tụ tại một điểm ngay trước thìa, và điểm này nằm thấp hơn điểm hội tụ của ánh sáng từ cằm. Trên và dưới đã đổi chỗ cho nhau. Trái và phải cũng đổi chỗ vì lý do đó. Ảnh được tạo ra ở nơi ánh sáng thật sự gặp nhau gọi là <strong>ảnh thật</strong>. Cảnh trong thí nghiệm 2 hiện được trên giấy vì nó là ảnh thật."
        ],
        [
          "p",
          "Khi cục tẩy ở gần gương hơn tiêu điểm, ánh sáng phản xạ không thể gặp nhau phía trước gương mà vẫn tiếp tục tỏa ra. Với mắt bạn, ánh sáng đó có vẻ đến từ một cục tẩy to hơn ở phía sau gương. Ảnh như vậy, khi ánh sáng không thật sự gặp nhau, là <strong>ảnh ảo</strong>, và <a href=\"/vi/learn/plane-mirror/\">ảnh tạo bởi gương phẳng</a> cũng là ảnh ảo. Khi soi mặt bằng gương phóng đại, bạn cũng đang ở gần gương hơn tiêu điểm của nó như thế."
        ],
        [
          "h3",
          "So sánh nhanh"
        ],
        [
          "table",
          [
            [
              "Gương",
              "Vị trí của vật",
              "Ảnh được tạo ra"
            ],
            [
              "Gương cầu lõm",
              "Gần hơn tiêu điểm",
              "Đúng chiều, to hơn thật"
            ],
            [
              "Gương cầu lõm",
              "Cách gương từ 1 đến 2 lần tiêu cự",
              "Lộn ngược, to hơn thật"
            ],
            [
              "Gương cầu lõm",
              "Xa hơn 2 lần tiêu cự",
              "Lộn ngược, nhỏ hơn thật"
            ],
            [
              "Gương cầu lồi",
              "Bất kì đâu trước gương",
              "Đúng chiều, nhỏ hơn thật"
            ]
          ]
        ],
        [
          "p",
          "Ở hàng thứ hai, ảnh hiện ra xa gương hơn vật. Vì vậy, nếu bạn soi mặt mình từ vị trí đó, khuôn mặt không lộn ngược mà phình to và nhòe đi. Bạn phải lùi ra xa hơn 2 lần tiêu cự mới thấy khuôn mặt mình lộn ngược."
        ],
        [
          "h3",
          "Vì sao gương cầu lồi cho thấy một vùng rộng?"
        ],
        [
          "p",
          "Gương cầu lồi đưa vào mắt bạn cả ánh sáng đến từ tít phía bên cạnh. So với gương phẳng cùng kích thước, nó thu được một vùng rộng hơn nhiều, nên từng vật trông nhỏ hơn. Khi một vật trông nhỏ, ta dễ có cảm giác nó ở xa hơn. Vì thế, trên gương bên của ô tô loại gương cầu lồi có thể có dòng cảnh báo rằng vật ở gần hơn so với khi nhìn trong gương."
        ],
        [
          "h3",
          "Một nhầm lẫn thường gặp"
        ],
        [
          "p",
          "Nói gương cầu lõm lúc nào cũng làm mọi vật trông to hơn là không đúng. Vật ở gần hơn tiêu điểm trông to và đúng chiều, nhưng ra xa hơn thì hình lộn ngược, và xa hơn nữa thì hình nhỏ lại. Gương cũng dễ bị nhầm với thấu kính. Với gương, loại gom ánh sáng song song là loại lõm; với <a href=\"/vi/learn/lenses/\">thấu kính</a>, đó là loại lồi. Lý do là gương phản xạ ánh sáng, còn thấu kính cho ánh sáng đi qua và làm nó đổi hướng."
        ],
        [
          "h2",
          "Bạn thấy chúng ở đâu?"
        ],
        [
          "ul",
          [
            "<strong>Đèn pin và một số đèn pha ô tô</strong>: khi bóng đèn đặt gần tiêu điểm của gương cầu lõm, ánh sáng vốn tỏa ra mọi hướng sẽ rời gương thành chùm gần như song song và chiếu được xa. Đó chính là đường gom ánh sáng nhưng đi theo chiều ngược lại.",
            "<strong>Kính thiên văn phản xạ</strong>: một gương cầu lõm lớn gom ánh sáng yếu ớt từ các ngôi sao.",
            "<strong>Ngọn lửa Olympic</strong>: ở Olympia, Hy Lạp, người ta dùng gương lõm gom ánh sáng Mặt Trời để thắp đuốc.",
            "<strong>Chảo vệ tinh</strong>: chiếc chảo lõm phản xạ sóng vô tuyến, thứ mắt ta không nhìn thấy, và gom chúng về một chỗ.",
            "<strong>Gương ở khúc cua và trong cửa hàng</strong>: đây là gương cầu lồi, nên cho thấy một vùng rộng phía sau khúc cua hoặc khắp cửa hàng."
          ]
        ],
        [
          "h2",
          "Một cảnh trong trò chơi"
        ],
        [
          "p",
          "Mọi chiếc gương trong PRISM, trò chơi giải đố ánh sáng của A Driven, đều là gương phẳng. Gương thường làm tia sáng rẽ 90 độ, còn <a href=\"/vi/learn/beam-splitter/\">gương bán mờ</a> (bộ tách tia) chia nó thành một tia đi thẳng tiếp và một tia rẽ 90 độ. Không có mảnh gương lõm hay gương lồi nào."
        ],
        [
          "p",
          "Dù vậy, bạn vẫn có thể đưa ánh sáng từ nhiều nơi về một chỗ. Xoay nhiều gương phẳng, mỗi chiếc theo hướng thích hợp, để đưa ánh sáng đến tinh thể cũng hơi giống cách hình dung ở trên, khi ta coi gương cầu lõm là nhiều gương nhỏ ghép lại. Hãy tự tay xoay thử trong <a href=\"/vi/daily/\">câu đố ánh sáng mỗi ngày</a>."
        ]
      ],
      "check": [
        {
          "q": "Gương cầu lõm và gương cầu lồi làm gì với ánh sáng song song?",
          "a": "Gương cầu lõm phản xạ ánh sáng về một điểm phía trước gương, gọi là tiêu điểm. Gương cầu lồi phản xạ ánh sáng thành chùm tỏa ra ngoài, và ánh sáng tỏa ra đó có vẻ xuất phát từ tiêu điểm phía sau gương."
        },
        {
          "q": "Vì sao khuôn mặt bạn trông lộn ngược trong lòng thìa?",
          "a": "Lòng thìa là một gương cầu lõm có tiêu điểm chỉ cách nó vài xentimét về phía trước, còn khuôn mặt bạn ở xa hơn tiêu điểm nhiều. Sau khi phản xạ, ánh sáng từ phần trên và phần dưới khuôn mặt hội tụ ở những vị trí đã đổi chỗ cho nhau, tạo thành ảnh thật lộn ngược."
        },
        {
          "q": "Muốn thấy khuôn mặt to ra trong gương phóng đại, bạn phải để mặt ở đâu?",
          "a": "Gần gương hơn tiêu điểm của gương cầu lõm. Ở đó bạn thấy một ảnh ảo đúng chiều và to hơn. Khi ra xa quá tiêu điểm, khuôn mặt phình to và nhòe đi; khi ra xa quá hai lần tiêu cự, khuôn mặt hiện ra lộn ngược."
        },
        {
          "q": "Vì sao gương đặt ở khúc cua trên đường là gương cầu lồi?",
          "a": "Gương cầu lồi cho thấy một vùng rộng hơn gương phẳng cùng kích thước, và mọi vật luôn đúng chiều dù ở đâu. Đổi lại, mọi vật trông nhỏ hơn thật, nên có thể có vẻ ở xa hơn thực tế."
        }
      ],
      "differs": [
        "Mọi chiếc gương trong trò chơi, dù là gương thường hay gương bán mờ, đều phẳng. Trong đó không có khái niệm gương cong bao nhiêu hay tiêu cự bằng bao nhiêu.",
        "Tia sáng trong trò chơi là một đường không có bề rộng, nên chỉ gặp gương ở chính giữa. Gương cầu lõm thật nhận ánh sáng trên khắp bề mặt rộng của nó và phản xạ theo nhiều góc khác nhau về một điểm.",
        "Trong trò chơi, khi nhiều tia sáng đến cùng một tinh thể, màu của chúng hòa vào nhau, nhưng không có gì nóng hơn hay sáng hơn. Điểm mà gương cầu lõm thật gom ánh sáng Mặt Trời thì đủ sáng và nóng để gây cháy.",
        "Trang này không nói về công thức gương dùng để tính vị trí và kích thước của ảnh. Những gì nói về tiêu điểm cũng chỉ ứng với ánh sáng đập vào gần giữa gương. Với gương có dạng một phần của quả cầu, ánh sáng đập vào gần rìa sẽ lệch khỏi tiêu điểm một chút."
      ]
    },
    'tr': {
      "title": "Çukur ve tümsek aynalar",
      "seoTitle": "Çukur ve tümsek aynalar: yüzün kaşıkta neden baş aşağı görünür? | PRISM",
      "subtitle": "Kaşık ve büyüteçli ayna deneyi · fen kavramı",
      "desc": "Yüzün kaşığın içinde neden baş aşağı, arkasında ise düz görünür? Tek bir kaşıkla çukur ayna ile tümsek ayna arasındaki farkı ve bunların el fenerlerinde, arabaların yan aynalarında ve yollardaki güvenlik aynalarında neden kullanıldığını öğren. 10-14 yaş için basitçe anlatılmıştır.",
      "definition": "Çukur (içbükey) aynanın yansıtıcı yüzeyi içe doğru kavislidir ve paralel gelen ışığı yansıtıp bir noktada, odak noktasında toplar; tümsek (dışbükey) aynanın yansıtıcı yüzeyi dışa doğru bombelidir ve paralel gelen ışığı yansıtıp dağıtır. Bu yüzden çukur ayna yakındaki bir cismi büyük, uzaktakini baş aşağı gösterir; tümsek ayna ise her şeyi her zaman düz ve gerçekte olduğundan küçük gösterir ama geniş bir alanı görmeni sağlar.",
      "level": "İlkokul üst sınıflardan ortaokula kadar",
      "minutes": "20 dakika",
      "materials": "Parlak bir metal kaşık (ne kadar büyükse o kadar iyi; kepçe de olur) ve ucunda silgi olan bir kurşun kalem. İkinci deney için: büyüteçli bir ayna (bir yüzü büyüten makyaj aynası), kartvizit boyunda beyaz bir kâğıt, doğrudan güneş almayan bir pencere ve bir yetişkin.",
      "curriculum": "Kore müfredatında 5. ve 6. sınıflarda ayna ve mercek kullanan araçlar, ortaokulda ise yansıma yasası ve düz aynadaki görüntü işlenir. Eğri aynalardaki görüntülerin ayrıntılı karşılaştırmasını ek bilgi olarak okuyabilirsin.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "Kaşık, sırt sırta yapıştırılmış iki ayna gibidir. Yemeğin durduğu çukur iç tarafı çukur ayna, bombeli arka tarafı ise tümsek ayna görevi görür."
        ],
        [
          "h3",
          "1. Kaşığın iki tarafında yüzüne bak"
        ],
        [
          "ol",
          [
            "Kaşığın çukur tarafını yüzünden yaklaşık 20 cm ya da daha uzakta tut ve içine bak. Yüzünün düz mü baş aşağı mı, büyük mü küçük mü olduğunu yaz.",
            "Kaşığı çevir ve bombeli arka tarafına bak. Yüzünün nasıl göründüğünü ve arkandaki odanın ne kadarının göründüğünü yaz. Kaşığı yaklaştırıp uzaklaştır ve yüzünün düz kalıp kalmadığını kontrol et.",
            "Çukur tarafı yeniden kendine çevir. Bu kez kalemin silgili ucunu, kaşığın dibine neredeyse değecek kadar yaklaştır. Gövdesi de kaşıkta görünsün diye kalemi aşağıdan eğik tut. Silginin yansımasını izleyerek kalemi yavaşça uzaklaştır. Yansımada kalemin gövdesi aşağıdan değil de yukarıdan geliyormuş gibi göründüğünde görüntü ters dönmüş demektir. Bunun aşağı yukarı nerede olduğunu bul."
          ]
        ],
        [
          "p",
          "Genellikle şöyle olur. Çukur tarafta yüzün küçük ve baş aşağıdır; arka tarafta küçük ama düzdür ve kaşığı ne kadar uzaklaştırırsan uzaklaştır ters dönmez. Çukur tarafa yakın tutulan silgi düz ve büyük görünür. Kaşığın dibinden birkaç santimetre uzaklaşırken görüntüsü büyüyüp bulanıklaşır, sonra baş aşağı döner. Kaşığın eğriliği her yerde aynı olmadığından görüntü uzamış da görünebilir."
        ],
        [
          "h3",
          "2. Büyüteçli aynayla pencereden görünen manzarayı kâğıda düşür"
        ],
        [
          "ol",
          [
            "Gündüz odanın ışığını kapat ve doğrudan güneş almayan bir pencere seç. Dışarısı ne kadar aydınlık, içerisi ne kadar karanlıksa o kadar iyi olur.",
            "Pencereden birkaç adım uzakta dur ve aynanın büyüten yüzünü pencereye çevir.",
            "Beyaz kâğıdı aynayla pencere arasında tut ve yansıyan ışık kâğıda düşecek şekilde aynayı biraz döndür. Kâğıdı aynadan yavaşça uzaklaştırıp yaklaştırarak en net yeri bul. Bu yer aynaya göre değişir: genellikle birkaç on santimetre uzaktadır, az büyüten bir aynada ise bir metreden uzak olabilir.",
            "Kâğıttaki manzaranın düz mü baş aşağı mı olduğuna bak. Aynanın düz bir yüzü de varsa onunla da dene."
          ]
        ],
        [
          "p",
          "Kâğıt doğru yerdeyken üzerinde pencereden görünen manzara küçük ve baş aşağı belirir. Kâğıt küçük olduğu için manzaranın yalnızca bir bölümü sığabilir; pencere çerçevesi ile uzaktaki manzara da birbirinden biraz farklı yerlerde en net görünür. Aynanın düz yüzü ise kâğıdı yalnızca biraz aydınlatır, manzara oluşmaz."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: Büyüteçli ayna gibi çukur aynalar güneş ışığını bir noktada toplayıp yangın çıkarabilir ya da cildi yakabilir. 2. deneyi bir yetişkinle ve yalnızca doğrudan güneş almayan bir pencerede yap. Aynayı hiçbir zaman Güneş’e tutma ve Güneş’e aynadan bakma. İşin bitince aynanın üstünü ört ya da onu güneş ışığının ulaşmadığı bir yere koy. Doğrudan güneş altında kaşığın içine de bakma. Kırık ya da çatlak ayna kullanma."
        ],
        [
          "h2",
          "Ne oldu?"
        ],
        [
          "p",
          "Eğri bir ayna da düz ayna gibi <a href=\"/tr/learn/reflection/\">yansıma yasasına</a> uyar. Onu, her biri bir öncekinden biraz daha eğik duran, yan yana eklenmiş çok sayıda minik düz ayna gibi düşünebilirsin. Ayna her noktada başka bir yöne baktığı için paralel gelen ışık bile her noktada farklı bir yöne yansır."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-tr.svg",
            "alt": "Çizim: Solda bir çukur ayna var. Dört paralel ışın içe doğru kavisli yüzeyden yansır, aynanın önündeki bir noktada, odak noktasında buluşur ve yoluna devam eder. Sağda bir tümsek ayna var. Dört paralel ışın dışa doğru bombeli yüzeyden yansır ve dışarı doğru dağılır. Dağılan ışınları aynanın arkasına doğru uzatan kesik çizgiler orada bir noktada, odak noktasında buluşur.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Çukur aynada kenara yakın gelen ışık içeri doğru daha çok döner; böylece paralel ışık aynanın önündeki bir noktada toplanır. Bu nokta <strong>odak noktası</strong>, aynaya olan uzaklığı da <strong>odak uzaklığıdır</strong>. Tümsek aynada ise ışık dışarı doğru açılır. Açılan ışığı geriye doğru uzatırsan aynanın arkasındaki bir noktadan geliyormuş gibi görünür. Bu nokta tümsek aynanın odak noktasıdır."
        ],
        [
          "h3",
          "Yüzün kaşığın içinde neden baş aşağı?"
        ],
        [
          "p",
          "Kaşığın çukur tarafının odak noktası, dibinin yalnızca birkaç santimetre önündedir; yüzün ise bundan çok daha uzaktadır. Alnından gelen ışık kaşıktan yansıyıp hemen önündeki bir noktada toplanır ve bu nokta, çenenden gelen ışığın toplandığı noktadan daha aşağıdadır. Yani yukarısı ile aşağısı yer değiştirmiştir. Sağ ile sol da aynı nedenle yer değiştirir. Işığın gerçekten toplandığı yerde oluşan görüntüye <strong>gerçek görüntü</strong> denir. 2. deneydeki manzara, gerçek görüntü olduğu için kâğıtta oluşabildi."
        ],
        [
          "p",
          "Silgi aynaya odak noktasından daha yakınsa yansıyan ışık aynanın önünde toplanamaz ve dağılmayı sürdürür. Gözüne, bu ışık aynanın arkasındaki daha büyük bir silgiden geliyormuş gibi görünür. Işığın gerçekte buluşmadığı böyle bir görüntü <strong>sanal görüntüdür</strong>; <a href=\"/tr/learn/plane-mirror/\">düz aynadaki görüntü</a> de öyledir. Yüzüne büyüteçli aynada bakarken de işte böyle, aynaya odak noktasından daha yakın durursun."
        ],
        [
          "h3",
          "Yan yana karşılaştırma"
        ],
        [
          "table",
          [
            [
              "Ayna",
              "Cismin yeri",
              "Oluşan görüntü"
            ],
            [
              "Çukur",
              "Odak noktasından daha yakında",
              "Düz, gerçeğinden büyük"
            ],
            [
              "Çukur",
              "Odak uzaklığının 1 ile 2 katı arasında",
              "Baş aşağı, gerçeğinden büyük"
            ],
            [
              "Çukur",
              "Odak uzaklığının 2 katından uzakta",
              "Baş aşağı, gerçeğinden küçük"
            ],
            [
              "Tümsek",
              "Aynanın önünde herhangi bir yerde",
              "Düz, gerçeğinden küçük"
            ]
          ]
        ],
        [
          "p",
          "İkinci satırda görüntü, aynaya cisimden daha uzakta oluşur. Bu yüzden kendi yüzüne oradan bakarsan yüzün baş aşağı görünmez, büyüyüp bulanıklaşır. Yüzünü baş aşağı görmek için odak uzaklığının 2 katından daha uzağa çekilmen gerekir."
        ],
        [
          "h3",
          "Tümsek ayna neden bu kadar geniş gösterir?"
        ],
        [
          "p",
          "Tümsek ayna, yanlardan, uzaklardan gelen ışığı bile gözüne gönderir. İçine aynı boydaki düz aynaya göre çok daha geniş bir alan sığar, bu yüzden her şey daha küçük görünür. Küçük görünen bir şeyin daha uzakta olduğunu sanmaya yatkınızdır. Arabaların tümsek yan aynalarında, cisimlerin aynada göründüğünden daha yakın olduğunu söyleyen bir uyarı bulunabilmesinin nedeni budur."
        ],
        [
          "h3",
          "Sık yapılan bir karıştırma"
        ],
        [
          "p",
          "Çukur aynanın her şeyi her zaman büyük gösterdiği doğru değildir. Odak noktasından daha yakındaki bir cisim büyük ve düz görünür; uzaklaşınca baş aşağı döner, daha da uzaklaşınca küçülür. Aynalar merceklerle de kolayca karıştırılır. Paralel ışığı toplayan, aynalarda çukur olandır; <a href=\"/tr/learn/lenses/\">merceklerde</a> ise tümsek olandır. Çünkü ayna ışığı yansıtır, mercek ise ışığı içinden geçirirken yönünü değiştirir."
        ],
        [
          "h2",
          "Nerede görürsün?"
        ],
        [
          "ul",
          [
            "<strong>El fenerleri ve bazı araba farları</strong>: ampul bir çukur aynanın odak noktasına yakın konursa her yöne giden ışık neredeyse paralel bir demet olarak çıkar ve uzağa ulaşır. Bu, ışığın toplanırken izlediği yolun tersidir.",
            "<strong>Aynalı teleskoplar</strong>: büyük bir çukur ayna, yıldızların soluk ışığını toplar.",
            "<strong>Olimpiyat ateşi</strong>: Yunanistan’daki Olimpia’da meşaleyi yakmak için bir çukur ayna güneş ışığını toplar.",
            "<strong>Çanak antenler</strong>: çukur bir çanak, gözle göremediğimiz radyo dalgalarını yansıtıp bir yerde toplar.",
            "<strong>Virajlardaki ve mağazalardaki güvenlik aynaları</strong>: bunlar tümsek aynadır; bu yüzden virajın ötesini ya da mağazanın içini geniş bir açıyla gösterir."
          ]
        ],
        [
          "h2",
          "Oyundan bir sahne"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’deki bütün aynalar düzdür. Sıradan bir ayna ışını 90 derece çevirir; <a href=\"/tr/learn/beam-splitter/\">yarı geçirgen ayna</a> (ışın bölücü) ise onu düz devam eden bir ışına ve 90 derece dönen bir ışına ayırır. Çukur ya da tümsek ayna parçası yoktur."
        ],
        [
          "p",
          "Yine de birkaç yerden gelen ışığı tek bir yere gönderebilirsin. Işığı bir kristale ulaştırmak için birkaç düz aynayı doğru yöne çevirmek, yukarıda çukur aynayı yan yana eklenmiş küçük aynalar olarak düşünmemize biraz benzer. <a href=\"/tr/daily/\">Günün bulmacasında</a> aynaları kendin çevirmeyi dene."
        ]
      ],
      "check": [
        {
          "q": "Çukur ve tümsek aynalar paralel gelen ışığa ne yapar?",
          "a": "Çukur ayna ışığı aynanın önündeki bir noktaya, odak noktasına yansıtır. Tümsek ayna ışığı dışarı doğru dağılacak şekilde yansıtır ve dağılan ışık aynanın arkasındaki bir odak noktasından geliyormuş gibi görünür."
        },
        {
          "q": "Yüzün kaşığın çukur tarafında neden baş aşağı görünür?",
          "a": "Çukur taraf, odak noktası yalnızca birkaç santimetre önünde olan bir çukur aynadır ve yüzün odak noktasından çok daha uzaktadır. Yüzünün üst ve alt kısımlarından gelen ışık yansıdıktan sonra yer değiştirmiş noktalarda toplanır ve baş aşağı bir gerçek görüntü oluşturur."
        },
        {
          "q": "Büyüteçli aynada büyük görünmesi için yüzün nerede olmalı?",
          "a": "Çukur aynaya, odak noktasından daha yakın olmalı. Orada düz ve büyütülmüş bir sanal görüntü görürsün. Odak noktasının ötesine geçince yüzün büyüyüp bulanıklaşır; odak uzaklığının iki katının ötesine geçince baş aşağı görünür."
        },
        {
          "q": "Virajlardaki güvenlik aynaları neden tümsektir?",
          "a": "Tümsek ayna, aynı boydaki düz aynadan daha geniş bir alanı gösterir ve cisim nerede olursa olsun onu düz gösterir. Buna karşılık cisimler gerçekte olduğundan küçük görünür; bu yüzden olduklarından daha uzaktaymış gibi gelebilir."
        }
      ],
      "differs": [
        "Oyundaki bütün aynalar, sıradan olanlar da yarı geçirgen olanlar da düzdür. Aynanın ne kadar eğri olduğu ya da odak uzaklığı diye bir şey yoktur.",
        "Oyundaki ışın, genişliği olmayan tek bir çizgidir; bu yüzden aynaya yalnızca ortasından çarpar. Gerçek bir çukur ayna, geniş yüzeyinin her yerine gelen ışığı birçok farklı açıyla tek bir noktaya yansıtır.",
        "Oyunda bir kristale birkaç ışın ulaştığında renkleri birleşir ama hiçbir şey daha sıcak ya da daha parlak olmaz. Gerçek bir çukur aynanın güneş ışığını topladığı nokta ise yangın çıkaracak kadar parlak ve sıcaktır.",
        "Bu sayfa, görüntünün yerini ve boyunu veren ayna denklemini ele almaz. Odak noktası için söylenenler de aynanın ortasına yakın gelen ışık içindir. Bir kürenin parçası biçimindeki aynada kenara yakın gelen ışık odak noktasından biraz sapar."
      ]
    },
    'ru': {
      "title": "Вогнутые и выпуклые зеркала",
      "seoTitle": "Вогнутые и выпуклые зеркала: почему лицо в ложке перевёрнуто | PRISM",
      "subtitle": "Опыт с ложкой и увеличивающим зеркалом · понятие из школьной программы",
      "desc": "Почему в углублении ложки лицо перевёрнуто, а на её обратной стороне нет? Одной ложки хватит, чтобы увидеть разницу между вогнутым и выпуклым зеркалом и понять, зачем такие зеркала нужны в фонариках, автомобилях и на поворотах дорог. Простое объяснение для школьников 10–14 лет.",
      "definition": "У вогнутого зеркала отражающая поверхность изогнута внутрь, и параллельный свет после отражения собирается в одной точке, фокусе; у выпуклого зеркала отражающая поверхность выгнута наружу, и параллельный свет после отражения расходится. Поэтому вогнутое зеркало показывает близкий предмет увеличенным, а далёкий перевёрнутым, а выпуклое всегда показывает предметы прямыми и уменьшенными, зато охватывает широкое пространство.",
      "level": "старшие классы начальной школы и основная школа",
      "minutes": "20 минут",
      "materials": "Одна блестящая металлическая ложка (чем больше, тем лучше; подойдёт и половник) и карандаш с ластиком на конце. Для второго опыта: увеличивающее зеркало (косметическое, у которого одна сторона увеличивает), кусок белой бумаги размером с визитную карточку, окно, в которое не светит прямое солнце, и один взрослый.",
      "curriculum": "В корейской школьной программе в 5–6 классах изучают устройства, в которых используются зеркала и линзы, а в средней школе – закон отражения и изображение в плоском зеркале. Подробное сравнение изображений в изогнутых зеркалах можно читать как дополнительный материал.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Ложка похожа на два зеркала, склеенных обратными сторонами. Углубление, в котором лежит еда, работает как вогнутое зеркало, а выгнутая обратная сторона – как выпуклое."
        ],
        [
          "h3",
          "1. Посмотрите на своё лицо в обеих сторонах ложки"
        ],
        [
          "ol",
          [
            "Держите ложку углублением к себе на расстоянии примерно 20 см от лица или дальше и посмотрите в неё. Запишите, прямое лицо или перевёрнутое, большое или маленькое.",
            "Переверните ложку и посмотрите на выгнутую обратную сторону. Запишите, как выглядит лицо и какая часть комнаты за вами видна. Приближайте и отдаляйте ложку и проверьте, остаётся ли лицо прямым.",
            "Снова поверните ложку углублением к себе. Теперь поднесите карандаш ластиком к ложке так близко, чтобы он почти касался дна углубления. Держите карандаш наклонно, снизу, чтобы в ложке отражался и его корпус. Глядя на отражение ластика, медленно отводите карандаш. Когда покажется, что корпус в отражении идёт не снизу, а сверху, значит, изображение перевернулось. Найдите, где примерно это происходит."
          ]
        ],
        [
          "p",
          "Обычно получается вот что. В углублении лицо маленькое и перевёрнутое; на обратной стороне оно маленькое, но прямое и не переворачивается, как бы далеко вы ни отодвигали ложку. Ластик, поднесённый вплотную к углублению, выглядит прямым и увеличенным. Когда он отходит от дна на несколько сантиметров, изображение разрастается и расплывается, а потом переворачивается. Ложка изогнута неравномерно, поэтому изображение может выглядеть и вытянутым."
        ],
        [
          "h3",
          "2. Получите на бумаге вид из окна с помощью увеличивающего зеркала"
        ],
        [
          "ol",
          [
            "Днём выключите в комнате свет и выберите окно, в которое не светит прямое солнце. Чем светлее на улице и темнее в комнате, тем лучше получится.",
            "Встаньте в нескольких шагах от окна и направьте на него увеличивающую сторону зеркала.",
            "Держите белую бумагу между зеркалом и окном и слегка поверните зеркало, чтобы отражённый свет попал на бумагу. Медленно отодвигайте бумагу от зеркала и приближайте к нему, пока не найдёте самое чёткое место. В зависимости от зеркала до него несколько десятков сантиметров, а если зеркало увеличивает слабо, может быть и больше метра.",
            "Посмотрите, прямой вид на бумаге или перевёрнутый. Если у зеркала есть и плоская сторона, попробуйте также с ней."
          ]
        ],
        [
          "p",
          "Если бумага находится в нужном месте, на ней появляется маленький перевёрнутый вид из окна. Бумага маленькая, поэтому на неё может попасть только часть вида, а оконная рама и далёкий пейзаж получаются самыми чёткими в немного разных местах. От плоской стороны бумага лишь становится чуть светлее, а вид на ней не возникает."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: вогнутое зеркало, например увеличивающее, может собрать солнечный свет в одну точку и вызвать пожар или обжечь кожу. Опыт 2 проводите только вместе со взрослым и только у окна, в которое не светит прямое солнце. Никогда не направляйте зеркало на Солнце и не смотрите на Солнце в зеркало. Закончив, накройте зеркало или уберите его туда, куда не попадает солнечный свет. В ложку под прямым солнцем тоже не смотрите. Не пользуйтесь разбитым или треснувшим зеркалом."
        ],
        [
          "h2",
          "Что произошло"
        ],
        [
          "p",
          "Изогнутое зеркало подчиняется тому же <a href=\"/ru/learn/reflection/\">закону отражения</a>, что и плоское. Его можно представить как множество крошечных плоских зеркал, соединённых друг с другом, причём каждое наклонено чуть сильнее предыдущего. В каждом месте зеркало повёрнуто по-своему, поэтому даже параллельный свет в каждом месте отражается в другую сторону."
        ],
        [
          "img",
          {
            "src": "/img/learn/curved-mirrors-ru.svg",
            "alt": "Рисунок: слева вогнутое зеркало. Четыре параллельных луча отражаются от вогнутой поверхности, сходятся в одной точке перед зеркалом, в фокусе, и идут дальше. Справа выпуклое зеркало. Четыре параллельных луча отражаются от выпуклой поверхности и расходятся в стороны. Пунктирные линии, продолжающие расходящиеся лучи назад за зеркало, сходятся там в одной точке, в фокусе.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "В вогнутом зеркале свет, падающий ближе к краю, сильнее поворачивает внутрь, поэтому параллельный свет сходится в одной точке перед зеркалом. Эта точка называется <strong>фокусом</strong>, а расстояние от неё до зеркала – <strong>фокусным расстоянием</strong>. В выпуклом зеркале свет, наоборот, расходится в стороны. Если продолжить расходящийся свет назад, покажется, что он идёт из одной точки за зеркалом. Эта точка и есть фокус выпуклого зеркала."
        ],
        [
          "h3",
          "Почему лицо в углублении ложки перевёрнуто"
        ],
        [
          "p",
          "Фокус углубления находится всего в нескольких сантиметрах от его дна, а лицо гораздо дальше. Свет от лба отражается от ложки и собирается в точке прямо перед ней, и эта точка ниже той, где собирается свет от подбородка. Верх и низ поменялись местами. Левая и правая стороны меняются местами по той же причине. Изображение, которое возникает там, где свет действительно собирается, называют <strong>действительным</strong>. Вид из окна в опыте 2 смог появиться на бумаге именно потому, что это действительное изображение."
        ],
        [
          "p",
          "Если ластик ближе к зеркалу, чем фокус, отражённый свет не может собраться перед зеркалом и продолжает расходиться. Глазу кажется, что этот свет идёт от более крупного ластика за зеркалом. Такое изображение, при котором свет на самом деле не сходится, называют <strong>мнимым</strong>; мнимым является и <a href=\"/ru/learn/plane-mirror/\">изображение в плоском зеркале</a>. Когда вы рассматриваете лицо в увеличивающем зеркале, вы тоже находитесь к нему ближе, чем его фокус."
        ],
        [
          "h3",
          "Сравним"
        ],
        [
          "table",
          [
            [
              "Зеркало",
              "Где находится предмет",
              "Какое получается изображение"
            ],
            [
              "Вогнутое",
              "Ближе фокуса",
              "Прямое, увеличенное"
            ],
            [
              "Вогнутое",
              "Между одним и двумя фокусными расстояниями",
              "Перевёрнутое, увеличенное"
            ],
            [
              "Вогнутое",
              "Дальше двух фокусных расстояний",
              "Перевёрнутое, уменьшенное"
            ],
            [
              "Выпуклое",
              "В любом месте перед зеркалом",
              "Прямое, уменьшенное"
            ]
          ]
        ],
        [
          "p",
          "Во второй строке изображение получается дальше от зеркала, чем сам предмет. Поэтому, если смотреть оттуда на собственное лицо, оно не выглядит перевёрнутым, а разрастается и расплывается. Чтобы увидеть лицо перевёрнутым, нужно отойти дальше двух фокусных расстояний."
        ],
        [
          "h3",
          "Почему в выпуклом зеркале видно так много"
        ],
        [
          "p",
          "Выпуклое зеркало направляет в глаза даже свет, пришедший издалека сбоку. В него помещается гораздо больше, чем в плоское зеркало того же размера, поэтому каждый предмет выглядит меньше. А когда что-то выглядит маленьким, нам обычно кажется, что оно дальше. Вот почему на выпуклых боковых зеркалах автомобилей бывает предупреждение о том, что предметы ближе, чем кажутся в зеркале."
        ],
        [
          "h3",
          "Частое заблуждение"
        ],
        [
          "p",
          "Неверно, что вогнутое зеркало всегда увеличивает. Предмет, который ближе фокуса, выглядит большим и прямым, но если его отодвинуть, изображение перевернётся, а ещё дальше станет маленьким. Кроме того, зеркала легко перепутать с линзами. Среди зеркал параллельный свет собирает вогнутое, а среди <a href=\"/ru/learn/lenses/\">линз</a> – выпуклая. Дело в том, что зеркало отражает свет, а линза пропускает его через себя и при этом преломляет."
        ],
        [
          "h2",
          "Примеры из жизни"
        ],
        [
          "ul",
          [
            "<strong>Фонарики и некоторые автомобильные фары</strong>: если лампочка стоит вблизи фокуса вогнутого зеркала, свет, который шёл во все стороны, выходит почти параллельным пучком и достаёт далеко. Это тот же путь, по которому свет собирается, только в обратную сторону.",
            "<strong>Зеркальные телескопы</strong>: большое вогнутое зеркало собирает слабый свет звёзд.",
            "<strong>Олимпийский огонь</strong>: в греческой Олимпии вогнутое зеркало собирает солнечный свет, чтобы зажечь факел.",
            "<strong>Спутниковые тарелки</strong>: вогнутая тарелка отражает невидимые для нас радиоволны и собирает их в одном месте.",
            "<strong>Зеркала на поворотах дорог и в магазинах</strong>: они выпуклые, поэтому широко показывают то, что за поворотом, или весь торговый зал."
          ]
        ],
        [
          "h2",
          "Сцена из игры"
        ],
        [
          "p",
          "Все зеркала в световой головоломке PRISM от A Driven плоские. Обычное зеркало поворачивает луч на 90 градусов, а <a href=\"/ru/learn/beam-splitter/\">полупрозрачное зеркало</a> (светоделитель) делит его на два: один идёт дальше прямо, другой поворачивает на 90 градусов. Вогнутых и выпуклых зеркал среди элементов нет."
        ],
        [
          "p",
          "И всё же направить свет из нескольких мест в одно можно. Когда вы поворачиваете несколько плоских зеркал, каждое в нужную сторону, чтобы привести свет к кристаллу, это немного похоже на описание выше, где вогнутое зеркало состояло из множества маленьких. Попробуйте повернуть их сами в <a href=\"/ru/daily/\">головоломке дня</a>."
        ]
      ],
      "check": [
        {
          "q": "Что делают с параллельным светом вогнутое и выпуклое зеркала?",
          "a": "Вогнутое зеркало отражает его в одну точку перед зеркалом, в фокус. Выпуклое отражает его так, что он расходится в стороны, и кажется, что расходящийся свет идёт из фокуса за зеркалом."
        },
        {
          "q": "Почему лицо в углублении ложки выглядит перевёрнутым?",
          "a": "Углубление – это вогнутое зеркало, фокус которого всего в нескольких сантиметрах перед ним, а лицо гораздо дальше фокуса. Свет от верхней и нижней частей лица после отражения собирается в точках, поменявшихся местами, и создаёт перевёрнутое действительное изображение."
        },
        {
          "q": "Где должно быть лицо, чтобы в увеличивающем зеркале оно выглядело большим?",
          "a": "Ближе к зеркалу, чем фокус этого вогнутого зеркала. Там видно прямое увеличенное мнимое изображение. Если отодвинуться дальше фокуса, лицо разрастётся и расплывётся, а если дальше двух фокусных расстояний, оно будет выглядеть перевёрнутым."
        },
        {
          "q": "Почему зеркала на поворотах дорог выпуклые?",
          "a": "Выпуклое зеркало показывает более широкое пространство, чем плоское того же размера, и предметы в нём всегда прямые, где бы они ни находились. Зато они выглядят меньше, чем на самом деле, и поэтому могут казаться дальше, чем есть."
        }
      ],
      "differs": [
        "Все зеркала в игре, и обычные, и полупрозрачные, плоские. Степени изгиба и фокусного расстояния у них нет.",
        "Луч в игре – это одна линия без толщины, поэтому он попадает только в середину зеркала. Настоящее вогнутое зеркало принимает свет по всей своей широкой поверхности и отражает его под разными углами в одну точку.",
        "Когда в игре к кристаллу приходит несколько лучей, их цвета складываются, но ничего не становится горячее или ярче. Точка, в которой настоящее вогнутое зеркало собирает солнечный свет, такая яркая и горячая, что может вызвать пожар.",
        "Формула зеркала, по которой находят положение и размер изображения, здесь не рассматривается. Всё сказанное о фокусе тоже относится к свету, падающему недалеко от середины зеркала. В зеркале, имеющем форму части шара, свет, падающий близко к краю, проходит немного мимо фокуса."
      ]
    },
  },
};
