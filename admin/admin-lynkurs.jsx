/* ============================================================
   VIBE Admin — Lynkurset (helhetlig helse)
   Build VIBE's crash course: ordered sections, each with a
   heading (tema), text and a background image.
   ============================================================ */

function lkBg(r) {
  const src = r.img || r.url;
  return src ? `center/cover no-repeat url("${src}")` : (r.grad || 'linear-gradient(135deg,#9AA1DB,#C0B0F5)');
}

function LynkursSection() {
  const [meta, setMeta] = aUseState(LYNKURS_META);
  const [rows, setRows] = aUseState(LYNKURS);
  const dnd = useDnd(rows, setRows);
  const [edit, setEdit] = aUseState(null); // { item, isNew }
  const imgRef = aUseRef(null);
  const practiceOpts = [{ value: '', label: 'Ingen lenke' }]
    .concat(SESSIONS.map(s => ({ value: s.id, label: s.title })))
    .concat(BREATH.map(b => ({ value: b.id, label: b.title + ' (pust)' })));
  const practiceName = (id) => { if (!id) return ''; const s = SESSIONS.find(x => x.id === id) || BREATH.find(x => x.id === id); return s ? s.title : id; };

  const set = (k, v) => setEdit(e => ({ ...e, item: { ...e.item, [k]: v } }));
  const onPickImg = (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    setEdit(e => ({ ...e, item: { ...e.item, img: URL.createObjectURL(f), name: f.name, url: '' } }));
    window.adToast('Bilde lastet opp', 'image');
  };
  const blank = { id: '', tema: '', text: '', img: '', url: '', name: '', grad: 'linear-gradient(135deg,#9AA1DB,#C0B0F5)', status: 'utkast', practice: '', tts: 'kommer' };
  const save = () => {
    const it = edit.item;
    if (edit.isNew) setRows([...rows, { ...it, id: 'lk' + Date.now() }]);
    else setRows(rows.map(r => r.id === it.id ? it : r));
    setEdit(null);
    window.adToast(edit.isNew ? 'Seksjon opprettet' : 'Seksjon lagret');
  };
  const del = (id) => { setRows(rows.filter(r => r.id !== id)); window.adToast('Seksjon slettet', 'trash-2'); };

  const ctrlBtn = { display: 'grid', placeItems: 'center', width: 30, height: 30, borderRadius: 8, border: 'none', cursor: 'pointer',
    background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(4px)', color: '#fff' };

  return (
    <div>
      <PageHead title="Lynkurset: helhetlig helse" desc="Bygg VIBEs introkurs — legg til seksjoner med tema, tekst og bakgrunnsbilde. Hver seksjon blir et eget steg i appen.">
        <AccessBadge level={meta.access} />
        <Btn variant="primary" icon="plus" onClick={() => setEdit({ item: { ...blank }, isNew: true })}>Legg til seksjon</Btn>
      </PageHead>

      <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 16, alignItems: 'start' }}>
        <Panel title="Leksjoner i lynkurset" desc="Dra for å endre rekkefølge. Hver leksjon vises som et eget steg i appen."
          right={<span style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, fontWeight: 600, color: 'var(--ad-ink-3)' }}>{rows.length} {t('Leksjoner').toLowerCase()}</span>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {rows.map((r, i) => (
              <div key={r.id} {...dnd.props(i)} style={{ position: 'relative', minHeight: 158, borderRadius: 'var(--ad-r)', overflow: 'hidden',
                background: lkBg(r), boxShadow: 'var(--ad-sh)', cursor: 'grab', border: '1px solid var(--ad-bd)' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(20,16,40,.12) 0%,rgba(20,16,40,.20) 38%,rgba(20,16,40,.78) 100%)' }} />
                <div style={{ position: 'relative', height: '100%', minHeight: 158, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 11px 5px 7px', borderRadius: 999, background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(4px)',
                      fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 11.5, letterSpacing: '.04em', color: '#fff' }}>
                      <Icon name="grip-vertical" size={14} color="rgba(255,255,255,.85)" />{t('Steg')} {i + 1}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 999, background: r.status === 'publisert' ? 'rgba(70,180,130,.92)' : 'rgba(255,255,255,.26)', backdropFilter: 'blur(4px)', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 10.5, letterSpacing: '.04em', color: '#fff' }}>
                        <Icon name={r.status === 'publisert' ? 'check' : 'pencil-line'} size={11} color="#fff" />{t(r.status === 'publisert' ? 'publisert' : 'utkast')}</span>
                      <button title={t('Endre')} onClick={() => setEdit({ item: { ...r }, isNew: false })} style={ctrlBtn}><Icon name="pencil" size={15} color="#fff" /></button>
                      <button title={t('Slett')} onClick={() => del(r.id)} style={ctrlBtn}><Icon name="trash-2" size={15} color="#fff" /></button>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 19, color: '#fff', letterSpacing: '-.01em', textShadow: '0 1px 10px rgba(0,0,0,.3)' }}>{r.tema || t('Overskrift (tema)')}</div>
                    <div style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'rgba(255,255,255,.88)', lineHeight: 1.5, marginTop: 4, maxWidth: 560,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.text}</div>
                    {r.practice && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 9, padding: '4px 10px', borderRadius: 999, background: 'rgba(255,255,255,.2)', backdropFilter: 'blur(4px)', fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 11.5, color: '#fff' }}>
                      <Icon name="play" size={12} color="#fff" />{t('«Prøv nå»-praksis')}: {practiceName(r.practice)}</div>}
                  </div>
                </div>
              </div>
            ))}
            <button onClick={() => setEdit({ item: { ...blank }, isNew: true })} className="ad-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, padding: '16px',
              border: '1.5px dashed var(--ad-accent-bd)', background: 'var(--ad-accent-soft)', borderRadius: 'var(--ad-r)', cursor: 'pointer',
              fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, color: 'var(--ad-accent)' }}>
              <Icon name="plus" size={17} />{t('Legg til seksjon')}</button>
          </div>
        </Panel>

        <Panel title="Kursdetaljer">
          <FormGrid cols={1}>
            <Field label="Kurstittel"><TextInput value={meta.title} onChange={v => setMeta(m => ({ ...m, title: v }))} /></Field>
            <Field label="Kort beskrivelse" hint="Vises på kursets forside i appen."><Textarea value={meta.subtitle} rows={3} onChange={v => setMeta(m => ({ ...m, subtitle: v }))} /></Field>
            <Field label="Tilgangsnivå (kurs)" hint="VIBEs introløp «Start med VIBE» — gratis for alle"><SelectInput value={meta.access} onChange={v => setMeta(m => ({ ...m, access: v }))} options={accessOptions} /></Field>
            <Field label="Coverbilde (forside)" hint="Anbefalt 1080×1350 · JPG/PNG">
              <div onClick={() => window.adToast('Velg bilde …', 'upload')} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', border: '1.5px dashed var(--ad-accent-bd)', background: 'var(--ad-accent-soft)', borderRadius: 'var(--ad-r-sm)', cursor: 'pointer' }}>
                <span style={{ width: 42, height: 42, borderRadius: 10, flex: '0 0 auto', background: meta.cover ? 'center/cover no-repeat url("' + meta.cover + '")' : meta.coverGrad, display: 'grid', placeItems: 'center', color: '#fff' }}>{!meta.cover && <Icon name="image" size={18} color="#fff" />}</span>
                <span style={{ flex: 1, fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)' }}>{meta.cover || t('Klikk for å laste opp bilde')}</span>
                <Icon name="upload" size={15} color="var(--ad-accent)" />
              </div>
            </Field>
          </FormGrid>
          <div style={{ marginTop: 16, padding: 16, borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--ad-accent-grad)', display: 'grid', placeItems: 'center', color: '#fff' }}><Icon name="graduation-cap" size={18} color="#fff" /></span>
              <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 14, color: 'var(--ad-ink)' }}>{meta.title}</div>
            </div>
            <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)', lineHeight: 1.55 }}>{meta.subtitle}</div>
            <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, fontWeight: 600, color: 'var(--ad-ink-3)', marginTop: 10 }}>{rows.length} {t('seksjoner')}</div>
          </div>
        </Panel>
      </div>

      <Drawer open={!!edit} onClose={() => setEdit(null)} title={edit && edit.isNew ? 'Ny seksjon' : 'Rediger seksjon'}
        footer={<><Btn variant="ghost" onClick={() => setEdit(null)}>Avbryt</Btn><Btn variant="primary" icon="check" onClick={save}>Lagre</Btn></>}>
        {edit && <FormGrid cols={1}>
          <Field label="Overskrift (tema)"><TextInput value={edit.item.tema} onChange={v => set('tema', v)} placeholder="F.eks. Pusten som anker" /></Field>
          <Field label="Brødtekst" hint="En kort, rolig forklaring av temaet."><Textarea value={edit.item.text} rows={4} onChange={v => set('text', v)} placeholder="Skriv en kort beskrivelse…" /></Field>
          <FormGrid cols={2}>
            <Field label="Status"><SelectInput value={edit.item.status || 'utkast'} onChange={v => set('status', v)} options={[{ value: 'publisert', label: 'Publisert' }, { value: 'utkast', label: 'Utkast' }]} /></Field>
            <Field label="«Prøv nå»-praksis" hint="Lenke til en økt eller praksis"><SelectInput value={edit.item.practice || ''} onChange={v => set('practice', v)} options={practiceOpts} /></Field>
          </FormGrid>
          <Field label="Fortellerstemme (TTS)" hint="Kommer — synkroniseres mot animert logo senere">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-bg)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}><Icon name="volume-2" size={16} color="var(--ad-ink-3)" />{t('Automatisk fortellerstemme')}</span>
              <Badge tone="kommer">{t('kommer')}</Badge></div>
          </Field>
          <Field label="Bakgrunnsbilde" hint="Anbefalt 1080×1350 · JPG/PNG">
            <input ref={imgRef} type="file" accept="image/*" onChange={onPickImg} style={{ display: 'none' }} />
            <div onClick={() => imgRef.current && imgRef.current.click()} className="ad-row" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '12px 14px', border: '1.5px dashed var(--ad-accent-bd)', background: 'var(--ad-accent-soft)', borderRadius: 'var(--ad-r-sm)', cursor: 'pointer' }}>
              <span style={{ width: 46, height: 46, flex: '0 0 auto', borderRadius: 10, background: lkBg(edit.item), display: 'grid', placeItems: 'center', color: '#fff', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
                {!(edit.item.img || edit.item.url) && <Icon name="image" size={20} color="#fff" />}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13, color: 'var(--ad-ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{edit.item.name || (edit.item.url ? edit.item.url : 'Ingen fil valgt')}</div>
                <div style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)' }}>{t('Klikk for å laste opp bilde')}</div>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-accent)' }}><Icon name="upload" size={15} />{t('Last opp')}</span>
            </div>
          </Field>
          <Field label="Eller bilde-URL"><TextInput value={edit.item.url} onChange={v => set('url', v)} placeholder="https://cdn.vibe.no/….jpg" /></Field>
          <div>
            <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', marginBottom: 7 }}>{t('Forhåndsvisning')}</div>
            <div style={{ position: 'relative', minHeight: 180, borderRadius: 'var(--ad-r)', overflow: 'hidden', background: lkBg(edit.item), border: '1px solid var(--ad-bd)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(20,16,40,.10) 0%,rgba(20,16,40,.20) 40%,rgba(20,16,40,.80) 100%)' }} />
              <div style={{ position: 'relative', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 16 }}>
                <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 19, color: '#fff', textShadow: '0 1px 10px rgba(0,0,0,.3)' }}>{edit.item.tema || t('Overskrift (tema)')}</div>
                <div style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'rgba(255,255,255,.9)', lineHeight: 1.5, marginTop: 4 }}>{edit.item.text || t('Tekst')}</div>
              </div>
            </div>
          </div>
        </FormGrid>}
      </Drawer>
    </div>
  );
}

Object.assign(window, { LynkursSection });
