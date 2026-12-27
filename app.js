(function(){
  var C=window.CENTER,F=window.FEES,$=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  document.title=C.이름;
  all('[data-f]').forEach(function(e){var v=C[e.dataset.f];e.textContent=v||e.dataset.empty||'';if(!v&&e.dataset.empty)e.classList.add('todo')});
  var L=$('.logo span');L.innerHTML='';L.append(C.이름.replace('주간보호센터',''),document.createElement('wbr'),C.이름.indexOf('주간보호센터')<0?'':'주간보호센터');
  all('[data-hide]').forEach(function(e){e.hidden=!C[e.dataset.hide]});
  all('[data-teltext]').forEach(function(e){e.textContent=C.전화||'전화 상담'});
  all('[data-tel]').forEach(function(e){e.href=C.전화?'tel:'+C.전화.replace(/[^0-9+]/g,''):'#contact'});
  if(C.주소){var A=C.주소.split(',')[0];$('#nmap').href='https://map.naver.com/p/search/'+encodeURIComponent(A);$('#kmap').href='https://map.kakao.com/?q='+encodeURIComponent(A)}
  if(C.블로그주소)$('#blog').href=C.블로그주소;

  var b=$('.big');
  function size(on){document.documentElement.classList.toggle('bigger',on);b.setAttribute('aria-pressed',on);b.textContent=on?'원래대로':'글자 크게';try{localStorage.setItem('big',on?'1':'')}catch(e){}}
  b.onclick=function(){size(b.getAttribute('aria-pressed')!=='true')};
  try{if(localStorage.getItem('big'))size(true)}catch(e){}

  $('#fy').textContent=F.연도;
  F.등급.forEach(function(g,i){var l=document.createElement('label'),n=document.createElement('input'),s=document.createElement('span');n.type='radio';n.name='g';n.value=i;n.checked=i===2;s.textContent=g.이름;l.append(n,s);$('#grades').append(l)});
  function calc(){
    var f=$('#calc').elements,g=F.등급[+f.g.value],w=+f.d.value,r=+f.r.value;
    var max=Math.floor(g.월한도/g.하루),days=Math.min(w*4,max);
    var won=Math.round(g.하루*days*r/100/100)*100;
    $('#r-who').textContent=g.이름+', 한 달 '+days+'일 이용';
    $('#r-won').textContent=won?'약 '+won.toLocaleString('ko-KR')+'원':'0원';
    $('#r-note').textContent=w*4>max?g.이름+'은 보험이 되는 월 한도가 있어 한 달 '+max+'일까지로 계산했습니다.':r?'어르신이 내시는 이용료입니다. 나머지는 장기요양보험에서 냅니다.':'이용료는 내지 않으셔도 됩니다.';
  }
  $('#calc').addEventListener('change',calc);calc();

  $('#ask').addEventListener('submit',function(e){
    e.preventDefault();
    var t='['+C.이름+' 상담]\n성함: '+$('#a-name').value+'\n연락처: '+$('#a-tel').value+'\n문의: '+$('#a-msg').value,say=$('#say'),to=C.문자받을휴대폰.replace(/[^0-9+]/g,'');
    if(!to){say.textContent='센터 휴대폰 번호가 아직 입력되지 않아 문자를 보낼 수 없습니다.';return}
    if(/Android|iPhone|iPad/i.test(navigator.userAgent)){location.href='sms:'+to+(/iPhone|iPad/i.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(t);return}
    var fin=function(ok){say.textContent=ok?'내용을 복사했습니다. 휴대폰에서 '+C.문자받을휴대폰+'로 붙여 넣어 보내 주세요.':'컴퓨터에서는 문자를 보낼 수 없습니다. '+C.문자받을휴대폰+'로 연락해 주세요.'};
    navigator.clipboard?navigator.clipboard.writeText(t).then(function(){fin(true)},function(){fin(false)}):fin(false);
  });
})();
