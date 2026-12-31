/**
 * 개념 페이지 그림(`img/learn/<개념>-<언어>.svg`)을 만든다. `node tools/learn-diagrams.mjs`
 *
 * 2026-12-03: 검색에서 「law of reflection diagram」「반사각」「beam splitter」처럼 그림을 찾는 질문이
 * 들어오는데 개념 페이지에 원리 그림이 없었다(분산 페이지는 손으로 그린 `dispersion-prism-en.svg`가
 * 먼저 있다). 그림마다 글자만 언어별로 다르고 모양은 같으므로 여기서 한꺼번에 그린다.
 * 그림을 고치면 이 파일을 고치고 다시 돌린다. 만든 SVG는 저장소에 커밋한다(빌드가 이 스크립트를 부르지 않는다).
 *
 * 그림 속 사실은 각 `learn/<개념>.mjs` 본문과 맞춘다. 수소 선 스펙트럼의 파장(410·434·486·656nm)은
 * 발머 계열의 보이는 네 선이다.
 *
 * 2026-12-03: 스페인어·프랑스어(es·fr) 글자를 더했다. desc는 각 개념 페이지 es·fr 블록의 그림 alt와 같은 문장이다
 * (alt 앞에 「Figura: 」「Figure : 」만 붙는다). 프랑스어는 쌍점·쌍반점 앞에 공백을 둔다.
 *
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. desc도 개념 페이지 그림 alt와 같은 문장이다
 * (alt 앞에 「Gambar: 」「Abbildung: 」「Figura: 」를 붙인다). 독일어 법선은 「Lot」, 포르투갈어는 「reta normal」.
 * 세 언어 모두 분산 그림의 빨강 글자가 길어 일본어처럼 redY로 빛줄기 위에 올렸다.
 *
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. desc는 개념 페이지 그림 alt와 같은 문장이어야 한다(alt 앞에
 * 「Hình: 」「Figura: 」「Şekil: 」). 빛의 합성 이름은 xanh lơ·đỏ tươi / ciano·magenta / camgöbeği·magenta, 분산 그림은 세 언어 모두 redY.
 *
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. desc는 개념 페이지 그림 alt와 같은 문장(alt 앞에 「圖：」「ภาพ: 」「Рисунок: 」).
 * 반사·합성·필터 그림의 desc는 learn/*.mjs의 th·ru·zh-Hant alt에서 그대로 옮겼고, 나머지 네 그림(반투명 거울·편광·스펙트럼·분산)은
 * 개념 페이지 alt가 이 파일 desc와 같은 문장인지 확인할 것. 글꼴 목록에 PingFang TC·Noto Sans CJK TC·Thonburi·Noto Sans Thai를 더했다.
 * 러시아어·태국어 글자는 상자에 맞게 짧게 줄였다(스펙트럼 두 줄 설명은 한 줄 540px 이내, 분산은 redY로 빛줄기 위에 올림).
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'img/learn');

const INK = '#1d1d1b';
const BG = '#f4f0e8';
const FONT = "Helvetica, Arial, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Hiragino Sans', 'PingFang SC', 'PingFang TC', 'Noto Sans CJK JP', 'Noto Sans CJK TC', 'Thonburi', 'Noto Sans Thai', sans-serif";
const LANG_ATTR = { ko: 'ko', en: 'en', ja: 'ja', 'zh-Hans': 'zh-Hans', es: 'es', fr: 'fr', id: 'id', de: 'de', 'pt-BR': 'pt-BR', vi: 'vi', it: 'it', tr: 'tr', 'zh-Hant': 'zh-Hant', th: 'th', ru: 'ru' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** 여러 줄 글자. lines가 글자 하나면 한 줄. */
function label(x, y, lines, { size = 18, anchor = 'middle', weight, fill = INK, lh = 1.25 } = {}) {
  const ls = Array.isArray(lines) ? lines : [lines];
  const w = weight ? ` font-weight="${weight}"` : '';
  if (ls.length === 1) return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}"${w}>${esc(ls[0])}</text>`;
  return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}"${w}>${ls
    .map((l, i) => `<tspan x="${x}" dy="${i ? size * lh : 0}">${esc(l)}</tspan>`)
    .join('')}</text>`;
}

function svg(lang, w, h, title, desc, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d" xml:lang="${LANG_ATTR[lang]}">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(desc)}</desc>
  <defs>
    <marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}"/></marker>
    <marker id="mid" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}"/></marker>
  </defs>
  <rect width="${w}" height="${h}" fill="${BG}"/>
  <g font-family="${FONT}">
${body}
  </g>
</svg>
`;
}

/** 굵은 빛줄기. 가운데에 방향 화살촉 하나. */
function ray(x1, y1, x2, y2, color, width = 5, { arrow = true, outline } = {}) {
  [x1, y1, x2, y2] = [x1, y1, x2, y2].map(Number);
  const mx = x1 + (x2 - x1) * 0.55, my = y1 + (y2 - y1) * 0.55;
  const o = outline ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${outline}" stroke-width="${width + 3}" stroke-linecap="round"/>` : '';
  const a = arrow ? `<line x1="${x1}" y1="${y1}" x2="${mx}" y2="${my}" stroke="none" marker-end="url(#mid)"/>` : '';
  return `${o}<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>${a}`;
}

// ---------------------------------------------------------------- 1. 반사 법칙

const REFLECTION = {
  ko: { title: '빛의 반사 법칙: 입사각과 반사각', mirror: '거울', normal: '법선', inRay: '입사 광선', outRay: '반사 광선', i: ['입사각'], r: ['반사각'], law: '입사각 = 반사각',
    desc: '평평한 거울에 빛이 비스듬히 들어와 반사되는 그림. 빛이 닿은 점에서 거울면에 수직인 점선이 법선입니다. 입사 광선과 법선 사이의 각이 입사각, 반사 광선과 법선 사이의 각이 반사각이며 두 각은 같습니다.' },
  en: { title: 'The law of reflection: angle of incidence and angle of reflection', mirror: 'mirror', normal: 'normal', inRay: 'incident ray', outRay: 'reflected ray', i: ['angle of', 'incidence'], r: ['angle of', 'reflection'], law: 'angle of incidence = angle of reflection',
    desc: 'A ray of light hits a flat mirror at a slant and reflects. The dashed line at right angles to the mirror, where the ray hits, is the normal. The angle between the incident ray and the normal is the angle of incidence; the angle between the reflected ray and the normal is the angle of reflection. The two angles are equal.' },
  ja: { title: '光の反射の法則：入射角と反射角', mirror: '鏡', normal: '法線', inRay: '入射光', outRay: '反射光', i: ['入射角'], r: ['反射角'], law: '入射角 = 反射角',
    desc: '平らな鏡に光がななめに入って反射する図。光が当たった点で鏡の面に垂直な点線が法線です。入射光と法線の間の角が入射角、反射光と法線の間の角が反射角で、2つの角は等しくなります。' },
  'zh-Hans': { title: '光的反射定律：入射角与反射角', mirror: '镜面', normal: '法线', inRay: '入射光线', outRay: '反射光线', i: ['入射角'], r: ['反射角'], law: '反射角 = 入射角',
    desc: '一束光斜着照到平面镜上并被反射。在入射点垂直于镜面的虚线是法线。入射光线与法线的夹角是入射角，反射光线与法线的夹角是反射角，两个角相等。' },
  es: { title: 'La ley de la reflexión: ángulo de incidencia y ángulo de reflexión', mirror: 'espejo', normal: 'normal', inRay: 'rayo incidente', outRay: 'rayo reflejado', i: ['ángulo de', 'incidencia'], r: ['ángulo de', 'reflexión'], law: 'ángulo de incidencia = ángulo de reflexión',
    desc: 'Un rayo de luz llega inclinado a un espejo plano y se refleja. La línea de puntos perpendicular al espejo en el punto donde llega la luz es la normal. El ángulo entre el rayo incidente y la normal es el ángulo de incidencia; el ángulo entre el rayo reflejado y la normal es el ángulo de reflexión. Los dos ángulos son iguales.' },
  fr: { title: 'La loi de la réflexion : angle d’incidence et angle de réflexion', mirror: 'miroir', normal: 'normale', inRay: 'rayon incident', outRay: 'rayon réfléchi', i: ['angle', 'd’incidence'], r: ['angle de', 'réflexion'], law: 'angle d’incidence = angle de réflexion',
    desc: 'Un rayon de lumière arrive en biais sur un miroir plan et se réfléchit. La ligne pointillée perpendiculaire au miroir, au point où arrive la lumière, est la normale. L’angle entre le rayon incident et la normale est l’angle d’incidence ; l’angle entre le rayon réfléchi et la normale est l’angle de réflexion. Les deux angles sont égaux.' },
  id: { title: 'Hukum pemantulan cahaya: sudut datang dan sudut pantul', mirror: 'cermin', normal: 'garis normal', inRay: 'sinar datang', outRay: 'sinar pantul', i: ['sudut', 'datang'], r: ['sudut', 'pantul'], law: 'sudut datang = sudut pantul',
    desc: 'Seberkas cahaya mengenai cermin datar secara miring lalu dipantulkan. Garis putus-putus yang tegak lurus cermin di titik jatuhnya cahaya adalah garis normal. Sudut antara sinar datang dan garis normal adalah sudut datang; sudut antara sinar pantul dan garis normal adalah sudut pantul. Kedua sudut itu sama besar.' },
  de: { title: 'Das Reflexionsgesetz: Einfallswinkel und Reflexionswinkel', mirror: 'Spiegel', normal: 'Lot', inRay: 'einfallender Strahl', outRay: 'reflektierter Strahl', i: ['Einfalls-', 'winkel'], r: ['Reflexions-', 'winkel'], law: 'Einfallswinkel = Reflexionswinkel',
    desc: 'Ein Lichtstrahl trifft schräg auf einen ebenen Spiegel und wird reflektiert. Die gestrichelte Linie, die dort, wo das Licht auftrifft, senkrecht auf dem Spiegel steht, ist das Lot. Der Winkel zwischen dem einfallenden Strahl und dem Lot ist der Einfallswinkel; der Winkel zwischen dem reflektierten Strahl und dem Lot ist der Reflexionswinkel. Die beiden Winkel sind gleich groß.' },
  'pt-BR': { title: 'A lei da reflexão: ângulo de incidência e ângulo de reflexão', mirror: 'espelho', normal: 'reta normal', inRay: 'raio incidente', outRay: 'raio refletido', i: ['ângulo de', 'incidência'], r: ['ângulo de', 'reflexão'], law: 'ângulo de incidência = ângulo de reflexão',
    desc: 'Um raio de luz chega inclinado a um espelho plano e é refletido. A linha tracejada perpendicular ao espelho, no ponto onde a luz chega, é a reta normal. O ângulo entre o raio incidente e a reta normal é o ângulo de incidência; o ângulo entre o raio refletido e a reta normal é o ângulo de reflexão. Os dois ângulos são iguais.' },
  vi: { title: 'Định luật phản xạ ánh sáng: góc tới và góc phản xạ', mirror: 'gương', normal: 'pháp tuyến', inRay: 'tia tới', outRay: 'tia phản xạ', i: ['góc tới'], r: ['góc phản xạ'], law: 'góc tới = góc phản xạ',
    desc: 'Một tia sáng chiếu xiên vào một gương phẳng rồi bị phản xạ. Đường nét đứt vuông góc với gương tại điểm tia sáng chạm vào là pháp tuyến. Góc giữa tia tới và pháp tuyến là góc tới; góc giữa tia phản xạ và pháp tuyến là góc phản xạ. Hai góc này bằng nhau.' },
  it: { title: 'La legge della riflessione: angolo di incidenza e angolo di riflessione', mirror: 'specchio', normal: 'normale', inRay: 'raggio incidente', outRay: 'raggio riflesso', i: ['angolo di', 'incidenza'], r: ['angolo di', 'riflessione'], law: 'angolo di incidenza = angolo di riflessione',
    desc: 'Un raggio di luce arriva inclinato su uno specchio piano e viene riflesso. La linea tratteggiata perpendicolare allo specchio, nel punto in cui arriva la luce, è la normale. L’angolo tra il raggio incidente e la normale è l’angolo di incidenza; l’angolo tra il raggio riflesso e la normale è l’angolo di riflessione. I due angoli sono uguali.' },
  tr: { title: 'Yansıma yasası: gelme açısı ve yansıma açısı', mirror: 'ayna', normal: 'normal', inRay: 'gelen ışın', outRay: 'yansıyan ışın', i: ['gelme', 'açısı'], r: ['yansıma', 'açısı'], law: 'gelme açısı = yansıma açısı',
    desc: 'Bir ışık ışını düz bir aynaya eğik gelir ve yansır. Işığın değdiği noktada aynaya dik olan kesikli çizgi normaldir. Gelen ışınla normal arasındaki açı gelme açısı, yansıyan ışınla normal arasındaki açı yansıma açısıdır. İki açı eşittir.' },
  'zh-Hant': { title: '光的反射定律：入射角與反射角', mirror: '鏡面', normal: '法線', inRay: '入射光線', outRay: '反射光線', i: ['入射角'], r: ['反射角'], law: '反射角 = 入射角',
    desc: '一束光斜著照到平面鏡上並被反射。在入射點垂直於鏡面的虛線是法線。入射光線與法線的夾角是入射角，反射光線與法線的夾角是反射角，兩個角相等。' },
  th: { title: 'กฎการสะท้อนของแสง: มุมตกกระทบและมุมสะท้อน', mirror: 'กระจก', normal: 'เส้นปกติ', inRay: 'รังสีตกกระทบ', outRay: 'รังสีสะท้อน', i: ['มุม', 'ตกกระทบ'], r: ['มุม', 'สะท้อน'], law: 'มุมตกกระทบ = มุมสะท้อน',
    desc: 'แสงลำหนึ่งตกกระทบกระจกเงาราบอย่างเอียงแล้วสะท้อนออกไป เส้นประที่ตั้งฉากกับผิวกระจกตรงจุดที่แสงตกกระทบคือเส้นปกติ มุมระหว่างรังสีตกกระทบกับเส้นปกติคือมุมตกกระทบ มุมระหว่างรังสีสะท้อนกับเส้นปกติคือมุมสะท้อน และมุมทั้งสองเท่ากัน' },
  ru: { title: 'Закон отражения света: угол падения и угол отражения', mirror: 'зеркало', normal: 'нормаль', inRay: 'падающий луч', outRay: 'отражённый луч', i: ['угол', 'падения'], r: ['угол', 'отражения'], law: 'угол падения = угол отражения',
    desc: 'Луч света падает под углом на плоское зеркало и отражается. Пунктирная линия, перпендикулярная поверхности зеркала в точке падения, — это нормаль. Угол между падающим лучом и нормалью — угол падения, угол между отражённым лучом и нормалью — угол отражения; эти два угла равны.' },
};

