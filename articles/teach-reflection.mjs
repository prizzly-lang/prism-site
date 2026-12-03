/**
 * 수업안 「게임으로 빛의 반사 가르치기: 20분 수업」.
 *
 * 왜 이 글인가: 2026-11-24 AI 답변 기록(prism 저장소 docs/ai-answers/)에서 「how to teach reflection of light with a
 * game」(14번)의 출처가 전부 수업 활동 모음 글(Science Buddies, education.com, study.com 등)이었고, 우리 사이트에는
 * 수업 순서를 적은 글이 없었다. 개념 페이지(`/learn/reflection/`)는 「무엇인가」를, 이 글은 「수업에서 어떻게」를 맡는다.
 * 한국어·영어만 쓴다(학습지가 두 언어에 있다).
 *
 * 사실 확인: 체험판 `/play/`는 1챕터 14판, 회원가입 없음(learn/reflection.mjs 머리 주석과 같은 근거).
 * 학습지 `reflection-basics`는 한·영, 2쪽 + 정답 1쪽. 가격과 스토어 버튼은 넣지 않는다(수업에는 체험판이면 된다).
 *
 * 2026-12-03: 스페인어·프랑스어를 더했다. 한국 교육과정 단원은 스페인 LOMLOE(초등 5·6학년 Conocimiento del Medio,
 * ESO Física y Química)와 프랑스 cycle 3 Sciences et technologie·cycle 4 Physique-chimie(반사 법칙은 seconde)로
 * 「관련」 수준에서 바꿨다. 「중학교」 표시는 es ESO, fr Collège. 그림 블록은 없다. 체험판이 영어로 뜬다고 한 번 밝혔다.
 */

const SLUG = 'teach-reflection';
const DATE = '2026-11-24';
const UPDATED = '2026-11-24';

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
};

export default {
  slug: SLUG,
  date: DATE,
  updated: UPDATED,
  langs: ['ko', 'en', 'es', 'fr'],
  type: 'Article',
  ld: () => ({
    learningResourceType: 'lesson plan',
    timeRequired: 'PT20M',
    educationalUse: 'instruction',
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
  }),
  text: TEXT,
};
