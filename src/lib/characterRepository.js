import { supabase } from './supabaseClient'
import { spellIncantationFor } from '../utils/spellIncantations'

const ABILITIES = ['for', 'des', 'cos', 'int', 'sag', 'car']

function normalizeFighterProgression(state) {
  let changed = false

  if (state.info) {
    state.info.livelloTotale = 13
    if (Array.isArray(state.info.classi)) {
      const normalizedClasses = []
      state.info.classi.forEach((classe) => {
        if (normalizedClasses.some((entry) => entry.nome === classe.nome)) return
        if (classe.nome === 'Guerriero') {
          normalizedClasses.push({ ...classe, livello: 10 })
          if (classe.livello !== 10) changed = true
        } else if (classe.nome === 'Stregone') {
          normalizedClasses.push({ ...classe, livello: 3 })
          if (classe.livello !== 3) changed = true
        } else {
          normalizedClasses.push(classe)
        }
      })
      if (normalizedClasses.length !== state.info.classi.length) changed = true
      state.info.classi = normalizedClasses
    }
  }

  if (state.combat?.hitDice) {
    const normalizedHitDice = []
    state.combat.hitDice.forEach((die) => {
      const classe = die.classe === 'Guerriero' ? 'Guerriero' : die.classe
      if (normalizedHitDice.some((entry) => entry.classe === classe)) return

      if (classe === 'Guerriero') {
        normalizedHitDice.push({ ...die, dado: 'd10', classe: 'Guerriero', totale: 10 })
        if (die.dado !== 'd10' || die.totale !== 10) changed = true
      } else if (classe === 'Stregone') {
        normalizedHitDice.push({ ...die, dado: 'd6', classe: 'Stregone', totale: 3 })
        if (die.dado !== 'd6' || die.totale !== 3) changed = true
      } else {
        normalizedHitDice.push(die)
      }
    })

    if (normalizedHitDice.length !== state.combat.hitDice.length) changed = true
    state.combat.hitDice = normalizedHitDice
  }

  if (state.featureGroups) {
    const superiority = (state.featureGroups.guerriero || []).find((item) =>
      String(item.nome || '').toLowerCase().includes('dadi superiorità')
    )
    if (superiority && superiority.usiMax !== 5) {
      changed = true
      superiority.usiMax = 5
    }

    const placeholders = [
      ['Nuova Manovra 1', 'Placeholder — modifica questa manovra.'],
      ['Nuova Manovra 2', 'Placeholder — modifica questa manovra.'],
      ['Nuova Manovra 3', 'Placeholder — modifica questa manovra.']
    ]
    let talentItems = state.featureGroups.talenti || []
    const seenPlaceholderNames = new Set()
    talentItems = talentItems.filter((item) => {
      if (!/^Nuova Manovra [123]$/.test(item.nome || '')) return true
      if (seenPlaceholderNames.has(item.nome)) {
        changed = true
        return false
      }
      seenPlaceholderNames.add(item.nome)
      return true
    })
    placeholders.forEach(([nome, descrizione]) => {
      if (!talentItems.some((item) => item.nome === nome)) {
        changed = true
        talentItems.unshift({
          id: `feat-${nome.toLowerCase().replaceAll(' ', '-')}-${Date.now()}`,
          nome,
          descrizione,
          usiMax: 0,
          usiSpesi: 0
        })
      }
    })
    state.featureGroups.talenti = talentItems
  }

  return changed
}

function isMissingEquipmentTable(error) {
  return error?.code === '42P01' || error?.code === 'PGRST205'
}

function isMissingSpellWordsColumn(error) {
  return error?.code === '42703' || error?.code === 'PGRST204' ||
    /parole_magiche/i.test(error?.message || '')
}

