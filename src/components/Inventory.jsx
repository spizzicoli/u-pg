import React, { useState } from 'react'
import { Box, IconButton, Button, LinearProgress, Typography, TextField } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import AddIcon from '@mui/icons-material/Add'
import { useCharacter, useCharacterDispatch, useField } from '../context/CharacterContext'
import useDerived from '../hooks/useDerived'
import { newId } from '../utils/dnd'
import EditableField from './EditableField'
import SectionCard from './SectionCard'
import AncestorSummonsDialog from './AncestorSummonsDialog'

export default function Inventory({ embedded = false }) {
  const c = useCharacter()
  const dispatch = useCharacterDispatch()
  const { carryCurrent, carryMax, liftMax, coinCount, coinWeight } = useDerived()
  const [nuovo, setNuovo] = useState({ nome: '', peso: '', quantita: 1 })
  const [ancestorOpen, setAncestorOpen] = useState(false)
  const [currency, setCurrency] = useField(['currency'])
  const [draggedId, setDraggedId] = useState(null)
  const [dragOverId, setDragOverId] = useState(null)
  const inventoryOrderKey = 'kurotsume-inventory-order'

  const [localInventory, setLocalInventory] = useState(() => {
    let savedOrder = []
    try {
      savedOrder = JSON.parse(localStorage.getItem(inventoryOrderKey) || '[]')
    } catch {
      savedOrder = []
    }
    const byName = new Map((c.inventory || []).map((item) => [item.nome.trim(), item]))
    const ordered = savedOrder
      .map((name) => byName.get(name))
      .filter(Boolean)
    const orderedNames = new Set(ordered.map((item) => item.nome.trim()))
    return [...ordered, ...(c.inventory || []).filter((item) => !orderedNames.has(item.nome.trim()))]
  })

  const moveInventoryItem = (fromId, toId) => {
    if (!fromId || fromId === toId) return
    setLocalInventory((previous) => {
      const fromIndex = previous.findIndex((item) => item.id === fromId)
      const toIndex = previous.findIndex((item) => item.id === toId)
      if (fromIndex < 0 || toIndex < 0) return previous
      const next = previous.slice()
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      localStorage.setItem(inventoryOrderKey, JSON.stringify(next.map((item) => item.nome.trim())))
      return next
    })
  }

  const updateCurrency = (key, value) => {
    setCurrency({ ...currency, [key]: Math.max(0, Number(value) || 0) })
  }

  const percent = carryMax > 0 ? Math.min(100, (carryCurrent / carryMax) * 100) : 0
  const overweight = carryCurrent > carryMax

  const updateItem = (id, field, value) => {
    const next = c.inventory.map((it) => (it.id === id ? { ...it, [field]: value } : it))
    dispatch({ type: 'SET_PATH', path: ['inventory'], value: next })
    setLocalInventory((previous) => previous.map((item) => item.id === id ? { ...item, [field]: value } : item))
  }

  const removeItem = (id) => {
    dispatch({ type: 'REMOVE_INVENTORY_ITEM', id })
    setLocalInventory((previous) => {
      const next = previous.filter((item) => item.id !== id)
      localStorage.setItem(inventoryOrderKey, JSON.stringify(next.map((item) => item.nome.trim())))
      return next
    })
  }

  const addItem = () => {
    if (!nuovo.nome.trim()) return
    const item = {
      id: newId('item'),
      nome: nuovo.nome.trim(),
      descrizione: '',
      peso: Number(nuovo.peso) || 0,
      quantita: Number(nuovo.quantita) || 1
    }
    dispatch({ type: 'ADD_INVENTORY_ITEM', item })
    setLocalInventory((previous) => {
      const next = [...previous, item]
      localStorage.setItem(inventoryOrderKey, JSON.stringify(next.map((entry) => entry.nome.trim())))
      return next
    })
    setNuovo({ nome: '', peso: '', quantita: 1 })
  }

  return (
    <SectionCard title="Inventario" className="inventory-panel" defaultExpanded={false} embedded={embedded}>
      <Box className="inventory-panel__capacity">
        <Box className="inventory-panel__capacity-text">
          <span className={overweight ? 'is-over' : ''}>
            {carryCurrent.toFixed(2)} kg
          </span>{' '}
          / {carryMax} kg trasportabili · {liftMax} kg sollevabili
        </Box>
        <LinearProgress
          variant="determinate"
          value={percent}
          className={`inventory-panel__bar ${overweight ? 'is-over' : ''}`}
        />
        {overweight && (
          <Typography className="inventory-panel__warning">
            Sei ingombrato: superi il peso trasportabile massimo.
          </Typography>
        )}
      </Box>

      <Box className="inventory-list">
        <Box className="inventory-list__row inventory-list__row--head">
          <span>Oggetto</span>
          <span>Peso (kg)</span>
          <span>Qtà</span>
          <span>Tot.</span>
          <span />
        </Box>
        <Box className="inventory-list__items">
          {localInventory.map((item) => (
            <Box
              key={item.id}
              className={`inventory-item${dragOverId === item.id ? ' inventory-item--drag-over' : ''}`}
              draggable
              onDragStart={(event) => {
                setDraggedId(item.id)
                event.dataTransfer.effectAllowed = 'move'
                event.dataTransfer.setData('text/plain', item.id)
              }}
              onDragEnd={() => {
                setDraggedId(null)
                setDragOverId(null)
              }}
              onDragOver={(event) => {
                event.preventDefault()
                event.dataTransfer.dropEffect = 'move'
                setDragOverId(item.id)
              }}
              onDrop={(event) => {
                event.preventDefault()
                const fromId = draggedId || event.dataTransfer.getData('text/plain')
                moveInventoryItem(fromId, item.id)
                setDraggedId(null)
                setDragOverId(null)
              }}
            >
              <DragIndicatorIcon
                className="inventory-item__drag"
                aria-label="Trascina per cambiare ordine"
                draggable
                onDragStart={(event) => {
                  setDraggedId(item.id)
                  event.dataTransfer.effectAllowed = 'move'
                  event.dataTransfer.setData('text/plain', item.id)
                }}
                onDragEnd={() => {
                  setDraggedId(null)
                  setDragOverId(null)
                }}
              />
              <Box className="inventory-list__row">
                {item.nome.trim().toLowerCase() === 'corno antenati' ? (
                  <Button
                    className="inventory-list__ancestor-button"
                    onClick={() => setAncestorOpen(true)}
                    aria-label="Apri antenati evocati"
                  >
                    {item.nome}
                  </Button>
                ) : (
                  <EditableField
                    value={item.nome}
                    onChange={(v) => updateItem(item.id, 'nome', v)}
                    fullWidth
                  />
                )}
                <EditableField
                  value={item.peso}
                  onChange={(v) => updateItem(item.id, 'peso', Number(v) || 0)}
                  type="number"
                />
                <EditableField
                  value={item.quantita}
                  onChange={(v) => updateItem(item.id, 'quantita', Number(v) || 0)}
                  type="number"
                />
                <span className="inventory-list__total">
                  {((Number(item.peso) || 0) * (Number(item.quantita) || 0)).toFixed(2)}
                </span>
                <IconButton size="small" onClick={() => removeItem(item.id)} aria-label="Rimuovi oggetto">
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Box>
              <Box className="inventory-item__desc">
                <EditableField
                  value={item.descrizione || ''}
                  onChange={(v) => updateItem(item.id, 'descrizione', v)}
                  multiline
                  fullWidth
                  placeholder="Aggiungi una descrizione…"
                />
              </Box>
            </Box>
          ))}
        </Box>

        <Box className="inventory-list__row inventory-list__row--new">
          <TextField
            placeholder="Nuovo oggetto…"
            value={nuovo.nome}
            onChange={(e) => setNuovo({ ...nuovo, nome: e.target.value })}
          />
          <TextField
            placeholder="kg"
            type="number"
            value={nuovo.peso}
            onChange={(e) => setNuovo({ ...nuovo, peso: e.target.value })}
          />
          <TextField
            placeholder="Qtà"
            type="number"
            value={nuovo.quantita}
            onChange={(e) => setNuovo({ ...nuovo, quantita: e.target.value })}
          />
          <span />
          <IconButton size="small" onClick={addItem} aria-label="Aggiungi oggetto" color="secondary">
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box className="currency-row">
        <Typography className="currency-row__title">Monete</Typography>
        <Box className="currency-row__item">
          <span className="currency-row__label">MP</span>
          <EditableField
            value={currency?.mp || 0}
            onChange={(value) => updateCurrency('mp', value)}
            type="number"
            variant="stat"
          />
        </Box>
        <Box className="currency-row__item">
          <span className="currency-row__label">MO</span>
          <EditableField
            value={currency?.mo || 0}
            onChange={(value) => updateCurrency('mo', value)}
            type="number"
            variant="stat"
          />
        </Box>
        <Box className="currency-row__item">
          <span className="currency-row__label">MA</span>
          <EditableField
            value={currency?.ma || 0}
            onChange={(value) => updateCurrency('ma', value)}
            type="number"
            variant="stat"
          />
        </Box>
        <Typography className="currency-row__weight">
          {coinCount} monete · {coinWeight.toFixed(2)} kg
        </Typography>
      </Box>

      <Button size="small" onClick={addItem} startIcon={<AddIcon />} className="inventory-panel__add-btn">
        Aggiungi oggetto
      </Button>

      <AncestorSummonsDialog open={ancestorOpen} onClose={() => setAncestorOpen(false)} />
    </SectionCard>
  )
}
