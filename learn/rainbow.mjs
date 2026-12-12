/**
 * 개념 페이지 13 「무지개」(`/learn/rainbow/`). 15개 언어(ko·en을 쓰고 다른 에이전트 검수 뒤 번역 에이전트 3개). id·vi는 열대라 「여름 한낮」을 「해가 높은 한낮」으로 바꿨다.
 * 게임에 챕터가 없는 교과 밖 개념이고 틀은 다른 개념 페이지와 같으며 `chapter: null`이다. 2026-12-13 작성.
 *
 * ## 게임과 닿는 곳 (prism 저장소 v1.6 브랜치 `src/engine/beam.ts`의 `case 'prism'`)
 * - 게임에는 빗방울도 무지개도 없다. 가장 가까운 조각은 3챕터 「분산」(`src/engine/levels.ts` CHAPTER_NAMES,
 *   영어 화면 이름은 `src/game/i18n.ts`의 「Disperse」)의 프리즘이다.
 * - 프리즘은 흰 빛이 밑면 쪽(진행 방향이 꼭짓점 방향과 같을 때)으로 들어올 때만 빨강(직진)·초록(왼쪽)·파랑(오른쪽)
 *   세 줄기로 가른다. 다른 면으로 들어온 빛과 이미 색이 있는 빛은 한 줄기 그대로 나간다. 방향은 격자의 네 방향뿐이다.
 * - 게임은 굴절각·굴절률·밝기를 계산하지 않는다. 이 페이지는 게임이 무지개나 굴절을 다룬다고 쓰지 않는다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만, 각도는 모두 「약」)
 * - 1차 무지개: 햇빛이 물방울에 들어가며 굴절, 안쪽 뒷면에서 한 번 반사, 나오며 다시 굴절. 나온 빛은 태양 반대점
 *   (내 머리 그림자)에서 빨강 약 42도, 보라 약 40도 근처로 몰린다. 그래서 빨강이 바깥, 보라가 안쪽이다.
 *   더 작은 각도로도 빛이 나오므로 무지개 안쪽 하늘이 바깥보다 밝다.
 * - 무지개 꼭대기의 높이 = 약 42도 - 해의 고도. 해가 약 42도보다 높으면 평평한 땅에서는 (빗속의) 1차 무지개가
 *   지평선 위로 오지 않는다. 아침에는 서쪽, 저녁에는 동쪽 하늘에 뜬다. 호스 물안개는 발 앞 낮은 곳에 뿌리면 한낮에도
 *   아래를 내려다보는 쪽에서 보일 수 있어 실험 문장은 「잘 안 보이거나 아주 낮은 곳에서만」으로 썼다.
 * - 2차 무지개: 안에서 두 번 반사, 약 51도, 색 순서가 거꾸로(빨강이 안쪽), 반사 때마다 빛 일부가 빠져나가 더 흐리다.
 *   두 무지개 사이는 어느 경로의 빛도 눈으로 거의 오지 않아 어둡다(알렉산더의 어두운 띠, 기원후 200년 무렵
 *   아프로디시아스의 알렉산드로스가 기록).
 * - 사람마다 다른 물방울에서 온 빛을 본다. 비행기나 높은 곳에서는 둥근 원 전체가 보이기도 한다.
 * - 손을 활짝 펴 팔을 뻗었을 때 엄지에서 새끼손가락 끝까지가 약 20도라는 것은 흔히 쓰는 어림값이다(사람마다 다름).
 * - 일곱 색은 뉴턴이 음계의 일곱 음에 빗대어 주황과 남색을 넣어 정한 이름 붙이기다. 실제 빛은 연속이다.
 *   다른 문화권의 구체적인 색 수는 확인하지 않아 「나라와 시대에 따라 다르게 세어 왔다」로만 썼다.
 * - 안개무지개: 안개처럼 아주 작은 물방울에서는 색이 번져 거의 흰 무지개가 된다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표에 무지개 행이 없다. 심화로 두고, 표의 「프리즘·흰 빛」 행에 있는 영국 KS3
 *   「white light and prisms」만 이어지는 내용으로 밝힌다. 한국 성취기준 번호와 NGSS는 쓰지 않는다.
 *
 * ## 다른 페이지와 겹치지 않게
 * - dispersion 페이지에 짧은 「물방울의 무지개」 절과 무지개 확인 문제가 있다(각도 숫자 없이). 이 페이지는 그 문장을
 *   되풀이하지 않고 각도·모양·쌍무지개·색의 수로 더 들어간다. 「물방울 하나하나가 작은 프리즘처럼」은 쓰지 않는다.
 *   differs도 dispersion의 문장과 다르게 썼다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 무지개·굴절을 다룬다는 말, 최소 편향각 계산과 식, 파장 수치, 글로리(광륜),
 *   과잉 무지개(supernumerary), 편광.
 */
