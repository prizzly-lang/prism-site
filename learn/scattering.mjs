/**
 * 개념 페이지 16 「빛의 산란」(`/learn/scattering/`). 2026-12-21 작성.
 * 우선 ko·en만 쓴다(번역 에이전트가 나머지 13개 언어를 더한다). 두 언어의 블록 수와 순서는 같다.
 * 게임에 챕터가 없는 교과 밖 개념이고 틀은 다른 개념 페이지와 같으며 `chapter: null`이다.
 *
 * ## 게임과 닿는 곳 (prism 저장소 v1.6 브랜치 `src/engine/beam.ts`, `levels.ts`, `src/game/i18n.ts`)
 * - 게임에는 산란이 없다. 빛은 (셀, 방향, 색, 편광) 상태로 격자를 따라가고, 빈칸에서는 같은 방향으로 곧게 나아간다.
 *   밝기·세기가 없어 멀리 가도 약해지거나 색이 바뀌지 않는다. 벽·광원은 빛을 흡수하고 격자 밖으로 나간 빛은 사라진다.
 * - 색은 빨강·초록·파랑 성분이 있는지 없는지뿐이라 파란 성분이 「조금」 줄어드는 일이 없다.
 * - 화면에는 빛줄기가 선(`Segment`)으로 그려진다. 실제 빛줄기는 무언가가 흩뜨려야 옆에서 보인다는 점을 differs에 썼다.
 * - 이 페이지는 게임이 산란을 다룬다고 쓰지 않는다. 가장 가까운 연결은 「빛은 곧게 나아간다」(빛의 직진 페이지)뿐이다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 레일리 산란: 파장보다 훨씬 작은 알갱이(공기의 질소·산소 분자, 크기 약 0.3nm로 파장 400~700nm보다 천 배 넘게 작다)가
 *   빛을 흩뜨리는 세기는 파장의 네제곱에 반비례한다. 700nm를 1로 놓으면 (700/λ)^4: 650 1.35, 600 1.85, 550 2.62,
 *   500 3.84, 450 5.86, 400 9.38. 파장이 절반이면 2^4 = 16배. 그림 `img/learn/rayleigh-scattering-*.svg`(tools/learn-diagrams.mjs 11번).
 * - 산란은 흡수가 아니다(빛이 없어지지 않고 방향만 바뀐다). 거울 같은 정반사와도 다르다. 「공기가 파란빛을 반사한다」고 쓰지 않는다.
 * - 하늘이 보라가 아닌 까닭: 햇빛에 보랏빛이 파란빛보다 적게 들어 있고, 눈이 보랏빛에 덜 민감하며, 하늘의 빛은 여러 색이
 *   섞인 빛이라 옅은 하늘색으로 보인다. 「높은 대기에서 보랏빛이 흡수된다」는 설명은 흔하지만 오존이 주로 흡수하는 것은
 *   자외선이라 확인이 어려워 쓰지 않았다.
 * - 노을: 해가 지평선 가까이 있으면 햇빛이 지나는 공기층이 해가 머리 위에 있을 때보다 수십 배 길다(지평선의 대기질량 약 38).
 *   가는 길에 파란빛이 흩어져 빠지고 주황·빨강이 남는다. 연기·먼지가 많으면 더 붉다(연기는 흡수도 하므로 「흩어지거나 막혀」로 썼다).
 * - 구름: 물방울 지름이 대략 수 마이크로미터에서 수십 마이크로미터로 파장보다 수십 배 크고, 모든 색을 거의 같게 흩뜨린다(미 산란,
 *   본문에는 이름을 쓰지 않는다). 두꺼운 구름 아랫면은 빛이 덜 통과해 회색. 뿌연 날 하늘이 희뿌연 것도 큰 알갱이 때문.
 * - 달·우주: 공기가 없어 흩뜨릴 것이 없으니 낮에도 하늘이 검다. 별이 보인다는 말은 사진 노출 문제로 오해를 낳아 쓰지 않았다.
 * - 먼 산이 푸르스름한 것: 사이의 공기가 흩뜨린 파란빛이 더해져서.
 * - 우유 물 실험: 우유 속 지방 방울·단백질 알갱이가 빛을 흩뜨린다. 옆에서 본 푸른빛은 아주 옅고 우유 양·손전등에 따라 다르며,
 *   우유가 많으면 여러 번 흩어져 그냥 하얗게 보인다. 이 점을 본문에 정직하게 적었다.
 *
 * ## 교육과정
 * - `WORKSHEETS.md` 4절 표에 산란 행이 없다. 심화로 두고 성취기준 번호를 쓰지 않는다. 「빛의 산란만 다루는 성취기준은 찾지 못했다」고만 쓰고,
 *   빛과 색(물체의 색, 빛의 분산)을 배운 뒤 이어 보기 좋다고 밝힌다.
 *
 * ## 다른 페이지와 겹치지 않게
 * - 실험: object-color(휴대폰 화면 빛과 색종이), rainbow(분무기 물안개), color-vision(잔상), light-mixing·color-filters(셀로판 손전등)와
 *   겹치지 않게 「우유 몇 방울 넣은 물과 손전등」을 쓴다.
 * - straight-light 페이지(구름 사이 햇살), reflection 페이지(거친 면의 난반사), total-internal-reflection의 differs(유리가 빛을 흩뜨림)와
 *   문장이 겹치지 않게 썼다. definition·differs도 dispersion·rainbow·color-vision과 다른 문장이다.
 *
 * ## 2026-12-21 검수 반영
 * - 실험: 병 뚜껑은 불투명하고 병목이 빛을 일그러뜨려 종이에 빛이 닿지 않으므로, 옆면이 평평한 투명 통의 열린 윗면에서 아래로
 *   비추고 통 밑에 흰 종이를 두는 방식으로 바꿨다. 준비물에서 분유를 빼고 수건을 넣었다.
 * - 게임에는 이야기 글(`i18n.ts` collectionStoryMore 「안개가 호수를 덮어 빛이 흩어졌어요」)이 있으므로 「게임에 공기·먼지가 없다」가
 *   아니라 「퍼즐 규칙이 산란을 계산하지 않는다」로 쓰고, 이야기의 흩어진 빛은 배경 이야기라고 밝혔다.
 * - differs: 필터(`color & p.color`)와 프리즘이 색을 바꾸므로 「빈칸만 지나는 동안」 색이 그대로라고 고쳤다. color-vision differs와
 *   겹치던 「있거나 없거나」 문장, straight-light와 겹치던 게임 장면 첫 문단을 다른 문장으로 바꿨다.
 * - 정의를 먼지·물방울까지 넓혔다. 노을 경로는 「해가 높을 때보다 훨씬 길고, 지평선에서는 수십 배」(한국에서 해가 머리 위에 오지 않음).
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지, 「계정」, 게임이 산란을 다룬다는 말, 성취기준 번호, 산란 공식의 유도, 편광된 하늘빛(편광 페이지 몫),
 *   틴들 현상이라는 이름, 바다 색의 원인, 화산 폭발 뒤 노을.
 */
