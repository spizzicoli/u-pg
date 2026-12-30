import React from 'react'
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useField } from '../context/CharacterContext'

const fallback = {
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
}

export default function AncestorSummonsDialog({ open, onClose }) {
  const [stored, setStored] = useField(['ancestorSummons'])
  const localKey = 'kurotsume-ancestor-summons'

  React.useEffect(() => {
    let localData = null
    try {
      localData = JSON.parse(localStorage.getItem(localKey) || 'null')
    } catch {
      localData = null
    }
    if (localData) {
      setStored(localData)
    } else if (stored) {
      localStorage.setItem(localKey, JSON.stringify(stored))
    }
  }, [])

  const data = stored ? { ...fallback, ...stored, abilities: { ...fallback.abilities, ...(stored.abilities || {}) } } : fallback

  const persist = (next) => {
    setStored(next)
    localStorage.setItem(localKey, JSON.stringify(next))
  }

  const update = (field, value) => persist({ ...data, [field]: value })
  const updateAbility = (field, value) => persist({
    ...data,
    abilities: { ...data.abilities, [field]: Number(value) || 0 }
  })

  const fieldProps = (field, label, options = {}) => (
    <TextField
      label={label}
      value={data[field]}
      onChange={(event) => update(field, options.number ? Number(event.target.value) || 0 : event.target.value)}
      size="small"
      fullWidth
      type={options.number ? 'number' : 'text'}
      multiline={options.multiline}
      minRows={options.multiline ? 2 : undefined}
    />
  )

  const abilityMod = (value) => {
    const mod = Math.floor((Number(value) - 10) / 2)
    return `${mod >= 0 ? '+' : ''}${mod}`
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth className="ancestor-dialog">
      <DialogTitle className="ancestor-dialog__title">
        <Box className="ancestor-dialog__heading">
          <Typography component="span">Antenati evocati</Typography>
          <TextField
            aria-label="Numero di antenati evocati"
            label="Numero"
            type="number"
            value={data.count}
            onChange={(event) => update('count', Math.max(0, Number(event.target.value) || 0))}
            size="small"
            className="ancestor-dialog__count"
          />
        </Box>
        <IconButton onClick={onClose} aria-label="Chiudi antenati evocati">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box className="ancestor-dialog__layout">
          <Box className="ancestor-dialog__portrait">
            <img src="/antenati-guerrieri.jpeg" alt="Antenati guerrieri evocati" />
          </Box>

          <Box className="ancestor-dialog__stats">
            <Box className="ancestor-dialog__grid ancestor-dialog__grid--identity">
              {fieldProps('name', 'Nome')}
              {fieldProps('size', 'Taglia')}
              {fieldProps('type', 'Tipo')}
              {fieldProps('alignment', 'Allineamento')}
              {fieldProps('armorClass', 'Classe Armatura', { number: true })}
              {fieldProps('armorNote', 'Equipaggiamento CA')}
              {fieldProps('initiative', 'Iniziativa')}
              {fieldProps('hitDice', 'Punti Ferita')}
              {fieldProps('speed', 'Velocità')}
              {fieldProps('challengeRating', 'Grado di Sfida')}
              {fieldProps('proficiencyBonus', 'Bonus competenza', { number: true })}
            </Box>

            <Box className="ancestor-dialog__hp">
              <TextField label="PF attuali" type="number" size="small" value={data.hpCurrent} onChange={(event) => update('hpCurrent', Number(event.target.value) || 0)} />
              <TextField label="PF massimi" type="number" size="small" value={data.hpMax} onChange={(event) => update('hpMax', Number(event.target.value) || 0)} />
              <TextField label="PF temporanei" type="number" size="small" value={data.hpTemp} onChange={(event) => update('hpTemp', Number(event.target.value) || 0)} />
            </Box>

            <Typography className="ancestor-dialog__section">Caratteristiche</Typography>
            <Box className="ancestor-dialog__grid ancestor-dialog__grid--abilities">
              {[
                ['for', 'FOR'], ['des', 'DES'], ['cos', 'COS'],
                ['int', 'INT'], ['sag', 'SAG'], ['car', 'CAR']
              ].map(([key, label]) => (
                <TextField
                  key={key}
                  label={`${label} (${abilityMod(data.abilities[key])})`}
                  type="number"
                  size="small"
                  value={data.abilities[key]}
                  onChange={(event) => updateAbility(key, event.target.value)}
                />
              ))}
            </Box>

            <Typography className="ancestor-dialog__section">Difese, sensi e attrezzatura</Typography>
            <Box className="ancestor-dialog__grid ancestor-dialog__grid--details">
              {fieldProps('savesSkills', 'Competenze', { multiline: true })}
              {fieldProps('senses', 'Sensi', { multiline: true })}
              {fieldProps('languages', 'Linguaggi', { multiline: true })}
              {fieldProps('vulnerability', 'Vulnerabilità', { multiline: true })}
              {fieldProps('resistances', 'Resistenze', { multiline: true })}
            </Box>

            <Typography className="ancestor-dialog__section">Azioni</Typography>
            <Box className="ancestor-dialog__grid ancestor-dialog__grid--details">
              {fieldProps('multiattack', 'Multiattacco', { multiline: true })}
              {fieldProps('weaponName', 'Nome arma')}
              {fieldProps('weaponAttack', 'Attacco')}
              {fieldProps('weaponReach', 'Portata')}
              {fieldProps('weaponTarget', 'Bersaglio')}
              {fieldProps('weaponDamage', 'Danni')}
            </Box>

            <Typography className="ancestor-dialog__section">Reazioni</Typography>
            <Box className="ancestor-dialog__grid ancestor-dialog__grid--details">
              {fieldProps('reactionName', 'Nome reazione')}
              {fieldProps('reaction', 'Descrizione', { multiline: true })}
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  )
}
