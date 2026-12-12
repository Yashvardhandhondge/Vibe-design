/* ============================================================
   VIBE Admin — Sections 6–15 (structured pages)
   Media · Shop · Innsikt · Hjem · AI · Wearables · Onboarding ·
   Tekst & språk · Varsler · Brukere & tilgang
   ============================================================ */

/* ---------------- 13 · MEDIA-BIBLIOTEK ---------------- */
function MediaSection() {
  const assets = [
    { n: 'morgenfokus.m4a', t: 'audio', meta: '10:04 · 9,2 MB' }, { n: 'kveldsro.m4a', t: 'audio', meta: '20:11 · 18,4 MB' },
    { n: 'nordic-aurora.jpg', t: 'image', meta: '2400×1600' }, { n: 'nordic-fjord.jpg', t: 'image', meta: '2400×1600' },
    { n: 'nordic-forest.jpg', t: 'image', meta: '2400×1600' }, { n: 'vibe-mark.png', t: 'image', meta: '512×512' },
    { n: 'welcome-founder.mp4', t: 'video', meta: '0:48 · 24 MB' }, { n: 'regn-paa-tak.m4a', t: 'audio', meta: 'loop · 6 MB' },
    { n: 'cover-pust.jpg', t: 'image', meta: '1200×1200' }, { n: 'skogsbekk.m4a', t: 'audio', meta: 'loop · 5 MB' },
  ];
  const [f, setF] = aUseState('');
  const ic = { audio: 'music', image: 'image', video: 'film' };
  const list = assets.filter(a => !f || a.t === f);
  return (
    <div>
      <PageHead title="Media-bibliotek" desc="Lyd (R2), bilder og video. Sentral erstatning av assets.">
        <Btn variant="primary" icon="upload" onClick={() => window.adToast('Velg filer å laste opp …', 'upload')}>Last opp</Btn>
      </PageHead>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk i media…" filters={<FilterSelect value={f} onChange={setF} label="Alle typer" options={[{ value: 'audio', label: 'Lyd' }, { value: 'image', label: 'Bilde' }, { value: 'video', label: 'Video' }]} />} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 14 }}>
        {list.map(a => (
          <div key={a.n} onClick={() => window.adToast(a.n + ' — åpner', a.t === 'image' ? 'image' : a.t === 'video' ? 'film' : 'music')} className="ad-row" style={{ background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r)', overflow: 'hidden', boxShadow: 'var(--ad-sh)', cursor: 'pointer' }}>
            <div style={{ height: 110, background: a.t === 'image' ? 'linear-gradient(135deg,#cfd6e6,#aab3cc)' : 'var(--ad-muted-bg)', display: 'grid', placeItems: 'center' }}>
              <Icon name={ic[a.t]} size={26} color={a.t === 'image' ? '#fff' : 'var(--ad-ink-3)'} /></div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.n}</div>
              <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11, color: 'var(--ad-ink-3)', marginTop: 3 }}>{a.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 9 · VIBESHOP ---------------- */
function ShopSection() {
  const [tab, setTab] = aUseState('produkter');
  const [rows, setRows] = aUseState(PRODUCTS);
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const cols = [
    { label: 'Produkt', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><span style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--ad-muted-bg)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name="package" size={16} color="var(--ad-ink-3)" /></span><span style={{ fontWeight: 600 }}>{r.name}</span></div> },
    { label: 'Kategori', render: r => r.cat },
    { label: 'Pris', render: r => <span style={{ fontVariantNumeric: 'tabular-nums' }}>NOK {NOK(r.price)}</span> },
    { label: 'Lager', align: 'center', render: r => <span style={{ color: r.stock === 0 ? 'var(--ad-danger)' : 'var(--ad-ink-2)', fontWeight: r.stock === 0 ? 600 : 400 }}>{r.stock}</span>, w: 80 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <div>
      <PageHead title="Vibeshop" desc="Produkter, lager, checkout og kampanjer." />
      <Tabs tabs={[{ id: 'produkter', label: 'Produkter', count: rows.length }, { id: 'checkout', label: 'Checkout & frakt' }, { id: 'kampanje', label: 'Kampanjekoder' }]} active={tab} onChange={setTab} />
      {tab === 'produkter' && <>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk produkt…" right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ id: '', name: '', price: 0, stock: 0, cat: 'Utstyr', status: 'utkast', variants: '—' })}>Nytt produkt</Btn>} />
        <Panel pad={false}><Table columns={cols} rows={rows} onRow={setEdit} /></Panel>
      </>}
      {tab === 'checkout' && <Panel title="Checkout & frakt"><FormGrid>
        <Field label="Valuta"><SelectInput value="NOK" onChange={() => {}} options={['NOK', 'EUR', 'USD']} /></Field>
        <Field label="Fri frakt over"><TextInput value="999" /></Field>
        <Field label="Standard frakt (NOK)"><TextInput value="79" /></Field>
        <Field label="Leveringstid"><TextInput value="2–4 virkedager" /></Field>
        <Field label="Betalingsmetoder" full hint="Vipps, kort, Klarna"><TextInput value="Vipps, Visa/Mastercard, Klarna" /></Field>
      </FormGrid></Panel>}
      {tab === 'kampanje' && <Panel pad={false}><Table columns={[
        { label: 'Kode', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontWeight: 600 }}>{r.c}</span> },
        { label: 'Rabatt', render: r => r.d }, { label: 'Brukt', render: r => r.u }, { label: 'Status', render: r => <Badge tone={r.s} dot>{r.s}</Badge> },
      ]} rows={[{ id: 1, c: 'VELKOMMEN20', d: '20%', u: '342', s: 'aktiv' }, { id: 2, c: 'SOMMER10', d: '10%', u: '88', s: 'aktiv' }, { id: 3, c: 'LANSERING', d: '149 NOK', u: '510', s: 'arkivert' }]} /></Panel>}
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? 'Rediger produkt' : 'Nytt produkt'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !edit.id; if (isNew) setRows([{ ...edit, id: 'pr' + Date.now() }, ...rows]); else setRows(rows.map(r => r.id === edit.id ? edit : r)); setEdit(null); window.adToast(isNew ? 'Produkt opprettet' : 'Produkt lagret'); }}>Lagre</Btn></>}>
        {edit && <FormGrid>
          <Field label="Navn" full><TextInput value={edit.name} onChange={v => set('name', v)} /></Field>
          <Field label="Pris (NOK)"><TextInput type="number" value={edit.price} onChange={v => set('price', +v)} /></Field>
          <Field label="Lager"><TextInput type="number" value={edit.stock} onChange={v => set('stock', +v)} /></Field>
          <Field label="Kategori"><SelectInput value={edit.cat} onChange={v => set('cat', v)} options={['Utstyr', 'Hjem', 'Klær', 'Tilbehør']} /></Field>
          <Field label="Status"><SelectInput value={edit.status} onChange={v => set('status', v)} options={statusOptions} /></Field>
          <Field label="Varianter" full><TextInput value={edit.variants} onChange={v => set('variants', v)} /></Field>
          <Field label="Produktbilder" full hint="Første bilde brukes som hovedbilde">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {(edit.images || []).map((img, i) => (
                <span key={i} style={{ position: 'relative', width: 76, height: 76, borderRadius: 10, background: 'linear-gradient(135deg,#cfd6e6,#aab3cc)', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                  <Icon name="image" size={18} color="#fff" />
                  {i === 0 && <span style={{ position: 'absolute', left: 0, bottom: 0, right: 0, background: 'rgba(20,24,36,.6)', color: '#fff', fontFamily: 'var(--ad-font)', fontSize: 9, fontWeight: 700, textAlign: 'center', padding: '1px 0' }}>HOVED</span>}
                  <button onClick={() => set('images', edit.images.filter((_, x) => x !== i))} style={{ position: 'absolute', top: 3, right: 3, width: 18, height: 18, borderRadius: '50%', border: 'none', background: 'rgba(20,24,36,.7)', color: '#fff', cursor: 'pointer', display: 'grid', placeItems: 'center' }}><Icon name="x" size={11} /></button>
                </span>
              ))}
              <button onClick={() => set('images', [...(edit.images || []), 'produkt-' + ((edit.images || []).length + 1) + '.jpg'])}
                style={{ width: 76, height: 76, borderRadius: 10, border: '1px dashed var(--ad-bd)', background: 'var(--ad-bg)', cursor: 'pointer', display: 'grid', placeItems: 'center', color: 'var(--ad-ink-3)' }}>
                <Icon name="plus" size={20} /></button>
            </div>
          </Field>
        </FormGrid>}
      </Drawer>
    </div>
  );
}

/* ---------------- 15 · INNSIKT (analytics) ---------------- */
function AnalyticsSection() {
  const bars = [{ k: 'M', v: 320 }, { k: 'T', v: 410 }, { k: 'O', v: 380 }, { k: 'T', v: 520 }, { k: 'F', v: 610 }, { k: 'L', v: 540 }, { k: 'S', v: 720 }];
  const funnel = [['Besøk', 100, '48 200'], ['Registrert', 42, '20 240'], ['Aktivert', 28, '13 500'], ['Betalende', 6.4, '3 084']];
  return (
    <div>
      <PageHead title="Innsikt for drift" desc="Innholds-ytelse, konvertering, eventer og salg.">
        <FilterSelect value="30d" onChange={() => {}} label="" options={[{ value: '7d', label: 'Siste 7 dager' }, { value: '30d', label: 'Siste 30 dager' }, { value: '90d', label: 'Siste 90 dager' }]} />
      </PageHead>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 18 }}>{KPIS.map(k => <KPI key={k.label} {...k} />)}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginBottom: 16 }}>
        <Panel title="Aktive økter per dag"><MiniBars data={bars} /></Panel>
        <Panel title="Konverteringstrakt">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {funnel.map(([l, pct, n]) => (
              <div key={l}><div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--ad-font)', fontSize: 12.5, marginBottom: 5 }}><span style={{ color: 'var(--ad-ink-2)', fontWeight: 600 }}>{l}</span><span style={{ color: 'var(--ad-ink-3)' }}>{n} · {pct}%</span></div>
                <div style={{ height: 9, borderRadius: 9, background: 'var(--ad-muted-bg)', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: pct + '%', background: 'var(--ad-accent)' }} /></div></div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Mest spilte økter" pad={false}>
        <Table columns={[
          { label: 'Økt', render: r => <span style={{ fontWeight: 600 }}>{r.title}</span> },
          { label: 'Kategori', render: r => catName(r.cat) },
          { label: 'Avspillinger', align: 'right', render: r => <span style={{ fontVariantNumeric: 'tabular-nums' }}>{NOK(r.plays)}</span> },
          { label: 'Fullføring', align: 'right', render: (r) => (60 + (r.plays % 35)) + '%' },
        ]} rows={TOP_SESSIONS} />
      </Panel>
      <div style={{ marginTop: 16 }}><Panel title="Vekstmekanikk (deling)" desc="App-mekanikker uten innhold å administrere — kun måling.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {GROWTH_KPIS.map(k => (
            <div key={k.label} className="ad-lift" style={{ background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r)', padding: '16px 18px', boxShadow: 'var(--ad-sh)' }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)', marginBottom: 11 }}><Icon name={k.icon} size={17} /></span>
              <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', fontWeight: 500 }}>{t(k.label)}</div>
              <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 23, color: 'var(--ad-ink)', letterSpacing: '-.02em', margin: '6px 0 5px' }}>{k.val}</div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--ad-font)', fontSize: 12, fontWeight: 600, color: k.up ? 'var(--ad-ok)' : 'var(--ad-danger)' }}><Icon name={k.up ? 'trending-up' : 'trending-down'} size={14} />{k.delta}</div>
            </div>
          ))}
        </div>
      </Panel></div>
    </div>
  );
}

