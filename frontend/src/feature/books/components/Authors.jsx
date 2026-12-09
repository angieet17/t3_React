import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import InputAdornment from '@mui/material/InputAdornment';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import BookCard from '../../books/components/BookCard';
import { searchCatalog } from '../../../shared/services/booksService';
import { FiligreeDivider } from '../../../shared/components/EditorialOrnament';

const FEATURED_AUTHORS = [
  {
    name: 'Gabriel García Márquez',
    era: '1927 – 2014',
    note: 'Realismo mágico y memoria latinoamericana.',
  },
  {
    name: 'Jorge Luis Borges',
    era: '1899 – 1986',
    note: 'Laberintos, espejos y bibliotecas infinitas.',
  },
  {
    name: 'Isabel Allende',
    era: '1942 –',
    note: 'Sagas familiares con pulso histórico y poético.',
  },
  {
    name: 'Ursula K. Le Guin',
    era: '1929 – 2018',
    note: 'Mundos especulativos con hondura filosófica.',
  },
  {
    name: 'Julio Cortázar',
    era: '1914 – 1984',
    note: 'Narrativa lúdica, fantástica y vanguardista.',
  },
  {
    name: 'Mary Shelley',
    era: '1797 – 1851',
    note: 'Pionera del gótico romántico y la ciencia ficción.',
  },
];

const Authors = () => {
  const [selectedAuthor, setSelectedAuthor] = useState(FEATURED_AUTHORS[0].name);
  const [searchInput, setSearchInput] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    searchCatalog({ query: `author:"${selectedAuthor}"`, page: 1, limit: 8 })
      .then(({ books: fetched }) => {
        if (!cancelled) {
          setBooks(fetched);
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
  }, [selectedAuthor]);

  const handleSelectAuthor = (name) => {
    setLoading(true);
    setError(null);
    setSelectedAuthor(name);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const cleaned = searchInput.trim();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setSelectedAuthor(cleaned);
  };

  return (
    <Box>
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
            GALERÍA LITERARIA · AUTORES
          </Typography>
          <Typography variant="h2" component="h1">
            Voces que habitan la sala
          </Typography>
          <FiligreeDivider maxWidth={180} sx={{ my: 1.5 }} />
          <Typography color="text.secondary" sx={{ maxWidth: 620, mb: 3 }}>
            Elige un autor de la colección curada o busca directamente por nombre para explorar sus
            ediciones disponibles.
          </Typography>

          <Box component="form" onSubmit={handleSearch} sx={{ maxWidth: 560 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <TextField
                fullWidth
                label="Buscar autor (ej. Cervantes, Austen...)"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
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
              <Button type="submit" variant="contained" size="large" sx={{ px: 3.5 }}>
                Consultar
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Grid container spacing={2.5} sx={{ mb: 5 }}>
          {FEATURED_AUTHORS.map((author) => {
            const active = selectedAuthor === author.name;
            return (
              <Grid key={author.name} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  sx={{
                    height: '100%',
                    borderColor: active ? 'secondary.main' : 'rgba(93, 64, 55, 0.16)',
                    bgcolor: active ? 'primary.main' : 'background.paper',
                    color: active ? 'primary.contrastText' : 'text.primary',
                    transition: 'transform 200ms ease, box-shadow 200ms ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 12px 26px rgba(61, 40, 34, 0.12)',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => handleSelectAuthor(author.name)}
                    sx={{ height: '100%', alignItems: 'flex-start' }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: 'var(--font-mono)',
                          color: active ? 'secondary.light' : 'secondary.dark',
                        }}
                      >
                        {author.era}
                      </Typography>
                      <Typography variant="h5" component="h2" sx={{ mt: 0.4, mb: 0.6 }}>
                        {author.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: active ? 'rgba(250, 246, 240, 0.84)' : 'text.secondary',
                        }}
                      >
                        {author.note}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Typography
          variant="caption"
          sx={{
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.14em',
            color: 'secondary.dark',
            display: 'block',
          }}
        >
          OBRAS EN CATÁLOGO
        </Typography>
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
          Ediciones de {selectedAuthor}
        </Typography>

        {loading && (
          <Grid container spacing={3}>
            {Array.from({ length: 4 }).map((_, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                <Skeleton
                  variant="rounded"
                  height={330}
                  sx={{ bgcolor: 'rgba(93, 64, 55, 0.08)', borderRadius: 2.5 }}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && books.length === 0 && (
          <Alert severity="info">No encontramos ediciones registradas para ese autor.</Alert>
        )}

        {!loading && !error && books.length > 0 && (
          <Grid container spacing={3}>
            {books.map((book) => (
              <Grid key={book.key} size={{ xs: 12, sm: 6, md: 3 }}>
                <BookCard book={book} headingComponent="h3" />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Authors;
