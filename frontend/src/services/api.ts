import axios from 'axios';


const baseURL = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: baseURL,
  // baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
 

/**Request interceptors */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  // console.log('Request config token_token', token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response INTERCEPETORS
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;