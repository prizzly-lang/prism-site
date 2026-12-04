/**
 * 개념 페이지 2/7 「반투명 거울(빔 스플리터)」(`/learn/beam-splitter/`)의 한·영 문구. 틀은 prism
 * 저장소 `docs/OPTICS-SITE.md` 3절. 확인 문제(`check`)와 게임과 다른 점(`differs`)은 템플릿이
 * 본문 뒤에 그리므로 `body`에 되풀이하지 않는다.
 *
 * ## 게임 규칙의 출처 (prism 저장소, v1.6 브랜치)
 * - 자세: `src/engine/types.ts`의 `ORIENTATIONS.splitter = 2`("/"와 "\"), 탭하면 둘을 오간다.
 * - 빛: `src/engine/beam.ts`의 `case 'splitter'`가 같은 색의 빛을 둘 낸다. 하나는 오던 방향
 *   그대로, 하나는 거울과 같은 `REFLECT` 표대로. 네 방향 어디서 와도 같다(양면). 밝기는 없다.
 * - 2챕터 「분열」은 32판이고 조각은 광원·거울·반투명 거울·결정·벽이다(`src/levels.json`을 셈).
 * - 원리 카드: `/img/optics/ko-ch2.webp` 680×960, `en-ch2.webp` 680×1052(sips로 잼). 카드 속
 *   판은 초록 광원이 왼쪽, 결정이 반투명 거울 위쪽이다(`src/game/optics.ts`의 CMP_SPLITTER).
 * - 체험판(`/play/`)은 1챕터뿐이라 반투명 거울이 없다. 그래서 「오늘의 퍼즐」과 학습지로 보낸다.
 *   11/16~11/19 나흘 모두 반투명 거울이 있었다(12판 가운데 9판)(prism `daily/*.json`).
 *
 * ## 교육과정 (prism `docs/WORKSHEETS.md` 4절 표)
 * - 반투명 거울은 한국 2022 개정, NGSS, 영국 어디에도 직접 맞는 기준이 없다. 「심화」라고 쓰고,
 *   바탕이 되는 반사([6과02-02], [9과10-01], MS-PS4-2, KS3 Light waves)만 잇는다.
 *
 * ## 물리 (교과서 수준에서 확인한 것만)
 * - 굴절률 1.5쯤인 유리·투명 플라스틱은 정면에 가깝게 들어온 빛을 면 하나에서 약 4% 반사한다
 *   (프레넬 반사, ((n-1)/(n+1))^2 = 0.04). 판은 면이 둘이라 합쳐 8%쯤. 비스듬하면 더 늘어난다.
 * - 통과 + 반사 + 흡수 = 들어온 빛. 금속 막은 조금 흡수한다.
 * - LIGO: 팔 길이 4km의 간섭계, 첫 검출 2015년 9월 14일.
 *
 * ## 쓰지 않은 것
 * - 가격, 스토어 배지. 원리 카드의 문장(그림으로만 보인다). `articles/optics.mjs`와
 *   `worksheets/path-of-light.mjs`의 「두 장을 연달아 지나면 4분의 1」 문항(여기서는 70:30과
 *   세 갈래 문제로 바꿨다).
 * - 앞면·뒷면 반사가 둘로 겹쳐 보인다는 관찰. 손전등 빛 점에서는 어긋남이 1mm 안쪽이라 보이지 않는다
 *   (2026-11-19 검수). 2챕터의 벽은 세 판(25·41·46)뿐이고 결정을 가려 주는 벽은 없다(같은 검수).
 * - 편광에 따라 반사율이 달라지는 이야기(7챕터 개념 페이지에서 다룬다).
 * - 2026-12-03: 검색 질문에 맞춰 제목(`seoTitle`)을 달고, 원리 그림(`/img/learn/*.svg`, `tools/learn-diagrams.mjs`가 만든다)을
 *   설명 문단 바로 뒤에 넣었다. alt는 SVG의 desc와 같은 문장이다.
 * - 2026-12-03: 일본어·중국어(간체)를 더했다. 줄이지 않고 ko와 절·문단·문항을 하나씩 맞췄다. 교육과정은
 *   「발전/拓展」으로 쓰고 바탕인 반사만 일본 小3「光と音の性質」·中1「光の反射・屈折」, 중국 小学科学「光」·
 *   八年级「光现象」光的反射에 이었다. 이름은 site.mjs CONCEPTS(ハーフミラー/半透镜), 챕터명은 앱 i18n(分割/分束).
 * - 2026-12-03: 스페인어·프랑스어를 더했다. 교육과정은 한국어판처럼 「교과 밖 심화」로 쓰고, 바탕인 반사만 스페인 LOMLOE
 *   (초등 3주기 Conocimiento del Medio, ESO Física y Química)와 프랑스 cycle 3·cycle 4·seconde 「Ondes et signaux」에 이었다.
 *   원리 카드는 게임이 두 언어를 지원하지 않아 영어 카드(en-ch2, 680×1052)를, 원리 그림은 -es/-fr.svg를 쓴다.
 */
