'use strict';
// Isolated H5 host for unchanged native C4 runtime, not the official WX host.
(()=>{
 const canvas=document.getElementById('game'),safe=document.getElementById('safe');
 const cb=Object.create(null),prefix='xy-ios-test-001:travel-c4:';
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
  createCanvas:()=>canvas,createImage:()=>new Image(),createInnerAudioContext,
  getStorageSync(k){const raw=localStorage.getItem(prefix+k);return raw===null?undefined:JSON.parse(raw)},setStorageSync(k,v){localStorage.setItem(prefix+k,JSON.stringify(v))},
  getLaunchOptionsSync:()=>({}),onTouchStart:f=>cb.start=f,onTouchMove:f=>cb.move=f,onTouchEnd:f=>cb.end=f,onTouchCancel:f=>cb.cancel=f,onWindowResize:f=>cb.resize=f,onHide:f=>cb.hide=f,onShow:f=>cb.show=f,
  showShareMenu:()=>{},onShareAppMessage:()=>{},shareAppMessage:()=>{},vibrateShort:()=>{}
 });
})();
