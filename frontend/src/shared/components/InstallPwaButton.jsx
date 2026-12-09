import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DownloadDoneOutlinedIcon from '@mui/icons-material/DownloadDoneOutlined';
import InstallDesktopOutlinedIcon from '@mui/icons-material/InstallDesktopOutlined';
import { usePwaInstall } from '../hooks/usePwaInstall';
import { ExLibrisCrest } from './EditorialOrnament';

const InstallPwaButton = ({ variant = 'navbar' }) => {
  const { canPrompt, isInstalled, isIos, install } = usePwaInstall();
  const [helpOpen, setHelpOpen] = useState(false);

  if (isInstalled) {
    if (variant === 'footer') {
      return (
        <Chip
          size="small"
          icon={<DownloadDoneOutlinedIcon sx={{ fontSize: 16 }} />}
          label="App instalada"
          sx={{
            bgcolor: 'rgba(201, 162, 39, 0.16)',
            color: 'secondary.light',
            border: '1px solid rgba(201, 162, 39, 0.45)',
            '& .MuiChip-icon': { color: 'secondary.light' },
          }}
        />
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (canPrompt) {
      await install();
      return;
    }
    setHelpOpen(true);
  };

  return (
    <>
      <Button
        onClick={handleClick}
        size={variant === 'footer' ? 'small' : 'medium'}
        variant={canPrompt ? 'contained' : 'outlined'}
        color="secondary"
        startIcon={<InstallDesktopOutlinedIcon sx={{ fontSize: 18 }} />}
        sx={
          variant === 'navbar'
            ? {
                px: 1.75,
                whiteSpace: 'nowrap',
                ...(canPrompt
                  ? {}
                  : {
                      color: 'secondary.light',
                      borderColor: 'rgba(201, 162, 39, 0.55)',
                      '&:hover': {
                        borderColor: 'secondary.main',
                        bgcolor: 'rgba(201, 162, 39, 0.14)',
                      },
                    }),
              }
            : variant === 'menu'
              ? {
                  width: '100%',
                  justifyContent: 'flex-start',
                  color: 'primary.main',
                  borderColor: 'rgba(93, 64, 55, 0.35)',
                }
              : {
                  color: 'secondary.light',
                  borderColor: 'rgba(201, 162, 39, 0.55)',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    bgcolor: 'rgba(201, 162, 39, 0.14)',
                  },
                }
        }
      >
        Instalar app
      </Button>

      <Dialog
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3,
              border: '1px solid rgba(93, 64, 55, 0.22)',
              bgcolor: 'background.paper',
            },
          },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <ExLibrisCrest size={38} />
            <Box>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'var(--font-mono)',
                  color: 'secondary.dark',
                  letterSpacing: '0.1em',
                  display: 'block',
                }}
              >
                APLICACIÓN WEB PROGRESIVA
              </Typography>
              <Typography variant="h5" component="span">
                Instalar Léeme Esta
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          {isIos ? (
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
              En Safari (iPhone o iPad), pulsa el botón <strong>Compartir</strong> en la barra del
              navegador y selecciona <strong>«Añadir a pantalla de inicio»</strong>.
            </Typography>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
              Para instalar Léeme Esta como aplicación, abre el menú de tu navegador (o haz clic en
              el ícono de instalación en la barra de direcciones) y elige{' '}
              <strong>«Instalar Léeme Esta»</strong>.
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setHelpOpen(false)} variant="contained" color="primary">
            Entendido
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default InstallPwaButton;
