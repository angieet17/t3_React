import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getUsers } from '../../../shared/services/usersService';
import { clearSession, getSession } from '../../../shared/services/session';

const roleColor = {
  Admin: 'primary',
  Editor: 'secondary',
  Lector: 'default',
};

const UsersAdmin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const session = getSession();
  const isAdmin = session?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;

    let cancelled = false;

    getUsers()
      .then((data) => {
        if (!cancelled) setUsers(data);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401) {
          // Token vencido o inválido: se cierra la sesión y se vuelve al login
          clearSession();
          navigate('/login');
        } else {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isAdmin, navigate]);

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button
        component={Link}
        to="/admin"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
      >
        Volver al panel
      </Button>

      <Typography variant="h3" component="h1" gutterBottom>
        Usuarios
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Personas registradas, con sus proyectos, roles y horas asignadas.
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Correo</TableCell>
                <TableCell>Proyectos asignados</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id_user} hover>
                  <TableCell>{user.id_user}</TableCell>
                  <TableCell>{user.name_user}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    {user.assignments.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
                        Sin asignaciones
                      </Typography>
                    ) : (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {user.assignments.map((a) => (
                          <Chip
                            key={a.project}
                            label={`${a.project} · ${a.role} · ${a.hours} h`}
                            color={roleColor[a.role] ?? 'default'}
                            size="small"
                          />
                        ))}
                      </Box>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default UsersAdmin;