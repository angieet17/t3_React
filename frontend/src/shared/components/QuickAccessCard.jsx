import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';

const QuickAccessCard = ({ icon, title, description, to }) => {
  const content = (
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
        {icon}
      </Avatar>
      <Box>
        <Typography variant="h6" component="h3">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {to ? description : 'Próximamente'}
        </Typography>
      </Box>
    </CardContent>
  );

  return (
    <Card sx={{ height: '100%', opacity: to ? 1 : 0.6 }}>
      {to ? (
        <CardActionArea component={Link} to={to} sx={{ height: '100%' }}>
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  );
};

export default QuickAccessCard;