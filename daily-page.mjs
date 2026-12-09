/**
 * 「오늘의 빛 퍼즐」: `/daily/`(오늘 세 판, 어제 정답, 연속 기록)와 `/daily/<날짜>/`(지난 날의 판과 정답).
 * 계획: prism 저장소 docs/OPTICS-SITE.md 8절. 하루연산(harumath.kr)처럼 매일 새로 만들고, 화면에서도
 * 종이로도 푼다. 회원가입·맞춤 난이도·보상은 가져오지 않는다.
 *
 * 재료는 prism 저장소가 만든다(엔진이 있어야 만들 수 있는 것만):
 *   tools/make-daily.ts      날짜 시드로 세 판을 생성하고 정답이 하나뿐인지 증명
 *   tools/daily-site.ts      daily/<날짜>/assets/(판 그림, boards.json, 지난 날짜만 정답)와 daily/player.js
 * 여기서는 그것을 읽어 페이지만 그린다. 가장 늦은 날짜가 「오늘」이다.
 *
 * 검색: `/daily/`는 색인하고, 날짜별 보관 페이지는 얕은 페이지로 보이지 않게 noindex로 두고
 * sitemap에서 뺀다(SITE-UX-PLAN 6절). 연속 기록과 푼 판은 그 기기의 브라우저에만 저장한다.
 *
 * 2026-12-03: 스페인어·프랑스어를 더했다. 게임이 두 언어를 지원하지 않아 챕터 이름은 영어 화면 이름에
 * 뜻을 붙이고(CHAPTER_GLOSS), 구조화 데이터의 학년·주제 문구에 es·fr을 더했다. 하루연산 안내는 한국어만.
 *
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 게임이 이 셋도 지원하지 않아 es·fr처럼
 * 영어 챕터 이름에 뜻을 붙인다. 독일어는 탭 수를 「Züge」(수)로 센다(fr의 coups와 같은 방식).
 *
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 같은 방식으로 영어 챕터 이름에 뜻을 붙인다. 터키어 횟수는 「n kez」,
 * 이탈리아어는 「1 volta / n volte」, 베트남어는 「n lần」. 대소문자 변환 코드는 쓰지 않는다.
 *
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 챕터 이름은 영어 화면 이름에 뜻을 붙인다(zh-Hant도 간체 CHAPTER_NAMES로 가지 않는다).
 * 러시아어는 횟수에 복수형이 걸리지 않게 「Минимум нажатий: n」「Дней подряд: n」「×n」 꼴로 쓴다. 태국어는 날짜를 th-TH-u-ca-gregory로 찍어 불기가 아닌 서기로 나온다.
 */

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

import { ORIGIN, ORG, UI, LEARN_LANGS, CONCEPTS, esc, homeOf, learnPath, dailyPath } from './site.mjs';
import { page } from './ui/page.mjs';
import { harumathHref } from './crosslinks.mjs';

const DIFFS = ['easy', 'normal', 'hard'];

/** 게임은 스페인어·프랑스어·인도네시아어·독일어·포르투갈어·베트남어·이탈리아어·터키어·번체 중국어·태국어·러시아어를 지원하지 않아 챕터 이름이 영어로 뜬다. 영어 이름 옆에 붙일 뜻. */
const CHAPTER_GLOSS = {
  es: { Reflect: 'reflejar', Split: 'dividir', Disperse: 'dispersar', Mix: 'mezclar', Refine: 'refinar', Converge: 'converger', Polarize: 'polarizar' },
  fr: { Reflect: 'réfléchir', Split: 'diviser', Disperse: 'disperser', Mix: 'mélanger', Refine: 'affiner', Converge: 'converger', Polarize: 'polariser' },
  id: { Reflect: 'memantulkan', Split: 'membagi', Disperse: 'menguraikan', Mix: 'mencampur', Refine: 'menyaring', Converge: 'memusatkan', Polarize: 'memolarisasi' },
  de: { Reflect: 'reflektieren', Split: 'teilen', Disperse: 'zerlegen', Mix: 'mischen', Refine: 'verfeinern', Converge: 'bündeln', Polarize: 'polarisieren' },
  'pt-BR': { Reflect: 'refletir', Split: 'dividir', Disperse: 'dispersar', Mix: 'misturar', Refine: 'refinar', Converge: 'convergir', Polarize: 'polarizar' },
  vi: { Reflect: 'phản xạ', Split: 'tách', Disperse: 'tán sắc', Mix: 'trộn', Refine: 'lọc', Converge: 'hội tụ', Polarize: 'phân cực' },
  it: { Reflect: 'riflettere', Split: 'dividere', Disperse: 'disperdere', Mix: 'mescolare', Refine: 'raffinare', Converge: 'convergere', Polarize: 'polarizzare' },
  tr: { Reflect: 'yansıtmak', Split: 'bölmek', Disperse: 'ayrıştırmak', Mix: 'karıştırmak', Refine: 'arıtmak', Converge: 'birleştirmek', Polarize: 'kutuplamak' },
  'zh-Hant': { Reflect: '反射', Split: '分光', Disperse: '色散', Mix: '混色', Refine: '濾色', Converge: '匯聚', Polarize: '偏振' },
  th: { Reflect: 'การสะท้อน', Split: 'การแยกแสง', Disperse: 'การกระจายแสง', Mix: 'การผสม', Refine: 'การกรอง', Converge: 'การรวมกัน', Polarize: 'การโพลาไรซ์' },
  ru: { Reflect: 'отражение', Split: 'деление', Disperse: 'дисперсия', Mix: 'смешение', Refine: 'фильтрация', Converge: 'объединение', Polarize: 'поляризация' },
};

