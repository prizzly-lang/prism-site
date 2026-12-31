/**
 * 사이트 구조 데이터. 머리말 메뉴, 언어 전환, 브레드크럼, 바닥글 사이트맵, 패밀리 사이트,
 * 개념 목록이 전부 여기서 나온다(Docusaurus·Starlight가 sidebars 파일 하나에서 내비를 만드는
 * 방식). 섹션 이름이나 순서를 바꿀 때 고칠 곳이 이 파일 하나여야 한다.
 * 근거와 규격: prism 저장소 docs/SITE-UX-PLAN.md 2·3절.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 게임은 이 셋을 지원하지 않아 APP_LANGS에는 넣지 않는다.
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 게임이 아직 이 셋을 내놓지 않아 id·de·pt-BR과 같이 다룬다(APP_LANGS 그대로). 대소문자 변환 코드는 이 파일에 없다.
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. appLang은 APP_LANGS 포함 여부만 보므로(접두어 검사 없음) zh-Hant는 zh-Hans 앱 그림이 아니라 영어판으로 간다. 태국어 날짜는 th-TH-u-ca-gregory로 서기를 유지한다.
 */

export const ORIGIN = 'https://prism.adriven.co';
/*
  App Store 주소에 지역(/kr/)을 넣지 않는다. 넣으면 해외 방문자도 웹에서 한국 스토어 페이지를 본다
  (2026-12-07 점검). 지역 없는 주소는 기기의 스토어로 연다.
*/
export const APPSTORE = 'https://apps.apple.com/app/id6803019903';
export const PLAYSTORE = 'https://play.google.com/store/apps/details?id=co.adriven.prism';
export const EMAIL = 'prism@adriven.co';

/*
  방문 분석: Cloudflare Web Analytics (2026-11-19 사용자 결정. 그 전에는 분석을 넣지 않았다).

  쿠키·브라우저 저장소를 쓰지 않고 개인을 식별하지 않는 집계 분석이다. 페이지별 방문 수,
  들어온 경로(리퍼러), 국가, 기기를 본다. 토큰은 페이지 소스에 그대로 보이는 공개값이라
  비밀이 아니다. **비어 있으면 스크립트를 넣지 않고**, 개인정보 처리방침도 「분석 없음」
  문장을 그대로 쓴다(`pages/privacy.mjs`가 ANALYTICS를 본다). 토큰 하나로 둘이 함께 바뀐다.
  토큰은 Cloudflare 대시보드 → Analytics & Logs → Web Analytics → Add a site → prism.adriven.co.
*/
export const CF_BEACON_TOKEN = 'a1ce7305b8ce452eaedd3ed8ee44f568';
export const ANALYTICS = CF_BEACON_TOKEN !== '';
export const cfBeacon = () => (ANALYTICS
  ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${CF_BEACON_TOKEN}"}'></script>`
  : '');

/*
  스토어 버튼의 추적값. 분석 스크립트는 스토어로 나가는 클릭을 세지 못하므로(Cloudflare Web
  Analytics에는 이벤트가 없다), 버튼마다 자리를 붙여 스토어 콘솔에서 갈라 본다.
  App Store는 ASC 「캠페인」(ct, 40자까지), Play는 획득 보고서의 UTM. `pt`는 에이드리븐
  제공자 토큰(prism 저장소 docs/MARKETING.md 「링크 추적값」). JSON-LD의 주소는 깨끗하게 둔다.
*/
const siteCampaign = (lang, place) => `site-${lang.toLowerCase()}-${place}`;
export const appStoreHref = (lang, place) => `${APPSTORE}?pt=125735609&ct=${siteCampaign(lang, place)}&mt=8`;
export const playHref = (lang, place) =>
  `${PLAYSTORE}&referrer=${encodeURIComponent(`utm_source=site&utm_medium=web&utm_campaign=${siteCampaign(lang, place)}`)}`;

/*
  이 앱과 회사를 가리키는 고유 식별자(@id).

  「Prism」이라는 빛 퍼즐 앱이 여럿이라 답변 엔진이 섞는다(2026-11-09 측정에서 일본어
  AI 개요가 실제로 다른 앱과 섞었다). 페이지마다 같은 @id를 쓰고 sameAs로 두 스토어
  페이지를 묶으면 「이 PRISM = 이 App Store 앱 = 이 Play 앱」이 기계에 명시된다.
  첫 화면이 12월에 허브로 바뀌어도 이 문자열은 바꾸지 않는다(SITE-UX-PLAN 2절).
*/
export const APP_ID = `${ORIGIN}/#app`;
export const ORG = {
  '@type': 'Organization',
  '@id': 'https://adriven.co/#org',
  name: 'A Driven Inc.',
  alternateName: ['A Driven', 'Adriven', '에이드리븐'],
  url: 'https://adriven.co/',
  // 같은 회사를 가리키는 공개 페이지. 「Prism」 이름이 겹쳐도 개발사로 앱을 가려낼 수 있게 묶는다.
  sameAs: ['https://apps.apple.com/developer/id1655290007', 'https://play.google.com/store/apps/developer?id=Adriven+Corp.'],
};

/** 모든 페이지의 @graph 맨 앞에 두는 회사 노드. 다른 노드는 같은 @id로 이것을 가리킨다. */
export const ORG_NODE = {
  ...ORG,
  logo: { '@type': 'ImageObject', url: `${ORIGIN}/img/logo-512.png`, width: 512, height: 512 },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: EMAIL, availableLanguage: ['ko', 'en', 'ja', 'zh-Hans'] },
};

