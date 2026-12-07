import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { getCoverUrl } from '../../../shared/services/booksService';

const BookCard = ({ book, priority = false, headingComponent = 'h2' }) => {
  const cover = getCoverUrl(book.cover_i);

  return (
    <Card sx={{ height: '100%' }}>
      {cover ? (
        <CardMedia
          component="img"
          height="260"
          width="200"
          image={cover}
          alt={`Portada de ${book.title}`}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          sx={{ width: '100%', height: 260, objectFit: 'cover' }}
        />
      ) : (
        <Box
          sx={{
            height: 260,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'grey.200',
          }}
        >
          <MenuBookIcon sx={{ fontSize: 64, color: 'grey.500' }} />
        </Box>
      )}

      <CardContent>
        <Typography
          variant="subtitle1"
          component={headingComponent}
          fontWeight={700}
          gutterBottom
        >
          {book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {book.author_name?.[0] ?? 'Autor desconocido'}
        </Typography>
        {book.first_publish_year && (
          <Typography variant="caption" color="text.secondary">
            {book.first_publish_year}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default BookCard;