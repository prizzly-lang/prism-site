/**
 * 모든 페이지의 틀: <head>, 건너뛰기 링크, 머리말(로고·주 메뉴·언어), 바닥글(사이트맵·회사·
 * 패밀리 사이트). 예전에는 build.mjs·article-page.mjs·worksheet-page.mjs가 <head>를 세 벌
 * 복사해 들고 있었고 이미 어긋나 있었다(학습지에만 og:locale이 없었다). 이제 한 곳이다.
 * 규격: prism 저장소 docs/SITE-UX-PLAN.md 3절.
 *
 * 기본 내비게이션에 자바스크립트를 쓰지 않는다. 현재 위치는 `aria-current`로 표시하고 CSS가
 * 그 속성에 모양을 건다(색만이 아니라 굵기와 밑 막대).
 *
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다. 언어가 아홉(곧 열여섯 안팎)이 되어
 * 언어 전환을 펼친 목록에서 <details><summary> 드롭다운(자바스크립트 없음)으로 바꿨다. 375px에서 머리말이
 * 여러 줄로 불어나지 않게 하려는 것이다.
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다(OG_ALT만 언어별 글자다).
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다(OG_ALT).
 */

import {
  ORIGIN, EMAIL, ORG, ORG_NODE, LANGS, LANG_NAME, UI, esc, homeOf, ogLocale,
  appStoreHref, playHref, cfBeacon, navItems, playPath, docPath, aboutPath, FAMILY, familyName, familyNameLang, familyHref, COMPANY, COMPANY_UI,
} from '../site.mjs';
import { articlesIn, articlePathOf } from '../articles/index.mjs';
import { breadcrumbs } from './nav.mjs';

/*
  공유 카드 그림. 1200×630(가로형 큰 카드). 판 그림(img/board-prism.png)을 종이색 위에 놓은 것으로,
  글자가 없어 언어마다 따로 만들 필요가 없다. 다시 만들 때:
  ffmpeg -i img/board-prism.png -vf "scale=630:630:flags=lanczos,pad=1200:630:285:0:color=0xF3EFE6" -frames:v 1 img/og-prism.png
*/
const OG_IMAGE = { src: '/img/og-prism.png', width: 1200, height: 630 };
const OG_ALT = {
  ko: '흰 빛이 프리즘을 지나 빨강과 초록으로 갈라져 결정 두 개를 켠 PRISM 퍼즐 판',
  en: 'A PRISM puzzle board: white light splits in a prism into red and green and lights two crystals',
  ja: '白い光がプリズムで赤と緑に分かれ、二つの結晶を灯したPRISMの盤面',
  'zh-Hans': '白光经过棱镜分成红色和绿色、点亮两颗晶体的 PRISM 棋盘',
  es: 'Tablero de PRISM: la luz blanca se separa en rojo y verde en un prisma y enciende dos cristales',
  fr: 'Plateau de PRISM : la lumière blanche se sépare en rouge et en vert dans un prisme et allume deux cristaux',
  id: 'Papan teka-teki PRISM: cahaya putih terurai di prisma menjadi merah dan hijau lalu menyalakan dua kristal',
  de: 'Ein PRISM-Spielfeld: Weißes Licht wird in einem Prisma in Rot und Grün zerlegt und lässt zwei Kristalle leuchten',
  'pt-BR': 'Tabuleiro de PRISM: a luz branca se separa em vermelho e verde num prisma e acende dois cristais',
  vi: 'Bàn chơi PRISM: ánh sáng trắng tán sắc qua lăng kính thành đỏ và xanh lá, làm sáng hai tinh thể',
  it: 'Un campo di gioco di PRISM: la luce bianca si separa in rosso e verde in un prisma e accende due cristalli',
  tr: 'PRISM tahtası: beyaz ışık bir prizmada kırmızı ve yeşile ayrılır ve iki kristali yakar',
  'zh-Hant': '白光經過稜鏡分成紅色和綠色、點亮兩顆水晶的 PRISM 棋盤',
  th: 'กระดาน PRISM ที่แสงสีขาวผ่านปริซึมแยกเป็นสีแดงและสีเขียว แล้วทำให้คริสตัลสองอันสว่างขึ้น',
  ru: 'Поле PRISM: белый свет в призме расщепляется на красный и зелёный и зажигает два кристалла',
};

