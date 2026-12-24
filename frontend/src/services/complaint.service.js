const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

export const createComplaint = async (payload) => {
  const response = await fetch(`${API_BASE}/api/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const getComplaints = async ({ rollNumber = '', category = '', status = '' } = {}) => {
  const params = new URLSearchParams();
  if (rollNumber.trim()) params.set('rollNumber', rollNumber.trim());
  if (category) params.set('category', category);
  if (status) params.set('status', status);

  const query = params.toString();
  const url = `${API_BASE}/api/complaints${query ? `?${query}` : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE}/api/complaints/${id}`);
  return handleResponse(response);
};

export const updateComplaint = async (id, payload) => {
  const response = await fetch(`${API_BASE}/api/complaints/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE}/api/complaints/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
