import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

let authTokenMemory = null;

export const setAuthToken = (token) => {
  authTokenMemory = token || null;
};

api.interceptors.request.use((config) => {
  if (authTokenMemory) {
    config.headers.Authorization = `Bearer ${authTokenMemory}`;
  }
  return config;
});

export default api;
