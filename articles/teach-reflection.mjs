/**
 * 수업안 「게임으로 빛의 반사 가르치기: 20분 수업」.
 *
 * 왜 이 글인가: 2026-11-24 AI 답변 기록(prism 저장소 docs/ai-answers/)에서 「how to teach reflection of light with a
 * game」(14번)의 출처가 전부 수업 활동 모음 글(Science Buddies, education.com, study.com 등)이었고, 우리 사이트에는
 * 수업 순서를 적은 글이 없었다. 개념 페이지(`/learn/reflection/`)는 「무엇인가」를, 이 글은 「수업에서 어떻게」를 맡는다.
 * 처음에는 한국어·영어만 썼다(학습지가 두 언어에만 있었다).
 * 2026-12-03: 일본어·중국어(간체)를 더했다. 학습지 reflection-basics도 같은 날 ja·zh-Hans가 생긴다.
 * 대상 학년은 일본 小3「光と音の性質」·中1「光の反射・屈折」, 중국 小学科学「光」·初中物理 八年级「光现象」의 빛의 반사에
 * 「つながる/对应」 수준으로만 이었다. 학습지 링크(reflection-basics, reflection-two-mirrors)는 같은 날 생긴 ja·zh 학습지 제목으로 단다.
 *
 * 사실 확인: 체험판 `/play/`는 1챕터 14판, 회원가입 없음(learn/reflection.mjs 머리 주석과 같은 근거).
 * 학습지 `reflection-basics`는 한·영, 2쪽 + 정답 1쪽. 가격과 스토어 버튼은 넣지 않는다(수업에는 체험판이면 된다).
 * 2026-12-03: 스페인어·프랑스어를 더했다. 한국 교육과정 단원은 스페인 LOMLOE(초등 5·6학년 Conocimiento del Medio,
 * ESO Física y Química)와 프랑스 cycle 3 Sciences et technologie·cycle 4 Physique-chimie(반사 법칙은 seconde)로
 * 「관련」 수준에서 바꿨다. 「중학교」 표시는 es ESO, fr Collège. 그림 블록은 없다. 체험판이 영어로 뜬다고 한 번 밝혔다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 교육과정은 인도네시아 Kurikulum Merdeka(IPAS fase C·IPA fase D),
 * 독일 Sachunterricht·Physik Sek. I(주마다 다르다고 밝힘), 브라질 BNCC Ciências(코드 없이)로 「관련」 수준. 「중학교」 표시는 id SMP, de Sek. I,
 * pt-BR Anos finais. 학습지 링크 제목은 같은 날 다른 작업이 옮기는 학습지 제목과 다를 수 있다(이 글을 쓸 때 아직 없었다). id 따옴표는 “ ”.
 */

const SLUG = 'teach-reflection';
const DATE = '2026-11-24';
const UPDATED = '2026-12-03';

