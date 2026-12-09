/**
 * 개념 페이지 1/7 「빛의 반사」(`/learn/reflection/`)의 한·영 문구. 틀은 prism 저장소
 * `docs/OPTICS-SITE.md` 3절, 순서는 `docs/SITE-UX-PLAN.md` 5절 「개념」을 따른다.
 * 확인 문제(`check`)와 게임과 다른 점(`differs`)은 템플릿이 본문 뒤에 그리므로 `body`에
 * 되풀이하지 않는다.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - 거울의 자세: `src/engine/types.ts`의 `ORIENTATIONS.mirror = 2`("/"와 "\"),
 *   탭은 `src/engine/beam.ts`의 `rotatePiece`가 rot를 한 단계 순환시킨다. 두 자세를
 *   오가는 것이 곧 거울을 90도 돌리는 것이다.
 * - 꺾이는 방향: `beam.ts`의 `REFLECT` 표. "/"는 오른쪽→위, 왼쪽→아래, "\"는 오른쪽→아래,
 *   왼쪽→위. 네 방향 모두 반사하므로 게임의 거울은 **양면**이다. 빛을 흡수하지 않고 색도
 *   바꾸지 않는다. 벽·결정·광원은 닿은 빛을 흡수한다.
 * - 1챕터 판의 조각: `src/levels.demo.json`(체험판 = 1챕터 14판)에는 광원·거울·결정만 있다.
 * - 원리 카드: `/img/optics/{ko,en}-ch1.webp`, 둘 다 680×1084(PIL로 잼). 체험판도 같은
 *   카드를 띄운다(`src/game/optics.ts`에 IS_DEMO 분기 없음).
 *
 * ## 교육과정 (prism-site `worksheets/path-of-light.mjs` 머리 주석, prism `docs/WORKSHEETS.md` 4절)
 * - 초5~6: [6과02-01] 물체를 보려면 빛이 있어야 함, [6과02-02] 빛의 직진·반사·굴절 현상 관찰.
 *   각도 규칙은 다루지 않는다. 그래서 「무슨 일이 일어났나」는 현상으로만 쓰고, 입사각 = 반사각은
 *   「중학교」 절로 따로 뺐다.
 * - 중학교: [9과10-01] 빛의 반사·굴절 원리와 물체를 보는 과정을 빛의 경로로 나타내기(반사 법칙은
 *   여기), [9과10-02] 그 법칙으로 평면거울의 상 설명. 2026-11-10 검수에서 [9과10-02]로 잘못 적힌
 *   것을 바로잡았다(출처: 2차 자료 둘이 같은 원문을 인용. 고시 원문 대조는 아직).
 * - 성취기준 원문 문장은 옮기지 않고 다루는 내용만 적었다.
 * - 영어판은 NGSS 4-PS4-2, MS-PS4-2, 영국 KS2 Light, KS3 Light waves에 「connects to」로만 잇는다.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지(학습 페이지는 체험판으로 보낸다). 체험판은 「회원가입 없이」로 적었다.
 * - `articles/optics.mjs` 1장(앱 원리 카드 문구 그대로)의 문장. 이 페이지는 반사만 더 깊게
 *   새로 썼다. 카드 문구는 그림(img)으로만 보여 준다.
 * - 난반사·정반사라는 용어. 종이로 비춰 보는 관찰 한 문단만 두고, 게임이 이를 다룬다고
 *   쓰지 않는다.
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 * - 2026-12-03: 사용자 요청(「페이지 수 및 콘텐츠를 한국어랑 같게 해」)으로 일본어·중국어를 한국어와 같은 절·문단·
 *   확인 문제·「게임과 다른 점」 네 항목으로 채웠다(그전에는 줄인 판이었다). 교육과정 문단만 일본 学習指導要領
 *   (小3「光と音の性質」, 中1「光と音」)과 중국 课程标准(小学科学 「光」, 初中物理 八年级「光现象」)에 맞췄다.
 *   카드 alt의 목표 문구는 prism `src/game/optics.ts` goal의 ja·zh-Hans 문장 그대로다.
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 스페인 LOMLOE(초등 3주기 Conocimiento del Medio, ESO Física y Química)와
 *   프랑스 cycle 3·cycle 4·seconde(반사 법칙은 seconde 「Ondes et signaux」)에 「se relaciona con / en lien avec」로만 이었고,
 *   프랑스판 「중학교」 절 제목은 「Pour aller plus loin」으로 했다. 원리 카드는 게임이 두 언어를 지원하지 않아 영어 카드(en-ch1)를,
 *   반사 법칙 그림은 -es/-fr.svg를 쓴다.
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 인도네시아 Kurikulum Merdeka(IPAS SD fase C, IPA SMP fase D),
 *   독일 주별 Lehrplan(Sachunterricht, Sek. I Physik Optik), 브라질 BNCC(Ciências anos iniciais·finais, 성취 코드는 적지 않음)에 「berkaitan dengan /
 *   im Zusammenhang / relaciona-se」로만 이었다. 「중학교」 절 제목은 「SMP / Sekundarstufe I / Anos finais」. 원리 카드는 영어 카드(en-ch1), 그림은 -id/-de/-pt-BR.svg.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 교육과정은 베트남 GDPT 2018, 이탈리아 Indicazioni nazionali, 튀르키예 MEB Fen Bilimleri에 「liên quan / si collega / ile ilgili」로만 이었고, 그림은 -vi/-it/-tr.svg(tools/learn-diagrams.mjs가 만들어야 함), 카드는 영어 카드(en-ch1).
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 교육과정은 대만 108課綱 自然科學領域, 태국 หลักสูตรแกนกลางฯ พ.ศ. 2551(2560 개정), 러시아 ФГОС에 「有關/เกี่ยวข้อง/относится」로만 이었고, 그림은 -zh-Hant/-th/-ru.svg(tools/learn-diagrams.mjs가 만들어야 함), 카드는 영어 카드(en-ch1).
 */