export default {
  slug: 'rainbow',
  order: 13,
  chapter: null,
  date: '2026-12-13',
  updated: '2026-12-13',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '무지개',
      seoTitle: '무지개는 왜 생길까: 빗방울 속 굴절과 반사, 빨강이 바깥인 까닭 | PRISM',
      subtitle: '분무기로 무지개 만들기 · 심화',
      desc: '무지개는 왜 해를 등져야 보이고, 왜 둥글고, 왜 빨강이 바깥쪽일까요? 분무기로 직접 무지개를 만들어 보고, 빗방울 속에서 빛이 꺾이고 반사되는 길과 쌍무지개, 한낮에 무지개가 잘 안 보이는 까닭을 쉽게 설명합니다.',
      definition: '무지개는 해를 등졌을 때 해 반대쪽 하늘에 보이는 둥근 색의 띠입니다. 흔히 보는 무지개(1차 무지개)는 햇빛이 빗방울에 들어가며 꺾이고(굴절), 물방울 안쪽 뒷면에서 한 번 반사된 뒤, 나오면서 다시 꺾여 생기는데, 색마다 꺾이는 정도가 조금씩 달라 색들이 서로 다른 각도로 나와 색의 띠로 보입니다.',
      level: '초등 고학년부터 중학생',
      minutes: '20분',
      materials: '고운 물안개가 나오는 분무기(없으면 물안개로 뿌릴 수 있는 정원 호스), 맑은 날 아침이나 늦은 오후의 햇빛이 드는 마당이나 운동장, 기록할 종이와 연필.',
      curriculum: '무지개만 따로 다루는 성취기준은 찾지 못해 심화 활동으로 읽으면 됩니다. 영국(잉글랜드) KS3 빛 단원은 흰 빛과 프리즘을 다루는데, 이 페이지는 그 위에 빗방울 속 빛의 길을 더합니다. 빛의 굴절과 반사를 배운 뒤 이어 보기 좋습니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '맑은 날 해가 낮게 떠 있을 때(아침이나 늦은 오후) 밖으로 나갑니다. 무지개는 해와 반대쪽에 생기므로, 해를 등지고 서서 땅에 생긴 내 그림자를 먼저 찾습니다. 그림자의 머리 부분이 무지개의 중심이 되는 곳입니다.'],
        ['ol', [
          '해를 등지고 서서 분무기를 앞쪽 위로 여러 번 뿌려 고운 물안개를 만듭니다. 호스를 쓰면 물줄기 끝을 손가락으로 눌러 물안개로 퍼지게 합니다.',
          '내 머리 그림자에서 약 42도 떨어진 곳을 봅니다. 팔을 쭉 뻗고 손가락을 활짝 폈을 때 엄지 끝에서 새끼손가락 끝까지가 대략 20도이니, 그림자에서 손 두 뼘쯤 떨어진 곳입니다(사람마다 조금 다른 어림값입니다).',
          '무지개가 보이면 가장 바깥쪽 색과 가장 안쪽 색을 적습니다.',
          '옆으로 몇 걸음 걸어가며 다시 뿌려 봅니다. 무지개가 그 자리에 남는지, 나를 따라오는지 봅니다.',
          '날씨가 좋으면 한낮(특히 여름)에도 해 봅니다. 같은 방법으로 무지개가 보이는지, 보인다면 어디쯤에 보이는지 적습니다.',
        ]],
        ['p', '대개 이렇게 나옵니다. 무지개는 바깥쪽이 빨강, 안쪽이 보라입니다. 내가 움직이면 무지개도 함께 움직여서, 늘 내 머리 그림자를 중심으로 같은 거리에 생깁니다. 해가 높이 뜬 한낮에는 무지개가 잘 보이지 않거나, 물안개를 발 앞 낮은 곳에 뿌리고 아래를 내려다볼 때만 보입니다.'],
        ['note', '<strong>안전</strong>: 해를 절대로 똑바로 보지 않습니다. 이 실험은 해를 등지고 합니다. 사람 얼굴이나 전기 콘센트, 휴대폰 같은 전기 제품에는 물을 뿌리지 않습니다. 젖은 바닥은 미끄러우니 뛰지 않습니다. 한여름 한낮에는 모자를 쓰고 물을 마시며 오래 있지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '햇빛 한 줄기가 둥근 물방울에 들어가는 길을 따라가 봅니다. 공기에서 물로 들어갈 때 빛은 한 번 꺾이고(<a href="/learn/refraction/">빛의 굴절</a>), 물방울 안쪽 뒷면에 닿아 일부가 되돌아옵니다(<a href="/learn/reflection/">빛의 반사</a>). 되돌아온 빛은 물방울에서 공기로 나올 때 다시 한 번 꺾입니다. 이렇게 들어온 빛은 해가 있는 쪽으로 비스듬히 되돌아 나옵니다.'],
        ['p', '물은 보라 쪽 빛을 빨강 쪽 빛보다 조금 더 많이 꺾습니다(<a href="/learn/dispersion/">빛의 분산</a>). 그래서 한 물방울에서 나오는 빛이라도 색마다 방향이 조금씩 다릅니다. 해에서 내 머리를 지나 그림자로 이어지는 선을 기준으로 재면, 빨간 빛은 약 42도, 보라 빛은 약 40도 근처로 특히 많이 몰려 나옵니다. 무지개는 바로 이 몰린 빛입니다.'],
        ['h3', '왜 해를 등져야 할까'],
        ['p', '물방울 속에서 반사된 빛은 해가 있는 쪽으로 되돌아 나옵니다. 그래서 그 빛을 받으려면 해가 내 뒤에, 물방울이 내 앞에 있어야 합니다. 무지개의 중심은 해의 정반대 방향, 곧 내 머리 그림자가 가리키는 곳입니다.'],
        ['h3', '왜 둥근 활 모양일까'],
        ['p', '머리 그림자에서 약 42도 떨어진 곳은 위, 아래, 왼쪽, 오른쪽 어디에나 있습니다. 그 자리들을 이으면 그림자를 중심으로 한 원이 됩니다. 그 원 위의 물방울들이 모두 같은 색 빛을 내 눈으로 보내므로 무지개는 원의 일부로 보입니다. 땅 아래쪽에는 빛을 보낼 물방울이 없으니 보통은 원의 윗부분, 곧 활 모양만 보입니다.'],
        ['h3', '왜 빨강이 바깥쪽일까'],
        ['p', '물방울 하나는 여러 색을 사방으로 보내지만, 그 물방울이 그림자에서 얼마나 떨어져 있느냐에 따라 내 눈에 특히 많이 들어오는 색이 정해집니다. 그림자에서 약 42도 떨어진 물방울들은 빨간 빛을 내 눈에 보내고, 약 40도 떨어진 물방울들은 보라 빛을 보냅니다. 42도가 40도보다 바깥이므로 빨강이 바깥쪽, 보라가 안쪽에 섭니다. 빛은 더 작은 각도로도 나오기 때문에 무지개 안쪽 하늘은 바깥쪽보다 조금 밝게 보입니다.'],
        ['h3', '해가 낮을수록 무지개는 높게'],
        ['p', '해가 지평선에 가까우면 머리 그림자의 방향도 지평선 가까이에 있어서, 무지개 꼭대기가 약 42도 높이까지 올라옵니다. 해가 높이 뜰수록 그림자 방향은 땅 아래로 내려가고 무지개도 그만큼 내려갑니다. 해가 지평선에서 약 42도보다 높으면 평평한 땅에서는 비 오는 하늘에 무지개가 떠오르지 않습니다. 여름 한낮에 무지개를 보기 어려운 까닭입니다. 같은 이유로 아침 무지개는 서쪽 하늘에, 저녁 무지개는 동쪽 하늘에 뜹니다.'],
        ['h3', '나만의 무지개'],
        ['p', '무지개는 어느 한 곳에 놓인 물건이 아니라, 내 눈과 해의 방향으로 정해지는 각도에 있는 물방울들이 만든 모습입니다. 옆 사람은 다른 물방울에서 온 빛을 보므로 사실 조금 다른 무지개를 봅니다. 내가 다가가면 무지개도 물러나서 무지개 끝에는 닿을 수 없습니다. 비행기나 높은 산처럼 아래쪽에도 물방울이 있는 곳에서는 땅에 가려지지 않아 둥근 원 전체가 보이기도 합니다.'],

        ['h2', '쌍무지개'],
        ['p', '운이 좋으면 무지개 바깥쪽에 흐린 무지개가 하나 더 보입니다. 이 2차 무지개는 빛이 물방울 안에서 <strong>두 번</strong> 반사된 뒤 나와서 생기고, 머리 그림자에서 약 51도 떨어진 곳에 뜹니다. 반사될 때마다 빛의 일부가 물방울 밖으로 빠져나가므로 첫째 무지개보다 흐립니다. 그리고 색의 순서가 거꾸로여서 빨강이 안쪽, 보라가 바깥쪽입니다.'],
        ['p', '두 무지개 사이의 하늘을 보면 주변보다 어둡습니다. 한 번 반사된 빛은 약 42도 안쪽으로, 두 번 반사된 빛은 약 51도 바깥쪽으로 나오기 때문에, 그 사이에서는 물방울이 내 눈으로 보내는 빛이 적습니다. 이 띠는 기원후 200년 무렵 이것을 기록한 그리스 철학자 아프로디시아스의 알렉산드로스의 이름을 따 「알렉산더의 어두운 띠」라고 부릅니다.'],

        ['h2', '무지개는 몇 가지 색일까'],
        ['p', '무지개의 색은 빨강에서 보라까지 끊기지 않고 이어집니다. 빨강과 주황 사이에도 수많은 색이 있고, 색과 색 사이에 정해진 경계선은 없습니다. 「일곱 색 무지개」는 빛이 일곱 가지라서가 아니라 사람이 이름을 붙인 방식입니다. 뉴턴은 음악의 일곱 음에 빗대어 주황과 남색을 넣어 일곱 색으로 나누었고, 이 방식이 널리 퍼졌습니다. 나라와 시대에 따라 무지개 색을 다르게 세어 왔고, 요즘은 남색을 빼고 여섯 색으로 말하는 경우도 있습니다.'],

        ['h2', '생활 속 예'],
        ['ul', [
          '<strong>소나기 뒤 아침과 저녁</strong>: 소나기가 지나가고 해가 다시 나올 때, 해가 낮은 아침이나 저녁이라면 해 반대쪽 하늘을 봅니다. 빗방울이 아직 공중에 남아 있으면 무지개가 뜹니다.',
          '<strong>폭포와 분수</strong>: 물이 떨어지며 생기는 물보라 속에서, 해를 등지고 보면 맑은 날에도 무지개가 보입니다.',
          '<strong>잔디밭 스프링클러와 바닷가 물보라</strong>: 물방울이 공중에 흩어지는 곳이면 어디서나 같은 원리로 작은 무지개가 생깁니다.',
          '<strong>안개무지개</strong>: 안개처럼 아주 작은 물방울에서는 색이 서로 번져 섞여서, 거의 흰색의 넓은 무지개가 보이기도 합니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM에는 빗방울도 무지개도 나오지 않습니다. 이 페이지와 가장 가까운 조각은 3챕터 「분산」의 프리즘입니다. 게임의 프리즘은 정해진 한 면으로 들어온 흰 빛만 빨강·초록·파랑 세 갈래로 나눕니다(자세한 규칙은 빛의 분산 페이지에 있습니다).'],
        ['p', '게임은 이 갈라짐을 정해진 규칙으로 처리할 뿐, 빛이 얼마나 꺾이는지(굴절 각도)는 계산하지 않습니다. 그래도 「흰 빛 속에 여러 색이 들어 있고, 색마다 가는 방향이 다르다」는 생각은 무지개와 같습니다. 프리즘 이야기는 <a href="/learn/dispersion/">빛의 분산</a>에 있고, <a href="/daily/">오늘의 빛 퍼즐</a>에도 프리즘이 든 판이 자주 나옵니다.'],
      ],
      check: [
        {
          q: '무지개를 보려면 왜 해를 등지고 서야 할까요?',
          a: '물방울 안에서 반사된 빛은 해가 있는 쪽으로 되돌아 나오기 때문입니다. 무지개는 해의 정반대 방향, 곧 내 머리 그림자를 중심으로 생깁니다.',
        },
        {
          q: '첫째 무지개에서 빨강이 바깥쪽에 있는 까닭은 무엇일까요?',
          a: '물방울에서 나오는 빨간 빛은 머리 그림자에서 약 42도, 보라 빛은 약 40도 쪽으로 몰려 나옵니다. 그래서 빨간 빛을 보내는 물방울이 보라 빛을 보내는 물방울보다 바깥쪽에 있고, 빨강이 바깥에 보입니다.',
        },
        {
          q: '여름 한낮에는 왜 무지개를 보기 어려울까요?',
          a: '무지개 꼭대기의 높이는 약 42도에서 해의 높이를 뺀 만큼입니다. 우리나라 같은 곳에서는 여름 한낮에 해가 약 42도보다 높이 떠서, 무지개가 생길 자리가 지평선 아래로 내려가기 때문입니다.',
        },
        {
          q: '쌍무지개에서 바깥쪽 무지개의 색 순서는 안쪽 무지개와 어떻게 다를까요?',
          a: '거꾸로입니다. 바깥쪽 무지개는 빛이 물방울 안에서 두 번 반사되어 생기며, 빨강이 안쪽, 보라가 바깥쪽입니다. 또 첫째 무지개보다 흐립니다.',
        },
      ],
      differs: [
        '게임에는 물방울이 없고, 빛이 물방울 안쪽에서 반사되어 되돌아 나오는 일도 없습니다. 무지개를 만드는 빛의 길은 게임 밖의 일입니다.',
        '무지개에는 주황·남색처럼 이름 붙은 색이 많고 그 사이도 끊김 없이 이어지지만, 게임의 갈래는 세 색뿐입니다.',
        '게임은 빛이 꺾이는 각도를 계산하지 않고, 갈라진 빛도 격자의 네 방향으로만 나갑니다. 무지개의 약 42도, 약 51도 같은 각도는 게임에 없습니다.',
        '게임의 빛줄기는 밝기가 모두 같습니다. 실제 무지개는 둘째 무지개가 더 흐리고, 두 무지개 사이가 어둡게 보이는 것처럼 곳에 따라 밝기가 다릅니다.',
      ],
    },

    en: {
      title: 'Rainbows',
      seoTitle: 'How Do Rainbows Form? Light in Raindrops, and Why Red Is Outside | PRISM',
      subtitle: 'Make a rainbow with a spray bottle · extension topic',
      desc: 'Why do you need the sun behind you to see a rainbow, why is it round, and why is red on the outside? Make your own rainbow with a spray bottle, then follow light through a raindrop to explain double rainbows and why rainbows are rare at midday.',
      definition: 'A rainbow is an arc of colors seen in the sky opposite the sun. The common (primary) rainbow appears when sunlight enters raindrops, bends (refracts) on the way in, reflects once off the back of each drop, and bends again on the way out. Because each color bends by a slightly different amount, the colors leave at slightly different angles and we see bands of color.',
      level: 'Upper elementary to lower secondary (ages 10 to 15)',
      minutes: '20 minutes',
      materials: 'A spray bottle that makes a fine mist (or a garden hose you can turn to mist), a sunny yard or playground in the morning or late afternoon, and paper and a pencil for notes.',
      curriculum: 'We did not find a standard just for rainbows, so treat this as an extension activity. England’s KS3 light unit covers white light and prisms, and this page builds on that by following light through a raindrop. It works well after students have met refraction and reflection.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'Go outside on a sunny day while the sun is low in the sky (morning or late afternoon). A rainbow forms on the side opposite the sun, so stand with your back to the sun and find your shadow on the ground. The shadow of your head marks the center of any rainbow you will see.'],
        ['ol', [
          'With the sun behind you, spray the bottle up and out in front of you several times to make a fine mist. With a hose, press a finger over the end so the water spreads into a mist.',
          'Look about 42 degrees away from the shadow of your head. Stretch your arm out and spread your fingers wide: from the tip of your thumb to the tip of your little finger is roughly 20 degrees, so look about two hand spans away from the shadow. This is only a rough guide, since hands differ.',
          'When you see the rainbow, write down the color on the outside edge and the color on the inside edge.',
          'Walk a few steps to the side and spray again. Does the rainbow stay in place, or does it move with you?',
          'If the weather allows, try again around midday (especially in summer). Can you see a rainbow the same way? If so, where?',
        ]],
        ['p', 'You will usually see this. The rainbow is red on the outside and violet on the inside. When you move, the rainbow moves too, always staying the same distance from the shadow of your head. Around midday, with the sun high, the rainbow is hard to find, or you only see it by spraying the mist low in front of your feet and looking down.'],
        ['note', '<strong>Safety</strong>: Never look straight at the sun; this experiment is done with the sun behind you. Do not spray people’s faces, power sockets, or electrical devices such as phones. Wet ground is slippery, so do not run. At midday in summer, wear a hat, drink water and keep it short.'],

        ['h2', 'What happened'],
        ['p', 'Follow one ray of sunlight into a round drop of water. As it passes from air into water it bends (<a href="/en/learn/refraction/">refraction of light</a>). It reaches the back of the drop, where part of it bounces back (<a href="/en/learn/reflection/">reflection of light</a>). As it leaves the drop for the air, it bends once more. The light comes out heading back toward the sun’s side at a slant.'],
        ['p', 'Water bends violet light slightly more than red light (<a href="/en/learn/dispersion/">dispersion of light</a>), so even light leaving the same drop goes in a slightly different direction for each color. Measured from the line that runs from the sun through your head to your shadow, red light comes out bunched up near about 42 degrees, and violet near about 40 degrees. That bunched-up light is the rainbow.'],
        ['h3', 'Why the sun has to be behind you'],
        ['p', 'Light reflected inside a drop comes back out toward the sun. To catch it, the sun must be behind you and the drops in front of you. The center of the rainbow is the point exactly opposite the sun, which is where the shadow of your head points.'],
        ['h3', 'Why it is a round arc'],
        ['p', 'The places about 42 degrees from your head’s shadow lie above it, below it, to the left and to the right. Joined up, they make a circle around the shadow. All the drops on that circle send the same color to your eye, so the rainbow looks like part of a circle. Below the ground there are no drops to send light, so normally you see only the top part of the circle: an arc.'],
        ['h3', 'Why red is on the outside'],
        ['p', 'Each drop sends all its colors out in many directions, but which color reaches your eye most strongly depends on how far the drop is from the shadow. Drops about 42 degrees from the shadow send you red light, and drops about 40 degrees away send you violet. Since 42 degrees is farther out than 40, red sits on the outside and violet on the inside. Some light also leaves at smaller angles, so the sky just inside the rainbow looks a little brighter than the sky outside it.'],
        ['h3', 'A low sun makes a high rainbow'],
        ['p', 'When the sun is close to the horizon, the shadow of your head points close to the horizon too, and the top of the rainbow rises to about 42 degrees above it. The higher the sun climbs, the further the shadow point drops below the horizon, and the rainbow sinks with it. Once the sun is more than about 42 degrees above the horizon, no rainbow can appear in the rainy sky above flat ground. That is why rainbows are rare at midday in summer. For the same reason, a morning rainbow appears in the west and an evening rainbow in the east.'],
        ['h3', 'Your own rainbow'],
        ['p', 'A rainbow is not an object sitting in one place. It is the pattern made by whichever drops happen to be at the right angle from your eye, opposite the sun. The person next to you sees light from different drops, so in a sense they see a slightly different rainbow. Walk toward it and it moves away, which is why you can never reach its end. From an airplane or a high mountain, with drops below you as well, the ground no longer cuts it off and you can sometimes see the whole circle.'],

        ['h2', 'Double rainbows'],
        ['p', 'If you are lucky, you will see a fainter second rainbow outside the first. This secondary rainbow is made by light that reflects <strong>twice</strong> inside the drop before leaving, and it sits about 51 degrees from the shadow of your head. At each reflection some light escapes from the drop, so it is fainter than the main rainbow. Its colors are also in reverse order: red on the inside and violet on the outside.'],
        ['p', 'Look at the sky between the two bows and you will see it is darker than the sky around it. Light reflected once comes out inside about 42 degrees, and light reflected twice comes out beyond about 51 degrees, so the drops in between send very little light to your eye. This band is called Alexander’s dark band, after Alexander of Aphrodisias, a Greek philosopher who described it around AD 200.'],

        ['h2', 'How many colors does a rainbow have?'],
        ['p', 'The colors of a rainbow run smoothly from red to violet with no gaps. There are countless shades between red and orange, and no fixed line where one color ends and the next begins. The “seven colors of the rainbow” are a way of naming, not a count of separate kinds of light. Newton split the spectrum into seven, adding orange and indigo, partly to match the seven notes of a musical scale, and his list became widely used. People in different places and times have counted the colors differently, and some people today leave out indigo and name six.'],

        ['h2', 'Where you see it'],
        ['ul', [
          '<strong>After a shower, morning or evening</strong>: when a shower passes and the sun comes out while it is still low, look at the sky opposite the sun. If raindrops are still in the air, a rainbow appears.',
          '<strong>Waterfalls and fountains</strong>: in the spray from falling water, you can see a rainbow even on a clear day if the sun is behind you.',
          '<strong>Garden sprinklers and sea spray</strong>: anywhere water is scattered into drops in the air, the same process can make a small rainbow.',
          '<strong>Fogbows</strong>: in fog, the droplets are so tiny that the colors smear into each other, and you may see a broad, almost white bow.',
        ]],

        ['h2', 'In the game'],
        ['p', 'PRISM, a light puzzle game by A Driven, has no raindrops and no rainbows. The closest piece to this page is the prism in chapter 3, “Disperse”. The game’s prism splits white light into red, green and blue only when it comes in through one particular face (the full rule is on the dispersion page).'],
        ['p', 'The game handles this split with a fixed rule; it does not work out how far light bends (the angle of refraction). Still, the idea that white light holds many colors and that each color can go its own way is the same idea behind a rainbow. The prism itself is covered on the <a href="/en/learn/dispersion/">dispersion of light</a> page, and boards with prisms often turn up in <a href="/en/daily/">today’s light puzzle</a>.'],
      ],
      check: [
        {
          q: 'Why do you need to stand with your back to the sun to see a rainbow?',
          a: 'Light reflected inside the drops comes back out toward the sun. The rainbow is centered on the point exactly opposite the sun, which is the shadow of your head.',
        },
        {
          q: 'Why is red on the outside of the main rainbow?',
          a: 'Red light leaves the drops bunched up about 42 degrees from the shadow of your head, and violet about 40 degrees. So the drops sending you red are farther out than the drops sending you violet, and red appears on the outside.',
        },
        {
          q: 'Why is it hard to see a rainbow at midday in summer?',
          a: 'The top of the rainbow is about 42 degrees minus the height of the sun. In most places, at midday in summer the sun is higher than about 42 degrees, so the place where the rainbow would form is below the horizon.',
        },
        {
          q: 'In a double rainbow, how does the order of colors in the outer bow compare with the inner bow?',
          a: 'It is reversed. The outer bow is made by light that reflects twice inside the drops, and it has red on the inside and violet on the outside. It is also fainter than the main bow.',
        },
      ],
      differs: [
        'The game has no water drops, and light never reflects off the back of a drop and comes back out. The path of light that makes a rainbow happens outside the game.',
        'A rainbow has many named colors, such as orange and indigo, with no gaps between them, while the game’s split gives only three colors.',
        'The game does not calculate bending angles, and split beams only travel in the four grid directions. Angles like the rainbow’s 42 degrees or 51 degrees do not exist in the game.',
        'Every beam in the game is equally bright. In a real sky the secondary bow is fainter and the band between the two bows is darker, so brightness changes from place to place.',
      ],
    },

    "ja": {
      "title": "虹",
      "seoTitle": "虹はなぜできる？雨粒の中の屈折と反射、赤が外側になるわけ | PRISM",
      "subtitle": "霧吹きで虹をつくる · 発展",
      "desc": "虹を見るにはなぜ太陽を背にしなければならないのか、なぜ丸いのか、なぜ赤が外側なのか。霧吹きで自分で虹をつくってみてから、雨粒の中を進む光の道すじをたどり、二重の虹や、真昼に虹がめったに見られないわけを説明します。",
      "definition": "虹は、太陽と反対側の空に見える弧の形をした色の帯です。ふつうに見られる虹（主虹）は、日光が雨粒に入るときに曲がり（屈折）、雨粒の奥の面で1回反射し、出るときにもう一度曲がってできます。色によって曲がり方がわずかにちがうので、色ごとに少しずつちがう角度で出ていき、色の帯に見えます。",
      "level": "小学校高学年〜中学生（10〜15歳）",
      "minutes": "20分",
      "materials": "細かい霧が出る霧吹き（なければ霧状に水をまけるホース）、晴れた日の朝か夕方近くに日の当たる庭や校庭、記録用の紙と鉛筆。",
      "curriculum": "虹だけを扱う到達目標は見つからなかったので、発展的な活動として読んでください。イングランドのKS3の光の単元では白い光とプリズムを扱い、このページはその上に雨粒の中の光の道すじを加えます。光の屈折と反射を学んだあとに続けて読むのに向いています。これはイングランドの教育課程についての記述で、日本の学年や単元とは異なる場合があります。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "晴れた日、太陽が低い時間（朝か夕方近く）に外へ出ます。虹は太陽と反対側にできるので、太陽を背にして立ち、まず地面にできた自分の影を見つけます。頭の影のところが、見える虹の中心になります。"
        ],
        [
          "ol",
          [
            "太陽を背にして、霧吹きを前方の上に向けて何回か吹き、細かい霧をつくります。ホースを使うときは、先を指で押さえて水を霧のように広げます。",
            "頭の影から約42度はなれたところを見ます。腕をまっすぐのばして指を大きく広げると、親指の先から小指の先までがおよそ20度なので、影から手2つ分ほどはなれたところです。手の大きさは人によってちがうので、だいたいの目安です。",
            "虹が見えたら、いちばん外側の色といちばん内側の色を書きとめます。",
            "横に何歩か歩いてから、もう一度吹きます。虹はその場に残るでしょうか、それとも自分といっしょに動くでしょうか。",
            "天気がよければ、真昼（とくに夏）にもやってみます。同じやり方で虹が見えるか、見えるならどのあたりかを書きとめます。"
          ]
        ],
        [
          "p",
          "たいていこうなります。虹は外側が赤、内側が紫です。自分が動くと虹もいっしょに動き、いつも頭の影から同じきょりのところにできます。太陽が高い真昼には虹がなかなか見つからないか、足もとの低いところに霧を吹いて下を見下ろしたときだけ見えます。"
        ],
        [
          "note",
          "<strong>安全</strong>：太陽を絶対に直接見ないでください。この実験は太陽を背にして行います。人の顔やコンセント、スマートフォンなどの電気製品に水をかけません。ぬれた地面はすべりやすいので走りません。夏の真昼は帽子をかぶり、水を飲み、長くいないようにします。"
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "日光の1本の光線が丸い水滴に入る道すじをたどってみます。空気から水に入るとき、光は曲がります（<a href=\"/ja/learn/refraction/\">光の屈折</a>）。水滴の奥の面に届くと、一部がはね返ります（<a href=\"/ja/learn/reflection/\">光の反射</a>）。水滴から空気へ出るとき、光はもう一度曲がります。こうして光は、太陽のある側へ斜めにもどるように出てきます。"
        ],
        [
          "p",
          "水は紫の光を赤い光よりわずかに大きく曲げます（<a href=\"/ja/learn/dispersion/\">光の分散</a>）。そのため、同じ水滴から出る光でも、色ごとに進む向きが少しずつちがいます。太陽から自分の頭を通って影へのびる線を基準にはかると、赤い光は約42度、紫の光は約40度のあたりに集中して出てきます。この集まった光が虹です。"
        ],
        [
          "h3",
          "なぜ太陽を背にしなければならないのか"
        ],
        [
          "p",
          "水滴の中で反射した光は、太陽のある側へもどるように出てきます。その光を受けるには、太陽が自分の後ろに、水滴が前になければなりません。虹の中心は太陽のちょうど反対の方向、つまり頭の影がさすところです。"
        ],
        [
          "h3",
          "なぜ丸い弧の形なのか"
        ],
        [
          "p",
          "頭の影から約42度はなれたところは、上にも下にも左にも右にもあります。それらをつなぐと、影を中心とした円になります。その円の上の水滴はみな同じ色の光を目に送るので、虹は円の一部に見えます。地面の下には光を送る水滴がないので、ふつうは円の上の部分、つまり弧だけが見えます。"
        ],
        [
          "h3",
          "なぜ赤が外側なのか"
        ],
        [
          "p",
          "1つの水滴はすべての色をいろいろな向きに送り出しますが、どの色がいちばん強く目に届くかは、その水滴が影からどれだけはなれているかで決まります。影から約42度の水滴は赤い光を、約40度の水滴は紫の光を目に送ります。42度は40度より外側なので、赤が外側、紫が内側に並びます。もっと小さい角度で出る光もあるので、虹のすぐ内側の空は外側の空より少し明るく見えます。"
        ],
        [
          "h3",
          "太陽が低いほど虹は高く"
        ],
        [
          "p",
          "太陽が地平線に近いと、頭の影がさす向きも地平線の近くになり、虹のてっぺんは地平線から約42度の高さまで上がります。太陽が高くのぼるほど、影がさす点は地平線の下へ下がり、虹もそれだけ沈みます。太陽が地平線から約42度より高くなると、平らな地面の上の雨の空には虹があらわれません。夏の真昼に虹がめったに見られないのはこのためです。同じ理由で、朝の虹は西の空に、夕方の虹は東の空に出ます。"
        ],
        [
          "h3",
          "自分だけの虹"
        ],
        [
          "p",
          "虹は、どこか1か所に置かれた物ではありません。太陽と反対側で、自分の目から見てちょうどよい角度にある水滴がつくる模様です。となりの人はちがう水滴からの光を見ているので、ある意味では少しちがう虹を見ています。近づくと虹は遠ざかるので、虹のはしにはたどり着けません。飛行機や高い山の上のように下にも水滴があるところでは、地面にさえぎられず、円全体が見えることもあります。"
        ],
        [
          "h2",
          "二重の虹"
        ],
        [
          "p",
          "運がよければ、虹の外側にうすい虹がもう1本見えます。この副虹は、光が水滴の中で<strong>2回</strong>反射してから出てできるもので、頭の影から約51度はなれたところにあらわれます。反射のたびに光の一部が水滴の外へにげるので、主虹よりうすく見えます。また色の順番が逆で、赤が内側、紫が外側です。"
        ],
        [
          "p",
          "2本の虹のあいだの空を見ると、まわりより暗くなっています。1回反射した光は約42度より内側に、2回反射した光は約51度より外側に出てくるので、そのあいだの水滴からは目に届く光がとても少ないのです。この帯は、西暦200年ごろにこれを書き記したギリシャの哲学者、アフロディシアスのアレクサンドロスの名をとって「アレキサンダーの暗帯」とよばれます。"
        ],
        [
          "h2",
          "虹は何色？"
        ],
        [
          "p",
          "虹の色は、赤から紫まで切れ目なくなめらかにつながっています。赤とだいだい色のあいだにも数えきれない色があり、どこで1つの色が終わって次の色が始まるという決まった線はありません。「虹の七色」は、光が7種類あるという意味ではなく、人による名前のつけ方です。ニュートンは、音階の7つの音に合わせることも考えて、だいだい色と藍色を加えて7色に分け、この分け方が広く使われるようになりました。国や時代によって虹の色の数え方はちがい、今では藍色を除いて6色とする人もいます。"
        ],
        [
          "h2",
          "どこで見られるか"
        ],
        [
          "ul",
          [
            "<strong>にわか雨のあとの朝や夕方</strong>：にわか雨が通りすぎ、まだ太陽が低いうちに日がさしたら、太陽と反対側の空を見ます。雨粒がまだ空中に残っていれば虹が出ます。",
            "<strong>滝と噴水</strong>：落ちる水のしぶきの中では、太陽を背にして見れば、晴れた日にも虹が見えます。",
            "<strong>庭のスプリンクラーと海のしぶき</strong>：水が粒になって空中に散らばるところなら、どこでも同じしくみで小さな虹ができることがあります。",
            "<strong>霧虹</strong>：霧の中では水滴がとても小さいので、色どうしがにじんで混ざり、ほとんど白い幅の広い虹が見えることがあります。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMには、雨粒も虹も出てきません。このページにいちばん近いピースは、第3章「分散」のプリズムです。ゲームのプリズムは、決まった1つの面から入ってきた白い光だけを、赤・緑・青に分けます（くわしいルールは光の分散のページにあります）。"
        ],
        [
          "p",
          "ゲームはこの分かれ方を決まったルールで扱うだけで、光がどれだけ曲がるか（屈折角）は計算しません。それでも「白い光の中にはたくさんの色が入っていて、色ごとに別の道を進める」という考えは、虹のもとにある考えと同じです。プリズムそのものについては<a href=\"/ja/learn/dispersion/\">光の分散</a>のページにあり、<a href=\"/ja/daily/\">今日のパズル</a>にもプリズムの入った盤面がよく出てきます。"
        ]
      ],
      "check": [
        {
          "q": "虹を見るには、なぜ太陽を背にして立たなければならないのでしょう？",
          "a": "水滴の中で反射した光は、太陽のある側へもどるように出てくるからです。虹は太陽のちょうど反対の点、つまり頭の影を中心にできます。"
        },
        {
          "q": "主虹で赤が外側にあるのはなぜでしょう？",
          "a": "赤い光は頭の影から約42度、紫の光は約40度のあたりに集中して水滴から出てきます。そのため赤を送る水滴は紫を送る水滴より外側にあり、赤が外側に見えます。"
        },
        {
          "q": "夏の真昼に虹が見えにくいのはなぜでしょう？",
          "a": "虹のてっぺんの高さは、約42度から太陽の高さを引いた角度です。多くの地域では夏の真昼に太陽が約42度より高くのぼるので、虹ができるはずの場所が地平線の下になってしまいます。"
        },
        {
          "q": "二重の虹で、外側の虹の色の順番は内側の虹とくらべてどうなっているでしょう？",
          "a": "逆になっています。外側の虹は光が水滴の中で2回反射してできるもので、赤が内側、紫が外側です。また主虹よりうすく見えます。"
        }
      ],
      "differs": [
        "ゲームには水滴がなく、光が水滴の奥の面で反射してもどってくることもありません。虹をつくる光の道すじは、ゲームの外のできごとです。",
        "虹にはだいだい色や藍色のように名前のついた色がたくさんあり、そのあいだも切れ目なくつながっていますが、ゲームで分かれる光は3色だけです。",
        "ゲームは光の曲がる角度を計算せず、分かれた光もマス目の4つの向きにしか進みません。虹の約42度や約51度のような角度はゲームにはありません。",
        "ゲームの光線はどれも同じ明るさです。実際の空では副虹のほうがうすく、2本の虹のあいだの帯が暗く見えるように、場所によって明るさが変わります。"
      ]
    },

    "zh-Hans": {
      "title": "彩虹",
      "seoTitle": "彩虹是怎样形成的？雨滴中的折射与反射，以及红色为什么在外侧 | PRISM",
      "subtitle": "用喷壶做彩虹 · 拓展内容",
      "desc": "为什么要背对太阳才能看到彩虹？彩虹为什么是圆的？为什么红色在外侧？先用喷壶自己做一道彩虹，再跟着光走进雨滴，解释双彩虹，以及为什么正午很少看到彩虹。",
      "definition": "彩虹是在太阳对面的天空中看到的一道弧形彩带。常见的彩虹（主虹）是这样形成的：阳光射入雨滴时发生偏折（折射），在雨滴背面反射一次，射出时再偏折一次。不同颜色的光偏折的程度略有不同，所以各种颜色以略微不同的角度射出，我们就看到一条条色带。",
      "level": "小学高年级 · 初中（10～15 岁）",
      "minutes": "20 分钟",
      "materials": "能喷出细雾的喷壶（没有的话，也可以用能喷成水雾的浇花水管）、晴天早上或傍晚前有阳光照到的院子或操场、记录用的纸和铅笔。",
      "curriculum": "我们没有找到专门讲彩虹的成就标准，可作为拓展活动来读。英格兰 KS3 的光单元讲白光和三棱镜，本页在此基础上进一步追踪光在雨滴中的路径。适合在学完光的折射和反射之后接着看。这是英格兰课程的说明，你所在国家的年级和单元可能不同。",
      "body": [
        [
          "h2",
          "一个小实验"
        ],
        [
          "p",
          "在晴天太阳还低的时候（早上或傍晚前）到户外去。彩虹出现在太阳的对面，所以要背对太阳站好，先找到自己在地上的影子。头部影子所在的位置，就是你将看到的彩虹的中心。"
        ],
        [
          "ol",
          [
            "背对太阳，把喷壶朝前上方连喷几下，喷出细细的水雾。用水管的话，用手指按住水管口，让水散成雾状。",
            "看离头部影子约 42 度的地方。把手臂伸直、手指张开，从拇指尖到小指尖大约是 20 度，所以大约是离影子两个手掌宽的地方。每个人的手大小不同，这只是粗略的估计。",
            "看到彩虹后，记下最外侧和最内侧的颜色。",
            "向旁边走几步，再喷一次。彩虹是留在原地，还是跟着你移动？",
            "如果天气允许，在正午（特别是夏天）再试一次。用同样的方法能看到彩虹吗？如果能，大概在哪里？"
          ]
        ],
        [
          "p",
          "通常会看到这样的结果：彩虹外侧是红色，内侧是紫色。你一移动，彩虹也跟着移动，始终在离头部影子同样远的地方。正午太阳高的时候，很难找到彩虹，或者只有把水雾喷在脚前低处、低头往下看时才能看到。"
        ],
        [
          "note",
          "<strong>安全</strong>：千万不要直视太阳，这个实验是背对太阳做的。不要朝别人的脸、电源插座或手机等电器喷水。地面湿了很滑，不要跑。夏天正午要戴帽子、多喝水，不要在外面待太久。"
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "跟着一束阳光走进一颗圆圆的水滴。光从空气进入水中时会偏折（<a href=\"/zh-Hans/learn/refraction/\">光的折射</a>）。光到达水滴背面，一部分被反射回来（<a href=\"/zh-Hans/learn/reflection/\">光的反射</a>）。光从水滴射回空气时，再偏折一次。这样，光会斜着朝太阳所在的那一侧射回去。"
        ],
        [
          "p",
          "水使紫光偏折得比红光稍多一些（<a href=\"/zh-Hans/learn/dispersion/\">光的色散</a>），所以即使是从同一颗水滴射出的光，不同颜色的方向也略有不同。以从太阳经过你的头部延伸到影子的那条线为基准来量，红光集中在约 42 度附近射出，紫光集中在约 40 度附近。这些集中的光就是彩虹。"
        ],
        [
          "h3",
          "为什么要背对太阳"
        ],
        [
          "p",
          "在水滴内反射的光会朝太阳那一侧射回来。要接收到这些光，太阳必须在你身后，水滴必须在你前面。彩虹的中心是正对着太阳的那一点，也就是你头部影子所指的地方。"
        ],
        [
          "h3",
          "为什么是圆弧形"
        ],
        [
          "p",
          "离头部影子约 42 度的位置，上下左右都有。把它们连起来，就是以影子为中心的一个圆。这个圆上的水滴都把同一种颜色的光送进你的眼睛，所以彩虹看起来是圆的一部分。地面以下没有能送光过来的水滴，所以通常只能看到圆的上半部分，也就是一道弧。"
        ],
        [
          "h3",
          "为什么红色在外侧"
        ],
        [
          "p",
          "每颗水滴都会把各种颜色的光射向许多方向，但哪种颜色最强地进入你的眼睛，取决于这颗水滴离影子有多远。离影子约 42 度的水滴把红光送进你的眼睛，约 40 度的水滴送来紫光。42 度比 40 度更靠外，所以红色在外侧，紫色在内侧。还有一些光以更小的角度射出，所以彩虹内侧的天空看起来比外侧稍亮一些。"
        ],
        [
          "h3",
          "太阳越低，彩虹越高"
        ],
        [
          "p",
          "太阳接近地平线时，头部影子所指的方向也接近地平线，彩虹顶部可以升到地平线以上约 42 度。太阳升得越高，影子所指的点就越往地平线以下降，彩虹也跟着下沉。太阳一旦高出地平线约 42 度以上，在平坦地面上方的雨天天空中就不会出现彩虹。这就是夏天正午很少看到彩虹的原因。同样的道理，早上的彩虹出现在西边的天空，傍晚的彩虹出现在东边的天空。"
        ],
        [
          "h3",
          "你自己的彩虹"
        ],
        [
          "p",
          "彩虹不是放在某个地方的物体，而是位于太阳对面、正好与你的眼睛成合适角度的那些水滴所形成的图案。站在你旁边的人看到的是来自其他水滴的光，所以在某种意义上，他看到的彩虹和你的略有不同。你朝它走过去，它就往后退，所以你永远走不到彩虹的尽头。在飞机上或高山上，下方也有水滴，彩虹不再被地面挡住，有时能看到完整的圆。"
        ],
        [
          "h2",
          "双彩虹"
        ],
        [
          "p",
          "运气好的话，你会在第一道彩虹外侧再看到一道较暗的彩虹。这道副虹是光在水滴内<strong>两次</strong>反射后射出形成的，位于离头部影子约 51 度的地方。每反射一次，都有一部分光从水滴中漏出去，所以它比主虹暗。它的颜色顺序也是反的：红色在内侧，紫色在外侧。"
        ],
        [
          "p",
          "看看两道彩虹之间的天空，会发现它比周围暗。反射一次的光在约 42 度以内射出，反射两次的光在约 51 度以外射出，所以两者之间的水滴送进你眼睛的光很少。这条带叫作“亚历山大暗带”，得名于约公元 200 年描述过它的古希腊哲学家阿佛洛狄西亚的亚历山大。"
        ],
        [
          "h2",
          "彩虹有几种颜色？"
        ],
        [
          "p",
          "彩虹的颜色从红到紫连续不断地过渡，中间没有空隙。红色和橙色之间也有数不清的颜色，没有固定的界线标明一种颜色在哪里结束、下一种颜色从哪里开始。“彩虹七色”是一种命名方式，并不是说光只有七种。牛顿把光谱分成七种颜色，加入了橙色和靛色，部分原因是为了对应音阶中的七个音，他的分法后来被广泛使用。不同地方、不同时代的人对彩虹颜色的数法不同，现在也有人去掉靛色，只说六种颜色。"
        ],
        [
          "h2",
          "在哪里能看到"
        ],
        [
          "ul",
          [
            "<strong>阵雨过后的早上或傍晚</strong>：阵雨过去，太阳还低的时候露出来，就看看太阳对面的天空。如果空中还有雨滴，就会出现彩虹。",
            "<strong>瀑布和喷泉</strong>：在落水溅起的水雾中，只要背对太阳，晴天也能看到彩虹。",
            "<strong>草坪洒水器和海浪水花</strong>：只要有水散成水滴飘在空中的地方，都可能以同样的原理形成小彩虹。",
            "<strong>雾虹</strong>：雾中的水滴非常小，各种颜色互相晕开混在一起，有时能看到一道宽宽的、几乎是白色的彩虹。"
          ]
        ],
        [
          "h2",
          "游戏里的样子"
        ],
        [
          "p",
          "A Driven 开发的光线解谜游戏 PRISM 里没有雨滴，也没有彩虹。和本页最接近的零件是第 3 章“色散”里的三棱镜。游戏里的三棱镜只有在白光从某一个特定的面射入时，才会把它分成红、绿、蓝三束（详细规则在光的色散页面里）。"
        ],
        [
          "p",
          "游戏用固定的规则处理这种分光，并不计算光偏折了多少（折射角）。不过，“白光里含有许多颜色，每种颜色可以走自己的路”这个想法，和彩虹背后的道理是一样的。三棱镜本身在<a href=\"/zh-Hans/learn/dispersion/\">光的色散</a>页面里介绍，<a href=\"/zh-Hans/daily/\">每日谜题</a>里也常有带三棱镜的关卡。"
        ]
      ],
      "check": [
        {
          "q": "为什么要背对太阳站着才能看到彩虹？",
          "a": "因为在水滴内反射的光会朝太阳那一侧射回来。彩虹以正对太阳的那一点为中心，也就是你头部的影子。"
        },
        {
          "q": "主虹为什么红色在外侧？",
          "a": "红光集中在离头部影子约 42 度的方向从水滴射出，紫光集中在约 40 度。所以送来红光的水滴比送来紫光的水滴更靠外，红色就出现在外侧。"
        },
        {
          "q": "夏天正午为什么很难看到彩虹？",
          "a": "彩虹顶部的高度大约是 42 度减去太阳的高度。在大多数地方，夏天正午太阳高于约 42 度，所以彩虹应该出现的位置落到了地平线以下。"
        },
        {
          "q": "双彩虹中，外侧那道彩虹的颜色顺序和内侧的比起来有什么不同？",
          "a": "顺序是反的。外侧的彩虹是光在水滴内反射两次形成的，红色在内侧，紫色在外侧。它也比主虹暗。"
        }
      ],
      "differs": [
        "游戏里没有水滴，光也不会在水滴背面反射后再射出来。形成彩虹的光路发生在游戏之外。",
        "彩虹有许多有名字的颜色，比如橙色和靛色，颜色之间没有空隙；而游戏里分出的光只有三种颜色。",
        "游戏不计算光偏折的角度，分出的光也只沿网格的四个方向前进。彩虹的约 42 度、约 51 度这样的角度在游戏里并不存在。",
        "游戏里每一束光都一样亮。在真实的天空中，副虹更暗，两道彩虹之间的带也更暗，亮度随位置而变化。"
      ]
    },

    "es": {
      "title": "El arcoíris",
      "seoTitle": "¿Cómo se forma el arcoíris? La luz en las gotas y el rojo por fuera | PRISM",
      "subtitle": "Haz un arcoíris con un pulverizador · tema de ampliación",
      "desc": "¿Por qué hay que tener el sol a la espalda para ver un arcoíris, por qué es redondo y por qué el rojo está por fuera? Crea tu propio arcoíris con un pulverizador y sigue la luz dentro de una gota de lluvia para entender el arcoíris doble y por qué casi no se ve al mediodía.",
      "definition": "El arcoíris es un arco de colores que se ve en el cielo, en el lado opuesto al sol. El arcoíris más común (el arcoíris primario) aparece cuando la luz del sol entra en las gotas de lluvia y se desvía (se refracta) al entrar, se refleja una vez en la parte de atrás de cada gota y vuelve a desviarse al salir. Como cada color se desvía un poco más o un poco menos que los demás, los colores salen con ángulos ligeramente distintos y vemos bandas de color.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria (de 10 a 15 años)",
      "minutes": "20 minutos",
      "materials": "Un pulverizador que haga una niebla fina (o una manguera de jardín que pueda echar el agua en forma de niebla), un patio o un campo con sol por la mañana o a última hora de la tarde, y papel y lápiz para tomar notas.",
      "curriculum": "No encontramos un estándar dedicado solo al arcoíris, así que tómalo como actividad de ampliación. En Inglaterra, la unidad de luz de KS3 trata la luz blanca y los prismas, y esta página parte de ahí para seguir la luz dentro de una gota de lluvia. Encaja bien después de que los alumnos hayan visto la refracción y la reflexión.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Sal al exterior un día soleado, cuando el sol esté bajo (por la mañana o a última hora de la tarde). El arcoíris se forma en el lado opuesto al sol, así que ponte de espaldas al sol y busca tu sombra en el suelo. La sombra de tu cabeza marca el centro de cualquier arcoíris que vayas a ver."
        ],
        [
          "ol",
          [
            "Con el sol a tu espalda, pulveriza agua varias veces hacia arriba y hacia delante para formar una niebla fina. Si usas una manguera, tapa parte de la boca con un dedo para que el agua se abra en forma de niebla.",
            "Mira a unos 42 grados de la sombra de tu cabeza. Estira el brazo y abre bien la mano: de la punta del pulgar a la punta del meñique hay unos 20 grados, así que mira a unos dos palmos de la sombra. Es solo una referencia aproximada, porque cada mano es distinta.",
            "Cuando veas el arcoíris, anota el color del borde exterior y el color del borde interior.",
            "Camina unos pasos hacia un lado y vuelve a pulverizar. ¿El arcoíris se queda en su sitio o se mueve contigo?",
            "Si el tiempo lo permite, prueba otra vez hacia el mediodía (sobre todo en verano). ¿Puedes ver un arcoíris de la misma manera? Si lo ves, ¿dónde aparece?"
          ]
        ],
        [
          "p",
          "Lo normal es que veas esto. El arcoíris es rojo por fuera y violeta por dentro. Cuando te mueves, el arcoíris se mueve contigo y siempre queda a la misma distancia de la sombra de tu cabeza. Hacia el mediodía, con el sol alto, cuesta encontrarlo, o solo lo ves si pulverizas la niebla bajo, delante de tus pies, y miras hacia abajo."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: no mires nunca directamente al sol; este experimento se hace con el sol a la espalda. No pulverices agua a la cara de nadie, a los enchufes ni a aparatos eléctricos como los móviles. El suelo mojado resbala, así que no corras. Al mediodía en verano, ponte gorra, bebe agua y no te quedes mucho tiempo al sol."
        ],
        [
          "h2",
          "Qué ha pasado"
        ],
        [
          "p",
          "Sigue un rayo de sol que entra en una gota de agua redonda. Al pasar del aire al agua se desvía (<a href=\"/es/learn/refraction/\">refracción de la luz</a>). Llega a la parte de atrás de la gota, donde una parte rebota (<a href=\"/es/learn/reflection/\">reflexión de la luz</a>). Al salir de la gota hacia el aire, se desvía otra vez. La luz sale inclinada, de vuelta hacia el lado del sol."
        ],
        [
          "p",
          "El agua desvía la luz violeta un poco más que la roja (<a href=\"/es/learn/dispersion/\">dispersión de la luz</a>), así que incluso la luz que sale de una misma gota toma una dirección un poco distinta según el color. Si medimos desde la línea que va del sol, pasando por tu cabeza, hasta tu sombra, la luz roja sale concentrada cerca de unos 42 grados, y la violeta cerca de unos 40 grados. Esa luz concentrada es el arcoíris."
        ],
        [
          "h3",
          "Por qué el sol tiene que estar a tu espalda"
        ],
        [
          "p",
          "La luz que se refleja dentro de una gota vuelve a salir hacia el sol. Para recogerla, el sol tiene que estar detrás de ti y las gotas delante. El centro del arcoíris es el punto justo opuesto al sol, que es hacia donde apunta la sombra de tu cabeza."
        ],
        [
          "h3",
          "Por qué tiene forma de arco"
        ],
        [
          "p",
          "Los puntos que están a unos 42 grados de la sombra de tu cabeza quedan por encima, por debajo, a la izquierda y a la derecha de ella. Si los unes, forman un círculo alrededor de la sombra. Todas las gotas de ese círculo envían el mismo color a tu ojo, así que el arcoíris se ve como parte de un círculo. Por debajo del suelo no hay gotas que envíen luz, por eso normalmente solo ves la parte de arriba del círculo: un arco."
        ],
        [
          "h3",
          "Por qué el rojo está por fuera"
        ],
        [
          "p",
          "Cada gota envía todos sus colores en muchas direcciones, pero el color que llega a tu ojo con más fuerza depende de lo lejos que esté la gota de la sombra. Las gotas que están a unos 42 grados de la sombra te envían luz roja, y las que están a unos 40 grados te envían luz violeta. Como 42 grados queda más afuera que 40, el rojo se sitúa por fuera y el violeta por dentro. Parte de la luz también sale con ángulos más pequeños, por eso el cielo justo dentro del arcoíris se ve un poco más claro que el de fuera."
        ],
        [
          "h3",
          "Con el sol bajo, el arcoíris sube"
        ],
        [
          "p",
          "Cuando el sol está cerca del horizonte, la sombra de tu cabeza también apunta cerca del horizonte, y la parte más alta del arcoíris sube hasta unos 42 grados por encima de él. Cuanto más sube el sol, más baja el punto de la sombra por debajo del horizonte, y el arcoíris baja con él. Cuando el sol está a más de unos 42 grados sobre el horizonte, sobre un terreno llano no puede aparecer ningún arcoíris en el cielo lluvioso. Por eso el arcoíris es raro al mediodía en verano. Por la misma razón, el arcoíris de la mañana aparece en el oeste y el de la tarde, en el este."
        ],
        [
          "h3",
          "Tu propio arcoíris"
        ],
        [
          "p",
          "El arcoíris no es un objeto que esté en un lugar fijo. Es la figura que forman las gotas que, en cada momento, están en el ángulo justo desde tu ojo, en el lado opuesto al sol. La persona que está a tu lado ve luz de otras gotas, así que en cierto modo ve un arcoíris un poco distinto. Si caminas hacia él, se aleja; por eso nunca puedes llegar a su final. Desde un avión o una montaña alta, con gotas también por debajo de ti, el suelo ya no lo corta y a veces se puede ver el círculo entero."
        ],
        [
          "h2",
          "El arcoíris doble"
        ],
        [
          "p",
          "Si tienes suerte, verás un segundo arcoíris más tenue por fuera del primero. Este arcoíris secundario lo forma la luz que se refleja <strong>dos veces</strong> dentro de la gota antes de salir, y aparece a unos 51 grados de la sombra de tu cabeza. En cada reflexión parte de la luz se escapa de la gota, por eso es más tenue que el arcoíris principal. Además, sus colores están en orden inverso: rojo por dentro y violeta por fuera."
        ],
        [
          "p",
          "Mira el cielo entre los dos arcos y verás que es más oscuro que el cielo de alrededor. La luz reflejada una vez sale por dentro de unos 42 grados, y la luz reflejada dos veces sale más allá de unos 51 grados, así que las gotas que quedan en medio envían muy poca luz a tu ojo. Esta franja se llama banda oscura de Alejandro, por Alejandro de Afrodisias, un filósofo griego que la describió hacia el año 200 d. C."
        ],
        [
          "h2",
          "¿Cuántos colores tiene el arcoíris?"
        ],
        [
          "p",
          "Los colores del arcoíris pasan del rojo al violeta de forma continua, sin saltos. Entre el rojo y el naranja hay innumerables tonos, y no existe una línea fija donde termina un color y empieza el siguiente. Los «siete colores del arcoíris» son una forma de ponerles nombre, no un recuento de tipos de luz separados. Newton dividió el espectro en siete, añadiendo el naranja y el añil, en parte para que coincidiera con las siete notas de la escala musical, y su lista se extendió mucho. En distintos lugares y épocas se han contado los colores de forma diferente, y hoy algunas personas dejan fuera el añil y nombran seis."
        ],
        [
          "h2",
          "Dónde lo ves"
        ],
        [
          "ul",
          [
            "<strong>Después de un chaparrón, por la mañana o por la tarde</strong>: cuando pasa un chaparrón y sale el sol mientras todavía está bajo, mira el cielo en el lado opuesto al sol. Si aún quedan gotas de lluvia en el aire, aparece un arcoíris.",
            "<strong>Cascadas y fuentes</strong>: en la nube de gotitas que se forma cuando cae el agua, puedes ver un arcoíris incluso en un día despejado si tienes el sol a la espalda.",
            "<strong>Aspersores de jardín y espuma del mar</strong>: en cualquier lugar donde el agua se esparce en gotas por el aire, el mismo proceso puede formar un pequeño arcoíris.",
            "<strong>Arcoíris de niebla</strong>: en la niebla, las gotitas son tan pequeñas que los colores se mezclan entre sí, y puedes ver un arco ancho y casi blanco."
          ]
        ],
        [
          "h2",
          "Una escena del juego"
        ],
        [
          "p",
          "En PRISM, el puzle de luz de A Driven, no hay gotas de lluvia ni arcoíris. La pieza más cercana a esta página es el prisma del capítulo 3, «Disperse» (dispersar). El prisma del juego divide la luz blanca en rojo, verde y azul solo cuando entra por una cara concreta (la regla completa está en la página sobre la dispersión)."
        ],
        [
          "p",
          "El juego resuelve esta división con una regla fija; no calcula cuánto se desvía la luz (el ángulo de refracción). Aun así, la idea de que la luz blanca contiene muchos colores y de que cada color puede seguir su propio camino es la misma que hay detrás del arcoíris. El prisma se explica en la página sobre la <a href=\"/es/learn/dispersion/\">dispersión de la luz</a>, y en <a href=\"/es/daily/\">el puzle de luz del día</a> aparecen a menudo niveles con prismas."
        ]
      ],
      "check": [
        {
          "q": "¿Por qué tienes que ponerte de espaldas al sol para ver un arcoíris?",
          "a": "La luz que se refleja dentro de las gotas vuelve a salir hacia el sol. El arcoíris tiene su centro en el punto justo opuesto al sol, que es la sombra de tu cabeza."
        },
        {
          "q": "¿Por qué el rojo está por fuera en el arcoíris principal?",
          "a": "La luz roja sale de las gotas concentrada a unos 42 grados de la sombra de tu cabeza, y la violeta a unos 40 grados. Así que las gotas que te envían rojo están más afuera que las que te envían violeta, y el rojo aparece por fuera."
        },
        {
          "q": "¿Por qué cuesta ver un arcoíris al mediodía en verano?",
          "a": "La parte más alta del arcoíris está a unos 42 grados menos la altura del sol. En la mayoría de los lugares, al mediodía en verano el sol está a más de unos 42 grados, así que el sitio donde se formaría el arcoíris queda por debajo del horizonte."
        },
        {
          "q": "En un arcoíris doble, ¿cómo es el orden de los colores del arco exterior comparado con el del arco interior?",
          "a": "Está invertido. El arco exterior lo forma la luz que se refleja dos veces dentro de las gotas, y tiene el rojo por dentro y el violeta por fuera. Además, es más tenue que el arco principal."
        }
      ],
      "differs": [
        "En el juego no hay gotas de agua, y la luz nunca se refleja en la parte de atrás de una gota para volver a salir. El camino de la luz que forma el arcoíris ocurre fuera del juego.",
        "El arcoíris tiene muchos colores con nombre, como el naranja y el añil, sin saltos entre ellos, mientras que la división del juego da solo tres colores.",
        "El juego no calcula ángulos de desviación, y los rayos divididos solo avanzan en las cuatro direcciones de la cuadrícula. Ángulos como los 42 o los 51 grados del arcoíris no existen en el juego.",
        "En el juego todos los rayos tienen el mismo brillo. En un cielo real, el arco secundario es más tenue y la franja entre los dos arcos es más oscura, así que el brillo cambia de un lugar a otro."
      ]
    },

    "fr": {
      "title": "L’arc-en-ciel",
      "seoTitle": "Comment se forme l’arc-en-ciel ? La lumière dans les gouttes de pluie | PRISM",
      "subtitle": "Fabriquer un arc-en-ciel avec un vaporisateur · notion d’approfondissement",
      "desc": "Pourquoi faut-il avoir le soleil dans le dos pour voir un arc-en-ciel, pourquoi est-il rond et pourquoi le rouge est-il à l’extérieur ? Fabriquez votre propre arc-en-ciel avec un vaporisateur, puis suivez la lumière dans une goutte de pluie pour comprendre le double arc-en-ciel et pourquoi on en voit rarement à midi.",
      "definition": "L’arc-en-ciel est un arc de couleurs que l’on voit dans le ciel, du côté opposé au soleil. L’arc-en-ciel le plus courant (l’arc primaire) apparaît quand la lumière du soleil entre dans les gouttes de pluie : elle est déviée (réfractée) en entrant, se réfléchit une fois sur le fond de chaque goutte, puis est de nouveau déviée en sortant. Comme chaque couleur est déviée un peu plus ou un peu moins que les autres, les couleurs ressortent avec des angles légèrement différents et l’on voit des bandes de couleurs.",
      "level": "De la fin de l’école primaire au début du collège (10 à 15 ans)",
      "minutes": "20 minutes",
      "materials": "Un vaporisateur qui produit une brume fine (ou un tuyau d’arrosage que l’on peut régler en brume), une cour ou un terrain ensoleillé le matin ou en fin d’après-midi, et du papier et un crayon pour noter.",
      "curriculum": "Nous n’avons pas trouvé d’attendu consacré uniquement à l’arc-en-ciel : lisez cette page comme une activité d’approfondissement. En Angleterre, l’unité sur la lumière du KS3 traite de la lumière blanche et des prismes, et cette page prolonge ce travail en suivant la lumière dans une goutte de pluie. Elle se place bien après l’étude de la réfraction et de la réflexion.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "Sortez par une journée ensoleillée, quand le soleil est bas dans le ciel (le matin ou en fin d’après-midi). Un arc-en-ciel se forme du côté opposé au soleil : tournez donc le dos au soleil et repérez votre ombre sur le sol. L’ombre de votre tête marque le centre de tout arc-en-ciel que vous verrez."
        ],
        [
          "ol",
          [
            "Le soleil dans le dos, vaporisez plusieurs fois vers le haut et devant vous pour former une brume fine. Avec un tuyau, appuyez un doigt sur l’embout pour que l’eau s’étale en brume.",
            "Regardez à environ 42 degrés de l’ombre de votre tête. Tendez le bras et écartez bien les doigts : du bout du pouce au bout du petit doigt, il y a à peu près 20 degrés. Regardez donc à environ deux empans de l’ombre. Ce n’est qu’un repère approximatif, car les mains ne sont pas toutes pareilles.",
            "Quand vous voyez l’arc-en-ciel, notez la couleur du bord extérieur et celle du bord intérieur.",
            "Faites quelques pas sur le côté et vaporisez de nouveau. L’arc-en-ciel reste-t-il à sa place, ou se déplace-t-il avec vous ?",
            "Si le temps le permet, recommencez vers midi (surtout en été). Voyez-vous un arc-en-ciel de la même façon ? Si oui, où ?"
          ]
        ],
        [
          "p",
          "Voici ce que l’on observe en général. L’arc-en-ciel est rouge à l’extérieur et violet à l’intérieur. Quand vous bougez, l’arc-en-ciel bouge aussi et reste toujours à la même distance de l’ombre de votre tête. Vers midi, avec le soleil haut, il est difficile à trouver, ou bien on ne le voit qu’en vaporisant la brume bas, devant ses pieds, et en regardant vers le bas."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : ne regardez jamais le soleil directement ; cette expérience se fait le soleil dans le dos. Ne vaporisez pas d’eau sur le visage de quelqu’un, sur les prises électriques ni sur les appareils électriques comme les téléphones. Le sol mouillé est glissant : ne courez pas. À midi en été, portez un chapeau, buvez de l’eau et ne restez pas trop longtemps."
        ],
        [
          "h2",
          "Que s’est-il passé ?"
        ],
        [
          "p",
          "Suivez un rayon de soleil qui entre dans une goutte d’eau ronde. En passant de l’air à l’eau, il est dévié (<a href=\"/fr/learn/refraction/\">réfraction de la lumière</a>). Il atteint le fond de la goutte, où une partie de la lumière est renvoyée (<a href=\"/fr/learn/reflection/\">réflexion de la lumière</a>). En quittant la goutte pour revenir dans l’air, il est dévié une nouvelle fois. La lumière ressort en biais, en repartant du côté du soleil."
        ],
        [
          "p",
          "L’eau dévie la lumière violette un peu plus que la lumière rouge (<a href=\"/fr/learn/dispersion/\">dispersion de la lumière</a>) : même la lumière qui sort d’une seule goutte part donc dans une direction légèrement différente selon la couleur. Si l’on mesure à partir de la ligne qui va du soleil à votre ombre en passant par votre tête, la lumière rouge ressort concentrée vers environ 42 degrés, et la lumière violette vers environ 40 degrés. C’est cette lumière concentrée qui forme l’arc-en-ciel."
        ],
        [
          "h3",
          "Pourquoi il faut avoir le soleil dans le dos"
        ],
        [
          "p",
          "La lumière réfléchie à l’intérieur d’une goutte ressort en direction du soleil. Pour la recevoir, il faut que le soleil soit derrière vous et les gouttes devant vous. Le centre de l’arc-en-ciel est le point exactement opposé au soleil, c’est-à-dire l’endroit vers lequel pointe l’ombre de votre tête."
        ],
        [
          "h3",
          "Pourquoi il a la forme d’un arc"
        ],
        [
          "p",
          "Les endroits situés à environ 42 degrés de l’ombre de votre tête se trouvent au-dessus, en dessous, à gauche et à droite de celle-ci. Reliés entre eux, ils forment un cercle autour de l’ombre. Toutes les gouttes de ce cercle envoient la même couleur à votre œil : l’arc-en-ciel ressemble donc à une partie de cercle. Sous le sol, il n’y a pas de gouttes pour envoyer de la lumière ; on ne voit donc d’habitude que le haut du cercle, c’est-à-dire un arc."
        ],
        [
          "h3",
          "Pourquoi le rouge est à l’extérieur"
        ],
        [
          "p",
          "Chaque goutte envoie toutes ses couleurs dans de nombreuses directions, mais la couleur qui atteint le plus fortement votre œil dépend de la distance entre la goutte et l’ombre. Les gouttes situées à environ 42 degrés de l’ombre vous envoient de la lumière rouge, et celles à environ 40 degrés vous envoient du violet. Comme 42 degrés est plus loin que 40, le rouge se place à l’extérieur et le violet à l’intérieur. Une partie de la lumière ressort aussi avec des angles plus petits : c’est pourquoi le ciel juste à l’intérieur de l’arc paraît un peu plus clair que le ciel à l’extérieur."
        ],
        [
          "h3",
          "Soleil bas, arc-en-ciel haut"
        ],
        [
          "p",
          "Quand le soleil est près de l’horizon, l’ombre de votre tête pointe elle aussi près de l’horizon, et le sommet de l’arc-en-ciel monte jusqu’à environ 42 degrés au-dessus. Plus le soleil monte, plus le point de l’ombre descend sous l’horizon, et l’arc-en-ciel descend avec lui. Dès que le soleil est à plus d’environ 42 degrés au-dessus de l’horizon, aucun arc-en-ciel ne peut apparaître dans le ciel pluvieux au-dessus d’un terrain plat. C’est pourquoi les arcs-en-ciel sont rares à midi en été. Pour la même raison, un arc-en-ciel du matin apparaît à l’ouest, et un arc-en-ciel du soir à l’est."
        ],
        [
          "h3",
          "Votre propre arc-en-ciel"
        ],
        [
          "p",
          "Un arc-en-ciel n’est pas un objet posé à un endroit précis. C’est la figure formée par les gouttes qui se trouvent, à ce moment-là, au bon angle par rapport à votre œil, du côté opposé au soleil. La personne à côté de vous reçoit la lumière d’autres gouttes : d’une certaine façon, elle voit un arc-en-ciel un peu différent. Si vous marchez vers lui, il s’éloigne ; c’est pourquoi on n’atteint jamais son pied. Depuis un avion ou une haute montagne, avec des gouttes aussi en dessous de vous, le sol ne le coupe plus et l’on peut parfois voir le cercle entier."
        ],
        [
          "h2",
          "Le double arc-en-ciel"
        ],
        [
          "p",
          "Avec un peu de chance, vous verrez un second arc-en-ciel, plus pâle, à l’extérieur du premier. Cet arc secondaire est formé par la lumière qui se réfléchit <strong>deux fois</strong> à l’intérieur de la goutte avant de ressortir, et il se trouve à environ 51 degrés de l’ombre de votre tête. À chaque réflexion, une partie de la lumière s’échappe de la goutte : il est donc plus pâle que l’arc principal. Ses couleurs sont aussi dans l’ordre inverse : rouge à l’intérieur et violet à l’extérieur."
        ],
        [
          "p",
          "Regardez le ciel entre les deux arcs : il est plus sombre que le ciel autour. La lumière réfléchie une fois ressort à l’intérieur d’environ 42 degrés, et la lumière réfléchie deux fois ressort au-delà d’environ 51 degrés ; les gouttes situées entre les deux envoient donc très peu de lumière vers votre œil. Cette bande s’appelle la bande sombre d’Alexandre, du nom d’Alexandre d’Aphrodise, un philosophe grec qui l’a décrite vers l’an 200 de notre ère."
        ],
        [
          "h2",
          "Combien de couleurs a l’arc-en-ciel ?"
        ],
        [
          "p",
          "Les couleurs de l’arc-en-ciel passent du rouge au violet de façon continue, sans interruption. Entre le rouge et l’orange, il existe d’innombrables nuances, et aucune ligne fixe ne marque la fin d’une couleur et le début de la suivante. Les « sept couleurs de l’arc-en-ciel » sont une façon de nommer, pas un décompte de sortes de lumière séparées. Newton a découpé le spectre en sept couleurs, en ajoutant l’orange et l’indigo, en partie pour les faire correspondre aux sept notes de la gamme musicale, et sa liste s’est largement répandue. Selon les lieux et les époques, on a compté les couleurs différemment, et certaines personnes aujourd’hui laissent de côté l’indigo et en nomment six."
        ],
        [
          "h2",
          "Où l’observer"
        ],
        [
          "ul",
          [
            "<strong>Après une averse, le matin ou le soir</strong> : quand une averse passe et que le soleil revient alors qu’il est encore bas, regardez le ciel du côté opposé au soleil. S’il reste des gouttes de pluie dans l’air, un arc-en-ciel apparaît.",
            "<strong>Cascades et fontaines</strong> : dans les gouttelettes soulevées par l’eau qui tombe, on peut voir un arc-en-ciel même par temps clair, si l’on a le soleil dans le dos.",
            "<strong>Arroseurs de jardin et embruns</strong> : partout où l’eau se disperse en gouttes dans l’air, le même phénomène peut former un petit arc-en-ciel.",
            "<strong>Arcs de brouillard</strong> : dans le brouillard, les gouttelettes sont si petites que les couleurs se mélangent entre elles, et l’on peut voir un arc large, presque blanc."
          ]
        ],
        [
          "h2",
          "Une scène du jeu"
        ],
        [
          "p",
          "Dans PRISM, le puzzle de lumière d’A Driven, il n’y a ni gouttes de pluie ni arc-en-ciel. La pièce la plus proche de cette page est le prisme du chapitre 3, « Disperse » (disperser). Le prisme du jeu sépare la lumière blanche en rouge, vert et bleu seulement quand elle entre par une face précise (la règle complète se trouve sur la page consacrée à la dispersion)."
        ],
        [
          "p",
          "Le jeu traite cette séparation avec une règle fixe ; il ne calcule pas de combien la lumière est déviée (l’angle de réfraction). Pourtant, l’idée que la lumière blanche contient de nombreuses couleurs et que chaque couleur peut suivre son propre chemin est la même que celle qui explique l’arc-en-ciel. Le prisme est présenté sur la page <a href=\"/fr/learn/dispersion/\">dispersion de la lumière</a>, et des niveaux avec des prismes reviennent souvent dans <a href=\"/fr/daily/\">le puzzle de lumière du jour</a>."
        ]
      ],
      "check": [
        {
          "q": "Pourquoi faut-il tourner le dos au soleil pour voir un arc-en-ciel ?",
          "a": "La lumière réfléchie à l’intérieur des gouttes ressort en direction du soleil. L’arc-en-ciel est centré sur le point exactement opposé au soleil, c’est-à-dire l’ombre de votre tête."
        },
        {
          "q": "Pourquoi le rouge est-il à l’extérieur de l’arc principal ?",
          "a": "La lumière rouge sort des gouttes concentrée à environ 42 degrés de l’ombre de votre tête, et la lumière violette à environ 40 degrés. Les gouttes qui vous envoient du rouge sont donc plus à l’extérieur que celles qui vous envoient du violet, et le rouge apparaît à l’extérieur."
        },
        {
          "q": "Pourquoi est-il difficile de voir un arc-en-ciel à midi en été ?",
          "a": "La hauteur du sommet de l’arc-en-ciel vaut environ 42 degrés moins la hauteur du soleil. Dans la plupart des régions, à midi en été, le soleil est à plus d’environ 42 degrés : l’endroit où l’arc-en-ciel se formerait se trouve donc sous l’horizon."
        },
        {
          "q": "Dans un double arc-en-ciel, comment l’ordre des couleurs de l’arc extérieur se compare-t-il à celui de l’arc intérieur ?",
          "a": "Il est inversé. L’arc extérieur est formé par la lumière qui se réfléchit deux fois à l’intérieur des gouttes ; il a le rouge à l’intérieur et le violet à l’extérieur. Il est aussi plus pâle que l’arc principal."
        }
      ],
      "differs": [
        "Le jeu n’a pas de gouttes d’eau, et la lumière ne s’y réfléchit jamais sur le fond d’une goutte pour ressortir. Le trajet de la lumière qui forme l’arc-en-ciel se passe en dehors du jeu.",
        "Un arc-en-ciel a de nombreuses couleurs nommées, comme l’orange et l’indigo, sans interruption entre elles, alors que la séparation du jeu ne donne que trois couleurs.",
        "Le jeu ne calcule pas d’angles de déviation, et les faisceaux séparés ne vont que dans les quatre directions de la grille. Des angles comme les 42 ou 51 degrés de l’arc-en-ciel n’existent pas dans le jeu.",
        "Dans le jeu, tous les faisceaux ont la même luminosité. Dans un vrai ciel, l’arc secondaire est plus pâle et la bande entre les deux arcs est plus sombre : la luminosité varie d’un endroit à l’autre."
      ]
    },

    "id": {
      "title": "Pelangi",
      "seoTitle": "Bagaimana pelangi terbentuk? Cahaya di dalam tetes hujan dan mengapa merah di luar | PRISM",
      "subtitle": "Membuat pelangi dengan botol semprot · topik pengayaan",
      "desc": "Mengapa matahari harus berada di belakangmu agar kamu bisa melihat pelangi, mengapa pelangi berbentuk bulat, dan mengapa warna merah ada di sisi luar? Buat pelangimu sendiri dengan botol semprot, lalu ikuti jalan cahaya di dalam tetes hujan untuk menjelaskan pelangi ganda dan mengapa pelangi jarang terlihat pada tengah hari.",
      "definition": "Pelangi adalah busur warna-warni yang terlihat di langit pada sisi yang berlawanan dengan matahari. Pelangi yang biasa kita lihat (pelangi primer) muncul ketika cahaya matahari masuk ke tetes hujan, dibelokkan (dibiaskan) saat masuk, dipantulkan satu kali oleh bagian belakang tetes, lalu dibelokkan lagi saat keluar. Karena setiap warna dibelokkan dengan besar yang sedikit berbeda, warna-warna itu keluar dengan sudut yang sedikit berbeda, sehingga kita melihat pita-pita warna.",
      "level": "SD kelas atas sampai SMP (usia 10 sampai 15 tahun)",
      "minutes": "20 menit",
      "materials": "Botol semprot yang menghasilkan kabut halus (atau selang taman yang bisa diatur menjadi semprotan kabut), halaman atau lapangan yang terkena sinar matahari pada pagi atau sore hari, serta kertas dan pensil untuk mencatat.",
      "curriculum": "Kami tidak menemukan capaian pembelajaran yang khusus membahas pelangi, jadi gunakan halaman ini sebagai kegiatan pengayaan. Unit cahaya KS3 di Inggris (England) membahas cahaya putih dan prisma, dan halaman ini melanjutkannya dengan mengikuti jalan cahaya di dalam tetes hujan. Halaman ini paling cocok dipelajari setelah siswa mengenal pembiasan dan pemantulan.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Keluarlah pada hari yang cerah saat matahari masih rendah di langit (pagi atau sore hari). Pelangi terbentuk di sisi yang berlawanan dengan matahari, jadi berdirilah membelakangi matahari dan cari bayanganmu di tanah. Bayangan kepalamu menandai pusat pelangi yang akan kamu lihat."
        ],
        [
          "ol",
          [
            "Dengan matahari di belakangmu, semprotkan botol ke atas dan ke depan beberapa kali untuk membuat kabut halus. Jika memakai selang, tutup sebagian ujungnya dengan jari agar airnya menyebar menjadi kabut.",
            "Lihatlah ke arah yang berjarak sekitar 42 derajat dari bayangan kepalamu. Rentangkan lenganmu dan buka jari-jarimu lebar-lebar: dari ujung ibu jari sampai ujung kelingking kira-kira 20 derajat, jadi lihatlah sekitar dua jengkal dari bayangan. Ini hanya perkiraan kasar, karena ukuran tangan setiap orang berbeda.",
            "Saat kamu melihat pelangi, catat warna di tepi luar dan warna di tepi dalam.",
            "Berjalanlah beberapa langkah ke samping dan semprotkan lagi. Apakah pelangi tetap di tempatnya, atau ikut bergerak bersamamu?",
            "Jika cuaca memungkinkan, coba lagi sekitar tengah hari (saat matahari tinggi). Apakah kamu bisa melihat pelangi dengan cara yang sama? Jika bisa, di mana?"
          ]
        ],
        [
          "p",
          "Biasanya kamu akan melihat hal berikut. Pelangi berwarna merah di sisi luar dan ungu di sisi dalam. Saat kamu bergerak, pelangi ikut bergerak dan selalu berada pada jarak yang sama dari bayangan kepalamu. Sekitar tengah hari, ketika matahari tinggi, pelangi sulit ditemukan, atau hanya terlihat jika kamu menyemprotkan kabut rendah di depan kakimu dan melihat ke bawah."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: jangan pernah menatap matahari secara langsung; percobaan ini dilakukan dengan matahari di belakangmu. Jangan menyemprot wajah orang, stopkontak, atau alat listrik seperti ponsel. Tanah yang basah licin, jadi jangan berlari. Pada tengah hari yang terik, pakai topi, minum air, dan jangan terlalu lama."
        ],
        [
          "h2",
          "Apa yang terjadi"
        ],
        [
          "p",
          "Ikuti satu berkas sinar matahari yang masuk ke tetes air yang bulat. Saat berpindah dari udara ke air, sinar itu dibelokkan (<a href=\"/id/learn/refraction/\">pembiasan cahaya</a>). Sinar itu sampai di bagian belakang tetes, dan sebagian dipantulkan kembali (<a href=\"/id/learn/reflection/\">pemantulan cahaya</a>). Saat keluar dari tetes ke udara, sinar itu dibelokkan sekali lagi. Cahaya keluar dengan arah miring, kembali ke sisi tempat matahari berada."
        ],
        [
          "p",
          "Air membelokkan cahaya ungu sedikit lebih banyak daripada cahaya merah (<a href=\"/id/learn/dispersion/\">dispersi cahaya</a>), sehingga cahaya yang keluar dari tetes yang sama pun bergerak ke arah yang sedikit berbeda untuk setiap warna. Jika diukur dari garis yang ditarik dari matahari melalui kepalamu ke bayanganmu, cahaya merah keluar berkumpul di dekat sekitar 42 derajat, dan cahaya ungu di dekat sekitar 40 derajat. Cahaya yang berkumpul itulah pelangi."
        ],
        [
          "h3",
          "Mengapa matahari harus di belakangmu"
        ],
        [
          "p",
          "Cahaya yang dipantulkan di dalam tetes keluar lagi ke arah matahari. Untuk menangkapnya, matahari harus berada di belakangmu dan tetes air di depanmu. Pusat pelangi adalah titik yang tepat berlawanan dengan matahari, yaitu tempat yang ditunjuk bayangan kepalamu."
        ],
        [
          "h3",
          "Mengapa bentuknya busur bulat"
        ],
        [
          "p",
          "Tempat-tempat yang berjarak sekitar 42 derajat dari bayangan kepalamu ada di atasnya, di bawahnya, di kirinya, dan di kanannya. Jika dihubungkan, tempat-tempat itu membentuk lingkaran di sekeliling bayangan. Semua tetes pada lingkaran itu mengirimkan warna yang sama ke matamu, sehingga pelangi tampak seperti bagian dari lingkaran. Di bawah permukaan tanah tidak ada tetes air yang mengirimkan cahaya, jadi biasanya kamu hanya melihat bagian atas lingkaran itu: sebuah busur."
        ],
        [
          "h3",
          "Mengapa merah ada di sisi luar"
        ],
        [
          "p",
          "Setiap tetes mengirimkan semua warnanya ke banyak arah, tetapi warna mana yang paling kuat sampai ke matamu bergantung pada jarak tetes itu dari bayangan. Tetes yang berjarak sekitar 42 derajat dari bayangan mengirimkan cahaya merah kepadamu, dan tetes yang berjarak sekitar 40 derajat mengirimkan cahaya ungu. Karena 42 derajat lebih jauh ke luar daripada 40 derajat, merah berada di sisi luar dan ungu di sisi dalam. Sebagian cahaya juga keluar dengan sudut yang lebih kecil, sehingga langit tepat di sebelah dalam pelangi tampak sedikit lebih terang daripada langit di luarnya."
        ],
        [
          "h3",
          "Matahari rendah, pelangi tinggi"
        ],
        [
          "p",
          "Saat matahari dekat dengan cakrawala, bayangan kepalamu juga menunjuk ke dekat cakrawala, dan puncak pelangi naik sampai sekitar 42 derajat di atasnya. Makin tinggi matahari naik, makin jauh titik bayangan itu turun di bawah cakrawala, dan pelangi ikut turun. Jika matahari lebih tinggi dari sekitar 42 derajat di atas cakrawala, pelangi tidak dapat muncul di langit hujan di atas tanah yang datar. Itulah sebabnya pelangi jarang terlihat pada tengah hari; di daerah tropis seperti Indonesia, matahari tengah hari hampir sepanjang tahun lebih tinggi dari itu. Dengan alasan yang sama, pelangi pagi muncul di barat dan pelangi sore muncul di timur."
        ],
        [
          "h3",
          "Pelangimu sendiri"
        ],
        [
          "p",
          "Pelangi bukanlah benda yang diam di satu tempat. Pelangi adalah pola yang dibentuk oleh tetes-tetes yang kebetulan berada pada sudut yang tepat dari matamu, di arah yang berlawanan dengan matahari. Orang di sebelahmu melihat cahaya dari tetes-tetes yang berbeda, jadi dalam arti tertentu ia melihat pelangi yang sedikit berbeda. Jika kamu berjalan mendekatinya, pelangi itu menjauh, karena itu kamu tidak pernah bisa mencapai ujungnya. Dari pesawat atau gunung yang tinggi, ketika ada tetes air juga di bawahmu, tanah tidak lagi memotongnya dan kadang kamu bisa melihat lingkaran penuh."
        ],
        [
          "h2",
          "Pelangi ganda"
        ],
        [
          "p",
          "Jika beruntung, kamu akan melihat pelangi kedua yang lebih redup di luar pelangi pertama. Pelangi sekunder ini dibentuk oleh cahaya yang dipantulkan <strong>dua kali</strong> di dalam tetes sebelum keluar, dan letaknya sekitar 51 derajat dari bayangan kepalamu. Pada setiap pemantulan, sebagian cahaya lolos keluar dari tetes, sehingga pelangi ini lebih redup daripada pelangi utama. Urutan warnanya juga terbalik: merah di sisi dalam dan ungu di sisi luar."
        ],
        [
          "p",
          "Perhatikan langit di antara kedua busur, dan kamu akan melihat bahwa langit di situ lebih gelap daripada langit di sekitarnya. Cahaya yang dipantulkan sekali keluar di sebelah dalam sekitar 42 derajat, dan cahaya yang dipantulkan dua kali keluar di sebelah luar sekitar 51 derajat, sehingga tetes-tetes di antaranya hanya mengirimkan sangat sedikit cahaya ke matamu. Pita ini disebut pita gelap Alexander, dari nama Alexander dari Aphrodisias, seorang filsuf Yunani yang menggambarkannya sekitar tahun 200 M."
        ],
        [
          "h2",
          "Berapa banyak warna pelangi?"
        ],
        [
          "p",
          "Warna pelangi berubah dengan mulus dari merah sampai ungu tanpa celah. Ada tak terhitung banyaknya nuansa di antara merah dan jingga, dan tidak ada garis pasti tempat satu warna berakhir dan warna berikutnya dimulai. “Tujuh warna pelangi” adalah cara memberi nama, bukan hitungan jenis cahaya yang terpisah. Newton membagi spektrum menjadi tujuh, dengan menambahkan jingga dan nila, sebagian agar cocok dengan tujuh nada dalam tangga nada musik, dan daftarnya menjadi banyak dipakai. Orang di tempat dan zaman yang berbeda menghitung warna pelangi dengan cara yang berbeda, dan sebagian orang sekarang tidak memasukkan nila sehingga menyebut enam warna."
        ],
        [
          "h2",
          "Di mana kamu bisa melihatnya"
        ],
        [
          "ul",
          [
            "<strong>Setelah hujan, pagi atau sore hari</strong>: saat hujan reda dan matahari muncul ketika masih rendah, lihatlah langit di arah yang berlawanan dengan matahari. Jika masih ada tetes hujan di udara, pelangi akan muncul.",
            "<strong>Air terjun dan air mancur</strong>: di percikan air yang jatuh, kamu bisa melihat pelangi bahkan pada hari yang cerah jika matahari ada di belakangmu.",
            "<strong>Penyiram taman dan percikan ombak</strong>: di mana pun air tersebar menjadi tetes-tetes di udara, proses yang sama bisa membentuk pelangi kecil.",
            "<strong>Pelangi kabut</strong>: di dalam kabut, tetes-tetesnya sangat kecil sehingga warna-warnanya saling membaur, dan kamu mungkin melihat busur lebar yang hampir putih."
          ]
        ],
        [
          "h2",
          "Di dalam game"
        ],
        [
          "p",
          "PRISM, puzzle cahaya buatan A Driven, tidak memiliki tetes hujan maupun pelangi. Bagian yang paling dekat dengan halaman ini adalah prisma di bab 3, “Disperse” (menyebar). Prisma di dalam game menguraikan cahaya putih menjadi merah, hijau, dan biru hanya jika cahaya itu masuk melalui satu sisi tertentu (aturan lengkapnya ada di halaman dispersi)."
        ],
        [
          "p",
          "Game ini menangani penguraian tersebut dengan aturan yang tetap; game tidak menghitung seberapa jauh cahaya dibelokkan (sudut bias). Meski begitu, gagasan bahwa cahaya putih mengandung banyak warna dan setiap warna bisa menempuh jalannya sendiri adalah gagasan yang sama di balik pelangi. Prisma itu sendiri dibahas di halaman <a href=\"/id/learn/dispersion/\">dispersi cahaya</a>, dan papan dengan prisma sering muncul di <a href=\"/id/daily/\">puzzle cahaya hari ini</a>."
        ]
      ],
      "check": [
        {
          "q": "Mengapa kamu harus berdiri membelakangi matahari untuk melihat pelangi?",
          "a": "Cahaya yang dipantulkan di dalam tetes keluar lagi ke arah matahari. Pusat pelangi adalah titik yang tepat berlawanan dengan matahari, yaitu bayangan kepalamu."
        },
        {
          "q": "Mengapa merah ada di sisi luar pelangi utama?",
          "a": "Cahaya merah keluar dari tetes dengan berkumpul di sekitar 42 derajat dari bayangan kepalamu, dan ungu di sekitar 40 derajat. Jadi tetes yang mengirimkan merah kepadamu berada lebih jauh ke luar daripada tetes yang mengirimkan ungu, sehingga merah tampak di sisi luar."
        },
        {
          "q": "Mengapa pelangi sulit terlihat pada tengah hari?",
          "a": "Tinggi puncak pelangi kira-kira 42 derajat dikurangi tinggi matahari. Pada tengah hari matahari biasanya lebih tinggi dari sekitar 42 derajat (di daerah tropis seperti Indonesia, hampir sepanjang tahun), sehingga tempat terbentuknya pelangi berada di bawah cakrawala."
        },
        {
          "q": "Pada pelangi ganda, bagaimana urutan warna busur luar dibandingkan dengan busur dalam?",
          "a": "Urutannya terbalik. Busur luar dibentuk oleh cahaya yang dipantulkan dua kali di dalam tetes, dengan merah di sisi dalam dan ungu di sisi luar. Busur ini juga lebih redup daripada busur utama."
        }
      ],
      "differs": [
        "Di dalam game tidak ada tetes air, dan cahaya tidak pernah dipantulkan oleh bagian belakang tetes lalu keluar lagi. Jalan cahaya yang membentuk pelangi terjadi di luar game.",
        "Pelangi memiliki banyak warna yang diberi nama, seperti jingga dan nila, tanpa celah di antaranya, sedangkan penguraian di dalam game hanya menghasilkan tiga warna.",
        "Game tidak menghitung sudut pembelokan, dan berkas yang terurai hanya bergerak ke empat arah petak. Sudut seperti 42 derajat atau 51 derajat pada pelangi tidak ada di dalam game.",
        "Setiap berkas di dalam game sama terangnya. Di langit sungguhan, busur sekunder lebih redup dan pita di antara kedua busur lebih gelap, jadi kecerahan berubah dari satu tempat ke tempat lain."
      ]
    },

    "de": {
      "title": "Der Regenbogen",
      "seoTitle": "Wie entsteht ein Regenbogen? Licht im Tropfen und warum Rot außen ist | PRISM",
      "subtitle": "Einen Regenbogen mit der Sprühflasche machen · Vertiefung",
      "desc": "Warum musst du die Sonne im Rücken haben, um einen Regenbogen zu sehen, warum ist er rund und warum ist Rot außen? Mach mit einer Sprühflasche deinen eigenen Regenbogen und verfolge dann das Licht durch einen Regentropfen, um den doppelten Regenbogen zu verstehen und warum man mittags kaum Regenbögen sieht.",
      "definition": "Ein Regenbogen ist ein farbiger Bogen, den man am Himmel auf der der Sonne gegenüberliegenden Seite sieht. Der häufigste Regenbogen (der Hauptregenbogen) entsteht, wenn Sonnenlicht in Regentropfen eintritt: Es wird beim Eintritt abgelenkt (gebrochen), einmal an der Rückseite jedes Tropfens reflektiert und beim Austritt noch einmal abgelenkt. Weil jede Farbe ein wenig stärker oder schwächer abgelenkt wird, treten die Farben unter leicht verschiedenen Winkeln aus, und wir sehen farbige Streifen.",
      "level": "Ende der Grundschule bis Anfang der Sekundarstufe I (10 bis 15 Jahre)",
      "minutes": "20 Minuten",
      "materials": "Eine Sprühflasche, die feinen Nebel macht (oder ein Gartenschlauch, den man auf Sprühnebel stellen kann), ein sonniger Hof oder Schulhof am Morgen oder späten Nachmittag sowie Papier und Bleistift für Notizen.",
      "curriculum": "Wir haben kein Lernziel nur zum Regenbogen gefunden, deshalb kannst du diese Seite als Vertiefung nutzen. In England behandelt die Lichteinheit von KS3 weißes Licht und Prismen, und diese Seite baut darauf auf, indem sie das Licht durch einen Regentropfen verfolgt. Sie passt gut, nachdem Brechung und Reflexion behandelt wurden.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Geh an einem sonnigen Tag nach draußen, wenn die Sonne tief steht (am Morgen oder am späten Nachmittag). Ein Regenbogen entsteht auf der Seite, die der Sonne gegenüberliegt. Stell dich also mit dem Rücken zur Sonne und such deinen Schatten auf dem Boden. Der Schatten deines Kopfes markiert die Mitte jedes Regenbogens, den du sehen wirst."
        ],
        [
          "ol",
          [
            "Mit der Sonne im Rücken sprühst du mehrmals schräg nach oben vor dich, sodass ein feiner Nebel entsteht. Mit einem Schlauch hältst du einen Finger auf die Öffnung, damit sich das Wasser zu Nebel verteilt.",
            "Schau etwa 42 Grad vom Schatten deines Kopfes weg. Streck den Arm aus und spreize die Finger weit: Von der Daumenspitze bis zur Spitze des kleinen Fingers sind es ungefähr 20 Grad. Schau also etwa zwei Handspannen vom Schatten entfernt. Das ist nur ein grober Richtwert, denn Hände sind verschieden.",
            "Wenn du den Regenbogen siehst, schreib die Farbe am äußeren Rand und die Farbe am inneren Rand auf.",
            "Geh ein paar Schritte zur Seite und sprüh noch einmal. Bleibt der Regenbogen an seiner Stelle, oder wandert er mit dir mit?",
            "Wenn das Wetter mitspielt, versuch es noch einmal gegen Mittag (vor allem im Sommer). Siehst du auf dieselbe Weise einen Regenbogen? Wenn ja, wo?"
          ]
        ],
        [
          "p",
          "Meistens siehst du Folgendes. Der Regenbogen ist außen rot und innen violett. Wenn du dich bewegst, bewegt sich der Regenbogen mit und bleibt immer im gleichen Abstand zum Schatten deines Kopfes. Gegen Mittag, wenn die Sonne hoch steht, ist er schwer zu finden, oder du siehst ihn nur, wenn du den Nebel tief vor deine Füße sprühst und nach unten schaust."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Schau niemals direkt in die Sonne; dieser Versuch wird mit der Sonne im Rücken gemacht. Sprüh kein Wasser in Gesichter, auf Steckdosen oder auf elektrische Geräte wie Handys. Nasser Boden ist rutschig, also nicht rennen. Im Sommer zur Mittagszeit eine Mütze aufsetzen, Wasser trinken und nicht zu lange draußen bleiben."
        ],
        [
          "h2",
          "Was ist passiert?"
        ],
        [
          "p",
          "Verfolge einen Sonnenstrahl, der in einen runden Wassertropfen eintritt. Beim Übergang von Luft in Wasser wird er abgelenkt (<a href=\"/de/learn/refraction/\">Brechung des Lichts</a>). Er erreicht die Rückseite des Tropfens, wo ein Teil zurückgeworfen wird (<a href=\"/de/learn/reflection/\">Reflexion des Lichts</a>). Beim Austritt aus dem Tropfen in die Luft wird er noch einmal abgelenkt. Das Licht kommt schräg heraus und läuft zurück zur Seite der Sonne."
        ],
        [
          "p",
          "Wasser lenkt violettes Licht etwas stärker ab als rotes (<a href=\"/de/learn/dispersion/\">Dispersion des Lichts</a>). Deshalb läuft selbst das Licht, das aus demselben Tropfen kommt, für jede Farbe in eine leicht andere Richtung. Misst man von der Linie aus, die von der Sonne durch deinen Kopf zu deinem Schatten führt, tritt rotes Licht gebündelt bei etwa 42 Grad aus und violettes bei etwa 40 Grad. Dieses gebündelte Licht ist der Regenbogen."
        ],
        [
          "h3",
          "Warum die Sonne hinter dir sein muss"
        ],
        [
          "p",
          "Licht, das in einem Tropfen reflektiert wird, kommt in Richtung Sonne wieder heraus. Um es aufzufangen, muss die Sonne hinter dir und müssen die Tropfen vor dir sein. Die Mitte des Regenbogens ist der Punkt genau gegenüber der Sonne, also dort, wohin der Schatten deines Kopfes zeigt."
        ],
        [
          "h3",
          "Warum er ein runder Bogen ist"
        ],
        [
          "p",
          "Die Stellen, die etwa 42 Grad vom Schatten deines Kopfes entfernt sind, liegen darüber, darunter, links und rechts davon. Verbindet man sie, ergibt sich ein Kreis um den Schatten. Alle Tropfen auf diesem Kreis schicken dieselbe Farbe in dein Auge, deshalb sieht der Regenbogen wie ein Teil eines Kreises aus. Unter dem Boden gibt es keine Tropfen, die Licht schicken könnten, daher siehst du normalerweise nur den oberen Teil des Kreises: einen Bogen."
        ],
        [
          "h3",
          "Warum Rot außen ist"
        ],
        [
          "p",
          "Jeder Tropfen schickt alle seine Farben in viele Richtungen, aber welche Farbe am stärksten in dein Auge gelangt, hängt davon ab, wie weit der Tropfen vom Schatten entfernt ist. Tropfen etwa 42 Grad vom Schatten entfernt schicken dir rotes Licht, Tropfen etwa 40 Grad entfernt violettes. Da 42 Grad weiter außen liegt als 40, steht Rot außen und Violett innen. Ein Teil des Lichts tritt auch unter kleineren Winkeln aus, deshalb wirkt der Himmel direkt innerhalb des Regenbogens etwas heller als außerhalb."
        ],
        [
          "h3",
          "Tiefe Sonne, hoher Regenbogen"
        ],
        [
          "p",
          "Steht die Sonne nahe am Horizont, zeigt auch der Schatten deines Kopfes nahe an den Horizont, und der Scheitel des Regenbogens steigt bis etwa 42 Grad darüber. Je höher die Sonne steigt, desto weiter sinkt der Schattenpunkt unter den Horizont, und der Regenbogen sinkt mit. Steht die Sonne mehr als etwa 42 Grad über dem Horizont, kann über flachem Gelände kein Regenbogen am regnerischen Himmel erscheinen. Deshalb sind Regenbögen im Sommer zur Mittagszeit selten. Aus demselben Grund steht ein Regenbogen am Morgen im Westen und am Abend im Osten."
        ],
        [
          "h3",
          "Dein eigener Regenbogen"
        ],
        [
          "p",
          "Ein Regenbogen ist kein Gegenstand, der an einem festen Ort steht. Er ist das Bild, das die Tropfen ergeben, die gerade im richtigen Winkel zu deinem Auge stehen, gegenüber der Sonne. Die Person neben dir bekommt Licht von anderen Tropfen und sieht in gewissem Sinn einen etwas anderen Regenbogen. Gehst du auf ihn zu, weicht er zurück; deshalb kannst du sein Ende nie erreichen. Aus einem Flugzeug oder von einem hohen Berg aus, wenn auch unter dir Tropfen sind, schneidet der Boden ihn nicht mehr ab, und manchmal sieht man den ganzen Kreis."
        ],
        [
          "h2",
          "Der doppelte Regenbogen"
        ],
        [
          "p",
          "Mit etwas Glück siehst du außerhalb des ersten einen zweiten, blasseren Regenbogen. Dieser Nebenregenbogen entsteht durch Licht, das im Tropfen <strong>zweimal</strong> reflektiert wird, bevor es austritt, und er liegt etwa 51 Grad vom Schatten deines Kopfes entfernt. Bei jeder Reflexion entweicht ein Teil des Lichts aus dem Tropfen, deshalb ist er blasser als der Hauptregenbogen. Außerdem sind seine Farben umgekehrt angeordnet: Rot innen und Violett außen."
        ],
        [
          "p",
          "Schau dir den Himmel zwischen den beiden Bögen an: Er ist dunkler als der Himmel ringsum. Einmal reflektiertes Licht tritt innerhalb von etwa 42 Grad aus, zweimal reflektiertes Licht jenseits von etwa 51 Grad. Die Tropfen dazwischen schicken deshalb nur sehr wenig Licht in dein Auge. Dieser Streifen heißt Alexanders dunkles Band, nach Alexander von Aphrodisias, einem griechischen Philosophen, der ihn um 200 n. Chr. beschrieb."
        ],
        [
          "h2",
          "Wie viele Farben hat ein Regenbogen?"
        ],
        [
          "p",
          "Die Farben des Regenbogens gehen ohne Lücken fließend von Rot nach Violett über. Zwischen Rot und Orange gibt es unzählige Farbtöne, und es gibt keine feste Linie, an der eine Farbe endet und die nächste beginnt. Die „sieben Farben des Regenbogens“ sind eine Art, Namen zu vergeben, keine Zählung getrennter Lichtsorten. Newton teilte das Spektrum in sieben Farben ein und fügte Orange und Indigo hinzu, teils damit es zu den sieben Tönen einer Tonleiter passte, und seine Liste verbreitete sich stark. An verschiedenen Orten und zu verschiedenen Zeiten hat man die Farben unterschiedlich gezählt, und manche lassen heute Indigo weg und nennen sechs."
        ],
        [
          "h2",
          "Wo du ihn siehst"
        ],
        [
          "ul",
          [
            "<strong>Nach einem Schauer, morgens oder abends</strong>: Wenn ein Schauer vorüberzieht und die Sonne herauskommt, solange sie noch tief steht, schau auf den Himmel gegenüber der Sonne. Sind noch Regentropfen in der Luft, erscheint ein Regenbogen.",
            "<strong>Wasserfälle und Springbrunnen</strong>: In der Gischt von fallendem Wasser kannst du auch bei klarem Himmel einen Regenbogen sehen, wenn die Sonne hinter dir steht.",
            "<strong>Rasensprenger und Meeresgischt</strong>: Überall, wo Wasser in Tropfen in der Luft verteilt wird, kann auf dieselbe Weise ein kleiner Regenbogen entstehen.",
            "<strong>Nebelbögen</strong>: Im Nebel sind die Tröpfchen so winzig, dass die Farben ineinander verschwimmen, und du siehst vielleicht einen breiten, fast weißen Bogen."
          ]
        ],
        [
          "h2",
          "Eine Szene aus dem Spiel"
        ],
        [
          "p",
          "In PRISM, dem Lichträtsel von A Driven, gibt es keine Regentropfen und keine Regenbögen. Das Teil, das dieser Seite am nächsten kommt, ist das Prisma in Kapitel 3 „Disperse“ (zerstreuen). Das Prisma im Spiel teilt weißes Licht nur dann in Rot, Grün und Blau, wenn es durch eine bestimmte Fläche eintritt (die vollständige Regel steht auf der Seite zur Dispersion)."
        ],
        [
          "p",
          "Das Spiel behandelt diese Aufteilung mit einer festen Regel; es berechnet nicht, wie stark das Licht abgelenkt wird (den Brechungswinkel). Trotzdem ist die Idee, dass weißes Licht viele Farben enthält und jede Farbe ihren eigenen Weg nehmen kann, dieselbe wie beim Regenbogen. Das Prisma selbst wird auf der Seite <a href=\"/de/learn/dispersion/\">Dispersion des Lichts</a> erklärt, und Levels mit Prismen kommen im <a href=\"/de/daily/\">Lichträtsel des Tages</a> oft vor."
        ]
      ],
      "check": [
        {
          "q": "Warum musst du dich mit dem Rücken zur Sonne stellen, um einen Regenbogen zu sehen?",
          "a": "Licht, das in den Tropfen reflektiert wird, kommt in Richtung Sonne wieder heraus. Die Mitte des Regenbogens liegt im Punkt genau gegenüber der Sonne, also im Schatten deines Kopfes."
        },
        {
          "q": "Warum ist Rot beim Hauptregenbogen außen?",
          "a": "Rotes Licht tritt gebündelt etwa 42 Grad vom Schatten deines Kopfes entfernt aus den Tropfen aus, violettes etwa 40 Grad. Die Tropfen, die dir Rot schicken, liegen also weiter außen als die, die dir Violett schicken, und Rot erscheint außen."
        },
        {
          "q": "Warum sieht man im Sommer zur Mittagszeit nur schwer einen Regenbogen?",
          "a": "Der Scheitel des Regenbogens liegt bei etwa 42 Grad minus der Höhe der Sonne. An den meisten Orten steht die Sonne im Sommer mittags höher als etwa 42 Grad, deshalb liegt die Stelle, an der der Regenbogen entstehen würde, unter dem Horizont."
        },
        {
          "q": "Wie unterscheidet sich bei einem doppelten Regenbogen die Reihenfolge der Farben im äußeren Bogen von der im inneren?",
          "a": "Sie ist umgekehrt. Der äußere Bogen entsteht durch Licht, das in den Tropfen zweimal reflektiert wird, und hat Rot innen und Violett außen. Außerdem ist er blasser als der Hauptbogen."
        }
      ],
      "differs": [
        "Im Spiel gibt es keine Wassertropfen, und Licht wird nie an der Rückseite eines Tropfens reflektiert und kommt wieder heraus. Der Lichtweg, der einen Regenbogen erzeugt, liegt außerhalb des Spiels.",
        "Ein Regenbogen hat viele benannte Farben wie Orange und Indigo, ohne Lücken dazwischen, während die Aufteilung im Spiel nur drei Farben ergibt.",
        "Das Spiel berechnet keine Ablenkungswinkel, und aufgeteilte Strahlen laufen nur in die vier Richtungen des Rasters. Winkel wie die 42 oder 51 Grad des Regenbogens gibt es im Spiel nicht.",
        "Im Spiel sind alle Strahlen gleich hell. Am echten Himmel ist der Nebenregenbogen blasser und das Band zwischen den beiden Bögen dunkler, die Helligkeit ändert sich also von Stelle zu Stelle."
      ]
    },

    "pt-BR": {
      "title": "O arco-íris",
      "seoTitle": "Como surge o arco-íris? A luz nas gotas e por que o vermelho fica fora | PRISM",
      "subtitle": "Faça um arco-íris com um borrifador · tema de aprofundamento",
      "desc": "Por que é preciso estar de costas para o sol para ver um arco-íris, por que ele é redondo e por que o vermelho fica do lado de fora? Faça seu próprio arco-íris com um borrifador e siga a luz dentro de uma gota de chuva para entender o arco-íris duplo e por que ele quase não aparece ao meio-dia.",
      "definition": "O arco-íris é um arco de cores que aparece no céu do lado oposto ao sol. O arco-íris mais comum (o arco-íris primário) surge quando a luz do sol entra nas gotas de chuva: ela é desviada (refratada) ao entrar, reflete uma vez no fundo de cada gota e é desviada de novo ao sair. Como cada cor é desviada um pouco mais ou um pouco menos que as outras, as cores saem em ângulos ligeiramente diferentes e vemos faixas de cor.",
      "level": "Do fim dos anos iniciais ao começo dos anos finais do Ensino Fundamental (de 10 a 15 anos)",
      "minutes": "20 minutos",
      "materials": "Um borrifador que faça uma névoa fina (ou uma mangueira de jardim que possa soltar a água em névoa), um quintal ou pátio com sol de manhã ou no fim da tarde, e papel e lápis para anotar.",
      "curriculum": "Não encontramos uma habilidade dedicada só ao arco-íris, então use esta página como atividade de aprofundamento. Na Inglaterra, a unidade sobre luz do KS3 trata da luz branca e dos prismas, e esta página parte daí para seguir a luz dentro de uma gota de chuva. Funciona bem depois que os alunos já viram refração e reflexão.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "Vá para fora num dia de sol, quando o sol estiver baixo no céu (de manhã ou no fim da tarde). O arco-íris se forma do lado oposto ao sol, então fique de costas para o sol e encontre sua sombra no chão. A sombra da sua cabeça marca o centro de qualquer arco-íris que você vá ver."
        ],
        [
          "ol",
          [
            "Com o sol atrás de você, borrife várias vezes para cima e para a frente para formar uma névoa fina. Se usar uma mangueira, aperte a ponta com o dedo para a água se espalhar em névoa.",
            "Olhe para um ponto a cerca de 42 graus da sombra da sua cabeça. Estique o braço e abra bem a mão: da ponta do polegar à ponta do dedo mínimo há mais ou menos 20 graus, então olhe a uns dois palmos da sombra. É só uma referência aproximada, porque as mãos são diferentes.",
            "Quando vir o arco-íris, anote a cor da borda de fora e a cor da borda de dentro.",
            "Dê alguns passos para o lado e borrife de novo. O arco-íris fica no mesmo lugar ou se move com você?",
            "Se o tempo permitir, tente de novo perto do meio-dia (principalmente no verão). Dá para ver um arco-íris do mesmo jeito? Se der, onde ele aparece?"
          ]
        ],
        [
          "p",
          "Normalmente acontece isto. O arco-íris é vermelho do lado de fora e violeta do lado de dentro. Quando você se move, o arco-íris se move junto e fica sempre à mesma distância da sombra da sua cabeça. Perto do meio-dia, com o sol alto, é difícil encontrá-lo, ou você só o vê borrifando a névoa baixo, na frente dos pés, e olhando para baixo."
        ],
        [
          "note",
          "<strong>Segurança</strong>: nunca olhe diretamente para o sol; este experimento é feito com o sol atrás de você. Não borrife água no rosto das pessoas, em tomadas nem em aparelhos elétricos como celulares. Chão molhado escorrega, então não corra. Ao meio-dia no verão, use boné, beba água e não fique muito tempo no sol."
        ],
        [
          "h2",
          "O que aconteceu?"
        ],
        [
          "p",
          "Acompanhe um raio de sol que entra numa gota d’água redonda. Ao passar do ar para a água, ele é desviado (<a href=\"/pt-BR/learn/refraction/\">refração da luz</a>). Ele chega ao fundo da gota, onde uma parte volta (<a href=\"/pt-BR/learn/reflection/\">reflexão da luz</a>). Ao sair da gota para o ar, é desviado mais uma vez. A luz sai inclinada, voltando para o lado do sol."
        ],
        [
          "p",
          "A água desvia a luz violeta um pouco mais que a vermelha (<a href=\"/pt-BR/learn/dispersion/\">dispersão da luz</a>), então mesmo a luz que sai de uma mesma gota vai numa direção um pouco diferente para cada cor. Medindo a partir da linha que vai do sol até a sua sombra, passando pela sua cabeça, a luz vermelha sai concentrada perto de uns 42 graus, e a violeta perto de uns 40 graus. Essa luz concentrada é o arco-íris."
        ],
        [
          "h3",
          "Por que o sol precisa estar atrás de você"
        ],
        [
          "p",
          "A luz refletida dentro de uma gota volta a sair em direção ao sol. Para recebê-la, o sol precisa estar atrás de você e as gotas na sua frente. O centro do arco-íris é o ponto exatamente oposto ao sol, que é para onde aponta a sombra da sua cabeça."
        ],
        [
          "h3",
          "Por que ele tem forma de arco"
        ],
        [
          "p",
          "Os pontos que ficam a cerca de 42 graus da sombra da sua cabeça estão acima dela, abaixo, à esquerda e à direita. Ligados, eles formam um círculo em volta da sombra. Todas as gotas desse círculo mandam a mesma cor para o seu olho, então o arco-íris parece parte de um círculo. Abaixo do chão não há gotas para mandar luz, por isso normalmente você só vê a parte de cima do círculo: um arco."
        ],
        [
          "h3",
          "Por que o vermelho fica do lado de fora"
        ],
        [
          "p",
          "Cada gota manda todas as suas cores em muitas direções, mas a cor que chega com mais força ao seu olho depende da distância entre a gota e a sombra. As gotas a cerca de 42 graus da sombra mandam luz vermelha para você, e as que estão a cerca de 40 graus mandam violeta. Como 42 graus fica mais para fora que 40, o vermelho fica do lado de fora e o violeta do lado de dentro. Parte da luz também sai em ângulos menores, por isso o céu logo dentro do arco-íris parece um pouco mais claro que o de fora."
        ],
        [
          "h3",
          "Sol baixo, arco-íris alto"
        ],
        [
          "p",
          "Quando o sol está perto do horizonte, a sombra da sua cabeça também aponta para perto do horizonte, e o topo do arco-íris sobe até cerca de 42 graus acima dele. Quanto mais o sol sobe, mais o ponto da sombra desce abaixo do horizonte, e o arco-íris desce junto. Quando o sol está a mais de uns 42 graus acima do horizonte, nenhum arco-íris consegue aparecer no céu chuvoso sobre um terreno plano. É por isso que o arco-íris é raro ao meio-dia no verão. Pelo mesmo motivo, o arco-íris da manhã aparece no oeste, e o do fim da tarde, no leste."
        ],
        [
          "h3",
          "O seu próprio arco-íris"
        ],
        [
          "p",
          "O arco-íris não é um objeto parado num lugar. É a figura formada pelas gotas que, naquele momento, estão no ângulo certo em relação ao seu olho, do lado oposto ao sol. A pessoa ao seu lado recebe luz de outras gotas, então, de certo modo, vê um arco-íris um pouco diferente. Se você caminha em direção a ele, ele se afasta; por isso nunca dá para chegar ao fim do arco-íris. De um avião ou de uma montanha alta, com gotas também abaixo de você, o chão não o corta mais e às vezes dá para ver o círculo inteiro."
        ],
        [
          "h2",
          "O arco-íris duplo"
        ],
        [
          "p",
          "Com sorte, você vai ver um segundo arco-íris, mais fraco, do lado de fora do primeiro. Esse arco-íris secundário é formado pela luz que reflete <strong>duas vezes</strong> dentro da gota antes de sair, e fica a cerca de 51 graus da sombra da sua cabeça. A cada reflexão, parte da luz escapa da gota, por isso ele é mais fraco que o arco-íris principal. Além disso, suas cores estão na ordem inversa: vermelho por dentro e violeta por fora."
        ],
        [
          "p",
          "Olhe para o céu entre os dois arcos e você vai ver que ele é mais escuro que o céu em volta. A luz refletida uma vez sai por dentro de cerca de 42 graus, e a luz refletida duas vezes sai além de cerca de 51 graus, então as gotas que ficam no meio mandam muito pouca luz para o seu olho. Essa faixa se chama faixa escura de Alexandre, em homenagem a Alexandre de Afrodísias, um filósofo grego que a descreveu por volta do ano 200 d.C."
        ],
        [
          "h2",
          "Quantas cores tem o arco-íris?"
        ],
        [
          "p",
          "As cores do arco-íris passam do vermelho ao violeta de forma contínua, sem saltos. Entre o vermelho e o laranja há inúmeros tons, e não existe uma linha fixa onde uma cor termina e a seguinte começa. As “sete cores do arco-íris” são um jeito de dar nomes, não uma contagem de tipos de luz separados. Newton dividiu o espectro em sete, acrescentando o laranja e o anil, em parte para combinar com as sete notas da escala musical, e a lista dele se espalhou bastante. Em lugares e épocas diferentes, as cores foram contadas de formas diferentes, e hoje algumas pessoas deixam o anil de fora e citam seis."
        ],
        [
          "h2",
          "Onde você vê"
        ],
        [
          "ul",
          [
            "<strong>Depois de uma pancada de chuva, de manhã ou no fim da tarde</strong>: quando a chuva passa e o sol volta enquanto ainda está baixo, olhe para o céu do lado oposto ao sol. Se ainda houver gotas de chuva no ar, aparece um arco-íris.",
            "<strong>Cachoeiras e chafarizes</strong>: nos respingos da água que cai, dá para ver um arco-íris mesmo num dia sem nuvens, se o sol estiver atrás de você.",
            "<strong>Irrigadores de jardim e borrifos do mar</strong>: em qualquer lugar onde a água se espalha em gotas pelo ar, o mesmo processo pode formar um pequeno arco-íris.",
            "<strong>Arco-íris de nevoeiro</strong>: no nevoeiro, as gotinhas são tão pequenas que as cores se misturam umas com as outras, e você pode ver um arco largo, quase branco."
          ]
        ],
        [
          "h2",
          "Uma cena do jogo"
        ],
        [
          "p",
          "Em PRISM, o quebra-cabeça de luz da A Driven, não há gotas de chuva nem arco-íris. A peça mais próxima desta página é o prisma do capítulo 3, “Disperse” (dispersar). O prisma do jogo separa a luz branca em vermelho, verde e azul só quando ela entra por uma face específica (a regra completa está na página sobre dispersão)."
        ],
        [
          "p",
          "O jogo trata essa separação com uma regra fixa; ele não calcula quanto a luz é desviada (o ângulo de refração). Mesmo assim, a ideia de que a luz branca contém muitas cores e de que cada cor pode seguir seu próprio caminho é a mesma por trás do arco-íris. O prisma é explicado na página sobre a <a href=\"/pt-BR/learn/dispersion/\">dispersão da luz</a>, e fases com prismas aparecem muitas vezes no <a href=\"/pt-BR/daily/\">quebra-cabeça de luz do dia</a>."
        ]
      ],
      "check": [
        {
          "q": "Por que você precisa ficar de costas para o sol para ver um arco-íris?",
          "a": "A luz refletida dentro das gotas volta a sair em direção ao sol. O arco-íris tem o centro no ponto exatamente oposto ao sol, que é a sombra da sua cabeça."
        },
        {
          "q": "Por que o vermelho fica do lado de fora no arco-íris principal?",
          "a": "A luz vermelha sai das gotas concentrada a cerca de 42 graus da sombra da sua cabeça, e a violeta a cerca de 40 graus. Então as gotas que mandam vermelho para você ficam mais para fora que as que mandam violeta, e o vermelho aparece do lado de fora."
        },
        {
          "q": "Por que é difícil ver um arco-íris ao meio-dia no verão?",
          "a": "O topo do arco-íris fica a cerca de 42 graus menos a altura do sol. Na maioria dos lugares, ao meio-dia no verão o sol está mais alto que uns 42 graus, então o lugar onde o arco-íris se formaria fica abaixo do horizonte."
        },
        {
          "q": "Num arco-íris duplo, como é a ordem das cores do arco de fora em comparação com a do arco de dentro?",
          "a": "É invertida. O arco de fora é formado pela luz que reflete duas vezes dentro das gotas, e tem o vermelho por dentro e o violeta por fora. Ele também é mais fraco que o arco principal."
        }
      ],
      "differs": [
        "No jogo não há gotas d’água, e a luz nunca reflete no fundo de uma gota para voltar a sair. O caminho da luz que forma o arco-íris acontece fora do jogo.",
        "O arco-íris tem muitas cores com nome, como o laranja e o anil, sem saltos entre elas, enquanto a separação do jogo dá só três cores.",
        "O jogo não calcula ângulos de desvio, e os feixes separados só seguem nas quatro direções da grade. Ângulos como os 42 ou 51 graus do arco-íris não existem no jogo.",
        "No jogo, todos os feixes têm o mesmo brilho. Num céu de verdade, o arco secundário é mais fraco e a faixa entre os dois arcos é mais escura, então o brilho muda de um lugar para outro."
      ]
    },

    "vi": {
      "title": "Cầu vồng",
      "seoTitle": "Cầu vồng hình thành thế nào? Ánh sáng trong giọt mưa và vì sao màu đỏ ở ngoài | PRISM",
      "subtitle": "Tạo cầu vồng bằng bình xịt · chủ đề mở rộng",
      "desc": "Vì sao phải quay lưng về phía mặt trời mới thấy cầu vồng, vì sao cầu vồng có hình tròn, và vì sao màu đỏ nằm ở phía ngoài? Hãy tự tạo cầu vồng bằng bình xịt, rồi theo đường đi của ánh sáng trong giọt mưa để giải thích cầu vồng kép và vì sao buổi trưa hiếm khi thấy cầu vồng.",
      "definition": "Cầu vồng là một vòng cung nhiều màu xuất hiện trên bầu trời ở phía đối diện với mặt trời. Cầu vồng thường gặp (cầu vồng chính) xuất hiện khi ánh sáng mặt trời đi vào giọt mưa, bị bẻ cong (khúc xạ) khi đi vào, phản xạ một lần ở mặt sau của giọt, rồi lại bị bẻ cong khi đi ra. Vì mỗi màu bị bẻ cong một lượng hơi khác nhau, các màu đi ra theo những góc hơi khác nhau và ta thấy các dải màu.",
      "level": "từ tiểu học lớp trên đến THCS (10 đến 15 tuổi)",
      "minutes": "20 phút",
      "materials": "Một bình xịt tạo được sương mịn (hoặc vòi tưới vườn có thể chỉnh thành tia sương), một khoảng sân hay sân chơi có nắng vào buổi sáng hoặc cuối buổi chiều, cùng giấy và bút chì để ghi chép.",
      "curriculum": "Chúng tôi không tìm thấy yêu cầu cần đạt nào dành riêng cho cầu vồng, nên có thể dùng trang này như một hoạt động mở rộng. Chủ đề ánh sáng KS3 ở Anh (England) nói về ánh sáng trắng và lăng kính, và trang này phát triển tiếp nội dung đó bằng cách theo dõi ánh sáng đi qua một giọt mưa. Trang này phù hợp nhất sau khi học sinh đã học về khúc xạ và phản xạ.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Hãy ra ngoài vào một ngày nắng khi mặt trời còn thấp trên bầu trời (buổi sáng hoặc cuối buổi chiều). Cầu vồng hình thành ở phía đối diện với mặt trời, vì vậy hãy đứng quay lưng về phía mặt trời và tìm bóng của bạn trên mặt đất. Bóng của đầu bạn đánh dấu tâm của cầu vồng mà bạn sẽ thấy."
        ],
        [
          "ol",
          [
            "Khi mặt trời ở sau lưng, hãy xịt bình lên cao và ra phía trước vài lần để tạo một làn sương mịn. Nếu dùng vòi nước, hãy bịt một phần đầu vòi bằng ngón tay để nước tỏa ra thành sương.",
            "Hãy nhìn về hướng cách bóng đầu bạn khoảng 42 độ. Duỗi thẳng tay và xòe rộng các ngón: từ đầu ngón cái đến đầu ngón út khoảng 20 độ, vậy hãy nhìn cách bóng khoảng hai gang tay. Đây chỉ là cách ước lượng thô, vì bàn tay mỗi người mỗi khác.",
            "Khi thấy cầu vồng, hãy ghi lại màu ở mép ngoài và màu ở mép trong.",
            "Đi sang ngang vài bước rồi xịt lại. Cầu vồng đứng yên tại chỗ hay di chuyển theo bạn?",
            "Nếu thời tiết cho phép, hãy thử lại vào khoảng giữa trưa (khi mặt trời lên cao). Bạn có thấy cầu vồng theo cách cũ không? Nếu có, nó ở đâu?"
          ]
        ],
        [
          "p",
          "Thường bạn sẽ thấy như sau. Cầu vồng có màu đỏ ở phía ngoài và màu tím ở phía trong. Khi bạn di chuyển, cầu vồng cũng di chuyển theo và luôn cách bóng đầu bạn một khoảng như cũ. Vào khoảng giữa trưa, khi mặt trời lên cao, rất khó tìm thấy cầu vồng, hoặc bạn chỉ thấy nó khi xịt sương thấp ngay trước chân và nhìn xuống."
        ],
        [
          "note",
          "<strong>An toàn</strong>: không bao giờ nhìn thẳng vào mặt trời; thí nghiệm này làm khi mặt trời ở sau lưng bạn. Không xịt vào mặt người khác, ổ cắm điện hay các thiết bị điện như điện thoại. Mặt đất ướt rất trơn, nên đừng chạy. Vào buổi trưa nắng gắt, hãy đội mũ, uống nước và làm thật nhanh."
        ],
        [
          "h2",
          "Chuyện gì đã xảy ra"
        ],
        [
          "p",
          "Hãy theo một tia nắng đi vào một giọt nước tròn. Khi đi từ không khí vào nước, tia sáng bị bẻ cong (<a href=\"/vi/learn/refraction/\">sự khúc xạ ánh sáng</a>). Tia sáng tới mặt sau của giọt, ở đó một phần bị dội ngược lại (<a href=\"/vi/learn/reflection/\">sự phản xạ ánh sáng</a>). Khi rời giọt nước ra không khí, nó lại bị bẻ cong thêm một lần. Ánh sáng đi ra theo hướng xiên, quay trở lại phía mặt trời."
        ],
        [
          "p",
          "Nước bẻ cong ánh sáng tím nhiều hơn ánh sáng đỏ một chút (<a href=\"/vi/learn/dispersion/\">sự tán sắc ánh sáng</a>), nên ngay cả ánh sáng rời khỏi cùng một giọt cũng đi theo hướng hơi khác nhau tùy màu. Nếu đo từ đường thẳng đi từ mặt trời qua đầu bạn tới bóng của bạn, ánh sáng đỏ đi ra dồn lại gần khoảng 42 độ, còn ánh sáng tím gần khoảng 40 độ. Phần ánh sáng dồn lại đó chính là cầu vồng."
        ],
        [
          "h3",
          "Vì sao mặt trời phải ở sau lưng bạn"
        ],
        [
          "p",
          "Ánh sáng phản xạ bên trong giọt nước đi ra trở lại về phía mặt trời. Để đón được nó, mặt trời phải ở sau lưng bạn và các giọt nước ở trước mặt bạn. Tâm của cầu vồng là điểm nằm đối diện hẳn với mặt trời, cũng là chỗ bóng đầu bạn chỉ tới."
        ],
        [
          "h3",
          "Vì sao cầu vồng là một cung tròn"
        ],
        [
          "p",
          "Những chỗ cách bóng đầu bạn khoảng 42 độ nằm ở phía trên, phía dưới, bên trái và bên phải bóng đó. Nối chúng lại, ta được một vòng tròn quanh bóng. Mọi giọt nước trên vòng tròn ấy đều gửi cùng một màu tới mắt bạn, nên cầu vồng trông như một phần của hình tròn. Bên dưới mặt đất không có giọt nước nào gửi ánh sáng tới, nên thông thường bạn chỉ thấy phần trên của vòng tròn: một cung."
        ],
        [
          "h3",
          "Vì sao màu đỏ ở phía ngoài"
        ],
        [
          "p",
          "Mỗi giọt nước gửi mọi màu của nó đi theo nhiều hướng, nhưng màu nào tới mắt bạn mạnh nhất thì phụ thuộc vào việc giọt đó cách bóng bao xa. Những giọt cách bóng khoảng 42 độ gửi tới bạn ánh sáng đỏ, còn những giọt cách khoảng 40 độ gửi tới bạn ánh sáng tím. Vì 42 độ nằm xa ra ngoài hơn 40 độ, màu đỏ ở phía ngoài và màu tím ở phía trong. Một phần ánh sáng cũng đi ra ở những góc nhỏ hơn, nên bầu trời ngay phía trong cầu vồng trông sáng hơn một chút so với bầu trời phía ngoài."
        ],
        [
          "h3",
          "Mặt trời thấp thì cầu vồng cao"
        ],
        [
          "p",
          "Khi mặt trời ở gần đường chân trời, bóng đầu bạn cũng chỉ về gần đường chân trời, và đỉnh cầu vồng lên cao tới khoảng 42 độ phía trên đường chân trời. Mặt trời càng lên cao, điểm bóng càng tụt sâu xuống dưới đường chân trời, và cầu vồng cũng hạ thấp theo. Khi mặt trời cao hơn khoảng 42 độ so với đường chân trời, cầu vồng không thể xuất hiện trên bầu trời mưa phía trên mặt đất bằng phẳng. Đó là lý do buổi trưa hiếm khi thấy cầu vồng; ở vùng nhiệt đới như Việt Nam, mặt trời giữa trưa hầu như quanh năm đều cao hơn mức đó. Cũng vì lý do này, cầu vồng buổi sáng xuất hiện ở phía tây và cầu vồng buổi chiều xuất hiện ở phía đông."
        ],
        [
          "h3",
          "Cầu vồng của riêng bạn"
        ],
        [
          "p",
          "Cầu vồng không phải là một vật nằm yên ở một chỗ. Nó là hình ảnh tạo bởi những giọt nước tình cờ nằm đúng góc so với mắt bạn, ở phía đối diện với mặt trời. Người đứng cạnh bạn nhận ánh sáng từ những giọt khác, nên theo một nghĩa nào đó, họ thấy một cầu vồng hơi khác. Bạn đi về phía cầu vồng thì nó lùi ra xa, vì vậy bạn không bao giờ tới được chân cầu vồng. Từ máy bay hay trên núi cao, khi có cả giọt nước ở bên dưới, mặt đất không còn che mất phần dưới và đôi khi bạn có thể thấy trọn một vòng tròn."
        ],
        [
          "h2",
          "Cầu vồng kép"
        ],
        [
          "p",
          "Nếu may mắn, bạn sẽ thấy một cầu vồng thứ hai mờ hơn ở bên ngoài cầu vồng thứ nhất. Cầu vồng thứ cấp này do ánh sáng phản xạ <strong>hai lần</strong> bên trong giọt nước trước khi đi ra tạo nên, và nằm cách bóng đầu bạn khoảng 51 độ. Ở mỗi lần phản xạ, một phần ánh sáng thoát ra khỏi giọt, nên nó mờ hơn cầu vồng chính. Thứ tự màu của nó cũng ngược lại: đỏ ở phía trong và tím ở phía ngoài."
        ],
        [
          "p",
          "Hãy nhìn bầu trời giữa hai cung, bạn sẽ thấy nó tối hơn bầu trời xung quanh. Ánh sáng phản xạ một lần đi ra ở phía trong khoảng 42 độ, còn ánh sáng phản xạ hai lần đi ra ở phía ngoài khoảng 51 độ, nên các giọt nằm giữa gửi rất ít ánh sáng tới mắt bạn. Dải này được gọi là dải tối Alexander, theo tên Alexander xứ Aphrodisias, một triết gia Hy Lạp đã mô tả nó vào khoảng năm 200 sau Công nguyên."
        ],
        [
          "h2",
          "Cầu vồng có bao nhiêu màu?"
        ],
        [
          "p",
          "Màu của cầu vồng chuyển dần liền mạch từ đỏ đến tím, không có khoảng trống. Giữa đỏ và cam có vô số sắc độ, và không có ranh giới cố định nào nơi một màu kết thúc và màu tiếp theo bắt đầu. “Bảy sắc cầu vồng” là một cách gọi tên, không phải số loại ánh sáng tách biệt. Newton chia quang phổ thành bảy màu, thêm cam và chàm, một phần để khớp với bảy nốt của thang âm, và danh sách của ông được dùng rộng rãi. Ở những nơi và thời đại khác nhau, người ta đếm số màu theo những cách khác nhau, và ngày nay có người bỏ màu chàm và chỉ kể sáu màu."
        ],
        [
          "h2",
          "Bạn có thể thấy cầu vồng ở đâu"
        ],
        [
          "ul",
          [
            "<strong>Sau cơn mưa rào, buổi sáng hoặc buổi chiều</strong>: khi cơn mưa đi qua và mặt trời ló ra lúc còn thấp, hãy nhìn bầu trời ở phía đối diện với mặt trời. Nếu trong không khí vẫn còn giọt mưa, cầu vồng sẽ xuất hiện.",
            "<strong>Thác nước và đài phun nước</strong>: trong bụi nước từ dòng nước đổ xuống, bạn có thể thấy cầu vồng ngay cả vào ngày quang đãng nếu mặt trời ở sau lưng.",
            "<strong>Vòi phun tưới vườn và bụi nước biển</strong>: ở bất cứ đâu nước bị tung thành giọt trong không khí, cùng một quá trình đó có thể tạo ra một cầu vồng nhỏ.",
            "<strong>Cầu vồng sương mù</strong>: trong sương mù, các giọt nước nhỏ đến mức các màu nhòe vào nhau, và bạn có thể thấy một vòng cung rộng gần như màu trắng."
          ]
        ],
        [
          "h2",
          "Trong trò chơi"
        ],
        [
          "p",
          "PRISM, trò chơi giải đố ánh sáng của A Driven, không có giọt mưa và cũng không có cầu vồng. Thứ gần nhất với trang này là lăng kính ở chương 3 “Dispersion” (tán sắc). Lăng kính trong trò chơi chỉ tách ánh sáng trắng thành đỏ, xanh lá và xanh dương khi ánh sáng đi vào qua một mặt nhất định (quy tắc đầy đủ có ở trang về tán sắc)."
        ],
        [
          "p",
          "Trò chơi xử lý việc tách màu này bằng một quy tắc cố định; nó không tính ánh sáng bị bẻ cong bao nhiêu (góc khúc xạ). Dù vậy, ý tưởng rằng ánh sáng trắng chứa nhiều màu và mỗi màu có thể đi theo đường riêng chính là ý tưởng đằng sau cầu vồng. Bản thân lăng kính được trình bày ở trang <a href=\"/vi/learn/dispersion/\">sự tán sắc ánh sáng</a>, và các bàn chơi có lăng kính thường xuất hiện trong <a href=\"/vi/daily/\">câu đố mỗi ngày</a>."
        ]
      ],
      "check": [
        {
          "q": "Vì sao bạn cần đứng quay lưng về phía mặt trời để thấy cầu vồng?",
          "a": "Ánh sáng phản xạ bên trong các giọt nước đi ra trở lại về phía mặt trời. Tâm của cầu vồng là điểm nằm đối diện hẳn với mặt trời, tức là bóng đầu bạn."
        },
        {
          "q": "Vì sao màu đỏ ở phía ngoài của cầu vồng chính?",
          "a": "Ánh sáng đỏ rời các giọt nước dồn lại ở khoảng 42 độ tính từ bóng đầu bạn, còn ánh sáng tím ở khoảng 40 độ. Vì vậy các giọt gửi tới bạn màu đỏ nằm xa ra ngoài hơn các giọt gửi màu tím, và màu đỏ hiện ra ở phía ngoài."
        },
        {
          "q": "Vì sao buổi trưa khó thấy cầu vồng?",
          "a": "Đỉnh cầu vồng cao khoảng 42 độ trừ đi độ cao của mặt trời. Vào buổi trưa, mặt trời thường cao hơn khoảng 42 độ (ở Việt Nam thì hầu như quanh năm), nên chỗ cầu vồng lẽ ra hình thành lại nằm dưới đường chân trời."
        },
        {
          "q": "Trong cầu vồng kép, thứ tự màu của cung ngoài so với cung trong thế nào?",
          "a": "Ngược lại. Cung ngoài do ánh sáng phản xạ hai lần bên trong các giọt nước tạo nên, có màu đỏ ở phía trong và tím ở phía ngoài. Nó cũng mờ hơn cung chính."
        }
      ],
      "differs": [
        "Trò chơi không có giọt nước, và ánh sáng không bao giờ phản xạ ở mặt sau của một giọt rồi đi ra lại. Đường đi của ánh sáng tạo nên cầu vồng diễn ra bên ngoài trò chơi.",
        "Cầu vồng có nhiều màu được đặt tên, như cam và chàm, không có khoảng trống giữa chúng, còn việc tách màu trong trò chơi chỉ cho ba màu.",
        "Trò chơi không tính góc bẻ cong, và các tia đã tách chỉ đi theo bốn hướng của lưới ô. Những góc như 42 độ hay 51 độ của cầu vồng không tồn tại trong trò chơi.",
        "Mọi tia trong trò chơi đều sáng như nhau. Trên bầu trời thật, cung thứ cấp mờ hơn và dải giữa hai cung tối hơn, nên độ sáng thay đổi theo từng chỗ."
      ]
    },

    "it": {
      "title": "L’arcobaleno",
      "seoTitle": "Come nasce l’arcobaleno? La luce nelle gocce e perché il rosso è fuori | PRISM",
      "subtitle": "Fare un arcobaleno con uno spruzzino · argomento di approfondimento",
      "desc": "Perché per vedere un arcobaleno bisogna avere il sole alle spalle, perché è rotondo e perché il rosso sta all’esterno? Crea il tuo arcobaleno con uno spruzzino, poi segui la luce dentro una goccia di pioggia per capire il doppio arcobaleno e perché a mezzogiorno è raro vederlo.",
      "definition": "L’arcobaleno è un arco di colori che si vede nel cielo dalla parte opposta al sole. L’arcobaleno più comune (l’arcobaleno primario) si forma quando la luce del sole entra nelle gocce di pioggia: viene deviata (rifratta) entrando, si riflette una volta sul fondo di ogni goccia e viene deviata di nuovo uscendo. Poiché ogni colore viene deviato un po’ più o un po’ meno degli altri, i colori escono con angoli leggermente diversi e vediamo bande di colore.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado (dai 10 ai 15 anni)",
      "minutes": "20 minuti",
      "materials": "Uno spruzzino che faccia una nebbiolina fine (oppure un tubo da giardino che si possa regolare a nebulizzazione), un cortile o un campo al sole di mattina o nel tardo pomeriggio, e carta e matita per gli appunti.",
      "curriculum": "Non abbiamo trovato un obiettivo dedicato solo all’arcobaleno, quindi usa questa pagina come attività di approfondimento. In Inghilterra l’unità sulla luce del KS3 tratta la luce bianca e i prismi, e questa pagina parte da lì per seguire la luce dentro una goccia di pioggia. Funziona bene dopo che gli alunni hanno incontrato la rifrazione e la riflessione.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "Esci in una giornata di sole, quando il sole è basso nel cielo (di mattina o nel tardo pomeriggio). L’arcobaleno si forma dalla parte opposta al sole, quindi mettiti con il sole alle spalle e cerca la tua ombra per terra. L’ombra della tua testa indica il centro di qualsiasi arcobaleno vedrai."
        ],
        [
          "ol",
          [
            "Con il sole alle spalle, spruzza più volte verso l’alto e davanti a te per creare una nebbiolina fine. Con un tubo, premi un dito sull’estremità in modo che l’acqua si apra a ventaglio in una nebbiolina.",
            "Guarda a circa 42 gradi dall’ombra della tua testa. Tendi il braccio e apri bene le dita: dalla punta del pollice alla punta del mignolo ci sono circa 20 gradi, quindi guarda a circa due spanne dall’ombra. È solo un riferimento approssimativo, perché le mani non sono tutte uguali.",
            "Quando vedi l’arcobaleno, annota il colore del bordo esterno e quello del bordo interno.",
            "Fai qualche passo di lato e spruzza di nuovo. L’arcobaleno resta al suo posto o si sposta con te?",
            "Se il tempo lo permette, riprova verso mezzogiorno (soprattutto d’estate). Riesci a vedere un arcobaleno nello stesso modo? Se sì, dove?"
          ]
        ],
        [
          "p",
          "Di solito si vede questo. L’arcobaleno è rosso all’esterno e viola all’interno. Quando ti muovi, anche l’arcobaleno si muove, e resta sempre alla stessa distanza dall’ombra della tua testa. Verso mezzogiorno, con il sole alto, è difficile trovarlo, oppure lo vedi solo spruzzando la nebbiolina in basso, davanti ai piedi, e guardando verso il basso."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: non guardare mai direttamente il sole; questo esperimento si fa con il sole alle spalle. Non spruzzare acqua in faccia alle persone, sulle prese elettriche o su apparecchi elettrici come i telefoni. Il terreno bagnato è scivoloso, quindi non correre. A mezzogiorno d’estate metti un cappello, bevi acqua e non restare fuori a lungo."
        ],
        [
          "h2",
          "Che cosa è successo?"
        ],
        [
          "p",
          "Segui un raggio di sole che entra in una goccia d’acqua rotonda. Passando dall’aria all’acqua viene deviato (<a href=\"/it/learn/refraction/\">rifrazione della luce</a>). Arriva sul fondo della goccia, dove una parte torna indietro (<a href=\"/it/learn/reflection/\">riflessione della luce</a>). Uscendo dalla goccia verso l’aria, viene deviato ancora una volta. La luce esce inclinata, tornando verso la parte del sole."
        ],
        [
          "p",
          "L’acqua devia la luce viola un po’ più di quella rossa (<a href=\"/it/learn/dispersion/\">dispersione della luce</a>), quindi anche la luce che esce dalla stessa goccia va in una direzione leggermente diversa per ogni colore. Misurando dalla linea che va dal sole alla tua ombra passando per la tua testa, la luce rossa esce concentrata intorno a circa 42 gradi e quella viola intorno a circa 40 gradi. Questa luce concentrata è l’arcobaleno."
        ],
        [
          "h3",
          "Perché il sole deve essere alle tue spalle"
        ],
        [
          "p",
          "La luce riflessa dentro una goccia esce di nuovo verso il sole. Per riceverla, il sole deve essere dietro di te e le gocce davanti a te. Il centro dell’arcobaleno è il punto esattamente opposto al sole, cioè il punto verso cui indica l’ombra della tua testa."
        ],
        [
          "h3",
          "Perché ha la forma di un arco"
        ],
        [
          "p",
          "I punti che si trovano a circa 42 gradi dall’ombra della tua testa stanno sopra, sotto, a sinistra e a destra di essa. Se li unisci, formano un cerchio intorno all’ombra. Tutte le gocce su quel cerchio mandano lo stesso colore al tuo occhio, quindi l’arcobaleno appare come una parte di cerchio. Sotto il terreno non ci sono gocce che mandano luce, perciò di solito si vede solo la parte alta del cerchio: un arco."
        ],
        [
          "h3",
          "Perché il rosso sta all’esterno"
        ],
        [
          "p",
          "Ogni goccia manda tutti i suoi colori in molte direzioni, ma il colore che arriva più forte al tuo occhio dipende da quanto la goccia è lontana dall’ombra. Le gocce a circa 42 gradi dall’ombra ti mandano luce rossa, quelle a circa 40 gradi ti mandano luce viola. Poiché 42 gradi è più all’esterno di 40, il rosso sta all’esterno e il viola all’interno. Una parte della luce esce anche ad angoli più piccoli, per questo il cielo appena dentro l’arcobaleno appare un po’ più chiaro di quello fuori."
        ],
        [
          "h3",
          "Sole basso, arcobaleno alto"
        ],
        [
          "p",
          "Quando il sole è vicino all’orizzonte, anche l’ombra della tua testa indica un punto vicino all’orizzonte, e la cima dell’arcobaleno sale fino a circa 42 gradi sopra di esso. Più il sole sale, più il punto dell’ombra scende sotto l’orizzonte, e l’arcobaleno scende con lui. Quando il sole è a più di circa 42 gradi sopra l’orizzonte, su un terreno pianeggiante nessun arcobaleno può comparire nel cielo piovoso. Ecco perché d’estate a mezzogiorno gli arcobaleni sono rari. Per lo stesso motivo, l’arcobaleno del mattino compare a ovest e quello della sera a est."
        ],
        [
          "h3",
          "Il tuo arcobaleno"
        ],
        [
          "p",
          "L’arcobaleno non è un oggetto fermo in un luogo. È la figura formata dalle gocce che, in quel momento, si trovano all’angolo giusto rispetto al tuo occhio, dalla parte opposta al sole. La persona accanto a te riceve luce da altre gocce, quindi in un certo senso vede un arcobaleno un po’ diverso. Se cammini verso di lui, si allontana: per questo non puoi mai raggiungerne la fine. Da un aereo o da una montagna alta, con gocce anche sotto di te, il terreno non lo taglia più e a volte si può vedere il cerchio intero."
        ],
        [
          "h2",
          "Il doppio arcobaleno"
        ],
        [
          "p",
          "Se sei fortunato, vedrai un secondo arcobaleno, più tenue, all’esterno del primo. Questo arcobaleno secondario è formato dalla luce che si riflette <strong>due volte</strong> dentro la goccia prima di uscire, e si trova a circa 51 gradi dall’ombra della tua testa. A ogni riflessione una parte della luce esce dalla goccia, per questo è più tenue dell’arcobaleno principale. Inoltre i suoi colori sono in ordine inverso: rosso all’interno e viola all’esterno."
        ],
        [
          "p",
          "Guarda il cielo tra i due archi: è più scuro del cielo intorno. La luce riflessa una volta esce all’interno di circa 42 gradi, e quella riflessa due volte esce oltre circa 51 gradi, quindi le gocce che stanno in mezzo mandano pochissima luce al tuo occhio. Questa fascia si chiama banda scura di Alessandro, da Alessandro di Afrodisia, un filosofo greco che la descrisse intorno al 200 d.C."
        ],
        [
          "h2",
          "Quanti colori ha l’arcobaleno?"
        ],
        [
          "p",
          "I colori dell’arcobaleno passano dal rosso al viola in modo continuo, senza salti. Tra il rosso e l’arancione ci sono innumerevoli sfumature, e non esiste una linea fissa in cui un colore finisce e comincia il successivo. I “sette colori dell’arcobaleno” sono un modo di dare nomi, non un conteggio di tipi di luce separati. Newton divise lo spettro in sette colori, aggiungendo l’arancione e l’indaco, in parte per farli corrispondere alle sette note della scala musicale, e il suo elenco si diffuse molto. In luoghi ed epoche diverse i colori sono stati contati in modi diversi, e oggi alcune persone tolgono l’indaco e ne nominano sei."
        ],
        [
          "h2",
          "Dove lo vedi"
        ],
        [
          "ul",
          [
            "<strong>Dopo un acquazzone, di mattina o di sera</strong>: quando passa un acquazzone e torna il sole mentre è ancora basso, guarda il cielo dalla parte opposta al sole. Se nell’aria ci sono ancora gocce di pioggia, compare un arcobaleno.",
            "<strong>Cascate e fontane</strong>: negli spruzzi dell’acqua che cade puoi vedere un arcobaleno anche in una giornata serena, se hai il sole alle spalle.",
            "<strong>Irrigatori da giardino e spruzzi del mare</strong>: ovunque l’acqua si sparga in gocce nell’aria, lo stesso processo può formare un piccolo arcobaleno.",
            "<strong>Arcobaleni di nebbia</strong>: nella nebbia le goccioline sono così piccole che i colori si mescolano tra loro, e si può vedere un arco largo e quasi bianco."
          ]
        ],
        [
          "h2",
          "Una scena del gioco"
        ],
        [
          "p",
          "In PRISM, il puzzle di luce di A Driven, non ci sono gocce di pioggia né arcobaleni. Il pezzo più vicino a questa pagina è il prisma del capitolo 3, “Disperse” (disperdere). Il prisma del gioco separa la luce bianca in rosso, verde e blu solo quando entra da una faccia precisa (la regola completa è nella pagina sulla dispersione)."
        ],
        [
          "p",
          "Il gioco gestisce questa separazione con una regola fissa; non calcola di quanto viene deviata la luce (l’angolo di rifrazione). Eppure l’idea che la luce bianca contenga molti colori e che ogni colore possa andare per la sua strada è la stessa che sta dietro l’arcobaleno. Il prisma è spiegato nella pagina sulla <a href=\"/it/learn/dispersion/\">dispersione della luce</a>, e negli <a href=\"/it/daily/\">enigmi del giorno</a> compaiono spesso campi di gioco con prismi."
        ]
      ],
      "check": [
        {
          "q": "Perché per vedere un arcobaleno devi metterti con le spalle al sole?",
          "a": "La luce riflessa dentro le gocce esce di nuovo verso il sole. L’arcobaleno ha il centro nel punto esattamente opposto al sole, cioè nell’ombra della tua testa."
        },
        {
          "q": "Perché nell’arcobaleno principale il rosso sta all’esterno?",
          "a": "La luce rossa esce dalle gocce concentrata a circa 42 gradi dall’ombra della tua testa, quella viola a circa 40 gradi. Quindi le gocce che ti mandano il rosso sono più all’esterno di quelle che ti mandano il viola, e il rosso appare all’esterno."
        },
        {
          "q": "Perché è difficile vedere un arcobaleno a mezzogiorno d’estate?",
          "a": "La cima dell’arcobaleno si trova a circa 42 gradi meno l’altezza del sole. Nella maggior parte dei luoghi, a mezzogiorno d’estate il sole è più alto di circa 42 gradi, quindi il punto in cui si formerebbe l’arcobaleno è sotto l’orizzonte."
        },
        {
          "q": "In un doppio arcobaleno, com’è l’ordine dei colori dell’arco esterno rispetto a quello dell’arco interno?",
          "a": "È invertito. L’arco esterno è formato dalla luce che si riflette due volte dentro le gocce, e ha il rosso all’interno e il viola all’esterno. È anche più tenue dell’arco principale."
        }
      ],
      "differs": [
        "Nel gioco non ci sono gocce d’acqua, e la luce non si riflette mai sul fondo di una goccia per poi uscire di nuovo. Il percorso della luce che forma l’arcobaleno avviene fuori dal gioco.",
        "L’arcobaleno ha molti colori con un nome, come l’arancione e l’indaco, senza salti tra l’uno e l’altro, mentre la separazione del gioco dà solo tre colori.",
        "Il gioco non calcola angoli di deviazione, e i raggi separati vanno solo nelle quattro direzioni della griglia. Angoli come i 42 o i 51 gradi dell’arcobaleno nel gioco non esistono.",
        "Nel gioco tutti i raggi hanno la stessa luminosità. In un cielo vero l’arco secondario è più tenue e la fascia tra i due archi è più scura, quindi la luminosità cambia da un punto all’altro."
      ]
    },

    "tr": {
      "title": "Gökkuşağı",
      "seoTitle": "Gökkuşağı nasıl oluşur? Yağmur damlasında ışık ve kırmızı neden dışta | PRISM",
      "subtitle": "Sprey şişesiyle gökkuşağı yap · ek konu",
      "desc": "Gökkuşağını görmek için neden güneşin arkanda olması gerekir, gökkuşağı neden yuvarlaktır ve kırmızı neden dış taraftadır? Bir sprey şişesiyle kendi gökkuşağını yap, sonra ışığın bir yağmur damlasındaki yolunu izleyerek çift gökkuşağını ve gökkuşağının öğle saatlerinde neden nadir görüldüğünü açıkla.",
      "definition": "Gökkuşağı, gökyüzünde güneşin karşı tarafında görülen renkli bir yaydır. Sık görülen (birincil) gökkuşağı, güneş ışığı yağmur damlalarına girerken bükülünce (kırılınca), her damlanın arka yüzünden bir kez yansıyınca ve çıkarken yeniden bükülünce oluşur. Her renk biraz farklı miktarda büküldüğü için renkler biraz farklı açılarla çıkar ve renk bantları görürüz.",
      "level": "ilkokul üst sınıflardan ortaokula (10 ile 15 yaş arası)",
      "minutes": "20 dakika",
      "materials": "İnce bir sis püskürten bir sprey şişesi (ya da sis ayarına getirilebilen bir bahçe hortumu), sabah ya da öğleden sonra geç saatlerde güneş alan bir bahçe veya oyun alanı, not almak için kâğıt ve kurşun kalem.",
      "curriculum": "Yalnızca gökkuşağına ayrılmış bir kazanım bulamadık; bu yüzden bu sayfayı ek bir etkinlik olarak kullanabilirsin. İngiltere’nin (England) KS3 ışık ünitesi beyaz ışığı ve prizmaları ele alır; bu sayfa da ışığın bir yağmur damlasındaki yolunu izleyerek bunun üzerine kurulur. Öğrenciler kırılma ve yansımayı öğrendikten sonra kullanmak en uygunudur.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "Güneşli bir günde, güneş gökyüzünde alçaktayken (sabah ya da öğleden sonra geç saatlerde) dışarı çık. Gökkuşağı güneşin karşı tarafında oluşur, bu yüzden sırtını güneşe dön ve yerdeki gölgeni bul. Başının gölgesi, göreceğin gökkuşağının merkezini gösterir."
        ],
        [
          "ol",
          [
            "Güneş arkandayken şişeyi yukarıya ve önüne doğru birkaç kez sıkarak ince bir sis oluştur. Hortum kullanıyorsan, suyun sis gibi dağılması için ucunu parmağınla kısmen kapat.",
            "Başının gölgesinden yaklaşık 42 derece uzağa bak. Kolunu uzat ve parmaklarını iyice aç: başparmağının ucundan serçe parmağının ucuna kadar aşağı yukarı 20 derecedir, yani gölgeden yaklaşık iki karış uzağa bak. Herkesin eli farklı olduğu için bu yalnızca kaba bir ölçüdür.",
            "Gökkuşağını görünce dış kenardaki rengi ve iç kenardaki rengi not et.",
            "Birkaç adım yana yürü ve yeniden püskürt. Gökkuşağı yerinde mi kalıyor, yoksa seninle birlikte mi hareket ediyor?",
            "Hava uygunsa öğle saatlerinde (özellikle yazın) yeniden dene. Gökkuşağını aynı şekilde görebiliyor musun? Görebiliyorsan nerede?"
          ]
        ],
        [
          "p",
          "Genellikle şunu görürsün. Gökkuşağının dışı kırmızı, içi mordur. Sen hareket edince gökkuşağı da hareket eder ve başının gölgesinden hep aynı uzaklıkta kalır. Öğle saatlerinde, güneş yüksekteyken gökkuşağını bulmak zordur ya da onu ancak sisi ayaklarının hemen önüne alçaktan püskürtüp aşağı bakarak görürsün."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: güneşe asla doğrudan bakma; bu deney güneş arkandayken yapılır. İnsanların yüzüne, prizlere ya da telefon gibi elektrikli cihazlara püskürtme. Islak zemin kaygandır, koşma. Yaz öğle saatlerinde şapka tak, su iç ve deneyi kısa tut."
        ],
        [
          "h2",
          "Ne oldu"
        ],
        [
          "p",
          "Bir güneş ışınının yuvarlak bir su damlasına girişini izle. Havadan suya geçerken ışın bükülür (<a href=\"/tr/learn/refraction/\">ışığın kırılması</a>). Damlanın arka yüzüne ulaşır ve orada bir kısmı geri seker (<a href=\"/tr/learn/reflection/\">ışığın yansıması</a>). Damladan havaya çıkarken bir kez daha bükülür. Işık, eğik bir doğrultuda güneşin bulunduğu tarafa doğru geri çıkar."
        ],
        [
          "p",
          "Su mor ışığı kırmızı ışıktan biraz daha fazla büker (<a href=\"/tr/learn/dispersion/\">ışığın dispersiyonu</a>); bu yüzden aynı damladan çıkan ışık bile her renk için biraz farklı bir yöne gider. Güneşten başından geçip gölgene uzanan çizgiden ölçüldüğünde kırmızı ışık yaklaşık 42 derece yakınında toplanarak çıkar, mor ışık ise yaklaşık 40 derece yakınında. Bu toplanan ışık gökkuşağıdır."
        ],
        [
          "h3",
          "Güneş neden arkanda olmalı"
        ],
        [
          "p",
          "Damlanın içinde yansıyan ışık güneşe doğru geri çıkar. Onu yakalamak için güneşin arkanda, damlaların ise önünde olması gerekir. Gökkuşağının merkezi güneşin tam karşısındaki noktadır; başının gölgesinin gösterdiği yer de orasıdır."
        ],
        [
          "h3",
          "Neden yuvarlak bir yay"
        ],
        [
          "p",
          "Başının gölgesinden yaklaşık 42 derece uzaktaki yerler gölgenin üstünde, altında, solunda ve sağındadır. Bunlar birleştirilince gölgenin çevresinde bir çember oluşur. O çemberin üzerindeki bütün damlalar gözüne aynı rengi gönderir, bu yüzden gökkuşağı bir çemberin parçası gibi görünür. Yerin altında ışık gönderecek damla olmadığı için normalde çemberin yalnızca üst kısmını, yani bir yayı görürsün."
        ],
        [
          "h3",
          "Kırmızı neden dışta"
        ],
        [
          "p",
          "Her damla bütün renklerini birçok yöne gönderir; ama gözüne en güçlü hangi rengin ulaşacağı, damlanın gölgeden ne kadar uzakta olduğuna bağlıdır. Gölgeden yaklaşık 42 derece uzaktaki damlalar sana kırmızı ışık, yaklaşık 40 derece uzaktakiler mor ışık gönderir. 42 derece 40 dereceden daha dışarıda olduğu için kırmızı dışta, mor içte yer alır. Işığın bir kısmı daha küçük açılarla da çıkar; bu yüzden gökkuşağının hemen içindeki gökyüzü, dışındakinden biraz daha parlak görünür."
        ],
        [
          "h3",
          "Alçak güneş, yüksek gökkuşağı"
        ],
        [
          "p",
          "Güneş ufka yakınken başının gölgesi de ufka yakın bir yeri gösterir ve gökkuşağının tepesi ufkun yaklaşık 42 derece üstüne kadar yükselir. Güneş yükseldikçe gölge noktası ufkun daha da altına iner ve gökkuşağı da onunla birlikte alçalır. Güneş ufkun yaklaşık 42 dereceden daha yukarısına çıkınca, düz bir zeminin üstündeki yağmurlu gökyüzünde gökkuşağı oluşamaz. Gökkuşağının yaz öğle saatlerinde nadir görülmesinin nedeni budur. Aynı nedenle sabah gökkuşağı batıda, akşam gökkuşağı doğuda görünür."
        ],
        [
          "h3",
          "Sana ait bir gökkuşağı"
        ],
        [
          "p",
          "Gökkuşağı bir yerde duran bir cisim değildir. Güneşin karşı tarafında, gözüne göre tam doğru açıda bulunan damlaların oluşturduğu bir desendir. Yanındaki kişi farklı damlalardan gelen ışığı görür; yani bir anlamda biraz farklı bir gökkuşağı görür. Ona doğru yürürsen senden uzaklaşır; bu yüzden ucuna asla ulaşamazsın. Uçaktan ya da yüksek bir dağdan, altında da damlalar varken yer artık onu kesmez ve bazen bütün çemberi görebilirsin."
        ],
        [
          "h2",
          "Çift gökkuşağı"
        ],
        [
          "p",
          "Şanslıysan birincinin dışında daha soluk ikinci bir gökkuşağı görürsün. Bu ikincil gökkuşağı, damlanın içinde çıkmadan önce <strong>iki kez</strong> yansıyan ışıkla oluşur ve başının gölgesinden yaklaşık 51 derece uzaktadır. Her yansımada ışığın bir kısmı damladan kaçar; bu yüzden ana gökkuşağından daha soluktur. Renklerinin sırası da terstir: kırmızı içte, mor dıştadır."
        ],
        [
          "p",
          "İki yayın arasındaki gökyüzüne bakarsan çevresindeki gökyüzünden daha karanlık olduğunu görürsün. Bir kez yansıyan ışık yaklaşık 42 derecenin içinde, iki kez yansıyan ışık ise yaklaşık 51 derecenin dışında çıkar; bu yüzden aradaki damlalar gözüne çok az ışık gönderir. Bu banda Alexander’ın karanlık bandı denir; adını, onu MS 200 dolaylarında tanımlayan Yunan filozof Afrodisiaslı Aleksandros’tan (Alexander) alır."
        ],
        [
          "h2",
          "Gökkuşağında kaç renk var?"
        ],
        [
          "p",
          "Gökkuşağının renkleri kırmızıdan mora boşluksuz ve yumuşak bir geçişle ilerler. Kırmızı ile turuncu arasında sayısız ton vardır ve bir rengin bitip ötekinin başladığı sabit bir çizgi yoktur. “Gökkuşağının yedi rengi” bir adlandırma biçimidir, ayrı ışık türlerinin sayısı değildir. Newton tayfı (spektrumu) turuncu ve çivit mavisini ekleyerek yediye ayırdı; bunu kısmen müzikteki gamın yedi notasına uydurmak için yaptı ve onun listesi yaygın biçimde kullanılır oldu. Farklı yerlerde ve zamanlarda insanlar renkleri farklı saymıştır; bugün bazı insanlar çivit mavisini çıkarıp altı renk sayar."
        ],
        [
          "h2",
          "Nerede görürsün"
        ],
        [
          "ul",
          [
            "<strong>Sağanaktan sonra, sabah ya da akşam</strong>: sağanak geçip güneş henüz alçaktayken açınca, güneşin karşısındaki gökyüzüne bak. Havada hâlâ yağmur damlaları varsa gökkuşağı belirir.",
            "<strong>Şelaleler ve süs havuzları</strong>: düşen suyun saçtığı damlacıklarda, güneş arkandaysa açık bir günde bile gökkuşağı görebilirsin.",
            "<strong>Bahçe fıskiyeleri ve deniz serpintisi</strong>: suyun havada damlalara dağıldığı her yerde aynı süreç küçük bir gökkuşağı oluşturabilir.",
            "<strong>Sis yayı</strong>: siste damlacıklar o kadar küçüktür ki renkler birbirine karışır ve geniş, neredeyse beyaz bir yay görebilirsin."
          ]
        ],
        [
          "h2",
          "Oyunda"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’de ne yağmur damlası ne de gökkuşağı vardır. Bu sayfaya en yakın parça, 3. bölüm “Dispersion” (dispersiyon) bölümündeki prizmadır. Oyundaki prizma beyaz ışığı yalnızca ışık belirli bir yüzden girdiğinde kırmızı, yeşil ve maviye ayırır (kuralın tamamı dispersiyon sayfasındadır)."
        ],
        [
          "p",
          "Oyun bu ayrılmayı sabit bir kuralla yapar; ışığın ne kadar büküldüğünü (kırılma açısını) hesaplamaz. Yine de beyaz ışığın birçok renk içerdiği ve her rengin kendi yoluna gidebildiği fikri, gökkuşağının ardındaki fikirle aynıdır. Prizmanın kendisi <a href=\"/tr/learn/dispersion/\">ışığın dispersiyonu</a> sayfasında anlatılır; prizmalı tahtalar da sık sık <a href=\"/tr/daily/\">günün bulmacası</a>nda karşına çıkar."
        ]
      ],
      "check": [
        {
          "q": "Gökkuşağını görmek için neden sırtını güneşe dönmen gerekir?",
          "a": "Damlaların içinde yansıyan ışık güneşe doğru geri çıkar. Gökkuşağının merkezi güneşin tam karşısındaki noktadır, yani başının gölgesidir."
        },
        {
          "q": "Ana gökkuşağında kırmızı neden dış taraftadır?",
          "a": "Kırmızı ışık damlalardan başının gölgesine göre yaklaşık 42 derecede toplanarak çıkar, mor ise yaklaşık 40 derecede. Bu yüzden sana kırmızı gönderen damlalar mor gönderen damlalardan daha dışarıdadır ve kırmızı dışta görünür."
        },
        {
          "q": "Yaz öğle saatlerinde gökkuşağını görmek neden zordur?",
          "a": "Gökkuşağının tepesinin yüksekliği, yaklaşık 42 dereceden güneşin yüksekliği çıkarılarak bulunur. Çoğu yerde yaz öğle saatlerinde güneş yaklaşık 42 dereceden daha yüksektedir; bu yüzden gökkuşağının oluşacağı yer ufkun altında kalır."
        },
        {
          "q": "Çift gökkuşağında dış yaydaki renk sırası iç yaydakiyle nasıl karşılaştırılır?",
          "a": "Terstir. Dış yay, damlaların içinde iki kez yansıyan ışıkla oluşur; içinde kırmızı, dışında mor vardır. Ayrıca ana yaydan daha soluktur."
        }
      ],
      "differs": [
        "Oyunda su damlası yoktur ve ışık hiçbir zaman bir damlanın arka yüzünden yansıyıp geri çıkmaz. Gökkuşağını oluşturan ışık yolu oyunun dışında kalır.",
        "Gökkuşağında turuncu ve çivit mavisi gibi adı konmuş pek çok renk vardır ve aralarında boşluk yoktur; oyundaki ayrılma ise yalnızca üç renk verir.",
        "Oyun bükülme açılarını hesaplamaz ve ayrılan ışınlar yalnızca ızgaranın dört yönünde ilerler. Gökkuşağının 42 derece ya da 51 derece gibi açıları oyunda yoktur.",
        "Oyundaki her ışın eşit parlaklıktadır. Gerçek gökyüzünde ikincil yay daha soluk, iki yay arasındaki bant daha karanlıktır; yani parlaklık yerden yere değişir."
      ]
    },

    "zh-Hant": {
      "title": "彩虹",
      "seoTitle": "彩虹是怎麼形成的？雨滴中的折射與反射，以及紅色為什麼在外側 | PRISM",
      "subtitle": "用噴霧瓶做彩虹 · 延伸內容",
      "desc": "為什麼要背對太陽才看得到彩虹？彩虹為什麼是圓的？為什麼紅色在外側？先用噴霧瓶自己做一道彩虹，再跟著光走進雨滴，說明雙彩虹，以及為什麼中午很少看到彩虹。",
      "definition": "彩虹是在太陽對面的天空中看到的一道弧形彩帶。常見的彩虹（主虹）是這樣形成的：陽光射入雨滴時發生偏折（折射），在雨滴背面反射一次，射出時再偏折一次。不同顏色的光偏折的程度略有不同，所以各種顏色以稍微不同的角度射出，我們就看到一條條色帶。",
      "level": "國小高年級到國中（10～15 歲）",
      "minutes": "20 分鐘",
      "materials": "能噴出細霧的噴霧瓶（沒有的話，也可以用能噴成水霧的澆花水管）、晴天早上或傍晚前有陽光照到的院子或操場、記錄用的紙和鉛筆。",
      "curriculum": "我們沒有找到專門談彩虹的成就標準，可以當作延伸活動。英國（英格蘭）KS3 的光單元談到白光和稜鏡，這一頁在此基礎上進一步追蹤光在雨滴中的路徑。適合在學過光的折射和反射之後接著看。這是在說明英格蘭的課程，這個主題在你所在地區的課程中怎麼安排，可能會不一樣。",
      "body": [
        [
          "h2",
          "小實驗"
        ],
        [
          "p",
          "在晴天太陽還低的時候（早上或傍晚前）到戶外去。彩虹出現在太陽的對面，所以要背對太陽站好，先找到自己在地上的影子。頭部影子所在的位置，就是你會看到的彩虹的中心。"
        ],
        [
          "ol",
          [
            "背對太陽，把噴霧瓶朝前上方連噴幾下，噴出細細的水霧。用水管的話，用手指壓住水管口，讓水散成霧狀。",
            "看離頭部影子約 42 度的地方。把手臂伸直、手指張開，從拇指尖到小指尖大約是 20 度，所以大約是離影子兩個手掌寬的地方。每個人的手大小不同，這只是粗略的估計。",
            "看到彩虹後，記下最外側和最內側的顏色。",
            "往旁邊走幾步，再噴一次。彩虹是留在原地，還是跟著你移動？",
            "如果天氣允許，在中午（特別是夏天）再試一次。用同樣的方法看得到彩虹嗎？如果看得到，大概在哪裡？"
          ]
        ],
        [
          "p",
          "通常會看到這樣的結果：彩虹外側是紅色，內側是紫色。你一移動，彩虹也跟著移動，始終在離頭部影子同樣遠的地方。中午太陽很高的時候，很難找到彩虹，或者只有把水霧噴在腳前低處、低頭往下看時才看得到。"
        ],
        [
          "note",
          "<strong>安全</strong>：千萬不要直視太陽，這個實驗是背對太陽做的。不要對著別人的臉、電源插座或手機等電器噴水。地面濕了很滑，不要奔跑。夏天中午要戴帽子、多喝水，不要在外面待太久。"
        ],
        [
          "h2",
          "發生了什麼事"
        ],
        [
          "p",
          "跟著一道陽光走進一顆圓圓的水滴。光從空氣進入水中時會偏折（<a href=\"/zh-Hant/learn/refraction/\">光的折射</a>）。光到達水滴背面，一部分被反射回來（<a href=\"/zh-Hant/learn/reflection/\">光的反射</a>）。光從水滴射回空氣時，再偏折一次。這樣，光會斜斜地朝太陽所在的那一側射回去。"
        ],
        [
          "p",
          "水讓紫光偏折得比紅光稍微多一些（<a href=\"/zh-Hant/learn/dispersion/\">光的色散</a>），所以就算是從同一顆水滴射出的光，不同顏色的方向也略有不同。以從太陽經過你的頭部延伸到影子的那條線為基準來量，紅光集中在約 42 度附近射出，紫光集中在約 40 度附近。這些集中的光就是彩虹。"
        ],
        [
          "h3",
          "為什麼要背對太陽"
        ],
        [
          "p",
          "在水滴內反射的光會朝太陽那一側射回來。要接收到這些光，太陽必須在你身後，水滴必須在你前面。彩虹的中心是正對著太陽的那一點，也就是你頭部影子所指的地方。"
        ],
        [
          "h3",
          "為什麼是圓弧形"
        ],
        [
          "p",
          "離頭部影子約 42 度的位置，上下左右都有。把它們連起來，就是以影子為中心的一個圓。這個圓上的水滴都把同一種顏色的光送進你的眼睛，所以彩虹看起來是圓的一部分。地面以下沒有能送光過來的水滴，所以通常只看得到圓的上半部，也就是一道弧。"
        ],
        [
          "h3",
          "為什麼紅色在外側"
        ],
        [
          "p",
          "每顆水滴都會把各種顏色的光射向許多方向，但哪種顏色最強地進入你的眼睛，取決於這顆水滴離影子有多遠。離影子約 42 度的水滴把紅光送進你的眼睛，約 40 度的水滴送來紫光。42 度比 40 度更靠外，所以紅色在外側，紫色在內側。還有一些光以更小的角度射出，所以彩虹內側的天空看起來比外側稍微亮一些。"
        ],
        [
          "h3",
          "太陽越低，彩虹越高"
        ],
        [
          "p",
          "太陽接近地平線時，頭部影子所指的方向也接近地平線，彩虹頂端可以升到地平線以上約 42 度。太陽升得越高，影子所指的點就越往地平線以下降，彩虹也跟著下沉。太陽一旦高出地平線約 42 度以上，在平坦地面上方下雨的天空中就不會出現彩虹。這就是夏天中午很少看到彩虹的原因。同樣的道理，早上的彩虹出現在西邊的天空，傍晚的彩虹出現在東邊的天空。"
        ],
        [
          "h3",
          "你自己的彩虹"
        ],
        [
          "p",
          "彩虹不是放在某個地方的物體，而是位於太陽對面、剛好和你的眼睛成合適角度的那些水滴所形成的圖案。站在你旁邊的人看到的是來自其他水滴的光，所以在某種意義上，他看到的彩虹和你的略有不同。你朝它走過去，它就往後退，所以你永遠走不到彩虹的盡頭。在飛機上或高山上，下方也有水滴，彩虹不再被地面擋住，有時看得到完整的圓。"
        ],
        [
          "h2",
          "雙彩虹"
        ],
        [
          "p",
          "運氣好的話，你會在第一道彩虹外側再看到一道比較淡的彩虹。這道副虹是光在水滴內<strong>兩次</strong>反射後射出形成的，位在離頭部影子約 51 度的地方。每反射一次，都有一部分光從水滴中漏出去，所以它比主虹淡。它的顏色順序也是相反的：紅色在內側，紫色在外側。"
        ],
        [
          "p",
          "看看兩道彩虹之間的天空，會發現它比周圍暗。反射一次的光在約 42 度以內射出，反射兩次的光在約 51 度以外射出，所以兩者之間的水滴送進你眼睛的光很少。這條帶叫作「亞歷山大暗帶」，名稱來自約西元 200 年描述過它的古希臘哲學家阿佛洛狄西亞的亞歷山大。"
        ],
        [
          "h2",
          "彩虹有幾種顏色？"
        ],
        [
          "p",
          "彩虹的顏色從紅到紫連續不斷地過渡，中間沒有空隙。紅色和橙色之間也有數不清的顏色，沒有固定的界線標出一種顏色在哪裡結束、下一種顏色從哪裡開始。「彩虹七色」是一種命名方式，並不是說光只有七種。牛頓把光譜分成七種顏色，加入了橙色和靛色，部分原因是為了對應音階中的七個音，他的分法後來被廣泛使用。不同地方、不同時代的人對彩虹顏色的算法不同，現在也有人拿掉靛色，只說六種顏色。"
        ],
        [
          "h2",
          "在哪裡看得到"
        ],
        [
          "ul",
          [
            "<strong>陣雨過後的早上或傍晚</strong>：陣雨過去，太陽還低的時候露臉，就看看太陽對面的天空。如果空中還有雨滴，就會出現彩虹。",
            "<strong>瀑布和噴泉</strong>：在落水濺起的水霧中，只要背對太陽，晴天也看得到彩虹。",
            "<strong>草坪灑水器和海浪水花</strong>：只要有水散成水滴飄在空中的地方，都可能以同樣的原理形成小彩虹。",
            "<strong>霧虹</strong>：霧中的水滴非常小，各種顏色互相暈開混在一起，有時看得到一道寬寬的、幾乎是白色的彩虹。"
          ]
        ],
        [
          "h2",
          "遊戲裡的場景"
        ],
        [
          "p",
          "A Driven 開發的光線謎題遊戲 PRISM 裡沒有雨滴，也沒有彩虹。和這一頁最接近的零件，是第 3 章「色散」裡的稜鏡。遊戲裡的稜鏡只有在白光從某一個特定的面射入時，才會把它分成紅、綠、藍三道（詳細規則在光的色散頁面）。"
        ],
        [
          "p",
          "遊戲用固定的規則處理這種分光，並不計算光偏折了多少（折射角）。不過，「白光裡含有許多顏色，每種顏色可以走自己的路」這個想法，和彩虹背後的道理是一樣的。稜鏡本身在<a href=\"/zh-Hant/learn/dispersion/\">光的色散</a>頁面裡介紹，<a href=\"/zh-Hant/daily/\">每日謎題</a>也常出現有稜鏡的關卡。"
        ]
      ],
      "check": [
        {
          "q": "為什麼要背對太陽站著才看得到彩虹？",
          "a": "因為在水滴內反射的光會朝太陽那一側射回來。彩虹以正對太陽的那一點為中心，也就是你頭部的影子。"
        },
        {
          "q": "主虹為什麼紅色在外側？",
          "a": "紅光集中在離頭部影子約 42 度的方向從水滴射出，紫光集中在約 40 度。所以送來紅光的水滴比送來紫光的水滴更靠外，紅色就出現在外側。"
        },
        {
          "q": "夏天中午為什麼很難看到彩虹？",
          "a": "彩虹頂端的高度大約是 42 度減去太陽的高度。在大多數地方，夏天中午太陽高於約 42 度，所以彩虹應該出現的位置落到了地平線以下。"
        },
        {
          "q": "雙彩虹中，外側那道彩虹的顏色順序和內側的比起來有什麼不同？",
          "a": "順序是相反的。外側的彩虹是光在水滴內反射兩次形成的，紅色在內側，紫色在外側。它也比主虹淡。"
        }
      ],
      "differs": [
        "遊戲裡沒有水滴，光也不會在水滴背面反射後再射出來。形成彩虹的光路發生在遊戲之外。",
        "彩虹有許多有名字的顏色，例如橙色和靛色，顏色之間沒有空隙；而遊戲裡分出的光只有三種顏色。",
        "遊戲不計算光偏折的角度，分出的光也只沿著格子的四個方向前進。彩虹的約 42 度、約 51 度這樣的角度，在遊戲裡並不存在。",
        "遊戲裡每一道光都一樣亮。在真實的天空中，副虹比較淡，兩道彩虹之間的帶也比較暗，亮度會隨位置改變。"
      ]
    },

    "th": {
      "title": "รุ้งกินน้ำ",
      "seoTitle": "รุ้งกินน้ำเกิดขึ้นได้อย่างไร: การหักเหและการสะท้อนในหยดน้ำฝน และทำไมสีแดงอยู่ด้านนอก | PRISM",
      "subtitle": "สร้างรุ้งด้วยขวดสเปรย์ · เนื้อหาต่อยอด",
      "desc": "ทำไมต้องหันหลังให้ดวงอาทิตย์จึงจะเห็นรุ้ง ทำไมรุ้งจึงโค้งเป็นวง และทำไมสีแดงอยู่ด้านนอก ลองสร้างรุ้งเองด้วยขวดสเปรย์ แล้วตามแสงเข้าไปในหยดน้ำฝน เพื่ออธิบายรุ้งสองชั้นและเหตุผลที่แทบไม่เห็นรุ้งตอนเที่ยงวัน",
      "definition": "รุ้งกินน้ำคือแถบสีรูปโค้งที่เห็นบนท้องฟ้าฝั่งตรงข้ามกับดวงอาทิตย์ รุ้งที่เห็นกันทั่วไป (รุ้งปฐมภูมิ) เกิดเมื่อแสงอาทิตย์หักเหขณะเข้าสู่หยดน้ำฝน สะท้อนที่ผิวด้านหลังของหยดน้ำหนึ่งครั้ง แล้วหักเหอีกครั้งขณะออกมา เนื่องจากแต่ละสีหักเหได้ไม่เท่ากันเล็กน้อย สีต่าง ๆ จึงออกมาในมุมที่ต่างกันเล็กน้อย เราจึงเห็นเป็นแถบสี",
      "level": "ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น (อายุ 10 ถึง 15 ปี)",
      "minutes": "20 นาที",
      "materials": "ขวดสเปรย์ที่พ่นละอองน้ำได้ละเอียด (หรือสายยางรดน้ำที่ทำให้น้ำเป็นละอองได้) สนามหญ้าหรือสนามโรงเรียนที่มีแดดในตอนเช้าหรือช่วงบ่ายแก่ ๆ และกระดาษกับดินสอสำหรับจดบันทึก",
      "curriculum": "เราไม่พบตัวชี้วัดที่ว่าด้วยรุ้งกินน้ำโดยเฉพาะ จึงใช้หน้านี้เป็นกิจกรรมต่อยอดได้ ข้อมูลต่อไปนี้อ้างถึงหลักสูตรของอังกฤษ หน่วยเรื่องแสงระดับ KS3 ของอังกฤษ (England) กล่าวถึงแสงขาวและปริซึม และหน้านี้ต่อยอดจากเรื่องนั้นด้วยการติดตามเส้นทางของแสงในหยดน้ำฝน เหมาะจะเรียนหลังจากนักเรียนได้รู้จักการหักเหและการสะท้อนของแสงแล้ว ลำดับของหัวข้อนี้ในหลักสูตรของคุณอาจแตกต่างออกไป",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "ออกไปข้างนอกในวันที่แดดดีขณะที่ดวงอาทิตย์ยังอยู่ต่ำ (ตอนเช้าหรือช่วงบ่ายแก่ ๆ) รุ้งเกิดขึ้นทางฝั่งตรงข้ามกับดวงอาทิตย์ จึงให้ยืนหันหลังให้ดวงอาทิตย์ แล้วหาเงาของตัวเองบนพื้นก่อน เงาของศีรษะคือจุดศูนย์กลางของรุ้งที่เราจะเห็น"
        ],
        [
          "ol",
          [
            "หันหลังให้ดวงอาทิตย์ แล้วฉีดสเปรย์ขึ้นไปข้างหน้าหลาย ๆ ครั้งให้เกิดละอองน้ำละเอียด ถ้าใช้สายยาง ให้ใช้นิ้วกดที่ปลายสายเพื่อให้น้ำกระจายเป็นละออง",
            "มองไปที่จุดที่ห่างจากเงาศีรษะประมาณ 42 องศา เหยียดแขนตรงแล้วกางนิ้วให้สุด ระยะจากปลายนิ้วโป้งถึงปลายนิ้วก้อยคือประมาณ 20 องศา จึงให้มองห่างจากเงาไปราวสองช่วงฝ่ามือ ค่านี้เป็นเพียงการกะคร่าว ๆ เพราะมือของแต่ละคนไม่เท่ากัน",
            "เมื่อเห็นรุ้งแล้ว ให้จดสีที่อยู่ขอบด้านนอกสุดและสีที่อยู่ขอบด้านในสุด",
            "เดินไปด้านข้างสักสองสามก้าวแล้วฉีดอีกครั้ง รุ้งยังอยู่ที่เดิม หรือเคลื่อนตามเราไป",
            "ถ้าอากาศเอื้ออำนวย ให้ลองอีกครั้งช่วงเที่ยงวัน (โดยเฉพาะหน้าร้อน) ยังเห็นรุ้งด้วยวิธีเดียวกันหรือไม่ ถ้าเห็น เห็นที่ตรงไหน"
          ]
        ],
        [
          "p",
          "โดยทั่วไปจะเห็นแบบนี้ รุ้งมีสีแดงอยู่ด้านนอกและสีม่วงอยู่ด้านใน เมื่อเราเคลื่อนที่ รุ้งก็เคลื่อนตาม และอยู่ห่างจากเงาศีรษะเท่าเดิมเสมอ ช่วงเที่ยงวันที่ดวงอาทิตย์อยู่สูง จะหารุ้งได้ยาก หรือจะเห็นได้ก็ต่อเมื่อฉีดละอองน้ำต่ำ ๆ ตรงหน้าเท้าแล้วก้มมองลงไปเท่านั้น"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: ห้ามมองดวงอาทิตย์โดยตรงเด็ดขาด การทดลองนี้ทำโดยหันหลังให้ดวงอาทิตย์ อย่าฉีดน้ำใส่หน้าคนอื่น ปลั๊กไฟ หรืออุปกรณ์ไฟฟ้าอย่างโทรศัพท์ พื้นเปียกลื่น จึงห้ามวิ่ง ช่วงเที่ยงวันในหน้าร้อน ให้สวมหมวก ดื่มน้ำ และอย่าอยู่กลางแดดนาน"
        ],
        [
          "h2",
          "เกิดอะไรขึ้น"
        ],
        [
          "p",
          "ลองตามแสงอาทิตย์หนึ่งลำเข้าไปในหยดน้ำทรงกลม เมื่อแสงผ่านจากอากาศเข้าสู่น้ำ แสงจะหักเห (<a href=\"/th/learn/refraction/\">การหักเหของแสง</a>) เมื่อไปถึงผิวด้านหลังของหยดน้ำ แสงส่วนหนึ่งจะสะท้อนกลับ (<a href=\"/th/learn/reflection/\">การสะท้อนของแสง</a>) และเมื่อออกจากหยดน้ำสู่อากาศ แสงจะหักเหอีกครั้ง แสงจึงออกมาในแนวเฉียงย้อนกลับไปทางฝั่งที่ดวงอาทิตย์อยู่"
        ],
        [
          "p",
          "น้ำทำให้แสงสีม่วงหักเหมากกว่าแสงสีแดงเล็กน้อย (<a href=\"/th/learn/dispersion/\">การกระจายแสง</a>) ดังนั้นแม้เป็นแสงที่ออกจากหยดน้ำเดียวกัน แต่ละสีก็ไปในทิศทางที่ต่างกันเล็กน้อย หากวัดจากเส้นที่ลากจากดวงอาทิตย์ผ่านศีรษะของเราไปยังเงา แสงสีแดงจะออกมารวมกันมากที่ราว 42 องศา และแสงสีม่วงที่ราว 40 องศา แสงที่รวมกันนี้เองคือรุ้ง"
        ],
        [
          "h3",
          "ทำไมต้องหันหลังให้ดวงอาทิตย์"
        ],
        [
          "p",
          "แสงที่สะท้อนภายในหยดน้ำจะย้อนออกมาทางฝั่งดวงอาทิตย์ เพื่อจะรับแสงนั้น ดวงอาทิตย์ต้องอยู่ข้างหลังเรา และหยดน้ำต้องอยู่ข้างหน้า จุดศูนย์กลางของรุ้งคือจุดที่อยู่ตรงข้ามกับดวงอาทิตย์พอดี ซึ่งก็คือจุดที่เงาศีรษะของเราชี้ไป"
        ],
        [
          "h3",
          "ทำไมรุ้งจึงโค้งเป็นวง"
        ],
        [
          "p",
          "ตำแหน่งที่ห่างจากเงาศีรษะประมาณ 42 องศามีอยู่ทั้งด้านบน ด้านล่าง ด้านซ้าย และด้านขวา เมื่อลากเส้นเชื่อมกันจะได้วงกลมรอบเงา หยดน้ำทุกหยดบนวงกลมนั้นส่งแสงสีเดียวกันมาที่ตาเรา รุ้งจึงดูเป็นส่วนหนึ่งของวงกลม ใต้พื้นดินไม่มีหยดน้ำที่จะส่งแสงมา ปกติเราจึงเห็นเพียงส่วนบนของวงกลม คือเป็นเส้นโค้ง"
        ],
        [
          "h3",
          "ทำไมสีแดงอยู่ด้านนอก"
        ],
        [
          "p",
          "หยดน้ำแต่ละหยดส่งแสงทุกสีออกไปหลายทิศทาง แต่สีที่เข้าตาเรามากที่สุดขึ้นอยู่กับว่าหยดน้ำนั้นอยู่ห่างจากเงามากเท่าใด หยดน้ำที่ห่างจากเงาประมาณ 42 องศาส่งแสงสีแดงมาที่ตาเรา และหยดน้ำที่ห่างประมาณ 40 องศาส่งแสงสีม่วงมา เนื่องจาก 42 องศาอยู่ไกลออกไปกว่า 40 องศา สีแดงจึงอยู่ด้านนอกและสีม่วงอยู่ด้านใน แสงบางส่วนยังออกมาที่มุมเล็กกว่านั้นด้วย ท้องฟ้าด้านในรุ้งจึงดูสว่างกว่าท้องฟ้าด้านนอกเล็กน้อย"
        ],
        [
          "h3",
          "ดวงอาทิตย์ยิ่งต่ำ รุ้งยิ่งสูง"
        ],
        [
          "p",
          "เมื่อดวงอาทิตย์อยู่ใกล้ขอบฟ้า เงาศีรษะก็ชี้ไปใกล้ขอบฟ้าด้วย และยอดของรุ้งจะขึ้นไปสูงได้ประมาณ 42 องศาเหนือขอบฟ้า ยิ่งดวงอาทิตย์ขึ้นสูง จุดที่เงาชี้ก็ยิ่งต่ำลงไปใต้ขอบฟ้า และรุ้งก็จมต่ำลงตาม เมื่อดวงอาทิตย์อยู่สูงจากขอบฟ้าเกินประมาณ 42 องศา รุ้งจะไม่ปรากฏบนท้องฟ้าที่มีฝนเหนือพื้นราบ นี่คือเหตุผลที่แทบไม่เห็นรุ้งตอนเที่ยงวันในหน้าร้อน ด้วยเหตุผลเดียวกัน รุ้งตอนเช้าจึงเกิดทางทิศตะวันตก และรุ้งตอนเย็นเกิดทางทิศตะวันออก"
        ],
        [
          "h3",
          "รุ้งของเราเอง"
        ],
        [
          "p",
          "รุ้งไม่ใช่วัตถุที่ตั้งอยู่ ณ ที่ใดที่หนึ่ง แต่เป็นภาพที่เกิดจากหยดน้ำที่อยู่ในมุมพอดีจากตาเรา ทางฝั่งตรงข้ามกับดวงอาทิตย์ คนที่ยืนข้าง ๆ เราเห็นแสงจากหยดน้ำคนละชุด จึงอาจกล่าวได้ว่าเขาเห็นรุ้งที่ต่างจากเราเล็กน้อย ถ้าเดินเข้าไปหา รุ้งก็จะถอยห่างออกไป เราจึงไปไม่ถึงปลายรุ้งเลย เมื่ออยู่บนเครื่องบินหรือบนภูเขาสูงที่มีหยดน้ำอยู่ด้านล่างด้วย พื้นดินจะไม่บังรุ้งอีก บางครั้งจึงเห็นรุ้งเป็นวงกลมเต็มวง"
        ],
        [
          "h2",
          "รุ้งสองชั้น"
        ],
        [
          "p",
          "ถ้าโชคดี จะเห็นรุ้งจาง ๆ อีกเส้นหนึ่งอยู่ด้านนอกรุ้งเส้นแรก รุ้งทุติยภูมินี้เกิดจากแสงที่สะท้อนภายในหยดน้ำ<strong>สองครั้ง</strong>ก่อนออกมา และอยู่ห่างจากเงาศีรษะประมาณ 51 องศา ทุกครั้งที่สะท้อน แสงส่วนหนึ่งจะหลุดออกจากหยดน้ำ รุ้งเส้นนี้จึงจางกว่ารุ้งหลัก ลำดับสีของมันยังกลับกันด้วย คือสีแดงอยู่ด้านในและสีม่วงอยู่ด้านนอก"
        ],
        [
          "p",
          "ถ้ามองท้องฟ้าระหว่างรุ้งสองเส้น จะเห็นว่ามืดกว่าท้องฟ้ารอบ ๆ แสงที่สะท้อนหนึ่งครั้งออกมาภายในมุมประมาณ 42 องศา และแสงที่สะท้อนสองครั้งออกมาที่มุมเกินประมาณ 51 องศา หยดน้ำที่อยู่ระหว่างนั้นจึงส่งแสงมาที่ตาเราน้อยมาก แถบนี้เรียกว่า “แถบมืดของอเล็กซานเดอร์” ตามชื่ออเล็กซานเดอร์แห่งอโฟรดิเซียส นักปรัชญาชาวกรีกที่บรรยายถึงแถบนี้ไว้ราว ค.ศ. 200"
        ],
        [
          "h2",
          "รุ้งมีกี่สี"
        ],
        [
          "p",
          "สีของรุ้งไล่ต่อเนื่องกันจากแดงไปจนถึงม่วงโดยไม่มีช่องว่าง ระหว่างสีแดงกับสีส้มก็มีเฉดสีนับไม่ถ้วน และไม่มีเส้นแบ่งตายตัวว่าสีหนึ่งสิ้นสุดและอีกสีเริ่มต้นที่ใด “รุ้งเจ็ดสี” เป็นวิธีตั้งชื่อของคน ไม่ได้หมายความว่าแสงมีเจ็ดชนิดแยกกัน นิวตันแบ่งสเปกตรัมออกเป็นเจ็ดสี โดยเพิ่มสีส้มและสีคราม ส่วนหนึ่งเพื่อให้ตรงกับเจ็ดเสียงของบันไดเสียงดนตรี และการแบ่งแบบของเขาก็ใช้กันแพร่หลาย ผู้คนในแต่ละที่และแต่ละยุคนับสีของรุ้งต่างกันไป และปัจจุบันบางคนก็ตัดสีครามออกแล้วเรียกเป็นหกสี"
        ],
        [
          "h2",
          "พบเห็นได้ที่ไหน"
        ],
        [
          "ul",
          [
            "<strong>หลังฝนซู่ ช่วงเช้าหรือเย็น</strong>: เมื่อฝนซู่ผ่านไปและดวงอาทิตย์ออกมาขณะที่ยังอยู่ต่ำ ให้มองท้องฟ้าฝั่งตรงข้ามกับดวงอาทิตย์ ถ้ายังมีหยดน้ำฝนลอยอยู่ในอากาศ รุ้งก็จะปรากฏ",
            "<strong>น้ำตกและน้ำพุ</strong>: ในละอองน้ำจากน้ำที่ตกลงมา ถ้าหันหลังให้ดวงอาทิตย์ ก็เห็นรุ้งได้แม้ในวันที่ท้องฟ้าแจ่มใส",
            "<strong>สปริงเกอร์รดน้ำในสวนและละอองน้ำทะเล</strong>: ที่ไหนก็ตามที่น้ำกระจายเป็นหยดเล็ก ๆ ในอากาศ ก็อาจเกิดรุ้งเล็ก ๆ ได้ด้วยหลักการเดียวกัน",
            "<strong>รุ้งหมอก</strong>: ในหมอก หยดน้ำมีขนาดเล็กมากจนสีต่าง ๆ เลือนเข้าหากัน จึงอาจเห็นรุ้งแถบกว้างที่เกือบเป็นสีขาว"
          ]
        ],
        [
          "h2",
          "ฉากในเกม"
        ],
        [
          "p",
          "PRISM เกมปริศนาแสงของ A Driven ไม่มีหยดน้ำฝนและไม่มีรุ้ง ชิ้นส่วนที่ใกล้กับหน้านี้มากที่สุดคือปริซึมในบทที่ 3 “Dispersion” (การกระจายแสง) ปริซึมในเกมจะแยกแสงขาวเป็นสีแดง เขียว และน้ำเงิน ก็ต่อเมื่อแสงเข้ามาทางด้านที่กำหนดไว้เพียงด้านเดียวเท่านั้น (กฎทั้งหมดอยู่ในหน้าการกระจายแสง)"
        ],
        [
          "p",
          "เกมจัดการการแยกแสงนี้ด้วยกฎตายตัว และไม่ได้คำนวณว่าแสงหักเหไปมากเท่าใด (มุมหักเห) ถึงอย่างนั้น แนวคิดที่ว่าแสงขาวมีหลายสีรวมอยู่ และแต่ละสีไปทางของตัวเองได้ ก็เป็นแนวคิดเดียวกับที่อยู่เบื้องหลังรุ้ง เรื่องปริซึมอยู่ในหน้า<a href=\"/th/learn/dispersion/\">การกระจายแสง</a> และ<a href=\"/th/daily/\">ปริศนาประจำวัน</a>ก็มักมีกระดานที่มีปริซึม"
        ]
      ],
      "check": [
        {
          "q": "ทำไมต้องยืนหันหลังให้ดวงอาทิตย์จึงจะเห็นรุ้ง",
          "a": "เพราะแสงที่สะท้อนภายในหยดน้ำจะย้อนออกมาทางฝั่งดวงอาทิตย์ รุ้งมีจุดศูนย์กลางอยู่ที่จุดตรงข้ามกับดวงอาทิตย์พอดี ซึ่งก็คือเงาศีรษะของเรา"
        },
        {
          "q": "ทำไมสีแดงจึงอยู่ด้านนอกของรุ้งหลัก",
          "a": "แสงสีแดงออกจากหยดน้ำรวมกันมากที่ราว 42 องศาจากเงาศีรษะ และแสงสีม่วงที่ราว 40 องศา หยดน้ำที่ส่งแสงสีแดงมาจึงอยู่ไกลออกไปกว่าหยดน้ำที่ส่งแสงสีม่วงมา สีแดงจึงปรากฏอยู่ด้านนอก"
        },
        {
          "q": "ทำไมจึงเห็นรุ้งได้ยากตอนเที่ยงวันในหน้าร้อน",
          "a": "ยอดของรุ้งสูงประมาณ 42 องศาลบด้วยความสูงของดวงอาทิตย์ ในพื้นที่ส่วนใหญ่ ช่วงเที่ยงวันในหน้าร้อนดวงอาทิตย์อยู่สูงกว่าประมาณ 42 องศา ตำแหน่งที่รุ้งจะเกิดจึงอยู่ใต้ขอบฟ้า"
        },
        {
          "q": "ในรุ้งสองชั้น ลำดับสีของรุ้งเส้นนอกต่างจากรุ้งเส้นในอย่างไร",
          "a": "ลำดับสีกลับกัน รุ้งเส้นนอกเกิดจากแสงที่สะท้อนภายในหยดน้ำสองครั้ง มีสีแดงอยู่ด้านในและสีม่วงอยู่ด้านนอก และยังจางกว่ารุ้งหลักด้วย"
        }
      ],
      "differs": [
        "เกมไม่มีหยดน้ำ และแสงไม่เคยสะท้อนที่ผิวด้านหลังของหยดน้ำแล้วย้อนออกมา เส้นทางของแสงที่ทำให้เกิดรุ้งเป็นเรื่องที่อยู่นอกเกม",
        "รุ้งมีสีที่มีชื่อเรียกหลายสี เช่น สีส้มและสีคราม และไม่มีช่องว่างระหว่างสี ส่วนการแยกแสงในเกมให้เพียงสามสี",
        "เกมไม่คำนวณมุมหักเห และลำแสงที่แยกออกไปเดินทางได้เพียงสี่ทิศตามตาราง มุมอย่างประมาณ 42 องศาหรือประมาณ 51 องศาของรุ้งไม่มีอยู่ในเกม",
        "ลำแสงทุกลำในเกมสว่างเท่ากัน บนท้องฟ้าจริง รุ้งทุติยภูมิจางกว่า และแถบระหว่างรุ้งสองเส้นมืดกว่า ความสว่างจึงเปลี่ยนไปตามตำแหน่ง"
      ]
    },

    "ru": {
      "title": "Радуга",
      "seoTitle": "Как образуется радуга? Свет в капле дождя и почему красный снаружи | PRISM",
      "subtitle": "Радуга из пульверизатора · дополнительная тема",
      "desc": "Почему радугу видно, только когда солнце за спиной, почему она круглая и почему красный цвет снаружи? Сделайте свою радугу с помощью пульверизатора, а затем проследите путь света в капле дождя, чтобы объяснить двойную радугу и то, почему в полдень радуга бывает редко.",
      "definition": "Радуга – это разноцветная дуга, которую видно на небе со стороны, противоположной солнцу. Обычная (первичная) радуга появляется, когда солнечный свет входит в капли дождя, преломляется при входе, один раз отражается от задней стороны капли и снова преломляется при выходе. Поскольку каждый цвет преломляется немного по-разному, цвета выходят под немного разными углами, и мы видим цветные полосы.",
      "level": "от старших классов начальной школы до основной школы (10–15 лет)",
      "minutes": "20 минут",
      "materials": "Пульверизатор, дающий мелкую водяную пыль (или садовый шланг, который можно переключить на распыление), солнечный двор или площадка утром либо ближе к вечеру, а также бумага и карандаш для записей.",
      "curriculum": "Мы не нашли требований, посвящённых именно радуге, поэтому материал можно использовать как дополнительное задание. Раздел о свете KS3 в Англии (England) рассматривает белый свет и призмы, а эта страница продолжает эту тему и прослеживает путь света в капле дождя. Лучше всего давать её после того, как ученики познакомились с преломлением и отражением.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Выйдите на улицу в солнечный день, когда солнце стоит низко (утром или ближе к вечеру). Радуга образуется на стороне, противоположной солнцу, поэтому встаньте спиной к солнцу и найдите на земле свою тень. Тень вашей головы отмечает центр радуги, которую вы увидите."
        ],
        [
          "ol",
          [
            "Стоя спиной к солнцу, несколько раз брызните из пульверизатора вверх и вперёд, чтобы получилась мелкая водяная пыль. Если у вас шланг, прижмите его конец пальцем, чтобы вода разлеталась мелкими брызгами.",
            "Посмотрите в сторону примерно на 42 градуса от тени головы. Вытяните руку и широко расставьте пальцы: от кончика большого пальца до кончика мизинца примерно 20 градусов, то есть смотрите примерно на две пяди в сторону от тени. Это лишь грубая оценка, ведь руки у всех разные.",
            "Увидев радугу, запишите, какой цвет у внешнего края и какой у внутреннего.",
            "Отойдите на несколько шагов в сторону и снова распылите воду. Радуга остаётся на месте или движется вместе с вами?",
            "Если позволит погода, попробуйте ещё раз около полудня (особенно летом). Получается ли увидеть радугу так же? Если да, то где?"
          ]
        ],
        [
          "p",
          "Обычно получается так. Снаружи радуга красная, а внутри фиолетовая. Когда вы перемещаетесь, радуга перемещается вместе с вами и всегда остаётся на одном и том же расстоянии от тени головы. Около полудня, когда солнце стоит высоко, радугу найти трудно, или её видно, только если распылять воду низко перед ногами и смотреть вниз."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: никогда не смотрите прямо на солнце; опыт проводят, стоя к солнцу спиной. Не брызгайте людям в лицо, на розетки и на электроприборы, например телефоны. Мокрая земля скользкая, поэтому не бегайте. В летний полдень наденьте головной убор, пейте воду и не затягивайте опыт."
        ],
        [
          "h2",
          "Что произошло"
        ],
        [
          "p",
          "Проследите за одним солнечным лучом, который попадает в круглую каплю воды. Переходя из воздуха в воду, он преломляется (<a href=\"/ru/learn/refraction/\">преломление света</a>). Он доходит до задней стороны капли, и там часть света отражается назад (<a href=\"/ru/learn/reflection/\">отражение света</a>). Выходя из капли в воздух, он преломляется ещё раз. Свет выходит наискосок, обратно в сторону солнца."
        ],
        [
          "p",
          "Вода преломляет фиолетовый свет немного сильнее, чем красный (<a href=\"/ru/learn/dispersion/\">дисперсия света</a>), поэтому даже свет, выходящий из одной и той же капли, у каждого цвета идёт в немного другом направлении. Если отсчитывать угол от линии, которая идёт от солнца через вашу голову к тени, красный свет при выходе собирается вблизи примерно 42 градусов, а фиолетовый – вблизи примерно 40 градусов. Этот собравшийся свет и есть радуга."
        ],
        [
          "h3",
          "Почему солнце должно быть за спиной"
        ],
        [
          "p",
          "Свет, отражённый внутри капли, выходит обратно в сторону солнца. Чтобы поймать его, нужно, чтобы солнце было за спиной, а капли – перед вами. Центр радуги – это точка, точно противоположная солнцу; именно туда указывает тень вашей головы."
        ],
        [
          "h3",
          "Почему радуга – круглая дуга"
        ],
        [
          "p",
          "Места, удалённые от тени головы примерно на 42 градуса, находятся над ней, под ней, слева и справа. Если их соединить, получится круг вокруг тени. Все капли на этом круге посылают вам в глаз один и тот же цвет, поэтому радуга выглядит как часть круга. Ниже земли нет капель, которые могли бы посылать свет, поэтому обычно видна только верхняя часть круга – дуга."
        ],
        [
          "h3",
          "Почему красный снаружи"
        ],
        [
          "p",
          "Каждая капля посылает все свои цвета во многих направлениях, но то, какой цвет сильнее всего попадёт вам в глаз, зависит от того, насколько капля удалена от тени. Капли примерно в 42 градусах от тени посылают вам красный свет, а капли примерно в 40 градусах – фиолетовый. Поскольку 42 градуса дальше от центра, чем 40, красный оказывается снаружи, а фиолетовый внутри. Часть света выходит и под меньшими углами, поэтому небо сразу внутри радуги выглядит немного светлее, чем снаружи."
        ],
        [
          "h3",
          "Низкое солнце – высокая радуга"
        ],
        [
          "p",
          "Когда солнце близко к горизонту, тень головы тоже указывает почти на горизонт, и вершина радуги поднимается примерно на 42 градуса над ним. Чем выше поднимается солнце, тем ниже под горизонт уходит точка тени, и радуга опускается вместе с ней. Когда солнце стоит выше примерно 42 градусов над горизонтом, радуга не может появиться в дождливом небе над ровной землёй. Поэтому летом в полдень радугу видно редко. По той же причине утренняя радуга бывает на западе, а вечерняя – на востоке."
        ],
        [
          "h3",
          "Ваша собственная радуга"
        ],
        [
          "p",
          "Радуга – не предмет, который находится в одном месте. Это картина, которую создают капли, оказавшиеся под нужным углом к вашему глазу на стороне, противоположной солнцу. Человек рядом с вами видит свет от других капель, поэтому в каком-то смысле он видит немного другую радугу. Если идти к радуге, она отодвигается, поэтому дойти до её конца невозможно. С самолёта или высокой горы, когда капли есть и под вами, земля больше не обрезает радугу, и иногда можно увидеть целый круг."
        ],
        [
          "h2",
          "Двойная радуга"
        ],
        [
          "p",
          "Если повезёт, вы увидите снаружи от первой радуги вторую, более бледную. Эта вторичная радуга образуется светом, который <strong>дважды</strong> отражается внутри капли, прежде чем выйти, и находится примерно в 51 градусе от тени головы. При каждом отражении часть света уходит из капли, поэтому она бледнее основной радуги. Порядок цветов у неё обратный: красный внутри, фиолетовый снаружи."
        ],
        [
          "p",
          "Посмотрите на небо между двумя дугами: оно темнее, чем небо вокруг. Свет, отражённый один раз, выходит внутри примерно 42 градусов, а отражённый дважды – за пределами примерно 51 градуса, поэтому капли между ними посылают в глаз совсем мало света. Эту полосу называют тёмной полосой Александра в честь Александра Афродисийского, греческого философа, который описал её около 200 года н. э."
        ],
        [
          "h2",
          "Сколько цветов у радуги?"
        ],
        [
          "p",
          "Цвета радуги плавно, без промежутков, переходят от красного к фиолетовому. Между красным и оранжевым бесчисленное множество оттенков, и нет чёткой границы, где один цвет кончается, а следующий начинается. «Семь цветов радуги» – это способ называть цвета, а не число отдельных видов света. Ньютон разделил спектр на семь цветов, добавив оранжевый и индиго (в русской традиции его обычно называют синим), отчасти чтобы они соответствовали семи нотам музыкальной гаммы, и его список стал широко использоваться. В разных местах и в разные времена люди считали цвета радуги по-разному, а некоторые сегодня не выделяют индиго и называют шесть цветов."
        ],
        [
          "h2",
          "Где её можно увидеть"
        ],
        [
          "ul",
          [
            "<strong>После ливня, утром или вечером</strong>: когда ливень проходит и выглядывает ещё невысокое солнце, посмотрите на небо со стороны, противоположной солнцу. Если в воздухе ещё есть капли дождя, появится радуга.",
            "<strong>Водопады и фонтаны</strong>: в брызгах падающей воды радугу можно увидеть даже в ясный день, если солнце у вас за спиной.",
            "<strong>Садовые разбрызгиватели и морские брызги</strong>: везде, где вода разлетается в воздухе каплями, тот же процесс может создать маленькую радугу.",
            "<strong>Туманная радуга</strong>: в тумане капли настолько малы, что цвета размываются и сливаются, и можно увидеть широкую, почти белую дугу."
          ]
        ],
        [
          "h2",
          "В игре"
        ],
        [
          "p",
          "В световой головоломке PRISM от A Driven нет ни капель дождя, ни радуги. Ближе всего к этой странице призма из главы 3 «Dispersion» («Дисперсия»). Призма в игре разделяет белый свет на красный, зелёный и синий, только если свет входит через одну определённую грань (полное правило – на странице о дисперсии)."
        ],
        [
          "p",
          "Это разделение в игре задано фиксированным правилом; игра не вычисляет, насколько сильно преломляется свет (угол преломления). И всё же мысль о том, что белый свет содержит много цветов и каждый цвет может пойти своим путём, лежит и в основе радуги. Сама призма разобрана на странице <a href=\"/ru/learn/dispersion/\">дисперсия света</a>, а поля с призмами часто встречаются в <a href=\"/ru/daily/\">головоломке дня</a>."
        ]
      ],
      "check": [
        {
          "q": "Почему, чтобы увидеть радугу, нужно встать спиной к солнцу?",
          "a": "Свет, отражённый внутри капель, выходит обратно в сторону солнца. Центр радуги – точка, точно противоположная солнцу, то есть тень вашей головы."
        },
        {
          "q": "Почему у основной радуги красный цвет снаружи?",
          "a": "Красный свет выходит из капель, собираясь примерно в 42 градусах от тени головы, а фиолетовый – примерно в 40 градусах. Значит, капли, посылающие вам красный, находятся дальше от центра, чем капли, посылающие фиолетовый, и красный оказывается снаружи."
        },
        {
          "q": "Почему летом в полдень радугу увидеть трудно?",
          "a": "Вершина радуги находится на высоте примерно 42 градуса минус высота солнца. В большинстве мест летом в полдень солнце стоит выше примерно 42 градусов, поэтому место, где могла бы появиться радуга, оказывается под горизонтом."
        },
        {
          "q": "Как порядок цветов во внешней дуге двойной радуги соотносится с порядком во внутренней?",
          "a": "Он обратный. Внешняя дуга образуется светом, который дважды отражается внутри капель: у неё красный внутри, а фиолетовый снаружи. К тому же она бледнее основной дуги."
        }
      ],
      "differs": [
        "В игре нет капель воды, и свет никогда не отражается от задней стороны капли, чтобы выйти обратно. Путь света, который создаёт радугу, лежит за пределами игры.",
        "У радуги много цветов с названиями, например оранжевый и индиго, и между ними нет промежутков, а разделение в игре даёт только три цвета.",
        "Игра не вычисляет углы преломления, и разделённые лучи идут только в четырёх направлениях сетки. Таких углов, как 42 или 51 градус у радуги, в игре нет.",
        "Все лучи в игре одинаково яркие. На настоящем небе вторичная дуга бледнее, а полоса между двумя дугами темнее, так что яркость меняется от места к месту."
      ]
    },
  },
};
