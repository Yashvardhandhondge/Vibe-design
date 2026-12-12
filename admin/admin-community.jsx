/* ============================================================
   VIBE Admin — Vibe Community & Forum (premium-locked layer)
   Moderation is the core responsibility here: report queues,
   block/keep/ban actions, pin/close/remove threads.
   Reuses the shared admin kit (Panel, Table, Tabs, Badge, KPI,
   Drawer, Toggle, FilterSelect). NO new visual language.
   ============================================================ */

/* ---------------- 3 · VIBE COMMUNITY ---------------- */
function CommunitySection() {
  const [rows, setRows] = aUseState(COMM_REPORTS);
  const [ctx, setCtx] = aUseState(null);
  const [locked, setLocked] = aUseState(true);
  const act = (id, state, msg, icon) => { setRows(rs => rs.map(r => r.id === id ? { ...r, state } : r)); window.adToast(msg, icon); };
  const cols = [
    { label: 'Brukernavn', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><Avatar name={r.user} size={30} color="#9B8AC2" />
      <span style={{ fontFamily: 'var(--ad-mono)', fontWeight: 600 }}>@{r.user}</span></div> },
    { label: 'Type', render: r => <Badge tone={r.kind === 'blokkering' ? 'arkivert' : 'utkast'}>{r.kind}</Badge>, w: 110 },
    { label: 'Grunn', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.reason}</span> },
    { label: 'Rapportert av', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, color: 'var(--ad-ink-3)' }}>@{r.reporter}</span>, w: 130 },
    { label: 'Tid', render: r => <span style={{ color: 'var(--ad-ink-3)', fontSize: 12.5 }}>{r.time}</span>, w: 90 },
    { label: 'Status', render: r => <Badge tone={r.state === 'åpen' ? 'utkast' : r.state === 'blokkert' ? 'arkivert' : 'aktiv'} dot>{r.state}</Badge>, w: 110 },
    { label: 'Handling', align: 'right', render: r => (
      <div style={{ display: 'inline-flex', gap: 7, justifyContent: 'flex-end' }} onClick={e => e.stopPropagation()}>
        {r.state === 'åpen' ? <>
          <Btn variant="ghost" size="sm" icon="check" onClick={() => act(r.id, 'behandlet', 'Bruker beholdt')}>Behold</Btn>
          <Btn variant="danger" size="sm" icon="shield-x" onClick={() => act(r.id, 'blokkert', 'Bruker blokkert', 'shield-x')}>Blokker</Btn>
        </> : r.state === 'blokkert' ? <Btn variant="secondary" size="sm" icon="rotate-ccw" onClick={() => act(r.id, 'behandlet', 'Blokkering opphevet', 'rotate-ccw')}>Opphev blokkering</Btn>
          : <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)' }}>—</span>}
      </div>), w: 230 },
  ];
  return (
    <div>
      <PageHead title="Vibe Community" desc="Premium-låst lag for Sirkel- og Founder-medlemmer." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 18 }}>{COMM_KPIS.map(k => <KPI key={k.label} {...k} />)}</div>

      {/* access rule */}
      <Panel style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 42, height: 42, borderRadius: 12, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: locked ? 'var(--ad-accent-soft)' : 'var(--ad-muted-bg)', color: locked ? 'var(--ad-accent)' : 'var(--ad-ink-3)' }}>
            <Icon name={locked ? 'lock' : 'lock-open'} size={20} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 14.5, color: 'var(--ad-ink)' }}>{t('Community er låst til Sirkel & Founder')}</div>
            <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', marginTop: 3, maxWidth: 620, lineHeight: 1.5 }}>{t('Kun betalende medlemmer (Sirkel/Founder) får tilgang til venner, søk og deling. Gratisbrukere ser oppgraderings-skjermen.')}</div>
          </div>
          <Toggle on={locked} onChange={v => { setLocked(v); window.adToast(v ? 'Community låst til Sirkel/Founder' : 'Community åpnet — advarsel', v ? 'lock' : 'lock-open'); }} label={locked ? 'Låst' : 'Åpen'} />
        </div>
      </Panel>

      <Panel title="Rapporterte & blokkerte" desc="Moderering — se kontekst og ta handling." pad={false}
        right={<Badge tone="utkast" dot>{rows.filter(r => r.state === 'åpen').length} {t('åpen')}</Badge>}>
        <Table columns={cols} rows={rows} onRow={setCtx} empty="Ingen åpne rapporter" />
      </Panel>

      <Drawer open={!!ctx} onClose={() => setCtx(null)} title={ctx ? '@' + ctx.user : ''}
        footer={ctx && (ctx.state === 'åpen'
          ? <><Btn variant="ghost" onClick={() => { act(ctx.id, 'behandlet', 'Bruker beholdt'); setCtx(null); }}>Behold</Btn><Btn variant="danger" icon="shield-x" onClick={() => { act(ctx.id, 'blokkert', 'Bruker blokkert', 'shield-x'); setCtx(null); }}>Blokker bruker</Btn></>
          : <Btn variant="ghost" onClick={() => setCtx(null)}>Lukk</Btn>)}>
        {ctx && <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 20 }}>
            <Avatar name={ctx.user} size={48} color="#9B8AC2" />
            <div><div style={{ fontFamily: 'var(--ad-mono)', fontWeight: 700, fontSize: 16, color: 'var(--ad-ink)' }}>@{ctx.user}</div>
              <Badge tone={ctx.state === 'åpen' ? 'utkast' : ctx.state === 'blokkert' ? 'arkivert' : 'aktiv'} dot>{ctx.state}</Badge></div>
          </div>
          <FormGrid cols={1}>
            <Field label="Grunn"><div style={{ ...adInput, background: 'var(--ad-bg)', color: 'var(--ad-ink-2)' }}>{ctx.reason}</div></Field>
            <Field label="Rapportert av"><div style={{ ...adInput, background: 'var(--ad-bg)', color: 'var(--ad-ink-2)' }}>@{ctx.reporter} · {ctx.time}</div></Field>
            <Field label="Kontekst"><div style={{ ...adInput, background: 'var(--ad-bg)', color: 'var(--ad-ink-2)', minHeight: 70, lineHeight: 1.55 }}>{ctx.context}</div></Field>
          </FormGrid>
        </>}
      </Drawer>
    </div>
  );
}

