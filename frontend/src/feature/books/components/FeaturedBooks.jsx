import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BookCard from './BookCard';
import { searchBooks } from '../../../shared/services/booksService';
import { FiligreeDivider } from '../../../shared/components/EditorialOrnament';

const FeaturedBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    searchBooks('subject:fantasy', 8)
      .then((docs) => {
        if (!cancelled) setBooks(docs);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.16em',
              color: 'secondary.dark',
              display: 'block',
              mb: 0.5,
            }}
          >
            CURADURÍA · FOLIO Nº 01
          </Typography>
          <Typography variant="h3" component="h2">
            Libros destacados
          </Typography>
          <FiligreeDivider maxWidth={160} sx={{ mt: 1.25 }} />
        </Box>

        <Button
          component={Link}
          to="/catalogo"
          endIcon={<ArrowForwardIcon />}
          sx={{ color: 'primary.main', fontWeight: 700 }}
        >
          Explorar catálogo completo
        </Button>
      </Stack>

      {loading && (
        <Grid container spacing={3}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
              <Skeleton
                variant="rounded"
                height={340}
                sx={{ bgcolor: 'rgba(93, 64, 55, 0.08)', borderRadius: 2.5 }}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && (
        <Grid container spacing={3}>
          {books.map((book) => (
            <Grid key={book.key} size={{ xs: 12, sm: 6, md: 3 }}>
              <BookCard book={book} headingComponent="h3" />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default FeaturedBooks;
