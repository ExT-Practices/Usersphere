const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '');

export async function api(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = localStorage.getItem('usersphere_token');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Cannot reach the UserSphere API at ${API_URL}. ` +
        `Open ${API_URL}/api/health in your browser: if it does not show {"status":"ok"}, start the backend (npm run dev in the backend folder) and check MySQL settings in .env.`
      );
    }
    throw error;
  }
  let result = {};
  try {
    result = await response.json();
  } catch {
    if (response.ok) throw new Error('The server returned an unreadable response.');
  }
  if (!response.ok) {
    const error = new Error(result.error || 'The request could not be completed.');
    error.status = response.status;
    throw error;
  }
  return result;
}

export function imageUrl(path) {
  return path ? `${API_URL}${path}` : '';
}
