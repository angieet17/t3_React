import { getToken } from './session';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function apiGet(path) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error || 'Error al consultar el servidor');
    error.status = response.status;
    throw error;
  }

  return data;
}