/* ---------------- 5 · FORUM ---------------- */
function ForumSection() {
  const [tab, setTab] = aUseState('kanaler');
  const [channels, setChannels] = aUseState(FORUM_CHANNELS_ADMIN);
  const [threads, setThreads] = aUseState(FORUM_THREADS_ADMIN);
  const [reports, setReports] = aUseState(FORUM_REPORTS);
  const [guide, setGuide] = aUseState(FORUM_GUIDELINES);
  const [chEdit, setChEdit] = aUseState(null);
  const [fCh, setFCh] = aUseState('');
  const [q, setQ] = aUseState('');
  const dnd = useDnd(channels, setChannels);
  const openReports = reports.filter(r => r.state === 'åpen').length;

  /* channel actions */
  const saveCh = () => { const isNew = !chEdit.id; if (isNew) setChannels([...channels, { ...chEdit, id: 'ch' + Date.now(), threads: 0 }]); else setChannels(channels.map(c => c.id === chEdit.id ? chEdit : c)); setChEdit(null); window.adToast(isNew ? 'Kanal opprettet' : 'Kanal lagret'); };
  const toggleCh = (id) => setChannels(cs => cs.map(c => { if (c.id !== id) return c; const on = !c.on; window.adToast(on ? 'Kanal aktivert' : 'Kanal skjult', on ? 'eye' : 'eye-off'); return { ...c, on }; }));

  /* thread actions */
  const tList = threads.filter(t2 => (!fCh || t2.channel === fCh) && (!q || t2.title.toLowerCase().includes(q.toLowerCase())));
  const pin = (id) => setThreads(ts => ts.map(t2 => { if (t2.id !== id) return t2; window.adToast(t2.pinned ? 'Tråd løsnet' : 'Tråd festet', 'pin'); return { ...t2, pinned: !t2.pinned }; }));
  const closeT = (id) => setThreads(ts => ts.map(t2 => { if (t2.id !== id) return t2; window.adToast(t2.closed ? 'Tråd åpnet' : 'Tråd lukket', t2.closed ? 'lock-open' : 'lock'); return { ...t2, closed: !t2.closed }; }));
  const removeT = (id) => { setThreads(ts => ts.filter(t2 => t2.id !== id)); window.adToast('Tråd fjernet', 'trash-2'); };

  /* moderation actions */
  const modAct = (id, msg, icon) => { setReports(rs => rs.map(r => r.id === id ? { ...r, state: 'behandlet' } : r)); window.adToast(msg, icon); };

  const chCols = [
    { label: '', render: () => <Icon name="grip-vertical" size={16} color="var(--ad-ink-3)" />, w: 30 },
    { label: 'Kanal', render: c => <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <span style={{ width: 34, height: 34, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)' }}><Icon name={c.icon} size={17} /></span>
      <span style={{ fontWeight: 600 }}>{c.name}</span></div> },
    { label: 'Tråder', align: 'center', render: c => c.threads, w: 90 },
    { label: 'Synlig', align: 'center', render: c => <div onClick={e => { e.stopPropagation(); toggleCh(c.id); }} style={{ display: 'inline-flex' }}><Toggle on={c.on} onChange={() => toggleCh(c.id)} /></div>, w: 80 },
    { label: '', align: 'right', render: c => <Btn variant="ghost" size="sm" icon="pencil" onClick={() => setChEdit({ ...c })}>Endre</Btn>, w: 100 },
  ];
  const tCols = [
    { label: 'Tråd', render: t2 => <div><div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>{t2.pinned && <Icon name="pin" size={13} color="var(--ad-accent)" />}<span style={{ fontWeight: 600 }}>{t2.title}</span>{t2.closed && <Icon name="lock" size={12} color="var(--ad-ink-3)" />}</div>
      <div style={{ fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2 }}>{forumChName(t2.channel)} · {t2.time}</div></div> },
    { label: 'Forfatter', render: t2 => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, color: 'var(--ad-ink-2)' }}>@{t2.author}</span>{t2.instr && <Badge tone="info">Instruktør</Badge>}</span> },
    { label: 'Svar', align: 'center', render: t2 => t2.replies, w: 70 },
    { label: 'Handling', align: 'right', render: t2 => (
      <div style={{ display: 'inline-flex', gap: 6, justifyContent: 'flex-end' }}>
        <Btn variant="ghost" size="sm" icon="pin" onClick={() => pin(t2.id)}>{t2.pinned ? 'Løsne' : 'Fest'}</Btn>
        <Btn variant="ghost" size="sm" icon={t2.closed ? 'lock-open' : 'lock'} onClick={() => closeT(t2.id)}>{t2.closed ? 'Åpne' : 'Lukk'}</Btn>
        <Btn variant="danger" size="sm" icon="trash-2" onClick={() => removeT(t2.id)}>Fjern</Btn>
      </div>), w: 260 },
  ];
  const rCols = [
    { label: 'Mål', render: r => <Badge tone={r.target === 'tråd' ? 'utkast' : 'muted'}>{r.target}</Badge>, w: 90 },
    { label: 'Tråd / innlegg', render: r => <div><div style={{ fontWeight: 600 }}>{r.thread}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2, fontStyle: 'italic' }}>«{r.excerpt}»</div></div> },
    { label: 'Forfatter', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, color: 'var(--ad-ink-2)' }}>@{r.author}</span>, w: 120 },
    { label: 'Grunn', render: r => <span style={{ color: 'var(--ad-ink-2)' }}>{r.reason}</span> },
    { label: 'Status', render: r => <Badge tone={r.state === 'åpen' ? 'utkast' : 'aktiv'} dot>{r.state}</Badge>, w: 110 },
    { label: 'Handling', align: 'right', render: r => r.state === 'åpen' ? (
      <div style={{ display: 'inline-flex', gap: 6, justifyContent: 'flex-end' }}>
        <Btn variant="ghost" size="sm" icon="check" onClick={() => modAct(r.id, 'Innlegg beholdt')}>Behold</Btn>
        <Btn variant="ghost" size="sm" icon="trash-2" onClick={() => modAct(r.id, 'Innlegg fjernet', 'trash-2')}>Fjern</Btn>
        <Btn variant="danger" size="sm" icon="shield-x" onClick={() => modAct(r.id, 'Bruker utestengt', 'shield-x')}>Utesteng bruker</Btn>
      </div>) : <span style={{ color: 'var(--ad-ink-3)', fontSize: 12.5 }}>{t('Behandlet')}</span>, w: 300 },
  ];

  return (
    <div>
      <PageHead title="Forum" desc="Administrer det premium-låste forumet — kanaler, tråder og moderering." />
      <Tabs tabs={[{ id: 'kanaler', label: 'Kanaler', count: channels.length }, { id: 'trader', label: 'Tråder', count: threads.length }, { id: 'moderering', label: 'Moderering', count: openReports }, { id: 'retningslinjer', label: 'Retningslinjer' }]} active={tab} onChange={setTab} />

      {tab === 'kanaler' && <>
        <Toolbar search="" onSearch={() => {}} placeholder="Søk…" right={<Btn variant="primary" icon="plus" onClick={() => setChEdit({ id: '', name: '', icon: 'hash', on: true, threads: 0 })}>Ny kanal</Btn>} />
        <Panel title="Kanaladministrasjon" desc="Dra for å sortere. Aktiver/skjul kanaler." pad={false}>
          <div>
            {channels.map((c, i) => (
              <div key={c.id} {...dnd.props(i)} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: i < channels.length - 1 ? '1px solid var(--ad-bd-2)' : 'none', cursor: 'grab', opacity: c.on ? 1 : 0.55 }}>
                <Icon name="grip-vertical" size={16} color="var(--ad-ink-3)" />
                <span style={{ width: 34, height: 34, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)' }}><Icon name={c.icon} size={17} /></span>
                <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 14, color: 'var(--ad-ink)' }}>{c.name}</div>
                  <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{c.threads} {t('tråder')}</div></div>
                {!c.on && <Badge tone="arkivert">{t('Skjult')}</Badge>}
                <div onClick={e => e.stopPropagation()}><Toggle on={c.on} onChange={() => toggleCh(c.id)} /></div>
                <Btn variant="ghost" size="sm" icon="pencil" onClick={() => setChEdit({ ...c })}>Endre</Btn>
              </div>
            ))}
          </div>
        </Panel>
      </>}

      {tab === 'trader' && <>
        <Toolbar search={q} onSearch={setQ} placeholder="Søk i tråder…" filters={<FilterSelect value={fCh} onChange={setFCh} label="Alle kanaler" options={channels.map(c => ({ value: c.id, label: c.name }))} />} />
        <Panel pad={false}><Table columns={tCols} rows={tList} /></Panel>
      </>}

      {tab === 'moderering' && <>
        <StubNote>Rapporterte innlegg og tråder med grunn og brukernavn. Dette er forumets viktigste moderator-ansvar — hold rommet trygt.</StubNote>
        <Panel title="Modereringskø" desc="Behold, fjern innlegg, eller utesteng bruker." pad={false}
          right={<Badge tone="utkast" dot>{openReports} {t('åpen')}</Badge>}>
          <Table columns={rCols} rows={reports} empty="Ingen åpne rapporter" />
        </Panel>
      </>}

      {tab === 'retningslinjer' && <GuidelinesEditor guide={guide} setGuide={setGuide} />}

      <Drawer open={!!chEdit} onClose={() => setChEdit(null)} title={chEdit && chEdit.id ? 'Rediger kanal' : 'Ny kanal'}
        footer={chEdit && <><Btn variant="ghost" onClick={() => setChEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={saveCh}>Lagre</Btn></>}>
        {chEdit && <FormGrid cols={1}>
          <Field label="Kanalnavn"><TextInput value={chEdit.name} onChange={v => setChEdit({ ...chEdit, name: v })} placeholder="F.eks. Pust" /></Field>
          <Field label="Ikon (lucide)" hint="f.eks. wind, moon, heart, leaf, sparkles"><TextInput value={chEdit.icon} onChange={v => setChEdit({ ...chEdit, icon: v })} /></Field>
          <Field label="Synlig i appen">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)' }}>
              <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>{chEdit.on ? t('Synlig') : t('Skjult')}</span><Toggle on={chEdit.on} onChange={v => setChEdit({ ...chEdit, on: v })} /></div>
          </Field>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)' }}>
            <span style={{ width: 40, height: 40, borderRadius: 11, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-grad)', color: '#fff' }}><Icon name={chEdit.icon || 'hash'} size={19} color="#fff" /></span>
            <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 14, color: 'var(--ad-ink)' }}>{chEdit.name || t('Kanalnavn')}</div>
          </div>
        </FormGrid>}
      </Drawer>
    </div>
  );
}

