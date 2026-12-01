// Sound effects (synthesised in the browser — no sound files, no licences) and particle bursts.
"use strict";
const FX = (() => {
  let ctx = null, master = null, muted = localStorage.getItem("mb_mute") === "1";
  function ac() {
    if (!ctx) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      ctx = new A(); master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function osc(type, f0, f1, t, dur, vol) {
    const c = ac(); if (!c || muted) return;
    const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f0, t0);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(t, dur, vol, f0, f1, q) {
    const c = ac(); if (!c || muted) return;
    const len = Math.max(1, (c.sampleRate * dur) | 0), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = buf;
    const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = q || 1;
    const t0 = c.currentTime + t;
    bp.frequency.setValueAtTime(f0, t0); bp.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(bp); bp.connect(g); g.connect(master); s.start(t0);
  }
  return {
    unlock: ac,
    get muted() { return muted; },
    setMuted(m) { muted = m; localStorage.setItem("mb_mute", m ? "1" : "0"); },
    tap() { osc("sine", 520, 780, 0, 0.07, 0.16); },
    flip() { noise(0, 0.3, 0.55, 800, 5200, 0.7); noise(0.06, 0.2, 0.3, 3000, 700, 1.2); osc("triangle", 130, 70, 0, 0.1, 0.1); },
    good() { [523, 659, 784].forEach((f, i) => osc("triangle", f, 0, i * 0.07, 0.2, 0.22)); },
    bad() { osc("sawtooth", 150, 95, 0, 0.17, 0.15); osc("sawtooth", 150, 95, 0.22, 0.24, 0.15); },
    applause(dur) {
      dur = dur || 1; const n = Math.round(dur * 70);
      for (let i = 0; i < n; i++) {
        const t = Math.random() * dur, env = Math.sin(Math.PI * Math.min(1, t / dur)) ** 0.6;
        noise(t, 0.035 + Math.random() * 0.03, 0.09 * env, 1500 + Math.random() * 2500, 700 + Math.random() * 900, 0.7);
      }
    },
    star(i) { const k = 1 + (i || 0) * 0.25; osc("sine", 880 * k, 1320 * k, 0, 0.28, 0.22); osc("triangle", 1760 * k, 0, 0.05, 0.2, 0.08); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => osc("triangle", f, 0, i * 0.09, 0.4, 0.22)); },
    pop() { osc("sine", 300, 900, 0, 0.12, 0.2); },
    frog() { osc("sine", 170, 420, 0, 0.13, 0.24); osc("sine", 250, 640, 0.15, 0.15, 0.22); noise(0, 0.06, 0.06, 700, 1700, 1); },
    boing() { osc("sine", 200, 540, 0, 0.2, 0.2); },
    whoosh() { noise(0, 0.38, 0.26, 280, 3600, 0.8); },
    chime() { [784, 988, 1319].forEach((fr, i) => osc("sine", fr, 0, i * 0.12, 0.55, 0.13)); },
    scribble() { noise(0, 0.05, 0.045, 1700, 2500, 2); },
    cheer() {   // a small group of children shouting "yay" (formant-filtered voices) on top of a short clap
      const c = ac(); if (!c || muted) return;
      [0, 0.07, 0.15, 0.24].forEach((d, i) => {
        const t0 = c.currentTime + d, f0 = 520 + i * 85 + Math.random() * 50, dur = 0.55 + Math.random() * 0.15;
        const o = c.createOscillator(), g = c.createGain(), b1 = c.createBiquadFilter(), b2 = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f0 * 1.3, t0 + dur * 0.5); o.frequency.linearRampToValueAtTime(f0 * 1.1, t0 + dur);
        lfo.frequency.value = 6 + Math.random() * 2; lg.gain.value = f0 * 0.02; lfo.connect(lg); lg.connect(o.frequency);
        b1.type = "bandpass"; b2.type = "bandpass"; b1.Q.value = 5; b2.Q.value = 7;
        b1.frequency.setValueAtTime(700, t0); b1.frequency.linearRampToValueAtTime(420, t0 + dur); b2.frequency.setValueAtTime(1500, t0); b2.frequency.linearRampToValueAtTime(2700, t0 + dur);
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.1, t0 + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(b1); o.connect(b2); b1.connect(g); b2.connect(g); g.connect(master); o.start(t0); lfo.start(t0); o.stop(t0 + dur + 0.05); lfo.stop(t0 + dur + 0.05);
      });
    },

    burst(x, y, items, n) {
      const fx = document.getElementById("fx"); items = items || ["⭐", "✨"]; n = n || 14;
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span"); s.className = "p"; s.textContent = items[i % items.length];
        s.style.left = x + "px"; s.style.top = y + "px"; fx.appendChild(s);
        const a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 100;
        const an = s.animate([
          { transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r + 50}px)) scale(1.3) rotate(${(Math.random() * 540) | 0}deg)`, opacity: 0 },
        ], { duration: 700 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" });
        an.onfinish = () => s.remove();
      }
    },
    rain(n) {
      const fx = document.getElementById("fx"), bits = ["⭐", "🎉", "🌸", "✨", "🎈", "🍭"];
      for (let i = 0; i < (n || 30); i++) {
        const s = document.createElement("span"); s.className = "c"; s.textContent = bits[i % bits.length];
        s.style.left = Math.random() * 100 + "vw"; s.style.animationDelay = Math.random() * 0.7 + "s";
        s.style.fontSize = 22 + Math.random() * 18 + "px"; fx.appendChild(s); setTimeout(() => s.remove(), 3000);
      }
    },
  };
})();
