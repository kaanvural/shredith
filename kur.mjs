// Siteyi docs/ klasörüne kurar: node kur.mjs
import fs from 'node:fs';import{D,KVKK}from'./metin.mjs';import{SART}from'./sart.mjs';
const A=JSON.parse(fs.readFileSync(new URL('./ayarlar.json',import.meta.url))),K=new URL('./docs/',import.meta.url).pathname,ek=[];
for(const k of['yayinci','eposta'])if(!A[k])ek.push(k);
const kac=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const dol=s=>s.replaceAll('{yayinci}',A.yayinci?kac(A.yayinci):'[YAYINCI]').replaceAll('{eposta}',A.eposta?`<a href="mailto:${A.eposta}">${A.eposta}</a>`:'[E-POSTA]');
const L=Object.keys(D);
// Alt bağlantılar da oyma harflerle: resim, yazısı alt metinde. genislik: alt-yazi.json
const AY=JSON.parse(fs.readFileSync(new URL('./alt-yazi.json',import.meta.url))),oyma=(kok,t)=>{const n=Object.keys(AY).indexOf(t);if(n<0)throw Error('oyma yazı yok: '+t);return`<img src="${kok}img/alt-${n}.webp" width="${AY[t]}" height="100" style="--w:${AY[t]}" alt="${t}">`;};
const yer=d=>d==='en'?'':d+'/';
function sayfa(d,alt,{baslik,aciklama,govde,sinif='',diller=L}){const m=D[d],kok='../'.repeat((yer(d)+alt).split('/').length-1)||'./',site=A.site.replace(/\/$/,''),u=(q,a=alt)=>kok+yer(q)+a||'./';
 const h=`<!doctype html>
<html lang="${d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${kac(baslik)}</title><meta name="description" content="${kac(aciklama)}"><meta name="theme-color" content="#060607">
<link rel="icon" href="${kok}img/simge.png"><link rel="apple-touch-icon" href="${kok}img/simge.png"><link rel="stylesheet" href="${kok}stil.css">
${site?`<link rel="canonical" href="${site}/${yer(d)}${alt}">\n`+diller.map(q=>`<link rel="alternate" hreflang="${q}" href="${site}/${yer(q)}${alt}">`).join('\n')+`\n<meta property="og:image" content="${site}/img/paylas.png">`:''}
<meta property="og:title" content="${kac(baslik)}"><meta property="og:description" content="${kac(aciklama)}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"></head>
<body class="${sinif}">
${govde({kok,u})}
<footer><nav><a href="${u(d,'')}">${oyma(kok,m.anasayfa)}</a><a href="${u(d,'support/')}">${oyma(kok,m.destek)}</a><a href="${u(d,'privacy/')}">${oyma(kok,m.gizlilik)}</a><a href="${u(d,'terms/')}">${oyma(kok,SART[d].ad)}</a>${d==='tr'?`<a href="${u('tr','kvkk/')}">${oyma(kok,'KVKK')}</a>`:''}</nav>
${diller.length>1?`<nav class="dil">${diller.map(q=>q===d?`<b>${oyma(kok,D[q].ad)}</b>`:`<a lang="${q}" hreflang="${q}" href="${u(q)}">${oyma(kok,D[q].ad)}</a>`).join('')}</nav>`:''}</footer>
</body></html>
`,yol=K+yer(d)+alt;fs.mkdirSync(yol,{recursive:true});fs.writeFileSync(yol+'index.html',h.replace(/href="\.\/\/?"/g,'href="./"'));}
const metinSayfa=(b,ust,ic)=>({kok,u})=>`<header class="ust"><a href="${ust(u)}"><img src="${kok}img/logo.webp" width="540" height="200" alt="Shredith"></a></header>
<main class="yazi"><h1>${b}</h1>
${ic}
</main>`;
// Ana sayfa: karanlıkta on tanrı, ziyaretçinin ışığı gezdikçe seçilirler (sahne.mjs çizer, docs/karanlik.js oynatır). Sözler resim: [genişlik, yazı]
const SOZ={en:[752,'Dare to be heard'],tr:[557,'Sesini duyur'],es:[425,'Hazte oír'],de:[925,'Verschaff dir Gehör']},TARIH={en:'Coming 2027',tr:'2027’de geliyor',es:'Llega en 2027',de:'Kommt 2027'},EN={en:512,tr:641,es:556,de:473},GOZ=fs.readFileSync(new URL('./gozler.json',import.meta.url),'utf8');
for(const d of L){const m=D[d],[w,y]=SOZ[d],al=A.appstore?`<a class="al" href="${A.appstore}">${m.magaza}</a>`:`<img class="tarih" src="{KOK}img/tarih-${d}.webp" width="${EN[d]}" height="100" style="--w:${EN[d]}" alt="${TARIH[d]}">`;
 sayfa(d,'',{baslik:'Shredith: '+m.slogan,aciklama:m.oyku,sinif:'ana',govde:({kok})=>`<header class="sahne">
<h1><img src="${kok}img/logo.webp" width="540" height="200" alt="Shredith"></h1>
<div class="tanrilar"><picture><source media="(max-aspect-ratio:1/1)" srcset="${kok}img/dik-karanlik.webp" width="430" height="470"><img src="${kok}img/genis-karanlik.webp" width="1280" height="360" alt=""></picture><canvas aria-hidden="true"></canvas></div>
<div class="soz"><img src="${kok}img/soz-${d}-a.webp" width="${w}" height="100" style="--w:${w}" alt="${y}">
${al.replace('{KOK}',kok)}</div></header>
<div class="son"><canvas width="480" height="90" aria-hidden="true"></canvas></div>
<script>const GOZ=${GOZ},KOK='${kok}img/'</script><script src="${kok}karanlik.js"></script>`});
 const ana=u=>u(d,''),tar=new Date(A.tarih+'T12:00:00').toLocaleDateString(d==='en'?'en-GB':d,{day:'numeric',month:'long',year:'numeric'});
 sayfa(d,'support/',{baslik:m.destek+' · Shredith',aciklama:'Shredith '+m.destek,govde:metinSayfa(m.destek,ana,`<p>${dol(m.destekM[0])}</p>`+m.destekM.slice(1).map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 sayfa(d,'privacy/',{baslik:m.giz.b+' · Shredith',aciklama:'Shredith '+m.giz.b,govde:metinSayfa(m.giz.b,ana,`<p class="tarih">${m.giz.yur}: ${tar}</p><p>${dol(m.giz.g)}</p>`+m.giz.L.map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 const S=SART[d];sayfa(d,'terms/',{baslik:S.b+' · Shredith',aciklama:'Shredith '+S.b,govde:metinSayfa(S.b,ana,`<p class="tarih">${m.giz.yur}: ${tar}</p><p>${dol(S.g)}</p>`+S.L.map(([b,p])=>`<h2>${b}</h2><p>${dol(p)}</p>`).join('\n'))});
 if(d==='tr')sayfa('tr','kvkk/',{diller:['tr'],baslik:KVKK.b+' · Shredith',aciklama:KVKK.g,govde:metinSayfa(KVKK.b,ana,`<p class="tarih">Yürürlük: ${tar}</p><p>${KVKK.g}</p>`+KVKK.L.map(([b,p,l])=>`<h2>${b}</h2><p>${dol(p)}</p>${l?'<ul>'+l.map(x=>`<li>${x}</li>`).join('')+'</ul>':''}`).join('\n'))});}
fs.writeFileSync(K+'.nojekyll','');
console.log(ek.length?'EKSİK (ayarlar.json): '+ek.join(', ')+'. Yayımlamadan önce doldur.':'TAMAM, yayımlanabilir.');
