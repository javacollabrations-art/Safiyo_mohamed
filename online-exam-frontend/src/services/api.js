import axios from 'axios';
import { appConfig } from '../config/appConfig';

const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: appConfig.requestTimeout,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const session = sessionStorage.getItem('evalora_user');
  if (session) {
    const user = JSON.parse(session);
    if (user.token) config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.response?.data?.error || error.message;
    error.userMessage = error.code === 'ECONNABORTED'
      ? 'The server took too long to respond.'
      : error.response
        ? message || 'The request could not be completed.'
        : 'Cannot reach the Java server. Start Spring Boot on port 8080.';
    return Promise.reject(error);
  },
);

export default api;
