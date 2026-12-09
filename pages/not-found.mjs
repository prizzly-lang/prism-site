/**
 * 404. GitHub Pages는 없는 주소에 루트의 `/404.html`을 그대로 보여 준다(주소는 그대로 남는다).
 * 그래서 링크는 전부 절대 경로이고, 어느 언어에서 왔는지 모르니 사이트의 모든 언어로 한 줄씩 쓴다.
 * 2026-12-03: 스페인어·프랑스어 줄을 더했다.
 * 2026-12-08: 사용자 요청(「언어 최대한 확장」)으로 id·de·pt-BR을 더했다.
 * 2026-12-09: 사용자 요청(「2차 언어」)으로 vi·it·tr을 더했다.
 * 2026-12-09: 사용자 요청(「3차 언어」)으로 zh-Hant·th·ru를 더했다.
 * 색인하지 않는다.
 */

import { LANGS, homeOf, esc } from '../site.mjs';
import { page } from '../ui/page.mjs';

const LINE = {
  ko: ['페이지를 찾을 수 없습니다', '주소가 바뀌었거나 없는 페이지입니다.', 'PRISM 첫 화면으로'],
  en: ['Page not found', 'The address has changed or the page does not exist.', 'Go to the PRISM home page'],
  ja: ['ページが見つかりません', 'アドレスが変わったか、存在しないページです。', 'PRISMのトップへ'],
  'zh-Hans': ['找不到页面', '地址已更改，或该页面不存在。', '前往 PRISM 首页'],
  es: ['Página no encontrada', 'La dirección ha cambiado o la página no existe.', 'Ir a la página de inicio de PRISM'],
  fr: ['Page introuvable', 'L’adresse a changé ou la page n’existe pas.', 'Aller à l’accueil de PRISM'],
  id: ['Halaman tidak ditemukan', 'Alamatnya sudah berubah atau halamannya tidak ada.', 'Ke beranda PRISM'],
  de: ['Seite nicht gefunden', 'Die Adresse hat sich geändert oder die Seite gibt es nicht.', 'Zur PRISM-Startseite'],
  'pt-BR': ['Página não encontrada', 'O endereço mudou ou a página não existe.', 'Ir para a página inicial do PRISM'],
  vi: ['Không tìm thấy trang', 'Địa chỉ đã thay đổi hoặc trang này không tồn tại.', 'Về trang chủ PRISM'],
  it: ['Pagina non trovata', 'L’indirizzo è cambiato o la pagina non esiste.', 'Vai alla home page di PRISM'],
  tr: ['Sayfa bulunamadı', 'Adres değişmiş ya da bu sayfa yok.', 'PRISM ana sayfasına git'],
  'zh-Hant': ['找不到頁面', '網址已變更，或這個頁面不存在。', '前往 PRISM 首頁'],
  th: ['ไม่พบหน้านี้', 'ที่อยู่เว็บเปลี่ยนไปหรือไม่มีหน้านี้อยู่', 'ไปที่หน้าแรกของ PRISM'],
  ru: ['Страница не найдена', 'Адрес изменился, или такой страницы нет.', 'Перейти на главную страницу PRISM'],
};

export function notFoundPage() {
  const others = LANGS.filter((l) => l !== 'ko')
    .map((l) => `        <p lang="${l}">${esc(LINE[l][0])}. ${esc(LINE[l][1])} <a href="${homeOf(l)}">${esc(LINE[l][2])}</a></p>`)
    .join('\n');
  return page({
    lang: 'ko',
    title: `${LINE.ko[0]} | PRISM`,
    desc: LINE.ko[1],
    path: '/404.html',
    noindex: true,
    main: `      <header class="page-head">
        <h1>${esc(LINE.ko[0])}</h1>
        <p class="lead">${esc(LINE.ko[1])} <a href="/">${esc(LINE.ko[2])}</a></p>
      </header>
      <div class="stack">
${others}
      </div>`,
  });
}