/* ---------------- 6 · HJEM-SKJERM ---------------- */
function HomeSection() {
  const [mods, setMods] = aUseState(HOME_MODULES);
  const dnd = useDnd(mods, setMods);
  return (
    <div>
      <PageHead title="Hjem-skjerm & oppsett" desc="Rekkefølge og synlighet på moduler, anbefalinger og tab-bar." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16, alignItems: 'start' }}>
        <Panel title="Moduler på hjem" desc="Dra for å endre rekkefølge. Slå av/på synlighet.">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {mods.map((m, i) => (
              <div key={m.id} {...dnd.props(i)} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)', cursor: 'grab' }}>
                <Icon name="grip-vertical" size={16} color="var(--ad-ink-3)" />
                <span style={{ flex: 1, fontFamily: 'var(--ad-font)', fontSize: 13.5, fontWeight: 500, color: 'var(--ad-ink)' }}>{m.name}</span>
                <Toggle on={m.on} onChange={v => setMods(mods.map(x => x.id === m.id ? { ...x, on: v } : x))} /></div>
            ))}
          </div>
        </Panel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Panel title="Daglig hilsen"><FormGrid cols={1}>
            <Field label="Morgen"><TextInput value="god morgen, {navn}" /></Field>
            <Field label="Kveld"><TextInput value="god kveld, {navn}" /></Field></FormGrid></Panel>
          <Panel title="Fremhevet"><FormGrid cols={1}>
            <Field label="Dagens økt"><SelectInput value="s1" onChange={() => {}} options={SESSIONS.map(s => ({ value: s.id, label: s.title }))} /></Field>
            <Field label="Banner-kampanje"><SelectInput value="founders" onChange={() => {}} options={[{ value: 'founders', label: 'Founders-pris' }, { value: 'none', label: 'Ingen' }]} /></Field></FormGrid></Panel>
          <Panel title="Tab-bar"><div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {['Hjem', 'Utforsk', 'Veiviser', 'Innsikt', 'Profil'].map((t, i) => <div key={t} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{t}</span><Toggle on={i < 5} onChange={() => {}} /></div>)}
          </div></Panel>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 7 · AI-VEIVISER ---------------- */
