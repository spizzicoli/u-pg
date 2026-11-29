import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider, CssBaseline } from '@mui/material'
import '@fontsource/cinzel/500.css'
import '@fontsource/cinzel/700.css'
import '@fontsource/eb-garamond/400.css'
import '@fontsource/eb-garamond/500.css'
import '@fontsource/eb-garamond/600.css'
import '@fontsource/eb-garamond/400-italic.css'

import { createAppTheme } from './theme'
import { CharacterProvider } from './context/CharacterContext'
import { PaletteProvider, usePalette } from './context/PaletteContext'
import App from './App.jsx'
import './styles/index.scss'

function ThemedApplication() {
  const { paletteId } = usePalette()

  return (
    <ThemeProvider theme={createAppTheme(paletteId)}>
      <CssBaseline />
      <CharacterProvider>
        <App />
      </CharacterProvider>
    </ThemeProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PaletteProvider>
      <ThemedApplication />
    </PaletteProvider>
  </React.StrictMode>
)
