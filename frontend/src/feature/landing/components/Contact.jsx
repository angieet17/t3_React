import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

const emptyForm = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Por ahora el mensaje no se envía a ningún servidor.
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Contacto
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        ¿Tienes una pregunta o una sugerencia? Escríbenos y te responderemos pronto.
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          p: 4,
          border: '1px solid #ddd',
          borderRadius: 3,
          boxShadow: 3,
          bgcolor: 'background.paper',
        }}
      >
        <TextField
          label="Nombre"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Correo"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Mensaje"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          fullWidth
          multiline
          minRows={4}
        />
        <Button type="submit" variant="contained" size="large">
          Enviar mensaje
        </Button>
      </Box>

      <Snackbar
        open={sent}
        autoHideDuration={4000}
        onClose={() => setSent(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSent(false)} variant="filled">
          ¡Gracias! Recibimos tu mensaje.
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Contact;