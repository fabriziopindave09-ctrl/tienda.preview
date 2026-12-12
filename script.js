/*! © 2026 Fabrizio Pindave (@rebelkidfbrii). Todos los derechos reservados. */
/* Preview de tienda virtual · estado, tienda, carrito y pedido. JS puro, sin build. */
(function(){
'use strict';
const WA='5492914499050',PUB=document.documentElement.classList.contains('pub');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RATE=1500;
const fmt=n=>window.LANG==='en'?'US$'+Math.round(n/RATE):'$'+n.toLocaleString('es-AR');
const cl=(v,mx,d)=>Number.isInteger(v)&&v>=0&&v<=mx?v:d;
const BASE={c:0,t:0,b:0,l:0,y:0,a:5,q:3,g:1,f:1},BX={bg:'#f5f5f2',card:'#ffffff',tx:'#111111',st:'#111111'};
const DEF=()=>({p:0,c:PRESETS[0].c,t:PRESETS[0].t,b:PRESETS[0].b,y:PRESETS[0].y||0,a:PRESETS[0].a||0,l:0,q:0,g:0,f:0,fi:0,gr:0,lg:0,x:{},pbc:'',m:'dark',n:'',...BASE,x:{...BX}});
let S=DEF(),cart=[],cat='todas',cur=null,userItems=[];

// ---- estado (localStorage + link compartible ?tienda=1&p=..)
const K=['p','c','t','b','l','y','a','q','g','f','fi','gr','lg'];
const xs=()=>{const s=['bg','card','tx','st'].map(k=>(S.x[k]||'').replace('#','')).join('.');return s==='...'?'':s};
function load(){
  const u=new URLSearchParams(location.search);
  if(u.has('tienda')){K.forEach(k=>{if(u.has(k))S[k]=+u.get(k)});if(u.has('x')){const p=u.get('x').split('.'),n=['bg','card','tx','st'];S.x={};n.forEach((k,i)=>{if(/^[0-9a-f]{6}$/i.test(p[i]||''))S.x[k]='#'+p[i]})}if(u.has('m'))S.m=u.get('m');if(u.has('n'))S.n=u.get('n').slice(0,22)}
  else try{Object.assign(S,JSON.parse(localStorage.getItem('tp-state-v7')||'{}'))}catch(e){}
  S.p=cl(S.p,PRESETS.length-1,0);S.c=cl(S.c,THEMES.length-1,0);S.t=cl(S.t,FONTS.length-1,0);S.b=cl(S.b,BGS.length-1,0);S.l=cl(S.l,5,0);S.fi=cl(S.fi,FILTS.length-1,0);S.gr=cl(S.gr,2,0);S.lg=cl(S.lg,LOGOS.length-1,0);S.y=cl(S.y,STYS.length-1,0);S.a=cl(S.a,ANIMS.length-1,0);S.q=cl(S.q,BOXES.length-1,0);S.g=cl(S.g,6,0);S.f=cl(S.f,PBGS.length-1,0);if(!S.x||typeof S.x!=='object')S.x={};
  if(S.m!=='light')S.m='dark';
}
const save=()=>{if(!PUB)try{localStorage.setItem('tp-state-v7',JSON.stringify(S))}catch(e){}};
const lum=h=>{const[r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};

// ---- prendas en SVG
const P={tee:'M30 14 10 28l10 12 8-5v51h44V35l8 5 10-12L70 14Q50 28 30 14Z',
 hoodie:'M32 18 8 46l10 10 10-8v40h44V48l10 8 10-10L68 18Q50 30 32 18Z',
 jacket:'M32 16 8 46l10 10 10-8v40h44V48l10 8 10-10L68 16 50 24Z',
 cap:'M16 64Q16 30 50 30t34 34Z',pants:'M30 10h40l5 82H55L50 42l-5 50H25Z',
 dress:'M40 8l6 14h8l6-14 8 22-9 16 16 46H26l16-46-9-16Z'};
function garment(type,col,big){
  const lg=(S.n||PRESETS[S.p].brand).replace(/[^A-Za-z0-9ÁÉÍÓÚÑ ]/g,'').trim().slice(0,3).toUpperCase();
  const dk=lum(col)>.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.18)';
  let x=`<path d="${P[type]}" fill="${col}"/>`;
  if(type==='hoodie')x+=`<path d="M36 16Q50 2 64 16Q50 32 36 16Z" fill="${dk}"/><rect x="38" y="68" width="24" height="14" rx="4" fill="${dk}"/>`;
  if(type==='jacket')x+=`<path d="M50 24v68" stroke="${dk}" stroke-width="2"/>`;
  if(type==='cap')x+=`<path d="M58 62Q92 58 96 70Q76 72 54 68Z" fill="${dk}"/>`;
  if(type==='tee')x+=`<path d="M38 18Q50 30 62 18" stroke="${dk}" stroke-width="3" fill="none"/>`;
  if(type==='tee'||type==='hoodie'||type==='jacket')x+=`<text x="50" y="${type==='tee'?50:57}" text-anchor="middle" font-size="8" font-weight="700" font-family="Space Mono,monospace" letter-spacing="1" fill="${lum(col)>.5?'#111':'#fff'}" opacity=".8">${lg}</text>`;
  if(type!=='cap')x+=`<path d="M30 30v6M70 30v6" stroke="${dk}" stroke-dasharray="2 2" fill="none"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true" class="${big?'gb':''}">${x}</svg>`;
}
const pic=(i,big)=>(i.url||i.img)?`<img src="${i.url||'img/'+i.img+'.webp'}" alt="${i.n}" referrerpolicy="no-referrer" data-id="${i.id}" data-big="${big?1:''}" draggable="false" loading="lazy">`:garment(i.type,i.col,big);
document.addEventListener('error',e=>{const m=e.target;if(m.tagName==='IMG'&&m.dataset.id!==undefined){const i=items()[+m.dataset.id];m.outerHTML=garment(i.type,i.col,!!m.dataset.big)}},true);
const items=()=>[...PRESETS[S.p].items.map(a=>({n:a[0],cat:a[1],type:a[2],col:a[3],pr:a[4],tag:a[5],img:/^px:/.test(a[6]||'')?'':a[6],url:/^px:/.test(a[6]||'')?'https://images.pexels.com/photos/'+a[6].slice(3)+'/pexels-photo-'+a[6].slice(3)+'.jpeg?auto=compress&cs=tinysrgb&w=600':''})),...userItems].map((o,i)=>({...o,id:i}));

// ---- aplicar tema
function apply(){
  const r=document.documentElement,T=THEMES[S.c],F=FONTS[S.t];
  r.dataset.mode=S.m;
  r.style.setProperty('--st',T.hex);r.style.setProperty('--on',lum(T.hex)>.38?'#111':'#fff');
  r.style.setProperty('--hf',F.h);r.style.setProperty('--bf',F.b);r.style.setProperty('--hls',F.ls||'0');
  r.style.setProperty('--hs',F.i?'italic':'normal');
  r.dataset.sty=STYD[S.y][0];
  const st=$('#store');st.dataset.ta=S.a;st.dataset.box=S.q;st.dataset.pt=S.g;$('#screen').dataset.pb=S.f;colors();st.dataset.bg=BGS[S.b].k;st.dataset.lay=S.l;
  const p=PRESETS[S.p];
  $('#stName').textContent=S.n||p.brand;$('#stTag').textContent=p.tag;$('#stHero').textContent=p.hero;
  $('#inName').placeholder=p.brand;
  $$('#presets button').forEach((b,i)=>b.classList.toggle('on',i===S.p));
  $$('#colors button').forEach((b,i)=>b.classList.toggle('on',i===S.c));
  $$('#fonts button').forEach((b,i)=>b.classList.toggle('on',i===S.t));
  $$('#bgs button').forEach((b,i)=>b.classList.toggle('on',i===S.b));
  $$('#boxes button').forEach((b,i)=>b.classList.toggle('on',i===S.q));
  $$('#ptags button').forEach((b,i)=>b.classList.toggle('on',i===S.g));
  $$('#pbgs button').forEach((b,i)=>b.classList.toggle('on',i===S.f));
  $$('#stys button').forEach((b,i)=>b.classList.toggle('on',i===S.y));
  $$('#anims button').forEach((b,i)=>b.classList.toggle('on',i===S.a));
  $$('#lays button').forEach((b,i)=>b.classList.toggle('on',i===S.l));
  r.style.setProperty('--fi',FILTS[S.fi][1]||'brightness(1)');r.dataset.gr=S.gr;
  $$('#filts button').forEach((b,i)=>b.classList.toggle('on',i===S.fi));
  $$('#grains button').forEach((b,i)=>b.classList.toggle('on',i===S.gr));
  extras();if(S.lg)$('#stName').insertAdjacentHTML('afterbegin',logoSvg(S.lg));
  $$('#logos button').forEach((b,i)=>b.classList.toggle('on',i===S.lg));$('#lgDl').hidden=!S.lg;renderQR();save();
}
function colors(){
  const r=document.documentElement,x=S.x||{},set=(k,v)=>v?r.style.setProperty(k,v):r.style.removeProperty(k);
  set('--bg',x.bg);set('--card',x.card);set('--tx',x.tx);set('--bd',x.tx);
  set('--mut',x.tx&&'color-mix(in srgb,var(--tx) 62%,var(--bg))');set('--line',x.tx&&'color-mix(in srgb,var(--tx) 20%,transparent)');
  if(x.st){r.style.setProperty('--st',x.st);r.style.setProperty('--on',lum(x.st)>.38?'#111':'#fff')}
  set('--pbc',S.pbc);$('#screen').style.cssText=S.pbc?`--pbc:${S.pbc}`:'';
}
const syncCk=()=>{$$('[data-ck]').forEach(i=>{if(S.x[i.dataset.ck])i.value=S.x[i.dataset.ck]});if(S.pbc)$('#pbcIn').value=S.pbc};
function extras(){
  const p=PRESETS[S.p],nm=S.n||p.brand,k=BGS[S.b].k;
  $('#mq').innerHTML=Array(6).fill(`<span>${nm} ✦ ${p.tag} ✦ Envíos a todo el país ✦</span>`).join('');
  const pat=`<svg xmlns='http://www.w3.org/2000/svg' width='190' height='96'><text x='12' y='56' font-family='Arial Black,Impact,sans-serif' font-size='22' font-weight='900' fill='${THEMES[S.c].hex}' fill-opacity='.16' transform='rotate(-12 95 48)'>${nm.replace(/[<>&'"]/g,'')}</text></svg>`;
  st.style.setProperty('--pat',`url("data:image/svg+xml,${encodeURIComponent(pat)}")`);
  st.style.setProperty('--wav',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='26'><path d='M0 13Q30 1 60 13T120 13' fill='none' stroke='${THEMES[S.c].hex}' stroke-opacity='.3' stroke-width='2'/></svg>`)}")`);
  const wv=(el,t)=>{if(S.a===5){let n=0;el.innerHTML=t.split(' ').map(w=>`<span style="display:inline-block;white-space:nowrap">${[...w].map(c=>`<span class="ch" style="--k:${n++}">${c.replace('<','&lt;')}</span>`).join('')}</span>`).join(' ')}else el.textContent=t};
  wv($('#stName'),nm);wv($('#stHero'),p.hero);
  $('#imgGrp').hidden=k!=='img';
  const i=items()[p.hero_i||0];$('#hg').innerHTML=pic(i,1);
  FX.set(k,st,THEMES[S.c].hex);
}
let QD=null;
function renderQR(){
  if(typeof QR==='undefined')return;
  const base=($('#qrUrl').value||'').trim()||(location.protocol.startsWith('http')?location.origin+location.pathname:'https://fabriziopindave09-ctrl.github.io/tienda.preview/');
  const q=new URLSearchParams({tienda:1,...Object.fromEntries(K.map(k=>[k,S[k]])),m:S.m});if(S.n)q.set('n',S.n);if(xs())q.set('x',xs());
  const txt=base+'?'+q,qr=QR.make(txt);
  if(!qr){QD=null;$('#qrsvg').innerHTML='';$('#qrInfo').textContent='Dirección muy larga: acortala.';return}
  const W=qr.size+8;QD=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges"><rect width="${W}" height="${W}" fill="#fff"/><path d="${qr.path(4)}" fill="#111"/></svg>`;
  $('#qrsvg').innerHTML=QD;$('#qrInfo').textContent=txt.length+' caracteres en el QR';
}
const dl=(h,n)=>{const a=document.createElement('a');a.href=h;a.download=n;a.click()};
function renderCats(){
  const cs=['todas',...new Set(items().map(i=>i.cat))];
  if(!cs.includes(cat))cat='todas';
  $('#cats').innerHTML=cs.map(c=>`<button class="${c===cat?'on':''}" data-cat="${c}">${c[0].toUpperCase()+c.slice(1)}</button>`).join('');
}
function renderGrid(){
  $('#grid').innerHTML=items().filter(i=>cat==='todas'||i.cat===cat).map((i,k)=>`<article class="card" style="--i:${k}" data-id="${i.id}" tabindex="0" role="button" aria-label="${i.n}"><div class="ph">${pic(i)}${i.tag?`<span class="bd">${i.tag}</span>`:''}</div><div class="ci"><h4>${i.n}</h4><b>${fmt(i.pr)}</b></div></article>`).join('');
}
function renderAll(){renderCats();renderGrid();apply()}

// ---- hojas (detalle y carrito)
const open=id=>{const s=$(id);s.hidden=false;requestAnimationFrame(()=>s.classList.add('in'))};
const close=id=>{const s=$(id);s.classList.remove('in');setTimeout(()=>s.hidden=true,220)};
function showDetail(id){
  const i=items()[id],zs=SZ[i.cat]||SIZES;cur={id,size:zs.length===1?zs[0]:null};
  $('#detail').innerHTML=`<button class="x" data-close="#detail" aria-label="Cerrar"><i class="fas fa-xmark"></i></button><div class="dph" title="Tocá para hacer zoom">${pic(i,1)}</div><div class="db"><h3>${i.n}</h3><b class="pp">${fmt(i.pr)}</b><p class="mut">${DESC[i.cat]||''}</p><span class="lb">${zs.length===1?'Medida':(i.cat==='calzado'?'Número':'Talle')}</span><div class="sz">${zs.map(s=>`<button data-sz="${s}" class="${s===cur.size?'on':''}">${s}</button>`).join('')}</div><button class="btn pri full" id="addBtn">Agregar al carrito</button></div>`;
  open('#detail');
}
const total=()=>cart.reduce((a,c)=>a+c.pr*c.q,0);
function renderCart(){
  const n=cart.reduce((a,c)=>a+c.q,0),b=$('#cartN');b.hidden=!n;b.textContent=n;
  const L=cart.length?cart.map((c,k)=>`<div class="li"><div class="lt">${pic(c)}</div><div><h4>${c.n}</h4><small>${c.size==='Único'?'Medida única':'Talle '+c.size} · ${fmt(c.pr)}</small></div><div class="qt"><button data-q="${k}" data-d="-1">−</button><span>${c.q}</span><button data-q="${k}" data-d="1">+</button></div></div>`).join(''):'<p class="empty"><i class="fas fa-bag-shopping"></i>Tu carrito está vacío</p>';
  $('#cart').innerHTML=`<button class="x" data-close="#cart" aria-label="Cerrar"><i class="fas fa-xmark"></i></button><h3 class="ct">Tu carrito</h3><div class="ll">${L}</div>${cart.length?`<div class="cf"><p><span>Total</span><b>${fmt(total())}</b></p><p class="mut"><span>Seña 50% para reservar</span><span>${fmt(Math.round(total()/2))}</span></p><button class="btn pri full" id="buyBtn"><i class="fab fa-whatsapp"></i> Pedir por WhatsApp</button></div>`:''}`;
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('in');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('in'),1800)}

// ---- panel
function build(){
  $('#presets').innerHTML=PRESETS.map((p,i)=>`<button data-p="${i}">${p.n}</button>`).join('');
  $('#colors').innerHTML=THEMES.map((t,i)=>`<button data-c="${i}" style="--sw:${t.hex}" aria-label="${t.n}" title="${t.n}"></button>`).join('');
  $('#fonts').innerHTML=FONTS.map((f,i)=>`<button data-t="${i}" style="font-family:${f.h}">${f.n}</button>`).join('');
  $('#bgs').innerHTML=BGS.map((b,i)=>`<button data-b="${i}">${b.n}</button>`).join('');
  $('#boxes').innerHTML=BOXES.map((n,i)=>`<button data-bx="${i}">${n}</button>`).join('');
  $('#ptags').innerHTML=PTAGS.map((n,i)=>`<button data-ptg="${i}">${n}</button>`).join('');
  $('#pbgs').innerHTML=PBGS.map((n,i)=>`<button data-pbg="${i}">${n}</button>`).join('');
  $('#pals').innerHTML=PALS.map((p,i)=>`<button data-pal="${i}" style="border-left:14px solid ${p.st};background:${p.bg};color:${p.tx}">${p.n}</button>`).join('');
  $('#txs').innerHTML=TXC.map(c=>`<button data-tx="${c}" style="--sw:${c}" aria-label="${c}"></button>`).join('');
  $('#stys').innerHTML=STYS.map((n,i)=>`<button data-y="${i}">${n}</button>`).join('');
  $('#anims').innerHTML=ANIMS.map((n,i)=>`<button data-a="${i}">${n}</button>`).join('');
  $('#filts').innerHTML=FILTS.map((f,i)=>`<button data-fi="${i}">${f[0]}</button>`).join('');
  $('#grains').innerHTML=GRAINS.map((n,i)=>`<button data-gr="${i}">${n}</button>`).join('');
  $('#logos').innerHTML=LOGOS.map((l,i)=>`<button data-lg="${i}" title="${l[0]}" aria-label="${l[0]}">${i?logoSvg(i):l[0]}</button>`).join('');
  $('#lays').innerHTML=LAYS.map((l,i)=>`<button data-l="${i}">${l}</button>`).join('');
}
document.addEventListener('click',e=>{
  const t=e.target.closest('button,.card');if(!t)return;const d=t.dataset;
  if(d.p!==undefined){S.p=+d.p;const p=PRESETS[S.p];S.c=p.c;S.t=p.t;S.b=p.b;S.y=p.y||0;S.a=p.a||0;S.q=p.q||0;S.g=p.g||0;S.f=p.f||0;S.x={};if(!S.p)Object.assign(S,BASE,{x:{...BX}});S.pbc='';S.n='';$('#inName').value='';cat='todas';cart=[];renderCart();renderAll()}
  else if(d.c!==undefined){S.c=+d.c;apply()}
  else if(d.t!==undefined){S.t=+d.t;apply()}
  else if(d.b!==undefined){S.b=+d.b;apply()}
  else if(d.l!==undefined&&t.closest('#lays')){S.l=+d.l;apply()}
  else if(d.lg!==undefined){S.lg=+d.lg;apply()}
  else if(t.id==='lgDl')dl('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(logoSvg(S.lg,getComputedStyle($('#store')).color)),'logo-'+LOGOS[S.lg][0].toLowerCase()+'.svg');
  else if(d.fi!==undefined){S.fi=+d.fi;apply()}
  else if(d.gr!==undefined){S.gr=+d.gr;apply()}
  else if(t.id==='langBtn'){window.LANG=window.LANG==='en'?'es':'en';try{localStorage.setItem('tp-lang',LANG)}catch(e){}renderCart();renderAll();if(!$('#detail').hidden)showDetail(cur.id);i18n()}
  else if(d.y!==undefined){S.y=+d.y;const[,m,c,f,x]=STYD[S.y];S.x={};S.pbc='';S.q=0;if(x){S.m=m;S.c=c;S.t=f;S.x={bg:x[0],card:x[1],tx:x[2],st:x[3]};syncCk()}apply()}
  else if(d.bx!==undefined){S.q=+d.bx;apply()}
  else if(d.ptg!==undefined){S.g=+d.ptg;apply()}
  else if(d.pbg!==undefined){S.f=+d.pbg;apply()}
  else if(d.pal!==undefined){const p=PALS[+d.pal];S.x={st:p.st,bg:p.bg,card:p.card,tx:p.tx};syncCk();apply()}
  else if(d.tx!==undefined){S.x.tx=d.tx;syncCk();apply()}
  else if(t.id==='rstC'){S.x=S.p?{}:{...BX};S.pbc='';apply()}
  else if(d.a!==undefined){S.a=+d.a;apply()}
  else if(d.cat){cat=d.cat;renderCats();renderGrid()}
  else if(t.classList.contains('card'))showDetail(+d.id);
  else if(d.sz){cur.size=d.sz;$$('.sz button').forEach(b=>b.classList.toggle('on',b===t))}
  else if(t.id==='addBtn'){
    if(!cur.size){const s=$('.sz');s.classList.add('shake');setTimeout(()=>s.classList.remove('shake'),400);toast('Elegí un talle');return}
    const i=items()[cur.id],f=cart.find(c=>c.id===cur.id&&c.size===cur.size);
    f?f.q++:cart.push({...i,size:cur.size,q:1});renderCart();{const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}close('#detail');toast('Agregado al carrito')}
  else if(d.close)close(d.close);
  else if(t.id==='cartBtn'){renderCart();open('#cart')}
  else if(d.q!==undefined){const c=cart[+d.q];c.q+=+d.d;if(c.q<1)cart.splice(+d.q,1);renderCart()}
  else if(t.id==='buyBtn'){
    const m='Hola! Quiero hacer este pedido en '+(S.n||PRESETS[S.p].brand)+':\n'+cart.map(c=>`• ${c.n} (${c.size==='Único'?'medida única':'talle '+c.size}) x${c.q} — ${fmt(c.pr*c.q)}`).join('\n')+`\nTotal: ${fmt(total())}`;
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener')}
  else if(t.id==='qrPng'&&QD){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=1000;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0,1000,1000);dl(c.toDataURL('image/png'),'qr-tienda.png')};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(QD)}
  else if(t.id==='qrSvgB'&&QD)dl('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(QD),'qr-tienda.svg');
  else if(t.id==='heroBtn')$('#cats').scrollIntoView({behavior:'smooth',block:'start'});
  else if(t.id==='modeBtn'){S.m=S.m==='dark'?'light':'dark';apply()}
  else if(t.id==='shareBtn'){
    const u=new URLSearchParams({tienda:1,...Object.fromEntries(K.map(k=>[k,S[k]])),m:S.m});if(S.n)u.set('n',S.n);if(xs())u.set('x',xs());
    const url=location.origin+location.pathname+'?'+u;
    (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>toast('Link copiado')).catch(()=>prompt('Copiá el link:',url))}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('card'))e.target.click();if(e.key==='Escape'){close('#detail');close('#cart')}});
$('#inName').addEventListener('input',e=>{S.n=e.target.value;apply()});
$('#qrUrl').addEventListener('input',renderQR);
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.ck;if(k){S.x[k]=e.target.value;apply()}else if(e.target.id==='pbcIn'){S.pbc=e.target.value;if(S.f<2||S.f===6||S.f===7)S.f=2;apply()}});
$('#pFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const s=Math.min(1,800/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*s),h=Math.round(im.naturalHeight*s),c=document.createElement('canvas');c.width=w;c.height=h;
    const x=c.getContext('2d');x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h),a=d.data,b=[];
    for(let i=0;i<w;i++)b.push(i*4,((h-1)*w+i)*4);for(let j=0;j<h;j++)b.push(j*w*4,(j*w+w-1)*4);
    const med=k=>{const v=b.map(i=>a[i+k]).sort((p,q)=>p-q);return v[v.length>>1]},R=med(0),G=med(1),B=med(2),seen=new Uint8Array(w*h),stk=[];
    const ok=i=>!seen[i]&&Math.max(Math.abs(a[i*4]-R),Math.abs(a[i*4+1]-G),Math.abs(a[i*4+2]-B))<=26;
    for(let i=0;i<w;i++)stk.push(i,(h-1)*w+i);for(let j=0;j<h;j++)stk.push(j*w,j*w+w-1);
    while(stk.length){const i=stk.pop();if(!ok(i))continue;seen[i]=1;a[i*4+3]=0;const X=i%w,Y=(i/w)|0;if(X>0)stk.push(i-1);if(X<w-1)stk.push(i+1);if(Y>0)stk.push(i-w);if(Y<h-1)stk.push(i+w)}
    x.putImageData(d,0,0);userItems.push({n:'Tu prenda',cat:'tu prenda',type:'tee',col:'#888',pr:39000,tag:'Tu foto',url:c.toDataURL('image/webp',.85)});
    cat='tu prenda';renderAll();toast('Tu prenda se agregó');URL.revokeObjectURL(u);e.target.value=''};im.src=u});
