/* Яндекс Метрика. На ссылках купленных уроков (с ключом после #) не включается, чтобы ключ не попал в статистику */
(function(){const ID=115679420;if(location.hash.length>18)return;
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
ym(ID,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});
const goal=g=>ym(ID,'reachGoal',g);
document.addEventListener('click',e=>{const x=e.target.closest('a,button');if(!x||x.disabled)return;const h=x.getAttribute('href')||'';
if(x.dataset.g||x.closest('.marathon .row,.getapp')){goal(x.dataset.g||(x.matches('.app,.getapp')?'install':'subscribe'))}else if(x.matches('.purchase,.bb,.bundle-link')||x.id==='abuy')goal('buy');else if(/im\/channels\/-244422556|max\.ru\/channel_nihaovibe|t\.me\/nihaovibe_ru/.test(h))goal('subscribe');else if(/max\.ru|instagram\.com/.test(h)&&!x.closest('.nets')||x.id==='omax'||x.id==='oig')goal('contact');else if(/^(taxi|hotel)\.html/.test(h))goal('free_lesson')},true)})();
