"use strict";(()=>{var f={header:"g",icon:"w",checkmark:"v",title:"k"};var w=`
  <header class="${f.header}">
    <span class="${f.icon}" aria-hidden="true"><span class="${f.checkmark}"></span></span>
    <h1 class="${f.title}">\u0421\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447</h1>
  </header>`;function a(e,t){let o=e.querySelector(t);if(!o)throw new Error(`Missing element: ${t}`);return o}var h={panel:"r",percentage:"y",stats:"e"};var T=`
  <aside class="${h.panel}" aria-labelledby="progress-title">
    <h2 id="progress-title">\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441</h2>
    <p class="${h.percentage}" id="percentage" aria-hidden="true">0%</p>
    <progress id="progress-bar" max="100" value="0" aria-label="\u0414\u043E\u043B\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u0434\u0430\u0447"></progress>
    <dl class="${h.stats}">
      <div><dt>\u0412 \u0440\u0430\u0431\u043E\u0442\u0435</dt><dd id="active-count">0</dd></div>
      <div><dt>\u0413\u043E\u0442\u043E\u0432\u043E</dt><dd id="completed-count">0</dd></div>
    </dl>
  </aside>`;function $(e){let t=a(e,"#progress-bar"),o=a(e,"#percentage"),r=a(e,"#active-count"),n=a(e,"#completed-count");return(i,l)=>{let d=i?Math.round(l/i*100):0;t.value=d,o.textContent=`${d}%`,r.textContent=String(i-l),n.textContent=String(l)}}var b={note:"l",error:"C",icon:"p"};var E="\u0417\u0430\u0434\u0430\u0447\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.",X="\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043C\u043E\u0433\u0443\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u0442\u044C\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.",M=`
  <footer class="${b.note}" id="storage-note" role="status">
    <span class="${b.icon}" aria-hidden="true"></span>
    <span id="storage-message">${E}</span>
  </footer>`;function C(e){let t=a(e,"#storage-note"),o=a(t,"#storage-message");return r=>{t.classList.toggle(b.error,r),o.textContent=r?X:E}}var L={filters:"i"};var F=[{value:"all",label:"\u0412\u0441\u0435"},{value:"active",label:"\u0412 \u0440\u0430\u0431\u043E\u0442\u0435"},{value:"completed",label:"\u0413\u043E\u0442\u043E\u0432\u043E"}],H=`
  <div class="${L.filters}" role="group" aria-label="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0438">
    ${F.map(({value:e,label:t})=>`
      <button type="button" data-filter="${e}" aria-pressed="${e==="all"}">${t}</button>
    `).join("")}
  </div>`;function P(e,t){let o=F.map(({value:r})=>{let n=a(e,`[data-filter="${r}"]`);return n.addEventListener("click",()=>t(r)),{button:n,value:r}});return r=>{for(let{button:n,value:i}of o)n.setAttribute("aria-pressed",String(i===r))}}function N(e,t){return e.filter(o=>t==="all"||o.completed===(t==="completed"))}var c={form:"z",row:"s",input:"t",addButton:"a",plus:"d",error:"j"};var q=`
  <form class="${c.form}" id="task-form" novalidate>
    <label for="task-title">\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430</label>
    <div class="${c.row}">
      <input class="${c.input}" id="task-title" name="title" type="text" maxlength="240" required
        autocomplete="off" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043F\u043E\u043B\u0438\u0442\u044C \u0446\u0432\u0435\u0442\u044B" aria-describedby="form-error">
      <button class="${c.addButton}" type="submit">
        <span class="${c.plus}" aria-hidden="true"></span>\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C
      </button>
    </div>
    <p class="${c.error}" id="form-error" role="alert" hidden>\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438.</p>
  </form>`;function S(e,t){let o=a(e,"#task-form"),r=a(o,"#task-title"),n=a(o,"#form-error");function i(){n.hidden=!0,r.removeAttribute("aria-invalid")}return r.addEventListener("input",i),o.addEventListener("submit",l=>{l.preventDefault();let d=r.value.trim();if(!d){n.hidden=!1,r.setAttribute("aria-invalid","true"),r.focus();return}i(),o.reset(),t(d),r.focus()}),r}var g={state:"G",icon:"I",checklist:"n",title:"S",description:"U"};var z=`
  <div class="${g.state}" id="empty-state">
    <span class="${g.icon}" aria-hidden="true"><span class="${g.checklist}"></span></span>
    <p class="${g.title}" id="empty-title"></p>
    <p class="${g.description}" id="empty-description"></p>
  </div>`;function B(e){let t=a(e,"#empty-state"),o=a(t,"#empty-title"),r=a(t,"#empty-description");return n=>{t.hidden=n===null,n&&(o.textContent=n.title,r.textContent=n.description)}}var u={row:"m",label:"Y",checkbox:"c",title:"h",deleteButton:"b",trash:"o"};var A=document.createElement("template");A.innerHTML=`
  <li class="${u.row}">
    <label class="${u.label}">
      <input class="${u.checkbox}" type="checkbox" data-task-control="complete">
      <span class="${u.title}" data-task-title></span>
    </label>
    <button class="${u.deleteButton}" type="button" data-task-control="delete" title="\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443">
      <span class="${u.trash}" aria-hidden="true"></span>
    </button>
  </li>`;function I(e,t,o){let r=A.content.cloneNode(!0),n=a(r,'[data-task-control="complete"]'),i=a(r,'[data-task-control="delete"]');return n.checked=e.completed,a(r,"[data-task-title]").textContent=e.title,i.setAttribute("aria-label",`\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \xAB${e.title}\xBB`),n.addEventListener("change",()=>t(n.checked)),i.addEventListener("click",o),r}var j={list:"q"};var oe={all:{title:"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0437\u0430\u0434\u0430\u0447",description:"\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043F\u0435\u0440\u0432\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C."},active:{title:"\u0412\u0441\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u044B",description:"\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0432\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u0413\u043E\u0442\u043E\u0432\u043E\xBB."},completed:{title:"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u0434\u0430\u0447",description:"\u041E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443 \u0433\u0430\u043B\u043E\u0447\u043A\u043E\u0439, \u0438 \u043E\u043D\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C."}},D=`<ul class="${j.list}" id="task-list" hidden></ul>${z}`;function G(e,t){let o=a(e,"#task-list"),r=B(e);return{render(n,i,l){let d=n.map((m,s)=>I(m,p=>t.toggle(m,s,p),()=>t.remove(m,s)));o.replaceChildren(...d),o.hidden=d.length===0,r(d.length>0?null:oe[i?l:"all"])},getControl(n,i){return(o.children[n]??o.lastElementChild)?.querySelector(`[data-task-control="${i}"]`)}}}var k="spisok-zadach.tasks.v1";function J(){let e=JSON.parse(localStorage.getItem(k)??"null");return Array.isArray(e)?e.filter(t=>t&&typeof t.title=="string"&&t.title.trim()&&typeof t.completed=="boolean"):[]}function O(e){localStorage.setItem(k,JSON.stringify(e))}function R(e){window.addEventListener("storage",t=>{(t.key===k||t.key===null)&&e()})}function K(e){let t=[];function o(){try{t=J()}catch{t=[],e(!0)}}function r(){try{O(t),e(!1)}catch{e(!0)}}return o(),{get items(){return t},subscribe(n){R(()=>{o(),n()})},add(n){t.unshift({title:n,completed:!1}),r()},setCompleted(n,i){n.completed=i,r()},remove(n){t=t.filter(i=>i!==n),r()}}}var x={workspace:"f",dashboard:"u"};function U(e,t,o,r){e.classList.add(x.workspace),e.innerHTML=`${t}<div class="${x.dashboard}">${o}${r}</div>`}var v={panel:"x",visuallyHidden:"A"};function Y(e){U(e,w,`
    <section class="${v.panel}" aria-label="\u0417\u0430\u0434\u0430\u0447\u0438">
      ${q}${H}${D}${M}
    </section>`,T),e.insertAdjacentHTML("beforeend",`<p class="${v.visuallyHidden}" id="announcement" role="status"></p>`);let t=a(e,"#announcement"),o=K(C(e)),r="all",n=S(e,s=>{o.add(s),r==="completed"&&(r="all"),m(),t.textContent=`\u0417\u0430\u0434\u0430\u0447\u0430 \xAB${s}\xBB \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430.`}),i=P(e,s=>{r=s,m()}),l=G(e,{toggle(s,p,y){o.setCompleted(s,y),m(),(l.getControl(p,"complete")??n).focus(),t.textContent=y?"\u0417\u0430\u0434\u0430\u0447\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430.":"\u0417\u0430\u0434\u0430\u0447\u0430 \u0441\u043D\u043E\u0432\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435."},remove(s,p){o.remove(s),m(),(l.getControl(p,"delete")??n).focus(),t.textContent=`\u0417\u0430\u0434\u0430\u0447\u0430 \xAB${s.title}\xBB \u0443\u0434\u0430\u043B\u0435\u043D\u0430.`}}),d=$(e);function m(){let s=o.items;l.render(N(s,r),s.length,r),d(s.length,s.filter(p=>p.completed).length),i(r)}o.subscribe(m),m()}Y(a(document,"#app"));})();
