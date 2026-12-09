import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { Link } from 'react-router-dom';
import FeaturedBooks from '../../books/components/FeaturedBooks';
import { ExLibrisCrest, FiligreeDivider } from '../../../shared/components/EditorialOrnament';

const SPECIMEN_VOLUMES = [
  {
    folio: 'TOMO I',
    title: 'Crónicas de la Ciudad Dorada',
    author: 'Colección Fantasía',
    bg: '#4b332b',
    accent: '#c9a227',
    tilt: '-3deg',
  },
  {
    folio: 'TOMO II',
    title: 'Cartografías del Pensamiento',
    author: 'Archivo Clásico',
    bg: '#3d2822',
    accent: '#e4c767',
    tilt: '2deg',
  },
  {
    folio: 'TOMO III',
    title: 'Manuscritos de Medianoche',
    author: 'Edición Especial',
    bg: '#6d4c41',
    accent: '#faf6f0',
    tilt: '-1.2deg',
  },
];

const ARCHIVAL_PILLARS = [
  {
    index: '01',
    icon: MenuBookOutlinedIcon,
    title: 'Catálogo vivo',
    text: 'Miles de ediciones conectadas directamente con el archivo abierto de Open Library.',
  },
  {
    index: '02',
    icon: AutoStoriesOutlinedIcon,
    title: 'Sala por autores',
    text: 'Descubre trayectorias literarias y busca obras por escritor con un clic.',
  },
  {
    index: '03',
    icon: VerifiedUserOutlinedIcon,
    title: 'Acceso verificado',
    text: 'Ingreso con verificador de rol para lectores y administradores de biblioteca.',
  },
];

const Main = () => {
  return (
    <>
      {/* Hero artístico tipo vitrina editorial */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: { xs: 7, md: 11 },
          borderBottom: '3px solid',
          borderColor: 'secondary.main',
          backgroundImage: `
            radial-gradient(circle at 78% 28%, rgba(201, 162, 39, 0.22) 0%, transparent 48%),
            radial-gradient(circle at 12% 90%, rgba(201, 162, 39, 0.10) 0%, transparent 40%),
            linear-gradient(135deg, #4a322a 0%, #5d4037 52%, #3a2620 100%)
          `,
        }}
      >
        {/* Filigrana geométrica de fondo */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.08,
            backgroundImage:
              'repeating-linear-gradient(90deg, transparent, transparent 96px, #c9a227 96px, #c9a227 97px)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }} className="editorial-fade-up">
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Typography
                  variant="overline"
                  sx={{
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.18em',
                    color: 'secondary.light',
                  }}
                >
                  BIBLIOTECA DIGITAL · EX LIBRIS
                </Typography>
              </Stack>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.75rem', sm: '3.6rem', md: '4.35rem' },
                  lineHeight: 1.02,
                  mb: 2,
                }}
              >
                Bienvenido a{' '}
                <Box
                  component="span"
                  sx={{
                    fontStyle: 'italic',
                    color: 'secondary.light',
                    display: { xs: 'inline', sm: 'block' },
                  }}
                >
                  Léeme Esta
                </Box>
              </Typography>

              <FiligreeDivider maxWidth={200} sx={{ mb: 2.5 }} />

              <Typography
                component="p"
                variant="h6"
                sx={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 400,
                  fontSize: { xs: '1rem', md: '1.15rem' },
                  lineHeight: 1.65,
                  color: 'rgba(250, 246, 240, 0.88)',
                  maxWidth: 540,
                  mb: 4,
                }}
              >
                Un refugio curado para explorar ediciones clásicas y contemporáneas, descubrir
                autores inolvidables y administrar tu lectura desde una sola sala.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  component={Link}
                  to="/catalogo"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ px: 3.5, py: 1.4, fontSize: '1rem' }}
                >
                  Explorar catálogo
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/login"
                  sx={{
                    px: 3.5,
                    py: 1.4,
                    color: 'primary.contrastText',
                    borderColor: 'rgba(201, 162, 39, 0.72)',
                    '&:hover': {
                      borderColor: 'secondary.light',
                      bgcolor: 'rgba(201, 162, 39, 0.14)',
                    },
                  }}
                >
                  Iniciar sesión
                </Button>
              </Stack>
            </Grid>

            {/* Composición escultórica derecha: lámina Ex Libris + volúmenes encuadernados */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  position: 'relative',
                  p: { xs: 2.5, sm: 3.5 },
                  borderRadius: 3,
                  border: '1px solid rgba(201, 162, 39, 0.38)',
                  bgcolor: 'rgba(36, 25, 21, 0.34)',
                  backdropFilter: 'blur(6px)',
                  boxShadow: '0 24px 60px rgba(24, 14, 10, 0.38)',
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2.5 }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: 'var(--font-mono)',
                      color: 'secondary.light',
                      letterSpacing: '0.14em',
                    }}
                  >
                    VITRINA DE SALA
                  </Typography>
                  <ExLibrisCrest size={42} />
                </Stack>

                <Stack spacing={1.5} className="editorial-float">
                  {SPECIMEN_VOLUMES.map((vol) => (
                    <Paper
                      key={vol.folio}
                      component={Link}
                      to="/catalogo"
                      elevation={0}
                      sx={{
                        textDecoration: 'none',
                        p: 2,
                        borderRadius: '4px 12px 12px 4px',
                        bgcolor: vol.bg,
                        color: '#faf6f0',
                        border: '1px solid rgba(201, 162, 39, 0.35)',
                        borderLeft: `6px solid ${vol.accent}`,
                        transform: { md: `rotate(${vol.tilt})` },
                        transition: 'transform 220ms ease, border-color 220ms ease',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        '&:hover': {
                          transform: 'translateX(6px) rotate(0deg)',
                          borderColor: 'secondary.light',
                        },
                      }}
                    >
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{
                            fontFamily: 'var(--font-mono)',
                            color: 'secondary.light',
                            fontSize: '0.68rem',
                            letterSpacing: '0.12em',
                          }}
                        >
                          {vol.folio}
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: '1.15rem',
                            lineHeight: 1.15,
                          }}
                        >
                          {vol.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: 'rgba(250, 246, 240, 0.72)' }}
                        >
                          {vol.author}
                        </Typography>
                      </Box>
                      <ArrowForwardIcon sx={{ color: 'secondary.light', fontSize: 18 }} />
                    </Paper>
                  ))}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Banda editorial de pilares */}
      <Box
        sx={{
          bgcolor: '#f3ece1',
          borderBottom: '1px solid rgba(93, 64, 55, 0.14)',
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {ARCHIVAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Grid key={pillar.index} size={{ xs: 12, md: 4 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        bgcolor: 'primary.main',
                        color: 'secondary.light',
                        border: '1px solid',
                        borderColor: 'secondary.main',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: 'var(--font-mono)',
                          color: 'secondary.dark',
                          letterSpacing: '0.1em',
                        }}
                      >
                        FOLIO {pillar.index}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2, mb: 0.4 }}>
                        {pillar.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                        {pillar.text}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      <FeaturedBooks />
    </>
  );
};

export default Main;
