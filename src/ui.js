/* =====================================================================
   SofLuv · интерфейс: онбординг, главный экран, шиты
   ===================================================================== */
const STEPS={hello:'#stHello',code:'#stCode',gender:'#stGender',test:'#stTest',egg:'#stEgg',name:'#stName'};
function onStage(s){
 Object.entries(STEPS).forEach(([k,sel])=>$(sel).classList.toggle('on',k===s));
 $('#app').classList.toggle('on',s==='home');
 if(s==='hello'){OBB.c=[hex('#C9DCFF'),hex('#FFD3E6'),hex('#E3D7FF')];}
 if(s==='gender')startGender();
 if(s==='test')startTest();
 if(s==='egg')startEgg();
 if(s==='name')startName();
 typo($(STEPS[s]||'#app'));
 if(STEPS[s])$$(STEPS[s]+' .sub').forEach(e=>typeIn(e,s==='hello'?.9:.45));
 if(s==='home'){SC.obT=0;M.x=M.room*D;CAM.x=M.room*D;updHud();if(window.GEO&&GEO.G.mode!=='off')GEO.start();TOUR.whenReady();setTimeout(()=>NAME.finalized(),2500);}
}

/* текст подзаголовка появляется по словам — как будто его сейчас пишет нейросеть */
function typeIn(el,delay){if(!el||!el.textContent.trim())return;el.classList.add('typed');let k=0;const step=.055;
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.nodeValue.split(/(\s+)/);const f=document.createDocumentFragment();
   parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const sp=document.createElement('span');sp.className='tk';sp.style.setProperty('--d',(delay+k*step).toFixed(3)+'s');sp.textContent=p;k++;f.appendChild(sp)});
   c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};
 walk(el);const cu=document.createElement('i');cu.className='cur';cu.style.setProperty('--d',(delay+k*step).toFixed(3)+'s');el.appendChild(cu)}
/* куда вести после загрузки: по тому, что уже сделано */
function nextStage(){if(CLOUD.on&&!CLOUD.me())return'hello';
 if(!S.me.name)return'hello';if(!S.me.g)return'gender';if(!(S.ans&&S.ans.face!==undefined))return'test';
 const cp=CLOUD.ready()?CLOUD.couple():null;
 if(cp){const pp=cp.pet||{};if(pp.name&&(!pp.prop||(pp.prop||{})[CLOUD.me().id]))return'home';return cp.egg&&cp.egg.hatched?'name':'egg'}
 const p=S.pet||{};if(p.name&&(!p.prop||p.prop.me))return'home';return S.egg&&S.egg.hatched?'name':'egg'}
/* ---------- привет: имя + почта (вход кодом из письма — бесплатно в Supabase) ---------- */
const inName=$('#inName'),inEmail=$('#inEmail');
inName.value=S.me.name||'';inEmail.value=S.me.email||'';
if(!CLOUD.on){$('#emailF').classList.add('hide');}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const chkHello=()=>{if(CLOUD.on)$('#emailF').classList.toggle('hide',!!CLOUD.me());$('#helloGo').disabled=inName.value.trim().length<1||(CLOUD.on&&!CLOUD.me()&&!emailOk(inEmail.value.trim()))};
inName.oninput=chkHello;inEmail.oninput=chkHello;chkHello();
let otpWait=0;
async function sendOtp(){const e=inEmail.value.trim();$('#codeS').textContent=`Отправили код на ${e}. Если нет — загляни в «Спам»`;
 try{await CLOUD.sendCode(e);otpWait=Date.now()}catch(err){toast(/rate/i.test(err.message)?'Слишком часто — подожди минуту':'Не получилось отправить код');throw err}}
$('#helloGo').onclick=async()=>{S.terms=3;S.me.name=inName.value.trim();S.me.email=inEmail.value.trim()||S.me.email;document.activeElement.blur();M.v0-=.3;save();
 if(!CLOUD.on){setStage(nextStage());return}
 if(CLOUD.me()){const b=$('#helloGo');b.disabled=true;try{await CLOUD.ensureCouple();await CLOUD.saveName(S.me.name).catch(()=>{})}catch(e){}b.disabled=false;setStage(nextStage());return}  // уже вошёл по ссылке из письма
 const b=$('#helloGo');b.disabled=true;b.textContent='Отправляем…';try{await sendOtp();setStage('code')}catch(e){}b.textContent='Дальше';chkHello()};
const inOtp=$('#inOtp');inOtp.oninput=()=>{inOtp.value=inOtp.value.replace(/\D/g,'').slice(0,8);$('#otpGo').disabled=inOtp.value.length<6&&!CLOUD.me()};
$('#otpGo').onclick=async()=>{const b=$('#otpGo');b.disabled=true;b.textContent='Проверяем…';
 if(!CLOUD.me())try{await CLOUD.verify(S.me.email,inOtp.value)}catch(e){const m=String(e&&e.message||e);toast(/expired|invalid/i.test(m)?'Код не подошёл или устарел — возьми из последнего письма':/rate|many/i.test(m)?'Слишком много попыток — подожди минуту':'Не вошли: '+m.slice(0,70));inOtp.value='';b.textContent='Войти';return}
 b.textContent='Входим…';try{await CLOUD.ensureCouple();await CLOUD.saveName(S.me.name).catch(()=>{});await CLOUD.saveBasics().catch(()=>{})}catch(e){toast('Вошли, но пара не создалась: '+String(e&&e.message||e).slice(0,120)+'. Нажми «Войти» ещё раз');b.textContent='Войти';b.disabled=false;return}
 b.textContent='Войти';setStage(nextStage())};
$('#otpAgain').onclick=async()=>{if(Date.now()-otpWait<60000){toast('Можно через минуту');return}try{await sendOtp();toast('Отправили новый код')}catch(e){}};

/* ---------- пол ---------- */
function startGender(){const xs=[-ASP*.5,ASP*.5];
 ORB[0].c=hex('#5FA4FF');ORB[1].c=hex('#FF7DB5');[0,1].forEach(i=>{const o=ORB[i];o.x=o.bx=xs[i];o.y=o.by=-.12;o.tx=o.x;o.ty=o.y;o.r=.001;o.at=1;o.fly=0;o.rt=.24;});
 OBT={a:hex('#E6ECFF'),b:hex('#A9A3FF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#FFB3D9')};
 $('#gM').classList.remove('hide');$('#gF').classList.remove('hide');}