const T = {
  ko: {
    title: '오늘의 빛 퍼즐',
    desc: '매일 새로 나오는 빛 퍼즐 세 판(쉬움·보통·어려움). 거울과 프리즘을 돌려 빛을 결정에 보내세요. 브라우저에서 바로 풀거나 A4로 인쇄하고, 다음 날 정답을 확인합니다. 회원가입이 없습니다.',
    lead: '매일 새 판 세 개가 나옵니다. 거울·프리즘 같은 조각을 누르면 90°씩 돌아갑니다. 모든 결정이 켜지면 풀립니다. 판마다 정답은 하나뿐이고, 정답은 다음 날 이 페이지에 나옵니다.',
    legend: [
      '작은 도형이 빛의 색을 나타냅니다. 삼각형(▲)은 빨강, 사각형(■)은 초록, 원(●)은 파랑이고, 도형이 둘이면 두 빛이 섞인 색입니다.',
      '상자는 광원입니다. 흰 상자는 안의 도형 색의 빛을, 검게 꽉 찬 상자는 흰빛을 냅니다. 상자에 붙은 뾰족한 쪽으로 빛이 나갑니다.',
      '결정(육각형)에 닿는 빛을 모두 합한 색이 결정 속 도형과 정확히 같아야 결정이 켜집니다. 다른 색이 하나라도 더 닿으면 켜지지 않습니다.',
    ],
    legendBeams: '선은 빛이 지나가는 길입니다. 흰빛은 실선, 빨강은 긴 파선, 초록은 점과 선이 번갈아 나오는 선, 파랑은 점선입니다.',
    legendSplitter: '두 줄 사이가 회색인 판은 반투명 거울입니다. 빛이 그대로 지나가는 동시에 거울처럼 꺾여서 두 갈래로 나뉩니다.',
    legendPrism: '회색 삼각형은 프리즘입니다. 굵은 밑면으로 흰빛이 들어오면 빨강은 곧게 나가고 초록과 파랑은 양옆으로 갈라집니다. 그 밖의 빛은 그대로 지나갑니다.',
    legendFilter: '회색 원은 색 필터입니다. 안의 도형이 가리키는 색만 지나가고 나머지 색은 걸러집니다.',
    legendPolarizer: '줄무늬 원은 편광판입니다. 편광되지 않은 빛은 지나가면서 줄과 같은 방향으로 편광되고, 이미 편광된 빛은 줄 방향이 같을 때만 지나갑니다. 상자에 회색 줄이 있는 광원은 이미 편광된 빛을 냅니다.',
    diff: { easy: '쉬움', normal: '보통', hard: '어려움' },
    chapter: (n, name) => `게임 ${n}챕터 「${name}」의 조각`,
    par: (n) => `최소 ${n}탭`,
    taps: '탭',
    lit: '결정 {n}/{total}',
    reset: '처음부터',
    solved: '풀었습니다! {n}탭 (최소 {par}탭)',
    writeTaps: '몇 번 눌렀나요? ______ 탭',
    streak: '연속 {n}일',
    streakNote: '세 판을 모두 푼 날이 며칠째 이어지는지 보여 줍니다. 기록은 이 기기의 브라우저에만 저장되고 어디로도 보내지 않습니다.',
    share: '결과 공유',
    print: 'A4로 인쇄',
    shareTitle: 'PRISM 오늘의 빛 퍼즐 {date}',
    shareLine: '{name} {n}탭 (최소 {par})',
    shareUnsolved: '{name} 아직 못 풂',
    copied: '결과를 복사했습니다. 붙여 넣어 보내세요.',
    copyFailed: '이 브라우저에서는 결과를 공유하거나 복사하지 못했습니다.',
    noscript: '자바스크립트가 꺼져 있어 화면에서 풀 수 없습니다. 인쇄해서 종이로 풀어 보세요.',
    pieces: { mirror: '거울', splitter: '반투명 거울', prism: '프리즘', polarizer: '편광판' },
    yesterday: (d) => `어제(${d}) 정답`,
    answersFor: (d) => `${d} 정답`,
    answerNote: '숫자가 적힌 검은 원은 그 조각을 누르는 횟수입니다. 선은 정답일 때 빛이 지나가는 길입니다. 판이 커서 숫자가 붙어 보이면 그림 아래 글자 목록을 보세요.',
    tapList: '누를 조각',
    times: (n) => `${n}번`,
    archive: '지난 퍼즐',
    archiveTitle: (d) => `${d}의 빛 퍼즐`,
    archiveDesc: (d) => `${d}에 나온 빛 퍼즐 세 판과 정답입니다.`,
    toToday: '오늘의 퍼즐로',
    more: '더 해 보기',
    learn: '빛의 성질 배우기',
    play: '앱의 1챕터를 브라우저에서 해 보기',
    harumath: (href) => `매일 하는 연산 연습은 같은 회사(에이드리븐)의 <a href="${href}">하루연산</a>에서 할 수 있습니다.`,
    printFoot: '정답은 다음 날 prism.adriven.co/daily/ 에 나옵니다.',
  },
  en: {
    title: 'Daily light puzzle',
    desc: 'Three new light puzzles every day: easy, medium and hard. Turn mirrors and prisms to send light to the crystals. Solve in the browser or print on A4, and check the answers the next day. No sign-up.',
    lead: 'Three new boards every day. Tap a mirror, prism or other turning piece to turn it 90°. A board is solved when every crystal lights up. Each board has exactly one solution, and the answers appear on this page the next day.',
    legend: [
      'Small shapes stand for colors of light: ▲ is red, ■ is green, ● is blue. Two shapes together mean the two colors mixed.',
      'Boxes are light sources. A white box sends light of the color shown inside it; the solid black box sends white light. Light leaves through the pointed side of the box.',
      'A crystal (hexagon) lights up only when all the light reaching it adds up to exactly the color shown inside it. Any extra color keeps it dark.',
    ],
    legendBeams: 'Lines show where light travels: white is a solid line, red long dashes, green dash-dot, blue dots.',
    legendSplitter: 'A plate with gray between two lines is a beam splitter. Light goes straight through and is reflected like a mirror at the same time, so it splits in two.',
    legendPrism: 'A gray triangle is a prism. White light entering through its thick base splits: red goes straight on, green and blue turn to either side. Any other light passes straight through.',
    legendFilter: 'A gray circle is a color filter. Only the color of the shape inside it gets through; other colors are removed.',
    legendPolarizer: 'A striped circle is a polarizer. Unpolarized light passes and comes out polarized along the stripes; light that is already polarized passes only if it matches the stripes. A source with gray stripes on its box sends light that is already polarized.',
    diff: { easy: 'Easy', normal: 'Medium', hard: 'Hard' },
    chapter: (n, name) => `Pieces from chapter ${n}, “${name}”`,
    par: (n) => `Fewest possible: ${n} taps`,
    taps: 'Taps',
    lit: 'Crystals {n}/{total}',
    reset: 'Start over',
    solved: 'Solved in {n} taps (fewest possible {par})',
    writeTaps: 'How many taps? ______',
    streak: '{n}-day streak',
    streakNote: 'How many days in a row you have solved all three boards. Your record stays in this browser on this device and is never sent anywhere.',
    share: 'Share result',
    print: 'Print on A4',
    shareTitle: 'PRISM daily light puzzle {date}',
    shareLine: '{name} {n} taps (fewest {par})',
    shareUnsolved: '{name} not yet',
    copied: 'Result copied. Paste it wherever you like.',
    copyFailed: 'This browser could not share or copy the result.',
    noscript: 'JavaScript is off, so the boards cannot be played on screen. Print the page and solve them on paper.',
    pieces: { mirror: 'mirror', splitter: 'beam splitter', prism: 'prism', polarizer: 'polarizer' },
    yesterday: (d) => `Yesterday’s answers (${d})`,
    answersFor: (d) => `Answers for ${d}`,
    answerNote: 'A black circle with a number shows how many times to tap that piece. The lines show where the light goes once the board is solved. On large boards where numbers crowd together, use the list under each picture.',
    tapList: 'Pieces to tap',
    times: (n) => `${n}×`,
    archive: 'Past puzzles',
    archiveTitle: (d) => `Light puzzles for ${d}`,
    archiveDesc: (d) => `The three light puzzles from ${d}, with answers.`,
    toToday: 'Today’s puzzles',
    more: 'Keep going',
    learn: 'Learn how light behaves',
    play: 'Play chapter 1 of the app in your browser',
    harumath: () => '',
    printFoot: 'Answers appear the next day at prism.adriven.co/en/daily/',
  },
  ja: {
    title: '今日の光パズル',
    desc: '毎日新しく出る光のパズル3問（やさしい・ふつう・むずかしい）。鏡やプリズムを回して光を結晶まで届けます。ブラウザでそのまま解くか、A4に印刷して解き、次の日に答えを確かめます。会員登録はいりません。',
    lead: '毎日新しい盤面が3つ出ます。鏡やプリズムなどのピースを押すと90°ずつ回ります。すべての結晶が灯れば解けたことになります。どの盤面も答えはひとつだけで、答えは次の日にこのページに出ます。',
    legend: [
      '小さな図形が光の色を表します。三角（▲）は赤、四角（■）は緑、丸（●）は青で、図形が2つあれば2つの光が混ざった色です。',
      '箱は光源です。白い箱は中の図形の色の光を、黒くぬりつぶした箱は白い光を出します。箱のとがったほうから光が出ます。',
      '結晶（六角形）は、届いた光をすべて合わせた色が中の図形とぴったり同じときだけ灯ります。ほかの色が1つでも多く届くと灯りません。',
    ],
    legendBeams: '線は光の通り道です。白い光は実線、赤は長い破線、緑は一点鎖線、青は点線です。',
    legendSplitter: '2本の線のあいだが灰色の板はハーフミラーです。光がそのまま通りぬけると同時に鏡のように曲がり、2つに分かれます。',
    legendPrism: '灰色の三角形はプリズムです。太い底辺から白い光が入ると、赤はまっすぐ進み、緑と青は左右に分かれます。それ以外の光はそのまま通りぬけます。',
    legendFilter: '灰色の円は色フィルターです。中の図形が示す色だけが通りぬけ、ほかの色はこしとられます。',
    legendPolarizer: 'しま模様の円は偏光板です。偏光していない光は通りぬけるとしまと同じ向きに偏光し、すでに偏光している光はしまの向きが同じときだけ通りぬけます。箱に灰色のしまがある光源は、すでに偏光した光を出します。',
    diff: { easy: 'やさしい', normal: 'ふつう', hard: 'むずかしい' },
    chapter: (n, name) => `ゲーム第${n}章「${name}」のピース`,
    par: (n) => `最少${n}タップ`,
    taps: 'タップ',
    lit: '結晶 {n}/{total}',
    reset: 'はじめから',
    solved: '解けました！{n}タップ（最少{par}タップ）',
    writeTaps: '何回押しましたか？ ______ タップ',
    streak: '{n}日連続',
    streakNote: '3問すべてを解いた日が何日続いているかを表示します。記録はこの端末のブラウザにだけ保存され、どこにも送られません。',
    share: '結果をシェア',
    print: 'A4で印刷',
    shareTitle: 'PRISM 今日の光パズル {date}',
    shareLine: '{name} {n}タップ（最少{par}）',
    shareUnsolved: '{name} まだ解けていない',
    copied: '結果をコピーしました。貼りつけて送ってください。',
    copyFailed: 'このブラウザでは結果をシェアもコピーもできませんでした。',
    noscript: 'JavaScriptがオフになっているため、画面では解けません。印刷して紙で解いてみてください。',
    pieces: { mirror: '鏡', splitter: 'ハーフミラー', prism: 'プリズム', polarizer: '偏光板' },
    yesterday: (d) => `きのう（${d}）の答え`,
    answersFor: (d) => `${d}の答え`,
    answerNote: '数字が入った黒い丸は、そのピースを押す回数です。線は答えのときに光が通る道です。盤面が大きくて数字が重なって見えるときは、図の下の文字のリストを見てください。',
    tapList: '押すピース',
    times: (n) => `${n}回`,
    archive: '過去のパズル',
    archiveTitle: (d) => `${d}の光パズル`,
    archiveDesc: (d) => `${d}に出た光のパズル3問と答えです。`,
    toToday: '今日のパズルへ',
    more: 'もっと遊ぶ',
    learn: '光の性質を学ぶ',
    play: 'アプリの第1章をブラウザで遊ぶ',
    harumath: () => '',
    printFoot: '答えは次の日に prism.adriven.co/ja/daily/ に出ます。',
  },
  'zh-Hans': {
    title: '每日光线谜题',
    desc: '每天三道新的光线谜题（简单、普通、困难）。转动镜子和三棱镜，把光送到结晶上。可以直接在浏览器里解，也可以打印在 A4 纸上做，第二天来看答案。无需注册。',
    lead: '每天出三个新关卡。点一下镜子、三棱镜等零件，它就转 90°。所有结晶都点亮就过关。每一关只有一个答案，答案第二天会出现在这个页面上。',
    legend: [
      '小图形代表光的颜色：三角形（▲）是红，正方形（■）是绿，圆形（●）是蓝；有两个图形就是两种光混合的颜色。',
      '方框是光源。白色方框发出框内图形颜色的光，涂黑的方框发出白光。光从方框尖的一侧射出。',
      '照到结晶（六边形）上的光合起来的颜色，必须和结晶里的图形完全一样，结晶才会点亮。多照到任何一种颜色都不会亮。',
    ],
    legendBeams: '线条是光经过的路径：白光是实线，红光是长虚线，绿光是点划线，蓝光是点线。',
    legendSplitter: '两条线之间是灰色的板是半透镜。光一边直接穿过，一边像镜子一样转弯，分成两束。',
    legendPrism: '灰色三角形是三棱镜。白光从粗的底边射入后，红光直行，绿光和蓝光分别向两侧分开。其他光直接穿过。',
    legendFilter: '灰色圆形是滤色片。只有框内图形所示的颜色能透过，其他颜色被滤掉。',
    legendPolarizer: '带条纹的圆形是偏振片。没有偏振的光穿过后会变成沿条纹方向的偏振光；已经偏振的光只有在方向与条纹一致时才能穿过。方框上有灰色条纹的光源发出的是已经偏振的光。',
    diff: { easy: '简单', normal: '普通', hard: '困难' },
    chapter: (n, name) => `游戏第 ${n} 章“${name}”的零件`,
    par: (n) => `最少 ${n} 次点击`,
    taps: '点击',
    lit: '结晶 {n}/{total}',
    reset: '重新开始',
    solved: '解开了！{n} 次点击（最少 {par} 次）',
    writeTaps: '点了几次？______ 次',
    streak: '连续 {n} 天',
    streakNote: '显示连续几天解开了全部三关。记录只保存在这台设备的浏览器里，不会发送到任何地方。',
    share: '分享结果',
    print: '用 A4 打印',
    shareTitle: 'PRISM 每日光线谜题 {date}',
    shareLine: '{name} {n} 次（最少 {par}）',
    shareUnsolved: '{name} 还没解开',
    copied: '已复制结果，粘贴后发送即可。',
    copyFailed: '这个浏览器无法分享或复制结果。',
    noscript: 'JavaScript 已关闭，无法在屏幕上解题。请打印出来在纸上做。',
    pieces: { mirror: '镜子', splitter: '半透镜', prism: '三棱镜', polarizer: '偏振片' },
    yesterday: (d) => `昨天（${d}）的答案`,
    answersFor: (d) => `${d}的答案`,
    answerNote: '带数字的黑色圆圈表示这个零件要点几次。线条是答案状态下光经过的路径。关卡较大、数字挤在一起时，请看图下方的文字列表。',
    tapList: '要点的零件',
    times: (n) => `${n} 次`,
    archive: '往期谜题',
    archiveTitle: (d) => `${d}的光线谜题`,
    archiveDesc: (d) => `${d}的三道光线谜题和答案。`,
    toToday: '去今天的谜题',
    more: '继续玩',
    learn: '了解光的性质',
    play: '在浏览器里玩应用的第 1 章',
    harumath: () => '',
    printFoot: '答案第二天会出现在 prism.adriven.co/zh-Hans/daily/ 。',
  },
  es: {
    title: 'Puzle de luz del día',
    desc: 'Tres puzles de luz nuevos cada día (fácil, medio y difícil). Gira espejos y prismas para llevar la luz hasta los cristales. Resuélvelos en el navegador o imprímelos en A4, y consulta las soluciones al día siguiente. Sin registro.',
    lead: 'Cada día salen tres tableros nuevos. Al tocar una pieza como un espejo o un prisma, gira 90°. El tablero queda resuelto cuando se encienden todos los cristales. Cada tablero tiene una sola solución, y las soluciones aparecen en esta página al día siguiente.',
    legend: [
      'Las figuras pequeñas indican el color de la luz: el triángulo (▲) es rojo, el cuadrado (■) es verde y el círculo (●) es azul. Si hay dos figuras, es el color que resulta de mezclar esas dos luces.',
      'Las cajas son fuentes de luz. Una caja blanca emite luz del color de la figura que tiene dentro; una caja negra rellena emite luz blanca. La luz sale por el lado en punta de la caja.',
      'Un cristal (hexágono) se enciende solo si toda la luz que le llega, sumada, da exactamente el color de la figura que tiene dentro. Si le llega aunque sea un color de más, no se enciende.',
    ],
    legendBeams: 'Las líneas son el camino de la luz: la luz blanca es una línea continua; la roja, guiones largos; la verde, una línea de puntos y rayas alternados; y la azul, una línea de puntos.',
    legendSplitter: 'Una placa con gris entre dos líneas es un espejo semitransparente. La luz lo atraviesa en línea recta y, a la vez, se refleja como en un espejo, así que se divide en dos.',
    legendPrism: 'El triángulo gris es un prisma. Si la luz blanca entra por su base gruesa, el rojo sale recto y el verde y el azul se desvían a cada lado. Cualquier otra luz lo atraviesa sin cambios.',
    legendFilter: 'El círculo gris es un filtro de color. Solo deja pasar el color que indica la figura de dentro y retiene los demás.',
    legendPolarizer: 'El círculo con rayas es un polarizador. La luz no polarizada lo atraviesa y sale polarizada en la dirección de las rayas; la luz que ya está polarizada solo pasa si su dirección coincide con la de las rayas. Una fuente con rayas grises en la caja emite luz ya polarizada.',
    diff: { easy: 'Fácil', normal: 'Medio', hard: 'Difícil' },
    chapter: (n, name) => `Piezas del capítulo ${n} del juego, «${name}»${CHAPTER_GLOSS.es[name] ? ` (${CHAPTER_GLOSS.es[name]})` : ''}`,
    par: (n) => `Mínimo: ${n} toques`,
    taps: 'Toques',
    lit: 'Cristales {n}/{total}',
    reset: 'Empezar de nuevo',
    solved: '¡Resuelto! {n} toques (mínimo {par})',
    writeTaps: '¿Cuántos toques has dado? ______ toques',
    streak: 'Días seguidos: {n}',
    streakNote: 'Muestra cuántos días seguidos has resuelto los tres tableros. El registro se guarda solo en el navegador de este dispositivo y no se envía a ningún sitio.',
    share: 'Compartir resultado',
    print: 'Imprimir en A4',
    shareTitle: 'PRISM: puzle de luz del día {date}',
    shareLine: '{name} {n} toques (mínimo {par})',
    shareUnsolved: '{name} aún sin resolver',
    copied: 'Resultado copiado. Pégalo donde quieras para enviarlo.',
    copyFailed: 'Este navegador no ha podido compartir ni copiar el resultado.',
    noscript: 'JavaScript está desactivado, así que no puedes resolver los tableros en pantalla. Imprime la página y resuélvelos en papel.',
    pieces: { mirror: 'espejo', splitter: 'espejo semitransparente', prism: 'prisma', polarizer: 'polarizador' },
    yesterday: (d) => `Soluciones de ayer (${d})`,
    answersFor: (d) => `Soluciones del ${d}`,
    answerNote: 'El círculo negro con un número indica cuántas veces hay que tocar esa pieza. Las líneas muestran el camino de la luz cuando el tablero está resuelto. Si el tablero es grande y los números quedan muy juntos, consulta la lista que hay debajo de cada imagen.',
    tapList: 'Piezas que tocar',
    times: (n) => `${n} ${n === 1 ? 'vez' : 'veces'}`,
    archive: 'Puzles anteriores',
    archiveTitle: (d) => `Puzles de luz del ${d}`,
    archiveDesc: (d) => `Los tres puzles de luz del ${d}, con sus soluciones.`,
    toToday: 'Ir al puzle de hoy',
    more: 'Sigue explorando',
    learn: 'Aprende cómo se comporta la luz',
    play: 'Juega en el navegador al capítulo 1 de la app (el juego está en inglés)',
    harumath: () => '',
    printFoot: 'Las soluciones aparecen al día siguiente en prism.adriven.co/es/daily/',
  },
  fr: {
    title: 'Énigme lumineuse du jour',
    desc: 'Trois nouvelles énigmes de lumière chaque jour (facile, moyen, difficile). Faites tourner miroirs et prismes pour envoyer la lumière jusqu’aux cristaux. Résolvez-les dans le navigateur ou imprimez-les en A4, puis vérifiez les solutions le lendemain. Sans inscription.',
    lead: 'Trois nouvelles grilles chaque jour. Touchez une pièce comme un miroir ou un prisme pour la faire tourner de 90°. La grille est résolue quand tous les cristaux s’allument. Chaque grille n’a qu’une seule solution, et les solutions paraissent sur cette page le lendemain.',
    legend: [
      'Les petites formes indiquent la couleur de la lumière : le triangle (▲) est rouge, le carré (■) vert et le cercle (●) bleu. Deux formes ensemble désignent le mélange de ces deux lumières.',
      'Les boîtes sont des sources de lumière. Une boîte blanche émet une lumière de la couleur de la forme qu’elle contient ; une boîte entièrement noire émet de la lumière blanche. La lumière sort par le côté pointu de la boîte.',
      'Un cristal (hexagone) ne s’allume que si toute la lumière qui l’atteint, additionnée, donne exactement la couleur de la forme qu’il contient. Une seule couleur en trop, et il reste éteint.',
    ],
    legendBeams: 'Les traits montrent le trajet de la lumière : la lumière blanche en trait plein, le rouge en longs tirets, le vert en trait mixte (points et tirets alternés), le bleu en pointillés.',
    legendSplitter: 'Une plaque grise entre deux traits est un miroir semi-transparent. La lumière le traverse tout droit et, en même temps, se réfléchit comme sur un miroir : elle se sépare donc en deux.',
    legendPrism: 'Le triangle gris est un prisme. Si la lumière blanche entre par sa base épaisse, le rouge ressort tout droit, tandis que le vert et le bleu partent de chaque côté. Toute autre lumière le traverse sans changer.',
    legendFilter: 'Le cercle gris est un filtre coloré. Il ne laisse passer que la couleur indiquée par la forme qu’il contient et arrête les autres.',
    legendPolarizer: 'Le cercle rayé est un polariseur. La lumière non polarisée le traverse et ressort polarisée dans la direction des rayures ; une lumière déjà polarisée ne passe que si sa direction est celle des rayures. Une source dont la boîte porte des rayures grises émet une lumière déjà polarisée.',
    diff: { easy: 'Facile', normal: 'Moyen', hard: 'Difficile' },
    chapter: (n, name) => `Pièces du chapitre ${n} du jeu, « ${name} »${CHAPTER_GLOSS.fr[name] ? ` (${CHAPTER_GLOSS.fr[name]})` : ''}`,
    par: (n) => `Minimum : ${n} coups`,
    taps: 'Coups',
    lit: 'Cristaux {n}/{total}',
    reset: 'Recommencer',
    solved: 'Résolu ! {n} coups (minimum {par})',
    writeTaps: 'Combien de coups ? ______ coups',
    streak: 'Jours d’affilée : {n}',
    streakNote: 'Le nombre de jours de suite où vous avez résolu les trois grilles. Ce suivi est enregistré uniquement dans le navigateur de cet appareil et n’est envoyé nulle part.',
    share: 'Partager le résultat',
    print: 'Imprimer en A4',
    shareTitle: 'PRISM : énigme lumineuse du jour {date}',
    shareLine: '{name} {n} coups (minimum {par})',
    shareUnsolved: '{name} pas encore résolue',
    copied: 'Résultat copié. Collez-le où vous voulez pour l’envoyer.',
    copyFailed: 'Ce navigateur n’a pas pu partager ni copier le résultat.',
    noscript: 'JavaScript est désactivé : impossible de résoudre les grilles à l’écran. Imprimez la page et résolvez-les sur papier.',
    pieces: { mirror: 'miroir', splitter: 'miroir semi-transparent', prism: 'prisme', polarizer: 'polariseur' },
    yesterday: (d) => `Solutions d’hier (${d})`,
    answersFor: (d) => `Solutions du ${d}`,
    answerNote: 'Un cercle noir portant un nombre indique combien de fois toucher cette pièce. Les traits montrent le trajet de la lumière une fois la grille résolue. Sur les grandes grilles où les nombres se chevauchent, consultez la liste sous chaque image.',
    tapList: 'Pièces à toucher',
    times: (n) => `${n} fois`,
    archive: 'Énigmes précédentes',
    archiveTitle: (d) => `Énigmes lumineuses du ${d}`,
    archiveDesc: (d) => `Les trois énigmes lumineuses du ${d}, avec leurs solutions.`,
    toToday: 'Vers l’énigme du jour',
    more: 'Pour aller plus loin',
    learn: 'Découvrir comment se comporte la lumière',
    play: 'Jouer au chapitre 1 de l’application dans le navigateur (le jeu est en anglais)',
    harumath: () => '',
    printFoot: 'Les solutions paraissent le lendemain sur prism.adriven.co/fr/daily/',
  },
  id: {
    title: 'Teka-teki cahaya harian',
    desc: 'Tiga teka-teki cahaya baru setiap hari (mudah, sedang, sulit). Putar cermin dan prisma untuk mengirim cahaya ke kristal. Selesaikan langsung di peramban atau cetak di kertas A4, lalu periksa jawabannya keesokan harinya. Tanpa pendaftaran.',
    lead: 'Setiap hari ada tiga papan baru. Ketuk kepingan seperti cermin atau prisma untuk memutarnya 90°. Papan selesai saat semua kristal menyala. Setiap papan hanya punya satu jawaban, dan jawabannya muncul di halaman ini keesokan harinya.',
    legend: [
      'Bentuk kecil menunjukkan warna cahaya: segitiga (▲) merah, persegi (■) hijau, dan lingkaran (●) biru. Jika ada dua bentuk, itu warna campuran kedua cahaya tersebut.',
      'Kotak adalah sumber cahaya. Kotak putih memancarkan cahaya berwarna sesuai bentuk di dalamnya; kotak yang hitam penuh memancarkan cahaya putih. Cahaya keluar dari sisi kotak yang runcing.',
      'Kristal (segi enam) hanya menyala jika semua cahaya yang mengenainya, bila dijumlahkan, warnanya tepat sama dengan bentuk di dalamnya. Jika ada satu warna saja yang berlebih, kristal tidak menyala.',
    ],
    legendBeams: 'Garis menunjukkan jalan yang dilalui cahaya: cahaya putih berupa garis utuh, merah garis putus-putus panjang, hijau garis titik dan strip berselang-seling, dan biru garis titik-titik.',
    legendSplitter: 'Pelat dengan warna abu-abu di antara dua garis adalah cermin setengah tembus. Cahaya menembusnya lurus sekaligus dipantulkan seperti oleh cermin, sehingga terbagi menjadi dua.',
    legendPrism: 'Segitiga abu-abu adalah prisma. Jika cahaya putih masuk lewat alasnya yang tebal, merah keluar lurus, sedangkan hijau dan biru berbelok ke kedua sisi. Cahaya lain lewat begitu saja.',
    legendFilter: 'Lingkaran abu-abu adalah filter warna. Hanya warna yang ditunjukkan bentuk di dalamnya yang bisa lewat; warna lain tersaring.',
    legendPolarizer: 'Lingkaran bergaris adalah polarisator. Cahaya yang tidak terpolarisasi melewatinya dan keluar terpolarisasi searah garis-garisnya; cahaya yang sudah terpolarisasi hanya lewat jika arahnya sama dengan garis-garis itu. Sumber cahaya dengan garis abu-abu pada kotaknya memancarkan cahaya yang sudah terpolarisasi.',
    diff: { easy: 'Mudah', normal: 'Sedang', hard: 'Sulit' },
    chapter: (n, name) => `Kepingan dari bab ${n} gim, “${name}”${CHAPTER_GLOSS.id[name] ? ` (${CHAPTER_GLOSS.id[name]})` : ''}`,
    par: (n) => `Paling sedikit: ${n} ketukan`,
    taps: 'Ketukan',
    lit: 'Kristal {n}/{total}',
    reset: 'Mulai lagi',
    solved: 'Selesai! {n} ketukan (paling sedikit {par})',
    writeTaps: 'Berapa kali kamu mengetuk? ______ ketukan',
    streak: 'Beruntun {n} hari',
    streakNote: 'Menunjukkan berapa hari berturut-turut kamu menyelesaikan ketiga papan. Catatan ini hanya disimpan di peramban perangkat ini dan tidak dikirim ke mana pun.',
    share: 'Bagikan hasil',
    print: 'Cetak di A4',
    shareTitle: 'PRISM: teka-teki cahaya harian {date}',
    shareLine: '{name} {n} ketukan (paling sedikit {par})',
    shareUnsolved: '{name} belum selesai',
    copied: 'Hasil disalin. Tempelkan di mana saja untuk mengirimnya.',
    copyFailed: 'Peramban ini tidak dapat membagikan atau menyalin hasilnya.',
    noscript: 'JavaScript dimatikan, jadi papan tidak bisa diselesaikan di layar. Cetak halaman ini dan selesaikan di kertas.',
    pieces: { mirror: 'cermin', splitter: 'cermin setengah tembus', prism: 'prisma', polarizer: 'polarisator' },
    yesterday: (d) => `Jawaban kemarin (${d})`,
    answersFor: (d) => `Jawaban untuk ${d}`,
    answerNote: 'Lingkaran hitam berangka menunjukkan berapa kali kepingan itu harus diketuk. Garis menunjukkan jalan cahaya saat papan sudah selesai. Jika papannya besar dan angkanya berdempetan, lihat daftar di bawah setiap gambar.',
    tapList: 'Kepingan yang diketuk',
    times: (n) => `${n} kali`,
    archive: 'Teka-teki sebelumnya',
    archiveTitle: (d) => `Teka-teki cahaya untuk ${d}`,
    archiveDesc: (d) => `Tiga teka-teki cahaya untuk ${d}, beserta jawabannya.`,
    toToday: 'Ke teka-teki hari ini',
    more: 'Jelajahi lebih lanjut',
    learn: 'Pelajari sifat-sifat cahaya',
    play: 'Mainkan bab 1 aplikasi di peramban (gimnya berbahasa Inggris)',
    harumath: () => '',
    printFoot: 'Jawaban muncul keesokan harinya di prism.adriven.co/id/daily/',
  },
  de: {
    title: 'Lichträtsel des Tages',
    desc: 'Jeden Tag drei neue Lichträtsel (leicht, mittel, schwer). Drehe Spiegel und Prismen, um das Licht zu den Kristallen zu lenken. Löse sie direkt im Browser oder drucke sie auf A4 aus und sieh dir am nächsten Tag die Lösungen an. Ohne Anmeldung.',
    lead: 'Jeden Tag gibt es drei neue Spielfelder. Tippst du auf ein Teil wie einen Spiegel oder ein Prisma, dreht es sich um 90°. Ein Spielfeld ist gelöst, wenn alle Kristalle leuchten. Jedes Spielfeld hat genau eine Lösung, und die Lösungen erscheinen am nächsten Tag auf dieser Seite.',
    legend: [
      'Kleine Formen stehen für die Farbe des Lichts: Das Dreieck (▲) ist Rot, das Quadrat (■) Grün und der Kreis (●) Blau. Zwei Formen zusammen bedeuten die Mischung dieser beiden Lichtfarben.',
      'Kästen sind Lichtquellen. Ein weißer Kasten sendet Licht in der Farbe der Form darin; ein ganz schwarzer Kasten sendet weißes Licht. Das Licht tritt an der spitzen Seite des Kastens aus.',
      'Ein Kristall (Sechseck) leuchtet nur, wenn alles Licht, das ihn erreicht, zusammen genau die Farbe der Form darin ergibt. Kommt auch nur eine Farbe zu viel an, bleibt er dunkel.',
    ],
    legendBeams: 'Die Linien zeigen den Weg des Lichts: weißes Licht als durchgezogene Linie, Rot als lange Striche, Grün als Strichpunktlinie (Punkte und Striche im Wechsel) und Blau als gepunktete Linie.',
    legendSplitter: 'Eine Platte mit Grau zwischen zwei Linien ist ein halbdurchlässiger Spiegel. Das Licht geht geradeaus hindurch und wird gleichzeitig wie an einem Spiegel reflektiert, es teilt sich also in zwei.',
    legendPrism: 'Das graue Dreieck ist ein Prisma. Tritt weißes Licht durch seine dicke Grundseite ein, geht Rot geradeaus weiter, während Grün und Blau zu beiden Seiten abbiegen. Jedes andere Licht geht unverändert hindurch.',
    legendFilter: 'Der graue Kreis ist ein Farbfilter. Er lässt nur die Farbe der Form darin durch und hält die anderen zurück.',
    legendPolarizer: 'Der gestreifte Kreis ist ein Polarisator. Unpolarisiertes Licht geht hindurch und ist danach in Richtung der Streifen polarisiert; bereits polarisiertes Licht kommt nur durch, wenn seine Richtung mit den Streifen übereinstimmt. Eine Lichtquelle mit grauen Streifen auf dem Kasten sendet bereits polarisiertes Licht.',
    diff: { easy: 'Leicht', normal: 'Mittel', hard: 'Schwer' },
    chapter: (n, name) => `Teile aus Kapitel ${n} des Spiels, „${name}“${CHAPTER_GLOSS.de[name] ? ` (${CHAPTER_GLOSS.de[name]})` : ''}`,
    par: (n) => `Mindestens ${n} Züge`,
    taps: 'Züge',
    lit: 'Kristalle {n}/{total}',
    reset: 'Neu beginnen',
    solved: 'Gelöst! {n} Züge (mindestens {par})',
    writeTaps: 'Wie viele Züge? ______ Züge',
    streak: 'Tage in Folge: {n}',
    streakNote: 'Zeigt, an wie vielen Tagen in Folge du alle drei Spielfelder gelöst hast. Die Aufzeichnung wird nur im Browser dieses Geräts gespeichert und nirgendwohin gesendet.',
    share: 'Ergebnis teilen',
    print: 'Auf A4 drucken',
    shareTitle: 'PRISM: Lichträtsel des Tages {date}',
    shareLine: '{name} {n} Züge (mindestens {par})',
    shareUnsolved: '{name} noch nicht gelöst',
    copied: 'Ergebnis kopiert. Füge es ein, wo du möchtest, um es zu verschicken.',
    copyFailed: 'Dieser Browser konnte das Ergebnis weder teilen noch kopieren.',
    noscript: 'JavaScript ist ausgeschaltet, daher kannst du die Spielfelder nicht am Bildschirm lösen. Drucke die Seite aus und löse sie auf Papier.',
    pieces: { mirror: 'Spiegel', splitter: 'halbdurchlässiger Spiegel', prism: 'Prisma', polarizer: 'Polarisator' },
    yesterday: (d) => `Lösungen von gestern (${d})`,
    answersFor: (d) => `Lösungen vom ${d}`,
    answerNote: 'Ein schwarzer Kreis mit einer Zahl zeigt, wie oft du auf dieses Teil tippen musst. Die Linien zeigen den Weg des Lichts, wenn das Spielfeld gelöst ist. Wenn die Zahlen auf großen Spielfeldern dicht beieinanderliegen, sieh dir die Liste unter jedem Bild an.',
    tapList: 'Teile zum Antippen',
    times: (n) => `${n}-mal`,
    archive: 'Frühere Rätsel',
    archiveTitle: (d) => `Lichträtsel vom ${d}`,
    archiveDesc: (d) => `Die drei Lichträtsel vom ${d}, mit Lösungen.`,
    toToday: 'Zum heutigen Rätsel',
    more: 'Weiter entdecken',
    learn: 'Lerne, wie sich Licht verhält',
    play: 'Kapitel 1 der App im Browser spielen (das Spiel ist auf Englisch)',
    harumath: () => '',
    printFoot: 'Die Lösungen erscheinen am nächsten Tag auf prism.adriven.co/de/daily/',
  },
  'pt-BR': {
    title: 'Quebra-cabeça de luz do dia',
    desc: 'Três novos quebra-cabeças de luz todos os dias (fácil, médio e difícil). Gire espelhos e prismas para levar a luz até os cristais. Resolva no navegador ou imprima em A4 e confira as respostas no dia seguinte. Sem cadastro.',
    lead: 'Todos os dias saem três tabuleiros novos. Ao tocar em uma peça, como um espelho ou um prisma, ela gira 90°. O tabuleiro está resolvido quando todos os cristais acendem. Cada tabuleiro tem uma única solução, e as respostas aparecem nesta página no dia seguinte.',
    legend: [
      'As figuras pequenas indicam a cor da luz: o triângulo (▲) é vermelho, o quadrado (■) é verde e o círculo (●) é azul. Se houver duas figuras, é a cor que resulta da mistura dessas duas luzes.',
      'As caixas são fontes de luz. Uma caixa branca emite luz da cor da figura que tem dentro; uma caixa toda preta emite luz branca. A luz sai pelo lado pontudo da caixa.',
      'Um cristal (hexágono) só acende se toda a luz que chega até ele, somada, der exatamente a cor da figura que tem dentro. Se chegar uma única cor a mais, ele não acende.',
    ],
    legendBeams: 'As linhas mostram o caminho da luz: a luz branca é uma linha contínua; a vermelha, traços longos; a verde, uma linha de traços e pontos alternados; e a azul, uma linha pontilhada.',
    legendSplitter: 'Uma placa com cinza entre duas linhas é um espelho semitransparente. A luz o atravessa em linha reta e, ao mesmo tempo, é refletida como num espelho, por isso se divide em duas.',
    legendPrism: 'O triângulo cinza é um prisma. Se a luz branca entra pela sua base grossa, o vermelho sai reto e o verde e o azul se desviam para cada lado. Qualquer outra luz o atravessa sem mudar.',
    legendFilter: 'O círculo cinza é um filtro de cor. Ele só deixa passar a cor indicada pela figura de dentro e retém as outras.',
    legendPolarizer: 'O círculo listrado é um polarizador. A luz não polarizada o atravessa e sai polarizada na direção das listras; a luz que já está polarizada só passa se a sua direção coincidir com a das listras. Uma fonte com listras cinza na caixa emite luz já polarizada.',
    diff: { easy: 'Fácil', normal: 'Médio', hard: 'Difícil' },
    chapter: (n, name) => `Peças do capítulo ${n} do jogo, “${name}”${CHAPTER_GLOSS['pt-BR'][name] ? ` (${CHAPTER_GLOSS['pt-BR'][name]})` : ''}`,
    par: (n) => `Mínimo: ${n} toques`,
    taps: 'Toques',
    lit: 'Cristais {n}/{total}',
    reset: 'Começar de novo',
    solved: 'Resolvido! {n} toques (mínimo {par})',
    writeTaps: 'Quantos toques você deu? ______ toques',
    streak: 'Dias seguidos: {n}',
    streakNote: 'Mostra quantos dias seguidos você resolveu os três tabuleiros. O registro fica salvo só no navegador deste dispositivo e não é enviado para lugar nenhum.',
    share: 'Compartilhar resultado',
    print: 'Imprimir em A4',
    shareTitle: 'PRISM: quebra-cabeça de luz do dia {date}',
    shareLine: '{name} {n} toques (mínimo {par})',
    shareUnsolved: '{name} ainda não resolvido',
    copied: 'Resultado copiado. Cole onde quiser para enviar.',
    copyFailed: 'Este navegador não conseguiu compartilhar nem copiar o resultado.',
    noscript: 'O JavaScript está desativado, então não dá para resolver os tabuleiros na tela. Imprima a página e resolva no papel.',
    pieces: { mirror: 'espelho', splitter: 'espelho semitransparente', prism: 'prisma', polarizer: 'polarizador' },
    yesterday: (d) => `Respostas de ontem (${d})`,
    answersFor: (d) => `Respostas de ${d}`,
    answerNote: 'O círculo preto com um número indica quantas vezes é preciso tocar nessa peça. As linhas mostram o caminho da luz quando o tabuleiro está resolvido. Se o tabuleiro for grande e os números ficarem muito juntos, consulte a lista abaixo de cada imagem.',
    tapList: 'Peças para tocar',
    times: (n) => `${n} ${n === 1 ? 'vez' : 'vezes'}`,
    archive: 'Quebra-cabeças anteriores',
    archiveTitle: (d) => `Quebra-cabeças de luz de ${d}`,
    archiveDesc: (d) => `Os três quebra-cabeças de luz de ${d}, com as respostas.`,
    toToday: 'Ir para o quebra-cabeça de hoje',
    more: 'Continue explorando',
    learn: 'Aprenda como a luz se comporta',
    play: 'Jogue no navegador o capítulo 1 do app (o jogo está em inglês)',
    harumath: () => '',
    printFoot: 'As respostas aparecem no dia seguinte em prism.adriven.co/pt-BR/daily/',
  },
  vi: {
    title: 'Câu đố ánh sáng mỗi ngày',
    desc: 'Mỗi ngày có ba câu đố ánh sáng mới (dễ, vừa, khó). Xoay gương và lăng kính để đưa ánh sáng tới các tinh thể. Giải ngay trên trình duyệt hoặc in ra giấy A4, rồi xem đáp án vào ngày hôm sau. Không cần đăng ký.',
    lead: 'Mỗi ngày có ba bàn chơi mới. Chạm vào một mảnh như gương hay lăng kính để xoay nó 90°. Bàn chơi được giải xong khi mọi tinh thể đều sáng. Mỗi bàn chơi chỉ có một đáp án, và đáp án sẽ hiện trên trang này vào ngày hôm sau.',
    legend: [
      'Các hình nhỏ cho biết màu của ánh sáng: tam giác (▲) là đỏ, hình vuông (■) là xanh lá và hình tròn (●) là xanh dương. Nếu có hai hình, đó là màu pha trộn của hai ánh sáng ấy.',
      'Các ô vuông là nguồn sáng. Ô trắng phát ra ánh sáng có màu của hình bên trong; ô đen kín phát ra ánh sáng trắng. Ánh sáng đi ra từ cạnh nhọn của ô.',
      'Tinh thể (hình lục giác) chỉ sáng khi toàn bộ ánh sáng chiếu tới nó, cộng lại, cho đúng màu của hình bên trong. Chỉ cần thừa một màu là tinh thể không sáng.',
    ],
    legendBeams: 'Các đường cho biết lối đi của ánh sáng: ánh sáng trắng là đường liền, đỏ là nét gạch dài, xanh lá là đường xen kẽ nét gạch và chấm, còn xanh dương là đường chấm.',
    legendSplitter: 'Tấm có màu xám giữa hai đường là gương bán mờ. Ánh sáng đi thẳng qua nó và đồng thời bị phản xạ như ở gương, nên tách thành hai.',
    legendPrism: 'Hình tam giác xám là lăng kính. Nếu ánh sáng trắng đi vào qua đáy dày của nó, ánh sáng đỏ đi thẳng ra, còn xanh lá và xanh dương rẽ sang hai bên. Ánh sáng khác đi qua mà không bị thay đổi.',
    legendFilter: 'Hình tròn xám là kính lọc màu. Nó chỉ cho màu của hình bên trong đi qua và chặn các màu khác.',
    legendPolarizer: 'Hình tròn có sọc là kính phân cực. Ánh sáng chưa phân cực đi qua nó và ra ngoài đã phân cực theo hướng của các sọc; ánh sáng đã phân cực chỉ đi qua nếu hướng của nó trùng với các sọc. Nguồn sáng có sọc xám trên ô phát ra ánh sáng đã phân cực sẵn.',
    diff: { easy: 'Dễ', normal: 'Vừa', hard: 'Khó' },
    chapter: (n, name) => `Các mảnh từ chương ${n} của trò chơi, “${name}”${CHAPTER_GLOSS.vi[name] ? ` (${CHAPTER_GLOSS.vi[name]})` : ''}`,
    par: (n) => `Ít nhất: ${n} lần chạm`,
    taps: 'Lần chạm',
    lit: 'Tinh thể {n}/{total}',
    reset: 'Chơi lại từ đầu',
    solved: 'Đã giải xong! {n} lần chạm (ít nhất {par})',
    writeTaps: 'Bạn đã chạm bao nhiêu lần? ______ lần',
    streak: 'Liên tiếp {n} ngày',
    streakNote: 'Cho biết bạn đã giải cả ba bàn chơi liên tiếp bao nhiêu ngày. Ghi chép này chỉ được lưu trong trình duyệt của thiết bị này và không được gửi đi đâu cả.',
    share: 'Chia sẻ kết quả',
    print: 'In trên giấy A4',
    shareTitle: 'PRISM: câu đố ánh sáng mỗi ngày {date}',
    shareLine: '{name} {n} lần chạm (ít nhất {par})',
    shareUnsolved: '{name} chưa giải xong',
    copied: 'Đã sao chép kết quả. Hãy dán vào bất cứ đâu để gửi đi.',
    copyFailed: 'Trình duyệt này không thể chia sẻ hay sao chép kết quả.',
    noscript: 'JavaScript đang bị tắt nên bạn không thể giải các bàn chơi trên màn hình. Hãy in trang này ra và giải trên giấy.',
    pieces: { mirror: 'gương', splitter: 'gương bán mờ', prism: 'lăng kính', polarizer: 'kính phân cực' },
    yesterday: (d) => `Đáp án hôm qua (${d})`,
    answersFor: (d) => `Đáp án ngày ${d}`,
    answerNote: 'Hình tròn đen có số cho biết cần chạm vào mảnh đó bao nhiêu lần. Các đường cho thấy lối đi của ánh sáng khi bàn chơi đã được giải xong. Nếu bàn chơi lớn và các con số nằm sát nhau, hãy xem danh sách bên dưới mỗi hình.',
    tapList: 'Các mảnh cần chạm',
    times: (n) => `${n} lần`,
    archive: 'Các câu đố trước',
    archiveTitle: (d) => `Câu đố ánh sáng ngày ${d}`,
    archiveDesc: (d) => `Ba câu đố ánh sáng ngày ${d}, kèm đáp án.`,
    toToday: 'Đến câu đố hôm nay',
    more: 'Khám phá thêm',
    learn: 'Tìm hiểu ánh sáng hoạt động thế nào',
    play: 'Chơi chương 1 của ứng dụng trên trình duyệt (trò chơi bằng tiếng Anh)',
    harumath: () => '',
    printFoot: 'Đáp án xuất hiện vào ngày hôm sau tại prism.adriven.co/vi/daily/',
  },
  it: {
    title: 'Enigma di luce del giorno',
    desc: 'Ogni giorno tre nuovi enigmi di luce (facile, medio, difficile). Ruota specchi e prismi per portare la luce ai cristalli. Risolvili direttamente nel browser o stampali su un foglio A4 e controlla le soluzioni il giorno dopo. Senza registrazione.',
    lead: 'Ogni giorno ci sono tre nuovi campi di gioco. Tocca un pezzo, come uno specchio o un prisma, per ruotarlo di 90°. Il campo di gioco è risolto quando tutti i cristalli si accendono. Ogni campo di gioco ha una sola soluzione, e le soluzioni compaiono su questa pagina il giorno dopo.',
    legend: [
      'Le piccole forme indicano il colore della luce: il triangolo (▲) è rosso, il quadrato (■) è verde e il cerchio (●) è blu. Se le forme sono due, è il colore ottenuto mescolando le due luci.',
      'Le caselle sono sorgenti di luce. Una casella bianca emette luce del colore della forma al suo interno; una casella tutta nera emette luce bianca. La luce esce dal lato a punta della casella.',
      'Un cristallo (esagono) si accende solo se tutta la luce che lo raggiunge, sommata, dà esattamente il colore della forma al suo interno. Basta un solo colore in più perché non si accenda.',
    ],
    legendBeams: 'Le linee mostrano il percorso della luce: la luce bianca è una linea continua, il rosso è fatto di trattini lunghi, il verde è una linea con trattini e punti alternati e il blu è una linea punteggiata.',
    legendSplitter: 'Una lastra con il grigio tra due linee è uno specchio semiriflettente. La luce lo attraversa in linea retta e allo stesso tempo viene riflessa come da uno specchio, quindi si divide in due.',
    legendPrism: 'Il triangolo grigio è un prisma. Se la luce bianca entra dalla sua base spessa, il rosso esce dritto, mentre il verde e il blu deviano ai due lati. Qualsiasi altra luce lo attraversa senza cambiare.',
    legendFilter: 'Il cerchio grigio è un filtro colorato. Lascia passare solo il colore indicato dalla forma al suo interno e trattiene gli altri.',
    legendPolarizer: 'Il cerchio a strisce è un polarizzatore. La luce non polarizzata lo attraversa ed esce polarizzata nella direzione delle strisce; la luce già polarizzata passa solo se la sua direzione coincide con quella delle strisce. Una sorgente con strisce grigie sulla casella emette luce già polarizzata.',
    diff: { easy: 'Facile', normal: 'Medio', hard: 'Difficile' },
    chapter: (n, name) => `Pezzi del capitolo ${n} del gioco, “${name}”${CHAPTER_GLOSS.it[name] ? ` (${CHAPTER_GLOSS.it[name]})` : ''}`,
    par: (n) => `Minimo: ${n} tocchi`,
    taps: 'Tocchi',
    lit: 'Cristalli {n}/{total}',
    reset: 'Ricomincia',
    solved: 'Risolto! {n} tocchi (minimo {par})',
    writeTaps: 'Quanti tocchi hai fatto? ______ tocchi',
    streak: 'Giorni di fila: {n}',
    streakNote: 'Mostra per quanti giorni di fila hai risolto tutti e tre i campi di gioco. Il registro è salvato solo nel browser di questo dispositivo e non viene inviato da nessuna parte.',
    share: 'Condividi il risultato',
    print: 'Stampa su A4',
    shareTitle: 'PRISM: enigma di luce del giorno {date}',
    shareLine: '{name} {n} tocchi (minimo {par})',
    shareUnsolved: '{name} non ancora risolto',
    copied: 'Risultato copiato. Incollalo dove vuoi per inviarlo.',
    copyFailed: 'Questo browser non è riuscito a condividere né a copiare il risultato.',
    noscript: 'JavaScript è disattivato, quindi non puoi risolvere i campi di gioco sullo schermo. Stampa la pagina e risolvili su carta.',
    pieces: { mirror: 'specchio', splitter: 'specchio semiriflettente', prism: 'prisma', polarizer: 'polarizzatore' },
    yesterday: (d) => `Soluzioni di ieri (${d})`,
    answersFor: (d) => `Soluzioni del ${d}`,
    answerNote: 'Il cerchio nero con un numero indica quante volte devi toccare quel pezzo. Le linee mostrano il percorso della luce quando il campo di gioco è risolto. Se il campo di gioco è grande e i numeri sono molto vicini, guarda l’elenco sotto ogni immagine.',
    tapList: 'Pezzi da toccare',
    times: (n) => `${n} ${n === 1 ? 'volta' : 'volte'}`,
    archive: 'Enigmi precedenti',
    archiveTitle: (d) => `Enigmi di luce del ${d}`,
    archiveDesc: (d) => `I tre enigmi di luce del ${d}, con le soluzioni.`,
    toToday: 'Vai all’enigma di oggi',
    more: 'Continua a esplorare',
    learn: 'Scopri come si comporta la luce',
    play: 'Gioca nel browser il capitolo 1 dell’app (il gioco è in inglese)',
    harumath: () => '',
    printFoot: 'Le soluzioni compaiono il giorno dopo su prism.adriven.co/it/daily/',
  },
  tr: {
    title: 'Günün ışık bulmacası',
    desc: 'Her gün üç yeni ışık bulmacası (kolay, orta, zor). Işığı kristallere ulaştırmak için aynaları ve prizmaları döndür. Doğrudan tarayıcıda çöz ya da A4 kâğıda yazdır, çözümlere ertesi gün bak. Kayıt gerekmez.',
    lead: 'Her gün üç yeni tahta var. Ayna ya da prizma gibi bir parçaya dokun, parça 90° döner. Tüm kristaller yanınca tahta çözülmüş olur. Her tahtanın tek bir çözümü vardır ve çözümler ertesi gün bu sayfada yayımlanır.',
    legend: [
      'Küçük şekiller ışığın rengini gösterir: üçgen (▲) kırmızı, kare (■) yeşil ve daire (●) mavidir. İki şekil varsa, bu iki ışığın karışımından çıkan renktir.',
      'Kutular ışık kaynaklarıdır. Beyaz bir kutu, içindeki şeklin renginde ışık yayar; tamamen siyah bir kutu beyaz ışık yayar. Işık kutunun sivri kenarından çıkar.',
      'Bir kristal (altıgen), ona ulaşan tüm ışık toplandığında tam olarak içindeki şeklin rengini veriyorsa yanar. Fazladan tek bir renk bile gelirse yanmaz.',
    ],
    legendBeams: 'Çizgiler ışığın yolunu gösterir: beyaz ışık düz çizgi, kırmızı uzun çizgiler, yeşil çizgi ve noktaların art arda geldiği bir hat, mavi ise noktalı çizgidir.',
    legendSplitter: 'İki çizgi arasında gri bulunan levha yarı geçirgen aynadır. Işık ondan düz geçer ve aynı anda bir aynadaymış gibi yansır; yani ikiye bölünür.',
    legendPrism: 'Gri üçgen bir prizmadır. Beyaz ışık kalın tabanından girerse kırmızı düz çıkar, yeşil ve mavi iki yana sapar. Başka her ışık değişmeden geçer.',
    legendFilter: 'Gri daire bir renk filtresidir. Yalnızca içindeki şeklin gösterdiği rengi geçirir, diğer renkleri tutar.',
    legendPolarizer: 'Çizgili daire bir polarizördür. Kutuplanmamış ışık ondan geçer ve çizgilerin yönünde kutuplanmış olarak çıkar; zaten kutuplanmış ışık ancak yönü çizgilerle aynıysa geçer. Kutusunda gri çizgiler bulunan ışık kaynağı, önceden kutuplanmış ışık yayar.',
    diff: { easy: 'Kolay', normal: 'Orta', hard: 'Zor' },
    chapter: (n, name) => `Oyunun ${n}. bölümünden parçalar, “${name}”${CHAPTER_GLOSS.tr[name] ? ` (${CHAPTER_GLOSS.tr[name]})` : ''}`,
    par: (n) => `En az: ${n} dokunuş`,
    taps: 'Dokunuş',
    lit: 'Kristal {n}/{total}',
    reset: 'Baştan başla',
    solved: 'Çözüldü! {n} dokunuş (en az {par})',
    writeTaps: 'Kaç kez dokundun? ______ dokunuş',
    streak: 'Üst üste {n} gün',
    streakNote: 'Üç tahtayı da üst üste kaç gün çözdüğünü gösterir. Bu kayıt yalnızca bu cihazın tarayıcısında saklanır ve hiçbir yere gönderilmez.',
    share: 'Sonucu paylaş',
    print: 'A4 kâğıda yazdır',
    shareTitle: 'PRISM: günün ışık bulmacası {date}',
    shareLine: '{name} {n} dokunuş (en az {par})',
    shareUnsolved: '{name} henüz çözülmedi',
    copied: 'Sonuç kopyalandı. Göndermek için istediğin yere yapıştır.',
    copyFailed: 'Bu tarayıcı sonucu ne paylaşabildi ne de kopyalayabildi.',
    noscript: 'JavaScript kapalı, bu yüzden tahtaları ekranda çözemezsin. Sayfayı yazdır ve kâğıt üzerinde çöz.',
    pieces: { mirror: 'ayna', splitter: 'yarı geçirgen ayna', prism: 'prizma', polarizer: 'polarizör' },
    yesterday: (d) => `Dünün çözümleri (${d})`,
    answersFor: (d) => `${d} çözümleri`,
    answerNote: 'Sayılı siyah daire, o parçaya kaç kez dokunman gerektiğini gösterir. Çizgiler, tahta çözüldüğünde ışığın yolunu gösterir. Tahta büyükse ve sayılar birbirine çok yakınsa, her resmin altındaki listeye bak.',
    tapList: 'Dokunulacak parçalar',
    times: (n) => `${n} kez`,
    archive: 'Önceki bulmacalar',
    archiveTitle: (d) => `${d} ışık bulmacaları`,
    archiveDesc: (d) => `${d} tarihli üç ışık bulmacası, çözümleriyle birlikte.`,
    toToday: 'Bugünün bulmacasına git',
    more: 'Keşfetmeye devam et',
    learn: 'Işığın nasıl davrandığını öğren',
    play: 'Uygulamanın 1. bölümünü tarayıcıda oyna (oyun İngilizcedir)',
    harumath: () => '',
    printFoot: 'Çözümler ertesi gün prism.adriven.co/tr/daily/ adresinde yayımlanır',
  },
  'zh-Hant': {
    title: '每日光線謎題',
    desc: '每天三道新的光線謎題（簡單、普通、困難）。轉動鏡子和稜鏡，把光送到水晶上。可以直接在瀏覽器裡解，也可以列印成 A4 紙本來做，隔天再來看解答。不用註冊。',
    lead: '每天出三個新棋盤。點一下鏡子、稜鏡等零件，它就會轉 90°。所有水晶都亮起來，這個棋盤就解開了。每個棋盤只有一個解答，解答會在隔天出現在這個頁面上。',
    legend: [
      '小圖形代表光的顏色：三角形（▲）是紅，正方形（■）是綠，圓形（●）是藍；有兩個圖形就是這兩種光混合出來的顏色。',
      '方框是光源。白色方框發出框內圖形顏色的光，塗黑的方框發出白光。光從方框尖的一側射出。',
      '照到水晶（六邊形）上的光加起來的顏色，必須和水晶裡的圖形完全一樣，水晶才會亮。多照到任何一種顏色都不會亮。',
    ],
    legendBeams: '線條是光經過的路徑：白光是實線，紅光是長虛線，綠光是點劃線，藍光是點線。',
    legendSplitter: '兩條線之間是灰色的板子，那是半透鏡。光一邊直接穿過，一邊像鏡子一樣轉彎，分成兩道。',
    legendPrism: '灰色三角形是稜鏡。白光從粗的底邊射入後，紅光直行，綠光和藍光分別往兩側分開。其他光直接穿過。',
    legendFilter: '灰色圓形是濾色鏡。只有框內圖形所代表的顏色能通過，其他顏色都會被濾掉。',
    legendPolarizer: '帶條紋的圓形是偏光片。未偏振的光穿過後，會變成沿著條紋方向的偏振光；已經偏振的光，只有方向和條紋一致時才能穿過。方框上有灰色條紋的光源，發出的就是已經偏振的光。',
    diff: { easy: '簡單', normal: '普通', hard: '困難' },
    chapter: (n, name) => `遊戲第 ${n} 章「${name}」的零件${CHAPTER_GLOSS['zh-Hant'][name] ? `（${CHAPTER_GLOSS['zh-Hant'][name]}）` : ''}`,
    par: (n) => `最少 ${n} 次點擊`,
    taps: '點擊',
    lit: '水晶 {n}/{total}',
    reset: '重新開始',
    solved: '解開了！{n} 次點擊（最少 {par} 次）',
    writeTaps: '你點了幾次？______ 次',
    streak: '連續 {n} 天',
    streakNote: '顯示連續幾天解開了全部三個棋盤。這筆紀錄只儲存在這台裝置的瀏覽器裡，不會傳送到任何地方。',
    share: '分享結果',
    print: '用 A4 列印',
    shareTitle: 'PRISM 每日光線謎題 {date}',
    shareLine: '{name} {n} 次（最少 {par}）',
    shareUnsolved: '{name} 還沒解開',
    copied: '已複製結果，貼到任何地方就能傳送。',
    copyFailed: '這個瀏覽器無法分享或複製結果。',
    noscript: 'JavaScript 已關閉，無法在螢幕上解題。請把這一頁列印出來，在紙上做。',
    pieces: { mirror: '鏡子', splitter: '半透鏡', prism: '稜鏡', polarizer: '偏光片' },
    yesterday: (d) => `昨天（${d}）的解答`,
    answersFor: (d) => `${d}的解答`,
    answerNote: '帶數字的黑色圓圈表示這個零件要點幾次。線條是解開之後光經過的路徑。棋盤較大、數字擠在一起時，請看圖下方的文字清單。',
    tapList: '要點的零件',
    times: (n) => `${n} 次`,
    archive: '過去的謎題',
    archiveTitle: (d) => `${d}的光線謎題`,
    archiveDesc: (d) => `${d}的三道光線謎題和解答。`,
    toToday: '前往今天的謎題',
    more: '繼續探索',
    learn: '認識光的性質',
    play: '在瀏覽器裡玩應用程式的第 1 章（遊戲為英文）',
    harumath: () => '',
    printFoot: '解答隔天會出現在 prism.adriven.co/zh-Hant/daily/ 。',
  },
  th: {
    title: 'ปริศนาแสงประจำวัน',
    desc: 'ปริศนาแสงใหม่ 3 ข้อทุกวัน (ง่าย ปานกลาง ยาก) หมุนกระจกและปริซึมเพื่อนำแสงไปยังคริสตัล แก้บนเบราว์เซอร์ได้ทันที หรือพิมพ์เป็นกระดาษ A4 แล้วดูเฉลยในวันถัดไป ไม่ต้องลงทะเบียน',
    lead: 'ทุกวันมีกระดานใหม่ 3 อัน แตะชิ้นส่วนอย่างกระจกหรือปริซึมแล้วชิ้นส่วนจะหมุน 90° เมื่อคริสตัลทุกก้อนสว่าง กระดานนั้นก็ผ่าน กระดานแต่ละอันมีคำตอบเดียว และเฉลยจะขึ้นในหน้านี้ในวันถัดไป',
    legend: [
      'รูปร่างเล็กๆ บอกสีของแสง: สามเหลี่ยม (▲) คือสีแดง สี่เหลี่ยมจัตุรัส (■) คือสีเขียว และวงกลม (●) คือสีน้ำเงิน ถ้ามีสองรูปร่าง นั่นคือสีที่ได้จากการผสมแสงสองสีนี้',
      'กล่องคือแหล่งกำเนิดแสง กล่องสีขาวปล่อยแสงสีเดียวกับรูปร่างข้างใน ส่วนกล่องสีดำทึบปล่อยแสงสีขาว แสงออกจากด้านแหลมของกล่อง',
      'คริสตัล (หกเหลี่ยม) จะสว่างก็ต่อเมื่อแสงทั้งหมดที่มาถึงรวมกันแล้วได้สีเดียวกับรูปร่างข้างในพอดี ถ้ามีสีเกินมาแม้เพียงสีเดียว คริสตัลจะไม่สว่าง',
    ],
    legendBeams: 'เส้นแสดงเส้นทางของแสง: แสงสีขาวเป็นเส้นทึบ สีแดงเป็นเส้นประยาว สีเขียวเป็นเส้นประสลับจุด และสีน้ำเงินเป็นเส้นจุด',
    legendSplitter: 'แผ่นสีเทาระหว่างเส้นสองเส้นคือกระจกกึ่งสะท้อน แสงผ่านตรงไปได้ และสะท้อนเหมือนกระจกไปพร้อมกัน จึงแยกเป็นสองลำ',
    legendPrism: 'สามเหลี่ยมสีเทาคือปริซึม ถ้าแสงสีขาวเข้าทางฐานด้านหนา แสงสีแดงจะออกตรงไป ส่วนสีเขียวกับสีน้ำเงินจะแยกไปสองข้าง แสงอื่นผ่านไปโดยไม่เปลี่ยน',
    legendFilter: 'วงกลมสีเทาคือฟิลเตอร์สี ปล่อยผ่านเฉพาะสีที่รูปร่างข้างในบอก และกันสีอื่นไว้',
    legendPolarizer: 'วงกลมที่มีลายเส้นคือแผ่นโพลาไรซ์ แสงที่ยังไม่โพลาไรซ์เมื่อผ่านแล้วจะกลายเป็นแสงโพลาไรซ์ในทิศของลายเส้น ส่วนแสงที่โพลาไรซ์อยู่แล้วจะผ่านได้ก็ต่อเมื่อทิศตรงกับลายเส้น แหล่งกำเนิดแสงที่มีลายเส้นสีเทาบนกล่องปล่อยแสงที่โพลาไรซ์มาแล้ว',
    diff: { easy: 'ง่าย', normal: 'ปานกลาง', hard: 'ยาก' },
    chapter: (n, name) => `ชิ้นส่วนจากบทที่ ${n} ของเกม “${name}”${CHAPTER_GLOSS.th[name] ? ` (${CHAPTER_GLOSS.th[name]})` : ''}`,
    par: (n) => `ขั้นต่ำ ${n} ครั้ง`,
    taps: 'การแตะ',
    lit: 'คริสตัล {n}/{total}',
    reset: 'เริ่มใหม่',
    solved: 'ผ่านแล้ว! แตะ {n} ครั้ง (ขั้นต่ำ {par})',
    writeTaps: 'แตะไปกี่ครั้ง ______ ครั้ง',
    streak: 'ต่อเนื่อง {n} วัน',
    streakNote: 'แสดงว่าแก้ครบทั้งสามกระดานต่อเนื่องกันมากี่วัน บันทึกนี้เก็บไว้ในเบราว์เซอร์ของอุปกรณ์เครื่องนี้เท่านั้น และไม่ถูกส่งไปที่ไหน',
    share: 'แชร์ผลลัพธ์',
    print: 'พิมพ์เป็น A4',
    shareTitle: 'PRISM ปริศนาแสงประจำวัน {date}',
    shareLine: '{name} แตะ {n} ครั้ง (ขั้นต่ำ {par})',
    shareUnsolved: '{name} ยังไม่ผ่าน',
    copied: 'คัดลอกผลลัพธ์แล้ว วางที่ไหนก็ได้เพื่อส่ง',
    copyFailed: 'เบราว์เซอร์นี้แชร์หรือคัดลอกผลลัพธ์ไม่ได้',
    noscript: 'JavaScript ปิดอยู่ จึงแก้กระดานบนหน้าจอไม่ได้ ให้พิมพ์หน้านี้ออกมาแล้วแก้บนกระดาษ',
    pieces: { mirror: 'กระจก', splitter: 'กระจกกึ่งสะท้อน', prism: 'ปริซึม', polarizer: 'แผ่นโพลาไรซ์' },
    yesterday: (d) => `เฉลยของเมื่อวาน (${d})`,
    answersFor: (d) => `เฉลยของ ${d}`,
    answerNote: 'วงกลมสีดำที่มีตัวเลขบอกว่าต้องแตะชิ้นส่วนนั้นกี่ครั้ง เส้นแสดงเส้นทางของแสงเมื่อกระดานผ่านแล้ว ถ้ากระดานใหญ่และตัวเลขอยู่ชิดกัน ให้ดูรายการใต้ภาพ',
    tapList: 'ชิ้นส่วนที่ต้องแตะ',
    times: (n) => `${n} ครั้ง`,
    archive: 'ปริศนาก่อนหน้า',
    archiveTitle: (d) => `ปริศนาแสง ${d}`,
    archiveDesc: (d) => `ปริศนาแสง 3 ข้อของ ${d} พร้อมเฉลย`,
    toToday: 'ไปที่ปริศนาของวันนี้',
    more: 'สำรวจต่อ',
    learn: 'เรียนรู้ว่าแสงทำงานอย่างไร',
    play: 'เล่นบทที่ 1 ของแอปบนเบราว์เซอร์ (เกมเป็นภาษาอังกฤษ)',
    harumath: () => '',
    printFoot: 'เฉลยจะขึ้นในวันถัดไปที่ prism.adriven.co/th/daily/',
  },
  ru: {
    title: 'Головоломка со светом дня',
    desc: 'Каждый день три новые головоломки со светом (лёгкая, средняя, сложная). Поворачивайте зеркала и призмы, чтобы направить свет на кристаллы. Решайте прямо в браузере или распечатайте на A4, а ответы смотрите на следующий день. Регистрация не нужна.',
    lead: 'Каждый день выходят три новых поля. Нажмите на элемент, например на зеркало или призму, и он повернётся на 90°. Когда загорятся все кристаллы, поле решено. У каждого поля одно решение, а ответы появляются на этой странице на следующий день.',
    legend: [
      'Маленькие фигуры показывают цвет света: треугольник (▲) – красный, квадрат (■) – зелёный, круг (●) – синий. Если фигур две, это цвет, который получается при смешении этих двух лучей.',
      'Квадраты – это источники света. Белый квадрат излучает свет того цвета, какого фигура внутри; закрашенный чёрный излучает белый свет. Свет выходит из заострённой стороны квадрата.',
      'Кристалл (шестиугольник) загорается, только если весь свет, который на него попадает, в сумме даёт в точности цвет фигуры внутри. Если придёт хоть один лишний цвет, кристалл не загорится.',
    ],
    legendBeams: 'Линии показывают путь света: белый свет – сплошная линия, красный – длинные штрихи, зелёный – штрих-пунктир, синий – пунктир из точек.',
    legendSplitter: 'Серая пластина между двумя линиями – полупрозрачное зеркало. Свет проходит через неё прямо и одновременно отражается, как от зеркала, то есть делится на два луча.',
    legendPrism: 'Серый треугольник – призма. Если белый свет входит через её толстое основание, красный идёт прямо, а зелёный и синий расходятся в стороны. Любой другой свет проходит без изменений.',
    legendFilter: 'Серый круг – цветной светофильтр. Он пропускает только тот цвет, который показывает фигура внутри, и задерживает остальные.',
    legendPolarizer: 'Круг с полосами – поляризатор. Неполяризованный свет проходит через него и выходит поляризованным вдоль полос; уже поляризованный свет проходит, только если его направление совпадает с полосами. Источник света с серыми полосами на квадрате излучает уже поляризованный свет.',
    diff: { easy: 'Лёгкая', normal: 'Средняя', hard: 'Сложная' },
    chapter: (n, name) => `Элементы из главы ${n} игры, «${name}»${CHAPTER_GLOSS.ru[name] ? ` (${CHAPTER_GLOSS.ru[name]})` : ''}`,
    par: (n) => `Минимум нажатий: ${n}`,
    taps: 'Нажатия',
    lit: 'Кристаллы {n}/{total}',
    reset: 'Начать заново',
    solved: 'Решено! Нажатий: {n} (минимум {par})',
    writeTaps: 'Сколько раз вы нажали? ______',
    streak: 'Дней подряд: {n}',
    streakNote: 'Показывает, сколько дней подряд вы решали все три поля. Эта запись хранится только в браузере этого устройства и никуда не отправляется.',
    share: 'Поделиться результатом',
    print: 'Распечатать на A4',
    shareTitle: 'PRISM: головоломка со светом дня, {date}',
    shareLine: '{name}: нажатий {n} (минимум {par})',
    shareUnsolved: '{name}: ещё не решено',
    copied: 'Результат скопирован. Вставьте его куда угодно, чтобы отправить.',
    copyFailed: 'Этот браузер не может ни поделиться результатом, ни скопировать его.',
    noscript: 'JavaScript отключён, поэтому решать поля на экране нельзя. Распечатайте страницу и решайте на бумаге.',
    pieces: { mirror: 'зеркало', splitter: 'полупрозрачное зеркало', prism: 'призма', polarizer: 'поляризатор' },
    yesterday: (d) => `Ответы за вчера (${d})`,
    answersFor: (d) => `Ответы за ${d}`,
    answerNote: 'Чёрный кружок с числом показывает, сколько раз нужно нажать на этот элемент. Линии показывают путь света, когда поле решено. Если поле большое и числа стоят слишком тесно, смотрите список под рисунком.',
    tapList: 'Элементы, на которые нужно нажать',
    times: (n) => `×${n}`,
    archive: 'Прошлые головоломки',
    archiveTitle: (d) => `Головоломки со светом, ${d}`,
    archiveDesc: (d) => `Три головоломки со светом за ${d} с ответами.`,
    toToday: 'К сегодняшней головоломке',
    more: 'Узнать больше',
    learn: 'Узнать, как ведёт себя свет',
    play: 'Сыграть в 1-ю главу приложения в браузере (игра на английском)',
    harumath: () => '',
    printFoot: 'Ответы появятся на следующий день на prism.adriven.co/ru/daily/',
  },
};

