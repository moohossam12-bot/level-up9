(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const config = window.LEVELUP_CONFIG || {};
  const configured = /^https:\/\/.+\.supabase\.co$/.test(config.SUPABASE_URL || "") &&
    !!config.SUPABASE_ANON_KEY && !String(config.SUPABASE_ANON_KEY).startsWith("YOUR_");
  const supabase = configured && window.supabase
    ? window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY)
    : null;

  const translations = {
    ar: {
      tagline:"نسختك الأفضل تبدأ اليوم",menu:"القائمة الرئيسية",dashboard:"لوحة التحكم",daily:"التحديات اليومية",focus:"مساحة التركيز",faith:"المساحة الدينية",games:"الألعاب العقلية",weekly:"التحديات الأسبوعية",monthly:"التحديات الشهرية",notes:"ملاحظاتي",progress:"التقدم والمكافآت",achievements:"الإنجازات",shop:"المتجر",subscription:"الاشتراكات",upgradeTitle:"ارتقِ بتجربتك",upgradeText:"اكتشف أدوات إضافية لتنظيم أهدافك.",explorePlans:"استكشف الباقات",workspace:"مساحة العمل",signIn:"تسجيل الدخول",welcomeEyebrow:"مساحة تطورك الشخصي",hello:"أهلاً بعودتك،",welcomeSub:"كل خطوة صغيرة اليوم تصنع فرقًا كبيرًا غدًا.",viewChallenges:"عرض التحديات",dailyMission:"مهمة اليوم",heroTitle:"تقدم، ولو بخطوة واحدة.",heroSub:"اختر مهمة واقعية، أكملها، واحتفل بتقدمك.",startNow:"ابدأ الآن",todayDone:"منجز اليوم",overview:"نظرة عامة",overviewSub:"ملخص تقدمك حتى هذه اللحظة",experience:"نقاط الخبرة",keepGoing:"استمر في التقدم",streak:"سلسلة الأيام",days:"أيام",streakHint:"خطوة صغيرة كل يوم",rank:"الرتبة الحالية",coins:"عملات المتجر",coinsUnit:"عملة",visitShop:"اذهب إلى المتجر ←",todayTasks:"تحديات اليوم",taskSub:"أنجز المهام لتحصل على الخبرة",seeAll:"عرض الكل ←",focusWidget:"جلسة تركيز",focusWidgetSub:"امنح هدفك بعض الوقت",focusMinutes:"دقيقة تركيز",startTimer:"ابدأ التركيز",pauseTimer:"إيقاف مؤقت",resumeTimer:"متابعة",reset:"إعادة",timerNote:"أغلق المشتتات واختر مهمة واحدة.",quickAccess:"وصول سريع",quickSub:"اختر المساحة التي تحتاجها الآن",faithQuick:"وردك وأهدافك الروحية",gamesQuick:"درّب عقلك يوميًا",notesQuick:"دوّن أفكارك وخططك",achievementsQuick:"شاهد تقدمك",dailyLabel:"خطوات صغيرة، نتائج كبيرة",dailyIntro:"اختر ما يناسب يومك، ويمكنك تعديل أهدافك لاحقًا.",focusIntro:"جلسة واحدة واعية أفضل من ساعة مليئة بالمشتتات.",focusTaskLabel:"ما المهمة التي ستركز عليها؟",focusTaskPlaceholder:"مثال: مراجعة درس الرياضيات",focusPrivacy:"المؤقت يعمل داخل هذه الصفحة؛ لا يحظر التطبيقات الأخرى.",faithIntro:"مساحة هادئة لأهدافك الروحية، وفق ما تختاره لنفسك.",faithGoal:"هدف روحي اليوم",faithGoalText:"اختر هدفًا مناسبًا لوقتك وظروفك.",faithOption1:"قراءة ورد من القرآن",faithOption2:"الأذكار",faithOption3:"تأمل معنى أو درس",saveChoices:"حفظ اختياراتي",gentleReminder:"تذكير لطيف",gentleReminderText:"الاستمرارية لا تعني الكمال. اختر ما تستطيع، وعد عندما تكون مستعدًا.",faithNote:"التذكيرات اختيارية، ولا توجد مقارنة دينية بين المستخدمين.",gamesIntro:"تمرين قصير للعقل. العب للمتعة والتعلم.",memoryGame:"تحدي الذاكرة",memoryText:"احفظ الأرقام ثم اكتبها بالترتيب.",memoryPlaceholder:"اكتب الأرقام هنا",play:"ابدأ اللعبة",logicGame:"لغز منطقي",logicQuestion:"ما العدد التالي في السلسلة: 2، 4، 8، 16، ؟",weeklyIntro:"قسّم هدفك الكبير إلى خطوات يمكن تنفيذها.",monthlyIntro:"اختر مشروعًا صغيرًا واعمل عليه بالتدريج.",notesIntro:"مساحة خاصة لأفكارك وخططك اليومية.",noteTitleLabel:"عنوان الملاحظة",noteTitlePlaceholder:"عنوان مختصر",noteBodyLabel:"المحتوى",noteBodyPlaceholder:"اكتب أفكارك هنا...",saveNote:"حفظ الملاحظة",notesLocalHint:"في النسخة التجريبية تُحفظ الملاحظات على هذا الجهاز فقط.",achievementsIntro:"احتفل بالخطوات التي حققتها، مهما كانت صغيرة.",shopIntro:"استخدم العملات الافتراضية لتخصيص تجربتك.",yourBalance:"رصيدك الحالي",subscriptionIntro:"ابدأ مجانًا، واختر الأدوات الإضافية عندما تحتاج إليها.",paymentNote:"الخطط المعروضة تجريبية ولا تتم أي عملية دفع في هذه النسخة.",footerText:"خطوة صغيرة اليوم، فرق كبير غدًا.",account:"الحساب",authTitle:"مرحبًا بك في LevelUp",authSub:"سجّل الدخول لمزامنة تقدمك عبر أجهزتك.",login:"تسجيل الدخول",signup:"إنشاء حساب",email:"البريد الإلكتروني",password:"كلمة المرور",passwordHint:"8 أحرف على الأقل",continueGuest:"المتابعة كزائر",rankBeginner:"مبتدئ",rankCommitted:"ملتزم",rankAdvanced:"متقدم",rankLegend:"أسطوري",level:"المستوى",completed:"مكتمل",complete:"إنجاز التحدي",done:"تم الإنجاز",xp:"خبرة",loading:"جارٍ التحميل…",save:"حفظ",delete:"حذف",emptyNotes:"لا توجد ملاحظات محفوظة بعد.",noteSaved:"تم حفظ الملاحظة على هذا الجهاز.",needLogin:"سجّل الدخول لحفظ تقدمك في حسابك. هذه النسخة تحفظ التقدم التجريبي محليًا.",authNotReady:"أضف إعدادات Supabase في config.js أولًا لتفعيل الحسابات.",authSuccess:"تم إرسال رسالة التأكيد إلى بريدك إذا كان تأكيد البريد مفعّلًا.",loginSuccess:"تم تسجيل الدخول بنجاح.",logout:"تسجيل الخروج",authError:"تعذر إكمال العملية. تحقق من البيانات وحاول مجددًا.",correct:"إجابة صحيحة! أحسنت.",wrong:"ليست الإجابة الصحيحة، حاول مرة أخرى.",memoryShow:"احفظ هذه الأرقام:",memoryHide:"اكتب الأرقام التي ظهرت.",memoryWin:"أحسنت! تحدي الذاكرة مكتمل.",memoryWrong:"لم تتطابق الأرقام. جرّب مرة أخرى.",purchase:"استبدال",notEnough:"رصيد العملات غير كافٍ.",purchased:"تم شراء العنصر في العرض التجريبي.",owned:"تم امتلاكه",guest:"زائر LevelUp",free:"مجاني",dailyType:"يومي",weeklyType:"أسبوعي",monthlyType:"شهري",focusXP:"جلسة التركيز اكتملت! حصلت على 15 XP.",timerFinished:"انتهت جلسة التركيز. خذ استراحة قصيرة.",taskStudy:"راجع درسًا لمدة 20 دقيقة",taskRead:"اقرأ 10 صفحات",taskTidy:"رتّب مساحة عملك",taskPlan:"اكتب أهم 3 أولويات",taskFocus:"أكمل جلسة تركيز",taskWater:"خذ استراحة واشرب الماء",weeklyFocus:"أكمل 5 جلسات تركيز",weeklyRead:"اقرأ لمدة 60 دقيقة خلال الأسبوع",weeklyNotes:"اكتب مراجعة أسبوعية",monthlySkill:"تعلّم أساسيات مهارة جديدة",monthlyProject:"أنجز مشروعًا صغيرًا",monthlyHabit:"تابع عادة مفيدة خلال الشهر",achFirst:"البداية",achFirstDesc:"أكمل أول تحدٍ لك.",achFive:"خمس خطوات",achFiveDesc:"أكمل خمسة تحديات.",achFocus:"صانع التركيز",achFocusDesc:"أكمل جلسة تركيز.",achNotes:"كاتب الأفكار",achNotesDesc:"احفظ أول ملاحظة.",itemFrame:"إطار بنفسجي",itemTheme:"سمة النيون",itemBadge:"شارة النخبة",planGuest:"Guest",planStandard:"Standard",planPlus:"Plus",planPremium:"Premium",planElite:"Elite",planGuestDesc:"جرّب الأساسيات دون حساب.",planStandardDesc:"الأساسيات الكاملة مجانًا للمستخدم المسجل.",planPlusDesc:"تخصيص وإحصائيات إضافية.",planPremiumDesc:"أدوات وتقارير متقدمة.",planEliteDesc:"أقصى تخصيص ومزايا مستقبلية.",currentPlan:"باقتك الحالية",demoOnly:"ميزة تجريبية",notImplemented:"سيتم تفعيل هذه الميزة في المرحلة التالية.",networkError:"تعذر الاتصال بقاعدة البيانات؛ تظهر الآن بيانات تجريبية.",weekProgress:"التقدم الأسبوعي",monthProgress:"التقدم الشهري",localDemo:"وضع تجريبي",loggedIn:"حساب مسجل",saveFaithSuccess:"تم حفظ اختياراتك على هذا الجهاز."
    },
    en: {
      tagline:"Your better self starts today",menu:"MAIN MENU",dashboard:"Dashboard",daily:"Daily challenges",focus:"Focus room",faith:"Faith space",games:"Brain games",weekly:"Weekly challenges",monthly:"Monthly challenges",notes:"My notes",progress:"PROGRESS & REWARDS",achievements:"Achievements",shop:"Shop",subscription:"Membership",upgradeTitle:"Level up your experience",upgradeText:"Discover extra tools to organize your goals.",explorePlans:"Explore plans",workspace:"Workspace",signIn:"Sign in",welcomeEyebrow:"YOUR PERSONAL GROWTH SPACE",hello:"Welcome back,",welcomeSub:"Every small step today makes a difference tomorrow.",viewChallenges:"View challenges",dailyMission:"TODAY'S MISSION",heroTitle:"Move forward, one step at a time.",heroSub:"Choose a realistic task, complete it, and celebrate your progress.",startNow:"Start now",todayDone:"Today's progress",overview:"Overview",overviewSub:"Your progress at a glance",experience:"Experience points",keepGoing:"Keep moving forward",streak:"Day streak",days:"days",streakHint:"One small step every day",rank:"Current rank",coins:"Shop coins",coinsUnit:"coins",visitShop:"Visit shop →",todayTasks:"Today's challenges",taskSub:"Complete tasks to earn XP",seeAll:"See all →",focusWidget:"Focus session",focusWidgetSub:"Give your goal some time",focusMinutes:"focus minutes",startTimer:"Start focus",pauseTimer:"Pause",resumeTimer:"Resume",reset:"Reset",timerNote:"Close distractions and choose one task.",quickAccess:"Quick access",quickSub:"Choose the space you need now",faithQuick:"Your reflection and spiritual goals",gamesQuick:"Train your mind daily",notesQuick:"Capture your thoughts and plans",achievementsQuick:"See your progress",dailyLabel:"Small steps, big results",dailyIntro:"Choose what fits your day. You can adjust goals later.",focusIntro:"One mindful session beats an hour full of distractions.",focusTaskLabel:"What will you focus on?",focusTaskPlaceholder:"e.g. Review a math lesson",focusPrivacy:"The timer runs on this page; it does not block other apps.",faithIntro:"A calm space for the spiritual goals you choose.",faithGoal:"Today's spiritual goal",faithGoalText:"Choose a goal that fits your time and circumstances.",faithOption1:"Read a Quran portion",faithOption2:"Daily remembrance",faithOption3:"Reflect on a meaning or lesson",saveChoices:"Save choices",gentleReminder:"A gentle reminder",gentleReminderText:"Consistency doesn't mean perfection. Do what you can, and return when ready.",faithNote:"Reminders are optional; users are not ranked by religious practice.",gamesIntro:"A short workout for your mind. Play to learn and have fun.",memoryGame:"Memory challenge",memoryText:"Remember the digits, then type them in order.",memoryPlaceholder:"Type the digits here",play:"Start game",logicGame:"Logic puzzle",logicQuestion:"What comes next: 2, 4, 8, 16, ?",weeklyIntro:"Break a big goal into doable steps.",monthlyIntro:"Choose a small project and work on it gradually.",notesIntro:"A private space for your thoughts and daily plans.",noteTitleLabel:"Note title",noteTitlePlaceholder:"A short title",noteBodyLabel:"Content",noteBodyPlaceholder:"Write your thoughts here...",saveNote:"Save note",notesLocalHint:"In this demo, notes are saved on this device only.",achievementsIntro:"Celebrate the steps you've taken, however small.",shopIntro:"Use virtual coins to customize your experience.",yourBalance:"Your balance",subscriptionIntro:"Start free and add tools when you need them.",paymentNote:"Plans are illustrative; no payment is processed in this version.",footerText:"One small step today, a big difference tomorrow.",account:"Account",authTitle:"Welcome to LevelUp",authSub:"Sign in to sync your progress across devices.",login:"Sign in",signup:"Create account",email:"Email address",password:"Password",passwordHint:"At least 8 characters",continueGuest:"Continue as guest",rankBeginner:"Beginner",rankCommitted:"Committed",rankAdvanced:"Advanced",rankLegend:"Legendary",level:"Level",completed:"Completed",complete:"Complete challenge",done:"Completed",xp:"XP",loading:"Loading…",save:"Save",delete:"Delete",emptyNotes:"No notes saved yet.",noteSaved:"Note saved on this device.",needLogin:"Sign in to save progress to your account. This version stores demo progress locally.",authNotReady:"Add your Supabase settings in config.js to enable accounts.",authSuccess:"If email confirmation is enabled, check your inbox for a confirmation link.",loginSuccess:"Signed in successfully.",logout:"Sign out",authError:"Could not complete the request. Check your details and try again.",correct:"Correct! Well done.",wrong:"Not quite. Try again.",memoryShow:"Remember these digits:",memoryHide:"Type the digits you saw.",memoryWin:"Great job! Memory challenge complete.",memoryWrong:"The digits didn't match. Try again.",purchase:"Redeem",notEnough:"Not enough coins.",purchased:"Item purchased in demo mode.",owned:"Owned",guest:"LevelUp Guest",free:"Free",dailyType:"Daily",weeklyType:"Weekly",monthlyType:"Monthly",focusXP:"Focus session complete! You earned 15 XP.",timerFinished:"Focus session ended. Take a short break.",taskStudy:"Review a lesson for 20 minutes",taskRead:"Read 10 pages",taskTidy:"Tidy your workspace",taskPlan:"Write your top 3 priorities",taskFocus:"Complete a focus session",taskWater:"Take a break and drink water",weeklyFocus:"Complete 5 focus sessions",weeklyRead:"Read for 60 minutes this week",weeklyNotes:"Write a weekly review",monthlySkill:"Learn the basics of a new skill",monthlyProject:"Finish a small project",monthlyHabit:"Track a helpful habit this month",achFirst:"First step",achFirstDesc:"Complete your first challenge.",achFive:"Five steps",achFiveDesc:"Complete five challenges.",achFocus:"Focus builder",achFocusDesc:"Complete a focus session.",achNotes:"Idea keeper",achNotesDesc:"Save your first note.",itemFrame:"Purple frame",itemTheme:"Neon theme",itemBadge:"Elite badge",planGuest:"Guest",planStandard:"Standard",planPlus:"Plus",planPremium:"Premium",planElite:"Elite",planGuestDesc:"Try the basics without an account.",planStandardDesc:"Full essentials free for registered users.",planPlusDesc:"More customization and stats.",planPremiumDesc:"Advanced tools and reports.",planEliteDesc:"Maximum customization and future perks.",currentPlan:"Current plan",demoOnly:"Demo feature",notImplemented:"This feature will be enabled in a later phase.",networkError:"Database connection unavailable; demo data is shown.",weekProgress:"Weekly progress",monthProgress:"Monthly progress",localDemo:"Demo mode",loggedIn:"Registered account",saveFaithSuccess:"Your choices were saved on this device."
    }
  };
  const state = {
    lang: localStorage.getItem("levelup_lang") || "ar",
    view: "dashboard", authMode: "login", user: null, timerSeconds: 25*60,
    timerRunning: false, timerInterval: null, memoryDigits: "", memoryTimeout: null,
    data: loadLocal(), challenges: null, usingDemo: true
  };
  function loadLocal() {
    try { return JSON.parse(localStorage.getItem("levelup_demo") || "{}"); } catch { return {}; }
  }
  function saveLocal() { localStorage.setItem("levelup_demo", JSON.stringify(state.data)); }
  function t(key) { return (translations[state.lang] && translations[state.lang][key]) || translations.ar[key] || key; }
  function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function notify(message) {
    const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
    clearTimeout(notify.timeout); notify.timeout = setTimeout(() => toast.classList.remove("show"), 3200);
  }
  const dailySeeds = [
    {id:"study",titleKey:"taskStudy",xp:20,coins:10,icon:"◈",color:"purple",kind:"daily"},
    {id:"read",titleKey:"taskRead",xp:15,coins:8,icon:"▤",color:"blue",kind:"daily"},
    {id:"tidy",titleKey:"taskTidy",xp:10,coins:5,icon:"✧",color:"orange",kind:"daily"},
    {id:"plan",titleKey:"taskPlan",xp:10,coins:5,icon:"☷",color:"green",kind:"daily"},
    {id:"focus",titleKey:"taskFocus",xp:15,coins:8,icon:"◷",color:"purple",kind:"daily"},
    {id:"water",titleKey:"taskWater",xp:5,coins:2,icon:"◇",color:"blue",kind:"daily"}
  ];
  const weeklySeeds = [
    {id:"weekly-focus",titleKey:"weeklyFocus",xp:100,coins:50,icon:"◷",color:"purple",kind:"weekly"},
    {id:"weekly-read",titleKey:"weeklyRead",xp:80,coins:40,icon:"▤",color:"blue",kind:"weekly"},
    {id:"weekly-notes",titleKey:"weeklyNotes",xp:60,coins:30,icon:"✎",color:"orange",kind:"weekly"}
  ];
  const monthlySeeds = [
    {id:"monthly-skill",titleKey:"monthlySkill",xp:300,coins:150,icon:"✦",color:"purple",kind:"monthly"},
    {id:"monthly-project",titleKey:"monthlyProject",xp:350,coins:175,icon:"◇",color:"blue",kind:"monthly"},
    {id:"monthly-habit",titleKey:"monthlyHabit",xp:250,coins:125,icon:"♨",color:"green",kind:"monthly"}
  ];
  function todayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
  function defaults() {
    state.data.progress ||= {};
    state.data.xp ||= 0; state.data.coins ||= 0; state.data.streak ||= 0;
    state.data.lastActive ||= ""; state.data.notes ||= []; state.data.owned ||= [];
    state.data.faith ||= {}; state.data.achievements ||= [];
    state.data.completedDates ||= [];
  }
  function completed(id) { return !!(state.data.progress[todayKey()] || {})[id]; }
  function allSeeds() { return [...dailySeeds,...weeklySeeds,...monthlySeeds]; }
  function getXP() { return Number(state.data.xp || 0); }
  function getLevel() { return Math.floor(getXP()/100)+1; }
  function getRankKey() { const l=getLevel(); return l>=20?"rankLegend":l>=10?"rankAdvanced":l>=5?"rankCommitted":"rankBeginner"; }
  function updateStreak() {
    const today = todayKey(), last = state.data.lastActive;
    if (last === today) return;
    if (!last) state.data.streak = 1;
    else {
      const a = new Date(last+"T12:00:00"), b = new Date(today+"T12:00:00");
      const days = Math.round((b-a)/86400000);
      state.data.streak = days === 1 ? Number(state.data.streak||0)+1 : 1;
    }
    state.data.lastActive = today;
  }
  function grantCompletion(challenge) {
    defaults();
    state.data.progress[todayKey()] ||= {};
    if (state.data.progress[todayKey()][challenge.id]) return;
    state.data.progress[todayKey()][challenge.id] = true;
    state.data.xp = getXP() + challenge.xp;
    state.data.coins = Number(state.data.coins||0) + challenge.coins;
    updateStreak();
    const count = Object.values(state.data.progress).reduce((sum,day)=>sum+Object.values(day).filter(Boolean).length,0);
    if (count>=1 && !state.data.achievements.includes("first")) state.data.achievements.push("first");
    if (count>=5 && !state.data.achievements.includes("five")) state.data.achievements.push("five");
    saveLocal(); renderAll();
    notify(`${t("done")} +${challenge.xp} XP`);
    if (supabase && state.user) notify(t("needLogin"));
  }
  function challengeCard(c) {
    const done = c.kind === "daily" ? completed(c.id) : !!state.data.progress[c.id];
    return `<article class="challenge-card ${done?"is-done":""}">
      <div class="challenge-icon ${c.color}">${c.icon}</div>
      <div class="challenge-copy"><span class="challenge-type">${t(c.kind==="daily"?"dailyType":c.kind==="weekly"?"weeklyType":"monthlyType")}</span><h3>${escapeHTML(t(c.titleKey))}</h3><div class="challenge-reward"><span>✦ ${c.xp} XP</span><span>◇ ${c.coins}</span></div></div>
      <button class="challenge-action ${done?"done":""}" data-complete="${escapeHTML(c.id)}" ${done?"disabled":""}>${done?"✓":t("complete")}</button>
    </article>`;
  }
  function renderChallengeLists() {
    const daily = dailySeeds;
    $("#dashboardChallenges").innerHTML = daily.slice(0,4).map(challengeCard).join("");
    $("#allChallenges").innerHTML = daily.map(challengeCard).join("");
    $("#weeklyChallenges").innerHTML = weeklySeeds.map(challengeCard).join("");
    $("#monthlyChallenges").innerHTML = monthlySeeds.map(challengeCard).join("");
    $$("[data-complete]").forEach(btn=>btn.addEventListener("click",()=>{
      const c=allSeeds().find(x=>x.id===btn.dataset.complete);
      if(c) {
        if(c.kind==="daily") grantCompletion(c);
        else {
          if(state.data.progress[c.id]) return;
          state.data.progress[c.id]=true;
          state.data.xp=getXP()+c.xp; state.data.coins=Number(state.data.coins||0)+c.coins;
          updateStreak(); saveLocal(); renderAll(); notify(`${t("done")} +${c.xp} XP`);
        }
      }
    }));
  }
  function renderStats() {
    defaults();
    $("#xpValue").textContent=getXP().toLocaleString(state.lang);
    $("#streakValue").textContent=Number(state.data.streak||0).toLocaleString(state.lang);
    $("#rankValue").textContent=t(getRankKey());
    $("#levelText").textContent=`${t("level")} ${getLevel()}`;
    $("#coinValue").textContent=Number(state.data.coins||0).toLocaleString(state.lang);
    $("#shopCoinValue").textContent=Number(state.data.coins||0).toLocaleString(state.lang);
    const done=dailySeeds.filter(c=>completed(c.id)).length, percent=Math.round(done/dailySeeds.length*100);
    $("#heroPercent").textContent=percent+"%"; $("#heroProgressText").textContent=`${done} / ${dailySeeds.length}`;
    $("#progressRing").style.setProperty("--progress",percent*3.6+"deg");
    const userName=state.user?.email?.split("@")[0] || t("guest");
    $("#profileName").textContent=userName; $("#welcomeName").textContent=userName;
    $("#avatarInitial").textContent=(userName[0]||"L").toUpperCase();
    $("#profilePlan").textContent=state.user ? "Standard" : "Guest · "+t("free");
    $("#signInButton").textContent=state.user?t("logout"):t("signIn");
  }
  function renderNotes() {
    const list=$("#notesList"), notes=state.data.notes||[];
    if(!notes.length){list.innerHTML=`<p class="empty-state">${t("emptyNotes")}</p>`;return;}
    list.innerHTML=notes.slice().reverse().map(n=>`<article class="note-item"><div><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.body).replace(/\n/g,"<br>")}</p><small>${escapeHTML(n.date||"")}</small></div><button class="icon-button note-delete" data-delete-note="${escapeHTML(n.id)}" aria-label="${t("delete")}">×</button></article>`).join("");
    $$("[data-delete-note]").forEach(b=>b.addEventListener("click",()=>{state.data.notes=state.data.notes.filter(n=>n.id!==b.dataset.deleteNote);saveLocal();renderNotes();}));
  }
  const achievements = [
    {id:"first",title:"achFirst",desc:"achFirstDesc",icon:"✦"},
    {id:"five",title:"achFive",desc:"achFiveDesc",icon:"♜"},
    {id:"focus",title:"achFocus",desc:"achFocusDesc",icon:"◷"},
    {id:"notes",title:"achNotes",desc:"achNotesDesc",icon:"✎"}
  ];
  function renderAchievements() {
    $("#achievementGrid").innerHTML=achievements.map(a=>{const got=(state.data.achievements||[]).includes(a.id);return `<article class="achievement-card ${got?"unlocked":"locked"}"><div class="achievement-icon">${a.icon}</div><h3>${t(a.title)}</h3><p>${t(a.desc)}</p><span>${got?"✓ "+t("completed"):"🔒"}</span></article>`}).join("");
  }
  const items = [
    {id:"frame",title:"itemFrame",price:100,icon:"▣",color:"purple"},
    {id:"theme",title:"itemTheme",price:250,icon:"✧",color:"blue"},
    {id:"badge",title:"itemBadge",price:500,icon:"♜",color:"gold"}
  ];
  function renderShop() {
    $("#shopGrid").innerHTML=items.map(i=>{const owned=(state.data.owned||[]).includes(i.id);return `<article class="shop-card"><div class="shop-art ${i.color}">${i.icon}</div><h3>${t(i.title)}</h3><p class="shop-price">◇ ${i.price} ${t("coinsUnit")}</p><button class="btn ${owned?"btn-outline":"btn-primary"} shop-buy" data-buy="${i.id}" ${owned?"disabled":""}>${owned?t("owned"):t("purchase")}</button></article>`}).join("");
    $$("[data-buy]").forEach(b=>b.addEventListener("click",()=>{const item=items.find(i=>i.id===b.dataset.buy);if(!item)return;if(state.data.owned.includes(item.id))return;if(Number(state.data.coins||0)<item.price){notify(t("notEnough"));return;}state.data.coins-=item.price;state.data.owned.push(item.id);saveLocal();renderAll();notify(t("purchased"));}));
  }
  function renderPlans() {
    const plans=[["Guest","0","planGuestDesc"],["Standard","0","planStandardDesc"],["Plus","—","planPlusDesc"],["Premium","—","planPremiumDesc"],["Elite","—","planEliteDesc"]];
    $("#plansGrid").innerHTML=plans.map((p,i)=>`<article class="plan-card ${i===2?"featured":""}"><span class="plan-label">${i===2?"POPULAR":i===4?"ELITE":"LEVELUP"}</span><h2>${t("plan"+p[0])}</h2><p>${t(p[2])}</p><div class="plan-price">${p[1]==="—"?"Soon":p[1]==="0"?"Free":p[1]}<small>${p[1]==="—"?"":t("free")}</small></div><ul><li>✓ ${i===0?"Try core features":"Progress tracking"}</li><li>✓ ${i<2?"Daily challenges":"More customization"}</li><li>✓ ${i<2?"Focus timer":"Advanced tools (planned)"}</li></ul><button class="btn ${i===2?"btn-primary":"btn-outline"} plan-action" data-plan="${p[0]}">${i<2?t("currentPlan"):t("demoOnly")}</button></article>`).join("");
    $$(".plan-action").forEach(b=>b.addEventListener("click",()=>notify(t("notImplemented"))));
  }
  function renderAll(){renderStats();renderChallengeLists();renderNotes();renderAchievements();renderShop();renderPlans();}
  function setView(view) {
    state.view=view;
    $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
    $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
    const nav=$(`.nav-item[data-view="${view}"] span:last-child`);
    $("#pageTitle").textContent=nav?.textContent||t("dashboard");
    $("#sidebar").classList.remove("open");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function applyLanguage() {
    document.documentElement.lang=state.lang; document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";
    $("#languageButton").textContent=state.lang==="ar"?"EN":"ع";
    $$("[data-i18n]").forEach(el=>{const val=t(el.dataset.i18n);if(val)el.textContent=val;});
    $$("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
    $("#todayLabel").textContent=new Intl.DateTimeFormat(state.lang==="ar"?"ar-EG":"en-US",{weekday:"short",month:"short",day:"numeric"}).format(new Date());
    renderAll(); setView(state.view);
  }
  function setAuthMode(mode) {
    state.authMode=mode;
    $$(".auth-tab").forEach(b=>b.classList.toggle("active",b.dataset.authMode===mode));
    $("#authSubmit").textContent=t(mode==="login"?"login":"signup");
    $("#authPassword").autocomplete=mode==="login"?"current-password":"new-password";
    $("#authMessage").textContent="";
  }
  async function refreshUser() {
    if(!supabase)return;
    const {data:{session}}=await supabase.auth.getSession();
    state.user=session?.user||null; renderStats();
    supabase.auth.onAuthStateChange((_event,session)=>{state.user=session?.user||null;renderStats();});
  }
  async function submitAuth(e) {
    e.preventDefault();
    if(!supabase){$("#authMessage").textContent=t("authNotReady");return;}
    const email=$("#authEmail").value.trim(),password=$("#authPassword").value;
    $("#authSubmit").disabled=true;$("#authMessage").textContent=t("loading");
    try {
      if(state.authMode==="signup"){
        const {data,error}=await supabase.auth.signUp({email,password});
        if(error)throw error;
        $("#authMessage").textContent=data.session?t("loginSuccess"):t("authSuccess");
        if(data.session){state.user=data.user;$("#authModal").hidden=true;renderStats();}
      } else {
        const {data,error}=await supabase.auth.signInWithPassword({email,password});
        if(error)throw error;
        state.user=data.user;$("#authModal").hidden=true;renderStats();notify(t("loginSuccess"));
      }
    } catch(err) {$("#authMessage").textContent=err.message||t("authError");}
    finally {$("#authSubmit").disabled=false;}
  }
  function openAuth(){if(state.user){if(supabase)supabase.auth.signOut();state.user=null;renderStats();notify(t("logout"));}else{$("#authModal").hidden=false;$("#authEmail").focus();}}
  function renderTimer(){const m=String(Math.floor(state.timerSeconds/60)).padStart(2,"0"),s=String(state.timerSeconds%60).padStart(2,"0");$("#timerDisplay").textContent=`${m}:${s}`;$("#timerDisplayLarge").textContent=`${m}:${s}`;$("#timerStart").textContent=state.timerRunning?t("pauseTimer"):t("startTimer");$("#timerStartLarge").textContent=state.timerRunning?t("pauseTimer"):t("startTimer");}
  function toggleTimer(){if(state.timerRunning){clearInterval(state.timerInterval);state.timerRunning=false;renderTimer();return;}state.timerRunning=true;renderTimer();state.timerInterval=setInterval(()=>{state.timerSeconds--;if(state.timerSeconds<=0){clearInterval(state.timerInterval);state.timerRunning=false;state.timerSeconds=25*60;state.data.xp=Number(state.data.xp||0)+15;state.data.coins=Number(state.data.coins||0)+8;state.data.achievements ||= [];if(!state.data.achievements.includes("focus"))state.data.achievements.push("focus");updateStreak();saveLocal();renderAll();notify(t("timerFinished"));}renderTimer();},1000);}
  function resetTimer(){clearInterval(state.timerInterval);state.timerRunning=false;state.timerSeconds=25*60;renderTimer();}
  function saveNote(){const title=$("#noteTitle").value.trim(),body=$("#noteBody").value.trim();if(!title&&!body){notify(t("noteBodyPlaceholder"));return;}state.data.notes ||= [];state.data.notes.push({id:Date.now().toString(36),title:title||t("notes"),body,date:new Date().toLocaleDateString(state.lang==="ar"?"ar-EG":"en-US")});state.data.achievements ||= [];if(!state.data.achievements.includes("notes"))state.data.achievements.push("notes");saveLocal();$("#noteTitle").value="";$("#noteBody").value="";renderNotes();renderAchievements();notify(t("noteSaved"));}
  function startMemory(){const digits=String(Math.floor(100+Math.random()*900));state.memoryDigits=digits;$("#memoryDigits").textContent=digits.split("").join(" ");$("#memoryFeedback").textContent=t("memoryShow");$("#memoryAnswer").value="";$("#memoryAnswer").disabled=true;clearTimeout(state.memoryTimeout);state.memoryTimeout=setTimeout(()=>{$("#memoryDigits").textContent="• • •";$("#memoryFeedback").textContent=t("memoryHide");$("#memoryAnswer").disabled=false;$("#memoryAnswer").focus();},1800);}
  function checkMemory(){if(!state.memoryDigits)return;const correct=$("#memoryAnswer").value.trim()===state.memoryDigits;if(correct){$("#memoryFeedback").textContent=t("memoryWin");state.data.xp=Number(state.data.xp||0)+5;state.data.coins=Number(state.data.coins||0)+2;saveLocal();renderStats();}else $("#memoryFeedback").textContent=t("memoryWrong");state.memoryDigits="";}
  function init() {
    defaults();applyLanguage();renderTimer();
    document.addEventListener("click",e=>{const viewBtn=e.target.closest("[data-view]");if(viewBtn)setView(viewBtn.dataset.view);});
    $("#languageButton").addEventListener("click",()=>{state.lang=state.lang==="ar"?"en":"ar";localStorage.setItem("levelup_lang",state.lang);applyLanguage();});
    $("#themeButton").addEventListener("click",()=>document.body.classList.toggle("light-mode"));
    $("#menuButton").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
    $("#signInButton").addEventListener("click",openAuth);$("#profileButton").addEventListener("click",()=>{if(state.user)openAuth();else $("#authModal").hidden=false;});$("#footerAuth").addEventListener("click",()=>$("#authModal").hidden=false);
    $("#closeAuth").addEventListener("click",()=>$("#authModal").hidden=true);$("#continueGuest").addEventListener("click",()=>$("#authModal").hidden=true);
    $("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")$("#authModal").hidden=true;});
    $$(".auth-tab").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authMode)));
    $("#authForm").addEventListener("submit",submitAuth);
    $("#timerStart").addEventListener("click",toggleTimer);$("#timerStartLarge").addEventListener("click",toggleTimer);$("#timerReset").addEventListener("click",resetTimer);$("#timerResetLarge").addEventListener("click",resetTimer);
    $("#saveNote").addEventListener("click",saveNote);
    $("#memoryStart").addEventListener("click",startMemory);$("#memoryAnswer").addEventListener("keydown",e=>{if(e.key==="Enter")checkMemory();});
    $$(".answer-option").forEach(b=>b.addEventListener("click",()=>{$("#logicFeedback").textContent=b.dataset.answer==="32"?t("correct"):t("wrong");if(b.dataset.answer==="32"&&!state.data.achievements.includes("logic")){state.data.achievements.push("logic");state.data.xp+=5;saveLocal();renderStats();}}));
    $("#saveFaith").addEventListener("click",()=>{state.data.faith={};$$(".faith-check").forEach(c=>state.data.faith[c.dataset.id]=c.checked);saveLocal();notify(t("saveFaithSuccess"));});
    if(supabase)refreshUser();
  }
  init();
})();