// ---------------------------------------------------------------
// characters (riga principale: anagrafica, caratteristiche, tiri
// salvezza, combattimento, background)
// ---------------------------------------------------------------
function characterToRow(state) {
  const row = {
    nome: state.info.nome,
    immagine: state.info.immagine,
    razza: state.info.razza,
    livello_totale: Number(state.info.livelloTotale) || 1,
    allineamento: state.info.allineamento,
    eta: Number(state.info.eta) || null,
    taglia: state.info.taglia,
    velocita: Number(state.info.velocita) || 0,
    esperienza: state.info.esperienza,
    ispirazione_eroica: !!state.info.ispirazioneEroica,

    ac_base: Number(state.combat.acBase) || 0,
    ac_dex_bonus: !!state.combat.acDexBonus,
    ac_altri_bonus: Number(state.combat.acAltriBonus) || 0,
    hp_max: Number(state.combat.hpMax) || 0,
    hp_current: Number(state.combat.hpCurrent) || 0,
    hp_temp: Number(state.combat.hpTemp) || 0,
    mp: Number(state.currency?.mp) || 0,
    mo: Number(state.currency?.mo) || 0,
    ma: Number(state.currency?.ma) || 0,

    background_nome: state.background.nome,
    background_testo: state.background.testo,
    personalita: state.background.personalita,
    ideali: state.background.ideali,
    legami: state.background.legami,
    difetti: state.background.difetti
  }
  ABILITIES.forEach((ab) => {
    row[`ab_${ab}`] = Number(state.abilities[ab]) || 10
    row[`save_${ab}`] = !!state.savingThrows[ab]
  })
  return row
}

function rowToCharacterPartial(row) {
  const abilities = {}
  const savingThrows = {}
  ABILITIES.forEach((ab) => {
    abilities[ab] = row[`ab_${ab}`]
    savingThrows[ab] = row[`save_${ab}`]
  })
  return {
    info: {
      nome: row.nome,
      immagine: ['/kurotsume.png', '/kurotsume-shadarkai.png', '/kurotsume.jpeg'].includes(row.immagine)
        ? '/kurotsume.jpeg'
        : (row.immagine || '/kurotsume.jpeg'),
      razza: row.razza,
      classi: [], // riempito da character_classes
      livelloTotale: row.livello_totale,
      allineamento: row.allineamento,
      eta: row.eta,
      taglia: row.taglia,
      velocita: row.velocita,
      esperienza: row.esperienza,
      ispirazioneEroica: row.ispirazione_eroica
    },
    abilities,
    savingThrows,
    combat: {
      acBase: row.ac_base,
      acDexBonus: row.ac_dex_bonus,
      acAltriBonus: row.ac_altri_bonus,
      hpMax: row.hp_max,
      hpCurrent: row.hp_current,
      hpTemp: row.hp_temp,
      hitDice: [] // riempito da hit_dice
    },
    currencyStorageReady: Object.prototype.hasOwnProperty.call(row, 'mp') &&
      Object.prototype.hasOwnProperty.call(row, 'mo') &&
      Object.prototype.hasOwnProperty.call(row, 'ma'),
    currency: {
      mp: Number(row.mp) || 0,
      mo: Number(row.mo) || 0,
      ma: Number(row.ma) || 0
    },
    background: {
      nome: row.background_nome,
      testo: row.background_testo,
      personalita: row.personalita,
      ideali: row.ideali,
      legami: row.legami,
      difetti: row.difetti
    }
  }
}

// ---------------------------------------------------------------
// Trova il personaggio esistente (il primo creato) o ne crea uno
// vuoto. L'app gestisce un solo personaggio per progetto Supabase.
// ---------------------------------------------------------------
export async function ensureCharacterId() {
  const { data, error } = await supabase
    .from('characters')
    .select('id')
    .order('created_at', { ascending: true })
    .limit(1)
  if (error) throw error
  if (data && data.length > 0) return data[0].id

  const { data: inserted, error: insErr } = await supabase
    .from('characters')
    .insert({})
    .select('id')
    .single()
  if (insErr) throw insErr
  return inserted.id
}