/**
 * 챕터 이름. 2026-12-03 전에 넘어온 boards.json의 chapterName에는 ko·en만 있어서 일본어·중국어는 여기서 채운다.
 * 값은 prism 저장소 `src/game/i18n.ts`의 chapterNames와 같다.
 */
const CHAPTER_NAMES = {
  ja: ['反射', '分割', '分散', '混色', 'フィルター', '収束', '偏光'],
  'zh-Hans': ['反射', '分束', '色散', '混色', '滤光', '汇聚', '偏振'],
};
const chapterNameOf = (b, lang) => b.chapterName[lang] ?? CHAPTER_NAMES[lang]?.[b.chapter - 1] ?? b.chapterName.en;

const LOCALE = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', 'zh-Hans': 'zh-CN', es: 'es-ES', fr: 'fr-FR', id: 'id-ID', de: 'de-DE', 'pt-BR': 'pt-BR', vi: 'vi-VN', it: 'it-IT', tr: 'tr-TR', 'zh-Hant': 'zh-Hant-TW', th: 'th-TH-u-ca-gregory', ru: 'ru-RU' };
const longDate = (lang, d) =>
  new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(new Date(`${d}T00:00:00Z`));
const shortDate = (lang, d) =>
  new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', month: 'long', day: 'numeric' }).format(new Date(`${d}T00:00:00Z`));

