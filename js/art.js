// All artwork is original (drawn for Mana Bhasha). Characters: Chitti the parrot and Teacher Amma.
"use strict";
const ART = {
  // e: happy | cheer | oops | think
  // Premium owl mascot (art/mascot/mascot_<pose>.webp). Poses listed in OWL are used when the file exists; others fall back to idle.
  OWL: { idle: 1, wave: 1, happy: 1, celebrate: 1, think: 1, encourage: 1, sad: 1, speak_a: 1, speak_b: 1 },
  // islands that have premium artwork: gem centre as % of the image (x,y) so the Telugu letter sits on the gem
  WBG: { hallulu: true, gunintalu: true, patalu: true, jeevitam: true, vattulu: true, padalu: true, matalu: true, vakyalu: true, chaduvu: true, vruttiparam: true },   // world id -> true when art/bg/world_<id>.webp exists
  ISLE: { achulu: [50, 44], hallulu: [52, 36], gunintalu: [51, 28], vattulu: [50, 38], padalu: [56, 31], matalu: [50, 31], vakyalu: [52, 31], jeevitam: [51, 30], chaduvu: [53, 28], patalu: [50, 31], vruttiparam: [52, 41], cert: [49, 30] },
  chitti(e, cls) {
    const pose = { happy: "happy", wave: "wave", cheer: "celebrate", oops: "encourage", think: "think", sad: "sad" }[e || "happy"];
    const file = ART.OWL[pose] ? pose : "idle";
    return `<img class="ch owl ${cls || ""}" data-e="${e || "happy"}" data-talk src="art/mascot/${file === "idle" ? "mascot_idle" : file}.webp" alt="" aria-hidden="true" decoding="async">`;
  },
  chittiOld(e, cls) {
    return `<svg class="ch ${cls || ""}" data-e="${e || "happy"}" data-talk viewBox="0 0 200 224" aria-hidden="true">
  <g class="chbob">
    <path d="M84 170 Q68 206 58 218 Q88 210 100 180Z" fill="#17a05a"/><path d="M110 170 Q124 206 138 218 Q108 210 96 180Z" fill="#0f8a4a"/>
    <path d="M82 206 v12 M100 208 v14 M118 206 v12" stroke="#f2a900" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="130" rx="58" ry="60" fill="#2bd07a"/><ellipse cx="100" cy="148" rx="36" ry="38" fill="#c8f7dc"/>
    <g class="wl"><path d="M46 114 C18 130 20 172 52 186 C58 160 58 136 46 114Z" fill="#17a05a"/></g>
    <g class="wr"><path d="M154 114 C182 130 180 172 148 186 C142 160 142 136 154 114Z" fill="#17a05a"/></g>
    <g class="chhead">
      <path d="M88 64 C82 42 96 26 100 24 C104 26 118 42 112 64Z" fill="#ff7a59"/><path d="M100 30 C96 40 98 52 100 60" stroke="#ffb199" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="78" cy="98" r="18" fill="#fff"/><circle cx="122" cy="98" r="18" fill="#fff"/>
      <g class="eyes"><circle cx="80" cy="100" r="9" fill="#2b2140"/><circle cx="120" cy="100" r="9" fill="#2b2140"/><circle cx="83" cy="96" r="3.4" fill="#fff"/><circle cx="123" cy="96" r="3.4" fill="#fff"/></g>
      <path class="hap" d="M62 100 Q78 82 94 100 M106 100 Q122 82 138 100" stroke="#2b2140" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path class="brow bl" d="M62 76 Q78 68 94 76" stroke="#17a05a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path class="brow br" d="M106 76 Q122 68 138 76" stroke="#17a05a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="58" cy="118" r="9" fill="#ff9db3" opacity=".7"/><circle cx="142" cy="118" r="9" fill="#ff9db3" opacity=".7"/>
      <ellipse class="inm" cx="100" cy="134" rx="11" ry="7" fill="#7a1d12"/>
      <path d="M82 112 Q100 98 118 112 Q114 130 100 134 Q86 130 82 112Z" fill="#ff5a3c"/>
      <path class="jaw" d="M88 130 Q100 154 112 130 Q100 138 88 130Z" fill="#e8402a"/>
      <path class="sweat" d="M156 70 q10 16 0 24 q-10 -8 0 -24Z" fill="#7ecbff"/>
    </g>
  </g></svg>`;
  },

  teacher() {
    return `<svg class="tch" data-talk viewBox="0 0 210 210" aria-hidden="true">
  <g class="tsway">
    <ellipse cx="80" cy="66" rx="38" ry="40" fill="#2a1a24"/><circle cx="80" cy="24" r="17" fill="#2a1a24"/>
    <g fill="#fff"><circle cx="64" cy="22" r="3.4"/><circle cx="72" cy="13" r="3.4"/><circle cx="83" cy="9" r="3.4"/><circle cx="93" cy="13" r="3.4"/><circle cx="98" cy="23" r="3.4"/></g>
    <path d="M34 210 C32 154 44 122 80 114 C116 122 128 154 126 210Z" fill="#12a39a"/>
    <path d="M50 128 C60 112 100 112 110 128 L114 156 L46 156Z" fill="#d6336c"/>
    <path d="M52 120 C40 134 36 176 42 210 L70 210 C62 176 66 142 78 122Z" fill="#7b2cbf"/>
    <rect x="34" y="192" width="94" height="9" fill="#ffd166"/><rect x="42" y="168" width="28" height="6" fill="#ffd166" opacity=".8"/>
    <rect x="72" y="92" width="16" height="26" rx="7" fill="#e8a97a"/>
    <circle cx="80" cy="66" r="31" fill="#f2bf95"/>
    <path d="M48 64 C46 32 114 32 112 64 C102 46 60 44 48 64Z" fill="#2a1a24"/>
    <circle cx="49" cy="72" r="5" fill="#f2bf95"/><circle cx="111" cy="72" r="5" fill="#f2bf95"/>
    <circle cx="49" cy="80" r="3.2" fill="#ffd166"/><circle cx="111" cy="80" r="3.2" fill="#ffd166"/>
    <g class="teyes"><ellipse cx="68" cy="68" rx="4.4" ry="5.2" fill="#2b2140"/><ellipse cx="92" cy="68" rx="4.4" ry="5.2" fill="#2b2140"/><circle cx="69.6" cy="66" r="1.6" fill="#fff"/><circle cx="93.6" cy="66" r="1.6" fill="#fff"/></g>
    <path class="tbrow" d="M60 58 Q68 53 76 58 M84 58 Q92 53 100 58" stroke="#2a1a24" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <circle cx="80" cy="53" r="2.8" fill="#e63946"/>
    <circle cx="61" cy="80" r="5.5" fill="#ff8f9c" opacity=".6"/><circle cx="99" cy="80" r="5.5" fill="#ff8f9c" opacity=".6"/>
    <path class="smile" d="M70 82 Q80 92 90 82" stroke="#8d2331" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <g class="mopen"><ellipse cx="80" cy="85" rx="8" ry="6" fill="#8d2331"/><ellipse cx="80" cy="88" rx="4.5" ry="2.4" fill="#ff8f9c"/></g>
    <path d="M50 130 L38 170" stroke="#d6336c" stroke-width="13" stroke-linecap="round"/><circle cx="37" cy="173" r="6.5" fill="#f2bf95"/>
    <g class="arm">
      <path d="M106 128 L140 152" stroke="#d6336c" stroke-width="14" stroke-linecap="round"/>
      <circle cx="143" cy="154" r="7" fill="#f2bf95"/>
      <line x1="140" y1="150" x2="200" y2="182" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><circle cx="200" cy="182" r="4" fill="#e63946"/>
    </g>
  </g></svg>`;
  },
};