// ---------------------------------------------------------------
// Carica lo stato completo del personaggio dalle 10 tabelle
// ---------------------------------------------------------------
export async function loadCharacterData(characterId) {
  const [
    { data: charRow, error: charErr },
    { data: classes, error: classesErr },
    { data: skills, error: skillsErr },
    { data: attacks, error: attacksErr },
    { data: features, error: featuresErr },
    { data: spells, error: spellsErr },
    { data: slots, error: slotsErr },
    { data: hitDice, error: hitDiceErr },
    { data: inventory, error: inventoryErr },
    { data: notes, error: notesErr },
    { data: equipment, error: equipmentErr },
    { error: spellWordsErr }
  ] = await Promise.all([
    supabase.from('characters').select('*').eq('id', characterId).single(),
    supabase.from('character_classes').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('skills').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('attacks').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('feature_items').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('spells').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('spell_slots').select('*').eq('character_id', characterId).order('livello'),
    supabase.from('hit_dice').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('inventory_items').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('player_notes').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('equipment_items').select('*').eq('character_id', characterId).order('ordine'),
    supabase.from('spells').select('parole_magiche').limit(1)
  ])

  const firstError =
    charErr || classesErr || skillsErr || attacksErr || featuresErr || spellsErr || slotsErr ||
    hitDiceErr || inventoryErr || notesErr ||
    (equipmentErr && !isMissingEquipmentTable(equipmentErr) ? equipmentErr : null) ||
    (spellWordsErr && !isMissingSpellWordsColumn(spellWordsErr) ? spellWordsErr : null)
  if (firstError) throw firstError

  const base = rowToCharacterPartial(charRow)
  base.currency = {
    mp: Number(charRow.mp) || 0,
    mo: Number(charRow.mo) || 0,
    ma: Number(charRow.ma) || 0
  }

  base.info.classi = (classes || []).map((c) => ({
    nome: c.nome,
    sottoclasse: c.sottoclasse,
    livello: c.livello
  }))

  base.combat.hitDice = (hitDice || []).map((h) => ({
    id: h.id,
    dado: h.dado,
    classe: h.classe,
    totale: h.totale,
    usati: h.usati
  }))

  base.skills = (skills || []).map((s) => ({
    id: s.skill_key,
    nome: s.nome,
    abilita: s.abilita,
    competenza: s.competenza
  }))

  base.attacks = (attacks || []).map((a) => ({
    id: a.id,
    nome: a.nome,
    abilita: a.abilita,
    bonusMagico: a.bonus_magico,
    bonusDannoExtra: a.bonus_danno_extra,
    dadoDanno: a.dado_danno,
    tipoDanno: a.tipo_danno,
    proprieta: a.proprieta || []
  }))

  const groups = { talenti: [], guerriero: [], stregone: [], razziali: [] }
  ;(features || []).forEach((f) => {
    if (!groups[f.gruppo]) groups[f.gruppo] = []
    groups[f.gruppo].push({
      id: f.id,
      nome: f.nome,
      descrizione: f.descrizione,
      usiMax: f.usi_max,
      usiSpesi: f.usi_spesi
    })
  })
  base.featureGroups = groups

  base.spells = {
    paroleStorageReady: !spellWordsErr,
    incantesimi: (spells || []).map((s) => ({
      id: s.id,
      nome: s.nome,
      livello: s.livello,
      tempoLancio: s.tempo_lancio,
      tipoAzione: s.tipo_azione,
      gittata: s.gittata,
      componenti: s.componenti,
      effetti: s.effetti,
      paroleMagiche: s.parole_magiche || spellIncantationFor(s.nome),
      daTalento: s.da_talento
    })),
    slots: (slots || []).map((s) => ({
      livello: s.livello,
      usiMax: s.usi_max,
      usiSpesi: s.usi_spesi
    }))
  }

  base.inventory = (inventory || []).map((i) => ({
    id: i.id,
    nome: i.nome,
    descrizione: i.descrizione || '',
    peso: Number(i.peso) || 0,
    quantita: Number(i.quantita) || 0
  }))

  base.note = (notes || []).map((n) => n.testo)
  base.equipmentStorageReady = !equipmentErr
  const needsNormalization = normalizeFighterProgression(base)
  if (needsNormalization) {
    await saveCharacterData(characterId, base)
  }

  base.equipment = (equipment || []).map((item) => ({
    id: item.id,
    nome: item.nome,
    slot: item.slot,
    equipaggiato: item.equipaggiato,
    bonusCA: item.bonus_ca,
    caratteristica: item.caratteristica || '',
    bonusCaratteristica: item.bonus_caratteristica,
    effetti: item.effetti || ''
  }))

  return base
}