/** 사이트에 넘어와 있는 날짜들(오래된 것부터). */
function loadDays(root) {
  const dir = resolve(root, 'daily');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort()
    .map((d) => JSON.parse(readFileSync(resolve(dir, d, 'assets', 'boards.json'), 'utf8')));
}

const isDayBefore = (a, b) => Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`) === 86_400_000;

const asset = (date, name) => `/daily/${date}/assets/${name}`;

/** 늘 쓰는 설명 + 그날 판에 실제로 나오는 조각의 설명만. 규칙은 엔진(prism src/engine/beam.ts)과 같아야 한다. */
function legendHtml(t, boards) {
  const has = (type) => boards.some((b) => b.level.pieces.some((p) => p.type === type || (type === 'polarizer' && p.pol)));
  return [...t.legend, has('splitter') && t.legendSplitter, has('prism') && t.legendPrism, has('filter') && t.legendFilter, has('polarizer') && t.legendPolarizer]
    .filter(Boolean)
    .map((s) => `        <p>${esc(s)}</p>`)
    // 빛줄기 설명은 화면용이다. 인쇄한 문제 판에는 빛줄기가 없다.
    .concat(`        <p class="screen-only">${esc(t.legendBeams)}</p>`)
    .join('\n');
}

function boardCard(lang, day, b, i) {
  const t = T[lang];
  const alt = `${t.diff[b.difficulty]} ${b.grid.cols}×${b.grid.rows}`;
  return `        <section class="daily-board" data-board="${i}" aria-labelledby="daily-${b.difficulty}">
          <h2 id="daily-${b.difficulty}">${esc(t.diff[b.difficulty])}</h2>
          <p class="daily-board__meta">${esc(t.chapter(b.chapter, chapterNameOf(b, lang)))} · ${esc(t.par(b.par))}</p>
          <div class="daily-board__stage screen-only" data-stage><img src="${asset(day.date, `${b.difficulty}-puzzle.svg`)}" alt="${esc(alt)}" width="300" height="300" /></div>
          <img class="daily-board__paper print-only" src="${asset(day.date, `${b.difficulty}-puzzle.svg`)}" alt="${esc(alt)}" />
          <p class="daily-board__stats screen-only">${esc(t.taps)} <strong data-taps>0</strong> · <span data-lit></span></p>
          <p class="daily-board__status screen-only" data-status role="status"></p>
          <p class="actions"><button class="button button--secondary" type="button" data-reset>${esc(t.reset)}</button></p>
          <p class="print-only">${esc(t.writeTaps)}</p>
        </section>`;
}

/** 정답(지난 날짜): 그림과 글자 목록 둘 다. 탭 표지가 붙어 보이는 큰 판에서도 글자로 읽을 수 있게. */
function answersHtml(lang, day, heading) {
  const t = T[lang];
  const items = day.boards.map((b) => `          <figure class="daily-answer">
            <img src="${asset(day.date, `${b.difficulty}-answer.svg`)}" alt="${esc(`${t.diff[b.difficulty]} ${t.answersFor(day.date)}`)}" loading="lazy" />
            <figcaption><strong>${esc(t.diff[b.difficulty])}</strong> · ${esc(t.tapList)}: ${b.solution.map((s) => `${s.cell} ${esc(t.times(s.taps))}`).join(', ')}</figcaption>
          </figure>`);
  return `      <section class="section" aria-labelledby="daily-answers">
        <h2 id="daily-answers">${esc(heading)}</h2>
        <p>${esc(t.answerNote)}</p>
        <div class="daily-answers">
