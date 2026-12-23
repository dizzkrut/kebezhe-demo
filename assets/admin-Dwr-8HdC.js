import{C as e,E as t,F as n,P as r,S as i,T as a,_ as o,a as s,c,d as l,f as u,h as d,i as f,k as p,l as m,m as h,n as g,p as _,r as v,s as y,u as b,x}from"./panel-BfQKnkDy.js";var S=(e,t=document)=>t.querySelector(e),C=e=>Math.round(e).toLocaleString(`ru-RU`),w=await s(),T=S(`#app`),E=[{id:`orders`,name:`Заявки`,draw:N},{id:`prices`,name:`Цены`,draw:P},{id:`colors`,name:`Цвета`,draw:L},{id:`kitchens`,name:`Кухни`,draw:z},{id:`company`,name:`Компания`,draw:function(e){e.innerHTML=`
    <h1>Компания</h1>
    <p class="lead">Название видно в шапке сайта, на номер приходят заявки.</p>
    <form class="card">
      <label class="field"><span>Название</span><input name="name" required maxlength="24" value="${g(w.site.name)}" autocomplete="off" /></label>
      <label class="field"><span>WhatsApp для заявок</span><input name="phone" type="tel" required value="+${g(w.site.phone)}" autocomplete="off" /></label>
      <button class="button">Сохранить</button>
    </form>`,S(`form`,e).addEventListener(`submit`,async e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.target));await k(()=>w.call(`company`,t),`Сохранено`)&&j()})}}],D=0;function O(e){let t=S(`#toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(D),D=window.setTimeout(()=>t.classList.remove(`on`),3200)}async function k(e,t){try{return await e(),t&&O(t),!0}catch(e){return O(e.message),!1}}S(`#logout`).addEventListener(`click`,()=>k(async()=>{await w.logout(),j()})),window.addEventListener(`hashchange`,j),f(()=>{A()===`orders`&&location.reload()}),j();function A(){return E.find(e=>e.id===location.hash.slice(1))?.id??`orders`}function j(){if(S(`#name`).textContent=w.site.name,S(`#mode`).textContent=w.mode===`server`?`База на сервере, изменения видят все`:`Демо: база в этом браузере`,S(`#logout`).hidden=!w.admin,!w.admin)return M();let e=A();T.innerHTML=`
    <div class="desk">
      <nav aria-label="Разделы админки">${E.map(t=>`<a href="#${t.id}" ${t.id===e?`aria-current="page"`:``}>${t.name}</a>`).join(``)}</nav>
      <main id="page"></main>
    </div>`,E.find(t=>t.id===e).draw(S(`#page`))}function M(){let e=w.mode===`browser`;T.innerHTML=`
    <main class="login"><form>
      <h1>${w.setup?`Придумайте пароль`:`Вход для цеха`}</h1>
      ${e?`<p>Это демо. База лежит в вашем браузере, поэтому пароль не нужен, а изменения увидите только вы на этом устройстве.</p>`:`<p>${w.setup?`Это первый вход. Пароль не короче 8 символов, в базе хранится только его отпечаток.`:`Введите пароль администратора.`}</p>
           <input type="text" name="login" value="admin" autocomplete="username" hidden />
           <label class="field"><span>Пароль</span><input type="password" name="password" required ${w.setup?`minlength="8" autocomplete="new-password"`:`autocomplete="current-password"`} /></label>`}
      <p class="error" role="alert"></p>
      <button class="button">${e?`Открыть админку`:w.setup?`Сохранить и войти`:`Войти`}</button>
    </form></main>`,S(`form`,T).addEventListener(`submit`,async e=>{e.preventDefault();try{await w.login(String(new FormData(e.target).get(`password`)??``)),j()}catch(e){S(`.error`,T).textContent=e.message}})}async function N(e,t=`all`){let o;try{o=await w.call(`orders`)}catch(t){e.innerHTML=`<h1>Заявки</h1><p class="lead">${g(t.message)}</p>`;return}if(!o.length){e.innerHTML=`<h1>Заявки</h1><p class="lead">Заявок пока нет. Они появляются здесь, когда посетитель нажимает «Отправить в WhatsApp».${w.mode===`browser`?` Попробуйте сами: соберите кухню на этом же устройстве и отправьте.`:``}</p><p class="next"><a class="button" href="./">Собрать кухню</a></p>`;return}let s=e=>o.filter(t=>t.status===e).length,c=o.filter(e=>t===`all`||e.status===t);e.innerHTML=`
    <h1>Заявки</h1>
    <p class="lead">Номер совпадает с номером в сообщении WhatsApp, так вы поймёте, чья это кухня.</p>
    <div class="filter" role="group" aria-label="Показать">
      ${[{id:`all`,name:`Все`},...m].map(e=>`<button type="button" data-filter="${e.id}" aria-pressed="${e.id===t}">${e.name} <span>${e.id===`all`?o.length:s(e.id)}</span></button>`).join(``)}
    </div>
    <ul class="orders">${c.map(e=>{let t=i(e.query),o=p.find(e=>e.id===t.layout).name;return`<li data-id="${e.id}">
        <div class="what">
          <h2>${e.id}<time datetime="${new Date(e.created).toISOString()}">${new Date(e.created).toLocaleString(`ru-RU`,{day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`})}</time></h2>
          <p>${o}, ${a(t).map(e=>(t[e.key]/100).toLocaleString(`ru-RU`)).join(` × `)} м</p>
          <p>${n(t.facade).name}, верх ${g(r(t.up).name.toLowerCase())}, низ ${g(r(t.low).name.toLowerCase())}</p>
        </div>
        <p class="money">${C(e.total)} ₸</p>
        <label class="field"><span>Статус</span><select name="status">${m.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.name}</option>`).join(``)}</select></label>
        <label class="field"><span>Заметка</span><input name="note" maxlength="500" value="${g(e.note)}" autocomplete="off" /></label>
        <div class="acts"><a href="./#${g(e.query)}" target="_blank">Открыть кухню</a><button type="button" class="link" data-remove>Удалить</button></div>
      </li>`}).join(``)||`<li class="empty">С таким статусом заявок нет</li>`}</ul>`,e.querySelectorAll(`[data-filter]`).forEach(t=>t.addEventListener(`click`,()=>N(e,t.dataset.filter))),e.querySelectorAll(`.orders li[data-id]`).forEach(n=>{let r=n.dataset.id;S(`select`,n).addEventListener(`change`,async n=>{await k(()=>w.call(`order-save`,{id:r,status:n.target.value}),`Статус сохранён`)&&N(e,t)}),S(`input`,n).addEventListener(`change`,e=>k(()=>w.call(`order-save`,{id:r,note:e.target.value}),`Заметка сохранена`)),S(`[data-remove]`,n).addEventListener(`click`,async()=>{confirm(`Удалить заявку ${r}? Вернуть её не получится.`)&&await k(()=>w.call(`order-remove`,{id:r}),`Заявка удалена`)&&N(e,t)})})}function P(t){let n=_(w.site.prices),r=e(x);t.innerHTML=`
    <h1>Цены</h1>
    <p class="lead">По этим числам сайт считает кухню.${Object.keys(w.site.prices).length?``:` Сейчас там выдуманные цены для примера.`}</p>
    <form class="prices">
      <div class="groups">${y.map(e=>`<fieldset><legend>${e.name}<small>${e.unit}</small></legend>
        ${e.fields.map(([e,t])=>`<label><span>${t}</span><input inputmode="numeric" name="${e}" value="${C(u(n,e))}" autocomplete="off" /></label>`).join(``)}
      </fieldset>`).join(``)}</div>
      <div class="save"><p>Обычная прямая кухня 3,9 м<b id="sample"></b></p><button type="button" class="plain" id="reset">Вернуть исходные</button><button class="button">Сохранить цены</button></div>
    </form>`;let i=S(`form`,t),a=()=>Object.fromEntries(c.map(e=>{let t=i.elements.namedItem(e).value.replace(/\s/g,``);return[e,/^\d+$/.test(t)?Number(t):NaN]})),s=()=>{let e=a(),t=c.filter(t=>Number.isNaN(e[t]));for(let e of c)i.elements.namedItem(e).toggleAttribute(`aria-invalid`,t.includes(e));t.length||o(_(e)),S(`#sample`).textContent=t.length?`проверьте числа`:`${C(d(r).total)} ₸`};s(),i.addEventListener(`input`,s),i.addEventListener(`submit`,async e=>{e.preventDefault();let r=a(),i=Object.fromEntries(Object.entries(r).filter(([e,t])=>t!==u(n,e)));await k(()=>w.call(`prices`,{prices:i}),`Цены сохранены, сайт уже считает по ним`)&&P(t)}),S(`#reset`,t).addEventListener(`click`,async()=>{confirm(`Вернуть исходные цены? Ваши числа сотрутся.`)&&await k(()=>w.call(`prices-reset`),`Исходные цены вернулись`)&&(o(h),P(t))})}function F(e,t){return`<label class="switch"><input type="checkbox" role="switch" data-visible="${e}" aria-label="Показывать на сайте: ${g(t)}" ${w.site.hidden.includes(e)?``:`checked`} /></label>`}function I(e){e.querySelectorAll(`[data-visible]`).forEach(e=>e.addEventListener(`change`,async()=>{await k(()=>w.call(`hidden`,{id:e.dataset.visible,hidden:!e.checked}),e.checked?`Показываем на сайте`:`Скрыто с сайта`)||(e.checked=!e.checked)}))}function L(e){let n=w.site.decors.map(e=>({...e,image:e.image||void 0})),r=e=>t.filter(t=>t.decors.includes(e)).map(e=>e.name).join(`, `);e.innerHTML=`
    <h1>Цвета фасадов</h1>
    <p class="lead">Новый цвет сразу появится в конструкторе, и кухню можно будет в нём покрутить.</p>
    <form class="card" id="add">
      <h2>Добавить цвет</h2>
      <label class="field"><span>Название</span><input name="name" required maxlength="40" autocomplete="off" /></label>
      <label class="field color"><span>Цвет</span><span class="pick"><input type="color" name="color" value="#7d8f8a" />Нажмите и выберите</span></label>
      <label class="field"><span>Фото рисунка, если есть</span><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" /></label>
      <fieldset class="checks"><legend>Для каких фасадов</legend>${t.map(e=>`<label><input type="checkbox" name="facades" value="${e.id}" checked /> ${e.name}</label>`).join(``)}</fieldset>
      <button class="button">Добавить цвет</button>
    </form>
    <ul class="decors">${[...n,...b].map(e=>{let t=n.some(t=>t.id===e.id);return`<li><i style="${g(v(e))}"></i><p>${g(e.name)}<small>${r(e.id)||`Скрыт с сайта`}</small></p>
        ${t?`<button type="button" class="link" data-remove="${e.id}" data-title="${g(e.name)}">Удалить</button>`:``}${F(`decor:${e.id}`,e.name)}</li>`}).join(``)}</ul>`,I(e),S(`#add`,e).addEventListener(`submit`,async t=>{t.preventDefault();let n=new FormData(t.target),r=n.get(`photo`);await k(async()=>w.call(`decor`,{name:n.get(`name`),color:n.get(`color`),facades:n.getAll(`facades`),image:r?.size?await R(r):``}),`Цвет добавлен`)&&L(e)}),e.querySelectorAll(`[data-remove]`).forEach(t=>t.addEventListener(`click`,async()=>{confirm(`Удалить цвет «${t.dataset.title}»? В старых заявках он заменится похожим.`)&&await k(()=>w.call(`decor-remove`,{id:t.dataset.remove}),`Цвет удалён`)&&L(e)}))}async function R(e){let t=await createImageBitmap(e).catch(()=>{throw Error(`Не получилось открыть фото`)}),n=Math.min(t.width,t.height),r=document.createElement(`canvas`);return r.width=r.height=640,r.getContext(`2d`).drawImage(t,(t.width-n)/2,(t.height-n)/2,n,n,0,0,640,640),r.toDataURL(`image/webp`,.85)}function z(e){e.innerHTML=`
    <h1>Готовые кухни</h1>
    <p class="lead">Чтобы добавить свою, соберите её на сайте и нажмите под настройками «В готовые кухни». Кнопку видит только админ.</p>
    <p class="next"><a class="button" href="./">Собрать кухню</a></p>
    <ul class="kitchens">${[...w.site.presets.map(e=>({...e,config:i(e.query),custom:!0})),...l.map(e=>({...e,image:`./gallery/${e.id}.webp`,custom:!1}))].map(e=>`<li><img src="${e.image}" width="1200" height="900" loading="lazy" alt="" />
      <p>${g(e.name)}<small>${g(e.text)}${e.text?`, `:``}около ${C(Math.round(d(e.config).total/1e3)*1e3)} ₸</small></p>
      ${e.custom?`<button type="button" class="link" data-remove="${e.id}" data-title="${g(e.name)}">Удалить</button>`:``}${F(`preset:${e.id}`,e.name)}</li>`).join(``)}</ul>`,I(e),e.querySelectorAll(`[data-remove]`).forEach(t=>t.addEventListener(`click`,async()=>{confirm(`Удалить кухню «${t.dataset.title}»? Вернуть её не получится.`)&&await k(()=>w.call(`preset-remove`,{id:t.dataset.remove}),`Кухня удалена`)&&z(e)}))}