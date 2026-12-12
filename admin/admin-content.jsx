/* ============================================================
   VIBE Admin — Section 1: Innhold (Økter & serier)
   Sub-tabs: Økter · Kurs/serier · Kategorier · Lydlandskap ·
   Pust · Søvn · Bibliotek. Full liste → detalj/rediger flyt.
   ============================================================ */

const catOptions = CATS.map(c => ({ value: c.id, label: c.name }));
const instrOptions = INSTRUCTORS.map(i => ({ value: i.id, label: i.name }));
const statusOptions = ['publisert', 'utkast', 'arkivert'];
const accessOptions = ACCESS_LEVELS.map(a => ({ value: a.id, label: a.label }));
const accLevel = (r) => r.access || (r.premium ? 'standard' : 'gratis');
const audioFiles = ['morgenfokus.m4a', 'pust-rolig.m4a', 'kveldsro.m4a', 'kroppsskann.m4a', '— ingen valgt —'];
const videoFiles = ['morgenfokus.mp4', 'yoga-flyt.mp4', 'kveldsro.mp4', 'kroppsskann.mp4', '— ingen valgt —'];

function useDnd(list, setList) {
  const drag = aUseRef(null);
  return {
    props: (i) => ({
      draggable: true,
      onDragStart: () => { drag.current = i; },
      onDragOver: (e) => {
        e.preventDefault();
        const f = drag.current; if (f == null || f === i) return;
        const a = list.slice(); const [m] = a.splice(f, 1); a.splice(i, 0, m); drag.current = i; setList(a);
      },
      onDragEnd: () => { drag.current = null; },
    }),
  };
}