const TEXT = {
  ko: {
    title: '게임으로 빛의 반사 가르치기: 20분 수업안',
    navTitle: '빛의 반사 20분 수업안',
    desc: '손거울 실험 5분, 빛 퍼즐 게임으로 반사 방향 예측하기 8분, 그림으로 정리 5분, 확인 2분. 초등 5~6학년과 중학교 1학년이 쓸 수 있는 빛의 반사 수업안입니다. 준비물과 발문, 흔한 오개념까지 담았습니다.',
    lead: '빛의 반사는 손으로 해 보면 금방 이해되지만, 「반사된 빛이 어디로 갈지 <strong>예측</strong>하기」는 연습이 필요합니다. 이 수업안은 그 예측을 게임으로 여러 번 반복하게 합니다. 쓰는 게임은 에이드리븐(A Driven)이 만든 빛 퍼즐 PRISM의 1챕터로, 브라우저에서 설치나 회원가입 없이 바로 열립니다.',
    dateLabel: '2026년 11월 24일',
    body: [
      ['h2', '한눈에 보기'],
      ['table', [
        ['항목', '내용'],
        ['대상', '초등 5~6학년 「빛의 성질」, 중학교 1학년 「빛과 파동」 도입'],
        ['시간', '20분 (한 차시 안에 넣거나 앞 20분으로)'],
        ['목표', '빛은 곧게 나아가다 거울에서 방향을 바꾼다는 것을 알고, 거울의 방향을 보고 반사된 빛의 방향을 예측한다'],
        ['준비물', '모둠마다 손거울 1개와 손전등 1개, 태블릿이나 컴퓨터 1대(브라우저), 인쇄한 학습지'],
      ]],
      ['h2', '흐름'],
      ['table', [
        ['시간', '활동', '교사가 할 일'],
        ['0~5분', '손거울 실험: 거울을 눕혀 놓고 손전등을 비춰 천장의 빛 점을 찾는다. 손전등을 기울이고, 거울을 기울여 본다', '「빛 점은 왜 생겼을까?」 「거울을 기울이면 빛 점은 어디로 갈까?」를 하기 전에 먼저 묻는다'],
        ['5~13분', '게임으로 예측하기: 짝과 함께 PRISM 1챕터를 푼다. 한 사람이 탭하기 전에 다른 사람이 「빛이 위로/아래로 꺾인다」를 말한다', '맞힌 횟수를 세게 한다. 막힌 모둠에는 「빛이 지금 어디서 멈추는지 손가락으로 따라가 봐」라고만 말한다'],
        ['13~18분', '그림으로 정리: 학습지 앞면 판 하나에 빛의 길을 연필로 그린다. 중학교는 법선을 그리고 입사각과 반사각을 표시한다', '두세 모둠의 그림을 화면에 띄워 「빛은 곧게 가다가 거울에서만 꺾인다」를 함께 말로 정리한다'],
        ['18~20분', '확인: 출구 질문 하나에 답을 쓴다', '아래 「출구 질문」 가운데 하나를 칠판에 쓴다'],
      ]],
      ['h2', '준비'],
      ['ul', [
        '<a href="/play/">PRISM 체험판</a>을 미리 열어 두세요. 1챕터 14판이 들어 있고, 앞의 판일수록 쉽습니다. 처음 4~5판이면 이 수업에 충분합니다.',
        '학습지는 <a href="/worksheets/reflection-basics/">「거울로 빛 보내기」(초등용, 정답지 포함)</a>를 씁니다. 흑백으로 인쇄해도 빛의 색이 도형으로 표시되어 구별됩니다.',
        '개념 설명이 더 필요하면 <a href="/learn/reflection/">빛의 반사 개념 페이지</a>에 손거울 실험과 반사 법칙, 확인 문제가 있습니다.',
      ]],
      ['note', '<strong>안전</strong>: 손전등 빛이나 거울에 반사된 빛을 친구의 눈에 비추지 않게 미리 약속합니다. 금이 간 거울은 쓰지 않습니다.'],
      ['h2', '왜 게임을 쓰나'],
      ['p', '손거울 실험은 「반사가 일어난다」는 것을 보여 주지만, 한 번 해 보면 끝납니다. 게임에서는 거울을 탭할 때마다 빛의 길이 즉시 바뀌므로, 「예측하고 확인하기」를 몇 분 안에 수십 번 반복할 수 있습니다. 판마다 정답이 하나뿐이라 우연히 풀리지 않고, 틀리면 빛이 어디서 어긋났는지 화면에 그대로 보입니다.'],
      ['p', '게임은 실제보다 단순합니다. 빛은 위·아래·왼쪽·오른쪽으로만 가고, 거울은 「/」와 「\\」 두 자세만 있어 빛은 언제나 90도 꺾입니다. 수업 마지막에 「실제 거울은 어떤 각도든 들어온 각과 같은 각으로 반사한다」를 꼭 짚어 주세요.'],
      ['h2', '흔한 오개념과 짚어 줄 말'],
      ['ul', [
        '<strong>「빛은 거울 속으로 들어간다」</strong>: 거울을 손으로 가리면 천장의 빛 점이 사라지는 것을 보여 줍니다. 빛은 거울 표면에서 되돌아 나옵니다.',
        '<strong>「눈에서 무언가가 나가서 물체를 본다」</strong>: 물체에서 반사된 빛이 눈으로 들어오기 때문에 보인다고 정리합니다. 불을 끄면 보이지 않는 것이 근거입니다.',
        '<strong>(중학교) 「각도는 거울면에서 잰다」</strong>: 입사각과 반사각은 거울면이 아니라 법선에서 잽니다. 학습지에 법선을 먼저 그리게 하면 줄어듭니다.',
      ]],
      ['h2', '출구 질문'],
      ['ol', [
        '손전등 빛을 거울에 똑바로(수직으로) 비추면 반사된 빛은 어디로 갈까요? (정답: 온 길로 그대로 되돌아온다)',
        '게임에서 오른쪽으로 가던 빛이 「/」 거울을 만나면 어느 쪽으로 갈까요? (정답: 위)',
        '(중학교) 입사각이 40도이면 반사각은 몇 도인가요? (정답: 40도)',
      ]],
      ['h2', '더 하고 싶다면'],
      ['ul', [
        '빠른 모둠: 체험판 1챕터의 뒤쪽 판, 또는 학습지 <a href="/worksheets/reflection-two-mirrors/">「거울 두 장으로 빛 돌리기」</a>(잠망경 원리).',
        '다음 차시: 반투명 거울과 프리즘으로 이어지는 순서는 <a href="/optics/">교사용 안내 글(일곱 챕터)</a>에 있습니다.',
      ]],
    ],
  },

  en: {
    title: 'How to teach reflection of light with a game: a 20-minute lesson plan',
    navTitle: 'Teaching reflection: 20-minute lesson',
    desc: 'A 20-minute lesson on reflection of light for ages 9 to 12: a 5-minute mirror and flashlight demo, 8 minutes predicting reflected beams in a free browser puzzle game, 5 minutes drawing ray paths, and a 2-minute exit question. Materials, questions to ask and common misconceptions included.',
    lead: 'Students get the idea of reflection quickly once they try it with a mirror, but <strong>predicting</strong> where reflected light will go takes practice. This lesson uses a puzzle game to make students predict, check and predict again many times in a few minutes. The game is chapter 1 of PRISM, a light puzzle by A Driven, which opens in a web browser with nothing to install and no sign-up.',
    dateLabel: 'November 24, 2026',
    body: [
      ['h2', 'At a glance'],
      ['table', [
        ['Item', 'Details'],
        ['For', 'Ages 9 to 12 (KS2 Light, NGSS 4-PS4-2); also works as an opener at ages 11 to 14 (KS3 Light waves, MS-PS4-2)'],
        ['Time', '20 minutes'],
        ['Goal', 'Students know that light travels in straight lines and changes direction at a mirror, and can predict which way a reflected beam will go from the way a mirror faces'],
        ['You need', 'Per group: one hand mirror, one flashlight (torch) and one tablet or computer with a browser; printed worksheets'],
      ]],
      ['h2', 'Lesson flow'],
      ['table', [
        ['Time', 'Students', 'Teacher'],
        ['0 to 5 min', 'Mirror demo: lay a mirror flat, shine a flashlight on it and find the bright spot on the ceiling. Tilt the flashlight, then tilt the mirror', 'Ask before each step: "Why is there a spot?" "If we tilt the mirror, where will the spot go?"'],
        ['5 to 13 min', 'Predict with the game: in pairs, play PRISM chapter 1. Before one partner taps a mirror, the other says "the beam will turn up" or "down"', 'Have pairs count correct predictions. If a pair is stuck, only say: "Follow the beam with your finger. Where does it stop now?"'],
        ['13 to 18 min', 'Draw it: on the worksheet, trace the path of light on one board in pencil. Older students draw the normal and mark the angles of incidence and reflection', 'Show two or three drawings to the class and agree together: "Light goes straight, and only turns at a mirror."'],
        ['18 to 20 min', 'Check: write an answer to one exit question', 'Put one of the exit questions below on the board'],
      ]],
      ['h2', 'Before the lesson'],
      ['ul', [
        'Open the <a href="/play/">PRISM browser demo</a>. It has all 14 boards of chapter 1, easiest first. The first four or five are plenty for this lesson.',
        'Print the worksheet <a href="/en/worksheets/reflection-basics/">Steering Light with Mirrors</a> (two A4 pages plus an answer key). Colors are also marked with shapes, so it works on a black and white printer.',
        'For background, the <a href="/en/learn/reflection/">reflection of light concept page</a> has the mirror experiment, the law of reflection and check questions.',
      ]],
      ['note', '<strong>Safety:</strong> agree beforehand that nobody shines a flashlight, or light bounced off a mirror, into anyone\'s eyes. Do not use cracked mirrors.'],
      ['h2', 'Why use a game?'],
      ['p', 'The mirror demo shows that reflection happens, but once you have seen it, it is done. In the game, every tap changes the beam\'s path at once, so students can predict and check dozens of times in a few minutes. Each board has exactly one solution, so nothing is solved by luck, and when a prediction is wrong the screen shows exactly where the beam went instead.'],
      ['p', 'The game is simpler than real light. Beams only travel up, down, left or right, and a mirror has only two positions, "/" and "\\", so light always turns through exactly 90 degrees. End the lesson by pointing out that a real mirror reflects light arriving at any angle, with the angle of reflection equal to the angle of incidence.'],
      ['h2', 'Common misconceptions and what to say'],
      ['ul', [
        '<strong>"Light goes into the mirror."</strong> Cover the mirror with a hand and the spot on the ceiling disappears. The light bounces off the surface.',
        '<strong>"Something comes out of our eyes so we can see."</strong> We see objects because light reflected from them enters our eyes. Turn off the lights and we cannot see them.',
        '<strong>(Older students) "Measure the angles from the mirror."</strong> Both angles are measured from the normal. Having students draw the normal first on the worksheet helps.',
      ]],
      ['h2', 'Exit questions'],
      ['ol', [
        'If you shine a flashlight straight at a mirror, at right angles, where does the reflected light go? (Answer: straight back the way it came.)',
        'In the game, a beam heading right meets a "/" mirror. Which way does it go? (Answer: up.)',
        '(Older students) The angle of incidence is 40 degrees. What is the angle of reflection? (Answer: 40 degrees.)',
      ]],
      ['h2', 'Extension'],
      ['ul', [
        'Fast finishers: the later boards of chapter 1, or the worksheet <a href="/en/worksheets/reflection-two-mirrors/">Light Around Corners</a> (how a periscope works).',
        'Next lessons: half-silvered mirrors and prisms follow in the same order as the game. See the <a href="/en/optics/">teacher\'s guide to all seven chapters</a>.',
      ]],
    ],
  },

  ja: {
    title: 'ゲームで教える光の反射：20分の授業案',
    navTitle: '光の反射 20分の授業案',
    desc: '手鏡の実験5分、光のパズルゲームで反射の向きを予想する8分、図でまとめる5分、確かめ2分。小学校3年「光と音の性質」や中学校1年「光の反射」で使える授業案です。準備物、発問、よくある誤った考えへの声かけも載せました。',
    lead: '光の反射は手鏡で試せばすぐにわかりますが、「反射した光がどこへ行くかを<strong>予想</strong>する」には練習が要ります。この授業案では、その予想をゲームで何度も繰り返します。使うのはA Drivenが作った光のパズルPRISMの第1章で、ブラウザで開けばインストールも会員登録もなしにすぐ遊べます。',
    dateLabel: '2026年11月24日',
    body: [
      ['h2', 'ひと目でわかる概要'],
      ['table', [
        ['項目', '内容'],
        ['対象', '小学校3年「光と音の性質」、中学校1年「光の反射・屈折」の導入'],
        ['時間', '20分（1単位時間の前半などに）'],
        ['ねらい', '光はまっすぐ進み、鏡で向きを変えることを知り、鏡の向きから反射した光の向きを予想できる'],
        ['準備物', '班ごとに手鏡1枚と懐中電灯1本、タブレットかパソコン1台（ブラウザ）、印刷した学習プリント'],
      ]],
      ['h2', '授業の流れ'],
      ['table', [
        ['時間', '子どもの活動', '先生の働きかけ'],
        ['0〜5分', '手鏡の実験：鏡を机にあおむけに置いて懐中電灯で照らし、天井にできる光の点を探す。懐中電灯を傾け、次に鏡を傾けてみる', 'やってみる前に「光の点はなぜできたのかな」「鏡を傾けると光の点はどこへ動くかな」と問う'],
        ['5〜13分', 'ゲームで予想：ペアでPRISMの第1章を解く。一人がタップする前に、もう一人が「光は上に曲がる」「下に曲がる」と言う', '当たった回数を数えさせる。つまずいたペアには「光がいまどこで止まっているか、指でたどってごらん」とだけ言う'],
        ['13〜18分', '図でまとめる：学習プリント表面の盤面ひとつに、光の道すじを鉛筆でかく。中学生は法線をかき、入射角と反射角を書き入れる', '2〜3班の図を画面に映し、「光はまっすぐ進み、鏡のところでだけ曲がる」をみんなで言葉にする'],
        ['18〜20分', '確かめ：出口の問いにひとつ答えを書く', '下の「出口の問い」からひとつを黒板に書く'],
      ]],
      ['h2', '準備'],
      ['ul', [
        '<a href="/play/">PRISMの体験版</a>を前もって開いておきましょう。第1章の14面が入っていて、前の面ほどやさしくなっています。この授業には最初の4〜5面で十分です。',
        '学習プリントは<a href="/ja/worksheets/reflection-basics/">「鏡で光を送ろう」（解答付き）</a>を使います。光の色は図形でも示されるので、白黒で印刷しても見分けられます。',
        'もっと説明が必要なら、<a href="/ja/learn/reflection/">光の反射の解説ページ</a>に手鏡の実験、反射の法則、確認問題があります。',
      ]],
      ['note', '<strong>安全</strong>：懐中電灯の光や鏡ではね返した光を、友だちの目に向けないよう前もって約束します。ひびの入った鏡は使いません。'],
      ['h2', 'なぜゲームを使うのか'],
      ['p', '手鏡の実験は「反射が起こる」ことを見せてくれますが、一度やれば終わりです。ゲームでは鏡をタップするたびに光の道すじがすぐに変わるので、「予想して確かめる」を数分で何十回も繰り返せます。どの面も答えはひとつだけなので偶然には解けず、間違えると光がどこでずれたのかが画面にそのまま見えます。'],
      ['p', 'ゲームは本物の光より単純です。光は上下左右にしか進まず、鏡は「/」と「\\」の2つの向きしかないので、光はいつも90度曲がります。授業の最後に「本物の鏡では、光がどんな角度で来ても、入ってきた角度と同じ角度で反射する」ことを必ず押さえてください。'],
      ['h2', 'よくある誤った考えと声かけ'],
      ['ul', [
        '<strong>「光は鏡の中に入っていく」</strong>：鏡を手でおおうと天井の光の点が消えることを見せます。光は鏡の表面ではね返っています。',
        '<strong>「目から何かが出て物を見ている」</strong>：物ではね返った光が目に入るから見える、とまとめます。明かりを消すと見えなくなることが手がかりです。',
        '<strong>（中学校）「角度は鏡の面からはかる」</strong>：入射角と反射角は鏡の面ではなく法線からはかります。プリントで先に法線をかかせると減ります。',
      ]],
      ['h2', '出口の問い'],
      ['ol', [
        '懐中電灯の光を鏡にまっすぐ（垂直に）当てると、反射した光はどこへ行くでしょう。（答え：来た道をそのまま戻る）',
        'ゲームで右へ進む光が「/」の鏡に当たると、どちらへ進むでしょう。（答え：上）',
        '（中学校）入射角が40度のとき、反射角は何度でしょう。（答え：40度）',
      ]],
      ['h2', 'もっとやりたいときは'],
      ['ul', [
        '早く終わった班：体験版第1章の後半の面、または学習プリント<a href="/ja/worksheets/reflection-two-mirrors/">「2枚の鏡で光を曲げよう」</a>（潜望鏡のしくみ）。',
        '次の時間：ハーフミラーやプリズムへ続く順番は、<a href="/ja/optics/">先生向けの案内（7つの章）</a>にあります。',
      ]],
    ],
  },

  'zh-Hans': {
    title: '用游戏教光的反射：20 分钟教案',
    navTitle: '光的反射 20 分钟教案',
    desc: '小镜子实验 5 分钟，用光线解谜游戏预测反射方向 8 分钟，画图整理 5 分钟，检测 2 分钟。适用于小学科学“光”的内容和初中物理八年级“光的反射”，附准备材料、提问和常见错误认识的应对。',
    lead: '光的反射用小镜子一试就懂，但要<strong>预测</strong>反射光会去哪里，需要练习。这份教案用游戏让学生反复预测。使用的是 A Driven 制作的光线解谜游戏 PRISM 第 1 章，在浏览器里直接打开，无需安装，也无需注册。',
    dateLabel: '2026年11月24日',
    body: [
      ['h2', '概览'],
      ['table', [
        ['项目', '内容'],
        ['对象', '小学科学“光”的内容；初中物理八年级“光现象”中光的反射的导入'],
        ['时间', '20 分钟（可放在一节课的前 20 分钟）'],
        ['目标', '知道光沿直线传播、遇到镜子会改变方向，能根据镜子的朝向预测反射光的方向'],
        ['准备', '每组 1 面小镜子、1 支手电筒、1 台平板或电脑（浏览器），以及打印好的学习单'],
      ]],
      ['h2', '教学流程'],
      ['table', [
        ['时间', '学生活动', '教师'],
        ['0～5 分钟', '镜子实验：把镜子平放在桌上，用手电筒照射，在天花板上找到亮点。先倾斜手电筒，再倾斜镜子', '动手前先问：“亮点是怎么来的？”“把镜子倾斜，亮点会移到哪里？”'],
        ['5～13 分钟', '用游戏预测：两人一组玩 PRISM 第 1 章。一人点击之前，另一人先说“光会向上拐”或“向下拐”', '让各组记下猜对的次数。卡住的组只提示一句：“用手指沿着光走一遍，看看它现在停在哪里。”'],
        ['13～18 分钟', '画图整理：在学习单正面选一道题，用铅笔画出光的路径。初中学生画出法线，标出入射角和反射角', '把两三组的图投到屏幕上，一起用语言归纳：“光沿直线走，只在镜子处拐弯。”'],
        ['18～20 分钟', '检测：写下一道出门条的答案', '从下面的“出门条”中选一道写在黑板上'],
      ]],
      ['h2', '课前准备'],
      ['ul', [
        '提前打开 <a href="/play/">PRISM 体验版</a>。里面有第 1 章全部 14 关，越靠前越简单。这节课用前 4～5 关就够了。',
        '学习单用<a href="/zh-Hans/worksheets/reflection-basics/">“用镜子送光”（含答案）</a>。光的颜色同时用形状表示，黑白打印也能分清。',
        '需要更多讲解时，<a href="/zh-Hans/learn/reflection/">光的反射知识页</a>里有镜子实验、反射定律和练习题。',
      ]],
      ['note', '<strong>安全</strong>：事先约定不把手电筒的光或镜子反射的光照向别人的眼睛。不要使用有裂纹的镜子。'],
      ['h2', '为什么用游戏'],
      ['p', '镜子实验能让学生看到“反射会发生”，但做一次就结束了。在游戏里，每点一次镜子，光路立刻改变，几分钟内就能把“预测再验证”重复几十次。每关只有一个答案，不会碰运气解开；猜错时，屏幕上能直接看到光在哪里走偏了。'],
      ['p', '游戏比真实的光简单。光只向上、下、左、右传播，镜子只有“/”和“\\”两种摆法，所以光总是拐 90 度。下课前一定要指出：真实的镜子不论光从什么角度射来，反射角都等于入射角。'],
      ['h2', '常见错误认识与应对'],
      ['ul', [
        '<strong>“光进到镜子里去了”</strong>：用手遮住镜子，天花板上的亮点就消失了。光是在镜面上被反射回来的。',
        '<strong>“眼睛发出某种东西才看见物体”</strong>：归纳为物体反射的光进入眼睛，我们才看见它。关灯后就看不见，这就是证据。',
        '<strong>（初中）“角度从镜面量起”</strong>：入射角和反射角都从法线量起，不是从镜面。让学生先在学习单上画出法线，这类错误会减少。',
      ]],
      ['h2', '出门条'],
      ['ol', [
        '手电筒的光垂直照到镜子上，反射光会去哪里？（答案：沿原路返回）',
        '游戏里向右走的光遇到“/”镜子，会往哪个方向走？（答案：向上）',
        '（初中）入射角是 40 度，反射角是多少度？（答案：40 度）',
      ]],
      ['h2', '拓展'],
      ['ul', [
        '做得快的小组：体验版第 1 章靠后的关卡，或学习单<a href="/zh-Hans/worksheets/reflection-two-mirrors/">“用两面镜子让光转弯”</a>（潜望镜的原理）。',
        '后续课时：半透镜、棱镜等内容的顺序见<a href="/zh-Hans/optics/">教师指南（七个章节）</a>。',
      ]],
    ],
  },
  es: {
    title: 'Cómo enseñar la reflexión de la luz con un juego: plan de clase de 20 minutos',
    navTitle: 'Reflexión de la luz: clase de 20 minutos',
    desc: '5 minutos de experimento con un espejo de mano, 8 minutos prediciendo la dirección de la luz reflejada con un juego de puzles de luz, 5 minutos para resumirlo con un dibujo y 2 minutos de comprobación. Un plan de clase sobre la reflexión de la luz para 5.º y 6.º de primaria y 1.º de ESO, con materiales, preguntas para plantear y los errores de concepto más habituales.',
    lead: 'La reflexión de la luz se entiende enseguida cuando la pruebas con las manos, pero <strong>predecir</strong> hacia dónde irá la luz reflejada requiere práctica. Este plan de clase hace repetir esa predicción muchas veces con un juego. El juego es el capítulo 1 de PRISM, un puzle de luz creado por A Driven, que se abre directamente en el navegador sin instalar nada ni registrarse (el juego está en inglés).',
    dateLabel: '24 de noviembre de 2026',
    body: [
      ['h2', 'De un vistazo'],
      ['table', [
        ['Aspecto', 'Detalle'],
        ['Para quién', 'Introducción a la luz y sus propiedades en 5.º y 6.º de primaria (Conocimiento del Medio Natural, Social y Cultural) y a la luz en 1.º de ESO (se relaciona con Física y Química, 2.º y 3.º de ESO)'],
        ['Duración', '20 minutos (dentro de una sesión o como sus primeros 20 minutos)'],
        ['Objetivo', 'Saber que la luz avanza en línea recta y cambia de dirección en un espejo, y predecir la dirección de la luz reflejada a partir de la orientación del espejo'],
        ['Materiales', 'Por grupo: un espejo de mano, una linterna y una tableta u ordenador (con navegador); fichas impresas'],
      ]],
      ['h2', 'Desarrollo'],
      ['table', [
        ['Tiempo', 'Actividad', 'Qué hace el docente'],
        ['0 a 5 min', 'Experimento con el espejo: se deja el espejo tumbado, se ilumina con la linterna y se busca el punto de luz en el techo. Se inclina la linterna y luego el espejo', 'Antes de cada paso, preguntar: «¿Por qué aparece un punto de luz?» «Si inclinamos el espejo, ¿adónde irá el punto?»'],
        ['5 a 13 min', 'Predecir con el juego: por parejas, resolver el capítulo 1 de PRISM. Antes de que uno toque, el otro dice «la luz girará hacia arriba» o «hacia abajo»', 'Pedir que cuenten los aciertos. A una pareja atascada, decirle solo: «Sigue la luz con el dedo. ¿Dónde se detiene ahora?»'],
        ['13 a 18 min', 'Resumir con un dibujo: en un tablero del anverso de la ficha, trazar a lápiz el camino de la luz. En ESO, dibujar la normal y marcar el ángulo de incidencia y el de reflexión', 'Proyectar los dibujos de dos o tres grupos y formular juntos con palabras: «La luz va en línea recta y solo gira en un espejo»'],
        ['18 a 20 min', 'Comprobar: escribir la respuesta a una pregunta de salida', 'Escribir en la pizarra una de las «Preguntas de salida» de abajo'],
      ]],
      ['h2', 'Preparación'],
      ['ul', [
        'Abre antes la <a href="/play/">demo de PRISM</a>. Tiene los 14 tableros del capítulo 1, y los primeros son los más fáciles. Los 4 o 5 primeros bastan para esta clase.',
        'Usa la ficha <a href="/es/worksheets/reflection-basics/">«Guía la luz con espejos» (primaria, con soluciones)</a>. Aunque la imprimas en blanco y negro, los colores de la luz se distinguen porque también se marcan con formas.',
        'Si hace falta explicar más el concepto, la <a href="/es/learn/reflection/">página sobre la reflexión de la luz</a> tiene el experimento con el espejo de mano, la ley de la reflexión y preguntas de comprobación.',
      ]],
      ['note', '<strong>Seguridad</strong>: antes de empezar, hay que acordar que nadie dirija la luz de la linterna, ni la luz reflejada en un espejo, a los ojos de otra persona. No se usan espejos agrietados.'],
      ['h2', '¿Por qué usar un juego?'],
      ['p', 'El experimento con el espejo muestra que «la reflexión ocurre», pero una vez hecho, se acaba. En el juego, cada vez que tocas un espejo el camino de la luz cambia al instante, así que se puede «predecir y comprobar» decenas de veces en pocos minutos. Cada tablero tiene una sola solución, así que nada se resuelve por casualidad, y si te equivocas la pantalla muestra exactamente dónde se desvió la luz.'],
      ['p', 'El juego es más simple que la realidad. La luz solo va hacia arriba, abajo, la izquierda o la derecha, y un espejo solo tiene dos posiciones, «/» y «\\», así que la luz siempre gira 90°. Al final de la clase, no olvides señalar que «un espejo real refleja la luz que llega con cualquier ángulo, con el mismo ángulo con el que llegó».'],
      ['h2', 'Errores de concepto habituales y qué decir'],
      ['ul', [
        '<strong>«La luz entra en el espejo»</strong>: tapa el espejo con la mano y el punto de luz del techo desaparece. La luz rebota en la superficie del espejo.',
        '<strong>«De los ojos sale algo y por eso vemos los objetos»</strong>: vemos porque la luz reflejada por los objetos entra en nuestros ojos. La prueba: si apagamos la luz, no los vemos.',
        '<strong>(ESO) «Los ángulos se miden desde el espejo»</strong>: el ángulo de incidencia y el de reflexión se miden desde la normal, no desde la superficie del espejo. Pedir que dibujen primero la normal en la ficha ayuda a evitar este error.',
      ]],
      ['h2', 'Preguntas de salida'],
      ['ol', [
        'Si apuntas la linterna recta (perpendicular) a un espejo, ¿adónde va la luz reflejada? (Respuesta: vuelve por el mismo camino por el que llegó)',
        'En el juego, una luz que va hacia la derecha encuentra un espejo «/». ¿Hacia dónde va? (Respuesta: hacia arriba)',
        '(ESO) Si el ángulo de incidencia es de 40°, ¿cuánto mide el ángulo de reflexión? (Respuesta: 40°)',
      ]],
      ['h2', 'Para ir más allá'],
      ['ul', [
        'Grupos rápidos: los últimos tableros del capítulo 1 de la demo, o la ficha <a href="/es/worksheets/reflection-two-mirrors/">«Gira la luz con dos espejos»</a> (el principio del periscopio).',
        'Próxima sesión: el orden para seguir con los espejos semitransparentes y los prismas está en la <a href="/es/optics/">guía para docentes (los siete capítulos)</a>.',
      ]],
    ],
  },

  fr: {
    title: 'Enseigner la réflexion de la lumière avec un jeu : une séance de 20 minutes',
    navTitle: 'Réflexion de la lumière : séance de 20 minutes',
    desc: '5 minutes d’expérience avec un miroir de poche, 8 minutes à prédire la direction de la lumière réfléchie avec un jeu de puzzle lumineux, 5 minutes pour récapituler par un schéma et 2 minutes de vérification. Une séance sur la réflexion de la lumière pour le CM2, la 6e et le début du collège, avec le matériel, les questions à poser et les idées fausses les plus courantes.',
    lead: 'La réflexion de la lumière se comprend vite quand on l’essaie avec les mains, mais <strong>prédire</strong> où ira la lumière réfléchie demande de l’entraînement. Cette séance fait répéter cette prédiction de nombreuses fois grâce à un jeu. Le jeu utilisé est le chapitre 1 de PRISM, un puzzle lumineux créé par A Driven, qui s’ouvre directement dans le navigateur, sans installation ni inscription (le jeu est en anglais).',
    dateLabel: '24 novembre 2026',
    body: [
      ['h2', 'En un coup d’œil'],
      ['table', [
        ['Élément', 'Contenu'],
        ['Public', 'CM2 et 6e, en lien avec « Sciences et technologie » (cycle 3 : sources de lumière, propagation rectiligne) ; en introduction au cycle 4, en lien avec la physique-chimie (« Des signaux pour observer et communiquer » : modèle du rayon lumineux). La loi de la réflexion n’est étudiée formellement qu’en seconde.'],
        ['Durée', '20 minutes (à l’intérieur d’une séance, ou en ouverture de séance)'],
        ['Objectif', 'Savoir que la lumière se propage en ligne droite et change de direction sur un miroir, et prédire la direction de la lumière réfléchie d’après l’orientation du miroir'],
        ['Matériel', 'Par groupe : un miroir de poche, une lampe de poche et une tablette ou un ordinateur (avec navigateur) ; des fiches imprimées'],
      ]],
      ['h2', 'Déroulement'],
      ['table', [
        ['Temps', 'Activité', 'Rôle de l’enseignant'],
        ['0 à 5 min', 'Expérience du miroir : poser le miroir à plat, l’éclairer avec la lampe et repérer la tache de lumière au plafond. Incliner la lampe, puis incliner le miroir', 'Avant chaque étape, demander : « Pourquoi y a-t-il une tache de lumière ? » « Si on incline le miroir, où ira la tache ? »'],
        ['5 à 13 min', 'Prédire avec le jeu : par deux, résoudre le chapitre 1 de PRISM. Avant que l’un touche un miroir, l’autre annonce « la lumière va tourner vers le haut » ou « vers le bas »', 'Faire compter les bonnes prédictions. À un binôme bloqué, dire seulement : « Suivez la lumière du doigt. Où s’arrête-t-elle maintenant ? »'],
        ['13 à 18 min', 'Récapituler par un schéma : sur un plateau au recto de la fiche, tracer au crayon le trajet de la lumière. Au collège, tracer la normale et noter l’angle d’incidence et l’angle de réflexion', 'Projeter les schémas de deux ou trois groupes et formuler ensemble : « La lumière va tout droit et ne tourne que sur un miroir. »'],
        ['18 à 20 min', 'Vérifier : écrire la réponse à une question de sortie', 'Écrire au tableau l’une des « Questions de sortie » ci-dessous'],
      ]],
      ['h2', 'Préparation'],
      ['ul', [
        'Ouvrez à l’avance la <a href="/play/">démo de PRISM</a>. Elle contient les 14 plateaux du chapitre 1, les premiers étant les plus faciles. Les 4 ou 5 premiers suffisent pour cette séance.',
        'Utilisez la fiche <a href="/fr/worksheets/reflection-basics/">« Guider la lumière avec des miroirs » (école élémentaire, corrigé inclus)</a>. Même imprimée en noir et blanc, les couleurs de la lumière se distinguent grâce aux formes.',
        'Pour expliquer davantage la notion, la <a href="/fr/learn/reflection/">page sur la réflexion de la lumière</a> propose l’expérience du miroir de poche, la loi de la réflexion et des questions de vérification.',
      ]],
      ['note', '<strong>Sécurité</strong> : convenez à l’avance que personne ne dirige la lumière de la lampe, ni la lumière réfléchie par un miroir, vers les yeux d’un camarade. N’utilisez pas de miroir fêlé.'],
      ['h2', 'Pourquoi utiliser un jeu ?'],
      ['p', 'L’expérience du miroir montre que « la réflexion se produit », mais une fois faite, elle est terminée. Dans le jeu, chaque fois qu’on touche un miroir, le trajet de la lumière change aussitôt : on peut donc « prédire et vérifier » des dizaines de fois en quelques minutes. Chaque plateau n’a qu’une seule solution, rien ne se résout par hasard, et en cas d’erreur l’écran montre exactement où la lumière s’est écartée du but.'],
      ['p', 'Le jeu est plus simple que la réalité. La lumière ne va que vers le haut, le bas, la gauche ou la droite, et un miroir n’a que deux positions, « / » et « \\ » : la lumière tourne donc toujours de 90°. À la fin de la séance, pensez à souligner qu’« un vrai miroir réfléchit la lumière quel que soit son angle d’arrivée, avec un angle de réflexion égal à l’angle d’incidence ».'],
      ['h2', 'Idées fausses courantes et quoi répondre'],
      ['ul', [
        '<strong>« La lumière entre dans le miroir »</strong> : cachez le miroir avec la main, et la tache au plafond disparaît. La lumière repart de la surface du miroir.',
        '<strong>« Quelque chose sort des yeux pour voir les objets »</strong> : on voit un objet parce que la lumière qu’il renvoie entre dans nos yeux. La preuve : quand on éteint la lumière, on ne le voit plus.',
        '<strong>(Collège) « Les angles se mesurent à partir du miroir »</strong> : l’angle d’incidence et l’angle de réflexion se mesurent à partir de la normale, pas de la surface du miroir. Faire tracer d’abord la normale sur la fiche limite cette erreur.',
      ]],
      ['h2', 'Questions de sortie'],
      ['ol', [
        'Si l’on éclaire un miroir bien en face (perpendiculairement) avec la lampe, où va la lumière réfléchie ? (Réponse : elle revient exactement par le même chemin)',
        'Dans le jeu, une lumière qui va vers la droite rencontre un miroir « / ». Où va-t-elle ? (Réponse : vers le haut)',
        '(Collège) Si l’angle d’incidence mesure 40°, combien mesure l’angle de réflexion ? (Réponse : 40°)',
      ]],
      ['h2', 'Pour aller plus loin'],
      ['ul', [
        'Groupes rapides : les derniers plateaux du chapitre 1 de la démo, ou la fiche <a href="/fr/worksheets/reflection-two-mirrors/">« Faire tourner la lumière avec deux miroirs »</a> (le principe du périscope).',
        'Séance suivante : la suite avec les miroirs semi-réfléchissants et les prismes est décrite dans le <a href="/fr/optics/">guide pour les enseignants (les sept chapitres)</a>.',
      ]],
    ],
  },
  id: {
    title: 'Cara mengajarkan pemantulan cahaya dengan gim: rencana pelajaran 20 menit',
    navTitle: 'Pemantulan cahaya: pelajaran 20 menit',
    desc: '5 menit percobaan dengan cermin tangan, 8 menit menebak arah cahaya pantul dengan gim teka-teki cahaya, 5 menit merangkum lewat gambar, dan 2 menit pengecekan. Rencana pelajaran pemantulan cahaya untuk kelas 5–6 SD dan kelas 7 SMP, lengkap dengan alat dan bahan, pertanyaan pemantik, serta miskonsepsi yang sering muncul.',
    lead: 'Pemantulan cahaya cepat dipahami kalau dicoba langsung dengan tangan, tetapi <strong>menebak</strong> ke mana cahaya pantul akan pergi perlu latihan. Rencana pelajaran ini membuat murid mengulang tebakan itu berkali-kali dengan sebuah gim. Gim yang dipakai adalah bab 1 PRISM, teka-teki cahaya buatan A Driven, yang langsung terbuka di peramban tanpa instalasi dan tanpa mendaftar (gimnya berbahasa Inggris).',
    dateLabel: '24 November 2026',
    body: [
      ['h2', 'Sekilas'],
      ['table', [
        ['Aspek', 'Isi'],
        ['Sasaran', 'Pengenalan cahaya dan sifat-sifatnya di kelas 5–6 SD (terkait IPAS fase C, Kurikulum Merdeka) dan pengenalan cahaya di kelas 7 SMP (terkait IPA fase D)'],
        ['Waktu', '20 menit (di dalam satu pertemuan, atau sebagai 20 menit pertamanya)'],
        ['Tujuan', 'Mengetahui bahwa cahaya merambat lurus lalu berbelok arah di cermin, dan menebak arah cahaya pantul dari arah cermin'],
        ['Alat dan bahan', 'Tiap kelompok: 1 cermin tangan, 1 senter, dan 1 tablet atau komputer (dengan peramban); lembar kerja yang sudah dicetak'],
      ]],
      ['h2', 'Alur'],
      ['table', [
        ['Waktu', 'Kegiatan', 'Yang dilakukan guru'],
        ['Menit 0–5', 'Percobaan cermin tangan: letakkan cermin mendatar, sorot dengan senter, lalu cari titik cahaya di langit-langit. Miringkan senternya, lalu miringkan cerminnya', 'Sebelum tiap langkah, tanyakan dulu: “Mengapa ada titik cahaya?” “Kalau cermin dimiringkan, ke mana titik cahayanya pergi?”'],
        ['Menit 5–13', 'Menebak dengan gim: berpasangan, selesaikan bab 1 PRISM. Sebelum yang satu mengetuk, yang lain mengatakan “cahayanya berbelok ke atas” atau “ke bawah”', 'Minta mereka menghitung tebakan yang benar. Kepada pasangan yang buntu, cukup katakan: “Ikuti cahayanya dengan jari. Sekarang berhenti di mana?”'],
        ['Menit 13–18', 'Merangkum lewat gambar: pada satu papan di halaman depan lembar kerja, gambar jalan cahaya dengan pensil. Untuk SMP, gambar garis normal dan tandai sudut datang dan sudut pantul', 'Tampilkan gambar dua atau tiga kelompok di layar, lalu rumuskan bersama dengan kata-kata: “Cahaya merambat lurus dan hanya berbelok di cermin”'],
        ['Menit 18–20', 'Mengecek: tulis jawaban untuk satu pertanyaan penutup', 'Tulis di papan tulis salah satu “Pertanyaan penutup” di bawah'],
      ]],
      ['h2', 'Persiapan'],
      ['ul', [
        'Buka dulu <a href="/play/">versi coba PRISM</a>. Isinya 14 papan bab 1, dan papan yang lebih awal lebih mudah. 4–5 papan pertama sudah cukup untuk pelajaran ini.',
        'Gunakan lembar kerja <a href="/id/worksheets/reflection-basics/">“Mengarahkan Cahaya dengan Cermin” (SD, dengan kunci jawaban)</a>. Walaupun dicetak hitam putih, warna cahaya tetap bisa dibedakan karena juga ditandai dengan bentuk.',
        'Kalau perlu penjelasan konsep lebih lanjut, <a href="/id/learn/reflection/">halaman konsep pemantulan cahaya</a> memuat percobaan cermin tangan, hukum pemantulan, dan soal latihan.',
      ]],
      ['note', '<strong>Keselamatan</strong>: sepakati sejak awal bahwa tidak ada yang menyorotkan cahaya senter, atau cahaya yang dipantulkan cermin, ke mata teman. Jangan memakai cermin yang retak.'],
      ['h2', 'Mengapa memakai gim?'],
      ['p', 'Percobaan cermin tangan menunjukkan bahwa “pemantulan terjadi”, tetapi setelah dicoba sekali, selesai. Di dalam gim, jalan cahaya langsung berubah setiap kali cermin diketuk, jadi “menebak lalu memeriksa” bisa diulang puluhan kali dalam beberapa menit. Setiap papan hanya punya satu jawaban sehingga tidak ada yang selesai secara kebetulan, dan kalau salah, layar memperlihatkan persis di mana cahaya meleset.'],
      ['p', 'Gimnya lebih sederhana daripada kenyataan. Cahaya hanya bergerak ke atas, bawah, kiri, atau kanan, dan cermin hanya punya dua posisi, “/” dan “\\”, sehingga cahaya selalu berbelok 90°. Di akhir pelajaran, jangan lupa tegaskan bahwa “cermin sungguhan memantulkan cahaya yang datang dari sudut berapa pun dengan sudut yang sama dengan sudut datangnya”.'],
      ['h2', 'Miskonsepsi yang sering muncul dan apa yang dikatakan'],
      ['ul', [
        '<strong>“Cahaya masuk ke dalam cermin”</strong>: tutup cermin dengan tangan, dan titik cahaya di langit-langit hilang. Cahaya memantul kembali dari permukaan cermin.',
        '<strong>“Ada sesuatu yang keluar dari mata sehingga kita melihat benda”</strong>: kita melihat benda karena cahaya yang dipantulkan benda masuk ke mata kita. Buktinya: kalau lampu dimatikan, benda tidak terlihat.',
        '<strong>(SMP) “Sudut diukur dari permukaan cermin”</strong>: sudut datang dan sudut pantul diukur dari garis normal, bukan dari permukaan cermin. Meminta murid menggambar garis normal lebih dulu di lembar kerja mengurangi kesalahan ini.',
      ]],
      ['h2', 'Pertanyaan penutup'],
      ['ol', [
        'Kalau senter disorotkan lurus (tegak lurus) ke cermin, ke mana cahaya pantulnya pergi? (Jawaban: kembali melalui jalan yang sama saat datang)',
        'Di dalam gim, cahaya yang bergerak ke kanan bertemu cermin “/”. Ke mana cahaya itu pergi? (Jawaban: ke atas)',
        '(SMP) Kalau sudut datangnya 40°, berapa sudut pantulnya? (Jawaban: 40°)',
      ]],
      ['h2', 'Kalau ingin lebih jauh'],
      ['ul', [
        'Kelompok yang cepat selesai: papan-papan akhir bab 1 versi coba, atau lembar kerja <a href="/id/worksheets/reflection-two-mirrors/">“Membelokkan Cahaya dengan Dua Cermin”</a> (prinsip periskop).',
        'Pertemuan berikutnya: urutan lanjutan ke cermin setengah tembus dan prisma ada di <a href="/id/optics/">panduan untuk guru (tujuh bab)</a>.',
      ]],
    ],
  },

  de: {
    title: 'Lichtreflexion mit einem Spiel unterrichten: eine 20-Minuten-Unterrichtseinheit',
    navTitle: 'Lichtreflexion: 20-Minuten-Einheit',
    desc: '5 Minuten Versuch mit dem Handspiegel, 8 Minuten die Richtung des reflektierten Lichts mit einem Lichtpuzzle-Spiel vorhersagen, 5 Minuten mit einer Zeichnung zusammenfassen und 2 Minuten Überprüfung. Eine Unterrichtseinheit zur Reflexion des Lichts für die Grundschule, Klasse 5/6 und Klasse 7, mit Material, Impulsfragen und den häufigsten Fehlvorstellungen.',
    lead: 'Die Reflexion des Lichts versteht man schnell, wenn man sie mit den Händen ausprobiert, aber <strong>vorherzusagen</strong>, wohin das reflektierte Licht geht, braucht Übung. Diese Unterrichtseinheit lässt diese Vorhersage mit einem Spiel viele Male wiederholen. Das Spiel ist Kapitel 1 von PRISM, einem Lichtpuzzle von A Driven, das sich direkt im Browser öffnet, ohne Installation und ohne Anmeldung (das Spiel ist auf Englisch).',
    dateLabel: '24. November 2026',
    body: [
      ['h2', 'Auf einen Blick'],
      ['table', [
        ['Punkt', 'Inhalt'],
        ['Zielgruppe', 'Einstieg in das Thema Licht und seine Eigenschaften im Sachunterricht der Grundschule bzw. in Klasse 5/6 und Einstieg in die Optik im Physikunterricht der Sekundarstufe I (etwa Klasse 7); die genaue Zuordnung hängt vom Lehrplan des jeweiligen Bundeslandes ab'],
        ['Dauer', '20 Minuten (innerhalb einer Stunde oder als ihre ersten 20 Minuten)'],
        ['Ziel', 'Wissen, dass sich Licht geradlinig ausbreitet und an einem Spiegel die Richtung ändert, und die Richtung des reflektierten Lichts aus der Stellung des Spiegels vorhersagen'],
        ['Material', 'Pro Gruppe: ein Handspiegel, eine Taschenlampe und ein Tablet oder Computer (mit Browser); ausgedruckte Arbeitsblätter'],
      ]],
      ['h2', 'Ablauf'],
      ['table', [
        ['Zeit', 'Aktivität', 'Aufgabe der Lehrkraft'],
        ['0–5 Min.', 'Versuch mit dem Handspiegel: Den Spiegel flach hinlegen, mit der Taschenlampe anleuchten und den Lichtfleck an der Decke suchen. Erst die Taschenlampe neigen, dann den Spiegel', 'Vor jedem Schritt zuerst fragen: „Warum entsteht ein Lichtfleck?“ „Wohin wandert der Lichtfleck, wenn wir den Spiegel neigen?“'],
        ['5–13 Min.', 'Mit dem Spiel vorhersagen: Zu zweit Kapitel 1 von PRISM lösen. Bevor die eine Person tippt, sagt die andere „das Licht biegt nach oben ab“ oder „nach unten“', 'Die richtigen Vorhersagen zählen lassen. Einem festgefahrenen Paar nur sagen: „Fahrt dem Licht mit dem Finger nach. Wo hört es jetzt auf?“'],
        ['13–18 Min.', 'Mit einer Zeichnung zusammenfassen: Auf einem Spielfeld auf der Vorderseite des Arbeitsblatts den Lichtweg mit Bleistift einzeichnen. In der Sekundarstufe I das Lot zeichnen und Einfallswinkel und Reflexionswinkel markieren', 'Die Zeichnungen von zwei oder drei Gruppen zeigen und gemeinsam in Worte fassen: „Licht geht geradeaus und knickt nur am Spiegel ab“'],
        ['18–20 Min.', 'Überprüfen: die Antwort auf eine Abschlussfrage aufschreiben', 'Eine der „Abschlussfragen“ unten an die Tafel schreiben'],
      ]],
      ['h2', 'Vorbereitung'],
      ['ul', [
        'Öffne vorher die <a href="/play/">Demo von PRISM</a>. Sie enthält die 14 Spielfelder von Kapitel 1, die ersten sind die leichtesten. Die ersten 4 bis 5 reichen für diese Einheit.',
        'Verwende das Arbeitsblatt <a href="/de/worksheets/reflection-basics/">„Licht mit Spiegeln lenken“ (Grundschule, mit Lösungen)</a>. Auch in Schwarz-Weiß gedruckt lassen sich die Lichtfarben unterscheiden, weil sie zusätzlich durch Formen gekennzeichnet sind.',
        'Wenn das Konzept genauer erklärt werden soll: Die <a href="/de/learn/reflection/">Seite zur Reflexion des Lichts</a> enthält den Versuch mit dem Handspiegel, das Reflexionsgesetz und Kontrollfragen.',
      ]],
      ['note', '<strong>Sicherheit</strong>: Vorher vereinbaren, dass niemand das Licht der Taschenlampe oder das von einem Spiegel reflektierte Licht in die Augen eines anderen richtet. Keine gesprungenen Spiegel verwenden.'],
      ['h2', 'Warum ein Spiel?'],
      ['p', 'Der Versuch mit dem Handspiegel zeigt, dass „Reflexion stattfindet“, aber hat man ihn einmal gemacht, ist er vorbei. Im Spiel ändert sich der Lichtweg sofort, sobald man einen Spiegel antippt, sodass man „vorhersagen und überprüfen“ in wenigen Minuten dutzende Male wiederholen kann. Jedes Spielfeld hat genau eine Lösung, also löst sich nichts zufällig, und wenn man sich irrt, zeigt der Bildschirm genau, wo das Licht abgewichen ist.'],
      ['p', 'Das Spiel ist einfacher als die Wirklichkeit. Das Licht geht nur nach oben, unten, links oder rechts, und ein Spiegel hat nur zwei Stellungen, „/“ und „\\“, daher knickt das Licht immer um 90° ab. Weise am Ende der Stunde unbedingt darauf hin, dass „ein echter Spiegel Licht aus jedem beliebigen Winkel reflektiert, und zwar im selben Winkel, in dem es eingefallen ist“.'],
      ['h2', 'Häufige Fehlvorstellungen und was man sagen kann'],
      ['ul', [
        '<strong>„Das Licht geht in den Spiegel hinein“</strong>: Verdecke den Spiegel mit der Hand, und der Lichtfleck an der Decke verschwindet. Das Licht wird an der Spiegeloberfläche zurückgeworfen.',
        '<strong>„Aus den Augen kommt etwas heraus, und so sehen wir Gegenstände“</strong>: Wir sehen Gegenstände, weil das von ihnen reflektierte Licht in unsere Augen fällt. Der Beleg: Wenn wir das Licht ausschalten, sehen wir sie nicht.',
        '<strong>(Sek. I) „Winkel werden vom Spiegel aus gemessen“</strong>: Einfallswinkel und Reflexionswinkel werden vom Lot aus gemessen, nicht von der Spiegeloberfläche. Wenn zuerst das Lot auf dem Arbeitsblatt gezeichnet wird, passiert dieser Fehler seltener.',
      ]],
      ['h2', 'Abschlussfragen'],
      ['ol', [
        'Wenn du die Taschenlampe gerade (senkrecht) auf einen Spiegel richtest, wohin geht das reflektierte Licht? (Antwort: Es kommt auf demselben Weg zurück, auf dem es kam)',
        'Im Spiel trifft Licht, das nach rechts läuft, auf einen „/“-Spiegel. Wohin geht es? (Antwort: nach oben)',
        '(Sek. I) Wenn der Einfallswinkel 40° beträgt, wie groß ist der Reflexionswinkel? (Antwort: 40°)',
      ]],
      ['h2', 'Wenn du weitermachen willst'],
      ['ul', [
        'Schnelle Gruppen: die späteren Spielfelder von Kapitel 1 der Demo oder das Arbeitsblatt <a href="/de/worksheets/reflection-two-mirrors/">„Licht mit zwei Spiegeln umlenken“</a> (das Prinzip des Periskops).',
        'Nächste Stunde: Wie es mit halbdurchlässigen Spiegeln und Prismen weitergeht, steht im <a href="/de/optics/">Leitfaden für Lehrkräfte (sieben Kapitel)</a>.',
      ]],
    ],
  },

  'pt-BR': {
    title: 'Como ensinar a reflexão da luz com um jogo: plano de aula de 20 minutos',
    navTitle: 'Reflexão da luz: aula de 20 minutos',
    desc: '5 minutos de experimento com um espelho de mão, 8 minutos prevendo a direção da luz refletida com um jogo de quebra-cabeça de luz, 5 minutos para resumir com um desenho e 2 minutos de verificação. Um plano de aula sobre a reflexão da luz para o 5º e o 6º ano e o 7º ano do Ensino Fundamental, com materiais, perguntas para fazer e as concepções equivocadas mais comuns.',
    lead: 'A reflexão da luz é entendida rapidamente quando você a experimenta com as mãos, mas <strong>prever</strong> para onde a luz refletida vai exige prática. Este plano de aula faz repetir essa previsão muitas vezes com um jogo. O jogo é o capítulo 1 de PRISM, um quebra-cabeça de luz criado pela A Driven, que abre direto no navegador, sem instalar nada e sem cadastro (o jogo está em inglês).',
    dateLabel: '24 de novembro de 2026',
    body: [
      ['h2', 'Visão geral'],
      ['table', [
        ['Item', 'Detalhe'],
        ['Para quem', 'Introdução à luz e suas propriedades no 5º e no 6º ano e à luz no 7º ano do Ensino Fundamental (relaciona-se com Ciências na BNCC, anos iniciais e anos finais)'],
        ['Duração', '20 minutos (dentro de uma aula ou como os seus primeiros 20 minutos)'],
        ['Objetivo', 'Saber que a luz se propaga em linha reta e muda de direção num espelho, e prever a direção da luz refletida a partir da posição do espelho'],
        ['Materiais', 'Por grupo: um espelho de mão, uma lanterna e um tablet ou computador (com navegador); folhas de atividades impressas'],
      ]],
      ['h2', 'Roteiro'],
      ['table', [
        ['Tempo', 'Atividade', 'O que o professor faz'],
        ['0 a 5 min', 'Experimento com o espelho: deitar o espelho, iluminá-lo com a lanterna e procurar o ponto de luz no teto. Inclinar a lanterna e depois o espelho', 'Antes de cada passo, perguntar: “Por que aparece um ponto de luz?” “Se inclinarmos o espelho, para onde vai o ponto?”'],
        ['5 a 13 min', 'Prever com o jogo: em duplas, resolver o capítulo 1 de PRISM. Antes de um tocar, o outro diz “a luz vai virar para cima” ou “para baixo”', 'Pedir que contem os acertos. Para uma dupla travada, dizer só: “Siga a luz com o dedo. Onde ela para agora?”'],
        ['13 a 18 min', 'Resumir com um desenho: num tabuleiro da frente da folha de atividades, traçar a lápis o caminho da luz. Nos anos finais, desenhar a reta normal e marcar o ângulo de incidência e o de reflexão', 'Projetar os desenhos de dois ou três grupos e formular juntos em palavras: “A luz vai em linha reta e só vira num espelho”'],
        ['18 a 20 min', 'Verificar: escrever a resposta para uma pergunta de saída', 'Escrever no quadro uma das “Perguntas de saída” abaixo'],
      ]],
      ['h2', 'Preparação'],
      ['ul', [
        'Abra antes a <a href="/play/">demo de PRISM</a>. Ela tem os 14 tabuleiros do capítulo 1, e os primeiros são os mais fáceis. Os 4 ou 5 primeiros bastam para esta aula.',
        'Use a folha de atividades <a href="/pt-BR/worksheets/reflection-basics/">“Guie a luz com espelhos” (anos iniciais, com gabarito)</a>. Mesmo impressa em preto e branco, as cores da luz se distinguem porque também são marcadas com formas.',
        'Se precisar explicar mais o conceito, a <a href="/pt-BR/learn/reflection/">página sobre a reflexão da luz</a> tem o experimento com o espelho de mão, a lei da reflexão e perguntas de verificação.',
      ]],
      ['note', '<strong>Segurança</strong>: antes de começar, combine que ninguém aponta a luz da lanterna, nem a luz refletida num espelho, para os olhos de outra pessoa. Não use espelhos trincados.'],
      ['h2', 'Por que usar um jogo?'],
      ['p', 'O experimento com o espelho mostra que “a reflexão acontece”, mas, depois de feito uma vez, acabou. No jogo, cada vez que você toca num espelho o caminho da luz muda na hora, então dá para “prever e conferir” dezenas de vezes em poucos minutos. Cada tabuleiro tem uma única solução, então nada se resolve por acaso, e se você errar a tela mostra exatamente onde a luz se desviou.'],
      ['p', 'O jogo é mais simples que a realidade. A luz só vai para cima, para baixo, para a esquerda ou para a direita, e um espelho só tem duas posições, “/” e “\\”, então a luz sempre vira 90°. No fim da aula, não deixe de destacar que “um espelho de verdade reflete a luz que chega de qualquer ângulo, com o mesmo ângulo com que ela chegou”.'],
      ['h2', 'Concepções equivocadas comuns e o que dizer'],
      ['ul', [
        '<strong>“A luz entra no espelho”</strong>: cubra o espelho com a mão e o ponto de luz no teto some. A luz volta da superfície do espelho.',
        '<strong>“Sai alguma coisa dos olhos e por isso vemos os objetos”</strong>: vemos porque a luz refletida pelos objetos entra nos nossos olhos. A prova: se apagarmos a luz, não os vemos.',
        '<strong>(Anos finais) “Os ângulos são medidos a partir do espelho”</strong>: o ângulo de incidência e o de reflexão são medidos a partir da reta normal, não da superfície do espelho. Pedir que desenhem primeiro a reta normal na folha ajuda a evitar esse erro.',
      ]],
      ['h2', 'Perguntas de saída'],
      ['ol', [
        'Se você apontar a lanterna reta (perpendicular) para um espelho, para onde vai a luz refletida? (Resposta: volta pelo mesmo caminho por onde veio)',
        'No jogo, uma luz que vai para a direita encontra um espelho “/”. Para onde ela vai? (Resposta: para cima)',
        '(Anos finais) Se o ângulo de incidência é de 40°, quanto mede o ângulo de reflexão? (Resposta: 40°)',
      ]],
      ['h2', 'Para ir além'],
      ['ul', [
        'Grupos rápidos: os últimos tabuleiros do capítulo 1 da demo, ou a folha de atividades <a href="/pt-BR/worksheets/reflection-two-mirrors/">“Gire a luz com dois espelhos”</a> (o princípio do periscópio).',
        'Próxima aula: a sequência com espelhos semitransparentes e prismas está no <a href="/pt-BR/optics/">guia para professores (os sete capítulos)</a>.',
      ]],
    ],
  },
};

export default {
  slug: SLUG,
  date: DATE,
  updated: UPDATED,
  langs: ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR'],
  type: 'Article',
  ld: () => ({
    learningResourceType: 'lesson plan',
    timeRequired: 'PT20M',
    educationalUse: 'instruction',
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
  }),
  text: TEXT,
};
