/* NOIR DETAIL — логика сайта. Все данные для замены (контакты, услуги, цены, портфолио, отзывы, FAQ) находятся в блоке CFG … КОНЕЦ БЛОКА ДАННЫХ вверху. */
/* ===== ВСЕ ДАННЫЕ ДЛЯ ЗАМЕНЫ ПОД КЛИЕНТА — ЗДЕСЬ ===== */
const CFG={brand:"NOIR DETAIL",phone:"+7 (495) 000-00-00",tel:"+74950000000",
addr:"Москва, ул. Примерная, д. 1 (вымышленный адрес)",hours:"Ежедневно, 9:00–21:00",
tg:"https://t.me/",wa:"https://wa.me/74950000000",
leadEndpoint:null /* сюда адрес вашего обработчика заявок: Telegram-бот, CRM или сервер */};
const CARS={"Седан":1,"Хэтчбек":.9,"Кроссовер":1.2,"Внедорожник":1.4,"Купе":1.05,"Минивэн":1.3};
const S=[
{id:"wash",n:"Детейлинг-мойка",p:3000,d:"2–3 часа",c:"wash",t:"Бесконтактная мойка, очистка колёсных арок и дисков, обезжиривание и сушка без разводов. Хороша как регулярный уход.",x:["Дезинфекция и озонация салона",1.15]},
{id:"pol",n:"Полировка кузова",p:15000,d:"1–3 дня",c:"polish",t:"Убираем паутинку, голограммы и мелкие царапины, возвращаем глубину цвета. Снимается минимум лака, мастер заранее замеряет толщину покрытия.",x:["Много глубоких царапин",1.3]},
{id:"cer",n:"Керамическое покрытие",p:20000,d:"2–4 дня",c:"ceramic",t:"Твёрдый защитный слой даёт глянец, отталкивает воду и грязь, облегчает мойку. Наносится после подготовки и полировки.",x:["С предварительной полировкой",1.45]},
{id:"ppf",n:"Антигравийная плёнка PPF",p:45000,d:"3–5 дней",c:"ppf",t:"Прозрачная плёнка защищает от сколов и царапин на капоте, бампере, крыльях и зеркалах. Можно закрыть зоны риска или весь кузов.",x:["Весь кузов вместо зон риска",2.4]},
{id:"int",n:"Химчистка салона",p:12000,d:"1–2 дня",c:"interior",t:"Глубокая чистка потолка, сидений, ковров и пластика с разборкой по необходимости. Убирает пятна и запахи.",x:["Сильные загрязнения или запахи",1.3]},
{id:"wrap",n:"Оклейка цветной плёнкой",p:70000,d:"4–6 дней",c:"ppf",t:"Меняем цвет кузова глянцевой, матовой или сатиновой плёнкой. Плёнка защищает лак и при правильной эксплуатации снимается без повреждения покрытия.",x:["Сложные элементы и проёмы дверей",1.3]},
{id:"tin",n:"Тонировка стёкол",p:6000,d:"3–4 часа",c:"wash",t:"Плёнка с учётом требований закона. Аккуратные края без пузырей, подбор степени затемнения.",x:["Удаление старой тонировки",1.25]},
{id:"hl",n:"Восстановление фар",p:3500,d:"2–3 часа",c:"polish",t:"Шлифовка и полировка помутневших фар, защитный лак. Свет становится ярче, вид свежее.",x:["Сильное помутнение или трещины",1.4]}];
const FILT={all:"Все",polish:"Полировка",ceramic:"Керамика",ppf:"PPF",interior:"Химчистка",wash:"Детейлинг-мойка"};
const IM={wash:["s-wash","50% 42%"],pol:["s-pol","50% 50%"],cer:["s-cer","50% 50%"],ppf:["s-ppf","50% 45%"],int:["s-int","50% 50%"],wrap:["s-wrap","50% 55%"],hl:["s-hl","50% 50%"],tin:["s-tin","50% 50%"]};
const W=[["BMW M4 (пример)","polish","Полировка кузова","Убрали матовый налёт и мелкие царапины, вернули цвет и глянец.","bmw"],
["Porsche 911 Turbo (пример)","ceramic","Керамическое покрытие","Подготовили кузов и нанесли керамику: глубокий чёрный цвет, грязь держится хуже.","porsche"],
["Mercedes-AMG GLE 63 (пример)","ppf","Антигравийная плёнка PPF","Мойка, подготовка кузова и защита зон риска плёнкой.","merc"],
["Tesla Model 3 (пример)","wash","Детейлинг-мойка","Полная мойка и обработка кузова после зимней грязи.","tesla"],
["Audi SQ7 (пример)","polish","Полировка кузова","Убрали грязь и мелкие царапины, вернули ровный глянец.","audi"],
["Range Rover Sport (пример)","ceramic","Керамическое покрытие","Подготовка кузова и керамика: насыщенный цвет и защита от грязи.","rr"],
["Химчистка салона (пример)","interior","Химчистка салона","Убрали пятна и загрязнения с кожи, вернули ровный цвет и свежий вид салона.","int"]];
const R=[["Алексей","Genesis G80","Сделали керамику, машина блестит, после мойки грязь почти не держится.",5],["Мария","BMW X5","Понравилось, что мастер заранее показал состояние лака и назвал итоговую цену.",5],["Дмитрий","Lexus RX","Сделали химчистку салона, пятна и запах ушли. Вернул машину в срок.",4]];
const F=[["Чем керамическое покрытие отличается от воска?","Воск держится недели и быстро смывается. Керамика образует твёрдый слой, который служит годами, лучше защищает от реагентов и даёт более стойкий глянец."],
["Сколько времени занимает полировка?","От одного до трёх дней в зависимости от размера автомобиля и состояния лака. Точный срок называем после осмотра."],
["Как долго служит керамика?","При правильном уходе обычно от года до нескольких лет. Срок зависит от выбранного состава и условий эксплуатации."],
["Можно ли наносить керамику на новый автомобиль?","Да. Но на новом кузове тоже бывают мелкие дефекты после перевозки, поэтому часто делают лёгкую полировку и затем покрытие."],
["Зачем нужна антигравийная плёнка?","Она принимает на себя удары камней и мелкие царапины. Сколы на лаке потом убрать сложно, а плёнку можно заменить."],
["Нужно ли готовить автомобиль перед нанесением покрытия?","Нет, подготовку делаем мы: мойка, очистка кузова от въевшейся грязи и при необходимости полировка. Достаточно приехать на автомобиле."],
["Как ухаживать за автомобилем после детейлинга?","Первые дни не мыть, затем использовать бесконтактную мойку и мягкие микрофибры. Подробную памятку мы выдаём после работ."],
["Нужно ли предварительно записываться?","Да, лучше записаться заранее: так мы подготовим материалы и закрепим за вами мастера. Консультацию можно получить по телефону или в мессенджере."]];
const WY=[["Опытные специалисты","Мастера работают с разными типами лака и материалов.","M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
["Профессиональное оборудование","Машинки, лампы и инструменты для безопасной работы с лаком.","M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2-2z"],
["Качественные материалы","Подбираем составы под задачу и состояние кузова.","M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"],
["Контроль на каждом этапе","Проверяем результат под светом после каждого шага.","M20 6L9 17l-5-5"],
["Индивидуальный подход","Предлагаем решение под вашу машину и бюджет.","M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v5h-3v-2H6v2H3z"]];
/* ===== КОНЕЦ БЛОКА ДАННЫХ ===== */
const IMGS={
 "p-porsche-a": "images/p-porsche-a.jpg",
 "p-porsche-b": "images/p-porsche-b.jpg",
 "p-bmw-a": "images/p-bmw-a.jpg",
 "p-bmw-b": "images/p-bmw-b.jpg",
 "p-merc-a": "images/p-merc-a.jpg",
 "p-merc-b": "images/p-merc-b.jpg",
 "p-tesla-a": "images/p-tesla-a.jpg",
 "p-tesla-b": "images/p-tesla-b.jpg",
 "p-rr-a": "images/p-rr-a.jpg",
 "p-rr-b": "images/p-rr-b.jpg",
 "p-audi-a": "images/p-audi-a.jpg",
 "p-audi-b": "images/p-audi-b.jpg",
 "p-int-a": "images/p-int-a.jpg",
 "p-int-b": "images/p-int-b.jpg",
 "s-wash": "images/s-wash.jpg",
 "s-pol": "images/s-pol.jpg",
 "s-cer": "images/s-cer.jpg",
 "s-ppf": "images/s-ppf.jpg",
 "s-int": "images/s-int.jpg",
 "s-wrap": "images/s-wrap.jpg",
 "s-hl": "images/s-hl.jpg",
 "s-tin": "images/s-tin.jpg"
};
const lz="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.style.backgroundImage='url("'+IMGS[el.dataset.bg]+'")';lz.unobserve(el)}}),{rootMargin:"400px"}):null;
function lazy(){document.querySelectorAll("[data-bg]:not([data-l])").forEach(el=>{el.dataset.l=1;if(lz)lz.observe(el);else el.style.backgroundImage='url("'+IMGS[el.dataset.bg]+'")'})}

const $=s=>document.querySelector(s),rub=n=>Math.round(n/100)*100,fmt=n=>rub(n).toLocaleString("ru-RU")+" ₽";
let U=0;const car=(h=40,k=++U)=>`<svg viewBox="0 0 400 150" aria-hidden="true"><defs><linearGradient id="g${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${h} 12% 46%)"/><stop offset="1" stop-color="hsl(${h} 14% 16%)"/></linearGradient></defs><path d="M18 112Q22 88 68 82L118 52Q134 43 166 42H250Q286 46 312 70L352 78Q388 84 388 112Z" fill="url(#g${k})" stroke="#C6A46A" stroke-opacity=".5"/><path d="M132 56L168 48H244Q270 52 290 70H126Z" fill="#0c0d0f" opacity=".75"/><g fill="#0c0d0f" stroke="#555"><circle cx="105" cy="114" r="25"/><circle cx="305" cy="114" r="25"/></g><circle cx="105" cy="114" r="11" fill="#2d3036"/><circle cx="305" cy="114" r="11" fill="#2d3036"/></svg>`;
const art=(h,w)=>`<div class="art" style="--c1:hsl(${h} 14% 20%)">${car(h)}</div>`;
$("#hcar").remove();const ab=$("#acar").closest(".art");ab.style.cssText="aspect-ratio:3/2;border-radius:var(--r);place-items:center;background:radial-gradient(circle at 70% 25%,#2a2620,#0c0d0f 70%);box-shadow:inset 0 0 0 10px #0c0d0f,inset 0 0 0 11px rgba(198,164,106,.5)";ab.setAttribute("role","img");ab.setAttribute("aria-label","Логотип NOIR DETAIL");ab.insertAdjacentHTML("beforeend",'<div style="text-align:center"><div style="font-size:clamp(56px,10vw,96px);font-weight:800;letter-spacing:.08em;color:var(--ac);line-height:1">ND</div><div class="logo" style="font-size:clamp(16px,2.6vw,24px);margin-top:14px">NOIR <b>DETAIL</b></div><div style="color:var(--mut);font-size:12px;letter-spacing:.2em;text-transform:uppercase;margin-top:10px">Детейлинг-центр · Москва</div></div>');$("#acar").remove();
document.querySelectorAll("#phh,#ft").forEach(a=>{a.textContent=CFG.phone;a.href="tel:"+CFG.tel});$("#bph").href="tel:"+CFG.tel;$("#ftg").href=CFG.tg;$("#fwa").href=CFG.wa;
$("#sv").innerHTML=S.map((s,i)=>`<article class="card"><div class="art" data-bg="${IM[s.id][0]}" style="background-color:#16181b;background-position:${IM[s.id][1]};background-size:cover" role="img" aria-label="${s.n}"></div><div class="cb"><h3>${s.n}</h3><p>${s.t}</p><div class="meta"><span>от <b>${fmt(s.p)}</b></span><span>${s.d}</span></div><a class="btn g" href="#prices" data-calc="${s.id}">Рассчитать стоимость</a></div></article>`).join("");
$("#wy").innerHTML=WY.map(w=>`<div><svg viewBox="0 0 24 24"><path d="${w[2]}"/></svg><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("");
$("#fl").innerHTML=Object.entries(FILT).map(([k,v],i)=>`<button data-f="${k}" class="${i?"":"on"}">${v}</button>`).join("");
const NOBA={};const ba=k=>NOBA[k]?`<div class="ba one"><div class="ph" data-bg="p-${k}-a" role="img" aria-label="Фото работы"></div></div>`:`<div class="ba"><div class="ph" data-bg="p-${k}-a" role="img" aria-label="После"></div><div class="bf"><div class="ph" data-bg="p-${k}-b" role="img" aria-label="До"></div></div><span class="tag" style="left:10px">До</span><span class="tag" style="right:10px">После</span><div class="hd"></div><input type="range" min="0" max="100" value="50" aria-label="Сравнение до и после"></div>`;
function drawPf(f="all"){$("#pf").innerHTML=W.map((w,i)=>f=="all"||w[1]==f?`<article class="card">${ba(w[4])}<div class="cb"><h3>${w[0]}</h3><div class="meta"><b>${w[2]}</b></div><p>${w[3]}</p><button class="btn g" data-z="${i}">Открыть крупнее</button></div></article>`:"").join("")}
drawPf();
$("#pl").innerHTML=S.filter(s=>["wash","pol","cer","ppf","int","wrap"].includes(s.id)).map(s=>`<div><span>${s.n}</span><b>от ${fmt(s.p)}</b></div>`).join("");
const opt=a=>a.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join("");
$("#cs").innerHTML=opt(S.map(s=>[s.id,s.n]));$("#fs").innerHTML="<option value=''>Нужна консультация</option>"+opt(S.map(s=>[s.n,s.n]));
$("#cc").innerHTML=opt(Object.keys(CARS).map(k=>[k,k]));
function calc(){const s=S.find(x=>x.id==$("#cs").value),m=CARS[$("#cc").value];
$("#cx").innerHTML=`<option value="0">Стандартный объём</option><option value="1" ${$("#cx").value=="1"?"selected":""}>${s.x[0]}</option>`;
const k=$("#cx").value=="1"?s.x[1]:1,lo=s.p*m*k;$("#cr").innerHTML=`Ориентировочно<br><strong>${fmt(lo)} – ${fmt(lo*1.25)}</strong><p class="note">Предварительный расчёт без осмотра. Срок: ${s.d}.</p>`;return s}
$("#calc").addEventListener("change",e=>{if(e.target.id!="cx")$("#cx").value="0";calc()});calc();
$("#cgo").onclick=()=>{const s=calc();$("#fs").value=s.n;document.querySelector("[name=car]").value||0;document.querySelector("[name=comment]").value=`Кузов: ${$("#cc").value}. Расчёт: ${$("#cr strong")?.textContent||document.querySelector("#cr strong").textContent}`};
$("#rv").innerHTML=R.map(r=>`<article class="card rv"><div class="cb"><span class="st">${"★".repeat(r[3])}${"☆".repeat(5-r[3])}</span><p>«${r[2]}»</p><div class="meta"><b>${r[0]}, ${r[1]}</b><span>пример</span></div></div></article>`).join("");
$("#fq").innerHTML=F.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
$("#cl").innerHTML=`<p>Адрес</p><strong>${CFG.addr}</strong><p style="margin-top:18px">Телефон</p><strong><a href="tel:${CFG.tel}">${CFG.phone}</a></strong><p style="margin-top:18px">Время работы</p><strong>${CFG.hours}</strong><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px"><a class="btn" href="tel:${CFG.tel}">Позвонить</a><a class="btn g" href="${CFG.wa}" target="_blank" rel="noopener">WhatsApp</a><a class="btn g" href="${CFG.tg}" target="_blank" rel="noopener">Telegram</a></div>`;
/* события */
const nv=$("#nv"),bg=$("#bg");bg.onclick=()=>{const o=nv.classList.toggle("o");bg.setAttribute("aria-expanded",o)};nv.onclick=e=>{if(e.target.tagName=="A"){nv.classList.remove("o");bg.setAttribute("aria-expanded",false)}};
addEventListener("scroll",()=>$("#hd").classList.toggle("s",scrollY>20),{passive:true});
document.addEventListener("click",e=>{const t=e.target;
if(t.dataset.calc){$("#cs").value=t.dataset.calc;$("#cx").value="0";calc()}
if(t.dataset.f){document.querySelectorAll("#fl button").forEach(b=>b.classList.toggle("on",b==t));drawPf(t.dataset.f)}
if(t.dataset.z!==undefined){const w=W[t.dataset.z];$("#dgc").innerHTML=`${ba(w[4])}<div class="cb" style="padding:24px"><h3>${w[0]}</h3><div class="meta"><b>${w[2]}</b></div><p>${w[3]} Работа демонстрационная.</p></div>`;dg.showModal()}});
document.addEventListener("input",e=>{if(e.target.type=="range"){e.target.closest(".ba").style.setProperty("--p",e.target.value+"%")}});
let drag=null;const setP=(b,x)=>{const r=b.getBoundingClientRect(),p=Math.max(0,Math.min(100,(x-r.left)/r.width*100));b.style.setProperty("--p",p+"%");b.querySelector("input").value=p};
document.addEventListener("pointerdown",e=>{const b=e.target.closest(".ba:not(.one)");if(!b)return;drag=b;if(e.pointerType=="mouse")setP(b,e.clientX)});
document.addEventListener("pointermove",e=>{if(drag)setP(drag,e.clientX)});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,()=>{drag=null}));
const dg=$("#dg");dg.addEventListener("click",e=>{if(e.target==dg)dg.close()});
/* форма: отправка вынесена в одну функцию — сюда подключается Telegram-бот или CRM */
async function submitLead(d){if(!CFG.leadEndpoint)return{demo:true};const r=await fetch(CFG.leadEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});return{demo:false,ok:r.ok}}
const fr=$("#fr");fr.date.min=new Date().toISOString().slice(0,10);
fr.phone.addEventListener("input",()=>{let d=fr.phone.value.replace(/\D/g,"");if(d[0]=="8")d="7"+d.slice(1);if(d&&d[0]!="7")d="7"+d;d=d.slice(0,11);let o=d?"+7":"";if(d.length>1)o+=" ("+d.slice(1,4);if(d.length>4)o+=") "+d.slice(4,7);if(d.length>7)o+="-"+d.slice(7,9);if(d.length>9)o+="-"+d.slice(9,11);fr.phone.value=o});
const bar=document.querySelector(".bar");fr.addEventListener("focusin",()=>bar.classList.add("h"));fr.addEventListener("focusout",e=>{if(!fr.contains(e.relatedTarget))bar.classList.remove("h")});
fr.addEventListener("submit",async e=>{e.preventDefault();let bad=0,first=null;const err=(n,m)=>{fr[n].nextElementSibling.textContent=m;if(m){bad++;first=first||fr[n]}};
err("name",fr.name.value.trim().length<2?"Укажите имя":"");
const dg2=fr.phone.value.replace(/\D/g,"");err("phone",!(dg2.length==11&&/^[78]/.test(dg2)||dg2.length==10)?"Введите телефон в формате +7 900 000-00-00":"");
err("car",fr.car.value.trim().length<2?"Укажите марку и модель":"");if(!fr.consent.checked){$("#ce").textContent="Подтвердите согласие на обработку данных";bad++;first=first||fr.consent}else $("#ce").textContent="";if(bad){first.focus();return}
const d=Object.fromEntries(new FormData(fr));const r=await submitLead(d);
$("#fo").innerHTML=`<div class="ok">${r.demo?"Демо-режим: данные проверены, но заявка никуда не отправлена, потому что сервер не подключён.":"Заявка отправлена. Мы свяжемся с вами в ближайшее время."}</div>`;if(r.demo||r.ok)fr.reset();$("#fo").scrollIntoView({block:"center",behavior:"smooth"})});
const cnt=el=>{const t=+el.dataset.n,d=+el.dataset.d||0,s=el.dataset.s||"",t0=performance.now(),f=now=>{const p=Math.min(1,(now-t0)/1400);el.textContent=(t*(1-Math.pow(1-p,3))).toFixed(d).replace(".",",")+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("in");io.unobserve(el);const n=el.querySelector("[data-n]");if(n)cnt(n);setTimeout(()=>{el.classList.remove("rv0","in");el.style.removeProperty("--d")},1800)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"}):null;
function reveal(){document.querySelectorAll(".card,.why>div,.pl,.step,.club>div,.stat,.rate,details,h2,.lead").forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;el.style.setProperty("--d",Math.min([...el.parentElement.children].indexOf(el),5)*90+"ms");if(!io)return;el.classList.add("rv0");io.observe(el)})}
const d0=drawPf;drawPf=f=>{d0(f);reveal()};
document.addEventListener("click",e=>{const t=e.target;if(t.dataset&&t.dataset.svc){fr.service.value=t.dataset.svc;fr.comment.value=t.dataset.pk?"Пакет: "+t.dataset.pk:""}});
reveal();lazy();new MutationObserver(lazy).observe(document.body,{childList:true,subtree:true});
