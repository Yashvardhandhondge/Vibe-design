/* VIBE · bildeforvarming (referanse for utviklerne)
   Bildene i modulene skal være klare før overgangen starter, så de aldri popper inn midt i bevegelsen.
   1) Alle bilder appen bruker lastes og dekodes (img.decode()) rett etter oppstart, viktigste først.
   2) Image-objektene holdes i minnet (window.__fiImgCache), så nettleseren beholder de dekodede bildene.
   3) <img> i modulene bruker decoding="sync": bildet er allerede dekodet og males i første frame.
   I appen: forhåndslast bildene til neste skjerm når brukeren trykker (eller før), og vis skjermen først
   når bildet er dekodet (f.eks. expo-image/FastImage med prefetch, eller UIImage/Bitmap dekodet på forhånd). */
(function () {
  if (window.__fiImgCache) return;
  var base = function () { return window.VIBE_ASSETS || 'assets/'; };
  var cache = window.__fiImgCache = {};
  var first = ['need-energi.jpg', 'need-fokus.jpg', 'need-ro.jpg', 'nordic-forest.jpg', 'nordic-fjord.jpg', 'nordic-aurora.jpg'];
  var later = ['explore-courses.jpg', 'explore-experts.jpg', 'explore-live.jpg', 'explore-sound.jpg',
    'lh-cu-a.png', 'lh-cu-b.png', 'lh-cu-c.png', 'lh-aurora-a.png', 'lh-aurora-b.png',
    'lh-cloud-1.png', 'lh-cloud-2.png', 'lh-cloud-3.png', 'lh-cloud-deck.png', 'lh-deck.png', 'vibe-mark.png', 'vibe-logo.png'];
  function warm(f) {
    if (cache[f]) return Promise.resolve();
    var im = new Image(); im.decoding = 'async'; im.src = base() + f; cache[f] = im;
    return (im.decode ? im.decode() : new Promise(function (r) { im.onload = r; })).catch(function () {});
  }
  function run() {
    Promise.all(first.map(warm)).then(function () {
      var idle = window.requestIdleCallback || function (cb) { return setTimeout(cb, 60); };
      var i = 0; (function next() { if (i >= later.length) return; warm(later[i++]).then(function () { idle(next); }); })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
