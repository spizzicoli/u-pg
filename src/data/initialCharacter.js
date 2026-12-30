// Dati di partenza ricostruiti fedelmente da "kurotsume_11.txt".
// - I pesi dell'inventario non erano specificati nel file originale: sono
//   stati stimati dai pesi ufficiali PHB degli oggetti equivalenti
//   (convertiti in kg) e sono comunque modificabili liberamente.
// - I dettagli degli incantesimi (tempo di lancio, gittata, componenti,
//   effetti) sono quelli ufficiali del Manuale del Giocatore, con i danni
//   dei trucchetti calcolati per un personaggio di livello 12 (3 dadi).
// - Il trucchetto "Passo di Gelo" indicato nel file originale non
//   corrisponde a un nome ufficiale: i dati riportati sono quelli di
//   "Raggio di Gelo" (Ray of Frost), l'incantesimo più vicino per tema ed
//   effetto. Il nome resta comunque modificabile in scheda.
// - "Second Wind" è stato tradotto con il nome ufficiale italiano
//   "Recuperare Energie".

let uid = 0
const id = (p) => `${p}-${++uid}`

const initialCharacter = {
  info: {
    nome: 'Kurotsume',
    immagine: '/kurotsume.jpeg',
    razza: 'Shadar-Kai (Morte)',
    classi: [
      { nome: 'Guerriero', sottoclasse: 'Maestro di Battaglia', livello: 9 },
      { nome: 'Stregone', sottoclasse: 'Ombra', livello: 3 }
    ],
    livelloTotale: 12,
    allineamento: 'Neutrale',
    eta: 27,
    taglia: 'Media',
    velocita: 9,
    esperienza: '—',
    ispirazioneEroica: false
  },

  abilities: {
    for: 18,
    des: 12,
    cos: 18,
    int: 8,
    sag: 10,
    car: 16
  },

  savingThrows: {
    for: true,
    des: false,
    cos: true,
    int: false,
    sag: false,
    car: false
  },

  skills: [
    { id: 'acrobazia', nome: 'Acrobazia', abilita: 'des', competenza: false },
    { id: 'addestrare', nome: 'Addestrare Animali', abilita: 'sag', competenza: false },
    { id: 'arcana', nome: 'Arcana', abilita: 'int', competenza: false },
    { id: 'atletica', nome: 'Atletica', abilita: 'for', competenza: false },
    { id: 'furtivita', nome: 'Furtività', abilita: 'des', competenza: false },
    { id: 'inganno', nome: 'Inganno', abilita: 'car', competenza: false },
    { id: 'indagare', nome: 'Indagare', abilita: 'int', competenza: false },
    { id: 'intimidire', nome: 'Intimidire', abilita: 'car', competenza: true },
    { id: 'intrattenere', nome: 'Intrattenere', abilita: 'car', competenza: false },
    { id: 'intuizione', nome: 'Intuizione', abilita: 'sag', competenza: false },
    { id: 'medicina', nome: 'Medicina', abilita: 'sag', competenza: false },
    { id: 'natura', nome: 'Natura', abilita: 'int', competenza: false },
    { id: 'percezione', nome: 'Percezione', abilita: 'sag', competenza: true },
    { id: 'persuasione', nome: 'Persuasione', abilita: 'car', competenza: false },
    { id: 'rapidita', nome: 'Rapidità di Mano', abilita: 'des', competenza: false },
    { id: 'religione', nome: 'Religione', abilita: 'int', competenza: false },
    { id: 'sopravvivenza', nome: 'Sopravvivenza', abilita: 'sag', competenza: false },
    { id: 'storia', nome: 'Storia', abilita: 'int', competenza: false }
  ],

  ancestorSummonsStorageReady: false,
  ancestorSummons: {
    count: 1,
    name: 'Antenato guerriero',
    size: 'Medio',
    type: 'Shadar-Kai',
    alignment: 'Qualsiasi allineamento non legale',
    armorClass: 16,
    armorNote: 'Cuoio borchiato',
    initiative: 'Tiro di iniziativa basato sulla Destrezza',
    hpMax: 65,
    hpCurrent: 65,
    hpTemp: 0,
    hitDice: '10d8 + 20',
    speed: '9 m',
    challengeRating: '2',
    proficiencyBonus: 2,
    abilities: { for: 15, des: 16, cos: 14, int: 14, sag: 11, car: 14 },
    savesSkills: 'Tiri salvezza: Des +4, For +5, Sag +2; Abilità: Atletica +4, Inganno +4',
    senses: 'Percezione passiva 10',
    languages: 'Comune, abissale',
    resistances: 'Necrotici',
    vulnerability: 'Nessuna',
    multiattack: 'Il capo dei banditi effettua due attacchi in mischia: due con la katana.',
    weaponName: 'Katana',
    weaponAttack: '+5 al tiro per colpire',
    weaponReach: '1,5 m',
    weaponTarget: 'Un bersaglio',
    weaponDamage: '6 (1d6 + 3) danni taglienti',
    reactionName: 'Parata',
    reaction: 'L’antenato guerriero aggiunge 2 alla sua CA contro un attacco in mischia che lo colpirebbe. Per farlo, deve vedere l’attaccante e deve impugnare un’arma da mischia.'
  },

  combat: {
    acBase: 18,
    acDexBonus: true,
    acAltriBonus: 0,
    hpMax: 134,
    hpCurrent: 134,
    hpTemp: 0,
    hitDice: [
      { id: 'hd-guerriero', dado: 'd10', classe: 'Guerriero', totale: 9, usati: 0 },
      { id: 'hd-stregone', dado: 'd6', classe: 'Stregone', totale: 3, usati: 0 }
    ]
  },

  attacks: [
    {
      id: id('atk'),
      nome: 'Katana Spietata +3',
      abilita: 'for',
      bonusMagico: 3,
      bonusDannoExtra: 2,
      dadoDanno: '1d8',
      tipoDanno: 'Tagliente',
      proprieta: ['Finesse', 'Versatile (1d10)', 'Magica', 'Spietata']
    },
    {
      id: id('atk'),
      nome: 'Tantō',
      abilita: 'for',
      bonusMagico: 0,
      bonusDannoExtra: 0,
      dadoDanno: '1d4',
      tipoDanno: 'Perforante',
      proprieta: ['Leggera', 'Finesse', 'Da lancio (6/18 m)']
    },
    {
      id: id('atk'),
      nome: 'Kunai',
      abilita: 'des',
      bonusMagico: 0,
      bonusDannoExtra: 0,
      dadoDanno: '1d4',
      tipoDanno: 'Perforante',
      proprieta: ['Leggero', 'Finesse', 'Da lancio (6/18 m)', 'Lanciabile']
    },
    {
      id: id('atk'),
      nome: 'Triboli',
      abilita: 'des',
      bonusMagico: 0,
      bonusDannoExtra: 0,
      dadoDanno: '1d4',
      tipoDanno: 'Perforante',
      proprieta: ['Area: quadrato o porzione di terreno da 3 m', 'Gittata: 6 m', 'Spargi sul terreno', 'Rende il passaggio difficile']
    },
    {
      id: id('atk'),
      nome: 'Sfere cilindriche',
      abilita: 'des',
      bonusMagico: 0,
      bonusDannoExtra: 0,
      dadoDanno: '1d6',
      tipoDanno: 'Effetto da definire',
      proprieta: ['Area: cilindro con raggio 1,5 m e altezza 3 m', 'Gittata: 18 m', 'Effetto da definire']
    }
  ],

  featureGroups: {
    talenti: [
      {
        id: id('feat'),
        nome: 'Nuova Manovra 1',
        descrizione: 'Placeholder — modifica questa manovra.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Nuova Manovra 2',
        descrizione: 'Placeholder — modifica questa manovra.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Nuova Manovra 3',
        descrizione: 'Placeholder — modifica questa manovra.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Iniziato alla Magia (Stregone)',
        descrizione:
          'Concede +1 a Carisma (già incluso nel punteggio), il trucchetto Amicizia e gli incantesimi aggiuntivi Invisibilità e Infliggi Ferite (lanciabili una volta ciascuno per riposo lungo, oltre agli slot incantesimo normali).',
        usiMax: 0,
        usiSpesi: 0
      }
    ],
    guerriero: [
      {
        id: id('feat'),
        nome: 'Attacco Extra (2 attacchi)',
        descrizione: 'Puoi attaccare due volte, invece di una, ogni volta che compi l\u2019azione Attacco nel tuo turno.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Stile di Combattimento: Duellante',
        descrizione: 'Quando impugni un\u2019arma da mischia in una sola mano e nessun\u2019altra arma, ottieni +2 ai tiri per i danni con quell\u2019arma.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Recuperare Energie',
        descrizione: 'Azione bonus: recuperi 1d10 + livello da guerriero (9) Punti Ferita. Si ricarica con un riposo breve o lungo.',
        usiMax: 1,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Azione Impetuosa',
        descrizione: 'Nel tuo turno puoi compiere un\u2019azione aggiuntiva, oltre alla tua azione normale e a un\u2019eventuale azione bonus. Si ricarica con un riposo breve o lungo.',
        usiMax: 1,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Indomito',
        descrizione: 'Puoi ripetere un tiro salvezza fallito, ma devi accettare il nuovo risultato. Si ricarica con un riposo lungo.',
        usiMax: 1,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Dadi Superiorità (d8) — Maestro di Battaglia',
        descrizione: 'Manovre conosciute: Attacco Preciso, Attacco Sbilanciante, Attacco Disarmante, Attacco Minaccioso. Si ricaricano con un riposo breve o lungo.',
        usiMax: 5,
        usiSpesi: 0
      }
    ],
    stregone: [
      {
        id: id('feat'),
        nome: 'Punti Stregoneria',
        descrizione: 'Risorsa spendibile per applicare la Metamagia o convertibile in slot incantesimo aggiuntivi. Si ricaricano con un riposo lungo.',
        usiMax: 3,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Oscurità del Sangue d\u2019Ombra',
        descrizione: 'Puoi lanciare Oscurità spendendo Punti Stregoneria senza consumare uno slot incantesimo, e hai resistenza ai danni necrotici all\u2019interno della sua area.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Affinità con l\u2019Ombra',
        descrizione: 'Hai vantaggio ai tiri di Furtività quando ti trovi in una zona di penombra o di oscurità totale.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Magia Innata dell\u2019Ombra',
        descrizione: 'Incantesimi e capacità aggiuntive legate al Piano d\u2019Ombra, ottenute grazie alla sottoclasse Stregoneria Ombra.',
        usiMax: 0,
        usiSpesi: 0
      }
    ],
    razziali: [
      {
        id: id('feat'),
        nome: 'Teletrasporto Shadar-Kai',
        descrizione: 'Come azione bonus ti teletrasporti fino a 9 m in uno spazio libero che riesci a vedere. Fino all\u2019inizio del tuo turno successivo ottieni resistenza a tutti i danni. Si ricarica con un riposo lungo (o breve a partire dal 3° livello Shadar-Kai).',
        usiMax: 3,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Resistenza Necrotica',
        descrizione: 'Hai resistenza ai danni necrotici.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Longevo',
        descrizione: 'Invecchi molto più lentamente rispetto alle altre razze umanoidi.',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Scurovisione (36 m)',
        descrizione: 'Vedi al buio entro 36 metri come se fosse penombra, e in penombra come se fosse piena luce (solo in scala di grigi).',
        usiMax: 0,
        usiSpesi: 0
      },
      {
        id: id('feat'),
        nome: 'Lingue',
        descrizione: 'Comune, Elfico, Infernale',
        usiMax: 0,
        usiSpesi: 0
      }
    ]
  },

  spells: {
    paroleStorageReady: true,
    incantesimi: [
      {
        id: id('spell'),
        nome: 'Stretta Folgorante',
        livello: 0,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: 'Contatto',
        componenti: 'V, S',
        paroleMagiche: 'Fulgaris, zenth, katar!',
        effetti:
          'Attacco in mischia con incantesimo (vantaggio se il bersaglio indossa armatura di metallo). Se colpisci: 3d8 danni da fulmine (scala con il livello del personaggio) e il bersaglio non può compiere reazioni fino all\u2019inizio del suo turno successivo.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Passo di Gelo',
        livello: 0,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: '18 m',
        componenti: 'V, S',
        paroleMagiche: 'Cryon, vael, mor!',
        effetti:
          'Attacco a distanza con incantesimo. Se colpisci: 3d8 danni da freddo e la velocità del bersaglio è ridotta di 3 m fino all\u2019inizio del tuo turno successivo.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Amicizia',
        livello: 0,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: 'Te stesso',
        componenti: 'S, M (un pizzico di trucco applicato sul viso)',
        paroleMagiche: 'Amarae, solis, ven!',
        effetti:
          'Per la durata, hai vantaggio alle prove di Carisma verso una creatura non ostile che scegli. Quando l\u2019incantesimo termina, il bersaglio capisce di essere stato influenzato magicamente e può diventare ostile. Durata: Concentrazione, fino a 1 minuto.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Scudo',
        livello: 1,
        tempoLancio: '1 reazione',
        tipoAzione: 'Reazione',
        gittata: 'Te stesso',
        componenti: 'V, S',
        paroleMagiche: 'Aegora, thal, vey!',
        effetti:
          'Scatenata quando vieni colpito da un tiro per colpire o sei bersaglio dell\u2019incantesimo Dardo Incantato. Fino all\u2019inizio del tuo turno successivo ottieni +5 alla CA (incluso contro l\u2019attacco scatenante) e immunità ai danni da Dardo Incantato. Durata: 1 turno.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Ritirata Rapida',
        livello: 1,
        tempoLancio: '1 azione bonus',
        tipoAzione: 'Azione Bonus',
        gittata: 'Te stesso',
        componenti: 'V, S',
        paroleMagiche: 'Velox, aria, neth!',
        effetti: 'Per la durata puoi usare Scatto come azione bonus in ogni tuo turno. Durata: Concentrazione, fino a 10 minuti.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Onda Tonante',
        livello: 1,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: 'Te stesso (cubo di 4,5 m)',
        componenti: 'V, S, M (un pizzico di lana o pelo di castoro)',
        paroleMagiche: 'Torvann, krath, dor!',
        effetti:
          'Ogni creatura nell\u2019area effettua un TS su Costituzione: se fallisce subisce 2d8 danni tonanti ed è spinta di 3 m; se ha successo subisce metà danni senza essere spinta. Oggetti non fissati e non indossati nell\u2019area vengono spinti di 3 m.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Infliggi Ferite',
        livello: 1,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: 'Contatto',
        componenti: 'V, S',
        paroleMagiche: 'Sanguis, vora, kal!',
        effetti: 'Attacco in mischia con incantesimo. Se colpisci: 3d10 danni necrotici.',
        daTalento: true
      },
      {
        id: id('spell'),
        nome: 'Immagine Speculare',
        livello: 2,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: 'Te stesso',
        componenti: 'V, S',
        paroleMagiche: 'Specula, mirr, ven!',
        effetti:
          'Crei tre duplicati illusori di te stesso. Finché durano, ogni volta che vieni bersagliato da un attacco tira 1d20: con un risultato sufficiente a colpire, l\u2019attacco colpisce un duplicato invece di te. Ogni colpo subito distrugge un duplicato. Durata: 1 minuto.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Passo Velato',
        livello: 2,
        tempoLancio: '1 azione bonus',
        tipoAzione: 'Azione Bonus',
        gittata: 'Te stesso',
        componenti: 'V',
        paroleMagiche: 'Nebul, vael, thren!',
        effetti: 'Ti circondi brevemente di nebbia argentea e ti teletrasporti fino a 9 m in uno spazio libero che riesci a vedere.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Oscurità',
        livello: 2,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: '18 m',
        componenti: 'V, M (pece e carbone)',
        paroleMagiche: 'Nox, umbra, vor!',
        effetti:
          'Oscurità magica riempie una sfera di raggio 4,5 m centrata su un punto entro gittata, oscurando la visione normale e la scurovisione. Durata: Concentrazione, fino a 10 minuti.',
        daTalento: false
      },
      {
        id: id('spell'),
        nome: 'Invisibilità',
        livello: 2,
        tempoLancio: '1 azione',
        tipoAzione: 'Azione',
        gittata: 'Contatto',
        componenti: 'V, S, M (un ciglio d\u2019occhio avvolto nella gomma arabica)',
        paroleMagiche: 'Velaris, shyn, mora!',
        effetti:
          'La creatura toccata diventa invisibile finché l\u2019incantesimo non termina. L\u2019effetto termina anticipatamente se il bersaglio attacca o lancia un incantesimo. Durata: Concentrazione, fino a 1 ora.',
        daTalento: true
      }
    ],
    slots: [
      { livello: 1, usiMax: 4, usiSpesi: 0 },
      { livello: 2, usiMax: 3, usiSpesi: 0 },
      { livello: 3, usiMax: 2, usiSpesi: 0 }
    ]
  },

  currencyStorageReady: true,
  currency: {
    mp: 0,
    mo: 0,
    ma: 0
  },

  inventory: [
    { id: id('item'), nome: 'Armatura completa +1', descrizione: 'Piastre annerite dal rituale del clan; concede CA 18 base.', peso: 29.5, quantita: 1 },
    { id: id('item'), nome: 'Katana Spietata +3', descrizione: 'Temprata con frammenti di anima; arma principale.', peso: 1.4, quantita: 1 },
    { id: id('item'), nome: 'Tantō', descrizione: '', peso: 0.5, quantita: 1 },
    { id: id('item'), nome: 'Kunai', descrizione: 'Lame da lancio.', peso: 0.1, quantita: 10 },
    { id: id('item'), nome: 'Triboli (sacca)', descrizione: '', peso: 0.9, quantita: 1 },
    { id: id('item'), nome: 'Sfere d\u2019acciaio (sacca)', descrizione: '', peso: 0.9, quantita: 1 },
    { id: id('item'), nome: 'Pozione di guarigione', descrizione: '', peso: 0.23, quantita: 4 },
    { id: id('item'), nome: 'Giaciglio', descrizione: '', peso: 3.2, quantita: 1 },
    { id: id('item'), nome: 'Corde (15 m)', descrizione: '', peso: 4.5, quantita: 1 },
    { id: id('item'), nome: 'Olio (fiaschetta)', descrizione: '', peso: 0.45, quantita: 1 },
    { id: id('item'), nome: 'Incenso', descrizione: '', peso: 0.1, quantita: 1 },
    { id: id('item'), nome: 'Candele', descrizione: '', peso: 0.1, quantita: 5 },
    { id: id('item'), nome: 'Mantello Distorcente', descrizione: 'Ultimo cimelio del Clan della Luna Nera.', peso: 0.5, quantita: 1 },
    { id: id('item'), nome: 'Corno antenati', descrizione: 'Evoca antenati guerrieri; apre la scheda dedicata.', peso: 0.3, quantita: 1 }
  ],

  equipment: [],
  equipmentStorageReady: true,

  background: {
    nome: 'Clan della Luna Nera',
    testo:
      'Kurotsume è l\u2019ultimo sopravvissuto del Clan della Luna Nera, un ordine di guerrieri Shadar-Kai devoti alla Regina Corvo. Cresciuto nelle ombre del Piano della Morte, ha imparato a combattere senza esitazione, a muoversi silenzioso come un presagio e a colpire con la precisione di una lama rituale.\n\nIl clan fu sterminato da un tradimento interno, e Kurotsume porta ancora il peso di quella notte: il sangue, il silenzio, il gelo dell\u2019ombra che si chiudeva su tutto ciò che amava. Da allora vaga tra i piani, cercando vendetta, redenzione o forse un nuovo scopo.\n\nIl suo mantello distorcente è l\u2019ultimo cimelio del clan, e la sua katana spietata è stata temprata con frammenti di anima.',
    personalita: 'Silenzioso, disciplinato, osservatore.',
    ideali: 'Onore, vendetta, perfezione.',
    legami: 'Il Clan della Luna Nera.',
    difetti: 'Ossessione per la forza, difficoltà a fidarsi.'
  },

  note: [
    'Usa sempre la katana come arma principale.',
    'Il Teletrasporto Shadar-Kai è una risorsa difensiva potentissima: usalo prima di incassare colpi pesanti.',
    'Oscurità + Immagine Speculare = combo difensiva.',
    'Attacco Sbilanciante + Critico = devastante.'
  ]
}

export default initialCharacter