// ---------------------------------------------------------------
// Salva lo stato completo: aggiorna la riga characters e sostituisce
// il contenuto di tutte le tabelle figlie (delete + insert), per
// restare sempre in linea con l'array corrente nello stato dell'app.
// ---------------------------------------------------------------
export async function saveCharacterData(characterId, state) {
  const charRow = characterToRow(state)
  if (state.currencyStorageReady === false) {
    delete charRow.mp
    delete charRow.mo
    delete charRow.ma
  }

  const replaceChildren = async (table, rows) => {
    const { error: delErr } = await supabase.from(table).delete().eq('character_id', characterId)
    if (delErr) throw delErr
    if (rows.length === 0) return
    const { error: insErr } = await supabase.from(table).insert(rows)
    if (insErr) throw insErr
  }

  const classRows = state.info.classi.map((c, i) => ({
    character_id: characterId,
    ordine: i,
    nome: c.nome,
    sottoclasse: c.sottoclasse,
    livello: Number(c.livello) || 1
  }))

  const skillRows = state.skills.map((s, i) => ({
    character_id: characterId,
    ordine: i,
    skill_key: s.id,
    nome: s.nome,
    abilita: s.abilita,
    competenza: !!s.competenza
  }))

  const attackRows = state.attacks.map((a, i) => ({
    character_id: characterId,
    ordine: i,
    nome: a.nome,
    abilita: a.abilita,
    bonus_magico: Number(a.bonusMagico) || 0,
    bonus_danno_extra: Number(a.bonusDannoExtra) || 0,
    dado_danno: a.dadoDanno,
    tipo_danno: a.tipoDanno,
    proprieta: a.proprieta || []
  }))

  const featureRows = []
  Object.entries(state.featureGroups).forEach(([gruppo, items]) => {
    items.forEach((f, i) => {
      featureRows.push({
        character_id: characterId,
        gruppo,
        ordine: i,
        nome: f.nome,
        descrizione: f.descrizione,
        usi_max: Number(f.usiMax) || 0,
        usi_spesi: Number(f.usiSpesi) || 0
      })
    })
  })

  const spellRows = state.spells.incantesimi.map((s, i) => ({
    character_id: characterId,
    ordine: i,
    nome: s.nome,
    livello: Number(s.livello) || 0,
    tempo_lancio: s.tempoLancio,
    tipo_azione: s.tipoAzione,
    gittata: s.gittata,
    componenti: s.componenti,
    effetti: s.effetti,
    ...(state.spells.paroleStorageReady !== false
      ? { parole_magiche: s.paroleMagiche || spellIncantationFor(s.nome) }
      : {}),
    da_talento: !!s.daTalento
  }))

  const slotRows = state.spells.slots.map((s) => ({
    character_id: characterId,
    livello: Number(s.livello) || 0,
    usi_max: Number(s.usiMax) || 0,
    usi_spesi: Number(s.usiSpesi) || 0
  }))

  const hitDiceRows = state.combat.hitDice.map((h, i) => ({
    character_id: characterId,
    ordine: i,
    dado: h.dado,
    classe: h.classe,
    totale: Number(h.totale) || 1,
    usati: Number(h.usati) || 0
  }))

  const inventoryRows = state.inventory.map((it, i) => ({
    character_id: characterId,
    ordine: i,
    nome: it.nome,
    descrizione: it.descrizione || '',
    peso: Number(it.peso) || 0,
    quantita: Number(it.quantita) || 0
  }))

  const noteRows = state.note.map((testo, i) => ({
    character_id: characterId,
    ordine: i,
    testo
  }))

  const equipmentRows = (state.equipment || []).map((item, i) => ({
    character_id: characterId,
    ordine: i,
    nome: item.nome,
    slot: item.slot || 'Altro',
    equipaggiato: !!item.equipaggiato,
    bonus_ca: Number(item.bonusCA) || 0,
    caratteristica: item.caratteristica || null,
    bonus_caratteristica: Number(item.bonusCaratteristica) || 0,
    effetti: item.effetti || ''
  }))

  const { error: updErr } = await supabase.from('characters').update(charRow).eq('id', characterId)
  if (updErr) throw updErr

  const childWrites = [
    replaceChildren('character_classes', classRows),
    replaceChildren('skills', skillRows),
    replaceChildren('attacks', attackRows),
    replaceChildren('feature_items', featureRows),
    replaceChildren('spells', spellRows),
    replaceChildren('spell_slots', slotRows),
    replaceChildren('hit_dice', hitDiceRows),
    replaceChildren('inventory_items', inventoryRows),
    replaceChildren('player_notes', noteRows)
  ]
  if (state.equipmentStorageReady !== false) {
    childWrites.push(replaceChildren('equipment_items', equipmentRows))
  }
  await Promise.all(childWrites)
}
