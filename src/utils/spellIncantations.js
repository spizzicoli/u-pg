const phrasesBySpell = {
  'stretta folgorante': 'Fulgaris, zenth, katar!',
  'passo di gelo': 'Cryon, vael, mor!',
  'raggio di gelo': 'Cryon, vael, mor!',
  amicizia: 'Amarae, solis, ven!',
  scudo: 'Aegora, thal, vey!',
  'ritirata rapida': 'Velox, aria, neth!',
  'onda tonante': 'Torvann, krath, dor!',
  'infliggi ferite': 'Sanguis, vora, kal!',
  'immagine speculare': 'Specula, mirr, ven!',
  'passo velato': 'Nebul, vael, thren!',
  oscurità: 'Nox, umbra, vor!',
  invisibilità: 'Velaris, shyn, mora!'
}

export function spellIncantationFor(name) {
  const key = String(name || '').trim().toLocaleLowerCase('it')
  return phrasesBySpell[key] || 'Astra, vael, orum!'
}