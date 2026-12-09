import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import InputAdornment from '@mui/material/InputAdornment';
import Pagination from '@mui/material/Pagination';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import BookCard from './BookCard';
import { searchCatalog } from '../../../shared/services/booksService';
import { FiligreeDivider } from '../../../shared/components/EditorialOrnament';

const PAGE_SIZE = 12;
const MAX_PAGES = 20;
const DEFAULT_QUERY = 'subject:fantasy';

const CURATED_TOPICS = [
  { label: 'Fantasía', query: 'subject:fantasy' },
  { label: 'Ciencia ficción', query: 'subject:science_fiction' },
  { label: 'Clásicos', query: 'subject:classics' },
  { label: 'Poesía', query: 'subject:poetry' },
  { label: 'Historia', query: 'subject:history' },
];

const Catalog = () => {
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [books, setBooks] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    searchCatalog({ query: query || DEFAULT_QUERY, page, limit: PAGE_SIZE })
      .then(({ books: fetchedBooks, total: fetchedTotal }) => {
        if (!cancelled) {
          setBooks(fetchedBooks);
          setTotal(fetchedTotal);
          setError(null);
        }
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
  }, [query, page]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setPage(1);
    setQuery(inputValue.trim());
  };

  const handleTopicClick = (topicQuery) => {
    setLoading(true);
    setError(null);
    setInputValue('');
    setPage(1);
    setQuery(topicQuery);
  };

  const handlePageChange = (event, value) => {
    setLoading(true);
    setError(null);
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeQuery = query || DEFAULT_QUERY;
  const pageCount = Math.min(Math.ceil(total / PAGE_SIZE), MAX_PAGES);

  return (
    <Box>
      {/* Cabecera editorial */}
      <Box
        sx={{
          bgcolor: '#f3ece1',
          borderBottom: '1px solid rgba(93, 64, 55, 0.16)',
          py: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="caption"
            sx={{
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.16em',
              color: 'secondary.dark',
              display: 'block',
              mb: 0.75,
            }}
          >
            ÍNDICE GENERAL · OPEN LIBRARY
          </Typography>

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'flex-end' }}
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography variant="h2" component="h1">
                Catálogo de ediciones
              </Typography>
              <FiligreeDivider maxWidth={170} sx={{ mt: 1.25 }} />
            </Box>

            {!loading && total > 0 && (
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'var(--font-mono)',
                  color: 'text.secondary',
                }}
              >
                {total.toLocaleString('es-ES')} VOLÚMENES INDEXADOS
              </Typography>
            )}
          </Stack>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <TextField
                fullWidth
                label="Buscar por título, tema o autor"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="primary" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{ px: 4, minWidth: { sm: 148 } }}
              >
                Buscar
              </Button>
            </Stack>
          </Box>

          {/* Filtros rápidos de colección */}
          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 2.25 }}>
            {CURATED_TOPICS.map((topic) => {
              const selected = activeQuery === topic.query;
              return (
                <Chip
                  key={topic.query}
                  label={topic.label}
                  onClick={() => handleTopicClick(topic.query)}
                  variant={selected ? 'filled' : 'outlined'}
                  sx={{
                    bgcolor: selected ? 'primary.main' : 'background.paper',
                    color: selected ? 'secondary.light' : 'primary.main',
                    borderColor: selected ? 'primary.main' : 'rgba(93, 64, 55, 0.25)',
                    fontWeight: selected ? 700 : 500,
                    '&:hover': {
                      bgcolor: selected ? 'primary.dark' : 'rgba(201, 162, 39, 0.14)',
                    },
                  }}
                />
              );
            })}
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {loading && (
          <Grid container spacing={3}>
            {Array.from({ length: 8 }).map((_, index) => (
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

        {!loading && !error && books.length === 0 && (
          <Alert severity="info">No encontramos libros con esa búsqueda.</Alert>
        )}

        {!loading && !error && books.length > 0 && (
          <Grid container spacing={3}>
            {books.map((book, index) => (
              <Grid key={book.key} size={{ xs: 12, sm: 6, md: 3 }}>
                <BookCard book={book} priority={index === 0} />
              </Grid>
            ))}
          </Grid>
        )}

        {pageCount > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={handlePageChange}
              color="primary"
              size="large"
            />
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Catalog;
