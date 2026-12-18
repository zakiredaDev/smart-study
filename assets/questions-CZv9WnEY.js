import"./mode-C_FBzC4u.js";/* empty css                */import{n as e,t}from"./apiUrl-qMSEwmij.js";import{t as n}from"./TimeAgo-CYwW1cAE.js";var r=(e=>document.querySelector(e))(`.summary-list`);async function i(){try{let i=(await e.get(t+`/questions/all`,{withCredentials:!0})).data.data;r.innerHTML=``;for(let e of i)r.innerHTML+=`
        <article class="question-file-card">
          <div class="question-file-head">
            <img class="question-publisher-avatar" src="
              ${e.user.avatar||`https://i.postimg.cc/kBw8Jz8C/Whats-App-Image-2026-12-18-at-11-32-07-AM-(2).jpg`}
           " >

            <div class="question-publisher-info">
              <strong class="question-publisher-name">
                ${e.user?.fullname||`غير معروف`}
              </strong>

              <span
                class="question-subject"
                style="--question-subject-color: ${e.subject?.theme||`#2874ff`}"
              >
                ${e.subject?.name||`مادة غير محددة`}
              </span>
            </div>

            <time class="question-file-date">
              <i class="fa-regular fa-calendar" aria-hidden="true"></i>
              ${n(e.created_at)}
            </time>
          </div>

          <h2 class="question-file-title">${e.title}</h2>

          <div class="question-file-actions">
            <span class="question-file-type">
              <i class="fa-solid fa-file-pdf" aria-hidden="true"></i>
              PDF
            </span>

            <a
              class="question-download"
              href="${e.url}"
              download="${e.title}.pdf"
            >
              <i class="fa-solid fa-download" aria-hidden="true"></i>
        تنزيل الاسئلة
            </a>
          </div>
        </article>
      `}catch(e){throw e}}i();