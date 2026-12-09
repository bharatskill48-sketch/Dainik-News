
const $ = s => document.querySelector(s);

const categories = [
 {en:"Top",hi:"मुख्य"},
 {en:"My City",hi:"मेरा शहर"},
 {en:"India",hi:"देश"},
 {en:"World",hi:"दुनिया"},
 {en:"Elections",hi:"चुनाव"},
 {en:"Entertainment",hi:"मनोरंजन"},
 {en:"Cricket",hi:"क्रिकेट"},
 {en:"Sports",hi:"खेल"},
 {en:"Jobs",hi:"नौकरी"},
 {en:"Education",hi:"शिक्षा"},
 {en:"Technology",hi:"टेक्नोलॉजी"},
 {en:"Business",hi:"कारोबार"},
 {en:"Automobile",hi:"ऑटोमोबाइल"},
 {en:"Lifestyle",hi:"लाइफस्टाइल"},
 {en:"Astrology",hi:"ज्योतिष"},
 {en:"Viral",hi:"वायरल खबर"}
];

const translations = {
 en:{
  home:"Home",shorts:"Shorts",astrology:"Astrology",
  epaper:"E-Paper",games:"Games",bookmarks:"Bookmarks",
  admin:"Admin Panel",latest:"Latest News",
  saved:"Bookmarked",breaking:"BREAKING NEWS",
  read:"Read story",view:"View all"
 },
 hi:{
  home:"होम",shorts:"शॉर्ट्स",astrology:"ज्योतिष",
  epaper:"ई-पेपर",games:"गेम्स",bookmarks:"बुकमार्क",
  admin:"एडमिन पैनल",latest:"ताज़ा खबरें",
  saved:"बुकमार्क",breaking:"ब्रेकिंग न्यूज़",
  read:"पूरी खबर पढ़ें",view:"सभी देखें"
 }
};

let lang = localStorage.getItem("dn_lang") || "en";
let activeCategory = "Top";

function getArticles(){
 return JSON.parse(localStorage.getItem("dn_articles") || "[]");
}

function titleOf(a){
 return lang === "hi" ? (a.titleHi || a.title) : a.title;
}

function summaryOf(a){
 return lang === "hi" ? (a.summaryHi || a.summary) : a.summary;
}

function categoryName(c){
 const x = categories.find(v => v.en === c);
 return x ? (lang === "hi" ? x.hi : x.en) : c;
}

function escapeHtml(s = ""){
 return String(s).replace(/[&<>"']/g,c=>({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
 }[c]));
}

function isSaved(id){
 return JSON.parse(localStorage.getItem("dn_saved") || "[]").includes(id);
}

function renderCategories(){
 $("#categoryStrip").innerHTML = categories.map(c =>
  `<button class="${activeCategory===c.en?"active":""}" data-cat="${c.en}">
   ${lang==="hi"?c.hi:c.en}
  </button>`
 ).join("");

 $("#categoryStrip").querySelectorAll("button").forEach(b=>{
  b.onclick = ()=>{
   activeCategory = b.dataset.cat;
   render();
  };
 });
}

function card(a){
 return `
 <article class="news-card" data-id="${a.id}">
  <img src="${a.image || 'dainik-news-logo.jpg'}" alt="">
  <div class="pad">
   <span class="tag">${categoryName(a.category)}</span>
   <h3>${escapeHtml(titleOf(a))}</h3>
   <p>${escapeHtml(summaryOf(a))}</p>
   <div class="card-foot">
    <span>${a.date || "Today"}</span>
    <button class="bookmark" data-save="${a.id}">
     ${isSaved(a.id)?"★":"☆"}
    </button>
   </div>
  </div>
 </article>`;
}

function render(){
 renderCategories();

 const all = getArticles();

 const filtered = activeCategory === "Top"
  ? all
  : all.filter(a=>a.category===activeCategory);

 $("#newsGrid").innerHTML =
  filtered.map(card).join("") ||
  `<p class="empty-state">
   ${lang==="hi"
    ?"अभी कोई खबर प्रकाशित नहीं हुई है।"
    :"No news published yet. Check back soon."}
  </p>`;

 const saved = all.filter(a=>isSaved(a.id));

 $("#savedGrid").innerHTML = saved.map(card).join("");
 $("#savedTitle").style.display = saved.length ? "" : "none";

 $("#latestTitle").textContent = translations[lang].latest;
 $("#breakingLabel").textContent = translations[lang].breaking;

 $("#breakingText").textContent = all.length
  ? (lang==="hi"?"ताज़ा अपडेट पढ़ें।":"Read the latest updates.")
  : (lang==="hi"?"अभी कोई खबर उपलब्ध नहीं है।":"No published updates yet.");

 document.querySelectorAll("[data-i18n]").forEach(e=>{
  e.textContent = translations[lang][e.dataset.i18n] || e.textContent;
 });

 // Hide demo hero when there is no published news
 $("#hero").style.display = all.length ? "" : "none";

 if(all.length){
  $("#heroTitle").textContent = titleOf(all[0]);
  $("#heroSummary").textContent = summaryOf(all[0]);
  $("#heroImage").src = all[0].image || "dainik-news-logo.jpg";
 }

 $("#language").value = lang;

 document.querySelectorAll(".news-card").forEach(el=>{
  el.onclick = e=>{
   if(e.target.closest("[data-save]")) return;
   openArticle(el.dataset.id);
  };
 });

 document.querySelectorAll("[data-save]").forEach(b=>{
  b.onclick = e=>{
   e.stopPropagation();

   let s = JSON.parse(localStorage.getItem("dn_saved") || "[]");

   s = s.includes(b.dataset.save)
    ? s.filter(x=>x!==b.dataset.save)
    : [...s,b.dataset.save];

   localStorage.setItem("dn_saved",JSON.stringify(s));
   render();
   toast("Bookmark updated");
  };
 });
}

