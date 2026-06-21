import axios from 'axios';

const API_BASE_URL = 'https://pizza-delivery-app-y6u9.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Automatically attach the JWT token to every request, if one exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;