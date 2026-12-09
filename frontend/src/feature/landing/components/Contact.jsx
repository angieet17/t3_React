import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import LocalLibraryOutlinedIcon from '@mui/icons-material/LocalLibraryOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { ExLibrisCrest, FiligreeDivider } from '../../../shared/components/EditorialOrnament';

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
        {/* Columna izquierda: información de correspondencia */}
        <Box
          sx={{
            position: 'relative',
            p: { xs: 3.5, md: 5 },
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundImage: `
              radial-gradient(circle at 20% 20%, rgba(201, 162, 39, 0.20) 0%, transparent 55%),
              linear-gradient(160deg, #4b332b 0%, #5d4037 52%, #3d2822 100%)
            `,
            borderRight: { md: '2px solid #c9a227' },
            borderBottom: { xs: '2px solid #c9a227', md: 'none' },
          }}
        >
          <Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.16em',
                color: 'secondary.light',
                display: 'block',
                mb: 2,
              }}
            >
              CORRESPONDENCIA · SALA CENTRAL
            </Typography>
            <ExLibrisCrest size={64} sx={{ mb: 2 }} />
            <Typography variant="h3" component="h1" sx={{ mb: 1.5 }}>
              Escríbenos una{' '}
              <Box component="span" sx={{ fontStyle: 'italic', color: 'secondary.light' }}>
                carta
              </Box>
            </Typography>
            <FiligreeDivider maxWidth={150} sx={{ mb: 2 }} />
            <Typography variant="body2" sx={{ color: 'rgba(250, 246, 240, 0.85)', lineHeight: 1.65 }}>
              ¿Buscas una edición especial, tienes una sugerencia de catálogo o necesitas ayuda con
              tu credencial? Nuestro equipo de sala te responderá pronto.
            </Typography>
          </Box>

          <Stack spacing={2} sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(201, 162, 39, 0.28)' }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <AccessTimeOutlinedIcon sx={{ color: 'secondary.light', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: 'rgba(250, 246, 240, 0.82)' }}>
                Atención de lunes a sábado · 08:00 a 19:00
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <LocalLibraryOutlinedIcon sx={{ color: 'secondary.light', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: 'rgba(250, 246, 240, 0.82)' }}>
                Archivo digital &amp; colección abierta Open Library
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <MailOutlinedIcon sx={{ color: 'secondary.light', fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: 'rgba(250, 246, 240, 0.82)' }}>
                mesa@leeme-esta.biblioteca
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* Columna derecha: formulario */}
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
              BUZÓN DEL BIBLIOTECARIO
            </Typography>
            <Typography variant="h4" component="h2" sx={{ mt: 0.4 }}>
              Contacto
            </Typography>
          </Box>

          <TextField
            label="Nombre completo"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Correo electrónico"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Mensaje o solicitud bibliográfica"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            fullWidth
            multiline
            minRows={5}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            endIcon={<SendOutlinedIcon />}
            sx={{ py: 1.4, alignSelf: { sm: 'flex-start' }, px: 4 }}
          >
            Enviar mensaje
          </Button>
        </Box>
      </Paper>

      <Snackbar
        open={sent}
        autoHideDuration={4000}
        onClose={() => setSent(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSent(false)} variant="filled">
          ¡Gracias! Recibimos tu mensaje en la mesa de biblioteca.
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Contact;
