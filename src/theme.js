import { createTheme } from '@mui/material/styles'
import { defaultPalette, paletteById } from './data/palettes'

export const palette = paletteById[defaultPalette].colors

export function createAppTheme(paletteId = defaultPalette) {
  const colors = paletteById[paletteId]?.colors || palette

  return createTheme({
    palette: {
      mode: 'dark',
      background: {
        default: colors.ink,
        paper: colors.inkPanel
      },
      primary: { main: colors.steel, contrastText: colors.parchment },
      secondary: { main: colors.gold, contrastText: colors.ink },
      error: { main: colors.bloodBright },
      text: {
        primary: colors.parchment,
        secondary: colors.parchmentDim
      },
      divider: colors.line
    },
    typography: {
      fontFamily: '"EB Garamond", "Georgia", serif',
      h1: { fontFamily: '"Cinzel", serif' },
      h2: { fontFamily: '"Cinzel", serif' },
      h3: { fontFamily: '"Cinzel", serif' },
      h4: { fontFamily: '"Cinzel", serif' },
      h5: { fontFamily: '"Cinzel", serif' },
      h6: { fontFamily: '"Cinzel", serif', letterSpacing: '0.04em' }
    },
    shape: { borderRadius: 6 },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none'
          }
        }
      },
      MuiTextField: {
        defaultProps: { size: 'small' }
      }
    }
  })
}

export default createAppTheme(defaultPalette)
