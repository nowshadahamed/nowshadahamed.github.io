/* =========================================================
   LANGUAGE SWITCHER (Google Translate, free)
   Adds a language dropdown to the top bar. The choice is
   remembered across pages (home + blog) via a cookie.
   To add/remove languages, edit the LANGS list below
   (codes: https://cloud.google.com/translate/docs/languages).
   ========================================================= */
(function () {
  var LANGS = [
    ['en', 'English'],
    ['bn', 'বাংলা'],
    ['ar', 'العربية'],
    ['zh-CN', '中文'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['de', 'Deutsch'],
    ['fr', 'Français'],
    ['es', 'Español'],
    ['it', 'Italiano'],
    ['hi', 'हिन्दी'],
    ['ms', 'Bahasa Melayu'],
    ['tr', 'Türkçe'],
    ['ru', 'Русский']
  ];

  // ---- styles (also hides Google's own banner & tooltip) ----
  var css = document.createElement('style');
  css.textContent =
    '.lang-select{height:34px;max-width:118px;padding:0 26px 0 12px;border-radius:17px;cursor:pointer;' +
    'background:transparent url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M0 0l5 6 5-6z%27 fill=%27%23C7A45C%27/%3E%3C/svg%3E") no-repeat right 11px center;' +
    'border:1px solid rgba(199,164,92,.35);color:#EDEAE1;font:13px "IBM Plex Sans",system-ui,sans-serif;-webkit-appearance:none;appearance:none;}' +
    '.lang-select:hover{background-color:rgba(199,164,92,.10);}' +
    '.lang-select:focus-visible{outline:2px solid #C7A45C;outline-offset:2px;}' +
    '.lang-select option{background:#1B212A;color:#EDEAE1;}' +
    '.lang-wrap{display:flex;align-items:center;gap:6px;flex:none;}' +
    '.lang-wrap .globe{color:#C7A45C;font-size:15px;line-height:1;}' +
    '#google_translate_element,.goog-te-banner-frame,iframe.skiptranslate,.goog-te-balloon-frame,#goog-gt-tt,.goog-tooltip,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf{display:none!important;}' +
    'body{top:0!important;position:static!important;}' +
    '.goog-text-highlight,font[style]{background:none!important;box-shadow:none!important;}' +
    '@media (max-width:420px){.lang-wrap .globe{display:none;}.lang-select{max-width:92px;}}';
  document.head.appendChild(css);

  function readCookie() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : 'en';
  }
  function setCookie(lang) {
    var host = location.hostname;
    var exp = lang === 'en' ? '; expires=Thu, 01 Jan 1970 00:00:00 GMT' : '';
    var val = lang === 'en' ? '' : '/en/' + lang;
    document.cookie = 'googtrans=' + val + '; path=/' + exp;
    if (host && host.indexOf('.') > -1) document.cookie = 'googtrans=' + val + '; path=/; domain=' + host + exp;
  }

  var current = readCookie();

  // Right-to-left layout for Arabic
  if (current === 'ar') document.documentElement.setAttribute('dir', 'rtl');

  function buildSelect() {
    var wrap = document.createElement('label');
    wrap.className = 'lang-wrap notranslate';
    wrap.setAttribute('translate', 'no');
    wrap.innerHTML = '<span class="globe" aria-hidden="true">🌐</span>';
    var sel = document.createElement('select');
    sel.className = 'lang-select';
    sel.setAttribute('aria-label', 'Select language');
    LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l[0]; o.textContent = l[1];
      if (l[0] === current) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      var lang = sel.value;
      setCookie(lang);
      if (lang === 'en') { location.reload(); return; }
      // Instant switch if Google's widget is ready, otherwise reload
      var combo = document.querySelector('select.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      } else {
        location.reload();
      }
    });
    wrap.appendChild(sel);
    return wrap;
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Put the dropdown into the top bar (home: .nav-tools, blog: .topbar .inner)
    var slot = document.querySelector('.nav-tools') || document.querySelector('.topbar .inner');
    if (slot) slot.insertBefore(buildSelect(), slot.querySelector('button'));

    // Hidden Google Translate element
    var holder = document.createElement('div');
    holder.id = 'google_translate_element';
    document.body.appendChild(holder);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: LANGS.map(function (l) { return l[0]; }).join(','),
        autoDisplay: false
      }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.body.appendChild(s);
  });
})();