${items.join('\n')}
        </div>
      </section>`;
}

function playerData(lang, day) {
  const t = T[lang];
  const data = {
    date: day.date,
    boards: day.boards.map((b) => ({ difficulty: b.difficulty, level: b.level })),
    text: {
      pieces: t.pieces,
      difficulty: t.diff,
      solved: t.solved,
      lit: t.lit,
      streak: t.streak,
      shareTitle: t.shareTitle,
      shareLine: t.shareLine,
      shareUnsolved: t.shareUnsolved,
      copied: t.copied,
      copyFailed: t.copyFailed,
      url: ORIGIN + dailyPath(lang),
    },
  };
  // </script>가 끼어들 수 없게 < 를 이스케이프한다.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function todayPage(lang, days) {
  const t = T[lang];
  const day = days.at(-1);
  const yesterday = days.at(-2);
  const path = dailyPath(lang);
  const past = days.slice(0, -1).reverse();
  const harumath = lang === 'ko' ? `\n        <p>${t.harumath(harumathHref('daily'))}</p>` : '';

  return page({
    lang,
    title: `${t.title} | PRISM`,
    h1: t.title,
    desc: t.desc,
    path,
    alternates: Object.fromEntries(LEARN_LANGS.map((l) => [l, dailyPath(l)])),
    section: 'daily',
    crumbs: [[UI[lang].home, homeOf(lang)]],
    ld: [{
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: t.title,
      description: t.desc,
      inLanguage: lang,
      url: ORIGIN + path,
      learningResourceType: 'Puzzle',
      educationalLevel: { ko: '초등 5학년 이상', ja: '小学校高学年から', 'zh-Hans': '小学高年级及以上', es: 'A partir de 5.º de primaria', fr: 'À partir du CM2', id: 'Mulai kelas 5 SD', de: 'Ab 10 Jahren', 'pt-BR': 'A partir do 5º ano do Ensino Fundamental', vi: 'Từ lớp 5 tiểu học', it: 'Dalla classe quinta della primaria', tr: 'İlkokul üst sınıflarından itibaren', 'zh-Hant': '國小高年級以上', th: 'ตั้งแต่ชั้นประถมศึกษาปีที่ 5', ru: 'С 10 лет' }[lang] ?? 'Ages 10 and up',
      isAccessibleForFree: true,
      dateModified: day.date,
      publisher: ORG,
      teaches: ['reflection', 'dispersion', 'light-mixing'].map((s) => CONCEPTS.find((c) => c.slug === s)[lang]),
      about: { '@type': 'Thing', name: { ko: '광학', en: 'Optics', ja: '光学', 'zh-Hans': '光学', es: 'Óptica', fr: 'Optique', id: 'Optika', de: 'Optik', 'pt-BR': 'Óptica', vi: 'Quang học', it: 'Ottica', tr: 'Optik', 'zh-Hant': '光學', th: 'ทัศนศาสตร์', ru: 'Оптика' }[lang] },
    }],
    main: `      <header class="page-head">
        <h1>${esc(t.title)}</h1>
        <p class="page-head__date"><time datetime="${day.date}">${esc(longDate(lang, day.date))}</time></p>
        <p class="lead screen-only">${esc(t.lead)}</p>
        <p class="print-only">${esc(t.printFoot)}</p>
      </header>
      <noscript><p class="callout callout--note">${esc(t.noscript)}</p></noscript>
      <div class="daily-legend">
