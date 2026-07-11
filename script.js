// ============ DEFAULT DATA ============
const defaultTasks={
prayer:[{id:"p-fajr",label:"ফজর নামাজ"},{id:"p-dhuhr",label:"যোহর নামাজ"},{id:"p-asr",label:"আসর নামাজ"},{id:"p-maghrib",label:"মাগরিব নামাজ"},{id:"p-isha",label:"এশা নামাজ"}],
study:[{id:"s-main",label:"মূল বিষয় পড়া"},{id:"s-revision",label:"রিভিশন"},{id:"s-read",label:"৩০ মিনিট বই পড়া"}],
workout:[{id:"w-stretch",label:"স্ট্রেচিং"},{id:"w-exercise",label:"২০ মিনিট ব্যায়াম"},{id:"w-water",label:"পর্যাপ্ত পানি পান"}],
skill:[{id:"k-learn",label:"নতুন স্কিল শেখা"},{id:"k-practice",label:"প্র্যাকটিস সেশন"},{id:"k-notes",label:"নোট নেওয়া"}]
};

const containers={prayer:"prayerList",study:"studyList",workout:"workoutList",skill:"skillList"};
const catNames={prayer:"🕌 নামাজ",study:"📚 পড়াশোনা",workout:"💪 ব্যায়াম",skill:"🧠 স্কিল"};
const quotes=["শৃঙ্খলিত জীবনই সফল জীবনের শুরু।","ছোট ছোট ভালো অভ্যাস বড় পরিবর্তন আনে।","আজকের নিয়মিত আমল আগামী দিনের শক্তি।","নামাজ, জ্ঞান, স্বাস্থ্য ও স্কিল — এই চারটিই তোমার শক্তি।","প্রতিদিন অল্প হলেও এগিয়ে যাও।","নিজেকে গুছিয়ে নেওয়াই আসল উন্নতি।","যে নিজের সময়কে সামলাতে পারে, সে জীবনকেও সামলাতে পারে।"];
const dayNames=["রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র","শনি"];
const monthNames=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];

const healthTips=["🥗 প্রতিদিন সবুজ শাকসবজি খাও","💧 কমপক্ষে ৮ গ্লাস পানি পান করো","🥛 দুধ ও দই খাদ্যতালিকায় রাখো","🍎 প্রতিদিন একটি ফল খাও","🚫 জাঙ্ক ফুড এড়িয়ে চলো","🥜 বাদাম ও বীজ খাও","🍵 চা/কফি সীমিত রাখো","🍲 কম তেলে রান্না করো","😴 সঠিক সময়ে ঘুমাও","🚶 খাবারের পরে হাঁটাচলা করো"];

const verses=[
{arabic:"إِنَّ مَعَ الْعُسْرِ يُسْرًا",bangla:"নিশ্চয়ই কষ্টের সাথে স্বস্তি আছে।",ref:"সূরা আশ-শারহ, আয়াত ৬"},
{arabic:"وَاصْبِرْ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",bangla:"এবং ধৈর্য ধরো, নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।",ref:"সূরা আল-আনফাল, আয়াত ৪৬"},
{arabic:"وَاذْكُرْ رَبَّكَ إِذَا نَسِيتَ",bangla:"এবং যখন ভুলে যাও তখন তোমার রবকে স্মরণ করো।",ref:"সূরা আল-কাহফ, আয়াত ২৪"},
{arabic:"إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوْا",bangla:"নিশ্চয়ই আল্লাহ মুত্তাকীদের সাথে আছেন।",ref:"সূরা আন-নাহল, আয়াত ১২৮"},
{arabic:"وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا",bangla:"এবং যে আল্লাহকে ভয় করে, তিনি তার জন্য উত্তরণের পথ বের করে দেন।",ref:"সূরা আত-তালাক, আয়াত ২"},
{arabic:"فَاذْكُرُونِي أَذْكُرْكُمْ",bangla:"সুতরাং তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব।",ref:"সূরা আল-বাকারা, আয়াত ১৫২"},
{arabic:"وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",bangla:"এবং আল্লাহ সৎকর্মশীলদের ভালোবাসেন।",ref:"সূরা আলে ইমরান, আয়াত ১৩৪"}
];