function pickGender(g){if(S.me.g&&OB.stage!=='gender')return;S.me.g=g;CLOUD.saveBasics();const i=g==='m'?0:1;
 S.sky=[skyFor(g),skyFor(g==='f'?'m':'f')];
 $('#gM').classList.add('hide');$('#gF').classList.add('hide');
 ORB[1-i].at=0;flyOrb(i,()=>{OBT.b=mix3(OBT.b,ORB[i].c,.6);setStage('test')});
}
$('#gM').onclick=()=>pickGender('m');$('#gF').onclick=()=>pickGender('f');
function flyOrb(i,done){const o=ORB[i];o.fly=NOW;o.x0=o.x;o.y0=o.y;o.r0=o.r;o.done=done;}

/* ---------- тест ---------- */
const Q=g=>{const m=g!=='f';const p=m?'она':'он';return[
 {k:'el',q:'Где тебе спокойнее всего?',o:[['water','У воды','море, дождь','#3E9BFF'],['fire','У огня','тепло, свечи','#FF7A4D'],['air','На крыше','ветер, небо','#8D78FF'],['earth','В лесу','мох, трава','#3DBF7E']]},
 {k:'anim',q:m?'Кого бы ты забрал домой первым?':'Кого бы ты забрала домой первой?',o:[['cat','Кота','','#FF6FA8'],['dog','Пса','','#FFA43D'],['bird','Птицу','','#27C3F0'],['otter','Выдру','','#A27BE0']]},
 {k:'temp',q:'Идеальное воскресенье — это…',o:[['calm','Плед и кино','','#9A7CFF'],['calm','Долгая прогулка','','#2EC48A'],['lively','Друзья и движ','','#FF8352'],['lively','Сорваться куда-то','','#3D8BFF']]},
 {k:'elP',q:m?'А она — больше про…':'А он — больше про…',o:[['water','Глубину','как вода','#3E9BFF'],['fire','Огонь','яркость','#FF7A4D'],['air','Лёгкость','как воздух','#8D78FF'],['earth','Опору','как земля','#3DBF7E']]},
 {k:'face',q:m?'Что ты замечаешь в ней первым?':'Что тебя в нём успокаивает?',o:m?[[0,'Глаза','','#4FA8FF'],[1,'Улыбку','','#FF6FA8'],[2,'Смех','','#FFB020']]:[[0,'Голос','','#4FA8FF'],[1,'Объятия','','#FF6FA8'],[2,'Юмор','','#FFB020']]}]};
const SLOTS={4:[[-.5,.2],[.5,.2],[-.5,-.2],[.5,-.2]],3:[[-.5,.14],[.5,.14],[0,-.24]]};
let QI=0,QS=null,qLock=false;
function startTest(){QS=Q(S.me.g);QI=0;S.ans={};$('#tprog').innerHTML=QS.map(()=>'<i></i>').join('');
 OBT=OBT||{a:hex('#E6ECFF'),b:hex('#A9A3FF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#FFB3D9')};showQ();}
function showQ(){const q=QS[QI];qLock=false;
 $$('#tprog i').forEach((e,i)=>e.className=i<QI?'done':i===QI?'on':'');
 $('#tcount').textContent=`вопрос ${QI+1} из ${QS.length}`;
 $('#tq').innerHTML=q.q.split(' ').map((w,i)=>`<span style="animation-delay:${i*.07}s">${w}</span>`).join(' ');
 const sl=SLOTS[q.o.length];const W2=$('#words');W2.innerHTML='';
 q.o.forEach((o,i)=>{const orb=ORB[i];orb.c=hex(o[3]);orb.x=orb.bx=sl[i][0]*ASP*1.02;orb.y=orb.by=sl[i][1];orb.r=.001;orb.rt=q.o.length>3?.17:.19;orb.at=1;orb.fly=0;orb.bornAt=NOW+.25+i*.12;
  const b=document.createElement('button');b.className='word in';b.style.animationDelay=(.3+i*.12)+'s';b.innerHTML=o[1]+(o[2]?`<small>${o[2]}</small>`:'');b.onclick=()=>pick(i);W2.appendChild(b);orb.el=b;});
 for(let i=q.o.length;i<5;i++){ORB[i].at=0;ORB[i].el=null}
 }
function pick(i){if(qLock)return;qLock=true;const q=QS[QI],o=q.o[i];S.ans[q.k]=o[0];
 ORB.forEach((orb,k)=>{if(orb.el)orb.el.classList.add('gone');if(k!==i)orb.at=0});
 flyOrb(i,()=>{ // материя впитывает ответ
  M.v0-=.5;impulse3(rnd(0,6),.7);
  if(q.k==='el'){const e=EL[o[0]];OBT.a=hex(e.a);OBT.b=hex(e.b);OBT.ra=hex(e.ra);OBT.rb=hex(e.rb);LK.mat=e.mat}
  if(q.k==='anim'){LK.appW=.35}
  if(q.k==='temp'){M.v2[0]+=o[0]==='lively'?.4:.15}
  if(q.k==='elP'){OBT.core=hex(EL[o[0]].core);LK.coreA=.8}
  if(q.k==='face'){M.sparkT=.6;setTimeout(()=>M.sparkT=0,500)}
  QI++;if(QI<QS.length)setTimeout(showQ,260);else setTimeout(()=>{CLOUD.saveBasics();$('#words').innerHTML='';$$('#tprog i').forEach(e=>e.className='done');setStage('egg')},300);});}

/* ---------- яйцо ---------- */
const today=()=>new Date().toDateString();
function startEgg(){EGG.x=0;EGG.y=.06;EGG.r=.27;EGG.at=1;EGG.liq=1;EGG.done=false;EGG.h=0;EGG.sent=0;
 if(!S.egg)S.egg={me:0,her:0};
 if(CLOUD.ready()){const e=CLOUD.couple().egg||{},mine=CLOUD.side()===0?'a':'b',hers=mine==='a'?'b':'a';S.egg.me=Math.max(S.egg.me||0,+e[mine]||0);S.egg.her=S.pair.linked?+e[hers]||0:0}
 EGG.w=S.egg.me||0;EGG.wh=S.egg.her||0;{const lt=lookTarget();OBT=Object.assign({},lt);}
 $('#eggT').textContent='Согрей его';
 $('#eggS').textContent=S.pair.linked?'Держи палец на яйце. Он вылупится, когда погреете вы оба — каждый у себя.':'Держи палец на яйце. Вылупится, когда погреет и твоя половинка.';
 $('#eggPanel').classList.toggle('solo',false);$('#eggNote').textContent='каждый греет со своего телефона, в любое время';
 $('#epHerN').textContent=S.pair.pname||(her()==='она'?'Она':'Он');$('#eggDemoN').textContent=her();
 ['#eggPanel','#eggNote'].forEach(s=>$(s).classList.remove('hide'));eggUI();}