export default {
  slug: 'beam-splitter',
  order: 2,
  chapter: 2,
  date: '2026-11-19',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr'],
  worksheet: 'path-of-light',
  text: {
    ko: {
      title: '반투명 거울(빔 스플리터)',
      seoTitle: '반투명 거울(빔 스플리터) 원리: 빛을 둘로 나누는 거울 | PRISM',
      subtitle: 'PRISM 2챕터 「분열」',
      desc: '반투명 거울(빔 스플리터)이 빛 한 줄기를 둘로 나누는 원리를 투명 판과 손전등 실험, 밤의 유리창, 프롬프터와 LIGO, 빛 퍼즐 PRISM 2챕터로 알아봅니다.',
      definition: '반투명 거울(빔 스플리터)은 들어온 빛의 일부는 통과시키고 일부는 반사해서, 빛 한 줄기를 두 줄기로 나누는 광학 부품입니다.',
      level: '초등 5~6학년 · 중학교 (교과 밖 심화)',
      minutes: '10분',
      materials: '손전등, 투명한 플라스틱 판(빈 CD 케이스 뚜껑이나 투명 책받침), 흰 종이 한 장.',
      curriculum: '2022 개정 과학과 교육과정에는 반투명 거울을 직접 다루는 내용이 없습니다. 교과 밖 심화 주제입니다. 바탕이 되는 빛의 반사는 초등 5~6학년 「빛의 성질」([6과02-02])과 중학교 「빛과 파동」([9과10-01])에서 배웁니다.',
      body: [
        ['h2', '작은 실험'],
        ['p', '진짜 반투명 거울이 없어도 됩니다. 투명한 플라스틱 판도 빛을 조금은 반사하기 때문입니다. 방을 어둡게 할수록 잘 보입니다.'],
        ['ol', [
          '손전등을 책상에 눕혀 놓고 벽을 비춥니다. 벽에 생긴 <strong>빛 점</strong>을 확인합니다.',
          '손전등과 벽 사이에 투명 판을 세워서, 빛이 판에 비스듬히(45도쯤) 닿게 듭니다. 벽의 빛 점이 그대로 있는지 봅니다.',
          '판을 반쯤 열린 문이라고 생각합니다. 손전등 쪽에서 보이는 면이 왼쪽으로 돌아가 있으면 판의 왼쪽 옆에, 오른쪽이면 오른쪽 옆에 흰 종이를 세웁니다. 종이는 판에서 한 뼘쯤 떨어뜨립니다. 종이 위에서 <strong>두 번째 빛 점</strong>을 찾습니다. 벽의 빛 점보다 훨씬 희미합니다. 안 보이면 종이를 판 둘레로 천천히 옮기며 찾습니다.',
          '판을 조금씩만 돌려 봅니다. 두 빛 점 가운데 어느 것이 움직이는지 봅니다. 빛 점이 종이 밖으로 나가면 종이를 따라 옮깁니다.',
        ]],
        ['note', '<strong>안전</strong>: 깨질 수 있는 유리 조각 대신 플라스틱 판을 씁니다. 손전등 빛이나 판에 반사된 빛을 사람의 눈에 비추지 않습니다. 레이저 포인터는 쓰지 않습니다.'],

        ['h2', '무슨 일이 일어났나'],
        ['p', '빛 한 줄기가 판에서 둘로 나뉘었습니다. 대부분은 판을 <strong>통과</strong>해 벽까지 곧게 갔고, 일부는 판의 표면에서 <strong>반사</strong>되어 옆의 종이로 갔습니다. 투명해 보이는 물체도 빛을 전부 통과시키지는 않습니다.'],
        ['img', {
          src: '/img/learn/beam-splitter-ko.svg',
          alt: '그림: 왼쪽에서 들어온 빛줄기가 45도로 놓인 반투명 거울에 닿아 두 줄기로 나뉩니다. 일부는 거울을 통과해 그대로 오른쪽으로 나아가고, 일부는 반사되어 위로 꺾입니다. 나뉜 두 빛줄기는 들어온 빛보다 가늘게 그렸습니다.',
          w: 640,
          h: 300,
        }],
        ['p', '판을 돌리면 종이 위의 빛 점만 움직이고 벽의 빛 점은 거의 제자리에 있습니다. 반사된 빛은 판이 놓인 방향을 따라가지만, 통과한 빛은 오던 방향 그대로 나아가기 때문입니다.'],
        ['p', '유리나 투명 플라스틱은 정면에 가깝게 들어온 빛을 면 하나에서 약 4% 반사합니다. 판에는 앞면과 뒷면이 있으니 합쳐서 8%쯤이고, 비스듬히 비추면 조금 더 늘어납니다. 종이 위의 빛 점이 희미한 까닭입니다. 반사는 앞면과 뒷면에서 한 번씩 일어나지만, 손전등 빛 점에서는 둘이 거의 겹쳐서 하나로 보입니다.'],
        ['p', '<strong>밤의 유리창.</strong> 같은 일을 매일 밤 볼 수 있습니다. 불을 켠 방에서 밤에 창문을 보면 내 모습이 비칩니다. 낮에도 유리는 똑같이 반사하지만, 바깥에서 들어오는 빛이 훨씬 밝아서 희미한 반사가 묻혀 버립니다.'],

        ['h2', '진짜 반투명 거울'],
        ['p', '이름은 반투명이지만 기름종이처럼 뿌옇지 않습니다. 건너편이 맑게 보이면서 거울처럼 비치기도 하는 판입니다.'],
        ['p', '실험실의 반투명 거울은 유리판에 금속을 아주 얇게 입히거나, 투명한 막을 여러 겹 쌓아서 만듭니다. 막의 두께와 재료를 조절해 반사되는 빛과 통과하는 빛의 비율을 정합니다. 반반으로 나누는 것(50:50)이 가장 널리 쓰이고, 70:30이나 90:10처럼 한쪽으로 치우치게 만든 것도 있습니다. 빛줄기(beam)를 나눈다(split)는 뜻으로 영어로는 빔 스플리터라고 부릅니다.'],
        ['p', '어떻게 나누든 빛이 새로 생기지는 않습니다. <strong>통과한 빛과 반사된 빛, 그리고 판이 흡수한 약간의 빛을 더하면 들어온 빛과 같습니다.</strong> 그래서 나뉜 빛은 둘 다 들어온 빛보다 어둡습니다. 50:50 반투명 거울에서 나온 빛은 각각 처음 밝기의 절반쯤입니다.'],
        ['h3', '어디에 쓰일까'],
        ['ul', [
          '<strong>프롬프터</strong>: 뉴스 진행자가 카메라를 보면서 원고를 읽을 수 있게 하는 장치입니다. 카메라 렌즈 앞에 비스듬히 놓은 유리가 아래 화면의 글자를 진행자 쪽으로 반사합니다. 카메라는 유리 뒤에서 유리를 통과한 빛으로 진행자를 찍습니다.',
          '<strong>한쪽에서만 보이는 거울</strong>: 금속을 얇게 입힌 유리를 밝은 방과 어두운 방 사이에 둡니다. 밝은 방에서는 자기 쪽 빛의 반사가 훨씬 밝아 거울로 보이고, 어두운 방에서는 건너온 빛이 더 밝아 창문으로 보입니다. 밤의 유리창과 같은 원리입니다.',
          '<strong>자동차 앞유리 표시 장치(헤드업 디스플레이)</strong>: 속도 같은 정보를 앞유리에 비춥니다. 유리가 그 빛을 운전자 쪽으로 반사하고, 길에서 오는 빛은 그대로 통과합니다.',
          '<strong>간섭계</strong>: 반투명 거울로 빛을 둘로 나눠 서로 다른 길로 보냈다가 다시 합치면, 두 길의 길이가 아주 조금만 달라져도 알아챌 수 있습니다. 2015년 9월 14일에 중력파를 처음 검출한 LIGO가 바로 이런 간섭계입니다. 두 팔의 길이가 각각 4km입니다.',
        ]],

        ['h2', '게임 속 장면'],
        ['p', 'A Driven의 빛 퍼즐 PRISM은 2챕터 「분열」에서 반투명 거울을 처음 내놓습니다. 반투명 거울은 거울처럼 격자 한 칸에 대각선으로 놓이고, 탭하면 「/」 모양과 「\\」 모양이 번갈아 바뀝니다. 거울과 구별되도록 선 두 줄로 그립니다.'],
        ['p', '빛이 반투명 거울에 닿으면 둘이 됩니다. 하나는 오던 방향으로 <strong>그대로 직진</strong>하고, 하나는 같은 모양의 거울을 만났을 때처럼 <strong>90도 꺾입니다</strong>. 두 빛의 색은 들어온 빛과 같습니다. 탭하면 꺾이는 쪽만 반대로 바뀌고 직진하는 빛은 그대로입니다. 실험에서 판을 돌려도 벽의 빛 점이 제자리였던 것과 같습니다.'],
        ['img', {
          src: '/img/optics/ko-ch2.webp',
          alt: 'PRISM 2챕터 「분열」 원리 카드. 왼쪽 「탭 전」 판에서는 왼쪽 광원의 초록 빛이 「\\」 모양 반투명 거울에서 둘로 나뉘어 하나는 오른쪽으로 직진하고 하나는 아래로 꺾입니다. 위쪽 결정은 꺼져 있습니다. 오른쪽 「탭 후」 판에서는 반투명 거울이 「/」 모양으로 바뀌어, 직진하는 빛은 그대로이고 꺾인 빛이 위로 올라가 초록 결정을 켭니다. 아래에 반투명 거울 설명과 게임 규칙이 적혀 있습니다.',
          w: 680,
          h: 960,
        }],
        ['p', '빛줄기가 늘어나니 광원 하나로 결정 여러 개를 켤 수 있습니다. 반투명 거울 하나를 지나면 빛이 두 갈래, 그 가운데 하나가 또 반투명 거울을 지나면 세 갈래가 됩니다. 2챕터의 32판은 「이 빛을 어디서 나눠야 모든 결정에 닿을까」를 묻는 문제입니다. 벽이 놓인 판도 몇 개 있습니다. 벽은 닿은 빛을 흡수해서, 빛이 거기서 끝납니다.'],
        ['p', '<a href="/play/">브라우저 체험판</a>은 거울만 나오는 1챕터까지입니다. 반투명 거울은 매일 세 판씩 새로 나오는 <a href="/daily/">오늘의 빛 퍼즐</a>에 자주 나오고, 아래 인쇄용 학습지의 둘째 판에도 있습니다. 수업에서는 탭하기 <em>전에</em> 「빛이 몇 갈래가 되고, 각각 어디에 닿을까?」를 그려 보게 합니다.'],
      ],
      check: [
        {
          q: '들어온 빛의 30%를 반사하는 반투명 거울이 있습니다. 판이 흡수하는 빛을 무시하면, 통과하는 빛은 몇 %일까요?',
          a: '70%입니다. 통과한 빛과 반사된 빛을 더하면 들어온 빛과 같아야 하므로 100% - 30% = 70%입니다. 실제로는 판이 조금 흡수해서 이보다 약간 적습니다.',
        },
        {
          q: '불을 켠 방에서 밤에는 유리창에 내 모습이 비치는데, 낮에는 왜 잘 보이지 않을까요?',
          a: '유리는 낮에도 밤에도 똑같이 빛의 일부를 반사합니다. 낮에는 바깥에서 유리를 통과해 들어오는 빛이 훨씬 밝아서, 희미한 반사가 눈에 띄지 않을 뿐입니다. 밤에는 바깥이 어두워 반사된 내 모습만 남습니다.',
        },
        {
          q: 'PRISM에서 오른쪽으로 가던 빛이 「\\」 모양 반투명 거울을 만나면 어떻게 될까요? 한 번 탭하면요?',
          a: '빛이 둘로 나뉘어 하나는 오른쪽으로 계속 가고 하나는 아래로 꺾입니다. 한 번 탭하면 「/」 모양이 되어, 오른쪽으로 가는 빛은 그대로이고 꺾이는 빛만 위로 바뀝니다.',
        },
      ],
      differs: [
        '실제 반투명 거울을 지난 빛은 둘 다 들어온 빛보다 어둡습니다. 게임은 빛의 밝기를 따지지 않습니다. 몇 번을 나눠도 나뉜 빛 하나하나가 결정을 온전히 켭니다.',
        '실제 반투명 거울은 나누는 비율이 제품마다 다르고, 빛이 닿는 각도와 빛의 색에 따라서도 조금씩 달라집니다. 판이 빛을 조금 흡수하기도 합니다. 게임의 반투명 거울은 어떤 색의 빛이든 언제나 똑같이 직진하는 빛 하나와 꺾이는 빛 하나로 나눕니다.',
        '실제 판은 두께가 있어서 뒷면에서도 약한 반사가 한 번 더 생기고, 비스듬히 통과한 빛은 옆으로 살짝 밀려납니다. 게임에서는 빛이 칸의 한가운데에서 정확히 두 갈래로 나뉩니다.',
        '실제로는 반투명 거울을 어떤 각도로든 놓을 수 있습니다. 게임에서는 거울처럼 「/」와 「\\」 두 자세뿐이어서 꺾이는 빛은 언제나 90도로 갈라집니다.',
        '실제로 나눈 빛을 다시 한곳에 모으면 밝고 어두운 간섭 무늬가 생길 수 있고, 간섭계는 이것을 이용합니다. 게임에는 간섭이 없습니다.',
      ],
    },

    en: {
      title: 'Beam splitters (half-silvered mirrors)',
      seoTitle: 'Beam Splitter (Half-Silvered Mirror): How It Works | PRISM',
      subtitle: 'PRISM chapter 2 “Split”',
      desc: 'How a beam splitter, or half-silvered mirror, turns one beam of light into two: a clear plastic and flashlight experiment, windows at night, teleprompters, LIGO and chapter 2 of the PRISM light puzzle.',
      definition: 'A beam splitter, also called a half-silvered mirror, is an optical part that lets part of the light that hits it pass through and reflects part of it, turning one beam into two.',
      level: 'Ages 10 to 14 (extension topic)',
      minutes: '10 minutes',
      materials: 'A flashlight (torch), a sheet of clear plastic such as the lid of an empty CD case, and a sheet of white paper.',
      curriculum: 'An extension topic: NGSS and the national curriculum for England do not name beam splitters. It builds on reflection of light, which connects to NGSS MS-PS4-2 (waves are reflected, absorbed or transmitted) and KS3 Light waves.',
      body: [
        ['h2', 'A small experiment'],
        ['p', 'You do not need a real beam splitter. A sheet of clear plastic reflects a little light too. The darker the room, the easier this is to see.'],
        ['ol', [
          'Lay the flashlight on a table so that it shines on a wall. Find the <strong>spot of light</strong> on the wall.',
          'Hold the clear sheet upright between the flashlight and the wall, turned so that the light meets it at a slant of about 45 degrees. Is the spot on the wall still there?',
          'Think of the sheet as a door standing half open. If the side facing the flashlight is turned to the left, stand the white paper to the left of the sheet; if to the right, on the right. Keep the paper about a hand\'s width from the sheet. Look for a <strong>second spot</strong> on the paper. It is much fainter than the one on the wall. If you cannot find it, move the paper slowly around the sheet.',
          'Turn the sheet just a little at a time. Which of the two spots moves? If a spot slides off the paper, move the paper to follow it.',
        ]],
        ['note', '<strong>Safety:</strong> use plastic, not a loose piece of glass that could break. Never shine the flashlight, or light bounced off the sheet, into anyone\'s eyes. Do not use a laser pointer.'],

        ['h2', 'What happened?'],
        ['p', 'One beam became two at the sheet. Most of the light <strong>passed through</strong> and carried straight on to the wall. A small part was <strong>reflected</strong> off the surface and landed on the paper. Even something that looks perfectly clear does not let all the light through.'],
        ['img', {
          src: '/img/learn/beam-splitter-en.svg',
          alt: 'Diagram: A beam of light comes in from the left and hits a beam splitter set at 45 degrees. Part of the light passes straight through and carries on to the right; part is reflected and turns upward. The two outgoing beams are drawn thinner than the incoming beam.',
          w: 640,
          h: 300,
        }],
        ['p', 'When you turned the sheet, only the spot on the paper moved; the spot on the wall hardly shifted. Reflected light follows the way the sheet is facing. Light that passes through keeps the direction it already had.'],
        ['p', 'Glass and clear plastic reflect about 4% of the light that meets one surface nearly head-on. A sheet has a front surface and a back surface, so that makes roughly 8%, and a little more when the light arrives at a slant. That is why the second spot is faint. There is one reflection from each surface, but with a flashlight the two land almost on top of each other and look like one spot.'],
        ['p', '<strong>A window at night.</strong> You see the same thing every evening. Stand in a lit room after dark and the window shows your reflection. The glass reflects just as much in the daytime, but the daylight coming in from outside is far brighter and drowns the faint reflection out.'],

        ['h2', 'Real beam splitters'],
        ['p', 'A beam splitter is not cloudy like tracing paper. You can see clearly through it, and it also reflects like a mirror.'],
        ['p', 'A laboratory beam splitter is a glass plate with a very thin coating of metal, or with a stack of thin transparent layers. Choosing the thickness and material of the coating sets how much light is reflected and how much passes through. An even split (50:50) is the most common. Others are made uneven on purpose, such as 70:30 or 90:10. The older name, half-silvered mirror, comes from coating the glass with only a thin film of silver.'],
        ['p', 'However the light is divided, no new light is made. <strong>The light that passes through, the light that is reflected and the small amount the plate absorbs always add up to the light that arrived.</strong> So each of the two beams is dimmer than the original. A 50:50 beam splitter gives two beams of about half the brightness each.'],
        ['h3', 'Where are they used?'],
        ['ul', [
          '<strong>Teleprompters:</strong> these let a news presenter read a script while looking into the camera. A slanted sheet of glass in front of the lens reflects the words from a screen below towards the presenter. The camera sits behind the glass and films the presenter with the light that passes through it.',
          '<strong>One-way mirrors:</strong> a thinly coated sheet of glass stands between a bright room and a dark one. In the bright room the reflection of that room\'s own light is much brighter than anything coming through, so the glass looks like a mirror. In the dark room the light coming through wins, so it looks like a window. It is the window at night again.',
          '<strong>Head-up displays in cars:</strong> the speed is projected onto the windshield. The glass reflects that light towards the driver while light from the road passes straight through.',
          '<strong>Interferometers:</strong> split a beam in two, send the halves along different paths and bring them back together, and you can detect a tiny change in the length of either path. LIGO, which made the first detection of gravitational waves on 14 September 2015, is an interferometer of this kind with arms 4 km long.',
        ]],

        ['h2', 'In the game'],
        ['p', 'PRISM, a light puzzle game by A Driven, introduces the beam splitter in chapter 2, “Split”. Like a mirror, it sits diagonally in one square of the grid, and a tap switches it between a “/” shape and a “\\” shape. It is drawn as two parallel lines so that you can tell it from a mirror.'],
        ['p', 'When a beam reaches a beam splitter, it becomes two. One <strong>carries straight on</strong> in the direction it was going. The other <strong>turns through 90 degrees</strong>, exactly as it would at a mirror of the same shape. Both keep the color of the beam that came in. A tap flips only the beam that turns; the straight one stays where it was, just as the spot on the wall stayed put when you turned the sheet.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'The PRISM chapter 2 Splitting card. In the “Before tap” board, a green beam from a light source on the left is divided by a beam splitter shaped like “\\”: one beam carries straight on to the right and the other turns down. The crystal above is unlit. In the “After tap” board, the beam splitter has become “/”. The straight beam is unchanged, and the other beam now turns up and lights the green crystal. Below are a short explanation of half-silvered mirrors and the game rule.',
          w: 680,
          h: 1052,
        }],
        ['p', 'More beams mean that one light source can light several crystals. One beam splitter makes two beams; if one of those meets a second beam splitter, there are three. The 32 boards of chapter 2 ask the same question again and again: where should this beam be divided so that it reaches every crystal? A few boards also have a wall. A wall absorbs any beam that reaches it, so the beam ends there.'],
        ['p', 'The <a href="/play/">browser demo</a> covers chapter 1, which has mirrors only. Beam splitters turn up often in the <a href="/en/daily/">daily light puzzle</a>, three new boards every day, and on the second board of the printable worksheet below. In class, ask students to sketch how many beams there will be, and where each one ends up, <em>before</em> they tap.'],
      ],
      check: [
        {
          q: 'A beam splitter reflects 30% of the light that hits it. Ignoring any light the plate absorbs, what percentage passes through?',
          a: '70%. The light that passes through and the light that is reflected must add up to the light that arrived, so 100% - 30% = 70%. A real plate absorbs a little, so the true figure is slightly lower.',
        },
        {
          q: 'In a lit room at night you can see your reflection in the window. Why is it hard to see in the daytime?',
          a: 'The glass reflects the same small share of the light by day and by night. In the daytime, the light coming in through the glass from outside is far brighter, so the faint reflection goes unnoticed. At night it is dark outside and your reflection is all that is left.',
        },
        {
          q: 'In PRISM, a beam heading right meets a beam splitter shaped like “\\”. What happens? And after one tap?',
          a: 'The beam is divided in two: one beam carries on to the right and the other turns down. After one tap the shape is “/”. The beam heading right is unchanged and the other one now turns up.',
        },
      ],
      differs: [
        'After a real beam splitter, both beams are dimmer than the beam that went in. The game does not track brightness. However many times a beam is divided, every branch lights a crystal fully.',
        'Real beam splitters come in different ratios, and the ratio shifts a little with the angle and the color of the light. The plate also absorbs a little. In the game a beam splitter treats every color the same way: one beam straight on, one beam turned.',
        'A real plate has thickness, so its back surface adds a second, weaker reflection, and a beam passing through at a slant comes out shifted slightly sideways. In the game the beam divides cleanly at the center of the square.',
        'A real beam splitter can be set at any angle. In the game it has only the two positions “/” and “\\”, like a mirror, so the turned beam always leaves at 90 degrees.',
        'When real beams that have been divided are brought back together, they can make a pattern of bright and dark bands called interference, which is what an interferometer measures. There is no interference in the game.',
      ],
    },

    ja: {
      title: 'ハーフミラー（ビームスプリッター）',
      seoTitle: 'ハーフミラー（ビームスプリッター）とは？光を2つに分けるしくみ | PRISM',
      subtitle: 'PRISM 第2章「分割」',
      desc: 'ハーフミラー（ビームスプリッター）が1本の光を2本に分けるしくみを、透明な板と懐中電灯の実験、夜の窓ガラス、プロンプターやLIGO、光のパズルPRISM第2章で説明します。',
      definition: 'ハーフミラー（ビームスプリッター）は、入ってきた光の一部を通し、一部を反射して、1本の光を2本に分ける光学部品です。',
      level: '小学校高学年〜中学生（発展）',
      minutes: '10分',
      materials: '懐中電灯、透明なプラスチックの板（空のCDケースのふたや透明な下じき）、白い紙1枚。',
      curriculum: '学習指導要領には、ハーフミラーを直接あつかう内容はありません。教科の外に広げる発展的なテーマです。もとになる光の反射は、小学校3年「光と音の性質」と中学校1年「光の反射・屈折」で学びます。',
      body: [
        ['h2', '小さな実験'],
        ['p', '本物のハーフミラーがなくてもだいじょうぶです。透明なプラスチックの板も、光を少しは反射するからです。部屋を暗くするほどよく見えます。'],
        ['ol', [
          '懐中電灯を机の上に横向きに置いて壁を照らします。壁にできた<strong>光の点</strong>をたしかめます。',
          '懐中電灯と壁のあいだに透明な板を立て、光が板にななめ（45度くらい）に当たるように持ちます。壁の光の点がそのまま残っているか見ます。',
          '板を半分開いたドアだと思ってください。懐中電灯のほうから見える面が左を向いていれば板の左わきに、右を向いていれば右わきに白い紙を立てます。紙は板から手を広げたくらいはなします。紙の上で<strong>2つ目の光の点</strong>をさがします。壁の光の点よりずっとうすい点です。見つからなければ、紙を板のまわりでゆっくり動かしてさがします。',
          '板を少しずつ回してみます。2つの光の点のうち、どちらが動くか見ます。光の点が紙からはみ出したら、紙も動かして追いかけます。',
        ]],
        ['note', '<strong>安全</strong>：割れるおそれのあるガラス板ではなく、プラスチックの板を使います。懐中電灯の光や板で反射した光を人の目に向けません。レーザーポインターは使いません。'],

        ['h2', '何が起きたのか'],
        ['p', '1本の光が板のところで2本に分かれました。ほとんどの光は板を<strong>通りぬけて</strong>壁までまっすぐ進み、一部は板の表面で<strong>反射</strong>して横の紙に届きました。透明に見える物も、光をすべて通すわけではありません。'],
        ['img', {
          src: '/img/learn/beam-splitter-ja.svg',
          alt: '図：左から入ってきた光が45度に置かれたハーフミラーに当たり、2つに分かれます。一部は鏡を通りぬけてそのまま右へ進み、一部は反射して上へ曲がります。分かれた2本の光は、入ってきた光より細くかいてあります。',
          w: 640,
          h: 300,
        }],
        ['p', '板を回すと紙の上の光の点だけが動き、壁の光の点はほとんど動きません。反射した光は板の向きにしたがって進む向きが変わりますが、通りぬけた光はもとの向きのまま進むからです。'],
        ['p', 'ガラスや透明なプラスチックは、正面に近い向きから入った光を、1つの面で約4%反射します。板には表と裏の2つの面があるので合わせて8%くらいで、ななめに照らすと少し増えます。紙の上の光の点がうすいのはこのためです。反射は表と裏で1回ずつ起きますが、懐中電灯の光の点では2つがほとんど重なって1つに見えます。'],
        ['p', '<strong>夜の窓ガラス。</strong>同じことは毎晩見られます。明かりをつけた部屋から夜の窓を見ると、自分のすがたが映ります。昼間もガラスは同じように反射していますが、外から入ってくる光のほうがずっと明るいので、うすい反射がかくれてしまいます。'],

        ['h2', '本物のハーフミラー'],
        ['p', '「ハーフ（半分）」という名前ですが、すりガラスのようにくもってはいません。向こうがすっきり見えて、鏡のように映りもする板です。'],
        ['p', '実験室のハーフミラーは、ガラス板に金属をごくうすくつけたり、透明な膜を何層も重ねたりしてつくります。膜の厚さや材料を変えて、反射する光と通りぬける光の割合を決めます。半分ずつ（50:50）に分けるものがいちばんよく使われ、70:30や90:10のようにかたよらせたものもあります。光のビーム（beam）を分ける（split）という意味で、ビームスプリッターともよばれます。'],
        ['p', 'どう分けても、光が新しく生まれることはありません。<strong>通りぬけた光と反射した光、それに板が吸収したわずかな光を合わせると、入ってきた光と同じになります。</strong>そのため、分かれた光はどちらも入ってきた光より暗くなります。50:50のハーフミラーから出る光は、それぞれもとの明るさの半分くらいです。'],
        ['h3', 'どこで使われているか'],
        ['ul', [
          '<strong>プロンプター</strong>：ニュースのアナウンサーがカメラを見たまま原稿を読めるようにする装置です。カメラのレンズの前にななめに置いたガラスが、下の画面の文字をアナウンサーのほうへ反射します。カメラはガラスの後ろから、ガラスを通りぬけた光でアナウンサーを写します。',
          '<strong>マジックミラー</strong>：金属をうすくつけたガラスを、明るい部屋と暗い部屋のあいだに置きます。明るい部屋では自分の側の光の反射のほうがずっと明るいので鏡に見え、暗い部屋では向こうから通りぬけてくる光のほうが明るいので窓に見えます。夜の窓ガラスと同じしくみです。',
          '<strong>車のヘッドアップディスプレイ</strong>：速度などの情報をフロントガラスに映します。ガラスがその光を運転する人のほうへ反射し、道路から来る光はそのまま通りぬけます。',
          '<strong>干渉計</strong>：ハーフミラーで光を2つに分けて別々の道を通らせ、もう一度合わせると、2つの道の長さがほんのわずか変わっただけでも気づくことができます。2015年9月14日に重力波をはじめてとらえたLIGOが、このような干渉計です。2本の腕の長さはそれぞれ4kmあります。',
        ]],

        ['h2', 'ゲームの中では'],
        ['p', 'A Driven（エイドリブン）の光のパズルPRISMは、第2章「分割」でハーフミラーを初めて登場させます。ハーフミラーは鏡と同じようにマスの中にななめに置かれ、タップすると「/」の形と「\\」の形が入れかわります。鏡と見分けられるように、2本の線でかかれています。'],
        ['p', '光がハーフミラーに当たると2本になります。1本は来た向きのまま<strong>まっすぐ進み</strong>、もう1本は同じ形の鏡に当たったときと同じように<strong>90度曲がります</strong>。2本とも入ってきた光と同じ色です。タップすると曲がるほうの光だけが反対向きになり、まっすぐ進む光はそのままです。実験で板を回しても壁の光の点が動かなかったのと同じです。'],
        ['img', {
          src: '/img/optics/ja-ch2.webp',
          alt: 'PRISM第2章「分割」の原理カード。タップ前は左の光源の緑の光が「\\」のハーフミラーで2つに分かれ、1本は右へまっすぐ進み、1本は下へ曲がります。上の結晶は灯っていません。タップ後はハーフミラーが「/」になり、まっすぐ進む光はそのままで、曲がった光が上へ進んで緑の結晶が灯ります。下にハーフミラーの説明とゲームのルールが書かれています。',
          w: 680,
          h: 1060,
        }],
        ['p', '光の本数が増えるので、光源1つで結晶をいくつも灯せます。ハーフミラーを1つ通ると光は2本、そのうち1本がもう1つのハーフミラーを通ると3本になります。第2章の32面は「この光をどこで分ければ、すべての結晶に届くか」を考える問題です。壁がある面もいくつかあります。壁は当たった光を吸収するので、光はそこで止まります。'],
        ['p', '<a href="/play/">ブラウザの体験版</a>で遊べるのは、鏡だけが出てくる第1章までです。ハーフミラーは、毎日3面ずつ新しく出る<a href="/ja/daily/">今日のパズル</a>によく出てきます。下の印刷用学習プリントの2面目にもあります。授業では、タップする<em>前に</em>「光は何本になって、それぞれどこに届くかな？」を図にかかせてみてください。'],
      ],
      check: [
        {
          q: '入ってきた光の30%を反射するハーフミラーがあります。板が吸収する光を考えないとき、通りぬける光は何%でしょう？',
          a: '70%です。通りぬけた光と反射した光を合わせると入ってきた光と同じになるので、100%－30%＝70%です。実際には板が少し吸収するので、これより少しだけ少なくなります。',
        },
        {
          q: '明かりをつけた部屋から見ると、夜は窓ガラスに自分のすがたが映るのに、昼間はなぜよく見えないのでしょう？',
          a: 'ガラスは昼も夜も同じように光の一部を反射しています。昼間は外からガラスを通りぬけて入ってくる光のほうがずっと明るいので、うすい反射が目立たないだけです。夜は外が暗いので、反射した自分のすがただけが残ります。',
        },
        {
          q: 'PRISMで右へ進む光が「\\」のハーフミラーに当たると、どうなるでしょう？1回タップすると？',
          a: '光が2本に分かれ、1本は右へ進みつづけ、1本は下へ曲がります。1回タップすると「/」になり、右へ進む光はそのままで、曲がる光だけが上向きに変わります。',
        },
      ],
      differs: [
        '本物のハーフミラーを通った光は、2本とも入ってきた光より暗くなります。ゲームは光の明るさをあつかいません。何回分けても、分かれた光の1本1本が結晶をしっかり灯します。',
        '本物のハーフミラーは分ける割合が製品ごとにちがい、光の当たる角度や光の色によっても少しずつ変わります。板が光を少し吸収することもあります。ゲームのハーフミラーは、どの色の光もいつも同じように、まっすぐ進む光1本と曲がる光1本に分けます。',
        '本物の板には厚みがあるので、裏の面でもう一度弱い反射が起き、ななめに通りぬけた光は少し横にずれます。ゲームでは光がマスのまん中でぴったり2本に分かれます。',
        '本物のハーフミラーはどんな角度にも置けます。ゲームでは鏡と同じく「/」と「\\」の2つの向きしかないので、曲がる光はいつも90度に分かれます。',
        '本物の光を分けてからもう一度1か所に集めると、明るいところと暗いところのしま模様（干渉）ができることがあり、干渉計はこれを利用します。ゲームに干渉はありません。',
      ],
    },

    'zh-Hans': {
      title: '半透镜（分束镜）',
      seoTitle: '半透镜（分束镜）原理：把一束光分成两束的镜子 | PRISM',
      subtitle: 'PRISM 第 2 章“分束”',
      desc: '通过透明板和手电筒的实验、夜晚的窗玻璃、提词器和 LIGO，以及光线解谜游戏 PRISM 第 2 章，了解半透镜（分束镜）把一束光分成两束的原理。',
      definition: '半透镜（分束镜）是一种光学元件，它让射来的光一部分透过、一部分反射，把一束光分成两束。',
      level: '小学高年级 · 初中（拓展内容）',
      minutes: '10 分钟',
      materials: '手电筒、一块透明塑料板（空 CD 盒的盖子或透明垫板）、一张白纸。',
      curriculum: '义务教育课程标准中没有直接讲半透镜的内容，本页属于课外拓展。作为基础的光的反射，对应小学科学“光”的内容（光遇到物体会反射）和初中物理八年级“光现象”中“光的反射”的内容。',
      body: [
        ['h2', '一个小实验'],
        ['p', '没有真正的半透镜也没关系，因为透明塑料板也会反射一点光。房间越暗，看得越清楚。'],
        ['ol', [
          '把手电筒平放在桌上，照向墙壁，找到墙上的<strong>亮点</strong>。',
          '在手电筒和墙之间竖起透明板，让光斜着（大约 45 度）照到板上。看看墙上的亮点还在不在。',
          '把板想象成一扇半开的门。从手电筒这边看，板面朝左转，就把白纸竖在板的左侧；朝右转，就竖在右侧。白纸离板大约一拃远。在白纸上找<strong>第二个亮点</strong>，它比墙上的亮点暗得多。找不到的话，把白纸绕着板慢慢移动寻找。',
          '一点一点地转动板，看看两个亮点中哪一个在移动。亮点跑出白纸时，把白纸跟着移过去。',
        ]],
        ['note', '<strong>安全</strong>：用塑料板，不要用容易碎的玻璃片。不要把手电筒的光或板反射的光照向别人的眼睛。不要使用激光笔。'],

        ['h2', '发生了什么'],
        ['p', '一束光在板上分成了两束。大部分光<strong>透过</strong>板，直直地照到墙上；一小部分在板的表面被<strong>反射</strong>，照到旁边的白纸上。看起来透明的物体，也不会让光全部通过。'],
        ['img', {
          src: '/img/learn/beam-splitter-zh-Hans.svg',
          alt: '图：从左边射来的一束光照到斜放 45 度的半透镜上，分成两束：一部分穿过镜子继续向右传播，一部分被反射向上转。分出的两束光画得比入射光细。',
          w: 640,
          h: 300,
        }],
        ['p', '转动板时，只有白纸上的亮点在动，墙上的亮点几乎不动。因为反射光的方向跟着板的朝向变化，而透过的光仍沿原来的方向前进。'],
        ['p', '玻璃或透明塑料的一个表面，会把接近正对着射来的光反射约 4%。板有前后两个表面，加起来大约 8%；斜着照时还会稍多一些。所以白纸上的亮点很暗。前后两个表面各反射一次，但用手电筒照时，两个亮点几乎重合，看起来只有一个。'],
        ['p', '<strong>夜晚的窗玻璃。</strong>每天晚上都能看到同样的现象。晚上在开着灯的房间里看窗户，会在玻璃里看到自己。白天玻璃也同样在反射，只是从外面照进来的光亮得多，把微弱的反射盖住了。'],

        ['h2', '真正的半透镜'],
        ['p', '名字里有“半透”，但它并不像磨砂玻璃那样模糊。它是一块既能清楚地看到对面、又能像镜子一样照出东西的板。'],
        ['p', '实验室里的半透镜，是在玻璃板上镀一层极薄的金属，或者叠上好几层透明薄膜做成的。调整膜的厚度和材料，就能决定反射光和透过光的比例。最常用的是各占一半（50:50），也有 70:30、90:10 这样偏向一边的。英语叫 beam splitter，意思是把光束（beam）分开（split），所以也叫分束镜。'],
        ['p', '不管怎么分，都不会产生新的光。<strong>透过的光、反射的光，再加上板吸收的少量光，等于射来的光。</strong>所以分出的两束光都比原来的光暗。50:50 的半透镜射出的两束光，各自大约是原来亮度的一半。'],
        ['h3', '用在哪里'],
        ['ul', [
          '<strong>提词器</strong>：让新闻主播看着摄像机也能读稿子的装置。摄像机镜头前斜放着一块玻璃，把下方屏幕上的字反射给主播。摄像机在玻璃后面，用透过玻璃的光拍摄主播。',
          '<strong>单向透视玻璃</strong>：把镀了薄金属的玻璃放在明亮的房间和昏暗的房间之间。在明亮的房间里，自己这边的反射光亮得多，玻璃看起来像镜子；在昏暗的房间里，从对面透过来的光更亮，玻璃看起来像窗户。原理和夜晚的窗玻璃一样。',
          '<strong>汽车抬头显示（HUD）</strong>：把车速等信息投到前挡风玻璃上。玻璃把这些光反射给驾驶员，路面射来的光照样透过。',
          '<strong>干涉仪</strong>：用半透镜把光分成两束，让它们走不同的路再合在一起，两条路的长度哪怕只变一点点也能察觉。2015 年 9 月 14 日首次探测到引力波的 LIGO 就是这样的干涉仪，两条臂各长 4 千米。',
        ]],

        ['h2', '游戏里的样子'],
        ['p', 'A Driven 开发的光线解谜游戏 PRISM 在第 2 章“分束”里第一次出现半透镜。半透镜和镜子一样斜放在一个格子里，点击一下就在“/”和“\\”两种形状之间切换。为了和镜子区分，它画成两条平行线。'],
        ['p', '光照到半透镜上会变成两束：一束沿原方向<strong>继续直行</strong>，另一束像遇到同样形状的镜子一样<strong>转 90 度</strong>。两束光的颜色都和射来的光相同。点击后只有转弯的那束光换到反方向，直行的光不变。这和实验里转动板时墙上的亮点不动是一样的。'],
        ['img', {
          src: '/img/optics/zh-Hans-ch2.webp',
          alt: 'PRISM 第 2 章“分束”原理卡片。点击前，左边光源的绿光在“\\”形半透镜处分成两束，一束向右直行，一束向下转，上方的结晶没有点亮；点击后半透镜变成“/”形，直行的光不变，转弯的光向上照到绿色结晶，结晶点亮。下方是半透镜的说明和游戏规则。',
          w: 680,
          h: 960,
        }],
        ['p', '光束变多了，一个光源就能点亮好几个结晶。光经过一个半透镜变成两束，其中一束再经过一个半透镜就变成三束。第 2 章的 32 关问的都是：“这束光应该在哪里分开，才能照到所有结晶？”有几关还放了墙。墙会吸收照到它的光，光就在那里结束。'],
        ['p', '<a href="/play/">浏览器体验版</a>只到只有镜子的第 1 章。半透镜经常出现在每天更新三关的<a href="/zh-Hans/daily/">每日谜题</a>里，下面可打印的学习单第二关也有。上课时，可以让学生在点击<em>之前</em>先画一画：“光会变成几束？每一束照到哪里？”'],
      ],
      check: [
        {
          q: '有一块半透镜会反射射来光的 30%。不考虑板吸收的光，透过的光是百分之多少？',
          a: '70%。透过的光和反射的光加起来应该等于射来的光，所以 100% - 30% = 70%。实际上板会吸收一点光，所以比这稍少。',
        },
        {
          q: '晚上在开着灯的房间里，能在窗玻璃里看到自己，为什么白天不容易看到？',
          a: '玻璃白天和晚上都同样反射一部分光。白天从外面透过玻璃照进来的光亮得多，微弱的反射就不显眼了。晚上外面很暗，只剩下反射出的自己。',
        },
        {
          q: '在 PRISM 里，向右传播的光遇到“\\”形半透镜会怎样？点击一次之后呢？',
          a: '光分成两束，一束继续向右，一束向下转。点击一次后变成“/”形，向右的光不变，只有转弯的光改为向上。',
        },
      ],
      differs: [
        '真实的半透镜射出的两束光都比射来的光暗。游戏不计算光的亮度，不管分几次，分出的每一束光都能完全点亮结晶。',
        '真实的半透镜分光比例因产品而不同，还会随入射角度和光的颜色略有变化，板也会吸收一点光。游戏里的半透镜对任何颜色的光都一样，总是分成一束直行、一束转弯。',
        '真实的板有厚度，背面还会再产生一次较弱的反射，斜着透过的光也会稍微向旁边平移。游戏里光正好在格子中心分成两束。',
        '真实的半透镜可以按任何角度摆放。游戏里它和镜子一样只有“/”和“\\”两种摆法，所以转弯的光总是转 90 度。',
        '真实中把分开的光再合到一起，可能出现明暗相间的干涉条纹，干涉仪就是利用这一点。游戏里没有干涉。',
      ],
    },
    es: {
      title: 'Espejo semitransparente (divisor de haz)',
      seoTitle: 'Espejo semitransparente o divisor de haz: cómo divide la luz en dos | PRISM',
      subtitle: 'PRISM, capítulo 2 «Split» (dividir)',
      desc: 'Cómo un espejo semitransparente (divisor de haz) divide un haz de luz en dos: un experimento con una lámina transparente y una linterna, la ventana de noche, el teleprónter, LIGO y el capítulo 2 del puzle de luz PRISM.',
      definition: 'Un espejo semitransparente (divisor de haz) es una pieza óptica que deja pasar una parte de la luz que le llega y refleja otra parte, de modo que divide un haz de luz en dos.',
      level: '5.º y 6.º de primaria · ESO (ampliación, fuera del currículo)',
      minutes: '10 minutos',
      materials: 'Una linterna, una lámina de plástico transparente (la tapa de una caja de CD vacía o una lámina rígida transparente) y una hoja de papel blanco.',
      curriculum: 'El currículo de la LOMLOE no trata directamente los espejos semitransparentes: es un tema de ampliación. La base, la reflexión de la luz, se relaciona con el estudio de la luz y sus propiedades en el tercer ciclo de Educación Primaria (5.º y 6.º, Conocimiento del Medio Natural, Social y Cultural) y con la luz y la reflexión en Física y Química de la ESO (2.º y 3.º).',
      body: [
        ['h2', 'Un pequeño experimento'],
        ['p', 'No hace falta un espejo semitransparente de verdad, porque una lámina de plástico transparente también refleja un poco de luz. Cuanto más oscura esté la habitación, mejor se ve.'],
        ['ol', [
          'Deja la linterna tumbada sobre la mesa e ilumina una pared. Localiza el <strong>punto de luz</strong> que aparece en la pared.',
          'Sujeta la lámina transparente de pie entre la linterna y la pared, de modo que la luz llegue a ella inclinada (unos 45°). Comprueba si el punto de la pared sigue ahí.',
          'Imagina que la lámina es una puerta entreabierta. Si la cara que ves desde la linterna está girada hacia la izquierda, coloca de pie la hoja blanca a la izquierda de la lámina; si está girada hacia la derecha, a la derecha. Deja la hoja a un palmo de la lámina. Busca en la hoja un <strong>segundo punto de luz</strong>. Es mucho más débil que el de la pared. Si no lo ves, mueve la hoja despacio alrededor de la lámina hasta encontrarlo.',
          'Gira la lámina muy poco a poco. Fíjate en cuál de los dos puntos de luz se mueve. Si el punto se sale de la hoja, mueve la hoja para seguirlo.',
        ]],
        ['note', '<strong>Seguridad</strong>: usa una lámina de plástico en lugar de un trozo de vidrio, que podría romperse. No apuntes nunca a los ojos de nadie con la luz de la linterna ni con la luz reflejada en la lámina. No uses un puntero láser.'],

        ['h2', '¿Qué ha pasado?'],
        ['p', 'Al llegar a la lámina, un único haz de luz se dividió en dos. La mayor parte <strong>atravesó</strong> la lámina y siguió recta hasta la pared, y una parte se <strong>reflejó</strong> en su superficie y llegó a la hoja de al lado. Ni siquiera un objeto que parece transparente deja pasar toda la luz.'],
        ['img', {
          src: '/img/learn/beam-splitter-es.svg',
          alt: 'Figura: Un haz de luz llega por la izquierda y choca con un espejo semitransparente colocado a 45 grados. Una parte de la luz lo atraviesa en línea recta y sigue hacia la derecha; otra parte se refleja y gira hacia arriba. Los dos haces que salen se dibujan más finos que el haz que llega.',
          w: 640,
          h: 300,
        }],
        ['p', 'Al girar la lámina, solo se mueve el punto de la hoja; el de la pared se queda casi en el mismo sitio. La luz reflejada sigue la orientación de la lámina, pero la luz que la atraviesa continúa en la dirección que traía.'],
        ['p', 'El vidrio y el plástico transparente reflejan, en cada superficie, alrededor del 4 % de la luz que les llega casi de frente. Una lámina tiene una cara delantera y una cara trasera, así que en total es cerca de un 8 %, y algo más si la luz llega inclinada. Por eso el punto de la hoja es tan débil. Hay una reflexión en la cara delantera y otra en la trasera, pero con el punto de una linterna las dos casi coinciden y se ven como una sola.'],
        ['p', '<strong>La ventana de noche.</strong> Puedes ver lo mismo todas las noches. Si de noche miras la ventana desde una habitación con la luz encendida, ves tu reflejo. De día el vidrio refleja igual, pero la luz que entra desde fuera es mucho más intensa y tapa ese reflejo tan débil.'],

        ['h2', 'Espejos semitransparentes de verdad'],
        ['p', 'Aunque se llamen semitransparentes, no son turbios como el papel vegetal. Son láminas a través de las que se ve con claridad y que, a la vez, reflejan como un espejo.'],
        ['p', 'Los espejos semitransparentes de laboratorio se fabrican cubriendo una placa de vidrio con una capa finísima de metal o apilando varias capas transparentes. Ajustando el grosor y el material de esas capas se decide qué proporción de luz se refleja y cuál pasa. Lo más habitual es repartirla a partes iguales (50:50), pero también los hay desiguales a propósito, como 70:30 o 90:10. Como dividen (en inglés, split) un haz de luz (beam), también se llaman divisores de haz, en inglés beam splitter.'],
        ['p', 'Se reparta como se reparta, no aparece luz nueva. <strong>La luz que pasa, la luz reflejada y la poca luz que absorbe la placa suman siempre la luz que llegó.</strong> Por eso los dos haces son más débiles que la luz que llegó. Con un espejo semitransparente 50:50, cada haz tiene más o menos la mitad del brillo inicial.'],
        ['h3', '¿Dónde se usan?'],
        ['ul', [
          '<strong>Teleprónter</strong>: es el aparato que permite a quien presenta las noticias leer el texto mientras mira a la cámara. Un vidrio inclinado delante del objetivo de la cámara refleja hacia el presentador las letras de una pantalla situada debajo. La cámara, detrás del vidrio, graba al presentador con la luz que atraviesa el vidrio.',
          '<strong>Espejos espía (que solo dejan ver desde un lado)</strong>: se coloca un vidrio con una fina capa de metal entre una sala iluminada y otra a oscuras. En la sala iluminada, el reflejo de su propia luz es mucho más intenso, así que el vidrio parece un espejo; en la sala oscura, la luz que llega del otro lado es más intensa, así que parece una ventana. Es el mismo principio que la ventana de noche.',
          '<strong>Pantallas en el parabrisas del coche (head-up display)</strong>: proyectan datos como la velocidad sobre el parabrisas. El vidrio refleja esa luz hacia quien conduce, y la luz que llega de la carretera lo atraviesa sin más.',
          '<strong>Interferómetros</strong>: si divides la luz en dos con un espejo semitransparente, envías cada parte por un camino distinto y luego las vuelves a juntar, puedes detectar un cambio minúsculo en la longitud de cualquiera de los dos caminos. LIGO, que detectó por primera vez ondas gravitacionales el 14 de septiembre de 2015, es un interferómetro de este tipo. Cada uno de sus dos brazos mide 4 km.',
        ]],

        ['h2', 'En el juego'],
        ['p', 'PRISM, el puzle de luz de A Driven, presenta por primera vez los espejos semitransparentes en el capítulo 2, «Split» (dividir). Igual que los espejos, se colocan en diagonal dentro de una casilla de la cuadrícula, y al tocarlos cambian entre la forma «/» y la forma «\\». Se dibujan con dos líneas para distinguirlos de los espejos.'],
        ['p', 'Cuando un rayo llega a un espejo semitransparente, se convierte en dos. Uno <strong>sigue recto</strong> en la dirección que traía, y el otro <strong>gira 90°</strong>, igual que si encontrara un espejo con la misma forma. Los dos tienen el mismo color que el rayo que llegó. Al tocarlo, solo cambia de lado el rayo que gira; el que sigue recto no cambia. Es lo mismo que en el experimento, cuando el punto de la pared no se movía al girar la lámina.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Tarjeta del principio del capítulo 2, «Split» (dividir), de PRISM (en inglés, como aparece en el juego). En el tablero «Before tap» (antes de tocar), un espejo semitransparente en forma de «\\» divide en dos el rayo verde de una fuente de luz situada a la izquierda: un rayo sigue recto hacia la derecha y el otro gira hacia abajo. El cristal de arriba está apagado. En el tablero «After tap» (después de tocar), el espejo semitransparente ha pasado a tener forma de «/». El rayo recto no cambia, y el otro ahora gira hacia arriba y enciende el cristal verde. Debajo hay una breve explicación de los espejos semitransparentes y la regla del juego.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Como aumenta el número de rayos, una sola fuente de luz puede encender varios cristales. Al pasar por un espejo semitransparente la luz se divide en dos ramas, y si una de ellas pasa por otro espejo semitransparente, en tres. Los 32 tableros del capítulo 2 plantean la misma pregunta: «¿dónde hay que dividir esta luz para que llegue a todos los cristales?». Algunos tableros tienen también paredes. Una pared absorbe la luz que le llega, así que el rayo se acaba ahí.'],
        ['p', 'La <a href="/play/">versión de prueba para el navegador</a> llega hasta el capítulo 1, que solo tiene espejos (el juego está en inglés). Los espejos semitransparentes aparecen a menudo en el <a href="/es/daily/">puzle de luz del día</a>, con tres tableros nuevos cada día, y también en el segundo tablero de la ficha imprimible de abajo. En clase, pide al alumnado que dibuje, <em>antes</em> de tocar, en cuántos rayos se dividirá la luz y adónde llegará cada uno.'],
      ],
      check: [
        {
          q: 'Un espejo semitransparente refleja el 30 % de la luz que le llega. Si no tienes en cuenta la luz que absorbe la placa, ¿qué porcentaje de la luz lo atraviesa?',
          a: 'El 70 %. La luz que pasa y la luz reflejada tienen que sumar la luz que llegó, así que 100 % - 30 % = 70 %. En realidad la placa absorbe un poco, así que la cifra real es algo menor.',
        },
        {
          q: 'De noche, en una habitación con la luz encendida, ves tu reflejo en la ventana. ¿Por qué de día casi no se ve?',
          a: 'El vidrio refleja la misma parte de la luz de día y de noche. De día, la luz que entra desde fuera a través del vidrio es mucho más intensa, y el reflejo, tan débil, pasa desapercibido. De noche fuera está oscuro y solo queda tu reflejo.',
        },
        {
          q: 'En PRISM, un rayo que va hacia la derecha se encuentra con un espejo semitransparente en forma de «\\». ¿Qué pasa? ¿Y si lo tocas una vez?',
          a: 'El rayo se divide en dos: uno sigue hacia la derecha y el otro gira hacia abajo. Si lo tocas una vez, pasa a tener forma de «/»: el rayo que va hacia la derecha no cambia y solo el que gira pasa a ir hacia arriba.',
        },
      ],
      differs: [
        'Después de un espejo semitransparente real, los dos haces son más débiles que el que llegó. El juego no tiene en cuenta el brillo de la luz: por muchas veces que dividas un rayo, cada rama enciende un cristal por completo.',
        'En los espejos semitransparentes reales, la proporción en que se reparte la luz cambia de un modelo a otro, y también varía un poco según el ángulo con que llega la luz y su color. Además, la placa absorbe algo de luz. En el juego, el espejo semitransparente divide siempre la luz de cualquier color de la misma forma: un rayo que sigue recto y otro que gira.',
        'Una placa real tiene grosor, así que su cara trasera produce otra reflexión más débil, y la luz que la atraviesa inclinada sale un poco desplazada hacia un lado. En el juego, el rayo se divide exactamente en dos en el centro de la casilla.',
        'En la realidad, un espejo semitransparente se puede colocar con cualquier ángulo. En el juego, igual que los espejos, solo tiene dos posiciones, «/» y «\\», así que el rayo que gira siempre sale a 90°.',
        'Si en la realidad vuelves a juntar en un mismo lugar la luz que has dividido, pueden aparecer franjas claras y oscuras de interferencia, y los interferómetros aprovechan este efecto. En el juego no hay interferencia.',
      ],
    },

    fr: {
      title: 'Le miroir semi-réfléchissant (lame séparatrice)',
      seoTitle: 'Miroir semi-réfléchissant (lame séparatrice) : comment il sépare la lumière en deux | PRISM',
      subtitle: 'PRISM, chapitre 2 « Split » (diviser)',
      desc: 'Comment un miroir semi-réfléchissant (lame séparatrice) sépare un faisceau de lumière en deux : une expérience avec une plaque transparente et une lampe de poche, la vitre la nuit, le prompteur, LIGO et le chapitre 2 du jeu de lumière PRISM.',
      definition: 'Un miroir semi-réfléchissant (lame séparatrice) est un composant optique qui laisse passer une partie de la lumière qu’il reçoit et en réfléchit une autre partie, de sorte qu’un faisceau de lumière est séparé en deux.',
      level: 'CM2, 6e · collège (approfondissement hors programme)',
      minutes: '10 minutes',
      materials: 'Une lampe de poche, une plaque de plastique transparent (le couvercle d’un boîtier de CD vide ou un sous-main transparent) et une feuille de papier blanc.',
      curriculum: 'Les programmes français ne traitent pas directement le miroir semi-réfléchissant : c’est un sujet d’approfondissement. Il s’appuie sur la réflexion de la lumière, en lien avec l’étude de la lumière au cycle 3 (« Sciences et technologie », CM1, CM2, 6e) et au cycle 4 (physique-chimie, thème « Des signaux pour observer et communiquer »), la loi de la réflexion étant étudiée de façon formelle en seconde, dans le thème « Ondes et signaux ».',
      body: [
        ['h2', 'Une petite expérience'],
        ['p', 'Pas besoin d’un vrai miroir semi-réfléchissant : une plaque de plastique transparent réfléchit elle aussi un peu de lumière. Plus la pièce est sombre, mieux on voit.'],
        ['ol', [
          'Posez la lampe de poche couchée sur la table et éclairez un mur. Repérez la <strong>tache lumineuse</strong> sur le mur.',
          'Tenez la plaque transparente debout entre la lampe et le mur, de façon que la lumière l’atteigne en biais (à environ 45°). Regardez si la tache est toujours sur le mur.',
          'Imaginez que la plaque est une porte entrouverte. Si la face que l’on voit depuis la lampe est tournée vers la gauche, placez la feuille blanche debout à gauche de la plaque ; si elle est tournée vers la droite, à droite. Gardez la feuille à environ une main de distance de la plaque. Cherchez sur la feuille une <strong>deuxième tache lumineuse</strong>. Elle est beaucoup plus pâle que celle du mur. Si vous ne la voyez pas, déplacez lentement la feuille autour de la plaque.',
          'Tournez la plaque très peu à la fois. Regardez laquelle des deux taches se déplace. Si une tache sort de la feuille, déplacez la feuille pour la suivre.',
        ]],
        ['note', '<strong>Sécurité</strong> : utilisez une plaque en plastique plutôt qu’un morceau de verre qui pourrait se briser. Ne dirigez jamais la lumière de la lampe, ni la lumière réfléchie par la plaque, vers les yeux de quelqu’un. N’utilisez pas de pointeur laser.'],

        ['h2', 'Que s’est-il passé ?'],
        ['p', 'Un seul faisceau de lumière s’est séparé en deux sur la plaque. La plus grande partie a <strong>traversé</strong> la plaque et a continué tout droit jusqu’au mur ; une petite partie a été <strong>réfléchie</strong> par sa surface et est arrivée sur la feuille à côté. Même un objet qui paraît transparent ne laisse pas passer toute la lumière.'],
        ['img', {
          src: '/img/learn/beam-splitter-fr.svg',
          alt: 'Figure : Un faisceau de lumière arrive par la gauche sur un miroir semi-réfléchissant placé à 45 degrés. Une partie de la lumière le traverse tout droit et continue vers la droite ; une autre partie est réfléchie et part vers le haut. Les deux faisceaux qui sortent sont dessinés plus fins que le faisceau qui arrive.',
          w: 640,
          h: 300,
        }],
        ['p', 'Quand on tourne la plaque, seule la tache sur la feuille bouge ; celle du mur reste presque à la même place. La lumière réfléchie suit l’orientation de la plaque, alors que la lumière qui la traverse garde la direction qu’elle avait.'],
        ['p', 'Le verre et le plastique transparent réfléchissent, sur chaque surface, environ 4 % de la lumière qui arrive presque de face. Une plaque a une face avant et une face arrière, ce qui fait environ 8 % au total, et un peu plus quand la lumière arrive en biais. Voilà pourquoi la tache sur la feuille est pâle. Il y a une réflexion sur la face avant et une sur la face arrière, mais avec la tache d’une lampe de poche, les deux se superposent presque et on n’en voit qu’une.'],
        ['p', '<strong>La vitre la nuit.</strong> On peut observer la même chose tous les soirs. La nuit, dans une pièce éclairée, on voit son reflet dans la fenêtre. Le jour, la vitre réfléchit tout autant, mais la lumière qui vient de dehors est bien plus forte et noie ce reflet pâle.'],

        ['h2', 'Les vrais miroirs semi-réfléchissants'],
        ['p', 'Malgré leur nom, ils ne sont pas troubles comme du papier calque. Ce sont des plaques à travers lesquelles on voit nettement, et qui réfléchissent aussi comme un miroir.'],
        ['p', 'Au laboratoire, on fabrique un miroir semi-réfléchissant en déposant une couche de métal très fine sur une plaque de verre, ou en empilant plusieurs couches transparentes. En choisissant l’épaisseur et le matériau de ces couches, on fixe la part de lumière réfléchie et la part de lumière transmise. Le partage moitié-moitié (50:50) est le plus courant, mais il en existe de volontairement déséquilibrés, comme 70:30 ou 90:10. Comme il sépare un faisceau (en anglais beam) en deux (split), on l’appelle en anglais beam splitter ; en français, on parle aussi de lame séparatrice.'],
        ['p', 'Quelle que soit la façon de partager la lumière, aucune lumière n’est créée. <strong>La lumière transmise, la lumière réfléchie et le peu de lumière absorbée par la plaque font toujours, ensemble, la lumière qui est arrivée.</strong> Les deux faisceaux sont donc chacun moins lumineux que la lumière de départ. Avec un miroir semi-réfléchissant 50:50, chaque faisceau a environ la moitié de l’intensité de départ.'],
        ['h3', 'À quoi sert-il ?'],
        ['ul', [
          '<strong>Le prompteur</strong> : cet appareil permet au présentateur du journal télévisé de lire son texte tout en regardant la caméra. Une vitre inclinée devant l’objectif réfléchit vers le présentateur le texte affiché sur un écran placé en dessous. La caméra, derrière la vitre, filme le présentateur grâce à la lumière qui traverse la vitre.',
          '<strong>Le miroir sans tain</strong> : une vitre recouverte d’une fine couche de métal sépare une pièce éclairée d’une pièce sombre. Dans la pièce éclairée, le reflet de sa propre lumière est bien plus fort : la vitre ressemble à un miroir. Dans la pièce sombre, c’est la lumière venue de l’autre côté qui domine : la vitre ressemble à une fenêtre. C’est le même principe que la vitre la nuit.',
          '<strong>L’affichage tête haute en voiture</strong> : des informations comme la vitesse sont projetées sur le pare-brise. Le verre réfléchit cette lumière vers le conducteur, tandis que la lumière qui vient de la route le traverse.',
          '<strong>L’interféromètre</strong> : si l’on sépare la lumière en deux avec un miroir semi-réfléchissant, qu’on envoie chaque partie sur un chemin différent puis qu’on les réunit, on peut détecter une variation infime de la longueur de l’un des deux chemins. LIGO, qui a détecté pour la première fois des ondes gravitationnelles le 14 septembre 2015, est un interféromètre de ce type. Chacun de ses deux bras mesure 4 km.',
        ]],

        ['h2', 'Dans le jeu'],
        ['p', 'PRISM, le jeu de casse-tête lumineux d’A Driven, introduit le miroir semi-réfléchissant au chapitre 2, « Split » (diviser). Comme un miroir, il est posé en diagonale dans une case de la grille, et chaque touche le fait passer de la forme « / » à la forme « \\ », et inversement. Il est dessiné avec deux traits pour qu’on le distingue d’un miroir.'],
        ['p', 'Quand un faisceau atteint un miroir semi-réfléchissant, il devient deux faisceaux. L’un <strong>continue tout droit</strong> dans sa direction ; l’autre <strong>tourne de 90°</strong>, exactement comme s’il rencontrait un miroir de même forme. Les deux gardent la couleur du faisceau d’arrivée. Quand on touche la pièce, seul le faisceau qui tourne change de côté ; celui qui va tout droit ne change pas. C’est comme dans l’expérience : la tache du mur restait en place quand on tournait la plaque.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Carte du principe du chapitre 2, « Split » (diviser), de PRISM (en anglais, comme dans le jeu). Dans le plateau « Before tap » (avant de toucher), le faisceau vert d’une source de lumière située à gauche est séparé par un miroir semi-réfléchissant en forme de « \\ » : un faisceau continue tout droit vers la droite et l’autre part vers le bas. Le cristal du haut est éteint. Dans le plateau « After tap » (après avoir touché), le miroir semi-réfléchissant a pris la forme « / ». Le faisceau qui va tout droit ne change pas, et l’autre part maintenant vers le haut et allume le cristal vert. En bas, une courte explication des miroirs semi-réfléchissants et la règle du jeu.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Comme les faisceaux se multiplient, une seule source de lumière peut allumer plusieurs cristaux. Après un miroir semi-réfléchissant, la lumière forme deux branches ; si l’une d’elles traverse un autre miroir semi-réfléchissant, il y en a trois. Les 32 niveaux du chapitre 2 posent tous la même question : « Où faut-il séparer cette lumière pour qu’elle atteigne tous les cristaux ? » Quelques niveaux comportent aussi un mur. Un mur absorbe la lumière qui l’atteint : le faisceau s’arrête là.'],
        ['p', 'La <a href="/play/">version d’essai pour navigateur</a> s’arrête au chapitre 1, qui ne comporte que des miroirs (le jeu est en anglais). Les miroirs semi-réfléchissants apparaissent souvent dans le <a href="/fr/daily/">casse-tête lumineux du jour</a>, avec trois nouveaux niveaux chaque jour, ainsi que dans le deuxième niveau de la fiche à imprimer ci-dessous. En classe, demandez aux élèves de dessiner, <em>avant</em> de toucher, en combien de faisceaux la lumière va se séparer et où chacun va arriver.'],
      ],
      check: [
        {
          q: 'Un miroir semi-réfléchissant réfléchit 30 % de la lumière qu’il reçoit. Si l’on néglige la lumière absorbée par la plaque, quel pourcentage de la lumière le traverse ?',
          a: '70 %. La lumière transmise et la lumière réfléchie doivent faire ensemble la lumière qui est arrivée : 100 % - 30 % = 70 %. En réalité, la plaque absorbe un peu de lumière, donc la valeur réelle est légèrement inférieure.',
        },
        {
          q: 'La nuit, dans une pièce éclairée, on voit son reflet dans la vitre. Pourquoi le voit-on mal pendant la journée ?',
          a: 'La vitre réfléchit la même part de lumière le jour et la nuit. Le jour, la lumière qui vient de dehors à travers la vitre est bien plus forte, si bien que le reflet pâle passe inaperçu. La nuit, il fait noir dehors et il ne reste que le reflet.',
        },
        {
          q: 'Dans PRISM, une lumière qui va vers la droite rencontre un miroir semi-réfléchissant en forme de « \\ ». Que se passe-t-il ? Et après l’avoir touché une fois ?',
          a: 'La lumière se sépare en deux : un faisceau continue vers la droite et l’autre part vers le bas. Après une touche, la pièce prend la forme « / » : le faisceau qui va vers la droite ne change pas, et seul celui qui tourne part maintenant vers le haut.',
        },
      ],
      differs: [
        'Après un vrai miroir semi-réfléchissant, les deux faisceaux sont moins lumineux que le faisceau d’arrivée. Le jeu ne tient pas compte de l’intensité de la lumière : on a beau séparer un faisceau plusieurs fois, chaque branche allume complètement un cristal.',
        'Dans un vrai miroir semi-réfléchissant, la proportion du partage varie d’un modèle à l’autre, et change aussi un peu selon l’angle sous lequel arrive la lumière et selon sa couleur. La plaque absorbe aussi un peu de lumière. Dans le jeu, le miroir semi-réfléchissant sépare toujours la lumière de n’importe quelle couleur de la même façon : un faisceau tout droit et un faisceau qui tourne.',
        'Une vraie plaque a une épaisseur : sa face arrière produit une deuxième réflexion, plus faible, et la lumière qui la traverse en biais ressort légèrement décalée sur le côté. Dans le jeu, le faisceau se sépare exactement en deux au centre de la case.',
        'En réalité, on peut placer un miroir semi-réfléchissant sous n’importe quel angle. Dans le jeu, comme le miroir, il n’a que deux positions, « / » et « \\ » : le faisceau qui tourne part donc toujours à 90°.',
        'En réalité, si l’on réunit en un même endroit des lumières que l’on a séparées, des franges d’interférence claires et sombres peuvent apparaître ; les interféromètres s’en servent. Il n’y a pas d’interférences dans le jeu.',
      ],
    },
  },
};
