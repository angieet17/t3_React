import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';
import { Link } from 'react-router-dom';
import { ExLibrisCrest } from './EditorialOrnament';
import InstallPwaButton from './InstallPwaButton';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        bgcolor: '#3d2822',
        color: '#faf6f0',
        borderTop: '2px solid',
        borderColor: 'secondary.main',
        py: { xs: 4, md: 5 },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={3}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <ExLibrisCrest size={48} />
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: '#faf6f0',
                  lineHeight: 1.1,
                }}
              >
                Léeme Esta
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(250, 246, 240, 0.72)',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.06em',
                }}
              >
                ARCHIVO LITERARIO &amp; CATÁLOGO DIGITAL
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" flexWrap="wrap" alignItems="center" gap={3}>
            {[
              { label: 'Inicio', to: '/' },
              { label: 'Catálogo', to: '/catalogo' },
              { label: 'Autores', to: '/autores' },
              { label: 'Contacto', to: '/contacto' },
              { label: 'Acceso', to: '/login' },
            ].map((item) => (
              <MuiLink
                key={item.to}
                component={Link}
                to={item.to}
                underline="none"
                sx={{
                  color: 'rgba(250, 246, 240, 0.8)',
                  fontSize: '0.9rem',
                  transition: 'color 180ms ease',
                  '&:hover': { color: 'secondary.light' },
                }}
              >
                {item.label}
              </MuiLink>
            ))}
            <InstallPwaButton variant="footer" />
          </Stack>
        </Stack>

        <Box
          sx={{
            mt: 3.5,
            pt: 2.5,
            borderTop: '1px solid rgba(201, 162, 39, 0.22)',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(250, 246, 240, 0.62)' }}>
            «Un cuarto sin libros es como un cuerpo sin alma.» — Cicerón
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: 'rgba(229, 201, 107, 0.78)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            EX LIBRIS · LÉEME ESTA
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