let eggHoldT=0;
function eggUI(){const pm=Math.round(EGG.w*100),ph=Math.round(EGG.wh*100);
 $('#ringMe').style.setProperty('--p',pm);$('#ringHer').style.setProperty('--p',ph);$('#ringMe').classList.toggle('full',pm>=100);$('#ringHer').classList.toggle('full',ph>=100);
 const H=her()==='она';
 $('#epMe').textContent=EGG.w>=1?'погрел'+(S.me.g==='f'?'а':'')+' ✓':EGG.hold?(EGG.w<.5?'тёплое… слышит тебя':'шевелится!'):EGG.w>0?`${pm}% · держи ещё`:'держи палец на яйце';
 $('#epHer').textContent=EGG.wh>=1?(H?'погрела ✓':'погрел ✓'):EGG.wh>0?`греет… ${ph}%`:(S.pair.linked?(H?'ещё не грела':'ещё не грел'):(H?'ещё не пришла':'ещё не пришёл'));
 const showDemo=!CLOUD.on&&EGG.w>=1&&EGG.wh<=0&&!EGG.herOn;$('#eggDemo').classList.toggle('hide',!showDemo);$('#eggInv').classList.toggle('hide',!(CLOUD.on&&!S.pair.linked&&EGG.w>=1&&!EGG.done));$('#eggJoin').classList.toggle('hide',!(CLOUD.on&&!S.pair.linked&&!EGG.done));
 if(EGG.w>=1&&EGG.wh<1&&!EGG.done){$('#eggT').textContent='Твоя часть — есть';$('#eggS').textContent=S.pair.linked?`Теперь ${H?'она':'он'} — со своего телефона, когда удобно. Как только погреет, он вылупится у вас обоих.`:`Теперь позови ${H?'её':'его'}. ${H?'Она':'Он'} войдёт по ссылке, погреет со своего телефона — и малыш вылупится у вас обоих.`}}
$('#eggInv').onclick=()=>US.openInvite();$('#eggJoin').onclick=()=>US.openJoin();
$('#eggDemo').onclick=()=>{if(!S.pair.linked)US.demoLink();EGG.herOn=true;EGG.palm2=[.55,-.15,0];M.v0-=.3;eggUI()};
function eggTick(dt){if(OB.stage!=='egg')return;
 if(CLOUD.ready()&&S.pair.linked){const e=CLOUD.couple().egg||{};const ps=CLOUD.side()===0?'b':'a';
  const v=e.hatched?1:+e[ps]||0;if(v>EGG.wh){EGG.wh=v;EGG.palm2=[.55,-.15,1];setTimeout(()=>EGG.palm2[2]=0,1500)}
  }
 if(CLOUD.ready()&&EGG.w>=1&&!EGG.sent){EGG.sent=1;CLOUD.warmEgg(1)}
 EGG.a=lerp(EGG.a,EGG.at,1-Math.exp(-dt*2.5));EGG.liq=lerp(EGG.liq,(EGG.hold||EGG.herOn)?.35:.12,1-Math.exp(-dt*1.5));
 EGG.palm[2]=lerp(EGG.palm[2],EGG.hold&&EGG.w<1?1:0,1-Math.exp(-dt*5));EGG.palm2[2]=lerp(EGG.palm2[2],EGG.herOn&&EGG.wh<1?1:0,1-Math.exp(-dt*4));
 const warmT=(EGG.w+EGG.wh)/2;
 if(EGG.hold&&!EGG.done&&EGG.w<1){EGG.w=Math.min(1,EGG.w+dt/4.5);eggHoldT+=dt;
  if(eggHoldT>.7){eggHoldT=0;impulse3(rnd(0,6),.25+EGG.w*.3);M.v0-=.15;}
  M.rx=EGG.x+EGG.palm[0]*EGG.r*.18;M.ry=EGG.y+EGG.palm[1]*EGG.r*.12;M.lookT=[EGG.palm[0],EGG.palm[1]];
  S.egg.me=EGG.w;S.egg.day=today();if(EGG.w>=1){save();M.exprT=1;setTimeout(()=>M.exprT=0,900)}}
 if(EGG.herOn&&!EGG.done&&EGG.wh<1){EGG.wh=Math.min(1,EGG.wh+dt/3.4);EGG.palm2[0]=.55+.08*Math.sin(NOW*1.3);EGG.palm2[1]=-.15+.06*Math.cos(NOW*1.1);
  eggHoldT+=dt;if(eggHoldT>.8){eggHoldT=0;impulse3(rnd(0,6),.3);M.v0-=.12}
  M.rx=EGG.x+EGG.palm2[0]*EGG.r*.18;M.ry=EGG.y+EGG.palm2[1]*EGG.r*.12;M.lookT=[EGG.palm2[0],EGG.palm2[1]];S.egg.her=EGG.wh;}
 EGG.wDisp=warmT;
 if(!EGG.done)eggUI();
 if(EGG.w>=1&&EGG.wh>=1&&!EGG.done){EGG.done=true;S.egg.hatched=true;EGG.hold=false;EGG.herOn=false;EGG.hT=NOW+.4;save();['#eggPanel','#eggNote','#eggDemo'].forEach(s=>$(s).classList.add('hide'));$('#eggT').textContent=S.pair.linked?'Вы согрели его вдвоём':'Ты его согрел'+(S.me.g==='f'?'а':'');$('#eggS').textContent='';}
 if(EGG.done){const k=(NOW-EGG.hT)/1.3;EGG.h=cl(k,0,1);if(k>.15&&!EGG.burst){EGG.burst=1;M.v0+=.5;impulse2(Math.PI/2,.25);impulse3(1,.6);LK.appW=1;$('#eggT').textContent='Он проснулся'}
  if(k>.5)EGG.at=0;if(k>.75&&!EGG.smile){EGG.smile=1;M.exprT=1;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1300)}
  if(k>2.1&&OB.stage==='egg')setStage('name');}}
