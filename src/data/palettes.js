export const defaultPalette = 'ombra'

export const palettes = [
  {
    id: 'ombra',
    name: 'Ombra',
    swatch: '#c9a227',
    colors: {
      ink: '#0e1017', inkPanel: '#171a26', inkPanelAlt: '#1d2233', inkRaised: '#232a3f',
      steel: '#5c85ab', steelDim: '#3a5170', gold: '#c9a227', goldBright: '#e3bd52',
      blood: '#8c2a3a', bloodBright: '#c1465a', parchment: '#ece7da', parchmentDim: '#a9a898',
      line: 'rgba(201, 162, 39, 0.18)', lineStrong: 'rgba(201, 162, 39, 0.35)',
      atmosphere: '#171b2b', deep: '#08090d'
    }
  },
  {
    id: 'maree',
    name: 'Maree',
    swatch: '#54aaa0',
    colors: {
      ink: '#10191c', inkPanel: '#172529', inkPanelAlt: '#20353a', inkRaised: '#294148',
      steel: '#67aaa0', steelDim: '#3c716d', gold: '#c7ae70', goldBright: '#edd69a',
      blood: '#864653', bloodBright: '#d47a78', parchment: '#e5eee9', parchmentDim: '#a8beb8',
      line: 'rgba(103, 170, 160, 0.22)', lineStrong: 'rgba(103, 170, 160, 0.42)',
      atmosphere: '#1a292c', deep: '#091113'
    }
  },
  {
    id: 'smeraldo',
    name: 'Smeraldo',
    swatch: '#8cad68',
    colors: {
      ink: '#121a16', inkPanel: '#1a251e', inkPanelAlt: '#23342a', inkRaised: '#2c4034',
      steel: '#79a68a', steelDim: '#496b58', gold: '#c9ab56', goldBright: '#e6ca73',
      blood: '#8e3f36', bloodBright: '#d06b56', parchment: '#e8eadc', parchmentDim: '#b0b7a3',
      line: 'rgba(140, 173, 104, 0.2)', lineStrong: 'rgba(140, 173, 104, 0.4)',
      atmosphere: '#1d2b20', deep: '#09100c'
    }
  },
  {
    id: 'cremisi',
    name: 'Cremisi',
    swatch: '#bd6477',
    colors: {
      ink: '#1b1116', inkPanel: '#26171e', inkPanelAlt: '#37202b', inkRaised: '#452936',
      steel: '#a67e91', steelDim: '#70495b', gold: '#d2a06b', goldBright: '#efc38a',
      blood: '#9e354b', bloodBright: '#e15d70', parchment: '#f0e2df', parchmentDim: '#c5aaa9',
      line: 'rgba(189, 100, 119, 0.22)', lineStrong: 'rgba(189, 100, 119, 0.42)',
      atmosphere: '#301923', deep: '#10090d'
    }
  },
  {
    id: 'basalto',
    name: 'Basalto',
    swatch: '#8e9da8',
    colors: {
      ink: '#14171a', inkPanel: '#1d2226', inkPanelAlt: '#2a3237', inkRaised: '#354047',
      steel: '#829eab', steelDim: '#586e79', gold: '#b99b6d', goldBright: '#dfc18d',
      blood: '#80505a', bloodBright: '#c87c7e', parchment: '#e5e7e5', parchmentDim: '#aeb8b7',
      line: 'rgba(142, 157, 168, 0.22)', lineStrong: 'rgba(142, 157, 168, 0.42)',
      atmosphere: '#232a2f', deep: '#0b0e10'
    }
  }
]

export const paletteById = Object.fromEntries(palettes.map((palette) => [palette.id, palette]))