/** 언어별 본문 글꼴. 첫 화면 글자가 이것으로 그려지므로 미리 받는다. */
const BODY_FONT = { ko: '/fonts/sans-kr-400.woff2' };

/**
 * 페이지 한 장.
 *   lang, title, desc, path         필수. path는 `/en/learn/` 같은 사이트 안 경로
 *   alternates  { 언어: 경로 }       같은 내용의 다른 언어판(있는 것만). hreflang과 언어 전환
 *   xDefault    경로                 없으면 영어판, 영어판이 없으면 생략
 *   section     'learn'|'worksheets'|'play'|'app'   주 메뉴의 현재 섹션
 *   crumbs      [[이름, 경로]…]      브레드크럼(현재 페이지는 넣지 않는다. 바로 아래 H1이다)
 *   ld          JSON-LD 객체 배열    BreadcrumbList는 crumbs에서 여기서 만든다
 *   h1          BreadcrumbList 마지막 항목 이름(없으면 title)
 *   ogType, noindex, extraCss (['sheet']), headExtra, main(HTML), mainClass, chrome(false면 머리말·바닥글 생략),
 *   footer(false면 바닥글만 생략, 체험판)
 *
 * 본문의 `href="/play/"`는 그 언어의 체험판 주소로 바꿔 낸다(2026-12-03 언어별 체험판). 글·개념 원고가
 * 언어와 상관없이 `/play/`라고 적어 왔고, 원고마다 고치면 빠뜨린다.
 */
