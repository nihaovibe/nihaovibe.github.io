/* Пропись: иероглиф пишется сам, потом его пишет ученик */
const GUIDE='<svg class="guide" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/><rect x=".5" y=".5" width="99" height="99" rx="1"/></svg>';
function makePad(el,data,say){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let w,z,total=0,run=0;
  el.innerHTML=GUIDE+'<div class="hw"></div>';const box=el.querySelector('.hw');
  const make=ch=>{run++;z=ch;box.innerHTML='';el.classList.remove('on');const s=Math.round(el.clientWidth)||300;total=data[ch].strokes.length;
    w=HanziWriter.create(box,ch,{width:s,height:s,padding:s*.07,charDataLoader:c=>data[c],strokeColor:'#1d1413',outlineColor:'#e4dcd3',highlightColor:'#ffd400',drawingColor:'#c81f27',drawingWidth:s*.05,strokeAnimationSpeed:1.3,delayBetweenStrokes:130,showCharacter:false});
    const v=box.querySelector('svg');v.setAttribute('viewBox',`0 0 ${s} ${s}`);v.setAttribute('role','img');v.setAttribute('aria-label','Иероглиф '+ch)};
  const show=done=>{make(z);const me=run;if(calm){w.showCharacter();done?.();return}w.animateCharacter({onComplete:()=>{if(me===run)done?.()}})};
  const write=win=>{make(z);el.classList.add('on');say(`Ведите пальцем или мышкой. Черт: ${total}`);
    w.quiz({leniency:1.25,showHintAfterMisses:2,onMistake:d=>say(d.mistakesOnStroke>1?'Обведите подсвеченную черту.':'Не та черта. Попробуйте ещё раз.'),
      onCorrectStroke:d=>{if(d.strokesRemaining)say(`Верно! Осталось черт: ${d.strokesRemaining}`)},onComplete:()=>{el.classList.remove('on');win?.()}})};
  return{set:c=>{z=c},show,write}
}
let snd=null;
function sayZh(text,src){snd?.pause();window.speechSynthesis?.cancel();if(src){snd=new Audio(src);snd.play().catch(()=>{});return}
  if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>/^(zh|cmn)[-_]?CN/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}
/* мультики */
document.querySelectorAll('.pv').forEach(b=>b.onclick=()=>{document.querySelectorAll('video').forEach(v=>v.pause());const n=b.dataset.v,v=document.createElement('video');v.className='pvv';v.controls=v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-label',b.getAttribute('aria-label'));v.src=n+'.mp4';v.onplay=()=>document.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()});b.closest('.film')?.classList.add('pl');b.replaceWith(v);v.focus();v.play().catch(()=>{})});
