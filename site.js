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

// Light paths in normalized coordinates of the three 1672 × 941 illustrations.
(() => {
  if (!window.IntersectionObserver || !window.ResizeObserver) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const amber = '#ffaf59', ice = '#89e6ff', silk = '#fff6d7';
  const artwork = {
    intelligence: {
      paths: [
        ['M449 193C406 219 354 212 299 179C243 145 232 110 271 81C311 51 359 87 396 119C445 161 474 173 509 137C555 91 493 24 439 39C388 48 348 92 303 122C276 141 251 147 237 129C209 96 236 208 305 239C358 266 401 220 449 193',ice,0,3.6],
        ['M245 106C273 193 365 259 449 193C493 158 529 127 509 93C483 48 440 45 393 67C342 92 313 156 272 140',silk,.45,2.8],
        ['M274 202C347 269 401 221 449 193S508 172 525 182',amber,1.9,1.6],
        ['M238 123C280 187 370 110 403 83C454 40 533 71 510 147C501 181 476 184 449 193',ice,.92,3.5]
      ],
      nodes:[[449,193,0,24],[268,84,.83,10],[511,131,1.82,12],[303,239,3.1,11],[449,193,3.6,28]]
    },
    memory: {
      paths: [
        ['M209 157Q225 135 259 149Q287 158 297 186',ice,.06,1.2],
        ['M259 149Q236 169 253 220',amber,.62,.95],
        ['M253 220C312 145 356 189 409 153S503 80 540 119',amber,1.17,2.32],
        ['M253 220C278 269 366 155 429 189Q476 213 522 188',ice,1.35,1.85],
        ['M429 189Q425 249 444 266',amber,2.67,1.01],
        ['M540 119C540 69 491 40 427 70Q381 82 365 116Q341 159 297 186',silk,2.48,2.12],
        ['M365 116Q346 70 333 48Q365 11 427 70',ice,3.13,1.62]
      ],
      nodes:[[259,149,.43,14],[253,220,1.15,22],[429,189,2.32,25],[540,119,2.85,15],[444,266,3.27,14],[427,70,3.45,22],[365,116,3.93,18],[333,48,4,11]]
    },
    cinema: {
      paths: [
        ['M243 239C317 196 409 184 468 163C530 141 466 110 374 100C288 91 268 65 442 9',silk,.15,3.15],
        ['M239 194Q261 162 425 133Q467 126 493 115T323 78',amber,1.55,2.21],
        ['M310 105C345 83 510 53 550 17',silk,2.94,1.68]
      ],
      nodes:[[296,195,.33,23],[401,156,.91,11],[459,108,1.61,12],[325,78,2.23,18],[444,34,3.85,21]]
    }
  };
  function node(name, props, parent) {
    const el = document.createElementNS('http://www.w3.org/2000/svg',name);
    for (const [k,v] of Object.entries(props)) el.setAttribute(k,v);
    parent.append(el);
    return el;
  }
  function illuminate(owner,index) {
    const holder = owner.querySelector('.canvas') || owner;
    const img = holder.querySelector('img');
    const type = Object.keys(artwork).find(k => owner.classList.contains(k));
    if (!type) return;
    const plane = document.createElement('div');
    plane.className = 'traces';
    plane.setAttribute('aria-hidden','true');
    const svg = node('svg',{viewBox:'0 0 550 310', preserveAspectRatio:'none'},plane);
    const glow = node('radialGradient',{id:'light-'+index},node('defs',{},svg));
    ['#fffce2','#ffc263','#ff7129','#ff7129'].forEach((color,i) => {
      node('stop',{offset:[0,.15,.42,1][i],'stop-color':color,'stop-opacity':[1,.86,.33,0][i]},glow);
    });
    for (const [d,tint,delay,duration] of artwork[type].paths) {
      const group = node('g',{fill:'none','stroke-linecap':'round',
        style:'--start:'+delay+'s;--journey:'+duration+'s'},svg);
      const strokes = type==='memory'
        ? [[8,17,.17,tint],[3.5,14,.48,tint],[1.6,11,1,tint],[2.3,2.5,1,'#fffef4']]
        : [[4,11,.18,tint],[1.18,10,.9,tint],[1,1.9,1,'#fffef4']];
      for (const [width,span,opacity,color] of strokes) {
        node('path',{d,stroke:color,'stroke-width':width,opacity,pathLength:100,
          'stroke-dasharray':span+' 150'},group);
      }
    }
    for (const [x,y,delay,r] of artwork[type].nodes) {
      const g = node('g',{transform:'translate('+x+' '+y+')',style:'--start:'+delay+'s'},svg);
      node('circle',{r:type==='memory'?r*1.55:r,fill:'url(#light-'+index+')',class:'flare-point'},g);
      if (type==='memory') {
        node('circle',{r:r*.95,stroke:'#97d7ff','stroke-width':.6,fill:'none',class:'echo-outer'},g);
        // A small, asymmetric burst of points around the active synapse.
        for (let j=0;j<8;j++) {
          const a=2.4*j+x, reach=r*(.67+.4*(j%3));
          const ray=node('g',{transform:'rotate('+a*57.2958+')'},g);
          node('circle',{r:j%2?.86:1.15,fill:j%3?'#ffdfaf':'#96e2ff',class:'dust',
            style:'--reach:'+reach.toFixed(2)+'px;--lag:'+(j*19)+'ms'},ray);
        }
      }
      node('circle',{r:r*.58,stroke:'#ffeab7','stroke-width':'.65',fill:'none',class:'echo-ring'},g);
    }
    holder.append(plane);
    // Align the light with both object-fit and background-size, including mobile crops.
    function fit() {
      const box = img || holder, w = box.clientWidth, h = box.clientHeight;
      if (!w || !h) return;
      const style = getComputedStyle(box), ratio=1672/941;
      const pos = img ? style.objectPosition : style.backgroundPosition;
      const [ax,ay] = pos.split(' ').map(n => parseFloat(n)/100);
      const scale = img ? style.objectFit : style.backgroundSize;
      const width = scale === 'contain' ? Math.min(w,h*ratio) :
                    scale === 'cover' ? Math.max(w,h*ratio) : w*parseFloat(scale)/100;
      const height = width/ratio;
      if (![ax,ay,width,height].every(Number.isFinite)) return;
      Object.assign(svg.style,{width:width+'px',height:height+'px',
        left:((img?img.offsetLeft:0)+(w-width)*ax)+'px',
        top:((img?img.offsetTop:0)+(h-height)*ay)+'px'});
    }
    const size = new ResizeObserver(fit);
    size.observe(holder);
    if (img) size.observe(img);
    fit();
    if (img) img.addEventListener('load',fit);
    // Replay once on crossing into the image, not on every pointer movement.
    let inside=false;
    owner.addEventListener('pointerleave',()=>inside=false);
    owner.addEventListener('pointermove',e=>{
      if (reduce.matches || !fine.matches || e.pointerType!=='mouse') return;
      const wasInside = inside;
      inside=e.clientX>innerWidth*.53;
      if (!inside || wasInside || !owner.classList.contains('lit') || svg.getAnimations({subtree:true}).some(a=>a.playState==='running')) return;
      plane.classList.add('reset-trace');
      void getComputedStyle(svg.querySelector('path')).animationName;
      plane.classList.remove('reset-trace');
    },{passive:true});
  }
  all('.slide,.feature').forEach(illuminate);

  function compose(title) {
    const zh = document.documentElement.lang.startsWith('zh');
    const tree = document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while (tree.nextNode()) nodes.push(tree.currentNode);
    const label = title.cloneNode(true);
    label.querySelectorAll('br').forEach(br=>br.replaceWith(zh?'':' '));
    let i=0;
    for(const node of nodes) {
      const parts = node.data.match(zh ? /\s+|[\u3400-\u9fff][，。！？、]?|[A-Za-z0-9]+|./gu : /\s+|\S+/gu);
      if (!parts) continue;
      const frag = document.createDocumentFragment();
      for(const word of parts) {
        if(!word.trim()) {frag.append(word);continue;}
        const span = document.createElement('span');
        span.className='cadence';
        span.style.setProperty('--beat',Math.min(i++,14)*(zh?44:75)+'ms');
        span.textContent=word;
        frag.append(span);
      }
      node.replaceWith(frag);
    }
    title.setAttribute('aria-label',label.textContent);
  }
  all('h1,h2').forEach(compose);
  const observe = new IntersectionObserver(entries=>{
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('lit');
      observe.unobserve(e.target);
    }
  }, {rootMargin:'0px 0px -4% 0px'});
  all('.film').forEach((el,i)=>el.style.setProperty('--cue',i*85+'ms'));
  all('.phase label').forEach((el,i)=>el.style.setProperty('--cue',i*64+'ms'));
  all('.slide,.feature,h2,.block p,main .label,.film,.phase label,.choices,.key-study,.block .solid,footer .wrap').forEach(el=>observe.observe(el));
  document.documentElement.classList.add('choreography');
})();
