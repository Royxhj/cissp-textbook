// 문제 풀기 화면. assets/questions.js (window.CISSP_QUESTIONS) 를 읽어
// 걸러내고 섞어서 내고 채점한다. 맞고 틀린 기록·북마크는 app.js 의
// window.CISSP_PROG (localStorage 한 칸) 에 남아 '틀린 것만 다시' 가 날을 넘어 이어진다.
//
// 두 가지 모드:
//  연습 — 한 문항씩, 고르면 바로 채점하고 해설을 보여준다.
//  시험 — 문항당 72초(실제 시험 비율)로 타이머를 걸고, 채점은 제출 뒤에 한꺼번에.
(function () {
  var root = document.getElementById('practice');
  if (!root) return;
  var Q = window.CISSP_QUESTIONS || [];
  var DOMAINS = window.CISSP_DOMAINS || {};
  var UNITS = window.CISSP_UNITS || [];
  var PROG = window.CISSP_PROG || { d: { q: {}, m: [], runs: [] }, save: function () {}, lazy: function () {} };
  var say = window.CISSP_SAY || function () {};
  var SEC = 72; // 문항당 배정 시간(초). CISSP 150문항 180분 기준.
  var SHORT = {};
  UNITS.forEach(function (u) { SHORT[u.id] = u.s; });
  var BY = {};
  Q.forEach(function (q) { BY[q.i] = q; });

  var params = new URLSearchParams(location.search);
  var state = { pool: [], i: 0, picked: [], showEn: !!PROG.d.en, exam: false, end: 0, started: 0, tick: null };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function top() {
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
  }

  // ── 기록 ────────────────────────────────────────────────
  function stat(id) { return PROG.d.q[id]; }
  function record(q, ok) {
    var e = stat(q.i) || { w: 0, r: 0 };
    e.u = q.t; e.t = Date.now();
    if (ok) { e.r += 1; e.o = 0; } else { e.w += 1; e.o = 1; }
    PROG.d.q[q.i] = e;
    PROG.lazy();
  }
  function marked(id) { return PROG.d.m.indexOf(id) >= 0; }
  function toggleMark(id) {
    var m = PROG.d.m, i = m.indexOf(id);
    if (i >= 0) m.splice(i, 1); else m.push(id);
    PROG.save();
    return i < 0;
  }

  // 데이터에 실제로 있는 값만 선택지로 만든다. 유형·난이도 목록을 코드에 박지 않는다.
  function values(key) {
    var count = {};
    Q.forEach(function (q) { count[q[key]] = (count[q[key]] || 0) + 1; });
    return Object.keys(count).sort(function (a, b) { return count[b] - count[a]; });
  }

  function filtered(f) {
    return Q.filter(function (q) {
      if (f.topic && q.t !== f.topic) return false;
      if (f.domain && q.t.split('.')[0] !== f.domain) return false;
      if (f.type && q.ty !== f.type) return false;
      if (f.diff && q.d !== f.diff) return false;
      if (f.only === 'wrong') { var e = stat(q.i); if (!e || e.o !== 1) return false; }
      if (f.only === 'marks' && !marked(q.i)) return false;
      return true;
    });
  }

  function current() {
    return {
      topic: params.get('topic') || '',
      domain: val('prDom'), type: val('prType'), diff: val('prDiff'),
      only: val('prOnly')
    };
  }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  function option(v, label, sel) {
    return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(label) + '</option>';
  }

  function unitLink(q, label) {
    var href = 'units/' + q.t + '.html' + (q.s ? '#' + q.s : '');
    var where = q.t + ' ' + (SHORT[q.t] || '') + (q.sh ? ' › ' + q.sh : '');
    return '<a href="' + esc(href) + '">' + esc(label || where) + '</a>';
  }

  // ── 시작 화면 ───────────────────────────────────────────
  function renderSetup() {
    clearTick();
    var topic = params.get('topic') || '';
    var mode = params.get('mode') || '';
    var doms = Object.keys(DOMAINS).map(function (d) { return option(d, d + ' ' + DOMAINS[d]); }).join('');
    var wrongN = filtered({ only: 'wrong' }).length;
    var markN = filtered({ only: 'marks' }).length;
    root.innerHTML =
      '<div class="pr-setup">' +
      (topic ? '<p class="pr-scope">' + esc(topic) + ' ' + esc(SHORT[topic] || '') + ' 문항만 고릅니다. ' +
        '<a href="practice.html">전체에서 고르기</a></p>' : '') +
      '<div class="calc">' +
      '<label>도메인<select id="prDom">' + option('', '전체') + doms + '</select></label>' +
      '<label>유형<select id="prType">' + option('', '전체') +
      values('ty').map(function (v) { return option(v, v); }).join('') + '</select></label>' +
      '<label>난이도<select id="prDiff">' + option('', '전체') +
      values('d').map(function (v) { return option(v, v); }).join('') + '</select></label>' +
      '<label>범위<select id="prOnly">' +
      option('', '전체 문항') +
      option('wrong', '틀린 문항만 (' + wrongN + ')', mode === 'wrong') +
      option('marks', '북마크만 (' + markN + ')', mode === 'marks') +
      '</select></label>' +
      '<label>문항 수<select id="prN">' +
      [10, 20, 50, 100].map(function (n) { return option(n, n + '문항', n === 10); }).join('') +
      option('0', '전체') + '</select></label>' +
      '<label>방식<select id="prMode">' +
      option('drill', '연습 — 고를 때마다 채점') +
      option('exam', '시험 — 타이머, 제출 뒤 채점', mode === 'exam') +
      '</select></label>' +
      '</div>' +
      '<p class="pr-avail" id="prAvail"></p>' +
      '<button class="ib pr-go" id="prStart">시작</button>' +
      '</div>' +
      weakness();
    ['prDom', 'prType', 'prDiff', 'prOnly', 'prN', 'prMode'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', avail);
    });
    document.getElementById('prStart').addEventListener('click', start);
    avail();
  }

  function avail() {
    var n = filtered(current()).length;
    var want = parseInt(val('prN'), 10);
    var use = want ? Math.min(want, n) : n;
    var msg = '조건에 맞는 문항 ' + n + '개';
    if (val('prMode') === 'exam' && use) {
      msg += ' · ' + use + '문항을 ' + Math.round(use * SEC / 60) + '분 안에 (문항당 ' + SEC + '초)';
    }
    document.getElementById('prAvail').textContent = msg;
    document.getElementById('prStart').disabled = n === 0;
  }

  // 누적 기록으로 만든 약점 표. 5문항 이상 풀어 본 도메인·유형만 보여준다.
  function weakness() {
    var ids = Object.keys(PROG.d.q);
    if (!ids.length) return '';
    function group(keyOf, name) {
      var g = {};
      ids.forEach(function (id) {
        var e = PROG.d.q[id], k = keyOf(e, id);
        if (!k) return;
        g[k] = g[k] || [0, 0];
        g[k][0] += e.r; g[k][1] += e.r + e.w;
      });
      var keys = Object.keys(g).filter(function (k) { return g[k][1] >= 5; })
        .sort(function (a, b) { return g[a][0] / g[a][1] - g[b][0] / g[b][1]; });
      if (!keys.length) return '';
      return '<h3>' + name + '</h3><div class="tw"><table><tr><th>구분</th><th>정답률</th><th>푼 횟수</th></tr>' +
        keys.map(function (k) {
          var pct = Math.round(g[k][0] / g[k][1] * 100);
          return '<tr><td>' + esc(k) + '</td><td' + (pct < 70 ? ' class="low"' : '') + '>' + pct + '%</td><td>' + g[k][1] + '</td></tr>';
        }).join('') + '</table></div>';
    }
    var byDom = group(function (e) {
      var d = (e.u || '').split('.')[0];
      return d ? d + ' ' + (DOMAINS[d] || '') : '';
    }, '도메인별 정답률');
    var byType = group(function (e, id) {
      var q = BY[id];
      return q ? q.ty : '';
    }, '유형별 정답률');
    if (!byDom && !byType) return '';
    return '<section class="pr-weak"><h2 id="weak">내 약점 <span class="w">누적 기록 기준 · 정답률 낮은 순</span></h2>' +
      byDom + byType + '</section>';
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function start() {
    var n = parseInt(val('prN'), 10);
    var list = shuffle(filtered(current()).slice());
    state.pool = n ? list.slice(0, n) : list;
    state.i = 0; state.picked = [];
    state.exam = val('prMode') === 'exam';
    state.started = Date.now();
    state.end = state.exam ? state.started + state.pool.length * SEC * 1000 : 0;
    if (state.exam) startTick();
    render();
    top();
  }

  function retry(list) {
    state.pool = shuffle(list.slice());
    state.i = 0; state.picked = []; state.exam = false; state.end = 0;
    clearTick();
    render();
    top();
  }

  // ── 타이머 ─────────────────────────────────────────────
  function clearTick() { if (state.tick) { clearInterval(state.tick); state.tick = null; } }
  function left() { return Math.max(0, Math.round((state.end - Date.now()) / 1000)); }
  function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function startTick() {
    clearTick();
    state.tick = setInterval(function () {
      var el = document.getElementById('prClock');
      var s = left();
      if (el) {
        el.textContent = mmss(s);
        el.classList.toggle('hot', s <= 60);
      }
      if (s === 60) say('남은 시간 1분');
      if (s <= 0) { clearTick(); say('시간이 끝나 자동 제출합니다'); renderResult(); }
    }, 1000);
  }

  // ── 문항 ───────────────────────────────────────────────
  function render() { state.exam ? renderExam() : renderDrill(); }

  function markBtn(q) {
    return '<button class="ib pr-mark' + (marked(q.i) ? ' on' : '') + '" id="prMark" ' +
      'aria-pressed="' + (marked(q.i) ? 'true' : 'false') + '">' + (marked(q.i) ? '★ 북마크' : '☆ 북마크') + '</button>';
  }
  function bindMark(q) {
    var b = document.getElementById('prMark');
    if (!b) return;
    b.addEventListener('click', function () {
      var on = toggleMark(q.i);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? '★ 북마크' : '☆ 북마크';
      say(on ? '북마크에 넣었습니다' : '북마크에서 뺐습니다');
    });
  }
  function head(q) {
    var e = stat(q.i);
    return '<div class="pr-head">' +
      '<span class="pr-prog">' + (state.i + 1) + ' / ' + state.pool.length + '</span>' +
      (state.exam ? '<span class="pr-clock" id="prClock">' + mmss(left()) + '</span>' : '') +
      '<span class="tag">' + esc(q.ty) + '</span><span class="tag">난이도 ' + esc(q.d) + '</span>' +
      (e ? '<span class="pr-hist">전에 ' + e.r + '번 맞고 ' + e.w + '번 틀림</span>' : '') +
      '<a class="pr-unit" href="units/' + esc(q.t) + '.html">' + esc(q.t) + ' ' + esc(SHORT[q.t] || '') + '</a>' +
      markBtn(q) +
      '<button class="ib pr-lang" id="prLang">' + (state.showEn ? '한국어' : 'English') + '</button>' +
      '</div>';
  }
  function choices(q, picked, graded) {
    var letters = ['A', 'B', 'C', 'D'];
    var list = state.showEn ? q.ce : q.ck;
    return '<div class="pr-choices">' + letters.map(function (L) {
      var cls = 'pr-ch';
      if (graded) {
        if (L === q.a) cls += ' ok';
        else if (L === picked) cls += ' no';
      } else if (L === picked) cls += ' sel';
      return '<button class="' + cls + '" data-k="' + L + '"' + (graded ? ' disabled' : '') +
        ' aria-pressed="' + (L === picked ? 'true' : 'false') + '"><b>' + L + '</b>' + esc(list[L]) + '</button>';
    }).join('') + '</div>';
  }
  function bindCommon(q) {
    document.getElementById('prLang').addEventListener('click', function () {
      state.showEn = !state.showEn;
      PROG.d.en = state.showEn; PROG.save();
      render();
    });
    bindMark(q);
  }

  function renderDrill() {
    var q = state.pool[state.i];
    root.innerHTML = head(q) +
      '<p class="pr-stem">' + esc(state.showEn ? q.qe : q.qk) + '</p>' +
      choices(q, state.picked[state.i], state.picked[state.i] !== undefined) +
      '<div id="prAns"></div>';
    bindCommon(q);
    Array.prototype.forEach.call(root.querySelectorAll('.pr-ch'), function (b) {
      b.addEventListener('click', function () { answer(b.dataset.k); });
    });
    if (state.picked[state.i] !== undefined) explain(q, state.picked[state.i]);
  }

  function answer(k) {
    var q = state.pool[state.i];
    if (state.picked[state.i] !== undefined) return;
    state.picked[state.i] = k;
    var right = k === q.a;
    record(q, right);
    Array.prototype.forEach.call(root.querySelectorAll('.pr-ch'), function (b) {
      b.disabled = true;
      if (b.dataset.k === q.a) b.classList.add('ok');
      else if (b.dataset.k === k) b.classList.add('no');
    });
    explain(q, k);
    say(right ? '맞았습니다' : '틀렸습니다. 정답은 ' + q.a);
  }

  function explain(q, k) {
    var right = k === q.a;
    var why = Object.keys(q.w || {}).map(function (L) {
      return '<li><b>' + L + '</b> ' + esc(q.w[L]) + '</li>';
    }).join('');
    document.getElementById('prAns').innerHTML =
      '<div class="pr-ans ' + (right ? 'ok' : 'no') + '">' +
      '<p class="pr-verdict">' + (right ? '맞았습니다' : '틀렸습니다 — 정답은 ' + q.a) + '</p>' +
      '<p>' + esc(q.r) + '</p>' +
      (why ? '<ul class="pr-why">' + why + '</ul>' : '') +
      '<p class="pr-back">본문에서 확인 — ' + unitLink(q) + '</p>' +
      '<button class="ib pr-go" id="prNext">' +
      (state.i + 1 < state.pool.length ? '다음 문항' : '결과 보기') + '</button></div>';
    document.getElementById('prNext').addEventListener('click', next);
    document.getElementById('prNext').focus();
  }

  function next() {
    state.i += 1;
    if (state.i < state.pool.length) { render(); top(); }
    else renderResult();
  }

  // 시험 모드: 채점하지 않고 고르기만 한다. 번호판으로 앞뒤 문항을 오간다.
  function renderExam() {
    var q = state.pool[state.i];
    var pad = state.pool.map(function (x, n) {
      var cls = 'pr-pad' + (n === state.i ? ' cur' : '') +
        (state.picked[n] !== undefined ? ' done' : '') + (marked(x.i) ? ' mk' : '');
      return '<button class="' + cls + '" data-n="' + n + '" aria-label="' + (n + 1) + '번 문항' +
        (state.picked[n] !== undefined ? ', 답 고름' : ', 비어 있음') + '">' + (n + 1) + '</button>';
    }).join('');
    root.innerHTML = head(q) +
      '<p class="pr-stem">' + esc(state.showEn ? q.qe : q.qk) + '</p>' +
      choices(q, state.picked[state.i], false) +
      '<div class="pr-foot">' +
      '<button class="ib" id="prPrev"' + (state.i ? '' : ' disabled') + '>← 이전</button>' +
      '<button class="ib" id="prFwd"' + (state.i + 1 < state.pool.length ? '' : ' disabled') + '>다음 →</button>' +
      '<button class="ib pr-go" id="prSubmit">제출하고 채점</button>' +
      '</div>' +
      '<div class="pr-padbox" aria-label="문항 번호판">' + pad + '</div>' +
      '<p class="pr-note">고른 답은 제출할 때 한꺼번에 채점합니다. 시간이 끝나면 자동 제출됩니다.</p>';
    bindCommon(q);
    Array.prototype.forEach.call(root.querySelectorAll('.pr-ch'), function (b) {
      b.addEventListener('click', function () {
        state.picked[state.i] = b.dataset.k;
        if (state.i + 1 < state.pool.length) { state.i += 1; renderExam(); top(); }
        else renderExam();
      });
    });
    document.getElementById('prPrev').addEventListener('click', function () { if (state.i) { state.i -= 1; renderExam(); top(); } });
    document.getElementById('prFwd').addEventListener('click', function () { if (state.i + 1 < state.pool.length) { state.i += 1; renderExam(); top(); } });
    document.getElementById('prSubmit').addEventListener('click', function () {
      var blank = state.pool.length - state.picked.filter(function (x) { return x !== undefined; }).length;
      if (blank && !confirm('답을 고르지 않은 문항이 ' + blank + '개 있습니다. 그대로 제출할까요?')) return;
      renderResult();
    });
    Array.prototype.forEach.call(root.querySelectorAll('.pr-pad'), function (b) {
      b.addEventListener('click', function () { state.i = parseInt(b.dataset.n, 10); renderExam(); top(); });
    });
  }

  // ── 결과 ───────────────────────────────────────────────
  function renderResult() {
    clearTick();
    var total = state.pool.length;
    // 시험 모드는 여기서 한꺼번에 채점한다.
    if (state.exam) {
      state.pool.forEach(function (q, i) { record(q, state.picked[i] === q.a); });
    }
    var wrong = state.pool.filter(function (q, i) { return state.picked[i] !== q.a; });
    var right = total - wrong.length;
    var pct = Math.round((right / total) * 100);
    var byDom = {};
    state.pool.forEach(function (q, i) {
      var d = q.t.split('.')[0];
      byDom[d] = byDom[d] || [0, 0];
      byDom[d][1] += 1;
      if (state.picked[i] === q.a) byDom[d][0] += 1;
    });
    var rows = Object.keys(byDom).sort().map(function (d) {
      var p = Math.round(byDom[d][0] / byDom[d][1] * 100);
      return '<tr><td>' + d + ' ' + esc(DOMAINS[d] || '') + '</td><td' + (p < 70 ? ' class="low"' : '') + '>' +
        byDom[d][0] + ' / ' + byDom[d][1] + ' (' + p + '%)</td></tr>';
    }).join('');
    var list = state.pool.map(function (q, i) {
      if (state.picked[i] === q.a) return '';
      var why = Object.keys(q.w || {}).map(function (L) {
        return '<li><b>' + L + '</b> ' + esc(q.w[L]) + '</li>';
      }).join('');
      return '<li><details><summary>' + esc(q.t) + ' ' + esc(SHORT[q.t] || '') + ' — ' +
        esc(q.qk.slice(0, 54)) + '…</summary><div>' +
        '<p class="pr-verdict">정답 ' + q.a + ' · 내가 고른 답 ' + (state.picked[i] || '없음') + '</p>' +
        '<p>' + esc(q.r) + '</p>' + (why ? '<ul class="pr-why">' + why + '</ul>' : '') +
        '<p class="pr-back">본문에서 확인 — ' + unitLink(q) + '</p>' +
        '</div></details></li>';
    }).join('');
    var mins = Math.max(1, Math.round((Date.now() - state.started) / 60000));
    PROG.d.runs.push({ t: Date.now(), n: total, c: right, m: state.exam ? 'exam' : 'drill' });
    if (PROG.d.runs.length > 30) PROG.d.runs = PROG.d.runs.slice(-30);
    PROG.save();
    root.innerHTML =
      '<h2 class="pr-score">' + right + ' / ' + total + ' <span class="w">(' + pct + '%)</span></h2>' +
      '<p class="pr-avail">걸린 시간 약 ' + mins + '분' + (state.exam ? ' · 시험 모드' : '') + '</p>' +
      '<div class="tw"><table><tr><th>도메인</th><th>맞은 수</th></tr>' + rows + '</table></div>' +
      (wrong.length ? '<h3>틀린 문항 ' + wrong.length + '개 <span class="w">펼치면 해설과 본문 위치</span></h3>' +
        '<ul class="pr-wrong">' + list + '</ul>' : '<p>전부 맞았습니다.</p>') +
      '<div class="pr-foot">' +
      (wrong.length ? '<button class="ib pr-go" id="prRetry">틀린 것만 다시 (' + wrong.length + ')</button>' : '') +
      '<button class="ib" id="prAgain">조건 바꿔 다시</button>' +
      '<a class="ib" href="index.html">첫 화면 — 내 진도</a>' +
      '</div>' +
      '<p class="pr-note">틀린 문항은 이 기기에 저장됩니다. 나중에 ‘틀린 문항만’ 으로 다시 풀 수 있습니다.</p>';
    if (wrong.length) document.getElementById('prRetry').addEventListener('click', function () { retry(wrong); });
    document.getElementById('prAgain').addEventListener('click', function () { renderSetup(); top(); });
    say('채점 결과 ' + total + '문항 중 ' + right + '문항 정답, ' + pct + '퍼센트');
    top();
  }

  // 숫자키로 선택지 고르기, Enter 로 다음 문항, 시험 모드는 ←→ 로 이동.
  document.addEventListener('keydown', function (e) {
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    var map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    if (map[e.key]) {
      var b = root.querySelector('.pr-ch[data-k="' + map[e.key] + '"]');
      if (b && !b.disabled) { b.click(); e.preventDefault(); }
    } else if (e.key === 'Enter') {
      var n = document.getElementById('prNext') || document.getElementById('prFwd');
      if (n && !n.disabled) { n.click(); e.preventDefault(); }
    } else if (state.exam && e.key === 'ArrowLeft') {
      var p = document.getElementById('prPrev');
      if (p && !p.disabled) { p.click(); e.preventDefault(); }
    } else if (state.exam && e.key === 'ArrowRight') {
      var f = document.getElementById('prFwd');
      if (f && !f.disabled) { f.click(); e.preventDefault(); }
    }
  });

  renderSetup();
  // 첫 화면에서 '틀린 문항 다시 풀기' 등으로 들어온 경우 조건이 이미 맞춰져 있다.
  if (params.get('mode')) avail();
})();