/* ---------------- ØKTER ---------------- */
function OkterTab() {
  const [rows, setRows] = aUseState(SESSIONS);
  const [q, setQ] = aUseState('');
  const [fCat, setFCat] = aUseState('');
  const [fStatus, setFStatus] = aUseState('');
  const [fAccess, setFAccess] = aUseState('');
  const [edit, setEdit] = aUseState(null); // {item, isNew}

  const filtered = rows.filter(r =>
    (!q || r.title.toLowerCase().includes(q.toLowerCase())) &&
    (!fCat || r.cat === fCat) && (!fStatus || r.status === fStatus) && (!fAccess || accLevel(r) === fAccess));

  const blank = { id: '', title: '', cat: 'presence', instr: 'i1', dur: '10 min', premium: false, access: 'gratis', status: 'utkast', date: '2026-06-10', mood: 'Dag', plays: 0, desc: '', audio: '— ingen valgt —', mediaKind: 'lyd' };
  const save = () => {
    const it = edit.item;
    if (edit.isNew) setRows([{ ...it, id: 's' + Date.now() }, ...rows]);
    else setRows(rows.map(r => r.id === it.id ? it : r));
    setEdit(null);
    window.adToast(edit.isNew ? 'Økt opprettet' : 'Endringer lagret');
  };
  const set = (k, v) => setEdit(e => ({ ...e, item: { ...e.item, [k]: v } }));

  const cols = [
    { label: 'Tittel', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <span style={{ width: 30, height: 30, borderRadius: 8, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: (CATS.find(c => c.id === r.cat) || {}).color + '22', color: (CATS.find(c => c.id === r.cat) || {}).color }}>
        <Icon name={(CATS.find(c => c.id === r.cat) || {}).icon || 'circle'} size={15} /></span>
      <span style={{ fontWeight: 600 }}>{r.title}</span></div> },
    { label: 'Kategori', render: r => catName(r.cat) },
    { label: 'Instruktør', render: r => instrName(r.instr) },
    { label: 'Varighet', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.dur}</span>, w: 90 },
    { label: 'Tilgang', render: r => <AccessBadge level={accLevel(r)} />, w: 110 },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: 'Avspillinger', align: 'right', render: r => <span style={{ color: 'var(--ad-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{NOK(r.plays)}</span>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];

  return (
    <>
      <Toolbar search={q} onSearch={setQ} placeholder="Søk i økter…"
        filters={<>
          <FilterSelect value={fCat} onChange={setFCat} label="Alle kategorier" options={catOptions} />
          <FilterSelect value={fAccess} onChange={setFAccess} label="Alle tilgangsnivå" options={accessOptions} />
          <FilterSelect value={fStatus} onChange={setFStatus} label="Alle statuser" options={statusOptions} />
        </>}
        right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ item: blank, isNew: true })}>Ny økt</Btn>} />
      <Panel pad={false}><Table columns={cols} rows={filtered} onRow={r => setEdit({ item: r, isNew: false })} /></Panel>
      <div style={{ marginTop: 12, fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)' }}>{filtered.length} av {rows.length} økter</div>

      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.isNew ? 'Ny økt' : 'Rediger økt'}
        footer={edit && <>
          {!edit.isNew && <Btn variant="danger" icon="archive" onClick={() => { setRows(rows.map(r => r.id === edit.item.id ? { ...r, status: 'arkivert' } : r)); setEdit(null); window.adToast('Økt arkivert', 'archive'); }} style={{ marginRight: 'auto' }}>Arkivér</Btn>}
          <Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn>
          <Btn variant="primary" icon="check" onClick={save}>Lagre</Btn></>}>
        {edit && <FormGrid>
          <Field label="Tittel" full><TextInput value={edit.item.title} onChange={v => set('title', v)} placeholder="Øktens tittel" /></Field>
          <Field label="Beskrivelse" full><Textarea value={edit.item.desc} onChange={v => set('desc', v)} placeholder="Kort beskrivelse av økten…" /></Field>
          <Field label="Kategori"><SelectInput value={edit.item.cat} onChange={v => set('cat', v)} options={catOptions} /></Field>
          <Field label="Instruktør"><SelectInput value={edit.item.instr} onChange={v => set('instr', v)} options={instrOptions} /></Field>
          <Field label="Varighet"><TextInput value={edit.item.dur} onChange={v => set('dur', v)} placeholder="f.eks. 10 min" /></Field>
          <Field label="Scene / stemning"><SelectInput value={edit.item.mood} onChange={v => set('mood', v)} options={MOODS_SHORT} /></Field>
          <Field label="Medietype"><SelectInput value={edit.item.mediaKind || 'lyd'} onChange={v => set('mediaKind', v)} options={[{ value: 'lyd', label: 'Lyd' }, { value: 'video', label: 'Video' }]} /></Field>
          <Field label="Mediefil" hint="Velg fra media-biblioteket"><SelectInput value={edit.item.audio || '— ingen valgt —'} onChange={v => set('audio', v)} options={edit.item.mediaKind === 'video' ? videoFiles : audioFiles} /></Field>
          <Field label="Coverbilde" full>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, border: '1px dashed var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
              <span style={{ width: 46, height: 46, borderRadius: 8, background: 'var(--ad-muted-bg)', display: 'grid', placeItems: 'center' }}><Icon name="image" size={18} color="var(--ad-ink-3)" /></span>
              <Btn variant="secondary" size="sm" icon="upload">Velg bilde</Btn>
            </div>
          </Field>
          <Field label="Publiseringsdato"><TextInput type="date" value={edit.item.date} onChange={v => set('date', v)} /></Field>
          <Field label="Status"><SelectInput value={edit.item.status} onChange={v => set('status', v)} options={statusOptions} /></Field>
          <Field label="Tilgang" full>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
              <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>Premium-innhold</span>
              <Toggle on={edit.item.premium} onChange={v => set('premium', v)} /></div>
          </Field>
          <Field label="Tilgangsnivå" full hint="Matcher Vibe Future. Premium er skjult i appen til jan 2027."><SelectInput value={edit.item.access || (edit.item.premium ? 'standard' : 'gratis')} onChange={v => set('access', v)} options={accessOptions} /></Field>
        </FormGrid>}
      </Drawer>
    </>
  );
}

