// The page itself, made for "Miško sodyba": the guest picks the cake of the celebration, and the place set for that party appears.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],rate=String(G.rating).replace('.',lang==='en'?'.':',');
const pic=(n,s,alt,o)=>Base.pic(n,s,{alt,...o}),cake=[['ziedai',600,597],['spurgytes',220,235],['vilkikas',600,727],['rozes',600,600],['susitikom',544,517]],shot=['ceremonija','krikstynos','kortos','salonas','melynas'],picks=[...t.topics,t.other];
const small=i=>`<img src="photos/tortas-${cake[i][0]}-s.webp" width="${cake[i][1]}" height="${cake[i][2]}" alt="">`;
const big=(i,alt='',lazy='')=>`<img src="photos/tortas-${cake[i][0]}.webp" srcset="photos/tortas-${cake[i][0]}-s.webp 200w,photos/tortas-${cake[i][0]}.webp ${cake[i][1]}w" sizes="(min-width:960px) 300px,130px" width="${cake[i][1]}" height="${cake[i][2]}" alt="${e(alt)}"${lazy}>`;
let at=Base.kept('cake'),top=Base.kept('topic');if(!(at>=0&&at<5))at=0;if(!(top>=0&&top<6))top=at;
$('#app').innerHTML=`
<header><a class="name" href="#top">Miško sodyba</a><a class="tel" href="${G.tel}">${G.phone}</a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
<main id="top"><section class="open">
 <div class="say"><h1>${t.h1}</h1><p>${t.lead} <span class="demo">${t.demo}</span></p></div>
 <h2 id="ask">${t.pickH}</h2>
 <div class="cakes" role="group" aria-labelledby="ask">${t.feasts.map((c,i)=>`<button type="button" data-cake="${i}">${big(i)}<span>${c}</span></button>`).join('')}</div><div class="hem"></div>
 <div class="set"><div class="shown"></div><div class="told"><div aria-live="polite" class="tell"></div><a class="go" id="want" href="#form">${t.want}</a></div></div>
</section>
<section class="out">${pic('terasa','100vw',t.altOut,{w:2000,h:1040})}<div class="fit"><h2>${t.fitH}</h2><dl>${t.fit.map(([n,w])=>`<div><dt>${w}</dt><dd>${n}</dd></div>`).join('')}</dl></div>
 <div class="wood"><h2>${t.outH}</h2><p>${t.outP}</p><p>${t.outN}</p></div>${pic('roze','(min-width:960px) 40vw,100vw',t.altRose)}</section>
<section class="food"><div class="tier">${big(3,t.altCake,' loading="lazy"')}</div><div><h2>${t.foodH}</h2><p>${t.foodP}</p><p>${t.foodQ}</p>${pic('patiekalas','(min-width:960px) 400px,80vw',t.altFood)}</div></section>
<section class="eve">${pic('vakaras','(min-width:960px) 62vw,100vw',t.altEve)}<div><h2>${t.eveH}</h2><p>${t.eveP}</p></div></section>
<section class="know"><h2>${t.knowH}</h2><dl>${t.know.map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl></section>
<section class="book" id="book"><div class="words"><h2>${t.formH}</h2><p>${t.formP}</p><p class="ring"><a href="${G.tel}">${G.phone}</a></p><p>${t.revP(rate,G.reviews)}<br><a class="read" href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></p></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${picks.map((x,i)=>`<button type="button" data-pick="${i}">${i<5?small(i):''}${x}</button>`).join('')}</fieldset>
 <div class="pair"><div><label for="car">${t.fCar}</label><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p></div>
 <div><label for="phone">${t.fPhone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30"><p class="err" data-err="phone"></p></div></div>
 <label for="name">${t.fName}</label><input id="name" name="name" autocomplete="name" maxlength="80"><p class="err" data-err="name"></p>
 <label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="3" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><h2>${t.conH}</h2><p>${t.addr}</p><p class="links"><a href="${G.tel}">${G.phone}</a><a href="mailto:ligkoz@gmail.com">ligkoz@gmail.com</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></p><p class="demo">${t.demo}</p></footer>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const press=(k,i)=>{for(const b of all(`[data-${k}]`))b.setAttribute('aria-pressed',+b.dataset[k]===i)};
const choose=i=>{top=i;Base.keep('topic',i);press('pick',i)};
const serve=(i,first)=>{at=i;Base.keep('cake',i);press('cake',i);$('.shown').innerHTML=pic(shot[i],'(min-width:960px) 62vw,100vw',t.altS[i],{first:true});$('.tell').innerHTML=`<h3>${t.topics[i]}</h3><p>${t.sets[i]}</p>`;$('.shown').classList.toggle('new',!first)};
for(const b of all('[data-cake]'))b.onclick=()=>{serve(+b.dataset.cake);choose(at)};
for(const b of all('[data-pick]'))b.onclick=()=>{choose(+b.dataset.pick);if(top<5)serve(top)};
serve(at,true);choose(top);
Base.form($('#form'),{marked:()=>[picks[top]],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,picks[top]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'#form','.done','footer','#want');
});
