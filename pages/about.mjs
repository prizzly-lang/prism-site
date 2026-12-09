/**
 * `/about/`: 에이드리븐 소개와 패밀리 서비스(사용자 결정 2026-11-10: 바닥글 + 소개 페이지).
 * 바닥글에서만 연결한다(주 메뉴에 두지 않는다. 운영 주체 소개는 방문 목적이 아니다).
 *
 * 회사 소개는 확인한 사실만 쓴다. 서비스 설명은 각 서비스가 자기 페이지에 쓴 말에서 왔다
 * (`site.mjs`의 FAMILY). 링크는 서비스 이름 하나만(카드 전체를 링크로 만들지 않는다:
 * 스크린 리더가 카드 글 전체를 링크 이름으로 읽는다).
 *
 * 2026-12-03: 스페인어·프랑스어를 더했다. 프랑스어는 「연락처 :」처럼 쌍점 앞에 줄바꿈 없는 공백을 둔다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 세 언어는 쌍점 앞에 공백을 두지 않는다.
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다. 세 언어도 쌍점 앞에 공백을 두지 않는다.
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다. 세 언어도 쌍점 앞에 공백을 두지 않는다(「:」는 그대로 반각).
 */

import { ORIGIN, ORG, COMPANY, LANGS, UI, EMAIL, FAMILY, esc, homeOf, aboutPath, familyName, familyNameLang, familyHref } from '../site.mjs';
import { page } from '../ui/page.mjs';

export const ABOUT_UPDATED = '2026-11-26';

