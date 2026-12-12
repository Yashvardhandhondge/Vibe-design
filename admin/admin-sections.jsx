/* ============================================================
   VIBE Admin — Sections 2–5 (fully built)
   Instruktører · Stemninger · Eventer · Medlemskap
   ============================================================ */

/* ---------------- 2 · INSTRUKTØRER ---------------- */
function PeopleSection() {
  const [rows, setRows] = aUseState(INSTRUCTORS);
  const [tab, setTab] = aUseState('alle');
  const [q, setQ] = aUseState('');
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const list = rows.filter(r => (!q || r.name.toLowerCase().includes(q.toLowerCase())) && (tab === 'alle' || (tab === 'aktiv' ? r.status === 'aktiv' : r.status === 'invitert')));
  const cols = [
    { label: 'Navn', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Avatar name={r.name} color="var(--ad-accent)" />
      <div><div style={{ fontWeight: 600 }}>{r.name}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>{r.role}{r.cred ? ' · ' + r.cred : ''}</div></div></div> },
    { label: 'Økter', align: 'center', render: r => r.sessions, w: 80 },
    { label: 'Live & forum', align: 'center', render: r => <span style={{ display: 'inline-flex', gap: 6, justifyContent: 'center' }}>
      {r.canLive !== false && <Icon name="radio" size={15} color="var(--ad-accent)" />}
      {r.canForum !== false && <Icon name="messages-square" size={15} color="var(--ad-accent)" />}
      {(r.canLive === false && r.canForum === false) && <span style={{ color: 'var(--ad-ink-3)' }}>—</span>}</span>, w: 110 },
    { label: 'Avregning (okt)', align: 'right', render: r => { const P = window.SET_STATE && window.SET_STATE.periods['2026-10']; const row = P && P.rows.find(x => x.id === r.id); return <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--ad-ink-2)' }}>{row ? window.HRS(row.hours) + ' t' : '—'}</span>; }, w: 130 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <div>
      <PageHead title="Instruktører & fagteam" desc="Profiler, kreditering og avregningsdetaljer. Kompensasjon: 30 %-potten, se Utbetalinger.">
        <Btn variant="primary" icon="user-plus" onClick={() => setEdit({ id: '', name: '', role: '', cred: '', bio: '', sessions: 0, status: 'invitert' })}>Inviter instruktør</Btn>
      </PageHead>
      <Tabs tabs={[{ id: 'alle', label: 'Alle', count: rows.length }, { id: 'aktiv', label: 'Aktive', count: rows.filter(r => r.status === 'aktiv').length }, { id: 'invitert', label: 'Inviterte', count: rows.filter(r => r.status === 'invitert').length }]} active={tab} onChange={setTab} />
      <Toolbar search={q} onSearch={setQ} placeholder="Søk instruktør…" />
      <Panel pad={false}><Table columns={cols} rows={list} onRow={setEdit} /></Panel>



      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? edit.name : 'Inviter instruktør'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !edit.id; if (isNew) setRows([...rows, { ...edit, id: 'i' + Date.now() }]); else setRows(rows.map(r => r.id === edit.id ? edit : r)); setEdit(null); window.adToast(isNew ? 'Instruktør invitert' : 'Profil lagret'); }}>Lagre</Btn></>}>
        {edit && <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}><Avatar name={edit.name || '?'} color="var(--ad-accent)" size={56} />
            <Btn variant="secondary" size="sm" icon="upload" onClick={() => window.adToast('Velg bilde …', 'upload')}>Last opp bilde</Btn></div>
          <FormGrid>
            <Field label="Navn"><TextInput value={edit.name} onChange={v => set('name', v)} /></Field>
            <Field label="Kreditering" hint="f.eks. MD PhD"><TextInput value={edit.cred} onChange={v => set('cred', v)} /></Field>
            <Field label="Rolle / tittel" full><TextInput value={edit.role} onChange={v => set('role', v)} /></Field>
            <Field label="Bio" full><Textarea value={edit.bio} onChange={v => set('bio', v)} /></Field>
            <Field label="Sitat" full hint="Personlig sitat vist på instruktørprofilen"><Textarea value={edit.quote || ''} onChange={v => set('quote', v)} rows={2} placeholder="«…»" /></Field>
            <Field label="Status"><SelectInput value={edit.status} onChange={v => set('status', v)} options={['aktiv', 'invitert']} /></Field>
            <Field label="E-post"><TextInput type="email" value={edit.email || ''} onChange={v => set('email', v)} placeholder="navn@vibe.no" /></Field>
            <Field label="Telefon"><TextInput value={edit.phone || ''} onChange={v => set('phone', v)} placeholder="+47 000 00 000" /></Field>
            <Field label="Firmanavn"><TextInput value={edit.company || ''} onChange={v => set('company', v)} placeholder="Navn AS" /></Field>
            <Field label="Organisasjonsnummer"><TextInput value={edit.orgnr || ''} onChange={v => set('orgnr', v)} placeholder="000 000 000" /></Field>
            <Field label="E-post for avregning" hint="Avregningen sendes hit hver måned"><TextInput type="email" value={edit.setEmail || ''} onChange={v => set('setEmail', v)} placeholder="faktura@firma.no" /></Field>
            <Field label="Kontonummer" hint="For utbetaling fra potten"><TextInput value={edit.account || ''} onChange={v => set('account', v)} placeholder="0000 00 00000" /></Field>
          </FormGrid>
          <div style={{ marginTop: 18 }}><Panel title="Rolle & tillatelser" desc="Knytt live-kurs og forumdeltakelse til profilen.">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 34, height: 34, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)' }}><Icon name="radio" size={16} /></span>
                <div style={{ flex: 1 }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>{t('Kan holde live-kurs')}</div></div>
                <Toggle on={edit.canLive !== false} onChange={v => set('canLive', v)} /></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 34, height: 34, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)' }}><Icon name="messages-square" size={16} /></span>
                <div style={{ flex: 1 }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>{t('Kan delta i forum')}</div><div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 1 }}>{t('Vises med «Instruktør»-merket')}</div></div>
                <Toggle on={edit.canForum !== false} onChange={v => set('canForum', v)} /></div>
            </div>
          </Panel></div>
          {edit.id && (() => { const P = window.SET_STATE && window.SET_STATE.periods['2026-10']; const row = P && P.rows.find(x => x.id === edit.id); const C = row && window.setCompute ? window.setCompute(P, window.SET_STATE.settings).rows.find(x => x.id === edit.id) : null; return <div style={{ marginTop: 20 }}><Panel title="Avregning · Oktober 2026 (utkast)" pad>
            <div style={{ display: 'flex', gap: 26 }}>
              <div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>Økter publisert</div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 21, color: 'var(--ad-ink)' }}>{edit.sessions}</div></div>
              <div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>Krediterte timer</div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 21, color: 'var(--ad-ink)' }}>{C ? window.HRS(C.hours) + ' t' : '—'}</div></div>
              <div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>Andel av pott</div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 21, color: 'var(--ad-ink)' }}>{C ? window.PCT(C.share) : '—'}</div></div>
              <div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>Beløp</div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 21, color: 'var(--ad-accent)' }}>{C ? window.NOK2(C.amount) : '—'}</div></div>
            </div></Panel></div>; })()}
        </>}
      </Drawer>
    </div>
  );
}

