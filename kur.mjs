// Siteyi docs/ klasörüne kurar: node kur.mjs
import fs from 'node:fs';import{D,KVKK}from'./metin.mjs';import{SART}from'./sart.mjs';
const A=JSON.parse(fs.readFileSync(new URL('./ayarlar.json',import.meta.url))),K=new URL('./docs/',import.meta.url).pathname,ek=[];
for(const k of['yayinci','eposta'])if(!A[k])ek.push(k);
const kac=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const dol=s=>s.replaceAll('{yayinci}',A.yayinci?kac(A.yayinci):'[YAYINCI]').replaceAll('{eposta}',A.eposta?`<a href="mailto:${A.eposta}">${A.eposta}</a>`:'[E-POSTA]');
const L=Object.keys(D);
const yer=d=>d==='en'?'':d+'/';
function sayfa(d,alt,{baslik,aciklama,govde,sinif='',diller=L}){const m=D[d],kok='../'.repeat((yer(d)+alt).split('/').length-1)||'./',site=A.site.replace(/\/$/,''),u=(q,a=alt)=>kok+yer(q)+a||'./';
 const h=`<!doctype html>
<html lang="${d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${kac(baslik)}</title><meta name="description" content="${kac(aciklama)}"><meta name="theme-color" content="#040307">
<link rel="icon" href="${kok}img/simge.png"><link rel="apple-touch-icon" href="${kok}img/simge.png"><link rel="stylesheet" href="${kok}stil.css">
${site?`<link rel="canonical" href="${site}/${yer(d)}${alt}">\n`+diller.map(q=>`<link rel="alternate" hreflang="${q}" href="${site}/${yer(q)}${alt}">`).join('\n')+`\n<meta property="og:image" content="${site}/img/paylas.png">`:''}
<meta property="og:title" content="${kac(baslik)}"><meta property="og:description" content="${kac(aciklama)}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"></head>
<body class="${sinif}">
${govde({kok,u})}
<footer><nav><a href="${u(d,'')}">${m.anasayfa}</a><a href="${u(d,'support/')}">${m.destek}</a><a href="${u(d,'privacy/')}">${m.gizlilik}</a><a href="${u(d,'terms/')}">${SART[d].ad}</a>${d==='tr'?`<a href="${u('tr','kvkk/')}">KVKK</a>`:''}</nav>
${diller.length>1?`<nav class="dil">${diller.map(q=>q===d?`<b>${D[q].ad}</b>`:`<a lang="${q}" hreflang="${q}" href="${u(q)}">${D[q].ad}</a>`).join('')}</nav>`:''}
<p>© ${A.tarih.slice(0,4)} ${A.yayinci?kac(A.yayinci):'[YAYINCI]'}</p></footer>
</body></html>
`,yol=K+yer(d)+alt;fs.mkdirSync(yol,{recursive:true});fs.writeFileSync(yol+'index.html',h.replace(/href="\.\/\/?"/g,'href="./"'));}
const metinSayfa=(b,ust,ic)=>({kok,u})=>`<header class="ust"><a href="${ust(u)}"><img src="${kok}img/logo.webp" width="540" height="200" alt="Shredith"></a></header>
<main class="yazi"><h1>${b}</h1>
${ic}
</main>`;
// Ana sayfa: kapı sahnesi, logo, iki yanında oyma sözler. Sözler resim (Shredder/Taslak/arac/gorsel/site_sahne.js çizer): [genişlik, yazı]
const SOZ={en:[[752,'Dare to be heard'],[579,'Coming soon']],tr:[[557,'Sesini duyur'],[353,'Yakında']],es:[[425,'Hazte oír'],[624,'Próximamente']],de:[[925,'Verschaff dir Gehör'],[484,'Demnächst']]};
for(const d of L){const m=D[d],soz=(i,kok)=>{const[w,y]=SOZ[d][i],n='ab'[i];return`<img class="soz ${n}" src="${kok}img/soz-${d}-${n}.webp" width="${w}" height="100" style="--w:${w}" alt="${y}">`;};
 sayfa(d,'',{baslik:'Shredith: '+m.slogan,aciklama:m.oyku,sinif:'ana',govde:({kok})=>`<header class="sahne">
<div class="ad"><h1><img src="${kok}img/logo.webp" width="540" height="200" alt="Shredith"></h1>${soz(0,kok)}${A.appstore?'':soz(1,kok)}</div>
${A.appstore?`<a class="al" href="${A.appstore}">${m.magaza}</a>`:`<p class="al">${m.yakin}</p>`}</header>
<main><div class="film"><video controls playsinline preload="none" poster="${kok}img/oyun-${d}-1.webp" width="1280" height="590" aria-label="${m.izle}"><source src="${kok}video/${d}.mp4" type="video/mp4"></video><button type="button" aria-label="${m.izle}" hidden><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg></button></div>
<div class="kareler"><img src="${kok}img/oyun-${d}-3.webp" width="640" height="296" alt="" loading="lazy"><img src="${kok}img/oyun-${d}-4.webp" width="640" height="296" alt="" loading="lazy"></div></main>
<script>{const v=document.querySelector('video'),b=v.nextElementSibling;v.controls=false;b.hidden=false;b.onclick=()=>{b.hidden=true;v.controls=true;v.play();v.focus()}}</script>`});
 const ana=u=>u(d,''),tar=new Date(A.tarih+'T12:00:00').toLocaleDateString(d==='en'?'en-GB':d,{day:'numeric',month:'long',year:'numeric'});
 sayfa(d,'support/',{baslik:m.destek+' · Shredith',aciklama:'Shredith '+m.destek,govde:metinSayfa(m.destek,ana,`<p>${dol(m.destekM[0])}</p>`+m.destekM.slice(1).map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 sayfa(d,'privacy/',{baslik:m.giz.b+' · Shredith',aciklama:'Shredith '+m.giz.b,govde:metinSayfa(m.giz.b,ana,`<p class="tarih">${m.giz.yur}: ${tar}</p><p>${dol(m.giz.g)}</p>`+m.giz.L.map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 const S=SART[d];sayfa(d,'terms/',{baslik:S.b+' · Shredith',aciklama:'Shredith '+S.b,govde:metinSayfa(S.b,ana,`<p class="tarih">${m.giz.yur}: ${tar}</p><p>${dol(S.g)}</p>`+S.L.map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 if(d==='tr')sayfa('tr','kvkk/',{diller:['tr'],baslik:KVKK.b+' · Shredith',aciklama:KVKK.g,govde:metinSayfa(KVKK.b,ana,`<p class="tarih">Yürürlük: ${tar}</p><p>${KVKK.g}</p>`+KVKK.L.map(([b,p,l])=>`<h2>${b}</h2><p>${dol(p)}</p>${l?'<ul>'+l.map(x=>`<li>${x}</li>`).join('')+'</ul>':''}`).join('\n'))});}
fs.writeFileSync(K+'.nojekyll','');
console.log(ek.length?'EKSİK (ayarlar.json): '+ek.join(', ')+'. Yayımlamadan önce doldur.':'TAMAM, yayımlanabilir.');