window.obTick=dt=>{eggTick(dt);orbTick(dt)};
function orbTick(dt){ORB.forEach(o=>{
 if(o.fly){const k=eio((NOW-o.fly)/.75);o.x=lerp(o.x0,M.x,k);o.y=lerp(o.y0,M.y,k);o.r=lerp(o.r0,.04,k);if(k>=1){o.fly=0;o.at=0;o.a=0;o.r=.001;o.bx=null;if(o.done){const f=o.done;o.done=null;f()}}}
 else if(!o.bornAt||NOW>o.bornAt)o.r=lerp(o.r,o.at?o.rt||.16:o.r,1-Math.exp(-dt*3));
 o.a=lerp(o.a,(o.at&&(!o.bornAt||NOW>o.bornAt))?1:0,1-Math.exp(-dt*(o.at?3:5)));
 if(!o.fly&&o.at&&o.bx!=null){o.x=o.bx+Math.sin(NOW*.6+o.c[0]*9)*.012;o.y=o.by+Math.cos(NOW*.5+o.c[1]*9)*.01}
 if(o.el){const s=toScr(o.x,o.y);const hw=(o.el.offsetWidth||120)/2;o.el.style.left=cl(s[0],hw+4,W-hw-4)+'px';o.el.style.top=s[1]+'px'}});
 if(OB.stage==='gender'){[['#gM',0],['#gF',1]].forEach(([sel,i])=>{const s=toScr(ORB[i].x,ORB[i].y);const e=$(sel);e.style.left=s[0]+'px';e.style.top=s[1]+'px'})}}

/* ---------- имя: предлагаешь своё, половинка — своё ---------- */
const NAMES={water:['Капля','Бульк','Мими','Лу'],fire:['Искра','Уголёк','Пых','Сола'],air:['Облачко','Пух','Фью','Ним'],earth:['Мох','Тофу','Гуми','Боб']};
function startName(){OBT=Object.assign({},lookTarget());KIN.reset();
 const p=S.pet||{};const hp=p.prop&&p.prop.her;const nm=S.pair.pname||(S.me.g==='f'?'Он':'Она');const sx=S.pair.pg==='m'||(!S.pair.pg&&S.me.g==='f')?'':'а';
 $('#nmH').textContent='Как назовём?';
 $('#nmS').textContent=!S.pair.linked?'Половинка тоже сможет предложить своё, когда присоединится. Выберете вместе.':hp?`${nm} уже предложил${sx} имя. Согласись или предложи своё — выберете вдвоём.`:`${nm} тоже предложит своё — выберете вдвоём.`;
 $('#nmHer').classList.toggle('hide',!hp);if(hp){$('#nmHerN').textContent=`«${hp}»`;$('#nmHerS').textContent=`предлагает ${nm} · нажми, если нравится`}
 const pool=[...new Set(CR().els.flatMap(k=>NAMES[k]||[]))].filter(n=>n!==hp).slice(0,5);
 $('#sugg').innerHTML=pool.map(n=>`<button>${n}</button>`).join('');
 $$('#sugg button').forEach(b=>b.onclick=()=>{$('#inPet').value=b.textContent;chkName()});chkName()}
const chkName=()=>$('#nameGo').disabled=$('#inPet').value.trim().length<1;$('#inPet').oninput=chkName;
async function nameDone(n){M.waveT=NOW+1.2;document.activeElement.blur();if(!S.pet.born)S.pet.born=Date.now();
 if(CLOUD.ready())CLOUD.setPet({born:S.pet.born},S.look);await NAME.propose(n);save();setStage('home')}
$('#nameGo').onclick=()=>nameDone($('#inPet').value);
$('#nmHer').onclick=()=>nameDone(S.pet.prop.her);
/* ---------- главный экран ---------- */
function daysTogether(){const d=S.pair.since?new Date(S.pair.since):new Date(Date.now()-214*864e5);return Math.max(1,Math.floor((Date.now()-d)/864e5))}
/* «Алина» → «Алины», «Даниил» → «Даниила»: родительный падеж для подписи «в гостях у …» */
function pnGen(n){n=String(n).trim();if(/[ая]$/i.test(n))return n.slice(0,-1)+(/[гкхжчшщ]а$/i.test(n)||/я$/i.test(n)?'и':'ы');if(/й$/i.test(n))return n.slice(0,-1)+'я';if(/ь$/i.test(n))return n.slice(0,-1)+'я';if(/[бвгдзклмнпрстфхжшчщц]$/i.test(n))return n+'а';return n}
function updHud(){if(OB.stage!=='home')return;const v=CAM.view!==undefined?CAM.view:M.room;
 const st=M.room!==v?'пусто':M.mode==='sleep'?'спит':M.mode==='yawn'?'засыпает':M.mode==='waking'?'просыпается':(LIFE.L.food<.35?'голодный':LIFE.L.clean<.35?'испачкался':LIFE.L.love<.3?'скучает по ласке':LIFE.W.on?'купается':'всё хорошо');
 {const hn=window.LDR?LDR.herNow():{};const P=S.me.g==='f'?'у него':'у неё';const pts=[hn.time&&hn.tzDiff?P+' '+hn.time:'',hn.wx?(hn.time&&hn.tzDiff?'':P+' ')+hn.wx:'',hn.dist?'между вами '+hn.dist:''].filter(Boolean);$('#herS').textContent='';}
 $('#petN').textContent=S.pet.name||'Малыш';$('#petN').classList.toggle('vote',!!(S.pet.name&&!S.pet.final&&S.pair.linked));{const pn=S.pair.pname||(S.me.g==='f'?'него':'неё');const where=M.room===0?(S.pair.linked?'дома у тебя':'с тобой'):'в гостях у '+(S.pair.pname?pnGen(S.pair.pname):pn);
  const nd2=M.mode==='sleep'?'спит':LIFE.L.food<.35?'хочет есть':LIFE.L.clean<.35?'пора помыть':LIFE.L.love<.3?'хочет ласки':'';$('#roomS').textContent=where+(nd2?' · '+nd2:'')}
 const fi=MECH.streakInfo();const F=$('#fire');$('#fireN').textContent=fi.n;$('#fireT').textContent=fi.risk?''+fi.left:'';F.className='fire t'+fi.tier+(fi.done?' on':'')+(fi.risk?' risk':'');
 const nd=LIFE.need();$('#aFeed').classList.toggle('nd',LIFE.L.food<.35);$('#aWash').classList.toggle('nd',LIFE.L.clean<.35);$('#aSleep').classList.toggle('nd',LIFE.L.energy<.2&&M.mode==='idle');
 $('#sleepT').textContent=M.mode==='sleep'?'Разбудить':M.mode==='yawn'?'Засыпает…':M.mode==='waking'?'Просыпается…':'Уложить';$('#goT').textContent=M.room===1?'Домой':'В гости';
 document.body.classList.toggle('dk',S.sky[v].pal==='night');}