function openArticle(id){
 const a = getArticles().find(x=>x.id===id);
 if(!a) return;

 $("#articleContent").innerHTML = `
  <img src="${a.image || 'dainik-news-logo.jpg'}">
  <span class="tag">${categoryName(a.category)}</span>
  <h2>${escapeHtml(titleOf(a))}</h2>
  <p>${escapeHtml(summaryOf(a))}</p>
  <p>${escapeHtml(a.body || "")}</p>
  <small>${a.date || "Today"}</small>
 `;

 $("#articleDialog").showModal();
}

function toast(t){
 $("#toast").textContent = t;
 $("#toast").classList.add("show");

 setTimeout(()=>{
  $("#toast").classList.remove("show");
 },2200);
}

function showDrawer(v){
 $("#drawer").classList.toggle("open",v);
 $("#overlay").classList.toggle("show",v);
}

$("#menuBtn").onclick = ()=>showDrawer(true);
$("#closeDrawer").onclick = ()=>showDrawer(false);
$("#overlay").onclick = ()=>showDrawer(false);

$("#language").onchange = e=>{
 lang = e.target.value;
 localStorage.setItem("dn_lang",lang);
 document.documentElement.lang = lang;
 render();
};

$("#closeArticle").onclick = ()=>$("#articleDialog").close();

$("#heroRead").onclick = ()=>{
 const first = getArticles()[0];
 if(first) openArticle(first.id);
};

$("#searchBtn").onclick = ()=>$("#searchDialog").showModal();
$("#closeSearch").onclick = ()=>$("#searchDialog").close();

$("#searchInput").oninput = e=>{
 let q = e.target.value.toLowerCase();

 $("#searchResults").innerHTML = getArticles()
  .filter(a=>(a.title+" "+(a.titleHi||"")+" "+a.summary+" "+a.category).toLowerCase().includes(q))
  .map(a=>`<p><button class="text-btn" data-result="${a.id}">
   ${escapeHtml(titleOf(a))}
  </button></p>`).join("");

 document.querySelectorAll("[data-result]").forEach(b=>{
  b.onclick = ()=>{
   $("#searchDialog").close();
   openArticle(b.dataset.result);
  };
 });
};

$("#notifyBtn").onclick = ()=>toast("Notifications will be enabled after push-service setup.");

$("#viewAll").onclick = ()=>{
 activeCategory = "Top";
 render();
 window.scrollTo({top:0,behavior:"smooth"});
};

$("#aCategory").innerHTML = categories
 .filter(c=>c.en!=="Top")
 .map(c=>`<option>${c.en}</option>`)
 .join("");

// Admin publishing - local browser only for now
$("#adminForm").onsubmit = e=>{
 e.preventDefault();

 let a = {
  id:"user-"+Date.now(),
  title:$("#aTitle").value,
  titleHi:$("#aTitleHi").value,
  category:$("#aCategory").value,
  summary:$("#aSummary").value,
  body:$("#aBody").value,
  image:$("#aImage").value,
  date:new Date().toLocaleDateString()
 };

 let arr = JSON.parse(localStorage.getItem("dn_articles") || "[]");

 arr.unshift(a);

 localStorage.setItem("dn_articles",JSON.stringify(arr));

 $("#adminDialog").close();
 e.target.reset();

 render();
 toast("Story saved in this browser");
};

$("#closeAdmin").onclick = ()=>$("#adminDialog").close();

document.querySelectorAll('[data-view="admin"]').forEach(b=>{
 b.onclick = ()=>{
  showDrawer(false);
  $("#adminDialog").showModal();
 };
});

document.querySelectorAll(".drawer [data-view]").forEach(b=>{
 b.onclick = ()=>{
  showDrawer(false);

  let v = b.dataset.view;

  if(v==="bookmarks"){
   $("#savedTitle").scrollIntoView({behavior:"smooth"});
  }else if(v!=="home"){
   toast("This section is planned; connect its content service to activate it.");
  }
 };
});

document.querySelectorAll(".bottom-nav [data-view]").forEach(b=>{
 b.onclick = ()=>{
  document.querySelectorAll(".bottom-nav button").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");

  let v = b.dataset.view;

  if(v==="home"){
   window.scrollTo({top:0,behavior:"smooth"});
  }else{
   toast("This section is planned; connect its content service to activate it.");
  }
 };
});

if("serviceWorker" in navigator && location.protocol.startsWith("http")){
 navigator.serviceWorker.register("sw.js").catch(()=>{});
}

render();
