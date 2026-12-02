import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import HistoryIcon from '@mui/icons-material/History';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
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
        title={`Hola, ${user?.name_user ?? 'usuario'}`}
        subtitle="¿Qué quieres leer hoy? Explora el catálogo y encuentra tu próximo libro."
      >
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={Link}
          to="/catalogo"
        >
          Explorar catálogo
        </Button>
      </HeroBanner>

      <Container maxWidth="lg" sx={{ pt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Accesos rápidos
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <QuickAccessCard
              icon={<MenuBookIcon />}
              title="Catálogo"
              description="Busca entre todos los libros"
              to="/catalogo"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <QuickAccessCard
              icon={<HistoryIcon />}
              title="Mis préstamos"
              description="Revisa tus libros prestados"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <QuickAccessCard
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