export default {
  slug: 'scattering',
  order: 16,
  chapter: null,
  date: '2026-12-21',
  updated: '2026-12-21',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant', 'th', 'es', 'fr', 'it', 'pt-BR', 'id', 'de', 'vi', 'tr', 'ru'],
  worksheet: null,
  text: {
    ko: {
      title: '빛의 산란',
      seoTitle: '하늘은 왜 파랄까: 빛의 산란, 붉은 노을과 하얀 구름 | PRISM',
      subtitle: '우유 물과 손전등 실험 · 심화',
      desc: '하늘은 왜 파랗고, 노을은 왜 붉고, 구름은 왜 하얄까요? 물에 우유 몇 방울을 떨어뜨리고 손전등을 비추는 실험으로 빛의 산란을 직접 보고, 파란빛이 붉은빛보다 훨씬 많이 흩어지는 까닭을 쉽게 설명합니다.',
      definition: '빛의 산란은 빛이 공기 분자나 먼지, 물방울 같은 작은 알갱이를 만나 원래 방향에서 벗어나 여러 방향으로 퍼지는 현상입니다. 하늘이 파랗게 보이는 것은 공기 분자가 파장이 짧은 파란빛을 파장이 긴 붉은빛보다 훨씬 많이 흩뜨려, 하늘 곳곳에서 흩어진 파란빛이 우리 눈에 들어오기 때문입니다.',
      level: '초등 고학년부터 중학생',
      minutes: '20분',
      materials: '옆면이 평평하고 곧은 투명한 통(투명한 사각 플라스틱 통이나 유리 통, 높이 15cm쯤이면 좋습니다), 물, 우유 조금, 저을 숟가락, 흰빛 손전등(휴대폰 손전등도 됩니다), 흰 종이 한 장, 수건, 불을 끌 수 있는 방.',
      curriculum: '빛의 산란만 따로 다루는 성취기준은 찾지 못해 심화 활동으로 읽으면 됩니다. 빛과 색을 배운 뒤, 특히 물체의 색과 빛의 분산을 공부한 다음에 이어 보기 좋습니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '맑은 물과, 우유를 조금 탄 물에 손전등 빛을 비추어 견줍니다. 탁자에 수건을 깔고 그 위에 흰 종이를 놓은 뒤, 종이 위에 투명한 통을 올립니다. 손전등은 열린 윗면에서 아래로 비추어, 빛이 물을 위에서 아래까지 지나 통 밑의 흰 종이에 닿게 합니다.'],
        ['ol', [
          '통에 물을 가득 채웁니다. 방의 불을 끄고 손전등을 통 위에서 아래로 비춥니다. 옆에서 본 물속 빛줄기의 모습과, 통 밑 흰 종이에 비친 빛의 색을 적습니다.',
          '우유를 두세 방울 떨어뜨리고 숟가락으로 살살 저어 섞습니다. 물이 아주 살짝 뿌옇게 될 만큼이면 됩니다.',
          '다시 비추고 통을 옆에서 봅니다. 빛이 지나가는 길이 보이는지, 어떤 색을 띠는지 적습니다. 손전등에 가까운 위쪽과 먼 아래쪽도 견주어 봅니다.',
          '통 밑 흰 종이에 비친 빛의 색을 1번 때와 견줍니다.',
          '우유를 몇 방울씩 더 넣어 가며 3번과 4번을 되풀이합니다.',
        ]],
        ['p', '대개 이렇게 나옵니다. 맑은 물에서는 옆에서 빛줄기가 거의 보이지 않고, 종이에는 흰 빛이 그대로 닿습니다. 우유를 조금 넣으면 옆에서 빛줄기가 보이기 시작하고 희미하게 푸르스름한 빛을 띱니다. 종이에 닿은 빛은 노르스름해집니다. 우유를 더 넣을수록 종이의 빛은 주황빛으로 짙어지고 어두워지며, 통 안에서도 손전등에서 먼 아래쪽의 빛이 더 노랗게 보입니다.'],
        ['p', '옆에서 보이는 푸른빛은 아주 옅어서 잘 알아보기 어려울 수 있습니다. 우유의 양과 손전등 빛의 색에 따라 달라지니, 처음에는 아주 조금만 넣고 천천히 늘려 가는 것이 좋습니다. 우유를 너무 많이 넣으면 물 전체가 그냥 하얗게 보입니다. 이 차이도 아래에서 설명합니다.'],
        ['note', '<strong>안전</strong>: 손전등 빛을 눈으로 똑바로 오래 들여다보지 않고, 다른 사람의 눈에도 비추지 않습니다. 해는 노을이 질 때라도 절대로 똑바로 보지 않습니다. 휴대폰 손전등을 쓸 때는 휴대폰이 물에 닿거나 빠지지 않게 통 위로 조금 띄워 들고, 흘린 물은 수건으로 바로 닦습니다. 유리 통은 깨지지 않게 조심히 다룹니다. 우유 탄 물은 마시지 말고 버립니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '빛은 물이나 공기 속을 지나다가 아주 작은 알갱이를 만나면, 그 일부가 원래 가던 방향에서 벗어나 사방으로 퍼져 나갑니다. 이것이 <strong>산란</strong>입니다. 산란된 빛은 없어지는 것이 아니라 방향만 바뀝니다. 그래서 물질 속으로 사라지는 흡수와 다르고, 매끈한 거울처럼 정해진 한 방향으로 되돌아오는 반사(<a href="/learn/reflection/">빛의 반사</a>)와도 다릅니다.'],
        ['p', '맑은 물에는 빛을 흩뜨릴 알갱이가 거의 없어서, 빛이 옆으로 새지 않고 곧장 지나갑니다. 옆에서 빛줄기가 보이지 않는 까닭입니다. 우유에는 지방 방울과 단백질 덩어리 같은 아주 작은 알갱이가 많이 들어 있어서, 이 알갱이들이 빛을 옆으로 흩뜨려 우리 눈에 보내 줍니다. 그중 파란빛이 더 많이 흩어지기 때문에 옆에서는 푸르스름하게 보이고, 끝까지 곧게 지나온 빛에는 파란빛이 줄어 노랑이나 주황 쪽 빛이 남습니다.'],
        ['h3', '왜 파란빛이 더 많이 흩어질까'],
        ['p', '공기를 이루는 질소와 산소 분자는 빛의 파장보다 천 배 넘게 작습니다. 이렇게 파장보다 훨씬 작은 알갱이는 파장이 짧은 빛일수록 훨씬 세게 흩뜨립니다. 흩어지는 세기는 파장의 네제곱에 반비례하는데, 파장이 절반이면 2×2×2×2 = 16배 더 많이 흩어진다는 뜻입니다. 이를 영국의 과학자 레일리의 이름을 따 <strong>레일리 산란</strong>이라고 부릅니다.'],
        ['img', { src: '/img/learn/rayleigh-scattering-ko.svg', alt: '그림: 공기 분자가 빛을 흩뜨리는 세기를 빛의 색(파장)마다 막대로 견준 그림. 700nm 빨간빛을 1로 놓으면 650nm는 약 1.3, 600nm는 약 1.9, 550nm는 약 2.6, 500nm는 약 3.8, 450nm 파란빛은 약 5.9, 400nm 보랏빛은 약 9.4입니다. 파장이 짧을수록 훨씬 많이 흩어집니다. 흩어지는 세기가 파장의 네제곱에 반비례한다는 관계로 계산했습니다.', w: 640, h: 340 }],
        ['p', '그림에서 보듯, 파장 450nm쯤의 파란빛은 700nm쯤의 빨간빛보다 약 5.9배 많이 흩어집니다. 햇빛은 여러 색이 섞인 흰 빛인데(<a href="/learn/dispersion/">빛의 분산</a>), 공기를 지나는 동안 이 가운데 파랑 쪽 빛이 특히 많이 옆으로 퍼집니다.'],
        ['h3', '하늘은 왜 파랄까'],
        ['p', '해를 보지 않고 하늘의 다른 곳을 볼 때, 우리 눈에 들어오는 빛은 하늘 곳곳의 공기 분자가 흩뜨려 보낸 햇빛입니다. 흩어진 빛에는 파란빛이 가장 많이 들어 있으니 하늘 전체가 파랗게 보입니다. 공기가 빛을 흩뜨려 주지 않는다면, 해가 떠 있어도 해가 있는 곳만 밝고 나머지 하늘은 어두울 것입니다.'],
        ['h3', '보라가 더 많이 흩어지는데 왜 보랏빛 하늘이 아닐까'],
        ['p', '그림에서 보랏빛은 파란빛보다도 많이 흩어집니다. 그런데도 하늘이 보랏빛으로 보이지 않는 데는 까닭이 여럿 있습니다. 먼저 햇빛에는 보랏빛이 파란빛보다 적게 들어 있습니다. 또 우리 눈은 보랏빛에 덜 민감합니다(<a href="/learn/color-vision/">눈이 색을 보는 원리</a>). 그리고 하늘에서 오는 빛은 보라와 파랑만이 아니라 초록, 노랑, 빨강도 조금씩 섞인 빛이라, 눈에는 옅은 하늘색으로 보입니다.'],
        ['h3', '노을은 왜 붉을까'],
        ['p', '아침과 저녁에 해가 지평선 가까이 있으면, 햇빛은 공기층을 비스듬히 길게 지나서 우리에게 옵니다. 그 길은 해가 높이 떠 있을 때보다 훨씬 길고, 해가 지평선에 걸릴 때는 수십 배에 이릅니다. 오는 동안 파랑 쪽 빛은 거의 다 옆으로 흩어져 빠져나가고, 덜 흩어지는 주황과 빨강 쪽 빛이 주로 남습니다. 그래서 지는 해와 그 빛을 받은 구름이 붉게 보입니다. 실험에서 우유를 더 넣을수록 통 밑 종이에 닿은 빛이 주황빛으로 짙어진 것과 같은 일입니다. 빛이 가는 길에 흩뜨리는 알갱이가 많아질수록 파란빛이 더 많이 빠져나갑니다.'],
        ['h3', '구름은 왜 하얄까'],
        ['p', '구름을 이루는 물방울은 공기 분자보다 훨씬 커서, 빛의 파장보다도 수십 배 큽니다. 이렇게 큰 알갱이는 어느 한 색을 골라 흩뜨리지 않고 모든 색을 거의 같은 정도로 흩뜨립니다. 흩어진 빛에도 여러 색이 고루 섞여 있으니 구름은 하얗게 보입니다. 구름이 아주 두꺼우면 빛이 안에서 여러 번 흩어지다 위로 되돌아가 아래까지 덜 내려오므로, 구름 아랫면은 회색으로 보입니다. 실험에서 우유를 너무 많이 넣었을 때 물이 하얗게 보인 것도, 빛이 많은 알갱이에 여러 번 흩어지며 색이 고루 섞였기 때문입니다.'],
        ['h3', '달에서는 하늘이 검다'],
        ['p', '달에는 공기가 거의 없습니다. 빛을 흩뜨릴 것이 없으니 해가 떠 있는 낮에도 하늘은 검게 보이고, 해는 검은 하늘에 떠 있는 눈부신 원반처럼 보입니다. 우주에서 찍은 사진의 하늘이 검은 것도 같은 까닭입니다.'],
        ['h3', '자주 하는 오해'],
        ['p', '「공기가 파란색이라서」 하늘이 파란 것은 아닙니다. 공기에는 색이 없고, 파란빛을 많이 흩뜨릴 뿐입니다. 「공기가 파란빛을 반사한다」는 말도 정확하지 않습니다. 공기 분자는 거울처럼 빛을 한 방향으로 되돌리지 않고 사방으로 흩뜨립니다. 또 바다가 비쳐서 하늘이 파란 것도 아닙니다. 바다에서 먼 사막 위의 하늘도 파랗습니다.'],

        ['h2', '생활 속 예'],
        ['ul', [
          '<strong>멀리 있는 산</strong>: 먼 산일수록 푸르스름하고 흐리게 보입니다. 산과 나 사이의 두꺼운 공기가 흩뜨린 파란빛이 산의 모습에 더해지기 때문입니다.',
          '<strong>한낮의 해와 저녁의 해</strong>: 한낮의 해는 하얗게 빛나지만, 지평선 가까이 내려온 해는 주황이나 빨강으로 보입니다. 공기층을 지나는 길이가 다르기 때문입니다.',
          '<strong>미세먼지와 황사가 많은 날</strong>: 하늘이 파랗지 않고 희뿌옇거나 누르스름하게 보입니다. 공기 분자보다 큰 먼지 알갱이가 여러 색을 함께 흩뜨리기 때문입니다.',
          '<strong>산불 연기</strong>: 연기가 짙게 퍼진 날에는 한낮에도 해가 붉은 원반처럼 보이기도 합니다. 연기 알갱이가 파란빛을 더 많이 흩뜨리거나 막아서 붉은 쪽 빛이 남기 때문입니다.',
          '<strong>우주에서 본 지구</strong>: 우주에서 찍은 지구 사진에서는 검은 우주와 지구 사이에 얇고 파란 띠가 보입니다. 햇빛을 흩뜨리는 공기층입니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM의 퍼즐 규칙은 빛의 산란을 계산하지 않습니다. 게임 이야기에 안개 속에서 빛이 흩어지는 장면이 나오기도 하지만, 그것은 배경 이야기일 뿐 판 위의 빛에는 영향을 주지 않습니다. 판에서 빛의 길을 바꾸는 것은 조각뿐입니다.'],
        ['p', '이 페이지와 닿는 곳은 「빛은 가로막는 것이 없으면 곧게 나아간다」는 생각뿐입니다. 그 이야기는 <a href="/learn/straight-light/">빛의 직진과 그림자</a>에 있고, 게임 속 빛의 길은 <a href="/daily/">오늘의 빛 퍼즐</a>에서 직접 따라가 볼 수 있습니다.'],
      ],
      check: [
        {
          q: '하늘이 파랗게 보이는 까닭은 무엇일까요?',
          a: '해에서 떨어진 쪽 하늘을 볼 때 우리 눈에 오는 빛은 해에서 곧장 온 빛이 아니라, 그쪽 공기 분자가 옆으로 흩뜨려 보낸 햇빛입니다. 공기 분자는 파란빛을 특히 많이 흩뜨리므로 그 빛에는 파란빛이 많아 하늘이 파랗게 보입니다.',
        },
        {
          q: '보랏빛이 파란빛보다 더 많이 흩어지는데, 하늘은 왜 보랏빛이 아닐까요?',
          a: '햇빛에 보랏빛이 파란빛보다 적게 들어 있고, 우리 눈이 보랏빛에 덜 민감하기 때문입니다. 또 하늘의 빛에는 다른 색도 조금씩 섞여 있어 옅은 하늘색으로 보입니다.',
        },
        {
          q: '해가 질 무렵에는 왜 해와 하늘이 붉게 보일까요?',
          a: '해가 낮으면 햇빛이 공기층을 훨씬 길게 지나옵니다. 그동안 파랑 쪽 빛은 대부분 옆으로 흩어져 빠지고, 덜 흩어지는 주황과 빨강 쪽 빛이 남아 우리 눈에 들어오기 때문입니다.',
        },
        {
          q: '구름은 왜 파랗지 않고 하얄까요?',
          a: '구름의 물방울은 빛의 파장보다 훨씬 커서 모든 색을 거의 같은 정도로 흩뜨립니다. 흩어진 빛에 여러 색이 고루 섞여 있으니 하얗게 보입니다.',
        },
        {
          q: '달에서 낮에 하늘을 보면 왜 검을까요?',
          a: '달에는 빛을 흩뜨릴 공기가 거의 없기 때문입니다. 흩어져 눈으로 들어오는 빛이 없으니, 해가 떠 있어도 해 말고 다른 곳의 하늘은 검게 보입니다.',
        },
      ],
      differs: [
        '게임의 판에는 빛을 흩뜨리는 공기 분자나 알갱이가 없습니다. 빈칸을 지나는 빛은 옆으로 조금도 새지 않고 한 줄기 그대로 나아갑니다.',
        '게임의 빛은 빈칸만 지나는 동안에는 아무리 멀리 가도 색이 그대로이고, 색은 필터나 프리즘 같은 조각에서만 바뀝니다.',
        '게임에서 파란 성분은 켜져 있거나 꺼져 있을 뿐, 반쯤 남는 일이 없습니다. 실제로는 파장이 짧아질수록 흩어지는 정도가 매끄럽게 커지고, 공기를 지나는 동안 파란빛이 조금씩 줄어 색이 서서히 노을빛으로 옮겨 갑니다.',
        '게임 화면은 빛줄기를 선으로 그려 보여 줍니다. 실제로는 먼지나 물방울 같은 것이 빛을 흩뜨려 눈 쪽으로 보내 줄 때만 빛줄기를 옆에서 볼 수 있습니다.',
      ],
    },

    en: {
      title: 'Scattering of light',
      seoTitle: 'Why Is the Sky Blue? Scattering of Light, Red Sunsets and White Clouds | PRISM',
      subtitle: 'Milky water and flashlight experiment · going further',
      desc: 'Why is the sky blue, why are sunsets red, and why are clouds white? Shine a flashlight through water with a few drops of milk to see scattering for yourself, and learn why blue light is scattered far more than red light.',
      definition: 'Scattering of light is the process in which light meets air molecules or small particles such as dust or water droplets and is sent off its original path in many directions. The sky looks blue because air molecules scatter short-wavelength blue light much more than long-wavelength red light, so blue light scattered all over the sky reaches our eyes.',
      level: 'Upper elementary to lower secondary',
      minutes: '20 minutes',
      materials: 'A clear container with flat, straight sides (a clear square plastic box or glass jar, ideally about 15 cm tall), water, a little milk, a spoon for stirring, a white flashlight (a phone flashlight works), a sheet of white paper, a towel, and a room you can darken.',
      curriculum: 'We did not find a standard in the Korean curriculum just for scattering of light, so treat this as an extension activity. It follows on well from learning about light and color, especially the color of objects and dispersion of light.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'You will compare clear water with slightly milky water by shining a flashlight through each. Spread a towel on a table, lay the white paper on it, and stand the clear container on the paper. Shine the flashlight down through the open top, so the light passes through the water from top to bottom and lands on the white paper under the container.'],
        ['ol', [
          'Fill the container with water. Turn off the room light and shine the flashlight down into the container from above. Write down what the beam inside the water looks like from the side, and the color of the light on the white paper underneath.',
          'Add two or three drops of milk and stir gently with the spoon. You only want the water to look very slightly cloudy.',
          'Shine the light again and look at the container from the side. Can you see the path of the light? What color is it? Compare the top, near the flashlight, with the bottom, farther away.',
          'Compare the color of the light on the paper under the container with what you saw in step 1.',
          'Add milk a few drops at a time, repeating steps 3 and 4 each time.',
        ]],
        ['p', 'You will usually see this. In clear water the beam is almost invisible from the side, and white light reaches the paper unchanged. With a little milk, the beam starts to show from the side with a faint bluish tint, and the light on the paper turns yellowish. The more milk you add, the more orange and dim the light on the paper becomes, and inside the container the light looks more yellow near the bottom, far from the flashlight.'],
        ['p', 'The blue tint seen from the side is very faint and can be hard to notice. It depends on how much milk you use and on the color of your flashlight, so start with very little and add more slowly. With too much milk, all the water just looks white. That difference is explained below too.'],
        ['note', '<strong>Safety</strong>: Do not stare straight into the flashlight, and do not shine it into anyone’s eyes. Never look straight at the sun, even at sunset. If you use a phone flashlight, hold the phone a little above the container so it cannot touch or fall into the water, and wipe up spills with the towel straight away. Handle a glass container with care. Do not drink the milky water; pour it away afterward.'],

        ['h2', 'What happened'],
        ['p', 'When light travelling through water or air meets very tiny particles, some of it leaves its original direction and spreads out every way. This is called <strong>scattering</strong>. Scattered light is not used up; only its direction changes. That makes it different from absorption, where light disappears into a material, and different from the reflection of a smooth mirror, which sends light back in one set direction (<a href="/en/learn/reflection/">reflection of light</a>).'],
        ['p', 'Clear water has almost no particles to scatter light, so the light goes straight through without leaking sideways. That is why you cannot see the beam from the side. Milk is full of tiny particles, such as droplets of fat and clumps of protein, and they scatter light sideways into your eyes. Blue light is scattered more than the other colors, so the side view looks bluish, while the light that makes it straight through has lost some of its blue and is left yellow or orange.'],
        ['h3', 'Why blue light scatters more'],
        ['p', 'The nitrogen and oxygen molecules that make up air are over a thousand times smaller than the wavelength of light. Particles much smaller than the wavelength scatter shorter wavelengths far more strongly. The amount of scattering is inversely proportional to the fourth power of the wavelength: if the wavelength is halved, the light is scattered 2 × 2 × 2 × 2 = 16 times as much. This is called <strong>Rayleigh scattering</strong>, after the British scientist Lord Rayleigh.'],
        ['img', { src: '/img/learn/rayleigh-scattering-en.svg', alt: 'Figure: bars comparing how strongly air molecules scatter light of each color (wavelength). Taking 700 nm red light as 1, 650 nm is about 1.3, 600 nm about 1.9, 550 nm about 2.6, 500 nm about 3.8, 450 nm blue light about 5.9 and 400 nm violet light about 9.4. The shorter the wavelength, the more the light is scattered. The values come from the rule that scattering strength is inversely proportional to the fourth power of the wavelength.', w: 640, h: 340 }],
        ['p', 'As the chart shows, blue light at about 450 nm is scattered about 5.9 times as much as red light at about 700 nm. Sunlight is white light made of many colors (<a href="/en/learn/dispersion/">dispersion of light</a>), and as it crosses the air, the blue end of that mix is the part that spreads sideways most.'],
        ['h3', 'Why the sky is blue'],
        ['p', 'When you look at any part of the sky away from the sun, the light reaching your eyes is sunlight that air molecules all over the sky have scattered toward you. That scattered light is richest in blue, so the whole sky looks blue. If air did not scatter light, the sun would be bright but the rest of the sky would be dark, even in the daytime.'],
        ['h3', 'Violet scatters even more, so why is the sky not violet?'],
        ['p', 'In the chart, violet light scatters even more than blue. The sky still does not look violet, for several reasons. First, sunlight contains less violet than blue. Second, our eyes are less sensitive to violet (<a href="/en/learn/color-vision/">how the eye sees color</a>). Third, the light from the sky is not only violet and blue but also has a little green, yellow and red mixed in, so to our eyes it looks pale sky blue.'],
        ['h3', 'Why sunsets are red'],
        ['p', 'In the morning and evening, when the sun is near the horizon, its light reaches us by a long, slanting path through the air. That path is much longer than when the sun is high, up to several tens of times longer when the sun sits right on the horizon. Along the way, nearly all the blue end of the light is scattered out to the sides, and the orange and red light, which scatters less, is mostly what is left. So the setting sun, and the clouds it lights up, look red. It is the same thing you saw in the experiment, where the light on the paper under the container turned deeper orange as you added more milk. The more scattering particles the light meets on its way, the more blue it loses.'],
        ['h3', 'Why clouds are white'],
        ['p', 'The water droplets in clouds are much bigger than air molecules, tens of times bigger than the wavelength of light. Particles that big do not pick out one color; they scatter all colors about equally. The scattered light still holds all the colors in a balanced mix, so clouds look white. When a cloud is very thick, light is scattered many times inside it and much of it goes back up instead of coming down, so the underside of the cloud looks gray. When you added too much milk in the experiment and the water looked white, the light was being scattered again and again by many particles, mixing the colors evenly in the same way.'],
        ['h3', 'On the Moon the sky is black'],
        ['p', 'The Moon has almost no air. With nothing to scatter the light, the sky looks black even during the day, and the sun looks like a dazzling disk in a black sky. Photos taken in space show a black sky for the same reason.'],
        ['h3', 'Common mix-ups'],
        ['p', 'The sky is not blue because air is blue. Air has no color; it just scatters a lot of blue light. Saying that air reflects blue light is not quite right either: air molecules do not send light back in one direction like a mirror, they spread it every way. And the sky is not blue because it reflects the sea. The sky over a desert, far from any sea, is blue too.'],

        ['h2', 'Where you see it'],
        ['ul', [
          '<strong>Distant mountains</strong>: the farther away a mountain is, the more bluish and faint it looks, because the blue light scattered by all the air between you and the mountain is added to what you see.',
          '<strong>The sun at noon and at evening</strong>: the midday sun shines white, but when it sinks near the horizon it looks orange or red, because its light crosses a different length of air.',
          '<strong>Days with lots of dust or haze</strong>: the sky looks milky white or yellowish instead of blue, because dust particles, which are larger than air molecules, scatter many colors together.',
          '<strong>Wildfire smoke</strong>: when thick smoke spreads, the sun can look like a red disk even at midday. The smoke particles scatter or block more of the blue light, leaving the red end.',
          '<strong>Earth from space</strong>: in photos of Earth taken from space, a thin blue band lies between the black of space and the planet. That band is the layer of air scattering sunlight.',
        ]],

        ['h2', 'In the game'],
        ['p', 'The puzzle rules in PRISM, a light puzzle game by A Driven, do not calculate scattering. The game’s story does mention light scattering in fog, but that is only the backdrop; it has no effect on the light on the board. On the board, only the pieces change where a beam goes.'],
        ['p', 'The only point this page shares with the game is the idea that light goes in a straight line when nothing is in its way. That idea is covered on <a href="/en/learn/straight-light/">straight-line light and shadows</a>, and you can follow the path of light in the game yourself in <a href="/en/daily/">today’s light puzzle</a>.'],
      ],
      check: [
        {
          q: 'Why does the sky look blue?',
          a: 'When you look at the sky away from the sun, the light reaching your eyes has not come straight from the sun. It is sunlight that the air molecules over there have scattered sideways toward you. Air molecules scatter blue light especially strongly, so that light is rich in blue and the sky looks blue.',
        },
        {
          q: 'Violet light scatters even more than blue, so why is the sky not violet?',
          a: 'Sunlight contains less violet than blue, and our eyes are less sensitive to violet. The light from the sky also has a little of the other colors mixed in, so it looks pale sky blue.',
        },
        {
          q: 'Why do the sun and sky look red around sunset?',
          a: 'When the sun is low, its light crosses a much longer stretch of air. On the way, most of the blue end is scattered out to the sides, and the orange and red light, which scatters less, is what reaches our eyes.',
        },
        {
          q: 'Why are clouds white rather than blue?',
          a: 'Cloud droplets are much bigger than the wavelength of light, so they scatter all colors about equally. The scattered light has all the colors evenly mixed, so it looks white.',
        },
        {
          q: 'Why is the sky black during the day on the Moon?',
          a: 'The Moon has almost no air to scatter light. With no scattered light coming into your eyes, the sky away from the sun looks black even when the sun is up.',
        },
      ],
      differs: [
        'The game board has no air molecules or particles to scatter light. A beam crossing empty squares stays a single line and does not leak sideways at all.',
        'While a beam crosses only empty squares, its color never changes however far it goes; only pieces like filters and prisms change it.',
        'In the game the blue part of a beam is simply switched on or off; it is never half there. In real life scattering grows smoothly stronger as the wavelength gets shorter, and blue light fades little by little as light crosses the air, so the color shifts gradually toward sunset colors.',
        'The game draws its beams as lines on the screen. In real life you can only see a beam from the side when something like dust or water droplets scatters some of its light toward your eyes.',
      ],
    },
    'ja': {
      "title": "光の散乱",
      "seoTitle": "空はなぜ青い？光の散乱、赤い夕焼けと白い雲 | PRISM",
      "subtitle": "牛乳を入れた水と懐中電灯の実験 · 発展",
      "desc": "空はなぜ青く、夕焼けはなぜ赤く、雲はなぜ白いのでしょう？水に牛乳を数滴入れて懐中電灯で照らす実験で光の散乱を自分の目で確かめ、青い光が赤い光よりずっと多く散乱されるわけをやさしく説明します。",
      "definition": "光の散乱とは、光が空気の分子やちり、水滴のような小さな粒に出会い、もとの進む向きからそれていろいろな方向に広がる現象です。空が青く見えるのは、空気の分子が波長の短い青い光を波長の長い赤い光よりずっと多く散乱させ、空のあちこちで散乱された青い光が私たちの目に届くからです。",
      "level": "小学校高学年〜中学生",
      "minutes": "20分",
      "materials": "側面が平らでまっすぐな透明の容器（透明な四角いプラスチック容器やガラスの容器で、高さ15cmくらいがよい）、水、少しの牛乳、かき混ぜるスプーン、白い光の懐中電灯（スマートフォンのライトでもよい）、白い紙1枚、タオル、明かりを消せる部屋。",
      "curriculum": "韓国の教育課程では、光の散乱だけを扱う到達目標は見つからなかったので、発展的な活動として読んでください。光と色、とくに物体の色と光の分散を学んだあとに続けて読むのに向いています。",
      "body": [
        [
          "h2",
          "小さな実験"
        ],
        [
          "p",
          "澄んだ水と、牛乳を少し入れた水に懐中電灯の光を当てて比べます。机にタオルを敷いてその上に白い紙を置き、紙の上に透明な容器をのせます。懐中電灯は開いた上の面から下に向けて照らし、光が水の中を上から下まで通って、容器の下の白い紙に届くようにします。"
        ],
        [
          "ol",
          [
            "容器に水をいっぱいに入れます。部屋の明かりを消し、懐中電灯で容器の上から下に向けて照らします。横から見た水の中の光の筋のようすと、容器の下の白い紙にうつった光の色を書きとめます。",
            "牛乳を2〜3滴たらし、スプーンでそっとかき混ぜます。水がほんの少しにごるくらいで十分です。",
            "もう一度照らして、容器を横から見ます。光の通り道が見えるか、どんな色をしているかを書きとめます。懐中電灯に近い上のほうと、遠い下のほうも比べてみます。",
            "容器の下の白い紙にうつった光の色を、1のときと比べます。",
            "牛乳を数滴ずつ足しながら、3と4をくり返します。"
          ]
        ],
        [
          "p",
          "たいていこうなります。澄んだ水では、横から光の筋がほとんど見えず、紙には白い光がそのまま届きます。牛乳を少し入れると、横から光の筋が見えはじめ、かすかに青っぽい色をおびます。紙に届く光は黄色っぽくなります。牛乳を足すほど紙の光はオレンジ色にこくなって暗くなり、容器の中でも懐中電灯から遠い下のほうの光がより黄色く見えます。"
        ],
        [
          "p",
          "横から見える青っぽさはとてもうすく、気づきにくいことがあります。牛乳の量や懐中電灯の光の色によって変わるので、はじめはほんの少しだけ入れて、ゆっくり増やしていくのがよいでしょう。牛乳を入れすぎると、水全体がただ白く見えます。このちがいも下で説明します。"
        ],
        [
          "note",
          "<strong>安全</strong>：懐中電灯の光を目でまっすぐ長く見つめず、ほかの人の目にも向けません。太陽は、夕焼けのときでもぜったいにまっすぐ見ません。スマートフォンのライトを使うときは、スマートフォンが水にふれたり落ちたりしないように容器の上で少しはなして持ち、こぼれた水はすぐにタオルでふきます。ガラスの容器は割れないように気をつけてあつかいます。牛乳を入れた水は飲まずに捨てます。"
        ],
        [
          "h2",
          "何が起きたのか"
        ],
        [
          "p",
          "光は水や空気の中を進むとき、とても小さな粒に出会うと、その一部がもとの向きからそれて、あらゆる方向に広がっていきます。これを<strong>散乱</strong>といいます。散乱された光はなくなるのではなく、向きが変わるだけです。ですから、光が物質の中に消えてしまう吸収とはちがい、なめらかな鏡のように決まった一つの向きに光をはね返す反射（<a href=\"/ja/learn/reflection/\">光の反射</a>）ともちがいます。"
        ],
        [
          "p",
          "澄んだ水には光を散乱させる粒がほとんどないので、光は横にもれずにまっすぐ通りぬけます。横から光の筋が見えないのはこのためです。牛乳には脂肪の小さなつぶやたんぱく質のかたまりのような、とても小さな粒がたくさん入っていて、それらが光を横に散乱させて私たちの目に届けます。そのうち青い光がより多く散乱されるので、横からは青っぽく見え、最後までまっすぐ通りぬけた光は青い光が減って、黄色やオレンジ色の光が残ります。"
        ],
        [
          "h3",
          "なぜ青い光のほうが多く散乱されるのか"
        ],
        [
          "p",
          "空気をつくっている窒素や酸素の分子は、光の波長より千倍以上も小さいものです。このように波長よりずっと小さな粒は、波長が短い光ほどずっと強く散乱させます。散乱の強さは波長の4乗に反比例します。つまり、波長が半分になると、2×2×2×2＝16倍多く散乱されるということです。これをイギリスの科学者レイリー卿の名前をとって<strong>レイリー散乱</strong>とよびます。"
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-ja.svg",
            "alt": "図：空気の分子が光を散乱させる強さを、光の色（波長）ごとに棒で比べた図。700nmの赤い光を1とすると、650nmは約1.3、600nmは約1.9、550nmは約2.6、500nmは約3.8、450nmの青い光は約5.9、400nmの紫の光は約9.4です。波長が短いほど、ずっと多く散乱されます。散乱の強さが波長の4乗に反比例するという関係から計算しました。",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "図のように、波長450nmくらいの青い光は、700nmくらいの赤い光より約5.9倍多く散乱されます。太陽の光はいろいろな色がまざった白い光で（<a href=\"/ja/learn/dispersion/\">光の分散</a>）、空気の中を通るあいだに、そのうち青のほうの光がとくに多く横に広がります。"
        ],
        [
          "h3",
          "空はなぜ青いのか"
        ],
        [
          "p",
          "太陽ではなく空のほかの場所を見るとき、私たちの目に入ってくる光は、空のあちこちにある空気の分子が散乱させて送ってきた太陽の光です。散乱された光には青い光がいちばん多くふくまれているので、空全体が青く見えます。もし空気が光を散乱させなければ、太陽が出ていても太陽のあるところだけが明るく、ほかの空は暗いはずです。"
        ],
        [
          "h3",
          "紫のほうが多く散乱されるのに、なぜ空は紫ではないのか"
        ],
        [
          "p",
          "図を見ると、紫の光は青い光よりもさらに多く散乱されます。それでも空が紫に見えないのには、いくつかのわけがあります。まず、太陽の光には紫の光が青い光より少ししかふくまれていません。また、私たちの目は紫の光を感じにくいのです（<a href=\"/ja/learn/color-vision/\">目が色を見るしくみ</a>）。さらに、空から来る光は紫と青だけでなく、緑や黄、赤も少しずつまざった光なので、目にはうすい空色に見えます。"
        ],
        [
          "h3",
          "夕焼けはなぜ赤いのか"
        ],
        [
          "p",
          "朝や夕方、太陽が地平線の近くにあるとき、太陽の光は空気の層をななめに長く通って私たちに届きます。その道のりは太陽が高くのぼっているときよりずっと長く、太陽が地平線にかかるころには数十倍にもなります。届くまでのあいだに青のほうの光はほとんど横に散乱されてぬけていき、あまり散乱されないオレンジや赤のほうの光がおもに残ります。そのため、しずむ太陽とその光を受けた雲が赤く見えるのです。実験で牛乳を足すほど、容器の下の紙に届いた光がオレンジ色にこくなったのと同じことです。光の通り道に散乱させる粒が多いほど、青い光はたくさんぬけていきます。"
        ],
        [
          "h3",
          "雲はなぜ白いのか"
        ],
        [
          "p",
          "雲をつくっている水滴は空気の分子よりずっと大きく、光の波長よりも数十倍大きいものです。このような大きな粒は、ある色だけを選んで散乱させるのではなく、すべての色をほぼ同じくらい散乱させます。散乱された光にもいろいろな色がまんべんなくまざっているので、雲は白く見えます。雲がとても厚いと、光は中で何度も散乱されて上に戻ってしまい、下までとどく光が少なくなるので、雲の下の面は灰色に見えます。実験で牛乳を入れすぎたときに水が白く見えたのも、光がたくさんの粒で何度も散乱されて、色がまんべんなくまざったからです。"
        ],
        [
          "h3",
          "月では空が黒い"
        ],
        [
          "p",
          "月には空気がほとんどありません。光を散乱させるものがないので、太陽が出ている昼でも空は黒く見え、太陽は黒い空にうかぶまぶしい円盤のように見えます。宇宙でとった写真の空が黒いのも同じ理由です。"
        ],
        [
          "h3",
          "よくある思いちがい"
        ],
        [
          "p",
          "空が青いのは「空気が青いから」ではありません。空気には色がなく、青い光を多く散乱させているだけです。「空気が青い光を反射している」という言い方も正確ではありません。空気の分子は鏡のように光を一つの向きにはね返すのではなく、あらゆる方向に散乱させます。また、海がうつって空が青いのでもありません。海から遠くはなれた砂漠の上の空も青いのです。"
        ],
        [
          "h2",
          "身のまわりの例"
        ],
        [
          "ul",
          [
            "<strong>遠くの山</strong>：遠くの山ほど青っぽく、ぼんやりと見えます。山と自分のあいだにある厚い空気が散乱させた青い光が、山のすがたに加わるからです。",
            "<strong>昼の太陽と夕方の太陽</strong>：昼の太陽は白くかがやきますが、地平線の近くまでしずんだ太陽はオレンジや赤に見えます。光が空気の層を通る道のりの長さがちがうからです。",
            "<strong>ちりやかすみが多い日</strong>：空が青くなく、白っぽくかすんだり黄色っぽく見えたりします。空気の分子より大きなちりの粒が、いろいろな色をいっしょに散乱させるからです。",
            "<strong>山火事のけむり</strong>：けむりがこく広がった日には、昼でも太陽が赤い円盤のように見えることがあります。けむりの粒が青い光をより多く散乱させたりさえぎったりして、赤のほうの光が残るからです。",
            "<strong>宇宙から見た地球</strong>：宇宙からとった地球の写真では、黒い宇宙と地球のあいだにうすくて青い帯が見えます。太陽の光を散乱させている空気の層です。"
          ]
        ],
        [
          "h2",
          "ゲームの中では"
        ],
        [
          "p",
          "A Driven（エイドリブン）の光のパズルPRISMのパズルのルールは、光の散乱を計算しません。ゲームのストーリーには霧の中で光が散らばる場面も出てきますが、それは背景のお話にすぎず、盤面の光には何の影響もありません。盤面で光の進む道を変えるのはピースだけです。"
        ],
        [
          "p",
          "このページとゲームが重なるのは、「光はさえぎるものがなければまっすぐ進む」という考えだけです。その話は<a href=\"/ja/learn/straight-light/\">光の直進と影</a>にあり、ゲームの中の光の道は<a href=\"/ja/daily/\">今日の光のパズル</a>で自分でたどってみることができます。"
        ]
      ],
      "check": [
        {
          "q": "空が青く見えるのはなぜでしょう？",
          "a": "太陽からはなれたほうの空を見るとき、目に届く光は太陽からまっすぐ来た光ではなく、そのあたりの空気の分子が横に散乱させて送ってきた太陽の光です。空気の分子は青い光をとくに多く散乱させるので、その光には青い光が多く、空が青く見えます。"
        },
        {
          "q": "紫の光は青い光よりも多く散乱されるのに、空はなぜ紫ではないのでしょう？",
          "a": "太陽の光には紫の光が青い光より少ししかふくまれておらず、私たちの目は紫の光を感じにくいからです。また、空の光にはほかの色も少しずつまざっているので、うすい空色に見えます。"
        },
        {
          "q": "日がしずむころには、なぜ太陽や空が赤く見えるのでしょう？",
          "a": "太陽が低いと、太陽の光は空気の層をずっと長く通ってきます。そのあいだに青のほうの光はほとんど横に散乱されてぬけ、あまり散乱されないオレンジや赤のほうの光が残って目に届くからです。"
        },
        {
          "q": "雲はなぜ青くなく、白いのでしょう？",
          "a": "雲の水滴は光の波長よりずっと大きいので、すべての色をほぼ同じくらい散乱させます。散乱された光にはいろいろな色がまんべんなくまざっているので、白く見えます。"
        },
        {
          "q": "月で昼に空を見ると、なぜ黒いのでしょう？",
          "a": "月には光を散乱させる空気がほとんどないからです。散乱されて目に入ってくる光がないので、太陽が出ていても、太陽以外のところの空は黒く見えます。"
        }
      ],
      "differs": [
        "ゲームの盤面には、光を散乱させる空気の分子や粒がありません。空いているマスを通る光は横に少しももれず、一本の筋のまま進みます。",
        "空いているマスだけを通っているあいだは、ゲームの光はどれだけ遠くまで進んでも色が変わりません。色が変わるのはフィルターやプリズムのようなピースのところだけです。",
        "ゲームでは光の青い成分はついているか消えているかのどちらかで、半分だけ残ることはありません。実際には、波長が短くなるほど散乱の強さはなめらかに大きくなり、光が空気を通るあいだに青い光が少しずつ減って、色はだんだん夕焼けの色に移っていきます。",
        "ゲームの画面は光の筋を線でえがいて見せます。実際には、ちりや水滴のようなものが光を散乱させて目のほうに送ってくれるときだけ、光の筋を横から見ることができます。"
      ]
    },
    'zh-Hans': {
      "title": "光的散射",
      "seoTitle": "天空为什么是蓝色的？光的散射、红色晚霞和白云 | PRISM",
      "subtitle": "牛奶水和手电筒实验 · 拓展",
      "desc": "天空为什么是蓝的，晚霞为什么是红的，云为什么是白的？在水里滴几滴牛奶，再用手电筒照一照，亲眼看看光的散射，并轻松了解蓝光为什么比红光散射得多得多。",
      "definition": "光的散射是指光遇到空气分子或灰尘、水滴等微小颗粒后，偏离原来的方向，向四面八方散开的现象。天空看起来是蓝色的，是因为空气分子对波长短的蓝光的散射比对波长长的红光强得多，天空各处被散射的蓝光进入了我们的眼睛。",
      "level": "小学高年级 · 初中",
      "minutes": "20 分钟",
      "materials": "侧面平整笔直的透明容器（透明的方形塑料盒或玻璃容器，高 15 cm 左右最好）、水、少量牛奶、用来搅拌的勺子、发白光的手电筒（手机手电筒也可以）、一张白纸、一条毛巾、一个能关灯变暗的房间。",
      "curriculum": "我们在韩国的课程中没有找到专门讲光的散射的成就标准，可作为拓展活动来读。适合在学完光和颜色，特别是物体的颜色和光的色散之后接着看。",
      "body": [
        [
          "h2",
          "小实验"
        ],
        [
          "p",
          "用手电筒分别照清水和加了一点牛奶的水，比较两者。在桌上铺一条毛巾，把白纸放在毛巾上，再把透明容器放在白纸上。手电筒从容器敞开的上方向下照，让光从上到下穿过水，照到容器底下的白纸上。"
        ],
        [
          "ol",
          [
            "把容器装满水。关掉房间的灯，用手电筒从容器上方向下照。记下从侧面看到的水中光束的样子，以及容器底下白纸上光的颜色。",
            "滴两三滴牛奶，用勺子轻轻搅匀。水只要变得稍微有点浑浊就够了。",
            "再照一次，从侧面看容器。记下能不能看到光经过的路径，它是什么颜色。也比较一下靠近手电筒的上部和离手电筒较远的下部。",
            "把容器底下白纸上光的颜色和第 1 步时比较。",
            "每次再加几滴牛奶，重复第 3 步和第 4 步。"
          ]
        ],
        [
          "p",
          "通常会看到这样的结果：在清水里，从侧面几乎看不到光束，白光原样照到纸上。加一点牛奶后，从侧面开始能看到光束，而且带着淡淡的蓝色，纸上的光变得有点发黄。牛奶加得越多，纸上的光越偏橙色，也越暗；在容器里，离手电筒较远的下部的光看起来也更黄。"
        ],
        [
          "p",
          "从侧面看到的蓝色非常淡，可能不容易察觉。它会随牛奶的多少和手电筒光的颜色而变化，所以一开始只加一点点，再慢慢增加。牛奶加得太多，整杯水就只会看起来白白的。下面也会解释这个差别。"
        ],
        [
          "note",
          "<strong>安全</strong>：不要长时间直视手电筒的光，也不要照别人的眼睛。即使在日落时，也绝对不要直视太阳。用手机手电筒时，要把手机拿在容器上方稍高一点的地方，别让它碰到水或掉进水里；洒出来的水马上用毛巾擦干。玻璃容器要小心拿放，以免打碎。加了牛奶的水不要喝，用完倒掉。"
        ],
        [
          "h2",
          "发生了什么"
        ],
        [
          "p",
          "光在水或空气中前进时，如果遇到非常微小的颗粒，其中一部分光就会偏离原来的方向，向四面八方散开。这就是<strong>散射</strong>。被散射的光并没有消失，只是改变了方向。所以它和光消失在物质里的吸收不同，也和光滑的镜子把光朝一个确定方向反射回去的反射（<a href=\"/zh-Hans/learn/reflection/\">光的反射</a>）不同。"
        ],
        [
          "p",
          "清水里几乎没有能散射光的颗粒，所以光不会向旁边漏出，而是笔直穿过去。这就是从侧面看不到光束的原因。牛奶里有许多极小的颗粒，比如脂肪小滴和蛋白质团块，它们把光散射到旁边，送进我们的眼睛。其中蓝光被散射得更多，所以从侧面看有点发蓝；而一路笔直穿过去的光少了一些蓝光，剩下的就偏黄或偏橙。"
        ],
        [
          "h3",
          "为什么蓝光散射得更多"
        ],
        [
          "p",
          "组成空气的氮分子和氧分子，比光的波长小一千多倍。这种比波长小得多的颗粒，对波长越短的光散射得越强。散射的强度与波长的四次方成反比：波长减半，光被散射的程度就变成 2×2×2×2 = 16 倍。这以英国科学家瑞利勋爵的名字命名，叫作<strong>瑞利散射</strong>。"
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-zh-Hans.svg",
            "alt": "图：用柱子比较空气分子对不同颜色（波长）的光散射得有多强。把 700 nm 的红光定为 1，650 nm 约为 1.3，600 nm 约为 1.9，550 nm 约为 2.6，500 nm 约为 3.8，450 nm 的蓝光约为 5.9，400 nm 的紫光约为 9.4。波长越短，光被散射得越多。这些数值是根据“散射强度与波长的四次方成反比”这一关系算出来的。",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "从图中可以看到，波长约 450 nm 的蓝光被散射的程度约是波长约 700 nm 的红光的 5.9 倍。阳光是由多种颜色混合成的白光（<a href=\"/zh-Hans/learn/dispersion/\">光的色散</a>），在穿过空气的过程中，其中偏蓝的那部分光向旁边散开得特别多。"
        ],
        [
          "h3",
          "天空为什么是蓝色的"
        ],
        [
          "p",
          "不看太阳、而看天空的其他地方时，进入我们眼睛的光，是天空各处的空气分子散射过来的阳光。被散射的光里蓝光最多，所以整个天空看起来是蓝色的。如果空气不散射光，即使太阳出来了，也只有太阳所在的地方是亮的，其余的天空会是暗的。"
        ],
        [
          "h3",
          "紫光散射得更多，天空为什么不是紫色的"
        ],
        [
          "p",
          "从图中看，紫光被散射得比蓝光还多。可是天空看起来并不是紫色的，原因有好几个。第一，阳光中的紫光比蓝光少。第二，我们的眼睛对紫光不太敏感（<a href=\"/zh-Hans/learn/color-vision/\">眼睛如何看见颜色</a>）。第三，从天空来的光不只有紫光和蓝光，还混有少量的绿光、黄光和红光，所以在我们眼里是淡淡的天蓝色。"
        ],
        [
          "h3",
          "晚霞为什么是红色的"
        ],
        [
          "p",
          "早晨和傍晚太阳靠近地平线时，阳光要斜着穿过很长一段空气才到达我们这里。这条路比太阳高挂时长得多，太阳贴近地平线时甚至长达几十倍。一路上，偏蓝的光几乎都被散射到旁边去了，剩下的主要是不太容易被散射的橙光和红光。所以落日和被它照亮的云看起来是红色的。这和实验中牛奶加得越多，容器底下纸上的光就越偏橙色是一样的道理。光在路上遇到的散射颗粒越多，失去的蓝光就越多。"
        ],
        [
          "h3",
          "云为什么是白色的"
        ],
        [
          "p",
          "组成云的水滴比空气分子大得多，甚至比光的波长还大几十倍。这么大的颗粒不会挑出某一种颜色来散射，而是对所有颜色散射得差不多一样多。被散射的光里各种颜色仍然均匀地混在一起，所以云看起来是白色的。云很厚时，光在云里被散射许多次，很多光又回到上方，能照到下面的光变少，所以云的底部看起来是灰色的。实验中牛奶加得太多时水看起来是白色的，也是因为光被许多颗粒一次又一次地散射，各种颜色均匀地混在了一起。"
        ],
        [
          "h3",
          "月球上的天空是黑色的"
        ],
        [
          "p",
          "月球上几乎没有空气。没有东西散射光，所以即使在太阳高照的白天，天空也是黑色的，太阳就像挂在黑色天空中的一个耀眼圆盘。在太空中拍的照片里天空是黑色的，也是同样的原因。"
        ],
        [
          "h3",
          "常见的误解"
        ],
        [
          "p",
          "天空是蓝色的，并不是因为“空气是蓝色的”。空气没有颜色，只是散射了很多蓝光。说“空气反射蓝光”也不准确：空气分子不像镜子那样把光朝一个方向反射回去，而是把光向四面八方散射。天空是蓝色的，也不是因为映出了大海。远离大海的沙漠上空也是蓝色的。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>远处的山</strong>：山越远，看起来越发蓝、越模糊。这是因为你和山之间厚厚的空气所散射的蓝光，叠加在了山的样子上。",
            "<strong>中午的太阳和傍晚的太阳</strong>：中午的太阳发出白光，而落到地平线附近的太阳看起来是橙色或红色的。这是因为阳光穿过的空气长度不同。",
            "<strong>灰尘或雾霾多的日子</strong>：天空不是蓝色的，而是灰白或发黄。这是因为比空气分子大的尘埃颗粒会把多种颜色一起散射。",
            "<strong>山火的烟</strong>：浓烟弥漫的日子，即使在中午，太阳也可能看起来像一个红色圆盘。烟的颗粒把更多的蓝光散射掉或挡住，剩下偏红的光。",
            "<strong>从太空看地球</strong>：在太空中拍的地球照片里，黑色的太空和地球之间有一条又薄又蓝的带子。那就是散射阳光的空气层。"
          ]
        ],
        [
          "h2",
          "游戏里的场景"
        ],
        [
          "p",
          "A Driven 的光线解谜游戏 PRISM 的谜题规则不计算光的散射。游戏的故事里也有光在雾中散开的场景，但那只是背景故事，对盘面上的光没有任何影响。在盘面上，能改变光束路线的只有零件。"
        ],
        [
          "p",
          "这一页和游戏唯一相通的地方，是“光在没有东西阻挡时沿直线前进”这个想法。这部分内容在<a href=\"/zh-Hans/learn/straight-light/\">光的直线传播与影子</a>里，你也可以在<a href=\"/zh-Hans/daily/\">今日光线谜题</a>中亲自追踪游戏里光的路线。"
        ]
      ],
      "check": [
        {
          "q": "天空为什么看起来是蓝色的？",
          "a": "看离太阳较远的天空时，进入眼睛的光不是从太阳直接射来的光，而是那里的空气分子向旁边散射过来的阳光。空气分子特别容易散射蓝光，所以这些光里蓝光很多，天空就显得是蓝色的。"
        },
        {
          "q": "紫光比蓝光散射得还多，天空为什么不是紫色的？",
          "a": "因为阳光中的紫光比蓝光少，而且我们的眼睛对紫光不太敏感。另外，天空的光里还混有少量其他颜色，所以看起来是淡淡的天蓝色。"
        },
        {
          "q": "日落时，太阳和天空为什么看起来是红色的？",
          "a": "太阳低的时候，阳光要穿过长得多的空气。一路上，偏蓝的光大多被散射到旁边去了，剩下不太容易被散射的橙光和红光进入我们的眼睛。"
        },
        {
          "q": "云为什么不是蓝色的，而是白色的？",
          "a": "云里的水滴比光的波长大得多，对所有颜色散射得差不多一样多。被散射的光里各种颜色均匀混合，所以看起来是白色的。"
        },
        {
          "q": "在月球上，白天的天空为什么是黑色的？",
          "a": "因为月球上几乎没有能散射光的空气。没有被散射后进入眼睛的光，所以即使太阳出来了，太阳以外的天空也是黑色的。"
        }
      ],
      "differs": [
        "游戏的盘面上没有散射光的空气分子或颗粒。光束穿过空格子时一点也不会向旁边漏出，始终是一条线向前走。",
        "光束只穿过空格子时，不管走多远颜色都不会变；只有滤色片、棱镜这类零件才会改变颜色。",
        "在游戏里，光束的蓝色成分只有“有”和“没有”两种状态，不会只剩一半。在现实中，波长越短，散射就平滑地越来越强；光穿过空气时，蓝光一点一点减少，颜色逐渐变成晚霞的颜色。",
        "游戏画面把光束画成线给你看。在现实中，只有灰尘或水滴之类的东西把一部分光散射到你眼睛这边时，你才能从侧面看到光束。"
      ]
    },
    'zh-Hant': {
      "title": "光的散射",
      "seoTitle": "天空為什麼是藍色的？光的散射、紅色晚霞和白雲 | PRISM",
      "subtitle": "牛奶水和手電筒實驗 · 延伸",
      "desc": "天空為什麼是藍的，晚霞為什麼是紅的，雲為什麼是白的？在水裡滴幾滴牛奶，再用手電筒照一照，親眼看看光的散射，並輕鬆了解藍光為什麼比紅光散射得多很多。",
      "definition": "光的散射是指光遇到空氣分子或灰塵、水滴等微小顆粒後，偏離原來的方向，往四面八方散開的現象。天空看起來是藍色的，是因為空氣分子對波長短的藍光的散射比對波長長的紅光強得多，天空各處被散射的藍光進入了我們的眼睛。",
      "level": "國小高年級到國中",
      "minutes": "20 分鐘",
      "materials": "側面平整筆直的透明容器（透明的方形塑膠盒或玻璃容器，高 15 cm 左右最好）、水、少量牛奶、用來攪拌的湯匙、發白光的手電筒（手機手電筒也可以）、一張白紙、一條毛巾、一個能關燈變暗的房間。",
      "curriculum": "我們在韓國的課程中沒有找到專門談光的散射的成就標準，可以當作延伸活動。適合在學過光和顏色，特別是物體的顏色和光的色散之後接著看。",
      "body": [
        [
          "h2",
          "小實驗"
        ],
        [
          "p",
          "用手電筒分別照清水和加了一點牛奶的水，比較兩者。在桌上鋪一條毛巾，把白紙放在毛巾上，再把透明容器放在白紙上。手電筒從容器開口的上方往下照，讓光從上到下穿過水，照到容器底下的白紙上。"
        ],
        [
          "ol",
          [
            "把容器裝滿水。關掉房間的燈，用手電筒從容器上方往下照。記下從側面看到的水中光束的樣子，以及容器底下白紙上光的顏色。",
            "滴兩三滴牛奶，用湯匙輕輕攪勻。水只要變得稍微有點混濁就夠了。",
            "再照一次，從側面看容器。記下能不能看到光經過的路徑，它是什麼顏色。也比較一下靠近手電筒的上方和離手電筒較遠的下方。",
            "把容器底下白紙上光的顏色和第 1 步時比較。",
            "每次再加幾滴牛奶，重複第 3 步和第 4 步。"
          ]
        ],
        [
          "p",
          "通常會看到這樣的結果：在清水裡，從側面幾乎看不到光束，白光原樣照到紙上。加一點牛奶後，從側面開始能看到光束，而且帶著淡淡的藍色，紙上的光變得有點偏黃。牛奶加得越多，紙上的光越偏橘色，也越暗；在容器裡，離手電筒較遠的下方的光看起來也更黃。"
        ],
        [
          "p",
          "從側面看到的藍色非常淡，可能不容易察覺。它會隨牛奶的多少和手電筒光的顏色而改變，所以一開始只加一點點，再慢慢增加。牛奶加得太多，整個容器的水就只會看起來白白的。下面也會解釋這個差別。"
        ],
        [
          "note",
          "<strong>安全</strong>：不要長時間直視手電筒的光，也不要照別人的眼睛。即使在日落時，也絕對不要直視太陽。用手機手電筒時，要把手機拿在容器上方稍高一點的地方，別讓它碰到水或掉進水裡；灑出來的水馬上用毛巾擦乾。玻璃容器要小心拿放，以免打破。加了牛奶的水不要喝，用完倒掉。"
        ],
        [
          "h2",
          "發生了什麼事"
        ],
        [
          "p",
          "光在水或空氣中前進時，如果遇到非常微小的顆粒，其中一部分光就會偏離原來的方向，往四面八方散開。這就是<strong>散射</strong>。被散射的光並沒有消失，只是改變了方向。所以它和光消失在物質裡的吸收不同，也和光滑的鏡子把光朝一個固定方向反射回去的反射（<a href=\"/zh-Hant/learn/reflection/\">光的反射</a>）不同。"
        ],
        [
          "p",
          "清水裡幾乎沒有能散射光的顆粒，所以光不會往旁邊漏出，而是筆直穿過去。這就是從側面看不到光束的原因。牛奶裡有許多極小的顆粒，像是脂肪小滴和蛋白質團塊，它們把光散射到旁邊，送進我們的眼睛。其中藍光被散射得更多，所以從側面看有點偏藍；而一路筆直穿過去的光少了一些藍光，剩下的就偏黃或偏橘。"
        ],
        [
          "h3",
          "為什麼藍光散射得比較多"
        ],
        [
          "p",
          "組成空氣的氮分子和氧分子，比光的波長小一千多倍。這種比波長小得多的顆粒，對波長越短的光散射得越強。散射的強度與波長的四次方成反比：波長減半，光被散射的程度就變成 2×2×2×2 = 16 倍。這以英國科學家瑞利勳爵的名字命名，叫做<strong>瑞利散射</strong>。"
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-zh-Hant.svg",
            "alt": "圖：用長條比較空氣分子對不同顏色（波長）的光散射得有多強。把 700 nm 的紅光當作 1，650 nm 約為 1.3，600 nm 約為 1.9，550 nm 約為 2.6，500 nm 約為 3.8，450 nm 的藍光約為 5.9，400 nm 的紫光約為 9.4。波長越短，光被散射得越多。這些數值是根據「散射強度與波長的四次方成反比」這個關係算出來的。",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "從圖中可以看到，波長約 450 nm 的藍光被散射的程度，大約是波長約 700 nm 的紅光的 5.9 倍。陽光是由多種顏色混合成的白光（<a href=\"/zh-Hant/learn/dispersion/\">光的色散</a>），在穿過空氣的過程中，其中偏藍的那部分光往旁邊散開得特別多。"
        ],
        [
          "h3",
          "天空為什麼是藍色的"
        ],
        [
          "p",
          "不看太陽、而看天空的其他地方時，進入我們眼睛的光，是天空各處的空氣分子散射過來的陽光。被散射的光裡藍光最多，所以整個天空看起來是藍色的。如果空氣不散射光，即使太陽出來了，也只有太陽所在的地方是亮的，其餘的天空會是暗的。"
        ],
        [
          "h3",
          "紫光散射得更多，天空為什麼不是紫色的"
        ],
        [
          "p",
          "從圖中看，紫光被散射得比藍光還多。可是天空看起來並不是紫色的，原因有好幾個。第一，陽光中的紫光比藍光少。第二，我們的眼睛對紫光比較不敏感（<a href=\"/zh-Hant/learn/color-vision/\">眼睛如何看見顏色</a>）。第三，從天空來的光不只有紫光和藍光，還混有少量的綠光、黃光和紅光，所以在我們眼裡是淡淡的天藍色。"
        ],
        [
          "h3",
          "晚霞為什麼是紅色的"
        ],
        [
          "p",
          "早上和傍晚太陽靠近地平線時，陽光要斜斜地穿過很長一段空氣才到達我們這裡。這條路比太陽高掛時長得多，太陽貼近地平線時甚至長達幾十倍。一路上，偏藍的光幾乎都被散射到旁邊去了，剩下的主要是比較不容易被散射的橘光和紅光。所以夕陽和被它照亮的雲看起來是紅色的。這和實驗中牛奶加得越多，容器底下紙上的光就越偏橘色是同樣的道理。光在路上遇到的散射顆粒越多，失去的藍光就越多。"
        ],
        [
          "h3",
          "雲為什麼是白色的"
        ],
        [
          "p",
          "組成雲的水滴比空氣分子大得多，甚至比光的波長還大幾十倍。這麼大的顆粒不會挑出某一種顏色來散射，而是對所有顏色散射得差不多一樣多。被散射的光裡各種顏色仍然均勻地混在一起，所以雲看起來是白色的。雲很厚時，光在雲裡被散射很多次，許多光又回到上方，能照到下面的光變少，所以雲的底部看起來是灰色的。實驗中牛奶加得太多時水看起來是白色的，也是因為光被許多顆粒一次又一次地散射，各種顏色均勻地混在了一起。"
        ],
        [
          "h3",
          "月球上的天空是黑色的"
        ],
        [
          "p",
          "月球上幾乎沒有空氣。沒有東西散射光，所以即使在太陽高照的白天，天空也是黑色的，太陽就像掛在黑色天空中的一個耀眼圓盤。在太空中拍的照片裡天空是黑色的，也是同樣的原因。"
        ],
        [
          "h3",
          "常見的誤解"
        ],
        [
          "p",
          "天空是藍色的，並不是因為「空氣是藍色的」。空氣沒有顏色，只是散射了很多藍光。說「空氣反射藍光」也不準確：空氣分子不像鏡子那樣把光朝一個方向反射回去，而是把光往四面八方散射。天空是藍色的，也不是因為映出了大海。遠離大海的沙漠上空也是藍色的。"
        ],
        [
          "h2",
          "生活中的例子"
        ],
        [
          "ul",
          [
            "<strong>遠方的山</strong>：山越遠，看起來越偏藍、越模糊。這是因為你和山之間厚厚的空氣所散射的藍光，疊加在山的樣子上。",
            "<strong>中午的太陽和傍晚的太陽</strong>：中午的太陽發出白光，而落到地平線附近的太陽看起來是橘色或紅色的。這是因為陽光穿過的空氣長度不同。",
            "<strong>灰塵或霧霾多的日子</strong>：天空不是藍色的，而是灰白或偏黃。這是因為比空氣分子大的塵埃顆粒會把多種顏色一起散射。",
            "<strong>森林大火的煙</strong>：濃煙瀰漫的日子，即使在中午，太陽也可能看起來像一個紅色圓盤。煙的顆粒把更多的藍光散射掉或擋住，剩下偏紅的光。",
            "<strong>從太空看地球</strong>：在太空中拍的地球照片裡，黑色的太空和地球之間有一條又薄又藍的帶子。那就是散射陽光的空氣層。"
          ]
        ],
        [
          "h2",
          "遊戲裡的場景"
        ],
        [
          "p",
          "A Driven 的光線謎題遊戲 PRISM 的謎題規則不計算光的散射。遊戲的故事裡也有光在霧中散開的場景，但那只是背景故事，對棋盤上的光沒有任何影響。在棋盤上，能改變光束路線的只有零件。"
        ],
        [
          "p",
          "這一頁和遊戲唯一相通的地方，是「光在沒有東西阻擋時沿直線前進」這個想法。這部分內容在<a href=\"/zh-Hant/learn/straight-light/\">光的直線前進與影子</a>裡，你也可以在<a href=\"/zh-Hant/daily/\">今日光線謎題</a>中親自追蹤遊戲裡光的路線。"
        ]
      ],
      "check": [
        {
          "q": "天空為什麼看起來是藍色的？",
          "a": "看離太陽較遠的天空時，進入眼睛的光不是從太陽直接射來的光，而是那裡的空氣分子往旁邊散射過來的陽光。空氣分子特別容易散射藍光，所以這些光裡藍光很多，天空就顯得是藍色的。"
        },
        {
          "q": "紫光比藍光散射得還多，天空為什麼不是紫色的？",
          "a": "因為陽光中的紫光比藍光少，而且我們的眼睛對紫光比較不敏感。另外，天空的光裡還混有少量其他顏色，所以看起來是淡淡的天藍色。"
        },
        {
          "q": "日落時，太陽和天空為什麼看起來是紅色的？",
          "a": "太陽低的時候，陽光要穿過長得多的空氣。一路上，偏藍的光大多被散射到旁邊去了，剩下比較不容易被散射的橘光和紅光進入我們的眼睛。"
        },
        {
          "q": "雲為什麼不是藍色的，而是白色的？",
          "a": "雲裡的水滴比光的波長大得多，對所有顏色散射得差不多一樣多。被散射的光裡各種顏色均勻混合，所以看起來是白色的。"
        },
        {
          "q": "在月球上，白天的天空為什麼是黑色的？",
          "a": "因為月球上幾乎沒有能散射光的空氣。沒有被散射後進入眼睛的光，所以即使太陽出來了，太陽以外的天空也是黑色的。"
        }
      ],
      "differs": [
        "遊戲的棋盤上沒有散射光的空氣分子或顆粒。光束穿過空格子時一點也不會往旁邊漏出，始終是一條線往前走。",
        "光束只穿過空格子時，不管走多遠顏色都不會變；只有濾色鏡、稜鏡這類零件才會改變顏色。",
        "在遊戲裡，光束的藍色成分只有「有」和「沒有」兩種狀態，不會只剩一半。在現實中，波長越短，散射就平滑地越來越強；光穿過空氣時，藍光一點一點減少，顏色逐漸變成晚霞的顏色。",
        "遊戲畫面把光束畫成線給你看。在現實中，只有灰塵或水滴之類的東西把一部分光散射到你眼睛這邊時，你才能從側面看到光束。"
      ]
    },
    'th': {
      "title": "การกระเจิงของแสง",
      "seoTitle": "ทำไมท้องฟ้าเป็นสีฟ้า: การกระเจิงของแสง ฟ้าสีแดงยามเย็น และเมฆสีขาว | PRISM",
      "subtitle": "ทดลองน้ำผสมนมกับไฟฉาย · เนื้อหาต่อยอด",
      "desc": "ทำไมท้องฟ้าเป็นสีฟ้า ทำไมฟ้ายามพระอาทิตย์ตกเป็นสีแดง และทำไมเมฆเป็นสีขาว ลองหยดนมลงในน้ำไม่กี่หยดแล้วส่องไฟฉาย เพื่อดูการกระเจิงของแสงด้วยตาตัวเอง และเรียนรู้แบบเข้าใจง่ายว่าทำไมแสงสีน้ำเงินจึงถูกกระเจิงมากกว่าแสงสีแดงมาก",
      "definition": "การกระเจิงของแสงคือปรากฏการณ์ที่แสงพบกับโมเลกุลของอากาศหรืออนุภาคเล็ก ๆ เช่น ฝุ่นหรือหยดน้ำ แล้วเบี่ยงออกจากทิศทางเดิม แผ่ออกไปหลายทิศทาง ท้องฟ้าดูเป็นสีฟ้าเพราะโมเลกุลของอากาศกระเจิงแสงสีน้ำเงินซึ่งมีความยาวคลื่นสั้นได้มากกว่าแสงสีแดงซึ่งมีความยาวคลื่นยาวมาก แสงสีน้ำเงินที่ถูกกระเจิงจากทั่วท้องฟ้าจึงเข้าสู่ตาของเรา",
      "level": "ประถมศึกษาตอนปลายถึงมัธยมศึกษาตอนต้น",
      "minutes": "20 นาที",
      "materials": "ภาชนะใสที่ผนังด้านข้างแบนและตรง (กล่องพลาสติกใสทรงสี่เหลี่ยมหรือภาชนะแก้ว สูงประมาณ 15 cm จะดีที่สุด) น้ำ นมเล็กน้อย ช้อนสำหรับคน ไฟฉายแสงสีขาว (ใช้ไฟฉายของโทรศัพท์มือถือก็ได้) กระดาษสีขาว 1 แผ่น ผ้าขนหนู และห้องที่ปิดไฟให้มืดได้",
      "curriculum": "เราไม่พบตัวชี้วัดในหลักสูตรของเกาหลีใต้ที่ว่าด้วยการกระเจิงของแสงโดยเฉพาะ จึงใช้หน้านี้เป็นกิจกรรมต่อยอดได้ หน้านี้เรียนต่อได้ดีหลังจากเรียนเรื่องแสงและสี โดยเฉพาะเรื่องสีของวัตถุและการกระจายแสง",
      "body": [
        [
          "h2",
          "การทดลองเล็ก ๆ"
        ],
        [
          "p",
          "เราจะเปรียบเทียบน้ำใสกับน้ำที่ผสมนมเล็กน้อย โดยส่องไฟฉายผ่านแต่ละอย่าง ปูผ้าขนหนูบนโต๊ะ วางกระดาษสีขาวบนผ้า แล้ววางภาชนะใสบนกระดาษ ส่องไฟฉายลงมาจากด้านบนที่เปิดอยู่ ให้แสงผ่านน้ำจากบนลงล่างแล้วตกบนกระดาษสีขาวใต้ภาชนะ"
        ],
        [
          "ol",
          [
            "เติมน้ำให้เต็มภาชนะ ปิดไฟในห้อง แล้วส่องไฟฉายลงไปในภาชนะจากด้านบน จดว่าเมื่อมองจากด้านข้าง ลำแสงในน้ำมีลักษณะอย่างไร และแสงที่ตกบนกระดาษสีขาวใต้ภาชนะเป็นสีอะไร",
            "หยดนมลงไปสองสามหยด แล้วใช้ช้อนคนเบา ๆ ให้เข้ากัน แค่ให้น้ำขุ่นขึ้นเพียงเล็กน้อยก็พอ",
            "ส่องไฟอีกครั้งแล้วมองภาชนะจากด้านข้าง จดว่ามองเห็นทางเดินของแสงหรือไม่ และเป็นสีอะไร ลองเปรียบเทียบส่วนบนที่อยู่ใกล้ไฟฉายกับส่วนล่างที่อยู่ไกลออกไปด้วย",
            "เปรียบเทียบสีของแสงบนกระดาษใต้ภาชนะกับที่เห็นในข้อ 1",
            "เติมนมทีละไม่กี่หยด แล้วทำข้อ 3 และข้อ 4 ซ้ำทุกครั้ง"
          ]
        ],
        [
          "p",
          "ส่วนใหญ่จะเห็นแบบนี้ ในน้ำใส แทบมองไม่เห็นลำแสงจากด้านข้าง และแสงสีขาวตกบนกระดาษโดยไม่เปลี่ยนไป เมื่อใส่นมเล็กน้อย เริ่มเห็นลำแสงจากด้านข้างและมีสีออกฟ้าจาง ๆ แสงบนกระดาษจะออกเหลือง ยิ่งเติมนมมาก แสงบนกระดาษยิ่งเป็นสีส้มเข้มขึ้นและมืดลง และในภาชนะเองแสงที่ส่วนล่างซึ่งอยู่ไกลจากไฟฉายก็ดูเหลืองกว่า"
        ],
        [
          "p",
          "สีออกฟ้าที่เห็นจากด้านข้างจางมากและอาจสังเกตได้ยาก ขึ้นอยู่กับปริมาณนมและสีของแสงไฟฉาย จึงควรเริ่มจากใส่นมน้อยมาก ๆ แล้วค่อย ๆ เพิ่ม ถ้าใส่นมมากเกินไป น้ำทั้งหมดจะดูเป็นสีขาวเท่านั้น ความแตกต่างนี้ก็มีคำอธิบายอยู่ด้านล่างด้วย"
        ],
        [
          "note",
          "<strong>ความปลอดภัย</strong>: อย่าจ้องแสงไฟฉายตรง ๆ นาน ๆ และอย่าส่องเข้าตาคนอื่น ห้ามมองดวงอาทิตย์ตรง ๆ เด็ดขาด แม้ในตอนพระอาทิตย์ตก ถ้าใช้ไฟฉายของโทรศัพท์มือถือ ให้ถือโทรศัพท์ไว้เหนือภาชนะเล็กน้อยเพื่อไม่ให้โดนน้ำหรือตกลงไปในน้ำ และถ้าน้ำหกให้เช็ดด้วยผ้าขนหนูทันที ระวังภาชนะแก้วไม่ให้แตก อย่าดื่มน้ำผสมนม ให้เททิ้งหลังทดลองเสร็จ"
        ],
        [
          "h2",
          "เกิดอะไรขึ้น"
        ],
        [
          "p",
          "เมื่อแสงที่เคลื่อนที่ผ่านน้ำหรืออากาศพบกับอนุภาคที่เล็กมาก ๆ แสงบางส่วนจะเบี่ยงออกจากทิศทางเดิมและแผ่ออกไปทุกทิศทาง เราเรียกสิ่งนี้ว่า<strong>การกระเจิง</strong> แสงที่ถูกกระเจิงไม่ได้หายไป เพียงแต่เปลี่ยนทิศทางเท่านั้น จึงต่างจากการดูดกลืนซึ่งแสงหายเข้าไปในวัตถุ และต่างจากการสะท้อนของกระจกเรียบซึ่งส่งแสงกลับไปในทิศทางเดียวที่แน่นอน (<a href=\"/th/learn/reflection/\">การสะท้อนของแสง</a>)"
        ],
        [
          "p",
          "น้ำใสแทบไม่มีอนุภาคที่จะกระเจิงแสง แสงจึงผ่านตรงไปโดยไม่รั่วออกด้านข้าง นี่คือเหตุผลที่มองไม่เห็นลำแสงจากด้านข้าง ส่วนนมมีอนุภาคเล็กมาก ๆ อยู่เต็มไปหมด เช่น หยดไขมันและก้อนโปรตีน อนุภาคเหล่านี้กระเจิงแสงออกด้านข้างเข้าสู่ตาของเรา แสงสีน้ำเงินถูกกระเจิงมากกว่าสีอื่น เมื่อมองจากด้านข้างจึงเห็นเป็นสีออกฟ้า ส่วนแสงที่ผ่านตรงไปจนสุดทางเสียแสงสีน้ำเงินไปบ้าง จึงเหลือแสงสีเหลืองหรือสีส้ม"
        ],
        [
          "h3",
          "ทำไมแสงสีน้ำเงินถูกกระเจิงมากกว่า"
        ],
        [
          "p",
          "โมเลกุลไนโตรเจนและออกซิเจนที่ประกอบเป็นอากาศมีขนาดเล็กกว่าความยาวคลื่นของแสงมากกว่าพันเท่า อนุภาคที่เล็กกว่าความยาวคลื่นมากแบบนี้จะกระเจิงแสงที่มีความยาวคลื่นสั้นได้แรงกว่ามาก ความแรงของการกระเจิงแปรผกผันกับความยาวคลื่นยกกำลังสี่ หมายความว่าถ้าความยาวคลื่นลดลงครึ่งหนึ่ง แสงจะถูกกระเจิงมากขึ้น 2 × 2 × 2 × 2 = 16 เท่า เราเรียกการกระเจิงแบบนี้ว่า<strong>การกระเจิงแบบเรย์ลี</strong> ตามชื่อของลอร์ดเรย์ลี นักวิทยาศาสตร์ชาวอังกฤษ"
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-th.svg",
            "alt": "ภาพ: แผนภูมิแท่งเปรียบเทียบว่าโมเลกุลของอากาศกระเจิงแสงแต่ละสี (แต่ละความยาวคลื่น) แรงแค่ไหน ถ้าให้แสงสีแดง 700 nm เท่ากับ 1 แสง 650 nm จะประมาณ 1.3 แสง 600 nm ประมาณ 1.9 แสง 550 nm ประมาณ 2.6 แสง 500 nm ประมาณ 3.8 แสงสีน้ำเงิน 450 nm ประมาณ 5.9 และแสงสีม่วง 400 nm ประมาณ 9.4 ยิ่งความยาวคลื่นสั้น แสงยิ่งถูกกระเจิงมากขึ้นอย่างมาก ค่าเหล่านี้คำนวณจากความสัมพันธ์ที่ว่าความแรงของการกระเจิงแปรผกผันกับความยาวคลื่นยกกำลังสี่",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "จากแผนภูมิ แสงสีน้ำเงินที่ความยาวคลื่นประมาณ 450 nm ถูกกระเจิงมากกว่าแสงสีแดงที่ประมาณ 700 nm ราว 5.9 เท่า แสงอาทิตย์เป็นแสงสีขาวที่มีหลายสีผสมกัน (<a href=\"/th/learn/dispersion/\">การกระจายแสง</a>) ขณะที่ผ่านอากาศ แสงฝั่งสีน้ำเงินในส่วนผสมนั้นคือส่วนที่แผ่ออกด้านข้างมากที่สุด"
        ],
        [
          "h3",
          "ทำไมท้องฟ้าเป็นสีฟ้า"
        ],
        [
          "p",
          "เมื่อเรามองท้องฟ้าส่วนอื่นที่ไม่ใช่ดวงอาทิตย์ แสงที่เข้าสู่ตาของเราคือแสงอาทิตย์ที่โมเลกุลของอากาศทั่วท้องฟ้ากระเจิงมาหาเรา แสงที่ถูกกระเจิงมีแสงสีน้ำเงินมากที่สุด ท้องฟ้าทั้งหมดจึงดูเป็นสีฟ้า ถ้าอากาศไม่กระเจิงแสง แม้ดวงอาทิตย์จะขึ้นแล้ว ก็จะสว่างเฉพาะตรงที่ดวงอาทิตย์อยู่ ส่วนท้องฟ้าที่เหลือจะมืด"
        ],
        [
          "h3",
          "แสงสีม่วงถูกกระเจิงมากกว่าอีก แล้วทำไมท้องฟ้าไม่เป็นสีม่วง"
        ],
        [
          "p",
          "ในแผนภูมิ แสงสีม่วงถูกกระเจิงมากกว่าแสงสีน้ำเงินเสียอีก แต่ท้องฟ้าก็ไม่ได้ดูเป็นสีม่วง ด้วยเหตุผลหลายข้อ ข้อแรก แสงอาทิตย์มีแสงสีม่วงน้อยกว่าแสงสีน้ำเงิน ข้อสอง ตาของเราไวต่อแสงสีม่วงน้อยกว่า (<a href=\"/th/learn/color-vision/\">ตามองเห็นสีได้อย่างไร</a>) ข้อสาม แสงจากท้องฟ้าไม่ได้มีแค่สีม่วงและสีน้ำเงิน แต่ยังมีสีเขียว สีเหลือง และสีแดงผสมอยู่เล็กน้อย ตาของเราจึงเห็นเป็นสีฟ้าอ่อน"
        ],
        [
          "h3",
          "ทำไมฟ้ายามพระอาทิตย์ตกเป็นสีแดง"
        ],
        [
          "p",
          "ในตอนเช้าและตอนเย็น เมื่อดวงอาทิตย์อยู่ใกล้ขอบฟ้า แสงอาทิตย์ต้องเดินทางผ่านชั้นอากาศเป็นแนวเฉียงที่ยาวมากกว่าจะมาถึงเรา เส้นทางนั้นยาวกว่าตอนที่ดวงอาทิตย์อยู่สูงมาก และเมื่อดวงอาทิตย์อยู่ตรงขอบฟ้าพอดีจะยาวขึ้นได้หลายสิบเท่า ระหว่างทาง แสงฝั่งสีน้ำเงินเกือบทั้งหมดถูกกระเจิงออกไปด้านข้าง สิ่งที่เหลืออยู่ส่วนใหญ่คือแสงสีส้มและสีแดงซึ่งถูกกระเจิงน้อยกว่า ดวงอาทิตย์ที่กำลังตกและเมฆที่ได้รับแสงจึงดูเป็นสีแดง นี่คือสิ่งเดียวกับที่เห็นในการทดลอง ที่ยิ่งเติมนมมาก แสงบนกระดาษใต้ภาชนะก็ยิ่งเป็นสีส้มเข้มขึ้น ยิ่งแสงพบอนุภาคที่กระเจิงแสงระหว่างทางมากเท่าไร ก็ยิ่งเสียแสงสีน้ำเงินไปมากเท่านั้น"
        ],
        [
          "h3",
          "ทำไมเมฆเป็นสีขาว"
        ],
        [
          "p",
          "หยดน้ำที่ประกอบเป็นเมฆมีขนาดใหญ่กว่าโมเลกุลของอากาศมาก และใหญ่กว่าความยาวคลื่นของแสงหลายสิบเท่า อนุภาคที่ใหญ่ขนาดนี้ไม่ได้เลือกกระเจิงสีใดสีหนึ่ง แต่กระเจิงทุกสีได้ใกล้เคียงกัน แสงที่ถูกกระเจิงจึงยังมีทุกสีผสมกันอย่างสมดุล เมฆจึงดูเป็นสีขาว เมื่อเมฆหนามาก แสงจะถูกกระเจิงหลายครั้งในเมฆ และแสงจำนวนมากย้อนกลับขึ้นไปข้างบนแทนที่จะลงมาข้างล่าง ด้านล่างของเมฆจึงดูเป็นสีเทา ตอนที่ใส่นมมากเกินไปในการทดลองแล้วน้ำดูเป็นสีขาว ก็เพราะแสงถูกกระเจิงซ้ำแล้วซ้ำเล่าโดยอนุภาคจำนวนมาก ทำให้สีต่าง ๆ ผสมกันอย่างทั่วถึงแบบเดียวกัน"
        ],
        [
          "h3",
          "บนดวงจันทร์ ท้องฟ้าเป็นสีดำ"
        ],
        [
          "p",
          "ดวงจันทร์แทบไม่มีอากาศ เมื่อไม่มีอะไรกระเจิงแสง ท้องฟ้าจึงดูเป็นสีดำแม้ในเวลากลางวัน และดวงอาทิตย์ดูเหมือนจานกลมที่สว่างจ้าลอยอยู่บนท้องฟ้าสีดำ ภาพถ่ายที่ถ่ายในอวกาศมีท้องฟ้าสีดำก็ด้วยเหตุผลเดียวกัน"
        ],
        [
          "h3",
          "ความเข้าใจผิดที่พบบ่อย"
        ],
        [
          "p",
          "ท้องฟ้าไม่ได้เป็นสีฟ้าเพราะ “อากาศเป็นสีฟ้า” อากาศไม่มีสี เพียงแต่กระเจิงแสงสีน้ำเงินได้มาก การพูดว่า “อากาศสะท้อนแสงสีน้ำเงิน” ก็ไม่ถูกต้องนัก โมเลกุลของอากาศไม่ได้ส่งแสงกลับไปทิศทางเดียวเหมือนกระจก แต่กระเจิงแสงออกไปทุกทิศทาง และท้องฟ้าก็ไม่ได้เป็นสีฟ้าเพราะสะท้อนสีของทะเล ท้องฟ้าเหนือทะเลทรายที่อยู่ห่างไกลจากทะเลก็เป็นสีฟ้าเช่นกัน"
        ],
        [
          "h2",
          "ตัวอย่างในชีวิตประจำวัน"
        ],
        [
          "ul",
          [
            "<strong>ภูเขาที่อยู่ไกล</strong>: ภูเขายิ่งอยู่ไกลยิ่งดูออกฟ้าและพร่ามัว เพราะแสงสีน้ำเงินที่อากาศหนา ๆ ระหว่างเรากับภูเขากระเจิงมา ซ้อนทับเข้ากับภาพของภูเขา",
            "<strong>ดวงอาทิตย์ตอนเที่ยงและตอนเย็น</strong>: ดวงอาทิตย์ตอนเที่ยงส่องแสงสีขาว แต่เมื่อลดต่ำลงใกล้ขอบฟ้าจะดูเป็นสีส้มหรือสีแดง เพราะแสงเดินทางผ่านชั้นอากาศยาวไม่เท่ากัน",
            "<strong>วันที่มีฝุ่นหรือหมอกควันมาก</strong>: ท้องฟ้าไม่เป็นสีฟ้า แต่ดูขาวขุ่นหรือออกเหลือง เพราะอนุภาคฝุ่นซึ่งใหญ่กว่าโมเลกุลของอากาศกระเจิงหลายสีไปพร้อมกัน",
            "<strong>ควันไฟป่า</strong>: เมื่อควันหนาแผ่ปกคลุม ดวงอาทิตย์อาจดูเหมือนจานกลมสีแดงแม้ในตอนเที่ยง เพราะอนุภาคควันกระเจิงหรือกั้นแสงสีน้ำเงินไว้มากกว่า จึงเหลือแสงฝั่งสีแดง",
            "<strong>โลกที่มองจากอวกาศ</strong>: ในภาพถ่ายโลกจากอวกาศ จะเห็นแถบสีฟ้าบาง ๆ อยู่ระหว่างอวกาศสีดำกับโลก แถบนั้นคือชั้นอากาศที่กำลังกระเจิงแสงอาทิตย์"
          ]
        ],
        [
          "h2",
          "ในเกม"
        ],
        [
          "p",
          "กติกาปริศนาใน PRISM เกมปริศนาแสงของ A Driven ไม่ได้คำนวณการกระเจิงของแสง ในเรื่องราวของเกมมีฉากที่แสงกระเจิงในหมอกอยู่บ้าง แต่นั่นเป็นเพียงเรื่องราวเบื้องหลัง ไม่มีผลใด ๆ ต่อแสงบนกระดาน บนกระดาน มีเพียงชิ้นส่วนเท่านั้นที่เปลี่ยนเส้นทางของลำแสงได้"
        ],
        [
          "p",
          "สิ่งเดียวที่หน้านี้กับเกมมีร่วมกันคือแนวคิดที่ว่า “แสงเคลื่อนที่เป็นเส้นตรงเมื่อไม่มีอะไรขวางทาง” เรื่องนี้อยู่ในหน้า<a href=\"/th/learn/straight-light/\">แสงเคลื่อนที่เป็นเส้นตรงและเงา</a> และคุณสามารถลองติดตามเส้นทางของแสงในเกมด้วยตัวเองได้ใน<a href=\"/th/daily/\">ปริศนาแสงประจำวัน</a>"
        ]
      ],
      "check": [
        {
          "q": "ทำไมท้องฟ้าจึงดูเป็นสีฟ้า",
          "a": "เมื่อมองท้องฟ้าส่วนที่อยู่ห่างจากดวงอาทิตย์ แสงที่เข้าตาเราไม่ได้มาจากดวงอาทิตย์โดยตรง แต่เป็นแสงอาทิตย์ที่โมเลกุลของอากาศตรงนั้นกระเจิงออกด้านข้างมาหาเรา โมเลกุลของอากาศกระเจิงแสงสีน้ำเงินได้มากเป็นพิเศษ แสงนั้นจึงมีสีน้ำเงินมาก และท้องฟ้าดูเป็นสีฟ้า"
        },
        {
          "q": "แสงสีม่วงถูกกระเจิงมากกว่าแสงสีน้ำเงินเสียอีก แล้วทำไมท้องฟ้าไม่เป็นสีม่วง",
          "a": "เพราะแสงอาทิตย์มีแสงสีม่วงน้อยกว่าแสงสีน้ำเงิน และตาของเราไวต่อแสงสีม่วงน้อยกว่า นอกจากนี้แสงจากท้องฟ้ายังมีสีอื่นผสมอยู่เล็กน้อย จึงดูเป็นสีฟ้าอ่อน"
        },
        {
          "q": "ทำไมดวงอาทิตย์และท้องฟ้าจึงดูเป็นสีแดงในช่วงพระอาทิตย์ตก",
          "a": "เมื่อดวงอาทิตย์อยู่ต่ำ แสงอาทิตย์ต้องผ่านอากาศเป็นระยะทางยาวกว่ามาก ระหว่างทาง แสงฝั่งสีน้ำเงินส่วนใหญ่ถูกกระเจิงออกไปด้านข้าง และแสงสีส้มและสีแดงซึ่งถูกกระเจิงน้อยกว่าคือสิ่งที่มาถึงตาเรา"
        },
        {
          "q": "ทำไมเมฆเป็นสีขาว ไม่ใช่สีฟ้า",
          "a": "หยดน้ำในเมฆใหญ่กว่าความยาวคลื่นของแสงมาก จึงกระเจิงทุกสีได้ใกล้เคียงกัน แสงที่ถูกกระเจิงมีทุกสีผสมกันอย่างทั่วถึง จึงดูเป็นสีขาว"
        },
        {
          "q": "ทำไมท้องฟ้าบนดวงจันทร์จึงเป็นสีดำในเวลากลางวัน",
          "a": "เพราะดวงจันทร์แทบไม่มีอากาศที่จะกระเจิงแสง เมื่อไม่มีแสงที่ถูกกระเจิงเข้ามาในตา ท้องฟ้าส่วนที่ไม่ใช่ดวงอาทิตย์จึงดูเป็นสีดำ แม้ดวงอาทิตย์จะขึ้นแล้ว"
        }
      ],
      "differs": [
        "บนกระดานของเกมไม่มีโมเลกุลของอากาศหรืออนุภาคที่จะกระเจิงแสง ลำแสงที่ผ่านช่องว่างจะเป็นเส้นเดียวต่อไปโดยไม่รั่วออกด้านข้างเลย",
        "ขณะที่ลำแสงผ่านเฉพาะช่องว่าง สีของมันจะไม่เปลี่ยนไม่ว่าจะไปไกลแค่ไหน มีเพียงชิ้นส่วนอย่างฟิลเตอร์และปริซึมเท่านั้นที่เปลี่ยนสีได้",
        "ในเกม ส่วนประกอบสีน้ำเงินของลำแสงมีแค่ติดหรือดับ ไม่เคยเหลืออยู่ครึ่งเดียว ในความเป็นจริง ยิ่งความยาวคลื่นสั้นลง การกระเจิงก็ยิ่งแรงขึ้นอย่างราบรื่น และขณะที่แสงผ่านอากาศ แสงสีน้ำเงินจะค่อย ๆ ลดลงทีละน้อย สีจึงค่อย ๆ เปลี่ยนไปเป็นสีของฟ้ายามพระอาทิตย์ตก",
        "เกมวาดลำแสงเป็นเส้นบนหน้าจอให้เห็น ในความเป็นจริง เราจะมองเห็นลำแสงจากด้านข้างได้ก็ต่อเมื่อมีบางอย่าง เช่น ฝุ่นหรือหยดน้ำ กระเจิงแสงบางส่วนมาทางตาของเราเท่านั้น"
      ]
    },
    'es': {
      "title": "Difusión de la luz",
      "seoTitle": "¿Por qué el cielo es azul? La difusión de la luz | PRISM",
      "subtitle": "Experimento con agua lechosa y una linterna · ampliación",
      "desc": "¿Por qué el cielo es azul, los atardeceres rojos y las nubes blancas? Haz pasar la luz de una linterna por agua con unas gotas de leche para ver la difusión con tus propios ojos, y descubre por qué la luz azul se difunde mucho más que la roja.",
      "definition": "La difusión de la luz es el proceso por el que la luz, al encontrarse con moléculas del aire o con partículas pequeñas como el polvo o las gotitas de agua, se desvía de su camino original y se reparte en muchas direcciones. El cielo se ve azul porque las moléculas del aire difunden mucho más la luz azul, de longitud de onda corta, que la luz roja, de longitud de onda larga, y esa luz azul repartida por todo el cielo llega a nuestros ojos.",
      "level": "De los últimos cursos de primaria a los primeros de secundaria",
      "minutes": "20 minutos",
      "materials": "Un recipiente transparente de paredes planas y rectas (una caja cuadrada de plástico transparente o un frasco de vidrio, mejor de unos 15 cm de alto), agua, un poco de leche, una cuchara para remover, una linterna de luz blanca (sirve la del móvil), una hoja de papel blanco, una toalla y una habitación que se pueda oscurecer.",
      "curriculum": "No encontramos en el currículo de Corea un estándar dedicado solo a la difusión de la luz, así que tómalo como actividad de ampliación. Encaja bien después de estudiar la luz y el color, sobre todo el color de los objetos y la dispersión de la luz.",
      "body": [
        [
          "h2",
          "Un pequeño experimento"
        ],
        [
          "p",
          "Vas a comparar agua limpia con agua ligeramente lechosa haciendo pasar por cada una la luz de una linterna. Extiende una toalla sobre la mesa, coloca encima el papel blanco y pon de pie el recipiente transparente sobre el papel. Ilumina hacia abajo por la boca abierta del recipiente, de modo que la luz atraviese el agua de arriba abajo y llegue al papel blanco que hay debajo."
        ],
        [
          "ol",
          [
            "Llena el recipiente de agua. Apaga la luz de la habitación e ilumina el recipiente desde arriba con la linterna. Anota cómo se ve de lado el haz dentro del agua y de qué color es la luz sobre el papel blanco de abajo.",
            "Añade dos o tres gotas de leche y remueve suavemente con la cuchara. Solo quieres que el agua se vea muy ligeramente turbia.",
            "Vuelve a iluminar y mira el recipiente de lado. ¿Ves el camino de la luz? ¿De qué color es? Compara la parte de arriba, cerca de la linterna, con la de abajo, más lejos.",
            "Compara el color de la luz sobre el papel bajo el recipiente con lo que viste en el paso 1.",
            "Añade leche de pocas gotas en pocas gotas y repite cada vez los pasos 3 y 4."
          ]
        ],
        [
          "p",
          "Normalmente verás esto. En el agua limpia el haz casi no se ve de lado, y la luz blanca llega al papel sin cambiar. Con un poco de leche, el haz empieza a verse de lado con un tono azulado tenue, y la luz sobre el papel se vuelve amarillenta. Cuanta más leche añades, más anaranjada y débil se vuelve la luz sobre el papel, y dentro del recipiente la luz se ve más amarilla abajo, lejos de la linterna."
        ],
        [
          "p",
          "El tono azul que se ve de lado es muy tenue y puede costar notarlo. Depende de cuánta leche uses y del color de tu linterna, así que empieza con muy poca y añade más despacio. Con demasiada leche, toda el agua se ve simplemente blanca. Esa diferencia también se explica más abajo."
        ],
        [
          "note",
          "<strong>Seguridad</strong>: no mires fijamente la linterna ni apuntes con ella a los ojos de nadie. Nunca mires directamente al sol, ni siquiera al atardecer. Si usas la linterna del móvil, sujeta el móvil un poco por encima del recipiente para que no toque el agua ni caiga dentro, y seca enseguida con la toalla lo que se derrame. Maneja con cuidado los recipientes de vidrio. No bebas el agua con leche; tírala al terminar."
        ],
        [
          "h2",
          "Qué ha pasado"
        ],
        [
          "p",
          "Cuando la luz que viaja por el agua o el aire se encuentra con partículas muy pequeñas, una parte deja su dirección original y se reparte hacia todos lados. Esto se llama <strong>difusión</strong>. La luz difundida no se gasta; solo cambia de dirección. Por eso es distinta de la absorción, en la que la luz desaparece dentro de un material, y distinta de la reflexión en un espejo liso, que devuelve la luz en una dirección determinada (<a href=\"/es/learn/reflection/\">reflexión de la luz</a>)."
        ],
        [
          "p",
          "El agua limpia casi no tiene partículas que difundan la luz, así que la luz la atraviesa en línea recta sin escaparse hacia los lados. Por eso no ves el haz de lado. La leche está llena de partículas diminutas, como gotitas de grasa y grumos de proteína, que difunden la luz hacia los lados y hacia tus ojos. La luz azul se difunde más que los demás colores, así que de lado se ve azulada, mientras que la luz que logra pasar en línea recta ha perdido parte de su azul y queda amarilla o anaranjada."
        ],
        [
          "h3",
          "Por qué la luz azul se difunde más"
        ],
        [
          "p",
          "Las moléculas de nitrógeno y oxígeno que forman el aire son más de mil veces más pequeñas que la longitud de onda de la luz. Las partículas mucho más pequeñas que la longitud de onda difunden con mucha más fuerza las longitudes de onda cortas. La cantidad de difusión es inversamente proporcional a la cuarta potencia de la longitud de onda: si la longitud de onda se reduce a la mitad, la luz se difunde 2 × 2 × 2 × 2 = 16 veces más. Esto se llama <strong>difusión de Rayleigh</strong>, por el científico británico lord Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-es.svg",
            "alt": "Figura: barras que comparan con qué intensidad las moléculas del aire difunden la luz de cada color (longitud de onda). Tomando como 1 la luz roja de 700 nm, la de 650 nm vale cerca de 1,3, la de 600 nm cerca de 1,9, la de 550 nm cerca de 2,6, la de 500 nm cerca de 3,8, la luz azul de 450 nm cerca de 5,9 y la luz violeta de 400 nm cerca de 9,4. Cuanto más corta es la longitud de onda, más se difunde la luz. Los valores salen de la regla de que la intensidad de la difusión es inversamente proporcional a la cuarta potencia de la longitud de onda.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Como muestra el gráfico, la luz azul de unos 450 nm se difunde unas 5,9 veces más que la luz roja de unos 700 nm. La luz del sol es luz blanca formada por muchos colores (<a href=\"/es/learn/dispersion/\">dispersión de la luz</a>), y al atravesar el aire, el extremo azul de esa mezcla es la parte que más se reparte hacia los lados."
        ],
        [
          "h3",
          "Por qué el cielo es azul"
        ],
        [
          "p",
          "Cuando miras cualquier parte del cielo lejos del sol, la luz que llega a tus ojos es luz del sol que las moléculas del aire de todo el cielo han difundido hacia ti. Esa luz difundida es muy rica en azul, así que todo el cielo se ve azul. Si el aire no difundiera la luz, el sol brillaría, pero el resto del cielo estaría oscuro, incluso de día."
        ],
        [
          "h3",
          "El violeta se difunde aún más, ¿por qué el cielo no es violeta?"
        ],
        [
          "p",
          "En el gráfico, la luz violeta se difunde todavía más que la azul. Aun así, el cielo no se ve violeta, por varias razones. Primero, la luz del sol contiene menos violeta que azul. Segundo, nuestros ojos son menos sensibles al violeta (<a href=\"/es/learn/color-vision/\">cómo ve el ojo los colores</a>). Tercero, la luz del cielo no es solo violeta y azul, sino que lleva mezclado un poco de verde, amarillo y rojo, así que a nuestros ojos se ve de un azul celeste claro."
        ],
        [
          "h3",
          "Por qué los atardeceres son rojos"
        ],
        [
          "p",
          "Por la mañana y por la tarde, cuando el sol está cerca del horizonte, su luz nos llega por un camino largo e inclinado a través del aire. Ese camino es mucho más largo que cuando el sol está alto, hasta varias decenas de veces más largo cuando el sol está justo sobre el horizonte. Por el camino, casi todo el extremo azul de la luz se difunde hacia los lados, y lo que queda es sobre todo la luz naranja y roja, que se difunde menos. Por eso el sol poniente, y las nubes que ilumina, se ven rojos. Es lo mismo que viste en el experimento, cuando la luz sobre el papel bajo el recipiente se volvía más anaranjada a medida que añadías leche. Cuantas más partículas que difunden encuentra la luz en su camino, más azul pierde."
        ],
        [
          "h3",
          "Por qué las nubes son blancas"
        ],
        [
          "p",
          "Las gotitas de agua de las nubes son mucho más grandes que las moléculas del aire, decenas de veces más grandes que la longitud de onda de la luz. Partículas tan grandes no eligen un color; difunden todos los colores más o menos por igual. La luz difundida sigue teniendo todos los colores en una mezcla equilibrada, así que las nubes se ven blancas. Cuando una nube es muy gruesa, la luz se difunde muchas veces dentro de ella y gran parte vuelve hacia arriba en lugar de bajar, así que la parte de abajo de la nube se ve gris. Cuando en el experimento añadiste demasiada leche y el agua se veía blanca, la luz se difundía una y otra vez en muchas partículas y los colores se mezclaban por igual de la misma manera."
        ],
        [
          "h3",
          "En la Luna el cielo es negro"
        ],
        [
          "p",
          "La Luna casi no tiene aire. Sin nada que difunda la luz, el cielo se ve negro incluso de día, y el sol parece un disco deslumbrante en un cielo negro. Las fotos tomadas en el espacio muestran un cielo negro por la misma razón."
        ],
        [
          "h3",
          "Confusiones frecuentes"
        ],
        [
          "p",
          "El cielo no es azul porque el aire sea azul. El aire no tiene color; solo difunde mucha luz azul. Decir que el aire refleja la luz azul tampoco es del todo correcto: las moléculas del aire no devuelven la luz en una sola dirección como un espejo, sino que la reparten hacia todos lados. Y el cielo no es azul porque refleje el mar. El cielo sobre un desierto, lejos de cualquier mar, también es azul."
        ],
        [
          "h2",
          "Dónde lo ves"
        ],
        [
          "ul",
          [
            "<strong>Montañas lejanas</strong>: cuanto más lejos está una montaña, más azulada y borrosa se ve, porque a lo que ves se suma la luz azul difundida por todo el aire que hay entre tú y la montaña.",
            "<strong>El sol al mediodía y al atardecer</strong>: el sol del mediodía brilla blanco, pero cuando baja cerca del horizonte se ve naranja o rojo, porque su luz atraviesa una cantidad distinta de aire.",
            "<strong>Días con mucho polvo o calima</strong>: el cielo se ve blanco lechoso o amarillento en lugar de azul, porque las partículas de polvo, más grandes que las moléculas del aire, difunden muchos colores a la vez.",
            "<strong>Humo de incendios forestales</strong>: cuando se extiende un humo espeso, el sol puede verse como un disco rojo incluso al mediodía. Las partículas de humo difunden o bloquean más la luz azul, y queda el extremo rojo.",
            "<strong>La Tierra desde el espacio</strong>: en las fotos de la Tierra tomadas desde el espacio, una fina franja azul separa el negro del espacio del planeta. Esa franja es la capa de aire que difunde la luz del sol."
          ]
        ],
        [
          "h2",
          "En el juego"
        ],
        [
          "p",
          "Las reglas de los puzles de PRISM, el puzle de luz de A Driven, no calculan la difusión. La historia del juego sí menciona la luz que se difunde en la niebla, pero es solo el decorado de fondo y no influye en la luz del tablero. En el tablero, solo las piezas cambian el camino de un rayo."
        ],
        [
          "p",
          "Lo único que esta página comparte con el juego es la idea de que la luz va en línea recta cuando nada se lo impide. Esa idea se trata en <a href=\"/es/learn/straight-light/\">propagación rectilínea de la luz y sombras</a>, y puedes seguir tú mismo el camino de la luz en el juego en <a href=\"/es/daily/\">el puzle de luz del día</a>."
        ]
      ],
      "check": [
        {
          "q": "¿Por qué el cielo se ve azul?",
          "a": "Cuando miras el cielo lejos del sol, la luz que llega a tus ojos no viene directamente del sol. Es luz del sol que las moléculas del aire de esa zona han difundido hacia los lados, hacia ti. Las moléculas del aire difunden con especial fuerza la luz azul, así que esa luz es rica en azul y el cielo se ve azul."
        },
        {
          "q": "La luz violeta se difunde aún más que la azul, ¿por qué el cielo no es violeta?",
          "a": "La luz del sol contiene menos violeta que azul, y nuestros ojos son menos sensibles al violeta. Además, la luz del cielo lleva mezclado un poco de los demás colores, así que se ve de un azul celeste claro."
        },
        {
          "q": "¿Por qué el sol y el cielo se ven rojos al atardecer?",
          "a": "Cuando el sol está bajo, su luz atraviesa un tramo de aire mucho más largo. Por el camino, la mayor parte del extremo azul se difunde hacia los lados, y lo que llega a nuestros ojos es la luz naranja y roja, que se difunde menos."
        },
        {
          "q": "¿Por qué las nubes son blancas y no azules?",
          "a": "Las gotitas de las nubes son mucho más grandes que la longitud de onda de la luz, así que difunden todos los colores más o menos por igual. La luz difundida tiene todos los colores mezclados de forma equilibrada, así que se ve blanca."
        },
        {
          "q": "¿Por qué en la Luna el cielo es negro de día?",
          "a": "La Luna casi no tiene aire que difunda la luz. Como no llega luz difundida a tus ojos, el cielo lejos del sol se ve negro aunque el sol esté arriba."
        }
      ],
      "differs": [
        "En el tablero del juego no hay moléculas de aire ni partículas que difundan la luz. Un rayo que cruza casillas vacías sigue siendo una sola línea y no se escapa nada hacia los lados.",
        "Mientras un rayo cruza solo casillas vacías, su color no cambia por lejos que llegue; solo lo cambian piezas como los filtros y los prismas.",
        "En el juego, la parte azul de un rayo simplemente está o no está; nunca está a medias. En la realidad, la difusión se hace cada vez más fuerte de forma continua a medida que la longitud de onda se acorta, y la luz azul se va apagando poco a poco al atravesar el aire, así que el color cambia gradualmente hacia los colores del atardecer.",
        "El juego dibuja sus rayos como líneas en la pantalla. En la realidad, solo puedes ver un haz de lado cuando algo, como el polvo o las gotitas de agua, difunde parte de su luz hacia tus ojos."
      ]
    },
    'fr': {
      "title": "Diffusion de la lumière",
      "seoTitle": "Pourquoi le ciel est-il bleu ? Diffusion de la lumière | PRISM",
      "subtitle": "Expérience de l’eau laiteuse et de la lampe de poche · approfondissement",
      "desc": "Pourquoi le ciel est-il bleu, les couchers de soleil rouges et les nuages blancs ? Faites passer la lumière d’une lampe de poche dans de l’eau avec quelques gouttes de lait pour observer vous-même la diffusion, et découvrez pourquoi la lumière bleue est bien plus diffusée que la lumière rouge.",
      "definition": "La diffusion de la lumière est le phénomène par lequel la lumière, en rencontrant les molécules de l’air ou de petites particules comme la poussière ou des gouttelettes d’eau, est déviée de son trajet d’origine et renvoyée dans de nombreuses directions. Le ciel paraît bleu parce que les molécules de l’air diffusent beaucoup plus la lumière bleue, de courte longueur d’onde, que la lumière rouge, de grande longueur d’onde : cette lumière bleue diffusée dans tout le ciel arrive jusqu’à nos yeux.",
      "level": "De la fin de l’école primaire au début du collège",
      "minutes": "20 minutes",
      "materials": "Un récipient transparent aux parois planes et droites (une boîte carrée en plastique transparent ou un bocal en verre, idéalement d’environ 15 cm de haut), de l’eau, un peu de lait, une cuillère pour mélanger, une lampe de poche à lumière blanche (celle d’un téléphone convient), une feuille de papier blanc, une serviette et une pièce que l’on peut plonger dans le noir.",
      "curriculum": "Nous n’avons pas trouvé dans le programme de la Corée d’attendu consacré uniquement à la diffusion de la lumière : lisez cette page comme une activité d’approfondissement. Elle prolonge bien l’étude de la lumière et des couleurs, en particulier la couleur des objets et la dispersion de la lumière.",
      "body": [
        [
          "h2",
          "Une petite expérience"
        ],
        [
          "p",
          "Vous allez comparer de l’eau claire et de l’eau légèrement laiteuse en faisant passer à travers chacune la lumière d’une lampe de poche. Étalez une serviette sur une table, posez dessus la feuille blanche et placez le récipient transparent debout sur la feuille. Éclairez vers le bas par l’ouverture du récipient, pour que la lumière traverse l’eau de haut en bas et arrive sur la feuille blanche sous le récipient."
        ],
        [
          "ol",
          [
            "Remplissez le récipient d’eau. Éteignez la lumière de la pièce et éclairez le récipient par le haut avec la lampe. Notez à quoi ressemble, vu de côté, le faisceau dans l’eau, et la couleur de la lumière sur la feuille blanche en dessous.",
            "Ajoutez deux ou trois gouttes de lait et mélangez doucement avec la cuillère. L’eau doit seulement paraître très légèrement trouble.",
            "Éclairez de nouveau et regardez le récipient de côté. Voyez-vous le trajet de la lumière ? De quelle couleur est-il ? Comparez le haut, près de la lampe, et le bas, plus loin.",
            "Comparez la couleur de la lumière sur la feuille sous le récipient avec ce que vous avez vu à l’étape 1.",
            "Ajoutez du lait quelques gouttes à la fois, en refaisant chaque fois les étapes 3 et 4."
          ]
        ],
        [
          "p",
          "En général, voici ce que l’on observe. Dans l’eau claire, le faisceau est presque invisible de côté, et la lumière blanche arrive sur la feuille sans changer. Avec un peu de lait, le faisceau commence à se voir de côté avec une légère teinte bleutée, et la lumière sur la feuille devient jaunâtre. Plus on ajoute de lait, plus la lumière sur la feuille devient orangée et faible, et dans le récipient la lumière paraît plus jaune vers le bas, loin de la lampe."
        ],
        [
          "p",
          "La teinte bleue vue de côté est très faible et peut être difficile à remarquer. Elle dépend de la quantité de lait et de la couleur de votre lampe : commencez donc avec très peu et ajoutez-en lentement. Avec trop de lait, toute l’eau paraît simplement blanche. Cette différence est aussi expliquée plus bas."
        ],
        [
          "note",
          "<strong>Sécurité</strong> : ne fixez pas la lampe de poche et ne l’orientez vers les yeux de personne. Ne regardez jamais le soleil en face, même au coucher du soleil. Si vous utilisez la lampe d’un téléphone, tenez le téléphone un peu au-dessus du récipient pour qu’il ne touche pas l’eau et ne tombe pas dedans, et essuyez tout de suite ce qui a coulé avec la serviette. Manipulez un récipient en verre avec précaution. Ne buvez pas l’eau laiteuse ; jetez-la à la fin."
        ],
        [
          "h2",
          "Ce qui s’est passé"
        ],
        [
          "p",
          "Quand la lumière qui traverse l’eau ou l’air rencontre de toutes petites particules, une partie quitte sa direction d’origine et part dans tous les sens. On appelle cela la <strong>diffusion</strong>. La lumière diffusée n’est pas consommée ; seule sa direction change. C’est ce qui la distingue de l’absorption, où la lumière disparaît dans un matériau, et de la réflexion sur un miroir lisse, qui renvoie la lumière dans une direction précise (<a href=\"/fr/learn/reflection/\">réflexion de la lumière</a>)."
        ],
        [
          "p",
          "L’eau claire ne contient presque pas de particules qui diffusent la lumière : la lumière la traverse donc en ligne droite sans s’échapper sur les côtés. C’est pourquoi on ne voit pas le faisceau de côté. Le lait est plein de particules minuscules, comme des gouttelettes de matière grasse et des amas de protéines, qui diffusent la lumière sur les côtés jusqu’à vos yeux. La lumière bleue est plus diffusée que les autres couleurs, donc la vue de côté paraît bleutée, tandis que la lumière qui passe tout droit a perdu une partie de son bleu et reste jaune ou orangée."
        ],
        [
          "h3",
          "Pourquoi la lumière bleue est plus diffusée"
        ],
        [
          "p",
          "Les molécules d’azote et d’oxygène qui composent l’air sont plus de mille fois plus petites que la longueur d’onde de la lumière. Les particules beaucoup plus petites que la longueur d’onde diffusent bien plus fortement les courtes longueurs d’onde. La quantité de diffusion est inversement proportionnelle à la puissance quatre de la longueur d’onde : si la longueur d’onde est divisée par deux, la lumière est diffusée 2 × 2 × 2 × 2 = 16 fois plus. C’est ce qu’on appelle la <strong>diffusion Rayleigh</strong>, du nom du savant britannique lord Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-fr.svg",
            "alt": "Figure : barres comparant avec quelle intensité les molécules de l’air diffusent la lumière de chaque couleur (longueur d’onde). En prenant la lumière rouge de 700 nm comme 1, 650 nm vaut environ 1,3, 600 nm environ 1,9, 550 nm environ 2,6, 500 nm environ 3,8, la lumière bleue de 450 nm environ 5,9 et la lumière violette de 400 nm environ 9,4. Plus la longueur d’onde est courte, plus la lumière est diffusée. Ces valeurs viennent de la règle selon laquelle l’intensité de la diffusion est inversement proportionnelle à la puissance quatre de la longueur d’onde.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Comme le montre le graphique, la lumière bleue d’environ 450 nm est diffusée environ 5,9 fois plus que la lumière rouge d’environ 700 nm. La lumière du soleil est une lumière blanche faite de nombreuses couleurs (<a href=\"/fr/learn/dispersion/\">dispersion de la lumière</a>), et quand elle traverse l’air, c’est l’extrémité bleue de ce mélange qui part le plus sur les côtés."
        ],
        [
          "h3",
          "Pourquoi le ciel est bleu"
        ],
        [
          "p",
          "Quand vous regardez une partie du ciel loin du soleil, la lumière qui arrive à vos yeux est de la lumière du soleil que les molécules de l’air, partout dans le ciel, ont diffusée vers vous. Cette lumière diffusée est très riche en bleu, donc tout le ciel paraît bleu. Si l’air ne diffusait pas la lumière, le soleil serait brillant mais le reste du ciel serait sombre, même en plein jour."
        ],
        [
          "h3",
          "Le violet est encore plus diffusé : pourquoi le ciel n’est-il pas violet ?"
        ],
        [
          "p",
          "Sur le graphique, la lumière violette est encore plus diffusée que la bleue. Pourtant, le ciel ne paraît pas violet, pour plusieurs raisons. D’abord, la lumière du soleil contient moins de violet que de bleu. Ensuite, nos yeux sont moins sensibles au violet (<a href=\"/fr/learn/color-vision/\">comment l’œil voit les couleurs</a>). Enfin, la lumière du ciel n’est pas seulement violette et bleue : elle contient aussi un peu de vert, de jaune et de rouge, si bien qu’à nos yeux elle paraît bleu ciel pâle."
        ],
        [
          "h3",
          "Pourquoi les couchers de soleil sont rouges"
        ],
        [
          "p",
          "Le matin et le soir, quand le soleil est près de l’horizon, sa lumière nous parvient par un long trajet oblique à travers l’air. Ce trajet est bien plus long que lorsque le soleil est haut, jusqu’à plusieurs dizaines de fois plus long quand le soleil est juste sur l’horizon. En chemin, presque toute l’extrémité bleue de la lumière est diffusée sur les côtés, et il reste surtout la lumière orange et rouge, moins diffusée. C’est pourquoi le soleil couchant, et les nuages qu’il éclaire, paraissent rouges. C’est la même chose que dans l’expérience, où la lumière sur la feuille sous le récipient devenait plus orangée à mesure que vous ajoutiez du lait. Plus la lumière rencontre de particules qui la diffusent en chemin, plus elle perd de bleu."
        ],
        [
          "h3",
          "Pourquoi les nuages sont blancs"
        ],
        [
          "p",
          "Les gouttelettes d’eau des nuages sont bien plus grosses que les molécules de l’air, des dizaines de fois plus grosses que la longueur d’onde de la lumière. Des particules aussi grosses ne choisissent pas une couleur : elles diffusent toutes les couleurs à peu près autant. La lumière diffusée contient toujours toutes les couleurs dans un mélange équilibré, donc les nuages paraissent blancs. Quand un nuage est très épais, la lumière est diffusée de nombreuses fois à l’intérieur et une grande partie repart vers le haut au lieu de descendre, si bien que le dessous du nuage paraît gris. Quand vous avez mis trop de lait dans l’expérience et que l’eau paraissait blanche, la lumière était diffusée encore et encore par de nombreuses particules, ce qui mélangeait les couleurs de façon égale, de la même manière."
        ],
        [
          "h3",
          "Sur la Lune, le ciel est noir"
        ],
        [
          "p",
          "La Lune n’a presque pas d’air. Comme rien ne diffuse la lumière, le ciel paraît noir même en plein jour, et le soleil ressemble à un disque éblouissant dans un ciel noir. Les photos prises dans l’espace montrent un ciel noir pour la même raison."
        ],
        [
          "h3",
          "Confusions fréquentes"
        ],
        [
          "p",
          "Le ciel n’est pas bleu parce que l’air est bleu. L’air n’a pas de couleur ; il diffuse simplement beaucoup de lumière bleue. Dire que l’air réfléchit la lumière bleue n’est pas tout à fait juste non plus : les molécules de l’air ne renvoient pas la lumière dans une seule direction comme un miroir, elles la répartissent dans tous les sens. Et le ciel n’est pas bleu parce qu’il reflète la mer. Le ciel au-dessus d’un désert, loin de toute mer, est bleu lui aussi."
        ],
        [
          "h2",
          "Où on le voit"
        ],
        [
          "ul",
          [
            "<strong>Les montagnes lointaines</strong> : plus une montagne est loin, plus elle paraît bleutée et pâle, car la lumière bleue diffusée par tout l’air entre vous et la montagne s’ajoute à ce que vous voyez.",
            "<strong>Le soleil à midi et le soir</strong> : à midi le soleil brille d’une lumière blanche, mais quand il descend près de l’horizon il paraît orange ou rouge, car sa lumière traverse une épaisseur d’air différente.",
            "<strong>Les jours de poussière ou de brume sèche</strong> : le ciel paraît blanc laiteux ou jaunâtre au lieu d’être bleu, car les particules de poussière, plus grosses que les molécules de l’air, diffusent ensemble de nombreuses couleurs.",
            "<strong>La fumée des feux de forêt</strong> : quand une épaisse fumée s’étend, le soleil peut ressembler à un disque rouge même à midi. Les particules de fumée diffusent ou arrêtent davantage la lumière bleue, et il reste l’extrémité rouge.",
            "<strong>La Terre vue de l’espace</strong> : sur les photos de la Terre prises depuis l’espace, une fine bande bleue se trouve entre le noir de l’espace et la planète. Cette bande, c’est la couche d’air qui diffuse la lumière du soleil."
          ]
        ],
        [
          "h2",
          "Dans le jeu"
        ],
        [
          "p",
          "Les règles des puzzles de PRISM, le puzzle de lumière d’A Driven, ne calculent pas la diffusion. L’histoire du jeu parle bien de lumière diffusée dans le brouillard, mais ce n’est qu’un décor : cela n’a aucun effet sur la lumière du plateau. Sur le plateau, seules les pièces changent le trajet d’un faisceau."
        ],
        [
          "p",
          "Le seul point commun entre cette page et le jeu est l’idée que la lumière va en ligne droite quand rien ne la gêne. Cette idée est traitée dans <a href=\"/fr/learn/straight-light/\">propagation rectiligne de la lumière et ombres</a>, et vous pouvez suivre vous-même le trajet de la lumière dans le jeu avec <a href=\"/fr/daily/\">le puzzle de lumière du jour</a>."
        ]
      ],
      "check": [
        {
          "q": "Pourquoi le ciel paraît-il bleu ?",
          "a": "Quand vous regardez le ciel loin du soleil, la lumière qui arrive à vos yeux ne vient pas directement du soleil. C’est de la lumière du soleil que les molécules de l’air, à cet endroit, ont diffusée sur le côté vers vous. Les molécules de l’air diffusent particulièrement fort la lumière bleue, donc cette lumière est riche en bleu et le ciel paraît bleu."
        },
        {
          "q": "La lumière violette est encore plus diffusée que la bleue : pourquoi le ciel n’est-il pas violet ?",
          "a": "La lumière du soleil contient moins de violet que de bleu, et nos yeux sont moins sensibles au violet. La lumière du ciel contient aussi un peu des autres couleurs, donc elle paraît bleu ciel pâle."
        },
        {
          "q": "Pourquoi le soleil et le ciel paraissent-ils rouges au coucher du soleil ?",
          "a": "Quand le soleil est bas, sa lumière traverse une épaisseur d’air bien plus grande. En chemin, la plus grande partie de l’extrémité bleue est diffusée sur les côtés, et c’est la lumière orange et rouge, moins diffusée, qui arrive à nos yeux."
        },
        {
          "q": "Pourquoi les nuages sont-ils blancs et non bleus ?",
          "a": "Les gouttelettes des nuages sont bien plus grosses que la longueur d’onde de la lumière, donc elles diffusent toutes les couleurs à peu près autant. La lumière diffusée contient toutes les couleurs mélangées de façon égale, donc elle paraît blanche."
        },
        {
          "q": "Pourquoi le ciel est-il noir en plein jour sur la Lune ?",
          "a": "La Lune n’a presque pas d’air pour diffuser la lumière. Comme aucune lumière diffusée n’arrive à vos yeux, le ciel loin du soleil paraît noir même quand le soleil est levé."
        }
      ],
      "differs": [
        "Le plateau du jeu n’a ni molécules d’air ni particules pour diffuser la lumière. Un faisceau qui traverse des cases vides reste une seule ligne et ne s’échappe pas du tout sur les côtés.",
        "Tant qu’un faisceau ne traverse que des cases vides, sa couleur ne change jamais, aussi loin qu’il aille ; seules des pièces comme les filtres et les prismes la changent.",
        "Dans le jeu, la partie bleue d’un faisceau est simplement présente ou absente ; elle n’est jamais à moitié là. Dans la réalité, la diffusion devient progressivement plus forte à mesure que la longueur d’onde raccourcit, et la lumière bleue s’affaiblit peu à peu quand la lumière traverse l’air, si bien que la couleur glisse progressivement vers les couleurs du coucher de soleil.",
        "Le jeu dessine ses faisceaux comme des lignes à l’écran. Dans la réalité, on ne voit un faisceau de côté que si quelque chose, comme de la poussière ou des gouttelettes d’eau, diffuse une partie de sa lumière vers nos yeux."
      ]
    },
    'it': {
      "title": "Diffusione della luce",
      "seoTitle": "Perché il cielo è blu? La diffusione della luce | PRISM",
      "subtitle": "Esperimento con acqua e latte e una torcia · approfondimento",
      "desc": "Perché il cielo è blu, i tramonti sono rossi e le nuvole sono bianche? Fai passare la luce di una torcia nell’acqua con qualche goccia di latte per vedere con i tuoi occhi la diffusione, e scopri perché la luce blu viene diffusa molto più della luce rossa.",
      "definition": "La diffusione della luce è il fenomeno per cui la luce, incontrando le molecole dell’aria o piccole particelle come la polvere o le goccioline d’acqua, viene deviata dal suo percorso originale e mandata in molte direzioni. Il cielo appare blu perché le molecole dell’aria diffondono molto di più la luce blu, di lunghezza d’onda corta, che la luce rossa, di lunghezza d’onda lunga, e questa luce blu diffusa in tutto il cielo arriva ai nostri occhi.",
      "level": "Dalle classi alte della scuola primaria alla secondaria di primo grado",
      "minutes": "20 minuti",
      "materials": "Un contenitore trasparente con pareti piatte e dritte (una scatola quadrata di plastica trasparente o un barattolo di vetro, meglio se alto circa 15 cm), acqua, un po’ di latte, un cucchiaio per mescolare, una torcia a luce bianca (va bene quella del telefono), un foglio di carta bianca, un asciugamano e una stanza che si possa oscurare.",
      "curriculum": "Nel programma della Corea non abbiamo trovato un obiettivo dedicato solo alla diffusione della luce, quindi usa questa pagina come attività di approfondimento. Si collega bene allo studio della luce e dei colori, in particolare il colore degli oggetti e la dispersione della luce.",
      "body": [
        [
          "h2",
          "Un piccolo esperimento"
        ],
        [
          "p",
          "Confronterai acqua limpida e acqua leggermente lattiginosa facendo passare in ciascuna la luce di una torcia. Stendi un asciugamano sul tavolo, appoggiaci sopra il foglio bianco e metti in piedi il contenitore trasparente sul foglio. Punta la torcia verso il basso dall’apertura in alto, così che la luce attraversi l’acqua dall’alto verso il basso e arrivi sul foglio bianco sotto il contenitore."
        ],
        [
          "ol",
          [
            "Riempi d’acqua il contenitore. Spegni la luce della stanza e illumina il contenitore dall’alto con la torcia. Annota com’è il fascio dentro l’acqua visto di lato, e il colore della luce sul foglio bianco sotto.",
            "Aggiungi due o tre gocce di latte e mescola piano con il cucchiaio. L’acqua deve apparire solo leggermente torbida.",
            "Illumina di nuovo e guarda il contenitore di lato. Riesci a vedere il percorso della luce? Di che colore è? Confronta la parte in alto, vicino alla torcia, con quella in basso, più lontana.",
            "Confronta il colore della luce sul foglio sotto il contenitore con quello che hai visto al punto 1.",
            "Aggiungi latte poche gocce alla volta, ripetendo ogni volta i punti 3 e 4."
          ]
        ],
        [
          "p",
          "Di solito si vede questo. Nell’acqua limpida il fascio di lato si vede appena, e la luce bianca arriva sul foglio senza cambiare. Con un po’ di latte, il fascio comincia a vedersi di lato con una debole sfumatura azzurrina, e la luce sul foglio diventa giallastra. Più latte aggiungi, più la luce sul foglio diventa arancione e debole, e dentro il contenitore la luce appare più gialla in basso, lontano dalla torcia."
        ],
        [
          "p",
          "La sfumatura blu vista di lato è molto debole e può essere difficile da notare. Dipende da quanto latte usi e dal colore della tua torcia, quindi comincia con pochissimo e aggiungine piano piano. Con troppo latte, tutta l’acqua appare semplicemente bianca. Anche questa differenza è spiegata più sotto."
        ],
        [
          "note",
          "<strong>Sicurezza</strong>: non fissare la torcia e non puntarla negli occhi di nessuno. Non guardare mai direttamente il sole, nemmeno al tramonto. Se usi la torcia del telefono, tieni il telefono un po’ sopra il contenitore così che non tocchi l’acqua e non ci cada dentro, e asciuga subito con l’asciugamano quello che si rovescia. Maneggia con cura un contenitore di vetro. Non bere l’acqua con il latte; buttala via alla fine."
        ],
        [
          "h2",
          "Che cosa è successo"
        ],
        [
          "p",
          "Quando la luce che viaggia nell’acqua o nell’aria incontra particelle piccolissime, una parte lascia la sua direzione originale e si sparge in tutte le direzioni. Questo si chiama <strong>diffusione</strong>. La luce diffusa non si consuma; cambia solo direzione. Per questo è diversa dall’assorbimento, in cui la luce scompare dentro un materiale, e diversa dalla riflessione di uno specchio liscio, che rimanda la luce in una direzione precisa (<a href=\"/it/learn/reflection/\">riflessione della luce</a>)."
        ],
        [
          "p",
          "L’acqua limpida non ha quasi particelle che diffondano la luce, così la luce la attraversa in linea retta senza sfuggire di lato. Ecco perché non vedi il fascio di lato. Il latte è pieno di particelle minuscole, come goccioline di grasso e grumi di proteine, che diffondono la luce di lato fino ai tuoi occhi. La luce blu viene diffusa più degli altri colori, quindi di lato si vede azzurrina, mentre la luce che riesce a passare dritta ha perso un po’ del suo blu e resta gialla o arancione."
        ],
        [
          "h3",
          "Perché la luce blu viene diffusa di più"
        ],
        [
          "p",
          "Le molecole di azoto e di ossigeno che formano l’aria sono più di mille volte più piccole della lunghezza d’onda della luce. Le particelle molto più piccole della lunghezza d’onda diffondono con molta più forza le lunghezze d’onda corte. La quantità di diffusione è inversamente proporzionale alla quarta potenza della lunghezza d’onda: se la lunghezza d’onda si dimezza, la luce viene diffusa 2 × 2 × 2 × 2 = 16 volte di più. Questa si chiama <strong>diffusione di Rayleigh</strong>, dal nome dello scienziato britannico Lord Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-it.svg",
            "alt": "Figura: barre che confrontano con quale intensità le molecole dell’aria diffondono la luce di ogni colore (lunghezza d’onda). Prendendo come 1 la luce rossa di 700 nm, quella di 650 nm vale circa 1,3, quella di 600 nm circa 1,9, quella di 550 nm circa 2,6, quella di 500 nm circa 3,8, la luce blu di 450 nm circa 5,9 e la luce viola di 400 nm circa 9,4. Più la lunghezza d’onda è corta, più la luce viene diffusa. I valori derivano dalla regola secondo cui l’intensità della diffusione è inversamente proporzionale alla quarta potenza della lunghezza d’onda.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Come mostra il grafico, la luce blu di circa 450 nm viene diffusa circa 5,9 volte più della luce rossa di circa 700 nm. La luce del sole è luce bianca formata da molti colori (<a href=\"/it/learn/dispersion/\">dispersione della luce</a>), e quando attraversa l’aria è l’estremità blu di questa miscela la parte che si sparge di più di lato."
        ],
        [
          "h3",
          "Perché il cielo è blu"
        ],
        [
          "p",
          "Quando guardi una parte qualsiasi del cielo lontana dal sole, la luce che arriva ai tuoi occhi è luce del sole che le molecole dell’aria di tutto il cielo hanno diffuso verso di te. Questa luce diffusa è ricchissima di blu, quindi tutto il cielo appare blu. Se l’aria non diffondesse la luce, il sole sarebbe luminoso ma il resto del cielo sarebbe buio, anche di giorno."
        ],
        [
          "h3",
          "Il viola viene diffuso ancora di più: perché il cielo non è viola?"
        ],
        [
          "p",
          "Nel grafico, la luce viola viene diffusa ancora più di quella blu. Eppure il cielo non appare viola, per diversi motivi. Primo, la luce del sole contiene meno viola che blu. Secondo, i nostri occhi sono meno sensibili al viola (<a href=\"/it/learn/color-vision/\">come l’occhio vede i colori</a>). Terzo, la luce del cielo non è solo viola e blu, ma contiene anche un po’ di verde, giallo e rosso, così ai nostri occhi appare di un azzurro chiaro."
        ],
        [
          "h3",
          "Perché i tramonti sono rossi"
        ],
        [
          "p",
          "Al mattino e alla sera, quando il sole è vicino all’orizzonte, la sua luce ci arriva con un percorso lungo e inclinato attraverso l’aria. Questo percorso è molto più lungo di quando il sole è alto, fino a varie decine di volte più lungo quando il sole è proprio sull’orizzonte. Lungo la strada, quasi tutta l’estremità blu della luce viene diffusa di lato, e resta soprattutto la luce arancione e rossa, che viene diffusa meno. Per questo il sole al tramonto, e le nuvole che illumina, appaiono rossi. È la stessa cosa che hai visto nell’esperimento, quando la luce sul foglio sotto il contenitore diventava più arancione man mano che aggiungevi latte. Più particelle che diffondono la luce incontra lungo il percorso, più blu perde."
        ],
        [
          "h3",
          "Perché le nuvole sono bianche"
        ],
        [
          "p",
          "Le goccioline d’acqua delle nuvole sono molto più grandi delle molecole dell’aria, decine di volte più grandi della lunghezza d’onda della luce. Particelle così grandi non scelgono un colore; diffondono tutti i colori più o meno allo stesso modo. La luce diffusa contiene ancora tutti i colori in una miscela equilibrata, quindi le nuvole appaiono bianche. Quando una nuvola è molto spessa, la luce viene diffusa molte volte al suo interno e gran parte torna verso l’alto invece di scendere, così la parte inferiore della nuvola appare grigia. Quando nell’esperimento hai aggiunto troppo latte e l’acqua sembrava bianca, la luce veniva diffusa più e più volte da molte particelle, e i colori si mescolavano in modo uniforme nello stesso modo."
        ],
        [
          "h3",
          "Sulla Luna il cielo è nero"
        ],
        [
          "p",
          "La Luna non ha quasi aria. Senza niente che diffonda la luce, il cielo appare nero anche di giorno, e il sole sembra un disco abbagliante in un cielo nero. Le foto scattate nello spazio mostrano un cielo nero per lo stesso motivo."
        ],
        [
          "h3",
          "Errori comuni"
        ],
        [
          "p",
          "Il cielo non è blu perché l’aria è blu. L’aria non ha colore; diffonde soltanto molta luce blu. Dire che l’aria riflette la luce blu non è del tutto corretto: le molecole dell’aria non rimandano la luce in una sola direzione come uno specchio, ma la spargono in tutte le direzioni. E il cielo non è blu perché riflette il mare. Anche il cielo sopra un deserto, lontano da qualsiasi mare, è blu."
        ],
        [
          "h2",
          "Dove lo vedi"
        ],
        [
          "ul",
          [
            "<strong>Montagne lontane</strong>: più una montagna è lontana, più appare azzurrina e sbiadita, perché a quello che vedi si aggiunge la luce blu diffusa da tutta l’aria che c’è tra te e la montagna.",
            "<strong>Il sole a mezzogiorno e la sera</strong>: il sole di mezzogiorno brilla bianco, ma quando scende vicino all’orizzonte appare arancione o rosso, perché la sua luce attraversa uno strato d’aria di lunghezza diversa.",
            "<strong>Giornate con molta polvere o foschia</strong>: il cielo appare bianco latte o giallastro invece che blu, perché le particelle di polvere, più grandi delle molecole dell’aria, diffondono insieme molti colori.",
            "<strong>Fumo degli incendi boschivi</strong>: quando si diffonde un fumo denso, il sole può sembrare un disco rosso anche a mezzogiorno. Le particelle di fumo diffondono o bloccano di più la luce blu, e resta l’estremità rossa.",
            "<strong>La Terra vista dallo spazio</strong>: nelle foto della Terra scattate dallo spazio, una sottile fascia blu sta tra il nero dello spazio e il pianeta. Quella fascia è lo strato d’aria che diffonde la luce del sole."
          ]
        ],
        [
          "h2",
          "Nel gioco"
        ],
        [
          "p",
          "Le regole dei puzzle di PRISM, il puzzle di luce di A Driven, non calcolano la diffusione. La storia del gioco parla sì di luce che si diffonde nella nebbia, ma è solo lo sfondo e non ha alcun effetto sulla luce sul campo di gioco. Sul campo di gioco, solo i pezzi cambiano il percorso di un raggio."
        ],
        [
          "p",
          "L’unico punto che questa pagina ha in comune con il gioco è l’idea che la luce va in linea retta quando niente la ostacola. Questa idea è trattata in <a href=\"/it/learn/straight-light/\">propagazione rettilinea della luce e ombre</a>, e puoi seguire tu stesso il percorso della luce nel gioco nell’<a href=\"/it/daily/\">enigma del giorno</a>."
        ]
      ],
      "check": [
        {
          "q": "Perché il cielo appare blu?",
          "a": "Quando guardi il cielo lontano dal sole, la luce che arriva ai tuoi occhi non viene direttamente dal sole. È luce del sole che le molecole dell’aria in quel punto hanno diffuso di lato verso di te. Le molecole dell’aria diffondono con particolare forza la luce blu, quindi quella luce è ricca di blu e il cielo appare blu."
        },
        {
          "q": "La luce viola viene diffusa ancora più di quella blu: perché il cielo non è viola?",
          "a": "La luce del sole contiene meno viola che blu, e i nostri occhi sono meno sensibili al viola. Inoltre la luce del cielo contiene anche un po’ degli altri colori, così appare di un azzurro chiaro."
        },
        {
          "q": "Perché il sole e il cielo appaiono rossi al tramonto?",
          "a": "Quando il sole è basso, la sua luce attraversa un tratto d’aria molto più lungo. Lungo la strada, la maggior parte dell’estremità blu viene diffusa di lato, e ai nostri occhi arriva la luce arancione e rossa, che viene diffusa meno."
        },
        {
          "q": "Perché le nuvole sono bianche e non blu?",
          "a": "Le goccioline delle nuvole sono molto più grandi della lunghezza d’onda della luce, quindi diffondono tutti i colori più o meno allo stesso modo. La luce diffusa ha tutti i colori mescolati in modo uniforme, quindi appare bianca."
        },
        {
          "q": "Perché sulla Luna il cielo è nero di giorno?",
          "a": "Sulla Luna non c’è quasi aria che diffonda la luce. Siccome nessuna luce diffusa arriva ai tuoi occhi, il cielo lontano dal sole appare nero anche quando il sole è alto."
        }
      ],
      "differs": [
        "Sul campo di gioco non ci sono molecole d’aria né particelle che diffondano la luce. Un raggio che attraversa caselle vuote resta una sola linea e non sfugge per niente di lato.",
        "Finché un raggio attraversa solo caselle vuote, il suo colore non cambia mai, per quanto lontano vada; lo cambiano solo pezzi come i filtri e i prismi.",
        "Nel gioco la parte blu di un raggio c’è o non c’è; non c’è mai a metà. Nella realtà la diffusione diventa sempre più forte in modo continuo man mano che la lunghezza d’onda si accorcia, e la luce blu si affievolisce poco a poco mentre la luce attraversa l’aria, così il colore passa gradualmente verso i colori del tramonto.",
        "Il gioco disegna i raggi come linee sullo schermo. Nella realtà puoi vedere un fascio di lato solo quando qualcosa, come la polvere o le goccioline d’acqua, diffonde una parte della sua luce verso i tuoi occhi."
      ]
    },
    'pt-BR': {
      "title": "Espalhamento da luz",
      "seoTitle": "Por que o céu é azul? Espalhamento da luz e pôr do sol | PRISM",
      "subtitle": "Experimento com água e leite e uma lanterna · aprofundamento",
      "desc": "Por que o céu é azul, o pôr do sol é vermelho e as nuvens são brancas? Faça a luz de uma lanterna passar por água com umas gotas de leite para ver o espalhamento com seus próprios olhos, e descubra por que a luz azul é espalhada muito mais do que a vermelha.",
      "definition": "Espalhamento da luz é o processo em que a luz, ao encontrar moléculas do ar ou partículas pequenas como poeira ou gotinhas de água, é desviada do seu caminho original e mandada em muitas direções. O céu parece azul porque as moléculas do ar espalham muito mais a luz azul, de comprimento de onda curto, do que a luz vermelha, de comprimento de onda longo, e essa luz azul espalhada por todo o céu chega aos nossos olhos.",
      "level": "Do fim dos anos iniciais ao começo dos anos finais do Ensino Fundamental",
      "minutes": "20 minutos",
      "materials": "Um recipiente transparente com paredes planas e retas (uma caixa quadrada de plástico transparente ou um pote de vidro, de preferência com uns 15 cm de altura), água, um pouco de leite, uma colher para mexer, uma lanterna de luz branca (a do celular serve), uma folha de papel branco, uma toalha e um cômodo que possa ficar escuro.",
      "curriculum": "Não encontramos no currículo da Coreia uma habilidade dedicada só ao espalhamento da luz, então use esta página como atividade de aprofundamento. Ela vem bem depois do estudo de luz e cor, principalmente a cor dos objetos e a dispersão da luz.",
      "body": [
        [
          "h2",
          "Um pequeno experimento"
        ],
        [
          "p",
          "Você vai comparar água limpa com água levemente leitosa fazendo a luz de uma lanterna passar por cada uma. Estenda uma toalha sobre a mesa, coloque a folha branca em cima e deixe o recipiente transparente em pé sobre a folha. Ilumine para baixo pela boca aberta do recipiente, de modo que a luz atravesse a água de cima para baixo e chegue à folha branca embaixo do recipiente."
        ],
        [
          "ol",
          [
            "Encha o recipiente de água. Apague a luz do cômodo e ilumine o recipiente de cima com a lanterna. Anote como o feixe dentro da água aparece visto de lado e a cor da luz na folha branca embaixo.",
            "Coloque duas ou três gotas de leite e mexa devagar com a colher. A água só deve ficar muito levemente turva.",
            "Ilumine de novo e olhe o recipiente de lado. Dá para ver o caminho da luz? De que cor ele é? Compare a parte de cima, perto da lanterna, com a de baixo, mais longe.",
            "Compare a cor da luz na folha embaixo do recipiente com o que você viu no passo 1.",
            "Coloque leite poucas gotas de cada vez, repetindo os passos 3 e 4 a cada vez."
          ]
        ],
        [
          "p",
          "Normalmente você vai ver isto. Na água limpa o feixe quase não aparece de lado, e a luz branca chega à folha sem mudar. Com um pouco de leite, o feixe começa a aparecer de lado com um tom azulado fraco, e a luz na folha fica amarelada. Quanto mais leite você coloca, mais alaranjada e fraca fica a luz na folha, e dentro do recipiente a luz parece mais amarela embaixo, longe da lanterna."
        ],
        [
          "p",
          "O tom azul visto de lado é muito fraco e pode ser difícil de notar. Ele depende de quanto leite você usa e da cor da sua lanterna, então comece com bem pouco e acrescente mais devagar. Com leite demais, toda a água parece simplesmente branca. Essa diferença também é explicada mais abaixo."
        ],
        [
          "note",
          "<strong>Segurança</strong>: não olhe fixamente para a lanterna nem aponte a luz para os olhos de ninguém. Nunca olhe diretamente para o sol, nem no pôr do sol. Se usar a lanterna do celular, segure o celular um pouco acima do recipiente para que ele não encoste na água nem caia dentro, e enxugue na hora com a toalha o que derramar. Manuseie um recipiente de vidro com cuidado. Não beba a água com leite; jogue fora no final."
        ],
        [
          "h2",
          "O que aconteceu"
        ],
        [
          "p",
          "Quando a luz que viaja pela água ou pelo ar encontra partículas muito pequenas, uma parte sai da sua direção original e se espalha para todos os lados. Isso se chama <strong>espalhamento</strong>. A luz espalhada não é gasta; só a direção dela muda. Por isso é diferente da absorção, em que a luz desaparece dentro de um material, e diferente da reflexão de um espelho liso, que devolve a luz numa direção definida (<a href=\"/pt-BR/learn/reflection/\">reflexão da luz</a>)."
        ],
        [
          "p",
          "A água limpa quase não tem partículas que espalhem a luz, então a luz passa direto por ela sem escapar para os lados. É por isso que você não vê o feixe de lado. O leite está cheio de partículas minúsculas, como gotinhas de gordura e aglomerados de proteína, que espalham a luz para os lados até os seus olhos. A luz azul é espalhada mais do que as outras cores, então a vista de lado parece azulada, enquanto a luz que consegue passar direto perdeu parte do seu azul e fica amarela ou alaranjada."
        ],
        [
          "h3",
          "Por que a luz azul é mais espalhada"
        ],
        [
          "p",
          "As moléculas de nitrogênio e oxigênio que formam o ar são mais de mil vezes menores que o comprimento de onda da luz. Partículas muito menores que o comprimento de onda espalham com muito mais força os comprimentos de onda curtos. A quantidade de espalhamento é inversamente proporcional à quarta potência do comprimento de onda: se o comprimento de onda cai pela metade, a luz é espalhada 2 × 2 × 2 × 2 = 16 vezes mais. Isso se chama <strong>espalhamento de Rayleigh</strong>, em homenagem ao cientista britânico Lorde Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-pt-BR.svg",
            "alt": "Figura: barras que comparam com que intensidade as moléculas do ar espalham a luz de cada cor (comprimento de onda). Tomando a luz vermelha de 700 nm como 1, a de 650 nm vale cerca de 1,3, a de 600 nm cerca de 1,9, a de 550 nm cerca de 2,6, a de 500 nm cerca de 3,8, a luz azul de 450 nm cerca de 5,9 e a luz violeta de 400 nm cerca de 9,4. Quanto mais curto o comprimento de onda, mais a luz é espalhada. Os valores vêm da regra de que a intensidade do espalhamento é inversamente proporcional à quarta potência do comprimento de onda.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Como o gráfico mostra, a luz azul de cerca de 450 nm é espalhada cerca de 5,9 vezes mais que a luz vermelha de cerca de 700 nm. A luz do sol é luz branca formada por muitas cores (<a href=\"/pt-BR/learn/dispersion/\">dispersão da luz</a>), e ao atravessar o ar, a ponta azul dessa mistura é a parte que mais se espalha para os lados."
        ],
        [
          "h3",
          "Por que o céu é azul"
        ],
        [
          "p",
          "Quando você olha para qualquer parte do céu longe do sol, a luz que chega aos seus olhos é luz do sol que as moléculas do ar de todo o céu espalharam na sua direção. Essa luz espalhada é muito rica em azul, então o céu inteiro parece azul. Se o ar não espalhasse a luz, o sol seria brilhante, mas o resto do céu ficaria escuro, mesmo de dia."
        ],
        [
          "h3",
          "O violeta se espalha ainda mais; por que o céu não é violeta?"
        ],
        [
          "p",
          "No gráfico, a luz violeta é espalhada ainda mais que a azul. Mesmo assim, o céu não parece violeta, por vários motivos. Primeiro, a luz do sol tem menos violeta do que azul. Segundo, nossos olhos são menos sensíveis ao violeta (<a href=\"/pt-BR/learn/color-vision/\">como o olho vê as cores</a>). Terceiro, a luz do céu não é só violeta e azul: ela também tem um pouco de verde, amarelo e vermelho misturados, então aos nossos olhos parece azul-claro."
        ],
        [
          "h3",
          "Por que o pôr do sol é vermelho"
        ],
        [
          "p",
          "De manhã e no fim da tarde, quando o sol está perto do horizonte, a luz dele chega até nós por um caminho longo e inclinado através do ar. Esse caminho é muito mais longo do que quando o sol está alto, chegando a várias dezenas de vezes mais longo quando o sol está bem no horizonte. No caminho, quase toda a ponta azul da luz é espalhada para os lados, e o que sobra é principalmente a luz laranja e vermelha, que se espalha menos. Por isso o sol poente, e as nuvens que ele ilumina, parecem vermelhos. É a mesma coisa que você viu no experimento, quando a luz na folha embaixo do recipiente ficava mais alaranjada à medida que você colocava mais leite. Quanto mais partículas que espalham a luz ela encontra no caminho, mais azul ela perde."
        ],
        [
          "h3",
          "Por que as nuvens são brancas"
        ],
        [
          "p",
          "As gotinhas de água das nuvens são muito maiores que as moléculas do ar, dezenas de vezes maiores que o comprimento de onda da luz. Partículas tão grandes não escolhem uma cor; elas espalham todas as cores mais ou menos por igual. A luz espalhada continua tendo todas as cores numa mistura equilibrada, então as nuvens parecem brancas. Quando uma nuvem é muito grossa, a luz é espalhada muitas vezes dentro dela e grande parte volta para cima em vez de descer, então a parte de baixo da nuvem parece cinza. Quando você colocou leite demais no experimento e a água parecia branca, a luz estava sendo espalhada de novo e de novo por muitas partículas, misturando as cores por igual do mesmo jeito."
        ],
        [
          "h3",
          "Na Lua o céu é preto"
        ],
        [
          "p",
          "A Lua quase não tem ar. Sem nada para espalhar a luz, o céu parece preto mesmo de dia, e o sol parece um disco ofuscante num céu preto. Fotos tiradas no espaço mostram um céu preto pelo mesmo motivo."
        ],
        [
          "h3",
          "Confusões comuns"
        ],
        [
          "p",
          "O céu não é azul porque o ar é azul. O ar não tem cor; ele só espalha muita luz azul. Dizer que o ar reflete a luz azul também não está muito certo: as moléculas do ar não devolvem a luz numa única direção como um espelho, elas a espalham para todos os lados. E o céu não é azul porque reflete o mar. O céu sobre um deserto, longe de qualquer mar, também é azul."
        ],
        [
          "h2",
          "Onde você vê isso"
        ],
        [
          "ul",
          [
            "<strong>Montanhas distantes</strong>: quanto mais longe está uma montanha, mais azulada e apagada ela parece, porque a luz azul espalhada por todo o ar entre você e a montanha se soma ao que você vê.",
            "<strong>O sol ao meio-dia e no fim da tarde</strong>: o sol do meio-dia brilha branco, mas quando desce perto do horizonte parece laranja ou vermelho, porque a luz dele atravessa uma quantidade diferente de ar.",
            "<strong>Dias com muita poeira ou névoa seca</strong>: o céu parece branco leitoso ou amarelado em vez de azul, porque as partículas de poeira, maiores que as moléculas do ar, espalham muitas cores juntas.",
            "<strong>Fumaça de queimadas</strong>: quando uma fumaça densa se espalha, o sol pode parecer um disco vermelho mesmo ao meio-dia. As partículas de fumaça espalham ou bloqueiam mais a luz azul, e sobra a ponta vermelha.",
            "<strong>A Terra vista do espaço</strong>: nas fotos da Terra tiradas do espaço, uma faixa azul fina fica entre o preto do espaço e o planeta. Essa faixa é a camada de ar espalhando a luz do sol."
          ]
        ],
        [
          "h2",
          "No jogo"
        ],
        [
          "p",
          "As regras dos quebra-cabeças de PRISM, o quebra-cabeça de luz da A Driven, não calculam o espalhamento. A história do jogo até fala de luz se espalhando na neblina, mas isso é só o pano de fundo e não tem nenhum efeito na luz do tabuleiro. No tabuleiro, só as peças mudam o caminho de um feixe."
        ],
        [
          "p",
          "O único ponto que esta página tem em comum com o jogo é a ideia de que a luz anda em linha reta quando nada está no caminho. Essa ideia é tratada em <a href=\"/pt-BR/learn/straight-light/\">propagação retilínea da luz e sombras</a>, e você mesmo pode seguir o caminho da luz no jogo no <a href=\"/pt-BR/daily/\">quebra-cabeça de luz do dia</a>."
        ]
      ],
      "check": [
        {
          "q": "Por que o céu parece azul?",
          "a": "Quando você olha para o céu longe do sol, a luz que chega aos seus olhos não vem direto do sol. É luz do sol que as moléculas do ar naquela parte do céu espalharam para o lado, na sua direção. As moléculas do ar espalham a luz azul com força especial, então essa luz é rica em azul e o céu parece azul."
        },
        {
          "q": "A luz violeta se espalha ainda mais que a azul; por que o céu não é violeta?",
          "a": "A luz do sol tem menos violeta do que azul, e nossos olhos são menos sensíveis ao violeta. A luz do céu também tem um pouco das outras cores misturadas, então parece azul-claro."
        },
        {
          "q": "Por que o sol e o céu parecem vermelhos perto do pôr do sol?",
          "a": "Quando o sol está baixo, a luz dele atravessa um trecho de ar muito mais longo. No caminho, a maior parte da ponta azul é espalhada para os lados, e o que chega aos nossos olhos é a luz laranja e vermelha, que se espalha menos."
        },
        {
          "q": "Por que as nuvens são brancas e não azuis?",
          "a": "As gotinhas das nuvens são muito maiores que o comprimento de onda da luz, então espalham todas as cores mais ou menos por igual. A luz espalhada tem todas as cores misturadas por igual, então parece branca."
        },
        {
          "q": "Por que na Lua o céu é preto durante o dia?",
          "a": "A Lua quase não tem ar para espalhar a luz. Como nenhuma luz espalhada chega aos seus olhos, o céu longe do sol parece preto mesmo com o sol no alto."
        }
      ],
      "differs": [
        "O tabuleiro do jogo não tem moléculas de ar nem partículas para espalhar a luz. Um feixe que cruza casas vazias continua sendo uma única linha e não escapa nada para os lados.",
        "Enquanto um feixe cruza só casas vazias, a cor dele nunca muda, por mais longe que vá; só peças como filtros e prismas a mudam.",
        "No jogo, a parte azul de um feixe simplesmente está ligada ou desligada; nunca fica pela metade. Na vida real, o espalhamento fica cada vez mais forte de forma contínua à medida que o comprimento de onda diminui, e a luz azul vai enfraquecendo pouco a pouco enquanto a luz atravessa o ar, então a cor muda aos poucos para as cores do pôr do sol.",
        "O jogo desenha seus feixes como linhas na tela. Na vida real, você só consegue ver um feixe de lado quando algo, como poeira ou gotinhas de água, espalha parte da luz dele na direção dos seus olhos."
      ]
    },
    'id': {
      "title": "Hamburan cahaya",
      "seoTitle": "Mengapa langit biru? Hamburan cahaya dan senja merah | PRISM",
      "subtitle": "Percobaan air bercampur susu dan senter · pengayaan",
      "desc": "Mengapa langit berwarna biru, senja berwarna merah, dan awan berwarna putih? Sorotkan senter ke air yang diberi beberapa tetes susu untuk melihat hamburan sendiri, lalu pelajari mengapa cahaya biru jauh lebih banyak dihamburkan daripada cahaya merah.",
      "definition": "Hamburan cahaya adalah peristiwa ketika cahaya bertemu dengan molekul udara atau partikel kecil seperti debu atau tetes air, lalu dibelokkan dari jalurnya semula ke banyak arah. Langit tampak biru karena molekul udara menghamburkan cahaya biru yang panjang gelombangnya pendek jauh lebih banyak daripada cahaya merah yang panjang gelombangnya panjang, sehingga cahaya biru yang tersebar ke seluruh langit sampai ke mata kita.",
      "level": "Kelas 5–6 SD sampai SMP",
      "minutes": "20 menit",
      "materials": "Wadah bening dengan sisi datar dan tegak (kotak plastik bening berbentuk persegi atau toples kaca, sebaiknya tingginya sekitar 15 cm), air, sedikit susu, sendok untuk mengaduk, senter berwarna putih (senter ponsel juga bisa), selembar kertas putih, handuk, dan ruangan yang bisa digelapkan.",
      "curriculum": "Kami tidak menemukan capaian pembelajaran dalam kurikulum Korea yang khusus membahas hamburan cahaya, jadi gunakan halaman ini sebagai kegiatan pengayaan. Halaman ini cocok dipelajari setelah materi cahaya dan warna, terutama warna benda dan dispersi cahaya. Keterangan ini merujuk pada kurikulum Korea, dan letak topik ini dalam kurikulummu bisa berbeda.",
      "body": [
        [
          "h2",
          "Percobaan kecil"
        ],
        [
          "p",
          "Kamu akan membandingkan air jernih dengan air yang sedikit keruh karena susu dengan menyorotkan senter melalui keduanya. Bentangkan handuk di atas meja, letakkan kertas putih di atasnya, lalu berdirikan wadah bening di atas kertas. Sorotkan senter ke bawah melalui bagian atas wadah yang terbuka, sehingga cahaya melewati air dari atas ke bawah dan jatuh di kertas putih di bawah wadah."
        ],
        [
          "ol",
          [
            "Isi wadah dengan air. Matikan lampu ruangan dan sorotkan senter ke dalam wadah dari atas. Catat seperti apa berkas cahaya di dalam air jika dilihat dari samping, dan warna cahaya di kertas putih di bawahnya.",
            "Tambahkan dua atau tiga tetes susu, lalu aduk perlahan dengan sendok. Air cukup tampak sedikit sekali keruh.",
            "Sorotkan senter lagi dan lihat wadah dari samping. Apakah kamu bisa melihat jalur cahaya? Apa warnanya? Bandingkan bagian atas yang dekat dengan senter dengan bagian bawah yang lebih jauh.",
            "Bandingkan warna cahaya di kertas di bawah wadah dengan yang kamu lihat pada langkah 1.",
            "Tambahkan susu beberapa tetes setiap kali, dan ulangi langkah 3 dan 4 setiap kali menambahkannya."
          ]
        ],
        [
          "p",
          "Biasanya kamu akan melihat hal ini. Di air jernih, berkas cahaya hampir tidak terlihat dari samping, dan cahaya putih sampai ke kertas tanpa berubah. Dengan sedikit susu, berkas cahaya mulai terlihat dari samping dengan warna kebiruan yang samar, dan cahaya di kertas berubah menjadi kekuningan. Makin banyak susu yang kamu tambahkan, makin jingga dan redup cahaya di kertas, dan di dalam wadah cahaya tampak makin kuning di bagian bawah yang jauh dari senter."
        ],
        [
          "p",
          "Warna kebiruan yang terlihat dari samping sangat samar dan bisa sulit diperhatikan. Warna itu bergantung pada banyaknya susu yang kamu pakai dan pada warna senter, jadi mulailah dengan sangat sedikit susu dan tambahkan perlahan-lahan. Jika susunya terlalu banyak, seluruh air hanya tampak putih. Perbedaan itu juga dijelaskan di bawah."
        ],
        [
          "note",
          "<strong>Keselamatan</strong>: jangan menatap langsung ke senter, dan jangan menyorotkannya ke mata siapa pun. Jangan pernah menatap langsung ke matahari, bahkan saat matahari terbenam. Jika kamu memakai senter ponsel, pegang ponsel sedikit di atas wadah agar tidak menyentuh atau jatuh ke dalam air, dan segera lap air yang tumpah dengan handuk. Tangani wadah kaca dengan hati-hati. Jangan meminum air bercampur susu itu; buanglah setelah selesai."
        ],
        [
          "h2",
          "Apa yang terjadi?"
        ],
        [
          "p",
          "Ketika cahaya yang merambat di air atau udara bertemu dengan partikel yang sangat kecil, sebagian cahaya meninggalkan arahnya semula dan menyebar ke segala arah. Peristiwa ini disebut <strong>hamburan</strong>. Cahaya yang dihamburkan tidak habis; hanya arahnya yang berubah. Karena itu hamburan berbeda dengan penyerapan, ketika cahaya hilang ke dalam suatu bahan, dan berbeda pula dengan pemantulan oleh cermin yang licin, yang mengirim cahaya kembali ke satu arah tertentu (<a href=\"/id/learn/reflection/\">pemantulan cahaya</a>)."
        ],
        [
          "p",
          "Air jernih hampir tidak memiliki partikel yang dapat menghamburkan cahaya, sehingga cahaya lewat lurus tanpa bocor ke samping. Itulah sebabnya kamu tidak bisa melihat berkas cahaya dari samping. Susu penuh dengan partikel kecil, seperti butiran lemak dan gumpalan protein, dan partikel-partikel itu menghamburkan cahaya ke samping sampai ke matamu. Cahaya biru dihamburkan lebih banyak daripada warna lain, sehingga dari samping tampak kebiruan, sedangkan cahaya yang berhasil lewat lurus sudah kehilangan sebagian birunya dan tersisa kuning atau jingga."
        ],
        [
          "h3",
          "Mengapa cahaya biru lebih banyak dihamburkan"
        ],
        [
          "p",
          "Molekul nitrogen dan oksigen penyusun udara lebih dari seribu kali lebih kecil daripada panjang gelombang cahaya. Partikel yang jauh lebih kecil daripada panjang gelombang menghamburkan cahaya dengan panjang gelombang pendek jauh lebih kuat. Besarnya hamburan berbanding terbalik dengan pangkat empat panjang gelombang: jika panjang gelombang menjadi setengahnya, cahaya dihamburkan 2 × 2 × 2 × 2 = 16 kali lebih banyak. Peristiwa ini disebut <strong>hamburan Rayleigh</strong>, sesuai nama ilmuwan Inggris Lord Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-id.svg",
            "alt": "Gambar: batang-batang yang membandingkan seberapa kuat molekul udara menghamburkan cahaya dari setiap warna (panjang gelombang). Jika cahaya merah 700 nm dianggap 1, maka 650 nm sekitar 1,3, 600 nm sekitar 1,9, 550 nm sekitar 2,6, 500 nm sekitar 3,8, cahaya biru 450 nm sekitar 5,9, dan cahaya ungu 400 nm sekitar 9,4. Makin pendek panjang gelombangnya, makin banyak cahaya dihamburkan. Nilai-nilai ini dihitung dari aturan bahwa kuat hamburan berbanding terbalik dengan pangkat empat panjang gelombang.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Seperti terlihat pada grafik, cahaya biru sekitar 450 nm dihamburkan sekitar 5,9 kali lebih banyak daripada cahaya merah sekitar 700 nm. Cahaya matahari adalah cahaya putih yang tersusun dari banyak warna (<a href=\"/id/learn/dispersion/\">dispersi cahaya</a>), dan ketika melewati udara, bagian biru dari campuran itulah yang paling banyak menyebar ke samping."
        ],
        [
          "h3",
          "Mengapa langit biru"
        ],
        [
          "p",
          "Ketika kamu melihat bagian langit mana pun yang jauh dari matahari, cahaya yang sampai ke matamu adalah cahaya matahari yang dihamburkan ke arahmu oleh molekul udara di seluruh langit. Cahaya hamburan itu paling banyak mengandung biru, sehingga seluruh langit tampak biru. Jika udara tidak menghamburkan cahaya, matahari akan tampak terang, tetapi bagian langit lainnya akan gelap, bahkan pada siang hari."
        ],
        [
          "h3",
          "Ungu dihamburkan lebih banyak lagi, jadi mengapa langit tidak ungu?"
        ],
        [
          "p",
          "Pada grafik, cahaya ungu dihamburkan lebih banyak lagi daripada biru. Meski begitu, langit tidak tampak ungu, karena beberapa alasan. Pertama, cahaya matahari mengandung lebih sedikit ungu daripada biru. Kedua, mata kita kurang peka terhadap ungu (<a href=\"/id/learn/color-vision/\">cara mata melihat warna</a>). Ketiga, cahaya dari langit tidak hanya berisi ungu dan biru, tetapi juga sedikit hijau, kuning, dan merah yang bercampur, sehingga di mata kita langit tampak biru muda."
        ],
        [
          "h3",
          "Mengapa senja berwarna merah"
        ],
        [
          "p",
          "Pada pagi dan sore hari, ketika matahari dekat dengan cakrawala, cahayanya sampai kepada kita melalui jalur yang panjang dan miring menembus udara. Jalur itu jauh lebih panjang daripada ketika matahari tinggi, bahkan sampai beberapa puluh kali lebih panjang ketika matahari tepat berada di cakrawala. Di sepanjang jalan, hampir semua bagian biru cahaya dihamburkan ke samping, dan yang sebagian besar tersisa adalah cahaya jingga dan merah, yang lebih sedikit dihamburkan. Karena itu matahari terbenam, dan awan yang diterangi olehnya, tampak merah. Hal ini sama dengan yang kamu lihat dalam percobaan, ketika cahaya di kertas di bawah wadah makin jingga saat kamu menambahkan susu. Makin banyak partikel penghambur yang ditemui cahaya di jalan, makin banyak biru yang hilang."
        ],
        [
          "h3",
          "Mengapa awan berwarna putih"
        ],
        [
          "p",
          "Tetes air di awan jauh lebih besar daripada molekul udara, puluhan kali lebih besar daripada panjang gelombang cahaya. Partikel sebesar itu tidak memilih satu warna; partikel itu menghamburkan semua warna kira-kira sama banyak. Cahaya hamburannya tetap berisi semua warna dalam campuran yang seimbang, sehingga awan tampak putih. Jika awan sangat tebal, cahaya dihamburkan berkali-kali di dalamnya dan banyak yang kembali ke atas alih-alih turun, sehingga bagian bawah awan tampak kelabu. Ketika kamu menambahkan terlalu banyak susu dalam percobaan dan air tampak putih, cahaya juga dihamburkan berulang-ulang oleh banyak partikel, sehingga warna-warnanya tercampur merata dengan cara yang sama."
        ],
        [
          "h3",
          "Di Bulan langit berwarna hitam"
        ],
        [
          "p",
          "Bulan hampir tidak memiliki udara. Tanpa sesuatu yang menghamburkan cahaya, langit tampak hitam bahkan pada siang hari, dan matahari tampak seperti cakram yang menyilaukan di langit yang hitam. Foto-foto yang diambil di luar angkasa juga menunjukkan langit hitam karena alasan yang sama."
        ],
        [
          "h3",
          "Salah paham yang sering terjadi"
        ],
        [
          "p",
          "Langit biru bukan karena udara berwarna biru. Udara tidak berwarna; udara hanya menghamburkan banyak cahaya biru. Mengatakan bahwa udara memantulkan cahaya biru juga kurang tepat: molekul udara tidak mengirim cahaya kembali ke satu arah seperti cermin, tetapi menyebarkannya ke segala arah. Langit juga tidak biru karena memantulkan laut. Langit di atas gurun, yang jauh dari laut, juga berwarna biru."
        ],
        [
          "h2",
          "Di mana kamu melihatnya"
        ],
        [
          "ul",
          [
            "<strong>Gunung di kejauhan</strong>: makin jauh sebuah gunung, makin kebiruan dan samar tampaknya, karena cahaya biru yang dihamburkan oleh seluruh udara di antara kamu dan gunung itu ikut menambah apa yang kamu lihat.",
            "<strong>Matahari pada siang dan sore hari</strong>: matahari siang bersinar putih, tetapi ketika turun mendekati cakrawala, matahari tampak jingga atau merah, karena cahayanya menembus udara yang panjangnya berbeda.",
            "<strong>Hari yang banyak debu atau kabut asap</strong>: langit tampak putih susu atau kekuningan, bukan biru, karena partikel debu, yang lebih besar daripada molekul udara, menghamburkan banyak warna sekaligus.",
            "<strong>Asap kebakaran hutan</strong>: ketika asap tebal menyebar, matahari bisa tampak seperti cakram merah bahkan pada tengah hari. Partikel asap menghamburkan atau menghalangi lebih banyak cahaya biru, sehingga yang tersisa adalah bagian merah.",
            "<strong>Bumi dilihat dari luar angkasa</strong>: pada foto Bumi yang diambil dari luar angkasa, ada pita biru tipis di antara hitamnya angkasa dan planet kita. Pita itu adalah lapisan udara yang menghamburkan cahaya matahari."
          ]
        ],
        [
          "h2",
          "Di dalam gim"
        ],
        [
          "p",
          "Aturan teka-teki dalam PRISM, gim teka-teki cahaya buatan A Driven, tidak menghitung hamburan. Cerita gim memang menyebut cahaya yang terhambur di dalam kabut, tetapi itu hanya latar cerita; hal itu tidak memengaruhi cahaya di papan. Di papan, hanya kepingan-kepingan yang mengubah arah berkas cahaya."
        ],
        [
          "p",
          "Satu-satunya hal yang sama antara halaman ini dan gim adalah gagasan bahwa cahaya merambat lurus ketika tidak ada yang menghalanginya. Gagasan itu dibahas di halaman <a href=\"/id/learn/straight-light/\">perambatan lurus cahaya dan bayangan</a>, dan kamu bisa menelusuri sendiri jalur cahaya dalam gim di <a href=\"/id/daily/\">puzzle cahaya hari ini</a>."
        ]
      ],
      "check": [
        {
          "q": "Mengapa langit tampak biru?",
          "a": "Ketika kamu melihat langit yang jauh dari matahari, cahaya yang sampai ke matamu tidak datang langsung dari matahari. Cahaya itu adalah cahaya matahari yang dihamburkan ke samping ke arahmu oleh molekul udara di sana. Molekul udara menghamburkan cahaya biru dengan sangat kuat, sehingga cahaya itu kaya akan biru dan langit tampak biru."
        },
        {
          "q": "Cahaya ungu dihamburkan lebih banyak daripada biru, jadi mengapa langit tidak ungu?",
          "a": "Cahaya matahari mengandung lebih sedikit ungu daripada biru, dan mata kita kurang peka terhadap ungu. Cahaya dari langit juga bercampur dengan sedikit warna lain, sehingga tampak biru muda."
        },
        {
          "q": "Mengapa matahari dan langit tampak merah menjelang matahari terbenam?",
          "a": "Ketika matahari rendah, cahayanya menembus udara yang jauh lebih panjang. Di jalan, sebagian besar bagian biru dihamburkan ke samping, dan cahaya jingga dan merah, yang lebih sedikit dihamburkan, itulah yang sampai ke mata kita."
        },
        {
          "q": "Mengapa awan berwarna putih, bukan biru?",
          "a": "Tetes air di awan jauh lebih besar daripada panjang gelombang cahaya, sehingga tetes itu menghamburkan semua warna kira-kira sama banyak. Cahaya hamburannya berisi semua warna yang tercampur merata, sehingga tampak putih."
        },
        {
          "q": "Mengapa di Bulan langit tampak hitam pada siang hari?",
          "a": "Bulan hampir tidak memiliki udara yang dapat menghamburkan cahaya. Karena tidak ada cahaya hamburan yang masuk ke matamu, langit yang jauh dari matahari tampak hitam meskipun matahari sedang bersinar."
        }
      ],
      "differs": [
        "Papan gim tidak memiliki molekul udara atau partikel yang menghamburkan cahaya. Berkas cahaya yang melewati kotak kosong tetap berupa satu garis dan sama sekali tidak bocor ke samping.",
        "Selama berkas cahaya hanya melewati kotak kosong, warnanya tidak pernah berubah sejauh apa pun ia berjalan; hanya kepingan seperti filter dan prisma yang mengubahnya.",
        "Dalam gim, bagian biru dari berkas cahaya hanya ada atau tidak ada; tidak pernah ada setengahnya. Dalam kehidupan nyata, hamburan makin kuat secara bertahap ketika panjang gelombang makin pendek, dan cahaya biru berkurang sedikit demi sedikit saat cahaya menembus udara, sehingga warnanya bergeser perlahan ke arah warna senja.",
        "Gim menggambar berkas cahaya sebagai garis di layar. Dalam kehidupan nyata, kamu hanya bisa melihat berkas cahaya dari samping jika ada sesuatu seperti debu atau tetes air yang menghamburkan sebagian cahayanya ke arah matamu."
      ]
    },
    'de': {
      "title": "Streuung des Lichts",
      "seoTitle": "Warum ist der Himmel blau? Streuung des Lichts | PRISM",
      "subtitle": "Versuch mit Milchwasser und Taschenlampe · Vertiefung",
      "desc": "Warum ist der Himmel blau, warum ist das Abendrot rot und warum sind Wolken weiß? Leuchte mit einer Taschenlampe durch Wasser mit ein paar Tropfen Milch, sieh dir die Streuung selbst an und erfahre, warum blaues Licht viel stärker gestreut wird als rotes.",
      "definition": "Streuung des Lichts nennt man den Vorgang, bei dem Licht auf Luftmoleküle oder kleine Teilchen wie Staub oder Wassertröpfchen trifft und von seinem ursprünglichen Weg in viele Richtungen abgelenkt wird. Der Himmel sieht blau aus, weil Luftmoleküle kurzwelliges blaues Licht viel stärker streuen als langwelliges rotes Licht. So gelangt blaues Licht, das über den ganzen Himmel verteilt wurde, in unsere Augen.",
      "level": "Ende der Grundschule bis Anfang der Sekundarstufe I",
      "minutes": "20 Minuten",
      "materials": "Ein durchsichtiges Gefäß mit flachen, geraden Wänden (eine durchsichtige, eckige Kunststoffdose oder ein Glas, am besten etwa 15 cm hoch), Wasser, etwas Milch, ein Löffel zum Umrühren, eine weiße Taschenlampe (eine Handy-Taschenlampe geht auch), ein Blatt weißes Papier, ein Handtuch und ein Zimmer, das du abdunkeln kannst.",
      "curriculum": "Diese Angabe beschreibt den Lehrplan von Korea, bei dir kann das Thema an anderer Stelle vorkommen. Wir haben im koreanischen Lehrplan kein Lernziel gefunden, das nur die Streuung des Lichts behandelt, deshalb kannst du diese Seite als Vertiefung nutzen. Sie schließt gut an das Thema Licht und Farbe an, besonders an die Farbe von Gegenständen und die Dispersion des Lichts.",
      "body": [
        [
          "h2",
          "Ein kleiner Versuch"
        ],
        [
          "p",
          "Du vergleichst klares Wasser mit leicht milchigem Wasser, indem du mit einer Taschenlampe durch beide leuchtest. Breite ein Handtuch auf einem Tisch aus, lege das weiße Papier darauf und stelle das durchsichtige Gefäß auf das Papier. Leuchte mit der Taschenlampe von oben durch die offene Seite hinein, sodass das Licht das Wasser von oben nach unten durchquert und auf dem weißen Papier unter dem Gefäß ankommt."
        ],
        [
          "ol",
          [
            "Fülle das Gefäß mit Wasser. Schalte das Licht im Zimmer aus und leuchte mit der Taschenlampe von oben in das Gefäß. Schreib auf, wie der Lichtstrahl im Wasser von der Seite aussieht und welche Farbe das Licht auf dem weißen Papier darunter hat.",
            "Gib zwei oder drei Tropfen Milch dazu und rühre vorsichtig mit dem Löffel um. Das Wasser soll nur ganz leicht trüb aussehen.",
            "Leuchte noch einmal hinein und betrachte das Gefäß von der Seite. Kannst du den Weg des Lichts sehen? Welche Farbe hat er? Vergleiche oben, nahe der Taschenlampe, mit unten, weiter weg.",
            "Vergleiche die Farbe des Lichts auf dem Papier unter dem Gefäß mit dem, was du in Schritt 1 gesehen hast.",
            "Gib immer ein paar Tropfen Milch mehr dazu und wiederhole jedes Mal die Schritte 3 und 4."
          ]
        ],
        [
          "p",
          "Meistens siehst du Folgendes. In klarem Wasser ist der Lichtstrahl von der Seite fast unsichtbar, und weißes Licht kommt unverändert auf dem Papier an. Mit etwas Milch wird der Strahl von der Seite sichtbar und hat einen schwachen bläulichen Schimmer, und das Licht auf dem Papier wird gelblich. Je mehr Milch du dazugibst, desto oranger und schwächer wird das Licht auf dem Papier, und im Gefäß sieht das Licht unten, weit weg von der Taschenlampe, gelber aus."
        ],
        [
          "p",
          "Der bläuliche Schimmer von der Seite ist sehr schwach und kann schwer zu erkennen sein. Er hängt davon ab, wie viel Milch du nimmst und welche Lichtfarbe deine Taschenlampe hat. Fang also mit sehr wenig an und gib langsam mehr dazu. Mit zu viel Milch sieht das ganze Wasser einfach weiß aus. Auch diesen Unterschied erklären wir weiter unten."
        ],
        [
          "note",
          "<strong>Sicherheit</strong>: Schau nicht direkt in die Taschenlampe und leuchte niemandem in die Augen. Schau niemals direkt in die Sonne, auch nicht bei Sonnenuntergang. Wenn du eine Handy-Taschenlampe benutzt, halte das Handy etwas über dem Gefäß, damit es das Wasser nicht berühren oder hineinfallen kann, und wische Verschüttetes sofort mit dem Handtuch auf. Geh mit einem Glasgefäß vorsichtig um. Trink das Milchwasser nicht, sondern gieß es danach weg."
        ],
        [
          "h2",
          "Was ist passiert?"
        ],
        [
          "p",
          "Wenn Licht, das durch Wasser oder Luft läuft, auf sehr winzige Teilchen trifft, verlässt ein Teil davon seine ursprüngliche Richtung und breitet sich in alle Richtungen aus. Das nennt man <strong>Streuung</strong>. Gestreutes Licht wird nicht verbraucht, nur seine Richtung ändert sich. Darin unterscheidet sich Streuung von der Absorption, bei der Licht in einem Stoff verschwindet, und von der Reflexion an einem glatten Spiegel, der das Licht in eine bestimmte Richtung zurückwirft (<a href=\"/de/learn/reflection/\">Reflexion des Lichts</a>)."
        ],
        [
          "p",
          "Klares Wasser enthält fast keine Teilchen, die Licht streuen könnten, deshalb geht das Licht geradeaus hindurch, ohne seitlich herauszudringen. Darum kannst du den Strahl von der Seite nicht sehen. Milch steckt voller winziger Teilchen, zum Beispiel Fetttröpfchen und Eiweißklümpchen, und sie streuen Licht zur Seite in deine Augen. Blaues Licht wird stärker gestreut als die anderen Farben, deshalb sieht es von der Seite bläulich aus, während das Licht, das geradeaus durchkommt, einen Teil seines Blaus verloren hat und gelb oder orange übrig bleibt."
        ],
        [
          "h3",
          "Warum blaues Licht stärker gestreut wird"
        ],
        [
          "p",
          "Die Stickstoff- und Sauerstoffmoleküle, aus denen Luft besteht, sind über tausendmal kleiner als die Wellenlänge des Lichts. Teilchen, die viel kleiner als die Wellenlänge sind, streuen kürzere Wellenlängen viel stärker. Die Stärke der Streuung ist umgekehrt proportional zur vierten Potenz der Wellenlänge: Wird die Wellenlänge halbiert, wird das Licht 2 × 2 × 2 × 2 = 16-mal so stark gestreut. Man nennt das <strong>Rayleigh-Streuung</strong>, nach dem britischen Wissenschaftler Lord Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-de.svg",
            "alt": "Abbildung: Balken, die vergleichen, wie stark Luftmoleküle Licht jeder Farbe (Wellenlänge) streuen. Setzt man rotes Licht mit 700 nm gleich 1, liegt 650 nm bei etwa 1,3, 600 nm bei etwa 1,9, 550 nm bei etwa 2,6, 500 nm bei etwa 3,8, blaues Licht mit 450 nm bei etwa 5,9 und violettes Licht mit 400 nm bei etwa 9,4. Je kürzer die Wellenlänge, desto stärker wird das Licht gestreut. Die Werte folgen aus der Regel, dass die Stärke der Streuung umgekehrt proportional zur vierten Potenz der Wellenlänge ist.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Wie das Diagramm zeigt, wird blaues Licht mit etwa 450 nm ungefähr 5,9-mal so stark gestreut wie rotes Licht mit etwa 700 nm. Sonnenlicht ist weißes Licht aus vielen Farben (<a href=\"/de/learn/dispersion/\">Dispersion des Lichts</a>), und wenn es durch die Luft geht, breitet sich vor allem der blaue Teil dieser Mischung zur Seite aus."
        ],
        [
          "h3",
          "Warum der Himmel blau ist"
        ],
        [
          "p",
          "Wenn du auf irgendeine Stelle des Himmels abseits der Sonne schaust, ist das Licht, das in deine Augen kommt, Sonnenlicht, das Luftmoleküle überall am Himmel zu dir hin gestreut haben. Dieses gestreute Licht enthält besonders viel Blau, deshalb sieht der ganze Himmel blau aus. Würde die Luft kein Licht streuen, wäre die Sonne zwar hell, aber der übrige Himmel wäre dunkel, selbst am Tag."
        ],
        [
          "h3",
          "Violett wird noch stärker gestreut, warum ist der Himmel dann nicht violett?"
        ],
        [
          "p",
          "Im Diagramm wird violettes Licht noch stärker gestreut als blaues. Trotzdem sieht der Himmel nicht violett aus, und dafür gibt es mehrere Gründe. Erstens enthält Sonnenlicht weniger Violett als Blau. Zweitens sind unsere Augen für Violett weniger empfindlich (<a href=\"/de/learn/color-vision/\">Wie das Auge Farben sieht</a>). Drittens besteht das Licht vom Himmel nicht nur aus Violett und Blau, sondern es ist auch etwas Grün, Gelb und Rot beigemischt, deshalb sieht es für unsere Augen hell himmelblau aus."
        ],
        [
          "h3",
          "Warum das Abendrot rot ist"
        ],
        [
          "p",
          "Morgens und abends, wenn die Sonne nahe am Horizont steht, erreicht uns ihr Licht auf einem langen, schrägen Weg durch die Luft. Dieser Weg ist viel länger als bei hoch stehender Sonne, bis zu mehrere Dutzend Mal so lang, wenn die Sonne genau auf dem Horizont steht. Unterwegs wird fast der ganze blaue Teil des Lichts zur Seite weggestreut, und übrig bleibt vor allem oranges und rotes Licht, das weniger gestreut wird. Deshalb sehen die untergehende Sonne und die Wolken, die sie beleuchtet, rot aus. Es ist dasselbe, was du im Versuch gesehen hast: Das Licht auf dem Papier unter dem Gefäß wurde immer kräftiger orange, je mehr Milch du dazugegeben hast. Je mehr streuende Teilchen das Licht unterwegs trifft, desto mehr Blau verliert es."
        ],
        [
          "h3",
          "Warum Wolken weiß sind"
        ],
        [
          "p",
          "Die Wassertröpfchen in Wolken sind viel größer als Luftmoleküle, Dutzende Male größer als die Wellenlänge des Lichts. So große Teilchen suchen sich keine Farbe aus, sie streuen alle Farben ungefähr gleich stark. Das gestreute Licht enthält weiterhin alle Farben in einer ausgewogenen Mischung, deshalb sehen Wolken weiß aus. Ist eine Wolke sehr dick, wird das Licht in ihr viele Male gestreut, und ein großer Teil geht wieder nach oben statt nach unten, deshalb sieht die Unterseite der Wolke grau aus. Als du im Versuch zu viel Milch dazugegeben hast und das Wasser weiß aussah, wurde das Licht ebenso immer wieder von vielen Teilchen gestreut, und die Farben haben sich auf dieselbe Weise gleichmäßig gemischt."
        ],
        [
          "h3",
          "Auf dem Mond ist der Himmel schwarz"
        ],
        [
          "p",
          "Der Mond hat fast keine Luft. Weil nichts das Licht streut, sieht der Himmel selbst am Tag schwarz aus, und die Sonne erscheint als grell leuchtende Scheibe an einem schwarzen Himmel. Fotos aus dem Weltraum zeigen aus demselben Grund einen schwarzen Himmel."
        ],
        [
          "h3",
          "Häufige Verwechslungen"
        ],
        [
          "p",
          "Der Himmel ist nicht blau, weil die Luft blau ist. Luft hat keine Farbe, sie streut nur viel blaues Licht. Auch zu sagen, die Luft reflektiere blaues Licht, stimmt nicht ganz: Luftmoleküle werfen das Licht nicht wie ein Spiegel in eine Richtung zurück, sondern verteilen es in alle Richtungen. Und der Himmel ist auch nicht blau, weil sich das Meer in ihm spiegelt. Auch über einer Wüste, weit weg von jedem Meer, ist der Himmel blau."
        ],
        [
          "h2",
          "Wo du es siehst"
        ],
        [
          "ul",
          [
            "<strong>Ferne Berge</strong>: Je weiter ein Berg entfernt ist, desto bläulicher und blasser sieht er aus, weil das blaue Licht, das die ganze Luft zwischen dir und dem Berg streut, zu dem hinzukommt, was du siehst.",
            "<strong>Die Sonne mittags und abends</strong>: Die Mittagssonne strahlt weiß, aber wenn sie nahe an den Horizont sinkt, sieht sie orange oder rot aus, weil ihr Licht eine unterschiedlich lange Strecke durch die Luft zurücklegt.",
            "<strong>Tage mit viel Staub oder Dunst</strong>: Der Himmel sieht milchig weiß oder gelblich statt blau aus, weil Staubteilchen, die größer als Luftmoleküle sind, viele Farben zusammen streuen.",
            "<strong>Rauch von Waldbränden</strong>: Wenn sich dichter Rauch ausbreitet, kann die Sonne sogar mittags wie eine rote Scheibe aussehen. Die Rauchteilchen streuen oder schlucken mehr vom blauen Licht, sodass der rote Teil übrig bleibt.",
            "<strong>Die Erde aus dem Weltraum</strong>: Auf Fotos der Erde aus dem Weltraum liegt ein dünnes blaues Band zwischen dem Schwarz des Weltraums und dem Planeten. Dieses Band ist die Luftschicht, die Sonnenlicht streut."
          ]
        ],
        [
          "h2",
          "Im Spiel"
        ],
        [
          "p",
          "Die Rätselregeln von PRISM, dem Lichträtsel von A Driven, berechnen keine Streuung. In der Geschichte des Spiels ist zwar von Licht die Rede, das im Nebel gestreut wird, doch das ist nur der Hintergrund und hat keine Wirkung auf das Licht auf dem Spielfeld. Auf dem Spielfeld ändern nur die Spielsteine, wohin ein Strahl geht."
        ],
        [
          "p",
          "Das Einzige, was diese Seite mit dem Spiel gemeinsam hat, ist die Idee, dass Licht geradeaus läuft, wenn ihm nichts im Weg ist. Diese Idee wird auf der Seite <a href=\"/de/learn/straight-light/\">Geradlinige Ausbreitung des Lichts und Schatten</a> behandelt, und im <a href=\"/de/daily/\">Lichtpuzzle des Tages</a> kannst du den Weg des Lichts im Spiel selbst verfolgen."
        ]
      ],
      "check": [
        {
          "q": "Warum sieht der Himmel blau aus?",
          "a": "Wenn du abseits der Sonne in den Himmel schaust, kommt das Licht in deinen Augen nicht direkt von der Sonne. Es ist Sonnenlicht, das die Luftmoleküle dort zur Seite zu dir hin gestreut haben. Luftmoleküle streuen blaues Licht besonders stark, deshalb enthält dieses Licht viel Blau und der Himmel sieht blau aus."
        },
        {
          "q": "Violettes Licht wird noch stärker gestreut als blaues. Warum ist der Himmel dann nicht violett?",
          "a": "Sonnenlicht enthält weniger Violett als Blau, und unsere Augen sind für Violett weniger empfindlich. Außerdem ist dem Licht vom Himmel etwas von den anderen Farben beigemischt, deshalb sieht es hell himmelblau aus."
        },
        {
          "q": "Warum sehen Sonne und Himmel um den Sonnenuntergang rot aus?",
          "a": "Wenn die Sonne tief steht, legt ihr Licht eine viel längere Strecke durch die Luft zurück. Unterwegs wird der größte Teil des Blaus zur Seite weggestreut, und das orange und rote Licht, das weniger gestreut wird, erreicht unsere Augen."
        },
        {
          "q": "Warum sind Wolken weiß und nicht blau?",
          "a": "Wolkentröpfchen sind viel größer als die Wellenlänge des Lichts, deshalb streuen sie alle Farben ungefähr gleich stark. Im gestreuten Licht sind alle Farben gleichmäßig gemischt, deshalb sieht es weiß aus."
        },
        {
          "q": "Warum ist der Himmel auf dem Mond am Tag schwarz?",
          "a": "Der Mond hat fast keine Luft, die Licht streuen könnte. Weil kein gestreutes Licht in deine Augen kommt, sieht der Himmel abseits der Sonne schwarz aus, auch wenn die Sonne scheint."
        }
      ],
      "differs": [
        "Auf dem Spielfeld gibt es keine Luftmoleküle oder Teilchen, die Licht streuen. Ein Strahl, der leere Felder durchquert, bleibt eine einzige Linie und dringt überhaupt nicht zur Seite heraus.",
        "Solange ein Strahl nur leere Felder durchquert, ändert sich seine Farbe nie, egal wie weit er läuft; nur Spielsteine wie Filter und Prismen verändern sie.",
        "Im Spiel ist der blaue Anteil eines Strahls einfach an oder aus, nie halb vorhanden. In Wirklichkeit wird die Streuung gleichmäßig stärker, je kürzer die Wellenlänge ist, und blaues Licht wird nach und nach schwächer, während das Licht durch die Luft geht, sodass sich die Farbe allmählich zu den Farben des Sonnenuntergangs verschiebt.",
        "Das Spiel zeichnet seine Strahlen als Linien auf den Bildschirm. In Wirklichkeit kannst du einen Lichtstrahl nur dann von der Seite sehen, wenn etwas wie Staub oder Wassertröpfchen einen Teil seines Lichts zu deinen Augen hin streut."
      ]
    },
    'vi': {
      "title": "Tán xạ ánh sáng",
      "seoTitle": "Vì sao bầu trời màu xanh? Tán xạ ánh sáng và hoàng hôn | PRISM",
      "subtitle": "Thí nghiệm nước pha sữa và đèn pin · kiến thức mở rộng",
      "desc": "Vì sao bầu trời màu xanh, hoàng hôn màu đỏ và mây màu trắng? Chiếu đèn pin qua nước có vài giọt sữa để tự mình thấy hiện tượng tán xạ, và tìm hiểu vì sao ánh sáng xanh dương bị tán xạ nhiều hơn ánh sáng đỏ rất nhiều.",
      "definition": "Tán xạ ánh sáng là hiện tượng ánh sáng gặp các phân tử không khí hoặc các hạt nhỏ như bụi hay giọt nước rồi bị đổi hướng khỏi đường đi ban đầu, tỏa ra nhiều phía. Bầu trời có màu xanh vì các phân tử không khí tán xạ ánh sáng xanh dương có bước sóng ngắn mạnh hơn nhiều so với ánh sáng đỏ có bước sóng dài, nên ánh sáng xanh dương bị tán xạ khắp bầu trời đi tới mắt chúng ta.",
      "level": "từ tiểu học lớp trên đến THCS",
      "minutes": "20 phút",
      "materials": "Một hộp trong suốt có thành phẳng và thẳng đứng (hộp nhựa vuông trong suốt hoặc lọ thủy tinh, tốt nhất cao khoảng 15 cm), nước, một ít sữa, một cái thìa để khuấy, một đèn pin ánh sáng trắng (đèn pin điện thoại cũng được), một tờ giấy trắng, một chiếc khăn và một căn phòng có thể làm tối.",
      "curriculum": "Chúng tôi không tìm thấy yêu cầu cần đạt nào trong chương trình của Hàn Quốc dành riêng cho tán xạ ánh sáng, nên có thể dùng trang này như một hoạt động mở rộng. Trang này nối tiếp tốt nội dung ánh sáng và màu sắc, nhất là màu sắc của vật và sự tán sắc ánh sáng. Thông tin này nói về chương trình của Hàn Quốc; cách chủ đề này xuất hiện trong chương trình của bạn có thể khác.",
      "body": [
        [
          "h2",
          "Một thí nghiệm nhỏ"
        ],
        [
          "p",
          "Bạn sẽ so sánh nước trong với nước hơi đục vì sữa bằng cách chiếu đèn pin qua từng loại. Trải khăn lên bàn, đặt tờ giấy trắng lên trên và dựng hộp trong suốt lên tờ giấy. Chiếu đèn pin từ trên xuống qua miệng hộp để ánh sáng đi qua nước từ trên xuống dưới và rọi lên tờ giấy trắng dưới đáy hộp."
        ],
        [
          "ol",
          [
            "Đổ nước vào hộp. Tắt đèn trong phòng và chiếu đèn pin từ trên xuống vào hộp. Ghi lại chùm sáng trong nước trông như thế nào khi nhìn từ bên cạnh, và màu của ánh sáng trên tờ giấy trắng bên dưới.",
            "Nhỏ hai hoặc ba giọt sữa vào rồi dùng thìa khuấy nhẹ. Bạn chỉ cần nước trông hơi đục một chút thôi.",
            "Chiếu đèn lại và nhìn hộp từ bên cạnh. Bạn có thấy đường đi của ánh sáng không? Nó có màu gì? Hãy so sánh phần trên, gần đèn pin, với phần dưới, xa đèn hơn.",
            "So sánh màu của ánh sáng trên tờ giấy dưới hộp với những gì bạn thấy ở bước 1.",
            "Mỗi lần nhỏ thêm vài giọt sữa, rồi lặp lại bước 3 và 4."
          ]
        ],
        [
          "p",
          "Thường thì bạn sẽ thấy như sau. Trong nước trong, chùm sáng gần như không nhìn thấy từ bên cạnh, và ánh sáng trắng tới tờ giấy mà không đổi màu. Khi có một ít sữa, chùm sáng bắt đầu hiện ra khi nhìn từ bên cạnh với một chút ánh xanh nhạt, còn ánh sáng trên tờ giấy chuyển sang hơi vàng. Càng thêm nhiều sữa, ánh sáng trên giấy càng ngả cam và mờ hơn, và trong hộp, ánh sáng ở phần dưới, xa đèn pin, trông vàng hơn."
        ],
        [
          "p",
          "Ánh xanh nhìn thấy từ bên cạnh rất nhạt và có thể khó nhận ra. Nó phụ thuộc vào lượng sữa bạn dùng và màu ánh sáng của đèn pin, nên hãy bắt đầu với rất ít sữa và thêm từ từ. Nếu quá nhiều sữa, cả hộp nước chỉ trông trắng đục. Điều khác biệt đó cũng được giải thích ở phần dưới."
        ],
        [
          "note",
          "<strong>An toàn</strong>: không nhìn thẳng vào đèn pin và không chiếu đèn vào mắt bất kỳ ai. Không bao giờ nhìn thẳng vào mặt trời, kể cả lúc hoàng hôn. Nếu dùng đèn pin điện thoại, hãy giữ điện thoại cao hơn hộp một chút để nó không chạm vào nước hoặc rơi xuống nước, và lau ngay nước bị đổ bằng khăn. Cẩn thận khi dùng hộp thủy tinh. Không uống nước pha sữa; hãy đổ đi sau khi làm xong."
        ],
        [
          "h2",
          "Điều gì đã xảy ra?"
        ],
        [
          "p",
          "Khi ánh sáng đang đi trong nước hoặc không khí gặp những hạt rất nhỏ, một phần ánh sáng rời khỏi hướng ban đầu và tỏa ra mọi phía. Hiện tượng này gọi là <strong>tán xạ</strong>. Ánh sáng bị tán xạ không mất đi; chỉ có hướng của nó thay đổi. Vì vậy tán xạ khác với sự hấp thụ, khi ánh sáng biến mất vào trong vật chất, và cũng khác với sự phản xạ của gương nhẵn, vốn gửi ánh sáng trở lại theo một hướng xác định (<a href=\"/vi/learn/reflection/\">sự phản xạ ánh sáng</a>)."
        ],
        [
          "p",
          "Nước trong hầu như không có hạt nào để tán xạ ánh sáng, nên ánh sáng đi thẳng qua mà không lọt ra hai bên. Đó là lý do bạn không thấy chùm sáng từ bên cạnh. Sữa chứa đầy những hạt nhỏ li ti, như giọt chất béo và cụm protein, và chúng tán xạ ánh sáng ra hai bên vào mắt bạn. Ánh sáng xanh dương bị tán xạ nhiều hơn các màu khác, nên nhìn từ bên cạnh trông hơi xanh, còn ánh sáng đi thẳng qua được thì đã mất bớt phần xanh dương và còn lại màu vàng hoặc cam."
        ],
        [
          "h3",
          "Vì sao ánh sáng xanh dương bị tán xạ nhiều hơn"
        ],
        [
          "p",
          "Các phân tử nitơ và oxy tạo nên không khí nhỏ hơn bước sóng ánh sáng hơn một nghìn lần. Những hạt nhỏ hơn bước sóng rất nhiều tán xạ ánh sáng có bước sóng ngắn mạnh hơn hẳn. Mức độ tán xạ tỉ lệ nghịch với lũy thừa bậc bốn của bước sóng: nếu bước sóng giảm một nửa, ánh sáng bị tán xạ nhiều gấp 2 × 2 × 2 × 2 = 16 lần. Hiện tượng này gọi là <strong>tán xạ Rayleigh</strong>, theo tên nhà khoa học người Anh Lord Rayleigh."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-vi.svg",
            "alt": "Hình: các cột so sánh mức độ các phân tử không khí tán xạ ánh sáng của từng màu (bước sóng). Lấy ánh sáng đỏ 700 nm là 1 thì 650 nm khoảng 1,3, 600 nm khoảng 1,9, 550 nm khoảng 2,6, 500 nm khoảng 3,8, ánh sáng xanh dương 450 nm khoảng 5,9 và ánh sáng tím 400 nm khoảng 9,4. Bước sóng càng ngắn, ánh sáng càng bị tán xạ nhiều. Các giá trị được tính từ quy luật mức độ tán xạ tỉ lệ nghịch với lũy thừa bậc bốn của bước sóng.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Như biểu đồ cho thấy, ánh sáng xanh dương khoảng 450 nm bị tán xạ nhiều gấp khoảng 5,9 lần ánh sáng đỏ khoảng 700 nm. Ánh sáng mặt trời là ánh sáng trắng gồm nhiều màu (<a href=\"/vi/learn/dispersion/\">sự tán sắc ánh sáng</a>), và khi đi qua không khí, phần xanh dương trong hỗn hợp đó là phần tỏa ra hai bên nhiều nhất."
        ],
        [
          "h3",
          "Vì sao bầu trời màu xanh"
        ],
        [
          "p",
          "Khi bạn nhìn vào bất kỳ phần nào của bầu trời không có mặt trời, ánh sáng tới mắt bạn là ánh sáng mặt trời đã được các phân tử không khí khắp bầu trời tán xạ về phía bạn. Ánh sáng tán xạ đó chứa nhiều màu xanh dương nhất, nên cả bầu trời trông xanh. Nếu không khí không tán xạ ánh sáng, mặt trời vẫn sáng nhưng phần còn lại của bầu trời sẽ tối, ngay cả vào ban ngày."
        ],
        [
          "h3",
          "Ánh sáng tím còn bị tán xạ nhiều hơn, vậy sao bầu trời không có màu tím?"
        ],
        [
          "p",
          "Trên biểu đồ, ánh sáng tím bị tán xạ còn nhiều hơn ánh sáng xanh dương. Thế nhưng bầu trời không trông tím, vì một vài lý do. Thứ nhất, ánh sáng mặt trời chứa ít màu tím hơn màu xanh dương. Thứ hai, mắt chúng ta kém nhạy với màu tím hơn (<a href=\"/vi/learn/color-vision/\">mắt nhìn thấy màu sắc như thế nào</a>). Thứ ba, ánh sáng từ bầu trời không chỉ có tím và xanh dương mà còn lẫn một ít xanh lá, vàng và đỏ, nên với mắt chúng ta, nó trông như màu xanh da trời nhạt."
        ],
        [
          "h3",
          "Vì sao hoàng hôn màu đỏ"
        ],
        [
          "p",
          "Vào buổi sáng sớm và buổi chiều, khi mặt trời ở gần đường chân trời, ánh sáng của nó tới chúng ta theo một đường dài, xiên qua không khí. Đường đi đó dài hơn nhiều so với khi mặt trời ở trên cao, có thể dài gấp vài chục lần khi mặt trời nằm ngay trên đường chân trời. Trên đường đi, gần như toàn bộ phần xanh dương của ánh sáng bị tán xạ ra hai bên, và phần còn lại chủ yếu là ánh sáng cam và đỏ, vốn ít bị tán xạ hơn. Vì thế mặt trời lúc lặn, và những đám mây được nó chiếu sáng, trông có màu đỏ. Điều này giống với những gì bạn thấy trong thí nghiệm, khi ánh sáng trên tờ giấy dưới hộp ngày càng cam đậm hơn lúc bạn thêm sữa. Ánh sáng gặp càng nhiều hạt tán xạ trên đường đi thì càng mất nhiều màu xanh dương."
        ],
        [
          "h3",
          "Vì sao mây màu trắng"
        ],
        [
          "p",
          "Các giọt nước trong mây lớn hơn phân tử không khí rất nhiều, lớn gấp hàng chục lần bước sóng ánh sáng. Những hạt lớn như vậy không chọn riêng một màu nào; chúng tán xạ mọi màu gần như đều nhau. Ánh sáng tán xạ vẫn chứa đủ các màu trộn đều với nhau, nên mây trông màu trắng. Khi đám mây rất dày, ánh sáng bị tán xạ nhiều lần bên trong và phần lớn đi ngược lên trên thay vì xuống dưới, nên mặt dưới của đám mây trông màu xám. Khi bạn thêm quá nhiều sữa trong thí nghiệm và nước trông trắng đục, ánh sáng cũng bị nhiều hạt tán xạ đi tán xạ lại, làm các màu trộn đều theo cùng một cách."
        ],
        [
          "h3",
          "Trên Mặt Trăng bầu trời màu đen"
        ],
        [
          "p",
          "Mặt Trăng hầu như không có không khí. Không có gì tán xạ ánh sáng nên bầu trời trông đen ngay cả vào ban ngày, và mặt trời trông như một chiếc đĩa sáng chói giữa bầu trời đen. Những bức ảnh chụp ngoài vũ trụ cũng cho thấy bầu trời đen vì cùng lý do đó."
        ],
        [
          "h3",
          "Những nhầm lẫn thường gặp"
        ],
        [
          "p",
          "Bầu trời không xanh vì không khí có màu xanh. Không khí không có màu; nó chỉ tán xạ nhiều ánh sáng xanh dương. Nói rằng không khí phản xạ ánh sáng xanh dương cũng không hẳn đúng: các phân tử không khí không gửi ánh sáng trở lại theo một hướng như gương, mà tỏa nó ra mọi phía. Bầu trời cũng không xanh vì phản chiếu màu biển. Bầu trời trên sa mạc, cách xa mọi vùng biển, cũng có màu xanh."
        ],
        [
          "h2",
          "Bạn gặp ở đâu"
        ],
        [
          "ul",
          [
            "<strong>Núi ở xa</strong>: ngọn núi càng xa trông càng xanh nhạt và mờ, vì ánh sáng xanh dương do toàn bộ lớp không khí giữa bạn và ngọn núi tán xạ được cộng thêm vào những gì bạn nhìn thấy.",
            "<strong>Mặt trời buổi trưa và buổi chiều</strong>: mặt trời giữa trưa chiếu sáng trắng, nhưng khi hạ xuống gần đường chân trời thì trông màu cam hoặc đỏ, vì ánh sáng của nó đi qua những quãng không khí dài ngắn khác nhau.",
            "<strong>Những ngày nhiều bụi hoặc khói mù</strong>: bầu trời trông trắng đục hoặc hơi vàng thay vì xanh, vì các hạt bụi, lớn hơn phân tử không khí, tán xạ nhiều màu cùng lúc.",
            "<strong>Khói cháy rừng</strong>: khi khói dày lan rộng, mặt trời có thể trông như một chiếc đĩa đỏ ngay cả giữa trưa. Các hạt khói tán xạ hoặc chặn lại nhiều ánh sáng xanh dương hơn, để lại phần màu đỏ.",
            "<strong>Trái Đất nhìn từ vũ trụ</strong>: trong những bức ảnh Trái Đất chụp từ vũ trụ, có một dải xanh mỏng nằm giữa màu đen của vũ trụ và hành tinh. Dải đó chính là lớp không khí đang tán xạ ánh sáng mặt trời."
          ]
        ],
        [
          "h2",
          "Trong trò chơi"
        ],
        [
          "p",
          "Luật giải đố trong PRISM, trò chơi giải đố ánh sáng của A Driven, không tính đến tán xạ. Câu chuyện của trò chơi có nhắc đến ánh sáng bị tán xạ trong sương mù, nhưng đó chỉ là bối cảnh; nó không ảnh hưởng gì đến ánh sáng trên bàn chơi. Trên bàn chơi, chỉ các mảnh ghép mới làm thay đổi hướng đi của tia sáng."
        ],
        [
          "p",
          "Điểm chung duy nhất giữa trang này và trò chơi là ý tưởng ánh sáng truyền theo đường thẳng khi không có gì cản đường. Ý tưởng đó được trình bày ở trang <a href=\"/vi/learn/straight-light/\">ánh sáng truyền thẳng và bóng</a>, và bạn có thể tự mình theo dõi đường đi của ánh sáng trong trò chơi ở <a href=\"/vi/daily/\">câu đố ánh sáng mỗi ngày</a>."
        ]
      ],
      "check": [
        {
          "q": "Vì sao bầu trời trông có màu xanh?",
          "a": "Khi bạn nhìn lên phần bầu trời không có mặt trời, ánh sáng tới mắt bạn không đi thẳng từ mặt trời. Đó là ánh sáng mặt trời đã được các phân tử không khí ở đó tán xạ sang ngang về phía bạn. Các phân tử không khí tán xạ ánh sáng xanh dương đặc biệt mạnh, nên ánh sáng đó chứa nhiều màu xanh dương và bầu trời trông xanh."
        },
        {
          "q": "Ánh sáng tím bị tán xạ còn nhiều hơn ánh sáng xanh dương, vậy sao bầu trời không có màu tím?",
          "a": "Ánh sáng mặt trời chứa ít màu tím hơn màu xanh dương, và mắt chúng ta kém nhạy với màu tím hơn. Ánh sáng từ bầu trời cũng lẫn một ít các màu khác, nên trông như màu xanh da trời nhạt."
        },
        {
          "q": "Vì sao mặt trời và bầu trời trông đỏ vào lúc hoàng hôn?",
          "a": "Khi mặt trời ở thấp, ánh sáng của nó đi qua một quãng không khí dài hơn nhiều. Trên đường đi, phần lớn phần xanh dương bị tán xạ ra hai bên, và ánh sáng cam và đỏ, vốn ít bị tán xạ hơn, là phần tới được mắt chúng ta."
        },
        {
          "q": "Vì sao mây có màu trắng chứ không phải màu xanh?",
          "a": "Giọt nước trong mây lớn hơn bước sóng ánh sáng rất nhiều, nên chúng tán xạ mọi màu gần như đều nhau. Ánh sáng tán xạ chứa đủ các màu trộn đều, nên trông màu trắng."
        },
        {
          "q": "Vì sao trên Mặt Trăng bầu trời màu đen vào ban ngày?",
          "a": "Mặt Trăng hầu như không có không khí để tán xạ ánh sáng. Vì không có ánh sáng tán xạ nào đi vào mắt bạn, phần bầu trời không có mặt trời trông đen ngay cả khi mặt trời đang chiếu sáng."
        }
      ],
      "differs": [
        "Bàn chơi không có phân tử không khí hay hạt nào tán xạ ánh sáng. Tia sáng đi qua các ô trống vẫn là một đường duy nhất và hoàn toàn không lọt ra hai bên.",
        "Khi tia sáng chỉ đi qua các ô trống, màu của nó không bao giờ đổi dù đi xa đến đâu; chỉ những mảnh ghép như kính lọc và lăng kính mới làm nó thay đổi.",
        "Trong trò chơi, phần xanh dương của tia sáng chỉ đơn giản là có hoặc không; không bao giờ có một nửa. Ngoài đời thực, tán xạ mạnh dần lên một cách liên tục khi bước sóng ngắn lại, và ánh sáng xanh dương yếu đi từng chút một khi ánh sáng đi qua không khí, nên màu sắc chuyển dần sang màu hoàng hôn.",
        "Trò chơi vẽ tia sáng thành những đường trên màn hình. Ngoài đời thực, bạn chỉ thấy được chùm sáng từ bên cạnh khi có thứ gì đó như bụi hay giọt nước tán xạ một phần ánh sáng của nó về phía mắt bạn."
      ]
    },
    'tr': {
      "title": "Işığın saçılması",
      "seoTitle": "Gökyüzü neden mavi? Işığın saçılması ve gün batımı | PRISM",
      "subtitle": "Sütlü su ve el feneri deneyi · ek konu",
      "desc": "Gökyüzü neden mavi, gün batımı neden kırmızı, bulutlar neden beyaz? Saçılmayı kendi gözünle görmek için birkaç damla süt katılmış suya el feneri tut ve mavi ışığın neden kırmızı ışıktan çok daha fazla saçıldığını öğren.",
      "definition": "Işığın saçılması, ışığın hava moleküllerine ya da toz veya su damlacıkları gibi küçük parçacıklara çarpıp asıl yolundan çıkarak birçok yöne dağılmasıdır. Gökyüzü mavi görünür, çünkü hava molekülleri kısa dalga boylu mavi ışığı uzun dalga boylu kırmızı ışıktan çok daha fazla saçar; böylece gökyüzünün her yanına saçılan mavi ışık gözümüze ulaşır.",
      "level": "ilkokul üst sınıflardan ortaokula",
      "minutes": "20 dakika",
      "materials": "Düz ve dik kenarlı şeffaf bir kap (şeffaf, köşeli bir plastik kutu ya da cam kavanoz; yaklaşık 15 cm yüksekliğinde olursa iyi olur), su, biraz süt, karıştırmak için bir kaşık, beyaz ışıklı bir el feneri (telefon feneri de olur), bir beyaz kâğıt, bir havlu ve karartılabilen bir oda.",
      "curriculum": "Kore müfredatında yalnızca ışığın saçılmasına ayrılmış bir kazanım bulamadık; bu yüzden bu sayfayı ek bir etkinlik olarak kullanabilirsin. Sayfa, ışık ve renk konusunun, özellikle cisimlerin rengi ve ışığın dispersiyonunun ardından iyi gider. Bu bilgi Kore müfredatına göndermedir; konunun senin müfredatında nasıl yer aldığı farklı olabilir.",
      "body": [
        [
          "h2",
          "Küçük bir deney"
        ],
        [
          "p",
          "Berrak suyu ve biraz sütle bulanıklaşmış suyu, ikisinin içinden de el feneri tutarak karşılaştıracaksın. Masaya bir havlu ser, üzerine beyaz kâğıdı koy ve şeffaf kabı kâğıdın üzerine dik olarak yerleştir. El fenerini kabın açık ağzından aşağıya doğru tut; böylece ışık suyun içinden yukarıdan aşağıya geçer ve kabın altındaki beyaz kâğıda düşer."
        ],
        [
          "ol",
          [
            "Kabı suyla doldur. Odanın ışığını kapat ve el fenerini yukarıdan kabın içine doğru tut. Su içindeki ışık demetinin yandan nasıl göründüğünü ve alttaki beyaz kâğıda düşen ışığın rengini not et.",
            "İki üç damla süt ekle ve kaşıkla yavaşça karıştır. Suyun yalnızca çok az bulanık görünmesi yeterli.",
            "Işığı yeniden tut ve kaba yandan bak. Işığın yolunu görebiliyor musun? Ne renk? Fenere yakın olan üst kısmı, daha uzaktaki alt kısımla karşılaştır.",
            "Kabın altındaki kâğıda düşen ışığın rengini 1. adımda gördüğünle karşılaştır.",
            "Her seferinde birkaç damla süt ekle ve her eklemeden sonra 3. ve 4. adımları tekrarla."
          ]
        ],
        [
          "p",
          "Genellikle şunu görürsün. Berrak suda ışık demeti yandan neredeyse görünmez ve beyaz ışık kâğıda değişmeden ulaşır. Biraz süt eklenince demet yandan görünmeye başlar ve hafif mavimsi bir renk alır; kâğıttaki ışık ise sarımsı olur. Ne kadar çok süt eklersen kâğıttaki ışık o kadar turuncu ve sönük olur; kabın içinde de fenerden uzak olan alt kısımda ışık daha sarı görünür."
        ],
        [
          "p",
          "Yandan görülen mavimsi renk çok hafiftir ve fark etmesi zor olabilir. Bu, ne kadar süt kullandığına ve el fenerinin ışığının rengine bağlıdır; bu yüzden çok az sütle başla ve yavaş yavaş ekle. Süt fazla olursa bütün su yalnızca beyaz görünür. Bu farkı da aşağıda açıklıyoruz."
        ],
        [
          "note",
          "<strong>Güvenlik</strong>: el fenerine doğrudan bakma ve ışığı kimsenin gözüne tutma. Gün batımında bile güneşe asla doğrudan bakma. Telefon feneri kullanıyorsan, telefonu suya değmeyecek ve içine düşmeyecek şekilde kabın biraz üzerinde tut ve dökülen suyu hemen havluyla sil. Cam kabı dikkatli kullan. Sütlü suyu içme; işin bitince dök."
        ],
        [
          "h2",
          "Ne oldu?"
        ],
        [
          "p",
          "Su ya da hava içinde ilerleyen ışık çok küçük parçacıklarla karşılaşınca, ışığın bir kısmı asıl yönünden çıkar ve her yöne yayılır. Buna <strong>saçılma</strong> denir. Saçılan ışık tükenmez; yalnızca yönü değişir. Bu yüzden saçılma, ışığın bir maddenin içinde yok olduğu soğurmadan da, ışığı belirli bir yöne geri gönderen düz bir aynanın yansıtmasından da farklıdır (<a href=\"/tr/learn/reflection/\">ışığın yansıması</a>)."
        ],
        [
          "p",
          "Berrak suda ışığı saçacak neredeyse hiç parçacık yoktur, bu yüzden ışık yanlara sızmadan dümdüz geçer. Demeti yandan görememenin nedeni budur. Süt ise yağ damlacıkları ve protein kümeleri gibi minik parçacıklarla doludur ve bu parçacıklar ışığı yanlara, gözüne doğru saçar. Mavi ışık öteki renklerden daha çok saçılır; bu yüzden yandan bakınca mavimsi görünür, dümdüz geçebilen ışık ise mavisinin bir kısmını yitirmiştir ve sarı ya da turuncu kalır."
        ],
        [
          "h3",
          "Mavi ışık neden daha çok saçılır"
        ],
        [
          "p",
          "Havayı oluşturan azot ve oksijen molekülleri, ışığın dalga boyundan bin kattan fazla küçüktür. Dalga boyundan çok daha küçük parçacıklar, kısa dalga boylarını çok daha güçlü saçar. Saçılmanın miktarı dalga boyunun dördüncü kuvvetiyle ters orantılıdır: dalga boyu yarıya inerse ışık 2 × 2 × 2 × 2 = 16 kat daha çok saçılır. Buna İngiliz bilim insanı Lord Rayleigh’in adından dolayı <strong>Rayleigh saçılması</strong> denir."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-tr.svg",
            "alt": "Şekil: hava moleküllerinin her renkteki (dalga boyundaki) ışığı ne kadar güçlü saçtığını karşılaştıran çubuklar. 700 nm kırmızı ışık 1 alınırsa 650 nm yaklaşık 1,3, 600 nm yaklaşık 1,9, 550 nm yaklaşık 2,6, 500 nm yaklaşık 3,8, 450 nm mavi ışık yaklaşık 5,9 ve 400 nm mor ışık yaklaşık 9,4 olur. Dalga boyu ne kadar kısaysa ışık o kadar çok saçılır. Değerler, saçılmanın gücünün dalga boyunun dördüncü kuvvetiyle ters orantılı olduğu kuraldan hesaplanmıştır.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Grafikte görüldüğü gibi, yaklaşık 450 nm’lik mavi ışık, yaklaşık 700 nm’lik kırmızı ışıktan yaklaşık 5,9 kat daha çok saçılır. Güneş ışığı birçok renkten oluşan beyaz ışıktır (<a href=\"/tr/learn/dispersion/\">ışığın dispersiyonu</a>) ve havadan geçerken bu karışımın en çok yanlara yayılan kısmı mavi uçtur."
        ],
        [
          "h3",
          "Gökyüzü neden mavi"
        ],
        [
          "p",
          "Gökyüzünün güneşten uzak herhangi bir yerine baktığında gözüne ulaşan ışık, gökyüzünün her yanındaki hava moleküllerinin sana doğru saçtığı güneş ışığıdır. Bu saçılmış ışıkta en çok mavi vardır, bu yüzden bütün gökyüzü mavi görünür. Hava ışığı saçmasaydı güneş parlak görünürdü ama gökyüzünün geri kalanı gündüz bile karanlık olurdu."
        ],
        [
          "h3",
          "Mor daha da çok saçılıyor, peki gökyüzü neden mor değil?"
        ],
        [
          "p",
          "Grafikte mor ışık maviden de çok saçılıyor. Yine de gökyüzü mor görünmez ve bunun birkaç nedeni vardır. Birincisi, güneş ışığında mor, maviden daha azdır. İkincisi, gözlerimiz mora karşı daha az duyarlıdır (<a href=\"/tr/learn/color-vision/\">göz renkleri nasıl görür</a>). Üçüncüsü, gökyüzünden gelen ışıkta yalnızca mor ve mavi değil, biraz da yeşil, sarı ve kırmızı karışmıştır; bu yüzden gözümüze açık gök mavisi görünür."
        ],
        [
          "h3",
          "Gün batımı neden kırmızı"
        ],
        [
          "p",
          "Sabah ve akşam, güneş ufka yakınken ışığı bize havanın içinden uzun ve eğik bir yol izleyerek ulaşır. Bu yol, güneşin yüksekte olduğu zamandan çok daha uzundur; güneş tam ufuktayken birkaç on kat daha uzun olabilir. Yol boyunca ışığın mavi ucunun neredeyse tamamı yanlara saçılır ve geriye çoğunlukla daha az saçılan turuncu ve kırmızı ışık kalır. Bu yüzden batan güneş ve onun aydınlattığı bulutlar kırmızı görünür. Bu, deneyde gördüğün şeyle aynıdır: süt ekledikçe kabın altındaki kâğıttaki ışık daha koyu turuncu oluyordu. Işık yolda ne kadar çok saçıcı parçacıkla karşılaşırsa o kadar çok mavi yitirir."
        ],
        [
          "h3",
          "Bulutlar neden beyaz"
        ],
        [
          "p",
          "Bulutlardaki su damlacıkları hava moleküllerinden çok daha büyüktür, ışığın dalga boyundan onlarca kat büyüktür. Bu kadar büyük parçacıklar tek bir renk seçmez; bütün renkleri aşağı yukarı eşit saçar. Saçılan ışık bütün renkleri dengeli bir karışım hâlinde taşımaya devam eder, bu yüzden bulutlar beyaz görünür. Bulut çok kalın olduğunda ışık içinde defalarca saçılır ve büyük bir kısmı aşağı inmek yerine yukarı geri döner; bu yüzden bulutun alt yüzü gri görünür. Deneyde fazla süt ekleyip su beyaz göründüğünde de ışık birçok parçacık tarafından tekrar tekrar saçılıyor ve renkler aynı şekilde eşit biçimde karışıyordu."
        ],
        [
          "h3",
          "Ay’da gökyüzü siyahtır"
        ],
        [
          "p",
          "Ay’da neredeyse hiç hava yoktur. Işığı saçacak bir şey olmadığı için gökyüzü gündüz bile siyah görünür ve güneş, siyah gökyüzünde göz kamaştırıcı bir disk gibi görünür. Uzayda çekilen fotoğraflarda gökyüzünün siyah görünmesinin nedeni de aynıdır."
        ],
        [
          "h3",
          "Sık yapılan karışıklıklar"
        ],
        [
          "p",
          "Gökyüzü, hava mavi olduğu için mavi değildir. Havanın rengi yoktur; yalnızca çok fazla mavi ışık saçar. Havanın mavi ışığı yansıttığını söylemek de tam doğru değildir: hava molekülleri ışığı bir ayna gibi tek bir yöne geri göndermez, her yöne yayar. Gökyüzü denizi yansıttığı için de mavi değildir. Denizlerden çok uzaktaki bir çölün üzerindeki gökyüzü de mavidir."
        ],
        [
          "h2",
          "Nerede görürsün"
        ],
        [
          "ul",
          [
            "<strong>Uzaktaki dağlar</strong>: bir dağ ne kadar uzaktaysa o kadar mavimsi ve soluk görünür, çünkü seninle dağ arasındaki bütün havanın saçtığı mavi ışık gördüğüne eklenir.",
            "<strong>Öğle ve akşam güneşi</strong>: öğle güneşi beyaz parlar ama ufka yaklaştığında turuncu ya da kırmızı görünür, çünkü ışığı farklı uzunlukta bir hava katmanından geçer.",
            "<strong>Tozlu ya da puslu günler</strong>: gökyüzü mavi yerine süt beyazı ya da sarımsı görünür, çünkü hava moleküllerinden büyük olan toz parçacıkları birçok rengi birlikte saçar.",
            "<strong>Orman yangını dumanı</strong>: yoğun duman yayıldığında güneş öğle vaktinde bile kırmızı bir disk gibi görünebilir. Duman parçacıkları mavi ışığın daha çoğunu saçar ya da engeller ve geriye kırmızı uç kalır.",
            "<strong>Uzaydan Dünya</strong>: uzaydan çekilen Dünya fotoğraflarında uzayın siyahıyla gezegen arasında ince mavi bir şerit vardır. Bu şerit, güneş ışığını saçan hava katmanıdır."
          ]
        ],
        [
          "h2",
          "Oyunda"
        ],
        [
          "p",
          "A Driven’ın ışık bulmacası PRISM’in bulmaca kuralları saçılmayı hesaplamaz. Oyunun hikâyesinde siste saçılan ışıktan söz edilir, ama bu yalnızca bir arka plandır; tahtadaki ışığa hiçbir etkisi yoktur. Tahtada bir ışının nereye gideceğini yalnızca parçalar değiştirir."
        ],
        [
          "p",
          "Bu sayfanın oyunla paylaştığı tek nokta, önünde engel olmadığında ışığın düz bir çizgide ilerlediği fikridir. Bu fikir <a href=\"/tr/learn/straight-light/\">ışığın doğrusal yayılması ve gölgeler</a> sayfasında anlatılıyor; ışığın oyundaki yolunu <a href=\"/tr/daily/\">günün bulmacası</a> ile kendin izleyebilirsin."
        ]
      ],
      "check": [
        {
          "q": "Gökyüzü neden mavi görünür?",
          "a": "Gökyüzünün güneşten uzak bir yerine baktığında gözüne ulaşan ışık doğrudan güneşten gelmez. O ışık, oradaki hava moleküllerinin yana, sana doğru saçtığı güneş ışığıdır. Hava molekülleri mavi ışığı özellikle güçlü saçar; bu yüzden o ışıkta çok mavi vardır ve gökyüzü mavi görünür."
        },
        {
          "q": "Mor ışık maviden de çok saçılıyor; peki gökyüzü neden mor değil?",
          "a": "Güneş ışığında mor, maviden daha azdır ve gözlerimiz mora karşı daha az duyarlıdır. Gökyüzünden gelen ışığa biraz da öteki renkler karışmıştır, bu yüzden açık gök mavisi görünür."
        },
        {
          "q": "Gün batımına doğru güneş ve gökyüzü neden kırmızı görünür?",
          "a": "Güneş alçaktayken ışığı havanın içinde çok daha uzun bir yol geçer. Yolda mavi ucun büyük kısmı yanlara saçılır ve gözümüze ulaşan, daha az saçılan turuncu ve kırmızı ışık olur."
        },
        {
          "q": "Bulutlar neden mavi değil de beyazdır?",
          "a": "Bulut damlacıkları ışığın dalga boyundan çok daha büyüktür, bu yüzden bütün renkleri aşağı yukarı eşit saçar. Saçılan ışıkta bütün renkler eşit biçimde karışmıştır, bu yüzden beyaz görünür."
        },
        {
          "q": "Ay’da gündüz gökyüzü neden siyahtır?",
          "a": "Ay’da ışığı saçacak neredeyse hiç hava yoktur. Gözüne saçılmış ışık gelmediği için güneş doğmuş olsa bile gökyüzünün güneşten uzak kısmı siyah görünür."
        }
      ],
      "differs": [
        "Oyun tahtasında ışığı saçacak hava molekülleri ya da parçacıklar yoktur. Boş karelerden geçen bir ışın tek bir çizgi olarak kalır ve yanlara hiç sızmaz.",
        "Bir ışın yalnızca boş karelerden geçtiği sürece, ne kadar uzağa giderse gitsin rengi hiç değişmez; onu yalnızca filtreler ve prizmalar gibi parçalar değiştirir.",
        "Oyunda bir ışının mavi kısmı ya vardır ya yoktur; hiçbir zaman yarım değildir. Gerçek hayatta dalga boyu kısaldıkça saçılma kesintisiz biçimde güçlenir ve ışık havadan geçerken mavi ışık azar azar zayıflar; bu yüzden renk yavaş yavaş gün batımı renklerine doğru kayar.",
        "Oyun ışınları ekranda çizgiler olarak çizer. Gerçek hayatta bir ışık demetini yandan ancak toz ya da su damlacıkları gibi bir şey ışığının bir kısmını gözüne doğru saçtığında görebilirsin."
      ]
    },
    'ru': {
      "title": "Рассеяние света",
      "seoTitle": "Почему небо голубое? Рассеяние света, закат и облака | PRISM",
      "subtitle": "Опыт с молочной водой и фонариком · дополнительный материал",
      "desc": "Почему небо голубое, закат красный, а облака белые? Посветите фонариком сквозь воду с несколькими каплями молока, чтобы увидеть рассеяние своими глазами, и узнайте, почему синий свет рассеивается гораздо сильнее красного.",
      "definition": "Рассеяние света – это явление, при котором свет встречает молекулы воздуха или мелкие частицы, например пылинки или капельки воды, и отклоняется от своего первоначального пути во многие стороны. Небо выглядит голубым, потому что молекулы воздуха рассеивают синий свет с короткой длиной волны гораздо сильнее, чем красный свет с длинной длиной волны, и синий свет, рассеянный по всему небу, попадает нам в глаза.",
      "level": "от старших классов начальной школы до основной школы",
      "minutes": "20 минут",
      "materials": "Прозрачная ёмкость с плоскими прямыми стенками (прозрачная квадратная пластиковая коробка или стеклянная банка, лучше высотой около 15 см), вода, немного молока, ложка для размешивания, фонарик с белым светом (подойдёт и фонарик телефона), лист белой бумаги, полотенце и комната, которую можно затемнить.",
      "curriculum": "Мы не нашли в программе Южной Кореи требования, посвящённого именно рассеянию света, поэтому материал можно использовать как дополнительное задание. Он хорошо продолжает тему света и цвета, особенно цвета предметов и дисперсии света. Речь здесь о программе Южной Кореи; то, как эта тема стоит в вашей программе, может отличаться.",
      "body": [
        [
          "h2",
          "Небольшой опыт"
        ],
        [
          "p",
          "Вы сравните чистую воду и слегка помутневшую от молока воду, посветив сквозь каждую фонариком. Расстелите на столе полотенце, положите на него белую бумагу и поставьте на бумагу прозрачную ёмкость. Светите фонариком сверху вниз через открытый верх ёмкости, чтобы свет проходил сквозь воду сверху вниз и падал на белую бумагу под ёмкостью."
        ],
        [
          "ol",
          [
            "Налейте в ёмкость воду. Выключите свет в комнате и посветите фонариком в ёмкость сверху. Запишите, как выглядит луч в воде сбоку и какого цвета свет на белой бумаге внизу.",
            "Добавьте две-три капли молока и осторожно размешайте ложкой. Вода должна стать лишь чуть-чуть мутной.",
            "Снова посветите и посмотрите на ёмкость сбоку. Виден ли путь света? Какого он цвета? Сравните верх, рядом с фонариком, и низ, подальше от него.",
            "Сравните цвет света на бумаге под ёмкостью с тем, что вы видели в шаге 1.",
            "Добавляйте молоко по нескольку капель и каждый раз повторяйте шаги 3 и 4."
          ]
        ],
        [
          "p",
          "Обычно вы увидите вот что. В чистой воде луч сбоку почти не виден, а белый свет доходит до бумаги без изменений. С небольшим количеством молока луч становится заметен сбоку и приобретает слабый голубоватый оттенок, а свет на бумаге желтеет. Чем больше молока вы добавляете, тем оранжевее и тусклее становится свет на бумаге, а внутри ёмкости свет внизу, вдали от фонарика, выглядит желтее."
        ],
        [
          "p",
          "Голубоватый оттенок сбоку очень слабый, и его бывает трудно заметить. Он зависит от количества молока и от цвета света фонарика, поэтому начните с совсем малого количества и добавляйте понемногу. Если молока слишком много, вся вода просто кажется белой. Эта разница тоже объясняется ниже."
        ],
        [
          "note",
          "<strong>Безопасность</strong>: не смотрите прямо в фонарик и не светите им никому в глаза. Никогда не смотрите прямо на солнце, даже на закате. Если вы пользуетесь фонариком телефона, держите телефон чуть выше ёмкости, чтобы он не коснулся воды и не упал в неё, а пролитую воду сразу вытирайте полотенцем. Со стеклянной ёмкостью обращайтесь осторожно. Не пейте воду с молоком, после опыта вылейте её."
        ],
        [
          "h2",
          "Что произошло"
        ],
        [
          "p",
          "Когда свет, идущий в воде или воздухе, встречает очень мелкие частицы, часть его уходит с первоначального направления и разлетается во все стороны. Это называется <strong>рассеянием</strong>. Рассеянный свет не расходуется, меняется только его направление. Этим рассеяние отличается от поглощения, при котором свет исчезает в веществе, и от отражения гладким зеркалом, которое отправляет свет обратно в одном определённом направлении (<a href=\"/ru/learn/reflection/\">отражение света</a>)."
        ],
        [
          "p",
          "В чистой воде почти нет частиц, которые могли бы рассеивать свет, поэтому свет проходит прямо, не уходя в стороны. Вот почему луч не виден сбоку. В молоке полно крошечных частиц, например капелек жира и комочков белка, и они рассеивают свет в стороны, прямо вам в глаза. Синий свет рассеивается сильнее остальных цветов, поэтому сбоку вода кажется голубоватой, а свет, прошедший насквозь, теряет часть синего и остаётся жёлтым или оранжевым."
        ],
        [
          "h3",
          "Почему синий свет рассеивается сильнее"
        ],
        [
          "p",
          "Молекулы азота и кислорода, из которых состоит воздух, более чем в тысячу раз меньше длины волны света. Частицы, гораздо меньшие длины волны, намного сильнее рассеивают свет с короткой длиной волны. Сила рассеяния обратно пропорциональна четвёртой степени длины волны: если длина волны уменьшается вдвое, свет рассеивается в 2 × 2 × 2 × 2 = 16 раз сильнее. Это называют <strong>рэлеевским рассеянием</strong> в честь британского учёного лорда Рэлея."
        ],
        [
          "img",
          {
            "src": "/img/learn/rayleigh-scattering-ru.svg",
            "alt": "Рисунок: столбики, которые сравнивают, насколько сильно молекулы воздуха рассеивают свет каждого цвета (длины волны). Если принять красный свет 700 нм за 1, то для 650 нм получается около 1,3, для 600 нм около 1,9, для 550 нм около 2,6, для 500 нм около 3,8, для синего света 450 нм около 5,9, а для фиолетового света 400 нм около 9,4. Чем короче длина волны, тем сильнее рассеивается свет. Значения рассчитаны по правилу: сила рассеяния обратно пропорциональна четвёртой степени длины волны.",
            "w": 640,
            "h": 340
          }
        ],
        [
          "p",
          "Как видно на диаграмме, синий свет с длиной волны около 450 нм рассеивается примерно в 5,9 раза сильнее, чем красный свет около 700 нм. Солнечный свет – это белый свет, состоящий из многих цветов (<a href=\"/ru/learn/dispersion/\">дисперсия света</a>), и когда он проходит сквозь воздух, сильнее всего в стороны расходится синяя часть этой смеси."
        ],
        [
          "h3",
          "Почему небо голубое"
        ],
        [
          "p",
          "Когда вы смотрите на любой участок неба в стороне от солнца, в глаза попадает солнечный свет, который молекулы воздуха по всему небу рассеяли в вашу сторону. В этом рассеянном свете больше всего синего, поэтому всё небо выглядит голубым. Если бы воздух не рассеивал свет, солнце было бы ярким, а остальное небо оставалось бы тёмным даже днём."
        ],
        [
          "h3",
          "Фиолетовый рассеивается ещё сильнее, почему же небо не фиолетовое?"
        ],
        [
          "p",
          "На диаграмме фиолетовый свет рассеивается даже сильнее синего. И всё же небо не кажется фиолетовым, и на то есть несколько причин. Во-первых, в солнечном свете фиолетового меньше, чем синего. Во-вторых, наши глаза менее чувствительны к фиолетовому (<a href=\"/ru/learn/color-vision/\">как глаз видит цвет</a>). В-третьих, свет неба состоит не только из фиолетового и синего: к нему примешано немного зелёного, жёлтого и красного, поэтому нашим глазам он кажется бледно-голубым."
        ],
        [
          "h3",
          "Почему закат красный"
        ],
        [
          "p",
          "Утром и вечером, когда солнце у горизонта, его свет доходит до нас по длинному наклонному пути сквозь воздух. Этот путь намного длиннее, чем когда солнце высоко, а когда солнце стоит прямо на горизонте, он длиннее в несколько десятков раз. По дороге почти вся синяя часть света рассеивается в стороны, и остаётся в основном оранжевый и красный свет, который рассеивается слабее. Поэтому заходящее солнце и освещённые им облака выглядят красными. Это то же самое, что вы видели в опыте: свет на бумаге под ёмкостью становился всё оранжевее по мере того, как вы добавляли молоко. Чем больше рассеивающих частиц свет встречает на пути, тем больше синего он теряет."
        ],
        [
          "h3",
          "Почему облака белые"
        ],
        [
          "p",
          "Капельки воды в облаках гораздо крупнее молекул воздуха, в десятки раз больше длины волны света. Такие крупные частицы не выбирают какой-то один цвет: они рассеивают все цвета примерно одинаково. В рассеянном свете по-прежнему есть все цвета в равновесной смеси, поэтому облака выглядят белыми. Если облако очень толстое, свет внутри него рассеивается много раз, и значительная часть уходит обратно вверх, а не вниз, поэтому нижняя сторона облака кажется серой. Когда в опыте вы добавили слишком много молока и вода стала белой, свет так же снова и снова рассеивался множеством частиц, и цвета точно так же равномерно перемешивались."
        ],
        [
          "h3",
          "На Луне небо чёрное"
        ],
        [
          "p",
          "На Луне почти нет воздуха. Свет нечему рассеивать, поэтому небо там чёрное даже днём, а солнце выглядит ослепительным диском на чёрном небе. По той же причине на фотографиях, сделанных в космосе, небо чёрное."
        ],
        [
          "h3",
          "Частые ошибки"
        ],
        [
          "p",
          "Небо голубое не потому, что воздух голубой. У воздуха нет цвета, он просто сильно рассеивает синий свет. Сказать, что воздух отражает синий свет, тоже не совсем верно: молекулы воздуха не отправляют свет обратно в одну сторону, как зеркало, а рассылают его во все стороны. И небо голубое не потому, что в нём отражается море. Над пустыней, вдали от любого моря, небо тоже голубое."
        ],
        [
          "h2",
          "Примеры из жизни"
        ],
        [
          "ul",
          [
            "<strong>Далёкие горы</strong>: чем дальше гора, тем более голубоватой и бледной она кажется, потому что к тому, что вы видите, добавляется синий свет, рассеянный всем воздухом между вами и горой.",
            "<strong>Солнце в полдень и вечером</strong>: полуденное солнце светит белым, а опустившись к горизонту, кажется оранжевым или красным, потому что его свет проходит сквозь слой воздуха разной длины.",
            "<strong>Дни с пылью или дымкой</strong>: небо выглядит молочно-белым или желтоватым, а не голубым, потому что пылинки, которые крупнее молекул воздуха, рассеивают многие цвета вместе.",
            "<strong>Дым лесных пожаров</strong>: когда расходится густой дым, солнце даже в полдень может выглядеть красным диском. Частицы дыма сильнее рассеивают или задерживают синий свет, и остаётся красная часть.",
            "<strong>Земля из космоса</strong>: на снимках Земли из космоса между чернотой космоса и планетой видна тонкая голубая полоса. Эта полоса – слой воздуха, рассеивающий солнечный свет."
          ]
        ],
        [
          "h2",
          "В игре"
        ],
        [
          "p",
          "Правила головоломок в PRISM, световой головоломке от A Driven, рассеяние не рассчитывают. В сюжете игры упоминается свет, рассеивающийся в тумане, но это лишь фон: на свет на игровом поле он никак не влияет. На поле направление луча меняют только фигуры."
        ],
        [
          "p",
          "Единственное, что объединяет эту страницу с игрой, – идея о том, что свет идёт по прямой, если ему ничто не мешает. Эта идея разобрана на странице <a href=\"/ru/learn/straight-light/\">прямолинейное распространение света и тени</a>, а проследить путь света в игре самостоятельно можно в <a href=\"/ru/daily/\">головоломке дня</a>."
        ]
      ],
      "check": [
        {
          "q": "Почему небо выглядит голубым?",
          "a": "Когда вы смотрите на небо в стороне от солнца, свет, попадающий в глаза, идёт не прямо от солнца. Это солнечный свет, который молекулы воздуха там рассеяли вбок, в вашу сторону. Молекулы воздуха особенно сильно рассеивают синий свет, поэтому в этом свете много синего, и небо выглядит голубым."
        },
        {
          "q": "Фиолетовый свет рассеивается даже сильнее синего. Почему же небо не фиолетовое?",
          "a": "В солнечном свете фиолетового меньше, чем синего, а наши глаза менее чувствительны к фиолетовому. К свету неба к тому же примешано немного других цветов, поэтому он кажется бледно-голубым."
        },
        {
          "q": "Почему солнце и небо на закате выглядят красными?",
          "a": "Когда солнце низко, его свет проходит сквозь гораздо более длинный слой воздуха. По дороге большая часть синего рассеивается в стороны, и до наших глаз доходит оранжевый и красный свет, который рассеивается слабее."
        },
        {
          "q": "Почему облака белые, а не голубые?",
          "a": "Капельки в облаках гораздо больше длины волны света, поэтому они рассеивают все цвета примерно одинаково. В рассеянном свете все цвета равномерно перемешаны, поэтому он кажется белым."
        },
        {
          "q": "Почему на Луне днём небо чёрное?",
          "a": "На Луне почти нет воздуха, который рассеивал бы свет. Рассеянный свет не попадает вам в глаза, поэтому небо в стороне от солнца кажется чёрным, даже когда солнце светит."
        }
      ],
      "differs": [
        "На игровом поле нет молекул воздуха или частиц, которые рассеивали бы свет. Луч, проходящий через пустые клетки, остаётся одной линией и совсем не уходит в стороны.",
        "Пока луч проходит только через пустые клетки, его цвет не меняется, как бы далеко он ни шёл; изменить его могут только фигуры вроде светофильтров и призм.",
        "В игре синяя часть луча просто либо есть, либо нет; наполовину её не бывает. В жизни рассеяние плавно усиливается по мере уменьшения длины волны, а синий свет понемногу ослабевает, пока свет идёт сквозь воздух, поэтому цвет постепенно сдвигается к закатным оттенкам.",
        "Игра рисует лучи линиями на экране. В жизни луч света виден сбоку, только когда что-то вроде пыли или капелек воды рассеивает часть его света в сторону ваших глаз."
      ]
    },
  },
};
