import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { ExLibrisCrest, FiligreeDivider } from '../../../shared/components/EditorialOrnament';
import { loginRequest } from '../../../shared/services/authService';
import { saveSession } from '../../../shared/services/session';

const ROLE_OPTIONS = [
  {
    value: 'user',
    label: 'Usuario',
    badge: 'LECTOR',
    description: 'Catálogo, reservas y sala de lectura personal.',
    icon: MenuBookOutlinedIcon,
  },
  {
    value: 'admin',
    label: 'Administrador',
    badge: 'DIRECCIÓN',
    description: 'Control de usuarios, asignaciones y biblioteca.',
    icon: AdminPanelSettingsOutlinedIcon,
  },
];

const DEMO_CREDENTIALS = [
  {
    role: 'user',
    title: 'Usuario (Lector)',
    email: 'luis@empresa.com',
    password: 'biblioteca123',
  },
  {
    role: 'admin',
    title: 'Administrador',
    email: 'ana@empresa.com',
    password: 'biblioteca123',
  },
];

const Login = () => {
  const [selectedRole, setSelectedRole] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (error) setError(null);
  };

  const handleUseDemo = (demo) => {
    setSelectedRole(demo.role);
    setEmail(demo.email);
    setPassword(demo.password);
    if (error) setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const user = await loginRequest(email, password, selectedRole);

      // Verificación estricta también en cliente como respaldo
      if (user.role !== selectedRole) {
        const mismatchMessage =
          selectedRole === 'admin'
            ? 'Verificación de rol fallida: tu cuenta pertenece al rol Usuario y no tiene permisos de Administrador.'
            : 'Verificación de rol fallida: tu cuenta es de Administrador. Selecciona el rol Administrador para ingresar.';
        setError(mismatchMessage);
        return;
      }

      saveSession(user);
      navigate(user.role === 'admin' ? '/admin' : '/user');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const activeRoleMeta = ROLE_OPTIONS.find((item) => item.value === selectedRole);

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
        {/* Columna izquierda: pórtico artístico Ex Libris */}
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
              radial-gradient(circle at 20% 15%, rgba(201, 162, 39, 0.22) 0%, transparent 55%),
              linear-gradient(160deg, #4b332b 0%, #5d4037 52%, #3d2822 100%)
            `,
            borderRight: { md: '2px solid #c9a227' },
            borderBottom: { xs: '2px solid #c9a227', md: 'none' },
          }}
        >
          {/* Marco interior tipo portada encuadernada */}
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
              EX LIBRIS · CONTROL DE ACCESO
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
              Pórtico de{' '}
              <Box component="span" sx={{ fontStyle: 'italic', color: 'secondary.light' }}>
                la biblioteca
              </Box>
            </Typography>

            <FiligreeDivider maxWidth={150} sx={{ mb: 2 }} />

            <Typography
              variant="body2"
              sx={{ color: 'rgba(250, 246, 240, 0.84)', lineHeight: 1.65 }}
            >
              Selecciona el tipo de credencial con la que deseas ingresar. El sistema verificará
              que tu cuenta coincida con el rol elegido antes de abrir tu sala.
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
              <VerifiedUserOutlinedIcon sx={{ color: 'secondary.light', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: 'rgba(250, 246, 240, 0.8)' }}>
                Verificación en servidor con firma JWT y validación de rol.
              </Typography>
            </Stack>
          </Box>
        </Box>

        {/* Columna derecha: Verificador de rol + formulario */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            p: { xs: 3, sm: 4.5, md: 5 },
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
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
              PASO 01 · VERIFICADOR DE ROL
            </Typography>
            <Typography variant="h4" component="h1" sx={{ mt: 0.4 }}>
              Iniciar Sesión
            </Typography>
          </Box>

          {/* Selector artístico de rol */}
          <Box
            role="radiogroup"
            aria-label="Seleccionar rol para verificar ingreso"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 1.5,
            }}
          >
            {ROLE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const selected = selectedRole === option.value;

              return (
                <ButtonBase
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleRoleSelect(option.value)}
                  sx={{
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    p: 2,
                    borderRadius: 2,
                    border: '1.5px solid',
                    borderColor: selected ? 'primary.main' : 'rgba(93, 64, 55, 0.18)',
                    bgcolor: selected ? 'rgba(201, 162, 39, 0.11)' : '#faf6f0',
                    boxShadow: selected
                      ? 'inset 0 3px 0 #c9a227, 0 8px 20px rgba(93, 64, 55, 0.10)'
                      : 'none',
                    transition: 'all 180ms ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                      bgcolor: selected ? 'rgba(201, 162, 39, 0.14)' : 'rgba(93, 64, 55, 0.04)',
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ width: '100%', mb: 1 }}
                  >
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: 1.5,
                          display: 'grid',
                          placeItems: 'center',
                          bgcolor: selected ? 'primary.main' : 'rgba(93, 64, 55, 0.1)',
                          color: selected ? 'secondary.light' : 'primary.main',
                        }}
                      >
                        <Icon sx={{ fontSize: 19 }} />
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: 'var(--font-mono)',
                          letterSpacing: '0.1em',
                          color: selected ? 'primary.main' : 'text.secondary',
                          fontWeight: 600,
                        }}
                      >
                        {option.badge}
                      </Typography>
                    </Stack>

                    {selected && (
                      <CheckCircleIcon sx={{ fontSize: 19, color: 'secondary.dark' }} />
                    )}
                  </Stack>

                  <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                    {option.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                    {option.description}
                  </Typography>
                </ButtonBase>
              );
            })}
          </Box>

          {/* Barra informativa de verificación activa */}
          <Box
            sx={{
              px: 1.75,
              py: 1,
              borderRadius: 1.5,
              bgcolor: '#f3ece1',
              borderLeft: '3px solid',
              borderColor: 'secondary.main',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <VerifiedUserOutlinedIcon sx={{ fontSize: 18, color: 'primary.main' }} />
            <Typography variant="caption" color="text.primary">
              Verificador activo: ingresarás como{' '}
              <Box component="strong" sx={{ color: 'primary.main' }}>
                {activeRoleMeta?.label}
              </Box>
              .
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Stack spacing={2}>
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
              autoComplete="current-password"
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
          </Stack>

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading}
            sx={{ py: 1.45, fontSize: '0.98rem' }}
          >
            {loading
              ? `Verificando rol ${activeRoleMeta?.label}...`
              : `Verificar e ingresar como ${activeRoleMeta?.label}`}
          </Button>

          {/* Credenciales de demostración */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: '#faf6f0',
              border: '1px dashed rgba(93, 64, 55, 0.28)',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.12em',
                color: 'secondary.dark',
                display: 'block',
                mb: 1.25,
              }}
            >
              CREDENCIALES DE DEMOSTRACIÓN (CLIC PARA RELLENAR)
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 1.25,
              }}
            >
              {DEMO_CREDENTIALS.map((demo) => (
                <ButtonBase
                  key={demo.role}
                  type="button"
                  onClick={() => handleUseDemo(demo)}
                  sx={{
                    p: 1.35,
                    borderRadius: 1.5,
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    bgcolor: 'background.paper',
                    border: '1px solid rgba(93, 64, 55, 0.18)',
                    transition: 'border-color 180ms ease, transform 180ms ease',
                    '&:hover': {
                      borderColor: 'secondary.main',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <Typography variant="caption" fontWeight={700} color="primary.main">
                    {demo.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'text.primary' }}
                  >
                    {demo.email}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'text.secondary' }}
                  >
                    Clave: {demo.password}
                  </Typography>
                </ButtonBase>
              ))}
            </Box>
          </Box>

          <Typography variant="body2" align="center" color="text.secondary">
            ¿Aún no tienes credencial?{' '}
            <Link component={RouterLink} to="/registro" fontWeight={700} underline="hover">
              Regístrate aquí
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
