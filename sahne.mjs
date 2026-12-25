// Karanlık sahneyi çizer (YouTube kanal kapağının tarzı): node sahne.mjs. Oyunun kk_*.png çizimlerinden iki hâl çıkar: karanlık ve ışık vurmuş. Gözleri sayfa çizer.
import fs from'node:fs';import cp from'node:child_process';
const Z=new URL('../Shredder/Taslak/cizim/',import.meta.url).pathname,C=new URL('./docs/img/',import.meta.url).pathname;
const T=[['friedmara',-13,-160,1.25],['guthravan',-13,-162,1.1],['petrukhan',-5,-164,.85],['malmgrim',-14,-162,1.05],['gilbrand',-13,-163,1.1],['vanhollow',-12,-177,1.1],['batior',-14,-167,1.05],['dimebane',-10,-161,1.1],['vaihallar',-7,-165,1.05],['satriarkh',-9,-170,.62]];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),KOYU=['#030304','#050506','#070708','#09090a','#0c0c0d','#0f0f11','#131315'].map(hx),AYDIN=['#030304','#0a0a0b','#151517','#242427','#38383c','#525257','#737379'].map(hx),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bt=(x,y)=>(B[(y&3)*4+(x&3)]+.5)/16,kis=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const S=T.map(([t])=>cp.execFileSync('ffmpeg',['-v','error','-i',Z+`kk_${t}.png`,'-f','rawvideo','-pix_fmt','rgba','-'],{maxBuffer:1<<26}));
function sahne(ad,W,H,yer,m){const K=Buffer.alloc(W*H*3),A=Buffer.alloc(W*H*3);let G=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const r=Math.hypot((x-W/2)/(W*.62),(y-m.y)/m.h),o=(y*W+x)*3;let k=hx('#060607'),a=k;for(const[c,d,q]of[['#070708','#0b0b0c',1],['#09090a','#101012',.75],['#0c0c0d','#161618',.45]])if((q-r)*1.6>bt(x,y)){k=hx(c);a=hx(d);}for(let j=0;j<3;j++){K[o+j]=k[j];A[o+j]=a[j];}}
 for(const[i,x,y,g]of yer){const[,gx,gy,kt]=T[i],p=S[i],al=(a,b)=>a>=0&&b>=0&&a<320&&b<264&&p[(b*320+a)*4+3]>100,x0=x-168,y0=y-256;
  for(let b=0;b<264;b++)for(let a=0;a<320;a++){if(!al(a,b))continue;const X=x0+a,Y=y0+b;if(X<0||Y<0||X>=W||Y>=H)continue;const q=(b*320+a)*4,l=(p[q]*.3+p[q+1]*.55+p[q+2]*.15)/255,v=Math.pow(kis(l*kt),.85)*kis(1.12-(b-60)/230,.1,1)*g,e=bt(a,b),n=kis(Math.floor(v*6.6+(e-.5)*.8),0,6),ks=(!al(a,b-1)||!al(a+1,b))&&e<.75-(b-40)/260,o=(Y*W+X)*3,sn=kis((m.alt-Y)/60+.5);
    const k=ks?hx('#121214'):KOYU[n],c=ks?hx('#8a8a92'):AYDIN[n];for(let j=0;j<3;j++){K[o+j]=6+(k[j]-6)*sn;A[o+j]=6+(c[j]-6)*sn;}}
  G=G.filter(([u,v])=>!al(u-x0,v-y0));G.push([x+gx,y+gy]);}
 for(const[n,b]of[['karanlik',K],['isikli',A]]){cp.execFileSync('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',W+'x'+H,'-i','-','/tmp/s.png'],{input:b});cp.execFileSync('cwebp',['-quiet','-lossless','-z','9','/tmp/s.png','-o',C+`${ad}-${n}.webp`]);}
 return G;}
const sira=[0,2,4,6,8,1,3,5,7,9],genis=sahne('genis',1280,360,sira.map(i=>[i,Math.round(648+(i-4.5)*92),318+(i%2)*9,i%2?1:.8]),{y:170,h:230,alt:290});
const dik=sahne('dik',430,470,[[5,90,262,.65],[8,222,256,.65],[9,352,264,.65],[2,48,345,.8],[6,160,338,.8],[4,276,340,.8],[7,392,347,.8],[0,100,432,1],[3,228,426,1],[1,350,434,1]],{y:240,h:330,alt:400});
fs.writeFileSync(new URL('./gozler.json',import.meta.url),JSON.stringify({genis,dik}));console.log(genis.length,dik.length);
