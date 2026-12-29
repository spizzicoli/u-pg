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
    id: 'nero-oro',
    name: 'Nero / Oro',
    swatch: '#d6b35b',
    colors: {
      ink: '#090a0c', inkPanel: '#111318', inkPanelAlt: '#1a1d23', inkRaised: '#24262b',
      steel: '#9a9d9f', steelDim: '#64676a', gold: '#c9a84b', goldBright: '#f0cf73',
      blood: '#5f171d', bloodBright: '#9d3037', parchment: '#f1ead6', parchmentDim: '#bbb4a3',
      line: 'rgba(214, 179, 91, 0.20)', lineStrong: 'rgba(240, 207, 115, 0.38)',
      atmosphere: '#14161a', deep: '#050608'
    }
  },
  {
    id: 'bordeaux-oro',
    name: 'Bordeaux / Oro',
    swatch: '#d1a15a',
    colors: {
      ink: '#15090d', inkPanel: '#241017', inkPanelAlt: '#351720', inkRaised: '#43242b',
      steel: '#aa7e72', steelDim: '#70504a', gold: '#c29a55', goldBright: '#ecc66d',
      blood: '#84283d', bloodBright: '#c44c64', parchment: '#eee3d4', parchmentDim: '#baa9a0',
      line: 'rgba(194, 154, 85, 0.22)', lineStrong: 'rgba(236, 198, 109, 0.40)',
      atmosphere: '#2b1519', deep: '#0c0708'
    }
  },
  {
    id: 'petrolio-argento',
    name: 'Petrolio / Argento',
    swatch: '#b9c8cb',
    colors: {
      ink: '#091619', inkPanel: '#10262a', inkPanelAlt: '#18383d', inkRaised: '#24474d',
      steel: '#aebfc1', steelDim: '#73888b', gold: '#b7c5c6', goldBright: '#edf3f1',
      blood: '#4f5660', bloodBright: '#8c9a9f', parchment: '#edf2ef', parchmentDim: '#b6c5c4',
      line: 'rgba(174, 191, 193, 0.20)', lineStrong: 'rgba(237, 243, 241, 0.38)',
      atmosphere: '#173238', deep: '#061114'
    }
  }
]

export const paletteById = Object.fromEntries(palettes.map((palette) => [palette.id, palette]))