export function page(o) {
  const { lang, title, desc, path, section, crumbs = [], main } = o;
  const alternates = o.alternates ?? { [lang]: path };
  const xDefault = o.xDefault ?? alternates.en;
  const ld = [...(o.ld ?? [])];
  if (crumbs.length) ld.push(breadcrumbLd(crumbs, o.h1 ?? title));
  const chrome = o.chrome !== false;
  const footer = chrome && o.footer !== false;
  const body = lang === 'ko' ? main : main.replaceAll('href="/play/"', `href="${playPath(lang)}"`);

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    <meta name="author" content="${esc(ORG.name)}" />
    <meta name="theme-color" content="#F3EFE6" />${o.noindex ? '\n    <meta name="robots" content="noindex, follow" />' : ''}
    <link rel="canonical" href="${ORIGIN}${path}" />
${o.noindex ? '' : Object.entries(alternates)
  .map(([l, p]) => `    <link rel="alternate" hreflang="${l}" href="${ORIGIN}${p}" />\n`)
  .join('')}${!o.noindex && xDefault && Object.keys(alternates).length > 1 ? `    <link rel="alternate" hreflang="x-default" href="${ORIGIN}${xDefault}" />\n` : ''}    <meta property="og:title" content="${esc(o.ogTitle ?? title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:type" content="${o.ogType ?? 'website'}" />
    <meta property="og:site_name" content="PRISM" />
    <meta property="og:locale" content="${ogLocale(lang)}" />
${Object.keys(alternates).filter((l) => l !== lang).map((l) => `    <meta property="og:locale:alternate" content="${ogLocale(l)}" />\n`).join('')}    <meta property="og:url" content="${ORIGIN}${path}" />
    <meta property="og:image" content="${ORIGIN}${OG_IMAGE.src}" />
    <meta property="og:image:width" content="${OG_IMAGE.width}" />
    <meta property="og:image:height" content="${OG_IMAGE.height}" />
    <meta property="og:image:alt" content="${esc(OG_ALT[lang])}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" href="${BODY_FONT[lang] ?? '/fonts/sans-400.woff2'}" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/fonts/fonts.css" />
    <link rel="stylesheet" href="/site.css" />
${(o.extraCss ?? []).map((c) => `    <link rel="stylesheet" href="/${c}.css" />\n`).join('')}    <link rel="icon" href="/icon-32.png" sizes="32x32" type="image/png" />
    <link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />${o.headExtra ?? ''}
    <script type="application/ld+json">
${JSON.stringify(graphOf(ld), null, 2)}
    </script>
  </head>
  <body>
${chrome ? `    <a class="skip-link" href="#main">${esc(UI[lang].skip)}</a>
${siteHeader(lang, section, alternates, path)}
` : ''}${crumbs.length ? breadcrumbs(lang, crumbs) : ''}    <main id="main" class="${o.mainClass ?? 'page'}" tabindex="-1">
${body}
    </main>
${footer ? siteFooter(lang) : ''}${cfBeacon() ? `    ${cfBeacon()}
` : ''}  </body>
</html>
`;
}

/**
 * JSON-LD 한 덩어리. 예전에는 노드 배열을 그대로 냈는데, 단순한 파서는 맨 위가 배열이면
 * @type을 못 찾는다(2026-11-25 외부 진단 도구가 FAQPage·Organization·BreadcrumbList를 전부
 * 「없음」으로 읽었다). 그래서 흔히 쓰는 @graph 형태로 낸다. 회사 노드를 늘 맨 앞에 둔다.
 */
function graphOf(ld) {
  const nodes = ld.map(({ '@context': _, ...n }) => n);
  return { '@context': 'https://schema.org', '@graph': [ORG_NODE, ...nodes] };
}

/**
 * 머리말. 로고, 주 메뉴, 언어 전환. 고정(sticky)하지 않는다: 크롬북 768px 높이에서 본문을
 * 가리고(WCAG 2.4.11), 메뉴가 다섯 개 이하라 다시 올라가는 비용이 작다.
 */
function siteHeader(lang, section, alternates, path) {
  const u = UI[lang];
  const items = navItems(lang)
    .map((n) => {
      const cur = n.href === path ? ' aria-current="page"' : n.key === section ? ' aria-current="true"' : '';
      return `          <li><a href="${n.href}"${cur}>${esc(n.name)}</a></li>`;
    })
    .join('\n');
  return `    <header class="site-header">
      <div class="site-header__inner">
        <a class="site-logo" href="${homeOf(lang)}"${path === homeOf(lang) ? ' aria-current="page"' : ''}>PRISM</a>
        <nav class="site-nav" aria-label="${esc(u.mainNav)}">
          <ul>
${items}
          </ul>
        </nav>
${langSwitch(lang, alternates)}
      </div>
    </header>`;
}

/**
 * 언어 전환. 각 언어를 자기 글자로 적고 국기를 쓰지 않는다. 현재 언어도 목록에 남겨 굵게
 * 표시한다(빼 버리면 지금 무슨 언어인지가 화면에서 사라진다). 이 페이지의 그 언어판이 없으면
 * 그 언어의 첫 화면으로 보낸다.
 *
 * 언어가 아홉을 넘어 펼친 목록은 휴대폰 머리말을 여러 줄로 불린다. 그래서 <details> 드롭다운으로 접는다
 * (자바스크립트 없음, 키보드·스크린 리더가 그대로 연다). 접힌 머리에는 지구 그림과 지금 언어 이름을 둔다.
 */
function langSwitch(lang, alternates) {
  const items = LANGS.map((l) => {
    const href = alternates[l] ?? homeOf(l);
    const cur = l === lang ? ' aria-current="true"' : '';
    return `<li><a href="${href}" hreflang="${l}" lang="${l}"${cur}>${LANG_NAME[l]}</a></li>`;
  }).join('');
  const globe = '<svg class="lang-switch__icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="6.5"/><ellipse cx="8" cy="8" rx="2.8" ry="6.5"/><path d="M1.5 8h13"/></g></svg>';
  return `        <nav class="lang-switch" aria-label="${esc(UI[lang].langNav)}"><details><summary>${globe}<span lang="${lang}">${LANG_NAME[lang]}</span></summary><ul>${items}</ul></details></nav>`;
}

/** PRISM 유튜브 채널(쇼츠). 채널 주소가 바뀐 적이 있으니(@prizzly-t6q → @prism-adriven) 여기 한 곳에서만 쓴다. */
const YOUTUBE_URL = 'https://www.youtube.com/@prism-adriven';

/**
 * 바닥글. 펼친 사이트맵(NN/g 「doormat」), 회사, 패밀리 사이트, 저작권. 접지 않는다.
 */
export function siteFooter(lang) {
  const u = UI[lang];
  const link = (href, name) => `<li><a href="${href}">${esc(name)}</a></li>`;
  const site = [
    ...navItems(lang).filter((n) => n.key !== 'app').map((n) => link(n.href, n.name)),
    `<li><a href="${appStoreHref(lang, 'footer')}">${esc(u.appStore)}</a> · <a href="${playHref(lang, 'footer')}">${esc(u.googlePlay)}</a></li>`,
    `<li><a href="${YOUTUBE_URL}" rel="noopener">YouTube</a></li>`,
  ];
  const reading = articlesIn(lang).map((a) => link(articlePathOf(a, lang), a.text[lang].navTitle ?? a.text[lang].title));
  const company = [link(aboutPath(lang), u.about), link(docPath(lang, 'support'), u.support), link(docPath(lang, 'privacy'), u.privacy)];
  return `    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__map">
          <nav aria-label="${esc(u.footerSite)}">
            <h2>${esc(u.footerSite)}</h2>
            <ul>${site.join('')}</ul>
          </nav>
${reading.length ? `          <nav aria-label="${esc(u.footerRead)}">
            <h2>${esc(u.footerRead)}</h2>
            <ul>${reading.join('')}</ul>
          </nav>
` : ''}          <nav aria-label="${esc(u.footerCompany)}">
            <h2>${esc(u.footerCompany)}</h2>
            <ul>${company.join('')}</ul>
          </nav>
        </div>
${familySites(lang, 'footer')}
${companyInfo(lang)}
        <p class="site-footer__legal">© 2026 A Driven Inc. All rights reserved. · PRISM <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </div>
    </footer>
`;
}

/**
 * 회사 정보와 인증. 한국 웹사이트 바닥글의 사업자 표시 관례를 따른다(값은 site.mjs의 COMPANY).
 * 다른 언어에서도 법적 표시 값은 한국어 원문 그대로(lang="ko"), 항목 이름만 그 언어로 쓴다.
 * 인증은 로고 그림이 아니라 글자로 적는다: 종이와 잉크 디자인에 남의 색 로고를 섞지 않고,
 * 스크린 리더와 검색이 그대로 읽는다.
 */
function companyInfo(lang) {
  const c = COMPANY;
  const u = COMPANY_UI[lang];
  const ko = lang === 'ko';
  const v = (s) => (ko ? esc(s) : `<span lang="ko">${esc(s)}</span>`);
  const row = (k, val) => `<div><dt>${esc(k)}</dt><dd>${val}</dd></div>`;
  return `        <section class="company" aria-label="${esc(u.info)}">
          <h2>${esc(c.name[lang])}</h2>
          <dl class="company__info">${[
            row(u.ceo, v(c.ceo)),
            row(u.bizNo, `${c.bizNo}${ko ? ` <a href="${c.ftc}">${esc(u.ftc)}</a>` : ''}`),
            row(u.mailOrderNo, v(c.mailOrderNo)),
            row(u.address, ko ? esc(c.address) : esc(c.addressEn)),
            row(u.phone, `<a href="tel:${c.phoneIntl}">${ko ? c.phone : c.phoneIntl}</a>`),
            row(u.email, `<a href="mailto:${c.email}">${c.email}</a>`),
          ].join('')}</dl>
          <ul class="company__certs" aria-label="${esc(u.certs)}">${c.certs.map((x) => `<li>${esc(x[lang])}</li>`).join('')}</ul>
${c.certs.filter((x) => x.detail).map((x) => `          <p class="company__cert-detail">${esc(x.detail[lang])}</p>`).join('\n')}
        </section>`;
}

/** 패밀리 사이트 목록. 바닥글과 `/about/`이 같이 쓴다(content는 UTM의 자리 이름). */
export function familySites(lang, content) {
  const u = UI[lang];
  const items = FAMILY.map((f) => {
    const nl = familyNameLang(f, lang);
    const name = `<a href="${familyHref(f, lang, content)}"${nl !== lang ? ` lang="${nl}" hreflang="ko"` : ''}>${esc(familyName(f, lang))}</a>`;
    const ko = f.koOnly && lang !== 'ko' ? ` <span class="family__lang">(${esc(u.koOnly)})</span>` : '';
    return `<li>${name}${ko}<span class="family__desc">${esc(f.desc[lang])}</span><span class="family__host">${f.host}</span></li>`;
  }).join('');
  return `        <nav class="family" aria-label="${esc(u.family)}">
          <h2>${esc(u.family)}</h2>
          <ul>${items}</ul>
        </nav>`;
}

/** BreadcrumbList. 화면 브레드크럼과 같은 목록에 현재 페이지(item 없음)를 덧붙인다. */
function breadcrumbLd(crumbs, name) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ...crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + p })),
      { '@type': 'ListItem', position: crumbs.length + 1, name },
    ],
  };
}

