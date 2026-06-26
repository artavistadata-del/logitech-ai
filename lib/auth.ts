export const AUTH_KEY = 'logitech_portal_auth';

export function setAuth() {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(AUTH_KEY, 'true');
  }
}

export function clearAuth() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(AUTH_KEY);
  }
}

export function isAuthenticated(): boolean {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  }
  return false;
}