function GuidelinesEditor({ guide, setGuide }) {
  const set = (k, v) => setGuide({ ...guide, [k]: v });
  const setRule = (i, v) => setGuide({ ...guide, rules: guide.rules.map((r, x) => x === i ? v : r) });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16, alignItems: 'start' }}>
      <Panel title="Fellesskapsretningslinjer" desc="Teksten som vises til medlemmer ved første besøk.">
        <FormGrid cols={1}>
          <Field label="Overskrift"><TextInput value={guide.title} onChange={v => set('title', v)} /></Field>
          <Field label="Introtekst"><Textarea value={guide.intro} rows={2} onChange={v => set('intro', v)} /></Field>
        </FormGrid>
        <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', margin: '16px 0 9px' }}>{t('Retningslinjer')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {guide.rules.map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
              <span style={{ width: 26, height: 26, borderRadius: 8, flex: '0 0 auto', marginTop: 5, display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 12 }}>{i + 1}</span>
              <Textarea value={r} rows={2} onChange={v => setRule(i, v)} />
              <button onClick={() => setGuide({ ...guide, rules: guide.rules.filter((_, x) => x !== i) })} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', color: 'var(--ad-ink-3)', marginTop: 7 }}><Icon name="trash-2" size={15} /></button>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <Btn variant="secondary" size="sm" icon="plus" onClick={() => setGuide({ ...guide, rules: [...guide.rules, ''] })}>Legg til retningslinje</Btn>
          <Btn variant="primary" size="sm" icon="check" onClick={() => window.adToast('Retningslinjer lagret')}>Lagre</Btn>
        </div>
      </Panel>
      {/* preview as the member sees it */}
      <Panel title="Forhåndsvisning">
        <div style={{ borderRadius: 'var(--ad-r)', overflow: 'hidden', border: '1px solid var(--ad-bd)', background: 'var(--ad-surface-soft)', padding: 20 }}>
          <span style={{ width: 48, height: 48, borderRadius: 15, display: 'grid', placeItems: 'center', background: 'var(--ad-accent-grad)', color: '#fff', boxShadow: '0 8px 20px rgba(150,140,230,.4)' }}><Icon name="users" size={23} color="#fff" /></span>
          <div style={{ fontFamily: 'var(--ad-display)', fontWeight: 700, fontSize: 20, color: 'var(--ad-ink)', marginTop: 14 }}>{guide.title}</div>
          <div style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-3)', marginTop: 5, lineHeight: 1.5 }}>{guide.intro}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 16 }}>
            {guide.rules.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ width: 30, height: 30, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ad-accent-soft)', color: 'var(--ad-accent)' }}><Icon name={['heart', 'shield-check', 'flag'][i] || 'circle'} size={15} /></span>
                <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)', lineHeight: 1.5, paddingTop: 5 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
}

Object.assign(window, { CommunitySection, ForumSection, GuidelinesEditor });