${legendHtml(t, day.boards)}
      </div>
      <div class="daily-boards">
${day.boards.map((b, i) => boardCard(lang, day, b, i)).join('\n')}
      </div>
      <section class="section screen-only daily-record" aria-label="${esc(t.share)}">
        <p class="daily-record__streak" data-streak></p>
        <p class="daily-record__note">${esc(t.streakNote)}</p>
        <p class="actions">
          <button class="button" type="button" data-share>${esc(t.share)}</button>
          <button class="button button--secondary" type="button" data-print>${esc(t.print)}</button>
        </p>
        <p data-share-status role="status"></p>
      </section>
${yesterday ? `<div class="screen-only">\n${answersHtml(lang, yesterday, (isDayBefore(yesterday.date, day.date) ? t.yesterday : t.answersFor)(shortDate(lang, yesterday.date)))}\n</div>` : ''}
      <section class="section screen-only" aria-labelledby="daily-more">
        <h2 id="daily-more">${esc(t.more)}</h2>
        <ul>
          <li><a href="${learnPath(lang)}">${esc(t.learn)}</a></li>
          <li><a href="/play/">${esc(t.play)}</a></li>
        </ul>${harumath}
      </section>${past.length ? `
      <section class="section screen-only" aria-labelledby="daily-archive">
        <h2 id="daily-archive">${esc(t.archive)}</h2>
        <ul>
${past.map((d) => `          <li><a href="${dailyPath(lang, d.date)}">${esc(longDate(lang, d.date))}</a></li>`).join('\n')}
        </ul>
      </section>` : ''}
      <script type="application/json" id="daily-data">${playerData(lang, day)}</script>
      <script src="/daily/player.js" defer></script>`,
  });
}

function archivePage(lang, day) {
  const t = T[lang];
  const d = longDate(lang, day.date);
  return page({
    lang,
    title: `${t.archiveTitle(d)} | PRISM`,
    h1: t.archiveTitle(d),
    desc: t.archiveDesc(d),
    path: dailyPath(lang, day.date),
    alternates: Object.fromEntries(LEARN_LANGS.map((l) => [l, dailyPath(l, day.date)])),
    section: 'daily',
    noindex: true,
    crumbs: [[UI[lang].home, homeOf(lang)], [t.title, dailyPath(lang)]],
    main: `      <header class="page-head">
        <h1>${esc(t.archiveTitle(d))}</h1>
      </header>
      <div class="daily-legend">
