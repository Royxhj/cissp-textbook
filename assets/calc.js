// 계산 연습기. 문제은행의 계산 문항은 27개뿐이라 두어 번 풀면 답을 외워 버린다.
// 여기서는 공식은 그대로 두고 숫자만 바꿔 얼마든지 낸다. 지어낸 지식이 아니라
// CISSP 가 쓰는 정해진 식(SLE·ALE·통제 가치·가용성)을 그대로 쓴다.
(function () {
  var root = document.getElementById('calc');
  if (!root) return;
  var PROG = window.CISSP_PROG || { d: {}, save: function () {}, lazy: function () {} };
  var say = window.CISSP_SAY || function () {};
  PROG.d.calc = PROG.d.calc || {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function num(n) { return Math.round(n * 1000) / 1000; }

  // ── 문제 생성기 ────────────────────────────────────────
  // 각 생성기는 {k, q, a, unit, tol, how, 단원} 을 돌려준다.
  // a 는 정답(숫자), tol 은 허용 오차, how 는 풀이 과정.
  var GEN = {
    sle: function () {
      var av = ri(2, 60) * 1000000, ef = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]);
      return {
        k: 'SLE', u: '원', unit: 'D1.9',
        q: '자산 가치(AV)가 ' + won(av) + '이고 한 번의 사고로 그 가치의 ' + (ef * 100) + '%가 손실된다. ' +
           '단일 손실 예상액(SLE)은?',
        a: av * ef, tol: 1,
        how: 'SLE = AV × EF = ' + won(av) + ' × ' + ef + ' = <b>' + won(av * ef) + '</b>'
      };
    },
    aro: function () {
      var years = pick([2, 3, 4, 5, 8, 10, 20, 25]);
      return {
        k: 'ARO', u: '회/년', unit: 'D1.9',
        q: '같은 사고가 평균 ' + years + '년에 한 번 일어난다. 연간 발생률(ARO)은?',
        a: 1 / years, tol: 0.0005,
        how: 'ARO = 1 ÷ ' + years + '년 = <b>' + num(1 / years) + '회/년</b>. ' +
             '1년에 여러 번이면 1보다 큰 값이 된다(예: 분기마다 = 4).'
      };
    },
    ale: function () {
      var av = ri(5, 80) * 1000000, ef = pick([0.1, 0.2, 0.25, 0.3, 0.5]), years = pick([2, 4, 5, 10]);
      var sle = av * ef, aro = 1 / years;
      return {
        k: 'ALE', u: '원', unit: 'D1.9',
        q: '자산 가치 ' + won(av) + ', 노출 계수 ' + ef + ', 사고는 ' + years + '년에 한 번 일어난다. ' +
           '연간 손실 예상액(ALE)은?',
        a: sle * aro, tol: 1,
        how: 'SLE = AV × EF = ' + won(sle) + ' · ARO = 1/' + years + ' = ' + num(aro) + '<br>' +
             'ALE = SLE × ARO = <b>' + won(Math.round(sle * aro)) + '</b>'
      };
    },
    value: function () {
      var before = ri(10, 90) * 1000000;
      var after = Math.round(before * pick([0.1, 0.2, 0.3, 0.4, 0.5]));
      var cost = ri(2, 40) * 1000000;
      var v = before - after - cost;
      return {
        k: '통제 가치', u: '원', unit: 'D1.9',
        q: '통제 도입 전 ALE 가 ' + won(before) + ', 도입 후 ALE 가 ' + won(after) + ', ' +
           '통제의 연간 비용이 ' + won(cost) + '이다. 통제의 연간 가치는? (음수면 음수로)',
        a: v, tol: 1,
        how: '통제 가치 = (도입 전 ALE − 도입 후 ALE) − 연간 비용<br>= ' + won(before - after) +
             ' − ' + won(cost) + ' = <b>' + won(v) + '</b><br>' +
             (v > 0 ? '양수이므로 경제적으로 타당하다.'
                    : '음수이므로 경제성만 보면 도입하지 않는 것이 타당하다. ' +
                      '다만 규제가 요구하는 통제는 경제성과 무관하게 도입해야 한다.')
      };
    },
    avail: function () {
      var mtbf = ri(200, 4000), mttr = ri(2, 40);
      var a = mtbf / (mtbf + mttr) * 100;
      return {
        k: '가용성', u: '%', unit: 'D7.10',
        q: '어떤 시스템의 MTBF 가 ' + mtbf + '시간, MTTR 이 ' + mttr + '시간이다. 가용성은? (% 소수 둘째 자리까지)',
        a: a, tol: 0.05,
        how: '가용성 = MTBF ÷ (MTBF + MTTR) = ' + mtbf + ' ÷ ' + (mtbf + mttr) +
             ' = <b>' + a.toFixed(2) + '%</b><br>MTBF 는 고장 사이 평균 시간, MTTR 은 복구에 걸리는 평균 시간이다.'
      };
    },
    downtime: function () {
      var nines = pick([99, 99.9, 99.95, 99.99]);
      var mins = (100 - nines) / 100 * 365 * 24 * 60;
      return {
        k: '허용 다운타임', u: '분/년', unit: 'D7.10',
        q: 'SLA 가 가용성 ' + nines + '%를 보장한다. 1년(365일) 기준 허용되는 다운타임은 몇 분인가?',
        a: mins, tol: Math.max(0.5, mins * 0.01),
        how: '연간 전체 ' + (365 * 24 * 60).toLocaleString('ko-KR') + '분 × (100 − ' + nines + ')% = <b>' +
             Math.round(mins).toLocaleString('ko-KR') + '분</b> ' +
             '(약 ' + num(mins / 60) + '시간). 9 가 하나 늘 때마다 허용 시간은 1/10 이 된다.'
      };
    },
    roi: function () {
      var before = ri(20, 90) * 1000000;
      var cut = pick([0.5, 0.6, 0.7, 0.8]);
      var cost = ri(3, 30) * 1000000;
      var saved = before * cut;
      var roi = (saved - cost) / cost * 100;
      return {
        k: '통제 ROI', u: '%', unit: 'D1.9',
        q: '연간 손실 예상액 ' + won(before) + '을 ' + (cut * 100) + '% 줄여 주는 통제가 있다. ' +
           '이 통제의 연간 비용이 ' + won(cost) + '일 때 투자수익률(ROI)은? (% 소수 첫째 자리까지)',
        a: roi, tol: 0.5,
        how: '줄인 손실 = ' + won(before) + ' × ' + cut + ' = ' + won(saved) + '<br>' +
             'ROI = (줄인 손실 − 비용) ÷ 비용 × 100 = (' + won(saved) + ' − ' + won(cost) + ') ÷ ' +
             won(cost) + ' × 100 = <b>' + roi.toFixed(1) + '%</b>'
      };
    }
  };
  var KINDS = [
    ['sle', 'SLE — 단일 손실 예상액'],
    ['aro', 'ARO — 연간 발생률'],
    ['ale', 'ALE — 연간 손실 예상액'],
    ['value', '통제 가치 — 도입 타당성'],
    ['roi', '통제 ROI'],
    ['avail', '가용성 — MTBF·MTTR'],
    ['downtime', '허용 다운타임 — SLA']
  ];

  var state = { kinds: KINDS.map(function (k) { return k[0]; }), cur: null, n: 0, ok: 0, streak: 0 };

  function renderSetup() {
    var s = PROG.d.calc;
    var rows = KINDS.map(function (k) {
      var e = s[k[0]];
      return '<tr><td><label><input type="checkbox" class="cKind" value="' + k[0] + '" checked> ' +
        esc(k[1]) + '</label></td><td>' + (e ? e.r + ' / ' + e.n : '—') + '</td></tr>';
    }).join('');
    root.innerHTML =
      '<p class="lead">숫자만 바꿔 계속 냅니다. 공식이 손에 붙을 때까지 돌리세요.</p>' +
      '<div class="tw"><table><tr><th>낼 유형</th><th>맞은 수 / 푼 수</th></tr>' + rows + '</table></div>' +
      '<p class="pr-avail">답은 숫자만 적습니다. 원 단위는 쉼표를 넣어도 되고, %는 숫자만 적습니다.</p>' +
      '<button class="ib pr-go" id="cxStart">시작</button>';
    document.getElementById('cxStart').addEventListener('click', function () {
      var ks = Array.prototype.filter.call(root.querySelectorAll('.cKind'), function (b) { return b.checked; })
        .map(function (b) { return b.value; });
      if (!ks.length) return;
      state.kinds = ks; state.n = 0; state.ok = 0; state.streak = 0;
      nextQ();
    });
  }

  function nextQ() {
    var g = pick(state.kinds);
    state.cur = GEN[g]();
    state.cur.g = g;
    render();
  }

  function render() {
    var c = state.cur;
    root.innerHTML =
      '<div class="pr-head">' +
      '<span class="pr-prog">' + state.ok + ' / ' + state.n + '</span>' +
      '<span class="tag">' + esc(c.k) + '</span>' +
      (state.streak >= 3 ? '<span class="pr-hist">연속 ' + state.streak + '문항 정답</span>' : '') +
      '<a class="pr-unit" href="units/' + esc(c.unit) + '.html">' + esc(c.unit) + ' 본문</a>' +
      '<button class="ib pr-lang" id="cxEnd">그만하기</button>' +
      '</div>' +
      '<p class="pr-stem">' + esc(c.q) + '</p>' +
      '<div class="cx-in"><input id="cxA" type="text" inputmode="decimal" autocomplete="off" ' +
      'aria-label="답" placeholder="숫자만"><span class="cx-u">' + esc(c.u) + '</span>' +
      '<button class="ib pr-go" id="cxGo">채점</button></div>' +
      '<div id="cxOut"></div>';
    document.getElementById('cxGo').addEventListener('click', grade);
    document.getElementById('cxEnd').addEventListener('click', function () { renderSetup(); });
    var box = document.getElementById('cxA');
    box.focus();
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); grade(); }
    });
  }

  function parse(v) {
    v = String(v).replace(/[,\s원%]/g, '');
    if (!v) return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  function grade() {
    var c = state.cur, out = document.getElementById('cxOut');
    if (out.getAttribute('data-done')) { nextQ(); return; }
    var v = parse(document.getElementById('cxA').value);
    if (v === null) { out.innerHTML = '<p class="pr-note">숫자를 적어 주세요.</p>'; return; }
    var right = Math.abs(v - c.a) <= c.tol;
    state.n += 1;
    if (right) { state.ok += 1; state.streak += 1; } else { state.streak = 0; }
    var s = PROG.d.calc[key(c)] || { n: 0, r: 0 };
    s.n += 1; if (right) s.r += 1;
    PROG.d.calc[key(c)] = s;
    PROG.lazy();
    out.setAttribute('data-done', '1');
    out.innerHTML =
      '<div class="pr-ans ' + (right ? 'ok' : 'no') + '">' +
      '<p class="pr-verdict">' + (right ? '맞았습니다' : '틀렸습니다 — 정답 ' + fmt(c)) + '</p>' +
      '<p>' + c.how + '</p>' +
      '<button class="ib pr-go" id="cxNext">다음 문제</button></div>';
    document.getElementById('cxNext').addEventListener('click', nextQ);
    document.getElementById('cxNext').focus();
    say(right ? '맞았습니다' : '틀렸습니다. 정답은 ' + fmt(c));
  }
  function key(c) { return c.g; }
  function fmt(c) {
    if (c.u === '원') return won(Math.round(c.a));
    if (c.u === '%') return (Math.round(c.a * 100) / 100) + '%';
    return num(c.a) + c.u;
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && document.getElementById('cxNext')) {
      document.getElementById('cxNext').click(); e.preventDefault();
    }
  });

  renderSetup();
})();
