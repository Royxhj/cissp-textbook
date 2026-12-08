/* CISSP 이해형 교재 공통 스크립트. 서버 없이 파일을 직접 열어도 동작한다. */
(function(){
  var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  var root=document.documentElement, body=document.body;
  var BASE=body.getAttribute('data-base')||'', ME=body.getAttribute('data-unit')||'';
  var UNITS=window.CISSP_UNITS||[], DOMS=window.CISSP_DOMAINS||{}, INDEX=window.CISSP_INDEX||[];
  var SHORT={}; UNITS.forEach(function(u){SHORT[u.id]=u.s});

  /* 학습 기록. 이 기기에만 남는다(localStorage 한 칸).
     read: 단원별 읽은 비율·마지막 절, last: 마지막으로 읽던 자리,
     q: 문항별 맞고 틀린 횟수(o=1 이면 마지막에 틀림), m: 북마크, runs: 최근 풀이 기록 */
  var PROG=(function(){
    var K='cissp.prog', d;
    try{ d=JSON.parse(store.get(K)||'{}')||{} }catch(e){ d={} }
    if(typeof d!=='object'||!d) d={};
    d.read=d.read||{}; d.q=d.q||{}; d.m=d.m||[]; d.runs=d.runs||[]; d.c=d.c||{}; d.cm=d.cm||[];
    var t=null;
    function save(){ store.set(K,JSON.stringify(d)) }
    function lazy(){ if(t) return; t=setTimeout(function(){t=null;save()},1500) }
    function clear(){ d.read={}; d.q={}; d.m=[]; d.runs=[]; d.c={}; d.cm=[]; delete d.last; save() }
    return {d:d,save:save,lazy:lazy,clear:clear,
      wrongIds:function(){ return Object.keys(d.q).filter(function(i){return d.q[i].o===1}) }};
  })();
  window.CISSP_PROG=PROG;

  function say(t){ var l=$('#live'); if(l) l.textContent=t }
  window.CISSP_SAY=say;

  // 글자 크기·밝기
  var fs=parseInt(store.get('cissp.fs'),10)||17;
  function applyFs(){fs=Math.max(14,Math.min(23,fs));root.style.setProperty('--fs',fs+'px');store.set('cissp.fs',fs);tableHints()}
  applyFs();
  $('#fsUp').onclick=function(){fs++;applyFs()}; $('#fsDn').onclick=function(){fs--;applyFs()};
  var th=store.get('cissp.th')||((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');
  function applyTh(){root.setAttribute('data-theme',th);store.set('cissp.th',th)}
  applyTh(); $('#thBtn').onclick=function(){th=th==='dark'?'light':'dark';applyTh()};

  function ht(h){var s=h.querySelector('.n');return s?s.textContent+'. '+h.textContent.slice(s.textContent.length).trim():h.textContent.trim()}
  if(window.innerWidth<600) $('#q').placeholder='검색 (예: ALE)';

  // 단원 내 목차
  var heads=$$('article h2[id], article h3[id]').filter(function(h){return !h.closest('details')});
  var toc=$('#toc'), links={};
  heads.forEach(function(h){
    var shortcut=$('#side .side-shortcuts a[href="#'+h.id+'"]');
    if(shortcut){
      links[h.id]=shortcut;
      return;
    }
    var li=document.createElement('li'); if(h.tagName==='H3') li.className='l3';
    var a=document.createElement('a'); a.href='#'+h.id; a.textContent=ht(h); li.appendChild(a); toc.appendChild(li); links[h.id]=a;
  });
  if(!heads.length){ var t0=$('#tocTitle'); if(t0) t0.style.display='none'; }

  // 도메인별 목차
  var dt=$('#dtoc'), curDom=ME?ME.split('.')[0]:'';
  function readPct(uid){ var r=PROG.d.read[uid]; return r&&r.p?Math.round(r.p*100):0 }
  function addUnitShortcut(row,u,anchor,label){
    var link=document.createElement('a');
    link.className='side-unit-shortcut'; link.href=BASE+u.id+'.html#'+anchor;
    link.textContent=label; link.setAttribute('aria-label',u.id+' '+u.s+' '+label);
    row.appendChild(link);
  }
  Object.keys(DOMS).forEach(function(d){
    var det=document.createElement('details'); if(d===curDom) det.open=true;
    var sm=document.createElement('summary'); sm.textContent=d+' '+DOMS[d]; det.appendChild(sm);
    var ul=document.createElement('ul');
    UNITS.filter(function(u){return u.id.split('.')[0]===d}).forEach(function(u){
      var li=document.createElement('li'), el;
      if(u.done){ el=document.createElement('a'); el.href=BASE+u.id+'.html'; el.className='done'; if(u.id===ME) el.className='done here'; }
      else { el=document.createElement('span'); el.title='제작 예정'; }
      var pct=readPct(u.id);
      if(pct>=90) el.className+=' read';
      el.textContent=u.id.slice(1)+' '+u.s+(u.id===ME?' ← 현재':(pct>=90?' ✓':(pct>=10?' '+pct+'%':'')));
      li.appendChild(el);
      if(u.glossary||u.questions){
        var shortcuts=document.createElement('div'); shortcuts.className='side-unit-shortcuts';
        if(u.glossary) addUnitShortcut(shortcuts,u,'glossary','용어');
        if(u.questions) addUnitShortcut(shortcuts,u,'questions','문제 '+u.questions+'개');
        li.appendChild(shortcuts);
      }
      ul.appendChild(li);
    });
    det.appendChild(ul); dt.appendChild(det);
  });

  function closeMenu(){body.classList.remove('open')}
  $('#side').addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
  $('#menuBtn').onclick=function(){body.classList.toggle('open')};
  $('#shade').onclick=closeMenu;
  var glossary=$('#glossary + details');
  if(glossary){
    function showGlossary(){glossary.open=true}
    $$('a').filter(function(link){return link.hash==='#glossary' && link.pathname===location.pathname})
      .forEach(function(link){link.addEventListener('click',showGlossary)});
    function showLinkedGlossary(){if(location.hash==='#glossary')showGlossary()}
    showLinkedGlossary();
    window.addEventListener('hashchange',showLinkedGlossary);
  }

  /* 표가 잘렸으면 그림자와 안내를 붙인다. 비교표의 오른쪽 열을 못 본 채
     지나가는 일이 가장 흔한 사고였다. */
  function tableHints(){
    $$('.tw').forEach(function(w){
      var over=w.scrollWidth>w.clientWidth+4;
      w.classList.toggle('sc',over);
      if(over&&!w.getAttribute('data-hint')&&window.innerWidth<=620){
        w.setAttribute('data-hint','1');
        var h=document.createElement('p'); h.className='tw-hint'; h.textContent='← 표를 좌우로 밀어서 보세요 →';
        if(w.parentNode) w.parentNode.insertBefore(h,w.nextSibling);
        w.addEventListener('scroll',function(){ if(h.parentNode) h.parentNode.removeChild(h) },{once:true});
      }
    });
  }
  tableHints();
  var rt=null;
  window.addEventListener('resize',function(){ if(rt) clearTimeout(rt); rt=setTimeout(function(){rt=null;tableHints();headerAuto()},180) });

  /* 좁은 화면에서 두 줄짜리 상단 바가 화면의 12% 를 늘 차지했다.
     내려 읽을 때는 검색창을 접고, 올리거나 🔍 를 누르면 돌아온다. */
  var lastY=window.scrollY, lock=0;
  function headerAuto(){
    if(window.innerWidth>420){ body.classList.remove('shrink'); return }
    var y=window.scrollY, now=Date.now(), was=body.classList.contains('shrink'), want=was;
    // 접고 펼 때 상단 바 높이가 바뀌어 스크롤 위치가 그만큼 튄다. 그 반동으로
    // 다시 뒤집히면 무한히 깜빡이므로, 올려보는 폭을 반동보다 크게 잡고
    // 한 번 바꾼 뒤에는 잠깐 쉬게 한다.
    if(now<lock){ lastY=y; return }
    if(y>140&&y>lastY+6) want=true;
    else if(y<80||y<lastY-60) want=false;
    lastY=y;
    if(want!==was){ body.classList.toggle('shrink',want); lock=now+400 }
  }
  var qBtn=$('#qBtn');
  if(qBtn) qBtn.onclick=function(){ body.classList.remove('shrink'); $('#q').focus() };

  // 현재 위치 표시 + 진행 막대 + 읽은 자리 저장
  var cur=null;
  function remember(){
    if(!ME) return;
    var d=root.scrollHeight-window.innerHeight;
    var p=d>0?Math.min(1,(window.scrollY+window.innerHeight)/root.scrollHeight):1;
    var r=PROG.d.read[ME]||{p:0};
    r.p=Math.max(r.p||0,Math.round(p*100)/100); r.t=Date.now();
    if(cur) r.h=cur.id;
    PROG.d.read[ME]=r;
    PROG.d.last={u:ME,h:cur?cur.id:'',p:r.p,t:r.t};
    PROG.lazy();
  }
  function onScroll(){
    if(heads.length){
      var y=window.scrollY+110, now=heads[0];
      for(var i=0;i<heads.length;i++){ if(heads[i].getBoundingClientRect().top+window.scrollY<=y) now=heads[i]; else break; }
      if(now!==cur){ if(cur) links[cur.id].classList.remove('cur'); cur=now; var a=links[cur.id]; a.classList.add('cur');
        var sb=$('#side'); if(a.offsetTop<sb.scrollTop+40||a.offsetTop>sb.scrollTop+sb.clientHeight-60) sb.scrollTop=a.offsetTop-sb.clientHeight/2; }
    }
    var d=root.scrollHeight-window.innerHeight; $('#prog').style.width=(d>0?window.scrollY/d*100:0)+'%';
    headerAuto(); remember();
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  window.addEventListener('beforeunload',function(){ if(ME) PROG.save() });
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') PROG.save() });

  /* 다른 기기에서 내보낸 기록을 합친다. 같은 항목이 양쪽에 있으면 나중에
     손댄 쪽이 이긴다(합치지 않는다). 같은 파일을 두 번 넣어도 숫자가
     부풀지 않게 하려는 것이다. */
  function mergeProg(inc){
    var d=PROG.d, n={read:0,q:0,c:0};
    function pickNewer(mine,theirs){ return (!mine||(theirs&&(theirs.t||0)>(mine.t||0)))?theirs:mine }
    Object.keys(inc.read||{}).forEach(function(k){
      var a=d.read[k], b=inc.read[k], p=Math.max((a&&a.p)||0,(b&&b.p)||0);
      var win=pickNewer(a,b);
      if(win!==a){ n.read++ }
      d.read[k]=win; d.read[k].p=p;
    });
    Object.keys(inc.q||{}).forEach(function(k){
      var win=pickNewer(d.q[k],inc.q[k]);
      if(win!==d.q[k]){ d.q[k]=win; n.q++ }
    });
    Object.keys(inc.c||{}).forEach(function(k){
      var win=pickNewer(d.c[k],inc.c[k]);
      if(win!==d.c[k]){ d.c[k]=win; n.c++ }
    });
    ['m','cm'].forEach(function(key){
      (inc[key]||[]).forEach(function(id){ if(d[key].indexOf(id)<0) d[key].push(id) });
    });
    (inc.runs||[]).forEach(function(r){
      if(!d.runs.some(function(x){return x.t===r.t})) d.runs.push(r);
    });
    d.runs.sort(function(a,b){return a.t-b.t});
    if(d.runs.length>30) d.runs=d.runs.slice(-30);
    if(inc.calc){
      d.calc=d.calc||{};
      Object.keys(inc.calc).forEach(function(k){
        var a=d.calc[k]||{n:0,r:0}, b=inc.calc[k]||{n:0,r:0};
        d.calc[k]={n:Math.max(a.n||0,b.n||0), r:Math.max(a.r||0,b.r||0)};
      });
    }
    if(inc.last&&(!d.last||(inc.last.t||0)>(d.last.t||0))) d.last=inc.last;
    if(inc.en!==undefined&&d.en===undefined) d.en=inc.en;
    PROG.save();
    return n;
  }

  /* 첫 화면의 내 진도 상자. 기록이 없어도 가져오기 줄만은 보인다. */
  function dash(){
    var el=$('#dash'); if(!el||ME) return;
    var d=PROG.d, started=Object.keys(d.read), rows=[];
    var fin=started.filter(function(u){return (d.read[u].p||0)>=0.9});
    var ids=Object.keys(d.q), wrong=PROG.wrongIds();
    var fresh=!started.length&&!ids.length&&!Object.keys(d.c||{}).length;
    var last=d.last;
    if(last&&last.u&&SHORT[last.u]){
      rows.push('<p class="dash-row"><a class="ib pr-go" href="units/'+last.u+'.html'+(last.h?'#'+last.h:'')+'">'+
        '이어서 읽기 — '+last.u+' '+esc(SHORT[last.u])+'</a> <span class="w">'+Math.round((last.p||0)*100)+'% 지점</span></p>');
    }
    if(started.length){
      var total=UNITS.filter(function(u){return u.done}).length;
      rows.push('<p class="dash-row">읽기 시작한 단원 <b>'+started.length+'</b> · 끝까지 읽은 단원 <b>'+fin.length+'</b> / '+total+'</p>');
    }
    if(ids.length){
      var att=0,ok=0; ids.forEach(function(i){att+=d.q[i].w+d.q[i].r;ok+=d.q[i].r});
      rows.push('<p class="dash-row">풀어 본 문항 <b>'+ids.length+'</b>개 · 누적 정답률 <b>'+(att?Math.round(ok/att*100):0)+'%</b></p>');
      var btn=[];
      if(wrong.length) btn.push('<a class="ib pr-go" href="practice.html?mode=wrong">틀린 문항 '+wrong.length+'개 다시 풀기</a>');
      if(d.m.length) btn.push('<a class="ib" href="practice.html?mode=marks">북마크 '+d.m.length+'개 풀기</a>');
      btn.push('<a class="ib" href="practice.html?mode=exam">시험 모드 (타이머)</a>');
      rows.push('<p class="dash-row">'+btn.join(' ')+'</p>');
      // 약점 도메인: 5문항 이상 풀어 본 도메인만 정답률 낮은 순으로
      var dom={};
      ids.forEach(function(i){
        var u=d.q[i].u||'', k=u.split('.')[0]; if(!k) return;
        dom[k]=dom[k]||[0,0]; dom[k][1]+=d.q[i].w+d.q[i].r; dom[k][0]+=d.q[i].r;
      });
      var weak=Object.keys(dom).filter(function(k){return dom[k][1]>=5})
        .sort(function(a,b){return dom[a][0]/dom[a][1]-dom[b][0]/dom[b][1]}).slice(0,3);
      if(weak.length) rows.push('<p class="dash-row w">약한 도메인 — '+weak.map(function(k){
        return k+' '+esc(DOMS[k]||'')+' '+Math.round(dom[k][0]/dom[k][1]*100)+'%';
      }).join(' · ')+'</p>');
    }
    var cids=Object.keys(d.c||{});
    if(cids.length){
      var now=Date.now(), dueN=cids.filter(function(i){return d.c[i].due<=now}).length;
      var deep=cids.filter(function(i){return d.c[i].b>=4}).length;
      rows.push('<p class="dash-row">본 카드 <b>'+cids.length+'</b>장 · 4칸 이상 <b>'+deep+'</b>장'+
        (dueN?' · <a class="ib pr-go" href="cards.html?mode=due">오늘 복습할 카드 '+dueN+'장</a>':'')+
        (d.cm.length?' · <a class="ib" href="cards.html?mode=marks">북마크 카드 '+d.cm.length+'장</a>':'')+'</p>');
    }
    if(d.runs.length){
      var r=d.runs[d.runs.length-1];
      rows.push('<p class="dash-row w">마지막 풀이 '+new Date(r.t).toLocaleDateString('ko-KR')+' · '+r.c+' / '+r.n+(r.m==='exam'?' (시험 모드)':'')+'</p>');
    }
    if(fresh) rows.push('<p class="dash-row w">아직 기록이 없습니다. 다른 기기에서 내보낸 파일이 있으면 여기로 가져올 수 있습니다.</p>');
    rows.push('<p class="dash-row">'+
      (fresh?'':'<button class="ib" id="dashOut">기록 내보내기</button>')+
      '<button class="ib" id="dashIn">다른 기기 기록 가져오기</button>'+
      (fresh?'':'<button class="ib" id="dashClear">학습 기록 지우기</button>')+
      '<input type="file" id="dashFile" accept="application/json,.json" hidden></p>');
    el.innerHTML='<h2 id="dash-h">내 진도 <span class="w">이 기기에만 저장됩니다</span></h2>'+rows.join('');
    el.hidden=false;
    if(!fresh) $('#dashClear').onclick=function(){
      if(confirm('읽은 진도와 오답 기록을 모두 지웁니다. 되돌릴 수 없습니다. 진행할까요?')){ PROG.clear(); location.reload() }
    };
    // 기록은 이 브라우저에만 남는다. PC 에서 푼 오답을 폰에서 이어 보려면 파일로 옮긴다.
    if(!fresh) $('#dashOut').onclick=function(){
      var blob=new Blob([JSON.stringify(PROG.d)],{type:'application/json'});
      var url=URL.createObjectURL(blob), a=document.createElement('a');
      a.href=url; a.download='cissp-기록-'+new Date().toISOString().slice(0,10)+'.json';
      document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
      setTimeout(function(){URL.revokeObjectURL(url)},2000);
      say('학습 기록을 파일로 내려받았습니다');
    };
    $('#dashIn').onclick=function(){ $('#dashFile').click() };
    $('#dashFile').onchange=function(){
      var f=this.files&&this.files[0]; if(!f) return;
      var fr=new FileReader();
      fr.onload=function(){
        var inc=null;
        try{ inc=JSON.parse(String(fr.result)) }catch(e){ inc=null }
        if(!inc||typeof inc!=='object'||(!inc.q&&!inc.read&&!inc.c)){
          alert('이 앱의 기록 파일이 아닙니다.'); return;
        }
        var n=mergeProg(inc);
        alert('가져왔습니다 — 단원 '+n.read+'개, 문항 '+n.q+'개, 카드 '+n.c+'개.');
        location.reload();
      };
      fr.readAsText(f);
    };
    // 목차 카드에 읽음 표시
    $$('.ul li>a[href$=".html"]').forEach(function(a){
      var uid=(a.getAttribute('href').match(/units\/(.+)\.html/)||[])[1];
      var p=readPct(uid);
      if(p>=90) a.classList.add('read');
      else if(p>=10) a.setAttribute('data-pct',p+'%');
    });
  }

  // 검색: 이 단원(화면의 요소) + 다른 단원(색인 파일)
  var local=[];
  $$('article p, article li, article tr, article pre, article h2, article h3, article summary').forEach(function(el){
    if(el.tagName==='LI'&&el.querySelector('p,ul,ol')) return;
    if(el.closest('.nav,.question-list')) return;
    var t=el.textContent.replace(/\s+/g,' ').trim(); if(t.length<2) return;
    var h=el; while(h&&!((h.tagName==='H2'||h.tagName==='H3')&&h.id)){ h=h.previousElementSibling||h.parentElement; if(h&&h.tagName==='ARTICLE'){h=null;break} }
    local.push({el:el,t:t,l:t.toLowerCase(),hid:h?h.id:'',w:h?ht(h):'머리말',fold:!!el.closest('details.ans')});
  });
  var remote=INDEX.filter(function(r){return r[0]!==ME}).map(function(r){return {u:r[0],hid:r[1],w:r[2],t:r[3],l:r[3].toLowerCase()}});
  var box=$('#results'), q=$('#q');
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function row(o,k,label,fn){
    var p=o.l.indexOf(k), s=Math.max(0,p-28), e=Math.min(o.t.length,p+k.length+50);
    var b=document.createElement('button'); b.className='r'; b.type='button';
    b.innerHTML='<div class="w">'+esc(label)+'</div><div class="s">'+(s>0?'…':'')+esc(o.t.slice(s,p))+'<mark>'+esc(o.t.slice(p,p+k.length))+'</mark>'+esc(o.t.slice(p+k.length,e))+(e<o.t.length?'…':'')+'</div>';
    b.onclick=fn; box.appendChild(b);
  }
  function search(){
    var raw=q.value.trim(), k=raw.toLowerCase(); box.innerHTML='';
    if(k.length<2){box.classList.remove('on');return}
    var a=local.filter(function(o){return o.l.indexOf(k)>=0}), b=remote.filter(function(o){return o.l.indexOf(k)>=0});
    if(!a.length&&!b.length){box.innerHTML='<div class="none">“'+esc(raw)+'” 검색 결과가 없습니다.</div>';box.classList.add('on');say('검색 결과 없음');return}
    var cap=document.createElement('div'); cap.className='none'; cap.textContent=(ME?'이 단원 '+a.length+'건 · ':'')+'다른 단원 '+b.length+'건'+(a.length+b.length>80?' (앞 80건만 표시)':''); box.appendChild(cap);
    a.slice(0,40).forEach(function(o){ row(o,k,(ME?ME+' · ':'')+o.w+(o.fold?' · 접힌 해설 안':''),function(){go(o.el)}) });
    b.slice(0,80-Math.min(a.length,40)).forEach(function(o){ var ext=o.u==='2027'; row(o,k,(ext?'2027 개요 보강':o.u)+' · '+o.w+' ↗',function(){ location.href=ext?(BASE==='units/'?'':'../')+'outline-2027.html#'+o.hid:BASE+o.u+'.html#'+o.hid+'?q='+encodeURIComponent(raw) }) });
    box.classList.add('on'); say('검색 결과 '+(a.length+b.length)+'건');
  }
  function go(el){
    box.classList.remove('on'); closeMenu();
    var d=el.closest('details'); while(d){d.open=true;d=d.parentElement&&d.parentElement.closest('details')}
    el.scrollIntoView({block:'center'}); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }
  q.addEventListener('input',search); q.addEventListener('focus',search);
  // Escape 는 어디서 눌러도 검색칸을 닫는다. 그 다음은 문제 풀기·카드·계산 연습과
  // 같은 가드를 쓴다 — 입력칸에서 오는 키는 받지 않는다. 전에는 이 한 군데만
  // document.activeElement 를 보고 SELECT 가 빠진 다른 모양이었다. 동작은 같았지만,
  // 화면마다 모양이 다르면 다음에 어느 쪽이 맞는지 알 수 없다.
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){box.classList.remove('on');q.blur()} if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if(e.key==='/'){e.preventDefault();body.classList.remove('shrink');q.focus()} });
  document.addEventListener('click',function(e){ if(!box.contains(e.target)&&e.target!==q) box.classList.remove('on') });

  // 다른 단원의 검색 결과에서 넘어온 경우: #제목id?q=검색어
  function fromHash(){
    var h=location.hash.slice(1), i=h.indexOf('?q='); if(i<0) return;
    var hid=h.slice(0,i), k;
    try{k=decodeURIComponent(h.slice(i+3)).toLowerCase()}catch(e){return}
    if(!k)return;
    var hit=local.filter(function(o){return o.hid===hid&&o.l.indexOf(k)>=0})[0]||local.filter(function(o){return o.l.indexOf(k)>=0})[0];
    if(hit) setTimeout(function(){go(hit.el)},60);
  }
  fromHash(); window.addEventListener('hashchange',fromHash);
  dash();
})();
