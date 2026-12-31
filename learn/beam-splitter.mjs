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
 * - 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 「교과 밖 심화」로 쓰고 바탕인 반사만 Kurikulum Merdeka
 *   (IPAS SD fase C, IPA SMP fase D), 독일 Sachunterricht·Sek. I Physik Optik(주마다 다름), 브라질 BNCC Ciências에 이었다. 원리 카드는 영어 카드
 *   (en-ch2, 680×1052), 그림은 -id/-de/-pt-BR.svg. 이름: cermin setengah tembus / halbdurchlässiger Spiegel (Strahlteiler) / espelho semitransparente.
 * - 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 교육과정은 「교과 밖 심화」로 쓰고 반사만 GDPT 2018·Indicazioni nazionali·MEB Fen Bilimleri에 이었다. 원리 카드는 영어 카드(en-ch2), 그림은 -vi/-it/-tr.svg. 이름: gương bán mờ (bộ tách tia) / specchio semiriflettente (divisore di fascio) / yarı geçirgen ayna (ışın bölücü).
 * - 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 교육과정 문단은 교과 밖 심화 주제라는 점과 반사의 바탕만 일반 수준으로 적었고, 카드는 영어 카드(en-ch2), 그림은 -zh-Hant/-th/-ru.svg.
 */