export default {
  slug: 'reflection',
  order: 1,
  chapter: 1,
  date: '2026-11-17',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
  worksheet: 'path-of-light',
  text: {
    ko: {
      title: '빛의 반사',
      seoTitle: '빛의 반사와 반사 법칙: 입사각·반사각 그림으로 쉽게 | PRISM',
      subtitle: '손거울 실험으로 쉽게 이해하기 · PRISM 1챕터 「반사」',
      desc: '빛의 반사가 무엇인지 손거울과 손전등 실험으로 초등학생도 쉽게 이해하도록 설명하고, 중학교 반사 법칙(입사각 = 반사각)과 빛 퍼즐 PRISM 1챕터의 거울까지 이어 봅니다.',
      definition: '빛의 반사는 나아가던 빛이 거울 같은 물체의 표면에 부딪혀 방향을 바꾸어 되돌아 나오는 현상으로, 매끄러운 면에서는 입사각과 반사각이 같습니다.',
      level: '초등 5~6학년 · 중학교',
      minutes: '10분',
      materials: '손거울, 손전등. 각도 재기 활동에는 종이, 연필, 각도기, 두꺼운 종이 한 장.',
      curriculum: '2022 개정 과학과 교육과정. 초등 5~6학년 「빛의 성질」에서는 물체를 보려면 빛이 있어야 함을 알고([6과02-01]), 빛이 직진·반사·굴절하는 현상을 관찰합니다([6과02-02]). 입사각과 반사각 같은 각도 규칙은 다루지 않습니다. 중학교 「빛과 파동」 [9과10-01]에서 빛의 반사 원리(반사 법칙)와 물체를 보는 과정을 빛의 경로로 나타내는 법을 배우고, [9과10-02]에서 이 법칙으로 평면거울에 상이 생기는 까닭을 설명합니다. 이 페이지의 「중학교: 반사 법칙」 부분이 여기에 해당합니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '손거울 하나와 손전등 하나면 됩니다. 방을 조금 어둡게 하면 더 잘 보입니다.'],
        ['ol', [
          '손거울을 책상 위에 눕혀 놓습니다. 손전등을 비스듬히 들고 거울 가운데를 비춥니다. 천장이나 벽에 생긴 <strong>밝은 빛 점</strong>을 찾습니다.',
          '손전등을 조금씩 세웠다가 다시 눕혀 봅니다. 빛 점이 어느 쪽으로 움직이는지 봅니다.',
          '이번에는 손전등을 그대로 두고, 거울에서 손전등 쪽 끝 밑에 지우개를 넣어 살짝 들어 봅니다. 빛 점이 어떻게 되는지 봅니다.',
        ]],
        ['note', '<strong>안전</strong>: 손전등 빛이나 거울에 반사된 빛을 사람의 눈에 비추지 않습니다. 손전등을 거의 곧게 세우면 반사된 빛이 내 얼굴 쪽으로 돌아오므로, 거울 위로 얼굴을 내밀지 않습니다. 금이 간 거울은 쓰지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '빛은 곧게 나아갑니다. 거울에 부딪힌 빛은 거울을 지나가지 못하고 방향을 바꿔 되돌아 나옵니다. 이것이 <strong>빛의 반사</strong>입니다. 천장의 빛 점은 반사된 빛이 닿은 자리입니다. 거울을 손으로 가리면 빛 점이 사라지는 것으로 확인할 수 있습니다.'],
        ['p', '손전등을 기울이자 빛 점이 움직였습니다. 거울로 들어가는 빛의 방향이 바뀌면 거울에서 나오는 빛의 방향도 함께 바뀌기 때문입니다. 손전등을 세울수록 빛 점은 거울 바로 위로 다가오고, 눕힐수록 손전등의 반대쪽으로 멀어집니다.'],
        ['p', '손전등을 그대로 두고 거울만 기울여도 빛 점이 움직였습니다. 거울이 놓인 방향을 바꾸면 반사된 빛이 가는 곳도 바뀝니다. 게임에서 거울을 탭할 때 일어나는 일이 바로 이것입니다.'],
        ['p', '거울 대신 흰 종이를 놓고 비춰 봅니다. 천장에 또렷한 빛 점이 생기지 않습니다. 종이 표면은 현미경으로 크게 확대해 보면 울퉁불퉁해서 빛을 여러 방향으로 흩어 반사하기 때문입니다. 책이나 얼굴처럼 스스로 빛을 내지 않는 물체를 볼 수 있는 것도, 그 물체에서 반사된 빛이 우리 눈에 들어오기 때문입니다. 빛이 여러 방향으로 흩어지기 때문에 방 안 어느 자리에서 보아도 그 물체가 보입니다.'],

        ['h2', '중학교: 반사 법칙'],
        ['p', '빛이 거울에 닿은 점에서 거울면에 수직으로 그은 선을 <strong>법선</strong>이라고 합니다. 거울로 들어오는 빛(입사 광선)과 법선이 이루는 각을 <strong>입사각</strong>, 거울에서 나가는 빛(반사 광선)과 법선이 이루는 각을 <strong>반사각</strong>이라고 합니다.'],
        ['p', '<strong>반사 법칙</strong>: 입사각과 반사각은 언제나 같습니다. 그리고 입사 광선, 반사 광선, 법선은 한 평면 위에 있습니다. 종이처럼 거친 표면에서도 울퉁불퉁한 작은 면 하나하나에서는 이 법칙이 지켜집니다.'],
        ['img', {
          src: '/img/learn/reflection-law-ko.svg',
          alt: '그림: 평평한 거울에 빛이 비스듬히 들어와 반사되는 그림. 빛이 닿은 점에서 거울면에 수직인 점선이 법선입니다. 입사 광선과 법선 사이의 각이 입사각, 반사 광선과 법선 사이의 각이 반사각이며 두 각은 같습니다.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          '두 각은 거울면이 아니라 <strong>법선</strong>에서 잽니다. 거울면에서 재는 실수가 많습니다.',
          '빛을 거울에 수직으로 비추면 입사각이 0도입니다. 반사각도 0도이므로 빛은 온 길로 그대로 되돌아갑니다.',
          '거울을 어떤 각만큼 돌리면 법선도 같이 돌아갑니다. 그래서 반사된 빛은 그 <strong>두 배</strong>만큼 돌아갑니다. 3단계에서 거울을 조금만 들어도 빛 점이 크게 움직인 까닭 가운데 하나입니다. 천장이 멀수록 같은 각도에도 빛 점은 더 멀리 움직입니다.',
        ]],
        ['p', '<strong>종이 위에서 재어 보기.</strong> 손전등 앞을 두꺼운 종이로 가리고 가는 틈만 남기면 가는 빛줄기가 생깁니다. 종이 위에 거울을 종이와 수직이 되게 세우고, 거울 뒷면(은을 입힌 면)을 따라 연필로 선을 긋습니다. 빛줄기가 종이를 스치며 거울에 닿게 비춥니다. 들어온 빛과 나간 빛을 연필로 따라 긋고 법선을 그린 뒤, 각도기로 입사각과 반사각을 재 봅니다. 재어 보면 두 각이 거의 같습니다. 차이는 몇 도 안쪽입니다.'],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM은 1챕터 「반사」에서 거울로 시작합니다. 이 챕터의 판에는 광원, 거울, 결정 세 가지만 있습니다. 광원은 빨강·초록·파랑 가운데 한 색의 빛을 한 방향으로 쏩니다. 결정은 자기 색의 빛을 받으면 켜집니다. 모든 결정을 켜면 판이 풀립니다.'],
        ['p', '거울은 격자 한 칸에 대각선으로 놓여 있습니다. 거울을 탭하면 90도 돌아가서 「/」 모양과 「\\」 모양이 번갈아 바뀝니다. 거울의 자세는 이 둘뿐입니다. 빛은 위·아래·왼쪽·오른쪽으로만 나아가므로 거울에 언제나 45도로 닿고, 언제나 90도 꺾입니다. 어느 쪽으로 꺾일지는 거울이 기운 방향이 정합니다.'],
        ['img', {
          src: '/img/optics/ko-ch1.webp',
          alt: 'PRISM 1챕터 「반사」 원리 카드. 맨 위에 「결정을 전부 켜면 판이 끝납니다. 조각을 탭해 빛을 결정까지 보내세요.」라는 목표가 적혀 있습니다. 왼쪽 「탭 전」 판에서는 왼쪽 광원의 파란 빛이 「\\」 모양 거울에 맞아 아래로 꺾여 위쪽 결정에 닿지 못합니다. 오른쪽 「탭 후」 판에서는 거울이 「/」 모양으로 바뀌어 빛이 위로 꺾이고 파란 결정이 켜집니다. 아래에 반사 설명과 게임 규칙이 적혀 있습니다.',
          w: 680,
          h: 1084,
        }],
        ['p', '중학교 반사 법칙으로 보면, 입사각과 반사각이 모두 45도라서 들어온 빛과 나간 빛 사이가 90도가 됩니다. 또 거울이 90도 돌면 반사된 빛은 그 두 배인 180도 돌아갑니다. 위 카드에서 아래로 가던 빛이 탭 한 번에 위로 가는 것이 그 예입니다.'],
        ['p', '<a href="/play/">브라우저 체험판</a>에서 1챕터의 14판을 설치나 회원가입 없이 바로 풀어 볼 수 있습니다. 수업에서는 탭하기 <em>전에</em> 「빛이 어느 쪽으로 꺾일까?」를 말하게 해 봅니다. 반사된 빛의 방향을 예측하는 연습이 됩니다. 시간표까지 짠 수업 순서는 <a href="/teach-reflection/">20분 수업안</a>에 있습니다.'],
      ],
      check: [
        {
          q: '손전등 빛을 거울면에 수직으로 비추면 반사된 빛은 어디로 갈까요?',
          a: '들어온 길을 따라 손전등 쪽으로 그대로 되돌아옵니다. 빛이 법선을 따라 들어오므로 입사각이 0도이고, 반사각도 0도이기 때문입니다.',
        },
        {
          q: '입사각이 30도일 때 반사각은 몇 도일까요? 입사 광선과 반사 광선 사이의 각은 몇 도일까요?',
          a: '반사각은 30도입니다. 두 각은 법선의 양쪽에서 재므로, 두 광선 사이의 각은 30도 + 30도 = 60도입니다.',
        },
        {
          q: 'PRISM에서 오른쪽으로 가던 빛이 「/」 모양 거울을 만나면 어느 쪽으로 갈까요? 거울을 한 번 탭하면요?',
          a: '위로 꺾입니다. 한 번 탭하면 거울이 「\\」 모양이 되어 빛은 아래로 꺾입니다. 어느 쪽이든 빛이 거울에 45도로 닿으므로 90도 꺾입니다.',
        },
      ],
      differs: [
        '실제 거울은 어떤 각도로 들어온 빛이든 입사각과 같은 반사각으로 반사합니다. 거울도 조금씩 돌릴 수 있습니다. 게임에서는 빛이 위·아래·왼쪽·오른쪽으로만 나아가고 거울은 탭 한 번에 90도씩 두 자세만 오가므로, 빛은 언제나 정확히 90도 꺾입니다.',
        '집에 있는 거울은 유리 뒷면에 얇은 금속 막을 입히고 그 위를 칠한 것이라 한쪽 면만 거울입니다. 게임의 거울은 양쪽 면 모두에서 빛을 반사합니다.',
        '실제 거울은 빛을 조금 흡수해서 반사된 빛이 들어간 빛보다 약간 어둡습니다. 게임은 빛의 밝기를 따지지 않고, 거울이 빛의 색을 바꾸지도 않습니다.',
        '실제로는 거의 모든 물체가 빛을 반사하고, 거친 표면은 빛을 여러 방향으로 흩어 반사합니다. 게임에서 빛을 반사하는 조각은 거울과 2챕터의 반투명 거울뿐이고, 결정, 광원, 벽은 닿은 빛을 흡수합니다.',
      ],
    },

    en: {
      title: 'Reflection of light',
      seoTitle: 'Reflection of Light: The Law of Reflection with a Diagram | PRISM',
      subtitle: 'PRISM chapter 1 “Reflect”',
      desc: 'Reflection of light explained: the law of reflection with a diagram (the angle of incidence equals the angle of reflection), a hand mirror and flashlight experiment, and the mirrors in chapter 1 of the PRISM light puzzle.',
      definition: 'Reflection of light happens when light hits a surface, such as a mirror, and bounces back off it in a new direction; on a smooth surface the angle of reflection equals the angle of incidence.',
      level: 'Ages 10 to 14',
      minutes: '10 minutes',
      materials: 'A hand mirror and a flashlight (torch). For the measuring activity: paper, a pencil, a protractor and a piece of card.',
      curriculum: 'Connects to NGSS 4-PS4-2 (light reflecting from objects into the eye lets us see them) and MS-PS4-2 (waves are reflected, absorbed or transmitted), and to England\'s KS2 Light (Year 3: light is reflected from surfaces; Year 6: we see objects because they give out or reflect light into the eye) and KS3 Light waves.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'All you need is a hand mirror and a flashlight. It works best in a slightly darkened room.'],
        ['ol', [
          'Lay the hand mirror flat on a table. Hold the flashlight at a slant and shine it at the middle of the mirror. Find the <strong>bright spot</strong> on the ceiling or a wall.',
          'Slowly tilt the flashlight more upright, then lower it again. Watch which way the spot moves.',
          'Now keep the flashlight still and lift the edge of the mirror nearest the flashlight a little by sliding an eraser under it. What happens to the spot?',
        ]],
        ['note', '<strong>Safety:</strong> never shine the flashlight, or light bounced off the mirror, into anyone\'s eyes. If you hold the flashlight nearly upright, the reflection comes straight back up towards you, so keep your face away from above the mirror. Do not use a cracked mirror.'],

        ['h2', 'What happened?'],
        ['p', 'Light travels in straight lines. When it hits the mirror it cannot pass through, so it bounces off in a new direction. This is <strong>reflection</strong>. The spot on the ceiling is where the reflected light lands. Cover the mirror with your hand and the spot disappears.'],
        ['p', 'When you tilted the flashlight, the spot moved. If the light going into the mirror changes direction, the light coming out changes direction too. The more upright the flashlight, the closer the spot comes to the point straight above the mirror. The lower the slant, the further the spot moves away, on the side opposite the flashlight.'],
        ['p', 'Lifting the mirror moved the spot as well, even though the flashlight stayed still. Change the way a mirror faces and you change where the reflected light goes. That is exactly what you do when you tap a mirror in the game.'],
        ['p', 'Try shining the light on a sheet of white paper instead of the mirror. No sharp spot appears on the ceiling. Under a microscope, the surface of paper is bumpy, so it scatters the light in many directions. This is also how we see things that make no light of their own, like a book or a face: light bounces off them into our eyes. Because that light is scattered in every direction, you can see the object from anywhere in the room.'],

        ['h2', 'Going further (ages 11 to 14): the law of reflection'],
        ['p', 'At the point where the light hits the mirror, draw a line at right angles to the mirror surface. This line is called the <strong>normal</strong>. The angle between the incoming ray and the normal is the <strong>angle of incidence</strong>. The angle between the reflected ray and the normal is the <strong>angle of reflection</strong>.'],
        ['p', '<strong>The law of reflection:</strong> the angle of incidence always equals the angle of reflection. The incoming ray, the reflected ray and the normal also all lie in the same flat plane. Even on rough paper, each tiny bump still obeys this law; the bumps just face every which way.'],
        ['img', {
          src: '/img/learn/reflection-law-en.svg',
          alt: 'Diagram: A ray of light hits a flat mirror at a slant and reflects. The dashed line at right angles to the mirror, where the ray hits, is the normal. The angle between the incident ray and the normal is the angle of incidence; the angle between the reflected ray and the normal is the angle of reflection. The two angles are equal.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Measure both angles from the <strong>normal</strong>, not from the mirror surface. Mixing these up is a very common mistake.',
          'Shine light straight at a mirror, along the normal, and the angle of incidence is 0 degrees. The angle of reflection is 0 degrees too, so the light goes straight back the way it came.',
          'Turn a mirror by some angle and the normal turns with it, so the reflected ray turns by <strong>twice</strong> that angle. That is one reason lifting the mirror just a little moved the spot so far in step 3. The other is distance: the further away the ceiling, the further the spot moves for the same angle.',
        ]],
        ['p', '<strong>Measure it on paper.</strong> Cover the front of the flashlight with card, leaving only a thin slit, to make a narrow beam. Stand the mirror upright, at right angles to the paper, and draw a pencil line along its back (silvered) face. Shine the beam so that it skims across the paper to the mirror. Trace the incoming and reflected beams in pencil, draw the normal, and measure both angles with a protractor. They should match to within a few degrees.'],

        ['h2', 'In the game'],
        ['p', 'PRISM, a light puzzle game by A Driven, begins with mirrors in chapter 1, “Reflect”. The boards in this chapter have only three kinds of piece: light sources, mirrors and crystals. A light source fires a red, green or blue beam in one direction. A crystal lights up when it receives light of its own color. Light every crystal and the board is solved.'],
        ['p', 'Each mirror sits diagonally in one square of the grid. Tap it and it turns 90 degrees, switching between a “/” shape and a “\\” shape. Those are its only two positions. Beams only travel up, down, left or right, so they always meet a mirror at 45 degrees and always turn through a right angle. Which way they turn depends on which way the mirror leans.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'The PRISM chapter 1 Reflection card. At the top: "Light every crystal to finish a level. Tap a piece to steer the beam." In the “Before tap” board, a blue beam from a light source on the left hits a mirror shaped like “\\” and turns down, missing the crystal above. In the “After tap” board, the mirror has become “/”, the beam turns up and the blue crystal lights. Below are a short explanation of reflection and the game rule.',
          w: 680,
          h: 1084,
        }],
        ['p', 'In terms of the law of reflection, the angle of incidence and the angle of reflection are both 45 degrees, which puts a right angle between the beam going in and the beam coming out. And when the mirror turns 90 degrees, the reflected beam turns twice as far, 180 degrees. On the card above, a beam heading down heads up after a single tap.'],
        ['p', 'You can play all 14 boards of chapter 1 <a href="/play/">in a web browser</a>, with nothing to install and no sign-up. In class, ask students to say which way the beam will turn <em>before</em> they tap. Predicting where reflected light will go is the skill this page is about. A minute-by-minute plan is in the <a href="/en/teach-reflection/">20-minute lesson plan</a>.'],
      ],
      check: [
        {
          q: 'You shine a flashlight straight at a mirror, at right angles to its surface. Where does the reflected light go?',
          a: 'Straight back towards the flashlight, along the path it came in on. The light arrives along the normal, so the angle of incidence is 0 degrees, and the angle of reflection is 0 degrees too.',
        },
        {
          q: 'A ray hits a mirror with an angle of incidence of 30 degrees. What is the angle of reflection? What is the angle between the incoming ray and the reflected ray?',
          a: 'The angle of reflection is 30 degrees. Both angles are measured from the normal, on opposite sides of it, so the angle between the two rays is 30 + 30 = 60 degrees.',
        },
        {
          q: 'In PRISM, a beam heading right meets a mirror shaped like “/”. Which way does it go? And after one tap?',
          a: 'It turns and heads up. After one tap the mirror becomes “\\” and the beam heads down instead. Either way it turns through 90 degrees, because it meets the mirror at 45 degrees.',
        },
      ],
      differs: [
        'A real mirror reflects light arriving at any angle, always with the angle of reflection equal to the angle of incidence, and you can turn it a little at a time. In the game, beams only travel up, down, left or right, and a tap swaps the mirror between its two positions 90 degrees apart, so light always turns through exactly 90 degrees.',
        'A household mirror is a sheet of glass with a thin metal coating on the back, painted over, so only one side works as a mirror. Mirrors in the game reflect light from both sides.',
        'A real mirror absorbs a little of the light, so the reflected light is slightly dimmer than the light that went in. The game does not track brightness, and a mirror never changes the color of a beam.',
        'In real life almost every surface reflects some light, and rough surfaces scatter it in many directions. In the game, only mirrors and the half-silvered mirrors of chapter 2 reflect light; crystals, light sources and walls absorb whatever reaches them.',
      ],
    },

    ja: {
      title: '光の反射',
      seoTitle: '光の反射とは？反射の法則と入射角・反射角を図でわかりやすく | PRISM',
      subtitle: '手鏡の実験でわかりやすく · PRISM 第1章「反射」',
      desc: '光の反射とは何かを、手鏡と懐中電灯の実験で小学生にもわかりやすく説明します。中学校で習う反射の法則（入射角＝反射角）と、光のパズルPRISM第1章の鏡までつなげます。',
      definition: '光の反射とは、まっすぐ進んできた光が鏡などの物の表面に当たって、向きを変えてはね返る現象で、なめらかな面では入射角と反射角が等しくなります。',
      level: '小学校3年〜中学生',
      minutes: '10分',
      materials: '手鏡、懐中電灯。角度をはかる活動には紙、鉛筆、分度器、厚紙1枚。',
      curriculum: '小学校学習指導要領の第3学年「光と音の性質」では、日光は直進し、鏡などではね返すことができること、はね返した日光を重ねると明るく暖かくなることを調べます。入射角と反射角のような角度のきまりはまだ扱いません。中学校第1学年「光と音」では、光が水やガラスなどの物質の境界面で反射・屈折するときの規則性（反射の法則）を学び、物体が見えるしくみや平面鏡にうつる像を光の道すじで説明します。このページの「中学校：反射の法則」が中学校の内容につながります。',
      body: [
        ['h2', '小さな実験'],
        ['p', '手鏡ひとつと懐中電灯ひとつで十分です。部屋を少し暗くすると見やすくなります。'],
        ['ol', [
          '手鏡を机の上にあおむけに置きます。懐中電灯をななめに持って鏡のまん中を照らし、天井や壁にできた<strong>明るい光の点</strong>をさがします。',
          '懐中電灯を少しずつ立てたり、ねかせたりします。光の点がどちらへ動くか見ます。',
          '今度は懐中電灯をそのままにして、鏡の懐中電灯がわのはしの下に消しゴムを入れて少し持ち上げます。光の点がどうなるか見ます。',
        ]],
        ['note', '<strong>安全</strong>：懐中電灯の光や鏡ではね返った光を人の目に向けません。懐中電灯をほぼまっすぐ立てると、はね返った光が自分の顔のほうへもどってくるので、鏡の上に顔を出さないでください。ひびの入った鏡は使いません。'],

        ['h2', '何が起きたのか'],
        ['p', '光はまっすぐ進みます。鏡に当たった光は鏡を通りぬけられず、向きを変えてはね返ります。これが<strong>光の反射</strong>です。天井の光の点は、はね返った光が当たった場所です。鏡を手でおおうと光の点が消えることで確かめられます。'],
        ['p', '懐中電灯をかたむけると光の点が動きました。鏡に入る光の向きが変わると、鏡から出る光の向きもいっしょに変わるからです。懐中電灯を立てるほど光の点は鏡の真上に近づき、ねかせるほど懐中電灯と反対がわへ遠ざかります。'],
        ['p', '懐中電灯をそのままにして鏡だけをかたむけても、光の点は動きました。鏡の向きを変えると、はね返った光の行き先も変わります。ゲームで鏡をタップしたときに起きるのはこのことです。'],
        ['p', '鏡のかわりに白い紙を置いて照らしてみます。天井にはっきりした光の点はできません。紙の表面は顕微鏡で大きくして見るとでこぼこしていて、光をいろいろな方向へ散らしてはね返すからです。本や顔のように自分で光を出さない物が見えるのも、その物ではね返った光が目に入るからです。光がいろいろな方向へ散らばるので、部屋のどこから見てもその物が見えます。'],

        ['h2', '中学校：反射の法則'],
        ['p', '光が鏡に当たった点で、鏡の面に垂直に引いた線を<strong>法線</strong>といいます。鏡に入る光（入射光）と法線がつくる角を<strong>入射角</strong>、鏡から出る光（反射光）と法線がつくる角を<strong>反射角</strong>といいます。'],
        ['p', '<strong>反射の法則</strong>：入射角と反射角はいつも等しくなります。また、入射光、反射光、法線は同じ平面の上にあります。紙のようにざらざらした面でも、でこぼこの小さな面の一つひとつではこの法則が成り立っています。'],
        ['img', {
          src: '/img/learn/reflection-law-ja.svg',
          alt: '図：平らな鏡に光がななめに入って反射する図。光が当たった点で鏡の面に垂直な点線が法線です。入射光と法線の間の角が入射角、反射光と法線の間の角が反射角で、2つの角は等しくなります。',
          w: 640,
          h: 340,
        }],
        ['ul', [
          '2つの角は鏡の面ではなく<strong>法線</strong>からはかります。鏡の面からはかるまちがいがよくあります。',
          '光を鏡に垂直に当てると入射角は0度です。反射角も0度なので、光は来た道をそのままもどります。',
          '鏡をある角度だけ回すと、法線もいっしょに回ります。そのため、反射光はその<strong>2倍</strong>の角度だけ向きを変えます。手順3で鏡を少し持ち上げただけで光の点が大きく動いたわけの一つです。天井が遠いほど、同じ角度でも光の点はもっと遠くまで動きます。',
        ]],
        ['p', '<strong>紙の上ではかってみる</strong>：懐中電灯の前を厚紙でおおい、細いすきまだけ残すと細い光の筋ができます。紙の上に鏡を紙と垂直になるように立て、鏡の裏面（銀をぬった面）にそって鉛筆で線を引きます。光の筋が紙の上をすべるように鏡に当てます。入る光と出る光を鉛筆でなぞり、法線を引いてから分度器で入射角と反射角をはかってみましょう。2つの角はほぼ同じになります。ちがいは数度以内です。'],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMは、第1章「反射」で鏡から始まります。この章の盤面にあるのは光源、鏡、結晶の3つだけです。光源は赤・緑・青のどれか1色の光を一方向に出します。結晶は自分の色の光を受けると灯ります。すべての結晶を灯せばクリアです。'],
        ['p', '鏡はマスの中にななめに置かれています。鏡をタップすると90度回り、「/」の形と「\\」の形が入れかわります。鏡の向きはこの2つだけです。光は上・下・左・右にしか進まないので、鏡にはいつも45度で当たり、いつも90度曲がります。どちらへ曲がるかは、鏡がかたむいている向きで決まります。'],
        ['img', {
          src: '/img/optics/ja-ch1.webp',
          alt: 'PRISM第1章「反射」の原理カード。上に「結晶をすべて灯すと、その盤面はクリアです。ピースをタップして、光を結晶まで導きましょう。」という目標が書かれています。左の「タップ前」の盤面では、左の光源の青い光が「\\」の鏡で下へ曲がり、上の結晶に届きません。右の「タップ後」の盤面では鏡が「/」になり、光が上へ曲がって青い結晶が灯ります。下に反射の説明とゲームのルールが書かれています。',
          w: 680,
          h: 1188,
        }],
        ['p', '中学校の反射の法則で見ると、入射角と反射角がどちらも45度なので、入る光と出る光のあいだは90度になります。また、鏡が90度回ると反射光はその2倍の180度向きを変えます。上のカードで下へ進んでいた光が、タップ1回で上へ進むのがその例です。'],
        ['p', '<a href="/play/">ブラウザの体験版</a>で、第1章の14面をインストールも会員登録もなしですぐに遊べます。授業では、タップする<em>前に</em>「光はどちらへ曲がるかな？」と言わせてみてください。反射した光の向きを予想する練習になります。時間配分まで決めた授業の流れは<a href="/ja/teach-reflection/">20分の授業案</a>にあります。'],
      ],
      check: [
        {
          q: '懐中電灯の光を鏡の面に垂直に当てると、はね返った光はどこへ行くでしょう？',
          a: '来た道を通って懐中電灯のほうへそのままもどります。光が法線にそって入るので入射角は0度で、反射角も0度だからです。',
        },
        {
          q: '入射角が30度のとき、反射角は何度でしょう？入射光と反射光のあいだの角は何度でしょう？',
          a: '反射角は30度です。2つの角は法線の両がわではかるので、入射光と反射光のあいだの角は30度＋30度＝60度です。',
        },
        {
          q: 'PRISMで右へ進む光が「/」の鏡に当たると、どちらへ進むでしょう？鏡を1回タップすると？',
          a: '上へ曲がります。1回タップすると鏡が「\\」になり、光は下へ曲がります。どちらも光が鏡に45度で当たるので90度曲がります。',
        },
      ],
      differs: [
        '実際の鏡はどんな角度で入った光も、入射角と同じ反射角ではね返します。鏡も少しずつ回せます。ゲームでは光は上下左右にしか進まず、鏡はタップ1回で90度ずつ2つの向きを行き来するので、光はいつもちょうど90度曲がります。',
        '家の鏡はガラスの裏にうすい金属の膜をつけ、その上から塗装したもので、片面だけが鏡です。ゲームの鏡は両面で光を反射します。',
        '実際の鏡は光を少し吸収するので、はね返った光は入った光より少し暗くなります。ゲームは光の明るさをあつかわず、鏡が光の色を変えることもありません。',
        '実際にはほとんどすべての物が光を反射し、ざらざらした面は光をいろいろな方向へ散らして反射します。ゲームで光を反射するピースは鏡と第2章のハーフミラーだけで、結晶、光源、壁は当たった光を吸収します。',
      ],
    },

    'zh-Hans': {
      title: '光的反射',
      seoTitle: '光的反射：反射定律与入射角、反射角图解 | PRISM',
      subtitle: '用小镜子做实验，简单易懂 · PRISM 第 1 章“反射”',
      desc: '用小镜子和手电筒的实验，把光的反射讲得小学生也能看懂；再连到初中的光的反射定律（反射角等于入射角）和光线解谜游戏 PRISM 第 1 章里的镜子。',
      definition: '光的反射是指沿直线传播的光照到镜子等物体表面时改变方向、返回原来介质的现象；在光滑的表面上，反射角等于入射角。',
      level: '小学高年级 · 初中',
      minutes: '10 分钟',
      materials: '小镜子、手电筒。测量角度的活动还需要纸、铅笔、量角器和一张硬纸板。',
      curriculum: '对应义务教育科学课程标准中小学阶段“光”的内容：知道我们能看见物体是因为有光，观察光沿直线传播、光遇到镜面会反射等现象。小学阶段不讲入射角、反射角这样的角度规律。初中物理八年级“光现象”中的“光的反射”一节学习光的反射定律，用光路图表示我们看见物体的过程，并用这个定律解释平面镜成像。本页“初中：光的反射定律”一节对应初中内容。',
      body: [
        ['h2', '一个小实验'],
        ['p', '只需要一面小镜子和一个手电筒。把房间稍微调暗，看得更清楚。'],
        ['ol', [
          '把小镜子平放在桌上。斜着拿手电筒照镜子中间，在天花板或墙上找到一个<strong>亮点</strong>。',
          '把手电筒慢慢竖起来，再慢慢放低，看亮点往哪边移动。',
          '这次手电筒不动，在镜子靠近手电筒那一端的下面垫一块橡皮，把镜子稍微抬起，看亮点会怎样。',
        ]],
        ['note', '<strong>安全</strong>：不要把手电筒的光或镜子反射的光照向别人的眼睛。手电筒几乎竖直时，反射光会回到自己脸上，不要把脸凑到镜子上方。不要使用有裂纹的镜子。'],

        ['h2', '发生了什么'],
        ['p', '光沿直线传播。照到镜子上的光不能穿过镜子，就改变方向返回来，这就是<strong>光的反射</strong>。天花板上的亮点就是反射光照到的地方。用手挡住镜子，亮点就消失了，可以由此确认。'],
        ['p', '倾斜手电筒时，亮点移动了。射向镜子的光方向一变，从镜子射出的光方向也跟着变。手电筒越竖直，亮点越靠近镜子正上方；越放低，亮点越往手电筒的另一侧远去。'],
        ['p', '手电筒不动、只倾斜镜子，亮点也会移动。改变镜子的朝向，反射光的去向也会改变。在游戏里点击镜子时发生的就是这件事。'],
        ['p', '把镜子换成一张白纸再照一次，天花板上不会出现清楚的亮点。纸的表面在显微镜下放大看是凹凸不平的，会把光向各个方向散射。我们能看见书本、人脸这些自己不发光的物体，也是因为它们反射的光进入了我们的眼睛。因为光向各个方向散开，所以在房间里任何位置都能看见这个物体。'],

        ['h2', '初中：光的反射定律'],
        ['p', '在光照到镜面的那一点，作一条垂直于镜面的直线，叫作<strong>法线</strong>。射向镜面的光（入射光线）与法线的夹角叫<strong>入射角</strong>，从镜面射出的光（反射光线）与法线的夹角叫<strong>反射角</strong>。'],
        ['p', '<strong>光的反射定律</strong>：反射角总是等于入射角；入射光线、反射光线和法线在同一平面内。即使在纸这样粗糙的表面上，每一个凹凸的小面也都遵守这个定律。'],
        ['img', {
          src: '/img/learn/reflection-law-zh-Hans.svg',
          alt: '图：一束光斜着照到平面镜上并被反射。在入射点垂直于镜面的虚线是法线。入射光线与法线的夹角是入射角，反射光线与法线的夹角是反射角，两个角相等。',
          w: 640,
          h: 340,
        }],
        ['ul', [
          '两个角都从<strong>法线</strong>量起，而不是从镜面量起。从镜面量是很常见的错误。',
          '光垂直照到镜面时，入射角是 0 度。反射角也是 0 度，所以光沿原路返回。',
          '镜子转过某个角度时，法线也跟着转过同样的角度，所以反射光转过的角度是它的<strong>两倍</strong>。这是第 3 步里镜子只抬起一点、亮点却移动很远的原因之一。天花板越远，同样的角度下亮点移动得越远。',
        ]],
        ['p', '<strong>在纸上量一量</strong>：用硬纸板挡住手电筒，只留一条细缝，就得到一束细光。把镜子垂直立在纸上，沿镜子背面（镀银的一面）用铅笔画一条线。让细光贴着纸面射向镜子。用铅笔描出入射光和反射光，画出法线，再用量角器量入射角和反射角。量出来两个角几乎相等，相差不超过几度。'],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 在第 1 章“反射”里从镜子开始。这一章的关卡只有三种零件：光源、镜子和结晶。光源向一个方向射出红、绿、蓝中的一种颜色的光。结晶收到自己颜色的光就会点亮。点亮全部结晶即过关。'],
        ['p', '镜子斜放在格子里。点击镜子，它转 90 度，在“/”和“\\”两种形状之间切换。镜子只有这两种姿态。光只沿上、下、左、右传播，所以总是以 45 度照到镜子上，总是转 90 度。往哪边转，由镜子倾斜的方向决定。'],
        ['img', {
          src: '/img/optics/zh-Hans-ch1.webp',
          alt: 'PRISM 第 1 章“反射”原理卡片。最上方写着目标：“点亮所有结晶就能通关。点击元件，把光引到结晶上。”左边“点击前”的关卡里，左侧光源的蓝光照到“\\”形镜子后向下转，到不了上方的结晶；右边“点击后”的关卡里镜子变成“/”形，光向上转，蓝色结晶点亮。下方是反射的说明和游戏规则。',
          w: 680,
          h: 1040,
        }],
        ['p', '用初中的光的反射定律来看，入射角和反射角都是 45 度，所以入射光和反射光之间是 90 度。另外，镜子转 90 度时，反射光转过它的两倍，也就是 180 度。上面卡片里本来向下走的光，点一下就改为向上走，就是这个例子。'],
        ['p', '在<a href="/play/">浏览器体验版</a>里，不用安装、不用注册，就能马上玩第 1 章的 14 关。上课时，可以让学生在点击<em>之前</em>先说“光会往哪边转？”，练习预测反射光的方向。连时间分配都排好的上课流程见<a href="/zh-Hans/teach-reflection/">20 分钟教案</a>。'],
      ],
      check: [
        {
          q: '手电筒的光垂直照到镜面上，反射光会去哪里？',
          a: '沿原路返回手电筒。光沿法线射入，入射角是 0 度，反射角也是 0 度。',
        },
        {
          q: '入射角是 30 度时，反射角是多少度？入射光线和反射光线之间的夹角是多少度？',
          a: '反射角是 30 度。两个角分别在法线两侧，所以两条光线之间的夹角是 30 度 + 30 度 = 60 度。',
        },
        {
          q: '在 PRISM 里，向右传播的光遇到“/”形镜子会往哪边走？点击镜子一次之后呢？',
          a: '向上转。点击一次后镜子变成“\\”形，光向下转。无论哪种情况，光都以 45 度照到镜子上，所以转 90 度。',
        },
      ],
      differs: [
        '真实的镜子对任何角度射来的光都按“反射角等于入射角”反射，镜子也可以一点点转动。游戏里光只沿上下左右传播，镜子每点一次在相差 90 度的两个方向之间切换，所以光总是正好转 90 度。',
        '家里的镜子是在玻璃背面镀一层薄金属、再刷上漆做成的，只有一面能反光。游戏里的镜子两面都能反射光。',
        '真实的镜子会吸收一点光，反射光比射入的光稍暗。游戏不计算光的亮度，镜子也不会改变光的颜色。',
        '现实中几乎所有物体都会反射光，粗糙的表面会把光向各个方向散射。游戏里能反射光的零件只有镜子和第 2 章的半透镜，结晶、光源和墙会吸收照到它们的光。',
      ],
    },
    es: {
      title: 'La reflexión de la luz',
      seoTitle: 'Reflexión de la luz y ley de la reflexión: ángulo de incidencia y de reflexión con dibujo | PRISM',
      subtitle: 'Entiéndela fácil con un experimento con un espejo de mano · PRISM, capítulo 1 «Reflect» (reflejar)',
      desc: 'Qué es la reflexión de la luz, explicado con un experimento con un espejo de mano y una linterna para que lo entienda cualquier estudiante de primaria, y cómo llegar desde ahí a la ley de la reflexión de la ESO (ángulo de incidencia = ángulo de reflexión) y a los espejos del capítulo 1 del puzle de luz PRISM.',
      definition: 'La reflexión de la luz es el fenómeno por el que la luz que avanza choca contra la superficie de un objeto, como un espejo, cambia de dirección y vuelve hacia atrás; en una superficie lisa, el ángulo de incidencia y el ángulo de reflexión son iguales.',
      level: '5.º y 6.º de primaria · ESO',
      minutes: '10 minutos',
      materials: 'Un espejo de mano y una linterna. Para la actividad de medir ángulos: papel, un lápiz, un transportador y una cartulina gruesa.',
      curriculum: 'Se relaciona con el currículo de la LOMLOE. En el tercer ciclo de Educación Primaria (5.º y 6.º), el área de Conocimiento del Medio Natural, Social y Cultural trata la luz y sus propiedades: la propagación en línea recta, la reflexión y la refracción. En primaria el trabajo es sobre todo de observación de estos fenómenos. En la ESO, la materia de Física y Química (2.º y 3.º) estudia la luz con más detalle, y ahí encajan la ley de la reflexión (el ángulo de incidencia es igual al ángulo de reflexión) y el uso de rayos para representar cómo vemos los objetos. A ese nivel corresponde el apartado «ESO: la ley de la reflexión» de esta página.',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'Solo necesitas un espejo de mano y una linterna. Se ve mejor si oscureces un poco la habitación.'],
        ['ol', [
          'Deja el espejo de mano tumbado sobre la mesa. Sujeta la linterna inclinada y apunta al centro del espejo. Busca el <strong>punto de luz brillante</strong> que aparece en el techo o en una pared.',
          'Ve poniendo la linterna cada vez más vertical y luego vuelve a inclinarla. Fíjate hacia dónde se mueve el punto de luz.',
          'Ahora deja la linterna quieta y levanta un poco el borde del espejo más cercano a la linterna, metiendo una goma de borrar debajo. Observa qué le pasa al punto de luz.',
        ]],
        ['note', '<strong>Seguridad</strong>: no apuntes nunca a los ojos de nadie con la luz de la linterna ni con la luz reflejada en el espejo. Si pones la linterna casi vertical, la luz reflejada vuelve hacia tu cara, así que no te asomes por encima del espejo. No uses un espejo agrietado.'],

        ['h2', '¿Qué ha pasado?'],
        ['p', 'La luz avanza en línea recta. Cuando choca con el espejo, no puede atravesarlo, así que cambia de dirección y sale rebotada. Esto es la <strong>reflexión de la luz</strong>. El punto del techo es el lugar al que llega la luz reflejada. Puedes comprobarlo tapando el espejo con la mano: el punto desaparece.'],
        ['p', 'Al inclinar la linterna, el punto de luz se movió. Si cambia la dirección de la luz que entra en el espejo, también cambia la dirección de la luz que sale de él. Cuanto más vertical pones la linterna, más se acerca el punto al lugar justo encima del espejo; cuanto más la inclinas, más se aleja hacia el lado contrario a la linterna.'],
        ['p', 'Aunque la linterna se quedó quieta, el punto también se movió al inclinar solo el espejo. Si cambias la orientación del espejo, cambia también el lugar adonde va la luz reflejada. Eso es justo lo que ocurre cuando tocas un espejo en el juego.'],
        ['p', 'Prueba a iluminar una hoja de papel blanco en lugar del espejo. En el techo no aparece ningún punto nítido. Vista al microscopio, la superficie del papel está llena de irregularidades y esparce la luz reflejada en muchas direcciones. Por eso mismo podemos ver objetos que no producen luz propia, como un libro o una cara: la luz que reflejan entra en nuestros ojos. Y como esa luz se esparce en todas direcciones, puedes ver el objeto desde cualquier lugar de la habitación.'],

        ['h2', 'ESO: la ley de la reflexión'],
        ['p', 'La recta perpendicular a la superficie del espejo en el punto donde llega la luz se llama <strong>normal</strong>. El ángulo que forma con la normal la luz que llega al espejo (rayo incidente) es el <strong>ángulo de incidencia</strong>, y el ángulo que forma con la normal la luz que sale del espejo (rayo reflejado) es el <strong>ángulo de reflexión</strong>.'],
        ['p', '<strong>Ley de la reflexión</strong>: el ángulo de incidencia y el ángulo de reflexión son siempre iguales. Además, el rayo incidente, el rayo reflejado y la normal están en un mismo plano. Incluso en una superficie rugosa como el papel, cada una de sus diminutas caras cumple esta ley.'],
        ['img', {
          src: '/img/learn/reflection-law-es.svg',
          alt: 'Figura: Un rayo de luz llega inclinado a un espejo plano y se refleja. La línea de puntos perpendicular al espejo en el punto donde llega la luz es la normal. El ángulo entre el rayo incidente y la normal es el ángulo de incidencia; el ángulo entre el rayo reflejado y la normal es el ángulo de reflexión. Los dos ángulos son iguales.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Los dos ángulos se miden desde la <strong>normal</strong>, no desde la superficie del espejo. Medirlos desde el espejo es un error muy frecuente.',
          'Si iluminas el espejo en perpendicular, el ángulo de incidencia es de 0°. El ángulo de reflexión también es de 0°, así que la luz vuelve exactamente por el mismo camino por el que llegó.',
          'Si giras el espejo un cierto ángulo, la normal gira con él. Por eso la luz reflejada gira el <strong>doble</strong> de ese ángulo. Es una de las razones por las que, en el paso 3, el punto de luz se movió tanto al levantar el espejo solo un poco. Además, cuanto más lejos está el techo, más se desplaza el punto para un mismo ángulo.',
        ]],
        ['p', '<strong>Mídelo sobre el papel.</strong> Tapa la parte delantera de la linterna con una cartulina gruesa dejando solo una rendija estrecha: así obtienes un haz de luz fino. Coloca el espejo de pie sobre una hoja, perpendicular al papel, y traza con el lápiz una línea a lo largo de su cara trasera (la plateada). Ilumina de forma que el haz roce el papel y llegue al espejo. Repasa con el lápiz la luz que entra y la que sale, dibuja la normal y mide con el transportador el ángulo de incidencia y el de reflexión. Verás que los dos son casi iguales: la diferencia es de pocos grados.'],

        ['h2', 'En el juego'],
        ['p', 'PRISM, el puzle de luz de A Driven, empieza con espejos en el capítulo 1, «Reflect» (reflejar). Los tableros de este capítulo solo tienen tres tipos de pieza: fuentes de luz, espejos y cristales. Una fuente de luz lanza en una dirección un rayo de un color: rojo, verde o azul. Un cristal se enciende cuando recibe luz de su mismo color. Cuando enciendes todos los cristales, el tablero queda resuelto.'],
        ['p', 'Cada espejo está colocado en diagonal dentro de una casilla de la cuadrícula. Si lo tocas, gira 90° y cambia entre la forma «/» y la forma «\\». Esas son sus dos únicas posiciones. La luz solo avanza hacia arriba, abajo, izquierda o derecha, así que siempre llega al espejo a 45° y siempre gira 90°. Hacia qué lado gira lo decide la inclinación del espejo.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Tarjeta del principio del capítulo 1, «Reflect» (reflejar), de PRISM (en inglés, como aparece en el juego). Arriba está el objetivo «Light every crystal to finish a level. Tap a piece to steer the beam.» (enciende todos los cristales para terminar un nivel; toca una pieza para dirigir el rayo). En el tablero «Before tap» (antes de tocar), el rayo azul de una fuente de luz situada a la izquierda choca con un espejo en forma de «\\» y gira hacia abajo, sin llegar al cristal de arriba. En el tablero «After tap» (después de tocar), el espejo ha pasado a tener forma de «/», el rayo gira hacia arriba y el cristal azul se enciende. Debajo hay una breve explicación de la reflexión y la regla del juego.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Según la ley de la reflexión de la ESO, el ángulo de incidencia y el de reflexión miden los dos 45°, así que entre la luz que entra y la que sale hay 90°. Y si el espejo gira 90°, la luz reflejada gira el doble, 180°. En la tarjeta de arriba, la luz que iba hacia abajo pasa a ir hacia arriba con un solo toque: es un ejemplo de ello.'],
        ['p', 'En la <a href="/play/">versión de prueba para el navegador</a> puedes resolver los 14 tableros del capítulo 1 sin instalar nada ni registrarte (el juego está en inglés). En clase, pide al alumnado que diga hacia dónde girará la luz <em>antes</em> de tocar. Así practican cómo predecir la dirección de la luz reflejada. La secuencia de la clase, minuto a minuto, está en el <a href="/es/teach-reflection/">plan de clase de 20 minutos</a>.'],
      ],
      check: [
        {
          q: 'Si iluminas con la linterna un espejo en perpendicular a su superficie, ¿adónde va la luz reflejada?',
          a: 'Vuelve hacia la linterna por el mismo camino por el que llegó. La luz llega siguiendo la normal, así que el ángulo de incidencia es de 0°, y el ángulo de reflexión también es de 0°.',
        },
        {
          q: 'Si el ángulo de incidencia es de 30°, ¿cuánto mide el ángulo de reflexión? ¿Y el ángulo entre el rayo incidente y el rayo reflejado?',
          a: 'El ángulo de reflexión mide 30°. Los dos ángulos se miden a cada lado de la normal, así que el ángulo entre los dos rayos es 30° + 30° = 60°.',
        },
        {
          q: 'En PRISM, un rayo que va hacia la derecha se encuentra con un espejo en forma de «/». ¿Hacia dónde va? ¿Y si tocas el espejo una vez?',
          a: 'Gira hacia arriba. Si tocas una vez, el espejo pasa a tener forma de «\\» y la luz gira hacia abajo. En los dos casos la luz llega al espejo a 45°, así que gira 90°.',
        },
      ],
      differs: [
        'Un espejo real refleja la luz que llega con cualquier ángulo, siempre con un ángulo de reflexión igual al de incidencia. Además, puedes girar el espejo poco a poco. En el juego, la luz solo avanza hacia arriba, abajo, izquierda o derecha, y cada toque hace que el espejo alterne entre dos posiciones separadas 90°, así que la luz siempre gira exactamente 90°.',
        'Los espejos de casa son un vidrio con una fina capa de metal por detrás, cubierta de pintura, así que solo una cara funciona como espejo. Los espejos del juego reflejan la luz por las dos caras.',
        'Un espejo real absorbe un poco de luz, así que la luz reflejada es algo más débil que la que llegó. El juego no tiene en cuenta el brillo de la luz, y los espejos tampoco cambian su color.',
        'En la realidad casi todos los objetos reflejan la luz, y las superficies rugosas la esparcen en muchas direcciones. En el juego, las únicas piezas que reflejan la luz son los espejos y los espejos semitransparentes del capítulo 2; los cristales, las fuentes de luz y las paredes absorben la luz que les llega.',
      ],
    },

    fr: {
      title: 'La réflexion de la lumière',
      seoTitle: 'Réflexion de la lumière : loi de la réflexion, angle d’incidence et angle de réflexion en schéma | PRISM',
      subtitle: 'Comprendre facilement avec un miroir de poche · PRISM, chapitre 1 « Reflect » (réfléchir)',
      desc: 'Ce qu’est la réflexion de la lumière, expliqué avec une expérience au miroir de poche et à la lampe de poche pour que les élèves de primaire la comprennent facilement, puis la loi de la réflexion (angle d’incidence = angle de réflexion) et les miroirs du chapitre 1 du jeu de lumière PRISM.',
      definition: 'La réflexion de la lumière est le phénomène par lequel la lumière qui se propage rencontre la surface d’un objet, comme un miroir, change de direction et repart ; sur une surface lisse, l’angle de réflexion est égal à l’angle d’incidence.',
      level: 'CM2, 6e · collège',
      minutes: '10 minutes',
      materials: 'Un miroir de poche et une lampe de poche. Pour mesurer les angles : du papier, un crayon, un rapporteur et un morceau de carton épais.',
      curriculum: 'En lien avec les programmes de l’Éducation nationale. Au cycle 3 (CM1, CM2, 6e), en « Sciences et technologie », les élèves étudient la lumière : sources de lumière, propagation rectiligne, ombres. Au cycle 4 (de la 5e à la 3e), en physique-chimie, le thème « Des signaux pour observer et communiquer » aborde la propagation rectiligne de la lumière, sa vitesse et le modèle du rayon lumineux, qui sert à représenter la façon dont on voit un objet. La loi de la réflexion (égalité de l’angle d’incidence et de l’angle de réflexion) est étudiée de façon formelle en seconde, dans le thème « Ondes et signaux », avec les lois de Snell-Descartes. La partie « Pour aller plus loin : la loi de la réflexion » de cette page correspond à ce niveau.',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Il suffit d’un miroir de poche et d’une lampe de poche. On voit mieux dans une pièce un peu assombrie.'],
        ['ol', [
          'Posez le miroir de poche à plat sur une table. Tenez la lampe de poche inclinée et éclairez le milieu du miroir. Cherchez la <strong>tache lumineuse</strong> qui apparaît au plafond ou sur un mur.',
          'Redressez peu à peu la lampe, puis inclinez-la de nouveau. Regardez dans quel sens la tache se déplace.',
          'Cette fois, gardez la lampe immobile et soulevez légèrement le bord du miroir situé du côté de la lampe en glissant une gomme dessous. Observez ce que devient la tache.',
        ]],
        ['note', '<strong>Sécurité</strong> : ne dirigez jamais la lumière de la lampe, ni la lumière réfléchie par le miroir, vers les yeux de quelqu’un. Si vous tenez la lampe presque verticale, la lumière réfléchie revient vers votre visage : ne vous penchez donc pas au-dessus du miroir. N’utilisez pas de miroir fêlé.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'La lumière se propage en ligne droite. Quand elle rencontre le miroir, elle ne peut pas le traverser : elle change de direction et repart. C’est la <strong>réflexion de la lumière</strong>. La tache au plafond est l’endroit où arrive la lumière réfléchie. Pour le vérifier, cachez le miroir avec la main : la tache disparaît.'],
        ['p', 'Quand vous avez incliné la lampe, la tache s’est déplacée. Si la direction de la lumière qui arrive sur le miroir change, la direction de la lumière qui en repart change aussi. Plus la lampe est redressée, plus la tache se rapproche du point situé juste au-dessus du miroir ; plus elle est inclinée, plus la tache s’éloigne, du côté opposé à la lampe.'],
        ['p', 'Même avec la lampe immobile, la tache a bougé quand vous avez seulement incliné le miroir. Si l’on change l’orientation du miroir, on change aussi l’endroit où va la lumière réfléchie. C’est exactement ce qui se passe quand on touche un miroir dans le jeu.'],
        ['p', 'Essayez d’éclairer une feuille de papier blanc à la place du miroir. Aucune tache nette n’apparaît au plafond. Vue au microscope, la surface du papier est pleine de creux et de bosses : elle renvoie la lumière dans de nombreuses directions. C’est aussi pour cela que l’on peut voir des objets qui ne produisent pas de lumière, comme un livre ou un visage : la lumière qu’ils renvoient entre dans nos yeux. Et comme cette lumière part dans toutes les directions, on voit l’objet de n’importe quel endroit de la pièce.'],

        ['h2', 'Pour aller plus loin : la loi de la réflexion'],
        ['p', 'La droite perpendiculaire à la surface du miroir, au point où arrive la lumière, s’appelle la <strong>normale</strong>. L’angle entre la lumière qui arrive sur le miroir (le rayon incident) et la normale est l’<strong>angle d’incidence</strong> ; l’angle entre la lumière qui repart du miroir (le rayon réfléchi) et la normale est l’<strong>angle de réflexion</strong>.'],
        ['p', '<strong>Loi de la réflexion</strong> : l’angle d’incidence et l’angle de réflexion sont toujours égaux. De plus, le rayon incident, le rayon réfléchi et la normale sont dans un même plan. Même sur une surface rugueuse comme le papier, chacune des minuscules facettes respecte cette loi.'],
        ['img', {
          src: '/img/learn/reflection-law-fr.svg',
          alt: 'Figure : Un rayon de lumière arrive en biais sur un miroir plan et se réfléchit. La ligne pointillée perpendiculaire au miroir, au point où arrive la lumière, est la normale. L’angle entre le rayon incident et la normale est l’angle d’incidence ; l’angle entre le rayon réfléchi et la normale est l’angle de réflexion. Les deux angles sont égaux.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Les deux angles se mesurent à partir de la <strong>normale</strong>, et non à partir de la surface du miroir. Les mesurer à partir du miroir est une erreur très fréquente.',
          'Si l’on éclaire le miroir perpendiculairement, l’angle d’incidence vaut 0°. L’angle de réflexion vaut aussi 0° : la lumière repart exactement par le chemin d’où elle est venue.',
          'Si l’on tourne le miroir d’un certain angle, la normale tourne avec lui. La lumière réfléchie tourne donc du <strong>double</strong> de cet angle. C’est l’une des raisons pour lesquelles, à l’étape 3, la tache a beaucoup bougé alors que le miroir n’était qu’un peu soulevé. Et plus le plafond est loin, plus la tache se déplace pour un même angle.',
        ]],
        ['p', '<strong>Mesurer sur une feuille.</strong> Couvrez l’avant de la lampe avec du carton épais en ne laissant qu’une fente étroite : vous obtenez un mince faisceau de lumière. Posez le miroir debout sur la feuille, perpendiculaire au papier, et tracez au crayon un trait le long de sa face arrière (la face argentée). Éclairez de façon que le faisceau rase le papier et atteigne le miroir. Repassez au crayon la lumière qui arrive et celle qui repart, tracez la normale, puis mesurez au rapporteur l’angle d’incidence et l’angle de réflexion. Les deux angles sont presque égaux : l’écart ne dépasse pas quelques degrés.'],

        ['h2', 'Dans le jeu'],
        ['p', 'PRISM, le jeu de casse-tête lumineux d’A Driven, commence par des miroirs au chapitre 1, « Reflect » (réfléchir). Les niveaux de ce chapitre ne comportent que trois sortes de pièces : des sources de lumière, des miroirs et des cristaux. Une source de lumière émet dans une direction un faisceau d’une seule couleur : rouge, vert ou bleu. Un cristal s’allume quand il reçoit une lumière de sa couleur. Quand tous les cristaux sont allumés, le niveau est résolu.'],
        ['p', 'Chaque miroir est posé en diagonale dans une case de la grille. Quand on le touche, il tourne de 90° et passe de la forme « / » à la forme « \\ », et inversement. Ce sont ses deux seules positions. La lumière ne va que vers le haut, le bas, la gauche ou la droite : elle arrive donc toujours sur le miroir à 45° et tourne toujours de 90°. C’est l’inclinaison du miroir qui décide de quel côté elle tourne.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Carte du principe du chapitre 1, « Reflect » (réfléchir), de PRISM (en anglais, comme dans le jeu). En haut, l’objectif : « Light every crystal to finish a level. Tap a piece to steer the beam. » (allumez tous les cristaux pour finir un niveau ; touchez une pièce pour diriger le faisceau). Dans le plateau « Before tap » (avant de toucher), le faisceau bleu d’une source de lumière située à gauche rencontre un miroir en forme de « \\ » et part vers le bas, sans atteindre le cristal du haut. Dans le plateau « After tap » (après avoir touché), le miroir a pris la forme « / », le faisceau part vers le haut et le cristal bleu s’allume. En bas, une courte explication de la réflexion et la règle du jeu.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Avec la loi de la réflexion, l’angle d’incidence et l’angle de réflexion valent tous deux 45° : il y a donc 90° entre la lumière qui arrive et celle qui repart. Et quand le miroir tourne de 90°, la lumière réfléchie tourne du double, soit 180°. Sur la carte ci-dessus, la lumière qui partait vers le bas part vers le haut après une seule touche : en voici un exemple.'],
        ['p', 'Dans la <a href="/play/">version d’essai pour navigateur</a>, on peut jouer tout de suite aux 14 niveaux du chapitre 1, sans installation ni inscription (le jeu est en anglais). En classe, demandez aux élèves de dire de quel côté la lumière va tourner <em>avant</em> de toucher le miroir. C’est un bon entraînement pour prévoir la direction de la lumière réfléchie. Le déroulé minute par minute se trouve dans la <a href="/fr/teach-reflection/">séance de 20 minutes</a>.'],
      ],
      check: [
        {
          q: 'Si l’on éclaire un miroir avec une lampe de poche perpendiculairement à sa surface, où va la lumière réfléchie ?',
          a: 'Elle revient vers la lampe par le même chemin. La lumière arrive le long de la normale : l’angle d’incidence vaut 0°, et l’angle de réflexion vaut aussi 0°.',
        },
        {
          q: 'Si l’angle d’incidence vaut 30°, combien vaut l’angle de réflexion ? Et l’angle entre le rayon incident et le rayon réfléchi ?',
          a: 'L’angle de réflexion vaut 30°. Les deux angles se mesurent de part et d’autre de la normale : l’angle entre les deux rayons vaut donc 30° + 30° = 60°.',
        },
        {
          q: 'Dans PRISM, une lumière qui va vers la droite rencontre un miroir en forme de « / ». Dans quelle direction part-elle ? Et après avoir touché le miroir une fois ?',
          a: 'Elle part vers le haut. Après une touche, le miroir prend la forme « \\ » et la lumière part vers le bas. Dans les deux cas, la lumière arrive sur le miroir à 45° : elle tourne donc de 90°.',
        },
      ],
      differs: [
        'Un vrai miroir réfléchit la lumière quel que soit l’angle sous lequel elle arrive, avec un angle de réflexion égal à l’angle d’incidence, et on peut le tourner petit à petit. Dans le jeu, la lumière ne va que vers le haut, le bas, la gauche ou la droite, et chaque touche fait passer le miroir d’une position à l’autre, à 90° d’écart : la lumière tourne donc toujours d’exactement 90°.',
        'Un miroir de maison est une plaque de verre recouverte au dos d’une fine couche de métal, elle-même peinte : une seule face sert de miroir. Les miroirs du jeu réfléchissent la lumière des deux côtés.',
        'Un vrai miroir absorbe un peu de lumière : la lumière réfléchie est un peu moins vive que la lumière qui arrive. Le jeu ne tient pas compte de l’intensité de la lumière, et les miroirs ne changent pas non plus sa couleur.',
        'En réalité, presque tous les objets réfléchissent la lumière, et les surfaces rugueuses la renvoient dans de nombreuses directions. Dans le jeu, les seules pièces qui réfléchissent la lumière sont les miroirs et les miroirs semi-réfléchissants du chapitre 2 ; les cristaux, les sources de lumière et les murs absorbent la lumière qui les atteint.',
      ],
    },

    id: {
      title: 'Pemantulan cahaya',
      seoTitle: 'Pemantulan cahaya dan hukum pemantulan: sudut datang dan sudut pantul dengan gambar | PRISM',
      subtitle: 'Mudah dipahami lewat percobaan dengan cermin tangan · PRISM bab 1 “Reflect” (memantulkan)',
      desc: 'Apa itu pemantulan cahaya, dijelaskan lewat percobaan dengan cermin tangan dan senter agar mudah dipahami siswa SD, lalu dilanjutkan ke hukum pemantulan di SMP (sudut datang = sudut pantul) dan cermin di bab 1 puzzle cahaya PRISM.',
      definition: 'Pemantulan cahaya adalah peristiwa ketika cahaya yang merambat mengenai permukaan benda seperti cermin, lalu berubah arah dan berbalik; pada permukaan yang licin, sudut datang dan sudut pantul sama besar.',
      level: 'Kelas 5–6 SD · SMP',
      minutes: '10 menit',
      materials: 'Cermin tangan dan senter. Untuk kegiatan mengukur sudut: kertas, pensil, busur derajat, dan selembar karton tebal.',
      curriculum: 'Berkaitan dengan Kurikulum Merdeka. Dalam IPAS SD fase C (kelas 5–6), siswa mempelajari cahaya dan sifat-sifatnya: cahaya merambat lurus, dapat dipantulkan, dan dapat dibiaskan. Di SD, kegiatannya terutama berupa pengamatan gejala-gejala tersebut; aturan tentang sudut belum dibahas. Dalam IPA SMP fase D, cahaya dipelajari lebih mendalam, dan di sanalah hukum pemantulan (sudut datang sama dengan sudut pantul) serta cara menggambarkan dengan sinar bagaimana kita melihat benda. Bagian “SMP: hukum pemantulan” di halaman ini sesuai dengan tingkat tersebut.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Kamu hanya perlu satu cermin tangan dan satu senter. Hasilnya lebih jelas kalau ruangan sedikit digelapkan.'],
        ['ol', [
          'Letakkan cermin tangan mendatar di atas meja. Pegang senter miring dan arahkan ke tengah cermin. Cari <strong>titik cahaya terang</strong> yang muncul di langit-langit atau dinding.',
          'Tegakkan senter sedikit demi sedikit, lalu miringkan lagi. Perhatikan ke arah mana titik cahaya bergerak.',
          'Sekarang biarkan senter diam, lalu angkat sedikit ujung cermin yang dekat dengan senter dengan menyelipkan penghapus di bawahnya. Amati apa yang terjadi pada titik cahaya.',
        ]],
        ['note', '<strong>Keselamatan</strong>: jangan pernah mengarahkan cahaya senter atau cahaya yang dipantulkan cermin ke mata orang. Kalau senter dipegang hampir tegak, cahaya pantulnya kembali ke arah wajahmu, jadi jangan menjulurkan wajah di atas cermin. Jangan memakai cermin yang retak.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Cahaya merambat lurus. Cahaya yang mengenai cermin tidak bisa menembusnya, sehingga berubah arah dan berbalik. Inilah <strong>pemantulan cahaya</strong>. Titik cahaya di langit-langit adalah tempat cahaya pantul itu tiba. Kamu bisa membuktikannya dengan menutup cermin memakai tangan: titik cahayanya hilang.'],
        ['p', 'Saat senter dimiringkan, titik cahaya bergerak. Kalau arah cahaya yang masuk ke cermin berubah, arah cahaya yang keluar dari cermin juga ikut berubah. Makin tegak senter, makin dekat titik cahaya ke tempat tepat di atas cermin; makin miring senter, makin jauh titik cahaya bergerak ke sisi yang berlawanan dengan senter.'],
        ['p', 'Walaupun senter tetap diam, titik cahaya juga bergerak ketika hanya cermin yang dimiringkan. Kalau arah cermin diubah, tempat yang dituju cahaya pantul juga berubah. Itulah yang terjadi ketika kamu mengetuk cermin di dalam game.'],
        ['p', 'Coba sorotkan senter ke selembar kertas putih sebagai ganti cermin. Tidak ada titik cahaya yang tajam di langit-langit. Jika diperbesar dengan mikroskop, permukaan kertas ternyata tidak rata, sehingga cahaya dipantulkan dan disebarkan ke banyak arah. Karena itu pula kita bisa melihat benda yang tidak memancarkan cahaya sendiri, seperti buku atau wajah: cahaya yang dipantulkan benda itu masuk ke mata kita. Karena cahaya itu tersebar ke segala arah, benda tersebut terlihat dari mana saja di dalam ruangan.'],

        ['h2', 'SMP: hukum pemantulan'],
        ['p', 'Garis yang tegak lurus permukaan cermin di titik tempat cahaya mengenai cermin disebut <strong>garis normal</strong>. Sudut antara cahaya yang datang ke cermin (sinar datang) dan garis normal disebut <strong>sudut datang</strong>, sedangkan sudut antara cahaya yang keluar dari cermin (sinar pantul) dan garis normal disebut <strong>sudut pantul</strong>.'],
        ['p', '<strong>Hukum pemantulan</strong>: sudut datang selalu sama dengan sudut pantul. Selain itu, sinar datang, sinar pantul, dan garis normal terletak pada satu bidang datar. Bahkan pada permukaan kasar seperti kertas, hukum ini tetap berlaku di setiap bidang kecilnya yang tidak rata.'],
        ['img', {
          src: '/img/learn/reflection-law-id.svg',
          alt: 'Gambar: Seberkas cahaya mengenai cermin datar secara miring lalu dipantulkan. Garis putus-putus yang tegak lurus cermin di titik jatuhnya cahaya adalah garis normal. Sudut antara sinar datang dan garis normal adalah sudut datang; sudut antara sinar pantul dan garis normal adalah sudut pantul. Kedua sudut itu sama besar.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Kedua sudut diukur dari <strong>garis normal</strong>, bukan dari permukaan cermin. Banyak yang keliru mengukurnya dari permukaan cermin.',
          'Jika cahaya disorotkan tegak lurus ke cermin, sudut datangnya 0°. Sudut pantulnya juga 0°, sehingga cahaya kembali persis melalui jalan yang dilaluinya saat datang.',
          'Jika cermin diputar sebesar suatu sudut, garis normal ikut berputar. Karena itu cahaya pantul berputar <strong>dua kali</strong> sudut itu. Inilah salah satu alasan titik cahaya bergerak jauh pada langkah 3 meskipun cermin hanya diangkat sedikit. Makin jauh langit-langit, makin jauh pula titik cahaya bergerak untuk sudut yang sama.',
        ]],
        ['p', '<strong>Mengukur di atas kertas.</strong> Tutup bagian depan senter dengan karton tebal dan sisakan celah sempit saja, sehingga terbentuk berkas cahaya yang tipis. Berdirikan cermin di atas kertas, tegak lurus terhadap kertas, lalu tarik garis dengan pensil di sepanjang sisi belakang cermin (sisi yang dilapisi perak). Sorotkan cahaya sehingga berkasnya menyusuri permukaan kertas dan mengenai cermin. Jiplak cahaya yang datang dan cahaya yang keluar dengan pensil, gambar garis normal, lalu ukur sudut datang dan sudut pantul dengan busur derajat. Hasilnya, kedua sudut hampir sama: selisihnya hanya beberapa derajat.'],

        ['h2', 'Di dalam game'],
        ['p', 'PRISM, puzzle cahaya buatan A Driven, dimulai dengan cermin di bab 1, “Reflect” (memantulkan). Papan di bab ini hanya berisi tiga jenis keping: sumber cahaya, cermin, dan kristal. Sumber cahaya menembakkan cahaya satu warna, merah, hijau, atau biru, ke satu arah. Kristal menyala ketika menerima cahaya dengan warnanya sendiri. Jika semua kristal menyala, papan itu selesai.'],
        ['p', 'Setiap cermin diletakkan diagonal di dalam satu kotak petak. Jika cermin diketuk, cermin berputar 90° dan berganti antara bentuk “/” dan bentuk “\\”. Hanya dua posisi inilah yang dimiliki cermin. Cahaya hanya bergerak ke atas, bawah, kiri, atau kanan, sehingga selalu mengenai cermin dengan sudut 45° dan selalu berbelok 90°. Ke arah mana cahaya berbelok ditentukan oleh arah kemiringan cermin.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Kartu prinsip bab 1 PRISM, “Reflect” (memantulkan), dalam bahasa Inggris seperti yang tampil di game. Di bagian atas tertulis tujuan “Light every crystal to finish a level. Tap a piece to steer the beam.” (nyalakan semua kristal untuk menyelesaikan level; ketuk keping untuk mengarahkan cahaya). Pada papan “Before tap” (sebelum diketuk), cahaya biru dari sumber cahaya di kiri mengenai cermin berbentuk “\\” dan berbelok ke bawah, sehingga tidak sampai ke kristal di atas. Pada papan “After tap” (setelah diketuk), cermin berubah menjadi bentuk “/”, cahaya berbelok ke atas, dan kristal biru menyala. Di bawahnya ada penjelasan singkat tentang pemantulan dan aturan game.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Menurut hukum pemantulan di SMP, sudut datang dan sudut pantul sama-sama 45°, sehingga sudut antara cahaya yang masuk dan cahaya yang keluar adalah 90°. Lalu, jika cermin berputar 90°, cahaya pantul berputar dua kali lipatnya, yaitu 180°. Pada kartu di atas, cahaya yang tadinya menuju ke bawah berbalik menuju ke atas dengan satu ketukan: itulah contohnya.'],
        ['p', 'Di <a href="/play/">versi coba di browser</a>, kamu bisa langsung memainkan 14 papan bab 1 tanpa memasang aplikasi atau mendaftar (game-nya berbahasa Inggris). Di kelas, minta siswa mengatakan ke arah mana cahaya akan berbelok <em>sebelum</em> mengetuk. Ini melatih kemampuan memperkirakan arah cahaya pantul. Urutan pelajaran menit demi menit ada di <a href="/id/teach-reflection/">rencana pelajaran 20 menit</a>.'],
      ],
      check: [
        {
          q: 'Jika cahaya senter disorotkan tegak lurus ke permukaan cermin, ke mana cahaya pantulnya pergi?',
          a: 'Cahaya kembali ke arah senter melalui jalan yang sama saat datang. Cahaya datang di sepanjang garis normal, jadi sudut datangnya 0°, dan sudut pantulnya juga 0°.',
        },
        {
          q: 'Jika sudut datang 30°, berapa besar sudut pantulnya? Berapa besar sudut antara sinar datang dan sinar pantul?',
          a: 'Sudut pantulnya 30°. Kedua sudut diukur di kedua sisi garis normal, jadi sudut antara kedua sinar adalah 30° + 30° = 60°.',
        },
        {
          q: 'Di PRISM, cahaya yang bergerak ke kanan bertemu cermin berbentuk “/”. Ke arah mana cahaya itu pergi? Bagaimana jika cermin diketuk sekali?',
          a: 'Cahaya berbelok ke atas. Jika diketuk sekali, cermin menjadi berbentuk “\\” dan cahaya berbelok ke bawah. Dalam kedua kasus, cahaya mengenai cermin dengan sudut 45°, sehingga berbelok 90°.',
        },
      ],
      differs: [
        'Cermin sungguhan memantulkan cahaya yang datang dari sudut berapa pun, selalu dengan sudut pantul yang sama dengan sudut datang. Cermin juga bisa diputar sedikit demi sedikit. Di dalam game, cahaya hanya bergerak ke atas, bawah, kiri, atau kanan, dan setiap ketukan membuat cermin berganti di antara dua posisi yang berselisih 90°, sehingga cahaya selalu berbelok tepat 90°.',
        'Cermin di rumah adalah kaca yang bagian belakangnya dilapisi logam tipis lalu dicat, sehingga hanya satu sisi yang berfungsi sebagai cermin. Cermin di dalam game memantulkan cahaya dari kedua sisinya.',
        'Cermin sungguhan menyerap sedikit cahaya, sehingga cahaya pantul sedikit lebih redup daripada cahaya yang datang. Game tidak memperhitungkan terang cahaya, dan cermin juga tidak mengubah warna cahaya.',
        'Dalam kenyataan, hampir semua benda memantulkan cahaya, dan permukaan yang kasar menyebarkan pantulannya ke banyak arah. Di dalam game, keping yang memantulkan cahaya hanyalah cermin dan cermin setengah tembus di bab 2; kristal, sumber cahaya, dan dinding menyerap cahaya yang mengenainya.',
      ],
    },

    de: {
      title: 'Die Reflexion des Lichts',
      seoTitle: 'Reflexion des Lichts und Reflexionsgesetz: Einfallswinkel und Reflexionswinkel mit Skizze | PRISM',
      subtitle: 'Einfach verstehen mit einem Versuch mit dem Handspiegel · PRISM, Kapitel 1 „Reflect“ (reflektieren)',
      desc: 'Was die Reflexion des Lichts ist, erklärt mit einem Versuch mit Handspiegel und Taschenlampe, den schon Grundschulkinder leicht verstehen, und von dort weiter zum Reflexionsgesetz der Sekundarstufe I (Einfallswinkel = Reflexionswinkel) und zu den Spiegeln in Kapitel 1 des Lichtpuzzles PRISM.',
      definition: 'Die Reflexion des Lichts ist die Erscheinung, bei der Licht auf die Oberfläche eines Gegenstands wie eines Spiegels trifft, seine Richtung ändert und zurückgeworfen wird; an einer glatten Fläche sind Einfallswinkel und Reflexionswinkel gleich groß.',
      level: 'Klasse 5–6 · Sekundarstufe I',
      minutes: '10 Minuten',
      materials: 'Ein Handspiegel und eine Taschenlampe. Für das Messen der Winkel: Papier, ein Bleistift, ein Geodreieck oder Winkelmesser und ein Stück dicke Pappe.',
      curriculum: 'Steht im Zusammenhang mit den Lehrplänen der Länder; die genaue Einordnung ist je nach Bundesland verschieden. Im Sachunterricht der Grundschule beschäftigen sich die Kinder mit Licht und seinen Eigenschaften, etwa damit, dass sich Licht geradlinig ausbreitet und an Gegenständen zurückgeworfen wird. Dort geht es vor allem um das Beobachten dieser Erscheinungen; Regeln über Winkel kommen noch nicht vor. Im Physikunterricht der Sekundarstufe I wird im Bereich Optik das Licht genauer untersucht, und dort gehören das Reflexionsgesetz (Einfallswinkel gleich Reflexionswinkel) und die Darstellung mit Lichtstrahlen, wie wir Gegenstände sehen, hin. Diesem Niveau entspricht der Abschnitt „Sekundarstufe I: das Reflexionsgesetz“ auf dieser Seite.',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Du brauchst nur einen Handspiegel und eine Taschenlampe. Es klappt besser, wenn du das Zimmer etwas abdunkelst.'],
        ['ol', [
          'Leg den Handspiegel flach auf den Tisch. Halte die Taschenlampe schräg und leuchte auf die Mitte des Spiegels. Such den <strong>hellen Lichtfleck</strong>, der an der Decke oder an einer Wand erscheint.',
          'Stell die Taschenlampe nach und nach steiler und neige sie dann wieder. Beobachte, in welche Richtung der Lichtfleck wandert.',
          'Halte die Taschenlampe jetzt still und heb den Rand des Spiegels, der zur Taschenlampe zeigt, ein wenig an, indem du einen Radiergummi darunterschiebst. Beobachte, was mit dem Lichtfleck passiert.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Leuchte niemandem mit der Taschenlampe oder mit dem vom Spiegel zurückgeworfenen Licht in die Augen. Wenn du die Taschenlampe fast senkrecht hältst, kommt das reflektierte Licht zu deinem Gesicht zurück, also beug dich nicht über den Spiegel. Benutze keinen gesprungenen Spiegel.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'Licht breitet sich geradlinig aus. Trifft es auf den Spiegel, kann es nicht hindurch, sondern ändert seine Richtung und wird zurückgeworfen. Das ist die <strong>Reflexion des Lichts</strong>. Der Fleck an der Decke ist die Stelle, an der das reflektierte Licht ankommt. Das kannst du prüfen, indem du den Spiegel mit der Hand abdeckst: Der Fleck verschwindet.'],
        ['p', 'Als du die Taschenlampe geneigt hast, hat sich der Lichtfleck bewegt. Ändert sich die Richtung des Lichts, das auf den Spiegel fällt, ändert sich auch die Richtung des Lichts, das vom Spiegel kommt. Je steiler die Taschenlampe, desto näher rückt der Fleck an die Stelle genau über dem Spiegel; je flacher, desto weiter wandert er weg, auf die der Taschenlampe gegenüberliegende Seite.'],
        ['p', 'Obwohl die Taschenlampe stillstand, hat sich der Fleck auch bewegt, als du nur den Spiegel geneigt hast. Ändert man die Ausrichtung des Spiegels, ändert sich auch, wohin das reflektierte Licht geht. Genau das passiert, wenn du im Spiel auf einen Spiegel tippst.'],
        ['p', 'Leuchte statt auf den Spiegel einmal auf ein weißes Blatt Papier. An der Decke entsteht kein scharfer Fleck. Unter dem Mikroskop sieht man, dass die Oberfläche des Papiers voller Unebenheiten ist; sie wirft das Licht in viele Richtungen zurück. Deshalb können wir auch Dinge sehen, die selbst kein Licht aussenden, etwa ein Buch oder ein Gesicht: Das Licht, das sie zurückwerfen, gelangt in unsere Augen. Und weil dieses Licht in alle Richtungen gestreut wird, siehst du den Gegenstand von jedem Platz im Zimmer aus.'],

        ['h2', 'Sekundarstufe I: das Reflexionsgesetz'],
        ['p', 'Die Gerade, die an der Stelle, an der das Licht auftrifft, senkrecht auf der Spiegelfläche steht, heißt <strong>Lot</strong> (Einfallslot). Der Winkel zwischen dem Licht, das auf den Spiegel fällt (einfallender Strahl), und dem Lot ist der <strong>Einfallswinkel</strong>; der Winkel zwischen dem Licht, das vom Spiegel kommt (reflektierter Strahl), und dem Lot ist der <strong>Reflexionswinkel</strong>.'],
        ['p', '<strong>Reflexionsgesetz</strong>: Einfallswinkel und Reflexionswinkel sind immer gleich groß. Außerdem liegen einfallender Strahl, reflektierter Strahl und Lot in einer Ebene. Selbst an einer rauen Oberfläche wie Papier gilt dieses Gesetz für jede der winzigen Teilflächen.'],
        ['img', {
          src: '/img/learn/reflection-law-de.svg',
          alt: 'Abbildung: Ein Lichtstrahl trifft schräg auf einen ebenen Spiegel und wird reflektiert. Die gestrichelte Linie, die dort, wo das Licht auftrifft, senkrecht auf dem Spiegel steht, ist das Lot. Der Winkel zwischen dem einfallenden Strahl und dem Lot ist der Einfallswinkel; der Winkel zwischen dem reflektierten Strahl und dem Lot ist der Reflexionswinkel. Die beiden Winkel sind gleich groß.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Beide Winkel werden vom <strong>Lot</strong> aus gemessen, nicht von der Spiegelfläche. Sie von der Spiegelfläche aus zu messen, ist ein sehr häufiger Fehler.',
          'Leuchtest du senkrecht auf den Spiegel, beträgt der Einfallswinkel 0°. Der Reflexionswinkel ist ebenfalls 0°, das Licht läuft also genau auf dem Weg zurück, auf dem es gekommen ist.',
          'Drehst du den Spiegel um einen bestimmten Winkel, dreht sich das Lot mit. Deshalb dreht sich das reflektierte Licht um das <strong>Doppelte</strong> dieses Winkels. Das ist einer der Gründe, warum sich der Lichtfleck in Schritt 3 so weit bewegt hat, obwohl der Spiegel nur ein wenig angehoben wurde. Außerdem gilt: Je weiter die Decke entfernt ist, desto weiter wandert der Fleck beim gleichen Winkel.',
        ]],
        ['p', '<strong>Auf dem Papier nachmessen.</strong> Deck die Vorderseite der Taschenlampe mit dicker Pappe ab und lass nur einen schmalen Schlitz frei: So entsteht ein dünnes Lichtbündel. Stell den Spiegel senkrecht auf ein Blatt Papier und zieh mit dem Bleistift eine Linie an seiner Rückseite (der verspiegelten Seite) entlang. Leuchte so, dass das Lichtbündel über das Papier streift und auf den Spiegel trifft. Zeichne das ankommende und das zurückgeworfene Licht mit dem Bleistift nach, zeichne das Lot ein und miss Einfallswinkel und Reflexionswinkel mit dem Winkelmesser. Du wirst sehen, dass beide fast gleich groß sind: Der Unterschied beträgt nur wenige Grad.'],

        ['h2', 'Im Spiel'],
        ['p', 'PRISM, das Lichtpuzzle von A Driven, beginnt in Kapitel 1, „Reflect“ (reflektieren), mit Spiegeln. Auf den Spielfeldern dieses Kapitels gibt es nur drei Arten von Teilen: Lichtquellen, Spiegel und Kristalle. Eine Lichtquelle sendet in eine Richtung einen Lichtstrahl in einer Farbe aus: Rot, Grün oder Blau. Ein Kristall leuchtet auf, wenn er Licht seiner eigenen Farbe empfängt. Wenn alle Kristalle leuchten, ist das Spielfeld gelöst.'],
        ['p', 'Jeder Spiegel steht diagonal in einem Feld des Rasters. Tippst du ihn an, dreht er sich um 90° und wechselt zwischen der Form „/“ und der Form „\\“. Das sind seine einzigen beiden Stellungen. Das Licht läuft nur nach oben, unten, links oder rechts, trifft also immer unter 45° auf den Spiegel und wird immer um 90° abgelenkt. In welche Richtung, hängt davon ab, wie der Spiegel geneigt ist.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Prinzipkarte zu Kapitel 1, „Reflect“ (reflektieren), von PRISM (auf Englisch, wie im Spiel). Oben steht das Ziel „Light every crystal to finish a level. Tap a piece to steer the beam.“ (Bring alle Kristalle zum Leuchten, um ein Level zu beenden; tippe ein Teil an, um den Strahl zu lenken). Auf dem Spielfeld „Before tap“ (vor dem Tippen) trifft der blaue Strahl einer Lichtquelle links auf einen Spiegel in Form von „\\“ und wird nach unten abgelenkt, sodass er den Kristall oben verfehlt. Auf dem Spielfeld „After tap“ (nach dem Tippen) hat der Spiegel die Form „/“, der Strahl wird nach oben abgelenkt und der blaue Kristall leuchtet. Darunter stehen eine kurze Erklärung der Reflexion und die Spielregel.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Nach dem Reflexionsgesetz der Sekundarstufe I sind Einfallswinkel und Reflexionswinkel beide 45°, also liegen zwischen dem ankommenden und dem abgehenden Licht 90°. Und dreht sich der Spiegel um 90°, dreht sich das reflektierte Licht um das Doppelte, um 180°. Auf der Karte oben läuft das Licht, das nach unten ging, nach einem einzigen Tippen nach oben: Das ist ein Beispiel dafür.'],
        ['p', 'In der <a href="/play/">Probeversion im Browser</a> kannst du die 14 Spielfelder von Kapitel 1 sofort spielen, ohne etwas zu installieren oder dich zu registrieren (das Spiel ist auf Englisch). Lass im Unterricht die Schülerinnen und Schüler <em>vor</em> dem Tippen sagen, in welche Richtung das Licht abgelenkt wird. So üben sie, die Richtung des reflektierten Lichts vorherzusagen. Den Ablauf der Stunde Minute für Minute findest du im <a href="/de/teach-reflection/">20-Minuten-Unterrichtsentwurf</a>.'],
      ],
      check: [
        {
          q: 'Du leuchtest mit der Taschenlampe senkrecht auf die Spiegelfläche. Wohin geht das reflektierte Licht?',
          a: 'Es kommt auf demselben Weg zur Taschenlampe zurück. Das Licht kommt entlang des Lots an, also ist der Einfallswinkel 0°, und der Reflexionswinkel ist ebenfalls 0°.',
        },
        {
          q: 'Der Einfallswinkel beträgt 30°. Wie groß ist der Reflexionswinkel? Und wie groß ist der Winkel zwischen einfallendem und reflektiertem Strahl?',
          a: 'Der Reflexionswinkel beträgt 30°. Beide Winkel werden auf den zwei Seiten des Lots gemessen, also beträgt der Winkel zwischen den beiden Strahlen 30° + 30° = 60°.',
        },
        {
          q: 'In PRISM trifft ein Strahl, der nach rechts läuft, auf einen Spiegel in Form von „/“. Wohin geht er? Und wenn du den Spiegel einmal antippst?',
          a: 'Er wird nach oben abgelenkt. Nach einmal Tippen hat der Spiegel die Form „\\“ und das Licht wird nach unten abgelenkt. In beiden Fällen trifft das Licht unter 45° auf den Spiegel und wird deshalb um 90° abgelenkt.',
        },
      ],
      differs: [
        'Ein echter Spiegel reflektiert Licht, das unter einem beliebigen Winkel ankommt, immer so, dass der Reflexionswinkel gleich dem Einfallswinkel ist. Außerdem kann man ihn nach und nach ein Stück weiterdrehen. Im Spiel läuft das Licht nur nach oben, unten, links oder rechts, und jedes Tippen lässt den Spiegel zwischen zwei Stellungen wechseln, die 90° auseinanderliegen; das Licht wird also immer genau um 90° abgelenkt.',
        'Ein Spiegel im Haushalt ist eine Glasscheibe, die hinten mit einer dünnen Metallschicht überzogen und darüber lackiert ist; nur eine Seite wirkt als Spiegel. Die Spiegel im Spiel reflektieren das Licht auf beiden Seiten.',
        'Ein echter Spiegel schluckt (absorbiert) ein wenig Licht, deshalb ist das reflektierte Licht etwas schwächer als das ankommende. Das Spiel berücksichtigt die Helligkeit des Lichts nicht, und die Spiegel ändern auch seine Farbe nicht.',
        'In Wirklichkeit reflektieren fast alle Gegenstände Licht, und raue Oberflächen streuen es in viele Richtungen. Im Spiel reflektieren nur die Spiegel und die halbdurchlässigen Spiegel aus Kapitel 2 das Licht; Kristalle, Lichtquellen und Wände schlucken das Licht, das auf sie trifft.',
      ],
    },

    'pt-BR': {
      title: 'A reflexão da luz',
      seoTitle: 'Reflexão da luz e lei da reflexão: ângulo de incidência e ângulo de reflexão com desenho | PRISM',
      subtitle: 'Entenda fácil com um experimento com espelho de mão · PRISM, capítulo 1 “Reflect” (refletir)',
      desc: 'O que é a reflexão da luz, explicada com um experimento com espelho de mão e lanterna para que qualquer aluno dos anos iniciais entenda, e como chegar daí à lei da reflexão dos anos finais (ângulo de incidência = ângulo de reflexão) e aos espelhos do capítulo 1 do quebra-cabeça de luz PRISM.',
      definition: 'A reflexão da luz é o fenômeno em que a luz que se propaga atinge a superfície de um objeto, como um espelho, muda de direção e volta; em uma superfície lisa, o ângulo de incidência e o ângulo de reflexão são iguais.',
      level: '5º e 6º ano · anos finais do Ensino Fundamental',
      minutes: '10 minutos',
      materials: 'Um espelho de mão e uma lanterna. Para a atividade de medir ângulos: papel, lápis, transferidor e um pedaço de papelão grosso.',
      curriculum: 'Relaciona-se com a BNCC. Nos anos iniciais do Ensino Fundamental, a área de Ciências trata da luz e de seus efeitos: a luz se propaga em linha reta e é refletida por superfícies como os espelhos. Nos anos iniciais o trabalho é sobretudo de observação desses fenômenos; regras sobre ângulos ainda não aparecem. Nos anos finais do Ensino Fundamental, Ciências retoma a luz com mais detalhe, e é aí que se encaixam a lei da reflexão (o ângulo de incidência é igual ao ângulo de reflexão) e o uso de raios para representar como vemos os objetos. A parte “Anos finais: a lei da reflexão” desta página corresponde a esse nível.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Você só precisa de um espelho de mão e uma lanterna. Fica mais fácil de ver se o cômodo estiver um pouco escuro.'],
        ['ol', [
          'Deite o espelho de mão sobre a mesa. Segure a lanterna inclinada e ilumine o centro do espelho. Procure o <strong>ponto de luz brilhante</strong> que aparece no teto ou em uma parede.',
          'Vá deixando a lanterna cada vez mais em pé e depois incline-a de novo. Observe para que lado o ponto de luz se move.',
          'Agora deixe a lanterna parada e levante um pouco a borda do espelho que fica do lado da lanterna, colocando uma borracha embaixo dela. Observe o que acontece com o ponto de luz.',
        ]],
        ['note', '<strong>Segurança</strong>: nunca aponte a luz da lanterna nem a luz refletida pelo espelho para os olhos de alguém. Se você deixar a lanterna quase em pé, a luz refletida volta para o seu rosto, então não se debruce sobre o espelho. Não use um espelho trincado.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'A luz se propaga em linha reta. Quando bate no espelho, não consegue atravessá-lo, então muda de direção e volta. Isso é a <strong>reflexão da luz</strong>. O ponto no teto é o lugar aonde chega a luz refletida. Você pode conferir tapando o espelho com a mão: o ponto desaparece.'],
        ['p', 'Quando você inclinou a lanterna, o ponto de luz se moveu. Se a direção da luz que entra no espelho muda, a direção da luz que sai dele também muda. Quanto mais em pé fica a lanterna, mais o ponto se aproxima do lugar bem acima do espelho; quanto mais inclinada, mais ele se afasta para o lado oposto ao da lanterna.'],
        ['p', 'Mesmo com a lanterna parada, o ponto também se moveu quando você inclinou só o espelho. Se você muda a posição do espelho, muda também o lugar aonde vai a luz refletida. É exatamente isso que acontece quando você toca em um espelho no jogo.'],
        ['p', 'Experimente iluminar uma folha de papel branco no lugar do espelho. Não aparece nenhum ponto nítido no teto. Vista ao microscópio, a superfície do papel é cheia de irregularidades e espalha a luz refletida em muitas direções. É por isso também que conseguimos ver objetos que não produzem luz própria, como um livro ou um rosto: a luz que eles refletem entra nos nossos olhos. E como essa luz se espalha em todas as direções, você vê o objeto de qualquer lugar do cômodo.'],

        ['h2', 'Anos finais: a lei da reflexão'],
        ['p', 'A reta perpendicular à superfície do espelho no ponto onde a luz chega se chama <strong>reta normal</strong>. O ângulo entre a luz que chega ao espelho (raio incidente) e a reta normal é o <strong>ângulo de incidência</strong>, e o ângulo entre a luz que sai do espelho (raio refletido) e a reta normal é o <strong>ângulo de reflexão</strong>.'],
        ['p', '<strong>Lei da reflexão</strong>: o ângulo de incidência e o ângulo de reflexão são sempre iguais. Além disso, o raio incidente, o raio refletido e a reta normal estão em um mesmo plano. Mesmo em uma superfície áspera como o papel, cada uma das suas minúsculas faces obedece a essa lei.'],
        ['img', {
          src: '/img/learn/reflection-law-pt-BR.svg',
          alt: 'Figura: Um raio de luz chega inclinado a um espelho plano e é refletido. A linha tracejada perpendicular ao espelho, no ponto onde a luz chega, é a reta normal. O ângulo entre o raio incidente e a reta normal é o ângulo de incidência; o ângulo entre o raio refletido e a reta normal é o ângulo de reflexão. Os dois ângulos são iguais.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Os dois ângulos são medidos a partir da <strong>reta normal</strong>, e não da superfície do espelho. Medir a partir do espelho é um erro muito comum.',
          'Se você ilumina o espelho na perpendicular, o ângulo de incidência é 0°. O ângulo de reflexão também é 0°, então a luz volta exatamente pelo mesmo caminho por onde veio.',
          'Se você gira o espelho de um certo ângulo, a reta normal gira junto. Por isso a luz refletida gira o <strong>dobro</strong> desse ângulo. Esse é um dos motivos pelos quais, no passo 3, o ponto de luz se moveu tanto quando o espelho foi levantado só um pouco. Além disso, quanto mais longe está o teto, mais o ponto se desloca para o mesmo ângulo.',
        ]],
        ['p', '<strong>Meça no papel.</strong> Cubra a frente da lanterna com papelão grosso, deixando só uma fenda estreita: assim você obtém um feixe de luz fino. Coloque o espelho em pé sobre uma folha, perpendicular ao papel, e trace com o lápis uma linha ao longo da face de trás dele (a face prateada). Ilumine de modo que o feixe passe rente ao papel e chegue ao espelho. Contorne com o lápis a luz que entra e a que sai, desenhe a reta normal e meça com o transferidor o ângulo de incidência e o de reflexão. Você vai ver que os dois são quase iguais: a diferença é de poucos graus.'],

        ['h2', 'No jogo'],
        ['p', 'PRISM, o quebra-cabeça de luz da A Driven, começa com espelhos no capítulo 1, “Reflect” (refletir). Os tabuleiros deste capítulo têm só três tipos de peça: fontes de luz, espelhos e cristais. Uma fonte de luz lança em uma direção um raio de uma cor: vermelho, verde ou azul. Um cristal acende quando recebe luz da sua própria cor. Quando todos os cristais estão acesos, o tabuleiro está resolvido.'],
        ['p', 'Cada espelho fica na diagonal dentro de uma casa da grade. Se você toca nele, ele gira 90° e alterna entre a forma “/” e a forma “\\”. Essas são as suas duas únicas posições. A luz só anda para cima, para baixo, para a esquerda ou para a direita, então sempre chega ao espelho a 45° e sempre gira 90°. Para que lado ela gira depende da inclinação do espelho.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Cartão do princípio do capítulo 1, “Reflect” (refletir), de PRISM (em inglês, como aparece no jogo). No alto está o objetivo “Light every crystal to finish a level. Tap a piece to steer the beam.” (acenda todos os cristais para terminar uma fase; toque em uma peça para guiar o raio). No tabuleiro “Before tap” (antes de tocar), o raio azul de uma fonte de luz à esquerda bate em um espelho em forma de “\\” e gira para baixo, sem chegar ao cristal de cima. No tabuleiro “After tap” (depois de tocar), o espelho passou a ter a forma “/”, o raio gira para cima e o cristal azul acende. Embaixo há uma breve explicação da reflexão e a regra do jogo.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Pela lei da reflexão dos anos finais, o ângulo de incidência e o de reflexão medem os dois 45°, então entre a luz que entra e a que sai há 90°. E se o espelho gira 90°, a luz refletida gira o dobro, 180°. No cartão acima, a luz que ia para baixo passa a ir para cima com um único toque: é um exemplo disso.'],
        ['p', 'Na <a href="/play/">versão de teste para o navegador</a>, você pode resolver na hora os 14 tabuleiros do capítulo 1 sem instalar nada nem se cadastrar (o jogo está em inglês). Na aula, peça aos alunos que digam para que lado a luz vai girar <em>antes</em> de tocar. Assim eles praticam prever a direção da luz refletida. A sequência da aula, minuto a minuto, está no <a href="/pt-BR/teach-reflection/">plano de aula de 20 minutos</a>.'],
      ],
      check: [
        {
          q: 'Se você ilumina um espelho com a lanterna na perpendicular à superfície, para onde vai a luz refletida?',
          a: 'Ela volta para a lanterna pelo mesmo caminho por onde veio. A luz chega ao longo da reta normal, então o ângulo de incidência é 0°, e o ângulo de reflexão também é 0°.',
        },
        {
          q: 'Se o ângulo de incidência é 30°, quanto mede o ângulo de reflexão? E o ângulo entre o raio incidente e o raio refletido?',
          a: 'O ângulo de reflexão mede 30°. Os dois ângulos são medidos um de cada lado da reta normal, então o ângulo entre os dois raios é 30° + 30° = 60°.',
        },
        {
          q: 'No PRISM, um raio que vai para a direita encontra um espelho em forma de “/”. Para onde ele vai? E se você tocar no espelho uma vez?',
          a: 'Ele gira para cima. Se você tocar uma vez, o espelho passa a ter a forma “\\” e a luz gira para baixo. Nos dois casos a luz chega ao espelho a 45°, então gira 90°.',
        },
      ],
      differs: [
        'Um espelho de verdade reflete a luz que chega com qualquer ângulo, sempre com o ângulo de reflexão igual ao de incidência. Além disso, dá para girar o espelho pouco a pouco. No jogo, a luz só anda para cima, para baixo, para a esquerda ou para a direita, e cada toque faz o espelho alternar entre duas posições separadas por 90°, então a luz sempre gira exatamente 90°.',
        'Os espelhos de casa são um vidro com uma fina camada de metal atrás, coberta de tinta, então só uma face funciona como espelho. Os espelhos do jogo refletem a luz pelos dois lados.',
        'Um espelho de verdade absorve um pouco de luz, então a luz refletida é um pouco mais fraca do que a que chegou. O jogo não leva em conta o brilho da luz, e os espelhos também não mudam a cor dela.',
        'Na realidade, quase todos os objetos refletem a luz, e as superfícies ásperas a espalham em muitas direções. No jogo, as únicas peças que refletem a luz são os espelhos e os espelhos semitransparentes do capítulo 2; os cristais, as fontes de luz e as paredes absorvem a luz que chega até eles.',
      ],
    },

    vi: {
      title: 'Sự phản xạ ánh sáng',
      seoTitle: 'Sự phản xạ ánh sáng và định luật phản xạ: góc tới, góc phản xạ có hình vẽ | PRISM',
      subtitle: 'Hiểu dễ dàng qua thí nghiệm với gương cầm tay · PRISM chương 1 “Reflect” (phản xạ)',
      desc: 'Sự phản xạ ánh sáng là gì? Bài này giải thích bằng thí nghiệm với gương cầm tay và đèn pin để học sinh tiểu học nào cũng hiểu, rồi đi tiếp đến định luật phản xạ ở THCS (góc tới = góc phản xạ) và các tấm gương trong chương 1 của trò chơi giải đố ánh sáng PRISM.',
      definition: 'Sự phản xạ ánh sáng là hiện tượng ánh sáng đang truyền đi gặp bề mặt của một vật như tấm gương thì đổi hướng và quay trở lại; trên bề mặt nhẵn, góc tới và góc phản xạ bằng nhau.',
      level: 'Lớp 5–6 · THCS',
      minutes: '10 phút',
      materials: 'Một chiếc gương cầm tay và một chiếc đèn pin. Với hoạt động đo góc: giấy, bút chì, thước đo góc và một mảnh bìa cứng.',
      curriculum: 'Nội dung liên quan đến Chương trình giáo dục phổ thông 2018. Ở môn Khoa học bậc tiểu học, học sinh tìm hiểu về ánh sáng và tác dụng của nó: ánh sáng truyền theo đường thẳng và bị phản xạ bởi những bề mặt như gương. Ở tiểu học chủ yếu là quan sát các hiện tượng này, chưa có quy tắc về góc. Ở bậc THCS, môn Khoa học tự nhiên quay lại với ánh sáng một cách chi tiết hơn; đó là chỗ định luật phản xạ (góc tới bằng góc phản xạ) và việc dùng tia sáng để biểu diễn cách ta nhìn thấy vật được đưa vào. Phần “THCS: định luật phản xạ” của trang này tương ứng với cấp học đó.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Bạn chỉ cần một chiếc gương cầm tay và một chiếc đèn pin. Nếu căn phòng hơi tối thì sẽ dễ nhìn hơn.'],
        ['ol', [
          'Đặt gương cầm tay nằm trên bàn. Cầm đèn pin nghiêng và chiếu vào giữa gương. Hãy tìm <strong>vệt sáng chói</strong> hiện lên trên trần nhà hoặc trên tường.',
          'Dựng đèn pin thẳng dần lên, rồi lại nghiêng xuống. Quan sát vệt sáng dịch chuyển về phía nào.',
          'Bây giờ giữ yên đèn pin, kê một cục tẩy dưới mép gương ở phía gần đèn pin để nâng mép đó lên một chút. Quan sát xem vệt sáng thay đổi thế nào.',
        ]],
        ['note', '<strong>An toàn</strong>: không bao giờ rọi ánh đèn pin hoặc ánh sáng phản xạ từ gương vào mắt người khác. Nếu dựng đèn pin gần như thẳng đứng, ánh sáng phản xạ sẽ quay lại mặt bạn, vì vậy đừng cúi sát xuống gương. Không dùng gương bị nứt.'],

        ['h2', 'Chuyện gì đã xảy ra?'],
        ['p', 'Ánh sáng truyền theo đường thẳng. Khi đập vào gương, nó không xuyên qua được nên đổi hướng và quay trở lại. Đó là <strong>sự phản xạ ánh sáng</strong>. Vệt sáng trên trần nhà là chỗ ánh sáng phản xạ chiếu tới. Bạn có thể kiểm tra bằng cách lấy tay che gương: vệt sáng biến mất.'],
        ['p', 'Khi bạn nghiêng đèn pin, vệt sáng đã dịch chuyển. Hướng của ánh sáng đi tới gương thay đổi thì hướng của ánh sáng đi ra khỏi gương cũng thay đổi. Đèn pin càng dựng thẳng, vệt sáng càng gần chỗ ngay phía trên gương; đèn pin càng nghiêng, vệt sáng càng xa ra, về phía đối diện với đèn pin.'],
        ['p', 'Ngay cả khi đèn pin đứng yên, vệt sáng cũng dịch chuyển khi bạn chỉ nghiêng gương. Nếu bạn đổi vị trí của gương, nơi ánh sáng phản xạ chiếu tới cũng đổi theo. Đó chính xác là điều xảy ra khi bạn chạm vào một tấm gương trong trò chơi.'],
        ['p', 'Hãy thử chiếu đèn vào một tờ giấy trắng thay cho gương. Trên trần không hiện lên vệt sáng rõ nét nào. Nhìn dưới kính hiển vi, bề mặt tờ giấy đầy chỗ lồi lõm và làm ánh sáng phản xạ tản ra nhiều hướng. Đó cũng là lý do ta nhìn thấy những vật không tự phát sáng, như một quyển sách hay một khuôn mặt: ánh sáng chúng phản xạ đi vào mắt ta. Và vì ánh sáng ấy tản ra mọi hướng, bạn nhìn thấy vật từ bất cứ chỗ nào trong phòng.'],

        ['h2', 'THCS: định luật phản xạ'],
        ['p', 'Đường thẳng vuông góc với mặt gương tại điểm ánh sáng tới được gọi là <strong>pháp tuyến</strong>. Góc giữa tia sáng đi tới gương (tia tới) và pháp tuyến là <strong>góc tới</strong>, còn góc giữa tia sáng đi ra khỏi gương (tia phản xạ) và pháp tuyến là <strong>góc phản xạ</strong>.'],
        ['p', '<strong>Định luật phản xạ</strong>: góc tới và góc phản xạ luôn bằng nhau. Ngoài ra, tia tới, tia phản xạ và pháp tuyến nằm trong cùng một mặt phẳng. Ngay cả trên bề mặt gồ ghề như tờ giấy, từng mặt nhỏ li ti của nó vẫn tuân theo định luật này.'],
        ['img', {
          src: '/img/learn/reflection-law-vi.svg',
          alt: 'Hình vẽ: Một tia sáng chiếu xiên vào một gương phẳng và bị phản xạ. Đường nét đứt vuông góc với gương tại điểm ánh sáng tới là pháp tuyến. Góc giữa tia tới và pháp tuyến là góc tới; góc giữa tia phản xạ và pháp tuyến là góc phản xạ. Hai góc này bằng nhau.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Cả hai góc đều được đo từ <strong>pháp tuyến</strong>, không phải từ mặt gương. Đo từ mặt gương là một lỗi rất hay gặp.',
          'Nếu bạn chiếu ánh sáng vuông góc vào gương thì góc tới là 0°. Góc phản xạ cũng là 0°, nên ánh sáng quay lại đúng theo con đường nó đã đi tới.',
          'Nếu bạn quay gương đi một góc nào đó thì pháp tuyến cũng quay theo. Vì vậy ánh sáng phản xạ quay đi <strong>gấp đôi</strong> góc ấy. Đó là một lý do khiến ở bước 3, chỉ nâng gương lên một chút mà vệt sáng đã dịch chuyển nhiều. Hơn nữa, trần nhà càng xa thì với cùng một góc, vệt sáng càng dịch xa.',
        ]],
        ['p', '<strong>Đo trên giấy.</strong> Dùng bìa cứng che phía trước đèn pin, chỉ chừa một khe hẹp: như vậy bạn có một chùm sáng mảnh. Dựng gương đứng trên một tờ giấy, vuông góc với mặt giấy, rồi dùng bút chì kẻ một đường dọc theo mặt sau của gương (mặt tráng bạc). Chiếu sao cho chùm sáng lướt sát mặt giấy và đến gương. Dùng bút chì đánh dấu đường ánh sáng đi vào và đi ra, vẽ pháp tuyến, rồi đo góc tới và góc phản xạ bằng thước đo góc. Bạn sẽ thấy hai góc gần như bằng nhau: chỉ chênh nhau vài độ.'],

        ['h2', 'Trong trò chơi'],
        ['p', 'PRISM, trò chơi giải đố ánh sáng của A Driven, bắt đầu bằng những tấm gương ở chương 1, “Reflect” (phản xạ). Các bàn chơi của chương này chỉ có ba loại mảnh: nguồn sáng, gương và tinh thể. Nguồn sáng phát ra một tia một màu về một hướng: đỏ, xanh lá hoặc xanh dương. Tinh thể sáng lên khi nhận được ánh sáng cùng màu với nó. Khi mọi tinh thể đều sáng, bàn chơi được giải xong.'],
        ['p', 'Mỗi tấm gương đặt chéo trong một ô của lưới. Nếu bạn chạm vào, nó quay 90° và đổi giữa dạng “/” và dạng “\\”. Đó là hai vị trí duy nhất của nó. Ánh sáng chỉ đi lên, xuống, sang trái hoặc sang phải, nên luôn chạm gương ở góc 45° và luôn quay đi 90°. Nó quay về phía nào thì tùy vào độ nghiêng của gương.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Thẻ nguyên lý của chương 1, “Reflect” (phản xạ), trong PRISM (bằng tiếng Anh, đúng như hiển thị trong trò chơi). Trên cùng là mục tiêu “Light every crystal to finish a level. Tap a piece to steer the beam.” (thắp sáng mọi tinh thể để hoàn thành màn; chạm vào một mảnh để lái tia sáng). Ở bàn chơi “Before tap” (trước khi chạm), tia xanh dương từ nguồn sáng bên trái đập vào một gương dạng “\\” và quay xuống dưới, không tới được tinh thể ở phía trên. Ở bàn chơi “After tap” (sau khi chạm), gương đã chuyển sang dạng “/”, tia sáng quay lên trên và tinh thể xanh dương sáng lên. Bên dưới là phần giải thích ngắn về sự phản xạ và quy tắc của trò chơi.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Theo định luật phản xạ ở THCS, góc tới và góc phản xạ đều là 45°, nên giữa ánh sáng đi vào và ánh sáng đi ra là 90°. Và nếu gương quay 90° thì ánh sáng phản xạ quay gấp đôi, tức 180°. Trên thẻ ở trên, tia sáng đang đi xuống chuyển sang đi lên chỉ sau một lần chạm: đó là một ví dụ.'],
        ['p', 'Trong <a href="/play/">bản chơi thử trên trình duyệt</a>, bạn có thể giải ngay 14 bàn chơi của chương 1 mà không cần cài đặt hay đăng ký gì (trò chơi bằng tiếng Anh). Trong giờ học, hãy cho học sinh nói trước ánh sáng sẽ rẽ về phía nào <em>trước khi</em> chạm. Như vậy các em luyện cách dự đoán hướng của ánh sáng phản xạ. Trình tự từng phút của tiết học có trong <a href="/vi/teach-reflection/">giáo án 20 phút</a>.'],
      ],
      check: [
        {
          q: 'Nếu bạn chiếu đèn pin vuông góc vào mặt gương thì ánh sáng phản xạ đi về đâu?',
          a: 'Nó quay trở lại đèn pin theo đúng con đường đã đi tới. Ánh sáng tới dọc theo pháp tuyến nên góc tới là 0°, và góc phản xạ cũng là 0°.',
        },
        {
          q: 'Nếu góc tới là 30° thì góc phản xạ bằng bao nhiêu? Còn góc giữa tia tới và tia phản xạ?',
          a: 'Góc phản xạ là 30°. Hai góc được đo ở hai bên của pháp tuyến, nên góc giữa hai tia là 30° + 30° = 60°.',
        },
        {
          q: 'Trong PRISM, một tia đang đi sang phải gặp một gương dạng “/”. Nó đi về đâu? Và nếu bạn chạm vào gương một lần thì sao?',
          a: 'Nó quay lên trên. Nếu bạn chạm một lần, gương chuyển sang dạng “\\” và ánh sáng quay xuống dưới. Trong cả hai trường hợp ánh sáng tới gương ở góc 45° nên quay đi 90°.',
        },
      ],
      differs: [
        'Một tấm gương thật phản xạ ánh sáng tới ở bất kì góc nào, luôn với góc phản xạ bằng góc tới. Ngoài ra, bạn có thể quay gương từng chút một. Trong trò chơi, ánh sáng chỉ đi lên, xuống, sang trái hoặc sang phải, và mỗi lần chạm làm gương đổi giữa hai vị trí lệch nhau 90°, nên ánh sáng luôn quay đúng 90°.',
        'Gương trong nhà là một tấm kính có phủ một lớp kim loại mỏng ở mặt sau, bên ngoài sơn che, nên chỉ một mặt có tác dụng làm gương. Các gương trong trò chơi phản xạ ánh sáng cả hai mặt.',
        'Một tấm gương thật hấp thụ một ít ánh sáng, nên ánh sáng phản xạ yếu hơn một chút so với ánh sáng tới. Trò chơi không tính độ sáng của ánh sáng, và các gương cũng không đổi màu của nó.',
        'Ngoài đời, hầu như mọi vật đều phản xạ ánh sáng, và những bề mặt gồ ghề làm ánh sáng tản ra nhiều hướng. Trong trò chơi, chỉ có gương và gương bán mờ ở chương 2 phản xạ ánh sáng; tinh thể, nguồn sáng và tường hấp thụ ánh sáng chiếu tới chúng.',
      ],
    },

    it: {
      title: 'La riflessione della luce',
      seoTitle: 'Riflessione della luce e legge della riflessione: angolo di incidenza e di riflessione con disegni | PRISM',
      subtitle: 'Capirla facilmente con un esperimento con lo specchietto · PRISM, capitolo 1 «Reflect» (riflettere)',
      desc: 'Che cos’è la riflessione della luce, spiegata con un esperimento con uno specchietto e una torcia, così che la capisca qualsiasi alunno della primaria, e come passare da lì alla legge della riflessione della secondaria di primo grado (angolo di incidenza = angolo di riflessione) e agli specchi del capitolo 1 del puzzle di luce PRISM.',
      definition: 'La riflessione della luce è il fenomeno per cui la luce che si propaga incontra la superficie di un oggetto, come uno specchio, cambia direzione e torna indietro; su una superficie liscia l’angolo di incidenza e l’angolo di riflessione sono uguali.',
      level: 'Classi quarta e quinta della primaria · scuola secondaria di primo grado',
      minutes: '10 minuti',
      materials: 'Uno specchietto e una torcia. Per l’attività di misura degli angoli: carta, matita, goniometro e un pezzo di cartoncino spesso.',
      curriculum: 'Si collega alle Indicazioni nazionali. Nella scuola primaria, in scienze, si osservano la luce e i suoi effetti: la luce si propaga in linea retta e viene riflessa da superfici come gli specchi. Alla primaria il lavoro è soprattutto di osservazione di questi fenomeni; le regole sugli angoli non compaiono ancora. Nella scuola secondaria di primo grado, scienze riprende la luce in modo più dettagliato, ed è lì che trovano posto la legge della riflessione (l’angolo di incidenza è uguale all’angolo di riflessione) e l’uso dei raggi per rappresentare come vediamo gli oggetti. La parte «Secondaria di primo grado: la legge della riflessione» di questa pagina corrisponde a quel livello.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Ti bastano uno specchietto e una torcia. Si vede meglio se la stanza è un po’ buia.'],
        ['ol', [
          'Appoggia lo specchietto sul tavolo. Tieni la torcia inclinata e illumina il centro dello specchio. Cerca la <strong>macchia di luce brillante</strong> che compare sul soffitto o su una parete.',
          'Metti la torcia sempre più in verticale e poi inclinala di nuovo. Osserva da che parte si sposta la macchia di luce.',
          'Ora tieni ferma la torcia e solleva un po’ il bordo dello specchio dalla parte della torcia, mettendo una gomma sotto. Osserva che cosa succede alla macchia di luce.',
        ]],
        ['note', '<strong>Sicurezza</strong>: non puntare mai la luce della torcia né la luce riflessa dallo specchio negli occhi di qualcuno. Se tieni la torcia quasi in verticale, la luce riflessa torna verso il tuo viso, quindi non chinarti sullo specchio. Non usare uno specchio crepato.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'La luce si propaga in linea retta. Quando colpisce lo specchio non riesce ad attraversarlo, quindi cambia direzione e torna indietro. Questa è la <strong>riflessione della luce</strong>. La macchia sul soffitto è il punto in cui arriva la luce riflessa. Puoi verificarlo coprendo lo specchio con la mano: la macchia sparisce.'],
        ['p', 'Quando hai inclinato la torcia, la macchia di luce si è spostata. Se cambia la direzione della luce che arriva sullo specchio, cambia anche la direzione della luce che ne esce. Più la torcia è in verticale, più la macchia si avvicina al punto proprio sopra lo specchio; più è inclinata, più la macchia si allontana dalla parte opposta rispetto alla torcia.'],
        ['p', 'Anche con la torcia ferma, la macchia si è spostata quando hai inclinato solo lo specchio. Se cambi la posizione dello specchio, cambia anche il punto in cui va la luce riflessa. È esattamente quello che succede quando tocchi uno specchio nel gioco.'],
        ['p', 'Prova a illuminare un foglio di carta bianca al posto dello specchio. Sul soffitto non compare nessuna macchia nitida. Al microscopio la superficie della carta è piena di irregolarità e diffonde la luce riflessa in molte direzioni. È anche per questo che vediamo gli oggetti che non producono luce propria, come un libro o un volto: la luce che riflettono entra nei nostri occhi. E poiché questa luce si diffonde in tutte le direzioni, vedi l’oggetto da qualsiasi punto della stanza.'],

        ['h2', 'Secondaria di primo grado: la legge della riflessione'],
        ['p', 'La retta perpendicolare alla superficie dello specchio nel punto in cui arriva la luce si chiama <strong>normale</strong>. L’angolo tra la luce che arriva sullo specchio (raggio incidente) e la normale è l’<strong>angolo di incidenza</strong>, e l’angolo tra la luce che esce dallo specchio (raggio riflesso) e la normale è l’<strong>angolo di riflessione</strong>.'],
        ['p', '<strong>Legge della riflessione</strong>: l’angolo di incidenza e l’angolo di riflessione sono sempre uguali. Inoltre il raggio incidente, il raggio riflesso e la normale stanno sullo stesso piano. Anche su una superficie ruvida come la carta, ognuna delle sue minuscole faccette obbedisce a questa legge.'],
        ['img', {
          src: '/img/learn/reflection-law-it.svg',
          alt: 'Figura: Un raggio di luce arriva inclinato su uno specchio piano e viene riflesso. La linea tratteggiata perpendicolare allo specchio, nel punto in cui arriva la luce, è la normale. L’angolo tra il raggio incidente e la normale è l’angolo di incidenza; l’angolo tra il raggio riflesso e la normale è l’angolo di riflessione. I due angoli sono uguali.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'I due angoli si misurano a partire dalla <strong>normale</strong>, non dalla superficie dello specchio. Misurare a partire dallo specchio è un errore molto comune.',
          'Se illumini lo specchio perpendicolarmente, l’angolo di incidenza è 0°. Anche l’angolo di riflessione è 0°, quindi la luce torna indietro esattamente lungo lo stesso percorso da cui è arrivata.',
          'Se ruoti lo specchio di un certo angolo, anche la normale ruota. Perciò la luce riflessa ruota del <strong>doppio</strong> di quell’angolo. È uno dei motivi per cui, al passo 3, la macchia di luce si è spostata tanto quando lo specchio è stato sollevato appena un po’. Inoltre, più il soffitto è lontano, più la macchia si sposta a parità di angolo.',
        ]],
        ['p', '<strong>Misura sul foglio.</strong> Copri la parte anteriore della torcia con del cartoncino spesso, lasciando solo una fessura stretta: così ottieni un fascio di luce sottile. Metti lo specchio in piedi su un foglio, perpendicolare alla carta, e traccia con la matita una linea lungo la sua faccia posteriore (quella argentata). Illumina in modo che il fascio scorra rasente al foglio e arrivi allo specchio. Segna con la matita la luce che entra e quella che esce, disegna la normale e misura con il goniometro l’angolo di incidenza e quello di riflessione. Vedrai che i due sono quasi uguali: la differenza è di pochi gradi.'],

        ['h2', 'Nel gioco'],
        ['p', 'PRISM, il puzzle di luce di A Driven, comincia con gli specchi nel capitolo 1, «Reflect» (riflettere). I campi di gioco di questo capitolo hanno solo tre tipi di pezzo: sorgenti di luce, specchi e cristalli. Una sorgente di luce lancia in una direzione un raggio di un colore: rosso, verde o blu. Un cristallo si accende quando riceve luce del suo stesso colore. Quando tutti i cristalli sono accesi, il campo di gioco è risolto.'],
        ['p', 'Ogni specchio sta in diagonale dentro una casella della griglia. Se lo tocchi, ruota di 90° e passa dalla forma «/» alla forma «\\» e viceversa. Sono le sue due uniche posizioni. La luce va solo in alto, in basso, a sinistra o a destra, quindi arriva sempre sullo specchio a 45° e gira sempre di 90°. Da che parte gira dipende dall’inclinazione dello specchio.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Scheda del principio del capitolo 1, «Reflect» (riflettere), di PRISM (in inglese, come appare nel gioco). In alto c’è l’obiettivo «Light every crystal to finish a level. Tap a piece to steer the beam.» (accendi ogni cristallo per finire un livello; tocca un pezzo per guidare il raggio). Nel campo di gioco «Before tap» (prima del tocco), il raggio blu di una sorgente di luce a sinistra colpisce uno specchio a forma di «\\» e gira verso il basso, senza raggiungere il cristallo in alto. Nel campo di gioco «After tap» (dopo il tocco), lo specchio ha assunto la forma «/», il raggio gira verso l’alto e il cristallo blu si accende. In basso c’è una breve spiegazione della riflessione e la regola del gioco.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Secondo la legge della riflessione della secondaria, l’angolo di incidenza e quello di riflessione misurano entrambi 45°, quindi tra la luce che entra e quella che esce ci sono 90°. E se lo specchio ruota di 90°, la luce riflessa ruota del doppio, cioè 180°. Nella scheda qui sopra, la luce che andava verso il basso passa ad andare verso l’alto con un solo tocco: è un esempio di questo.'],
        ['p', 'Nella <a href="/play/">versione di prova nel browser</a> puoi risolvere subito i 14 campi di gioco del capitolo 1 senza installare nulla e senza registrarti (il gioco è in inglese). In classe, chiedi agli alunni di dire da che parte girerà la luce <em>prima</em> di toccare. Così si esercitano a prevedere la direzione della luce riflessa. La sequenza della lezione, minuto per minuto, è nel <a href="/it/teach-reflection/">piano di lezione di 20 minuti</a>.'],
      ],
      check: [
        {
          q: 'Se illumini uno specchio con la torcia perpendicolarmente alla superficie, dove va la luce riflessa?',
          a: 'Torna verso la torcia lungo lo stesso percorso da cui è arrivata. La luce arriva lungo la normale, quindi l’angolo di incidenza è 0°, e anche l’angolo di riflessione è 0°.',
        },
        {
          q: 'Se l’angolo di incidenza è 30°, quanto misura l’angolo di riflessione? E l’angolo tra il raggio incidente e il raggio riflesso?',
          a: 'L’angolo di riflessione misura 30°. I due angoli si misurano uno per parte rispetto alla normale, quindi l’angolo tra i due raggi è 30° + 30° = 60°.',
        },
        {
          q: 'In PRISM, un raggio che va verso destra incontra uno specchio a forma di «/». Dove va? E se tocchi lo specchio una volta?',
          a: 'Gira verso l’alto. Se tocchi una volta, lo specchio assume la forma «\\» e la luce gira verso il basso. In entrambi i casi la luce arriva sullo specchio a 45°, quindi gira di 90°.',
        },
      ],
      differs: [
        'Uno specchio vero riflette la luce che arriva con qualsiasi angolo, sempre con l’angolo di riflessione uguale a quello di incidenza. Inoltre si può ruotare lo specchio a poco a poco. Nel gioco la luce va solo in alto, in basso, a sinistra o a destra, e ogni tocco fa passare lo specchio tra due posizioni distanti 90°, quindi la luce gira sempre esattamente di 90°.',
        'Gli specchi di casa sono un vetro con un sottile strato di metallo dietro, coperto di vernice, quindi solo una faccia funziona da specchio. Gli specchi del gioco riflettono la luce da entrambi i lati.',
        'Uno specchio vero assorbe un po’ di luce, quindi la luce riflessa è un po’ più debole di quella arrivata. Il gioco non tiene conto della luminosità della luce, e gli specchi non ne cambiano nemmeno il colore.',
        'Nella realtà quasi tutti gli oggetti riflettono la luce, e le superfici ruvide la diffondono in molte direzioni. Nel gioco i soli pezzi che riflettono la luce sono gli specchi e gli specchi semiriflettenti del capitolo 2; i cristalli, le sorgenti di luce e le pareti assorbono la luce che li colpisce.',
      ],
    },

    tr: {
      title: 'Işığın yansıması',
      seoTitle: 'Işığın yansıması ve yansıma yasası: gelme açısı ve yansıma açısı çizimlerle | PRISM',
      subtitle: 'El aynasıyla yapılan bir deneyle kolayca anla · PRISM 1. bölüm “Reflect” (yansıtmak)',
      desc: 'Işığın yansıması nedir? Bir el aynası ve fenerle yapılan deneyle her ilkokul öğrencisinin anlayacağı şekilde anlatılıyor; oradan ortaokuldaki yansıma yasasına (gelme açısı = yansıma açısı) ve PRISM ışık bulmacasının 1. bölümündeki aynalara nasıl geçileceği gösteriliyor.',
      definition: 'Işığın yansıması, yayılan ışığın ayna gibi bir cismin yüzeyine çarpıp yön değiştirerek geri dönmesi olayıdır; düzgün bir yüzeyde gelme açısı ile yansıma açısı eşittir.',
      level: '5–6. sınıf · ortaokul',
      minutes: '10 dakika',
      materials: 'Bir el aynası ve bir fener. Açı ölçme etkinliği için: kâğıt, kurşun kalem, iletki ve kalın bir karton parçası.',
      curriculum: 'MEB Fen Bilimleri Dersi Öğretim Programı ile ilgilidir. İlkokul düzeyinde ışık ve etkileri ele alınır: ışık doğrusal yolla yayılır ve ayna gibi yüzeylerden yansır. İlkokulda çalışma daha çok bu olayları gözlemlemektir; açılarla ilgili kurallar henüz yer almaz. Ortaokulda Fen Bilimleri ışığı daha ayrıntılı ele alır; yansıma yasası (gelme açısı yansıma açısına eşittir) ve cisimleri nasıl gördüğümüzü ışın çizimleriyle göstermek burada yer alır. Bu sayfadaki “Ortaokul: yansıma yasası” bölümü bu düzeye karşılık gelir.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Tek ihtiyacın bir el aynası ve bir fener. Oda biraz loşsa daha kolay görürsün.'],
        ['ol', [
          'El aynasını masanın üzerine yatır. Feneri eğik tutup aynanın ortasına tut. Tavanda ya da duvarda beliren <strong>parlak ışık lekesini</strong> bul.',
          'Feneri yavaş yavaş daha dik hâle getir, sonra yine eğ. Işık lekesinin hangi yöne kaydığını izle.',
          'Şimdi feneri sabit tut ve aynanın fenere yakın kenarının altına bir silgi koyarak o kenarı biraz kaldır. Işık lekesine ne olduğunu izle.',
        ]],
        ['note', '<strong>Güvenlik</strong>: fenerin ışığını ya da aynadan yansıyan ışığı hiç kimsenin gözüne tutma. Feneri neredeyse dik tutarsan yansıyan ışık yüzüne geri döner, bu yüzden aynanın üzerine eğilme. Çatlak ayna kullanma.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Işık doğrusal yolla yayılır. Aynaya çarptığında içinden geçemez, bu yüzden yön değiştirip geri döner. Buna <strong>ışığın yansıması</strong> denir. Tavandaki leke, yansıyan ışığın ulaştığı yerdir. Aynayı eliyle kapatarak kontrol edebilirsin: leke kaybolur.'],
        ['p', 'Feneri eğdiğinde ışık lekesi kaydı. Aynaya gelen ışığın yönü değişirse aynadan çıkan ışığın yönü de değişir. Fener ne kadar dikse leke aynanın tam üstündeki yere o kadar yaklaşır; fener ne kadar eğikse leke, fenerin karşı tarafına doğru o kadar uzaklaşır.'],
        ['p', 'Fener sabit dururken bile yalnızca aynayı eğdiğinde leke kaydı. Aynanın konumunu değiştirirsen yansıyan ışığın gittiği yer de değişir. Oyunda bir aynaya dokunduğunda olan şey tam olarak budur.'],
        ['p', 'Ayna yerine bir beyaz kâğıdı aydınlatmayı dene. Tavanda net bir leke belirmez. Mikroskopla bakıldığında kâğıdın yüzeyi girinti çıkıntılarla doludur ve yansıyan ışığı birçok yöne dağıtır. Kendi ışığı olmayan cisimleri, örneğin bir kitabı ya da bir yüzü görmemizin nedeni de budur: yansıttıkları ışık gözümüze girer. Bu ışık her yöne dağıldığı için cismi odanın her yerinden görebilirsin.'],

        ['h2', 'Ortaokul: yansıma yasası'],
        ['p', 'Işığın geldiği noktada ayna yüzeyine dik olan doğruya <strong>normal</strong> denir. Aynaya gelen ışık (gelen ışın) ile normal arasındaki açı <strong>gelme açısı</strong>, aynadan çıkan ışık (yansıyan ışın) ile normal arasındaki açı ise <strong>yansıma açısı</strong>dır.'],
        ['p', '<strong>Yansıma yasası</strong>: gelme açısı ile yansıma açısı her zaman eşittir. Ayrıca gelen ışın, yansıyan ışın ve normal aynı düzlemdedir. Kâğıt gibi pürüzlü bir yüzeyde bile küçücük yüzeylerinin her biri bu yasaya uyar.'],
        ['img', {
          src: '/img/learn/reflection-law-tr.svg',
          alt: 'Çizim: Bir ışık ışını düz bir aynaya eğik gelir ve yansır. Işığın geldiği noktada aynaya dik olan kesik çizgi normaldir. Gelen ışın ile normal arasındaki açı gelme açısı, yansıyan ışın ile normal arasındaki açı yansıma açısıdır. İki açı eşittir.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'İki açı da aynanın yüzeyinden değil, <strong>normalden</strong> ölçülür. Aynanın yüzeyinden ölçmek çok yapılan bir hatadır.',
          'Aynayı dik olarak aydınlatırsan gelme açısı 0°’dir. Yansıma açısı da 0°’dir, yani ışık geldiği yoldan tam olarak geri döner.',
          'Aynayı belli bir açı kadar döndürürsen normal de döner. Bu yüzden yansıyan ışık o açının <strong>iki katı</strong> kadar döner. 3. adımda aynayı yalnızca biraz kaldırdığında ışık lekesinin bu kadar çok kaymasının nedenlerinden biri budur. Ayrıca tavan ne kadar uzaksa aynı açı için leke o kadar çok kayar.',
        ]],
        ['p', '<strong>Kâğıt üzerinde ölç.</strong> Fenerin önünü kalın bir kartonla kapat ve yalnızca dar bir aralık bırak: böylece ince bir ışık demeti elde edersin. Aynayı bir kâğıdın üzerine, kâğıda dik olarak ayakta tut ve kurşun kalemle arka yüzü (gümüş kaplı yüz) boyunca bir çizgi çiz. Işık demeti kâğıda sürtünürcesine geçip aynaya ulaşacak şekilde aydınlat. Giren ve çıkan ışığı kalemle işaretle, normali çiz ve iletkiyle gelme açısını ve yansıma açısını ölç. İkisinin neredeyse eşit olduğunu göreceksin: fark birkaç derecedir.'],

        ['h2', 'Oyunda'],
        ['p', 'A Driven’ın ışık bulmacası PRISM, 1. bölüm “Reflect” (yansıtmak) ile aynalarla başlar. Bu bölümün tahtalarında yalnızca üç tür parça vardır: ışık kaynakları, aynalar ve kristaller. Bir ışık kaynağı bir yöne tek renkli bir ışın gönderir: kırmızı, yeşil ya da mavi. Bir kristal, kendi renginde ışık aldığında yanar. Tüm kristaller yandığında tahta çözülmüş olur.'],
        ['p', 'Her ayna, ızgaranın bir karesinin içinde çapraz durur. Ona dokunursan 90° döner ve “/” biçimi ile “\\” biçimi arasında geçiş yapar. Bunlar onun tek iki konumudur. Işık yalnızca yukarı, aşağı, sola ya da sağa gider; bu yüzden aynaya hep 45° ile gelir ve hep 90° döner. Hangi yöne döneceği aynanın eğimine bağlıdır.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'PRISM’in 1. bölümü “Reflect” (yansıtmak) için ilke kartı (İngilizce, oyunda göründüğü gibi). En üstte “Light every crystal to finish a level. Tap a piece to steer the beam.” (bir seviyeyi bitirmek için her kristali yak; ışını yönlendirmek için bir parçaya dokun) hedefi var. “Before tap” (dokunmadan önce) tahtasında, soldaki ışık kaynağının mavi ışını “\\” biçimindeki bir aynaya çarpıp aşağı dönüyor ve yukarıdaki kristale ulaşmıyor. “After tap” (dokunduktan sonra) tahtasında ayna “/” biçimine geçmiş, ışın yukarı dönüyor ve mavi kristal yanıyor. Altta yansımanın kısa bir açıklaması ve oyunun kuralı yer alıyor.',
          w: 680,
          h: 1084,
        }],
        ['p', 'Ortaokuldaki yansıma yasasına göre gelme açısı ile yansıma açısı ikisi de 45°’dir; yani giren ışıkla çıkan ışık arasında 90° vardır. Ayna 90° dönerse yansıyan ışık iki katı, yani 180° döner. Yukarıdaki kartta aşağı giden ışığın tek bir dokunuşla yukarı gitmeye başlaması bunun bir örneğidir.'],
        ['p', '<a href="/play/">Tarayıcıdaki deneme sürümünde</a> hiçbir şey yüklemeden ve kayıt olmadan 1. bölümün 14 tahtasını hemen çözebilirsin (oyun İngilizcedir). Derste öğrencilerden dokunmadan <em>önce</em> ışığın hangi yöne döneceğini söylemelerini iste. Böylece yansıyan ışığın yönünü tahmin etmeyi alıştırma yaparlar. Dersin dakika dakika akışı <a href="/tr/teach-reflection/">20 dakikalık ders planında</a> var.'],
      ],
      check: [
        {
          q: 'Bir aynayı fenerle yüzeye dik olarak aydınlatırsan yansıyan ışık nereye gider?',
          a: 'Geldiği yoldan aynı şekilde fenere geri döner. Işık normal boyunca geldiği için gelme açısı 0°’dir ve yansıma açısı da 0°’dir.',
        },
        {
          q: 'Gelme açısı 30° ise yansıma açısı kaç derecedir? Peki gelen ışın ile yansıyan ışın arasındaki açı?',
          a: 'Yansıma açısı 30°’dir. İki açı normalin iki yanında ölçülür, bu yüzden iki ışın arasındaki açı 30° + 30° = 60°’dir.',
        },
        {
          q: 'PRISM’de sağa giden bir ışın “/” biçimindeki bir aynayla karşılaşıyor. Nereye gider? Aynaya bir kez dokunursan ne olur?',
          a: 'Yukarı döner. Bir kez dokunursan ayna “\\” biçimine geçer ve ışık aşağı döner. Her iki durumda da ışık aynaya 45° ile geldiği için 90° döner.',
        },
      ],
      differs: [
        'Gerçek bir ayna, hangi açıyla gelirse gelsin ışığı yansıtır; yansıma açısı her zaman gelme açısına eşittir. Ayrıca aynayı azar azar döndürebilirsin. Oyunda ışık yalnızca yukarı, aşağı, sola ya da sağa gider ve her dokunuş aynayı birbirinden 90° farklı iki konum arasında geçirir; bu yüzden ışık her zaman tam olarak 90° döner.',
        'Evdeki aynalar, arkası ince bir metal tabakayla kaplı ve üstü boyalı bir camdır; bu yüzden yalnızca bir yüzü ayna görevi görür. Oyundaki aynalar ışığı iki yüzünden de yansıtır.',
        'Gerçek bir ayna biraz ışığı soğurur, bu yüzden yansıyan ışık gelen ışıktan biraz daha zayıftır. Oyun ışığın parlaklığını hesaba katmaz, aynalar da ışığın rengini değiştirmez.',
        'Gerçekte hemen hemen her cisim ışığı yansıtır ve pürüzlü yüzeyler onu birçok yöne dağıtır. Oyunda ışığı yalnızca aynalar ve 2. bölümdeki yarı geçirgen aynalar yansıtır; kristaller, ışık kaynakları ve duvarlar üzerlerine gelen ışığı soğurur.',
      ],
    },

    'zh-Hant': {
      title: '光的反射',
      seoTitle: '光的反射：反射定律與入射角、反射角圖解 | PRISM',
      subtitle: '用小鏡子做實驗，簡單易懂 · PRISM 第 1 章「反射」',
      desc: '用小鏡子和手電筒的實驗，把光的反射講得國小學生也能看懂；再連到國中的光的反射定律（反射角等於入射角）和光線謎題遊戲 PRISM 第 1 章裡的鏡子。',
      definition: '光的反射是指沿直線前進的光照到鏡子等物體表面時改變方向、返回原來介質的現象；在光滑的表面上，反射角等於入射角。',
      level: '國小高年級 · 國中',
      minutes: '10 分鐘',
      materials: '小鏡子、手電筒。測量角度的活動還需要紙、鉛筆、量角器和一張硬紙板。',
      curriculum: '與 108 課綱自然科學領域有關。國小階段的「光與影像」認識我們能看見物體是因為有光，觀察光沿直線前進、遇到鏡面會反射等現象，不會學入射角、反射角這類角度規律。國中階段的「光的反射與折射」學習光的反射定律，用光路圖表示我們看見物體的過程，並用這個定律解釋平面鏡成像。本頁「國中：光的反射定律」一節對應國中的內容。',
      body: [
        ['h2', '一個小實驗'],
        ['p', '只需要一面小鏡子和一支手電筒。把房間稍微調暗，會看得更清楚。'],
        ['ol', [
          '把小鏡子平放在桌上。斜著拿手電筒照鏡子中間，在天花板或牆上找到一個<strong>亮點</strong>。',
          '把手電筒慢慢立起來，再慢慢放低，看亮點往哪邊移動。',
          '這次手電筒不動，在鏡子靠近手電筒那一端的下面墊一塊橡皮擦，把鏡子稍微抬起，看亮點會怎麼樣。',
        ]],
        ['note', '<strong>安全</strong>：不要把手電筒的光或鏡子反射的光照向別人的眼睛。手電筒幾乎垂直時，反射光會回到自己臉上，不要把臉湊到鏡子上方。不要使用有裂痕的鏡子。'],

        ['h2', '發生了什麼事'],
        ['p', '光沿直線前進。照到鏡子上的光無法穿過鏡子，就改變方向返回來，這就是<strong>光的反射</strong>。天花板上的亮點就是反射光照到的地方。用手擋住鏡子，亮點就消失了，可以由此確認。'],
        ['p', '傾斜手電筒時，亮點移動了。射向鏡子的光方向一變，從鏡子射出的光方向也跟著變。手電筒越垂直，亮點越靠近鏡子正上方；越放低，亮點越往手電筒的另一側遠去。'],
        ['p', '手電筒不動、只傾斜鏡子，亮點也會移動。改變鏡子的朝向，反射光的去向也會改變。在遊戲裡點一下鏡子時發生的就是這件事。'],
        ['p', '把鏡子換成一張白紙再照一次，天花板上不會出現清楚的亮點。紙的表面在顯微鏡下放大來看是凹凸不平的，會把光向各個方向散射。我們能看見書本、人臉這些自己不會發光的物體，也是因為它們反射的光進入了我們的眼睛。因為光向各個方向散開，所以在房間裡任何位置都能看見這個物體。'],

        ['h2', '國中：光的反射定律'],
        ['p', '在光照到鏡面的那一點，作一條垂直於鏡面的直線，叫作<strong>法線</strong>。射向鏡面的光（入射光線）與法線的夾角叫<strong>入射角</strong>，從鏡面射出的光（反射光線）與法線的夾角叫<strong>反射角</strong>。'],
        ['p', '<strong>光的反射定律</strong>：反射角總是等於入射角；入射光線、反射光線和法線在同一平面內。即使在紙這樣粗糙的表面上，每一個凹凸的小面也都遵守這個定律。'],
        ['img', {
          src: '/img/learn/reflection-law-zh-Hant.svg',
          alt: '圖：一束光斜著照到平面鏡上並被反射。在入射點垂直於鏡面的虛線是法線。入射光線與法線的夾角是入射角，反射光線與法線的夾角是反射角，兩個角相等。',
          w: 640,
          h: 340,
        }],
        ['ul', [
          '兩個角都從<strong>法線</strong>量起，而不是從鏡面量起。從鏡面量是很常見的錯誤。',
          '光垂直照到鏡面時，入射角是 0 度。反射角也是 0 度，所以光沿原路返回。',
          '鏡子轉過某個角度時，法線也跟著轉過同樣的角度，所以反射光轉過的角度是它的<strong>兩倍</strong>。這是第 3 步裡鏡子只抬起一點、亮點卻移動很遠的原因之一。天花板越遠，同樣的角度下亮點移動得越遠。',
        ]],
        ['p', '<strong>在紙上量一量</strong>：用硬紙板擋住手電筒，只留一條細縫，就得到一束細光。把鏡子垂直立在紙上，沿鏡子背面（鍍銀的一面）用鉛筆畫一條線。讓細光貼著紙面射向鏡子。用鉛筆描出入射光和反射光，畫出法線，再用量角器量入射角和反射角。量出來兩個角幾乎相等，相差不超過幾度。'],

        ['h2', '遊戲裡的樣子'],
        ['p', 'A Driven 開發的光線謎題遊戲 PRISM 在第 1 章「反射」裡從鏡子開始。這一章的關卡只有三種零件：光源、鏡子和水晶。光源向一個方向射出紅、綠、藍中一種顏色的光。水晶收到自己顏色的光就會亮起來。點亮全部水晶就過關。'],
        ['p', '鏡子斜放在格子裡。點一下鏡子，它會轉 90 度，在「/」和「\\」兩種形狀之間切換。鏡子只有這兩種姿態。光只沿上、下、左、右前進，所以總是以 45 度照到鏡子上，總是轉 90 度。往哪邊轉，由鏡子傾斜的方向決定。'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'PRISM 第 1 章「反射」的原理卡片（英文，與遊戲中顯示的相同）。最上方寫著目標：「Light every crystal to finish a level. Tap a piece to steer the beam.」（點亮每顆水晶就能過關；點一下零件來引導光束）。「Before tap」（點之前）的棋盤裡，左側光源的藍光照到「\\」形鏡子後向下轉，到不了上方的水晶；「After tap」（點之後）的棋盤裡鏡子變成「/」形，光向上轉，藍色水晶亮起來。下方是反射的簡短說明和遊戲規則。',
          w: 680,
          h: 1084,
        }],
        ['p', '用國中的光的反射定律來看，入射角和反射角都是 45 度，所以入射光和反射光之間是 90 度。另外，鏡子轉 90 度時，反射光轉過它的兩倍，也就是 180 度。上面卡片裡本來向下走的光，點一下就改為向上走，就是這個例子。'],
        ['p', '在<a href="/play/">瀏覽器體驗版</a>裡，不用安裝、不用註冊，就能馬上玩第 1 章的 14 個關卡（遊戲為英文）。上課時，可以讓學生在點之<em>前</em>先說「光會往哪邊轉？」，練習預測反射光的方向。連時間分配都排好的上課流程見<a href="/zh-Hant/teach-reflection/">20 分鐘教案</a>。'],
      ],
      check: [
        {
          q: '手電筒的光垂直照到鏡面上，反射光會去哪裡？',
          a: '沿原路返回手電筒。光沿法線射入，入射角是 0 度，反射角也是 0 度。',
        },
        {
          q: '入射角是 30 度時，反射角是多少度？入射光線和反射光線之間的夾角是多少度？',
          a: '反射角是 30 度。兩個角分別在法線兩側，所以兩條光線之間的夾角是 30 度 + 30 度 = 60 度。',
        },
        {
          q: '在 PRISM 裡，向右前進的光遇到「/」形鏡子會往哪邊走？點一下鏡子之後呢？',
          a: '向上轉。點一下後鏡子變成「\\」形，光向下轉。無論哪種情況，光都以 45 度照到鏡子上，所以轉 90 度。',
        },
      ],
      differs: [
        '真實的鏡子對任何角度射來的光都按「反射角等於入射角」反射，鏡子也可以一點一點轉動。遊戲裡光只沿上下左右前進，鏡子每點一下就在相差 90 度的兩個方向之間切換，所以光總是正好轉 90 度。',
        '家裡的鏡子是在玻璃背面鍍一層薄金屬、再塗上漆做成的，只有一面能反光。遊戲裡的鏡子兩面都能反射光。',
        '真實的鏡子會吸收一點光，反射光比射入的光稍暗。遊戲不計算光的亮度，鏡子也不會改變光的顏色。',
        '現實中幾乎所有物體都會反射光，粗糙的表面會把光向各個方向散射。遊戲裡能反射光的零件只有鏡子和第 2 章的半透鏡，水晶、光源和牆會吸收照到它們的光。',
      ],
    },

    th: {
      title: 'การสะท้อนของแสง',
      seoTitle: 'การสะท้อนของแสงและกฎการสะท้อน: มุมตกกระทบและมุมสะท้อนพร้อมภาพประกอบ | PRISM',
      subtitle: 'เข้าใจง่ายด้วยการทดลองกับกระจกบานเล็ก · PRISM บทที่ 1 “Reflect” (การสะท้อน)',
      desc: 'อธิบายว่าการสะท้อนของแสงคืออะไรด้วยการทดลองกับกระจกบานเล็กและไฟฉายให้นักเรียนระดับประถมก็เข้าใจได้ แล้วต่อไปถึงกฎการสะท้อนในระดับมัธยมต้น (มุมตกกระทบเท่ากับมุมสะท้อน) และกระจกในบทที่ 1 ของเกมปริศนาแสง PRISM',
      definition: 'การสะท้อนของแสงคือปรากฏการณ์ที่แสงซึ่งเคลื่อนที่มาตกกระทบผิวของวัตถุอย่างกระจก แล้วเปลี่ยนทิศทางสะท้อนกลับออกมา บนผิวเรียบมุมตกกระทบจะเท่ากับมุมสะท้อน',
      level: 'ประถมศึกษาตอนปลาย (ป.5–6) · มัธยมศึกษาตอนต้น',
      minutes: '10 นาที',
      materials: 'กระจกบานเล็กและไฟฉาย สำหรับกิจกรรมวัดมุมเพิ่มกระดาษ ดินสอ ไม้โปรแทรกเตอร์ และกระดาษแข็งหนา 1 แผ่น',
      curriculum: 'เกี่ยวข้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ เรื่องแสง ในระดับประถมศึกษา นักเรียนสังเกตว่าแสงเคลื่อนที่เป็นเส้นตรงและสะท้อนจากพื้นผิวอย่างกระจก โดยเน้นการสังเกตปรากฏการณ์ ยังไม่เรียนกฎเกี่ยวกับมุม ในระดับมัธยมศึกษาตอนต้น เรื่องแสงลงลึกขึ้น มีกฎการสะท้อน (มุมตกกระทบเท่ากับมุมสะท้อน) และการเขียนรังสีของแสงเพื่ออธิบายว่าเรามองเห็นวัตถุได้อย่างไร ส่วน “มัธยมต้น: กฎการสะท้อน” ในหน้านี้ตรงกับระดับดังกล่าว',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ใช้เพียงกระจกบานเล็ก 1 บานกับไฟฉาย 1 กระบอก หากทำให้ห้องมืดลงเล็กน้อยจะมองเห็นได้ชัดขึ้น'],
        ['ol', [
          'วางกระจกบานเล็กนอนบนโต๊ะ ถือไฟฉายเอียงแล้วส่องไปที่กลางกระจก หา<strong>จุดแสงสว่าง</strong>ที่ปรากฏบนเพดานหรือผนัง',
          'ค่อย ๆ ยกไฟฉายให้ตั้งขึ้นทีละน้อย แล้วเอนลงอีกครั้ง สังเกตว่าจุดแสงเคลื่อนไปทางไหน',
          'คราวนี้ถือไฟฉายให้นิ่ง แล้วเอายางลบรองใต้ขอบกระจกด้านที่อยู่ใกล้ไฟฉายเพื่อยกกระจกขึ้นเล็กน้อย สังเกตว่าจุดแสงเปลี่ยนไปอย่างไร',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ห้ามส่องแสงไฟฉายหรือแสงที่สะท้อนจากกระจกเข้าตาใคร เมื่อตั้งไฟฉายเกือบตรง แสงที่สะท้อนจะกลับมาที่ใบหน้าของตัวเอง จึงไม่ควรโน้มหน้าไปเหนือกระจก ห้ามใช้กระจกที่แตกร้าว'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แสงเคลื่อนที่เป็นเส้นตรง แสงที่ตกกระทบกระจกจะทะลุผ่านไปไม่ได้ จึงเปลี่ยนทิศทางสะท้อนกลับออกมา นี่คือ<strong>การสะท้อนของแสง</strong> จุดแสงบนเพดานคือตำแหน่งที่แสงสะท้อนไปตกกระทบ ลองใช้มือบังกระจกก็จะเห็นว่าจุดแสงหายไป'],
        ['p', 'เมื่อเอียงไฟฉาย จุดแสงเคลื่อนที่ เพราะเมื่อทิศทางของแสงที่เข้าสู่กระจกเปลี่ยน ทิศทางของแสงที่ออกจากกระจกก็เปลี่ยนตามไปด้วย ยิ่งตั้งไฟฉายตรงขึ้น จุดแสงยิ่งเข้าใกล้ตำแหน่งเหนือกระจกพอดี ยิ่งเอนไฟฉายลง จุดแสงยิ่งไกลออกไปทางฝั่งตรงข้ามกับไฟฉาย'],
        ['p', 'แม้ถือไฟฉายไว้เฉย ๆ แล้วเอียงเพียงกระจก จุดแสงก็เคลื่อนที่เช่นกัน เมื่อเปลี่ยนทิศทางของกระจก แสงสะท้อนก็ไปทางอื่น สิ่งที่เกิดขึ้นเมื่อแตะกระจกในเกมก็คือเรื่องนี้นั่นเอง'],
        ['p', 'ลองเปลี่ยนจากกระจกเป็นกระดาษขาวแล้วส่องดู บนเพดานจะไม่เกิดจุดแสงที่ชัดเจน เพราะเมื่อขยายด้วยกล้องจุลทรรศน์จะเห็นว่าผิวกระดาษขรุขระ จึงสะท้อนแสงกระจายไปหลายทิศทาง การที่เรามองเห็นวัตถุที่ไม่ได้เปล่งแสงเองอย่างหนังสือหรือใบหน้าได้ก็เพราะแสงที่สะท้อนจากวัตถุเข้าสู่ตาของเรา และเพราะแสงกระจายไปหลายทิศทาง จึงมองเห็นวัตถุนั้นได้จากทุกตำแหน่งในห้อง'],

        ['h2', 'มัธยมต้น: กฎการสะท้อน'],
        ['p', 'เส้นที่ลากตั้งฉากกับผิวกระจกที่จุดซึ่งแสงตกกระทบเรียกว่า<strong>เส้นปกติ</strong> มุมระหว่างแสงที่เข้าสู่กระจก (รังสีตกกระทบ) กับเส้นปกติเรียกว่า<strong>มุมตกกระทบ</strong> และมุมระหว่างแสงที่ออกจากกระจก (รังสีสะท้อน) กับเส้นปกติเรียกว่า<strong>มุมสะท้อน</strong>'],
        ['p', '<strong>กฎการสะท้อน</strong>: มุมตกกระทบเท่ากับมุมสะท้อนเสมอ และรังสีตกกระทบ รังสีสะท้อน กับเส้นปกติอยู่บนระนาบเดียวกัน แม้บนพื้นผิวขรุขระอย่างกระดาษ พื้นผิวเล็ก ๆ แต่ละจุดที่ขรุขระก็ยังเป็นไปตามกฎนี้'],
        ['img', {
          src: '/img/learn/reflection-law-th.svg',
          alt: 'ภาพ: แสงลำหนึ่งตกกระทบกระจกเงาราบอย่างเอียงแล้วสะท้อนออกไป เส้นประที่ตั้งฉากกับผิวกระจกตรงจุดที่แสงตกกระทบคือเส้นปกติ มุมระหว่างรังสีตกกระทบกับเส้นปกติคือมุมตกกระทบ มุมระหว่างรังสีสะท้อนกับเส้นปกติคือมุมสะท้อน และมุมทั้งสองเท่ากัน',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'มุมทั้งสองวัดจาก<strong>เส้นปกติ</strong> ไม่ใช่วัดจากผิวกระจก การวัดจากผิวกระจกเป็นข้อผิดพลาดที่พบบ่อย',
          'ถ้าส่องแสงตั้งฉากกับกระจก มุมตกกระทบเป็น 0 องศา มุมสะท้อนก็เป็น 0 องศาด้วย แสงจึงย้อนกลับไปตามเส้นทางเดิม',
          'เมื่อหมุนกระจกไปมุมหนึ่ง เส้นปกติก็หมุนตามไปด้วยมุมเท่ากัน ทำให้แสงสะท้อนหมุนไป<strong>สองเท่า</strong>ของมุมนั้น นี่เป็นเหตุผลข้อหนึ่งที่ในขั้นที่ 3 ยกกระจกขึ้นเพียงนิดเดียวจุดแสงก็เคลื่อนไปมาก และยิ่งเพดานอยู่ไกล จุดแสงก็ยิ่งเคลื่อนไปไกลสำหรับมุมเท่าเดิม',
        ]],
        ['p', '<strong>ลองวัดบนกระดาษ</strong> ใช้กระดาษแข็งบังหน้าไฟฉายโดยเว้นช่องแคบไว้ จะได้ลำแสงเส้นเล็ก ตั้งกระจกให้ตั้งฉากกับกระดาษ แล้วใช้ดินสอขีดเส้นตามด้านหลังกระจก (ด้านที่เคลือบเงิน) ส่องลำแสงให้เฉียดผิวกระดาษไปตกกระทบกระจก ใช้ดินสอลากตามแสงที่เข้าและแสงที่ออก ขีดเส้นปกติ แล้ววัดมุมตกกระทบและมุมสะท้อนด้วยไม้โปรแทรกเตอร์ จะพบว่ามุมทั้งสองเกือบเท่ากัน ต่างกันไม่เกินไม่กี่องศา'],

        ['h2', 'ในเกม'],
        ['p', 'PRISM เกมปริศนาแสงของ A Driven เริ่มต้นด้วยกระจกในบทที่ 1 “Reflect” (การสะท้อน) กระดานของบทนี้มีชิ้นส่วนเพียงสามชนิด คือแหล่งกำเนิดแสง กระจก และคริสตัล แหล่งกำเนิดแสงยิงแสงสีเดียวไปทางเดียว เป็นแดง เขียว หรือน้ำเงิน คริสตัลจะสว่างเมื่อได้รับแสงสีเดียวกับตัวเอง เมื่อทำให้คริสตัลทุกอันสว่าง กระดานก็ผ่าน'],
        ['p', 'กระจกวางเฉียงอยู่ในช่องตาราง 1 ช่อง เมื่อแตะ กระจกจะหมุน 90 องศาและสลับระหว่างรูป “/” กับรูป “\\” กระจกมีเพียงสองท่านี้เท่านั้น แสงเคลื่อนที่ได้เฉพาะขึ้น ลง ซ้าย ขวา จึงตกกระทบกระจกที่ 45 องศาเสมอและหักเลี้ยว 90 องศาเสมอ จะเลี้ยวไปทางไหนขึ้นอยู่กับทิศที่กระจกเอียง'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'การ์ดหลักการของ PRISM บทที่ 1 “Reflect” (การสะท้อน) (เป็นภาษาอังกฤษตามที่แสดงในเกม) ด้านบนสุดเขียนเป้าหมายว่า “Light every crystal to finish a level. Tap a piece to steer the beam.” (ทำให้คริสตัลทุกอันสว่างเพื่อจบด่าน แตะชิ้นส่วนเพื่อบังคับทิศลำแสง) ในกระดาน “Before tap” (ก่อนแตะ) แสงสีน้ำเงินจากแหล่งกำเนิดแสงด้านซ้ายกระทบกระจกรูป “\\” แล้วเลี้ยวลง ไปไม่ถึงคริสตัลด้านบน ในกระดาน “After tap” (หลังแตะ) กระจกเปลี่ยนเป็นรูป “/” แสงเลี้ยวขึ้น และคริสตัลสีน้ำเงินสว่างขึ้น ด้านล่างมีคำอธิบายสั้น ๆ เรื่องการสะท้อนและกติกาของเกม',
          w: 680,
          h: 1084,
        }],
        ['p', 'ตามกฎการสะท้อนในระดับมัธยมต้น มุมตกกระทบและมุมสะท้อนต่างเป็น 45 องศา ดังนั้นแสงที่เข้าและแสงที่ออกทำมุม 90 องศาต่อกัน และเมื่อกระจกหมุน 90 องศา แสงสะท้อนจะหมุนเป็นสองเท่า คือ 180 องศา การที่แสงซึ่งกำลังไปทางล่างในการ์ดด้านบนกลายเป็นไปทางบนเพียงแตะครั้งเดียวก็เป็นตัวอย่างของเรื่องนี้'],
        ['p', '<a href="/play/">เวอร์ชันทดลองบนเบราว์เซอร์</a>ให้เล่น 14 กระดานของบทที่ 1 ได้ทันทีโดยไม่ต้องติดตั้งหรือสมัครสมาชิก (เกมเป็นภาษาอังกฤษ) ในชั้นเรียน ลองให้นักเรียนบอกว่า “แสงจะเลี้ยวไปทางไหน” <em>ก่อน</em>แตะ จะเป็นการฝึกทำนายทิศทางของแสงสะท้อน ลำดับการสอนที่วางเวลาไว้ละเอียดอยู่ใน<a href="/th/teach-reflection/">แผนการสอน 20 นาที</a>'],
      ],
      check: [
        {
          q: 'ถ้าส่องไฟฉายตั้งฉากกับผิวกระจก แสงสะท้อนจะไปทางไหน',
          a: 'ย้อนกลับไปตามเส้นทางเดิมสู่ไฟฉาย เพราะแสงเข้ามาตามเส้นปกติ มุมตกกระทบจึงเป็น 0 องศา และมุมสะท้อนก็เป็น 0 องศาเช่นกัน',
        },
        {
          q: 'ถ้ามุมตกกระทบเป็น 30 องศา มุมสะท้อนเป็นกี่องศา และมุมระหว่างรังสีตกกระทบกับรังสีสะท้อนเป็นกี่องศา',
          a: 'มุมสะท้อนเป็น 30 องศา มุมทั้งสองวัดคนละด้านของเส้นปกติ มุมระหว่างรังสีทั้งสองจึงเป็น 30 องศา + 30 องศา = 60 องศา',
        },
        {
          q: 'ใน PRISM แสงที่ไปทางขวาพบกระจกรูป “/” จะไปทางไหน และถ้าแตะกระจก 1 ครั้งจะเป็นอย่างไร',
          a: 'เลี้ยวขึ้น เมื่อแตะ 1 ครั้ง กระจกจะเป็นรูป “\\” และแสงเลี้ยวลง ไม่ว่าแบบไหน แสงตกกระทบกระจกที่ 45 องศา จึงเลี้ยว 90 องศา',
        },
      ],
      differs: [
        'กระจกจริงสะท้อนแสงที่เข้ามาด้วยมุมใดก็ได้ โดยมุมสะท้อนเท่ากับมุมตกกระทบ และยังหมุนกระจกทีละนิดได้ด้วย ในเกม แสงเคลื่อนที่ได้เฉพาะขึ้น ลง ซ้าย ขวา และการแตะแต่ละครั้งสลับกระจกระหว่างสองท่าที่ต่างกัน 90 องศา แสงจึงหักเลี้ยว 90 องศาพอดีเสมอ',
        'กระจกตามบ้านคือแผ่นแก้วที่เคลือบโลหะบาง ๆ ไว้ด้านหลังแล้วทาสีทับ จึงเป็นกระจกเพียงด้านเดียว กระจกในเกมสะท้อนแสงได้ทั้งสองด้าน',
        'กระจกจริงดูดกลืนแสงไว้บ้างเล็กน้อย แสงสะท้อนจึงสลัวกว่าแสงที่เข้ามาเล็กน้อย เกมไม่คิดความสว่างของแสง และกระจกก็ไม่เปลี่ยนสีของแสง',
        'ในความเป็นจริง วัตถุเกือบทุกชนิดสะท้อนแสง และผิวขรุขระกระจายแสงไปหลายทิศทาง ในเกม ชิ้นส่วนที่สะท้อนแสงมีเพียงกระจกและกระจกกึ่งสะท้อนในบทที่ 2 ส่วนคริสตัล แหล่งกำเนิดแสง และกำแพงจะดูดกลืนแสงที่ตกกระทบ',
      ],
    },

    ru: {
      title: 'Отражение света',
      seoTitle: 'Отражение света и закон отражения: угол падения и угол отражения на рисунках | PRISM',
      subtitle: 'Просто о главном: опыт с маленьким зеркалом · PRISM, глава 1 «Reflect» (отражение)',
      desc: 'Что такое отражение света, объяснено на опыте с маленьким зеркалом и фонариком так, чтобы понял даже младший школьник. Дальше – закон отражения из курса физики основной школы (угол падения равен углу отражения) и зеркала из главы 1 световой головоломки PRISM.',
      definition: 'Отражение света – это явление, при котором свет, дойдя до поверхности предмета (например, зеркала), меняет направление и возвращается назад; на гладкой поверхности угол падения равен углу отражения.',
      level: '5–6 классы · основная школа',
      minutes: '10 минут',
      materials: 'Маленькое зеркало и фонарик. Для измерения углов: бумага, карандаш, транспортир и лист плотного картона.',
      curriculum: 'Относится к ФГОС. В начальной школе (предмет «Окружающий мир») дети наблюдают, что свет распространяется прямо и отражается от поверхностей вроде зеркала; здесь важно именно наблюдение, правил про углы ещё нет. В курсе физики 8 класса, в разделе «Световые явления», свет изучают подробнее: появляется закон отражения (угол падения равен углу отражения) и построение лучей, показывающих, как мы видим предметы. Раздел этой страницы «Основная школа: закон отражения» соответствует этому уровню.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Понадобятся одно маленькое зеркало и один фонарик. Если немного затемнить комнату, будет лучше видно.'],
        ['ol', [
          'Положите маленькое зеркало на стол. Держите фонарик под наклоном и направьте свет на середину зеркала. Найдите на потолке или на стене <strong>яркое световое пятно</strong>.',
          'Понемногу ставьте фонарик более вертикально, а потом снова наклоняйте. Следите, в какую сторону сдвигается пятно.',
          'Теперь держите фонарик неподвижно и подложите ластик под край зеркала, ближний к фонарику, чтобы чуть приподнять его. Посмотрите, что произойдёт с пятном.',
        ]],
        ['note', '<strong>Безопасность</strong>: никогда не направляйте свет фонарика или свет, отражённый зеркалом, в глаза людям. Если держать фонарик почти вертикально, отражённый свет возвращается к вашему лицу, поэтому не наклоняйтесь над зеркалом. Не пользуйтесь треснувшим зеркалом.'],

        ['h2', 'Что произошло'],
        ['p', 'Свет распространяется прямолинейно. Свет, упавший на зеркало, не может пройти сквозь него, поэтому меняет направление и возвращается. Это и есть <strong>отражение света</strong>. Пятно на потолке – это место, куда дошёл отражённый свет. Закройте зеркало рукой, и пятно исчезнет: так можно проверить.'],
        ['p', 'Когда вы наклоняли фонарик, пятно двигалось. Если меняется направление света, идущего к зеркалу, то меняется и направление света, уходящего от зеркала. Чем вертикальнее фонарик, тем ближе пятно к точке прямо над зеркалом; чем он ниже, тем дальше пятно уходит в сторону, противоположную фонарику.'],
        ['p', 'Пятно двигалось и тогда, когда фонарик стоял на месте, а наклоняли только зеркало. Если изменить положение зеркала, изменится и то, куда идёт отражённый свет. Именно это происходит, когда в игре вы нажимаете на зеркало.'],
        ['p', 'Попробуйте вместо зеркала посветить на белый лист бумаги. Чёткого пятна на потолке не появится. Если сильно увеличить поверхность бумаги под микроскопом, она окажется шероховатой и рассеивает отражённый свет по многим направлениям. Предметы, которые сами не светятся, например книгу или лицо, мы видим потому, что отражённый от них свет попадает нам в глаза. А поскольку свет рассеивается во все стороны, этот предмет виден из любой точки комнаты.'],

        ['h2', 'Основная школа: закон отражения'],
        ['p', 'Прямая, проведённая перпендикулярно поверхности зеркала в точке, куда упал свет, называется <strong>нормалью</strong>. Угол между светом, идущим к зеркалу (падающим лучом), и нормалью называется <strong>углом падения</strong>, а угол между светом, уходящим от зеркала (отражённым лучом), и нормалью – <strong>углом отражения</strong>.'],
        ['p', '<strong>Закон отражения</strong>: угол падения всегда равен углу отражения. Кроме того, падающий луч, отражённый луч и нормаль лежат в одной плоскости. Даже на шероховатой поверхности, такой как бумага, этот закон выполняется для каждой из её мельчайших неровных площадок.'],
        ['img', {
          src: '/img/learn/reflection-law-ru.svg',
          alt: 'Рисунок: луч света падает под углом на плоское зеркало и отражается. Пунктирная линия, перпендикулярная поверхности зеркала в точке падения, – это нормаль. Угол между падающим лучом и нормалью – угол падения, угол между отражённым лучом и нормалью – угол отражения; эти два угла равны.',
          w: 640,
          h: 340,
        }],
        ['ul', [
          'Оба угла измеряют от <strong>нормали</strong>, а не от поверхности зеркала. Измерять от поверхности зеркала – очень частая ошибка.',
          'Если светить на зеркало перпендикулярно, угол падения равен 0 градусов. Угол отражения тоже 0 градусов, поэтому свет возвращается точно по тому же пути.',
          'Если повернуть зеркало на некоторый угол, нормаль тоже поворачивается на такой же угол. Поэтому отражённый свет поворачивается на <strong>вдвое</strong> больший угол. Это одна из причин, по которой на шаге 3 пятно сильно сместилось, хотя зеркало лишь слегка приподняли. Кроме того, чем дальше потолок, тем дальше сдвигается пятно при том же угле.',
        ]],
        ['p', '<strong>Измерение на бумаге.</strong> Закройте фонарик плотным картоном, оставив только узкую щель: получится тонкий пучок света. Поставьте зеркало на лист бумаги перпендикулярно листу и проведите карандашом линию вдоль задней стороны зеркала (той, где нанесено серебро). Направьте пучок так, чтобы он шёл вплотную к бумаге и попадал на зеркало. Обведите карандашом падающий и отражённый свет, проведите нормаль и измерьте транспортиром угол падения и угол отражения. Вы увидите, что они почти равны: разница составляет не больше нескольких градусов.'],

        ['h2', 'В игре'],
        ['p', 'Световая головоломка PRISM от A Driven начинается с зеркал в главе 1 «Reflect» (отражение). На полях этой главы есть элементы только трёх видов: источники света, зеркала и кристаллы. Источник света посылает в одном направлении луч одного цвета: красного, зелёного или синего. Кристалл загорается, когда получает свет своего цвета. Когда загорятся все кристаллы, поле пройдено.'],
        ['p', 'Каждое зеркало стоит по диагонали в одной клетке сетки. Если нажать на него, оно поворачивается на 90 градусов и переключается между видами «/» и «\\». Других положений у зеркала нет. Свет идёт только вверх, вниз, влево или вправо, поэтому всегда падает на зеркало под углом 45 градусов и всегда поворачивает на 90 градусов. В какую сторону он повернёт, зависит от наклона зеркала.'],
        ['img', {
          src: '/img/optics/en-ch1.webp',
          alt: 'Карточка с принципом главы 1 «Reflect» (отражение) игры PRISM (на английском, как в игре). Вверху написана цель: «Light every crystal to finish a level. Tap a piece to steer the beam.» (зажгите каждый кристалл, чтобы пройти уровень; нажмите на элемент, чтобы направить луч). На поле «Before tap» (до нажатия) синий луч источника слева попадает на зеркало вида «\\» и поворачивает вниз, не доходя до кристалла наверху. На поле «After tap» (после нажатия) зеркало переключилось на вид «/», луч поворачивает вверх, и синий кристалл загорается. Внизу даны краткое объяснение отражения и правило игры.',
          w: 680,
          h: 1084,
        }],
        ['p', 'По закону отражения из школьного курса угол падения и угол отражения здесь равны 45 градусам, так что между падающим и отражённым светом получается 90 градусов. А когда зеркало поворачивается на 90 градусов, отражённый свет поворачивается вдвое больше, то есть на 180 градусов. Пример – свет на карточке выше: он шёл вниз, а после одного нажатия идёт вверх.'],
        ['p', 'В <a href="/play/">пробной версии в браузере</a> можно сразу решить 14 полей главы 1 без установки и без регистрации (игра на английском языке). На уроке попросите учеников сказать <em>до</em> нажатия: «В какую сторону повернёт свет?» Так они тренируются предсказывать направление отражённого света. Порядок урока с расписанием по минутам есть в <a href="/ru/teach-reflection/">плане урока на 20 минут</a>.'],
      ],
      check: [
        {
          q: 'Если направить свет фонарика на зеркало перпендикулярно его поверхности, куда уйдёт отражённый свет?',
          a: 'Он вернётся к фонарику точно по тому же пути. Свет идёт вдоль нормали, поэтому угол падения равен 0 градусов, и угол отражения тоже равен 0 градусов.',
        },
        {
          q: 'Если угол падения равен 30 градусам, чему равен угол отражения? А чему равен угол между падающим и отражённым лучами?',
          a: 'Угол отражения равен 30 градусам. Углы измеряют по разные стороны от нормали, поэтому угол между двумя лучами равен 30 градусов + 30 градусов = 60 градусов.',
        },
        {
          q: 'В PRISM луч, идущий вправо, встречает зеркало вида «/». Куда он пойдёт? А если нажать на зеркало один раз?',
          a: 'Он повернёт вверх. После одного нажатия зеркало примет вид «\\», и луч повернёт вниз. В обоих случаях свет падает на зеркало под углом 45 градусов, поэтому поворачивает на 90 градусов.',
        },
      ],
      differs: [
        'Настоящее зеркало отражает свет, пришедший под любым углом, и угол отражения всегда равен углу падения. Кроме того, зеркало можно поворачивать понемногу. В игре свет идёт только вверх, вниз, влево или вправо, а каждое нажатие переключает зеркало между двумя положениями, отличающимися на 90 градусов, поэтому свет всегда поворачивает ровно на 90 градусов.',
        'Домашнее зеркало – это стекло, на обратную сторону которого нанесён тонкий слой металла, покрытый сверху краской, так что зеркальной стороной служит только одна. Зеркала в игре отражают свет с обеих сторон.',
        'Настоящее зеркало немного поглощает свет, поэтому отражённый свет чуть слабее падающего. Игра яркость света не учитывает, и зеркала не меняют цвет света.',
        'В реальности отражает свет почти любой предмет, а шероховатые поверхности рассеивают его по многим направлениям. В игре свет отражают только зеркала и полупрозрачные зеркала из главы 2, а кристаллы, источники света и стены поглощают упавший на них свет.',
      ],
    },
  },
};
