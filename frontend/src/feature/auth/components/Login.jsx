import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { loginRequest } from '../../../shared/services/authService';
import { saveSession } from '../../../shared/services/session';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const user = await loginRequest(email, password);
      saveSession(user);
      navigate(user.role === 'admin' ? '/admin' : '/user');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 400,
        margin: '50px auto',
        padding: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        border: '1px solid #ddd',
        borderRadius: 3,
        boxShadow: 3,
        bgcolor: 'background.paper',
      }}
    >
      <Typography variant="h4" component="h1" align="center">
        Iniciar Sesión
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Correo"
        type="email"
        fullWidth
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label="Contraseña"
        type="password"
        fullWidth
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        disabled={loading}
        sx={{ padding: 1.5 }}
      >
        {loading ? 'Verificando...' : 'Iniciar Sesión'}
      </Button>

      <Typography variant="body2" align="center">
        ¿No tienes cuenta?{' '}
        <Link component={RouterLink} to="/registro">
          Regístrate
        </Link>
      </Typography>
    </Box>
  );
};

export default Login;