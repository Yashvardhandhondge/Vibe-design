/* VIBE · myk scrolling (referanse for utviklerne)
   Gjelder alle .vibe-scroll i Vibe Final Offline.

   Prinsipp: scrollingen skal gå på nettleserens/plattformens egen tråd, ikke i JavaScript.
   1) Styreflate og touch: helt native (allerede mykt, med momentum). Ingen JS i veien.
   2) Musehjul med hakk: hvert hakk glir rolig fram med lerp i rAF i stedet for å hoppe.
      Gesten klassifiseres én gang (første hendelse etter 320 ms ro) og blandes aldri.
   3) Scroll-snap (reels) og sidelengs scroll er alltid native.
   4) Mens noe scroller er window.__fiScrolling = true: WebGL-himmelen, stjernene og orben
      tegner ikke nye bilder, så glasskortene ikke må blurre en bakgrunn som endrer seg hver frame.
      Alle loopende animasjoner (også inline i kortene) pauses via document.getAnimations() og fortsetter
      der de var. Ingen klasse- eller stilendring, så start/stopp koster ingen omberegning av stil.
      Hvert kort med glass + soft-light + zoomende foto må ellers tegnes på nytt hver frame.
   5) prefers-reduced-motion → helt native.
   Tweaks: «Myk scrolling» av/på og «Glid» (lerp). window.FI_SMOOTH = { on, lerp }.

   Det som sannsynligvis gir hakking i appen (fiks der):
   - backdrop-filter (blur 16px + saturate) på kort over en animert himmel: bruk forhåndsblurret
     bakgrunn eller én felles blur-flate i stedet for én per kort. Stopp himmelanimasjonen mens det scrolles.
   - Store myke skygger med filter: blur(34px) under karusellkort: tegn dem som bilde.
   - onScroll → setState hver frame (Fagperson, Lytt, Sesongfokus): kjør parallakse på UI-tråden
     (Reanimated/Animated med native driver) uten re-render.
   - Hold bakgrunnen under glasskort enkel: ett opakt lag (én WebGL-flate).
   - Glass (backdrop-filter) på kort som scroller er den største kostnaden per frame: hvert kort blurrer
     bakgrunnen på nytt mens det flytter seg. På undersider (mørk, jevn himmel bak) er kortene nå uten
     backdrop-filter (tweak «Glass på undersider»). I appen: bruk halvtransparent flate uten blur på
     scrollende lister, og ekte glass bare på faste elementer (tabbar, knapper, ark). Den gamle nordlyshimmelen
     bak undersidene (foto med filter, to WebGL-flater med blend «screen», blur(16px) over hele skjermen,
     ~180 animerte stjerner) måtte settes sammen på nytt for hver scroll-frame, og glasskortene blurret
     resultatet. Undersidene bruker nå samme himmel som hjem (tweak «Himmel på undersider»).
   - Ikke legg perspective/preserve-3d under glasskort.
   - Ikke kapre scroll i JS på mobil. Bruk plattformens ScrollView/momentum. */
(function () {
  if (window.__fiSmoothScroll) return;
  window.__fiSmoothScroll = true;
  var cfg = function () { return window.FI_SMOOTH || { on: true, lerp: 0.1 }; };
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var ST = new WeakMap(), KIND = new WeakMap();
  var streak = { until: 0, smooth: false };

  /* loopende animasjoner (alle, også inline) pauses via Web Animations API mens det scrolles:
     ingen klasse-/stilendring, så ingen omberegning av stil ved start/stopp. Inngangsanimasjoner (endelige) røres ikke. */
  var held = [];
  function holdLoops() {
    if (!document.getAnimations) return;
    try {
      held = document.getAnimations().filter(function (a) {
        if (a.playState !== 'running' || !a.effect || a.effect.getTiming().iterations !== Infinity) return false;
        var t = a.effect.target; return !(t && t.closest && t.closest('.fu-carousel, [data-fi-anim-keep]'));
      });
      held.forEach(function (a) { a.pause(); });
    } catch (e) { held = []; }
  }
  function releaseLoops() { var h = held; held = []; h.forEach(function (a) { try { if (a.playState === 'paused') a.play(); } catch (e) {} }); }
  var idleT = 0, root = document.documentElement;
  function busy() {
    if (!window.__fiScrolling) { window.__fiScrolling = true; root.classList.add('fi-scroll-on'); holdLoops(); }
    clearTimeout(idleT);
    idleT = setTimeout(function () { window.__fiScrolling = false; root.classList.remove('fi-scroll-on'); releaseLoops(); }, 220);
  }
  function kind(el) {
    var k = KIND.get(el);
    if (k !== undefined) return k;
    var cs = getComputedStyle(el), ax = (cs.scrollSnapType || 'none').split(' ')[0];
    k = /(auto|scroll)/.test(cs.overflowY) ? ((ax === 'y' || ax === 'both' || ax === 'block') ? 'native' : 'y') : null;
    KIND.set(el, k);
    return k;
  }
  function canMove(el, dy) {
    var max = el.scrollHeight - el.clientHeight;
    if (max < 1) return false;
    var s = ST.get(el), pos = s && s.raf ? s.target : el.scrollTop;
    return dy > 0 ? pos < max - 0.5 : pos > 0.5;
  }
  function step(el, s, ts) {
    if (!el.isConnected || Math.abs(el.scrollTop - s.written) > 2) { s.raf = 0; return; }
    var dt = Math.min(64, (ts - s.t) || 16.7); s.t = ts;
    var lerp = Math.max(0.02, Math.min(0.6, +cfg().lerp || 0.1));
    s.cur += (s.target - s.cur) * (1 - Math.pow(1 - lerp, dt / 16.667));
    if (Math.abs(s.target - s.cur) < 0.4) s.cur = s.target;
    el.scrollTop = s.cur;
    s.written = el.scrollTop;
    busy();
    if (s.cur === s.target) { s.raf = 0; return; }
    s.raf = requestAnimationFrame(function (t) { step(el, s, t); });
  }
  function onWheel(e) {
    var now = performance.now();
    if (now > streak.until) streak.smooth = e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && e.deltaY % 1 === 0);
    streak.until = now + 320;
    var c = cfg();
    if (!streak.smooth || !c.on || mq.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var dy = e.deltaY;
    if (!dy) return;
    var t = e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement;
    var el = t && t.closest ? t.closest('.vibe-scroll') : null;
    while (el) {
      var k = kind(el);
      if (k === 'native') return;
      if (k === 'y' && canMove(el, dy)) break;
      el = el.parentElement ? el.parentElement.closest('.vibe-scroll') : null;
    }
    if (!el) return;
    if (e.deltaMode === 1) dy *= 16; else if (e.deltaMode === 2) dy *= el.clientHeight * 0.9;
    e.preventDefault();
    var s = ST.get(el);
    if (!s) { s = { raf: 0, target: 0, cur: 0, written: 0, t: 0 }; ST.set(el, s); }
    if (!s.raf) { s.cur = s.target = s.written = el.scrollTop; }
    s.target = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, s.target + dy));
    busy();
    if (!s.raf) { s.t = now; s.raf = requestAnimationFrame(function (ts) { step(el, s, ts); }); }
  }
  window.addEventListener('wheel', onWheel, { passive: false });
  document.addEventListener('scroll', function (e) {
    var el = e.target;
    if (el && el.classList && el.classList.contains('vibe-scroll')) busy();
  }, { capture: true, passive: true });
})();