/* ---------------- 3 · STEMNINGER ---------------- */
function MoodsSection() {
  const [rows, setRows] = aUseState(MOODS);
  const [def, setDef] = aUseState('day');
  const [auto, setAuto] = aUseState(true);
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  return (
    <div>
      <PageHead title="Stemninger / årstider" desc="De seks modusene som retoner hele appen — farger, scener, lyd og partikler." />
      <Panel title="Globale innstillinger" style={{ marginBottom: 18 }}>
        <FormGrid cols={2}>
          <Field label="Standard-stemning" hint="Vises for nye brukere"><SelectInput value={def} onChange={setDef} options={MOODS.map(m => ({ value: m.id, label: m.label }))} /></Field>
          <Field label="Automatisk bytte">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
              <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>Følg tid på døgnet & årstid</span><Toggle on={auto} onChange={setAuto} /></div>
          </Field>
        </FormGrid>
      </Panel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        {rows.map(m => (
          <div key={m.id} onClick={() => setEdit(m)} className="ad-row" style={{ borderRadius: 'var(--ad-r)', overflow: 'hidden', border: '1px solid var(--ad-bd)', boxShadow: 'var(--ad-sh)', cursor: 'pointer', background: 'var(--ad-surface)' }}>
            <div style={{ height: 92, background: `linear-gradient(135deg, ${m.cream}, ${m.accent})`, position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, bottom: 10, background: 'rgba(255,255,255,.9)', borderRadius: 999, padding: '3px 10px', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 12, color: '#222' }}>{m.label}</span>
              {def === m.id && <span style={{ position: 'absolute', right: 10, top: 10, background: 'var(--ad-accent)', color: '#fff', borderRadius: 999, padding: '2px 8px', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 10.5 }}>STANDARD</span>}
            </div>
            <div style={{ padding: '12px 14px' }}>
              <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-ink)' }}>{m.no}</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 9 }}>
                {[m.cream, m.accent, m.ink].map((c, i) => <span key={i} style={{ width: 18, height: 18, borderRadius: 5, background: c, border: '1px solid var(--ad-bd)' }} />)}
              </div>
              <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)', marginTop: 10 }}>{m.scene} · {m.particles}</div>
            </div>
          </div>
        ))}
      </div>
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit ? 'Stemning · ' + edit.label : ''}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { setRows(rows.map(r => r.id === edit.id ? edit : r)); setEdit(null); window.adToast('Stemning lagret'); }}>Lagre</Btn></>}>
        {edit && <>
          <div style={{ height: 120, borderRadius: 'var(--ad-r)', marginBottom: 20, background: `linear-gradient(135deg, ${edit.cream}, ${edit.accent})` }} />
          <FormGrid>
            <Field label="Navn"><TextInput value={edit.label} onChange={v => set('label', v)} /></Field>
            <Field label="Undertittel"><TextInput value={edit.no} onChange={v => set('no', v)} /></Field>
            {[['cream', 'Bakgrunn'], ['accent', 'Aksent'], ['ink', 'Tekst']].map(([k, l]) => (
              <Field key={k} label={l + '-farge'}><div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                <input type="color" value={edit[k]} onChange={e => set(k, e.target.value)} style={{ width: 38, height: 36, border: '1px solid var(--ad-bd)', borderRadius: 8, cursor: 'pointer', background: 'none' }} />
                <TextInput value={edit[k]} onChange={v => set(k, v)} /></div></Field>
            ))}
            <Field label="Scene / naturbilde"><SelectInput value={edit.scene} onChange={v => set('scene', v)} options={['Nordisk skog', 'Fjord', 'Aurora', 'Kystpastell']} /></Field>
            <Field label="Partikkeleffekt"><SelectInput value={edit.particles} onChange={v => set('particles', v)} options={['Ingen', 'Snø', 'Fallende løv', 'Pollen/blader', 'Stjerner', 'Lett dis']} /></Field>
            <Field label="Lyd-tone" full><TextInput value={edit.tone} onChange={v => set('tone', v)} /></Field>
          </FormGrid>
        </>}
      </Drawer>
    </div>
  );
}