/* ---------------- KURS / SERIER ---------------- */
function KursTab() {
  const [rows, setRows] = aUseState(COURSES);
  const [open, setOpen] = aUseState(null);
  const [eps, setEps] = aUseState([]);
  const dnd = useDnd(eps, setEps);
  const blankCourse = { id: '', title: '', cat: 'presence', instr: 'i1', level: 'Nybegynner', status: 'utkast', episodes: [] };
  const openCourse = (c) => { setOpen(c); setEps(c.episodes.slice()); };
  const cols = [
    { label: 'Serie', render: c => <span style={{ fontWeight: 600 }}>{c.title}</span> },
    { label: 'Kategori', render: c => catName(c.cat) },
    { label: 'Instruktør', render: c => instrName(c.instr) },
    { label: 'Nivå', render: c => <span style={{ color: 'var(--ad-ink-2)' }}>{c.level}</span> },
    { label: 'Episoder', align: 'center', render: c => c.episodes.length, w: 90 },
    { label: 'Status', render: c => <Badge tone={c.status} dot>{c.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk i serier…" right={<Btn variant="primary" icon="plus" onClick={() => openCourse(blankCourse)}>Ny serie</Btn>} />
      <Panel pad={false}><Table columns={cols} rows={rows} onRow={openCourse} /></Panel>

      <Drawer open={!!open} onClose={() => setOpen(null)} width={560} title="Rediger serie"
        footer={<><Btn variant="ghost" onClick={() => setOpen(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { const isNew = !open.id; if (isNew) setRows([{ ...open, id: 'c' + Date.now(), episodes: eps }, ...rows]); else setRows(rows.map(r => r.id === open.id ? { ...open, episodes: eps } : r)); setOpen(null); window.adToast(isNew ? 'Serie opprettet' : 'Serie lagret'); }}>Lagre</Btn></>}>
        {open && <>
          <FormGrid>
            <Field label="Tittel" full><TextInput value={open.title} onChange={v => setOpen({ ...open, title: v })} /></Field>
            <Field label="Kategori"><SelectInput value={open.cat} onChange={v => setOpen({ ...open, cat: v })} options={catOptions} /></Field>
            <Field label="Instruktør"><SelectInput value={open.instr} onChange={v => setOpen({ ...open, instr: v })} options={instrOptions} /></Field>
            <Field label="Nivå"><SelectInput value={open.level} onChange={v => setOpen({ ...open, level: v })} options={['Nybegynner', 'Alle nivå', 'Viderekommen']} /></Field>
            <Field label="Status"><SelectInput value={open.status} onChange={v => setOpen({ ...open, status: v })} options={statusOptions} /></Field>
          </FormGrid>
          <div style={{ marginTop: 20 }}>
            <span style={{ display: 'block', fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', marginBottom: 7 }}>Forhåndsvisningsbilde (serie)</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 12, border: '1px dashed var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
              <span style={{ width: 64, height: 64, borderRadius: 10, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: open.cover ? 'linear-gradient(135deg,#cfd6e6,#aab3cc)' : 'var(--ad-muted-bg)' }}>
                <Icon name="image" size={20} color={open.cover ? '#fff' : 'var(--ad-ink-3)'} /></span>
              <div style={{ flex: 1 }}>
                <Btn variant="secondary" size="sm" icon="upload" onClick={() => { setOpen({ ...open, cover: 'serie-cover.jpg' }); window.adToast('Forhåndsvisningsbilde lastet opp'); }}>{open.cover ? 'Bytt bilde' : 'Last opp bilde'}</Btn>
                <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)', marginTop: 6 }}>{open.cover || 'Anbefalt 1200×1200 · JPG/PNG'}</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '24px 0 10px' }}>
            <span style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 13.5, color: 'var(--ad-ink)' }}>Episoder <span style={{ color: 'var(--ad-ink-3)', fontWeight: 500 }}>· dra for å sortere</span></span>
            <Btn variant="secondary" size="sm" icon="plus" onClick={() => setEps([...eps, { n: eps.length + 1, title: 'Ny episode', dur: '10 min' }])}>Legg til</Btn>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {eps.map((ep, i) => (
              <div key={i} {...dnd.props(i)} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)', cursor: 'grab' }}>
                <Icon name="grip-vertical" size={16} color="var(--ad-ink-3)" />
                <span style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)', display: 'grid', placeItems: 'center', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 11.5, flex: '0 0 auto' }}>{i + 1}</span>
                <input value={ep.title} onChange={e => setEps(eps.map((x, xi) => xi === i ? { ...x, title: e.target.value } : x))} style={{ flex: 1, border: 'none', background: 'none', fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)', outline: 'none' }} />
                <input value={ep.dur} onChange={e => setEps(eps.map((x, xi) => xi === i ? { ...x, dur: e.target.value } : x))} style={{ width: 64, border: '1px solid var(--ad-bd)', borderRadius: 6, padding: '4px 8px', background: 'var(--ad-bg)', fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)', outline: 'none' }} />
                <select value={ep.kind || 'lyd'} onChange={e => setEps(eps.map((x, xi) => xi === i ? { ...x, kind: e.target.value } : x))} className="ad-select" style={{ width: 72, border: '1px solid var(--ad-bd)', borderRadius: 6, padding: '5px 20px 5px 8px', background: 'var(--ad-bg)', fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-2)', cursor: 'pointer', outline: 'none', flex: '0 0 auto' }}>
                  <option value="lyd">Lyd</option><option value="video">Video</option></select>
                <button onClick={() => { const k = ep.kind || 'lyd'; setEps(eps.map((x, xi) => xi === i ? { ...x, media: 'episode-' + (i + 1) + (k === 'video' ? '.mp4' : '.m4a') } : x)); window.adToast((k === 'video' ? 'Videofil' : 'Lydfil') + ' lastet opp til episode ' + (i + 1), k === 'video' ? 'film' : 'music'); }} title="Last opp fil" style={{ background: ep.media ? 'var(--ad-ok-bg)' : 'none', border: '1px solid ' + (ep.media ? 'transparent' : 'var(--ad-bd)'), borderRadius: 6, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 8px', color: ep.media ? 'var(--ad-ok)' : 'var(--ad-ink-3)', fontFamily: 'var(--ad-font)', fontSize: 11.5, fontWeight: 600, flex: '0 0 auto' }}>
                  <Icon name={ep.media ? 'check' : 'upload'} size={13} />{ep.media ? 'Fil' : 'Last opp'}</button>
                <button onClick={() => setEps(eps.filter((_, xi) => xi !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', color: 'var(--ad-ink-3)' }}><Icon name="trash-2" size={15} /></button>
              </div>
            ))}
          </div>
        </>}
      </Drawer>
    </>
  );
}

/* ---------------- KATEGORIER ---------------- */
function KategorierTab() {
  const [rows, setRows] = aUseState(CATS);
  const dnd = useDnd(rows, setRows);
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  return (
    <>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk…" right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ id: '', name: '', icon: 'circle', color: '#6E73C0', desc: '', n: 0 })}>Ny kategori</Btn>} />
      <StubNote>Dra radene for å endre rekkefølgen kategoriene vises i appen.</StubNote>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {rows.map((c, i) => (
          <div key={c.id} {...dnd.props(i)} className="ad-row" onClick={() => setEdit(c)}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r)', boxShadow: 'var(--ad-sh)', cursor: 'pointer' }}>
            <Icon name="grip-vertical" size={16} color="var(--ad-ink-3)" />
            <span style={{ width: 42, height: 42, borderRadius: 11, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: c.color + '1e', color: c.color }}><Icon name={c.icon} size={20} /></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 14.5, color: 'var(--ad-ink)' }}>{c.name}</div>
              <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', marginTop: 2 }}>{c.desc}</div>
            </div>
            <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)', fontWeight: 600 }}>{c.n} økter</span>
            <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />
          </div>
        ))}
      </div>
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? 'Rediger kategori' : 'Ny kategori'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => { if (edit.id) setRows(rows.map(r => r.id === edit.id ? edit : r)); else setRows([...rows, { ...edit, id: 'cat' + Date.now() }]); setEdit(null); }}>Lagre</Btn></>}>
        {edit && <FormGrid>
          <Field label="Navn" full><TextInput value={edit.name} onChange={v => set('name', v)} /></Field>
          <Field label="Beskrivelse" full><TextInput value={edit.desc} onChange={v => set('desc', v)} /></Field>
          <Field label="Ikon (lucide-navn)"><TextInput value={edit.icon} onChange={v => set('icon', v)} /></Field>
          <Field label="Aksentfarge">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="color" value={edit.color} onChange={e => set('color', e.target.value)} style={{ width: 40, height: 38, border: '1px solid var(--ad-bd)', borderRadius: 8, background: 'none', cursor: 'pointer' }} />
              <TextInput value={edit.color} onChange={v => set('color', v)} /></div>
          </Field>
        </FormGrid>}
      </Drawer>
    </>
  );
}

/* ---------------- LYD / PUST / SØVN ---------------- */
function LydTab() {
  const [rows, setRows] = aUseState(SOUNDS);
  const [fKind, setFKind] = aUseState('');
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const filtered = rows.filter(r => !fKind || r.kind === fKind);
  const cols = [
    { label: 'Tittel', render: r => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { label: 'Type', render: r => <Badge tone={r.kind === 'Natur' ? 'aktiv' : 'premium'}>{r.kind}</Badge> },
    { label: 'Lengde', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.dur}</span> },
    { label: 'Stemning', render: r => r.mood },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk i lydlandskap…"
        filters={<FilterSelect value={fKind} onChange={setFKind} label="Alle typer" options={['Natur', 'Musikk']} />}
        right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ id: '', title: '', kind: 'Natur', dur: 'loop', mood: 'Natt', status: 'utkast' })}>Nytt spor</Btn>} />
      <Panel pad={false}><Table columns={cols} rows={filtered} onRow={setEdit} /></Panel>
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? 'Rediger lydspor' : 'Nytt lydspor'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => setEdit(null)}>Lagre</Btn></>}>
        {edit && <FormGrid>
          <Field label="Tittel" full><TextInput value={edit.title} onChange={v => set('title', v)} /></Field>
          <Field label="Type"><SelectInput value={edit.kind} onChange={v => set('kind', v)} options={['Natur', 'Musikk']} /></Field>
          <Field label="Tilknyttet stemning"><SelectInput value={edit.mood} onChange={v => set('mood', v)} options={MOODS_SHORT} /></Field>
          <Field label="Lengde / loop"><TextInput value={edit.dur} onChange={v => set('dur', v)} /></Field>
          <Field label="Status"><SelectInput value={edit.status} onChange={v => set('status', v)} options={statusOptions} /></Field>
        </FormGrid>}
      </Drawer>
    </>
  );
}

