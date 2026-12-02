// 문제 풀기 화면. assets/questions.js (window.CISSP_QUESTIONS) 를 읽어
// 걸러내고 섞어서 한 문항씩 내고 채점한다. 저장은 하지 않는다(화면을 떠나면 사라진다).
(function () {
  var root = document.getElementById('practice');
  if (!root) return;
  var Q = window.CISSP_QUESTIONS || [];
  var DOMAINS = window.CISSP_DOMAINS || {};
  var UNITS = window.CISSP_UNITS || [];
  var SHORT = {};
  UNITS.forEach(function (u) { SHORT[u.id] = u.s; });

  var params = new URLSearchParams(location.search);
  var state = { pool: [], i: 0, picked: [], wrong: [], showEn: false };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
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
      return true;
    });
  }

  function current() {
    var f = {
      topic: params.get('topic') || '',
      domain: document.getElementById('prDom').value,
      type: document.getElementById('prType').value,
      diff: document.getElementById('prDiff').value
    };
    return f;
  }

  function option(v, label) { return '<option value="' + esc(v) + '">' + esc(label) + '</option>'; }

  function renderSetup() {
    var topic = params.get('topic') || '';
    var doms = Object.keys(DOMAINS).map(function (d) {
      return option(d, d + ' ' + DOMAINS[d]);
    }).join('');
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
      '<label>문항 수<select id="prN">' +
      [10, 20, 50].map(function (n) { return option(n, n + '문항'); }).join('') +
      option('0', '전체') + '</select></label>' +
      '</div>' +
      '<p class="pr-avail" id="prAvail"></p>' +
      '<button class="ib pr-go" id="prStart">시작</button>' +
      '</div>';
    ['prDom', 'prType', 'prDiff'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', avail);
    });
    document.getElementById('prStart').addEventListener('click', start);
    avail();
  }

  function avail() {
    var n = filtered(current()).length;
    document.getElementById('prAvail').textContent = '조건에 맞는 문항 ' + n + '개';
    document.getElementById('prStart').disabled = n === 0;
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function start() {
    var n = parseInt(document.getElementById('prN').value, 10);
    var list = shuffle(filtered(current()).slice());
    state.pool = n ? list.slice(0, n) : list;
    state.i = 0; state.picked = []; state.wrong = [];
    renderQuestion();
  }

  function retryWrong() {
    state.pool = shuffle(state.wrong.slice());
    state.i = 0; state.picked = []; state.wrong = [];
    renderQuestion();
  }

  function renderQuestion() {
    var q = state.pool[state.i];
    var letters = ['A', 'B', 'C', 'D'];
    var stem = state.showEn ? q.qe : q.qk;
    var choices = state.showEn ? q.ce : q.ck;
    root.innerHTML =
      '<div class="pr-head">' +
      '<span class="pr-prog">' + (state.i + 1) + ' / ' + state.pool.length + '</span>' +
      '<span class="tag">' + esc(q.ty) + '</span><span class="tag">난이도 ' + esc(q.d) + '</span>' +
      '<a class="pr-unit" href="units/' + esc(q.t) + '.html">' + esc(q.t) + ' ' + esc(SHORT[q.t] || '') + '</a>' +
      '<button class="ib pr-lang" id="prLang">' + (state.showEn ? '한국어' : 'English') + '</button>' +
      '</div>' +
      '<p class="pr-stem">' + esc(stem) + '</p>' +
      '<div class="pr-choices">' +
      letters.map(function (L) {
        return '<button class="pr-ch" data-k="' + L + '"><b>' + L + '</b>' + esc(choices[L]) + '</button>';
      }).join('') +
      '</div><div id="prAns"></div>';
    document.getElementById('prLang').addEventListener('click', function () {
      state.showEn = !state.showEn;
      renderQuestion();
    });
    Array.prototype.forEach.call(root.querySelectorAll('.pr-ch'), function (b) {
      b.addEventListener('click', function () { answer(b.dataset.k); });
    });
  }

  function answer(k) {
    var q = state.pool[state.i];
    if (state.picked[state.i] !== undefined) return;
    state.picked[state.i] = k;
    var right = k === q.a;
    if (!right) state.wrong.push(q);
    Array.prototype.forEach.call(root.querySelectorAll('.pr-ch'), function (b) {
      b.disabled = true;
      if (b.dataset.k === q.a) b.classList.add('ok');
      else if (b.dataset.k === k) b.classList.add('no');
    });
    var why = Object.keys(q.w || {}).map(function (L) {
      return '<li><b>' + L + '</b> ' + esc(q.w[L]) + '</li>';
    }).join('');
    document.getElementById('prAns').innerHTML =
      '<div class="pr-ans ' + (right ? 'ok' : 'no') + '">' +
      '<p class="pr-verdict">' + (right ? '맞았습니다' : '틀렸습니다 — 정답은 ' + q.a) + '</p>' +
      '<p>' + esc(q.r) + '</p>' +
      (why ? '<ul class="pr-why">' + why + '</ul>' : '') +
      '<button class="ib pr-go" id="prNext">' +
      (state.i + 1 < state.pool.length ? '다음 문항' : '결과 보기') + '</button></div>';
    document.getElementById('prNext').addEventListener('click', next);
    document.getElementById('prNext').focus();
  }

  function next() {
    state.i += 1;
    if (state.i < state.pool.length) renderQuestion();
    else renderResult();
  }

  function renderResult() {
    var total = state.pool.length;
    var wrong = state.wrong.length;
    var right = total - wrong;
    var pct = Math.round((right / total) * 100);
    var byDom = {};
    state.pool.forEach(function (q, i) {
      var d = q.t.split('.')[0];
      byDom[d] = byDom[d] || [0, 0];
      byDom[d][1] += 1;
      if (state.picked[i] === q.a) byDom[d][0] += 1;
    });
    var rows = Object.keys(byDom).sort().map(function (d) {
      return '<tr><td>' + d + ' ' + esc(DOMAINS[d] || '') + '</td><td>' +
        byDom[d][0] + ' / ' + byDom[d][1] + '</td></tr>';
    }).join('');
    var list = state.wrong.map(function (q) {
      return '<li><a href="units/' + esc(q.t) + '.html">' + esc(q.t) + ' ' + esc(SHORT[q.t] || '') + '</a> — ' +
        esc(q.qk.slice(0, 60)) + '…</li>';
    }).join('');
    root.innerHTML =
      '<h2 class="pr-score">' + right + ' / ' + total + ' <span class="w">(' + pct + '%)</span></h2>' +
      '<div class="tw"><table><tr><th>도메인</th><th>맞은 수</th></tr>' + rows + '</table></div>' +
      (wrong ? '<h3>틀린 문항 ' + wrong + '개</h3><ul class="pr-wrong">' + list + '</ul>' : '<p>전부 맞았습니다.</p>') +
      '<div class="pr-foot">' +
      (wrong ? '<button class="ib pr-go" id="prRetry">틀린 것만 다시</button>' : '') +
      '<button class="ib" id="prAgain">조건 바꿔 다시</button></div>' +
      '<p class="pr-note">점수는 저장되지 않습니다. 화면을 떠나면 사라집니다.</p>';
    if (wrong) document.getElementById('prRetry').addEventListener('click', retryWrong);
    document.getElementById('prAgain').addEventListener('click', renderSetup);
  }

  // 숫자키로 선택지 고르기, Enter 로 다음 문항.
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    var map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    if (map[e.key]) {
      var b = root.querySelector('.pr-ch[data-k="' + map[e.key] + '"]');
      if (b && !b.disabled) { b.click(); e.preventDefault(); }
    } else if (e.key === 'Enter') {
      var n = document.getElementById('prNext');
      if (n) { n.click(); e.preventDefault(); }
    }
  });

  renderSetup();
})();
