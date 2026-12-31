'use strict';
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),kar=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},sin=(x,a,b)=>Math.min(b,Math.max(a,x)),say=n=>Math.round(n).toLocaleString('tr-TR');
/* ---- kayıt ---- */
const AN='tamgaz:v1',VAR={baz:0,hiz:200,km:0,oku:{},kendi:null,ayar:{mod:'3',artan:false,gece:false,ses:true,boy:32},rek:{},gor:0,top:0};
let S=structuredClone(VAR);try{const j=JSON.parse(localStorage.getItem(AN)||'{}');S={...S,...j,ayar:{...S.ayar,...j.ayar}}}catch(e){}
const yaz=()=>{try{localStorage.setItem(AN,JSON.stringify(S))}catch(e){}};
const tema=()=>{document.documentElement.toggleAttribute('data-gece',S.ayar.gece);document.documentElement.style.setProperty('--fs',S.ayar.boy+'px');$('meta[name=theme-color]').content=S.ayar.gece?'#12191A':'#E6EAE4'};tema();
/* ---- ses: yalnız kısa, yumuşak tonlar ---- */
let ac;const ton=(...f)=>{if(!S.ayar.ses)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='sine';o.frequency.value=h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}};
const IK={x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',ayar:'<svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>',dur:'<svg viewBox="0 0 24 24" stroke-width="4"><path d="M8 5v14M16 5v14"/></svg>',git:'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',geri:'<svg viewBox="0 0 24 24"><path d="M4 5v6h6"/><path d="M5 11a8 8 0 1 1 1 6"/></svg>',
sil:'<svg viewBox="0 0 42 42"><path d="M24 12h12M20 21h16M28 30h8"/><path d="M5 12h12M5 21h8M5 30h16" stroke-dasharray="1 5"/></svg>',ayna:'<svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="3" fill="currentColor"/><rect x="3" y="14" width="9" height="14" rx="3"/><rect x="30" y="14" width="9" height="14" rx="3"/></svg>',av:'<svg viewBox="0 0 42 42"><path d="M5 9h32M5 18h13M5 27h11M5 36h16"/><circle cx="28" cy="25" r="7"/><path d="M33 30l5 6"/></svg>',kav:'<svg viewBox="0 0 42 42"><path d="M4 15h34M4 27h34M15 4v34M27 4v34"/></svg>'};
/* ---- görünümler arası ---- */
let temiz=null,ev=0;
function cik(){if(temiz){temiz();temiz=null}}
function gir(){cik();if(!ev){history.pushState({tg:1},'');ev=1}scrollTo(0,0)}
addEventListener('popstate',()=>{ev=0;ana()});
const eve=()=>{if(ev)history.back();else ana()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-eve]');if(b)eve()});
/* ---- metin parçalama ---- */
const kel=t=>t.trim().split(/\s+/).filter(Boolean),cum=t=>t.replace(/\s*\n+\s*/g,' \n').split(/(?<=[.!?…]["”’']?)\s+(?=["“‘'(]?[^a-zçğıöşü\s])|\n/).map(x=>x.trim()).filter(Boolean);
function parcala(t,mod){const out=[];let n=0;
  cum(t).forEach((c,ci)=>{const w=kel(c),it=(a)=>{out.push({w:a,i:n,c:ci});n+=a.length};
    if(mod==='1')w.forEach(x=>it([x]));
    else if(mod==='cumle'){const bol=a=>{if(a.length<=12)return it(a);let k=-1,m=a.length/2;a.forEach((x,i)=>{if(/[,;:]["”]?$/.test(x)&&i>2&&i<a.length-3&&(k<0||Math.abs(i-m)<Math.abs(k-m)))k=i});if(k<0)k=Math.ceil(m)-1;bol(a.slice(0,k+1));bol(a.slice(k+1))};bol(w)}
    else for(let i=0;i<w.length;){const kal=w.length-i,k=kal===4?2:Math.min(3,kal);it(w.slice(i,i+k));i+=k}});
  return{p:out,n,c:cum(t)}}
const agir=w=>w.reduce((a,x)=>a+.55+.065*Math.min(x.length,18)+(/[.!?…]["”]?$/.test(x)?.7:/[,;:]["”]?$/.test(x)?.35:0),0);
/* ---- levhaya basma: sarı kelime (tek kelimede sarı harf) her zaman aynı noktada ---- */
const cv=document.createElement('canvas').getContext('2d');
const gen=(s,f)=>{cv.font=`700 ${f}px Overpass, sans-serif`;return cv.measureText(s).width};
function bas(el,w,tek){const W=el.clientWidth,H=el.clientHeight,F=parseFloat(getComputedStyle(el.parentNode).getPropertyValue('--f'))||parseFloat(getComputedStyle(el).fontSize);let f=el._f||(el._f=F);
  if(tek){const x=w[0],m=x.match(/^["“‘'(]*/)[0].length,L=x.replace(/[^\p{L}\p{N}]/gu,'').length,k=Math.min(x.length-1,m+(L<2?0:L<6?1:L<10?2:L<14?3:4));f*=1.25;const yr=Math.max(gen(x.slice(0,k),f),gen(x.slice(k+1),f))+gen(x[k],f)/2;f*=Math.min(1,W/2/yr);
    el.style.fontSize=f+'px';el.innerHTML=`<div class="o"><span>${esc(x.slice(0,k))}</span><i>${esc(x[k])}</i><span>${esc(x.slice(k+1))}</span></div>`;return}
  const o=w.length<3?(w.length===2&&w[1].length>w[0].length?1:0):(w.length-1)>>1;
  if(w.length<=3){const sol=w.slice(0,o).join(' '),sag=w.slice(o+1).join(' '),yr=gen(w[o],f)/2+f*.3+Math.max(gen(sol,f),gen(sag,f)),r=W/2/yr;
    if(r>=.72){f*=Math.min(1,r);el.style.fontSize=f+'px';el.innerHTML=`<div class="o"><span>${esc(sol)}</span><i class="b">${esc(w[o])}</i><span>${esc(sag)}</span></div>`}
    else{f*=Math.min(1,W/Math.max(...w.map(x=>gen(x,f))));el.style.fontSize=f+'px';el.innerHTML=`<div class="y">${esc(sol)||'&nbsp;'}</div><div class="y"><i>${esc(w[o])}</i></div><div class="y">${esc(sag)||'&nbsp;'}</div>`}return}
  for(f*=.86;f>13;f*=.93){let a=o,b=o+1,yar=W/2-gen(w[o],f)/2-f*.3;while(a>0&&gen(w.slice(a-1,o).join(' '),f)<=yar)a--;while(b<w.length&&gen(w.slice(o+1,b+1).join(' '),f)<=yar)b++;
    const sar=(k,ters)=>{const L=[];let s=[];(ters?[...k].reverse():k).forEach(x=>{const y=ters?[x,...s]:[...s,x];if(s.length&&gen(y.join(' '),f)>W){L.push(s);s=[x]}else s=y});if(s.length)L.push(s);return ters?L.reverse():L};
    const u=sar(w.slice(0,a),1),d=sar(w.slice(b),0),n=Math.max(u.length,d.length);if((2*n+1)*f*1.42>H||gen(w[o],f)>W)continue;
    const st=L=>`<div class="y">${L?esc(L.join(' ')):'&nbsp;'}</div>`;el.style.fontSize=f+'px';
    el.innerHTML=Array.from({length:n-u.length},()=>st()).join('')+u.map(st).join('')+`<div class="o"><span>${esc(w.slice(a,o).join(' '))}</span><i class="b">${esc(w[o])}</i><span>${esc(w.slice(o+1,b).join(' '))}</span></div>`+d.map(st).join('')+Array.from({length:n-d.length},()=>st()).join('');return}}
/* ---- örnek levha ---- */
function ornek(el,mod,t,hiz){const P=parcala(t,mod);let i=0,z;const don=()=>{const p=P.p[i];bas(el,p.w,mod==='1');i=(i+1)%P.p.length;z=setTimeout(don,Math.max(120,agir(p.w)*60000/hiz)+(i?0:900))};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){bas(el,P.p[0].w,mod==='1');return()=>{}}don();return()=>clearTimeout(z)}
/* ---- ana sayfa ---- */
const SLOGAN='Gözünü sarı kelimeden ayırma. Yazılar akıp gitsin. Anladığın sürece gaza bas. Sen yalnız ortaya bak.';
const tumu=()=>[...METIN,...YOL.filter(y=>y.metin&&S.km>=y.km).map(y=>({...y.metin,tur:y.sehir}))];
function sehir(){let i=0;while(i<YOL.length-1&&S.km>=YOL[i+1].km)i++;return i}
function ana(){cik();const c=sehir(),s=YOL[c+1],r=S.rek;
  app.innerHTML=`<div class="w ana"><header class="ust"><b><img src="icon-192.png" alt="">Tam Gaz</b><button class="yuv" id="ay" aria-label="Ayarlar">${IK.ayar}</button></header>
  <div class="kah" aria-hidden="true"><div class="lev"><div class="ak"></div></div><div class="dir"><i></i><i></i></div><div class="yol"></div></div>
  <h1>Hızlı oku, ama anlayarak.</h1><p class="al">Kelimeler levhada akar, sen sarıya bakarsın. Sonunda birkaç soru gelir; doğru bildikçe hızın artar.</p>
  <div class="dgs"><button class="dg" id="sur">Sürüşe başla</button><button class="dg iki" id="olc">${S.baz?`Normal hızın dakikada ${say(S.baz)} kelime. Yeniden ölç`:'Önce normal hızımı ölç'}</button></div>
  <h2>${s?(S.km?`${s.sehir} için ${say(s.km-S.km)} km kaldı`:"Edirne'den Kars'a"):"Kars'a vardın"}</h2><p class="not">${s?'Okuduğun ve anladığın her 4 kelime 1 km. Vardığın her şehir yeni bir yazı açar.':`Toplam ${say(S.km)} km yol yaptın. Bütün şehir yazıları açık.`}</p>
  <div class="gz" tabindex="0" aria-label="Güzergâh">${YOL.map((y,i)=>{const v=i<=c,p=i===c&&s?(S.km-y.km)/(s.km-y.km)*100:100;return v&&y.metin?`<button class="v" style="--p:${p}%" data-yol="${y.metin.id}"><u>${y.sehir}</u><small>${say(y.km)} km</small></button>`:`<div class="${v?'v':''}" style="--p:${p}%">${y.sehir}<small>${say(y.km)} km</small></div>`}).join('')}</div>
  <h2>Yol üstü duraklar</h2><p class="not">Her biri bir iki dakikalık küçük oyunlar.</p>
  <div class="dur">
  <button class="d" style="--r:var(--yes)" data-git="sil">${IK.sil}<span><b>Silinen yazı</b><span>Cümle baştan silinir, yetişip soruyu bil.</span></span><em>${r.sil?say(r.sil)+'<br>kelime/dk':''}</em></button>
  <button class="d" style="--r:var(--mavi)" data-git="ayna">${IK.ayna}<span><b>Yan aynalar</b><span>Ortaya bak, yandaki kelimeyi yakala.</span></span><em>${r.ayna?'%'+r.ayna+'<br>açıklık':''}</em></button>
  <button class="d" style="--r:var(--kah)" data-git="av">${IK.av}<span><b>Levha avı</b><span>Cevabı metinde süre bitmeden bul.</span></span><em>${r.av?r.av+' / 5':''}</em></button>
  <button class="d sr" style="--r:var(--sar2)" data-git="kav">${IK.kav}<span><b>Kavşak</b><span>1'den 25'e kadar sırayla dokun.</span></span><em>${r.kav?r.kav.toLocaleString('tr-TR')+' sn':''}</em></button></div>
  <h2>Hızlı okuma gerçekten işe yarıyor mu?</h2><p class="not">Kısmen. Reklamlardaki “on kat hızlı oku” sözünü araştırmalar desteklemiyor. Duraklar şu bulgulara dayanıyor:</p>
  <ol>
  <li><b>Hız artınca anlama düşer.</b><p>2016'daki geniş derlemeye göre hızını ikiye, üçe katlayıp aynı ölçüde anlaman pek olası değil. Sorular bu yüzden var. <a href="https://pubmed.ncbi.nlm.nih.gov/26769745/" target="_blank" rel="noopener">Rayner ve ark., 2016</a></p></li>
  <li><b>Silinen yazı: buradaki en umut verici çalışma.</b><p>Süreyi azar azar kısaltarak çalışan yetişkinler hem hızlandı hem daha iyi anladı. Süre sınırı olmadan yapılan aynı çalışma işe yaramadı. <a href="https://pubmed.ncbi.nlm.nih.gov/23403586/" target="_blank" rel="noopener">Breznitz ve ark., 2013</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/39144609/" target="_blank" rel="noopener">Zamfira ve ark., 2024</a></p></li>
  <li><b>Akan kelimeler: eğlenceli ama sınırlı.</b><p>Çok hızlı akışta anlama, düz sayfaya göre düştü. Geri dönüp okumak anlamaya yardım ediyor; sürüşteki “cümle başı” düğmesi bunun için. <a href="https://pubmed.ncbi.nlm.nih.gov/29461715/" target="_blank" rel="noopener">Acklin ve Papesh, 2017</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/24747167/" target="_blank" rel="noopener">Schotter ve ark., 2014</a></p></li>
  <li><b>Yan aynalar: dolaylı kanıt.</b><p>Harf tanıma çalışması, göz ucuyla okuma hızını yüzde 41 artırdı. Normal, doğrudan bakarak okumaya ne kadar geçtiği belli değil. <a href="https://pubmed.ncbi.nlm.nih.gov/14751554/" target="_blank" rel="noopener">Chung ve ark., 2004</a></p></li>
  <li><b>Levha avı: göz gezdirme.</b><p>Süre azken göz gezdirmek ana fikirleri akılda tutmaya yardım edebiliyor, ayrıntılara faydası görülmedi. <a href="https://pubmed.ncbi.nlm.nih.gov/19751073/" target="_blank" rel="noopener">Duggan ve Payne, 2009</a></p></li>
  <li><b>Kavşak: yalnız ısınma.</b><p>Schulte tablosu olarak bilinir. Okumayı hızlandırdığını gösteren güvenilir bir çalışma bulamadık.</p></li></ol>
  <p class="not" style="margin-top:20px">Uzun vadede en sağlam yol, çok okumak ve kelime dağarcığını büyütmek. Işık değişimlerine duyarlıysan ya da epilepsin varsa yüksek hızları kullanma.</p>
  <div data-hg1-install style="margin-top:26px"></div><div data-hg1-hub style="margin-top:18px"></div><p class="foot">Her Gün 1 Proje · Gün 39</p></div>`;
  let dur=()=>{},bitti=0;const bsl=()=>{if(!bitti)dur=ornek($('.kah .ak'),'3',SLOGAN,170)};(document.fonts?document.fonts.load('700 30px Overpass').catch(()=>{}):Promise.resolve()).then(bsl);temiz=()=>{bitti=1;dur()};
  const g=$('.gz');g.scrollLeft=Math.max(0,c*104-60);
  $('#sur').onclick=()=>secim();$('#olc').onclick=olcum;$('#ay').onclick=ayarlar;$$('[data-yol]').forEach(b=>b.onclick=()=>secim(b.dataset.yol));const D={sil,ayna,av,kav};$$('[data-git]').forEach(b=>b.onclick=()=>D[b.dataset.git]())}
const bar=(ad)=>`<header class="ust"><button class="yuv" data-eve aria-label="Ana sayfaya dön">${IK.x}</button><b>${ad||''}</b></header>`;
/* ---- ayarlar ---- */
function ayarlar(){gir();const A=S.ayar;app.innerHTML=`<div class="w">${bar('Ayarlar')}<div class="ay">
  <label class="kut"><input type="checkbox" id="a1" ${A.gece?'checked':''}>Gece sürüşü (koyu görünüm)</label><label class="kut"><input type="checkbox" id="a2" ${A.ses?'checked':''}>Sesler</label></div>
  <p style="font-weight:800">Levhadaki yazı boyu</p><div class="hz"><button class="kb" id="k1" aria-label="Küçült">−</button><b id="bo" style="font-size:22px;min-width:3em;text-align:center">${A.boy}</b><button class="kb" id="k2" aria-label="Büyüt">+</button></div>
  <div class="lev" style="height:150px;margin-top:14px"><div class="ak" style="font-size:var(--fs)"></div></div>
  <p class="not" style="margin-top:26px">Her şey yalnız bu cihazda durur, hiçbir metin bir yere gönderilmez.</p><button class="lnk" id="sf">Bütün kaydımı sil</button></div>`;
  const g=()=>{yaz();tema();$('#bo').textContent=A.boy;const e=$('.ak');e._f=A.boy;bas(e,['ortadaki','sarıya','bak'])};g();
  $('#a1').onchange=e=>{A.gece=e.target.checked;g()};$('#a2').onchange=e=>{A.ses=e.target.checked;yaz();ton(520,660)};$('#k1').onclick=()=>{A.boy=sin(A.boy-4,20,56);g()};$('#k2').onclick=()=>{A.boy=sin(A.boy+4,20,56);g()};
  let k=0;$('#sf').onclick=e=>{if(!k++){e.target.textContent='Emin misin? Silmek için bir daha dokun';return}S=structuredClone(VAR);yaz();tema();eve()}}
/* ---- metin ve biçim seçimi ---- */
function secim(id){gir();const A=S.ayar,L=tumu();let kendi=!id&&S.sonKendi&&S.kendi,sec=id||(L.find(t=>!S.oku[t.id])||L[Math.random()*L.length|0]).id,dur=()=>{};
  app.innerHTML=`<div class="w">${bar('Sürüş')}<div class="seg" role="group" aria-label="Akış biçimi">${[['1','1 kelime'],['3','3 kelime'],['cumle','Cümle'],['satir','Düz sayfa']].map(m=>`<button data-m="${m[0]}">${m[1]}</button>`).join('')}</div>
  <div class="on"><div class="lev"><div class="ak"></div></div><p class="not ort" id="ac" style="margin-top:10px"></p></div>
  <div class="hz"><button class="kb" id="h1" aria-label="Yavaşlat">−</button><div class="tab" id="hh"></div><button class="kb" id="h2" aria-label="Hızlandır">+</button></div><p class="not ort">dakikada kelime</p>
  <label class="kut" style="justify-content:center"><input type="checkbox" id="art" ${A.artan?'checked':''}>Yol boyunca giderek hızlansın</label>
  <h2>Ne okuyacaksın?</h2><div class="seg iki2"><button data-k="0">Hazır metinler</button><button data-k="1">Kendi metnim</button></div><div id="me"></div>
  <div class="alt"><button class="dg" id="go">Başla</button></div></div>`;
  const AC={1:'Tek kelime akar, gözün sarı harfte kalır.',3:'Üç kelime birden gelir. Ortadakine bak, yanları göz ucuyla al.',cumle:'Cümle bütün olarak gelir. Sarı kelimeden başla.',satir:'Metin sayfada durur, sarı işaret sana yol gösterir.'};
  const goster=()=>{$$('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===A.mod));$('#ac').textContent=AC[A.mod];dur();const e=$('.on .ak');e._f=26;dur=ornek(e,A.mod==='satir'?'3':A.mod,'Vapur iskeleden ağır ağır ayrıldı. Martılar arkasından bir süre uçtu.',S.hiz);$('#hh').textContent=S.hiz};
  const liste=()=>{$$('[data-k]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===(kendi?1:0)));const m=$('#me');
    if(!kendi){m.innerHTML=`<div class="lst">${L.map(t=>`<button data-t="${t.id}" aria-pressed="${t.id===sec}"><span>${esc(t.ad)}<small>${t.tur}, ${kel(t.m).length} kelime</small></span><em>${S.oku[t.id]?'okundu':''}</em></button>`).join('')}</div>`;$$('[data-t]').forEach(b=>b.onclick=()=>{sec=b.dataset.t;$$('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x===b))});$('#go').disabled=false}
    else{const y=S.kendi&&S.kendi.yer;m.innerHTML=`<textarea id="ta" aria-label="Kendi metnin" placeholder="Metnini buraya yapıştır"></textarea><p class="not" id="sy" style="margin:6px 0 10px"></p><label class="dg iki" style="cursor:pointer">.txt dosyası seç<input type="file" id="fi" accept=".txt,.md,text/plain" hidden></label>${y?'<label class="kut"><input type="checkbox" id="dv" checked>Kaldığım yerden devam et</label>':''}`;
      const ta=$('#ta');ta.value=S.kendi?S.kendi.m:'';const g=()=>{const n=kel(ta.value).length;$('#sy').textContent=n?`${say(n)} kelime, bu hızla yaklaşık ${n<S.hiz?'1 dakikadan az':say(n/S.hiz)+' dakika'}`:'Makale, ders notu, kitap bölümü… Metnin cihazından çıkmaz.';$('#go').disabled=n<5};g();ta.oninput=g;
      $('#fi').onchange=async e=>{const f=e.target.files[0];if(!f)return;const b=await f.arrayBuffer();let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(x){t=new TextDecoder('windows-1254').decode(b)}ta.value=t.trim();g()}}};
  goster();liste();temiz=()=>dur();
  $$('[data-m]').forEach(b=>b.onclick=()=>{A.mod=b.dataset.m;yaz();goster()});$$('[data-k]').forEach(b=>b.onclick=()=>{kendi=b.dataset.k==='1';liste()});
  const h=d=>{S.hiz=sin(S.hiz+d,60,1000);yaz();goster();const t=$('#ta');t&&t.oninput()};$('#h1').onclick=()=>h(-20);$('#h2').onclick=()=>h(20);$('#art').onchange=e=>{A.artan=e.target.checked;yaz()};
  $('#go').onclick=()=>{S.sonKendi=!!kendi;if(kendi){const m=$('#ta').value.trim(),ayni=S.kendi&&S.kendi.m===m,d=$('#dv'),yer=ayni&&d&&d.checked?S.kendi.yer:0;S.kendi={m,yer};yaz();surus({id:'',ad:'Kendi metnin',m,s:null},yer)}else{yaz();surus(L.find(t=>t.id===sec),0)}}}
/* ---- sürüş ---- */
let kilit;const uyan=()=>{try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(k=>kilit=k).catch(()=>{})}catch(e){}},uyu=()=>{try{kilit&&kilit.release()}catch(e){}kilit=null};
function surus(T,bas0){gir();const mod=S.ayar.mod,sat=mod==='satir',P=parcala(T.m,sat?'3':mod),N=P.p.length,topA=P.p.reduce((a,p)=>a+agir(p.w),0)/P.n;let i=Math.max(0,P.p.findIndex(p=>p.i>=(bas0||0))),ilk=P.p[i].i,cal=false,kal=0,son=0,raf=0,gec=0,oku=0;
  app.innerHTML=`<div class="oy"><header class="ust"><button class="yuv" data-eve aria-label="Sürüşten çık">${IK.x}</button><div class="cz"><i></i></div><button class="lnk" id="bt" style="padding:0 6px">Bitir</button></header>
  ${sat?'<div class="say" tabindex="0"></div>':'<div class="sah"><div class="lev" id="lv"><div class="ak"></div></div><div class="bag" aria-live="off"></div></div>'}
  <div class="kum"><button class="kb" id="gr" aria-label="Cümle başına dön">${IK.geri}</button><button class="kb" id="h1" aria-label="Yavaşlat">−</button><button class="bk" id="oy" aria-label="Duraklat"></button><button class="kb" id="h2" aria-label="Hızlandır">+</button><div class="tab" id="hh"></div></div></div>`;
  const el=$('.ak'),bg=$('.bag'),sy=$('.say'),cz=$('.cz i');let sp;if(el)el._f=S.ayar.boy;
  if(sat){let c=-1;sy.innerHTML=P.p.map((p,k)=>{const y=p.c!==c&&c>=0?' ':'';c=p.c;return y+`<span data-i="${k}">${esc(p.w.join(' '))}</span>`}).join(' ');sp=$$('span',sy);sp.forEach(x=>x.onclick=()=>{i=+x.dataset.i;ciz();kal=sure()})}
  const hiz=()=>S.ayar.artan?S.hiz*(.85+.3*(P.p[i].i-ilk)/Math.max(1,P.n-ilk)):S.hiz,sure=()=>Math.max(50,agir(P.p[i].w)/topA*60000/hiz());
  const ciz=()=>{const p=P.p[i];if(sat){const o=$('mark',sy);if(o)o.replaceWith(...o.childNodes);const x=sp[i];x.innerHTML='<mark>'+x.innerHTML+'</mark>';const r=x.offsetTop-sy.offsetTop,h=sy.clientHeight;if(r<sy.scrollTop+20||r>sy.scrollTop+h*.72)sy.scrollTop=r-h*.2}else bas(el,p.w,mod==='1');cz.style.width=(p.i+p.w.length)/P.n*100+'%'};
  const bagl=()=>{if(!bg)return;if(cal){bg.innerHTML='';return}const p=P.p[i],c=P.p.filter(x=>x.c===p.c);bg.innerHTML=c.map(x=>x===p?`<mark>${esc(x.w.join(' '))}</mark>`:esc(x.w.join(' '))).join(' ')};
  const adim=t=>{if(!cal)return;const d=Math.min(t-son,250);son=t;gec+=d;kal-=d;while(kal<=0){oku+=P.p[i].w.length;if(i>=N-1){bitir(true);return}i++;kal+=sure();ciz()}raf=requestAnimationFrame(adim)};
  const oyna=v=>{if(v===cal)return;cal=v;$('#oy').innerHTML=v?IK.dur:IK.git;$('#oy').setAttribute('aria-label',v?'Duraklat':'Devam et');bagl();cancelAnimationFrame(raf);if(v){son=performance.now();raf=requestAnimationFrame(adim);uyan()}else uyu()};
  const geri=()=>{const c=P.p[i].c,b=P.p.findIndex(p=>p.c===c);i=i-b>1||!c?b:P.p.findIndex(p=>p.c===c-1);kal=sure();ciz();if(!cal)bagl()},hd=d=>{S.hiz=sin(S.hiz+d,60,1000);$('#hh').textContent=S.hiz;yaz()};
  const bitir=tam=>{oyna(false);const w=P.p[i].i+(tam?P.p[i].w.length:0);if(!T.id){S.kendi={m:T.m,yer:tam?0:w};yaz()}if(oku<5)return eve();const h=gec>0?oku/(gec/60000):S.hiz;cik();sorular(T,{tam,oku:Math.min(oku,P.n),hiz:h,okunan:kel(T.m).slice(ilk,w),mod})};
  $('#hh').textContent=S.hiz;$('#oy').innerHTML=IK.dur;$('#oy').onclick=()=>{if(say3)return;oyna(!cal)};const lv=$('#lv');if(lv)lv.onclick=()=>{if(!say3)oyna(!cal)};$('#gr').onclick=()=>{if(!say3)geri()};$('#h1').onclick=()=>hd(-20);$('#h2').onclick=()=>hd(20);$('#bt').onclick=()=>bitir(false);
  const tus=e=>{const k=e.key;if(e.target.closest('button')&&(k===' '||k==='Enter'))return;if(k===' '){e.preventDefault();if(!say3)oyna(!cal)}else if(k==='ArrowLeft'){if(!say3)geri()}else if(k==='ArrowUp'){e.preventDefault();hd(20)}else if(k==='ArrowDown'){e.preventDefault();hd(-20)}else if(k==='Escape')eve()},giz=()=>{if(document.hidden)oyna(false)},boy=()=>ciz();
  addEventListener('keydown',tus);document.addEventListener('visibilitychange',giz);addEventListener('resize',boy);
  let say3=3,z;const g=document.createElement('div');g.className='geri';if(lv)lv.append(g);ciz();kal=sure();const don=()=>{if(!say3){g.remove();oyna(true);return}g.textContent=say3;ton(440);z=setTimeout(()=>{say3--;don()},650)};don();
  temiz=()=>{cal=false;clearTimeout(z);cancelAnimationFrame(raf);uyu();removeEventListener('keydown',tus);document.removeEventListener('visibilitychange',giz);removeEventListener('resize',boy)}}
/* ---- sorular ---- */
function sor(q,sec,d,ust){return new Promise(ok=>{const s=kar(sec.map((x,i)=>[x,i]));app.innerHTML=`<div class="oy"><header class="ust"><button class="yuv" data-eve aria-label="Çık">${IK.x}</button><b style="justify-content:flex-end;font-size:16px">${ust||''}</b></header><div class="sor"><h2>${esc(q)}</h2><div class="sec">${s.map(x=>`<button data-c="${x[1]}">${esc(x[0])}</button>`).join('')}</div></div><div style="height:12vh"></div></div>`;
  let v=0,z;temiz=()=>clearTimeout(z);$$('.sec button').forEach(b=>b.onclick=()=>{if(v)return;v=1;const c=+b.dataset.c===d;$(`[data-c="${d}"]`).classList.add('dg1');if(!c)b.classList.add('yn');c?ton(560,740):ton(260);z=setTimeout(()=>ok(c),c?550:1300)})})}
const sade=x=>x.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,'').toLocaleLowerCase('tr');
function hatir(oku){const v=[...new Set(oku.map(sade))].filter(x=>x.length>=5&&!/['’]/.test(x)),hep=new Set(oku.map(sade)),dis=kar([...new Set(METIN.flatMap(t=>kel(t.m)).map(sade))].filter(x=>x.length>=5&&!/['’]/.test(x)&&![...hep].some(h=>h.slice(0,4)===x.slice(0,4))));return kar(v).slice(0,4).map((x,i)=>['Hangi kelime az önce geçti?',[x,dis[i*2],dis[i*2+1]],0])}
async function sorular(T,R){const olc=R.olcum,Q=T.s&&R.tam?T.s:hatir(R.okunan);let d=0;if(!Q.length)return eve();for(let i=0;i<Q.length;i++)if(await sor(Q[i][0],Q[i][1],Q[i][2],`${i+1} / ${Q.length}`))d++;
  temiz=null;const o=d/Q.length,once=sehir(),km=Math.round(R.oku*o/4);S.km+=km;S.top+=R.oku;if(T.id&&R.tam)S.oku[T.id]=Math.max(S.oku[T.id]||0,d);
  const w=Math.round(R.hiz);let bas,yazi='';
  if(olc){if(w>700||o<.6){bas='Bir daha deneyelim';yazi=w>700?'Bu hız metni okumak için fazla yüksek. Her zamanki gibi oku, acele etme.':'Sorular kaçtı. Ölçüm, anlayarak okuduğunda anlamlı.'}else{S.baz=w;S.hiz=sin(Math.round(w*1.1/10)*10,60,1000);bas='Normal hızın bu';yazi=`Sürüş hızını biraz üstüne, ${S.hiz} kelimeye ayarladım.`}}
  else{const e=S.hiz;if(o>=.75){S.hiz=sin(Math.round(Math.max(e,w)*1.06/10)*10,60,1000);if(S.hiz===e)S.hiz=sin(e+10,60,1000);bas=o===1?'Hepsi doğru':'İyi gidiyorsun';yazi=S.hiz>500?`Sıradaki hız ${S.hiz}. Bu hızlarda çoğu kişi ayrıntıları kaçırır, sorulara dikkat et.`:`Hızını ${S.hiz} yaptım.`}else if(o>=.5){bas='Yolun yarısı aklında';yazi='Aynı hızda bir metin daha iyi gelir.'}else{S.hiz=sin(Math.round(e*.88/10)*10,60,1000);bas='Biraz fazla gaza bastın';yazi=`Hızını ${S.hiz} yaptım. Yavaşlayıp anlamak daha çok yol aldırır.`}if(!T.s||!R.tam)yazi+=' Burada yalnız geçen kelimeleri hatırlamana baktım.'}
  yaz();const var2=YOL.slice(once+1,sehir()+1).pop();ton(520,660,780);sonuc({w,birim:'kelime/dk',bas,yazi,uc:[[`${d}/${Q.length}`,'doğru'],[`+${say(km)} km`,'yol'],...(S.baz&&!olc&&w!==S.baz?[[(w>=S.baz?'+':'−')+'%'+Math.abs(Math.round((w/S.baz-1)*100)),'normaline göre']]:[])],varis:var2,tekrar:olc?(bas==='Normal hızın bu'?()=>secim():olcum):()=>secim(),tad:olc?(bas==='Normal hızın bu'?'Sürüşe başla':'Yeniden ölç'):'Yeni sürüş',metin:T.id?T:null,pay:`Dakikada ${w} kelime okudum, ${Q.length} sorudan ${d} doğru yaptım.`})}
function sonuc(R){if(!ev)gir();app.innerHTML=`<div class="w">${bar('')}<div class="son"><div class="tab"><span>${R.w}<small>${R.birim}</small></span></div><h2>${R.bas}</h2><p class="not" style="max-width:26em;margin:0 auto">${R.yazi}</p><div class="uc">${R.uc.map(u=>`<div><b>${u[0]}</b><span>${u[1]}</span></div>`).join('')}</div>
  ${R.varis?`<div class="lev" style="padding:36px 20px 28px;margin-top:22px"><b style="font-weight:900;font-size:27px;line-height:1.15;display:block">${R.varis.sehir}</b>Yeni yazı açıldı: ${esc(R.varis.metin.ad)}</div>`:''}
  <div class="dgs">${R.varis?`<button class="dg" id="vr">${R.varis.sehir} yazısını oku</button>`:''}<button class="dg ${R.varis?'iki':''}" id="tk">${R.tad}</button><button class="dg iki" id="py">Paylaş</button></div>
  ${R.metin?'<button class="lnk" id="mt" style="margin-top:12px">Metni düz oku</button><div id="mm" class="say" hidden style="text-align:left;margin-top:8px"></div>':''}</div><div data-hg1-hub style="margin-top:26px"></div></div>`;scrollTo(0,0);
  $('#tk').onclick=R.tekrar;if(R.varis)$('#vr').onclick=()=>secim(R.varis.metin.id);if(R.metin)$('#mt').onclick=e=>{const m=$('#mm');m.hidden=!m.hidden;m.textContent=R.metin.m;e.target.textContent=m.hidden?'Metni düz oku':'Metni kapat'};
  $('#py').onclick=()=>{const b=kartCiz(R),t={heading:'Sonucunu paylaş',title:'Tam Gaz',text:R.pay+' Sen kaç kelime okuyorsun?',url:'https://tassamet47.github.io/tam-gaz/'};b.toBlob(x=>{const f=new File([x],'tam-gaz.png',{type:'image/png'});if(window.HG1X&&HG1X.share)HG1X.share({...t,file:f});else if(navigator.share)navigator.share({text:t.text,url:t.url}).catch(()=>{})},'image/png')}}
function kartCiz(R){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),y=(t,yy,f,k,r)=>{x.fillStyle=r||'#fff';x.font=`${k||800} ${f}px Overpass, sans-serif`;x.textAlign='center';while(x.measureText(t).width>880)x.font=`${k||800} ${f-=2}px Overpass, sans-serif`;x.fillText(t,540,yy)};
  x.fillStyle='#CFDAD6';x.fillRect(0,0,1080,1920);x.fillStyle='#3B4246';x.beginPath();x.moveTo(470,1240);x.lineTo(610,1240);x.lineTo(1180,1920);x.lineTo(-100,1920);x.fill();x.fillStyle='#E9ECE6';[[1290,34,8],[1370,60,13],[1500,100,22],[1700,160,36]].forEach(([a,h,g])=>{x.beginPath();x.moveTo(540-g/2,a);x.lineTo(540+g/2,a);x.lineTo(540+g*.75,a+h);x.lineTo(540-g*.75,a+h);x.fill()});
  x.fillStyle='#8B9592';x.fillRect(190,1000,26,560);x.fillRect(864,1000,26,560);x.fillStyle='#0A6348';x.beginPath();x.roundRect(60,300,960,860,48);x.fill();x.lineWidth=9;x.strokeStyle='#fff';x.beginPath();x.roundRect(78,318,924,824,36);x.stroke();
  y('Tam Gaz',430,64,900,'#FFCB3D');x.beginPath();x.arc(540,690,205,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=40;x.strokeStyle='#CF2F2A';x.beginPath();x.arc(540,690,184,0,7);x.stroke();y(String(R.w),735,String(R.w).length>4?96:130,900,'#16191A');y(R.birim,985,48,700);y(R.uc.map(u=>u[0]+' '+u[1]).slice(0,2).join('   '),1075,46,800,'#FFCB3D');y('tassamet47.github.io/tam-gaz',215,46,800,'#1B2320');return c}
/* ---- hız ölçümü ---- */
function olcum(){gir();const L=METIN.filter(t=>!S.oku[t.id]),T=(L.length?L:METIN)[Math.random()*(L.length||METIN.length)|0];
  app.innerHTML=`<div class="oy"><header class="ust"><button class="yuv" data-eve aria-label="Çık">${IK.x}</button><b>Hız ölçümü</b></header><div class="sor"><h2>Her zamanki gibi oku.</h2><p class="not" style="margin-bottom:22px;font-size:17px">Başla deyince kısa bir metin açılır. Bitince düğmeye bas, sonra üç soru gelecek.</p><button class="dg" id="b">Başla</button></div></div>`;
  $('#b').onclick=()=>{const t=performance.now();$('.oy').innerHTML=`<header class="ust"><button class="yuv" data-eve aria-label="Çık">${IK.x}</button><b>${esc(T.ad)}</b></header><div class="say"></div><button class="dg" id="s">Okudum</button>`;$('.say').textContent=T.m;$('#s').onclick=()=>{const n=kel(T.m).length;sorular(T,{olcum:1,tam:1,oku:n,hiz:n/((performance.now()-t)/60000),okunan:[]})}}}
/* ---- durak ortak ---- */
const bekle=ms=>new Promise(r=>{const z=setTimeout(r,ms),o=temiz;temiz=()=>{clearTimeout(z);o&&o()}});
const kmEkle=n=>{const o=sehir();S.km+=n;yaz();return YOL.slice(o+1,sehir()+1).pop()};
const cizgi=(i,n)=>`<header class="ust"><button class="yuv" data-eve aria-label="Çık">${IK.x}</button><div class="cz"><i style="width:${i/n*100}%"></i></div></header>`;
/* Silinen yazı: doğru bildikçe silinme hızlanır */
async function sil(){gir();const Q=kar(CUMLE).slice(0,8);let v=sin((S.sil||Math.max(120,(S.baz||200)*.9)),80,900),d=0,en=0;
  for(let i=0;i<8;i++){cik();const c=Q[i][0];app.innerHTML=`<div class="oy">${cizgi(i,8)}<div class="sah"><p class="sil" aria-label="${esc(c)}">${c.split(' ').map(w=>'<span style="white-space:nowrap">'+[...w].map(h=>`<s style="text-decoration:none">${esc(h)}</s>`).join('')+'</span>').join('<s style="text-decoration:none"> </s>')}</p></div>${i?'':'<p class="not ort" style="padding-bottom:20px">Yazı baştan siliniyor. Önünde kal.</p>'}<div style="height:16vh"></div></div>`;
    await bekle(i?450:1300);const h=$$('.sil s'),top=kel(c).length*60000/v,bir=top/h.length;await new Promise(ok=>{const t0=performance.now();let r;const f=t=>{const g=(t-t0)/bir;h.forEach((x,k)=>x.style.opacity=sin(1-(g-k)/4,0,1));if(g>=h.length+4)ok();else r=requestAnimationFrame(f)};r=requestAnimationFrame(f);temiz=()=>cancelAnimationFrame(r)});
    if(await sor(Q[i][1],Q[i][2],Q[i][3],`${i+1} / 8`)){d++;en=Math.max(en,v);v*=1.08}else v*=.9}
  cik();S.sil=Math.round(sin(v,80,900));en=Math.round(en);const yeni=en>(S.rek.sil||0);if(yeni)S.rek.sil=en;const vr=kmEkle(d*2);
  sonuc({w:en,birim:'kelime/dk',bas:d>=7?'Yazı sana yetişemedi':d>=4?'Kıl payı yetiştin':'Yazı bu kez hızlıydı',yazi:`Doğru bildiğin en hızlı cümle bu hızdaydı. Bir dahaki sefere dakikada ${S.sil} kelimeyle başlayacaksın.`,uc:[[d+'/8','doğru'],[`+${d*2} km`,'yol']],varis:vr,tekrar:sil,tad:'Bir tur daha',pay:`Silinen yazıya dakikada ${en} kelimeyle yetiştim.`})}
/* Yan aynalar: açıklık ve görünme süresi başarıya göre değişir */
async function ayna(){gir();let a=S.ayna||35,d=0,en=0;const N=12;
  for(let i=0;i<N;i++){cik();app.innerHTML=`<div class="oy">${cizgi(i,N)}<div class="sah"><div class="ayn"><div class="n"></div></div><p class="not ort" style="padding-top:16px;min-height:4em">${i?'':'Gözün sarı noktada kalsın. Kelimeler çok kısa görünecek.'}</p></div></div>`;
    const k=$('.ayn'),W=k.clientWidth,ms=Math.max(110,240-a*1.2),[x,y]=kar(KISA).slice(0,2),sg=Math.random()<.5;await bekle(i?850:1900);
    const ek=(t,s)=>{const e=document.createElement('span');e.textContent=t;k.append(e);const m=(W/2-e.offsetWidth/2-14)*a/100;e.style.left=W/2+s*Math.max(m,e.offsetWidth/2+14)+'px';return e},e1=ek(x,-1),e2=ek(y,1);await bekle(ms);e1.remove();e2.remove();await bekle(250);
    const c=sg?y:x,ben=KISA.filter(z=>z!==c).sort((p,q)=>ort(q,c)-ort(p,c)).slice(0,5),dg=await sor(sg?'Sağdaki kelime neydi?':'Soldaki kelime neydi?',[c,...kar(ben).slice(0,3)],0,`${i+1} / ${N}`);
    if(dg){d++;en=Math.max(en,Math.round(a));a=Math.min(100,a+7)}else a=Math.max(20,a-10)}
  cik();S.ayna=Math.round(a);if(en>(S.rek.ayna||0))S.rek.ayna=en;const vr=kmEkle(d);
  sonuc({w:'%'+en,birim:'açıklık',bas:d>=10?'Aynalar tertemiz':d>=6?'Yanları da görüyorsun':'Ortaya bakmak zor iş',yazi:'Gözünü ortadan ayırmadan kelimeyi doğru okuduğun en geniş açıklık. Yüzde 100, ekranın kenarı demek.',uc:[[d+'/'+N,'doğru'],[`+${d} km`,'yol']],varis:vr,tekrar:ayna,tad:'Bir tur daha',pay:`Yan aynalarda yüzde ${en} açıklığa çıktım.`})}
const ort=(a,b)=>[...a].reduce((t,h,i)=>t+(b[i]===h?1:0),0);
/* Levha avı: cevabın geçtiği cümleyi bul */
async function av(){gir();const Q=kar(tumu()).slice(0,5).map(t=>({t,s:kar(t.s)[0]}));let d=0,sr=0;
  for(let i=0;i<5;i++){cik();const{t,s}=Q[i],c=cum(t.m),sn=sin(kel(t.m).length/(S.baz||200)*60*.6-i*1.5,8,40);app.innerHTML=`<div class="oy">${cizgi(i,5)}<h2 style="margin:4px 4px 12px;font-size:23px">${esc(s[0])}</h2><div class="av">${c.map(x=>`<span role="button" tabindex="0">${esc(x)}</span>`).join(' ')}</div><div class="cz" style="flex:none;margin-top:14px"><i id="kl" style="width:100%;background:var(--kir)"></i></div><p class="not ort" style="padding-top:8px">Cevabın geçtiği cümleye dokun</p></div>`;
    const h=$$('.av span'),dg=h.find((x,k)=>c[k].includes(s[3]))||h.find((x,k)=>k<c.length-1&&(c[k]+' '+c[k+1]).includes(s[3]));
    await new Promise(ok=>{const t0=performance.now();let r,b=0;const bit=v=>{b=1;cancelAnimationFrame(r);dg.classList.add('ok');dg.scrollIntoView({block:'nearest'});if(v){d++;sr+=(performance.now()-t0)/1000;ton(560,740)}else ton(260);const z=setTimeout(ok,v?750:1700);temiz=()=>clearTimeout(z)},f=n=>{const g=1-(n-t0)/1000/sn;$('#kl').style.width=sin(g,0,1)*100+'%';if(g<=0)bit(false);else r=requestAnimationFrame(f)};r=requestAnimationFrame(f);temiz=()=>cancelAnimationFrame(r);
      h.forEach(x=>{x.onclick=()=>{if(b)return;if(x===dg)bit(true);else x.classList.add('yn')};x.onkeydown=e=>{if(e.key==='Enter')x.onclick()}})})}
  cik();if(d>(S.rek.av||0))S.rek.av=d;const vr=kmEkle(d*3),o=d?(sr/d).toLocaleString('tr-TR',{maximumFractionDigits:1}):'0';
  sonuc({w:d+'/5',birim:'bulundu',bas:d===5?'Hepsini yakaladın':d>=3?'Gözün iyi geziyor':'Levhalar hızlı geçti',yazi:d?`Bir cevabı bulman ortalama ${o} saniye sürdü.`:'Önce soruyu iyi oku, sonra yalnız o kelimeyi ara.',uc:[[d+'/5','doğru'],[`+${d*3} km`,'yol']],varis:vr,tekrar:av,tad:'Bir tur daha',pay:`Levha avında 5 cevaptan ${d} tanesini buldum.`})}
/* Kavşak: Schulte tablosu */
function kav(){gir();const n=kar(Array.from({length:25},(_,i)=>i+1));let s=1,t0=0,r;app.innerHTML=`<div class="oy">${cizgi(0,25)}<div class="sah"><p class="ort" style="font-weight:800;font-size:22px;margin-bottom:12px" id="sr">Sıradaki: 1</p><div class="kare">${n.map(x=>`<button>${x}</button>`).join('')}</div><p class="not ort" style="padding-top:14px">Gözünü ortadaki karede tutmaya çalış. Süre 1'e basınca başlar.</p></div></div>`;
  $$('.kare button').forEach((b,i)=>b.onpointerdown=b.onclick=()=>{if(n[i]!==s)return;if(s===1)t0=performance.now();b.classList.add('ok');s++;$('.cz i').style.width=(s-1)*4+'%';if(s<26){$('#sr').textContent='Sıradaki: '+s;return}
    const sn=Math.round((performance.now()-t0)/100)/10,y=!S.rek.kav||sn<S.rek.kav;if(y)S.rek.kav=sn;ton(520,660);const v=kmEkle(5);sonuc({w:Math.round(sn),birim:'saniye',bas:y?'En iyi süren':'Kavşağı geçtin',yazi:y?'Şimdi ısındın, sıra okumada.':`En iyi süren ${S.rek.kav.toLocaleString('tr-TR')} saniye.`,uc:[[sn.toLocaleString('tr-TR'),'saniye'],['+5 km','yol']],varis:v,tekrar:kav,tad:'Bir tur daha',pay:`25 sayıyı ${sn.toLocaleString('tr-TR')} saniyede buldum.`})})}
/* ---- açılış ---- */
(()=>{const e=$('#hgi');let g=1;try{g=sessionStorage.getItem('tg-i');sessionStorage.setItem('tg-i','1')}catch(x){}if(g||matchMedia('(prefers-reduced-motion:reduce)').matches){e.remove();return}const b=()=>{e.classList.add('out');setTimeout(()=>e.remove(),420)};e.onclick=b;setTimeout(b,1700)})();
ana();window.G={ready:true,S,parcala,bas,get s(){return S}};
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
