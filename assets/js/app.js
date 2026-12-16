(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var qa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var BD = '၀၁၂၃၄၅၆၇၈၉';
  /* =====================================================================
     AUTH CONFIG FOR GITHUB + VERCEL DEPLOYMENT
     1. Google: Paste your OAuth 2.0 Web Client ID below
     2. Telegram: Create a bot via @BotFather, run /setdomain with your
        Vercel URL, and paste the bot username (without @) below
     ===================================================================== */
  var APP_CONFIG = {
    GOOGLE_CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
    TELEGRAM_BOT_USERNAME: 'geek_fitness_login_bot'
  };
  var AUTH_KEY = 'gfc-auth-v1';
  var KEY = 'gfc-v5';
  var LB = 2.20462;

  /* ---------- Crisp SVG Icon Library ---------- */
  function svg(paths, cls) {
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var IC = {
    formula: '<path d="M9 3h6M10 3v5l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3.5L14 8V3"/><path d="M7.5 15h9"/>',
    bowl: '<path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M12 12V4M8 7c0-1 1-2 1-3M16 7c0-1 1-2 1-3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    desk: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="M13 8l-2 5 4 3 1 5M11 13l-3 4-2 4M10 9l-3 2-1 3"/>',
    pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    dumbbell: '<path d="M6.5 6.5l11 11M21 21l-1-1M3 3l1 1M18 22l4-4M2 6l4-4M3 10l7-7M14 21l7-7"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    ruler: '<path d="M12 3v18M8 6l4-3 4 3M8 18l4 3 4-3"/>',
    scale: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 11a4 4 0 0 1 8 0M12 11l2-2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    pie: '<path d="M21.2 15.9A10 10 0 1 1 8.1 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10Z"/>',
    heartPulse: '<path d="M19 14c1.5-1.4 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.1 3 5.5l7 7Z"/><path d="M3.2 12h4l2-3 3 6 2-3h5.8"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    flame: '<path d="M12 2c.5 4.5 5 6.5 5 11.5a5 5 0 0 1-10 0c0-2.5 1.2-4.5 2.5-6 .5 1.5 1.5 2 2.5 2 0-3-1-5.5 0-7.5Z"/>',
    droplet: '<path d="M12 2.7l5.7 6.3a8 8 0 1 1-11.4 0L12 2.7Z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.8-5.4 5.1-6"/>',
    wheat: '<path d="M2 22 16 8M3.5 12.5c2 2 4.5 2 6.5 0s2-4.5 0-6.5M8.5 7.5c2 2 4.5 2 6.5 0s2-4.5 0-6.5M14.5 13.5c2-2 4.5-2 6.5 0M10.5 17.5c2-2 4.5-2 6.5 0"/>',
    egg: '<path d="M12 22c4.4 0 7-3.6 7-8.2C19 8.5 15.6 2 12 2S5 8.5 5 13.8C5 18.4 7.6 22 12 22Z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    sunrise: '<path d="M12 2v8M4.9 10.9l1.4 1.4M2 18h2M20 18h2M19.1 10.9l-1.4 1.4M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    fish: '<path d="M6.5 12c.9-3.5 4.8-6 9-6 3.5 0 5.5 2 6.5 6-1 4-3 6-6.5 6-4.2 0-8.1-2.5-9-6Z"/><path d="M6.5 12 2 8.5v7L6.5 12ZM16 11h.01"/>',
    drumstick: '<path d="M15.4 15.6a5.5 5.5 0 1 0-7.7-7.7c-1.5 1.5-2.2 4.3-.4 6.1l2.1 2.1c1.8 1.8 4.6 1.1 6-.5Z"/><path d="m7.3 16.7-3.6 3.6a1.5 1.5 0 0 1-2.1-2.1l3.6-3.6"/>',
    apple: '<path d="M12 20.9c1.5 0 2.1-.6 3.3-.6 1.6 0 2.7 1 3.7-1.3 1-2.3 1.5-6.7-1-9.3-1.4-1.5-3.4-1.2-4.6-.7-.9.4-1.9.4-2.8 0-1.2-.5-3.2-.8-4.6.7-2.5 2.6-2 7-1 9.3 1 2.3 2.1 1.3 3.7 1.3 1.2 0 1.8.6 3.3.6Z"/><path d="M12 7c0-2.5 1.5-4 4-4"/>',
    milk: '<path d="M8 2h8M9 2v2.8L6.5 8.2A2 2 0 0 0 6 9.5V20a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9.5a2 2 0 0 0-.5-1.3L15 4.8V2"/><path d="M6 13h12"/>',
    noodles: '<path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M7 12V5M11 12V4M15 12V6M4 5l14-2"/>',
    sparkle: '<path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3Z"/>'
  };

  var ACT_ICS = [IC.desk, IC.walk, IC.pulse, IC.dumbbell, IC.zap];
  var FOOD_ICS = {
    rice: IC.bowl,
    chicken: IC.drumstick,
    chick_curry: IC.drumstick,
    fish: IC.fish,
    fish_curry: IC.fish,
    egg: IC.egg,
    beans: IC.leaf,
    peanuts: IC.wheat,
    milk: IC.milk,
    yogurt: IC.milk,
    banana: IC.apple,
    apple: IC.apple,
    avocado: IC.leaf,
    mohinga: IC.noodles,
    shan: IC.noodles,
    ohnno: IC.noodles,
    tea: IC.coffee,
    oil: IC.droplet
  };

  var S = {
    sex: 'm',
    age: 25,
    hcm: 170,
    wkg: 60,
    hUnit: 'ft',
    wUnit: 'lb',
    act: 1.375,
    goal: 'keep',
    pace: 'slow',
    digits: 'latin',
    theme: '',
    lang: 'my',
    wmode: 'gym',
    meal: {}
  };
  var step = 0;
  var deferredPrompt = null;

  /* ---------- PWA Setup (Manifest + Service Worker) ---------- */
  (function initPWA() {
    try {
      var iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">' +
        '<rect width="512" height="512" rx="128" fill="#FFB020"/>' +
        '<g fill="#1C1300">' +
        '<rect x="94" y="202" width="48" height="108" rx="16"/>' +
        '<rect x="156" y="162" width="54" height="188" rx="18"/>' +
        '<rect x="210" y="232" width="92" height="48" rx="12"/>' +
        '<rect x="302" y="162" width="54" height="188" rx="18"/>' +
        '<rect x="370" y="202" width="48" height="108" rx="16"/>' +
        '</g></svg>';
      var iconUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvg);
      var appleIcon = $('apple-icon');
      if (appleIcon) appleIcon.href = iconUri;

      var manifest = {
        name: 'Geek Fitness Center',
        short_name: 'GeekFit',
        description: 'Calorie, Macro, BMI & Myanmar Nutrition Calculator',
        start_url: location.href,
        display: 'standalone',
        background_color: '#090B10',
        theme_color: '#090B10',
        icons: [
          { src: iconUri, sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
          { src: iconUri, sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      };
      var mBlob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
      var mLink = $('manifest-link');
      if (mLink) mLink.href = URL.createObjectURL(mBlob);

      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        var swCode =
          "const C='gfc-cache-v1';" +
          "self.addEventListener('install',e=>{self.skipWaiting();});" +
          "self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});" +
          "self.addEventListener('fetch',e=>{" +
          "  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;" +
          "  e.respondWith(caches.open(C).then(c=>fetch(e.request).then(r=>{if(r&&r.status===200)c.put(e.request,r.clone());return r;}).catch(()=>c.match(e.request))));" +
          "});";
        var swBlob = new Blob([swCode], { type: 'application/javascript' });
        navigator.serviceWorker.register(URL.createObjectURL(swBlob)).catch(function () {});
      }
    } catch (e) {}
  })();

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    updatePwaBtn();
    updateAuthUI();
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    updatePwaBtn();
  });

  function updatePwaBtn() {
    var lbl = $('pwa-lbl');
    if (!lbl) return;
    if (deferredPrompt) {
      setText(lbl, S.lang === 'en' ? 'Install' : 'App သွင်းမယ်');
    } else {
      setText(lbl, 'App');
    }
  }

  var I18N = {
    my: {
      h1: 'ခန္ဓာကိုယ်ပြောင်းလဲမှုကို <em>ခန့်မှန်းမနေဘဲ</em> တွက်ချက်လိုက်ပါ',
      lead: 'မေးခွန်း 3 ဆင့်ဖြေရုံနဲ့ တစ်ရက်စာ ကယ်လိုရီ၊ အာဟာရဓာတ်၊ ရေနဲ့ စားသောက်ပုံ လမ်းညွှန်ကို ရပါမယ်။',
      pts: [
        [IC.formula, 'သိပ္ပံနည်းကျ ဖော်မြူလာ (Mifflin-St Jeor) နဲ့ တွက်ပါတယ်'],
        [IC.bowl, 'ထမင်း၊ ငါး၊ မုန့်ဟင်းခါး စတဲ့ မြန်မာအစားအစာနဲ့ ကိုက်ညီပါတယ်'],
        [IC.shield, 'အခမဲ့၊ အကောင့်မလိုပါဘူး (Offline သုံးနိုင်ပါတယ်)']
      ],
      est: 'ခန့်မှန်း',
      titles: [
        ['သင့်အကြောင်း', 'ကျား/မ နဲ့ အသက်ကို ရွေးပါ'],
        ['ခန္ဓာကိုယ်', 'အရပ်နဲ့ အလေးချိန်ကို ချိန်ညှိပါ'],
        ['လှုပ်ရှားမှုနဲ့ ရည်ရွယ်ချက်', 'နောက်ဆုံးတစ်ဆင့်ပါ']
      ],
      sexl: 'ကျား / မ', sexM: 'ကျား', sexF: 'မ',
      ageLbl: 'အသက်', ageUnit: 'နှစ်',
      hLbl: 'အရပ်', huFt: 'ပေ / လက်မ',
      wLbl: 'ကိုယ်အလေးချိန်', wuLb: 'ပေါင်',
      actLbl: 'နေ့စဉ် လှုပ်ရှားမှု',
      acts: [
        [1.2, 'ထိုင်ပြီး အလုပ်လုပ်တာ များတယ်', 'စာသင်၊ ရုံးအလုပ်၊ အားကစား မလုပ်ဘူး'],
        [1.375, 'အပေါ့စား လှုပ်ရှားတယ်', 'တစ်ပတ် 1–3 ရက် အားကစားတယ်'],
        [1.55, 'အလယ်အလတ် လှုပ်ရှားတယ်', 'တစ်ပတ် 3–5 ရက် အားကစားတယ်'],
        [1.725, 'ပြင်းပြင်းထန်ထန် လေ့ကျင့်တယ်', 'တစ်ပတ် 6–7 ရက် ဂျင်မ်/လေ့ကျင့်ခန်း'],
        [1.9, 'အလွန်ပြင်းထန်တယ်', 'ကိုယ်လက်သုံးအလုပ် + နေ့စဉ် လေ့ကျင့်ခန်း']
      ],
      goall: 'ရည်ရွယ်ချက်',
      gKeepT: 'ထိန်းမယ်', gKeepS: 'အလေးချိန် မပြောင်းဘူး',
      gGainT: 'တိုးမယ်', gGainS: 'ကြွက်သား ဖြည့်မယ်',
      gLoseT: 'ချမယ်', gLoseS: 'အဆီ လျှော့မယ်',
      lockHint: 'BMI 18.5 အောက် သို့မဟုတ် အသက် 18 အောက်မှာ အလေးချိန်ချတာကို မရွေးနိုင်ပါဘူး။',
      pSlow: 'ဖြည်းဖြည်း (300 kcal)', pFast: 'မြန်မြန် (500 kcal)',
      back: 'နောက်သို့', next: 'ရှေ့ဆက်မယ်', seeRes: 'ရလဒ်ကြည့်မယ်', edit: 'ပြန်ပြင်မယ်',
      shareBtn: 'Share Card',
      shTitle: 'Summary Card မျှဝေရန်',
      shDl: 'ပုံသိမ်းမယ် (PNG)',
      shCopy: 'စာသားကူးမယ်',
      shNative: 'App မှတစ်ဆင့် Share မယ်',
      shCopied: 'Summary စာသားကို ကူးယူပြီးပါပြီ!',
      shSaved: 'Summary Card ပုံကို သိမ်းဆည်းပြီးပါပြီ!',
      footNote: 'ဒီစာမျက်နှာက ကျန်းမာရေး လမ်းညွှန်ချက်သာ ဖြစ်ပြီး ဆရာဝန်ရဲ့ ပြောကြားချက်ကို အစားမထိုးပါဘူး။',
      bmiLbl: ['ပုံမှန်ထက် ပိန်တယ်', 'ပုံမှန်', 'ပုံမှန်ထက် ဝတယ်', 'အဝလွန်'],
      tabs: ['အနှစ်ချုပ်', 'ခန္ဓာကိုယ် (WHO)', 'စားသောက်ပုံ', 'Meal Builder', 'လေ့ကျင့်ခန်း'],
      kcalDay: 'KCAL / ရက်',
      pName: 'Protein (ပရိုတိန်း)', pSub: 'အသား၊ ငါး၊ ဥ၊ ပဲ',
      cName: 'Carbs (ကာဘိုဟိုက်ဒရိတ်)', cSub: 'ထမင်း၊ မုန့်၊ အသီးအနှံ',
      fName: 'Fat (အဆီ)', fSub: 'ဆီ၊ မြေပဲ၊ ထောပတ်သီး',
      tdeeL: 'ထိန်းဖို့ (TDEE)', bmrL: 'အနားယူချိန် (BMR)', waterL: 'ရေ တစ်ရက်', liter: 'လီတာ', fiberL: 'အမျှင်ဓာတ်',
      keepRate: 'လက်ရှိ အလေးချိန်ကို မပြောင်းဘဲ ထိန်းထားဖို့ ပမာဏပါ။',
      healthyRng: 'သင့်အရပ်အတွက် ကျန်းမာတဲ့ အလေးချိန်',
      whoTitle: 'WHO BMI စံနှုန်း သတ်မှတ်ချက် (WHO Rules)',
      whoRows: [
        ['ပုံမှန်ထက် ပိန်ခြင်း (Underweight)', '< 18.5'],
        ['ကျန်းမာသော ပုံမှန် (Normal weight)', '18.5 – 24.9'],
        ['ပုံမှန်ထက် ဝခြင်း (Overweight)', '25.0 – 29.9'],
        ['အဝလွန်ခြင်း (Obesity)', '≥ 30.0']
      ],
      whoNote: 'ကမ္ဘာ့ကျန်းမာရေးအဖွဲ့ (WHO) စံနှုန်းအတိုင်း ဖြစ်ပါတယ်။ BMI က ကြွက်သားနဲ့ အဆီကို မခွဲခြားနိုင်ပါဘူး။',
      mealTitle: 'တစ်ရက်စာ စားသောက်ပုံ',
      mealHint: 'ကယ်လိုရီကို အစားအစာအချိန်တွေကြား ခွဲထားတာပါ။ နှိပ်ပြီး အသေးစိတ်ကြည့်ပါ။',
      foodTitle: 'Custom Meal Builder & မြန်မာ့အစားအစာ',
      foodHint: 'အောက်ပါ အစားအစာတွေကို + / − နှိပ်ထည့်ပြီး ကိုယ်ပိုင် တစ်နေ့တာ ကယ်လိုရီနဲ့ အာဟာရ ပြည့်မပြည့် တွက်ကြည့်ပါ။',
      mbTitle: 'ကိုယ်ပိုင် စားသောက်မှု တွက်ချက်စက်',
      mbClear: 'အားလုံးဖျက်မယ်',
      mbRem: 'ကျန်သေးသည်',
      mbOver: 'ပိုနေသည်',
      srchPh: 'အစားအစာ ရှာမယ်…',
      empty: 'မတွေ့ပါဘူး။',
      wkTitle: 'လေ့ကျင့်ခန်း ဇယား',
      wkGym: 'Gym',
      wkHome: 'အိမ်တွင်း',
      wkFreqL: 'တစ်ပတ် ကြိမ်ရေ',
      wkDurL: 'ကြာချိန် / ရက်',
      wkFocusL: 'အဓိက ပစ်မှတ်',
      wkRest: 'အနားယူရက်',
      infoSum: 'သိထားသင့်တာတွေ',
      infoP: [
        'ဒီဂဏန်းတွေက Mifflin-St Jeor ညီမျှခြင်းနဲ့ လှုပ်ရှားမှုအဆင့်ကို အခြေခံတဲ့ ခန့်မှန်းချက်ပါ။ လူတစ်ယောက်ချင်းစီမှာ 10% လောက် ကွာနိုင်ပါတယ်။',
        '2–3 ပတ် စမ်းလိုက်စားပြီး အပတ်စဉ် အလေးချိန်ကြည့်ပါ။ မျှော်မှန်းသလို မပြောင်းရင် ကယ်လိုရီကို 100–200 kcal ချိန်ညှိပါ။',
        'ကိုယ်ဝန်ဆောင်၊ နို့တိုက်မိခင်၊ ဆီးချို၊ ကျောက်ကပ်ရောဂါ စတဲ့ ကျန်းမာရေးအခြေအနေ ရှိသူတွေက ဆရာဝန်နဲ့ တိုင်ပင်ပါ။'
      ],
      pmTitle: 'App အဖြစ် ထည့်သွင်းနည်း (PWA)',
      pmDesc: 'ဖုန်း Home Screen ပေါ်မှာ App တစ်ခုလို အင်တာနက်မလိုဘဲ (Offline) အသုံးပြုနိုင်ပါတယ်။',
      pmSteps: [
        'Browser ရဲ့ Menu (⋮ သို့မဟုတ် Share ခလုတ်) ကို နှိပ်ပါ။',
        '<b>"Add to Home Screen"</b> သို့မဟုတ် <b>"Install App"</b> ကို ရွေးပါ။'
      ],
      pmOk: 'နားလည်ပါပြီ',
      authBtn: 'Sign in',
      authTitle: 'အကောင့်ဝင်ရန်',
      authDesc: 'Google သို့မဟုတ် Telegram အကောင့်ဖြင့် အလွယ်တကူ Sign In ဝင်နိုင်ပါတယ်။',
      authSignout: 'အကောင့်မှ ထွက်မယ်',
      authSignedInMsg: 'အကောင့်ဝင်ရောက်ပြီးပါပြီ!',
      authSignedOutMsg: 'အကောင့်မှ ထွက်ပြီးပါပြီ။',
      authCidSaved: 'Client ID သိမ်းဆည်းပြီးပါပြီ!',
      authCidInvalid: 'Client ID ပုံစံ မမှန်ပါ (.apps.googleusercontent.com ပါရပါမယ်)။',
      authOffline: 'Sign-In ခလုတ်ပြသရန် အင်တာနက် ချိတ်ဆက်မှု လိုအပ်ပါတယ်။',
      authNeedSetup: 'Vercel မှာ Host လုပ်ပြီး APP_CONFIG ထဲ Google Client ID / Telegram Bot Username ထည့်သွင်းမှ အလုပ်လုပ်ပါမယ်။'
    },
    en: {
      h1: 'Don’t <em>guess</em> your body transformation — calculate it',
      lead: 'Answer 3 quick steps to get your daily calories, macros, water intake, and meal guide.',
      pts: [
        [IC.formula, 'Calculated using the scientific Mifflin-St Jeor formula'],
        [IC.bowl, 'Tailored for Myanmar dishes like rice, fish, and Mohinga'],
        [IC.shield, '100% free, works offline, no account required']
      ],
      est: 'Est.',
      titles: [
        ['About You', 'Select your biological sex and age'],
        ['Body Metrics', 'Adjust your height and weight'],
        ['Activity & Goal', 'Final step to your plan']
      ],
      sexl: 'Sex', sexM: 'Male', sexF: 'Female',
      ageLbl: 'Age', ageUnit: 'yrs',
      hLbl: 'Height', huFt: 'ft / in',
      wLbl: 'Weight', wuLb: 'lb',
      actLbl: 'Daily Activity Level',
      acts: [
        [1.2, 'Sedentary', 'Desk job, study, little or no exercise'],
        [1.375, 'Lightly Active', 'Light exercise 1–3 days per week'],
        [1.55, 'Moderately Active', 'Moderate exercise 3–5 days per week'],
        [1.725, 'Very Active', 'Hard gym/training 6–7 days per week'],
        [1.9, 'Extra Active', 'Physical job + daily intense training']
      ],
      goall: 'Your Goal',
      gKeepT: 'Maintain', gKeepS: 'Keep current weight',
      gGainT: 'Gain', gGainS: 'Build lean muscle',
      gLoseT: 'Lose', gLoseS: 'Reduce body fat',
      lockHint: 'Weight loss is disabled when BMI is under 18.5 or age is under 18.',
      pSlow: 'Steady (300 kcal)', pFast: 'Faster (500 kcal)',
      back: 'Back', next: 'Continue', seeRes: 'View Results', edit: 'Edit Info',
      shareBtn: 'Share Card',
      shTitle: 'Share Summary Card',
      shDl: 'Save Image (PNG)',
      shCopy: 'Copy Text',
      shNative: 'Share via Apps',
      shCopied: 'Summary text copied to clipboard!',
      shSaved: 'Summary card PNG downloaded!',
      footNote: 'This tool provides general wellness guidance and does not replace professional medical advice.',
      bmiLbl: ['Underweight', 'Normal', 'Overweight', 'Obesity'],
      tabs: ['Summary', 'Body & WHO', 'Meal Plan', 'Meal Builder', 'Workout'],
      kcalDay: 'KCAL / DAY',
      pName: 'Protein', pSub: 'Meat, fish, eggs, beans',
      cName: 'Carbs', cSub: 'Rice, bread, fruits',
      fName: 'Fat', fSub: 'Oils, peanuts, avocado',
      tdeeL: 'Maintenance (TDEE)', bmrL: 'Resting (BMR)', waterL: 'Daily Water', liter: 'L', fiberL: 'Fiber',
      keepRate: 'This intake maintains your current body weight.',
      healthyRng: 'Healthy weight range for your height',
      whoTitle: 'WHO BMI Classification (WHO Rules)',
      whoRows: [
        ['Underweight', '< 18.5'],
        ['Normal weight', '18.5 – 24.9'],
        ['Overweight', '25.0 – 29.9'],
        ['Obesity', '≥ 30.0']
      ],
      whoNote: 'Based on World Health Organization (WHO) standards. BMI does not distinguish muscle from fat.',
      mealTitle: 'Daily Meal Breakdown',
      mealHint: 'Your daily target split across meals. Tap each meal for details.',
      foodTitle: 'Custom Meal Builder & Food List',
      foodHint: 'Tap + or − on foods below to build your custom daily meal and track your target progress.',
      mbTitle: 'Custom Meal Builder',
      mbClear: 'Clear All',
      mbRem: 'Remaining',
      mbOver: 'Over target',
      srchPh: 'Search foods…',
      empty: 'No matching foods found.',
      wkTitle: 'Workout Split Guide',
      wkGym: 'Gym',
      wkHome: 'Home',
      wkFreqL: 'Frequency',
      wkDurL: 'Session Time',
      wkFocusL: 'Primary Focus',
      wkRest: 'Rest Day',
      infoSum: 'Good to Know',
      infoP: [
        'These numbers are estimates based on the Mifflin-St Jeor equation and activity multipliers. Individual metabolism may vary by ~10%.',
        'Follow the plan for 2–3 weeks and track weekly morning weight. Adjust by 100–200 kcal if progress differs from your goal.',
        'Consult a doctor if pregnant, nursing, or managing diabetes or kidney conditions.'
      ],
      pmTitle: 'Install as App (PWA)',
      pmDesc: 'Add Geek Fitness Center to your Home Screen for quick access and offline support.',
      pmSteps: [
        'Tap your browser menu (⋮ or the Share icon).',
        'Select <b>"Add to Home Screen"</b> or <b>"Install App"</b>.'
      ],
      pmOk: 'Got it',
      authBtn: 'Sign in',
      authTitle: 'Sign In',
      authDesc: 'Sign in easily with your Google or Telegram account.',
      authSignout: 'Sign Out',
      authSignedInMsg: 'Signed in successfully!',
      authSignedOutMsg: 'Signed out.',
      authCidSaved: 'Client ID saved!',
      authCidInvalid: 'Invalid Client ID (must end with .apps.googleusercontent.com).',
      authOffline: 'Internet connection is required to load Sign-In.',
      authNeedSetup: 'Deploy on Vercel and set GOOGLE_CLIENT_ID / TELEGRAM_BOT_USERNAME in APP_CONFIG to activate.'
    }
  };
  var T = function () { return I18N[S.lang] || I18N.my; };

  var FOODS = [
    ['rice', 'ထမင်းဖြူ', 'White Rice', '1 ပန်းကန် (ချက်ပြီး 150 g)', '1 bowl (cooked 150 g)', 195, 4, 43, 0.4],
    ['chicken', 'ကြက်ရင်သား (အရေခွံမပါ)', 'Chicken Breast (skinless)', '100 g', '100 g', 165, 31, 0, 3.6],
    ['chick_curry', 'ကြက်သားဟင်း (မြန်မာချက်)', 'Myanmar Chicken Curry', '1 ပွဲ (120 g)', '1 serving (120 g)', 260, 22, 4, 17],
    ['fish', 'ငါး (ချက်ပြီး / ကင်)', 'Cooked / Grilled Fish', '100 g', '100 g', 130, 22, 0, 4],
    ['fish_curry', 'ငါးဟင်း (ဆီပြန်)', 'Myanmar Fish Curry', '1 ပွဲ (120 g)', '1 serving (120 g)', 210, 20, 3, 13],
    ['egg', 'ကြက်ဥ', 'Whole Egg', '1 လုံး', '1 large', 70, 6, 0.5, 5],
    ['beans', 'ပဲဟင်း / ပဲပြုတ် (ချက်ပြီး)', 'Boiled Beans / Lentils', '1 ခွက်', '1 cup', 230, 18, 40, 1],
    ['peanuts', 'မြေပဲ', 'Peanuts', '30 g (လက်တစ်ဆုပ်)', '30 g (1 handful)', 170, 7, 5, 14],
    ['milk', 'နို့ (ဆီပါ)', 'Whole Milk', '1 ခွက် (240 ml)', '1 cup (240 ml)', 150, 8, 12, 8],
    ['yogurt', 'ဒိန်ချဉ် (ဆီပါ)', 'Plain Yogurt', '150 g', '150 g', 92, 5, 7, 5],
    ['banana', 'ငှက်ပျောသီး', 'Banana', '1 လုံး', '1 medium', 105, 1, 27, 0.4],
    ['apple', 'ပန်းသီး', 'Apple', '1 လုံး', '1 medium', 95, 0.5, 25, 0.3],
    ['avocado', 'ထောပတ်သီး', 'Avocado', '½ လုံး', '½ fruit', 120, 1.5, 6, 11],
    ['mohinga', 'မုန့်ဟင်းခါး (ခန့်မှန်း)', 'Mohinga (est.)', '1 ပွဲ', '1 bowl', 450, 18, 62, 14],
    ['shan', 'ရှမ်းခေါက်ဆွဲ (ခန့်မှန်း)', 'Shan Noodles (est.)', '1 ပွဲ', '1 bowl', 400, 15, 60, 10],
    ['ohnno', 'အုန်းနို့ခေါက်ဆွဲ (ခန့်မှန်း)', 'Ohn No Khao Swè (est.)', '1 ပွဲ', '1 bowl', 600, 20, 70, 28],
    ['tea', 'လက်ဖက်ရည် (ပုံမှန်)', 'Myanmar Milk Tea', '1 ခွက်', '1 cup', 140, 2.5, 20, 5.5],
    ['oil', 'ဟင်းချက်ဆီ', 'Cooking Oil', '1 ဇွန်း (tbsp)', '1 tbsp', 120, 0, 0, 14]
  ];

  /* ---------- helpers ---------- */
  function fmt(n, d) {
    d = d || 0;
    return Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function nf(n, d) {
    var s = fmt(n, d);
    return S.digits === 'my' ? s.replace(/[0-9]/g, function (c) { return BD[c]; }) : s;
  }
  function toDigits(str) {
    return S.digits === 'my' ? String(str).replace(/[0-9]/g, function (c) { return BD[c]; }) : String(str);
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function applyDigits() {
    var on = S.digits === 'my';
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE') return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('#digits, #lang, [data-count]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      if (!n._origText) n._origText = n.nodeValue;
      var next = on ? n._origText.replace(/[0-9]/g, function (c) { return BD[c]; }) : n._origText;
      if (n.nodeValue !== next) n.nodeValue = next;
    }
  }

  function setText(el, str) {
    if (!el) return;
    el.textContent = str;
    var child = el.firstChild;
    if (child && child.nodeType === 3) child._origText = str;
  }

  function tween(el, to, dec, dur) {
    if (!el) return;
    dec = dec || 0;
    el.dataset.count = String(to);
    if (REDUCED || !isFinite(el._cur)) { el._cur = to; el.textContent = nf(to, dec); return; }
    var from = el._cur, s = performance.now();
    el._tk = (el._tk || 0) + 1;
    var tk = el._tk;
    function f(now) {
      if (tk !== el._tk) return;
      var p = Math.min(1, (now - s) / dur), e = 1 - Math.pow(1 - p, 3);
      el._cur = from + (to - from) * e;
      el.textContent = nf(el._cur, dec);
      if (p < 1) requestAnimationFrame(f); else { el._cur = to; el.textContent = nf(to, dec); }
    }
    requestAnimationFrame(f);
  }

  /* ---------- calculation ---------- */
  function bmiLabel(b) {
    var l = T().bmiLbl;
    if (b < 18.5) return [l[0], false, 0];
    if (b < 25) return [l[1], true, 1];
    if (b < 30) return [l[2], false, 2];
    return [l[3], false, 3];
  }

  function calc() {
    var hm = S.hcm / 100, w = S.wkg, age = S.age, en = S.lang === 'en';
    var bmi = w / (hm * hm);
    var lock = bmi < 18.5 || age < 18;
    var goal = (lock && S.goal === 'lose') ? 'keep' : S.goal;
    var delta = goal === 'keep' ? 0 : (S.pace === 'fast' ? 500 : 300) * (goal === 'gain' ? 1 : -1);
    var notes = [];
    if (age < 18) notes.push(en ? 'Under age 18, your body is still growing so these figures are general estimates. Consult a doctor or dietitian.' : 'အသက် 18 နှစ်အောက်မှာ ခန္ဓာကိုယ် ကြီးထွားနေဆဲဖြစ်လို့ ဒီဂဏန်းတွေက ခန့်မှန်းချက်သာ ဖြစ်ပါတယ်။ ဆရာဝန် သို့မဟုတ် အာဟာရပညာရှင်နဲ့ တိုင်ပင်ပါ။');
    else if (bmi < 18.5) notes.push(en ? 'Because BMI is under 18.5 (WHO underweight threshold), weight loss is locked. Healthy weight gain is recommended.' : 'BMI က 18.5 အောက်ဖြစ်လို့ အလေးချိန်ချတဲ့ ရွေးချယ်မှုကို ပိတ်ထားပါတယ်။ ကိုယ်အလေးချိန် တိုးတာက ပိုသင့်တော်ပါတယ်။');
    if (bmi < 17) notes.push(en ? 'A BMI below 17 may indicate undernutrition. Please consult a healthcare professional.' : 'BMI က 17 အောက်ဆိုရင် အစာစားရခက်တာ၊ ရောဂါတစ်ခုခု ရှိနိုင်တာမျိုး ရှိလို့ ဆရာဝန်နဲ့ တွေ့ဖို့ အကြံပြုပါတယ်။');

    var bmr = 10 * w + 6.25 * S.hcm - 5 * age + (S.sex === 'm' ? 5 : -161);
    var tdee = bmr * S.act;
    var target = tdee + delta;
    var floor = S.sex === 'm' ? 1500 : 1200;
    if (target < floor) {
      target = floor;
      notes.push(en ? ('Minimum safe intake floored at ' + fmt(floor) + ' kcal to prevent nutrient deficiency.') : ('ကယ်လိုရီ ' + fmt(floor) + ' kcal အောက် မကျအောင် ထိန်းထားပါတယ်။ ဒီထက်နည်းရင် အာဟာရ ချို့တဲ့နိုင်ပါတယ်။'));
    }
    target = Math.round(target / 10) * 10;
    var tdeeR = Math.round(tdee / 10) * 10;
    var eff = target - tdeeR;

    var pk = eff > 0 ? 1.7 : (eff < 0 ? 1.8 : 1.4);
    var protein = Math.min(Math.round(pk * w), Math.round(target * 0.35 / 4));
    var fat = Math.round(target * 0.27 / 9);
    var carbs = Math.round((target - protein * 4 - fat * 9) / 4);
    var kP = protein * 4, kC = carbs * 4, kF = fat * 9, kT = kP + kC + kF;
    var pcP = Math.round(kP / kT * 100), pcF = Math.round(kF / kT * 100), pcC = 100 - pcP - pcF;
    var extra = S.act >= 1.9 ? 850 : S.act >= 1.725 ? 600 : S.act >= 1.55 ? 350 : 0;
    return {
      bmi: bmi, lock: lock, goal: goal, notes: notes, bmr: Math.round(bmr / 10) * 10, tdeeR: tdeeR, target: target, eff: eff,
      protein: protein, fat: fat, carbs: carbs, pcP: pcP, pcC: pcC, pcF: pcF,
      water: Math.round((w * 35 + extra) / 100) / 10,
      fiber: Math.round(target / 1000 * 14),
      lo: 18.5 * hm * hm, hi: 24.9 * hm * hm
    };
  }

  /* ---------- Share / Export Canvas Card ---------- */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderShareCard() {
    var cv = $('sh-canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;
    var c = calc(), t = T(), en = S.lang === 'en';
    var ht = htxt();
    var isKg = S.wUnit === 'kg';
    var wtxt = isKg ? nf(Math.round(S.wkg * 10) / 10, 1) + ' kg' : nf(Math.round(S.wkg * LB)) + ' ' + t.wuLb;
    var bl = bmiLabel(c.bmi);
    var goalTxt = c.goal === 'gain' ? t.gGainT : (c.goal === 'lose' ? t.gLoseT : t.gKeepT);

    // Background + subtle glows
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#090B10');
    bg.addColorStop(1, '#121824');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var g1 = ctx.createRadialGradient(W * 0.85, H * 0.1, 10, W * 0.85, H * 0.1, 420);
    g1.addColorStop(0, 'rgba(255,176,32,0.18)');
    g1.addColorStop(1, 'rgba(255,176,32,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    var g2 = ctx.createRadialGradient(W * 0.15, H * 0.88, 10, W * 0.15, H * 0.88, 420);
    g2.addColorStop(0, 'rgba(56,214,196,0.14)');
    g2.addColorStop(1, 'rgba(56,214,196,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Outer border
    rr(ctx, 28, 28, W - 56, H - 56, 36);
    ctx.strokeStyle = '#262E3D';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Header brand badge
    rr(ctx, 64, 68, 56, 56, 16);
    ctx.fillStyle = '#FFB020';
    ctx.fill();
    ctx.fillStyle = '#1C1300';
    rr(ctx, 76, 89, 5, 14, 2); ctx.fill();
    rr(ctx, 83, 84, 6, 24, 2); ctx.fill();
    rr(ctx, 89, 93, 10, 6, 1); ctx.fill();
    rr(ctx, 99, 84, 6, 24, 2); ctx.fill();
    rr(ctx, 107, 89, 5, 14, 2); ctx.fill();

    ctx.fillStyle = '#FFB020';
    ctx.font = '700 24px "Chakra Petch", sans-serif';
    ctx.fillText('GEEK FITNESS', 136, 94);
    ctx.fillStyle = '#97A2B4';
    ctx.font = '600 15px "Chakra Petch", sans-serif';
    ctx.fillText('NUTRITION LAB · SUMMARY', 136, 118);

    // Goal pill top-right
    rr(ctx, W - 250, 72, 186, 46, 23);
    ctx.fillStyle = 'rgba(255,176,32,0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,176,32,0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#FFB020';
    ctx.font = '700 20px "Noto Sans Myanmar", "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(goalTxt, W - 157, 102);
    ctx.textAlign = 'left';

    // Profile info bar
    rr(ctx, 64, 152, W - 128, 56, 16);
    ctx.fillStyle = '#171C26';
    ctx.fill();
    ctx.strokeStyle = '#262E3D';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#D2DAE6';
    ctx.font = '600 20px "Noto Sans Myanmar", "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    var profileLine = (authUser && authUser.name ? authUser.name + '   ·   ' : '') + (S.sex === 'm' ? t.sexM : t.sexF) + '   ·   ' + nf(S.age) + ' ' + t.ageUnit + '   ·   ' + toDigits(S.hUnit === 'ft' ? ht[0] : ht[1]) + '   ·   ' + wtxt;
    ctx.fillText(profileLine, W / 2, 187);
    ctx.textAlign = 'left';

    // Hero Calorie Box
    rr(ctx, 64, 234, W - 128, 210, 28);
    ctx.fillStyle = '#141923';
    ctx.fill();
    ctx.strokeStyle = '#2A3344';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#97A2B4';
    ctx.font = '600 19px "Noto Sans Myanmar", "Chakra Petch", sans-serif';
    ctx.fillText(en ? 'DAILY CALORIE TARGET' : 'တစ်ရက်စာ ကယ်လိုရီ ပစ်မှတ်', W / 2, 282);

    ctx.fillStyle = '#FFB020';
    ctx.font = '700 92px "Chakra Petch", sans-serif';
    ctx.fillText(nf(c.target), W / 2, 376);

    ctx.fillStyle = '#97A2B4';
    ctx.font = '700 20px "Chakra Petch", "Noto Sans Myanmar", sans-serif';
    ctx.fillText(t.kcalDay, W / 2, 414);
    ctx.textAlign = 'left';

    // Macro stacked bar
    var barX = 64, barY = 474, barW = W - 128, barH = 18;
    var wP = Math.round(barW * c.pcP / 100);
    var wC = Math.round(barW * c.pcC / 100);
    var wF = barW - wP - wC;
    ctx.save();
    rr(ctx, barX, barY, barW, barH, 9);
    ctx.clip();
    ctx.fillStyle = '#38D6C4'; ctx.fillRect(barX, barY, wP, barH);
    ctx.fillStyle = '#FFB020'; ctx.fillRect(barX + wP, barY, wC, barH);
    ctx.fillStyle = '#FF7A6B'; ctx.fillRect(barX + wP + wC, barY, wF, barH);
    ctx.restore();

    // 3 Macro Cards
    var macs = [
      { n: 'PROTEIN', g: c.protein, pc: c.pcP, col: '#38D6C4' },
      { n: 'CARBS', g: c.carbs, pc: c.pcC, col: '#FFB020' },
      { n: 'FAT', g: c.fat, pc: c.pcF, col: '#FF7A6B' }
    ];
    var mw = (W - 128 - 28) / 3;
    macs.forEach(function (m, i) {
      var mx = 64 + i * (mw + 14), my = 516;
      rr(ctx, mx, my, mw, 154, 22);
      ctx.fillStyle = '#171C26';
      ctx.fill();
      ctx.strokeStyle = '#262E3D';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = m.col;
      rr(ctx, mx + 22, my + 24, 12, 12, 6);
      ctx.fill();

      ctx.fillStyle = '#97A2B4';
      ctx.font = '700 17px "Chakra Petch", sans-serif';
      ctx.fillText(m.n, mx + 44, my + 36);

      ctx.fillStyle = '#F3F5F9';
      ctx.font = '700 44px "Chakra Petch", sans-serif';
      ctx.fillText(nf(m.g) + 'g', mx + 22, my + 96);

      ctx.fillStyle = m.col;
      ctx.font = '700 20px "Chakra Petch", sans-serif';
      ctx.fillText(nf(m.pc) + '%', mx + 22, my + 130);
    });

    // Bottom 4 Stats
    var stats = [
      { l: 'TDEE', v: nf(c.tdeeR) + ' kcal' },
      { l: 'BMR', v: nf(c.bmr) + ' kcal' },
      { l: en ? 'WATER' : 'WATER', v: nf(c.water, 1) + ' L' },
      { l: 'BMI', v: nf(c.bmi, 1) + ' · ' + bl[0] }
    ];
    var sw = (W - 128 - 16) / 2;
    stats.forEach(function (st, i) {
      var col = i % 2, row = Math.floor(i / 2);
      var sx = 64 + col * (sw + 16), sy = 698 + row * 114;
      rr(ctx, sx, sy, sw, 98, 20);
      ctx.fillStyle = '#171C26';
      ctx.fill();
      ctx.strokeStyle = '#262E3D';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#97A2B4';
      ctx.font = '700 16px "Chakra Petch", sans-serif';
      ctx.fillText(st.l, sx + 22, sy + 36);

      ctx.fillStyle = '#F3F5F9';
      ctx.font = '700 26px "Chakra Petch", "Noto Sans Myanmar", sans-serif';
      ctx.fillText(st.v, sx + 22, sy + 76);
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6D7789';
    ctx.font = '600 17px "Chakra Petch", sans-serif';
    ctx.fillText('GEEK FITNESS CENTER  ·  DEVELOPED BY HEIN MIN KHANT', W / 2, H - 64);
    ctx.textAlign = 'left';
  }

  function buildShareText() {
    var c = calc(), t = T(), ht = htxt();
    var isKg = S.wUnit === 'kg';
    var wtxt = isKg ? nf(Math.round(S.wkg * 10) / 10, 1) + ' kg' : nf(Math.round(S.wkg * LB)) + ' ' + t.wuLb;
    var bl = bmiLabel(c.bmi);
    var goalTxt = c.goal === 'gain' ? t.gGainT : (c.goal === 'lose' ? t.gLoseT : t.gKeepT);
    return 'Geek Fitness Center — Nutrition Summary\n' +
      '• ' + (S.sex === 'm' ? t.sexM : t.sexF) + ' | ' + nf(S.age) + ' ' + t.ageUnit + ' | ' + toDigits(S.hUnit === 'ft' ? ht[0] : ht[1]) + ' | ' + wtxt + '\n' +
      '• ' + t.goall + ': ' + goalTxt + '\n' +
      '• Target: ' + nf(c.target) + ' kcal/day (TDEE: ' + nf(c.tdeeR) + ', BMR: ' + nf(c.bmr) + ')\n' +
      '• Protein: ' + nf(c.protein) + 'g (' + nf(c.pcP) + '%) | Carbs: ' + nf(c.carbs) + 'g (' + nf(c.pcC) + '%) | Fat: ' + nf(c.fat) + 'g (' + nf(c.pcF) + '%)\n' +
      '• Water: ' + nf(c.water, 1) + ' L | BMI: ' + nf(c.bmi, 1) + ' (' + bl[0] + ')';
  }

  function openShareModal() {
    renderShareCard();
    var nat = $('sh-native');
    if (nat) nat.hidden = !(navigator.share && navigator.canShare);
    var msg = $('sh-msg');
    if (msg) msg.textContent = '';
    $('share-modal').hidden = false;
  }

  /* ---------- Goal-based Workout Split Data & Renderer ---------- */
  function workoutPlan(c) {
    var en = S.lang === 'en', gym = S.wmode === 'gym';
    var freq = S.act >= 1.725 ? 5 : (S.act >= 1.55 ? 4 : 3);
    var dur = c.goal === 'gain' ? '50–65' : (c.goal === 'lose' ? '40–55' : '40–50');
    var focus = c.goal === 'gain'
      ? (en ? 'Hypertrophy & Strength' : 'ကြွက်သားကြီးထွားမှု')
      : (c.goal === 'lose'
        ? (en ? 'Fat Loss + Muscle Retention' : 'အဆီချ + ကြွက်သားထိန်း')
        : (en ? 'Strength & Conditioning' : 'ကြံ့ခိုင်မှု + ဟန်ချက်ညီ'));

    var days = [];
    if (freq === 3) {
      days = gym ? [
        { d: 1, t: en ? 'Full Body A (Compound)' : 'တစ်ကိုယ်လုံး A (အခြေခံ)', sub: en ? 'Chest · Back · Quads' : 'ရင်အုပ် · ကျော · ပေါင်ရှေ့', burn: 290, ex: [
          [en ? 'Barbell / Dumbbell Bench Press' : 'Bench Press (ရင်အုပ်)', '3 × 8–10'],
          [en ? 'Lat Pulldown' : 'Lat Pulldown (ကျော)', '3 × 10–12'],
          [en ? 'Goblet / Barbell Squat' : 'Squat (ခြေထောက်)', '3 × 8–10'],
          [en ? 'Overhead Shoulder Press' : 'Shoulder Press (ပခုံး)', '3 × 10'],
          [en ? 'Plank' : 'Plank (ဝမ်းဗိုက်)', '3 × 45s']
        ], tip: en ? 'Rest 90s between compound sets. Increase weight slightly when you hit top reps.' : 'တစ်ကျော့နဲ့တစ်ကျော့ 90 စက္ကန့်နားပါ။ သတ်မှတ်အကြိမ်ပြည့်ရင် အလေးချိန် နည်းနည်းတိုးပါ။' },
        { d: 2, rest: true, t: en ? 'Active Recovery' : 'အနားယူ / လမ်းလျှောက်', sub: en ? '8,000+ steps · Light stretching' : 'ခြေလှမ်း 8,000+ · အကြောလျှော့', tip: en ? 'Recovery is when muscles repair and grow.' : 'ကြွက်သားတွေက နားနေချိန်မှာ ပြန်လည်တည်ဆောက်တာ ဖြစ်ပါတယ်။' },
        { d: 3, t: en ? 'Full Body B (Posterior)' : 'တစ်ကိုယ်လုံး B (နောက်ပိုင်း)', sub: en ? 'Glutes · Hamstrings · Arms' : 'တင်ပါး · ပေါင်နောက် · လက်မောင်း', burn: 300, ex: [
          [en ? 'Romanian Deadlift' : 'Romanian Deadlift (ပေါင်နောက်/ခါး)', '3 × 8–10'],
          [en ? 'Seated Cable Row' : 'Cable Row (ကျောအလယ်)', '3 × 10–12'],
          [en ? 'Incline Dumbbell Press' : 'Incline DB Press (ရင်အုပ်အပေါ်)', '3 × 10'],
          [en ? 'Dumbbell Bicep Curl + Tricep Pushdown' : 'Bicep Curl + Tricep Pushdown', '3 × 12'],
          [en ? 'Incline Treadmill Walk' : 'Treadmill လမ်းလျှောက်', c.goal === 'lose' ? '20 min' : '12 min']
        ], tip: en ? 'Keep your spine neutral on deadlifts and control the lowering phase.' : 'Deadlift ဆွဲတဲ့အခါ ခါးကို ဖြောင့်ထားပြီး ဖြည်းဖြည်းချင်း ချပါ။' },
        { d: 4, rest: true, t: en ? 'Rest Day' : 'အနားယူရက်', sub: en ? 'Hydration & Protein focus' : 'ရေနှင့် ပရိုတိန်း ပြည့်မီအောင်စားပါ' },
        { d: 5, t: en ? 'Full Body C (Hypertrophy)' : 'တစ်ကိုယ်လုံး C (ပုံသွင်း)', sub: en ? 'Shoulders · Legs · Core' : 'ပခုံး · ခြေထောက် · ဝမ်းဗိုက်', burn: 280, ex: [
          [en ? 'Leg Press / Lunges' : 'Leg Press သို့ Lunges', '3 × 10–12'],
          [en ? 'Dumbbell Lateral Raises' : 'Lateral Raises (ပခုံးဘေး)', '4 × 12–15'],
          [en ? 'Chest Fly Machine / Cable' : 'Chest Fly (ရင်အုပ်)', '3 × 12'],
          [en ? 'Face Pulls' : 'Face Pulls (ပခုံးနောက်)', '3 × 15'],
          [en ? 'Hanging Knee Raises / Crunches' : 'Knee Raises / Crunches', '3 × 15']
        ], tip: en ? 'Focus on mind-muscle connection with controlled 2-second negatives.' : 'အလေးချတာကို 2 စက္ကန့်လောက် ထိန်းချပြီး ကြွက်သားညှစ်အားကို အာရုံစိုက်ပါ။' },
        { d: 6, rest: true, t: en ? 'Light Cardio / Mobility' : 'အပေါ့စား Cardio / အကြောလျှော့', sub: en ? '20–30 min brisk walk or cycling' : '20–30 မိနစ် လမ်းလျှောက် သို့ စက်ဘီးစီး' },
        { d: 7, rest: true, t: en ? 'Full Rest' : 'အပြည့်အဝ အနားယူရက်', sub: en ? 'Sleep 7–8 hrs · Meal prep' : 'အိပ်ရေးဝဝ အိပ်ပါ' }
      ] : [
        { d: 1, t: en ? 'Home Full Body A' : 'အိမ်တွင်း တစ်ကိုယ်လုံး A', sub: en ? 'Push · Legs · Core' : 'တွန်းအား · ခြေထောက် · ဝမ်းဗိုက်', burn: 230, ex: [
          [en ? 'Push-ups (or Knee Push-ups)' : 'Push-ups (ဒိုက်ထိုး)', '4 × 10–15'],
          [en ? 'Bodyweight Squats' : 'Bodyweight Squats (ထိုင်ထ)', '4 × 15–20'],
          [en ? 'Pike Push-ups (Shoulders)' : 'Pike Push-ups (ပခုံး)', '3 × 8–12'],
          [en ? 'Glute Bridges' : 'Glute Bridges (တင်ပါး/ခါး)', '3 × 15'],
          [en ? 'Plank Hold' : 'Plank (ဝမ်းဗိုက်)', '3 × 45–60s']
        ], tip: en ? 'Slow down the lowering phase (3 seconds down) to increase difficulty without weights.' : 'အလေးတုံးမရှိဘဲ ခက်အောင် အောက်ဆင်းတဲ့အချိန်ကို 3 စက္ကန့်လောက် ဖြည်းဖြည်းဆင်းပါ။' },
        { d: 2, rest: true, t: en ? 'Active Recovery' : 'လမ်းလျှောက် / အကြောလျှော့', sub: en ? '25 min brisk walk' : '25 မိနစ် သွက်သွက်လမ်းလျှောက်' },
        { d: 3, t: en ? 'Home Full Body B' : 'အိမ်တွင်း တစ်ကိုယ်လုံး B', sub: en ? 'Pull · Single-Leg · Core' : 'ဆွဲအား · ခြေတစ်ဖက် · ဝမ်းဗိုက်', burn: 240, ex: [
          [en ? 'Backpack Rows / Towel Rows' : 'Backpack Rows / Doorframe Rows', '4 × 12'],
          [en ? 'Reverse Lunges' : 'Reverse Lunges (ခြေလှမ်းနောက်ဆုတ်)', '3 × 12 / leg'],
          [en ? 'Diamond / Close-grip Push-ups' : 'Close-grip Push-ups (လက်မောင်း)', '3 × 8–12'],
          [en ? 'Superman Back Extensions' : 'Superman Extensions (ကျော/ခါး)', '3 × 15'],
          [en ? 'Bicycle Crunches' : 'Bicycle Crunches (ဝမ်းဗိုက်)', '3 × 20']
        ], tip: en ? 'Use a loaded backpack for rows to train your back and biceps effectively.' : 'ကျောနဲ့ လက်မောင်းအတွက် စာအုပ်/ရေဘူးထည့်ထားတဲ့ ကျောပိုးအိတ်ကို အလေးအဖြစ် သုံးနိုင်ပါတယ်။' },
        { d: 4, rest: true, t: en ? 'Rest Day' : 'အနားယူရက်', sub: en ? 'Stretch & hydrate' : 'ရေသောက်ပြီး အနားယူပါ' },
        { d: 5, t: en ? 'Home Full Body C + Cardio' : 'အိမ်တွင်း တစ်ကိုယ်လုံး C + Cardio', sub: en ? 'Strength + Fat Burn' : 'ကြံ့ခိုင်မှု + အဆီချ', burn: 270, ex: [
          [en ? 'Bulgarian Split Squats (Chair)' : 'Split Squats (ကုလားထိုင်သုံး)', '3 × 10 / leg'],
          [en ? 'Decline / Incline Push-ups' : 'Incline / Decline Push-ups', '3 × 12'],
          [en ? 'Mountain Climbers' : 'Mountain Climbers', '3 × 30–40s'],
          [en ? 'Jumping Jacks / High Knees' : 'Jumping Jacks / High Knees', c.goal === 'lose' ? '4 × 45s' : '3 × 30s'],
          [en ? 'Side Plank' : 'Side Plank (ခါးဘေး)', '2 × 30s / side']
        ], tip: en ? 'Keep rest to 45–60s to keep your heart rate elevated.' : 'နှလုံးခုန်နှုန်း မြင့်နေစေဖို့ တစ်ကျော့ကြား 45–60 စက္ကန့်ပဲ နားပါ။' },
        { d: 6, rest: true, t: en ? 'Light Walk' : 'အပေါ့စား လမ်းလျှောက်', sub: en ? '8,000+ daily steps' : 'ခြေလှမ်း 8,000+ လျှောက်ပါ' },
        { d: 7, rest: true, t: en ? 'Full Rest' : 'အပြည့်အဝ အနားယူရက်', sub: en ? 'Sleep 7–8 hrs' : 'အိပ်ရေးဝဝ အိပ်ပါ' }
      ];
    } else if (freq === 4) {
      days = gym ? [
        { d: 1, t: en ? 'Upper Body A (Strength)' : 'အပေါ်ပိုင်း A (ခွန်အား)', sub: en ? 'Chest · Back · Shoulders' : 'ရင်အုပ် · ကျော · ပခုံး', burn: 310, ex: [
          [en ? 'Bench Press' : 'Bench Press (ရင်အုပ်)', '4 × 6–8'],
          [en ? 'Barbell / Cable Row' : 'Barbell / Cable Row (ကျော)', '4 × 8–10'],
          [en ? 'Overhead Dumbbell Press' : 'DB Shoulder Press (ပခုံး)', '3 × 8–10'],
          [en ? 'Lat Pulldown' : 'Lat Pulldown', '3 × 10–12'],
          [en ? 'Tricep Pushdown + Bicep Curl' : 'Tricep + Bicep Superset', '3 × 12']
        ], tip: en ? 'Upper/Lower split hits every muscle twice a week for optimal growth.' : 'တစ်ပတ် 2 ကြိမ်စီ ထိရောက်အောင် အပေါ်ပိုင်း/အောက်ပိုင်း ခွဲကစားတဲ့ ဇယားပါ။' },
        { d: 2, t: en ? 'Lower Body A (Quads Focus)' : 'အောက်ပိုင်း A (ပေါင်ရှေ့)', sub: en ? 'Quads · Calves · Core' : 'ပေါင်ရှေ့ · ခြေသလုံး · ဝမ်းဗိုက်', burn: 340, ex: [
          [en ? 'Squats' : 'Squats (ထိုင်ထ)', '4 × 6–8'],
          [en ? 'Romanian Deadlift' : 'Romanian Deadlift', '3 × 8–10'],
          [en ? 'Leg Extension' : 'Leg Extension', '3 × 12'],
          [en ? 'Standing Calf Raises' : 'Calf Raises (ခြေသလုံး)', '4 × 15'],
          [en ? 'Cable Crunches / Plank' : 'Cable Crunches / Plank', '3 × 15']
        ], tip: en ? 'Warm up hips and knees for 5 minutes before squats.' : 'Squat မထိုင်ခင် ဒူးနဲ့ တင်ပါးဆုံကို 5 မိနစ် သွေးပူလေ့ကျင့်ခန်း လုပ်ပါ။' },
        { d: 3, rest: true, t: en ? 'Rest / Light Cardio' : 'အနားယူ / လမ်းလျှောက်', sub: en ? '20–30 min walking' : '20–30 မိနစ် လမ်းလျှောက်' },
        { d: 4, t: en ? 'Upper Body B (Hypertrophy)' : 'အပေါ်ပိုင်း B (ပုံသွင်း)', sub: en ? 'Incline · Lats · Arms' : 'ရင်အုပ်အပေါ် · ကျော · လက်မောင်း', burn: 300, ex: [
          [en ? 'Incline Dumbbell Press' : 'Incline DB Press', '3 × 10–12'],
          [en ? 'Pull-ups / Assisted Pull-ups' : 'Pull-ups (ဘားဆွဲ)', '3 × 8–10'],
          [en ? 'Dumbbell Lateral Raises' : 'Lateral Raises (ပခုံးဘေး)', '4 × 12–15'],
          [en ? 'Face Pulls' : 'Face Pulls', '3 × 15'],
          [en ? 'Hammer Curls + Overhead Extension' : 'Hammer Curl + Tricep Ext', '3 × 12']
        ], tip: en ? 'Use moderate weights with clean form and full range of motion.' : 'ပုံစံမှန်မှန်နဲ့ အဆုံးထိ ဆန့်/ညှစ်နိုင်တဲ့ အလေးကို ရွေးကစားပါ။' },
        { d: 5, t: en ? 'Lower Body B (Posterior)' : 'အောက်ပိုင်း B (တင်ပါး/ပေါင်နောက်)', sub: en ? 'Hamstrings · Glutes · Cardio' : 'ပေါင်နောက် · တင်ပါး · Cardio', burn: 350, ex: [
          [en ? 'Deadlift / Hip Thrust' : 'Deadlift သို့ Hip Thrust', '3 × 8'],
          [en ? 'Bulgarian Split Squats' : 'Split Squats', '3 × 10 / leg'],
          [en ? 'Seated Leg Curl' : 'Leg Curl (ပေါင်နောက်)', '3 × 12'],
          [en ? 'Leg Raises' : 'Hanging Leg Raises (ဝမ်းဗိုက်)', '3 × 12–15'],
          [en ? 'Incline Walk / Cycling' : 'Treadmill / Cycling', c.goal === 'lose' ? '25 min' : '15 min']
        ], tip: en ? 'Finish with steady cardio to support heart health and fat loss.' : 'လေ့ကျင့်ခန်းအပြီး Cardio 15–25 မိနစ်က နှလုံးနဲ့ အဆီကျဖို့ အထောက်အကူပြုပါတယ်။' },
        { d: 6, rest: true, t: en ? 'Active Recovery' : 'အပေါ့စား လှုပ်ရှားမှု', sub: en ? '8,000–10,000 steps' : 'ခြေလှမ်း 8,000–10,000' },
        { d: 7, rest: true, t: en ? 'Full Rest' : 'အပြည့်အဝ အနားယူရက်', sub: en ? 'Sleep 7–8 hrs' : 'အိပ်ရေးဝဝ အိပ်ပါ' }
      ] : [
        { d: 1, t: en ? 'Home Upper Push & Core' : 'အိမ်တွင်း အပေါ်ပိုင်း (တွန်းအား)', sub: en ? 'Chest · Shoulders · Triceps' : 'ရင်အုပ် · ပခုံး · လက်မောင်းနောက်', burn: 240, ex: [
          [en ? 'Standard / Decline Push-ups' : 'Push-ups (ဒိုက်ထိုး)', '4 × 12–15'],
          [en ? 'Pike Push-ups' : 'Pike Push-ups (ပခုံး)', '3 × 10–12'],
          [en ? 'Chair Tricep Dips' : 'Chair Dips (လက်မောင်းနောက်)', '3 × 12'],
          [en ? 'Plank Shoulder Taps' : 'Plank Shoulder Taps', '3 × 20']
        ], tip: en ? 'Keep elbows at 45 degrees during push-ups to protect shoulders.' : 'ပခုံးမနာစေဖို့ ဒိုက်ထိုးရင် တံတောင်ဆစ်ကို 45 ဒီဂရီလောက် ခွာထားပါ။' },
        { d: 2, t: en ? 'Home Lower Body' : 'အိမ်တွင်း အောက်ပိုင်း', sub: en ? 'Quads · Glutes · Calves' : 'ပေါင် · တင်ပါး · ခြေသလုံး', burn: 260, ex: [
          [en ? 'Tempo Squats (3s down)' : 'Tempo Squats (3 စက္ကန့်ထိန်းဆင်း)', '4 × 15'],
          [en ? 'Walking / Reverse Lunges' : 'Lunges', '3 × 12 / leg'],
          [en ? 'Single-Leg Glute Bridges' : 'Single-Leg Glute Bridges', '3 × 12 / leg'],
          [en ? 'Single-Leg Calf Raises' : 'Calf Raises', '4 × 15']
        ], tip: en ? 'Pause 1 second at the bottom of each squat for extra burn.' : 'Squat အောက်ဆုံးရောက်ရင် 1 စက္ကန့် ရပ်ထားပြီးမှ ပြန်ထပါ။' },
        { d: 3, rest: true, t: en ? 'Active Recovery' : 'လမ်းလျှောက် / အကြောလျှော့', sub: en ? '30 min walk' : '30 မိနစ် လမ်းလျှောက်' },
        { d: 4, t: en ? 'Home Upper Pull & Back' : 'အိမ်တွင်း အပေါ်ပိုင်း (ဆွဲအား)', sub: en ? 'Back · Biceps · Posture' : 'ကျော · လက်မောင်းရှေ့ · ခါး', burn: 230, ex: [
          [en ? 'Backpack Bent-over Rows' : 'Backpack Rows (ကျော)', '4 × 12–15'],
          [en ? 'Towel / Table Inverted Rows' : 'Inverted Rows', '3 × 10'],
          [en ? 'Backpack Bicep Curls' : 'Backpack Bicep Curls', '3 × 12–15'],
          [en ? 'Prone Y-T-W Raises' : 'Prone Y-T-W (ပခုံးနောက်/ကျော)', '3 × 12']
        ], tip: en ? 'Squeeze shoulder blades together at the top of every row.' : 'Row ဆွဲတိုင်း ကျောကုန်းရိုးနှစ်ဖက် ကပ်သွားအောင် ညှစ်ပါ။' },
        { d: 5, t: en ? 'Home Conditioning & Core' : 'အိမ်တွင်း Cardio + ဝမ်းဗိုက်', sub: en ? 'HIIT · Abs · Mobility' : 'HIIT · ဝမ်းဗိုက် · သွက်လက်မှု', burn: 290, ex: [
          [en ? 'Jump Squats (or Fast Squats)' : 'Jump Squats', '3 × 12'],
          [en ? 'Mountain Climbers' : 'Mountain Climbers', '4 × 40s'],
          [en ? 'Burpees (Step or Jump)' : 'Burpees', '3 × 10'],
          [en ? 'Russian Twists + Leg Raises' : 'Russian Twists + Leg Raises', '3 × 15']
        ], tip: en ? 'Modify jumps to step-backs if you have knee sensitivity.' : 'ဒူးနာတတ်ရင် မခုန်ဘဲ ခြေလှမ်းကျဲကျဲနဲ့ ပြောင်းကစားနိုင်ပါတယ်။' },
        { d: 6, rest: true, t: en ? 'Light Walk' : 'အပေါ့စား လမ်းလျှောက်', sub: en ? '8,000+ steps' : 'ခြေလှမ်း 8,000+' },
        { d: 7, rest: true, t: en ? 'Full Rest' : 'အပြည့်အဝ အနားယူရက်', sub: en ? 'Sleep 7–8 hrs' : 'အိပ်ရေးဝဝ အိပ်ပါ' }
      ];
    } else {
      days = gym ? [
        { d: 1, t: en ? 'Push (Chest · Shoulders · Triceps)' : 'Push (ရင်အုပ် · ပခုံး · လက်မောင်းနောက်)', sub: en ? 'Pressing strength' : 'တွန်းအား လေ့ကျင့်ခန်း', burn: 320, ex: [
          [en ? 'Barbell / DB Bench Press' : 'Bench Press', '4 × 6–10'],
          [en ? 'Incline Dumbbell Press' : 'Incline DB Press', '3 × 10'],
          [en ? 'Seated Shoulder Press' : 'Shoulder Press', '3 × 10'],
          [en ? 'Lateral Raises' : 'Lateral Raises', '4 × 12–15'],
          [en ? 'Rope Tricep Pushdown' : 'Tricep Pushdown', '3 × 12']
        ], tip: en ? 'PPL + Upper/Lower 5-day split maximizes volume and recovery.' : '5 ရက်ကစားတဲ့အခါ Push/Pull/Legs + Upper/Lower က အကောင်းဆုံးပါ။' },
        { d: 2, t: en ? 'Pull (Back · Biceps · Rear Delt)' : 'Pull (ကျော · လက်မောင်းရှေ့)', sub: en ? 'Pulling thickness & width' : 'ဆွဲအား လေ့ကျင့်ခန်း', burn: 310, ex: [
          [en ? 'Lat Pulldown / Pull-ups' : 'Lat Pulldown / Pull-ups', '4 × 8–10'],
          [en ? 'Chest-Supported / Cable Row' : 'Cable Row', '4 × 10'],
          [en ? 'Face Pulls' : 'Face Pulls', '3 × 15'],
          [en ? 'EZ-Bar / Dumbbell Curl' : 'Bicep Curl', '3 × 10–12'],
          [en ? 'Hammer Curl' : 'Hammer Curl', '3 × 12']
        ], tip: en ? 'Pull with your elbows, not your wrists, to engage your lats.' : 'လက်ကောက်ဝတ်နဲ့ မဆွဲဘဲ တံတောင်ဆစ်ကို နောက်ဆွဲချသလို ကစားမှ ကျောထိပါမယ်။' },
        { d: 3, t: en ? 'Legs (Quads · Hamstrings · Calves)' : 'Legs (ခြေထောက် တစ်ခုလုံး)', sub: en ? 'Lower body power' : 'ပေါင်ရှေ့ · ပေါင်နောက် · ခြေသလုံး', burn: 370, ex: [
          [en ? 'Barbell / Hack Squat' : 'Squat', '4 × 6–10'],
          [en ? 'Romanian Deadlift' : 'Romanian Deadlift', '3 × 8–10'],
          [en ? 'Leg Press' : 'Leg Press', '3 × 12'],
          [en ? 'Lying / Seated Leg Curl' : 'Leg Curl', '3 × 12'],
          [en ? 'Standing Calf Raises' : 'Calf Raises', '4 × 15']
        ], tip: en ? 'Don’t skip leg day—large leg muscles boost overall metabolism.' : 'ခြေထောက်ကြွက်သားက ကြီးလို့ ကယ်လိုရီလောင်ကျွမ်းမှုကို အများကြီး တိုးစေပါတယ်။' },
        { d: 4, rest: true, t: en ? 'Mid-week Recovery' : 'အနားယူရက်', sub: en ? 'Light walk & stretching' : 'လမ်းလျှောက် · အကြောလျှော့' },
        { d: 5, t: en ? 'Upper Body (Pump & Weak Points)' : 'အပေါ်ပိုင်း (အချိုးအစား ပုံသွင်း)', sub: en ? 'Chest · Back · Arms' : 'ရင်အုပ် · ကျော · လက်မောင်း', burn: 300, ex: [
          [en ? 'Incline Machine / Cable Fly' : 'Incline / Cable Fly', '3 × 12'],
          [en ? 'Single-Arm Dumbbell Row' : 'Single-Arm DB Row', '3 × 10 / side'],
          [en ? 'Cable Lateral Raises' : 'Cable Lateral Raises', '4 × 15'],
          [en ? 'Supersets: Bicep + Tricep' : 'Bicep + Tricep Superset', '3 × 12–15']
        ], tip: en ? 'Shorter 60s rest periods for great blood flow and hypertrophy.' : 'တစ်ကျော့ကြား 60 စက္ကန့်လောက်ပဲ နားပြီး ကြွက်သားဖောင်းအောင် ကစားပါ။' },
        { d: 6, t: en ? 'Lower Body + Core & Cardio' : 'အောက်ပိုင်း + ဝမ်းဗိုက် & Cardio', sub: en ? 'Glutes · Abs · Conditioning' : 'တင်ပါး · ဝမ်းဗိုက် · Cardio', burn: 340, ex: [
          [en ? 'Bulgarian Split Squats' : 'Split Squats', '3 × 10 / leg'],
          [en ? 'Hip Thrusts' : 'Hip Thrusts', '3 × 10–12'],
          [en ? 'Hanging Leg Raises' : 'Hanging Leg Raises', '3 × 15'],
          [en ? 'Incline Treadmill / Stairmaster' : 'Incline Treadmill / Bike', c.goal === 'lose' ? '25 min' : '15 min']
        ], tip: en ? 'Stay consistent and log your weights weekly.' : 'အပတ်စဉ် ကိုယ်မနိုင်တဲ့ အလေးချိန်ကို မှတ်ထားပြီး ဖြည်းဖြည်းချင်း တိုးပါ။' },
        { d: 7, rest: true, t: en ? 'Full Rest' : 'အပြည့်အဝ အနားယူရက်', sub: en ? 'Sleep 7–8 hrs' : 'အိပ်ရေးဝဝ အိပ်ပါ' }
      ] : [
        { d: 1, t: en ? 'Home Push (Chest & Shoulders)' : 'အိမ်တွင်း Push (ရင်အုပ် & ပခုံး)', sub: en ? 'Push-up variations' : 'တွန်းအား လေ့ကျင့်ခန်း', burn: 250, ex: [
          [en ? 'Standard Push-ups' : 'Push-ups', '4 × 12–15'],
          [en ? 'Decline Push-ups (Feet on chair)' : 'Decline Push-ups', '3 × 10–12'],
          [en ? 'Pike Push-ups' : 'Pike Push-ups', '3 × 10'],
          [en ? 'Chair Tricep Dips' : 'Chair Dips', '3 × 12–15']
        ], tip: en ? 'Keep core braced and body in a straight line.' : 'ခါးမကော့ဘဲ ဝမ်းဗိုက်တင်းထားပြီး ဒိုက်ထိုးပါ။' },
        { d: 2, t: en ? 'Home Pull (Back & Biceps)' : 'အိမ်တွင်း Pull (ကျော & လက်မောင်း)', sub: en ? 'Backpack & towel rows' : 'ဆွဲအား လေ့ကျင့်ခန်း', burn: 230, ex: [
          [en ? 'Heavy Backpack Rows' : 'Backpack Rows', '4 × 12–15'],
          [en ? 'Inverted Table Rows' : 'Inverted Rows', '3 × 10'],
          [en ? 'Backpack Bicep Curls' : 'Backpack Bicep Curls', '3 × 12–15'],
          [en ? 'Superman Holds' : 'Superman Holds', '3 × 30s']
        ], tip: en ? 'Control every rep smoothly without swinging.' : 'အရှိန်နဲ့ မလွှဲဘဲ ဖြည်းဖြည်းချင်း ထိန်းဆွဲပါ။' },
        { d: 3, t: en ? 'Home Legs & Glutes' : 'အိမ်တွင်း ခြေထောက် & တင်ပါး', sub: en ? 'Single-leg & tempo work' : 'ပေါင် · တင်ပါး · ခြေသလုံး', burn: 280, ex: [
          [en ? 'Bulgarian Split Squats' : 'Split Squats', '4 × 10 / leg'],
          [en ? 'Tempo Bodyweight Squats' : 'Tempo Squats', '4 × 15'],
          [en ? 'Single-Leg Glute Bridges' : 'Glute Bridges', '3 × 15 / leg'],
          [en ? 'Calf Raises on Step' : 'Calf Raises', '4 × 20']
        ], tip: en ? 'Single-leg exercises build serious strength with bodyweight alone.' : 'ခြေတစ်ဖက်တည်း ထိုင်ထတွေက အလေးမပါဘဲ ကြွက်သားအားကောင်းစေပါတယ်။' },
        { d: 4, rest: true, t: en ? 'Active Recovery' : 'အနားယူ / လမ်းလျှောက်', sub: en ? 'Light stretching & walk' : 'အကြောလျှော့ · လမ်းလျှောက်' },
        { d: 5, t: en ? 'Home Upper Circuit' : 'အိမ်တွင်း အပေါ်ပိုင်း Circuit', sub: en ? 'Endurance & Definition' : 'ကြံ့ခိုင်မှု & ပုံသွင်း', burn: 260, ex: [
          [en ? 'Wide Push-ups' : 'Wide Push-ups', '3 × 12'],
          [en ? 'Backpack Rows' : 'Backpack Rows', '3 × 12'],
          [en ? 'Diamond Push-ups' : 'Diamond Push-ups', '3 × 8–10'],
          [en ? 'Plank to Push-up' : 'Plank to Push-up', '3 × 10']
        ], tip: en ? 'Move smoothly between exercises with 45s rest.' : 'လေ့ကျင့်ခန်းတစ်ခုနဲ့တစ်ခု 45 စက္ကန့်နားပြီး ဆက်တိုက်ကစားပါ။' },
        { d: 6, t: en ? 'Home HIIT & Core' : 'အိမ်တွင်း HIIT + ဝမ်းဗိုက်', sub: en ? 'Cardio & Abs' : 'Cardio & ဝမ်းဗိုက်', burn: 300, ex: [
          [en ? 'Burpees' : 'Burpees', '4 × 10'],
          [en ? 'Mountain Climbers' : 'Mountain Climbers', '4 × 40s'],
          [en ? 'Bicycle Crunches' : 'Bicycle Crunches', '3 × 20'],
          [en ? 'Plank Hold' : 'Plank Hold', '3 × 60s']
        ], tip: en ? 'Great finisher to boost weekly calorie burn.' : 'တစ်ပတ်စာ ကယ်လိုရီလောင်ကျွမ်းမှု တိုးဖို့ အကောင်းဆုံးနေ့ပါ။' },
        { d: 7, rest: true, t: en ? 'Full Rest' : 'အပြည့်အဝ အနားယူရက်', sub: en ? 'Sleep 7–8 hrs' : 'အိပ်ရေးဝဝ အိပ်ပါ' }
      ];
    }

    return { freq: freq, dur: dur, focus: focus, days: days };
  }

  function renderWorkoutInner(c) {
    var t = T(), en = S.lang === 'en';
    var wp = workoutPlan(c);
    var dayLbl = en ? 'DAY ' : 'နေ့ ';
    var listHtml = wp.days.map(function (dy, i) {
      var isRest = !!dy.rest;
      var rightTxt = isRest ? t.wkRest : ('~' + fmt(dy.burn) + ' kcal');
      var body = '';
      if (dy.ex && dy.ex.length) {
        body += '<div class="ex-list">' + dy.ex.map(function (e) {
          return '<div class="ex-row"><span>' + e[0] + '</span><b>' + e[1] + '</b></div>';
        }).join('') + '</div>';
      }
      if (dy.tip) {
        body += '<p class="wk-note">' + svg(IC.sparkle, 'ic-sm') + '<span>' + dy.tip + '</span></p>';
      }
      return '<details class="wk-day' + (isRest ? ' rest' : '') + '" style="--i:' + i + '"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><div class="wk-d-left"><span class="wk-pill">' + dayLbl + dy.d + '</span>' +
        '<div class="wk-d-title"><b>' + dy.t + '</b><small>' + dy.sub + '</small></div></div>' +
        '<span class="wk-d-right">' + rightTxt + '</span></summary>' +
        (body ? '<div class="wk-body">' + body + '</div>' : '') +
        '</details>';
    }).join('');

    return '<div class="wk-stats">' +
      '<div class="st"><div class="l">' + svg(IC.calendar, 'ic-sm') + t.wkFreqL + '</div><div class="v">' + wp.freq + '<small>' + (en ? 'days/wk' : 'ရက်/ပတ်') + '</small></div></div>' +
      '<div class="st"><div class="l">' + svg(IC.clock, 'ic-sm') + t.wkDurL + '</div><div class="v">' + wp.dur + '<small>' + (en ? 'min' : 'မိနစ်') + '</small></div></div>' +
      '<div class="st"><div class="l">' + svg(IC.flame, 'ic-sm') + t.wkFocusL + '</div><div class="v" style="font-size:1.08rem;line-height:1.45">' + wp.focus + '</div></div>' +
      '</div><div class="wk-list">' + listHtml + '</div>';
  }

  /* ---------- language rendering ---------- */
  function renderActs() {
    var t = T();
    $('acts').innerHTML = t.acts.map(function (a, i) {
      return '<label class="act"><input type="radio" name="act" value="' + a[0] + '"' + (a[0] === S.act ? ' checked' : '') + '><span class="abox">' +
        '<span class="a-ic" aria-hidden="true">' + svg(ACT_ICS[i] || IC.pulse, 'ic') + '</span>' +
        '<b>' + a[1] + '</b><small>' + a[2] + '</small>' +
        '<span class="a-rad" aria-hidden="true"></span>' +
        '</span></label>';
    }).join('');
  }

  function applyLang() {
    var t = T();
    document.documentElement.lang = S.lang;
    $('hero-h1').innerHTML = t.h1;
    setText($('hero-lead'), t.lead);
    $('hero-points').innerHTML = t.pts.map(function (p) {
      return '<li><span class="pt-ic" aria-hidden="true">' + svg(p[0], 'ic-sm') + '</span><span>' + p[1] + '</span></li>';
    }).join('');
    setText($('est-lbl'), t.est);
    setText($('sexl'), t.sexl);
    setText($('sex-m'), t.sexM);
    setText($('sex-f'), t.sexF);
    setText($('age-lbl'), t.ageLbl);
    setText($('age-unit'), t.ageUnit);
    setText($('h-lbl'), t.hLbl);
    setText($('hu-ft'), t.huFt);
    setText($('w-lbl'), t.wLbl);
    setText($('wu-lb'), t.wuLb);
    setText($('act-lbl'), t.actLbl);
    renderActs();
    setText($('goall'), t.goall);
    setText($('g-keep-t'), t.gKeepT); setText($('g-keep-s'), t.gKeepS);
    setText($('g-gain-t'), t.gGainT); setText($('g-gain-s'), t.gGainS);
    setText($('g-lose-t'), t.gLoseT); setText($('g-lose-s'), t.gLoseS);
    setText($('lockhint-txt'), t.lockHint);
    setText($('p-slow'), t.pSlow);
    setText($('p-fast'), t.pFast);
    setText($('back-txt'), t.back);
    setText($('foot-note'), t.footNote);
    setText($('wz-title'), t.titles[step][0]);
    setText($('wz-sub'), t.titles[step][1]);
    setText($('next-txt'), step === 2 ? t.seeRes : t.next);
    $('next-ic-arrow').hidden = step === 2;
    $('next-ic-check').hidden = step !== 2;
    setText($('pm-title'), t.pmTitle);
    setText($('pm-desc'), t.pmDesc);
    $('pm-steps').innerHTML = t.pmSteps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    setText($('pm-ok-txt'), t.pmOk);
    setText($('sh-title'), t.shTitle);
    setText($('sh-dl-txt'), t.shDl);
    setText($('sh-copy-txt'), t.shCopy);
    setText($('sh-native-txt'), t.shNative);
    updatePwaBtn();
    sync();
    if (!$('results').hidden) showResults();
  }

  /* ---------- wizard ---------- */
  function pct(r) {
    var mn = parseFloat(r.min), mx = parseFloat(r.max), v = parseFloat(r.value);
    r.style.setProperty('--pct', clamp((v - mn) / (mx - mn) * 100, 0, 100) + '%');
  }
  function htxt() {
    var inches = Math.round(S.hcm / 2.54), ft = Math.floor(inches / 12), inn = inches - ft * 12;
    return [ft + '′ ' + inn + '″', Math.round(S.hcm) + ' cm'];
  }

  function sync(skip) {
    var t = T();
    $('age').value = skip === 'age' ? $('age').value : S.age;
    $('age-r').value = S.age; pct($('age-r'));

    var ht = htxt();
    setText($('h-main'), S.hUnit === 'ft' ? ht[0] : ht[1]);
    setText($('h-sub'), S.hUnit === 'ft' ? ht[1] : ht[0]);
    $('h-r').value = Math.round(S.hcm); pct($('h-r'));

    var isKg = S.wUnit === 'kg', r = $('w-r');
    r.min = isKg ? 30 : 66; r.max = isKg ? 150 : 330; r.step = isKg ? 0.5 : 1;
    r.value = isKg ? Math.round(S.wkg * 2) / 2 : Math.round(S.wkg * LB);
    pct(r);
    if (skip !== 'w') $('w').value = isKg ? Math.round(S.wkg * 10) / 10 : Math.round(S.wkg * LB);
    setText($('w-unit'), isKg ? 'kg' : t.wuLb);

    qa('input[name=sex]').forEach(function (e) { e.checked = e.value === S.sex; });
    qa('input[name=hunit]').forEach(function (e) { e.checked = e.value === S.hUnit; });
    qa('input[name=wunit]').forEach(function (e) { e.checked = e.value === S.wUnit; });
    qa('input[name=act]').forEach(function (e) { e.checked = parseFloat(e.value) === S.act; });
    qa('input[name=pace]').forEach(function (e) { e.checked = e.value === S.pace; });

    var c = calc();
    if (c.lock && S.goal === 'lose') { S.goal = 'keep'; c = calc(); }
    qa('input[name=goal]').forEach(function (e) { e.checked = e.value === S.goal; });
    $('goal-lose').disabled = c.lock;
    $('lockhint').hidden = !c.lock;
    $('pace').hidden = S.goal === 'keep';

    var bl = bmiLabel(c.bmi), chip = $('bmi-chip');
    chip.className = 'chip' + (bl[1] ? ' ok' : '');
    chip.innerHTML = svg(bl[1] ? IC.checkCircle : IC.heartPulse, 'ic-sm') + 'BMI <span class="num">' + toDigits(fmt(c.bmi, 1)) + '</span> · ' + bl[0];

    tween($('est'), c.target, 0, 350);
    applyDigits();
    save();
  }

  function showStep(n, dir) {
    var t = T();
    var steps = qa('.step');
    steps.forEach(function (el, i) { el.hidden = i !== n; });
    var el = steps[n];
    el.classList.remove('in-fwd', 'in-back');
    void el.offsetWidth;
    if (!REDUCED) el.classList.add(dir < 0 ? 'in-back' : 'in-fwd');
    step = n;
    qa('#prog button').forEach(function (b, i) {
      b.className = i === n ? 'on' : (i < n ? 'done' : '');
    });
    setText($('wz-step'), 'STEP ' + (n + 1) + ' / 3');
    setText($('wz-title'), t.titles[n][0]);
    setText($('wz-sub'), t.titles[n][1]);
    $('back').hidden = n === 0;
    setText($('next-txt'), n === 2 ? t.seeRes : t.next);
    $('next-ic-arrow').hidden = n === 2;
    $('next-ic-check').hidden = n !== 2;
    applyDigits();
  }

  function nudge(act, d) {
    if (act === 'age') S.age = clamp(S.age + d, 14, 90);
    else if (act === 'h') {
      if (S.hUnit === 'ft') S.hcm = clamp((Math.round(S.hcm / 2.54) + d) * 2.54, 120, 220);
      else S.hcm = clamp(Math.round(S.hcm) + d, 120, 220);
    } else if (act === 'w') {
      var kg = S.wUnit === 'kg';
      var v = kg ? Math.round(S.wkg * 2) / 2 + d * 0.5 : Math.round(S.wkg * LB) + d;
      S.wkg = clamp(kg ? v : v / LB, 30, 250);
    }
    sync();
  }

  /* ---------- results & Custom Meal Builder ---------- */
  function mealHtml(c) {
    var en = S.lang === 'en';
    var meals = [
      { n: en ? 'Breakfast' : 'မနက်စာ', f: 0.25, main: true, ic: IC.sunrise },
      { n: en ? 'Lunch' : 'နေ့လယ်စာ', f: 0.30, main: true, ic: IC.sun },
      { n: en ? 'Afternoon Snack' : 'ညနေ အချိုပွဲ / အဖျော်', f: 0.15, main: false, ic: IC.coffee },
      { n: en ? 'Dinner' : 'ညစာ', f: 0.30, main: true, ic: IC.moon }
    ];
    return meals.map(function (m, i) {
      var k = Math.round(c.target * m.f / 10) * 10;
      var p = c.protein * m.f, cb = c.carbs * m.f, f = c.fat * m.f, tip;
      if (m.main) {
        var bowls = Math.max(1, Math.round(cb * 0.8 / 43 * 2) / 2);
        var rem = Math.max(0, p - bowls * 4);
        var g = Math.min(250, Math.max(80, Math.round(rem / 0.27 / 10) * 10));
        var eggs = Math.max(1, Math.round(g * 0.27 / 6));
        tip = en
          ? ('Rice ' + fmt(bowls, bowls % 1 ? 1 : 0) + ' bowl(s) + chicken or fish ' + g + ' g (or ~' + eggs + ' eggs) + 1–2 cups vegetables. Remaining calories come from cooking oil, soup, and fruit.')
          : ('ထမင်း ' + fmt(bowls, bowls % 1 ? 1 : 0) + ' ပန်းကန် + ကြက်သား သို့ ငါး ' + g + ' g (ကြက်ဥ ' + eggs + ' လုံးနဲ့ အစားထိုးလို့ရ) + ဟင်းသီးဟင်းရွက် 1–2 ပန်းကန်။ ကျန်တဲ့ ကယ်လိုရီကို ဟင်းချက်ဆီ၊ ဟင်းရည်၊ အသီးတွေက ဖြည့်ပေးပါလိမ့်မယ်။');
      } else {
        tip = en
          ? 'Mix & match 1 cup milk, banana, peanuts, boiled beans, or boiled eggs to hit this snack target.'
          : 'နို့ 1 ခွက်၊ ငှက်ပျောသီး၊ မြေပဲ၊ ပဲပြုတ်၊ ကြက်ဥပြုတ် စတာတွေကို ရောရွေးပြီး ဒီပမာဏ ရောက်အောင် စားပါ။';
      }
      return '<details class="meal" style="--i:' + i + '"' + (i === 0 ? ' open' : '') + '><summary><span class="m-head"><span class="ic-badge" aria-hidden="true">' + svg(m.ic, 'ic-sm') + '</span><b>' + m.n + '</b></span><span class="mk2">' + fmt(k) + ' kcal</span></summary>' +
        '<div class="mb"><div class="macs"><span class="mc"><i style="background:var(--protein)"></i>Protein ' + fmt(p) + ' g</span><span class="mc"><i style="background:var(--carb)"></i>Carbs ' + fmt(cb) + ' g</span><span class="mc"><i style="background:var(--fat)"></i>Fat ' + fmt(f) + ' g</span></div><p>' + tip + '</p></div></details>';
    }).join('');
  }

  function tipsFor(c) {
    var en = S.lang === 'en';
    if (c.eff > 0) return en ? [
      'Eat 3 main meals plus 2–3 snacks daily. Smaller, more frequent meals make surplus calories easier.',
      'Increase rice portions and add healthy fats like peanuts, avocado, or milk smoothies.',
      'Do progressive resistance / weight training so extra calories build lean muscle.',
      'Aim for 0.25–0.5 kg gain per week to minimize excess fat gain.'
    ] : [
      'တစ်ရက် 3 နပ်အပြင် အချိုပွဲ 2–3 ခါ ထပ်စားပါ။ တစ်နပ်ချင်း အများကြီး မစားနိုင်ရင် အကြိမ်များများ စားတာ ပိုလွယ်ပါတယ်။',
      'ထမင်းပမာဏ တိုးပါ။ ဟင်းမှာ ဆီအနည်းငယ်၊ မြေပဲ၊ ထောပတ်သီး ထည့်ပါ။ နို့နဲ့ smoothie သောက်ရင် ကယ်လိုရီ လွယ်လွယ်တက်ပါတယ်။',
      'ကြွက်သားအဖြစ် တိုးဖို့ ပေါ့ပေါ့ပါးပါး အားဖြည့်လေ့ကျင့်ခန်း (weight training) လုပ်ပါ။',
      'အပတ်စဉ် 0.25–0.5 kg တက်ရင် ကောင်းပါတယ်။ ဒီထက်မြန်ရင် အဆီပိုတက်နိုင်ပါတယ်။'
    ];
    if (c.eff < 0) return en ? [
      'Hit at least ' + c.protein + ' g protein daily to stay full and preserve muscle mass.',
      'Fill half your plate with vegetables and cut back on deep-fried foods and excess oil.',
      'Avoid extreme starvation diets; losing 0.25–0.5 kg per week is sustainable.',
      'Prioritize 7–8 hours of sleep and consistent daily hydration.'
    ] : [
      'ပရိုတိန်းကို အနည်းဆုံး ' + c.protein + ' g စားပါ။ ဝမ်းဗိုက်ပြည့်ပြီး ကြွက်သား မပျက်ပါဘူး။',
      'ဟင်းသီးဟင်းရွက်ကို တစ်နပ်စီမှာ ပန်းကန်ဝက် ထည့်ပါ။ ဟင်းချက်ဆီနဲ့ ကြော်ထားတာတွေကို လျှော့ပါ။',
      'အစာမစားဘဲ နေတာ၊ အလွန်ကန့်သတ်တာ မလုပ်ပါနဲ့။ အပတ်စဉ် 0.25–0.5 kg ကျရင် လုံလောက်ပါတယ်။',
      'အိပ်ရေးဝဝ အိပ်ပါ၊ ရေလုံလောက်စွာ သောက်ပါ။'
    ];
    return en ? [
      'Eat 3 balanced meals on a consistent schedule; add a light snack if hungry.',
      'Combine rice/carbs, lean protein (meat, fish, eggs, beans), vegetables, and fruit.',
      'Weigh yourself once a week in the morning under similar conditions.',
      'Fluctuations of 1–2 lb per week are normal water balance.'
    ] : [
      'တစ်ရက် 3 နပ်ကို အချိန်မှန်မှန် စားပါ။ ဝမ်းဗိုက်ဆာရင် အချိုပွဲ ထပ်စားပါ။',
      'ထမင်း၊ အသား/ငါး/ပဲ၊ ဟင်းသီးဟင်းရွက်၊ အသီးအနှံ ညီမျှစွာ ပါအောင် စားပါ။',
      'ကိုယ်အလေးချိန်ကို အပတ်စဉ် နံနက်ခင်း အချိန်တူတူ ချိန်ပါ။ 2–3 ပတ်ကြာ မပြောင်းရင် ဒီဂဏန်းက မှန်ပါတယ်။',
      'အပတ်စဉ် ပေါင် 1–2 ခန့်ထက် ပိုမပြောင်းရင် ပုံမှန်ပါပဲ။'
    ];
  }

  function foodHtml() {
    var en = S.lang === 'en';
    return FOODS.map(function (r) {
      var id = r[0];
      var name = en ? r[2] : r[1];
      var srv = en ? r[4] : r[3];
      var qty = S.meal[id] || 0;
      var searchKeys = (r[1] + ' ' + r[2]).toLowerCase();
      var icPath = FOOD_ICS[id] || IC.utensils;
      return '<div class="fr' + (qty > 0 ? ' picked' : '') + '" data-id="' + id + '" data-n="' + searchKeys + '">' +
        '<span class="f-ic" aria-hidden="true">' + svg(icPath, 'ic') + '</span>' +
        '<b>' + name + '</b><small>' + srv + '</small>' +
        '<div class="mm"><span><i style="background:var(--protein)"></i>Protein ' + r[6] + '</span><span><i style="background:var(--carb)"></i>Carbs ' + r[7] + '</span><span><i style="background:var(--fat)"></i>Fat ' + r[8] + '</span></div>' +
        '<div class="fr-act"><div class="kc">' + r[5] + '<small>KCAL</small></div>' +
        '<div class="qty-ctl">' +
        '<button type="button" class="q-btn" data-fid="' + id + '" data-d="-0.5" aria-label="Decrease">−</button>' +
        '<span class="q-val' + (qty > 0 ? ' on' : '') + '" id="qv-' + id + '">' + fmt(qty, qty % 1 ? 1 : 0) + '</span>' +
        '<button type="button" class="q-btn" data-fid="' + id + '" data-d="0.5" aria-label="Increase">+</button>' +
        '</div></div></div>';
    }).join('');
  }

  function updateMealBuilder() {
    var t = T(), c = calc();
    var totK = 0, totP = 0, totC = 0, totF = 0, hasAny = false;
    FOODS.forEach(function (r) {
      var q = S.meal[r[0]] || 0;
      if (q > 0) {
        hasAny = true;
        totK += r[5] * q;
        totP += r[6] * q;
        totC += r[7] * q;
        totF += r[8] * q;
      }
      var qEl = $('qv-' + r[0]);
      if (qEl) {
        qEl.textContent = toDigits(fmt(q, q % 1 ? 1 : 0));
        qEl.classList.toggle('on', q > 0);
        var row = qEl.closest('.fr');
        if (row) row.classList.toggle('picked', q > 0);
      }
    });

    var kEl = $('mb-k-cur');
    if (!kEl) return;
    kEl.textContent = toDigits(fmt(Math.round(totK)));
    $('mb-k-tgt').textContent = toDigits(fmt(c.target));

    var diff = c.target - Math.round(totK);
    var pctK = c.target > 0 ? Math.min(100, Math.round(totK / c.target * 100)) : 0;
    var remText = diff >= 0
      ? (t.mbRem + ': ' + toDigits(fmt(diff)) + ' kcal (' + toDigits(pctK) + '%)')
      : (t.mbOver + ': +' + toDigits(fmt(Math.abs(diff))) + ' kcal');
    setText($('mb-rem'), remText);

    var bar = $('mb-k-bar');
    if (bar) {
      bar.style.width = pctK + '%';
      bar.classList.toggle('over', diff < 0);
    }

    var pPct = c.protein > 0 ? Math.min(100, Math.round(totP / c.protein * 100)) : 0;
    var cPct = c.carbs > 0 ? Math.min(100, Math.round(totC / c.carbs * 100)) : 0;
    var fPct = c.fat > 0 ? Math.min(100, Math.round(totF / c.fat * 100)) : 0;

    $('mb-p-v').textContent = toDigits(fmt(Math.round(totP))) + ' / ' + toDigits(fmt(c.protein)) + 'g';
    $('mb-c-v').textContent = toDigits(fmt(Math.round(totC))) + ' / ' + toDigits(fmt(c.carbs)) + 'g';
    $('mb-f-v').textContent = toDigits(fmt(Math.round(totF))) + ' / ' + toDigits(fmt(c.fat)) + 'g';
    $('mb-p-b').style.width = pPct + '%';
    $('mb-c-b').style.width = cPct + '%';
    $('mb-f-b').style.width = fPct + '%';

    var clr = $('mb-clear');
    if (clr) clr.disabled = !hasAny;
    save();
  }

  function showResults() {
    var t = T(), en = S.lang === 'en';
    var c = calc();
    var ht = htxt();
    var isKg = S.wUnit === 'kg';
    var wtxt = isKg ? fmt(Math.round(S.wkg * 10) / 10, 1) + ' kg' : fmt(Math.round(S.wkg * LB)) + ' ' + t.wuLb;
    var bl = bmiLabel(c.bmi);
    var pos = (clamp(c.bmi, 14, 36) - 14) / 22 * 100;
    var tick = function (v) { return '<span style="left:' + ((v - 14) / 22 * 100).toFixed(2) + '%">' + v + '</span>'; };
    var rate = Math.abs(c.eff) * 7 / 7700;
    var whoColors = ['var(--g1)', 'var(--g2)', 'var(--g3)', 'var(--g4)'];
    var tabIcs = [IC.pie, IC.heartPulse, IC.utensils, IC.sliders, IC.dumbbell];

    var rateLine = c.eff !== 0
      ? (en
          ? ('Goal adjustment: ' + (c.eff > 0 ? '+' : '−') + fmt(Math.abs(c.eff)) + ' kcal/day (~' + fmt(rate, 2) + ' kg/week ' + (c.eff > 0 ? 'gain' : 'loss') + ').')
          : ('ရည်ရွယ်ချက်အရ ' + (c.eff > 0 ? '+' : '−') + fmt(Math.abs(c.eff)) + ' kcal ဖြစ်လို့ အပတ်စဉ် ' + fmt(rate, 2) + ' kg ခန့် ' + (c.eff > 0 ? 'တိုး' : 'ကျ') + 'လာနိုင်ပါတယ်။'))
      : t.keepRate;

    var html =
      '<div class="rh"><div class="who">' +
      '<span class="tag">' + svg(IC.user, 'ic-sm') + (S.sex === 'm' ? t.sexM : t.sexF) + '</span>' +
      '<span class="tag">' + svg(IC.calendar, 'ic-sm') + S.age + ' ' + t.ageUnit + '</span>' +
      '<span class="tag">' + svg(IC.ruler, 'ic-sm') + (S.hUnit === 'ft' ? ht[0] : ht[1]) + '</span>' +
      '<span class="tag">' + svg(IC.scale, 'ic-sm') + wtxt + '</span></div>' +
      '<div class="rh-acts">' +
      '<button type="button" class="btn sm2 acc" id="share-btn">' + svg(IC.share, 'ic-sm') + '<span>' + t.shareBtn + '</span></button>' +
      '<button type="button" class="btn ghost sm2" id="edit">' + svg(IC.edit, 'ic-sm') + '<span>' + t.edit + '</span></button>' +
      '</div></div>' +
      c.notes.map(function (tx) { return '<div class="note">' + svg(IC.alert, 'ic') + '<span>' + tx + '</span></div>'; }).join('') +
      '<div class="tabs" role="tablist" aria-label="Results">' +
      t.tabs.map(function (tb, i) {
        return '<button type="button" class="tab" role="tab" id="tab' + i + '" aria-controls="tp' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + svg(tabIcs[i], 'ic-sm') + '<span>' + tb + '</span></button>';
      }).join('') + '</div>' +

      '<div class="card tp" role="tabpanel" id="tp0" aria-labelledby="tab0"><div class="sum">' +
      '<div class="donut-w"><svg class="donut" viewBox="0 0 200 200" role="img" aria-label="Protein ' + c.pcP + '% Carbs ' + c.pcC + '% Fat ' + c.pcF + '%"><circle class="track" cx="100" cy="100" r="84"/>' +
      '<circle class="arc" data-s="' + c.pcP + '" stroke="var(--protein)" cx="100" cy="100" r="84"/><circle class="arc" data-s="' + c.pcC + '" stroke="var(--carb)" cx="100" cy="100" r="84"/><circle class="arc" data-s="' + c.pcF + '" stroke="var(--fat)" cx="100" cy="100" r="84"/></svg>' +
      '<div class="dc"><b data-count="' + c.target + '">' + fmt(c.target) + '</b><small>' + t.kcalDay + '</small></div></div>' +
      '<div class="legend">' +
      '<div class="lg"><i style="background:var(--protein)"></i><span class="ic-badge teal" aria-hidden="true">' + svg(IC.egg, 'ic-sm') + '</span><span>' + t.pName + '<small>' + t.pSub + '</small></span><span><b data-count="' + c.protein + '">' + c.protein + '</b> g<em>' + c.pcP + '%</em></span></div>' +
      '<div class="lg"><i style="background:var(--carb)"></i><span class="ic-badge" aria-hidden="true">' + svg(IC.wheat, 'ic-sm') + '</span><span>' + t.cName + '<small>' + t.cSub + '</small></span><span><b data-count="' + c.carbs + '">' + c.carbs + '</b> g<em>' + c.pcC + '%</em></span></div>' +
      '<div class="lg"><i style="background:var(--fat)"></i><span class="ic-badge coral" aria-hidden="true">' + svg(IC.droplet, 'ic-sm') + '</span><span>' + t.fName + '<small>' + t.fSub + '</small></span><span><b data-count="' + c.fat + '">' + c.fat + '</b> g<em>' + c.pcF + '%</em></span></div></div></div>' +
      '<div class="stats">' +
      '<div class="st"><div class="l">' + svg(IC.flame, 'ic-sm') + t.tdeeL + '</div><div class="v">' + fmt(c.tdeeR) + '<small>kcal</small></div></div>' +
      '<div class="st"><div class="l">' + svg(IC.heartPulse, 'ic-sm') + t.bmrL + '</div><div class="v">' + fmt(c.bmr) + '<small>kcal</small></div></div>' +
      '<div class="st"><div class="l">' + svg(IC.droplet, 'ic-sm') + t.waterL + '</div><div class="v">' + fmt(c.water, 1) + '<small>' + t.liter + '</small></div></div>' +
      '<div class="st"><div class="l">' + svg(IC.leaf, 'ic-sm') + t.fiberL + '</div><div class="v">' + fmt(c.fiber) + '<small>g</small></div></div></div>' +
      '<p class="rate">' + svg(IC.info, 'ic-sm') + '<span>' + rateLine + '</span></p>' +
      '</div>' +

      '<div class="card tp" role="tabpanel" id="tp1" aria-labelledby="tab1" hidden><h3>' + svg(IC.scale, 'ic') + '<span>BMI (WHO Standard)</span></h3>' +
      '<div class="bmi-top"><span class="bmi-v">' + fmt(c.bmi, 1) + '</span><span class="chip' + (bl[1] ? ' ok' : '') + '">' + svg(bl[1] ? IC.checkCircle : IC.heartPulse, 'ic-sm') + bl[0] + '</span></div>' +
      '<div class="gw" role="img" aria-label="BMI ' + fmt(c.bmi, 1) + '"><div class="gauge"><i style="flex:4.5;background:var(--g1)"></i><i style="flex:6.5;background:var(--g2)"></i><i style="flex:5;background:var(--g3)"></i><i style="flex:6;background:var(--g4)"></i></div><div class="mk" data-pos="' + pos.toFixed(1) + '"></div></div>' +
      '<div class="ticks">' + tick(18.5) + tick(25) + tick(30) + '</div>' +
      '<div class="rng"><span>' + svg(IC.checkCircle, 'ic-sm') + t.healthyRng + '</span><b>' + fmt(c.lo, 1) + '–' + fmt(c.hi, 1) + ' kg (' + fmt(c.lo * LB) + '–' + fmt(c.hi * LB) + ' ' + t.wuLb + ')</b></div>' +
      '<div class="who-tbl"><div class="wt-h">' + svg(IC.globe, 'ic-sm') + t.whoTitle + '</div>' +
      t.whoRows.map(function (wr, idx) {
        return '<div class="who-row' + (bl[2] === idx ? ' active' : '') + '"><span><i style="background:' + whoColors[idx] + '"></i>' + wr[0] + '</span><b>' + wr[1] + '</b></div>';
      }).join('') +
      '</div>' +
      '<p class="hint" style="margin-top:10px">' + svg(IC.info, 'ic-sm') + '<span>' + t.whoNote + '</span></p>' +
      '<ul class="tips">' + tipsFor(c).map(function (tx) { return '<li>' + svg(IC.sparkle, 'ic-sm tip-ic') + '<span>' + tx + '</span></li>'; }).join('') + '</ul></div>' +

      '<div class="card tp" role="tabpanel" id="tp2" aria-labelledby="tab2" hidden><h3>' + svg(IC.utensils, 'ic') + '<span>' + t.mealTitle + '</span></h3><p class="hint">' + t.mealHint + '</p><div class="tl">' + mealHtml(c) + '</div></div>' +

      '<div class="card tp" role="tabpanel" id="tp3" aria-labelledby="tab3" hidden><h3>' + svg(IC.sliders, 'ic') + '<span>' + t.foodTitle + '</span></h3><p class="hint">' + t.foodHint + '</p>' +
      '<div class="mb-hud">' +
        '<div class="mb-top"><span class="mb-title">' + svg(IC.sparkle, 'ic') + t.mbTitle + '</span><button type="button" class="mb-clr" id="mb-clear">' + svg(IC.trash, 'ic-sm') + '<span>' + t.mbClear + '</span></button></div>' +
        '<div class="mb-kcal-row"><div class="mb-kcal-main"><b id="mb-k-cur">0</b> / <span id="mb-k-tgt">' + fmt(c.target) + '</span> kcal</div><span class="mb-kcal-rem" id="mb-rem"></span></div>' +
        '<div class="mb-bar"><i id="mb-k-bar"></i></div>' +
        '<div class="mb-macs">' +
          '<div class="mb-m"><div class="mb-m-h"><span>Protein</span><span class="mb-m-v" id="mb-p-v">0 / ' + c.protein + 'g</span></div><div class="mb-m-bar"><i id="mb-p-b" style="background:var(--protein)"></i></div></div>' +
          '<div class="mb-m"><div class="mb-m-h"><span>Carbs</span><span class="mb-m-v" id="mb-c-v">0 / ' + c.carbs + 'g</span></div><div class="mb-m-bar"><i id="mb-c-b" style="background:var(--carb)"></i></div></div>' +
          '<div class="mb-m"><div class="mb-m-h"><span>Fat</span><span class="mb-m-v" id="mb-f-v">0 / ' + c.fat + 'g</span></div><div class="mb-m-bar"><i id="mb-f-b" style="background:var(--fat)"></i></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="srch-w">' + svg(IC.search, 'ic srch-ic') + '<input class="srch" id="srch" type="search" placeholder="' + t.srchPh + '" aria-label="' + t.srchPh + '"></div>' +
      '<div class="fl" id="fl">' + foodHtml() + '</div><p class="empty" id="fempty" hidden>' + t.empty + '</p></div>' +

      '<div class="card tp" role="tabpanel" id="tp4" aria-labelledby="tab4" hidden>' +
        '<div class="wk-head"><h3>' + svg(IC.dumbbell, 'ic') + '<span>' + t.wkTitle + '</span></h3>' +
        '<div class="seg sm" role="radiogroup" aria-label="Workout mode" id="wmode">' +
          '<label><input type="radio" name="wmode" value="gym"' + (S.wmode === 'gym' ? ' checked' : '') + '><span>' + svg(IC.dumbbell, 'ic-sm') + t.wkGym + '</span></label>' +
          '<label><input type="radio" name="wmode" value="home"' + (S.wmode === 'home' ? ' checked' : '') + '><span>' + svg(IC.home, 'ic-sm') + t.wkHome + '</span></label>' +
        '</div></div>' +
        '<div id="wk-body">' + renderWorkoutInner(c) + '</div>' +
      '</div>' +

      '<details class="info"><summary>' + svg(IC.info, 'ic') + '<span>' + t.infoSum + '</span></summary>' +
      t.infoP.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</details>';

    var res = $('results');
    $('intro').hidden = true;
    res.hidden = false;
    res.innerHTML = html;
    res.style.animation = 'none'; void res.offsetWidth; res.style.animation = '';
    bindResults();
    applyDigits();
    updateMealBuilder();
    animateResults();
    window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
  }

  function animateResults() {
    var C = 2 * Math.PI * 84, start = 0;
    qa('#results .arc').forEach(function (a) {
      var share = parseFloat(a.dataset.s), len = share / 100 * C;
      a.style.strokeDashoffset = String(-start);
      a.style.strokeDasharray = '0 ' + C;
      var dash = Math.max(0, len - 4) + ' ' + C;
      (function (el, d) { requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.strokeDasharray = d; }); }); })(a, dash);
      start += len;
    });
    qa('#results [data-count]').forEach(function (el) {
      var t = parseFloat(el.dataset.count);
      el._cur = REDUCED ? t : 0;
      if (REDUCED) { el.textContent = nf(t, 0); return; }
      tween(el, t, 0, 1000);
    });
  }

  function animateGauge() {
    var m = $('results').querySelector('.mk');
    if (!m) return;
    m.style.left = '0%';
    void m.offsetWidth;
    requestAnimationFrame(function () { m.style.left = m.dataset.pos + '%'; });
  }

  function selectTab(i, focus) {
    var tabs = qa('#results .tab'), panels = qa('#results .tp');
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    panels.forEach(function (p, j) {
      p.hidden = j !== i;
      p.classList.remove('enter');
      if (j === i) { void p.offsetWidth; p.classList.add('enter'); }
    });
    if (focus) tabs[i].focus();
    if (i === 1) animateGauge();
    if (i === 3) updateMealBuilder();
    applyDigits();
  }

  function bindResults() {
    var tabs = qa('#results .tab');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k === 'ArrowRight') { e.preventDefault(); selectTab((i + 1) % tabs.length, true); }
        else if (k === 'ArrowLeft') { e.preventDefault(); selectTab((i + tabs.length - 1) % tabs.length, true); }
      });
    });
    var editBtn = $('edit');
    if (editBtn) {
      editBtn.addEventListener('click', function () {
        $('results').hidden = true;
        $('intro').hidden = false;
        showStep(0, -1);
        window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
      });
    }
    var shareBtn = $('share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', openShareModal);
    }
    var srch = $('srch');
    if (srch) {
      srch.addEventListener('input', function () {
        var v = this.value.trim().toLowerCase(), shown = 0;
        qa('#fl .fr').forEach(function (r) {
          var ok = !v || r.dataset.n.toLowerCase().indexOf(v) !== -1;
          r.hidden = !ok;
          if (ok) shown++;
        });
        $('fempty').hidden = shown > 0;
      });
    }
    var fl = $('fl');
    if (fl) {
      fl.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.q-btn') : null;
        if (!b) return;
        var id = b.dataset.fid;
        var d = parseFloat(b.dataset.d);
        var cur = S.meal[id] || 0;
        var next = Math.max(0, Math.min(20, Math.round((cur + d) * 2) / 2));
        if (next === 0) delete S.meal[id]; else S.meal[id] = next;
        updateMealBuilder();
      });
    }
    var clr = $('mb-clear');
    if (clr) {
      clr.addEventListener('click', function () {
        S.meal = {};
        updateMealBuilder();
      });
    }
    var wm = $('wmode');
    if (wm) {
      wm.addEventListener('change', function (e) {
        S.wmode = e.target.value;
        var wb = $('wk-body');
        if (wb) {
          wb.innerHTML = renderWorkoutInner(calc());
          applyDigits();
        }
        save();
      });
    }
  }

  /* ---------- persistence and theme ---------- */
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      Object.keys(S).forEach(function (k) {
        if (k === 'meal' && o.meal && typeof o.meal === 'object') { S.meal = o.meal; return; }
        if (o[k] !== undefined && typeof o[k] === typeof S[k]) S[k] = o[k];
      });
      S.age = clamp(S.age, 14, 90);
      S.hcm = clamp(S.hcm, 120, 220);
      S.wkg = clamp(S.wkg, 30, 250);
      if (S.lang !== 'my' && S.lang !== 'en') S.lang = 'my';
      if (S.wmode !== 'gym' && S.wmode !== 'home') S.wmode = 'gym';
    } catch (e) {}
  }
  function applyTheme() {
    if (S.theme) document.documentElement.setAttribute('data-theme', S.theme);
    var isLight = S.theme === 'light' || (!S.theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
    var sun = $('theme-ic-sun'), moon = $('theme-ic-moon');
    if (sun && moon) {
      sun.hidden = isLight;
      moon.hidden = !isLight;
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = isLight ? '#EDF0F5' : '#090B10';
    }
  }

  /* ---------- wiring ---------- */
  var form = $('wf');
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.sb') : null;
    if (b) nudge(b.dataset.act, parseInt(b.dataset.d, 10));
  });
  form.addEventListener('input', function (e) {
    var id = e.target.id, v = parseFloat(e.target.value);
    if (id === 'age') { if (v >= 14 && v <= 90) { S.age = Math.round(v); sync('age'); } }
    else if (id === 'age-r') { S.age = v; sync(); }
    else if (id === 'h-r') { S.hcm = v; sync(); }
    else if (id === 'w') {
      var kg = S.wUnit === 'kg' ? v : v / LB;
      if (kg >= 30 && kg <= 250) { S.wkg = kg; sync('w'); }
    } else if (id === 'w-r') { S.wkg = S.wUnit === 'kg' ? v : v / LB; sync(); }
  });
  form.addEventListener('change', function (e) {
    var t = e.target, n = t.name, id = t.id;
    if (id === 'age' || id === 'w') { sync(); return; }
    if (n === 'sex') S.sex = t.value;
    else if (n === 'hunit') S.hUnit = t.value;
    else if (n === 'wunit') S.wUnit = t.value;
    else if (n === 'act') S.act = parseFloat(t.value);
    else if (n === 'goal') S.goal = t.value;
    else if (n === 'pace') S.pace = t.value;
    sync();
  });

  $('next').addEventListener('click', function () {
    if (step < 2) showStep(step + 1, 1); else showResults();
  });
  $('back').addEventListener('click', function () {
    if (step > 0) showStep(step - 1, -1);
  });
  $('prog').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button[data-go]') : null;
    if (!b) return;
    var n = parseInt(b.dataset.go, 10);
    if (n !== step) showStep(n, n > step ? 1 : -1);
  });

  $('digits').addEventListener('change', function (e) {
    S.digits = e.target.value;
    qa('[data-count]').forEach(function (el) {
      var t = parseFloat(el.dataset.count);
      if (isFinite(t)) el.textContent = nf(t, 0);
    });
    sync();
    applyDigits();
    if (!$('results').hidden) updateMealBuilder();
    save();
  });

  $('lang').addEventListener('change', function (e) {
    S.lang = e.target.value;
    applyLang();
    save();
  });

  $('theme').addEventListener('click', function () {
    var cur = S.theme || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    S.theme = cur === 'dark' ? 'light' : 'dark';
    applyTheme();
    save();
  });

  $('pwa-install').addEventListener('click', function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () {
        deferredPrompt = null;
        updatePwaBtn();
      });
    } else {
      $('pwa-modal').hidden = false;
    }
  });
  $('pm-ok').addEventListener('click', function () { $('pwa-modal').hidden = true; });
  $('pwa-modal').addEventListener('click', function (e) {
    if (e.target === $('pwa-modal')) $('pwa-modal').hidden = true;
  });

  /* Share modal events */
  $('sh-x').addEventListener('click', function () { $('share-modal').hidden = true; });
  $('share-modal').addEventListener('click', function (e) {
    if (e.target === $('share-modal')) $('share-modal').hidden = true;
  });
  $('sh-dl').addEventListener('click', function () {
    var cv = $('sh-canvas');
    if (!cv) return;
    var a = document.createElement('a');
    a.download = 'geekfit-summary.png';
    a.href = cv.toDataURL('image/png');
    a.click();
    setText($('sh-msg'), T().shSaved);
  });
  $('sh-copy').addEventListener('click', function () {
    var txt = buildShareText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        setText($('sh-msg'), T().shCopied);
      }).catch(function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); setText($('sh-msg'), T().shCopied); } catch (e) {}
      document.body.removeChild(ta);
    }
  });
  $('sh-native').addEventListener('click', function () {
    var cv = $('sh-canvas');
    if (!cv || !navigator.share) return;
    cv.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], 'geekfit-summary.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'Geek Fitness Center', text: buildShareText() }).catch(function () {});
      } else {
        navigator.share({ title: 'Geek Fitness Center', text: buildShareText() }).catch(function () {});
      }
    }, 'image/png');
  });

  /* ---------- Unified Social Auth (Google + Telegram) ---------- */
  var authUser = null;
  var gsiInitialized = false;
  var tgRendered = false;

  function isGoogleReady() {
    var cid = APP_CONFIG.GOOGLE_CLIENT_ID;
    return !!(cid && cid.indexOf('.apps.googleusercontent.com') > 0 && cid.indexOf('YOUR_GOOGLE_CLIENT_ID') === -1);
  }

  function isTelegramReady() {
    var bot = APP_CONFIG.TELEGRAM_BOT_USERNAME;
    return !!(bot && bot.indexOf('YOUR_TELEGRAM_BOT_USERNAME') === -1 && /^[A-Za-z0-9_]{5,}$/.test(bot));
  }

  function parseJwt(token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  }

  function loadAuth() {
    try {
      var raw = localStorage.getItem(AUTH_KEY);
      if (raw) {
        var u = JSON.parse(raw);
        if (u && u.name) authUser = u;
      }
    } catch (e) {}
  }

  function saveAuth(u) {
    authUser = u;
    try {
      if (u) localStorage.setItem(AUTH_KEY, JSON.stringify(u));
      else localStorage.removeItem(AUTH_KEY);
    } catch (e) {}
  }

  function handleGoogleCredential(response) {
    try {
      var p = parseJwt(response.credential);
      saveAuth({
        provider: 'Google',
        name: p.name || p.email,
        subLabel: p.email || '',
        picture: p.picture || ''
      });
      updateAuthUI();
      var st = $('auth-status');
      if (st) { st.classList.remove('err'); setText(st, T().authSignedInMsg); }
    } catch (e) {}
  }

  window.onTelegramAuth = function (user) {
    if (!user) return;
    var fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username || 'Telegram User';
    saveAuth({
      provider: 'Telegram',
      name: fullName,
      subLabel: user.username ? ('@' + user.username) : ('ID: ' + user.id),
      picture: user.photo_url || ''
    });
    updateAuthUI();
    var st = $('auth-status');
    if (st) { st.classList.remove('err'); setText(st, T().authSignedInMsg); }
  };

  function renderAuthButtons() {
    var gWrap = $('gsi-btn-wrap');
    var gFb = $('google-fallback-btn');
    var tWrap = $('tg-btn-wrap');
    var tFb = $('tg-fallback-btn');
    if (!gWrap || !gFb || !tWrap || !tFb) return;

    if (isGoogleReady() && window.google && window.google.accounts && window.google.accounts.id) {
      gFb.hidden = true;
      gWrap.hidden = false;
      if (!gsiInitialized) {
        window.google.accounts.id.initialize({
          client_id: APP_CONFIG.GOOGLE_CLIENT_ID,
          callback: handleGoogleCredential
        });
        gsiInitialized = true;
      }
      gWrap.innerHTML = '';
      var isLight = S.theme === 'light' || (!S.theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
      window.google.accounts.id.renderButton(gWrap, {
        theme: isLight ? 'outline' : 'filled_black',
        size: 'large',
        shape: 'pill',
        width: 280
      });
    } else {
      gWrap.hidden = true;
      gFb.hidden = false;
    }

    if (isTelegramReady()) {
      tFb.hidden = true;
      tWrap.hidden = false;
      if (!tgRendered) {
        tWrap.innerHTML = '';
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://telegram.org/js/telegram-widget.js?22';
        s.setAttribute('data-telegram-login', APP_CONFIG.TELEGRAM_BOT_USERNAME);
        s.setAttribute('data-size', 'large');
        s.setAttribute('data-radius', '20');
        s.setAttribute('data-onauth', 'onTelegramAuth(user)');
        s.setAttribute('data-request-access', 'write');
        tWrap.appendChild(s);
        tgRendered = true;
      }
    } else {
      tWrap.hidden = true;
      tFb.hidden = false;
    }
  }

  function updateAuthUI() {
    var t = T();
    var btn = $('auth-btn');
    var gIc = $('auth-g-ic');
    var av = $('auth-av');
    var lbl = $('auth-lbl');
    if (btn && gIc && av && lbl) {
      if (authUser) {
        btn.classList.add('signed');
        gIc.hidden = true;
        if (authUser.picture) {
          av.src = authUser.picture;
          av.hidden = false;
        } else {
          av.hidden = true;
        }
        var first = (authUser.name || 'User').split(' ')[0];
        setText(lbl, first);
      } else {
        btn.classList.remove('signed');
        gIc.hidden = false;
        av.hidden = true;
        setText(lbl, t.authBtn);
      }
    }
    setText($('auth-title'), t.authTitle);
    setText($('auth-desc'), t.authDesc);
    setText($('auth-signout-txt'), t.authSignout);

    var inBox = $('auth-signed-in');
    var outBox = $('auth-signed-out');
    if (inBox && outBox) {
      if (authUser) {
        inBox.hidden = false;
        outBox.hidden = true;
        var avLg = $('auth-av-lg');
        if (avLg) avLg.src = authUser.picture || '';
        setText($('auth-user-name'), authUser.name || '');
        setText($('auth-user-email'), authUser.subLabel || '');
        setText($('auth-user-prov'), authUser.provider || '');
      } else {
        inBox.hidden = true;
        outBox.hidden = false;
        if (!$('auth-modal').hidden) renderAuthButtons();
      }
    }
  }

  $('auth-btn').addEventListener('click', function () {
    var st = $('auth-status');
    if (st) { st.classList.remove('err'); setText(st, ''); }
    $('auth-modal').hidden = false;
    updateAuthUI();
    if (!authUser) renderAuthButtons();
  });
  $('auth-x').addEventListener('click', function () { $('auth-modal').hidden = true; });
  $('auth-modal').addEventListener('click', function (e) {
    if (e.target === $('auth-modal')) $('auth-modal').hidden = true;
  });
  $('auth-signout').addEventListener('click', function () {
    saveAuth(null);
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try { window.google.accounts.id.disableAutoSelect(); } catch (e) {}
    }
    updateAuthUI();
    var st = $('auth-status');
    if (st) { st.classList.remove('err'); setText(st, T().authSignedOutMsg); }
  });
  $('google-fallback-btn').addEventListener('click', function () {
    var st = $('auth-status');
    if (st) { st.classList.add('err'); setText(st, isGoogleReady() ? T().authOffline : T().authNeedSetup); }
  });
  $('tg-fallback-btn').addEventListener('click', function () {
    var st = $('auth-status');
    if (st) { st.classList.add('err'); setText(st, isTelegramReady() ? T().authOffline : T().authNeedSetup); }
  });

  /* ---------- Premium button micro-interactions ---------- */
  function initButtonMotion() {
    if (REDUCED) return;
    document.addEventListener('pointerdown', function (e) {
      var btn = e.target.closest && e.target.closest('button');
      if (!btn || btn.disabled || btn.matches('.gsi-material-button')) return;
      var r = btn.getBoundingClientRect();
      var wave = document.createElement('span');
      wave.className = 'ripple';
      wave.style.left = (e.clientX - r.left) + 'px';
      wave.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(wave);
      window.setTimeout(function () { if (wave.parentNode) wave.parentNode.removeChild(wave); }, 650);
    }, { passive: true });
  }

  initButtonMotion();
  loadAuth();
  load();
  applyTheme();
  qa('input[name=digits]').forEach(function (e) { e.checked = e.value === S.digits; });
  qa('input[name=lang]').forEach(function (e) { e.checked = e.value === S.lang; });
  applyLang();
  showStep(0, 1);
  qa('.step')[0].classList.remove('in-fwd');
  applyDigits();
})();