$('#aFeed').onclick=feed;$('#aSleep').onclick=sleep;$('#aWash').onclick=()=>LIFE.startWash();$('#bub').onclick=()=>LIFE.bubTap();$('#fire').onclick=()=>{if(window.US)US.openCare()};$('#aGo').onclick=()=>{goVisit();CAM.view=undefined;};

/* табы */
window.TAB='home';
const GL={
 rugs:{cloud:'<path d="M5 15c-2 0-2-3 0-3 0-2 3-3 4-1 1-2 5-2 6 0 2-1 4 1 3 3 2 0 2 3 0 3H5z"/>',flower:'<path d="M12 6c2 0 2.5 2.5 1.5 3.5 1.5-.8 3.8.2 3 2.2-.4 1.2-2 1.3-3 .8 1 1.2.4 3.5-1.5 3.5s-2.5-2.3-1.5-3.5c-1 .5-2.6.4-3-.8-.8-2 1.5-3 3-2.2C9.5 8.5 10 6 12 6z"/>',round:'<ellipse cx="12" cy="13" rx="8" ry="4.5"/>',pill:'<rect x="3.5" y="9.5" width="17" height="7" rx="3.5"/>',none:'<path d="M6 6l12 12"/>'},
 lamps:{bubble:'<circle cx="12" cy="10" r="5"/><path d="M9 18h6"/>',pill:'<rect x="9" y="3.5" width="6" height="13" rx="3"/><path d="M8 19.5h8"/>',mush:'<path d="M5 11a7 6 0 0 1 14 0z"/><path d="M12 11v8.5"/>',ring:'<circle cx="12" cy="9" r="5"/><path d="M12 14v5.5M9 20h6"/>',none:'<path d="M6 6l12 12"/>'},
 decs:{donut:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.2"/>',arch:'<path d="M6.5 20V10a5.5 5.5 0 0 1 11 0v10z"/>',cloud:'<path d="M5 14c-1.6 0-1.6-3 .3-3 .2-2.6 3.4-3 4.4-1.2 1-2 4.6-1.8 5.2.5 2-.4 3.6 1 3.1 3.7z"/>',none:'<path d="M6 6l12 12"/>'},
 cl:{puffy:'<path d="M5 16.5h13a3 3 0 0 0 .3-6 4.8 4.8 0 0 0-9.2-1.2A3.7 3.7 0 0 0 5 16.5z"/>',bubbles:'<circle cx="9" cy="14" r="4"/><circle cx="16.5" cy="8.5" r="2.5"/><circle cx="17" cy="16" r="1.4"/>',wisps:'<path d="M4 9h11M7 13h13M4 17h9"/>',none:'<path d="M6 6l12 12"/>'},
 sup:{cloud:'<path d="M4 17h16M6 17a3 3 0 0 1 3-3 4 4 0 0 1 7 .5 2.6 2.6 0 0 1 3 2.5"/>',ring:'<ellipse cx="12" cy="16" rx="8" ry="2.5"/><circle cx="12" cy="9" r="3"/>',none:'<circle cx="12" cy="9" r="3"/><path d="M8 18h8" stroke-dasharray="2 2"/>'},
 pt:{fireflies:'<circle cx="7" cy="8" r="1.3"/><circle cx="16" cy="6" r="1"/><circle cx="12" cy="14" r="1.6"/><circle cx="18" cy="17" r="1"/>',stars:'<path d="M12 4v6M9 7h6M17 13v4M15 15h4M6 15v3M4.5 16.5h3"/>',petals:'<ellipse cx="8" cy="8" rx="2.6" ry="1.4" transform="rotate(-30 8 8)"/><ellipse cx="16" cy="13" rx="2.6" ry="1.4" transform="rotate(25 16 13)"/><ellipse cx="9" cy="17" rx="2" ry="1.1"/>',none:'<path d="M6 6l12 12"/>'},
 heads:{none:'<path d="M6 6l12 12"/>',halo:'<ellipse cx="12" cy="10" rx="7" ry="2.6"/>',bow:'<path d="M12 11l-6-4v8zM12 11l6-4v8z"/>',flower:'<circle cx="12" cy="11" r="2"/><path d="M12 5a2.5 2.5 0 0 1 0 4M12 13a2.5 2.5 0 0 1 0 4M6 11a2.5 2.5 0 0 1 4 0M14 11a2.5 2.5 0 0 1 4 0"/>'}};
const svg=(p,c)=>`<svg viewBox="0 0 24 24" style="width:30px;height:30px;stroke:${c||'#17151C'};fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;position:relative">${p}</svg>`;
const PIC={auto:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v15M4.5 12h15"/>',clouds:'<path d="M6.5 18.5h11a3.6 3.6 0 0 0 .4-7.2 5.6 5.6 0 0 0-10.8-1.4A4.3 4.3 0 0 0 6.5 18.5z"/>',fog:'<path d="M4 9h16M6 13h12M4 17h16"/>',sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',bud:'<path d="M12 21v-8M12 13c-3 0-4.5-2-4.5-4.5C10 8.5 12 10 12 13zM12 11a3 3.5 0 1 0 0-7 3 3.5 0 0 0 0 7z"/>',crown:'<path d="M4 17l1.5-9 4 4L12 6l2.5 6 4-4L20 17z"/><path d="M4 20h16"/>',star:'<path d="M12 4l2.3 5 5.2.6-3.9 3.5 1.1 5.2L12 15.6 7.3 18.3l1.1-5.2L4.5 9.6l5.2-.6z"/>',bell:'<path d="M7 16V11a5 5 0 0 1 10 0v5l1.5 2h-13z"/><path d="M10.5 20.5a1.8 1.8 0 0 0 3 0"/>',none:'<path d="M6 6l12 12"/>',bow:'<path d="M12 11l-6-4v8zM12 11l6-4v8z"/>',flower:'<circle cx="12" cy="11" r="2"/><path d="M12 5a2.5 2.5 0 0 1 0 4M12 13a2.5 2.5 0 0 1 0 4M6 11a2.5 2.5 0 0 1 4 0M14 11a2.5 2.5 0 0 1 4 0"/>',
 halo:'<ellipse cx="12" cy="10" rx="7" ry="2.6"/>',beanie:'<path d="M5 16a7 7 0 0 1 14 0z"/><path d="M4.5 16h15v3h-15z"/><circle cx="12" cy="6.5" r="1.8"/>',phones:'<path d="M5 15v-3a7 7 0 0 1 14 0v3"/><rect x="3.5" y="13" width="4" height="6.5" rx="1.8"/><rect x="16.5" y="13" width="4" height="6.5" rx="1.8"/>',
 scarf:'<path d="M5 9c4 2.5 10 2.5 14 0v4c-4 2.5-10 2.5-14 0z"/><path d="M14 13.5l1.5 7h3l-1-7.5"/>',bowtie:'<path d="M12 12l-7-4v8zM12 12l7-4v8z"/><circle cx="12" cy="12" r="1.6"/>',
 snow:'<path d="M12 4v16M5 8l14 8M19 8L5 16"/>',rain:'<path d="M8 4l-2 6M14 4l-2 6M11 12l-2 6M17 12l-2 6"/>',petals:'<ellipse cx="8" cy="8" rx="3" ry="1.6" transform="rotate(-30 8 8)"/><ellipse cx="16" cy="14" rx="3" ry="1.6" transform="rotate(25 16 14)"/>',
 sparks:'<path d="M12 4v5M9.5 6.5h5M17 13v4M15 15h4M7 14v5M4.5 16.5h5"/>'};
const SHEETS={
 look:[['mat','Эффект'],['col','Цвет'],['esh','Глаза']],
 room:[['pal','Цвет'],['wx','Погода']]};
let SEG={look:'mat',room:'pal'};let TRY=null;
function moveLens(anim){const b=$(`#nav button[data-t="${window.TAB||'home'}"]`),L=$('#lens');if(!b||!L)return;L.style.transform=`translateX(${b.offsetLeft}px)`;L.style.width=b.offsetWidth+'px';if(anim){L.classList.remove('mv');void L.offsetWidth;L.classList.add('mv')}}
window.addEventListener('resize',()=>moveLens());setTimeout(()=>moveLens(),60);
function tab(t){if(OB.stage!=='home')return;const ch=window.TAB!==t;if(ch)endTry();window.TAB=t;$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));moveLens(ch);
 $('#sheet').classList.toggle('on',t==='look'||t==='room');$('#dock').style.opacity=t==='home'?1:0;$('#dock').style.pointerEvents=t==='home'?'':'none';
 $('#us').classList.toggle('on',t==='us');document.body.classList.toggle('tus',t==='us');if(t==='us'&&window.US)US.render();
 if(t==="look"){CAM.zt=1.1;CAM.zat=[0,.3];CAM.zbt=[M.x-CAM.x,M.y]}else{CAM.zt=1;CAM.zat=[0,0];CAM.zbt=[0,0]}
 if(t==='room'){CAM.zat=[0,.12];CAM.view=0;CAM.follow=false;updHud()}else if(CAM.view===0&&M.room!==0){CAM.view=undefined;updHud()}
 if(t==='look'||t==='room')renderSheet();}
