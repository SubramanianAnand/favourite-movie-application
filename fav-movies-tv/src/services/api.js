import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getEntries = async (page = 1, limit = 10) => {
  const response = await api.get('/entries', {
    params: { page, limit },
  });
  return response.data;
};

export const getEntryById = async (id) => {
  const response = await api.get(`/entries/${id}`);
  return response.data;
};

export const createEntry = async (data) => {
  const response = await api.post('/entries', data);
  return response.data;
};

export const updateEntry = async (id, data) => {
  const response = await api.put(`/entries/${id}`, data);
  return response.data;
};

export const deleteEntry = async (id) => {
  const response = await api.delete(`/entries/${id}`);
  return response.data;
};

export default api;

