import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import PeopleIcon from '@mui/icons-material/People';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import BarChartIcon from '@mui/icons-material/BarChart';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import HeroBanner from '../../../shared/components/HeroBanner';
import QuickAccessCard from '../../../shared/components/QuickAccessCard';
import { getSession } from '../../../shared/services/session';

const AdminMain = () => {
  const user = getSession();

  return (
    <>
      <HeroBanner
        eyebrow="DIRECCIÓN DE ARCHIVO · ADMINISTRADOR VERIFICADO"
        title={`Panel de administración, ${user?.name_user ?? 'administrador'}`}
        subtitle="Gestiona los libros, los usuarios y los préstamos de la biblioteca."
      >
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={Link}
          to="/catalogo"
          endIcon={<ArrowForwardIcon />}
        >
          Ver catálogo
        </Button>
      </HeroBanner>

      <Container maxWidth="lg" sx={{ py: 6 }}>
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
          GOBIERNO Y ARCHIVO
        </Typography>
        <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
          Tareas de administración
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <QuickAccessCard
              folio="MÓDULO 01"
              icon={<LibraryBooksIcon />}
              title="Gestionar libros"
              description="Agregar, editar y destacar libros"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <QuickAccessCard
              folio="MÓDULO 02"
              icon={<PeopleIcon />}
              title="Usuarios"
              description="Ver y administrar los usuarios"
              to="/admin/usuarios"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <QuickAccessCard
              folio="MÓDULO 03"
              icon={<SwapHorizIcon />}
              title="Préstamos"
              description="Controlar préstamos y devoluciones"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <QuickAccessCard
              folio="MÓDULO 04"
              icon={<BarChartIcon />}
              title="Reportes"
              description="Estadísticas de la biblioteca"
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default AdminMain;
