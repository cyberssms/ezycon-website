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
// Quick quote -> Make -> Xero draft quote
(function(){var b=document.getElementById('qq-send');if(!b)return;
var HOOK='https://hook.eu1.make.com/6n8gnu1gd04o5rt6hd1obgouy0bwukmy';
var f=b.parentNode;function add(id,ph,type){if(document.getElementById(id))return;var i=document.createElement('input');i.id=id;i.placeholder=ph;if(type)i.type=type;f.insertBefore(i,b)}
add('qq-em','Email','email');add('qq-abn','ABN (optional)');add('qq-del','Delivery suburb / postcode');
if(!document.getElementById('qq-notes')){var nt=document.createElement('textarea');nt.id='qq-notes';nt.placeholder='Notes (optional)';nt.rows=2;f.insertBefore(nt,b)}
var sum=document.getElementById('qq-sum');function upd(){if(!sum)return;var t=[];document.querySelectorAll('.qty').forEach(function(q){var n=parseInt(q.value,10);if(n>0)t.push(q.dataset.code+' x '+n)});sum.textContent=t.length?t.length+' line(s): '+t.join(', '):'No quantities entered yet.'}
document.querySelectorAll('.qty').forEach(function(q){q.addEventListener('input',upd)});
function v(id){var e=document.getElementById(id);return e?e.value.trim():''}
b.addEventListener('click',function(){var m=document.getElementById('qq-msg'),items=[];
document.querySelectorAll('.qty').forEach(function(q){var n=parseInt(q.value,10);if(n>0)items.push({ItemCode:q.dataset.code,Description:'EZYCON Pushfit '+(q.dataset.name||q.dataset.code),Quantity:n})});
if(!items.length){m.textContent='Enter a quantity against at least one code.';return}
if(!v('qq-name')||!v('qq-co')||!v('qq-ph')||!v('qq-em')){m.textContent='Please fill in name, company, phone and email.';return}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('qq-em'))){m.textContent='Please check your email address.';return}
var p=new URLSearchParams();p.append('customer[name]',v('qq-name'));p.append('customer[company]',v('qq-co'));p.append('customer[email]',v('qq-em'));p.append('customer[phone]',v('qq-ph'));p.append('customer[abn]',v('qq-abn'));
p.append('delivery',v('qq-del'));p.append('notes',v('qq-notes'));p.append('lineItemsJson',JSON.stringify(items));p.append('source','ezycon.com.au');p.append('submitted',new Date().toISOString());
b.disabled=true;m.textContent='Sending…';
fetch(HOOK,{method:'POST',mode:'no-cors',body:p}).then(function(){m.textContent='Thanks – your quote request has been received. We will email your quote shortly.';document.querySelectorAll('.qty').forEach(function(q){q.value=''});upd();b.disabled=false})
.catch(function(){b.disabled=false;var lines=items.map(function(x){return x.ItemCode+'  '+x.Description+'  x '+x.Quantity});
m.textContent='Could not send online – opening your email app instead…';
window.location.href='mailto:sales@ezycon.com.au?subject='+encodeURIComponent('EZYCON quote request')+'&body='+encodeURIComponent('Name: '+v('qq-name')+'\nCompany: '+v('qq-co')+'\nPhone: '+v('qq-ph')+'\nEmail: '+v('qq-em')+'\n\n'+lines.join('\n'))})})})();
