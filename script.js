document.addEventListener('DOMContentLoaded',()=>{
  if(window.lucide) lucide.createIcons();
  document.getElementById('year').textContent=new Date().getFullYear();
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav-links');
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.innerHTML=open?'<i data-lucide="x"></i>':'<i data-lucide="menu"></i>';
    if(window.lucide) lucide.createIcons();
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
    toggle.innerHTML='<i data-lucide="menu"></i>';if(window.lucide)lucide.createIcons();
  }));
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  const topButton=document.querySelector('.back-to-top');
  window.addEventListener('scroll',()=>topButton.classList.toggle('visible',window.scrollY>550),{passive:true});
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
});