function AiSection() {
  const [prompts, setPrompts] = aUseState(AI_PROMPTS);
  const [on, setOn] = aUseState(true);
  return (
    <div>
      <PageHead title="AI-veiviser" desc="Hurtigforslag, tilstand→innhold-mapping, persona og seed-meldinger.">
        <Toggle on={on} onChange={setOn} label={on ? 'Aktiv' : 'Av'} />
      </PageHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>
        <Panel title="Hurtigforslag (quick prompts)" desc="Forslagene brukeren ser i veiviseren.">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {prompts.map((p, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 9px 7px 13px', borderRadius: 999, background: 'var(--ad-accent-soft)', border: '1px solid var(--ad-accent-bd)', fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink)' }}>
                {p}<button onClick={() => setPrompts(prompts.filter((_, x) => x !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', color: 'var(--ad-ink-3)' }}><Icon name="x" size={13} /></button></span>
            ))}
          </div>
          <Btn variant="secondary" size="sm" icon="plus" onClick={() => setPrompts([...prompts, 'nytt forslag'])}>Legg til forslag</Btn>
        </Panel>
        <Panel title="Persona & tone"><FormGrid cols={1}>
          <Field label="Tone"><SelectInput value="varm" onChange={() => {}} options={[{ value: 'varm', label: 'Varm & støttende' }, { value: 'rolig', label: 'Rolig & nøktern' }, { value: 'energisk', label: 'Energisk' }]} /></Field>
          <Field label="Velkomstmelding (seed)"><Textarea value="Hei! Hvordan har du det akkurat nå? Jeg finner en økt som passer." rows={3} /></Field>
        </FormGrid></Panel>
      </div>
      <div style={{ marginTop: 16 }}><Panel title="Tilstand → innhold" desc="Hvilken kategori AI anbefaler for hver tilstand." pad={false}>
        <Table columns={[
          { label: 'Tilstand', render: r => <span style={{ fontWeight: 600 }}>{r.s}</span> },
          { label: 'Anbefaler', render: r => <SelectInput value={r.c} onChange={() => {}} options={catOptions} /> },
        ]} rows={[{ id: 1, s: 'jeg er sliten', c: 'rest' }, { id: 2, s: 'trenger fokus', c: 'presence' }, { id: 3, s: 'vil sove bedre', c: 'rest' }, { id: 4, s: 'litt stresset', c: 'breath' }]} />
      </Panel></div>
    </div>
  );
}

/* ---------------- 8 · WEARABLES & INNSIKT ---------------- */
function WearablesSection() {
  const [devs, setDevs] = aUseState(WEARABLES);
  const [metrics, setMetrics] = aUseState(METRICS);
  return (
    <div>
      <PageHead title="Wearables & innsikt" desc="Støttede enheter og hvilke metrikker innsikt-dashboardet viser." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>
        <Panel title="Støttede enheter">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {devs.map(d => (
              <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
                <span style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--ad-muted-bg)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name={d.glyph} size={16} color="var(--ad-ink-2)" /></span>
                <div style={{ flex: 1 }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>{d.name}</div>
                  <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)' }}>{d.users ? NOK(d.users) + ' tilkoblet' : 'ikke lansert'}</div></div>
                <Badge tone={d.status} dot>{d.status}</Badge>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Innsikt-metrikker" desc="Hva som vises i appens innsikt-dashboard.">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {metrics.map(m => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Toggle on={m.on} onChange={v => setMetrics(metrics.map(x => x.id === m.id ? { ...x, on: v } : x))} />
                <span style={{ flex: 1, fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{m.name}</span>
                <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>mål</span>
                <input value={m.target} onChange={e => setMetrics(metrics.map(x => x.id === m.id ? { ...x, target: e.target.value } : x))} style={{ width: 56, padding: '5px 8px', border: '1px solid var(--ad-bd)', borderRadius: 6, fontFamily: 'var(--ad-font)', fontSize: 12.5, textAlign: 'center', outline: 'none', color: 'var(--ad-ink)' }} />
                <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)', width: 38 }}>{m.unit}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ---------------- 10 · ONBOARDING ---------------- */
function OnboardingSection() {
  const [steps, setSteps] = aUseState([
    { id: 1, t: 'Velkommen', d: 'Splash + merkevare' }, { id: 2, t: 'Hva ønsker du?', d: 'Mål-valg (fokus/ro/søvn/energi)' },
    { id: 3, t: 'Din rytme', d: 'Når vil du praktisere?' }, { id: 4, t: 'Koble wearable', d: 'Valgfritt' }, { id: 5, t: 'Founders-tilbud', d: 'Paywall' },
  ]);
  const dnd = useDnd(steps, setSteps);
  const vidRef = aUseRef(null);
  const [vid, setVid] = aUseState({ name: 'welcome-founder.mp4', url: 'https://cdn.vibe.no/welcome-founder.mp4', objUrl: '', heading: 'Velkommen til VIBE', body: 'Et lite hei fra grunnleggeren — ta deg tid til å puste, og finn din flyt.' });
  const onPickVid = (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    setVid(v => ({ ...v, name: f.name, objUrl: URL.createObjectURL(f), url: '' }));
    window.adToast('Video lastet opp', 'video');
  };
  return (
    <div>
      <PageHead title="Onboarding & nye brukere" desc="Onboarding-steg, splash-tekster, velkomstvideo og innlogging." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16, alignItems: 'start' }}>
        <Panel title="Onboarding-steg" desc="Dra for å endre rekkefølge.">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {steps.map((s, i) => (
              <div key={s.id} {...dnd.props(i)} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)', cursor: 'grab' }}>
                <Icon name="grip-vertical" size={16} color="var(--ad-ink-3)" />
                <span style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)', display: 'grid', placeItems: 'center', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 11.5, flex: '0 0 auto' }}>{i + 1}</span>
                <div style={{ flex: 1 }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>{s.t}</div><div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)' }}>{s.d}</div></div>
              </div>
            ))}
          </div>
        </Panel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Panel title="Splash & intro"><FormGrid cols={1}>
            <Field label="Wordmark-tagline"><TextInput value="finn din flyt." /></Field>
            <Field label="Intro-undertittel"><TextInput value="pust inn. pust ut." /></Field></FormGrid></Panel>
          <Panel title="Velkomstvideo" desc="Videoen og teksten som vises i pop-upen for nye brukere."><FormGrid cols={1}>
            <Field label="Videofil" hint="MP4 eller WebM · maks 1080p anbefalt">
              <input ref={vidRef} type="file" accept="video/*" onChange={onPickVid} style={{ display: 'none' }} />
              <div onClick={() => vidRef.current && vidRef.current.click()} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '12px 14px', border: '1.5px dashed var(--ad-accent-bd)', background: 'var(--ad-accent-soft)', borderRadius: 'var(--ad-r-sm)', cursor: 'pointer' }}>
                <span style={{ width: 40, height: 40, flex: '0 0 auto', borderRadius: 10, background: 'var(--ad-accent-grad)', display: 'grid', placeItems: 'center', color: '#fff' }}><Icon name="clapperboard" size={20} color="#fff" /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13, color: 'var(--ad-ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{vid.name || 'Ingen fil valgt'}</div>
                  <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)' }}>{t('Klikk for å laste opp video')}</div>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-accent)' }}><Icon name="upload" size={15} />{t('Last opp')}</span>
              </div>
              {vid.objUrl && <video src={vid.objUrl} controls style={{ width: '100%', marginTop: 10, borderRadius: 'var(--ad-r-sm)', border: '1px solid var(--ad-bd)', background: '#000', maxHeight: 200 }} />}
            </Field>
            <Field label="Eller kilde-URL" hint="Brukes hvis ingen fil er lastet opp."><TextInput value={vid.url} onChange={v => setVid(s => ({ ...s, url: v, objUrl: '' }))} placeholder="https://cdn.vibe.no/….mp4" /></Field>
            <Field label="Overskrift" hint="Vises øverst i pop-upen."><TextInput value={vid.heading} onChange={v => setVid(s => ({ ...s, heading: v }))} placeholder="Velkommen til VIBE" /></Field>
            <Field label="Tekst" hint="Vises under overskriften i pop-upen."><Textarea value={vid.body} onChange={v => setVid(s => ({ ...s, body: v }))} rows={3} placeholder="Skriv en kort velkomsthilsen…" /></Field>
            <Field label="Vis for nye brukere"><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}><span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>Etter onboarding</span><Toggle on={true} onChange={() => {}} /></div></Field>
            <div>
              <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', marginBottom: 7 }}>{t('Forhåndsvisning av pop-up')}</div>
              <div style={{ borderRadius: 'var(--ad-r)', overflow: 'hidden', border: '1px solid var(--ad-bd)', background: 'var(--ad-surface)', boxShadow: 'var(--ad-sh)' }}>
                <div style={{ position: 'relative', aspectRatio: '16 / 9', background: vid.objUrl ? '#000' : 'var(--grad-night, linear-gradient(165deg,#1A1B33,#0F1024))', display: 'grid', placeItems: 'center' }}>
                  {vid.objUrl ? <video src={vid.objUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(2px)', display: 'grid', placeItems: 'center', color: '#fff' }}><Icon name="play" size={22} color="#fff" /></span>}
                </div>
                <div style={{ padding: '14px 16px 16px' }}>
                  <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 16, color: 'var(--ad-ink)' }}>{vid.heading || 'Overskrift'}</div>
                  <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)', lineHeight: 1.55, marginTop: 5 }}>{vid.body || 'Tekst som vises i pop-upen.'}</div>
                </div>
              </div>
            </div></FormGrid></Panel>
          <Panel title="Innlogging"><div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {['E-post', 'Apple', 'Google', 'Vipps'].map((p, i) => <div key={p} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{p}</span><Toggle on={i < 3} onChange={() => {}} /></div>)}
          </div></Panel>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 11 · TEKST & SPRÅK ---------------- */
