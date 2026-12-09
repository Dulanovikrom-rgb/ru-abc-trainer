/* ============================================================
   mascot.js — Космо-Кот: SVG-персонаж с эмоциями, морганием,
   синхронизацией рта с речью и анимацией приветствия.
   API: new Mascot(el); m.setEmotion(e, revertMs); m.talk(on);
        m.wave(); m.bounce();
   ============================================================ */
(function () {
  'use strict';
  let UID = 0;

  function svg(id) {
    return `
<svg viewBox="0 0 240 270" class="mascot w-full h-auto" data-emotion="idle" aria-label="Космо-Кот">
  <defs>
    <linearGradient id="${id}-fur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffb25e"/><stop offset="1" stop-color="#f77f00"/>
    </linearGradient>
    <radialGradient id="${id}-glass" cx="0.35" cy="0.3" r="0.9">
      <stop offset="0" stop-color="#bfe3ff" stop-opacity=".5"/>
      <stop offset=".6" stop-color="#7cc4ff" stop-opacity=".14"/>
      <stop offset="1" stop-color="#4cc9f0" stop-opacity=".28"/>
    </radialGradient>
    <linearGradient id="${id}-suit" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#efe2c8"/>
    </linearGradient>
  </defs>
  <style>
    .mascot .float{ animation: mFloat 4s ease-in-out infinite alternate; }
    @keyframes mFloat{ from{ transform:translateY(0) } to{ transform:translateY(-7px) } }
    .mascot .tail{ transform-box:view-box; transform-origin:168px 236px; animation:mTail 3s ease-in-out infinite alternate; }
    @keyframes mTail{ from{ transform:rotate(-7deg) } to{ transform:rotate(9deg) } }
    .mascot .ant-star{ animation:mStar 1.8s ease-in-out infinite alternate; transform-box:fill-box; transform-origin:center; }
    @keyframes mStar{ from{ transform:scale(.85); opacity:.75 } to{ transform:scale(1.2); opacity:1 } }
    .mascot .tw{ animation:mTw 2.4s ease-in-out infinite; transform-box:fill-box; transform-origin:center; }
    .mascot .tw2{ animation-delay:.7s } .mascot .tw3{ animation-delay:1.3s }
    @keyframes mTw{ 0%,100%{ transform:scale(.5); opacity:.3 } 50%{ transform:scale(1.15); opacity:1 } }
    .mascot .lid{ transform:scaleY(0); transform-origin:50% 0%; transform-box:fill-box; transition:transform .09s ease; }
    .mascot .eyes-happy,.mascot .eyes-love,.mascot .mouth-talk,.mascot .mouth-happy,.mascot .mouth-sad{ display:none; }
    .mascot[data-emotion="happy"] .eyes-idle,.mascot[data-emotion="excited"] .eyes-idle,.mascot[data-emotion="sing"] .eyes-idle{ display:none; }
    .mascot[data-emotion="happy"] .eyes-happy,.mascot[data-emotion="excited"] .eyes-happy,.mascot[data-emotion="sing"] .eyes-happy{ display:block; }
    .mascot[data-emotion="happy"] .mouth-idle,.mascot[data-emotion="excited"] .mouth-idle,.mascot[data-emotion="love"] .mouth-idle{ display:none; }
    .mascot[data-emotion="happy"] .mouth-happy,.mascot[data-emotion="excited"] .mouth-happy,.mascot[data-emotion="love"] .mouth-happy{ display:block; }
    .mascot[data-emotion="love"] .eyes-idle{ display:none; } .mascot[data-emotion="love"] .eyes-love{ display:block; }
    .mascot[data-emotion="sad"] .mouth-idle{ display:none; } .mascot[data-emotion="sad"] .mouth-sad{ display:block; }
    .mascot[data-emotion="sad"] .lid{ transform:scaleY(.42); }
    .mascot[data-emotion="think"] .lid{ transform:scaleY(.45); }
    .mascot[data-emotion="sing"] .mouth-idle{ display:none; } .mascot[data-emotion="sing"] .mouth-talk{ display:block; animation:mTalk .3s ease-in-out infinite alternate; }
    .mascot.talking .mouth-idle,.mascot.talking .mouth-happy,.mascot.talking .mouth-sad{ display:none; }
    .mascot.talking .mouth-talk{ display:block; animation:mTalk var(--talkdur,.24s) ease-in-out infinite alternate; }
    .mascot .mouth-talk{ transform-box:fill-box; transform-origin:50% 15%; }
    @keyframes mTalk{ from{ transform:scaleY(.25) } to{ transform:scaleY(1) } }
    .mascot .arm-l{ transform-box:view-box; transform-origin:72px 214px; }
    .mascot.wave .arm-l{ animation:mWave .8s ease-in-out 3; }
    @keyframes mWave{ 0%,100%{ transform:rotate(0) } 50%{ transform:rotate(-38deg) } }
    .mascot.bounce{ animation:mBounce .6s cubic-bezier(.2,1.6,.4,1); }
    @keyframes mBounce{ 0%{ transform:translateY(0) } 35%{ transform:translateY(-18px) scale(1.04) } 70%{ transform:translateY(2px) } 100%{ transform:translateY(0) } }
    @media (prefers-reduced-motion: reduce){
      .mascot .float,.mascot .tail,.mascot .ant-star,.mascot .tw{ animation:none!important; }
    }
  </style>
  <g class="float">
    <polygon class="tw" points="28,54 31,61 38,62 33,67 34,74 28,70 22,74 23,67 18,62 25,61" fill="#ffd166"/>
    <polygon class="tw tw2" points="214,84 216,89 222,90 218,94 219,100 214,97 209,100 210,94 206,90 212,89" fill="#ff5d8f"/>
    <polygon class="tw tw3" points="30,190 32,195 38,196 34,200 35,206 30,203 25,206 26,200 22,196 28,195" fill="#4cc9f0"/>
    <path class="tail" d="M168 236 Q206 232 210 200 Q212 184 198 180" fill="none" stroke="#f77f00" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="98" cy="258" rx="14" ry="8" fill="#f77f00"/>
    <ellipse cx="142" cy="258" rx="14" ry="8" fill="#f77f00"/>
    <ellipse cx="120" cy="226" rx="52" ry="36" fill="url(#${id}-suit)" stroke="#e0d0b0" stroke-width="3"/>
    <g class="arm-l"><path d="M72 214 Q52 224 48 240" fill="none" stroke="#fffdf6" stroke-width="16" stroke-linecap="round"/><circle cx="48" cy="240" r="10" fill="#f77f00"/></g>
    <path d="M168 214 Q188 224 192 240" fill="none" stroke="#fffdf6" stroke-width="16" stroke-linecap="round"/><circle cx="192" cy="240" r="10" fill="#f77f00"/>
    <circle cx="120" cy="222" r="13" fill="#ffb703"/>
    <polygon points="120,213 122.5,219 129,219.5 124,223.5 125.5,230 120,226.5 114.5,230 116,223.5 111,219.5 117.5,219" fill="#fff8ec"/>
    <ellipse cx="120" cy="196" rx="46" ry="12" fill="#dfe9ff" stroke="#9db8e8" stroke-width="3"/>
    <path d="M84 72 L78 42 L104 58 Z" fill="url(#${id}-fur)"/><path d="M87 66 L83 50 L98 58 Z" fill="#ffb3c1"/>
    <path d="M156 72 L162 42 L136 58 Z" fill="url(#${id}-fur)"/><path d="M153 66 L157 50 L142 58 Z" fill="#ffb3c1"/>
    <circle cx="120" cy="118" r="60" fill="url(#${id}-fur)"/>
    <path d="M104 64 q4 8 0 14 M120 60 q4 9 0 16 M136 64 q4 8 0 14" fill="none" stroke="#e07b00" stroke-width="5" stroke-linecap="round"/>
    <g stroke="#fff8ec" stroke-width="3" stroke-linecap="round" opacity=".85">
      <path d="M66 120 L42 114"/><path d="M66 126 L40 126"/><path d="M66 132 L42 138"/>
      <path d="M174 120 L198 114"/><path d="M174 126 L200 126"/><path d="M174 132 L198 138"/>
    </g>
    <circle cx="80" cy="130" r="8" fill="#ff9fb2" opacity=".75"/><circle cx="160" cy="130" r="8" fill="#ff9fb2" opacity=".75"/>
    <g class="eyes-idle">
      <circle cx="97" cy="110" r="11" fill="#3a2a1a"/><circle cx="143" cy="110" r="11" fill="#3a2a1a"/>
      <circle cx="100" cy="106" r="3.5" fill="#fff"/><circle cx="146" cy="106" r="3.5" fill="#fff"/>
      <circle class="lid" cx="97" cy="98" r="13" fill="#f79a3e"/><circle class="lid" cx="143" cy="98" r="13" fill="#f79a3e"/>
    </g>
    <g class="eyes-happy" fill="none" stroke="#3a2a1a" stroke-width="5" stroke-linecap="round">
      <path d="M86 112 Q97 99 108 112"/><path d="M132 112 Q143 99 154 112"/>
    </g>
    <g class="eyes-love" fill="#ff5d8f">
      <path d="M97 119 C 90 113 84 109 84 103 C 84 97 92 95 97 101 C 102 95 110 97 110 103 C 110 109 104 113 97 119 Z"/>
      <path d="M143 119 C 136 113 130 109 130 103 C 130 97 138 95 143 101 C 148 95 156 97 156 103 C 156 109 150 113 143 119 Z"/>
    </g>
    <path d="M114 124 h12 l-6 8 z" fill="#ff5d8f"/>
    <path class="mouth-idle" d="M106 138 Q113 145 120 138 Q127 145 134 138" fill="none" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round"/>
    <g class="mouth-talk"><ellipse cx="120" cy="142" rx="11" ry="9" fill="#5b2b1e"/><ellipse cx="120" cy="146" rx="6" ry="4" fill="#ff8fa3"/></g>
    <g class="mouth-happy"><path d="M104 134 Q120 156 136 134 Z" fill="#5b2b1e"/><path d="M112 141 Q120 150 128 141 Q120 153 112 141 Z" fill="#ff8fa3"/></g>
    <path class="mouth-sad" d="M108 146 Q120 136 132 146" fill="none" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="112" r="86" fill="url(#${id}-glass)" stroke="#bfe3ff" stroke-width="5"/>
    <path d="M62 76 Q76 42 112 32" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    <line x1="120" y1="26" x2="120" y2="12" stroke="#bfe3ff" stroke-width="4"/>
    <polygon class="ant-star" points="120,2 123,8 130,9 125,14 126,21 120,17 114,21 115,14 110,9 117,8" fill="#ffd166"/>
  </g>
</svg>`;
  }

  class Mascot {
    constructor(el) {
      this.el = el;
      el.innerHTML = svg('mk' + (++UID));
      this.root = el.querySelector('svg');
      this.emotion = 'idle';
      this._revert = null;
      this._blinkTimer = null;
      this._scheduleBlink();
      this.root.addEventListener('animationend', (e) => {
        if (e.animationName === 'mBounce') this.root.classList.remove('bounce');
      });
    }
    _scheduleBlink() {
      clearTimeout(this._blinkTimer);
      this._blinkTimer = setTimeout(() => {
        if (this.emotion === 'idle' || this.emotion === 'think' || this.emotion === 'excited') {
          this.root.querySelectorAll('.lid').forEach(l => { l.style.transform = 'scaleY(1)'; });
          setTimeout(() => {
            this.root.querySelectorAll('.lid').forEach(l => { l.style.transform = ''; });
          }, 130);
        }
        this._scheduleBlink();
      }, 2600 + Math.random() * 3000);
    }
    setEmotion(e, revertMs) {
      clearTimeout(this._revert);
      this.emotion = e;
      this.root.dataset.emotion = e;
      if (revertMs) this._revert = setTimeout(() => {
        this.emotion = 'idle'; this.root.dataset.emotion = 'idle';
      }, revertMs);
    }
    talk(on) {
      if (on) this.root.style.setProperty('--talkdur', (0.18 + Math.random() * 0.14).toFixed(2) + 's');
      this.root.classList.toggle('talking', !!on);
    }
    wave() {
      this.root.classList.remove('wave');
      void this.root.offsetWidth;
      this.root.classList.add('wave');
      setTimeout(() => this.root.classList.remove('wave'), 2500);
    }
    bounce() {
      this.root.classList.remove('bounce');
      void this.root.offsetWidth;
      this.root.classList.add('bounce');
    }
  }

  window.Mascot = Mascot;
})();