const duas=[
{title:"সকালের দোয়া",arabic:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ",bangla:"আসবাহনা ওয়া আসবাহাল মুলকু লিল্লাহ",meaning:"আমরা সকালে উপনীত হয়েছি এবং সমস্ত রাজত্ব আল্লাহর।"},
{title:"সন্ধ্যার দোয়া",arabic:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ",bangla:"আমসাইনা ওয়া আমসাল মুলকু লিল্লাহ",meaning:"আমরা সন্ধ্যায় উপনীত হয়েছি এবং সমস্ত রাজত্ব আল্লাহর।"},
{title:"খাবারের আগে",arabic:"بِسْمِ اللَّهِ",bangla:"বিসমিল্লাহ",meaning:"আল্লাহর নামে (শুরু করছি)।"},
{title:"খাবারের পরে",arabic:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا",bangla:"আলহামদুলিল্লাহিল্লাযি আত'আমানা ওয়া সাক্বানা",meaning:"সকল প্রশংসা আল্লাহর যিনি আমাদের খাওয়ালেন ও পান করালেন।"},
{title:"ঘুমানোর আগে",arabic:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",bangla:"বিসমিকা আল্লাহুম্মা আমুতু ওয়া আহইয়া",meaning:"হে আল্লাহ! তোমার নামে মরি এবং তোমার নামে জীবিত হই।"},
{title:"ঘুম থেকে উঠে",arabic:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا",bangla:"আলহামদুলিল্লাহিল্লাযি আহইয়ানা",meaning:"সকল প্রশংসা আল্লাহর যিনি আমাদের জীবিত করলেন।"},
{title:"বাসা থেকে বের হওয়ার সময়",arabic:"بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ",bangla:"বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহ",meaning:"আল্লাহর নামে, আমি আল্লাহর উপর ভরসা করলাম।"},
{title:"টয়লেটে প্রবেশের দোয়া",arabic:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ",bangla:"আল্লাহুম্মা ইন্নি আঊযুবিকা মিনাল খুবুসি ওয়াল খাবাইস",meaning:"হে আল্লাহ! আমি তোমার আশ্রয় চাই।"},
{title:"টয়লেট থেকে বের হয়ে",arabic:"غُفْرَانَكَ",bangla:"গুফরানাক",meaning:"হে আল্লাহ! তোমার ক্ষমা চাই।"},
{title:"পড়াশোনা শুরুর দোয়া",arabic:"رَبِّ زِدْنِي عِلْمًا",bangla:"রাব্বি যিদনি ইলমা",meaning:"হে আমার রব! আমার জ্ঞান বৃদ্ধি করুন।"},
{title:"কষ্টের সময়",arabic:"لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ",bangla:"লা ইলাহা ইল্লাল্লাহুল আযিমুল হালিম",meaning:"আল্লাহ ছাড়া কোনো ইলাহ নেই।"},
{title:"যানবাহনে চড়ার সময়",arabic:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا",bangla:"সুবহানাল্লাযি সাখখারা লানা হাযা",meaning:"পবিত্র তিনি যিনি এটি আমাদের অধীন করে দিয়েছেন।"}
];

const achievements=[
{id:"first_task",icon:"🎯",name:"প্রথম পদক্ষেপ",desc:"প্রথম টাস্ক সম্পন্ন"},
{id:"perfect_day",icon:"⭐",name:"পারফেক্ট দিন",desc:"একদিন ১০০%"},
{id:"streak_3",icon:"🔥",name:"গতি শুরু",desc:"৩ দিনের স্ট্রিক"},
{id:"streak_7",icon:"🌟",name:"এক সপ্তাহ",desc:"৭ দিনের স্ট্রিক"},
{id:"streak_30",icon:"💎",name:"একনিষ্ঠ",desc:"৩০ দিনের স্ট্রিক"},
{id:"water_master",icon:"💧",name:"পানি মাস্টার",desc:"৮ গ্লাস পানি"},
{id:"tasbih_33",icon:"📿",name:"তাসবিহ ৩৩",desc:"৩৩ তাসবিহ"},
{id:"tasbih_100",icon:"🕌",name:"তাসবিহ ১০০",desc:"১০০ তাসবিহ"},
{id:"prayer_5",icon:"🤲",name:"৫ ওয়াক্ত",desc:"একদিনে ৫ ওয়াক্ত"},
{id:"timer_5",icon:"⏱️",name:"একনিষ্ঠ পাঠক",desc:"৫ টাইমার সেশন"},
{id:"note_writer",icon:"📝",name:"চিন্তাশীল",desc:"১০ দৈনিক নোট"},
{id:"goal_setter",icon:"🎯",name:"লক্ষ্যবাদী",desc:"১০ দৈনিক লক্ষ্য"},
{id:"quran_reader",icon:"📖",name:"কুরআন পাঠক",desc:"১০ দিন কুরআন পড়া"},
{id:"budget_saver",icon:"💰",name:"সঞ্চয়ী",desc:"১০ লেনদেন রেকর্ড"},
{id:"todo_master",icon:"📝",name:"টাস্ক মাস্টার",desc:"২০ টু-ডু সম্পন্ন"}
];

// ============ HELPERS ============
function dateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function yesterdayKey(){const d=new Date();d.setDate(d.getDate()-1);return dateKey(d)}
function storageKey(d){return `lp_${d||dateKey()}`}
function getDaily(d){return JSON.parse(localStorage.getItem(storageKey(d)))||{checks:{},note:"",water:0,tasbih:0,goal:"",timerSessions:0,streakDone:false,meals:{}}}
function saveDaily(data,d){localStorage.setItem(storageKey(d),JSON.stringify(data))}
function getCustom(){return JSON.parse(localStorage.getItem("lp_custom"))||{prayer:[],study:[],workout:[],skill:[]}}
function saveCustom(d){localStorage.setItem("lp_custom",JSON.stringify(d))}
function allTasks(g){return[...defaultTasks[g],...(getCustom()[g]||[])]}
function esc(t){const m={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"};return String(t).replace(/[&<>"']/g,c=>m[c])}
function getSettings(){return JSON.parse(localStorage.getItem("lp_settings"))||{theme:"dark",accent:"blue",name:"",notifications:false,azan:false,lang:"bn",lock:false,password:""}}
function saveSettings(s){localStorage.setItem("lp_settings",JSON.stringify(s))}
function getUnlockedAchievements(){return JSON.parse(localStorage.getItem("lp_achievements"))||[]}
function saveUnlockedAchievements(a){localStorage.setItem("lp_achievements",JSON.stringify(a))}
function getTodos(){return JSON.parse(localStorage.getItem("lp_todos"))||[]}
function saveTodos(t){localStorage.setItem("lp_todos",JSON.stringify(t))}
function getEvents(){return JSON.parse(localStorage.getItem("lp_events"))||[]}
function saveEvents(e){localStorage.setItem("lp_events",JSON.stringify(e))}
function getBudget(){return JSON.parse(localStorage.getItem("lp_budget"))||[]}
function saveBudget(b){localStorage.setItem("lp_budget",JSON.stringify(b))}
function getQuranLog(){return JSON.parse(localStorage.getItem("lp_quran"))||[]}
function saveQuranLog(q){localStorage.setItem("lp_quran",JSON.stringify(q))}

const $=id=>document.getElementById(id);

// ============ TOAST ============
function showToast(msg,duration=2000){
const toast=$("toast");toast.textContent=msg;toast.classList.add("show");
clearTimeout(showToast._t);showToast._t=setTimeout(()=>toast.classList.remove("show"),duration);
}

// ============ NAVIGATION ============
function navigateTo(page){
document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
window.scrollTo(0,0);
if(page==="calendar")renderCalendar();
if(page==="report")renderReport();
if(page==="achievements")renderAchievements();
if(page==="dua")renderDuas();
if(page==="todo")renderTodos();
if(page==="events")renderEvents();
if(page==="meals")loadMeals();
if(page==="budget")renderBudget();
if(page==="quran")renderQuran();
}

document.querySelectorAll(".nav-btn").forEach(btn=>btn.addEventListener("click",()=>navigateTo(btn.dataset.page)));
document.querySelectorAll("[data-nav]").forEach(el=>el.addEventListener("click",()=>navigateTo(el.dataset.nav)));

// ============ TASKS ============
function renderTasks(){
const daily=getDaily();
Object.keys(containers).forEach(g=>{
const el=$(containers[g]);const tasks=allTasks(g);
el.innerHTML=tasks.map(t=>`<label class="task-item ${daily.checks[t.id]?"checked":""}"><div class="task-left"><input type="checkbox" class="task-cb" data-id="${t.id}" data-group="${g}" ${daily.checks[t.id]?"checked":""}><span class="task-label">${esc(t.label)}</span></div>${t.custom?`<button type="button" class="remove-task" data-group="${g}" data-id="${t.id}">×</button>`:""}</label>`).join("");
});
bindTaskEvents();
}

function bindTaskEvents(){
document.querySelectorAll(".task-cb").forEach(cb=>cb.addEventListener("change",function(){
const d=getDaily();d.checks[this.dataset.id]=this.checked;saveDaily(d);
this.closest(".task-item").classList.toggle("checked",this.checked);
updateProgress();checkAchievements();
}));
document.querySelectorAll(".remove-task").forEach(btn=>btn.addEventListener("click",function(e){
e.preventDefault();e.stopPropagation();
if(!confirm("মুছে ফেলতে চাও?"))return;
const c=getCustom();c[this.dataset.group]=c[this.dataset.group].filter(t=>t.id!==this.dataset.id);saveCustom(c);
const d=getDaily();delete d.checks[this.dataset.id];saveDaily(d);
renderTasks();updateProgress();showToast("মুছে ফেলা হয়েছে");
}));
}

function addTask(g){
const input=$(`${g}Input`);const v=input.value.trim();if(!v)return;
const c=getCustom();c[g].push({id:`${g}-c-${Date.now()}`,label:v,custom:true});saveCustom(c);
input.value="";renderTasks();updateProgress();showToast("যোগ হয়েছে ✅");
}

document.querySelectorAll(".add-btn").forEach(btn=>btn.addEventListener("click",function(){addTask(this.dataset.group)}));
["prayer","study","workout","skill"].forEach(g=>{$(`${g}Input`).addEventListener("keydown",function(e){if(e.key==="Enter")addTask(g)})});

// ============ PROGRESS ============
function getStats(){
const d=getDaily();let total=0,done=0;
Object.keys(defaultTasks).forEach(g=>allTasks(g).forEach(t=>{total++;if(d.checks[t.id])done++}));
return{total,done};
}

function getCatStats(){
const d=getDaily();const stats={};
Object.keys(defaultTasks).forEach(g=>{
let total=0,done=0;
allTasks(g).forEach(t=>{total++;if(d.checks[t.id])done++});
stats[g]={total,done,pct:total?Math.round((done/total)*100):0};
});
return stats;
}

function updateProgress(){
const{total,done}=getStats();const left=total-done;
const pct=total?Math.round((done/total)*100):0;
$("mainProgress").style.width=pct+"%";
$("progressText").textContent=pct+"%";
$("doneCount").textContent=done;$("leftCount").textContent=left;$("totalCount").textContent=total;
checkStreak(pct);renderStreak();saveWeeklyData(pct);renderWeekly();renderCatProgress();
}

function renderCatProgress(){
const stats=getCatStats();
$("catProgressList").innerHTML=Object.keys(stats).map(g=>`<div class="cat-item cat-${g}"><div class="cat-item-top"><span>${catNames[g]}</span><span>${stats[g].done}/${stats[g].total} (${stats[g].pct}%)</span></div><div class="cat-item-bar"><div class="cat-item-fill" style="width:${stats[g].pct}%"></div></div></div>`).join("");
}

// ============ STREAK ============
function checkStreak(pct){
const d=getDaily();if(pct!==100||d.streakDone)return;
const s=JSON.parse(localStorage.getItem("lp_streak"))||{count:0,last:""};
const today=dateKey(),yday=yesterdayKey();
if(s.last===yday)s.count++;
else if(s.last!==today)s.count=1;
s.last=today;d.streakDone=true;
saveDaily(d);localStorage.setItem("lp_streak",JSON.stringify(s));
showToast(`🔥 ${s.count} দিনের স্ট্রিক!`,3000);checkAchievements();
}

function renderStreak(){
const s=JSON.parse(localStorage.getItem("lp_streak"))||{count:0};
$("streakCount").textContent=s.count||0;
}

// ============ WEEKLY ============
function saveWeeklyData(pct){
const w=JSON.parse(localStorage.getItem("lp_weekly"))||{};
w[dateKey()]=pct;
const keys=Object.keys(w);
if(keys.length>60){keys.sort();keys.slice(0,keys.length-60).forEach(k=>delete w[k])}
localStorage.setItem("lp_weekly",JSON.stringify(w));
}

function renderWeekly(){
const w=JSON.parse(localStorage.getItem("lp_weekly"))||{};
let html="";let total=0,count=0,best=0,bestDayName="--";
for(let i=6;i>=0;i--){
const d=new Date();d.setDate(d.getDate()-i);
const key=dateKey(d);const pct=w[key]||0;
const dayName=dayNames[d.getDay()];
const isToday=i===0;
if(pct>0){total+=pct;count++}
if(pct>best){best=pct;bestDayName=dayName}
html+=`<div class="week-col"><div class="day-percent">${pct}%</div><div class="bar-bg"><div class="bar-fill" style="height:${pct}%"></div></div><div class="day-label" style="${isToday?"color:var(--accent2);font-weight:700":""}">${dayName}</div></div>`;
}
$("weekBars").innerHTML=html;
$("weeklyAvg").textContent=count?Math.round(total/count)+"%":"0%";
$("bestDay").textContent=bestDayName;
}

// ============ VERSES ============
function renderVerse(){
const idx=new Date().getDate()%verses.length;const v=verses[idx];
$("verseArabic").textContent=v.arabic;$("verseBangla").textContent=v.bangla;$("verseRef").textContent=v.ref;
}
$("newVerseBtn").addEventListener("click",()=>{
const idx=Math.floor(Math.random()*verses.length);const v=verses[idx];
$("verseArabic").textContent=v.arabic;$("verseBangla").textContent=v.bangla;$("verseRef").textContent=v.ref;
showToast("নতুন আয়াত 📖");
});

// ============ DUAS ============
function renderDuas(filter=""){
const filtered=duas.filter(d=>d.title.toLowerCase().includes(filter.toLowerCase())||d.bangla.toLowerCase().includes(filter.toLowerCase()));
if(filtered.length===0){$("duaList").innerHTML='<p class="subtext" style="text-align:center;padding:20px">কোনো দোয়া পাওয়া যায়নি</p>';return}
$("duaList").innerHTML=filtered.map(d=>`<div class="dua-item"><div class="dua-title">${esc(d.title)}</div><p class="dua-arabic">${esc(d.arabic)}</p><p class="dua-bangla">${esc(d.bangla)}</p><p class="dua-meaning">অর্থ: ${esc(d.meaning)}</p></div>`).join("");
}
$("duaSearch").addEventListener("input",e=>renderDuas(e.target.value));

// ============ PRAYER ============
let prayerTimings=null;
function cleanTime(v){return v?v.split(" ")[0]:"--:--"}

async function loadPrayer(){
const city=$("cityInput").value.trim()||"Dhaka";
const country=$("countryInput").value.trim()||"Bangladesh";
localStorage.setItem("lp_city",city);localStorage.setItem("lp_country",country);
$("prayerStatus").textContent="লোড হচ্ছে...";
try{
const r=await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=2`);
const j=await r.json();
if(j.code!==200)throw new Error("fail");
const t=j.data.timings;prayerTimings=t;
$("timeFajr").textContent=cleanTime(t.Fajr);$("timeDhuhr").textContent=cleanTime(t.Dhuhr);
$("timeAsr").textContent=cleanTime(t.Asr);$("timeMaghrib").textContent=cleanTime(t.Maghrib);$("timeIsha").textContent=cleanTime(t.Isha);
$("hijriDate").textContent=`হিজরি: ${j.data.date.hijri.date}`;
$("hijriToday").textContent=`🌙 ${j.data.date.hijri.date} হিজরি`;
$("prayerStatus").textContent=`📍 ${city}, ${country}`;
updateNextPrayer();
}catch(e){$("prayerStatus").textContent="লোড ব্যর্থ। ইন্টারনেট চেক করো।";$("hijriDate").textContent=""}
}
$("loadPrayerBtn").addEventListener("click",loadPrayer);

function updateNextPrayer(){
if(!prayerTimings){$("nextPrayerName").textContent="--";$("nextPrayerCountdown").textContent="--:--:--";return}
const now=new Date();
const times=[{name:"ফজর",time:prayerTimings.Fajr},{name:"যোহর",time:prayerTimings.Dhuhr},{name:"আসর",time:prayerTimings.Asr},{name:"মাগরিব",time:prayerTimings.Maghrib},{name:"এশা",time:prayerTimings.Isha}];
let next=null;
for(const p of times){const[h,m]=cleanTime(p.time).split(":").map(Number);const pt=new Date();pt.setHours(h,m,0,0);if(pt>now){next={name:p.name,time:pt};break}}
if(!next){const[h,m]=cleanTime(times[0].time).split(":").map(Number);const pt=new Date();pt.setDate(pt.getDate()+1);pt.setHours(h,m,0,0);next={name:times[0].name+" (আগামীকাল)",time:pt}}
const diff=next.time-now;const hrs=Math.floor(diff/3600000);const mins=Math.floor((diff%3600000)/60000);const secs=Math.floor((diff%60000)/1000);
$("nextPrayerName").textContent=next.name;
$("nextPrayerCountdown").textContent=`${String(hrs).padStart(2,"0")}:${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
}
setInterval(updateNextPrayer,1000);

// ============ AZAN ============
function playAzan(){
try{
const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
const ctx=new AudioCtx();
const notes=[[523,0.3],[659,0.3],[784,0.5],[659,0.3],[523,0.5]];let t=ctx.currentTime;
notes.forEach(([freq,dur])=>{
const osc=ctx.createOscillator();const gain=ctx.createGain();
osc.connect(gain);gain.connect(ctx.destination);
osc.frequency.value=freq;osc.type="sine";
gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(0.3,t+0.05);gain.gain.linearRampToValueAtTime(0,t+dur);
osc.start(t);osc.stop(t+dur);t+=dur;
});
showToast("🎵 আজানের সুর");
}catch(e){}
}
$("testAzanBtn").addEventListener("click",playAzan);

// ============ TASBIH ============
function renderTasbih(){
const d=getDaily();$("tasbihCount").textContent=d.tasbih||0;
const target=33;const current=d.tasbih||0;
$("tasbihTarget").textContent=current>=target?`✅ ${target} সম্পন্ন!`:`লক্ষ্য: ${target} | বাকি: ${target-current}`;
}
$("tasbihBtn").addEventListener("click",()=>{
const d=getDaily();d.tasbih=(d.tasbih||0)+1;saveDaily(d);renderTasbih();
if(navigator.vibrate)navigator.vibrate(30);
if(d.tasbih===33)showToast("🎉 ৩৩ সম্পন্ন!");
if(d.tasbih===100)showToast("🌟 ১০০ সম্পন্ন!");
checkAchievements();
});
$("tasbihResetBtn").addEventListener("click",()=>{if(!confirm("রিসেট?"))return;const d=getDaily();d.tasbih=0;saveDaily(d);renderTasbih()});

// ============ TIMER ============
let timerInterval=null,timerSeconds=25*60,initialSeconds=25*60;
function renderTimer(){
const m=Math.floor(timerSeconds/60);const s=timerSeconds%60;
$("timerDisplay").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
$("timerSessions").textContent=`আজ সেশন সম্পন্ন: ${getDaily().timerSessions||0}`;
}
$("timerStartBtn").addEventListener("click",()=>{
if(timerInterval)return;
timerInterval=setInterval(()=>{
if(timerSeconds<=0){clearInterval(timerInterval);timerInterval=null;
const d=getDaily();d.timerSessions=(d.timerSessions||0)+1;saveDaily(d);
if(navigator.vibrate)navigator.vibrate([200,100,200]);
showToast("⏰ সময় শেষ!");timerSeconds=initialSeconds;renderTimer();checkAchievements();return}
timerSeconds--;renderTimer();},1000);
showToast("টাইমার চালু");
});
$("timerPauseBtn").addEventListener("click",()=>{if(timerInterval){clearInterval(timerInterval);timerInterval=null;showToast("পজ")}});
$("timerResetBtn").addEventListener("click",()=>{clearInterval(timerInterval);timerInterval=null;timerSeconds=initialSeconds;renderTimer()});
document.querySelectorAll(".preset-btn").forEach(btn=>btn.addEventListener("click",function(){clearInterval(timerInterval);timerInterval=null;initialSeconds=parseInt(this.dataset.minutes)*60;timerSeconds=initialSeconds;renderTimer()}));

// ============ WATER ============
function renderWater(){
const d=getDaily();const filled=d.water||0;
let html="";for(let i=0;i<8;i++)html+=`<div class="water-glass ${i<filled?"filled":""}" data-index="${i}">${i<filled?"💧":"🥛"}</div>`;
$("waterGlasses").innerHTML=html;$("waterStatus").textContent=`${filled} / 8 গ্লাস`;
document.querySelectorAll(".water-glass").forEach(glass=>glass.addEventListener("click",function(){
const d=getDaily();const idx=parseInt(this.dataset.index);
d.water=(d.water||0)===idx+1?idx:idx+1;saveDaily(d);renderWater();
if(d.water===8){showToast("💧 ৮ গ্লাস সম্পন্ন");checkAchievements()}
}));
}

// ============ NOTE ============
function loadNote(){$("dailyNote").value=getDaily().note||""}
$("saveNoteBtn").addEventListener("click",()=>{
const d=getDaily();d.note=$("dailyNote").value;saveDaily(d);
$("saveMsg").textContent="সেভ ✅";setTimeout(()=>$("saveMsg").textContent="",2000);
showToast("সেভ হয়েছে");if(d.note.trim())trackStat("noteCount");
});

// ============ GOAL ============
function loadGoal(){$("goalDisplay").textContent=getDaily().goal||"আজকের কোনো বিশেষ লক্ষ্য সেট করা নেই।"}
$("editGoalBtn").addEventListener("click",()=>{$("goalInput").value=getDaily().goal||"";$("goalModal").classList.add("show")});
$("saveGoalBtn").addEventListener("click",()=>{
const d=getDaily();const wasEmpty=!d.goal;d.goal=$("goalInput").value.trim();saveDaily(d);
loadGoal();$("goalModal").classList.remove("show");showToast("লক্ষ্য সেভ 🎯");
if(wasEmpty&&d.goal)trackStat("goalCount");
});
$("closeGoalBtn").addEventListener("click",()=>$("goalModal").classList.remove("show"));
$("goalModal").addEventListener("click",e=>{if(e.target===$("goalModal"))$("goalModal").classList.remove("show")});

// ============ STATS ============
function trackStat(key){
const s=JSON.parse(localStorage.getItem("lp_stats"))||{};
s[key]=(s[key]||0)+1;localStorage.setItem("lp_stats",JSON.stringify(s));checkAchievements();
}

// ============ TODO ============
function renderTodos(filter="all"){
const todos=getTodos();
let filtered=todos;
if(filter==="pending")filtered=todos.filter(t=>!t.done);
else if(filter==="done")filtered=todos.filter(t=>t.done);
else if(filter==="high")filtered=todos.filter(t=>t.priority==="high");

if(filtered.length===0){$("todoList").innerHTML='<p class="subtext" style="text-align:center;padding:20px">কোনো টাস্ক নেই</p>';return}
$("todoList").innerHTML=filtered.sort((a,b)=>{
const p={high:0,medium:1,low:2};
if(a.done!==b.done)return a.done?1:-1;
return p[a.priority]-p[b.priority];
}).map(t=>`<div class="todo-item priority-${t.priority} ${t.done?"done":""}"><input type="checkbox" class="todo-cb" data-id="${t.id}" ${t.done?"checked":""}><div class="todo-text">${esc(t.text)}<span class="todo-time">${new Date(t.created).toLocaleDateString("bn-BD")}</span></div><button class="remove-task todo-del" data-id="${t.id}">×</button></div>`).join("");

document.querySelectorAll(".todo-cb").forEach(cb=>cb.addEventListener("change",function(){
const todos=getTodos();const t=todos.find(x=>x.id===this.dataset.id);if(t){t.done=this.checked;saveTodos(todos);renderTodos(currentTodoFilter);if(this.checked)trackStat("todoCount");checkAchievements()}
}));
document.querySelectorAll(".todo-del").forEach(btn=>btn.addEventListener("click",function(){
if(!confirm("মুছবে?"))return;
saveTodos(getTodos().filter(t=>t.id!==this.dataset.id));renderTodos(currentTodoFilter);showToast("মুছে ফেলা হয়েছে");
}));
}

let currentTodoFilter="all";
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",function(){
document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
this.classList.add("active");currentTodoFilter=this.dataset.filter;renderTodos(this.dataset.filter);
}));

$("addTodoBtn").addEventListener("click",()=>{
const text=$("todoInput").value.trim();if(!text)return;
const todos=getTodos();todos.push({id:"t-"+Date.now(),text,priority:$("todoPriority").value,done:false,created:Date.now()});
saveTodos(todos);$("todoInput").value="";renderTodos(currentTodoFilter);showToast("টাস্ক যোগ ✅");
});
$("todoInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("addTodoBtn").click()});

// ============ EVENTS ============
function renderEvents(){
const events=getEvents();const today=new Date();today.setHours(0,0,0,0);
const withDays=events.map(e=>{const d=new Date(e.date);const days=Math.ceil((d-today)/86400000);return{...e,days}});
const upcoming=withDays.filter(e=>e.days>=0&&e.days<=30).sort((a,b)=>a.days-b.days);
const all=withDays.sort((a,b)=>new Date(a.date)-new Date(b.date));

const iconMap={birthday:"🎂",meeting:"📅",exam:"📝",anniversary:"💐",other:"📌"};

function renderList(list){
if(list.length===0)return '<p class="subtext" style="text-align:center;padding:15px">কোনো ইভেন্ট নেই</p>';
return list.map(e=>{
let daysText="",cls="";
if(e.days===0){daysText="আজ";cls="today"}
else if(e.days>0&&e.days<=7){daysText=`${e.days} দিন`;cls="soon"}
else if(e.days>0){daysText=`${e.days} দিন`;cls=""}
else{daysText=`${Math.abs(e.days)} দিন আগে`;cls="past"}
return `<div class="event-item"><div class="event-info"><div class="event-name">${iconMap[e.type]||"📌"} ${esc(e.name)}</div><div class="event-date">${new Date(e.date).toLocaleDateString("bn-BD",{year:"numeric",month:"long",day:"numeric"})}</div></div><div><span class="event-days ${cls}">${daysText}</span> <button class="remove-task event-del" data-id="${e.id}">×</button></div></div>`;
}).join("");
}

$("upcomingEvents").innerHTML=renderList(upcoming);
$("allEvents").innerHTML=renderList(all);

document.querySelectorAll(".event-del").forEach(btn=>btn.addEventListener("click",function(){
if(!confirm("মুছবে?"))return;
saveEvents(getEvents().filter(e=>e.id!==this.dataset.id));renderEvents();showToast("মুছে ফেলা হয়েছে");
}));
}

$("addEventBtn").addEventListener("click",()=>{
const name=$("eventName").value.trim();const date=$("eventDate").value;
if(!name||!date){showToast("নাম ও তারিখ দাও");return}
const events=getEvents();events.push({id:"e-"+Date.now(),name,date,type:$("eventType").value});
saveEvents(events);$("eventName").value="";$("eventDate").value="";renderEvents();showToast("ইভেন্ট যোগ ✅");
});

// ============ MEALS ============
function loadMeals(){
const d=getDaily();const m=d.meals||{};
$("mealBreakfast").value=m.breakfast||"";
$("mealLunch").value=m.lunch||"";
$("mealSnacks").value=m.snacks||"";
$("mealDinner").value=m.dinner||"";
$("healthTip").textContent=healthTips[new Date().getDate()%healthTips.length];
}
$("saveMealsBtn").addEventListener("click",()=>{
const d=getDaily();
d.meals={breakfast:$("mealBreakfast").value,lunch:$("mealLunch").value,snacks:$("mealSnacks").value,dinner:$("mealDinner").value};
saveDaily(d);showToast("মিল প্ল্যান সেভ ✅");
});

// ============ BUDGET ============
let currentBudgetType="expense";
document.querySelectorAll(".type-btn").forEach(btn=>btn.addEventListener("click",function(){
document.querySelectorAll(".type-btn").forEach(b=>b.classList.remove("active"));
this.classList.add("active");currentBudgetType=this.dataset.type;
}));

const catIcons={food:"🍔",transport:"🚗",study:"📚",shopping:"🛍️",bills:"📄",health:"💊",salary:"💼",other:"📌"};
const catNamesBd={food:"খাবার",transport:"যাতায়াত",study:"পড়াশোনা",shopping:"কেনাকাটা",bills:"বিল",health:"স্বাস্থ্য",salary:"বেতন",other:"অন্যান্য"};

function renderBudget(){
const items=getBudget();
let income=0,expense=0;
items.forEach(i=>{if(i.type==="income")income+=i.amount;else expense+=i.amount});
$("totalIncome").textContent=`৳${income}`;
$("totalExpense").textContent=`৳${expense}`;
$("balance").textContent=`৳${income-expense}`;

if(items.length===0){$("budgetList").innerHTML='<p class="subtext" style="text-align:center;padding:20px">কোনো লেনদেন নেই</p>';return}
$("budgetList").innerHTML=items.slice().reverse().map(i=>`<div class="budget-item"><div class="budget-item-info"><div class="budget-item-desc">${catIcons[i.category]||"📌"} ${esc(i.desc)}</div><div class="budget-item-cat">${catNamesBd[i.category]||"অন্যান্য"} • ${new Date(i.date).toLocaleDateString("bn-BD")}</div></div><div class="budget-item-amount ${i.type}">${i.type==="income"?"+":"-"}৳${i.amount}</div><button class="remove-task budget-del" data-id="${i.id}">×</button></div>`).join("");

document.querySelectorAll(".budget-del").forEach(btn=>btn.addEventListener("click",function(){
if(!confirm("মুছবে?"))return;
saveBudget(getBudget().filter(i=>i.id!==this.dataset.id));renderBudget();showToast("মুছে ফেলা হয়েছে");
}));
}

$("addBudgetBtn").addEventListener("click",()=>{
const desc=$("budgetDesc").value.trim();const amount=parseFloat($("budgetAmount").value);
if(!desc||!amount||amount<=0){showToast("সব ফিল্ড পূরণ করো");return}
const items=getBudget();items.push({id:"b-"+Date.now(),type:currentBudgetType,desc,amount,category:$("budgetCategory").value,date:Date.now()});
saveBudget(items);$("budgetDesc").value="";$("budgetAmount").value="";
renderBudget();showToast("লেনদেন যোগ ✅");trackStat("budgetCount");checkAchievements();
});

// ============ QURAN ============
function renderQuran(){
const logs=getQuranLog();
const today=dateKey();
const todayLogs=logs.filter(l=>l.date===today);
const todayPagesCount=todayLogs.reduce((s,l)=>s+l.pages,0);
const totalPagesCount=logs.reduce((s,l)=>s+l.pages,0);
$("todayPages").textContent=todayPagesCount;
$("totalPages").textContent=totalPagesCount;
$("quranGoal").textContent=5;

// Week
let weekHtml="";
for(let i=6;i>=0;i--){
const d=new Date();d.setDate(d.getDate()-i);
const key=dateKey(d);
const pages=logs.filter(l=>l.date===key).reduce((s,l)=>s+l.pages,0);
weekHtml+=`<div class="quran-day-box ${pages>0?"done":""}"><strong>${pages}</strong><span>${dayNames[d.getDay()]}</span></div>`;
}
$("quranWeek").innerHTML=weekHtml;

// History
if(logs.length===0){$("quranHistory").innerHTML='<p class="subtext" style="text-align:center;padding:20px">এখনো কোনো রেকর্ড নেই</p>';return}
$("quranHistory").innerHTML=logs.slice().reverse().slice(0,20).map(l=>`<div class="quran-history-item"><span>${l.surah||"কুরআন পাঠ"} <br><small class="subtext">${new Date(l.date).toLocaleDateString("bn-BD")}</small></span><strong>${l.pages} পৃষ্ঠা</strong></div>`).join("");
}

$("logQuranBtn").addEventListener("click",()=>{
const pages=parseInt($("pagesInput").value);const surah=$("surahInput").value.trim();
if(!pages||pages<=0){showToast("সঠিক পৃষ্ঠা সংখ্যা দাও");return}
const logs=getQuranLog();logs.push({date:dateKey(),pages,surah});saveQuranLog(logs);
$("pagesInput").value="";$("surahInput").value="";renderQuran();showToast("📖 লগ হয়েছে");trackStat("quranCount");checkAchievements();
});

// ============ ACHIEVEMENTS ============
function checkAchievements(){
const unlocked=getUnlockedAchievements();
const stats=JSON.parse(localStorage.getItem("lp_stats"))||{};
const streak=JSON.parse(localStorage.getItem("lp_streak"))||{count:0};
const daily=getDaily();const dailyStats=getStats();const catStats=getCatStats();
const newlyUnlocked=[];
function unlock(id){if(!unlocked.includes(id)){unlocked.push(id);newlyUnlocked.push(id)}}

if(dailyStats.done>=1)unlock("first_task");
if(dailyStats.done===dailyStats.total&&dailyStats.total>0)unlock("perfect_day");
if(streak.count>=3)unlock("streak_3");
if(streak.count>=7)unlock("streak_7");
if(streak.count>=30)unlock("streak_30");
if(daily.water>=8)unlock("water_master");
if(daily.tasbih>=33)unlock("tasbih_33");
if(daily.tasbih>=100)unlock("tasbih_100");
if(catStats.prayer&&catStats.prayer.done>=5)unlock("prayer_5");
if(daily.timerSessions>=5)unlock("timer_5");
if((stats.noteCount||0)>=10)unlock("note_writer");
if((stats.goalCount||0)>=10)unlock("goal_setter");
if((stats.quranCount||0)>=10)unlock("quran_reader");
if((stats.budgetCount||0)>=10)unlock("budget_saver");
if((stats.todoCount||0)>=20)unlock("todo_master");

saveUnlockedAchievements(unlocked);
if(newlyUnlocked.length>0){const first=achievements.find(a=>a.id===newlyUnlocked[0]);if(first)showAchievementModal(first)}
}

function showAchievementModal(ach){
$("achieveIcon").textContent=ach.icon;$("achieveModalTitle").textContent=ach.name;$("achieveModalDesc").textContent=ach.desc;
$("achieveModal").classList.add("show");
if(navigator.vibrate)navigator.vibrate([100,50,100,50,100]);
}
$("closeAchieveBtn").addEventListener("click",()=>$("achieveModal").classList.remove("show"));
$("achieveModal").addEventListener("click",e=>{if(e.target===$("achieveModal"))$("achieveModal").classList.remove("show")});

function renderAchievements(){
const unlocked=getUnlockedAchievements();
$("totalAchieve").textContent=`${unlocked.length} / ${achievements.length}`;
const pct=Math.round((unlocked.length/achievements.length)*100);
$("achieveMainBar").style.width=pct+"%";
$("achievementsList").innerHTML=achievements.map(a=>`<div class="achievement-card ${unlocked.includes(a.id)?"unlocked":""}"><div class="achievement-icon">${a.icon}</div><div class="achievement-name">${esc(a.name)}</div><div class="achievement-desc">${esc(a.desc)}</div></div>`).join("");
}

// ============ CALENDAR ============
let calCurrentMonth=new Date().getMonth();
let calCurrentYear=new Date().getFullYear();
let calSelectedDate=dateKey();

function renderCalendar(){
$("calMonth").textContent=`${monthNames[calCurrentMonth]} ${calCurrentYear}`;
const firstDay=new Date(calCurrentYear,calCurrentMonth,1).getDay();
const daysInMonth=new Date(calCurrentYear,calCurrentMonth+1,0).getDate();
const weekly=JSON.parse(localStorage.getItem("lp_weekly"))||{};
const today=dateKey();
let html="";
for(let i=0;i<firstDay;i++)html+='<div class="cal-day empty"></div>';
for(let d=1;d<=daysInMonth;d++){
const key=`${calCurrentYear}-${String(calCurrentMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
const pct=weekly[key]||0;
let cls="cal-day";
if(pct>=80)cls+=" excellent";else if(pct>=50)cls+=" good";else if(pct>0)cls+=" low";
if(key===today)cls+=" today";if(key===calSelectedDate)cls+=" selected";
html+=`<div class="${cls}" data-date="${key}">${d}</div>`;
}
$("calGrid").innerHTML=html;
document.querySelectorAll(".cal-day:not(.empty)").forEach(el=>el.addEventListener("click",function(){calSelectedDate=this.dataset.date;renderCalendar();renderDayDetails(this.dataset.date)}));
renderDayDetails(calSelectedDate);
}

function renderDayDetails(dateStr){
const d=getDaily(dateStr);const dt=new Date(dateStr);const today=dateKey();
const label=dateStr===today?"আজকের বিস্তারিত":`${dt.getDate()} ${monthNames[dt.getMonth()]} ${dt.getFullYear()}`;
$("selectedDateTitle").textContent=label;
const weekly=JSON.parse(localStorage.getItem("lp_weekly"))||{};const pct=weekly[dateStr]||0;
let doneCnt=0,totalCnt=0;
Object.keys(defaultTasks).forEach(g=>allTasks(g).forEach(t=>{totalCnt++;if(d.checks[t.id])doneCnt++}));
$("dayDetails").innerHTML=`<div class="day-detail-item"><span>অগ্রগতি</span><strong>${pct}%</strong></div><div class="day-detail-item"><span>টাস্ক সম্পন্ন</span><strong>${doneCnt} / ${totalCnt}</strong></div><div class="day-detail-item"><span>💧 পানি</span><strong>${d.water||0} গ্লাস</strong></div><div class="day-detail-item"><span>📿 তাসবিহ</span><strong>${d.tasbih||0}</strong></div><div class="day-detail-item"><span>⏱️ টাইমার সেশন</span><strong>${d.timerSessions||0}</strong></div>${d.goal?`<div class="day-detail-item"><span>🎯 লক্ষ্য</span><strong>${esc(d.goal)}</strong></div>`:""}${d.note?`<div class="day-detail-item"><span>📝 নোট</span><strong>${esc(d.note.substring(0,50))}${d.note.length>50?"...":""}</strong></div>`:""}`;
}

$("prevMonth").addEventListener("click",()=>{calCurrentMonth--;if(calCurrentMonth<0){calCurrentMonth=11;calCurrentYear--}renderCalendar()});
$("nextMonth").addEventListener("click",()=>{calCurrentMonth++;if(calCurrentMonth>11){calCurrentMonth=0;calCurrentYear++}renderCalendar()});

// ============ REPORT ============
function renderReport(){
const weekly=JSON.parse(localStorage.getItem("lp_weekly"))||{};
const now=new Date();
const monthKeys=Object.keys(weekly).filter(k=>{const[y,m]=k.split("-").map(Number);return y===now.getFullYear()&&m===now.getMonth()+1});
const daysInMonth=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
$("totalDays").textContent=daysInMonth;$("activeDays").textContent=monthKeys.length;
let total=0,perfect=0;
monthKeys.forEach(k=>{total+=weekly[k]||0;if((weekly[k]||0)===100)perfect++});
$("avgProgress").textContent=(monthKeys.length?Math.round(total/monthKeys.length):0)+"%";
$("perfectDays").textContent=perfect;

let chartHtml="";
for(let d=1;d<=30;d++){
const dt=new Date();dt.setDate(dt.getDate()-(30-d));
const key=dateKey(dt);const pct=weekly[key]||0;
let lv="";if(pct>=75)lv="lv4";else if(pct>=50)lv="lv3";else if(pct>=25)lv="lv2";else if(pct>0)lv="lv1";
chartHtml+=`<div class="chart-cell ${lv}" title="${key}: ${pct}%"></div>`;
}
$("monthlyChart").innerHTML=chartHtml;

const rate=daysInMonth?Math.round((perfect/daysInMonth)*100):0;
$("achieveBar").style.width=rate+"%";$("achieveText").textContent=rate+"%";
if(rate>=80)$("achieveMsg").textContent="🏆 অসাধারণ!";
else if(rate>=50)$("achieveMsg").textContent="👏 ভালো করছ!";
else if(rate>=20)$("achieveMsg").textContent="💪 আরও চেষ্টা করো!";
else $("achieveMsg").textContent="🎯 নতুন করে শুরু করো!";

const suggs=[];const cs=getCatStats();
if(cs.prayer&&cs.prayer.pct<80)suggs.push("🕌 নামাজে নিয়মিত হও");
if(cs.study&&cs.study.pct<50)suggs.push("📚 পড়াশোনার সময় বাড়াও");
if(cs.workout&&cs.workout.pct<50)suggs.push("💪 ব্যায়াম করো");
if(cs.skill&&cs.skill.pct<50)suggs.push("🧠 স্কিল শিখো");
const daily=getDaily();
if((daily.water||0)<8)suggs.push("💧 বেশি পানি পান করো");
if((daily.tasbih||0)<33)suggs.push("📿 তাসবিহ পড়ো");
if(suggs.length===0)suggs.push("✨ চালিয়ে যাও!");
$("suggestions").innerHTML=suggs.map(s=>`<div class="suggestion-item">${s}</div>`).join("");
}

// ============ LOCK SCREEN ============
function checkLock(){
const s=getSettings();
if(s.lock&&s.password){$("lockScreen").classList.add("show")}
}
$("unlockBtn").addEventListener("click",()=>{
const s=getSettings();
if($("lockInput").value===s.password){$("lockScreen").classList.remove("show");$("lockInput").value="";$("lockError").textContent=""}
else{$("lockError").textContent="ভুল পাসওয়ার্ড!";$("lockInput").value=""}
});
$("lockInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("unlockBtn").click()});

$("lockToggle").addEventListener("change",function(){
const s=getSettings();
if(this.checked){$("passwordSection").style.display="block";showToast("পাসওয়ার্ড সেট করো")}
else{$("passwordSection").style.display="none";s.lock=false;s.password="";saveSettings(s);showToast("লক বন্ধ")}
});

$("setPasswordBtn").addEventListener("click",()=>{
const pass=$("newPassword").value;
if(pass.length<3){showToast("অন্তত ৩ অক্ষর");return}
const s=getSettings();s.lock=true;s.password=pass;saveSettings(s);
$("newPassword").value="";showToast("🔐 লক চালু হয়েছে");
});

// ============ SHARE ============
$("shareAppBtn").addEventListener("click",async()=>{
const shareData={title:"জীবন প্ল্যানার",text:"একটি অসাধারণ Life Planner অ্যাপ ট্রাই করে দেখো!",url:window.location.href};
if(navigator.share){try{await navigator.share(shareData);showToast("শেয়ার সফল")}catch(e){}}
else{navigator.clipboard.writeText(window.location.href).then(()=>showToast("লিংক কপি হয়েছে"))}
});

// ============ SETTINGS ============
function applyTheme(){
const s=getSettings();
document.body.setAttribute("data-theme",s.theme);document.body.setAttribute("data-accent",s.accent);
$("themeColorMeta").setAttribute("content",s.theme==="dark"?"#0f172a":"#f1f5f9");
document.querySelectorAll(".mode-btn").forEach(b=>b.classList.toggle("active",b.dataset.mode===s.theme));
document.querySelectorAll(".color-btn").forEach(b=>b.classList.toggle("active",b.dataset.color===s.accent));
document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("active",b.dataset.lang===s.lang));
$("userNameInput").value=s.name||"";$("notifToggle").checked=s.notifications||false;$("azanToggle").checked=s.azan||false;$("lockToggle").checked=s.lock||false;
if(s.lock)$("passwordSection").style.display="block";
}

document.querySelectorAll(".mode-btn").forEach(btn=>btn.addEventListener("click",function(){const s=getSettings();s.theme=this.dataset.mode;saveSettings(s);applyTheme();showToast(`${s.theme==="dark"?"🌙 ডার্ক":"☀️ লাইট"}`)}));
document.querySelectorAll(".color-btn").forEach(btn=>btn.addEventListener("click",function(){const s=getSettings();s.accent=this.dataset.color;saveSettings(s);applyTheme();showToast("কালার বদল 🎨")}));
document.querySelectorAll(".lang-btn").forEach(btn=>btn.addEventListener("click",function(){const s=getSettings();s.lang=this.dataset.lang;saveSettings(s);applyTheme();showToast(s.lang==="bn"?"🇧🇩 বাংলা":"🇬🇧 English")}));

$("saveNameBtn").addEventListener("click",()=>{const s=getSettings();s.name=$("userNameInput").value.trim();saveSettings(s);updateGreeting();showToast("সেভ ✅")});
$("notifToggle").addEventListener("change",async function(){
const s=getSettings();
if(this.checked){if("Notification" in window){const perm=await Notification.requestPermission();if(perm==="granted"){s.notifications=true;saveSettings(s);showToast("🔔 চালু")}else{this.checked=false;showToast("Permission দাও")}}else{this.checked=false;showToast("সাপোর্ট নেই")}}
else{s.notifications=false;saveSettings(s);showToast("বন্ধ")}
});
$("azanToggle").addEventListener("change",function(){const s=getSettings();s.azan=this.checked;saveSettings(s);showToast(this.checked?"🎵 চালু":"বন্ধ")});
$("testNotifBtn").addEventListener("click",()=>{if("Notification" in window && Notification.permission==="granted"){new Notification("জীবন প্ল্যানার",{body:"টেস্ট নোটিফিকেশন 🎉",icon:"icon-192.png"})}else{showToast("আগে চালু করো")}});

// ============ EXPORT / IMPORT ============
$("exportBtn").addEventListener("click",()=>{
const data={};
for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key.startsWith("lp_"))data[key]=localStorage.getItem(key)}
const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
const url=URL.createObjectURL(blob);const a=document.createElement("a");
a.href=url;a.download=`life-planner-backup-${dateKey()}.json`;a.click();URL.revokeObjectURL(url);
showToast("📥 এক্সপোর্ট");
});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",e=>{
const file=e.target.files[0];if(!file)return;
const reader=new FileReader();
reader.onload=ev=>{try{const data=JSON.parse(ev.target.result);if(!confirm("বর্তমান ডাটা replace হবে?"))return;Object.keys(data).forEach(k=>localStorage.setItem(k,data[k]));showToast("📤 ইমপোর্ট");setTimeout(()=>location.reload(),1000)}catch(err){showToast("ভুল ফরম্যাট")}};
reader.readAsText(file);
});
$("clearAllBtn").addEventListener("click",()=>{
if(!confirm("সব ডাটা মুছবে?"))return;
if(!confirm("সত্যিই?"))return;
Object.keys(localStorage).filter(k=>k.startsWith("lp_")).forEach(k=>localStorage.removeItem(k));
showToast("মুছে ফেলা হয়েছে");setTimeout(()=>location.reload(),1000);
});

// ============ GREETING ============
function updateGreeting(){
const s=getSettings();const h=new Date().getHours();
let greet="";
if(h<12)greet="শুভ সকাল";else if(h<17)greet="শুভ দুপুর";else if(h<20)greet="শুভ সন্ধ্যা";else greet="শুভ রাত";
$("greetingText").textContent=s.name?`${greet}, ${s.name}!`:greet;
}
function setDate(){$("todayDate").textContent=new Date().toLocaleDateString("bn-BD",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
function setQuote(){$("dailyQuote").textContent=`"${quotes[new Date().getDate()%quotes.length]}"`}

// ============ PWA ============
let deferredPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBanner").classList.add("show")});
$("installBtn").addEventListener("click",()=>{if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt.userChoice.then(()=>{deferredPrompt=null;$("installBanner").classList.remove("show")})});
$("dismissInstall").addEventListener("click",()=>$("installBanner").classList.remove("show"));

if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{})}

function scheduleDailyNotif(){
const s=getSettings();
if(!s.notifications||!("Notification" in window)||Notification.permission!=="granted")return;
const last=localStorage.getItem("lp_lastNotif");const today=dateKey();
if(last===today)return;
const h=new Date().getHours();
if(h>=7 && h<=10){new Notification("জীবন প্ল্যানার",{body:"শুভ সকাল! আজকের রুটিন শুরু করো 🌅",icon:"icon-192.png"});localStorage.setItem("lp_lastNotif",today)}
}

// ============ INIT ============
function init(){
applyTheme();checkLock();updateGreeting();setDate();setQuote();renderVerse();
$("cityInput").value=localStorage.getItem("lp_city")||"Dhaka";
$("countryInput").value=localStorage.getItem("lp_country")||"Bangladesh";
renderTasks();loadNote();loadGoal();updateProgress();renderStreak();
renderWeekly();renderTasbih();renderTimer();renderWater();
loadPrayer();scheduleDailyNotif();checkAchievements();
setTimeout(()=>$("splash").classList.add("hide"),1500);
setInterval(updateGreeting,60000);
}
init();