export default {
  slug: 'beam-splitter',
  order: 2,
  chapter: 2,
  date: '2026-11-19',
  updated: '2026-12-03',
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'],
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
          '<strong>간섭계</strong>: 반투명 거울로 빛을 둘로 나눠 서로 다른 길로 보냈다가 다시 합치면(<a href="/learn/interference/">빛의 간섭</a>), 두 길의 길이가 아주 조금만 달라져도 알아챌 수 있습니다. 2015년 9월 14일에 중력파를 처음 검출한 LIGO가 바로 이런 간섭계입니다. 두 팔의 길이가 각각 4km입니다.',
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
          '<strong>Interferometers:</strong> split a beam in two, send the halves along different paths and bring them back together, and <a href="/en/learn/interference/">interference</a> lets you detect a tiny change in the length of either path. LIGO, which made the first detection of gravitational waves on 14 September 2015, is an interferometer of this kind with arms 4 km long.',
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

    id: {
      title: 'Cermin setengah tembus (pemecah berkas)',
      seoTitle: 'Cermin setengah tembus (beam splitter): cara kerja cermin yang membagi cahaya menjadi dua | PRISM',
      subtitle: 'PRISM bab 2 “Split” (membelah)',
      desc: 'Cara cermin setengah tembus (pemecah berkas, beam splitter) membagi satu berkas cahaya menjadi dua: percobaan dengan lembaran bening dan senter, kaca jendela di malam hari, teleprompter, LIGO, dan bab 2 puzzle cahaya PRISM.',
      definition: 'Cermin setengah tembus (pemecah berkas) adalah komponen optik yang meneruskan sebagian cahaya yang datang dan memantulkan sebagian lainnya, sehingga satu berkas cahaya terbagi menjadi dua berkas.',
      level: 'Kelas 5–6 SD · SMP (pengayaan di luar kurikulum)',
      minutes: '10 menit',
      materials: 'Senter, lembaran plastik bening (tutup kotak CD kosong atau alas tulis bening), dan selembar kertas putih.',
      curriculum: 'Kurikulum Merdeka tidak membahas cermin setengah tembus secara langsung; ini adalah topik pengayaan di luar kurikulum. Dasarnya, yaitu pemantulan cahaya, berkaitan dengan materi cahaya dan sifat-sifatnya dalam IPAS SD fase C (kelas 5–6) dan materi cahaya dalam IPA SMP fase D.',
      body: [
        ['h2', 'Percobaan kecil'],
        ['p', 'Kamu tidak memerlukan cermin setengah tembus sungguhan, karena lembaran plastik bening pun memantulkan sedikit cahaya. Makin gelap ruangan, makin jelas hasilnya.'],
        ['ol', [
          'Letakkan senter mendatar di atas meja dan sorotkan ke dinding. Temukan <strong>titik cahaya</strong> yang muncul di dinding.',
          'Pegang lembaran bening berdiri di antara senter dan dinding, sehingga cahaya mengenainya secara miring (sekitar 45°). Lihat apakah titik cahaya di dinding masih ada.',
          'Bayangkan lembaran itu sebagai pintu yang setengah terbuka. Jika sisi yang terlihat dari arah senter menghadap ke kiri, dirikan kertas putih di sebelah kiri lembaran; jika menghadap ke kanan, di sebelah kanan. Letakkan kertas kira-kira sejengkal dari lembaran. Cari <strong>titik cahaya kedua</strong> di kertas. Titik ini jauh lebih redup daripada titik di dinding. Kalau tidak terlihat, geser kertas pelan-pelan di sekitar lembaran sampai ketemu.',
          'Putar lembaran sedikit demi sedikit. Perhatikan titik cahaya mana yang bergerak. Kalau titik cahaya keluar dari kertas, geser kertas mengikutinya.',
        ]],
        ['note', '<strong>Keselamatan</strong>: pakai lembaran plastik, bukan potongan kaca yang bisa pecah. Jangan pernah mengarahkan cahaya senter atau cahaya yang dipantulkan lembaran ke mata orang. Jangan memakai penunjuk laser.'],

        ['h2', 'Apa yang terjadi?'],
        ['p', 'Satu berkas cahaya terbagi menjadi dua di lembaran itu. Sebagian besar cahaya <strong>menembus</strong> lembaran dan terus lurus sampai ke dinding, sedangkan sebagian lagi <strong>dipantulkan</strong> oleh permukaan lembaran ke kertas di sampingnya. Benda yang tampak bening pun tidak meneruskan seluruh cahaya.'],
        ['img', {
          src: '/img/learn/beam-splitter-id.svg',
          alt: 'Gambar: Seberkas cahaya datang dari kiri dan mengenai cermin setengah tembus yang dipasang miring 45 derajat. Sebagian cahaya menembusnya lurus dan terus ke kanan; sebagian lagi dipantulkan dan berbelok ke atas. Kedua berkas yang keluar digambar lebih tipis daripada berkas yang datang.',
          w: 640,
          h: 300,
        }],
        ['p', 'Saat lembaran diputar, hanya titik cahaya di kertas yang bergerak; titik di dinding hampir tetap di tempatnya. Cahaya pantul mengikuti arah lembaran, tetapi cahaya yang menembus terus bergerak ke arah semula.'],
        ['p', 'Kaca dan plastik bening memantulkan sekitar 4% cahaya yang datang hampir tegak lurus pada setiap permukaannya. Lembaran memiliki permukaan depan dan belakang, jadi totalnya sekitar 8%, dan sedikit lebih banyak jika cahaya datang miring. Itulah sebabnya titik cahaya di kertas redup. Pemantulan terjadi sekali di permukaan depan dan sekali di permukaan belakang, tetapi pada titik cahaya senter keduanya hampir bertumpuk sehingga terlihat sebagai satu titik.'],
        ['p', '<strong>Kaca jendela di malam hari.</strong> Hal yang sama bisa kamu lihat setiap malam. Jika pada malam hari kamu melihat jendela dari ruangan yang lampunya menyala, bayanganmu sendiri terlihat. Pada siang hari kaca memantulkan cahaya dengan cara yang sama, tetapi cahaya dari luar jauh lebih terang sehingga pantulan yang redup itu tenggelam.'],

        ['h2', 'Cermin setengah tembus sungguhan'],
        ['p', 'Walaupun disebut setengah tembus, cermin ini tidak buram seperti kertas minyak. Ini adalah lembaran yang memperlihatkan sisi seberangnya dengan jernih, sekaligus memantulkan seperti cermin.'],
        ['p', 'Cermin setengah tembus di laboratorium dibuat dengan melapisi pelat kaca dengan logam yang sangat tipis, atau dengan menumpuk beberapa lapisan tipis yang bening. Dengan mengatur tebal dan bahan lapisan, perbandingan cahaya yang dipantulkan dan yang diteruskan bisa ditentukan. Yang paling banyak dipakai adalah yang membagi sama rata (50:50), tetapi ada juga yang sengaja dibuat berat sebelah, seperti 70:30 atau 90:10. Karena membagi (split) berkas cahaya (beam), dalam bahasa Inggris komponen ini disebut beam splitter atau pemecah berkas.'],
        ['p', 'Bagaimanapun cahaya dibagi, tidak ada cahaya baru yang muncul. <strong>Cahaya yang menembus, cahaya yang dipantulkan, dan sedikit cahaya yang diserap pelat, jika dijumlahkan, sama dengan cahaya yang datang.</strong> Karena itu kedua berkas hasil pembagian lebih redup daripada cahaya yang datang. Cahaya yang keluar dari cermin setengah tembus 50:50 masing-masing kira-kira setengah dari terang semula.'],
        ['h3', 'Dipakai di mana?'],
        ['ul', [
          '<strong>Teleprompter</strong>: alat yang memungkinkan pembawa berita membaca naskah sambil menatap kamera. Kaca yang dipasang miring di depan lensa kamera memantulkan tulisan dari layar di bawahnya ke arah pembawa berita. Kamera di belakang kaca merekam pembawa berita dengan cahaya yang menembus kaca.',
          '<strong>Cermin satu arah (yang hanya tembus pandang dari satu sisi)</strong>: kaca yang dilapisi logam tipis dipasang di antara ruangan yang terang dan ruangan yang gelap. Di ruangan terang, pantulan cahaya dari ruangan itu sendiri jauh lebih terang, sehingga kaca terlihat seperti cermin; di ruangan gelap, cahaya yang datang dari seberang lebih terang, sehingga kaca terlihat seperti jendela. Prinsipnya sama dengan kaca jendela di malam hari.',
          '<strong>Layar di kaca depan mobil (head-up display)</strong>: menampilkan informasi seperti kecepatan pada kaca depan. Kaca memantulkan cahaya itu ke arah pengemudi, sementara cahaya dari jalan tetap menembus kaca.',
          '<strong>Interferometer</strong>: jika cahaya dibagi dua dengan cermin setengah tembus, dikirim melalui jalan yang berbeda, lalu disatukan lagi, perubahan panjang jalan yang sangat kecil pun bisa terdeteksi. LIGO, yang pertama kali mendeteksi gelombang gravitasi pada 14 September 2015, adalah interferometer semacam ini. Panjang masing-masing dari kedua lengannya 4 km.',
        ]],

        ['h2', 'Di dalam game'],
        ['p', 'PRISM, puzzle cahaya buatan A Driven, pertama kali menghadirkan cermin setengah tembus di bab 2, “Split” (membelah). Seperti cermin, cermin setengah tembus diletakkan diagonal di dalam satu kotak petak, dan jika diketuk berganti antara bentuk “/” dan bentuk “\\”. Cermin ini digambar dengan dua garis agar bisa dibedakan dari cermin biasa.'],
        ['p', 'Ketika cahaya mengenai cermin setengah tembus, cahaya menjadi dua. Yang satu <strong>terus lurus</strong> ke arah semula, dan yang lain <strong>berbelok 90°</strong> seperti saat bertemu cermin dengan bentuk yang sama. Warna kedua cahaya sama dengan cahaya yang datang. Jika diketuk, hanya arah cahaya yang berbelok yang berganti ke sisi sebaliknya; cahaya yang lurus tetap sama. Ini sama dengan percobaan tadi, ketika titik cahaya di dinding tetap di tempatnya meskipun lembaran diputar.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Kartu prinsip bab 2 PRISM, “Split” (membelah), dalam bahasa Inggris seperti yang tampil di game. Pada papan “Before tap” (sebelum diketuk), cahaya hijau dari sumber cahaya di kiri terbagi dua oleh cermin setengah tembus berbentuk “\\”: satu terus lurus ke kanan dan satu berbelok ke bawah. Kristal di atas padam. Pada papan “After tap” (setelah diketuk), cermin setengah tembus berubah menjadi bentuk “/”. Cahaya yang lurus tetap sama, dan cahaya yang berbelok kini naik ke atas dan menyalakan kristal hijau. Di bawahnya ada penjelasan singkat tentang cermin setengah tembus dan aturan game.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Karena jumlah berkas cahaya bertambah, satu sumber cahaya bisa menyalakan beberapa kristal. Setelah melewati satu cermin setengah tembus, cahaya menjadi dua cabang, dan jika salah satunya melewati cermin setengah tembus lagi, menjadi tiga cabang. Ke-32 papan di bab 2 mengajukan pertanyaan yang sama: “di mana cahaya ini harus dibagi agar sampai ke semua kristal?”. Beberapa papan juga memiliki dinding. Dinding menyerap cahaya yang mengenainya, sehingga cahaya berhenti di sana.'],
        ['p', '<a href="/play/">Versi coba di browser</a> hanya sampai bab 1, yang berisi cermin saja (game-nya berbahasa Inggris). Cermin setengah tembus sering muncul di <a href="/id/daily/">puzzle cahaya hari ini</a>, yang menghadirkan tiga papan baru setiap hari, dan juga ada di papan kedua lembar kerja cetak di bawah. Di kelas, minta siswa menggambar <em>sebelum</em> mengetuk: “cahaya akan terbagi menjadi berapa cabang, dan masing-masing akan sampai ke mana?”.'],
      ],
      check: [
        {
          q: 'Ada cermin setengah tembus yang memantulkan 30% cahaya yang datang. Jika cahaya yang diserap pelat diabaikan, berapa persen cahaya yang menembus?',
          a: '70%. Cahaya yang menembus dan cahaya yang dipantulkan, jika dijumlahkan, harus sama dengan cahaya yang datang, jadi 100% - 30% = 70%. Dalam kenyataan, pelat menyerap sedikit cahaya, sehingga hasilnya sedikit lebih kecil.',
        },
        {
          q: 'Pada malam hari, di ruangan yang lampunya menyala, bayanganmu terlihat di kaca jendela. Mengapa pada siang hari bayangan itu hampir tidak terlihat?',
          a: 'Kaca memantulkan sebagian cahaya dengan cara yang sama, baik siang maupun malam. Pada siang hari, cahaya dari luar yang menembus kaca jauh lebih terang, sehingga pantulan yang redup tidak mencolok. Pada malam hari di luar gelap, sehingga yang tersisa hanya bayanganmu yang dipantulkan.',
        },
        {
          q: 'Di PRISM, cahaya yang bergerak ke kanan bertemu cermin setengah tembus berbentuk “\\”. Apa yang terjadi? Bagaimana jika diketuk sekali?',
          a: 'Cahaya terbagi dua: satu terus ke kanan dan satu berbelok ke bawah. Jika diketuk sekali, cermin menjadi berbentuk “/”: cahaya yang ke kanan tetap sama, dan hanya cahaya yang berbelok yang berganti arah ke atas.',
        },
      ],
      differs: [
        'Setelah melewati cermin setengah tembus sungguhan, kedua berkas cahaya lebih redup daripada cahaya yang datang. Game tidak memperhitungkan terang cahaya: berapa kali pun cahaya dibagi, setiap cabang tetap menyalakan kristal sepenuhnya.',
        'Pada cermin setengah tembus sungguhan, perbandingan pembagian cahaya berbeda-beda untuk setiap produk, dan juga sedikit berubah menurut sudut datang cahaya dan warnanya. Pelat juga menyerap sedikit cahaya. Cermin setengah tembus di game selalu membagi cahaya warna apa pun dengan cara yang sama: satu cahaya yang lurus dan satu cahaya yang berbelok.',
        'Pelat sungguhan memiliki ketebalan, sehingga permukaan belakangnya menghasilkan satu pantulan lemah lagi, dan cahaya yang menembus secara miring sedikit bergeser ke samping. Di dalam game, cahaya terbagi tepat menjadi dua di tengah kotak.',
        'Dalam kenyataan, cermin setengah tembus bisa diletakkan dengan sudut berapa pun. Di dalam game, seperti cermin, hanya ada dua posisi, “/” dan “\\”, sehingga cahaya yang berbelok selalu terpisah dengan sudut 90°.',
        'Dalam kenyataan, jika cahaya yang sudah dibagi dikumpulkan lagi di satu tempat, bisa muncul pola interferensi berupa pita terang dan gelap, dan interferometer memanfaatkan hal ini. Di dalam game tidak ada interferensi.',
      ],
    },

    de: {
      title: 'Halbdurchlässiger Spiegel (Strahlteiler)',
      seoTitle: 'Halbdurchlässiger Spiegel (Strahlteiler): So teilt er Licht in zwei Strahlen | PRISM',
      subtitle: 'PRISM, Kapitel 2 „Split“ (teilen)',
      desc: 'Wie ein halbdurchlässiger Spiegel (Strahlteiler) ein Lichtbündel in zwei teilt: ein Versuch mit einer durchsichtigen Platte und einer Taschenlampe, das Fenster bei Nacht, der Teleprompter, LIGO und Kapitel 2 des Lichtpuzzles PRISM.',
      definition: 'Ein halbdurchlässiger Spiegel (Strahlteiler) ist ein optisches Bauteil, das einen Teil des ankommenden Lichts durchlässt und einen Teil reflektiert und so ein Lichtbündel in zwei Lichtbündel teilt.',
      level: 'Klasse 5–6 · Sekundarstufe I (Vertiefung über den Lehrplan hinaus)',
      minutes: '10 Minuten',
      materials: 'Eine Taschenlampe, eine durchsichtige Kunststoffplatte (der Deckel einer leeren CD-Hülle oder eine durchsichtige Schreibunterlage) und ein Blatt weißes Papier.',
      curriculum: 'Halbdurchlässige Spiegel kommen in den Lehrplänen nicht direkt vor; es ist ein Vertiefungsthema über den Lehrplan hinaus. Die Grundlage, die Reflexion des Lichts, steht im Zusammenhang mit dem Thema Licht im Sachunterricht der Grundschule und mit der Optik im Physikunterricht der Sekundarstufe I (je nach Bundesland unterschiedlich eingeordnet).',
      body: [
        ['h2', 'Ein kleiner Versuch'],
        ['p', 'Du brauchst keinen echten halbdurchlässigen Spiegel, denn auch eine durchsichtige Kunststoffplatte reflektiert ein wenig Licht. Je dunkler das Zimmer, desto besser siehst du es.'],
        ['ol', [
          'Leg die Taschenlampe flach auf den Tisch und leuchte auf eine Wand. Such den <strong>Lichtfleck</strong> an der Wand.',
          'Halte die durchsichtige Platte aufrecht zwischen Taschenlampe und Wand, sodass das Licht schräg (etwa unter 45°) auf sie trifft. Schau, ob der Fleck an der Wand noch da ist.',
          'Stell dir die Platte als halb offene Tür vor. Ist die Seite, die du von der Taschenlampe aus siehst, nach links gedreht, stell das weiße Blatt links neben die Platte; ist sie nach rechts gedreht, rechts daneben. Stell das Blatt etwa eine Handspanne von der Platte entfernt auf. Such auf dem Blatt einen <strong>zweiten Lichtfleck</strong>. Er ist viel schwächer als der Fleck an der Wand. Wenn du ihn nicht siehst, bewege das Blatt langsam um die Platte herum, bis du ihn findest.',
          'Dreh die Platte nur ganz wenig. Beobachte, welcher der beiden Lichtflecken sich bewegt. Wenn der Fleck vom Blatt wandert, zieh das Blatt hinterher.',
        ]],
        ['note', '<strong>Sicherheit</strong>: Nimm eine Kunststoffplatte statt eines Glasstücks, das zerbrechen könnte. Leuchte niemandem mit der Taschenlampe oder mit dem von der Platte zurückgeworfenen Licht in die Augen. Benutze keinen Laserpointer.'],

        ['h2', 'Was ist passiert?'],
        ['p', 'An der Platte hat sich ein einziges Lichtbündel in zwei geteilt. Der größte Teil ist <strong>durch</strong> die Platte hindurchgegangen und geradeaus bis zur Wand gelaufen, ein Teil wurde an ihrer Oberfläche <strong>reflektiert</strong> und ist auf das Blatt daneben gefallen. Selbst ein Gegenstand, der durchsichtig aussieht, lässt nicht das ganze Licht durch.'],
        ['img', {
          src: '/img/learn/beam-splitter-de.svg',
          alt: 'Abbildung: Ein Lichtstrahl kommt von links und trifft auf einen halbdurchlässigen Spiegel, der im Winkel von 45 Grad steht. Ein Teil des Lichts geht geradeaus hindurch und läuft weiter nach rechts; ein anderer Teil wird reflektiert und biegt nach oben ab. Die beiden austretenden Strahlen sind dünner gezeichnet als der einfallende Strahl.',
          w: 640,
          h: 300,
        }],
        ['p', 'Wenn du die Platte drehst, bewegt sich nur der Fleck auf dem Blatt; der Fleck an der Wand bleibt fast an derselben Stelle. Das reflektierte Licht folgt der Ausrichtung der Platte, das durchgehende Licht läuft dagegen in seiner ursprünglichen Richtung weiter.'],
        ['p', 'Glas und durchsichtiger Kunststoff reflektieren an jeder Oberfläche etwa 4 % des Lichts, das fast senkrecht auftrifft. Eine Platte hat eine Vorder- und eine Rückseite, zusammen sind es also etwa 8 %, und etwas mehr, wenn das Licht schräg einfällt. Deshalb ist der Fleck auf dem Blatt so schwach. Es gibt eine Reflexion an der Vorderseite und eine an der Rückseite, aber beim Lichtfleck einer Taschenlampe fallen beide fast zusammen und wirken wie einer.'],
        ['p', '<strong>Das Fenster bei Nacht.</strong> Dasselbe kannst du jeden Abend sehen. Schaust du nachts aus einem beleuchteten Zimmer auf das Fenster, siehst du dein Spiegelbild. Tagsüber reflektiert das Glas genauso, aber das Licht von draußen ist viel heller und überdeckt die schwache Spiegelung.'],

        ['h2', 'Echte halbdurchlässige Spiegel'],
        ['p', 'Obwohl sie „halbdurchlässig“ heißen, sind sie nicht trüb wie Butterbrotpapier. Es sind Platten, durch die man klar hindurchsieht und die gleichzeitig wie ein Spiegel reflektieren.'],
        ['p', 'Halbdurchlässige Spiegel für das Labor werden hergestellt, indem man eine Glasplatte mit einer hauchdünnen Metallschicht überzieht oder mehrere durchsichtige Schichten übereinander aufbringt. Über Dicke und Material dieser Schichten legt man fest, wie viel Licht reflektiert wird und wie viel hindurchgeht. Am verbreitetsten ist die Teilung zu gleichen Teilen (50:50), es gibt aber auch absichtlich ungleiche wie 70:30 oder 90:10. Weil sie ein Lichtbündel (beam) teilen (split), heißen sie auf Englisch beam splitter, auf Deutsch Strahlteiler.'],
        ['p', 'Wie auch immer geteilt wird: Es entsteht kein neues Licht. <strong>Durchgelassenes Licht, reflektiertes Licht und das bisschen Licht, das die Platte schluckt, ergeben zusammen immer das ankommende Licht.</strong> Deshalb sind beide Teilbündel schwächer als das ankommende Licht. Bei einem 50:50-Strahlteiler hat jedes Bündel etwa die Hälfte der ursprünglichen Helligkeit.'],
        ['h3', 'Wo werden sie verwendet?'],
        ['ul', [
          '<strong>Teleprompter</strong>: ein Gerät, mit dem Nachrichtensprecherinnen und -sprecher den Text ablesen können, während sie in die Kamera schauen. Eine schräg vor das Kameraobjektiv gestellte Glasscheibe spiegelt die Schrift eines darunterliegenden Bildschirms zur sprechenden Person. Die Kamera hinter der Scheibe filmt die Person mit dem Licht, das durch das Glas hindurchgeht.',
          '<strong>Einwegspiegel (Spionspiegel, nur von einer Seite durchsichtig)</strong>: Eine Glasscheibe mit dünner Metallschicht sitzt zwischen einem hellen und einem dunklen Raum. Im hellen Raum ist die Spiegelung des eigenen Lichts viel heller, deshalb wirkt die Scheibe wie ein Spiegel; im dunklen Raum ist das Licht von der anderen Seite heller, deshalb wirkt sie wie ein Fenster. Es ist dasselbe Prinzip wie beim Fenster bei Nacht.',
          '<strong>Anzeigen in der Windschutzscheibe (Head-up-Display)</strong>: Sie spiegeln Angaben wie die Geschwindigkeit in die Windschutzscheibe. Das Glas reflektiert dieses Licht zur Person am Steuer, und das Licht von der Straße geht einfach hindurch.',
          '<strong>Interferometer</strong>: Teilt man Licht mit einem halbdurchlässigen Spiegel in zwei, schickt beide Teile auf verschiedene Wege und führt sie dann wieder zusammen, kann man selbst winzige Längenänderungen eines der beiden Wege bemerken. LIGO, das am 14. September 2015 zum ersten Mal Gravitationswellen nachgewiesen hat, ist ein solches Interferometer. Jeder seiner beiden Arme ist 4 km lang.',
        ]],

        ['h2', 'Im Spiel'],
        ['p', 'PRISM, das Lichtpuzzle von A Driven, führt halbdurchlässige Spiegel in Kapitel 2, „Split“ (teilen), ein. Wie Spiegel stehen sie diagonal in einem Feld des Rasters und wechseln beim Antippen zwischen der Form „/“ und der Form „\\“. Sie werden mit zwei Linien gezeichnet, damit man sie von Spiegeln unterscheiden kann.'],
        ['p', 'Trifft ein Strahl auf einen halbdurchlässigen Spiegel, werden daraus zwei. Einer läuft <strong>geradeaus weiter</strong> in seiner bisherigen Richtung, der andere wird <strong>um 90° abgelenkt</strong>, so als träfe er auf einen Spiegel derselben Form. Beide haben dieselbe Farbe wie der ankommende Strahl. Beim Antippen wechselt nur der abgelenkte Strahl die Seite; der geradeaus laufende bleibt, wie er ist. Das ist wie im Versuch, als der Fleck an der Wand stehen blieb, während du die Platte gedreht hast.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Prinzipkarte zu Kapitel 2, „Split“ (teilen), von PRISM (auf Englisch, wie im Spiel). Auf dem Spielfeld „Before tap“ (vor dem Tippen) teilt ein halbdurchlässiger Spiegel in Form von „\\“ den grünen Strahl einer Lichtquelle links in zwei: Ein Strahl läuft geradeaus nach rechts, der andere wird nach unten abgelenkt. Der Kristall oben ist aus. Auf dem Spielfeld „After tap“ (nach dem Tippen) hat der halbdurchlässige Spiegel die Form „/“. Der gerade Strahl bleibt gleich, und der abgelenkte läuft jetzt nach oben und bringt den grünen Kristall zum Leuchten. Darunter stehen eine kurze Erklärung des halbdurchlässigen Spiegels und die Spielregel.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Weil die Zahl der Strahlen wächst, kann eine einzige Lichtquelle mehrere Kristalle zum Leuchten bringen. Nach einem halbdurchlässigen Spiegel teilt sich das Licht in zwei Zweige, und läuft einer davon durch einen weiteren halbdurchlässigen Spiegel, in drei. Die 32 Spielfelder von Kapitel 2 stellen alle dieselbe Frage: „Wo muss ich dieses Licht teilen, damit es alle Kristalle erreicht?“ Auf einigen Spielfeldern gibt es auch Wände. Eine Wand schluckt das Licht, das auf sie trifft, der Strahl endet also dort.'],
        ['p', 'Die <a href="/play/">Probeversion im Browser</a> reicht bis Kapitel 1, in dem es nur Spiegel gibt (das Spiel ist auf Englisch). Halbdurchlässige Spiegel kommen oft im <a href="/de/daily/">Lichtpuzzle des Tages</a> vor, das jeden Tag drei neue Spielfelder bringt, und auch im zweiten Spielfeld des Arbeitsblatts zum Ausdrucken unten. Lass im Unterricht die Schülerinnen und Schüler <em>vor</em> dem Tippen zeichnen, in wie viele Strahlen sich das Licht teilt und wo jeder ankommt.'],
      ],
      check: [
        {
          q: 'Ein halbdurchlässiger Spiegel reflektiert 30 % des ankommenden Lichts. Wie viel Prozent gehen hindurch, wenn man das Licht, das die Platte schluckt, nicht berücksichtigt?',
          a: '70 %. Durchgelassenes und reflektiertes Licht müssen zusammen das ankommende Licht ergeben, also 100 % - 30 % = 70 %. In Wirklichkeit schluckt die Platte ein wenig, deshalb ist es etwas weniger.',
        },
        {
          q: 'Nachts siehst du in einem beleuchteten Zimmer dein Spiegelbild im Fenster. Warum sieht man es tagsüber kaum?',
          a: 'Das Glas reflektiert tagsüber und nachts denselben Anteil des Lichts. Tagsüber ist das Licht, das von draußen durch das Glas hereinkommt, viel heller, sodass die schwache Spiegelung nicht auffällt. Nachts ist es draußen dunkel, und nur dein Spiegelbild bleibt übrig.',
        },
        {
          q: 'In PRISM trifft ein Strahl, der nach rechts läuft, auf einen halbdurchlässigen Spiegel in Form von „\\“. Was passiert? Und wenn du ihn einmal antippst?',
          a: 'Der Strahl teilt sich in zwei: Einer läuft weiter nach rechts, der andere wird nach unten abgelenkt. Nach einmal Tippen hat er die Form „/“: Der Strahl nach rechts bleibt gleich, nur der abgelenkte läuft jetzt nach oben.',
        },
      ],
      differs: [
        'Hinter einem echten halbdurchlässigen Spiegel sind beide Bündel schwächer als das ankommende Licht. Das Spiel berücksichtigt die Helligkeit des Lichts nicht: Wie oft du einen Strahl auch teilst, jeder Zweig bringt einen Kristall voll zum Leuchten.',
        'Bei echten halbdurchlässigen Spiegeln ist das Teilungsverhältnis von Produkt zu Produkt verschieden und hängt auch ein wenig vom Einfallswinkel und von der Farbe des Lichts ab. Außerdem schluckt die Platte etwas Licht. Im Spiel teilt der halbdurchlässige Spiegel Licht jeder Farbe immer gleich: in einen Strahl, der geradeaus läuft, und einen, der abgelenkt wird.',
        'Eine echte Platte hat eine Dicke, deshalb entsteht an ihrer Rückseite noch eine schwächere Reflexion, und Licht, das schräg hindurchgeht, wird ein wenig zur Seite versetzt. Im Spiel teilt sich der Strahl genau in der Mitte des Feldes in zwei.',
        'In Wirklichkeit kann man einen halbdurchlässigen Spiegel unter jedem beliebigen Winkel aufstellen. Im Spiel hat er wie ein Spiegel nur zwei Stellungen, „/“ und „\\“, deshalb zweigt der abgelenkte Strahl immer unter 90° ab.',
        'Führt man in Wirklichkeit geteiltes Licht an einer Stelle wieder zusammen, können helle und dunkle Interferenzstreifen entstehen, und Interferometer nutzen genau das. Im Spiel gibt es keine Interferenz.',
      ],
    },

    'pt-BR': {
      title: 'Espelho semitransparente (divisor de feixe)',
      seoTitle: 'Espelho semitransparente (divisor de feixe): como ele divide a luz em duas | PRISM',
      subtitle: 'PRISM, capítulo 2 “Split” (dividir)',
      desc: 'Como um espelho semitransparente (divisor de feixe) divide um feixe de luz em dois: um experimento com uma placa transparente e uma lanterna, a janela à noite, o teleprompter, o LIGO e o capítulo 2 do quebra-cabeça de luz PRISM.',
      definition: 'Um espelho semitransparente (divisor de feixe) é uma peça óptica que deixa passar uma parte da luz que chega e reflete outra parte, dividindo assim um feixe de luz em dois.',
      level: '5º e 6º ano · anos finais do Ensino Fundamental (aprofundamento, fora do currículo)',
      minutes: '10 minutos',
      materials: 'Uma lanterna, uma placa de plástico transparente (a tampa de uma caixinha de CD vazia ou uma prancheta transparente) e uma folha de papel branco.',
      curriculum: 'A BNCC não trata diretamente dos espelhos semitransparentes: é um tema de aprofundamento, fora do currículo. A base, a reflexão da luz, relaciona-se com o estudo da luz em Ciências nos anos iniciais e nos anos finais do Ensino Fundamental.',
      body: [
        ['h2', 'Um pequeno experimento'],
        ['p', 'Não é preciso ter um espelho semitransparente de verdade, porque uma placa de plástico transparente também reflete um pouco de luz. Quanto mais escuro o cômodo, melhor dá para ver.'],
        ['ol', [
          'Deite a lanterna sobre a mesa e ilumine uma parede. Encontre o <strong>ponto de luz</strong> que aparece na parede.',
          'Segure a placa transparente em pé entre a lanterna e a parede, de modo que a luz chegue a ela inclinada (uns 45°). Veja se o ponto na parede continua lá.',
          'Imagine que a placa é uma porta entreaberta. Se a face que você vê do lado da lanterna está virada para a esquerda, coloque a folha branca em pé à esquerda da placa; se está virada para a direita, à direita. Deixe a folha a um palmo da placa. Procure na folha um <strong>segundo ponto de luz</strong>. Ele é muito mais fraco que o da parede. Se não o encontrar, mova a folha devagar em volta da placa até achá-lo.',
          'Gire a placa bem pouquinho. Observe qual dos dois pontos de luz se move. Se o ponto sair da folha, mova a folha para acompanhá-lo.',
        ]],
        ['note', '<strong>Segurança</strong>: use uma placa de plástico em vez de um pedaço de vidro, que pode quebrar. Nunca aponte a luz da lanterna nem a luz refletida pela placa para os olhos de alguém. Não use apontador laser.'],

        ['h2', 'O que aconteceu?'],
        ['p', 'Ao chegar à placa, um único feixe de luz se dividiu em dois. A maior parte <strong>atravessou</strong> a placa e seguiu reta até a parede, e uma parte foi <strong>refletida</strong> pela superfície dela e chegou à folha ao lado. Nem um objeto que parece transparente deixa passar toda a luz.'],
        ['img', {
          src: '/img/learn/beam-splitter-pt-BR.svg',
          alt: 'Figura: Um feixe de luz chega pela esquerda e atinge um espelho semitransparente colocado a 45 graus. Uma parte da luz o atravessa em linha reta e segue para a direita; outra parte é refletida e vira para cima. Os dois feixes que saem estão desenhados mais finos que o feixe que chega.',
          w: 640,
          h: 300,
        }],
        ['p', 'Ao girar a placa, só o ponto da folha se move; o da parede fica quase no mesmo lugar. A luz refletida acompanha a posição da placa, mas a luz que a atravessa continua na direção em que vinha.'],
        ['p', 'O vidro e o plástico transparente refletem, em cada superfície, cerca de 4% da luz que chega quase de frente. Uma placa tem uma face da frente e uma face de trás, então no total são cerca de 8%, e um pouco mais se a luz chega inclinada. É por isso que o ponto na folha é tão fraco. Há uma reflexão na face da frente e outra na de trás, mas no ponto de uma lanterna as duas quase coincidem e parecem uma só.'],
        ['p', '<strong>A janela à noite.</strong> Você pode ver a mesma coisa todas as noites. Se à noite você olha para a janela de um cômodo com a luz acesa, vê o seu reflexo. De dia o vidro reflete do mesmo jeito, mas a luz que vem de fora é muito mais forte e encobre esse reflexo fraquinho.'],

        ['h2', 'Espelhos semitransparentes de verdade'],
        ['p', 'Apesar do nome semitransparente, eles não são embaçados como papel vegetal. São placas através das quais se vê com nitidez e que, ao mesmo tempo, refletem como um espelho.'],
        ['p', 'Os espelhos semitransparentes de laboratório são feitos cobrindo uma placa de vidro com uma camada finíssima de metal ou empilhando várias camadas transparentes. Ajustando a espessura e o material dessas camadas, define-se a proporção de luz refletida e de luz que passa. O mais comum é dividir meio a meio (50:50), mas também existem divisões desiguais de propósito, como 70:30 ou 90:10. Como dividem (em inglês, split) um feixe de luz (beam), são chamados em inglês de beam splitter, ou divisor de feixe.'],
        ['p', 'Seja qual for a divisão, não surge luz nova. <strong>A luz que passa, a luz refletida e a pouca luz que a placa absorve somam sempre a luz que chegou.</strong> Por isso os dois feixes são mais fracos que a luz que chegou. Com um espelho semitransparente 50:50, cada feixe tem mais ou menos metade do brilho inicial.'],
        ['h3', 'Onde eles são usados?'],
        ['ul', [
          '<strong>Teleprompter</strong>: é o aparelho que permite a quem apresenta o jornal ler o texto enquanto olha para a câmera. Um vidro inclinado na frente da lente da câmera reflete para o apresentador as letras de uma tela que fica embaixo. A câmera, atrás do vidro, filma o apresentador com a luz que atravessa o vidro.',
          '<strong>Espelho espião (que só deixa ver de um lado)</strong>: um vidro com uma fina camada de metal é colocado entre uma sala iluminada e uma sala escura. Na sala iluminada, o reflexo da própria luz é muito mais forte, então o vidro parece um espelho; na sala escura, a luz que vem do outro lado é mais forte, então ele parece uma janela. É o mesmo princípio da janela à noite.',
          '<strong>Telas no para-brisa do carro (head-up display)</strong>: projetam informações como a velocidade no para-brisa. O vidro reflete essa luz para quem dirige, e a luz que vem da estrada simplesmente o atravessa.',
          '<strong>Interferômetros</strong>: se você divide a luz em duas com um espelho semitransparente, manda cada parte por um caminho diferente e depois as junta de novo, consegue perceber uma mudança minúscula no comprimento de qualquer um dos caminhos. O LIGO, que detectou ondas gravitacionais pela primeira vez em 14 de setembro de 2015, é um interferômetro desse tipo. Cada um dos seus dois braços mede 4 km.',
        ]],

        ['h2', 'No jogo'],
        ['p', 'PRISM, o quebra-cabeça de luz da A Driven, apresenta os espelhos semitransparentes pela primeira vez no capítulo 2, “Split” (dividir). Assim como os espelhos, eles ficam na diagonal dentro de uma casa da grade e, quando você toca neles, alternam entre a forma “/” e a forma “\\”. São desenhados com duas linhas para que dê para diferenciá-los dos espelhos.'],
        ['p', 'Quando um raio chega a um espelho semitransparente, vira dois. Um <strong>segue reto</strong> na direção em que vinha, e o outro <strong>gira 90°</strong>, como se encontrasse um espelho com a mesma forma. Os dois têm a mesma cor do raio que chegou. Quando você toca nele, só o raio que gira troca de lado; o que segue reto não muda. É igual ao experimento, quando o ponto na parede ficou parado mesmo com a placa girando.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Cartão do princípio do capítulo 2, “Split” (dividir), de PRISM (em inglês, como aparece no jogo). No tabuleiro “Before tap” (antes de tocar), um espelho semitransparente em forma de “\\” divide em dois o raio verde de uma fonte de luz à esquerda: um raio segue reto para a direita e o outro gira para baixo. O cristal de cima está apagado. No tabuleiro “After tap” (depois de tocar), o espelho semitransparente passou a ter a forma “/”. O raio reto não muda, e o outro agora gira para cima e acende o cristal verde. Embaixo há uma breve explicação dos espelhos semitransparentes e a regra do jogo.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Como o número de raios aumenta, uma única fonte de luz pode acender vários cristais. Ao passar por um espelho semitransparente a luz se divide em dois ramos, e se um deles passa por outro espelho semitransparente, em três. Os 32 tabuleiros do capítulo 2 fazem a mesma pergunta: “onde é preciso dividir esta luz para que ela chegue a todos os cristais?”. Alguns tabuleiros também têm paredes. Uma parede absorve a luz que chega até ela, então o raio termina ali.'],
        ['p', 'A <a href="/play/">versão de teste para o navegador</a> vai até o capítulo 1, que só tem espelhos (o jogo está em inglês). Os espelhos semitransparentes aparecem com frequência no <a href="/pt-BR/daily/">quebra-cabeça de luz do dia</a>, com três tabuleiros novos todos os dias, e também no segundo tabuleiro da folha de atividades para imprimir, logo abaixo. Na aula, peça aos alunos que desenhem, <em>antes</em> de tocar, em quantos raios a luz vai se dividir e aonde cada um vai chegar.'],
      ],
      check: [
        {
          q: 'Um espelho semitransparente reflete 30% da luz que chega. Se você não levar em conta a luz que a placa absorve, que porcentagem da luz o atravessa?',
          a: '70%. A luz que passa e a luz refletida têm de somar a luz que chegou, então 100% - 30% = 70%. Na realidade a placa absorve um pouco, então o valor real é um pouco menor.',
        },
        {
          q: 'À noite, em um cômodo com a luz acesa, você vê o seu reflexo na janela. Por que de dia ele quase não aparece?',
          a: 'O vidro reflete a mesma parte da luz de dia e à noite. De dia, a luz que entra de fora através do vidro é muito mais forte, e o reflexo, tão fraco, passa despercebido. À noite está escuro lá fora e só sobra o seu reflexo.',
        },
        {
          q: 'No PRISM, um raio que vai para a direita encontra um espelho semitransparente em forma de “\\”. O que acontece? E se você tocar nele uma vez?',
          a: 'O raio se divide em dois: um continua para a direita e o outro gira para baixo. Se você tocar uma vez, ele passa a ter a forma “/”: o raio que vai para a direita não muda, e só o que gira passa a ir para cima.',
        },
      ],
      differs: [
        'Depois de um espelho semitransparente de verdade, os dois feixes são mais fracos que o que chegou. O jogo não leva em conta o brilho da luz: por mais vezes que você divida um raio, cada ramo acende um cristal por completo.',
        'Nos espelhos semitransparentes de verdade, a proporção em que a luz é dividida muda de um modelo para outro e também varia um pouco conforme o ângulo com que a luz chega e a cor dela. Além disso, a placa absorve um pouco de luz. No jogo, o espelho semitransparente divide sempre a luz de qualquer cor do mesmo jeito: um raio que segue reto e outro que gira.',
        'Uma placa de verdade tem espessura, então a face de trás produz mais uma reflexão, mais fraca, e a luz que a atravessa inclinada sai um pouco deslocada para o lado. No jogo, o raio se divide exatamente em dois no centro da casa.',
        'Na realidade, um espelho semitransparente pode ser colocado em qualquer ângulo. No jogo, assim como os espelhos, ele só tem duas posições, “/” e “\\”, então o raio que gira sempre sai a 90°.',
        'Se na realidade você junta de novo em um mesmo lugar a luz que dividiu, podem aparecer franjas claras e escuras de interferência, e os interferômetros aproveitam esse efeito. No jogo não há interferência.',
      ],
    },

    vi: {
      title: 'Gương bán mờ (bộ tách tia)',
      seoTitle: 'Gương bán mờ (bộ tách tia): chiếc gương chia ánh sáng làm đôi | PRISM',
      subtitle: 'PRISM chương 2 “Split” (chia tách)',
      desc: 'Cách một gương bán mờ (bộ tách tia) chia một chùm sáng thành hai: thí nghiệm với một tấm trong suốt và đèn pin, ô cửa sổ ban đêm, máy nhắc chữ (teleprompter), LIGO và chương 2 của trò chơi giải đố ánh sáng PRISM.',
      definition: 'Gương bán mờ (bộ tách tia) là một linh kiện quang học cho một phần ánh sáng tới đi qua và phản xạ một phần khác, nhờ vậy chia một chùm sáng thành hai.',
      level: 'Lớp 5–6 · THCS (nội dung mở rộng, ngoài chương trình)',
      minutes: '10 phút',
      materials: 'Một chiếc đèn pin, một tấm nhựa trong suốt (nắp hộp đựng đĩa CD trống hoặc một tấm bìa kẹp hồ sơ trong suốt) và một tờ giấy trắng.',
      curriculum: 'Chương trình giáo dục phổ thông 2018 không đề cập trực tiếp đến gương bán mờ: đây là chủ đề mở rộng, ngoài chương trình. Nền tảng của nó, sự phản xạ ánh sáng, liên quan đến phần ánh sáng trong môn Khoa học ở tiểu học và môn Khoa học tự nhiên ở THCS.',
      body: [
        ['h2', 'Một thí nghiệm nhỏ'],
        ['p', 'Bạn không cần có gương bán mờ thật, vì một tấm nhựa trong suốt cũng phản xạ một ít ánh sáng. Phòng càng tối thì càng dễ nhìn.'],
        ['ol', [
          'Đặt đèn pin nằm trên bàn và chiếu vào tường. Tìm <strong>vệt sáng</strong> hiện trên tường.',
          'Cầm tấm trong suốt đứng thẳng giữa đèn pin và bức tường sao cho ánh sáng tới nó theo hướng xiên (khoảng 45°). Xem vệt sáng trên tường còn đó không.',
          'Hãy tưởng tượng tấm này là một cánh cửa khép hờ. Nếu mặt bạn nhìn thấy ở phía đèn pin quay sang trái thì đặt tờ giấy trắng đứng ở bên trái tấm; nếu quay sang phải thì đặt ở bên phải. Để tờ giấy cách tấm chừng một gang tay. Tìm trên tờ giấy một <strong>vệt sáng thứ hai</strong>. Nó yếu hơn vệt trên tường rất nhiều. Nếu chưa thấy, hãy từ từ dịch tờ giấy quanh tấm cho đến khi tìm được.',
          'Xoay tấm đi thật nhẹ. Quan sát xem vệt sáng nào trong hai vệt dịch chuyển. Nếu vệt sáng ra khỏi tờ giấy, hãy dịch tờ giấy theo nó.',
        ]],
        ['note', '<strong>An toàn</strong>: hãy dùng tấm nhựa thay vì một mảnh kính vì kính có thể vỡ. Không bao giờ rọi ánh đèn pin hoặc ánh sáng phản xạ từ tấm vào mắt người khác. Không dùng bút laser.'],

        ['h2', 'Chuyện gì đã xảy ra?'],
        ['p', 'Khi tới tấm trong suốt, một chùm sáng duy nhất đã chia làm hai. Phần lớn ánh sáng <strong>đi xuyên qua</strong> tấm và tiếp tục thẳng tới bức tường, còn một phần bị bề mặt tấm <strong>phản xạ</strong> và tới tờ giấy bên cạnh. Ngay cả một vật trông trong suốt cũng không cho toàn bộ ánh sáng đi qua.'],
        ['img', {
          src: '/img/learn/beam-splitter-vi.svg',
          alt: 'Hình vẽ: Một chùm sáng đi tới từ bên trái và gặp một gương bán mờ đặt nghiêng 45 độ. Một phần ánh sáng đi xuyên qua theo đường thẳng sang phải; phần còn lại bị phản xạ và rẽ lên trên. Hai chùm đi ra được vẽ mảnh hơn chùm đi tới.',
          w: 640,
          h: 300,
        }],
        ['p', 'Khi xoay tấm, chỉ vệt sáng trên tờ giấy dịch chuyển; vệt trên tường gần như đứng yên. Ánh sáng phản xạ đi theo vị trí của tấm, còn ánh sáng đi xuyên qua vẫn tiếp tục theo hướng nó đã đi.'],
        ['p', 'Kính và nhựa trong suốt phản xạ khoảng 4% ánh sáng tới gần như vuông góc ở mỗi bề mặt. Một tấm có mặt trước và mặt sau, nên tổng cộng khoảng 8%, và nhiều hơn một chút nếu ánh sáng tới xiên. Vì thế vệt sáng trên tờ giấy rất yếu. Có một sự phản xạ ở mặt trước và một ở mặt sau, nhưng với vệt sáng của đèn pin thì hai vệt gần như trùng nhau và trông như một.'],
        ['p', '<strong>Ô cửa sổ ban đêm.</strong> Đêm nào bạn cũng có thể thấy điều tương tự. Nếu ban đêm bạn nhìn vào cửa sổ của một căn phòng đang bật đèn, bạn thấy hình phản chiếu của chính mình. Ban ngày kính phản xạ y như vậy, nhưng ánh sáng từ bên ngoài mạnh hơn nhiều và che lấp hình phản chiếu mờ nhạt đó.'],

        ['h2', 'Gương bán mờ thật'],
        ['p', 'Dù tên là bán mờ, chúng không đục như giấy can. Đó là những tấm mà ta nhìn xuyên qua rất rõ và đồng thời phản xạ như một tấm gương.'],
        ['p', 'Gương bán mờ trong phòng thí nghiệm được làm bằng cách phủ lên một tấm kính một lớp kim loại cực mỏng, hoặc xếp chồng nhiều lớp trong suốt. Bằng cách điều chỉnh độ dày và vật liệu của các lớp này, người ta xác định tỉ lệ ánh sáng bị phản xạ và ánh sáng đi qua. Phổ biến nhất là chia đôi (50:50), nhưng cũng có những loại cố ý chia không đều, như 70:30 hoặc 90:10. Vì chúng chia (tiếng Anh: split) một chùm sáng (beam), nên trong tiếng Anh chúng được gọi là beam splitter, tức bộ tách tia.'],
        ['p', 'Dù chia theo tỉ lệ nào, cũng không sinh ra ánh sáng mới. <strong>Ánh sáng đi qua, ánh sáng phản xạ và phần ánh sáng ít ỏi mà tấm hấp thụ luôn cộng lại bằng ánh sáng đã tới.</strong> Vì vậy cả hai chùm đều yếu hơn ánh sáng đã tới. Với gương bán mờ 50:50, mỗi chùm có độ sáng khoảng một nửa ban đầu.'],
        ['h3', 'Chúng được dùng ở đâu?'],
        ['ul', [
          '<strong>Máy nhắc chữ (teleprompter)</strong>: là thiết bị giúp người dẫn bản tin vừa nhìn vào máy quay vừa đọc được văn bản. Một tấm kính đặt nghiêng trước ống kính máy quay phản xạ các chữ từ một màn hình đặt bên dưới tới người dẫn. Máy quay, nằm sau tấm kính, quay người dẫn bằng ánh sáng đi xuyên qua kính.',
          '<strong>Gương một chiều (chỉ nhìn được từ một phía)</strong>: một tấm kính có lớp kim loại mỏng được đặt giữa một căn phòng sáng và một căn phòng tối. Ở phòng sáng, ánh sáng phản xạ của chính căn phòng mạnh hơn nhiều, nên tấm kính trông như gương; ở phòng tối, ánh sáng từ phía bên kia mạnh hơn, nên nó trông như cửa sổ. Nguyên lý cũng giống ô cửa sổ ban đêm.',
          '<strong>Màn hiển thị trên kính chắn gió ô tô (head-up display)</strong>: chiếu thông tin như tốc độ lên kính chắn gió. Tấm kính phản xạ ánh sáng đó tới người lái, còn ánh sáng từ con đường thì đơn giản đi xuyên qua nó.',
          '<strong>Giao thoa kế</strong>: nếu bạn chia ánh sáng làm hai bằng một gương bán mờ, cho mỗi phần đi theo một đường khác nhau rồi nhập chúng lại, bạn có thể nhận ra một thay đổi cực nhỏ về chiều dài của một trong hai đường. LIGO, thiết bị lần đầu tiên phát hiện sóng hấp dẫn vào ngày 14 tháng 9 năm 2015, là một giao thoa kế như vậy. Mỗi một trong hai cánh tay của nó dài 4 km.',
        ]],

        ['h2', 'Trong trò chơi'],
        ['p', 'PRISM, trò chơi giải đố ánh sáng của A Driven, giới thiệu gương bán mờ lần đầu ở chương 2, “Split” (chia tách). Giống như gương, chúng đặt chéo trong một ô của lưới và khi bạn chạm vào, chúng đổi giữa dạng “/” và dạng “\\”. Chúng được vẽ bằng hai đường để có thể phân biệt với gương.'],
        ['p', 'Khi một tia tới gương bán mờ, nó thành hai tia. Một tia <strong>đi thẳng</strong> theo hướng nó đã đi, còn tia kia <strong>quay đi 90°</strong>, như thể gặp một tấm gương có cùng dạng. Cả hai có cùng màu với tia đi tới. Khi bạn chạm vào nó, chỉ tia quay đi đổi phía; tia đi thẳng không thay đổi. Điều này giống như trong thí nghiệm, khi vệt sáng trên tường đứng yên dù tấm xoay.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Thẻ nguyên lý của chương 2, “Split” (chia tách), trong PRISM (bằng tiếng Anh, đúng như hiển thị trong trò chơi). Ở bàn chơi “Before tap” (trước khi chạm), một gương bán mờ dạng “\\” chia tia xanh lá từ nguồn sáng bên trái làm hai: một tia đi thẳng sang phải và tia kia quay xuống dưới. Tinh thể ở phía trên đang tắt. Ở bàn chơi “After tap” (sau khi chạm), gương bán mờ đã chuyển sang dạng “/”. Tia đi thẳng không đổi, còn tia kia giờ quay lên trên và làm tinh thể xanh lá sáng lên. Bên dưới là phần giải thích ngắn về gương bán mờ và quy tắc của trò chơi.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Vì số tia tăng lên, chỉ một nguồn sáng cũng có thể thắp sáng nhiều tinh thể. Khi qua một gương bán mờ, ánh sáng chia thành hai nhánh, và nếu một trong hai nhánh đi qua một gương bán mờ khác thì thành ba. 32 bàn chơi của chương 2 cùng đặt ra một câu hỏi: “cần chia ánh sáng này ở đâu để nó tới được mọi tinh thể?”. Một số bàn chơi còn có tường. Tường hấp thụ ánh sáng chiếu tới nó, nên tia sáng kết thúc ở đó.'],
        ['p', '<a href="/play/">Bản chơi thử trên trình duyệt</a> chỉ đến hết chương 1, chương chỉ có gương (trò chơi bằng tiếng Anh). Gương bán mờ xuất hiện thường xuyên trong <a href="/vi/daily/">câu đố ánh sáng mỗi ngày</a>, với ba bàn chơi mới mỗi ngày, và cả ở bàn chơi thứ hai của phiếu bài tập in ra ngay bên dưới. Trong giờ học, hãy cho học sinh vẽ ra, <em>trước khi</em> chạm, ánh sáng sẽ chia thành bao nhiêu tia và mỗi tia sẽ tới đâu.'],
      ],
      check: [
        {
          q: 'Một gương bán mờ phản xạ 30% ánh sáng tới. Nếu bỏ qua phần ánh sáng mà tấm hấp thụ thì bao nhiêu phần trăm ánh sáng đi xuyên qua?',
          a: '70%. Ánh sáng đi qua và ánh sáng phản xạ phải cộng lại bằng ánh sáng đã tới, nên 100% - 30% = 70%. Trên thực tế tấm hấp thụ một ít, nên giá trị thật nhỏ hơn một chút.',
        },
        {
          q: 'Ban đêm, trong một căn phòng bật đèn, bạn thấy hình phản chiếu của mình trên cửa sổ. Vì sao ban ngày hình đó hầu như không hiện ra?',
          a: 'Kính phản xạ cùng một phần ánh sáng cả ban ngày lẫn ban đêm. Ban ngày, ánh sáng từ bên ngoài đi xuyên qua kính vào phòng mạnh hơn rất nhiều, và hình phản chiếu yếu ớt kia không ai để ý. Ban đêm bên ngoài tối và chỉ còn lại hình phản chiếu của bạn.',
        },
        {
          q: 'Trong PRISM, một tia đang đi sang phải gặp một gương bán mờ dạng “\\”. Chuyện gì xảy ra? Và nếu bạn chạm vào nó một lần thì sao?',
          a: 'Tia chia làm hai: một tia tiếp tục sang phải và tia kia quay xuống dưới. Nếu bạn chạm một lần, nó chuyển sang dạng “/”: tia đi sang phải không đổi, và chỉ tia quay đi giờ đi lên trên.',
        },
      ],
      differs: [
        'Sau một gương bán mờ thật, cả hai chùm đều yếu hơn chùm đi tới. Trò chơi không tính độ sáng của ánh sáng: dù bạn chia một tia bao nhiêu lần, mỗi nhánh vẫn thắp sáng trọn vẹn một tinh thể.',
        'Ở các gương bán mờ thật, tỉ lệ chia ánh sáng khác nhau tùy từng loại và cũng thay đổi đôi chút theo góc tới và màu của ánh sáng. Ngoài ra tấm còn hấp thụ một ít ánh sáng. Trong trò chơi, gương bán mờ luôn chia ánh sáng mọi màu theo cùng một cách: một tia đi thẳng và một tia quay đi.',
        'Một tấm thật có độ dày, nên mặt sau tạo thêm một sự phản xạ yếu hơn, và ánh sáng đi xiên qua tấm thì ló ra lệch sang một bên một chút. Trong trò chơi, tia chia đúng làm hai ở tâm của ô.',
        'Ngoài đời, gương bán mờ có thể đặt ở bất kì góc nào. Trong trò chơi, giống như gương, nó chỉ có hai vị trí, “/” và “\\”, nên tia quay đi luôn ló ra ở góc 90°.',
        'Ngoài đời, nếu bạn nhập lại ở cùng một chỗ phần ánh sáng đã chia, có thể xuất hiện các vân giao thoa sáng và tối, và các giao thoa kế tận dụng hiệu ứng này. Trong trò chơi không có giao thoa.',
      ],
    },

    it: {
      title: 'Specchio semiriflettente (divisore di fascio)',
      seoTitle: 'Specchio semiriflettente (divisore di fascio): lo specchio che divide la luce in due | PRISM',
      subtitle: 'PRISM, capitolo 2 «Split» (dividere)',
      desc: 'Come uno specchio semiriflettente (divisore di fascio) divide un fascio di luce in due: un esperimento con una lastra trasparente e una torcia, la finestra di notte, il teleprompter, LIGO e il capitolo 2 del puzzle di luce PRISM.',
      definition: 'Uno specchio semiriflettente (divisore di fascio) è un componente ottico che lascia passare una parte della luce che arriva e ne riflette un’altra parte, dividendo così un fascio di luce in due.',
      level: 'Classi quarta e quinta della primaria · scuola secondaria di primo grado (approfondimento, fuori programma)',
      minutes: '10 minuti',
      materials: 'Una torcia, una lastra di plastica trasparente (il coperchio di una custodia per CD vuota o una cartellina trasparente) e un foglio di carta bianca.',
      curriculum: 'Le Indicazioni nazionali non trattano direttamente gli specchi semiriflettenti: è un tema di approfondimento, fuori programma. La base, la riflessione della luce, si collega allo studio della luce in scienze nella scuola primaria e nella secondaria di primo grado.',
      body: [
        ['h2', 'Un piccolo esperimento'],
        ['p', 'Non serve uno specchio semiriflettente vero, perché anche una lastra di plastica trasparente riflette un po’ di luce. Più la stanza è buia, meglio si vede.'],
        ['ol', [
          'Appoggia la torcia sul tavolo e illumina una parete. Trova la <strong>macchia di luce</strong> che compare sulla parete.',
          'Tieni la lastra trasparente in piedi tra la torcia e la parete, in modo che la luce la raggiunga di sbieco (circa 45°). Guarda se la macchia sulla parete c’è ancora.',
          'Immagina che la lastra sia una porta socchiusa. Se la faccia che vedi dalla parte della torcia è rivolta a sinistra, metti il foglio bianco in piedi a sinistra della lastra; se è rivolta a destra, a destra. Tieni il foglio a una spanna dalla lastra. Cerca sul foglio una <strong>seconda macchia di luce</strong>. È molto più debole di quella sulla parete. Se non la trovi, sposta lentamente il foglio intorno alla lastra finché non la vedi.',
          'Ruota la lastra pochissimo. Osserva quale delle due macchie di luce si sposta. Se la macchia esce dal foglio, sposta il foglio per seguirla.',
        ]],
        ['note', '<strong>Sicurezza</strong>: usa una lastra di plastica invece di un pezzo di vetro, che potrebbe rompersi. Non puntare mai la luce della torcia né la luce riflessa dalla lastra negli occhi di qualcuno. Non usare un puntatore laser.'],

        ['h2', 'Che cosa è successo?'],
        ['p', 'Arrivando alla lastra, un unico fascio di luce si è diviso in due. La maggior parte l’ha <strong>attraversata</strong> ed è proseguita dritta fino alla parete, e una parte è stata <strong>riflessa</strong> dalla sua superficie ed è arrivata sul foglio accanto. Nemmeno un oggetto che sembra trasparente lascia passare tutta la luce.'],
        ['img', {
          src: '/img/learn/beam-splitter-it.svg',
          alt: 'Figura: Un fascio di luce arriva da sinistra e colpisce uno specchio semiriflettente posto a 45 gradi. Una parte della luce lo attraversa in linea retta e prosegue verso destra; un’altra parte viene riflessa e gira verso l’alto. I due fasci in uscita sono disegnati più sottili del fascio in arrivo.',
          w: 640,
          h: 300,
        }],
        ['p', 'Ruotando la lastra, si sposta solo la macchia sul foglio; quella sulla parete resta quasi al suo posto. La luce riflessa segue la posizione della lastra, ma la luce che l’attraversa continua nella direzione in cui andava.'],
        ['p', 'Il vetro e la plastica trasparente riflettono, a ogni superficie, circa il 4% della luce che arriva quasi di fronte. Una lastra ha una faccia anteriore e una posteriore, quindi in totale è circa l’8%, e un po’ di più se la luce arriva di sbieco. Per questo la macchia sul foglio è così debole. C’è una riflessione sulla faccia anteriore e una su quella posteriore, ma con la macchia di una torcia le due coincidono quasi e sembrano una sola.'],
        ['p', '<strong>La finestra di notte.</strong> Puoi vedere la stessa cosa ogni sera. Se di notte guardi la finestra di una stanza con la luce accesa, vedi il tuo riflesso. Di giorno il vetro riflette allo stesso modo, ma la luce che viene da fuori è molto più forte e copre questo debole riflesso.'],

        ['h2', 'Veri specchi semiriflettenti'],
        ['p', 'Nonostante il nome, non sono opachi come la carta da lucido. Sono lastre attraverso le quali si vede nitidamente e che allo stesso tempo riflettono come uno specchio.'],
        ['p', 'Gli specchi semiriflettenti da laboratorio si fanno ricoprendo una lastra di vetro con uno strato sottilissimo di metallo oppure sovrapponendo più strati trasparenti. Regolando lo spessore e il materiale di questi strati, si stabilisce la proporzione di luce riflessa e di luce che passa. Il caso più comune è la divisione a metà (50:50), ma esistono anche divisioni volutamente diseguali, come 70:30 o 90:10. Poiché dividono (in inglese, split) un fascio (beam) di luce, in inglese si chiamano beam splitter, cioè divisore di fascio.'],
        ['p', 'Qualunque sia la divisione, non nasce luce nuova. <strong>La luce che passa, la luce riflessa e la poca luce che la lastra assorbe sommate danno sempre la luce che è arrivata.</strong> Per questo entrambi i fasci sono più deboli della luce arrivata. Con uno specchio semiriflettente 50:50, ogni fascio ha più o meno metà della luminosità iniziale.'],
        ['h3', 'Dove si usano?'],
        ['ul', [
          '<strong>Teleprompter</strong>: è l’apparecchio che permette a chi conduce il telegiornale di leggere il testo mentre guarda in camera. Un vetro inclinato davanti all’obiettivo della telecamera riflette verso il conduttore le parole di uno schermo posto sotto. La telecamera, dietro il vetro, riprende il conduttore con la luce che attraversa il vetro.',
          '<strong>Specchio unidirezionale (che si vede solo da un lato)</strong>: un vetro con un sottile strato di metallo viene messo tra una stanza illuminata e una stanza buia. Nella stanza illuminata il riflesso della sua stessa luce è molto più forte, quindi il vetro sembra uno specchio; nella stanza buia prevale la luce che viene dall’altra parte, quindi sembra una finestra. È lo stesso principio della finestra di notte.',
          '<strong>Display sul parabrezza dell’auto (head-up display)</strong>: proiettano informazioni come la velocità sul parabrezza. Il vetro riflette quella luce verso chi guida, e la luce che viene dalla strada lo attraversa semplicemente.',
          '<strong>Interferometri</strong>: se dividi la luce in due con uno specchio semiriflettente, mandi ciascuna parte per un percorso diverso e poi le riunisci, puoi accorgerti di una variazione minuscola nella lunghezza di uno dei percorsi. LIGO, che ha rilevato per la prima volta le onde gravitazionali il 14 settembre 2015, è un interferometro di questo tipo. Ognuno dei suoi due bracci misura 4 km.',
        ]],

        ['h2', 'Nel gioco'],
        ['p', 'PRISM, il puzzle di luce di A Driven, introduce gli specchi semiriflettenti per la prima volta nel capitolo 2, «Split» (dividere). Come gli specchi, stanno in diagonale dentro una casella della griglia e, quando li tocchi, passano dalla forma «/» alla forma «\\» e viceversa. Sono disegnati con due linee per distinguerli dagli specchi.'],
        ['p', 'Quando un raggio arriva a uno specchio semiriflettente, diventa due. Uno <strong>prosegue dritto</strong> nella direzione in cui andava, e l’altro <strong>gira di 90°</strong>, come se incontrasse uno specchio della stessa forma. Entrambi hanno lo stesso colore del raggio arrivato. Quando lo tocchi, cambia lato solo il raggio che gira; quello che prosegue dritto non cambia. È come nell’esperimento, quando la macchia sulla parete restava ferma anche se la lastra ruotava.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Scheda del principio del capitolo 2, «Split» (dividere), di PRISM (in inglese, come appare nel gioco). Nel campo di gioco «Before tap» (prima del tocco), uno specchio semiriflettente a forma di «\\» divide in due il raggio verde di una sorgente di luce a sinistra: un raggio prosegue dritto verso destra e l’altro gira verso il basso. Il cristallo in alto è spento. Nel campo di gioco «After tap» (dopo il tocco), lo specchio semiriflettente ha assunto la forma «/». Il raggio dritto non cambia, e l’altro ora gira verso l’alto e accende il cristallo verde. In basso c’è una breve spiegazione degli specchi semiriflettenti e la regola del gioco.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Poiché il numero di raggi aumenta, una sola sorgente di luce può accendere più cristalli. Passando per uno specchio semiriflettente la luce si divide in due rami, e se uno dei due passa per un altro specchio semiriflettente, in tre. I 32 campi di gioco del capitolo 2 pongono la stessa domanda: «dove bisogna dividere questa luce perché arrivi a tutti i cristalli?». Alcuni campi di gioco hanno anche delle pareti. Una parete assorbe la luce che la raggiunge, quindi il raggio finisce lì.'],
        ['p', 'La <a href="/play/">versione di prova nel browser</a> arriva fino al capitolo 1, che ha solo specchi (il gioco è in inglese). Gli specchi semiriflettenti compaiono spesso nell’<a href="/it/daily/">enigma del giorno</a>, con tre campi di gioco nuovi ogni giorno, e anche nel secondo campo di gioco della scheda da stampare, qui sotto. In classe, chiedi agli alunni di disegnare, <em>prima</em> di toccare, in quanti raggi si dividerà la luce e dove arriverà ciascuno.'],
      ],
      check: [
        {
          q: 'Uno specchio semiriflettente riflette il 30% della luce che arriva. Se non tieni conto della luce che la lastra assorbe, quale percentuale di luce lo attraversa?',
          a: 'Il 70%. La luce che passa e la luce riflessa devono sommarsi alla luce arrivata, quindi 100% - 30% = 70%. In realtà la lastra assorbe un po’, quindi il valore reale è un po’ più basso.',
        },
        {
          q: 'Di notte, in una stanza con la luce accesa, vedi il tuo riflesso nella finestra. Perché di giorno quasi non compare?',
          a: 'Il vetro riflette la stessa parte di luce di giorno e di notte. Di giorno la luce che entra da fuori attraverso il vetro è molto più forte, e il riflesso, così debole, passa inosservato. Di notte fuori è buio e rimane solo il tuo riflesso.',
        },
        {
          q: 'In PRISM, un raggio che va verso destra incontra uno specchio semiriflettente a forma di «\\». Che cosa succede? E se lo tocchi una volta?',
          a: 'Il raggio si divide in due: uno continua verso destra e l’altro gira verso il basso. Se tocchi una volta, assume la forma «/»: il raggio che va verso destra non cambia, e solo quello che gira ora va verso l’alto.',
        },
      ],
      differs: [
        'Dopo uno specchio semiriflettente vero, entrambi i fasci sono più deboli di quello arrivato. Il gioco non tiene conto della luminosità della luce: per quante volte tu divida un raggio, ogni ramo accende un cristallo per intero.',
        'Negli specchi semiriflettenti veri la proporzione in cui la luce viene divisa cambia da modello a modello e varia un po’ anche con l’angolo con cui arriva la luce e con il suo colore. Inoltre la lastra assorbe un po’ di luce. Nel gioco lo specchio semiriflettente divide sempre la luce di qualsiasi colore allo stesso modo: un raggio che prosegue dritto e uno che gira.',
        'Una lastra vera ha uno spessore, quindi la faccia posteriore produce un’altra riflessione, più debole, e la luce che l’attraversa di sbieco esce un po’ spostata di lato. Nel gioco il raggio si divide esattamente in due al centro della casella.',
        'Nella realtà uno specchio semiriflettente si può mettere a qualsiasi angolo. Nel gioco, come gli specchi, ha solo due posizioni, «/» e «\\», quindi il raggio che gira esce sempre a 90°.',
        'Se nella realtà riunisci nello stesso punto la luce che hai diviso, possono comparire frange chiare e scure di interferenza, e gli interferometri sfruttano questo effetto. Nel gioco non c’è interferenza.',
      ],
    },

    tr: {
      title: 'Yarı geçirgen ayna (ışın bölücü)',
      seoTitle: 'Yarı geçirgen ayna (ışın bölücü): ışığı ikiye bölen ayna | PRISM',
      subtitle: 'PRISM 2. bölüm “Split” (bölmek)',
      desc: 'Yarı geçirgen aynanın (ışın bölücünün) bir ışık demetini nasıl ikiye böldüğü: şeffaf bir levha ve fenerle yapılan bir deney, geceleri pencere, teleprompter, LIGO ve PRISM ışık bulmacasının 2. bölümü.',
      definition: 'Yarı geçirgen ayna (ışın bölücü), gelen ışığın bir kısmını geçiren, bir kısmını da yansıtan ve böylece bir ışık demetini ikiye bölen optik bir parçadır.',
      level: '5–6. sınıf · ortaokul (ek bilgi, müfredat dışı)',
      minutes: '10 dakika',
      materials: 'Bir fener, şeffaf bir plastik levha (boş bir CD kutusunun kapağı ya da şeffaf bir dosya kapağı) ve beyaz bir kâğıt.',
      curriculum: 'MEB Fen Bilimleri Dersi Öğretim Programı yarı geçirgen aynaları doğrudan ele almaz: bu, müfredat dışı bir ek konudur. Temeli olan ışığın yansıması, ilkokul ve ortaokuldaki Fen Bilimleri dersinin ışık konusuyla ilgilidir.',
      body: [
        ['h2', 'Küçük bir deney'],
        ['p', 'Gerçek bir yarı geçirgen aynaya gerek yok, çünkü şeffaf bir plastik levha da biraz ışık yansıtır. Oda ne kadar karanlıksa o kadar iyi görürsün.'],
        ['ol', [
          'Feneri masanın üzerine yatır ve bir duvarı aydınlat. Duvarda beliren <strong>ışık lekesini</strong> bul.',
          'Şeffaf levhayı fenerle duvar arasında dik tut; ışık ona eğik (yaklaşık 45°) gelsin. Duvardaki lekenin hâlâ orada olup olmadığına bak.',
          'Levhanın aralık bir kapı olduğunu düşün. Fener tarafında gördüğün yüz sola bakıyorsa beyaz kâğıdı levhanın soluna, sağa bakıyorsa sağına dik tut. Kâğıdı levhadan bir karış kadar uzakta tut. Kâğıt üzerinde <strong>ikinci bir ışık lekesi</strong> ara. Bu, duvardakinden çok daha zayıftır. Bulamazsan kâğıdı levhanın çevresinde yavaşça gezdirerek bul.',
          'Levhayı çok az döndür. İki ışık lekesinden hangisinin kaydığını izle. Leke kâğıttan çıkarsa kâğıdı onu izleyecek şekilde kaydır.',
        ]],
        ['note', '<strong>Güvenlik</strong>: kırılabileceği için cam parçası yerine plastik levha kullan. Fenerin ışığını ya da levhadan yansıyan ışığı hiç kimsenin gözüne tutma. Lazer işaretçi kullanma.'],

        ['h2', 'Ne oldu?'],
        ['p', 'Levhaya ulaşan tek bir ışık demeti ikiye bölündü. Büyük kısmı levhanın <strong>içinden geçti</strong> ve doğrudan duvara gitti; bir kısmı da yüzeyinden <strong>yansıdı</strong> ve yandaki kâğıda ulaştı. Şeffaf görünen bir cisim bile ışığın hepsini geçirmez.'],
        ['img', {
          src: '/img/learn/beam-splitter-tr.svg',
          alt: 'Çizim: Soldan gelen bir ışık demeti 45 derece eğik duran yarı geçirgen aynaya çarpar. Işığın bir kısmı aynadan doğrusal yolla geçerek sağa devam eder; bir kısmı yansır ve yukarı döner. Çıkan iki demet, gelen demetten daha ince çizilmiştir.',
          w: 640,
          h: 300,
        }],
        ['p', 'Levhayı döndürdüğünde yalnızca kâğıttaki leke kayar; duvardaki leke neredeyse aynı yerde kalır. Yansıyan ışık levhanın konumunu izler, ama içinden geçen ışık geldiği yönde devam eder.'],
        ['p', 'Cam ve şeffaf plastik, neredeyse karşıdan gelen ışığın her yüzeyde yaklaşık %4’ünü yansıtır. Bir levhanın ön ve arka yüzü olduğu için toplam yaklaşık %8 eder; ışık eğik gelirse biraz daha fazla. Kâğıttaki lekenin bu kadar zayıf olmasının nedeni budur. Ön yüzde bir, arka yüzde bir yansıma vardır; ama bir fener lekesinde ikisi neredeyse üst üste biner ve tek gibi görünür.'],
        ['p', '<strong>Geceleri pencere.</strong> Aynı şeyi her akşam görebilirsin. Geceleyin ışığı yanan bir odanın penceresine bakarsan kendi yansımanı görürsün. Gündüz cam aynı şekilde yansıtır, ama dışarıdan gelen ışık çok daha güçlüdür ve bu silik yansımayı bastırır.'],

        ['h2', 'Gerçek yarı geçirgen aynalar'],
        ['p', 'Adı yarı geçirgen olsa da aynalar aydınger kâğıdı gibi bulanık değildir. İçinden net görülen ve aynı zamanda ayna gibi yansıtan levhalardır.'],
        ['p', 'Laboratuvardaki yarı geçirgen aynalar, bir cam levhanın üzerini çok ince bir metal tabakayla kaplayarak ya da birkaç şeffaf tabakayı üst üste koyarak yapılır. Bu tabakaların kalınlığı ve malzemesi ayarlanarak yansıyan ışık ile geçen ışığın oranı belirlenir. En yaygını yarı yarıya (50:50) bölmektir; ama 70:30 ya da 90:10 gibi bilerek eşit olmayan bölenler de vardır. Bir ışık demetini (İngilizce: beam) böldükleri (İngilizce: split) için İngilizcede beam splitter, yani ışın bölücü denir.'],
        ['p', 'Bölünme nasıl olursa olsun yeni ışık oluşmaz. <strong>Geçen ışık, yansıyan ışık ve levhanın soğurduğu az miktardaki ışık toplamda her zaman gelen ışığa eşittir.</strong> Bu yüzden iki demet de gelen ışıktan daha zayıftır. 50:50 bir yarı geçirgen aynada her demet başlangıçtaki parlaklığın yaklaşık yarısına sahiptir.'],
        ['h3', 'Nerelerde kullanılır?'],
        ['ul', [
          '<strong>Teleprompter</strong>: haber spikerinin kameraya bakarken metni okumasını sağlayan cihazdır. Kamera merceğinin önünde eğik duran bir cam, altta bulunan bir ekrandaki yazıları spikere yansıtır. Camın arkasındaki kamera ise spikeri camdan geçen ışıkla çeker.',
          '<strong>Tek yönlü ayna (yalnızca bir taraftan görülen)</strong>: ince bir metal tabakalı bir cam, aydınlık bir oda ile karanlık bir oda arasına konur. Aydınlık odada kendi ışığının yansıması çok daha güçlüdür, bu yüzden cam ayna gibi görünür; karanlık odada ise öbür taraftan gelen ışık daha güçlüdür, bu yüzden pencere gibi görünür. Bu, geceleri pencerede görülenle aynı ilkedir.',
          '<strong>Araba ön camındaki göstergeler (head-up display)</strong>: hız gibi bilgileri ön cama yansıtır. Cam bu ışığı sürücüye yansıtır, yoldan gelen ışık ise içinden geçer.',
          '<strong>Girişimölçerler</strong>: ışığı bir yarı geçirgen aynayla ikiye bölüp her parçayı farklı bir yoldan gönderir, sonra yeniden birleştirirsen yollardan birinin uzunluğundaki çok küçük bir değişikliği fark edebilirsin. 14 Eylül 2015’te kütle çekim dalgalarını ilk kez algılayan LIGO bu türden bir girişimölçerdir. İki kolunun her biri 4 km uzunluğundadır.',
        ]],

        ['h2', 'Oyunda'],
        ['p', 'A Driven’ın ışık bulmacası PRISM, yarı geçirgen aynaları ilk kez 2. bölüm “Split” (bölmek) ile tanıtır. Aynalar gibi, ızgaranın bir karesinin içinde çapraz dururlar ve onlara dokunduğunda “/” biçimi ile “\\” biçimi arasında geçiş yaparlar. Aynalardan ayırt edilebilmeleri için iki çizgiyle çizilmişlerdir.'],
        ['p', 'Bir ışın yarı geçirgen aynaya geldiğinde ikiye ayrılır. Biri geldiği yönde <strong>düz devam eder</strong>, öbürü ise aynı biçimde bir aynayla karşılaşmış gibi <strong>90° döner</strong>. İkisi de gelen ışınla aynı renktedir. Ona dokunduğunda yalnızca dönen ışın taraf değiştirir; düz devam eden değişmez. Bu, deneyde levha dönerken duvardaki lekenin yerinde kalmasıyla aynıdır.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'PRISM’in 2. bölümü “Split” (bölmek) için ilke kartı (İngilizce, oyunda göründüğü gibi). “Before tap” (dokunmadan önce) tahtasında, “\\” biçimindeki bir yarı geçirgen ayna soldaki ışık kaynağının yeşil ışınını ikiye böler: bir ışın sağa düz devam eder, öbürü aşağı döner. Yukarıdaki kristal sönüktür. “After tap” (dokunduktan sonra) tahtasında yarı geçirgen ayna “/” biçimine geçmiştir. Düz giden ışın değişmez, öbürü artık yukarı döner ve yeşil kristali yakar. Altta yarı geçirgen aynaların kısa bir açıklaması ve oyunun kuralı yer alıyor.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Işın sayısı arttığı için tek bir ışık kaynağı birden çok kristali yakabilir. Işık bir yarı geçirgen aynadan geçince iki dala ayrılır; bu iki daldan biri başka bir yarı geçirgen aynadan geçerse üç dala ayrılır. 2. bölümün 32 tahtası aynı soruyu sorar: “bu ışığı bütün kristallere ulaşsın diye nerede bölmek gerekir?”. Bazı tahtalarda duvarlar da vardır. Duvar kendine gelen ışığı soğurur, bu yüzden ışın orada biter.'],
        ['p', '<a href="/play/">Tarayıcıdaki deneme sürümü</a> yalnızca aynaların olduğu 1. bölüme kadar gider (oyun İngilizcedir). Yarı geçirgen aynalar, her gün üç yeni tahtanın olduğu <a href="/tr/daily/">günün bulmacasında</a> ve ayrıca hemen aşağıdaki yazdırılabilir çalışma kâğıdının ikinci tahtasında sık sık çıkar. Derste öğrencilerden dokunmadan <em>önce</em> ışığın kaç ışına bölüneceğini ve her birinin nereye ulaşacağını çizmelerini iste.'],
      ],
      check: [
        {
          q: 'Yarı geçirgen bir ayna gelen ışığın %30’unu yansıtıyor. Levhanın soğurduğu ışığı hesaba katmazsan ışığın yüzde kaçı içinden geçer?',
          a: '%70. Geçen ışık ile yansıyan ışığın toplamı gelen ışığa eşit olmalıdır, yani %100 - %30 = %70. Gerçekte levha biraz soğurur, bu yüzden gerçek değer biraz daha düşüktür.',
        },
        {
          q: 'Geceleyin ışığı yanan bir odada pencerede kendi yansımanı görüyorsun. Gündüz neden neredeyse hiç görünmez?',
          a: 'Cam ışığın aynı bölümünü gündüz de gece de yansıtır. Gündüz camdan içeri giren dış ışık çok daha güçlüdür ve o zayıf yansıma fark edilmez. Geceleyin dışarısı karanlıktır ve yalnızca senin yansıman kalır.',
        },
        {
          q: 'PRISM’de sağa giden bir ışın “\\” biçimindeki bir yarı geçirgen aynayla karşılaşıyor. Ne olur? Ona bir kez dokunursan ne olur?',
          a: 'Işın ikiye ayrılır: biri sağa devam eder, öbürü aşağı döner. Bir kez dokunursan “/” biçimine geçer: sağa giden ışın değişmez, yalnızca dönen ışın artık yukarı gider.',
        },
      ],
      differs: [
        'Gerçek bir yarı geçirgen aynadan sonra iki demet de gelen demetten daha zayıftır. Oyun ışığın parlaklığını hesaba katmaz: bir ışını kaç kez bölersen böl, her dal bir kristali tamamen yakar.',
        'Gerçek yarı geçirgen aynalarda ışığın bölünme oranı modelden modele değişir ve ışığın geliş açısına ve rengine göre de biraz farklılaşır. Ayrıca levha biraz ışık soğurur. Oyunda yarı geçirgen ayna her renkteki ışığı hep aynı şekilde böler: düz devam eden bir ışın ve dönen bir ışın.',
        'Gerçek bir levhanın kalınlığı vardır, bu yüzden arka yüz bir yansıma daha üretir (daha zayıf) ve levhadan eğik geçen ışık biraz yana kayarak çıkar. Oyunda ışın karenin ortasında tam olarak ikiye bölünür.',
        'Gerçekte yarı geçirgen ayna herhangi bir açıyla konabilir. Oyunda aynalar gibi yalnızca iki konumu vardır, “/” ve “\\”; bu yüzden dönen ışın her zaman 90° ile çıkar.',
        'Gerçekte böldüğün ışığı aynı yerde yeniden birleştirirsen aydınlık ve karanlık girişim saçakları oluşabilir ve girişimölçerler bu etkiden yararlanır. Oyunda girişim yoktur.',
      ],
    },

    'zh-Hant': {
      title: '半透鏡（分光鏡）',
      seoTitle: '半透鏡（分光鏡）原理：把一束光分成兩束的鏡子 | PRISM',
      subtitle: 'PRISM 第 2 章「分裂」',
      desc: '透過透明板和手電筒的實驗、夜晚的窗玻璃、提詞機和 LIGO，以及光線謎題遊戲 PRISM 第 2 章，了解半透鏡（分光鏡）把一束光分成兩束的原理。',
      definition: '半透鏡（分光鏡）是一種光學元件，它讓射來的光一部分穿透、一部分反射，把一束光分成兩束。',
      level: '國小高年級 · 國中（課外延伸）',
      minutes: '10 分鐘',
      materials: '手電筒、一片透明塑膠板（空光碟盒的蓋子或透明墊板）、一張白紙。',
      curriculum: '108 課綱自然科學領域中沒有直接講半透鏡的內容，本頁屬於課外延伸。作為基礎的光的反射，對應國小「光與影像」（光遇到物體會反射）和國中「光的反射與折射」的內容。',
      body: [
        ['h2', '一個小實驗'],
        ['p', '沒有真正的半透鏡也沒關係，因為透明塑膠板也會反射一點光。房間越暗，看得越清楚。'],
        ['ol', [
          '把手電筒平放在桌上，照向牆壁，找到牆上的<strong>亮點</strong>。',
          '在手電筒和牆之間立起透明板，讓光斜著（大約 45 度）照到板上。看看牆上的亮點還在不在。',
          '把板想成一扇半開的門。從手電筒這邊看，板面朝左轉，就把白紙立在板的左側；朝右轉，就立在右側。白紙離板大約一個手掌寬。在白紙上找<strong>第二個亮點</strong>，它比牆上的亮點暗得多。找不到的話，把白紙繞著板慢慢移動尋找。',
          '一點一點地轉動板，看看兩個亮點中哪一個在移動。亮點跑出白紙時，把白紙跟著移過去。',
        ]],
        ['note', '<strong>安全</strong>：使用塑膠板，不要用容易破裂的玻璃片。不要把手電筒的光或板反射的光照向別人的眼睛。不要使用雷射筆。'],

        ['h2', '發生了什麼事'],
        ['p', '一束光在板上分成了兩束。大部分光<strong>穿透</strong>板，直直地照到牆上；一小部分在板的表面被<strong>反射</strong>，照到旁邊的白紙上。看起來透明的物體，也不會讓光全部通過。'],
        ['img', {
          src: '/img/learn/beam-splitter-zh-Hant.svg',
          alt: '圖：從左邊射來的一束光照到斜放 45 度的半透鏡上，分成兩束：一部分穿過鏡子繼續向右前進，一部分被反射向上轉。分出的兩束光畫得比入射光細。',
          w: 640,
          h: 300,
        }],
        ['p', '轉動板時，只有白紙上的亮點在動，牆上的亮點幾乎不動。因為反射光的方向跟著板的朝向變化，而穿透的光仍沿原來的方向前進。'],
        ['p', '玻璃或透明塑膠的一個表面，會把接近正對著射來的光反射約 4%。板有前後兩個表面，加起來大約 8%；斜著照時還會稍多一些。所以白紙上的亮點很暗。前後兩個表面各反射一次，但用手電筒照時，兩個亮點幾乎重疊，看起來只有一個。'],
        ['p', '<strong>夜晚的窗玻璃。</strong>每天晚上都能看到同樣的現象。晚上在開著燈的房間裡看窗戶，會在玻璃裡看到自己。白天玻璃也同樣在反射，只是從外面照進來的光亮得多，把微弱的反射蓋過去了。'],

        ['h2', '真正的半透鏡'],
        ['p', '名字裡有「半透」，但它並不像毛玻璃那樣模糊。它是一片既能清楚看到對面、又能像鏡子一樣映出東西的板。'],
        ['p', '實驗室裡的半透鏡，是在玻璃板上鍍一層極薄的金屬，或者疊上好幾層透明薄膜做成的。調整膜的厚度和材料，就能決定反射光和穿透光的比例。最常用的是各占一半（50:50），也有 70:30、90:10 這樣偏向一邊的。英文叫 beam splitter，意思是把光束（beam）分開（split），所以也叫分光鏡。'],
        ['p', '不管怎麼分，都不會產生新的光。<strong>穿透的光、反射的光，再加上板吸收的少量光，等於射來的光。</strong>所以分出的兩束光都比原來的光暗。50:50 的半透鏡射出的兩束光，各自大約是原來亮度的一半。'],
        ['h3', '用在哪裡'],
        ['ul', [
          '<strong>提詞機</strong>：讓新聞主播看著攝影機也能念稿子的裝置。攝影機鏡頭前斜放著一片玻璃，把下方螢幕上的字反射給主播。攝影機在玻璃後面，用穿透玻璃的光拍攝主播。',
          '<strong>單向透視玻璃</strong>：把鍍了薄金屬的玻璃放在明亮的房間和昏暗的房間之間。在明亮的房間裡，自己這邊的反射光亮得多，玻璃看起來像鏡子；在昏暗的房間裡，從對面透過來的光更亮，玻璃看起來像窗戶。原理和夜晚的窗玻璃一樣。',
          '<strong>汽車抬頭顯示器（HUD）</strong>：把車速等資訊投射到前擋風玻璃上。玻璃把這些光反射給駕駛，路面射來的光照樣穿透。',
          '<strong>干涉儀</strong>：用半透鏡把光分成兩束，讓它們走不同的路再合在一起，兩條路的長度哪怕只變一點點也能察覺。2015 年 9 月 14 日首次偵測到重力波的 LIGO 就是這樣的干涉儀，兩條臂各長 4 公里。',
        ]],

        ['h2', '遊戲裡的樣子'],
        ['p', 'A Driven 開發的光線謎題遊戲 PRISM 在第 2 章「分裂」裡第一次出現半透鏡。半透鏡和鏡子一樣斜放在一個格子裡，點一下就在「/」和「\\」兩種形狀之間切換。為了和鏡子區分，它畫成兩條平行線。'],
        ['p', '光照到半透鏡上會變成兩束：一束沿原方向<strong>繼續直行</strong>，另一束像遇到同樣形狀的鏡子一樣<strong>轉 90 度</strong>。兩束光的顏色都和射來的光相同。點一下後只有轉彎的那束光換到反方向，直行的光不變。這和實驗裡轉動板時牆上的亮點不動是一樣的。'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'PRISM 第 2 章「Split」（分裂）的原理卡片（英文，與遊戲中顯示的相同）。在「Before tap」（點之前）的棋盤裡，左邊光源的綠光在「\\」形半透鏡處分成兩束，一束向右直行，一束向下轉，上方的水晶沒有亮；在「After tap」（點之後）的棋盤裡半透鏡變成「/」形，直行的光不變，轉彎的光向上照到綠色水晶，水晶亮起來。下方是半透鏡的簡短說明和遊戲規則。',
          w: 680,
          h: 1052,
        }],
        ['p', '光束變多了，一個光源就能點亮好幾顆水晶。光經過一個半透鏡變成兩束，其中一束再經過一個半透鏡就變成三束。第 2 章的 32 個關卡問的都是：「這束光應該在哪裡分開，才能照到所有水晶？」有幾關還放了牆。牆會吸收照到它的光，光就在那裡結束。'],
        ['p', '<a href="/play/">瀏覽器體驗版</a>只到只有鏡子的第 1 章（遊戲為英文）。半透鏡經常出現在每天更新三關的<a href="/zh-Hant/daily/">每日謎題</a>裡，下面可列印的學習單第二關也有。上課時，可以讓學生在點之<em>前</em>先畫一畫：「光會變成幾束？每一束照到哪裡？」'],
      ],
      check: [
        {
          q: '有一片半透鏡會反射射來光的 30%。不考慮板吸收的光，穿透的光是百分之多少？',
          a: '70%。穿透的光和反射的光加起來應該等於射來的光，所以 100% - 30% = 70%。實際上板會吸收一點光，所以比這稍少。',
        },
        {
          q: '晚上在開著燈的房間裡，能在窗玻璃裡看到自己，為什麼白天不容易看到？',
          a: '玻璃白天和晚上都同樣反射一部分光。白天從外面穿透玻璃照進來的光亮得多，微弱的反射就不顯眼了。晚上外面很暗，只剩下反射出的自己。',
        },
        {
          q: '在 PRISM 裡，向右前進的光遇到「\\」形半透鏡會怎樣？點一下之後呢？',
          a: '光分成兩束，一束繼續向右，一束向下轉。點一下後變成「/」形，向右的光不變，只有轉彎的光改為向上。',
        },
      ],
      differs: [
        '真實的半透鏡射出的兩束光都比射來的光暗。遊戲不計算光的亮度，不管分幾次，分出的每一束光都能完全點亮水晶。',
        '真實的半透鏡分光比例因產品而不同，還會隨入射角度和光的顏色略有變化，板也會吸收一點光。遊戲裡的半透鏡對任何顏色的光都一樣，總是分成一束直行、一束轉彎。',
        '真實的板有厚度，背面還會再產生一次較弱的反射，斜著穿透的光也會稍微向旁邊平移。遊戲裡光正好在格子中心分成兩束。',
        '真實的半透鏡可以按任何角度擺放。遊戲裡它和鏡子一樣只有「/」和「\\」兩種擺法，所以轉彎的光總是轉 90 度。',
        '現實中把分開的光再合到一起，可能出現明暗相間的干涉條紋，干涉儀就是利用這一點。遊戲裡沒有干涉。',
      ],
    },
    th: {
      title: 'กระจกกึ่งสะท้อน (ตัวแยกลำแสง)',
      seoTitle: 'กระจกกึ่งสะท้อน (ตัวแยกลำแสง): หลักการของกระจกที่แยกแสงเป็นสองลำ | PRISM',
      subtitle: 'PRISM บทที่ 2 “Split” (การแยก)',
      desc: 'ทำความเข้าใจหลักการที่กระจกกึ่งสะท้อน (ตัวแยกลำแสง) แยกแสงลำเดียวเป็นสองลำ ผ่านการทดลองกับแผ่นใสและไฟฉาย กระจกหน้าต่างตอนกลางคืน เครื่องพรอมต์เตอร์ LIGO และบทที่ 2 ของเกมปริศนาแสง PRISM',
      definition: 'กระจกกึ่งสะท้อน (ตัวแยกลำแสง) คืออุปกรณ์ทางแสงที่ปล่อยให้แสงที่เข้ามาบางส่วนผ่านไปและสะท้อนอีกบางส่วน จึงแยกแสงลำเดียวออกเป็นสองลำ',
      level: 'ประถมศึกษาตอนปลาย (ป.5–6) · มัธยมศึกษาตอนต้น (เนื้อหาเสริมนอกหลักสูตร)',
      minutes: '10 นาที',
      materials: 'ไฟฉาย แผ่นพลาสติกใส 1 แผ่น (ฝากล่องซีดีเปล่าหรือแผ่นรองเขียนแบบใส) และกระดาษขาว 1 แผ่น',
      curriculum: 'หลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560) กลุ่มสาระการเรียนรู้วิทยาศาสตร์ ไม่มีเนื้อหาที่พูดถึงกระจกกึ่งสะท้อนโดยตรง จึงเป็นหัวข้อเสริมนอกหลักสูตร ส่วนการสะท้อนของแสงซึ่งเป็นพื้นฐานนั้นเกี่ยวข้องกับเรื่องแสงในระดับประถมศึกษาและมัธยมศึกษาตอนต้น',
      body: [
        ['h2', 'การทดลองเล็ก ๆ'],
        ['p', 'ไม่จำเป็นต้องมีกระจกกึ่งสะท้อนของจริง เพราะแผ่นพลาสติกใสก็สะท้อนแสงได้บ้างเล็กน้อย ยิ่งทำให้ห้องมืดมากเท่าไรก็ยิ่งเห็นชัด'],
        ['ol', [
          'วางไฟฉายนอนบนโต๊ะแล้วส่องไปที่ผนัง ตรวจดู<strong>จุดแสง</strong>ที่เกิดบนผนัง',
          'ตั้งแผ่นใสไว้ระหว่างไฟฉายกับผนัง ถือให้แสงตกกระทบแผ่นอย่างเฉียง (ประมาณ 45 องศา) ดูว่าจุดแสงบนผนังยังอยู่ไหม',
          'ลองนึกว่าแผ่นใสคือประตูที่เปิดอยู่ครึ่งหนึ่ง ถ้าด้านที่เห็นจากทางไฟฉายหันไปทางซ้าย ให้ตั้งกระดาษขาวไว้ข้างซ้ายของแผ่น ถ้าหันไปทางขวาให้ตั้งไว้ข้างขวา วางกระดาษห่างจากแผ่นราวหนึ่งคืบ แล้วหา<strong>จุดแสงที่สอง</strong>บนกระดาษ จะจางกว่าจุดแสงบนผนังมาก ถ้าไม่เห็น ให้ค่อย ๆ เลื่อนกระดาษรอบแผ่นเพื่อหา',
          'ลองหมุนแผ่นทีละนิด ดูว่าจุดแสงสองจุดนั้นจุดไหนเคลื่อนที่ ถ้าจุดแสงเลื่อนออกนอกกระดาษ ให้เลื่อนกระดาษตามไป',
        ]],
        ['note', '<strong>ความปลอดภัย</strong>: ใช้แผ่นพลาสติกแทนเศษแก้วซึ่งอาจแตกได้ ห้ามส่องแสงไฟฉายหรือแสงที่สะท้อนจากแผ่นเข้าตาใคร ห้ามใช้เลเซอร์พอยน์เตอร์'],

        ['h2', 'เกิดอะไรขึ้น'],
        ['p', 'แสงลำเดียวถูกแยกเป็นสองที่แผ่นใส ส่วนใหญ่<strong>ผ่านทะลุ</strong>แผ่นไปตรง ๆ จนถึงผนัง และบางส่วนถูก<strong>สะท้อน</strong>ที่ผิวแผ่นไปตกบนกระดาษข้าง ๆ แม้วัตถุที่ดูใสก็ไม่ปล่อยให้แสงผ่านไปได้ทั้งหมด'],
        ['img', {
          src: '/img/learn/beam-splitter-th.svg',
          alt: 'ภาพ: ลำแสงที่เข้ามาจากทางซ้ายตกกระทบกระจกกึ่งสะท้อนที่วางเอียง 45 องศา แล้วแยกเป็นสองลำ ส่วนหนึ่งผ่านกระจกไปทางขวาตรง ๆ อีกส่วนหนึ่งสะท้อนแล้วหักเลี้ยวขึ้นด้านบน ลำแสงสองลำที่แยกออกมาวาดให้เล็กกว่าลำแสงที่เข้ามา',
          w: 640,
          h: 300,
        }],
        ['p', 'เมื่อหมุนแผ่น มีเพียงจุดแสงบนกระดาษที่เคลื่อนที่ ส่วนจุดแสงบนผนังแทบอยู่ที่เดิม เพราะแสงที่สะท้อนเปลี่ยนไปตามทิศทางของแผ่น แต่แสงที่ผ่านทะลุยังคงไปตามทิศทางเดิม'],
        ['p', 'ผิวหนึ่งของแก้วหรือพลาสติกใสสะท้อนแสงที่ตกเกือบตรงราว 4% แผ่นมีผิวด้านหน้าและด้านหลัง รวมกันจึงประมาณ 8% และจะมากขึ้นอีกเล็กน้อยเมื่อแสงตกเฉียง จุดแสงบนกระดาษจึงจางมาก การสะท้อนเกิดที่ผิวด้านหน้าครั้งหนึ่งและที่ผิวด้านหลังอีกครั้งหนึ่ง แต่กับจุดแสงจากไฟฉาย ทั้งสองจุดเกือบซ้อนทับกันจนดูเหมือนจุดเดียว'],
        ['p', '<strong>กระจกหน้าต่างตอนกลางคืน</strong> เห็นปรากฏการณ์เดียวกันได้ทุกคืน เมื่อมองหน้าต่างจากห้องที่เปิดไฟตอนกลางคืน จะเห็นตัวเองในกระจก ตอนกลางวันกระจกก็สะท้อนเหมือนกัน เพียงแต่แสงที่ส่องเข้ามาจากข้างนอกสว่างกว่ามาก จึงกลบการสะท้อนที่จางไป'],

        ['h2', 'กระจกกึ่งสะท้อนของจริง'],
        ['p', 'แม้ชื่อว่ากึ่งสะท้อน แต่ก็ไม่ได้ขุ่นเหมือนกระจกฝ้า มันเป็นแผ่นที่มองทะลุไปอีกด้านได้ชัด และขณะเดียวกันก็สะท้อนภาพได้เหมือนกระจกเงา'],
        ['p', 'กระจกกึ่งสะท้อนในห้องปฏิบัติการทำโดยเคลือบโลหะบางมากบนแผ่นแก้ว หรือซ้อนฟิล์มใสหลายชั้น ปรับความหนาและวัสดุของฟิล์มเพื่อกำหนดสัดส่วนของแสงที่สะท้อนกับแสงที่ผ่าน แบบที่ใช้กันแพร่หลายที่สุดคือแบ่งครึ่งต่อครึ่ง (50:50) และยังมีแบบที่ตั้งใจให้เอนไปทางหนึ่ง เช่น 70:30 หรือ 90:10 เพราะทำหน้าที่แยก (split) ลำแสง (beam) ภาษาอังกฤษจึงเรียกว่า beam splitter หรือตัวแยกลำแสง'],
        ['p', 'ไม่ว่าจะแบ่งอย่างไร แสงใหม่ไม่ได้เกิดขึ้นเลย <strong>แสงที่ผ่าน แสงที่สะท้อน และแสงเล็กน้อยที่แผ่นดูดกลืน รวมกันเท่ากับแสงที่เข้ามา</strong> แสงที่แยกออกมาทั้งสองลำจึงสลัวกว่าแสงที่เข้ามา แสงที่ออกจากกระจกกึ่งสะท้อนแบบ 50:50 แต่ละลำสว่างประมาณครึ่งหนึ่งของความสว่างเดิม'],
        ['h3', 'ใช้ที่ไหนบ้าง'],
        ['ul', [
          '<strong>เครื่องพรอมต์เตอร์</strong>: อุปกรณ์ที่ทำให้ผู้ประกาศข่าวมองกล้องไปด้วยและอ่านบทไปด้วยได้ กระจกที่วางเฉียงอยู่หน้าเลนส์กล้องสะท้อนตัวอักษรจากหน้าจอด้านล่างไปทางผู้ประกาศ กล้องอยู่หลังกระจกและถ่ายผู้ประกาศด้วยแสงที่ผ่านกระจกมา',
          '<strong>กระจกที่มองเห็นได้จากด้านเดียว</strong>: วางกระจกที่เคลือบโลหะบางไว้ระหว่างห้องสว่างกับห้องมืด ในห้องสว่าง การสะท้อนของแสงฝั่งตัวเองสว่างกว่ามาก จึงเห็นเป็นกระจกเงา ในห้องมืด แสงที่ผ่านมาจากอีกฝั่งสว่างกว่า จึงเห็นเป็นหน้าต่าง หลักการเดียวกับกระจกหน้าต่างตอนกลางคืน',
          '<strong>จอแสดงผลบนกระจกหน้ารถ (เฮดอัปดิสเพลย์)</strong>: ฉายข้อมูลอย่างความเร็วขึ้นบนกระจกหน้ารถ กระจกสะท้อนแสงนั้นไปทางผู้ขับ ส่วนแสงจากถนนผ่านกระจกเข้ามาตามปกติ',
          '<strong>อินเทอร์เฟอโรมิเตอร์</strong>: ถ้าใช้กระจกกึ่งสะท้อนแยกแสงเป็นสองลำ ส่งไปคนละเส้นทาง แล้วรวมกลับมาอีกครั้ง จะสังเกตได้แม้ความยาวของสองเส้นทางต่างกันเพียงเล็กน้อย LIGO ที่ตรวจจับคลื่นความโน้มถ่วงได้เป็นครั้งแรกเมื่อวันที่ 14 กันยายน ค.ศ. 2015 ก็เป็นอินเทอร์เฟอโรมิเตอร์แบบนี้ แขนทั้งสองข้างยาวข้างละ 4 กิโลเมตร',
        ]],

        ['h2', 'ในเกม'],
        ['p', 'PRISM เกมปริศนาแสงของ A Driven นำกระจกกึ่งสะท้อนมาเปิดตัวในบทที่ 2 “Split” (การแยก) กระจกกึ่งสะท้อนวางเฉียงในช่องตาราง 1 ช่องเหมือนกระจก และเมื่อแตะจะสลับระหว่างรูป “/” กับรูป “\\” วาดเป็นเส้นสองเส้นเพื่อให้แยกจากกระจกได้'],
        ['p', 'เมื่อแสงตกกระทบกระจกกึ่งสะท้อนจะกลายเป็นสองลำ ลำหนึ่ง<strong>ตรงไปตามเดิม</strong> อีกลำหนึ่ง<strong>หักเลี้ยว 90 องศา</strong>เหมือนพบกระจกรูปเดียวกัน แสงทั้งสองลำมีสีเดียวกับแสงที่เข้ามา เมื่อแตะ จะเปลี่ยนเฉพาะลำที่เลี้ยวให้กลับด้าน ส่วนลำที่ตรงไปยังเหมือนเดิม เหมือนกับที่จุดแสงบนผนังอยู่ที่เดิมแม้หมุนแผ่นในการทดลอง'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'การ์ดหลักการของ PRISM บทที่ 2 “Split” (การแยก) (เป็นภาษาอังกฤษตามที่แสดงในเกม) ในกระดาน “Before tap” (ก่อนแตะ) กระจกกึ่งสะท้อนรูป “\\” แยกแสงสีเขียวจากแหล่งกำเนิดแสงด้านซ้ายเป็นสองลำ ลำหนึ่งตรงไปทางขวา อีกลำเลี้ยวลง คริสตัลด้านบนยังไม่สว่าง ในกระดาน “After tap” (หลังแตะ) กระจกกึ่งสะท้อนเปลี่ยนเป็นรูป “/” ลำที่ตรงไปไม่เปลี่ยน ส่วนอีกลำเลี้ยวขึ้นและทำให้คริสตัลสีเขียวสว่าง ด้านล่างมีคำอธิบายสั้น ๆ เรื่องกระจกกึ่งสะท้อนและกติกาของเกม',
          w: 680,
          h: 1052,
        }],
        ['p', 'เมื่อลำแสงเพิ่มขึ้น แหล่งกำเนิดแสงเพียงอันเดียวก็ทำให้คริสตัลสว่างได้หลายอัน แสงที่ผ่านกระจกกึ่งสะท้อน 1 บานจะเป็นสองแขนง และหากแขนงหนึ่งในนั้นผ่านกระจกกึ่งสะท้อนอีกบาน ก็จะกลายเป็นสามแขนง 32 กระดานในบทที่ 2 ล้วนถามว่า “ต้องแยกแสงนี้ตรงไหนจึงจะถึงคริสตัลทุกอัน” บางกระดานมีกำแพงด้วย กำแพงดูดกลืนแสงที่ตกกระทบ แสงจึงสิ้นสุดตรงนั้น'],
        ['p', '<a href="/play/">เวอร์ชันทดลองบนเบราว์เซอร์</a>มีถึงบทที่ 1 ซึ่งมีแต่กระจกเท่านั้น (เกมเป็นภาษาอังกฤษ) กระจกกึ่งสะท้อนมักปรากฏใน<a href="/th/daily/">ปริศนาประจำวัน</a>ที่มีใหม่วันละ 3 กระดาน และอยู่ในกระดานที่สองของใบงานสำหรับพิมพ์ด้านล่างด้วย ในชั้นเรียน ลองให้นักเรียนวาด <em>ก่อน</em>แตะว่า “แสงจะแยกเป็นกี่ลำ และแต่ละลำไปตกที่ไหน”'],
      ],
      check: [
        {
          q: 'มีกระจกกึ่งสะท้อนที่สะท้อนแสง 30% ของแสงที่เข้ามา ถ้าไม่นับแสงที่แผ่นดูดกลืน แสงที่ผ่านทะลุมีกี่เปอร์เซ็นต์',
          a: '70% เพราะแสงที่ผ่านกับแสงที่สะท้อนรวมกันต้องเท่ากับแสงที่เข้ามา จึงได้ 100% - 30% = 70% ในความเป็นจริงแผ่นดูดกลืนแสงไว้เล็กน้อย จึงได้น้อยกว่านี้นิดหน่อย',
        },
        {
          q: 'ในห้องที่เปิดไฟ ตอนกลางคืนเห็นตัวเองในกระจกหน้าต่าง แต่ทำไมตอนกลางวันจึงเห็นไม่ชัด',
          a: 'กระจกสะท้อนแสงส่วนหนึ่งเท่ากันทั้งกลางวันและกลางคืน ตอนกลางวัน แสงที่ผ่านกระจกเข้ามาจากข้างนอกสว่างกว่ามาก การสะท้อนที่จางจึงไม่เด่น ตอนกลางคืนข้างนอกมืด จึงเหลือเพียงภาพตัวเองที่สะท้อน',
        },
        {
          q: 'ใน PRISM ถ้าแสงที่ไปทางขวาพบกระจกกึ่งสะท้อนรูป “\\” จะเกิดอะไรขึ้น และถ้าแตะ 1 ครั้งจะเป็นอย่างไร',
          a: 'แสงแยกเป็นสองลำ ลำหนึ่งไปทางขวาต่อ อีกลำเลี้ยวลง เมื่อแตะ 1 ครั้งจะเป็นรูป “/” ลำที่ไปทางขวายังเหมือนเดิม มีเพียงลำที่เลี้ยวเท่านั้นที่เปลี่ยนเป็นขึ้น',
        },
      ],
      differs: [
        'แสงที่ผ่านกระจกกึ่งสะท้อนจริงสลัวกว่าแสงที่เข้ามาทั้งสองลำ เกมไม่คิดความสว่างของแสง จะแยกกี่ครั้งก็ตาม แสงที่แยกออกมาแต่ละลำก็ทำให้คริสตัลสว่างได้เต็มที่',
        'กระจกกึ่งสะท้อนจริงมีสัดส่วนการแยกต่างกันไปตามผลิตภัณฑ์ และเปลี่ยนไปเล็กน้อยตามมุมที่แสงตกกระทบและสีของแสง แผ่นยังดูดกลืนแสงไปบ้าง กระจกกึ่งสะท้อนในเกมแยกแสงสีใดก็ตามเป็นลำที่ตรงไปหนึ่งลำและลำที่เลี้ยวหนึ่งลำเหมือนกันเสมอ',
        'แผ่นจริงมีความหนา ที่ผิวด้านหลังจึงเกิดการสะท้อนอ่อน ๆ เพิ่มอีกครั้ง และแสงที่ผ่านอย่างเฉียงจะเลื่อนไปทางข้างเล็กน้อย ในเกม แสงแยกเป็นสองแขนงอย่างแม่นยำตรงกลางช่อง',
        'ในความเป็นจริงวางกระจกกึ่งสะท้อนได้ทุกมุม ในเกมเหมือนกระจกที่มีเพียงสองท่า คือ “/” และ “\\” แสงที่เลี้ยวจึงแยกออกที่ 90 องศาเสมอ',
        'ในความเป็นจริง ถ้านำแสงที่แยกออกไปรวมกันที่เดียวอีกครั้ง อาจเกิดลายแทรกสอดที่สว่างและมืดสลับกัน อินเทอร์เฟอโรมิเตอร์ใช้ประโยชน์จากเรื่องนี้ ในเกมไม่มีการแทรกสอด',
      ],
    },
    ru: {
      title: 'Полупрозрачное зеркало (светоделитель)',
      seoTitle: 'Полупрозрачное зеркало (светоделитель): как зеркало делит свет на два луча | PRISM',
      subtitle: 'PRISM, глава 2 «Split» (разделение)',
      desc: 'Как полупрозрачное зеркало (светоделитель) делит один пучок света на два: опыт с прозрачной пластиной и фонариком, оконное стекло ночью, телесуфлёр, LIGO и глава 2 световой головоломки PRISM.',
      definition: 'Полупрозрачное зеркало (светоделитель) – это оптический элемент, который часть падающего света пропускает, а часть отражает, разделяя один пучок света на два.',
      level: '5–6 классы · основная школа (углублённая тема вне программы)',
      minutes: '10 минут',
      materials: 'Фонарик, прозрачная пластиковая пластина (крышка от пустой коробки для компакт-дисков или прозрачная подкладка для тетради) и один лист белой бумаги.',
      curriculum: 'В ФГОС нет содержания, прямо посвящённого полупрозрачным зеркалам, так что это углублённая тема вне программы. Основа – отражение света – относится к теме света в начальной школе (окружающий мир) и к разделу «Световые явления» курса физики основной школы.',
      body: [
        ['h2', 'Небольшой опыт'],
        ['p', 'Настоящее полупрозрачное зеркало не обязательно: прозрачная пластиковая пластина тоже немного отражает свет. Чем темнее в комнате, тем лучше видно.'],
        ['ol', [
          'Положите фонарик на стол и посветите на стену. Найдите <strong>световое пятно</strong> на стене.',
          'Поставьте прозрачную пластину между фонариком и стеной и держите её так, чтобы свет падал на пластину под наклоном (около 45 градусов). Посмотрите, осталось ли пятно на стене.',
          'Представьте, что пластина – приоткрытая дверь. Если сторона, которую вы видите со стороны фонарика, повёрнута влево, поставьте белый лист слева от пластины; если вправо – справа. Отодвиньте лист от пластины примерно на ширину ладони. Найдите на листе <strong>второе световое пятно</strong>. Оно гораздо слабее пятна на стене. Если его не видно, медленно двигайте лист вокруг пластины, пока не найдёте.',
          'Поворачивайте пластину совсем понемногу и смотрите, какое из двух пятен сдвигается. Если пятно уходит за край листа, передвиньте лист вслед за ним.',
        ]],
        ['note', '<strong>Безопасность</strong>: используйте пластиковую пластину, а не осколок стекла, который может разбиться. Не направляйте свет фонарика или свет, отражённый пластиной, в глаза людям. Не используйте лазерную указку.'],

        ['h2', 'Что произошло'],
        ['p', 'Один пучок света на пластине разделился на два. Бо́льшая часть <strong>прошла сквозь</strong> пластину и прямо дошла до стены, а часть <strong>отразилась</strong> от поверхности пластины и попала на лист рядом. Даже предмет, который выглядит прозрачным, пропускает не весь свет.'],
        ['img', {
          src: '/img/learn/beam-splitter-ru.svg',
          alt: 'Рисунок: пучок света, пришедший слева, попадает на полупрозрачное зеркало, поставленное под углом 45 градусов, и разделяется на два пучка. Часть света проходит сквозь зеркало и идёт дальше вправо по прямой, а часть отражается и поворачивает вверх. Два получившихся пучка нарисованы тоньше, чем падающий.',
          w: 640,
          h: 300,
        }],
        ['p', 'Когда пластину поворачивают, двигается только пятно на листе, а пятно на стене почти остаётся на месте. Отражённый свет следует за положением пластины, а прошедший свет продолжает идти в прежнем направлении.'],
        ['p', 'Каждая поверхность стекла или прозрачного пластика отражает около 4 % света, падающего почти прямо. У пластины две поверхности, передняя и задняя, так что в сумме получается около 8 %, а при наклонном падении чуть больше. Поэтому пятно на листе такое слабое. Одно отражение происходит от передней поверхности, другое от задней, но в пятне от фонарика они почти совпадают и выглядят как одно.'],
        ['p', '<strong>Оконное стекло ночью.</strong> То же самое можно наблюдать каждый вечер. Если ночью смотреть на окно из комнаты с включённым светом, в стекле видно себя. Днём стекло отражает так же, но свет, идущий снаружи, гораздо ярче и заглушает слабое отражение.'],

        ['h2', 'Настоящие полупрозрачные зеркала'],
        ['p', 'Хотя зеркало называется полупрозрачным, оно не мутное, как матовое стекло. Через такую пластину чётко видно то, что находится за ней, и в то же время она отражает, как зеркало.'],
        ['p', 'Лабораторные полупрозрачные зеркала делают, нанося на стеклянную пластину очень тонкий слой металла или накладывая друг на друга несколько прозрачных плёнок. Толщиной и материалом слоёв задают соотношение отражённого и прошедшего света. Чаще всего делят пополам (50:50), но бывают и намеренно неравные, например 70:30 или 90:10. Поскольку прибор делит (по-английски split) пучок света (beam), по-английски он называется beam splitter, то есть светоделитель.'],
        ['p', 'Как бы свет ни делился, новый свет не появляется. <strong>Прошедший свет, отражённый свет и небольшая часть света, поглощённая пластиной, в сумме равны падающему свету.</strong> Поэтому оба получившихся пучка слабее падающего. У полупрозрачного зеркала 50:50 каждый пучок имеет примерно половину первоначальной яркости.'],
        ['h3', 'Где это применяют'],
        ['ul', [
          '<strong>Телесуфлёр</strong>: устройство, позволяющее ведущему новостей читать текст и при этом смотреть в камеру. Стекло, поставленное под наклоном перед объективом камеры, отражает к ведущему буквы с экрана, расположенного ниже. Камера стоит за стеклом и снимает ведущего светом, прошедшим сквозь стекло.',
          '<strong>Зеркало, прозрачное с одной стороны</strong>: стекло с тонким слоем металла помещают между светлой и тёмной комнатами. В светлой комнате отражение собственного света гораздо ярче, и стекло выглядит как зеркало; в тёмной комнате ярче свет, пришедший с той стороны, и стекло выглядит как окно. Принцип тот же, что у ночного оконного стекла.',
          '<strong>Проекционный дисплей на лобовом стекле автомобиля (head-up display)</strong>: проецирует на лобовое стекло такие данные, как скорость. Стекло отражает этот свет к водителю, а свет, идущий от дороги, свободно проходит сквозь него.',
          '<strong>Интерферометр</strong>: если разделить свет полупрозрачным зеркалом на два пучка, пустить их по разным путям, а потом снова свести, можно заметить даже очень малое изменение длины одного из путей. Именно таким интерферометром является LIGO, впервые зарегистрировавший гравитационные волны 14 сентября 2015 года. Каждое из двух его плеч имеет длину 4 км.',
        ]],

        ['h2', 'В игре'],
        ['p', 'Световая головоломка PRISM от A Driven впервые вводит полупрозрачные зеркала в главе 2 «Split» (разделение). Как и зеркало, полупрозрачное зеркало стоит по диагонали в одной клетке сетки, и при нажатии оно переключается между видами «/» и «\\». Чтобы отличать его от обычного зеркала, оно нарисовано двумя линиями.'],
        ['p', 'Когда свет попадает на полупрозрачное зеркало, он становится двумя лучами. Один <strong>идёт дальше прямо</strong> в прежнем направлении, другой <strong>поворачивает на 90 градусов</strong>, как при встрече с обычным зеркалом такого же вида. Цвет обоих лучей такой же, как у падающего света. При нажатии меняется только сторона, в которую поворачивает луч, а прямой луч остаётся прежним. Так же и в опыте: пятно на стене не двигалось, когда пластину поворачивали.'],
        ['img', {
          src: '/img/optics/en-ch2.webp',
          alt: 'Карточка с принципом главы 2 «Split» (разделение) игры PRISM (на английском, как в игре). На поле «Before tap» (до нажатия) полупрозрачное зеркало вида «\\» делит зелёный луч источника слева на два: один идёт прямо вправо, другой поворачивает вниз. Кристалл наверху не горит. На поле «After tap» (после нажатия) полупрозрачное зеркало переключилось на вид «/»: прямой луч не изменился, а второй теперь идёт вверх и зажигает зелёный кристалл. Внизу даны краткое объяснение полупрозрачных зеркал и правило игры.',
          w: 680,
          h: 1052,
        }],
        ['p', 'Лучей становится больше, поэтому один источник света может зажечь несколько кристаллов. После одного полупрозрачного зеркала свет разветвляется на два луча, а если один из них пройдёт ещё через одно такое зеркало, получится три. Все 32 поля главы 2 задают один и тот же вопрос: «Где нужно разделить этот свет, чтобы он дошёл до всех кристаллов?» На некоторых полях стоят стены. Стена поглощает упавший на неё свет, и луч на ней заканчивается.'],
        ['p', '<a href="/play/">Пробная версия в браузере</a> доходит только до главы 1, где есть одни зеркала (игра на английском языке). Полупрозрачные зеркала часто встречаются в <a href="/ru/daily/">головоломке дня</a>, где каждый день появляются три новых поля, а также на втором поле печатного листа с заданиями ниже. На уроке попросите учеников нарисовать <em>до</em> нажатия: «На сколько лучей разделится свет и куда дойдёт каждый?»'],
      ],
      check: [
        {
          q: 'Полупрозрачное зеркало отражает 30 % падающего света. Если не учитывать свет, поглощённый пластиной, какой процент света проходит сквозь него?',
          a: '70 %. Сумма прошедшего и отражённого света должна равняться падающему свету, поэтому 100 % - 30 % = 70 %. На самом деле пластина немного поглощает свет, так что света проходит чуть меньше.',
        },
        {
          q: 'Ночью в комнате с включённым светом в оконном стекле видно себя. Почему днём это почти не заметно?',
          a: 'Стекло отражает часть света одинаково и днём, и ночью. Днём свет, проходящий сквозь стекло снаружи, гораздо ярче, и слабое отражение незаметно. Ночью на улице темно, и остаётся только отражённое изображение вас самих.',
        },
        {
          q: 'В PRISM луч, идущий вправо, встречает полупрозрачное зеркало вида «\\». Что произойдёт? А если нажать на зеркало один раз?',
          a: 'Свет разделится на два луча: один продолжит идти вправо, другой повернёт вниз. После одного нажатия зеркало примет вид «/»: луч, идущий вправо, не изменится, а поворачивающий луч пойдёт вверх.',
        },
      ],
      differs: [
        'Оба луча, вышедшие из настоящего полупрозрачного зеркала, слабее падающего света. Игра яркость света не учитывает: сколько бы раз свет ни делился, каждый получившийся луч полностью зажигает кристалл.',
        'У настоящих полупрозрачных зеркал соотношение деления зависит от изделия, а также немного меняется с углом падения света и его цветом. Пластина ещё и немного поглощает свет. Полупрозрачное зеркало в игре делит свет любого цвета всегда одинаково: на один прямой луч и один повёрнутый.',
        'У настоящей пластины есть толщина, поэтому на задней поверхности возникает ещё одно слабое отражение, а свет, прошедший наискось, немного смещается вбок. В игре свет делится на два луча точно в центре клетки.',
        'В реальности полупрозрачное зеркало можно поставить под любым углом. В игре, как и у зеркала, всего два положения, «/» и «\\», поэтому повёрнутый луч всегда расходится с прямым на 90 градусов.',
        'В реальности, если разделённый свет снова свести в одном месте, могут появиться чередующиеся светлые и тёмные интерференционные полосы; интерферометр использует именно это. В игре интерференции нет.',
      ],
    },
  },
};
