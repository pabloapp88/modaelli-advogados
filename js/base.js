// Movimento da pagina (mesma base da LP Feitosa Leal)
(()=>{
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fino=matchMedia('(hover:hover) and (pointer:fine)').matches;
// Cabecalho
const hd=document.querySelector('header');
const rolou=()=>hd.classList.toggle('scrolled',scrollY>30);
addEventListener('scroll',rolou,{passive:true});rolou();
// Menu do celular
const bg=document.querySelector('.burger');
if(bg){
  const setMenu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};
  bg.addEventListener('click',()=>setMenu(!hd.classList.contains('open')));
  document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('click',e=>{if(!hd.contains(e.target))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
}
// Entrada: revela antes de entrar na tela e tudo o que ja passou conta como visto
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'100000px 0px 30% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
addEventListener('load',()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));
// Texto que acende palavra por palavra
document.querySelectorAll('.lit').forEach(lit=>{
  if(calmo)return;
  const ws=[],tw=document.createTreeWalker(lit,NodeFilter.SHOW_TEXT),ns=[];
  while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement('span');w.className='w';w.textContent=t;ws.push(w);f.append(w)});n.replaceWith(f)});
  let tk=false;
  const paint=()=>{tk=false;const r=lit.getBoundingClientRect(),h=innerHeight,ini=h*.9,fim=h*.72;const p=Math.min(1,Math.max(0,(ini-r.top)/(ini-fim+r.height)));const c=p*(ws.length+3);ws.forEach((w,i)=>w.style.setProperty('--o',Math.min(1,Math.max(.16,.16+.84*(c-i)/3)).toFixed(2)))};
  const ask=()=>{if(!tk){tk=true;requestAnimationFrame(paint)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);paint();
});
// Cartoes empilhados: o de baixo diminui e escurece conforme o proximo sobe
const mb=[...document.querySelectorAll('.member')];
if(mb.length&&!calmo){
  let t2=false;
  const pilha=()=>{t2=false;const pr=mb.map((c,i)=>{if(!i)return 0;const topo=parseFloat(getComputedStyle(c).top),h=c.offsetHeight;return Math.min(1,Math.max(0,1-(c.getBoundingClientRect().top-topo)/h))});mb.forEach((c,i)=>{const d=pr.slice(i+1).reduce((a,b)=>a+b,0);c.style.setProperty('--s',(1-d*.04).toFixed(4));c.style.setProperty('--b',(1-d*.08).toFixed(3))})};
  const pede=()=>{if(!t2){t2=true;requestAnimationFrame(pilha)}};
  addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);pilha();
}
// Luz na borda: so gira enquanto o card esta na tela
const ib=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)));
document.querySelectorAll('[data-beam]').forEach((c,i)=>{const b=document.createElement('i');b.className='beam';b.setAttribute('aria-hidden','true');b.style.animationDelay=-(i*1.7%7)+'s';c.append(b);ib.observe(b)});
// Luz que segue o mouse
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.glow').forEach(al=>{
  al.addEventListener('pointermove',e=>{const r=al.getBoundingClientRect();al.style.setProperty('--x',e.clientX-r.left+'px');al.style.setProperty('--y',e.clientY-r.top+'px');al.classList.add('on-light')});
  al.addEventListener('pointerleave',()=>al.classList.remove('on-light'));
});
// Inclinacao 3D suave
if(fino)document.querySelectorAll('.card3d').forEach(c=>{
  let raf;
  c.addEventListener('pointermove',e=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',((x-.5)*5).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*5).toFixed(2)+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')})});
  c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
});
// Numeros que contam
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,fim=parseFloat(el.dataset.count),dec=(el.dataset.count.split(/[.,]/)[1]||'').length,t0=performance.now(),dur=calmo?0:1400;const step=t=>{const p=dur?Math.min(1,(t-t0)/dur):1,v=fim*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
// Video do YouTube so carrega no clique
document.querySelectorAll('[data-yt]').forEach(b=>b.addEventListener('click',()=>{b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Vídeo"></iframe>';b.classList.add('playing')},{once:true}));
// Trilho arrastavel (setas)
document.querySelectorAll('[data-rail]').forEach(w=>{const r=w.querySelector('.rail');w.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>r.scrollBy({left:+b.dataset.dir*r.clientWidth*.8,behavior:'smooth'})))});
})();
