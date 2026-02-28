const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const request = async (path, { method = 'GET', body, token } = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

export const authApi = {
  signup: (payload) => request('/auth/signup', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: (token) => request('/auth/me', { token }),
  getImpactSummary: (token) => request('/auth/impact-summary', { token })
};

export const donationApi = {
  create: (token, payload) => request('/donations', { method: 'POST', token, body: payload }),
  listAvailable: (token) => request('/donations', { token }),
  listMine: (token) => request('/donations/me', { token })
};

export const claimApi = {
  create: (token, donationId) => request('/claims', { method: 'POST', token, body: { donationId } }),
  listMine: (token) => request('/claims/me', { token })
};

export const volunteerApi = {
  listOpen: (token) => request('/volunteer/open', { token }),
  accept: (token, donationId) => request('/volunteer', { method: 'POST', token, body: { donationId } }),
  update: (token, taskId, status) => request(`/volunteer/${taskId}`, { method: 'PATCH', token, body: { status } }),
  listMine: (token) => request('/volunteer/me', { token })
};
