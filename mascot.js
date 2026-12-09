
# Файл 2 — index.html

```html
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#150d33">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Космо-Азбука">
<title>Космо-Азбука — Ариана и Космо-Кот</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap&subset=cyrillic" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script>
tailwind.config = {
  theme: { extend: {
    colors: {
      space:'#150d33', nebula:'#2b1a5e', plum:'#4a2a8a',
      star:'#ffd166', amber:'#ffb703', coral:'#ff5d8f',
      rocket:'#e63946', sky:'#2f6df6', mint:'#2fb344',
      cream:'#fff8ec', ink:'#33224a', info:'#4cc9f0',
      success:'#3ddc84', danger:'#ff4d6d'
    },
    fontFamily: { nunito:['Nunito','system-ui','sans-serif'] }
  }}
};
</script>
<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
<style>
  :root{ --topbar:64px; --zone:#ffb703; }
  *{ -webkit-tap-highlight-color:transparent; -webkit-touch-callout:none; }
  html,body{ height:100%; overflow:hidden; }
  body{ font-family:'Nunito',system-ui,sans-serif; background:#150d33; color:#fff8ec;
    user-select:none; -webkit-user-select:none; touch-action:manipulation; }
  /* ---- фон: сетка-градиент + аврора + зерно ---- */
  .aurora{ position:fixed; border-radius:50%; filter:blur(70px); opacity:.5; z-index:0; pointer-events:none; }
  #au1{ width:60vmax;height:60vmax; left:-20vmax; top:-25vmax;
    background:radial-gradient(circle,#4a2a8a 0%,#2b1a5e 45%,transparent 70%); animation:drift1 26s ease-in-out infinite alternate; }
  #au2{ width:50vmax;height:50vmax; right:-18vmax; top:20vh;
    background:radial-gradient(circle,#7a1e5c 0%,#3b1670 50%,transparent 72%); animation:drift2 32s ease-in-out infinite alternate; }
  #au3{ width:46vmax;height:46vmax; left:8vw; bottom:-24vmax;
    background:radial-gradient(circle,#0e4d64 0%,#1b2a6e 55%,transparent 75%); animation:drift1 38s ease-in-out infinite alternate-reverse; }
  @keyframes drift1{ from{transform:translate(0,0) scale(1)} to{transform:translate(9vmax,6vmax) scale(1.15)} }
  @keyframes drift2{ from{transform:translate(0,0) scale(1.1)} to{transform:translate(-8vmax,-5vmax) scale(.95)} }
  #stars{ position:fixed; inset:0; z-index:1; pointer-events:none; }
  #grain{ position:fixed; inset:0; z-index:2; pointer-events:none; opacity:.06;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E"); }
  /* ---- каркас экранов ---- */
  #topbar{ position:fixed; top:0; left:0; right:0; z-index:40;
    height:calc(var(--topbar) + env(safe-area-inset-top)); padding-top:env(safe-area-inset-top);
    background:rgba(21,13,51,.82); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);
    border-bottom:2px solid rgba(255,209,102,.25); }
  body[data-screen="start"] #topbar{ display:none; }
  #app{ position:fixed; left:0; right:0; bottom:0; z-index:10;
    top:calc(var(--topbar) + env(safe-area-inset-top)); }
  body[data-screen="start"] #app{ top:0; }
  .screen{ display:none; height:100%; overflow-y:auto; overflow-x:hidden;
    padding-bottom:calc(24px + env(safe-area-inset-bottom)); }
  .screen.active{ display:flex; flex-direction:column; animation:fadeUp .35s ease both; }
  @keyframes fadeUp{ from{opacity:0; transform:translateY(14px)} to{opacity:1; transform:none} }
  /* ---- скроллбар в стиле приложения ---- */
  .screen{ scrollbar-width:thin; scrollbar-color:#ffb703 #241650; }
  .screen::-webkit-scrollbar{ width:10px; }
  .screen::-webkit-scrollbar-track{ background:#241650; border-radius:8px; }
  .screen::-webkit-scrollbar-thumb{ background:linear-gradient(#ffd166,#ff5d8f); border-radius:8px; border:2px solid #241650; }
  .screen::-webkit-scrollbar-thumb:hover{ background:linear-gradient(#ffe29a,#ff8fb3); }
  /* ---- кнопки ---- */
  .btn-big{ border-radius:1.6rem; font-weight:900; border-bottom-width:6px;
    transition:transform .08s ease, filter .15s ease; cursor:pointer; }
  .btn-big:active{ transform:translateY(4px); border-bottom-width:2px; }
  .tb-btn{ min-width:48px; min-height:48px; border-radius:1rem; display:grid; place-items:center;
    font-size:1.5rem; background:rgba(255,248,236,.08); border:2px solid rgba(255,209,102,.25);
    transition:transform .1s, background .15s; }
  .tb-btn:active{ transform:scale(.9); background:rgba(255,209,102,.25); }
  #btn-play{ animation:playPulse 1.6s ease-in-out infinite; }
  @keyframes playPulse{ 0%,100%{transform:scale(1); box-shadow:0 0 0 0 rgba(255,183,3,.55)} 50%{transform:scale(1.05); box-shadow:0 0 0 22px rgba(255,183,3,0)} }
  /* ---- буквы по Жуковой ---- */
  .lt-v{ color:#e63946; } .lt-c{ color:#2f6df6; } .lt-s{ color:#2fb344; }
  .letter-card{ background:#fff8ec; color:#33224a; border-radius:1.6rem; border-bottom:6px solid #e8d9c0;
    display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer;
    transition:transform .12s, box-shadow .2s; box-shadow:0 8px 24px rgba(0,0,0,.35); }
  .letter-card:active{ transform:translateY(3px) scale(.97); }
  .letter-card.lit{ box-shadow:0 0 0 4px #ffd166, 0 0 30px rgba(255,209,102,.7); background:#fff3d6; }
  .letter-card.good{ box-shadow:0 0 0 5px #3ddc84, 0 0 34px rgba(61,220,132,.8); }
  .letter-card.sel{ box-shadow:0 0 0 4px #4cc9f0, 0 0 26px rgba(76,201,240,.7); }
  .letter-card.dim{ opacity:.35; pointer-events:none; }
  .shake{ animation:shake .45s ease; }
  @keyframes shake{ 0%,100%{transform:translateX(0)} 20%{transform:translateX(-9px)} 40%{transform:translateX(9px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
  .pop{ animation:pop .5s cubic-bezier(.2,1.6,.4,1) both; }
  @keyframes pop{ from{transform:scale(.2); opacity:0} to{transform:scale(1); opacity:1} }
  /* ---- карта планет ---- */
  .map-wrap{ position:relative; }
  .map-wrap::before{ content:''; position:absolute; left:50%; top:30px; bottom:30px; width:5px; transform:translateX(-50%);
    background:repeating-linear-gradient(#ffd166 0 12px, transparent 12px 26px); opacity:.45; border-radius:4px; }
  .planet{ position:relative; width:104px; height:104px; border-radius:50%; border:4px solid rgba(255,248,236,.7);
    display:grid; place-items:center; cursor:pointer; transition:transform .15s; box-shadow:0 10px 26px rgba(0,0,0,.45); }
  .planet:active{ transform:scale(.92); }
  .planet.locked{ filter:grayscale(1) brightness(.55); }
  .planet.current{ animation:planetPulse 1.5s ease-in-out infinite; }
  @keyframes planetPulse{ 0%,100%{box-shadow:0 0 0 0 rgba(255,209,102,.6)} 50%{box-shadow:0 0 0 16px rgba(255,209,102,0)} }
  .zone-vowel{ background:radial-gradient(circle at 32% 28%, #ff8fa3, #e63946 60%, #9d1f2e); }
  .zone-cons{ background:radial-gradient(circle at 32% 28%, #8fb4ff, #2f6df6 60%, #1b3f9e); }
  .zone-word{ background:radial-gradient(circle at 32% 28%, #ffe29a, #ffb703 60%, #c77f00); }
  .zone-phrase{ background:radial-gradient(circle at 32% 28%, #e0a3ff, #a855f7 60%, #6d28d9); }
  .rocket-mark{ position:absolute; right:-40px; top:8px; font-size:2rem; animation:bob 1.2s ease-in-out infinite alternate; }
  @keyframes bob{ from{transform:translateY(0) rotate(-8deg)} to{transform:translateY(-10px) rotate(6deg)} }
  /* ---- пузырь речи ---- */
  .bubble{ background:#fff8ec; color:#33224a; border-radius:1.6rem; position:relative;
    box-shadow:0 10px 30px rgba(0,0,0,.4); }
  .bubble::before{ content:''; position:absolute; left:-14px; top:34px; border:12px solid transparent; border-right-color:#fff8ec; }
  .bubble.below::before{ left:50%; top:-22px; transform:translateX(-50%); border-right-color:transparent; border-bottom-color:#fff8ec; }
  /* ---- слияние слогов ---- */
  .fuse-card{ width:118px; height:140px; font-size:4.6rem; touch-action:none; position:relative; z-index:5; }
  .fuse-card.dragging{ transition:none!important; z-index:20; box-shadow:0 18px 40px rgba(0,0,0,.6); }
  .fuse-card.spring{ transition:transform .3s cubic-bezier(.2,1.4,.4,1); }
  .fuse-target-hot{ box-shadow:0 0 0 6px #ffd166, 0 0 40px rgba(255,209,102,.9)!important; }
  .fuse-plus{ font-size:2.6rem; color:#ffd166; animation:bob 1.4s ease-in-out infinite alternate; }
  /* ---- слоты сборки ---- */
  .slot{ min-width:76px; height:84px; border-radius:1.2rem; border:3px dashed rgba(255,209,102,.55);
    display:grid; place-items:center; background:rgba(255,248,236,.06); font-size:2rem; font-weight:900; }
  .slot.filled{ border-style:solid; border-color:#ffd166; background:#fff8ec; }
  /* ---- оверлеи ---- */
  .overlay{ position:fixed; inset:0; z-index:50; display:none; place-items:center; padding:18px;
    background:rgba(13,8,32,.82); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); }
  .overlay.open{ display:grid; animation:fadeUp .3s ease both; }
  .ov-card{ background:#fff8ec; color:#33224a; border-radius:2rem; width:100%; max-width:430px;
    max-height:92dvh; overflow-y:auto; box-shadow:0 30px 80px rgba(0,0,0,.6);
    scrollbar-width:thin; scrollbar-color:#ffb703 #f3e7cf; }
  .ov-card::-webkit-scrollbar{ width:8px } .ov-card::-webkit-scrollbar-track{ background:#f3e7cf; border-radius:8px }
  .ov-card::-webkit-scrollbar-thumb{ background:#ffb703; border-radius:8px }
  .star-big{ font-size:3.2rem; opacity:.25; filter:grayscale(1); transform:scale(.6); transition:none; }
  .star-big.earned{ opacity:1; filter:none; }
  .star-big.pop{ animation:starPop .55s cubic-bezier(.2,1.8,.4,1) both; }
  @keyframes starPop{ from{transform:scale(.1) rotate(-40deg)} to{transform:scale(1) rotate(0)} }
  .sticker-flip{ perspective:600px; }
  .sticker-inner{ position:relative; width:120px; height:120px; transform-style:preserve-3d; transition:transform .7s cubic-bezier(.3,1.3,.4,1); }
  .sticker-flip.revealed .sticker-inner{ transform:rotateY(180deg); }
  .sticker-face{ position:absolute; inset:0; backface-visibility:hidden; -webkit-backface-visibility:hidden;
    border-radius:1.4rem; display:grid; place-items:center; font-size:3.4rem; }
  .sticker-back{ background:linear-gradient(135deg,#4a2a8a,#2b1a5e); border:3px solid #ffd166; }
  .sticker-front{ background:linear-gradient(135deg,#fff3d6,#ffe29a); border:3px solid #ffb703; transform:rotateY(180deg); }
  /* ---- микрофон ---- */
  #chat-mic.listening{ animation:micPulse 1.1s ease-in-out infinite; background:linear-gradient(135deg,#ff5d8f,#e63946)!important; }
  @keyframes micPulse{ 0%,100%{box-shadow:0 0 0 0 rgba(255,93,143,.6)} 50%{box-shadow:0 0 0 20px rgba(255,93,143,0)} }
  /* ---- удержание сброса ---- */
  #reset-btn{ position:relative; overflow:hidden; }
  #reset-btn .hold{ position:absolute; left:0; top:0; bottom:0; width:0; background:rgba(255,77,109,.35); }
  #reset-btn.holding .hold{ transition:width 1.8s linear; width:100%; }
  /* ---- диплом / печать ---- */
  .diploma-frame{ border:6px double #ffb703; border-radius:1.6rem; }
  @media print{
    body>*:not(#ov-diploma){ display:none!important; }
    #ov-diploma{ position:static!important; display:block!important; background:#fff!important; padding:0; }
    #ov-diploma .ov-card{ box-shadow:none; max-width:100%; max-height:none; }
    .no-print{ display:none!important; }
  }
  @media (prefers-reduced-motion: reduce){
    .aurora,#btn-play,.rocket-mark,.fuse-plus,.planet.current{ animation:none!important; }
  }
</style>
</head>
<body data-screen="start">

<div class="aurora" id="au1"></div><div class="aurora" id="au2"></div><div class="aurora" id="au3"></div>
<canvas id="stars"></canvas>
<div id="grain"></div>

<!-- ======= ВЕРХНЯЯ ПАНЕЛЬ ======= -->
<header id="topbar">
  <div class="h-16 max-w-3xl mx-auto px-3 flex items-center gap-2">
    <button class="tb-btn" id="tb-home" aria-label="Карта планет">🗺️</button>
    <div class="flex-1 flex items-center justify-center gap-3">
      <span class="text-xl font-black text-star" id="hud-stars">⭐ 0</span>
      <span class="text-xl font-black text-coral" id="hud-gifts">🎁 0</span>
    </div>
    <button class="tb-btn" id="tb-chat" aria-label="Болталка">💬</button>
    <button class="tb-btn" id="tb-gifts" aria-label="Наклейки">🏆</button>
    <button class="tb-btn" id="tb-sound" aria-label="Звук">🔊</button>
  </div>
</header>

<main id="app">

  <!-- ======= СТАРТ ======= -->
  <section class="screen active" id="screen-start">
    <div class="flex-1 flex flex-col items-center justify-center gap-5 px-6 py-8 text-center">
      <div class="text-sm font-extrabold tracking-widest text-info uppercase bg-nebula/70 border-2 border-info/40 rounded-full px-5 py-2">
        Звёздное приключение · 6 лет
      </div>
      <h1 class="text-5xl sm:text-6xl font-black leading-tight bg-gradient-to-r from-star via-coral to-info bg-clip-text text-transparent drop-shadow-lg">
        КОСМО-<br>АЗБУКА
      </h1>
      <div id="mascot-start" class="w-56 sm:w-64"></div>
      <p class="text-2xl font-extrabold text-cream/90">Ариана и Космо-Кот учат буквы!</p>
      <button id="btn-play"
        class="btn-big bg-gradient-to-br from-amber to-coral text-space text-4xl sm:text-5xl px-14 py-7 border-rocket shadow-2xl">
        ИГРАТЬ ▶️
      </button>
      <p class="text-lg font-bold text-cream/60">Нажми — включится звук и мы полетим!</p>
    </div>
  </section>

  <!-- ======= КАРТА ======= -->
  <section class="screen" id="screen-map">
    <div class="max-w-xl w-full mx-auto px-4 pt-5">
      <h2 class="text-3xl font-black text-center text-star mb-1">Карта планет 🪐</h2>
      <p class="text-center text-lg font-bold text-cream/70 mb-4">Лети по тропинке от буквы к букве!</p>
      <div class="map-wrap flex flex-col items-center gap-7 py-4" id="map-list"></div>
    </div>
  </section>

  <!-- ======= УРОК ======= -->
  <section class="screen" id="screen-lesson">
    <div class="max-w-2xl w-full mx-auto px-4 pt-4 flex flex-col gap-4 flex-1">
      <div class="flex items-center justify-center gap-3" id="lesson-dots"></div>
      <div class="flex items-start gap-3">
        <div id="mascot-lesson" class="w-24 sm:w-28 shrink-0"></div>
        <div class="bubble flex-1 p-4 flex items-start gap-3">
          <p id="lesson-bubble-text" class="text-xl sm:text-2xl font-extrabold leading-snug flex-1"></p>
          <button id="lesson-replay" class="btn-big bg-amber text-space text-2xl px-4 py-2 border-star shrink-0" aria-label="Повторить">🔊</button>
        </div>
      </div>
      <div id="task-area" class="flex-1 rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center gap-5 min-h-[320px]"
        style="background:radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--zone) 22%, transparent), rgba(43,26,94,.5) 70%); border:2px solid color-mix(in srgb, var(--zone) 45%, transparent);">
      </div>
    </div>
  </section>

  <!-- ======= БОЛТАЛКА ======= -->
  <section class="screen" id="screen-chat">
    <div class="max-w-xl w-full mx-auto px-4 pt-3 flex flex-col items-center gap-4 flex-1">
      <div id="mascot-chat" class="w-44 sm:w-52"></div>
      <div class="bubble below w-full p-5">
        <p id="chat-bubble" class="text-2xl font-extrabold text-center leading-snug"></p>
        <p id="chat-heard" class="text-lg font-bold text-plum/70 text-center mt-2 min-h-[1.5rem]"></p>
      </div>
      <div id="chat-answers" class="grid grid-cols-2 gap-3 w-full"></div>
      <div class="flex flex-col items-center gap-1 pb-2">
        <button id="chat-mic" class="btn-big w-24 h-24 rounded-full text-5xl bg-gradient-to-br from-plum to-nebula border-info grid place-items-center" aria-label="Сказать голосом">🎤</button>
        <span class="text-lg font-extrabold text-info">Скажи голосом</span>
      </div>
    </div>
  </section>

  <!-- ======= НАКЛЕЙКИ ======= -->
  <section class="screen" id="screen-rewards">
    <div class="max-w-xl w-full mx-auto px-4 pt-5 flex flex-col gap-4">
      <h2 class="text-3xl font-black text-center text-star">Мои наклейки 🎁</h2>
      <p class="text-center text-xl font-extrabold text-cream/80" id="sticker-count"></p>
      <button id="diploma-btn" class="hidden btn-big bg-gradient-to-br from-amber to-coral text-space text-2xl py-4 border-rocket">👑 Открыть диплом!</button>
      <div id="stickers-grid" class="grid grid-cols-4 sm:grid-cols-5 gap-3"></div>
      <div class="mt-6 border-t-2 border-cream/15 pt-4 pb-2">
        <p class="text-center text-base font-bold text-cream/50 mb-2">Для родителей</p>
        <button id="reset-btn" class="btn-big w-full bg-nebula text-cream/80 text-lg py-3 border-plum">
          <span class="hold"></span><span class="relative">🗑 Сбросить прогресс (держи 2 секунды)</span>
        </button>
      </div>
    </div>
  </section>

</main>

<!-- ======= ОВЕРЛЕЙ: УРОВЕНЬ ПРОЙДЕН ======= -->
<div class="overlay" id="ov-complete">
  <div class="ov-card p-6 flex flex-col items-center gap-4 text-center">
    <div id="mascot-win" class="w-36 -mt-2"></div>
    <h3 class="text-3xl font-black text-rocket" id="oc-title">УРА, АРИАНА!</h3>
    <div class="flex gap-2" id="oc-stars">
      <span class="star-big">⭐</span><span class="star-big">⭐</span><span class="star-big">⭐</span>
    </div>
    <p class="text-xl font-extrabold">Новая наклейка!</p>
    <div class="sticker-flip" id="oc-sticker">
      <div class="sticker-inner">
        <div class="sticker-face sticker-back">🎁</div>
        <div class="sticker-face sticker-front" id="oc-sticker-face">🚀</div>
      </div>
    </div>
    <p class="text-lg font-extrabold text-plum" id="oc-sticker-name"></p>
    <div class="grid grid-cols-3 gap-3 w-full no-print" id="oc-buttons">
      <button id="oc-again" class="btn-big bg-cream text-ink text-3xl py-4 border-[#e8d9c0] shadow">🔁</button>
      <button id="oc-next" class="btn-big bg-gradient-to-br from-amber to-coral text-space text-3xl py-4 border-rocket">▶️</button>
      <button id="oc-map" class="btn-big bg-nebula text-cream text-3xl py-4 border-plum">🗺️</button>
    </div>
  </div>
</div>

<!-- ======= ОВЕРЛЕЙ: ДИПЛОМ ======= -->
<div class="overlay" id="ov-diploma">
  <div class="ov-card p-5">
    <div class="diploma-frame p-6 flex flex-col items-center gap-3 text-center bg-gradient-to-b from-[#fffdf6] to-[#fff3d6]">
      <div class="text-5xl">🏆</div>
      <h3 class="text-4xl font-black tracking-wide text-rocket">ДИПЛОМ</h3>
      <div class="text-6xl">👧⭐</div>
      <p class="text-3xl font-black text-plum">Ариана</p>
      <p class="text-xl font-extrabold leading-snug">прошла все 20 планет Космо-Азбуки<br>и научилась читать!</p>
      <p class="text-lg font-bold text-ink/70" id="diploma-date"></p>
      <div class="flex items-center gap-2 text-lg font-extrabold text-amber">
        <span class="text-3xl">🐱</span> Печать Космо-Кота ⭐
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3 mt-4 no-print">
      <button id="diploma-print" class="btn-big bg-amber text-space text-xl py-3 border-star">🖨 Распечатать</button>
      <button id="diploma-close" class="btn-big bg-nebula text-cream text-xl py-3 border-plum">🗺 Закрыть</button>
    </div>
  </div>
</div>

<!-- ======= ОВЕРЛЕЙ: ПОДТВЕРЖДЕНИЕ СБРОСА ======= -->
<div class="overlay" id="ov-confirm">
  <div class="ov-card p-6 flex flex-col items-center gap-4 text-center">
    <div class="text-6xl">⚠️</div>
    <p class="text-2xl font-extrabold">Стереть все звёзды и наклейки?<br>Начать сначала?</p>
    <div class="grid grid-cols-2 gap-4 w-full">
      <button id="confirm-no" class="btn-big bg-mint text-space text-4xl py-5 border-[#1e7e34]">❌</button>
      <button id="confirm-yes" class="btn-big bg-danger text-cream text-4xl py-5 border-rocket">✅</button>
    </div>
  </div>
</div>

<script src="curriculum.js"></script>
<script src="mascot.js"></script>
<script src="chat.js"></script>
<script src="engine.js"></script>
</body>
</html>