function CopySection() {
  const [rows, setRows] = aUseState(COPY_ROWS);
  const upd = (i, lang, v) => setRows(rows.map((r, x) => x === i ? { ...r, [lang]: v } : r));
  return (
    <div>
      <PageHead title="Tekst & språk" desc="Redigerbar UI-copy side om side (norsk / engelsk).">
        <Btn variant="primary" icon="plus" onClick={() => window.adToast('Ny tekststreng lagt til', 'plus')}>Ny streng</Btn>
      </PageHead>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk i tekststrenger…" />
      <Panel pad={false}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.4fr', gap: 0, padding: '11px 16px', borderBottom: '1px solid var(--ad-bd)', fontFamily: 'var(--ad-font)', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ad-ink-3)' }}>
          <span>Nøkkel</span><span>Norsk</span><span>English</span></div>
        {rows.map((r, i) => (
          <div key={r.key} style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.4fr', gap: 12, padding: '10px 16px', alignItems: 'center', borderBottom: i < rows.length - 1 ? '1px solid var(--ad-bd-2)' : 'none' }}>
            <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{r.key}</span>
            <input value={r.no} onChange={e => upd(i, 'no', e.target.value)} style={{ ...adInput, padding: '7px 10px' }} />
            <input value={r.en} onChange={e => upd(i, 'en', e.target.value)} style={{ ...adInput, padding: '7px 10px' }} />
          </div>
        ))}
      </Panel>
    </div>
  );
}