document.addEventListener('click',e=>{const d=e.target.closest('.dph');if(d)d.classList.toggle('zm')});
document.addEventListener('pointermove',e=>{const d=e.target.closest&&e.target.closest('.dph');if(d){const r=d.getBoundingClientRect();d.style.setProperty('--zx',((e.clientX-r.left)/r.width*100)+'%');d.style.setProperty('--zy',((e.clientY-r.top)/r.height*100)+'%')}});
$('#bgVeil').addEventListener('input',e=>st.style.setProperty('--veil',e.target.value/100));
$('#bgFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const w=im.naturalWidth,h=im.naturalHeight,s=Math.min(1,1400/Math.max(w,h)),c=document.createElement('canvas');c.width=w*s;c.height=h*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    st.style.setProperty('--bgimg',`url(${c.toDataURL('image/jpeg',.8)})`);const ok=w>=800&&h>=1200,i=$('#bgInfo');i.textContent=`Tu imagen: ${w} × ${h} px — `+(ok?'buena calidad ✓':'es chica, se puede ver borrosa');i.className='hint '+(ok?'ok':'ko');URL.revokeObjectURL(u)};im.src=u});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(n=>io.observe(n));

// ---- fondo "Foco": halo que sigue al cursor (variables --mx/--my)
const st=$('#store');
st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();st.style.setProperty('--mx',(e.clientX-r.left)+'px');st.style.setProperty('--my',(e.clientY-r.top)+'px')});

