import React from 'react'
import { Box, Typography, Divider, IconButton, Button } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import AddIcon from '@mui/icons-material/Add'
import { useField } from '../context/CharacterContext'
import useDerived from '../hooks/useDerived'
import { newId } from '../utils/dnd'
import EditableField from './EditableField'
import UsageTracker from './UsageTracker'
import SectionCard from './SectionCard'
import { isPassiveFeature } from '../utils/features'

function FeatureItem({ item, onUpdate, onRemove, embeddedManeuvers = [] }) {
  const hasTracker = Number(item.usiMax) > 0
  const isSuperiorityFeature = item.nome.toLowerCase().includes('dadi superiorità')
  const description = isSuperiorityFeature
    ? item.descrizione
      .replace(/manovre conosciute:[\s\S]*?si ricaricano/i, 'Si ricaricano')
      .replace(/^\s*si ricaricano/i, 'Si ricaricano')
    : item.descrizione

  return (
    <Box className="feature-row">
      <Box className="feature-row__head">
        <Typography className="feature-row__name" component="div">
          <EditableField
            value={item.nome}
            onChange={(v) => onUpdate({ ...item, nome: v })}
            fullWidth
          />
        </Typography>
        <IconButton size="small" onClick={onRemove} aria-label="Rimuovi capacità" className="feature-row__remove">
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box className="feature-row__desc" component="div">
        <EditableField
          value={description}
          onChange={(v) => onUpdate({ ...item, descrizione: v })}
          multiline
          fullWidth
          placeholder="Aggiungi una descrizione…"
        />
      </Box>

      {embeddedManeuvers.length > 0 && (
        <Box className="feature-row__maneuvers">
          {embeddedManeuvers.map((maneuver) => (
            <Box className="feature-row__maneuver" key={maneuver.item.id}>
              <Box className="feature-row__maneuver-name">
                <EditableField
                  value={maneuver.item.nome}
                  onChange={(nome) => maneuver.onUpdate({ ...maneuver.item, nome })}
                  fullWidth
                />
                <IconButton
                  size="small"
                  onClick={maneuver.onRemove}
                  aria-label={`Rimuovi ${maneuver.item.nome}`}
                  className="feature-row__remove"
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Box>
              <Box className="feature-row__desc" component="div">
                <EditableField
                  value={maneuver.item.descrizione}
                  onChange={(descrizione) => maneuver.onUpdate({ ...maneuver.item, descrizione })}
                  multiline
                  fullWidth
                />
              </Box>
            </Box>
          ))}
        </Box>
      )}

      <Box className="feature-row__usage">
        <span className="feature-row__usage-label">
          Utilizzi:{' '}
          <EditableField
            value={item.usiMax || 0}
            onChange={(v) => {
              const usiMax = Math.max(0, Number(v) || 0)
              onUpdate({ ...item, usiMax, usiSpesi: Math.min(item.usiSpesi || 0, usiMax) })
            }}
            type="number"
            minWidth={40}
          />
        </span>
        {hasTracker && (
          <UsageTracker
            usiMax={item.usiMax}
            usiSpesi={item.usiSpesi || 0}
            onChange={(usiSpesi) => onUpdate({ ...item, usiSpesi })}
          />
        )}
      </Box>
    </Box>
  )
}

function FeatureGroup({ title, items, setItems, embeddedManeuversFor = () => [] }) {

  const updateItem = (index, next) => {
    const copy = items.slice()
    copy[index] = next
    setItems(copy)
  }
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index))
  const addItem = () =>
    setItems([
      ...items,
      { id: newId('feat'), nome: 'Nuova capacità', descrizione: '', usiMax: 0, usiSpesi: 0 }
    ])

  return (
    <Box className="features-col">
      <Typography className="features-col__title">{title}</Typography>
      {items
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => !isPassiveFeature(item) && !isManeuver(item))
        .map(({ item, index }) => (
        <FeatureItem
          key={item.id}
          item={item}
          onUpdate={(next) => updateItem(index, next)}
          onRemove={() => removeItem(index)}
          embeddedManeuvers={embeddedManeuversFor(item)}
        />
        ))}
      <Button
        size="small"
        onClick={addItem}
        startIcon={<AddIcon />}
        className="features-col__add-btn"
      >
        Aggiungi
      </Button>
    </Box>
  )
}

const maneuverNames = new Set([
  'attacco preciso',
  'attacco sbilanciante',
  'attacco disarmante',
  'attacco minaccioso'
])

function isManeuver(item) {
  return maneuverNames.has(String(item.nome || '').trim().toLocaleLowerCase('it'))
}

export default function FeaturesPanel() {
  const { cdManovre } = useDerived()
  const [featureGroups, setFeatureGroups] = useField(['featureGroups'])

  const updateGroup = (group, items) => setFeatureGroups({ ...featureGroups, [group]: items })
  const maneuverEntries = (featureGroups.talenti || [])
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => isManeuver(item))
  const maneuversFor = (item) => item.nome.toLowerCase().includes('dadi superiorità')
    ? maneuverEntries.map(({ item: maneuver, index }) => ({
      item: maneuver,
      onUpdate: (next) => updateGroup(
        'talenti',
        featureGroups.talenti.map((entry, entryIndex) => entryIndex === index ? next : entry)
      ),
      onRemove: () => updateGroup(
        'talenti',
        featureGroups.talenti.filter((_, entryIndex) => entryIndex !== index)
      )
    }))
    : []

  return (
    <SectionCard title="Talenti e Capacità" className="features-panel" defaultExpanded={false}>
      <Box className="features-panel__columns">
        <Box className="features-panel__half">
          <FeatureGroup
            title="Talenti"
            items={featureGroups.talenti || []}
            setItems={(items) => updateGroup('talenti', items)}
          />
          <Divider className="features-divider" />
          <FeatureGroup
            title={`Guerriero 10 · Maestro di Battaglia — CD Manovre ${cdManovre}`}
            items={featureGroups.guerriero || []}
            setItems={(items) => updateGroup('guerriero', items)}
            embeddedManeuversFor={maneuversFor}
          />
        </Box>

        <Box className="features-panel__half">
          <FeatureGroup
            title="Stregone 3 · Ombra"
            items={featureGroups.stregone || []}
            setItems={(items) => updateGroup('stregone', items)}
          />
          <Divider className="features-divider" />
          <FeatureGroup
            title="Razziali · Shadar-Kai"
            items={featureGroups.razziali || []}
            setItems={(items) => updateGroup('razziali', items)}
          />
        </Box>
      </Box>
    </SectionCard>
  )
}