function PustTab() {
  const [rows, setRows] = aUseState(BREATH);
  const [edit, setEdit] = aUseState(null);
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const cols = [
    { label: 'Teknikk', render: r => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { label: 'Rytme (inn·hold·ut·hvil)', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, color: 'var(--ad-ink-2)' }}>{r.inn}·{r.hold}·{r.ut}·{r.hvil}</span> },
    { label: 'Lengde', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.dur}</span> },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  const num = (k) => <input type="number" value={edit[k]} onChange={e => set(k, +e.target.value)} style={{ ...adInput, textAlign: 'center' }} />;
  return (
    <>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk i pusteøvelser…" right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ id: '', title: '', inn: 4, hold: 4, ut: 4, hvil: 4, dur: '5 min', desc: '', status: 'utkast' })}>Ny øvelse</Btn>} />
      <Panel pad={false}><Table columns={cols} rows={rows} onRow={setEdit} /></Panel>
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? 'Rediger pusteøvelse' : 'Ny pusteøvelse'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => setEdit(null)}>Lagre</Btn></>}>
        {edit && <>
          <FormGrid><Field label="Tittel" full><TextInput value={edit.title} onChange={v => set('title', v)} /></Field>
            <Field label="Beskrivelse" full><Textarea value={edit.desc} onChange={v => set('desc', v)} rows={2} /></Field></FormGrid>
          <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', margin: '20px 0 8px' }}>Rytme (sekunder)</div>
          <FormGrid cols={4}>
            <Field label="Inn">{num('inn')}</Field><Field label="Hold">{num('hold')}</Field>
            <Field label="Ut">{num('ut')}</Field><Field label="Hvil">{num('hvil')}</Field>
          </FormGrid>
          <div style={{ marginTop: 18 }}><FormGrid><Field label="Total lengde"><TextInput value={edit.dur} onChange={v => set('dur', v)} /></Field>
            <Field label="Status"><SelectInput value={edit.status} onChange={v => set('status', v)} options={statusOptions} /></Field></FormGrid></div>
        </>}
      </Drawer>
    </>
  );
}

