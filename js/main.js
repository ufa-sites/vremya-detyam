(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('nav');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}});
  }
  // reveal on scroll
  var els=document.querySelectorAll('.block h2,.block .lead,.steps li,.svc li,.price-list,.rv,.stat,.format,.quals li,.photo-pair,.c-item,.about-photo,.team-card');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){el.classList.add('rev');io.observe(el);});
  }
  // hide floating button near form
  var fab=document.querySelector('.fab'),su=document.getElementById('signup'),ct=document.getElementById('contacts'),hero=document.querySelector('.hero');
  if(fab&&su&&'IntersectionObserver' in window){
    var vis={};
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting;});fab.classList.toggle('hide',!!(vis.signup||vis.contacts||vis.hero));});
    if(hero){hero.id=hero.id||'hero';io2.observe(hero);}
    io2.observe(su);if(ct)io2.observe(ct);
  }
  // form -> MAX (текст копируется, данные не уходят в URL)
  var MAX='https://max.ru/u/f9LHodD0cOIkPSl88GZUpQwxB-FDwQvJfp4YLP-SbjBAaxatW8RgaA6yZA0';
  function copyText(s){
    if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(s);
    return new Promise(function(res,rej){var ta=document.createElement('textarea');ta.value=s;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var r=false;try{r=document.execCommand('copy');}catch(x){}document.body.removeChild(ta);r?res():rej();});
  }
  var f=document.getElementById('form'),err=document.getElementById('form-err'),ok=document.getElementById('form-ok'),cp=document.getElementById('form-copy');
  if(f){
    f.consent.addEventListener('change',function(){if(this.checked)this.closest('.consent').classList.remove('bad');});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var age=f.age.value.trim(),city=f.city.value.trim(),time=f.time.value.trim(),name=f.name.value.trim();
      var req=[f.age,f.city,f.time],bad=null;
      req.forEach(function(el){var e=!el.value.trim();el.classList.toggle('bad',e);if(e&&!bad)bad=el;});
      var cs=f.consent,cl=cs.closest('.consent'),noC=!cs.checked;
      cl.classList.toggle('bad',noC);if(noC&&!bad)bad=cs;
      if(bad){err.hidden=false;bad.focus();return;}
      err.hidden=true;
      var soglasie=new URL('soglasie.html',location.href).href;
      var lines=['Здравствуйте, Людмила Григорьевна! Хочу записаться на занятия с логопедом онлайн.','Возраст ребёнка: '+age,'Город / часовой пояс: '+city,'Удобное время: '+time];
      if(name)lines.push('Меня зовут '+name+'.');
      lines.push('Даю согласие на обработку персональных данных: '+soglasie);
      var text=lines.join('\n');
      var pr=copyText(text);
      window.open(MAX,'_blank','noopener');
      pr.then(function(){ok.hidden=false;cp.hidden=true;},function(){ok.hidden=true;cp.value=text;cp.hidden=false;cp.select();});
    });
  }
})();
