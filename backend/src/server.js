import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from './db.js';
import { requireAuth, requireAdmin } from './middleware/auth.js';

if (!process.env.JWT_SECRET) {
  console.error('Falta la variable de entorno JWT_SECRET');
  process.exit(1);
}

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

function buildSession(user, role) {
  const token = jwt.sign(
    { id_user: user.id_user, role },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return {
    id_user: user.id_user,
    name_user: user.name_user,
    email: user.email,
    role,
    token,
  };
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/login', async (req, res) => {
  const { password } = req.body;
  const email = req.body.email?.trim().toLowerCase();
  const requestedRole = req.body.role?.trim().toLowerCase();

  if (!email || !password) {
    return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
  }

  if (requestedRole && requestedRole !== 'user' && requestedRole !== 'admin') {
    return res.status(400).json({ error: 'El rol seleccionado no es válido' });
  }

  try {
    const { rows } = await pool.query(
      'SELECT id_user, name_user, email, password FROM "user" WHERE email = $1',
      [email]
    );
    const user = rows[0];

    const passwordOk = user && (await bcrypt.compare(password, user.password));
    if (!passwordOk) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    }

    const { rows: roles } = await pool.query(
      `SELECT r.name_role
       FROM assignment a
       JOIN role r ON r.id_role = a.id_role
       WHERE a.id_user = $1`,
      [user.id_user]
    );

    const isAdmin = roles.some((r) => r.name_role === 'Admin');
    const actualRole = isAdmin ? 'admin' : 'user';

    if (requestedRole && requestedRole !== actualRole) {
      const message =
        requestedRole === 'admin'
          ? 'Verificación de rol fallida: tu cuenta corresponde a Usuario y no tiene permisos de Administrador.'
          : 'Verificación de rol fallida: tu cuenta es de Administrador. Selecciona el rol Administrador para ingresar.';
      return res.status(403).json({ error: message });
    }

    res.json(buildSession(user, actualRole));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

app.post('/api/register', async (req, res) => {
  const name = req.body.name?.trim();
  const email = req.body.email?.trim().toLowerCase();
  const { password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nombre, correo y contraseña son obligatorios' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'El correo no es válido' });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(
      `INSERT INTO "user" (name_user, email, password)
       VALUES ($1, $2, $3)
       RETURNING id_user, name_user, email`,
      [name, email, hash]
    );

    // Quien se registra no tiene asignaciones, así que entra con rol 'user'
    res.status(201).json(buildSession(rows[0], 'user'));
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Ese correo ya está registrado' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

app.get('/api/usuarios', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT u.id_user, u.name_user, u.email,
              p.name_project, r.name_role, a.assigned_hours
       FROM "user" u
       LEFT JOIN assignment a ON a.id_user = u.id_user
       LEFT JOIN project p ON p.id_project = a.id_project
       LEFT JOIN role r ON r.id_role = a.id_role
       ORDER BY u.id_user, p.name_project`
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al consultar la base de datos' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});