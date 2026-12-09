import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import HistoryIcon from '@mui/icons-material/History';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import HeroBanner from '../../../shared/components/HeroBanner';
import QuickAccessCard from '../../../shared/components/QuickAccessCard';
import FeaturedBooks from '../../books/components/FeaturedBooks';
import { getSession } from '../../../shared/services/session';

const UserMain = () => {
  const user = getSession();

  return (
    <>
      <HeroBanner
        eyebrow="SALA DE LECTURA · USUARIO VERIFICADO"
        title={`Hola, ${user?.name_user ?? 'usuario'}`}
        subtitle="¿Qué quieres leer hoy? Explora el catálogo y encuentra tu próximo libro."
      >
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={Link}
          to="/catalogo"
          endIcon={<ArrowForwardIcon />}
        >
          Explorar catálogo
        </Button>
      </HeroBanner>

      <Container maxWidth="lg" sx={{ pt: 6 }}>
        <Typography
          variant="caption"
          sx={{
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.16em',
            color: 'secondary.dark',
            display: 'block',
            mb: 0.5,
          }}
        >
          TU MESA DE LECTURA
        </Typography>
        <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
          Accesos rápidos
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <QuickAccessCard
              folio="FOLIO 01"
              icon={<MenuBookIcon />}
              title="Catálogo"
              description="Busca entre todos los libros"
              to="/catalogo"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <QuickAccessCard
              folio="FOLIO 02"
              icon={<HistoryIcon />}
              title="Mis préstamos"
              description="Revisa tus libros prestados"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <QuickAccessCard
              folio="FOLIO 03"
              icon={<FavoriteBorderIcon />}
              title="Favoritos"
              description="Tus libros guardados"
            />
          </Grid>
        </Grid>
      </Container>

      <FeaturedBooks />
    </>
  );
};

export default UserMain;
