const yearNode=document.querySelector('#year');
if(yearNode) yearNode.textContent=String(new Date().getFullYear());

const navLinks=[...document.querySelectorAll('.mast nav a')];
const sections=navLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);

if('IntersectionObserver' in window && sections.length){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      navLinks.forEach(link=>{
        const active=link.getAttribute('href')===`#${entry.target.id}`;
        link.classList.toggle('active',active);
        if(active) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    });
  },{rootMargin:'-25% 0px -60% 0px',threshold:0});
  sections.forEach(section=>observer.observe(section));
}