/* ---------------- 4 · EVENTER ---------------- */
function EventsSection() {
  const [tab, setTab] = aUseState('live');
  const [rows, setRows] = aUseState(EVENTS);
  const [cols2, setCols2] = aUseState(COLLECTIONS);
  const [edit, setEdit] = aUseState(null);
  const [colEdit, setColEdit] = aUseState(null);
  const [live, setLive] = aUseState(LIVE_COURSES);
  const [liveEdit, setLiveEdit] = aUseState(null);
  const setL = (k, v) => setLiveEdit(e => ({ ...e, [k]: v }));
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const lCols = [
    { label: 'Live-kurs', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <span style={{ width: 34, height: 34, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: r.status === 'live' ? '#FAE7EA' : 'var(--ad-accent-soft)', color: r.status === 'live' ? '#C75D6B' : 'var(--ad-accent)' }}><Icon name={r.status === 'opptak' ? 'circle-play' : 'radio'} size={16} /></span>
      <div><div style={{ fontWeight: 600 }}>{r.title}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2 }}>{r.date} · {r.dur} min</div></div></div> },
    { label: 'Vert', render: r => instrName(r.host) },
    { label: 'Påmeldt', render: r => <div style={{ minWidth: 120 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ad-ink-2)', marginBottom: 4 }}><span>{r.signed}/{r.cap}</span></div>
      <div style={{ height: 5, borderRadius: 9, background: 'var(--ad-muted-bg)', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: (r.signed / r.cap * 100) + '%', background: 'var(--ad-accent)' }} /></div></div>, w: 150 },
    { label: 'Tilgang', render: r => <AccessBadge level={r.access} />, w: 110 },
    { label: 'Status', render: r => <Badge tone={liveStatusTone(r.status)} dot>{liveStatusLabel(r.status)}</Badge>, w: 150 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  const eCols = [
    { label: 'Event', render: r => <div><div style={{ fontWeight: 600 }}>{r.title}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2 }}>{r.date}</div></div> },
    { label: 'Vert', render: r => instrName(r.host) },
    { label: 'Påmeldt', render: r => <div style={{ minWidth: 120 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ad-ink-2)', marginBottom: 4 }}><span>{r.signed}/{r.cap}</span></div>
      <div style={{ height: 5, borderRadius: 9, background: 'var(--ad-muted-bg)', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: (r.signed / r.cap * 100) + '%', background: 'var(--ad-accent)' }} /></div></div>, w: 150 },
    { label: 'Tilgang', render: r => <Badge tone={r.memberOnly ? 'premium' : 'gratis'}>{r.memberOnly ? 'Medlem' : 'Åpen'}</Badge>, w: 100 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  const cCols = [
    { label: 'Samling', render: r => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { label: 'Innhold', align: 'center', render: r => r.n + ' økter', w: 120 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <div>
      <PageHead title="Eventer" desc="Digitale live-kurs, fysiske real world-eventer og kuraterte samlinger." />
      <Tabs tabs={[{ id: 'live', label: 'Live-kurs', count: live.length }, { id: 'eventer', label: 'Fysiske eventer', count: rows.length }, { id: 'collections', label: 'Samlinger', count: cols2.length }]} active={tab} onChange={setTab} />
      {tab === 'live' && <>
        <StubNote>Strømmen håndteres via ekstern strømmetjeneste — admin styrer planlegging, tilgang og moderering, ikke selve videoen.</StubNote>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk i live-kurs…" right={<Btn variant="primary" icon="plus" onClick={() => setLiveEdit({ id: '', title: '', host: 'i3', date: '2026-07-10 18:00', dur: 30, cap: 300, signed: 0, access: 'standard', outcome: 'Indre ro', status: 'planlagt', recording: true, recAccess: 'standard', desc: '' })}>Nytt live-kurs</Btn>} />
        <Panel pad={false}><Table columns={lCols} rows={live} onRow={setLiveEdit} /></Panel>
      </>}
      {tab === 'eventer' && <>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk i eventer…" right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ id: '', title: '', date: '2026-07-01 18:00', host: 'i1', cap: 100, signed: 0, memberOnly: false, price: 0, status: 'utkast', desc: '' })}>Nytt event</Btn>} />
        <Panel pad={false}><Table columns={eCols} rows={rows} onRow={setEdit} /></Panel>
      </>}
      {tab === 'collections' && <>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk i samlinger…" right={<Btn variant="primary" icon="plus" onClick={() => setColEdit({ id: '', title: '', n: 0, status: 'utkast' })}>Ny samling</Btn>} />
        <Panel pad={false}><Table columns={cCols} rows={cols2} onRow={setColEdit} /></Panel>
      </>}
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? 'Rediger event' : 'Nytt event'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !edit.id; if (isNew) setRows([{ ...edit, id: 'e' + Date.now() }, ...rows]); else setRows(rows.map(r => r.id === edit.id ? edit : r)); setEdit(null); window.adToast(isNew ? 'Event opprettet' : 'Event lagret'); }}>Lagre</Btn></>}>
        {edit && <>
          <FormGrid>
            <Field label="Tittel" full><TextInput value={edit.title} onChange={v => set('title', v)} /></Field>
            <Field label="Beskrivelse" full><Textarea value={edit.desc} onChange={v => set('desc', v)} rows={2} /></Field>
            <Field label="Dato & tid"><TextInput value={edit.date} onChange={v => set('date', v)} /></Field>
            <Field label="Vert"><SelectInput value={edit.host} onChange={v => set('host', v)} options={instrOptions} /></Field>
            <Field label="Kapasitet (antall plasser)"><TextInput type="number" value={edit.cap} onChange={v => set('cap', +v)} /></Field>
            <Field label="Pris (NOK)" hint="0 = gratis"><TextInput type="number" value={edit.price || 0} onChange={v => set('price', +v)} /></Field>
            <Field label="Status"><SelectInput value={edit.status} onChange={v => set('status', v)} options={statusOptions} /></Field>
            <Field label="Adresse"><TextInput value={edit.address || ''} onChange={v => set('address', v)} placeholder="Gate og nr." /></Field>
            <Field label="By"><TextInput value={edit.city || ''} onChange={v => set('city', v)} placeholder="f.eks. Oslo" /></Field>
          </FormGrid>
          <div style={{ marginTop: 18 }}>
            <span style={{ display: 'block', fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', marginBottom: 7 }}>Forhåndsvisning (bilde eller video)</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 12, border: '1px dashed var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
              <span style={{ width: 64, height: 64, borderRadius: 10, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: edit.preview ? 'linear-gradient(135deg,#cfd6e6,#aab3cc)' : 'var(--ad-muted-bg)' }}>
                <Icon name={edit.previewKind === 'video' ? 'film' : 'image'} size={20} color={edit.preview ? '#fff' : 'var(--ad-ink-3)'} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn variant="secondary" size="sm" icon="image" onClick={() => { set('preview', 'event-cover.jpg'); set('previewKind', 'bilde'); window.adToast('Bilde lastet opp'); }}>Bilde</Btn>
                  <Btn variant="secondary" size="sm" icon="film" onClick={() => { set('preview', 'event-teaser.mp4'); set('previewKind', 'video'); window.adToast('Video lastet opp', 'film'); }}>Video</Btn>
                </div>
                <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)', marginTop: 6 }}>{edit.preview || 'Vises i appen før eventet starter'}</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)', marginTop: 18 }}>
            <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>Kun for medlemmer (Sirkel)</span><Toggle on={edit.memberOnly} onChange={v => set('memberOnly', v)} /></div>
          {edit.id && <div style={{ marginTop: 18 }}><Panel title={'Påmeldte · ' + edit.signed + '/' + edit.cap} pad>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {['Ingrid Sande', 'Markus Lie', 'Sara Holm', 'Ola Nordmann'].slice(0, Math.min(4, edit.signed || 4)).map(n => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={n} size={28} /><span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>{n}</span></div>))}
            </div></Panel></div>}
        </>}
      </Drawer>
      {/* live-kurs editor — scheduling, access, recording, Q&A moderation */}
      <Drawer open={!!liveEdit} onClose={() => setLiveEdit(null)} width={580} title={liveEdit && liveEdit.id ? 'Rediger live-kurs' : 'Nytt live-kurs'}
        footer={liveEdit && <><Btn variant="ghost" onClick={() => setLiveEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !liveEdit.id; if (isNew) setLive([{ ...liveEdit, id: 'lc' + Date.now() }, ...live]); else setLive(live.map(l => l.id === liveEdit.id ? liveEdit : l)); setLiveEdit(null); window.adToast(isNew ? 'Live-kurs opprettet' : 'Live-kurs lagret'); }}>Lagre</Btn></>}>
        {liveEdit && <>
          {liveEdit.status === 'live' && <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 18, padding: '10px 13px', borderRadius: 'var(--ad-r-sm)', background: '#FAE7EA', border: '1px solid rgba(199,93,107,.3)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#C75D6B' }} /><span style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13, color: '#9A4452' }}>Sendingen er i gang nå · {liveEdit.signed} ser på</span></div>}
          <FormGrid>
            <Field label="Tittel" full><TextInput value={liveEdit.title} onChange={v => setL('title', v)} /></Field>
            <Field label="Beskrivelse" full><Textarea value={liveEdit.desc} onChange={v => setL('desc', v)} rows={2} /></Field>
            <Field label="Instruktør / vert"><SelectInput value={liveEdit.host} onChange={v => setL('host', v)} options={instrOptions} /></Field>
            <Field label="Dato & tid"><TextInput value={liveEdit.date} onChange={v => setL('date', v)} placeholder="2026-07-10 18:00" /></Field>
            <Field label="Varighet (min)"><TextInput type="number" value={liveEdit.dur} onChange={v => setL('dur', +v)} /></Field>
            <Field label="Kapasitet"><TextInput type="number" value={liveEdit.cap} onChange={v => setL('cap', +v)} /></Field>
            <Field label="Tilgangsnivå" hint="Live-kurs er for Sirkel/Founder"><SelectInput value={liveEdit.access} onChange={v => setL('access', v)} options={[{ value: 'standard', label: 'Standard (Sirkel)' }, { value: 'premium', label: 'Premium' }]} /></Field>
            <Field label="Tilstandskobling"><SelectInput value={liveEdit.outcome} onChange={v => setL('outcome', v)} options={['Mindre stress', 'Bedre søvn', 'Mer glede', 'Indre ro']} /></Field>
            <Field label="Status" full><SelectInput value={liveEdit.status} onChange={v => setL('status', v)} options={[{ value: 'planlagt', label: 'Planlagt' }, { value: 'live', label: 'Live nå' }, { value: 'fullført', label: 'Fullført' }, { value: 'opptak', label: 'Opptak tilgjengelig' }]} /></Field>
          </FormGrid>

          <div style={{ marginTop: 18 }}><Panel title="Opptak" desc="Lagre live-kurset som opptak i biblioteket.">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{t('Lagre som opptak i biblioteket')}</span><Toggle on={liveEdit.recording} onChange={v => setL('recording', v)} /></div>
            {liveEdit.recording && <Field label="Tilgang på opptak"><SelectInput value={liveEdit.recAccess} onChange={v => setL('recAccess', v)} options={accessOptions} /></Field>}
          </Panel></div>

          <div style={{ marginTop: 16 }}><Panel title="Utpek moderator/vert" desc="Hvem kan løfte frem og besvare spørsmål live.">
            <SelectInput value={liveEdit.host} onChange={v => setL('host', v)} options={instrOptions} /></Panel></div>

          {liveEdit.id && <div style={{ marginTop: 16 }}><LiveQAPanel courseId={liveEdit.id} /></div>}
        </>}
      </Drawer>

      <Drawer open={!!colEdit} onClose={() => setColEdit(null)} title={colEdit && colEdit.id ? 'Rediger samling' : 'Ny samling'}
        footer={colEdit && <><Btn variant="ghost" onClick={() => setColEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !colEdit.id; if (isNew) setCols2([{ ...colEdit, id: 'col' + Date.now() }, ...cols2]); else setCols2(cols2.map(c => c.id === colEdit.id ? colEdit : c)); setColEdit(null); window.adToast(isNew ? 'Samling opprettet' : 'Samling lagret'); }}>Lagre</Btn></>}>
        {colEdit && <FormGrid>
          <Field label="Tittel" full><TextInput value={colEdit.title} onChange={v => setColEdit({ ...colEdit, title: v })} /></Field>
          <Field label="Antall økter"><TextInput type="number" value={colEdit.n} onChange={v => setColEdit({ ...colEdit, n: +v })} /></Field>
          <Field label="Status"><SelectInput value={colEdit.status} onChange={v => setColEdit({ ...colEdit, status: v })} options={statusOptions} /></Field>
          <Field label="Økter i samlingen" full hint="Velg fra biblioteket"><SelectInput value="" onChange={() => {}} options={[{ value: '', label: '+ Legg til økt…' }].concat(SESSIONS.map(s => ({ value: s.id, label: s.title })))} /></Field>
        </FormGrid>}
      </Drawer>
    </div>
  );
}
function MembershipSection() {
  const [tab, setTab] = aUseState('planer');
  const [plans, setPlans] = aUseState(PLANS);
  const [paywall] = aUseState(PAYWALL);
  const [promos, setPromos] = aUseState(PROMOS);
  const [founding, setFounding] = aUseState(FOUNDING);
  const [edit, setEdit] = aUseState(null);
  const [promoEdit, setPromoEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const visTone = (v) => v === 'aktiv' ? 'aktiv' : v === 'kommer' ? 'invitert' : 'utkast';
  const visLabel = (v) => v === 'aktiv' ? 'Aktiv (live)' : v === 'kommer' ? 'Kommer jan 2027' : 'Skjult';
  const oCols = [
    { label: 'Organisasjon', render: r => <span style={{ fontWeight: 600 }}>{r.name}</span> },
    { label: 'Plan', render: r => r.plan },
    { label: 'Lisenser', render: r => <div style={{ minWidth: 130 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ad-ink-2)', marginBottom: 4 }}><span>{r.used}/{r.seats}</span></div>
      <div style={{ height: 5, borderRadius: 9, background: 'var(--ad-muted-bg)', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: (r.used / r.seats * 100) + '%', background: 'var(--ad-accent)' }} /></div></div>, w: 160 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
  ];
  const planCols = [
    { label: 'Plan', render: p => <div><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 1 }}>{p.note}</div></div> },
    { label: 'Nivå', render: p => <Badge tone={p.tier === 'Premium' ? 'premium' : p.tier === 'Founding' ? 'warn' : p.tier === 'Standard' ? 'info' : 'muted'}>{p.tier}</Badge>, w: 100 },
    { label: 'Pris', align: 'right', render: p => <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>{p.price === 0 ? '0 kr' : 'kr ' + NOK(p.price)}<span style={{ color: 'var(--ad-ink-3)', fontWeight: 400 }}> / {p.period}</span></span>, w: 130 },
    { label: 'Pr. måned', align: 'right', render: p => p.period === 'år' && p.price ? <span style={{ color: 'var(--ad-ink-3)', fontVariantNumeric: 'tabular-nums' }}>~kr {NOK(perMonthOf(p))}</span> : <span style={{ color: 'var(--ad-ink-3)' }}>—</span>, w: 100 },
    { label: 'Synlighet', render: p => <Badge tone={visTone(p.visibility)} dot>{visLabel(p.visibility)}</Badge>, w: 150 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  const pCols = [
    { label: 'Kode', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontWeight: 600 }}>{r.code}</span> },
    { label: 'Rabatt', render: r => r.type === 'prosent' ? r.value + '%' : 'kr ' + NOK(r.value) },
    { label: 'Nivå', render: r => r.tier },
    { label: 'Brukt', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.used}/{r.max}</span> },
    { label: 'Gyldig', render: r => <span style={{ color: 'var(--ad-ink-3)', fontSize: 12.5 }}>{r.from} → {r.to}</span> },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 100 },
  ];
  const subCols = [
    { label: 'Bruker', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><Avatar name={r.name} size={30} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><span style={{ fontWeight: 600 }}>{r.name}</span></div></div> },
    { label: 'Nivå', render: r => <Badge tone={r.tier === 'Premium' ? 'premium' : r.tier === 'Founding' ? 'warn' : r.tier === 'Standard' ? 'info' : 'muted'}>{r.tier}</Badge> },
    { label: 'Fakturering', render: r => r.billing === '—' ? '—' : (r.billing === 'år' ? 'Årlig' : 'Månedlig') },
    { label: 'Fornyes', render: r => <span style={{ color: 'var(--ad-ink-3)', fontSize: 12.5 }}>{r.renew}</span> },
    { label: 'Founding', align: 'center', render: r => r.founding ? <Icon name="crown" size={15} color="#B8860B" /> : <span style={{ color: 'var(--ad-ink-3)' }}>—</span>, w: 80 },
    { label: 'Betaling', render: r => r.method },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 100 },
  ];
  const tabs = [
    { id: 'planer', label: 'Planer & pris', count: plans.length },
    { id: 'founding', label: 'Founding' },
    { id: 'kampanje', label: 'Kampanjekoder', count: promos.length },
    { id: 'paywall', label: 'Paywall' },
    { id: 'abonnenter', label: 'Abonnenter', count: SUBS.length },
    { id: 'b2b', label: 'Bedrift (B2B)' },
  ];
  return (
    <div>
      <PageHead title="Medlemskap & abonnement" desc="Full nivåmodell synket med Vibe Future — planer, Founding, paywall, kampanjer og drift." />
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'planer' && <>
        <StubNote>Premium-nivåene er ferdig konfigurert men skjult («kommer jan 2027») — slå på synlighet for å gå live uten ombygging.</StubNote>
        <Panel pad={false}><Table columns={planCols} rows={plans} onRow={setEdit} /></Panel>
        <div style={{ marginTop: 12 }}><Btn variant="secondary" icon="plus" onClick={() => setEdit({ id: '', name: '', tier: 'Standard', price: 0, period: 'mnd', trial: 7, visibility: 'skjult', note: '' })}>Ny plan</Btn></div>
      </>}

      {tab === 'founding' && <FoundingPanel founding={founding} setFounding={setFounding} />}

      {tab === 'kampanje' && <>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk kode…" right={<Btn variant="primary" icon="plus" onClick={() => setPromoEdit({ id: '', code: '', type: 'prosent', value: 10, max: 500, used: 0, from: '2026-06-01', to: '2026-12-31', tier: 'Standard', status: 'aktiv' })}>Ny kode</Btn>} />
        <Panel pad={false}><Table columns={pCols} rows={promos} onRow={setPromoEdit} /></Panel>
      </>}

      {tab === 'paywall' && <Panel title="Hva hvert nivå låser opp" desc="Speiler tilgangsmodellen i Vibe Future. Premium er skjult til jan 2027." pad={false}>
        <Table columns={[
          { label: 'Innholdstype', render: r => <span style={{ fontWeight: 600 }}>{r.type}</span> },
          { label: 'Gratis', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.free}</span> },
          { label: 'Standard', render: r => <span style={{ color: 'var(--ad-accent)', fontWeight: 600 }}>{r.standard}</span> },
          { label: 'Premium (2027)', render: r => <span style={{ color: 'var(--ad-warn)' }}>{r.premium}</span> },
        ]} rows={paywall} />
      </Panel>}

      {tab === 'abonnenter' && <PaymentsOpsPanel subCols={subCols} />}

      {tab === 'b2b' && <>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk organisasjon…" right={<Btn variant="primary" icon="plus" onClick={() => window.adToast('Ny bedriftsavtale — kontakt salg', 'building-2')}>Ny avtale</Btn>} />
        <Panel pad={false}><Table columns={oCols} rows={ORGS} onRow={(r) => window.adToast(r.name + ' — åpner avtale', 'building-2')} /></Panel>
      </>}

      {/* plan editor */}
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit ? (edit.id ? 'Rediger plan · ' + edit.name : 'Ny plan') : ''}
        footer={edit && <><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !edit.id; if (isNew) setPlans([...plans, { ...edit, id: 'pl' + Date.now() }]); else setPlans(plans.map(p => p.id === edit.id ? edit : p)); setEdit(null); window.adToast(isNew ? 'Plan opprettet' : 'Plan lagret'); }}>Lagre</Btn></>}>
        {edit && <FormGrid>
          <Field label="Navn" full><TextInput value={edit.name} onChange={v => set('name', v)} /></Field>
          <Field label="Nivå"><SelectInput value={edit.tier} onChange={v => set('tier', v)} options={['Gratis', 'Standard', 'Founding', 'Premium']} /></Field>
          <Field label="Fakturaintervall"><SelectInput value={edit.period} onChange={v => set('period', v)} options={[{ value: 'mnd', label: 'Månedlig' }, { value: 'år', label: 'Årlig' }]} /></Field>
          <Field label="Pris (NOK)"><TextInput type="number" value={edit.price} onChange={v => set('price', +v)} /></Field>
          <Field label="Valuta"><SelectInput value="NOK" onChange={() => {}} options={['NOK']} /></Field>
          {edit.period === 'år' && edit.price > 0 && <Field label="Pr. måned (utregnet)" full hint="Beregnes automatisk"><div style={{ ...adInput, color: 'var(--ad-ink-2)', background: 'var(--ad-bg)' }}>~kr {NOK(perMonthOf(edit))} / mnd</div></Field>}
          <Field label="Synlighet" full hint="«Kommer» holder planen skjult i appen til lansering"><SelectInput value={edit.visibility} onChange={v => set('visibility', v)} options={[{ value: 'aktiv', label: 'Aktiv (live)' }, { value: 'kommer', label: 'Kommer jan 2027' }, { value: 'skjult', label: 'Skjult' }]} /></Field>
          <Field label="Prøveperiode (dager)"><TextInput type="number" value={edit.trial} onChange={v => set('trial', +v)} /></Field>
          <Field label="Notat" full><TextInput value={edit.note} onChange={v => set('note', v)} /></Field>
        </FormGrid>}
      </Drawer>

      {/* promo editor */}
      <Drawer open={!!promoEdit} onClose={() => setPromoEdit(null)} title={promoEdit ? (promoEdit.id ? 'Rediger kode' : 'Ny kampanjekode') : ''}
        footer={promoEdit && <><Btn variant="ghost" onClick={() => setPromoEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !promoEdit.id; if (isNew) setPromos([{ ...promoEdit, id: 'c' + Date.now() }, ...promos]); else setPromos(promos.map(p => p.id === promoEdit.id ? promoEdit : p)); setPromoEdit(null); window.adToast(isNew ? 'Kode opprettet' : 'Kode lagret'); }}>Lagre</Btn></>}>
        {promoEdit && <FormGrid>
          <Field label="Kode" full><TextInput value={promoEdit.code} onChange={v => setPromoEdit({ ...promoEdit, code: v.toUpperCase() })} /></Field>
          <Field label="Rabattype"><SelectInput value={promoEdit.type} onChange={v => setPromoEdit({ ...promoEdit, type: v })} options={[{ value: 'prosent', label: 'Prosent (%)' }, { value: 'fast', label: 'Fast pris (kr)' }]} /></Field>
          <Field label={promoEdit.type === 'prosent' ? 'Prosent' : 'Pris (kr)'}><TextInput type="number" value={promoEdit.value} onChange={v => setPromoEdit({ ...promoEdit, value: +v })} /></Field>
          <Field label="Maks antall brukere"><TextInput type="number" value={promoEdit.max} onChange={v => setPromoEdit({ ...promoEdit, max: +v })} /></Field>
          <Field label="Bindes til nivå"><SelectInput value={promoEdit.tier} onChange={v => setPromoEdit({ ...promoEdit, tier: v })} options={['Standard', 'Founding', 'Premium']} /></Field>
          <Field label="Gyldig fra"><TextInput type="date" value={promoEdit.from} onChange={v => setPromoEdit({ ...promoEdit, from: v })} /></Field>
          <Field label="Gyldig til"><TextInput type="date" value={promoEdit.to} onChange={v => setPromoEdit({ ...promoEdit, to: v })} /></Field>
        </FormGrid>}
      </Drawer>
    </div>
  );
}

