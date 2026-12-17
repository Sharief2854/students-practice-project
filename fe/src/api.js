import axios from 'axios';

// Create a reusable Axios instance with the backend base URL from .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Automatically attach the JWT access token to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