$$('#nav button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
/* общий гардероб: вещь куплена кем-то из пары — она у обоих */
const ownKey=(c,k)=>c+':'+k;
function owned(c,k){const p=(LK0(c)||{})[k];return !p||!p.p||!!S.wd.own[ownKey(c,k)]}
function whoGave(c,k){const w=S.wd.own[ownKey(c,k)];return w==='me'?'от тебя':w==='her'?(S.me.g==='f'?'от него':'от неё'):''}
function setLookVal(c,k){if(c==='wx'||c==='cv')S.sky[0][c]=k;else S.look[c]=k}
function getLookVal(c){return c==='wx'||c==='cv'?S.sky[0][c]:S.look[c]}
function endTry(){if(TRY){setLookVal(TRY.c,TRY.prev);TRY=null;save()}$('#buy')&&$('#buy').classList.remove('on')}
function buyTry(){if(!TRY)return;const it=LK0(TRY.c)[TRY.k];if(!MECH.buy(TRY.c,TRY.k,it.p,it.n))return;TRY=null;$('#buy').classList.remove('on');save();renderSheet();CLOUD.lookChanged()}
function miniPet(o){o=o||{};const c0=CR();const hx=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');const e={a:hx(c0.a),b:hx(c0.b)};const gc=o.col&&GCOL[o.col]&&GCOL[o.col].a?GCOL[o.col]:(S.look.col!=='auto'&&GCOL[S.look.col]?GCOL[S.look.col]:e);
 const mk=o.mat||S.look.mat;const es=o.esh||S.look.esh;
 const fx={fog:'filter:blur(3px)',clean:'filter:none',grain:'filter:url(#gn) blur(.6px)',glow:`filter:blur(2px);box-shadow:0 0 22px 6px ${gc.b}aa`,mirage:'filter:blur(1.5px);box-shadow:-4px 0 0 rgba(80,240,255,.65),4px 0 0 rgba(255,80,220,.6)'}[mk]||'';
 const eyes=es==='dots'?'<i class="ed"></i><i class="ed"></i>':es==='big'?'<i class="eg"><b></b></i><i class="eg"><b></b></i>':es==='visor'?'<i class="ev"><b></b><b></b></i>':es==='star'?'<i class="es">✦</i><i class="es">✦</i>':'<i class="eb"></i><i class="eb"></i>';
 return `<span class="mp" style="background:radial-gradient(120% 100% at 28% 22%,${gc.a},${gc.b} 78%);${fx}"><span class="ey">${eyes}</span></span>`}
function renderSheet(){const t=window.TAB;const segs=SHEETS[t];if(!segs)return;
 $('#seg').innerHTML=segs.map(s=>`<button data-s="${s[0]}" class="${SEG[t]===s[0]?'on':''}">${s[1]}</button>`).join('')+`<button class="walB" id="walB">${MECH.info().spT} ✦</button>`;
 $$('#seg button[data-s]').forEach(b=>b.onclick=()=>{endTry();SEG[t]=b.dataset.s;renderSheet()});$('#walB').onclick=()=>US.openCare();
 const s=SEG[t];let items=[];const sp=MECH.info().sp;
 const tag=(c,k,p)=>owned(c,k)?(whoGave(c,k)?`<em class="gv">${whoGave(c,k)}</em>`:''):`<em class="pr">${p} ✦</em>`;
 const pick=(c,k)=>()=>{const it=LK0(c)[k];if(owned(c,k)){endTry();setLookVal(c,k);M.v0-=.25;M.exprT=1;setTimeout(()=>M.exprT=0,600)}
  else{const prev=TRY?TRY.prev:getLookVal(c);TRY={c,k,prev};setLookVal(c,k);M.v0-=.25;const b=$('#buy');b.innerHTML=`<span>Примерка · <b>${it.n}</b></span><button id="bOk" class="${sp<it.p?'no':''}">Подарить малышу · ${it.p} ✦</button><button id="bNo"></button>`;b.classList.add('on');
   $('#bOk').onclick=buyTry;$('#bNo').onclick=()=>{endTry();renderSheet()}}};
 if(t==='look'){
  if(s==='mat')items=Object.entries(MATS).map(([k,p])=>({n:p.n,on:S.look.mat===k,h:miniPet({mat:k})+tag('mat',k,p.p),f:pick('mat',k)}));
  if(s==='col')items=Object.entries(GCOL).map(([k,p])=>({n:p.n,on:S.look.col===k,h:miniPet({col:k})+tag('col',k,p.p),f:pick('col',k)}));
  if(s==='esh')items=Object.entries(EYES).map(([k,p])=>({n:p.n,on:S.look.esh===k,h:miniPet({esh:k}),f:pick('esh',k)}));
  if(s==='head')items=Object.entries(HEAD).map(([k,p])=>({n:p.n,on:S.look.head===k,h:svg(PIC[k],'#fff')+tag('head',k,p.p),f:pick('head',k)}));
  if(s==='neck')items=Object.entries(NECK).map(([k,p])=>({n:p.n,on:S.look.neck===k,h:svg(PIC[k],'#fff')+tag('neck',k,p.p),f:pick('neck',k)}));
 }else{
  if(s==='pal')items=Object.entries(SKYP).map(([k,p])=>{const tg=k==='auto'?(()=>{const o=S.sky[0].pal;S.sky[0].pal='auto';const r=skyTarget(0);S.sky[0].pal=o;return r})():null;const a=tg?css(tg.a):p.a,b=tg?css(tg.b):p.b;return({n:p.n,on:S.sky[0].pal===k,h:`<span class="bl" style="inset:0;border-radius:inherit;filter:none;background:linear-gradient(160deg,${a},${b})"></span>`+(k==='auto'?miniPet():''),f:()=>{endTry();S.sky[0].pal=k}})});
  if(s==='cv'){const pp=SKYP[S.sky[0].pal]||SKYP.blue;const art={blobs:`<i style="left:8%;top:10%;width:55%;height:55%;border-radius:50%;background:rgba(255,255,255,.45);filter:blur(2px)"></i><i style="right:-10%;bottom:-10%;width:65%;height:65%;border-radius:50%;background:rgba(0,0,30,.15);filter:blur(2px)"></i>`,waves:`<i style="left:-10%;right:-10%;bottom:-20%;height:55%;border-radius:45%;background:rgba(255,255,255,.35)"></i><i style="left:-20%;right:0;bottom:-38%;height:55%;border-radius:45%;background:rgba(0,0,30,.12)"></i>`,rings:`<i style="inset:22%;border-radius:50%;border:2px solid rgba(255,255,255,.4)"></i><i style="inset:6%;border-radius:50%;border:2px solid rgba(255,255,255,.25)"></i>`,arch:`<i style="left:26%;right:26%;top:16%;bottom:-2%;border-radius:999px 999px 0 0;background:rgba(255,255,255,.45)"></i>`,dots:`<i style="inset:0;background:radial-gradient(rgba(255,255,255,.5) 18%,transparent 22%) 0 0/14px 14px"></i>`,none:''};
   items=Object.entries(CANV).map(([k,p])=>({n:p.n,on:S.sky[0].cv===k,h:`<span class="bl cvp" style="inset:0;border-radius:inherit;filter:none;background:linear-gradient(160deg,${pp.a},${pp.b})">${art[k]}</span>`+tag('cv',k,p.p),f:pick('cv',k)}))}
  if(s==='wx')items=Object.entries(WX).map(([k,p])=>({n:k==='auto'&&WXR[0].temp!=null?`${p.n} · ${Math.round(WXR[0].temp)}°`:p.n,on:S.sky[0].wx===k,h:svg(PIC[k]||PIC.none,'#fff')+tag('wx',k,p.p),f:pick('wx',k)}));
 }
 const hint='';
  const tl=$('#tiles');if(!tl.dataset.sw){tl.dataset.sw=1;
  tl.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){tl.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let dr=null;tl.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')dr={x:e.clientX,s:tl.scrollLeft,m:false}});
  addEventListener('pointermove',e=>{if(dr){const d=e.clientX-dr.x;if(Math.abs(d)>4)dr.m=true;tl.scrollLeft=dr.s-d}});
  addEventListener('pointerup',()=>{if(dr&&dr.m){const stop=ev=>{ev.stopPropagation();ev.preventDefault()};tl.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>tl.removeEventListener('click',stop,true),50)}dr=null})}
 $('#tiles').innerHTML=items.map((it,i)=>`<button class="tile ${it.on?'on':''}" data-i="${i}"><span class="sw">${it.h}</span>${it.n}</button>`).join('');
 $$('#tiles .tile').forEach(b=>b.onclick=()=>{items[+b.dataset.i].f();save();renderSheet();updHud();if(!TRY)CLOUD.lookChanged()});}

