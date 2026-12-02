// 전체 용어집. assets/terms.js(window.CISSP_TERMS) 를 영문 기준으로 한 줄에
// 하나씩 펼쳐 놓고, 검색·도메인·분류로 좁힌다. 단원 안의 용어 절과 달리
// 도메인을 가로질러 한자리에서 본다(같은 용어가 여러 도메인에 나오므로).
(function () {
  var root = document.getElementById('gloss');
  if (!root) return;
  var TERMS = window.CISSP_TERMS || [];
  var DOMAINS = window.CISSP_DOMAINS || {};
  var UNITS = window.CISSP_UNITS || [];
  var SHORT = {};
  UNITS.forEach(function (u) { SHORT[u.id] = u.s; });

  var params = new URLSearchParams(location.search);
  var q0 = params.get('q') || '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function hay(t) {
    return (t.en + ' ' + t.ko + ' ' + t.d + ' ' + (t.x || '') + ' ' + (t.e || '')).toLowerCase();
  }
  TERMS.forEach(function (t) { t._h = hay(t); });

  function initial(t) {
    var ch = t.en.charAt(0).toUpperCase();
    return /[A-Z]/.test(ch) ? ch : '#';
  }
  var LETTERS = [];
  TERMS.forEach(function (t) { var l = initial(t); if (LETTERS.indexOf(l) < 0) LETTERS.push(l); });
  LETTERS.sort();

  var cats = [];
  TERMS.forEach(function (t) { if (cats.indexOf(t.c) < 0) cats.push(t.c); });
  cats.sort();

  function option(v, label) { return '<option value="' + esc(v) + '">' + esc(label) + '</option>'; }

  root.innerHTML =
    '<div class="calc gl-filters">' +
    '<label>용어 검색<input id="glQ" type="search" placeholder="영문·한글·설명 (예: due care, 잔여위험)" autocomplete="off"></label>' +
    '<label>도메인<select id="glDom">' + option('', '전체') +
    Object.keys(DOMAINS).map(function (d) { return option(d, d + ' ' + DOMAINS[d]); }).join('') + '</select></label>' +
    '<label>분류<select id="glCat">' + option('', '전체') +
    cats.map(function (c) { return option(c, c); }).join('') + '</select></label>' +
    '</div>' +
    '<p class="gl-jump">' + LETTERS.map(function (l) {
      return '<a href="#gl-' + esc(l === '#' ? 'num' : l) + '">' + esc(l) + '</a>';
    }).join('') + '</p>' +
    '<p class="pr-avail" id="glCount"></p>' +
    '<div id="glList"></div>';

  var qEl = document.getElementById('glQ'), domEl = document.getElementById('glDom'),
      catEl = document.getElementById('glCat'), listEl = document.getElementById('glList'),
      countEl = document.getElementById('glCount');

  function mark(text, k) {
    if (!k) return esc(text);
    var i = text.toLowerCase().indexOf(k);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + k.length)) + '</mark>' + esc(text.slice(i + k.length));
  }

  function card(t, k) {
    var units = (t.u || []).filter(function (u) { return SHORT[u]; });
    return '<article class="gl-item" id="t-' + esc(t.i) + '">' +
      '<h3 class="gl-en">' + mark(t.en, k) + ' <span class="gl-ko">' + mark(t.ko, k) + '</span></h3>' +
      '<p class="gl-meta"><span class="tag">' + esc(t.c) + '</span>' +
      (t.dm || []).map(function (d) { return '<span class="gl-dom">' + esc(d) + '</span>'; }).join('') + '</p>' +
      '<p class="gl-def">' + mark(t.d, k) + '</p>' +
      (t.x ? '<p class="gl-x"><b>헷갈리는 짝</b> ' + mark(t.x, k) + '</p>' : '') +
      (t.e ? '<p class="gl-e"><b>풀어 쓰면</b> ' + mark(t.e, k) + '</p>' : '') +
      (units.length ? '<p class="gl-units">' + units.map(function (u) {
        return '<a href="units/' + esc(u) + '.html#glossary">' + esc(u) + ' ' + esc(SHORT[u]) + '</a>';
      }).join(' · ') + '</p>' : '') +
      '</article>';
  }

  function draw() {
    var k = qEl.value.trim().toLowerCase(), dom = domEl.value, cat = catEl.value;
    var hit = TERMS.filter(function (t) {
      if (k && t._h.indexOf(k) < 0) return false;
      if (dom && (t.dm || []).indexOf(dom) < 0) return false;
      if (cat && t.c !== cat) return false;
      return true;
    });
    countEl.textContent = TERMS.length + '개 가운데 ' + hit.length + '개';
    if (!hit.length) { listEl.innerHTML = '<p class="src">조건에 맞는 용어가 없습니다.</p>'; return; }
    var out = [], letter = '';
    hit.forEach(function (t) {
      var l = initial(t);
      if (l !== letter) {
        letter = l;
        out.push('<h2 class="gl-letter" id="gl-' + esc(l === '#' ? 'num' : l) + '">' + esc(l) + '</h2>');
      }
      out.push(card(t, k));
    });
    listEl.innerHTML = out.join('');
    if (window.CISSP_SAY) window.CISSP_SAY('용어 ' + hit.length + '개');
  }

  qEl.addEventListener('input', draw);
  domEl.addEventListener('change', draw);
  catEl.addEventListener('change', draw);
  if (q0) qEl.value = q0;
  draw();
  // glossary.html#t-<용어id> 로 들어오면 그 용어로 간다.
  if (location.hash.indexOf('#t-') === 0) {
    var el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(function () { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); }, 60);
  }
})();
