// 계산 연습기. 문제은행의 계산 문항은 27개뿐이라 두어 번 풀면 답을 외워 버린다.
// 여기서는 공식은 그대로 두고 숫자만 바꿔 얼마든지 낸다. 지어낸 지식이 아니라
// CISSP 가 쓰는 정해진 식(SLE·ALE·통제 가치·가용성·MTD = RTO + WRT·CIDR·키 개수)을 그대로 쓴다.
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
    },
    rto: function () {
      var mtd = pick([4, 6, 8, 12, 24, 36, 48, 72]);
      var wrt = pick([1, 2, 3, 4, 6, 8]);
      if (wrt >= mtd) wrt = 1;
      return {
        k: 'RTO 상한', u: '시간', unit: 'D1.7',
        q: 'BIA 결과 어떤 업무의 최대 허용 중단 시간(MTD)이 ' + mtd + '시간으로 나왔다. ' +
           '복구된 시스템에서 밀린 입력과 검증을 거쳐 정상 업무로 돌아가는 데(WRT) ' + wrt + '시간이 걸린다. ' +
           '복구 목표 시간(RTO)은 최대 몇 시간이어야 하는가?',
        a: mtd - wrt, tol: 0.01,
        how: 'MTD = RTO + WRT 이므로 RTO = MTD − WRT = ' + mtd + ' − ' + wrt +
             ' = <b>' + (mtd - wrt) + '시간</b><br>' +
             'RTO 를 MTD 와 같은 ' + mtd + '시간으로 잡는 것이 전형적인 오답이다. ' +
             'WRT ' + wrt + '시간을 더하면 ' + (mtd + wrt) + '시간이 되어 MTD 를 넘는다.'
      };
    },
    mtd: function () {
      var rto = pick([2, 3, 4, 6, 8, 12, 24]);
      var wrt = pick([1, 2, 3, 4, 6]);
      return {
        k: 'MTD', u: '시간', unit: 'D1.7',
        q: '복구 계획이 시스템을 ' + rto + '시간 안에 되살리고(RTO), 되살린 뒤 업무 정상화에 ' +
           wrt + '시간을 더 쓴다(WRT). 이 계획으로 감당할 수 있는 최대 허용 중단 시간(MTD)은 몇 시간인가?',
        a: rto + wrt, tol: 0.01,
        how: 'MTD = RTO + WRT = ' + rto + ' + ' + wrt + ' = <b>' + (rto + wrt) + '시간</b><br>' +
             'MTD 가 이보다 짧은 업무에는 이 계획을 쓸 수 없다. RTO 만 보고 ' + rto +
             '시간이라고 답하면 업무가 실제로 멈춰 있는 시간을 과소평가한다.'
      };
    },
    gap: function () {
      var mtd = pick([4, 6, 8, 12, 24, 48]);
      var wrt = pick([1, 2, 3, 4]);
      var over = pick([1, 2, 3, 5, 6, 10]);
      var rto = mtd - wrt + over;
      return {
        k: 'MTD 초과분', u: '시간', unit: 'D1.7',
        q: 'MTD 가 ' + mtd + '시간으로 정해진 업무다. 복구 훈련에서 시스템 복구에 ' + rto +
           '시간, 그 뒤 업무 정상화에 ' + wrt + '시간이 걸렸다. 실제 중단 시간은 MTD 를 몇 시간 초과하는가?',
        a: over, tol: 0.01,
        how: '실제 중단 = RTO + WRT = ' + rto + ' + ' + wrt + ' = ' + (rto + wrt) + '시간<br>' +
             '초과 = ' + (rto + wrt) + ' − ' + mtd + ' = <b>' + over + '시간</b><br>' +
             '이 격차는 RTO 를 줄이거나(이중화, 핫 사이트, 자동 전환) WRT 를 줄여서(밀린 입력 절차의 자동화) ' +
             '메운다. MTD 를 늘려 맞추는 것은 BIA 결과를 뒤집는 일이므로 업무 책임자가 결정한다.'
      };
    },
    rpo: function () {
      var rpo = pick([5, 10, 15, 30, 60]);
      var cyc = rpo * pick([2, 3, 4, 6]);
      return {
        k: 'RPO 초과분', u: '분', unit: 'D1.7',
        q: '어떤 데이터베이스의 RPO 가 ' + rpo + '분으로 정해져 있다. 그런데 복제는 실제로 ' + cyc +
           '분마다 한 번 돌아간다. 가장 나쁜 시점에 장애가 났다면 데이터 손실은 RPO 를 몇 분 초과하는가?',
        a: cyc - rpo, tol: 0.01,
        how: '가장 나쁜 경우는 다음 복제 직전에 장애가 나는 것이므로 손실은 복제 주기 전체인 ' + cyc + '분이다.<br>' +
             '초과 = ' + cyc + ' − ' + rpo + ' = <b>' + (cyc - rpo) + '분</b><br>' +
             'RPO 는 장애 이전의 시간 축을 보는 지표다. 핫 사이트나 서버 이중화로 RTO 를 줄여도 이 격차는 그대로이고, ' +
             '복제 주기를 ' + rpo + '분 이하로 줄여야 메워진다.'
      };
    },
    rpocyc: function () {
      var rpo = pick([5, 10, 15, 20, 30, 45, 60, 90, 120, 240, 360, 720]);
      return {
        k: 'RPO 복제 횟수', u: '회/일', unit: 'D1.7',
        q: 'RPO 가 ' + rpo + '분인 시스템이다. 이 RPO 를 지키려면 백업이나 복제를 하루에 최소 몇 번 ' +
           '돌려야 하는가? (하루 1,440분 기준)',
        a: 1440 / rpo, tol: 0.01,
        how: '허용 손실 폭이 ' + rpo + '분이므로 복제 간격도 ' + rpo + '분 이하여야 한다.<br>' +
             '1,440 ÷ ' + rpo + ' = <b>' + (1440 / rpo) + '회/일</b><br>' +
             'RPO 를 절반으로 줄이면 횟수와 비용은 두 배가 된다. 짧은 RPO 를 요구할 때는 그 비용을 함께 봐야 한다.'
      };
    },
    hosts: function () {
      var p = pick([22, 23, 24, 25, 26, 27, 28, 29, 30]);
      var base = pick(['10.' + ri(0, 255) + '.' + ri(0, 255), '192.168.' + ri(0, 255), '172.' + ri(16, 31) + '.' + ri(0, 255)]);
      var total = Math.pow(2, 32 - p);
      return {
        k: '호스트 수', u: '개', unit: 'D4.1',
        q: '방화벽 규칙에 ' + base + '.0/' + p + ' 대역이 적혀 있다. ' +
           '이 대역에서 호스트에 실제로 배정할 수 있는 주소는 몇 개인가?',
        a: total - 2, tol: 0.01,
        how: '호스트 비트가 ' + (32 - p) + '개이므로 전체 주소는 2^' + (32 - p) + ' = ' +
             total.toLocaleString('ko-KR') + '개다.<br>' +
             '여기서 네트워크 주소(호스트 비트 전부 0)와 브로드캐스트 주소(전부 1)를 빼면 ' +
             '<b>' + (total - 2).toLocaleString('ko-KR') + '개</b>다.<br>' +
             '−2 를 잊고 전체 주소 수를 그대로 답하는 것이 전형적인 오답이다. ' +
             '점대점 링크에 쓰는 /31 만 예외로 2개를 다 쓴다.'
      };
    },
    prefix: function () {
      var p = pick([22, 23, 24, 25, 26, 27, 28, 29]);
      // 한 단계 더 자른 /p+1 로는 모자라고 /p 에는 들어가는 대수만 고른다.
      var small = Math.pow(2, 31 - p) - 2, big = Math.pow(2, 32 - p) - 2;
      var need = ri(small + 1, big);
      return {
        k: '프리픽스 선택', u: '', unit: 'D4.1',
        q: '서버 ' + need + '대를 담을 서브넷을 하나 잘라야 한다. 주소를 낭비하지 않으면서 ' +
           '충분한 가장 작은 서브넷의 프리픽스 길이는? (/ 뒤의 숫자만 적는다)',
        a: p, tol: 0.01,
        how: '/' + p + ' 의 호스트 비트는 ' + (32 - p) + '개이므로 2^' + (32 - p) + ' − 2 = ' +
             (Math.pow(2, 32 - p) - 2) + '대를 담는다. ' + need + '대에 충분하다.<br>' +
             '한 단계 더 자른 /' + (p + 1) + ' 의 수용량은 ' + small + '대라 모자란다. ' +
             '따라서 답은 <b>/' + p + '</b>.<br>' +
             '프리픽스 숫자가 1 커질 때마다 담을 수 있는 호스트는 절반이 된다.'
      };
    },
    block: function () {
      var p = pick([25, 26, 27, 28, 29, 30]);
      var size = Math.pow(2, 32 - p);
      var mask = 256 - size;
      // 네트워크 주소나 브로드캐스트 주소 자체를 호스트라고 내지 않는다.
      var net = ri(0, Math.floor(255 / size)) * size;
      var bcast = net + size - 1;
      var host = ri(net + 1, bcast - 1);
      var base = pick(['10.1.' + ri(0, 255), '192.168.' + ri(0, 255), '172.' + ri(16, 31) + '.' + ri(0, 255)]);
      return {
        k: '브로드캐스트 주소', u: '', unit: 'D4.1',
        q: '어떤 호스트의 주소가 ' + base + '.' + host + ' 이고 /' + p + ' 서브넷에 속한다. ' +
           '이 서브넷의 브로드캐스트 주소에서 마지막 옥텟은 얼마인가? (숫자만 적는다)',
        a: bcast, tol: 0.01,
        how: '/' + p + ' 의 넷마스크 마지막 옥텟은 ' + mask + ' 이므로 블록 크기는 256 − ' + mask +
             ' = ' + size + '이다.<br>' +
             '경계가 ' + size + ' 단위로 서므로 이 호스트는 .' + net + ' 블록에 속한다.<br>' +
             '네트워크 주소 ' + base + '.' + net + ' · 브로드캐스트 ' + base + '.<b>' + bcast + '</b> · ' +
             '쓸 수 있는 범위 .' + (net + 1) + ' ~ .' + (bcast - 1) + '<br>' +
             '블록 크기 = 256 − 넷마스크 마지막 옥텟. 이 한 줄로 암산한다.'
      };
    },
    widen: function () {
      var narrow = pick([24, 25, 26, 27, 28]);
      var wide = narrow - pick([1, 2, 3, 4, 8]);
      var a = (Math.pow(2, 32 - wide) - 2) - (Math.pow(2, 32 - narrow) - 2);
      return {
        k: '과다 허용 범위', u: '개', unit: 'D4.1',
        q: '규칙에 /' + narrow + ' 대역으로 적어야 할 것을 실수로 /' + wide + ' 대역으로 적었다. ' +
           '의도보다 몇 개의 주소가 더 열렸는가?',
        a: a, tol: 0.01,
        how: '/' + wide + ' → ' + (Math.pow(2, 32 - wide) - 2).toLocaleString('ko-KR') + '개 · /' + narrow +
             ' → ' + (Math.pow(2, 32 - narrow) - 2).toLocaleString('ko-KR') + '개<br>' +
             '차이 = <b>' + a.toLocaleString('ko-KR') + '개</b><br>' +
             '프리픽스가 1 작아질 때마다 범위는 두 배가 된다. ' +
             '방화벽·보안 그룹·네트워크 ACL 규칙 검토에서 가장 흔히 발견되는 과다 허용이 이 숫자 하나 차이다.'
      };
    },
    split: function () {
      var parent = pick([16, 20, 22, 24]);
      var child = parent + pick([1, 2, 3, 4]);
      var n = Math.pow(2, child - parent);
      return {
        k: '분할 개수', u: '개', unit: 'D4.1',
        q: '/' + parent + ' 대역 하나를 /' + child + ' 서브넷으로 똑같이 잘라 쓰려고 한다. ' +
           '서브넷 몇 개가 나오는가?',
        a: n, tol: 0.01,
        how: '빌려 오는 호스트 비트가 ' + child + ' − ' + parent + ' = ' + (child - parent) + '개이므로 ' +
             '2^' + (child - parent) + ' = <b>' + n + '개</b>로 나뉜다.<br>' +
             '각 서브넷은 2^' + (32 - child) + ' − 2 = ' + (Math.pow(2, 32 - child) - 2).toLocaleString('ko-KR') +
             '대를 담는다.<br>' +
             '잘게 자를수록 세그멘테이션은 촘촘해지지만 서브넷마다 주소 2개씩을 더 버린다.'
      };
    },
    symkeys: function () {
      var n = ri(8, 400);
      return {
        k: '대칭키 개수', u: '개', unit: 'D3.6',
        q: '조직 구성원 ' + n + '명이 서로 둘씩 안전하게 통신하려 한다. 대칭키만 쓴다면 몇 개의 키가 필요한가?',
        a: n * (n - 1) / 2, tol: 0.01,
        how: '대칭키 수 = n(n−1)/2 = ' + n + ' × ' + (n - 1) + ' ÷ 2 = <b>' +
             (n * (n - 1) / 2).toLocaleString('ko-KR') + '개</b><br>' +
             '같은 인원을 비대칭으로 하면 각자 키 쌍 하나씩, 2n = ' + (2 * n) + '개면 된다. ' +
             '대칭키의 확장성 문제가 이 두 숫자의 차이다.'
      };
    },
    asymgap: function () {
      var n = ri(12, 300);
      var sym = n * (n - 1) / 2;
      return {
        k: '대칭 대 비대칭', u: '개', unit: 'D3.6',
        q: n + '명 환경에서 대칭키 방식이 요구하는 키 개수는 비대칭키 방식보다 몇 개 더 많은가?',
        a: sym - 2 * n, tol: 0.01,
        how: '대칭 n(n−1)/2 = ' + sym.toLocaleString('ko-KR') + '개 · 비대칭 2n = ' + (2 * n) + '개<br>' +
             '차이 = <b>' + (sym - 2 * n).toLocaleString('ko-KR') + '개</b><br>' +
             '대칭키는 인원의 제곱에 비례해 늘고 비대칭키는 인원에 비례해 늘어난다. ' +
             'PKI 가 해결한 것이 바로 이 키 분배와 확장성 문제다.'
      };
    },
    addkey: function () {
      var n = ri(20, 300);
      return {
        k: '키 증가분', u: '개', unit: 'D3.6',
        q: '지사 ' + n + '곳이 대칭키로 서로 통신하고 있다. 지사 한 곳을 더 열면 관리할 키는 몇 개 늘어나는가?',
        a: n, tol: 0.01,
        how: '(' + (n + 1) + ' × ' + n + ' ÷ 2) − (' + n + ' × ' + (n - 1) + ' ÷ 2) = ' +
             ((n + 1) * n / 2).toLocaleString('ko-KR') + ' − ' + (n * (n - 1) / 2).toLocaleString('ko-KR') +
             ' = <b>' + n + '개</b><br>' +
             '새로 들어온 쪽이 기존 ' + n + '곳 각각과 키를 나눠야 하므로 증가분은 언제나 기존 인원 수와 같다. ' +
             '한 곳 늘릴 때마다 이만큼씩 늘어나는 것이 대칭키 분배의 한계다.'
      };
    },
    birthday: function () {
      var bits = pick([128, 160, 224, 256, 384, 512]);
      return {
        k: '충돌 저항성', u: '비트', unit: 'D3.6',
        q: bits + '비트 해시 함수가 있다. 생일 공격을 고려할 때 이 해시의 충돌 저항성은 몇 비트 수준인가?',
        a: bits / 2, tol: 0.01,
        how: '생일 역설 때문에 n비트 해시의 충돌 저항성은 n/2 비트다. ' + bits + ' ÷ 2 = <b>' +
             (bits / 2) + '비트</b><br>' +
             '원상 저항성(preimage)은 ' + bits + '비트 그대로다. 줄어드는 것은 충돌 저항성뿐이다.<br>' +
             '그래서 서명용 해시는 원하는 보안 강도의 두 배 길이를 고른다.'
      };
    },
    grover: function () {
      var want = pick([64, 96, 112, 128, 192, 256]);
      return {
        k: '양자 대비 키 길이', u: '비트', unit: 'D3.6',
        q: 'Grover 알고리즘을 전제할 때 대칭키의 유효 강도 ' + want +
           '비트를 확보하려면 키 길이를 몇 비트로 잡아야 하는가?',
        a: want * 2, tol: 0.01,
        how: 'Grover 는 탐색을 제곱근으로 줄이므로 대칭키의 유효 강도가 절반이 된다. ' +
             '따라서 필요한 키 길이는 ' + want + ' × 2 = <b>' + (want * 2) + '비트</b>다.<br>' +
             'AES-128 이 양자 이후 유효 64비트가 되므로 AES-256 으로 올려 128비트를 확보한다는 것이 같은 계산이다.<br>' +
             '비대칭은 사정이 다르다. Shor 는 RSA·DH·ECC 를 키 길이로 막을 수 없게 만들기 때문에 알고리즘 자체를 바꿔야 한다.'
      };
    },
    keyspace: function () {
      var from = pick([56, 64, 80, 112, 128, 192]);
      var add = pick([1, 2, 4, 8, 16]);
      return {
        k: '키 공간 배수', u: '배', unit: 'D3.7',
        q: '키 길이를 ' + from + '비트에서 ' + (from + add) +
           '비트로 늘렸다. 무차별 대입이 뒤져야 할 키 공간은 몇 배가 되는가?',
        a: Math.pow(2, add), tol: 0.01,
        how: '키 공간은 2^(키 길이)이므로 늘어난 비트 수만큼 거듭제곱이 커진다. ' +
             '2^' + (from + add) + ' ÷ 2^' + from + ' = 2^' + add + ' = <b>' +
             Math.pow(2, add).toLocaleString('ko-KR') + '배</b><br>' +
             '1비트만 늘려도 두 배가 된다. 이것이 짧은 키를 조금 늘리는 것만으로 효과가 큰 이유다.<br>' +
             '다만 늘어나는 것은 무차별 대입 비용뿐이다. 구현 결함이나 부채널, 약한 비밀번호는 키 길이로 막지 못한다.'
      };
    }
  };
  // 세 번째 값은 설정 화면에서 묶어 보여 줄 계열 이름이다.
  var KINDS = [
    ['sle', 'SLE — 단일 손실 예상액', '위험 정량화'],
    ['aro', 'ARO — 연간 발생률', '위험 정량화'],
    ['ale', 'ALE — 연간 손실 예상액', '위험 정량화'],
    ['value', '통제 가치 — 도입 타당성', '위험 정량화'],
    ['roi', '통제 ROI', '위험 정량화'],
    ['avail', '가용성 — MTBF·MTTR', '가용성'],
    ['downtime', '허용 다운타임 — SLA', '가용성'],
    ['rto', 'RTO 상한 — MTD = RTO + WRT', 'BIA 시간 지표'],
    ['mtd', 'MTD — RTO 와 WRT 의 합', 'BIA 시간 지표'],
    ['gap', 'MTD 초과분 — 복구 역량 격차', 'BIA 시간 지표'],
    ['rpo', 'RPO 초과분 — 복제 주기', 'BIA 시간 지표'],
    ['rpocyc', 'RPO — 하루 복제 횟수', 'BIA 시간 지표'],
    ['hosts', '호스트 수 — CIDR 프리픽스', '네트워크 서브넷'],
    ['prefix', '프리픽스 선택 — 필요한 대수', '네트워크 서브넷'],
    ['block', '브로드캐스트 주소 — 블록 경계', '네트워크 서브넷'],
    ['widen', '과다 허용 — 프리픽스 한 칸', '네트워크 서브넷'],
    ['split', '분할 개수 — 서브네팅', '네트워크 서브넷'],
    ['symkeys', '대칭키 개수 — n(n−1)/2', '암호'],
    ['asymgap', '대칭 대 비대칭 — 키 개수 차이', '암호'],
    ['addkey', '키 증가분 — 한 곳 늘릴 때', '암호'],
    ['birthday', '충돌 저항성 — 생일 공격', '암호'],
    ['grover', '양자 대비 키 길이 — Grover', '암호'],
    ['keyspace', '키 공간 배수 — 무차별 대입', '암호']
  ];

  var state = { kinds: KINDS.map(function (k) { return k[0]; }), cur: null, n: 0, ok: 0, streak: 0 };

  function renderSetup() {
    var s = PROG.d.calc;
    var group = null;
    var rows = KINDS.map(function (k) {
      var e = s[k[0]], head = '';
      if (k[2] !== group) { group = k[2]; head = '<tr><th colspan="2">' + esc(group) + '</th></tr>'; }
      return head + '<tr><td><label><input type="checkbox" class="cKind" value="' + k[0] + '" checked> ' +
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
      // stopPropagation 이 없으면 같은 엔터가 아래의 document 핸들러까지 올라간다.
      // grade() 가 방금 만든 '다음 문제' 버튼을 그 핸들러가 눌러 버려서,
      // 채점은 되는데 풀이는 한 번도 보이지 않고 다음 문제로 넘어갔다.
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); grade(); }
    });
  }

  function parse(v) {
    // 단위까지 적어도 받아 준다. '5시간', '24회/일', '150분' 모두 숫자로 읽는다.
    v = String(v).replace(/[,\s원%\/시간분회년일개배비트]/g, '');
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
    return num(c.a).toLocaleString('ko-KR') + c.u;
  }

  document.addEventListener('keydown', function (e) {
    // 입력칸에서 오는 엔터는 받지 않는다. 이 가드가 없으면 맨 위 본문 검색칸에
    // 검색어를 적고 엔터를 눌렀을 때 읽고 있던 풀이가 지워지고 다음 문제로 넘어간다.
    // 문제 풀기와 카드 화면도 같은 가드를 둔다.
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Enter' && document.getElementById('cxNext')) {
      document.getElementById('cxNext').click(); e.preventDefault();
    }
  });

  renderSetup();
})();
