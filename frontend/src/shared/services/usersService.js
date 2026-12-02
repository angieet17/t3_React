import { apiGet } from './api';

// La API devuelve una fila por cada asignación de cada usuario.
// Aquí las agrupamos para tener un objeto por usuario.
export async function getUsers() {
  const rows = await apiGet('/api/usuarios');
  const users = new Map();

  rows.forEach((row) => {
    if (!users.has(row.id_user)) {
      users.set(row.id_user, {
        id_user: row.id_user,
        name_user: row.name_user,
        email: row.email,
        assignments: [],
      });
    }

    if (row.name_project) {
      users.get(row.id_user).assignments.push({
        project: row.name_project,
        role: row.name_role,
        hours: row.assigned_hours,
      });
    }
  });

  return [...users.values()];
}