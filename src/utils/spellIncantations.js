const phrasesBySpell = {
  'stretta folgorante': 'Fulmine, serra, colpisci',
  'passo di gelo': 'Brina, arresta, congela',
  'raggio di gelo': 'Brina, arresta, congela',
  amicizia: 'Sorriso, fiducia, oblio',
  scudo: 'Aegis, ferma, respingi',
  'ritirata rapida': 'Velo, slancio, fuggi',
  'onda tonante': 'Tuono, frantuma, respingi',
  'infliggi ferite': 'Ombra, lacera, consuma',
  'immagine speculare': 'Specchio, moltiplica, confondi',
  'passo velato': 'Nebbia, varco, altrove',
  oscurità: 'Nox, vela, divora',
  invisibilità: 'Velo, silenzio, sparisci'
}

export function spellIncantationFor(name) {
  const key = String(name || '').trim().toLocaleLowerCase('it')
  return phrasesBySpell[key] || 'Verbo, ombra, risveglia'
}