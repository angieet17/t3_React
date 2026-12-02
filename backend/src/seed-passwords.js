import bcrypt from 'bcryptjs';
import { pool } from './db.js';

const PASSWORD = 'biblioteca123';

const hash = await bcrypt.hash(PASSWORD, 10);

await pool.query('UPDATE "user" SET password = $1', [hash]);

console.log('Contraseñas actualizadas');
await pool.end();