/* ---------------- 12 · VARSLER ---------------- */
function NotifySection() {
  return (
    <div>
      <PageHead title="Varsler & livssyklus" desc="Påminnelser, streak-varsler, e-postmaler og nyhetsbrev." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>
        <Panel title="Push-varsler"><div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Daglig påminnelse"><div style={{ display: 'flex', gap: 10 }}><TextInput type="time" value="07:30" /><Toggle on={true} onChange={() => {}} /></div></Field>
          {[['Streak i fare', true], ['Nytt innhold', true], ['Live-event starter snart', false], ['Ukentlig oppsummering', true]].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{l}</span><Toggle on={v} onChange={() => {}} /></div>))}
        </div></Panel>
        <Panel title="E-postmaler (Resend)" pad={false}>
          <Table columns={[
            { label: 'Mal', render: r => <span style={{ fontWeight: 600 }}>{r.t}</span> },
            { label: 'Utløser', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.x}</span> },
            { label: 'Status', render: r => <Badge tone={r.s} dot>{r.s}</Badge> },
          ]} rows={[{ id: 1, t: 'Velkommen', x: 'Ny bruker', s: 'aktiv' }, { id: 2, t: 'Kvittering', x: 'Kjøp', s: 'aktiv' }, { id: 3, t: 'Prøveperiode slutter', x: 'Dag 5', s: 'aktiv' }, { id: 4, t: 'Vi savner deg', x: 'Inaktiv 14d', s: 'utkast' }]} onRow={(r) => window.adToast('Åpner mal: ' + r.t, 'mail')} />
        </Panel>
      </div>
      <div style={{ marginTop: 16 }}><Panel title="Nyhetsbrev"><FormGrid>
        <Field label="Integrasjon"><SelectInput value="resend" onChange={() => {}} options={[{ value: 'resend', label: 'Resend' }, { value: 'mailchimp', label: 'Mailchimp' }]} /></Field>
        <Field label="Abonnenter"><TextInput value="8 420" /></Field>
        <Field label="Dobbel opt-in" full><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}><span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>Krev bekreftelse på e-post</span><Toggle on={true} onChange={() => {}} /></div></Field>
      </FormGrid></Panel></div>
    </div>
  );
}

