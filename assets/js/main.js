(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  // filters (products + gallery)
  document.querySelectorAll('.filters').forEach(function(f){
    var items=document.querySelectorAll(f.dataset.target||'.card');
    f.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
      f.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===t)});
      var c=t.dataset.cat;items.forEach(function(i){i.classList.toggle('hide',c!=='all'&&i.dataset.cat!==c)})});
  });
  // lightbox
  var shots=document.querySelectorAll('.shot');
  if(shots.length){var lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<div><img alt=""><p></p></div>';document.body.appendChild(lb);
    shots.forEach(function(s){s.addEventListener('click',function(){var i=s.querySelector('img');lb.querySelector('img').src=i.src;lb.querySelector('img').alt=i.alt;lb.querySelector('p').textContent=i.alt;lb.classList.add('open')})});
    lb.addEventListener('click',function(){lb.classList.remove('open')});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});}
  // reveal on scroll
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}
})();
