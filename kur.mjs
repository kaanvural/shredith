// Siteyi docs/ klasörüne kurar: node kur.mjs
import fs from 'node:fs';import{D,KVKK}from'./metin.mjs';import{SART}from'./sart.mjs';
const A=JSON.parse(fs.readFileSync(new URL('./ayarlar.json',import.meta.url))),K=new URL('./docs/',import.meta.url).pathname,ek=[];
for(const k of['yayinci','eposta'])if(!A[k])ek.push(k);
const kac=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const dol=s=>s.replaceAll('{yayinci}',A.yayinci?kac(A.yayinci):'[YAYINCI]').replaceAll('{eposta}',A.eposta?`<a href="mailto:${A.eposta}">${A.eposta}</a>`:'[E-POSTA]');
const T=['friedmara','guthravan','petrukhan','malmgrim','gilbrand'],TA=['Friedmara','Guthravan','Petrukhan','Yngvar Malmgrim','Gilbrand'],L=Object.keys(D);
const yer=d=>d==='en'?'':d+'/';
function sayfa(d,alt,{baslik,aciklama,govde,sinif='',diller=L}){const m=D[d],kok='../'.repeat((yer(d)+alt).split('/').length-1)||'./',site=A.site.replace(/\/$/,''),u=(q,a=alt)=>kok+yer(q)+a||'./';
 const h=`<!doctype html>
<html lang="${d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${kac(baslik)}</title><meta name="description" content="${kac(aciklama)}"><meta name="theme-color" content="#0b0a12">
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
const metinSayfa=(b,ust,ic)=>({kok,u})=>`<header class="ust"><a href="${ust(u)}"><img src="${kok}img/logo.png" width="540" height="200" alt="Shredith"></a></header>
<main class="yazi"><h1>${b}</h1>
${ic}
</main>`;
for(const d of L){const m=D[d];
 sayfa(d,'',{baslik:'Shredith: '+m.slogan,aciklama:m.oyku[0],sinif:'ana',govde:({kok})=>`<header class="kahraman"><div class="gece"><img src="${kok}img/hero.png" width="640" height="296" alt=""></div>
<div class="ad"><h1><img src="${kok}img/logo.png" width="540" height="200" alt="Shredith"></h1><p>${m.slogan}</p>${A.appstore?`<a class="al" href="${A.appstore}">${m.magaza}</a>`:`<span class="al">${m.yakin}</span>`}</div></header>
<main>
<section class="oyku"><h2>${m.oykuB}</h2><p>${m.oyku[0]}</p><p class="amfi">${m.oyku[1]}</p></section>
<section class="film"><video controls playsinline preload="none" poster="${kok}img/kapak-${d}.png" width="1280" height="590" aria-label="${m.izle}"><source src="${kok}video/${d}.mp4" type="video/mp4"></video></section>
<section class="tanrilar"><h2>${m.tanriB}</h2><ul>${T.map((t,i)=>`<li class="${t}"><img src="${kok}img/${t}.png" width="320" height="264" loading="lazy" alt=""><h3 lang="en">${TA[i]}</h3><p>${m.tanri[i]}</p></li>`).join('')}</ul></section>
${m.oz.map(([n,b,p])=>`<section class="oz"><img src="${kok}img/${d}-${n}.png" width="640" height="296" loading="lazy" alt=""><div><h2>${b}</h2><p>${p}</p></div></section>`).join('\n')}
<section class="son"><p>${m.bilgi[0]}</p><p>${m.bilgi[1]}</p></section>
</main>`});
 const ana=u=>u(d,''),tar=new Date(A.tarih+'T12:00:00').toLocaleDateString(d==='en'?'en-GB':d,{day:'numeric',month:'long',year:'numeric'});
 sayfa(d,'support/',{baslik:m.destek+' · Shredith',aciklama:'Shredith '+m.destek,govde:metinSayfa(m.destek,ana,`<p>${dol(m.destekM[0])}</p>`+m.destekM.slice(1).map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 sayfa(d,'privacy/',{baslik:m.giz.b+' · Shredith',aciklama:'Shredith '+m.giz.b,govde:metinSayfa(m.giz.b,ana,`<p class="tarih">${m.giz.yur}: ${tar}</p><p>${dol(m.giz.g)}</p>`+m.giz.L.map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 const S=SART[d];sayfa(d,'terms/',{baslik:S.b+' · Shredith',aciklama:'Shredith '+S.b,govde:metinSayfa(S.b,ana,`<p class="tarih">${m.giz.yur}: ${tar}</p><p>${dol(S.g)}</p>`+S.L.map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 if(d==='tr')sayfa('tr','kvkk/',{diller:['tr'],baslik:KVKK.b+' · Shredith',aciklama:KVKK.g,govde:metinSayfa(KVKK.b,ana,`<p class="tarih">Yürürlük: ${tar}</p><p>${KVKK.g}</p>`+KVKK.L.map(([b,p,l])=>`<h2>${b}</h2><p>${dol(p)}</p>${l?'<ul>'+l.map(x=>`<li>${x}</li>`).join('')+'</ul>':''}`).join('\n'))});}
fs.writeFileSync(K+'.nojekyll','');
console.log(ek.length?'EKSİK (ayarlar.json): '+ek.join(', ')+'. Yayımlamadan önce doldur.':'TAMAM, yayımlanabilir.');
