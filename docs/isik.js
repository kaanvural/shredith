// Işık kendi kendine gezer, fare gelince onu izler. Yakınındaki tanrı karanlıktan çıkar.
(()=>{const S=document.querySelector('.sahne'),I=S.querySelector('.isik'),T=[...S.querySelectorAll('.tanri')].map(e=>({e,p:.2}));
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let x=innerWidth/2,y=innerHeight*.45,hx=x,hy=y,el=-1e9,R=1,W,H;
const olc=()=>{W=S.clientWidth;H=S.clientHeight;R=Math.max(W,H)*.42;for(const t of T){t.x=t.e.offsetLeft;t.y=t.e.offsetTop+t.e.offsetHeight*.42;}};
const git=(a,b)=>{const k=S.getBoundingClientRect();hx=a-k.left;hy=b-k.top;el=performance.now();};
S.addEventListener('pointermove',e=>git(e.clientX,e.clientY));
S.addEventListener('pointerdown',e=>git(e.clientX,e.clientY));
for(const t of T){const b=t.e.querySelector('button'),g=t.e.querySelector('.govde');
 b.addEventListener('click',()=>{if(!az)t.e.classList.add('vur');});
 b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){hx=t.x;hy=t.y;el=performance.now();}});
 g.addEventListener('animationend',()=>t.e.classList.remove('vur'));}
addEventListener('resize',olc);olc();if(az)return;
let gor=true,son=0;new IntersectionObserver(k=>{const g=k[0].isIntersecting;if(g&&!gor)requestAnimationFrame(kare);gor=g;}).observe(S);
function kare(z){if(!gor)return;const d=Math.min(.05,(z-son)/1000);son=z;
 if(z-el>2500){const a=z/1000;hx=W*(.5+.46*Math.sin(a*.42));hy=H*(.45+.34*Math.sin(a*.67+1));}
 const h=1-Math.exp(-d*(z-el>2500?1.6:7));x+=(hx-x)*h;y+=(hy-y)*h;
 I.style.transform=`translate(${x}px,${y}px)`;
 for(const t of T){const u=Math.hypot(t.x-x,t.y-y)/R,p=t.e.classList.contains('vur')?1:Math.max(.12,1-u*u);t.p+=(p-t.p)*Math.min(1,d*6);t.e.style.setProperty('--p',t.p.toFixed(3));}
 requestAnimationFrame(kare);}
requestAnimationFrame(kare);})();
