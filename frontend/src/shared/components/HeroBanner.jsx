import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

const HeroBanner = ({ title, subtitle, children }) => {
  return (
    <Box
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h3" component="h1" gutterBottom>
          {title}
        </Typography>
        <Typography
          component="p"
          variant="h6"
          sx={{ mb: children ? 4 : 0, opacity: 0.9 }}
        >
          {subtitle}
        </Typography>
        {children}
      </Container>
    </Box>
  );
};

export default HeroBanner;