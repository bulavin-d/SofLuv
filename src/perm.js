/* =====================================================================
   SofLuv · разрешения: спрашиваем по-человечески и вовремя, не в лоб при входе.
   Локация — после обучения, объясняем через погоду и расстояние. Место — точное, шифруется на телефоне.
   Уведомления — после первой заботы, когда понятно зачем. На iPhone сначала «на экран Домой».
   ===================================================================== */
const PERM=(()=>{
const P=()=>S.me.g==='f'?'он':'она',Pd=()=>S.me.g==='f'?'ему':'ей',Pg=()=>S.me.g==='f'?'его':'её';
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function askGeo(force){if(!force&&(S.permGeo||GEO.G.mode!=='off'))return;S.permGeo=1;save();const pet=S.pet.name||'Малыш';
 US.sheet(`<div class="pic geo"></div><div class="h2" style="margin-top:14px">Погода в вашем небе</div>
  <div class="sub" style="margin-top:10px">Чтобы в твоей половине неба шёл тот же дождь, что за окном, а ${P()} видел${S.me.g==='f'?'':'а'}, сколько между вами километров и который у тебя час.</div>
  <div class="pl"><div>Только пока приложение открыто — батарея не страдает</div><div>Место шифруется на телефоне: его видит только ${P()}</div><div>Выключить — в любой момент</div></div>
  <button class="btn dark" id="pgOk" style="margin-top:16px">Включить</button><button class="btn ghost" id="pgNo">Не сейчас</button>`);
 $('#pgOk').onclick=async()=>{US.close();if(!navigator.geolocation){toast('Геолокация недоступна');return}
  navigator.geolocation.getCurrentPosition(()=>{GEO.setMode('exact');toast('Готово')},err=>{if(err.code===1){GEO.setMode('off');deniedGeo()}else GEO.setMode('exact')},{timeout:20000,maximumAge:6e4})};   // таймаут — не отказ: продолжаем искать
 $('#pgNo').onclick=()=>US.close()}
function deniedGeo(){US.sheet(`<div class="h2">Доступ к месту выключен</div><div class="sub" style="margin-top:10px">${isIOS?'Настройки → Конфиденциальность → Службы геолокации → Safari (или SofLuv) → «При использовании».':'Нажми на значок замка в адресной строке → Разрешения → Местоположение → Разрешить.'} Потом вернись сюда.</div><button class="btn dark" id="dgOk" style="margin-top:16px">Понятно</button>`);$('#dgOk').onclick=()=>US.close()}
function askPush(force){if(!window.CLOUD||!CLOUD.ready())return;if(!force&&(S.permPush||('Notification' in window&&Notification.permission!=='default')))return;S.permPush=1;save();const pet=S.pet.name||'Малыш';
 if(isIOS&&!standalone()){US.sheet(`<div class="pic home"></div><div class="h2" style="margin-top:14px">Сначала — на экран «Домой»</div>
  <div class="sub" style="margin-top:10px">На iPhone ${pet} может писать только из приложения на экране «Домой». Это 10 секунд:</div>
  <div class="steps"><div><b>1</b><span>Внизу Safari нажми «Поделиться» (квадрат со стрелкой)</span></div><div><b>2</b><span>«На экран Домой» → «Добавить»</span></div><div><b>3</b><span>Открой SofLuv с иконки и включи уведомления в «Мы»</span></div></div>
  <button class="btn dark" id="ppOk" style="margin-top:16px">Понятно</button>`);$('#ppOk').onclick=()=>US.close();return}
 US.sheet(`<div class="pic push"></div><div class="h2" style="margin-top:14px">${pet} будет тебе писать</div>
  <div class="sub" style="margin-top:10px">Когда проголодается, когда ${P()} о нём позаботил${S.me.g==='f'?'ся':'ась'}, когда у ${Pg()} пошёл снег, и если огонёк вот-вот погаснет.</div>
  <div class="pl"><div>Не больше 3 в день, ночью молчит</div><div>Тексты записок в уведомлениях не видны — только «записка от ${Pg()}»</div></div>
  <button class="btn dark" id="ppOk" style="margin-top:16px">Включить</button><button class="btn ghost" id="ppNo">Позже</button>`);
 $('#ppOk').onclick=async()=>{US.close();try{await CLOUD.enablePush();toast('Уведомления включены ✓')}catch(e){toast(e.message)}};$('#ppNo').onclick=()=>US.close()}
async function testPush(){try{if(Notification.permission!=='granted'){askPush(true);return}const r=await navigator.serviceWorker.ready;r.showNotification(S.pet.name||'SofLuv',{body:'Это тестовое уведомление. Всё работает',icon:'icons/icon-192.png'})}catch(e){toast('Уведомления не поддерживаются здесь')}}
return{askGeo,askPush,testPush,isIOS,standalone};})();
window.PERM=PERM;
