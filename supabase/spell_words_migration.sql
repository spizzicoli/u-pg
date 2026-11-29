alter table spells
  add column if not exists parole_magiche text not null default '';

update spells
set parole_magiche = case lower(nome)
  when 'stretta folgorante' then 'Fulmine, serra, colpisci'
  when 'passo di gelo' then 'Brina, arresta, congela'
  when 'raggio di gelo' then 'Brina, arresta, congela'
  when 'amicizia' then 'Sorriso, fiducia, oblio'
  when 'scudo' then 'Aegis, ferma, respingi'
  when 'ritirata rapida' then 'Velo, slancio, fuggi'
  when 'onda tonante' then 'Tuono, frantuma, respingi'
  when 'infliggi ferite' then 'Ombra, lacera, consuma'
  when 'immagine speculare' then 'Specchio, moltiplica, confondi'
  when 'passo velato' then 'Nebbia, varco, altrove'
  when 'oscurità' then 'Nox, vela, divora'
  when 'invisibilità' then 'Velo, silenzio, sparisci'
  else 'Verbo, ombra, risveglia'
end
where parole_magiche = '';