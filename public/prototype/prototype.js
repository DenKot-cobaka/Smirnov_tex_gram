/* =========================================================
   Иконки
   ========================================================= */
const sv=(d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const I={
  back:sv('<path d="M15 5l-7 7 7 7"/>'),
  spark:`<svg viewBox="0 0 24 24" fill="var(--primary)"><path d="M12 2.5c.7 4.9 2.6 6.8 7.5 7.5-4.9.7-6.8 2.6-7.5 7.5-.7-4.9-2.6-6.8-7.5-7.5 4.9-.7 6.8-2.6 7.5-7.5z"/></svg>`,
  sparkLine:sv('<path d="M12 3c.6 4.4 2.4 6.2 6.8 6.8-4.4.6-6.2 2.4-6.8 6.8-.6-4.4-2.4-6.2-6.8-6.8C9.6 9.2 11.4 7.4 12 3z"/>'),
  home:sv('<path d="M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>'),
  flat:sv('<path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20M15 10h3.5A1.5 1.5 0 0 1 20 11.5V20M3 20h18M8 8h4M8 12h4M8 16h4"/>'),
  doc:sv('<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>'),
  check:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>','stroke-width="2.6"'),
  tick:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>','stroke-width="2.2"'),
  plus:sv('<path d="M12 5v14M5 12h14"/>','stroke-width="2.2"'),
  warn:`<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 3l10 18H2z" fill="#F4C21B"/><path d="M12 10v5M12 17.6v.4" stroke="#1E2A33" stroke-width="2" stroke-linecap="round"/></svg>`,
  send:sv('<path d="M5 12h14M13 6l6 6-6 6"/>','stroke-width="2.2"'),
  star:`<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 17l-5.8 3.3 1.4-6.4L2.7 9.5l6.5-.7z"/></svg>`,
  mic:sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  cam:sv('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  vol:sv('<path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
  pause:`<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>`,
  end:`<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M3 14.5c5-5 13-5 18 0l-2.6 2.6-3.6-1.8v-2.6a12 12 0 0 0-5.6 0v2.6l-3.6 1.8z"/></svg>`,
  wifi:sv('<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19h.01"/><path d="M3 3l18 18" stroke="#E5634B"/>'),
  ext:sv('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  truck:sv('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  house:sv('<path d="M4 11l8-6.5 8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>'),
};

/* =========================================================
   Данные
   ========================================================= */
const VARIANTS=[
  {t:'2-комн., 54 м²',d:'Хорошёво',dl:'Хорошёво-Мнёвники',price:85000,school:400,m:92,floor:'3/9 эт.',addr:'ул. Генерала Глаголева, 10',sn:'Школа №1234',sr:'Рейтинг 4.7 · закреплена за домом',kg:'Детский сад «Солнышко»',kgd:650,kgs:'Есть места',full:91000,park:'✓',work:35,owner:'Ирина'},
  {t:'2-комн., 48 м²',d:'Митино',dl:'Митино',price:78000,school:600,m:88,floor:'5/12 эт.',addr:'Пятницкое ш., 21',sn:'Школа №2105',sr:'Рейтинг 4.5 · 7 минут пешком',kg:'Детский сад «Радуга»',kgd:400,kgs:'Есть места',full:84000,park:'✓',work:50,owner:'Олег'},
  {t:'3-комн., 62 м²',d:'Ясенево',dl:'Ясенево',price:89000,school:900,m:81,floor:'7/14 эт.',addr:'ул. Паустовского, 6',sn:'Школа №1980',sr:'Рейтинг 4.6',kg:'Детский сад «Ромашка»',kgd:300,kgs:'Очередь',full:95000,park:'лес',work:45,owner:'Марина'},
];
const AUTO=[
  {t:'2-комн., 52 м²',d:'Хорошёво',dl:'Хорошёво-Мнёвники',price:84000,school:300,m:94,floor:'4/9 эт.',addr:'ул. Маршала Тухачевского, 41',sn:'Школа №1234',sr:'Рейтинг 4.7',kg:'Детский сад «Солнышко»',kgd:500,kgs:'Есть места',full:90000,park:'✓',work:30,owner:'Павел'},
  {t:'2-комн., 50 м²',d:'Митино',dl:'Митино',price:76000,school:500,m:90,floor:'9/17 эт.',addr:'ул. Барышиха, 14',sn:'Школа №2105',sr:'Рейтинг 4.5',kg:'Детский сад «Радуга»',kgd:350,kgs:'Есть места',full:82000,park:'✓',work:48,owner:'Елена'},
  {t:'3-комн., 60 м²',d:'Хорошёво',dl:'Хорошёво-Мнёвники',price:89000,school:700,m:86,floor:'2/5 эт.',addr:'ул. Народного Ополчения, 9',sn:'Школа №1234',sr:'Рейтинг 4.7',kg:'Детский сад «Солнышко»',kgd:800,kgs:'Очередь',full:96000,park:'✓',work:33,owner:'Сергей'},
];
const RENT={'Хорошёво-Мнёвники':[74000,85000,110000,140000],'Митино':[62000,78000,98000,125000]};
const ZKU=[5000,6000,7500,9000];
const CARRIERS=[
  {n:'ГрузТранс',r:4.8,days:3,price:48000,x:'страховка',ins:1},
  {n:'Переезд-Юг',r:4.6,days:4,price:42000,x:'',ins:0},
  {n:'МувСервис',r:4.9,days:2,price:61000,x:'упаковка',ins:1},
];
const TICKETS=[
  {t:'Поезд 020С · 14 авг, 21:40 → 9:10',s:'Купе, 4 места рядом · 18 400 ₽',short:'поезд 020С',dep:'14 авг, 21:40',arr:'15 авг, 9:10',train:'020С Ростов → Москва, вагон 7',mode:'Поезд'},
  {t:'Самолёт SU 1131 · 15 авг, 7:15 → 9:20',s:'4 места · багаж включён · 22 600 ₽',short:'самолёт SU 1131',dep:'15 авг, 7:15',arr:'15 авг, 9:20',train:'SU 1131 Ростов → Москва',mode:'Самолёт'},
  {t:'Поезд 104В · 14 авг, 15:20 → 6:05',s:'Плацкарт · 9 800 ₽',short:'поезд 104В',dep:'14 авг, 15:20',arr:'15 авг, 6:05',train:'104В Ростов → Москва, вагон 3',mode:'Поезд'},
];
const ACTIVITIES={
  robo:{t:'Робототехника',age:'7–11 лет',when:'вт, чт · 17:00',where:'ул. Мнёвники, 5 · 300 м',price:'4 000 ₽/мес · пробное бесплатно',ag:'Подходит по интересам Даши: техника, конструкторы. Рядом со школой — можно забирать сразу после уроков',kid:'Даша',cat:'Кружки',dist:'300 м',sub:'7–11 лет · пробное бесплатно'},
  foot:{t:'Футбол',age:'6–12 лет',when:'вт, чт · 18:30',where:'стадион «Труд» · 600 м',price:'3 500 ₽/мес · пробное бесплатно',ag:'Даша любит футбол — в секции есть смешанная группа её возраста',kid:'Даша',cat:'Секции',dist:'600 м',sub:'6–12 лет · вт, чт'},
  umka:{t:'Развивающий центр «Умка»',age:'3–4 года',when:'пн–пт · 10:00',where:'ул. Генерала Глаголева, 14 · 300 м',price:'6 000 ₽/мес',ag:'Группы по утрам — удобно до садика, рядом с домом',kid:'Миша',cat:'Кружки',dist:'300 м',sub:'3–4 года · по утрам'},
  pool:{t:'Бассейн для малышей',age:'3–6 лет',when:'сб, вс · 11:00',where:'ФОК «Хорошёво» · 800 м',price:'2 800 ₽/мес',ag:'Занятия с родителем в выходные — хороший способ освоиться вместе',kid:'Миша',cat:'Секции',dist:'800 м',sub:'3–6 лет · выходные'},
};
const DOCS={
  act:{t:'Акт приёма-передачи',s:'PDF · 15 авг · 9 фото'},
  contract:{t:'Договор аренды',s:'PDF · подписан 1 авг'},
  tickets:{t:'Билеты на поезд 020С',s:'4 билета · 14 авг'},
  egrn:{t:'Выписка ЕГРН',s:'PDF · проверена агентом'},
};
const INFO={
  talk:['Как начать разговор','Сценарий на 10 минут: расскажите о переезде спокойно, в удобный момент. Начните с того, что останется неизменным — семья, любимые вещи, питомец. Дайте ребёнку задать вопросы и пообещайте, что он поучаствует в выборе.'],
  tale:['Сказка о переезде','Короткая история про лисёнка, который переехал в новый лес и нашёл там друзей. Читать вместе — 5 минут. После чтения спросите, что больше всего понравилось лисёнку на новом месте.'],
  game:['Игра «Моя новая комната»','Ребёнок сам выбирает, что возьмёт с собой, и рисует план новой комнаты. Так переезд становится его проектом, а не решением взрослых.'],
  faq:['Частые вопросы детей','«А мои друзья?» — договоритесь о видеозвонках. «А если в новой школе меня не примут?» — расскажите про кружки, где легко познакомиться. «А можно взять все игрушки?» — да, вместе выберите коробку «самое важное».'],
  khor:['Хорошёво-Мнёвники','Совпадение с анкетой 92%. Школа №1234 в 5 минутах, 4 детских сада, 2 парка. До работы ~35 минут. Аренда 2-комн. ≈ 85 тыс ₽.'],
  mit:['Митино','Совпадение с анкетой 88%. Школа в 7 минутах, 3 детских сада, парк у реки. До работы ~50 минут. Аренда 2-комн. ≈ 78 тыс ₽.'],
  schoolMove:['Заявление о переводе в школу','Где взять: школа №1234 или Госуслуги → «Запись в школу». Понадобятся паспорт родителя, свидетельство о рождении и договор аренды как подтверждение адреса.'],
  reg:['Регистрация по месту пребывания','Подаётся через Госуслуги после заезда. Нужно согласие собственника — агент подготовит шаблон письма для Ирины.'],
  internet:['Интернет','В доме 3 провайдера: тарифы от 500 ₽/мес, подключение через 1–2 дня. Агент сравнил скорость и отзывы соседей.'],
  master:['Мастер на час','Сантехник, электрик, сборка мебели. Выезд в день обращения, от 1 200 ₽ за час.'],
  uk:['Управляющая компания','ГБУ «Жилищник» района Хорошёво-Мнёвники. Телефон диспетчерской: +7 495 000-00-00. Часы приёма: пн–пт 9:00–18:00.'],
  boxes:['Вывоз коробок','Заберём картон и упаковку после переезда. От 1 500 ₽, в удобное время.'],
  route:['Маршрут до квартиры','45 минут от Казанского вокзала: метро до «Полежаевской», дальше 10 минут пешком.'],
  routeWork:['Маршрут до работы','35 минут: 10 минут пешком до метро «Народное Ополчение», дальше 25 минут на метро до «Полежаевской».'],
  notif:['Уведомления','Пуш о новых вариантах — включено\nНапоминания о шагах — включено\nПисьма о подписке — включено'],
  agentAbout:['Как работает агент','Агент — AI-помощник внутри приложения. Он опирается на вашу анкету и открытые данные: цены аренды, рейтинги школ, транспорт. Решения всегда за вами — агент только подсказывает и экономит время.'],
  support:['Поддержка','Напишите нам в чат — отвечаем в течение 10 минут, ежедневно с 8:00 до 23:00.'],
};

/* =========================================================
   Состояние
   ========================================================= */
const fresh=()=>({
  plus:false,
  s1:{kid:0,city:0,district:0,budget:0},
  s2:{add:0,compare:0,view:0,check:0},
  s3:{docs:0,tickets:0,cargo:0,transfer:0,accept:0,adapt:0},
  variants:[],sort:'m',vi:0,
  district:'Хорошёво-Мнёвники',rooms:2,budget:90000,
  carrier:'ГрузТранс',carrierTry:0,carrierSort:'price',booked:null,
  booking:{fmt:'live',date:'25 октября',time:'18:00'},
  ticket:{...TICKETS[0],num:'7012 3456 7890'},ticketPick:0,
  load:12,deliver:15,
  move:{from:'Ростов-на-Дону',to:'Москва',when:'Август 2027'},
  profile:{move:'Ростов-на-Дону → Москва · август 2027',who:'2 взрослых · дети 8 и 3 года · кот',home:'2 комнаты · до 90 000 ₽',work:'м. Полежаевская',near:'Школа, сад, парк, метро',special:''},
  cityTab:'Сводка',kid:'Даша',kidCat:'Все',tdir:'to',
  chat:null,photos:{m:2,f:4,d:3},plan:'month',tariff:'month',
  qOpen:true,docSeg:'files',uploads:[],guide:'Всё',people:'Все',
  liked:{pool:1,chess:-1},quest:0,joined:{},mood:3,signedIn:false,hasPlan:false,
  smsCode:'4821',needs:['Школа','Детский сад'],districtPicked:false,failed:[],calMode:'load',ticketSet:false,dealLeft:0,
});
const PLAN_STORE='pereezd-session';
let st=fresh(),otherMoves=[],startingAnother=false;
try{
  const saved=JSON.parse(sessionStorage.getItem(PLAN_STORE));
  if(saved?.plan)st={...fresh(),...saved.plan};
  if(Array.isArray(saved?.otherMoves))otherMoves=saved.otherMoves;
}catch{}
function savePlans(){
  const withoutUploads=({inspectionUploads,...plan})=>plan;
  try{sessionStorage.setItem(PLAN_STORE,JSON.stringify({plan:withoutUploads(st),otherMoves:otherMoves.map(withoutUploads)}))}catch{}
}
const done=v=>v===1||v==='skip';
const cnt=o=>Object.values(o).filter(done).length;
const S1=['kid','city','district','budget'],S2=['add','compare','view','check'],S3=['docs','tickets','cargo','transfer','accept'];
const allDone=(o,keys)=>keys.every(k=>done(o[k]));
const pct=(o,keys)=>count(o,keys)/keys.length*100;
const count=(o,keys)=>keys.filter(k=>done(o[k])).length;
const plur=(n,a,b,c)=>{const m=n%10,h=n%100;return n+' '+(m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c)};
const MONTHS=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const money=n=>n.toLocaleString('ru-RU').replace(/[  ]/g,' ');
/* демо-данные: только для быстрого перехода по экранам, в обычном сценарии список пуст, пока пользователь сам не добавит */
const curVar=()=>{return st.variants[Math.min(st.vi,st.variants.length-1)]||{...VARIANTS[0]}};
/* варианты, которые попадут в сравнение: выбранные бесплатно или все (Семья+ / не больше 3) */
const cmpList=()=>{const sel=(st.cmp||[]).map(i=>st.variants[i]).filter(Boolean);return sel.length>=2?sel:st.variants};
const EXTRA=[
  {t:'2-комн., 51 м²',d:'Хорошёво',dl:'Хорошёво-Мнёвники',price:83000,school:450,m:85,addr:'ул. Живописная, 8',work:38,park:'✓'},
  {t:'2-комн., 56 м²',d:'Митино',dl:'Митино',price:80000,school:350,m:87,addr:'ул. Митинская, 33',work:52,park:'✓'},
  {t:'1-комн., 42 м²',d:'Хорошёво',dl:'Хорошёво-Мнёвники',price:72000,school:500,m:78,addr:'ул. Куусинена, 4',work:40,park:'—'},
  {t:'3-комн., 70 м²',d:'Ясенево',dl:'Ясенево',price:95000,school:600,m:80,addr:'Новоясеневский пр., 12',work:47,park:'лес'},
];

function currentHome(){
  if(allDone(st.s3,S3)) return 'W65';
  if(allDone(st.s2,S2)) return (st.s3.cargo===.5)?'W82':'W64';
  if(allDone(st.s1,S1)) return 'W63';
  if(Object.values(st.s1).some(v=>v)) return 'W86';
  return 'W10';
}

/* =========================================================
   UI-хелперы
   ========================================================= */
const H=(title,o={})=>{
  const back=o.back!==false, agent=o.agent!==false;
  const right=o.right!==undefined?o.right:(agent?`<button class="rb" data-go="W47" aria-label="Спросить агента">${I.spark}</button>`:'<span></span>');
  return `<div class="top">${back?`<button class="rb" data-act="back" aria-label="Назад">${I.back}</button>`:'<span></span>'}<div class="ttl">${escapeHtml(title)}</div>${right}</div>`;
};
const TABS=[['plan','План',I.home],['flat','Жильё',I.flat],['docs','Документы',I.doc],['agent','Агент',I.sparkLine],['prof','Профиль',I.user]];
const tabbar=a=>`<nav class="tabs" aria-label="Основная навигация">${TABS.map(([k,l,ic])=>`<button class="tab ${k===a?'on':''}" data-act="tab" data-a="${k}" ${k===a?'aria-current="page"':''}><span class="ic">${ic}</span>${l}</button>`).join('')}</nav>`;

const statusIndicators=sv('<path d="M2 15v2m3-5v5m3-8v8m3-11v11M15 10a6 6 0 0 1 8 0m-6 2a3 3 0 0 1 4 0m-2 2h.01"/>')+
  sv('<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4"/><rect x="4" y="9" width="13" height="6" rx=".7" fill="currentColor" stroke="none"/>');
function page({top='',body='',foot='',tab=null,cls='',status=true,raw=false}){
  return `<div class="screen ${tab?'has-tabs':''} ${cls}">${status?`<div class="status" aria-hidden="true"><span class="clock">9:41</span><span class="isl" aria-hidden="true"></span><span class="status-icons" aria-hidden="true">${statusIndicators}</span></div>`:''}${top}${raw?body:`<div class="body">${body}</div>`}${foot?`<div class="foot">${foot}</div>`:''}${tab?tabbar(tab):''}</div>`;
}
const ART_DIR='illustrashion/editorial-full-bleed/';
const media=(path,cls='media')=>path?`<img class="${cls}" src="${path}" alt="">`:'';
const ACTIVITY_IMAGES={robo:ART_DIR+'png/robotics.png',foot:'illustrashion/activities/football.png',umka:'illustrashion/activities/early-learning.jpg',pool:'illustrashion/activities/pool.jpg',run:'illustrashion/activities/running.jpg',chess:'illustrashion/activities/chess.jpg'};
const activityThumb=key=>media(ACTIVITY_IMAGES[key],'media-thumb activity-thumb');
const APARTMENT_IMAGE='illustrashion/editorial-scenes/apartment.webp';
const apartmentImage=(variant,cls)=>media(variant.addr===VARIANTS[0].addr?APARTMENT_IMAGE:'',cls);
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=(label,attrs='',kind='')=>`<button class="btn ${kind}" ${attrs}>${label}</button>`;
const L=(label,attrs='')=>`<button class="link" ${attrs}>${label}</button>`;
const AG=(text,title='Агент')=>`<div class="agent"><div class="ah">✦ ${title}</div>${text}</div>`;
const BAR=p=>`<div class="bar"><i style="width:${p}%"></i></div>`;
const F=(label,val='',ph='',attrs='')=>`<label class="field"><span class="lbl">${label}</span><input class="in" value="${escapeHtml(val)}" placeholder="${ph}" ${attrs}></label>`;
const CH=(items,on=[],o={})=>`<div class="chips ${o.cls||''}" ${o.single?'data-single':''} ${o.attrs||''}>${items.map(i=>{const [label,a]=Array.isArray(i)?i:[i,''];return `<button class="chip ${o.sm?'sm':''} ${o.beige?'beige':''} ${on.includes(label)?'on':''}" data-tg ${a}>${label}</button>`}).join('')}</div>`;
const CHK=(t,s='',on=false,more='')=>`<button class="chk ${on?'on':''}" data-chk><span class="box">${I.check}</span><span class="grow stack"><span class="t">${t}</span>${s?`<span class="s">${s}</span>`:''}</span>${more}</button>`;
const CHK2=(t,s,on,key)=>`<div class="chk ${on?'on':''}"><button class="box" data-chkbox aria-label="Отметить «${t}»">${I.check}</button><button class="grow stack" style="text-align:left" data-act="info" data-a="${key}"><span class="t">${t}</span><span class="s">${s}</span></button><button class="more" data-act="info" data-a="${key}">Подробнее ›</button></div>`;
const KV=(rows)=>`<div class="list">${rows.map(r=>`<div class="li ${r[2]||''}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>`;
const SEG=(items,on,act)=>`<div class="seg" data-single>${items.map(([k,l])=>`<button class="${k===on?'on':''}" data-act="${act}" data-a="${k}">${l}</button>`).join('')}</div>`;
const more=(t='Подробнее')=>`<span class="more">${t} ›</span>`;
const stepRow=(title,description,action,value,attrs)=>`<button class="card row step" ${attrs}>
  <span class="stack grow"><span class="t">${title}</span><span class="s">${escapeHtml(value==='skip'?'Пропущено':description)}</span>${value&&value!=='skip'?BAR(value*100):''}</span>
  ${more(value==='skip'?'Вернуться':action)}</button>`;
const mapPh=(cap,h=150,spots=[[120,70,46,'var(--primary)'],[230,100,38,'var(--accent)']])=>`<div class="map" style="height:${h}px"><svg viewBox="0 0 358 ${h}" preserveAspectRatio="xMidYMid slice">
  <rect width="358" height="${h}" fill="#EEF2EC"/>
  <path d="M-10 ${h*.7} C80 ${h*.55} 160 ${h*.9} 370 ${h*.6}" stroke="#CFE0EE" stroke-width="14" fill="none"/>
  <g stroke="#fff" stroke-width="5"><path d="M0 ${h*.3}H358M0 ${h*.55}H358M90 0V${h}M200 0V${h}M300 0V${h}"/></g>
  <g stroke="#fff" stroke-width="2.5"><path d="M0 ${h*.15}H358M45 0V${h}M150 0V${h}M250 0V${h}M0 ${h*.85}H358"/></g>
  <rect x="160" y="${h*.6}" width="70" height="${h*.3}" rx="8" fill="#D6E8CF"/>
  ${spots.map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('')}
  </svg>${cap?`<div class="cap">${cap}</div>`:''}</div>`;

/* =========================================================
   Главная (W10 / W86 / W63 / W64 / W82 / W65)
   ========================================================= */
const S1N={kid:['Разговор с ребёнком','Подготовьте ребёнка к переезду — сценарий на 10 минут','W11'],city:['Город','Сводка агента по Москве: цены, транспорт, школы','W12'],district:['Район','Город выбран: Москва. Осталось выбрать район и посчитать бюджет','W13'],budget:['Бюджет','Район выбран: '+'{d}'+'. Осталось посчитать бюджет','W14']};
const S2N={add:['Добавить варианты','Подготовка готова: {d}, бюджет до {b} ₽','W16'],compare:['Сравнить и выбрать','Вариантов в списке: {n}. Агент сравнит их по вашей анкете','W18'],view:['Просмотр','Запишитесь на просмотр — лично или по видеозвонку','W24'],check:['Проверить договор','Квартира выбрана. Проверьте собственника и договор','W27']};
const S3N={docs:['Документы','Квартира выбрана, договор проверен. Дальше — подготовка к дороге','W30'],tickets:['Билеты','Документы собраны. Добавьте билеты — агент подстроит перевозку и трансфер','W76'],cargo:['Перевозка вещей','Выберите дату и перевозчика','W78'],transfer:['Трансфер','Вещи в пути. Закажите трансфер до вокзала и от вокзала','W34'],accept:['Приёмка и акт','Сфотографируйте квартиру до заселения — соберём акт','W35']};
const nextKey=(o,keys)=>keys.find(k=>!done(o[k]));
function heroFor(id){
  if(id==='W10') return {ov:'Начните здесь',t:'Этап 1 · Подготовка',x:'Город, район и бюджет — около 15 минут',cta:'Начать',go:'W11'};
  if(id==='W65') return {ov:'Переезд завершён',t:'Вы заселились в Москве',x:'Все этапы пройдены, акт — во вкладке «Документы». Помочь освоиться на новом месте?',cta:'Помочь освоиться',go:'W36'};
  let set,keys,n,stage;
  if(id==='W86'){set=st.s1;keys=S1;n=S1N;stage=1}
  else if(id==='W63'){set=st.s2;keys=S2;n=S2N;stage=2}
  else {set=st.s3;keys=S3;n=S3N;stage=3}
  const k=nextKey(set,keys)||keys[0];
  let [t,x,go]=n[k];
  x=x.replace('{d}',st.district).replace('{b}',money(st.budget)).replace('{n}',st.variants.length||3);
  if(k==='docs'&&st.dealLeft>0){x='Квартира выбрана, но в договоре не проверено: '+plur(st.dealLeft,'пункт','пункта','пунктов')+'. Дальше — подготовка к дороге'}
  if(k==='cargo'&&st.s3.cargo===.5){x='Дата выбрана: загрузка 12 авг, доставка 15 авг. Осталось выбрать перевозчика';go='W31'}
  if(k==='district'&&st.s1.district===.5){go='W13'}
  if(k==='add'&&st.variants.length){go='W18'}
  return {ov:'Вы остановились здесь',t:`Этап ${stage} · ${t}`,x,cta:'Продолжить',go};
}
function soonFor(id){
  return ({
    W10:['Скоро','14 августа — переезд, до него 3 месяца',''],
    W86:['Скоро','1 июня — выбрать район, чтобы успеть с жильём','data-go="W13"'],
    W63:['Новое','3 свежих объявления в районе '+st.district,'data-act="autopick"'],
    W64:['Скоро','1 августа — заселение по договору','data-act="doc" data-a="contract"'],
    W82:['Скоро','14 августа — поезд 020С, отправление 21:40','data-go="W76"'],
    W65:['Уведомление','Как вы освоились на новом месте?','data-go="W49"'],
  })[id];
}
function home(id){
  const h=heroFor(id), [so,sx,sa]=soonFor(id);
  const stage=(n,t,s,go,set,keys)=>{const c=count(set,keys),all=c===keys.length;return `<button class="card stage" data-go="${go}"><div class="row"><span class="t">${n}. ${t}</span>${more('Открыть')}</div><div class="row"><span class="s">${s}</span><span class="cnt">${all?'Готово':c+' из '+keys.length}</span></div>${c?BAR(pct(set,keys)):''}</button>`};
  const agentNote=id==='W10'?AG('Этапы можно проходить в любом порядке — откройте любой выше'):id==='W65'?AG('Адаптация — по желанию: гид по району, занятия для детей, бытовые услуги'):'';
  return page({tab:'plan',
    top:`<div class="homebar"><button class="pill" data-act="sheet" data-a="W80"><span>${escapeHtml(`${st.move.from} → ${st.move.to} · ${st.move.when.split(' ')[0].toLowerCase()}`)}</span> <small>▾</small></button><button class="rb" data-go="W47" aria-label="Агент">${I.spark}</button></div>`,
    body:`<h1 class="h1">План переезда</h1>
      <div class="hero"><div class="ov">${h.ov}</div><div class="ht">${h.t}</div><div class="hx">${h.x}</div>${B(h.cta,`data-go="${h.go}"`,'acc')}</div>
      <${sa?'button':'div'} class="card row notice" ${sa}><div class="stack grow"><span class="xs" style="font-weight:700;letter-spacing:.3px">${so}</span><span style="font:600 12.5px Inter">${sx}</span></div>${sa?'<span style="font-size:18px">›</span>':''}</${sa?'button':'div'}>
      <div class="sec">Все этапы — можно открыть любой</div>
      ${stage(1,'Подготовка','Город, район, бюджет','W72',st.s1,S1)}
      ${stage(2,'Подбор жилья','Варианты, просмотры, договор','W73',st.s2,S2)}
      ${stage(3,'Переезд и адаптация','Документы, дорога, приёмка','W74',st.s3,S3)}
      ${agentNote}`});
}

/* =========================================================
   Экраны
   ========================================================= */
const SCR={};
const def=(id,map,name,render,mount)=>SCR[id]={id,map,name,render,mount};

/* ---------- Карта 0: вход ---------- */
def('W01',0,'Лендинг (веб)',()=>page({
  top:'<div class="top landing-nav"><span>Переезд</span></div>',
  body:`<h1 class="h1 display">Переезд в другой город — без хаоса</h1>
    <div class="card s">Город, район, жильё, перевозка и жизнь на новом месте — в одном приложении с AI-агентом</div>
    <div class="editorial-interlude"></div>
    <div class="grid2">${[['Район под вас','Сравнит районы по вашим критериям',I.house],['Жильё с любых сайтов','Соберёт и сравнит объявления',I.flat],['Переезд по плану','Документы, перевозка, трансфер',I.truck],['Жизнь на новом месте','Врачи, кружки, сообщества, быт',I.user]].map(([t,s,ic])=>`<div class="card" style="padding:14px"><div class="thumb" style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--primary)">${ic.replace('<svg','<svg width="18" height="18"')}</div><div class="t mt8" style="font-size:13.5px">${t}</div><div class="xs mt4">${s}</div></div>`).join('')}</div>
    <div class="card notice" style="font:500 14px/20px Inter">Переезжаете с детьми? Подскажем школы и сады рядом</div>
    <div class="spacer"></div>
    <div class="xs center" style="padding:0 12px">Весь путь можно пройти бесплатно. Семья+ экономит время: автоподбор и проверка</div>`,
  foot:B('Спланировать переезд','data-go="W02"')+L('Войти','data-go="W04"')}));

def('W02',0,'Онбординг 1/2',()=>page({
  top:`<div class="top"><span></span><button class="link" data-go="W05">Пропустить</button><span></span></div>`,
  body:`<h1 class="h1 display">Весь переезд — в одном плане</h1>
    <div class="editorial-interlude"><span class="onboarding-dots" aria-hidden="true"><i></i><i></i></span></div>
    <div class="card s">Агент соберёт информацию о городе, сравнит квартиры с разных сайтов и напомнит о документах</div>
    <div class="spacer"></div>
    `,
  foot:B('Далее','data-go="W03"')}));

def('W03',0,'Онбординг 2/2 · условия',()=>page({
  top:`<div class="top"><span></span><button class="link" data-go="W05">Пропустить</button><span></span></div>`,
  body:`<h1 class="h1">Как это работает</h1>
    <div class="card s" style="color:var(--ink)">Переезд разбит на 3 этапа. Открывайте любой, когда будете готовы</div>
    ${[['Подготовка','Город, район, бюджет'],['Подбор жилья','Варианты с любых сайтов, сравнение, просмотры'],['Переезд','Билеты, перевозка, приёмка квартиры']].map(([t,s],i)=>`<div class="card row" style="justify-content:flex-start"><span style="width:32px;height:32px;border-radius:9px;background:var(--primary);color:#fff;display:grid;place-items:center;font:700 14px Inter;flex:none">${i+1}</span><div class="stack"><span class="t">${t}</span><span class="s">${s}</span></div></div>`).join('')}
    ${AG('Анкет не будет: спрошу только то, что нужно, и тогда, когда это нужно')}
    <div class="spacer"></div>
    <div class="row" style="justify-content:center;gap:6px"><i style="width:6px;height:6px;border-radius:3px;background:var(--dash)"></i><i style="width:22px;height:6px;border-radius:3px;background:var(--accent)"></i></div>`,
  foot:B('Начать','data-go="W05"')+L('У меня есть аккаунт — войти','data-go="W04"')}));

def('W05',0,'Регистрация',()=>page({
  top:H('',{agent:false}),
  body:`<h1 class="h1">Регистрация</h1>
    ${F('Как к вам обращаться','','Имя','id="rname" autocomplete="given-name"')}
    ${F('Телефон или почта','','+7 900 000-00-00','id="rphone" inputmode="tel"')}
    <button class="chk mt4" data-chk id="ragree"><span class="box">${I.check}</span><span class="s" style="color:var(--ink)">Принимаю условия использования и согласен на обработку данных</span></button>
    <div class="errtxt" id="rerr" hidden></div>`,
  foot:B('Продолжить','data-act="register"')+L('Уже есть аккаунт? Войти','data-go="W04" data-replace')}),
  el=>{el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{i.classList.remove('err');el.querySelector('#rerr').hidden=true}));el.querySelector('#ragree').addEventListener('click',()=>{el.querySelector('#rerr').hidden=true})});

def('W04',0,'Вход',()=>page({
  top:H('',{agent:false}),
  body:`<h1 class="h1">Вход</h1>
    <div class="card s" style="color:var(--ink)">Пришлём код по СМС или на почту</div>
    ${F('Телефон или почта','','+7 900 000-00-00','id="lphone" inputmode="tel"')}
    <div class="errtxt" id="lerr" hidden></div>`,
  foot:B('Получить код','data-act="login"')+L('Нет аккаунта? Зарегистрироваться','data-go="W05" data-replace')}));

const otp=(err)=>page({
  top:H('',{agent:false}),
  body:`<h1 class="h1">Введите код</h1>
    <div class="card s" style="color:var(--ink)">Код для входа в прототип: <strong>${st.smsCode}</strong></div>
    <div class="row" style="justify-content:flex-start;gap:8px" id="otp">${[0,1,2,3].map(i=>`<input class="in ${err?'err':''}" style="width:58px;height:58px;text-align:center;font:700 22px Inter;padding:0" maxlength="1" inputmode="numeric" aria-label="Цифра ${i+1}" value="${err?('4822'[i]):''}" data-i="${i}">`).join('')}</div>
    ${err?`<div class="errtxt">Код не подошёл. Проверьте цифры и введите снова</div>`:`<div class="xs" id="resend">Отправить снова через 0:59</div>`}`,
  foot:(err?L('Отправить код ещё раз','data-act="resend"'):'')+B('Подтвердить','data-act="otp"')});
const otpMount=(el,err)=>{
  const ins=[...el.querySelectorAll('#otp input')];
  ins.forEach((inp,i)=>{
    inp.addEventListener('input',()=>{inp.value=inp.value.replace(/\D/g,'').slice(-1);ins.forEach(x=>x.classList.remove('err'));if(inp.value&&ins[i+1])ins[i+1].focus();if(ins.every(x=>x.value))ACT.otp()});
    inp.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!inp.value&&ins[i-1])ins[i-1].focus()});
  });
  if(!err){
    setTimeout(()=>ins[0]&&ins[0].focus({preventScroll:true}),350);
    let s=59;const t=setInterval(()=>{const r=el.querySelector('#resend');if(!r||!el.isConnected)return clearInterval(t);s--;if(s<=0){clearInterval(t);r.outerHTML=L('Отправить код ещё раз','data-act="resend"')}else r.textContent='Отправить снова через 0:'+String(s).padStart(2,'0')},1000);
    setTimeout(()=>push('СМС · сейчас','Ваш код для входа: '+st.smsCode,()=>{ins.forEach((x,i)=>x.value=st.smsCode[i]);setTimeout(()=>ACT.otp(),250)}),900);
  }
};
def('W06',0,'Код из СМС',()=>otp(false),el=>otpMount(el,false));
def('W07',0,'Код — ошибка',()=>otp(true),el=>otpMount(el,true));

def('W08',0,'Новый переезд',()=>page({
  top:H('Новый переезд'),
  body:`<div class="t">Куда переезжаете?</div>
    ${F('Откуда',st.move.from,'Город','id="mfrom"')}
    ${F('Куда',st.move.to,'Город','id="mto"')}
    ${F('Когда',st.move.when,'Месяц и год','id="mwhen"')}
    ${CH(['Ещё не знаю'],[],{sm:true,attrs:'data-act-tg="nowhen"'})}
    ${AG('Этого достаточно, чтобы построить план. Остальное спрошу по ходу — когда это повлияет на подбор')}`,
  foot:B('Построить план','data-act="buildPlan"')}));

['W10','W86','W63','W64','W82','W65'].forEach(id=>{
  const names={W10:'Главная · первый вход',W86:'Главная · продолжить подготовку',W63:'Главная · этап 1 готов',W64:'Главная · этап 2 готов',W82:'Главная · продолжить перевозку',W65:'Главная · переезд завершён'};
  const maps={W10:0,W86:1,W63:2,W64:3,W82:0,W65:3};
  def(id,maps[id],names[id],()=>home(id));
});

/* W80 — шторка «Мои переезды» */
const SHEETS={};
SHEETS.W80={map:0,name:'Мои переезды (шторка)',html:()=>`<div class="h2" style="font-size:20px;margin-bottom:6px">Мои переезды</div>
  <div class="card row"><div class="stack"><span class="t">${escapeHtml(st.move.from)} → ${escapeHtml(st.move.to)}</span><span class="xs">${escapeHtml(st.move.when)}</span></div><span class="badge soft">Выбран</span></div>
  ${otherMoves.map(({move},index)=>`<button class="card row" data-act="switchMove" data-a="${index}"><span class="stack"><span class="t">${escapeHtml(move.from)} → ${escapeHtml(move.to)}</span><span class="xs">${escapeHtml(move.when)}</span></span>${more('Открыть')}</button>`).join('')}
  <button class="card center" style="border:1.5px dashed var(--dash);font:600 14px Inter" data-act="newMove">+ Новый переезд</button>
  <div class="xs" style="padding:2px">У каждого переезда свой план, документы и прогресс</div>`};

/* ---------- Агент ---------- */
def('W52',0,'Агент · знакомство',()=>page({tab:'agent',
  top:H('Агент',{back:false,right:`<button class="rb" data-act="info" data-a="agentAbout" aria-label="Как работает агент" style="font:700 15px Inter">i</button>`}),
  body:`<div class="card"><div class="t">Ваш помощник по переезду</div><div class="s">Отвечает на вопросы о городе, сравнивает районы и квартиры, считает бюджет и напоминает о делах. Советы строятся на вашей анкете</div></div>
    ${['Подберёт район под вас','Сравнит квартиры с разных сайтов','Посчитает полную стоимость'].map(t=>`<div class="card row" style="justify-content:flex-start;gap:10px"><span style="color:var(--primary);width:18px">${I.tick}</span><span class="t" style="font-size:14px">${t}</span></div>`).join('')}
    <button class="card" data-go="W55"><div class="row"><span class="t">Агент учитывает вашу анкету</span>${more('Изменить')}</div><div class="s mt4">Москва · август · 2 детей · до ${money(st.budget)} ₽</div></button>`,
  foot:B('Задать вопрос агенту','data-go="W47"')}));

def('W55',0,'Что знает агент',()=>{const p=st.profile;const rows=[['move','Переезд'],['who','Кто переезжает'],['home','Жильё и бюджет'],['work','Работа'],['near','Что важно рядом'],['special','Особые потребности']];const filled=rows.filter(r=>p[r[0]]).length;return page({
  top:H('Что знает агент'),
  body:`<div class="card"><div class="s" style="color:var(--ink)">Агент спрашивает по одному вопросу, когда это нужно. Ответы необязательны, но делают подбор точнее</div><div class="row mt8"><span style="font:700 11.5px Inter">Чем больше агент знает, тем точнее подбор</span></div><div class="mt4">${BAR(filled/rows.length*100)}</div></div>
    ${rows.map(([k,t])=>`<button class="card" data-act="edit" data-a="${k}"><div class="row"><span class="t">${t}</span>${more(p[k]?'Изменить':'Добавить')}</div><div class="s mt4">${escapeHtml(p[k]||'Например: аллергия, коляска, нужен первый этаж')}</div></button>`).join('')}`,
  foot:B('Готово','data-act="back"')})});

def('W47',0,'Агент · чат',()=>{
  if(!st.chat) st.chat=[['me','Какой район лучше для нас?'],['ai','Под вашу анкету подходят Хорошёво-Мнёвники и Митино: школы и сады в 5–10 минутах пешком, парки рядом, до работы 35–50 минут. Что сделать дальше?'],['acts']];
  return page({tab:'agent',
  top:H('Агент',{right:`<button class="rb" data-act="info" data-a="agentAbout" aria-label="Как работает агент">${I.spark}</button>`}),
  body:`<button class="card row" data-go="W55" style="padding:10px 14px"><span class="xs" style="color:var(--ink)">Учитываю: Москва · август · 2 детей · до ${money(st.budget)} ₽</span><span class="more">Изменить</span></button>
    <div class="msgs" id="msgs">${st.chat.map(chatItem).join('')}</div>`});},
  el=>{
    const comp=document.createElement('div');comp.className='compose';
    comp.innerHTML=`<input id="chatin" aria-label="Спросите агента" placeholder="Спросите агента…" autocomplete="off"><button data-act="send" aria-label="Отправить">${I.send}</button>`;
    el.insertBefore(comp,el.querySelector('.tabs'));
    comp.querySelector('input').addEventListener('keydown',e=>{if(e.key==='Enter')ACT.send()});
    const b=el.querySelector('.body');if(st.chat.length>3)b.scrollTop=b.scrollHeight;
  });
function chatItem(m){
  if(m[0]==='acts') return `<div class="stack" style="gap:6px">${[['Показать на карте','W53'],['Сравнить районы','W54'],['Посчитать бюджет','W14']].map(([t,g])=>`<button class="actrow" data-go="${g}">${t}<span>→</span></button>`).join('')}</div>`;
  if(m[0]==='typing') return `<div class="msg ai typing"><i></i><i></i><i></i></div>`;
  return `<div class="msg ${m[0]}">${escapeHtml(m[1])}</div>`;
}

def('W53',0,'Агент · ответ «на карте»',()=>page({tab:'agent',
  top:H('Агент',{agent:false}),
  body:`<div class="msg me">Показать на карте</div>
    <div class="msg ai">Отметил районы, которые подходят вашей анкете. Цвет — насколько подходит</div>
    ${mapPh('Карта: 2 района выделены',140)}
    <button class="card" data-act="info" data-a="khor"><div class="row"><span class="t">Хорошёво-Мнёвники</span>${more()}</div><div class="s mt4">Совпадение 92% · школа 5 мин</div></button>
    <button class="card" data-act="info" data-a="mit"><div class="row"><span class="t">Митино</span>${more()}</div><div class="s mt4">Совпадение 88% · школа 7 мин</div></button>`,
  foot:B('Сравнить эти районы','data-go="W54"')}));

def('W54',0,'Агент · сравнение районов',()=>page({tab:'agent',
  top:H('Агент',{agent:false}),
  body:`<div class="msg me">Сравнить районы</div>
    <div class="tbl" style="--n:2"><div class="tr th"><span></span><span>Хорошёво</span><span>Митино</span></div>
      ${[['Аренда 2-комн.','≈ 85 тыс','≈ 78 тыс'],['Школы рядом','3','2'],['Детские сады','4','3'],['Парки','2','1'],['До работы','35 мин','50 мин']].map(r=>`<div class="tr"><span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span></div>`).join('')}</div>
    ${AG('Для вас лучше Хорошёво: дороже на 7 000 ₽, но до работы на 15 минут быстрее и больше школ рядом')}`,
  foot:B('Посчитать бюджет для Хорошёво','data-act="dist" data-a="Хорошёво-Мнёвники"')}));

/* ---------- Документы ---------- */
def('W62',0,'Документы',()=>{const files=[...Object.entries(DOCS).map(([k,d])=>({k,...d})),...st.uploads];const seg=st.docSeg;return page({tab:'docs',
  top:H('Документы',{back:false,agent:false}),
  body:`${SEG([['files','Файлы'],['lists','Чек-листы']],seg,'docSeg')}
    ${seg==='files'?files.map(f=>`<button class="card row" data-act="doc" data-a="${f.k}"><div class="stack"><span class="t">${escapeHtml(f.t)}</span><span class="s">${f.s}</span></div>${more('Открыть')}</button>`).join(''):''}
    ${seg==='files'?'<div class="sec">Чек-листы</div>':''}
    <button class="card row" data-go="W25"><div class="stack"><span class="t">Просмотр квартиры</span><span class="s">Проверено 2 из 6</span></div>${more('Открыть')}</button>
    <button class="card row" data-go="W35"><div class="stack"><span class="t">Приёмка квартиры</span><span class="s">Проверено 3 из 4</span></div>${more('Открыть')}</button>
    <div class="spacer"></div>${L('+ Загрузить документ','data-act="upload" data-a="doc"')}`})});

def('DOC',0,'Просмотр документа',()=>{const d=DOCS[st.docOpen]||st.uploads.find(u=>u.k===st.docOpen)||DOCS.contract;return page({
  top:H(d.t,{agent:false}),
  body:`<div class="doc"><div class="dh">${escapeHtml(d.t.toUpperCase())}</div><div class="xs center mt4">${d.s}</div>
    <div class="mt16">${[...Array(7)].map((_,i)=>`<div style="height:8px;border-radius:4px;background:var(--beige);margin:10px 0;width:${[100,92,96,70,100,84,55][i]}%"></div>`).join('')}</div>
    <div class="ph mt16" style="height:150px">Предпросмотр PDF</div></div>`,
  foot:B('Скачать PDF','data-act="toast" data-a="PDF сохранён в «Загрузки»"')+B('Поделиться','data-act="toast" data-a="Ссылка на документ скопирована"','sec')})});

/* ---------- Семья+ ---------- */
SHEETS.W19={map:0,name:'Пейволл Семья+ (шторка)',html:()=>`<div class="h2">Сэкономьте время с Семья+</div>
  <div class="s" style="color:var(--ink)">Пройти весь путь можно бесплатно — вручную. Семья+ делает рутину за вас:</div>
  <div class="ticks">${['Автоподбор квартир и билетов','Сравнение без лимита и сводки агента','Проверка собственника и договора','Мониторинг 24/7: пуш о новых вариантах и снижении цены'].map(t=>`<div>${I.tick}<span>${t}</span></div>`).join('')}</div>
  <div class="xs">XXX ₽ в месяц · отключить можно в любой момент в профиле</div>`,
  foot:()=>B('Оформить Семья+','data-act="toPay"')+B(st.afterPay==='W23'?'Сравнить 3 бесплатно':'Продолжить бесплатно','data-act="freeContinue"','sec')};

def('W20',0,'Оплата (внешний модуль)',()=>page({
  top:H('Оплата',{agent:false}),
  body:`<div class="note">Оплата в прототипе. Реального списания нет.</div>
    ${KV([['Подписка','Семья+ · 1 месяц']])}
    <div class="sec">Способ оплаты</div>
    ${SEG([['4242','Тестовая карта •••• 4242'],['0002','Тестовая карта •••• 0002']],st.payCard||'4242','paymentCard')}`,
  foot:B('Оплатить','data-act="pay"')}));

def('W21',0,'Оплата не прошла',()=>page({
  top:H('Оплата',{agent:false}),
  body:`<div class="card warn"><div class="wh">${I.warn}Платёж отклонён банком</div><div class="s">Деньги не списаны. Проверьте данные карты или выберите другой способ оплаты</div></div>
    ${KV([['Карта','•••• '+(st.cardLast||'4417')],['Сумма сегодня','XXX ₽']])}`,
  foot:B('Повторить','data-go="W20" data-replace')+B('Другой способ оплаты','data-go="W20" data-replace','sec')}));

def('W22',0,'Подписка оформлена',()=>page({
  top:'',
  body:`<div class="spacer"></div><div class="icon-tile" style="color:var(--primary)">${I.tick}</div>
    <div class="h2 center mt8">Семья+ активна</div>
    <div class="card s center" style="color:var(--ink)">Оплачено до 28 ноября. Письмо с деталями уже на почте</div><div class="spacer"></div>`,
  foot:(st.afterPay==='W77'?B('Подобрать билеты','data-act="plusGo" data-a="W77"'):st.afterPay==='W27'?B('Проверить сделку','data-act="plusGo" data-a="W27"'):'')
    +B('Открыть сводку агента','data-act="plusGo" data-a="W23"',['W77','W27'].includes(st.afterPay)?'sec':'')+B('Запустить автоподбор','data-act="plusGo" data-a="W57"','sec')+L('К моим вариантам','data-act="plusGo" data-a="W18"')+L('На главную','data-act="home"')}));

/* ---------- Профиль / подписка ---------- */
def('W41',0,'Профиль',()=>page({tab:'prof',
  top:H('Профиль',{back:false,agent:false}),
  body:`<div class="row" style="justify-content:flex-start;gap:12px;padding:4px 2px 6px"><span class="thumb" style="width:52px;height:52px;background:var(--bg);display:grid;place-items:center;font:700 20px Inter;color:var(--primary)">А</span><div class="stack"><span class="t" style="font-size:17px">Анна</span><span class="xs">+7 900 ••• •• 12</span></div></div>
    <button class="card" data-go="W55"><div class="row"><span class="t">Анкета семьи</span>${more('Открыть')}</div><div class="s mt4">Заполняется по ходу переезда</div></button>
    <button class="card" data-go="W42"><div class="row"><span class="t">Подписка</span>${more('Открыть')}</div><div class="s mt4">${st.plus?st.renewalOff?'Семья+ · продление отключено':st.tariff==='year'?'Семья+ · годовой тариф':'Семья+ · оплачено до 28 нояб.':'Бесплатный тариф'}</div></button>
    ${done(st.s3.accept)?'<button class="card row" data-go="W49"><span class="t">Оценить переезд</span>'+more('Открыть')+'</button>':''}
    <button class="card row" data-act="info" data-a="notif"><span class="t">Уведомления</span>${more('Открыть')}</button>
    <button class="card row" data-act="info" data-a="support"><span class="t">Поддержка</span>${more('Открыть')}</button>
    <button class="card row" data-act="logout"><span class="t">Выйти</span>${more('Открыть')}</button>`}));

def('W42',0,'Управление подпиской',()=>page({
  top:H('Подписка'),
  body:st.plus?KV([['Тариф','Семья+ · '+(st.tariff==='year'?'год':'месяц')],['Оплачено до',st.tariff==='year'?'30 октября 2028':'28 ноября'],['Продление',st.renewalOff?'Отключено':'Включено']]):'<div class="note">У вас бесплатный тариф</div>',
  foot:st.plus?B('Изменить тариф','data-go="W43"','sec')+(st.renewalOff?'':B('Отключить подписку','data-act="sheet" data-a="W44"','sec')):B('Посмотреть Семья+','data-act="subscribe"')}));

def('W43',0,'Смена тарифа',()=>page({
  top:H('Смена тарифа'),
  body:`<div data-single>
    <button class="card row ${st.plan==='month'?'on':''}" data-act="plan" data-a="month" style="justify-content:flex-start;gap:12px;margin-bottom:8px"><span class="radio"></span><div class="stack grow"><span class="t">Месяц</span><span class="s">${st.tariff==='month'?'Текущий тариф':'XXX ₽ каждый месяц'}</span></div><b style="font:700 12px Inter">XXX ₽/мес</b></button>
    <button class="card row ${st.plan==='year'?'on':''}" data-act="plan" data-a="year" style="justify-content:flex-start;gap:12px"><span class="radio"></span><div class="stack grow"><span class="t">Год</span><span class="s">${st.tariff==='year'?'Текущий тариф':'Выгоднее на 30%'}</span></div><b style="font:700 12px Inter">XXX ₽/год</b></button></div>
    <div class="note">Новый тариф начнёт действовать с 30 октября. Письмо с подтверждением придёт на почту</div>`,
  foot:st.plan===st.tariff?B('Это ваш текущий тариф','disabled'):B(st.plan==='year'?'Перейти на годовой':'Перейти на месячный','data-act="applyPlan"')}));

SHEETS.W44={map:0,name:'Отключение подписки (шторка)',html:()=>`<div class="h2" style="font-size:20px">Отключить Семья+?</div>
  <div class="s" style="color:var(--ink)">Доступ сохранится до 28 ноября. Потом останется бесплатный тариф: до 3 вариантов жилья, без полных гидов по району. Ваши данные и план переезда не удалятся</div>`,
  foot:()=>B('Оставить подписку','data-act="closeSheet"')+B('Отключить','data-act="unsub"','sec')};

/* ---------- Состояния ошибок ---------- */
function recoveryPage({title,description,icon,primary,secondary=null,context='',tab=null,top=''}) {
  const level=top?'h2':'h1';
  return page({tab,top,
    body:`${context}<section class="recovery" aria-labelledby="recovery-title">
      <div class="icon-tile" aria-hidden="true">${icon}</div>
      <${level} class="h2" id="recovery-title">${title}</${level}>
      ${description?`<p class="card s">${description}</p>`:''}
    </section>`,
    foot:B(...primary)+(secondary?B(...secondary,'sec'):'')});
}
def('W45',0,'Нет интернета',()=>recoveryPage({
  tab:'plan', title:'Нет подключения', icon:I.wifi,
  description:'Ваши данные сохранены. Проверьте интернет и попробуйте снова',
  primary:['Повторить','data-act="retry"']
}));
def('W46',0,'Агент не ответил',()=>recoveryPage({
  tab:'agent', top:H('Агент',{agent:false}), title:'Агент не ответил', icon:I.warn,
  description:'Не получилось получить ответ. Попробуйте ещё раз — остальные разделы работают как обычно',
  context:`<div class="msg me">${escapeHtml(st.failedMsg||'Сравни Митино и Ясенево по школам')}</div>`,
  primary:['Попробовать ещё раз','data-act="agentRetry"'], secondary:['Продолжить без агента','data-act="home"']
}));
def('W51',0,'Сбой сервиса',()=>recoveryPage({
  title:'Что-то пошло не так', icon:'<b class="recovery-alert">!</b>',
  description:'Мы уже чиним. Введённые данные сохранены',
  primary:['Обновить','data-act="retry"'], secondary:['Написать в поддержку','data-act="info" data-a="support"']
}));

/* ---------- Карта 1: Подготовка ---------- */
def('W72',1,'Этап 1 · Подготовка',()=>{const s=st.s1,c=count(s,S1),nk=nextKey(s,S1);const lbl={kid:'разговор с ребёнком',city:'город',district:'район',budget:'бюджет'};return page({
  top:H('Подготовка'),
  body:`<div class="card"><div class="xs">Этап 1 из 3</div><div style="font:700 12px Inter;margin:2px 0 8px">${c===4?'Этап готов':'Сделано '+c+' из 4'}</div>${BAR(pct(s,S1))}</div>
    ${stepRow('Разговор с ребёнком',done(s.kid)?'Готово':'Сценарий от детского психолога',done(s.kid)?'Изменить':'Начать',s.kid,'data-go="W11"')}
    ${stepRow('Город',done(s.city)?'Москва':'Сводка агента по городу',done(s.city)?'Изменить':'Начать',s.city,'data-go="W12"')}
    ${stepRow('Район',done(s.district)?st.district:s.district?'2 района в сравнении':'Где удобно жить с детьми',done(s.district)?'Изменить':s.district?'Продолжить':'Начать',s.district,'data-go="W13"')}
    ${stepRow('Бюджет',done(s.budget)?'≈ '+money(calcBudget().month)+' ₽ в месяц':'Сколько будет стоить жизнь',done(s.budget)?'Изменить':'Начать',s.budget,'data-go="W14"')}
    <div class="note">Шаги можно проходить в любом порядке. После шага вы возвращаетесь сюда</div>`,
  foot:nk?(L(`Пропустить шаг «${S1N[nk][0]}»`,`data-act="skip" data-a="s1.${nk}"`)+B('Продолжить: '+lbl[nk],`data-go="${S1N[nk][2]}"`)+L('На главную','data-act="home"')):(AG('Подготовка готова. Дальше — подбор жилья: агент соберёт варианты с любых сайтов')+B('На главную','data-act="home"'))})});

def('W11',1,'Разговор с ребёнком',()=>page({
  top:H('Разговор с ребёнком'),
  body:`<div class="note">Советы детского психолога для возраста</div>
    ${CH(['4–6','7–11','12–17'],['7–11'],{single:true})}
    <div data-cl data-total="4" class="stack" style="gap:8px">
    ${CHK2('Как начать разговор','Сценарий на 10 минут',true,'talk')}
    ${CHK2('Сказка о переезде','Читать вместе · 5 мин',false,'tale')}
    ${CHK2('Игра «Моя новая комната»','Ребёнок сам выбирает, что возьмёт',false,'game')}
    ${CHK2('Частые вопросы детей','И как на них ответить',false,'faq')}</div>
    <div class="note">Нажмите на карточку, чтобы прочитать; галочка — отметить, что сделали</div>
    ${AG('Вовлеките ребёнка в выбор: покажите ему фото районов и школ')}`,
  foot:B('Готово — к шагам этапа','data-act="stepDone" data-a="s1.kid"')}));

const CITY={
  'Сводка':[['Аренда 2-комн.','от 70 000 ₽'],['Продукты на семью','~35 000 ₽/мес'],['Проезд','~6 000 ₽/мес'],['Школ в рейтинге топ-300','~250'],['Время до центра','30–60 мин']],
  'Цены':[['Аренда 1-комн.','от 55 000 ₽'],['Аренда 2-комн.','от 70 000 ₽'],['Аренда 3-комн.','от 95 000 ₽'],['ЖКУ за 2-комн.','~6 000 ₽/мес'],['Продукты на семью','~35 000 ₽/мес']],
  'Транспорт':[['Метро и МЦК','рядом с большинством районов'],['Проезд на семью','~6 000 ₽/мес'],['Время до центра','30–60 мин'],['Такси по району','~500 ₽'],['Пробки в час пик','до 9 баллов']],
  'Школы':[['Школ в рейтинге топ-300','~250'],['Запись в 1 класс','с 1 апреля'],['Детских садов','~1 900'],['Кружков рядом со школами','много, часто бесплатно'],['Перевод в школу','через Госуслуги']],
};
def('W12',1,'Город · сводка агента',()=>page({
  top:H(st.move.to),
  body:`<div class="chips" data-single>${Object.keys(CITY).map(k=>`<button class="chip ${k===st.cityTab?'on':''}" data-act="cityTab" data-a="${k}">${k}</button>`).join('')}</div>
    ${AG('Собрал данные из открытых источников. Обновлено в октябре 2026')}
    ${KV(CITY[st.cityTab])}
    <div class="note">Источники: открытые данные города, площадки аренды</div>`,
  foot:B('Готово — к шагам этапа','data-act="stepDone" data-a="s1.city"')}));

const DISTRICTS=[
  {n:'Хорошёво-Мнёвники',f:['Школа','Детский сад','Метро','Парк'],rent:85,time:25,s:'Школа и сад рядом, метро в 7 минутах'},
  {n:'Митино',f:['Школа','Детский сад','Парк','Тихо','Недорого'],rent:78,time:40,s:'Школа рядом, тихо, парк у реки'},
];
const NEEDS=['Школа','Детский сад','Метро','Парк','Тихо','Недорого'];
function districtList(){const need=st.qOpen?st.needs:[];return DISTRICTS.map(d=>({...d,k:need.filter(x=>d.f.includes(x)).length})).sort((a,b)=>b.k-a.k||a.time-b.time)}
def('W13',1,'Районы · карта',()=>{const list=districtList();const nn=st.qOpen?st.needs.length:0;return page({
  top:H('Районы'),
  body:`${st.qOpen?`<div class="agent"><div class="ah">✦ Агент · один вопрос</div>Что важно рядом с домом? С ответом подбор районов будет точнее
      <div class="mt8 chips">${NEEDS.map(x=>`<button class="chip sm beige ${st.needs.includes(x)?'on':''}" data-act="need" data-a="${x}">${x}</button>`).join('')}</div>
      <button class="link" style="margin:6px 0 0;padding:4px 0;text-align:left" data-act="skipQ">Пропустить — покажем популярные районы</button></div>`:''}
    ${mapPh(st.qOpen?'Карта: районы по вашим ответам':'Карта: популярные районы',140)}
    ${list.map(d=>{const sel=st.districtPicked&&st.district===d.n;return `<div class="card" style="${sel?'box-shadow:inset 0 0 0 2px var(--primary)':''}"><div class="row"><span class="t">${d.n}</span>${sel?'<span class="badge">Выбран</span>':''}</div><div class="s mt4">${d.s} · аренда 2-комн. ≈ ${d.rent} тыс · ${d.time} мин до центра</div>${nn?`<div class="xs mt4" style="color:var(--primary);font-weight:600">Подходит по ${d.k} из ${nn} ${nn===1?'пункту':'пунктам'}</div>`:''}<div class="row mt8" style="gap:8px"><button class="btn sm" style="${sel?'background:var(--bg);color:var(--ink)':''}" data-act="pickDistrict" data-a="${d.n}">${sel?'Выбран ✓':'Выбрать район'}</button><button class="btn sm sec" style="background:var(--bg)" data-act="dist" data-a="${d.n}">Бюджет ›</button></div></div>`}).join('')}
    <div class="spacer"></div>${L('Сравнить районы с агентом','data-go="W54"')}`,
  foot:B(st.districtPicked?'Готово — к шагам этапа':'Выберите район выше',st.districtPicked?'data-act="stepDone" data-a="s1.district"':'disabled')})});

function calcBudget(){const r=RENT[st.district]||RENT['Хорошёво-Мнёвники'];const i=st.rooms-1;const rent=r[i],z=ZKU[i];return {rent,z,month:rent+z,dep:rent,com:Math.round(rent/2),move:48000,once:rent+Math.round(rent/2)+48000}}
def('W14',1,'Калькулятор стоимости',()=>{const b=calcBudget();return page({
  top:H('Сколько это будет стоить'),
  body:`<div class="note" style="color:var(--ink)">${st.district} · оценка до выбора квартиры</div>
    ${AG('Это средние цены по объявлениям в районе за октябрь. Точную сумму посчитаю, когда добавите конкретную квартиру')}
    <div class="sec">Сколько комнат нужно</div>
    <div class="chips" data-single>${['1','2','3','4+'].map((r,i)=>`<button class="chip ${st.rooms===i+1?'on':''}" style="width:42px;padding:0" data-act="rooms" data-a="${i+1}">${r}</button>`).join('')}</div>
    <div class="sec">Каждый месяц</div>
    ${KV([['Аренда (средняя в районе)','≈ '+money(b.rent)+' ₽'],['ЖКУ (в среднем)','≈ '+money(b.z)+' ₽'],['Итого в месяц','≈ '+money(b.month)+' ₽','total'],['Ваш бюджет','до '+money(st.budget)+' ₽']])}
    ${b.month>st.budget?`<div class="card warn"><div class="wh">${I.warn}Выше бюджета на ${money(b.month-st.budget)} ₽/мес</div><div class="s">Агент подскажет, как уложиться: район дешевле или меньше комнат</div></div>`:`<div class="card" style="font:600 13px Inter;color:var(--ok)">✓ Укладывается в бюджет — запас ${money(st.budget-b.month)} ₽/мес</div>`}
    <div class="sec">Разово при заселении</div>
    ${KV([['Залог (обычно = 1 мес.)','≈ '+money(b.dep)+' ₽'],['Комиссия (обычно 50%)','≈ '+money(b.com)+' ₽'],['Перевозка Ростов → Москва','≈ '+money(b.move)+' ₽'],['Итого разово','≈ '+money(b.once)+' ₽','total']])}`,
  foot:(b.month>st.budget?B('Посмотреть, как уложиться','data-go="W15"')+B('Оставить и продолжить','data-act="keepBudget"','sec'):B('Готово — к шагам этапа','data-act="budgetDone"')+B('Не укладываюсь в бюджет','data-go="W15"','sec'))+L('Сразу перейти к подбору жилья','data-act="toFlats"')})});

def('W15',1,'Бюджет превышен',()=>{const b=calcBudget();const over=b.month-st.budget;const i=st.rooms-1;const mit=RENT['Митино'][i]+ZKU[i];const one=RENT['Хорошёво-Мнёвники'][0]+ZKU[0];const isMit=st.district==='Митино';return page({
  top:H('Полная стоимость'),
  body:`<div class="card warn"><div class="wh">${I.warn}${over>0?'Выше бюджета на '+money(over)+' ₽/мес':'Почти на пределе бюджета'}</div><div class="s">Ваш бюджет — до ${money(st.budget)} ₽, а в этом районе выйдет ~${money(b.month)} ₽</div></div>
    ${isMit?AG('Уложиться можно, если взять квартиру на комнату меньше или поднять бюджет'):AG(`Митино дешевле на ~${money(b.month-mit)} ₽/мес, школа так же в 7 минутах. Посмотрим?`)}
    ${isMit?'':`<button class="card" data-act="dist" data-a="Митино"><div class="row"><span class="t">Митино, ${st.rooms}-комн.</span>${more()}</div><div class="s mt4">~${money(mit)} ₽/мес с ЖКУ · совпадение 88%</div></button>`}
    <button class="card" data-act="roomsTo1"><div class="row"><span class="t">1-комн. в Хорошёво</span>${more()}</div><div class="s mt4">~${money(one)} ₽/мес с ЖКУ · совпадение 80%</div></button>`,
  foot:B('Показать районы дешевле','data-go="W13"')+B('Изменить бюджет','data-act="edit" data-a="budget"','sec')+L('Оставить как есть','data-act="keepBudget"')})});

/* ---------- Карта 2: Подбор жилья ---------- */
def('W73',2,'Этап 2 · Подбор жилья',()=>{const s=st.s2,c=count(s,S2),nk=nextKey(s,S2);const lbl={add:'добавить варианты',compare:'сравнение',view:'просмотр',check:'проверка договора'};const has=st.variants.length>0;const go={add:has?'W18':'W16',compare:has?'W18':'W16',view:has?'W24':'W16',check:'W27'};return page({
  top:H('Подбор жилья'),
  body:`<div class="card"><div class="xs">Этап 2 из 3</div><div style="font:700 12px Inter;margin:2px 0 8px">${c===4?'Этап готов':'Сделано '+c+' из 4'}</div>${BAR(pct(s,S2))}</div>
    ${stepRow('Добавить варианты',st.variants.length?st.variants.length+' варианта в списке':'С любых сайтов или вручную',st.variants.length?'Изменить':'Начать',s.add,`data-go="${go.add}"`)}
    ${stepRow('Сравнить и выбрать','Сводка агента по вариантам',done(s.compare)?'Изменить':'Продолжить',s.compare||(s.add?.5:0),`data-go="${go.compare}"`)}
    ${stepRow('Записаться на просмотр','Лично или по видеозвонку',done(s.view)?'Изменить':'Начать',s.view,`data-go="${go.view}"`)}
    ${stepRow('Проверить договор','Мошенничество, залог, опись',done(s.check)?'Изменить':'Начать',s.check,'data-go="W27"')}
    <div class="note">Шаги можно проходить в любом порядке. После шага вы возвращаетесь сюда</div>`,
  foot:nk?(L(`Пропустить шаг «${S2N[nk][0]}»`,`data-act="skip" data-a="s2.${nk}"`)+B('Продолжить: '+lbl[nk],`data-go="${go[nk]}"`)+L('На главную','data-act="home"')):B('На главную','data-act="home"')})});

def('W16',2,'Жильё · добавить ссылку',()=>page({tab:'flat',
  top:H('Жильё',{back:false,agent:false}),
  body:`<div class="card s" style="color:var(--ink);padding:10px 14px">${st.variants.length?'В списке '+plur(st.variants.length,'вариант','варианта','вариантов')+'. Добавьте ещё':'Пока нет вариантов. Выберите, как их добавить'}</div>
    <div class="card"><div class="row"><span class="t">✦ Автоподбор</span><span class="badge">Семья+</span></div>
      <div class="s mt4">Агент сам ищет квартиры на площадках-партнёрах по вашей анкете и добавляет подходящие в список</div>
      <div class="mt8">${B('Включить автоподбор','data-act="autopick"','sm')}</div>
      <div class="xs center mt8">Мониторинг 24/7: пуш о новых вариантах и снижении цены</div></div>
    <div class="xs center" style="font-weight:600;margin:4px 0">или добавьте сами</div>
    <div class="card"><label class="lbl" style="margin-top:0">Ссылка на объявление</label>
      <input class="in" id="flatlink" placeholder="https://…" style="background:var(--bg)" inputmode="url"><div class="errtxt mt4" id="linkerr" hidden>Вставьте ссылку на объявление — например, с Циана или Авито</div>
      <div class="mt8">${B('Добавить по ссылке','data-act="addLink"','sm')}</div>
      ${L('Заполнить вручную','data-go="W58" style="margin-top:6px"')}</div>
    <p><a class="more" href="/exam/">Открыть список с сохранением</a></p>`}));

def('W17',2,'Ссылка не распознана',()=>page({tab:'flat',
  top:H('Жильё',{agent:false}),
  body:`${F('Ссылка на объявление',st.badLink||'https://example-site.ru/flat/123','','readonly')}
    <div class="card warn"><div class="wh">${I.warn}Не удалось загрузить объявление</div><div class="s">Площадка не поддерживается или ссылка неверная. Проверьте ссылку или заполните данные вручную — это 1 минута</div></div>`,
  foot:B('Заполнить вручную','data-go="W58" data-replace')+B('Вставить другую ссылку','data-act="back"','sec')}));

def('W58',2,'Добавить вручную',()=>page({
  top:H('Новый вариант'),
  body:`${F('Адрес','','Например: ул. Генерала Глаголева, 10','id="maddr"')}
    ${F('Цена в месяц, ₽','','Например: 85 000','id="mprice" inputmode="numeric"')}
    <label class="lbl">Комнат</label>${CH(['1','2','3','4+'],[],{single:true,sm:true})}
    <div class="grid2 mt4"><div>${F('Площадь, м²','','54','id="marea" inputmode="numeric"')}</div><div>${F('Этаж','','3 из 9','')}</div></div>
    <div class="errtxt" id="merr" hidden>Укажите адрес и цену — без них агент не сравнит вариант</div>
    ${F('Контакт или ссылка (необязательно)','','+7 900 …')}
    <div class="row" style="justify-content:flex-start;gap:12px;margin-top:6px"><button class="add-ph" data-act="upload" data-a="photo">+ Фото</button><span class="xs">Фото помогут агенту сравнить варианты</span></div>`,
  foot:B('Сохранить вариант','data-act="saveManual"')}));

def('W18',2,'Список сравнения',()=>{const v=[...st.variants];const sk={m:(a,b)=>b.m-a.m,price:(a,b)=>a.price-b.price,school:(a,b)=>a.school-b.school}[st.sort];v.sort(sk);
  const pick=Array.isArray(st.pick);const n=pick?st.pick.length:0;
  const card=x=>{const i=st.variants.indexOf(x);const on=pick&&st.pick.includes(i);
    return `<div class="card row top-a" role="button" tabindex="0" data-act="${pick?'pickVar':'openVar'}" data-a="${i}" style="justify-content:flex-start;gap:12px;cursor:pointer;${on?'box-shadow:inset 0 0 0 2px var(--primary)':''}">
      ${pick?`<span class="box" style="margin-top:16px;${on?'background:var(--primary);border-color:var(--primary)':''}">${I.check.replace('<svg','<svg style="opacity:'+(on?1:0)+'"')}</span>`:''}${apartmentImage(x,'media-thumb')}
      <div class="stack grow"><span class="t">${escapeHtml(x.t)} · ${x.d}</span><span class="xs mt4">${money(x.price)} ₽ · школа ${x.school} м · ${x.m}%</span></div>
      ${pick?'':`<button class="rb variant-menu" data-act="varMenu" data-a="${i}" aria-label="Действия с вариантом">⋯</button>`}</div>`};
  const many=st.variants.length>3&&!st.plus;
  return page({tab:'flat',
  top:H('Мои варианты · '+v.length,{back:false,right:pick?'<span></span>':`<button class="rb" data-go="W16" aria-label="Добавить">${I.plus}</button>`}),
  body:`${pick?`<div class="card" style="padding:11px 14px"><span class="t" style="font-size:14px">Бесплатное сравнение</span><div class="xs mt4">Отметьте до 3 вариантов — агент сравнит их. Остальные останутся в списке</div></div>`:''}
      ${`<div class="chips" data-single>${[['m','По совпадению'],['price','Цена'],['school','Школа ближе']].map(([k,l])=>`<button class="chip ${st.sort===k?'on':''}" data-act="sort" data-a="${k}">${l}</button>`).join('')}</div>`}
    ${pick ? '' : '<p><a class="more" href="/exam/">Открыть список с сохранением</a></p>'}
    ${v.map(card).join('')||'<div class="note center mt16">В списке пока пусто</div>'}
    ${pick?'':`<div class="note">${st.plus?'С Семья+ сравнение без лимита':'Бесплатно агент сравнивает до 3 вариантов за раз'}</div>`}`,
  foot:pick?B(`Сравнить выбранные · ${n} из 3`,n>=2?'data-act="compareFree"':'disabled')+L('Отмена','data-act="pickCancel"')
    :many?B('Выбрать 3 и сравнить бесплатно','data-act="pickStart"')+B('Сравнить все с Семья+','data-act="compare"','sec')+L('+ Добавить вариант','data-go="W16"')
    :B('Сравнить с агентом','data-act="compare"')+B('+ Добавить вариант','data-go="W16"','sec')})});

def('W57',2,'Автоподбор',()=>page({tab:'flat',
  top:H('Автоподбор'),
  body:`<div class="card row top-a"><div class="stack"><span class="t">✦ Агент ищет квартиры</span><span class="xs mt4">Мониторинг 24/7 · пуш о новых вариантах и снижении цены</span></div><button class="sw on" data-sw aria-label="Автоподбор"></button></div>
    <div class="card t" style="padding:10px 16px">Найдено 3 новых варианта</div>
    ${AUTO.map((x,i)=>{const added=st.variants.some(v=>v.addr===x.addr);return `<div class="card row top-a" style="justify-content:flex-start;gap:12px">${apartmentImage(x,'media-thumb')}<div class="stack grow"><span class="t">${escapeHtml(x.t)} · ${x.d}</span><span class="xs mt4">${money(x.price)} ₽ · школа ${x.school} м · ${x.m}%</span></div><button class="more" data-act="addAuto" data-a="${i}">${added?'Добавлено ✓':'Добавить ›'}</button></div>`}).join('')}
    <div class="spacer"></div>${L('Изменить критерии поиска','data-go="W55"')}`,
  foot:B('Добавить все в сравнение','data-act="addAllAuto"')}));

const vlabel=x=>x.d+', '+(x.t.split(', ')[1]||x.t);
def('W23',2,'Сводка агента',()=>{const v=[...cmpList()].sort((a,b)=>b.m-a.m);if(v.length<2)return page({top:H('Сводка агента'),body:`<div class="spacer"></div>${AG('Чтобы сравнить, добавьте хотя бы 2 варианта — по ссылке с любого сайта или вручную')}<div class="spacer"></div>`,foot:B('Добавить вариант','data-go="W16"')});const best=st.variants.indexOf(v[0]);return page({
  top:H('Сводка агента'),
  body:`${AG(`Лучше всего вам подходит ${escapeHtml(vlabel(v[0]))}: школа в ${v[0].school} м, ${v[0].park==='—'?'':'парк рядом, '}${money(v[0].price)} ₽ в месяц`)}
    <div class="comparison" tabindex="0" role="region" aria-label="Сравнение квартир, таблица прокручивается по горизонтали">
      <table>
        <thead><tr>${['Квартира','Цена в месяц','До школы','Парк','До работы','Совпадение'].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${v.map((x,i)=>`<tr>
          <th scope="row">
            <span class="comparison-name">${escapeHtml(vlabel(x))}</span>
            ${i===0?'<span class="comparison-best">★ Лучший вариант</span>':''}
            <button class="more" data-act="openVar" data-a="${st.variants.indexOf(x)}" aria-label="Подробнее: ${escapeHtml(vlabel(x))}">Подробнее ›</button>
          </th>
          <td>${money(x.price)} ₽</td><td>${x.school} м</td><td>${escapeHtml(x.park==='✓'?'Есть':x.park)}</td><td>${x.work} мин</td><td>${x.m}%</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="note">Сводка обновится после просмотров и вашей оценки квартир</div>`,
  foot:B('Подробнее: '+escapeHtml(vlabel(v[0])),`data-act="openVar" data-a="${best}"`)})},()=>{st.s2.compare=1});

def('W24',2,'Карточка варианта',()=>{const v=curVar();return page({
  top:H(vlabel(v)),
  body:`<div class="chips apartment-tabs" aria-label="Варианты жилья" data-single>${st.variants.map((x,i)=>`<button class="chip sm ${i===st.vi?'on':''}" aria-label="${escapeHtml(vlabel(x))}" data-act="vi" data-a="${i}">№${i+1}</button>`).join('')}</div>
    <div class="card"><div class="t">${escapeHtml(v.t)}</div><div class="s mt4">${v.dl} · ${money(v.price)} ₽/мес · ${v.floor}</div></div>
    <div class="card"><div class="row"><span class="t">${v.sn}</span><b style="font:700 12px Inter">${v.school} м</b></div><div class="s">${v.sr}</div></div>
    <div class="card"><div class="row"><span class="t">${v.kg}</span><b style="font:700 12px Inter">${v.kgd} м</b></div><div class="s">${v.kgs}</div></div>
    <div class="card"><div class="row"><span class="t">Полная стоимость</span><b style="font:700 12px Inter">${money(v.full)} ₽</b></div><div class="s">Залог, комиссия, ЖКУ</div></div>
    ${L('Удалить из списка',`data-act="delVar" data-a="${st.vi}"`)}`,
  foot:(st.booking.address===v.addr&&st.booking.iso?
    B('Открыть запись на просмотр',`data-go="${st.booking.fmt==='video'?'W84':'W60'}"`):
    B('Записаться на просмотр','data-act="toBooking"'))+B('Открыть объявление на площадке '+I.ext.replace('<svg','<svg width="16" height="16"'),'data-go="W61"','sec')})});

def('W61',2,'Площадка аренды (внешний модуль)',()=>{const v=curVar();return page({
  top:'',
  body:`<div class="card xs" style="color:var(--ink);font-weight:600;padding:10px 14px">Сайт площадки аренды — внешний модуль</div>
    <div class="card"><div class="h2" style="font-size:20px">${escapeHtml(v.t.replace(',',' квартира,'))}</div><div class="s mt4">${money(v.price)} ₽/мес · ${v.dl}</div></div>
    <div class="grid2">${B('Позвонить','data-act="toast" data-a="Звоним собственнику…"','sec sm')}${B('Написать','data-act="toast" data-a="Откроется чат площадки"','sec sm')}</div>`,
  foot:B('← Вернуться в приложение','data-act="back"','sec')})});

let bookingDraft=null;
function timeOptions(count,selected){
  return '<option value="" disabled'+(!selected?' selected':'')+'>—</option>'+
    Array.from({length:count},(_,i)=>{
      const value=String(i).padStart(2,'0');
      return `<option value="${value}" ${value===selected?'selected':''}>${value}</option>`;
    }).join('');
}
function booking(fmt){const v=curVar();const b=st.booking;
  const draft=bookingDraft?.address===v.addr?bookingDraft:null;
  const saved=b.address===v.addr&&b.iso;
  const [hours,minutes]=(saved?b.time:'').split(':');
  return page({
  top:H('Запись на просмотр'),
  body:`<div class="note" style="color:var(--ink)">${escapeHtml(v.t)} · ${v.d} · ${escapeHtml(v.addr)}</div>
    <div class="card"><label class="lbl" style="margin-top:0">Формат</label><div class="chips" data-single><button class="chip sm beige ${fmt==='live'?'on':''}" data-act="fmt" data-a="live">Лично</button><button class="chip sm beige ${fmt==='video'?'on':''}" data-act="fmt" data-a="video">По видеозвонку</button></div></div>
    <div class="grid2 booking-fields">
      ${F('Дата',draft?.date??(saved?b.iso:''),'','id="bdate" type="date" required aria-describedby="berr"')}
      <div><span class="lbl" id="btime-label">Время</span>
        <details class="booking-time">
          <summary class="in" id="btime" aria-labelledby="btime-label btime-value" aria-describedby="berr"><span id="btime-value">${draft?.hours&&draft?.minutes?draft.hours+':'+draft.minutes:!draft&&saved?escapeHtml(b.time):'—:—'}</span>${sv('<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>')}</summary>
          <div class="time-picker grid2">
            <label><span class="lbl">Часы</span><select id="bhours" class="in" size="3" required aria-describedby="berr">${timeOptions(24,draft?.hours??hours)}</select></label>
            <label><span class="lbl">Минуты</span><select id="bminutes" class="in" size="3" required aria-describedby="berr">${timeOptions(60,draft?.minutes??minutes)}</select></label>
            ${B('Готово','data-act="finishTime"','sec')}
          </div>
        </details>
      </div>
    </div>
    <div class="errtxt" id="berr" role="alert" hidden>Выберите дату и время просмотра</div>
    ${F('Контакт',v.owner+', собственник · +7 900 •••','','readonly')}
    <div class="card row mt4"><span class="t" style="font-size:14px">Напомнить за 2 часа</span><button class="sw on" data-sw aria-label="Напомнить"></button></div>
    ${fmt==='video'?`<div class="card"><span class="t" style="font-size:13.5px">Как пройдёт видеопросмотр</span><div class="s mt4">Звонок — прямо в приложении. Собственнику придёт ссылка по СМС, ему ничего не нужно устанавливать. Подходит, если вы ещё в другом городе</div></div>${AG('Во время звонка подскажу, что попросить показать. Снимки экрана сохраню в карточку варианта')}`:AG('Подготовлю чек-лист к просмотру — он появится во вкладке «Документы»')}`,
  foot:B(fmt==='video'?'Записаться на видеопросмотр':'Сохранить запись','data-act="saveBooking"')});}
def('W59',2,'Запись на просмотр',()=>booking('live'));
def('W83',2,'Запись · видеопросмотр',()=>booking('video'));

def('W60',2,'Просмотр запланирован',()=>{const v=curVar();return page({
  top:'',
  body:`<div class="booking-success" aria-hidden="true">${I.check}</div>
    <div class="card center"><h1 class="h2">Просмотр запланирован</h1><div class="xs mt4">${st.booking.date}, ${st.booking.time} · ${escapeHtml(v.addr)}</div></div>
    <button class="card" data-go="W25"><div class="row"><span class="t">Чек-лист к просмотру</span>${more('Открыть')}</div><div class="s mt4">6 пунктов: фото, сантехника, шум…</div></button>
    <button class="card" data-act="toast" data-a="Добавлено в календарь: ${st.booking.date}, ${st.booking.time}"><div class="row"><span class="t">Добавить в календарь</span>${more('Добавить')}</div></button>
    <button class="card" data-act="info" data-a="route"><div class="row"><span class="t">Маршрут до квартиры</span>${more('Открыть')}</div><div class="s mt4">45 мин от вокзала</div></button>`,
  foot:B('К моим вариантам','data-act="tabGo" data-a="W18"')+B('Перенести','data-go="W59"','sec')+B('Отменить просмотр','data-act="cancelView"','sec')})});

def('W84',2,'Видеопросмотр запланирован',()=>{const v=curVar();return page({
  top:H('Видеопросмотр'),
  body:`<div style="width:64px;height:64px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font:600 12px Inter;margin:0 auto">Видео</div>
    <div class="card center"><div class="h2" style="font-size:20px">${st.booking.date}, ${st.booking.time}</div><div class="xs mt4">Видеозвонок с ${v.owner==='Ирина'?'Ириной':v.owner}, собственником · ${escapeHtml(v.t)}, ${v.d}</div></div>
    <div class="card" style="font:600 12.5px Inter">✓ Ссылку на звонок отправили ${v.owner==='Ирина'?'Ирине':'собственнику'} по СМС</div>
    <div class="card"><span class="t" style="font-size:14px">Что попросить показать</span>
      <ul style="margin:6px 0 0 18px;font-size:12.5px;line-height:1.7">${['Санузел и трубы под раковиной','Окна и вид из окна','Счётчики воды и света','Шум: попросите открыть окно','Подъезд и входная дверь'].map(x=>`<li>${x}</li>`).join('')}</ul>
      <div class="xs mt8">Список подготовил агент по вашему чек-листу. Напомним о звонке за 2 часа</div></div>
    <div class="spacer"></div><div class="xs center">Кнопка станет активной за 5 минут до начала</div>`,
  foot:B('Начать звонок','data-go="W85"')+L('К шагам этапа','data-go="W73"')})});

def('W85',2,'Видеопросмотр · звонок',()=>page({cls:'',
  top:'',raw:true,
  body:`<div class="body" style="padding-bottom:0"><div class="vid" style="min-height:440px">
      <div class="cap">Видео с камеры собственника</div><div class="me">Вы</div>
      <div class="ask"><div class="ah">✦ Попросите показать · <span id="askn">2</span> из 5</div><div class="mt4 mb4" style="margin:6px 0">${BAR(40).replace('<i','<i id="askbar"')}</div>
        ${[['Санузел и трубы',1],['Окна и вид',1],['Счётчики воды и света',0],['Шум: попросите открыть окно',0],['Подъезд и входная дверь',0]].map(([t,d])=>`<button class="${d?'done':''}" data-act="askItem">${d?'✓':'—'} ${t}</button>`).join('')}</div></div>
    <div class="xs center call-shots" aria-live="polite">Снимков: <span id="shots">3</span> · сохранятся в карточку варианта</div>
    <div class="callbar"><div class="row"><div class="stack grow"><span style="font:700 17px Inter">${curVar().owner}</span><span style="font-size:11.5px;opacity:.7">собственник · <span id="t2">04:12</span></span></div>
      <div class="row" style="gap:8px"><button class="cbtn" data-act="ctog" aria-label="Звук">${I.vol}</button><button class="cbtn" data-act="ctog" aria-label="Микрофон">${I.mic}</button><button class="cbtn" data-act="shot" aria-label="Снимок">${I.cam}</button></div></div>
      <div class="row mt8"><button class="pausec" data-act="ctog2" aria-label="Пауза">${I.pause}</button><span style="font:600 14px Inter;color:var(--accent)">▮▮▮ <span id="t1" style="color:#fff">03:41</span></span><button class="endc" data-act="endCall" aria-label="Завершить">${I.end}</button></div></div></div>`}),
  el=>{let a=221,b=252;const f=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');const t=setInterval(()=>{if(!el.isConnected)return clearInterval(t);a++;b++;const x=el.querySelector('#t1'),y=el.querySelector('#t2');if(x)x.textContent=f(a);if(y)y.textContent=f(b)},1000)});

def('W25',2,'Чек-лист просмотра',()=>page({tab:'flat',
  top:H('Чек-лист просмотра'),
  body:`<div class="card"><div class="xs" style="color:var(--ink)">Просмотр ${st.booking.date}, ${st.booking.time} · ${curVar().d}</div><div style="font:700 11.5px Inter;margin:3px 0 6px" data-cnt="Проверено {n} из 6">Проверено 2 из 6</div><div class="bar" data-clbar><i style="width:33%"></i></div></div>
    <div data-cl data-total="6" class="stack" style="gap:8px">
    ${CHK('Совпадает с фото','',true)}${CHK('Нет сырости и плесени','',true)}${CHK('Работает сантехника и плита')}${CHK('Шум с улицы и от соседей')}${CHK('Документы собственника')}${CHK('Фото счётчиков')}</div>`,
  foot:B('Завершить и оценить','data-go="W48"')}));

const reminder=(title,text,action,target)=>page({
  top:H('Уведомления',{agent:false}),
  body:`<div class="card"><h1 class="h2">${title}</h1><p class="s">${text}</p></div>`,
  foot:B(action,`data-go="${target}" data-replace`)
});
def('W48',2,'Пуш после просмотра',()=>reminder('Как прошёл просмотр?','Оцени квартиру, чтобы помощник обновил сравнение.','Оценить квартиру','W26'));
def('W49',3,'Пуш через месяц',()=>reminder('Месяц на новом месте','Расскажите, как вы освоились после переезда.','Оценить переезд','W50'));

def('W26',2,'Оценка просмотра',()=>{const v=curVar();return page({
  top:H('Как вам квартира?'),
  body:`<div class="card"><div class="xs" style="color:var(--ink)">${escapeHtml(v.t)} · ${v.d}</div><div class="stars mt8" id="stars">${[1,2,3,4,5].map(i=>`<button class="${i<=(st.rate||0)?'on':''}" data-act="rate" data-a="${i}" aria-label="${i}">${I.star}</button>`).join('')}</div></div>
    <div class="sec">Что понравилось / не понравилось</div>
    ${CH(['Светло','Тихо','Хороший ремонт','Шумно','Нет лифта','Старая сантехника'],[])}
    <div class="sec">Комментарий</div><textarea class="in" placeholder="Например: владелец готов сделать скидку"></textarea>
    <button class="add-ph" data-act="upload" data-a="photo">+ Фото</button>`,
  foot:B('Выбрать эту квартиру','data-act="pickFlat"')+B('Сохранить и обновить сводку','data-act="saveRate"','sec')})});

def('W27',2,'Проверка перед сделкой',()=>page({
  top:H('Проверка перед сделкой'),
  body:`${AG(st.plus?'Проверка собственника и договора включена в Семья+ — запустите её ниже':'Бесплатно — чек-лист договора ниже. Автоматическую проверку собственника и договора сделаю в Семья+')}
    <div data-cl data-total="4" class="stack" style="gap:8px">
    ${CHK('Собственник совпадает с выпиской ЕГРН','Попросите выписку до подписания',true)}
    ${CHK('Нет предоплаты до подписания договора','',true)}
    ${CHK('В договоре указан залог и порядок возврата')}
    ${CHK('Есть опись имущества и акт приёмки')}</div>
    <button class="card" data-act="checkDeal"><div class="row"><span class="t" style="font-size:14px">✦ Проверка сделки</span><span class="badge">Семья+</span></div><div class="row mt4"><span class="xs">Собственник по ЕГРН, мошенничество, разбор договора</span>${more('Проверить')}</div></button>`,
  foot:B('Подтвердить выбор','data-act="confirmDeal"')}));

def('W28',2,'Предупреждение о риске',()=>page({
  top:H('Проверка перед сделкой'),
  body:`<div class="card warn"><div class="wh">${I.warn}Сделка требует дополнительной проверки</div><div class="s">Пока не подтверждены документы владельца или условия предоплаты, лучше отложить подписание</div></div>
    <div class="card s" style="color:var(--ink)">Не переводите деньги до подписания договора и проверки документов</div>`,
  foot:B('Вернуться к списку','data-act="tabGo" data-a="W18"')+B('Всё равно продолжить','data-act="confirmDeal"','sec')}));

def('W29',2,'Жильё выбрано',()=>page({
  top:'',
  body:`<div class="spacer"></div><div class="icon-tile" style="color:var(--primary)">${I.tick}</div>
    <h1 class="h1 center mt8">Жильё выбрано!</h1>
    <div class="card s center" style="color:var(--ink)">Адрес добавлен в план. Переезд можно начать, когда будете готовы: этап «Переезд и адаптация» ждёт на главной</div><div class="spacer"></div>`,
  foot:B('На главную — к этапу «Переезд»','data-act="flatDone"')}));

/* ---------- Карта 3: Переезд и адаптация ---------- */
def('W74',3,'Этап 3 · Переезд и адаптация',()=>{const s=st.s3,c=count(s,S3),nk=nextKey(s,S3);const lbl={docs:'документы',tickets:'билеты',cargo:'перевозка вещей',transfer:'трансфер',accept:'приёмка и акт'};const go={docs:'W30',tickets:'W76',cargo:s.cargo===.5?'W31':'W78',transfer:'W34',accept:'W35'};return page({
  top:H('Переезд'),
  body:`<div class="card"><div class="xs">Этап 3 из 3 · переезд 14–15 августа</div><div style="font:700 12px Inter;margin:2px 0 8px">${c===5?'Этап готов':'Сделано '+c+' из 5'}</div>${BAR(pct(s,S3))}</div>
    ${stepRow('Документы',done(s.docs)?'Собрано 6 из 6':'Собрано '+(st.docsN||4)+' из 6',done(s.docs)?'Изменить':'Продолжить',s.docs,`data-go="W30"`)}
    ${stepRow('Билеты',done(s.tickets)?st.ticket.short.replace(/^./,m=>m.toUpperCase())+' · '+st.ticket.dep.split(',')[0]:'Поезд, самолёт или машина',done(s.tickets)?'Изменить':'Начать',s.tickets,'data-go="W76"')}
    ${stepRow('Перевозка вещей',done(s.cargo)?(st.booked||'ГрузТранс')+' · доставка 15 авг':s.cargo?'Дата выбрана, нужен перевозчик':'Дата, адреса, перевозчик',done(s.cargo)?'Где вещи':s.cargo?'Продолжить':'Начать',s.cargo,`data-go="${done(s.cargo)?'W33':go.cargo}"`)}
    ${stepRow('Трансфер',done(s.transfer)?'Заказан на 15 августа':'До вокзала и от вокзала',done(s.transfer)?'Изменить':'Начать',s.transfer,'data-go="W34"')}
    ${stepRow('Приёмка и акт',done(s.accept)?'Акт сформирован':'Фото, счётчики, ключи',done(s.accept)?'Открыть':'Начать',s.accept,'data-go="W35"')}
    <button class="card step" style="background:rgba(255,255,255,.6);border:1.5px dashed var(--dash)" data-go="${s.adapt?'W36':'W81'}"><div class="row"><span class="t">Адаптация</span>${more(s.adapt?'Открыть':'Подробнее')}</div><div class="s">По желанию, после заселения</div></button>
    <div class="note">Шаги можно проходить в любом порядке. После шага вы возвращаетесь сюда</div>`,
  foot:nk?(L(`Пропустить шаг «${S3N[nk][0]}»`,`data-act="skip" data-a="s3.${nk}"`)+B('Продолжить: '+lbl[nk],`data-go="${go[nk]}"`)+L('На главную','data-act="home"')):B('На главную','data-act="home"')})});

SHEETS.W75={map:3,name:'Пропустить шаг? (шторка)',html:()=>{const [set,k]=(st.skipKey||'s3.cargo').split('.');const name=({s1:S1N,s2:S2N,s3:S3N})[set][k][0];const loss={cargo:['подобрать трансфер под время разгрузки','напомнить о приёмке вещей в Москве','посчитать итоговую стоимость переезда'],tickets:['подстроить перевозку под время в пути','подобрать трансфер от вокзала'],docs:['напомнить о недостающих документах за 7 дней'],transfer:['напомнить о времени выезда на вокзал'],accept:['собрать акт приёма-передачи из фото'],district:['подобрать жильё в подходящем районе','посчитать бюджет по району'],budget:['предупредить, если квартира выше бюджета'],kid:['подсказать, как вовлечь ребёнка в переезд'],city:['сравнить цены и школы в городе'],add:['сравнить варианты по вашей анкете'],compare:['подсказать лучший вариант'],view:['подготовить чек-лист просмотра'],check:['проверить собственника и договор']}[k]||['дать точные подсказки'];return `<div class="h2" style="font-size:20px">Пропустить «${name}»?</div>
  <div style="font:700 12.5px Inter;margin-top:4px">Без этого шага агент не сможет:</div>
  <ul style="margin:0 0 0 18px;font-size:13px;line-height:1.6">${loss.map(x=>`<li>${x}</li>`).join('')}</ul>
  <div class="s">Шаг останется в списке со статусом «Пропущено» — вернуться можно в любой момент</div>`},
  foot:()=>B('Вернуться к шагу','data-act="closeSheet"')+B('Пропустить всё равно','data-act="skipYes"','sec')};

def('W30',3,'Документы (шаг)',()=>page({
  top:H('Документы'),
  body:`<div class="card"><div style="font:700 11.5px Inter;margin-bottom:6px" data-cnt="Собрано {n} из 6">Собрано 4 из 6</div><div class="bar" data-clbar><i style="width:66%"></i></div></div>
    <div data-cl data-total="6" class="stack" style="gap:8px" data-key="docsN">
    ${CHK('Паспорта','',true)}${CHK('Свидетельство о рождении','',true)}${CHK('Договор аренды','',true)}${CHK('Медкарта ребёнка','',true)}
    ${CHK('Заявление о переводе в школу','Где взять: школа №1234 / Госуслуги',false,`<span class="more" data-act="info" data-a="schoolMove">Подробнее ›</span>`)}
    ${CHK('Регистрация по месту пребывания','Через Госуслуги после заезда',false,`<span class="more" data-act="info" data-a="reg">Подробнее ›</span>`)}</div>
    ${AG('Напомню за 7 дней до переезда, если что-то не собрано')}`,
  foot:B('Готово — к шагам этапа','data-act="stepDone" data-a="s3.docs"')}));

def('W76',3,'Билеты',()=>{const t=st.ticketSet?st.ticket:{mode:'Поезд',num:'',dep:'',arr:'',train:''};return page({
  top:H('Билеты'),
  body:`<div class="note" style="color:var(--ink)">Добавьте билеты — агент подстроит перевозку и трансфер под время в пути</div>
    ${CH(['Поезд','Самолёт','Автобус','На машине'],[t.mode],{single:true,sm:true})}
    ${F('Номер билета или заказа',t.num,'Например: 7012 3456 7890','id="tnum"')}
    <div class="grid2">${F('Отправление',t.dep,'14 авг, 21:40','id="tdep"')}${F('Прибытие',t.arr,'15 авг, 9:10','id="tarr"')}</div>
    ${F('Поезд / рейс',t.train,'Например: 020С, вагон 7','id="ttrain"')}
    <div class="errtxt" id="terr" hidden>Укажите номер билета или рейс — или загрузите билет</div>
    <button class="card" data-act="upload" data-a="ticket"><div class="row"><span class="t">Загрузить билет</span>${more('Загрузить')}</div><div class="s mt4">PDF или фото — сохраним в «Документы»</div></button>
    <button class="card" data-act="pickTickets"><div class="row"><span class="t">✦ Подобрать билеты</span><span class="badge">Семья+</span></div><div class="row mt4"><span class="xs">Агент найдёт поезда и рейсы под дату переезда и семью</span>${more('Подобрать')}</div></button>`,
  foot:B('Сохранить билет','data-act="saveTicket"')})});

def('W77',3,'Подбор билетов (Семья+)',()=>page({
  top:H('Подбор билетов'),
  body:`<div class="sec" style="margin-top:0">Критерии (из анкеты и даты переезда)</div>
    ${CH(['Поезд и самолёт','14–15 августа','Прибытие до 12:00','4 места рядом','До 25 000 ₽'],['Поезд и самолёт','14–15 августа','Прибытие до 12:00','4 места рядом','До 25 000 ₽'],{sm:true})}
    ${AG('Нашёл 3 варианта и отсортировал по удобству для семьи с детьми')}
    <div data-single class="stack" style="gap:8px">${TICKETS.map((x,i)=>`<button class="card row top-a ${st.ticketPick===i?'on':''}" data-act="ticketPick" data-a="${i}" style="justify-content:flex-start;gap:12px"><span class="radio"></span><div class="stack grow"><span class="t" style="font-size:14px">${x.t}</span><span class="xs mt4">${x.s}</span></div></button>`).join('')}</div>
    <div class="spacer"></div>${L('Изменить критерии','data-go="W55"')}`,
  foot:B('Выбрать '+TICKETS[st.ticketPick].short,'data-act="ticketApply"')}));

def('W78',3,'Перевозка · дата и адреса',()=>{const days=[];const start=6;for(let i=0;i<start;i++)days.push('<i></i>');for(let d=1;d<=31;d++){const cls=d===st.load||d===st.deliver?'sel':d===14?'mark':'';days.push(`<button class="${cls}" data-act="day" data-a="${d}">${d}</button>`)}return page({
  top:H('Перевозка вещей'),
  body:`<div class="note" style="color:var(--ink)">Шаг 1 из 2 · когда и откуда забрать вещи</div>
    ${SEG([['load','Загрузка · '+st.load+' авг'],['deliver','Доставка · '+st.deliver+' авг']],st.calMode||'load','calMode')}
    <div class="cal"><div class="mh">Август 2027</div><div class="g">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<span>${x}</span>`).join('')}${days.join('')}</div>
      <div class="xs mt8" style="color:var(--ink)">● ${st.load} — загрузка в Ростове · ● ${st.deliver} — доставка в Москве · ● 14 — ваш поезд</div></div>
    <div class="grid2">${F('Загрузка',st.load+' авг, 10:00','')}${F('Доставка',st.deliver+' авг, 12:00–16:00','')}</div>
    ${F('Откуда','Ростов-на-Дону, ул. Садовая, 5','')}
    ${F('Куда','Москва, '+curVar().addr,'')}`,
  foot:B('Показать перевозчиков','data-act="showCarriers"')})});

def('W31',3,'Перевозчики',()=>{const sorts={price:(a,b)=>a.price-b.price,days:(a,b)=>a.days-b.days,r:(a,b)=>b.r-a.r,ins:(a,b)=>b.ins-a.ins};const list=[...CARRIERS].sort(sorts[st.carrierSort]);return page({
  top:H('Перевозка вещей'),
  body:`<div class="card xs" style="color:var(--ink);padding:10px 14px">Загрузка ${st.load} авг → доставка ${st.deliver} авг · 2-комн. квартира и 24 коробки</div>
    <div class="chips" data-single>${[['price','Цена'],['days','Срок'],['r','Рейтинг'],['ins','Страховка']].map(([k,l])=>`<button class="chip ${st.carrierSort===k?'on':''}" data-act="carrierSort" data-a="${k}">${l}</button>`).join('')}</div>
    <div data-single class="stack" style="gap:8px">${list.map(c=>{const no=(st.failed||[]).includes(c.n);return `<button class="card row top-a ${st.carrier===c.n?'on':''}" data-act="carrier" data-a="${c.n}" ${no?'disabled':''} style="justify-content:flex-start;gap:12px;${no?'opacity:.5;':''}${st.carrier===c.n?'box-shadow:inset 0 0 0 2px var(--primary)':''}"><span class="thumb" style="width:44px;height:44px"></span><div class="stack grow"><span class="t">${c.n}</span><span class="xs mt4">★ ${c.r} · ${c.days} ${c.days===4?'дня':c.days===2||c.days===3?'дня':'дней'}${c.x?' · '+c.x:''}</span></div><b style="font:700 12px Inter">${no?'Нет машин на '+st.load+' авг':money(c.price)+' ₽'}</b></button>`}).join('')}</div>`,
  foot:B(`Забронировать «${st.carrier}»`,'data-act="bookCarrier"')})});

def('W32',3,'Бронь не подтверждена',()=>page({
  top:H('Перевозка вещей'),
  body:`<div class="card warn"><div class="wh">${I.warn}«${st.failedCarrier||'ГрузТранс'}» не подтвердил бронь</div><div class="s">На ${st.load} августа нет свободных машин. Деньги не списаны</div></div>
    ${AG('Есть похожие варианты на ту же дату')}
    ${CARRIERS.filter(c=>c.n!==(st.failedCarrier||'ГрузТранс')).map(c=>`<button class="card row top-a" data-act="carrierRebook" data-a="${c.n}" style="justify-content:flex-start;gap:12px"><span class="thumb" style="width:44px;height:44px"></span><div class="stack grow"><span class="t">${c.n}</span><span class="xs mt4">★ ${c.r} · ${c.days} дня</span></div><b style="font:700 12px Inter">${money(c.price)} ₽</b></button>`).join('')}`,
  foot:B('Выбрать другого перевозчика','data-act="back"')}));

def('W33',3,'Трекинг груза',()=>page({
  top:H('Где ваши вещи'),
  body:`<div class="note" style="color:var(--ink)">Грузовая перевозка «${st.booked||'ГрузТранс'}» · мебель и 24 коробки</div>
    <div class="card"><div class="timeline"><div class="prog"></div>
      <div class="pt done"><div class="t">Ростов-на-Дону</div><div class="xs">Загружено · ${st.load} августа, 10:00</div></div>
      <div class="pt now"><div class="t">Воронеж</div><div class="xs">Машина здесь сейчас · 13 августа</div></div>
      <div class="pt"><div class="t">Тула</div><div class="xs">Ожидается 14 августа</div></div>
      <div class="pt"><div class="t">Москва, ${escapeHtml(curVar().addr)}</div><div class="xs">Доставка ${st.deliver} августа, 10:00–14:00</div></div></div></div>
    ${KV([['Осталось ехать','≈ 560 км · 2 дня'],['Водитель','Сергей · +7 900 •••']])}`,
  foot:B('Готово — к шагам этапа','data-act="stepDone" data-a="s3.cargo"')+B('Позвонить водителю','data-act="toast" data-a="Звоним Сергею…"','sec')}));

def('W34',3,'Трансфер',()=>{const to=st.tdir==='to';return page({
  top:H('Трансфер'),
  body:`${SEG([['to','До вокзала · Ростов'],['from','От вокзала · Москва']],st.tdir,'tdir')}
    ${AG(to?'Время подставлено из билета 020С: выезд за 1,5 часа до отправления. Мебель и коробки едут отдельно':'Время и вокзал подставлены из билета 020С. Мебель и коробки едут отдельно — перевозчик привезёт их 15 августа')}
    ${F(to?'Откуда':'Вокзал или аэропорт',to?'Ростов-на-Дону, ул. Садовая, 5':'Казанский вокзал, Москва','')}
    <div class="grid2">${F(to?'Дата выезда':'Дата прибытия',to?'14 августа':'15 августа','')}${F(to?'Время подачи':'Время прибытия',to?'20:10':'9:10','')}</div>
    ${F('Поезд / рейс','020С, вагон 7','')}
    ${F('Куда',to?'Вокзал Ростов-Главный':curVar().addr,'')}
    <div class="sec">Кто едет</div>${CH(['2 взрослых','2 ребёнка','Детское кресло','Кот в переноске'],['2 взрослых','2 ребёнка','Детское кресло'],{sm:true})}`,
  foot:B('Заказать трансфер','data-act="orderTransfer"')})});

const INSPECTION_IMAGES={
  m:['water-meter','electric-meter'], f:['kitchen','furniture','apartment','kitchen'],
  d:['scratch','tile','scratch'],
};
function inspectionImages(key,count){
  const sample=INSPECTION_IMAGES[key].slice(0,count).map(name=>`illustrashion/inspection/${name}.png`);
  return [...sample,...(st.inspectionUploads?.[key]||[])].slice(-5).map(url=>media(url,'inspection-photo')).join('');
}
def('W35',3,'Приёмка квартиры',()=>{const p=st.photos;return page({
  top:H('Приёмка квартиры'),
  body:`<div class="note" style="color:var(--ink)">Сфотографируйте всё до заселения — из фото соберётся акт приёма-передачи</div>
    ${[['m','Счётчики','Вода: 00123 · Свет: 04567'],['f','Мебель и техника','По описи: 12 из 14 на месте'],['d','Недостатки','Царапина на столе, скол плитки']].map(([k,t,s])=>`<div class="card"><div class="row"><span class="t">${t}</span><b style="font:700 11.5px Inter">${p[k]} фото</b></div><div class="xs">${s}</div><div class="photos">${inspectionImages(k,p[k])}<button data-act="photo" data-a="${k}" aria-label="Добавить фото: ${t}">+</button></div></div>`).join('')}
    <div class="card xs notice" style="color:var(--ink)">✓ Фото сохранены во вкладке «Документы». Акт можно сформировать сейчас или позже — он появится там же</div>`,
  foot:B('Сформировать акт приёма-передачи','data-go="W66"')+B('Готово — квартира принята','data-act="acceptDone"','sec')})});

def('W66',3,'Акт приёма-передачи',()=>{const v=curVar();const p=st.photos;return page({
  top:H('Акт приёма-передачи'),
  body:`<div class="card" style="font:600 12.5px Inter">✓ Сохранено во вкладке «Документы»</div>
    <div class="doc"><div class="dh">АКТ ПРИЁМА-ПЕРЕДАЧИ КВАРТИРЫ</div><div class="xs center mt4">г. Москва · 15 августа 2027</div><div class="mt8">
      ${[['Адрес',v.addr+', кв. 45'],['Собственник',v.owner+' И.'],['Наниматель','Анна С.'],['Счётчики','вода 00123, свет 04567'],['Ключи','2 комплекта'],['Недостатки','царапина на столе, скол плитки']].map(([a,b])=>`<div class="dr"><b>${a}</b><span>${escapeHtml(b)}</span></div>`).join('')}
      <div class="dr" style="grid-template-columns:1fr"><span class="xs">Приложение: ${p.m+p.f+p.d} фото · Собственник ______ Наниматель ______</span></div></div></div>`,
  foot:B('Скачать PDF','data-act="toast" data-a="PDF сохранён в «Загрузки»"')+B('Отправить собственнику','data-act="toast" data-a="Акт отправлен собственнику на почту"','sec')+L('Готово','data-act="acceptDone"')})},()=>{st.s3.accept=1});

def('W81',3,'Предложение адаптации',()=>page({
  top:'',
  body:`<span class="settling-mark" aria-hidden="true">${I.house}</span>
    <div class="card"><div class="s center" style="color:var(--ink)">Помочь освоиться на новом месте? Это необязательно</div>
      <div class="ticks mt8">${['План первой недели: поликлиника, школа, маршруты','Кружки и секции для детей по интересам','Сообщества и места рядом с домом'].map(t=>`<div>${I.tick}<span>${t}</span></div>`).join('')}</div></div>
    <div class="spacer"></div>`,
  foot:B('Да, помочь освоиться','data-act="adaptYes"')+B('Не сейчас','data-act="adaptNo"','sec')+`<div class="xs center">Включить адаптацию можно позже на главной</div>`}));

def('W36',3,'Адаптация · разделы',()=>page({tab:'plan',
  top:H('Адаптация'),
  body:`<div class="note" style="color:var(--ink)">Вы в Москве 3 дня. Расскажите, что вам интересно, — агент подберёт занятия и места</div>
    ${[
      ['Занятия для семьи','Подборка по возрасту и интересам · 2 минуты','W68','Выбрать'],
      ['План первой недели','5 дел: поликлиника, школа, маршруты','W69','Открыть'],
      ['Гид по району','Магазины, аптеки, врачи, парки','W37','Открыть'],
      ['Прогулки-квесты','Маршруты по району с заданиями','W70','Открыть'],
      ['Для ребёнка','Кружки по интересам, трекер адаптации','W38','Открыть'],
      ['Для родителей','Сообщества, афиша, маршруты','W39','Открыть'],
      ['Бытовые услуги','Интернет, мастера, УК','W40','Открыть'],
    ].map(([t,s,g,a])=>`<button class="card" data-go="${g}"><div class="row"><span class="t">${t}</span>${more(a)}</div><div class="s mt4">${s}</div></button>`).join('')}`}));

const PEOPLE_ACT=[
  {k:'pool',t:'Бассейн «Дельфин»',s:'Даша, 8 лет · 600 м · пробное бесплатно',who:['Даша, 8']},
  {k:'umka',t:'Развивающий центр «Умка»',s:'Миша, 3 года · 300 м · группы по утрам',who:['Миша, 3']},
  {k:'run',t:'Беговой клуб в парке «Фили»',s:'Анна и Дмитрий · 1,2 км · по субботам',who:['Анна','Дмитрий']},
  {k:'chess',t:'Шахматный клуб',s:'Даша, 8 лет · 900 м · вт и чт',who:['Даша, 8']},
  {k:'yoga',t:'Йога в парке',s:'Анна · 400 м · сб, вс 9:00 · бесплатно',who:['Анна']},
];
def('W68',3,'Подборка занятий',()=>{const f=st.people;const list=PEOPLE_ACT.filter(a=>f==='Все'||a.who.includes(f));return page({
  top:H('Занятия для семьи'),
  body:`<div class="note" style="color:var(--ink)">Агент подобрал занятия рядом с домом по возрасту детей. Отметьте, что нравится, — подборка станет точнее</div>
    <div class="chips nowrap" data-single>${['Все','Анна','Дмитрий','Даша, 8','Миша, 3'].map(p=>`<button class="chip sm ${p===f?'on':''}" data-act="people" data-a="${p}">${p}</button>`).join('')}</div>
    ${list.map(a=>`<div class="card"><div class="row top-a">${activityThumb(a.k)}<div class="stack grow"><span class="t">${a.t}</span><div class="s">${a.s}</div></div></div><div class="chips mt8" data-single><button class="chip sm beige ${st.liked[a.k]===1?'on':''}" data-act="like" data-a="${a.k}:1">Нравится</button><button class="chip sm beige ${st.liked[a.k]===-1?'on':''}" data-act="like" data-a="${a.k}:-1">Не то</button></div></div>`).join('')}
    <button class="link" style="margin:0;text-align:left;padding:4px 2px" data-go="W47">Другие интересы — напишите агенту ›</button>`,
  foot:B('Готово — к плану первой недели','data-go="W69"')+L('Пропустить','data-go="W36" data-replace')})});

def('W69',3,'План первой недели',()=>page({
  top:H('План первой недели'),
  body:`<div class="card"><div style="font:700 11.5px Inter;margin-bottom:6px" data-cnt="Сделано {n} из 6">Сделано 2 из 6</div><div class="bar" data-clbar><i style="width:33%"></i></div></div>
    <div data-cl data-total="6" class="stack" style="gap:8px">
    ${CHK('Пн · Прикрепиться к поликлинике','Через Госуслуги, 10 минут',true)}
    ${CHK('Вт · Отнести документы в школу','Школа №1234, 9:00–12:00',true)}
    ${CHK('Ср · Пройти маршрут до работы','35 мин · метро + пешком',false,`<span class="more" data-act="info" data-a="routeWork">Маршрут ›</span>`)}
    ${CHK('Чт · Записать ребёнка на пробное занятие','Робототехника, по интересам',false,`<span class="more" data-go="W38">Открыть ›</span>`)}
    ${CHK('Пт · Прогулка-квест по району','1,5 часа, для всей семьи',false,`<span class="more" data-go="W70">Открыть ›</span>`)}
    ${CHK('Сб · Встреча новосёлов','Двор дома, 12:00 · соседи и дети',false)}</div>
    <div class="note">Пункты необязательные: отмечайте сделанное, остальное останется в плане</div>`,
  foot:B('К разделам адаптации','data-go="W36"')}));

def('W37',3,'Гид по району',()=>{const items=[['Детская поликлиника №99','Прикрепление через Госуслуги','700 м','Врачи'],['Парк «Москворецкий»','Детская площадка, велодорожки','500 м','Парки'],['Супермаркет','Круглосуточно','150 м','Магазины'],['Аптека','Ежедневно до 23:00','250 м','Аптеки'],['Стоматология для детей','Приём по записи','900 м','Врачи']].filter(i=>st.guide==='Всё'||i[3]===st.guide);return page({tab:'plan',
  top:H('Ваш район'),
  body:`<div class="chips" data-single>${['Всё','Магазины','Аптеки','Врачи','Парки'].map(c=>`<button class="chip sm ${c===st.guide?'on':''}" data-act="guide" data-a="${c}">${c}</button>`).join('')}</div>
    ${mapPh('Карта района с метками',130,[[100,50,8,'var(--primary)'],[200,90,8,'var(--accent)'],[280,40,8,'var(--primary)'],[150,100,8,'var(--ok)']])}
    ${items.map(([t,s,d])=>`<div class="card"><div class="row"><span class="t">${t}</span><b style="font:700 11.5px Inter">${d}</b></div><div class="xs">${s}</div></div>`).join('')}`})});

def('W70',3,'Прогулки-квесты',()=>page({
  top:H('Прогулки-квесты'),
  body:`<div class="note" style="color:var(--ink)">Маршрут с заданиями — способ узнать район вместе с детьми</div>
    ${mapPh('Карта маршрута с точками',130,[[60,80,7,'var(--accent)'],[140,50,7,'var(--accent)'],[220,90,7,'var(--accent)'],[300,60,7,'var(--accent)']])}
    <div data-single class="stack" style="gap:8px">${[['«Найди 3 детские площадки»','1 час · 2,5 км · для детей 5–10 лет'],['«Где купить хлеб и мороженое»','40 мин · 1,8 км · вся семья']].map(([t,s],i)=>`<button class="card row ${st.quest===i?'on':''}" data-act="quest" data-a="${i}" style="justify-content:flex-start;gap:12px;${st.quest===i?'box-shadow:inset 0 0 0 2px var(--primary)':''}"><span class="thumb" style="width:44px;height:44px"></span><div class="stack"><span class="t" style="font-size:14px">${t}</span><span class="xs">${s}</span></div></button>`).join('')}</div>
    ${AG('После квеста отмечу найденные места в вашем гиде по району')}`,
  foot:B('Начать квест','data-act="questStart"')}));

def('W38',3,'Для ребёнка',()=>{const kid=st.kid;const list=Object.entries(ACTIVITIES).filter(([k,a])=>a.kid===kid&&(st.kidCat==='Все'||a.cat===st.kidCat));return page({tab:'plan',
  top:H('Для ребёнка'),
  body:`<div class="chips" data-single>${['Даша, 8','Миша, 3'].map(k=>`<button class="chip sm ${k.startsWith(kid)?'on':''}" data-act="kid" data-a="${k.split(',')[0]}">${k}</button>`).join('')}</div>
    <button class="card row" data-act="edit" data-a="kidInterest" style="padding:10px 14px"><span class="xs" style="color:var(--ink);font-weight:600">По интересам ${kid==='Даша'?'Даши':'Миши'}: ${escapeHtml(kid==='Даша'?(st.profile.kidInterest||'техника, футбол'):'плавание, развивашки')}</span><span class="more">Изменить ›</span></button>
    <div class="chips" data-single>${['Все','Кружки','Секции'].map(c=>`<button class="chip sm ${c===st.kidCat?'on':''}" data-act="kidCat" data-a="${c}">${c}</button>`).join('')}</div>
    ${list.map(([k,a])=>`<button class="card" data-act="activity" data-a="${k}"><div class="row top-a" style="justify-content:flex-start;gap:12px">${activityThumb(k)}<div class="stack grow"><span class="t">${a.t}</span><span class="s">${a.sub}</span><span class="activity-action">${st.signed&&st.signed[k]?'Вы записаны ✓':'Подробнее и запись ›'}</span></div><span class="activity-distance">${a.dist}</span></div></button>`).join('')||'<div class="note">Ничего не нашли — попробуйте другой фильтр</div>'}
    <button class="card row" data-go="W71"><div class="stack"><span class="t">Трекер адаптации ${kid==='Даша'?'Даши':'Миши'}</span><span class="xs">Настроение и советы психолога</span></div>${more('Открыть')}</button>
    <div class="spacer"></div>${L('← Ко всем разделам адаптации','data-go="W36"')}`})});

def('W79',3,'Кружок · подробнее',()=>{const key=st.act||'robo';const a=ACTIVITIES[key];return page({
  top:H(a.t),
  body:`${key==='robo'?'':media(ACTIVITY_IMAGES[key])}
    ${KV([['Возраст',a.age],['Когда',a.when],['Где',a.where],['Цена',a.price]])}
    ${AG(a.ag)}`,
  foot:B('Записаться на пробное','data-act="signTrial"')+L('Позвонить в студию','data-act="toast" data-a="Звоним в студию…"')})});

def('W71',3,'Трекер адаптации ребёнка',()=>{const bars=[18,22,40,24,40,46,58,44,58,62,78,64,80];return page({
  top:H('Как ребёнок привыкает'),
  body:`<div class="note" style="color:var(--ink)">Отмечайте настроение раз в день — агент подскажет, когда и как поддержать</div>
    <div class="card"><span style="font:700 12px Inter">Настроение за 2 недели</span><div class="chart" id="chart">${bars.map((h,i)=>`<i class="${[0,1,3].includes(i)?'lo':''}" style="height:${h}px"></i>`).join('')}</div></div>
    <div class="sec">Как сегодня?</div>
    <div class="moods" data-single>${['😢','🙁','😐','🙂','😄'].map((e,i)=>`<button class="${st.mood===i?'on':''}" data-act="mood" data-a="${i}">${e}</button>`).join('')}</div>
    ${AG('Настроение растёт третью неделю. Совет: пригласите одноклассника в гости в выходные')}`,
  foot:B('Сохранить отметку','data-act="moodSave"')})});

def('W39',3,'Для родителей',()=>{const j=st.joined;return page({tab:'plan',
  top:H('Для родителей'),
  body:`<button class="card row" data-act="edit" data-a="interest" style="padding:10px 14px"><span class="xs" style="color:var(--ink);font-weight:600">По вашим интересам: ${escapeHtml(st.profile.interest||'йога, настолки, природа')}</span><span class="more">Изменить</span></button>
    ${[['games','Клуб настольных игр','Пт 19:00 · 800 м','Записаться','Вы записаны ✓'],['yoga','Йога в парке','Сб, вс 9:00 · бесплатно','Записаться','Вы записаны ✓'],['khor','Родители Хорошёво','Чат района · 1 200 участников','Вступить','Вы в чате ✓'],['house','Соседи по дому','Чат дома · 86 участников','Вступить','Вы в чате ✓']].map(([k,t,s,a,ok])=>`<button class="card" data-act="join" data-a="${k}"><div class="row"><span class="t">${t}</span>${j[k]?`<span class="more" style="color:var(--ok)">${ok}</span>`:more(a)}</div><div class="xs mt4">${s}</div></button>`).join('')}
    <button class="card row" data-go="W40"><div class="stack"><span class="t">Бытовые услуги</span><span class="xs">Интернет, мастер, управляющая компания</span></div>${more('Открыть')}</button>`})});

def('W40',3,'Бытовые услуги',()=>page({tab:'plan',
  top:H('Бытовые услуги'),
  body:`${[['internet','Интернет','3 провайдера в вашем доме'],['master','Мастер на час','Сантехник, электрик, сборка мебели'],['uk','Управляющая компания','ГБУ «Жилищник» · +7 495 000-00-00'],['boxes','Вывоз коробок','От 1 500 ₽']].map(([k,t,s])=>`<button class="card" data-act="info" data-a="${k}"><div class="row"><span class="t">${t}</span>${more()}</div><div class="xs mt4">${s}</div></button>`).join('')}
    <div class="note">Через месяц агент спросит, как вы освоились</div>`}),
  el=>{setTimeout(()=>{if(el===curEl)push('через месяц','Месяц на новом месте! Как вы освоились? Оцените переезд',()=>go('W49'))},3500)});

def('W50',3,'Оценка переезда (финиш)',()=>page({
  top:'',
  body:`<div class="h2 mt16">Как прошёл переезд?</div>
    <div class="stars" id="stars">${[1,2,3,4,5].map(i=>`<button class="${i<=(st.rate2||5)?'on':''}" data-act="rate2" data-a="${i}" aria-label="${i}">${I.star}</button>`).join('')}</div>
    <div class="sec">Что получилось хорошо</div>${CH(['Быстро нашли квартиру','Перевозка без проблем','Дети легко освоились','Помог агент'],['Быстро нашли квартиру','Помог агент'],{sm:true})}
    <div class="sec">Что было сложно</div>${CH(['Документы','Перевозка вещей','Поиск жилья','Адаптация','Ничего'],['Документы'],{sm:true})}
    <div class="sec">Расскажите своими словами</div><textarea class="in" placeholder="Что улучшить в сервисе?"></textarea>`,
  foot:B('Отправить','data-act="feedback" data-a="1"')+L('Пропустить','data-act="feedback"')}));

/* =========================================================
   Навигация
   ========================================================= */
const stage=document.getElementById('stage');
const footerSizes=new ResizeObserver(entries=>{
  for(const {target} of entries){
    if(!target.isConnected){footerSizes.unobserve(target);continue;}
    target.parentElement.style.setProperty('--footer-height',target.offsetHeight+'px');
  }
});
let stack=[],curEl=null,sheetEl=null,dimEl=null,sheetTrigger=null;
const HOME_IDS=['W10','W86','W63','W64','W82','W65'];
// The paper and the standalone props share the screen's coordinates.
const CUTOUT_SCENES={
  preparation:{disc:1,props:[2,3]},
  family:{disc:1,props:[2,3]},
  city:{disc:1,props:[2,3]},
  paperwork:{disc:1,props:[3]},
  transport:{disc:1,props:[2],foreground:2}
};
const LANDING_ART=[
  [1,54,18,266,206],
  [2,248,99,77,145],
  [3,5,71,249,178]
];
const LANDING_BRANCH=[4,246,0,144,122];
const SCENE_PHOTOS={budget:'money',housing:'apartment',settling:'settling-interior'};
function sceneLayers(scene,layers,disc=null,canvasHeight=null){
  const vertical=value=>canvasHeight?`${value/canvasHeight*100}%`:`${value}px`;
  return layers.map(([asset,x,y,width,height])=>{
    const style=`left:${x/3.9}%;top:${vertical(y)};width:${width/3.9}%;height:${vertical(height)}`;
    if(asset===disc)return `<span class="scene-layer scene-disc" style="${style}"></span>`;
    return `<img class="scene-layer" data-asset="${asset}" src="illustrashion/editorial-layers/${scene}-${asset}.png" alt="" decoding="async" style="${style}">`;
  }).join('');
}
function scenePhoto(scene){
  return `<img class="scene-photo" src="illustrashion/editorial-scenes/${SCENE_PHOTOS[scene]??scene}.webp" alt="" decoding="async">`;
}
function artwork(container,className,markup,height){
  const layer=document.createElement('div');
  layer.className=className;
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML=markup;
  if(height)layer.style.height=height+'px';
  container.prepend(layer);
}
function addEditorialLayout(el,id){
  const design=EDITORIAL_SCENES[id];
  if(!design)return;
  const {scene,height,navigation,panels:[upperEnd,lowerStart],heading,layers}=design;
  const body=el.querySelector('.body');
  const nav=el.querySelector('.top,.homebar');
  const navHeight=nav?navigation+8:0;
  const statusHeight=el.querySelector('.status')?52:0;
  const headerHeight=statusHeight+navHeight;
  el.style.setProperty('--nav-height',navHeight+'px');
  const isApartment=['W24','W61','W85'].includes(id);
  const hasMatchingArt=(!isApartment||curVar().addr===VARIANTS[0].addr)&&(id!=='W79'||!st.act||st.act==='robo');
  const art=hasMatchingArt?layers:[];
  if(!body||id==='W85'){
    if(art.length)artwork(el,'editorial-scene',scenePhoto(scene));
    el.classList.add('art-full');
    return;
  }
  const label=nav?.querySelector('.ttl');
  const screenTitle=id==='W47'?'Агент':['W12','W18','W24','W79'].includes(id)?label?.textContent:heading;
  if(label)label.hidden=true;
  if(screenTitle){
    const tidy=text=>text.trim().replace(/\s+/g,' ');
    const existing=[...body.querySelectorAll('.h1,.h2')]
      .find(child=>tidy(child.textContent)===tidy(screenTitle));
    if(!existing?.matches('h1')){
      const title=document.createElement('h1');
      title.className='h1';
      title.textContent=screenTitle;
      existing?.remove();
      body.prepend(title);
    }
  }else if(label?.textContent&&!body.querySelector('.h1,.h2,.big')){
    const title=document.createElement('h1');
    title.className='h1';
    title.textContent=label.textContent;
    body.prepend(title);
  }
  const interlude=body.querySelector('.editorial-interlude');
  if(interlude){
    el.classList.add('art-interlude');
    const branch=[...LANDING_BRANCH];
    branch[2]=id==='W01'?-16:6;
    artwork(interlude,'editorial-scene',sceneLayers('landing',LANDING_ART,1,252));
    artwork(interlude,'landing-branch',sceneLayers('landing',[branch],null,252));
    return;
  }
  const low=lowerStart!==null && upperEnd===null;
  el.classList.toggle('art-top',low);
  el.classList.toggle('art-bottom',!low);
  const panel=document.createElement('div');
  panel.className='editorial-panel';
  panel.append(...body.childNodes);
  body.append(panel);
  if(low){
    const foot=el.querySelector(':scope > .foot');
    if(foot)footerSizes.observe(foot);
    el.style.setProperty('--header-height',headerHeight+'px');
    el.style.setProperty('--status-height',statusHeight+'px');
    const seam=art.length?Math.max(lowerStart,headerHeight):headerHeight;
    const space=document.createElement('div');
    space.className='editorial-space';
    space.style.height=seam+'px';
    body.prepend(space);
    if(!art.length)return;
    const split=CUTOUT_SCENES[scene];
    const overhang=8;
    if(split){
      const foreground=art.find(([asset,,,,,order])=>split.foreground===asset||(split.props.includes(asset)&&order>0));
      const background=art.filter(([asset])=>asset===split.disc||(split.props.includes(asset)&&asset!==foreground?.[0]));
      artwork(el,'editorial-scene scene-paper',sceneLayers(scene,background,split.disc),seam+20);
      if(foreground){
        const [asset,x,,width,height]=foreground;
        artwork(el,'editorial-foreground',sceneLayers(scene,[[asset,x,seam+overhang-height,width,height]]));
      }
    }else{
      artwork(el,'editorial-scene',scenePhoto(scene),seam+20);
    }
    // The clipping edge follows the opaque panel. Artwork stays fixed behind it.
    const followPanel=()=>{
      const offset=body.scrollTop;
      const exposedEdge=Math.max(0,seam-offset+Math.max(0,overhang-offset));
      el.style.setProperty('--visible-art-edge',exposedEdge+'px');
    };
    followPanel();
    body.addEventListener('scroll',followPanel,{passive:true});
  }else{
    const seam=upperEnd??lowerStart??headerHeight;
    const keepArt=art.length?Math.max(0,Math.min(168,height-seam-56)):0;
    panel.style.setProperty('--panel-height',Math.max(0,seam-headerHeight)+'px');
    panel.style.setProperty('--art-space',keepArt+'px');
    panel.querySelectorAll(':scope > .spacer').forEach(item=>item.remove());
    if(art.length){
      el.style.setProperty('--bottom-art-seam',seam+'px');
      artwork(el,'editorial-scene',scenePhoto(scene));
    }
  }
}
function build(id){
  const wrapper=document.createElement('div');
  wrapper.innerHTML=SCR[id].render().trim();
  const el=wrapper.firstElementChild;
  el.dataset.id=id;
  addEditorialLayout(el,id);
  return el;
}
function show(id,mode){
  stage.querySelectorAll('.push').forEach(p=>p.remove());
  if(id!=='W18')st.pick=null;
  const el=build(id);
  const old=curEl;
  if(old){old.inert=true;old.setAttribute('aria-hidden','true')}
  if(old&&mode==='fwd'){el.classList.add('from-r')}
  else if(old&&mode==='back'){el.classList.add('from-l')}
  else if(old&&mode==='fade'){el.classList.add('fade-in')}
  if(mode==='back'&&old){stage.appendChild(el);old.style.zIndex=2;}else stage.appendChild(el);
  curEl=el;
  if(SCR[id].mount) SCR[id].mount(el);
  if(mode&&old){
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      el.classList.remove('from-r','from-l','fade-in');
      if(mode==='fwd')old.classList.add('to-l');else if(mode==='back')old.classList.add('to-r');else old.classList.add('fade-out');
      setTimeout(()=>old.remove(),360);
    }));
  } else if(old) old.remove();
  savePlans();
}
function go(id,opt={}){
  if(SHEETS[id]) return openSheet(id);
  if(!SCR[id]) return toast('Экран '+id+' не найден');
  closeSheet(true);
  if(HOME_IDS.includes(id)) id=currentHome();
  if(opt.reset){stack=[id];return show(id,'fade')}
  if(opt.replace&&stack.length){stack[stack.length-1]=id;return show(id,'fade')}
  if(stack[stack.length-1]===id) return refresh();
  stack.push(id);show(id,opt.anim||'fwd');
}
function back(){
  if(sheetEl) return closeSheet();
  if(stack.length<2){const h=st.signedIn&&st.hasPlan?currentHome():'W01';if(stack[0]!==h){stack=[h];show(h,'back')}return}
  stack.pop();let id=stack[stack.length-1];if(HOME_IDS.includes(id)){id=currentHome();stack[stack.length-1]=id}
  show(id,'back');
}
function refresh(){if(!curEl)return;const id=curEl.dataset.id;const sc=curEl.querySelector('.body')?.scrollTop||0;const el=build(id);stage.replaceChild(el,curEl);curEl=el;if(SCR[id].mount)SCR[id].mount(el);const b=el.querySelector('.body');if(b)b.scrollTop=sc}
function goHome(){const h=currentHome();stack=[h];show(h,'back')}
function goHomeFade(){const h=currentHome();stack=[h];show(h,'fade')}

/* sheets */
function openSheet(id,custom){
  closeSheet(true);
  const s=custom||SHEETS[id];
  sheetTrigger=document.activeElement;
  if(curEl)curEl.inert=true;
  dimEl=document.createElement('div');dimEl.className='dim';dimEl.dataset.act='closeSheet';
  sheetEl=document.createElement('div');sheetEl.className='sheet';sheetEl.setAttribute('role','dialog');sheetEl.setAttribute('aria-modal','true');sheetEl.tabIndex=-1;
  if(id)sheetEl.dataset.screenId=id;
  sheetEl.innerHTML=`<div class="grab"></div><div class="sb">${typeof s.html==='function'?s.html():s.html}</div>${s.foot?`<div class="sf">${typeof s.foot==='function'?s.foot():s.foot}</div>`:''}`;
  const design=EDITORIAL_SCENES[id];
  if(design){
    const art=document.createElement('div');
    art.className='sheet-art';
    art.setAttribute('aria-hidden','true');
    art.innerHTML=scenePhoto(design.scene);
    sheetEl.querySelector('.sb').prepend(art);
  }
  const heading=sheetEl.querySelector('.h2');
  if(heading)sheetEl.setAttribute('aria-label',heading.textContent);
  stage.append(dimEl,sheetEl);
  const panel=sheetEl,dim=dimEl;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(sheetEl!==panel)return;
    dim.classList.add('show');panel.classList.add('show');
    (panel.querySelector('input,button:not([disabled]),a[href],summary')||panel).focus({preventScroll:true});
  }));
  if(s.mount) s.mount(sheetEl);
}
function closeSheet(instant){
  if(!sheetEl)return;const s=sheetEl,d=dimEl;sheetEl=dimEl=null;
  s.inert=true;
  if(curEl)curEl.inert=false;
  if(sheetTrigger?.isConnected)sheetTrigger.focus({preventScroll:true});
  sheetTrigger=null;
  if(instant){s.remove();d.remove();return}
  s.classList.remove('show');d.classList.remove('show');setTimeout(()=>{s.remove();d.remove()},360);
}
function info(key){const [t,txt,btn]=INFO[key];openSheet(null,{html:`<div class="h2" style="font-size:20px">${t}</div><div class="s" style="color:var(--ink);font-size:14px;white-space:pre-line">${txt}</div>`,foot:B('Понятно','data-act="closeSheet"')+(btn?B(btn[0],`data-go="${btn[1]}"`,'sec'):'')})}

/* toast & push */
let toastT;
function toast(msg){let t=stage.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';stage.appendChild(t)}t.textContent=msg;requestAnimationFrame(()=>t.classList.add('show'));clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),1900)}
function push(title,text,onTap){
  const p=document.createElement(onTap?'button':'div');p.className='push';p.innerHTML=`<span class="ai"></span><div class="grow"><div class="pt">Переезд с семьёй<span>${escapeHtml(title)}</span></div><div class="px">${escapeHtml(text)}</div></div>`;
  stage.appendChild(p);requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('show')));
  const hide=()=>{p.classList.remove('show');setTimeout(()=>p.remove(),450)};
  p.onclick=()=>{hide();onTap&&onTap()};setTimeout(hide,6000);
}

/* =========================================================
   Действия
   ========================================================= */
const val=sel=>(curEl.querySelector(sel)||{}).value||'';
const setStep=(path,v=1)=>{const [s,k]=path.split('.');st[s][k]=v};
const ACT={
  back:()=>back(),
  home:()=>goHome(),
  closeSheet:()=>closeSheet(),
  sheet:a=>openSheet(a),
  info:a=>info(a),
  toast:a=>toast(a),
  tab:a=>{
    const map={plan:currentHome(),flat:st.variants.length?'W18':'W16',docs:'W62',agent:(curEl.dataset.id==='W52')?'W47':'W52',prof:'W41'};
    const id=map[a];if(id==='W47')return go('W47');
    stack=[id];show(id,'fade');
  },
  tabGo:a=>{stack=[a];show(a,'fade')},
  /* вход */
  register:()=>{const n=val('#rname').trim(),p=val('#rphone').trim(),ok=curEl.querySelector('#ragree').classList.contains('on');const e=curEl.querySelector('#rerr');
    const badPhone=p.replace(/\D/g,'').length<10&&!p.includes('@');
    const m=!n?'Как к вам обращаться?':badPhone?'Проверьте телефон или почту':!ok?'Нужно согласие с условиями':'';
    curEl.querySelector('#rname').classList.toggle('err',!n);curEl.querySelector('#rphone').classList.toggle('err',badPhone);
    if(m){e.hidden=false;e.textContent=m;return}go('W06')},
  login:()=>{const p=val('#lphone').trim();const e=curEl.querySelector('#lerr');if(p.replace(/\D/g,'').length<10&&!p.includes('@')){e.hidden=false;e.textContent='Введите телефон или почту';curEl.querySelector('#lphone').classList.add('err');return}go('W06')},
  otp:()=>{const code=[...curEl.querySelectorAll('#otp input')].map(i=>i.value).join('');if(code.length<4){toast('Введите 4 цифры');return}
    if(code===st.smsCode){
      st.signedIn=true;
      if(st.hasPlan)goHomeFade();else go('W08');
    }else{go('W07',{replace:true});setTimeout(()=>{const ins=curEl.querySelectorAll('#otp input');ins.forEach((x,i)=>x.value=code[i]||'')},0)}},
  resend:()=>{go('W06',{replace:true});toast('Новый код отправлен')},
  buildPlan:()=>{
    const move={from:val('#mfrom').trim()||'Ростов-на-Дону',to:val('#mto').trim()||'Москва',when:curEl.querySelector('[data-act-tg="nowhen"] .on')?'Дата не выбрана':(val('#mwhen').trim()||'Август 2027')};
    if(startingAnother){
      otherMoves.push(st);
      st={...fresh(),signedIn:true,plus:st.plus,tariff:st.tariff};
      startingAnother=false;
    }
    st.move=move;
    st.profile.move=`${move.from} → ${move.to} · ${move.when.toLowerCase()}`;
    st.hasPlan=true;
    goHomeFade();
    toast('План переезда готов');
  },
  newMove:()=>{startingAnother=true;go('W08')},
  switchMove:a=>{
    const next=otherMoves[+a];
    if(!next)return;
    closeSheet(true);
    otherMoves[+a]=st;
    st={...next,signedIn:true,plus:st.plus,tariff:st.tariff};
    startingAnother=false;
    goHomeFade();
  },
  /* шаги */
  stepDone:a=>{if(a==='s1.district'&&!st.districtPicked)return toast('Сначала выберите район');setStep(a);const [s]=a.split('.');const back={s1:'W72',s2:'W73',s3:'W74'}[s];
    if(s==='s1'&&allDone(st.s1,S1)){toast('Этап 1 «Подготовка» готов')}
    if(s==='s3'&&a==='s3.cargo')toast('Перевозка вещей готова');
    returnTo(back)},
  skip:a=>{st.skipKey=a;openSheet('W75')},
  skipYes:()=>{setStep(st.skipKey,'skip');closeSheet(true);const s=st.skipKey.split('.')[0];refresh();toast('Шаг пропущен — можно вернуться в любой момент')},
  cityTab:a=>{st.cityTab=a;refresh()},
  skipQ:()=>{st.qOpen=false;refresh();toast('Показываем популярные районы')},
  dist:a=>{st.district=a;st.districtPicked=true;if(!st.s1.district)st.s1.district=.5;go('W14')},
  rooms:a=>{st.rooms=+a;refresh()},
  roomsTo1:()=>{st.rooms=1;st.district='Хорошёво-Мнёвники';st.districtPicked=true;go('W14')},
  budgetDone:()=>{const b=calcBudget();if(b.month>st.budget)return go('W15');st.s1.budget=1;if(!done(st.s1.district))st.s1.district=1;if(allDone(st.s1,S1))toast('Этап 1 «Подготовка» готов');returnTo('W72')},
  keepBudget:()=>{st.s1.budget=1;if(!done(st.s1.district))st.s1.district=1;if(allDone(st.s1,S1))toast('Этап 1 «Подготовка» готов');returnTo('W72')},
  toFlats:()=>{st.variants.length?go('W18'):go('W16')},
  edit:a=>{const labels={move:'Переезд',who:'Кто переезжает',home:'Жильё и бюджет',work:'Работа',near:'Что важно рядом',special:'Особые потребности',budget:'Бюджет в месяц, ₽',interest:'Ваши интересы',kidInterest:'Интересы Даши'};
    const cur=a==='budget'?String(st.budget):(st.profile[a]||'');
    openSheet(null,{html:`<div class="h2" style="font-size:20px">${labels[a]}</div><input class="in" id="editv" value="${escapeHtml(cur)}" style="background:var(--bg)" ${a==='budget'?'inputmode="numeric"':''}><div class="xs">Ответ необязательный — агент использует его, чтобы подбор был точнее</div>`,
      foot:B('Сохранить',`data-act="editSave" data-a="${a}"`),mount:s=>setTimeout(()=>s.querySelector('#editv').focus(),300)})},
  editSave:a=>{const v=sheetEl.querySelector('#editv').value.trim();if(a==='budget'){const n=parseInt(v.replace(/\D/g,''))||st.budget;st.budget=n;st.profile.home=`2 комнаты · до ${money(n)} ₽`}else st.profile[a]=v;closeSheet();refresh();toast('Сохранено — агент учтёт')},
  /* жильё */
  autopick:()=>{st.plus?go('W57'):(st.afterPay='W57',openSheet('W19'))},
  addLink:()=>{const v=val('#flatlink').trim();if(!v){curEl.querySelector('#flatlink').classList.add('err');curEl.querySelector('#linkerr').hidden=false;return}if(!/^https?:\/\/[^\s.]+\.[^\s]+/.test(v)||/example/.test(v)){st.badLink=v;return go('W17')}
    toast(addVariant()?'Объявление добавлено':'Это объявление уже в списке');go('W18',{replace:true})},
  saveManual:()=>{const addr=val('#maddr').trim();const price=parseInt(val('#mprice').replace(/\D/g,''));curEl.querySelector('#maddr').classList.toggle('err',!addr);curEl.querySelector('#mprice').classList.toggle('err',!price);if(!addr||!price){curEl.querySelector('#merr').hidden=false;return}const area=val('#marea')||'50';const rooms=(curEl.querySelector('.chips .on')||{}).textContent||'2';
    const ok=addVariant({t:`${rooms}-комн., ${area} м²`,d:'Хорошёво',dl:'Хорошёво-Мнёвники',price,m:83,addr});toast(ok?'Вариант сохранён':'Такой вариант уже есть в списке');
    stack=stack.filter(x=>!['W58','W17','W16','W18'].includes(x));stack.push('W18');show('W18','back')},
  sort:a=>{st.sort=a;refresh()},
  need:a=>{const k=st.needs.indexOf(a);k>=0?st.needs.splice(k,1):st.needs.push(a);refresh()},
  pickDistrict:a=>{st.district=a;st.districtPicked=true;if(!st.s1.district)st.s1.district=.5;toast('Район выбран: '+a);refresh()},
  pickStart:()=>{st.pick=[];refresh()},
  varMenu:a=>{const v=st.variants[+a];openSheet(null,{html:`<div class="h2" style="font-size:20px">${escapeHtml(v.t)} · ${v.d}</div><div class="s" style="color:var(--ink)">${money(v.price)} ₽/мес · ${escapeHtml(v.addr)}</div>`,foot:B('Открыть карточку',`data-act="openVar" data-a="${a}"`)+B('Удалить из списка',`data-act="delVar" data-a="${a}"`,'sec')})},
  cancelView:()=>openSheet(null,{html:'<div class="h2" style="font-size:20px">Отменить просмотр?</div><div class="s" style="color:var(--ink)">Собственнику придёт СМС об отмене. Записаться снова можно из карточки квартиры</div>',foot:B('Отменить просмотр','data-act="cancelViewYes"')+B('Оставить','data-act="closeSheet"','sec')}),
  cancelViewYes:()=>{closeSheet(true);st.booking.iso='';toast('Просмотр отменён, собственнику отправлено СМС');stack=stack.filter(x=>!['W59','W60','W83','W84'].includes(x));if(stack[stack.length-1]!=='W24')stack.push('W24');show('W24','back')},
  saveTicket:()=>{const num=val('#tnum').trim(),tr=val('#ttrain').trim();if(!num&&!tr){curEl.querySelector('#terr').hidden=false;return}const mode=(curEl.querySelector('.chips .on')||{}).textContent||'Поезд';st.ticket={...st.ticket,mode,num,dep:val('#tdep'),arr:val('#tarr'),train:tr,short:tr?tr.split(',')[0]:'билет '+num};st.ticketSet=true;ACT.stepDone('s3.tickets')},
  openVar:a=>{st.vi=+a;closeSheet(true);go('W24')},
  vi:a=>{st.vi=+a;refresh()},
  compare:()=>{st.cmp=null;if(st.variants.length<2)return toast('Добавьте хотя бы 2 варианта, чтобы сравнить');if(st.variants.length>3&&!st.plus){st.afterPay='W23';return openSheet('W19')}go('W23')},
  freeContinue:()=>{closeSheet();if(st.afterPay==='W23'&&curEl.dataset.id==='W18'){st.pick=[];refresh()}},
  pickVar:a=>{const i=+a;const p=st.pick;const k=p.indexOf(i);if(k>=0)p.splice(k,1);else if(p.length>=3)return toast('Бесплатно — не больше 3 вариантов');else p.push(i);refresh()},
  pickCancel:()=>{st.pick=null;refresh()},
  compareFree:()=>{st.cmp=[...st.pick];st.pick=null;go('W23')},
  delVar:a=>{const v=st.variants[+a];if(!v)return;openSheet(null,{html:`<div class="h2" style="font-size:20px">Удалить вариант?</div><div class="s" style="color:var(--ink)">${escapeHtml(v.t)} · ${v.d}, ${money(v.price)} ₽/мес. Его можно будет добавить снова по ссылке</div>`,
    foot:B('Удалить',`data-act="delYes" data-a="${a}"`)+B('Отмена','data-act="closeSheet"','sec')})},
  delYes:a=>{const i=+a;st.variants.splice(i,1);st.cmp=null;st.vi=Math.max(0,Math.min(st.vi,st.variants.length-1));closeSheet(true);toast('Вариант удалён');
    if(!st.variants.length){st.s2.add=0;stack=['W16'];return show('W16','fade')}
    if(curEl.dataset.id==='W24'){stack=stack.filter(x=>x!=='W24');if(stack[stack.length-1]!=='W18')stack.push('W18');return show('W18','back')}refresh()},
  addAuto:a=>{const x=AUTO[+a];if(!st.variants.some(v=>v.addr===x.addr)){st.variants.push({...x});st.s2.add=1;toast('Добавлено в сравнение')}refresh()},
  addAllAuto:()=>{AUTO.forEach(x=>{if(!st.variants.some(v=>v.addr===x.addr))st.variants.push({...x})});st.s2.add=1;toast('Все варианты добавлены');stack=['W18'];show('W18','fade')},
  subscribe:()=>{st.afterPay=null;openSheet('W19')},
  toPay:()=>go('W20'),
  paymentCard:a=>{st.payCard=a;refresh()},
  pay:()=>{
    st.cardLast=st.payCard||'4242';
    if(st.cardLast==='0002')return go('W21',{replace:true});
    st.plus=true;
    st.renewalOff=false;
    go('W22',{replace:true});
    setTimeout(()=>push('сейчас','Семья+ активна до 28 ноября'),700);
  },
  plusGo:a=>{const h=currentHome();
    if(a==='W18'&&!st.variants.length)a='W16';
    const paths={W23:['W18','W23'],W18:['W18'],W57:['W18','W57'],W77:[h,'W74','W76','W77'],W27:[h,'W73','W27']};
    stack=paths[a]||[a];show(a,'fade')},
  toBooking:()=>{bookingDraft=null;go(st.booking.address===curVar().addr&&st.booking.fmt==='video'?'W83':'W59')},
  fmt:a=>{
    bookingDraft={address:curVar().addr,date:val('#bdate'),hours:val('#bhours'),minutes:val('#bminutes')};
    go(a==='video'?'W83':'W59',{replace:true});
  },
  finishTime:()=>{
    if(!val('#bhours')||!val('#bminutes')){
      validateBookingTime();
      curEl.querySelector('#berr').textContent='Выберите часы и минуты';
      curEl.querySelector('#berr').hidden=false;
      curEl.querySelector('#bhours[aria-invalid], #bminutes[aria-invalid]')?.focus();
      return;
    }
    const summary=curEl.querySelector('#btime');
    summary.parentElement.open=false;
    summary.focus();
  },
  saveBooking:()=>{
    const date=curEl.querySelector('#bdate');
    const validDate=date.validity.valid;
    const validTime=validateBookingTime();
    markInvalid(date,!validDate);
    const error=curEl.querySelector('#berr');
    error.hidden=validDate&&validTime;
    if(!error.hidden){
      error.textContent=validDate?'Выберите часы и минуты':validTime?'Выберите дату просмотра':'Выберите дату и время просмотра';
      (validDate?curEl.querySelector('#btime'):date).focus();
      return;
    }
    const iso=date.value;
    const d=new Date(iso+'T12:00');
    st.booking={fmt:curEl.dataset.id==='W83'?'video':'live',iso,date:d.getDate()+' '+MONTHS[d.getMonth()],time:val('#bhours')+':'+val('#bminutes'),address:curVar().addr};
    bookingDraft=null;
    go(st.booking.fmt==='video'?'W84':'W60');
  },
  askItem:(a,el)=>{if(el.classList.contains('done'))return;el.classList.add('done');el.textContent='✓'+el.textContent.slice(1);const n=curEl.querySelectorAll('.ask button.done').length;curEl.querySelector('#askn').textContent=n;curEl.querySelector('#askbar').style.width=n/5*100+'%'},
  shot:()=>{const s=curEl.querySelector('#shots');s.textContent=+s.textContent+1;toast('Снимок сохранён в карточку варианта')},
  ctog:(a,el)=>el.classList.toggle('off'),
  ctog2:()=>toast('Звонок на паузе'),
  endCall:()=>{toast('Звонок завершён');stack.pop();go('W26')},
  rate:a=>{st.rate=+a;curEl.querySelectorAll('#stars button').forEach((b,i)=>b.classList.toggle('on',i<+a))},
  rate2:a=>{st.rate2=+a;curEl.querySelectorAll('#stars button').forEach((b,i)=>b.classList.toggle('on',i<+a))},
  pickFlat:()=>{if(!st.rate)return toast('Сначала поставьте оценку квартире');st.s2.view=1;st.s2.compare=st.s2.compare||1;go('W27')},
  saveRate:()=>{if(!st.rate)return toast('Сначала поставьте оценку квартире');st.s2.view=1;toast('Оценка сохранена — сводка обновлена');stack=['W18'];show('W18','fade')},
  checkDeal:()=>{if(!st.plus){st.afterPay='W27';return openSheet('W19')}ACT.confirmDeal()},
  confirmDeal:()=>{const left=[...curEl.querySelectorAll('[data-cl] .chk:not(.on) .t')].map(e=>e.textContent);if(curEl.dataset.id!=='W27'||!left.length){st.dealLeft=curEl.dataset.id==='W27'?0:(st.dealLeft||0);return go('W29')}
    const identityChecks=[...curEl.querySelectorAll('[data-cl] .chk')].slice(0,2);
    if(identityChecks.some(item=>!item.classList.contains('on'))){st.dealLeft=left.length;return go('W28')}
    openSheet(null,{html:`<div class="h2" style="font-size:20px">Не проверено: ${plur(left.length,'пункт','пункта','пунктов')}</div><ul style="margin:4px 0 0 18px;font-size:13.5px;line-height:1.6">${left.map(x=>`<li>${x}</li>`).join('')}</ul><div class="s" style="color:var(--ink)">Без этого можно потерять залог или спорить о мебели при выезде. Проверьте до подписания</div>`,foot:B('Вернуться к проверке','data-act="closeSheet"')+B('Всё равно подтвердить',`data-act="confirmForce" data-a="${left.length}"`,'sec')})},
  confirmForce:a=>{st.dealLeft=+a;closeSheet(true);go('W29')},
  flatDone:()=>{st.s2.check=1;Object.keys(st.s2).forEach(k=>{if(!done(st.s2[k]))st.s2[k]=1});toast('Этап 2 «Подбор жилья» готов');stack=[currentHome()];show(stack[0],'fade')},
  /* переезд */
  pickTickets:()=>{st.plus?go('W77'):(st.afterPay='W77',openSheet('W19'))},
  ticketPick:a=>{st.ticketPick=+a;refresh()},
  ticketApply:()=>{st.ticket={...TICKETS[st.ticketPick],num:'7012 3456 7890'};st.ticketSet=true;toast('Билеты выбраны: '+st.ticket.short);back()},
  day:a=>{const d=+a;const m=st.calMode||'load';if(m==='load'){if(d>st.deliver)return toast('Загрузка не может быть позже доставки');st.load=d;st.calMode='deliver'}else{if(d<st.load)return toast('Доставка не может быть раньше загрузки');st.deliver=d}refresh()},
  calMode:a=>{st.calMode=a;refresh()},
  showCarriers:()=>{st.s3.cargo=.5;go('W31')},
  carrierSort:a=>{st.carrierSort=a;refresh()},
  carrier:a=>{st.carrier=a;refresh()},
  bookCarrier:()=>{st.failed=st.failed||[];if(st.carrier==='ГрузТранс'&&!st.failed.includes('ГрузТранс')){st.failed.push('ГрузТранс');st.failedCarrier='ГрузТранс';st.carrier=(CARRIERS.find(c=>!st.failed.includes(c.n))||{}).n;return go('W32')}st.booked=st.carrier;toast('Бронь подтверждена: «'+st.carrier+'»');go('W33',{replace:true});setTimeout(()=>push('сейчас','Груз прибудет завтра с 12 до 16'),1800)},
  carrierRebook:a=>{st.carrier=a;st.booked=a;st.s3.cargo=.5;stack.pop();toast('Бронь подтверждена: «'+a+'»');go('W33',{replace:true})},
  tdir:a=>{st.tdir=a;refresh()},
  orderTransfer:()=>{st.s3.transfer=1;toast('Трансфер заказан на 14 и 15 августа');returnTo('W74')},
  photo:a=>{
    const picker=document.getElementById('photo-file');
    const move=st;
    picker.onchange=()=>{
      const image=picker.files[0];
      picker.value='';
      if(!image||!image.type.startsWith('image/')||st!==move)return;
      st.inspectionUploads??={m:[],f:[],d:[]};
      st.inspectionUploads[a].push(URL.createObjectURL(image));
      st.photos[a]++;
      if(curEl.dataset.id==='W35')refresh();
      toast('Фото добавлено');
    };
    picker.click();
  },
  acceptDone:()=>{st.s3.accept=1;go('W81')},
  adaptYes:()=>{st.s3.adapt=1;stack=[currentHome(),'W36'];show('W36','fwd')},
  adaptNo:()=>{toast('Включить адаптацию можно позже на главной');goHomeFade()},
  people:a=>{st.people=a;refresh()},
  like:a=>{const [k,v]=a.split(':');st.liked[k]=+v},
  guide:a=>{st.guide=a;refresh()},
  quest:a=>{st.quest=+a;refresh()},
  questStart:()=>toast('Квест начат — первая точка в 200 м от дома'),
  kid:a=>{st.kid=a;refresh()},
  kidCat:a=>{st.kidCat=a;refresh()},
  activity:a=>{st.act=a;go('W79')},
  signTrial:()=>{st.signed=st.signed||{};st.signed[st.act||'robo']=1;toast('Записали на пробное занятие — придёт напоминание');back()},
  mood:a=>{st.mood=+a},
  moodSave:()=>{toast('Отметка сохранена');back()},
  join:a=>{st.joined[a]=!st.joined[a];refresh();if(st.joined[a])toast('Готово!')},
  feedback:a=>{toast(a?'Спасибо! Отзыв отправлен':'Можно оценить позже в профиле');goHomeFade()},
  /* прочее */
  docSeg:a=>{st.docSeg=a;refresh()},
  doc:a=>{st.docOpen=a;go('DOC')},
  upload:a=>{const f=document.getElementById('file');const origin=curEl;f.onchange=async()=>{const file=f.files[0];if(!file)return;f.value='';
      try{
        if(!file.size)throw new Error('Empty file');
        await file.slice(0,1).arrayBuffer();
      }catch{if(curEl===origin)go('W51');return}
      if(curEl!==origin)return;
      if(a==='doc'){st.uploads.push({k:'u'+Date.now(),t:file.name.replace(/\.[^.]+$/,''),s:'Загружено только что'});refresh();toast('Документ загружен')}
      else if(a==='ticket'){st.ticket={...TICKETS[0],num:'7012 3456 7890'};st.ticketSet=true;refresh();toast('Билет распознан и сохранён в «Документы»')}
      else toast('Фото добавлено')};f.click()},
  plan:a=>{st.plan=a;refresh()},
  applyPlan:()=>{st.tariff=st.plan;toast('Тариф изменён. Письмо с подтверждением на почте');back()},
  unsub:()=>{closeSheet(true);st.renewalOff=true;refresh();toast('Автопродление отключено')},
  logout:()=>openSheet(null,{html:'<div class="h2" style="font-size:20px">Выйти из аккаунта?</div><div class="s" style="color:var(--ink)">План переезда и документы сохранятся — войдите снова по номеру телефона</div>',foot:B('Выйти','data-act="logoutYes"')+B('Отмена','data-act="closeSheet"','sec')}),
  logoutYes:()=>{closeSheet(true);st.signedIn=false;startingAnother=false;stack=['W04'];show('W04','fade')},
  retry:()=>{if(!navigator.onLine)return toast('Всё ещё нет сети');back()},
  agentRetry:()=>{st.chat=st.chat||[];st.chat.push(['ai','В Ясенево 3 школы из топ-300 рядом, в Митино — 2. Зато в Митино ближе к детским садам и дешевле аренда.'],['acts']);stack.pop();if(stack[stack.length-1]!=='W47')stack.push('W47');show('W47','back')},
  send:()=>{const inp=curEl.querySelector('#chatin');const t=inp.value.trim();if(!t)return;inp.value='';st.chat=st.chat.filter(m=>m[0]!=='acts');st.chat.push(['me',t]);
    const box=curEl.querySelector('#msgs');box.insertAdjacentHTML('beforeend',chatItem(['me',t])+chatItem(['typing']));const b=curEl.querySelector('.body');b.scrollTop=b.scrollHeight;
    setTimeout(()=>{if(/ясенев/i.test(t)){st.chat.pop();st.failedMsg=t;return go('W46',{replace:true})}
      const r=reply(t);st.chat.push(['ai',r],['acts']);if(curEl.dataset.id==='W47')refresh()},1100)},
};
function reply(t){
  if(/бюджет|стоим|деньг|цен/i.test(t)) return 'При бюджете до '+money(st.budget)+' ₽ подходят Хорошёво-Мнёвники (≈ 91 000 ₽ в месяц со всеми расходами) и Митино (≈ 84 000 ₽). Посчитать подробно?';
  if(/школ|сад/i.test(t)) return 'Рядом с Хорошёво-Мнёвниками 3 школы из топ-300 и 4 детских сада, в Митино — 2 школы и 3 сада.';
  if(/документ/i.test(t)) return 'Для переезда понадобятся паспорта, свидетельства о рождении детей, договор аренды и медкарта ребёнка. Я веду чек-лист во вкладке «Документы».';
  return 'Учту это в анкете. Могу показать подходящие районы на карте, сравнить их или посчитать бюджет.';
}
function addVariant(x){st.s2.add=1;
  const base=VARIANTS[0];
  const n=x||[...VARIANTS,...EXTRA].find(e=>!st.variants.some(v=>v.addr===e.addr));
  if(!n)return false;
  if(st.variants.some(v=>v.addr===n.addr&&v.t===n.t))return false;
  st.variants.push({...base,school:450,m:84,owner:'Николай',floor:'5/9 эт.',sn:'Школа №1234',sr:'Рейтинг 4.7',...n,full:n.price+6000});return true}
function returnTo(id){const i=stack.lastIndexOf(id);if(i>=0){stack=stack.slice(0,i+1);show(id,'back')}else{stack.pop();stack.push(id);show(id,'back')}}

function markInvalid(control,invalid){
  control.classList.toggle('err',invalid);
  if(invalid)control.setAttribute('aria-invalid','true');
  else control.removeAttribute('aria-invalid');
}
function validateBookingTime(){
  const hours=curEl.querySelector('#bhours');
  const minutes=curEl.querySelector('#bminutes');
  markInvalid(hours,!hours.value);
  markInvalid(minutes,!minutes.value);
  markInvalid(curEl.querySelector('#btime'),!hours.value||!minutes.value);
  return Boolean(hours.value&&minutes.value);
}

/* делегирование кликов */
stage.addEventListener('change',e=>{
  if(e.target.matches('#bhours,#bminutes')){
    const hours=val('#bhours'),minutes=val('#bminutes');
    curEl.querySelector('#btime-value').textContent=hours&&minutes?hours+':'+minutes:'—:—';
    if(curEl.querySelector('#btime').classList.contains('err'))validateBookingTime();
  }
  if(e.target.matches('#bdate')&&e.target.validity.valid)markInvalid(e.target,false);
  const error=curEl.querySelector('#berr');
  if(error&&!curEl.querySelector('.booking-fields .err'))error.hidden=true;
});
stage.addEventListener('input',e=>{
  if(e.target.id!=='flatlink')return;
  e.target.classList.remove('err');
  curEl.querySelector('#linkerr').hidden=true;
});
stage.addEventListener('click',e=>{
  const t=e.target.closest('[data-act],[data-go],[data-tg],[data-chk],[data-chkbox],[data-sw]');if(!t||!stage.contains(t))return;
  // сначала вложенные действия внутри чекбокса (Подробнее ›)
  if(t.dataset.act){
    const single=t.closest('[data-single]');
    if(single&&(t.classList.contains('chip')||t.parentElement===single||t.closest('.seg'))){single.querySelectorAll(':scope > .on, :scope > button').forEach(b=>b.classList.remove('on'));t.classList.add('on')}
    e.stopPropagation();const f=ACT[t.dataset.act];if(f)f(t.dataset.a,t);return;
  }
  if(t.dataset.go){e.stopPropagation();return go(t.dataset.go,{replace:t.hasAttribute('data-replace')})}
  if(t.hasAttribute('data-tg')){const single=t.closest('[data-single]');if(single){single.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===t))}else t.classList.toggle('on');
    const p=t.closest('[data-act-tg="nowhen"]');if(p){const w=curEl.querySelector('#mwhen');w.disabled=t.classList.contains('on');w.style.opacity=w.disabled?.45:1}return}
  if(t.hasAttribute('data-sw')){t.classList.toggle('on');return}
  if(t.hasAttribute('data-chkbox')||t.hasAttribute('data-chk')){const row=t.hasAttribute('data-chkbox')?t.closest('.chk'):t;row.classList.toggle('on');const cl=row.closest('[data-cl]');if(cl){const n=cl.querySelectorAll('.chk.on').length,tot=+cl.dataset.total;
    curEl.querySelectorAll('[data-cnt]').forEach(x=>x.textContent=x.dataset.cnt.replace('{n}',n));curEl.querySelectorAll('[data-clbar] i').forEach(x=>x.style.width=n/tot*100+'%');
    if(cl.dataset.key)st[cl.dataset.key]=n}}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')return back();
  if(e.key==='Tab'&&sheetEl){
    const items=[...sheetEl.querySelectorAll('a[href],summary,button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[tabindex="0"]')]
      .filter(el=>el.getClientRects().length);
    const first=items[0],last=items.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
  }
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role="button"][tabindex="0"]')){
    e.preventDefault();
    e.target.click();
  }
});
window.addEventListener('offline',()=>{st.offFrom=curEl&&curEl.dataset.id;go('W45')});
window.addEventListener('online',()=>toast('Сеть снова есть'));

/* Масштаб и вход в приложение */
function fit(){const ph=document.getElementById('phone');if(innerWidth<=500){ph.style.transform='';return}const s=Math.min(1,(innerHeight-40)/868,(innerWidth-40)/414);ph.style.transform=`scale(${s})`}
function clearLegacyHash(){
  if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch{}
}
addEventListener('resize',fit);
addEventListener('pagehide',savePlans);
addEventListener('hashchange',clearLegacyHash);
fit();
clearLegacyHash();
const initialScreen=st.signedIn?(st.hasPlan?currentHome():'W08'):'W01';
stack=[initialScreen];
show(initialScreen);
