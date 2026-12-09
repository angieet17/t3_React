import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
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
import { FiligreeDivider } from '../../../shared/components/EditorialOrnament';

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

  const totalAssignments = users.reduce((acc, u) => acc + u.assignments.length, 0);
  const totalHours = users.reduce(
    (acc, u) => acc + u.assignments.reduce((sum, a) => sum + (Number(a.hours) || 0), 0),
    0
  );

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
          <Button
            component={Link}
            to="/admin"
            startIcon={<ArrowBackIcon />}
            sx={{ mb: 2 }}
          >
            Volver al panel
          </Button>

          <Typography
            variant="caption"
            sx={{
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.16em',
              color: 'secondary.dark',
              display: 'block',
            }}
          >
            REGISTRO ADMINISTRATIVO
          </Typography>
          <Typography variant="h2" component="h1">
            Usuarios y asignaciones
          </Typography>
          <FiligreeDivider maxWidth={180} sx={{ my: 1.5 }} />
          <Typography color="text.secondary">
            Personas registradas, con sus proyectos, roles y horas asignadas.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        )}

        {error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && (
          <>
            <Grid container spacing={2.5} sx={{ mb: 4 }}>
              {[
                { label: 'USUARIOS REGISTRADOS', value: users.length },
                { label: 'ASIGNACIONES ACTIVAS', value: totalAssignments },
                { label: 'HORAS TOTALES', value: `${totalHours} h` },
              ].map((stat) => (
                <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: 2.5,
                      border: '1px solid rgba(93, 64, 55, 0.16)',
                      borderTop: '3px solid #c9a227',
                      bgcolor: 'background.paper',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'var(--font-mono)',
                        color: 'secondary.dark',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {stat.label}
                    </Typography>
                    <Typography variant="h3" sx={{ mt: 0.5, color: 'primary.main' }}>
                      {stat.value}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            <TableContainer
              component={Paper}
              elevation={0}
              sx={{
                borderRadius: 2.5,
                border: '1px solid rgba(93, 64, 55, 0.18)',
                boxShadow: '0 10px 28px rgba(61, 40, 34, 0.08)',
              }}
            >
              <Table>
                <TableHead>
                  <TableRow
                    sx={{
                      bgcolor: 'primary.main',
                      borderBottom: '2px solid #c9a227',
                    }}
                  >
                    {['ID', 'Nombre', 'Correo', 'Proyectos asignados'].map((header) => (
                      <TableCell
                        key={header}
                        sx={{
                          color: 'primary.contrastText',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.78rem',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                        }}
                      >
                        {header}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow
                      key={user.id_user}
                      hover
                      sx={{
                        '&:hover': { bgcolor: 'rgba(201, 162, 39, 0.07)' },
                      }}
                    >
                      <TableCell sx={{ fontFamily: 'var(--font-mono)', color: 'text.secondary' }}>
                        #{user.id_user}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{user.name_user}</TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>{user.email}</TableCell>
                      <TableCell>
                        {user.assignments.length === 0 ? (
                          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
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
          </>
        )}
      </Container>
    </Box>
  );
};

export default UsersAdmin;
