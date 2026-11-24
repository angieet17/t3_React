import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const isAdmin = email.toLowerCase().includes('admin');
    navigate(isAdmin ? '/admin' : '/user');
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
      <Typography variant="h4" align="center">
        Iniciar Sesión
      </Typography>

      <Typography variant="body2" color="text.secondary" align="center">
        Usa un correo con "admin" para entrar como administrador.
      </Typography>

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

      <Button type="submit" variant="contained" fullWidth sx={{ padding: 1.5 }}>
        Iniciar Sesión
      </Button>
    </Box>
  );
};

export default Login;