function SovnTab() {
  const [rows] = aUseState(SLEEP);
  const [edit, setEdit] = aUseState(null);
  const cols = [
    { label: 'Søvnreise', render: r => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { label: 'Forteller', render: r => instrName(r.instr) },
    { label: 'Lengde', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.dur}</span> },
    { label: 'Status', render: r => <Badge tone={r.status} dot>{r.status}</Badge>, w: 110 },
    { label: '', align: 'right', render: () => <Icon name="chevron-right" size={16} color="var(--ad-ink-3)" />, w: 36 },
  ];
  return (
    <>
      <Toolbar search="" onSearch={() => {}} placeholder="Søk i søvnreiser…" right={<Btn variant="primary" icon="plus" onClick={() => setEdit({ id: '', title: '', instr: 'i5', dur: '25 min', status: 'utkast' })}>Ny søvnreise</Btn>} />
      <Panel pad={false}><Table columns={cols} rows={rows} onRow={setEdit} /></Panel>
      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.id ? 'Rediger søvnreise' : 'Ny søvnreise'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={() => setEdit(null)}>Lagre</Btn></>}>
        {edit && <FormGrid>
          <Field label="Tittel" full><TextInput value={edit.title} onChange={v => setEdit({ ...edit, title: v })} /></Field>
          <Field label="Forteller"><SelectInput value={edit.instr} onChange={v => setEdit({ ...edit, instr: v })} options={instrOptions} /></Field>
          <Field label="Lengde"><TextInput value={edit.dur} onChange={v => setEdit({ ...edit, dur: v })} /></Field>
          <Field label="Lydspor" full><SelectInput value="nordlysnatten.m4a" onChange={() => {}} options={audioFiles} /></Field>
          <Field label="Status"><SelectInput value={edit.status} onChange={v => setEdit({ ...edit, status: v })} options={statusOptions} /></Field>
        </FormGrid>}
      </Drawer>
    </>
  );
}