/* ---- Founding campaign config ---- */
function FoundingPanel({ founding, setFounding }) {
  const f = founding; const set = (k, v) => setFounding({ ...f, [k]: v });
  const pct = Math.round((f.used / f.cap) * 100);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16, alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Panel title="Founding Member-kampanje" desc="Den eksklusive lanseringsprisen — speiler Vibe Future.">
          <FormGrid>
            <Field label="Maks antall medlemmer"><TextInput type="number" value={f.cap} onChange={v => set('cap', +v)} /></Field>
            <Field label="Brukt så langt"><TextInput type="number" value={f.used} onChange={v => set('used', +v)} /></Field>
            <Field label="Rabattype"><SelectInput value={f.discountType} onChange={v => set('discountType', v)} options={[{ value: 'fast', label: 'Fast kampanjepris' }, { value: 'prosent', label: 'Prosent' }]} /></Field>
            {f.discountType === 'fast'
              ? <Field label="Kampanjepris (kr/år)"><TextInput type="number" value={f.fastPrice} onChange={v => set('fastPrice', +v)} /></Field>
              : <Field label="Rabatt (%)"><TextInput type="number" value={f.percent} onChange={v => set('percent', +v)} /></Field>}
          </FormGrid>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
            {[['annualOnly', 'Kun årlig abonnement'], ['keepWhileActive', 'Pris beholdes så lenge abonnementet er aktivt'], ['loseOnCancel', 'Founding-pris faller bort ved oppsigelse']].map(([k, l]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{l}</span><Toggle on={f[k]} onChange={v => set(k, v)} /></div>
            ))}
          </div>
        </Panel>
        <Panel title="Founding → Premium-oppgradering" desc="Planlagt kampanje når Premium åpner (jan 2027).">
          <FormGrid>
            <Field label="Pris første Premium-år (kr)"><TextInput type="number" value={f.premiumUpgrade.price} onChange={v => set('premiumUpgrade', { ...f.premiumUpgrade, price: +v })} /></Field>
            <Field label="Status"><SelectInput value={f.premiumUpgrade.status} onChange={v => set('premiumUpgrade', { ...f.premiumUpgrade, status: v })} options={[{ value: 'planlagt', label: 'Planlagt' }, { value: 'aktiv', label: 'Aktiv' }]} /></Field>
          </FormGrid>
        </Panel>
      </div>
      <Panel title="Live teller">
        <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
          <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 38, color: 'var(--ad-ink)', letterSpacing: '-.02em' }}>{f.used}<span style={{ fontSize: 20, color: 'var(--ad-ink-3)' }}> / {f.cap}</span></div>
          <div style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-3)', marginTop: 4 }}>{f.cap - f.used} plasser igjen</div>
        </div>
        <div style={{ height: 9, borderRadius: 9, background: 'var(--ad-muted-bg)', overflow: 'hidden', margin: '16px 0 8px' }}>
          <span style={{ display: 'block', height: '100%', width: pct + '%', background: 'linear-gradient(90deg,#F3D9A4,#E0A93E)' }} /></div>
        <div style={{ textAlign: 'right', fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{pct}% brukt</div>
        <div style={{ marginTop: 18, padding: '13px 14px', borderRadius: 'var(--ad-r-sm)', background: 'linear-gradient(135deg,#FBEFD2,#F6E3BC)', border: '1px solid rgba(193,150,72,.4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 12.5, color: '#7A5A1E' }}><Icon name="crown" size={15} color="#B8860B" />{f.discountType === 'fast' ? 'kr ' + NOK(f.fastPrice) + ' / år' : f.percent + '% rabatt'}</div>
          <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: '#7A5A1E', marginTop: 6, lineHeight: 1.5 }}>Pris beholdes så lenge abonnementet er aktivt.</div>
        </div>
      </Panel>
    </div>
  );
}