// ---- pedido: Web3Forms sin recargar
const f=$('#reqForm'),btn=$('#reqBtn'),msg=$('#reqMsg'),wa=$('#waBtn');
wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hola! Quiero mi tienda virtual.');
f.addEventListener('submit',async e=>{
  e.preventDefault();if(f.botcheck.checked)return;
  const l=btn.querySelector('span');btn.disabled=true;l.textContent='Enviando…';msg.className='rmsg';msg.textContent='';
  try{
    const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
    const d=await r.json();if(!d.success)throw 0;f.reset();msg.className='rmsg ok';msg.textContent='¡Listo! Te escribo pronto.';
  }catch(_){msg.className='rmsg ko';msg.textContent='No se pudo enviar. Probá por WhatsApp.'}
  btn.disabled=false;l.textContent='Enviar pedido';
});

window.LANG=new URLSearchParams(location.search).get('lang');if(!LANG)try{LANG=localStorage.getItem('tp-lang')}catch(e){}
load();build();$('#inName').value=S.n;syncCk();renderCart();renderAll();
})();
document.addEventListener('click',e=>{const b=e.target.closest('[data-priv]');if(b){const d=document.getElementById('priv');+b.dataset.priv?d.showModal():d.close()}});
// estadísticas sin cookies (GoatCounter); solo la ruta, sin marca ni diseño
if(location.protocol==='https:'&&navigator.doNotTrack!=='1')new Image().src='https://rebelkidfbrii.goatcounter.com/count?'+new URLSearchParams({p:location.pathname+(/[?&]tienda(=|&|$)/.test(location.search)?'?tienda':''),t:document.title,rnd:Date.now()});
// cupón sobre el plan elegido
(function(){
const C={KIEROMITIENDA:.05},PL={'Básica':42000,'Completa':80000},$=id=>document.getElementById(id);
const form=$('reqForm'),inp=$('cup'),wa=$('waBtn'),base=wa.href;
function upd(){
  const en=window.LANG==='en',code=inp.value.trim().toUpperCase(),off=C[code]||0,plan=form.plan.value,ars=Math.round(PL[plan]*(1-off));
  const price=en?'US$'+Math.round(ars/1500):'$'+ars.toLocaleString('es-AR');
  $('cupP').value=plan+': $'+ars.toLocaleString('es-AR')+' ARS/mes'+(off?' (cupón '+code+')':'');
  $('cupM').className='full rmsg'+(code?(off?' ok':' ko'):'');
  $('cupM').textContent=!code?'':off?(en?'5% extra off applied: ':'5% extra aplicado: ')+price+(en?' / month':' / mes'):(en?'That coupon is not valid.':'Ese cupón no es válido.');
  wa.href=off?base+encodeURIComponent(' Plan '+plan+', cupón '+code+'.'):base;
}
form.addEventListener('input',upd);form.addEventListener('change',upd);form.addEventListener('reset',()=>setTimeout(upd));
document.getElementById('langBtn').addEventListener('click',()=>setTimeout(upd));
form.addEventListener('submit',upd,true);upd();
})();
