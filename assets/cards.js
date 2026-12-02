// 플래시카드. assets/keynotes.js(window.CISSP_NOTES) 와 assets/terms.js
// (window.CISSP_TERMS) 를 카드로 바꿔 앞면을 보여 주고, 뒤집어 확인한 뒤
// 스스로 평가하게 한다.
//
// 평가는 라이트너(Leitner) 상자 다섯 칸. 알았다고 하면 한 칸 올라가 다음에
// 더 늦게 돌아오고(1·3·7·16·35일), 몰랐다고 하면 1칸으로 떨어져 이번 묶음
// 끝에 다시 나온다. 기록은 app.js 의 window.CISSP_PROG 에 남는다.
(function () {
  var root = document.getElementById('cards');
  if (!root) return;
  var NOTES = window.CISSP_NOTES || [];
  var TERMS = window.CISSP_TERMS || [];
  var DOMAINS = window.CISSP_DOMAINS || {};
  var UNITS = window.CISSP_UNITS || [];
  var PROG = window.CISSP_PROG || { d: { c: {}, cm: [] }, save: function () {}, lazy: function () {} };
  var say = window.CISSP_SAY || function () {};
  var SHORT = {};
  UNITS.forEach(function (u) { SHORT[u.id] = u.s; });
  var DAY = 86400000;
  var STEP = { 1: 1, 2: 3, 3: 7, 4: 16, 5: 35 }; // 상자별 다음 복습까지 일수

  PROG.d.c = PROG.d.c || {};
  PROG.d.cm = PROG.d.cm || [];

  // 키노트와 용어를 같은 모양의 카드로 만든다.
  var CARDS = NOTES.map(function (k) {
    return { i: k.i, k: 'n', t: k.t, ty: k.ty, f: k.h, b: k.c, u: [k.t] };
  }).concat(TERMS.map(function (t) {
    var back = t.ko + ' — ' + t.d;
    return { i: t.i, k: 'g', t: (t.u && t.u[0]) || '', ty: t.c, f: t.en, b: back,
             x: t.x, e: t.e, dm: t.dm, u: t.u || [] };
  }));

  var params = new URLSearchParams(location.search);
  var state = { pool: [], i: 0, flipped: false, tally: { 1: 0, 2: 0, 3: 0 }, seen: 0 };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function top() { try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); } }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  function option(v, label, sel) {
    return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(label) + '</option>';
  }
  function rec(id) { return PROG.d.c[id]; }
  function due(id) { var e = rec(id); return e ? e.due : 0; }
  function isDue(id) { var e = rec(id); return !!e && e.due <= Date.now(); }
  function marked(id) { return PROG.d.cm.indexOf(id) >= 0; }

  function filtered(f) {
    return CARDS.filter(function (c) {
      if (f.topic && c.u.indexOf(f.topic) < 0) return false;
      if (f.domain) {
        var hit = c.k === 'g' ? (c.dm || []).indexOf(f.domain) >= 0 : c.t.split('.')[0] === f.domain;
        if (!hit) return false;
      }
      if (f.kind && c.k !== f.kind) return false;
      if (f.only === 'due' && !isDue(c.i)) return false;
      if (f.only === 'new' && rec(c.i)) return false;
      if (f.only === 'hard' && !(rec(c.i) && rec(c.i).b <= 2)) return false;
      if (f.only === 'marks' && !marked(c.i)) return false;
      return true;
    });
  }
  function current() {
    return { topic: params.get('topic') || '', domain: val('cDom'), kind: val('cKind'), only: val('cOnly') };
  }

  // ── 시작 화면 ──────────────────────────────────────────
  function renderSetup() {
    var topic = params.get('topic') || '';
    var mode = params.get('mode') || '';
    var dueN = CARDS.filter(function (c) { return isDue(c.i); }).length;
    var newN = CARDS.filter(function (c) { return !rec(c.i); }).length;
    var hardN = CARDS.filter(function (c) { return rec(c.i) && rec(c.i).b <= 2; }).length;
    root.innerHTML =
      '<div class="pr-setup">' +
      (topic ? '<p class="pr-scope">' + esc(topic) + ' ' + esc(SHORT[topic] || '') + ' 카드만 고릅니다. ' +
        '<a href="cards.html">전체에서 고르기</a></p>' : '') +
      '<div class="calc">' +
      '<label>도메인<select id="cDom">' + option('', '전체') +
      Object.keys(DOMAINS).map(function (d) { return option(d, d + ' ' + DOMAINS[d]); }).join('') + '</select></label>' +
      '<label>종류<select id="cKind">' + option('', '키노트 + 용어') +
      option('n', '키노트만') + option('g', '용어만') + '</select></label>' +
      '<label>범위<select id="cOnly">' +
      option('', '전체 카드') +
      option('due', '오늘 복습할 카드 (' + dueN + ')', mode === 'due') +
      option('new', '처음 보는 카드 (' + newN + ')', mode === 'new') +
      option('hard', '아직 약한 카드 (' + hardN + ')', mode === 'hard') +
      option('marks', '북마크만 (' + PROG.d.cm.length + ')', mode === 'marks') +
      '</select></label>' +
      '<label>장수<select id="cN">' +
      [20, 40, 80].map(function (n) { return option(n, n + '장', n === 20); }).join('') +
      option('0', '전체') + '</select></label>' +
      '</div>' +
      '<p class="pr-avail" id="cAvail"></p>' +
      '<button class="ib pr-go" id="cStart">시작</button>' +
      '</div>' + box();
    ['cDom', 'cKind', 'cOnly', 'cN'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', avail);
    });
    document.getElementById('cStart').addEventListener('click', start);
    avail();
  }

  function avail() {
    var n = filtered(current()).length;
    document.getElementById('cAvail').textContent = '조건에 맞는 카드 ' + n + '장';
    document.getElementById('cStart').disabled = n === 0;
  }

  // 상자별 분포. 공부가 쌓이는 게 눈에 보이게 한다.
  function box() {
    var ids = Object.keys(PROG.d.c);
    if (!ids.length) return '';
    var b = [0, 0, 0, 0, 0, 0], soon = 0, now = Date.now();
    ids.forEach(function (i) {
      var e = PROG.d.c[i];
      b[e.b] += 1;
      if (e.due <= now + DAY) soon += 1;
    });
    return '<section class="pr-weak"><h2>내 카드 상자 <span class="w">알수록 오른쪽 칸으로 간다</span></h2>' +
      '<div class="cd-boxes">' + [1, 2, 3, 4, 5].map(function (n) {
        return '<div class="cd-box"><b>' + b[n] + '</b><span>' + n + '칸 · ' + STEP[n] + '일</span></div>';
      }).join('') + '</div>' +
      '<p class="pr-avail">본 카드 ' + ids.length + '장 / ' + CARDS.length + '장 · 하루 안에 다시 볼 카드 ' + soon + '장</p>' +
      '</section>';
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function start() {
    var n = parseInt(val('cN'), 10);
    // 복습할 카드가 섞여 있으면 기한이 오래 지난 것부터 본다.
    var list = filtered(current()).slice();
    var over = list.filter(function (c) { return isDue(c.i); }).sort(function (a, b) { return due(a.i) - due(b.i); });
    var rest = shuffle(list.filter(function (c) { return !isDue(c.i); }));
    list = over.concat(rest);
    state.pool = n ? list.slice(0, n) : list;
    state.i = 0; state.flipped = false; state.seen = 0; state.tally = { 1: 0, 2: 0, 3: 0 };
    render(); top();
  }

  // ── 카드 ───────────────────────────────────────────────
  function unitLinks(c) {
    var us = (c.u || []).filter(function (u) { return SHORT[u]; });
    if (!us.length) return '';
    return '<p class="pr-back">본문에서 확인 — ' + us.map(function (u) {
      return '<a href="units/' + esc(u) + '.html">' + esc(u) + ' ' + esc(SHORT[u] || '') + '</a>';
    }).join(' · ') + '</p>';
  }

  function render() {
    var c = state.pool[state.i];
    var e = rec(c.i);
    root.innerHTML =
      '<div class="pr-head">' +
      '<span class="pr-prog">' + (state.i + 1) + ' / ' + state.pool.length + '</span>' +
      '<span class="tag">' + (c.k === 'g' ? '용어' : '키노트') + '</span>' +
      '<span class="tag">' + esc(c.ty) + '</span>' +
      (e ? '<span class="pr-hist">' + e.b + '칸 · ' + e.n + '번 봄</span>' : '<span class="pr-hist">처음 보는 카드</span>') +
      (c.t && SHORT[c.t] ? '<a class="pr-unit" href="units/' + esc(c.t) + '.html">' + esc(c.t) + ' ' + esc(SHORT[c.t]) + '</a>' : '') +
      '<button class="ib pr-mark' + (marked(c.i) ? ' on' : '') + '" id="cMark" aria-pressed="' +
      (marked(c.i) ? 'true' : 'false') + '">' + (marked(c.i) ? '★ 북마크' : '☆ 북마크') + '</button>' +
      '</div>' +
      '<div class="cd' + (state.flipped ? ' open' : '') + '">' +
      '<p class="cd-front">' + esc(c.f) + '</p>' +
      (state.flipped ? '<div class="cd-back"><p>' + esc(c.b) + '</p>' +
        (c.x ? '<p class="cd-x"><b>헷갈리는 짝</b> ' + esc(c.x) + '</p>' : '') +
        (c.e ? '<p class="cd-e"><b>풀어 쓰면</b> ' + esc(c.e) + '</p>' : '') +
        unitLinks(c) + '</div>'
        : '<p class="cd-hint">떠올린 뒤 뒤집으세요 · Space</p>') +
      '</div>' +
      (state.flipped
        ? '<div class="cd-rate"><button class="ib cd-1" data-r="1">1 몰랐다</button>' +
          '<button class="ib cd-2" data-r="2">2 애매하다</button>' +
          '<button class="ib cd-3" data-r="3">3 알았다</button></div>' +
          '<p class="pr-note">알았다고 하면 ' + (e ? STEP[Math.min(5, e.b + 1)] : STEP[2]) + '일 뒤에 다시 나옵니다.</p>'
        : '<div class="cd-rate"><button class="ib pr-go" id="cFlip">뒤집기</button></div>');
    document.getElementById('cMark').addEventListener('click', function () {
      var m = PROG.d.cm, k = m.indexOf(c.i), on = k < 0;
      if (on) m.push(c.i); else m.splice(k, 1);
      PROG.save(); render();
      say(on ? '북마크에 넣었습니다' : '북마크에서 뺐습니다');
    });
    var fl = document.getElementById('cFlip');
    if (fl) fl.addEventListener('click', flip);
    Array.prototype.forEach.call(root.querySelectorAll('.cd-rate [data-r]'), function (b) {
      b.addEventListener('click', function () { rate(parseInt(b.dataset.r, 10)); });
    });
    if (!state.flipped) { var f = document.getElementById('cFlip'); if (f) f.focus(); }
  }

  function flip() {
    state.flipped = true;
    render();
    say('뒷면을 폈습니다');
  }

  function rate(r) {
    var c = state.pool[state.i];
    var e = rec(c.i) || { b: 1, n: 0 };
    e.n += 1; e.t = Date.now();
    if (r === 1) { e.b = 1; e.due = Date.now(); }
    else if (r === 2) { e.b = Math.max(1, e.b); e.due = Date.now() + STEP[1] * DAY; }
    else { e.b = Math.min(5, e.b + 1); e.due = Date.now() + STEP[e.b] * DAY; }
    PROG.d.c[c.i] = e;
    PROG.lazy();
    state.tally[r] += 1; state.seen += 1;
    // 몰랐던 카드는 이번 묶음 끝에 한 번 더 내놓는다.
    if (r === 1 && state.pool.length < 400) state.pool.push(c);
    state.i += 1; state.flipped = false;
    if (state.i < state.pool.length) { render(); top(); }
    else renderDone();
  }

  function renderDone() {
    var t = state.tally;
    var ids = Object.keys(PROG.d.c);
    var next = ids.map(function (i) { return PROG.d.c[i].due; }).filter(function (d) { return d > Date.now(); }).sort()[0];
    root.innerHTML =
      '<h2 class="pr-score">' + state.seen + '장 <span class="w">끝</span></h2>' +
      '<div class="tw"><table><tr><th>평가</th><th>장수</th></tr>' +
      '<tr><td>알았다</td><td>' + t[3] + '</td></tr>' +
      '<tr><td>애매하다</td><td>' + t[2] + '</td></tr>' +
      '<tr><td' + (t[1] ? ' class="low"' : '') + '>몰랐다</td><td>' + t[1] + '</td></tr></table></div>' +
      (next ? '<p class="pr-avail">다음 복습 예정 ' + new Date(next).toLocaleDateString('ko-KR') + '</p>' : '') +
      box() +
      '<div class="pr-foot">' +
      '<button class="ib pr-go" id="cAgain">조건 바꿔 다시</button>' +
      '<a class="ib" href="practice.html">문제 풀기</a>' +
      '<a class="ib" href="index.html">첫 화면 — 내 진도</a></div>';
    document.getElementById('cAgain').addEventListener('click', function () { renderSetup(); top(); });
    say('카드 ' + state.seen + '장을 끝냈습니다');
  }

  // Space·Enter 로 뒤집고, 1·2·3 으로 평가한다.
  document.addEventListener('keydown', function (e) {
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (!state.pool.length || state.i >= state.pool.length) return;
    if (e.key === ' ' || e.key === 'Enter') {
      if (!state.flipped) { flip(); e.preventDefault(); }
    } else if (state.flipped && (e.key === '1' || e.key === '2' || e.key === '3')) {
      rate(parseInt(e.key, 10)); e.preventDefault();
    }
  });

  renderSetup();
})();
