import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ExLibrisCrest, FiligreeDivider } from './EditorialOrnament';

const HeroBanner = ({ title, subtitle, eyebrow, children }) => {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        py: { xs: 5.5, md: 8 },
        borderBottom: '3px solid',
        borderColor: 'secondary.main',
        backgroundImage: `
          radial-gradient(circle at 85% 22%, rgba(201, 162, 39, 0.20) 0%, transparent 48%),
          linear-gradient(135deg, #4b332b 0%, #5d4037 55%, #3d2822 100%)
        `,
      }}
    >
      {/* Líneas arquitectónicas sutiles de estantería */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent, transparent 78px, #c9a227 78px, #c9a227 79px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={4}
        >
          <Box sx={{ maxWidth: 680 }}>
            {eyebrow && (
              <Typography
                variant="overline"
                sx={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.16em',
                  color: 'secondary.light',
                  mb: 1,
                }}
              >
                {eyebrow}
              </Typography>
            )}

            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontSize: { xs: '2.2rem', md: '3.15rem' },
                lineHeight: 1.08,
                mb: 1.5,
              }}
            >
              {title}
            </Typography>

            <FiligreeDivider maxWidth={180} sx={{ mb: 2 }} />

            <Typography
              component="p"
              variant="h6"
              sx={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                fontSize: { xs: '1rem', md: '1.12rem' },
                lineHeight: 1.6,
                mb: children ? 3.5 : 0,
                color: 'rgba(250, 246, 240, 0.88)',
              }}
            >
              {subtitle}
            </Typography>

            {children}
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'block' }, opacity: 0.85 }}>
            <ExLibrisCrest size={112} />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default HeroBanner;
