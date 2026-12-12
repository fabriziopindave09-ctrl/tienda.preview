/*! © 2026 Fabrizio Pindave (@rebelkidfbrii). Todos los derechos reservados. */
/* Fondos animados de la tienda (misma idea que fx.js del menú): Hilos = canvas, Trazos = SVG con stroke-dashoffset.
   Se pausan con la pestaña oculta y respetan prefers-reduced-motion. */
const FX=(function(){
  'use strict';
  const rm=matchMedia('(prefers-reduced-motion:reduce)');let host,cv,raf=0,col='#e11d48';
  const stop=()=>{cancelAnimationFrame(raf);raf=0;cv=null;const l=host&&host.querySelector('.fxl');if(l)l.innerHTML=''};
  function rain(){
    const l=host.querySelector('.fxl');cv=document.createElement('canvas');cv.className='cvfx';l.appendChild(cv);const x=cv.getContext('2d');
    cv.width=host.clientWidth;cv.height=host.offsetHeight;
    const d=Array.from({length:44},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,l:14+Math.random()*26,v:1.4+Math.random()*2.2}));
    const f=()=>{if(!cv)return;if(cv.height!==host.offsetHeight)cv.height=host.offsetHeight;
      if(!document.hidden){x.clearRect(0,0,cv.width,cv.height);x.strokeStyle=col;x.globalAlpha=.42;x.lineWidth=1.4;x.lineCap='round';
        for(const o of d){x.beginPath();x.moveTo(o.x,o.y);x.lineTo(o.x-o.l*.25,o.y+o.l);x.stroke();
          if(!rm.matches){o.y+=o.v;o.x-=o.v*.25;if(o.y>cv.height){o.y=-o.l;o.x=Math.random()*cv.width*1.2}}}}
      raf=requestAnimationFrame(f)};f();
  }
  function draw(){
    const P=['M-10 120Q40 60 90 120T190 120T290 120T410 120','M40 330c40-50 90-50 100 0s-50 70-90 30','M250 420l110 0M250 440l90 0M250 460l70 0','M300 560l-70 90M230 560l70 90','M60 700Q120 640 180 700T300 700','M320 240a40 40 0 1 0 1 0','M40 520l30-40 30 40-30 40z'];
    host.querySelector('.fxl').innerHTML='<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" fill="none" stroke="'+col+'" stroke-width="2" stroke-linecap="round" opacity=".5">'+P.map((p,i)=>`<path d="${p}" pathLength="1" class="tr" style="animation-delay:${i*.7}s"/>`).join('')+'</svg>';
  }
  return{set(k,store,hex){host=store;col=hex;stop();if(k==='rain')rain();else if(k==='draw')draw()}};
})();