const T = {
  ko: {
    title: '에이드리븐',
    sub: 'PRISM을 만든 곳',
    desc: '에이드리븐(A Driven Inc.)은 빛의 퍼즐 게임 PRISM을 만든 회사입니다. 에이드리븐이 만들어 운영하는 서비스를 소개합니다.',
    intro: '에이드리븐(A Driven Inc.)은 PRISM을 만든 회사입니다. 아래는 에이드리븐이 만들어 운영하는 서비스입니다. 이름을 누르면 그 서비스의 사이트로 갑니다.',
    servicesH: '에이드리븐이 만든 서비스',
    prismDesc: '빛을 접어 결정을 밝히는 퍼즐 게임과, 빛을 배우는 학습 자료',
    current: '지금 보고 있는 사이트',
    contactH: '연락처',
    contact: 'PRISM에 관한 문의',
  },
  en: {
    title: 'A Driven',
    sub: 'The company behind PRISM',
    desc: 'A Driven Inc. is the company that makes PRISM, the light puzzle game. Here are the services A Driven builds and runs.',
    intro: 'A Driven Inc. (에이드리븐) is the company that makes PRISM. Below are the services A Driven builds and runs. Select a name to visit that service.',
    servicesH: 'Services by A Driven',
    prismDesc: 'A light puzzle game, and learning material about light',
    current: 'You are here',
    contactH: 'Contact',
    contact: 'Questions about PRISM',
  },
  ja: {
    title: 'A Driven',
    sub: 'PRISMをつくった会社',
    desc: 'A Driven Inc.（에이드리븐）は光のパズルゲームPRISMをつくった会社です。A Drivenがつくり運営しているサービスを紹介します。',
    intro: 'A Driven Inc.（에이드리븐）はPRISMをつくった会社です。以下はA Drivenがつくり運営しているサービスです。名前を選ぶとそのサービスのサイトへ移動します。',
    servicesH: 'A Driven のサービス',
    prismDesc: '光を折って結晶を灯すパズルゲームと、光を学ぶ教材',
    current: 'いま見ているサイト',
    contactH: 'お問い合わせ',
    contact: 'PRISMについてのお問い合わせ',
  },
  'zh-Hans': {
    title: 'A Driven',
    sub: '制作 PRISM 的公司',
    desc: 'A Driven Inc.（에이드리븐）是制作光线解谜游戏 PRISM 的公司。这里介绍 A Driven 制作并运营的服务。',
    intro: 'A Driven Inc.（에이드리븐）是制作 PRISM 的公司。以下是 A Driven 制作并运营的服务。选择名称即可前往该服务的网站。',
    servicesH: 'A Driven 的服务',
    prismDesc: '折转光线、点亮结晶的解谜游戏，以及学习光的资料',
    current: '你正在浏览的网站',
    contactH: '联系',
    contact: '关于 PRISM 的问题',
  },
  es: {
    title: 'A Driven',
    sub: 'La empresa que hace PRISM',
    desc: 'A Driven Inc. es la empresa que hace PRISM, el juego de puzles de luz. Aquí presentamos los servicios que A Driven crea y gestiona.',
    intro: 'A Driven Inc. es la empresa coreana que hace PRISM. Estos son los servicios que A Driven crea y gestiona. Elige un nombre para ir a la web de ese servicio.',
    servicesH: 'Servicios de A Driven',
    prismDesc: 'Un juego de puzles de luz y material para aprender sobre la luz',
    current: 'Estás aquí',
    contactH: 'Contacto',
    contact: 'Preguntas sobre PRISM',
  },
  fr: {
    title: 'A Driven',
    sub: 'L’entreprise derrière PRISM',
    desc: 'A Driven Inc. est l’entreprise qui crée PRISM, le jeu de puzzle de lumière. Voici les services qu’A Driven conçoit et exploite.',
    intro: 'A Driven Inc. est l’entreprise coréenne qui crée PRISM. Voici les services qu’A Driven conçoit et exploite. Sélectionnez un nom pour accéder au site du service.',
    servicesH: 'Services d’A Driven',
    prismDesc: 'Un jeu de puzzle de lumière et des ressources pour découvrir la lumière',
    current: 'Vous êtes ici',
    contactH: 'Contact',
    contact: 'Questions sur PRISM',
  },
  id: {
    title: 'A Driven',
    sub: 'Perusahaan di balik PRISM',
    desc: 'A Driven Inc. adalah perusahaan yang membuat PRISM, game puzzle cahaya. Berikut layanan yang dibuat dan dikelola oleh A Driven.',
    intro: 'A Driven Inc. adalah perusahaan Korea yang membuat PRISM. Berikut layanan yang dibuat dan dikelola oleh A Driven. Pilih sebuah nama untuk membuka situs layanan tersebut.',
    servicesH: 'Layanan dari A Driven',
    prismDesc: 'Game puzzle cahaya dan materi untuk belajar tentang cahaya',
    current: 'Kamu ada di sini',
    contactH: 'Kontak',
    contact: 'Pertanyaan tentang PRISM',
  },
  de: {
    title: 'A Driven',
    sub: 'Das Unternehmen hinter PRISM',
    desc: 'A Driven Inc. ist das Unternehmen, das PRISM entwickelt, das Lichtpuzzlespiel. Hier stellen wir die Dienste vor, die A Driven entwickelt und betreibt.',
    intro: 'A Driven Inc. ist das koreanische Unternehmen, das PRISM entwickelt. Hier sind die Dienste, die A Driven entwickelt und betreibt. Wähle einen Namen, um zur Website des jeweiligen Dienstes zu gelangen.',
    servicesH: 'Dienste von A Driven',
    prismDesc: 'Ein Lichtpuzzlespiel und Lernmaterial über Licht',
    current: 'Du bist hier',
    contactH: 'Kontakt',
    contact: 'Fragen zu PRISM',
  },
  'pt-BR': {
    title: 'A Driven',
    sub: 'A empresa por trás do PRISM',
    desc: 'A Driven Inc. é a empresa que faz o PRISM, o jogo de quebra-cabeça de luz. Aqui apresentamos os serviços que a A Driven cria e mantém.',
    intro: 'A Driven Inc. é a empresa coreana que faz o PRISM. Estes são os serviços que a A Driven cria e mantém. Escolha um nome para ir ao site desse serviço.',
    servicesH: 'Serviços da A Driven',
    prismDesc: 'Um jogo de quebra-cabeça de luz e material para aprender sobre a luz',
    current: 'Você está aqui',
    contactH: 'Contato',
    contact: 'Perguntas sobre o PRISM',
  },
  vi: {
    title: 'A Driven',
    sub: 'Công ty đứng sau PRISM',
    desc: 'A Driven Inc. là công ty làm ra PRISM, trò chơi giải đố ánh sáng. Dưới đây là các dịch vụ do A Driven xây dựng và vận hành.',
    intro: 'A Driven Inc. là công ty Hàn Quốc làm ra PRISM. Dưới đây là các dịch vụ do A Driven xây dựng và vận hành. Chọn một cái tên để mở trang của dịch vụ đó.',
    servicesH: 'Các dịch vụ của A Driven',
    prismDesc: 'Một trò chơi giải đố ánh sáng và tài liệu để tìm hiểu về ánh sáng',
    current: 'Bạn đang ở đây',
    contactH: 'Liên hệ',
    contact: 'Câu hỏi về PRISM',
  },
  it: {
    title: 'A Driven',
    sub: 'L’azienda dietro PRISM',
    desc: 'A Driven Inc. è l’azienda che crea PRISM, il puzzle di luce. Qui trovi i servizi che A Driven realizza e gestisce.',
    intro: 'A Driven Inc. è l’azienda coreana che crea PRISM. Questi sono i servizi che A Driven realizza e gestisce. Scegli un nome per aprire il sito di quel servizio.',
    servicesH: 'I servizi di A Driven',
    prismDesc: 'Un puzzle di luce e materiali per imparare la luce',
    current: 'Sei qui',
    contactH: 'Contatti',
    contact: 'Domande su PRISM',
  },
  tr: {
    title: 'A Driven',
    sub: 'PRISM’in arkasındaki şirket',
    desc: 'A Driven Inc., ışık bulmacası PRISM’i yapan şirkettir. İşte A Driven’ın geliştirip işlettiği hizmetler.',
    intro: 'A Driven Inc., PRISM’i yapan Koreli şirkettir. Aşağıda A Driven’ın geliştirip işlettiği hizmetler var. Bir hizmetin sitesine gitmek için adına dokun.',
    servicesH: 'A Driven’ın hizmetleri',
    prismDesc: 'Bir ışık bulmacası ve ışığı öğrenmek için materyaller',
    current: 'Şu an buradasın',
    contactH: 'İletişim',
    contact: 'PRISM hakkında sorular',
  },
  'zh-Hant': {
    title: 'A Driven',
    sub: '製作 PRISM 的公司',
    desc: 'A Driven Inc.（에이드리븐）是製作光線解謎遊戲 PRISM 的公司。這裡介紹 A Driven 製作並營運的服務。',
    intro: 'A Driven Inc.（에이드리븐）是製作 PRISM 的公司。以下是 A Driven 製作並營運的服務。選擇名稱即可前往該服務的網站。',
    servicesH: 'A Driven 的服務',
    prismDesc: '折轉光線、點亮水晶的解謎遊戲，以及學習光的教材',
    current: '你正在瀏覽的網站',
    contactH: '聯絡',
    contact: '關於 PRISM 的問題',
  },
  th: {
    title: 'A Driven',
    sub: 'บริษัทผู้สร้าง PRISM',
    desc: 'A Driven Inc. (에이드리븐) คือบริษัทที่สร้าง PRISM เกมปริศนาแสง ต่อไปนี้คือบริการที่ A Driven สร้างและดำเนินการ',
    intro: 'A Driven Inc. (에이드리븐) คือบริษัทเกาหลีที่สร้าง PRISM ต่อไปนี้คือบริการที่ A Driven สร้างและดำเนินการ เลือกชื่อเพื่อไปยังเว็บไซต์ของบริการนั้น',
    servicesH: 'บริการของ A Driven',
    prismDesc: 'เกมปริศนาแสงและสื่อสำหรับเรียนรู้เรื่องแสง',
    current: 'เว็บไซต์ที่กำลังเปิดอยู่',
    contactH: 'ติดต่อ',
    contact: 'คำถามเกี่ยวกับ PRISM',
  },
  ru: {
    title: 'A Driven',
    sub: 'Компания, которая делает PRISM',
    desc: 'A Driven Inc. (에이드리븐) – компания, которая делает PRISM, игру-головоломку со светом. Здесь рассказано о сервисах, которые A Driven создаёт и ведёт.',
    intro: 'A Driven Inc. (에이드리븐) – корейская компания, которая делает PRISM. Ниже перечислены сервисы, которые A Driven создаёт и ведёт. Выберите название, чтобы перейти на сайт сервиса.',
    servicesH: 'Сервисы A Driven',
    prismDesc: 'Игра-головоломка со светом и материалы, чтобы изучать свет',
    current: 'Вы сейчас на этом сайте',
    contactH: 'Связь',
    contact: 'Вопросы о PRISM',
  },
};

