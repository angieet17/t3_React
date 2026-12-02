import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { pool } from './db.js';

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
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

    res.json({
      id_user: user.id_user,
      name_user: user.name_user,
      email: user.email,
      role: isAdmin ? 'admin' : 'user',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});