${legendHtml(t, day.boards)}
      </div>
      <div class="daily-boards">
${day.boards.map((b) => `        <figure class="daily-answer">
          <img src="${asset(day.date, `${b.difficulty}-puzzle.svg`)}" alt="${esc(`${t.diff[b.difficulty]} ${b.grid.cols}×${b.grid.rows}`)}" />
          <figcaption><strong>${esc(t.diff[b.difficulty])}</strong> · ${esc(t.chapter(b.chapter, chapterNameOf(b, lang)))} · ${esc(t.par(b.par))}</figcaption>
        </figure>`).join('\n')}
      </div>
${answersHtml(lang, day, t.answersFor(d))}
      <p class="actions"><a class="button button--secondary" href="${dailyPath(lang)}">${esc(t.toToday)}</a></p>`,
  });
}

/** { path, html, updated, noindex } 목록. 판이 하나도 없으면 빈 목록(페이지를 만들지 않는다). */
export function dailyPages(root) {
  const days = loadDays(root);
  if (!days.length) return [];
  const out = [];
  for (const lang of LEARN_LANGS) {
    out.push({ path: dailyPath(lang), html: todayPage(lang, days), updated: days.at(-1).date });
    for (const day of days.slice(0, -1)) out.push({ path: dailyPath(lang, day.date), html: archivePage(lang, day), updated: day.date, noindex: true });
  }
  return out;
}
