/**
 * 문서 페이지(개인정보 처리방침, 지원). 내용은 `pages/privacy.mjs`, `pages/support.mjs`.
 *
 * 예전에는 손으로 쓴 privacy.html·support.html 두 장이 한·영을 한 페이지에 쌓고 있었다.
 * 영어·일본어·중국어 방문자가 눌러도 한국어 맨 위로 갔다. 이제 언어마다 한 장이고 공통
 * 머리말·바닥글을 쓴다. 한국어 주소(/privacy.html, /support.html)는 스토어에 등록돼 있어 그대로다.
 */

import { ORIGIN, ORG, LANGS, UI, esc, homeOf, docPath, plain } from '../site.mjs';
import { page } from '../ui/page.mjs';
import { blocks } from '../ui/content.mjs';
import privacy from './privacy.mjs';
import support from './support.mjs';

export const DOCS = [privacy, support];

/**
 * 지원 페이지의 「자주 묻는 질문」(h3 질문 + 이어지는 p·ul 답)을 FAQPage JSON-LD로 만든다.
 * 화면에 보이는 문장 그대로이고(태그만 뗀다), 개인정보 처리방침에는 쓰지 않는다.
 * Google은 2023-08부터 FAQ 리치 결과를 정부·건강 사이트에만 보이지만, 답변 엔진은 이 구조를 읽는다.
 */
const text = (h) => plain(h).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
function faqOf(body, lang) {
  const items = [];
  for (const [kind, val] of body) {
    if (kind === 'h3') items.push({ q: text(val), a: [] });
    else if (items.length && kind === 'p') items.at(-1).a.push(text(val));
    else if (items.length && kind === 'ul') items.at(-1).a.push(...val.map(text));
    else if (kind === 'h2' && items.length) break;
  }
  const ok = items.filter((i) => i.a.length);
  if (!ok.length) return [];
  return [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: ok.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a.join(' ') } })),
  }];
}

export function docPages() {
  return DOCS.flatMap((doc) =>
    LANGS.map((lang) => {
      const t = doc.text[lang];
      const path = docPath(lang, doc.slug);
      return {
        path,
        updated: doc.updated,
        html: page({
          lang,
          title: `${t.title} | PRISM`,
          h1: t.title,
          desc: t.desc,
          path,
          alternates: Object.fromEntries(LANGS.map((l) => [l, docPath(l, doc.slug)])),
          crumbs: [[UI[lang].home, homeOf(lang)]],
          ld: [{
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: t.title,
            inLanguage: lang,
            url: ORIGIN + path,
            dateModified: doc.updated,
            publisher: ORG,
          }, ...(doc.slug === 'support' ? faqOf(t.body, lang) : [])],
          main: `      <header class="page-head">
        <h1>${esc(t.title)}</h1>
${t.updatedLabel ? `        <p class="page-head__date">${esc(t.updatedLabel)}</p>\n` : ''}        <p class="callout">${t.summary}</p>
      </header>
      <div class="prose">
${blocks(t.body)}
      </div>`,
        }),
      };
    }),
  );
}
