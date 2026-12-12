/* ============================================================
   VIBE — language layer (i18n.jsx)  ·  MUST load before every other
   component script. Provides a reactive global language ('no' | 'en'),
   an inline translate helper `tr(norsk, english)`, a `useLang()` React
   hook, and the LangToggle pill used in-app and through onboarding.

   How reactivity works: every screen is a plain (un-memoized) function
   component, so when the root <App> re-renders the whole tree re-renders.
   <App> calls useLang(), so flipping the language re-renders everything
   and every tr(...) call re-reads the active language. Top-level constant
   data that holds copy must therefore be built inside render (helper fns),
   never frozen at module-eval time.
   ============================================================ */
(function () {
  const KEY = 'vibe_lang_v1_nk';
  let lang = 'no';
  try { lang = localStorage.getItem(KEY) || 'no'; } catch (e) {}
  if (lang !== 'en' && lang !== 'no') lang = 'no';
  window.__vibeLang = lang;
  const subs = new Set();
  window.VIBE_LANG = {
    get: function () { return window.__vibeLang; },
    set: function (l) {
      if (l !== 'en' && l !== 'no') return;
      if (l === window.__vibeLang) return;
      window.__vibeLang = l;
      try { localStorage.setItem(KEY, l); } catch (e) {}
      if (typeof document !== 'undefined') document.documentElement.setAttribute('lang', l);
      subs.forEach(function (fn) { try { fn(l); } catch (e) {} });
    },
    subscribe: function (fn) { subs.add(fn); return function () { subs.delete(fn); }; }
  };
  /* inline translate: tr('norsk', 'english') → returns the active-language string.
     Falls back to the Norwegian source if an English string is missing. */
  window.tr = function (no, en) { return (window.__vibeLang === 'en' && en != null) ? en : no; };
  if (typeof document !== 'undefined') document.documentElement.setAttribute('lang', lang);
})();

/* re-render subscriber hook → [lang, setLang] */
window.useLang = function () {
  const set = React.useState(0)[1];
  React.useEffect(function () {
    return window.VIBE_LANG.subscribe(function () { set(function (n) { return n + 1; }); });
  }, []);
  return [window.__vibeLang, window.VIBE_LANG.set];
};

/* ---- NO | EN segmented toggle — matches the app's theme-coloured segmented
   controls (e.g. Serier/Enkeltøkter): frosted track + sliding --ink thumb that
   glides between options, --cream active text, --ink-2 inactive. Adapts to the
   active season/day-night theme automatically via the CSS vars. ---- */
function LangToggle({ dark, style }) {
  const [lang, setLang] = window.useLang();
  const opts = ['no', 'en'];
  const idx = opts.indexOf(lang) < 0 ? 0 : opts.indexOf(lang);
  return (
    <div role="group" aria-label="Språk / Language" style={{
      position: 'relative', display: 'flex', alignItems: 'center', padding: 4, borderRadius: 'var(--r-pill)',
      background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
      backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
      border: '1px solid var(--hairline)',
      boxShadow: '0 8px 22px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.5)', ...style
    }}>
      {/* sliding thumb — same motion as the segmented controls */}
      <div aria-hidden style={{
        position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc(50% - 4px)', borderRadius: 'var(--r-pill)',
        background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))', boxShadow: '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)',
        transform: idx === 0 ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform .42s cubic-bezier(.45,1.08,.45,1)'
      }} />
      {opts.map(function (o) {
        const on = lang === o;
        return (
          <button key={o} data-no-press onClick={function (e) { if (e) e.stopPropagation(); setLang(o); }}
            aria-pressed={on} aria-label={o === 'no' ? 'Norsk' : 'English'}
            style={{
              position: 'relative', zIndex: 1, flex: 1, cursor: 'pointer', border: 'none', background: 'transparent',
              borderRadius: 'var(--r-pill)', padding: '6px 16px',
              fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none',
              color: on ? 'var(--cream)' : 'var(--ink-2)', transition: 'color .3s var(--ease-calm)'
            }}>{o}</button>
        );
      })}
    </div>
  );
}

/* fixed top-corner mount used across the whole shell (app + onboarding) */
function LangPill({ dark }) {
  return (
    <div style={{ position: 'absolute', top: 46, left: 14, zIndex: 48, pointerEvents: 'auto' }}>
      <LangToggle dark={dark} />
    </div>
  );
}

Object.assign(window, { LangToggle, LangPill });
