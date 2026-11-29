import React from 'react'
import { Box, IconButton, Tooltip, Typography } from '@mui/material'
import CheckIcon from '@mui/icons-material/Check'
import { palettes } from '../data/palettes'
import { usePalette } from '../context/PaletteContext'

export default function PaletteSelector() {
  const { paletteId, setPaletteId } = usePalette()
  const selectedPalette = palettes.find((palette) => palette.id === paletteId)

  return (
    <Box className="palette-selector" component="section" aria-label="Palette colori">
      <Box className="palette-selector__heading">
        <Typography className="palette-selector__label">Palette</Typography>
        <Typography className="palette-selector__current">{selectedPalette?.name}</Typography>
      </Box>
      <Box className="palette-selector__options">
        {palettes.map((palette) => {
          const selected = palette.id === paletteId
          return (
            <Tooltip key={palette.id} title={palette.name} arrow>
              <IconButton
                className={`palette-selector__swatch ${selected ? 'is-selected' : ''}`}
                style={{ '--swatch-color': palette.swatch }}
                aria-label={`Usa palette ${palette.name}`}
                aria-pressed={selected}
                onClick={() => setPaletteId(palette.id)}
                size="small"
              >
                {selected && <CheckIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
          )
        })}
      </Box>
    </Box>
  )
}
