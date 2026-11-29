import React, { useState } from 'react'
import {
  Box,
  Container,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Typography,
  Tooltip,
  IconButton
} from '@mui/material'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import CloudDoneIcon from '@mui/icons-material/CloudDone'
import CloudSyncIcon from '@mui/icons-material/CloudSync'
import CloudOffIcon from '@mui/icons-material/CloudOff'
import PsychologyIcon from '@mui/icons-material/Psychology'
import ShieldIcon from '@mui/icons-material/Shield'
import SportsMartialArtsIcon from '@mui/icons-material/SportsMartialArts'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import CheckroomIcon from '@mui/icons-material/Checkroom'
import HistoryEduIcon from '@mui/icons-material/HistoryEdu'
import { useCharacterSync } from './context/CharacterContext'

import Header from './components/Header'
import AbilityScores from './components/AbilityScores'
import SavingThrows from './components/SavingThrows'
import SkillsPanel from './components/SkillsPanel'
import CombatStats from './components/CombatStats'
import Attacks from './components/Attacks'
import FeaturesPanel from './components/FeaturesPanel'
import SpellsPanel from './components/SpellsPanel'
import Inventory from './components/Inventory'
import Equipment from './components/Equipment'
import Background from './components/Background'
import Notes from './components/Notes'
import SectionCard from './components/SectionCard'
import PaletteSelector from './components/PaletteSelector'
import CharacterAvatarOverlay from './components/CharacterAvatarOverlay'

function CenteredMessage({ children }) {
  return (
    <Box className="app-status-screen">
      <Box className="app-status-screen__inner">{children}</Box>
    </Box>
  )
}

