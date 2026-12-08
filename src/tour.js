/* =====================================================================
   SofLuv · обучение при первом входе. Подсвечивает одно место за раз, можно пропустить.
   Потом его можно пройти снова: «Мы» → Настройки → «Показать обучение».
   ===================================================================== */
const TOUR=(()=>{
const her=()=>S.me.g==='f'?'он':'она',Her=()=>S.me.g==='f'?'Он':'Она';
const steps=()=>[
 {el:()=>null,at:'pet',t:`Это ${S.pet.name||'малыш'}`,b:'Он один на вас двоих. Погладь его — веди пальцем по нему. Три быстрых тапа — щекотка, долгое нажатие — обнимашка.'},
 {el:()=>$('#aFeed .ci'),t:'Он правда голодает',b:'Корми хотя бы раз в день. Когда нужно, на кнопке загорается точка, а над ним всплывает пузырь.'},
 {el:()=>$('#aWash .ci'),t:'И пачкается',b:'Нажми «Помыть» и три пальцем по малышу — появится пена, он отряхнётся и заблестит.'},
 {el:()=>$('#fire'),t:'Огонёк — это вы вдвоём',b:`Он растёт каждый день, когда о малыше позаботились оба — ты и ${her()}. Пропустите день — погаснет.`},
 {el:()=>$('#nav button[data-t="us"]'),t:'«Мы» — ваше пространство',b:`Записки, голосовые и фото, которые малыш отнесёт ${S.me.g==='f'?'ему':'ей'}. Где вы сейчас. Что ${her()} любит и о чём мечтает.`},
 {el:()=>$('#nav button[data-t="look"]'),t:'Гардероб общий',b:'Любая вещь, которую ты купишь малышу за искорки ✦, — подарок от тебя. Подписан, видят оба.'}];
let i=0,on=false;
function place(){const s=steps()[i];const o=$('#tour');const el=s.el();const hole=o.querySelector('.hole');let r;
 if(el){const b=el.getBoundingClientRect();r={x:b.left-8,y:b.top-8,w:b.width+16,h:b.height+16}}
 else{const p=toScr(M.x,M.y),q=toScr(M.x+M.R*1.35,M.y);const rr=q[0]-p[0];r={x:p[0]-rr,y:p[1]-rr,w:rr*2,h:rr*2}}
 Object.assign(hole.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px',borderRadius:Math.min(r.w,r.h)/2+'px'});
 const c=o.querySelector('.tc');c.querySelector('.n').textContent=`${i+1} / ${steps().length}`;c.querySelector('b').textContent=s.t;c.querySelector('p').textContent=s.b;
 const below=r.y+r.h/2<innerHeight*.5;c.style.top=below?(r.y+r.h+16)+'px':'auto';c.style.bottom=below?'auto':(innerHeight-r.y+16)+'px';
 o.querySelector('.go').textContent=i===steps().length-1?'Начать':'Дальше';typo(c)}
function start(force){if(on||(!force&&S.tour))return;if(OB.stage!=='home')return;on=true;i=0;if(typeof tab==='function')tab('home');
 const o=$('#tour');o.classList.add('on');place();
 o.querySelector('.go').onclick=e=>{e.stopPropagation();i++;if(i>=steps().length)end();else place()};
 o.querySelector('.sk').onclick=e=>{e.stopPropagation();end()}}
function end(){on=false;S.tour=1;save();$('#tour').classList.remove('on');setTimeout(()=>{if(NAME.state()==='choose')NAME.maybeAsk();else if(window.PERM)PERM.askGeo()},900)}
/* старт только когда малыш полностью появился: форма, глаза, небо, стекло и шрифты на месте */
let wIv=0;function whenReady(){clearInterval(wIv);if(S.tour){setTimeout(()=>NAME.maybeAsk(),1500);return}const t0=performance.now();
 wIv=setInterval(()=>{if(OB.stage!=='home'){clearInterval(wIv);return}
  const app=$('#app'),dk=$('#aFeed .ci');const r=dk?dk.getBoundingClientRect():{width:0,bottom:0};
  const ok=performance.now()-t0>1600&&M.form>.97&&M.eyeA>.95&&SC.ob<.02&&!document.body.classList.contains('nogl')&&(!document.fonts||document.fonts.status==='loaded')
   &&+getComputedStyle(app).opacity>.99&&r.width>0&&r.bottom<=innerHeight&&!document.querySelector('#uSheet.on');
  if(ok){clearInterval(wIv);start()}},250)}
addEventListener('resize',()=>{if(on)place()});
return{start,end,whenReady,active:()=>on};})();
window.TOUR=TOUR;