export function aboutPages() {
  return LANGS.map((lang) => {
    const t = T[lang];
    const u = UI[lang];
    const path = aboutPath(lang);
    const card = (name, desc, extra) =>
      `        <li class="card"><h3>${name}</h3><p>${esc(desc)}</p><p class="card__meta">${extra}</p></li>`;
    const cards = [
      card(`<a href="${homeOf(lang)}">PRISM</a>`, t.prismDesc, `prism.adriven.co · ${esc(t.current)}`),
      ...FAMILY.map((f) => {
        const nl = familyNameLang(f, lang);
        const name = `<a href="${familyHref(f, lang, 'about')}"${nl !== lang ? ` lang="${nl}" hreflang="ko"` : ''}>${esc(familyName(f, lang))}</a>`;
        return card(name, f.desc[lang], `${f.host}${f.koOnly && lang !== 'ko' ? ` · ${esc(u.koOnly)}` : ''}`);
      }),
    ];
    return {
      path,
      updated: ABOUT_UPDATED,
      html: page({
        lang,
        title: `${t.title}: ${t.sub} | PRISM`,
        h1: t.title,
        desc: t.desc,
        path,
        alternates: Object.fromEntries(LANGS.map((l) => [l, aboutPath(l)])),
        crumbs: [[u.home, homeOf(lang)]],
        ld: [{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `${t.title}: ${t.sub}`,
          inLanguage: lang,
          url: ORIGIN + path,
          // 회사의 법적 표시와 인증. 바닥글과 같은 값(site.mjs COMPANY)이다.
          mainEntity: {
            ...ORG,
            legalName: COMPANY.name.ko,
            taxID: COMPANY.bizNo,
            email: COMPANY.email,
            telephone: COMPANY.phoneIntl,
            address: {
              '@type': 'PostalAddress',
              streetAddress: '봉은사로 125 리스트 빌딩 B218~219호',
              addressLocality: '강남구',
              addressRegion: '서울특별시',
              postalCode: '06120',
              addressCountry: 'KR',
            },
            hasCertification: COMPANY.certs.map((c) => ({
              '@type': 'Certification',
              name: c.en,
              ...(c.certNo
                ? {
                    certificationIdentification: c.certNo,
                    issuedBy: { '@type': 'Organization', name: c.issuer.en, alternateName: c.issuer.ko },
                    validFrom: c.validFrom,
                    expires: c.expires,
                    description: c.scope.en,
                  }
                : {}),
            })),
          },
        }],
        main: `      <header class="page-head">
        <h1>${esc(t.title)}</h1>
        <p class="page-head__sub">${esc(t.sub)}</p>
        <p class="lead">${esc(t.intro)}</p>
      </header>
      <section class="section">
        <h2>${esc(t.servicesH)}</h2>
        <ul class="card-list grid" style="--grid-min: 15rem">
${cards.join('\n')}
        </ul>
      </section>
      <section class="section">
        <h2>${esc(t.contactH)}</h2>
        <p>${esc(t.contact)}${lang === 'fr' ? '\u00a0:' : ':'} <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>`,
      }),
    };
  });
}