/* ---------- касания по сцене ---------- */
let PT=null;
cv.addEventListener('pointerdown',e=>{const [wx,wy]=toW(e.clientX,e.clientY);
 if(OB.stage==='egg'&&!EGG.done){const q=[(wx-EGG.x)/EGG.r,(wy-EGG.y)/EGG.r];if(Math.hypot(q[0],q[1]*.8)<1.25){EGG.hold=true;EGG.palm=[q[0],q[1],EGG.palm[2]];cv.setPointerCapture(e.pointerId)}return}
 if(OB.stage!=='home')return;
 const onC=Math.hypot(wx-M.x,wy-M.y)<M.R*1.25;
 PT={x:e.clientX,y:e.clientY,t:NOW,onC,moved:false,hug:false,id:e.pointerId};cv.setPointerCapture(e.pointerId);
 if(onC&&!LIFE.W.on)PT.lp=setTimeout(()=>{if(PT&&!PT.moved){PT.hug=true;hug()}},520);});
cv.addEventListener('pointermove',e=>{const [wx,wy]=toW(e.clientX,e.clientY);
 if(OB.stage==='egg'&&EGG.hold){EGG.palm[0]=(wx-EGG.x)/EGG.r;EGG.palm[1]=(wy-EGG.y)/EGG.r;return}
 if(!PT)return;const dx=e.clientX-PT.x,dy=e.clientY-PT.y;
 if(!PT.moved&&Math.hypot(dx,dy)>10){PT.moved=true;clearTimeout(PT.lp);PT.lw=[wx,wy];if(PT.onC&&M.mode==='idle'&&!M.act&&window.TAB!=='room')PT.pet=true}
 if(PT.pet){const r=Math.hypot(wx-M.x,wy-M.y)/M.R;const dd=Math.hypot(wx-PT.lw[0],wy-PT.lw[1])/M.R;PT.lw=[wx,wy];
  if(LIFE.W.on){if(r<1.15)LIFE.rub((wx-M.x)/M.R,(wy-M.y)/M.R,dd)}
  else if(r<1.15){LIFE.pet(dd,wx,wy);M.lookT=[cl((wx-M.x)/M.R,-1,1)*.5,cl((wy-M.y)/M.R,-1,1)*.5]}
  else if(r>1.7){PT.pet=false;LIFE.petEnd();M.follow=true;M.moment=null;M.formOv=M.blurOv=null}}
 if(M.follow){M.fx=wx;M.fy=wy;M.lookT=[cl((wx-M.x)*6,-1,1),cl((wy-M.y)*6,-1,1)]}});
