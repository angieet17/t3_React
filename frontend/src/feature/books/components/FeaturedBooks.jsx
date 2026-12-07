import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import BookCard from './BookCard';
import { searchBooks } from '../../../shared/services/booksService';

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
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Libros destacados
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      <Grid container spacing={3}>
        {books.map((book) => (
          <Grid key={book.key} size={{ xs: 12, sm: 6, md: 3 }}>
            <BookCard book={book} headingComponent="h3" />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default FeaturedBooks;