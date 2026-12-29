/* Общие правки для всех уроков: вкладки видны целиком, ссылка на главную, понятная помета вместо «ГОК» */
function nvFix(h,free){try{
const MAX='https://max.ru/u/f9LHodD0cOKh_YVxKxhwzaQQvgbsEiDfFaxS6BiCt-iEPRWsfUamuvrsyT4',IG='https://www.instagram.com/nihaovibe/';
const had=/"(сущ\.\/)?ГОК"/.test(h);
h=h.replace(/"сущ\.\/ГОК"/g,'"сущ. или гл. + объект"').replace(/"ГОК"/g,'"гл. + объект"');
if(had)h=h.replace(/(<section id="v-words"[^>]*>[\s\S]*?<p class="lead">[\s\S]*?<\/p>)/,(m)=>m+'<p class="lead"><b>гл. + объект</b> – слово из двух частей: действие и предмет. Например, 上车: 上 «подняться» и 车 «машина». Такое слово можно раздвинуть: 上了车 «сел в машину».</p>');
h=h.replace('top:y-70','top:y-document.querySelector("nav").offsetHeight-8').replace('if(y<60||','if(y<document.querySelector("nav").offsetHeight||');
h=h.replace(/<header>(?=<div class="wrap hd">)/,()=>'<header><div class="wrap nvtop"><a class="nvhome" href="./">← Все уроки</a>'+(free?'<span>Купить уроки: <a href="'+MAX+'" target="_blank" rel="noopener">MAX</a> <a href="'+IG+'" target="_blank" rel="noopener">Instagram</a></span>':'')+'</div>');
if(free)h=h.replace(/<span class="row"><a class="ch" href="https:\/\/boosty\.to\/nihaovibe"[^>]*>[^<]*<\/a><\/span>/,'');
const css=`<style>
@font-face{font-family:Unbounded;src:url(unbounded-cyrillic-wght-normal.woff2) format("woff2");font-weight:200 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+2116}
@font-face{font-family:Unbounded;src:url(unbounded-latin-wght-normal.woff2) format("woff2");font-weight:200 900;font-display:swap;unicode-range:U+0000-00FF,U+2013-2014,U+2018-201E,U+2026}
h1,h2{font-family:Unbounded,"Golos Text",sans-serif!important;letter-spacing:-.025em}h2{font-size:clamp(22px,3.6vw,32px)!important}
.nvtop{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 18px;padding-bottom:10px;font-size:15px}
.nvtop a{color:#fff;font-weight:700;min-height:40px;display:inline-flex;align-items:center;margin-inline-end:8px;text-underline-offset:4px}.nvtop .nvhome{color:var(--gold);font-size:17px;text-decoration:none}
nav button[aria-current=true]{box-shadow:none}
.wr .s{white-space:normal!important;line-height:1.25}
@media(max-width:680px){nav .wrap{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4px!important;padding:4px 8px 0!important;overflow:visible!important}
nav button{min-height:42px!important;padding:6px 2px!important;font-size:15px!important;border-radius:10px!important}nav button[aria-current=true]{background:var(--gold)!important;color:var(--ink)!important}nav{padding-bottom:6px}}
</style>`;
/* Открытый платный урок: та же бежевая шапка и стиль, что у бесплатных (lesson-free.css) */
if(!free){try{const a=h.indexOf('<header>'),z=h.indexOf('</header>'),H=h.slice(a,z),t=(H.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||[])[1],p=(H.match(/<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/)||[])[1];
if(a>0&&z>a&&t&&p){const b=(p.match(/<b>([\s\S]*?)<\/b>/)||[])[1],sub=b&&/НПККЯ/.test(p)?b+' · НПККЯ, 3-е издание · HSK 2–3':p,i=H.indexOf('Наши мультики'),k=i<0?-1:Math.max(H.lastIndexOf('<p class="nets"',i),H.lastIndexOf('<div class="nets"',i),H.lastIndexOf('<span class="nets"',i)),tag=k<0?'':H.slice(k).match(/^<(\w+)/)[1],nets=k<0?'':H.slice(k,H.indexOf('</'+tag+'>',H.lastIndexOf('</a>')>k?H.lastIndexOf('</a>'):k)+tag.length+3);
h=h.slice(0,a)+'<header><div class="wrap t1"><a class="lg" href="./"><img src="avatar.jpg" alt="" width="42" height="42">NihaoVibe</a><a class="al2" href="./#lessons">Все уроки</a></div><div class="wrap t2"><h1>'+t+'</h1><p>'+sub+'</p></div></header>'+h.slice(z+9);
if(nets)h=h.replace('</main>',()=>nets+'</main>');
h=h.replace('</main>',()=>'</main><link rel="stylesheet" href="lesson-free.css?v=3"><style>@media(max-width:480px){.opts button{font-size:16.5px!important;padding:8px 6px!important}}</style>')}}catch(e){}}
h=h.replace(/https:\/\/boosty\.to\/nihaovibe[^"'\s<\\]*/g,()=>MAX).replace(/смотреть на Boosty/g,'написать нам в MAX').replace(/Boosty/g,'MAX');
return h.replace('</head>',()=>css+'</head>')}catch(e){return h}}
if(typeof module!=='undefined')module.exports=nvFix;
