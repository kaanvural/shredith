/* Karanlık sahne: ışık imleci (ya da parmağı) izler, dokunan yoksa kendi gezer. Gözler tek tek açılır, ışığa bakar, arada kırpar. */
{const az=matchMedia('(prefers-reduced-motion:reduce)').matches,kap=document.querySelector('.tanrilar'),cv=kap.querySelector('canvas'),g=cv.getContext('2d'),dar=matchMedia('(max-aspect-ratio:1/1)'),kis=(x,a,b)=>Math.max(a,Math.min(b,x)),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],res={};
let ad,W,H,L,Q,gz=[],mask,R,ix,iy,hx=null,hy=null,son=-1e9,bas=performance.now(),gor=true,onceki=0;
const yukle=n=>res[n]||(res[n]=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=KOK+n+'.webp'}));
const yeni=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* noktalı ışık lekesi */
const leke=r=>{const c=yeni(r*2,r*2),x=c.getContext('2d'),d=x.createImageData(r*2,r*2);for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const u=1-Math.hypot(i-r,j-r)/r,e=(B[(j&3)*4+(i&3)]+.5)/16;d.data[(j*r*2+i)*4+3]=u*1.7>e?Math.min(255,90+u*260):0}x.putImageData(d,0,0);return c};
async function kur(){const n=dar.matches?'dik':'genis',[k,i]=await Promise.all([yukle(n+'-karanlik'),yukle(n+'-isikli')]);ad=n;W=k.width;H=k.height;cv.width=W;cv.height=H;L=[k,i];Q=yeni(W,H);R=ad==='dik'?96:132;mask=leke(R);ix=W/2;iy=H*.45;
 gz=GOZ[n].map(([x,y],s)=>({x,y,ac:500+((s*7)%10)*230,kirp:4000+Math.random()*7000}));if(az)ciz(1e6)}
function ciz(t){const q=Q.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(L[1],0,0);q.globalCompositeOperation='destination-in';q.drawImage(mask,Math.round((ix-R)/4)*4,Math.round((iy-R)/4)*4);
 g.globalAlpha=1;g.drawImage(L[0],0,0);g.globalAlpha=az?.8:kis((t-1200)/1800,0,1)*(.88+.08*Math.sin(t*.0043)+.04*Math.sin(t*.017));g.drawImage(Q,0,0);g.globalAlpha=1;
 for(const e of gz){if(t<e.ac)continue;if(t>e.kirp+150)e.kirp=t+3500+Math.random()*8000;const kapali=!az&&t>e.kirp,yeniAc=t-e.ac<130,d=Math.hypot(ix-e.x,iy-e.y),b=az?0:kis(Math.round((ix-e.x)/90),-1,1),v=kis(1.35-d/260,0,1),r=122+110*v|0,gr=34+34*v|0;
  if(kapali)continue;const h=yeniAc?1:2,y=e.y+(2-h);g.fillStyle='rgba(120,20,20,'+(.10+.16*v)+')';g.fillRect(e.x-7+b,e.y-2,15,6);g.fillStyle='rgb('+r+','+gr+','+gr+')';g.fillRect(e.x-5+b,y,4,h);g.fillRect(e.x+2+b,y,4,h)}}
function dongu(z){requestAnimationFrame(dongu);if(!gor||!L||z-onceki<30)return;onceki=z;const t=z-bas,el=z-son<3500&&hx!=null,tx=el?hx:W*(.5+.4*Math.sin(t*.00042-1.2)),ty=el?hy:H*(ad==='dik'?.46+.24*Math.sin(t*.00067):.42+.08*Math.sin(t*.0009));ix+=(tx-ix)*.085;iy+=(ty-iy)*.085;ciz(t)}
document.querySelector('.sahne').addEventListener('pointermove',e=>{if(!W)return;const r=cv.getBoundingClientRect();hx=(e.clientX-r.left)/r.width*W;hy=(e.clientY-r.top)/r.height*H;son=performance.now()},{passive:true});
dar.addEventListener('change',kur);new IntersectionObserver(e=>gor=e[0].isIntersecting).observe(kap);kur();if(!az)requestAnimationFrame(dongu);
/* sayfanın sonu: gözler yakından açılır */
const s=document.querySelector('.son canvas'),k=s.getContext('2d'),P=[[34,30],[78,58],[118,22],[160,46],[205,20],[243,60],[288,32]],yz=(n,bk)=>{k.clearRect(0,0,480,90);P.forEach(([x,y],i)=>{if(i>=n)return;k.fillStyle=i===3?'#a8322f':'#571c1b';if(bk===i)return;k.fillRect(x*1.5-5|0,y,4,2);k.fillRect((x*1.5-5|0)+7,y,4,2)})};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(az)return yz(7,-1);let n=0;const a=setInterval(()=>{yz(++n,-1);if(n>=7){clearInterval(a);setInterval(()=>{const b=Math.random()*7|0;yz(7,b);setTimeout(()=>yz(7,-1),140)},2600)}},260)},{threshold:.2}).observe(s);}
