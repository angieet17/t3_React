import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { getCoverUrl } from '../../../shared/services/booksService';
import { FiligreeDivider } from '../../../shared/components/EditorialOrnament';

const BookCard = ({ book, priority = false, headingComponent = 'h2' }) => {
  const [open, setOpen] = useState(false);
  const cover = getCoverUrl(book.cover_i, 'M');
  const largeCover = getCoverUrl(book.cover_i, 'L');
  const author = book.author_name?.[0] ?? 'Autor desconocido';

  return (
    <>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 2.5,
          overflow: 'hidden',
          transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease, border-color 240ms ease',
          '&:hover': {
            transform: 'translateY(-6px)',
            borderColor: 'secondary.main',
            boxShadow: '0 18px 36px rgba(61, 40, 34, 0.14)',
            '& .book-cover-img': {
              transform: 'scale(1.03)',
            },
          },
        }}
      >
        <CardActionArea
          onClick={() => setOpen(true)}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            justifyContent: 'flex-start',
          }}
        >
          {/* Marco de exhibición tipo vitrina */}
          <Box
            sx={{
              position: 'relative',
              p: 2,
              pb: 1.5,
              bgcolor: '#f3ece1',
              borderBottom: '1px solid rgba(93, 64, 55, 0.12)',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {book.first_publish_year && (
              <Chip
                label={book.first_publish_year}
                size="small"
                sx={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  zIndex: 2,
                  height: 22,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  bgcolor: 'rgba(61, 40, 34, 0.88)',
                  color: 'secondary.light',
                  border: '1px solid rgba(201, 162, 39, 0.45)',
                }}
              />
            )}

            <Box
              sx={{
                position: 'relative',
                width: '100%',
                maxWidth: 168,
                height: 236,
                borderRadius: '3px 8px 8px 3px',
                overflow: 'hidden',
                boxShadow: '6px 10px 20px rgba(36, 25, 21, 0.22)',
                bgcolor: 'primary.main',
              }}
            >
              {cover ? (
                <CardMedia
                  component="img"
                  image={cover}
                  alt={`Portada de ${book.title}`}
                  loading={priority ? 'eager' : 'lazy'}
                  fetchPriority={priority ? 'high' : 'auto'}
                  className="book-cover-img"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 340ms ease',
                  }}
                />
              ) : (
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    backgroundImage:
                      'linear-gradient(145deg, #5d4037 0%, #3d2822 100%)',
                  }}
                >
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      border: '1px solid rgba(201, 162, 39, 0.48)',
                      borderRadius: 1,
                      p: 1.5,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                    }}
                  >
                    <MenuBookIcon sx={{ fontSize: 34, color: 'secondary.light' }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        lineHeight: 1.2,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {book.title}
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Sombra física de lomo del libro */}
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(90deg, rgba(24,14,10,0.34) 0%, rgba(255,255,255,0.12) 7%, transparent 16%)',
                  pointerEvents: 'none',
                }}
              />
            </Box>
          </Box>

          <CardContent sx={{ flex: 1, p: 2.25, display: 'flex', flexDirection: 'column' }}>
            <Typography
              variant="h6"
              component={headingComponent}
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.22rem',
                lineHeight: 1.22,
                mb: 0.75,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {book.title}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 'auto',
                fontSize: '0.86rem',
                fontStyle: 'italic',
              }}
            >
              {author}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>

      {/* Ficha bibliográfica al hacer clic */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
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
        <DialogContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems={{ xs: 'center', sm: 'flex-start' }}>
            {largeCover ? (
              <Box
                component="img"
                src={largeCover}
                alt={`Portada de ${book.title}`}
                sx={{
                  width: 150,
                  height: 220,
                  objectFit: 'cover',
                  borderRadius: '4px 10px 10px 4px',
                  boxShadow: '6px 12px 24px rgba(36, 25, 21, 0.24)',
                  flexShrink: 0,
                }}
              />
            ) : (
              <Box
                sx={{
                  width: 150,
                  height: 220,
                  borderRadius: '4px 10px 10px 4px',
                  bgcolor: 'primary.main',
                  color: 'secondary.light',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <MenuBookIcon sx={{ fontSize: 52 }} />
              </Box>
            )}

            <Box sx={{ flex: 1 }}>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.12em',
                  color: 'secondary.dark',
                }}
              >
                FICHA BIBLIOGRÁFICA
              </Typography>
              <Typography variant="h4" component="h2" sx={{ mt: 0.5, mb: 1, lineHeight: 1.12 }}>
                {book.title}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ fontStyle: 'italic', mb: 2 }}>
                {author}
              </Typography>
              <FiligreeDivider maxWidth={140} sx={{ mb: 2 }} />
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                {book.first_publish_year && (
                  <Chip
                    size="small"
                    label={`Primera edición: ${book.first_publish_year}`}
                    sx={{ bgcolor: '#f3ece1', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}
                  />
                )}
                <Chip
                  size="small"
                  label="Archivo Open Library"
                  sx={{ bgcolor: 'rgba(201, 162, 39, 0.16)', color: 'primary.dark' }}
                />
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, justifyContent: 'space-between' }}>
          <Button onClick={() => setOpen(false)} color="primary">
            Cerrar ficha
          </Button>
          {book.key && (
            <Button
              variant="contained"
              color="primary"
              endIcon={<OpenInNewIcon fontSize="small" />}
              href={`https://openlibrary.org${book.key}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en Open Library
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BookCard;
