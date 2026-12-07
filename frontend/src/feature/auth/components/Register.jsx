import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { registerRequest } from '../../../shared/services/authService';
import { saveSession } from '../../../shared/services/session';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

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
        Crear cuenta
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Nombre"
        fullWidth
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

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
        helperText="Mínimo 8 caracteres"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <TextField
        label="Confirmar contraseña"
        type="password"
        fullWidth
        required
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        disabled={loading}
        sx={{ padding: 1.5 }}
      >
        {loading ? 'Creando cuenta...' : 'Registrarme'}
      </Button>

      <Typography variant="body2" align="center">
        ¿Ya tienes cuenta?{' '}
        <Link component={RouterLink} to="/login">
          Inicia sesión
        </Link>
      </Typography>
    </Box>
  );
};

export default Register;