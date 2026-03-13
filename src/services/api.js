import axios from 'axios';

// Use CRA proxy in dev by default (baseURL "/api"). Override via REACT_APP_API_ORIGIN if needed.
const API_ORIGIN = (process.env.REACT_APP_API_ORIGIN || '').replace(/\/+$/, '');
const API_BASE_URL = `${API_ORIGIN}/api`;
const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
});

export function resolveMediaUrl(url) {
  if (!url) return url;
  if (typeof url !== 'string') return url;
  if (url.startsWith('/')) return `${API_ORIGIN}${url}`;
  return url;
}

API.interceptors.request.use(config => {
  const token = localStorage.getItem('codineb_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const auth = {
  register: (data) => API.post('/auth/register', data),
  login: (email, password) => API.post('/auth/token', new URLSearchParams({ username: email, password }), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }),
  me: () => API.get('/auth/me'),
};

export const products = {
  list: (params) => API.get('/products', { params }),
  get: (id) => API.get(`/products/${id}`),
};

export const categories = {
  list: () => API.get('/categories'),
};

export const brands = {
  list: () => API.get('/brands'),
};

export const projects = {
  list: (params) => API.get('/projects', { params }),
  get: (id) => API.get(`/projects/${id}`),
};

export const services = {
  list: () => API.get('/services'),
};

export const quotes = {
  create: (data) => API.post('/quotes', data),
  list: () => API.get('/quotes'),
};

export const contact = {
  send: (data) => API.post('/contact', data),
};

export const admin = {
  stats: () => API.get('/admin/stats'),
};

export default API;
