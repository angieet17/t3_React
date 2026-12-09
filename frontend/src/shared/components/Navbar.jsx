import * as React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import LoginIcon from '@mui/icons-material/Login';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import logo from '../../assets/logo.webp';
import { clearSession, getSession } from '../services/session';
import InstallPwaButton from './InstallPwaButton';

const pages = [
  { label: 'Catálogo', path: '/catalogo' },
  { label: 'Autores', path: '/autores' },
  { label: 'Contacto', path: '/contacto' },
];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const user = getSession();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleGoToPanel = () => {
    handleCloseUserMenu();
    navigate(user.role === 'admin' ? '/admin' : '/user');
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    clearSession();
    navigate('/');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'primary.main',
        backgroundImage:
          'linear-gradient(180deg, rgba(61,40,34,0.35) 0%, rgba(93,64,55,0) 100%)',
        borderBottom: '2px solid',
        borderColor: 'secondary.main',
        boxShadow: '0 6px 24px rgba(36, 25, 21, 0.14)',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 }, gap: 1 }}>
          {/* Logo para escritorio */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              mr: 3,
              pr: 3,
              borderRight: '1px solid rgba(201, 162, 39, 0.28)',
              transition: 'opacity 180ms ease',
              '&:hover': { opacity: 0.9 },
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="Logo de la Biblioteca Léeme Esta"
              width={132}
              height={44}
              sx={{ width: 132, height: 44, objectFit: 'contain' }}
            />
          </Box>

          {/* Menú para dispositivos móviles */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              color="inherit"
              aria-label="Abrir menú de navegación"
              onClick={handleOpenNavMenu}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1,
                    minWidth: 200,
                    bgcolor: 'background.paper',
                    border: '1px solid rgba(93, 64, 55, 0.18)',
                  },
                },
              }}
            >
              {pages.map((page) => {
                const active = pathname === page.path;
                return (
                  <MenuItem
                    key={page.label}
                    component={Link}
                    to={page.path}
                    onClick={handleCloseNavMenu}
                    selected={active}
                  >
                    <Typography fontWeight={active ? 700 : 500}>{page.label}</Typography>
                  </MenuItem>
                );
              })}
              <Divider sx={{ my: 0.5 }} />
              <Box sx={{ px: 1.5, py: 0.75 }}>
                <InstallPwaButton variant="menu" />
              </Box>
            </Menu>
          </Box>

          {/* Logo para móviles */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: { xs: 'flex', md: 'none' },
              alignItems: 'center',
              flexGrow: 1,
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="Logo de la Biblioteca Léeme Esta"
              width={114}
              height={38}
              sx={{ width: 114, height: 38, objectFit: 'contain' }}
            />
          </Box>

          {/* Menú para escritorio */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {pages.map((page) => {
              const active = pathname === page.path;
              return (
                <Button
                  key={page.label}
                  component={Link}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                  sx={{
                    px: 2,
                    py: 1,
                    color: active ? 'secondary.light' : 'primary.contrastText',
                    fontWeight: active ? 700 : 500,
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: 16,
                      right: 16,
                      bottom: 4,
                      height: '2px',
                      bgcolor: 'secondary.main',
                      transform: active ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'center',
                      transition: 'transform 220ms ease',
                    },
                    '&:hover': {
                      bgcolor: 'rgba(250, 246, 240, 0.08)',
                      '&::after': { transform: 'scaleX(1)' },
                    },
                  }}
                >
                  {page.label}
                </Button>
              );
            })}
          </Box>

          {/* Menú de usuario e instalación PWA */}
          <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              <InstallPwaButton variant="navbar" />
            </Box>
            {user ? (
              <>
                <Chip
                  size="small"
                  icon={
                    user.role === 'admin' ? (
                      <AdminPanelSettingsOutlinedIcon sx={{ fontSize: 16 }} />
                    ) : (
                      <MenuBookOutlinedIcon sx={{ fontSize: 16 }} />
                    )
                  }
                  label={user.role === 'admin' ? 'Administrador' : 'Lector'}
                  onClick={handleGoToPanel}
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    bgcolor: 'rgba(201, 162, 39, 0.16)',
                    color: 'secondary.light',
                    border: '1px solid rgba(201, 162, 39, 0.45)',
                    '& .MuiChip-icon': { color: 'secondary.light' },
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'rgba(201, 162, 39, 0.26)' },
                  }}
                />
                <Tooltip title={`${user.name_user} (${user.role === 'admin' ? 'Admin' : 'Usuario'})`}>
                  <IconButton
                    aria-label={`Menú de usuario: ${user.name_user}`}
                    aria-expanded={Boolean(anchorElUser)}
                    onClick={handleOpenUserMenu}
                    sx={{
                      p: 0.35,
                      border: '1.5px solid rgba(201, 162, 39, 0.65)',
                    }}
                  >
                    <Avatar
                      alt={user.name_user}
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: 'secondary.main',
                        color: 'primary.dark',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '1.2rem',
                      }}
                    >
                      {user.name_user[0]?.toUpperCase()}
                    </Avatar>
                  </IconButton>
                </Tooltip>

                <Menu
                  sx={{ mt: '48px' }}
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  slotProps={{
                    paper: {
                      sx: {
                        minWidth: 210,
                        border: '1px solid rgba(93, 64, 55, 0.18)',
                      },
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1.25 }}>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {user.name_user}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.role === 'admin' ? 'Acceso Administrador' : 'Acceso Lector'}
                    </Typography>
                  </Box>
                  <Divider />
                  <MenuItem onClick={handleGoToPanel}>
                    <Typography variant="body2" fontWeight={600}>
                      {user.role === 'admin' ? 'Panel de administración' : 'Mi panel de lectura'}
                    </Typography>
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <Typography variant="body2" color="error.main">
                      Cerrar sesión
                    </Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                component={Link}
                to="/login"
                variant="outlined"
                startIcon={<LoginIcon sx={{ fontSize: 18 }} />}
                sx={{
                  color: 'secondary.light',
                  borderColor: 'rgba(201, 162, 39, 0.65)',
                  px: 2,
                  '&:hover': {
                    borderColor: 'secondary.main',
                    bgcolor: 'rgba(201, 162, 39, 0.14)',
                  },
                }}
              >
                Iniciar sesión
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBar;