/* ---------------- 14 · BRUKERE & TILGANG ---------------- */
function AccessSection() {
  const [tab, setTab] = aUseState('brukere');
  const [users, setUsers] = aUseState(USERS);
  const [uEdit, setUEdit] = aUseState(null);
  const [uq, setUq] = aUseState('');
  const setU = (k, v) => setUEdit(e => ({ ...e, [k]: v }));
  const uList = users.filter(u => !uq || u.name.toLowerCase().includes(uq.toLowerCase()) || u.email.toLowerCase().includes(uq.toLowerCase()) || (u.username || '').toLowerCase().includes(uq.toLowerCase()));
  const saveU = () => {
    const orig = users.find(u => u.id === uEdit.id);
    const changed = orig && orig.username !== uEdit.username;
    const hist = changed ? [...(uEdit.unameHistory || []), orig.username] : (uEdit.unameHistory || []);
    setUsers(users.map(u => u.id === uEdit.id ? { ...uEdit, unameHistory: hist } : u));
    setUEdit(null); window.adToast(changed ? 'Brukernavn endret' : 'Endringer lagret');
  };
  const uCols = [
    { label: 'Bruker', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><Avatar name={r.name} size={32} /><div><div style={{ fontWeight: 600 }}>{r.name}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>{r.email}</div></div></div> },
    { label: 'Brukernavn', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, color: 'var(--ad-ink-2)' }}>@{r.username}</span>, w: 130 },
    { label: 'Abonnement', render: r => r.sub },
    { label: 'Søkbar', align: 'center', render: r => r.searchable ? <Icon name="eye" size={15} color="var(--ad-ok)" /> : <Icon name="eye-off" size={15} color="var(--ad-ink-3)" />, w: 80 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 100 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <div>
      <PageHead title="Brukere & tilgang" desc="Brukerliste, admin-roller og personvern." />
      <Tabs tabs={[{ id: 'brukere', label: 'Brukere', count: USERS.length }, { id: 'roller', label: 'Admin-roller', count: ROLES.length }, { id: 'gdpr', label: 'Personvern' }]} active={tab} onChange={setTab} />
      {tab === 'brukere' && <>
        <Toolbar search={uq} onSearch={setUq} placeholder="Søk bruker, brukernavn eller e-post…" filters={<FilterSelect value="" onChange={() => {}} label="Alle abonnement" options={['Gratis', 'Premium']} />} right={<Btn variant="secondary" icon="download" onClick={() => window.adToast('Eksporterer brukerliste (CSV) …', 'download')}>Eksporter</Btn>} />
        <Panel pad={false}><Table columns={uCols} rows={uList} onRow={setUEdit} /></Panel>
      </>}
      {tab === 'roller' && <Panel pad={false}><Table columns={[
        { label: 'Rolle', render: r => <span style={{ fontWeight: 600 }}>{r.role}</span> },
        { label: 'Person', render: r => r.who }, { label: 'Tilgang', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.scope}</span> },
        { label: '', align: 'right', render: () => <Btn variant="ghost" size="sm" icon="pencil" onClick={() => window.adToast('Rediger rolle-tilgang', 'shield-check')}>Endre</Btn> },
      ]} rows={ROLES} /></Panel>}
      {tab === 'gdpr' && <Panel title="Personvern (GDPR)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 460 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>Dataeksport</div><div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>Last ned all data for en bruker</div></div><Btn variant="secondary" size="sm" icon="download" onClick={() => window.adToast('Genererer dataeksport …', 'download')}>Eksporter</Btn></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>Slett bruker</div><div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>Permanent sletting (rett til å bli glemt)</div></div><Btn variant="danger" size="sm" icon="trash-2" onClick={() => window.adToast('Sletteforespørsel registrert', 'trash-2')}>Slett</Btn></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>Oppbevaringstid</div><div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>Inaktive kontoer</div></div><SelectInput value="24" onChange={() => {}} options={[{ value: '12', label: '12 mnd' }, { value: '24', label: '24 mnd' }, { value: '36', label: '36 mnd' }]} /></div>
        </div>
      </Panel>}

      <Drawer open={!!uEdit} onClose={() => setUEdit(null)} title={uEdit ? uEdit.name : ''}
        footer={uEdit && <><Btn variant="ghost" onClick={() => setUEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={saveU}>Lagre</Btn></>}>
        {uEdit && <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 20 }}>
            <Avatar name={uEdit.name} size={48} />
            <div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 16, color: 'var(--ad-ink)' }}>{uEdit.name}</div>
              <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)' }}>{uEdit.email} · {uEdit.sub}</div></div>
          </div>
          <FormGrid cols={1}>
            <Field label="Vis & endre brukernavn" hint="Endre/nullstill ved upassende navn">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 16, fontWeight: 600, color: 'var(--ad-ink-3)' }}>@</span>
                <TextInput value={uEdit.username} onChange={v => setU('username', v.replace(/\s/g, '').toLowerCase())} />
                <Btn variant="secondary" size="sm" icon="rotate-ccw" onClick={() => { setU('username', 'bruker' + Math.floor(Math.random() * 9000 + 1000)); window.adToast('Brukernavn nullstilt', 'rotate-ccw'); }}>Nullstill</Btn>
              </div>
            </Field>
            <Field label="Tidligere brukernavn">
              <div style={{ ...adInput, background: 'var(--ad-bg)', color: 'var(--ad-ink-2)', minHeight: 38, display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                {(uEdit.unameHistory && uEdit.unameHistory.length) ? uEdit.unameHistory.map((h, i) => <span key={i} style={{ fontFamily: 'var(--ad-mono)', fontSize: 12, background: 'var(--ad-muted-bg)', borderRadius: 999, padding: '3px 9px' }}>@{h}</span>) : <span style={{ fontSize: 12.5, color: 'var(--ad-ink-3)' }}>{t('Ingen tidligere')}</span>}
              </div>
            </Field>
            <Field label="Søkbarhet" hint="Speiler brukerens personverninnstilling">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
                <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>{uEdit.searchable ? t('Søkbar') : t('Ikke søkbar')}</span><Toggle on={uEdit.searchable} onChange={v => setU('searchable', v)} /></div>
            </Field>
          </FormGrid>
        </>}
      </Drawer>
    </div>
  );
}

