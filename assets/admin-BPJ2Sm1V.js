import{A as e,C as t,D as n,E as r,F as i,I as a,S as o,a as s,c,d as l,f as u,g as d,h as f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,u as b,v as x,w as S}from"./panel-Aqq7aFmd.js";var C=(e,t=document)=>t.querySelector(e),w=e=>Math.round(e).toLocaleString(`ru-RU`),T=C(`#app`),E=await _().catch(e=>{throw T.innerHTML=`<main class="login"><p role="alert">${g(e.message)}</p></main>`,e}),D=[{id:`orders`,name:`Заявки`,draw:P},{id:`prices`,name:`Цены`,draw:F},{id:`colors`,name:`Цвета`,draw:R},{id:`kitchens`,name:`Кухни`,draw:B},{id:`company`,name:`Компания`,draw:function(e){e.innerHTML=`
    <h1>Компания</h1>
    <p class="lead">Название видно в шапке сайта, на номер приходят заявки.</p>
    <form class="card">
      <label class="field"><span>Название</span><input name="name" required maxlength="24" value="${g(E.site.name)}" autocomplete="off" /></label>
      <label class="field"><span>WhatsApp для заявок</span><input name="phone" type="tel" required value="+${g(E.site.phone)}" autocomplete="off" /></label>
      <button class="button">Сохранить</button>
    </form>
    ${E.backups===null?``:`<section class="card copy">
      <h2>Копия базы</h2>
      <p>Заявки, цены, цвета и кухни копируются раз в день. ${E.backups?`Последняя копия: ${new Date(E.backups).toLocaleDateString(`ru-RU`)}`:`Копий пока нет`}</p>
      <a class="plain" href="${p}" download>Скачать копию</a>
    </section>`}`,C(`form`,e).addEventListener(`submit`,async e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.target));await A(()=>E.call(`company`,t),`Сохранено`)&&M()})}}],O=0;function k(e){let t=C(`#toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(O),O=window.setTimeout(()=>t.classList.remove(`on`),3200)}async function A(e,t){try{return await e(),t&&k(t),!0}catch(e){return k(e.message),!1}}C(`#logout`).addEventListener(`click`,()=>A(async()=>{await E.logout(),M()})),window.addEventListener(`hashchange`,M),s(()=>{j()===`orders`&&location.reload()}),M();function j(){return D.find(e=>e.id===location.hash.slice(1))?.id??`orders`}function M(){if(C(`#name`).textContent=E.site.name,C(`#mode`).textContent=E.mode===`server`?`База на сервере, изменения видят все`:`Демо: база в этом браузере`,C(`#logout`).hidden=!E.admin,!E.admin)return N();let e=j();T.innerHTML=`
    <div class="desk">
      <nav aria-label="Разделы админки">${D.map(t=>`<a href="#${t.id}" ${t.id===e?`aria-current="page"`:``}>${t.name}</a>`).join(``)}</nav>
      <main id="page"></main>
    </div>`,D.find(t=>t.id===e).draw(C(`#page`))}function N(){let e=E.mode===`browser`;T.innerHTML=`
    <main class="login"><form>
      <h1>${E.setup?`Придумайте пароль`:`Вход для цеха`}</h1>
      ${e?`<p>Это демо. База лежит в вашем браузере, поэтому пароль не нужен, а изменения увидите только вы на этом устройстве.</p>`:`<p>${E.setup?`Это первый вход. Пароль не короче 8 символов, в базе хранится только его отпечаток.`:`Введите пароль администратора.`}</p>
           <input type="text" name="login" value="admin" autocomplete="username" hidden />
           <label class="field"><span>Пароль</span><input type="password" name="password" required ${E.setup?`minlength="8" autocomplete="new-password"`:`autocomplete="current-password"`} /></label>
           ${E.setup&&E.setupCode?`<label class="field"><span>Код установки из файла config.php</span><input name="code" required autocomplete="off" /></label>`:``}`}
      <p class="error" role="alert"></p>
      <button class="button">${e?`Открыть админку`:E.setup?`Сохранить и войти`:`Войти`}</button>
    </form></main>`,C(`form`,T).addEventListener(`submit`,async e=>{e.preventDefault();try{let t=new FormData(e.target);await E.login(String(t.get(`password`)??``),String(t.get(`code`)??``)),M()}catch(e){C(`.error`,T).textContent=e.message}})}async function P(n,o=`all`){let s;try{s=await E.call(`orders`)}catch(e){n.innerHTML=`<h1>Заявки</h1><p class="lead">${g(e.message)}</p>`;return}if(!s.length){n.innerHTML=`<h1>Заявки</h1><p class="lead">Заявок пока нет. Они появляются здесь, когда посетитель нажимает «Отправить в WhatsApp».${E.mode===`browser`?` Попробуйте сами: соберите кухню на этом же устройстве и отправьте.`:``}</p><p class="next"><a class="button" href="./">Собрать кухню</a></p>`;return}let c=e=>s.filter(t=>t.status===e).length,l=s.filter(e=>o===`all`||e.status===o);n.innerHTML=`
    <h1>Заявки</h1>
    <p class="lead">Номер совпадает с номером в сообщении WhatsApp, так вы поймёте, чья это кухня.</p>
    <div class="filter" role="group" aria-label="Показать">
      ${[{id:`all`,name:`Все`},...b].map(e=>`<button type="button" data-filter="${e.id}" aria-pressed="${e.id===o}">${e.name} <span>${e.id===`all`?s.length:c(e.id)}</span></button>`).join(``)}
    </div>
    <ul class="orders">${l.map(n=>{let o=t(n.query),s=e.find(e=>e.id===o.layout).name;return`<li data-id="${n.id}">
        <div class="what">
          <h2>${n.id}<time datetime="${new Date(n.created).toISOString()}">${new Date(n.created).toLocaleString(`ru-RU`,{day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`})}</time></h2>
          <p>${s}, ${r(o).map(e=>(o[e.key]/100).toLocaleString(`ru-RU`)).join(` × `)} м</p>
          <p>${a(o.facade).name}, верх ${g(i(o.up).name.toLowerCase())}, низ ${g(i(o.low).name.toLowerCase())}</p>
        </div>
        <p class="money">${w(n.total)} ₸</p>
        <label class="field"><span>Статус</span><select name="status">${b.map(e=>`<option value="${e.id}" ${e.id===n.status?`selected`:``}>${e.name}</option>`).join(``)}</select></label>
        <label class="field"><span>Заметка</span><input name="note" maxlength="500" value="${g(n.note)}" autocomplete="off" /></label>
        <div class="acts"><a href="./#${g(n.query)}" target="_blank">Открыть кухню</a><button type="button" class="link" data-remove>Удалить</button></div>
      </li>`}).join(``)||`<li class="empty">С таким статусом заявок нет</li>`}</ul>`,n.querySelectorAll(`[data-filter]`).forEach(e=>e.addEventListener(`click`,()=>P(n,e.dataset.filter))),n.querySelectorAll(`.orders li[data-id]`).forEach(e=>{let t=e.dataset.id;C(`select`,e).addEventListener(`change`,async e=>{await A(()=>E.call(`order-save`,{id:t,status:e.target.value}),`Статус сохранён`)&&P(n,o)}),C(`input`,e).addEventListener(`change`,e=>A(()=>E.call(`order-save`,{id:t,note:e.target.value}),`Заметка сохранена`)),C(`[data-remove]`,e).addEventListener(`click`,async()=>{confirm(`Удалить заявку ${t}? Вернуть её не получится.`)&&await A(()=>E.call(`order-remove`,{id:t}),`Заявка удалена`)&&P(n,o)})})}function F(e){let t=h(E.site.prices),n=S(o);e.innerHTML=`
    <h1>Цены</h1>
    <p class="lead">По этим числам сайт считает кухню.${Object.keys(E.site.prices).length?``:` Сейчас там выдуманные цены для примера.`}</p>
    <form class="prices">
      <div class="groups">${c.map(e=>`<fieldset><legend>${e.name}<small>${e.unit}</small></legend>
        ${e.fields.map(([e,n])=>`<label><span>${n}</span><input inputmode="numeric" name="${e}" value="${w(v(t,e))}" autocomplete="off" /></label>`).join(``)}
      </fieldset>`).join(``)}</div>
      <div class="save"><p>Обычная прямая кухня 3,9 м<b id="sample"></b></p><button type="button" class="plain" id="reset">Вернуть исходные</button><button class="button">Сохранить цены</button></div>
    </form>`;let r=C(`form`,e),i=()=>Object.fromEntries(m.map(e=>{let t=r.elements.namedItem(e).value.replace(/\s/g,``);return[e,/^\d+$/.test(t)?Number(t):NaN]})),a=()=>{let e=i(),t=m.filter(t=>Number.isNaN(e[t]));for(let e of m)r.elements.namedItem(e).toggleAttribute(`aria-invalid`,t.includes(e));t.length||x(h(e)),C(`#sample`).textContent=t.length?`проверьте числа`:`${w(d(n).total)} ₸`};a(),r.addEventListener(`input`,a),r.addEventListener(`submit`,async n=>{n.preventDefault();let r=i(),a=Object.fromEntries(Object.entries(r).filter(([e,n])=>n!==v(t,e)));await A(()=>E.call(`prices`,{prices:a}),`Цены сохранены, сайт уже считает по ним`)&&F(e)}),C(`#reset`,e).addEventListener(`click`,async()=>{confirm(`Вернуть исходные цены? Ваши числа сотрутся.`)&&await A(()=>E.call(`prices-reset`),`Исходные цены вернулись`)&&(x(f),F(e))})}function I(e,t){return`<label class="switch"><input type="checkbox" role="switch" data-visible="${e}" aria-label="Показывать на сайте: ${g(t)}" ${E.site.hidden.includes(e)?``:`checked`} /></label>`}function L(e){e.querySelectorAll(`[data-visible]`).forEach(e=>e.addEventListener(`change`,async()=>{await A(()=>E.call(`hidden`,{id:e.dataset.visible,hidden:!e.checked}),e.checked?`Показываем на сайте`:`Скрыто с сайта`)||(e.checked=!e.checked)}))}function R(e){let t=E.site.decors.map(e=>({...e,image:e.image||void 0})),r=e=>n.filter(t=>t.decors.includes(e)).map(e=>e.name).join(`, `);e.innerHTML=`
    <h1>Цвета фасадов</h1>
    <p class="lead">Новый цвет сразу появится в конструкторе, и кухню можно будет в нём покрутить.</p>
    <form class="card" id="add">
      <h2>Добавить цвет</h2>
      <label class="field"><span>Название</span><input name="name" required maxlength="40" autocomplete="off" /></label>
      <label class="field color"><span>Цвет</span><span class="pick"><input type="color" name="color" value="#7d8f8a" />Нажмите и выберите</span></label>
      <label class="field"><span>Фото рисунка, если есть</span><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" /></label>
      <fieldset class="checks"><legend>Для каких фасадов</legend>${n.map(e=>`<label><input type="checkbox" name="facades" value="${e.id}" checked /> ${e.name}</label>`).join(``)}</fieldset>
      <button class="button">Добавить цвет</button>
    </form>
    <ul class="decors">${[...t,...l].map(e=>{let n=t.some(t=>t.id===e.id);return`<li><i style="${g(y(e))}"></i><p>${g(e.name)}<small>${r(e.id)||`Скрыт с сайта`}</small></p>
        ${n?`<button type="button" class="link" data-remove="${e.id}" data-title="${g(e.name)}">Удалить</button>`:``}${I(`decor:${e.id}`,e.name)}</li>`}).join(``)}</ul>`,L(e),C(`#add`,e).addEventListener(`submit`,async t=>{t.preventDefault();let n=new FormData(t.target),r=n.get(`photo`);await A(async()=>E.call(`decor`,{name:n.get(`name`),color:n.get(`color`),facades:n.getAll(`facades`),image:r?.size?await z(r):``}),`Цвет добавлен`)&&R(e)}),e.querySelectorAll(`[data-remove]`).forEach(t=>t.addEventListener(`click`,async()=>{confirm(`Удалить цвет «${t.dataset.title}»? В старых заявках он заменится похожим.`)&&await A(()=>E.call(`decor-remove`,{id:t.dataset.remove}),`Цвет удалён`)&&R(e)}))}async function z(e){let t=await createImageBitmap(e).catch(()=>{throw Error(`Не получилось открыть фото`)}),n=Math.min(t.width,t.height),r=document.createElement(`canvas`);return r.width=r.height=640,r.getContext(`2d`).drawImage(t,(t.width-n)/2,(t.height-n)/2,n,n,0,0,640,640),r.toDataURL(`image/webp`,.85)}function B(e){e.innerHTML=`
    <h1>Готовые кухни</h1>
    <p class="lead">Чтобы добавить свою, соберите её на сайте и нажмите под настройками «В готовые кухни». Кнопку видит только админ.</p>
    <p class="next"><a class="button" href="./">Собрать кухню</a></p>
    <ul class="kitchens">${[...E.site.presets.map(e=>({...e,config:t(e.query),custom:!0})),...u.map(e=>({...e,image:`./gallery/${e.id}.webp`,custom:!1}))].map(e=>`<li><img src="${e.image}" width="1200" height="900" loading="lazy" alt="" />
      <p>${g(e.name)}<small>${g(e.text)}${e.text?`, `:``}около ${w(Math.round(d(e.config).total/1e3)*1e3)} ₸</small></p>
      ${e.custom?`<button type="button" class="link" data-remove="${e.id}" data-title="${g(e.name)}">Удалить</button>`:``}${I(`preset:${e.id}`,e.name)}</li>`).join(``)}</ul>`,L(e),e.querySelectorAll(`[data-remove]`).forEach(t=>t.addEventListener(`click`,async()=>{confirm(`Удалить кухню «${t.dataset.title}»? Вернуть её не получится.`)&&await A(()=>E.call(`preset-remove`,{id:t.dataset.remove}),`Кухня удалена`)&&B(e)}))}