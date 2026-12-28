const DEFAULTS = {
  site:{nickname:"سلوم",sender:"[اسمك هنا]",footer:"صُنع بحب، مخصوص لسلوم ♡"},
  home:{kicker:"حكاية معمولة بحب...",title:"كل الحكايات الحلوة",highlight:"بتبدأ بسلوم",subtitle:"هنا عالم صغير، كل تفصيلة فيه مستنية تتكتب بإيدك.",note:"مصنوع مخصوص، ومفيش نسخة تانية منه."},
  story:{intro:"ودي حكايتنا... أو على الأقل الحاجات اللي تستاهل نفتكرها.",items:[
    {date:"[التاريخ الأول]",title:"[عنوان الذكرى الأولى]",body:"[اكتب وصف الذكرى هنا. إيه اللي حصل؟ وإيه اللي خلاها مميزة؟]"},
    {date:"[التاريخ الثاني]",title:"[عنوان الذكرى الثانية]",body:"[اكتب ذكرى تانية هنا...]"},
    {date:"[التاريخ الثالث]",title:"[عنوان الذكرى الثالثة]",body:"[اكتب ذكرى كمان هنا...]"}
  ]},
  letter:{title:"إلى سلوم الحلوة،",body:"[اكتب هنا رسالتك الخاصة...]\n\nسيبي الكلام يطلع زي ما هو، من غير ترتيب ولا تكلف.\n\n[كمّل رسالتك هنا...]",closing:"بحبك،",signature:"[اسمك هنا]"},
  memories:{intro:"كل صورة هنا وراها إحساس. استبدل الصور التجريبية بصوركم.",items:[
    {title:"[عنوان الصورة الأولى]",caption:"[اكتب تعليق صغير للصورة]",image:""},
    {title:"[عنوان الصورة الثانية]",caption:"[اكتب تعليق صغير للصورة]",image:""},
    {title:"[عنوان الصورة الثالثة]",caption:"[اكتب تعليق صغير للصورة]",image:""},
    {title:"[عنوان الصورة الرابعة]",caption:"[اكتب تعليق صغير للصورة]",image:""},
    {title:"[عنوان الصورة الخامسة]",caption:"[اكتب تعليق صغير للصورة]",image:""},
    {title:"[عنوان الصورة السادسة]",caption:"[اكتب تعليق صغير للصورة]",image:""}
  ]},
  fun:{intro:"الركن ده معمول للضحك والدلع. عدّل الأسئلة والإجابات من لوحة التحكم.",memeEmoji:"🥹💕",memeTitle:"لما سلوم تقول «مش عايزة حاجة»",memeCaption:"وأنا عارف إن المطلوب إني أفهم لوحدي",quizQuestion:"مين فيكم بيصالح التاني الأول؟",options:[
    {label:"أنا طبعاً 😌",result:"[اكتب رد ظريف للإجابة دي]"},
    {label:"سلوم أكيد 😂",result:"[اكتب رد ظريف للإجابة دي]"},
    {label:"بنتصالح من غير كلام ❤️",result:"[اكتب رد ظريف للإجابة دي]"}
  ]},
  surprise:{intro:"اضغطي على الظرف، وسيبي الباقي للمفاجأة.",title:"كل سنة وإنتِ...",body:"[اكتب هنا المفاجأة الأخيرة أو أمنيتك ليها...]",signature:"[توقيعك]"}
};
const STORE="salomBirthdayContent_v1";
function clone(x){return JSON.parse(JSON.stringify(x))}
function deepMerge(base, extra){if(!extra||typeof extra!=="object")return base;for(const k of Object.keys(extra)){if(extra[k]&&typeof extra[k]==="object"&&!Array.isArray(extra[k]))base[k]=deepMerge(base[k]&&typeof base[k]==="object"?base[k]:{},extra[k]);else base[k]=extra[k]}return base}
function getData(){let data=clone(DEFAULTS);try{data=deepMerge(data,window.SALOM_CONTENT||{});data=deepMerge(data,JSON.parse(localStorage.getItem(STORE)||"{}"))}catch(e){}return data}
let DATA=getData();
function saveData(){localStorage.setItem(STORE,JSON.stringify(DATA));}
function val(path){return path.split(".").reduce((o,k)=>o?.[k],DATA)??""}
function setText(el,text){if(el)el.textContent=text}
function applyContent(){document.querySelectorAll("[data-content]").forEach(el=>setText(el,val(el.dataset.content)));document.title=document.title.replace("سلوم",DATA.site.nickname||"سلوم");}
function header(){document.getElementById("site-header").innerHTML=`<header class="site-header"><a class="brand" href="index.html"><span class="brand-mark">♥</span><span>${escapeHtml(DATA.site.nickname)}</span></a><span class="header-edition">${escapeHtml(DATA.site.sender||"A LITTLE WORLD, JUST FOR YOU")}</span></header>`;}
function footer(){document.getElementById("site-footer").innerHTML=`<footer class="site-footer"><div class="footer-inner"><b>♥ &nbsp; TO ${escapeHtml(DATA.site.nickname)}</b><span>${escapeHtml(DATA.site.footer)}</span><span>MADE WITH LOVE · 2026</span></div></footer>`}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderStory(){const host=document.getElementById("timeline");if(!host)return;host.innerHTML=DATA.story.items.map((x,i)=>`<article class="timeline-item"><span class="timeline-dot"></span><span class="timeline-date">${escapeHtml(x.date)}</span><div class="timeline-card"><h3>${escapeHtml(x.title)}</h3><p class="preserve-lines">${escapeHtml(x.body)}</p></div></article>`).join("");}
function renderGallery(){}
function renderQuiz(){const host=document.getElementById("quiz-options");if(!host)return;host.innerHTML=DATA.fun.options.map((o,i)=>`<button data-i="${i}">${escapeHtml(o.label)}</button>`).join("");host.querySelectorAll("button").forEach(b=>b.onclick=()=>setText(document.getElementById("quiz-result"),DATA.fun.options[+b.dataset.i].result));}
function renderSurprise(){const btn=document.getElementById("wish-envelope");if(!btn)return;btn.onclick=()=>{document.getElementById("wish-message").hidden=false;btn.hidden=true;const c=document.getElementById("confetti");for(let i=0;i<35;i++){const s=document.createElement("span");s.textContent=["✦","♥","✧","♡"][i%4];s.style.left=Math.random()*100+"%";s.style.animationDelay=Math.random()*1.2+"s";s.style.fontSize=(12+Math.random()*15)+"px";c.appendChild(s)}}}
function setupAdmin(){}
function init(){DATA=getData();header();footer();applyContent();renderStory();renderGallery();renderQuiz();renderSurprise();setupAdmin()}
document.addEventListener("DOMContentLoaded",init);