function BibliotekTab() {
  const [dl, setDl] = aUseState({ premium: true, free: false, sound: true, sleep: true });
  return (
    <>
      <Panel title="Nedlastinger" desc="Hva brukere kan laste ned for offline-bruk.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[['premium', 'Premium-medlemmer kan laste ned alt'], ['free', 'Gratis-brukere kan laste ned utvalgte økter'], ['sound', 'Lydlandskap tilgjengelig offline'], ['sleep', 'Søvnreiser tilgjengelig offline']].map(([k, l]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)' }}>{l}</span>
              <Toggle on={dl[k]} onChange={v => setDl({ ...dl, [k]: v })} /></div>
          ))}
        </div>
      </Panel>
      <div style={{ height: 18 }} />
      <Panel title="Favoritter & bibliotek" desc="Logikk for hvordan brukerens bibliotek bygges.">
        <FormGrid>
          <Field label="Maks nedlastinger (gratis)"><TextInput value="6" /></Field>
          <Field label="Maks nedlastinger (premium)"><TextInput value="Ubegrenset" /></Field>
          <Field label="Auto-legg til i bibliotek" full hint="Når en bruker fullfører en økt"><SelectInput value="ja" onChange={() => {}} options={[{ value: 'ja', label: 'Ja – legg til fullførte økter' }, { value: 'nei', label: 'Nei' }]} /></Field>
        </FormGrid>
      </Panel>
    </>
  );
}

function ContentSection() {
  const [tab, setTab] = aUseState('okter');
  const tabs = [
    { id: 'okter', label: 'Økter', count: SESSIONS.length }, { id: 'kurs', label: 'Kurs / serier', count: COURSES.length },
    { id: 'kategorier', label: 'Kategorier', count: CATS.length }, { id: 'lyd', label: 'Lydlandskap', count: SOUNDS.length },
    { id: 'pust', label: 'Pust', count: BREATH.length }, { id: 'sovn', label: 'Søvn', count: SLEEP.length }, { id: 'bibliotek', label: 'Bibliotek' },
  ];
  return (
    <div>
      <PageHead title="Økter & serier" desc="Kjerneinnholdet i VIBE — guidede økter, serier, kategorier, lyd, pust og søvn.">
        <Btn variant="secondary" icon="download" onClick={() => window.adToast('Eksporterer innholdskatalog …', 'download')}>Eksporter</Btn>
      </PageHead>
      <Tabs tabs={tabs} active={tab} onChange={setTab} />
      {tab === 'okter' && <OkterTab />}
      {tab === 'kurs' && <KursTab />}
      {tab === 'kategorier' && <KategorierTab />}
      {tab === 'lyd' && <LydTab />}
      {tab === 'pust' && <PustTab />}
      {tab === 'sovn' && <SovnTab />}
      {tab === 'bibliotek' && <BibliotekTab />}
    </div>
  );
}

Object.assign(window, { ContentSection });