function reflection(lang) {
  const t = REFLECTION[lang];
  const W = 640, H = 340, cx = 320, my = 270;
  const th = (40 * Math.PI) / 180, L = 220;
  const sx = cx - L * Math.sin(th), sy = my - L * Math.cos(th);
  const ex = cx + L * Math.sin(th);
  const R = 62, ax = R * Math.sin(th), ay = R * Math.cos(th);
  const hatch = Array.from({ length: 24 }, (_, k) => {
    const x = 90 + k * 20;
    return `<line x1="${x}" y1="${my + 2}" x2="${x - 10}" y2="${my + 14}" stroke="${INK}" stroke-width="1.5"/>`;
  }).join('');
  const f = (n) => n.toFixed(1);
  const body = [
    `<line x1="80" y1="${my}" x2="560" y2="${my}" stroke="${INK}" stroke-width="4"/>${hatch}`,
    `<line x1="${cx}" y1="${my}" x2="${cx}" y2="52" stroke="${INK}" stroke-width="1.8" stroke-dasharray="7 6"/>`,
    `<path d="M${cx} ${my - R} A${R} ${R} 0 0 0 ${f(cx - ax)} ${f(my - ay)}" fill="none" stroke="#2a64d6" stroke-width="2.5"/>`,
    `<path d="M${cx} ${my - R} A${R} ${R} 0 0 1 ${f(cx + ax)} ${f(my - ay)}" fill="none" stroke="#2e9a43" stroke-width="2.5"/>`,
    ray(f(sx), f(sy), cx, my, '#d7262b', 5),
    ray(cx, my, f(ex), f(sy), '#d7262b', 5),
    label(cx, 42, t.normal),
    label(f(sx), f(sy - 14), t.inRay),
    label(f(ex), f(sy - 14), t.outRay),
    label(cx - 46, 146, t.i, { size: 16, fill: '#1f4fae' }),
    label(cx + 46, 146, t.r, { size: 16, fill: '#22783a' }),
    label(548, my - 12, t.mirror, { anchor: 'end' }),
    label(cx, 324, t.law, { size: 20, weight: 'bold' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 2. 반투명 거울

const SPLIT = {
  ko: { title: '반투명 거울(빔 스플리터)이 빛을 둘로 나누는 모습', inc: '들어온 빛', thru: ['통과한 빛', '(일부)'], refl: '반사된 빛 (일부)', part: '반투명 거울',
    desc: '왼쪽에서 들어온 빛줄기가 45도로 놓인 반투명 거울에 닿아 두 줄기로 나뉩니다. 일부는 거울을 통과해 그대로 오른쪽으로 나아가고, 일부는 반사되어 위로 꺾입니다. 나뉜 두 빛줄기는 들어온 빛보다 가늘게 그렸습니다.' },
  en: { title: 'A beam splitter (half-silvered mirror) turning one beam into two', inc: 'incoming light', thru: ['transmitted', '(part)'], refl: 'reflected (part)', part: 'beam splitter',
    desc: 'A beam of light comes in from the left and hits a beam splitter set at 45 degrees. Part of the light passes straight through and carries on to the right; part is reflected and turns upward. The two outgoing beams are drawn thinner than the incoming beam.' },
  ja: { title: 'ハーフミラー（ビームスプリッター）が光を2つに分けるようす', inc: '入ってきた光', thru: ['通りぬけた光', '（一部）'], refl: '反射した光（一部）', part: 'ハーフミラー',
    desc: '左から入ってきた光が45度に置かれたハーフミラーに当たり、2つに分かれます。一部は鏡を通りぬけてそのまま右へ進み、一部は反射して上へ曲がります。分かれた2本の光は、入ってきた光より細くかいてあります。' },
  'zh-Hans': { title: '半透镜（分束镜）把一束光分成两束', inc: '入射的光', thru: ['透过的光', '（一部分）'], refl: '反射的光（一部分）', part: '半透镜',
    desc: '从左边射来的一束光照到斜放 45 度的半透镜上，分成两束：一部分穿过镜子继续向右传播，一部分被反射向上转。分出的两束光画得比入射光细。' },
  es: { title: 'Un espejo semitransparente (divisor de haz) que convierte un haz en dos', inc: 'luz que llega', thru: ['luz que pasa', '(una parte)'], refl: 'luz reflejada (una parte)', part: 'espejo semitransparente',
    desc: 'Un haz de luz llega por la izquierda y choca con un espejo semitransparente colocado a 45 grados. Una parte de la luz lo atraviesa en línea recta y sigue hacia la derecha; otra parte se refleja y gira hacia arriba. Los dos haces que salen se dibujan más finos que el haz que llega.' },
  fr: { title: 'Un miroir semi-réfléchissant (lame séparatrice) qui fait deux faisceaux d’un seul', inc: 'lumière qui arrive', thru: ['lumière transmise', '(une partie)'], refl: 'lumière réfléchie (une partie)', part: 'miroir semi-réfléchissant',
    desc: 'Un faisceau de lumière arrive par la gauche sur un miroir semi-réfléchissant placé à 45 degrés. Une partie de la lumière le traverse tout droit et continue vers la droite ; une autre partie est réfléchie et part vers le haut. Les deux faisceaux qui sortent sont dessinés plus fins que le faisceau qui arrive.' },
  id: { title: 'Cermin setengah tembus (beam splitter) membagi satu berkas cahaya menjadi dua', inc: 'cahaya datang', thru: ['cahaya tembus', '(sebagian)'], refl: 'cahaya dipantulkan (sebagian)', part: 'cermin setengah tembus',
    desc: 'Seberkas cahaya datang dari kiri dan mengenai cermin setengah tembus yang dipasang miring 45 derajat. Sebagian cahaya menembusnya lurus dan terus ke kanan; sebagian lagi dipantulkan dan berbelok ke atas. Kedua berkas yang keluar digambar lebih tipis daripada berkas yang datang.' },
  de: { title: 'Ein halbdurchlässiger Spiegel (Strahlteiler) macht aus einem Strahl zwei', inc: 'einfallendes Licht', thru: ['durchgelassenes', 'Licht (ein Teil)'], refl: 'reflektiertes Licht (ein Teil)', part: 'halbdurchlässiger Spiegel',
    desc: 'Ein Lichtstrahl kommt von links und trifft auf einen halbdurchlässigen Spiegel, der im Winkel von 45 Grad steht. Ein Teil des Lichts geht geradeaus hindurch und läuft weiter nach rechts; ein anderer Teil wird reflektiert und biegt nach oben ab. Die beiden austretenden Strahlen sind dünner gezeichnet als der einfallende Strahl.' },
  'pt-BR': { title: 'Um espelho semitransparente (divisor de feixe) que transforma um feixe em dois', inc: 'luz que chega', thru: ['luz que passa', '(uma parte)'], refl: 'luz refletida (uma parte)', part: 'espelho semitransparente',
    desc: 'Um feixe de luz chega pela esquerda e atinge um espelho semitransparente colocado a 45 graus. Uma parte da luz o atravessa em linha reta e segue para a direita; outra parte é refletida e vira para cima. Os dois feixes que saem estão desenhados mais finos que o feixe que chega.' },
  vi: { title: 'Gương bán mờ (bộ tách tia) biến một chùm sáng thành hai', inc: 'ánh sáng tới', thru: ['ánh sáng đi qua', '(một phần)'], refl: 'ánh sáng phản xạ (một phần)', part: 'gương bán mờ',
    desc: 'Một chùm sáng đi từ bên trái tới một gương bán mờ đặt nghiêng 45 độ. Một phần ánh sáng xuyên thẳng qua gương và đi tiếp sang phải; một phần khác bị phản xạ và rẽ lên trên. Hai chùm sáng đi ra được vẽ mảnh hơn chùm sáng đi tới.' },
  it: { title: 'Uno specchio semiriflettente (divisore di fascio) che trasforma un fascio in due', inc: 'luce in arrivo', thru: ['luce che passa', '(una parte)'], refl: 'luce riflessa (una parte)', part: 'specchio semiriflettente',
    desc: 'Un fascio di luce arriva da sinistra e colpisce uno specchio semiriflettente messo a 45 gradi. Una parte della luce lo attraversa in linea retta e prosegue verso destra; un’altra parte viene riflessa e gira verso l’alto. I due fasci in uscita sono disegnati più sottili del fascio in arrivo.' },
  tr: { title: 'Bir ışık demetini ikiye bölen yarı geçirgen ayna (ışın bölücü)', inc: 'gelen ışık', thru: ['geçen ışık', '(bir kısmı)'], refl: 'yansıyan ışık (bir kısmı)', part: 'yarı geçirgen ayna',
    desc: 'Soldan gelen bir ışık demeti, 45 derece eğik duran yarı geçirgen aynaya çarpar. Işığın bir kısmı aynadan düz geçip sağa doğru ilerler; bir kısmı yansıyıp yukarı döner. Çıkan iki demet, gelen demetten daha ince çizilmiştir.' },
  'zh-Hant': { title: '半透鏡（分光鏡）把一束光分成兩束', inc: '入射的光', thru: ['穿透的光', '（一部分）'], refl: '反射的光（一部分）', part: '半透鏡',
    desc: '從左邊射來的一束光照到斜放 45 度的半透鏡上，分成兩束：一部分穿過鏡子繼續向右前進，一部分被反射向上轉。分出的兩束光畫得比入射光細。' },
  th: { title: 'กระจกกึ่งสะท้อน (ตัวแยกลำแสง) แยกแสงหนึ่งลำเป็นสองลำ', inc: 'แสงที่เข้ามา', thru: ['แสงที่ผ่านไป', '(บางส่วน)'], refl: 'แสงที่สะท้อน (บางส่วน)', part: 'กระจกกึ่งสะท้อน',
    desc: 'ลำแสงที่เข้ามาจากทางซ้ายตกกระทบกระจกกึ่งสะท้อนที่วางเอียง 45 องศา แล้วแยกเป็นสองลำ ส่วนหนึ่งผ่านกระจกไปทางขวาตรง ๆ อีกส่วนหนึ่งสะท้อนแล้วหักเลี้ยวขึ้นด้านบน ลำแสงสองลำที่แยกออกมาวาดให้เล็กกว่าลำแสงที่เข้ามา' },
  ru: { title: 'Полупрозрачное зеркало (светоделитель) делит один луч на два', inc: 'входящий свет', thru: ['прошедший свет', '(часть)'], refl: 'отражённый свет (часть)', part: 'полупрозрачное зеркало',
    desc: 'пучок света, пришедший слева, попадает на полупрозрачное зеркало, поставленное под углом 45 градусов, и разделяется на два пучка. Часть света проходит сквозь зеркало и идёт дальше вправо по прямой, а часть отражается и поворачивает вверх. Два получившихся пучка нарисованы тоньше, чем падающий.' },
};

function beamSplitter(lang) {
  const t = SPLIT[lang];
  const W = 640, H = 300, cx = 320, cy = 170;
  const body = [
    ray(30, cy, cx, cy, '#e0a800', 9),
    ray(cx, cy, 610, cy, '#e0a800', 5),
    ray(cx, cy, cx, 24, '#e0a800', 5),
    `<line x1="${cx - 48}" y1="${cy + 48}" x2="${cx + 48}" y2="${cy - 48}" stroke="#7fa6b5" stroke-width="10" stroke-opacity="0.75" stroke-linecap="round"/>`,
    `<line x1="${cx - 48}" y1="${cy + 48}" x2="${cx + 48}" y2="${cy - 48}" stroke="${INK}" stroke-width="1.5"/>`,
    label(40, cy - 18, t.inc, { anchor: 'start' }),
    label(604, cy - 34, t.thru, { anchor: 'end' }),
    label(cx + 14, 44, t.refl, { anchor: 'start' }),
    label(cx + 34, cy + 72, t.part, { anchor: 'start' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 3. 빛의 합성

const MIX = {
  ko: { title: '빛의 합성: 빨강·초록·파랑 빛을 겹치면', names: ['빨강', '초록', '파랑', '노랑', '시안', '마젠타', '흰색'],
    desc: '어두운 바탕에 빨강, 초록, 파랑 빛의 동그라미 셋이 겹쳐 있습니다. 빨강과 초록이 겹친 곳은 노랑, 초록과 파랑은 시안, 빨강과 파랑은 마젠타, 셋이 모두 겹친 가운데는 흰색입니다.' },
  en: { title: 'Mixing colored light: overlapping red, green and blue', names: ['red', 'green', 'blue', 'yellow', 'cyan', 'magenta', 'white'],
    desc: 'Three circles of red, green and blue light overlap on a dark background. Where red and green overlap the light is yellow, green and blue make cyan, red and blue make magenta, and the center where all three overlap is white.' },
  ja: { title: '光の混色：赤・緑・青の光を重ねると', names: ['赤', '緑', '青', '黄', 'シアン', 'マゼンタ', '白'],
    desc: '暗い背景に赤、緑、青の光の円が3つ重なっています。赤と緑が重なったところは黄、緑と青はシアン、赤と青はマゼンタ、3つすべてが重なったまん中は白です。' },
  'zh-Hans': { title: '色光的混合：红、绿、蓝光叠在一起', names: ['红', '绿', '蓝', '黄', '青', '品红', '白'],
    desc: '深色背景上有红、绿、蓝三个光圈互相重叠。红和绿重叠处是黄色，绿和蓝是青色，红和蓝是品红色，三色都重叠的中间是白色。' },
  es: { title: 'Mezcla de luces de colores: rojo, verde y azul superpuestos', names: ['rojo', 'verde', 'azul', 'amarillo', 'cian', 'magenta', 'blanco'],
    desc: 'Tres círculos de luz roja, verde y azul se superponen sobre un fondo oscuro. Donde se cruzan el rojo y el verde la luz es amarilla; el verde y el azul dan cian; el rojo y el azul dan magenta, y el centro, donde se superponen los tres, es blanco.' },
  fr: { title: 'Synthèse additive : lumières rouge, verte et bleue superposées', names: ['rouge', 'vert', 'bleu', 'jaune', 'cyan', 'magenta', 'blanc'],
    desc: 'Trois disques de lumière rouge, verte et bleue se superposent sur un fond sombre. Là où le rouge et le vert se rencontrent, la lumière est jaune ; le vert et le bleu donnent du cyan ; le rouge et le bleu donnent du magenta, et le centre, où les trois se superposent, est blanc.' },
  id: { title: 'Pencampuran cahaya berwarna: merah, hijau, dan biru yang bertumpuk', names: ['merah', 'hijau', 'biru', 'kuning', 'sian', 'magenta', 'putih'],
    desc: 'Tiga lingkaran cahaya merah, hijau, dan biru saling bertumpuk di atas latar gelap. Di tempat merah dan hijau bertumpuk, cahayanya kuning; hijau dan biru menghasilkan sian; merah dan biru menghasilkan magenta; dan bagian tengah, tempat ketiganya bertumpuk, berwarna putih.' },
  de: { title: 'Additive Farbmischung: rotes, grünes und blaues Licht überlagert', names: ['Rot', 'Grün', 'Blau', 'Gelb', 'Cyan', 'Magenta', 'Weiß'],
    desc: 'Drei Kreise aus rotem, grünem und blauem Licht überlagern sich auf dunklem Hintergrund. Wo sich Rot und Grün überlagern, ist das Licht gelb; Grün und Blau ergeben Cyan, Rot und Blau ergeben Magenta, und die Mitte, wo sich alle drei überlagern, ist weiß.' },
  'pt-BR': { title: 'Mistura de luzes coloridas: vermelho, verde e azul sobrepostos', names: ['vermelho', 'verde', 'azul', 'amarelo', 'ciano', 'magenta', 'branco'],
    desc: 'Três círculos de luz vermelha, verde e azul se sobrepõem sobre um fundo escuro. Onde o vermelho e o verde se cruzam, a luz é amarela; o verde e o azul dão ciano; o vermelho e o azul dão magenta, e o centro, onde os três se sobrepõem, é branco.' },
  vi: { title: 'Trộn ánh sáng màu: ánh sáng đỏ, xanh lá và xanh dương chồng lên nhau', names: ['đỏ', 'xanh lá', 'xanh dương', 'vàng', 'xanh lơ', 'đỏ tươi', 'trắng'],
    desc: 'Ba vòng sáng đỏ, xanh lá và xanh dương chồng lên nhau trên nền tối. Chỗ đỏ và xanh lá giao nhau cho ánh sáng vàng; xanh lá và xanh dương cho xanh lơ (cyan); đỏ và xanh dương cho đỏ tươi (magenta), còn ở giữa, nơi cả ba chồng lên nhau, là màu trắng.' },
  it: { title: 'Mescolanza di luci colorate: rosso, verde e blu sovrapposti', names: ['rosso', 'verde', 'blu', 'giallo', 'ciano', 'magenta', 'bianco'],
    desc: 'Tre cerchi di luce rossa, verde e blu si sovrappongono su uno sfondo scuro. Dove si incrociano il rosso e il verde, la luce è gialla; il verde e il blu danno il ciano; il rosso e il blu danno il magenta, e al centro, dove si sovrappongono tutti e tre, è bianca.' },
  tr: { title: 'Renkli ışıkların karışımı: üst üste binen kırmızı, yeşil ve mavi', names: ['kırmızı', 'yeşil', 'mavi', 'sarı', 'camgöbeği', 'magenta', 'beyaz'],
    desc: 'Koyu bir zemin üzerinde kırmızı, yeşil ve mavi ışıktan üç daire üst üste biner. Kırmızıyla yeşilin kesiştiği yerde ışık sarıdır; yeşille mavi camgöbeği verir; kırmızıyla mavi magenta verir; üçünün üst üste bindiği merkez ise beyazdır.' },
  'zh-Hant': { title: '色光的混合：紅、綠、藍光疊在一起', names: ['紅', '綠', '藍', '黃', '青', '洋紅', '白'],
    desc: '在深色背景上，紅、綠、藍光的三個圓互相重疊。紅與綠重疊的地方是黃，綠與藍重疊的地方是青，紅與藍重疊的地方是洋紅，三個圓全部重疊的中央是白。' },
  th: { title: 'การผสมแสงสี: แสงสีแดง เขียว และน้ำเงินซ้อนกัน', names: ['แดง', 'เขียว', 'น้ำเงิน', 'เหลือง', 'ฟ้าไซแอน', 'แมเจนตา', 'ขาว'],
    desc: 'บนพื้นหลังสีเข้ม วงกลมแสงสีแดง เขียว และน้ำเงินสามวงซ้อนกัน ตรงที่สีแดงกับเขียวซ้อนกันเป็นสีเหลือง เขียวกับน้ำเงินเป็นฟ้าไซแอน แดงกับน้ำเงินเป็นแมเจนตา และตรงกลางที่ทั้งสามวงซ้อนกันเป็นสีขาว' },
  ru: { title: 'Смешение цветных лучей: красный, зелёный и синий свет накладываются друг на друга', names: ['красный', 'зелёный', 'синий', 'жёлтый', 'голубой', 'пурпурный', 'белый'],
    desc: 'На тёмном фоне три круга света — красный, зелёный и синий — частично накладываются друг на друга. Где красный и зелёный накладываются, получается жёлтый, зелёный и синий дают голубой, красный и синий дают пурпурный, а в центре, где накладываются все три, — белый.' },
};

function lightMixing(lang) {
  const t = MIX[lang];
  const W = 640, H = 380, r = 108;
  const R = [266, 146], G = [374, 146], B = [320, 240];
  const c = ([x, y], fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${extra}/>`;
  const [red, green, blue, yellow, cyan, magenta, white] = t.names;
  const body = [
    `<clipPath id="cR"><circle cx="${R[0]}" cy="${R[1]}" r="${r}"/></clipPath><clipPath id="cG"><circle cx="${G[0]}" cy="${G[1]}" r="${r}"/></clipPath>`,
    `<rect x="120" y="14" width="400" height="352" rx="18" fill="#111"/>`,
    c(R, '#ff2a2a'), c(G, '#2aff4a'), c(B, '#2a5bff'),
    c(G, '#ffff3a', ' clip-path="url(#cR)"'),
    c(B, '#3affff', ' clip-path="url(#cG)"'),
    c(B, '#ff3aff', ' clip-path="url(#cR)"'),
    `<g clip-path="url(#cR)">${c(B, '#ffffff', ' clip-path="url(#cG)"')}</g>`,
    label(222, 112, red), label(418, 112, green), label(320, 318, blue, { fill: '#fff' }),
    label(320, 92, yellow), label(384, 226, cyan), label(256, 226, magenta), label(320, 185, white, { weight: 'bold' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 4. 색 필터

const FILTER = {
  ko: { title: '빨간 색 필터가 빛을 거르는 모습', white: '흰빛', blue: '파란 빛', filter: '빨간 필터', pass: ['빨간 빛만', '지나감'], stop: ['지나가지 못함', '(흡수됨)'],
    desc: '위: 흰빛이 빨간 필터를 지나면 빨간 빛만 남아 나옵니다. 아래: 파란 빛은 빨간 필터에 흡수되어 지나가지 못합니다.' },
  en: { title: 'How a red color filter removes light', white: 'white light', blue: 'blue light', filter: 'red filter', pass: ['only red', 'gets through'], stop: ['blocked', '(absorbed)'],
    desc: 'Top: white light passes through a red filter and only red light comes out. Bottom: blue light is absorbed by the red filter and does not get through.' },
  ja: { title: '赤い色フィルターが光をこしとるようす', white: '白い光', blue: '青い光', filter: '赤いフィルター', pass: ['赤い光だけ', '通りぬける'], stop: ['通りぬけない', '（吸収される）'],
    desc: '上：白い光が赤いフィルターを通ると、赤い光だけが出てきます。下：青い光は赤いフィルターに吸収されて通りぬけられません。' },
  'zh-Hans': { title: '红色滤色片怎样滤掉光', white: '白光', blue: '蓝光', filter: '红色滤色片', pass: ['只有红光', '能透过'], stop: ['透不过去', '（被吸收）'],
    desc: '上：白光穿过红色滤色片后，只剩红光射出。下：蓝光被红色滤色片吸收，透不过去。' },
  es: { title: 'Cómo un filtro rojo deja pasar solo una parte de la luz', white: 'luz blanca', blue: 'luz azul', filter: 'filtro rojo', pass: ['solo pasa', 'la luz roja'], stop: ['no pasa', '(se absorbe)'],
    desc: 'Arriba: la luz blanca atraviesa un filtro rojo y solo sale luz roja. Abajo: la luz azul es absorbida por el filtro rojo y no pasa.' },
  fr: { title: 'Comment un filtre rouge ne laisse passer qu’une partie de la lumière', white: 'lumière blanche', blue: 'lumière bleue', filter: 'filtre rouge', pass: ['seul le rouge', 'passe'], stop: ['ne passe pas', '(absorbée)'],
    desc: 'En haut : la lumière blanche traverse un filtre rouge et il n’en sort que de la lumière rouge. En bas : la lumière bleue est absorbée par le filtre rouge et ne passe pas.' },
  id: { title: 'Cara filter merah menyaring cahaya', white: 'cahaya putih', blue: 'cahaya biru', filter: 'filter merah', pass: ['hanya merah', 'yang lewat'], stop: ['tidak lewat', '(diserap)'],
    desc: 'Atas: cahaya putih melewati filter merah dan hanya cahaya merah yang keluar. Bawah: cahaya biru diserap oleh filter merah dan tidak bisa lewat.' },
  de: { title: 'Wie ein roter Farbfilter Licht herausfiltert', white: 'weißes Licht', blue: 'blaues Licht', filter: 'roter Filter', pass: ['nur Rot', 'kommt durch'], stop: ['kommt nicht durch', '(absorbiert)'],
    desc: 'Oben: Weißes Licht geht durch einen roten Filter, und nur rotes Licht kommt heraus. Unten: Blaues Licht wird vom roten Filter absorbiert und kommt nicht durch.' },
  'pt-BR': { title: 'Como um filtro vermelho deixa passar só uma parte da luz', white: 'luz branca', blue: 'luz azul', filter: 'filtro vermelho', pass: ['só passa', 'a luz vermelha'], stop: ['não passa', '(é absorvida)'],
    desc: 'Em cima: a luz branca atravessa um filtro vermelho e só sai luz vermelha. Embaixo: a luz azul é absorvida pelo filtro vermelho e não passa.' },
  vi: { title: 'Kính lọc màu đỏ chỉ cho một phần ánh sáng đi qua', white: 'ánh sáng trắng', blue: 'ánh sáng xanh dương', filter: 'kính lọc màu đỏ', pass: ['chỉ ánh sáng', 'đỏ đi qua'], stop: ['không đi qua', '(bị hấp thụ)'],
    desc: 'Phía trên: ánh sáng trắng đi qua một kính lọc màu đỏ và chỉ còn ánh sáng đỏ đi ra. Phía dưới: ánh sáng xanh dương bị kính lọc màu đỏ hấp thụ nên không đi qua được.' },
  it: { title: 'Come un filtro rosso lascia passare solo una parte della luce', white: 'luce bianca', blue: 'luce blu', filter: 'filtro rosso', pass: ['passa solo', 'la luce rossa'], stop: ['non passa', '(viene assorbita)'],
    desc: 'In alto: la luce bianca attraversa un filtro rosso ed esce solo luce rossa. In basso: la luce blu viene assorbita dal filtro rosso e non passa.' },
  tr: { title: 'Kırmızı bir renk filtresi ışığın yalnızca bir kısmını nasıl geçirir', white: 'beyaz ışık', blue: 'mavi ışık', filter: 'kırmızı renk filtresi', pass: ['yalnızca kırmızı', 'ışık geçer'], stop: ['geçmez', '(soğurulur)'],
    desc: 'Üstte: beyaz ışık kırmızı bir renk filtresinden geçer ve yalnızca kırmızı ışık çıkar. Altta: mavi ışık kırmızı renk filtresi tarafından soğurulur ve geçemez.' },
  'zh-Hant': { title: '紅色濾色鏡怎樣濾掉光', white: '白光', blue: '藍光', filter: '紅色濾色鏡', pass: ['只有紅光', '能穿透'], stop: ['過不去', '（被吸收）'],
    desc: '上圖：白光通過紅色濾色鏡後，只剩紅光透出來。下圖：藍光被紅色濾色鏡吸收，無法通過。' },
  th: { title: 'ฟิลเตอร์สีแดงกรองแสงอย่างไร', white: 'แสงขาว', blue: 'แสงสีน้ำเงิน', filter: 'ฟิลเตอร์สีแดง', pass: ['มีเพียงแสงสีแดง', 'ที่ผ่านได้'], stop: ['ผ่านไม่ได้', '(ถูกดูดกลืน)'],
    desc: 'ด้านบน แสงขาวผ่านฟิลเตอร์สีแดงแล้วเหลือเพียงแสงสีแดงออกมา ด้านล่าง แสงสีน้ำเงินถูกฟิลเตอร์สีแดงดูดกลืนไว้และผ่านไปไม่ได้' },
  ru: { title: 'Как красный цветной светофильтр задерживает свет', white: 'белый свет', blue: 'синий свет', filter: 'красный цветной светофильтр', pass: ['проходит только', 'красный свет'], stop: ['не проходит', '(поглощается)'],
    desc: 'Вверху: белый свет проходит через красный светофильтр, и выходит только красный свет. Внизу: синий свет поглощается красным светофильтром и пройти не может.' },
};

function colorFilter(lang) {
  const t = FILTER[lang];
  const W = 640, H = 310, fx = 300, y1 = 95, y2 = 210;
  const body = [
    ray(30, y1, fx, y1, '#ffffff', 7, { outline: '#8a8780' }),
    ray(fx + 30, y1, 600, y1, '#d7262b', 7),
    ray(30, y2, fx, y2, '#2a64d6', 7),
    `<rect x="${fx}" y="40" width="30" height="220" rx="3" fill="#d7262b" fill-opacity="0.55" stroke="${INK}" stroke-width="2"/>`,
    `<g stroke="${INK}" stroke-width="3" stroke-linecap="round"><line x1="${fx + 48}" y1="${y2 - 12}" x2="${fx + 72}" y2="${y2 + 12}"/><line x1="${fx + 72}" y1="${y2 - 12}" x2="${fx + 48}" y2="${y2 + 12}"/></g>`,
    label(40, y1 - 20, t.white, { anchor: 'start' }),
    label(40, y2 - 20, t.blue, { anchor: 'start' }),
    label(fx + 15, 286, t.filter),
    label(600, y1 - 36, t.pass, { anchor: 'end' }),
    label(fx + 90, y2 - 6, t.stop, { anchor: 'start' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 5. 편광

const POL = {
  ko: { title: '편광판 두 장을 엇갈려 겹치면 빛이 막히는 까닭', un: ['온갖 방향으로', '떨리는 빛'], pol: ['한 방향으로만', '떨리는 빛'], p1: ['편광판', '(세로)'], p2: ['편광판', '(가로)'], dark: ['빛이 거의', '지나가지 못함'],
    desc: '왼쪽의 빛은 온갖 방향으로 떨립니다. 세로 편광판을 지나면 세로로만 떨리는 빛이 남습니다. 그 빛은 가로 편광판을 거의 지나가지 못해서, 두 장을 엇갈려 겹치면 어둡게 보입니다.' },
  en: { title: 'Why two crossed polarizers block light', un: ['light shaking in', 'every direction'], pol: ['light shaking in', 'one direction only'], p1: ['vertical', 'polarizer'], p2: ['horizontal', 'polarizer'], dark: ['almost no light', 'gets through'],
    desc: 'On the left, light shakes in every direction. After a vertical polarizer, only light shaking up and down is left. Almost none of that light can pass a horizontal polarizer, so two crossed polarizers look dark.' },
  ja: { title: '偏光板2枚を直交させて重ねると光がさえぎられるわけ', un: ['いろいろな向きに', 'ふるえる光'], pol: ['一つの向きにだけ', 'ふるえる光'], p1: ['偏光板', '（たて）'], p2: ['偏光板', '（よこ）'], dark: ['光がほとんど', '通りぬけない'],
    desc: '左の光はいろいろな向きにふるえています。たての偏光板を通ると、たてにだけふるえる光が残ります。その光はよこの偏光板をほとんど通りぬけられないので、2枚を直交させて重ねると暗く見えます。' },
  'zh-Hans': { title: '两片偏振片正交叠放时为什么挡住了光', un: ['向各个方向', '振动的光'], pol: ['只沿一个方向', '振动的光'], p1: ['偏振片', '（竖）'], p2: ['偏振片', '（横）'], dark: ['光几乎', '透不过去'],
    desc: '左边的光向各个方向振动。穿过竖直的偏振片后，只剩下上下振动的光。这种光几乎透不过水平的偏振片，所以两片偏振片正交叠放时看起来是暗的。' },
  es: { title: 'Por qué dos polarizadores cruzados bloquean la luz', un: ['luz que vibra en', 'todas direcciones'], pol: ['luz que vibra en', 'una sola dirección'], p1: ['polarizador', '(vertical)'], p2: ['polarizador', '(horizontal)'], dark: ['casi no pasa', 'luz'],
    desc: 'A la izquierda, la luz vibra en todas las direcciones. Después de un polarizador vertical solo queda la luz que vibra de arriba abajo. Esa luz casi no puede atravesar un polarizador horizontal, así que dos polarizadores cruzados se ven oscuros.' },
  fr: { title: 'Pourquoi deux polariseurs croisés arrêtent la lumière', un: ['lumière qui vibre', 'dans tous les sens'], pol: ['lumière qui vibre', 'dans un seul sens'], p1: ['polariseur', '(vertical)'], p2: ['polariseur', '(horizontal)'], dark: ['presque aucune', 'lumière ne passe'],
    desc: 'À gauche, la lumière vibre dans toutes les directions. Après un polariseur vertical, il ne reste que la lumière qui vibre de haut en bas. Cette lumière ne peut presque pas traverser un polariseur horizontal : deux polariseurs croisés paraissent donc sombres.' },
  id: { title: 'Mengapa dua polarisator yang bersilangan menghalangi cahaya', un: ['cahaya bergetar', 'ke segala arah'], pol: ['cahaya bergetar', 'satu arah saja'], p1: ['polarisator', '(tegak)'], p2: ['polarisator', '(mendatar)'], dark: ['hampir tidak ada', 'cahaya lewat'],
    desc: 'Di kiri, cahaya bergetar ke segala arah. Setelah melewati polarisator tegak, yang tersisa hanya cahaya yang bergetar naik-turun. Cahaya itu hampir tidak bisa menembus polarisator mendatar, jadi dua polarisator yang bersilangan tampak gelap.' },
  de: { title: 'Warum zwei gekreuzte Polarisatoren Licht sperren', un: ['Licht, das in alle', 'Richtungen schwingt'], pol: ['Licht, das nur in', 'einer Richtung schwingt'], p1: ['Polarisator', '(senkrecht)'], p2: ['Polarisator', '(waagerecht)'], dark: ['fast kein Licht', 'kommt durch'],
    desc: 'Links schwingt das Licht in alle Richtungen. Nach einem senkrechten Polarisator bleibt nur Licht übrig, das auf und ab schwingt. Dieses Licht kommt durch einen waagerechten Polarisator fast nicht hindurch, deshalb sehen zwei gekreuzte Polarisatoren dunkel aus.' },
  'pt-BR': { title: 'Por que dois polarizadores cruzados bloqueiam a luz', un: ['luz que vibra em', 'todas as direções'], pol: ['luz que vibra em', 'uma só direção'], p1: ['polarizador', '(vertical)'], p2: ['polarizador', '(horizontal)'], dark: ['quase nenhuma', 'luz passa'],
    desc: 'À esquerda, a luz vibra em todas as direções. Depois de um polarizador vertical, só resta a luz que vibra de cima para baixo. Essa luz quase não consegue atravessar um polarizador horizontal, por isso dois polarizadores cruzados parecem escuros.' },
  vi: { title: 'Vì sao hai kính phân cực đặt vuông góc nhau chặn ánh sáng', un: ['ánh sáng dao động', 'theo mọi hướng'], pol: ['ánh sáng dao động', 'theo một hướng'], p1: ['kính phân cực', '(dọc)'], p2: ['kính phân cực', '(ngang)'], dark: ['hầu như không có', 'ánh sáng đi qua'],
    desc: 'Bên trái, ánh sáng dao động theo mọi hướng. Sau kính phân cực dọc, chỉ còn lại ánh sáng dao động theo phương thẳng đứng. Ánh sáng này hầu như không qua được kính phân cực ngang, vì vậy hai kính phân cực đặt vuông góc nhau trông tối.' },
  it: { title: 'Perché due polarizzatori incrociati bloccano la luce', un: ['luce che vibra in', 'tutte le direzioni'], pol: ['luce che vibra in', 'una sola direzione'], p1: ['polarizzatore', '(verticale)'], p2: ['polarizzatore', '(orizzontale)'], dark: ['quasi nessuna', 'luce passa'],
    desc: 'A sinistra la luce vibra in tutte le direzioni. Dopo un polarizzatore verticale resta solo la luce che vibra dall’alto verso il basso. Questa luce non riesce quasi ad attraversare un polarizzatore orizzontale, per questo due polarizzatori incrociati appaiono scuri.' },
  tr: { title: 'İki çapraz polarizör ışığı neden engeller', un: ['her yönde', 'titreşen ışık'], pol: ['tek yönde', 'titreşen ışık'], p1: ['polarizör', '(dikey)'], p2: ['polarizör', '(yatay)'], dark: ['neredeyse hiç', 'ışık geçmez'],
    desc: 'Solda ışık her yönde titreşir. Dikey bir polarizörden sonra yalnızca yukarıdan aşağıya titreşen ışık kalır. Bu ışık yatay bir polarizörden neredeyse hiç geçemez; bu yüzden çapraz duran iki polarizör karanlık görünür.' },
  'zh-Hant': { title: '兩片偏光片正交疊放時為什麼擋住了光', un: ['朝各個方向', '振動的光'], pol: ['只朝一個方向', '振動的光'], p1: ['偏光片', '（垂直）'], p2: ['偏光片', '（水平）'], dark: ['光幾乎', '無法通過'],
    desc: '左邊的光朝各個方向振動。通過垂直的偏光片後，只剩下朝垂直方向振動的光。那道光幾乎無法通過水平的偏光片，所以兩片交錯疊在一起時看起來是暗的。' },
  th: { title: 'ทำไมแผ่นโพลาไรซ์สองแผ่นที่วางตั้งฉากกันจึงกั้นแสง', un: ['แสงสั่นไป', 'ทุกทิศทาง'], pol: ['แสงสั่นไป', 'ทางเดียว'], p1: ['แผ่นโพลาไรซ์', '(แนวตั้ง)'], p2: ['แผ่นโพลาไรซ์', '(แนวนอน)'], dark: ['แทบไม่มีแสง', 'ผ่านไปได้'],
    desc: 'แสงทางซ้ายสั่นในทุกทิศทาง เมื่อผ่านแผ่นโพลาไรซ์แนวตั้งจะเหลือแต่แสงที่สั่นในแนวตั้ง แสงนั้นแทบผ่านแผ่นโพลาไรซ์แนวนอนไม่ได้ เมื่อซ้อนสองแผ่นให้ไขว้กันจึงดูมืด' },
  ru: { title: 'Почему два скрещённых поляризатора не пропускают свет', un: ['свет колеблется', 'во всех направлениях'], pol: ['свет колеблется', 'в одном направлении'], p1: ['поляризатор', '(вертикальный)'], p2: ['поляризатор', '(горизонтальный)'], dark: ['почти весь свет', 'не проходит'],
    desc: 'свет слева колеблется во всех направлениях. После вертикального поляризатора остаётся свет, колеблющийся только вертикально. Этот свет почти не проходит через горизонтальный поляризатор, поэтому два скрещенных поляризатора выглядят тёмными.' },
};

function polarization(lang) {
  const t = POL[lang];
  const W = 640, H = 310, y = 150;
  const dbl = (x, yy, ang, len = 30) => {
    const a = (ang * Math.PI) / 180, dx = (Math.cos(a) * len) / 2, dy = (Math.sin(a) * len) / 2;
    return `<line x1="${(x - dx).toFixed(1)}" y1="${(yy - dy).toFixed(1)}" x2="${(x + dx).toFixed(1)}" y2="${(yy + dy).toFixed(1)}" stroke="${INK}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
  };
  const sheet = (x, vertical) => {
    const lines = Array.from({ length: 7 }, (_, k) => vertical
      ? `<line x1="${x - 18 + k * 6}" y1="${y - 62}" x2="${x - 18 + k * 6}" y2="${y + 62}"/>`
      : `<line x1="${x - 20}" y1="${y - 54 + k * 18}" x2="${x + 20}" y2="${y - 54 + k * 18}"/>`).join('');
    return `<rect x="${x - 22}" y="${y - 66}" width="44" height="132" rx="4" fill="#cfd8dc" fill-opacity="0.8" stroke="${INK}" stroke-width="2"/><g stroke="#55656b" stroke-width="1.5">${lines}</g>`;
  };
  const body = [
    `<line x1="30" y1="${y}" x2="230" y2="${y}" stroke="#e0a800" stroke-width="10" stroke-opacity="0.55"/>`,
    `<line x1="230" y1="${y}" x2="440" y2="${y}" stroke="#e0a800" stroke-width="6" stroke-opacity="0.55"/>`,
    [0, 45, 90, 135].map((a) => dbl(110, y, a)).join(''),
    sheet(230, true),
    dbl(335, y, 90, 40),
    sheet(440, false),
    label(110, 54, t.un),
    label(335, 54, t.pol),
    label(230, 248, t.p1),
    label(440, 248, t.p2),
    label(540, y - 8, t.dark, { anchor: 'middle' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 6. 분광

const SPEC = {
  ko: { title: '연속 스펙트럼과 수소의 선 스펙트럼', cont: '흰빛(햇빛·전구)을 갈라 보면: 모든 색이 이어진 띠', lines: '수소 기체가 내는 빛을 갈라 보면: 정해진 색의 선 네 개', nm: '파장(nm)',
    desc: '위 띠는 흰빛을 갈라 본 연속 스펙트럼으로, 보라(400nm 근처)부터 빨강(700nm 근처)까지 색이 끊기지 않고 이어집니다. 아래 띠는 수소 기체가 내는 빛을 갈라 본 것으로, 검은 바탕에 410, 434, 486, 656nm 네 곳에만 밝은 선이 있습니다. 원소마다 선의 위치가 달라 지문처럼 쓰입니다.' },
  en: { title: 'A continuous spectrum and the line spectrum of hydrogen', cont: 'White light (sunlight, a bulb) split up: every color in one unbroken band', lines: 'Light from hydrogen gas split up: just four lines of set colors', nm: 'wavelength (nm)',
    desc: 'The top band is the continuous spectrum of white light, running without a break from violet near 400 nm to red near 700 nm. The bottom band is light from hydrogen gas: on a black background there are bright lines only at 410, 434, 486 and 656 nm. Each element has lines in its own places, like a fingerprint.' },
  ja: { title: '連続スペクトルと水素の線スペクトル', cont: '白い光（日光・電球）を分けると：すべての色がつながった帯', lines: '水素ガスが出す光を分けると：決まった色の線が4本だけ', nm: '波長（nm）',
    desc: '上の帯は白い光を分けた連続スペクトルで、紫（400nm付近）から赤（700nm付近）まで色がとぎれずにつながっています。下の帯は水素ガスが出す光を分けたもので、黒い背景に410、434、486、656nmの4か所だけ明るい線があります。元素ごとに線の位置がちがうので、指紋のように使えます。' },
  'zh-Hans': { title: '连续光谱和氢的线状光谱', cont: '把白光（阳光、灯泡）分开：各种颜色连成一条带', lines: '把氢气发出的光分开：只有四条固定颜色的亮线', nm: '波长（nm）',
    desc: '上面的带是白光分开后的连续光谱，从紫色（400nm 附近）到红色（700nm 附近）颜色连续不断。下面的带是氢气发出的光分开后的样子：黑色背景上只有 410、434、486、656nm 四处亮线。每种元素的谱线位置不同，可以像指纹一样用来辨认。' },
  es: { title: 'Un espectro continuo y el espectro de líneas del hidrógeno', cont: 'Luz blanca (Sol, bombilla): todos los colores, sin cortes', lines: 'Luz del hidrógeno gaseoso descompuesta: solo cuatro líneas de colores fijos', nm: 'longitud de onda (nm)',
    desc: 'La banda de arriba es el espectro continuo de la luz blanca: va sin cortes desde el violeta, cerca de 400 nm, hasta el rojo, cerca de 700 nm. La banda de abajo es la luz del hidrógeno gaseoso: sobre un fondo negro solo hay líneas brillantes en 410, 434, 486 y 656 nm. Cada elemento tiene sus líneas en lugares propios, como una huella dactilar.' },
  fr: { title: 'Un spectre continu et le spectre de raies de l’hydrogène', cont: 'Lumière blanche (Soleil, ampoule) : toutes les couleurs, sans coupure', lines: 'Lumière de l’hydrogène gazeux décomposée : quatre raies de couleurs fixes', nm: 'longueur d’onde (nm)',
    desc: 'La bande du haut est le spectre continu de la lumière blanche : il va sans interruption du violet, vers 400 nm, au rouge, vers 700 nm. La bande du bas est la lumière de l’hydrogène gazeux : sur un fond noir, il n’y a de raies brillantes qu’à 410, 434, 486 et 656 nm. Chaque élément a ses raies à des places qui lui sont propres, comme une empreinte digitale.' },
  id: { title: 'Spektrum kontinu dan spektrum garis hidrogen', cont: 'Cahaya putih (Matahari, lampu) diuraikan: semua warna tanpa putus', lines: 'Cahaya gas hidrogen diuraikan: hanya empat garis berwarna tetap', nm: 'panjang gelombang (nm)',
    desc: 'Pita atas adalah spektrum kontinu cahaya putih: warnanya bersambung tanpa putus dari ungu, sekitar 400 nm, sampai merah, sekitar 700 nm. Pita bawah adalah cahaya dari gas hidrogen: di atas latar hitam hanya ada garis terang pada 410, 434, 486, dan 656 nm. Setiap unsur punya letak garisnya sendiri, seperti sidik jari.' },
  de: { title: 'Ein kontinuierliches Spektrum und das Linienspektrum von Wasserstoff', cont: 'Weißes Licht (Sonne, Glühbirne) zerlegt: alle Farben ohne Lücke', lines: 'Licht von Wasserstoffgas zerlegt: nur vier Linien fester Farbe', nm: 'Wellenlänge (nm)',
    desc: 'Das obere Band ist das kontinuierliche Spektrum von weißem Licht: Es reicht ohne Lücke von Violett bei etwa 400 nm bis Rot bei etwa 700 nm. Das untere Band ist Licht von Wasserstoffgas: Auf schwarzem Grund gibt es nur bei 410, 434, 486 und 656 nm helle Linien. Jedes Element hat seine Linien an eigenen Stellen, wie ein Fingerabdruck.' },
  'pt-BR': { title: 'Um espectro contínuo e o espectro de linhas do hidrogênio', cont: 'Luz branca (Sol, lâmpada) decomposta: todas as cores, sem falhas', lines: 'Luz do gás hidrogênio decomposta: só quatro linhas de cores fixas', nm: 'comprimento de onda (nm)',
    desc: 'A faixa de cima é o espectro contínuo da luz branca: vai sem interrupção do violeta, perto de 400 nm, até o vermelho, perto de 700 nm. A faixa de baixo é a luz do gás hidrogênio: sobre um fundo preto, só há linhas brilhantes em 410, 434, 486 e 656 nm. Cada elemento tem suas linhas em lugares próprios, como uma impressão digital.' },
  vi: { title: 'Quang phổ liên tục và quang phổ vạch của hiđrô', cont: 'Ánh sáng trắng (Mặt Trời, bóng đèn) được tách ra: mọi màu liền nhau không đứt đoạn', lines: 'Ánh sáng của khí hiđrô được tách ra: chỉ có bốn vạch với màu cố định', nm: 'bước sóng (nm)',
    desc: 'Dải phía trên là quang phổ liên tục của ánh sáng trắng: đi liền mạch từ màu tím, gần 400 nm, đến màu đỏ, gần 700 nm. Dải phía dưới là ánh sáng của khí hiđrô: trên nền đen chỉ có các vạch sáng tại 410, 434, 486 và 656 nm. Mỗi nguyên tố có các vạch ở những vị trí riêng, giống như dấu vân tay.' },
  it: { title: 'Uno spettro continuo e lo spettro a righe dell’idrogeno', cont: 'Luce bianca (Sole, lampadina) scomposta: tutti i colori, senza interruzioni', lines: 'Luce dell’idrogeno gassoso scomposta: solo quattro righe di colori fissi', nm: 'lunghezza d’onda (nm)',
    desc: 'La fascia in alto è lo spettro continuo della luce bianca: va senza interruzioni dal violetto, vicino a 400 nm, al rosso, vicino a 700 nm. La fascia in basso è la luce dell’idrogeno gassoso: su sfondo nero ci sono solo righe luminose a 410, 434, 486 e 656 nm. Ogni elemento ha le sue righe in posti propri, come un’impronta digitale.' },
  tr: { title: 'Sürekli tayf ve hidrojenin çizgi tayfı', cont: 'Beyaz ışık (Güneş, ampul) ayrıştırıldığında: tüm renkler kesintisiz tek bir bant', lines: 'Hidrojen gazının ışığı ayrıştırıldığında: sabit renklerde yalnızca dört çizgi', nm: 'dalga boyu (nm)',
    desc: 'Üstteki bant beyaz ışığın sürekli tayfıdır: 400 nm civarındaki mordan 700 nm civarındaki kırmızıya kesintisiz uzanır. Alttaki bant hidrojen gazının ışığıdır: siyah zemin üzerinde yalnızca 410, 434, 486 ve 656 nm’de parlak çizgiler vardır. Her elementin çizgileri kendine özgü yerlerdedir, tıpkı bir parmak izi gibi.' },
  'zh-Hant': { title: '連續光譜和氫的線狀光譜', cont: '把白光（陽光、燈泡）分開：各種顏色連成一條帶', lines: '把氫氣發出的光分開：只有四條固定顏色的亮線', nm: '波長（nm）',
    desc: '上面的帶是白光分開後的連續光譜，從紫色（400nm 附近）到紅色（700nm 附近）顏色連續不斷。下面的帶是氫氣發出的光分開後的樣子：黑色背景上只有 410、434、486、656nm 四處亮線。每種元素的譜線位置不同，可以像指紋一樣用來辨認。' },
  th: { title: 'สเปกตรัมต่อเนื่องและสเปกตรัมเส้นของไฮโดรเจน', cont: 'แสงขาว (แสงอาทิตย์ หลอดไฟ) เมื่อแยกแล้ว: ทุกสีต่อกันเป็นแถบเดียว', lines: 'แสงจากแก๊สไฮโดรเจนเมื่อแยกแล้ว: มีเพียงเส้นสว่าง 4 เส้นในสีที่แน่นอน', nm: 'ความยาวคลื่น (nm)',
    desc: 'แถบด้านบนคือสเปกตรัมต่อเนื่องของแสงขาว ไล่ต่อเนื่องจากสีม่วง (ราว 400 นาโนเมตร) ไปจนถึงสีแดง (ราว 700 นาโนเมตร) แถบด้านล่างคือแสงจากแก๊สไฮโดรเจน ที่มีเพียงเส้นสว่างที่ 410, 434, 486 และ 656 นาโนเมตรบนพื้นสีดำ ธาตุแต่ละชนิดมีเส้นอยู่ตำแหน่งไม่เหมือนกัน จึงใช้ระบุธาตุได้เหมือนลายนิ้วมือ' },
  ru: { title: 'Непрерывный спектр и линейчатый спектр водорода', cont: 'Белый свет (Солнце, лампа): все цвета сплошной полосой', lines: 'Свет водорода: всего четыре линии определённых цветов', nm: 'длина волны (нм)',
    desc: 'Верхняя полоса — непрерывный спектр белого света: он идёт без разрывов от фиолетового (около 400 нм) до красного (около 700 нм). Нижняя полоса — свет водорода: на чёрном фоне видны только яркие линии на 410, 434, 486 и 656 нм. У каждого элемента линии находятся в своих местах, как отпечатки пальцев.' },
};

function spectroscopy(lang) {
  const t = SPEC[lang];
  const W = 640, H = 320, x0 = 50, x1 = 590, n0 = 380, n1 = 720;
  const X = (nm) => (x0 + ((nm - n0) / (n1 - n0)) * (x1 - x0)).toFixed(1);
  const stops = [[380, '#4b1d8f'], [410, '#6a2fb8'], [440, '#3a3fd6'], [470, '#2a64d6'], [490, '#19a7c9'], [520, '#2e9a43'], [560, '#9ac21a'], [580, '#e8c21a'], [600, '#ef7d1a'], [640, '#d7262b'], [700, '#a3161c'], [720, '#6e0f12']];
  const grad = `<linearGradient id="sp" x1="${x0}" x2="${x1}" y1="0" y2="0" gradientUnits="userSpaceOnUse">${stops
    .map(([nm, col]) => `<stop offset="${((nm - n0) / (n1 - n0)).toFixed(3)}" stop-color="${col}"/>`).join('')}</linearGradient>`;
  const H_LINES = [[410, '#7a3fd0'], [434, '#4f5bff'], [486, '#22c3e6'], [656, '#ff3030']];
  const body = [
    `<defs>${grad}</defs>`,
    label(x0, 40, t.cont, { anchor: 'start', size: 16 }),
    `<rect x="${x0}" y="52" width="${x1 - x0}" height="64" fill="url(#sp)" stroke="${INK}" stroke-width="1.5"/>`,
    label(x0, 160, t.lines, { anchor: 'start', size: 16 }),
    `<rect x="${x0}" y="172" width="${x1 - x0}" height="64" fill="#0d0d0d" stroke="${INK}" stroke-width="1.5"/>`,
    H_LINES.map(([nm, col]) => `<rect x="${(+X(nm) - 2.5).toFixed(1)}" y="172" width="5" height="64" fill="${col}"/>`).join(''),
    H_LINES.map(([nm]) => label(X(nm), 256, String(nm), { size: 14 })).join(''),
    [400, 500, 600, 700].map((nm) => `<line x1="${X(nm)}" y1="268" x2="${X(nm)}" y2="276" stroke="${INK}" stroke-width="1.5"/>${label(X(nm), 294, String(nm), { size: 15 })}`).join(''),
    `<line x1="${x0}" y1="268" x2="${x1}" y2="268" stroke="${INK}" stroke-width="1.5"/>`,
    label(x1, 314, t.nm, { anchor: 'end', size: 15 }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 7. 분산 (한·일·중. 영어판은 손으로 그린 dispersion-prism-en.svg)

const DISP = {
  ko: { title: '유리 프리즘이 흰빛을 여러 색으로 나누는 모습', white: '흰빛', prism: '유리 프리즘', red: '빨강: 가장 덜 꺾임', violet: '보라: 가장 많이 꺾임',
    desc: '흰빛 한 줄기가 삼각기둥 유리 프리즘의 왼쪽 면으로 들어가 유리 안에서 꺾이고, 오른쪽 면으로 나오면서 여러 색의 띠로 퍼집니다. 빨강은 가장 덜 꺾여 가장 위로, 보라는 가장 많이 꺾여 프리즘 밑면 쪽 가장 아래로 나옵니다.' },
  ja: { title: 'ガラスのプリズムが白い光をいろいろな色に分けるようす', white: '白い光', prism: 'ガラスのプリズム', red: '赤：いちばん曲がりにくい', redY: 146, violet: '紫：いちばん大きく曲がる',
    desc: '白い光が三角柱のガラスのプリズムの左の面から入ってガラスの中で曲がり、右の面から出るときにいろいろな色の帯に広がります。赤はいちばん曲がりにくくいちばん上に、紫はいちばん大きく曲がってプリズムの底がわのいちばん下に出ます。' },
  'zh-Hans': { title: '玻璃三棱镜把白光分成多种颜色', white: '白光', prism: '玻璃三棱镜', red: '红光：偏折最小', violet: '紫光：偏折最大',
    desc: '一束白光从玻璃三棱镜左边的面射入，在玻璃里发生偏折，从右边的面射出时散开成一条彩色的光带。红光偏折最小，在最上面；紫光偏折最大，在最下面，靠近棱镜底面一侧。' },
  es: { title: 'Un prisma de vidrio descompone la luz blanca en colores', white: 'luz blanca', prism: 'prisma de vidrio', red: 'rojo: menos desvío', violet: 'violeta: más desvío',
    desc: 'Un rayo de luz blanca entra por la cara izquierda de un prisma triangular de vidrio, se desvía dentro del vidrio y, al salir por la cara derecha, se abre en una banda de colores. El rojo es el que menos se desvía y sale más arriba; el violeta es el que más se desvía y sale más abajo, hacia la base del prisma.' },
  fr: { title: 'Un prisme en verre décompose la lumière blanche en couleurs', white: ['lumière', 'blanche'], prism: 'prisme en verre', red: 'rouge : moins dévié', violet: 'violet : plus dévié',
    desc: 'Un rayon de lumière blanche entre par la face gauche d’un prisme triangulaire en verre, est dévié dans le verre puis, en sortant par la face droite, s’étale en une bande de couleurs. Le rouge est le moins dévié et sort le plus haut ; le violet est le plus dévié et sort le plus bas, du côté de la base du prisme.' },
  id: { title: 'Prisma kaca menguraikan cahaya putih menjadi berbagai warna', white: 'cahaya putih', prism: 'prisma kaca', red: 'merah: pembiasan terkecil', redY: 146, violet: 'ungu: pembiasan terbesar',
    desc: 'Seberkas cahaya putih masuk melalui sisi kiri prisma kaca berbentuk segitiga, dibiaskan di dalam kaca, lalu saat keluar melalui sisi kanan menyebar menjadi pita berbagai warna. Merah paling sedikit dibiaskan dan keluar paling atas; ungu paling banyak dibiaskan dan keluar paling bawah, ke arah alas prisma.' },
  de: { title: 'Ein Glasprisma zerlegt weißes Licht in Farben', white: 'weißes Licht', prism: 'Glasprisma', red: 'Rot: am wenigsten gebrochen', redY: 146, violet: 'Violett: am stärksten gebrochen',
    desc: 'Ein Strahl weißen Lichts tritt durch die linke Fläche eines dreieckigen Glasprismas ein, wird im Glas gebrochen und fächert sich beim Austritt aus der rechten Fläche zu einem Farbband auf. Rot wird am wenigsten gebrochen und tritt am weitesten oben aus; Violett wird am stärksten gebrochen und tritt am weitesten unten aus, zur Grundseite des Prismas hin.' },
  'pt-BR': { title: 'Um prisma de vidro decompõe a luz branca em cores', white: 'luz branca', prism: 'prisma de vidro', red: 'vermelho: menor desvio', redY: 146, violet: 'violeta: maior desvio',
    desc: 'Um raio de luz branca entra pela face esquerda de um prisma triangular de vidro, é desviado dentro do vidro e, ao sair pela face direita, se abre em uma faixa de cores. O vermelho é o que menos se desvia e sai mais acima; o violeta é o que mais se desvia e sai mais abaixo, em direção à base do prisma.' },
  vi: { title: 'Lăng kính thủy tinh tán sắc ánh sáng trắng thành nhiều màu', white: 'ánh sáng trắng', prism: 'lăng kính thủy tinh', red: 'đỏ: lệch ít nhất', redY: 146, violet: 'tím: lệch nhiều nhất',
    desc: 'Một tia sáng trắng đi vào mặt bên trái của lăng kính thủy tinh hình tam giác, bị lệch trong thủy tinh và khi ra khỏi mặt bên phải thì xòe thành một dải màu. Màu đỏ lệch ít nhất và ra ở phía trên cùng; màu tím lệch nhiều nhất và ra ở phía dưới cùng, hướng về đáy lăng kính.' },
  it: { title: 'Un prisma di vetro scompone la luce bianca nei colori', white: 'luce bianca', prism: 'prisma di vetro', red: 'rosso: meno deviato', redY: 146, violet: 'violetto: più deviato',
    desc: 'Un raggio di luce bianca entra dalla faccia sinistra di un prisma triangolare di vetro, viene deviato dentro il vetro e, uscendo dalla faccia destra, si apre in una fascia di colori. Il rosso è il meno deviato ed esce più in alto; il violetto è il più deviato ed esce più in basso, verso la base del prisma.' },
  tr: { title: 'Cam bir prizma beyaz ışığı renklere ayırır', white: 'beyaz ışık', prism: 'cam prizma', red: 'kırmızı: en az kırılır', redY: 146, violet: 'mor: en çok kırılır',
    desc: 'Bir beyaz ışık ışını üçgen biçimli cam prizmanın sol yüzünden girer, camın içinde kırılır ve sağ yüzden çıkarken bir renk bandına açılır. Kırmızı en az kırılır ve en üstten çıkar; mor en çok kırılır ve en alttan, prizmanın tabanına doğru çıkar.' },
  'zh-Hant': { title: '玻璃稜鏡把白光分成多種顏色', white: '白光', prism: '玻璃稜鏡', red: '紅光：偏折最小', violet: '紫光：偏折最大',
    desc: '一束白光從玻璃稜鏡左邊的面射入，在玻璃裡發生偏折，從右邊的面射出時散開成一條彩色的光帶。紅光偏折最小，在最上面；紫光偏折最大，在最下面，靠近稜鏡底面一側。' },
  th: { title: 'ปริซึมแก้วแยกแสงขาวเป็นหลายสี', white: 'แสงขาว', prism: 'ปริซึมแก้ว', red: 'แดง: หักเหน้อยที่สุด', redY: 146, violet: 'ม่วง: หักเหมากที่สุด',
    desc: 'แสงขาวลำหนึ่งเข้าทางด้านซ้ายของปริซึมแก้วรูปสามเหลี่ยม หักเหอยู่ภายในแก้ว และเมื่อออกทางด้านขวาก็กระจายเป็นแถบสีต่าง ๆ แสงสีแดงหักเหน้อยที่สุดจึงอยู่บนสุด แสงสีม่วงหักเหมากที่สุดจึงอยู่ล่างสุด ใกล้ด้านฐานของปริซึม' },
  ru: { title: 'Стеклянная призма разлагает белый свет на цвета', white: 'белый свет', prism: 'стеклянная призма', red: 'красный: меньше всего', redY: 146, violet: 'фиолетовый: больше всего',
    desc: 'Луч белого света входит в левую грань треугольной стеклянной призмы, преломляется внутри стекла и, выходя через правую грань, расходится в цветную полосу. Красный свет преломляется меньше всего и оказывается сверху; фиолетовый преломляется больше всего и оказывается снизу, ближе к основанию призмы.' },
};

function dispersion(lang) {
  const t = DISP[lang];
  const cols = ['#d7262b', '#ef7d1a', '#e8c21a', '#2e9a43', '#2a64d6', '#7b3fc4'];
  const body = [
    `<polygon points="270,40 150,248 390,248" fill="#dfe7ea" fill-opacity="0.7" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    `<line x1="20" y1="228" x2="204" y2="154" stroke="#8a8780" stroke-width="7" stroke-linecap="round"/><line x1="20" y1="228" x2="204" y2="154" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`,
    `<polygon points="204,154 338,156 340,166" fill="#ffffff" fill-opacity="0.9" stroke="#8a8780" stroke-width="1"/>`,
    `<g stroke-width="4" stroke-linecap="round">${cols.map((c, k) => `<line x1="${338 + Math.round(k / 2)}" y1="${[156, 157.5, 159, 161, 163, 166][k]}" x2="600" y2="${214 + k * 18}" stroke="${c}"/>`).join('')}</g>`,
    label(28, 262, t.white, { anchor: 'start', size: 20 }),
    label(210, 280, t.prism, { anchor: 'start', size: 20 }),
    // 글자가 길면 빨간 줄과 겹치므로 빛줄기 위로 올린다(일본어).
    label(606, t.redY ?? 178, t.red, { anchor: 'end' }),
    label(606, 328, t.violet, { anchor: 'end' }),
  ].join('\n    ');
  return svg(lang, 640, 340, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 8. 전반사 (2026-12-17)
// 세 각도의 굴절각은 물(1.333)에서 공기로 계산한다: 30도 → 41.7도, 임계각 48.6도 → 수면을 스침, 60도 → 전반사.

const TIR = {
  ko: { title: '물속의 빛이 수면에 닿을 때: 굴절, 임계각, 전반사', air: '공기', water: '물', a: ['대부분 나가고', '일부는 반사'], b: ['임계각', '약 49°'], c: ['전반사', '모두 반사'],
    desc: '물속에서 올라온 빛이 수면에 닿는 세 경우. 수직선에서 30도로 닿으면 대부분 꺾여 공기로 나가고 일부만 반사됩니다. 임계각인 약 49도에서는 나가는 빛이 수면을 스칩니다. 60도에서는 공기로 나가는 빛 없이 모두 물속으로 반사됩니다.' },
  en: { title: 'Light in water meeting the surface: refraction, critical angle, total internal reflection', air: 'air', water: 'water', a: ['most leaves,', 'a little reflects'], b: ['critical angle', 'about 49°'], c: ['total internal reflection', 'all of it reflects'],
    desc: 'three cases of light rising through water to the surface. At 30° from the perpendicular, most of it bends and leaves into the air and a little reflects. At the critical angle, about 49°, the escaping light skims the surface. At 60°, no light leaves and all of it reflects back into the water.' },
  ja: {
    title: '水の中の光が水面に当たるとき：屈折、臨界角、全反射',
    air: '空気',
    water: '水',
    a: ['ほとんどが出て', '一部は反射'],
    b: ['臨界角', '約49°'],
    c: ['全反射', 'すべて反射'],
    desc: '水の中を上がってきた光が水面に当たる3つの場合。法線から30度で当たると、ほとんどは曲がって空気中へ出ていき、一部だけが反射します。臨界角の約49度では、出ていく光が水面すれすれに進みます。60度では、空気中へ出ていく光はなく、すべて水の中へ反射します。',
  },
  'zh-Hans': {
    title: '水中的光射到水面：折射、临界角、全反射',
    air: '空气',
    water: '水',
    a: ['大部分射出', '少量反射'],
    b: ['临界角', '约 49°'],
    c: ['全反射', '全部反射'],
    desc: '水中的光向上射到水面的三种情况。与法线成 30 度角时，大部分光偏折后射入空气，只有少量反射。在约 49 度的临界角时，射出的光贴着水面掠过。在 60 度时，没有光射入空气，全部反射回水中。',
  },
  es: {
    title: 'La luz del agua llega a la superficie: refracción, ángulo límite y reflexión total',
    air: 'aire',
    water: 'agua',
    a: ['casi toda sale,', 'un poco se refleja'],
    b: ['ángulo límite', 'unos 49°'],
    c: ['reflexión total', 'se refleja toda'],
    desc: 'Tres casos de luz que sube por el agua y llega a la superficie. A 30° de la normal, la línea perpendicular a la superficie, la mayor parte se desvía y sale al aire, y un poco se refleja. Con el ángulo límite, de unos 49°, la luz que sale roza la superficie. A 60° no sale nada de luz al aire y toda se refleja hacia el agua.',
  },
  fr: {
    title: 'La lumière dans l’eau arrive à la surface : réfraction, angle limite, réflexion totale',
    air: 'air',
    water: 'eau',
    a: ['l’essentiel sort,', 'un peu est réfléchi'],
    b: ['angle limite', 'environ 49°'],
    c: ['réflexion totale', 'tout est réfléchi'],
    desc: 'Trois cas de lumière qui monte dans l’eau et arrive à la surface. À 30° de la normale, la droite perpendiculaire à la surface, la plus grande partie est déviée et sort dans l’air, et un peu de lumière est réfléchi. À l’angle limite, environ 49°, la lumière qui sort rase la surface. À 60°, aucune lumière ne sort dans l’air et tout est réfléchi dans l’eau.',
  },
  id: {
    title: 'Cahaya di dalam air mengenai permukaan: pembiasan, sudut kritis, pemantulan sempurna',
    air: 'udara',
    water: 'air',
    a: ['kebanyakan keluar,', 'sedikit dipantulkan'],
    b: ['sudut kritis', 'sekitar 49°'],
    c: ['pantulan sempurna', 'semua dipantulkan'],
    desc: 'Tiga keadaan ketika cahaya naik di dalam air dan mengenai permukaannya. Pada sudut 30° terhadap garis normal, sebagian besar cahaya berbelok dan keluar ke udara, dan sedikit dipantulkan. Pada sudut kritis, sekitar 49°, cahaya yang keluar menyusuri permukaan air. Pada sudut 60°, tidak ada cahaya yang keluar dan semuanya dipantulkan kembali ke dalam air.',
  },
  de: {
    title: 'Licht im Wasser trifft auf die Oberfläche: Brechung, Grenzwinkel, Totalreflexion',
    air: 'Luft',
    water: 'Wasser',
    a: ['das meiste tritt aus,', 'wenig wird reflektiert'],
    b: ['Grenzwinkel', 'etwa 49°'],
    c: ['Totalreflexion', 'alles wird reflektiert'],
    desc: 'Drei Fälle, in denen Licht im Wasser nach oben läuft und auf die Oberfläche trifft. Bei 30° zum Lot wird das meiste Licht gebrochen und tritt in die Luft aus, ein wenig wird reflektiert. Beim Grenzwinkel von etwa 49° streift das austretende Licht an der Oberfläche entlang. Bei 60° tritt kein Licht aus, und alles wird ins Wasser reflektiert.',
  },
  'pt-BR': {
    title: 'A luz na água chega à superfície: refração, ângulo limite e reflexão total',
    air: 'ar',
    water: 'água',
    a: ['quase toda sai,', 'um pouco é refletido'],
    b: ['ângulo limite', 'cerca de 49°'],
    c: ['reflexão total', 'toda é refletida'],
    desc: 'Três casos de luz que sobe pela água e chega à superfície. A 30° da reta normal, a linha perpendicular à superfície, a maior parte se desvia e sai para o ar, e um pouco é refletido. No ângulo limite, cerca de 49°, a luz que sai passa rente à superfície. A 60°, nenhuma luz sai para o ar e toda ela é refletida para dentro da água.',
  },
  vi: {
    title: 'Ánh sáng trong nước tới mặt nước: khúc xạ, góc tới hạn, phản xạ toàn phần',
    air: 'không khí',
    water: 'nước',
    a: ['phần lớn đi ra,', 'một ít phản xạ'],
    b: ['góc tới hạn', 'khoảng 49°'],
    c: ['phản xạ toàn phần', 'tất cả phản xạ'],
    desc: 'Ba trường hợp ánh sáng từ trong nước đi lên và tới mặt nước. Ở góc 30° so với pháp tuyến, phần lớn ánh sáng bị lệch hướng và đi ra không khí, một ít bị phản xạ. Ở góc tới hạn, khoảng 49°, ánh sáng ló ra đi sát dọc theo mặt nước. Ở góc 60°, không có ánh sáng nào ra ngoài và tất cả bị phản xạ trở lại trong nước.',
  },
  it: {
    title: 'La luce nell’acqua arriva alla superficie: rifrazione, angolo limite, riflessione totale',
    air: 'aria',
    water: 'acqua',
    a: ['quasi tutta esce,', 'un po’ si riflette'],
    b: ['angolo limite', 'circa 49°'],
    c: ['riflessione totale', 'si riflette tutta'],
    desc: 'Tre casi di luce che sale nell’acqua e arriva alla superficie. A 30° dalla normale, la perpendicolare alla superficie, la maggior parte devia ed esce nell’aria e un po’ viene riflessa. All’angolo limite, circa 49°, la luce che esce sfiora la superficie. A 60° nessuna luce esce nell’aria e tutta viene riflessa nell’acqua.',
  },
  tr: {
    title: 'Sudaki ışık yüzeye gelince: kırılma, sınır açısı, tam yansıma',
    air: 'hava',
    water: 'su',
    a: ['çoğu dışarı çıkar,', 'birazı yansır'],
    b: ['sınır açısı', 'yaklaşık 49°'],
    c: ['tam yansıma', 'tamamı yansır'],
    desc: 'Suyun içinden yükselen ışığın yüzeye geldiği üç durum. Normalle 30° açı yaptığında ışığın çoğu kırılıp havaya çıkar, birazı yansır. Yaklaşık 49° olan sınır açısında dışarı çıkan ışık yüzeyi sıyırır. 60°’de hiç ışık dışarı çıkmaz ve tamamı suya geri yansır.',
  },
  'zh-Hant': {
    title: '水中的光射到水面：折射、臨界角、全反射',
    air: '空氣',
    water: '水',
    a: ['大部分射出', '少部分反射'],
    b: ['臨界角', '約 49°'],
    c: ['全反射', '全部反射'],
    desc: '水中的光往上射到水面的三種情況。與法線的夾角為 30 度時，大部分光偏折後射入空氣，只有少部分反射。在約 49 度的臨界角時，射出的光沿著水面掠過。在 60 度時，沒有光射入空氣，全部反射回水中。',
  },
  th: {
    title: 'แสงในน้ำตกกระทบผิวน้ำ: การหักเห มุมวิกฤต การสะท้อนกลับหมด',
    air: 'อากาศ',
    water: 'น้ำ',
    a: ['ส่วนใหญ่ออกไป', 'บางส่วนสะท้อน'],
    b: ['มุมวิกฤต', 'ประมาณ 49°'],
    c: ['การสะท้อนกลับหมด', 'สะท้อนทั้งหมด'],
    desc: 'แสงที่ขึ้นมาจากในน้ำตกกระทบผิวน้ำสามกรณี เมื่อทำมุม 30 องศากับเส้นปกติ แสงส่วนใหญ่หักเหออกสู่อากาศและมีเพียงบางส่วนที่สะท้อน ที่มุมวิกฤตประมาณ 49 องศา แสงที่ออกไปจะเฉียดไปตามผิวน้ำ ที่ 60 องศา ไม่มีแสงออกสู่อากาศเลย แสงทั้งหมดสะท้อนกลับลงไปในน้ำ',
  },
  ru: {
    title: 'Свет в воде падает на поверхность: преломление, предельный угол, полное внутреннее отражение',
    air: 'воздух',
    water: 'вода',
    a: ['больше выходит,', 'меньше отражается'],
    b: ['предельный угол', 'около 49°'],
    c: ['полное отражение', 'весь свет отражён'],
    desc: 'три случая, когда свет поднимается в воде и падает на её поверхность. При угле 30° к перпендикуляру большая часть света преломляется и выходит в воздух, а немного отражается. При предельном угле, около 49°, выходящий свет скользит вдоль поверхности. При угле 60° свет не выходит, и весь он отражается обратно в воду.',
  },
};

function totalReflection(lang) {
  const t = TIR[lang];
  const W = 640, H = 340, sy = 130, L = 118;
  const rad = (d) => (d * Math.PI) / 180;
  const f = (n) => n.toFixed(1);
  const RED = '#d7262b';
  const panel = (cx, deg, cap, kind) => {
    const s = L * Math.sin(rad(deg)), c = L * Math.cos(rad(deg));
    const out = (Math.asin(1.33 * Math.sin(rad(deg))) || 0);
    const R = 36;
    return [
      `<line x1="${cx}" y1="40" x2="${cx}" y2="${sy + 100}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 5"/>`,
      `<path d="M${cx} ${sy + R} A${R} ${R} 0 0 1 ${f(cx - R * Math.sin(rad(deg)))} ${f(sy + R * Math.cos(rad(deg)))}" fill="none" stroke="#2a64d6" stroke-width="2.5"/>`,
      ray(f(cx - s), f(sy + c), cx, sy, RED, 5),
      ray(cx, sy, f(cx + s), f(sy + c), RED, kind === 'part' ? 2 : 5),
      kind === 'part' ? ray(cx, sy, f(cx + 95 * Math.sin(out)), f(sy - 95 * Math.cos(out)), RED, 4) : '',
      kind === 'graze' ? `<line x1="${cx}" y1="${sy - 3}" x2="${cx + 92}" y2="${sy - 3}" stroke="${RED}" stroke-width="2.5" stroke-dasharray="9 5" marker-end="url(#mid)"/>` : '',
      label(cx, sy + 126, `${Math.round(deg)}°`, { size: 17, weight: 600, fill: '#2a64d6' }),
      label(cx, 292, cap, { size: 18, weight: kind === 'total' ? 700 : undefined }),
    ].join('\n    ');
  };
  const body = [
    `<rect x="0" y="${sy}" width="${W}" height="${H - sy - 72}" fill="#cfe3ee"/>`,
    `<line x1="0" y1="${sy}" x2="${W}" y2="${sy}" stroke="${INK}" stroke-width="2.5"/>`,
    label(12, sy - 14, t.air, { anchor: 'start' }),
    label(12, sy + 24, t.water, { anchor: 'start' }),
    panel(112, 30, t.a, 'part'),
    panel(312, 48.6, t.b, 'graze'),
    panel(526, 60, t.c, 'total'),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 9. 광섬유 (2026-12-17)
// 코어 안의 빛은 축에서 20도(경계의 수직선에서 70도). 실제보다 크게 그린 각도다.

const FIBER = {
  ko: { title: '광섬유 속에서 되풀이되는 전반사', core: '코어', clad: '클래딩',
    desc: '광섬유를 길이 방향으로 자른 모습. 왼쪽 끝으로 들어온 빛이 가운데 코어와 바깥 클래딩의 경계에서 전반사를 되풀이하며 지그재그로 오른쪽 끝까지 나아갑니다. 각도는 알아보기 쉽게 실제보다 크게 그렸습니다.' },
  en: { title: 'Repeated total internal reflection in an optical fiber', core: 'core', clad: 'cladding',
    desc: 'an optical fiber cut lengthwise. Light enters at the left end and zigzags to the right end, totally reflected again and again at the boundary between the core in the middle and the cladding around it. The angles are drawn larger than in a real fiber so they are easy to see.' },
  ja: {
    title: '光ファイバーの中でくり返される全反射',
    core: 'コア',
    clad: 'クラッド',
    desc: '光ファイバーを長さの方向に切ったところ。左の端から入った光が、中心のコアとまわりのクラッドの境界面で全反射をくり返しながら、ジグザグに右の端まで進みます。角度は、見やすいように実際より大きくかいてあります。',
  },
  'zh-Hans': { title: '光纤里反复发生的全反射', core: '纤芯', clad: '包层', desc: '沿长度方向剖开的光纤。从左端射入的光，在中间的纤芯和外面的包层的分界面上反复发生全反射，沿锯齿形路线一直传到右端。为了看得清楚，图中的角度画得比实际大。' },
  es: {
    title: 'Reflexión total repetida en una fibra óptica',
    core: 'núcleo',
    clad: 'revestimiento',
    desc: 'Una fibra óptica cortada a lo largo. La luz entra por el extremo izquierdo y avanza en zigzag hasta el extremo derecho, con una reflexión total tras otra en la superficie de separación entre el núcleo, en el centro, y el revestimiento que lo rodea. Los ángulos están dibujados más grandes que en una fibra real para que se vean bien.',
  },
  fr: {
    title: 'Réflexions totales répétées dans une fibre optique',
    core: 'cœur',
    clad: 'gaine',
    desc: 'Une fibre optique coupée dans le sens de la longueur. La lumière entre par l’extrémité gauche et avance en zigzag jusqu’à l’extrémité droite, totalement réfléchie à de nombreuses reprises à la surface de séparation entre le cœur, au centre, et la gaine qui l’entoure. Les angles sont dessinés plus grands que dans une vraie fibre pour être bien visibles.',
  },
  id: {
    title: 'Pemantulan sempurna yang berulang di dalam serat optik',
    core: 'inti',
    clad: 'selubung',
    desc: 'Serat optik yang dibelah memanjang. Cahaya masuk dari ujung kiri dan bergerak zig-zag sampai ke ujung kanan, dipantulkan sempurna berulang kali di bidang batas antara inti di tengah dan selubung di sekelilingnya. Sudutnya digambar lebih besar daripada di serat sungguhan supaya mudah dilihat.',
  },
  de: {
    title: 'Wiederholte Totalreflexion in einer Glasfaser',
    core: 'Kern',
    clad: 'Mantel',
    desc: 'Eine Glasfaser, der Länge nach aufgeschnitten. Licht tritt am linken Ende ein und läuft im Zickzack bis zum rechten Ende. Dabei wird es an der Grenzfläche zwischen dem Kern in der Mitte und dem Mantel außen immer wieder totalreflektiert. Die Winkel sind größer gezeichnet als in einer echten Faser, damit man sie gut erkennt.',
  },
  'pt-BR': {
    title: 'Reflexão total repetida em uma fibra óptica',
    core: 'núcleo',
    clad: 'casca',
    desc: 'Uma fibra óptica cortada no sentido do comprimento. A luz entra pela ponta esquerda e avança em zigue-zague até a ponta direita, com uma reflexão total após a outra na superfície de separação entre o núcleo, no centro, e a casca que o envolve. Os ângulos estão desenhados maiores do que em uma fibra real para ficarem fáceis de ver.',
  },
  vi: {
    title: 'Phản xạ toàn phần lặp đi lặp lại trong sợi quang',
    core: 'lõi',
    clad: 'lớp vỏ',
    desc: 'Một sợi quang được cắt dọc theo chiều dài. Ánh sáng đi vào ở đầu bên trái và đi theo đường dích dắc đến đầu bên phải, bị phản xạ toàn phần hết lần này đến lần khác tại mặt phân cách giữa lõi ở giữa và lớp vỏ bao quanh. Các góc được vẽ lớn hơn so với sợi quang thật để dễ nhìn.',
  },
  it: {
    title: 'Riflessioni totali ripetute in una fibra ottica',
    core: 'nucleo',
    clad: 'mantello',
    desc: 'Una fibra ottica tagliata nel senso della lunghezza. La luce entra dall’estremità sinistra e avanza a zigzag fino all’estremità destra, riflessa totalmente più e più volte sulla superficie di separazione tra il nucleo, al centro, e il mantello che lo circonda. Gli angoli sono disegnati più grandi che in una fibra vera perché si vedano bene.',
  },
  tr: {
    title: 'Optik lifin içinde yinelenen tam yansıma',
    core: 'çekirdek',
    clad: 'kılıf',
    desc: 'Boylamasına kesilmiş bir optik lif. Işık sol uçtan girer ve ortadaki çekirdek ile onu saran kılıf arasındaki sınırda tekrar tekrar tam yansımaya uğrayarak sağ uca kadar zikzak çizer. Açılar kolay görülsün diye gerçek bir liftekinden daha büyük çizilmiştir.',
  },
  'zh-Hant': { title: '光纖裡反覆發生的全反射', core: '纖核', clad: '包層', desc: '沿長度方向剖開的光纖。從左端射入的光，在中央的纖核與外圍的包層的交界面上反覆發生全反射，以鋸齒狀路線一路前進到右端。為了方便看清楚，圖中的角度畫得比實際大。' },
  th: {
    title: 'การสะท้อนกลับหมดซ้ำ ๆ ในเส้นใยนำแสง',
    core: 'แกน',
    clad: 'ส่วนหุ้ม',
    desc: 'เส้นใยนำแสงที่ผ่าตามแนวยาว แสงที่เข้าทางปลายด้านซ้ายสะท้อนกลับหมดซ้ำ ๆ ที่รอยต่อระหว่างแกนตรงกลางกับส่วนหุ้มด้านนอก และเดินทางแบบซิกแซกไปจนถึงปลายด้านขวา มุมในภาพวาดให้ใหญ่กว่าของจริงเพื่อให้มองเห็นได้ง่าย',
  },
  ru: {
    title: 'Многократное полное внутреннее отражение в оптическом волокне',
    core: 'сердцевина',
    clad: 'оболочка',
    desc: 'оптическое волокно, разрезанное вдоль. Свет входит с левого конца и зигзагом идёт к правому, снова и снова полностью отражаясь на границе между сердцевиной в середине и оболочкой вокруг неё. Углы нарисованы больше, чем в настоящем волокне, чтобы их было легко рассмотреть.',
  },
};

function opticalFiber(lang) {
  const t = FIBER[lang];
  const W = 640, H = 240, x0 = 100, x1 = 540, top = 85, bot = 155, mid = 120;
  const tan = Math.tan((20 * Math.PI) / 180);
  const RED = '#d7262b';
  const pts = [[x0, mid]];
  let x = x0 + (mid - top) / tan, y = top;
  while (x < x1) {
    pts.push([x, y]);
    y = y === top ? bot : top;
    x += (bot - top) / tan;
  }
  const [lx, ly] = pts[pts.length - 1];
  const dy = ly === top ? 1 : -1;
  const ey = ly + dy * (x1 - lx) * tan;
  pts.push([x1, ey]);
  const outA = Math.asin(1.46 * Math.sin((20 * Math.PI) / 180));
  const f = (n) => n.toFixed(1);
  const body = [
    `<rect x="${x0}" y="50" width="${x1 - x0}" height="140" fill="#dcd6c8" stroke="${INK}" stroke-width="2"/>`,
    `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="#cfe3ee" stroke="${INK}" stroke-width="2"/>`,
    ray(f(x0 - 55 * Math.cos(outA)), f(mid + 55 * Math.sin(outA)), x0, mid, RED, 4.5),
    ...pts.slice(1).map((p, i) => ray(f(pts[i][0]), f(pts[i][1]), f(p[0]), f(p[1]), RED, 4.5)),
    ray(x1, f(ey), f(x1 + 55 * Math.cos(outA)), f(ey + dy * 55 * Math.sin(outA)), RED, 4.5),
    label(320, 74, t.clad, { size: 18 }),
    label(320, 222, t.core, { size: 18 }),
    `<line x1="320" y1="204" x2="320" y2="148" stroke="${INK}" stroke-width="1.5"/><circle cx="320" cy="146" r="3.5" fill="${INK}"/>`,
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 10. 원뿔세포 반응 곡선 (2026-12-19)
// S·M·L 원뿔세포의 반응 세기를 파장 400~700nm에서 대략 그린다. 가장 큰 값을 1로 맞춘 가우스 근사
// (S 420nm σ 22, M 532nm σ 40, L 562nm σ 45). 노란 빛(580nm)에 세로 점선을 긋고 M·L이 함께 반응함을 적는다.

const CONE = {
  ko: { title: '세 종류 원뿔세포가 빛의 색에 따라 반응하는 세기', x: '빛의 색(파장, nm)', y: '반응 세기', yellow: ['노란 빛: M과 L이', '함께 반응'],
    desc: '세 종류 원뿔세포가 빛의 색(파장)에 따라 반응하는 세기. S는 파랑 쪽, M은 초록 쪽, L은 연두와 노랑 사이(약 560nm)에서 가장 크게 반응하고 L은 빨강 쪽까지 넓게 반응하며, 세 곡선은 서로 겹칩니다. 노란 빛에는 M과 L이 함께 반응합니다. 곡선은 각각 가장 큰 값을 같게 맞추어 대략 그렸습니다.' },
  en: { title: 'How strongly the three kinds of cone cells respond to each color of light', x: 'color of light (wavelength, nm)', y: 'response', yellow: ['yellow light: M and L', 'respond together'],
    desc: 'how strongly each of the three kinds of cone cells responds to light of different colors (wavelengths). S responds most toward blue and M toward green, while L peaks between green and yellow (about 560 nm) and reaches well into the red, and the three curves overlap. Yellow light makes M and L respond together. The curves are drawn roughly, each scaled to the same peak height.' },
  "ja": {"title":"3種類の錐体細胞が光の色ごとに反応する強さ","x":"光の色（波長、nm）","y":"反応の強さ","yellow":["黄色い光：MとLが","いっしょに反応"],"desc":"3種類の錐体細胞が、光の色（波長）ごとにどれくらい強く反応するか。Sは青のほう、Mは緑のほうでいちばん強く反応し、Lは緑と黄のあいだ（約560nm）で最大になって赤のほうまで広く反応します。3本の曲線はおたがいに重なっています。黄色い光にはMとLがいっしょに反応します。曲線はそれぞれいちばん大きな値をそろえて、おおまかにかいています。"},
  "zh-Hans": {"title":"三种视锥细胞对不同颜色光的反应强度","x":"光的颜色（波长，nm）","y":"反应强度","yellow":["黄光：M 和 L","一起反应"],"desc":"三种视锥细胞对不同颜色（波长）的光反应有多强。S 在蓝色一侧反应最强，M 在绿色一侧，L 的峰值在绿色和黄色之间（约 560 nm），并一直延伸到红色一侧；三条曲线互相重叠。黄光会让 M 和 L 一起反应。曲线是大致画出的，每条都把最高点调成同样的高度。"},
  "es": {"title":"Con qué intensidad responden los tres tipos de conos a cada color de luz","x":"color de la luz (longitud de onda, nm)","y":"respuesta","yellow":["luz amarilla: M y L","responden a la vez"],"desc":"Con qué intensidad responde cada uno de los tres tipos de conos a la luz de distintos colores (longitudes de onda). S responde más hacia el azul y M hacia el verde, mientras que L tiene su máximo entre el verde y el amarillo (unos 560 nm) y llega bastante dentro del rojo; las tres curvas se solapan. La luz amarilla hace responder a la vez a M y L. Las curvas están dibujadas de forma aproximada, cada una ajustada a la misma altura máxima."},
  "fr": {"title":"Avec quelle intensité les trois types de cônes réagissent à chaque couleur de lumière","x":"couleur (longueur d’onde, nm)","y":"réponse","yellow":["lumière jaune : M et L","réagissent ensemble"],"desc":"Avec quelle intensité chacun des trois types de cônes réagit à la lumière de différentes couleurs (longueurs d’onde). S réagit surtout vers le bleu et M vers le vert, tandis que L atteint son maximum entre le vert et le jaune (environ 560 nm) et s’étend loin dans le rouge ; les trois courbes se chevauchent. La lumière jaune fait réagir M et L ensemble. Les courbes sont tracées de façon approximative, chacune ramenée à la même hauteur maximale."},
  "id": {"title":"Seberapa kuat tiga jenis sel kerucut bereaksi terhadap tiap warna cahaya","x":"warna cahaya (panjang gelombang, nm)","y":"kekuatan reaksi","yellow":["cahaya kuning: M dan L","bereaksi bersama"],"desc":"Seberapa kuat masing-masing dari tiga jenis sel kerucut bereaksi terhadap cahaya dengan warna (panjang gelombang) yang berbeda. S paling kuat bereaksi ke arah biru dan M ke arah hijau, sedangkan L mencapai puncaknya di antara hijau dan kuning (sekitar 560 nm) dan masih bereaksi cukup jauh ke arah merah; ketiga kurva saling bertumpang tindih. Cahaya kuning membuat M dan L bereaksi bersama. Kurvanya digambar secara kasar, masing-masing disamakan tinggi puncaknya."},
  "de": {"title":"Wie stark die drei Zapfenarten auf jede Lichtfarbe reagieren","x":"Farbe des Lichts (Wellenlänge, nm)","y":"Reaktion","yellow":["gelbes Licht: M und L","reagieren zusammen"],"desc":"Wie stark jede der drei Zapfenarten auf Licht verschiedener Farben (Wellenlängen) reagiert. S reagiert am stärksten Richtung Blau und M Richtung Grün, während L sein Maximum zwischen Grün und Gelb hat (etwa 560 nm) und weit in den roten Bereich reicht; die drei Kurven überlappen sich. Gelbes Licht bringt M und L zusammen zum Reagieren. Die Kurven sind grob gezeichnet und jeweils auf dieselbe Höhe des Maximums gebracht."},
  "pt-BR": {"title":"Com que intensidade os três tipos de cones respondem a cada cor de luz","x":"cor da luz (comprimento de onda, nm)","y":"resposta","yellow":["luz amarela: M e L","respondem juntos"],"desc":"Com que intensidade cada um dos três tipos de cones responde à luz de cores (comprimentos de onda) diferentes. S responde mais perto do azul e M perto do verde, enquanto L tem o pico entre o verde e o amarelo (cerca de 560 nm) e vai bem longe no vermelho; as três curvas se sobrepõem. A luz amarela faz M e L responderem juntos. As curvas estão desenhadas de forma aproximada, cada uma ajustada à mesma altura máxima."},
  "vi": {"title":"Mức độ phản ứng của ba loại tế bào nón với từng màu ánh sáng","x":"màu ánh sáng (bước sóng, nm)","y":"mức phản ứng","yellow":["ánh sáng vàng: M và L","cùng phản ứng"],"desc":"Mức độ phản ứng của từng loại trong ba loại tế bào nón với ánh sáng có màu (bước sóng) khác nhau. S phản ứng mạnh nhất ở phía xanh dương, M ở phía xanh lá, còn L đạt đỉnh ở giữa xanh lá và vàng (khoảng 560 nm) và vẫn phản ứng khá xa sang phía đỏ; ba đường cong chồng lấn lên nhau. Ánh sáng vàng làm M và L cùng phản ứng. Các đường cong được vẽ gần đúng, mỗi đường được chỉnh cho đỉnh cao bằng nhau."},
  "it": {"title":"Con quale intensità i tre tipi di coni rispondono a ogni colore di luce","x":"colore della luce (lunghezza d’onda, nm)","y":"risposta","yellow":["luce gialla: M e L","rispondono insieme"],"desc":"Con quale intensità ciascuno dei tre tipi di coni risponde alla luce di colori (lunghezze d’onda) diversi. S risponde di più verso il blu e M verso il verde, mentre L ha il massimo tra il verde e il giallo (circa 560 nm) e arriva ben dentro il rosso; le tre curve si sovrappongono. La luce gialla fa rispondere insieme M e L. Le curve sono disegnate in modo approssimativo, ciascuna portata alla stessa altezza massima."},
  "tr": {"title":"Üç çeşit koni hücresinin her ışık rengine verdiği yanıtın gücü","x":"ışığın rengi (dalga boyu, nm)","y":"yanıt","yellow":["sarı ışık: M ve L","birlikte yanıt verir"],"desc":"Üç çeşit koni hücresinin her birinin farklı renkteki (dalga boyundaki) ışığa ne kadar güçlü yanıt verdiği. S en çok maviye doğru, M yeşile doğru yanıt verir; L ise yeşil ile sarı arasında (yaklaşık 560 nm) en yüksek değerine ulaşır ve kırmızının epey içine kadar uzanır. Üç eğri birbirine biner. Sarı ışık M ile L’nin birlikte yanıt vermesini sağlar. Eğriler kabaca çizilmiş ve her birinin tepe yüksekliği eşitlenmiştir."},
  "zh-Hant": {"title":"三種視錐細胞對不同顏色光的反應強度","x":"光的顏色（波長，nm）","y":"反應強度","yellow":["黃光：M 和 L","一起反應"],"desc":"三種視錐細胞對不同顏色（波長）的光反應有多強。S 在藍色那一側反應最強，M 在綠色那一側，L 的峰值在綠色和黃色之間（約 560 nm），而且一直延伸到紅色那一側；三條曲線互相重疊。黃光會讓 M 和 L 一起反應。曲線是大致畫出來的，每條都把最高點調成一樣的高度。"},
  "th": {"title":"เซลล์รูปกรวย 3 ชนิดตอบสนองต่อแสงแต่ละสีแรงแค่ไหน","x":"สีของแสง (ความยาวคลื่น, nm)","y":"การตอบสนอง","yellow":["แสงเหลือง: M และ L","ตอบสนองพร้อมกัน"],"desc":"เซลล์รูปกรวยแต่ละชนิดจาก 3 ชนิดตอบสนองต่อแสงสีต่าง ๆ (ความยาวคลื่นต่าง ๆ) แรงแค่ไหน S ตอบสนองมากที่สุดทางด้านสีน้ำเงิน M ทางด้านสีเขียว ส่วน L ตอบสนองสูงสุดระหว่างสีเขียวกับสีเหลือง (ประมาณ 560 nm) และยังตอบสนองไปไกลถึงด้านสีแดง เส้นโค้งทั้งสามซ้อนทับกัน แสงสีเหลืองทำให้ M และ L ตอบสนองพร้อมกัน เส้นโค้งวาดแบบคร่าว ๆ โดยปรับให้จุดสูงสุดของแต่ละเส้นสูงเท่ากัน"},
  "ru": {"title":"Как сильно три вида колбочек реагируют на свет разных цветов","x":"цвет света (длина волны, нм)","y":"реакция","yellow":["жёлтый свет: M и L","реагируют вместе"],"desc":"как сильно каждый из трёх видов колбочек реагирует на свет разных цветов (длин волн). S сильнее всего реагирует ближе к синему, M ближе к зелёному, а у L максимум между зелёным и жёлтым (около 560 нм), и L реагирует далеко в красную область; три кривые перекрываются. Жёлтый свет заставляет M и L реагировать вместе. Кривые нарисованы приблизительно, у каждой высота максимума одинаковая."},
};

/** 파장(nm)의 대략적인 색. 그림의 띠에만 쓴다. */
function waveColor(nm) {
  const stops = [[400, [120, 0, 170]], [440, [40, 40, 255]], [490, [0, 200, 220]], [520, [40, 200, 40]], [570, [230, 230, 0]], [600, [255, 140, 0]], [650, [235, 20, 20]], [700, [150, 0, 0]]];
  for (let i = 1; i < stops.length; i++) {
    const [a, ca] = stops[i - 1], [b, cb] = stops[i];
    if (nm <= b) { const t = (nm - a) / (b - a); return `rgb(${ca.map((v, k) => Math.round(v + (cb[k] - v) * t)).join(',')})`; }
  }
  return 'rgb(150,0,0)';
}

function coneSensitivity(lang) {
  const t = CONE[lang];
  const W = 640, H = 330, x0 = 80, x1 = 610, yb = 230, yt = 60;
  const X = (nm) => x0 + ((nm - 400) / 300) * (x1 - x0);
  const Y = (v) => yb - v * (yb - yt);
  const f = (n) => n.toFixed(1);
  const curves = [['S', 420, 22, '#2a4fd6'], ['M', 532, 40, '#1f9a3a'], ['L', 562, 45, '#d7262b']];
  const path = ([, mu, sg]) => {
    const pts = [];
    for (let nm = 400; nm <= 700; nm += 4) pts.push(`${f(X(nm))},${f(Y(Math.exp(-((nm - mu) ** 2) / (2 * sg * sg))))}`);
    return `M${pts.join(' L')}`;
  };
  const band = [];
  for (let nm = 400; nm < 700; nm += 5) band.push(`<rect x="${f(X(nm))}" y="${yb + 6}" width="${f(X(nm + 5) - X(nm) + 0.6)}" height="16" fill="${waveColor(nm + 2.5)}"/>`);
  const body = [
    ...band,
    `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${INK}" stroke-width="2"/>`,
    `<line x1="${x0}" y1="${yb}" x2="${x0}" y2="${yt - 20}" stroke="${INK}" stroke-width="2" marker-end="url(#ah)"/>`,
    ...[400, 500, 600, 700].map((nm) => `<line x1="${f(X(nm))}" y1="${yb + 22}" x2="${f(X(nm))}" y2="${yb + 30}" stroke="${INK}" stroke-width="1.5"/>` + label(f(X(nm)), yb + 48, String(nm), { size: 15 })),
    label((x0 + x1) / 2, yb + 82, t.x, { size: 17 }),
    `<text x="0" y="0" font-size="17" text-anchor="middle" fill="${INK}" transform="translate(40 ${(yb + yt) / 2}) rotate(-90)">${esc(t.y)}</text>`,
    `<line x1="${f(X(580))}" y1="${yb}" x2="${f(X(580))}" y2="${yt - 10}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 5"/>`,
    label(f(X(580) + 8), yt - 22, t.yellow, { size: 15, anchor: 'start' }),
    ...curves.map((c) => `<path d="${path(c)}" fill="none" stroke="${c[3]}" stroke-width="4" stroke-linejoin="round"/>`),
    ...curves.map(([n, , , col]) => { const [nm, v] = { S: [420, 1.06], M: [478, 0.72], L: [622, 0.72] }[n]; return label(f(X(nm)), f(Y(v)), n, { size: 22, weight: 700, fill: col }); }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 11. 레일리 산란 세기 (2026-12-21)
// 공기 분자처럼 파장보다 훨씬 작은 알갱이가 빛을 흩뜨리는 세기는 파장의 네제곱에 반비례한다(레일리 산란).
// 700nm를 1로 놓고 400~700nm를 50nm마다 (700/λ)^4로 계산해 막대로 그린다(400: 9.38, 450: 5.86, 500: 3.84,
// 550: 2.62, 600: 1.85, 650: 1.35). 막대 위 숫자는 소수 한 자리로 반올림한다. desc는 learn/scattering.mjs 그림 alt와 같은 문장.

const RAYLEIGH = {
  ko: { title: '공기 분자가 빛의 색(파장)마다 빛을 흩뜨리는 세기', x: '빛의 색(파장, nm)', y: '흩어지는 세기(700nm = 1)', note: ['450nm 파란빛은', '700nm 빨간빛보다', '약 5.9배 많이 흩어짐'],
    desc: '공기 분자가 빛을 흩뜨리는 세기를 빛의 색(파장)마다 막대로 견준 그림. 700nm 빨간빛을 1로 놓으면 650nm는 약 1.3, 600nm는 약 1.9, 550nm는 약 2.6, 500nm는 약 3.8, 450nm 파란빛은 약 5.9, 400nm 보랏빛은 약 9.4입니다. 파장이 짧을수록 훨씬 많이 흩어집니다. 흩어지는 세기가 파장의 네제곱에 반비례한다는 관계로 계산했습니다.' },
  en: { title: 'How strongly air molecules scatter each color (wavelength) of light', x: 'color of light (wavelength, nm)', y: 'scattering (700 nm = 1)', note: ['450 nm blue light', 'is scattered about', '5.9 times as much', 'as 700 nm red light'],
    desc: 'bars comparing how strongly air molecules scatter light of each color (wavelength). Taking 700 nm red light as 1, 650 nm is about 1.3, 600 nm about 1.9, 550 nm about 2.6, 500 nm about 3.8, 450 nm blue light about 5.9 and 400 nm violet light about 9.4. The shorter the wavelength, the more the light is scattered. The values come from the rule that scattering strength is inversely proportional to the fourth power of the wavelength.' },
  'ja': {"title":"空気の分子が光の色（波長）ごとに光を散乱させる強さ","x":"光の色（波長、nm）","y":"散乱の強さ（700nm＝1）","note":["450nmの青い光は","700nmの赤い光より","約5.9倍多く散乱される"],"desc":"空気の分子が光を散乱させる強さを、光の色（波長）ごとに棒で比べた図。700nmの赤い光を1とすると、650nmは約1.3、600nmは約1.9、550nmは約2.6、500nmは約3.8、450nmの青い光は約5.9、400nmの紫の光は約9.4です。波長が短いほど、ずっと多く散乱されます。散乱の強さが波長の4乗に反比例するという関係から計算しました。"},
  'zh-Hans': {"title":"空气分子对不同颜色（波长）的光的散射强度","x":"光的颜色（波长，nm）","y":"散射强度（700 nm = 1）","note":["450 nm 的蓝光","散射程度约是","700 nm 红光的 5.9 倍"],"desc":"用柱子比较空气分子对不同颜色（波长）的光散射得有多强。把 700 nm 的红光定为 1，650 nm 约为 1.3，600 nm 约为 1.9，550 nm 约为 2.6，500 nm 约为 3.8，450 nm 的蓝光约为 5.9，400 nm 的紫光约为 9.4。波长越短，光被散射得越多。这些数值是根据“散射强度与波长的四次方成反比”这一关系算出来的。"},
  'zh-Hant': {"title":"空氣分子對不同顏色（波長）的光的散射強度","x":"光的顏色（波長，nm）","y":"散射強度（700 nm = 1）","note":["450 nm 的藍光","散射程度約是","700 nm 紅光的 5.9 倍"],"desc":"用長條比較空氣分子對不同顏色（波長）的光散射得有多強。把 700 nm 的紅光當作 1，650 nm 約為 1.3，600 nm 約為 1.9，550 nm 約為 2.6，500 nm 約為 3.8，450 nm 的藍光約為 5.9，400 nm 的紫光約為 9.4。波長越短，光被散射得越多。這些數值是根據「散射強度與波長的四次方成反比」這個關係算出來的。"},
  'th': {"title":"โมเลกุลของอากาศกระเจิงแสงแต่ละสี (ความยาวคลื่น) แรงแค่ไหน","x":"สีของแสง (ความยาวคลื่น, nm)","y":"การกระเจิง (700 nm = 1)","note":["แสงสีน้ำเงิน 450 nm","ถูกกระเจิงมากกว่า","แสงสีแดง 700 nm","ประมาณ 5.9 เท่า"],"desc":"แผนภูมิแท่งเปรียบเทียบว่าโมเลกุลของอากาศกระเจิงแสงแต่ละสี (แต่ละความยาวคลื่น) แรงแค่ไหน ถ้าให้แสงสีแดง 700 nm เท่ากับ 1 แสง 650 nm จะประมาณ 1.3 แสง 600 nm ประมาณ 1.9 แสง 550 nm ประมาณ 2.6 แสง 500 nm ประมาณ 3.8 แสงสีน้ำเงิน 450 nm ประมาณ 5.9 และแสงสีม่วง 400 nm ประมาณ 9.4 ยิ่งความยาวคลื่นสั้น แสงยิ่งถูกกระเจิงมากขึ้นอย่างมาก ค่าเหล่านี้คำนวณจากความสัมพันธ์ที่ว่าความแรงของการกระเจิงแปรผกผันกับความยาวคลื่นยกกำลังสี่"},
  'es': {"title":"Con qué intensidad las moléculas del aire difunden cada color (longitud de onda) de la luz","x":"color de la luz (longitud de onda, nm)","y":"difusión (700 nm = 1)","note":["la luz azul de 450 nm","se difunde unas","5,9 veces más que","la roja de 700 nm"],"desc":"barras que comparan con qué intensidad las moléculas del aire difunden la luz de cada color (longitud de onda). Tomando como 1 la luz roja de 700 nm, la de 650 nm vale cerca de 1,3, la de 600 nm cerca de 1,9, la de 550 nm cerca de 2,6, la de 500 nm cerca de 3,8, la luz azul de 450 nm cerca de 5,9 y la luz violeta de 400 nm cerca de 9,4. Cuanto más corta es la longitud de onda, más se difunde la luz. Los valores salen de la regla de que la intensidad de la difusión es inversamente proporcional a la cuarta potencia de la longitud de onda."},
  'fr': {"title":"Avec quelle intensité les molécules de l’air diffusent chaque couleur (longueur d’onde) de la lumière","x":"couleur de la lumière (longueur d’onde, nm)","y":"diffusion (700 nm = 1)","note":["la lumière bleue de 450 nm","est diffusée environ","5,9 fois plus que","la rouge de 700 nm"],"desc":"barres comparant avec quelle intensité les molécules de l’air diffusent la lumière de chaque couleur (longueur d’onde). En prenant la lumière rouge de 700 nm comme 1, 650 nm vaut environ 1,3, 600 nm environ 1,9, 550 nm environ 2,6, 500 nm environ 3,8, la lumière bleue de 450 nm environ 5,9 et la lumière violette de 400 nm environ 9,4. Plus la longueur d’onde est courte, plus la lumière est diffusée. Ces valeurs viennent de la règle selon laquelle l’intensité de la diffusion est inversement proportionnelle à la puissance quatre de la longueur d’onde."},
  'it': {"title":"Con quale intensità le molecole dell’aria diffondono ogni colore (lunghezza d’onda) della luce","x":"colore della luce (lunghezza d’onda, nm)","y":"diffusione (700 nm = 1)","note":["la luce blu di 450 nm","viene diffusa circa","5,9 volte più della","luce rossa di 700 nm"],"desc":"barre che confrontano con quale intensità le molecole dell’aria diffondono la luce di ogni colore (lunghezza d’onda). Prendendo come 1 la luce rossa di 700 nm, quella di 650 nm vale circa 1,3, quella di 600 nm circa 1,9, quella di 550 nm circa 2,6, quella di 500 nm circa 3,8, la luce blu di 450 nm circa 5,9 e la luce viola di 400 nm circa 9,4. Più la lunghezza d’onda è corta, più la luce viene diffusa. I valori derivano dalla regola secondo cui l’intensità della diffusione è inversamente proporzionale alla quarta potenza della lunghezza d’onda."},
  'pt-BR': {"title":"Com que intensidade as moléculas do ar espalham cada cor (comprimento de onda) da luz","x":"cor da luz (comprimento de onda, nm)","y":"espalhamento (700 nm = 1)","note":["a luz azul de 450 nm","é espalhada cerca de","5,9 vezes mais que a","luz vermelha de 700 nm"],"desc":"barras que comparam com que intensidade as moléculas do ar espalham a luz de cada cor (comprimento de onda). Tomando a luz vermelha de 700 nm como 1, a de 650 nm vale cerca de 1,3, a de 600 nm cerca de 1,9, a de 550 nm cerca de 2,6, a de 500 nm cerca de 3,8, a luz azul de 450 nm cerca de 5,9 e a luz violeta de 400 nm cerca de 9,4. Quanto mais curto o comprimento de onda, mais a luz é espalhada. Os valores vêm da regra de que a intensidade do espalhamento é inversamente proporcional à quarta potência do comprimento de onda."},
  'id': {"title":"Seberapa kuat molekul udara menghamburkan setiap warna (panjang gelombang) cahaya","x":"warna cahaya (panjang gelombang, nm)","y":"kuat hamburan (700 nm = 1)","note":["cahaya biru 450 nm","dihamburkan sekitar","5,9 kali lebih banyak","daripada merah 700 nm"],"desc":"batang-batang yang membandingkan seberapa kuat molekul udara menghamburkan cahaya dari setiap warna (panjang gelombang). Jika cahaya merah 700 nm dianggap 1, maka 650 nm sekitar 1,3, 600 nm sekitar 1,9, 550 nm sekitar 2,6, 500 nm sekitar 3,8, cahaya biru 450 nm sekitar 5,9, dan cahaya ungu 400 nm sekitar 9,4. Makin pendek panjang gelombangnya, makin banyak cahaya dihamburkan. Nilai-nilai ini dihitung dari aturan bahwa kuat hamburan berbanding terbalik dengan pangkat empat panjang gelombang."},
  'de': {"title":"Wie stark Luftmoleküle jede Farbe (Wellenlänge) des Lichts streuen","x":"Farbe des Lichts (Wellenlänge, nm)","y":"Streuung (700 nm = 1)","note":["Blaues Licht (450 nm)","wird etwa 5,9-mal","so stark gestreut","wie rotes (700 nm)"],"desc":"Balken, die vergleichen, wie stark Luftmoleküle Licht jeder Farbe (Wellenlänge) streuen. Setzt man rotes Licht mit 700 nm gleich 1, liegt 650 nm bei etwa 1,3, 600 nm bei etwa 1,9, 550 nm bei etwa 2,6, 500 nm bei etwa 3,8, blaues Licht mit 450 nm bei etwa 5,9 und violettes Licht mit 400 nm bei etwa 9,4. Je kürzer die Wellenlänge, desto stärker wird das Licht gestreut. Die Werte folgen aus der Regel, dass die Stärke der Streuung umgekehrt proportional zur vierten Potenz der Wellenlänge ist."},
  'vi': {"title":"Mức độ các phân tử không khí tán xạ từng màu (bước sóng) ánh sáng","x":"màu ánh sáng (bước sóng, nm)","y":"mức tán xạ (700 nm = 1)","note":["ánh sáng xanh dương 450 nm","bị tán xạ nhiều gấp","khoảng 5,9 lần","ánh sáng đỏ 700 nm"],"desc":"các cột so sánh mức độ các phân tử không khí tán xạ ánh sáng của từng màu (bước sóng). Lấy ánh sáng đỏ 700 nm là 1 thì 650 nm khoảng 1,3, 600 nm khoảng 1,9, 550 nm khoảng 2,6, 500 nm khoảng 3,8, ánh sáng xanh dương 450 nm khoảng 5,9 và ánh sáng tím 400 nm khoảng 9,4. Bước sóng càng ngắn, ánh sáng càng bị tán xạ nhiều. Các giá trị được tính từ quy luật mức độ tán xạ tỉ lệ nghịch với lũy thừa bậc bốn của bước sóng."},
  'tr': {"title":"Hava moleküllerinin ışığın her rengini (dalga boyunu) ne kadar güçlü saçtığı","x":"ışığın rengi (dalga boyu, nm)","y":"saçılma (700 nm = 1)","note":["450 nm mavi ışık,","700 nm kırmızı ışıktan","yaklaşık 5,9 kat","daha çok saçılır"],"desc":"hava moleküllerinin her renkteki (dalga boyundaki) ışığı ne kadar güçlü saçtığını karşılaştıran çubuklar. 700 nm kırmızı ışık 1 alınırsa 650 nm yaklaşık 1,3, 600 nm yaklaşık 1,9, 550 nm yaklaşık 2,6, 500 nm yaklaşık 3,8, 450 nm mavi ışık yaklaşık 5,9 ve 400 nm mor ışık yaklaşık 9,4 olur. Dalga boyu ne kadar kısaysa ışık o kadar çok saçılır. Değerler, saçılmanın gücünün dalga boyunun dördüncü kuvvetiyle ters orantılı olduğu kuraldan hesaplanmıştır."},
  'ru': {"title":"Насколько сильно молекулы воздуха рассеивают свет каждого цвета (длины волны)","x":"цвет света (длина волны, нм)","y":"рассеяние (700 нм = 1)","note":["синий свет 450 нм","рассеивается","примерно в 5,9 раза","сильнее красного 700 нм"],"desc":"столбики, которые сравнивают, насколько сильно молекулы воздуха рассеивают свет каждого цвета (длины волны). Если принять красный свет 700 нм за 1, то для 650 нм получается около 1,3, для 600 нм около 1,9, для 550 нм около 2,6, для 500 нм около 3,8, для синего света 450 нм около 5,9, а для фиолетового света 400 нм около 9,4. Чем короче длина волны, тем сильнее рассеивается свет. Значения рассчитаны по правилу: сила рассеяния обратно пропорциональна четвёртой степени длины волны."},
};

function rayleigh(lang) {
  const t = RAYLEIGH[lang];
  const W = 640, H = 340, x0 = 100, x1 = 620, yb = 260, yt = 50, vmax = 10;
  const waves = [400, 450, 500, 550, 600, 650, 700];
  const slot = (x1 - x0) / waves.length, bw = 46;
  const Y = (v) => yb - (v / vmax) * (yb - yt);
  const f = (n) => n.toFixed(1);
  const bars = waves.map((nm, i) => {
    const v = (700 / nm) ** 4;
    const cx = x0 + slot * (i + 0.5);
    const txt = nm === 700 ? '1' : (['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant', 'th'].includes(lang) ? v.toFixed(1) : v.toFixed(1).replace('.', ','));
    return `<rect x="${f(cx - bw / 2)}" y="${f(Y(v))}" width="${bw}" height="${f(yb - Y(v))}" fill="${waveColor(nm)}" stroke="${INK}" stroke-width="1.2"/>` +
      label(f(cx), f(Y(v) - 8), txt, { size: 16, weight: 700 }) +
      label(f(cx), yb + 24, String(nm), { size: 15 });
  });
  const ticks = [0, 2, 4, 6, 8, 10].map((v) => `<line x1="${x0 - 6}" y1="${f(Y(v))}" x2="${x0}" y2="${f(Y(v))}" stroke="${INK}" stroke-width="1.5"/>` + label(x0 - 10, f(Y(v) + 5), String(v), { size: 14, anchor: 'end' }));
  const body = [
    ...ticks,
    ...bars,
    `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${INK}" stroke-width="2"/>`,
    `<line x1="${x0}" y1="${yb}" x2="${x0}" y2="${yt - 20}" stroke="${INK}" stroke-width="2" marker-end="url(#ah)"/>`,
    label((x0 + x1) / 2, yb + 58, t.x, { size: 17 }),
    `<text x="0" y="0" font-size="16" text-anchor="middle" fill="${INK}" transform="translate(38 ${(yb + yt) / 2}) rotate(-90)">${esc(t.y)}</text>`,
    label(x0 + slot * 3.2, yt + 10, t.note, { size: 16, anchor: 'start' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 12. 오목거울과 볼록거울 (2026-12-23)
// 나란한 빛 네 줄기가 굽은 거울에서 반사되는 길. 거울은 포물면 x = y²/(4f)로 계산해 반사된 빛(볼록거울은 뒤로 이은 점선)이
// 정확히 초점을 지난다. desc는 learn/curved-mirrors.mjs 그림 alt와 같은 문장(alt 앞의 「그림: 」 말만 다르다).

const CURVED = {
  ko: { title: '오목거울과 볼록거울에서 나란한 빛이 반사되는 모습', concave: ['오목거울'], convex: ['볼록거울'], focus: '초점', gather: ['반사된 빛이', '초점에 모인다'], spread: ['거울 뒤 초점에서', '나온 것처럼 퍼진다'],
    desc: '왼쪽은 오목거울입니다. 나란히 들어온 빛 네 줄기가 움푹한 면에서 반사되어 거울 앞의 한 점, 초점에 모였다가 지나갑니다. 오른쪽은 볼록거울입니다. 나란히 들어온 빛 네 줄기가 볼록한 면에서 반사되어 바깥쪽으로 퍼집니다. 퍼진 빛을 거울 뒤로 거꾸로 이은 점선은 거울 뒤의 한 점, 초점에서 만납니다.' },
  en: { title: 'How parallel light reflects from a concave and a convex mirror', concave: ['concave mirror'], convex: ['convex mirror'], focus: 'focus', gather: ['reflected light', 'meets at the focus'], spread: ['light spreads as if from', 'a focus behind the mirror'],
    desc: 'on the left, a concave mirror. Four parallel rays reflect from the hollow surface, meet at one point in front of the mirror, the focus, and pass on. On the right, a convex mirror. Four parallel rays reflect from the bulging surface and spread outward. Dashed lines that trace the spreading rays back behind the mirror meet at one point there, the focus.' },
  'ja': {"title":"凹面鏡と凸面鏡で平行な光が反射するようす","concave":["凹面鏡"],"convex":["凸面鏡"],"focus":"焦点","gather":["反射した光が","焦点に集まる"],"spread":["鏡の後ろの焦点から","出たように広がる"],"desc":"左は凹面鏡です。平行に入ってきた4本の光が、へこんだ面で反射して鏡の前の1点、焦点に集まり、そこを通りすぎていきます。右は凸面鏡です。平行に入ってきた4本の光が、ふくらんだ面で反射して外側に広がります。広がった光を鏡の後ろへ逆向きにのばした点線は、鏡の後ろの1点、焦点で交わります。"},
  'zh-Hans': {"title":"平行光在凹面镜和凸面镜上的反射","concave":["凹面镜"],"convex":["凸面镜"],"focus":"焦点","gather":["反射光","会聚到焦点"],"spread":["光散开，像是从","镜后的焦点发出"],"desc":"左边是凹面镜。四束平行光射到凹进去的镜面上，反射后会聚到镜子前面的一点，也就是焦点，然后继续前进。右边是凸面镜。四束平行光射到鼓起来的镜面上，反射后向外散开。把散开的光向镜子后面反向延长，画成的虚线相交于镜子后面的一点，也就是焦点。"},
  'zh-Hant': {"title":"平行光在凹面鏡和凸面鏡上的反射","concave":["凹面鏡"],"convex":["凸面鏡"],"focus":"焦點","gather":["反射光","聚集到焦點"],"spread":["光散開，像是從","鏡後的焦點發出"],"desc":"左邊是凹面鏡。四束平行光照到凹進去的鏡面上，反射後聚集到鏡子前面的一點，也就是焦點，然後繼續前進。右邊是凸面鏡。四束平行光照到鼓起來的鏡面上，反射後向外散開。把散開的光往鏡子後面反向延長，畫成的虛線會交在鏡子後面的一點，也就是焦點。"},
  'th': {"title":"การสะท้อนของแสงขนานจากกระจกเว้าและกระจกนูน","concave":["กระจกเว้า"],"convex":["กระจกนูน"],"focus":"จุดโฟกัส","gather":["แสงสะท้อน","รวมกันที่จุดโฟกัส"],"spread":["แสงกระจายออกเหมือนมาจาก","จุดโฟกัสหลังกระจก"],"desc":"ด้านซ้ายคือกระจกเว้า แสงขนานสี่ลำสะท้อนจากผิวที่เว้าเข้าไป มารวมกันที่จุดเดียวหน้ากระจกคือจุดโฟกัส แล้วเดินทางต่อไป ด้านขวาคือกระจกนูน แสงขนานสี่ลำสะท้อนจากผิวที่นูนออกมาแล้วกระจายออกด้านนอก เส้นประที่ต่อแสงซึ่งกระจายออกย้อนกลับไปหลังกระจกมาพบกันที่จุดเดียวหลังกระจกคือจุดโฟกัส"},
  'es': {"title":"Cómo se refleja la luz paralela en un espejo cóncavo y en uno convexo","concave":["espejo cóncavo"],"convex":["espejo convexo"],"focus":"foco","gather":["la luz reflejada","se reúne en el foco"],"spread":["se esparce como si saliera","del foco, tras el espejo"],"desc":"a la izquierda, un espejo cóncavo. Cuatro rayos paralelos se reflejan en la superficie hundida, se reúnen en un punto delante del espejo, el foco, y siguen su camino. A la derecha, un espejo convexo. Cuatro rayos paralelos se reflejan en la superficie abombada y se esparcen hacia fuera. Las líneas discontinuas que prolongan hacia atrás los rayos esparcidos se cruzan en un punto detrás del espejo, el foco."},
  'fr': {"title":"Comment des rayons parallèles se réfléchissent sur un miroir concave et sur un miroir convexe","concave":["miroir concave"],"convex":["miroir convexe"],"focus":"foyer","gather":["la lumière réfléchie","se concentre au foyer"],"spread":["rayons écartés, comme venus","du foyer derrière le miroir"],"desc":"à gauche, un miroir concave. Quatre rayons parallèles se réfléchissent sur la surface creuse, se rejoignent en un point devant le miroir, le foyer, puis continuent leur chemin. À droite, un miroir convexe. Quatre rayons parallèles se réfléchissent sur la surface bombée et s’écartent vers l’extérieur. Les lignes en pointillés qui prolongent ces rayons vers l’arrière se rejoignent en un point derrière le miroir, le foyer."},
  'it': {"title":"Come i raggi paralleli si riflettono su uno specchio concavo e su uno convesso","concave":["specchio concavo"],"convex":["specchio convesso"],"focus":"fuoco","gather":["la luce riflessa","si riunisce nel fuoco"],"spread":["si disperde come se uscisse","dal fuoco dietro lo specchio"],"desc":"a sinistra, uno specchio concavo. Quattro raggi paralleli si riflettono sulla superficie incavata, si incontrano in un punto davanti allo specchio, il fuoco, e proseguono. A destra, uno specchio convesso. Quattro raggi paralleli si riflettono sulla superficie bombata e si disperdono verso l’esterno. Le linee tratteggiate che prolungano all’indietro questi raggi si incontrano in un punto dietro lo specchio, il fuoco."},
  'pt-BR': {"title":"Como raios paralelos são refletidos em um espelho côncavo e em um convexo","concave":["espelho côncavo"],"convex":["espelho convexo"],"focus":"foco","gather":["a luz refletida","se reúne no foco"],"spread":["se espalha como se saísse","do foco atrás do espelho"],"desc":"à esquerda, um espelho côncavo. Quatro raios paralelos são refletidos na superfície funda, encontram-se num ponto na frente do espelho, o foco, e seguem adiante. À direita, um espelho convexo. Quatro raios paralelos são refletidos na superfície abaulada e se espalham para fora. As linhas tracejadas que prolongam esses raios para trás se encontram num ponto atrás do espelho, o foco."},
  'id': {"title":"Cara cermin cekung dan cermin cembung memantulkan cahaya sejajar","concave":["cermin cekung"],"convex":["cermin cembung"],"focus":"titik fokus","gather":["cahaya pantul bertemu","di titik fokus"],"spread":["cahaya menyebar seolah dari","titik fokus di balik cermin"],"desc":"Di sebelah kiri ada cermin cekung. Empat sinar sejajar dipantulkan oleh permukaan yang melengkung ke dalam, bertemu di satu titik di depan cermin, yaitu titik fokus, lalu terus merambat. Di sebelah kanan ada cermin cembung. Empat sinar sejajar dipantulkan oleh permukaan yang menggembung dan menyebar ke luar. Garis putus-putus yang memperpanjang sinar yang menyebar itu ke belakang cermin bertemu di satu titik di sana, yaitu titik fokus."},
  'de': {"title":"Wie Hohlspiegel und Wölbspiegel paralleles Licht reflektieren","concave":["Hohlspiegel"],"convex":["Wölbspiegel"],"focus":"Brennpunkt","gather":["reflektiertes Licht trifft","sich im Brennpunkt"],"spread":["Licht scheint vom Brennpunkt","hinter dem Spiegel zu kommen"],"desc":"Links ein Hohlspiegel. Vier parallele Strahlen werden an der nach innen gewölbten Fläche reflektiert, treffen sich in einem Punkt vor dem Spiegel, dem Brennpunkt, und laufen weiter. Rechts ein Wölbspiegel. Vier parallele Strahlen werden an der nach außen gewölbten Fläche reflektiert und laufen nach außen auseinander. Gestrichelte Linien, die die auseinanderlaufenden Strahlen hinter den Spiegel verlängern, treffen sich dort in einem Punkt, dem Brennpunkt."},
  'vi': {"title":"Gương cầu lõm và gương cầu lồi phản xạ ánh sáng song song như thế nào","concave":["gương cầu lõm"],"convex":["gương cầu lồi"],"focus":"tiêu điểm","gather":["ánh sáng phản xạ","gặp nhau ở tiêu điểm"],"spread":["ánh sáng tỏa ra như từ","tiêu điểm phía sau gương"],"desc":"Bên trái là gương cầu lõm. Bốn tia sáng song song phản xạ trên mặt lõm, gặp nhau tại một điểm phía trước gương, gọi là tiêu điểm, rồi đi tiếp. Bên phải là gương cầu lồi. Bốn tia sáng song song phản xạ trên mặt lồi và tỏa ra ngoài. Các đường nét đứt kéo dài ngược những tia tỏa ra về phía sau gương gặp nhau tại một điểm ở đó, chính là tiêu điểm."},
  'tr': {"title":"Çukur ve tümsek ayna paralel ışığı nasıl yansıtır","concave":["çukur ayna"],"convex":["tümsek ayna"],"focus":"odak noktası","gather":["yansıyan ışık","odak noktasında toplanır"],"spread":["ışık, aynanın arkasındaki","odaktan çıkar gibi dağılır"],"desc":"Solda bir çukur ayna var. Dört paralel ışın içe doğru kavisli yüzeyden yansır, aynanın önündeki bir noktada, odak noktasında buluşur ve yoluna devam eder. Sağda bir tümsek ayna var. Dört paralel ışın dışa doğru bombeli yüzeyden yansır ve dışarı doğru dağılır. Dağılan ışınları aynanın arkasına doğru uzatan kesik çizgiler orada bir noktada, odak noktasında buluşur."},
  'ru': {"title":"Как вогнутое и выпуклое зеркала отражают параллельный свет","concave":["вогнутое зеркало"],"convex":["выпуклое зеркало"],"focus":"фокус","gather":["отражённый свет","собирается в фокусе"],"spread":["свет расходится, как будто","из фокуса за зеркалом"],"desc":"слева вогнутое зеркало. Четыре параллельных луча отражаются от вогнутой поверхности, сходятся в одной точке перед зеркалом, в фокусе, и идут дальше. Справа выпуклое зеркало. Четыре параллельных луча отражаются от выпуклой поверхности и расходятся в стороны. Пунктирные линии, продолжающие расходящиеся лучи назад за зеркало, сходятся там в одной точке, в фокусе."},
};

function curvedMirrors(lang) {
  const t = CURVED[lang];
  const W = 640, H = 340, ay = 158, f = 110, hs = [-72, -36, 36, 72], hm = 88, RED = '#d7262b';
  const n = (v) => v.toFixed(1);
  const sag = (h) => (h * h) / (4 * f);
  /* 거울 면(s = -1이면 가장자리가 왼쪽으로 굽은 오목, 1이면 오른쪽으로 굽은 볼록)과 뒷면(오른쪽) 빗금. */
  const mirror = (xm, s) => {
    const X = (h) => xm + s * sag(h);
    const pts = Array.from({ length: 23 }, (_, k) => -hm + (k * hm * 2) / 22);
    return `<path d="M${pts.map((h) => `${n(X(h))} ${n(ay + h)}`).join(' L')}" fill="none" stroke="${INK}" stroke-width="4"/>` +
      pts.slice(1, -1).filter((_, k) => k % 2 === 0).map((h) => `<line x1="${n(X(h) + 2)}" y1="${n(ay + h)}" x2="${n(X(h) + 13)}" y2="${n(ay + h + 9)}" stroke="${INK}" stroke-width="1.5"/>`).join('');
  };
  const dot = (x) => `<circle cx="${x}" cy="${ay}" r="5.5" fill="${INK}"/>`;
  const axis = (a, b) => `<line x1="${a}" y1="${ay}" x2="${b}" y2="${ay}" stroke="${INK}" stroke-width="1" stroke-dasharray="2 5"/>`;
  const cm = 272, cf = cm - f, vm = 470, vf = vm + f;
  const concave = hs.map((h) => {
    const x = cm - sag(h), dx = cf - x, k = (cf - 62 - x) / dx;
    /* 화살촉이 초점에 몰리지 않게 거울~초점 구간에만 하나 둔다. */
    return [ray(24, ay + h, 130, ay + h, RED, 3.5) + ray(130, ay + h, n(x), ay + h, RED, 3.5, { arrow: false }), ray(n(x), ay + h, cf, ay, RED, 3.5) + ray(cf, ay, n(x + dx * k), n(ay + h - h * k), RED, 3.5, { arrow: false })];
  });
  const convex = hs.map((h) => {
    const x = vm + sag(h), dx = x - vf, L = Math.hypot(dx, h), r = 72 / L;
    return `<line x1="${n(x)}" y1="${ay + h}" x2="${vf}" y2="${ay}" stroke="${RED}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
      ray(344, ay + h, n(x), ay + h, RED, 3.5) + ray(n(x), ay + h, n(x + dx * r), n(ay + h + h * r), RED, 3.5);
  });
  const body = [
    `<line x1="320" y1="24" x2="320" y2="${H - 24}" stroke="${INK}" stroke-width="1" opacity="0.35"/>`,
    axis(24, cm), axis(344, vf + 24),
    ...concave.map((c) => c[0]), ...concave.map((c) => c[1]), ...convex,
    mirror(cm, -1), mirror(vm, 1), dot(cf), dot(vf),
    ...[cf, vf].map((x) => `<line x1="${x}" y1="${ay + 8}" x2="${x}" y2="${ay + 92}" stroke="${INK}" stroke-width="1.2"/>` + label(x, ay + 108, t.focus, { size: 17, weight: 700 })),
    label(160, 32, t.concave, { size: 18, weight: 700 }), label(480, 32, t.convex, { size: 18, weight: 700 }),
    label(160, 300, t.gather, { size: 16 }), label(480, 300, t.spread, { size: 16 }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 13. 일식과 월식 (2026-12-25)
// 태양과 가리는 천체의 공통접선(바깥 접선 = 본그림자, 안쪽 접선 = 반그림자)을 계산해 그린다. 크기와 거리는 실제 비율이 아니다.
// desc는 learn/eclipses.mjs 그림 alt와 같은 문장(alt 앞의 「그림: 」 말만 다르다).

const ECLIPSE = {
  ko: { title: '일식과 월식이 일어날 때 태양, 달, 지구의 자리', solar: '일식', lunar: '월식', sun: '태양', moon: '달', earth: '지구', umbra: '본그림자', penumbra: '반그림자', scale: '크기와 거리는 실제 비율이 아닙니다', desc: '위쪽은 일식입니다. 왼쪽부터 태양, 달, 지구가 한 줄로 있습니다. 달의 짙은 본그림자는 점점 좁아져 지구의 아주 작은 곳에 닿고, 옅은 반그림자는 그 둘레의 더 넓은 곳에 닿습니다. 아래쪽은 월식입니다. 왼쪽부터 태양, 지구, 달이 한 줄로 있습니다. 지구 뒤로 뻗은 넓은 본그림자 속에 붉게 보이는 달이 통째로 들어가 있습니다. 크기와 거리는 실제 비율이 아닙니다.' },
  en: { title: 'Where the Sun, Moon and Earth are in a solar and a lunar eclipse', solar: 'Solar eclipse', lunar: 'Lunar eclipse', sun: 'Sun', moon: 'Moon', earth: 'Earth', umbra: 'umbra', penumbra: 'penumbra', scale: 'Sizes and distances are not to scale', desc: 'at the top, a solar eclipse. From left to right, the Sun, the Moon and Earth are in a line. The Moon’s dark umbra narrows until it touches a very small part of Earth, and the paler penumbra falls on a wider area around it. At the bottom, a lunar eclipse. From left to right, the Sun, Earth and the Moon are in a line. The Moon, which looks red, is completely inside the wide umbra that stretches out behind Earth. Sizes and distances are not to scale.' },
  'ja': {"title":"日食と月食のときの太陽、月、地球の位置","solar":"日食","lunar":"月食","sun":"太陽","moon":"月","earth":"地球","umbra":"本影","penumbra":"半影","scale":"大きさと距離は実際の比率ではありません","desc":"上は日食です。左から太陽、月、地球が一列にならんでいます。月のこい本影はしだいに細くなって地球のごくせまい部分にとどき、うすい半影はそのまわりのもっと広い部分に落ちています。下は月食です。左から太陽、地球、月が一列にならんでいます。地球の後ろにのびる広い本影の中に、赤く見える月がすっぽり入っています。大きさと距離は実際の比率ではありません。"},
  'zh-Hans': {"title":"日食和月食时太阳、月球、地球的位置","solar":"日食","lunar":"月食","sun":"太阳","moon":"月球","earth":"地球","umbra":"本影","penumbra":"半影","scale":"大小和距离不是实际比例","desc":"上方是日食。从左到右，太阳、月球、地球排成一条直线。月球浓黑的本影越来越窄，落在地球上很小的一块地方；较淡的半影落在它周围更大的范围。下方是月食。从左到右，太阳、地球、月球排成一条直线。看起来发红的月球，整个处在地球背后宽大的本影里。大小和距离不是实际比例。"},
  'zh-Hant': {"title":"日食和月食時太陽、月球、地球的位置","solar":"日食","lunar":"月食","sun":"太陽","moon":"月球","earth":"地球","umbra":"本影","penumbra":"半影","scale":"大小和距離不是實際比例","desc":"上方是日食。從左到右，太陽、月球、地球排成一直線。月球濃黑的本影越來越窄，落在地球上很小的一塊地方；較淡的半影落在它周圍更大的範圍。下方是月食。從左到右，太陽、地球、月球排成一直線。看起來發紅的月球，整個位在地球背後寬大的本影裡。大小和距離不是實際比例。"},
  'th': {"title":"ตำแหน่งของดวงอาทิตย์ ดวงจันทร์ และโลกเมื่อเกิดสุริยุปราคาและจันทรุปราคา","solar":"สุริยุปราคา","lunar":"จันทรุปราคา","sun":"ดวงอาทิตย์","moon":"ดวงจันทร์","earth":"โลก","umbra":"เงามืด","penumbra":"เงามัว","scale":"ขนาดและระยะทางไม่เป็นไปตามสัดส่วนจริง","desc":"ด้านบนคือสุริยุปราคา จากซ้ายไปขวา ดวงอาทิตย์ ดวงจันทร์ และโลกเรียงกันเป็นแนวเดียว เงามืดของดวงจันทร์ค่อย ๆ แคบลงจนตกบนบริเวณเล็กมากของโลก ส่วนเงามัวที่จางกว่าตกบนบริเวณที่กว้างกว่ารอบ ๆ ด้านล่างคือจันทรุปราคา จากซ้ายไปขวา ดวงอาทิตย์ โลก และดวงจันทร์เรียงกันเป็นแนวเดียว ดวงจันทร์ที่ดูเป็นสีแดงเข้าไปอยู่ทั้งดวงในเงามืดกว้างที่ทอดออกไปด้านหลังโลก ขนาดและระยะทางไม่เป็นไปตามสัดส่วนจริง"},
  'es': {"title":"Dónde están el Sol, la Luna y la Tierra en un eclipse solar y en uno lunar","solar":"Eclipse solar","lunar":"Eclipse lunar","sun":"Sol","moon":"Luna","earth":"Tierra","umbra":"umbra","penumbra":"penumbra","scale":"Los tamaños y las distancias no están a escala","desc":"arriba, un eclipse solar. De izquierda a derecha, el Sol, la Luna y la Tierra están en línea. La umbra de la Luna, oscura, se va estrechando hasta tocar una parte muy pequeña de la Tierra, y la penumbra, más clara, cae sobre una zona más amplia a su alrededor. Abajo, un eclipse lunar. De izquierda a derecha, el Sol, la Tierra y la Luna están en línea. La Luna, que se ve roja, está por completo dentro de la ancha umbra que se extiende detrás de la Tierra. Los tamaños y las distancias no están a escala."},
  'fr': {"title":"Position du Soleil, de la Lune et de la Terre lors d’une éclipse de Soleil et d’une éclipse de Lune","solar":"Éclipse de Soleil","lunar":"Éclipse de Lune","sun":"Soleil","moon":"Lune","earth":"Terre","umbra":"cône d’ombre","penumbra":"pénombre","scale":"Les tailles et les distances ne sont pas à l’échelle","desc":"en haut, une éclipse de Soleil. De gauche à droite, le Soleil, la Lune et la Terre sont alignés. Le cône d’ombre de la Lune, foncé, se rétrécit jusqu’à toucher une toute petite partie de la Terre, et la pénombre, plus claire, tombe sur une zone plus large tout autour. En bas, une éclipse de Lune. De gauche à droite, le Soleil, la Terre et la Lune sont alignés. La Lune, qui paraît rouge, se trouve entièrement dans le large cône d’ombre qui s’étend derrière la Terre. Les tailles et les distances ne sont pas à l’échelle."},
  'it': {"title":"Dove si trovano il Sole, la Luna e la Terra in un’eclissi di Sole e in una di Luna","solar":"Eclissi di Sole","lunar":"Eclissi di Luna","sun":"Sole","moon":"Luna","earth":"Terra","umbra":"cono d’ombra","penumbra":"penombra","scale":"Le dimensioni e le distanze non sono in scala","desc":"in alto, un’eclissi di Sole. Da sinistra a destra, il Sole, la Luna e la Terra sono allineati. Il cono d’ombra della Luna, scuro, si restringe fino a toccare una parte piccolissima della Terra, e la penombra, più chiara, cade su una zona più ampia tutto intorno. In basso, un’eclissi di Luna. Da sinistra a destra, il Sole, la Terra e la Luna sono allineati. La Luna, che appare rossa, è completamente dentro l’ampio cono d’ombra che si estende dietro la Terra. Le dimensioni e le distanze non sono in scala."},
  'pt-BR': {"title":"Onde ficam o Sol, a Lua e a Terra em um eclipse solar e em um lunar","solar":"Eclipse solar","lunar":"Eclipse lunar","sun":"Sol","moon":"Lua","earth":"Terra","umbra":"umbra","penumbra":"penumbra","scale":"Os tamanhos e as distâncias não estão em escala","desc":"em cima, um eclipse solar. Da esquerda para a direita, o Sol, a Lua e a Terra estão alinhados. A umbra da Lua, escura, vai se estreitando até tocar uma parte muito pequena da Terra, e a penumbra, mais clara, cai sobre uma área maior em volta. Embaixo, um eclipse lunar. Da esquerda para a direita, o Sol, a Terra e a Lua estão alinhados. A Lua, que aparece vermelha, está totalmente dentro da umbra larga que se estende atrás da Terra. Os tamanhos e as distâncias não estão em escala."},
  'id': {"title":"Posisi Matahari, Bulan, dan Bumi saat gerhana matahari dan gerhana bulan","solar":"Gerhana matahari","lunar":"Gerhana bulan","sun":"Matahari","moon":"Bulan","earth":"Bumi","umbra":"umbra","penumbra":"penumbra","scale":"Ukuran dan jarak tidak sesuai skala sebenarnya","desc":"Di bagian atas ada gerhana matahari. Dari kiri ke kanan, Matahari, Bulan, dan Bumi berada dalam satu garis. Umbra Bulan yang gelap makin menyempit sampai menyentuh bagian Bumi yang sangat kecil, sedangkan penumbra yang lebih terang jatuh di daerah yang lebih luas di sekelilingnya. Di bagian bawah ada gerhana bulan. Dari kiri ke kanan, Matahari, Bumi, dan Bulan berada dalam satu garis. Bulan yang tampak merah berada sepenuhnya di dalam umbra lebar yang memanjang di belakang Bumi. Ukuran dan jarak tidak sesuai skala sebenarnya."},
  'de': {"title":"Wo Sonne, Mond und Erde bei einer Sonnenfinsternis und einer Mondfinsternis stehen","solar":"Sonnenfinsternis","lunar":"Mondfinsternis","sun":"Sonne","moon":"Mond","earth":"Erde","umbra":"Kernschatten","penumbra":"Halbschatten","scale":"Größen und Abstände sind nicht maßstabsgetreu","desc":"Oben eine Sonnenfinsternis. Von links nach rechts stehen Sonne, Mond und Erde in einer Linie. Der dunkle Kernschatten des Mondes wird immer schmaler, bis er eine sehr kleine Stelle der Erde trifft, und der hellere Halbschatten fällt auf ein größeres Gebiet ringsherum. Unten eine Mondfinsternis. Von links nach rechts stehen Sonne, Erde und Mond in einer Linie. Der rötlich aussehende Mond liegt vollständig in dem breiten Kernschatten, der sich hinter der Erde erstreckt. Größen und Abstände sind nicht maßstabsgetreu."},
  'vi': {"title":"Vị trí của Mặt Trời, Mặt Trăng và Trái Đất khi có nhật thực và nguyệt thực","solar":"Nhật thực","lunar":"Nguyệt thực","sun":"Mặt Trời","moon":"Mặt Trăng","earth":"Trái Đất","umbra":"vùng tối","penumbra":"vùng nửa tối","scale":"Kích thước và khoảng cách không đúng tỉ lệ thật","desc":"Phía trên là nhật thực. Từ trái sang phải, Mặt Trời, Mặt Trăng và Trái Đất nằm trên một đường thẳng. Vùng tối của Mặt Trăng hẹp dần cho đến khi chạm vào một phần rất nhỏ của Trái Đất, còn vùng nửa tối nhạt hơn phủ lên một khu vực rộng hơn xung quanh. Phía dưới là nguyệt thực. Từ trái sang phải, Mặt Trời, Trái Đất và Mặt Trăng nằm trên một đường thẳng. Mặt Trăng trông có màu đỏ và nằm trọn trong vùng tối rộng kéo dài phía sau Trái Đất. Kích thước và khoảng cách không đúng tỉ lệ thật."},
  'tr': {"title":"Güneş ve Ay tutulmasında Güneş, Ay ve Dünya’nın konumları","solar":"Güneş tutulması","lunar":"Ay tutulması","sun":"Güneş","moon":"Ay","earth":"Dünya","umbra":"tam gölge","penumbra":"yarı gölge","scale":"Büyüklükler ve uzaklıklar gerçek ölçekte değildir","desc":"Üstte bir Güneş tutulması var. Soldan sağa Güneş, Ay ve Dünya bir çizgi üzerinde duruyor. Ay’ın koyu tam gölgesi gitgide daralıp Dünya’nın çok küçük bir yerine değiyor, daha açık renkli yarı gölge ise onun çevresinde daha geniş bir alana düşüyor. Altta bir Ay tutulması var. Soldan sağa Güneş, Dünya ve Ay bir çizgi üzerinde duruyor. Kırmızı görünen Ay, Dünya’nın arkasına uzanan geniş tam gölgenin tümüyle içinde. Büyüklükler ve uzaklıklar gerçek ölçekte değildir."},
  'ru': {"title":"Где находятся Солнце, Луна и Земля во время солнечного и лунного затмения","solar":"Солнечное затмение","lunar":"Лунное затмение","sun":"Солнце","moon":"Луна","earth":"Земля","umbra":"полная тень","penumbra":"полутень","scale":"Размеры и расстояния показаны не в масштабе","desc":"вверху солнечное затмение. Слева направо на одной линии находятся Солнце, Луна и Земля. Тёмная полная тень Луны сужается и касается очень маленького участка Земли, а более светлая полутень падает на более широкую область вокруг него. Внизу лунное затмение. Слева направо на одной линии находятся Солнце, Земля и Луна. Луна, которая выглядит красной, целиком находится в широкой полной тени, протянувшейся за Землёй. Размеры и расстояния показаны не в масштабе."},
};

function eclipses(lang) {
  const t = ECLIPSE[lang];
  const W = 640, H = 430, sx = 56, R = 30, n = (v) => v.toFixed(1);
  const PEN = '#cfc8b8', UMB = '#55534e', SUN = '#f2b705', SEA = '#7fa8cf', NIGHT = '#34506e', RED = '#b5532b';
  /* 반지름 r인 천체가 x에 있을 때 x축에서 X만큼 간 곳의 그림자 반너비. 접선은 두 원의 공통접선이다. */
  const shadow = (x, r, y, x2) => {
    const D = x - sx, so = (R - r) / D, si = (R + r) / D;
    const po = r / Math.cos(Math.asin(so)), pi = r / Math.cos(Math.asin(si));
    const to = Math.tan(Math.asin(so)), ti = Math.tan(Math.asin(si));
    const u = Math.max(0, po - (x2 - x) * to), p = pi + (x2 - x) * ti;
    const ux = x + r * so, uy = r * Math.sqrt(1 - so * so), px = x - r * si, py = r * Math.sqrt(1 - si * si);
    const poly = (ax, ay, h, c) => `<path d="M${n(ax)} ${n(y - ay)} L${x2} ${n(y - h)} L${x2} ${n(y + h)} L${n(ax)} ${n(y + ay)} Z" fill="${c}"/>`;
    const edge = (h, ax, ay, dash) => [-1, 1].map((k) => `<line x1="${n(ax)}" y1="${n(y + k * ay)}" x2="${x2}" y2="${n(y + k * h)}" stroke="${INK}" stroke-width="1"${dash}/>`).join('');
    /* 태양 가장자리에서 천체까지의 접선. 바깥 접선은 같은 쪽, 안쪽 접선은 반대쪽 가장자리에서 온다. */
    const sun = [-1, 1].map((k) => `<line x1="${n(sx + R * so)}" y1="${n(y + k * R * Math.sqrt(1 - so * so))}" x2="${n(ux)}" y2="${n(y + k * uy)}" stroke="${INK}" stroke-width="1"/>` +
      `<line x1="${n(sx + R * si)}" y1="${n(y - k * R * Math.sqrt(1 - si * si))}" x2="${n(px)}" y2="${n(y + k * py)}" stroke="${INK}" stroke-width="1" stroke-dasharray="5 4"/>`).join('');
    return poly(px, py, p, PEN) + poly(ux, uy, u, UMB) + edge(p, px, py, ' stroke-dasharray="5 4"') + edge(u, ux, uy, '') + sun;
  };
  const ball = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
  /* 태양 쪽(왼쪽) 반은 낮, 오른쪽 반은 밤. */
  const earth = (x, y) => ball(x, y, 26, SEA) + `<path d="M${x} ${y - 26} A26 26 0 0 1 ${x} ${y + 26} Z" fill="${NIGHT}"/>`;
  const y1 = 108, y2 = 280, em = 511, mm = 386, ee = 330, ml = 480;
  const name = (x, y, s) => label(x, y, s, { size: 16 });
  const key = (x, c, s) => `<rect x="${x}" y="370" width="22" height="16" fill="${c}" stroke="${INK}" stroke-width="1"/>` + label(x + 30, 384, s, { size: 16, anchor: 'start' });
  const body = [
    label(24, 32, t.solar, { size: 19, weight: 700, anchor: 'start' }),
    shadow(mm, 9, y1, em), ball(sx, y1, R, SUN), ball(mm, y1, 9, '#8d8a83'), earth(em, y1),
    name(sx, y1 + 52, t.sun), name(mm, y1 + 52, t.moon), name(em, y1 + 52, t.earth),
    `<line x1="24" y1="184" x2="${W - 24}" y2="184" stroke="${INK}" stroke-width="1" opacity="0.35"/>`,
    label(24, 210, t.lunar, { size: 19, weight: 700, anchor: 'start' }),
    shadow(ee, 26, y2, 612), ball(sx, y2, R, SUN), earth(ee, y2), ball(ml, y2, 9, RED),
    name(sx, y2 + 54, t.sun), name(ee, y2 + 54, t.earth), name(ml, y2 + 46, t.moon),
    `<line x1="${ml}" y1="${y2 + 12}" x2="${ml}" y2="${y2 + 27}" stroke="${BG}" stroke-width="1.5"/>`,
    key(24, UMB, t.umbra), key(330, PEN, t.penumbra),
    label(24, 414, t.scale, { size: 15, anchor: 'start' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 14. 빛의 속도 (2026-12-29)
// 빛이 지구까지 오는 데 걸리는 시간 세 줄. 거리와 시간은 learn/speed-of-light.mjs 머리 주석의 계산. 크기와 거리는 실제 비율이 아니다.
// desc는 learn/speed-of-light.mjs 그림 alt와 같은 문장(alt 앞의 「그림: 」 말만 다르다).

const LIGHTSPEED = {
  ko: { title: '달, 태양, 가장 가까운 별의 빛이 지구까지 오는 시간', earth: '지구', moon: '달', sun: '태양', star: ['프록시마', '켄타우리'], times: ['약 1.3초', '약 8분 20초', '약 4.2년'], dists: ['약 38만 km', '약 1억 5000만 km', '약 40조 km'], scale: '크기와 거리는 실제 비율이 아닙니다', desc: '빛이 지구까지 오는 데 걸리는 시간을 세 줄로 견줍니다. 첫째 줄은 달에서 지구까지 약 38만 km, 1.3초쯤입니다. 둘째 줄은 태양에서 지구까지 약 1억 5000만 km, 8분 20초쯤입니다. 셋째 줄은 태양 다음으로 가까운 별 프록시마 켄타우리에서 지구까지 약 40조 km, 4.2년쯤입니다. 크기와 거리는 실제 비율이 아닙니다.' },
  en: { title: 'How long light from the Moon, the Sun and the nearest star takes to reach Earth', earth: 'Earth', moon: 'Moon', sun: 'Sun', star: ['Proxima', 'Centauri'], times: ['about 1.3 seconds', 'about 8 min 20 s', 'about 4.2 years'], dists: ['about 380,000 km', 'about 150 million km', 'about 40 trillion km'], scale: 'Sizes and distances are not to scale', desc: 'three rows compare how long light takes to reach Earth. In the first row, from the Moon to Earth, about 380,000 km, it takes about 1.3 seconds. In the second row, from the Sun to Earth, about 150 million km, it takes about 8 minutes 20 seconds. In the third row, from Proxima Centauri, the nearest star after the Sun, to Earth, about 40 trillion km, it takes about 4.2 years. Sizes and distances are not to scale.' },
  'ja': {"title":"月、太陽、いちばん近い恒星の光が地球にとどくまでの時間","earth":"地球","moon":"月","sun":"太陽","star":["プロキシマ・","ケンタウリ"],"times":["約1.3秒","約8分20秒","約4.2年"],"dists":["約38万km","約1億5000万km","約40兆km"],"scale":"大きさと距離は実際の比率どおりではありません","desc":"光が地球にとどくまでの時間を3段でくらべます。1段目は月から地球まで約38万kmで、約1.3秒です。2段目は太陽から地球まで約1億5000万kmで、約8分20秒です。3段目は、太陽の次に近い恒星プロキシマ・ケンタウリから地球まで約40兆kmで、約4.2年です。大きさと距離は実際の比率どおりではありません。"},
  'zh-Hans': {"title":"月球、太阳和最近的恒星发出的光到达地球所需的时间","earth":"地球","moon":"月球","sun":"太阳","star":["半人马座","比邻星"],"times":["约 1.3 秒","约 8 分 20 秒","约 4.2 年"],"dists":["约 38 万 km","约 1.5 亿 km","约 40 万亿 km"],"scale":"大小和距离没有按实际比例画","desc":"用三行比较光到达地球需要的时间。第一行从月球到地球，约 38 万 km，约需 1.3 秒。第二行从太阳到地球，约 1.5 亿 km，约需 8 分 20 秒。第三行从除太阳外离我们最近的恒星比邻星到地球，约 40 万亿 km，约需 4.2 年。大小和距离没有按实际比例画。"},
  'zh-Hant': {"title":"月球、太陽和最近的恆星發出的光到達地球所需的時間","earth":"地球","moon":"月球","sun":"太陽","star":["半人馬座","比鄰星"],"times":["約 1.3 秒","約 8 分 20 秒","約 4.2 年"],"dists":["約 38 萬 km","約 1.5 億 km","約 40 兆 km"],"scale":"大小和距離沒有按實際比例畫","desc":"用三列比較光到達地球需要的時間。第一列從月球到地球，約 38 萬 km，約需 1.3 秒。第二列從太陽到地球，約 1.5 億 km，約需 8 分 20 秒。第三列從除了太陽以外離我們最近的恆星比鄰星到地球，約 40 兆 km，約需 4.2 年。大小和距離沒有按實際比例畫。"},
  'th': {"title":"เวลาที่แสงจากดวงจันทร์ ดวงอาทิตย์ และดาวฤกษ์ที่ใกล้ที่สุดใช้เดินทางมาถึงโลก","earth":"โลก","moon":"ดวงจันทร์","sun":"ดวงอาทิตย์","star":["พร็อกซิมา","เซนทอรี"],"times":["ประมาณ 1.3 วินาที","ราว 8 นาที 20 วินาที","ประมาณ 4.2 ปี"],"dists":["ประมาณ 380,000 km","ประมาณ 150 ล้าน km","ประมาณ 40 ล้านล้าน km"],"scale":"ขนาดและระยะทางไม่เป็นไปตามสัดส่วนจริง","desc":"สามแถวเปรียบเทียบเวลาที่แสงใช้เดินทางมาถึงโลก แถวแรก จากดวงจันทร์ถึงโลก ระยะทางประมาณ 380,000 km ใช้เวลาประมาณ 1.3 วินาที แถวที่สอง จากดวงอาทิตย์ถึงโลก ระยะทางประมาณ 150 ล้าน km ใช้เวลาประมาณ 8 นาที 20 วินาที แถวที่สาม จากพร็อกซิมาเซนทอรี ดาวฤกษ์ที่ใกล้ที่สุดรองจากดวงอาทิตย์ ถึงโลก ระยะทางประมาณ 40 ล้านล้าน km ใช้เวลาประมาณ 4.2 ปี ขนาดและระยะทางไม่เป็นไปตามสัดส่วนจริง"},
  'es': {"title":"Cuánto tarda en llegar a la Tierra la luz de la Luna, del Sol y de la estrella más cercana","earth":"Tierra","moon":"Luna","sun":"Sol","star":["Próxima","Centauri"],"times":["unos 1,3 segundos","unos 8 min 20 s","unos 4,2 años"],"dists":["unos 380 000 km","unos 150 millones de km","unos 40 billones de km"],"scale":"Los tamaños y las distancias no están a escala","desc":"tres filas comparan cuánto tarda la luz en llegar a la Tierra. En la primera fila, de la Luna a la Tierra, unos 380 000 km, tarda alrededor de 1,3 segundos. En la segunda fila, del Sol a la Tierra, unos 150 millones de km, tarda unos 8 minutos y 20 segundos. En la tercera fila, desde Próxima Centauri, la estrella más cercana después del Sol, hasta la Tierra, unos 40 billones de km, tarda unos 4,2 años. Los tamaños y las distancias no están a escala."},
  'fr': {"title":"Le temps que met la lumière de la Lune, du Soleil et de l’étoile la plus proche pour atteindre la Terre","earth":"Terre","moon":"Lune","sun":"Soleil","star":["Proxima","Centauri"],"times":["≈ 1,3 seconde","≈ 8 min 20 s","≈ 4,2 ans"],"dists":["≈ 380 000 km","≈ 150 millions de km","≈ 40 000 milliards de km"],"scale":"Les tailles et les distances ne sont pas à l’échelle","desc":"trois lignes comparent le temps que met la lumière pour atteindre la Terre. Sur la première ligne, de la Lune à la Terre, environ 380 000 km, elle met environ 1,3 seconde. Sur la deuxième ligne, du Soleil à la Terre, environ 150 millions de km, elle met environ 8 minutes et 20 secondes. Sur la troisième ligne, de Proxima Centauri, l’étoile la plus proche après le Soleil, à la Terre, environ 40 000 milliards de km, elle met environ 4,2 ans. Les tailles et les distances ne sont pas à l’échelle."},
  'it': {"title":"Quanto impiega la luce della Luna, del Sole e della stella più vicina a raggiungere la Terra","earth":"Terra","moon":"Luna","sun":"Sole","star":["Proxima","Centauri"],"times":["≈ 1,3 secondi","≈ 8 min 20 s","≈ 4,2 anni"],"dists":["≈ 380.000 km","≈ 150 milioni di km","≈ 40.000 miliardi di km"],"scale":"Le dimensioni e le distanze non sono in scala","desc":"tre righe confrontano quanto tempo impiega la luce a raggiungere la Terra. Nella prima riga, dalla Luna alla Terra, circa 380.000 km, impiega circa 1,3 secondi. Nella seconda riga, dal Sole alla Terra, circa 150 milioni di km, impiega circa 8 minuti e 20 secondi. Nella terza riga, da Proxima Centauri, la stella più vicina dopo il Sole, alla Terra, circa 40.000 miliardi di km, impiega circa 4,2 anni. Le dimensioni e le distanze non sono in scala."},
  'pt-BR': {"title":"Quanto tempo a luz da Lua, do Sol e da estrela mais próxima leva para chegar à Terra","earth":"Terra","moon":"Lua","sun":"Sol","star":["Proxima","Centauri"],"times":["cerca de 1,3 segundo","cerca de 8 min 20 s","cerca de 4,2 anos"],"dists":["cerca de 380.000 km","cerca de 150 milhões de km","cerca de 40 trilhões de km"],"scale":"Os tamanhos e as distâncias não estão em escala","desc":"três linhas comparam quanto tempo a luz leva para chegar à Terra. Na primeira linha, da Lua à Terra, cerca de 380.000 km, ela leva cerca de 1,3 segundo. Na segunda linha, do Sol à Terra, cerca de 150 milhões de km, ela leva cerca de 8 minutos e 20 segundos. Na terceira linha, de Proxima Centauri, a estrela mais próxima depois do Sol, à Terra, cerca de 40 trilhões de km, ela leva cerca de 4,2 anos. Os tamanhos e as distâncias não estão em escala."},
  'id': {"title":"Berapa lama cahaya dari Bulan, Matahari, dan bintang terdekat sampai ke Bumi","earth":"Bumi","moon":"Bulan","sun":"Matahari","star":["Proxima","Centauri"],"times":["sekitar 1,3 detik","sekitar 8 mnt 20 dtk","sekitar 4,2 tahun"],"dists":["sekitar 380.000 km","sekitar 150 juta km","sekitar 40 triliun km"],"scale":"Ukuran dan jarak tidak sesuai skala sebenarnya","desc":"Tiga baris membandingkan berapa lama cahaya sampai ke Bumi. Pada baris pertama, dari Bulan ke Bumi, sekitar 380.000 km, cahaya memerlukan sekitar 1,3 detik. Pada baris kedua, dari Matahari ke Bumi, sekitar 150 juta km, cahaya memerlukan sekitar 8 menit 20 detik. Pada baris ketiga, dari Proxima Centauri, bintang terdekat setelah Matahari, ke Bumi, sekitar 40 triliun km, cahaya memerlukan sekitar 4,2 tahun. Ukuran dan jarak tidak sesuai skala sebenarnya."},
  'de': {"title":"Wie lange das Licht vom Mond, von der Sonne und vom nächsten Stern bis zur Erde braucht","earth":"Erde","moon":"Mond","sun":"Sonne","star":["Proxima","Centauri"],"times":["etwa 1,3 Sekunden","etwa 8 min 20 s","etwa 4,2 Jahre"],"dists":["etwa 380.000 km","etwa 150 Millionen km","etwa 40 Billionen km"],"scale":"Größen und Abstände sind nicht maßstabsgetreu","desc":"Drei Zeilen vergleichen, wie lange Licht bis zur Erde braucht. In der ersten Zeile, vom Mond zur Erde, etwa 380.000 km, braucht es etwa 1,3 Sekunden. In der zweiten Zeile, von der Sonne zur Erde, etwa 150 Millionen km, braucht es etwa 8 Minuten 20 Sekunden. In der dritten Zeile, von Proxima Centauri, dem nächsten Stern nach der Sonne, zur Erde, etwa 40 Billionen km, braucht es etwa 4,2 Jahre. Größen und Abstände sind nicht maßstabsgetreu."},
  'vi': {"title":"Ánh sáng từ Mặt Trăng, Mặt Trời và ngôi sao gần nhất mất bao lâu để tới Trái Đất","earth":"Trái Đất","moon":"Mặt Trăng","sun":"Mặt Trời","star":["Proxima","Centauri"],"times":["khoảng 1,3 giây","khoảng 8 phút 20 giây","khoảng 4,2 năm"],"dists":["khoảng 380.000 km","khoảng 150 triệu km","khoảng 40 nghìn tỉ km"],"scale":"Kích thước và khoảng cách không đúng tỉ lệ thật","desc":"Ba hàng so sánh thời gian ánh sáng đi tới Trái Đất. Ở hàng thứ nhất, từ Mặt Trăng đến Trái Đất, khoảng 380.000 km, ánh sáng mất khoảng 1,3 giây. Ở hàng thứ hai, từ Mặt Trời đến Trái Đất, khoảng 150 triệu km, ánh sáng mất khoảng 8 phút 20 giây. Ở hàng thứ ba, từ Proxima Centauri, ngôi sao gần nhất sau Mặt Trời, đến Trái Đất, khoảng 40 nghìn tỉ km, ánh sáng mất khoảng 4,2 năm. Kích thước và khoảng cách không đúng tỉ lệ thật."},
  'tr': {"title":"Ay’ın, Güneş’in ve en yakın yıldızın ışığı Dünya’ya ne kadar sürede ulaşır","earth":"Dünya","moon":"Ay","sun":"Güneş","star":["Proxima","Centauri"],"times":["yaklaşık 1,3 saniye","yaklaşık 8 dk 20 sn","yaklaşık 4,2 yıl"],"dists":["yaklaşık 380.000 km","yaklaşık 150 milyon km","yaklaşık 40 trilyon km"],"scale":"Büyüklükler ve uzaklıklar gerçek ölçekte değildir","desc":"Üç satır, ışığın Dünya’ya ne kadar sürede ulaştığını karşılaştırıyor. Birinci satırda, Ay’dan Dünya’ya yaklaşık 380.000 km’lik yol yaklaşık 1,3 saniye sürüyor. İkinci satırda, Güneş’ten Dünya’ya yaklaşık 150 milyon km’lik yol yaklaşık 8 dakika 20 saniye sürüyor. Üçüncü satırda, Güneş’ten sonraki en yakın yıldız olan Proxima Centauri’den Dünya’ya yaklaşık 40 trilyon km’lik yol yaklaşık 4,2 yıl sürüyor. Büyüklükler ve uzaklıklar gerçek ölçekte değildir."},
  'ru': {"title":"Сколько времени идёт до Земли свет от Луны, Солнца и ближайшей звезды","earth":"Земля","moon":"Луна","sun":"Солнце","star":["Проксима","Центавра"],"times":["около 1,3 секунды","около 8 мин 20 с","около 4,2 года"],"dists":["около 380 000 км","около 150 млн км","около 40 трлн км"],"scale":"Размеры и расстояния показаны не в масштабе","desc":"три строки сравнивают, сколько времени свет идёт до Земли. В первой строке, от Луны до Земли, около 380 000 км, свет идёт около 1,3 секунды. Во второй строке, от Солнца до Земли, около 150 млн км, свет идёт около 8 минут 20 секунд. В третьей строке, от Проксимы Центавра, ближайшей после Солнца звезды, до Земли, около 40 трлн км, свет идёт около 4,2 года. Размеры и расстояния показаны не в масштабе."},
};

function lightSpeed(lang) {
  const t = LIGHTSPEED[lang];
  const W = 640, H = 400, ex = 560, sx = 70, SUN = '#f2b705', RED = '#d7262b', SEA = '#7fa8cf', NIGHT = '#34506e';
  const ball = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
  /* 빛은 왼쪽에서 오므로 지구의 왼쪽 반이 낮이다. */
  const earth = (y) => ball(ex, y, 22, SEA) + `<path d="M${ex} ${y - 22} A22 22 0 0 1 ${ex} ${y + 22} Z" fill="${NIGHT}"/>` + label(ex, y + 42, t.earth, { size: 16 });
  const rows = [
    { y: 62, r: 10, fill: '#8d8a83', name: t.moon },
    { y: 178, r: 30, fill: SUN, name: t.sun },
    { y: 290, r: 12, fill: RED, name: t.star },
  ];
  const body = [
    ...rows.map((o, i) => [
      i ? `<line x1="24" y1="${o.y - 50}" x2="${W - 24}" y2="${o.y - 50}" stroke="${INK}" stroke-width="1" opacity="0.35"/>` : '',
      ray(sx + o.r + 8, o.y, ex - 30, o.y, INK, 3),
      ball(sx, o.y, o.r, o.fill), label(sx, o.y + o.r + 20, o.name, { size: 16 }), earth(o.y),
      label(315, o.y - 14, t.times[i], { size: 21, weight: 700 }), label(315, o.y + 28, t.dists[i], { size: 16 }),
    ].join('')),
    label(24, 384, t.scale, { size: 15, anchor: 'start' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

// ---------------------------------------------------------------- 15. 파동의 겹침, 16. 비누막 (interference)
const INTERFERE = {
  'ko': {"title":"두 파동이 겹쳐 커지거나 사라지는 모습","same":"마루와 마루가 만날 때","opp":"마루와 골이 만날 때","sumSame":"겹치면 더 커진다: 밝은 빛","sumOpp":"겹치면 사라진다: 어두움","desc":"왼쪽에서는 마루와 골의 자리가 같은 두 파동이 겹쳐 높이가 두 배인 파동이 되고 빛이 밝아진다. 오른쪽에서는 한 파동의 마루와 다른 파동의 골이 만나 높이가 0인 평평한 선이 되고 어두워진다."},
  'en': {"title":"Two waves overlap and grow or cancel","same":"Crest meets crest","opp":"Crest meets trough","sumSame":"Together: taller, bright light","sumOpp":"Together: flat, darkness","desc":"On the left, two waves whose crests and troughs line up overlap to make a wave twice as tall, and the light is bright. On the right, the crests of one wave meet the troughs of the other and make a flat line of zero height, which is darkness."},
  'ja': {"title":"2つの波が重なって、強め合ったり打ち消し合ったりするようす","same":"山と山が重なるとき","opp":"山と谷が重なるとき","sumSame":"重なると高くなる：明るい","sumOpp":"重なると平らになる：暗い","desc":"左側では、山と谷の位置がそろった2つの波が重なり、高さが2倍の波になって、光が明るくなります。右側では、一方の波の山ともう一方の波の谷が重なり、高さが0の平らな線になって、暗くなります。"},
  'zh-Hans': {"title":"两列波叠加后增强或抵消","same":"波峰遇到波峰","opp":"波峰遇到波谷","sumSame":"叠加后更高：明亮","sumOpp":"叠加后变平：黑暗","desc":"左边，两列波的波峰和波谷位置一致，叠加成高度为两倍的波，光变亮。右边，一列波的波峰遇到另一列波的波谷，叠加成高度为零的平线，也就是黑暗。"},
  'zh-Hant': {"title":"兩個波重疊後增強或抵消","same":"波峰遇到波峰","opp":"波峰遇到波谷","sumSame":"重疊後更高：明亮","sumOpp":"重疊後變平：黑暗","desc":"左邊，兩個波的波峰和波谷位置一致，重疊成高度為兩倍的波，光變亮。右邊，一個波的波峰遇到另一個波的波谷，重疊成高度為零的平線，也就是黑暗。"},
  'th': {"title":"คลื่นสองขบวนซ้อนกันแล้วเสริมกันหรือหักล้างกัน","same":"สันคลื่นพบสันคลื่น","opp":"สันคลื่นพบท้องคลื่น","sumSame":"รวมกันแล้วสูงขึ้น: สว่าง","sumOpp":"รวมกันแล้วราบเรียบ: มืด","desc":"ด้านซ้าย คลื่นสองขบวนที่มีสันคลื่นและท้องคลื่นตรงกันซ้อนกันเป็นคลื่นที่สูงเป็นสองเท่า แสงจึงสว่าง ด้านขวา สันคลื่นของขบวนหนึ่งพบกับท้องคลื่นของอีกขบวนหนึ่ง รวมกันเป็นเส้นราบที่มีความสูงเป็นศูนย์ ซึ่งก็คือความมืด"},
  'es': {"title":"Dos ondas se superponen y crecen o se anulan","same":"Cresta con cresta","opp":"Cresta con valle","sumSame":"Suma: más alta, luz brillante","sumOpp":"Suma: línea plana, oscuridad","desc":"A la izquierda, dos ondas cuyas crestas y valles coinciden se superponen y forman una onda el doble de alta, y la luz es brillante. A la derecha, las crestas de una onda se encuentran con los valles de la otra y forman una línea plana de altura cero, que es oscuridad."},
  'fr': {"title":"Deux ondes se superposent et grandissent ou s’annulent","same":"Crête sur crête","opp":"Crête sur creux","sumSame":"Somme plus haute : lumière vive","sumOpp":"Somme nulle : obscurité","desc":"À gauche, deux ondes dont les crêtes et les creux coïncident se superposent et forment une onde deux fois plus haute : la lumière est vive. À droite, les crêtes d’une onde rencontrent les creux de l’autre et forment une ligne plate de hauteur nulle : c’est l’obscurité."},
  'it': {"title":"Due onde si sovrappongono e crescono o si annullano","same":"Cresta con cresta","opp":"Cresta con ventre","sumSame":"Somma: più alta, luce intensa","sumOpp":"Somma: linea piatta, buio","desc":"A sinistra, due onde con le creste e i ventri allineati si sovrappongono e formano un’onda alta il doppio, e la luce è intensa. A destra, le creste di un’onda incontrano i ventri dell’altra e formano una linea piatta di altezza zero, cioè il buio."},
  'pt-BR': {"title":"Duas ondas se sobrepõem e crescem ou se anulam","same":"Crista com crista","opp":"Crista com vale","sumSame":"Soma: mais alta, luz forte","sumOpp":"Soma: linha plana, escuridão","desc":"À esquerda, duas ondas com as cristas e os vales alinhados se sobrepõem e formam uma onda com o dobro da altura, e a luz é forte. À direita, as cristas de uma onda encontram os vales da outra e formam uma linha plana de altura zero, que é escuridão."},
  'id': {"title":"Dua gelombang bertumpuk, lalu membesar atau saling menghapus","same":"Puncak bertemu puncak","opp":"Puncak bertemu lembah","sumSame":"Hasil: lebih tinggi, terang","sumOpp":"Hasil: datar, gelap","desc":"Di sebelah kiri, dua gelombang yang puncak dan lembahnya sejajar bertumpuk menjadi gelombang yang dua kali lebih tinggi, dan cahayanya terang. Di sebelah kanan, puncak gelombang yang satu bertemu lembah gelombang yang lain dan menghasilkan garis datar dengan ketinggian nol, yaitu gelap."},
  'de': {"title":"Zwei Wellen überlagern sich und verstärken sich oder löschen sich aus","same":"Berg trifft auf Berg","opp":"Berg trifft auf Tal","sumSame":"Zusammen: höher, helles Licht","sumOpp":"Zusammen: flach, dunkel","desc":"Links überlagern sich zwei Wellen, deren Berge und Täler an denselben Stellen liegen, zu einer doppelt so hohen Welle, und das Licht ist hell. Rechts treffen die Berge der einen Welle auf die Täler der anderen und ergeben eine flache Linie mit der Höhe null, also Dunkelheit."},
  'vi': {"title":"Hai sóng chồng lên nhau rồi mạnh lên hoặc triệt tiêu","same":"Đỉnh sóng gặp đỉnh sóng","opp":"Đỉnh sóng gặp hõm sóng","sumSame":"Chồng lên: cao hơn, sáng","sumOpp":"Chồng lên: phẳng, tối","desc":"Bên trái, hai sóng có đỉnh và hõm trùng vị trí chồng lên nhau thành một sóng cao gấp đôi, và ánh sáng mạnh lên. Bên phải, đỉnh của sóng này gặp hõm của sóng kia, tạo thành một đường phẳng có độ cao bằng không, tức là bóng tối."},
  'tr': {"title":"İki dalga üst üste binince büyür ya da birbirini yok eder","same":"Tepe tepeyle buluşur","opp":"Tepe çukurla buluşur","sumSame":"Birlikte: daha yüksek, parlak","sumOpp":"Birlikte: düz çizgi, karanlık","desc":"Solda, tepeleri ve çukurları aynı hizada olan iki dalga üst üste binerek iki kat yüksek bir dalga oluşturuyor ve ışık parlak görünüyor. Sağda, bir dalganın tepeleri ötekinin çukurlarıyla buluşuyor ve yüksekliği sıfır olan düz bir çizgi, yani karanlık oluşuyor."},
  'ru': {"title":"Две волны накладываются и усиливают или гасят друг друга","same":"Гребень и гребень","opp":"Гребень и впадина","sumSame":"Вместе: выше, яркий свет","sumOpp":"Вместе: ровная линия, темнота","desc":"Слева накладываются две волны, у которых гребни и впадины совпадают, и получается волна вдвое большей высоты, а свет становится ярким. Справа гребни одной волны встречаются со впадинами другой, и получается ровная линия нулевой высоты, то есть темнота."},
};

function waveInterference(lang) {
  const t = INTERFERE[lang];
  const W = 640, H = 400, L = 250, WL = 100, A = 24;
  const wave = (x0, y, amp, phase, color, width) => {
    const pts = [];
    for (let i = 0; i <= L; i += 5) pts.push(`${x0 + i},${(y - amp * Math.sin(2 * Math.PI * i / WL + phase)).toFixed(1)}`);
    return `<line x1="${x0}" y1="${y}" x2="${x0 + L}" y2="${y}" stroke="${INK}" stroke-width="1" stroke-dasharray="4 4" opacity="0.4"/>`
      + `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  };
  const col = (x0, head, phase, amp, sum) => [
    label(x0 + L / 2, 34, head, { size: 18, weight: 700 }),
    wave(x0, 86, A, 0, '#d7262b', 4), label(x0 - 16, 142, '+', { size: 24, weight: 700 }), wave(x0, 164, A, phase, '#d7262b', 4),
    label(x0 - 16, 292, '=', { size: 24, weight: 700 }), wave(x0, 285, amp, 0, amp ? '#d7262b' : INK, 6),
    label(x0 + L / 2, 372, sum, { size: 17 }),
  ].join('');
  const body = [
    col(46, t.same, 0, 2 * A, t.sumSame), col(364, t.opp, Math.PI, 0, t.sumOpp),
    `<line x1="322" y1="20" x2="322" y2="${H - 20}" stroke="${INK}" stroke-width="1" opacity="0.35"/>`,
    `<line x1="46" y1="214" x2="296" y2="214" stroke="${INK}" stroke-width="1.5"/><line x1="364" y1="214" x2="614" y2="214" stroke="${INK}" stroke-width="1.5"/>`,
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

const SOAPFILM = {
  'ko': {"title":"비누막의 두 면에서 반사된 빛과 색 띠","side":"옆에서 본 비누막","front":"막을 마주 본 색","thin":"얇음","thick":"두꺼움","inn":"들어온 빛","r1":"앞면에서 반사","r2":"뒷면에서 반사","white":"흰빛","red":"빨간빛만","scale":"막의 두께는 크게 부풀려 그림","desc":"왼쪽은 위가 얇고 아래가 두꺼운 비누막을 옆에서 본 모습이다. 들어온 빛의 일부는 앞면에서 반사되고, 일부는 막 속으로 꺾여 들어가 뒷면에서 반사된 뒤 앞으로 나와 두 빛이 나란히 나아간다. 오른쪽은 막을 마주 본 색 띠다. 흰빛에서는 맨 위가 검고 아래로 갈수록 여러 색의 띠가 이어지며, 빨간빛만 볼 때는 어두운 띠와 빨간 띠가 번갈아 나타난다. 막의 두께는 크게 부풀려 그렸다."},
  'en': {"title":"Light reflected from the two surfaces of a soap film, and its color bands","side":"Soap film, side view","front":"Film, front view","thin":"thin","thick":"thick","inn":"incoming light","r1":"reflected at front","r2":"reflected at back","white":"white light","red":"red light only","scale":"Film thickness greatly exaggerated","desc":"The left side shows a soap film from the side, thin at the top and thick at the bottom. Part of the incoming light reflects from the front surface. Part bends into the film, reflects from the back surface and comes out at the front, so the two beams travel side by side. The right side shows the color bands seen from the front. In white light the very top is black and bands of many colors follow below it. In red light only, dark bands and red bands take turns. The film thickness is greatly exaggerated."},
  'ja': {"title":"せっけん膜の2つの面で反射した光と、色の帯","side":"横から見たせっけん膜","front":"正面から見た膜","thin":"うすい","thick":"厚い","inn":"入ってくる光","r1":"表の面で反射","r2":"裏の面で反射","white":"白い光","red":"赤い光だけ","scale":"膜の厚さは大きく誇張しています","desc":"左側は、上がうすく下が厚いせっけん膜を横から見たところです。入ってくる光の一部は表の面で反射します。一部は曲がって膜の中に入り、裏の面で反射して表側に出てくるので、2つの光は並んで進みます。右側は、正面から見た色の帯です。白い光では、いちばん上が黒く、その下にいろいろな色の帯が続きます。赤い光だけのときは、暗い帯と赤い帯が交互に並びます。膜の厚さは大きく誇張してかいています。"},
  'zh-Hans': {"title":"肥皂膜两个表面反射的光和彩色条纹","side":"从侧面看肥皂膜","front":"从正面看肥皂膜","thin":"薄","thick":"厚","inn":"射来的光","r1":"前表面反射","r2":"后表面反射","white":"白光","red":"只看红光","scale":"膜的厚度经过大幅夸张","desc":"左边是从侧面看到的肥皂膜，上薄下厚。射来的光有一部分在前表面反射；另一部分偏折进入膜中，在后表面反射后又从前面射出，于是两束光并排前进。右边是从正面看到的彩色条纹。在白光下，最上端是黑色，往下依次是多种颜色的条纹。只看红光时，暗条纹和红条纹交替出现。图中膜的厚度经过大幅夸张。"},
  'zh-Hant': {"title":"肥皂膜兩個表面反射的光和彩色條紋","side":"從側面看肥皂膜","front":"從正面看肥皂膜","thin":"薄","thick":"厚","inn":"射入的光","r1":"前表面反射","r2":"後表面反射","white":"白光","red":"只看紅光","scale":"膜的厚度經過大幅誇張","desc":"左邊是從側面看到的肥皂膜，上薄下厚。射入的光有一部分在前表面反射；另一部分偏折進入膜中，在後表面反射後又從前面射出，於是兩道光並排前進。右邊是從正面看到的彩色條紋。在白光下，最上端是黑色，往下依序是多種顏色的條紋。只看紅光時，暗紋和紅紋交替出現。圖中膜的厚度經過大幅誇張。"},
  'th': {"title":"แสงที่สะท้อนจากผิวทั้งสองของฟิล์มสบู่ และแถบสีที่เกิดขึ้น","side":"ฟิล์มสบู่มองจากด้านข้าง","front":"ฟิล์มมองจากด้านหน้า","thin":"บาง","thick":"หนา","inn":"แสงที่เข้ามา","r1":"สะท้อนที่ผิวหน้า","r2":"สะท้อนที่ผิวหลัง","white":"แสงขาว","red":"เฉพาะแสงสีแดง","scale":"วาดความหนาของฟิล์มเกินจริงไปมาก","desc":"ด้านซ้ายเป็นฟิล์มสบู่ที่มองจากด้านข้าง ด้านบนบางและด้านล่างหนา แสงที่เข้ามาส่วนหนึ่งสะท้อนที่ผิวหน้า อีกส่วนหนึ่งหักเหเข้าไปในฟิล์ม สะท้อนที่ผิวหลัง แล้วออกมาทางด้านหน้า แสงทั้งสองจึงเดินทางเคียงข้างกันไป ด้านขวาเป็นแถบสีที่มองจากด้านหน้า ในแสงขาว ส่วนบนสุดเป็นสีดำและมีแถบหลากสีเรียงต่อลงมา เมื่อดูเฉพาะแสงสีแดง แถบมืดและแถบสีแดงจะสลับกัน ความหนาของฟิล์มวาดเกินจริงไปมาก"},
  'es': {"title":"Luz reflejada en las dos caras de una película de jabón y sus bandas de color","side":"Película vista de lado","front":"Película vista de frente","thin":"fina","thick":"gruesa","inn":"luz que llega","r1":"reflejada delante","r2":"reflejada detrás","white":"luz blanca","red":"solo luz roja","scale":"Grosor de la película muy exagerado","desc":"El lado izquierdo muestra una película de jabón vista de lado, fina arriba y gruesa abajo. Una parte de la luz que llega se refleja en la cara delantera. Otra parte se desvía al entrar en la película, se refleja en la cara trasera y sale por delante, de modo que los dos haces avanzan uno al lado del otro. El lado derecho muestra las bandas de color vistas de frente. Con luz blanca, la parte más alta es negra y debajo siguen bandas de muchos colores. Con solo luz roja, se alternan bandas oscuras y bandas rojas. El grosor de la película está muy exagerado."},
  'fr': {"title":"Lumière réfléchie par les deux faces d’un film de savon et ses bandes de couleur","side":"Film de savon, de côté","front":"Film de savon, de face","thin":"mince","thick":"épais","inn":"lumière entrante","r1":"réfléchie devant","r2":"réfléchie derrière","white":"lumière blanche","red":"rouge seulement","scale":"Épaisseur du film très exagérée","desc":"La partie gauche montre un film de savon vu de côté, mince en haut et épais en bas. Une partie de la lumière qui arrive est réfléchie par la face avant. Une autre partie est déviée en entrant dans le film, est réfléchie par la face arrière et ressort à l’avant : les deux faisceaux avancent alors côte à côte. La partie droite montre les bandes de couleur vues de face. En lumière blanche, le bord supérieur est noir et des bandes de nombreuses couleurs se suivent en dessous. En lumière rouge seulement, des bandes sombres et des bandes rouges alternent. L’épaisseur du film est très exagérée."},
  'it': {"title":"Luce riflessa dalle due facce di una pellicola di sapone e le sue bande di colore","side":"Pellicola, di lato","front":"Pellicola, di fronte","thin":"sottile","thick":"spessa","inn":"luce in arrivo","r1":"riflessa davanti","r2":"riflessa dietro","white":"luce bianca","red":"solo luce rossa","scale":"Spessore della pellicola molto esagerato","desc":"La parte sinistra mostra una pellicola di sapone vista di lato, sottile in alto e spessa in basso. Una parte della luce in arrivo si riflette sulla faccia anteriore. Un’altra parte devia entrando nella pellicola, si riflette sulla faccia posteriore ed esce davanti, così i due fasci avanzano fianco a fianco. La parte destra mostra le bande di colore viste di fronte. Con la luce bianca il punto più alto è nero e sotto si susseguono bande di molti colori. Con la sola luce rossa si alternano bande scure e bande rosse. Lo spessore della pellicola è molto esagerato."},
  'pt-BR': {"title":"Luz refletida nas duas faces de uma película de sabão e suas faixas de cor","side":"Película vista de lado","front":"Película vista de frente","thin":"fina","thick":"grossa","inn":"luz que chega","r1":"refletida na frente","r2":"refletida atrás","white":"luz branca","red":"só luz vermelha","scale":"Espessura da película muito exagerada","desc":"O lado esquerdo mostra uma película de sabão vista de lado, fina em cima e grossa embaixo. Parte da luz que chega é refletida na face da frente. Outra parte se desvia ao entrar na película, é refletida na face de trás e sai pela frente, de modo que os dois feixes seguem lado a lado. O lado direito mostra as faixas de cor vistas de frente. Com luz branca, a parte mais alta é preta e abaixo dela vêm faixas de muitas cores. Só com luz vermelha, faixas escuras e faixas vermelhas se alternam. A espessura da película está muito exagerada."},
  'id': {"title":"Cahaya yang dipantulkan oleh kedua permukaan selaput sabun dan pita warnanya","side":"Selaput dari samping","front":"Selaput dari depan","thin":"tipis","thick":"tebal","inn":"cahaya datang","r1":"pantulan depan","r2":"pantulan belakang","white":"cahaya putih","red":"hanya merah","scale":"Tebal selaput sangat dibesar-besarkan","desc":"Bagian kiri menunjukkan selaput sabun dari samping, tipis di atas dan tebal di bawah. Sebagian cahaya yang datang dipantulkan oleh permukaan depan. Sebagian lagi berbelok masuk ke dalam selaput, dipantulkan oleh permukaan belakang, lalu keluar lewat depan, sehingga kedua berkas cahaya merambat berdampingan. Bagian kanan menunjukkan pita warna yang terlihat dari depan. Dalam cahaya putih, bagian paling atas hitam dan di bawahnya berderet pita dengan banyak warna. Dalam cahaya merah saja, pita gelap dan pita merah muncul bergantian. Tebal selaput sangat dibesar-besarkan."},
  'de': {"title":"Licht, das an den beiden Oberflächen einer Seifenhaut reflektiert wird, und ihre Farbstreifen","side":"Seifenhaut von der Seite","front":"Seifenhaut von vorn","thin":"dünn","thick":"dick","inn":"einfallendes Licht","r1":"vorn reflektiert","r2":"hinten reflektiert","white":"weißes Licht","red":"nur rotes Licht","scale":"Dicke der Haut stark übertrieben","desc":"Links ist eine Seifenhaut von der Seite zu sehen, oben dünn und unten dick. Ein Teil des einfallenden Lichts wird an der vorderen Oberfläche reflektiert. Ein Teil wird in die Haut hinein gebrochen, an der hinteren Oberfläche reflektiert und tritt vorn wieder aus, sodass die beiden Strahlen nebeneinander weiterlaufen. Rechts sind die Farbstreifen von vorn zu sehen. In weißem Licht ist der oberste Rand schwarz, und darunter folgen Streifen in vielen Farben. Bei ausschließlich rotem Licht wechseln sich dunkle und rote Streifen ab. Die Dicke der Haut ist stark übertrieben."},
  'vi': {"title":"Ánh sáng phản xạ từ hai mặt của màng xà phòng và các dải màu","side":"Màng xà phòng nhìn ngang","front":"Màng nhìn từ phía trước","thin":"mỏng","thick":"dày","inn":"ánh sáng tới","r1":"phản xạ ở mặt trước","r2":"phản xạ ở mặt sau","white":"ánh sáng trắng","red":"chỉ ánh sáng đỏ","scale":"Độ dày của màng được phóng đại rất nhiều","desc":"Bên trái là màng xà phòng nhìn từ bên cạnh, mỏng ở trên và dày ở dưới. Một phần ánh sáng tới phản xạ ở mặt trước. Một phần khác bị khúc xạ vào trong màng, phản xạ ở mặt sau rồi đi ra ở phía trước, nên hai tia sáng truyền đi cạnh nhau. Bên phải là các dải màu nhìn từ phía trước. Dưới ánh sáng trắng, phần trên cùng có màu đen, bên dưới là các dải nhiều màu nối tiếp nhau. Khi chỉ có ánh sáng đỏ, dải tối và dải đỏ xen kẽ nhau. Độ dày của màng được phóng đại rất nhiều."},
  'tr': {"title":"Sabun zarının iki yüzeyinden yansıyan ışık ve zardaki renk şeritleri","side":"Sabun zarı, yandan","front":"Sabun zarı, önden","thin":"ince","thick":"kalın","inn":"gelen ışık","r1":"önden yansıyan","r2":"arkadan yansıyan","white":"beyaz ışık","red":"yalnız kırmızı","scale":"Zarın kalınlığı çok abartılmıştır","desc":"Sol tarafta, üstü ince ve altı kalın bir sabun zarı yandan görülüyor. Gelen ışığın bir kısmı ön yüzeyden yansıyor. Bir kısmı kırılarak zarın içine giriyor, arka yüzeyden yansıyor ve önden çıkıyor; böylece iki ışın yan yana ilerliyor. Sağ tarafta, önden bakınca görülen renk şeritleri var. Beyaz ışıkta en üst kısım siyah, onun altında çok renkli şeritler sıralanıyor. Yalnızca kırmızı ışıkta karanlık şeritlerle kırmızı şeritler birbirini izliyor. Zarın kalınlığı çok abartılmıştır."},
  'ru': {"title":"Свет, отражённый от двух поверхностей мыльной плёнки, и её цветные полосы","side":"Плёнка, вид сбоку","front":"Плёнка, вид спереди","thin":"тонкая","thick":"толстая","inn":"падающий свет","r1":"отражён спереди","r2":"отражён сзади","white":"белый свет","red":"только красный","scale":"Толщина плёнки сильно преувеличена","desc":"Слева мыльная плёнка показана сбоку: вверху она тонкая, внизу толстая. Часть падающего света отражается от передней поверхности. Часть преломляется и входит в плёнку, отражается от задней поверхности и выходит спереди, так что оба луча идут рядом. Справа показаны цветные полосы, видимые спереди. В белом свете самый верх чёрный, а под ним идут полосы разных цветов. Если смотреть только в красном свете, тёмные и красные полосы чередуются. Толщина плёнки сильно преувеличена."},
};

/** 막 두께 d(nm)에서 반사된 흰빛의 색. sin²(2π·1.33·d/λ)에 CIE 1931 등색 함수(Wyman 2013 근사)를 곱해 더한다. */
function filmColor(d) {
  const g = (x, m, a, b) => Math.exp(-0.5 * ((x - m) * (x < m ? a : b)) ** 2);
  let X = 0, Y = 0, Z = 0, N = 0;
  for (let l = 390; l <= 710; l += 5) {
    const x = 0.362 * g(l, 442, 0.0624, 0.0374) + 1.056 * g(l, 599.8, 0.0264, 0.0323) - 0.065 * g(l, 501.1, 0.049, 0.0382);
    const y = 0.821 * g(l, 568.8, 0.0213, 0.0247) + 0.286 * g(l, 530.9, 0.0613, 0.0322);
    const z = 1.217 * g(l, 437, 0.0845, 0.0278) + 0.681 * g(l, 459, 0.0385, 0.0725);
    const I = Math.sin(2 * Math.PI * 1.33 * d / l) ** 2;
    X += I * x; Y += I * y; Z += I * z; N += y;
  }
  [X, Y, Z] = [X / N * 0.9505, Y / N, Z / N * 1.089];
  const rgb = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z];
  return `rgb(${rgb.map((v) => { v = Math.min(1, Math.max(0, v)); return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); }).join(',')})`;
}

function soapFilm(lang) {
  const t = SOAPFILM[lang];
  const W = 640, H = 420, fx = 200, top = 66, bot = 350, MAX = 800;
  const steps = Array.from({ length: 81 }, (_, i) => i / 80);
  const grad = (id, f) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${steps.map((s) => `<stop offset="${s.toFixed(4)}" stop-color="${f(s * MAX)}"/>`).join('')}</linearGradient>`;
  const redAt = (d) => { const v = Math.sin(2 * Math.PI * 1.33 * d / 650) ** 2; return `rgb(${Math.round(18 + 212 * v)},${Math.round(14 + 14 * v)},${Math.round(14 + 18 * v)})`; };
  /* 뒷면에서 온 빛은 점선. 화살촉은 그대로 둔다. */
  const dash = (r) => r.replaceAll('stroke-linecap="round"', 'stroke-dasharray="9 6"');
  const strip = (x, id, name) => `<rect x="${x}" y="${top}" width="86" height="${bot - top}" fill="url(#${id})" stroke="${INK}" stroke-width="1.5"/>` + label(x + 43, bot + 24, name, { size: 16 });
  const body = [
    `<defs>${grad('fw', filmColor)}${grad('fr', redAt)}</defs>`,
    label(178, 34, t.side, { size: 18, weight: 700 }), label(505, 34, t.front, { size: 18, weight: 700 }),
    `<path d="M${fx} ${top} L${fx + 10} ${top} L${fx + 98} ${bot} L${fx} ${bot} Z" fill="#cfe3ee" stroke="${INK}" stroke-width="1.5"/>`,
    label(fx + 20, top + 14, t.thin, { size: 16, anchor: 'start' }), label(fx + 49, bot + 24, t.thick, { size: 16 }),
    /* 앞면(수직)에 기울기 0.5로 들어와, 굴절률 1.33에 따라 막 안에서는 기울기 0.357로 간다. */
    ray(50, 119, fx, 194, INK, 3), ray(fx, 194, 50, 269, INK, 4),
    ray(fx, 194, fx + 58, 215, INK, 2.5, { arrow: false }), dash(ray(fx + 58, 215, fx, 236, INK, 3, { arrow: false })), dash(ray(fx, 236, 50, 311, INK, 4)),
    label(24, 106, t.inn, { size: 16, anchor: 'start' }), `<line x1="24" y1="341" x2="46" y2="341" stroke="${INK}" stroke-width="4"/><line x1="24" y1="365" x2="46" y2="365" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>`,
    label(54, 346, t.r1, { size: 15, anchor: 'start' }), label(54, 370, t.r2, { size: 15, anchor: 'start' }),
    strip(400, 'fw', t.white), strip(524, 'fr', t.red),
    label(24, 406, t.scale, { size: 15, anchor: 'start' }),
  ].join('\n    ');
  return svg(lang, W, H, t.title, t.desc, body);
}

const JOBS = [
  ['reflection-law', reflection, Object.keys(REFLECTION)],
  ['beam-splitter', beamSplitter, Object.keys(SPLIT)],
  ['light-mixing', lightMixing, Object.keys(MIX)],
  ['color-filter', colorFilter, Object.keys(FILTER)],
  ['polarization', polarization, Object.keys(POL)],
  ['spectrum', spectroscopy, Object.keys(SPEC)],
  ['dispersion-prism', dispersion, Object.keys(DISP)],
  ['total-reflection', totalReflection, Object.keys(TIR)],
  ['optical-fiber', opticalFiber, Object.keys(FIBER)],
  ['cone-sensitivity', coneSensitivity, Object.keys(CONE)],
  ['rayleigh-scattering', rayleigh, Object.keys(RAYLEIGH)],
  ['curved-mirrors', curvedMirrors, Object.keys(CURVED)],
  ['eclipses', eclipses, Object.keys(ECLIPSE)],
  ['speed-of-light', lightSpeed, Object.keys(LIGHTSPEED)],
  ['wave-interference', waveInterference, Object.keys(INTERFERE)],
  ['soap-film', soapFilm, Object.keys(SOAPFILM)],
];

await mkdir(OUT, { recursive: true });
for (const [name, fn, langs] of JOBS) {
  for (const lang of langs) {
    const file = join(OUT, `${name}-${lang}.svg`);
    await writeFile(file, fn(lang));
    console.log('wrote', file.slice(ROOT.length + 1));
  }
}
