export const appConfig = Object.freeze({
  name: import.meta.env.VITE_APP_NAME || 'Evalora',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  requestTimeout: 15000,
});
