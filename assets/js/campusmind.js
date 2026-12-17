(function(){
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.site-nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));});}
 const header=document.querySelector('.site-header');
 const scroll=()=>{if(header)header.classList.toggle('is-scrolled',window.scrollY>8)};
 window.addEventListener('scroll',scroll,{passive:true});scroll();
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 document.querySelectorAll('[data-module-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  const key=btn.dataset.moduleFilter;
  document.querySelectorAll('[data-module-filter]').forEach(b=>b.classList.toggle('active',b===btn));
  document.querySelectorAll('[data-institution-card]').forEach(card=>card.hidden=key!=='all'&&!card.dataset.modules.split('|').includes(key));
 }));
 document.querySelectorAll('[data-faq]').forEach(btn=>btn.addEventListener('click',()=>{
  const panel=document.getElementById(btn.getAttribute('aria-controls'));
  const open=btn.getAttribute('aria-expanded')==='true';
  btn.setAttribute('aria-expanded',String(!open)); if(panel)panel.hidden=open;
 }));
})();