function NoConfigScreen() {
  return (
    <CenteredMessage>
      <Typography variant="h5" className="app-status-screen__title">
        Configurazione Supabase mancante
      </Typography>
      <Typography className="app-status-screen__text">
        Per usare la scheda serve collegarla al tuo progetto Supabase. Crea un file{' '}
        <code>.env</code> nella cartella del progetto (puoi copiare{' '}
        <code>.env.example</code>) con:
      </Typography>
      <Box component="pre" className="app-status-screen__code">
{`VITE_SUPABASE_URL="https://spkrzhxewlchwwaaejrq.supabase.co"
VITE_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwa3J6aHhld2xjaHd3YWFlanJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkzMDU2MDQsImV4cCI6MjEwNDg4MTYwNH0.RW9cbgB8Vtz0KdUC3isXyRQjgjrsLmi0kCZi5mmOZAM"`}
      </Box>
      <Typography className="app-status-screen__text">
        Trovi questi valori in Supabase → Project Settings → API. Dopo averli inseriti,
        riavvia <code>npm run dev</code> (o rifai la build per l'app iOS).
      </Typography>
    </CenteredMessage>
  )
}

function LoadingScreen() {
  return (
    <CenteredMessage>
      <CircularProgress color="secondary" size={32} />
      <Typography className="app-status-screen__text" sx={{ mt: 2 }}>
        Carico la scheda da Supabase…
      </Typography>
    </CenteredMessage>
  )
}

function ErrorScreen({ error }) {
  return (
    <CenteredMessage>
      <Typography variant="h5" className="app-status-screen__title">
        Impossibile contattare Supabase
      </Typography>
      <Typography className="app-status-screen__text">
        Verifica la connessione internet, l'URL/chiave nel file <code>.env</code> e che
        la query di creazione delle tabelle sia stata eseguita nel progetto Supabase.
      </Typography>
      {error && <Box component="pre" className="app-status-screen__code">{error}</Box>}
      <Button
        variant="outlined"
        color="secondary"
        onClick={() => window.location.reload()}
        sx={{ mt: 2 }}
      >
        Riprova
      </Button>
    </CenteredMessage>
  )
}

function SyncIndicator() {
  const { isSaving, error } = useCharacterSync()

  let icon = <CloudDoneIcon fontSize="small" />
  let label = 'Sincronizzato con Supabase'
  if (error) {
    icon = <CloudOffIcon fontSize="small" />
    label = 'Errore di sincronizzazione'
  } else if (isSaving) {
    icon = <CloudSyncIcon fontSize="small" className="sync-indicator__spin" />
    label = 'Salvataggio…'
  }

  return (
    <Box className={`sync-indicator ${error ? 'is-error' : ''}`}>
      {icon}
      <span>{label}</span>
    </Box>
  )
}

const quickSections = [
  { id: 'combattimento', label: 'Combattimento', icon: <SportsMartialArtsIcon /> },
  { id: 'personaggio', label: 'Personaggio', icon: <PsychologyIcon /> },
  { id: 'attacchi', label: 'Attacchi', icon: <ShieldIcon /> },
  { id: 'capacita', label: 'Capacità', icon: <AutoAwesomeIcon /> },
  { id: 'incantesimi', label: 'Incantesimi', icon: <MenuBookIcon /> },
  { id: 'equipaggiamento', label: 'Equip. e zaino', icon: <CheckroomIcon /> },
  { id: 'background', label: 'Background e note', icon: <HistoryEduIcon /> }
]

function QuickSectionNav() {
  return (
    <Box component="nav" className="quick-section-nav" aria-label="Sezioni della scheda">
      {quickSections.map((section) => (
        <Tooltip key={section.id} title={section.label} arrow>
          <IconButton
            component="a"
            href={`#${section.id}`}
            className="quick-section-nav__button"
            aria-label={section.label}
            size="small"
          >
            {section.icon}
            <span>{section.label}</span>
          </IconButton>
        </Tooltip>
      ))}
    </Box>
  )
}

function CharacterSheet() {
  const { resetToDefaults } = useCharacterSync()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleReset = () => {
    resetToDefaults()
    setConfirmOpen(false)
  }

  return (
    <Box className="sheet-app">
      <QuickSectionNav />
      <CharacterAvatarOverlay />

      <Container maxWidth="xl" className="sheet-grid-container">
        <Box className="sheet-layout">
          <Box className="combat-row">
            <Header />
            <CombatStats id="combattimento" />
          </Box>

          <Box id="personaggio">
            <SectionCard title="Caratteristiche, abilità e tiri salvezza" className="character-group">
              <Box className="character-group__grid">
                <AbilityScores embedded />
                <SkillsPanel embedded />
                <SavingThrows embedded />
              </Box>
            </SectionCard>
          </Box>

          <Box id="attacchi"><Attacks /></Box>
          <Box id="capacita"><FeaturesPanel /></Box>
          <Box id="incantesimi"><SpellsPanel /></Box>

          <Box id="equipaggiamento">
            <SectionCard title="Equipaggiamento e inventario" className="gear-group" defaultExpanded={false}>
              <Box className="gear-group__grid">
                <Equipment embedded />
                <Inventory embedded />
              </Box>
            </SectionCard>
          </Box>

          <Box id="background">
            <SectionCard title="Background e note" className="story-group" defaultExpanded={false}>
              <Box className="story-group__grid">
                <Background embedded />
                <Notes embedded />
              </Box>
            </SectionCard>
          </Box>
        </Box>

        <Box className="sheet-footer">
          <Button
            size="small"
            variant="outlined"
            color="error"
            startIcon={<RestartAltIcon />}
            onClick={() => setConfirmOpen(true)}
          >
            Ripristina dati originali
          </Button>
          <SyncIndicator />
          <span className="sheet-footer__hint">
            Le modifiche vengono salvate automaticamente su Supabase.
          </span>
        </Box>
        <PaletteSelector />
      </Container>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Ripristinare la scheda?</DialogTitle>
        <DialogContent>
          Tutti i dati salvati su Supabase verranno sovrascritti con i dati originali di
          Kurotsume.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Annulla</Button>
          <Button color="error" onClick={handleReset}>Ripristina</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default function App() {
  const { status, error } = useCharacterSync()

  if (status === 'no-config') return <NoConfigScreen />
  if (status === 'loading') return <LoadingScreen />
  if (status === 'error') return <ErrorScreen error={error} />
  return <CharacterSheet />
}
