/* tilstand.js · indlæses i <head> i alle fremlæggelses-decks.
   Samme fil vises på to måder:
     spmN/        eksamensversionen: alt med klassen gk (guldkorn = det, I selv siger) og tl er skjult
     spmN/?tale   talerversionen: gk vises og markeres med gult, så man kan øve, at alt bliver sagt */
(function () {
  var tale = /[?&]tale\b/.test(location.search), h = document.documentElement;
  h.classList.add(tale ? 'tale' : 'ren');
  window.FREM_TALE = tale;
  var st = document.createElement('style');
  st.textContent =
    'html.ren .gk,html.ren .tl{display:none!important}' +
    'html.tale .gk{background:#fff1a6!important;box-shadow:0 0 0 3px #fff1a6;border-radius:4px;color:#3a2e00!important}' +
    'html.tale .term.gk,html.tale .status.gk,html.tale .ft.gk{box-shadow:inset 0 0 0 2px #e2b100}' +
    'html.tale .gk .gk{box-shadow:none}' +
    'html.tale body::before{content:"TALERVERSION · gult = det, du selv siger · til eksamen vises versionen uden gult";position:fixed;z-index:50;top:0;left:50%;transform:translateX(-50%);' +
    'background:#e2b100;color:#2b2200;font:700 13px/1 system-ui,sans-serif;padding:6px 12px;border-radius:0 0 8px 8px;pointer-events:none;white-space:nowrap}' +
    '.tale-link{position:fixed;z-index:50;top:0;right:12px;background:#2b2200;color:#fff1a6;font:700 13px/1 system-ui,sans-serif;padding:6px 12px;border-radius:0 0 8px 8px;text-decoration:none}';
  document.head.appendChild(st);
  if (tale) addEventListener('DOMContentLoaded', function () {
    var a = document.createElement('a'); a.className = 'tale-link'; a.href = 'index.html' + location.hash;
    a.textContent = '▶ Eksamensversion'; a.title = 'Samme deck uden gule felter';
    document.body.appendChild(a);
  });
})();
