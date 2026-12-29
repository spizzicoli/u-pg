import React, { useEffect, useState } from 'react'
import { Box, IconButton, Tooltip, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement'
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import { useCharacter } from '../context/CharacterContext'
import { usePalette } from '../context/PaletteContext'

const actions = [
  { id: 'meditate', label: 'In meditazione', phrase: 'Il respiro si accorda con l’ombra.', Icon: SelfImprovementIcon, image: '/kuro-meditazione.jpeg' },
  { id: 'polish', label: 'Pulisce la katana', phrase: 'La lama torna a brillare.', Icon: AutoFixHighIcon, image: '/kuro-pulizia.jpeg' },
  { id: 'bow', label: 'Saluta con un inchino', phrase: 'Onore prima della battaglia.', Icon: KeyboardArrowDownIcon, image: '/kurotsume.jpeg' },
  { id: 'shamisen', label: 'Suona lo shamisen', phrase: 'Una melodia attraversa il silenzio.', Icon: MusicNoteIcon, image: '/kuro-chitarra.jpeg' }
]

function equippedDescription(character) {
  const equipped = (character.equipment || []).filter((item) => item.equipaggiato)
  const inventory = character.inventory || []
  const armor = equipped.find((item) => item.slot === 'Armatura')?.nome ||
    inventory.find((item) => /armatura/i.test(item.nome))?.nome
  const mantle = equipped.find((item) => item.slot === 'Mantello')?.nome ||
    inventory.find((item) => /mantello/i.test(item.nome))?.nome
  const katana = inventory.find((item) => /katana/i.test(item.nome))?.nome ||
    (character.equipment || []).find((item) => /katana/i.test(item.nome))?.nome

  return [armor, mantle, katana].filter(Boolean).join(' · ')
}

export default function CharacterAvatarOverlay() {
  const character = useCharacter()
  const { avatarEnabled } = usePalette()
  const [action, setAction] = useState(null)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (!avatarEnabled) {
      setAction(null)
      return undefined
    }

    let showTimer
    let hideTimer

    const scheduleNext = (delay) => {
      showTimer = window.setTimeout(() => {
        const nextAction = actions[Math.floor(Math.random() * actions.length)]
        setAction(nextAction)
        hideTimer = window.setTimeout(() => {
          setAction(null)
          scheduleNext(18000 + Math.random() * 26000)
        }, 7600)
      }, delay)
    }

    scheduleNext(7000 + Math.random() * 7000)
    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
    }
  }, [avatarEnabled, cycle])

  if (!avatarEnabled || !action) return null

  const ActionIcon = action.Icon
  const gearDescription = equippedDescription(character)

  return (
    <Box
      className={`character-avatar character-avatar--${action.id}`}
      role="status"
      aria-live="polite"
    >
      <Tooltip title="Chiudi avatar" arrow>
        <IconButton
          className="character-avatar__close"
          size="small"
          aria-label="Chiudi avatar animato"
          onClick={() => {
            setAction(null)
            setCycle((value) => value + 1)
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Box className="character-avatar__portrait-wrap">
        <img
          className="character-avatar__portrait"
          src={action.image || character.info.immagine || '/kurotsume.jpeg'}
          alt={`Ritratto di Kurotsume: ${action.label.toLowerCase()}`}
        />
        <Box className="character-avatar__action-icon" aria-hidden="true">
          <ActionIcon fontSize="small" />
        </Box>
        {action.id === 'polish' && <Box className="character-avatar__katana" aria-hidden="true" />}
        {action.id === 'shamisen' && (
          <Box className="character-avatar__shamisen" aria-hidden="true">
            <span />
            <span />
            <span />
          </Box>
        )}
      </Box>

      <Box className="character-avatar__caption">
        <Typography className="character-avatar__action">{action.label}</Typography>
        <Typography className="character-avatar__phrase">{action.phrase}</Typography>
        {gearDescription && <Typography className="character-avatar__gear">{gearDescription}</Typography>}
      </Box>
    </Box>
  )
}
