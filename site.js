const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
let current=0;
const list=all(".slide"),hero=$(".hero");
function show(i){
 if(list.length<2)return;
 current=(i+list.length)%list.length;
 list.forEach((a,n)=>a.hidden=n!==current);
 document.body.classList.toggle("dark",current===1);
 $(".progress b").textContent="0"+(current+1);
 hero.style.setProperty("--step",current);
}
all("[data-go]").forEach(b=>b.onclick=()=>show(current+Number(b.dataset.go)));
hero.onkeydown=e=>{if(e.key==="ArrowRight")show(current+1);if(e.key==="ArrowLeft")show(current-1)};
let anchor;
hero.addEventListener("touchstart",e=>anchor=e.touches[0],{passive:true});
hero.addEventListener("touchend",e=>{
 if(!anchor||!e.changedTouches.length)return;
 const {clientX:x,clientY:y}=e.changedTouches[0];
 if(Math.abs(x-anchor.clientX)>65&&Math.abs(y-anchor.clientY)<40)show(current+(x<anchor.clientX?1:-1));
 anchor=null;
},{passive:true});
const toggle=$("#toggle");
function menu(open){toggle.setAttribute("aria-expanded",String(open));$("header").classList.toggle("open",open)}
toggle.onclick=()=>menu(toggle.getAttribute("aria-expanded")!=="true");
document.addEventListener("click",e=>{if(!toggle.contains(e.target))menu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
all(".choices button").forEach((b,i)=>b.onclick=()=>{
 all(".choices button").forEach((c,j)=>c.setAttribute("aria-pressed",String(i===j)));
 all(".result>div").forEach((c,j)=>c.hidden=i!==j);
});

const flow = document.querySelector(".flow");
if (flow && 'IntersectionObserver' in window) {
  flow.classList.add('waiting');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      flow.classList.remove('waiting');
      observer.disconnect();
    }
  }, { threshold: .18 });
  observer.observe(flow);
}
