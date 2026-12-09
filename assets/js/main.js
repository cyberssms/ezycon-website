// EZYCON site scripts
document.addEventListener('DOMContentLoaded',function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
  var f=document.querySelectorAll('.filters button');
  f.forEach(function(btn){btn.addEventListener('click',function(){
    f.forEach(function(x){x.classList.remove('on')});btn.classList.add('on');
    var c=btn.dataset.cat;document.querySelectorAll('.card').forEach(function(card){
      card.classList.toggle('hide',c!=='all'&&card.dataset.cat!==c);});});});
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
});