/* ---- Payment ops + subscriber list ---- */
function PaymentsOpsPanel({ subCols }) {
  const [fTier, setFTier] = aUseState('');
  const list = SUBS.filter(s => !fTier || s.tier === fTier);
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16, alignItems: 'start' }}>
        <Panel title="Betalingsoppsett" desc="Hva systemet støtter.">
          <FormGrid>
            <Field label="MVA-håndtering"><SelectInput value="inkl" onChange={() => {}} options={[{ value: 'inkl', label: 'Inkl. MVA (25%)' }, { value: 'eks', label: 'Eks. MVA' }]} /></Field>
            <Field label="Automatisk fornyelse"><SelectInput value="paa" onChange={() => {}} options={[{ value: 'paa', label: 'På' }, { value: 'av', label: 'Av' }]} /></Field>
            <Field label="Betalingsmetoder" full hint="Vipps, kort, Klarna"><TextInput value="Vipps, Visa/Mastercard, Klarna" /></Field>
            <Field label="Kvittering/faktura"><SelectInput value="auto" onChange={() => {}} options={[{ value: 'auto', label: 'Auto via e-post' }]} /></Field>
            <Field label="Angrerett (dager)"><TextInput value="14" /></Field>
          </FormGrid>
        </Panel>
        <Panel title="Abonnent-handlinger" desc="Tilgjengelig per bruker.">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Oppgrader', 'Nedgrader', 'Pause', 'Kanseller', 'Refunder', 'Endre betalingsmetode', 'Send kvittering'].map(a => (
              <span key={a} style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, fontWeight: 600, color: 'var(--ad-ink-2)', background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)', borderRadius: 999, padding: '6px 12px' }}>{a}</span>
            ))}
          </div>
          <div style={{ marginTop: 14, fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', lineHeight: 1.5 }}>
            Founding-status vises per abonnent. Ved kansellering av en founding-konto faller den rabatterte prisen bort.</div>
        </Panel>
      </div>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk abonnent…" filters={<FilterSelect value={fTier} onChange={setFTier} label="Alle nivåer" options={['Gratis', 'Standard', 'Founding', 'Premium']} />} right={<Btn variant="secondary" icon="download" onClick={() => window.adToast('Eksporterer abonnenter (CSV) …', 'download')}>Eksporter</Btn>} />
      <Panel pad={false}><Table columns={subCols} rows={list} onRow={(r) => window.adToast(r.name + ' — åpner abonnent', 'user')} /></Panel>
    </>
  );
}

