import React, { createContext, useContext, useEffect, useState } from 'react'
import { defaultPalette, paletteById } from '../data/palettes'

const PaletteContext = createContext(null)

function readStoredPalette() {
  try {
    const stored = window.localStorage.getItem('kurotsume-palette')
    const legacyPaletteIds = ['maree', 'smeraldo', 'cremisi', 'basalto']
    if (legacyPaletteIds.includes(stored)) return defaultPalette
    return stored && paletteById[stored] ? stored : defaultPalette
  } catch {
    return defaultPalette
  }
}

function readStoredAvatarEnabled() {
  try {
    return window.localStorage.getItem('kurotsume-avatar-enabled') !== 'false'
  } catch {
    return true
  }
}

export function PaletteProvider({ children }) {
  const [paletteId, setPaletteId] = useState(readStoredPalette)
  const [avatarEnabled, setAvatarEnabled] = useState(readStoredAvatarEnabled)

  useEffect(() => {
    document.documentElement.dataset.palette = paletteId
    try {
      window.localStorage.setItem('kurotsume-palette', paletteId)
    } catch {
      // Palette selection remains active for the current session.
    }
  }, [paletteId])

  useEffect(() => {
    try {
      window.localStorage.setItem('kurotsume-avatar-enabled', String(avatarEnabled))
    } catch {
      // The preference remains active for the current session.
    }
  }, [avatarEnabled])

  return (
    <PaletteContext.Provider value={{ paletteId, setPaletteId, avatarEnabled, setAvatarEnabled }}>
      {children}
    </PaletteContext.Provider>
  )
}

export function usePalette() {
  const context = useContext(PaletteContext)
  if (!context) throw new Error('usePalette deve essere usato dentro PaletteProvider')
  return context
}
