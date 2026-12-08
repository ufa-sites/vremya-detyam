(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('nav');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}});
  }
  // reveal on scroll
  var els=document.querySelectorAll('.block h2,.lead,.steps li,.svc li,.price-list,.rv,.stat,.format,.quals li,.photo-pair,.c-item');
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
  // form -> WhatsApp
  var f=document.getElementById('form'),err=document.getElementById('form-err');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var fmt=(f.querySelector('input[name=format]:checked')||{}).value||'онлайн';
      var age=f.age.value.trim(),time=f.time.value.trim(),name=f.name.value.trim(),note=f.note.value.trim();
      f.age.classList.toggle('bad',!age);f.time.classList.toggle('bad',!time);
      if(!age||!time){err.hidden=false;(age?f.time:f.age).focus();return;}
      err.hidden=true;
      var lines=['Здравствуйте, Людмила Григорьевна! Хочу записаться на занятие.','Формат: '+fmt,'Возраст ребёнка: '+age,'Удобное время: '+time];
      if(note)lines.push('Запрос: '+note);
      if(name)lines.push('Меня зовут '+name+'.');
      window.open('https://wa.me/79687078633?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
    });
  }
})();
