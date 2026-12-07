import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#5d4037', // café, como madera de biblioteca
    },
    secondary: {
      main: '#c9a227', // dorado
    },
    background: {
      default: '#faf6f0', // fondo crema, como papel
    },
    text: {
      secondary: '#555555',
    },
  },
  typography: {
    fontFamily: 'Roboto, system-ui, Arial, sans-serif',
    h2: {
      fontWeight: 700,
    },
  },
});

export default theme;