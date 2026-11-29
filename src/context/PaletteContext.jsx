import React, { createContext, useContext, useEffect, useState } from 'react'
import { defaultPalette, paletteById } from '../data/palettes'

const PaletteContext = createContext(null)

function readStoredPalette() {
  try {
    const stored = window.localStorage.getItem('kurotsume-palette')
    return stored && paletteById[stored] ? stored : defaultPalette
  } catch {
    return defaultPalette
  }
}

export function PaletteProvider({ children }) {
  const [paletteId, setPaletteId] = useState(readStoredPalette)

  useEffect(() => {
    document.documentElement.dataset.palette = paletteId
    try {
      window.localStorage.setItem('kurotsume-palette', paletteId)
    } catch {
      // Palette selection remains active for the current session.
    }
  }, [paletteId])

  return (
    <PaletteContext.Provider value={{ paletteId, setPaletteId }}>
      {children}
    </PaletteContext.Provider>
  )
}

export function usePalette() {
  const context = useContext(PaletteContext)
  if (!context) throw new Error('usePalette deve essere usato dentro PaletteProvider')
  return context
}