const endPT=e=>{if(OB.stage==='egg'){EGG.hold=false;return}if(!PT)return;clearTimeout(PT.lp);const [wx,wy]=toW(e.clientX,e.clientY);const dx=e.clientX-PT.x;
 if(PT.pet){LIFE.petEnd();LIFE.rubEnd()}
 if(M.follow){M.follow=false;M.v0-=.2}
 else if(!PT.moved&&!PT.hug){if(PT.onC)poke(wx,wy);else lookAtW(wx,wy)}
 else if(PT.moved&&!PT.onC&&Math.abs(dx)>50&&window.TAB!=='look'){const cur=CAM.view!==undefined?CAM.view:M.room;const nv=cl(cur+(dx<0?1:-1),0,1);CAM.view=nv===M.room?undefined:nv;updHud();if(window.TAB==='room')renderSheet()}
 PT=null};
cv.addEventListener('pointerup',endPT);cv.addEventListener('pointercancel',endPT);

window.uiTick=dt=>{if(OB.stage==='home'&&(window.__f=(window.__f||0)+1)%30===0)updHud()};

/* тост живёт поверх всего — иначе на экранах входа ошибки не видно */
document.body.appendChild($('#toast'));
/* ---------- старт ---------- */
if(S.stage!=='home'&&S.stage!=='boot'&&!(S.me&&S.me.name))S.stage='boot';
if(S.stage==='home'&&S.ans&&S.ans.el){OB.stage='home';SC.ob=SC.obT=0;M.form=1;M.R=M.Rt=.27;M.eyeA=1;M.blur=0;LK.appW=1;LK.coreA=.55;stepLook(0,true);M.x=M.rx=M.tx=0;M.y=M.ry=M.ty=homeY();if(S.sleep){M.mode='sleep'}SKY.d=skyGoal();$('#boot').style.opacity=0;onStage('home');}
else{S.stage='boot';OB.stage='boot';OB.t0=0;}
/* обновлённые правила: один раз, тем, кто зарегистрировался раньше */
function termsCheck(){if((S.terms||0)>=3||!CLOUD.on||!CLOUD.me()||OB.stage!=='home'||!window.US)return;
 US.sheet(`<div class="kk">правила</div><div class="h2">Обновили правила</div><div class="sub">Данные теперь хранятся на защищённом сервере без ключа на телефоне — поэтому ничего не теряется при новом телефоне. Модерация может проверять сообщения и фото. Место и цикл — нет.</div>
  <button class="btn dark" id="trOk">Принимаю</button><a class="btn ghost" href="legal.html" target="_blank">Прочитать правила</a>`);
 $('#trOk').onclick=()=>{S.terms=3;save();US.close()}}
setTimeout(termsCheck,4000);
{let m='';try{m=sessionStorage.getItem('sofluv-msg')||'';sessionStorage.removeItem('sofluv-msg')}catch(e){}if(m)setTimeout(()=>toast(m),1800)}
CLOUD.boot().then(ok=>{if(!CLOUD.on)return;if(!ok&&OB.stage==='home'){setStage('hello')}chkHello();if(ok&&OB.stage==='home'){const st=nextStage();if(st!=='home'){setStage(st);return}updHud()}if(ok&&OB.stage!=='home'&&OB.stage!=='boot'){const st=nextStage();if(st!==OB.stage&&st!=='hello')setStage(st)}});

/* ---------- полный сброс без перезагрузки страницы (в просмотрщике перезагрузка и confirm() могут быть заблокированы) ---------- */
function hardReset(){
 try{localStorage.removeItem(KEY);localStorage.removeItem('sofluv4-us')}catch(e){}
 if(CLOUD.on)CLOUD.signOut();
 const fresh=JSON.parse(JSON.stringify(DEF));fresh.pair.code='LUV·'+String(1000+Math.floor(Math.random()*9000));
 for(const k of Object.keys(S))delete S[k];Object.assign(S,fresh);
 if(window.US&&US.reset)US.reset();
 Object.assign(EGG,{a:0,at:0,w:0,wh:0,h:0,liq:1,done:false,hold:false,herOn:false,burst:0,smile:0,palm:[0,0,0],palm2:[0,0,0]});
 Object.assign(M,{mode:'idle',act:null,moment:null,follow:false,room:0,form:0,formT:0,eyeA:0,eyeAT:0,R:.15,Rt:.15,x:0,y:.05,rx:0,ry:.05,tx:0,ty:.05,vx:0,vy:0,blush:0,blushT:0,expr:0,exprT:0,sleepZ:0});
 M.drops.forEach(d=>{d.lock=0;d.r=0});ORB.forEach(o=>{o.at=0;o.a=0;o.el=null;o.fly=0});
 CAM.view=undefined;CAM.x=0;CAM.zt=1;CAM.zat=[0,0];CAM.zbt=[0,0];LK.appW=0;LK.coreA=0;OBT=null;
 tab('home');$('#us').classList.remove('on');document.body.classList.remove('tus','dk');
 $('#inName').value='';$('#inEmail').value='';$('#inPet').value='';$('#words').innerHTML='';
 ['#eggPanel','#eggNote'].forEach(s=>$(s).classList.remove('hide'));chkHello();chkName();
 SC.obT=1;SC.ob=1;$('#boot').style.opacity=1;S.stage='boot';OB.stage='boot';OB.t0=NOW;onStage('boot');
}
window.__reset=hardReset;