Object.assign(window, { MediaSection, ShopSection, AnalyticsSection, HomeSection, AiSection, WearablesSection, OnboardingSection, CopySection, NotifySection, AccessSection, NewsletterSection });

/* ---------------- NYHETSBREV ---------------- */
function NewsletterSubscribers() {
  const [subs, setSubs] = aUseState(SUBSCRIBERS);
  const [q, setQ] = aUseState('');
  const [fSeg, setFSeg] = aUseState('');
  const [fStatus, setFStatus] = aUseState('');
  const list = subs.filter(s => (!q || s.name.toLowerCase().includes(q.toLowerCase()) || s.email.toLowerCase().includes(q.toLowerCase()))
    && (!fSeg || s.segment === fSeg) && (!fStatus || s.status === fStatus));
  const active = subs.filter(s => s.status === 'aktiv').length;
  const cols = [
    { label: 'Abonnent', render: s => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><Avatar name={s.name} size={32} />
      <div><div style={{ fontWeight: 600 }}>{s.name}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>{s.email}</div></div></div> },
    { label: 'Segment', render: s => <span style={{ color: 'var(--ad-ink-2)' }}>{s.segment}</span> },
    { label: 'Kilde', render: s => <Badge tone={s.source === 'B2B' ? 'premium' : 'muted'}>{s.source}</Badge> },
    { label: 'Påmeldt', render: s => <span style={{ color: 'var(--ad-ink-3)', fontSize: 12.5 }}>{s.joined}</span> },
    { label: 'Status', render: s => <Badge tone={s.status} dot>{s.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: s => <button onClick={() => { setSubs(subs.filter(x => x.id !== s.id)); window.adToast('Abonnent fjernet'); }} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', color: 'var(--ad-ink-3)' }} title="Fjern"><Icon name="trash-2" size={15} /></button>, w: 44 },
  ];
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Totalt" val={NOK(8420)} />
        <KPI label="Aktive" val={NOK(7980)} delta="94,8%" up={true} />
        <KPI label="Pauset" val="312" />
        <KPI label="Avmeldt (30d)" val="128" delta="1,5%" up={false} />
      </div>
      <Toolbar search={q} onSearch={setQ} placeholder="Søk navn eller e-post…"
        filters={<><FilterSelect value={fSeg} onChange={setFSeg} label="Alle segmenter" options={NL_AUDIENCES} />
          <FilterSelect value={fStatus} onChange={setFStatus} label="Alle statuser" options={[{ value: 'aktiv', label: 'Aktiv' }, { value: 'pauset', label: 'Pauset' }, { value: 'avmeldt', label: 'Avmeldt' }]} /></>}
        right={<><Btn variant="secondary" icon="download" onClick={() => window.adToast('Eksporterer abonnenter (CSV) …', 'download')}>Eksporter</Btn><Btn variant="primary" icon="user-plus" onClick={() => window.adToast('Legg til abonnent', 'user-plus')}>Ny abonnent</Btn></>} />
      <Panel pad={false}><Table columns={cols} rows={list} onRow={(s) => window.adToast(s.name + ' — åpner abonnent', 'user')} /></Panel>
      <div style={{ marginTop: 12, fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)' }}>{list.length} av {subs.length} viste · {active} aktive</div>
    </>
  );
}

/* ---------------- NYHETSBREV (utsendelser) ---------------- */
function NewsletterSection() {
  const [tab, setTab] = aUseState('utsendelser');
  const [rows, setRows] = aUseState(NEWSLETTERS);
  const [q, setQ] = aUseState('');
  const [fStatus, setFStatus] = aUseState('');
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const list = rows.filter(r => (!q || r.subject.toLowerCase().includes(q.toLowerCase())) && (!fStatus || r.status === fStatus));
  const sent = rows.filter(r => r.status === 'sendt');
  const avgOpen = sent.length ? (sent.reduce((a, r) => a + r.open, 0) / sent.length).toFixed(1) : '0';
  const avgClick = sent.length ? (sent.reduce((a, r) => a + r.click, 0) / sent.length).toFixed(1) : '0';
  const blank = { id: '', subject: '', status: 'utkast', sent: '—', audience: 'Alle abonnenter', recipients: 8420, open: 0, click: 0, preview: '', body: '' };
  const save = () => { const isNew = !edit.id; if (isNew) setRows([{ ...edit, id: 'n' + Date.now() }, ...rows]); else setRows(rows.map(r => r.id === edit.id ? edit : r)); setEdit(null); window.adToast(isNew ? 'Nyhetsbrev opprettet' : 'Nyhetsbrev lagret'); };
  const cols = [
    { label: 'Emne', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <span style={{ width: 32, height: 32, borderRadius: 8, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)' }}><Icon name="mail" size={15} /></span>
      <div><div style={{ fontWeight: 600 }}>{r.subject}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 1, maxWidth: 340, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.preview}</div></div></div> },
    { label: 'Målgruppe', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.audience}</span> },
    { label: 'Mottakere', align: 'right', render: r => <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--ad-ink-2)' }}>{NOK(r.recipients)}</span>, w: 100 },
    { label: 'Åpning', align: 'right', render: r => r.status === 'sendt' ? <span style={{ fontWeight: 600, color: 'var(--ad-ok)' }}>{r.open}%</span> : <span style={{ color: 'var(--ad-ink-3)' }}>—</span>, w: 90 },
    { label: 'Klikk', align: 'right', render: r => r.status === 'sendt' ? <span style={{ color: 'var(--ad-ink-2)' }}>{r.click}%</span> : <span style={{ color: 'var(--ad-ink-3)' }}>—</span>, w: 80 },
    { label: 'Sendt / planlagt', render: r => <span style={{ color: 'var(--ad-ink-3)', fontSize: 12.5 }}>{r.sent}</span>, w: 150 },
    { label: 'Status', render: r => <Badge tone={r.status === 'sendt' ? 'aktiv' : r.status === 'planlagt' ? 'invitert' : 'utkast'} dot>{r.status}</Badge>, w: 110 },
  ];
  return (
    <div>
      <PageHead title="Nyhetsbrev" desc="Oversikt over alle nyhetsbrev-eposter — sendte, planlagte og utkast.">
        <Btn variant="secondary" icon="users" onClick={() => setTab('abonnenter')}>Abonnenter</Btn>
        <Btn variant="primary" icon="plus" onClick={() => setEdit(blank)}>Nytt nyhetsbrev</Btn>
      </PageHead>
      <Tabs tabs={[{ id: 'utsendelser', label: 'Utsendelser', count: rows.length }, { id: 'abonnenter', label: 'Abonnenter', count: SUBSCRIBERS.length }]} active={tab} onChange={setTab} />
      {tab === 'abonnenter' ? <NewsletterSubscribers /> : <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Abonnenter" val="8 420" delta="+312 (30d)" up={true} />
        <KPI label="Sendt totalt" val={String(sent.length)} />
        <KPI label="Snitt åpningsrate" val={avgOpen + '%'} delta="bransje 38%" up={true} />
        <KPI label="Snitt klikkrate" val={avgClick + '%'} delta="bransje 6%" up={true} />
      </div>
      <Toolbar search={q} onSearch={setQ} placeholder="Søk i nyhetsbrev…"
        filters={<FilterSelect value={fStatus} onChange={setFStatus} label="Alle statuser" options={[{ value: 'sendt', label: 'Sendt' }, { value: 'planlagt', label: 'Planlagt' }, { value: 'utkast', label: 'Utkast' }]} />} />
      <Panel pad={false}><Table columns={cols} rows={list} onRow={setEdit} /></Panel>
      </>}

      <Drawer open={!!edit} onClose={() => setEdit(null)} width={560} title={edit && edit.id ? (edit.status === 'sendt' ? 'Nyhetsbrev' : 'Rediger nyhetsbrev') : 'Nytt nyhetsbrev'}
        footer={edit && (edit.status === 'sendt'
          ? <><Btn variant="ghost" onClick={() => setEdit(null)}>Lukk</Btn><Btn variant="secondary" icon="copy" onClick={() => { setRows([{ ...edit, id: 'n' + Date.now(), status: 'utkast', sent: '—', subject: edit.subject + ' (kopi)' }, ...rows]); setEdit(null); window.adToast('Duplisert som utkast'); }}>Dupliser</Btn></>
          : <><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="secondary" icon="check" onClick={save}>Lagre utkast</Btn><Btn variant="primary" icon="send" onClick={() => { setRows(rows.map(r => r.id === edit.id ? { ...edit, status: 'planlagt' } : (edit.id ? r : r))); setEdit(null); window.adToast('Nyhetsbrev planlagt for sending', 'send'); }}>Planlegg</Btn></>)}>
        {edit && <>
          {edit.status === 'sendt' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
            {[['Mottakere', NOK(edit.recipients)], ['Åpningsrate', edit.open + '%'], ['Klikkrate', edit.click + '%']].map(([l, v]) => (
              <div key={l} style={{ background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)', padding: '12px 14px' }}>
                <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)' }}>{l}</div>
                <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 19, color: 'var(--ad-ink)' }}>{v}</div></div>))}
          </div>}
          <FormGrid>
            <Field label="Emne" full><TextInput value={edit.subject} onChange={v => set('subject', v)} placeholder="Emnelinje…" /></Field>
            <Field label="Målgruppe"><SelectInput value={edit.audience} onChange={v => set('audience', v)} options={NL_AUDIENCES} /></Field>
            <Field label="Send / planlagt"><TextInput value={edit.sent === '—' ? '' : edit.sent} onChange={v => set('sent', v)} placeholder="2026-06-10 09:00" /></Field>
            <Field label="Forhåndstekst (preview)" full><TextInput value={edit.preview} onChange={v => set('preview', v)} placeholder="Vises i innboksen ved siden av emnet" /></Field>
            <Field label="Innhold" full><Textarea value={edit.body || edit.preview} onChange={v => set('body', v)} rows={6} placeholder="Skriv nyhetsbrevets innhold…" /></Field>
            <Field label="Bilde / banner" full>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, border: '1px dashed var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
                <span style={{ width: 46, height: 46, borderRadius: 8, background: 'var(--ad-muted-bg)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name="image" size={18} color="var(--ad-ink-3)" /></span>
                <Btn variant="secondary" size="sm" icon="upload" onClick={() => window.adToast('Velg banner …', 'upload')}>Last opp banner</Btn>
              </div>
            </Field>
          </FormGrid>
          {edit.status !== 'sendt' && <div style={{ marginTop: 16 }}><Btn variant="ghost" size="sm" icon="eye" onClick={() => window.adToast('Sender testmail til deg …', 'send')}>Send test til meg</Btn></div>}
        </>}
      </Drawer>
    </div>
  );
}

/* Utbetalinger: se admin-settlement.jsx */
