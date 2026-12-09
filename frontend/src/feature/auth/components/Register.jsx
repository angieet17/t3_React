import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { ExLibrisCrest, FiligreeDivider } from '../../../shared/components/EditorialOrnament';
import { registerRequest } from '../../../shared/services/authService';
import { saveSession } from '../../../shared/services/session';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    if (password !== confirm) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setLoading(true);

    try {
      const user = await registerRequest(name, email, password);
      saveSession(user);
      navigate('/user');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 }, my: 'auto' }}>
      <Paper
        elevation={0}
        className="editorial-fade-up"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
          overflow: 'hidden',
          borderRadius: 3,
          border: '1px solid rgba(93, 64, 55, 0.20)',
          boxShadow: '0 24px 60px rgba(61, 40, 34, 0.14)',
          bgcolor: 'background.paper',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            p: { xs: 3.5, md: 5 },
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundImage: `
              radial-gradient(circle at 80% 18%, rgba(201, 162, 39, 0.22) 0%, transparent 55%),
              linear-gradient(160deg, #4b332b 0%, #5d4037 52%, #3d2822 100%)
            `,
            borderRight: { md: '2px solid #c9a227' },
            borderBottom: { xs: '2px solid #c9a227', md: 'none' },
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              inset: 14,
              border: '1px solid rgba(201, 162, 39, 0.28)',
              borderRadius: 2,
              pointerEvents: 'none',
            }}
          />

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.18em',
                color: 'secondary.light',
                display: 'block',
                mb: 2,
              }}
            >
              NUEVA CREDENCIAL · LECTOR
            </Typography>

            <ExLibrisCrest size={74} sx={{ mb: 2.5 }} />

            <Typography
              variant="h3"
              component="p"
              sx={{
                fontSize: { xs: '1.9rem', md: '2.45rem' },
                lineHeight: 1.08,
                mb: 1.5,
              }}
            >
              Tu lugar en{' '}
              <Box component="span" sx={{ fontStyle: 'italic', color: 'secondary.light' }}>
                nuestras estanterías
              </Box>
            </Typography>

            <FiligreeDivider maxWidth={150} sx={{ mb: 2 }} />

            <Typography
              variant="body2"
              sx={{ color: 'rgba(250, 246, 240, 0.84)', lineHeight: 1.65 }}
            >
              Crea tu ficha de lector en segundos para explorar el catálogo editorial y acceder a
              tu panel personalizado.
            </Typography>
          </Box>

          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              mt: 4,
              pt: 2.5,
              borderTop: '1px solid rgba(201, 162, 39, 0.28)',
            }}
          >
            <Stack direction="row" spacing={1.25} alignItems="center">
              <AutoStoriesOutlinedIcon sx={{ color: 'secondary.light', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: 'rgba(250, 246, 240, 0.8)' }}>
                Las cuentas nuevas obtienen automáticamente el rol de Lector (Usuario).
              </Typography>
            </Stack>
          </Box>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            p: { xs: 3, sm: 4.5, md: 5 },
            display: 'flex',
            flexDirection: 'column',
            gap: 2.25,
          }}
        >
          <Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.14em',
                color: 'secondary.dark',
              }}
            >
              ALTA EN EL ARCHIVO
            </Typography>
            <Typography variant="h4" component="h1" sx={{ mt: 0.4 }}>
              Crear cuenta
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            label="Nombre completo"
            fullWidth
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Correo electrónico"
            type="email"
            fullWidth
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            required
            autoComplete="new-password"
            helperText="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? (
                        <VisibilityOffOutlinedIcon fontSize="small" />
                      ) : (
                        <VisibilityOutlinedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            label="Confirmar contraseña"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            required
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading}
            sx={{ py: 1.45, mt: 0.5 }}
          >
            {loading ? 'Creando credencial...' : 'Registrarme'}
          </Button>

          <Typography variant="body2" align="center" color="text.secondary">
            ¿Ya tienes credencial?{' '}
            <Link component={RouterLink} to="/login" fontWeight={700} underline="hover">
              Inicia sesión
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Register;
