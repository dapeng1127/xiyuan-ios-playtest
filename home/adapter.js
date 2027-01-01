'use strict';
// Isolated H5 host for unchanged native Home C2 runtime, not the official WX host.
(()=>{
 const canvas=document.getElementById('game'),safe=document.getElementById('safe');
 const cb=Object.create(null),prefix='xy-h5-home-c2:';
 // H5-only artwork gate. Never enter playable state using temporary colored blocks.
 const artwork={"assets/bag.png":[111,155],"assets/bear.png":[102,152],"assets/blocks.png":[162,123],"assets/book1.png":[95,162],"assets/book2.png":[93,163],"assets/book3.png":[77,162],"assets/boots.png":[125,157],"assets/bunny.png":[83,153],"assets/car.png":[159,109],"assets/case.png":[146,96],"assets/chili.png":[91,153],"assets/cream.png":[125,109],"assets/cube.png":[157,163],"assets/doll.png":[86,148],"assets/eraser.png":[159,127],"assets/floss.png":[159,130],"assets/glass.png":[86,150],"assets/handbag.png":[131,151],"assets/handtowel.png":[156,109],"assets/hat.png":[143,117],"assets/jeans.png":[158,94],"assets/key.png":[159,127],"assets/mug.png":[144,146],"assets/oil.png":[102,151],"assets/pants.png":[158,94],"assets/pens.png":[72,156],"assets/pepper.png":[91,153],"assets/puzzle.png":[162,104],"assets/salt.png":[125,141],"assets/scarf.png":[156,109],"assets/shampoo.png":[77,155],"assets/shirt.png":[158,97],"assets/shortbook.png":[130,161],"assets/slip.png":[156,81],"assets/soap.png":[75,158],"assets/socks.png":[152,119],"assets/soy.png":[59,158],"assets/sports.png":[157,113],"assets/sugar.png":[125,141],"assets/sweater.png":[158,97],"assets/tape.png":[122,80],"assets/tea.png":[142,102],"assets/tee.png":[158,97],"assets/toothbrush.png":[72,156],"assets/toothpaste.png":[85,160],"assets/towel.png":[158,94],"assets/train.png":[160,157],"assets/truck.png":[165,116],"assets/umbrella.png":[59,159],"assets/vinegar.png":[59,158],"assets/wash.png":[85,160]};
 const readyImages=Object.create(null),artState=Object.create(null);
 const overlay=document.getElementById('art-overlay'),status=document.getElementById('art-status'),retry=document.getElementById('art-retry');
 let artworkReady=false,waitingStart=[],retryRound=0;
 function artProgress(){
  const keys=Object.keys(artwork),good=keys.filter(k=>!!readyImages[k]).length,failed=keys.filter(k=>artState[k]==='failed').length;
  if(status)status.textContent=failed?`图片加载失败（已加载 ${good}/${keys.length}），请重试`:`正在加载美术资源 ${good}/${keys.length}`;
  if(retry)retry.hidden=!failed;
  if(good===keys.length&&!artworkReady){artworkReady=true;if(overlay)overlay.hidden=true;const start=waitingStart;waitingStart=[];for(const f of start)f()}
 }
 function loadArt(path,attempt=1){
  artState[path]='loading';const image=new Image();let settled=false,timer;
  function finish(ok){
   if(settled)return;settled=true;clearTimeout(timer);image.onload=null;image.onerror=null;
   if(ok){readyImages[path]=image;artState[path]='ready';artProgress()}
   else if(attempt<3){setTimeout(()=>loadArt(path,attempt+1),700*attempt)}
   else{artState[path]='failed';artProgress()}
  }
  const valid=()=>image.naturalWidth===artwork[path][0]&&image.naturalHeight===artwork[path][1];
  image.onload=()=>{if(!valid()){finish(false);return}if(typeof image.decode==='function'){image.decode().then(()=>finish(valid()),()=>finish(false))}else finish(true)};image.onerror=()=>finish(false);
  timer=setTimeout(()=>finish(false),25000);
  image.src=path+'?rev=HOME-C2-H5&try='+retryRound+'-'+attempt;
  // Cached resources and synchronous test hosts may already have decoded the image.
  if(image.complete&&valid()&&typeof image.decode!=='function')finish(true);
 }
 function retryArtwork(){retryRound++;if(retry)retry.hidden=true;for(const k of Object.keys(artwork))if(artState[k]==='failed')loadArt(k);artProgress()}
 retry?.addEventListener?.('click',retryArtwork);
 window.__h5StartWhenArtworkReady=f=>{if(artworkReady)f();else waitingStart.push(f)};
 for(const k of Object.keys(artwork))loadArt(k);
 artProgress();
 const rect=()=>canvas.getBoundingClientRect();
 const info=()=>{const r=rect(),c=getComputedStyle(safe),n=v=>parseFloat(v)||0;return{windowWidth:r.width,windowHeight:r.height,pixelRatio:devicePixelRatio||1,safeArea:{left:n(c.paddingLeft),top:n(c.paddingTop),right:r.width-n(c.paddingRight),bottom:r.height-n(c.paddingBottom)}}};
 const emit=(name,e)=>cb[name]?.(e);
 const points=list=>{const r=rect();return Array.from(list,t=>({identifier:t.identifier,clientX:t.clientX-r.left,clientY:t.clientY-r.top}))};
 let lastTouch=-Infinity,mouse=null,hidden=document.hidden,resizeQueued=false,lastSize=JSON.stringify(info());
 function touch(name,e){lastTouch=performance.now();if(e.cancelable)e.preventDefault();if(hidden)return;emit(name,{touches:points(e.touches),changedTouches:points(e.changedTouches)})}
 for(const [type,name] of [['touchstart','start'],['touchmove','move'],['touchend','end'],['touchcancel','cancel']])canvas.addEventListener(type,e=>touch(name,e),{passive:false});
 const mp=e=>{const r=rect();return{identifier:-1,clientX:e.clientX-r.left,clientY:e.clientY-r.top}};
 canvas.addEventListener('mousedown',e=>{if(e.button!==0||hidden||performance.now()-lastTouch<800)return;e.preventDefault();mouse=mp(e);emit('start',{touches:[mouse],changedTouches:[mouse]})});
 window.addEventListener('mousemove',e=>{if(!mouse)return;mouse=mp(e);emit('move',{touches:[mouse],changedTouches:[mouse]})});
 window.addEventListener('mouseup',e=>{if(!mouse)return;const p=mp(e);mouse=null;emit('end',{touches:[],changedTouches:[p]})});
 const cancel=()=>{if(mouse){const p=mouse;mouse=null;emit('cancel',{touches:[],changedTouches:[p]})}};
 window.addEventListener('blur',cancel);
 function lifecycle(next){if(next===hidden)return;hidden=next;if(next){cancel();emit('hide')}else emit('show',{})}
 document.addEventListener('visibilitychange',()=>lifecycle(document.hidden));
 window.addEventListener('pagehide',()=>lifecycle(true));
 window.addEventListener('pageshow',()=>lifecycle(document.hidden));
 function resize(){if(resizeQueued)return;resizeQueued=true;requestAnimationFrame(()=>{resizeQueued=false;const now=JSON.stringify(info());if(now!==lastSize){lastSize=now;cancel();emit('resize')}})}
 window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
 if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 function createInnerAudioContext(){
  const a=new Audio();a.preload='auto';let dead=false,fail=()=>{};a.addEventListener('error',()=>{if(!dead)fail()});
  return{get src(){return a.getAttribute('src')||''},set src(v){if(!/^bgm\/[012]\.mp3$/.test(v))throw Error('Local audio only');a.src=v},set loop(v){a.loop=v},set volume(v){a.volume=v},onError(f){fail=f},
   play(){if(!dead){const p=a.play();if(p?.catch)p.catch(()=>{if(!dead)fail()})}},stop(){a.pause();try{a.currentTime=0}catch{}},destroy(){dead=true;a.pause();a.removeAttribute('src');a.load()}};
 }
 window.wx=Object.freeze({
  getWindowInfo:info,getSystemInfoSync:info,getMenuButtonBoundingClientRect:()=>null,
  createCanvas:()=>canvas,createImage:()=>new Image(),getReadyImage:path=>readyImages[path]||null,createInnerAudioContext,
  getStorageSync(k){const raw=localStorage.getItem(prefix+k);return raw===null?undefined:JSON.parse(raw)},setStorageSync(k,v){localStorage.setItem(prefix+k,JSON.stringify(v))},
  onTouchStart:f=>cb.start=f,onTouchMove:f=>cb.move=f,onTouchEnd:f=>cb.end=f,onTouchCancel:f=>cb.cancel=f,onWindowResize:f=>cb.resize=f,onHide:f=>cb.hide=f,onShow:f=>cb.show=f
 });
})();
