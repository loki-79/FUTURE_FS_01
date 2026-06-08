// src/api/index.js
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

async function req(endpoint, options = {}) {
  const token = localStorage.getItem('crm_token');
  const res = await fetch(`${BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Something went wrong' }));
    throw new Error(err.detail || 'API error');
  }
  return res.json();
}

// Auth
export const login = (data) => req('/api/auth/login', { method: 'POST', body: JSON.stringify(data) });
export const register = (data) => req('/api/auth/register', { method: 'POST', body: JSON.stringify(data) });
export const getMe = () => req('/api/auth/me');

// Leads
export const getLeads = (params = {}) => {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
  return req(`/api/leads?${q}`);
};
export const getLead = (id) => req(`/api/leads/${id}`);
export const createLead = (data) => req('/api/leads', { method: 'POST', body: JSON.stringify(data) });
export const updateLead = (id, data) => req(`/api/leads/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteLead = (id) => req(`/api/leads/${id}`, { method: 'DELETE' });
export const getStats = () => req('/api/leads/stats');

// Notes
export const addNote = (id, text) => req(`/api/leads/${id}/notes`, { method: 'POST', body: JSON.stringify({ text }) });
export const deleteNote = (id, noteId) => req(`/api/leads/${id}/notes/${noteId}`, { method: 'DELETE' });

// Follow-ups
export const addFollowUp = (id, data) => req(`/api/leads/${id}/followups`, { method: 'POST', body: JSON.stringify(data) });
export const toggleFollowUp = (id, fuId) => req(`/api/leads/${id}/followups/${fuId}`, { method: 'PATCH' });
