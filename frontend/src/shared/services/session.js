const KEY = 'biblioteca_user';

export function saveSession(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function getSession() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(KEY);
}
export function getToken() {
  return getSession()?.token ?? null;
}