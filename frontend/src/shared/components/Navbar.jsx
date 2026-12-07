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
import logo from '../../assets/logo.webp';
import { clearSession, getSession } from '../services/session';

const pages = [
  { label: 'Catálogo', path: '/catalogo' },
  { label: 'Autores', path: '/autores' },
  { label: 'Contacto', path: '/contacto' },
];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const navigate = useNavigate();

  // Llamar a useLocation hace que el Navbar se vuelva a dibujar en cada
  // cambio de página, y así lee la sesión actualizada (login o logout).
  useLocation();
  const user = getSession();

  // Abrir menú de navegación
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  // Abrir menú de usuario
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  // Cerrar menú de navegación
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  // Cerrar menú de usuario
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  // Ir al panel según el rol
  const handleGoToPanel = () => {
    handleCloseUserMenu();
    navigate(user.role === 'admin' ? '/admin' : '/user');
  };

  // Cerrar sesión
  const handleLogout = () => {
    handleCloseUserMenu();
    clearSession();
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>

          {/* Logo para escritorio */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              mr: 2,
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="Logo de la Biblioteca"
              width={120}
              height={40}
              sx={{ width: 120, height: 40 }}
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
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.label}
                  component={Link}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                >
                  <Typography>{page.label}</Typography>
                </MenuItem>
              ))}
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
              alt="Logo de la Biblioteca"
              width={108}
              height={36}
              sx={{ width: 108, height: 36 }}
            />
          </Box>

          {/* Menú para escritorio */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => (
              <Button
                key={page.label}
                component={Link}
                to={page.path}
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: 'white', display: 'block' }}
              >
                {page.label}
              </Button>
            ))}
          </Box>

          {/* Menú de usuario */}
          <Box sx={{ flexGrow: 0 }}>
            {user ? (
              <>
                <Tooltip title={user.name_user}>
                  <IconButton
                    aria-label={`Menú de usuario: ${user.name_user}`}
                    aria-expanded={Boolean(anchorElUser)}
                    onClick={handleOpenUserMenu}
                    sx={{ p: 0 }}
                  >
                    <Avatar
                      alt={user.name_user}
                      sx={{ bgcolor: 'secondary.main', color: 'text.primary' }}
                    >
                      {user.name_user[0]}
                    </Avatar>
                  </IconButton>
                </Tooltip>

                <Menu
                  sx={{ mt: '45px' }}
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
                >
                  <MenuItem onClick={handleGoToPanel}>
                    <Typography>
                      {user.role === 'admin' ? 'Panel de administración' : 'Mi panel'}
                    </Typography>
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <Typography>Cerrar sesión</Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button color="inherit" component={Link} to="/login">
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