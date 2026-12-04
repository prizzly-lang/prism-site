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
};

export default {
  slug: SLUG,
  date: DATE,
  updated: UPDATED,
  langs: ['ko', 'en', 'ja', 'zh-Hans'],
  type: 'Article',
  ld: () => ({
    learningResourceType: 'lesson plan',
    timeRequired: 'PT20M',
    educationalUse: 'instruction',
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
  }),
  text: TEXT,
};
