import {
  createTheme,
  type BreakpointsOptions,
  // type ColorSystemOptions,
  type PaletteOptions,
  type Shadows,
  type Theme,
} from '@mui/material';

// type DefaultColorScheme = 'light' | 'dark';
type ModeTheme = number;
// type ColorScheme =
//   | (Partial<Record<DefaultColorScheme, boolean | ColorSystemOptions>> &
//       Record<never, ColorSystemOptions>)
//   | undefined;

const breakpoints: BreakpointsOptions = {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
  },
};

const palette: PaletteOptions | undefined = {
  primary: {
    main: '#08C952',
    light: '#56E68B',
    dark: '#05A244',
    contrastText: '#000000',
  },

  secondary: {
    main: '#42A5F5',
    light: '#62B4F6',
    dark: '#2A8ECB',
    contrastText: '#000000',
  },

  error: {
    main: '#F44336',
    light: '#E57373',
    dark: '#D32F2F',
    contrastText: '#FFFFFF',
  },

  action: {
    hover: 'rgba(8, 201, 82, 0.1)',
    selected: 'rgba(8, 201, 82, 0.2)',
    disabled: 'rgba(255, 255, 255, 0.3)',
  },

  background: {
    default: '#132414',
    paper: '#1a301a',
  },

  text: {
    primary: '#ECEFF1',
    secondary: '#B0BEC5',
  },

  divider: 'rgba(236, 239, 241, 0.12)',
};

// Los schemas solo se usan para material design 3 es decir los disenos de flutter

// const colorSchemes: ColorScheme = {
//   light: {
//     palette: {
//       primary: {
//         main: '#42A5F5',
//       },
//     },
//   },

//   dark: {
//     palette: {
//       primary: {
//         main: '#08C952',
//       },
//     },
//   },
// };

function materialTheme(themeMode: ModeTheme = 0): Theme {
  if (themeMode > 1) {
    throw new Error('ThemeMode parameter should have a range between 0 to 1.');
  }

  return createTheme({
    breakpoints,

    palette: { ...palette, mode: themeMode === 0 ? 'dark' : 'light' },

    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontSize: '3.5rem', fontWeight: 700 },
      h2: { fontSize: '2.5rem', fontWeight: 600 },
      body1: { fontSize: '1rem' },
    },

    components: {
      MuiTextField: {
        styleOverrides: {
          root: ({ theme }) => ({
            '& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus, & input:-webkit-autofill:active':
              {
                WebkitBoxShadow: '0 0 0 1000px transparent inset',
                WebkitTextFillColor: theme.palette.text.primary,
                backgroundColor: 'transparent',
                transition: 'background-color 5000s ease-in-out 0s',
              },
            '& .MuiFilledInput-input:-webkit-autofill, & .MuiFilledInput-input:-webkit-autofill:hover, & .MuiFilledInput-input:-webkit-autofill:focus, & .MuiFilledInput-input:-webkit-autofill:active':
              {
                WebkitBoxShadow: '0 0 0 1000px transparent inset',
                WebkitTextFillColor: theme.palette.text.primary,
                backgroundColor: 'transparent',
                transition: 'background-color 5000s ease-in-out 0s',
              },
          }),
        },
      },

      MuiButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: '16px',
            textTransform: 'none',
            color: theme.palette.text.primary,
            '&.Mui-disabled': {
              color: theme.palette.text.secondary,
            },
          }),
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: 'transparent',
            borderRadius: '12px',
            border: '1px solid rgba(236, 239, 241, 0.12)',
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#1A232E',
            boxShadow: 'none',
          },
        },
      },
    },

    shadows: [
      'none',
      '0px 1px 3px rgba(0, 0, 0, 0.1)',
      '0px 2px 6px rgba(0, 0, 0, 0.15)',
      '0px 4px 8px rgba(0, 0, 0, 0.2)',
      ...Array(21).fill('none'),
    ] as Shadows,

    spacing: (factor: number) => `${0.5 * factor}rem`,
  });
}

export default materialTheme;