/* ---- Live Q&A moderation panel (inside live-kurs editor) ---- */
function LiveQAPanel({ courseId }) {
  const [qs, setQs] = aUseState(LIVE_QA.filter(q => q.course === courseId));
  const setState = (id, state, msg, icon) => { setQs(xs => xs.map(q => q.id === id ? { ...q, state } : q)); window.adToast(msg, icon); };
  const remove = (id) => { setQs(xs => xs.filter(q => q.id !== id)); window.adToast('Spørsmål fjernet', 'trash-2'); };
  const qaTone = (s) => s === 'løftet' ? 'aktiv' : s === 'besvart' ? 'info' : 'muted';
  return (
    <Panel title="Q&A-moderering" desc="Innsendte spørsmål — løft frem, marker besvart eller fjern." pad={false}
      right={<Badge tone="muted">{qs.length}</Badge>}>
      <div>
        {qs.length === 0 && <div style={{ padding: '24px 16px', textAlign: 'center', fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-3)' }}>{t('Ingen åpne rapporter')}</div>}
        {qs.map((q, i) => (
          <div key={q.id} style={{ padding: '12px 16px', borderBottom: i < qs.length - 1 ? '1px solid var(--ad-bd-2)' : 'none', background: q.state === 'løftet' ? 'var(--ad-accent-soft)' : 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, fontWeight: 600, color: 'var(--ad-ink-2)' }}>@{q.user}</span>
              <Badge tone={qaTone(q.state)}>{q.state}</Badge>
              <span style={{ flex: 1 }} />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}><Icon name="heart" size={13} color="var(--ad-ink-3)" />{q.reacts}</span>
            </div>
            <div style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)', lineHeight: 1.45, marginBottom: 9 }}>{q.text}</div>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
              <Btn variant="ghost" size="sm" icon="sparkles" onClick={() => setState(q.id, q.state === 'løftet' ? 'ny' : 'løftet', q.state === 'løftet' ? 'Spørsmål senket' : 'Spørsmål løftet frem', 'sparkles')}>{q.state === 'løftet' ? 'Senk' : 'Løft frem'}</Btn>
              <Btn variant="ghost" size="sm" icon="check" onClick={() => setState(q.id, 'besvart', 'Spørsmål markert besvart')}>Marker besvart</Btn>
              <Btn variant="danger" size="sm" icon="trash-2" onClick={() => remove(q.id)}>Fjern</Btn>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

Object.assign(window, { PeopleSection, MoodsSection, EventsSection, MembershipSection, LiveQAPanel });
