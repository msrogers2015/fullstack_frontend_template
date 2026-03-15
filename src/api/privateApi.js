import axios from 'axios';

/**
 * Custom axios instance that includes the root url as sends the user token to the backend for validation.
 * @type {axios.AxiosInstance}
 */
const privateApi = axios.create({
  baseURL: process.env.REACT_APP_URL,
});

// Add token to every request
privateApi.interceptors.request.use((config) => {
  const token = localStorage.getItem(process.env.REACT_APP_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
// Return 401 error for invalid tokens.
privateApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(process.env.REACT_APP_TOKEN);
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
export default privateApi;