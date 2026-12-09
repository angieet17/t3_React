import { createTheme } from '@mui/material/styles';

const DISPLAY_FONT = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const SANS_FONT = "'Plus Jakarta Sans', Roboto, system-ui, Arial, sans-serif";

const theme = createTheme({
  palette: {
    primary: {
      main: '#5d4037', // café, como madera de biblioteca
      dark: '#3d2822',
      light: '#7c584d',
      contrastText: '#faf6f0',
    },
    secondary: {
      main: '#c9a227', // dorado
      dark: '#a68218',
      light: '#e4c767',
      contrastText: '#241915',
    },
    background: {
      default: '#faf6f0', // fondo crema, como papel
      paper: '#fffdf9',
    },
    text: {
      primary: '#241915',
      secondary: '#555555',
    },
    divider: 'rgba(93, 64, 55, 0.14)',
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: SANS_FONT,
    h1: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 700,
    },
    h5: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.02em',
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: 'transform 180ms ease, box-shadow 200ms ease, background-color 200ms ease, border-color 200ms ease',
        },
        containedPrimary: {
          boxShadow: '0 4px 14px rgba(93, 64, 55, 0.22)',
          '&:hover': {
            boxShadow: '0 8px 22px rgba(93, 64, 55, 0.30)',
            transform: 'translateY(-1px)',
          },
        },
        containedSecondary: {
          boxShadow: '0 4px 14px rgba(201, 162, 39, 0.28)',
          '&:hover': {
            boxShadow: '0 8px 22px rgba(201, 162, 39, 0.38)',
            transform: 'translateY(-1px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid rgba(93, 64, 55, 0.14)',
          boxShadow: '0 6px 24px rgba(61, 40, 34, 0.06)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#fffdf9',
          borderRadius: 8,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(93, 64, 55, 0.22)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#5d4037',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
  },
});

export default theme;
