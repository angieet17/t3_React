import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import FeaturedBooks from '../../books/components/FeaturedBooks';

const Main = () => {
  return (
    <>
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: { xs: 6, md: 12 },
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom>
            Bienvenido a Léeme Esta
          </Typography>

          <Typography component="p" variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Explora nuestro catálogo, reserva tus libros favoritos y
            administra tus préstamos desde un solo lugar.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" color="secondary" size="large"
            component={Link}
            to="/catalogo"
            >
              Explorar catálogo
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/login"
              sx={{ color: 'inherit', borderColor: 'inherit' }}
            >
              Iniciar sesión
            </Button>
          </Stack>
        </Container>
      </Box>

      <FeaturedBooks />
    </>
  );
};

export default Main;