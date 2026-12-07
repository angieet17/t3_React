import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';

const QuickAccessCard = ({ icon, title, description, to }) => {
  const disabled = !to;

  const content = (
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Avatar
        sx={{
          bgcolor: disabled ? 'grey.600' : 'primary.main',
          color: 'common.white',
          width: 56,
          height: 56,
        }}
      >
        {icon}
      </Avatar>
      <Box>
        <Typography
          variant="h6"
          component="h3"
          color={disabled ? 'text.secondary' : 'text.primary'}
        >
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {disabled ? 'Próximamente' : description}
        </Typography>
      </Box>
    </CardContent>
  );

  return (
    <Card sx={{ height: '100%', bgcolor: disabled ? 'grey.100' : 'background.paper' }}>
      {disabled ? (
        content
      ) : (
        <CardActionArea component={Link} to={to} sx={{ height: '100%' }}>
          {content}
        </CardActionArea>
      )}
    </Card>
  );
};

export default QuickAccessCard;