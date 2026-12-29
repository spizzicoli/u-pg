alter table spells
  add column if not exists parole_magiche text not null default '';

update spells
set parole_magiche = case lower(nome)
  when 'stretta folgorante' then 'Fulgaris, zenth, katar!'
  when 'passo di gelo' then 'Cryon, vael, mor!'
  when 'raggio di gelo' then 'Cryon, vael, mor!'
  when 'amicizia' then 'Amarae, solis, ven!'
  when 'scudo' then 'Aegora, thal, vey!'
  when 'ritirata rapida' then 'Velox, aria, neth!'
  when 'onda tonante' then 'Torvann, krath, dor!'
  when 'infliggi ferite' then 'Sanguis, vora, kal!'
  when 'immagine speculare' then 'Specula, mirr, ven!'
  when 'passo velato' then 'Nebul, vael, thren!'
  when 'oscurità' then 'Nox, umbra, vor!'
  when 'invisibilità' then 'Velaris, shyn, mora!'
  else 'Astra, vael, orum!'
end
where parole_magiche = ''
   or parole_magiche in (
     'Fulmine, serra, colpisci',
     'Brina, arresta, congela',
     'Sorriso, fiducia, oblio',
     'Aegis, ferma, respingi',
     'Velo, slancio, fuggi',
     'Tuono, frantuma, respingi',
     'Ombra, lacera, consuma',
     'Specchio, moltiplica, confondi',
     'Nebbia, varco, altrove',
     'Nox, vela, divora',
     'Velo, silenzio, sparisci'
   );