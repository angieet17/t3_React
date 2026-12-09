import Box from '@mui/material/Box';

/**
 * Emblema geométrico tipo Ex Libris con libro abierto y estrella de cuatro puntas.
 */
export const ExLibrisCrest = ({ size = 64, color = '#c9a227', sx }) => (
  <Box
    component="svg"
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    sx={{ width: size, height: size, display: 'block', ...sx }}
  >
    <circle cx="40" cy="40" r="37" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
    <circle
      cx="40"
      cy="40"
      r="32"
      stroke={color}
      strokeWidth="0.8"
      strokeDasharray="2.5 3.5"
      strokeOpacity="0.55"
    />
    {/* Libro abierto */}
    <path
      d="M19 50.5C25 47.5 33.5 48 40 53C46.5 48 55 47.5 61 50.5V31.5C55 28.5 46.5 29 40 34C33.5 29 25 28.5 19 31.5V50.5Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M40 34V53" stroke={color} strokeWidth="1.3" />
    {/* Estrella editorial superior */}
    <path
      d="M40 13L42.2 19.8L49 22L42.2 24.2L40 31L37.8 24.2L31 22L37.8 19.8L40 13Z"
      fill={color}
      fillOpacity="0.9"
    />
    <circle cx="24" cy="21" r="1.4" fill={color} fillOpacity="0.7" />
    <circle cx="56" cy="21" r="1.4" fill={color} fillOpacity="0.7" />
  </Box>
);

/**
 * Separador tipográfico clásico con estrella central y filetes dorados.
 */
export const FiligreeDivider = ({ color = '#c9a227', maxWidth = 240, sx }) => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 1.5,
      width: '100%',
      maxWidth,
      ...sx,
    }}
    aria-hidden="true"
  >
    <Box sx={{ flex: 1, height: '1px', bgcolor: color, opacity: 0.45 }} />
    <Box
      component="svg"
      viewBox="0 0 20 20"
      fill="none"
      sx={{ width: 14, height: 14, flexShrink: 0 }}
    >
      <path
        d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z"
        fill={color}
      />
    </Box>
    <Box sx={{ flex: 1, height: '1px', bgcolor: color, opacity: 0.45 }} />
  </Box>
);
