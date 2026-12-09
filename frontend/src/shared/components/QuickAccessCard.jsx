import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';

const QuickAccessCard = ({ icon, title, description, to, folio }) => {
  const disabled = !to;

  const content = (
    <CardContent
      sx={{
        p: 3,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 2.25,
        position: 'relative',
      }}
    >
      <Avatar
        sx={{
          bgcolor: disabled ? 'rgba(93, 64, 55, 0.10)' : 'primary.main',
          color: disabled ? 'primary.main' : 'secondary.light',
          border: '1px solid',
          borderColor: disabled ? 'rgba(93, 64, 55, 0.2)' : 'secondary.main',
          width: 54,
          height: 54,
          flexShrink: 0,
        }}
      >
        {icon}
      </Avatar>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            mb: 0.5,
          }}
        >
          {folio && (
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'var(--font-mono)',
                color: 'secondary.dark',
                letterSpacing: '0.1em',
              }}
            >
              {folio}
            </Typography>
          )}
          {disabled ? (
            <Chip
              label="Próximamente"
              size="small"
              variant="outlined"
              sx={{
                height: 22,
                fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                borderColor: 'rgba(93, 64, 55, 0.28)',
                color: 'text.secondary',
              }}
            />
          ) : (
            <ArrowForwardIcon
              sx={{
                fontSize: 18,
                color: 'secondary.dark',
                transition: 'transform 180ms ease',
              }}
              className="quick-card-arrow"
            />
          )}
        </Box>

        <Typography
          variant="h5"
          component="h3"
          color={disabled ? 'text.secondary' : 'text.primary'}
          sx={{ mb: 0.4, lineHeight: 1.2 }}
        >
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
          {description}
        </Typography>
      </Box>
    </CardContent>
  );

  return (
    <Card
      sx={{
        height: '100%',
        bgcolor: disabled ? 'rgba(243, 236, 225, 0.65)' : 'background.paper',
        borderStyle: disabled ? 'dashed' : 'solid',
        borderColor: disabled ? 'rgba(93, 64, 55, 0.22)' : 'rgba(93, 64, 55, 0.16)',
        transition: 'transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease',
        ...(!disabled && {
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: 'secondary.main',
            boxShadow: '0 14px 30px rgba(61, 40, 34, 0.11)',
            '& .quick-card-arrow': {
              transform: 'translateX(4px)',
            },
          },
        }),
      }}
    >
      {disabled ? (
        content
      ) : (
        <CardActionArea component={Link} to={to} sx={{ height: '100%', alignItems: 'stretch' }}>
          {content}
        </CardActionArea>
      )}
    </Card>
  );
};

export default QuickAccessCard;