/** 화면에 보이는 「최종 수정」 날짜와 글쓴이. JSON-LD의 dateModified·author와 같은 값을 사람에게도 보인다. */
const UPDATED_LABEL = { ko: '최종 수정', en: 'Last updated', ja: '最終更新', 'zh-Hans': '最后更新', es: 'Última actualización', fr: 'Dernière mise à jour', id: 'Terakhir diperbarui', de: 'Zuletzt aktualisiert', 'pt-BR': 'Última atualização', vi: 'Cập nhật lần cuối', it: 'Ultimo aggiornamento', tr: 'Son güncelleme', 'zh-Hant': '最後更新', th: 'อัปเดตล่าสุด', ru: 'Последнее обновление' };
const fmtDate = (lang, d) => {
  const [y, m, day] = d.split('-').map(Number);
  if (lang === 'ko') return `${y}년 ${m}월 ${day}일`;
  const LOCALE = { en: 'en-US', es: 'es-ES', fr: 'fr-FR', id: 'id-ID', de: 'de-DE', 'pt-BR': 'pt-BR', vi: 'vi-VN', it: 'it-IT', tr: 'tr-TR', 'zh-Hant': 'zh-Hant-TW', th: 'th-TH-u-ca-gregory', ru: 'ru-RU' };
  if (LOCALE[lang]) return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString(LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  return `${y}年${m}月${day}日`;
};
export const updatedLine = (lang, d) =>
  `<p class="page-head__date">${UPDATED_LABEL[lang]} <time datetime="${d}">${fmtDate(lang, d)}</time> · ${ORG.name}</p>`;

/**
 * 사이트 언어. 처음에는 앱이 지원하는 넷(ko·en·ja·zh-Hans)만 두었다(prism 저장소 docs/SITE-AEO.md).
 * 2026-12-03 사용자 요청(「언어도 추가해. 스페인어, 프랑스어」)으로 es·fr을 더했다. **게임은 이 둘을
 * 지원하지 않는다**(영어로 뜬다). 그래서 es·fr 페이지는 앱 화면 그림·영상에 영어판을 쓰고
 * (`appLang`), 앱 언어를 말하는 문장은 「게임은 영어 등 네 언어」라고 밝힌다.
 * 2026-12-08 사용자 요청(「언어 최대한 확장」)으로 id(인도네시아어)·de(독일어)·pt-BR(브라질 포르투갈어)을
 * 더했다. 이 셋도 게임이 지원하지 않아 es·fr과 같이 다룬다(APP_LANGS에 넣지 않는다).
 */
export const LANGS = ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'];
export const LANG_NAME = { ko: '한국어', en: 'English', ja: '日本語', 'zh-Hans': '简体中文', es: 'Español', fr: 'Français', id: 'Bahasa Indonesia', de: 'Deutsch', 'pt-BR': 'Português (Brasil)', vi: 'Tiếng Việt', it: 'Italiano', tr: 'Türkçe', 'zh-Hant': '繁體中文', th: 'ไทย', ru: 'Русский' };
const OG_LOCALE = { ko: 'ko_KR', en: 'en_US', ja: 'ja_JP', 'zh-Hans': 'zh_CN', es: 'es_ES', fr: 'fr_FR', id: 'id_ID', de: 'de_DE', 'pt-BR': 'pt_BR', vi: 'vi_VN', it: 'it_IT', tr: 'tr_TR', 'zh-Hant': 'zh_TW', th: 'th_TH', ru: 'ru_RU' };
/** 앱(게임)이 지원하는 언어. 그 밖의 사이트 언어는 앱 화면(원리 카드 그림, 영상)을 영어판으로 보인다. */
export const APP_LANGS = ['ko', 'en', 'ja', 'zh-Hans'];
export const appLang = (l) => (APP_LANGS.includes(l) ? l : 'en');
export const ogLocale = (l) => OG_LOCALE[l];

/** 언어 접두어. 한국어는 루트, 나머지는 `/en` 등. */
export const prefix = (l) => (l === 'ko' ? '' : `/${l}`);
export const homeOf = (l) => `${prefix(l)}/`;

export const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** 태그가 들어 있는 문자열에서 평문만(JSON-LD, aria-label). */
export const plain = (s) => String(s).replace(/<[^>]+>/g, '');

/** 화면 글자. 페이지 내용이 아니라 틀(머리말·바닥글·내비)의 말이다. */
export const UI = {
  ko: {
    skip: '본문으로 건너뛰기',
    mainNav: '주 메뉴',
    langNav: '언어',
    crumbs: '현재 위치',
    home: 'PRISM',
    learn: '배우기',
    worksheets: '학습지',
    daily: '오늘의 퍼즐',
    play: '해 보기',
    app: '앱',
    footerSite: 'PRISM',
    footerRead: '읽을거리',
    footerCompany: '에이드리븐',
    about: '에이드리븐 소개',
    privacy: '개인정보 처리방침',
    support: '지원 · 문의',
    family: '에이드리븐 패밀리 사이트',
    koOnly: '한국어',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'App Store에서 받기',
    getAndroid: 'Google Play에서 받기',
    conceptList: '개념 목록',
    pager: '이전·다음 개념',
    prev: '이전',
    next: '다음',
  },
  en: {
    skip: 'Skip to main content',
    mainNav: 'Main menu',
    langNav: 'Language',
    crumbs: 'You are here',
    home: 'PRISM',
    learn: 'Learn',
    worksheets: 'Worksheets',
    daily: 'Daily puzzle',
    play: 'Play',
    app: 'App',
    footerSite: 'PRISM',
    footerRead: 'Reading',
    footerCompany: 'A Driven',
    about: 'About A Driven',
    privacy: 'Privacy Policy',
    support: 'Support',
    family: 'A Driven family sites',
    koOnly: 'Korean only',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Get it on the App Store',
    getAndroid: 'Get it on Google Play',
    conceptList: 'Concepts',
    pager: 'Previous and next concept',
    prev: 'Previous',
    next: 'Next',
  },
  ja: {
    skip: '本文へ移動',
    mainNav: 'メインメニュー',
    langNav: '言語',
    crumbs: '現在の場所',
    home: 'PRISM',
    learn: '学ぶ',
    worksheets: '学習プリント',
    daily: '今日のパズル',
    play: '遊んでみる',
    app: 'アプリ',
    footerSite: 'PRISM',
    footerRead: '読みもの',
    footerCompany: 'A Driven',
    about: 'A Driven について',
    privacy: 'プライバシーポリシー',
    support: 'サポート・お問い合わせ',
    family: 'A Driven のファミリーサイト',
    koOnly: '韓国語のみ',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'App Store で入手',
    getAndroid: 'Google Play で入手',
    conceptList: '項目一覧',
    pager: '前後の項目',
    prev: '前へ',
    next: '次へ',
  },
  'zh-Hans': {
    skip: '跳到正文',
    mainNav: '主菜单',
    langNav: '语言',
    crumbs: '当前位置',
    home: 'PRISM',
    learn: '学习',
    worksheets: '学习单',
    daily: '每日谜题',
    play: '试玩',
    app: '应用',
    footerSite: 'PRISM',
    footerRead: '文章',
    footerCompany: 'A Driven',
    about: '关于 A Driven',
    privacy: '隐私政策',
    support: '支持与联系',
    family: 'A Driven 旗下网站',
    koOnly: '仅韩语',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: '在 App Store 获取',
    getAndroid: '在 Google Play 获取',
    conceptList: '概念列表',
    pager: '上一个和下一个概念',
    prev: '上一个',
    next: '下一个',
  },
  es: {
    skip: 'Saltar al contenido principal',
    mainNav: 'Menú principal',
    langNav: 'Idioma',
    crumbs: 'Estás aquí',
    home: 'PRISM',
    learn: 'Aprender',
    worksheets: 'Fichas',
    daily: 'Puzle del día',
    play: 'Jugar',
    app: 'App',
    footerSite: 'PRISM',
    footerRead: 'Lecturas',
    footerCompany: 'A Driven',
    about: 'Sobre A Driven',
    privacy: 'Política de privacidad',
    support: 'Ayuda y contacto',
    family: 'Sitios de la familia A Driven',
    koOnly: 'solo en coreano',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Descárgalo en el App Store',
    getAndroid: 'Disponible en Google Play',
    conceptList: 'Conceptos',
    pager: 'Concepto anterior y siguiente',
    prev: 'Anterior',
    next: 'Siguiente',
  },
  fr: {
    skip: 'Aller au contenu principal',
    mainNav: 'Menu principal',
    langNav: 'Langue',
    crumbs: 'Vous êtes ici',
    home: 'PRISM',
    learn: 'Apprendre',
    worksheets: 'Fiches',
    daily: 'Énigme du jour',
    play: 'Jouer',
    app: 'Appli',
    footerSite: 'PRISM',
    footerRead: 'À lire',
    footerCompany: 'A Driven',
    about: 'À propos d’A Driven',
    privacy: 'Politique de confidentialité',
    support: 'Assistance et contact',
    family: 'Sites de la famille A Driven',
    koOnly: 'en coréen uniquement',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Télécharger dans l’App Store',
    getAndroid: 'Disponible sur Google Play',
    conceptList: 'Notions',
    pager: 'Notion précédente et suivante',
    prev: 'Précédente',
    next: 'Suivante',
  },
  id: {
    skip: 'Langsung ke konten utama',
    mainNav: 'Menu utama',
    langNav: 'Bahasa',
    crumbs: 'Kamu di sini',
    home: 'PRISM',
    learn: 'Belajar',
    worksheets: 'Lembar kerja',
    daily: 'Teka-teki harian',
    play: 'Main',
    app: 'Aplikasi',
    footerSite: 'PRISM',
    footerRead: 'Bacaan',
    footerCompany: 'A Driven',
    about: 'Tentang A Driven',
    privacy: 'Kebijakan Privasi',
    support: 'Bantuan dan kontak',
    family: 'Situs keluarga A Driven',
    koOnly: 'hanya dalam bahasa Korea',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Unduh di App Store',
    getAndroid: 'Dapatkan di Google Play',
    conceptList: 'Daftar konsep',
    pager: 'Konsep sebelumnya dan berikutnya',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
  },
  de: {
    skip: 'Zum Hauptinhalt springen',
    mainNav: 'Hauptmenü',
    langNav: 'Sprache',
    crumbs: 'Du bist hier',
    home: 'PRISM',
    learn: 'Lernen',
    worksheets: 'Arbeitsblätter',
    daily: 'Rätsel des Tages',
    play: 'Spielen',
    app: 'App',
    footerSite: 'PRISM',
    footerRead: 'Lesestoff',
    footerCompany: 'A Driven',
    about: 'Über A Driven',
    privacy: 'Datenschutzerklärung',
    support: 'Hilfe und Kontakt',
    family: 'Websites der A-Driven-Familie',
    koOnly: 'nur auf Koreanisch',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Laden im App Store',
    getAndroid: 'Jetzt bei Google Play',
    conceptList: 'Themen',
    pager: 'Vorheriges und nächstes Thema',
    prev: 'Zurück',
    next: 'Weiter',
  },
  'pt-BR': {
    skip: 'Pular para o conteúdo principal',
    mainNav: 'Menu principal',
    langNav: 'Idioma',
    crumbs: 'Você está aqui',
    home: 'PRISM',
    learn: 'Aprender',
    worksheets: 'Atividades',
    daily: 'Desafio do dia',
    play: 'Jogar',
    app: 'App',
    footerSite: 'PRISM',
    footerRead: 'Leituras',
    footerCompany: 'A Driven',
    about: 'Sobre a A Driven',
    privacy: 'Política de Privacidade',
    support: 'Ajuda e contato',
    family: 'Sites da família A Driven',
    koOnly: 'só em coreano',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Baixar na App Store',
    getAndroid: 'Disponível no Google Play',
    conceptList: 'Conceitos',
    pager: 'Conceito anterior e próximo',
    prev: 'Anterior',
    next: 'Próximo',
  },
  vi: {
    skip: 'Chuyển đến nội dung chính',
    mainNav: 'Menu chính',
    langNav: 'Ngôn ngữ',
    crumbs: 'Bạn đang ở đây',
    home: 'PRISM',
    learn: 'Học',
    worksheets: 'Phiếu bài tập',
    daily: 'Câu đố mỗi ngày',
    play: 'Chơi',
    app: 'Ứng dụng',
    footerSite: 'PRISM',
    footerRead: 'Bài đọc',
    footerCompany: 'A Driven',
    about: 'Giới thiệu A Driven',
    privacy: 'Chính sách quyền riêng tư',
    support: 'Hỗ trợ và liên hệ',
    family: 'Các trang web của gia đình A Driven',
    koOnly: 'chỉ có tiếng Hàn',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Tải về trên App Store',
    getAndroid: 'Tải trên Google Play',
    conceptList: 'Danh sách khái niệm',
    pager: 'Khái niệm trước và sau',
    prev: 'Trước',
    next: 'Tiếp',
  },
  it: {
    skip: 'Vai al contenuto principale',
    mainNav: 'Menu principale',
    langNav: 'Lingua',
    crumbs: 'Sei qui',
    home: 'PRISM',
    learn: 'Imparare',
    worksheets: 'Schede',
    daily: 'Enigma del giorno',
    play: 'Gioca',
    app: 'App',
    footerSite: 'PRISM',
    footerRead: 'Letture',
    footerCompany: 'A Driven',
    about: 'Chi è A Driven',
    privacy: 'Informativa sulla privacy',
    support: 'Assistenza e contatti',
    family: 'Siti della famiglia A Driven',
    koOnly: 'solo in coreano',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Scarica su App Store',
    getAndroid: 'Scaricala su Google Play',
    conceptList: 'Argomenti',
    pager: 'Argomento precedente e successivo',
    prev: 'Precedente',
    next: 'Successivo',
  },
  tr: {
    skip: 'Ana içeriğe geç',
    mainNav: 'Ana menü',
    langNav: 'Dil',
    crumbs: 'Buradasın',
    home: 'PRISM',
    learn: 'Öğren',
    worksheets: 'Çalışma kâğıtları',
    daily: 'Günün bulmacası',
    play: 'Oyna',
    app: 'Uygulama',
    footerSite: 'PRISM',
    footerRead: 'Okumalar',
    footerCompany: 'A Driven',
    about: 'A Driven hakkında',
    privacy: 'Gizlilik Politikası',
    support: 'Destek ve iletişim',
    family: 'A Driven ailesinin siteleri',
    koOnly: 'yalnızca Korece',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'App Store’dan indir',
    getAndroid: 'Google Play’den edin',
    conceptList: 'Konular',
    pager: 'Önceki ve sonraki konu',
    prev: 'Önceki',
    next: 'Sonraki',
  },
  'zh-Hant': {
    skip: '跳到主要內容',
    mainNav: '主選單',
    langNav: '語言',
    crumbs: '目前位置',
    home: 'PRISM',
    learn: '學習',
    worksheets: '學習單',
    daily: '每日謎題',
    play: '試玩',
    app: '應用程式',
    footerSite: 'PRISM',
    footerRead: '文章',
    footerCompany: 'A Driven',
    about: '關於 A Driven',
    privacy: '隱私權政策',
    support: '支援與聯絡',
    family: 'A Driven 旗下網站',
    koOnly: '僅限韓語',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: '在 App Store 下載',
    getAndroid: '在 Google Play 下載',
    conceptList: '概念列表',
    pager: '上一個與下一個概念',
    prev: '上一個',
    next: '下一個',
  },
  th: {
    skip: 'ข้ามไปยังเนื้อหาหลัก',
    mainNav: 'เมนูหลัก',
    langNav: 'ภาษา',
    crumbs: 'ตำแหน่งปัจจุบัน',
    home: 'PRISM',
    learn: 'เรียนรู้',
    worksheets: 'ใบงาน',
    daily: 'ปริศนาประจำวัน',
    play: 'ลองเล่น',
    app: 'แอป',
    footerSite: 'PRISM',
    footerRead: 'บทความ',
    footerCompany: 'A Driven',
    about: 'เกี่ยวกับ A Driven',
    privacy: 'นโยบายความเป็นส่วนตัว',
    support: 'ฝ่ายสนับสนุนและติดต่อ',
    family: 'เว็บไซต์ในเครือ A Driven',
    koOnly: 'ภาษาเกาหลีเท่านั้น',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'ดาวน์โหลดบน App Store',
    getAndroid: 'ดาวน์โหลดบน Google Play',
    conceptList: 'รายการหัวข้อ',
    pager: 'หัวข้อก่อนหน้าและถัดไป',
    prev: 'ก่อนหน้า',
    next: 'ถัดไป',
  },
  ru: {
    skip: 'Перейти к основному содержимому',
    mainNav: 'Главное меню',
    langNav: 'Язык',
    crumbs: 'Вы здесь',
    home: 'PRISM',
    learn: 'Учиться',
    worksheets: 'Рабочие листы',
    daily: 'Головоломка дня',
    play: 'Попробовать',
    app: 'Приложение',
    footerSite: 'PRISM',
    footerRead: 'Статьи',
    footerCompany: 'A Driven',
    about: 'О компании A Driven',
    privacy: 'Политика конфиденциальности',
    support: 'Поддержка и связь',
    family: 'Сайты семейства A Driven',
    koOnly: 'только на корейском',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getIos: 'Загрузить в App Store',
    getAndroid: 'Загрузить в Google Play',
    conceptList: 'Список тем',
    pager: 'Предыдущая и следующая тема',
    prev: 'Назад',
    next: 'Далее',
  },
};

/**
 * 개념. 게임의 일곱 챕터 순서이자 학습 순서다. 제목은 교과 용어(교사가 검색하는 말),
 * 게임 챕터 이름은 각 페이지의 부제로 내린다. `learn/<slug>.mjs`가 있는 것만 링크가 된다.
 */
export const CONCEPTS = [
  { slug: 'reflection', ko: '빛의 반사', en: 'Reflection of light', ja: '光の反射', 'zh-Hans': '光的反射', es: 'Reflexión de la luz', fr: 'Réflexion de la lumière', id: 'Pemantulan cahaya', de: 'Reflexion des Lichts', 'pt-BR': 'Reflexão da luz', vi: 'Phản xạ ánh sáng', it: 'Riflessione della luce', tr: 'Işığın yansıması', 'zh-Hant': '光的反射', th: 'การสะท้อนของแสง', ru: 'Отражение света' },
  { slug: 'beam-splitter', ko: '반투명 거울', en: 'Beam splitters', ja: 'ハーフミラー', 'zh-Hans': '半透镜', es: 'Espejos semitransparentes', fr: 'Miroirs semi-réfléchissants', id: 'Cermin setengah tembus', de: 'Halbdurchlässige Spiegel', 'pt-BR': 'Espelhos semitransparentes', vi: 'Gương bán mờ (bộ tách tia)', it: 'Specchi semiriflettenti (divisori di fascio)', tr: 'Yarı geçirgen aynalar (ışın bölücüler)', 'zh-Hant': '半透鏡(分光鏡)', th: 'กระจกกึ่งสะท้อน (ตัวแยกลำแสง)', ru: 'Полупрозрачные зеркала (светоделители)' },
  { slug: 'dispersion', ko: '빛의 분산', en: 'Dispersion of light', ja: '光の分散', 'zh-Hans': '光的色散', es: 'Dispersión de la luz', fr: 'Dispersion de la lumière', id: 'Dispersi cahaya', de: 'Dispersion des Lichts', 'pt-BR': 'Dispersão da luz', vi: 'Tán sắc ánh sáng', it: 'Dispersione della luce', tr: 'Işığın dispersiyonu', 'zh-Hant': '光的色散', th: 'การกระจายแสง', ru: 'Дисперсия света' },
  { slug: 'light-mixing', ko: '빛의 합성', en: 'Mixing colored light', ja: '光の混色', 'zh-Hans': '色光的混合', es: 'Mezcla de luces de colores', fr: 'Synthèse additive des couleurs', id: 'Pencampuran cahaya berwarna', de: 'Farbiges Licht mischen', 'pt-BR': 'Mistura de luzes coloridas', vi: 'Trộn ánh sáng màu', it: 'Mescolare luci colorate', tr: 'Renkli ışıkları karıştırma', 'zh-Hant': '色光的混合', th: 'การผสมแสงสี', ru: 'Смешение цветного света' },
  { slug: 'color-filters', ko: '색 필터', en: 'Color filters', ja: '色フィルター', 'zh-Hans': '滤色片', es: 'Filtros de color', fr: 'Filtres colorés', id: 'Filter warna', de: 'Farbfilter', 'pt-BR': 'Filtros de cor', vi: 'Kính lọc màu', it: 'Filtri colorati', tr: 'Renk filtreleri', 'zh-Hant': '濾色鏡', th: 'ฟิลเตอร์สี', ru: 'Цветные светофильтры' },
  { slug: 'spectroscopy', ko: '분광', en: 'Spectroscopy', ja: '分光', 'zh-Hans': '分光', es: 'Espectroscopia', fr: 'Spectroscopie', id: 'Spektroskopi', de: 'Spektroskopie', 'pt-BR': 'Espectroscopia', vi: 'Quang phổ học', it: 'Spettroscopia', tr: 'Spektroskopi', 'zh-Hant': '分光', th: 'สเปกโทรสโกปี', ru: 'Спектроскопия' },
  { slug: 'polarization', ko: '편광', en: 'Polarization', ja: '偏光', 'zh-Hans': '偏振', es: 'Polarización', fr: 'Polarisation', id: 'Polarisasi', de: 'Polarisation', 'pt-BR': 'Polarização', vi: 'Phân cực ánh sáng', it: 'Polarizzazione', tr: 'Polarizasyon', 'zh-Hant': '偏振', th: 'โพลาไรเซชันของแสง', ru: 'Поляризация света' },
  { slug: 'straight-light', ko: '빛의 직진과 그림자', en: 'Straight-line light and shadows', ja: '光の直進と影', 'zh-Hans': '光的直线传播与影子', es: 'Propagación rectilínea de la luz y sombras', fr: 'Propagation rectiligne de la lumière et ombres', id: 'Perambatan lurus cahaya dan bayangan', de: 'Geradlinige Ausbreitung des Lichts und Schatten', 'pt-BR': 'Propagação retilínea da luz e sombras', vi: 'Ánh sáng truyền thẳng và bóng', it: 'Propagazione rettilinea della luce e ombre', tr: 'Işığın doğrusal yayılması ve gölgeler', 'zh-Hant': '光的直線前進與影子', th: 'แสงเคลื่อนที่เป็นเส้นตรงและเงา', ru: 'Прямолинейное распространение света и тени' },
  { slug: 'refraction', ko: '빛의 굴절', en: 'Refraction of light', ja: '光の屈折', 'zh-Hans': '光的折射', es: 'Refracción de la luz', fr: 'Réfraction de la lumière', id: 'Pembiasan cahaya', de: 'Brechung des Lichts', 'pt-BR': 'Refração da luz', vi: 'Khúc xạ ánh sáng', it: 'Rifrazione della luce', tr: 'Işığın kırılması', 'zh-Hant': '光的折射', th: 'การหักเหของแสง', ru: 'Преломление света' },
  { slug: 'lenses', ko: '볼록·오목 렌즈', en: 'Convex and concave lenses', ja: '凸レンズと凹レンズ', 'zh-Hans': '凸透镜与凹透镜', es: 'Lentes convexas y cóncavas', fr: 'Lentilles convexes et concaves', id: 'Lensa cembung dan cekung', de: 'Sammel- und Zerstreuungslinsen', 'pt-BR': 'Lentes convergentes e divergentes', vi: 'Thấu kính hội tụ và phân kì', it: 'Lenti convergenti e divergenti', tr: 'Yakınsak ve ıraksak mercekler', 'zh-Hant': '凸透鏡與凹透鏡', th: 'เลนส์นูนและเลนส์เว้า', ru: 'Собирающие и рассеивающие линзы' },
  { slug: 'plane-mirror', ko: '평면거울의 상', en: 'Images in a plane mirror', ja: '平面鏡の像', 'zh-Hans': '平面镜成像', es: 'Imágenes en un espejo plano', fr: 'Image dans un miroir plan', id: 'Bayangan pada cermin datar', de: 'Bilder im ebenen Spiegel', 'pt-BR': 'Imagens no espelho plano', vi: 'Ảnh tạo bởi gương phẳng', it: 'Immagini in uno specchio piano', tr: 'Düz aynada görüntü', 'zh-Hant': '平面鏡成像', th: 'ภาพในกระจกเงาราบ', ru: 'Изображение в плоском зеркале' },
  { slug: 'object-color', ko: '물체의 색', en: 'Color of objects', ja: '物体の色', 'zh-Hans': '物体的颜色', es: 'El color de los objetos', fr: 'La couleur des objets', id: 'Warna benda', de: 'Die Farbe von Gegenständen', 'pt-BR': 'A cor dos objetos', vi: 'Màu sắc của vật', it: 'Il colore degli oggetti', tr: 'Cisimlerin rengi', 'zh-Hant': '物體的顏色', th: 'สีของวัตถุ', ru: 'Цвет предметов' },
  { slug: 'rainbow', ko: '무지개', en: 'Rainbows', ja: '虹', 'zh-Hans': '彩虹', es: 'El arcoíris', fr: 'L’arc-en-ciel', id: 'Pelangi', de: 'Der Regenbogen', 'pt-BR': 'O arco-íris', vi: 'Cầu vồng', it: 'L’arcobaleno', tr: 'Gökkuşağı', 'zh-Hant': '彩虹', th: 'รุ้งกินน้ำ', ru: 'Радуга' },
  { slug: 'total-internal-reflection', ko: '전반사와 광섬유', en: 'Total internal reflection', ja: '全反射と光ファイバー', 'zh-Hans': '全反射与光纤', es: 'Reflexión interna total y fibra óptica', fr: 'Réflexion totale et fibre optique', id: 'Pemantulan sempurna dan serat optik', de: 'Totalreflexion und Glasfaser', 'pt-BR': 'Reflexão total e fibra óptica', vi: 'Phản xạ toàn phần và sợi quang', it: 'Riflessione totale e fibra ottica', tr: 'Tam yansıma ve fiber optik', 'zh-Hant': '全反射與光纖', th: 'การสะท้อนกลับหมดและใยแก้วนำแสง', ru: 'Полное внутреннее отражение и оптоволокно' },
  { slug: 'color-vision', ko: '눈이 색을 보는 원리', en: 'How the eye sees color', ja: '目が色を見るしくみ', 'zh-Hans': '眼睛如何看见颜色', es: 'Cómo ve el ojo los colores', fr: 'Comment l’œil voit les couleurs', id: 'Cara mata melihat warna', de: 'Wie das Auge Farben sieht', 'pt-BR': 'Como o olho vê as cores', vi: 'Mắt nhìn thấy màu sắc như thế nào', it: 'Come l’occhio vede i colori', tr: 'Göz renkleri nasıl görür', 'zh-Hant': '眼睛如何看見顏色', th: 'ตามองเห็นสีได้อย่างไร', ru: 'Как глаз видит цвет' },
  { slug: 'scattering', ko: '빛의 산란', en: 'Scattering of light', ja: '光の散乱', 'zh-Hans': '光的散射', es: 'Difusión de la luz', fr: 'Diffusion de la lumière', id: 'Hamburan cahaya', de: 'Streuung des Lichts', 'pt-BR': 'Espalhamento da luz', vi: 'Tán xạ ánh sáng', it: 'Diffusione della luce', tr: 'Işığın saçılması', 'zh-Hant': '光的散射', th: 'การกระเจิงของแสง', ru: 'Рассеяние света' },
  { slug: 'curved-mirrors', ko: '오목거울과 볼록거울', en: 'Concave and convex mirrors', ja: '凹面鏡と凸面鏡', 'zh-Hans': '凹面镜与凸面镜', es: 'Espejos cóncavos y convexos', fr: 'Miroirs concaves et convexes', id: 'Cermin cekung dan cembung', de: 'Hohlspiegel und Wölbspiegel', 'pt-BR': 'Espelhos côncavos e convexos', vi: 'Gương cầu lõm và gương cầu lồi', it: 'Specchi concavi e convessi', tr: 'Çukur ve tümsek aynalar', 'zh-Hant': '凹面鏡與凸面鏡', th: 'กระจกเว้าและกระจกนูน', ru: 'Вогнутые и выпуклые зеркала' },
  { slug: 'eclipses', ko: '일식과 월식', en: 'Solar and lunar eclipses', ja: '日食と月食', 'zh-Hans': '日食和月食', es: 'Eclipses solares y lunares', fr: 'Éclipses solaires et lunaires', id: 'Gerhana matahari dan bulan', de: 'Sonnen- und Mondfinsternis', 'pt-BR': 'Eclipses solares e lunares', vi: 'Nhật thực và nguyệt thực', it: 'Eclissi solari e lunari', tr: 'Güneş ve Ay tutulması', 'zh-Hant': '日食與月食', th: 'สุริยุปราคาและจันทรุปราคา', ru: 'Солнечные и лунные затмения' },
  { slug: 'speed-of-light', ko: '빛의 속도', en: 'The speed of light', ja: '光の速さ', 'zh-Hans': '光速', es: 'La velocidad de la luz', fr: 'La vitesse de la lumière', id: 'Kecepatan cahaya', de: 'Die Lichtgeschwindigkeit', 'pt-BR': 'A velocidade da luz', vi: 'Tốc độ ánh sáng', it: 'La velocità della luce', tr: 'Işık hızı', 'zh-Hant': '光速', th: 'ความเร็วแสง', ru: 'Скорость света' },
  { slug: 'interference', ko: '빛의 간섭', en: 'Interference of light', ja: '光の干渉', 'zh-Hans': '光的干涉', es: 'La interferencia de la luz', fr: 'Les interférences lumineuses', id: 'Interferensi cahaya', de: 'Interferenz des Lichts', 'pt-BR': 'A interferência da luz', vi: 'Giao thoa ánh sáng', it: 'L’interferenza della luce', tr: 'Işığın girişimi', 'zh-Hant': '光的干涉', th: 'การแทรกสอดของแสง', ru: 'Интерференция света' },
];

/**
 * 학습지·오늘의 퍼즐 섹션이 있는 언어. 2026-12-03 사용자 요청(「일본어 중국어는 없는 것들도 있네. 채워」)으로
 * 일본어·중국어를, 같은 날 「스페인어, 프랑스어」 요청으로 es·fr을 더했다. 학습지는 `text`에 그 언어가 있는 것만 만든다(worksheet-page.mjs `wsLangsOf`).
 */
export const LEARN_LANGS = ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'];

/**
 * 개념 페이지(`/learn/`)가 있는 언어.
 * 일본어·중국어는 2026-11-24 AI 답변 기록에서 「光の反射 わかりやすく」「光的反射 简单解释」에 우리 페이지가
 * 없어서 개념 페이지부터 연다. 개념마다 `learn/<slug>.mjs`의 `langs`에 있는 언어만 만든다.
 */
export const CONCEPT_LANGS = ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr', 'id', 'de', 'pt-BR', 'vi', 'it', 'tr', 'zh-Hant', 'th', 'ru'];

export const learnPath = (l, slug) => `${prefix(l)}/learn/${slug ? `${slug}/` : ''}`;
export const worksheetsPath = (l, slug) => `${prefix(l)}/worksheets/${slug ? `${slug}/` : ''}`;
export const docPath = (l, slug) => `${prefix(l)}/${slug}.html`;
export const aboutPath = (l) => `${prefix(l)}/about/`;
/** 체험판 페이지(play-page.mjs). 언어마다 하나, 한국어는 /play/. */
export const playPath = (l) => `${prefix(l)}/play/`;
export const dailyPath = (l, date) => `${prefix(l)}/daily/${date ? `${date}/` : ''}`;

/**
 * 주 메뉴. 모든 페이지에서 같은 순서다(WCAG 3.2.3). `key`는 페이지가 넘기는 `section`과
 * 맞춰 현재 섹션을 표시한다. 개념·학습지가 없는 언어의 「배우기」는 그 언어의 교사용 안내
 * 글(일곱 챕터 원리)로 보낸다. 2026-12-03부터 네 언어 모두 개념·학습지·오늘의 퍼즐이 있어 메뉴가 같다.
 */
export function navItems(lang) {
  const u = UI[lang];
  const hasLearn = LEARN_LANGS.includes(lang);
  return [
    { key: 'learn', name: u.learn, href: CONCEPT_LANGS.includes(lang) ? learnPath(lang) : `${prefix(lang)}/optics/` },
    ...(hasLearn ? [{ key: 'worksheets', name: u.worksheets, href: worksheetsPath(lang) }] : []),
    ...(hasLearn ? [{ key: 'daily', name: u.daily, href: dailyPath(lang) }] : []),
    { key: 'play', name: u.play, href: playPath(lang) },
    { key: 'app', name: u.app, href: homeOf(lang) },
  ];
}

/*
  에이드리븐 패밀리 사이트(사용자 결정 2026-11-10: 바닥글 + 소개 페이지).

  한국 사이트 관례인 「Family Site」 드롭다운은 쓰지 않는다. 고르자마자 이동하면 WCAG 3.2.2
  위반 소지가 있고 선택지를 숨긴다. 펼친 링크 목록으로 둔다. 이름과 설명은 각 서비스가 자기
  페이지에 쓴 말에서 가져왔다(2026-11-10 확인). 하루연산·해빗리는 한국어 서비스라 다른 언어
  페이지에서는 이름을 한국어 그대로(lang="ko") 두고 「한국어」라고 밝힌다. 템플로는 언어별
  경로가 있다. 2026-12-08 사용자 요청으로 브랜드메리디언(한국어 서비스)과 Valence(웹은 영어만)를,
  같은 날 세계 역사 지도(한국어, 영어 페이지는 아직 미리보기)를 더했다.
  Valence는 아직 자체 도메인이 없어 Firebase 주소를 그대로 쓴다.

  유입은 받는 쪽 분석에서 센다(이 사이트에는 분석이 없다). 주소에 개인정보는 넣지 않는다.
    utm_source=prism · utm_medium=referral · utm_campaign=family · utm_content=footer|about
*/
export const FAMILY = [
  {
    key: 'harumath',
    name: { ko: '하루연산' },
    host: 'harumath.kr',
    url: () => 'https://harumath.kr/',
    koOnly: true,
    desc: {
      ko: '아이 맞춤 연산 문제지를 매번 새로 만들어 주는 무료 서비스. 초1~6',
      en: 'Free arithmetic worksheets made fresh for each child, grades 1 to 6',
      ja: '子どもに合わせた計算プリントを毎回新しく作る無料サービス（小1〜6）',
      'zh-Hans': '每次为孩子新出一份计算练习的免费服务（小学 1 至 6 年级）',
      es: 'Fichas de cálculo gratuitas, nuevas cada vez y a la medida de cada niño, de 1.º a 6.º de primaria',
      fr: 'Fiches de calcul gratuites, nouvelles à chaque fois et adaptées à chaque enfant, du CP au CM2 et en 6e',
      id: 'Lembar latihan berhitung gratis yang dibuat baru setiap kali, disesuaikan untuk tiap anak, kelas 1 sampai 6 SD',
      de: 'Kostenlose Rechen-Arbeitsblätter, jedes Mal neu und passend für jedes Kind, Klasse 1 bis 6',
      'pt-BR': 'Atividades de cálculo gratuitas, novas a cada vez e sob medida para cada criança, do 1º ao 6º ano',
      vi: 'Phiếu bài tập tính toán miễn phí, mỗi lần một bộ mới và vừa sức từng em, lớp 1 đến lớp 6',
      it: 'Schede di calcolo gratuite, nuove ogni volta e su misura per ogni bambino, dalla prima alla quinta primaria e alla prima media',
      tr: 'Her seferinde yeniden hazırlanan, her çocuğa göre ayarlanmış ücretsiz hesaplama çalışma kâğıtları (1. sınıftan 6. sınıfa)',
      'zh-Hant': '每次為孩子重新出題、依程度調整的免費計算練習單（國小 1 至 6 年級）',
      th: 'ใบงานฝึกคิดเลขฟรี ที่สร้างใหม่ทุกครั้งให้เหมาะกับเด็กแต่ละคน (ป.1–ป.6)',
      ru: 'Бесплатные листы с примерами на счёт, которые каждый раз создаются заново под ребёнка (1–6 классы)',
    },
  },
  {
    key: 'habitly',
    name: { ko: '해빗리 Habitly' },
    host: 'habitly.kr',
    url: () => 'https://habitly.kr/',
    koOnly: true,
    desc: {
      ko: '가입 없이 바로 쓰는 쉬운 습관 도장 앱',
      en: 'A simple habit stamp app you can use without signing up',
      ja: '会員登録なしですぐ使える、かんたんな習慣スタンプアプリ',
      'zh-Hans': '无需注册即可使用的简单习惯打卡应用',
      es: 'Una app sencilla de sellos de hábitos que se usa sin registrarse',
      fr: 'Une appli simple de tampons d’habitudes, sans inscription',
      id: 'Aplikasi stempel kebiasaan yang sederhana, bisa langsung dipakai tanpa mendaftar',
      de: 'Eine einfache Gewohnheits-Stempel-App, ganz ohne Anmeldung',
      'pt-BR': 'Um app simples de carimbos de hábitos, sem precisar se cadastrar',
      vi: 'Ứng dụng đóng dấu thói quen đơn giản, dùng ngay mà không cần đăng ký',
      it: 'Una semplice app di timbri per le abitudini, da usare senza registrarsi',
      tr: 'Kayıt olmadan hemen kullanabileceğin basit bir alışkanlık damgası uygulaması',
      'zh-Hant': '不用註冊就能馬上使用的簡單習慣蓋章應用程式',
      th: 'แอปสะสมแสตมป์นิสัยแบบเรียบง่าย ใช้ได้ทันทีโดยไม่ต้องสมัครสมาชิก',
      ru: 'Простое приложение со штампами для привычек: можно пользоваться сразу, без регистрации',
    },
  },
  {
    key: 'templo',
    name: { ko: '템플로', en: 'Templo', ja: 'Templo', 'zh-Hans': 'Templo', es: 'Templo', fr: 'Templo', id: 'Templo', de: 'Templo', 'pt-BR': 'Templo', vi: 'Templo', it: 'Templo', tr: 'Templo', 'zh-Hant': 'Templo', th: 'Templo', ru: 'Templo' },
    host: 'templo.kr',
    url: (l) => `https://templo.kr/${{ ko: 'ko', en: 'en', ja: 'ja', 'zh-Hans': 'zh-CN', es: 'en', fr: 'en', id: 'en', de: 'en', 'pt-BR': 'en', vi: 'en', it: 'en', tr: 'en', 'zh-Hant': 'en', th: 'en', ru: 'en' }[l]}`,
    koOnly: false,
    desc: {
      ko: '한국 사찰 지도 · 체크인 · 순례',
      en: 'Korean temple map, check-ins and pilgrimages',
      ja: '韓国の寺院マップ・チェックイン・巡礼',
      'zh-Hans': '韩国寺院地图、打卡与巡礼',
      es: 'Mapa de templos de Corea, registros de visita y peregrinaciones (en inglés)',
      fr: 'Carte des temples de Corée, check-ins et pèlerinages (en anglais)',
      id: 'Peta kuil di Korea, check-in, dan ziarah (dalam bahasa Inggris)',
      de: 'Karte der Tempel Koreas, Check-ins und Pilgerwege (auf Englisch)',
      'pt-BR': 'Mapa de templos da Coreia, check-ins e peregrinações (em inglês)',
      vi: 'Bản đồ chùa chiền Hàn Quốc, check-in và hành hương (bằng tiếng Anh)',
      it: 'Mappa dei templi della Corea, check-in e pellegrinaggi (in inglese)',
      tr: 'Kore tapınakları haritası, check-in’ler ve hac yolculukları (İngilizce)',
      'zh-Hant': '韓國寺院地圖、打卡與巡禮(英文)',
      th: 'แผนที่วัดในเกาหลี การเช็กอิน และการจาริกแสวงบุญ (ภาษาอังกฤษ)',
      ru: 'Карта храмов Кореи, отметки посещений и паломничества (на английском)',
    },
  },
  {
    key: 'brandmeridian',
    name: { ko: '브랜드메리디언' },
    host: 'brandmeridian.kr',
    url: () => 'https://brandmeridian.kr/',
    koOnly: true,
    desc: {
      ko: 'ChatGPT·Gemini·네이버 AI 브리핑 등 AI 답변에서 브랜드가 어떻게 언급되는지 측정하고 진단하는 플랫폼',
      en: 'Measures how brands show up in AI answers, from ChatGPT and Gemini to Naver AI Briefing',
      ja: 'ChatGPT・Gemini・NAVER AIブリーフィングなど、AIの回答でブランドがどう語られるかを測定・診断',
      'zh-Hans': '衡量品牌在 ChatGPT、Gemini、Naver AI 简报等 AI 回答中如何被提及，并给出诊断',
      es: 'Mide cómo aparecen las marcas en las respuestas de IA, de ChatGPT y Gemini a Naver AI Briefing',
      fr: 'Mesure la place des marques dans les réponses des IA, de ChatGPT et Gemini à Naver AI Briefing',
      id: 'Mengukur bagaimana merek muncul dalam jawaban AI, dari ChatGPT dan Gemini hingga Naver AI Briefing',
      de: 'Misst, wie Marken in KI-Antworten vorkommen, von ChatGPT und Gemini bis Naver AI Briefing',
      'pt-BR': 'Mede como as marcas aparecem nas respostas de IA, do ChatGPT e Gemini ao Naver AI Briefing',
      vi: 'Đo và chẩn đoán cách thương hiệu xuất hiện trong câu trả lời của AI, từ ChatGPT, Gemini đến Naver AI Briefing',
      it: 'Misura come compaiono i marchi nelle risposte delle IA, da ChatGPT e Gemini a Naver AI Briefing',
      tr: 'Markaların ChatGPT ve Gemini’den Naver AI Briefing’e kadar yapay zekâ yanıtlarında nasıl yer aldığını ölçer',
      'zh-Hant': '衡量品牌在 ChatGPT、Gemini、Naver AI 簡報等 AI 回答中如何被提及，並提供診斷的平台',
      th: 'วัดและวิเคราะห์ว่าแบรนด์ถูกกล่าวถึงอย่างไรในคำตอบของ AI ตั้งแต่ ChatGPT และ Gemini ไปจนถึง Naver AI Briefing',
      ru: 'Платформа, которая измеряет и оценивает, как бренды упоминаются в ответах ИИ: от ChatGPT и Gemini до Naver AI Briefing',
    },
  },
  {
    key: 'valence',
    name: { ko: 'Valence', en: 'Valence', ja: 'Valence', 'zh-Hans': 'Valence', es: 'Valence', fr: 'Valence', id: 'Valence', de: 'Valence', 'pt-BR': 'Valence', vi: 'Valence', it: 'Valence', tr: 'Valence', 'zh-Hant': 'Valence', th: 'Valence', ru: 'Valence' },
    host: 'valence-2b95b.web.app',
    url: () => 'https://valence-2b95b.web.app/',
    koOnly: false,
    desc: {
      ko: '카드 한 장 한 장이 원소인 화학 카드 게임과 매일 화학 문제·학습지(영어)',
      en: 'A chemistry card game where every card is an element, plus daily questions and worksheets',
      ja: 'カード1枚1枚が元素の化学カードゲームと、毎日の化学問題・プリント（英語）',
      'zh-Hans': '每张卡都是一种元素的化学卡牌游戏，另有每日化学题和学习单（英文）',
      es: 'Juego de cartas de química en el que cada carta es un elemento, con preguntas diarias y fichas (en inglés)',
      fr: 'Jeu de cartes de chimie où chaque carte est un élément, avec questions du jour et fiches (en anglais)',
      id: 'Permainan kartu kimia yang setiap kartunya adalah unsur, dengan soal harian dan lembar kerja (dalam bahasa Inggris)',
      de: 'Chemie-Kartenspiel, bei dem jede Karte ein Element ist, mit täglichen Fragen und Arbeitsblättern (auf Englisch)',
      'pt-BR': 'Jogo de cartas de química em que cada carta é um elemento, com perguntas diárias e atividades (em inglês)',
      vi: 'Trò chơi thẻ bài hóa học mà mỗi lá bài là một nguyên tố, kèm câu hỏi hằng ngày và phiếu bài tập (bằng tiếng Anh)',
      it: 'Gioco di carte di chimica in cui ogni carta è un elemento, con domande quotidiane e schede (in inglese)',
      tr: 'Her kartın bir element olduğu kimya kart oyunu; günlük sorular ve çalışma kâğıtları da var (İngilizce)',
      'zh-Hant': '每張卡都是一種元素的化學卡牌遊戲，另有每日化學題與學習單(英文)',
      th: 'เกมการ์ดเคมีที่การ์ดแต่ละใบคือธาตุหนึ่งชนิด พร้อมโจทย์เคมีรายวันและใบงาน (ภาษาอังกฤษ)',
      ru: 'Карточная игра по химии, где каждая карта – химический элемент, а также ежедневные вопросы и рабочие листы (на английском)',
    },
  },
  {
    key: 'worldhistorymap',
    name: { ko: '세계 역사 지도' },
    host: 'worldhistorymap.app',
    url: () => 'https://worldhistorymap.app/',
    koOnly: true,
    desc: {
      ko: '기원전 5000년부터 지금까지 나라들의 영역 변천을 연도 슬라이더와 지구본으로 보는 무료 역사 지도',
      en: 'A free history map: watch borders change from 5000 BCE to today with a year slider and globe',
      ja: '紀元前5000年から現在までの国々の領域の移り変わりを、年スライダーと地球儀で見る無料の歴史地図',
      'zh-Hans': '免费历史地图：用年份滑块和地球仪查看公元前 5000 年至今各国疆域的变迁',
      es: 'Mapa histórico gratuito: los cambios de fronteras desde el 5000 a. C. hasta hoy, con control de año y globo',
      fr: 'Carte historique gratuite : l’évolution des frontières de 5000 av. J.-C. à nos jours, avec curseur d’année et globe',
      id: 'Peta sejarah gratis: lihat perubahan batas wilayah negara dari 5000 SM hingga kini dengan penggeser tahun dan bola dunia',
      de: 'Kostenlose Geschichtskarte: Grenzverläufe von 5000 v. Chr. bis heute, mit Jahresregler und Globus',
      'pt-BR': 'Mapa histórico gratuito: as mudanças de fronteiras de 5000 a.C. até hoje, com controle de ano e globo',
      vi: 'Bản đồ lịch sử miễn phí: xem biên giới các nước thay đổi từ năm 5000 TCN đến nay bằng thanh trượt năm và quả địa cầu',
      it: 'Mappa storica gratuita: i cambiamenti dei confini dal 5000 a.C. a oggi, con cursore degli anni e globo',
      tr: 'Ücretsiz tarih haritası: M.Ö. 5000’den bugüne sınırların değişimini yıl çubuğu ve küreyle izle',
      'zh-Hant': '免費歷史地圖：用年份滑桿和地球儀查看西元前 5000 年至今各國疆域的變遷',
      th: 'แผนที่ประวัติศาสตร์ฟรี ดูการเปลี่ยนแปลงอาณาเขตของประเทศต่าง ๆ ตั้งแต่ 5000 ปีก่อน ค.ศ. จนถึงปัจจุบัน ด้วยแถบเลื่อนปีและลูกโลก',
      ru: 'Бесплатная историческая карта: изменения границ государств с 5000 года до н. э. до наших дней с ползунком года и глобусом',
    },
  },
  {
    key: 'adriven',
    name: { ko: '에이드리븐', en: 'A Driven', ja: 'A Driven', 'zh-Hans': 'A Driven', es: 'A Driven', fr: 'A Driven', id: 'A Driven', de: 'A Driven', 'pt-BR': 'A Driven', vi: 'A Driven', it: 'A Driven', tr: 'A Driven', 'zh-Hant': 'A Driven', th: 'A Driven', ru: 'A Driven' },
    host: 'adriven.co',
    url: () => 'https://adriven.co/',
    koOnly: false,
    desc: {
      ko: '이용자가 직접 제공한 데이터로 마케팅을 돕는 회사 사이트',
      en: 'Company site: marketing built on data people choose to share',
      ja: '会社サイト：利用者が自ら提供するデータでマーケティングを支援',
      'zh-Hans': '公司网站：用用户主动提供的数据做营销',
      es: 'Web de la empresa: marketing basado en datos que las personas deciden compartir',
      fr: 'Site de l’entreprise : un marketing fondé sur les données que chacun choisit de partager',
      id: 'Situs perusahaan: pemasaran berdasarkan data yang dibagikan orang atas pilihan sendiri',
      de: 'Unternehmenswebsite: Marketing mit Daten, die Menschen selbst teilen möchten',
      'pt-BR': 'Site da empresa: marketing baseado em dados que as pessoas escolhem compartilhar',
      vi: 'Trang web công ty: tiếp thị dựa trên dữ liệu do chính người dùng chọn chia sẻ',
      it: 'Sito dell’azienda: marketing basato sui dati che le persone scelgono di condividere',
      tr: 'Şirket sitesi: insanların kendi isteğiyle paylaştığı verilerle pazarlama',
      'zh-Hant': '公司網站：運用使用者主動提供的資料進行行銷',
      th: 'เว็บไซต์ของบริษัท: การตลาดจากข้อมูลที่ผู้ใช้เลือกแบ่งปันเอง',
      ru: 'Сайт компании: маркетинг на данных, которыми люди делятся по собственному желанию',
    },
  },
];

export const familyName = (f, l) => f.name[l] ?? f.name.ko;
/** 이름이 그 페이지 언어가 아니면 lang 속성을 단다(스크린 리더 발음). */
export const familyNameLang = (f, l) => (f.name[l] ? l : 'ko');
export const familyHref = (f, l, content) =>
  `${f.url(l)}?utm_source=prism&amp;utm_medium=referral&amp;utm_campaign=family&amp;utm_content=${content}`;

/*
  회사 정보(바닥글). 한국 웹사이트가 바닥글에 사업자 정보를 적는 관례(전자상거래법의 표시 사항)를
  따르고, 방문자가 「누가 만들었나」를 확인할 수 있게 한다(사용자 요청 2026-11-10: 회사 서비스
  나라면(naramyeon.com) 바닥글을 참고해 사이트 신뢰도를 올린다). 값은 그 바닥글에서 옮겼다.
  ISO 9001은 사용자가 보내 준 인증서 사진(2026-11-10)에서 옮겼다: KS Q ISO 9001:2015 / ISO 9001:2015,
  인증등록번호 QSC6320, 한국국제규격인증원(KIC, 한국인정지원센터 KAB 인정 KAB-QC-36), 유효기간
  2026-11-02 ~ 2029-11-01(만료 전에 갱신 여부를 확인해 고친다), 범위 「AI 솔루션 및 마케팅 애플리케이션
  개발 및 서비스」. 영문 주소는 인증서의 영문 표기를 따른다.

  다른 언어 페이지에서도 법적 표시는 한국어 원문 그대로 둔다(번역한 주소·이름은 공식 표기가 아니다).
  항목 이름만 그 언어로 쓰고, 값에는 lang="ko"를 단다.
*/
export const COMPANY = {
  name: { ko: '에이드리븐 주식회사', en: 'A Driven Inc.', ja: 'A Driven Inc.', 'zh-Hans': 'A Driven Inc.', es: 'A Driven Inc.', fr: 'A Driven Inc.', id: 'A Driven Inc.', de: 'A Driven Inc.', 'pt-BR': 'A Driven Inc.', vi: 'A Driven Inc.', it: 'A Driven Inc.', tr: 'A Driven Inc.', 'zh-Hant': 'A Driven Inc.', th: 'A Driven Inc.', ru: 'A Driven Inc.' },
  ceo: '김완림',
  bizNo: '150-87-01606',
  mailOrderNo: '제2022-서울강남-06176호',
  address: '(06120) 서울시 강남구 봉은사로 125 리스트 빌딩 B218~219호',
  /** 인증서의 영문 주소. 한국어 아닌 페이지에서 쓴다. */
  addressEn: 'Rm. B218, B219, 125 Bongeunsa-ro, Gangnam-gu, Seoul 06120, Republic of Korea',
  phone: '02-6274-0420',
  phoneIntl: '+82-2-6274-0420',
  email: 'info@adriven.co',
  /** 공정거래위원회 통신판매사업자 정보 공개 페이지(사업자정보 확인). 한국어 관례라 한국어에만 단다. */
  ftc: 'https://www.ftc.go.kr/bizCommPop.do?wrkr_no=1508701606',
  certs: [
    {
      key: 'mainbiz',
      ko: '메인비즈 인증(경영혁신형 중소기업)',
      en: 'Main-Biz certified (management innovation SME, Korea)',
      ja: 'メインビズ認証（経営革新型中小企業、韓国）',
      'zh-Hans': 'Main-Biz 认证（韩国经营创新型中小企业）',
      es: 'Certificación Main-Biz (pyme de innovación en gestión, Corea)',
      fr: 'Certification Main-Biz (PME innovante en gestion, Corée)',
      id: 'Bersertifikat Main-Biz (UKM inovasi manajemen, Korea)',
      de: 'Main-Biz-zertifiziert (KMU mit Managementinnovation, Korea)',
      'pt-BR': 'Certificação Main-Biz (PME de inovação em gestão, Coreia)',
      vi: 'Chứng nhận Main-Biz (doanh nghiệp vừa và nhỏ đổi mới quản trị, Hàn Quốc)',
      it: 'Certificazione Main-Biz (PMI innovativa nella gestione, Corea)',
      tr: 'Main-Biz sertifikalı (yönetim yeniliği odaklı KOBİ, Kore)',
      'zh-Hant': 'Main-Biz 認證（韓國經營創新型中小企業）',
      th: 'ได้รับการรับรอง Main-Biz (SME ด้านนวัตกรรมการบริหาร เกาหลี)',
      ru: 'Сертификат Main-Biz (малое и среднее предприятие с инновациями в управлении, Корея)',
    },
    {
      key: 'innobiz',
      ko: '이노비즈 인증(기술혁신형 중소기업)',
      en: 'Inno-Biz certified (technology innovation SME, Korea)',
      ja: 'イノビズ認証（技術革新型中小企業、韓国）',
      'zh-Hans': 'Inno-Biz 认证（韩国技术创新型中小企业）',
      es: 'Certificación Inno-Biz (pyme de innovación tecnológica, Corea)',
      fr: 'Certification Inno-Biz (PME innovante en technologie, Corée)',
      id: 'Bersertifikat Inno-Biz (UKM inovasi teknologi, Korea)',
      de: 'Inno-Biz-zertifiziert (KMU mit Technologieinnovation, Korea)',
      'pt-BR': 'Certificação Inno-Biz (PME de inovação tecnológica, Coreia)',
      vi: 'Chứng nhận Inno-Biz (doanh nghiệp vừa và nhỏ đổi mới công nghệ, Hàn Quốc)',
      it: 'Certificazione Inno-Biz (PMI innovativa nella tecnologia, Corea)',
      tr: 'Inno-Biz sertifikalı (teknoloji yeniliği odaklı KOBİ, Kore)',
      'zh-Hant': 'Inno-Biz 認證（韓國技術創新型中小企業）',
      th: 'ได้รับการรับรอง Inno-Biz (SME ด้านนวัตกรรมเทคโนโลยี เกาหลี)',
      ru: 'Сертификат Inno-Biz (малое и среднее предприятие с технологическими инновациями, Корея)',
    },
    {
      key: 'iso9001',
      ko: 'ISO 9001:2015 인증(품질경영시스템)',
      en: 'ISO 9001:2015 certified (quality management system)',
      ja: 'ISO 9001:2015認証（品質マネジメントシステム）',
      'zh-Hans': 'ISO 9001:2015 认证（质量管理体系）',
      es: 'Certificación ISO 9001:2015 (sistema de gestión de la calidad)',
      fr: 'Certification ISO 9001:2015 (système de management de la qualité)',
      id: 'Bersertifikat ISO 9001:2015 (sistem manajemen mutu)',
      de: 'Zertifiziert nach ISO 9001:2015 (Qualitätsmanagementsystem)',
      'pt-BR': 'Certificação ISO 9001:2015 (sistema de gestão da qualidade)',
      vi: 'Chứng nhận ISO 9001:2015 (hệ thống quản lý chất lượng)',
      it: 'Certificazione ISO 9001:2015 (sistema di gestione per la qualità)',
      tr: 'ISO 9001:2015 sertifikalı (kalite yönetim sistemi)',
      'zh-Hant': 'ISO 9001:2015 認證（品質管理系統）',
      th: 'ได้รับการรับรอง ISO 9001:2015 (ระบบการจัดการคุณภาพ)',
      ru: 'Сертификат ISO 9001:2015 (система менеджмента качества)',
      /** 인증 세부. 바닥글에 작은 글씨로, JSON-LD Certification에 그대로. 인증번호 칸은 `certNo`다(`id`는 인도네시아어 이름 칸과 겹친다, 2026-12-08). */
      certNo: 'QSC6320',
      issuer: { ko: '한국국제규격인증원(KIC)', en: 'Korea International Standards Certification (KIC)' },
      validFrom: '2026-11-02',
      expires: '2029-11-01',
      scope: {
        ko: 'AI 솔루션 및 마케팅 애플리케이션 개발 및 서비스',
        en: 'Development and service of AI solutions and marketing applications',
      },
      detail: {
        ko: 'ISO 9001:2015 인증번호 QSC6320 · 한국국제규격인증원(KIC) · 유효기간 2026.11.02~2029.11.01 · 범위: AI 솔루션 및 마케팅 애플리케이션 개발 및 서비스',
        en: 'ISO 9001:2015 certificate no. QSC6320 · Korea International Standards Certification (KIC) · valid 2 November 2026 to 1 November 2029 · scope: development and service of AI solutions and marketing applications',
        ja: 'ISO 9001:2015 認証番号 QSC6320・韓国国際規格認証院（KIC）・有効期間 2026年11月2日〜2029年11月1日・範囲：AIソリューションおよびマーケティングアプリケーションの開発とサービス',
        'zh-Hans': 'ISO 9001:2015 证书编号 QSC6320 · 韩国国际规格认证院（KIC） · 有效期 2026年11月2日至2029年11月1日 · 范围：AI 解决方案及营销应用的开发与服务',
        es: 'ISO 9001:2015, certificado n.º QSC6320 · Korea International Standards Certification (KIC) · válido del 2 de noviembre de 2026 al 1 de noviembre de 2029 · alcance: desarrollo y servicio de soluciones de IA y aplicaciones de marketing',
        fr: 'ISO 9001:2015, certificat n° QSC6320 · Korea International Standards Certification (KIC) · valable du 2 novembre 2026 au 1er novembre 2029 · périmètre : développement et exploitation de solutions d’IA et d’applications marketing',
        id: 'ISO 9001:2015, sertifikat no. QSC6320 · Korea International Standards Certification (KIC) · berlaku 2 November 2026 sampai 1 November 2029 · ruang lingkup: pengembangan dan layanan solusi AI serta aplikasi pemasaran',
        de: 'ISO 9001:2015, Zertifikat Nr. QSC6320 · Korea International Standards Certification (KIC) · gültig vom 2. November 2026 bis 1. November 2029 · Geltungsbereich: Entwicklung und Betrieb von KI-Lösungen und Marketing-Anwendungen',
        'pt-BR': 'ISO 9001:2015, certificado nº QSC6320 · Korea International Standards Certification (KIC) · válido de 2 de novembro de 2026 a 1º de novembro de 2029 · escopo: desenvolvimento e serviço de soluções de IA e aplicativos de marketing',
        vi: 'ISO 9001:2015, chứng chỉ số QSC6320 · Korea International Standards Certification (KIC) · có hiệu lực từ ngày 2 tháng 11 năm 2026 đến ngày 1 tháng 11 năm 2029 · phạm vi: phát triển và cung cấp dịch vụ giải pháp AI và ứng dụng tiếp thị',
        it: 'ISO 9001:2015, certificato n. QSC6320 · Korea International Standards Certification (KIC) · valido dal 2 novembre 2026 al 1º novembre 2029 · ambito: sviluppo ed erogazione di soluzioni di IA e applicazioni di marketing',
        tr: 'ISO 9001:2015, sertifika no. QSC6320 · Korea International Standards Certification (KIC) · geçerlilik: 2 Kasım 2026 – 1 Kasım 2029 · kapsam: yapay zekâ çözümlerinin ve pazarlama uygulamalarının geliştirilmesi ve hizmete sunulması',
        'zh-Hant': 'ISO 9001:2015 證書編號 QSC6320 · 韓國國際規格認證院（KIC） · 有效期 2026年11月2日至2029年11月1日 · 範圍：AI 解決方案及行銷應用程式的開發與服務',
        th: 'ISO 9001:2015 เลขที่ใบรับรอง QSC6320 · Korea International Standards Certification (KIC) · มีผลตั้งแต่ 2 พฤศจิกายน 2026 ถึง 1 พฤศจิกายน 2029 · ขอบเขต: การพัฒนาและให้บริการโซลูชัน AI และแอปพลิเคชันการตลาด',
        ru: 'ISO 9001:2015, сертификат № QSC6320 · Korea International Standards Certification (KIC) · действует с 2 ноября 2026 года по 1 ноября 2029 года · область сертификации: разработка и обслуживание ИИ-решений и маркетинговых приложений',
      },
    },
  ],
};

/** 회사 정보 항목 이름. */
export const COMPANY_UI = {
  ko: { info: '회사 정보', ceo: '대표자', bizNo: '사업자등록번호', mailOrderNo: '통신판매업신고번호', address: '주소', phone: '전화', email: '고객문의', ftc: '사업자정보 확인', certs: '인증' },
  en: { info: 'Company information', ceo: 'CEO', bizNo: 'Business registration no.', mailOrderNo: 'Mail-order business reg. no.', address: 'Address', phone: 'Phone', email: 'Contact', ftc: '', certs: 'Certifications' },
  ja: { info: '会社情報', ceo: '代表者', bizNo: '事業者登録番号', mailOrderNo: '通信販売業申告番号', address: '所在地', phone: '電話', email: 'お問い合わせ', ftc: '', certs: '認証' },
  'zh-Hans': { info: '公司信息', ceo: '代表', bizNo: '企业登记号', mailOrderNo: '通信销售业申报号', address: '地址', phone: '电话', email: '咨询', ftc: '', certs: '认证' },
  es: { info: 'Información de la empresa', ceo: 'Director general', bizNo: 'N.º de registro mercantil (Corea)', mailOrderNo: 'N.º de registro de venta a distancia (Corea)', address: 'Dirección', phone: 'Teléfono', email: 'Contacto', ftc: '', certs: 'Certificaciones' },
  fr: { info: 'Informations sur l’entreprise', ceo: 'Directeur général', bizNo: 'N° d’immatriculation (Corée)', mailOrderNo: 'N° de déclaration de vente à distance (Corée)', address: 'Adresse', phone: 'Téléphone', email: 'Contact', ftc: '', certs: 'Certifications' },
  id: { info: 'Informasi perusahaan', ceo: 'Direktur utama', bizNo: 'No. registrasi usaha (Korea)', mailOrderNo: 'No. registrasi penjualan jarak jauh (Korea)', address: 'Alamat', phone: 'Telepon', email: 'Kontak', ftc: '', certs: 'Sertifikasi' },
  de: { info: 'Angaben zum Unternehmen', ceo: 'Geschäftsführer', bizNo: 'Unternehmensregisternr. (Korea)', mailOrderNo: 'Registriernr. Versandhandel (Korea)', address: 'Anschrift', phone: 'Telefon', email: 'Kontakt', ftc: '', certs: 'Zertifizierungen' },
  'pt-BR': { info: 'Informações da empresa', ceo: 'Diretor-presidente', bizNo: 'Nº de registro empresarial (Coreia)', mailOrderNo: 'Nº de registro de venda a distância (Coreia)', address: 'Endereço', phone: 'Telefone', email: 'Contato', ftc: '', certs: 'Certificações' },
  vi: { info: 'Thông tin công ty', ceo: 'Người đại diện', bizNo: 'Số đăng ký kinh doanh (Hàn Quốc)', mailOrderNo: 'Số đăng ký bán hàng từ xa (Hàn Quốc)', address: 'Địa chỉ', phone: 'Điện thoại', email: 'Liên hệ', ftc: '', certs: 'Chứng nhận' },
  it: { info: 'Informazioni sull’azienda', ceo: 'Amministratore delegato', bizNo: 'N. di registrazione dell’impresa (Corea)', mailOrderNo: 'N. di registrazione per la vendita a distanza (Corea)', address: 'Indirizzo', phone: 'Telefono', email: 'Contatti', ftc: '', certs: 'Certificazioni' },
  tr: { info: 'Şirket bilgileri', ceo: 'Genel müdür', bizNo: 'İşletme kayıt no. (Kore)', mailOrderNo: 'Uzaktan satış kayıt no. (Kore)', address: 'Adres', phone: 'Telefon', email: 'İletişim', ftc: '', certs: 'Sertifikalar' },
  'zh-Hant': { info: '公司資訊', ceo: '代表人', bizNo: '企業登記號碼（韓國）', mailOrderNo: '通信販賣業申報號碼（韓國）', address: '地址', phone: '電話', email: '洽詢', ftc: '', certs: '認證' },
  th: { info: 'ข้อมูลบริษัท', ceo: 'ผู้แทนบริษัท', bizNo: 'เลขทะเบียนธุรกิจ (เกาหลี)', mailOrderNo: 'เลขที่จดแจ้งธุรกิจขายทางไกล (เกาหลี)', address: 'ที่อยู่', phone: 'โทรศัพท์', email: 'ติดต่อ', ftc: '', certs: 'การรับรอง' },
  ru: { info: 'Сведения о компании', ceo: 'Руководитель', bizNo: 'Регистрационный номер предприятия (Корея)', mailOrderNo: 'Номер уведомления о дистанционной торговле (Корея)', address: 'Адрес', phone: 'Телефон', email: 'Связь', ftc: '', certs: 'Сертификаты' },
};
