import"./mode-C_FBzC4u.js";import{n as e,t}from"./apiUrl-qMSEwmij.js";import{t as n}from"./TimeAgo-CYwW1cAE.js";var r=e=>document.querySelector(e),i=0,a=5;async function o(){let s={skip_posts:i,counter_load:a};try{r(`.show-more`).innerHTML=`...loading`;let c=(await e.post(t+`/posts`,s,{withCredentials:!0})).data.data;for(let e of c)r(`.feed`).innerHTML+=`<article class="post"><div class="who">
      <div class="avatar"><img src="${e.admin.avatar||`https://i.postimg.cc/kBw8Jz8C/Whats-App-Image-2026-12-18-at-11-32-07-AM-(2).jpg`}"></div>
      <div><b>${e.admin.fullname}</b><small>${n(e.created_at)}</small></div>
    </div>
    <h2>${e.title}</h2>
    <div class="media-container">
    ${e?.media?`<img class="media-post" src="${e?.media}">`:``}
    </div>
    </article>`;document.querySelector(`.show-more`).remove(),r(`.feed`).innerHTML+=`<p class="show-more">..Show more</p>`,r(`.show-more`).addEventListener(`click`,o),i+=a}catch(e){throw e}}o();